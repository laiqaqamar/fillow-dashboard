import { motion } from "framer-motion";
import {
  Briefcase,
  CheckCircle2,
  Users,
  TrendingUp,
  Mail,
} from "lucide-react";

import StatCard from "../components/StatCard";

const stats = [
  {
    icon: Briefcase,
    title: "Total Projects",
    value: "246",
    change: "+12%",
  },
  {
    icon: CheckCircle2,
    title: "Completed Tasks",
    value: "182",
    change: "+8%",
  },
  {
    icon: Users,
    title: "Total Clients",
    value: "68",
    change: "+0.5%",
  },
  {
    icon: TrendingUp,
    title: "New Projects",
    value: "42",
    change: "+2%",
  },
];

const projects = [
  {
    name: "Website Redesign",
    progress: 75,
  },
  {
    name: "Mobile Application",
    progress: 50,
  },
  {
    name: "Marketing Dashboard",
    progress: 90,
  },
];

const emails = [
  "How to improve project management flows",
  "Fillow Final UseCase Diagram",
  "Weekly Design Inspirations",
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
    

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-primary rounded-2xl p-6 text-white flex flex-col md:flex-row justify-between gap-4"
      >
        <div>
          <h2 className="text-xl font-bold">
            Manage your project in one touch
          </h2>

          <p className="text-white/70 text-sm mt-1">
            Manage your projects and track your
            team's progress.
          </p>
        </div>

        <button className="bg-white text-primary font-semibold px-4 py-2 rounded-lg">
          Try Free Now
        </button>
      </motion.div>

   

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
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
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

     

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
       

        <div className="lg:col-span-2 bg-white rounded-2xl border p-5">
          <div className="flex justify-between mb-5">
            <div>
              <h3 className="font-semibold text-gray-800">
                Project Statistics
              </h3>

              <p className="text-xs text-gray-400">
                Monthly overview
              </p>
            </div>
          </div>

          <div className="flex items-end gap-2 h-48">
            {[40, 65, 50, 80, 60, 90, 55, 70, 45, 85, 60, 75].map(
              (height, index) => (
                <motion.div
                  key={index}
                  initial={{ height: 0 }}
                  animate={{
                    height: `${height}%`,
                  }}
                  transition={{
                    delay: index * 0.05,
                    duration: 0.5,
                  }}
                  className={
                    index === 5
                      ? "flex-1 bg-primary rounded-t-md"
                      : "flex-1 bg-primary/15 rounded-t-md"
                  }
                />
              )
            )}
          </div>

          <div className="flex justify-between text-xs text-gray-400 mt-2">
            {[
              "J",
              "F",
              "M",
              "A",
              "M",
              "J",
              "J",
              "A",
              "S",
              "O",
              "N",
              "D",
            ].map((month) => (
              <span key={month}>{month}</span>
            ))}
          </div>
        </div>

   
        <div className="bg-white rounded-2xl border p-5">
          <h3 className="font-semibold text-gray-800">
            Completion Rate
          </h3>

          <p className="text-xs text-gray-400">
            This week
          </p>

          <div className="flex justify-center py-10">
            <div className="relative w-32 h-32">
              <svg
                viewBox="0 0 36 36"
                className="w-32 h-32 -rotate-90"
              >
                <path
                  className="text-gray-100"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />

                <motion.path
                  className="text-primary"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray="100"
                  initial={{
                    strokeDashoffset: 100,
                  }}
                  animate={{
                    strokeDashoffset: 32,
                  }}
                  transition={{
                    duration: 1,
                  }}
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-gray-800">
                  68%
                </span>

                <span className="text-xs text-gray-400">
                  Complete
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

   

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
       

        <div className="bg-white rounded-2xl border p-5">
          <h3 className="font-semibold text-gray-800">
            Recent Emails
          </h3>

          <p className="text-xs text-gray-400 mb-4">
            Latest messages
          </p>

          <div className="space-y-4">
            {emails.map((email) => (
              <div
                key={email}
                className="flex gap-3"
              >
                <div className="w-9 h-9 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                  <Mail size={16} />
                </div>

                <p className="text-sm font-medium text-gray-700">
                  {email}
                </p>
              </div>
            ))}
          </div>
        </div>


        <div className="bg-white rounded-2xl border p-5">
          <h3 className="font-semibold text-gray-800">
            Important Projects
          </h3>

          <p className="text-xs text-gray-400 mb-4">
            Project progress
          </p>

          <div className="space-y-5">
            {projects.map((project) => (
              <div key={project.name}>
                <div className="flex justify-between text-sm mb-2">
                  <span>{project.name}</span>

                  <span className="text-gray-400">
                    {project.progress}%
                  </span>
                </div>

                <div className="h-2 bg-gray-100 rounded-full">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${project.progress}%`,
                    }}
                    transition={{
                      duration: 0.8,
                    }}
                    className="h-2 bg-primary rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>


        <div className="bg-white rounded-2xl border p-5">
          <h3 className="font-semibold text-gray-800">
            Project Summary
          </h3>

          <p className="text-xs text-gray-400 mb-5">
            Current overview
          </p>

          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">
                Active Projects
              </span>

              <span className="font-semibold">
                24
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-sm text-gray-500">
                Completed
              </span>

              <span className="font-semibold">
                18
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-sm text-gray-500">
                Clients
              </span>

              <span className="font-semibold">
                68
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-sm text-gray-500">
                Pending
              </span>

              <span className="font-semibold">
                6
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}