"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/Icon";
import icons from "@/data/icons.json";

export default function SkillSection() {
  return (
    <div
      id="skill"
      className="relative scroll-mt-16 flex h-[40rem] md:h-[30rem] w-full items-center justify-center bg-white dark:bg-black"
    >
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
        )}
      />
      {/* Radial gradient for the container to give a faded look */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black" />
      <div>
        <h2 className="relative z-20 text-center bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text py-8 text-4xl font-bold text-transparent sm:text-7xl">
          Skills & Technology
        </h2>
        <div className="relative z-20 mx-auto grid w-full grid-cols-4 sm:grid-cols-4 md:grid-cols-7 gap-2 place-items-center">
          {icons.map((icon, idx) => (
            <Icon key={idx} icon={icon} />
          ))}
        </div>
      </div>
    </div>
  );
}
