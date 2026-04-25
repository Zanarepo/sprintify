import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Enrol Component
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

function Enrol() {
  const [openPayments, setOpenPayments] = useState({
    fundamental: false,
    growth: false,
    technical: false,
  });

  const togglePayment = (track) => {
    setOpenPayments((prev) => ({
      ...prev,
      [track]: !prev[track],
    }));
  };

  const tracks = [

    {
      name: "Growth PM",
      price: "₦30,000",
      description: "Master strategies to drive product growth and scalability.",
      icon: "📈",
      gradient: "from-green-500 to-emerald-600",
      trackKey: "growth",
    },
    {
      name: "Technical PM",
      price: "₦30,000",
      description: "Learn technical skills to collaborate with engineering teams.",
      icon: "⚙️",
      gradient: "from-purple-500 to-indigo-600",
      trackKey: "technical",
    },
  ];

  return (
    <motion.section
      className="w-full py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-300/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            className="inline-block mb-4"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            <span className="px-4 py-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white text-sm font-semibold rounded-full shadow-lg">
              💰 Investment in Your Future
            </span>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-800 via-orange-700 to-amber-900 mb-6"
            variants={cardVariants}
          >
            Pricing & Enrollment
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-gray-700 mb-4 max-w-3xl mx-auto leading-relaxed"
            variants={cardVariants}
          >
            Choose a learning track that fits your goals. Each track offers hands-on training with flexible payment options to get you started.
          </motion.p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {tracks.map((track, idx) => (
            <motion.div
              key={idx}
              className="group relative"
              variants={cardVariants}
              custom={idx}
              whileHover={{ y: -8 }}
            >
              {/* Card glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${track.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-3xl`}></div>

              {/* Main card */}
              <div className="relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden">
                {/* Header section with gradient */}
                <div className={`p-8 bg-gradient-to-br ${track.gradient} text-white`}>
                  <div className="text-5xl mb-4">{track.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{track.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold">{track.price}</span>
                    <span className="text-sm opacity-90">one-time</span>
                  </div>
                </div>

                {/* Content section */}
                <div className="p-8">
                  <p className="text-gray-600 mb-6 leading-relaxed">{track.description}</p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <p className="text-sm text-gray-600">
                        <strong>Schedule:</strong> Online classes twice a week
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <p className="text-sm text-gray-600">
                        <strong>Flexible Payment:</strong> Pay 40% upfront, balance later
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <p className="text-sm text-gray-600">
                        <strong>Certification:</strong> Course completion certificate
                      </p>
                    </div>
                  </div>

                  <motion.button
                    className={`w-full bg-gradient-to-r ${track.gradient} text-white px-6 py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300`}
                    onClick={() => togglePayment(track.trackKey)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {openPayments[track.trackKey] ? "Hide Details" : "Book Your Spot →"}
                  </motion.button>

                  <AnimatePresence>
                    {openPayments[track.trackKey] && (
                      <motion.div
                        className="mt-6 p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border-2 border-amber-200"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <h4 className="text-lg font-bold text-amber-800 mb-4 flex items-center gap-2">
                          💳 Payment Details
                        </h4>
                        <div className="space-y-2 text-sm">
                          <p className="text-gray-700">
                            <strong>Account Name:</strong> Prince Ekpenyong
                          </p>
                          <p className="text-gray-700">
                            <strong>Account Number:</strong> 0290089923
                          </p>
                          <p className="text-gray-700 mb-3">
                            <strong>Bank Name:</strong> Wema Bank
                          </p>
                          <div className="pt-3 border-t border-amber-200">
                            <p className="text-gray-700 leading-relaxed">
                              <strong>Next Steps:</strong> After payment, send your proof, full name, and chosen track to WhatsApp: <a href="https://wa.me/+2349167690043" className="text-amber-700 font-semibold underline">+234-9167690043</a>
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 1-on-1 Section */}
        <motion.div
          className="max-w-5xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <div className="relative bg-gradient-to-br from-purple-600 to-indigo-700 rounded-3xl shadow-2xl overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
              <div className="absolute bottom-10 left-10 w-60 h-60 bg-white rounded-full blur-3xl"></div>
            </div>

            <div className="relative flex flex-col md:flex-row items-center gap-8 p-8 md:p-12">
              {/* Text content */}
              <div className="flex-1 text-white">
                <div className="inline-block mb-4">
                  <span className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold rounded-full">
                    ⭐ Premium Option
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-extrabold mb-4">
                  Personal 1-on-1 Learning
                </h3>
                <p className="text-lg text-purple-100 mb-6 leading-relaxed">
                  Elevate your skills with tailored coaching. Get personalized guidance to master product management at your own pace.
                </p>
                <motion.a
                  href="https://wa.me/+2349167690043?text=I'm%20interested%20in%20Personal%201-on-1%20Learning.%20Please%20provide%20more%20details."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-purple-700 px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contact Us
                  <span>→</span>
                </motion.a>
              </div>

              {/* Image */}
              <div className="flex-1 w-full md:w-auto">
                <div className="relative w-full h-64 md:h-80">
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-2xl"></div>
                  <img
                    src="/1-on-1.png"
                    alt="Personal 1-on-1 Learning"
                    className="relative w-full h-full object-cover rounded-2xl shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

// SprintCohortPromo Component
export default function SprintCohortPromo() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [showEnrol, setShowEnrol] = useState(false);

  const tracks = [
    {
      title: "Growth Sprint Track",
      content: "Drive growth with innovative strategies and real-world insights.",
      icon: "📈",
    },
    {
      title: "Technical Sprint Track",
      content: "Build expertise to manage technical products like a pro.",
      icon: "⚙️",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTrack((prev) => (prev + 1) % tracks.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [tracks.length]);

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 mt-12 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        className="relative w-full max-w-7xl bg-white rounded-3xl shadow-2xl overflow-hidden"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 md:p-12">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <motion.div
                className="inline-block mb-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, type: "spring" }}
              >
                <span className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold rounded-full shadow-lg">
                  🚀 Limited Spots Available
                </span>
              </motion.div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-indigo-700 mb-4 leading-tight">
                Kickstart Your Product Management Career!
              </h1>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our <span className="font-bold text-amber-600">Sprint Cohort</span> begins{' '}
                <span className="font-bold text-amber-600">April 21st, 2026</span>! Join this 6-week hands-on program.
              </p>
            </div>

            {/* Countdown Banner */}
            <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-4 shadow-lg">
              <motion.div
                className="flex items-center gap-3 text-white font-bold text-lg"
                animate={{ x: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="text-2xl">⏰</span>
                <span>Starts April 21st, 2026 • 6-Week Program</span>
              </motion.div>
            </div>

            {/* Track Switcher */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200">
              <h2 className="text-2xl font-bold text-green-700 mb-4 flex items-center gap-2">
                🎯 Choose Your Track
              </h2>
              <div className="relative h-24">
                <AnimatePresence mode="wait">
                  {tracks.map((track, index) => (
                    currentTrack === index && (
                      <motion.div
                        key={index}
                        className="absolute top-0 left-0 right-0"
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className="flex items-start gap-3">
                          <span className="text-3xl">{track.icon}</span>
                          <div>
                            <h3 className="text-xl font-bold text-green-700">{track.title}</h3>
                            <p className="text-gray-600 mt-1">{track.content}</p>
                          </div>
                        </div>
                      </motion.div>
                    )
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Why Join */}
            <div>
              <h2 className="text-2xl font-bold text-blue-700 mb-4 flex items-center gap-2">
                ✨ Why Join?
              </h2>
              <ul className="space-y-3">
                {[
                  "Gain in-demand skills using tools like Mixpanel, Maze, Agile Tools",
                  "Build a portfolio to showcase your expertise",
                  "Network with driven PMs in a collaborative cohort"
                ].map((item, idx) => (
                  <motion.li
                    key={idx}
                    className="flex items-start gap-3 text-gray-700"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <span className="text-green-500 text-xl flex-shrink-0">✓</span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="text-center pt-6">
              <p className="text-lg font-bold text-gray-800 mb-4">
                🔥 Spots are limited! Act Now!
              </p>
              <motion.button
                onClick={() => setShowEnrol(true)}
                className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Enrol Now →
              </motion.button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex items-center justify-center">
            <motion.div
              className="relative w-full max-w-xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="absolute -inset-4 bg-gradient-to-br from-blue-400/30 to-purple-400/30 rounded-3xl blur-2xl"></div>
              <div className="relative bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="CohortImage.png"
                  alt="Product Management Visual"
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-4 -left-4 bg-white px-6 py-3 rounded-xl shadow-xl border-2 border-blue-200"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="font-bold text-sm text-gray-800">Registration Open</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Show Enrol Section */}
      {showEnrol && <Enrol />}
    </div>
  );
}