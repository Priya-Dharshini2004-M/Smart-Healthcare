import { Link } from "react-router-dom";
import { specialityData } from "../assets/assets"; // Ensure this path is correct
import { motion } from "framer-motion";

const SpecialityMenu = () => {
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.5, staggerChildren: 0.07 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 120, damping: 14, duration: 0.4 },
    },
  };

  return (
    <motion.div
      id="speciality"
      className="flex flex-col items-center gap-6 py-20 md:py-28 bg-slate-50 px-4 sm:px-6 lg:px-8"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.h1
        className="text-3xl md:text-4xl lg:text-5xl font-semibold text-slate-800 text-center mb-3"
        // If you have a custom serif font: className="font-serif ..."
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }} // Animate with parent's visible state
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        Find by Speciality
      </motion.h1>
      <motion.p
        className="max-w-lg text-center text-sm sm:text-base text-slate-600 mb-10 md:mb-16"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
      >
        Discover expert care across various medical fields. Select a speciality
        to find qualified doctors and book your appointment with ease.
      </motion.p>

      <div
        className="w-full flex gap-x-5 gap-y-8 md:gap-x-6 md:gap-y-10 pb-4 -mb-4 
                   overflow-x-auto justify-start 
                   px-2 md:px-0 
                   scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent scrollbar-thumb-rounded-full"
        // On larger screens, we might want a grid if it doesn't scroll,
        // but for many items, horizontal scroll is better.
        // For a centered grid on large screens if not scrolling: md:grid md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 md:justify-center md:overflow-x-visible
      >
        {specialityData.map((item, index) => (
          <motion.div
            key={item.speciality || index}
            variants={itemVariants}
            // `whileInView` not needed here as parent `motion.div` handles stagger for initial view
          >
            <Link
              onClick={() => window.scrollTo(0, 0)}
              className="group flex flex-col items-center text-center 
                         w-28 sm:w-32 md:w-36 flex-shrink-0 
                         focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 rounded-lg"
              to={`/doctors/${encodeURIComponent(item.speciality.toLowerCase().replace(/\s+/g, '-'))}`}
            >
              <div
                className="relative p-2 bg-transparent rounded-full transition-all duration-300 ease-in-out 
                           group-hover:bg-teal-500/10 group-focus-visible:bg-teal-500/10" // Subtle background on hover/focus
              >
                <img
                  className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 
                             object-cover rounded-full 
                             transition-all duration-300 ease-in-out
                             group-hover:scale-105 group-hover:shadow-md 
                             border-2 border-transparent group-hover:border-teal-400 group-focus-visible:border-teal-400" // Border appears on hover/focus
                  src={item.image}
                  alt={`${item.speciality} speciality icon`}
                />
                {/* Optional: A subtle decorative ring that appears */}
                <div className="absolute inset-0 rounded-full border-2 border-transparent 
                                group-hover:border-teal-500/30 group-focus-visible:border-teal-500/30
                                transition-all duration-300 scale-90 group-hover:scale-100 group-focus-visible:scale-100 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                </div>
              </div>

              <p className="mt-3 sm:mt-4 text-xs sm:text-sm font-medium text-slate-700 
                            group-hover:text-teal-600 group-focus-visible:text-teal-600
                            transition-colors duration-300 line-clamp-2">
                {item.speciality}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default SpecialityMenu;