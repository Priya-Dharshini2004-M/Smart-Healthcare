import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AdminContext } from "../context/AdminContext";
import { DoctorContext } from "../context/DontorContext"; // Corrected: Assuming context file/export is DoctorContext
import { assets } from "../assets/assets";

// Define navigation links as arrays of objects for cleaner JSX
const adminNavLinks = [
  { to: "/admin-dashboard", label: "Dashboard", icon: assets.home_icon, alt: "Dashboard Icon" },
  { to: "/all-appointments", label: "Appointments", icon: assets.appointment_icon, alt: "Appointments Icon" },
  { to: "/add-doctor", label: "Add Doctor", icon: assets.add_icon, alt: "Add Doctor Icon" },
  { to: "/doctor-list", label: "Doctor List", icon: assets.people_icon, alt: "Doctor List Icon" },
];

const doctorNavLinks = [
  { to: "/doctor-dashboard", label: "Dashboard", icon: assets.home_icon, alt: "Dashboard Icon" },
  { to: "/doctor-appointments", label: "Appointments", icon: assets.appointment_icon, alt: "Appointments Icon" },
  { to: "/doctor-profile", label: "Profile", icon: assets.people_icon, alt: "Profile Icon" },
];

const Sidebar = () => {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  // Helper function to generate NavLink class names
  const getNavLinkClass = ({ isActive }) => {
    const baseClasses =
      "flex items-center gap-x-3.5 py-3 px-4 md:pl-5 rounded-lg text-slate-600 hover:bg-sky-50 hover:text-sky-600 transition-all duration-200 ease-in-out group";
    const activeClasses =
      "bg-sky-100 text-sky-700 font-semibold border-r-4 border-sky-500 shadow-sm"; // Retaining border-right concept, styled with sky
      // Alternative active state (full background, no border):
      // "bg-sky-100 text-sky-700 font-semibold shadow-sm"; 
      // Alternative active state (left border):
      // "bg-sky-100 text-sky-700 font-semibold border-l-4 border-sky-500 pl-4 md:pl-4"; // adjust padding if using left border

    return `${baseClasses} ${isActive ? activeClasses : "hover:border-r-4 hover:border-transparent"}`; // Added transparent border on hover for non-active to prevent layout shift
  };

  const renderNavLinks = (links) => (
    <ul className="space-y-1.5 py-4">
      {links.map((link) => (
        <li key={link.to}>
          <NavLink
            className={getNavLinkClass}
            to={link.to}
          >
            <img 
              src={link.icon} 
              alt={link.alt} 
              className="w-5 h-5 shrink-0 text-slate-500 group-hover:text-sky-500 transition-colors" 
              // If using SVG icons, you could apply color directly:
              // className="w-5 h-5 shrink-0 fill-current text-slate-500 group-hover:text-sky-500"
            />
            <p className="hidden md:inline text-sm whitespace-nowrap">{link.label}</p>
          </NavLink>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="min-h-screen w-auto md:w-64 bg-white border-r border-slate-200 shadow-lg flex flex-col">
      {/* You could add a logo or title here if desired */}
      {/* <div className="h-16 flex items-center justify-center md:justify-start px-4 md:px-6 border-b border-slate-200">
        <h1 className="text-lg font-semibold text-sky-700 hidden md:block">Menu</h1>
        <img src={assets.some_icon_for_menu} alt="Menu Icon" className="w-6 h-6 md:hidden" />
      </div> */}
      
      <nav className="flex-grow px-3 md:px-4">
        {aToken && renderNavLinks(adminNavLinks)}
        {dToken && renderNavLinks(doctorNavLinks)}
      </nav>

      {/* Optional: Add a footer or user section at the bottom of the sidebar */}
      {/* <div className="p-4 mt-auto border-t border-slate-200">
        <p className="text-xs text-slate-500 text-center">© Healthora Panel</p>
      </div> */}
    </div>
  );
};

export default Sidebar;