import { useEffect, useState } from "react";
import api from "../api";

export default function Dashboard() {
  const [stats, setStats] = useState({ leagues: 0, teams: 0, players: 0, matches: 0 });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const [leagues, teams, players, matches] = await Promise.all([
      api.get("/leagues"),
      api.get("/teams"),
      api.get("/players"),
      api.get("/matches"),
    ]);

    setStats({
      leagues: leagues.data.length,
      teams: teams.data.length,
      players: players.data.length,
      matches: matches.data.length,
    });
  };

  const cards = [
    { title: "Leagues", value: stats.leagues, color: "bg-purple-500" },
    { title: "Teams", value: stats.teams, color: "bg-blue-500" },
    { title: "Players", value: stats.players, color: "bg-green-500" },
    { title: "Matches", value: stats.matches, color: "bg-orange-500" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((c, i) => (
          <div key={i} className={`p-6 rounded-xl text-white shadow-md ${c.color}`}>
            <h3 className="text-lg">{c.title}</h3>
            <p className="text-3xl font-bold mt-2">{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
