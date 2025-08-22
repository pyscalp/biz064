import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Zap, Users, Camera, Edit, Check } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

function Services() {
  const services = [
    {
      icon: <Zap size={40} className="text-accent" />,
      title: 'Digitalisasi Bisnis',
      description: 'Membantu Anda beralih dari operasional manual ke sistem digital yang efisien, termasuk setup e-commerce dan sistem kasir online.',
    },
    {
      icon: <ShoppingCart size={40} className="text-accent" />,
      title: 'Digital Marketing',
      description: 'Meningkatkan visibilitas dan penjualan melalui iklan di media sosial (FB, IG, TikTok Ads) dan Google Ads.',
    },
    {
      icon: <Users size={40} className="text-accent" />,
      title: 'Manajemen Media Sosial',
      description: 'Mengelola akun media sosial Anda secara profesional, mulai dari pembuatan konten hingga interaksi dengan followers.',
    },
    {
      icon: <Edit size={40} className="text-accent" />,
      title: 'Branding & Desain',
      description: 'Membangun identitas merek yang kuat melalui desain logo, kemasan produk, dan materi promosi yang menarik.',
    },
    {
      icon: <Camera size={40} className="text-accent" />,
      title: 'Fotografi & Videografi Produk',
      description: 'Menghasilkan foto dan video produk berkualitas tinggi untuk katalog, website, dan media sosial Anda.',
    },
    {
      icon: <Check size={40} className="text-accent" />,
      title: 'Pendaftaran Legalitas & HAKI',
      description: 'Membantu proses pendaftaran NIB, IUMK, hingga Hak Kekayaan Intelektual (Merek) untuk melindungi bisnis Anda.',
    },
  ];

  const pricingTiers = [
    {
      name: 'Paket Starter',
      price: 'Mulai dari 1 Jt',
      features: ['Konsultasi Strategi', 'Setup 1 Media Sosial', 'Desain 5 Konten', 'Laporan Bulanan'],
      popular: false,
    },
    {
      name: 'Paket Bisnis',
      price: 'Mulai dari 3 Jt',
      features: ['Semua di Paket Starter', 'Manajemen 2 Media Sosial', 'Iklan Dasar (FB/IG Ads)', 'Website Landing Page'],
      popular: true,
    },
    {
      name: 'Paket Pro',
      price: 'Hubungi Kami',
      features: ['Semua di Paket Bisnis', 'Manajemen Komprehensif', 'SEO & Google Ads', 'Pengembangan E-commerce'],
      popular: false,
    },
  ];

  return (
    <div className="bg-white">
      <div className="bg-primary text-white py-20 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold"
        >
          Layanan Kami
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 text-lg max-w-3xl mx-auto px-6"
        >
          Solusi lengkap dan terukur untuk setiap tahap pertumbuhan bisnis UMKM Anda.
        </motion.p>
      </div>

      {/* Services Grid */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-neutral p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col items-start"
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
              <p className="text-gray-600 flex-grow">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pricing Section */}
      <div className="bg-neutral py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-12">Paket Harga Fleksibel</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`bg-white p-8 rounded-lg shadow-lg flex flex-col ${tier.popular ? 'border-4 border-accent' : ''}`}
              >
                {tier.popular && <span className="bg-accent text-primary font-bold text-sm py-1 px-4 rounded-full self-start mb-4">PALING POPULER</span>}
                <h3 className="text-2xl font-bold text-primary">{tier.name}</h3>
                <p className="text-4xl font-extrabold text-secondary my-4">{tier.price}</p>
                <ul className="space-y-3 text-gray-600 mb-8 flex-grow">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <Check size={20} className="text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="mt-auto">
                  <Button variant={tier.popular ? 'primary' : 'secondary'} className="w-full">
                    Pilih Paket
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;