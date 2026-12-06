import { lazy, Suspense, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import PortfolioBackground from "./components/ui/PortfolioBackground";
import LoadingScreen from "./components/ui/LoadingScreen";

// Lazy load below-the-fold sections
const About = lazy(() => import("./components/sections/About"));
const Skills = lazy(() => import("./components/sections/Skills"));
const Projects = lazy(() => import("./components/sections/Projects"));
const Experience = lazy(() => import("./components/sections/Experience"));
const Certifications = lazy(() => import("./components/sections/Certifications"));
const Contact = lazy(() => import("./components/sections/Contact"));

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="w-8 h-8 rounded-full border-2 border-first/20 border-t-first animate-spin" />
    </div>
  );
}

const sectionAnimation = {
  initial: { opacity: 0, y: 35 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
};

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#06070B] text-[#E2E8F0] selection:bg-[#0891B2] selection:text-[#FFFFFF] font-montserrat">
      {/* Cohesive AI / Data Science backdrop shared across all sections */}
      <PortfolioBackground />

      {/* ONTO-inspired Landing Intro Curtain (pin.it/1P9YgRTh1) */}
      {!introDone && <LoadingScreen onComplete={() => setIntroDone(true)} />}

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-1">
          <Hero />

          <motion.div {...sectionAnimation}>
            <Suspense fallback={<SectionLoader />}>
              <About />
            </Suspense>
          </motion.div>

          <motion.div {...sectionAnimation}>
            <Suspense fallback={<SectionLoader />}>
              <Skills />
            </Suspense>
          </motion.div>

          <motion.div {...sectionAnimation}>
            <Suspense fallback={<SectionLoader />}>
              <Projects />
            </Suspense>
          </motion.div>

          <motion.div {...sectionAnimation}>
            <Suspense fallback={<SectionLoader />}>
              <Experience />
            </Suspense>
          </motion.div>

          <motion.div {...sectionAnimation}>
            <Suspense fallback={<SectionLoader />}>
              <Certifications />
            </Suspense>
          </motion.div>

          <motion.div {...sectionAnimation}>
            <Suspense fallback={<SectionLoader />}>
              <Contact />
            </Suspense>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
