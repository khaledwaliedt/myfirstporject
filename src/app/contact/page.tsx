import { ContactForm } from "./contact-form";

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 animate-fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl text-primary-foreground">
          Get In Touch
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Have a question or want to work together? Send me a message.
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
