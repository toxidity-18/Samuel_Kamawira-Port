import Hero from '../sections/Hero';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <Hero />
      
      {/* Brief Landing Page CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center border-t border-border">
        <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
          Ready to see what I can build?
        </h2>
        <p className="text-secondary mb-8 max-w-2xl mx-auto">
          Explore my detailed case studies, technical skills, and ongoing development journey.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/projects" className="btn-primary inline-flex items-center gap-2">
            View Projects <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/contact" className="btn-secondary inline-flex items-center gap-2">
            Get In Touch
          </Link>
        </div>
      </section>
    </>
  );
}