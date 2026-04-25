import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 30 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { 
      duration: 0.5, 
      delay: i * 0.15,
      type: "spring",
      stiffness: 100
    },
  }),
};

const floatingAnimation = {
  y: [0, -10, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

export default function UniqueValueProposition() {
  return (
    <motion.section
      className="relative w-full py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={sectionVariants}
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.div
            className="inline-block mb-4"
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.6, type: "spring" }}
            viewport={{ once: true }}
          >
            <span className="px-4 py-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white text-sm font-semibold rounded-full shadow-lg">
              ✨ Our Unique Approach
            </span>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-800 via-orange-700 to-amber-900 mb-6 leading-tight"
            variants={cardVariants}
          >
            Why TheSprintSchool
            <br />
            <span className="text-amber-600">Stands Out</span>
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-gray-700 mb-6 max-w-3xl mx-auto leading-relaxed"
            variants={cardVariants}
          >
            At TheSprintSchool, we don't just teach—we <span className="font-bold text-amber-800">immerse you</span> in a real-world learning experience.
            Our approach is built on practical execution, where learners master skills by doing.
            We've carefully curated and built hands-on{' '}
            <Link 
              to="/sprintify" 
              className="relative inline-block text-amber-800 font-bold hover:text-orange-600 transition-all duration-300 group"
            >
              <span className="relative z-10">Tools</span>
              <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500 transform scale-x-100 group-hover:scale-x-110 transition-transform duration-300 rounded-full"></span>
              <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full blur-sm"></span>
            </Link>{' '}
            that simulate real product challenges, enabling you to learn by practicing on the go—anytime, anywhere.
          </motion.p>

          <motion.p
            className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed"
            variants={cardVariants}
          >
            From mastering top industry platforms to developing the confidence to lead in global teams,
            we give you a <span className="font-bold text-orange-700">competitive edge</span> that goes far beyond the classroom.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {[
            {
              title: 'Hands-On Learning',
              description:
                'Experience project-based training that mirrors real product management workflows, giving you immediate practical value.',
              icon: (
                <svg className="w-14 h-14" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="12" cy="12" r="2" fill="currentColor"/>
                </svg>
              ),
              gradient: 'from-amber-500 to-orange-600',
              bgGradient: 'from-amber-50 to-orange-50',
            },
            {
              title: 'Industry-Standard Tools',
              description:
                'Train with platforms and software used by top product teams worldwide—so you\'re ready to hit the ground running.',
              icon: (
                <svg className="w-14 h-14" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <path d="M9 9h6M9 12h6M9 15h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              ),
              gradient: 'from-orange-500 to-red-600',
              bgGradient: 'from-orange-50 to-red-50',
            },
            {
              title: 'Global Expertise',
              description:
                'Build confidence and skills that meet international product management standards—ready for any market, any team.',
              icon: (
                <svg className="w-14 h-14" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="currentColor" strokeWidth="2"/>
                </svg>
              ),
              gradient: 'from-yellow-500 to-amber-600',
              bgGradient: 'from-yellow-50 to-amber-50',
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              className="group relative"
              variants={cardVariants}
              custom={idx}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              {/* Card glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-3xl`}></div>
              
              {/* Main card */}
              <div className={`relative bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden h-full`}>
                {/* Card background pattern */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient} opacity-50`}></div>
                
                {/* Content */}
                <div className="relative z-10 flex flex-col items-center text-center h-full">
                  {/* Icon container */}
                  <motion.div 
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl transition-shadow duration-300`}
                    animate={floatingAnimation}
                  >
                    <div className="text-white">
                      {item.icon}
                    </div>
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-amber-800 transition-colors duration-300">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed flex-grow">
                    {item.description}
                  </p>

                  {/* Decorative line */}
                  <div className={`mt-6 w-16 h-1 bg-gradient-to-r ${item.gradient} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-gray-700 mb-6">
            Ready to experience the difference?
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to=""
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              Explore Our Programs
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}