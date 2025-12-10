import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

const Card: React.FC<CardProps> = ({ children, className = '', onClick, hoverEffect = false }) => {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)" } : {}}
      className={`bg-white dark:bg-dark-2 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 transition-colors ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

export default Card;