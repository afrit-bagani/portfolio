"use client";
import React from "react";
import { Boxes } from "@/components/ui/background-boxes";
import { cn } from "@/lib/utils";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 relative w-full h-auto py-20 overflow-hidden bg-slate-900 flex flex-col items-center justify-center rounded-2xl shadow-lg"
    >
      <div className="absolute inset-0 w-full h-full bg-slate-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />

      <Boxes />

      <h1
        className={cn(
          "text-3xl md:text-6xl font-bold tracking-tight text-white relative z-20"
        )}
      >
        About Me
      </h1>

      <p
        className={cn(
          "max-w-3xl text-center mt-6 px-6 md:px-0 text-base md:text-lg leading-relaxed text-neutral-300 relative z-20"
        )}
      >
        I’m <span className="font-semibold text-white">Afrit Bagani</span>, a{" "}
        <span className="text-indigo-400">Full Stack Web Developer</span> with a
        strong focus on backend development. I learn best by building real
        projects and solving practical problems. My work mainly involves{" "}
        <span className="text-indigo-400">Node.js, Express, MongoDB</span>, and{" "}
        <span className="text-indigo-400">PostgreSQL</span> on the backend,
        along with <span className="text-indigo-400">React</span> and{" "}
        <span className="text-indigo-400">TypeScript</span> on the frontend. I
        believe the best way to grow is through hands-on experience, and I’m
        always working on new projects to improve my skills.
      </p>
    </section>
  );
}
