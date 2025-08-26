import Navbar from "@/components/sections/NavbarSection";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillSection from "@/components/sections/SkillSection";
import ProjectSection from "@/components/sections/ProjectSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";
import projects from "@/data/projects.json";
import { imageURL } from "@/config";

export default function Home() {
  const siteUrl = "https://afrit-bagani.vercel.app";
  const personNode = {
    "@type": "Person",
    name: "Afrit Bagani",
    url: siteUrl,
    sameAs: [
      "https://www.linkedin.com/in/afrit-bagani/",
      "https://x.com/Afrit_Bagani",
      "https://github.com/afrit-bagani",
    ],
    jobTitle: "Full Stack Web Developer",
    description:
      "Afrit Bagani — Full Stack Web Developer focusing on backend, Node.js, express, Next.js and TypeScript.",
    image: imageURL,
  };

  // const projectNodes = (projects as any[]).map((p, index) => {
  //   return {
  //     "@type": "CreativeWork",
  //     name: p.title,
  //     repoUrl: p.repoUrl || `${siteUrl}/#${p.id}`,
  //     description: p.description,
  //     image: p.image,
  //     datePublished: p.datePublished,
  //     about: p.technology || [],
  //     position: index + 1,
  //   };
  // });

  // const jsonLd = {
  //   "@context": "https://schema.org",
  //   "@graph": [
  //     personNode,
  //     {
  //       "@type": "ItemList",
  //       name: "Projects by Afrit Bagani",
  //       itemListElement: projectNodes.map((node: any, i: number) => ({
  //         "@type": "ListItem",
  //         position: i + 1,
  //         item: {
  //           "@type": node["@type"],
  //           name: node.name,
  //           url: node.url,
  //           description: node.description,
  //           image: node.image,
  //           datePublished: node.datePublished,
  //           about: node.about,
  //         },
  //       })),
  //     },
  //   ],
  // };

  return (
    <>
      <main className="min-h-screen font-sans">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <SkillSection />
        <ProjectSection />
        <ContactSection />
        <Footer />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personNode) }}
      />
    </>
  );
}
