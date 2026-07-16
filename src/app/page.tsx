"use client";

import { useState } from "react";
import LoadingScreen from "@/components/sections/LoadingScreen";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import LeetCode from "@/components/sections/LeetCode";
import Certificates from "@/components/sections/Certificates";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading ? (
        <LoadingScreen onFinish={() => setIsLoading(false)} />
      ) : (
        <>
          {/* Header Navigation */}
          <Navbar />

          {/* Core Sections */}
          <main className="flex-1 flex flex-col w-full relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <LeetCode />
            <Certificates />
            <Contact />
          </main>

          {/* Footer Navigation */}
          <Footer />
        </>
      )}
    </>
  );
}
