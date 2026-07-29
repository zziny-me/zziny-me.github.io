import { About } from "@/components/sections/About";
import { Activities } from "@/components/sections/Activities";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center">
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Activities />
      <Contact />
    </main>
  );
}
