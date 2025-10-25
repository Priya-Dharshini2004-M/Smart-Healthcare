import { useContext, useState, useEffect } from "react";
import { AdminContext } from "../context/AdminContext";
import { DoctorContext } from "../context/DontorContext"; // Corrected: Assuming this is the right context name
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { FiUser, FiShield, FiLock, FiMail, FiLoader } from "react-icons/fi"; // Adding some icons

// You might want to define a logo or use a text-based one
// import HealthoraLogo from '../assets/healthora_logo_white.svg'; // Example if you have an SVG logo

const Login = () => {
  const [currentView, setCurrentView] = useState("Admin"); // "Admin" or "Doctor"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Assuming backendUrl is common or AdminContext provides the base
  const adminContext = useContext(AdminContext);
  const doctorContext = useContext(DoctorContext);
  const navigate = useNavigate();

  // It's good practice to ensure contexts are available
  const backendUrl = adminContext?.backendUrl;
  const setAToken = adminContext?.setAToken;
  const setDToken = doctorContext?.setDToken;

  useEffect(() => {
    // Clear form fields when switching views
    setEmail("");
    setPassword("");
  }, [currentView]);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    if (!backendUrl || !setAToken || !setDToken) {
        toast.error("Configuration error. Please try again later.");
        return;
    }
    setIsLoading(true);

    const payload = { email, password };
    const url = currentView === "Admin"
      ? `${backendUrl}/api/admin/login`
      : `${backendUrl}/api/doctor/login`;

    try {
      const { data } = await axios.post(url, payload);

      if (data.success) {
        toast.success(`Logged in as ${currentView} successfully!`);
        if (currentView === "Admin") {
          localStorage.setItem("aToken", data.token);
          setAToken(data.token);
          navigate("/admin-dashboard"); // Adjust to your admin dashboard route
        } else {
          localStorage.setItem("dToken", data.token);
          setDToken(data.token);
          navigate("/doctor-dashboard"); // Adjust to your doctor dashboard route
        }
      } else {
        toast.error(data.message || "Login failed. Please check your credentials.");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error.response?.data?.message || "An error occurred during login. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const commonInputClass = "w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all placeholder-slate-400 text-slate-700";
  const iconInputClass = "absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400 peer-focus:text-teal-500";

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-100">
      {/* Left Content/Branding Column */}
      <div className="w-full md:w-2/5 bg-gradient-to-br from-teal-600 to-cyan-600 p-8 md:p-12 flex flex-col justify-center items-center text-white relative overflow-hidden">
        {/* Optional: Subtle background pattern or shapes */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full filter blur-xl"></div>
        <div className="absolute -bottom-20 -right-10 w-80 h-80 bg-white/10 rounded-full filter blur-xl"></div>

        <div className="z-10 text-center md:text-left">
          {/* Text Logo for Healthora */}
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            Healthora
          </h1>
          <p className="text-xl md:text-2xl font-light mb-8 leading-relaxed">
            Seamless access for healthcare professionals.
          </p>
          <p className="text-sm opacity-80">
            Manage appointments, patient records, and more with ease.
          </p>
        </div>
      </div>

      {/* Right Login Form Column */}
      <div className="w-full md:w-3/5 flex flex-col items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-xl shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-800">
              {currentView} Login
            </h2>
            <p className="text-slate-500 mt-2">
              Welcome back! Please enter your details.
            </p>
          </div>

          <form onSubmit={onSubmitHandler} className="space-y-6">
            {/* User Type Toggle Buttons */}
            <div className="flex border border-slate-200 rounded-lg p-1 bg-slate-50 mb-6">
              <button
                type="button"
                onClick={() => setCurrentView("Admin")}
                className={`w-1/2 py-2.5 px-4 rounded-md text-sm font-medium transition-all duration-300 ease-in-out flex items-center justify-center gap-2
                            ${currentView === "Admin" ? "bg-teal-500 text-white shadow-md" : "text-slate-600 hover:bg-slate-200"}`}
              >
                <FiShield className="w-4 h-4"/> Admin
              </button>
              <button
                type="button"
                onClick={() => setCurrentView("Doctor")}
                className={`w-1/2 py-2.5 px-4 rounded-md text-sm font-medium transition-all duration-300 ease-in-out flex items-center justify-center gap-2
                            ${currentView === "Doctor" ? "bg-teal-500 text-white shadow-md" : "text-slate-600 hover:bg-slate-200"}`}
              >
                <FiUser className="w-4 h-4"/> Doctor
              </button>
            </div>

            <div className="relative">
              <FiMail className={iconInputClass} />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className={`${commonInputClass} pl-10 peer`}
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div className="relative">
              <FiLock className={iconInputClass} />
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className={`${commonInputClass} pl-10 peer`}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>

            {/* <div className="flex items-center justify-between text-sm">
              <a href="#" className="font-medium text-teal-600 hover:text-teal-500">
                Forgot password?
              </a>
            </div> */}

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <FiLoader className="animate-spin h-5 w-5 mr-2" />
                    Logging in...
                  </>
                ) : (
                  "Login"
                )}
              </button>
            </div>
          </form>

          {/* The toggle logic is now handled by the buttons above, this part can be removed or repurposed */}
          {/* <p className="mt-8 text-center text-sm text-slate-500">
            {currentView === "Admin" ? "Are you a Doctor?" : "Are you an Admin?"}{' '}
            <button
              type="button"
              onClick={() => setCurrentView(currentView === "Admin" ? "Doctor" : "Admin")}
              className="font-medium text-teal-600 hover:text-teal-500 underline"
              disabled={isLoading}
            >
              Login here
            </button>
          </p> */}
        </div>
         <p className="mt-8 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} Healthora. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;