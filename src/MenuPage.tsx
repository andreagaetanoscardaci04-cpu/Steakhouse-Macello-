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
  Beef,
  Salad,
  Wine,
  Coffee,
  Droplets,
  UtensilsCrossed,
  Star,
  ChefHat,
  ArrowRight,
  Info,
} from 'lucide-react';

// ── Menu data ────────────────────────────────────────────────────────────────

const MENU = {
  antipasti: [
    { name: 'Tagliere di Salumi e Formaggi', desc: 'Selezione di salumi artigianali, formaggi stagionati, miele di castagno e mostarda', price: '16' },
    { name: 'Tartare di Scottona al Coltello', desc: 'Scottona battuta a coltello, tuorlo d\'uovo, capperi, cipolla di Tropea, senape antica', price: '17', tag: 'Chef' },
    { name: 'Carpaccio di Manzo', desc: 'Fettine sottilissime di controfiletto, rucola, scaglie di grana, olio EVO e limone', price: '14' },
    { name: 'Burrata Pugliese', desc: 'Burrata di Andria DOP con pomodorini del piennolo, basilico fresco e olio EVO', price: '12' },
    { name: 'Ciccioli di Maiale Croccanti', desc: 'Tradizionali ciccioli di maiale soffiati, sale rosa dell\'Himalaya, rosmarino', price: '8' },
    { name: 'Bruschette Miste', desc: 'Tre bruschette: pomodoro fresco, lardo di Colonnata, e \'nduja calabrese con stracchino', price: '9' },
    { name: 'Supplì al Ragù di Coda', desc: 'Supplì romani fritti con ripieno di ragù di coda alla vaccinara e mozzarella filante', price: '10' },
  ],

  tagliNobili: [
    {
      name: 'Fiorentina Chianina',
      desc: 'T-bone di Chianina IGP, frollatura minima 40 giorni. Min. 800g. Solo al sangue.',
      price: '65 / kg',
      badge: '40gg Dry-Aged',
      slug: 'fiorentina',
      weight: 'min. 800g',
    },
    {
      name: 'Tomahawk Dry-Aged',
      desc: 'Ribeye con costola intera (32–45cm), frollatura 30–45 giorni. Reverse sear su brace viva.',
      price: '70 / kg',
      badge: 'Dry-Aged',
      slug: 'tomahawk',
      weight: '1,2 – 1,8kg',
    },
    {
      name: 'Costata con Osso',
      desc: 'Costata alta di scottona, osso corto, marmorizzazione elevata. Cotta a fiamma alta.',
      price: '38',
      badge: null,
      slug: null,
      weight: '~400g',
    },
    {
      name: 'Ribeye Senz\'Osso',
      desc: 'Il cuore della costata: massima marmorizzazione, sapore intenso di nocciola e burro.',
      price: '36',
      badge: null,
      slug: null,
      weight: '~350g',
    },
    {
      name: 'Filetto di Manzo',
      desc: 'Il taglio più tenero del bovino. Cottura precisa al termometro, al sangue o medium-rare.',
      price: '32',
      badge: null,
      slug: null,
      weight: '~220g',
    },
  ],

  secondi: [
    { name: 'Tagliata di Controfiletto', desc: 'Scottona italiana, rucola, Grana Padano 24 mesi, balsamico tradizionale', price: '22', slug: 'tagliata' },
    { name: 'Tagliata di Diaframma', desc: 'Taglio dal carattere deciso, fibre pronunciate, sapore ferroso e profondo', price: '20', slug: 'tagliata' },
    { name: 'Controfiletto alla Griglia', desc: 'Classico controfiletto di scottona, 250g, brace viva', price: '24', slug: null },
    { name: 'Gourmet Burger', desc: '200g scottona macinata al momento, brioche artigianale, formaggio a scelta, salsa della casa', price: '16', slug: 'burger' },
    { name: 'Hamburger Classico', desc: '150g di manzo, pane tostato, lattuga, pomodoro, ketchup e maionese della casa', price: '12', slug: null },
    { name: 'Nodino di Vitello', desc: 'Nodino alta qualità alla griglia, burro alle erbe aromatiche e sale Maldon', price: '26', slug: null },
    { name: 'Petto di Pollo alla Diavola', desc: 'Marinatura 24h con peperoncino, aglio, limone e paprika affumicata', price: '18', slug: null },
    { name: 'Agnello alla Brace', desc: 'Costolette di agnello laziale, timo fresco, olio EVO, servite con tzatziki della casa', price: '24', slug: null, tag: 'Stagionale' },
  ],

  specialita: [
    { name: 'Bombette Pugliesi — Canestrato', desc: '6 involtini di capocollo con Canestrato Pugliese DOP e pepe nero', price: '14', slug: 'bombette-pugliesi' },
    { name: 'Bombette Pugliesi — Scamorza', desc: '6 involtini di capocollo con scamorza affumicata di Andria e pancetta', price: '15', slug: 'bombette-pugliesi' },
    { name: 'Salsiccia Artigianale', desc: '2 salsicce punta di coltello al finocchietto selvatico e peperoncino calabrese, budello naturale', price: '12', slug: 'salsiccia' },
    { name: 'Spiedini Misti', desc: '4 spiedini con alternanza di scottona, maiale nero e cipolla caramellata', price: '16', slug: null },
    { name: 'Pork Ribs Affumicate', desc: 'Costine di maiale in dry rub 12h, affumicate lentamente, glassa BBQ della casa', price: '22', slug: null, tag: 'Lento' },
    { name: 'Mixed Grill per Due', desc: 'Selezione generosa: 1 salsiccia, 2 bombette, 200g tagliata, costine, spiedino misto', price: '48', slug: null, tag: 'x2' },
  ],

  contorni: [
    { name: 'Patate Fritte al Rosmarino', desc: 'Fritte in olio di girasole, sale rosa, rosmarino fresco', price: '6' },
    { name: 'Patate al Forno', desc: 'Cotte con aglio in camicia, timo e olio EVO', price: '5' },
    { name: 'Fagioli all\'Uccelletto', desc: 'Cannellini in umido con salvia, aglio e passata di pomodoro', price: '6' },
    { name: 'Broccoletti Ripassati', desc: 'In padella con aglio, olio EVO e peperoncino', price: '6' },
    { name: 'Spinaci al Burro e Limone', desc: 'Spinacini novelli saltati con burro noisette e scorza di limone', price: '6' },
    { name: 'Funghi Trifolati', desc: 'Porcini e champignon con aglio, prezzemolo e vino bianco', price: '8' },
    { name: 'Cipolla Rossa in Agrodolce', desc: 'Cipolla di Tropea con aceto di mele e zucchero di canna, cotta 40 min', price: '6' },
    { name: 'Peperoni Arrostiti', desc: 'Arrosto diretto sulla fiamma, conditi con aglio e prezzemolo fresco', price: '7' },
    { name: 'Insalata Mista', desc: 'Mix di foglie, pomodorini, cetrioli, carote e vinaigrette al limone', price: '5' },
    { name: 'Rucola con Grana e Pomodorini', desc: 'Rucola selvaggia, scaglie di Grana Padano 24 mesi, pomodorino semidried', price: '7' },
  ],

  pane: [
    { name: 'Cestino di Pane Casereccio', desc: 'Pane a lievitazione naturale sfornato ogni mattina', price: '3' },
    { name: 'Bruschetta all\'Aglio e Olio', desc: 'Pane casereccio tostato, aglio fresco, olio EVO del Garda', price: '3' },
    { name: 'Focaccia Pugliese', desc: 'Alta e soffice, con olive taggiasche, pomodorini e origano', price: '5' },
    { name: 'Pane di Altamura DOP', desc: 'Il celebre pane di semola rimacinata dalla Puglia, servito a fette', price: '4' },
  ],

  acqua: [
    { name: 'Acqua Naturale', desc: 'San Pellegrino / Levissima', price: '2 / 3,5', note: '0,5L / 1L' },
    { name: 'Acqua Frizzante', desc: 'San Pellegrino', price: '2 / 3,5', note: '0,5L / 1L' },
    { name: 'Coca Cola', desc: 'Lattina 33cl', price: '3', note: null },
    { name: 'Coca Cola Zero / Fanta / Sprite', desc: 'Lattina 33cl', price: '3', note: null },
    { name: 'Succo di Frutta', desc: 'Pesca, albicocca, arancia rossa — Zuegg', price: '3,5', note: null },
    { name: 'Limonata Artigianale', desc: 'Limoni di Amalfi, zucchero di canna, menta fresca', price: '5', note: null },
    { name: 'Birra Artigianale Alla Spina', desc: 'Birra bionda del Lazio, amara e rinfrescante', price: '4 / 6', note: '33cl / 50cl' },
    { name: 'Birra Artigianale in Bottiglia', desc: 'Selezione rotante: IPA, Weizen, Stout', price: '5 / 8', note: '33cl / 66cl' },
    { name: 'Caffè Espresso', desc: 'Miscela artigianale tostata a Roma', price: '2', note: null },
    { name: 'Caffè Americano / Macchiato', desc: '', price: '2,5', note: null },
    { name: 'Amaro del Macello', desc: 'La nostra digestivo della casa, a base di erbe alpine', price: '5', note: null },
  ],

  viniCalice: [
    { name: 'Chianti Classico DOCG', region: 'Toscana', grape: 'Sangiovese', price: '7' },
    { name: 'Rosso di Montepulciano DOC', region: 'Toscana', grape: 'Prugnolo Gentile', price: '6' },
    { name: 'Primitivo di Manduria DOC', region: 'Puglia', grape: 'Primitivo', price: '8' },
    { name: 'Barbera d\'Asti DOCG', region: 'Piemonte', grape: 'Barbera', price: '6' },
    { name: 'Montepulciano d\'Abruzzo DOC', region: 'Abruzzo', grape: 'Montepulciano', price: '6' },
    { name: 'Vermentino di Sardegna DOC', region: 'Sardegna', grape: 'Vermentino', price: '6' },
    { name: 'Pinot Grigio DOC', region: 'Friuli Venezia Giulia', grape: 'Pinot Grigio', price: '5' },
    { name: 'Cerasuolo d\'Abruzzo DOC', region: 'Abruzzo', grape: 'Montepulciano (rosato)', price: '5' },
  ],

  viniBottiglia: [
    { name: 'Chianti Classico Riserva DOCG', region: 'Toscana', grape: 'Sangiovese', year: '2020', price: '28' },
    { name: 'Brunello di Montalcino DOCG', region: 'Toscana', grape: 'Sangiovese grosso', year: '2018', price: '65' },
    { name: 'Barolo DOCG', region: 'Piemonte', grape: 'Nebbiolo', year: '2019', price: '55' },
    { name: 'Barolo Riserva DOCG', region: 'Piemonte', grape: 'Nebbiolo', year: '2017', price: '75' },
    { name: 'Amarone della Valpolicella DOCG', region: 'Veneto', grape: 'Corvina, Rondinella', year: '2018', price: '60' },
    { name: 'Sagrantino di Montefalco DOCG', region: 'Umbria', grape: 'Sagrantino', year: '2019', price: '40' },
    { name: 'Aglianico del Vulture DOC', region: 'Basilicata', grape: 'Aglianico', year: '2019', price: '30' },
    { name: 'Morellino di Scansano DOCG', region: 'Toscana', grape: 'Sangiovese', year: '2021', price: '22' },
    { name: 'Primitivo di Manduria Riserva', region: 'Puglia', grape: 'Primitivo', year: '2020', price: '28' },
    { name: 'Pinot Nero — Alto Adige DOC', region: 'Alto Adige', grape: 'Pinot Nero', year: '2021', price: '35' },
    { name: 'Cirò Rosso Classico Superiore', region: 'Calabria', grape: 'Gaglioppo', year: '2020', price: '22' },
    { name: 'Lambrusco di Sorbara DOC', region: 'Emilia-Romagna', grape: 'Lambrusco', year: 'NV', price: '18' },
  ],

  dolci: [
    { name: 'Tiramisù della Casa', desc: 'Preparato ogni giorno: savoiardi, mascarpone, caffè ristretto e cacao amaro', price: '7' },
    { name: 'Panna Cotta ai Frutti di Bosco', desc: 'Panna cotta con vaniglia del Madagascar, coulis di mirtilli e lamponi freschi', price: '6' },
    { name: 'Torta Fondente al Cioccolato', desc: 'Fondente 72% con cuore morbido, servita tiepida con gelato alla vaniglia', price: '7' },
    { name: 'Gelato Artigianale', desc: 'Tre gusti a scelta: fiordilatte, crema, cioccolato, nocciola, pistacchio — variabile', price: '6' },
    { name: 'Affogato al Caffè', desc: 'Una pallina di fiordilatte, un doppio espresso ristretto versato al momento', price: '5' },
    { name: 'Cannolo Siciliano', desc: 'Croccante, ripieno di ricotta fresca di pecora, gocce di cioccolato e scorza d\'arancia', price: '5' },
  ],
};

// ── Sub-components ───────────────────────────────────────────────────────────

function SectionHeader({ icon, title, subtitle, light = false }: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className={`flex items-end gap-5 mb-8 pb-5 border-b-2 ${light ? 'border-white/20' : 'border-gray-100'}`}>
      <div className={`p-3 rounded-2xl ${light ? 'bg-white/10 text-white' : 'bg-red-50 text-red-600'}`}>
        {icon}
      </div>
      <div>
        <h2 className={`text-3xl md:text-4xl font-display font-black tracking-tight uppercase leading-none ${light ? 'text-white' : 'text-black'}`}>
          {title}
        </h2>
        {subtitle && (
          <p className={`text-sm font-medium mt-1 ${light ? 'text-white/60' : 'text-gray-400'}`}>{subtitle}</p>
        )}
      </div>
    </div>
  );
}

function Tag({ label, color = 'bg-red-600' }: { label: string; color?: string }) {
  return (
    <span className={`${color} text-white text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full`}>
      {label}
    </span>
  );
}

type MenuItemData = { name: string; desc?: string; price: string; tag?: string; note?: string | null; slug?: string | null };

function MenuItem({ item }: { item: MenuItemData }) {
  const { name, desc, price, tag, note, slug } = item;
  const inner = (
    <div className={`flex items-start justify-between gap-4 py-4 border-b border-gray-100 last:border-0 group ${slug ? 'cursor-pointer' : ''}`}>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-0.5 flex-wrap">
          <span className={`font-bold text-gray-900 text-base group-hover:text-red-600 transition-colors ${slug ? '' : ''}`}>
            {name}
          </span>
          {tag && <Tag label={tag} color={tag === 'Stagionale' ? 'bg-green-600' : tag === 'x2' ? 'bg-blue-600' : tag === 'Lento' ? 'bg-orange-600' : 'bg-red-600'} />}
          {slug && <ArrowRight size={13} className="text-gray-300 group-hover:text-red-400 transition-colors" />}
        </div>
        {desc && <p className="text-sm text-gray-400 leading-snug">{desc}</p>}
        {note && <p className="text-xs text-gray-400 mt-0.5 font-semibold">{note}</p>}
      </div>
      <div className="text-right shrink-0">
        <span className="font-black text-gray-900 text-base">€{price}</span>
      </div>
    </div>
  );

  if (slug) {
    return <Link to={`/carne/${slug}`}>{inner}</Link>;
  }
  return inner;
}

function NobleItem({ item }: { item: typeof MENU.tagliNobili[0] }) {
  const inner = (
    <motion.div
      whileHover={{ scale: item.slug ? 1.01 : 1 }}
      className={`bg-white/5 border border-white/10 rounded-2xl p-6 ${item.slug ? 'cursor-pointer hover:border-red-500/50 hover:bg-white/10 transition-all' : ''}`}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap mb-1">
            <h3 className="text-xl font-black text-white">{item.name}</h3>
            {item.badge && <Tag label={item.badge} color="bg-red-600" />}
            {item.slug && <ArrowRight size={14} className="text-white/30" />}
          </div>
          <p className="text-sm text-white/50 leading-snug">{item.weight}</p>
        </div>
        <div className="text-right shrink-0">
          <span className="text-2xl font-black text-red-400">€{item.price}</span>
        </div>
      </div>
      <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
    </motion.div>
  );

  if (item.slug) return <Link to={`/carne/${item.slug}`}>{inner}</Link>;
  return inner;
}

function WineCaliceItem({ item }: { item: typeof MENU.viniCalice[0] }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5 border-b border-gray-100 last:border-0">
      <div className="flex-1">
        <p className="font-bold text-gray-900">{item.name}</p>
        <p className="text-xs text-gray-400">{item.region} — {item.grape}</p>
      </div>
      <span className="font-black text-gray-900 shrink-0">€{item.price}</span>
    </div>
  );
}

function WineBottleItem({ item }: { item: typeof MENU.viniBottiglia[0] }) {
  return (
    <div className="flex items-start justify-between gap-4 py-4 border-b border-gray-100 last:border-0">
      <div className="flex-1">
        <div className="flex items-center gap-2 flex-wrap mb-0.5">
          <p className="font-bold text-gray-900">{item.name}</p>
          {'tag' in item && item.tag && <Tag label={item.tag} color="bg-yellow-500" />}
        </div>
        <p className="text-xs text-gray-400">{item.region} · {item.grape} · {item.year}</p>
      </div>
      <span className="font-black text-gray-900 shrink-0">€{item.price}</span>
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

const SECTION_ANCHORS = [
  { id: 'antipasti', label: 'Antipasti' },
  { id: 'tagli-nobili', label: 'Tagli Nobili' },
  { id: 'secondi', label: 'Secondi' },
  { id: 'specialita', label: 'Specialità' },
  { id: 'contorni', label: 'Contorni' },
  { id: 'vini', label: 'Vini' },
  { id: 'bevande', label: 'Bevande' },
  { id: 'dolci', label: 'Dolci' },
];

export default function MenuPage() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('antipasti');

  function scrollTo(id: string) {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (!el) return;
    // Offset = top nav (65px) + sticky section nav (49px) + extra breathing room (16px)
    const OFFSET = 130;
    const top = el.getBoundingClientRect().top + window.scrollY - OFFSET;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-[#FDFCF8] font-sans">
      {/* Top nav */}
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
            className="text-sm font-bold uppercase tracking-widest text-white px-5 py-2 rounded-full bg-red-600 hover:bg-red-700 transition-colors"
          >
            Prenota
          </Link>
        </div>
      </nav>

      {/* Hero band */}
      <div className="bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1800"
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
          className="relative z-10 max-w-6xl mx-auto px-6 py-20"
        >
          <span className="bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            Stagione 2026
          </span>
          <h1 className="text-7xl md:text-9xl font-display font-black tracking-tighter mt-5 mb-4 leading-none">
            IL MEN<span className="text-red-500">Ù</span>.
          </h1>
          <p className="text-white/60 text-xl max-w-xl">
            Prezzi al netto del coperto (€2 a persona). I piatti al kg vengono pesati e mostrati al tavolo prima della cottura.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 text-sm font-semibold">
              <Info size={14} className="text-red-400" /> Taglio al kg = min. indicato
            </div>
            <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 text-sm font-semibold">
              <Star size={14} className="text-yellow-400" fill="currentColor" /> I tag linkano alla scheda del piatto
            </div>
          </div>
        </motion.div>
      </div>

      {/* Sticky section nav */}
      <div className="sticky top-[65px] z-40 bg-white border-b border-gray-200 shadow-sm overflow-x-auto">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex gap-1 py-2 min-w-max">
            {SECTION_ANCHORS.map(s => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${
                  activeSection === s.id
                    ? 'bg-red-600 text-white'
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-20">

        {/* ── ANTIPASTI ── */}
        <section id="antipasti">
          <SectionHeader icon={<UtensilsCrossed size={24} />} title="Antipasti" subtitle="Per iniziare con il piede giusto" />
          <div className="grid md:grid-cols-2 gap-x-12">
            <div>
              {MENU.antipasti.slice(0, 4).map((item, i) => (
                <React.Fragment key={i}><MenuItem item={item} /></React.Fragment>
              ))}
            </div>
            <div>
              {MENU.antipasti.slice(4).map((item, i) => (
                <React.Fragment key={i}><MenuItem item={item} /></React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* ── TAGLI NOBILI ── */}
        <section id="tagli-nobili" className="bg-black rounded-[2.5rem] p-10 md:p-14 -mx-0">
          <SectionHeader
            icon={<Beef size={24} />}
            title="Tagli Nobili"
            subtitle="Pesati e mostrati al tavolo prima della cottura. Prezzi al kg dove indicato."
            light
          />
          <div className="grid md:grid-cols-2 gap-4">
            {MENU.tagliNobili.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <NobleItem item={item} />
              </motion.div>
            ))}
          </div>
          <p className="text-white/30 text-xs mt-8 text-center font-semibold uppercase tracking-widest">
            La Fiorentina viene servita esclusivamente al sangue. Non accettiamo richieste di cottura oltre il medium-rare.
          </p>
        </section>

        {/* ── SECONDI ── */}
        <section id="secondi">
          <SectionHeader icon={<ChefHat size={24} />} title="Secondi di Carne" subtitle="Dal bancone alla brace, ogni giorno" />
          <div className="grid md:grid-cols-2 gap-x-12">
            <div>
              {MENU.secondi.slice(0, 4).map((item, i) => (
                <React.Fragment key={i}><MenuItem item={item} /></React.Fragment>
              ))}
            </div>
            <div>
              {MENU.secondi.slice(4).map((item, i) => (
                <React.Fragment key={i}><MenuItem item={item} /></React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* ── SPECIALITÀ ── */}
        <section id="specialita" className="bg-orange-50 rounded-[2.5rem] p-10 md:p-14">
          <SectionHeader icon={<Flame size={24} />} title="Specialità della Casa" subtitle="Le ricette del cuore, quelle per cui si torna" />
          <div className="grid md:grid-cols-2 gap-x-12">
            <div>
              {MENU.specialita.slice(0, 3).map((item, i) => (
                <React.Fragment key={i}><MenuItem item={item} /></React.Fragment>
              ))}
            </div>
            <div>
              {MENU.specialita.slice(3).map((item, i) => (
                <React.Fragment key={i}><MenuItem item={item} /></React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTORNI + PANE ── */}
        <section id="contorni">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <SectionHeader icon={<Salad size={24} />} title="Contorni" subtitle="Tutti preparati al momento" />
              {MENU.contorni.map((item, i) => (
                <React.Fragment key={i}><MenuItem item={item} /></React.Fragment>
              ))}
            </div>
            <div>
              <SectionHeader icon={<UtensilsCrossed size={24} />} title="Pane e Focacce" />
              {MENU.pane.map((item, i) => (
                <React.Fragment key={i}><MenuItem item={item} /></React.Fragment>
              ))}

              {/* Coperto note */}
              <div className="mt-8 bg-gray-50 rounded-2xl p-5 border border-gray-200">
                <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Coperto</p>
                <p className="font-bold text-gray-800">€2,00 a persona</p>
                <p className="text-sm text-gray-500 mt-1">Include il cestino del pane, acqua di cortesia e coperti.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── VINI ── */}
        <section id="vini">
          <SectionHeader icon={<Wine size={24} />} title="Carta dei Vini" subtitle="Solo produttori italiani, selezione stagionale" />
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                <span className="w-5 h-0.5 bg-red-500 inline-block" />
                Al Calice
              </h3>
              {MENU.viniCalice.map((item, i) => (
                <React.Fragment key={i}><WineCaliceItem item={item} /></React.Fragment>
              ))}
            </div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                <span className="w-5 h-0.5 bg-red-500 inline-block" />
                In Bottiglia
              </h3>
              {MENU.viniBottiglia.map((item, i) => (
                <React.Fragment key={i}><WineBottleItem item={item} /></React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* ── BEVANDE ── */}
        <section id="bevande" className="bg-gray-900 rounded-[2.5rem] p-10 md:p-14">
          <SectionHeader icon={<Droplets size={24} />} title="Acqua e Bevande" light />
          <div className="grid md:grid-cols-2 gap-x-12">
            <div>
              {MENU.acqua.slice(0, 6).map((item, i) => (
                <div key={i} className="flex items-start justify-between gap-4 py-3.5 border-b border-white/10 last:border-0">
                  <div className="flex-1">
                    <p className="font-bold text-white">{item.name}</p>
                    {item.desc && <p className="text-xs text-white/40">{item.desc}</p>}
                    {item.note && <p className="text-xs text-white/40 font-semibold">{item.note}</p>}
                  </div>
                  <span className="font-black text-white shrink-0">€{item.price}</span>
                </div>
              ))}
            </div>
            <div>
              {MENU.acqua.slice(6).map((item, i) => (
                <div key={i} className="flex items-start justify-between gap-4 py-3.5 border-b border-white/10 last:border-0">
                  <div className="flex-1">
                    <p className="font-bold text-white">{item.name}</p>
                    {item.desc && <p className="text-xs text-white/40">{item.desc}</p>}
                    {item.note && <p className="text-xs text-white/40 font-semibold">{item.note}</p>}
                  </div>
                  <span className="font-black text-white shrink-0">€{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── DOLCI ── */}
        <section id="dolci">
          <SectionHeader icon={<Coffee size={24} />} title="Dolci" subtitle="Il finale che merita la serata" />
          <div className="grid md:grid-cols-2 gap-x-12">
            <div>
              {MENU.dolci.slice(0, 3).map((item, i) => (
                <React.Fragment key={i}><MenuItem item={item} /></React.Fragment>
              ))}
            </div>
            <div>
              {MENU.dolci.slice(3).map((item, i) => (
                <React.Fragment key={i}><MenuItem item={item} /></React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* Allergens note */}
        <div className="border border-gray-200 rounded-2xl p-6 text-center">
          <p className="text-sm text-gray-400 leading-relaxed">
            <span className="font-bold text-gray-600">Allergeni</span> — Informare il personale di eventuali allergie o intolleranze alimentari prima di ordinare.
            Il nostro staff è a disposizione per guidarvi nella scelta. Alcuni piatti contengono glutine, latticini, uova, soia e frutta a guscio.
          </p>
        </div>

      </div>

      {/* CTA */}
      <section className="py-20 bg-black text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <div className="flex justify-center mb-5">
            {[1,2,3,4,5].map(i => <Star key={i} size={18} fill="currentColor" className="text-yellow-400" />)}
          </div>
          <h2 className="text-5xl font-display font-black tracking-tighter mb-5 leading-tight">
            Pronti a <span className="text-red-500">ordinare?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">Prenota il tuo tavolo e assicurati il taglio del giorno.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/prenota" className="bg-red-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-red-700 hover:scale-105 transition-all shadow-lg flex items-center justify-center gap-3">
              Prenota Ora <ArrowRight size={20} />
            </Link>
            <Link to="/contatti" className="border-2 border-white/30 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-black transition-all">
              Contattaci
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
