import React from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { getGames } from '../../api/games';
import { getPosts } from '../../api/posts';
import { GameCard } from '../components/GameCard';
import { PostCard } from '../components/PostCard';
import { Gamepad2, MessageSquare } from 'lucide-react';

export const Home = () => {
  const { data: gamesData, loading: gamesLoading } = useFetch(() => getGames({ limit: 6 }));
  const { data: postsData, loading: postsLoading } = useFetch(() => getPosts());

  const games = gamesData?.games || gamesData || [];
  const posts = Array.isArray(postsData) ? postsData.slice(0, 5) : [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="font-bold text-5xl mb-4">Welcome to GameHub</h1>
            <p className="text-xl mb-8">
              Discover, share, and discuss your favorite games
            </p>
            <Link
              to="/games"
              className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Explore Games
            </Link>
          </div>
        </div>
      </div>

      {/* Latest Games */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Gamepad2 className="h-6 w-6 text-blue-600 mr-2" />
            <h2 className="font-bold text-2xl text-gray-900">Latest Games</h2>
          </div>
          <Link to="/games" className="text-blue-600 hover:underline">
            View all
          </Link>
        </div>

        {gamesLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow h-48 animate-pulse"></div>
            ))}
          </div>
        ) : games.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No games found</p>
        )}
      </div>

      {/* Latest Posts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center mb-6">
          <MessageSquare className="h-6 w-6 text-blue-600 mr-2" />
          <h2 className="font-bold text-2xl text-gray-900">Recent Discussions</h2>
        </div>

        {postsLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow h-32 animate-pulse"></div>
            ))}
          </div>
        ) : posts.length > 0 ? (
          <div className="space-y-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No posts yet</p>
        )}
      </div>
    </div>
  );
};
