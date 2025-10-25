import { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { FiUser, FiMail, FiLock, FiLogIn, FiUserPlus, FiLogOut, FiLoader } from "react-icons/fi";

// Example: If you have a logo asset
// import HealthoraLogoColor from '../assets/healthora_logo_color.svg';

const Login = () => {
  const { backendUrl, token, setToken } = useContext(AppContext);
  const navigate = useNavigate();

  const [currentView, setCurrentView] = useState("Sign Up"); // "Sign Up" or "Login"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Clear form fields when switching views
    setName("");
    setEmail("");
    setPassword("");
  }, [currentView]);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    const payload =
      currentView === "Sign Up"
        ? { name, email, password }
        : { email, password };
    const url =
      currentView === "Sign Up"
        ? `${backendUrl}/api/user/register`
        : `${backendUrl}/api/user/login`;

    try {
      const { data } = await axios.post(url, payload);

      if (data.success) {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        toast.success(data.message || `${currentView} successful!`);
        navigate("/"); // Redirect after successful action
      } else {
        toast.error(data.message || `${currentView} failed.`);
      }
    } catch (error) {
      console.error("Auth error:", error);
      toast.error(error.response?.data?.message || "An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null); // Or setToken(false) depending on your context's expectation
    toast.info("You have been logged out.");
    navigate("/login"); // Optionally navigate back to login page
  };

  const commonInputClass = "w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all placeholder-slate-400 text-slate-700";
  const iconInputClass = "absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400 peer-focus:text-sky-500";

  if (token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
        <div className="bg-white text-center space-y-6 p-8 sm:p-12 rounded-xl shadow-xl max-w-md w-full">
          <FiUserPlus className="mx-auto h-16 w-16 text-sky-500" />
          <h2 className="text-2xl font-semibold text-slate-700">You're All Set!</h2>
          <p className="text-slate-600">
            You are already logged in and ready to explore.
          </p>
          <button
            onClick={handleLogout}
            className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-red-500 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all"
          >
            <FiLogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-100">
      {/* Left Content/Branding Column */}
      <div className="w-full md:w-2/5 bg-gradient-to-br from-sky-600 to-blue-600 p-8 md:p-12 flex flex-col justify-center items-center text-white relative overflow-hidden">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full filter blur-xl opacity-70"></div>
        <div className="absolute -bottom-20 -right-10 w-80 h-80 bg-white/10 rounded-full filter blur-xl opacity-70"></div>
        
        <div className="z-10 text-center md:text-left">
          {/* <img src={HealthoraLogoColor} alt="Healthora Logo" className="h-12 mb-6 mx-auto md:mx-0" /> */}
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            Healthora
          </h1>
          <p className="text-xl md:text-2xl font-light mb-8 leading-relaxed">
            Your health, simplified. Book appointments with top doctors in minutes.
          </p>
          <p className="text-sm opacity-80">
            Join thousands of satisfied patients today.
          </p>
        </div>
      </div>

      {/* Right Login/Sign Up Form Column */}
      <div className="w-full md:w-3/5 flex flex-col items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-xl shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-800">
              {currentView === "Sign Up" ? "Create Your Account" : "Welcome Back!"}
            </h2>
            <p className="text-slate-500 mt-2">
              {currentView === "Sign Up"
                ? "Get started by creating a new account."
                : "Please log in to continue."}
            </p>
          </div>

          {/* Form View Toggle Buttons */}
           <div className="flex border border-slate-200 rounded-lg p-1 bg-slate-50 mb-6">
              <button
                type="button"
                onClick={() => setCurrentView("Login")}
                className={`w-1/2 py-2.5 px-4 rounded-md text-sm font-medium transition-all duration-300 ease-in-out flex items-center justify-center gap-2
                            ${currentView === "Login" ? "bg-sky-500 text-white shadow-md" : "text-slate-600 hover:bg-slate-200"}`}
              >
                <FiLogIn className="w-4 h-4"/> Login
              </button>
              <button
                type="button"
                onClick={() => setCurrentView("Sign Up")}
                className={`w-1/2 py-2.5 px-4 rounded-md text-sm font-medium transition-all duration-300 ease-in-out flex items-center justify-center gap-2
                            ${currentView === "Sign Up" ? "bg-sky-500 text-white shadow-md" : "text-slate-600 hover:bg-slate-200"}`}
              >
                <FiUserPlus className="w-4 h-4"/> Sign Up
              </button>
            </div>

          <form onSubmit={onSubmitHandler} className="space-y-6">
            {currentView === "Sign Up" && (
              <div className="relative">
                <FiUser className={iconInputClass} />
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className={`${commonInputClass} pl-10 peer`}
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            )}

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
                autoComplete={currentView === "Sign Up" ? "new-password" : "current-password"}
                required
                className={`${commonInputClass} pl-10 peer`}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <FiLoader className="animate-spin h-5 w-5 mr-2" />
                    Processing...
                  </>
                ) : (
                  currentView === "Sign Up" ? "Create Account" : "Login"
                )}
              </button>
            </div>
          </form>

           {/* Toggle text removed as buttons handle this now */}
           {/* <p className="mt-8 text-center text-sm text-slate-500">
            {currentView === 'Sign Up' ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              onClick={() => setCurrentView(currentView === 'Sign Up' ? 'Login' : 'Sign Up')}
              className="font-medium text-sky-600 hover:text-sky-500 underline"
              disabled={isLoading}
            >
              {currentView === 'Sign Up' ? 'Login here' : 'Sign up here'}
            </button>
          </p> */}
        </div>
        <p className="mt-8 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} Healthora. Your health companion.
        </p>
      </div>
    </div>
  );
};

export default Login;