const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET all players
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT p.*, t.name AS team_name 
       FROM players p 
       LEFT JOIN teams t ON p.team_id = t.id 
       ORDER BY p.runs_scored DESC`
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single player
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT p.*, t.name AS team_name 
       FROM players p LEFT JOIN teams t ON p.team_id = t.id 
       WHERE p.id = ?`, [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'Player not found' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create player
router.post('/', async (req, res) => {
  const { name, age, role, team_id, runs_scored, wickets_taken, matches_played } = req.body;
  if (!name || !role) return res.status(400).json({ success: false, message: 'Name and role are required' });
  try {
    const [result] = await db.query(
      `INSERT INTO players (name, age, role, team_id, runs_scored, wickets_taken, matches_played) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, age || 0, role, team_id || null, runs_scored || 0, wickets_taken || 0, matches_played || 0]
    );
    res.status(201).json({ success: true, message: 'Player created', id: result.insertId });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update player
router.put('/:id', async (req, res) => {
  const { name, age, role, team_id, runs_scored, wickets_taken, matches_played } = req.body;
  try {
    await db.query(
      `UPDATE players SET name=?, age=?, role=?, team_id=?, runs_scored=?, wickets_taken=?, matches_played=? 
       WHERE id=?`,
      [name, age, role, team_id || null, runs_scored, wickets_taken, matches_played, req.params.id]
    );
    res.json({ success: true, message: 'Player updated' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE player
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM players WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Player deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
