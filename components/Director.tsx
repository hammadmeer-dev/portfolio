"use client";

import { useEffect, useRef } from "react";
import { Diamond } from "./Marks";

/**
 * Runs every animation on the page from one loop.
 *
 * - [data-scene] gets --p (0 to 1 while it is pinned) and --q (0 to 1 while it enters).
 * - [data-typed] headlines are written by the diamond when they come into view.
 * - The diamond flies to the last [data-dock] that has come into view.
 */

const LINE_MS = 380;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

type Headline = {
  el: HTMLElement;
  lines: HTMLElement[];
  dock: HTMLElement;
  scene: HTMLElement | null;
  from: number;
  start: number;
  done: boolean;
};

export default function Director() {
  const traveller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const gem = traveller.current;
    if (!gem || !root.classList.contains("motion")) return;

    const all = <T extends HTMLElement>(q: string, el: ParentNode = document) =>
      Array.from(el.querySelectorAll<T>(q));

    const scenes = all("[data-scene]");
    const panels = all("[data-panel]");
    const steps = all("[data-step]");
    const services = document.querySelector<HTMLElement>("[data-services]");
    const count = document.querySelector<HTMLElement>("[data-count]");
    const block = document.querySelector<HTMLElement>("[data-block]");
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    const nav = document.querySelector<HTMLElement>("[data-nav-bar]");
    const docks = all("[data-dock]").map((el) => ({ el, step: el.closest<HTMLElement>("[data-step]") }));
    const heads: Headline[] = all("[data-typed]").map((el) => ({
      el,
      lines: all("[data-line]", el),
      dock: el.querySelector<HTMLElement>("[data-dock]")!,
      scene: el.closest<HTMLElement>("[data-scene]"),
      from: Number(el.dataset.from ?? 0),
      start: 0,
      done: false,
    }));

    const progress = new Map<HTMLElement, number>();
    let vh = window.innerHeight;
    let step = -1;
    let frame = 0;
    let last = performance.now();

    // The opening: a solid block lands, and the diamond cuts the logo out of it.
    const began = performance.now();
    let intro = window.scrollY < 40;
    if (!intro) root.classList.add("cut-1", "cut-2", "ready");

    const measure = () => {
      vh = window.innerHeight;
      // Panels taller than the screen stick by their bottom edge, so nothing is hidden.
      panels.forEach((p) => (p.style.top = `${Math.min(0, vh - p.offsetHeight)}px`));
      if (block && hero) {
        // Where the logo must go, and how big, for its solid middle to fill the screen.
        const size = block.offsetWidth;
        let x = size / 2;
        let y = size / 2;
        for (let n: HTMLElement | null = block; n && n !== hero; n = n.offsetParent as HTMLElement | null) {
          x += n.offsetLeft;
          y += n.offsetTop;
        }
        hero.style.setProperty("--dx", `${hero.offsetWidth / 2 - x}px`);
        hero.style.setProperty("--dy", `${hero.offsetHeight / 2 - y}px`);
        hero.style.setProperty(
          "--zoom",
          String((1.12 * Math.max(hero.offsetHeight / 0.425, hero.offsetWidth)) / size)
        );
      }
    };

    const set = (el: HTMLElement, name: string, value: number) => {
      const v = value.toFixed(4);
      if (el.style.getPropertyValue(name) !== v) el.style.setProperty(name, v);
    };

    // The diamond. Its offset is measured from its target, so scrolling never makes it lag.
    let ox = 0;
    let oy = 0;
    let vx = 0;
    let vy = 0;
    let w = 0;
    let tx = 0;
    let ty = 0;
    let goal: unknown = null;
    let placed = false;

    const aim = (key: unknown, x: number, y: number, width: number, dt: number) => {
      if (!placed) {
        placed = true;
        w = width;
      } else if (key !== goal) {
        ox += tx - x;
        oy += ty - y;
      }
      goal = key;
      tx = x;
      ty = y;
      for (let left = dt; left > 0; left -= 1 / 120) {
        const d = Math.min(left, 1 / 120);
        vx += (-170 * ox - 17 * vx) * d;
        vy += (-170 * oy - 17 * vy) * d;
        ox += vx * d;
        oy += vy * d;
        w += (width - w) * Math.min(1, 12 * d);
      }
      const speed = Math.hypot(vx, vy);
      const s = 1 + Math.min(1.1, speed / 1500);
      const a = Math.atan2(vy, vx);
      gem.style.transform =
        `translate(${tx + ox}px,${ty + oy}px) rotate(${a}rad) scale(${s},${1 / s}) rotate(${-a}rad) scale(${w / 100})`;
      gem.style.opacity = "1";
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // 1. Read
      const rects = scenes.map((s) => s.getBoundingClientRect());

      // 2. Scene progress
      let navScene: HTMLElement | null = null;
      scenes.forEach((s, i) => {
        const r = rects[i];
        const travel = r.height - vh;
        const p = travel > 8 ? clamp(-r.top / travel) : r.top <= 0 ? 1 : 0;
        const q = clamp((vh - r.top) / vh);
        progress.set(s, p);
        set(s, "--p", p);
        set(s, "--q", q);
        if (r.top <= 40) navScene = s;
      });
      panels.forEach((p, i) => {
        const next = panels[i + 1];
        set(p, "--o", next ? Number(next.style.getPropertyValue("--q") || 0) : 0);
      });
      if (nav && navScene) {
        const { nav: a = "paper", navAfter, navAt } = (navScene as HTMLElement).dataset;
        const tone = navAfter && progress.get(navScene)! > Number(navAt) ? navAfter : a;
        if (nav.dataset.tone !== tone) nav.dataset.tone = tone;
      }

      // 3. The rolling list
      if (services) {
        const p = progress.get(services) ?? 0;
        const n = Math.min(steps.length - 1, Math.floor(p * steps.length));
        if (n !== step) {
          step = n;
          steps.forEach((el, i) => (el.dataset.step = i < n ? "past" : i === n ? "on" : "next"));
          if (count) count.textContent = String(n + 1);
        }
      }

      // 4. The opening
      if (intro) {
        const t = now - began;
        const r = block!.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const size = r.width * 0.2;
        if (window.scrollY > 40) {
          intro = false;
          root.classList.add("cut-1", "cut-2", "ready");
        } else if (t < 520) {
          aim("sky", cx, -160, size, 0);
        } else if (t < 1000) {
          aim("top", cx, r.top + r.height * 0.1, size, dt);
          if (t > 660) root.classList.add("cut-1");
        } else if (t < 1450) {
          aim("bottom", cx, r.bottom - r.height * 0.1, size, dt);
          if (t > 1130) root.classList.add("cut-2");
        } else {
          intro = false;
          root.classList.add("ready");
        }
        if (intro) {
          frame = requestAnimationFrame(tick);
          return;
        }
      }

      // 5. Headlines: only the newest one in view is written, older ones are finished.
      let writing: Headline | null = null;
      for (const h of heads) {
        if (h.done) continue;
        const r = h.el.getBoundingClientRect();
        const ok = r.top + r.height / 2 < vh * 0.86 && (!h.scene || (progress.get(h.scene) ?? 0) >= h.from);
        if (!ok) continue;
        if (writing) finish(writing);
        if (r.bottom < 0) finish(h);
        else writing = h;
      }
      let target: [unknown, number, number, number] | null = null;
      if (writing) {
        if (!writing.start) writing.start = now + 180;
        const t = (now - writing.start) / LINE_MS;
        const n = Math.floor(clamp(t, 0, writing.lines.length));
        writing.lines.forEach((l, i) => set(l, "--r", i < n ? 1 : i > n ? 0 : ease(clamp(t - i))));
        if (t >= writing.lines.length) finish(writing);
        else {
          const l = writing.lines[Math.min(n, writing.lines.length - 1)];
          const r = l.getBoundingClientRect();
          const width = writing.dock.offsetWidth;
          gem.dataset.color = writing.dock.dataset.color;
          target = [l, r.left + r.width * ease(clamp(t - n)) + width / 2, r.top + r.height * 0.62, width];
        }
      }

      // 6. Otherwise rest on the last dock in view.
      let active = -1;
      const dockRects = docks.map((d) => d.el.getBoundingClientRect());
      docks.forEach((d, i) => {
        const r = dockRects[i];
        if (r.top > vh * 0.86 || !r.width) return;
        if (d.step && d.step.dataset.step !== "on") return;
        const h = heads.find((x) => x.dock === d.el);
        if (h && !h.done) return;
        active = i;
      });
      docks.forEach((d, i) => d.el.classList.toggle("left", i < active || (!!target && i === active)));
      if (!target && active >= 0) {
        const r = dockRects[active];
        gem.dataset.color = docks[active].el.dataset.color;
        target = [docks[active].el, r.left + r.width / 2, r.top + r.height / 2, docks[active].el.offsetWidth];
      }
      if (target) aim(target[0], target[1], target[2], target[3], dt);

      frame = requestAnimationFrame(tick);
    };

    function finish(h: Headline) {
      h.done = true;
      h.lines.forEach((l) => l.style.setProperty("--r", "1"));
    }

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div className="traveller" ref={traveller} data-color="orange" aria-hidden="true">
      <Diamond />
    </div>
  );
}
