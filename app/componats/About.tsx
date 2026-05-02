"use client";

import Marquee from "react-fast-marquee";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
} from "react-icons/si";

export default function About() {
  return (
    <section
      id="about"
      className="relative px-6 md:px-16 py-28 bg-black text-white overflow-hidden"
    >
      {/* GLOW BACKGROUNDS */}
      <div className="absolute top-[-120px] left-[-120px] w-[300px] h-[300px] bg-cyan-500/30 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-120px] right-[-120px] w-[300px] h-[300px] bg-blue-600/30 blur-[120px] rounded-full" />

      {/* TITLE */}
      <h2 className="text-center text-4xl md:text-5xl font-bold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
        About Me
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* LEFT */}
        <div className="space-y-6">
          <p className="text-gray-300 text-lg leading-relaxed">
            I am a passionate{" "}
            <span className="text-cyan-400 font-semibold">
              Full Stack Developer
            </span>{" "}
            from Bangladesh, building modern, scalable, and high-performance web applications.
          </p>

          <p className="text-gray-400">
            I focus on clean architecture, smooth UI/UX, and turning ideas into real-world products using modern technologies.
          </p>

          {/* CONTACT CARD */}
          <div className="mt-8 p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-xl space-y-4">
            
            <div className="flex items-center gap-3 text-gray-300">
              <FaMapMarkerAlt className="text-cyan-400" />
              Bangladesh
            </div>

            <div className="flex items-center gap-3 text-gray-300">
              <FaPhone className="text-cyan-400" />
              +880 1942-309024
            </div>

            <div className="flex items-center gap-3 text-gray-300">
              <FaEnvelope className="text-cyan-400" />
              rafiqulislamraj58@gmail.com
            </div>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 blur-2xl rounded-3xl group-hover:blur-3xl transition" />

          <div className="relative p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl">
            <h3 className="text-xl font-semibold text-cyan-400 mb-6">
              Quick Info
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>💻 Full Stack Development</li>
              <li>⚡ Modern Web Applications</li>
              <li>🚀 Clean & Scalable Architecture</li>
              <li>🌐 Freelance & Real Projects</li>
            </ul>
          </div>
        </div>
      </div>

      {/* MARQUEE */}
      <div className="mt-20 relative z-10">
        <Marquee speed={55} gradient={false} pauseOnHover>
          <div className="flex gap-20 text-4xl text-cyan-400 items-center">
            <FaReact className="hover:scale-125 transition" />
            <SiNextdotjs className="hover:scale-125 transition" />
            <SiTailwindcss className="hover:scale-125 transition" />
            <FaNodeJs className="hover:scale-125 transition" />
            <SiMongodb className="hover:scale-125 transition" />

            <FaReact />
            <SiNextdotjs />
            <SiTailwindcss />
            <FaNodeJs />
            <SiMongodb />
          </div>
        </Marquee>
      </div>

      {/* FLOATING ICONS */}
      <div className="absolute inset-0 pointer-events-none">
        <FaReact className="absolute top-20 left-10 text-cyan-400/30 text-5xl animate-bounce" />
        <SiNextdotjs className="absolute bottom-24 left-20 text-white/20 text-4xl animate-pulse" />
        <FaNodeJs className="absolute top-40 right-16 text-green-400/20 text-5xl animate-bounce" />
        <SiTailwindcss className="absolute bottom-40 right-10 text-cyan-300/20 text-5xl animate-pulse" />
      </div>
    </section>
  );
}