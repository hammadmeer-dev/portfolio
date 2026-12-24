import type { ServiceId } from "@/content/site";

/** Small pictures of each kind of work. Sample content only. */
export default function ServiceArt({ id }: { id: ServiceId }) {
  switch (id) {
    case "interfaces":
      return (
        <div className="art ui">
          <div className="ui-bar"><i /><i /><i /></div>
          <div className="ui-hero"><b /><b /><em>Shop now</em></div>
          <div className="ui-row"><span /><span /><span /></div>
        </div>
      );
    case "apis":
      return (
        <div className="art rows">
          <p><b>GET</b>/products<em>200</em></p>
          <p className="hot"><b>POST</b>/orders<em>201</em></p>
          <p><b>PUT</b>/profile<em>200</em></p>
          <p><b>DELETE</b>/posts/8<em>204</em></p>
        </div>
      );
    case "data":
      return (
        <pre className="art code">{`{
  caption: "First snow",
  author: "ali",
  likes: `}<mark>128</mark>{`,
  place: "Naran"
}`}</pre>
      );
    case "auth":
      return (
        <div className="art token">
          <p><span>header</span><span className="hot">payload</span><span>signature</span></p>
          <small>Signed on the server, checked on every request</small>
        </div>
      );
    case "wordpress":
      return (
        <div className="art flow">
          <p>Old plugin screen</p><i />
          <p className="hot">React</p><i />
          <p>Block editor</p>
        </div>
      );
    case "payments":
      return (
        <div className="art pay">
          <small>Test card</small>
          <p>4242 4242 4242 4242</p>
          <div><span>12 / 30</span><span>123</span></div>
          <em>Pay $18.36</em>
        </div>
      );
  }
}
