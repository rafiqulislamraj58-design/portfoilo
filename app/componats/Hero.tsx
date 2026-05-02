"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaFacebook, FaReact, FaNodeJs } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss } from "react-icons/si";
import Image from "next/image";

const roles = ["Web Developer", "React Developer", "Node.js Expert"];

export default function Hero() {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [j, setJ] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[i];

    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.substring(0, j + 1));
        setJ(j + 1);

        if (j + 1 === current.length) setDeleting(true);
      } else {
        setText(current.substring(0, j - 1));
        setJ(j - 1);

        if (j - 1 === 0) {
          setDeleting(false);
          setI((i + 1) % roles.length);
        }
      }
    }, deleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [j, deleting, i]);

  return (
    <section className="relative min-h-screen flex items-center justify-between px-6 md:px-16 bg-black text-white overflow-hidden">

      {/* 🌊 BACKGROUND GLOW LAYERS */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute w-[600px] h-[600px] bg-cyan-500/20 blur-[120px] rounded-full top-[-150px] left-[-150px] animate-pulse" />
        <div className="absolute w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full bottom-[-150px] right-[-150px] animate-pulse" />
        <div className="absolute w-[400px] h-[400px] bg-blue-500/20 blur-[140px] rounded-full top-[30%] left-[40%] animate-pulse" />
      </div>

      {/* FLOATING ICONS */}
      <div className="absolute inset-0 pointer-events-none z-10">

        <motion.div
          animate={{ y: [0, -25, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-20 left-10 text-cyan-400 text-4xl opacity-30"
        >
          <FaReact />
        </motion.div>

        <motion.div
          animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute top-40 right-20 text-white text-3xl opacity-20"
        >
          <SiNextdotjs />
        </motion.div>

        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute bottom-32 left-20 text-green-400 text-4xl opacity-25"
        >
          <FaNodeJs />
        </motion.div>

        <motion.div
          animate={{ y: [0, 25, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 6.5, repeat: Infinity }}
          className="absolute bottom-20 right-10 text-cyan-300 text-4xl opacity-20"
        >
          <SiTailwindcss />
        </motion.div>
      </div>

      {/* LEFT CONTENT */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="z-20 max-w-xl"
      >
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
          Rafiqul Islam Raj
        </h1>

        <p className="mt-4 text-2xl font-mono text-gray-300">
          {text}
          <span className="text-cyan-400 animate-pulse">|</span>
        </p>

        <p className="mt-4 text-gray-400 leading-relaxed">
          I build modern, fast and scalable web applications with React & Next.js.
        </p>

        {/* BUTTONS */}
        <div className="mt-6 flex gap-4">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg shadow-lg transition"
          >
            Hire Me
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 border border-cyan-400 hover:bg-cyan-400 hover:text-black rounded-lg transition"
          >
            View Work
          </motion.a>
        </div>

        {/* SOCIAL */}
        <div className="flex gap-5 mt-6 text-2xl text-gray-400">
          {[FaGithub, FaLinkedin, FaFacebook].map((Icon, idx) => (
            <motion.a
              key={idx}
              href="#"
              whileHover={{ y: -4, scale: 1.2 }}
              className="hover:text-cyan-400 transition"
            >
              <Icon />
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* RIGHT IMAGE */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, x: 60 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        whileHover={{ scale: 1.05, rotate: 1 }}
        className="z-20"
      >
        <div className="relative w-[280px] h-[320px] md:w-[320px] md:h-[380px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
          <Image
            src="/banner.jpg"
            alt="Banner"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 100vw"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      </motion.div>

    </section>
  );
}