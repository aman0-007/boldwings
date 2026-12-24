import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import SocialLinks from './SocialLinks';
import { logoUrl } from '../logo';
import { contact, navItems, telHref } from '../site';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          <div>
            <div className="flex items-center mb-6">
              <img src={logoUrl} alt="BoldWings Logo" className="h-12" />
              <span className="ml-2 text-2xl font-bold">BoldWings</span>
            </div>
            <p className="text-gray-300">
              Practical training for careers in aviation and hospitality.
            </p>
            <SocialLinks className="mt-6" />
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Reach our team</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-3 flex-shrink-0" />
                <a href={`mailto:${contact.email}`} className="hover:text-[#f9df54]">{contact.email}</a>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-3 flex-shrink-0" />
                <a href={telHref(contact.phones[0])} className="hover:text-[#f9df54]">{contact.phones[0]}</a>
              </div>
              <div className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
                <span>{contact.campuses[0].address}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-gray-300 hover:text-[#f9df54] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; {new Date().getFullYear()} BoldWings. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
