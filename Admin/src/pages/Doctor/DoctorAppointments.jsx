import { useContext, useEffect, useState } from "react";
import { DoctorContext } from "../../context/DontorContext"; // Ensure path is correct
import { AppContext } from "../../context/AppContext";    // Ensure path is correct
// import { assets } from "../../assets/assets"; // Removed assets
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiCalendar, FiClock, FiUser, FiDollarSign, FiCheckSquare, 
  FiSlash, FiX, FiCheck, FiSearch, FiFilter, FiChevronDown, FiAlertCircle
} from "react-icons/fi";
import { toast } from "react-toastify";

const DoctorAppointments = () => {
  const {
    dToken,
    appointments: allDoctorAppointments, // Renamed for clarity
    getAppointments,
    completeAppointment: doctorCompleteAppointment,
    cancelAppointment: doctorCancelAppointment,
  } = useContext(DoctorContext);
  const { calculateAge, slotDateFormat, currencySymbol } = useContext(AppContext); // Use currencySymbol

  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // 'all', 'upcoming', 'completed', 'cancelled'
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  
  useEffect(() => {
    if (dToken) {
      setIsLoading(true);
      getAppointments().finally(() => setIsLoading(false));
    }
  }, [dToken, getAppointments]);

  useEffect(() => {
    let newFiltered = allDoctorAppointments || []; // Handle undefined initial state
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
        (app.userData?.email && app.userData.email.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    setFilteredAppointments(newFiltered.sort((a,b) => { // Sort by upcoming first, then date
        const statusOrder = (item) => (item.cancelled || item.isCompleted ? 1 : 0);
        if (statusOrder(a) !== statusOrder(b)) return statusOrder(a) - statusOrder(b);
        const dateA = new Date(a.slotDate.split('_').reverse().join('-'));
        const dateB = new Date(b.slotDate.split('_').reverse().join('-'));
        return dateA - dateB; // Upcoming first
    }));
  }, [allDoctorAppointments, searchTerm, statusFilter]);


  const handleCompleteAppointment = async (appointmentId) => {
    if (!window.confirm("Mark this appointment as completed?")) return;
    try {
      await doctorCompleteAppointment(appointmentId);
      toast.success("Appointment marked as completed.");
      // getAppointments(); // DoctorContext should handle re-fetch or state update
    } catch (error) {
      toast.error("Failed to complete appointment.");
    }
  };

  const handleCancelAppointment = async (appointmentId) => {
    if (!window.confirm("Are you sure you want to cancel this patient's appointment?")) return;
    try {
      await doctorCancelAppointment(appointmentId);
      toast.success("Appointment cancelled successfully.");
      // getAppointments(); // DoctorContext should handle re-fetch or state update
    } catch (error) {
      toast.error("Failed to cancel appointment.");
    }
  };
  
  const getStatusPill = (item) => {
    if (item.cancelled) {
      return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-700"><FiSlash className="mr-1 -ml-0.5 h-3.5 w-3.5"/>Cancelled</span>;
    }
    if (item.isCompleted) {
      return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700"><FiCheckSquare className="mr-1 -ml-0.5 h-3.5 w-3.5"/>Completed</span>;
    }
    return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-100 text-sky-700"><FiCalendar className="mr-1 -ml-0.5 h-3.5 w-3.5"/>Upcoming</span>;
  };

  const listItemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { delay: i * 0.06, type: "spring", stiffness: 110, damping: 16 },
    }),
    exit: { opacity: 0, y: -15, transition: { duration: 0.25 } }
  };

  if (isLoading && filteredAppointments.length === 0) {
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
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">Your Appointments</h1>
          <p className="text-slate-600 mt-1">Manage your patient consultations and schedule.</p>
        </motion.div>

        {/* Filters and Search */}
        <div className="mb-6 p-4 bg-white rounded-xl shadow-md flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative w-full sm:flex-grow">
            <input
              type="text"
              placeholder="Search by patient name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-sm"
            />
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
          </div>
          <div className="relative w-full sm:w-auto sm:min-w-[200px]">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full pl-3 pr-10 py-2.5 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-sm appearance-none bg-white"
            >
              <option value="all">Filter by Status (All)</option>
              <option value="upcoming">Upcoming</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* Appointments List - Using a more card-like approach on mobile */}
        <div className="space-y-5">
        <AnimatePresence>
          {filteredAppointments.length > 0 ? (
            filteredAppointments.map((item, index) => (
              <motion.div
                key={item._id}
                custom={index}
                variants={listItemVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                layout
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="p-5 sm:p-6">
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    {/* Patient Info */}
                    <div className="flex items-center gap-3 md:w-2/5 lg:w-1/3">
                      <img 
                        className="w-12 h-12 rounded-full object-cover border-2 border-slate-200"
                        src={item.userData?.image || "https://via.placeholder.com/80?text=P"}
                        alt="Patient"
                      />
                      <div>
                        <p className="text-base font-semibold text-slate-800 capitalize">{item.userData?.name || "N/A"}</p>
                        <p className="text-xs text-slate-500">{item.userData?.email || "No email"}</p>
                        {item.userData?.dob && (
                          <p className="text-xs text-slate-500 mt-0.5">Age: {calculateAge(item.userData.dob)} yrs</p>
                        )}
                      </div>
                    </div>

                    {/* Appointment Details */}
                    <div className="flex-1 space-y-1.5 text-sm">
                      <p className="flex items-center text-slate-700">
                        <FiCalendar className="mr-2 h-4 w-4 text-sky-600"/> 
                        <span className="font-medium">Date:</span>  {slotDateFormat(item.slotDate)}
                      </p>
                      <p className="flex items-center text-slate-700">
                        <FiClock className="mr-2 h-4 w-4 text-sky-600"/> 
                        <span className="font-medium">Time:</span>  {item.slotTime}
                      </p>
                       <p className="flex items-center text-slate-700">
                        <FiDollarSign className="mr-2 h-4 w-4 text-green-600"/> 
                        <span className="font-medium">Fees:</span>  {currencySymbol}{item.amount || "N/A"}
                      </p>
                       <p className="flex items-center text-slate-700">
                        <span className="font-medium mr-2">Payment:</span>
                        <span className={`text-xs inline-block px-2 py-0.5 rounded-full border ${item.payment ? "border-green-400 bg-green-50 text-green-700" : "border-amber-400 bg-amber-50 text-amber-700"}`}>
                          {item.payment ? "Online" : "Cash"}
                        </span>
                      </p>
                    </div>

                    {/* Status & Actions */}
                    <div className="md:ml-auto flex flex-col items-start md:items-end gap-2 pt-3 md:pt-0 border-t md:border-none border-slate-100">
                      <div className="mb-2 md:mb-3">{getStatusPill(item)}</div>
                      {!item.cancelled && !item.isCompleted && (
                        <div className="flex gap-2 w-full md:w-auto">
                          <button
                            onClick={() => handleCompleteAppointment(item._id)}
                            className="flex-1 md:flex-initial flex items-center justify-center text-xs font-medium text-green-600 hover:text-green-700 px-3 py-1.5 rounded-md border border-green-300 hover:bg-green-50 transition duration-150"
                            title="Mark as Completed"
                          >
                            <FiCheck className="mr-1 h-4 w-4"/> Complete
                          </button>
                          <button
                            onClick={() => handleCancelAppointment(item._id)}
                            className="flex-1 md:flex-initial flex items-center justify-center text-xs font-medium text-rose-600 hover:text-rose-700 px-3 py-1.5 rounded-md border border-rose-300 hover:bg-rose-50 transition duration-150"
                            title="Cancel Appointment"
                          >
                            <FiX className="mr-1 h-4 w-4"/> Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16 col-span-full" // Ensure it spans full width if in a grid
            >
              <FiCalendar className="mx-auto h-16 w-16 text-slate-300 mb-6" />
              <h2 className="text-2xl font-semibold text-slate-700 mb-3">No Appointments Found</h2>
              <p className="text-slate-500 max-w-md mx-auto">
                {searchTerm || statusFilter !== 'all' ? "No appointments match your current filters." : "You have no scheduled appointments at the moment."}
              </p>
            </motion.div>
          )}
          </AnimatePresence>
        </div>
        {/* Pagination Placeholder */}
      </div>
    </motion.div>
  );
};

export default DoctorAppointments;