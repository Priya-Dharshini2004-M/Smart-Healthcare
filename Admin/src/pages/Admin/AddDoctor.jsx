import { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";
import MoveUpOnRender from "../../components/MoveUpOnRender";
import { motion } from "framer-motion";
import { FiUpload, FiUser, FiMail, FiLock, FiBriefcase, FiDollarSign, FiBook, FiMapPin, FiFileText } from "react-icons/fi";
import { AppContext } from "../../context/AppContext";
const initialValues = {
  name: "",
  email: "",
  password: "",
  experience: "1 Year",
  fees: "",
  about: "",
  speciality: "General physician",
  degree: "",
  address1: "",
  address2: "",
};

const AddDoctor = () => {
  const [docImg, setDocImg] = useState(false);
  const [doctorData, setDoctorData] = useState(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { backendUrl, aToken } = useContext(AdminContext);
  const { currency } = useContext(AppContext);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDoctorData({
      ...doctorData,
      [name]: value,
    });
  };

  const handleOnSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      if (!docImg) {
        toast.error("Please upload a doctor image");
        setIsSubmitting(false);
        return;
      }

      const formData = new FormData();
      formData.append("image", docImg);
      formData.append("name", doctorData.name);
      formData.append("email", doctorData.email);
      formData.append("password", doctorData.password);
      formData.append("experience", doctorData.experience);
      formData.append("fees", Number(doctorData.fees));
      formData.append("about", doctorData.about);
      formData.append("speciality", doctorData.speciality);
      formData.append("degree", doctorData.degree);
      formData.append(
        "address",
        JSON.stringify({
          line1: doctorData.address1,
          line2: doctorData.address2,
        })
      );

      const { data } = await axios.post(
        backendUrl + "/api/admin/add-doctor",
        formData,
        { headers: { aToken } }
      );

      if (data.success) {
        toast.success(data.message);
        setDocImg(null);
        setDoctorData(initialValues);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error(error.response?.data?.message || "Failed to add doctor");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <MoveUpOnRender id="admin-adddoctor">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="p-6 bg-gray-50 min-h-screen"
      >
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Add New Doctor</h1>
            <p className="text-gray-600 mt-1">Fill in the details to register a new doctor</p>
          </div>

          <form onSubmit={handleOnSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            {/* Image Upload Section */}
            <div className="flex flex-col items-center mb-8">
              <label
                htmlFor="doc-img"
                className="group relative cursor-pointer"
              >
                <div className="w-32 h-32 rounded-full bg-gray-100 overflow-hidden border-4 border-white shadow-md group-hover:border-blue-200 transition-all duration-300">
                  <img
                    className="w-full h-full object-cover"
                    src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
                    alt="Doctor preview"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <FiUpload className="text-white w-6 h-6" />
                  </div>
                </div>
                <input
                  onChange={(e) => setDocImg(e.target.files[0])}
                  type="file"
                  id="doc-img"
                  className="hidden"
                  accept="image/*"
                />
              </label>
              <p className="mt-3 text-sm text-gray-500">Click to upload doctor photo</p>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiUser className="text-gray-400" />
                  </div>
                  <input
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    type="text"
                    onChange={handleInputChange}
                    value={doctorData.name}
                    name="name"
                    placeholder="Doctor name"
                    required
                  />
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiMail className="text-gray-400" />
                  </div>
                  <input
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    type="email"
                    value={doctorData.email}
                    onChange={handleInputChange}
                    name="email"
                    placeholder="Email address"
                    required
                  />
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiLock className="text-gray-400" />
                  </div>
                  <input
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    type="password"
                    placeholder="Password"
                    value={doctorData.password}
                    onChange={handleInputChange}
                    name="password"
                    required
                  />
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiBriefcase className="text-gray-400" />
                  </div>
                  <select
                    value={doctorData.experience}
                    onChange={handleInputChange}
                    name="experience"
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 appearance-none bg-white"
                  >
                    {[...Array(10)].map((_, i) => (
                      <option key={i} value={`${i+1} Year`}>{i+1} Year{i !== 0 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-400">{currency}</span>
                  </div>
                  <input
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    type="number"
                    placeholder="Consultation fees"
                    value={doctorData.fees}
                    onChange={handleInputChange}
                    name="fees"
                    required
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiBook className="text-gray-400" />
                  </div>
                  <select
                    value={doctorData.speciality}
                    onChange={handleInputChange}
                    name="speciality"
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 appearance-none bg-white"
                  >
                    <option value="General physician">General Physician</option>
                    <option value="Gynecologist">Gynecologist</option>
                    <option value="Dermatologist">Dermatologist</option>
                    <option value="Pediatricians">Pediatrician</option>
                    <option value="Neurologist">Neurologist</option>
                    <option value="Gastroenterologist">Gastroenterologist</option>
                  </select>
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiBook className="text-gray-400" />
                  </div>
                  <input
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    type="text"
                    value={doctorData.degree}
                    onChange={handleInputChange}
                    name="degree"
                    placeholder="Education/Degree"
                    required
                  />
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiMapPin className="text-gray-400" />
                  </div>
                  <input
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    type="text"
                    value={doctorData.address1}
                    onChange={handleInputChange}
                    name="address1"
                    placeholder="Address line 1"
                    required
                  />
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiMapPin className="text-gray-400" />
                  </div>
                  <input
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    type="text"
                    value={doctorData.address2}
                    onChange={handleInputChange}
                    name="address2"
                    placeholder="Address line 2 (optional)"
                  />
                </div>
              </div>
            </div>

            {/* About Section */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <FiFileText className="mr-2" />
                About Doctor
              </label>
              <textarea
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Write about the doctor's qualifications, expertise, etc."
                value={doctorData.about}
                onChange={handleInputChange}
                name="about"
                rows={4}
                required
              />
            </div>

            {/* Submit Button */}
            <div className="mt-8 flex justify-center">
              <motion.button
                type="submit"
                className={`px-8 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-300 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Adding Doctor...
                  </span>
                ) : (
                  "Add Doctor"
                )}
              </motion.button>
            </div>
          </form>
        </div>
      </motion.div>
    </MoveUpOnRender>
  );
};

export default AddDoctor;