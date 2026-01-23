import photo1 from "../assets/photo1.webp";
import photo2 from "../assets/photo2.webp";
import photo3 from "../assets/photo3.webp";
import photo4 from "../assets/photo4.webp";
import photo5 from "../assets/photo5.webp";
import photo6 from "../assets/photo6.webp";
import photo7 from "../assets/photo7.webp";
import photo8 from "../assets/photo8.webp";
import photo9 from "../assets/photo9.webp";
import photo10 from "../assets/photo10.webp";
import photo11 from "../assets/photo11.webp";
import photo12 from "../assets/photo12.webp";
import photo13 from "../assets/photo13.webp";
import photo14 from "../assets/photo14.webp";

export default function PhotoMarquee() {
  const images = [
    photo1, photo2, photo3, photo4,
    photo5, photo6, photo7, photo8,
    photo9, photo10, photo11, photo12,
    photo13, photo14
  ];

  return (
    <div className="w-full overflow-hidden relative py-8 bg-gradient-to-r from-white via-rose-50 to-white">
      {/* Edge Fade */}
      <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-white z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-white z-10 pointer-events-none" />

      <div className="flex gap-6 animate-marquee hover:pause">
        {images.concat(images).map((img, idx) => (
          <div key={idx} className="flex-shrink-0 rounded-lg overflow-hidden shadow-xl border border-gray-100">
            <img
              src={img}
              alt=""
              loading={idx < 4 ? "eager" : "lazy"}
              decoding="async"
              fetchpriority={idx < 4 ? "high" : "low"}
              className="h-56 w-auto object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        ))}
      </div>

      {/* Tailwind Custom Animation */}
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 60s linear infinite;
        }
        .animate-marquee.hover\\:pause:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
