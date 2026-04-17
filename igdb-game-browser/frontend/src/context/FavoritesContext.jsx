import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { favoritesApi } from '../services/api';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = useCallback(async () => {
    try {
      const response = await favoritesApi.getFavorites();
      setFavorites(response.data || []);
    } catch (error) {
      console.error('Failed to load favorites:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  const isFavorite = useCallback((gameId) => {
    return favorites.some(fav => fav.game_id === gameId);
  }, [favorites]);

  const addFavorite = useCallback(async (game) => {
    try {
      await favoritesApi.addFavorite(game);
      setFavorites(prev => [...prev, {
        game_id: game.id,
        game_name: game.name,
        cover_url: game.cover?.url || game.cover_url
      }]);
    } catch (error) {
      console.error('Failed to add favorite:', error);
      throw error;
    }
  }, []);

  const removeFavorite = useCallback(async (gameId) => {
    try {
      await favoritesApi.removeFavorite(gameId);
      setFavorites(prev => prev.filter(fav => fav.game_id !== gameId));
    } catch (error) {
      console.error('Failed to remove favorite:', error);
      throw error;
    }
  }, []);

  const toggleFavorite = useCallback(async (game) => {
    if (isFavorite(game.id)) {
      await removeFavorite(game.id);
    } else {
      await addFavorite(game);
    }
  }, [isFavorite, removeFavorite, addFavorite]);

  return (
    <FavoritesContext.Provider value={{
      favorites,
      loading,
      isFavorite,
      addFavorite,
      removeFavorite,
      toggleFavorite,
      refreshFavorites: loadFavorites
    }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}
