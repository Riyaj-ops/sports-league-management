import { useEffect, useState } from "react";
import api from "../api";

export default function Leagues() {
  const [leagues, setLeagues] = useState([]);
  const [newLeague, setNewLeague] = useState({ LeagueName: "", Season: "" });

  useEffect(() => {
    fetchLeagues();
  }, []);

  const fetchLeagues = async () => {
    const res = await api.get("/leagues");
    setLeagues(res.data);
  };

  const addLeague = async (e) => {
    e.preventDefault();
    await api.post("/leagues", newLeague);
    setNewLeague({ LeagueName: "", Season: "" });
    fetchLeagues();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Leagues</h2>

      <form onSubmit={addLeague} className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="League Name"
          className="border p-2 rounded"
          value={newLeague.LeagueName}
          onChange={(e) => setNewLeague({ ...newLeague, LeagueName: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Season"
          className="border p-2 rounded"
          value={newLeague.Season}
          onChange={(e) => setNewLeague({ ...newLeague, Season: e.target.value })}
          required
        />
        <button className="bg-purple-600 text-white px-4 rounded">Add</button>
      </form>

      <table className="w-full bg-white shadow-md rounded-lg">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 text-left">ID</th>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Season</th>
          </tr>
        </thead>
        <tbody>
          {leagues.map((league) => (
            <tr key={league.LeagueID} className="border-t">
              <td className="p-3">{league.LeagueID}</td>
              <td className="p-3">{league.LeagueName}</td>
              <td className="p-3">{league.Season}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
