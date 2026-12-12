import Link from "next/link";
import Reveal from "../Reveal";
import SmartImage from "../SmartImage";
import { IconArrow } from "../Icons";

export default function AboutSection() {
  return (
    <section className="about section">
      <div className="container about-grid">
        <Reveal className="about-media" delay={0}>
          <span className="about-accent" aria-hidden="true" />
          <SmartImage
            src="/images/banner-1.jpg"
            alt="Community members and partners at a district-level Lifelong Learning for Farmers event"
            ratio="4 / 3"
            caption="District-level L3F upscaling meeting with Commonwealth of Learning partners, Theni"
          />
          <div className="about-years" aria-hidden="true">
            <strong>40</strong>
            <span>years</span>
          </div>
        </Reveal>

        <Reveal className="about-copy" delay={120}>
          <span className="sec-tag">About VIDIYAL</span>
          <h2>
            40 years of <span className="hl-underline">people-led</span> rural development
          </h2>
          <p>
            <strong>VIDIYAL — Centre for Social Interaction</strong> is a registered NGO (Reg. No. 3/86, 27 January
            1986) working from Rasingapuram in Theni District, Tamil Nadu. For four decades we have mobilised poor
            and marginalised rural communities — women, farmers, landless labourers and youth — to build their own
            lasting institutions.
          </p>
          <p>
            Our distinctive strength is blending community organisation with mobile phones, voice messages and
            open &amp; distance learning — carrying knowledge to low-literacy farmers and rural women across Tamil
            Nadu.
          </p>

          <div className="vm-cards">
            <div className="vm-card vision">
              <h4>
                <span className="vm-ic" aria-hidden="true">
                  ◎
                </span>
                Our Vision
              </h4>
              <p>
                A model community living system where poor and marginalised people are socially, politically and
                economically empowered — living with dignity, equity and self-reliance.
              </p>
            </div>
            <div className="vm-card mission">
              <h4>
                <span className="vm-ic" aria-hidden="true">
                  ✦
                </span>
                Our Mission
              </h4>
              <p>
                To organise communities, provide education and capacity building, and create sustainable
                opportunities that enable people to identify, address and solve their own problems.
              </p>
            </div>
          </div>

          <Link href="/about" className="btn btn-green">
            More about us <IconArrow size={15} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
