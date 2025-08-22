import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {{
 *  icon: React.ReactNode;
 *  title: string;
 *  description: string;
 *  className?: string;
 * }} props
 */
function Card({ icon, title, description, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className={`bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300 text-center ${className}`}
    >
      <div className="flex justify-center mb-6">
        <div className="bg-accent/10 p-4 rounded-full">
          {icon}
        </div>
      </div>
      <h3 className="text-xl font-bold text-primary mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
}

export default Card;