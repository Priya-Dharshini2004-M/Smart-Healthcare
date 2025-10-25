// import { assets } from "../assets/assets"; // No longer needed for logo if it's text
import { Link } from "react-router-dom"; // For internal navigation links
import { FiPhone, FiMail, FiTwitter, FiFacebook, FiInstagram, FiLinkedin } from "react-icons/fi"; // Example icons
import Chatbot from "./Chatbot"; // Adjust path if needed

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <> {/* Use a Fragment to return multiple top-level elements */}
      <footer className="bg-slate-800 text-slate-300 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 mb-12">
            {/* --------------Left Section (Brand & About)-------------- */}
            <div className="md:col-span-5 lg:col-span-6">
              <h2
                className="text-3xl sm:text-4xl font-bold mb-5 cursor-default
                           text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-400"
              >
                Healthora
              </h2>
              <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
                Healthora is dedicated to bridging the gap between doctors and
                patients through seamless appointment management, secure digital
                prescriptions, and personalized healthcare solutions. Your health,
                our utmost priority.
              </p>
              {/* Optional: Social Media Icons */}
              <div className="mt-6 flex space-x-4">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-sky-400 transition-colors duration-200">
                  <span className="sr-only">Twitter</span>
                  <FiTwitter className="h-6 w-6" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-sky-400 transition-colors duration-200">
                  <span className="sr-only">Facebook</span>
                  <FiFacebook className="h-6 w-6" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-sky-400 transition-colors duration-200">
                  <span className="sr-only">Instagram</span>
                  <FiInstagram className="h-6 w-6" />
                </a>
                 <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-sky-400 transition-colors duration-200">
                  <span className="sr-only">LinkedIn</span>
                  <FiLinkedin className="h-6 w-6" />
                </a>
              </div>
            </div>

            {/* --------------Center Section (Company Links)-------------- */}
            <div className="md:col-span-3 lg:col-span-2">
              <h3 className="text-lg font-semibold text-slate-100 mb-5">COMPANY</h3>
              <ul className="space-y-3 text-sm sm:text-base">
                <li>
                  <Link to="/" className="text-slate-400 hover:text-sky-400 transition-colors duration-200">Home</Link>
                </li>
                <li>
                  <Link to="/about" className="text-slate-400 hover:text-sky-400 transition-colors duration-200">About Us</Link>
                </li>
                <li>
                  <Link to="/contact" className="text-slate-400 hover:text-sky-400 transition-colors duration-200">Contact Us</Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className="text-slate-400 hover:text-sky-400 transition-colors duration-200">Privacy Policy</Link>
                </li>
                 <li>
                  <Link to="/terms-of-service" className="text-slate-400 hover:text-sky-400 transition-colors duration-200">Terms of Service</Link>
                </li>
              </ul>
            </div>

            {/* --------------Right Section (Get In Touch)-------------- */}
            <div className="md:col-span-4 lg:col-span-4">
              <h3 className="text-lg font-semibold text-slate-100 mb-5">GET IN TOUCH</h3>
              <ul className="space-y-3 text-sm sm:text-base">
                <li className="flex items-center text-slate-400 hover:text-sky-400 transition-colors duration-200">
                  <FiPhone className="h-5 w-5 mr-3 flex-shrink-0 text-sky-500" />
                  <a href="tel:+14155550132">(415) 555‑0132</a>
                </li>
                <li className="flex items-center text-slate-400 hover:text-sky-400 transition-colors duration-200">
                  <FiMail className="h-5 w-5 mr-3 flex-shrink-0 text-sky-500" />
                  <a href="mailto:help@healthora.com">help@healthora.com</a>
                </li>
                <li className="flex items-start text-slate-400"> {/* For address if you add one */}
                  {/* <FiMapPin className="h-5 w-5 mr-3 mt-1 flex-shrink-0 text-sky-500" />
                  <span>123 Health St, Wellness City, CA 90210</span> */}
                </li>
              </ul>
            </div>
          </div>

          {/* -----------Copyright Text--------- */}
          <div className="border-t border-slate-700 pt-8 mt-8">
            <p className="text-sm text-slate-500 text-center">
              Copyright © {currentYear} Healthora. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
      <Chatbot /> {/* Add the Chatbot component here */}
    </>
  );
};

export default Footer;