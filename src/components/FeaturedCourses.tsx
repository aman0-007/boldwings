import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CourseCard from './CourseCard';
import { courses } from '../data/courses';

// One course for each career path; the full list lives on the Courses page
const FEATURED = ['cabin-crew-training', 'ground-staff-training', 'hospitality-management'];
const featuredCourses = FEATURED.flatMap((slug) => courses.filter((course) => course.slug === slug));

const FeaturedCourses = () => (
  <section className="py-12 md:py-20 bg-gray-50">
    <div className="container mx-auto px-4">
      <div className="max-w-2xl mb-7 md:mb-10">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">In the air, at the airport or in a hotel</h2>
        <p className="text-base md:text-lg text-gray-700">Three directions to start with. Which one sounds like you?</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {featuredCourses.map((course) => (
          <div key={course.slug} className="md:last:col-span-2 lg:last:col-span-1">
            <CourseCard course={course} />
          </div>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link
          to="/courses"
          className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 rounded-lg bg-gray-900 text-white font-semibold hover:bg-gray-700 transition-colors"
        >
          View all courses
          <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </div>
    </div>
  </section>
);

export default FeaturedCourses;
