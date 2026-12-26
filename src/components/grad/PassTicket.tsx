import { Check, Users } from "lucide-react";

type PassTicketProps = {
  kind: "vip" | "normal";
  name: string;
  tagline: string;
  price: string;
  perks: readonly string[];
  /** Label and value pairs along the bottom, such as date and venue. */
  details: readonly (readonly [label: string, value: string])[];
  badge?: string;
};

// Bar, gap, bar, gap… widths of the decorative barcode
const BARCODE = [3, 1, 2, 1, 4, 1, 1, 3, 2, 2, 1, 3, 4, 1, 1, 2, 1, 4, 3, 1, 1, 2, 2, 1, 3, 1, 4, 2, 1, 3, 2];

function Barcode() {
  let x = 0;
  return (
    <svg aria-hidden viewBox="0 0 63 18" preserveAspectRatio="none" className="ticket-barcode">
      {BARCODE.map((width, i) => {
        const at = x;
        x += width;
        return i % 2 === 0 ? <rect key={i} x={at} width={width} height="18" /> : null;
      })}
    </svg>
  );
}

/** Event pass drawn as a paper ticket with a tear-off stub. */
export function PassTicket({ kind, name, tagline, price, perks, details, badge }: PassTicketProps) {
  return (
    <article className={`ticket ticket-${kind}`}>
      <div className="ticket-paper">
        <div className="ticket-main">
          <p className="ticket-small flex flex-wrap items-center gap-x-4 gap-y-2 uppercase tracking-[0.2em]">
            Telugu AI Bootcamp 2.0 · Graduation 2027
            {badge && <span className="ticket-badge">{badge}</span>}
          </p>
          <h3 className="mt-2 text-4xl font-bold uppercase leading-tight sm:text-5xl">{name}</h3>
          <p className="ticket-soft font-medium">{tagline}</p>
          <ul className="mt-4 grid gap-x-6 gap-y-1.5 text-sm font-medium sm:grid-cols-2">
            {perks.map((perk) => (
              <li key={perk} className="flex items-start gap-2">
                <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
                {perk}
              </li>
            ))}
          </ul>
          <p className="ticket-family">
            <Users aria-hidden className="h-5 w-5 shrink-0" />
            <span>
              Bring your family: <b>₹500</b> for each family member
            </span>
          </p>
          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="ticket-small uppercase tracking-widest">{label}</dt>
                <dd className="text-sm font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="ticket-stub">
          <p className="ticket-small uppercase tracking-[0.24em]">Admit one</p>
          <p className="text-center">
            <span className="block font-display text-5xl font-bold leading-none">{price}</span>
            <span className="ticket-soft text-sm font-medium">per person</span>
          </p>
          <Barcode />
        </div>
      </div>
    </article>
  );
}
