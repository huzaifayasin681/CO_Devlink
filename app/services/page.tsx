'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaMobile, FaServer, FaCode } from 'react-icons/fa';
import { SiNextdotjs, SiFlutter, SiMongodb, SiExpress } from 'react-icons/si';

const services = [
  {
    id: 'web',
    title: 'Web Development',
    icon: <FaReact className="text-5xl text-emerald-400" />,
    description: 'Building modern, scalable web applications with cutting-edge technologies. We create responsive, performant websites using React, Next.js, and TypeScript. Our solutions include SEO optimization, server-side rendering, and progressive web app capabilities.',
    technologies: [<FaReact key="react" />, <SiNextdotjs key="next" />, <FaNodeJs key="node" />],
    process: ['Requirements Analysis', 'UI/UX Design', 'Agile Development', 'Quality Assurance', 'Deployment & Monitoring']
  },
  {
    id: 'app',
    title: 'App Development',
    icon: <FaMobile className="text-5xl text-emerald-400" />,
    description: 'Cross-platform mobile applications for iOS and Android. We build native-quality apps using Flutter and React Native, ensuring smooth performance and native user experiences. From concept to app store deployment, we handle the entire lifecycle.',
    technologies: [<SiFlutter key="flutter" />, <FaReact key="rn" />],
    process: ['Market Research', 'Wireframing & Prototyping', 'Native Development', 'Beta Testing', 'App Store Optimization', 'Launch & Support']
  },
  {
    id: 'mern',
    title: 'MERN Stack',
    icon: <FaServer className="text-5xl text-emerald-400" />,
    description: 'Full-stack solutions with MongoDB, Express, React, and Node.js. We architect and develop complete web applications with scalable backends, real-time features, and modern frontends. Perfect for SaaS platforms, dashboards, and complex web applications.',
    technologies: [<SiMongodb key="mongo" />, <SiExpress key="express" />, <FaReact key="react" />, <FaNodeJs key="node" />],
    process: ['System Architecture', 'Database Design', 'API Development', 'Frontend Integration', 'Security Implementation', 'Cloud Deployment']
  },
  {
    id: 'backend',
    title: 'Backend & API',
    icon: <FaCode className="text-5xl text-emerald-400" />,
    description: 'Robust RESTful APIs and backend services. We design and implement secure, scalable backend systems with comprehensive API documentation. Our services include microservices architecture, authentication systems, payment integrations, and third-party API integrations.',
    technologies: [<FaNodeJs key="node" />, <SiExpress key="express" />, <SiMongodb key="mongo" />],
    process: ['API Architecture', 'Database Schema Design', 'Authentication & Authorization', 'Implementation & Testing', 'API Documentation', 'Performance Optimization']
  }
];

export default function ServicesPage() {
  const [selected, setSelected] = useState(services[0]);

  return (
    <main className="min-h-screen max-w-7xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-6xl font-bold text-white mb-4 glow-text">
          Our Technical Services
        </h1>
        <p className="text-white/80 text-lg max-w-3xl mx-auto">
          We deliver end-to-end software solutions tailored to your business needs. From concept to deployment, our expert team ensures quality, scalability, and innovation at every step.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Left Column - Service List */}
        <div className="space-y-4">
          {services.map((service) => (
            <motion.button
              key={service.id}
              onClick={() => setSelected(service)}
              className={`w-full glass-card p-6 text-left transition-all ${
                selected.id === service.id ? 'ring-2 ring-emerald-400 glow-box' : ''
              }`}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl">{service.icon}</div>
                <h3 className="text-xl font-bold text-white">{service.title}</h3>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Right Column - Service Details */}
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:col-span-2 glass-card p-8"
        >
          <div className="mb-6">{selected.icon}</div>
          <h2 className="text-4xl font-bold text-white mb-4">{selected.title}</h2>
          <p className="text-white/80 mb-8 text-lg">{selected.description}</p>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-white mb-4">Technologies Used</h3>
            <div className="flex gap-6 text-4xl text-emerald-400">
              {selected.technologies}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-4">Our Process</h3>
            <div className="space-y-3">
              {selected.process.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                    {i + 1}
                  </div>
                  <span className="text-white/80">{step}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
