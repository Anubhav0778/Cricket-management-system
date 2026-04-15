const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET all teams with player count
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT t.*, COUNT(p.id) AS player_count 
       FROM teams t LEFT JOIN players p ON t.id = p.team_id 
       GROUP BY t.id ORDER BY t.name`
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single team with players
router.get('/:id', async (req, res) => {
  try {
    const [team] = await db.query('SELECT * FROM teams WHERE id = ?', [req.params.id]);
    if (team.length === 0) return res.status(404).json({ success: false, message: 'Team not found' });
    const [players] = await db.query('SELECT * FROM players WHERE team_id = ?', [req.params.id]);
    res.json({ success: true, data: { ...team[0], players } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create team
router.post('/', async (req, res) => {
  const { name, coach_name, home_ground } = req.body;
  if (!name) return res.status(400).json({ success: false, message: 'Team name is required' });
  try {
    const [result] = await db.query(
      'INSERT INTO teams (name, coach_name, home_ground) VALUES (?, ?, ?)',
      [name, coach_name || '', home_ground || '']
    );
    res.status(201).json({ success: true, message: 'Team created', id: result.insertId });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update team
router.put('/:id', async (req, res) => {
  const { name, coach_name, home_ground } = req.body;
  try {
    await db.query(
      'UPDATE teams SET name=?, coach_name=?, home_ground=? WHERE id=?',
      [name, coach_name, home_ground, req.params.id]
    );
    res.json({ success: true, message: 'Team updated' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE team
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM teams WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Team deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
