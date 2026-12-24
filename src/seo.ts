import { courses } from './data/courses';
import { photoUrl } from './data/gallery';

export type PageSeo = {
  path: string;
  title: string;
  description: string;
  /** Preview image for shared links; the BoldWings card is used when omitted */
  image?: string;
};

const SITE = 'BoldWings';

export const pages: PageSeo[] = [
  {
    path: '/',
    title: `${SITE} | Aviation & Hospitality Training`,
    description:
      'Practical training for careers as cabin crew, airport ground staff and hotel professionals. Explore six courses from 3 to 12 months.',
  },
  {
    path: '/team',
    title: `Our Mentors | ${SITE}`,
    description: 'Meet the BoldWings mentors who teach cabin crew, airport and hospitality skills.',
  },
  {
    path: '/courses',
    title: `Aviation & Hospitality Courses | ${SITE}`,
    description:
      'Compare cabin crew, ground staff, aviation management, hospitality, ramp operations and aviation English courses.',
  },
  ...courses.map((course) => ({
    path: `/courses/${course.slug}`,
    title: `${course.title} Course | ${SITE}`,
    description: `${course.summary} Duration: ${course.duration}. Eligibility: ${course.eligibility}.`,
    image: `${photoUrl(course.imageId, 1200)}&h=630`,
  })),
  {
    path: '/life',
    title: `Student Life | ${SITE}`,
    description: 'See what a training day looks like, from grooming checks and practical drills to mock interviews.',
  },
  {
    path: '/gallery',
    title: `Gallery | ${SITE}`,
    description: 'Browse photos of aircraft, cabins, hotels, classrooms and destinations around the world.',
  },
  {
    path: '/contact',
    title: `Contact & Enquiries | ${SITE}`,
    description: 'Ask about courses, fees or eligibility, find our training centres and send an enquiry.',
  },
];

export const notFoundTitle = `Page not found | ${SITE}`;

/** "/courses/" and "/courses" are the same page */
export const normalisePath = (pathname: string) => pathname.replace(/\/+$/, '') || '/';
