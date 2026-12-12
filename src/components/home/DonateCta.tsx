import Link from "next/link";
import Reveal from "../Reveal";
import { IconStar, IconArrow } from "../Icons";

export default function DonateCta() {
  return (
    <section className="cta-wrap">
      <div className="container">
        <Reveal className="cta" delay={0}>
          <span className="cta-glow" aria-hidden="true" />
          <span className="cta-sweep" aria-hidden="true" />
          <div className="cta-inner">
            <span className="sec-tag on-dark">Stand with us</span>
            <h2>Stand with rural women and farmers of Theni</h2>
            <p>
              Join us as a CSR partner, donor or volunteer — every contribution builds institutions that outlast
              us. 12A &amp; 80G tax-exempt · FCRA registered · CSR1 registered NGO.
            </p>
            <div className="cta-btns">
              <Link href="/donate" className="btn btn-gold btn-lg">
                <IconStar size={15} /> Donate Now
              </Link>
              <Link href="/contact" className="btn btn-ghost btn-lg">
                Partner with us <IconArrow size={16} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
