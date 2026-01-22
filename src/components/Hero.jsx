import { useState, useEffect } from "react";
import photo1 from "../assets/photo1.JPG";
import photo2 from "../assets/photo2.JPG";
import photo3 from "../assets/photo3.JPG";
import photo4 from "../assets/photo4.JPG";
import photo5 from "../assets/photo5.JPG";
import logo from "../assets/logo2.png";

export function Hero() {
  const allImages = [photo1, photo2, photo3, photo4, photo5];
  const desktopImages = [photo1, photo2, photo5];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  // Detect screen size
  useEffect(() => {
    const checkScreen = () => setIsDesktop(window.innerWidth >= 1024); // lg breakpoint
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const backgroundImages = isDesktop ? desktopImages : allImages;

  // Auto-rotate background every 5s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [backgroundImages]);

  return (
    <section
      id="home"
      className="relative w-full h-screen flex flex-col overflow-hidden"
    >
      {/* Sliding Background Images */}
      <div className="absolute inset-0 w-full h-full">
        {backgroundImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000
              ${index === currentImageIndex ? "opacity-100 scale-100" : "opacity-0 scale-110"}
            `}
            style={{
              backgroundImage: `url(${img})`,
              backgroundSize: "cover",
              backgroundPosition: isDesktop ? "center 20%" : "center",
            }}
          >
            {/* Decorative glowing circles */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 left-10 w-48 h-48 bg-white rounded-full mix-blend-screen filter blur-3xl animate-pulse"></div>
              <div className="absolute bottom-10 right-10 w-48 h-48 bg-white rounded-full mix-blend-screen filter blur-3xl animate-pulse delay-1000"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white rounded-full mix-blend-screen filter blur-3xl animate-pulse delay-500"></div>
            </div>
          </div>
        ))}

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Navigation & Main Content */}
      <nav className="absolute top-2 sm:top-8 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center py-3 sm:py-4 overflow-x-auto scrollbar-hide space-x-2 text-sm sm:text-base md:text-lg whitespace-nowrap">
            {["HOME", "STORY", "VENUE", "TIMELINE", "CONTACT US"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-white hover:text-amber-100 transition-colors duration-300 font-semibold px-3 py-1 uppercase tracking-wide"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="absolute inset-0 flex items-center justify-center z-40 px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8 max-w-4xl mx-auto animate-fade-in">
          <p className="text-white text-sm sm:text-base md:text-lg lg:text-xl font-light tracking-widest uppercase drop-shadow-lg">
            We are getting married
          </p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-tight drop-shadow-2xl">
            Shubham <span className="text-rose-200">&</span> Swapnali
          </h1>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        * { scroll-behavior: smooth; }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.8s ease-out forwards; }
      `}</style>
    </section>
  );
}
