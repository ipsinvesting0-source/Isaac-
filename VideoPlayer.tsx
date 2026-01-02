import React from 'react';
import { VodItem } from '../types';
import { Calendar, Tag, User, ThumbsUp, Share2, AlertTriangle, Heart } from 'lucide-react';
import { AdBanner } from './AdBanner';
import { ContentGrid } from './ContentGrid';

interface VideoPlayerProps {
  video: VodItem;
  relatedVideos: VodItem[];
  onVideoClick: (video: VodItem) => void;
  isFavorite: boolean;
  onToggleFavorite: (video: VodItem) => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ video, relatedVideos, onVideoClick, isFavorite, onToggleFavorite }) => {
  
  const embedUrl = video.vod_play_url;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <div className="bg-black rounded-lg overflow-hidden border border-neutral-800 shadow-2xl mb-4 aspect-video relative z-10">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              className="w-full h-full"
              frameBorder="0"
              allowFullScreen
              allow="autoplay; encrypted-media"
              title={video.vod_name}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-neutral-500">
              Erro ao carregar player
            </div>
          )}
        </div>

        <div className="bg-neutral-900/50 p-4 rounded-lg mb-6">
          <h1 className="text-xl md:text-2xl font-bold text-white mb-3">{video.vod_name}</h1>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-400 mb-4 border-b border-neutral-800 pb-4">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" /> {video.vod_time}
            </span>
            <span className="flex items-center gap-1 text-red-400 uppercase font-bold">
              <Tag className="w-4 h-4" /> {video.vod_class}
            </span>
            {video.vod_actor && (
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" /> {video.vod_actor}
              </span>
            )}
            <span className="flex items-center gap-1 text-neutral-500">
               {video.vod_duration} min
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex gap-2">
               <button 
                onClick={() => onToggleFavorite(video)}
                className={`flex items-center gap-2 px-4 py-2 rounded transition-colors text-sm font-bold border
                  ${isFavorite 
                    ? 'bg-red-600 text-white border-red-600 hover:bg-red-700' 
                    : 'bg-neutral-800 text-white border-neutral-700 hover:border-red-500 hover:text-red-500'
                  }`}
               >
                 <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} /> 
                 {isFavorite ? 'Favorito' : 'Favoritar'}
               </button>
               
               <button className="flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-blue-600 text-white rounded transition-colors text-sm font-bold border border-neutral-700">
                 <Share2 className="w-4 h-4" /> Compartilhar
               </button>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 text-neutral-500 hover:text-white transition-colors text-sm">
              <AlertTriangle className="w-4 h-4" /> Reportar
            </button>
          </div>
          
          {video.vod_blurb && (
            <p className="mt-4 text-neutral-400 text-sm leading-relaxed border-t border-neutral-800 pt-4">
              {video.vod_blurb}
            </p>
          )}
        </div>

        <AdBanner position="inline" />

        <div className="mt-8">
           <ContentGrid items={relatedVideos} onVideoClick={onVideoClick} title="Relacionados" />
        </div>
      </div>

      <div className="lg:col-span-1 space-y-6">
        <AdBanner position="sidebar" />
        
        <div className="bg-neutral-900/50 p-4 rounded-lg">
          <h3 className="font-bold text-white mb-4">Tags Populares</h3>
          <div className="flex flex-wrap gap-2">
            {['HD', 'Novinha', 'Amador', 'Brasil', 'Anal', 'Angola', 'Portugues'].map(tag => (
              <span key={tag} className="bg-neutral-800 hover:bg-red-900 text-neutral-300 hover:text-white px-2 py-1 rounded text-xs cursor-pointer transition-colors">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};