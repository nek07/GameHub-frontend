import React, { useState, useEffect } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { getGames } from '../../api/games';
import { getGenres } from '../../api/genres';
import { GameCard } from '../components/GameCard';
import { useAuth } from '../../context/AuthContext';
import { Search, Filter } from 'lucide-react';

export const Games = () => {
  const { user } = useAuth();
  const [filters, setFilters] = useState({ search: '', genre: '', owner_id: '', page: 1, limit: 12 });
  const [showMyGames, setShowMyGames] = useState(false);
  
  const { data: gamesData, loading: gamesLoading, refetch: refetchGames } = useFetch(
    () => getGames(filters),
    [JSON.stringify(filters)],
    true
  );
  
  const { data: genresData } = useFetch(getGenres);
  
  const games = gamesData?.games || gamesData || [];
  const genres = genresData || [];

  useEffect(() => {
    if (showMyGames && user) {
      setFilters(prev => ({ ...prev, owner_id: user.id, page: 1 }));
    } else {
      setFilters(prev => ({ ...prev, owner_id: '', page: 1 }));
    }
  }, [showMyGames, user]);

  const handleSearch = (e) => {
    e.preventDefault();
    refetchGames();
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-bold text-3xl text-gray-900 mb-4">Browse Games</h1>
          
          {/* Search and Filters */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="flex gap-4 flex-col sm:flex-row">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Search
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={filters.search}
                      onChange={(e) => handleFilterChange('search', e.target.value)}
                      placeholder="Search games..."
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                    <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                  </div>
                </div>
                
                <div className="w-full sm:w-48">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Genre
                  </label>
                  <select
                    value={filters.genre}
                    onChange={(e) => handleFilterChange('genre', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">All Genres</option>
                    {genres.map((genre) => (
                      <option key={genre.id} value={genre.id}>
                        {genre.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  <Filter className="h-4 w-4 inline mr-2" />
                  Apply Filters
                </button>
                
                {user && (
                  <button
                    type="button"
                    onClick={() => setShowMyGames(!showMyGames)}
                    className={`px-4 py-2 rounded-md ${
                      showMyGames
                        ? 'bg-purple-600 text-white hover:bg-purple-700'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {showMyGames ? 'All Games' : 'My Games'}
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Results */}
          {gamesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow h-48 animate-pulse"></div>
              ))}
            </div>
          ) : games.length > 0 ? (
            <>
              <div className="mb-4 text-sm text-gray-600">
                Found {games.length} game{games.length !== 1 ? 's' : ''}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {games.map((game) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No games found</p>
              <p className="text-gray-400 text-sm mt-2">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
