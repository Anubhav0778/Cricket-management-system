const request = require('supertest');
const app = require('../server');

// =============================================
// Cricket Management System - Unit Test Suite
// ISWE406L - Phase II Test Report
// =============================================

describe('Cricket Management System - API Tests', () => {

  // TEST CASE 1: Health Check
  describe('TC-01: API Health Check', () => {
    test('should return 200 OK with status message', async () => {
      const res = await request(app).get('/api/health');
      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('OK');
      expect(res.body.message).toContain('Cricket Management API is running');
    });
  });

  // TEST CASE 2: Get All Players
  describe('TC-02: Get All Players', () => {
    test('should return list of players with success:true', async () => {
      const res = await request(app).get('/api/players');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
    });
  });

  // TEST CASE 3: Create Player Validation
  describe('TC-03: Create Player - Input Validation', () => {
    test('should return 400 if name is missing', async () => {
      const res = await request(app)
        .post('/api/players')
        .send({ role: 'batsman', age: 25 });
      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('Name and role are required');
    });
  });

  // TEST CASE 4: Get All Teams
  describe('TC-04: Get All Teams', () => {
    test('should return list of teams with player count', async () => {
      const res = await request(app).get('/api/teams');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
    });
  });

  // TEST CASE 5: Schedule Match Validation
  describe('TC-05: Schedule Match - Same Team Validation', () => {
    test('should return 400 if same team plays against itself', async () => {
      const res = await request(app)
        .post('/api/matches')
        .send({ team1_id: 1, team2_id: 1, match_date: '2026-05-01', venue: 'Test Ground' });
      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('Teams must be different');
    });
  });

  // TEST CASE 6: Get Non-Existent Player
  describe('TC-06: Get Player - Not Found', () => {
    test('should return 404 for invalid player ID', async () => {
      const res = await request(app).get('/api/players/99999');
      expect(res.statusCode).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });

  // TEST CASE 7: Create Team Validation
  describe('TC-07: Create Team - Missing Name', () => {
    test('should return 400 if team name is missing', async () => {
      const res = await request(app)
        .post('/api/teams')
        .send({ coach_name: 'Test Coach' });
      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('Team name is required');
    });
  });

});
