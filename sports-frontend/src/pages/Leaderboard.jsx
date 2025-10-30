import { useEffect, useState } from "react";
import api from "../api";

export default function Leaderboard() {
  const [board, setBoard] = useState([]);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    const res = await api.get("/leaderboard");
    setBoard(res.data);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Leaderboard</h2>

      <table className="w-full bg-white shadow-md rounded-lg">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3">Rank</th>
            <th className="p-3">Team</th>
            <th className="p-3">Points</th>
          </tr>
        </thead>
        <tbody>
          {board.map((b, index) => (
            <tr key={index} className="border-t">
              <td className="p-3 font-semibold">{index + 1}</td>
              <td className="p-3">{b.team_name}</td>
              <td className="p-3">{b.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
