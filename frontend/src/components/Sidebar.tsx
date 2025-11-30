import { HomeIcon, UserIcon, CalendarIcon, Building2Icon } from "lucide-react";
import { Link } from "react-router";

export default function Sidebar() {
  const menuItems = [
    { name: "Dashboard", icon: <HomeIcon />, path: "/dashboard" },
    { name: "Appointments", icon: <CalendarIcon />, path: "/appointments" },
    { name: "Patients", icon: <UserIcon />, path: "/users" },
    { name: "Profile", icon: <UserIcon />, path: "/profile" },
    { name: "Settings", icon: <Building2Icon />, path: "/settings" },
  ];

  return (
    <div className="w-64 bg-white dark:bg-gray-900 shadow-md h-screen flex flex-col">
      <div className="px-6 py-4 text-xl font-bold text-gray-800 dark:text-white">
        My Dashboard
      </div>
      <nav className="flex-1 px-2 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 rounded-md transition-colors"
          >
            <span className="mr-3">{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}
