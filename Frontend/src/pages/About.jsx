import { assets } from "../assets/assets"; // Ensure this path is correct
// import MoveUpOnRender from "../components/MoveUpOnRender"; // We'll use framer-motion directly for this example
import { motion } from "framer-motion";
import { FiTarget, FiEye, FiShield, FiUsers, FiThumbsUp, FiClock, FiHeart } from "react-icons/fi"; // Example icons

const About = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const whyChooseUsItems = [
    {
      icon: FiClock,
      title: "Efficiency",
      description: "Streamlined appointment scheduling that fits seamlessly into your busy lifestyle, saving you time and effort.",
    },
    {
      icon: FiShield,
      title: "Convenience & Trust",
      description: "Easy access to a verified network of trusted healthcare professionals and specialists in your area.",
    },
    {
      icon: FiHeart,
      title: "Personalized Care",
      description: "Tailored health recommendations, timely reminders, and secure access to your health records to empower your wellness journey.",
    },
  ];

  // Optional: Team Members Data (Placeholder)
  const teamMembers = [
    { name: "Dr. Jane Doe", role: "Founder & CEO", image: assets.team_member_1 || "https://via.placeholder.com/150?text=Team+1", bio: "Passionate about revolutionizing healthcare access." },
    { name: "John Smith", role: "Lead Developer", image: assets.team_member_2 || "https://via.placeholder.com/150?text=Team+2", bio: "Building intuitive and secure health tech solutions." },
    { name: "Alice Brown", role: "Head of Patient Experience", image: assets.team_member_3 || "https://via.placeholder.com/150?text=Team+3", bio: "Ensuring every user interaction is supportive and positive." },
  ];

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
            About Healthora
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg sm:text-xl md:text-2xl opacity-90"
          >
            Connecting you to better health, effortlessly.
          </motion.p>
        </div>
      </motion.section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-16 md:space-y-24">
        {/* --------- Our Story Section ---------*/}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col md:flex-row items-center gap-10 md:gap-16"
        >
          <motion.div variants={itemVariants} className="md:w-1/2 order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-800 mb-6">
              Our Story: The Genesis of Healthora
            </h2>
            <div className="space-y-5 text-slate-600 leading-relaxed text-base sm:text-lg">
              <p>
                Welcome to Healthora, your trusted partner in managing your
                healthcare needs conveniently and efficiently. At Healthora, we
                understand the challenges individuals face when it comes to
                scheduling doctor appointments and managing their health records.
                Our platform was born from a desire to simplify these processes.
              </p>
              <p>
                We envisioned a world where accessing quality healthcare is straightforward and stress-free. Healthora is our commitment to that vision, leveraging technology to empower patients and support healthcare providers.
              </p>
            </div>
          </motion.div>
          <motion.div variants={itemVariants} className="md:w-1/2 order-1 md:order-2 flex justify-center md:justify-end">
            <img
              className="w-full max-w-md rounded-xl shadow-2xl object-cover aspect-square md:aspect-auto"
              src={assets.about_image || "https://via.placeholder.com/400x400?text=Our+Story"}
              alt="Team discussing Healthora's mission"
            />
          </motion.div>
        </motion.section>

        {/* --------- Vision & Mission Section ---------*/}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-2 gap-10 md:gap-16 items-start"
        >
          <motion.div variants={itemVariants} className="bg-white p-8 rounded-xl shadow-lg">
            <div className="flex items-center text-sky-600 mb-4">
              <FiEye className="h-8 w-8 mr-3" />
              <h3 className="text-2xl font-semibold text-slate-800">Our Vision</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Our vision at Healthora is to create a globally accessible and seamlessly integrated healthcare
              ecosystem. We aim to bridge the gap between patients and healthcare providers, making it easier for everyone to
              access the care they need, foster proactive health management, and achieve better health outcomes.
            </p>
          </motion.div>
          <motion.div variants={itemVariants} className="bg-white p-8 rounded-xl shadow-lg">
            <div className="flex items-center text-sky-600 mb-4">
              <FiTarget className="h-8 w-8 mr-3" />
              <h3 className="text-2xl font-semibold text-slate-800">Our Mission</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Our mission is to empower individuals with intuitive and reliable technology that simplifies healthcare access, enhances patient-doctor communication, and promotes informed health decisions. We are committed to continuous innovation and upholding the highest standards of privacy and security.
            </p>
          </motion.div>
        </motion.section>

        {/* --------- Why Choose Us Section ---------*/}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-800 text-center mb-12 md:mb-16">
            Why <span className="text-sky-600">Choose Healthora?</span>
          </h2>
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUsItems.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col items-center text-center"
              >
                <div className="p-4 bg-sky-100 rounded-full mb-6 inline-block">
                  <item.icon className="h-10 w-10 text-sky-600" />
                </div>
                <h4 className="text-xl font-semibold text-slate-800 mb-3">{item.title}</h4>
                <p className="text-slate-600 leading-relaxed text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* --------- Meet Our Team Section (Optional) ---------*/}
        {/* 
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-800 text-center mb-12 md:mb-16">
            Meet Our <span className="text-sky-600">Core Team</span>
          </h2>
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
              >
                <img 
                  src={member.image} 
                  alt={`Photo of ${member.name}`} 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-slate-100"
                />
                <h4 className="text-lg font-semibold text-slate-800">{member.name}</h4>
                <p className="text-sm text-sky-600 mb-2">{member.role}</p>
                <p className="text-xs text-slate-500 leading-snug">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
        */}

        {/* --------- Commitment to Excellence Section ---------*/}
         <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center bg-white p-10 md:p-16 rounded-xl shadow-lg"
        >
            <FiThumbsUp className="h-16 w-16 text-sky-500 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-800 mb-6">
              Our Commitment to Excellence
            </h2>
            <p className="text-slate-600 leading-relaxed max-w-3xl mx-auto text-base sm:text-lg">
              Healthora is committed to excellence in healthcare technology. We
              continuously strive to enhance our platform, integrating the
              latest advancements to improve user experience and deliver
              superior service. Whether you're booking your first appointment or
              managing ongoing care, Healthora is here to support you every
              step of the way. Your trust is our motivation.
            </p>
        </motion.section>

      </div>
    </div>
  );
};

export default About;