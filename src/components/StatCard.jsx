import { motion } from "framer-motion";

export default function StatCard({
  icon: Icon,
  title,
  value,
  change,
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
          <Icon size={20} />
        </div>

        <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded-full">
          {change}
        </span>
      </div>

      <p className="text-2xl font-bold text-gray-800">
        {value}
      </p>

      <p className="text-sm text-gray-400 mt-1">
        {title}
      </p>
    </motion.div>
  );
}