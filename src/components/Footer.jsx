import { motion } from "framer-motion";
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  HeartIcon,
  ShareIcon,
  CameraIcon,
  PlayIcon,
} from "@heroicons/react/24/solid";

/* Animation variants */
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function Footer() {
  return (
    <footer id="contact us" className="relative bg-white border-t border-gray-200">
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-6">
          {/* Grid */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-4
              gap-y-12
              gap-x-8
              lg:gap-x-12
              items-start
              mb-16
            "
          >
            {/* Couple Info */}
            <motion.div variants={item} className="flex flex-col gap-4">

<motion.h3
  initial={{ opacity: 0, y: 15 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  className="text-gray-900 text-2xl sm:text-3xl font-bold tracking-wider"
>
  Shubham & Swapnali
</motion.h3>

              {/* <img src={bird} alt="Couple" className="w-0 h-32" /> */}
              <p className="text-rose-500 font-semibold">Together Forever</p>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Celebrating our love story with family and friends on February
                10th, 2026.
              </p>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={item} className="flex flex-col gap-4">
              <h4 className="text-gray-900 font-bold uppercase tracking-wider">
                Quick Links
              </h4>

              <nav className="flex flex-col gap-3">
                {["Home","Story", "Venue & Timeline",].map((label) => (
                  <motion.a
                    key={label}
                    href="#"
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-2 text-gray-700 hover:!text-[#c4982d] transition-colors"
                  >
                    {label}
                  </motion.a>
                ))}
              </nav>
            </motion.div>

            <motion.div variants={item} className="flex flex-col gap-4">
              <h4 className="text-gray-900 font-bold uppercase tracking-wider">
                Event Details
              </h4>

              <p className="grid grid-cols-[20px_1fr] gap-2 text-gray-800">
                <MapPinIcon className="w-5 h-5 text-rose-500" />
                <span className="text-gray-700 hover:!text-[#c4982d] flex items-center">February 10, 2026</span>
              </p>

              <p className="grid grid-cols-[20px_1fr] gap-2 text-gray-800">
                <MapPinIcon className="w-5 h-5 text-rose-500" />
                <span className="text-gray-700 hover:!text-[#c4982d] flex items-center">Suyash Lawns, Chalisgaon, MH</span>
              </p>
            </motion.div>

            {/* Social */}
            <motion.div variants={item} className="flex flex-col gap-4">
              <h4 className="text-gray-900 font-bold uppercase tracking-wider">
                Connect With Us
              </h4>

              <a
                href="mailto:wedding@example.com"
                className="flex items-center gap-2 text-gray-700 hover:!text-[#c4982d]"
              >
                <EnvelopeIcon className="w-4 h-4" />
                Email Us
              </a>

              <a
                href="tel:+919876543210"
                className="flex items-center gap-2 text-gray-700 hover:!text-[#c4982d]"
              >
                <PhoneIcon className="w-4 h-4" />
                Call Us
              </a>

              <div className="flex gap-3 pt-2">
                {[ShareIcon, CameraIcon, PlayIcon].map((Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className="
                      w-10 h-10
                      flex items-center justify-center
                      rounded-full
                      bg-gray-100
                      text-gray-700 hover:!text-[#c4982d]
                      hover:bg-white 
                      transition-colors
                    "
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="origin-left border-t border-gray-200"
          />

          {/* Bottom */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="py-5 text-gray-600 text-sm"
          >
            © 2026 Shubham & Swapnali · Made with{" "}
            <HeartIcon className="inline w-3 h-3 text-rose-500" />
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
