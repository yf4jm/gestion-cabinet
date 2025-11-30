import { LogOutIcon } from "lucide-react";
import { logoutUser } from "../backend/auth/logoutUser";
export default function Navbar() {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-900 shadow">
      <h1 className="text-lg font-semibold text-gray-800 dark:text-white">
        Dashboard
      </h1>
      <button 
      
        onClick={logoutUser}
      className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors rounded-md">
        <LogOutIcon className="mr-2" />
        Logout
      </button>
    </div>
  );
}
