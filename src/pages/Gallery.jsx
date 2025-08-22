import React from 'react';
import { motion } from 'framer-motion';

function Gallery() {
  const galleryItems = [
    { src: '/images/gallery-1.svg', title: 'Strategi Digital Marketing', category: 'Marketing' },
    { src: '/images/gallery-2.svg', title: 'Manajemen Media Sosial', category: 'Marketing' },
    { src: '/images/gallery-3.svg', title: 'Pengembangan Website', category: 'Teknologi' },
    { src: '/images/gallery-4.svg', title: 'Branding & Desain Logo', category: 'Branding' },
    { src: '/images/gallery-5.svg', title: 'Fotografi Produk Profesional', category: 'Kreatif' },
    { src: '/images/gallery-6.svg', title: 'Konsultasi Bisnis UMKM', category: 'Strategi' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="bg-white">
      <div className="bg-primary text-white py-20 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold"
        >
          Galeri Portofolio
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 text-lg max-w-3xl mx-auto px-6"
        >
          Lihat beberapa hasil kerja kami yang telah membantu UMKM bertumbuh.
        </motion.p>
      </div>

      <div className="container mx-auto px-6 py-20">
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-lg"
              variants={itemVariants}
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-500 flex items-end p-6">
                <div className="text-white transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-sm bg-accent text-primary font-semibold py-1 px-2 rounded-sm">{item.category}</span>
                  <h3 className="text-xl font-bold mt-2">{item.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default Gallery;