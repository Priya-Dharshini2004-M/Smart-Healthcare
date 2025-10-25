import { useContext, useState, useEffect } from "react";
// import { assets } from "../assets/assets"; // We'll use react-icons for upload icon
import { AppContext } from "../context/AppContext"; // Ensure path is correct
import axios from "axios";
import { toast } from "react-toastify";
// import MoveUpOnRender from "../components/MoveUpOnRender"; // Using framer-motion directly
import { motion } from "framer-motion";
import { FiUser, FiMail, FiPhone, FiMapPin, FiCalendar, FiEdit2, FiSave, FiUploadCloud, FiBriefcase, FiHeart } from "react-icons/fi"; // Icons

const MyProfile = () => {
  const { backendUrl, token, userData: initialUserData, setUserData: setGlobalUserData, loadUserProfileData } = useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [localUserData, setLocalUserData] = useState(null); // Local state for editing
  const [imageFile, setImageFile] = useState(null); // For new image file
  const [imagePreview, setImagePreview] = useState(null); // For image preview
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize localUserData when initialUserData is available or changes
  useEffect(() => {
    if (initialUserData) {
      setLocalUserData({ ...initialUserData });
      setImagePreview(initialUserData.image || ""); // Set initial image preview
    }
  }, [initialUserData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLocalUserData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target; // name will be 'line1' or 'line2'
    setLocalUserData((prev) => ({
      ...prev,
      address: { ...prev.address, [name]: value },
    }));
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSaveChanges = async () => {
    if (!localUserData) return;
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", localUserData.name);
      formData.append("phone", localUserData.phone || ""); // Ensure phone is not undefined
      formData.append("address", JSON.stringify(localUserData.address || { line1: "", line2: "" }));
      formData.append("gender", localUserData.gender || "");
      formData.append("dob", localUserData.dob || "");

      if (imageFile) {
        formData.append("image", imageFile);
      }

      const { data } = await axios.post(
        `${backendUrl}/api/user/update-profile`,
        formData,
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message || "Profile updated successfully!");
        loadUserProfileData(); // This should refresh initialUserData from context
        setIsEdit(false);
        setImageFile(null); // Reset image file
        // Image preview will be updated by initialUserData's effect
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
    setLocalUserData({ ...initialUserData }); // Reset local state to original
    setImageFile(null);
    setImagePreview(initialUserData?.image || "");
  };
  
  const pageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const inputBaseClasses = "w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-colors text-sm bg-slate-50 disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed";
  const labelBaseClasses = "block text-sm font-medium text-slate-600 mb-1";

  if (!localUserData) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-10rem)]">
        <div className="loader ease-linear rounded-full border-4 border-t-4 border-slate-200 h-12 w-12 animate-spin border-t-sky-600"></div>
      </div>
    );
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16"
    >
      <div className="bg-white p-6 sm:p-8 md:p-10 rounded-xl shadow-2xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800">My Profile</h1>
            <p className="text-slate-500 mt-1">Manage your personal information and preferences.</p>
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

        {/* Profile Content */}
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Image Upload Section */}
          <motion.div 
            initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} transition={{delay:0.1}}
            className="md:col-span-1 flex flex-col items-center"
          >
            <div className="relative group w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden shadow-lg border-4 border-slate-100">
              <img
                className="w-full h-full object-cover"
                src={imagePreview || "/path/to/default-avatar.png"} // Provide a real default avatar path
                alt="Profile"
              />
              {isEdit && (
                <label
                  htmlFor="profileImage"
                  className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                >
                  <FiUploadCloud className="w-8 h-8 mb-1" />
                  <span className="text-xs">Change Photo</span>
                </label>
              )}
            </div>
            {isEdit && (
              <input
                type="file"
                id="profileImage"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            )}
            <div className="mt-4 text-center">
              {isEdit ? (
                <input
                  type="text"
                  name="name"
                  value={localUserData.name}
                  onChange={handleInputChange}
                  className="text-2xl font-semibold text-slate-800 text-center bg-slate-100 rounded-md px-2 py-1 w-full max-w-xs outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Your Name"
                />
              ) : (
                <h2 className="text-2xl font-semibold text-slate-800 capitalize">{localUserData.name}</h2>
              )}
              <p className="text-sm text-slate-500">{localUserData.email} (Cannot be changed)</p>
            </div>
          </motion.div>

          {/* Information Fields Section */}
          <motion.div 
            initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} transition={{delay:0.2}}
            className="md:col-span-2 space-y-6"
          >
            {/* Contact Information Card */}
            <div className="bg-slate-50/50 p-6 rounded-lg border border-slate-200">
              <h3 className="text-lg font-semibold text-slate-700 mb-4 flex items-center">
                <FiUser className="mr-2 text-sky-600"/> Contact Information
              </h3>
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <label htmlFor="phone" className={labelBaseClasses}>Phone</label>
                  <input type="tel" name="phone" id="phone" value={localUserData.phone || ""} onChange={handleInputChange} className={inputBaseClasses} disabled={!isEdit} placeholder="Your Phone Number"/>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="addressLine1" className={labelBaseClasses}>Address Line 1</label>
                  <input type="text" name="line1" id="addressLine1" value={localUserData.address?.line1 || ""} onChange={handleAddressChange} className={inputBaseClasses} disabled={!isEdit} placeholder="Street, Apt"/>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="addressLine2" className={labelBaseClasses}>Address Line 2</label>
                  <input type="text" name="line2" id="addressLine2" value={localUserData.address?.line2 || ""} onChange={handleAddressChange} className={inputBaseClasses} disabled={!isEdit} placeholder="City, State, Zip"/>
                </div>
              </div>
            </div>

            {/* Basic Information Card */}
            <div className="bg-slate-50/50 p-6 rounded-lg border border-slate-200">
              <h3 className="text-lg font-semibold text-slate-700 mb-4 flex items-center">
                <FiCalendar className="mr-2 text-sky-600"/> Basic Information
              </h3>
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <label htmlFor="gender" className={labelBaseClasses}>Gender</label>
                  <select name="gender" id="gender" value={localUserData.gender || ""} onChange={handleInputChange} className={inputBaseClasses} disabled={!isEdit}>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="dob" className={labelBaseClasses}>Date of Birth</label>
                  <input type="date" name="dob" id="dob" value={localUserData.dob || ""} onChange={handleInputChange} className={inputBaseClasses} disabled={!isEdit} />
                </div>
              </div>
            </div>

            {/* Action Buttons in Edit Mode */}
            {isEdit && (
              <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t border-slate-200 mt-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCancelEdit}
                  className="px-6 py-2.5 rounded-lg text-sm font-medium text-slate-700 bg-slate-200 hover:bg-slate-300 transition-colors"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSaveChanges}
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
                    <>
                     <FiSave className="w-4 h-4" /> Save Changes
                    </>
                  )}
                </motion.button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default MyProfile;