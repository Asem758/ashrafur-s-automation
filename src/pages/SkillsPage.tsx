import React, { useEffect } from 'react';
import { SkillsSection } from '../components/home/SkillsSection';

export const SkillsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-16">
      <SkillsSection />
    </div>
  );
};
