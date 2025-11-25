import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Left Fixed Side */}
      <div className="w-1/3 bg-[#0a0a0a] flex flex-col items-center justify-center text-center text-[#ededed] sticky top-0">
        <Hero />
      </div>

      {/* Right Scrollable Side */}
      <div className="w-2/3 h-screen overflow-y-scroll scrollbar-thin scrollbar-thumb-purple-500 scrollbar-track-[#111] bg-[#111]">
        <Navbar />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
