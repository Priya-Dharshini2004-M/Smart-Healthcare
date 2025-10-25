import { NavLink, useNavigate } from "react-router-dom";
// import { assets } from "../assets/assets"; // No longer need assets for logo if it's text
import { useContext, useState, useEffect, useRef } from "react";
import { AppContext } from "../context/AppContext"; // Ensure this path is correct
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiX, FiMenu, FiUser, FiCalendar, FiLogOut } from "react-icons/fi"; // Icons

// You might want to define a default user icon path if assets.default_user_icon was used
const defaultUserIconPath = "/path/to/your/default-user-icon.png"; // Example path

const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const { token, setToken, userData } = useContext(AppContext);
  const dropdownRef = useRef(null);

  const logout = () => {
    setToken(false);
    localStorage.removeItem("token");
    setShowUserDropdown(false); // Close dropdown on logout
    navigate("/"); // Navigate to home or login page
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowUserDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  const mobileMenuVariants = {
    hidden: { x: "100%", opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { type: "tween", duration: 0.3, ease: "easeOut" } },
    exit: { x: "100%", opacity: 0, transition: { type: "tween", duration: 0.2, ease: "easeIn" } },
  };

  const dropdownVariants = {
    hidden: { opacity: 0, y: -10, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.2, ease: "easeOut" } },
    exit: { opacity: 0, y: -5, scale: 0.98, transition: { duration: 0.15, ease: "easeIn" } },
  };

  const navItemBaseClasses = "relative py-2 px-1 text-slate-700 hover:text-sky-600 transition-colors duration-200";
  const navItemActiveClasses = "text-sky-600 font-semibold";

  return (
    <nav className="sticky top-0 bg-white/95 backdrop-blur-sm z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo Text */}
          <div className="flex-shrink-0">
            <h1
              onClick={() => navigate("/")}
              className="text-2xl sm:text-3xl font-bold cursor-pointer 
                         text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500
                         hover:from-sky-500 hover:to-cyan-400 transition-all duration-300"
              // You can choose a different font family in tailwind.config.js if desired
              // e.g., font-['YourBrandFont']
            >
              Healthora
            </h1>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex md:ml-10 md:space-x-6 lg:space-x-8">
            {[
              { to: "/", label: "HOME" },
              { to: "/doctors", label: "ALL DOCTORS" },
              { to: "/about", label: "ABOUT US" },
              { to: "/contact", label: "CONTACT" },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `${navItemBaseClasses} ${isActive ? navItemActiveClasses : ""}`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-500"
                        layoutId="underline"
                        initial={false}
                        animate={{}}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Right Side: User/Auth & Mobile Menu Toggle */}
          <div className="flex items-center">
            {token && userData ? (
              <div className="relative ml-3" ref={dropdownRef}>
                <button
                  type="button"
                  className="flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-100 focus:ring-sky-500"
                  onClick={() => setShowUserDropdown(!showUserDropdown)}
                  aria-expanded={showUserDropdown}
                  aria-haspopup="true"
                >
                  <span className="sr-only">Open user menu</span>
                  <img className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover" src={userData.image || defaultUserIconPath} alt="User avatar" />
                  <FiChevronDown className={`ml-1 h-4 w-4 text-slate-500 transition-transform duration-200 ${showUserDropdown ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {showUserDropdown && (
                    <motion.div
                      variants={dropdownVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-20"
                    >
                      {[
                        { label: "My Profile", icon: FiUser, action: () => navigate("/my-profile") },
                        { label: "My Appointments", icon: FiCalendar, action: () => navigate("/my-appointments") },
                        { label: "Logout", icon: FiLogOut, action: logout, isDestructive: true },
                      ].map((item) => (
                        <button
                          key={item.label}
                          onClick={() => { item.action(); setShowUserDropdown(false); }}
                          className={`w-full text-left flex items-center px-4 py-2.5 text-sm 
                                      ${item.isDestructive ? "text-rose-600 hover:bg-rose-50" : "text-slate-700 hover:bg-slate-100"} 
                                      transition-colors duration-150`}
                        >
                          <item.icon className="mr-3 h-5 w-5" aria-hidden="true" />
                          {item.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="hidden md:flex items-center">
                <button
                  onClick={() => navigate("/login")}
                  className="ml-4 px-5 py-2.5 text-sm font-medium text-white bg-sky-600 rounded-full hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors duration-200 shadow-sm hover:shadow-md"
                >
                  Create Account
                </button>
              </div>
            )}

            <div className="md:hidden ml-3">
              <button
                onClick={() => setShowMenu(true)}
                className="p-2 rounded-md text-slate-500 hover:text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-sky-500"
                aria-label="Open main menu"
              >
                <FiMenu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showMenu && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden fixed inset-0 z-50 bg-white/95 backdrop-blur-sm overflow-y-auto"
          >
            <div className="px-4 sm:px-6 py-4">
              <div className="flex items-center justify-between h-16">
                {/* Mobile Menu Logo Text */}
                <h1
                  onClick={() => { navigate("/"); setShowMenu(false); }}
                  className="text-2xl font-bold cursor-pointer 
                             text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500"
                >
                  Healthora
                </h1>
                <button
                  onClick={() => setShowMenu(false)}
                  className="p-2 rounded-md text-slate-500 hover:text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-sky-500"
                  aria-label="Close main menu"
                >
                  <FiX className="h-6 w-6" />
                </button>
              </div>
              <nav className="mt-8 flex flex-col space-y-1">
                {[
                  { to: "/", label: "HOME" },
                  { to: "/doctors", label: "ALL DOCTORS" },
                  { to: "/about", label: "ABOUT US" },
                  { to: "/contact", label: "CONTACT" },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setShowMenu(false)}
                    className={({ isActive }) =>
                      `block px-3 py-3 rounded-md text-base font-medium 
                       ${isActive ? "bg-sky-50 text-sky-600" : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"} 
                       transition-colors duration-150`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                {!token && (
                   <button
                    onClick={() => {navigate("/login"); setShowMenu(false);}}
                    className="mt-6 w-full px-5 py-3 text-base font-medium text-white bg-sky-600 rounded-full hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors duration-200 shadow-sm hover:shadow-md"
                  >
                    Create Account
                  </button>
                )}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;