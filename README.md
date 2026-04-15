# 🏏 Cricket Player and Match Management System

> ISWE406L – Agile Development Process and DevOps | Phase II  
> VIT Chennai | Team: Yokesh S (23MIS0557), Prem Kumar S (23MIS0578), Anubhav B (23MIS0457)

---

## 📌 Project Overview

A full-stack web application to manage cricket players, teams, and matches.  
Built with Node.js backend, HTML/CSS/JS frontend, MySQL database, and deployed on AWS.

---

## 🏗️ Tech Stack

| Layer       | Technology              |
|-------------|-------------------------|
| Frontend    | HTML5, CSS3, JavaScript |
| Backend     | Node.js + Express.js    |
| Database    | MySQL (AWS RDS)         |
| Hosting     | AWS EC2                 |
| CI/CD       | Jenkins                 |
| Version Control | Git + GitHub        |
| Testing     | Jest + Supertest        |

---

## 📁 Folder Structure

```
cricket-app/
├── frontend/
│   ├── index.html          # Dashboard
│   ├── css/
│   │   └── style.css
│   └── pages/
│       ├── players.html    # Player management
│       ├── teams.html      # Team management
│       ├── matches.html    # Match scheduling
│       └── leaderboard.html
│
├── backend/
│   ├── server.js           # Main Express server
│   ├── package.json
│   ├── .env.example
│   ├── config/
│   │   ├── db.js           # MySQL connection
│   │   └── schema.sql      # Database schema + seed data
│   ├── routes/
│   │   ├── players.js      # /api/players
│   │   ├── teams.js        # /api/teams
│   │   └── matches.js      # /api/matches
│   └── tests/
│       └── api.test.js     # Jest unit tests
│
└── docs/
    ├── architecture.md
    └── test-report.md
```

---

## ⚙️ Local Setup Instructions

### Prerequisites
- Node.js v18+
- MySQL 8.0+
- Git

### Step 1 — Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/cricket-management.git
cd cricket-management
```

### Step 2 — Setup database
```sql
mysql -u root -p
source backend/config/schema.sql
```

### Step 3 — Configure environment
```bash
cd backend
cp .env.example .env
# Edit .env with your MySQL credentials
```

### Step 4 — Install and run backend
```bash
cd backend
npm install
npm start
# API runs on http://localhost:3000
```

### Step 5 — Open frontend
```
Open frontend/index.html in your browser
```

---

## 🔌 API Endpoints

| Method | Endpoint             | Description              |
|--------|----------------------|--------------------------|
| GET    | /api/health          | Server health check      |
| GET    | /api/dashboard       | Dashboard statistics     |
| GET    | /api/players         | Get all players          |
| POST   | /api/players         | Create player            |
| PUT    | /api/players/:id     | Update player            |
| DELETE | /api/players/:id     | Delete player            |
| GET    | /api/teams           | Get all teams            |
| POST   | /api/teams           | Create team              |
| PUT    | /api/teams/:id       | Update team              |
| DELETE | /api/teams/:id       | Delete team              |
| GET    | /api/matches         | Get all matches          |
| POST   | /api/matches         | Schedule match           |
| PUT    | /api/matches/:id     | Update match result      |
| DELETE | /api/matches/:id     | Delete match             |

---

## 🧪 Running Tests
```bash
cd backend
npm test
```

---

## ☁️ AWS Deployment

- **EC2**: t2.micro instance running Node.js backend
- **RDS**: MySQL database instance
- **S3**: Static frontend files
- **IAM**: Role-based access

See `docs/architecture.md` for full deployment guide.

---

## 📋 Features

- ✅ Player profile management (add, edit, delete)
- ✅ Team creation and player assignment
- ✅ Match scheduling and score recording
- ✅ Performance dashboard
- ✅ Leaderboard (top batsmen & bowlers)
- ✅ Match history and results
- ✅ REST API with proper validation
- ✅ Responsive UI

---

## 🔄 CI/CD Pipeline (Jenkins)

1. Code push triggers Jenkins job
2. npm install + npm test
3. If tests pass → deploy to EC2
4. Notification sent on build result
