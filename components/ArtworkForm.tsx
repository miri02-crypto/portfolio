
import React, { useState } from 'react';
import { Artwork, Category } from '../types';
import { ARTWORK_CATEGORIES } from '../constants';
import { UploadIcon } from './icons';

interface ArtworkFormProps {
  onAddArtwork: (artwork: Omit<Artwork, 'id'>) => void;
}

const ArtworkForm: React.FC<ArtworkFormProps> = ({ onAddArtwork }) => {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>(ARTWORK_CATEGORIES[0]);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setError(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !artist || !imagePreview) {
      setError('제목, 작가, 그리고 이미지 파일은 필수입니다.');
      return;
    }

    onAddArtwork({
      title,
      artist,
      description,
      category,
      imageUrl: imagePreview,
    });

    // Reset form
    setTitle('');
    setArtist('');
    setDescription('');
    setCategory(ARTWORK_CATEGORIES[0]);
    setImageFile(null);
    setImagePreview(null);
    const fileInput = document.getElementById('artwork-file') as HTMLInputElement;
    if(fileInput) fileInput.value = '';

    setError(null);
  };

  const InputField: React.FC<{id: string, label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void, type?: string, required?: boolean, as?: 'textarea' | 'select'}> = ({id, label, value, onChange, type='text', required=false, as}) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
        {as === 'textarea' ? (
             <textarea id={id} value={value} onChange={onChange} rows={4} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"/>
        ) : as === 'select' ? (
             <select id={id} value={value} onChange={onChange} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition bg-white">
                {ARTWORK_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
             </select>
        ) : (
            <input type={type} id={id} value={value} onChange={onChange} required={required} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"/>
        )}
    </div>
  );

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-slate-200">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">새 작품 추가하기</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="artwork-file" className="block text-sm font-medium text-slate-700 mb-2">작품 이미지</label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              {imagePreview ? (
                <img src={imagePreview} alt="Artwork preview" className="mx-auto h-40 w-auto object-contain rounded-md"/>
              ) : (
                <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              <div className="flex text-sm text-slate-600">
                <label htmlFor="artwork-file" className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                  <span>파일 업로드</span>
                  <input id="artwork-file" name="artwork-file" type="file" className="sr-only" accept="image/*" onChange={handleFileChange} />
                </label>
                <p className="pl-1">또는 드래그 앤 드롭</p>
              </div>
              <p className="text-xs text-slate-500">PNG, JPG, GIF up to 10MB</p>
            </div>
          </div>
        </div>

        <InputField id="title" label="제목" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <InputField id="artist" label="작가" value={artist} onChange={(e) => setArtist(e.target.value)} required />
        <InputField id="description" label="작품 설명" as="textarea" value={description} onChange={(e) => setDescription(e.target.value)} />
        <InputField id="category" label="카테고리" as="select" value={category} onChange={(e) => setCategory(e.target.value as Category)} />
        
        {error && <p className="text-sm text-red-600">{error}</p>}
        
        <button type="submit" className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
          <UploadIcon className="w-5 h-5"/>
          작품 등록하기
        </button>
      </form>
    </div>
  );
};

export default ArtworkForm;
