import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

const WEBSITE_LABELS = {
  1: 'Official',
  2: 'Wikia',
  3: 'Wikipedia',
  4: 'Facebook',
  5: 'Twitter',
  6: 'Twitch',
  8: 'Instagram',
  9: 'YouTube',
  10: 'iPhone',
  11: 'iPad',
  12: 'Android',
  13: 'Steam',
  14: 'Reddit',
  15: 'Itch',
  16: 'Epic Games',
  17: 'GOG',
  18: 'Discord'
};

function GameDetail({ game }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(game.id);

  const handleFavoriteClick = async () => {
    try {
      await toggleFavorite(game);
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const placeholderImage = 'data:image/svg+xml,%3Csvg xmlns="[w3.org](http://www.w3.org/2000/svg)" width="300" height="400" viewBox="0 0 300 400"%3E%3Crect fill="%23242424" width="300" height="400"/%3E%3Ctext fill="%23666" font-family="sans-serif" font-size="14" x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle"%3ENo Image%3C/text%3E%3C/svg%3E';

  return (
    <div className="game-detail">
      <div className="game-detail-header">
        <img 
          src={game.cover?.url || placeholderImage} 
          alt={game.name}
          className="game-detail-cover"
          loading="eager"
          decoding="sync"
        />
        
        <div className="game-detail-info">
          <h1 className="game-detail-title">{game.name}</h1>
          
          <div className="game-detail-meta">
            {game.rating && (
              <span className="rating-badge">
                ⭐ {game.rating}%
              </span>
            )}
            <span className="release-date">
              Released: {formatDate(game.releaseDate)}
            </span>
          </div>

          <button 
            className={`btn ${favorited ? 'btn-secondary' : 'btn-primary'}`}
            onClick={handleFavoriteClick}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill={favorited ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            {favorited ? 'Remove from Favorites' : 'Add to Favorites'}
          </button>

          {game.summary && (
            <p className="game-detail-summary">{game.summary}</p>
          )}

          {game.companies && game.companies.length > 0 && (
            <div className="game-detail-section">
              <h3 className="section-title">Developer/Publisher</h3>
              <div className="tag-list">
                {game.companies.map((company, index) => (
                  <span key={index} className="tag">
                    {company.name} {company.developer && '(Dev)'} {company.publisher && '(Pub)'}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {game.genres && game.genres.length > 0 && (
        <div className="game-detail-section">
          <h3 className="section-title">Genres</h3>
          <div className="tag-list">
            {game.genres.map((genre, index) => (
              <span key={index} className="tag">{genre}</span>
            ))}
          </div>
        </div>
      )}

      {game.platforms && game.platforms.length > 0 && (
        <div className="game-detail-section">
          <h3 className="section-title">Platforms</h3>
          <div className="tag-list">
            {game.platforms.map((platform, index) => (
              <span key={index} className="tag">{platform.name}</span>
            ))}
          </div>
        </div>
      )}

      {game.screenshots && game.screenshots.length > 0 && (
        <div className="game-detail-section">
          <h3 className="section-title">Screenshots</h3>
          <div className="screenshots-grid">
            {game.screenshots.slice(0, 6).map((screenshot, index) => (
              <a 
                key={index} 
                href={screenshot.url} 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <img 
                  src={screenshot.thumbnail || screenshot.url} 
                  alt={`Screenshot ${index + 1}`}
                  className="screenshot"
                  loading="eager"
                  decoding="sync"
                />
              </a>
            ))}
          </div>
        </div>
      )}

      {game.websites && game.websites.length > 0 && (
        <div className="game-detail-section">
          <h3 className="section-title">Links</h3>
          <div className="websites-list">
            {game.websites.map((website, index) => (
              <a 
                key={index}
                href={website.url}
                target="_blank"
                rel="noopener noreferrer"
                className="website-link"
              >
                {WEBSITE_LABELS[website.category] || 'Link'}
              </a>
            ))}
          </div>
        </div>
      )}

      {game.similarGames && game.similarGames.length > 0 && (
        <div className="game-detail-section">
          <h3 className="section-title">Similar Games</h3>
          <div className="similar-games-grid">
            {game.similarGames.slice(0, 8).map((similar) => (
              <Link 
                key={similar.id} 
                to={`/game/${similar.id}`}
                className="similar-game-card"
              >
                <img 
                  src={similar.cover || placeholderImage}
                  alt={similar.name}
                  className="similar-game-image"
                  loading="eager"
                  decoding="sync"
                />
                <p className="similar-game-title">{similar.name}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default GameDetail;
