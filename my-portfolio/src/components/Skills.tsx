import { FaReact, FaPython, FaAws, FaJava, FaGitAlt } from "react-icons/fa";
import { SiDotnet, SiJavascript, SiTypescript, SiMysql, SiAmazondynamodb, SiScikitlearn, SiSwift, SiKotlin } from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

const skills = [
  { name: "C#", icon: <TbBrandCSharp size={40} className="text-purple-600 mx-auto" /> },
  { name: ".NET", icon: <SiDotnet size={40} className="text-indigo-600 mx-auto" /> },
  { name: "Python", icon: <FaPython size={40} className="text-yellow-500 mx-auto" /> },
  { name: "React", icon: <FaReact size={40} className="text-blue-500 mx-auto" /> },
  { name: "TypeScript", icon: <SiTypescript size={40} className="text-blue-600 mx-auto" /> },
  { name: "JavaScript", icon: <SiJavascript size={40} className="text-yellow-400 mx-auto" /> },
  { name: "AWS", icon: <FaAws size={40} className="text-orange-500 mx-auto" /> },
  { name: "DynamoDB", icon: <SiAmazondynamodb size={40} className="text-blue-700 mx-auto" /> },
  { name: "SQL", icon: <SiMysql size={40} className="text-blue-600 mx-auto" /> },
  { name: "scikit-learn", icon: <SiScikitlearn size={40} className="text-orange-400 mx-auto" /> },
  { name: "Java", icon: <FaJava size={40} className="text-red-600 mx-auto" /> },
  { name: "Git", icon: <FaGitAlt size={40} className="text-orange-600 mx-auto" /> },
  { name: "Swift", icon: <SiSwift size={40} className="text-orange-500 mx-auto" /> },
  { name: "Kotlin", icon: <SiKotlin size={40} className="text-purple-500 mx-auto" /> },
];

export default function Skills() {
  return (
    <section id="skills" className="p-10 bg-gray-100 dark:bg-gray-900 text-black">
      <h2 className="text-3xl font-bold text-center">Skills</h2>
      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-4xl mx-auto text-center">
        {skills.map(({ name, icon }) => (
          <div key={name} className="p-6 bg-white dark:bg-black rounded-xl shadow-md hover:scale-105 transition">
            {icon}
            <h3 className="text-lg font-semibold mt-2">{name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
