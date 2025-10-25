import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext"; // Ensure this path is correct
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi"; // Example icon for button

const TopDoctors = () => {
  const { doctors } = useContext(AppContext);
  const navigate = useNavigate();

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.5, staggerChildren: 0.12 }, // Slightly increased stagger
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 90, damping: 16, duration: 0.5 },
    },
  };

  const buttonVariants = { /* ... (can remain the same) ... */ };

  if (!doctors || doctors.length === 0) {
    return (
      <div className="py-16 text-center text-slate-600">
        Loading top doctors or none available at the moment...
      </div>
    );
  }

  return (
    <motion.div
      className="flex flex-col items-center gap-6 py-20 md:py-28 bg-gradient-to-b from-slate-50 to-slate-100 px-4 sm:px-6 md:px-10 lg:px-16" // Subtle gradient background for section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }} // Trigger sooner
    >
      <motion.h1
        className="text-3xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500 text-center pb-1" // Gradient text for title
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        Meet Our Leading Physicians
      </motion.h1>
      <motion.p
        className="max-w-xl text-center text-sm sm:text-base text-slate-600 mb-10 md:mb-16"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
      >
        Experience exceptional care. Connect with our most sought-after doctors,
        renowned for their expertise and patient dedication.
      </motion.p>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-10"> {/* Fewer columns for this style to allow more card width */}
        {doctors.slice(0, 6).map((doctor) => ( // Show 6 for this layout
          <motion.div
            key={doctor._id}
            variants={cardVariants}
            className="group relative bg-white rounded-xl shadow-xl overflow-visible // overflow-visible for offset image
                       transition-all duration-300 ease-in-out 
                       hover:shadow-2xl cursor-pointer 
                       border border-transparent hover:border-sky-300/50" // Subtle border on hover
            onClick={() => {
              navigate(`/appointment/${doctor._id}`);
              window.scrollTo(0, 0);
            }}
          >
            {/* Offset Image Container */}
            <motion.div
              className="absolute -top-6 -left-6 sm:-top-8 sm:-left-8 z-10 
                         w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 
                         rounded-full overflow-hidden shadow-lg 
                         border-4 border-white group-hover:border-sky-400 transition-colors duration-300"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
            >
              <img
                className="w-full h-full object-cover"
                src={doctor.image || "https://via.placeholder.com/150?text=Dr."} // Smaller placeholder
                alt={`Dr. ${doctor.name}`}
              />
            </motion.div>

            {/* Card Content - shifted to accommodate image */}
            <div className="pt-20 sm:pt-24 md:pt-28 pb-6 px-6 text-left"> {/* Increased top padding */}
              <div className="flex items-center mb-2 justify-end"> {/* Availability to the right */}
                <p
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    doctor.available
                      ? "bg-green-100 text-green-700"
                      : "bg-rose-100 text-rose-700"
                  }`}
                >
                  {doctor.available ? "Available" : "Unavailable"}
                </p>
              </div>
              <h3 className="text-xl md:text-2xl font-semibold text-slate-800 mb-1 
                             group-hover:text-sky-600 transition-colors duration-300 line-clamp-2">
                Dr. {doctor.name}
              </h3>
              <p className="text-sm text-sky-700 font-medium mb-3">{doctor.speciality}</p>
              
              <p className="text-xs text-slate-500 line-clamp-3 mb-4 h-12"> 
                {doctor.bio || `Dr. ${doctor.name} is a dedicated professional with years of experience in ${doctor.speciality}. Committed to providing top-quality patient care.`} 
              </p>

              {/* Subtle "View Profile" hint on hover */}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 
                              text-sm font-medium text-sky-600 flex items-center">
                View Profile <FiArrowRight className="ml-1.5 w-4 h-4" />
              </div>
            </div>

            {/* Optional: Gradient accent border at the bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-1.5 
                            bg-gradient-to-r from-sky-500 to-cyan-400 
                            transform scale-x-0 group-hover:scale-x-100 transition-transform duration-400 ease-out origin-left">
            </div>
          </motion.div>
        ))}
      </div>

      {doctors.length > 6 && (
        <motion.button
          variants={buttonVariants}
          initial="hidden"
          animate="visible"
          onClick={() => {
            navigate("/doctors");
            window.scrollTo(0, 0);
          }}
          className="group relative inline-flex items-center justify-center px-8 py-3 mt-16 overflow-hidden font-medium text-sky-600 
                     transition duration-300 ease-out border-2 border-sky-500 rounded-full shadow-md hover:text-white"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
        >
          <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-sky-500 group-hover:translate-x-0 ease">
            <FiArrowRight className="w-5 h-5" />
          </span>
          <span className="absolute flex items-center justify-center w-full h-full text-sky-600 transition-all duration-300 transform group-hover:translate-x-full ease">
            View All Doctors
          </span>
          <span className="relative invisible">View All Doctors</span>
        </motion.button>
      )}
    </motion.div>
  );
};

export default TopDoctors;