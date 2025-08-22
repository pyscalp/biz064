import React from 'react';
import { Link } from 'react-router-dom';
import { Building, Mail, Phone, MapPin } from 'lucide-react';

function Footer() {
  const socialLinks = [
    { name: 'Facebook', url: '#' },
    { name: 'Instagram', url: '#' },
    { name: 'LinkedIn', url: '#' },
  ];

  const quickLinks = [
    { name: 'Tentang Kami', path: '/about' },
    { name: 'Layanan', path: '/services' },
    { name: 'Galeri', path: '/gallery' },
    { name: 'Kontak', path: '/contact' },
  ];

  return (
    <footer className="bg-dark text-neutral">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-white text-xl font-bold mb-4">
              <Building className="text-accent" />
              <span>UMKM Connect</span>
            </Link>
            <p className="text-gray-400">
              Memberdayakan UMKM Indonesia melalui solusi digital yang inovatif dan terjangkau.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Tautan Cepat</h3>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-white mb-4">Kontak Kami</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-accent mt-1 flex-shrink-0" />
                <span>Jl. Jenderal Sudirman Kav. 52-53, Jakarta Selatan, Indonesia</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-accent" />
                <a href="mailto:info@umkmconnect.id" className="hover:text-accent transition-colors">info@umkmconnect.id</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-accent" />
                <a href="tel:+62211234567" className="hover:text-accent transition-colors">(021) 123-4567</a>
              </li>
            </ul>
          </div>
          
          {/* Social Media */}
          <div>
            <h3 className="font-bold text-white mb-4">Ikuti Kami</h3>
            <div className="flex space-x-4">
              {socialLinks.map(social => (
                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors">
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} UMKM Connect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;