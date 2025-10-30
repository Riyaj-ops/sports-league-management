import { useEffect, useState } from "react";
import api from "../api";

export default function Matches() {
  const [matches, setMatches] = useState([]);
  const [teams, setTeams] = useState([]);
  const [newMatch, setNewMatch] = useState({
    Team1ID: "",
    Team2ID: "",
    Team1Score: 0,
    Team2Score: 0,
    MatchDate: "",
    Location: "Stadium",
  });

  useEffect(() => {
    fetchMatches();
    fetchTeams();
  }, []);

  const fetchMatches = async () => {
    const res = await api.get("/matches");
    setMatches(res.data);
  };

  const fetchTeams = async () => {
    const res = await api.get("/teams");
    setTeams(res.data);
  };

  const addMatch = async (e) => {
    e.preventDefault();
    await api.post("/matches", newMatch);
    setNewMatch({ Team1ID: "", Team2ID: "", Team1Score: 0, Team2Score: 0, MatchDate: "", Location: "Stadium" });
    fetchMatches();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Matches</h2>

      <form onSubmit={addMatch} className="grid grid-cols-2 gap-3 mb-6">
        <select
          className="border p-2 rounded"
          value={newMatch.Team1ID}
          onChange={(e) => setNewMatch({ ...newMatch, Team1ID: e.target.value })}
          required
        >
          <option value="">Select Team 1</option>
          {teams.map((t) => <option key={t.TeamID} value={t.TeamID}>{t.TeamName}</option>)}
        </select>

        <select
          className="border p-2 rounded"
          value={newMatch.Team2ID}
          onChange={(e) => setNewMatch({ ...newMatch, Team2ID: e.target.value })}
          required
        >
          <option value="">Select Team 2</option>
          {teams.map((t) => <option key={t.TeamID} value={t.TeamID}>{t.TeamName}</option>)}
        </select>

        <input
          type="date"
          className="border p-2 rounded"
          value={newMatch.MatchDate}
          onChange={(e) => setNewMatch({ ...newMatch, MatchDate: e.target.value })}
          required
        />

        <button className="bg-orange-600 text-white px-4 py-2 rounded col-span-2">
          Add Match
        </button>
      </form>

      <table className="w-full bg-white shadow-md rounded-lg">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3">Match ID</th>
            <th className="p-3">Team 1</th>
            <th className="p-3">Team 2</th>
            <th className="p-3">Date</th>
          </tr>
        </thead>
        <tbody>
          {matches.map((m) => (
            <tr key={m.MatchID} className="border-t">
              <td className="p-3">{m.MatchID}</td>
              <td className="p-3">{m.team1}</td>
              <td className="p-3">{m.team2}</td>
              <td className="p-3">{m.MatchDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
