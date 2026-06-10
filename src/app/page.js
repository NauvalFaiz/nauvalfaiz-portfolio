"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion"; // Impor Framer Motion
import SideRays from "@/components/ui/side-rays";
import BlurText from "@/components/BlurText";
import Navbar from "@/components/ui/Navbar";
import AboutSection from "@/components/ui/AboutSection";
import ProjectSection from "@/components/ui/ProjectSection";
import CollaborateSection from "@/components/ui/CollaborateSection";

import { techLogos } from "@/data/portfolioData";

if (typeof window !== 'undefined') {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    if (args[0] && (typeof args[0] === 'string') && (args[0].includes('THREE.Clock') || args[0].includes('deprecated parameters'))) {
      return;
    }
    originalWarn(...args);
  };
}

const Lanyard = dynamic(
  () => import("@/components/ui/lanyard").catch((err) => {
    console.error("Lanyard Error:", err);
    return () => <div>Failed to load Lanyard</div>;
  }),
  { ssr: false }
);

// Varian Animasi untuk Reusable Scroll Animation
const fadeInUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0d0b11] text-zinc-50 font-sans overflow-x-hidden selection:bg-purple-500/30 scroll-smooth">

      <Navbar />

      {/* Efek Latar Belakang */}
      <div className="absolute inset-0 w-full min-h-screen opacity-50 pointer-events-none z-0">
        <SideRays speed={1.2} rayColor1="#3b82f6" rayColor2="#a855f7" intensity={2.0} spread={2.0} origin="top-right" tilt={5} opacity={0.6} />
      </div>

      <div className="relative z-10 w-full flex flex-col items-center">

        {/* ==================== 1. SECTION: HOME (Animasi Langsung Load) ==================== */}
        <motion.section 
          id="home" 
          initial="hidden"
          animate="visible"
          variants={fadeInUpVariants}
          className="w-full max-w-6xl min-h-screen flex items-center justify-center p-6 md:p-12 pt-28 md:pt-32"
        >
          <div className="w-full grid grid-cols-1 md:grid-cols-2 items-center gap-12">
            <div className="flex flex-col justify-center text-left space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-xs font-medium w-fit animate-pulse">
                👨‍🎤 Available for Freelance & Remote Work
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-zinc-50 tracking-tight leading-tight">
                <BlurText
                  as="span"
                  text="Creative"
                  animateBy="letters"
                  className="inline-block"
                />
                {" "}
                <span className="bg-linear-to-r from-sky-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
                  Mobile & Web
                </span>
                {" "}
                <BlurText
                  as="span"
                  text="Developer"
                  delay={50}
                  className="inline-block"
                />
              </h1>
              <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-md">
                Halo! Saya Nauval Faiz. Fokus membangun ekosistem aplikasi performa tinggi menggunakan Flutter, React, dan Next.js.
              </p>
            </div>

            <div className="relative w-full h-112.5 md:h-137.5 flex items-center justify-center rounded-2xl bg-[#120F17]/20 border border-zinc-800/40 backdrop-blur-sm">
              <Lanyard transparent={true} lanyardImage="/Lanyard.png" frontImage="/frond.jpg" />
            </div>
          </div>
        </motion.section>

        {/* ==================== 2. SECTION: ABOUT (Scroll Animated) ==================== */}
        <motion.div 
          className="w-full flex justify-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUpVariants}
        >
          <AboutSection techLogos={techLogos} />
        </motion.div>

        {/* ==================== 3. SECTION: PROJECT (Scroll Animated) ==================== */}
        <motion.div 
          className="w-full flex justify-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUpVariants}
        >
          <ProjectSection />
        </motion.div>

        {/* ==================== 4. SECTION: LET'S COLLABORATE (Scroll Animated) ==================== */}
        <motion.div 
          className="w-full"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeInUpVariants}
        >
          <CollaborateSection />
        </motion.div>

      </div>
    </div>
  );
}