import React, { useState } from 'react';
import { Search, Menu, Video, Heart } from 'lucide-react';

interface NavbarProps {
  onSearch: (term: string) => void;
  onHome: () => void;
  onFavorites: () => void;
  toggleSidebar: () => void;
  favoritesCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ onSearch, onHome, onFavorites, toggleSidebar, favoritesCount }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-black border-b border-red-900/30 z-40 flex items-center px-4 justify-between shadow-lg shadow-red-900/5">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 hover:bg-neutral-800 rounded-lg transition-colors lg:hidden"
        >
          <Menu className="w-6 h-6 text-white" />
        </button>
        <button onClick={onHome} className="flex items-center gap-2 cursor-pointer hover:opacity-90 transition-opacity">
          <div className="bg-red-600 p-1.5 rounded">
            <Video className="w-5 h-5 text-white fill-current" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-black tracking-tighter text-white">ANGOLA<span className="text-red-600">PORN</span></span>
            <span className="text-[10px] text-neutral-400 font-bold tracking-widest uppercase">Grátis & Sem Cadastro</span>
          </div>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="hidden md:flex flex-1 max-w-2xl mx-8 relative">
        <input 
          type="text" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Pesquisar vídeos..." 
          className="w-full bg-neutral-900 border border-neutral-800 rounded-r-none rounded-l-md py-2.5 pl-4 pr-10 focus:outline-none focus:border-red-600 text-sm transition-colors text-white placeholder-neutral-500"
        />
        <button type="submit" className="bg-red-600 hover:bg-red-700 text-white px-6 rounded-r-md font-bold transition-colors">
          <Search className="w-4 h-4" />
        </button>
      </form>

      <div className="flex items-center gap-2">
        <button 
          onClick={onFavorites}
          className="p-2 hover:bg-neutral-800 rounded-full transition-colors text-neutral-400 hover:text-red-500 relative group"
          title="Meus Favoritos"
        >
          <Heart className="w-6 h-6 group-hover:fill-current" />
          {favoritesCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full">
              {favoritesCount}
            </span>
          )}
        </button>
        <button className="p-2 hover:bg-neutral-800 rounded-full transition-colors text-neutral-400 hover:text-white md:hidden">
          <Search className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
};