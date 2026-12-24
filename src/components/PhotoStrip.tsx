import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { galleryImages, photoUrl } from '../data/gallery';

const photos = galleryImages
  .filter((image) => image.category === 'Learning' || image.category === 'Events')
  .slice(0, 12);

/** A slowly moving row of photos that leads to the gallery */
const PhotoStrip = () => (
  <section className="py-12 md:py-20 overflow-hidden">
    <div className="container mx-auto px-4 flex flex-wrap items-end justify-between gap-4 mb-7 md:mb-10">
      <h2 className="text-2xl md:text-4xl font-bold text-gray-900">Moments worth sharing</h2>
      <Link to="/gallery" className="inline-flex items-center font-semibold text-gray-900 hover:text-amber-700">
        Open the gallery
        <ArrowRight className="ml-2 h-5 w-5" />
      </Link>
    </div>
    {/* Listed twice so the loop has no visible seam */}
    <div className="animate-marquee" aria-hidden="true">
      {[...photos, ...photos].map((photo, index) => (
        <img
          key={`${photo.id}-${index}`}
          src={`${photoUrl(photo.id, 700)}&h=467`}
          alt=""
          width={700}
          height={467}
          decoding="async"
          className="h-40 md:h-60 w-auto flex-none mr-4 rounded-xl object-cover"
        />
      ))}
    </div>
  </section>
);

export default PhotoStrip;
