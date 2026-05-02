"use client";
import { useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("about");

  const links = ["about", "skills", "contact"];

  return (
    <nav className="fixed w-full z-50 backdrop-blur-lg bg-black/40 border-b border-white/10 px-10 py-4 flex justify-between items-center">

      {/* LOGO */}
      <h1 className="font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
        Raj.dev
      </h1>

      {/* LINKS */}
      <div className="flex gap-8">
        {links.map((link) => (
          <a
            key={link}
            href={`#${link}`}
            onClick={() => setActive(link)}
            className={`relative text-white font-medium transition duration-300 
            hover:text-cyan-400
            ${active === link ? "text-cyan-400" : ""}`}
          >
            {link.charAt(0).toUpperCase() + link.slice(1)}

            {/* underline animation */}
            <span
              className={`absolute left-0 -bottom-1 h-[2px] bg-cyan-400 transition-all duration-300
              ${active === link ? "w-full" : "w-0 group-hover:w-full"}`}
            ></span>
          </a>
        ))}
      </div>
    </nav>
  );
}