"use client";

import { useState, type FormEvent } from "react";
import PageHero from "@/components/page/PageHero";
import Reveal from "@/components/Reveal";
import { IconMail, IconPhone, IconPin, IconClock, IconArrow, IconStar } from "@/components/Icons";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "General enquiry", message: "" });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const field = (k: keyof typeof form) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm({ ...form, [k]: e.target.value }),
  });

  return (
    <>
      <PageHero
        tag="Contact"
        title="Talk to us"
        lead="Whether you want to partner, donate, visit or just know more — the Rasingapuram office is open 9:00 AM to 5:00 PM, Monday to Saturday."
        crumbs={[{ label: "Contact" }]}
      />

      <div className="container inner-section contact-grid">
        <Reveal className="contact-info">
          <h2>Get in touch</h2>
          <p>
            The Secretary &amp; Chief Functionary and the Founder are both reachable directly. For programme
            partnerships, write to us with your brief — we respond within two working days.
          </p>

          <ul className="contact-list">
            <li>
              <span className="ci-ic">
                <IconPin size={18} />
              </span>
              <div>
                <strong>Address</strong>
                The Secretary, VIDIYAL CFSI (Centre for Social Interaction)
                <br />
                Rasingapuram – 625 528, Theni District, Tamil Nadu, India
              </div>
            </li>
            <li>
              <span className="ci-ic">
                <IconPhone size={18} />
              </span>
              <div>
                <strong>Phone</strong>
                <a href="tel:+919442996276">+91 94429 96276</a> (Secretary)
                <br />
                <a href="tel:+919442996278">+91 94429 96278</a> (Founder)
              </div>
            </li>
            <li>
              <span className="ci-ic">
                <IconMail size={18} />
              </span>
              <div>
                <strong>Email</strong>
                <a href="mailto:vidiyal386@gmail.com">vidiyal386@gmail.com</a>
                <br />
                <a href="mailto:vidiyalcso@gmail.com">vidiyalcso@gmail.com</a>
                <br />
                <a href="mailto:kamaraj_vidiyal@rediffmail.com">kamaraj_vidiyal@rediffmail.com</a>
              </div>
            </li>
            <li>
              <span className="ci-ic">
                <IconClock size={18} />
              </span>
              <div>
                <strong>Office hours</strong>
                9:00 AM – 5:00 PM · Monday to Saturday
              </div>
            </li>
          </ul>

          <a
            href="https://www.google.com/maps/search/?api=1&query=VIDIYAL+Rasingapuram+Theni+Tamil+Nadu"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            Open in Google Maps <IconArrow size={15} />
          </a>
        </Reveal>

        <Reveal className="contact-form-card" delay={100}>
          {sent ? (
            <div className="form-success" role="status">
              <span className="fs-check" aria-hidden="true">
                ✓
              </span>
              <h3>Thank you — message ready!</h3>
              <p>
                This demo form doesn’t send email yet. For a real enquiry, write to{" "}
                <a href={`mailto:vidiyalcso@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(
                  `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
                )}`}>
                  vidiyalcso@gmail.com
                </a>{" "}
                — your text has been packed into the draft.
              </p>
              <button type="button" className="btn btn-green" onClick={() => setSent(false)}>
                Write another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="contact-form">
              <h3>Send us a message</h3>
              <label>
                Your name
                <input type="text" required placeholder="Full name" {...field("name")} />
              </label>
              <label>
                Email
                <input type="email" required placeholder="you@example.com" {...field("email")} />
              </label>
              <label>
                Subject
                <select {...field("subject")}>
                  <option>General enquiry</option>
                  <option>Partnership / CSR</option>
                  <option>Donation</option>
                  <option>Visit / study tour</option>
                  <option>Volunteer</option>
                  <option>Media &amp; press</option>
                </select>
              </label>
              <label>
                Message
                <textarea required rows={5} placeholder="Tell us how we can work together…" {...field("message")} />
              </label>
              <button type="submit" className="btn btn-gold btn-lg">
                <IconStar size={15} /> Send message
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </>
  );
}
