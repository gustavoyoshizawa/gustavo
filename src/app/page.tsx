import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Career from "@/components/Career";
import Certifications from "@/components/Certifications";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Floating Pill Navbar */}
      <Navbar />

      {/* Main Contained Wrapper (max-w-4xl) */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Hero />
        <Career />
        <Certifications />
        <Projects />
      </main>

      <Footer />
    </div>
  );
}
