import { motion } from 'framer-motion';
import { photoUrl } from '../data/gallery';

type Props = { title: string; subtitle: string; imageId: string };

const PageBanner = ({ title, subtitle, imageId }: Props) => (
  <div className="relative h-[17rem] md:h-[29rem] pt-20 w-full overflow-hidden flex items-center justify-center bg-gray-900">
    <img
      src={photoUrl(imageId, 1920)}
      alt=""
      className="absolute inset-0 w-full h-full object-cover object-center"
      decoding="async"
    />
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

export default PageBanner;
