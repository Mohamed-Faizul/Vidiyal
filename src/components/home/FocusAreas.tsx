import Reveal from "../Reveal";
import {
  IconWomen,
  IconAgri,
  IconEnv,
  IconHealth,
  IconLegal,
  IconEdu,
  IconSocialCap,
} from "../Icons";

const AREAS = [
  { label: "Women Development", Icon: IconWomen },
  { label: "Agriculture", Icon: IconAgri },
  { label: "Environment", Icon: IconEnv },
  { label: "Health", Icon: IconHealth },
  { label: "Legal Aid", Icon: IconLegal },
  { label: "Education", Icon: IconEdu },
  { label: "Social Capital", Icon: IconSocialCap },
];

export default function FocusAreas() {
  return (
    <section className="focus section">
      <div className="container">
        <Reveal className="sec-head center" delay={0}>
          <span className="sec-tag">Focus areas</span>
          <h2>What we work on</h2>
          <p className="sec-lead">
            Seven connected pillars — from women&apos;s savings groups to climate-resilient farming and digital
            learning.
          </p>
        </Reveal>

        <div className="focus-grid">
          {AREAS.map(({ label, Icon }, i) => (
            <Reveal className="focus-card" delay={i * 70} key={label}>
              <span className={`fi-circle fi-${i}`} aria-hidden="true">
                <Icon size={28} />
              </span>
              <span className="focus-label">{label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
