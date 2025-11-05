import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-teal-400">Pulau Tunda</h3>
            <p className="text-gray-300 leading-relaxed">
              Surga tersembunyi di Teluk Banten dengan keindahan bawah laut yang menakjubkan dan pantai yang memesona.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Tautan Cepat</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-300 hover:text-teal-400 transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#activities" className="text-gray-300 hover:text-teal-400 transition-colors">
                  Aktivitas
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-gray-300 hover:text-teal-400 transition-colors">
                  Galeri
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-teal-400 transition-colors">
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Hubungi Kami</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">
                  Pulau Tunda, Tirtayasa, Serang, Banten
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-teal-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-teal-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">info@pulautunda.com</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-4">
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-teal-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-teal-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-teal-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Pulau Tunda. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;