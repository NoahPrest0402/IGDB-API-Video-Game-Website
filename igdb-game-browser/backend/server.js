require('dotenv').config();
const express = require('express');
const cors = require('cors');
const gamesRoutes = require('./routes/games');
const favoritesRoutes = require('./routes/favorites');
const db = require('./config/db');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/games', gamesRoutes);
app.use('/api/favorites', favoritesRoutes);
process.on("uncaughtException", (err) => {
  console.error("🔥 CRASH:", err);
});
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
db.initializeDatabase()
  .then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to initialize database:', error);
    process.exit(1);
  });
