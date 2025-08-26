"use client";

import Link from "next/link";
import React from "react";
import { CardBody, CardContainer, CardItem } from "./ui/3d-card";
import { FaGithub } from "react-icons/fa";
import { GlowingEffect } from "./ui/glowing-effect";

type Project = {
  title: string;
  description: string;
  image: string;
  repoUrl: string;
  liveUrl: string;
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={project.liveUrl} target="blank" rel="noopener noreferrer">
      <CardContainer className="inter-var w-full">
        <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6 border">
          <CardItem
            as="h2"
            translateZ="50"
            className="text-xl font-bold text-neutral-600 dark:text-white"
          >
            {project.title}
          </CardItem>
          <CardItem
            as="p"
            translateZ="60"
            className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
          >
            {project.description}
          </CardItem>
          <CardItem translateZ="100" className="w-full mt-4">
            <img
              src={project.image}
              width="1000"
              className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
              alt={project.title}
            />
          </CardItem>
          {/* <div className="flex justify-between items-center mt-8">
            <CardItem
              translateZ={20}
              as="a"
              href={project.repoUrl}
              target="__blank"
              className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white"
            >
              <FaGithub size={20} />
            </CardItem>
            <CardItem
              translateZ={20}
              as="a"
              href={project.liveUrl}
              target="__blank"
              className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold"
            >
              View
            </CardItem>
          </div> */}
          <GlowingEffect
            blur={0}
            borderWidth={3}
            spread={80}
            glow={true}
            disabled={false}
            proximity={64}
            inactiveZone={0.01}
          />
        </CardBody>
      </CardContainer>
    </Link>
  );
}
