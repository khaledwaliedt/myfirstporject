import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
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

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 animate-fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl text-primary-foreground">
          My Projects
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          A selection of projects that showcase my passion for technology and
          problem-solving.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => {
          const image = PlaceHolderImages.find(img => img.id === project.image_id);
          return (
            <Card key={index} className="flex flex-col overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
              {image && (
                <div className="relative h-48 w-full">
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
                <CardDescription className="pt-2">{project.description}</CardDescription>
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
    </div>
  );
}
