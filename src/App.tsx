import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { CinematicHero } from './components/CinematicHero';
import { PlacesExplorer } from './components/PlacesExplorer';
import { ScaleAndLawSection } from './components/ScaleAndLawSection';
import { MercosulSection } from './components/MercosulSection';
import { ResearchSection } from './components/ResearchSection';
import { PlannerAndTipsSection } from './components/PlannerAndTipsSection';
import { AboutFooter } from './components/AboutFooter';
import { PlaceModal } from './components/PlaceModal';
import { ValencaPlace } from './data/siteData';

const FAVORITES_STORAGE_KEY = 'respira_valenca_favorites_v1';

function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function App() {
  const [favorites, setFavorites] = useState<string[]>(loadFavorites);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState<ValencaPlace | null>(null);
  const [activeSection, setActiveSection] = useState('destinos');

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage errors
    }
  }, [favorites]);

  // Scroll spy para destacar a seção atual no cabeçalho
  useEffect(() => {
    const sectionIds = [
      'destinos',
      'explorar',
      'escala-6x1',
      'projeto-lei',
      'mercosul',
      'pesquisa',
      'planejador',
      'sobre',
    ];

    const onScroll = () => {
      const scrollPos = window.scrollY + 200;
      let current = 'destinos';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && scrollPos >= el.offsetTop) {
          current = id;
        }
      }
      if (current === 'planejador') current = 'sobre';
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenFavoritesFromHeader = () => {
    setOnlyFavorites(true);
    document.getElementById('explorar')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#2A9D8F] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#111C2D]"
      >
        Pular para o conteúdo
      </a>

      <Navbar
        activeSection={activeSection}
        favoritesCount={favorites.length}
        onOpenFavorites={handleOpenFavoritesFromHeader}
      />

      <main id="main-content">
        <CinematicHero
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onSelectPlaceDetails={setSelectedPlace}
        />

        <PlacesExplorer
          favorites={favorites}
          onlyFavorites={onlyFavorites}
          onSetOnlyFavorites={setOnlyFavorites}
          onToggleFavorite={toggleFavorite}
          onSelectPlaceDetails={setSelectedPlace}
        />

        <ScaleAndLawSection />

        <MercosulSection />

        <ResearchSection />

        <PlannerAndTipsSection />

        <AboutFooter />
      </main>

      <PlaceModal
        place={selectedPlace}
        isFavorite={selectedPlace ? favorites.includes(selectedPlace.id) : false}
        onToggleFavorite={toggleFavorite}
        onClose={() => setSelectedPlace(null)}
      />
    </MotionConfig>
  );
}

export default App;
