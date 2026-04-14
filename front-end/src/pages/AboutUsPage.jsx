import React from "react";
import { motion } from "framer-motion";
import siteConfig from "../config/siteConfig";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const AboutUsPage = () => {
  return (
    <motion.div
      className="max-w-7xl mx-auto px-4 py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h1 className="text-4xl font-bold text-center mb-6 text-gray-800" variants={itemVariants}>
        About Us
      </motion.h1>
      <motion.p className="text-lg text-gray-600 text-center mb-12" variants={itemVariants}>
        {siteConfig.brandName} is a personal learning platform by {siteConfig.owner.fullName}, crafted to share practical knowledge and real project experience.
      </motion.p>

      <motion.section className="mb-12" variants={itemVariants}>
        <h2 className="text-3xl font-semibold mb-4 text-gray-800">Founder Story</h2>
        <div className="rounded-2xl bg-white shadow-md p-6 border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900">{siteConfig.owner.fullName}</h3>
          <p className="text-blue-600 font-medium mt-1">{siteConfig.owner.title}</p>
          <p className="text-gray-700 leading-relaxed mt-4">{siteConfig.owner.bio}</p>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
            <p><strong>Email:</strong> {siteConfig.owner.email}</p>
            <p><strong>Phone:</strong> {siteConfig.owner.phone}</p>
            <p><strong>Location:</strong> {siteConfig.owner.location}</p>
            <p>
              <strong>LinkedIn:</strong>{" "}
              <a href={siteConfig.owner.linkedin} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
                View Profile
              </a>
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section className="mb-12" variants={itemVariants}>
        <h2 className="text-3xl font-semibold mb-8 text-center text-gray-800">What {siteConfig.brandName} Focuses On</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div className="bg-white rounded-2xl shadow-md p-6" variants={itemVariants}>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Backend Engineering</h3>
            <p className="text-gray-600">
              API design, database integration, authentication, and scalable server-side development.
            </p>
          </motion.div>
          <motion.div className="bg-white rounded-2xl shadow-md p-6" variants={itemVariants}>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Practical Learning</h3>
            <p className="text-gray-600">
              Courses and projects aimed at building useful real-world development skills.
            </p>
          </motion.div>
          <motion.div className="bg-white rounded-2xl shadow-md p-6" variants={itemVariants}>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Career Growth</h3>
            <p className="text-gray-600">
              A portfolio-style platform that reflects your technical identity and professional journey.
            </p>
          </motion.div>
        </div>
      </motion.section>

      <motion.section className="mb-12" variants={itemVariants}>
        <h2 className="text-3xl font-semibold mb-4 text-gray-800">Core Values</h2>
        <ul className="list-disc list-inside text-gray-700 leading-relaxed space-y-2">
          <li>Clarity in backend architecture and API design.</li>
          <li>Useful learning through projects, not only theory.</li>
          <li>Consistency, clean code, and long-term maintainability.</li>
          <li>Sharing technical growth with a personal brand.</li>
        </ul>
      </motion.section>

      <motion.footer className="text-center border-t border-gray-200 pt-8 mt-12" variants={itemVariants}>
        <p className="text-gray-600">© {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.</p>
      </motion.footer>
    </motion.div>
  );
};

export default AboutUsPage;
