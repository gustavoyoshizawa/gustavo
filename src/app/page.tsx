import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Career from "@/components/Career";
import Certifications from "@/components/Certifications";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fcfcfc] dark:bg-[#0d0d0d] text-[#111111] dark:text-[#ffffff] transition-colors duration-300">
      {/* Floating Pill Navbar */}
      <Navbar />

      {/* Main Contained Wrapper (max-w-4xl) */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Hero />
        <Career />
        <Certifications />
        <Projects />
        <Footer />
      </div>
    </main>
  );
}
