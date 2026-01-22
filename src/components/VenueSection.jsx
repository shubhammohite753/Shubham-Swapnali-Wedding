import Timeline from "./Timeline";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import shubhamInvi from "../assets/shubhamInvitition.jpeg";
import swapnaliInvi from "../assets/swapnaliInvitition.jpeg";
import travelMap from "../assets/toReached.png"; // Your generated infographic

export function VenueSection() {
  const [currentInvitation, setCurrentInvitation] = useState(0);
  const invitations = [shubhamInvi, swapnaliInvi];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentInvitation((prev) => (prev + 1) % invitations.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Motion Variants
  const fadeLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };
  const fadeRight = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };
  const staggerText = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } },
  };
  const textItem = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="venue"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Invitation + Message */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-stretch">
          {/* Invitation Slider */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex justify-center items-center"
          >
            <div className="relative h-[430px] w-[250px] sm:w-[300px] md:w-[340px] lg:w-[290px] rounded-xl overflow-hidden border border-gray-200 bg-white shadow-lg">
              {invitations.map((img, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-1000 ease-in-out
                            ${index === currentInvitation ? "opacity-100 scale-100" : "opacity-0 scale-95"}
                            `}
                >
                  <img
                    src={img}
                    alt={
                      index === 0 ? "Shubham Invitation" : "Swapnali Invitation"
                    }
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Wedding Message */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex items-center"
          >
            <motion.div
              variants={staggerText}
              className="bg-white p-6 sm:p-8 md:p-10 space-y-6"
            >
              <motion.p
                variants={textItem}
                className="text-lg sm:text-xl font-medium text-gray-900 leading-relaxed"
              >
                Two hearts, two families, and one beautiful promise of forever.
              </motion.p>

              <motion.p
                variants={textItem}
                className="text-gray-700 leading-relaxed"
              >
                With great happiness,{" "}
                <span className="font-semibold text-gray-900">
                  Shubham ❤️ Swapnali
                </span>{" "}
                invite you to celebrate their wedding ceremony. This day holds
                special meaning for us, and it would be incomplete without the
                presence of our loved ones.
              </motion.p>

              <motion.p
                variants={textItem}
                className="text-gray-700 leading-relaxed"
              >
                Your love, blessings, and good wishes will be deeply cherished
                as we step into this new phase of life together.
              </motion.p>

              <motion.p
                variants={textItem}
                className="text-gray-800 font-medium"
              >
                We look forward to celebrating this joyous occasion with you.
              </motion.p>
            </motion.div>
          </motion.div>
        </div>

       

        {/* Timeline */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          id="timeline"
        >
          <Timeline />
        </motion.div>
      </div>
    </section>
  );
}
