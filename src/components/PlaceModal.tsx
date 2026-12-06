import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  MapPin,
  Heart,
  Clock,
  Ticket,
  Accessibility,
  Camera,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { ValencaPlace } from '../data/siteData';

interface PlaceModalProps {
  place: ValencaPlace | null;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
}

export const PlaceModal: React.FC<PlaceModalProps> = ({
  place,
  isFavorite,
  onToggleFavorite,
  onClose,
}) => {
  const [selectedPhoto, setSelectedPhoto] = useState<string>('');

  useEffect(() => {
    if (place) {
      setSelectedPhoto(place.image);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [place]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      {place && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0B1320]/80 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-place-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/12 bg-[#18273C] text-[#F1FAEE] shadow-2xl"
          >
            {/* Imagem principal */}
            <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-black">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedPhoto || place.image}
                  src={selectedPhoto || place.image}
                  alt={place.name}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#18273C] via-transparent to-black/40" />

              <div className="absolute top-4 right-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleFavorite(place.id)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white transition hover:bg-black/80 cursor-pointer"
                  aria-label={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
                >
                  <Heart
                    className={`h-4.5 w-4.5 ${
                      isFavorite ? 'fill-[#2A9D8F] text-[#2A9D8F]' : ''
                    }`}
                  />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white transition hover:bg-black/80 cursor-pointer"
                  aria-label="Fechar janela"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="absolute bottom-4 left-6 right-6">
                <span className="inline-block rounded-full bg-[#2A9D8F]/20 border border-[#2A9D8F]/40 px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-[#A8DADC] mb-2">
                  {place.categories[0]}
                </span>
                <h2
                  id="modal-place-title"
                  className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white"
                >
                  {place.name}
                </h2>
              </div>
            </div>

            {/* Galeria de miniaturas */}
            {place.gallery.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto px-6 pt-4 pb-1">
                {place.gallery.map((imgSrc, idx) => {
                  const active = (selectedPhoto || place.image) === imgSrc;
                  return (
                    <button
                      key={imgSrc}
                      type="button"
                      onClick={() => setSelectedPhoto(imgSrc)}
                      className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition cursor-pointer ${
                        active
                          ? 'border-[#2A9D8F] scale-105'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt={`${place.shortName} - foto ${idx + 1}`}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Conteúdo */}
            <div className="p-6 space-y-5">
              <p className="text-sm sm:text-base leading-relaxed text-[#F1FAEE]/85">
                {place.description}
              </p>

              {/* Atividades */}
              <div className="flex flex-wrap gap-2">
                {place.activities.map((act) => (
                  <span
                    key={act}
                    className="rounded-full bg-white/6 border border-white/10 px-3 py-1 text-xs font-medium text-[#F1FAEE]/85"
                  >
                    {act}
                  </span>
                ))}
              </div>

              {/* Informações úteis */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl bg-white/4 border border-white/8 p-4 text-xs sm:text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#2A9D8F] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-white/50">
                      Localização
                    </span>
                    <span className="text-white/90">{place.address}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Ticket className="h-4 w-4 text-[#4DC4B5] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-white/50">
                      Acesso e Custo
                    </span>
                    <span className="text-white/90">{place.accessCost}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-[#2A9D8F] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-white/50">
                      Melhor Período
                    </span>
                    <span className="text-white/90">{place.tags.periodoIdeal}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Sparkles className="h-4 w-4 text-[#4DC4B5] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-white/50">
                      Ambiente
                    </span>
                    <span className="text-white/90">{place.environmentCharacteristics}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 sm:col-span-2">
                  <Accessibility className="h-4 w-4 text-[#2A9D8F] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-white/50">
                      Acessibilidade
                    </span>
                    <span className="text-white/90">{place.accessibilityInfo}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 sm:col-span-2 pt-2 border-t border-white/8">
                  <Camera className="h-4 w-4 text-white/45 shrink-0 mt-0.5" />
                  <span className="text-xs text-white/55">
                    Crédito fotográfico: {place.photoCredit}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <a
                  href={place.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2A9D8F] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111C2D] transition hover:bg-[#3DB3A4]"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Abrir no Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white/80 hover:bg-white/10 transition cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
