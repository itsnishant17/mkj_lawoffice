import { useState } from "react";
import "./Contact.css";
import Reveal from "./Reveal.jsx";
import Logo from "./Logo.jsx";
import { firm } from "../data/siteInfo.js";
import { IconPhone, IconPin, IconClock, IconArrow } from "./Icons.jsx";

const initialForm = { name: "", phone: "", email: "", service: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(initialForm);

  const primaryPhone = firm.phones[0];
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    firm.address.mapsQuery
  )}`;

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = [
      `Enquiry for ${firm.name}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email && `Email: ${form.email}`,
      form.service && `Subject: ${form.service}`,
      form.message && `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(
      `https://wa.me/${primaryPhone.tel.replace("+", "")}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener"
    );
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section-head--center">
          <span className="eyebrow center">Get In Touch</span>
          <h2 className="section-title">
            Let's discuss your <span className="title-accent">property matter</span>
          </h2>
          <p className="section-lead">
            Share a few details and we will respond, or simply call the chambers
            during working hours.
          </p>
        </div>

        <div className="contact__grid">
          {/* Details / info panel */}
          <Reveal className="contact__info">
            <Logo className="contact__logo" />
            <p className="contact__info-sub">{firm.tagline}</p>

            <ul className="contact__list">
              <li>
                <span className="contact__ico">
                  <IconPin width={20} height={20} />
                </span>
                <div>
                  <strong>Visit the chamber</strong>
                  <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                    {firm.address.line1}, {firm.address.line2}
                  </a>
                </div>
              </li>

              <li>
                <span className="contact__ico">
                  <IconPhone width={20} height={20} />
                </span>
                <div>
                  <strong>Call us</strong>
                  {firm.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`}>
                      {p.display}
                    </a>
                  ))}
                </div>
              </li>

              <li>
                <span className="contact__ico">
                  <IconClock width={20} height={20} />
                </span>
                <div>
                  <strong>Working hours</strong>
                  <span>{firm.hours}</span>
                </div>
              </li>
            </ul>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline contact__map-btn"
            >
              View on Google Maps
              <IconArrow width={18} height={18} />
            </a>
          </Reveal>

          {/* Enquiry form */}
          <Reveal className="contact__form-wrap" delay={90}>
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="name">Full name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                />
              </div>

              <div className="field">
                <label htmlFor="phone">Phone number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 ..."
                />
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </div>

              <div className="field">
                <label htmlFor="service">Subject</label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                >
                  <option value="">Select the area of your matter</option>
                  <option>Property Documentation</option>
                  <option>Property Registration</option>
                  <option>Property Succession</option>
                  <option>Wills & Inheritance</option>
                  <option>DDA Property Matters</option>
                  <option>L&DO Property Matters</option>
                  <option>Property Verification</option>
                  <option>Property Disputes</option>
                  <option>Other property matter</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="message">Brief details</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us a little about your property matter..."
                />
              </div>

              <button type="submit" className="btn btn--ink contact__submit">
                Request a Consultation
                <IconArrow width={18} height={18} />
              </button>
              <p className="contact__note">
                Opens WhatsApp with your details filled in. Prefer to speak
                directly?{" "}
                <a href={`tel:${primaryPhone.tel}`}>Call {primaryPhone.display}</a>.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
