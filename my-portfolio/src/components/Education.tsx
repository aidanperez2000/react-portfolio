import { FaCertificate } from "react-icons/fa";
import gordonCollegeLogo from "../assets/GordonCollege.png";
import bostonUniversityLogo from "../assets/BostonUniversity.png";

export default function Education() {
  return (
    <section id="education" className="p-10 bg-gray-100 dark:bg-gray-800">
      <h2 className="text-3xl font-bold text-center mb-6">Education</h2>

      <div className="space-y-6 max-w-3xl mx-auto">
        {/* Boston University */}
        <div className="flex flex-col items-center bg-white dark:bg-gray-700 p-6 rounded-xl shadow-md">
          <div className="flex flex-col items-center space-y-2 text-center">
            <img src={bostonUniversityLogo} alt="Boston University Logo" className="w-20 h-20" />
            <h3 className="text-xl font-semibold">Boston University</h3>
            <p className="text-gray-700 dark:text-gray-300">M.S. in Artificial Intelligence</p>
            <p className="text-gray-600 dark:text-gray-400">Expected December 2026 · Boston, MA</p>
          </div>

          <div className="mt-6 w-full text-center">
            <h3 className="text-lg font-semibold">Activities:</h3>
            <p className="text-gray-700 dark:text-gray-300">
              <span className="font-semibold">MedAIHack</span>: worked on a team in a healthcare AI hackathon
              to build a machine learning model for predicting acute injury from tabular data (0.424 log loss).
            </p>
          </div>

          <div className="mt-6 w-full">
            <h3 className="text-lg font-semibold text-center">Relevant Courses:</h3>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 text-center">
              <li>CS506: Data Science Tools & Applications</li>
              <li>CS611: Object-Oriented Design</li>
              <li>CS640: Artificial Intelligence</li>
              <li>CS585: Natural Language Processing</li>
              <li>CS505: Image and Video Computing</li>
            </ul>
          </div>
        </div>

        {/* Gordon College */}
        <div className="flex flex-col items-center bg-white dark:bg-gray-700 p-6 rounded-xl shadow-md">
          <div className="flex flex-col items-center space-y-2 text-center">
            <img src={gordonCollegeLogo} alt="Gordon College Logo" className="w-20 h-20" />
            <h3 className="text-xl font-semibold">Gordon College</h3>
            <p className="text-gray-700 dark:text-gray-300">B.S. in Computer Science, Minors in Data Science & Music</p>
            <p className="text-gray-600 dark:text-gray-400">Dean’s List, Presidential Honors, Rowing Team</p>
          </div>

          {/* Relevant Courses */}
          <div className="mt-6 w-full">
            <h3 className="text-lg font-semibold text-center">Relevant Courses:</h3>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 text-center">
              <li>Internet Programming</li>
              <li>Machine Learning</li>
              <li>Software Engineering Project I & II</li>
              <li>Database Systems</li>
            </ul>
          </div>

          {/* Extracurricular Activities as Badges */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">Rowing Team</span>
            <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">Symphonic Band</span>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Gospel Choir</span>
          </div>
        </div>

        {/* Certificates */}
        <div className="flex items-center justify-center bg-white dark:bg-gray-700 p-6 rounded-xl shadow-md">
          <FaCertificate size={32} className="text-yellow-500 mr-4 shrink-0" />
          <div>
            <h3 className="text-lg font-semibold">Google Professional Cybersecurity Certificate</h3>
            <p className="text-gray-600 dark:text-gray-400">Received June 2024</p>
          </div>
        </div>
      </div>
    </section>
  );
}
