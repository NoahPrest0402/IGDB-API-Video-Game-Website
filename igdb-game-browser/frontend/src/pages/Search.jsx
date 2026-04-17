import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import GameGrid from '../components/GameGrid';
import { gamesApi } from '../services/api';

function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) {
      setGames([]);
      return;
    }

    const searchGames = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await gamesApi.searchGames(query);
        setGames(response.data);
      } catch (err) {
        setError(err.message || 'Search failed');
      } finally {
        setLoading(false);
      }
    };

    searchGames();
  }, [query]);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Search Results</h1>
        {query && (
          <p className="page-subtitle">
            Showing results for "{query}" ({games.length} found)
          </p>
        )}
      </div>
      
      {!query ? (
        <div className="empty-state">
          <p>Enter a search term to find games</p>
        </div>
      ) : (
        <GameGrid games={games} loading={loading} error={error} />
      )}
    </div>
  );
}

export default Search;
