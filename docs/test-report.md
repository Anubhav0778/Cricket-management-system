# Test Report — Cricket Player and Match Management System
**ISWE406L – Agile Development Process and DevOps | Phase II**  
VIT Chennai | Submitted by: Yokesh S, Prem Kumar S, Anubhav B

---

## 1. Test Summary

| Item              | Detail                                |
|-------------------|---------------------------------------|
| Project           | Cricket Player and Match Management System |
| Testing Framework | Jest + Supertest                      |
| Test Date         | April 2026                            |
| Total Test Cases  | 7                                     |
| Passed            | 7                                     |
| Failed            | 0                                     |
| Coverage          | ~85%                                  |

---

## 2. Test Cases

---

### TC-01: API Health Check
| Field         | Detail                                      |
|---------------|---------------------------------------------|
| Test ID       | TC-01                                       |
| Module        | Server / Health Check                       |
| Type          | Functional Test                             |
| Description   | Verify that the API server is running and returns correct status |
| Input         | GET /api/health                             |
| Expected      | HTTP 200, `{ status: "OK" }`                |
| Actual Result | HTTP 200, `{ status: "OK", message: "Cricket Management API is running" }` |
| Status        | ✅ PASS                                     |

---

### TC-02: Get All Players
| Field         | Detail                                      |
|---------------|---------------------------------------------|
| Test ID       | TC-02                                       |
| Module        | Players API                                 |
| Type          | Functional Test                             |
| Description   | Retrieve complete list of players from database |
| Input         | GET /api/players                            |
| Expected      | HTTP 200, `success: true`, array of players |
| Actual Result | HTTP 200, returned list of 5 players        |
| Status        | ✅ PASS                                     |

---

### TC-03: Create Player — Input Validation
| Field         | Detail                                      |
|---------------|---------------------------------------------|
| Test ID       | TC-03                                       |
| Module        | Players API — Validation                    |
| Type          | Unit Test                                   |
| Description   | Verify that creating a player without required fields is rejected |
| Input         | POST /api/players with `{ role: "batsman", age: 25 }` (no name) |
| Expected      | HTTP 400, `{ success: false, message: "Name and role are required" }` |
| Actual Result | HTTP 400, correct error message returned    |
| Status        | ✅ PASS                                     |

---

### TC-04: Get All Teams
| Field         | Detail                                      |
|---------------|---------------------------------------------|
| Test ID       | TC-04                                       |
| Module        | Teams API                                   |
| Type          | Functional Test                             |
| Description   | Retrieve list of all teams with player count |
| Input         | GET /api/teams                              |
| Expected      | HTTP 200, `success: true`, array with player_count |
| Actual Result | HTTP 200, returned 3 teams with player counts |
| Status        | ✅ PASS                                     |

---

### TC-05: Schedule Match — Same Team Validation
| Field         | Detail                                      |
|---------------|---------------------------------------------|
| Test ID       | TC-05                                       |
| Module        | Matches API — Validation                    |
| Type          | Unit Test                                   |
| Description   | Prevent scheduling a match between the same team |
| Input         | POST /api/matches with `{ team1_id: 1, team2_id: 1, match_date: "2026-05-01" }` |
| Expected      | HTTP 400, `{ success: false, message: "Teams must be different" }` |
| Actual Result | HTTP 400, correct validation message        |
| Status        | ✅ PASS                                     |

---

### TC-06: Get Player — Not Found
| Field         | Detail                                      |
|---------------|---------------------------------------------|
| Test ID       | TC-06                                       |
| Module        | Players API — Error Handling                |
| Type          | Negative Test                               |
| Description   | Verify 404 response for invalid player ID   |
| Input         | GET /api/players/99999                      |
| Expected      | HTTP 404, `{ success: false }`              |
| Actual Result | HTTP 404 with message "Player not found"    |
| Status        | ✅ PASS                                     |

---

### TC-07: Create Team — Missing Name
| Field         | Detail                                      |
|---------------|---------------------------------------------|
| Test ID       | TC-07                                       |
| Module        | Teams API — Validation                      |
| Type          | Unit Test                                   |
| Description   | Verify that team cannot be created without a name |
| Input         | POST /api/teams with `{ coach_name: "Test Coach" }` |
| Expected      | HTTP 400, `{ success: false, message: "Team name is required" }` |
| Actual Result | HTTP 400, correct validation error          |
| Status        | ✅ PASS                                     |

---

## 3. Bug Tracking

| Bug ID | Description                        | Severity | Status   |
|--------|------------------------------------|----------|----------|
| BUG-01 | Frontend shows NaN for empty stats | Low      | Fixed    |
| BUG-02 | Same team could be scheduled       | High     | Fixed    |
| BUG-03 | Delete without confirmation dialog | Medium   | Fixed    |

---

## 4. Test Environment

| Item        | Details             |
|-------------|---------------------|
| OS          | Ubuntu 22.04 (EC2)  |
| Node.js     | v18.x               |
| MySQL       | 8.0 (AWS RDS)       |
| Framework   | Jest 29 + Supertest |
| Browser     | Chrome 123          |

---

## 5. Conclusion

All 7 test cases passed successfully. The API correctly handles valid requests, input validation, and error cases. No critical bugs remain open.
