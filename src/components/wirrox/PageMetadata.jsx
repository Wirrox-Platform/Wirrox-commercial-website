import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { pageMetadata } from '../../lib/site-pages';

export default function PageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const { title, description, robots, canonical } = pageMetadata(pathname);
    document.title = title;
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[name="robots"]').content = robots;
    const link = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      const element = link ?? document.createElement('link');
      element.rel = 'canonical';
      element.href = canonical;
      if (!link) document.head.appendChild(element);
    } else {
      link?.remove();
    }
  }, [pathname]);
  return null;
}
