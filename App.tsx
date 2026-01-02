import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ContentGrid } from './components/ContentGrid';
import { VideoPlayer } from './components/VideoPlayer';
import { AgeGate } from './components/AgeGate';
import { AdBanner } from './components/AdBanner';
import { VodItem, ViewState, Category } from './types';
import { Loader2, WifiOff } from 'lucide-react';

// API Configuration
const USER_API_KEY = 'CYuZRWgFhblv1ykE10dcysPbApNAVAwPysFvhHu60Cs';
const API_BASE = 'https://www.eporner.com/api/v2/video/search/';

const DEFAULT_CATEGORIES: Category[] = [
  { type_id: 1, type_name: 'Amador', query: 'amateur' },
  { type_id: 2, type_name: 'Anal', query: 'anal' },
  { type_id: 3, type_name: 'Asiáticas', query: 'asian' },
  { type_id: 4, type_name: 'Bunda Grande', query: 'big ass' },
  { type_id: 5, type_name: 'Brasileiras', query: 'brazilian' },
  { type_id: 6, type_name: 'Boquete', query: 'blowjob' },
  { type_id: 7, type_name: 'Creampie', query: 'creampie' },
  { type_id: 8, type_name: 'Ebony', query: 'ebony' },
  { type_id: 9, type_name: 'Hardcore', query: 'hardcore' },
  { type_id: 10, type_name: 'Hentai', query: 'hentai' },
  { type_id: 11, type_name: 'Interracial', query: 'interracial' },
  { type_id: 12, type_name: 'Japonesas', query: 'japanese' },
  { type_id: 13, type_name: 'Latinas', query: 'latina' },
  { type_id: 14, type_name: 'Lésbicas', query: 'lesbian' },
  { type_id: 15, type_name: 'Maduras', query: 'mature' },
  { type_id: 16, type_name: 'Massagem', query: 'massage' },
  { type_id: 17, type_name: 'MILF', query: 'milf' },
  { type_id: 18, type_name: 'Novinhas', query: 'teen' },
  { type_id: 19, type_name: 'Orgia', query: 'orgy' },
  { type_id: 20, type_name: 'Peitudas', query: 'big tits' },
  { type_id: 21, type_name: 'POV', query: 'pov' },
  { type_id: 22, type_name: 'Ruivas', query: 'redhead' },
  { type_id: 23, type_name: 'Sexo no Carro', query: 'public' },
  { type_id: 24, type_name: 'Transexual', query: 'shemale' },
  { type_id: 25, type_name: 'Ménage', query: 'threesome' },
  { type_id: 26, type_name: 'VR / 3D', query: 'vr' }
];

export default function App() {
  const [isAgeVerified, setIsAgeVerified] = useState<boolean>(false);
  const [viewState, setViewState] = useState<ViewState>(ViewState.HOME);
  
  // Data State
  const [videos, setVideos] = useState<VodItem[]>([]);
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [currentVideo, setCurrentVideo] = useState<VodItem | null>(null);
  const [favorites, setFavorites] = useState<VodItem[]>([]);
  
  // UI State
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentProxyIndex, setCurrentProxyIndex] = useState(0);
  
  // Filter State
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null);
  const [activeCategoryName, setActiveCategoryName] = useState('');
  
  const [currentApiQuery, setCurrentApiQuery] = useState('brazilian');

  // --- Helpers ---

  const getProxyUrl = (target: string, index: number) => {
    const encoded = encodeURIComponent(target);
    const proxies = [
      `https://api.allorigins.win/raw?url=${encoded}`,
      `https://corsproxy.io/?${encoded}`,
      target 
    ];
    return proxies[index % proxies.length];
  };

  const fetchWithFallback = useCallback(async (targetUrl: string): Promise<any> => {
    let attempts = 0;
    const maxAttempts = 3;
    
    for (let i = 0; i < maxAttempts; i++) {
      try {
        const useProxy = (i + currentProxyIndex) % 3 !== 2;
        const urlToFetch = useProxy 
          ? getProxyUrl(targetUrl, i + currentProxyIndex)
          : targetUrl;
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000);
        
        const response = await fetch(urlToFetch, { signal: controller.signal });
        clearTimeout(timeoutId);

        if (!response.ok) throw new Error(`Status ${response.status}`);
        
        const data = await response.json();
        
        if (data && data.videos) {
          if (useProxy) setCurrentProxyIndex(prev => prev + i);
          return data;
        }
      } catch (err) {
        // Silent fail inside loop
      }
      attempts++;
    }
    throw new Error("Falha ao conectar na API");
  }, [currentProxyIndex]);

  // --- Initialization ---
  
  useEffect(() => {
    const verified = localStorage.getItem('age_verified');
    if (verified === 'true') {
      setIsAgeVerified(true);
      initData();
    }
    
    // Load favorites
    const savedFavs = localStorage.getItem('my_favorites');
    if (savedFavs) {
      try {
        setFavorites(JSON.parse(savedFavs));
      } catch (e) {
        console.error("Error loading favorites");
      }
    }
  }, []);

  const initData = () => {
    fetchVideos(1, 'brazilian', null, true);
  };

  const handleVerify = () => {
    localStorage.setItem('age_verified', 'true');
    setIsAgeVerified(true);
    initData();
  };

  const handleDeny = () => {
    window.location.href = 'https://www.google.com';
  };

  // --- Favorites Logic ---
  
  const toggleFavorite = (video: VodItem) => {
    let newFavs;
    if (favorites.some(f => f.vod_id === video.vod_id)) {
      newFavs = favorites.filter(f => f.vod_id !== video.vod_id);
    } else {
      newFavs = [video, ...favorites];
    }
    setFavorites(newFavs);
    localStorage.setItem('my_favorites', JSON.stringify(newFavs));
  };

  const handleShowFavorites = () => {
    setViewState(ViewState.FAVORITES);
    setActiveCategoryId(null);
    setSidebarOpen(false);
    window.scrollTo(0, 0);
  };

  // --- API Actions ---

  const fetchVideos = async (pageNum: number, query: string, categoryId?: number | null, reset: boolean = false) => {
    if (reset) {
       setVideos([]);
       setLoading(true);
       setError(null);
       setCurrentApiQuery(query);
    } else {
       setLoading(true);
    }
    
    const finalQuery = query || 'brazilian';

    try {
      const order = finalQuery === 'brazilian' ? 'top-weekly' : 'latest';
      const url = `${API_BASE}?query=${encodeURIComponent(finalQuery)}&per_page=24&page=${pageNum}&thumbsize=medium&order=${order}&key=${USER_API_KEY}`;

      const data = await fetchWithFallback(url);

      if (data && data.videos && Array.isArray(data.videos)) {
        const mappedVideos: VodItem[] = data.videos.map((v: any) => ({
          vod_id: v.id,
          vod_name: v.title,
          vod_pic: v.default_thumb?.src || v.thumbs?.[0]?.src,
          vod_duration: v.length_min,
          vod_play_url: v.embed,
          vod_class: v.keywords?.split(',')[0] || 'Geral',
          vod_time: 'HD',
          vod_actor: '',
          vod_blurb: `Views: ${v.views} | Rating: ${v.rate}`
        }));

        if (reset) {
          setVideos(mappedVideos);
          if (mappedVideos.length === 0) setError('Nenhum vídeo encontrado para esta categoria.');
        } else {
          setVideos(prev => [...prev, ...mappedVideos]);
        }
      } else {
        if (reset) setError('Erro ao carregar vídeos.');
      }
    } catch (error) {
      console.error("Failed to fetch videos", error);
      if (reset) setError('Erro de conexão. Verifique sua internet.');
    } finally {
      setLoading(false);
    }
  };

  // --- Event Handlers ---

  const handleSearch = (term: string) => {
    setSearchQuery(term);
    setActiveCategoryId(null); 
    setActiveCategoryName('');
    setPage(1);
    setViewState(ViewState.SEARCH);
    fetchVideos(1, term, null, true);
    window.scrollTo(0, 0);
  };

  const handleCategorySelect = (id: number | null, name: string) => {
    setActiveCategoryId(id);
    setActiveCategoryName(name);
    setSearchQuery('');
    setPage(1);
    setViewState(id ? ViewState.CATEGORY : ViewState.HOME);
    
    let apiQuery = 'brazilian';
    if (id !== null) {
      const selectedCat = categories.find(c => c.type_id === id);
      apiQuery = selectedCat && selectedCat.query ? selectedCat.query : name;
    }
    fetchVideos(1, apiQuery, id, true);
    window.scrollTo(0, 0);
  };
  
  const handleFilterSelect = (filter: string) => {
      handleHome();
  };

  const handleVideoClick = (video: VodItem) => {
    setCurrentVideo(video);
    setViewState(ViewState.PLAYER);
    window.scrollTo(0, 0);
  };

  const handleHome = () => {
    setViewState(ViewState.HOME);
    setSearchQuery('');
    setActiveCategoryId(null);
    setActiveCategoryName('');
    setPage(1);
    fetchVideos(1, 'brazilian', null, true);
    window.scrollTo(0, 0);
  };

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchVideos(nextPage, currentApiQuery, activeCategoryId, false);
  };

  const handleRetry = () => {
     setCurrentProxyIndex(prev => prev + 1);
     initData();
  };

  // --- Render Helpers ---

  const getTitle = () => {
    switch (viewState) {
      case ViewState.SEARCH: return `Resultados para: "${searchQuery}"`;
      case ViewState.CATEGORY: return `Categoria: ${activeCategoryName}`;
      case ViewState.FAVORITES: return `Meus Favoritos (${favorites.length})`;
      default: return 'Vídeos em Destaque';
    }
  };

  const getCurrentContent = () => {
    if (viewState === ViewState.FAVORITES) {
      return favorites;
    }
    return videos;
  };

  return (
    <div className="min-h-screen bg-black text-neutral-200 font-sans">
      {!isAgeVerified && <AgeGate onVerify={handleVerify} onDeny={handleDeny} />}
      
      <div className={!isAgeVerified ? 'blur-3xl h-screen overflow-hidden' : ''}>
        <Navbar 
          onSearch={handleSearch} 
          onHome={handleHome}
          onFavorites={handleShowFavorites}
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          favoritesCount={favorites.length}
        />
        
        <Sidebar 
          categories={categories}
          loadingCategories={loadingCategories}
          activeCategoryId={activeCategoryId}
          onCategorySelect={handleCategorySelect}
          onFilterSelect={handleFilterSelect}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        
        <main className="pt-20 lg:pl-64 min-h-screen flex flex-col transition-all duration-300">
          <div className="px-4 md:px-6 pb-8 flex-1">
            
            <AdBanner position="top" />

            {viewState === ViewState.PLAYER && currentVideo ? (
              <VideoPlayer 
                video={currentVideo} 
                relatedVideos={videos.slice(0, 8)} 
                onVideoClick={handleVideoClick} 
                isFavorite={favorites.some(f => f.vod_id === currentVideo.vod_id)}
                onToggleFavorite={toggleFavorite}
              />
            ) : (
              <>
                {error && viewState !== ViewState.FAVORITES && (
                  <div className="flex flex-col items-center justify-center py-6 text-center bg-neutral-900/50 rounded-xl border border-neutral-800 mx-auto max-w-lg mb-8">
                    <WifiOff className="w-6 h-6 text-orange-500 mb-2" />
                    <p className="text-neutral-300 text-sm mb-2">{error}</p>
                    <button 
                      onClick={handleRetry}
                      className="text-xs text-red-500 hover:text-red-400 underline"
                    >
                      Tentar reconectar API
                    </button>
                  </div>
                )}

                <ContentGrid 
                  items={getCurrentContent()} 
                  onVideoClick={handleVideoClick} 
                  title={getTitle()}
                  loading={loading && viewState !== ViewState.FAVORITES}
                />

                <div className="flex justify-center py-8">
                  {/* Hide load more on favorites page */}
                  {viewState !== ViewState.FAVORITES && (
                      loading && videos.length > 0 ? (
                          <div className="flex flex-col items-center gap-4 py-4">
                            <Loader2 className="w-6 h-6 animate-spin text-red-600" />
                          </div>
                      ) : (
                        videos.length > 0 && (
                          <button 
                            onClick={loadMore} 
                            disabled={loading}
                            className="bg-neutral-900 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full border border-neutral-800 hover:border-red-600 transition-all flex items-center gap-2 disabled:opacity-50"
                          >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Carregar Mais Vídeos'}
                          </button>
                        )
                      )
                  )}
                  {viewState === ViewState.FAVORITES && favorites.length === 0 && (
                    <div className="text-center py-10 text-neutral-500">
                       <p>Você ainda não tem favoritos.</p>
                       <button onClick={handleHome} className="mt-4 text-red-500 underline">Voltar para o início</button>
                    </div>
                  )}
                </div>
              </>
            )}
            
            <AdBanner position="footer" />
            
            <footer className="mt-8 pt-8 border-t border-neutral-900 text-center text-neutral-600 text-sm">
              <p className="mb-2">&copy; 2024 Angola Porn. Todos os direitos reservados.</p>
              <div className="flex justify-center gap-4">
                <a href="#" className="hover:text-red-500">Termos</a>
                <a href="#" className="hover:text-red-500">Privacidade</a>
                <a href="#" className="hover:text-red-500">DMCA</a>
                <a href="#" className="hover:text-red-500">2257</a>
              </div>
            </footer>

          </div>
        </main>
      </div>
    </div>
  );
}