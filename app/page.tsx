'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { 
  ChefHat, 
  MapPin, 
  Clock, 
  Phone, 
  Instagram, 
  Star, 
  ArrowRight,
  Sparkles,
  ShoppingBag,
  ArrowUpRight,
  Mail,
  Facebook,
  Twitter
} from 'lucide-react';
import { cn } from '@/lib/utils';

const DESSERTS = [
  {
    id: 1,
    name: "Velvet Gold Truffle",
    category: "Signature",
    description: "A decadent 24k gold-leafed dark chocolate truffle cake with a hint of Himalayan sea salt.",
    price: "₹2,499",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800",
    specs: ["Single Origin Cocoa", "24k Gold Leaf", "Madagascar Vanilla"]
  },
  {
    id: 2,
    name: "Saffron Rose Macarons",
    category: "Pastries",
    description: "Delicate almond shells infused with Kashmiri saffron and organic rose petal ganache.",
    price: "₹899",
    image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&q=80&w=800",
    specs: ["Hand-painted", "Organic Rose", "Kashmiri Saffron"]
  },
  {
    id: 3,
    name: "Pistachio Opera",
    category: "Classic",
    description: "Layers of almond sponge, pistachio buttercream, and dark chocolate ganache.",
    price: "₹1,899",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800",
    specs: ["Iranian Pistachios", "70% Dark Chocolate", "Espresso Soak"]
  },
  {
    id: 4,
    name: "Mango Cloud Mousse",
    category: "Seasonal",
    description: "Light-as-air Alphonso mango mousse with a white chocolate honeycomb base.",
    price: "₹1,299",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800",
    specs: ["Alphonso Mango", "White Chocolate", "Honeycomb"]
  },
  {
    id: 5,
    name: "Midnight Berry Tart",
    category: "Pastries",
    description: "Wild forest berries nestled in a charcoal-infused shortcrust pastry.",
    price: "₹749",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=800",
    specs: ["Wild Berries", "Charcoal Crust", "Crème Pâtissière"]
  },
  {
    id: 6,
    name: "Gold Hazelnut Praline",
    category: "Signature",
    description: "Crunchy hazelnut praline layered with smooth milk chocolate and gold dust.",
    price: "₹2,199",
    image: "https://images.unsplash.com/photo-1587132137056-bfbf0166836e?auto=format&fit=crop&q=80&w=800",
    specs: ["Piedmont Hazelnuts", "Gold Dust", "40% Milk Chocolate"]
  }
];

const CATEGORIES = ['All', 'Signature', 'Pastries', 'Classic', 'Seasonal'];

// 3D Tilt Card Component
const TiltCard = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={cn("perspective-1000", className)}
    >
      {children}
    </motion.div>
  );
};

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.1]);
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const filteredDesserts = selectedCategory === 'All' 
    ? DESSERTS 
    : DESSERTS.filter(d => d.category === selectedCategory);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="bg-[#050505] text-white min-h-screen selection:bg-yellow-500/30 relative overflow-hidden">
      <div className="grain" />
      
      {/* Live Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="floating-blob animate-float top-[-10%] left-[-10%]" />
        <div className="floating-blob animate-float top-[40%] right-[-5%] [animation-delay:2s]" />
        <div className="floating-blob animate-float bottom-[-10%] left-[20%] [animation-delay:4s]" />
      </div>
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-[100] px-6 py-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center glass-card px-8 py-4 rounded-full border-white/5">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-tighter flex items-center gap-2 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ChefHat className="text-yellow-500 w-5 h-5" />
            <span className="gold-gradient tracking-[0.2em] text-sm">L'ELITE</span>
          </motion.div>
          
          <div className="hidden md:flex gap-10 text-[10px] font-bold tracking-[0.3em] uppercase text-gray-400">
            {['Collection', 'Boutique', 'Experience', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="hover:text-yellow-500 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <ShoppingBag className="w-5 h-5 text-gray-400 hover:text-yellow-500 cursor-pointer transition-colors" />
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-yellow-600 text-black px-6 py-2 rounded-full text-[10px] font-black tracking-widest hover:bg-yellow-500 transition-all"
            >
              ORDER
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale, y: backgroundY }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#050505] z-10" />
          <img 
            src="https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover scale-105"
            alt="Hero Dessert"
          />
        </motion.div>

        <div className="relative z-20 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="h-px w-12 bg-yellow-500/70" />
              <span className="text-yellow-500 text-[11px] font-black tracking-[0.5em] uppercase drop-shadow-sm">
                Tiruppur's Finest Confectionery
              </span>
              <div className="h-px w-12 bg-yellow-500/70" />
            </div>
            <h1 className="text-7xl md:text-9xl font-bold mb-8 tracking-tighter leading-[0.9] text-white">
              Pure <br />
              <span className="gold-gradient">Indulgence</span>
            </h1>
            <p className="text-gray-200 max-w-xl mx-auto text-lg md:text-xl mb-12 font-light leading-relaxed drop-shadow-md">
              Crafting moments of pure bliss with the world's rarest ingredients. 
              Now serving the elite of Tiruppur.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button 
                onClick={() => scrollToSection('collection')}
                className="group relative bg-yellow-600 text-black px-12 py-5 rounded-full font-black text-xs tracking-widest hover:bg-yellow-500 transition-all overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  VIEW COLLECTION <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button 
                onClick={() => scrollToSection('experience')}
                className="text-white text-xs font-black tracking-widest flex items-center gap-2 hover:text-yellow-500 transition-colors"
              >
                OUR PHILOSOPHY <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="py-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter text-white"
            >
              The <span className="gold-gradient">Gallery</span>
            </motion.h2>
            
            <div className="flex justify-center mt-12">
              <div className="inline-flex p-1.5 glass-card rounded-full border-white/5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "px-8 py-3 rounded-full text-[10px] font-black tracking-widest uppercase transition-all duration-500 relative",
                      selectedCategory === cat 
                        ? "text-black" 
                        : "text-gray-500 hover:text-white"
                    )}
                  >
                    {selectedCategory === cat && (
                      <motion.div 
                        layoutId="activeTab"
                        className="absolute inset-0 bg-yellow-500 rounded-full z-0"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            <AnimatePresence mode='popLayout'>
              {filteredDesserts.map((dessert, index) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  key={dessert.id}
                >
                  <TiltCard className="h-full">
                    <div className="group glass-card rounded-[2.5rem] overflow-hidden flex flex-col h-full border-white/20 hover:border-yellow-500/50">
                      <div className="relative aspect-[4/5] overflow-hidden" style={{ transform: "translateZ(50px)" }}>
                        <img 
                          src={dessert.image} 
                          alt={dessert.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                          <button 
                            onClick={() => scrollToSection('contact')}
                            className="w-full bg-white text-black py-4 rounded-2xl font-black text-[10px] tracking-widest hover:bg-yellow-500 transition-colors shadow-2xl"
                          >
                            ADD TO EXPERIENCE
                          </button>
                        </div>
                      </div>
                      
                      <div className="p-10 flex flex-col flex-grow" style={{ transform: "translateZ(30px)" }}>
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-yellow-500 text-[11px] font-black tracking-[0.2em] uppercase">
                            {dessert.category}
                          </span>
                          <span className="text-xl font-bold text-white">{dessert.price}</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-3 group-hover:text-yellow-500 transition-colors text-white">
                          {dessert.name}
                        </h3>
                        <p className="text-gray-300 text-sm mb-8 leading-relaxed line-clamp-2">
                          {dessert.description}
                        </p>
                        
                        <div className="mt-auto flex flex-wrap gap-2">
                          {dessert.specs.slice(0, 2).map((spec, i) => (
                            <span key={i} className="text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-lg bg-white/10 text-gray-200 border border-white/10">
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 relative overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-20"
            >
              <span className="text-yellow-500 text-[10px] font-black tracking-[0.5em] uppercase mb-6 block">Our Philosophy</span>
              <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter leading-tight">
                The Art of <br /><span className="gold-gradient">Slow Craft</span>
              </h2>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                At L'Elite, we believe that true luxury cannot be rushed. Each dessert is a labor of love, 
                taking up to 48 hours to perfect. From the tempering of our single-origin chocolate to 
                the delicate infusion of local botanicals, we honor the time-tested traditions of 
                French pâtisserie while embracing the vibrant spirit of Tiruppur.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-12">
                <div>
                  <h4 className="text-yellow-500 text-3xl font-bold mb-2">100%</h4>
                  <p className="text-gray-500 text-xs font-bold tracking-widest uppercase">Natural Ingredients</p>
                </div>
                <div>
                  <h4 className="text-yellow-500 text-3xl font-bold mb-2">48h</h4>
                  <p className="text-gray-500 text-xs font-bold tracking-widest uppercase">Crafting Process</p>
                </div>
              </div>
              <button 
                onClick={() => scrollToSection('boutique')}
                className="glass-card px-10 py-4 rounded-full text-[10px] font-black tracking-widest hover:bg-white/10 transition-all"
              >
                LEARN MORE
              </button>
            </motion.div>
            <div className="relative">
              <TiltCard>
                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden glass-card p-2 border-white/10">
                  <img 
                    src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1000" 
                    className="w-full h-full object-cover rounded-[2.5rem]"
                    alt="Chef at work"
                  />
                </div>
              </TiltCard>
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                className="absolute -bottom-10 -left-10 glass-card p-8 rounded-3xl max-w-[240px] z-30 border-yellow-500/20"
                style={{ transform: "translateZ(60px)" }}
              >
                <Sparkles className="text-yellow-500 mb-4" />
                <p className="text-sm font-medium italic text-gray-300">
                  "We don't just make desserts; we create memories that linger on the palate."
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Boutique Section */}
      <section id="boutique" className="py-32 bg-[#080808] relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative order-2 lg:order-1">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative z-10 rounded-[3rem] overflow-hidden aspect-square"
              >
                <img 
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1000" 
                  className="w-full h-full object-cover"
                  alt="Boutique Interior"
                />
              </motion.div>
              <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-yellow-600/20 blur-[100px] -z-10" />
            </div>

            <div className="order-1 lg:order-2">
              <span className="text-yellow-500 text-[10px] font-black tracking-[0.5em] uppercase mb-6 block">The Destination</span>
              <h2 className="text-5xl md:text-7xl font-bold mb-10 tracking-tighter leading-tight">
                Visit Our <br /><span className="gold-gradient">Tiruppur Flagship</span>
              </h2>
              
              <div className="space-y-12">
                {[
                  { icon: MapPin, title: "Location", detail: "123 Premium Avenue, Avinashi Road, Tiruppur, TN" },
                  { icon: Clock, title: "Hours", detail: "Daily: 10:00 AM — 11:00 PM" },
                  { icon: Phone, title: "Concierge", detail: "+91 98765 43210" }
                ].map((item, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    key={i} 
                    className="flex gap-8 group"
                  >
                    <div className="w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:border-yellow-500/50 transition-colors">
                      <item.icon className="text-yellow-500 w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black tracking-widest uppercase text-gray-500 mb-2">{item.title}</h4>
                      <p className="text-xl font-medium text-white/90">{item.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <button 
                onClick={() => window.open('https://maps.google.com', '_blank')}
                className="mt-16 bg-white text-black px-12 py-5 rounded-full font-black text-xs tracking-widest hover:bg-yellow-500 transition-all"
              >
                GET DIRECTIONS
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-yellow-500 text-[10px] font-black tracking-[0.5em] uppercase mb-6 block">Inquiries</span>
            <h2 className="text-5xl md:text-7xl font-bold mb-10 tracking-tighter">Let's Create <br /><span className="gold-gradient">Something Sweet</span></h2>
            <p className="text-gray-400 mb-16 text-lg">
              For custom orders, wedding inquiries, or private events in Tiruppur, 
              our concierge is at your service.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
              <div className="glass-card p-8 rounded-[2rem] flex flex-col items-center">
                <Mail className="text-yellow-500 mb-4" />
                <h4 className="text-xs font-black tracking-widest uppercase mb-2">Email Us</h4>
                <p className="text-white font-medium">concierge@lelite.com</p>
              </div>
              <div className="glass-card p-8 rounded-[2rem] flex flex-col items-center">
                <Phone className="text-yellow-500 mb-4" />
                <h4 className="text-xs font-black tracking-widest uppercase mb-2">Call Us</h4>
                <p className="text-white font-medium">+91 98765 43210</p>
              </div>
            </div>

            <form className="space-y-6 text-left" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="NAME" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold tracking-widest focus:outline-none focus:border-yellow-500 transition-colors" />
                <input type="email" placeholder="EMAIL" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold tracking-widest focus:outline-none focus:border-yellow-500 transition-colors" />
              </div>
              <textarea placeholder="YOUR MESSAGE" rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold tracking-widest focus:outline-none focus:border-yellow-500 transition-colors"></textarea>
              <button className="w-full bg-yellow-600 text-black py-5 rounded-2xl font-black text-xs tracking-widest hover:bg-yellow-500 transition-all">
                SEND INQUIRY
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-20">
            <div className="max-w-sm">
              <div className="flex items-center gap-3 mb-8">
                <ChefHat className="text-yellow-500 w-8 h-8" />
                <span className="text-2xl font-bold gold-gradient tracking-tighter">L'ELITE</span>
              </div>
              <p className="text-gray-500 leading-relaxed">
                Redefining the art of confectionery in Tiruppur. Every creation is a testament to our passion for perfection.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-16">
              <div>
                <h5 className="text-[10px] font-black tracking-widest uppercase text-white mb-8">Explore</h5>
                <ul className="space-y-4 text-sm text-gray-500">
                  <li onClick={() => scrollToSection('collection')} className="hover:text-yellow-500 cursor-pointer transition-colors">Collection</li>
                  <li onClick={() => scrollToSection('experience')} className="hover:text-yellow-500 cursor-pointer transition-colors">Our Story</li>
                  <li onClick={() => scrollToSection('contact')} className="hover:text-yellow-500 cursor-pointer transition-colors">Gifting</li>
                </ul>
              </div>
              <div>
                <h5 className="text-[10px] font-black tracking-widest uppercase text-white mb-8">Social</h5>
                <div className="flex gap-6">
                  <Instagram className="text-gray-500 hover:text-yellow-500 cursor-pointer transition-colors w-5 h-5" />
                  <Facebook className="text-gray-500 hover:text-yellow-500 cursor-pointer transition-colors w-5 h-5" />
                  <Twitter className="text-gray-500 hover:text-yellow-500 cursor-pointer transition-colors w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] font-bold tracking-widest text-gray-600 uppercase">
              © 2024 L'Elite Desserts Tiruppur. Crafted for the Extraordinary.
            </p>
            <div className="flex gap-8 text-[10px] font-bold tracking-widest text-gray-600 uppercase">
              <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
              <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
