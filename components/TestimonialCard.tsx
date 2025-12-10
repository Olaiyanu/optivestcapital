import React from 'react';
import { Quote } from 'lucide-react';
import { Testimonial } from '../types';
import Card from './Card';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <Card className="h-full flex flex-col" hoverEffect>
      <Quote className="h-8 w-8 text-primary/20 mb-4" />
      <p className="flex-1 text-slate-600 dark:text-slate-300 mb-6 italic">"{testimonial.quote}"</p>
      <div className="flex items-center">
        <img 
          src={testimonial.avatar} 
          alt={testimonial.name} 
          className="h-10 w-10 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-700"
        />
        <div className="ml-3">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">{testimonial.name}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{testimonial.role} at {testimonial.company}</p>
        </div>
      </div>
    </Card>
  );
};

export default TestimonialCard;