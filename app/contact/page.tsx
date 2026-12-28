import Navbar from "@/components/Navbar";
import Contact from "@/components/sections/Contact";
import PageGuides from "@/components/PageGuides";

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="relative mt-20 flex w-full flex-1 flex-col items-center">
        <PageGuides />
        <Contact />
      </div>
    </div>
  );
}
