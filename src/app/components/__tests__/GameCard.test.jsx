import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { GameCard } from '../GameCard';
import '@testing-library/jest-dom';

const mockGame = {
  id: 1,
  title: 'Test Game',
  description: 'This is a test game description',
  release_year: 2023,
  owner: {
    username: 'testuser',
  },
  genres: [
    { id: 1, name: 'Action' },
    { id: 2, name: 'RPG' },
  ],
};

describe('GameCard Component', () => {
  const renderGameCard = (game = mockGame) => {
    return render(
      <BrowserRouter>
        <GameCard game={game} />
      </BrowserRouter>
    );
  };

  test('renders game title correctly', () => {
    renderGameCard();
    expect(screen.getByText('Test Game')).toBeInTheDocument();
  });

  test('renders game description', () => {
    renderGameCard();
    expect(screen.getByText('This is a test game description')).toBeInTheDocument();
  });

  test('renders release year', () => {
    renderGameCard();
    expect(screen.getByText('2023')).toBeInTheDocument();
  });

  test('renders owner username', () => {
    renderGameCard();
    expect(screen.getByText('testuser')).toBeInTheDocument();
  });

  test('renders genres', () => {
    renderGameCard();
    expect(screen.getByText('Action')).toBeInTheDocument();
    expect(screen.getByText('RPG')).toBeInTheDocument();
  });

  test('renders without owner', () => {
    const gameWithoutOwner = { ...mockGame, owner: null };
    renderGameCard(gameWithoutOwner);
    expect(screen.queryByText('testuser')).not.toBeInTheDocument();
  });

  test('renders without genres', () => {
    const gameWithoutGenres = { ...mockGame, genres: [] };
    renderGameCard(gameWithoutGenres);
    expect(screen.queryByText('Action')).not.toBeInTheDocument();
  });

  test('links to game detail page', () => {
    renderGameCard();
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/games/1');
  });
});
