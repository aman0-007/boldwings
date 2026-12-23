import CountUp from 'react-countup';
import { motion } from 'framer-motion';

const stats = [
  { title: 'Placement Assistance', value: 100 },
  { title: 'Knowledge Imparted', value: 100 },
  { title: 'Market Ready', value: 100 },
  { title: 'Latest Information', value: 100 },
];

const Stats = () => {
  return (
    <section className="py-20 bg-[#f9df54]/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-amber-500 mb-2">
                <CountUp end={stat.value} suffix="%" duration={2} enableScrollSpy scrollSpyOnce />
              </div>
              <div className="text-gray-700 font-medium text-sm md:text-base">{stat.title}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
