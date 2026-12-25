import type { Metadata } from "next";
import CallToAction from "@/components/CallToAction";
import Navbar from "@/components/Navbar";
import Blog from "@/components/sections/Blog";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/HeroOptimized";
import Spacer from "@/components/Spacer";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Testimonials from "@/components/sections/Testimonials";
import PageGuides from "@/components/PageGuides";

export const metadata: Metadata = {
  title: "tayo.",
  description:
    "i build stuff.",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "tayo.",
    description:
      "i build stuff.",
  },
};

export default function Home() {
  return (
    <div className="flex scroll-smooth relative flex-col h-full items-center">
      <PageGuides />
      <Navbar />
      <Hero />
      <Spacer />
      <About />
      <Spacer />
      <Projects />
      <Spacer />
      <Blog />
      {/* <Testimonials /> */}
      <Contact />
    </div>
  );
}
