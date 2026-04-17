import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

function GameCard({ game }) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(game.id);

  const handleClick = () => {
    navigate(`/game/${game.id}`);
  };

  const handleFavoriteClick = async (e) => {
    e.stopPropagation();
    try {
      await toggleFavorite(game);
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
    }
  };

  const placeholderImage = 'data:image/svg+xml,%3Csvg xmlns="[w3.org](http://www.w3.org/2000/svg)" width="200" height="267" viewBox="0 0 200 267"%3E%3Crect fill="%23242424" width="200" height="267"/%3E%3Ctext fill="%23666" font-family="sans-serif" font-size="14" x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle"%3ENo Image%3C/text%3E%3C/svg%3E';

  return (
    <div className="game-card" onClick={handleClick}>
      <button 
        className={`favorite-btn ${favorited ? 'active' : ''}`}
        onClick={handleFavoriteClick}
        aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill={favorited ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </button>
      
      <img 
        src={game.cover?.url || game.cover_url || placeholderImage} 
        alt={game.name}
        className="game-card-image"
        loading="eager"
        decoding="sync"
      />
      
      <div className="game-card-content">
        <h3 className="game-card-title">{game.name || game.game_name}</h3>
        {game.platforms && game.platforms.length > 0 && (
          <div className="game-card-platforms">
            {game.platforms.slice(0, 4).map((platform, index) => (
              <span key={index} className="platform-tag">
                {platform.abbreviation || platform.name}
              </span>
            ))}
            {game.platforms.length > 4 && (
              <span className="platform-tag">+{game.platforms.length - 4}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default GameCard;
