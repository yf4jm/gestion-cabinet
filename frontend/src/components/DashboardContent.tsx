import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    LineChart,
    Line,
    CartesianGrid,
  } from "recharts";
  
  export default function DashboardContent() {
    // === Static data for a doctor's cabinet ===
    const patientsGenderData = [
      { name: "Male", value: 40 },
      { name: "Female", value: 35 },
    ];
  
    const appointmentsStatusData = [
      { name: "Scheduled", value: 12 },
      { name: "Completed", value: 25 },
      { name: "Cancelled", value: 3 },
    ];
  
    const weeklyAppointmentsData = [
      { day: "Mon", scheduled: 2, completed: 5 },
      { day: "Tue", scheduled: 3, completed: 4 },
      { day: "Wed", scheduled: 1, completed: 6 },
      { day: "Thu", scheduled: 4, completed: 3 },
      { day: "Fri", scheduled: 2, completed: 4 },
    ];
  
    const revenueData = [
      { month: "Jan", revenue: 500 },
      { month: "Feb", revenue: 700 },
      { month: "Mar", revenue: 600 },
      { month: "Apr", revenue: 1200 },
      { month: "May", revenue: 900 },
    ];
  
    const COLORS = ["#4F46E5", "#EC4899", "#10B981"];
  
    return (
      <div className="p-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {/* === KPI Cards === */}
        <div className="p-4 bg-white dark:bg-gray-800 shadow rounded-lg">
          <h2 className="text-sm font-medium text-gray-500 dark:text-gray-300">Total Patients</h2>
          <p className="mt-2 text-xl font-semibold text-gray-800 dark:text-white">75</p>
        </div>
  
        <div className="p-4 bg-white dark:bg-gray-800 shadow rounded-lg">
          <h2 className="text-sm font-medium text-gray-500 dark:text-gray-300">Upcoming Appointments</h2>
          <p className="mt-2 text-xl font-semibold text-gray-800 dark:text-white">12</p>
        </div>
  
        <div className="p-4 bg-white dark:bg-gray-800 shadow rounded-lg">
          <h2 className="text-sm font-medium text-gray-500 dark:text-gray-300">Completed Appointments</h2>
          <p className="mt-2 text-xl font-semibold text-gray-800 dark:text-white">25</p>
        </div>
  
        <div className="p-4 bg-white dark:bg-gray-800 shadow rounded-lg">
          <h2 className="text-sm font-medium text-gray-500 dark:text-gray-300">Revenue</h2>
          <p className="mt-2 text-xl font-semibold text-gray-800 dark:text-white">$3,500</p>
        </div>
  
        {/* === Pie Chart: Appointments by Status === */}
        <div className="p-4 bg-white dark:bg-gray-800 shadow rounded-lg md:col-span-2">
          <h2 className="text-sm font-medium text-gray-500 dark:text-gray-300 mb-2">Appointments by Status</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={appointmentsStatusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {appointmentsStatusData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
  
        {/* === Pie Chart: Patients by Gender === */}
        <div className="p-4 bg-white dark:bg-gray-800 shadow rounded-lg md:col-span-2">
          <h2 className="text-sm font-medium text-gray-500 dark:text-gray-300 mb-2">Patients by Gender</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={patientsGenderData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {patientsGenderData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
  
        {/* === Bar Chart: Weekly Appointments Trend === */}
        <div className="p-4 bg-white dark:bg-gray-800 shadow rounded-lg md:col-span-2">
          <h2 className="text-sm font-medium text-gray-500 dark:text-gray-300 mb-2">Weekly Appointments Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyAppointmentsData}>
              <XAxis dataKey="day" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Legend />
              <Bar dataKey="scheduled" fill="#4F46E5" />
              <Bar dataKey="completed" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
  
        {/* === Line Chart: Revenue Over Time === */}
        <div className="p-4 bg-white dark:bg-gray-800 shadow rounded-lg md:col-span-2">
          <h2 className="text-sm font-medium text-gray-500 dark:text-gray-300 mb-2">Revenue Over Time</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#9ca3af" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#4F46E5" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }
  