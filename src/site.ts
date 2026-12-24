// Where the site is hosted; used for search and link previews
export const siteOrigin = 'https://aman0-007.github.io';

export const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Team', path: '/team' },
  { name: 'Courses', path: '/courses' },
  { name: 'Life at BoldWings', path: '/life' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

// PLACEHOLDER DATA: replace every value here with the real details.
// The footer, contact page and enquiry form all read from this one place.
export const contact = {
  email: 'hello@example.com',
  phones: ['+91 00000 00000', '+91 00000 00001'],
  // Leave url empty to show the icon without linking anywhere
  social: [
    { name: 'Instagram', url: '' },
    { name: 'Facebook', url: '' },
    { name: 'Twitter', url: '' },
  ],
  // Any address or place name that Google Maps understands
  mapQuery: 'Navi Mumbai, Maharashtra',
  hours: 'Monday to Saturday, 10:00 am to 6:00 pm',
  campuses: [
    {
      name: 'City Campus',
      tag: 'Classroom training',
      address: '101 Sample Tower, Example Road, Your City 000000',
      image: '1497366216548-37526070297c',
    },
    {
      name: 'Skills Centre',
      tag: 'Practical training',
      address: '202 Demo Arcade, Placeholder Street, Your City 000000',
      image: '1497366811353-6870744d04b2',
    },
  ],
};

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, '')}`;
