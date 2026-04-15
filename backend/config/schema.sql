-- Cricket Player and Match Management System
-- Database Schema

CREATE DATABASE IF NOT EXISTS cricket_db;
USE cricket_db;

-- Users table (admins, coaches, players)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'coach', 'player', 'organizer') DEFAULT 'player',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Teams table
CREATE TABLE IF NOT EXISTS teams (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  coach_name VARCHAR(100),
  home_ground VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Players table
CREATE TABLE IF NOT EXISTS players (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  age INT,
  role ENUM('batsman', 'bowler', 'all-rounder', 'wicket-keeper') NOT NULL,
  team_id INT,
  matches_played INT DEFAULT 0,
  runs_scored INT DEFAULT 0,
  wickets_taken INT DEFAULT 0,
  batting_avg DECIMAL(5,2) DEFAULT 0.00,
  bowling_avg DECIMAL(5,2) DEFAULT 0.00,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE SET NULL
);

-- Matches table
CREATE TABLE IF NOT EXISTS matches (
  id INT AUTO_INCREMENT PRIMARY KEY,
  team1_id INT NOT NULL,
  team2_id INT NOT NULL,
  match_date DATE NOT NULL,
  venue VARCHAR(150),
  team1_score INT DEFAULT 0,
  team2_score INT DEFAULT 0,
  winner_id INT,
  status ENUM('scheduled', 'ongoing', 'completed') DEFAULT 'scheduled',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (team1_id) REFERENCES teams(id),
  FOREIGN KEY (team2_id) REFERENCES teams(id),
  FOREIGN KEY (winner_id) REFERENCES teams(id)
);

-- Sample seed data
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@cricket.com', '$2a$10$abcdefghij1234567890ab', 'admin'),
('Coach Ravi', 'ravi@cricket.com', '$2a$10$abcdefghij1234567890ab', 'coach');

INSERT INTO teams (name, coach_name, home_ground) VALUES
('Chennai Kings', 'Ravi Kumar', 'Chepauk Stadium'),
('Mumbai Stars', 'Suresh Raina', 'Wankhede Stadium'),
('Bangalore Eagles', 'Rahul Dravid', 'Chinnaswamy Stadium');

INSERT INTO players (name, age, role, team_id, matches_played, runs_scored, wickets_taken) VALUES
('Virat Singh', 25, 'batsman', 1, 10, 450, 0),
('Rohit Mehta', 28, 'bowler', 1, 8, 50, 12),
('MS Kumar', 30, 'wicket-keeper', 2, 15, 380, 0),
('Jasprit Shah', 24, 'bowler', 2, 12, 30, 20),
('Hardik Patel', 27, 'all-rounder', 3, 11, 290, 8);

INSERT INTO matches (team1_id, team2_id, match_date, venue, team1_score, team2_score, winner_id, status) VALUES
(1, 2, '2026-04-05', 'Chepauk Stadium', 185, 172, 1, 'completed'),
(2, 3, '2026-04-10', 'Wankhede Stadium', 160, 165, 3, 'completed'),
(1, 3, '2026-04-18', 'Chinnaswamy Stadium', 0, 0, NULL, 'scheduled');
