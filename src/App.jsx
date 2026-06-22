import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

import "./styles/App.css";

function App() {
  return (
    <div>
      <Navbar />

      <Hero />

      <About />

      <Skills />

      <Projects />

      <Achievements />

      <Certifications />

      <Contact />
    </div>
  );
}

export default App;