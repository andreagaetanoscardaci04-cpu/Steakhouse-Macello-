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
  Calendar,
  Clock,
  Users,
  User,
  Phone,
  Mail,
  MessageSquare,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';

const TIME_SLOTS = [
  '19:00', '19:15', '19:30', '19:45',
  '20:00', '20:15', '20:30', '20:45',
  '21:00', '21:15', '21:30', '21:45',
  '22:00', '22:15', '22:30',
];

const PARTY_SIZES = ['1', '2', '3', '4', '5', '6', '7', '8+'];

type FormData = {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = 'Il nome è obbligatorio.';
  if (!data.phone.trim()) errors.phone = 'Il numero è obbligatorio.';
  else if (!/^[\d\s\+\-\(\)]{7,}$/.test(data.phone)) errors.phone = 'Numero non valido.';
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Email non valida.';
  if (!data.date) errors.date = 'Scegli una data.';
  if (!data.time) errors.time = 'Scegli un orario.';
  if (!data.guests) errors.guests = 'Indica il numero di ospiti.';
  return errors;
}

// Get today's date in YYYY-MM-DD for the min attribute
function todayString() {
  return new Date().toISOString().split('T')[0];
}

export default function BookingPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormData>({
    name: '', phone: '', email: '',
    date: '', time: '', guests: '', notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-[#FDFCF8] font-sans">
      {/* Top bar */}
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
          <div className="w-28" /> {/* spacer */}
        </div>
      </nav>

      {submitted ? (
        /* ── SUCCESS STATE ── */
        <div className="flex items-center justify-center min-h-[calc(100vh-65px)] px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="text-center max-w-md"
          >
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 size={52} className="text-green-500" />
            </div>
            <h2 className="text-4xl font-display font-black tracking-tighter mb-4">
              Prenotazione Inviata!
            </h2>
            <p className="text-xl text-gray-500 mb-3 leading-relaxed">
              Grazie, <span className="font-bold text-black">{form.name}</span>!<br />
              Ti confermiamo la prenotazione per <span className="font-bold text-black">{form.guests} {Number(form.guests) === 1 ? 'persona' : 'persone'}</span> il{' '}
              <span className="font-bold text-black">
                {new Date(form.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'long' })}
              </span>{' '}
              alle <span className="font-bold text-black">{form.time}</span>.
            </p>
            <p className="text-gray-400 mb-10">
              Riceverai una chiamata di conferma al <span className="font-semibold text-gray-600">{form.phone}</span>.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-3 bg-red-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-red-700 hover:scale-105 transition-all shadow-lg shadow-red-600/30"
            >
              <ArrowLeft size={20} />
              Torna alla Home
            </Link>
          </motion.div>
        </div>
      ) : (
        /* ── BOOKING FORM ── */
        <div className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-5 gap-16">

          {/* Left: info panel */}
          <motion.aside
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div>
              <span className="bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                Prenota Online
              </span>
              <h1 className="text-5xl font-display font-black tracking-tighter mt-5 mb-4 leading-tight">
                RISERVA IL TUO <span className="text-red-600">TAVOLO.</span>
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed">
                Assicurati il taglio migliore della giornata. La tua esperienza da Macello inizia qui.
              </p>
            </div>

            {/* Info cards */}
            <div className="space-y-4">
              {[
                { icon: <Clock size={22} />, label: 'Orari', value: 'Mar–Dom: 19:00–00:00' },
                { icon: <Calendar size={22} />, label: 'Lunedì', value: 'Giorno di chiusura' },
                { icon: <Phone size={22} />, label: 'Telefono', value: '+39 06 123 4567' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="bg-red-100 text-red-600 p-3 rounded-xl shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400">{item.label}</p>
                    <p className="font-semibold text-gray-800">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Hero image */}
            <div className="relative rounded-3xl overflow-hidden h-64 shadow-xl mt-2 hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800"
                alt="Steak"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-5 left-5 text-white">
                <p className="text-xs font-bold uppercase tracking-widest text-red-400">Taglio del Giorno</p>
                <p className="text-xl font-display font-bold">Tomahawk Dry-Aged</p>
              </div>
            </div>
          </motion.aside>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} noValidate className="bg-white rounded-[2rem] shadow-xl border border-gray-100 p-8 md:p-12 space-y-8">

              {/* Personal details */}
              <fieldset>
                <legend className="text-xs font-black uppercase tracking-widest text-gray-400 mb-5">Dati Personali</legend>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field
                    label="Nome e Cognome *"
                    error={errors.name}
                    icon={<User size={18} />}
                  >
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Mario Rossi"
                      className={inputClass(!!errors.name)}
                    />
                  </Field>

                  <Field
                    label="Telefono *"
                    error={errors.phone}
                    icon={<Phone size={18} />}
                  >
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+39 06 123 4567"
                      className={inputClass(!!errors.phone)}
                    />
                  </Field>

                  <Field
                    label="Email (opzionale)"
                    error={errors.email}
                    icon={<Mail size={18} />}
                    className="sm:col-span-2"
                  >
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="mario@email.com"
                      className={inputClass(!!errors.email)}
                    />
                  </Field>
                </div>
              </fieldset>

              <div className="border-t border-gray-100" />

              {/* Reservation details */}
              <fieldset>
                <legend className="text-xs font-black uppercase tracking-widest text-gray-400 mb-5">Dettagli Prenotazione</legend>
                <div className="grid sm:grid-cols-3 gap-5">
                  <Field
                    label="Data *"
                    error={errors.date}
                    icon={<Calendar size={18} />}
                    className="sm:col-span-1"
                  >
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      min={todayString()}
                      className={inputClass(!!errors.date)}
                    />
                  </Field>

                  <Field
                    label="Orario *"
                    error={errors.time}
                    icon={<Clock size={18} />}
                  >
                    <div className="relative">
                      <select
                        name="time"
                        value={form.time}
                        onChange={handleChange}
                        className={selectClass(!!errors.time)}
                      >
                        <option value="">-- Scegli --</option>
                        {TIME_SLOTS.map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                      <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </Field>

                  <Field
                    label="Ospiti *"
                    error={errors.guests}
                    icon={<Users size={18} />}
                  >
                    <div className="relative">
                      <select
                        name="guests"
                        value={form.guests}
                        onChange={handleChange}
                        className={selectClass(!!errors.guests)}
                      >
                        <option value="">-- Quanti --</option>
                        {PARTY_SIZES.map(n => (
                          <option key={n} value={n}>{n} {n === '1' ? 'persona' : 'persone'}</option>
                        ))}
                      </select>
                      <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </Field>
                </div>
              </fieldset>

              <div className="border-t border-gray-100" />

              {/* Notes */}
              <Field
                label="Note o richieste speciali"
                icon={<MessageSquare size={18} />}
              >
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Allergie, occasioni speciali, preferenze di posto..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition resize-none text-base"
                />
              </Field>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-red-600 text-white py-5 rounded-2xl font-bold text-xl hover:bg-red-700 hover:scale-[1.02] active:scale-100 transition-all shadow-lg shadow-red-600/30 flex items-center justify-center gap-3"
              >
                <CheckCircle2 size={22} />
                Conferma Prenotazione
              </button>

              <p className="text-center text-xs text-gray-400">
                Ti chiameremo per confermare la prenotazione.
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}

// ── Helpers ──

function inputClass(hasError: boolean) {
  return [
    'w-full px-4 py-3 rounded-xl border text-gray-800 placeholder-gray-400',
    'focus:outline-none focus:ring-2 transition text-base',
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100 bg-red-50'
      : 'border-gray-200 focus:border-red-500 focus:ring-red-100',
  ].join(' ');
}

function selectClass(hasError: boolean) {
  return [
    'w-full px-4 py-3 rounded-xl border text-gray-800 appearance-none cursor-pointer',
    'focus:outline-none focus:ring-2 transition text-base bg-white pr-10',
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100 bg-red-50'
      : 'border-gray-200 focus:border-red-500 focus:ring-red-100',
  ].join(' ');
}

function Field({
  label,
  error,
  icon,
  children,
  className = '',
}: {
  label: string;
  error?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-2">
        {icon && <span className="text-red-500">{icon}</span>}
        {label}
      </label>
      {children}
      {error && (
        <p className="text-red-500 text-xs font-semibold mt-1.5">{error}</p>
      )}
    </div>
  );
}
