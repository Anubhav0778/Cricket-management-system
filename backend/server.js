const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend static files
app.use(express.static('../frontend'));

// Routes
app.use('/api/players', require('./routes/players'));
app.use('/api/teams', require('./routes/teams'));
app.use('/api/matches', require('./routes/matches'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Cricket Management API is running', time: new Date() });
});

// Dashboard stats
app.get('/api/dashboard', async (req, res) => {
  const db = require('./config/db');
  try {
    const [[{ total_players }]] = await db.query('SELECT COUNT(*) AS total_players FROM players');
    const [[{ total_teams }]] = await db.query('SELECT COUNT(*) AS total_teams FROM teams');
    const [[{ total_matches }]] = await db.query('SELECT COUNT(*) AS total_matches FROM matches');
    const [[{ completed_matches }]] = await db.query("SELECT COUNT(*) AS completed_matches FROM matches WHERE status='completed'");
    const [top_batsmen] = await db.query('SELECT name, runs_scored, team_id FROM players ORDER BY runs_scored DESC LIMIT 3');
    const [top_bowlers] = await db.query('SELECT name, wickets_taken, team_id FROM players ORDER BY wickets_taken DESC LIMIT 3');
    const [recent_matches] = await db.query(
      `SELECT m.match_date, t1.name AS team1, t2.name AS team2, m.status, m.team1_score, m.team2_score
       FROM matches m JOIN teams t1 ON m.team1_id=t1.id JOIN teams t2 ON m.team2_id=t2.id
       ORDER BY m.match_date DESC LIMIT 5`
    );
    res.json({
      success: true,
      data: { total_players, total_teams, total_matches, completed_matches, top_batsmen, top_bowlers, recent_matches }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Cricket Management API running on http://localhost:${PORT}`);
});

module.exports = app;
