import CountUp from 'react-countup';
import { motion } from 'framer-motion';

const stats = [
  { title: 'Career-focused courses', value: 6, suffix: '' },
  { title: 'Career paths to choose from', value: 3, suffix: '' },
  { title: 'Training centres', value: 2, suffix: '' },
  { title: 'Placement assistance', value: 100, suffix: '%' },
];

const Stats = () => {
  return (
    <section className="py-12 md:py-20 bg-[#f9df54]/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="text-center"
            >
              <div className="text-3xl md:text-5xl font-bold text-amber-700 mb-2">
                <CountUp end={stat.value} suffix={stat.suffix} duration={2} enableScrollSpy scrollSpyOnce />
              </div>
              <div className="text-gray-700 font-medium text-base">{stat.title}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
