import { Home, Users, Trophy, ListChecks, Gamepad, UserRound } from "lucide-react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const links = [
    { name: "Dashboard", path: "/", icon: <Home /> },
    { name: "Leagues", path: "/leagues", icon: <Trophy /> },
    { name: "Teams", path: "/teams", icon: <Users /> },
    { name: "Players", path: "/players", icon: <UserRound /> },
    { name: "Matches", path: "/matches", icon: <Gamepad /> },
    { name: "Leaderboard", path: "/leaderboard", icon: <ListChecks /> },
  ];

  return (
    <div className="w-64 h-screen bg-blue-800 text-white flex flex-col p-5">
      <h2 className="text-2xl font-bold mb-10 text-center">🏆 SPORTAPP</h2>
      <nav className="flex flex-col gap-4">
        {links.map(link => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded-lg ${isActive ? 'bg-blue-600' : 'hover:bg-blue-700'}`
            }
          >
            {link.icon}
            <span>{link.name}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
