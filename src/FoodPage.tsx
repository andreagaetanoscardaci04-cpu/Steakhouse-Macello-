/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link, useParams, Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Flame,
  ArrowLeft,
  Thermometer,
  Scale,
  Clock,
  MapPin,
  Wine,
  UtensilsCrossed,
  ChefHat,
  ArrowRight,
  Star,
} from 'lucide-react';
import { FOODS, type Food } from './data/foods';

// ── Shared sub-components ────────────────────────────────────────────────────

function PageNav({ accent }: { accent: string }) {
  const navigate = useNavigate();
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-500 hover:text-red-600 transition-colors"
        >
          <ArrowLeft size={18} />
          Torna al sito
        </button>
        <Link to="/" className="flex items-center gap-2 font-display font-black text-xl tracking-tighter">
          <Flame className="text-red-500 fill-red-500" size={24} />
          MACELLO
        </Link>
        <Link
          to="/prenota"
          className="text-sm font-bold uppercase tracking-widest text-white px-5 py-2 rounded-full transition-colors"
          style={{ backgroundColor: accent }}
        >
          Prenota
        </Link>
      </div>
    </nav>
  );
}

function StatBadge({ icon, label, value, accent }: { icon: React.ReactNode; label: string; value: string; accent: string }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
      <div className="p-3 rounded-xl shrink-0 text-white" style={{ backgroundColor: accent }}>
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400">{label}</p>
        <p className="font-bold text-gray-900 leading-tight">{value}</p>
      </div>
    </div>
  );
}

function StepsSection({ steps, accent }: { steps: Food['steps']; accent: string }) {
  return (
    <div className="space-y-6">
      {steps.map((step, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          className="flex gap-6"
        >
          <div
            className="text-white font-black text-sm w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 mt-1"
            style={{ backgroundColor: accent }}
          >
            {step.number}
          </div>
          <div className="pb-6 border-b border-gray-100 flex-1 last:border-0">
            <h4 className="text-xl font-bold mb-2">{step.title}</h4>
            <p className="text-gray-500 leading-relaxed">{step.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function DetailsGrid({ details, accent }: { details: Food['details']; accent: string }) {
  return (
    <div className="grid sm:grid-cols-2 gap-3">
      {details.map((d, i) => (
        <div key={i} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: accent }}>
            {d.label}
          </p>
          <p className="font-semibold text-gray-800">{d.value}</p>
        </div>
      ))}
    </div>
  );
}

function PairingsSection({ pairings, accent }: { pairings: Food['pairings']; accent: string }) {
  return (
    <div className="grid sm:grid-cols-2 gap-6">
      <div className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 rounded-xl text-white" style={{ backgroundColor: accent }}>
            <Wine size={20} />
          </div>
          <h4 className="font-black text-lg uppercase tracking-tight">Vino</h4>
        </div>
        <ul className="space-y-2">
          {pairings.wine.map((w, i) => (
            <li key={i} className="flex items-center gap-2 text-gray-600 font-medium">
              <span className="text-red-400">●</span> {w}
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 rounded-xl text-white" style={{ backgroundColor: accent }}>
            <UtensilsCrossed size={20} />
          </div>
          <h4 className="font-black text-lg uppercase tracking-tight">Contorni</h4>
        </div>
        <ul className="space-y-2">
          {pairings.sides.map((s, i) => (
            <li key={i} className="flex items-center gap-2 text-gray-600 font-medium">
              <span style={{ color: accent }}>●</span> {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ChefNoteSection({ note, accent }: { note: string; accent: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-3xl p-10 relative overflow-hidden text-white"
      style={{ backgroundColor: accent }}
    >
      <ChefHat size={80} className="absolute -top-4 -right-4 opacity-10" />
      <p className="text-xs font-black uppercase tracking-widest mb-4 opacity-70">Parola del Chef</p>
      <p className="text-xl md:text-2xl font-medium leading-relaxed italic">{note}</p>
    </motion.div>
  );
}

function BookingCTA({ accent, name }: { accent: string; name: string }) {
  return (
    <section className="py-20 bg-black text-white relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <div className="flex justify-center mb-6">
          {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="currentColor" className="text-yellow-400" />)}
        </div>
        <h2 className="text-5xl md:text-6xl font-display font-black tracking-tighter mb-6 leading-tight">
          Pronto a provare<br />
          <span style={{ color: accent }}>la {name}?</span>
        </h2>
        <p className="text-xl text-gray-400 mb-10">
          Prenota il tuo tavolo. Dici al bancone cosa vuoi. Noi pensiamo al resto.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/prenota"
            className="text-white px-10 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-all shadow-lg flex items-center justify-center gap-3"
            style={{ backgroundColor: accent }}
          >
            Prenota Ora <ArrowRight size={20} />
          </Link>
          <Link
            to="/#menu"
            className="border-2 border-white/40 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2"
          >
            Vedi tutta la selezione
          </Link>
        </div>
      </div>
    </section>
  );
}

// ── Layout A: Full dark hero, centered — Fiorentina & Tagliata ───────────────

function LayoutA({ food }: { food: Food }) {
  const { accent } = food;
  return (
    <div className="min-h-screen bg-[#FDFCF8] font-sans">
      <PageNav accent={accent} />

      {/* Hero: full dark, centered */}
      <div className="relative min-h-[80vh] flex items-end bg-black overflow-hidden">
        <div className="absolute inset-0">
          <img src={food.heroImage} alt={food.name} className="w-full h-full object-cover opacity-50" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 pb-20 w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex flex-wrap gap-2 mb-6">
              {food.badges.map((b, i) => (
                <span key={i} className="text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-white/30">
                  {b}
                </span>
              ))}
            </div>
            <div className="text-8xl mb-4">{food.icon}</div>
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: accent }}>
              {food.subtitle}
            </p>
            <h1 className="text-7xl md:text-9xl font-display font-black tracking-tighter text-white leading-none mb-4">
              {food.name.toUpperCase()}
            </h1>
            <p className="text-2xl text-white/70 max-w-xl">{food.tagline}</p>
          </motion.div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatBadge icon={<Scale size={20} />} label="Peso" value={food.weight} accent={accent} />
          <StatBadge icon={<Thermometer size={20} />} label="Temperatura interna" value={food.internalTemp} accent={accent} />
          <StatBadge icon={<Clock size={20} />} label="Cottura" value={food.cookingTime} accent={accent} />
          <StatBadge icon={<MapPin size={20} />} label="Origine" value={food.origin} accent={accent} />
        </div>
      </div>

      {/* Body */}
      <div className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-3 gap-16">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-16">
          {/* Intro */}
          <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-display font-black tracking-tight uppercase mb-6">
              Cos'è la <span style={{ color: accent }}>{food.name}</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-5">{food.intro}</p>
            <p className="text-lg text-gray-500 leading-relaxed">{food.deepDive}</p>
          </motion.section>

          {/* Steps */}
          <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-display font-black tracking-tight uppercase mb-8">
              Come la <span style={{ color: accent }}>prepariamo</span>
            </h2>
            <StepsSection steps={food.steps} accent={accent} />
          </motion.section>

          {/* Pairings */}
          <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-display font-black tracking-tight uppercase mb-8">
              Gli <span style={{ color: accent }}>abbinamenti</span>
            </h2>
            <PairingsSection pairings={food.pairings} accent={accent} />
          </motion.section>

          {/* Chef note */}
          <ChefNoteSection note={food.chefNote} accent={accent} />
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
          {/* Gallery */}
          <div className="space-y-3">
            {food.galleryImages.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl overflow-hidden"
              >
                <img src={src} alt="" className={`w-full h-44 object-cover hover:scale-105 transition-transform duration-500 ${i === 2 ? 'brightness-90' : ''}`} referrerPolicy="no-referrer" />
              </motion.div>
            ))}
          </div>

          {/* Details */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Scheda Tecnica</h3>
            <DetailsGrid details={food.details} accent={accent} />
          </div>

          {/* Price */}
          <div className="rounded-3xl p-7 text-white text-center" style={{ backgroundColor: accent }}>
            <p className="text-xs font-black uppercase tracking-widest opacity-70 mb-2">Prezzo indicativo</p>
            <div className="text-5xl font-black mb-1">{food.price}</div>
            <p className="text-sm opacity-80">{food.priceLabel}</p>
            <Link
              to="/prenota"
              className="mt-5 bg-white font-bold text-sm px-6 py-3 rounded-xl hover:opacity-90 transition-opacity inline-block"
              style={{ color: accent }}
            >
              Prenota ora
            </Link>
          </div>
        </aside>
      </div>

      <BookingCTA accent={accent} name={food.name} />
    </div>
  );
}

// ── Layout B: Split hero (image right, text left dark) — Tomahawk & Burger ───

function LayoutB({ food }: { food: Food }) {
  const { accent } = food;
  return (
    <div className="min-h-screen bg-[#FDFCF8] font-sans">
      <PageNav accent={accent} />

      {/* Hero: split */}
      <div className="grid lg:grid-cols-2 min-h-[85vh]">
        {/* Left: dark text panel */}
        <div className="bg-black text-white flex items-center px-8 md:px-16 py-20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 select-none pointer-events-none">
            <div className="font-display font-black text-[18rem] leading-none absolute -bottom-10 -left-10 text-white">
              {food.name[0]}
            </div>
          </div>
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="relative z-10 max-w-md">
            <div className="text-6xl mb-5">{food.icon}</div>
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: accent }}>
              {food.subtitle}
            </p>
            <h1 className="text-6xl md:text-7xl font-display font-black tracking-tighter leading-none mb-6">
              {food.name.toUpperCase()}
            </h1>
            <p className="text-xl text-white/60 mb-10 leading-relaxed">{food.tagline}</p>
            <div className="flex flex-wrap gap-2 mb-10">
              {food.badges.map((b, i) => (
                <span key={i} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white border border-white/20">
                  {b}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              <div className="text-center">
                <div className="text-3xl font-black" style={{ color: accent }}>{food.price}</div>
                <div className="text-xs text-white/50 uppercase tracking-wider">{food.priceLabel}</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative overflow-hidden"
        >
          <img src={food.heroImage} alt={food.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/20" />
        </motion.div>
      </div>

      {/* Quick stats bar */}
      <div className="text-white py-8" style={{ backgroundColor: accent }}>
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: 'Peso', value: food.weight },
            { label: 'Temperatura', value: food.internalTemp },
            { label: 'Cottura', value: food.cookingTime },
            { label: 'Origine', value: food.origin },
          ].map((s, i) => (
            <div key={i}>
              <p className="text-xs font-bold uppercase tracking-widest opacity-70 mb-1">{s.label}</p>
              <p className="font-bold">{s.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="max-w-6xl mx-auto px-6 py-20 space-y-20">
        {/* Intro full-width */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-start"
        >
          <div>
            <h2 className="text-4xl font-display font-black tracking-tight uppercase mb-6">
              La <span style={{ color: accent }}>storia</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">{food.intro}</p>
          </div>
          <div>
            <p className="text-lg text-gray-500 leading-relaxed mt-8 lg:mt-12 border-l-4 pl-6" style={{ borderColor: accent }}>
              {food.deepDive}
            </p>
          </div>
        </motion.section>

        {/* Steps + Gallery side by side */}
        <section className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <h2 className="text-4xl font-display font-black tracking-tight uppercase mb-8">
              Come lo <span style={{ color: accent }}>facciamo</span>
            </h2>
            <StepsSection steps={food.steps} accent={accent} />
          </div>
          <div className="lg:col-span-2 space-y-4">
            {food.galleryImages.map((src, i) => (
              <div key={i} className="rounded-2xl overflow-hidden shadow-lg">
                <img src={src} alt="" className={`w-full h-48 object-cover hover:scale-105 transition-transform duration-500 ${i === 0 && food.slug === 'tomahawk' ? 'object-bottom' : i === 0 && food.slug === 'burger' ? 'object-[center_60%] scale-[1.08]' : ''} ${i === 2 && food.slug === 'burger' ? 'scale-100' : i === 1 && food.slug === 'burger' ? 'scale-[1.12]' : ''}`} referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
        </section>

        {/* Details */}
        <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h2 className="text-4xl font-display font-black tracking-tight uppercase mb-8">
            Scheda <span style={{ color: accent }}>Tecnica</span>
          </h2>
          <DetailsGrid details={food.details} accent={accent} />
        </motion.section>

        {/* Pairings */}
        <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h2 className="text-4xl font-display font-black tracking-tight uppercase mb-8">
            Gli <span style={{ color: accent }}>abbinamenti</span>
          </h2>
          <PairingsSection pairings={food.pairings} accent={accent} />
        </motion.section>

        {/* Chef note */}
        <ChefNoteSection note={food.chefNote} accent={accent} />
      </div>

      <BookingCTA accent={accent} name={food.name} />
    </div>
  );
}

// ── Layout C: Warm/rustic hero — Bombette & Salsiccia ───────────────────────

function LayoutC({ food }: { food: Food }) {
  const { accent } = food;
  return (
    <div className="min-h-screen bg-[#FDFCF8] font-sans">
      <PageNav accent={accent} />

      {/* Hero: warm colored band + image below */}
      <div className="text-white pt-16 pb-0 relative overflow-hidden" style={{ backgroundColor: accent }}>
        <div className="absolute inset-0 opacity-15">
          <img src={food.heroImage} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-6xl mx-auto px-6"
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] opacity-70 mb-3">{food.subtitle}</p>
          <div className="flex items-end gap-5 mb-4">
            <span className="text-7xl">{food.icon}</span>
            <h1 className="text-7xl md:text-9xl font-display font-black tracking-tighter leading-none">
              {food.name.toUpperCase()}
            </h1>
          </div>
          <p className="text-2xl opacity-80 mb-8 max-w-xl">{food.tagline}</p>
          <div className="flex flex-wrap gap-2 mb-10">
            {food.badges.map((b, i) => (
              <span key={i} className="bg-white/20 backdrop-blur-sm border border-white/30 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                {b}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Hero image strip */}
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="rounded-t-3xl overflow-hidden shadow-2xl h-72 md:h-96">
            <img src={food.heroImage} alt={food.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatBadge icon={<Scale size={20} />} label="Peso" value={food.weight} accent={accent} />
          <StatBadge icon={<Thermometer size={20} />} label="Temperatura" value={food.internalTemp} accent={accent} />
          <StatBadge icon={<Clock size={20} />} label="Cottura" value={food.cookingTime} accent={accent} />
          <StatBadge icon={<MapPin size={20} />} label="Origine" value={food.origin} accent={accent} />
        </div>
      </div>

      {/* Body */}
      <div className="max-w-6xl mx-auto px-6 py-20 space-y-20">
        {/* Intro */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-4xl font-display font-black tracking-tight uppercase mb-6">
              La <span style={{ color: accent }}>tradizione</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-6">{food.intro}</p>
            <p className="text-lg text-gray-500 leading-relaxed">{food.deepDive}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {food.galleryImages.map((src, i) => (
              <div key={i} className={`rounded-2xl overflow-hidden shadow-md ${i === 0 ? 'col-span-2' : ''}`}>
                <img src={src} alt="" className={`w-full object-cover hover:scale-105 transition-transform duration-500 ${i === 0 ? 'h-48' : 'h-36'}`} referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
        </motion.section>

        {/* Steps: visual timeline */}
        <section>
          <h2 className="text-4xl font-display font-black tracking-tight uppercase mb-10">
            Come la <span style={{ color: accent }}>prepariamo</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {food.steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow"
              >
                <div
                  className="text-6xl font-display font-black absolute -top-2 -right-1 opacity-5 group-hover:opacity-10 transition-opacity"
                  style={{ color: accent }}
                >
                  {step.number}
                </div>
                <div
                  className="text-white font-black text-sm w-10 h-10 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: accent }}
                >
                  {step.number}
                </div>
                <h4 className="text-xl font-bold mb-3">{step.title}</h4>
                <p className="text-gray-500 leading-relaxed text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Details + Price side by side */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-3 gap-8"
        >
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-display font-black tracking-tight uppercase mb-6">
              Scheda <span style={{ color: accent }}>Tecnica</span>
            </h2>
            <DetailsGrid details={food.details} accent={accent} />
          </div>
          <div className="rounded-3xl p-8 text-white flex flex-col items-center justify-center text-center" style={{ backgroundColor: accent }}>
            <p className="text-xs font-black uppercase tracking-widest opacity-70 mb-3">Prezzo</p>
            <div className="text-6xl font-black mb-2">{food.price}</div>
            <p className="opacity-80 text-sm mb-6">{food.priceLabel}</p>
            <Link
              to="/prenota"
              className="bg-white font-bold text-sm px-6 py-3 rounded-xl hover:opacity-90 transition-opacity w-full"
              style={{ color: accent }}
            >
              Prenota ora
            </Link>
          </div>
        </motion.section>

        {/* Pairings */}
        <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h2 className="text-4xl font-display font-black tracking-tight uppercase mb-8">
            Gli <span style={{ color: accent }}>abbinamenti</span>
          </h2>
          <PairingsSection pairings={food.pairings} accent={accent} />
        </motion.section>

        {/* Chef note */}
        <ChefNoteSection note={food.chefNote} accent={accent} />
      </div>

      <BookingCTA accent={accent} name={food.name} />
    </div>
  );
}

// ── Main export ──────────────────────────────────────────────────────────────

export default function FoodPage() {
  const { slug } = useParams<{ slug: string }>();
  const food = FOODS.find(f => f.slug === slug);

  if (!food) return <Navigate to="/" replace />;

  if (food.layout === 'B') return <LayoutB food={food} />;
  if (food.layout === 'C') return <LayoutC food={food} />;
  return <LayoutA food={food} />;
}
