"use client";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="px-10 py-24 bg-gradient-to-b from-black via-[#020617] to-black text-white relative overflow-hidden"
    >
      {/* Glow Effects */}
      <div className="absolute w-[400px] h-[400px] bg-cyan-500 opacity-10 blur-3xl rounded-full top-0 left-0"></div>
      <div className="absolute w-[300px] h-[300px] bg-purple-500 opacity-10 blur-3xl rounded-full bottom-0 right-0"></div>

      {/* Title */}
      <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
        Contact Me
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">

        {/* FORM */}
        <div className="backdrop-blur-lg bg-white/5 border border-white/10 p-8 rounded-2xl shadow-xl">
          <form className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded bg-black/60 border border-gray-700 focus:border-cyan-400 outline-none transition"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded bg-black/60 border border-gray-700 focus:border-cyan-400 outline-none transition"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full p-3 rounded bg-black/60 border border-gray-700 focus:border-cyan-400 outline-none transition"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full p-3 rounded bg-black/60 border border-gray-700 focus:border-cyan-400 outline-none transition"
            />

            <button
              type="submit"
              className="w-full py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg font-semibold transition shadow-lg"
            >
              Send Message 🚀
            </button>
          </form>
        </div>

        {/* CONTACT INFO */}
        <div className="flex flex-col justify-center gap-6">

          <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl hover:border-cyan-400 transition">
            <FaEnvelope className="text-cyan-400 text-xl" />
            <span className="text-gray-300">rafiqulislamraj58@gmail.com</span>
          </div>

          <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl hover:border-cyan-400 transition">
            <FaPhone className="text-cyan-400 text-xl" />
            <span className="text-gray-300">+880 1942-309024</span>
          </div>

          <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl hover:border-cyan-400 transition">
            <FaMapMarkerAlt className="text-cyan-400 text-xl" />
            <span className="text-gray-300">Bangladesh</span>
          </div>

        </div>
      </div>
    </section>
  );
}