import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/DashboardLayout';
import { Play, Heart, Star, Search } from 'lucide-react';

// Mock Games Data
const GAMES = [
  { 
    id: 1, 
    title: 'Neon Racer 2077', 
    category: 'Racing', 
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800', 
    rating: 4.8,
    description: 'High-speed cyberpunk racing through neon-lit streets.'
  },
  { 
    id: 2, 
    title: 'Cosmic Explorer', 
    category: 'Simulation', 
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    rating: 4.5,
    description: 'Navigate through procedural galaxies and discover new worlds.'
  },
  { 
    id: 3, 
    title: 'Quantum Puzzle', 
    category: 'Puzzle', 
    image: 'https://images.unsplash.com/photo-1614726365723-49faaa563b2f?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    description: 'Solve mind-bending physics puzzles in zero gravity.'
  },
  { 
    id: 4, 
    title: 'Cyber Duel', 
    category: 'Action', 
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800',
    rating: 4.6,
    description: 'Competitive arena shooter with advanced movement mechanics.'
  },
  { 
    id: 5, 
    title: 'Void Drifter', 
    category: 'Adventure', 
    image: 'https://images.unsplash.com/photo-1534293630113-ec31997486e9?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    description: 'Survive in the emptiness of space with limited resources.'
  },
  { 
    id: 6, 
    title: 'Retro Grid', 
    category: 'Arcade', 
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    rating: 4.4,
    description: 'Classic synthwave arcade action remastered for modern browsers.'
  }
];

const Dashboard = () => {
  const { user } = useAuth();
  const [filter, setFilter] = useState('all');
  const [favorites, setFavorites] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const savedFavs = localStorage.getItem('favorites');
    if (savedFavs) {
      setFavorites(JSON.parse(savedFavs));
    }
  }, []);

  const toggleFavorite = (gameId) => {
    let newFavs;
    if (favorites.includes(gameId)) {
      newFavs = favorites.filter(id => id !== gameId);
    } else {
      newFavs = [...favorites, gameId];
    }
    setFavorites(newFavs);
    localStorage.setItem('favorites', JSON.stringify(newFavs));
  };

  const filteredGames = GAMES.filter(game => {
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          game.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || (filter === 'favorites' && favorites.includes(game.id));
    return matchesSearch && matchesFilter;
  });

  return (
    <DashboardLayout title={`Welcome back, ${user?.name || 'Gamer'}`}>
      {/* Controls Header */}
      <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 text-white pl-10 pr-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all"
          />
        </div>
        
        <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === 'all' 
                ? 'bg-violet-600 text-white shadow-lg' 
                : 'text-gray-400 hover:text-white hover:bg-slate-700'
            }`}
          >
            All Games
          </button>
          <button
            onClick={() => setFilter('favorites')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
              filter === 'favorites' 
                ? 'bg-violet-600 text-white shadow-lg' 
                : 'text-gray-400 hover:text-white hover:bg-slate-700'
            }`}
          >
            <Heart className={`w-4 h-4 ${filter === 'favorites' ? 'fill-current' : ''}`} />
            Favorites
          </button>
        </div>
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGames.length > 0 ? (
          filteredGames.map(game => (
            <div 
              key={game.id} 
              className="group bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300 relative"
            >
              {/* Image Container */}
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10 opacity-60" />
                <img 
                  src={game.image} 
                  alt={game.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    toggleFavorite(game.id);
                  }}
                  className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-violet-600 hover:border-violet-500 transition-colors"
                >
                  <Heart 
                    className={`w-5 h-5 transition-colors ${
                      favorites.includes(game.id) ? 'text-red-500 fill-red-500' : 'text-white'
                    }`} 
                  />
                </button>
                <div className="absolute bottom-3 left-3 z-20 flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider bg-violet-600/90 text-white px-2 py-1 rounded-md backdrop-blur-sm">
                        {game.category}
                    </span>
                    <div className="flex items-center gap-1 bg-black/60 text-yellow-400 px-2 py-1 rounded-md backdrop-blur-sm text-xs font-bold">
                        <Star className="w-3 h-3 fill-current" />
                        {game.rating}
                    </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-violet-400 transition-colors">
                  {game.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                  {game.description}
                </p>
                
                <Link 
                  to={`/game/${game.id}`}
                  className="w-full flex items-center justify-center gap-2 bg-slate-700 hover:bg-violet-600 text-white py-3 rounded-xl font-medium transition-all group-hover:translate-y-[-2px]"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Play Now
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-500">
            <Search className="w-16 h-16 mb-4 opacity-20" />
            <p className="text-xl font-medium">No games found</p>
            <p className="text-sm">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;