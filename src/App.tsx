/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Flame,
  Utensils,
  ChefHat,
  Star,
  Clock,
  MapPin,
  Phone,
  Instagram,
  Facebook,
  ChevronRight,
  Quote,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Camera
} from 'lucide-react';

// --- Constants & Types ---

const MEAT_CUTS = [
  { name: 'Fiorentina', desc: 'Il classico intramontabile, frollatura minima 40 giorni.', price: '€€€', icon: '🥩', slug: 'fiorentina' },
  { name: 'Tomahawk', desc: "L'ascia del guerriero, per chi non teme le sfide.", price: '€€€', icon: '🍖', slug: 'tomahawk' },
  { name: 'Bombette Pugliesi', desc: 'Involtini di capocollo ripieni di formaggio e pepe.', price: '€', icon: '💣', slug: 'bombette-pugliesi' },
  { name: 'Tagliata di Manzo', desc: 'Servita con rucola, grana e aceto balsamico.', price: '€€', icon: '🍽️', slug: 'tagliata' },
  { name: 'Gourmet Burger', desc: '200g di pura scottona, pane artigianale e salse segrete.', price: '€', icon: '🍔', slug: 'burger' },
  { name: 'Salsiccia Artigianale', desc: 'Punta di coltello, finocchietto e un pizzico di peperoncino.', price: '€', icon: '🌭', slug: 'salsiccia' },
];

const REVIEWS = [
  { name: 'Marco R.', text: 'La miglior carne mai mangiata. Il bancone è uno spettacolo per gli occhi!', rating: 5 },
  { name: 'Giulia B.', text: 'Atmosfera vibrante e personale super preparato. La Fiorentina era burro.', rating: 5 },
  { name: 'Alessandro V.', text: 'Qualità pazzesca e conto onestissimo. Tornerò sicuramente per le bombette!', rating: 5 },
];

// --- Components ---

const Badge = ({ text, color = 'bg-red-500' }: { text: string; color?: string }) => (
  <div className={`${color} text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg transform -rotate-3`}>
    {text}
  </div>
);

const SectionTitle = ({ children, subtitle, light = false }: { children: React.ReactNode; subtitle?: string; light?: boolean }) => (
  <div className="mb-12 text-center">
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter mb-4 ${light ? 'text-white' : ''}`}
    >
      {children}
    </motion.h2>
    {subtitle && (
      <p className={`text-xl font-medium ${light ? 'text-white/70' : 'text-gray-500'}`}>{subtitle}</p>
    )}
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans overflow-x-hidden scroll-smooth">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md py-3 shadow-md' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className={`text-2xl font-display font-black tracking-tighter flex items-center gap-2 transition-colors ${scrolled ? 'text-black' : 'text-white'}`}>
            <Flame className="text-red-500 fill-red-500" size={28} />
            MACELLO
          </div>

          <div className="hidden md:flex gap-8 font-bold uppercase text-sm tracking-widest items-center">
            {['#concept', '#menu', '#reviews'].map((href, i) => (
              <a
                key={i}
                href={href}
                className={`transition-colors hover:text-red-500 ${scrolled ? 'text-black' : 'text-white'}`}
              >
                {['Concept', 'Carne', 'Recensioni'][i]}
              </a>
            ))}
            <Link
              to="/menu"
              className={`transition-colors hover:text-red-500 ${scrolled ? 'text-black' : 'text-white'}`}
            >
              Menù
            </Link>
            <Link
              to="/contatti"
              className={`transition-colors hover:text-red-500 ${scrolled ? 'text-black' : 'text-white'}`}
            >
              Contatti
            </Link>
            <Link to="/prenota" className="bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition-all shadow-lg shadow-red-600/30">
              Prenota
            </Link>
          </div>

          <button
            className={`md:hidden transition-colors ${scrolled ? 'text-black' : 'text-white'}`}
            onClick={() => setIsMenuOpen(true)}
            aria-label="Apri menu"
          >
            <Menu size={32} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 bg-red-600 z-[60] flex flex-col items-center justify-center text-white"
          >
            <button className="absolute top-8 right-8" onClick={() => setIsMenuOpen(false)} aria-label="Chiudi menu">
              <X size={40} />
            </button>
            <div className="flex flex-col gap-10 text-4xl font-display font-bold uppercase text-center">
              {['#concept', '#menu', '#reviews'].map((href, i) => (
                <a
                  key={i}
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:text-yellow-300 transition-colors"
                >
                  {['Concept', 'Carne', 'Recensioni'][i]}
                </a>
              ))}
              <Link
                to="/menu"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-yellow-300 transition-colors"
              >
                Menù
              </Link>
              <Link
                to="/contatti"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-yellow-300 transition-colors"
              >
                Contatti
              </Link>
              <Link
                to="/prenota"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-yellow-300 transition-colors"
              >
                Prenota
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── HERO SECTION ── */}
      <section className="relative min-h-screen flex items-center bg-black overflow-hidden">
        {/* Full-bleed background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1800"
            alt="Premium steak on grill"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-20 grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="flex gap-3 mb-8">
              <Badge text="100% Italiano" color="bg-white/20 backdrop-blur-sm border border-white/30" />
              <Badge text="Brace Viva" color="bg-red-600" />
            </div>

            <h1 className="text-7xl sm:text-8xl lg:text-9xl font-display font-black leading-[0.85] tracking-tighter mb-6 text-white">
              MA<span className="text-red-500">CE</span>LLO
            </h1>

            <p className="text-xl md:text-2xl font-medium text-white/80 mb-10 leading-relaxed max-w-lg">
              La carne che hai sempre sognato, scelta al bancone e grigliata a regola d'arte.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Link
                to="/prenota"
                className="bg-red-600 text-white px-9 py-4 rounded-2xl font-bold text-lg hover:bg-red-700 hover:scale-105 transition-all shadow-xl shadow-red-600/40 flex items-center gap-3"
              >
                Prenota un Tavolo <ArrowRight size={20} />
              </Link>
              <a
                href="#menu"
                className="border-2 border-white/60 text-white px-9 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-black transition-all"
              >
                Vedi il Bancone
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-5">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/100/100`}
                    alt="Cliente"
                    className="w-11 h-11 rounded-full border-2 border-white shadow-md"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div>
                <div className="flex text-yellow-400 mb-0.5">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={15} fill="currentColor" />)}
                </div>
                <p className="text-sm font-semibold text-white/60 uppercase tracking-wider">Oltre 2.000 recensioni 5 stelle</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Stat cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="hidden lg:flex flex-col items-end gap-6"
          >
            {/* Aging card */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="bg-white rounded-3xl p-6 shadow-2xl border-2 border-red-500 flex items-center gap-5"
            >
              <div className="bg-red-600 rounded-2xl w-14 h-14 flex items-center justify-center shrink-0">
                <span className="text-white font-black text-xl leading-none">40</span>
              </div>
              <div>
                <div className="text-3xl font-black text-red-600 leading-none">40gg</div>
                <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mt-1">Frollatura minima</div>
              </div>
            </motion.div>

            {/* Brace card */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="bg-orange-500 text-white rounded-3xl p-6 shadow-2xl flex items-center gap-5"
            >
              <Flame size={36} className="fill-white shrink-0" />
              <div>
                <div className="text-2xl font-black leading-none">Brace Viva</div>
                <div className="text-xs font-bold uppercase tracking-widest opacity-70 mt-1">Ogni giorno</div>
              </div>
            </motion.div>

            {/* Qualità card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="bg-yellow-400 rounded-3xl p-6 shadow-2xl border-2 border-black flex items-center gap-4"
            >
              <CheckCircle2 size={32} className="text-black shrink-0" />
              <div>
                <div className="text-xl font-black text-black leading-none">Qualità</div>
                <div className="text-xs font-black uppercase tracking-widest text-black/60 mt-1">Garantita</div>
              </div>
            </motion.div>

            {/* Taglio del giorno */}
            <div className="bg-black/60 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-red-400 mb-1">Taglio del Giorno</p>
              <h3 className="text-2xl font-display font-bold">Tomahawk Dry-Aged</h3>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 z-10"
        >
          <div className="w-px h-12 bg-white/30" />
          <span className="text-xs uppercase tracking-widest font-bold">Scorri</span>
        </motion.div>
      </section>

      {/* ── CONCEPT SECTION ── */}
      <section id="concept" className="py-28 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1551028150-64b9f398f678?auto=format&fit=crop&q=80&w=500"
                  className="rounded-3xl shadow-xl mt-12 w-full h-64 object-cover"
                  alt="Macellaio"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="/carne 2.jpeg"
                  className="rounded-3xl shadow-xl w-full h-64 object-cover object-left"
                  alt="Carne 2"
                />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-600 text-white p-6 rounded-full shadow-2xl border-8 border-white z-10">
                <ChefHat size={44} />
              </div>
            </div>

            <div>
              <Badge text="Il Nostro Concept" color="bg-orange-500" />
              <h2 className="text-5xl lg:text-6xl font-display font-bold mt-6 mb-8 tracking-tighter leading-tight">
                NON È SOLO CENA, <br />
                <span className="text-red-600">È UN RITUALE.</span>
              </h2>
              <p className="text-xl text-gray-500 mb-10 leading-relaxed">
                Dimentica il solito menu. Al Macello, l'esperienza inizia al bancone. Parla con i nostri mastri macellai, osserva le venature del grasso, scegli il peso esatto e guarda la tua carne incontrare la brace viva.
              </p>

              <div className="space-y-5">
                {[
                  { title: 'Scelta Diretta', desc: 'Tu scegli il taglio, noi lo pesiamo davanti a te.' },
                  { title: 'Cottura su Misura', desc: 'Dalla brace al piatto, esattamente come la vuoi.' },
                  { title: 'Passione Italiana', desc: 'Solo allevamenti selezionati e frollature lente.' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4 items-start"
                  >
                    <div className="bg-red-100 p-2 rounded-xl text-red-600 shrink-0">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold">{item.title}</h4>
                      <p className="text-gray-500">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-28 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle light subtitle="Tre semplici passi per la felicità">COME FUNZIONA</SectionTitle>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Scegli al Bancone', desc: 'Lasciati guidare dai nostri macellai tra tagli pregiati e specialità locali.', icon: <Utensils size={28} /> },
              { step: '02', title: 'Pesa e Personalizza', desc: 'Decidiamo insieme lo spessore e il peso. Trasparenza totale, qualità reale.', icon: <Clock size={28} /> },
              { step: '03', title: 'Gusta la Brace', desc: 'Rilassati con un calice di rosso mentre la tua scelta sfrigola sul fuoco.', icon: <Flame size={28} /> },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -8 }}
                className="bg-zinc-900 p-10 rounded-[2rem] border border-white/10 relative overflow-hidden group cursor-default"
              >
                <div className="text-8xl font-display font-black text-white/5 absolute -top-4 -right-4 group-hover:text-red-600/20 transition-colors select-none">
                  {item.step}
                </div>
                <div className="bg-red-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-red-600/30 text-white">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MEAT SELECTION ── */}
      <section id="menu" className="py-28 bg-[#FDFCF8]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle subtitle="Dai tagli nobili alle specialità della casa">LA NOSTRA SELEZIONE</SectionTitle>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MEAT_CUTS.map((cut, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex flex-col justify-between group transition-shadow hover:shadow-xl"
              >
                <div>
                  <div className="text-5xl mb-5 group-hover:scale-125 transition-transform duration-300 inline-block">{cut.icon}</div>
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-2xl font-bold">{cut.name}</h3>
                    <span className="text-red-600 font-black tracking-widest text-lg">{cut.price}</span>
                  </div>
                  <p className="text-gray-500 mb-8 leading-relaxed">{cut.desc}</p>
                </div>
                <Link
                  to={`/carne/${cut.slug}`}
                  className="w-full py-3.5 rounded-xl font-bold border-2 border-black group-hover:bg-black group-hover:text-white transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wide"
                >
                  Dettagli <ChevronRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-orange-500 rounded-[3rem] p-10 md:p-14 text-white flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="max-w-xl text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-display font-bold mb-4 tracking-tight">NON SOLO MANZO!</h3>
              <p className="text-lg opacity-90">
                Dalle bombette pugliesi alle salsicce artigianali, dal pollo marinato all'agnello. Abbiamo qualcosa per ogni palato e ogni tasca.
              </p>
            </div>
            <Link to="/menu" className="bg-white text-orange-600 px-10 py-5 rounded-2xl font-bold text-xl shadow-xl hover:scale-105 hover:shadow-2xl transition-all shrink-0">
              Scopri Tutto
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section id="reviews" className="py-28 bg-red-600 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none select-none overflow-hidden">
          <div className="text-[22rem] font-black font-display text-white absolute -top-24 -left-10">"</div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SectionTitle light subtitle="Cosa dicono i nostri carnivori preferiti">PAROLA DI CLIENTE</SectionTitle>

          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="bg-white/10 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/20 hover:bg-white/15 transition-colors"
              >
                <div className="flex text-yellow-400 mb-5">
                  {[...Array(review.rating)].map((_, j) => <Star key={j} size={20} fill="currentColor" />)}
                </div>
                <Quote className="text-white/25 mb-4" size={36} />
                <p className="text-lg font-medium mb-8 leading-relaxed italic opacity-95">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg">
                    {review.name[0]}
                  </div>
                  <span className="font-bold uppercase tracking-widest text-sm">{review.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-5xl md:text-6xl font-display font-bold uppercase tracking-tighter">
                GALLERIA
              </h2>
              <p className="text-gray-500 font-medium mt-2">Ogni piatto, una storia.</p>
            </div>
            <Camera size={48} className="text-red-100 hidden md:block" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-4">
              <img src="/Fiorentina 5.jpg" className="w-full h-56 object-cover rounded-2xl hover:scale-[1.02] transition-transform duration-500" alt="Fiorentina" />
              <img src="/salsiccia 1.jpg" className="w-full h-80 object-cover rounded-2xl hover:scale-[1.02] transition-transform duration-500" alt="Salsiccia" />
            </div>
            <div className="space-y-4 pt-10">
              <img src="/tomahawk 1.jpg" className="w-full h-80 object-cover rounded-2xl hover:scale-[1.02] transition-transform duration-500" alt="Tomahawk" />
              <img src="/hamburger 3.avif" className="w-full h-56 object-cover rounded-2xl hover:scale-[1.02] transition-transform duration-500" alt="Burger" />
            </div>
            <div className="space-y-4">
              <img src="/bombette 4.webp" className="w-full h-56 object-cover rounded-2xl hover:scale-[1.02] transition-transform duration-500" alt="Bombette" />
              <img src="/tomahawk 4.jpg" className="w-full h-80 object-cover object-left rounded-2xl hover:scale-[1.02] transition-transform duration-500" alt="Tomahawk" />
            </div>
            <div className="space-y-4 pt-10">
              <img src="/Tomahawk 2.jpg" className="w-full h-80 object-cover rounded-2xl hover:scale-[1.02] transition-transform duration-500" alt="Tomahawk" />
              <img src="/carne.jpg" className="w-full h-56 object-cover rounded-2xl hover:scale-[1.02] transition-transform duration-500" alt="Carne" />
            </div>
          </div>
        </div>
      </section>

      {/* ── BOOKING CTA ── */}
      <section id="booking" className="py-28 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="/bancone.jpg"
            className="w-full h-full object-cover brightness-75"
            alt="Background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-display font-black mb-8 tracking-tighter leading-none"
          >
            TI ASPETTIAMO <br />
            <span className="text-red-500">AL BANCONE.</span>
          </motion.h2>
          <p className="text-xl mb-12 text-gray-300 max-w-xl mx-auto">
            Prenota ora per assicurarti il taglio migliore della giornata.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Link
              to="/prenota"
              className="bg-red-600 text-white px-12 py-5 rounded-2xl font-bold text-xl hover:bg-red-700 hover:scale-105 transition-all shadow-2xl shadow-red-600/30"
            >
              Prenota Online
            </Link>
            <Link
              to="/contatti"
              className="bg-white text-black px-12 py-5 rounded-2xl font-bold text-xl hover:bg-red-600 hover:text-white transition-all shadow-2xl"
            >
              Chiamaci Ora
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#111111] text-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="text-3xl font-display font-black tracking-tighter flex items-center gap-2 mb-6">
              <Flame className="text-red-500 fill-red-500" size={36} />
              MACELLO
            </div>
            <p className="text-lg text-gray-400 max-w-md mb-8 leading-relaxed">
              La vera carnezzeria italiana. Qualità, brace e passione. Scegli la tua carne, vivi l'esperienza.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-600 transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-600 transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold mb-6 uppercase tracking-widest text-gray-300">Contatti</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-3"><MapPin size={18} className="text-red-500 shrink-0" /> Via della Brace 42, Roma</li>
              <li className="flex items-center gap-3"><Phone size={18} className="text-red-500 shrink-0" /> +39 06 123 4567</li>
              <li className="flex items-center gap-3"><Clock size={18} className="text-red-500 shrink-0" /> Mar–Dom: 19:00–00:00</li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-bold mb-6 uppercase tracking-widest text-gray-300">Link Rapidi</h4>
            <ul className="space-y-4 text-gray-400 font-semibold">
              <li><a href="#concept" className="hover:text-red-500 transition-colors">Il Concept</a></li>
              <li><a href="#menu" className="hover:text-red-500 transition-colors">La Carne</a></li>
              <li><Link to="/menu" className="hover:text-red-500 transition-colors">Menù Completo</Link></li>
              <li><a href="#reviews" className="hover:text-red-500 transition-colors">Recensioni</a></li>
              <li><Link to="/contatti" className="hover:text-red-500 transition-colors">Contatti</Link></li>
              <li><Link to="/prenota" className="hover:text-red-500 transition-colors">Prenota</Link></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center text-gray-600 text-sm">
          <p>© 2026 MACELLO Carnezzeria Italiana. Tutti i diritti riservati. Carne di qualità, persone vere.</p>
        </div>
      </footer>
    </div>
  );
}
