CREATE DATABASE IF NOT EXISTS igdb;
USE igdb;

CREATE TABLE IF NOT EXISTS games (
  id INT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  summary TEXT NULL,
  cover TEXT NULL,
  platforms VARCHAR(255) NULL,
  genres VARCHAR(255) NULL,
  screenshots TEXT NULL,
  websites TEXT NULL,
  companies VARCHAR(255) NULL,
  rating DECIMAL(5,2) NULL,
  rating_count INT NULL,
  release_date DATE NULL
);

CREATE TABLE IF NOT EXISTS favorites (
  game_id INT PRIMARY KEY,
  game_name VARCHAR(255) NOT NULL,
  cover_url TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_favorites_game
    FOREIGN KEY (game_id) REFERENCES games(id)
    ON DELETE CASCADE
);

INSERT INTO games (
  id, name, summary, cover, platforms, genres, screenshots, websites, companies, rating, rating_count, release_date
) VALUES
  (
    1,
    'The Legend of Zelda: Breath of the Wild',
    'An open-world adventure where Link explores Hyrule, solves shrines, and battles Calamity Ganon.',
    'https://images.igdb.com/igdb/image/upload/t_cover_big/co1r7f.jpg',
    'Nintendo Switch,Wii U',
    'Adventure,Action,RPG',
    'https://images.igdb.com/igdb/image/upload/t_screenshot_big/sc6x1x.jpg,https://images.igdb.com/igdb/image/upload/t_screenshot_big/sc6x1z.jpg',
    'https://www.zelda.com/breath-of-the-wild/',
    'Nintendo',
    97.00,
    1543,
    '2017-03-03'
  ),
  (
    2,
    'Elden Ring',
    'A dark fantasy action RPG with expansive regions, punishing bosses, and deep character customization.',
    'https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg',
    'PC,PlayStation 5,Xbox Series X|S,PlayStation 4,Xbox One',
    'Action,RPG,Adventure',
    'https://images.igdb.com/igdb/image/upload/t_screenshot_big/sc8boi.jpg,https://images.igdb.com/igdb/image/upload/t_screenshot_big/sc8bok.jpg',
    'https://en.bandainamcoent.eu/elden-ring/elden-ring',
    'FromSoftware,Bandai Namco',
    96.00,
    1891,
    '2022-02-25'
  ),
  (
    3,
    'Hades',
    'Battle out of the Underworld in a fast-paced roguelike that remixes Greek mythology.',
    'https://images.igdb.com/igdb/image/upload/t_cover_big/co2d03.jpg',
    'PC,Nintendo Switch,PlayStation 5,Xbox Series X|S',
    'Action,Roguelike,Indie',
    'https://images.igdb.com/igdb/image/upload/t_screenshot_big/sc3l8q.jpg,https://images.igdb.com/igdb/image/upload/t_screenshot_big/sc3l8r.jpg',
    'https://www.supergiantgames.com/games/hades/',
    'Supergiant Games',
    93.00,
    1012,
    '2020-09-17'
  ),
  (
    4,
    'Cyberpunk 2077',
    'A first-person sci-fi RPG set in Night City, focused on mercenary V and branching character builds.',
    'https://images.igdb.com/igdb/image/upload/t_cover_big/co7497.jpg',
    'PC,PlayStation 5,Xbox Series X|S',
    'RPG,Action,Shooter',
    'https://images.igdb.com/igdb/image/upload/t_screenshot_big/sc7k1d.jpg,https://images.igdb.com/igdb/image/upload/t_screenshot_big/sc7k1e.jpg',
    'https://www.cyberpunk.net/',
    'CD Projekt RED',
    86.00,
    1744,
    '2020-12-10'
  ),
  (
    5,
    'Stardew Valley',
    'Build a farm, befriend the town, and shape a cozy life in this beloved indie sim.',
    'https://images.igdb.com/igdb/image/upload/t_cover_big/co2o4h.jpg',
    'PC,Nintendo Switch,PlayStation 4,Xbox One,Mobile',
    'Simulation,RPG,Indie',
    'https://images.igdb.com/igdb/image/upload/t_screenshot_big/sc4z2z.jpg,https://images.igdb.com/igdb/image/upload/t_screenshot_big/sc4z30.jpg',
    'https://www.stardewvalley.net/',
    'ConcernedApe',
    89.00,
    1328,
    '2016-02-26'
  )
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  summary = VALUES(summary),
  cover = VALUES(cover),
  platforms = VALUES(platforms),
  genres = VALUES(genres),
  screenshots = VALUES(screenshots),
  websites = VALUES(websites),
  companies = VALUES(companies),
  rating = VALUES(rating),
  rating_count = VALUES(rating_count),
  release_date = VALUES(release_date);
