/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Leaf, 
  FlaskConical, 
  RefreshCw, 
  Award, 
  ArrowRight, 
  Menu, 
  X, 
  Beaker, 
  ShieldCheck, 
  Zap, 
  Droplets,
  ChevronRight,
  Globe
} from 'lucide-react';

// --- Types ---
interface Ingredient {
  id: string;
  source: string;
  extract: string;
  benefit: string;
  icon: React.ReactNode;
  color: string;
}

const INGREDIENTS: Ingredient[] = [
  {
    id: 'coffee',
    source: 'Pellicole di Caffè',
    extract: 'Polifenoli & Caffeina',
    benefit: 'Azione antiossidante e drenante per il contorno occhi.',
    icon: <Droplets className="w-6 h-6" />,
    color: '#4a3728'
  },
  {
    id: 'beer',
    source: 'Trebbie di Birra',
    extract: 'Peptidi Bioattivi',
    benefit: 'Rigenerazione cutanea e sintesi del collagene.',
    icon: <Zap className="w-6 h-6" />,
    color: '#d4a373'
  },
  {
    id: 'sunflower',
    source: 'Panello di Girasole',
    extract: 'Lignina & Microcellulosa',
    benefit: 'Protezione solare naturale e texture effetto seta.',
    icon: <ShieldCheck className="w-6 h-6" />,
    color: '#e9c46a'
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-biophi-green rounded-full flex items-center justify-center text-white font-bold text-xl">φ</div>
          <span className="text-2xl font-bold tracking-tight text-biophi-dark uppercase">biophi <span className="text-biophi-leaf lowercase text-sm font-medium">srl</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-wider">
          <a href="#vision" className="hover:text-biophi-leaf transition-colors">Vision</a>
          <a href="#innovation" className="hover:text-biophi-leaf transition-colors">Innovazione</a>
          <a href="#research" className="hover:text-biophi-leaf transition-colors">Ricerca</a>
          <button className="bg-biophi-dark text-white px-6 py-2 rounded-full hover:bg-biophi-green transition-all shadow-lg hover:shadow-biophi-green/20">
            Contattaci
          </button>
        </div>

        <button className="md:hidden text-biophi-dark" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-biophi-dark/10 p-6 flex flex-col gap-4 md:hidden shadow-2xl"
          >
            <a href="#vision" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Vision</a>
            <a href="#innovation" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Innovazione</a>
            <a href="#research" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Ricerca</a>
            <button className="bg-biophi-dark text-white px-6 py-3 rounded-full mt-2">Contattaci</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-biophi-leaf/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-biophi-green/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-biophi-green/20 rounded-full text-xs font-semibold text-biophi-green uppercase tracking-widest mb-6">
            <span className="w-2 h-2 bg-biophi-green rounded-full animate-pulse" />
            Startup Innovativa
          </div>
          <h1 className="text-5xl lg:text-7xl font-display font-medium leading-tight mb-6">
            L'Essenza della <br />
            <span className="text-gradient italic">Natura Circolare</span>
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
            Trasformiamo gli scarti dell'industria agroalimentare in molecole ad alto valore aggiunto. Bioingredienti vegetali d'eccellenza per la cosmesi del futuro.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="group flex items-center gap-2 bg-biophi-dark text-white px-8 py-4 rounded-full font-semibold transition-all hover:pr-6 hover:shadow-xl hover:shadow-biophi-dark/20 uppercase tracking-wide text-sm">
              Scopri i Bioprocessi
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative aspect-square flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-biophi-leaf/40 to-transparent rounded-full opacity-20 animate-spin-slow" />
          <div className="relative z-10 w-full max-w-md h-full max-h-md flex items-center justify-center">
            <div className="absolute w-full h-full border border-biophi-dark/5 rounded-full animate-pulse" />
            <div className="absolute w-[80%] h-[80%] border border-biophi-dark/10 rounded-full animate-ping-slow" />
            
            {/* Visual representation of bio-chemistry + nature */}
            <div className="relative w-64 h-64 bg-white rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center border border-white p-8">
               <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-[20px] border-biophi-leaf/5 rounded-full"
               />
               <Leaf className="w-24 h-24 text-biophi-green" />
               <Beaker className="absolute bottom-6 right-6 w-8 h-8 text-biophi-dark opacity-40" />
            </div>
          </div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-[10px] uppercase tracking-widest font-bold">Scroll to explore</span>
        <div className="w-px h-12 bg-biophi-dark/20" />
      </div>
    </section>
  );
};

const InteractiveSection = () => {
  const [selected, setSelected] = useState<Ingredient>(INGREDIENTS[0]);

  return (
    <section id="innovation" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display mb-6">Dallo Scarto alla Bellezza</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Il nostro processo non crea solo estratti: crea valore. Selezioniamo le migliori biomasse per estrarne il segreto della loro resilienza.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Menu */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {INGREDIENTS.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelected(item)}
                className={`flex items-center justify-between p-6 rounded-2xl transition-all text-left border ${
                  selected.id === item.id 
                    ? 'border-biophi-green bg-biophi-earth shadow-inner' 
                    : 'border-slate-100 bg-white hover:border-biophi-leaf/50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center`} style={{ backgroundColor: `${item.color}15`, color: item.color }}>
                    {item.id === 'coffee' && <div className="w-6 h-6 bg-amber-900 rounded-full opacity-20" />}
                    {item.id === 'beer' && <div className="w-6 h-6 bg-yellow-500 rounded-full opacity-20" />}
                    {item.id === 'sunflower' && <div className="w-6 h-6 bg-orange-400 rounded-full opacity-20" />}
                  </div>
                  <span className={`font-bold transition-colors ${selected.id === item.id ? 'text-biophi-dark' : 'text-slate-400'}`}>
                    {item.source}
                  </span>
                </div>
                <ChevronRight className={`w-5 h-5 transition-transform ${selected.id === item.id ? 'translate-x-0 opacity-100 text-biophi-green' : '-translate-x-2 opacity-0'}`} />
              </button>
            ))}
          </div>

          {/* Transformation Display */}
          <div className="lg:col-span-8 bg-biophi-earth rounded-[40px] p-8 md:p-12 relative overflow-hidden min-h-[500px] flex items-center border border-biophi-dark/5">
            <div className="absolute top-0 right-0 p-8">
               <motion.div 
                 key={selected.id}
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                 className="text-[12rem] font-display font-bold text-biophi-dark/5 select-none leading-none"
               >
                 {selected.id.charAt(0).toUpperCase()}
               </motion.div>
            </div>

            <div className="relative z-10 w-full grid md:grid-cols-2 gap-12 items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="flex items-center gap-3 mb-6 text-biophi-green font-bold uppercase tracking-widest text-xs">
                    <FlaskConical className="w-4 h-4" />
                    Molecola Estratta
                  </div>
                  <h3 className="text-4xl font-display font-medium mb-4 text-biophi-dark">{selected.extract}</h3>
                  <p className="text-slate-600 mb-8 text-lg leading-relaxed">{selected.benefit}</p>
                  
                  <div className="p-4 bg-white rounded-2xl shadow-sm border border-biophi-dark/5 inline-flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
                      <RefreshCw className="w-5 h-5 text-biophi-green" />
                    </div>
                    <span className="text-sm font-semibold">Processo Upcycled 100% Sostenibile</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex justify-center">
                <AnimatePresence mode="wait">
                   <motion.div
                     key={selected.id}
                     initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                     animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                     exit={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                     transition={{ duration: 0.6, type: "spring" }}
                     className="w-64 h-80 bg-white rounded-2xl shadow-2xl flex flex-col p-6 items-center justify-center gap-6 border-b-8"
                     style={{ borderBottomColor: selected.color }}
                   >
                      <div className="w-32 h-32 rounded-full border-4 border-biophi-earth flex items-center justify-center p-4">
                        {selected.icon}
                      </div>
                      <div className="text-center">
                        <span className="block text-xs font-bold text-slate-400 uppercase tracking-tighter mb-1">Target Application</span>
                        <span className="text-xl font-display font-bold text-biophi-dark leading-none">Skincare & <br/>Cosmetics</span>
                      </div>
                      <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: "85%" }}
                          className="h-full bg-biophi-green"
                        />
                      </div>
                   </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const VisionSection = () => {
  return (
    <section id="vision" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
             <div className="grid grid-cols-2 gap-4">
               <div className="space-y-4 pt-12">
                  <div className="h-64 bg-biophi-green/20 rounded-3xl flex items-center justify-center">
                    <RefreshCw className="w-12 h-12 text-biophi-green opacity-40" />
                  </div>
                  <div className="h-48 bg-biophi-dark text-white rounded-3xl p-8 flex flex-col justify-end">
                    <span className="text-4xl font-display font-bold">7+</span>
                    <span className="text-xs uppercase tracking-widest opacity-60">Idee per cambiare l'Italia</span>
                  </div>
               </div>
               <div className="space-y-4">
                  <div className="h-48 bg-biophi-leaf rounded-3xl p-8 flex flex-col justify-end text-white">
                    <Globe className="w-8 h-8 mb-4" />
                    <span className="font-bold">Zero-Waste <br/>Supply Chain</span>
                  </div>
                  <div className="h-64 bg-white border border-biophi-dark/5 rounded-3xl flex items-center justify-center p-8 text-center">
                    <p className="italic text-biophi-dark/60 font-medium">"Validiamo il futuro dell'estrazione green prima di produrre valore."</p>
                  </div>
               </div>
             </div>
          </div>
          
          <div className="flex-1">
            <h2 className="text-4xl md:text-6xl font-display leading-tight mb-8">
              Una Visione <br/>
              <span className="text-biophi-leaf italic">Senza Compromessi</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              In BioPhi non acquistiamo materia prima: la riceviamo come risorsa preziosa da chi la considera un costo. Il nostro modello trasforma la passività in pura bio-eccellenza.
            </p>
            
            <ul className="space-y-6">
              {[
                { title: 'Risorse a Costo Zero', desc: 'Approvvigionamento circolare che abbatte i costi di smaltimento industriale.', icon: <RefreshCw className="text-biophi-green" /> },
                { title: 'Sostenibilità Misurabile', desc: 'Processi a basso consumo energetico con impatto ambientale certificabile.', icon: <Leaf className="text-biophi-green" /> },
                { title: 'Validazione Scientifica', desc: 'In collaborazione con il Politecnico di Milano per garantire standard B2B eccelsi.', icon: <Beaker className="text-biophi-green" /> }
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-biophi-dark">{item.title}</h4>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const AwardsSection = () => {
  return (
    <section className="py-20 bg-biophi-dark text-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/10 rounded-full backdrop-blur-md">
            <Award className="w-5 h-5 text-biophi-leaf" />
            <span className="text-xs font-bold uppercase tracking-widest text-biophi-leaf">Eccellenza Riconosciuta</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display mb-6 italic">Selezionati da L'Espresso</h2>
          <p className="text-white/70 text-lg leading-relaxed">
            Vincitori della challenge "7 idee per cambiare l'Italia" - 2025. Un riconoscimento alla nostra capacità di innovare in un mercato in espansione globale per gli ingredienti sostenibili e tracciabili.
          </p>
        </div>
        <div className="flex gap-8 items-center bg-white/5 p-12 rounded-[40px] border border-white/10">
           <div className="text-center">
             <img src="https://it.wikipedia.org/static/images/icons/wikipedia.png" className="w-16 h-16 grayscale invert opacity-50 mb-4 inline-block" alt="Politecnico Logo Placeholder" />
             <span className="block text-[10px] uppercase tracking-tighter opacity-40">Scientific Partner</span>
             <span className="font-bold text-sm">Politecnico di Milano</span>
           </div>
           <div className="w-px h-16 bg-white/10" />
           <div className="text-center">
             <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4">
                <FlaskConical className="w-8 h-8 text-biophi-leaf" />
             </div>
             <span className="block text-[10px] uppercase tracking-tighter opacity-40">Validation</span>
             <span className="font-bold text-sm">Lab Verified</span>
           </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-biophi-green rounded-full flex items-center justify-center text-white font-bold text-xl">φ</div>
            <span className="text-2xl font-bold tracking-tight text-biophi-dark uppercase">biophi <span className="text-biophi-leaf lowercase text-sm font-medium">srl</span></span>
          </div>
          <p className="text-slate-500 max-w-sm mb-8 leading-relaxed">
            Startup innovativa specializzata in biotecnologie per il recupero di biomasse agroalimentari.
          </p>
          <div className="flex gap-4">
            {/* Social icons placeholders */}
            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center hover:bg-biophi-green hover:text-white transition-all cursor-pointer">
              <Globe className="w-5 h-5" />
            </div>
            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center hover:bg-biophi-green hover:text-white transition-all cursor-pointer">
              <FlaskConical className="w-5 h-5" />
            </div>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-biophi-dark mb-6 uppercase text-sm tracking-widest">Sedi</h4>
          <address className="text-slate-500 not-italic text-sm leading-relaxed">
            Via Garibaldi, 253<br />
            Desio (MB) 20832<br />
            P.IVA 14661600966
          </address>
        </div>

        <div>
          <h4 className="font-bold text-biophi-dark mb-6 uppercase text-sm tracking-widest">Contatti</h4>
          <a href="mailto:hello@biophi.it" className="text-slate-500 text-sm hover:text-biophi-green block mb-2 transition-colors">hello@biophi.it</a>
          <a href="https://www.biophi.it" className="text-slate-500 text-sm hover:text-biophi-green block transition-colors">www.biophi.it</a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest font-bold text-slate-400">
        <p>© 2026 biophi srl. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-biophi-dark transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-biophi-dark transition-colors">Cookie Policy</a>
          <a href="#" className="hover:text-biophi-dark transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="selection:bg-biophi-leaf/30 selection:text-biophi-dark">
      <Navbar />
      <main>
        <Hero />
        <InteractiveSection />
        <VisionSection />
        <AwardsSection />
        
        {/* Call to Action Banner */}
        <section className="py-24 bg-biophi-earth">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-display mb-8">
              Siete pronti a formulare il <br/>
              <span className="italic text-biophi-green">futuro della bellezza?</span>
            </h2>
            <p className="text-lg text-slate-600 mb-10">
              Unisciti alla nostra rete di partner per integrare i bioingredienti BioPhi nelle tue linee prodotto. Una scelta di innovazione, etica e performance.
            </p>
            <div className="inline-flex p-1 bg-white rounded-full shadow-lg border border-biophi-dark/5">
              <input 
                type="email" 
                placeholder="La tua email aziendale" 
                className="px-8 py-3 bg-transparent outline-none text-sm w-48 md:w-64"
              />
              <button className="bg-biophi-dark text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all hover:bg-biophi-green">
                Richiedi Campione
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

