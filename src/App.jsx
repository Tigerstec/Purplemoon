import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, ChevronRight, ArrowRight, Leaf, Droplet, Flame } from 'lucide-react';

const ORDER_LINK = "https://pedido.anota.ai/";

function App() {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#03000a] text-zinc-100 overflow-hidden relative selection:bg-primary selection:text-white font-sans">
      
      {/* Background Animated Blobs */}
      <div className="absolute top-0 -left-4 w-96 h-96 bg-primary opacity-20 rounded-full mix-blend-screen filter blur-[100px] animate-blob z-0"></div>
      <div className="absolute top-0 -right-4 w-96 h-96 bg-accent opacity-20 rounded-full mix-blend-screen filter blur-[100px] animate-blob z-0" style={{ animationDelay: '2s' }}></div>
      <div className="absolute -bottom-8 left-20 w-96 h-96 bg-primary-dark opacity-30 rounded-full mix-blend-screen filter blur-[100px] animate-blob z-0" style={{ animationDelay: '4s' }}></div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 cursor-pointer"
          >
            {/* Logo */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-white flex items-center justify-center border-2 border-primary/30 p-1 shadow-lg shadow-primary/20">
              <img src="/logo.jpg" alt="Purple Moon Açaí Logo" className="w-full h-full object-contain rounded-full scale-110" />
            </div>
            <div className="flex flex-col ml-1">
              <span className="font-bold text-2xl sm:text-3xl tracking-tight text-white leading-none">Purple Moon</span>
              <span className="text-sm text-primary font-bold tracking-wider uppercase mt-1">Açaí</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <a 
              href={ORDER_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center px-8 py-3 text-sm font-bold text-white transition-all duration-300 bg-primary/20 border border-primary/30 rounded-full hover:bg-primary/30 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] backdrop-blur-md"
            >
              Cardápio
            </a>
          </motion.div>
        </div>
      </nav>

      <main className="relative z-10 pt-32 pb-20">
        <section className="max-w-7xl mx-auto px-6 min-h-[85vh] flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* Text Content */}
          <motion.div 
            className="flex-1 w-full lg:w-1/2 pt-10 lg:pt-0"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-8">
              <Flame className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-primary-light uppercase tracking-wider">O #1 da Região</span>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              O sabor lunar do <br /> 
              <span className="text-gradient">Purple Moon</span> <br /> 
              Açaí.
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg lg:text-xl text-zinc-400 mb-10 max-w-lg font-light leading-relaxed">
              Ingredientes selecionados, cremosidade inigualável e um sabor que conquistou Ferraz de Vasconcelos.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <a 
                href={ORDER_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center h-16 px-10 text-lg font-bold text-white transition-all transform rounded-full bg-gradient-to-r from-primary to-accent hover:scale-[1.02] shadow-[0_0_40px_rgba(139,92,246,0.4)] hover:shadow-[0_0_60px_rgba(244,63,94,0.5)] overflow-hidden"
              >
                <div className="absolute inset-0 w-full h-full bg-white/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="flex items-center gap-3">
                  Pedir Agora
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
              
              <div className="flex items-center gap-3 text-sm text-zinc-400">
                <div className="flex -space-x-3">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className={`w-10 h-10 rounded-full border-2 border-[#03000a] bg-zinc-800 flex items-center justify-center overflow-hidden z-[${4-i}]`}>
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Customer" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div className="flex flex-col">
                  <div className="flex text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <span className="font-semibold text-white mt-0.5">500+ clientes</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Showcase - Abstract Premium Layout */}
          <motion.div 
            className="flex-1 w-full lg:w-1/2 flex items-center justify-center pt-10 lg:pt-0"
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          >
             {/* Wrapper to hold both card and floating pop-up without clipping */}
             <div className="relative w-full max-w-[420px] aspect-[4/5]">
                {/* The Product Card */}
                <div className="absolute inset-0 rounded-[40px] glass-card overflow-hidden group">
                  
                  {/* Premium overlay gradients */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent mix-blend-overlay z-10 transition-opacity duration-500 group-hover:opacity-100"></div>
                  
                  {/* Decorative element inside card */}
                  <div className="absolute top-6 right-6 z-20 glass w-16 h-16 border border-white/10 rounded-full flex items-center justify-center shadow-2xl backdrop-blur-md">
                     <Droplet className="w-6 h-6 text-white" />
                  </div>

                  {/* Image Placeholder Replaced with AI Image */}
                  <div className="w-full h-full relative z-0 bg-zinc-900">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#03000a] via-[#03000a]/60 to-transparent z-10"></div>
                    <img 
                      src="/acai_card.png" 
                      alt="Açaí Premium" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                    />
                  </div>

                  {/* Bottom Text in Card */}
                  <div className="absolute bottom-0 left-0 w-full p-8 z-20">
                    <h3 className="text-2xl font-bold text-white mb-2 shadow-black/50 drop-shadow-md tracking-tight">Tradicional + Nutella</h3>
                    <p className="text-zinc-300 text-sm mb-2 leading-relaxed line-clamp-2 shadow-black/50 drop-shadow-md">A combinação perfeita entre o açaí puríssimo e a cremosidade que derrete na boca.</p>
                  </div>
                </div>


             </div>
          </motion.div>

        </section>
      </main>

      {/* Process / Why us */}
      <section className="relative z-10 py-24 bg-black/40 border-t border-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Por que nosso Açaí?</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Trazemos a exclusividade para o seu delivery. Um sabor que você não acha em qualquer lugar.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Textura Incomparável',
                desc: 'Batido no ponto certo para garantir a cremosidade que você merece.',
                image: '/acai_1.png'
              },
              {
                title: 'Complementos Premium',
                desc: 'Frutas frescas, cremes selecionados e nutella de verdade.',
                image: '/acai_2.png'
              },
              {
                title: 'Entrega Cuidadosa',
                desc: 'Embalagens térmicas para seu açaí chegar na consistência perfeita.',
                image: '/acai_3.png'
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="glass-card flex flex-col rounded-3xl border border-white/5 overflow-hidden text-center group hover:border-primary/40 transition-colors"
               >
                 <div className="w-full h-48 overflow-hidden relative">
                   <div className="absolute inset-0 bg-gradient-to-t from-[#03000a] to-transparent z-10"></div>
                   <img src={feature.image} alt={feature.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                 </div>
                 <div className="p-8 pt-4">
                   <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                   <p className="text-zinc-400 text-sm leading-relaxed">{feature.desc}</p>
                 </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="relative z-10 border-t border-white/10 bg-[#03000a]">
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col items-center justify-center text-center">
          <h2 className="text-4xl font-bold mb-6">Deu Vontade?</h2>
          <p className="text-zinc-400 mb-10">Faça seu pedido agora e receba o melhor açaí no conforto da sua casa.</p>
          <a 
            href={ORDER_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center px-12 py-4 h-16 text-lg font-bold text-white transition-transform transform rounded-full bg-white/10 border border-white/20 hover:bg-white/20 hover:scale-[1.02] overflow-hidden"
          >
            <span className="flex items-center gap-3">
              Ver Cardápio
              <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </span>
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
