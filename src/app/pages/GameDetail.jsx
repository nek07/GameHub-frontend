import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { getGame } from '../../api/games';
import { getPosts, createPost, deletePost } from '../../api/posts';
import { addLike, removeLike } from '../../api/likes';
import { PostCard } from '../components/PostCard';
import { useAuth } from '../../context/AuthContext';
import { Calendar, User } from 'lucide-react';
import { toast } from 'sonner';

export const GameDetail = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const [postForm, setPostForm] = useState({ title: '', content: '' });
  const [showPostForm, setShowPostForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { data: game, loading: gameLoading } = useFetch(() => getGame(id), [id]);
  const { data: posts, loading: postsLoading, refetch: refetchPosts } = useFetch(
    () => getPosts({ game_id: id }),
    [id]
  );

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    if (!postForm.title.trim() || !postForm.content.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    setSubmitting(true);
    try {
      await createPost({ ...postForm, game_id: id });
      toast.success('Post created successfully');
      setPostForm({ title: '', content: '' });
      setShowPostForm(false);
      refetchPosts();
    } catch (error) {
      toast.error(error.message || 'Failed to create post');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeletePost = async (postId) => {
    try {
      await deletePost(postId);
      toast.success('Post deleted');
      refetchPosts();
    } catch (error) {
      toast.error(error.message || 'Failed to delete post');
    }
  };

  const handleLikeToggle = async (postId) => {
    if (!isAuthenticated) {
      toast.error('Please login to like posts');
      return;
    }

    const post = posts.find(p => p.id === postId);
    const userLike = post?.likes?.find(like => like.user_id === user.id);

    try {
      if (userLike) {
        await removeLike(userLike.id);
      } else {
        await addLike({ post_id: postId });
      }
      refetchPosts();
    } catch (error) {
      toast.error(error.message || 'Failed to update like');
    }
  };

  if (gameLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!game) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Game not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Game Info */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="font-bold text-4xl text-gray-900 mb-4">{game.title}</h1>
          
          <div className="flex items-center gap-6 text-gray-600 mb-6">
            <div className="flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              <span>{game.release_year}</span>
            </div>
            {game.owner && (
              <div className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                <span>{game.owner.username}</span>
              </div>
            )}
          </div>

          {game.genres && game.genres.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {game.genres.map((genre) => (
                <span
                  key={genre.id}
                  className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {genre.name}
                </span>
              ))}
            </div>
          )}

          <p className="text-gray-700 leading-relaxed">{game.description}</p>
        </div>

        {/* Posts Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-bold text-2xl text-gray-900">Discussions</h2>
            {isAuthenticated && !showPostForm && (
              <button
                onClick={() => setShowPostForm(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                New Post
              </button>
            )}
          </div>

          {/* Post Form */}
          {showPostForm && (
            <form onSubmit={handlePostSubmit} className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="font-semibold text-lg mb-4">Create a new post</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={postForm.title}
                    onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Post title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Content *
                  </label>
                  <textarea
                    required
                    rows="4"
                    value={postForm.content}
                    onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Share your thoughts..."
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                  >
                    {submitting ? 'Posting...' : 'Post'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPostForm(false);
                      setPostForm({ title: '', content: '' });
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Posts List */}
          {postsLoading ? (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow h-32 animate-pulse"></div>
              ))}
            </div>
          ) : posts && posts.length > 0 ? (
            posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onDelete={handleDeletePost}
                onLike={handleLikeToggle}
              />
            ))
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <p className="text-gray-500">No posts yet. Be the first to share your thoughts!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
