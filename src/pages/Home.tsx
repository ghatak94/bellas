import { Link } from 'react-router-dom';
import { ArrowRight, Star, Scissors, Heart, Sparkles, Clock, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES, TESTIMONIALS } from '../constants';
import { CONTACT_INFO } from '../constants';

// Internal constants for home page
const FEATURED_SERVICES = [
  { id: '1', name: 'Hair Transformation', icon: <Scissors className="text-brand-blue" />, desc: 'Expert cuts and coloring.' },
  { id: '2', name: 'Luxury Nail Bar', icon: <Sparkles className="text-brand-blue" />, desc: 'Artistic extensions and gel polish.' },
  { id: '3', name: 'Skin Revival', icon: <Heart className="text-brand-blue" />, desc: 'Advanced facials and glow treatments.' }
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[850px] flex items-center">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=2000" 
            alt="Bella's Salon Exterior" 
            className="w-full h-full object-cover brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 md:pb-40">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <span className="inline-block px-4 py-1.5 bg-brand-blue text-white text-xs font-bold uppercase tracking-[0.2em] rounded-full mb-6">
              Welcome to Bella's
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
              Unleash Your <br />
              <span className="text-brand-gold">Natural Glow</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed font-light">
              Experience the art of beauty at Kalyan's premier family salon. From precision hair styling to artistic nail design, we transform your look and revive your spirit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/services" 
                className="px-8 py-4 bg-brand-blue hover:bg-blue-700 text-white rounded-full font-bold transition-all flex items-center justify-center gap-2"
              >
                Explore Services <ArrowRight size={20} />
              </Link>
              <Link 
                to="/contact" 
                className="px-8 py-4 bg-white hover:bg-gray-100 text-gray-900 rounded-full font-bold transition-all text-center"
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Quick Info Bar */}
        <div className="absolute bottom-0 left-0 right-0 hidden lg:block">
          <div className="max-w-7xl mx-auto px-4 pb-10">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl grid grid-cols-3 divide-x divide-white/10 border border-white/10 p-6">
              <div className="flex items-center gap-4 px-6 text-white">
                <Clock size={24} className="text-brand-gold" />
                <div>
                  <p className="text-sm font-bold">Open Daily</p>
                  <p className="text-xs text-white/70">10:00 AM - 9:00 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-4 px-6 text-white">
                <MapPin size={24} className="text-brand-gold" />
                <div>
                  <p className="text-sm font-bold">Location</p>
                  <p className="text-xs text-white/70">Kalyan West, India</p>
                </div>
              </div>
              <div className="flex items-center gap-4 px-6 text-white">
                <Phone size={24} className="text-brand-gold" />
                <div>
                  <p className="text-sm font-bold">Call Us</p>
                  <p className="text-xs text-white/70">{CONTACT_INFO.phone}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-brand-blue uppercase tracking-widest mb-3">What We Do</h2>
            <p className="text-4xl font-bold text-gray-900 tracking-tight">Our Signature Services</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURED_SERVICES.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 rounded-3xl bg-blue-50 border border-blue-100/50 hover:bg-white hover:shadow-2xl hover:shadow-blue-100 transition-all duration-500"
              >
                <div className="mb-6 p-4 bg-white rounded-2xl w-fit shadow-sm group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.name}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{item.desc}</p>
                <Link to="/services" className="text-brand-blue font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  See Details <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-xl">
              <h2 className="text-sm font-bold text-brand-blue uppercase tracking-widest mb-3">Happy Clients</h2>
              <p className="text-4xl font-bold text-gray-900">What Our Beautiful Clients Say About Us</p>
            </div>
            <div className="flex items-center gap-2 text-brand-blue font-bold">
               <span className="text-3xl">4.7</span>
               <div className="flex text-yellow-400">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
               </div>
               <span className="text-gray-500 text-sm font-medium">(297 Reviews)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div key={t.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400" fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-700 text-lg italic mb-6 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center justify-between">
                   <p className="font-bold text-gray-900">{t.name}</p>
                   <p className="text-xs text-gray-400 uppercase tracking-wide font-bold">{t.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[3rem] overflow-hidden">
             <img 
               src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=2000" 
               className="absolute inset-0 w-full h-full object-cover brightness-[0.3]"
               alt="Background"
             />
             <div className="relative z-10 px-8 py-20 md:p-24 text-center">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Ready for a Transformation?</h2>
                <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
                  Book your session today and let our experts take care of you. We use only premium products for lasting beauty.
                </p>
                <Link to="/contact" className="inline-flex items-center gap-2 px-10 py-4 bg-brand-blue hover:bg-blue-700 text-white rounded-full font-bold transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-blue-900/40">
                  Book Your Appointment <ArrowRight size={20} />
                </Link>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
