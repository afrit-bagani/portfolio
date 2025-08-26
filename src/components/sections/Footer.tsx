import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import socialMediaLinks from "@/data/socialMediaLinks.json";

const linkStyle =
  "transform-gpu transition-transform duration-200 ease-out hover:scale-[1.2]";

export default function Footer() {
  return (
    <section className="w-full bg-black flex flex-row justify-center py-2 md:py-6 gap-10 md:gap-16">
      <Link
        href={socialMediaLinks.LinkedIn}
        target="blank"
        rel="noopener noreferrer"
        className={linkStyle}
      >
        <FaLinkedin size={25} />
      </Link>
      <Link
        href={socialMediaLinks.X}
        target="blank"
        rel="noopener noreferrer"
        className={linkStyle}
      >
        <FaXTwitter size={25} />
      </Link>
      <Link
        href={socialMediaLinks.GitHub}
        target="blank"
        rel="noopener noreferrer"
        className={linkStyle}
      >
        <FaGithub size={25} />
      </Link>
    </section>
  );
}
