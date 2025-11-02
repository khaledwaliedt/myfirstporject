import { Award, Medal, BrainCircuit } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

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
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 animate-fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl text-primary-foreground">
          Honors & Awards
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Recognition of my dedication and achievements in various STEM fields.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        {honors.map((honor, index) => (
          <Card key={index} className="overflow-hidden transition-all duration-300 hover:border-primary/60 hover:shadow-lg">
            <div className="flex flex-col sm:flex-row items-center">
              <div className="p-6 bg-primary/10 sm:border-r">
                <honor.icon className="h-12 w-12 text-primary" />
              </div>
              <div className="flex-1">
                <CardHeader>
                  <CardTitle className="text-xl">{honor.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {honor.description}
                  </p>
                </CardContent>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
