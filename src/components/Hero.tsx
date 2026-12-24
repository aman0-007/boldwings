import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { photoUrl } from '../data/gallery';

const slides = [
  {
    image: photoUrl('1542296332-2e4473faf563', 1920),
    eyebrow: 'Aviation & hospitality training',
    title: 'Where your dreams take flight',
    text: 'Learn the skills, confidence and professional polish you need to start a career in the skies.',
  },
  {
    image: photoUrl('1540339832862-474599807836', 1920),
    eyebrow: 'Cabin crew & ground staff',
    title: 'Train for life on board',
    text: 'Practise safety, service and passenger care through hands-on sessions and mock interviews.',
  },
  {
    image: photoUrl('1566073771259-6a8506099945', 1920),
    eyebrow: 'Hotels, resorts & travel',
    title: 'Build a career in hospitality',
    text: 'Master guest service, front office skills and the etiquette that great hotels look for.',
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slide = slides[currentSlide];

  useEffect(() => {
    // Preload the slides so transitions never show a half-loaded photo
    slides.forEach(({ image }) => {
      new Image().src = image;
    });
  }, []);

  // Restarts on every slide change, so picking a slide gives it its full 6 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearTimeout(timer);
  }, [currentSlide]);

  return (
    <section className="relative flex min-h-[75vh] min-h-[75svh] lg:min-h-screen lg:min-h-[100svh] overflow-hidden bg-gray-900">
      <AnimatePresence initial={false}>
        <motion.img
          key={slide.image}
          src={slide.image}
          alt=""
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/60 to-gray-900/50 lg:bg-gradient-to-r lg:from-gray-900/90 lg:via-gray-900/60 lg:to-gray-900/20" />

      <div className="container relative z-10 mx-auto px-4 flex items-center pt-24 pb-20 md:pt-28 md:pb-24">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-2xl text-white"
        >
          <p className="text-sm md:text-base font-semibold uppercase tracking-wider text-[#f9df54] mb-4">
            {slide.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight lg:leading-[1.1] mb-4 md:mb-6">
            {slide.title}
          </h1>
          <p className="text-base md:text-xl text-gray-100 leading-relaxed mb-8 max-w-xl">{slide.text}</p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link
              to="/courses"
              className="inline-flex items-center justify-center px-6 py-3 md:px-7 md:py-3.5 rounded-lg bg-[#f9df54] text-gray-900 font-semibold hover:bg-yellow-300 transition-colors"
            >
              Explore courses
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3 md:px-7 md:py-3.5 rounded-lg border-2 border-white/70 font-semibold hover:bg-white hover:text-gray-900 transition-colors"
            >
              Talk to our team
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex">
        {slides.map((item, idx) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setCurrentSlide(idx)}
            className="p-2"
            aria-label={`Go to slide ${idx + 1}`}
            aria-current={idx === currentSlide}
          >
            <span
              className={`block h-2.5 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-8 bg-[#f9df54]' : 'w-2.5 bg-white/60'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
};

export default Hero;
