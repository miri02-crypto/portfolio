
import React, { useState, useMemo } from 'react';
import ArtworkForm from './components/ArtworkForm';
import ArtworkGallery from './components/ArtworkGallery';
import CategoryFilter from './components/CategoryFilter';
import { Artwork, Category } from './types';
import { ARTWORK_CATEGORIES } from './constants';
import { ArtIcon } from './components/icons';

const App: React.FC = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');

  const handleAddArtwork = (newArtworkData: Omit<Artwork, 'id'>) => {
    const newArtwork: Artwork = {
      ...newArtworkData,
      id: Date.now().toString(),
    };
    setArtworks([newArtwork, ...artworks]);
  };

  const handleDeleteArtwork = (id: string) => {
    if (window.confirm("정말로 이 작품을 삭제하시겠습니까?")) {
        setArtworks(artworks.filter((artwork) => artwork.id !== id));
    }
  };

  const filteredArtworks = useMemo(() => {
    if (selectedCategory === '전체') {
      return artworks;
    }
    return artworks.filter((artwork) => artwork.category === selectedCategory);
  }, [artworks, selectedCategory]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
                <div className="flex items-center gap-3">
                    <ArtIcon className="h-8 w-8 text-indigo-600" />
                    <h1 className="text-2xl font-bold text-slate-800">미술 포트폴리오</h1>
                </div>
            </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-1 mb-8 lg:mb-0">
            <div className="sticky top-24">
              <ArtworkForm onAddArtwork={handleAddArtwork} />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">갤러리</h2>
            <p className="text-slate-500 mb-6">등록된 작품들을 확인하고 관리하세요.</p>
            <CategoryFilter
              categories={ARTWORK_CATEGORIES}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
            <ArtworkGallery artworks={filteredArtworks} onDelete={handleDeleteArtwork} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
