import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Header from "./components/section/Header";
import About from "./components/section/About";
import Works from "./components/section/Works";
import Contact from "./components/section/Contact";
import Particles from "./components/layouts/Particles";
import Navbar from "./components/layouts/Navbar";
import { animation, education, experience } from "./profile";

function App() {
  useEffect(() => {
    AOS.init({ duration: animation.duration, once: animation.once, disable: !animation.animate });
  }, []);

  return <div className="App">
    <Navbar />
    <Header />
    <Particles />
    <About />
    <section className="third" id="education">
      <div className="pp-head-line mx-auto text-center"><h1 className="red-line pp-head">Education</h1></div>
      <div className="timeline-content">
        <h2>{education.qualification}</h2>
        <p className="lead">{education.institution}</p>
        <p>{education.details}</p>
      </div>
    </section>
    <section className="third" id="experience">
      <div className="pp-head-line mx-auto text-center"><h1 className="red-line pp-head">Experience</h1></div>
      <div className="timeline-content">
        <h2>{experience.role} · {experience.company}</h2>
        <p className="lead">{experience.period}</p>
        <p>Product engineering work involving frontend application development, JavaScript, user-facing product experiences, and backend/API integration.</p>
        <p>Building and maintaining applications and working through engineering problems in a product environment.</p>
        <p><strong>Technologies:</strong> {experience.technologies.join(", ")}</p>
      </div>
    </section>
    <Works />
    <Contact />
  </div>;
}

export default App;
