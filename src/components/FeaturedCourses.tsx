import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CourseCard from './CourseCard';
import { courses } from '../data/courses';

const FeaturedCourses = () => (
  <section className="py-20 bg-gray-50">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Choose your course</h2>
          <p className="text-lg text-gray-700">Six ways into aviation and hospitality, from 3 to 12 months.</p>
        </div>
        <Link to="/courses" className="inline-flex items-center font-semibold text-gray-900 hover:text-amber-700">
          See all courses
          <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course, index) => (
          // Phones show the first three to keep the page short
          <div key={course.slug} className={index > 2 ? 'hidden md:block' : undefined}>
            <CourseCard course={course} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedCourses;
