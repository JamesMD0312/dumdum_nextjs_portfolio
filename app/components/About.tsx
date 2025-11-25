import NeonShape from "./NeonShape";

export default function About() {
  return (
    <section id="about" className="relative py-20 px-8 text-[#ededed] flex flex-col items-center text-center overflow-hidden">
      {/* Neon Shapes */}
      <NeonShape size={128} color="#bb00ff" top="-32px" left="-32px" opacity={15} animation="animate-pulse-slow"/>
      <NeonShape size={128} color="#ff33ff" bottom="-32px" right="-32px" opacity={15} animation="animate-pulse-slow"/>
      
      {/* Content */}
      <div className="relative z-10 max-w-2xl">
        <h2 className="text-4xl font-bold mb-6 text-[#bb00ff] drop-shadow-[0_0_8px_#bb00ff]">About Me</h2>
        <p className="mb-4">
          Hi! Im a passionate gamer and coder who loves exploring new worlds—both virtual and digital.
        </p>
        <p className="mb-4">
          I enjoy building projects that merge creativity with technology, from developing small games to creating interactive websites.
        </p>
        <p>
          My goal is to keep improving my skills in both gaming and coding, creating experiences that are fun, engaging, and innovative.
        </p>
      </div>
    </section>
  );
}
