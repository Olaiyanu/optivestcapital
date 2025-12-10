import React from 'react';
import { Check } from 'lucide-react';
import { Plan } from '../types';
import Button from './Button';
import Card from './Card';

interface PricingCardProps {
  plan: Plan;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan }) => {
  return (
    <Card className={`relative flex flex-col h-full ${plan.recommended ? 'border-primary ring-2 ring-primary ring-opacity-50' : ''}`} hoverEffect>
      {plan.recommended && (
        <div className="absolute top-0 right-0 -mt-3 -mr-3 px-3 py-1 bg-gradient-to-r from-primary to-accent text-white text-xs font-bold rounded-full uppercase tracking-wide shadow-lg">
          Recommended
        </div>
      )}
      <div className="mb-4">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{plan.name}</h3>
        <div className="mt-4 flex items-baseline">
          <span className="text-4xl font-extrabold text-slate-900 dark:text-white">{plan.price}</span>
          <span className="ml-1 text-lg font-medium text-slate-500 dark:text-slate-400">{plan.period}</span>
        </div>
      </div>
      <ul className="mb-8 space-y-3 flex-1">
        {plan.features.map((feature, idx) => (
          <li key={idx} className="flex items-start">
            <div className="flex-shrink-0">
              <Check className="h-5 w-5 text-primary" />
            </div>
            <p className="ml-3 text-sm text-slate-600 dark:text-slate-300">{feature}</p>
          </li>
        ))}
      </ul>
      <Button variant={plan.recommended ? 'primary' : 'outline'} className="w-full">
        Choose {plan.name}
      </Button>
    </Card>
  );
};

export default PricingCard;