"use client";
import {
  FaReact,
  FaNodeJs,
  FaGithub,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
} from "react-icons/si";

const skills = [
  { name: "React", level: "90%", icon: <FaReact /> },
  { name: "Next.js", level: "85%", icon: <SiNextdotjs /> },
  { name: "Tailwind", level: "95%", icon: <SiTailwindcss /> },
  { name: "Node.js", level: "85%", icon: <FaNodeJs /> },
  { name: "MongoDB", level: "80%", icon: <SiMongodb /> },
];

const projects = [
  {
    name: "Bejewelled Project",
    link: "https://bejewelled-marshmallow-bcac48.netlify.app/",
  },
  {
    name: "Sunflower Project",
    link: "https://heartfelt-sunflower-5c85c9.netlify.app/",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="px-10 py-24 bg-gradient-to-b from-black via-[#020617] to-black text-white"
    >
      {/* TITLE */}
      <h2 className="text-4xl font-bold text-center mb-14 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
        Skills & Projects
      </h2>

      {/* SKILLS GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {skills.map((skill) => (
          <div
            key={skill.name}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-cyan-400 transition shadow-lg"
          >
            {/* Icon + Name */}
            <div className="flex items-center gap-3 mb-4 text-cyan-400 text-2xl">
              {skill.icon}
              <span className="text-white text-lg">{skill.name}</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-gray-700 rounded">
              <div
                className="h-2 bg-cyan-400 rounded transition-all duration-500"
                style={{ width: skill.level }}
              />
            </div>

            <p className="text-sm text-gray-400 mt-2">{skill.level}</p>
          </div>
        ))}
      </div>

      {/* PROJECTS */}
      <div className="mt-20 max-w-5xl mx-auto">
        <h3 className="text-3xl mb-8 text-cyan-400 text-center">
          Featured Projects
        </h3>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project) => (
            <div
              key={project.name}
              className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-cyan-400 transition shadow-lg"
            >
              <h4 className="text-xl font-semibold mb-4">
                {project.name}
              </h4>

              <a
                href={project.link}
                target="_blank"
                className="flex items-center gap-2 text-cyan-400 hover:underline"
              >
                <FaGithub />
                Live Preview
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}