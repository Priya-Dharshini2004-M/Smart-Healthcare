import { assets } from "../assets/assets"; // Ensure this path is correct
// import MoveUpOnRender from "../components/MoveUpOnRender"; // Using framer-motion directly
import { motion } from "framer-motion";
import { FiMapPin, FiPhone, FiMail, FiBriefcase, FiSend, FiArrowRight } from "react-icons/fi"; // Icons
import { useState } from "react";
import { toast } from "react-toastify"; // For form submission feedback
import axios from "axios"; // For form submission
import { AppContext } from "../context/AppContext"; // Assuming for backendUrl
import { useContext } from "react";


const Contact = () => {
  const { backendUrl } = useContext(AppContext); // Get backendUrl from context
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setIsSubmitting(true);
    try {
      // Replace with your actual backend endpoint for contact form submission
      const response = await axios.post(`${backendUrl}/api/contact/send-message`, formData);
      if (response.data.success) {
        toast.success("Message sent successfully! We'll get back to you soon.");
        setFormData({ name: "", email: "", subject: "", message: "" }); // Clear form
      } else {
        toast.error(response.data.message || "Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Contact form submission error:", error);
      toast.error("An error occurred. Please try again later.");
    }
    setIsSubmitting(false);
  };


  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero/Header Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-br from-sky-600 to-cyan-500 py-20 md:py-28 text-white text-center"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4"
          >
            Get In Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg sm:text-xl md:text-2xl opacity-90"
          >
            We're here to help and answer any question you might have. We look forward to hearing from you!
          </motion.p>
        </div>
      </motion.section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-12 gap-10 md:gap-16 items-start"
        >
          {/* Left Side: Contact Info & Image */}
          <motion.div variants={itemVariants} className="md:col-span-5 space-y-10">
            <div>
              <img
                className="w-full rounded-xl shadow-2xl object-cover aspect-[4/3] mb-8"
                src={assets.contact_image || "https://via.placeholder.com/400x300?text=Contact+Us"}
                alt="Healthora office or contact representation"
              />
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3 flex items-center">
                  <FiMapPin className="h-6 w-6 mr-3 text-sky-600" /> Our Office
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  54709 Willms Station, Suite 350 <br />
                  Washington, USA, 98001
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3 flex items-center">
                  <FiPhone className="h-6 w-6 mr-3 text-sky-600" /> Call Us
                </h3>
                <a href="tel:+14155550132" className="text-slate-600 hover:text-sky-600 transition-colors leading-relaxed">
                  (415) 555‑0132
                </a>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3 flex items-center">
                  <FiMail className="h-6 w-6 mr-3 text-sky-600" /> Email Us
                </h3>
                <a href="mailto:help@healthora.com" className="text-slate-600 hover:text-sky-600 transition-colors leading-relaxed">
                  help@healthora.com
                </a>
              </div>
            </div>
             <div className="pt-6 border-t border-slate-200">
                <h3 className="text-xl font-semibold text-slate-800 mb-3 flex items-center">
                  <FiBriefcase className="h-6 w-6 mr-3 text-sky-600" /> Careers at Healthora
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  Interested in joining our mission? Learn more about our teams and current job openings.
                </p>
                <button
                  onClick={() => {/* Navigate to careers page or open modal */ toast.info("Careers page coming soon!")}}
                  className="inline-flex items-center gap-2 bg-sky-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-sky-700 transition-colors duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  Explore Jobs <FiArrowRight className="w-4 h-4" />
                </button>
              </div>
          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div variants={itemVariants} className="md:col-span-7 bg-white p-8 md:p-10 rounded-xl shadow-2xl">
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-800 mb-8">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-colors resize-none"
                ></textarea>
              </div>
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-sky-600 to-cyan-500 text-white px-8 py-3.5 rounded-lg text-base font-medium hover:from-sky-700 hover:to-cyan-600 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <FiSend className="w-5 h-5 ml-2" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>

        {/* Optional: Map Section */}
        {/* 
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-16 md:mt-24"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-800 text-center mb-12">
            Find Us On The Map
          </h2>
          <div className="aspect-w-16 aspect-h-9 rounded-xl shadow-2xl overflow-hidden">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.220107158439!2d-73.98785808459303!3d40.75200597932768!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2590179199c1f%3A0x5cb2000555514807!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1623163344585!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border:0 }} 
              allowFullScreen="" 
              loading="lazy"
              title="Google Maps Location of Healthora Office"
            ></iframe>
          </div>
        </motion.section>
        */}
      </div>
    </div>
  );
};

export default Contact;