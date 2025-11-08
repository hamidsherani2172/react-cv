import React from "react";
import "./App.css";

import Intro from "./components/intro";
import Objectives from "./components/objectives";
import Portfolio from "./components/portfolio";
import Education from "./components/education";
import Experience from "./components/experience";
import Skills from "./components/skills";
import ProfessionalSkills from "./components/professionalskills";
import Footer from "./components/footer";

function App() {
  return (
    <div className="container">
      <Intro />
      <Objectives />
      <Portfolio />
      <Education />
      <Experience />
      <Skills />
      <ProfessionalSkills />
      <Footer />
    </div>
  );
}

export default App;
