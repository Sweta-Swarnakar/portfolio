import React, { useEffect, useState } from "react";
import { resumePath } from "../../profile";

const sections = [
  ["Home", "home"], ["About", "about"], ["Skills", "skills"],
  ["Education", "education"], ["Experience", "experience"],
  ["Projects", "projects"], ["Contact Me", "contact"],
];

function ResumeLink() {
  return <a className="portfolio-nav-resume" href={resumePath} download="Sweta_Swarnakar_Resume.pdf">Resume</a>;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const targets = sections.map(([, id]) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-10% 0px -70% 0px", threshold: [0, 0.2, 0.5] });
    targets.forEach((target) => observer.observe(target));
    const onKeyDown = (event) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => { observer.disconnect(); window.removeEventListener("keydown", onKeyDown); };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("portfolio-nav-open", open);
    return () => document.body.classList.remove("portfolio-nav-open");
  }, [open]);

  return <nav className="portfolio-nav" aria-label="Main navigation">
    <a className="portfolio-nav-brand" href="#home" onClick={() => setOpen(false)}>Sweta Swarnakar</a>
    <button className="portfolio-nav-toggle" type="button" aria-expanded={open} aria-controls="portfolio-nav-links" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>
      <span/><span/><span/>
    </button>
    <div className={`portfolio-nav-links${open ? " is-open" : ""}`} id="portfolio-nav-links">
      {sections.map(([label, id]) => <a key={id} href={`#${id}`} className={active === id ? "active" : ""} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      <ResumeLink />
    </div>
  </nav>;
}
