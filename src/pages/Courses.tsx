import { motion } from 'framer-motion';
import { ArrowRight, Award, CheckCircle2, ChevronDown, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import { courses } from '../data/courses';
import { photoUrl } from '../data/gallery';

const steps = [
  { title: 'Send an enquiry', text: 'Tell us which course interests you and what you have studied so far.' },
  { title: 'Meet a counsellor', text: 'Talk through your goals, ask questions and find the right fit.' },
  { title: 'Submit documents', text: 'Share your ID, photographs and academic certificates.' },
  { title: 'Start training', text: 'Get your timetable, meet your batch and begin.' },
];

const faqs = [
  {
    q: 'Do I need any experience to join?',
    a: 'No. The courses start from the basics, so you can join straight after 10+2 if you meet the eligibility shown on the course.',
  },
  {
    q: 'Which course should I choose?',
    a: 'If you want to fly, start with Cabin Crew. If you prefer working at the airport, look at Ground Staff or Ramp Operations. If you enjoy looking after guests, Hospitality is a great match. Our counsellors can help you decide.',
  },
  {
    q: 'Will I get help finding a job?',
    a: 'Yes. We offer placement assistance, including CV preparation and mock interviews. The final hiring decision always rests with the employer.',
  },
  {
    q: 'Can I visit before I enrol?',
    a: 'Of course. Contact us to arrange a visit, see the classrooms and meet the trainers.',
  },
];

const Courses = () => (
  <div className="pt-20">
    <PageBanner
      title="Find the course that fits you"
      subtitle="Six career-focused programmes in aviation and hospitality, from 3 to 12 months."
      imageId="1569154941061-e231b4725ef1"
    />

    <section className="container mx-auto px-4 py-16 md:py-20">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
        {courses.map((course, index) => (
          <motion.article
            key={course.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (index % 3) * 0.1, duration: 0.4 }}
            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100"
          >
            <img
              src={photoUrl(course.imageId, 800)}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-52 object-cover"
            />
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h2>
              <p className="text-gray-700 leading-relaxed mb-4">{course.summary}</p>

              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-700 mb-5">
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-1.5 text-amber-600" />
                  {course.duration}
                </span>
                <span className="flex items-center">
                  <Award className="w-4 h-4 mr-1.5 text-amber-600" />
                  {course.eligibility}
                </span>
              </div>

              <details className="group border-t border-gray-200 py-4">
                <summary className="flex items-center justify-between cursor-pointer list-none [&::-webkit-details-marker]:hidden font-semibold text-gray-900">
                  What you will learn
                  <ChevronDown className="h-5 w-5 text-gray-500 transition-transform group-open:rotate-180" />
                </summary>
                <ul className="mt-4 space-y-2">
                  {course.topics.map((topic) => (
                    <li key={topic} className="flex items-start text-gray-700">
                      <CheckCircle2 className="w-4 h-4 mr-2 mt-1 flex-shrink-0 text-emerald-600" />
                      {topic}
                    </li>
                  ))}
                </ul>
                <h3 className="font-semibold text-gray-900 mt-5 mb-1">Where it can lead</h3>
                <p className="text-gray-700">{course.careers.join(', ')}</p>
              </details>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center w-full py-3 px-4 bg-[#f9df54] hover:bg-yellow-300 text-gray-900 font-semibold rounded-lg transition-colors"
              >
                Enquire now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>

    <section className="bg-gray-50 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10">How to join</h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f9df54] font-bold text-gray-900 mb-4">
                {index + 1}
              </span>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-700 leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="container mx-auto px-4 py-16 md:py-20">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Common questions</h2>
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-lg font-semibold text-gray-900">
                {faq.q}
                <ChevronDown className="h-5 w-5 flex-shrink-0 text-gray-500 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-gray-700 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Courses;
