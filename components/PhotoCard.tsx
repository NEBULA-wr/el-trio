import React from 'react';
import { motion } from 'framer-motion';

interface PhotoCardProps {
  src: string;
  alt: string;
  className?: string;
  rotate?: number;
}

const PhotoCard: React.FC<PhotoCardProps> = ({ src, alt, className = "", rotate = 0 }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
      initial={{ rotate: rotate }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`relative bg-white p-3 rounded-lg shadow-lg border border-gray-100 ${className}`}
    >
      <div className="overflow-hidden rounded-md aspect-[3/4]">
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      </div>
      <div className="mt-2 text-center">
        <span className="text-gray-400 text-xs font-script">San Valentin 2024</span>
      </div>
    </motion.div>
  );
};

export default PhotoCard;