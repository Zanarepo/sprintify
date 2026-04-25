import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, TrendingUp, Code, Sparkles, ArrowRight, Users } from 'lucide-react';

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

export default function Pricing() {
  const [openPayments, setOpenPayments] = useState({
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
      name: 'Growth PM',
      price: '₦30,000',
      originalPrice: '₦50,000',
      description: 'Master strategies to drive product growth and scalability.',
      icon: TrendingUp,
      trackKey: 'growth',
      badge: 'Popular',
      gradient: 'from-amber-600 to-orange-600',
      features: [
        'Growth metrics & analytics',
        'User acquisition strategies',
        'Product-led growth tactics',
        'A/B testing frameworks',
        'Retention optimization',
      ],
    },
    {
      name: 'Technical PM',
      price: '₦30,000',
      originalPrice: '₦50,000',
      description: 'Learn technical skills to collaborate with engineering teams.',
      icon: Code,
      trackKey: 'technical',
      badge: 'New',
      gradient: 'from-amber-700 to-amber-900',
      features: [
        'API & system design basics',
        'Technical documentation',
        'Agile & sprint planning',
        'Engineering collaboration',
        'DevOps fundamentals',
      ],
    },
  ];

  return (
    <div className="w-full bg-gradient-to-b from-amber-50 via-white to-amber-50/30">
      {/* Header Section */}
      <motion.section
        className="w-full py-16 px-4 sm:px-8 md:px-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 rounded-full mb-6"
            variants={cardVariants}
          >
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span className="text-sm font-medium text-amber-800">Flexible Payment Options</span>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6"
            variants={cardVariants}
          >
            Choose Your
            <span className="block bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent">
              Learning Path
            </span>
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-slate-600 mb-4 max-w-3xl mx-auto"
            variants={cardVariants}
          >
            Hands-on training designed for aspiring and current product managers. 
            Choose a track that aligns with your career goals.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-600"
            variants={cardVariants}
          >
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <span>Online classes twice a week</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <span>Pay 70% upfront, balance later</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <span>Certificate on completion</span>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Pricing Cards */}
      <section className="w-full py-8 px-4 sm:px-8 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {tracks.map((track, idx) => (
              <motion.div
                key={idx}
                className="group relative"
                variants={cardVariants}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {/* Card */}
                <div className="relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-amber-100">
                  {/* Badge */}
                  {track.badge && (
                    <div className={`absolute top-6 right-6 px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${track.gradient}`}>
                      {track.badge}
                    </div>
                  )}

                  <div className="p-8">
                    {/* Icon */}
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${track.gradient} mb-6`}>
                      <track.icon className="w-8 h-8 text-white" />
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">
                      {track.name}
                    </h3>
                    <p className="text-slate-600 mb-6">
                      {track.description}
                    </p>

                    {/* Pricing */}
                    <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-4xl font-bold text-slate-900">
                        {track.price}
                      </span>
                      <span className="text-lg text-slate-400 line-through">
                        {track.originalPrice}
                      </span>
                      <span className="ml-2 px-2 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full">
                        40% OFF
                      </span>
                    </div>

                    {/* Features */}
                    <div className="space-y-3 mb-8">
                      {track.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                          <span className="text-slate-600">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <button
                      onClick={() => togglePayment(track.trackKey)}
                      className={`w-full py-4 px-6 rounded-xl font-semibold text-white bg-gradient-to-r ${track.gradient} hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2`}
                    >
                      {openPayments[track.trackKey] ? (
                        <>
                          <X className="w-5 h-5" />
                          Hide Payment Details
                        </>
                      ) : (
                        <>
                          Enroll Now
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>

                    {/* Payment Details Dropdown */}
                    {openPayments[track.trackKey] && (
                      <motion.div
                        className="mt-6 p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-200"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.3 }}
                      >
                        <h4 className="text-lg font-bold text-amber-900 mb-4 flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                          Payment Details
                        </h4>
                        
                        <div className="space-y-3 mb-4">
                          <div className="flex justify-between p-3 bg-white rounded-lg">
                            <span className="text-slate-600 font-medium">Account Name:</span>
                            <span className="text-slate-900 font-semibold">Prince Ekpenyong</span>
                          </div>
                          <div className="flex justify-between p-3 bg-white rounded-lg">
                            <span className="text-slate-600 font-medium">Account Number:</span>
                            <span className="text-slate-900 font-semibold">0290089923</span>
                          </div>
                          <div className="flex justify-between p-3 bg-white rounded-lg">
                            <span className="text-slate-600 font-medium">Bank Name:</span>
                            <span className="text-slate-900 font-semibold">Wema Bank</span>
                          </div>
                        </div>

                        <div className="p-4 bg-amber-100 rounded-xl border border-amber-300">
                          <p className="text-sm text-amber-900">
                            <strong className="block mb-2">📱 Next Steps:</strong>
                            After payment, send your proof of payment, full name, and chosen track to WhatsApp: 
                            <a 
                              href="https://wa.me/+2349167690043" 
                              className="block mt-2 text-amber-700 font-semibold hover:text-amber-900 underline"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              +234-916-769-0043
                            </a>
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal 1-on-1 Section */}
      <motion.section
        className="w-full py-16 px-4 sm:px-8 md:px-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <div className="max-w-6xl mx-auto">
          <div className="relative bg-gradient-to-br from-slate-900 to-amber-900 rounded-3xl shadow-2xl overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-600/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl" />

            <div className="relative flex flex-col lg:flex-row items-center gap-8 p-8 lg:p-12">
              {/* Content */}
              <div className="flex-1 text-white">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600/20 backdrop-blur-sm rounded-full mb-4">
                  <Users className="w-4 h-4" />
                  <span className="text-sm font-medium">Premium Option</span>
                </div>

                <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                  Personal 1-on-1 Coaching
                </h3>
                <p className="text-amber-100 text-lg mb-6 leading-relaxed">
                  Accelerate your learning with personalized mentorship. Get tailored guidance, 
                  flexible scheduling, and focused attention to master product management at your own pace.
                </p>

                <ul className="space-y-3 mb-8">
                  {[
                    'Customized curriculum based on your goals',
                    'Flexible scheduling that fits your lifestyle',
                    'Direct access to experienced PM mentor',
                    'Real-world project guidance',
                    'Career strategy & portfolio review',
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-amber-400 flex-shrink-0" />
                      <span className="text-amber-50">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="https://wa.me/+2349167690043?text=I'm%20interested%20in%20Personal%201-on-1%20Learning.%20Please%20provide%20more%20details."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-amber-900 px-8 py-4 rounded-xl font-semibold hover:bg-amber-50 hover:shadow-xl transition-all duration-300"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>

              {/* Image */}
              <div className="flex-1 w-full lg:w-auto">
                <div className="relative aspect-square lg:aspect-auto lg:h-[400px] rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="/1-on-1.png"
                    alt="Personal 1-on-1 Learning"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Trust Indicators */}
      <section className="w-full py-12 px-4 sm:px-8 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Students Trained', value: '500+' },
              { label: 'Success Rate', value: '95%' },
              { label: 'Course Hours', value: '40+' },
              { label: 'Industry Experts', value: '10+' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-amber-800 mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}