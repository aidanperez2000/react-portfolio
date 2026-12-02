import { FaGithub, FaLinkedin } from "react-icons/fa";
import resumePdf from "../assets/AidanPerezResume.pdf";

export default function Sidebar() {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
      <a href={resumePdf} download="AidanPerezResume.pdf"
        className="underline underline-offset-4">Download résumé (PDF)</a>
      <a href="https://www.linkedin.com/in/aidan-perez/" target="_blank" rel="noopener noreferrer"
        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800" aria-label="LinkedIn">
        <FaLinkedin size={24} aria-hidden="true" />
      </a>
      <a href="https://github.com/aidanperez2000" target="_blank" rel="noopener noreferrer"
        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800" aria-label="GitHub">
        <FaGithub size={24} aria-hidden="true" />
      </a>
    </div>
  );
}
