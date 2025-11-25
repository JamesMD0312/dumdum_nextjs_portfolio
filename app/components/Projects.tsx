import NeonShape from "./NeonShape";

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 px-8 text-center text-[#ededed] overflow-hidden">
         {/* Neon Shapes */}
      <NeonShape size={160} color="#bb00ff" top="-48px" left="-48px" opacity={12} animation="animate-pulse-slow"/>
<NeonShape size={144} color="#ff33ff" bottom="-48px" right="-48px" opacity={12} animation="animate-pulse-slow"/>

      
      {/* Neon Glow Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-80 h-80 bg-[#bb00ff] opacity-15 rounded-full blur-3xl absolute -top-24 -left-24 animate-pulse"></div>
        <div className="w-80 h-80 bg-[#ff33ff] opacity-15 rounded-full blur-3xl absolute -bottom-24 -right-24 animate-pulse"></div>
      </div>

      {/* Section Content */}
      <div className="relative z-10">
        <h2 className="text-4xl font-bold mb-12 text-[#bb00ff] drop-shadow-[0_0_8px_#bb00ff]">
          Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-[#1a0a1a] rounded-xl border border-[#bb00ff50] shadow-[0_0_15px_rgba(187,0,255,0.2)] p-5">
            <h3 className="text-xl font-bold mb-2 text-[#bb00ff]">My Web Portfolio</h3>
            <p className="text-gray-300 mb-2">A personal portfolio website built with Next.js and Tailwind CSS.</p>
            <a href="#" className="text-[#ff33ff] hover:text-[#bb00ff] font-bold">View Project</a>
          </div>
          <div className="bg-[#1a0a1a] rounded-xl border border-[#bb00ff50] shadow-[0_0_15px_rgba(187,0,255,0.2)] p-5">
            <h3 className="text-xl font-bold mb-2 text-[#bb00ff]">Mini Game</h3>
            <p className="text-gray-300 mb-2">A small browser-based game project showing strategy and coding skills.</p>
            <a href="#" className="text-[#ff33ff] hover:text-[#bb00ff] font-bold">View Project</a>
          </div>
        </div>
      </div>
    </section>
  );
}
