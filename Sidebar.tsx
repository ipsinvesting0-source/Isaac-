import React from 'react';
import { Tag, Flame, Clock, TrendingUp, Filter, Loader2 } from 'lucide-react';
import { AdBanner } from './AdBanner';
import { Category } from '../types';

interface SidebarProps {
  categories: Category[];
  loadingCategories: boolean;
  activeCategoryId: number | null;
  onCategorySelect: (id: number | null, name: string) => void;
  onFilterSelect: (filter: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  categories, 
  loadingCategories,
  activeCategoryId, 
  onCategorySelect, 
  onFilterSelect,
  isOpen,
  onClose
}) => {
  
  const sidebarClasses = `
    fixed left-0 top-16 bottom-0 w-64 bg-black border-r border-neutral-900 
    flex flex-col overflow-y-auto z-30 transition-transform duration-300
    ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
  `;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      <aside className={sidebarClasses}>
        <div className="p-4">
          <h3 className="text-red-600 font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Navegar
          </h3>
          <div className="space-y-1">
            <button onClick={() => { onFilterSelect(''); onClose(); }} className="w-full text-left px-3 py-2 text-neutral-300 hover:text-white hover:bg-neutral-900 rounded transition-colors flex items-center gap-3">
              <Flame className="w-4 h-4 text-red-500" />
              Populares
            </button>
            <button onClick={() => { onFilterSelect('recent'); onClose(); }} className="w-full text-left px-3 py-2 text-neutral-300 hover:text-white hover:bg-neutral-900 rounded transition-colors flex items-center gap-3">
              <Clock className="w-4 h-4 text-blue-500" />
              Recentes
            </button>
          </div>
        </div>

        <div className="px-4 pb-4 flex-1">
          <h3 className="text-neutral-500 font-bold text-xs uppercase tracking-wider mb-4 mt-2">
            Categorias {loadingCategories && <Loader2 className="w-3 h-3 inline animate-spin ml-2"/>}
          </h3>
          <div className="space-y-1">
            <button
               onClick={() => { onCategorySelect(null, 'Todas'); onClose(); }}
               className={`w-full text-left px-3 py-2 text-sm rounded transition-colors flex items-center justify-between group
                 ${activeCategoryId === null ? 'bg-red-900/20 text-red-500 font-bold' : 'text-neutral-400 hover:text-white hover:bg-neutral-900'}
               `}
            >
              <span>Todas</span>
            </button>
            
            {categories.map((cat) => (
              <button
                key={cat.type_id}
                onClick={() => { onCategorySelect(cat.type_id, cat.type_name); onClose(); }}
                className={`w-full text-left px-3 py-2 text-sm rounded transition-colors flex items-center justify-between group
                  ${activeCategoryId === cat.type_id ? 'bg-red-900/20 text-red-500 font-bold' : 'text-neutral-400 hover:text-white hover:bg-neutral-900'}
                `}
              >
                <span className="truncate">{cat.type_name}</span>
                <Tag className={`w-3 h-3 transition-opacity ${activeCategoryId === cat.type_id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
              </button>
            ))}
          </div>
        </div>
        
        <div className="p-4 border-t border-neutral-900">
          <AdBanner position="sidebar" />
        </div>
      </aside>
    </>
  );
};