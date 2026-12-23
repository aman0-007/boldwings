// Resolved against Vite's base so it also works under /boldwings-2/ on GitHub Pages
export const logoUrl = `${import.meta.env.BASE_URL}logo.png`;

export const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Team', path: '/team' },
  { name: 'Courses', path: '/courses' },
  { name: 'Life at BoldWings', path: '/life' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];
