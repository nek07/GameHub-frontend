import React, { useState } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { getGames } from '../../api/games';
import { getPosts } from '../../api/posts';
import { useAuth } from '../../context/AuthContext';
import { GameCard } from '../components/GameCard';
import { PostCard } from '../components/PostCard';
import { User, Gamepad2, MessageSquare, Calendar } from 'lucide-react';

export const Profile = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('games');

  const { data: myGamesData, loading: gamesLoading } = useFetch(
    () => getGames({ owner_id: user?.id }),
    [user?.id]
  );

  const { data: myPosts, loading: postsLoading } = useFetch(() => getPosts(), []);

  const myGames = myGamesData?.games || myGamesData || [];
  const userPosts = myPosts?.filter(post => post.user_id === user?.id) || [];

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-center space-x-6">
            <div className="bg-blue-100 rounded-full p-6">
              <User className="h-16 w-16 text-blue-600" />
            </div>
            <div>
              <h1 className="font-bold text-3xl text-gray-900">{user.username}</h1>
              <p className="text-gray-600">{user.email}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full font-medium bg-purple-100 text-purple-800">
                  {user.role || 'user'}
                </span>
                {user.created_at && (
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>Member since {new Date(user.created_at).getFullYear()}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Total Games</span>
                <span className="font-bold text-2xl text-blue-600">{myGames.length}</span>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Total Posts</span>
                <span className="font-bold text-2xl text-green-600">{userPosts.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('games')}
              className={`pb-4 font-medium border-b-2 transition-colors ${
                activeTab === 'games'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Gamepad2 className="h-5 w-5 inline mr-2" />
              My Games ({myGames.length})
            </button>
            <button
              onClick={() => setActiveTab('posts')}
              className={`pb-4 font-medium border-b-2 transition-colors ${
                activeTab === 'posts'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <MessageSquare className="h-5 w-5 inline mr-2" />
              My Posts ({userPosts.length})
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'games' && (
          <div>
            {gamesLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-lg shadow h-48 animate-pulse"></div>
                ))}
              </div>
            ) : myGames.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myGames.map((game) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">You haven't added any games yet</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'posts' && (
          <div>
            {postsLoading ? (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="bg-white rounded-lg shadow h-32 animate-pulse"></div>
                ))}
              </div>
            ) : userPosts.length > 0 ? (
              <div className="space-y-4">
                {userPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">You haven't created any posts yet</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
