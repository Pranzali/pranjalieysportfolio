import React, { useState, useEffect } from "react";
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import About from "./sections/About";        // or components/About if you used that path
import Projects from "./sections/Projects";
import Internships from "./components/Internships";
import Volunteering from "./components/Volunteering";
import Skills from "./components/skills";
import Contact from "./components/Contact";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

export default function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    // keep body attribute in sync on load
    document.body.setAttribute("data-bs-theme", theme);
  }, [theme]);

  return (
    <>
      <Navbar theme={theme} setTheme={setTheme} />
      <main style={{ paddingTop: "70px" }}>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Internships />
        <Volunteering />
        <Contact />
      </main>
      <SpeedInsights />
    </>
  );
}
