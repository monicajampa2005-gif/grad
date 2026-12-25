import logoImg from "@/assets/logo.png";
import { GradCap } from "./GradCap";

/** Decorative sample certificate. Sized in em, so it scales with its font size. */
export function Certificate({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`certificate ${className}`}>
      <div className="certificate-frame">
        <img src={logoImg} alt="" className="certificate-logo" />
        <p className="certificate-heading">CERTIFICATE</p>
        <p className="certificate-sub">OF GRADUATION</p>
        <p className="certificate-text">This is proudly presented to</p>
        <p className="certificate-name">Your Name Here</p>
        <p className="certificate-text">
          for completing the <br />
          <b>Telugu AI Bootcamp 2.0</b>
        </p>
        <GradCap className="certificate-cap" />
      </div>
    </div>
  );
}
