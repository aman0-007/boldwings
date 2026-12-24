import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { photoUrl } from '../data/gallery';

type Props = {
  title: string;
  subtitle: string;
  /** Pass several ids for a slowly changing background */
  imageId: string | string[];
};

const PageBanner = ({ title, subtitle, imageId }: Props) => {
  const imageIds = Array.isArray(imageId) ? imageId : [imageId];
  const count = imageIds.length;
  const reducedMotion = useReducedMotion();
  const rotates = count > 1 && !reducedMotion;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!rotates) return;
    const timer = setInterval(() => setCurrent((prev) => (prev + 1) % count), 5000);
    return () => clearInterval(timer);
  }, [rotates, count]);

  // Fetch the next photo early so the fade never shows a half-loaded one
  const nextId = imageIds[(current + 1) % count];
  useEffect(() => {
    if (rotates) new Image().src = photoUrl(nextId, 1920);
  }, [rotates, nextId]);

  return (
    <div className="relative h-[17rem] md:h-[29rem] pt-20 w-full overflow-hidden flex items-center justify-center bg-gray-900">
      <AnimatePresence initial={false}>
        <motion.img
          key={imageIds[current % count]}
          src={photoUrl(imageIds[current % count], 1920)}
          alt=""
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: rotates ? 1.1 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.2 }, scale: { duration: 7, ease: 'linear' } }}
          className="absolute inset-0 w-full h-full object-cover object-center"
          decoding="async"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gray-900/70" />
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 text-center px-4 max-w-3xl"
      >
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 md:mb-4">{title}</h1>
        <p className="text-base md:text-xl text-gray-100 leading-relaxed [text-wrap:balance]">{subtitle}</p>
      </motion.div>
    </div>
  );
};

export default PageBanner;
