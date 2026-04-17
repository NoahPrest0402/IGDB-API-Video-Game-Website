const db = require("../config/db");

const favoritesController = {
  async getFavorites(req, res) {
    try {
      const [rows] = await db.query(
        `SELECT game_id, game_name, cover_url, created_at
         FROM favorites
         ORDER BY created_at DESC, game_name ASC`
      );

      res.json({
        success: true,
        data: rows,
      });
    } catch (error) {
      console.error("Error fetching favorites:", error);
      res.status(500).json({ success: false, error: "Failed to fetch favorites" });
    }
  },

  async addFavorite(req, res) {
    try {
      const { gameId, gameName, coverUrl } = req.body;

      if (!gameId || !gameName) {
        return res.status(400).json({
          success: false,
          error: "gameId and gameName are required",
        });
      }

      await db.query(
        `INSERT INTO favorites (game_id, game_name, cover_url)
         VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE
           game_name = VALUES(game_name),
           cover_url = VALUES(cover_url)`,
        [gameId, gameName, coverUrl || null]
      );

      res.json({
        success: true,
        data: {
          game_id: Number(gameId),
          game_name: gameName,
          cover_url: coverUrl || null,
        },
        message: "Game added to favorites",
      });
    } catch (error) {
      console.error("Error adding favorite:", error);
      res.status(500).json({ success: false, error: "Failed to add favorite" });
    }
  },

  async removeFavorite(req, res) {
    try {
      const gameId = Number(req.params.gameId);

      if (!Number.isInteger(gameId)) {
        return res.status(400).json({ success: false, error: "Invalid game id" });
      }

      const [result] = await db.query(
        `DELETE FROM favorites
         WHERE game_id = ?`,
        [gameId]
      );

      if (!result.affectedRows) {
        return res.status(404).json({
          success: false,
          error: "Game not found in favorites",
        });
      }

      res.json({
        success: true,
        message: "Game removed from favorites",
      });
    } catch (error) {
      console.error("Error removing favorite:", error);
      res.status(500).json({ success: false, error: "Failed to remove favorite" });
    }
  },

  async checkFavorite(req, res) {
    try {
      const gameId = Number(req.params.gameId);

      if (!Number.isInteger(gameId)) {
        return res.status(400).json({ success: false, error: "Invalid game id" });
      }

      const [rows] = await db.query(
        `SELECT 1
         FROM favorites
         WHERE game_id = ?
         LIMIT 1`,
        [gameId]
      );

      res.json({
        success: true,
        isFavorite: rows.length > 0,
      });
    } catch (error) {
      console.error("Error checking favorite:", error);
      res.status(500).json({ success: false, error: "Failed to check favorite" });
    }
  },
};

module.exports = favoritesController;
