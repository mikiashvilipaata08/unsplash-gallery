'use client';
import { useState, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchPhotos } from '../lib/unsplash';
import debounce from 'lodash.debounce';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [selectedPhoto, setSelectedPhoto] = useState<any>(null);

  const debouncedSetQuery = useCallback(
    debounce((value: string) => {
      setQuery(value);
      setPage(1);
    }, 500),
    []
  );

  const { data, isLoading } = useQuery({
    queryKey: ['photos', query, page],
    queryFn: () => fetchPhotos(page, query),
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">My Gallery</h1>
      
      
      <div className="max-w-2xl mx-auto mb-10">
        <input 
          type="text" 
          placeholder="ძებნა ფოტოების..." 
          onChange={(e) => debouncedSetQuery(e.target.value)}
          className="w-full p-4 rounded-full border-2 border-gray-200 focus:border-blue-500 outline-none transition-all shadow-sm"
        />
      </div>

      {isLoading ? (
        <div className="text-center text-xl text-gray-500">იტვირთება...</div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {data?.map((photo: any) => (
            <div 
              key={photo.id} 
              className="break-inside-avoid overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer transform hover:-translate-y-1"
              onClick={() => setSelectedPhoto(photo)}
            >
              <img src={photo.urls.small} alt={photo.alt_description} className="w-full" />
            </div>
          ))}
        </div>
      )}

    
      <div className="flex justify-center items-center gap-6 mt-12 mb-8">
        <button onClick={() => setPage(p => Math.max(1, p - 1))} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">წინა</button>
        <span className="font-semibold text-gray-700">გვერდი {page}</span>
        <button onClick={() => setPage(p => p + 1)} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">შემდეგი</button>
      </div>

   
      {selectedPhoto && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={() => setSelectedPhoto(null)}>
          <div className="bg-white p-2 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <img src={selectedPhoto.urls.regular} className="w-full rounded-xl" />
            <div className="p-4 flex justify-between items-center">
              <p className="text-gray-700 font-medium">{selectedPhoto.alt_description || 'ფოტო'}</p>
              <button onClick={() => setSelectedPhoto(null)} className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600">დახურვა</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}