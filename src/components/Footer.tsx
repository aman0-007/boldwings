import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { logoUrl, navItems } from '../site';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center mb-6">
              <img src={logoUrl} alt="BoldWings Logo" className="h-12" />
              <span className="ml-2 text-2xl font-bold">BoldWings</span>
            </div>
            <p className="text-gray-400">
              Empowering dreams in aviation and hospitality education.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-2" />
                <a href="mailto:info@boldwings.in" className="text-gray-400 hover:text-[#f9df54]">
                  info@boldwings.in
                </a>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-2" />
                <a href="tel:+918655620541" className="text-gray-400 hover:text-[#f9df54]">
                  +91 8655620541
                </a>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-2 flex-shrink-0" />
                <span className="text-gray-400">
                  J-203, Tower 5, VRSCCL, Infotech International Park, Vashi, Navi Mumbai
                </span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-gray-400 hover:text-[#f9df54] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} BoldWings. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
