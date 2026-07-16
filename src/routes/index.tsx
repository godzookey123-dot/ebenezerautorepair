import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "~/components/Hero";
import { Services } from "~/components/Services";
import { Testimonials } from "~/components/Testimonials";
import { About } from "~/components/About";
import { Contact } from "~/components/Contact";
import { Footer } from "~/components/Footer";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Testimonials />
      <About />
      <Contact />
      <Footer />
    </>
  );
}
