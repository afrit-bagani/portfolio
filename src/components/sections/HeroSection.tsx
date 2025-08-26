"use client";

import { motion } from "motion/react";
// Local import
import { HeroHighlight, Highlight } from "@/components/ui/hero-highlight";
import ProfileImage from "@/components/ProfileImage";

export default function HeroSection() {
  return (
    <div id="home" className="scroll-mt-16">
      <HeroHighlight>
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col-reverse items-center gap-8 md:flex-row md:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: [20, -5, 0] }}
              transition={{ duration: 0.6, ease: [0.4, 0.0, 0.2, 1] }}
              className="w-full md:w-2/3"
            >
              <h1 className="text-2xl px-4 md:text-4xl lg:text-5xl font-bold text-neutral-700 dark:text-white max-w-3xl leading-relaxed lg:leading-snug text-center md:text-left mx-auto md:mx-0">
                Hey 👋, I’m Afrit Bagani, a{" "}
                <Highlight className="text-black dark:text-white">
                  Web Developer
                </Highlight>{" "}
                who enjoys creating beautiful and functional websites.
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              className="w-full md:w-1/3 flex justify-center md:justify-end"
            >
              <ProfileImage />
            </motion.div>
          </div>
        </div>
      </HeroHighlight>
    </div>
  );
}
