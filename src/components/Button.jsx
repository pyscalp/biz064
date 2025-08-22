import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {{
 *   children: React.ReactNode;
 *   onClick?: () => void;
 *   type?: 'button' | 'submit' | 'reset';
 *   variant?: 'primary' | 'secondary';
 *   className?: string;
 * }} props
 */
function Button({ children, onClick, type = 'button', variant = 'primary', className = '' }) {
  const baseClasses = "px-6 py-3 font-semibold rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variantClasses = {
    primary: 'bg-accent text-primary hover:bg-secondary hover:text-white focus:ring-accent',
    secondary: 'bg-transparent border-2 border-accent text-accent hover:bg-accent hover:text-primary focus:ring-accent'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}

export default Button;