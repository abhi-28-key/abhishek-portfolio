import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaShieldAlt, FaMusic, FaYoutube } from 'react-icons/fa';

const About = () => {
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

  const features = [
    {
      icon: <FaCode size={24} />,
      title: "Self-Taught Developer",
      description: "Passionate about building tools from scratch, especially in cybersecurity, automation, and developer productivity."
    },
    {
      icon: <FaShieldAlt size={24} />,
      title: "Cybersecurity Enthusiast",
      description: "Deep interest in security research, bug bounty hunting, and creating tools for ethical hacking."
    },
    {
      icon: <FaMusic size={24} />,
      title: "Musical Artist",
      description: "Plays multiple musical instruments and creates content for spiritual and classical music."
    },
    {
      icon: <FaYoutube size={24} />,
      title: "Content Creator",
      description: "YouTube creator sharing knowledge about music, technology, and creative pursuits."
    }
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-title"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-700 leading-relaxed"
            >
              I'm a self-taught and passionate tech enthusiast who believes in the power of combining technical knowledge with creativity and leadership. My journey in technology has been driven by curiosity and a desire to build meaningful solutions.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-700 leading-relaxed"
            >
              I enjoy building tools from scratch, particularly in areas of cybersecurity, automation, and developer productivity. When I'm not coding, you'll find me playing musical instruments, creating YouTube content, or leading small teams on various projects.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-700 leading-relaxed"
            >
              I believe in balancing technical expertise with creative thinking and effective communication. This unique combination allows me to approach problems from multiple angles and create solutions that are both innovative and practical.
            </motion.p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card bg-white border-l-4 border-primary"
                style={{ borderLeftColor: 'var(--primary-color)' }}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-lg flex items-center justify-center text-white">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About; 