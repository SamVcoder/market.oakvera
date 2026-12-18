import { Phone } from "lucide-react";

export function CallCard({ title = "Incoming call", subtitle = "Voice R is answering" }: { title?: string; subtitle?: string }) {
  return (
    <div className="call-card" role="img" aria-label={`${title}: ${subtitle}`}>
      <span className="ring"><Phone size={20} aria-hidden /></span>
      <span>
        <strong>{title}</strong>
        <small>{subtitle}</small>
      </span>
      <span className="wave" aria-hidden><b /><b /><b /><b /><b /></span>
    </div>
  );
}
