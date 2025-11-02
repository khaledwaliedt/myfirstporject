import { Award, Medal, BrainCircuit } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const honors = [
  {
    icon: Award,
    title: "National STEM School Innovation Award",
    description: "Awarded for the novel approach in the EEG-based health monitoring system, recognizing its potential for social impact and technical sophistication.",
  },
  {
    icon: Medal,
    title: "Robotics Nationals Qualification",
    description: "Led our school's team to qualify for the national robotics competition, placing in the top 5% among hundreds of teams in the regional qualifiers.",
  },
  {
    icon: BrainCircuit,
    title: "Math Olympiad Distinction",
    description: "Achieved a distinction in the National Math Olympiad, ranking among the top 10% of participants nationwide through rigorous problem-solving tests.",
  },
];

export default function HonorsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl text-primary-foreground">
          <span className="title-stroke">Honors</span> & Awards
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

       <div className="text-center mt-20">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground">
            Want to see my work?
          </h2>
          <Button asChild size="lg" className="mt-6">
            <Link href="/projects">
              Explore Projects
            </Link>
          </Button>
        </div>
    </div>
  );
}
