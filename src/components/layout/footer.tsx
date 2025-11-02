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
    <footer className="w-full border-t border-border/20 bg-background/50 backdrop-blur-sm mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
                 <Link href="/" className="flex items-center gap-2">
                    <Code className="h-7 w-7 text-primary" />
                    <span className="text-lg font-bold">Khaled Sherif</span>
                </Link>
                <p className="text-muted-foreground max-w-md">
                    A passionate STEM student dedicated to building a sustainable future through technology and innovation.
                </p>
                 <div className="flex space-x-2 pt-2">
                    <Button asChild variant="ghost" size="icon">
                        <Link href="#"><Github /></Link>
                    </Button>
                     <Button asChild variant="ghost" size="icon">
                        <Link href="#"><Linkedin/></Link>
                    </Button>
                     <Button asChild variant="ghost" size="icon">
                        <Link href="#"><Twitter /></Link>
                    </Button>
                </div>
            </div>
            <div className="lg:col-span-2">
                 <h3 className="font-semibold text-primary-foreground mb-4">Navigation</h3>
                 <ul className="space-y-2">
                    {navLinks.map(link => (
                        <li key={link.href}>
                            <a href={link.href} onClick={(e) => handleLinkClick(e, link.href)} className="text-muted-foreground hover:text-primary-foreground transition-colors">
                                {link.label}
                            </a>
                        </li>
                    ))}
                 </ul>
            </div>
            <div className="lg:col-span-2">
                 <h3 className="font-semibold text-primary-foreground mb-4">My Work</h3>
                 <ul className="space-y-2">
                     <li>
                        <a href="#projects" onClick={(e) => handleLinkClick(e, "#projects")} className="text-muted-foreground hover:text-primary-foreground transition-colors">
                            Projects
                        </a>
                     </li>
                     <li>
                        <a href="#honors" onClick={(e) => handleLinkClick(e, "#honors")} className="text-muted-foreground hover:text-primary-foreground transition-colors">
                            Honors
                        </a>
                     </li>
                 </ul>
            </div>
             <div className="lg:col-span-3">
                 <h3 className="font-semibold text-primary-foreground mb-4">Get In Touch</h3>
                 <p className="text-muted-foreground mb-4">Ready to build something amazing? Let's connect.</p>
                 <Button asChild>
                     <a href="#contact" onClick={(e) => handleLinkClick(e, "#contact")}>Contact Me</a>
                 </Button>
            </div>
        </div>
        <div className="mt-12 border-t border-border/20 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Khaled Sherif. All rights reserved.
            </p>
        </div>
      </div>
    </footer>
  );
}
