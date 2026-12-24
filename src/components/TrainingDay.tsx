import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { photoUrl } from '../data/gallery';

const dayPlan = [
  {
    time: '10:00',
    title: 'Grooming check',
    text: 'Start the day looking and feeling professional.',
    imageId: '1487412947147-5cebf100ffc2',
  },
  {
    time: '10:30',
    title: 'Classroom session',
    text: 'Cover the theory behind safety, service or operations.',
    imageId: '1524178232363-1fb2b075b655',
  },
  {
    time: '12:30',
    title: 'Practical training',
    text: 'Put the morning lesson into action through role play.',
    imageId: '1483450388369-9ed95738483c',
  },
  {
    time: '14:30',
    title: 'Communication lab',
    text: 'Practise spoken English, announcements and body language.',
    imageId: '1577962917302-cd874c4e31d2',
  },
  {
    time: '16:00',
    title: 'Interview practice',
    text: 'Take part in mock interviews and get personal feedback.',
    imageId: '1521791136064-7986c2920216',
  },
];

/** Plays through the day while on screen; choosing a step stops it there */
const TrainingDay = () => {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: 0.4 });
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(!reducedMotion);

  useEffect(() => {
    if (!playing || !inView) return;
    const timer = setTimeout(() => setActive((prev) => (prev + 1) % dayPlan.length), 3500);
    return () => clearTimeout(timer);
  }, [playing, inView, active]);

  return (
    <section ref={section} className="bg-gray-50 py-12 md:py-20">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
        <div>
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">A sample training day</h2>
              <p className="text-gray-700">Timings vary by course and batch.</p>
            </div>
            <button
              type="button"
              onClick={() => setPlaying((prev) => !prev)}
              aria-label={playing ? 'Pause the training day' : 'Play the training day'}
              className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gray-900 text-white hover:bg-gray-700 transition-colors"
            >
              {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </button>
          </div>

          <ol>
            {dayPlan.map((slot, index) => (
              <li key={slot.time} className="relative pl-7">
                {index < dayPlan.length - 1 && (
                  <span className="absolute left-[7px] top-7 h-full w-0.5 bg-gray-300">
                    <span
                      className={`block h-full w-full origin-top bg-amber-500 transition-transform duration-500 ${
                        index < active ? 'scale-y-100' : 'scale-y-0'
                      }`}
                    />
                  </span>
                )}
                <span
                  className={`absolute z-10 left-0 top-5 h-4 w-4 rounded-full ring-4 ring-gray-50 transition duration-300 ${
                    index <= active ? 'bg-amber-500' : 'bg-gray-300'
                  } ${index === active ? 'scale-125' : ''}`}
                />
                <button
                  type="button"
                  aria-pressed={index === active}
                  onClick={() => {
                    setActive(index);
                    setPlaying(false);
                  }}
                  className={`block w-full text-left rounded-xl px-4 py-3 transition duration-300 ${
                    index === active ? 'bg-white shadow-md' : 'hover:bg-white/70'
                  }`}
                >
                  <span className="block text-lg font-bold text-gray-900">
                    <span className="text-amber-700 mr-3">{slot.time}</span>
                    {slot.title}
                  </span>
                  <span className="block text-gray-700 leading-relaxed">{slot.text}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="order-first lg:order-none relative h-52 md:h-80 lg:h-[540px] overflow-hidden rounded-xl bg-gray-200">
          {dayPlan.map((slot, index) => (
            <img
              key={slot.imageId}
              src={photoUrl(slot.imageId, 1000)}
              alt=""
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${
                index === active ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainingDay;
