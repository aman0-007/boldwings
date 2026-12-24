import { Facebook, Instagram, Twitter } from 'lucide-react';
import { contact } from '../site';

const icons: Record<string, typeof Facebook> = { Facebook, Instagram, Twitter };

const SocialLinks = ({ className = '' }: { className?: string }) => (
  <ul className={`flex gap-3 ${className}`}>
    {contact.social.map(({ name, url }) => {
      const Icon = icons[name];
      return (
        <li key={name}>
          {/* Without a url this is a plain icon that goes nowhere */}
          <a
            href={url || undefined}
            target={url ? '_blank' : undefined}
            rel="noreferrer"
            role="link"
            aria-disabled={!url}
            aria-label={name}
            title={name}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-800 text-white hover:bg-[#f9df54] hover:text-gray-900 transition-colors cursor-pointer"
          >
            <Icon className="h-5 w-5" />
          </a>
        </li>
      );
    })}
  </ul>
);

export default SocialLinks;
