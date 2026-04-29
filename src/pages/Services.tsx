import { Scissors, Sparkles, Heart, Zap, Baby } from 'lucide-react';
import { SERVICES } from '../constants';
import PageHeader from '../components/PageHeader';
import { motion } from 'motion/react';

const CATEGORY_ICONS = {
  Hair: <Scissors className="text-brand-blue" />,
  Nails: <Sparkles className="text-brand-blue" />,
  Skin: <Heart className="text-brand-blue" />,
  Mens: <Zap className="text-brand-blue" />,
  Kids: <Baby className="text-brand-blue" />
};

export default function Services() {
  const categories = Array.from(new Set(SERVICES.map(s => s.category)));

  return (
    <div>
      <PageHeader 
        title="Our Services" 
        subtitle="Meticulously crafted treatments for your hair, nails, and skin using premium professional products."
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {categories.map((cat, catIdx) => (
              <div key={cat} className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="flex items-center gap-4 mb-12 border-b border-gray-100 pb-6">
                  <div className="p-3 bg-blue-50 rounded-xl text-brand-blue">
                    {CATEGORY_ICONS[cat as keyof typeof CATEGORY_ICONS]}
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 tracking-tight">{cat} Services</h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-8">
                  {SERVICES.filter(s => s.category === cat).map((service, idx) => (
                    <motion.div 
                      key={service.id}
                      initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="group flex justify-between items-start gap-4 p-6 rounded-2xl hover:bg-blue-50/50 transition-all border border-transparent hover:border-blue-100"
                    >
                      <div className="flex-grow">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-gray-900 group-hover:text-brand-blue transition-colors">
                            {service.name}
                          </h3>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed mb-1">
                          {service.description}
                        </p>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                          {service.duration} Session
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-xl font-black text-brand-blue">
                          {service.price}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Quote */}
      <section className="bg-brand-blue py-16">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <Heart className="mx-auto mb-6 opacity-30" size={48} />
          <h2 className="text-2xl md:text-3xl font-light italic leading-relaxed">
            "Your beauty is our canvas. We combine artistic vision with expert technique to ensure you leave feeling like the best version of yourself."
          </h2>
          <p className="mt-6 font-bold uppercase tracking-widest text-sm opacity-80">— Bella's Quality Guarantee</p>
        </div>
      </section>
    </div>
  );
}
