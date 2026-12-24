import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageBanner from '../components/PageBanner';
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

const dayPlan = [
  { time: '10:00', title: 'Grooming check', text: 'Start the day looking and feeling professional.' },
  { time: '10:30', title: 'Classroom session', text: 'Cover the theory behind safety, service or operations.' },
  { time: '12:30', title: 'Practical training', text: 'Put the morning lesson into action through role play.' },
  { time: '14:30', title: 'Communication lab', text: 'Practise spoken English, announcements and body language.' },
  { time: '16:00', title: 'Interview practice', text: 'Take part in mock interviews and get personal feedback.' },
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
      imageId="1529156069898-49953e39b3ac"
    />

    <section className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-3xl mb-8 md:mb-12">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">More than a classroom</h2>
        <p className="text-base md:text-lg text-gray-700 leading-relaxed">
          Aviation and hospitality are about people. That is why our days mix lessons with practice, teamwork and
          plenty of chances to speak up. Here is what you can look forward to.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {activities.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (index % 3) * 0.1, duration: 0.4 }}
          >
            <img
              src={photoUrl(item.imageId, 800)}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-44 md:h-56 object-cover rounded-xl mb-4"
            />
            <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
            <p className="text-gray-700 leading-relaxed">{item.text}</p>
          </motion.article>
        ))}
      </div>
    </section>

    <section className="bg-gray-50 py-12 md:py-20">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
        <div>
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">A sample training day</h2>
          <p className="text-gray-700 mb-8">Timings vary by course and batch.</p>
          <ol className="border-l-2 border-[#f9df54] space-y-7">
            {dayPlan.map((slot) => (
              <li key={slot.time} className="relative pl-7">
                <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-[#f9df54] ring-4 ring-gray-50" />
                <h3 className="text-lg font-bold text-gray-900">
                  <span className="text-amber-700 mr-3">{slot.time}</span>
                  {slot.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">{slot.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <img
          src={photoUrl('1552664730-d307ca884978', 1000)}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-52 md:h-72 lg:h-[520px] object-cover rounded-xl"
        />
      </div>
    </section>

    <section className="container mx-auto px-4 py-12 md:py-20">
      <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-7 md:mb-10">In their words</h2>
      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        {quotes.map((quote) => (
          <figure key={quote.author} className="p-5 md:p-8 bg-amber-50 rounded-xl flex flex-col justify-between">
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
          </figure>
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
