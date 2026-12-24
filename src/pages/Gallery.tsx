import { useState, useEffect, useCallback } from 'react';
import PageBanner from '../components/PageBanner';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import { galleryCategories, galleryImages, photoUrl, type GalleryCategory, type GalleryImage } from '../data/gallery';
import { X, ChevronLeft, ChevronRight, Maximize2, Pause, Play } from 'lucide-react';

const getColumnCount = () => (window.innerWidth > 1100 ? 4 : window.innerWidth > 700 ? 3 : 2);

const useColumnCount = () => {
  const [count, setCount] = useState(getColumnCount);

  useEffect(() => {
    const update = () => setCount(getColumnCount());
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return count;
};

// Tile heights for a 700px wide tile. Seven steps never line up with 2, 3 or 4 columns,
// so rows rarely end up with matching sizes.
const TILE_HEIGHTS = [900, 480, 700, 580, 860, 440, 760];
// Cropping an aircraft any narrower than a square cuts off its nose or wings
const AIRCRAFT_TILE_HEIGHTS = [700, 440, 620, 520, 680, 400, 560];

const tileHeight = (image: GalleryImage, index: number) => {
  // Tall photos stay tall, with every other one trimmed a little
  if (image.height > 700) return index % 2 ? Math.min(image.height, 820) : image.height;
  const heights = image.category === 'Aviation' ? AIRCRAFT_TILE_HEIGHTS : TILE_HEIGHTS;
  return heights[index % heights.length];
};

// Puts each photo in the shortest column so far, so all columns end at about the same height
const balanceColumns = (images: GalleryImage[], count: number) => {
  const columns = Array.from({ length: count }, () => ({
    height: 0,
    items: [] as { image: GalleryImage; index: number; height: number }[],
  }));
  images.forEach((image, index) => {
    const shortest = columns.reduce((a, b) => (b.height < a.height ? b : a));
    const height = tileHeight(image, index);
    shortest.items.push({ image, index, height });
    shortest.height += height;
  });
  return columns.map((column) => column.items);
};

// The enlarged photo slides in from the side the visitor is moving towards
const slide = {
  enter: (direction: number) => ({ x: direction * 120, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction * -120, opacity: 0 }),
};

const Gallery = () => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [category, setCategory] = useState<GalleryCategory | 'All'>('All');
  const images = category === 'All' ? galleryImages : galleryImages.filter((image) => image.category === category);
  const imageCount = images.length;
  const [direction, setDirection] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const columns = balanceColumns(images, useColumnCount());

  const openImage = (index: number) => {
    setDirection(0);
    setActiveIdx(index);
  };

  const closeModal = useCallback(() => {
    setIsPlaying(false);
    setActiveIdx(null);
  }, []);

  const prevImage = useCallback(() => {
    setDirection(-1);
    setActiveIdx((prev) => {
      if (prev === null) return null;
      return (prev - 1 + imageCount) % imageCount;
    });
  }, [imageCount]);

  const nextImage = useCallback(() => {
    setDirection(1);
    setActiveIdx((prev) => {
      if (prev === null) return null;
      return (prev + 1) % imageCount;
    });
  }, [imageCount]);

  // Slideshow
  useEffect(() => {
    if (!isPlaying || activeIdx === null) return;
    const timer = setTimeout(nextImage, 3500);
    return () => clearTimeout(timer);
  }, [isPlaying, activeIdx, nextImage]);

  // Fetch the photos on either side so moving between them feels instant
  const nextId = activeIdx === null ? null : images[(activeIdx + 1) % imageCount].id;
  const prevId = activeIdx === null ? null : images[(activeIdx - 1 + imageCount) % imageCount].id;
  useEffect(() => {
    [nextId, prevId].forEach((id) => {
      if (id) new Image().src = photoUrl(id, 1600);
    });
  }, [nextId, prevId]);

  const handleSwipe = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -500) nextImage();
    else if (info.offset.x > 60 || info.velocity.x > 500) prevImage();
  };

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (activeIdx === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [activeIdx, closeModal, prevImage, nextImage]);

  return (
    <div>
      <PageBanner
        title="Gallery"
        subtitle="Aircraft, hotels, classrooms and the places a career in travel can take you."
        imageId={[
          '1436491865332-7a61a109cc05',
          '1566073771259-6a8506099945',
          '1512453979798-5ea266f8880c',
        ]}
      />

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-wrap gap-2 mb-8">
          {(['All', ...galleryCategories] as const).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              className={`relative px-4 py-2 rounded-lg font-semibold text-sm md:text-base transition-colors ${
                category === name ? 'text-gray-900' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {/* One highlight that glides between the buttons */}
              {category === name && (
                <motion.span
                  layoutId="gallery-filter"
                  className="absolute inset-0 rounded-lg bg-[#f9df54]"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{name}</span>
            </button>
          ))}
        </div>
        <p className="text-gray-700 mb-6" aria-live="polite">
          Showing {images.length} photos. Select one to enlarge it.
        </p>

        {/* The last photo in each column stretches to close any small difference in height */}
        <div key={category} className="flex gap-4">
          {columns.map((column, columnIndex) => (
            <div key={columnIndex} className="flex flex-1 min-w-0 flex-col gap-4">
              {column.map(({ image, index, height }) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, y: 50, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: columnIndex * 0.08, duration: 0.5, ease: 'easeOut' }}
                  className="flex flex-col last:flex-1"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={`View photo: ${image.title}`}
                    onClick={() => openImage(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openImage(index);
                      }
                    }}
                    className="relative flex flex-1 overflow-hidden rounded-xl group shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer border border-gray-100 bg-gray-200"
                  >
                    <img
                      src={`${photoUrl(image.id, 700)}&h=${height}`}
                      alt={image.title}
                      width={700}
                      height={height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105 opacity-95 group-hover:opacity-100"
                    />
                
                    {/* Category badge */}
                    <div className="absolute top-3 left-3 z-10">
                      <span className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-black/60 text-white shadow">
                        {image.category}
                      </span>
                    </div>

                    {/* Hover overlay with maximize icon */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 flex flex-col justify-between p-4 transition-opacity duration-300">
                      <div className="self-end">
                        <span className="p-2 bg-[#f9df54] text-gray-900 rounded-full inline-flex items-center justify-center shadow-md">
                          <Maximize2 className="w-4 h-4" />
                        </span>
                      </div>
                      <div>
                        <p className="text-white text-sm font-semibold drop-shadow">
                          {image.title}
                        </p>
                        <span className="text-[#f9df54] text-xs font-medium mt-0.5 block">
                          Click to expand
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Lightweight Photo Modal Lightbox */}
      <AnimatePresence>
        {activeIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6"
            onClick={closeModal}
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative max-w-5xl w-full max-h-[92vh] flex flex-col items-center justify-center"
              role="dialog"
              aria-modal="true"
              aria-label={images[activeIdx].title}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Controls Bar */}
              <div className="w-full flex items-center justify-between pb-3 text-white">
                <div className="flex items-center space-x-3">
                  <span className="bg-[#f9df54] text-gray-900 font-bold text-xs px-2.5 py-1 rounded">
                    {images[activeIdx].category}
                  </span>
                  <span className="text-sm font-medium text-gray-300">
                    {activeIdx + 1} / {images.length}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-200 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                  >
                    {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                    {isPlaying ? 'Pause' : 'Slideshow'}
                  </button>
                  <button
                    onClick={closeModal}
                    className="p-2 text-gray-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                    aria-label="Close photo preview"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Main Image Container */}
              <div className="relative w-full h-[60vh] md:h-[72vh] bg-black/40 rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                <AnimatePresence initial={false} custom={direction}>
                  <motion.img
                    key={images[activeIdx].id}
                    src={photoUrl(images[activeIdx].id, 1600)}
                    alt={images[activeIdx].title}
                    custom={direction}
                    variants={slide}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.6}
                    onDragEnd={handleSwipe}
                    className="absolute inset-0 w-full h-full object-contain cursor-grab active:cursor-grabbing"
                  />
                </AnimatePresence>

                {/* Left Navigation Arrow */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 text-white hover:bg-[#f9df54] hover:text-gray-900 transition-colors shadow-lg"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Right Navigation Arrow */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 text-white hover:bg-[#f9df54] hover:text-gray-900 transition-colors shadow-lg"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Bottom Caption */}
              <div className="w-full pt-3 text-center">
                <p className="text-white text-base md:text-lg font-semibold drop-shadow">
                  {images[activeIdx].title}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Swipe or use the arrow keys to move between photos
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
