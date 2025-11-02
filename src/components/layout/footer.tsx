"use client";

import { Code, Github, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#honors", label: "Honors" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="w-full border-t border-border/20 bg-background/90 backdrop-blur-sm mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center justify-center gap-6">
           <div onClick={() => {
                const targetElement = document.getElementById('home');
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: "smooth" });
                }
           }} className="flex items-center gap-2 cursor-pointer">
              <Code className="h-7 w-7 text-primary" />
              <span className="text-lg font-bold">Khaled Sherif</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map(link => (
                <a key={link.href} onClick={(e) => handleLinkClick(e, link.href)} className="text-muted-foreground hover:text-primary-foreground transition-colors cursor-pointer">
                    {link.label}
                </a>
            ))}
          </nav>
        </div>
        <div className="mt-8 border-t border-border/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center sm:text-left">
            © {new Date().getFullYear()} Khaled Sherif. All rights reserved.
            </p>
             <div className="flex space-x-2">
                <Button variant="ghost" size="icon">
                    <Github />
                </Button>
                 <Button variant="ghost" size="icon">
                    <Linkedin/>
                </Button>
                 <Button variant="ghost" size="icon">
                    <Twitter />
                </Button>
            </div>
        </div>
      </div>
    </footer>
  );
}
