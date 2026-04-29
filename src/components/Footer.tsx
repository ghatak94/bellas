import { Link } from 'react-router-dom';
import { Scissors, Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex flex-col items-start leading-[1]">
              <span className="text-2xl font-black text-white uppercase tracking-tighter">
                Bella's
              </span>
              <span className="text-[0.6rem] font-bold text-brand-gold uppercase tracking-[0.3em]">
                Family Salon & Nail Bar
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Premium family salon and nail bar dedicated to bringing out your best. Expert styling, luxury treatments, and a family-friendly atmosphere.
            </p>
            <div className="flex space-x-4">
              <a href={CONTACT_INFO.social.instagram} className="hover:text-brand-blue transition-colors">
                <Instagram size={20} />
              </a>
              <a href={CONTACT_INFO.social.facebook} className="hover:text-brand-blue transition-colors">
                <Facebook size={20} />
              </a>
              <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-brand-blue transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-sm uppercase tracking-widest">Explore</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/services" className="hover:text-brand-blue transition-colors">Our Services</Link></li>
              <li><Link to="/gallery" className="hover:text-brand-blue transition-colors">Work Gallery</Link></li>
              <li><Link to="/about" className="hover:text-brand-blue transition-colors">Meet the Team</Link></li>
              <li><Link to="/blog" className="hover:text-brand-blue transition-colors">Beauty Blog</Link></li>
              <li><Link to="/contact" className="hover:text-brand-blue transition-colors">Book Online</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-sm uppercase tracking-widest">Connect</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-gold shrink-0" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-gold shrink-0" />
                <span>{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-gold shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-sm uppercase tracking-widest">Office Hours</h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Mon - Fri</span>
                <span className="text-white">10:00 AM - 9:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span className="text-white">10:00 AM - 9:30 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-white">10:00 AM - 9:30 PM</span>
              </div>
              <p className="mt-4 text-brand-gold font-medium">* Late appointments available on request</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
          <p>© {currentYear} Bella's Family Salon & Nail Bar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
