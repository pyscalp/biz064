import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Button from '../components/Button';

function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const onSubmit = (data) => {
    setIsSubmitting(true);
    setSubmitMessage('');

    // Simulate API call
    setTimeout(() => {
      console.log(data);
      setIsSubmitting(false);
      setSubmitMessage('Terima kasih! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.');
      reset();
      setTimeout(() => setSubmitMessage(''), 5000);
    }, 2000);
  };

  const contactInfo = [
    { icon: <Mail size={24} className="text-accent" />, text: 'info@umkmconnect.id', href: 'mailto:info@umkmconnect.id' },
    { icon: <Phone size={24} className="text-accent" />, text: '(021) 123-4567', href: 'tel:+62211234567' },
    { icon: <MapPin size={24} className="text-accent" />, text: 'Jl. Jend. Sudirman, Jakarta' },
  ];

  return (
    <div className="bg-neutral">
      <div className="bg-primary text-white py-20 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold"
        >
          Hubungi Kami
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 text-lg max-w-3xl mx-auto px-6"
        >
          Punya pertanyaan atau ingin memulai proyek? Kami siap membantu.
        </motion.p>
      </div>

      <div className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 bg-white p-8 md:p-12 rounded-lg shadow-xl">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-primary mb-6">Kirim Pesan</h2>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="mb-4">
                <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Nama Lengkap</label>
                <input 
                  id="name"
                  type="text"
                  {...register('name', { required: 'Nama lengkap wajib diisi' })}
                  className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'}`}
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Alamat Email</label>
                <input 
                  id="email"
                  type="email"
                  {...register('email', { 
                    required: 'Email wajib diisi', 
                    pattern: { value: /^\S+@\S+$/i, message: 'Format email tidak valid' }
                  })}
                  className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'}`}
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
              </div>
              <div className="mb-4">
                <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Pesan Anda</label>
                <textarea 
                  id="message"
                  rows="5"
                  {...register('message', { required: 'Pesan tidak boleh kosong' })}
                  className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${errors.message ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'}`}
                ></textarea>
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full flex items-center justify-center">
                {isSubmitting ? 'Mengirim...' : <>Kirim Pesan <Send className="inline ml-2" size={18} /></>}
              </Button>
              {submitMessage && <p className="text-green-600 mt-4 text-center">{submitMessage}</p>}
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-primary mb-6">Info Kontak</h2>
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-4">
                  {info.icon}
                  {info.href ? (
                    <a href={info.href} className="text-lg text-gray-700 hover:text-secondary transition-colors">{info.text}</a>
                  ) : (
                    <p className="text-lg text-gray-700">{info.text}</p>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-8">
              <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Peta Lokasi Placeholder</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Contact;