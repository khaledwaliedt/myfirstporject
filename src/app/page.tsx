import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Twitter } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "EEG-Based Health Monitoring System",
    description:
      "Developed a non-invasive health monitoring system using Electroencephalography (EEG) to analyze brain signals for early detection of neurological abnormalities. The project involved signal processing, machine learning model training, and a custom user interface for data visualization.",
    image_id: "eeg-system",
    tags: ["Health Tech", "Machine Learning", "Signal Processing"],
  },
  {
    title: "Robotics Club Leadership",
    description:
      "Led a team of 15 students in the National Robotics Competition. As the team captain and lead programmer, I was responsible for designing the robot's control system, developing autonomous algorithms, and mentoring junior members. Our team successfully qualified for the nationals.",
    image_id: "robotics-club",
    tags: ["Robotics", "Leadership", "C++", "Python"],
  },
  {
    title: "Water Recycling and Sustainability Prototype",
    description:
      "Designed and built a functional prototype for a small-scale greywater recycling system for residential use. This project focused on creating an affordable, low-maintenance solution using multi-stage filtration and IoT-based monitoring to track water quality and system efficiency.",
    image_id: "water-recycling",
    tags: ["Sustainability", "IoT", "Engineering"],
  },
];

export default function Home() {
  const profileImage = PlaceHolderImages.find(
    (image) => image.id === "profile-picture"
  );

  return (
    <>
      <div className="fixed left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 hidden md:flex flex-col items-center space-y-4">
          <span className="text-sm uppercase tracking-widest [writing-mode:vertical-lr] rotate-180">Follow Me</span>
          <div className="w-px h-16 bg-muted-foreground/50"></div>
          <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Github size={20}/>
          </Link>
          <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin size={20}/>
          </Link>
          <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Twitter size={20}/>
          </Link>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <section className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] gap-12 py-12 text-center relative">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(168,254,86,0.15)_0%,transparent_60%)]"></div>

          <div className="space-y-6">
            <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold tracking-tighter text-primary-foreground font-headline">
              I build <span className="title-stroke">innovative</span> <br />
              tech solutions.
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              I&apos;m Khaled Sherif, a STEM student passionate about programming, sustainability, and leveraging technology to solve real-world problems.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Button asChild size="lg">
                <Link href="/contact">
                  Get in Touch <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/projects">View Projects</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl text-primary-foreground">
              Latest <span className="title-stroke">Projects</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              A selection of my work.
            </p>
             <div className="mt-8">
              <Button asChild variant="outline">
                <Link href="/projects">See all projects <ArrowRight className="ml-2" /></Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((project, index) => {
              const image = PlaceHolderImages.find(img => img.id === project.image_id);
              return (
                <Card key={index} className="flex flex-col overflow-hidden bg-card/50 backdrop-blur-sm border-primary/10 transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl">
                  {image && (
                    <div className="relative h-56 w-full">
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    <CardDescription className="pt-2 min-h-[100px]">{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow flex items-end">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="overflow-hidden py-24">
            <div className="relative flex gap-8 whitespace-nowrap animate-marquee">
                <h2 className="text-7xl font-semibold uppercase text-primary-foreground">My Skills</h2>
                <h2 className="text-7xl font-semibold uppercase title-stroke">What I do</h2>
                <h2 className="text-7xl font-semibold uppercase text-primary-foreground">My Skills</h2>
                <h2 className="text-7xl font-semibold uppercase title-stroke">What I do</h2>
                <h2 className="text-7xl font-semibold uppercase text-primary-foreground">My Skills</h2>
                <h2 className="text-7xl font-semibold uppercase title-stroke">What I do</h2>
                <h2 className="text-7xl font-semibold uppercase text-primary-foreground">My Skills</h2>
                <h2 className="text-7xl font-semibold uppercase title-stroke">What I do</h2>
            </div>
        </section>

      </div>
    </>
  );
}
