"use client";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      sections.forEach(section => {
        const top = (section as HTMLElement).offsetTop;
        const height = (section as HTMLElement).offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveSection(section.id);
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-black/60 backdrop-blur-md py-4">
      <ul className="flex justify-center gap-8 text-[#ededed] font-medium">
        {["about","skills","projects","contact"].map(id => (
          <li key={id}>
            <a href={`#${id}`}
               className={`${
                 activeSection === id
                   ? "text-[#bb00ff] font-bold drop-shadow-[0_0_8px_#bb00ff]"
                   : "hover:text-[#bb00ff] transition-colors duration-200"
               }`}>
              {id.charAt(0).toUpperCase()+id.slice(1)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
