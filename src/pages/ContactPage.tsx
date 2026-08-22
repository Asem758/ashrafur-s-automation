import React, { useEffect } from 'react';
import { ContactSection } from '../components/home/ContactSection';

export const ContactPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-16">
      <ContactSection />
    </div>
  );
};
