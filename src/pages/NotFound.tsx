import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const NotFound = () => (
  <div>
    <PageBanner
      title="Page not found"
      subtitle="This page may have moved or the address may be mistyped."
      imageId="1506012787146-f92b2d7d6d96"
    />
    <div className="container mx-auto px-4 py-10 md:py-16 text-center">
      <Link
        to="/"
        className="inline-flex px-7 py-3.5 rounded-lg bg-[#f9df54] text-gray-900 font-semibold hover:bg-yellow-300 transition-colors"
      >
        Go to the home page
      </Link>
    </div>
  </div>
);

export default NotFound;
