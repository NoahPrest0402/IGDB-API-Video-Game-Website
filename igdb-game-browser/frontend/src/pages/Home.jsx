import { useState, useEffect } from 'react';
import GameGrid from '../components/GameGrid';
import { gamesApi } from '../services/api';

function Home() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        setLoading(true);
        const response = await gamesApi.getGames(20, 0);
        setGames(response.data);
      } catch (err) {
        setError(err.message || 'Failed to load games');
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Popular Games</h1>
        <p className="page-subtitle">Browse the top-rated games from the local SQL database</p>
      </div>
      <GameGrid games={games} loading={loading} error={error} />
    </div>
  );
}

export default Home;
