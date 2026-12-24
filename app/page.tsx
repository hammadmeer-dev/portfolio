import Image from "next/image";
import { Diamond, Dock, Mark } from "@/components/Marks";
import ServiceArt from "@/components/ServiceArt";
import Typed from "@/components/Typed";
import { jobs, person, projects, services, socials, tools } from "@/content/site";

const COLS = 6;
const HUB = 14; // the counter's place in the 6 by 5 grid

export default function Home() {
  return (
    <main>
      <section className="hero" id="top" data-scene data-nav="mix">
        <div className="pin" data-hero>
          <div className="hero-text">
            <Typed as="h1" lines={["Hi, I’m", "Hammad", "Meer"]} color="orange" />
            <p className="lead">I build web apps front to back with React, Node.js, Express and MongoDB.</p>
            <div className="actions">
              <a className="button" href="#work">See my work</a>
              <a className="button quiet" href={person.resume} download>Resume</a>
            </div>
          </div>
          <div className="block" data-block aria-hidden="true">
            <div className="block-in">
              <Diamond className="cut top" />
              <Diamond className="cut bottom" />
            </div>
          </div>
        </div>
      </section>

      <section className="services" id="skills" data-scene data-services data-nav="ink">
        <div className="pin">
          <h2 className="small-title">What I do</h2>
          <ol>
            {services.map((s, i) => (
              <li key={s.id} data-step={i ? "next" : "on"}>
                <div className="say">
                  <h3>{s.title}<Dock color="lime" /></h3>
                  <p>{s.text}</p>
                </div>
                <ServiceArt id={s.id} />
              </li>
            ))}
          </ol>
          <p className="count" aria-hidden="true"><span data-count>1</span> of {services.length}</p>
        </div>
      </section>

      <section className="about" id="about" data-scene data-nav="paper">
        <div className="photo">
          <Image src={person.photo} alt="Hammad Meer in a navy jacket and pale blue shirt" width={1200} height={1200} sizes="(max-width: 800px) 100vw, 45vw" />
        </div>
        <div className="about-text">
          <Typed lines={["Self-taught,", "by rebuilding", "the web"]} color="orange" />
          <p>I started because I wanted to know how the internet works. So I rebuilt well-known websites until I understood them, then began building my own.</p>
          <p>Today I work across the whole MERN stack and WordPress, and I use AI tools and language models to build smarter products.</p>
          <dl>
            <div><dt>Studied</dt><dd>BS Information Technology, University of Sialkot, 2021 to 2025</dd></div>
            <div><dt>Based in</dt><dd>Sialkot, Pakistan</dd></div>
            <div><dt>Status</dt><dd>Available for new projects</dd></div>
          </dl>
        </div>
      </section>

      <section className="jobs" id="experience" data-scene data-nav="blue">
        <Typed lines={["Where I", "have worked"]} color="lime" />
        <ol>
          {jobs.map((j) => (
            <li key={j.company} data-scene data-nav="blue">
              <h3>{j.company}<Dock color="lime" /></h3>
              <div>
                <p className="role">{j.role}, {j.when}</p>
                <p>{j.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="stack" data-scene data-nav="lime">
        <div className="pin">
          <div className="stack-text">
            <Typed lines={["One stack,", "many tools"]} color="ink" />
            <p>The languages, frameworks, databases and platforms I build with.</p>
          </div>
          <ul className="grid">
            <li className="hub" style={{ gridColumn: (HUB % COLS) + 1, gridRow: Math.floor(HUB / COLS) + 1 }}>
              <b>{tools.length}</b> tools
            </li>
            {tools.map((tool, i) => {
              const cell = i < HUB ? i : i + 1;
              const col = cell % COLS;
              const row = Math.floor(cell / COLS);
              const style = {
                gridColumn: col + 1,
                gridRow: row + 1,
                "--x": (HUB % COLS) - col,
                "--y": Math.floor(HUB / COLS) - row,
                "--i": (i * 7) % tools.length,
              } as React.CSSProperties;
              return (
                <li key={tool.name} style={style} className={tool.dark ? "dark" : undefined}>
                  <Image src={tool.src} alt={tool.name} width={96} height={96} />
                  <span aria-hidden="true">{tool.name}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="work-title" id="work" data-scene data-nav="paper">
        <Typed lines={["Things I", "have built"]} color="orange" />
      </section>

      <div className="work">
        {projects.map((p) => (
          <article key={p.title} className={`project ${p.tone}`} data-panel data-scene data-nav={p.tone}>
            <div className="project-text">
              <h3>{p.title}<Dock color={p.tone === "orange" ? "ink" : "lime"} /></h3>
              <p>{p.text}</p>
              <p className="made">{p.stack}</p>
              <a className="button" href={p.href}>{p.action}</a>
            </div>
            <div className="shot">
              <Image src={p.src} alt={p.alt} width={1349} height={643} sizes="(max-width: 800px) 100vw, 60vw" />
            </div>
          </article>
        ))}
      </div>

      <section className="contact" data-scene data-nav="mix" data-nav-after="clear" data-nav-at="0.55">
        <span className="anchor" id="contact" />
        <div className="pin">
          <Typed as="p" className="ask" lines={["Got an idea?"]} color="lime" />
          <div className="flood">
            <div className="flood-main">
              <Typed lines={["Let’s build it"]} color="ink" from={0.62} />
              <a className="mail" href={`mailto:${person.email}`}>{person.email}</a>
              <ul>
                {socials.map((s) => (
                  <li key={s.name}><a href={s.href}>{s.name}</a></li>
                ))}
                <li><a href={person.resume} download>Resume</a></li>
              </ul>
            </div>
            <footer>
              <Mark /> <span>© 2026 Hammad Meer</span>
              <a href="#top">Back to top</a>
            </footer>
          </div>
        </div>
      </section>
    </main>
  );
}
