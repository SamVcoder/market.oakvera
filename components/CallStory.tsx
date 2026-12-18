import type { CSSProperties } from "react";
import { Check, Phone } from "lucide-react";
import { ScrollScene } from "./ScrollScene";

// One call, told in four beats as the visitor scrolls. Each element appears
// when scroll progress (--p, 0→1) passes its --at beat (0→4).

export type Story = {
  agent: string;                      // "Voice R"
  business: string;                   // fictional business shown on the phone
  beats: [title: string, body: string][];  // exactly four
  greeting: string;
  caller: string;
  readBack: string;
  ticket: { id: string; lines: [item: string, price: string][]; foot: string; total: string };
};

const at = (n: number) => ({ "--at": n }) as CSSProperties;

export function CallStory({ story }: { story: Story }) {
  const { beats, ticket } = story;
  return (
    <ScrollScene mode="sticky" id="story" className="story dark">
      <div className="story-stage">
        <div className="wrap story-grid">
          <div className="story-beats">
            {beats.map(([title, body], i) => (
              <div key={title} className={`story-beat${i === beats.length - 1 ? " last" : ""}`} style={at(i)}>
                <p className="eyebrow">0{i + 1} / 0{beats.length}</p>
                <h2 className="h2">{title}</h2>
                <p className="lede">{body}</p>
              </div>
            ))}
          </div>

          <div className="phone" aria-hidden>
            <div className="phone-top">
              <span className="ring"><Phone size={18} /></span>
              <span className="phone-who">
                <strong>{story.business}</strong>
                <span className="phone-status">
                  <span className="s-ring" style={at(0.6)}>Incoming call…</span>
                  <span className="s-live" style={at(0.6)}>{story.agent} is on the call</span>
                </span>
              </span>
              <span className="wave"><b /><b /><b /><b /><b /></span>
            </div>

            <div className="phone-body">
              <p className="bubble agent" style={at(0.9)}>{story.greeting}</p>
              <p className="bubble caller" style={at(1.8)}>{story.caller}</p>
              <p className="bubble agent" style={at(2.3)}>{story.readBack}</p>
              <div className="ticket" style={at(3)}>
                <div className="ticket-head"><span><Check size={16} /> New order</span><span>{ticket.id}</span></div>
                {ticket.lines.map(([item, price]) => (
                  <div className="ticket-line" key={item}><span>{item}</span><span>{price}</span></div>
                ))}
                <div className="ticket-foot"><span>{ticket.foot}</span><strong>{ticket.total}</strong></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ScrollScene>
  );
}
