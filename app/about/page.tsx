'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaCheckCircle } from 'react-icons/fa';
import { teamMembers, companyValues } from '@/lib/team';

export default function AboutPage() {
  return (
    <main className="min-h-screen max-w-7xl mx-auto px-6 py-20">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 glow-text">
          About <span className="gradient-accent">Devlink</span>
        </h1>
        <p className="text-white/70 text-lg max-w-3xl mx-auto">
          We're a team of passionate developers dedicated to building exceptional digital solutions that drive business growth and innovation.
        </p>
      </motion.div>

      {/* Company Story */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-8 md:p-12 mb-20"
      >
        <h2 className="text-4xl font-bold text-white mb-6">Our Story</h2>
        <p className="text-white/80 text-lg leading-relaxed mb-4">
          Devlink was founded with a mission to bridge the gap between innovative ideas and technical excellence. We believe that great software is built on the foundation of understanding client needs, technical expertise, and a commitment to quality.
        </p>
        <p className="text-white/80 text-lg leading-relaxed">
          Over the years, we've helped dozens of startups and enterprises transform their digital presence through custom web and mobile applications. Our team combines diverse expertise to deliver solutions that are not just functional, but truly exceptional.
        </p>
      </motion.div>

      {/* Company Values */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-20"
      >
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Our Values</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {companyValues.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="glass-card p-6 text-center"
            >
              <FaCheckCircle className="text-4xl text-emerald-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
              <p className="text-white/70">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Team Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-20"
      >
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Meet Our Team</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="glass-card p-6 text-center hover:scale-[1.05] transition-transform"
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl font-bold text-white">
                  {member.name.charAt(0)}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
              <p className="text-emerald-400 text-sm mb-3">{member.role}</p>
              <p className="text-white/70 text-sm mb-4 line-clamp-3">{member.bio}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {member.skills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs border border-blue-500/30"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex justify-center gap-3">
                {member.social?.github && (
                  <a
                    href={member.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-emerald-400 transition-colors"
                  >
                    <FaGithub size={20} />
                  </a>
                )}
                {member.social?.linkedin && (
                  <a
                    href={member.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-emerald-400 transition-colors"
                  >
                    <FaLinkedin size={20} />
                  </a>
                )}
                {member.social?.twitter && (
                  <a
                    href={member.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-emerald-400 transition-colors"
                  >
                    <FaTwitter size={20} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid md:grid-cols-4 gap-6"
      >
        <div className="glass-card p-8 text-center">
          <div className="text-5xl font-bold gradient-accent mb-2">50+</div>
          <p className="text-white/70">Projects Delivered</p>
        </div>
        <div className="glass-card p-8 text-center">
          <div className="text-5xl font-bold gradient-accent mb-2">5+</div>
          <p className="text-white/70">Years Experience</p>
        </div>
        <div className="glass-card p-8 text-center">
          <div className="text-5xl font-bold gradient-accent mb-2">4</div>
          <p className="text-white/70">Team Members</p>
        </div>
        <div className="glass-card p-8 text-center">
          <div className="text-5xl font-bold gradient-accent mb-2">100%</div>
          <p className="text-white/70">Client Satisfaction</p>
        </div>
      </motion.div>
    </main>
  );
}
