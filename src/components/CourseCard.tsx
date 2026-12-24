import { Link } from 'react-router-dom';
import { ArrowRight, Award, Clock } from 'lucide-react';
import type { Course } from '../data/courses';
import { photoUrl } from '../data/gallery';

const CourseCard = ({ course }: { course: Course }) => (
  <article className="relative h-full flex flex-col bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100">
    <img
      src={photoUrl(course.imageId, 800)}
      alt=""
      loading="lazy"
      decoding="async"
      className="w-full h-44 md:h-52 object-cover"
    />
    <div className="p-5 md:p-6 flex flex-col flex-grow">
      <h3 className="text-xl font-bold text-gray-900 mb-2">
        {/* The stretched link makes the whole card clickable */}
        <Link to={`/courses/${course.slug}`} className="after:absolute after:inset-0 after:content-['']">
          {course.title}
        </Link>
      </h3>
      <p className="text-gray-700 leading-relaxed mb-4 flex-grow">{course.summary}</p>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-700 mb-5">
        <span className="flex items-center">
          <Clock className="w-4 h-4 mr-1.5 text-amber-600" />
          {course.duration}
        </span>
        <span className="flex items-center">
          <Award className="w-4 h-4 mr-1.5 text-amber-600" />
          {course.eligibility}
        </span>
      </div>
      <div className="flex items-center justify-between gap-4">
        <span aria-hidden="true" className="inline-flex items-center font-semibold text-gray-900">
          View course
          <ArrowRight className="ml-2 h-4 w-4" />
        </span>
        <Link
          to={`/contact?course=${course.slug}`}
          aria-label={`Enquire about ${course.title}`}
          className="relative z-10 py-2.5 px-5 bg-[#f9df54] hover:bg-yellow-300 text-gray-900 font-semibold rounded-lg transition-colors"
        >
          Enquire now
        </Link>
      </div>
    </div>
  </article>
);

export default CourseCard;
