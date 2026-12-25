import { Check } from "lucide-react";
import { GradCap } from "./GradCap";

const STEPS = [
  { slot: "learn", title: "Learn", text: "Completed the AI learning journey and mastered modern AI tools.", status: "Completed" },
  { slot: "create", title: "Create", text: "Grew creativity through AI.", status: "Completed" },
  { slot: "build", title: "Build", text: "Built AI-powered projects and gained practical confidence.", status: "Completed" },
  { slot: "graduate", title: "Graduate", text: "The big day for our graduates.", status: "To be celebrated with your presence" },
] as const;

const PATH =
  "M-60 400C40 400 60 330 130 330S300 250 400 250 560 235 670 170 860 110 1010 90";

/** Line of light climbing through the bootcamp steps to the graduation cap (vertical on phones). */
export function Journey() {
  return (
    <div className="journey">
      <svg aria-hidden viewBox="0 0 1180 470" preserveAspectRatio="none" className="journey-path">
        <defs>
          <linearGradient id="journey-light">
            <stop offset="0" stopColor="#8f9bff" />
            <stop offset=".55" stopColor="#fff" />
            <stop offset="1" stopColor="#ffc42e" />
          </linearGradient>
        </defs>
        <path d={PATH} className="journey-glow" />
        <path d={PATH} className="journey-line" />
        <path d={PATH} pathLength={100} className="journey-pulse" />
      </svg>
      <ol className="journey-steps">
        {STEPS.map(({ slot, title, text, status }, i) => (
          <li key={slot} className={`journey-step journey-${slot}`}>
            {slot === "graduate" ? (
              <GradCap className="journey-cap" />
            ) : (
              <span aria-hidden className="journey-dot">
                {i + 1}
              </span>
            )}
            <div className="journey-card">
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="journey-status">
                {slot !== "graduate" && <Check aria-hidden className="h-3.5 w-3.5" strokeWidth={3} />}
                {status}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
