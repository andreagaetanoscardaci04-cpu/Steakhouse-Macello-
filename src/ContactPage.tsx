/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Flame,
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Send,
  CheckCircle2,
} from 'lucide-react';

type MessageForm = { name: string; email: string; message: string };
type MessageErrors = Partial<Record<keyof MessageForm, string>>;

function validate(data: MessageForm): MessageErrors {
  const e: MessageErrors = {};
  if (!data.name.trim()) e.name = 'Il nome è obbligatorio.';
  if (!data.email.trim()) e.email = "L'email è obbligatoria.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Email non valida.';
  if (!data.message.trim()) e.message = 'Scrivi un messaggio.';
  return e;
}

export default function ContactPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<MessageForm>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<MessageErrors>({});
  const [sent, setSent] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof MessageForm]) setErrors(prev => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSent(true);
  }

  return (
    <div className="min-h-screen bg-[#FDFCF8] font-sans">
      {/* Nav */}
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
          <div className="w-28" />
        </div>
      </nav>

      {/* Hero band */}
      <div className="bg-black text-white py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?auto=format&fit=crop&q=80&w=1800"
            alt=""
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-6xl mx-auto"
        >
          <span className="bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            Siamo qui per te
          </span>
          <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter mt-5 leading-none">
            CONT<span className="text-red-500">ATT</span>ACI.
          </h1>
          <p className="text-white/60 text-xl mt-4 max-w-lg">
            Prenota per telefono, scrivici un messaggio o vieni a trovarci in Via della Brace.
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16">

        {/* ── LEFT: contact details ── */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-10"
        >
          {/* Direct contacts */}
          <div>
            <h2 className="text-2xl font-display font-black tracking-tight mb-6 uppercase">Contatti Diretti</h2>
            <div className="space-y-4">
              <a
                href="tel:+390612345678"
                className="flex items-center gap-5 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:border-red-300 hover:shadow-md transition-all group"
              >
                <div className="bg-red-100 text-red-600 p-4 rounded-xl group-hover:bg-red-600 group-hover:text-white transition-colors shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Telefono</p>
                  <p className="text-xl font-bold text-gray-900">+39 06 123 4567</p>
                  <p className="text-sm text-gray-400">Mar–Dom, 18:00–23:00</p>
                </div>
              </a>

              <a
                href="mailto:info@macello.it"
                className="flex items-center gap-5 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:border-red-300 hover:shadow-md transition-all group"
              >
                <div className="bg-red-100 text-red-600 p-4 rounded-xl group-hover:bg-red-600 group-hover:text-white transition-colors shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Email</p>
                  <p className="text-xl font-bold text-gray-900">info@macello.it</p>
                  <p className="text-sm text-gray-400">Risposta entro 24h</p>
                </div>
              </a>
            </div>
          </div>

          {/* Address + hours */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="bg-red-100 text-red-600 p-3 rounded-xl inline-flex mb-4">
                <MapPin size={22} />
              </div>
              <h3 className="font-black text-lg mb-1">Dove siamo</h3>
              <p className="text-gray-500 leading-relaxed">Via della Brace 42<br />Roma, 00100</p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-sm font-bold text-red-600 hover:underline"
              >
                Apri in Maps →
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="bg-red-100 text-red-600 p-3 rounded-xl inline-flex mb-4">
                <Clock size={22} />
              </div>
              <h3 className="font-black text-lg mb-1">Orari</h3>
              <ul className="text-gray-500 space-y-1 text-sm">
                <li className="flex justify-between"><span>Mar–Ven</span><span className="font-semibold text-gray-700">19:00–00:00</span></li>
                <li className="flex justify-between"><span>Sab–Dom</span><span className="font-semibold text-gray-700">12:00–00:00</span></li>
                <li className="flex justify-between"><span>Lunedì</span><span className="font-semibold text-red-500">Chiuso</span></li>
              </ul>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Seguici sui Social</h3>
            <div className="flex gap-3">
              <a
                href="#"
                className="flex items-center gap-3 bg-white border border-gray-100 rounded-2xl px-5 py-3 font-bold text-sm hover:bg-black hover:text-white hover:border-black transition-all shadow-sm"
              >
                <Instagram size={20} /> Instagram
              </a>
              <a
                href="#"
                className="flex items-center gap-3 bg-white border border-gray-100 rounded-2xl px-5 py-3 font-bold text-sm hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] transition-all shadow-sm"
              >
                <Facebook size={20} /> Facebook
              </a>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="rounded-3xl overflow-hidden h-52 shadow-lg border border-gray-100 relative">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=900"
              alt="Mappa"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <div className="bg-white rounded-2xl px-6 py-3 shadow-xl flex items-center gap-3 font-bold">
                <MapPin size={20} className="text-red-600" />
                Via della Brace 42, Roma
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── RIGHT: message form ── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {sent ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={44} className="text-green-500" />
                </div>
                <h3 className="text-3xl font-display font-black tracking-tight mb-3">Messaggio Inviato!</h3>
                <p className="text-gray-500 text-lg mb-8">
                  Grazie <span className="font-bold text-black">{form.name}</span>, ti risponderemo presto a{' '}
                  <span className="font-bold text-black">{form.email}</span>.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }); }}
                  className="bg-red-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-700 transition-colors"
                >
                  Invia un altro messaggio
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="bg-white rounded-[2rem] shadow-xl border border-gray-100 p-8 md:p-12 space-y-6 h-full flex flex-col">
              <div>
                <h2 className="text-2xl font-display font-black tracking-tight uppercase mb-1">Scrivici un Messaggio</h2>
                <p className="text-gray-400 text-sm">Ti risponderemo entro 24 ore.</p>
              </div>

              <div className="border-t border-gray-100" />

              <CField label="Nome *" error={errors.name}>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Mario Rossi"
                  className={iClass(!!errors.name)}
                />
              </CField>

              <CField label="Email *" error={errors.email}>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="mario@email.com"
                  className={iClass(!!errors.email)}
                />
              </CField>

              <CField label="Messaggio *" error={errors.message} className="flex-1 flex flex-col">
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Come possiamo aiutarti?"
                  className={[
                    iClass(!!errors.message),
                    'resize-none flex-1',
                  ].join(' ')}
                />
              </CField>

              <button
                type="submit"
                className="w-full bg-black text-white py-4 rounded-2xl font-bold text-lg hover:bg-red-600 hover:scale-[1.02] active:scale-100 transition-all shadow-lg flex items-center justify-center gap-3"
              >
                <Send size={20} />
                Invia Messaggio
              </button>

              <div className="border-t border-gray-100 pt-4">
                <p className="text-center text-gray-400 text-sm">
                  Preferisci prenotare direttamente?{' '}
                  <Link to="/prenota" className="font-bold text-red-600 hover:underline">
                    Vai alla prenotazione →
                  </Link>
                </p>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}

function iClass(hasError: boolean) {
  return [
    'w-full px-4 py-3 rounded-xl border text-gray-800 placeholder-gray-400',
    'focus:outline-none focus:ring-2 transition text-base',
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100 bg-red-50'
      : 'border-gray-200 focus:border-red-500 focus:ring-red-100',
  ].join(' ');
}

function CField({
  label, error, children, className = '',
}: {
  label: string; error?: string; children: React.ReactNode; className?: string;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      {children}
      {error && <p className="text-red-500 text-xs font-semibold">{error}</p>}
    </div>
  );
}
