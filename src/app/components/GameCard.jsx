import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User } from 'lucide-react';

export const GameCard = ({ game }) => {
  return (
    <Link
      to={`/games/${game.id}`}
      className="block bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden"
    >
      <div className="p-6">
        <h3 className="font-bold text-xl text-gray-900 mb-2">{game.title}</h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {game.description}
        </p>
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            <span>{game.release_year}</span>
          </div>
          
          {game.owner && (
            <div className="flex items-center">
              <User className="h-4 w-4 mr-1" />
              <span>{game.owner.username || 'Unknown'}</span>
            </div>
          )}
        </div>
        
        {game.genres && game.genres.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {game.genres.slice(0, 3).map((genre) => (
              <span
                key={genre.id}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
              >
                {genre.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
};
