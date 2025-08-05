import React from 'react';
import { motion } from 'framer-motion';
import { FaMusic, FaVideo, FaUtensils, FaUsers } from 'react-icons/fa';

const Hobbies = () => {
  const hobbies = [
    {
      title: "Playing Keyboard",
      icon: <FaMusic size={32} />,
      description: "Creating music and exploring different genres, especially spiritual and classical compositions.",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Editing Videos",
      icon: <FaVideo size={32} />,
      description: "Creating engaging content for YouTube and social media platforms.",
      color: "from-red-500 to-orange-500"
    },
    {
      title: "Cooking",
      icon: <FaUtensils size={32} />,
      description: "Experimenting with different cuisines and creating delicious meals from scratch.",
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Leading Small Teams",
      icon: <FaUsers size={32} />,
      description: "Managing projects and guiding teams to achieve common goals effectively.",
      color: "from-blue-500 to-cyan-500"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="hobbies" className="section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Hobbies & Interests
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
        >
          {hobbies.map((hobby, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="card group hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start space-x-6">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${hobby.color} flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 flex-shrink-0`}
                >
                  {hobby.icon}
                </motion.div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-200">
                    {hobby.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {hobby.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Personal Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 max-w-4xl mx-auto border border-blue-200/50 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Beyond the Code
            </h3>
            <p className="text-gray-600 leading-relaxed">
              These hobbies help me maintain a balanced perspective and bring creativity to my technical work. 
              Whether it's creating music, editing videos, cooking, or leading teams, each activity contributes 
              to my growth as both a professional and an individual.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hobbies; 