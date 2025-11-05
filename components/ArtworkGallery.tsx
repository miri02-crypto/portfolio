
import React from 'react';
import { Artwork } from '../types';
import ArtworkCard from './ArtworkCard';

interface ArtworkGalleryProps {
  artworks: Artwork[];
  onDelete: (id: string) => void;
}

const ArtworkGallery: React.FC<ArtworkGalleryProps> = ({ artworks, onDelete }) => {
  if (artworks.length === 0) {
    return (
      <div className="text-center py-16 px-6 bg-white rounded-lg shadow-md border border-slate-200">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <h3 className="mt-4 text-lg font-medium text-slate-800">등록된 작품이 없습니다.</h3>
        <p className="mt-1 text-sm text-slate-500">새 작품을 추가하여 갤러리를 채워보세요.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
      {artworks.map((artwork) => (
        <ArtworkCard key={artwork.id} artwork={artwork} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default ArtworkGallery;
