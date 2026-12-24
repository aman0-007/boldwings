import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import PageMeta from './components/PageMeta';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

// Everything except the landing page is split out of the initial bundle
const pageLoaders = {
  team: () => import('./pages/Team'),
  courses: () => import('./pages/Courses'),
  courseDetail: () => import('./pages/CourseDetail'),
  life: () => import('./pages/Life'),
  gallery: () => import('./pages/Gallery'),
  contact: () => import('./pages/Contact'),
};

const Team = lazy(pageLoaders.team);
const Courses = lazy(pageLoaders.courses);
const CourseDetail = lazy(pageLoaders.courseDetail);
const Life = lazy(pageLoaders.life);
const Gallery = lazy(pageLoaders.gallery);
const Contact = lazy(pageLoaders.contact);

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  // Fetch the other pages once the landing page has settled, so navigation is instant
  useEffect(() => {
    const timer = setTimeout(() => {
      Object.values(pageLoaders).forEach((load) => load().catch(() => undefined));
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Router basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <ScrollToTop />
        <PageMeta />
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow overflow-x-clip">
            <Suspense fallback={<div className="min-h-screen" />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/team" element={<Team />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/courses/:slug" element={<CourseDetail />} />
                <Route path="/life" element={<Life />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </Router>
    </MotionConfig>
  );
}

export default App;
