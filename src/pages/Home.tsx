import Hero from "../components/Hero";
import ProjectsGallery from "../components/ProjectsGallery";
import About from "../components/About";
import Skills from "../components/Skills";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectsGallery />
      <About />
      <Skills />
      <Contact />
    </>
  );
}
