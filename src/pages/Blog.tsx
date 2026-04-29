import { BLOG_POSTS } from '../constants';
import PageHeader from '../components/PageHeader';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Blog() {
  return (
    <div className="bg-gray-50 pb-24">
      <PageHeader 
        title="Beauty & Glow" 
        subtitle="Pro tips, hair trends, and nail care secrets from the experts at Bella's."
        image="https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=2000"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {BLOG_POSTS.map((post, idx) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[3rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 group"
            >
              <div className="relative h-72 md:h-96 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-2 bg-white/90 backdrop-blur rounded-full text-xs font-bold text-brand-blue uppercase tracking-widest">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-8 md:p-12">
                <div className="flex items-center gap-6 text-xs text-gray-400 font-bold uppercase tracking-widest mb-6">
                   <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-brand-blue" />
                      <span>{post.date}</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <User size={14} className="text-brand-blue" />
                      <span>By {post.author}</span>
                   </div>
                </div>

                <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-4 group-hover:text-brand-blue transition-colors leading-tight">
                  {post.title}
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  {post.excerpt}
                </p>
                <Link to={`/blog`} className="inline-flex items-center gap-2 text-brand-blue font-black uppercase text-sm tracking-widest border-b-2 border-blue-100 hover:border-brand-blue transition-all pb-1">
                  Read More <ArrowRight size={16} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Newsletter / Stay Tuned */}
        <div className="mt-20 bg-brand-blue rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
           <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
           <div className="relative z-10 space-y-6">
              <h2 className="text-3xl md:text-5xl font-black text-white">Join the Bella Insider</h2>
              <p className="text-blue-100 text-lg max-w-xl mx-auto">
                Get monthly beauty tips and exclusive offers delivered straight to your inbox.
              </p>
              <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
                 <input 
                   type="email" 
                   placeholder="Your email address" 
                   className="flex-grow px-8 py-4 rounded-full bg-white text-gray-900 font-medium focus:ring-4 ring-blue-300 outline-none"
                 />
                 <button className="px-10 py-4 bg-gray-900 text-white font-black rounded-full hover:bg-gray-800 transition-all">
                    Subscribe
                 </button>
              </form>
           </div>
        </div>
      </div>
    </div>
  );
}
