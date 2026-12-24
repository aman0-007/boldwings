import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="py-12 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-center gap-8 md:gap-12"
        >
          <div className="md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80"
              alt="About BoldWings Training Center"
              loading="lazy"
              decoding="async"
              className="rounded-xl shadow-lg w-full object-cover max-h-[420px]"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-2xl md:text-4xl font-bold mb-6 text-gray-800">Training that feels like the real job</h2>
            <p className="text-base md:text-lg text-gray-700 mb-6 leading-relaxed">
                BoldWings trains people for careers in aviation and hospitality. We keep classes practical, so you learn a skill, try it yourself and get feedback the same day.
              </p>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                Whether you want to fly as cabin crew, work at an airport or welcome guests at a hotel, we help you build the knowledge, confidence and presence that employers look for.
              </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;