import { useEffect, useState } from "react";
import "./FloatingCall.css";
import { firm } from "../data/siteInfo.js";
import { IconPhone } from "./Icons.jsx";

/* Floating quick-call button — appears after the user scrolls past the hero. */
const FloatingCall = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 620);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const phone = firm.phones[0];

  return (
    <a
      href={`tel:${phone.tel}`}
      className={`floating-call ${show ? "is-visible" : ""}`}
      aria-label={`Call ${firm.name} at ${phone.display}`}
    >
      <IconPhone width={22} height={22} />
      <span className="floating-call__label">Get in Touch</span>
    </a>
  );
};

export default FloatingCall;
