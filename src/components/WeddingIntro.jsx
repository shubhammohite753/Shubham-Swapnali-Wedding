import { HeartIcon, MapPinIcon } from '@heroicons/react/24/solid'

export function WeddingIntro() {
  
  return (
    <section id="story" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-white via-rose-50 to-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-48 sm:w-72 h-48 sm:h-72 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="inline-block px-4 sm:px-6 py-2 bg-rose-100 rounded-full mb-4 sm:mb-6">
          <p className="text-rose-600 text-xs sm:text-sm font-semibold tracking-widest uppercase">Our Special Day</p>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-gray-900 mb-4 sm:mb-6 leading-tight">
          Celebrating Our Love
        </h2>
        <div className="flex flex-col gap-3 sm:gap-4 mb-6 sm:mb-8">
          <span className="flex items-center gap-2 text-base sm:text-lg lg:text-xl font-light text-gray-700">
            <HeartIcon className="w-6 h-6 sm:w-7 sm:h-7 text-rose-400 flex-shrink-0" />
            <span>February 10th, 2026</span>
          </span>
          <span className="flex items-center gap-2 text-base sm:text-lg lg:text-xl font-light text-gray-700">
            <MapPinIcon className="w-6 h-6 sm:w-7 sm:h-7 text-rose-400 flex-shrink-0" />
            <span>Chalisgaon, Maharashtra</span>
          </span>
        </div>
        <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed font-light">
          We&apos;re thrilled to share this momentous occasion with you. Join us as we celebrate the beginning of our forever journey together.
        </p>
      </div>
    </section>
  )
}
