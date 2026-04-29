import { TEAM } from '../constants';
import PageHeader from '../components/PageHeader';
import { Quote, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div>
      <PageHeader 
        title="Our Story" 
        subtitle="From a small dream to Kalyan's favorite beauty destination. Discover the passion behind Bella's."
        image="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=2000"
      />

      {/* Business History */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 opacity-5 pointer-events-none">
          <Sparkles size={600} className="text-blue-900" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
               <div className="absolute -inset-4 bg-blue-50 rounded-[2.5rem] -rotate-2 group-hover:rotate-0 transition-transform duration-500" />
               <img 
                 src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=1200" 
                 alt="Bella working" 
                 className="relative z-10 rounded-[2rem] shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-700"
               />
               <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-blue rounded-full flex items-center justify-center p-8 z-20 hidden md:flex">
                  <p className="text-white text-center font-bold">15+ Years Experience</p>
               </div>
            </div>

            <div className="space-y-8 animate-in slide-in-from-right duration-700">
               <div className="space-y-4">
                  <h2 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight">Crafting Beauty <br /><span className="text-brand-blue">Since 2010</span></h2>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Bella's Family Salon & Nail Bar started with a simple vision: to create a sanctuary where beauty meets family. Founded by Bella Sharma, the salon has grown from a single-chair studio to a full-service beauty hub in Kalyan West.
                  </p>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    We believe that beauty isn't just about the final look—it's about the feeling of being pampered, listened to, and cared for. Our team is trained in the latest global trends while staying rooted in personalized service.
                  </p>
               </div>

               <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100 flex gap-6">
                  <Quote size={48} className="text-brand-gold shrink-0" />
                  <p className="text-blue-900 italic font-medium leading-relaxed">
                    "Every client who walks through our door is part of the Bella family. My goal is for everyone to leave not just looking beautiful, but feeling renewed."
                    <span className="block mt-4 not-italic font-black text-sm uppercase tracking-widest text-brand-blue">— Bella Sharma, Founder</span>
                  </p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-brand-blue uppercase tracking-widest mb-3">Expert Minds</h2>
            <p className="text-4xl font-bold text-gray-900">Meet Our Master Stylists</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {TEAM.map((member, idx) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100"
              >
                <div className="relative h-80 overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <p className="font-black text-2xl tracking-tighter uppercase">{member.name}</p>
                    <p className="text-brand-gold font-bold text-xs uppercase tracking-widest">{member.role}</p>
                  </div>
                </div>
                <div className="p-8">
                  <p className="text-gray-600 leading-relaxed text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
