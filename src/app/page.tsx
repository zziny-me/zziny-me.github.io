import { About } from "@/components/sections/About";
import { HomeMotion } from "@/components/sections/HomeMotion";
import "./home-motion.css";
import { TechStack } from "@/components/sections/TechStack";
import { Activities } from "@/components/sections/Activities";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <HomeMotion>
      <Hero />
      <Projects />
      <Experience />
      <TechStack />
      <Activities />
      <About />
      <Contact />
    </HomeMotion>
  );
}
