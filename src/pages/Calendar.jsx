import { motion } from "framer-motion";

const events = [
  {
    day: "Monday",
    title: "Team Meeting",
    time: "10:00 AM",
  },
  {
    day: "Tuesday",
    title: "Project Review",
    time: "12:00 PM",
  },
  {
    day: "Wednesday",
    title: "Client Meeting",
    time: "2:00 PM",
  },
  {
    day: "Thursday",
    title: "Development",
    time: "11:00 AM",
  },
  {
    day: "Friday",
    title: "Weekly Review",
    time: "3:00 PM",
  },
];

export default function Calendar() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Calendar
        </h2>

        <p className="text-sm text-gray-400">
          Manage your weekly schedule.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {events.map((event, index) => (
          <motion.div
            key={event.day}
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: index * 0.08,
            }}
            className="bg-white border rounded-2xl p-4 min-h-40"
          >
            <h3 className="font-semibold text-gray-800">
              {event.day}
            </h3>

            <div className="bg-primary/10 rounded-lg p-3 mt-4">
              <p className="text-sm font-medium text-primary">
                {event.title}
              </p>

              <p className="text-xs text-gray-500 mt-1">
                {event.time}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}