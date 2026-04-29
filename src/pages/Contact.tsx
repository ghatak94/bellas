import { useState, FormEvent } from 'react';
import { CONTACT_INFO } from '../constants';
import PageHeader from '../components/PageHeader';
import { MapPin, Phone, Mail, Instagram, Facebook, Send, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Simulate API call
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="bg-white min-h-screen">
      <PageHeader 
        title="Contact Us" 
        subtitle="Have questions or want to book an appointment? Reach out to our friendly team today."
        image="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=2000"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info & Hours */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-sm font-black text-brand-blue uppercase tracking-[0.2em]">Our Essentials</h2>
              <p className="text-4xl font-black text-gray-900 tracking-tighter">Get in Touch</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col items-center text-center group hover:bg-blue-50 hover:border-blue-100 transition-all">
                  <div className="p-4 bg-white rounded-2xl shadow-sm text-brand-blue mb-6 group-hover:scale-110 transition-transform">
                    <MapPin size={24} />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Location</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{CONTACT_INFO.address}</p>
               </div>

               <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col items-center text-center group hover:bg-blue-50 hover:border-blue-100 transition-all">
                  <div className="p-4 bg-white rounded-2xl shadow-sm text-brand-blue mb-6 group-hover:scale-110 transition-transform">
                    <Phone size={24} />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Call Us</h4>
                  <p className="text-sm text-gray-600 font-bold">{CONTACT_INFO.phone}</p>
               </div>
            </div>

            <div className="p-10 rounded-[2.5rem] bg-gray-900 text-white relative overflow-hidden">
               <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-8">
                     <div className="h-px bg-brand-blue flex-grow" />
                     <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold whitespace-nowrap">Business Hours</h4>
                     <div className="h-px bg-brand-blue flex-grow" />
                  </div>
                  <div className="space-y-4">
                     {Object.entries(CONTACT_INFO.hours).map(([day, time]) => (
                        <div key={day} className="flex justify-between items-center text-sm">
                           <span className="font-bold text-gray-400 capitalize">{day}</span>
                           <span className="font-black text-white">{time}</span>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="relative">
             <div className="absolute -inset-4 bg-blue-50 rounded-[3rem] -rotate-1 hidden lg:block" />
             <div className="relative p-8 md:p-12 bg-white rounded-[2.5rem] shadow-xl border border-gray-100">
                <div className="mb-10 text-center">
                   <h3 className="text-2xl font-black text-gray-900 mb-2">Secure Your Spot</h3>
                   <p className="text-gray-500 font-medium">Fill out the form and we'll confirm your session.</p>
                </div>

                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.form 
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit} 
                      className="space-y-6"
                    >
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                             <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-4">Full Name</label>
                             <input type="text" required className="w-full px-6 py-4 rounded-full bg-gray-50 border border-gray-100 focus:border-brand-blue outline-none transition-all font-medium" placeholder="Your Name" />
                          </div>
                          <div className="space-y-2">
                             <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-4">Phone Number</label>
                             <input type="tel" required className="w-full px-6 py-4 rounded-full bg-gray-50 border border-gray-100 focus:border-brand-blue outline-none transition-all font-medium" placeholder="+91 00000 00000" />
                          </div>
                       </div>
                       
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-4">Desired Service</label>
                          <select className="w-full px-6 py-4 rounded-full bg-gray-50 border border-gray-100 focus:border-brand-blue outline-none transition-all font-medium appearance-none">
                             <option>Select a service</option>
                             <option>Hair Styling / Color</option>
                             <option>Nail Art / Extensions</option>
                             <option>Skin / Facial Treatments</option>
                             <option>Mens Grooming</option>
                          </select>
                       </div>

                       <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-4">Your Message</label>
                          <textarea rows={4} className="w-full px-6 py-4 rounded-3xl bg-gray-50 border border-gray-100 focus:border-brand-blue outline-none transition-all font-medium resize-none" placeholder="Any special requests?"></textarea>
                       </div>

                       <button 
                         type="submit" 
                         className="w-full py-4 bg-brand-blue hover:bg-blue-700 text-white rounded-full font-black text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20 active:scale-95"
                       >
                         Send Appointment Request <Send size={18} />
                       </button>
                    </motion.form>
                  ) : (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-12 flex flex-col items-center text-center space-y-6"
                    >
                       <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                          <CheckCircle2 size={40} />
                       </div>
                       <div>
                          <h3 className="text-2xl font-black text-gray-900 mb-2">Message Sent!</h3>
                          <p className="text-gray-600">Thank you for reaching out. A member of our team will call you within 1 hour to confirm your booking.</p>
                       </div>
                       <button 
                         onClick={() => setIsSubmitted(false)}
                         className="text-brand-blue font-bold hover:underline"
                       >
                          Send another message
                       </button>
                    </motion.div>
                  )}
                </AnimatePresence>
             </div>
          </div>
        </div>
      </div>

      {/* Social Links Row */}
      <div className="py-12 bg-gray-50 border-t border-gray-100">
         <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-12 text-gray-400 font-black uppercase tracking-[0.3em] text-xs">
            <a href={CONTACT_INFO.social.instagram} className="flex items-center gap-2 hover:text-brand-blue transition-colors">
               <Instagram size={16} /> Instagram
            </a>
            <a href={CONTACT_INFO.social.facebook} className="flex items-center gap-2 hover:text-brand-blue transition-colors">
               <Facebook size={16} /> Facebook
            </a>
            <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-2 hover:text-brand-blue transition-colors">
               <Mail size={16} /> Email
            </a>
         </div>
      </div>
    </div>
  );
}
