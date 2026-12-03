import { motion } from "framer-motion";
import portfolioImage from "../assets/Portfolio.png";
import springIntoActionImage from "../assets/SpringIntoAction.png";
import lightsysImage from "../assets/Lightsys.png";
import proxyImage from "../assets/Proxy.png";
import cueTheMusicImage from "../assets/CueTheMusic.png";
import { FaGithub, FaLock } from "react-icons/fa";

interface Project {
  name: string;
  description: string;
  tech: string[];
  image: string;
  github?: string;
  privateRepository?: boolean;
}

const projects: Project[] = [
  {
    name: "Proxy",
    image: proxyImage,
    description:
      "AI agents that negotiate meetups for dating, friendship, and networking, then book a table at a partner venue. Each user's agent sees only its own user's private brief, proposes from a pre-filtered list of time slots, and returns schema-validated structured output, with a deterministic fallback if the model call fails.",
    tech: ["TypeScript", "Next.js", "Claude API", "SQLite", "Zod"],
    privateRepository: true
  },
  {
    name: "Cue the Music",
    image: cueTheMusicImage,
    description:
      "Describe a moment (\"25 minutes while apples bake, something warm and sunny\") and get an ordered playlist where every track is checked against the catalog. Refine it in plain language, then export it through a pluggable streaming-provider interface (a mock provider for now), with protection against duplicate exports.",
    tech: ["TypeScript", "Next.js", "Claude API", "Structured Output"],
    privateRepository: true
  },
  {
    name: "Portfolio",
    image: portfolioImage,
    description: "Designed and developed this personal portfolio using React, TailwindCSS, and Framer Motion.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/aidanperez2000/react-portfolio"
  },
  {
    name: "Spring Into Action",
    image: springIntoActionImage,
    description: "Led the development of a sustainability competition website using C#, JavaScript, and HTML/CSS.",
    tech: ["C#", "JavaScript", "HTML/CSS"]
  },
  {
    name: "LightSys Events App",
    image: lightsysImage,
    description: "Developed an event management app using Swift, improving scheduling and engagement.",
    tech: ["Swift", "iOS"],
    github: "https://github.com/LightSys/iOSEventApp"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="p-10 bg-gray-100 dark:bg-gray-800">
      <h2 className="text-3xl font-bold text-center">Projects</h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {projects.map(({ name, image, description, tech, github, privateRepository }) => (
          <motion.div key={name} className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-md flex flex-col"
            whileHover={{ scale: 1.05 }}>
            <img src={image} alt="" loading="lazy" className="rounded-lg mb-4" />
            <h3 className="text-xl font-semibold">{name}</h3>
            <p className="mt-2 text-gray-700 dark:text-gray-300">{description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {tech.map((t) => (
                <span key={t} className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs">{t}</span>
              ))}
            </div>
            {(github || privateRepository) && (
              <div className="mt-auto pt-3">
                {github ? (
                  <a href={github} target="_blank" rel="noopener noreferrer"
                    aria-label={`View ${name} on GitHub`}
                    className="flex items-center text-blue-700 hover:underline dark:text-blue-300">
                    <FaGithub size={20} className="mr-2" /> View on GitHub
                  </a>
                ) : (
                  <span className="flex items-center text-gray-500 dark:text-gray-400">
                    <FaLock size={16} className="mr-2" /> Private repository
                  </span>
                )}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
