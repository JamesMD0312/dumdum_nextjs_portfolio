import NeonShape from "./NeonShape";

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 px-8 text-center text-[#ededed] overflow-hidden">
      {/* Neon Shapes */}
<NeonShape size={144} color="#bb00ff" top="-40px" right="-40px" opacity={12} animation="animate-pulse-slow"/>
<NeonShape size={128} color="#ff33ff" bottom="-40px" left="-40px" opacity={12} animation="animate-pulse-slow"/>

      
      {/* Neon Glow Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-72 h-72 bg-[#bb00ff] opacity-15 rounded-full blur-3xl absolute -top-20 -right-20 animate-pulse"></div>
        <div className="w-72 h-72 bg-[#ff33ff] opacity-15 rounded-full blur-3xl absolute -bottom-20 -left-20 animate-pulse"></div>
      </div>

      {/* Section Content */}
      <div className="relative z-10">
        <h2 className="text-4xl font-bold mb-12 text-[#bb00ff] drop-shadow-[0_0_8px_#bb00ff]">
          Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-[#1a0a1a] p-6 rounded-xl border border-[#bb00ff50] shadow-[0_0_15px_rgba(187,0,255,0.2)]">
            <h3 className="text-xl font-bold mb-3 text-[#bb00ff]">Programming</h3>
            <ul className="text-gray-300">
              <li>JavaScript / TypeScript</li>
              <li>React / Next.js</li>
              <li>HTML & CSS / Tailwind</li>
            </ul>
          </div>
          <div className="bg-[#1a0a1a] p-6 rounded-xl border border-[#bb00ff50] shadow-[0_0_15px_rgba(187,0,255,0.2)]">
            <h3 className="text-xl font-bold mb-3 text-[#bb00ff]">Other Skills</h3>
            <ul className="text-gray-300">
              <li>Game Design & Strategy</li>
              <li>Problem Solving</li>
              <li>Collaboration & Teamwork</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
