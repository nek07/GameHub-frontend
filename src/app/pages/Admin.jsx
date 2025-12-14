import React, { useState } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { getGames, createGame, updateGame, deleteGame } from '../../api/games';
import { getPosts, deletePost } from '../../api/posts';
import { getGenres } from '../../api/genres';
import { ModalConfirm } from '../components/ModalConfirm';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';

export const Admin = () => {
  const [activeTab, setActiveTab] = useState('games');
  const [showGameForm, setShowGameForm] = useState(false);
  const [editingGame, setEditingGame] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [gameForm, setGameForm] = useState({
    title: '',
    description: '',
    release_year: new Date().getFullYear(),
    genre_ids: [],
  });
  const [formErrors, setFormErrors] = useState({});

  const { data: gamesData, loading: gamesLoading, refetch: refetchGames } = useFetch(getGames);
  const { data: postsData, loading: postsLoading, refetch: refetchPosts } = useFetch(getPosts);
  const { data: genresData } = useFetch(getGenres);

  const games = gamesData?.games || gamesData || [];
  const posts = postsData || [];
  const genres = genresData || [];

  const validateGameForm = () => {
    const errors = {};
    if (!gameForm.title.trim()) errors.title = 'Title is required';
    if (!gameForm.description.trim()) errors.description = 'Description is required';
    if (!gameForm.release_year) errors.release_year = 'Release year is required';
    if (gameForm.release_year < 1950 || gameForm.release_year > new Date().getFullYear() + 5) {
      errors.release_year = 'Invalid release year';
    }
    return errors;
  };

  const handleGameSubmit = async (e) => {
    e.preventDefault();
    const errors = validateGameForm();
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    try {
      if (editingGame) {
        await updateGame(editingGame.id, gameForm);
        toast.success('Game updated successfully');
      } else {
        await createGame(gameForm);
        toast.success('Game created successfully');
      }
      setShowGameForm(false);
      setEditingGame(null);
      setGameForm({ title: '', description: '', release_year: new Date().getFullYear(), genre_ids: [] });
      refetchGames();
    } catch (error) {
      toast.error(error.message || 'Operation failed');
    }
  };

  const handleEditGame = (game) => {
    setEditingGame(game);
    setGameForm({
      title: game.title,
      description: game.description,
      release_year: game.release_year,
      genre_ids: game.genres?.map(g => g.id) || [],
    });
    setShowGameForm(true);
  };

  const handleDeleteGame = async (gameId) => {
    try {
      await deleteGame(gameId);
      toast.success('Game deleted successfully');
      refetchGames();
    } catch (error) {
      toast.error(error.message || 'Failed to delete game');
    }
  };

  const handleDeletePost = async (postId) => {
    try {
      await deletePost(postId);
      toast.success('Post deleted successfully');
      refetchPosts();
    } catch (error) {
      toast.error(error.message || 'Failed to delete post');
    }
  };

  const handleGenreToggle = (genreId) => {
    setGameForm(prev => ({
      ...prev,
      genre_ids: prev.genre_ids.includes(genreId)
        ? prev.genre_ids.filter(id => id !== genreId)
        : [...prev.genre_ids, genreId]
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-bold text-3xl text-gray-900 mb-8">Admin Dashboard</h1>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('games')}
              className={`pb-4 font-medium border-b-2 ${
                activeTab === 'games'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500'
              }`}
            >
              Games Management
            </button>
            <button
              onClick={() => setActiveTab('posts')}
              className={`pb-4 font-medium border-b-2 ${
                activeTab === 'posts'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500'
              }`}
            >
              Posts Management
            </button>
          </div>
        </div>

        {/* Games Tab */}
        {activeTab === 'games' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-semibold text-xl text-gray-900">Games</h2>
              {!showGameForm && (
                <button
                  onClick={() => setShowGameForm(true)}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Game
                </button>
              )}
            </div>

            {/* Game Form */}
            {showGameForm && (
              <form onSubmit={handleGameSubmit} className="bg-white rounded-lg shadow p-6 mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-lg">
                    {editingGame ? 'Edit Game' : 'Create New Game'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setShowGameForm(false);
                      setEditingGame(null);
                      setGameForm({ title: '', description: '', release_year: new Date().getFullYear(), genre_ids: [] });
                      setFormErrors({});
                    }}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={gameForm.title}
                      onChange={(e) => {
                        setGameForm({ ...gameForm, title: e.target.value });
                        setFormErrors({ ...formErrors, title: '' });
                      }}
                      className={`w-full px-3 py-2 border ${
                        formErrors.title ? 'border-red-300' : 'border-gray-300'
                      } rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                    />
                    {formErrors.title && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.title}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description *
                    </label>
                    <textarea
                      required
                      rows="4"
                      value={gameForm.description}
                      onChange={(e) => {
                        setGameForm({ ...gameForm, description: e.target.value });
                        setFormErrors({ ...formErrors, description: '' });
                      }}
                      className={`w-full px-3 py-2 border ${
                        formErrors.description ? 'border-red-300' : 'border-gray-300'
                      } rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                    />
                    {formErrors.description && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.description}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Release Year *
                    </label>
                    <input
                      type="number"
                      required
                      min="1950"
                      max={new Date().getFullYear() + 5}
                      value={gameForm.release_year}
                      onChange={(e) => {
                        setGameForm({ ...gameForm, release_year: parseInt(e.target.value) });
                        setFormErrors({ ...formErrors, release_year: '' });
                      }}
                      className={`w-full px-3 py-2 border ${
                        formErrors.release_year ? 'border-red-300' : 'border-gray-300'
                      } rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                    />
                    {formErrors.release_year && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.release_year}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Genres
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {genres.map((genre) => (
                        <label
                          key={genre.id}
                          className="inline-flex items-center cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={gameForm.genre_ids.includes(genre.id)}
                            onChange={() => handleGenreToggle(genre.id)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="ml-2 text-sm text-gray-700">{genre.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      {editingGame ? 'Update Game' : 'Create Game'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowGameForm(false);
                        setEditingGame(null);
                        setGameForm({ title: '', description: '', release_year: new Date().getFullYear(), genre_ids: [] });
                      }}
                      className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* Games List */}
            {gamesLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-lg shadow h-24 animate-pulse"></div>
                ))}
              </div>
            ) : games.length > 0 ? (
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Title
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Year
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Genres
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {games.map((game) => (
                      <tr key={game.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{game.title}</div>
                          <div className="text-sm text-gray-500 truncate max-w-xs">
                            {game.description}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {game.release_year}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-1">
                            {game.genres?.slice(0, 2).map((genre) => (
                              <span
                                key={genre.id}
                                className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800"
                              >
                                {genre.name}
                              </span>
                            ))}
                            {game.genres?.length > 2 && (
                              <span className="text-xs text-gray-500">
                                +{game.genres.length - 2}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => handleEditGame(game)}
                            className="text-blue-600 hover:text-blue-900 mr-4"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm({ type: 'game', id: game.id, name: game.title })}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-center text-gray-500 py-8">No games found</p>
            )}
          </div>
        )}

        {/* Posts Tab */}
        {activeTab === 'posts' && (
          <div>
            <h2 className="font-semibold text-xl text-gray-900 mb-6">Posts</h2>
            
            {postsLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-lg shadow h-24 animate-pulse"></div>
                ))}
              </div>
            ) : posts.length > 0 ? (
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Title
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Author
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Game
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {posts.map((post) => (
                      <tr key={post.id}>
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-gray-900">{post.title}</div>
                          <div className="text-sm text-gray-500 truncate max-w-md">
                            {post.content}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {post.user?.username || 'Unknown'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {post.game?.title || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => setDeleteConfirm({ type: 'post', id: post.id, name: post.title })}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-center text-gray-500 py-8">No posts found</p>
            )}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <ModalConfirm
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={() => {
          if (deleteConfirm.type === 'game') {
            handleDeleteGame(deleteConfirm.id);
          } else {
            handleDeletePost(deleteConfirm.id);
          }
        }}
        title={`Delete ${deleteConfirm?.type}`}
        message={`Are you sure you want to delete "${deleteConfirm?.name}"? This action cannot be undone.`}
        confirmText="Delete"
      />
    </div>
  );
};
