import React, { useEffect } from 'react';
import { ProjectsSection } from '../components/home/ProjectsSection';

export const ProjectsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-16">
      <ProjectsSection />
    </div>
  );
};
