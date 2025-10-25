import { useContext, useEffect, useState } from "react";
import { AdminContext } from "../../context/AdminContext";
import { assets } from "../../assets/assets.js";
import { AppContext } from "../../context/AppContext.jsx";
import MoveUpOnRender from "../../components/MoveUpOnRender.jsx";
import { Bar } from 'react-chartjs-2';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const { aToken, getDashData, cancelAppointment, dashData } = useContext(AdminContext);
  const { slotDateFormat } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState("appointments");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (aToken) {
      setLoading(true);
      getDashData().finally(() => setLoading(false));
    }
  }, [aToken]);

  // Chart data configurations
  const appointmentData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Appointments',
        data: [12, 19, 3, 5, 2, 3],
        backgroundColor: '#4f46e5',
        borderRadius: 6
      },
      {
        label: 'Completed',
        data: [8, 15, 2, 4, 1, 2],
        backgroundColor: '#10b981',
        borderRadius: 6
      }
    ]
  };

  const specialtyDistribution = {
    labels: ['General Physician', 'Gynecologist', 'Dermatologist', 'Pediatrician', 'Neurologist'],
    datasets: [
      {
        data: [35, 20, 15, 15, 15],
        backgroundColor: [
          '#4f46e5',
          '#6366f1',
          '#818cf8',
          '#a5b4fc',
          '#c7d2fe'
        ],
        borderWidth: 0
      }
    ]
  };

  // Chart options
  const barChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        grid: {
          color: '#e5e7eb',
        },
        ticks: {
          stepSize: 5,
        },
      },
    },
    animation: {
      duration: 2000,
      easing: 'easeOutQuart',
    },
  };

  const pieChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.raw || 0;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = Math.round((value / total) * 100);
            return `${label}: ${value} (${percentage}%)`;
          }
        }
      },
    },
    animation: {
      animateScale: true,
      animateRotate: true,
    },
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    dashData && (
      <MoveUpOnRender id="admin-dash">
        <div className="p-6 bg-gray-50 min-h-screen">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
            <p className="text-gray-600 mb-8">Welcome back! Here's what's happening with your clinic today.</p>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <img className="w-8 h-8" src={assets.doctor_icon} alt="Doctors" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Total Doctors</p>
                    <p className="text-2xl font-bold text-gray-900">{dashData?.doctors}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-sm text-blue-600 flex items-center">
                    <span className="inline-block mr-1">↑</span>
                    <span>12% from last month</span>
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <img className="w-8 h-8" src={assets.appointments_icon} alt="Appointments" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Today's Appointments</p>
                    <p className="text-2xl font-bold text-gray-900">{dashData?.appointments}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-sm text-green-600 flex items-center">
                    <span className="inline-block mr-1">↑</span>
                    <span>3 new since yesterday</span>
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <img className="w-8 h-8" src={assets.patients_icon} alt="Patients" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Active Patients</p>
                    <p className="text-2xl font-bold text-gray-900">{dashData?.users}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-sm text-purple-600 flex items-center">
                    <span className="inline-block mr-1">↑</span>
                    <span>8% from last month</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">Appointments Trend</h2>
                  <select className="text-sm border border-gray-200 rounded-md px-3 py-1 bg-white">
                    <option>Last 6 Months</option>
                    <option>Last Year</option>
                    <option>Last 3 Months</option>
                  </select>
                </div>
                <div className="h-64">
                  <Bar options={barChartOptions} data={appointmentData} />
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">Specialty Distribution</h2>
                  <select className="text-sm border border-gray-200 rounded-md px-3 py-1 bg-white">
                    <option>All Doctors</option>
                    <option>Active Only</option>
                  </select>
                </div>
                <div className="h-64">
                  <Pie options={pieChartOptions} data={specialtyDistribution} />
                </div>
              </div>
            </div>

            {/* Appointments Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="border-b border-gray-200">
                <nav className="flex -mb-px">
                  <button
                    onClick={() => setActiveTab("appointments")}
                    className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === "appointments" ? "border-blue-500 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"}`}
                  >
                    Latest Bookings
                  </button>
                  <button
                    onClick={() => setActiveTab("pending")}
                    className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === "pending" ? "border-blue-500 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"}`}
                  >
                    Pending Approvals
                  </button>
                  <button
                    onClick={() => setActiveTab("cancelled")}
                    className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${activeTab === "cancelled" ? "border-blue-500 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"}`}
                  >
                    Cancelled
                  </button>
                </nav>
              </div>

              <div className="divide-y divide-gray-200">
                {dashData?.latestAppointments?.map((item) => (
                  <div
                    className="flex items-center p-4 hover:bg-gray-50 transition-colors duration-150"
                    key={item._id}
                  >
                    <img
                      className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                      src={item?.docData?.image}
                      alt={item?.docData?.name}
                    />
                    <div className="ml-4 flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {item?.docData?.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {slotDateFormat(item?.slotDate)}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Patient: {item?.userData?.name || 'Unknown'}
                      </p>
                    </div>
                    <div className="ml-4 flex items-center">
                      {item.cancelled ? (
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
                          Cancelled
                        </span>
                      ) : item.isCompleted ? (
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                          Completed
                        </span>
                      ) : (
                        <button
                          onClick={() => cancelAppointment(item._id)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                          title="Cancel Appointment"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      )}
                      <button className="ml-2 p-2 text-gray-400 hover:text-blue-500 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {dashData?.latestAppointments?.length === 0 && (
                <div className="p-8 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No appointments</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    There are currently no {activeTab} appointments.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </MoveUpOnRender>
    )
  );
};

export default Dashboard;