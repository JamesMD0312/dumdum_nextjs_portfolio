import NeonShape from "./NeonShape";


export default function Contact() {
  return (
    <section id="contact" className="py-20 px-8 text-[#ededed]">
          {/* Neon Shapes */}
              <NeonShape size={144} color="#bb00ff" top="-32px" right="-32px" opacity={12} animation="animate-pulse-slow"/>
<NeonShape size={128} color="#ff33ff" bottom="-32px" left="-32px" opacity={12} animation="animate-pulse-slow"/>

      <h2 className="text-4xl font-bold mb-12 text-[#bb00ff] drop-shadow-[0_0_8px_#bb00ff] text-center">
        Contact Me
      </h2>

      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12">

        {/* Contact Info */}
        <div className="flex-1 space-y-4 text-center md:text-left">
          <p>Email: 
            <a 
              href="mailto:jamesmatthew.dumdum-22@cpu.edu.ph" 
              className="text-[#ff33ff] hover:text-[#bb00ff]"
            >
              jamesmatthew.dumdum-22@cpu.edu.ph
            </a>
          </p>
          <p>Location: Iloilo City, Philippines</p>
          <div className="flex justify-center md:justify-start gap-4 mt-2">
            <a 
              href="https://github.com/JamesMD0312" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#bb00ff] hover:text-[#ff33ff] font-bold"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <form className="flex-1 flex flex-col gap-4 bg-[#1a0a1a] p-6 rounded-xl border border-[#bb00ff50] shadow-[0_0_15px_rgba(187,0,255,0.2)]">
          <input type="text" placeholder="Your Name" required
            className="p-3 rounded-lg bg-[#0a0a0a] border border-[#444] text-[#ededed] focus:border-[#bb00ff] focus:ring-1 focus:ring-[#bb00ff]" />
          <input type="email" placeholder="Your Email" required
            className="p-3 rounded-lg bg-[#0a0a0a] border border-[#444] text-[#ededed] focus:border-[#bb00ff] focus:ring-1 focus:ring-[#bb00ff]" />
          <input type="text" placeholder="Subject" required
            className="p-3 rounded-lg bg-[#0a0a0a] border border-[#444] text-[#ededed] focus:border-[#bb00ff] focus:ring-1 focus:ring-[#bb00ff]" />
          <textarea placeholder="Your Message" required rows={5}
            className="p-3 rounded-lg bg-[#0a0a0a] border border-[#444] text-[#ededed] focus:border-[#bb00ff] focus:ring-1 focus:ring-[#bb00ff]"></textarea>
          <button type="submit" className="p-3 bg-[#bb00ff] text-black font-bold rounded-lg hover:bg-[#ff33ff] transition-colors">
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
}
