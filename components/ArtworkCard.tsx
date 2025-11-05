
import React from 'react';
import { Artwork } from '../types';
import { TrashIcon } from './icons';

interface ArtworkCardProps {
  artwork: Artwork;
  onDelete: (id: string) => void;
}

const ArtworkCard: React.FC<ArtworkCardProps> = ({ artwork, onDelete }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-slate-200 group flex flex-col">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={artwork.imageUrl} alt={artwork.title} />
        <div className="absolute top-0 right-0 m-2">
            <button
              onClick={() => onDelete(artwork.id)}
              className="bg-black bg-opacity-40 text-white rounded-full p-2 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
              aria-label="Delete artwork"
            >
              <TrashIcon className="w-5 h-5" />
            </button>
        </div>
        <div className="absolute bottom-0 left-0 bg-black bg-opacity-50 text-white px-2 py-1 text-xs font-semibold rounded-tr-md">{artwork.category}</div>
      </div>
      <div className="p-5 flex-grow flex flex-col">
        <h3 className="font-bold text-xl mb-1 text-slate-800">{artwork.title}</h3>
        <p className="text-slate-600 text-sm mb-3">작가: {artwork.artist}</p>
        <p className="text-slate-700 text-base flex-grow">{artwork.description || '작품 설명이 없습니다.'}</p>
      </div>
    </div>
  );
};

export default ArtworkCard;
