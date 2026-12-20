import React, { useEffect } from 'react';
import { BlogSection } from '../components/home/BlogSection';

export const BlogPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-16">
      <BlogSection showAll />
    </div>
  );
};
