import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaCode, 
  FaShieldAlt, 
  FaCloud, 
  FaLightbulb, 
  FaVideo, 
  FaUsers 
} from 'react-icons/fa';

const Skills = () => {
  const skills = [
    {
      category: "Programming",
      icon: <FaCode size={32} />,
      description: "Java and C-Programming",
      color: "from-blue-500 to-cyan-500"
    },
    {
      category: "Cybersecurity",
      icon: <FaShieldAlt size={32} />,
      description: "Security research, ethical hacking, and penetration testing",
      color: "from-green-500 to-emerald-500"
    },
    {
      category: "Vibe Coding",
      icon: <FaCode size={32} />,
      description: "Developing tools, automation scripts, and full stack base tools with a creative approach",
      color: "from-purple-500 to-pink-500"
    },
    {
      category: "Creative Thinking",
      icon: <FaLightbulb size={32} />,
      description: "Problem-solving, innovation, and creative solutions",
      color: "from-yellow-500 to-orange-500"
    },
    {
      category: "Video Editing",
      icon: <FaVideo size={32} />,
      description: "Content creation, video production, and multimedia",
      color: "from-red-500 to-pink-500"
    },
    {
      category: "Leadership & Communication",
      icon: <FaUsers size={32} />,
      description: "Team leadership, project management, and effective communication",
      color: "from-indigo-500 to-purple-500"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <section id="skills" className="section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Skills & Expertise
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="card group hover:shadow-xl transition-all duration-300"
            >
              <div className="text-center">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-20 h-20 mx-auto mb-4 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300`}
                >
                  {skill.icon}
                </motion.div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-200">
                  {skill.category}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  {skill.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 shadow-lg max-w-4xl mx-auto border border-blue-200/50">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Continuous Learning
            </h3>
            <p className="text-gray-600 leading-relaxed">
              I believe in constantly expanding my skill set and staying updated with the latest technologies. 
              My approach combines technical expertise with creative problem-solving, allowing me to tackle 
              complex challenges from multiple perspectives.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills; 