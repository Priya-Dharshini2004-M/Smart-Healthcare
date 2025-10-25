import { useContext, useEffect, useState } from "react";
import { DoctorContext } from "../../context/DontorContext"; // Ensure path is correct
import { AppContext } from "../../context/AppContext";    // Ensure path is correct
import { toast } from "react-toastify";
import axios from "axios";
import { motion } from "framer-motion";
import { 
  FiUser, FiMail, FiPhone, FiMapPin, FiCalendar, FiBriefcase, 
  FiDollarSign, FiInfo, FiEdit2, FiSave, FiToggleLeft, FiToggleRight, FiCheckCircle
} from "react-icons/fi";

const DoctorProfile = () => {
  const { 
    dToken, 
    profileData: initialProfileData, // Renamed for clarity
    setProfileData: setGlobalProfileData, // To update context if needed after save, though getProfileData is better
    getProfileData, 
    backendUrl 
  } = useContext(DoctorContext);
  
  const { currencySymbol } = useContext(AppContext); // Using currencySymbol
  const [isEdit, setIsEdit] = useState(false);
  const [localProfileData, setLocalProfileData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (dToken && !initialProfileData) { // Fetch only if not already loaded
      getProfileData();
    }
  }, [dToken, getProfileData, initialProfileData]);

  useEffect(() => {
    if (initialProfileData) {
      setLocalProfileData({ ...initialProfileData });
    }
  }, [initialProfileData]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLocalProfileData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target; // name will be 'line1' or 'line2'
    setLocalProfileData((prev) => ({
      ...prev,
      address: { ...(prev.address || {}), [name]: value }, // Handle if address is initially null
    }));
  };

  const handleUpdateProfile = async () => {
    if (!localProfileData) return;
    setIsSubmitting(true);
    try {
      // Only send fields that are editable by the doctor
      const updatePayload = {
        address: localProfileData.address,
        fees: Number(localProfileData.fees), // Ensure fees is a number
        available: localProfileData.available,
        about: localProfileData.about, // Assuming 'about' is editable
        // Add other editable fields here if any (e.g., phone, experience if allowed)
      };

      const { data } = await axios.post(
        `${backendUrl}/api/doctor/update-profile`,
        updatePayload,
        { headers: { dToken } }
      );

      if (data.success) {
        toast.success(data.message || "Profile updated successfully!");
        setIsEdit(false);
        getProfileData(); // Re-fetch the profile data to reflect changes
      } else {
        toast.error(data.message || "Failed to update profile.");
      }
    } catch (error) {
      console.error("Profile update error:", error);
      toast.error(error.response?.data?.message || error.message || "An error occurred.");
    }
    setIsSubmitting(false);
  };

  const handleCancelEdit = () => {
    setIsEdit(false);
    setLocalProfileData({ ...initialProfileData }); // Reset to original
  };

  const pageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const inputBaseClasses = "w-full px-4 py-2.5 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 sm:text-sm bg-slate-50 disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed placeholder-slate-400";
  const labelBaseClasses = "block text-sm font-medium text-slate-600 mb-1";
  const viewModeTextClasses = "text-slate-700 break-words"; // For text in view mode

  if (!localProfileData && !initialProfileData) { // Improved loading check
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-10rem)] bg-slate-100">
        <div className="loader ease-linear rounded-full border-4 border-t-4 border-slate-200 h-12 w-12 animate-spin border-t-sky-600"></div>
      </div>
    );
  }
  
  // Use localProfileData for display and editing, fallback to initialProfileData if local is not set yet
  const displayData = localProfileData || initialProfileData || {};

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="p-4 sm:p-6 md:p-8 bg-slate-100 min-h-screen"
    >
      <div className="max-w-5xl mx-auto">
        <div className="bg-white p-6 sm:p-8 md:p-10 rounded-xl shadow-2xl">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 pb-6 border-b border-slate-200">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-800">Doctor Profile</h1>
              <p className="text-slate-500 mt-1">Manage your professional information and availability.</p>
            </div>
            {!isEdit && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsEdit(true)}
                className="mt-4 sm:mt-0 flex items-center gap-2 bg-sky-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-sky-700 transition-colors shadow-md"
              >
                <FiEdit2 className="w-4 h-4" /> Edit Profile
              </motion.button>
            )}
          </div>

          {/* Profile Content Grid */}
          <div className="grid md:grid-cols-12 gap-8 items-start">
            {/* Left Column: Image & Basic Info */}
            <motion.div 
              initial={{opacity:0, x:-20}} animate={{opacity:1, x:0}} transition={{delay:0.1}}
              className="md:col-span-4 flex flex-col items-center md:items-start"
            >
              <img
                className="w-40 h-40 sm:w-48 sm:h-48 rounded-full object-cover shadow-lg border-4 border-white mb-5"
                src={displayData.image || "https://via.placeholder.com/200?text=Dr."} // Provide a default
                alt={`Dr. ${displayData.name}`}
              />
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 capitalize text-center md:text-left">
                Dr. {displayData.name}
              </h2>
              <p className="text-sky-600 font-medium text-center md:text-left">{displayData.speciality}</p>
              <p className="text-sm text-slate-500 mt-1 text-center md:text-left">{displayData.degree}</p>
              <p className="text-sm text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full self-center md:self-start mt-2">
                {displayData.experience} experience
              </p>
            </motion.div>

            {/* Right Column: Details & Editable Fields */}
            <motion.div 
              initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} transition={{delay:0.2}}
              className="md:col-span-8 space-y-6"
            >
              {/* About Section */}
              <div className="bg-slate-50/70 p-5 rounded-lg border border-slate-200">
                <h3 className="text-lg font-semibold text-slate-700 mb-3 flex items-center">
                  <FiInfo className="mr-2 text-sky-600"/> About Me
                </h3>
                {isEdit ? (
                  <textarea name="about" value={localProfileData?.about || ""} onChange={handleInputChange} rows="4" className={`${inputBaseClasses} resize-none`} placeholder="Tell patients about yourself, your approach, etc." />
                ) : (
                  <p className={`${viewModeTextClasses} text-sm leading-relaxed`}>{displayData.about || "No information provided."}</p>
                )}
              </div>

              {/* Contact & Professional Details Card */}
              <div className="bg-slate-50/70 p-5 rounded-lg border border-slate-200 space-y-4">
                 <h3 className="text-lg font-semibold text-slate-700 mb-1 flex items-center">
                  <FiBriefcase className="mr-2 text-sky-600"/> Professional Details
                </h3>
                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
                  <div>
                    <label htmlFor="fees" className={labelBaseClasses}>Consultation Fees ({currencySymbol})</label>
                    {isEdit ? (
                      <input type="number" name="fees" id="fees" min="0" value={localProfileData?.fees || ""} onChange={handleInputChange} className={inputBaseClasses} />
                    ) : (
                      <p className={viewModeTextClasses}>{currencySymbol}{displayData.fees || "N/A"}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="availability" className={labelBaseClasses}>Availability Status</label>
                    {isEdit ? (
                      <button
                        type="button"
                        name="available"
                        onClick={() => setLocalProfileData(prev => ({...prev, available: !prev.available}))}
                        className={`w-full flex items-center justify-between px-4 py-2.5 border rounded-lg text-sm transition-colors
                                    ${localProfileData?.available ? 'bg-green-100 border-green-300 text-green-700' : 'bg-rose-100 border-rose-300 text-rose-700'}`}
                      >
                        {localProfileData?.available ? "Currently Available" : "Currently Unavailable"}
                        {localProfileData?.available ? <FiToggleRight className="h-6 w-6 text-green-500" /> : <FiToggleLeft className="h-6 w-6 text-rose-500" />}
                      </button>
                    ) : (
                      <p className={`flex items-center ${displayData.available ? "text-green-600" : "text-rose-600"}`}>
                        {displayData.available ? <FiCheckCircle className="mr-1.5"/> : <FiXCircle className="mr-1.5"/>}
                        {displayData.available ? "Available" : "Unavailable"}
                      </p>
                    )}
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-200"> {/* Email not editable by doctor */}
                   <label className={labelBaseClasses}>Email</label>
                   <p className={`${viewModeTextClasses} text-slate-500`}>{displayData.email || "N/A (Contact Admin)"}</p>
                </div>
              </div>

              {/* Address Card */}
              <div className="bg-slate-50/70 p-5 rounded-lg border border-slate-200">
                 <h3 className="text-lg font-semibold text-slate-700 mb-3 flex items-center">
                  <FiMapPin className="mr-2 text-sky-600"/> Clinic Address
                </h3>
                <div>
                  <label htmlFor="addressLine1" className={labelBaseClasses}>Address Line 1</label>
                  {isEdit ? (
                    <input type="text" name="line1" id="addressLine1" value={localProfileData?.address?.line1 || ""} onChange={handleAddressChange} className={inputBaseClasses} placeholder="Street, Building" />
                  ) : (
                    <p className={viewModeTextClasses}>{displayData.address?.line1 || "Not specified"}</p>
                  )}
                </div>
                <div className="mt-4">
                  <label htmlFor="addressLine2" className={labelBaseClasses}>Address Line 2 (City, State, Pincode)</label>
                  {isEdit ? (
                    <input type="text" name="line2" id="addressLine2" value={localProfileData?.address?.line2 || ""} onChange={handleAddressChange} className={inputBaseClasses} placeholder="City, State, Pincode"/>
                  ) : (
                    <p className={viewModeTextClasses}>{displayData.address?.line2 || ""}</p>
                  )}
                </div>
              </div>
              
              {/* Action Buttons in Edit Mode */}
              {isEdit && (
                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t border-slate-200 mt-8">
                  <motion.button
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={handleCancelEdit} type="button"
                    className="px-6 py-2.5 rounded-lg text-sm font-medium text-slate-700 bg-slate-200 hover:bg-slate-300 transition-colors"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={handleUpdateProfile} type="button"
                    disabled={isSubmitting}
                    className="flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Saving...
                      </>
                    ) : (
                      <> <FiSave className="w-4 h-4" /> Save Changes </>
                    )}
                  </motion.button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DoctorProfile;