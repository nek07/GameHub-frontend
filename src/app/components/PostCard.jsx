import React from 'react';
import { Trash2, Heart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { formatDistanceToNow } from 'date-fns';

export const PostCard = ({ post, onDelete, onLike }) => {
  const { user } = useAuth();
  const isOwner = user && user.id === post.user_id;
  const isLiked = post.likes?.some(like => like.user_id === user?.id);
  const likesCount = post.likes?.length || 0;

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-4">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h4 className="font-semibold text-lg text-gray-900">{post.title}</h4>
          <p className="text-sm text-gray-500">
            by {post.user?.username || 'Unknown'} •{' '}
            {post.created_at && formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
          </p>
        </div>
        
        {isOwner && onDelete && (
          <button
            onClick={() => onDelete(post.id)}
            className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
            title="Delete post"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>
      
      <p className="text-gray-700 whitespace-pre-wrap mb-4">{post.content}</p>
      
      {onLike && (
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onLike(post.id)}
            className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm transition-colors ${
              isLiked
                ? 'bg-red-100 text-red-600'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
            <span>{likesCount}</span>
          </button>
        </div>
      )}
    </div>
  );
};
