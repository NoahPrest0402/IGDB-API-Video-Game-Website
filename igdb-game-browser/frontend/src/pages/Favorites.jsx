import { useFavorites } from '../context/FavoritesContext';
import GameGrid from '../components/GameGrid';

function Favorites() {
  const { favorites, loading } = useFavorites();

  // Transform favorites to match game card format
  const games = favorites.map(fav => ({
    id: fav.game_id,
    name: fav.game_name,
    cover: { url: fav.cover_url },
    platforms: []
  }));

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">My Favorites</h1>
        <p className="page-subtitle">
          {favorites.length} {favorites.length === 1 ? 'game' : 'games'} saved
        </p>
      </div>
      
      {!loading && favorites.length === 0 ? (
        <div className="empty-state">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          <p>No favorites yet. Start adding games you love!</p>
        </div>
      ) : (
        <GameGrid games={games} loading={loading} />
      )}
    </div>
  );
}

export default Favorites;
