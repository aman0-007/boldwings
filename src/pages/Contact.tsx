import { useState } from 'react';
import PageBanner from '../components/PageBanner';
import { motion } from 'framer-motion';
import { contact, telHref } from '../site';
import { photoUrl } from '../data/gallery';
import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail, CheckCircle2, Clock } from 'lucide-react';

type FormData = {
  name: string;
  email: string;
  mobile: string;
  message: string;
};

const Contact = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (data: FormData) => {
    // Static site with no backend: open the visitor's email app with the enquiry filled in
    const body = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Mobile: ${data.mobile}`,
      '',
      data.message,
    ].join('\r\n');
    window.location.href =
      `mailto:${contact.email}?subject=${encodeURIComponent(`Website enquiry from ${data.name}`)}` +
      `&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  return (
    <div className="pt-20">
      <PageBanner
        title="Talk to our team"
        subtitle="Questions about courses, fees or eligibility? We are happy to help."
        imageId="1521737711867-e3b97375f902"
      />

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-8 rounded-xl shadow-md border border-gray-100"
          >
            <h2 className="text-2xl font-bold mb-2 text-gray-900">Send an enquiry</h2>
            <p className="text-gray-600 text-sm mb-6">Fill this in and your email app will open with the message ready to send.</p>
            
            {submitted && (
              <div role="status" className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center text-emerald-800 text-base">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-2 flex-shrink-0" />
                <span>Your email app should now be open with your enquiry filled in. Press send there to reach us. If nothing opened, write to {contact.email} or call {contact.phones[0]}.</span>
              </div>
            )}

            <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  id="name"
                  autoComplete="name"
                  {...register('name', { required: true })}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f9df54] focus:outline-none"
                />
                {errors.name && <span className="text-red-600 text-sm mt-1 block">Name is required</span>}
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
                  placeholder="e.g. rahul@example.com"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f9df54] focus:outline-none"
                />
                {errors.email && <span className="text-red-600 text-sm mt-1 block">Valid email is required</span>}
              </div>
              
              <div>
                <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                <input
                  id="mobile"
                  type="tel"
                  autoComplete="tel-national"
                  {...register('mobile', { required: true, pattern: /^[0-9]{10}$/ })}
                  placeholder="10-digit mobile number"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f9df54] focus:outline-none"
                />
                {errors.mobile && <span className="text-red-600 text-sm mt-1 block">Valid 10-digit mobile number is required</span>}
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Your Query / Course Interest</label>
                <textarea
                  id="message"
                  {...register('message', { required: true })}
                  rows={4}
                  placeholder="Tell us about your background or the course you are interested in..."
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f9df54] focus:outline-none"
                />
                {errors.message && <span className="text-red-600 text-sm mt-1 block">Message is required</span>}
              </div>
              
              <button
                type="submit"
                className="w-full bg-[#f9df54] text-gray-900 font-bold py-3 rounded-lg hover:bg-yellow-400 transition-colors shadow-sm"
              >
                Create email
              </button>
            </form>
          </motion.div>
          
          {/* Campuses & Contact Details with Photos */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Where to find us</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {contact.campuses.map((location) => (
                  <div key={location.name} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex flex-col group hover:shadow-md transition-shadow">
                    <div className="relative h-36 overflow-hidden">
                      <img
                        src={photoUrl(location.image, 600)}
                        alt={location.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute top-2 left-2 bg-gray-900/80 text-[#f9df54] text-[11px] font-semibold px-2 py-0.5 rounded">
                        {location.tag}
                      </span>
                    </div>
                    <div className="p-4 flex-grow flex flex-col justify-between">
                      <div className="flex items-start space-x-2">
                        <MapPin className="w-4 h-4 text-amber-500 mt-1 flex-shrink-0" />
                        <div>
                          <h3 className="font-bold text-gray-900 text-sm mb-1">{location.name}</h3>
                          <p className="text-gray-700 text-sm leading-relaxed">{location.address}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200/80 space-y-4">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Call or email</h2>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <div className="text-base">
                  <span className="text-gray-600 block text-sm">Phone</span>
                  {contact.phones.map((phone) => (
                    <a key={phone} href={telHref(phone)} className="block font-semibold text-gray-800 hover:text-amber-700 transition-colors">
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <div className="text-base">
                  <span className="text-gray-600 block">Opening hours</span>
                  <span className="font-semibold text-gray-800">{contact.hours}</span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <div className="text-base">
                  <span className="text-gray-600 block text-sm">Email</span>
                  <a href={`mailto:${contact.email}`} className="font-semibold text-gray-800 hover:text-amber-600 transition-colors">
                    {contact.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
