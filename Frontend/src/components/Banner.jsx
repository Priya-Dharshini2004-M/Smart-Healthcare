import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets"; // Ensure this path is correct
import { useContext } from "react";
import { AppContext } from "../context/AppContext"; // Ensure this path is correct
import { motion } from "framer-motion";

const Banner = () => {
  const navigate = useNavigate();
  const { token } = useContext(AppContext);

  // Animation variants
  const bannerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const textContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2, // Stagger animation for child elements
      },
    },
  };

  const textItemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, x: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: { duration: 0.7, ease: "easeOut", delay: 0.3 },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut", delay: 0.5 },
    },
  };

  return (
    <motion.div
      className="flex flex-col md:flex-row bg-gradient-to-br from-sky-600 to-cyan-500 rounded-xl shadow-2xl px-6 sm:px-10 md:px-12 lg:px-16 my-16 md:mx-8 lg:mx-12 overflow-hidden"
      variants={bannerVariants}
      initial="hidden"
      animate="visible"
      // For animation on scroll into view (optional):
      // initial="hidden"
      // whileInView="visible"
      // viewport={{ once: true, amount: 0.3 }}
    >
      {/*---------------- left-side ---------------- */}
      <motion.div
        className="flex-1 py-10 sm:py-12 md:py-16 lg:py-20 text-center md:text-left"
        variants={textContainerVariants}
      >
        <motion.div variants={textItemVariants}>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Book Appointment
          </h1>
        </motion.div>
        <motion.p
          className="mt-3 sm:mt-4 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white opacity-90"
          variants={textItemVariants}
        >
          With 100+ Trusted Doctors
        </motion.p>

        {!token && (
          <motion.button
            onClick={() => {
              navigate(`/login`);
            }}
            className="bg-white text-sm sm:text-base text-sky-700 font-semibold px-8 py-3.5 rounded-full mt-8 sm:mt-10 shadow-md
                       hover:bg-gray-100 hover:shadow-lg transform transition-all duration-300 ease-out 
                       focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-opacity-75"
            variants={buttonVariants}
            whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(0,0,0,0.1)" }}
            whileTap={{ scale: 0.98 }}
          >
            Create Account & Book
          </motion.button>
        )}
      </motion.div>

      {/*---------------- right-side ---------------- */}
      <motion.div
        className="hidden md:flex md:items-end md:justify-center md:w-2/5 lg:w-1/3 relative"
        variants={imageVariants}
      >
        <img
          className="object-contain max-h-[380px] lg:max-h-[420px]"
          src={assets.appointment_img} // Make sure assets.appointment_img points to your image
          alt="Doctor with a clipboard, illustrating medical appointment booking"
        />
      </motion.div>
    </motion.div>
  );
};

export default Banner;