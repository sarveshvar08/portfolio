import Hero from "./components/Hero";
import BrightAlgo from "./components/BrightAlgo";
import About from "./components/About";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certificates from "./components/Certificates";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <div className="bg-[#050511] min-h-screen overflow-x-hidden font-sans relative z-10">
        <Hero />
      <BrightAlgo />
      <About />
      <Projects />
      <Education />
      <Certificates />
      <Testimonials />
      <Contact />
    </div>
    </>
  );
}

export default App;