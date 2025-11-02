import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Twitter, Award, Medal, BrainCircuit, Users, HandHeart, Trophy, Star } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "./contact/contact-form";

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

const honors = [
  {
    icon: Trophy,
    title: "Gold Medal, EISTF",
    description: "Awarded the gold medal at the Egypt International Science and Technology Fair for innovative project design and execution.",
  },
  {
    icon: Award,
    title: "4th Place, Blastoff Science Fair",
    description: "Ranked 4th in the Biomedical Engineering category for developing a novel health technology solution.",
  },
  {
    icon: Star,
    title: "Top 4% in STEM Admissions",
    description: "Achieved a ranking in the top 4% of applicants on the rigorous national STEM school admissions test.",
  },
  {
    icon: BrainCircuit,
    title: "1st Place, Purple Comet! Math Meet",
    description: "As part of Team Euler, our team ranked 1st nationally in this international online team mathematics competition.",
  },
  {
    icon: Award,
    title: "National STEM School Innovation Award",
    description:
      "Awarded for the novel approach in the EEG-based health monitoring system, recognizing its potential for social impact and technical sophistication.",
  },
  {
    icon: Medal,
    title: "Robotics Nationals Qualification",
    description:
      "Led our school's team to qualify for the national robotics competition, placing in the top 5% among hundreds of teams in the regional qualifiers.",
  },
];

const activities = [
    {
      icon: Users,
      title: "Sadat STEMpire",
      description: "Instructed 1,500+ students, developed 20+ advanced assessments, and mentored 160+ students into national STEM schools.",
    },
    {
      icon: Users,
      title: "Endeavor Juniors' Lead Supervisor",
      description: "Mentored 200+ students in project innovation, evaluated 150+ research milestones, and orchestrated 10+ skill-building workshops.",
    },
    {
      icon: HandHeart,
      title: "Resala STEM Volunteer",
      description: "Distributed meals to 200+ homeless individuals, facilitated the restoration of 15+ homes, and spearheaded 5+ large-scale community clean-up initiatives.",
    },
]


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
        <section id="home" className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] gap-12 py-12 text-center relative">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(41,200,126,0.15)_0%,transparent_60%)]"></div>

          <div className="space-y-6">
            <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold tracking-tighter text-foreground font-headline">
              I build <span className="title-stroke">innovative</span> <br />
              tech solutions.
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              I&apos;m Khaled Sherif, a STEM student passionate about programming, sustainability, and leveraging technology to solve real-world problems.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Button asChild size="lg">
                <Link href="#contact">
                  Get in Touch <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="#projects">View Projects</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="about" className="py-24">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-card/50 backdrop-blur-sm border-primary/20 shadow-lg">
              <CardHeader>
                <CardTitle className="text-4xl sm:text-5xl font-bold tracking-tight text-center text-foreground">
                  About Me
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 md:p-8 text-lg space-y-6">
                <p className="text-muted-foreground">
                  I am a driven and innovative STEM student with a profound passion
                  for leveraging technology to create a more sustainable future. My
                  journey is fueled by a curiosity for how things work and a desire
                  to solve real-world problems.
                </p>
                <p className="text-muted-foreground">
                  My core interests lie at the intersection of sustainability,
                  innovation, and technology. I am particularly fascinated by renewable
                  energy, smart systems, and the application of programming to
                  develop efficient and impactful solutions. From building water
                  recycling prototypes to exploring brain-computer interfaces, I am
                  constantly seeking new challenges that push the boundaries of my
                  knowledge.
                </p>
                <p className="text-muted-foreground">
                  As a leader in my school's robotics club and a participant in
                  various STEM competitions, I thrive in collaborative environments
                  where creativity and critical thinking are paramount. I believe that
                  the next generation of technology holds the key to addressing our
                  planet's most pressing environmental challenges, and I am excited
                  to be part of that change.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="projects" className="py-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl text-foreground">
              My <span className="title-stroke">Projects</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
               A selection of projects that showcase my passion for technology and problem-solving.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => {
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
                    <CardDescription className="pt-2 min-h-[120px]">{project.description}</CardDescription>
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

        <section id="honors" className="py-24">
            <div className="text-center mb-16">
                <h1 className="text-5xl font-bold tracking-tight sm:text-7xl text-foreground">
                <span className="title-stroke">Honors</span> &amp; Awards
                </h1>
                <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
                Recognition of my dedication and achievements in various STEM fields.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {honors.map((honor, index) => (
                <Card key={index} className="bg-card/50 backdrop-blur-sm border-primary/20 shadow-lg flex flex-col text-center items-center p-8 transition-all duration-300 hover:-translate-y-2 hover:border-primary/50">
                    <div className="mb-6">
                    <honor.icon className="h-16 w-16 text-primary" />
                    </div>
                    <CardHeader className="p-0">
                    <CardTitle className="text-2xl">{honor.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 mt-4 flex-grow">
                    <p className="text-muted-foreground">
                        {honor.description}
                    </p>
                    </CardContent>
                </Card>
                ))}
            </div>
        </section>

        <section id="activities" className="py-24">
            <div className="text-center mb-16">
                <h1 className="text-5xl font-bold tracking-tight sm:text-7xl text-foreground">
                Leadership &amp; <span className="title-stroke">Volunteering</span>
                </h1>
                <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
                Engaging with and giving back to my community.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {activities.map((activity, index) => (
                <Card key={index} className="bg-card/50 backdrop-blur-sm border-primary/20 shadow-lg flex flex-col text-center items-center p-8 transition-all duration-300 hover:-translate-y-2 hover:border-primary/50">
                    <div className="mb-6">
                    <activity.icon className="h-16 w-16 text-primary" />
                    </div>
                    <CardHeader className="p-0">
                    <CardTitle className="text-2xl">{activity.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 mt-4 flex-grow">
                    <p className="text-muted-foreground">
                        {activity.description}
                    </p>
                    </CardContent>
                </Card>
                ))}
            </div>
        </section>
        
        <section id="contact" className="py-24">
            <div className="container mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold tracking-tight sm:text-6xl text-foreground">
                    Get In Touch
                    </h1>
                    <p className="mt-4 text-xl text-muted-foreground">
                    Have a question or want to work together? Send me a message.
                    </p>
                </div>
                <ContactForm />
            </div>
        </section>

      </div>
    </>
  );
}
