import { assets } from "../assets/assets"; // Ensure this path is correct
import { motion } from "framer-motion";

const Header = () => {
  // Animation Variants (can remain largely the same, adjust easing/duration if desired)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6, // Slightly faster overall container reveal
        when: "beforeChildren",
        staggerChildren: 0.2,
      },
    },
  };

  const leftItemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 90, damping: 15, duration: 0.8 }, // Adjusted spring
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.85, y: 50 }, // Changed x to y for a subtle lift
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 70, damping: 15, duration: 1, delay: 0.3 }, // Adjusted spring & delay
    },
  };

  return (
    <motion.div
      className="flex flex-col md:flex-row bg-gradient-to-br from-slate-900 to-gray-800 rounded-xl shadow-2xl 
                 px-6 sm:px-10 md:px-12 lg:px-16 xl:px-20 my-8 md:my-12 lg:my-16 overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Left Side - Content */}
      <motion.div
        className="md:w-1/2 flex flex-col items-center md:items-start justify-center gap-5 sm:gap-6 
                   py-12 sm:py-16 md:py-20 lg:py-28 text-center md:text-left"
      >
        <motion.p
          className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-neutral-100 font-bold leading-tight"
          variants={leftItemVariants}
        >
          Book Appointment <br />
          With <span className="text-amber-400">Trusted</span> Doctors
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-neutral-300 text-sm sm:text-base font-light"
          variants={leftItemVariants}
        >
          <img
            className="w-20 sm:w-24 shrink-0 filter brightness-110 saturate-125" // Subtle filter to make icons pop on dark bg
            src={assets.group_profiles}
            alt="Group of diverse doctor profile icons"
          />
          <p>
            Simply browse our extensive list of trusted doctors.
            <br className="hidden sm:block" />
            Schedule your appointment hassle-free.
          </p>
        </motion.div>

        <motion.a
          className="group flex items-center gap-2.5 bg-gradient-to-r from-amber-500 to-orange-500 px-7 sm:px-8 py-3 sm:py-3.5 rounded-full 
                     text-slate-900 text-sm sm:text-base font-semibold shadow-lg hover:shadow-amber-500/40
                     transform transition-all duration-300 ease-out
                     focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-slate-900 mt-4 sm:mt-6"
          href="#speciality"
          variants={leftItemVariants}
          whileHover={{ scale: 1.03, y: -2, boxShadow: "0px 10px 20px rgba(245, 158, 11, 0.3)" }} // Amber glow
          whileTap={{ scale: 0.97 }}
        >
          Book Appointment
          <motion.img
            className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
            src={assets.arrow_icon} // Assuming arrow_icon is light or adaptable. If dark, might need a different asset or SVG with fill="currentColor"
            alt="Arrow icon"
            // If arrow_icon is dark, consider inverting its color for dark themes
            // style={{ filter: "invert(1)" }} // Example: inverts colors
          />
        </motion.a>
      </motion.div>

      {/* Right Side - Image */}
      <motion.div
        className="md:w-1/2 flex items-end justify-center relative mt-8 md:mt-0"
        variants={imageVariants}
      >
        <img
          className="w-full max-w-md lg:max-w-lg xl:max-w-xl h-auto object-contain md:absolute md:bottom-0"
          src={assets.header_img} // This image should ideally have a transparent or dark-friendly background
          alt="Friendly doctor smiling and ready to assist with appointments"
        />
      </motion.div>
    </motion.div>
  );
};

export default Header;