import React from 'react';

type SectionProps = {
  children: React.ReactNode;
  className?: string;
};

const Section: React.FC<SectionProps> = ({ children, className = '' }) => (
  <section className={`container mx-auto px-6 ${className}`}>{children}</section>
);

export default Section;
