import { MotionConfig } from "framer-motion";
import Backdrop from "./components/Backdrop";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import About from "./sections/About";
import CaseStudies from "./sections/CaseStudies";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Impact from "./sections/Impact";
import Journey from "./sections/Journey";
import Candidate from "./sections/Candidate";
import Lens from "./sections/Lens";
import Playbook from "./sections/Playbook";
import Skills from "./sections/Skills";
import TechDNA from "./sections/TechDNA";
import Why from "./sections/Why";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Backdrop />
      <Nav />
      <main>
        <Hero /><About /><Lens /><Impact /><CaseStudies /><Playbook /><Candidate />
        <TechDNA /><Skills /><Journey /><Why /><Contact />
      </main>
      <Cursor />
    </MotionConfig>
  );
}
