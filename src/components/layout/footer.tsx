"use client";

import Link from "next/link";
import { Code, Github, Linkedin, Twitter } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Honors", href: "#honors" },
  { label: "Activities", href: "#activities" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    }
  };
  
  const handleLogoClick = () => {
    const targetElement = document.getElementById('home');
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="w-full border-t border-border/20 bg-background/90 backdrop-blur-sm mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center justify-center gap-6">
           <div onClick={handleLogoClick} className="flex items-center gap-2 cursor-pointer">
              <Code className="h-7 w-7 text-primary" />
              <span className="text-lg font-bold">Khaled Sherif</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map(link => (
                <span key={link.label} className="text-muted-foreground transition-colors">
                    {link.label}
                </span>
            ))}
          </nav>
        </div>
        <div className="mt-8 border-t border-border/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center sm:text-left">
            © {new Date().getFullYear()} Khaled Sherif. All rights reserved.
            </p>
             <div className="flex space-x-2">
                <div className="h-10 w-10 inline-flex items-center justify-center"><Github /></div>
                <div className="h-10 w-10 inline-flex items-center justify-center"><Linkedin/></div>
                <div className="h-10 w-10 inline-flex items-center justify-center"><Twitter /></div>
            </div>
        </div>
      </div>
    </footer>
  );
}
