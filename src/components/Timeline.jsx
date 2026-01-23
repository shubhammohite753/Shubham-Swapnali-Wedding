import React from "react";
import { TIMELINE_EVENTS } from "../data/timelineData";
import { motion } from "framer-motion";
import { FaUtensils, FaCarSide } from "react-icons/fa";
import {
  SparklesIcon,
  MicrophoneIcon,
  StarIcon,
  HeartIcon,
  FireIcon,
} from "@heroicons/react/24/solid";
import travelMap from "../assets/toReached.webp";

const iconMap = {
  SparklesIcon,
  MicrophoneIcon,
  StarIcon,
  HeartIcon,
  CakeIcon: FaUtensils,
  FireIcon,
  TruckIcon: FaCarSide,
};
const AnimatedIcon = ({ children }) => (
  <motion.div
    initial={{ scale: 0, rotate: -90 }}
    animate={{ scale: 1, rotate: 0 }}
    whileHover={{ scale: 1.2, rotate: 5 }}
    transition={{ type: "spring", stiffness: 260, damping: 20 }}
  >
    {children}
  </motion.div>
);
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

function Timeline() {
  const ICON_CLASS = "w-8 h-8 text-amber-600";

  return (
    <section className="w-full py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Two Column Layout */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start lg:justify-items-center"
        >
          {/* LEFT: Location + Map */}
          {/* LEFT: Location + Map */}
          <div className="flex flex-col items-center text-center space-y-6 w-full">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-gray-800">
              Getting to the Location
            </h3>

            {/* Travel Image */}
            <img
              src={travelMap}
              alt="How to Reach Chalisgaon"
              className="
      mx-auto
    w-full
    max-w-sm
    sm:max-w-md
    md:max-w-lg
    max-h-70
    sm:max-h-52
    md:max-h-85
    rounded-xl
    shadow-lg
    border
    border-gray-200
    object-contain
    "
            />
            <p className="text-sm sm:text-base font-semibold text-gray-500 max-w-md">
              Here’s everything you need to know on how to get to the venue,
              along with our recommendations and tips.
            </p>
            {/* Map */}
            <div
              className="
              relative mx-auto w-full max-w-sm sm:max-w-md md:max-w-lg aspect-[16/9]
    //  relative
    // mx-auto
    // w-full
    // max-w-sm
    // sm:max-w-md
    // md:max-w-lg
    // h-44
    // sm:h-52
    // md:h-56
    rounded-xl
    overflow-hidden
    shadow-lg
    border
    border-gray-200
    "
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14953.005412578072!2d74.988633!3d20.454867000000004!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd955405244a0cb%3A0x6e1a8a7644437a56!2sSuyash%20Lawns!5e0!3m2!1sen!2sus!4v1769160961147!5m2!1sen!2sus"
                className="w-full h-full"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* RIGHT: Timeline */}
          <div className="w-full max-w-md">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-800 mb-12 text-center">
              Events of the wedding
            </h2>

            <div className="relative ml-20 sm:ml-20 md:ml-20 lg:ml-32">
              <div className="absolute left-[27px] top-0 bottom-0 w-[2px] bg-gray-300" />

              <div className="space-y-10">
                {TIMELINE_EVENTS.map((item, index) => (
                  <div key={index} className="flex items-start gap-6">
                    <div className="relative z-10 bg-white p-3 rounded-full shadow-md hover:shadow-xl transition">
                      <AnimatedIcon>
                        {React.createElement(iconMap[item.icon], {
                          className: ICON_CLASS,
                        })}
                      </AnimatedIcon>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-gray-500">
                        {item.date} {item.time}
                      </p>
                      <p className="text-base font-medium text-gray-900">
                        {item.event}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Timeline;
