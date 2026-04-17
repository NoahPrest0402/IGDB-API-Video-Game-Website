const API_BASE = "http://localhost:5000/api";

async function handleResponse(response) {
  let data;

  try {
    data = await response.json();
  } catch (err) {
    // 👇 This catches invalid JSON (VERY important)
    const text = await response.text();
    console.error("Non-JSON response:", text);

    throw new Error("Server did not return valid JSON");
  }

  if (!response.ok) {
    console.error("API Error:", data);
    throw new Error(data.error || "Something went wrong");
  }

  return data;
}

export const gamesApi = {
  async getGames(limit = 20, offset = 0) {
    const response = await fetch(
      `${API_BASE}/games?limit=${limit}&offset=${offset}`
    );
    return handleResponse(response);
  },

  async searchGames(query, limit = 20) {
    const response = await fetch(
      `${API_BASE}/games/search?q=${encodeURIComponent(query)}&limit=${limit}`
    );
    return handleResponse(response);
  },

  async getGameById(id) {
    const response = await fetch(`${API_BASE}/games/${id}`);
    return handleResponse(response);
  }
};

export const favoritesApi = {
  async getFavorites() {
    const response = await fetch(`${API_BASE}/favorites`);
    return handleResponse(response);
  },

  async addFavorite(game) {
    const response = await fetch(`${API_BASE}/favorites`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        gameId: game.id,
        gameName: game.name,
        coverUrl: game.cover?.url || game.cover_url || null
      })
    });

    return handleResponse(response);
  },

  async removeFavorite(gameId) {
    const response = await fetch(`${API_BASE}/favorites/${gameId}`, {
      method: "DELETE"
    });

    return handleResponse(response);
  },

  async checkFavorite(gameId) {
    const response = await fetch(
      `${API_BASE}/favorites/check/${gameId}`
    );

    return handleResponse(response);
  }
};