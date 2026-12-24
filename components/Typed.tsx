import { Dock } from "./Marks";

type Props = {
  as?: "h1" | "h2" | "p";
  lines: string[];
  color: "orange" | "lime" | "ink";
  /** For headings in a pinned scene: scene progress at which it may start. */
  from?: number;
  className?: string;
};

/** A headline that the diamond writes line by line, then ends as its full stop. */
export default function Typed({ as: Tag = "h2", lines, color, from, className = "" }: Props) {
  return (
    <Tag className={`typed ${className}`} data-typed data-from={from}>
      {lines.map((line, i) => (
        <span className="line" key={line}>
          <span data-line>{line}</span>
          {i === lines.length - 1 ? <Dock color={color} /> : " "}
        </span>
      ))}
    </Tag>
  );
}
