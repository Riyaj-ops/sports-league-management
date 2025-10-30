import { useEffect, useState } from "react";
import api from "../api";

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [newTeam, setNewTeam] = useState({ TeamName: "", City: "" });

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    const res = await api.get("/teams");
    setTeams(res.data);
  };

  const addTeam = async (e) => {
    e.preventDefault();
    await api.post("/teams", newTeam);
    setNewTeam({ TeamName: "", City: "" });
    fetchTeams();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Teams</h2>

      <form onSubmit={addTeam} className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Team Name"
          className="border p-2 rounded"
          value={newTeam.TeamName}
          onChange={(e) => setNewTeam({ ...newTeam, TeamName: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="City"
          className="border p-2 rounded"
          value={newTeam.City}
          onChange={(e) => setNewTeam({ ...newTeam, City: e.target.value })}
          required
        />
        <button className="bg-blue-600 text-white px-4 rounded">Add</button>
      </form>

      <table className="w-full bg-white shadow-md rounded-lg">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 text-left">ID</th>
            <th className="p-3 text-left">Team Name</th>
            <th className="p-3 text-left">City</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((team) => (
            <tr key={team.TeamID} className="border-t">
              <td className="p-3">{team.TeamID}</td>
              <td className="p-3">{team.TeamName}</td>
              <td className="p-3">{team.City}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
