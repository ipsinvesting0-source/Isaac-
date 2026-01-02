import React from 'react';
import { Play, Clock } from 'lucide-react';
import { VodItem } from '../types';

interface ContentGridProps {
  items: VodItem[];
  onVideoClick: (video: VodItem) => void;
  title?: string;
  loading?: boolean;
}

export const ContentGrid: React.FC<ContentGridProps> = ({ items, onVideoClick, title, loading }) => {
  
  // Skeleton Loader Component
  if (loading && items.length === 0) {
    return (
      <div className="mb-8">
        {title && <div className="h-8 w-64 bg-neutral-900 rounded animate-pulse mb-4 ml-2" />}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="bg-neutral-900 rounded overflow-hidden">
              <div className="aspect-[16/9] bg-neutral-800 animate-pulse" />
              <div className="p-3 space-y-2">
                <div className="h-4 bg-neutral-800 rounded animate-pulse w-3/4" />
                <div className="flex justify-between">
                  <div className="h-3 bg-neutral-800 rounded animate-pulse w-1/4" />
                  <div className="h-3 bg-neutral-800 rounded animate-pulse w-1/4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!loading && items.length === 0) {
    return (
      <div className="w-full py-20 text-center">
        <div className="inline-block p-4 rounded-full bg-neutral-900 mb-4">
          <Clock className="w-8 h-8 text-neutral-600" />
        </div>
        <p className="text-neutral-500">Nenhum vídeo encontrado.</p>
      </div>
    );
  }

  return (
    <div className="mb-8">
      {title && (
        <h2 className="text-xl font-bold text-white mb-4 pl-2 border-l-4 border-red-600">{title}</h2>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
        {items.map((item) => (
          <div 
            key={item.vod_id} 
            className="group cursor-pointer bg-neutral-900 rounded overflow-hidden hover:ring-2 hover:ring-red-600 transition-all"
            onClick={() => onVideoClick(item)}
          >
            <div className="relative aspect-[16/9] bg-neutral-800 overflow-hidden">
              <img 
                src={item.vod_pic} 
                alt={item.vod_name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/640x360?text=No+Preview';
                }}
              />
              
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Play className="w-12 h-12 text-white fill-white drop-shadow-lg" />
              </div>

              <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-bold px-1.5 py-0.5 rounded border border-white/20">
                {item.vod_duration || '00:00'}
              </div>
              
               <div className="absolute top-2 right-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                HD
              </div>
            </div>

            <div className="p-3">
              <h3 className="text-neutral-200 font-medium text-sm leading-tight line-clamp-2 mb-2 group-hover:text-red-500 transition-colors" title={item.vod_name}>
                {item.vod_name}
              </h3>
              <div className="flex items-center justify-between text-xs text-neutral-500">
                <span>{item.vod_class || 'Geral'}</span>
                <span>{item.vod_time ? item.vod_time.split(' ')[0] : 'Hoje'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};