export default function Footer() {
  return (
    <footer className="relative py-12 text-center text-[#ededed] bg-[#111] overflow-hidden">
      {/* Neon Glow Background */}
      <div className="absolute inset-0">
        <div className="w-72 h-72 bg-[#bb00ff] opacity-20 rounded-full blur-3xl absolute -top-20 -left-20 animate-pulse"></div>
        <div className="w-72 h-72 bg-[#ff33ff] opacity-20 rounded-full blur-3xl absolute -bottom-20 -right-20 animate-pulse"></div>
      </div>

      {/* Footer Content */}
      <div className="relative z-10">
        <p>&copy; {new Date().getFullYear()} James Matthew Dumdum. All rights reserved.</p>
        <div className="flex justify-center gap-6 mt-4">
          <a 
            href="https://github.com/JamesMD0312" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[#bb00ff] hover:text-[#ff33ff] font-bold drop-shadow-[0_0_8px_#bb00ff]"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
