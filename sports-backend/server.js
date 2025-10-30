const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root", // your MySQL username
  password: "Riya8806805539#", // your MySQL password
  database: "SPORTAPP"
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL Connected to SPORTAPP Database!");
});

/* =====================================================
   🏆 LEAGUE ROUTES
===================================================== */

// Get all leagues
app.get("/leagues", (req, res) => {
  db.query("SELECT * FROM League", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// Add a new league
app.post("/leagues", (req, res) => {
  const { LeagueName, Season } = req.body;
  db.query(
    "INSERT INTO League (LeagueName, Season) VALUES (?, ?)",
    [LeagueName, Season],
    (err, result) => {
      if (err) throw err;
      res.json({ message: "✅ League added successfully!" });
    }
  );
});

/* =====================================================
   🏙️ TEAM ROUTES
===================================================== */

// Get all teams
app.get("/teams", (req, res) => {
  db.query("SELECT * FROM Team", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// Add team
app.post("/teams", (req, res) => {
  const { TeamName, City } = req.body;
  db.query(
    "INSERT INTO Team (TeamName, City) VALUES (?, ?)",
    [TeamName, City],
    (err, result) => {
      if (err) throw err;
      res.json({ message: "✅ Team added successfully!" });
    }
  );
});

// Delete team
app.delete("/teams/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM Team WHERE TeamID = ?", [id], (err, result) => {
    if (err) throw err;
    res.json({ message: "🗑️ Team deleted successfully!" });
  });
});

/* =====================================================
   👥 PLAYER ROUTES
===================================================== */

// Get all players with their team names
app.get("/players", (req, res) => {
  const sql = `
    SELECT p.PlayerID, p.PlayerName, p.Age, t.TeamName 
    FROM Player p 
    LEFT JOIN Team t ON p.TeamID = t.TeamID
  `;
  db.query(sql, (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// Add player
app.post("/players", (req, res) => {
  const { PlayerName, Age, TeamID } = req.body;
  db.query(
    "INSERT INTO Player (PlayerName, Age, TeamID) VALUES (?, ?, ?)",
    [PlayerName, Age, TeamID],
    (err, result) => {
      if (err) throw err;
      res.json({ message: "✅ Player added successfully!" });
    }
  );
});

/* =====================================================
   ⚖️ REFEREE ROUTES
===================================================== */

// Get referees
app.get("/referees", (req, res) => {
  db.query("SELECT * FROM Referee", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// Add referee
app.post("/referees", (req, res) => {
  const { RefereeName } = req.body;
  db.query(
    "INSERT INTO Referee (RefereeName) VALUES (?)",
    [RefereeName],
    (err, result) => {
      if (err) throw err;
      res.json({ message: "✅ Referee added successfully!" });
    }
  );
});

/* =====================================================
   ⚽ MATCH ROUTES
===================================================== */

// Get all matches (with team names, referee, and league)
app.get("/matches", (req, res) => {
  const sql = `
    SELECT m.MatchID, m.MatchNo, m.MatchDate, m.Location,
           l.LeagueName, r.RefereeName,
           t1.TeamName AS Team1, t2.TeamName AS Team2,
           m.Team1Score, m.Team2Score
    FROM Matches m
    JOIN League l ON m.LeagueID = l.LeagueID
    JOIN Referee r ON m.RefereeID = r.RefereeID
    JOIN Team t1 ON m.Team1ID = t1.TeamID
    JOIN Team t2 ON m.Team2ID = t2.TeamID
  `;
  db.query(sql, (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// Add match
app.post("/matches", (req, res) => {
  const { MatchNo, MatchDate, Location, LeagueID, RefereeID, Team1ID, Team2ID, Team1Score, Team2Score } = req.body;
  db.query(
    `INSERT INTO Matches (MatchNo, MatchDate, Location, LeagueID, RefereeID, Team1ID, Team2ID, Team1Score, Team2Score)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [MatchNo, MatchDate, Location, LeagueID, RefereeID, Team1ID, Team2ID, Team1Score, Team2Score],
    (err, result) => {
      if (err) throw err;
      res.json({ message: "✅ Match added successfully!" });
    }
  );
});

/* =====================================================
   🏅 LEADERBOARD (Calculated from Matches)
===================================================== */
app.get("/leaderboard", (req, res) => {
  const sql = `
    SELECT 
      t.TeamName,
      SUM(
        CASE 
          WHEN (m.Team1ID = t.TeamID AND m.Team1Score > m.Team2Score) 
            OR (m.Team2ID = t.TeamID AND m.Team2Score > m.Team1Score)
          THEN 3
          WHEN m.Team1Score = m.Team2Score THEN 1
          ELSE 0
        END
      ) AS Points
    FROM Team t
    LEFT JOIN Matches m ON t.TeamID IN (m.Team1ID, m.Team2ID)
    GROUP BY t.TeamID
    ORDER BY Points DESC
  `;
  db.query(sql, (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

/* =====================================================
   🚀 START SERVER
===================================================== */
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
