import type { LucideIcon } from "lucide-react";

export type EventDetail = {
  icon: LucideIcon;
  label: string;
  value: string;
  tone: "blue" | "ice" | "violet" | "gold";
};

/** Event details as glowing glass nodes joined by a beam of light. */
export function EventTimeline({ details }: { details: readonly EventDetail[] }) {
  return (
    <ul className="timeline">
      {details.map(({ icon: Icon, label, value, tone }) => (
        <li key={label} className={`timeline-item timeline-${tone}`}>
          <span aria-hidden className="timeline-node">
            <span className="timeline-core">
              <Icon />
            </span>
          </span>
          <span className="timeline-label">{label}</span>
          <span className="timeline-value">{value}</span>
        </li>
      ))}
    </ul>
  );
}
