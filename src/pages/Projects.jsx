import { motion } from "framer-motion";
import { Clock } from "lucide-react";

const projects = [
  {
    title: "Website Redesign",
    category: "UI/UX",
    status: "In Progress",
    due: "20 May",
  },
  {
    title: "Mobile Application",
    category: "Frontend",
    status: "In Progress",
    due: "22 May",
  },
  {
    title: "API Development",
    category: "Backend",
    status: "To Do",
    due: "25 May",
  },
  {
    title: "Dashboard Testing",
    category: "QA",
    status: "Completed",
    due: "18 May",
  },
];

export default function Projects() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Projects
        </h2>

        <p className="text-sm text-gray-400">
          Track and manage your projects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: index * 0.1,
            }}
            whileHover={{
              y: -4,
            }}
            className="bg-white rounded-2xl border p-5"
          >
            <div className="flex justify-between">
              <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                {project.category}
              </span>

              <span className="text-xs text-gray-400">
                {project.status}
              </span>
            </div>

            <h3 className="font-semibold text-gray-800 mt-4">
              {project.title}
            </h3>

            <div className="flex items-center gap-1 text-xs text-gray-400 mt-4">
              <Clock size={13} />

              {project.due}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}