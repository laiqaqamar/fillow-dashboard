import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";

const contacts = [
  {
    name: "Archie Parker",
    role: "Product Designer",
    email: "archie@fillow.com",
    phone: "+1 555-0142",
  },
  {
    name: "Alfie Mason",
    role: "Backend Developer",
    email: "alfie@fillow.com",
    phone: "+1 555-0198",
  },
  {
    name: "Charlie Kane",
    role: "Project Manager",
    email: "charlie@fillow.com",
    phone: "+1 555-0176",
  },
  {
    name: "Athan Jacoby",
    role: "Frontend Developer",
    email: "athan@fillow.com",
    phone: "+1 555-0134",
  },
  {
    name: "Bashid Samim",
    role: "UI/UX Designer",
    email: "bashid@fillow.com",
    phone: "+1 555-0187",
  },
  {
    name: "Maren Rosser",
    role: "QA Engineer",
    email: "maren@fillow.com",
    phone: "+1 555-0165",
  },
];

export default function Contacts() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Contacts
        </h2>

        <p className="text-sm text-gray-400">
          Your team and client directory.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {contacts.map((contact, index) => (
          <motion.div
            key={contact.email}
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
            whileHover={{
              y: -3,
            }}
            className="bg-white rounded-2xl border p-5 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl font-bold mx-auto mb-3">
              {contact.name[0]}
            </div>

            <h3 className="font-semibold text-gray-800">
              {contact.name}
            </h3>

            <p className="text-xs text-gray-400">
              {contact.role}
            </p>

            <div className="mt-4 space-y-2">
              <p className="text-xs text-gray-500 flex justify-center gap-2">
                <Mail size={14} />
                {contact.email}
              </p>

              <p className="text-xs text-gray-500 flex justify-center gap-2">
                <Phone size={14} />
                {contact.phone}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}