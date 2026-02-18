import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Sun, Star } from 'lucide-react';

const options = [
  "Gilbeny no tiene agua en su casa",
  "Nayelin le corre a lo blanco",
  "Anyari parece una mata de coco",
  "Gilebeny se vaya ABC",
  "Gilbeny parece un block bailando",
  "Anyari comia tierra de chiquita",
  "baby calm down jajajajaja",
  "EL pelo de anyari parece una pelicula mala, porque la pausan",
  "Gilbeny tiene 3 pelos",
  "Nayelin le crece el pelo en diciembre y en enero se le va",
  "gilbeny parece diana de shuek un dia y en la noche no",
];

const Roulette: React.FC = () => {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const spinWheel = () => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    setResult(null);
    
    // Random rotation
    const randomSpins = 360 * (5 + Math.floor(Math.random() * 5));
    const randomDegree = Math.floor(Math.random() * 360);
    const totalRotation = rotation + randomSpins + randomDegree;
    
    setRotation(totalRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const normalizedAngle = totalRotation % 360;
      const segmentAngle = 360 / options.length;
      const index = Math.floor(((360 - normalizedAngle) % 360) / segmentAngle);
      setResult(options[index]);
    }, 3000);
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-2xl max-w-md mx-auto my-4 border border-gray-100 transform hover:scale-105 transition-transform duration-300 relative group">
      {/* Title Badge */}
      <div className="absolute -top-5 bg-gray-900 text-white font-bold px-6 py-2 rounded-full shadow-lg border-2 border-white flex items-center gap-2 z-20">
        <Sparkles size={16} className="text-yellow-400" /> Sacando trapitos al sol
      </div>
      
      <div className="relative w-64 h-64 mb-8 mt-4">
        {/* Pointer */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
            <div className="w-8 h-8 bg-white rotate-45 transform skew-x-12 shadow-lg border-r border-b border-gray-300"></div>
        </div>

        {/* Wheel Border/Glow */}
        <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-red-500 via-blue-500 to-black blur-md opacity-40 group-hover:opacity-70 transition-opacity"></div>

        <motion.div
          className="w-full h-full rounded-full border-[6px] border-white shadow-[inset_0_0_20px_rgba(0,0,0,0.2)] overflow-hidden relative"
          // Gradient logic: Black (Left/Nayelin), Blue (Middle/Anyari), Red (Right/Gilbeny)
          style={{ background: 'conic-gradient(from 270deg, #1a1a1a 0deg 120deg, #1e3a8a 120deg 240deg, #991b1b 240deg 360deg)' }}
          animate={{ rotate: rotation }}
          transition={{ duration: 3, ease: "circOut" }}
        >
          {/* Divider Lines */}
          {options.map((_, i) => (
             <div 
               key={i}
               className="absolute top-0 left-1/2 w-0.5 h-1/2 bg-white/30 origin-bottom"
               style={{ transform: `translateX(-50%) rotate(${i * (360 / options.length)}deg)` }}
             ></div>
          ))}

          {/* Dots */}
          {options.map((opt, i) => (
            <div 
              key={i}
              className="absolute w-full h-full text-center pt-3"
              style={{ 
                transform: `rotate(${i * (360 / options.length)}deg)`,
              }}
            >
              <span className="inline-block w-2 h-2 bg-white rounded-full shadow-sm"></span>
            </div>
          ))}

          {/* Center Hub */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg text-gray-800 text-[0.6rem] text-center font-bold border-4 border-gray-100 uppercase tracking-widest">
              Girar
            </div>
          </div>
        </motion.div>
      </div>

      <button
        onClick={spinWheel}
        disabled={isSpinning}
        className="px-8 py-3 bg-gray-900 text-white font-bold rounded-xl shadow-xl hover:bg-black transition-all disabled:opacity-50 text-sm tracking-widest uppercase border-b-4 border-gray-700 active:border-b-0 active:translate-y-1"
      >
        {isSpinning ? 'Girando...' : '¡Revelar!'}
      </button>

      {result && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6 p-4 bg-gray-50 rounded-xl border-l-4 border-pink-500 shadow-sm w-full text-center"
        >
          <p className="text-lg font-hand font-bold text-gray-800 leading-tight">{result}</p>
        </motion.div>
      )}
    </div>
  );
};

export default Roulette;