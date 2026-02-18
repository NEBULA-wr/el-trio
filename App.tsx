import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Music, BookOpen, Star, Mic2, Disc, Sparkles, Video, Camera, Zap, CloudRain, ArrowRight, Play, Pause, Quote, PenTool, MessageCircle, Film, Image as ImageIcon, StickyNote, Coffee, Shirt,  Palette, CameraIcon, CheckCircle2, ThumbsUp, Sun, Smile, Cloud, Feather, Crown, ChevronDown } from 'lucide-react';

import FloatingHearts from './components/FloatingHearts';
import MusicPlayer from './components/MusicPlayer';
import Roulette from './components/Roulette';

// ----- GESTIÓN DE ASSETS (Imágenes Locales) -----
// Función helper para cargar imágenes/videos locales y asegurar que Vite los incluya en el build.
// Esto soluciona el problema de que no se vean en Netlify.
const getAssetUrl = (filename: string) => {
  return new URL(`./${filename}`, import.meta.url).href;
};

// Generamos las URLs para las 22 fotos principales
const SHARED_PHOTOS = Array.from({ length: 22 }).map((_, i) => getAssetUrl(`${i + 1}.jpeg`));

type TabType = 'home' | 'gilbeny' | 'anyari' | 'nayelin';

// Helper para detectar si es video (ahora revisa la extensión en la URL generada)
const isVideoFile = (src: string) => {
    const lower = src.toLowerCase();
    return lower.includes('.mp4') || lower.includes('.webm');
};

// Componente Polaroid Mejorado (Soporta Videos)
const Polaroid = ({ src, caption, rotate = 0, x = 0, y = 0, scale = 1, delay = 0, className="", zIndex=1 }: { src: string, caption?: string, rotate?: number, x?: number | string, y?: number | string, scale?: number, delay?: number, className?: string, zIndex?: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0, y: -500 }}
    animate={{ opacity: 1, scale: scale, rotate: rotate, left: x, top: y, y: 0 }}
    transition={{ duration: 1.2, delay: delay, type: "spring", bounce: 0.4 }}
    whileHover={{ scale: 1.2, rotate: 0, zIndex: 100, transition: { duration: 0.2 } }}
    drag
    dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
    className={`absolute bg-white p-2 pb-8 shadow-[0_4px_15px_rgb(0,0,0,0.15)] border border-gray-100 cursor-grab active:cursor-grabbing w-32 md:w-40 ${className}`}
    style={{ position: 'absolute', zIndex }}
  >
    <div className="w-full aspect-[4/5] overflow-hidden bg-gray-100 filter contrast-[0.95] brightness-[1.05]">
      {isVideoFile(src) ? (
        <video src={src} className="w-full h-full object-cover" autoPlay muted loop playsInline />
      ) : (
        <img src={src} className="w-full h-full object-cover pointer-events-none" alt="Memory" onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/300x400?text=Foto+No+Encontrada'; }} />
      )}
    </div>
    {caption && (
      <div className="absolute bottom-2 left-0 w-full text-center px-1">
        <p className="font-hand text-gray-600 text-[10px] md:text-sm leading-none truncate">{caption}</p>
      </div>
    )}
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 md:w-16 h-5 bg-yellow-100/60 rotate-1 backdrop-blur-[1px] shadow-sm"></div>
  </motion.div>
);

const App: React.FC = () => {
  const [entered, setEntered] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('home');

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!entered) {
    return (
      <div className="h-screen w-full bg-slate-900 flex flex-col items-center justify-center text-center p-4 relative overflow-hidden">
        {/* Fondo animado simple si no hay textura */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="z-10 bg-white/5 backdrop-blur-md p-10 rounded-2xl border border-white/10 max-w-xl"
        >
          <h1 className="text-6xl md:text-7xl font-marker text-white mb-4 tracking-wider">PARA ELLAS</h1>
          <div className="h-1 w-20 bg-pink-500 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg font-sans mb-8 font-light">
            Algo especial para mis personas favoritas.<br/>
            (Sí, me tomé el tiempo de hacer esto).
          </p>
          <button
            onClick={() => setEntered(true)}
            className="group relative px-8 py-3 bg-white text-black font-bold text-lg tracking-widest uppercase hover:bg-pink-500 hover:text-white transition-all duration-300"
          >
             ENTRAR
             <span className="absolute -bottom-2 -right-2 w-full h-full border-2 border-pink-500 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform"></span>
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-1000 overflow-x-hidden relative
      ${activeTab === 'home' ? 'bg-[#e0e0e0]' : ''}
      ${activeTab === 'gilbeny' ? 'bg-[#cce3fd]' : ''}
      ${activeTab === 'anyari' ? 'bg-[#0f172a]' : ''}
      ${activeTab === 'nayelin' ? 'bg-[#000000]' : ''}
    `}>
      
      <div className="fixed inset-0 pointer-events-none opacity-5 bg-[url('https://www.transparenttextures.com/patterns/paper.png')] z-50"></div>
      
      <MusicPlayer isPlaying={entered} activeTab={activeTab} />

      <nav className="fixed top-6 right-6 z-[60] flex gap-2">
        {[
          { id: 'home', icon: <Heart size={18} />, label: '' },
          { id: 'gilbeny', icon: <Disc size={18} />, label: 'Gilbeny' },
          { id: 'anyari', icon: <Star size={18} />, label: 'Mi Amor' },
          { id: 'nayelin', icon: <Zap size={18} />, label: 'Nayelin' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id as TabType)}
            className={`px-4 py-2 rounded-full font-bold font-sans text-sm transition-all flex items-center gap-2 shadow-lg backdrop-blur-sm border ${
              activeTab === tab.id
                ? 'bg-white text-black border-transparent scale-105'
                : 'bg-black/40 text-white border-white/20 hover:bg-black/60'
            }`}
          >
            {tab.icon}
            {tab.label && <span className="hidden md:inline">{tab.label}</span>}
          </button>
        ))}
      </nav>

      <main className="relative z-10 w-full min-h-screen">
        <AnimatePresence mode="wait">
          
          {/* --- HOME: SCATTERED PHOTOS (FULL SCREEN) --- */}
          {activeTab === 'home' && (
            <motion.div
              key="home"
              className="w-full relative min-h-screen flex flex-col items-center pt-20 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
               {/* TITLE - TOP CENTER */}
               <div className="z-30 text-center relative mb-4 w-full max-w-4xl mx-auto px-4 mt-10">
                    <motion.h2 
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-6xl md:text-9xl font-marker text-gray-800 tracking-tighter drop-shadow-xl relative z-40"
                    >
                    EL TRÍO <span className="text-pink-600 text-5xl md:text-7xl align-top">+YO</span>
                    </motion.h2>
                    <p className="font-hand text-xl md:text-2xl text-gray-600 mt-2 bg-white/90 inline-block px-6 py-2 -rotate-1 shadow-md relative z-40 border border-gray-200">
                      "............... 2 años de estres con un grupo de mongalas y el "Principe Encantador" "
                    </p>
                </div>

               {/* PHOTO SCATTER - ROOT IMAGES */}
              <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-auto">
                {/* Distribución de 22 imágenes usando getAssetUrl */}
                <Polaroid src={getAssetUrl('1.jpeg')}  rotate={-12} x="4%"  y="6%"  caption="2025"       delay={0.05} zIndex={5} />
                <Polaroid src={getAssetUrl('2.jpeg')}  rotate={14}  x="14%" y="18%" caption="Risas"      delay={0.12} zIndex={6} />
                <Polaroid src={getAssetUrl('3.jpeg')}  rotate={-8}  x="28%" y="8%"  caption="Locuras"    delay={0.18} zIndex={7} />
                <Polaroid src={getAssetUrl('4.jpeg')}  rotate={22}  x="42%" y="12%" caption="Favs"       delay={0.24} zIndex={8} />

                <Polaroid src={getAssetUrl('5.jpeg')}  rotate={-20} x="58%" y="6%"  caption="Cumple"     delay={0.30} zIndex={6} />
                <Polaroid src={getAssetUrl('6.jpeg')}  rotate={6}   x="74%" y="14%" caption="Comida"     delay={0.36} zIndex={7} />
                <Polaroid src={getAssetUrl('7.jpeg')}  rotate={-10} x="88%" y="6%"  caption="Random"     delay={0.42} zIndex={9} />
                <Polaroid src={getAssetUrl('8.jpeg')}  rotate={18}  x="92%" y="30%" caption="Fiesta"     delay={0.48} zIndex={8} />

                <Polaroid src={getAssetUrl('9.jpeg')}  rotate={-6}  x="10%" y="36%" caption="Ayer"       delay={0.54} zIndex={4} />
                <Polaroid src={getAssetUrl('10.jpeg')} rotate={11}  x="24%" y="28%" caption="Hoy"        delay={0.60} zIndex={5} />
                <Polaroid src={getAssetUrl('11.jpeg')} rotate={-18} x="38%" y="44%" caption="Locas"      delay={0.66} zIndex={7} />
                <Polaroid src={getAssetUrl('12.jpeg')} rotate={8}   x="52%" y="34%" caption="Cine"       delay={0.72} zIndex={6} />

                <Polaroid src={getAssetUrl('13.jpeg')} rotate={-16} x="66%" y="46%" caption="Siempre"    delay={0.78} zIndex={8} />
                <Polaroid src={getAssetUrl('14.jpeg')} rotate={4}   x="80%" y="36%" caption="Mongolas"   delay={0.84} zIndex={7} />
                <Polaroid src={getAssetUrl('15.jpeg')} rotate={-26} x="6%"  y="64%" caption="Vibes"      delay={0.90} zIndex={6} />
                <Polaroid src={getAssetUrl('16.jpeg')} rotate={26}  x="20%" y="62%" caption="TBT"        delay={0.96} zIndex={9} />

                <Polaroid src={getAssetUrl('11.jpeg')} rotate={-14} x="34%" y="72%" caption="Recuerdos"  delay={1.02} zIndex={5} />
                <Polaroid src={getAssetUrl('16.jpeg')} rotate={10}  x="48%" y="56%" caption="Magia"      delay={1.08} zIndex={6} />
                <Polaroid src={getAssetUrl('9.jpeg')} rotate={-22} x="62%" y="72%" caption="Aventuras"  delay={1.14} zIndex={7} />
                <Polaroid src={getAssetUrl('10.jpeg')} rotate={20}  x="76%" y="62%" caption="Noches"     delay={1.20} zIndex={8} />

                <Polaroid src={getAssetUrl('6.jpeg')} rotate={-9}  x="88%" y="78%" caption="Sonrisas"   delay={1.26} zIndex={6} />
                <Polaroid src={getAssetUrl('2.jpeg')} rotate={12}  x="50%" y="82%" caption="Siempre+"    delay={1.32} zIndex={9} />
              </div>

              <div className="fixed bottom-10 left-4 md:left-10 z-[60] scale-75 md:scale-100 origin-bottom-left">
                 <Roulette />
              </div>
            </motion.div>
          )}

          {/* --- GILBENY (PROFESSIONAL ETHERIAL THEME - CELESTE & LILA) --- */}
          {activeTab === 'gilbeny' && (
            <motion.div
              key="gilbeny"
              className="w-full text-slate-800"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Dynamic Background */}
              <div className="fixed inset-0 z-0 bg-gradient-to-br from-sky-300 via-purple-300 to-indigo-300">
                  <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-sky-200 rounded-full mix-blend-overlay filter blur-[100px] opacity-60 animate-float"></div>
                  <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-200 rounded-full mix-blend-overlay filter blur-[120px] opacity-60 animate-float" style={{ animationDelay: '2s' }}></div>
              </div>

              {/* HERO SECTION */}
              <section className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center z-10">
                 <motion.div 
                   initial={{ scale: 0.9, opacity: 0 }}
                   animate={{ scale: 1, opacity: 1 }}
                   transition={{ duration: 1 }}
                   className="relative"
                 >
                    {/* Floating Icons */}
                    <div className="absolute -top-12 left-0 animate-bounce text-purple-600 opacity-60"><Cloud size={40} /></div>
                    <div className="absolute top-0 -right-10 animate-bounce text-sky-600 opacity-60" style={{ animationDelay: '0.5s' }}><Feather size={32} /></div>

                    <h2 className="text-[15vw] md:text-[12rem] font-serif font-bold text-white leading-none tracking-tighter drop-shadow-[0_10px_20px_rgba(107,33,168,0.2)] mix-blend-overlay">
                        GILBENY
                    </h2>
                    <h2 className="text-[15vw] md:text-[12rem] font-serif font-bold text-white leading-none tracking-tighter absolute top-0 left-0 blur-sm opacity-50 pointer-events-none">
                        GILBENY
                    </h2>
                 </motion.div>
                 
                 <motion.div 
                   initial={{ y: 20, opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   transition={{ delay: 0.5 }}
                   className="mt-8 bg-white/30 backdrop-blur-md border border-white/40 px-8 py-4 rounded-full shadow-lg flex items-center gap-3"
                 >
                    <BookOpen size={20} className="text-purple-700" />
                    <span className="font-sans font-semibold tracking-[0.2em] text-purple-900 uppercase text-xs md:text-sm">La Soñadora • The Reader</span>
                    <Music size={20} className="text-sky-700" />
                 </motion.div>

                 <div className="absolute bottom-10 animate-bounce">
                    <ChevronDown className="text-white opacity-70" size={40} />
                 </div>
              </section>

              {/* CONTENIDO PRINCIPAL */}
              <section className="relative z-10 py-20 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
                  
                  {/* BIBLIOTECA - Reutilizando imágenes locales */}
                  <div className="bg-white/40 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-10 shadow-[0_8px_32px_0_rgba(31,38,135,0.1)] border border-white/60 group hover:bg-white/50 transition-all duration-500">
                      <div className="flex items-center justify-between mb-8">
                          <div>
                              <h3 className="text-3xl font-serif font-bold text-slate-800">Su Biblioteca</h3>
                              <p className="text-sky-700 font-medium text-sm mt-1">Donde viven sus historias</p>
                          </div>
                          <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center text-sky-600 group-hover:scale-110 transition-transform"><BookOpen /></div>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                          {/* Usamos imágenes usando getAssetUrl */}
                          {[17,18,19,20,21,22].map(i => (
                              <div key={i} className="aspect-[2/3] bg-gradient-to-br from-sky-50 to-white rounded-xl overflow-hidden shadow-sm border border-white hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                                  <img 
                                    src={getAssetUrl(`${i}.jpeg`)} 
                                    className="w-full h-full object-cover opacity-90 hover:opacity-100 mix-blend-multiply" 
                                    alt="Book" 
                                    onError={(e) => { (e.target as HTMLImageElement).src = `https://picsum.photos/id/${220+i}/200/300`; }}
                                  />
                              </div>
                          ))}
                      </div>
                  </div>

                  {/* ERAS */}
                  <div className="bg-white/40 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-10 shadow-[0_8px_32px_0_rgba(31,38,135,0.1)] border border-white/60 group hover:bg-white/50 transition-all duration-500">
                      <div className="flex items-center justify-between mb-8">
                          <div>
                              <h3 className="text-3xl font-serif font-bold text-slate-800">Top Eras</h3>
                              <p className="text-purple-700 font-medium text-sm mt-1">El soundtrack de su vida</p>
                          </div>
                          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform"><Disc /></div>
                      </div>
                      <div className="space-y-4">
                          {[
                            { title: "You Belong With Me", album: "Fearless", vibe: "Siempre a tu lado", bg: "bg-sky-200/60", border: "border-sky-300", icon: "🤝", message: "Te la dedico para recordarte que cuentas conmigo, pase lo que pase." },
                            { title: "Enchanted", album: "Speak Now", vibe: "Admiración", bg: "bg-purple-200/60", border: "border-purple-300", icon: "✨", message: "Porque me gusta cómo eres y disfruto pasar tiempo contigo." },
                            { title: "Shake It Off", album: "1989", vibe: "Libre y alegre", bg: "bg-yellow-200/60", border: "border-yellow-300", icon: "💃", message: "Para que recuerdes sacarte de encima lo negativo y seguir con ánimo." },
                            { title: "Long Live", album: "Speak Now", vibe: "Recuerdos", bg: "bg-pink-100/60", border: "border-pink-300", icon: "🏆", message: "Un tema para celebrar lo que hemos vivido y lo que queda por venir." },
                            { title: "Begin Again", album: "Red", vibe: "Nuevos comienzos", bg: "bg-green-100/60", border: "border-green-300", icon: "🌱", message: "Por las nuevas etapas: que siempre haya ganas de empezar de nuevo." }
                          ].map((song, idx) => (
                            <div key={idx} className={`flex items-start gap-4 p-4 rounded-2xl border ${song.border} ${song.bg} transition-transform hover:scale-[1.02]`}>
                              <div className="text-2xl mt-1">{song.icon}</div>
                              <div>
                                <h4 className="font-bold text-slate-800 font-serif">{song.title} <span className="text-xs font-bold text-slate-500">· {song.album}</span></h4>
                                <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">{song.vibe}</p>
                                <p className="mt-2 text-sm text-slate-700">Por qué te la dedico: {song.message}</p>
                              </div>
                            </div>
                          ))}
                      </div>
                  </div>

                  {/* SPOTLIGHT */}
                  <div className="md:col-span-2 bg-gradient-to-r from-sky-100/40 to-purple-100/40 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-12 shadow-[0_8px_32px_0_rgba(31,38,135,0.1)] border border-white/70">
                      <div className="flex flex-col md:flex-row items-center gap-10">
                          <div className="w-full md:w-1/2 relative">
                               <div className="absolute inset-0 bg-gradient-to-tr from-sky-400 to-purple-400 rounded-2xl transform rotate-3 scale-[1.02] opacity-50 blur-sm"></div>
                               <div className="bg-white p-2 shadow-xl rounded-2xl relative transform hover:rotate-0 transition-transform duration-500">
                                   <img 
                                      src={getAssetUrl('23.jpeg')} 
                                      className="w-full rounded-xl grayscale-[10%] hover:grayscale-0 transition-all" 
                                      alt="Memory" 
                                      onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/id/338/600/600'; }}
                                   />
                               </div>
                          </div>
                          <div className="w-full md:w-1/2"> 
                               <div className="flex items-center gap-2 mb-4">
                                   <Sparkles size={18} className="text-purple-600"/>
                                   <span className="text-purple-800 font-bold tracking-widest text-xs uppercase">Chopa Memory</span>
                               </div>
                               <h3 className="text-4xl md:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-700 to-purple-700 mb-6">
                                   Una foto que nos une 
                               </h3>
                               <p className="font-hand text-xl text-slate-700 leading-relaxed relative z-10">
                                   <span className="absolute -left-4 -top-4 text-6xl text-purple-200 font-serif -z-10">"</span>
                                   Esta foto representa perfectamente nuestra amistad. Risas, colores y momentos que parecen sacados de una película , sobre todo la diferencia de color que tenemos. 
                                   Quizas no tenemos miles de recuerdo o no somos los mejores amigos pero si me divierto contigo y te quiero mucho a su forma.  
                               </p>
                          </div>
                      </div>
                  </div>
              </section>

              {/* CARTA FINAL */}
              <section className="relative z-10 py-20 px-6">
                  <div className="max-w-2xl mx-auto bg-[#fffdf5] p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] rounded-sm rotate-1 relative border-t-8 border-purple-300">
                       <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-32 h-8 bg-sky-200/50 rotate-1 backdrop-blur-sm"></div>
                       <div className="flex justify-center gap-4 mb-6">
                           <Star className="text-sky-400 fill-sky-100" />
                           <Star className="text-purple-400 fill-purple-100 relative -top-4" />
                           <Star className="text-sky-400 fill-sky-100" />
                       </div>
                       <h4 className="text-center font-bold text-slate-800 uppercase tracking-[0.3em] text-sm mb-8">Para Gilbeny</h4>
                       <p className="text-center font-hand text-2xl leading-[1.8] text-slate-700">
                           Seguro no siempre tendrás agua en tu casa, pero nunca, nunca te faltará quien te lo recuerde cada día que llueva, nieve o salga el sol. Es un privilegio tenerme.
                       </p>
                       <div className="mt-8 text-center">
                           <p className="font-marker text-purple-500 text-xl">- Tu Amigo "Casi el mejor"</p>
                       </div>
                  </div>
              </section>
            </motion.div>
          )}

          {/* --- ANYARI --- */}
          {activeTab === 'anyari' && (
            <motion.div
              key="anyari"
              className="w-full text-blue-50 bg-[#0f172a]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* HERO */}
              <section className="min-h-screen flex flex-col items-center justify-center p-4 relative">
                  <div className="bg-[#1e293b] p-8 md:p-16 rounded-[2rem] border-2 border-blue-900/50 max-w-5xl w-full shadow-2xl relative overflow-hidden z-10 flex flex-col md:flex-row gap-10 items-center">
                      <div className="w-full md:w-1/2 space-y-6 relative z-10">
                          <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider inline-block mb-2">MI AMOR</span>
                          <h1 className="text-6xl md:text-8xl font-marker text-white leading-none">ANYARI</h1>
                          <p className="text-slate-300 text-lg font-hand leading-relaxed italic border-l-4 border-blue-500 pl-4 my-6">
                              "Como dice Morat: 'No se va, no se va, no se va...' y yo tampoco me voy a ir. Eres mi lugar favorito."
                          </p>
                          <button className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-blue-50 transition-colors shadow-lg">
                              <Play size={20} fill="currentColor" /> Nuestra Playlist
                          </button>
                      </div>
                      
                      <div className="w-full md:w-1/2 flex justify-center relative">
                          <div className="relative bg-white p-2 pb-10 shadow-2xl rotate-2 w-64 md:w-80">
                              <img 
                                src={getAssetUrl('29.jpeg')} 
                                className="w-full h-auto object-cover grayscale-[20%]" 
                                alt="Anyari" 
                                onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/id/349/500/600'; }}
                              />
                              <div className="absolute bottom-3 right-4 bg-yellow-400 text-black px-2 py-1 font-bold text-xs uppercase transform -rotate-2">TÚ Y YO ❤️</div>
                          </div>
                      </div>
                  </div>
              </section>

              {/* FILM STRIP CAROUSEL */}
              <section className="py-24 bg-[#0a0f1c] overflow-hidden relative">
                  <div className="absolute top-0 w-full h-8 bg-black flex justify-between px-2 overflow-hidden z-20 border-b border-gray-800">
                      {Array.from({length: 40}).map((_,i) => (
                        <div key={`top-${i}`} className="w-4 h-6 bg-white rounded-sm mt-1"></div>
                      ))}
                  </div>

                  <h3 className="text-4xl font-marker text-center mb-12 text-blue-200 tracking-wider">Nuestra Película</h3>
                  
                  <div className="relative w-full overflow-hidden py-10">
                      <div className="flex whitespace-nowrap animate-marquee items-center">
                          {[...Array(2)].map((_, loopIdx) => (
                              <div key={loopIdx} className="flex gap-8 mx-4">
                                  {/* Usamos imágenes del 24 al 33 repetidas */}
                                  {[24,25,26,27,28,30,31,32,33].map((i) => (
                                      <div key={i} className="w-72 h-96 flex-shrink-0 bg-white p-3 pb-12 rounded-sm shadow-[0_0_20px_rgba(255,255,255,0.1)] transform hover:scale-105 transition-transform duration-300 relative">
                                          <img 
                                            src={getAssetUrl(`${i}.jpeg`)} 
                                            className="w-full h-full object-cover filter sepia-[0.3]" 
                                            alt="Recuerdo" 
                                            onError={(e) => { (e.target as HTMLImageElement).src = `https://picsum.photos/id/${150+i}/400/600`; }}
                                          />
                                          <p className="absolute bottom-3 left-0 w-full text-center font-mono text-xs text-gray-500">SCENE_0{i} // LOVE</p>
                                      </div>
                                  ))}
                              </div>
                          ))}
                      </div>
                  </div>

                  <div className="absolute bottom-0 w-full h-8 bg-black flex justify-between px-2 overflow-hidden z-20 border-t border-gray-800">
                       {Array.from({length: 40}).map((_,i) => (
                        <div key={`bot-${i}`} className="w-4 h-6 bg-white rounded-sm mt-1"></div>
                      ))}
                  </div>

                  <style>{`
                    @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
                    .animate-marquee { animation: marquee 50s linear infinite; }
                  `}</style>
              </section>

              {/* SECTIONS */}
              <section className="py-20 px-6 bg-slate-900">
                  <div className="max-w-6xl mx-auto">
                      <h3 className="text-3xl font-serif text-center mb-16 text-white italic">¿Por qué te quiero?</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          <div className="bg-slate-800 p-8 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-colors text-center group">
                              <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                  <Smile className="text-blue-300" size={32} />
                              </div>
                              <h4 className="text-xl font-bold text-white mb-2">Tu Sonrisa</h4>
                              <p className="text-blue-200 font-hand text-lg">"Porque tienes la capacidad de iluminar mi día entero con un solo gesto."</p>
                          </div>

                          <div className="bg-slate-800 p-8 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-colors text-center group">
                              <div className="w-16 h-16 bg-pink-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                  <Heart className="text-pink-300" size={32} />
                              </div>
                              <h4 className="text-xl font-bold text-white mb-2">Tu Corazón</h4>
                              <p className="text-blue-200 font-hand text-lg">"Por lo noble que eres y cómo te preocupas por las personas que amas."</p>
                          </div>

                          <div className="bg-slate-800 p-8 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-colors text-center group">
                              <div className="w-16 h-16 bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                  <Sun className="text-yellow-300" size={32} />
                              </div>
                              <h4 className="text-xl font-bold text-white mb-2">Tu Energía</h4>
                              <p className="text-blue-200 font-hand text-lg">"Haces que hasta los días aburridos se sientan como una aventura."</p>
                          </div>
                      </div>
                  </div>
              </section>

              <section className="py-20 px-6 bg-[#0f172a]">
                  <div className="max-w-4xl mx-auto bg-white/5 p-10 rounded-3xl backdrop-blur-sm border border-white/10">
                       <h3 className="text-3xl font-marker text-blue-300 mb-8 flex items-center gap-3">
                           <CheckCircle2 /> Razones por las que te elijo
                       </h3>
                       <div className="space-y-6">
                           {[
                               "Porque me das paz cuando todo es un caos.",
                               "Porque entiendes mis chistes malos sin juzgarme.",
                               "Porque me impulsas a ser mejor persona.",
                               "Porque eres mi mejor amiga y mi amor al mismo tiempo.",
                               "Porque contigo el silencio es cómodo.",
                               "Por la forma en que me miras."
                           ].map((text, idx) => (
                               <motion.div 
                                  initial={{ opacity: 0, x: -20 }}
                                  whileInView={{ opacity: 1, x: 0 }}
                                  transition={{ delay: idx * 0.1 }}
                                  key={idx} 
                                  className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl border-l-4 border-blue-500"
                               >
                                   <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-xs text-white font-bold shrink-0">{idx+1}</div>
                                   <p className="font-hand text-xl text-white">{text}</p>
                               </motion.div>
                           ))}
                       </div>
                  </div>
              </section>

              <section className="py-20 pb-32 px-4 flex justify-center bg-[#0b1120]">
                  <div className="bg-[#fffdf0] text-gray-800 p-8 md:p-12 max-w-2xl w-full shadow-xl relative transform hover:scale-[1.01] transition-transform" style={{ backgroundImage: 'linear-gradient(#e1e1e1 1px, transparent 1px)', backgroundSize: '100% 2em' }}>
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-6 bg-blue-200/50 -rotate-1"></div>
                      <PenTool className="text-blue-500 mb-6" />
                      <h4 className="font-serif font-bold text-2xl mb-6">Para mi niña:</h4>
                      <p className="font-hand text-xl md:text-2xl leading-[2em] text-gray-700">
                          Estos dos años han sido una montaña rusa, pero no me bajaría por nada del mundo. 
                          Gracias por ser tú, por quererme y por dejarme quererte. 
                          Eres increíble, Anyari. Nunca lo olvides.
                          <br/><br/>
                          Te amo muchisimo.
                      </p>
                      <div className="mt-8 text-right">
                          <p className="font-marker text-blue-600 mt-2 text-xl">- Tu Ex, lamentablemente</p>
                      </div>
                  </div>
              </section>
            </motion.div>
          )}

          {/* --- NAYELIN (BLACK & LILAC - DARK LUXURY THEME) --- */}
          {activeTab === 'nayelin' && (
            <motion.div
              key="nayelin"
              className="w-full text-white bg-black"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* HERO */}
              <section className="min-h-[70vh] flex flex-col items-center justify-center p-6 relative overflow-hidden text-center">
                 {/* Glow Background */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-900/30 blur-[100px] rounded-full pointer-events-none"></div>
                 
                 <div className="z-10 relative">
                     <div className="flex items-center justify-center gap-3 mb-8">
                         <Crown className="text-purple-500 animate-pulse" />
                         <span className="text-purple-400 uppercase tracking-[0.5em] text-xs font-bold">The Authentic Soul</span>
                         <Crown className="text-purple-500 animate-pulse" />
                     </div>
                     <h1 className="text-7xl md:text-9xl font-serif text-white tracking-tighter mb-4 drop-shadow-[0_0_25px_rgba(168,85,247,0.6)]">
                         NAYE<span className="text-purple-500">LIN</span>
                     </h1>
                     <p className="text-gray-400 font-light text-xl italic max-w-md mx-auto border-t border-purple-900 pt-6 mt-6">
                         "Donde la oscuridad brilla mas que la luz, ahí es donde te encuentro."
                     </p>
                 </div>
              </section>

              {/* CONTENT SECTIONS - DARK VOGUE STYLE */}
              <section className="py-20 px-6 max-w-6xl mx-auto space-y-20">
                  
                  {/* CUALIDADES - Clean Dark Grid */}
                  <div className="grid md:grid-cols-2 gap-12 items-center">
                      <div className="order-2 md:order-1">
                           <div className="border-l-2 border-purple-500 pl-6 mb-8">
                               <h3 className="text-4xl font-serif text-white mb-2">Esencia Pura</h3>
                               <p className="text-purple-400 text-sm uppercase tracking-widest">Lo que te hace única</p>
                           </div>
                           <p className="text-gray-400 text-lg mb-8 font-light leading-relaxed">
                               Más allá del estilo, lo que define a Nayelin es su esencia, como eres de loca delante de la gente. 
                               
                           </p>
                           <div className="grid grid-cols-2 gap-4">
                               <div className="p-4 border border-zinc-800 hover:border-purple-500 transition-colors duration-300">
                                   <Star className="text-purple-500 mb-2" size={20}/>
                                   <h4 className="font-serif text-lg">Bailes sexi</h4>
                               </div>
                               <div className="p-4 border border-zinc-800 hover:border-purple-500 transition-colors duration-300">
                                   <Heart className="text-purple-500 mb-2" size={20}/>
                                   <h4 className="font-serif text-lg">Los espagueti en los junte</h4>
                               </div>
                               <div className="p-4 border border-zinc-800 hover:border-purple-500 transition-colors duration-300">
                                   <Sun className="text-purple-500 mb-2" size={20}/>
                                   <h4 className="font-serif text-lg">Tus canciones de África</h4>
                               </div>
                               <div className="p-4 border border-zinc-800 hover:border-purple-500 transition-colors duration-300">
                                   <Sparkles className="text-purple-500 mb-2" size={20}/>
                                   <h4 className="font-serif text-lg">Tu personalidad</h4>
                               </div>
                           </div>
                      </div>
                      <div className="order-1 md:order-2 relative">
                          <div className="absolute inset-0 bg-purple-600 rotate-3 rounded-none opacity-20 z-0"></div>
                          <img 
                             src={getAssetUrl('12.jpeg')} 
                             className="relative z-10 w-full grayscale contrast-125 hover:grayscale-0 transition-all duration-700 shadow-2xl" 
                             alt="Portrait" 
                             onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/id/129/600/800'; }}
                          />
                      </div>
                  </div>

                  {/* ACCIONES - Minimal List */}
                  <div className="bg-[#050505] border-y border-zinc-900 py-16">
                       <h3 className="text-center text-3xl font-serif text-white mb-12">
                           <span className="border-b-2 border-purple-900 pb-2">Acciones que valen oro</span>
                       </h3>
                       <div className="grid md:grid-cols-3 gap-8 text-center">
                            {[
                                { title: "Multitodo", desc: "Sabes hacer de todo no hay algo que no te salga bien." },
                                { title: "Consejera", desc: "Tus palabras siempre llegan en el momento justo." },
                                { title: "Empatica", desc: "Haces que nadie se sienta excluido jamás." }
                            ].map((item, i) => (
                                <div key={i} className="group cursor-default">
                                    <div className="w-16 h-16 rounded-full border border-zinc-800 flex items-center justify-center mx-auto mb-6 text-purple-500 text-xl font-serif italic group-hover:bg-purple-900/20 group-hover:border-purple-500 transition-all">
                                        {i+1}
                                    </div>
                                    <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                                    <p className="text-gray-500 px-4">{item.desc}</p>
                                </div>
                            ))}
                       </div>
                  </div>

                  {/* SPOTLIGHT - Magazine Style */}
                  <div className="relative py-10">
                       <div className="absolute -left-10 top-0 text-[8rem] font-serif text-zinc-900 opacity-50 z-0 select-none">MOMENT</div>
                       <div className="relative z-10 flex flex-col md:flex-row gap-8 bg-[#0a0a0a] border border-zinc-800 p-8">
                           <div className="md:w-1/3">
                               <img 
                                 src={getAssetUrl('3.jpeg')} 
                                 className="w-full h-full object-cover filter grayscale" 
                                 alt="Memory" 
                                 onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/id/433/500/600'; }}
                               />
                           </div>
                           <div className="md:w-2/3 flex flex-col justify-center">
                               <h3 className="text-4xl font-serif text-white mb-6">Un Recuerdo Eterno</h3>
                               <p className="text-gray-400 font-light text-lg leading-relaxed mb-8">
                                   "Esta foto captura tu esencia. No necesitamos colores brillantes cuando tu personalidad ilumina todo. 
                                   Gracias por los dias que compartimos y por todos los que vendrán."
                               </p>
                               <div className="h-[1px] w-20 bg-purple-500"></div>
                           </div>
                       </div>
                  </div>

                  {/* MANIFIESTO - Elegant Text */}
                  <div className="text-center max-w-2xl mx-auto pt-10">
                      <Quote className="text-purple-900 mx-auto mb-6 rotate-180" size={40} />
                      <p className="font-serif text-2xl md:text-3xl text-gray-200 leading-normal mb-8">
                          "Nayelin, quizas no siempre nos hablemos o no tengamos tantas interacciones pero si te aprecio mucho aunque no sea tan claro al expresarlo, lo hago a mi modo pero no quita q lo haga."
                      </p>
                      <p className="text-purple-500 uppercase tracking-widest text-xs font-bold">- Para siempre -</p>
                  </div>

              </section>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;