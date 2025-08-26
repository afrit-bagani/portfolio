"use client";

import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import socialMediaLinks from "@/data/socialMediaLinks.json";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skill", id: "skill" },
  { name: "Project", id: "project" },
  { name: "Contact", id: "contact" },
];

export default function NavbarSection() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // helper passed to NavItems so any nav click can also close mobile menu (if open)
  const handleItemClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <Navbar>
      {/* Desktop Navigation */}
      <NavBody>
        <NavbarLogo />
        <NavItems items={navItems} onItemClick={handleItemClick} />
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-4">
            <NavbarButton
              href={socialMediaLinks.LinkedIn}
              variant="secondary"
              target="blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
            </NavbarButton>
            <NavbarButton
              href={socialMediaLinks.X}
              variant="secondary"
              target="blank"
              rel="noopener noreferrer"
            >
              <FaXTwitter />
            </NavbarButton>
            <NavbarButton
              href={socialMediaLinks.GitHub}
              variant="secondary"
              target="blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
            </NavbarButton>
          </div>
        </div>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo />
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </MobileNavHeader>

        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        >
          {/* mobile links: use href + onClick to smooth scroll and close menu */}
          {navItems.map((item, idx) => (
            <a
              key={`mobile-link-${idx}`}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(item.id);
                if (el)
                  el.scrollIntoView({ behavior: "smooth", block: "start" });
                if (history && history.pushState)
                  history.pushState(null, "", `#${item.id}`);
                setIsMobileMenuOpen(false);
              }}
              className="relative text-neutral-600 dark:text-neutral-300 block py-2"
            >
              <span className="block">{item.name}</span>
            </a>
          ))}

          <div className="flex w-full flex-col gap-4 pt-4">
            <NavbarButton
              href="https://www.linkedin.com/in/afrit-bagani/"
              variant="secondary"
            >
              <FaLinkedin />
            </NavbarButton>
            <NavbarButton href="https://x.com/Afrit_Bagani" variant="secondary">
              <FaXTwitter />
            </NavbarButton>
            <NavbarButton
              href="https://github.com/afrit-bagani"
              variant="secondary"
            >
              <FaGithub />
            </NavbarButton>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
