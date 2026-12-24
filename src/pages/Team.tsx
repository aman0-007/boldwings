import PageBanner from '../components/PageBanner';
import { motion } from 'framer-motion';

const teamMembers = [
  {
    name: 'Capt. Rajesh Sharma',
    designation: 'Chief Executive Officer',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&h=500&q=80',
    intro: 'Former Senior Airline Commander with over 20 years of commercial aviation & academy leadership.',
  },
  {
    name: 'Sarah Johnson',
    designation: 'Head of Cabin Crew Training',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&h=500&q=80',
    intro: 'Former International Cabin Crew In-Charge with leading Gulf carriers, specializing in safety & grooming.',
  },
  {
    name: 'Michael Chen',
    designation: 'Head of Hospitality Services',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=500&h=500&q=80',
    intro: 'Experienced luxury hotelier with over 15 years directing customer service operations at 5-star chains.',
  },
  {
    name: 'Emma Williams',
    designation: 'Director of Career Placements',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&h=500&q=80',
    intro: 'Aviation recruiter dedicated to organizing campus recruitment drives with global airlines.',
  },
];

const Team = () => {
  return (
    <div>
      <PageBanner
        title="Meet your mentors"
        subtitle="Learn from trainers who know aviation and hospitality from the inside."
        imageId="1552664730-d307ca884978"
      />

      <div className="container mx-auto px-4 py-10 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col group"
            >
              <div className="relative h-60 md:h-72 overflow-hidden bg-gray-100">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-amber-700 font-semibold text-sm mb-3">{member.designation}</p>
                <p className="text-gray-700 leading-relaxed flex-grow">{member.intro}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;
