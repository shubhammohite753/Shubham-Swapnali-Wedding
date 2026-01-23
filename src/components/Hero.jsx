import { useState, useEffect } from "react";
import photo1 from "../assets/photo1.webp";
import photo2 from "../assets/photo2.webp";
import photo3 from "../assets/photo3.webp";
import photo4 from "../assets/photo4.webp";
import photo5 from "../assets/photo5.webp";
import { motion } from "framer-motion";

export function Hero() {
  const allImages = [photo1, photo2, photo3, photo4, photo5];
  const desktopImages = [photo1, photo2, photo5];
  const text = "Shubham & Swapnali";
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Screen size detection
  useEffect(() => {
    const checkScreen = () => setIsDesktop(window.innerWidth >= 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const backgroundImages = isDesktop ? desktopImages : allImages;

  // Background rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [backgroundImages]);

  // Scroll spy for active menu
  useEffect(() => {
    const sections = ["home", "story", "venue", "timeline", "contact us"];

    const onScroll = () => {
      const scrollPos = window.scrollY + 120;

      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
          }
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        {backgroundImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${img})`,
              backgroundSize: "cover",
              backgroundPosition: isDesktop ? "center 20%" : "center",
            }}
          />
        ))}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* NAVBAR */}
      <nav className="absolute top-0 lg:top-4 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-end lg:justify-center h-16">
          {/* MOBILE MENU */}
          <section className="flex lg:hidden">
            <div
              className="space-y-2 cursor-pointer"
              onClick={() => setIsNavOpen((prev) => !prev)}
            >
              <span className="block h-0.5 w-8 bg-white"></span>
              <span className="block h-0.5 w-8 bg-white"></span>
              <span className="block h-0.5 w-8 bg-white"></span>
            </div>

            <div className={isNavOpen ? "showMenuNav" : "hideMenuNav"}>
              <div
                className="absolute top-4 right-4"
                onClick={() => setIsNavOpen(false)}
              >
                ✕
              </div>

              <ul className="flex flex-col items-center space-y-8 uppercase font-semibold">
                {["HOME", "STORY", "VENUE", "TIMELINE", "CONTACT US"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href={`#${item.toLowerCase()}`}
                        onClick={() => setIsNavOpen(false)}
                        className={`transition-colors ${
                          activeSection === item.toLowerCase()
                            ? "!text-[#c4982d]"
                            : "!text-gray-800 hover:!text-[#c4982d]"
                        }`}
                      >
                        {item}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </section>

          {/* DESKTOP MENU */}
          <ul className="hidden lg:flex space-x-10">
            {["HOME", "STORY", "VENUE", "TIMELINE", "CONTACT US"].map(
              (item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className={`uppercase font-medium tracking-[2px] text-[12px] leading-[1em] transition-colors ${
                      activeSection === item.toLowerCase()
                        ? "!text-[#c4982d]"
                        : "!text-white hover:!text-[#c4982d]"
                    }`}
                  >
                    {item}
                  </a>
                </li>
              ),
            )}
          </ul>
        </div>
      </nav>

      {/* HERO CONTENT */}
      <div className="absolute inset-0 flex items-center justify-center z-40">
        <div className="text-center space-y-6 animate-fade-in">
          <p className="text-white tracking-widest uppercase">
            We are getting married
          </p>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.08 },
              },
            }}
            className="[font-variant:no-contextual] font-['Telma'] font-bold 
             text-4xl sm:text-5xl md:text-6xl lg:text-7xl 
             text-center text-[#E2DFD2] leading-tight"
          >
            {text.split("").map((char, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={char === "&" ? "text-[#c4982d] mx-2" : ""}
              >
                {char}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* CSS */}
      <style>{`
        .hideMenuNav {
          display: none;
        }
        .showMenuNav {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          background: white;
          z-index: 50;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
