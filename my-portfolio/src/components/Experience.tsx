import { motion } from "framer-motion";
import audiencePointLogo from "../assets/AudiencePoint.jpeg";
import sawtoothVenturesLogo from "../assets/SawtoothVentures.jpeg";
import gordonCollegeLogo from "../assets/GordonCollege.png";

interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  date: string;
  note?: string;
  highlights: string[];
  logo: string;
}

const experiences: ExperienceItem[] = [
  {
    company: "AudiencePoint",
    role: "Software Engineer",
    location: "Chattanooga, TN",
    date: "May 2018 – Oct 2026",
    note: "Full-time 2023–2026 · Part-time/seasonal 2018–2023",
    highlights: [
      "Led the migration of a production web app from ASP.NET MVC to a React frontend and .NET 8 Web API, containerizing services and deploying them to AWS ECS/Fargate.",
      "Designed and maintained distributed data-processing workflows with AWS Step Functions, Lambda, Batch, S3, and DynamoDB.",
      "Built and deployed email engagement models with Python, scikit-learn, and SageMaker, drawing on a DynamoDB dataset containing 82+ trillion email events.",
      "Built campaign management features with React, .NET, and Aurora MySQL, including server-side authorization for campaign operations.",
      "Diagnosed intermittent HubSpot and Klaviyo OAuth errors using CloudWatch logs and traced them to database connection limits.",
      "Maintained AWS delivery infrastructure: CodePipeline, CodeBuild, CloudWatch, API Gateway, ECR, and Secrets Manager."
    ],
    logo: audiencePointLogo
  },
  {
    company: "Sawtooth Ventures",
    role: "Software Developer",
    location: "Remote",
    date: "Apr 2022 – Aug 2022",
    highlights: [
      "Built a full-stack ranch management application with React and Airtable, streamlining operational workflows for end users.",
      "Worked with project managers to define requirements, prioritize work, and deliver milestones."
    ],
    logo: sawtoothVenturesLogo
  },
  {
    company: "GoCo Labs",
    role: "Software Developer",
    location: "Wenham, MA",
    date: "Feb 2021 – Apr 2021",
    highlights: [
      "Redesigned Gordon College's events website with React and C#, improving event search and navigation.",
      "Developed data visualization tools for the 360.gordon.edu website."
    ],
    logo: gordonCollegeLogo
  }
];

export default function Experience() {
  return (
    <section id="experience" className="p-10">
      <h2 className="text-3xl font-bold text-center">Work Experience</h2>
      <div className="mt-6 max-w-4xl mx-auto space-y-6 text-gray-700 dark:text-gray-300">
        {experiences.map(({ company, role, location, date, note, highlights, logo }) => (
          <motion.div key={company} className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-md flex flex-col items-start gap-4 sm:flex-row"
            whileHover={{ scale: 1.02, boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.2)" }}>
            <img src={logo} alt={`${company} Logo`} className="w-16 h-16 shrink-0" />
            <div className="flex flex-col justify-center">
              <h3 className="text-xl font-semibold">{role} - {company}</h3>
              <p className="text-gray-600 dark:text-gray-300">{date} · {location}</p>
              {note && <p className="text-sm italic text-gray-500 dark:text-gray-400">{note}</p>}
              <ul className="mt-2 list-disc list-outside ml-5 space-y-1">
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
