import Image from "next/image";

export default function Hero() {
  return (
    <div className="flex flex-col items-center justify-center px-4">
      <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-[0_0_60px_rgba(187,0,255,0.7)] mb-6">
        <Image
          src="/profilepic.jpg"
          alt="Profile Picture"
          className="object-cover w-full h-full"
          fill
          priority
        />
      </div>
      <h1 className="text-3xl md:text-4xl font-bold text-[#bb00ff] drop-shadow-[0_0_8px_#bb00ff]">
        James Matthew Dumdum
      </h1>
      <p className="text-gray-300 mt-2 text-center">
        Passionate Gamer & Developer
      </p>
    </div>
  );
}
