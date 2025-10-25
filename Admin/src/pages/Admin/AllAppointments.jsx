import { useContext, useEffect, useState } from "react";
import { AdminContext } from "../../context/AdminContext"; // Ensure path is correct
import { AppContext } from "../../context/AppContext";    // Ensure path is correct
// import { assets } from "../../assets/assets.js"; // Removed assets
// import MoveUpOnRender from "../../components/MoveUpOnRender.jsx"; // Using framer-motion directly
import { motion, AnimatePresence } from "framer-motion";
import { FiUsers, FiUserCheck, FiCalendar, FiClock, FiDollarSign, FiSlash, FiCheckSquare, FiXCircle, FiSearch, FiChevronDown, FiFilter, FiMoreVertical } from "react-icons/fi"; // Icons
import { toast } from "react-toastify"; // For potential feedback on actions

const AllAppointments = () => {
  const { aToken, appointments, getAllAppointments, cancelAppointment: adminCancelAppointment } = useContext(AdminContext);
  const { currencySymbol, calculateAge, slotDateFormat } = useContext(AppContext); // Using currencySymbol
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // 'all', 'upcoming', 'completed', 'cancelled'
  const [filteredAppointments, setFilteredAppointments] = useState([]);

  useEffect(() => {
    if (aToken) {
      setIsLoading(true);
      getAllAppointments().finally(() => setIsLoading(false));
    }
  }, [aToken, getAllAppointments]);

  useEffect(() => {
    let newFiltered = appointments;
    if (statusFilter !== "all") {
      newFiltered = newFiltered.filter(app => {
        if (statusFilter === "upcoming") return !app.isCompleted && !app.cancelled;
        if (statusFilter === "completed") return app.isCompleted;
        if (statusFilter === "cancelled") return app.cancelled;
        return true;
      });
    }
    if (searchTerm) {
      newFiltered = newFiltered.filter(app =>
        app.userData?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.docData?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.docData?.speciality.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredAppointments(newFiltered);
  }, [appointments, searchTerm, statusFilter]);


  const handleCancelAppointment = async (appointmentId) => {
    if (!window.confirm("Are you sure you want to cancel this appointment? This action cannot be undone.")) return;
    try {
      await adminCancelAppointment(appointmentId); // Assuming this function already handles toast & re-fetch
      // If not, add toast and re-fetch logic here:
      // toast.success("Appointment cancelled successfully.");
      // getAllAppointments(); // Re-fetch to update list
    } catch (error) {
      toast.error("Failed to cancel appointment.");
      console.error("Cancellation error:", error);
    }
  };
  
  const getStatusPill = (item) => {
    if (item.cancelled) {
      return <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-rose-100 text-rose-700">Cancelled</span>;
    }
    if (item.isCompleted) {
      return <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-700">Completed</span>;
    }
    return <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-sky-100 text-sky-700">Upcoming</span>;
  };

  const listItemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.05, type: "spring", stiffness: 120, damping: 15 },
    }),
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
  };


  if (isLoading && appointments.length === 0) { // Show loader only on initial load
    return (
      <div className="flex justify-center items-center h-[calc(100vh-10rem)] bg-slate-100">
        <div className="loader ease-linear rounded-full border-4 border-t-4 border-slate-200 h-12 w-12 animate-spin border-t-sky-600"></div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-4 sm:p-6 md:p-8 bg-slate-100 min-h-screen"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">All Appointments</h1>
          <p className="text-slate-600 mt-1">Manage and view all scheduled appointments.</p>
        </motion.div>

        {/* Filters and Search */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative w-full sm:flex-grow">
            <input
              type="text"
              placeholder="Search by patient, doctor, or speciality..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-sm"
            />
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
          </div>
          <div className="relative w-full sm:w-auto sm:min-w-[180px]">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full pl-3 pr-10 py-2.5 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-sm appearance-none bg-white"
            >
              <option value="all">All Statuses</option>
              <option value="upcoming">Upcoming</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* Appointments Table/List */}
        <div className="bg-white rounded-xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-sm"> {/* min-w for horizontal scroll on small */}
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">#</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Patient</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Age</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Doctor</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Date & Time</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Fees</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                <AnimatePresence>
                {filteredAppointments.length > 0 ? filteredAppointments.map((item, index) => (
                  <motion.tr 
                    key={item._id}
                    custom={index}
                    variants={listItemVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    layout
                    className="hover:bg-slate-50/70 transition-colors duration-150"
                  >
                    <td className="px-4 py-3 whitespace-nowrap text-slate-500">{index + 1}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center">
                        <img className="h-9 w-9 rounded-full object-cover flex-shrink-0" src={item.userData?.image || "https://via.placeholder.com/40?text=User"} alt="Patient" />
                        <div className="ml-3">
                          <div className="font-medium text-slate-800 capitalize">{item.userData?.name || "N/A"}</div>
                          <div className="text-xs text-slate-500">{item.userData?.email || ""}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-slate-600 hidden md:table-cell">
                      {calculateAge(item.userData?.dob) !== null ? `${calculateAge(item.userData?.dob)} yrs` : 'N/A'}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center">
                        <img className="h-9 w-9 rounded-full object-cover flex-shrink-0" src={item.docData?.image || "https://via.placeholder.com/40?text=Dr"} alt="Doctor" />
                        <div className="ml-3">
                          <div className="font-medium text-slate-800">{item.docData?.name || "N/A"}</div>
                          <div className="text-xs text-slate-500">{item.docData?.speciality || ""}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                      <div>{slotDateFormat(item.slotDate)}</div>
                      <div className="text-xs text-slate-500">{item.slotTime}</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-center text-slate-600 hidden sm:table-cell">
                      {currencySymbol}{item.docData?.fees || "0"}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-center">
                      {getStatusPill(item)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-center">
                      {!item.cancelled && !item.isCompleted ? (
                        <button
                          onClick={() => handleCancelAppointment(item._id)}
                          className="p-1.5 rounded-md text-rose-500 hover:bg-rose-100 transition-colors"
                          title="Cancel Appointment"
                        >
                          <FiXCircle className="w-5 h-5" />
                        </button>
                      ) : (
                        <span className="text-slate-400">-</span> // Or a view details icon
                      )}
                      {/* Example: More actions dropdown
                      <button className="p-1.5 rounded-md text-slate-500 hover:bg-slate-200 ml-1">
                        <FiMoreVertical className="w-5 h-5"/>
                      </button> 
                      */}
                    </td>
                  </motion.tr>
                )) : (
                  <tr>
                    <td colSpan="8" className="px-6 py-16 text-center text-slate-500">
                      <FiCalendar className="mx-auto h-12 w-12 text-slate-300 mb-4" />
                      No appointments match your current filters.
                    </td>
                  </tr>
                )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          {/* Pagination Placeholder - Add if needed */}
          {/* 
          <div className="px-6 py-4 border-t border-slate-200 flex justify-between items-center">
            <p className="text-sm text-slate-600">Showing 1 to {filteredAppointments.length > 10 ? 10 : filteredAppointments.length} of {filteredAppointments.length} results</p>
            <div className="flex gap-2">
              <button className="px-3 py-1 border border-slate-300 rounded-md text-sm text-slate-700 hover:bg-slate-100">Previous</button>
              <button className="px-3 py-1 border border-slate-300 rounded-md text-sm text-slate-700 hover:bg-slate-100">Next</button>
            </div>
          </div>
          */}
        </div>
      </div>
    </motion.div>
  );
};

export default AllAppointments;