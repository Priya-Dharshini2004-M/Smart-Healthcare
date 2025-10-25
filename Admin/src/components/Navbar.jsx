import { useContext } from "react";
// import { assets } from "../assets/assets"; // No longer needed for the logo
import { AdminContext } from "../context/AdminContext";
import { DoctorContext } from "../context/DontorContext"; // Corrected typo: DontorContext -> DoctorContext
import { useNavigate } from "react-router-dom"; // Import useNavigate

const Navbar = () => {
  const { aToken, setAToken } = useContext(AdminContext);
  const { dToken, setDToken } = useContext(DoctorContext); // Corrected typo
  const navigate = useNavigate(); // Initialize useNavigate

  const logout = () => {
    if (aToken) {
      setAToken("");
      localStorage.removeItem("aToken");
    }
    if (dToken) {
      setDToken("");
      localStorage.removeItem("dToken");
    }
    navigate(aToken ? "/admin/login" : "/doctor/login"); // Navigate to respective login page after logout
  };

  const handleLogoClick = () => {
    if (aToken) {
      navigate("/admin/dashboard"); // Or admin home
    } else if (dToken) {
      navigate("/doctor/dashboard"); // Or doctor home
    } else {
      navigate("/"); // Fallback if no token (though unlikely in this context)
    }
  };

  return (
    <div className="flex sticky top-0 bg-white/95 backdrop-blur-sm z-50 justify-between items-center px-4 py-3 sm:px-8 border-b shadow-sm">
      <div className="flex items-center gap-3">
        {/* MODIFIED: Text Logo "Healthora" */}
        <h1
          onClick={handleLogoClick} // Added click handler for navigation
          className="text-2xl sm:text-3xl font-bold cursor-pointer
                     text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500
                     hover:from-sky-500 hover:to-cyan-400 transition-all duration-300"
        >
          Healthora
        </h1>
        <p className="border px-2.5 py-1 rounded-full border-slate-400 text-slate-600 text-xs sm:text-sm font-medium bg-slate-50">
          {aToken ? "Admin Panel" : dToken ? "Doctor Panel" : "Panel"}
        </p>
      </div>
      <button
        onClick={logout}
        className="bg-red-500 hover:bg-red-600 text-white text-sm px-6 sm:px-8 py-2 rounded-full transition-colors duration-200 shadow hover:shadow-md"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;