import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import RelatedDoctors from "../components/RelatedDoctors";
import { toast } from "react-toastify";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCalendar,
  FiClock,
  FiCheckCircle,
  FiInfo,
  FiX,
  FiClipboard,
  FiPlusCircle,
  FiTrash2,
} from "react-icons/fi";

const commonSymptomsList = [
  "Fever", "Cough", "Headache", "Sore Throat", "Fatigue", "Body Aches",
  "Shortness of Breath", "Nausea", "Vomiting", "Diarrhea", "Rash",
  "Dizziness", "Congestion", "Loss of Smell/Taste", "Abdominal Pain", "Chills"
];
const MAX_SYMPTOMS_SELECT = 4;

const Appointment = () => {
  const { docId } = useParams();
  const { doctors, currencySymbol, token, backendUrl, getDoctorsData } = useContext(AppContext);

  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const [docInfo, setDocInfo] = useState(null);
  const [availableSlotsByDay, setAvailableSlotsByDay] = useState([]);
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [selectedTime, setSelectedTime] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [bookingError, setBookingError] = useState("");

  const [showSymptomsModal, setShowSymptomsModal] = useState(false);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();
  const dateScrollContainerRef = useRef(null);

  useEffect(() => {
    const fetchDoctorDetails = async () => {
      setIsLoading(true); // Set loading true at the start
      if (doctors.length > 0 && docId) {
        const foundDoc = doctors.find((doc) => doc._id === docId);
        if (foundDoc) {
          setDocInfo(foundDoc);
          // setIsLoading(false); // Moved to docInfo useEffect
        } else {
          toast.error("Doctor not found.");
          navigate("/doctors");
          setIsLoading(false);
        }
      } else if (docId && doctors.length === 0) {
        // If doctors array is empty but we have a docId, it means data isn't loaded yet.
        // getDoctorsData should be called by a higher-level component or AppContext itself.
        // We'll wait for `doctors` prop to update.
        // setIsLoading(true) remains until doctors array is populated.
        // If getDoctorsData is meant to be called here, ensure it doesn't cause infinite loops.
        // For this example, we assume AppContext handles the initial fetch of doctors.
      } else {
         setIsLoading(false); // No docId or other conditions
      }
    };
    fetchDoctorDetails();
  }, [doctors, docId, navigate]); // Removed getDoctorsData from here, assuming AppContext handles it

  useEffect(() => {
    if (docInfo) {
      generateAndSetAvailableSlots();
      setIsLoading(false); // Set loading false only after docInfo and slots are processed
    }
  }, [docInfo]); // Removed generateAndSetAvailableSlots from deps as it's stable

  useEffect(() => {
    if (dateScrollContainerRef.current && availableSlotsByDay.length > 0 && availableSlotsByDay[selectedDateIndex]) {
      const selectedElement = dateScrollContainerRef.current.children[selectedDateIndex];
      if (selectedElement) {
        selectedElement.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [selectedDateIndex, availableSlotsByDay]);

  const checkSlotIsBooked = (doctorInfo, slotDateStr, slotTimeStr) => {
    if (!doctorInfo || !doctorInfo.slots_booked) return false;
    return doctorInfo.slots_booked[slotDateStr]?.includes(slotTimeStr);
  };

  // Made generateAndSetAvailableSlots a useCallback if it were complex, but for now it's fine
  const generateAndSetAvailableSlots = () => {
    if (!docInfo) return;
    const today = new Date();
    const newSlotsByDay = [];
    const generateSlotDateString = (date) => `${date.getDate()}_${date.getMonth() + 1}_${date.getFullYear()}`;

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);
      currentDate.setHours(0, 0, 0, 0); // Normalize to start of day

      const daySlots = {
        date: new Date(currentDate), // Store the full date object
        times: [],
      };

      const workStartTime = new Date(currentDate);
      workStartTime.setHours(docInfo.startTime?.split(':')[0] || 10, docInfo.startTime?.split(':')[1] || 0, 0, 0);
      const workEndTime = new Date(currentDate);
      workEndTime.setHours(docInfo.endTime?.split(':')[0] || 21, docInfo.endTime?.split(':')[1] || 0, 0, 0);
      
      let slotIteratorTime = new Date(workStartTime);

      if (i === 0) { // If it's today
        const nowPlusOneHour = new Date();
        nowPlusOneHour.setHours(nowPlusOneHour.getHours() + 1); // Minimum one hour from now
        nowPlusOneHour.setSeconds(0,0); // Align to minutes
        
        if (slotIteratorTime < nowPlusOneHour) {
          slotIteratorTime = new Date(nowPlusOneHour);
          // Round to next slot interval (e.g., 30 min)
          const minutes = slotIteratorTime.getMinutes();
          const slotDuration = docInfo?.slotDuration || 30;
          const remainder = minutes % slotDuration;
          if (remainder !== 0) {
            slotIteratorTime.setMinutes(minutes + (slotDuration - remainder));
          }
        }
      }
      
      while (slotIteratorTime < workEndTime) {
        const formattedTime = slotIteratorTime.toLocaleTimeString('en-US', { hour: "2-digit", minute: "2-digit", hour12: true });
        const slotDateStr = generateSlotDateString(currentDate); // Use currentDate for consistency
        const isBooked = checkSlotIsBooked(docInfo, slotDateStr, formattedTime);

        if (!isBooked) {
          daySlots.times.push(formattedTime);
        }
        slotIteratorTime.setMinutes(slotIteratorTime.getMinutes() + (docInfo?.slotDuration || 30));
      }
      // Only add day if it has available slots and is not in the past (covered by loop start)
      if(daySlots.times.length > 0) {
        newSlotsByDay.push(daySlots);
      }
    }
    setAvailableSlotsByDay(newSlotsByDay);
    
    // Reset selected date index if the current one becomes invalid or empty
    if (newSlotsByDay.length > 0) {
        const currentSelectedDayHasSlots = newSlotsByDay[selectedDateIndex] && newSlotsByDay[selectedDateIndex].times.length > 0;
        if (!currentSelectedDayHasSlots) {
            const firstDayWithSlots = newSlotsByDay.findIndex(day => day.times.length > 0);
            setSelectedDateIndex(firstDayWithSlots !== -1 ? firstDayWithSlots : 0);
        }
    } else {
        setSelectedDateIndex(0); // No slots at all
    }
    setSelectedTime(""); // Always reset time when slots regenerate
  };
  
  const handleOpenSymptomsModal = () => {
    if (!token) {
      toast.warn("Please login to book an appointment.");
      navigate("/login");
      return;
    }
    if (!selectedTime) {
      toast.error("Please select an available time slot.");
      return;
    }
    setShowSymptomsModal(true);
  };

  const handleSymptomToggle = (symptom) => {
    setSelectedSymptoms(prev => {
      if (prev.includes(symptom)) {
        return prev.filter(s => s !== symptom);
      } else if (prev.length < MAX_SYMPTOMS_SELECT) {
        return [...prev, symptom];
      }
      toast.warn(`You can select up to ${MAX_SYMPTOMS_SELECT} symptoms.`);
      return prev;
    });
  };

  const filteredSymptoms = commonSymptomsList.filter(symptom =>
    symptom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // This is the original booking logic, now called from the modal's confirm button
  const handleBookAppointment = async () => {
    // Symptoms are in `selectedSymptoms` state, log them or use them as needed
    console.log("Static - Symptoms collected:", selectedSymptoms);
    // Note: If you were to send symptoms to backend, you'd include them in the payload below.

    setBookingError("");
    setIsLoading(true); // Indicate loading for the booking process
    try {
      const selectedDateObj = availableSlotsByDay[selectedDateIndex].date;
      const slotDate = `${selectedDateObj.getDate()}_${selectedDateObj.getMonth() + 1}_${selectedDateObj.getFullYear()}`;

      const response = await axios.post(
        `${backendUrl}/api/user/book-appointment`,
        { docId, slotDate, slotTime: selectedTime /*, symptoms: selectedSymptoms */ }, // Add symptoms here if backend expects it
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(response.data.message || "Appointment booked successfully!");
        getDoctorsData(); // This will re-fetch doctors, triggering slot regeneration via useEffect
        // generateAndSetAvailableSlots(); // No longer directly called, useEffect on docInfo (updated by getDoctorsData) handles it
        setSelectedTime("");
        setSelectedSymptoms([]); // Clear symptoms after successful booking
      } else {
        toast.error(response.data.message || "Failed to book appointment.");
        setBookingError(response.data.message || "Slot might have just been booked. Please try another.");
      }
    } catch (error) {
      console.error("Booking error:", error);
      const errMsg = error.response?.data?.message || error.message || "An unexpected error occurred.";
      toast.error(errMsg);
      setBookingError(errMsg);
    } finally {
      setIsLoading(false); // Stop loading indicator for booking
    }
  };
  
  const handleConfirmSymptomsAndBook = () => {
    if (MAX_SYMPTOMS_SELECT > 0 && selectedSymptoms.length === 0) { // Only enforce if MAX_SYMPTOMS_SELECT indicates symptoms are expected
        toast.warn("Please select at least one symptom, or specify if none if that's an option.");
        // return; // Uncomment if selection is strictly required
    }
    setShowSymptomsModal(false);
    handleBookAppointment(); // Now call the actual booking logic
  };


  const pageVariants = { initial: { opacity: 0, y: 20 }, in: { opacity: 1, y: 0 }, out: { opacity: 0, y: -20 }};
  const pageTransition = { type: "tween", ease: "anticipate", duration: 0.5 };
  const modalVariants = { hidden: { opacity: 0, scale: 0.9, y: "-5%" }, visible: { opacity: 1, scale: 1, y: "0%" }, exit: { opacity: 0, scale: 0.9, y: "5%" }};

  if (isLoading || !docInfo) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-50">
        <div className="loader ease-linear rounded-full border-4 border-t-4 border-slate-200 h-12 w-12 animate-spin border-t-sky-600"></div>
      </div>
    );
  }

  return (
    <>
      <motion.div
        initial="initial" animate="in" exit="out"
        variants={pageVariants} transition={pageTransition}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 bg-slate-50 min-h-screen"
      >
        {/* Doctor Details Section */}
        <section className="mb-12 md:mb-16">
          <div className="flex flex-col md:flex-row gap-8 md:gap-12 bg-white p-6 sm:p-8 rounded-xl shadow-xl">
            <motion.div 
              initial={{ opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} transition={{delay:0.1}}
              className="md:w-1/3 flex-shrink-0">
              <img
                className="w-full h-auto aspect-[3/4] md:aspect-auto object-cover rounded-lg shadow-md"
                src={docInfo.image || "https://via.placeholder.com/300x400?text=Doctor"}
                alt={`Dr. ${docInfo.name}`}
              />
            </motion.div>
            <div className="md:w-2/3 flex flex-col">
              <motion.h1 
                initial={{ opacity:0, x:-20}} animate={{opacity:1, x:0}} transition={{delay:0.2}}
                className="text-3xl lg:text-4xl font-bold text-slate-800 flex items-center">
                Dr. {docInfo.name}
                <FiCheckCircle className="ml-2 h-6 w-6 text-green-500" title="Verified Professional" />
              </motion.h1>
              <motion.p 
                initial={{ opacity:0, x:-20}} animate={{opacity:1, x:0}} transition={{delay:0.3}}
                className="text-md text-sky-600 font-medium mt-1">
                {docInfo.degree} - {docInfo.speciality}
              </motion.p>
              <motion.span 
                initial={{ opacity:0, x:-20}} animate={{opacity:1, x:0}} transition={{delay:0.35}}
                className="mt-1 text-sm text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full self-start">
                {docInfo.experience} of experience
              </motion.span>
              <motion.div 
                initial={{ opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:0.4}}
                className="mt-6 pt-4 border-t border-slate-200">
                <h3 className="flex items-center text-lg font-semibold text-slate-700 mb-2">
                  <FiInfo className="mr-2 h-5 w-5 text-sky-600" /> About Doctor
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-4">
                  {docInfo.about || "Detailed information about the doctor will be available here..."}
                </p>
              </motion.div>
              <motion.div 
                initial={{ opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:0.5}}
                className="mt-auto pt-4">
                <p className="text-lg font-semibold text-slate-700 flex items-center">
                  Appointment Fee:
                  <span className="ml-2 text-xl text-green-600">{currencySymbol}{docInfo.fees}</span>
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Booking Slots Section */}
        <motion.section 
          initial={{ opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:0.6}}
          className="bg-white p-6 sm:p-8 rounded-xl shadow-xl mb-12 md:mb-16">
          <h2 className="text-2xl font-semibold text-slate-800 mb-6 flex items-center">
            <FiCalendar className="mr-3 h-6 w-6 text-sky-600" /> Select Date & Time
          </h2>
          <div className="mb-8 relative">
            <div ref={dateScrollContainerRef} className="flex space-x-3 overflow-x-auto pb-3 scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-slate-100 scrollbar-thumb-rounded-full">
              {availableSlotsByDay.map((day, index) => (
                <button
                  key={index}
                  onClick={() => {setSelectedDateIndex(index); setSelectedTime("");}}
                  disabled={day.times.length === 0}
                  className={`flex-shrink-0 w-20 h-24 sm:w-24 sm:h-28 flex flex-col items-center justify-center rounded-lg border-2 transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500
                    ${selectedDateIndex === index ? "bg-sky-600 text-white border-sky-700 shadow-md" : "bg-slate-50 border-slate-200 hover:border-sky-400"}
                    ${day.times.length === 0 ? "opacity-50 cursor-not-allowed bg-slate-100 border-slate-200" : "cursor-pointer"}`}
                >
                  <span className={`font-medium text-xs sm:text-sm ${selectedDateIndex === index ? "" : "text-slate-500"}`}>{daysOfWeek[day.date.getDay()]}</span>
                  <span className={`text-xl sm:text-2xl font-bold my-0.5 ${selectedDateIndex === index ? "" : "text-slate-800"}`}>{day.date.getDate()}</span>
                  <span className={`text-xs sm:text-sm ${selectedDateIndex === index ? "opacity-80" : "text-slate-500"}`}>{monthNames[day.date.getMonth()]}</span>
                </button>
              ))}
               {availableSlotsByDay.length === 0 && (
                <p className="text-slate-500 text-center py-4 w-full">No available dates in the next 7 days.</p>
              )}
            </div>
          </div>
          <AnimatePresence mode="wait">
            {availableSlotsByDay.length > 0 && availableSlotsByDay[selectedDateIndex] && ( // Ensure selectedDateIndex is valid
                <motion.div
                key={selectedDateIndex}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}
                className="mb-6"
              >
                <h3 className="text-lg font-medium text-slate-700 mb-4 flex items-center">
                  <FiClock className="mr-2 h-5 w-5 text-sky-600" /> Available Slots for {availableSlotsByDay[selectedDateIndex].date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </h3>
                {availableSlotsByDay[selectedDateIndex].times.length > 0 ? (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
                    {availableSlotsByDay[selectedDateIndex].times.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`px-3 py-2.5 rounded-md text-sm font-medium border transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-sky-500
                            ${selectedTime === time ? "bg-sky-600 text-white border-sky-700 shadow-sm" : "bg-white border-slate-300 text-slate-700 hover:border-sky-500 hover:text-sky-600"}`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 text-center py-4 bg-slate-100 rounded-md">No available slots for this day. Please select another date.</p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
          {bookingError && <p className="text-sm text-rose-600 mt-2 mb-4 text-center">{bookingError}</p>}
          <motion.button
            initial={{ opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay:0.8}}
            onClick={handleOpenSymptomsModal} // This now opens the modal
            disabled={!selectedTime || isLoading} // Disable if loading booking
            className={`w-full md:w-auto flex items-center justify-center text-base font-medium px-10 py-3.5 rounded-full text-white transition-all duration-300 ease-in-out shadow-md hover:shadow-lg
              ${(!selectedTime || isLoading) ? "bg-slate-400 cursor-not-allowed" : "bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-700 hover:to-cyan-600 transform hover:scale-105"}`}
          >
            Select Symptoms & Book
          </motion.button>
        </motion.section>

        {/* Related Doctors Section */}
        {docInfo.speciality && (
          <motion.section initial={{ opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:0.9}}>
            <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
          </motion.section>
        )}
      </motion.div>

      {/* Symptoms Modal */}
      <AnimatePresence>
        {showSymptomsModal && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-[100]" // Increased z-index
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setShowSymptomsModal(false)}
          >
            <motion.div
              className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-lg max-h-[90vh] flex flex-col" // Increased max-h
              variants={modalVariants} initial="hidden" animate="visible" exit="exit"
              transition={{ type: "spring", damping: 20, stiffness: 250 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-200">
                <h3 className="text-xl font-semibold text-slate-800 flex items-center">
                  <FiClipboard className="mr-2 h-5 w-5 text-sky-600" />
                  Describe Your Symptoms (Optional)
                </h3>
                <button
                  onClick={() => setShowSymptomsModal(false)}
                  className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
                  aria-label="Close symptoms modal"
                >
                  <FiX className="h-5 w-5" />
                </button>
              </div>
              <div className="mb-4">
                <input
                  type="text" placeholder="Search or add custom symptom..." value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-shadow"
                />
              </div>
              {selectedSymptoms.length > 0 && (
                <div className="mb-4 p-3 bg-slate-50 rounded-md border border-slate-200">
                  <p className="text-sm font-medium text-slate-600 mb-2">Selected ({selectedSymptoms.length}/{MAX_SYMPTOMS_SELECT}):</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedSymptoms.map(symptom => (
                      <span key={symptom} className="flex items-center bg-sky-100 text-sky-700 text-xs px-2.5 py-1 rounded-full shadow-sm">
                        {symptom}
                        <button onClick={() => handleSymptomToggle(symptom)} className="ml-1.5 p-0.5 hover:bg-sky-200 rounded-full">
                          <FiTrash2 className="w-3 h-3"/>
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <div className="overflow-y-auto flex-grow pr-1 scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-slate-100 scrollbar-thumb-rounded-full min-h-[150px]">
                {filteredSymptoms.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {filteredSymptoms.map((symptom) => (
                      <button
                        key={symptom} onClick={() => handleSymptomToggle(symptom)}
                        disabled={selectedSymptoms.length >= MAX_SYMPTOMS_SELECT && !selectedSymptoms.includes(symptom)}
                        className={`w-full text-left flex items-center justify-between px-3.5 py-2.5 rounded-md border text-sm transition-all duration-150
                          ${selectedSymptoms.includes(symptom)
                            ? "bg-sky-500 text-white border-sky-600 shadow-md"
                            : "bg-white border-slate-200 text-slate-700 hover:border-sky-400 hover:bg-sky-50/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white"
                          }`}
                      >
                        {symptom}
                        {selectedSymptoms.includes(symptom) ? <FiCheckCircle className="h-4 w-4" /> : <FiPlusCircle className="h-4 w-4 text-slate-400"/>}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 text-center py-4">No pre-defined symptoms match. You can add a custom one if needed or proceed.</p>
                )}
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200">
                <button
                  onClick={handleConfirmSymptomsAndBook} // This now calls the original booking logic
                  //   disabled={MAX_SYMPTOMS_SELECT > 0 && selectedSymptoms.length === 0} // Make it truly optional by removing this disable
                  className="w-full flex items-center justify-center text-base font-medium px-8 py-3 rounded-full text-white bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  Confirm & Book Appointment
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Appointment;