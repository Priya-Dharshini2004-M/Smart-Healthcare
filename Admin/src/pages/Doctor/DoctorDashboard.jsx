import { useContext, useEffect } from "react";
import { DoctorContext } from "../../context/DontorContext"; // Corrected typo: DoctorContext
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";
import { Bar, Pie, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler, // Import Filler for area charts if needed
} from "chart.js";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler // Register Filler
);

const DoctorDashboard = () => {
  const {
    dToken,
    dashData,
    getDashData,
    completeAppointment,
    cancelAppointment,
  } = useContext(DoctorContext);
  const { currency, slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (dToken) {
      getDashData();
    }
  }, [dToken, getDashData]); // Added getDashData to dependency array

  // Chart data - Enhanced to use dashData or fallbacks
  const earningsData = {
    labels: dashData?.monthlyEarnings?.labels || ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Earnings",
        data: dashData?.monthlyEarnings?.data || [1200, 1900, 1500, 2000, 1800, 2200],
        backgroundColor: "rgba(20, 184, 166, 0.2)", // teal-500 with opacity (for area fill)
        borderColor: "rgba(13, 148, 136, 1)", // teal-600
        borderWidth: 2,
        pointBackgroundColor: "rgba(13, 148, 136, 1)",
        pointBorderColor: "#fff",
        pointHoverRadius: 7,
        pointHoverBackgroundColor: "rgba(13, 148, 136, 1)",
        pointRadius: 5,
        tension: 0.4, // Smoothes the line
        fill: true, // For area chart
      },
    ],
  };

  const appointmentsData = {
    labels: ["Completed", "Cancelled", "Upcoming"],
    datasets: [
      {
        data: [
          dashData?.completedAppointments || 0,
          dashData?.cancelledAppointments || 0,
          dashData?.upcomingAppointments || 0,
        ],
        backgroundColor: [
          "rgba(34, 197, 94, 0.7)",  // green-500
          "rgba(239, 68, 68, 0.7)",   // red-500
          "rgba(59, 130, 246, 0.7)",  // blue-500
        ],
        borderColor: [
          "rgba(22, 163, 74, 1)",   // green-600
          "rgba(220, 38, 38, 1)",    // red-600
          "rgba(37, 99, 235, 1)",    // blue-600
        ],
        borderWidth: 1,
        hoverOffset: 4,
      },
    ],
  };

  const patientGrowthData = {
    labels: dashData?.patientGrowth?.labels || ["Q1", "Q2", "Q3", "Q4"],
    datasets: [
      {
        label: "New Patients",
        data: dashData?.patientGrowth?.data || [12, 19, 15, 25],
        backgroundColor: "rgba(6, 182, 212, 0.7)", // cyan-500
        borderColor: "rgba(8, 145, 178, 1)",   // cyan-600
        borderWidth: 1,
        borderRadius: 5,
        hoverBackgroundColor: "rgba(6, 182, 212, 0.9)",
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: "#475569", // slate-600
          font: { size: 14 },
          padding: 20,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        titleFont: { size: 14 },
        bodyFont: { size: 12 },
        padding: 10,
        cornerRadius: 4,
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: "#e2e8f0", // slate-200
        },
        ticks: {
          color: "#64748b", // slate-500
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "#64748b", // slate-500
        },
      },
    },
  };


  if (!dashData) {
    // Optionally, render a loading state or a message if dashData is not yet available
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-100">
        <p className="text-xl text-slate-500">Loading dashboard data...</p>
        {/* Or a spinner component */}
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 bg-slate-100 min-h-screen">
      <h1 className="text-3xl sm:text-4xl font-bold mb-8 
                     text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-500">
        Doctor Dashboard
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {[
          { title: "Total Earnings", value: `${currency} ${dashData?.earnings?.toLocaleString() || "0"}`, subtitle: dashData?.earningsChange || "vs last month", icon: assets.earning_icon, iconBg: "bg-emerald-100", textClr: "text-emerald-700", iconAlt: "Earnings Icon" },
          { title: "Total Appointments", value: dashData?.appointments || "0", subtitle: `${dashData?.upcomingAppointments || "0"} upcoming`, icon: assets.appointments_icon, iconBg: "bg-sky-100", textClr: "text-sky-700", iconAlt: "Appointments Icon" },
          { title: "Total Patients", value: dashData?.patients || "0", subtitle: dashData?.newPatientsChange || "+0 new this month", icon: assets.patients_icon, iconBg: "bg-purple-100", textClr: "text-purple-700", iconAlt: "Patients Icon" },
        ].map((card, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-3">
                <p className={`text-sm font-semibold ${card.textClr}`}>{card.title}</p>
                <div className={`p-2.5 ${card.iconBg} rounded-full`}>
                    <img className="w-6 h-6" src={card.icon} alt={card.iconAlt} />
                </div>
            </div>
            <p className="text-3xl font-bold text-slate-800 mb-1">{card.value}</p>
            <p className="text-xs text-slate-500">{card.subtitle}</p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold text-slate-800 mb-4">Monthly Earnings</h3>
          <div className="h-80"> {/* Increased height for better view */}
            <Line data={earningsData} options={chartOptions} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold text-slate-800 mb-4">Appointments Overview</h3>
          <div className="h-80 flex justify-center items-center"> {/* Increased height */}
            <Pie data={appointmentsData} options={{ ...chartOptions, plugins: { ...chartOptions.plugins, legend: { position: 'right' } } }} />
          </div>
        </div>
      </div>

      {/* Latest Bookings */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-10">
        <div className="flex items-center justify-between bg-gradient-to-r from-slate-700 to-slate-800 px-6 py-4">
          <div className="flex items-center gap-3">
            <img src={assets.list_icon} alt="List Icon" className="w-5 h-5 filter brightness-0 invert" />
            <p className="text-lg font-semibold text-white">Latest Bookings</p>
          </div>
          <span className="text-slate-300 text-sm">{dashData?.latestAppointments?.length || 0} appointments</span>
        </div>

        <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto">
          {dashData?.latestAppointments?.length > 0 ? (
            dashData.latestAppointments.map((item) => (
            <div
              className="flex items-center px-6 py-4 gap-4 hover:bg-slate-50/70 transition-colors duration-200"
              key={item?._id}
            >
              <div className="relative shrink-0">
                <img
                  className="rounded-full w-12 h-12 object-cover border-2 border-white shadow-md"
                  src={item?.userData?.image || assets.default_avatar}
                  alt={item?.userData?.name || "Patient"}
                />
                <span
                    className={`absolute -bottom-1 -right-1 rounded-full p-1 shadow-md text-white flex items-center justify-center
                    ${item.cancelled ? "bg-red-500" : item.isCompleted ? "bg-green-500" : "bg-sky-500"}`}
                    title={item.cancelled ? "Cancelled" : item.isCompleted ? "Completed" : "Upcoming"}
                >
                    <img 
                        src={item.cancelled ? assets.cancel_icon : item.isCompleted ? assets.tick_icon : assets.clock_icon} 
                        className="w-3 h-3 filter brightness-0 invert" 
                        alt={item.cancelled ? "Cancelled" : item.isCompleted ? "Completed" : "Upcoming"} 
                    />
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-slate-800 font-semibold truncate">
                  {item?.userData?.name || "N/A"}
                </p>
                <p className="text-slate-500 text-sm">
                  {slotDateFormat(item?.slotDate) || "Invalid Date"}
                </p>
                <p className="text-teal-600 text-xs font-medium mt-1">
                  {item?.service?.name || "N/A"}
                </p>
              </div>
              {!item.cancelled && !item.isCompleted && (
                <div className="flex gap-2.5 shrink-0">
                  <button
                    onClick={() => item?._id && cancelAppointment(item._id)}
                    className="p-2.5 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors duration-200"
                    title="Cancel Appointment"
                    disabled={!item?._id}
                  >
                    <img className="w-5 h-5" src={assets.cancel_icon_color || assets.cancel_icon} alt="Cancel" /> {/* Use colored if available */}
                  </button>
                  <button
                    onClick={() => item?._id && completeAppointment(item._id)}
                    className="p-2.5 bg-green-100 hover:bg-green-200 text-green-600 rounded-lg transition-colors duration-200"
                    title="Complete Appointment"
                    disabled={!item?._id}
                  >
                    <img className="w-5 h-5" src={assets.tick_icon_color || assets.tick_icon} alt="Complete" /> {/* Use colored if available */}
                  </button>
                </div>
              )}
            </div>
            ))
          ) : (
            <p className="text-center text-slate-500 py-10">No recent bookings found.</p>
          )}
        </div>
      </div>

      {/* Patient Growth Chart */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold text-slate-800 mb-4">Patient Growth (Quarterly)</h3>
        <div className="h-80"> {/* Increased height */}
          <Bar data={patientGrowthData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;