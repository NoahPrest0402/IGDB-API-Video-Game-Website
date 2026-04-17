const db = require("../config/db");

function parseList(value) {
  if (!value) return [];

  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function toWebsite(url) {
  return {
    url,
    category: 1,
  };
}

function toCompany(name) {
  return {
    name,
    developer: true,
    publisher: false,
  };
}

function toPlatform(name) {
  return {
    name,
    abbreviation: name,
  };
}

function transformGame(game) {
  if (!game) return null;

  return {
    id: game.id,
    name: game.name || "Unknown",
    summary: game.summary || "No summary available.",
    cover: game.cover
      ? {
          url: game.cover,
          thumbnail: game.cover,
        }
      : null,
    genres: parseList(game.genres),
    platforms: parseList(game.platforms).map(toPlatform),
    screenshots: parseList(game.screenshots).map((url) => ({
      url,
      thumbnail: url,
    })),
    websites: parseList(game.websites).map(toWebsite),
    similarGames: [],
    rating: null,
    ratingCount: null,
    releaseDate: null,
    companies: parseList(game.companies).map(toCompany),
  };
}

function baseGameSelect() {
  return `
    SELECT
      g.game_id AS id,
      g.name,
      g.summary,
      (
        SELECT gc.url
        FROM game_covers gc
        WHERE gc.game_id = g.game_id
        ORDER BY gc.cover_id
        LIMIT 1
      ) AS cover,
      (
        SELECT GROUP_CONCAT(DISTINCT p.name ORDER BY p.name SEPARATOR ',')
        FROM game_platform gp
        JOIN platforms p ON p.platform_id = gp.platform_id
        WHERE gp.game_id = g.game_id
      ) AS platforms,
      (
        SELECT GROUP_CONCAT(DISTINCT ge.name ORDER BY ge.name SEPARATOR ',')
        FROM game_genre gg
        JOIN genres ge ON ge.genre_id = gg.genre_id
        WHERE gg.game_id = g.game_id
      ) AS genres,
      (
        SELECT GROUP_CONCAT(DISTINCT s.url ORDER BY s.screenshot_id SEPARATOR ',')
        FROM screenshots s
        WHERE s.game_id = g.game_id
      ) AS screenshots,
      (
        SELECT GROUP_CONCAT(DISTINCT w.url ORDER BY w.website_id SEPARATOR ',')
        FROM websites w
        WHERE w.game_id = g.game_id
      ) AS websites,
      NULL AS companies
    FROM games g
  `;
}

async function fetchGames(limit, offset) {
  const [rows] = await db.query(
    `${baseGameSelect()}
     ORDER BY g.name ASC
     LIMIT ? OFFSET ?`,
    [limit, offset]
  );

  return rows;
}

async function fetchGameById(id) {
  const [rows] = await db.query(
    `${baseGameSelect()}
     WHERE g.game_id = ?
     LIMIT 1`,
    [id]
  );

  return rows[0] || null;
}

async function fetchSimilarGames(id, genres, limit = 8) {
  const [linkedRows] = await db.query(
    `SELECT
       g.game_id AS id,
       g.name,
       (
         SELECT gc.url
         FROM game_covers gc
         WHERE gc.game_id = g.game_id
         ORDER BY gc.cover_id
         LIMIT 1
       ) AS cover
     FROM game_similar gs
     JOIN games g ON g.game_id = gs.similar_game_id
     WHERE gs.game_id = ?
     ORDER BY g.name ASC
     LIMIT ?`,
    [id, limit]
  );

  if (linkedRows.length) {
    return linkedRows.map((row) => ({
      id: row.id,
      name: row.name,
      cover: row.cover || null,
    }));
  }

  if (!genres.length) return [];

  const likeClauses = genres.map(() => "ge.name = ?").join(" OR ");
  const [rows] = await db.query(
    `SELECT DISTINCT
       g.game_id AS id,
       g.name,
       (
         SELECT gc.url
         FROM game_covers gc
         WHERE gc.game_id = g.game_id
         ORDER BY gc.cover_id
         LIMIT 1
       ) AS cover
     FROM games g
     JOIN game_genre gg ON gg.game_id = g.game_id
     JOIN genres ge ON ge.genre_id = gg.genre_id
     WHERE g.game_id <> ?
       AND (${likeClauses})
     ORDER BY g.name ASC
     LIMIT ?`,
    [id, ...genres, limit]
  );

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    cover: row.cover || null,
  }));
}

const gamesController = {
  async getGames(req, res) {
    const limit = Math.max(1, Math.min(Number(req.query.limit) || 20, 50));
    const offset = Math.max(0, Number(req.query.offset) || 0);

    try {
      const rows = await fetchGames(limit, offset);

      res.json({
        success: true,
        data: rows.map(transformGame),
      });
    } catch (error) {
      console.error("Failed to fetch games:", error);
      res.status(500).json({ success: false, error: "Failed to fetch games" });
    }
  },

  async searchGames(req, res) {
    const query = (req.query.q || "").trim();
    const limit = Math.max(1, Math.min(Number(req.query.limit) || 20, 50));

    if (!query) {
      return res.json({ success: true, data: [] });
    }

    try {
      const [rows] = await db.query(
        `${baseGameSelect()}
         WHERE g.name LIKE ?
         ORDER BY g.name ASC
         LIMIT ?`,
        [`%${query}%`, limit]
      );

      res.json({
        success: true,
        data: rows.map(transformGame),
      });
    } catch (error) {
      console.error("Failed to search games:", error);
      res.status(500).json({ success: false, error: "Failed to search games" });
    }
  },

  async getGameById(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
      return res.status(400).json({ success: false, error: "Invalid game id" });
    }

    try {
      const row = await fetchGameById(id);

      if (!row) {
        return res.status(404).json({ success: false, error: "Game not found" });
      }

      const game = transformGame(row);
      game.similarGames = await fetchSimilarGames(game.id, game.genres);

      res.json({
        success: true,
        data: game,
      });
    } catch (error) {
      console.error("Failed to fetch game:", error);
      res.status(500).json({ success: false, error: "Failed to fetch game" });
    }
  },
};

module.exports = gamesController;
