import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageBanner from '../components/PageBanner';
import PhotoStrip from '../components/PhotoStrip';
import TrainingDay from '../components/TrainingDay';
import { photoUrl } from '../data/gallery';

const activities = [
  {
    title: 'Practical drills',
    text: 'Rehearse safety announcements, boarding and in-flight service until they feel natural.',
    imageId: '1540339832862-474599807836',
  },
  {
    title: 'Interactive classes',
    text: 'Small discussions, case studies and presentations keep every lesson active.',
    imageId: '1524178232363-1fb2b075b655',
  },
  {
    title: 'Service practice',
    text: 'Learn table settings, guest greetings and the small details that make service special.',
    imageId: '1414235077428-338989a2e8c0',
  },
  {
    title: 'Teamwork',
    text: 'Solve problems together, just as crews and hotel teams do every day.',
    imageId: '1522202176988-66273c2fd55f',
  },
  {
    title: 'Talks and workshops',
    text: 'Hear how the industry works and ask the questions you have always wanted to ask.',
    imageId: '1558403194-611308249627',
  },
  {
    title: 'Celebrations',
    text: 'Mark festivals, milestones and course completions with your batch.',
    imageId: '1541339907198-e08756dedf3f',
  },
];

const quotes = [
  {
    text: 'Life at BoldWings is not just about textbook learning; it is about building industry confidence, poise, and transforming dreams into an international career.',
    author: 'Pooja Verma',
    role: 'Cabin Crew Alumna, Emirates',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80',
  },
  {
    text: 'The practical exposure, airline-mock aircraft cabins, and real interview grooming at BoldWings prepared us for every stage of airline selections.',
    author: 'Rohan Mehta',
    role: 'Customer Service Officer, Air India',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80',
  },
];

const Life = () => (
  <div>
    <PageBanner
      title="Life at BoldWings"
      subtitle="Learn by doing, make friends for life and grow more confident every week."
      imageId={[
        '1529156069898-49953e39b3ac',
        '1543269865-cbf427effbad',
        '1541339907198-e08756dedf3f',
      ]}
    />

    <section className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-3xl mb-8 md:mb-12">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">More than a classroom</h2>
        <p className="text-base md:text-lg text-gray-700 leading-relaxed">
          Aviation and hospitality are about people. That is why our days mix lessons with practice, teamwork and
          plenty of chances to speak up. Here is what you can look forward to.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {activities.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: (index % 2) * 0.12, duration: 0.5, ease: 'easeOut' }}
            // Wide and narrow cards alternate: 2+1, 1+2, 2+1
            className={`group relative h-56 md:h-80 overflow-hidden rounded-xl bg-gray-900 ${
              index % 4 === 0 || index % 4 === 3 ? 'lg:col-span-2' : ''
            }`}
          >
            <img
              src={photoUrl(item.imageId, 1000)}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/95 via-gray-900/50 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 transition-transform duration-500 group-hover:-translate-y-2">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-1">{item.title}</h3>
              <p className="text-gray-100 leading-relaxed max-w-md">{item.text}</p>
              <span className="block h-1 w-10 mt-3 rounded-full bg-[#f9df54] transition-all duration-500 group-hover:w-24" />
            </div>
          </motion.article>
        ))}
      </div>
    </section>

    <TrainingDay />

    <PhotoStrip />

    <section className="container mx-auto px-4 py-12 md:py-20">
      <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-7 md:mb-10">In their words</h2>
      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        {quotes.map((quote, index) => (
          <motion.figure
            key={quote.author}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.15, duration: 0.5, ease: 'easeOut' }}
            className="p-5 md:p-8 bg-amber-50 rounded-xl flex flex-col justify-between"
          >
            <blockquote className="text-base md:text-lg text-gray-800 leading-relaxed mb-6">“{quote.text}”</blockquote>
            <figcaption className="flex items-center">
              <img
                src={quote.avatar}
                alt=""
                width="56"
                height="56"
                loading="lazy"
                decoding="async"
                className="w-14 h-14 rounded-full object-cover mr-4"
              />
              <span>
                <span className="block font-bold text-gray-900">{quote.author}</span>
                <span className="block text-gray-700 text-sm">{quote.role}</span>
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>

    <section className="bg-gray-900 text-white py-10 md:py-16">
      <div className="container mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Come and see for yourself</h2>
          <p className="text-gray-200">Arrange a visit, meet the trainers and look around.</p>
        </div>
        <Link
          to="/contact"
          className="inline-flex justify-center px-7 py-3.5 rounded-lg bg-[#f9df54] text-gray-900 font-semibold hover:bg-yellow-300 transition-colors"
        >
          Plan a visit
        </Link>
      </div>
    </section>
  </div>
);

export default Life;
