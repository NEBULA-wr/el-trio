import React, { useEffect, useRef } from 'react';

interface MusicPlayerProps {
  isPlaying: boolean;
  activeTab: 'home' | 'gilbeny' | 'anyari' | 'nayelin';
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ isPlaying, activeTab }) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  // CONFIGURACIÓN DE MÚSICA (ARCHIVOS EN LA RAÍZ)
  // Se asume extensión .mp3. Si son .wav u otro, cámbialo aquí.
  const tracks = {
    home: "/audio-gilbeny.mp3", // Usamos el de Gilbeny por defecto para Home, o cambia a "/home.mp3" si tienes uno
    gilbeny: "/audio-gilbeny.mp4", 
    anyari: "/audio-anyari.mp4", 
    nayelin: "/audio-naye.mp4" 
  };

  useEffect(() => {
    if (audioRef.current) {
      // Smooth transition logic
      const fadeOut = setInterval(() => {
        if (audioRef.current && audioRef.current.volume > 0.1) {
             audioRef.current.volume -= 0.1;
        } else {
             clearInterval(fadeOut);
             if(audioRef.current) {
                audioRef.current.pause();
                
                // Set new track
                audioRef.current.src = tracks[activeTab];
                audioRef.current.load();
                
                if (isPlaying) {
                    audioRef.current.volume = 1.0;
                    const playPromise = audioRef.current.play();
                    if (playPromise !== undefined) {
                        playPromise.catch(error => {
                            console.log("Error al reproducir audio (verifica que el archivo exista en la raíz):", error);
                        });
                    }
                }
             }
        }
      }, 50);

      return () => clearInterval(fadeOut);
    }
  }, [activeTab, isPlaying]);

  return (
    <div className="fixed bottom-4 right-4 z-[100] bg-white/80 backdrop-blur-md p-2 rounded-full shadow-lg border border-gray-200 group">
      <audio ref={audioRef} loop />
      {/* Visual Indicator */}
      <div className="flex items-center gap-2 px-2">
        <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-red-400'}`}></div>
        <span className="text-xs font-bold text-gray-500 hidden group-hover:block transition-all">
            {activeTab.toUpperCase()}
        </span>
      </div>
    </div>
  );
};

export default MusicPlayer;