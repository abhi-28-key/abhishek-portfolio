import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub, FaMusic, FaBug } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "AbhiMusicKeys",
      icon: <FaMusic size={32} />,
             description: "A piano learning website made for beginners and people who want to learn music for God's ministry. It has both free and premium levels. You can track your learning, ask doubts, and download practice materials.",
             features: ["🎵 Piano Learning", "💎 Premium Content", "👥 User Tracking", "📥 Downloadable Resources", "📱 YouTube Integration", "💳 Payment (Stripe)", "📊 Admin Panel", "📬 Feedback & Progress Tracker"],
             tech: ["⚛️ React", "🟩 Node.js", "🍃 MongoDB", "💳 Stripe", "☁️ Firebase (for login/email)"],
      github: "https://github.com",
      live: "https://abhimusickeys.in/",
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 2,
      title: "BugRecon",
      icon: <FaBug size={32} />,
      description: "A command-line tool for automating subdomain enumeration and reconnaissance tasks, helping in bug bounty research.",
             features: ["Subdomain Enumeration", "Gau Reconnaissance", "CLI Interface"],
      tech: ["Python", "Bash", "APIs", "CLI"],
      github: "https://github.com",
      live: "https://bugrecon.vercel.app/",
      color: "from-green-500 to-blue-500"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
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
    <section id="projects" className="section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-title"
        >
          My Projects
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="card group"
            >
              {/* Project Header */}
              <div className="flex items-center space-x-4 mb-6">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300`}>
                  {project.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-primary transition-colors duration-200">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Features */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                  Key Features
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.features.map((feature, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gradient-to-r from-blue-50 to-purple-50 text-gray-700 text-sm rounded-full border border-blue-200/50"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-700 text-sm rounded-full font-medium border border-blue-300/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary flex-1 justify-center"
                >
                  <FaGithub size={16} />
                  View Code
                </motion.a>
                {project.live && (
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary flex-1 justify-center"
                  >
                    <FaExternalLinkAlt size={16} />
                    Live Demo
                  </motion.a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">
            Interested in seeing more of my work?
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <FaGithub size={16} />
            View All Projects
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects; 