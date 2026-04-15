const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET all matches
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT m.*, 
        t1.name AS team1_name, t2.name AS team2_name, w.name AS winner_name
       FROM matches m
       JOIN teams t1 ON m.team1_id = t1.id
       JOIN teams t2 ON m.team2_id = t2.id
       LEFT JOIN teams w ON m.winner_id = w.id
       ORDER BY m.match_date DESC`
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single match
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT m.*, t1.name AS team1_name, t2.name AS team2_name, w.name AS winner_name
       FROM matches m
       JOIN teams t1 ON m.team1_id = t1.id
       JOIN teams t2 ON m.team2_id = t2.id
       LEFT JOIN teams w ON m.winner_id = w.id
       WHERE m.id = ?`, [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'Match not found' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST schedule match
router.post('/', async (req, res) => {
  const { team1_id, team2_id, match_date, venue } = req.body;
  if (!team1_id || !team2_id || !match_date)
    return res.status(400).json({ success: false, message: 'Teams and date are required' });
  if (team1_id === team2_id)
    return res.status(400).json({ success: false, message: 'Teams must be different' });
  try {
    const [result] = await db.query(
      'INSERT INTO matches (team1_id, team2_id, match_date, venue) VALUES (?, ?, ?, ?)',
      [team1_id, team2_id, match_date, venue || '']
    );
    res.status(201).json({ success: true, message: 'Match scheduled', id: result.insertId });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update match score/result
router.put('/:id', async (req, res) => {
  const { team1_score, team2_score, winner_id, status } = req.body;
  try {
    await db.query(
      'UPDATE matches SET team1_score=?, team2_score=?, winner_id=?, status=? WHERE id=?',
      [team1_score, team2_score, winner_id || null, status, req.params.id]
    );
    res.json({ success: true, message: 'Match updated' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE match
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM matches WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Match deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
