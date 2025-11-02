import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const profileImage = PlaceHolderImages.find(
    (image) => image.id === "profile-picture"
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <section className="flex flex-col md:flex-row items-center justify-center min-h-[calc(100vh-12rem)] gap-12 py-12 text-center md:text-left">
        <div className="md:w-1/2 animate-fade-in space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-primary-foreground">
            Khaled Sherif
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto md:mx-0">
            STEM student passionate about programming and sustainability.
          </p>
          <div className="flex gap-4 justify-center md:justify-start pt-4">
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
        <div className="md:w-1/3 animate-fade-in [animation-delay:200ms]">
          {profileImage && (
            <Image
              src={profileImage.imageUrl}
              alt={profileImage.description}
              width={400}
              height={400}
              className="rounded-full aspect-square object-cover border-4 border-primary/20 shadow-lg mx-auto"
              data-ai-hint={profileImage.imageHint}
              priority
            />
          )}
        </div>
      </section>
    </div>
  );
}
