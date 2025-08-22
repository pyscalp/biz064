import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Heart, Users, User } from 'lucide-react';

function About() {
  const teamMembers = [
    { name: 'Ahmad Pratama', role: 'Founder & CEO' },
    { name: 'Citra Lestari', role: 'Head of Digital Marketing' },
    { name: 'Bayu Nugroho', role: 'Lead Web Developer' },
    { name: 'Dewi Anggraini', role: 'Business Strategist' },
  ];

  const values = [
    { icon: <Heart size={32} className="text-accent" />, title: 'Integritas', description: 'Kami berkomitmen pada transparansi dan kejujuran dalam setiap kerjasama.' },
    { icon: <Users size={32} className="text-accent" />, title: 'Kolaborasi', description: 'Kami percaya kesuksesan UMKM adalah kesuksesan bersama.' },
    { icon: <Globe size={32} className="text-accent" />, title: 'Inovasi', description: 'Kami terus mencari cara baru dan lebih baik untuk membantu Anda tumbuh.' },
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
          Tentang UMKM Connect
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 text-lg max-w-3xl mx-auto px-6"
        >
          Misi kami adalah menjadi mitra terpercaya bagi UMKM di seluruh Indonesia dalam perjalanan transformasi digital mereka.
        </motion.p>
      </div>

      <div className="container mx-auto px-6 py-20">
        {/* Our Story */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold text-primary mb-4">Cerita Kami</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              UMKM Connect lahir dari sebuah gagasan sederhana: setiap usaha, tidak peduli seberapa kecilnya, berhak mendapatkan akses ke teknologi dan strategi bisnis terbaik. Kami melihat potensi luar biasa pada jutaan UMKM di Indonesia yang menjadi tulang punggung ekonomi negara.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Dengan semangat untuk memberdayakan, kami membentuk tim yang terdiri dari para ahli di bidang digital marketing, teknologi, dan strategi bisnis. Kami hadir untuk menjembatani kesenjangan digital dan membantu UMKM tidak hanya bertahan, tetapi juga berkembang pesat di era modern.
            </p>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full h-80 bg-neutral rounded-lg shadow-lg flex items-center justify-center"
          >
             <Globe size={80} className="text-primary opacity-20" />
          </motion.div>
        </div>

        {/* Our Values */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-primary text-center mb-12">Nilai-Nilai Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300 text-center"
              >
                <div className="flex justify-center mb-6">
                  <div className="bg-accent/10 p-4 rounded-full">{value.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Meet The Team */}
        <div>
          <h2 className="text-3xl font-bold text-primary text-center mb-12">Temui Tim Kami</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-32 h-32 bg-neutral rounded-full mx-auto mb-4 flex items-center justify-center shadow-md">
                  <User size={60} className="text-gray-400" />
                </div>
                <h4 className="font-bold text-primary">{member.name}</h4>
                <p className="text-sm text-secondary">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;