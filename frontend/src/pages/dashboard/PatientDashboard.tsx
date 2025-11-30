import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import DashboardContent from "../../components/DashboardContent";
export default function PatientDashboard() {
  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-950 text-gray-900 dark:text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <div className="flex-1 overflow-y-auto">
          <DashboardContent />
        </div>
      </div>
    </div>
  );
}
