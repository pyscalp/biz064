// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShoppingCart, Zap, Users, Star } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const AnimatedHeadline = () => {
  const line1 = "Membawa UMKM Indonesia";
  const line2 = "ke Level Berikutnya.";

  const sentence = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.5,
        staggerChildren: 0.08,
      },
    },
  };

  const letter = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.h1
      className="text-4xl md:text-6xl font-extrabold text-white leading-tight md:leading-tight"
      variants={sentence}
      initial="hidden"
      animate="visible"
    >
      {line1.split("").map((char, index) => (
        <motion.span key={char + "-" + index} variants={letter}>
          {char}
        </motion.span>
      ))}
      <br />
      {line2.split("").map((char, index) => (
        <motion.span key={char + "-" + index} variants={letter}>
          {char}
        </motion.span>
      ))}
    </motion.h1>
  );
};

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-secondary text-white h-screen-hero flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="container mx-auto px-6 z-10">
          <AnimatedHeadline />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mt-6 mb-10 max-w-2xl mx-auto text-lg md:text-xl text-neutral"
          >
            Kami menyediakan solusi digital lengkap untuk membantu bisnis Anda tumbuh, dari marketing, branding, hingga manajemen operasional.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
          >
            <Link to="/services">
              <Button variant="primary" className="text-lg">
                Lihat Layanan Kami <ArrowRight className="inline ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-neutral">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Layanan Unggulan Kami</h2>
          <p className="max-w-3xl mx-auto text-gray-600 mb-12">Fokus pada bisnis Anda, biarkan kami yang mengurus kebutuhan digital Anda.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card 
              icon={<Zap size={32} className="text-accent" />}
              title="Digitalisasi Cepat"
              description="Transformasi bisnis Anda ke platform digital dengan cepat dan efisien untuk menjangkau pasar yang lebih luas."
            />
            <Card 
              icon={<ShoppingCart size={32} className="text-accent" />}
              title="Pemasaran Online"
              description="Tingkatkan penjualan melalui strategi pemasaran digital yang tertarget di media sosial dan mesin pencari."
            />
            <Card 
              icon={<Users size={32} className="text-accent" />}
              title="Konsultasi Ahli"
              description="Dapatkan bimbingan dari para ahli untuk mengembangkan strategi bisnis yang berkelanjutan dan kompetitif."
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-12">Apa Kata Klien Kami?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Budi Santoso', company: 'Kopi Kenangan Senja', text: 'UMKM Connect benar-benar mengubah cara kami berbisnis. Penjualan online kami meroket!' },
              { name: 'Siti Aminah', company: 'Batik Lestari', text: 'Tim yang sangat profesional dan responsif. Website baru kami luar biasa dan mudah digunakan.' },
              { name: 'Agus Wijaya', company: 'Keripik Juara', text: 'Strategi media sosial yang mereka berikan sangat efektif. Interaksi dengan pelanggan meningkat drastis.' },
            ].map((testimonial, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-neutral p-8 rounded-lg shadow-md"
              >
                <div className="flex text-yellow-500 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                <p className="font-bold text-primary">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.company}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary text-white">
        <div className="container mx-auto px-6 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Siap Mengembangkan Bisnis Anda?</h2>
          <p className="max-w-2xl mx-auto mb-8 text-lg">Jadwalkan konsultasi gratis dengan tim kami hari ini dan temukan potensi penuh bisnis Anda.</p>
          <Link to="/contact">
            <Button variant="secondary">Hubungi Kami Sekarang</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;