import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
      <div className="max-w-4xl mx-auto">
        <Card className="bg-card/50 backdrop-blur-sm border-primary/20 shadow-lg">
          <CardHeader>
            <CardTitle className="text-4xl sm:text-5xl font-bold tracking-tight text-center text-primary-foreground">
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
    </div>
  );
}
