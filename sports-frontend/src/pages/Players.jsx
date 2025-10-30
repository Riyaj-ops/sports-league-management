import { useEffect, useState } from "react";
import api from "../api";

export default function Players() {
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [newPlayer, setNewPlayer] = useState({ PlayerName: "", Age: "", TeamID: "" });

  useEffect(() => {
    fetchPlayers();
    fetchTeams();
  }, []);

  const fetchPlayers = async () => {
    const res = await api.get("/players");
    setPlayers(res.data);
  };

  const fetchTeams = async () => {
    const res = await api.get("/teams");
    setTeams(res.data);
  };

  const addPlayer = async (e) => {
    e.preventDefault();
    await api.post("/players", newPlayer);
    setNewPlayer({ PlayerName: "", Age: "", TeamID: "" });
    fetchPlayers();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Players</h2>

      <form onSubmit={addPlayer} className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Player Name"
          className="border p-2 rounded"
          value={newPlayer.PlayerName}
          onChange={(e) => setNewPlayer({ ...newPlayer, PlayerName: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Age"
          className="border p-2 rounded"
          value={newPlayer.Age}
          onChange={(e) => setNewPlayer({ ...newPlayer, Age: e.target.value })}
          required
        />
        <select
          className="border p-2 rounded"
          value={newPlayer.TeamID}
          onChange={(e) => setNewPlayer({ ...newPlayer, TeamID: e.target.value })}
          required
        >
          <option value="">Select Team</option>
          {teams.map((team) => (
            <option key={team.TeamID} value={team.TeamID}>{team.TeamName}</option>
          ))}
        </select>
        <button className="bg-green-600 text-white px-4 rounded">Add</button>
      </form>

      <table className="w-full bg-white shadow-md rounded-lg">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 text-left">ID</th>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Age</th>
            <th className="p-3 text-left">Team</th>
          </tr>
        </thead>
        <tbody>
          {players.map((p) => (
            <tr key={p.PlayerID} className="border-t">
              <td className="p-3">{p.PlayerID}</td>
              <td className="p-3">{p.PlayerName}</td>
              <td className="p-3">{p.Age}</td>
              <td className="p-3">{p.TeamName}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
