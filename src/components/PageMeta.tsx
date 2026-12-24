import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { normalisePath, notFoundTitle, pages } from '../seo';

// Each page's HTML file already has the right tags; this keeps them right while navigating
const PageMeta = () => {
  const path = normalisePath(useLocation().pathname);

  useEffect(() => {
    const page = pages.find((item) => item.path === path);
    document.title = page?.title ?? notFoundTitle;
    if (page) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
      const suffix = page.path === '/' ? '' : `${page.path.slice(1)}/`;
      document
        .querySelector('link[rel="canonical"]')
        ?.setAttribute('href', `${window.location.origin}${import.meta.env.BASE_URL}${suffix}`);
    }
  }, [path]);

  return null;
};

export default PageMeta;
