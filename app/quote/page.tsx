'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle, FaArrowRight, FaArrowLeft, FaGlobe, FaMobile, FaBolt, FaTools, FaShoppingCart, FaFileAlt, FaPalette, FaBriefcase, FaLightbulb } from 'react-icons/fa';
import { useRouter } from 'next/navigation';

const services = [
  { id: 'web', label: 'Web Development', Icon: FaGlobe },
  { id: 'mobile', label: 'Mobile App', Icon: FaMobile },
  { id: 'fullstack', label: 'Full Stack Solution', Icon: FaBolt },
  { id: 'api', label: 'Backend & API', Icon: FaTools },
  { id: 'ecommerce', label: 'E-commerce', Icon: FaShoppingCart },
  { id: 'cms', label: 'CMS Development', Icon: FaFileAlt },
  { id: 'ui-ux', label: 'UI/UX Design', Icon: FaPalette },
  { id: 'consulting', label: 'Consulting', Icon: FaBriefcase },
  { id: 'other', label: 'Other', Icon: FaLightbulb },
];

const budgets = [
  { id: 'small', label: '$1,000 - $5,000', value: '$1k-$5k' },
  { id: 'medium', label: '$5,000 - $15,000', value: '$5k-$15k' },
  { id: 'large', label: '$15,000 - $50,000', value: '$15k-$50k' },
  { id: 'enterprise', label: '$50,000+', value: '$50k+' },
  { id: 'custom', label: 'Custom Range', value: 'custom' },
];

const timelines = [
  { id: 'urgent', label: '1-2 weeks', value: '1-2 weeks' },
  { id: 'normal', label: '1-2 months', value: '1-2 months' },
  { id: 'flexible', label: '3+ months', value: '3+ months' },
  { id: 'ongoing', label: 'Ongoing project', value: 'Ongoing' },
];

const features = [
  'User Authentication',
  'Payment Integration',
  'Admin Dashboard',
  'Real-time Features',
  'API Integration',
  'Database Design',
  'Cloud Deployment',
  'Mobile Responsive',
  'Push Notifications',
  'Email Integration',
  'Social Media Login',
  'Analytics & Reporting',
  'Search Functionality',
  'Multi-language Support',
  'File Upload/Storage',
  'Chat/Messaging',
  'Video Streaming',
  'Booking System',
  'CRM Integration',
  'Third-party APIs',
];

export default function QuotePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceType: [] as string[],
    projectDescription: '',
    budget: '',
    customBudget: '',
    timeline: '',
    features: [] as string[],
    additionalInfo: '',
  });

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleFeature = (feature: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature],
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        alert('Failed to submit request. Please try again.');
      }
    } catch (error) {
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleService = (serviceId: string) => {
    setFormData(prev => ({
      ...prev,
      serviceType: prev.serviceType.includes(serviceId)
        ? prev.serviceType.filter(s => s !== serviceId)
        : [...prev.serviceType, serviceId],
    }));
  };

  const canProceed = () => {
    if (step === 1) return formData.name && formData.email && formData.serviceType.length > 0;
    if (step === 2) {
      const budgetValid = formData.budget !== 'custom' 
        ? formData.budget 
        : formData.customBudget;
      return formData.projectDescription && budgetValid && formData.timeline;
    }
    return true;
  };

  if (submitted) {
    return (
      <main className="min-h-screen flex items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-12 max-w-2xl text-center"
        >
          <FaCheckCircle className="text-6xl text-emerald-400 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-white mb-4">Request Submitted!</h1>
          <p className="text-white/80 text-lg mb-8">
            Thank you for your interest! We'll review your project details and get back to you within 24 hours.
          </p>
          <button
            onClick={() => router.push('/')}
            className="bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Back to Home
          </button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center"
      >
        <h1 className="text-5xl font-bold text-white mb-4 glow-text">
          Get a <span className="gradient-accent">Free Quote</span>
        </h1>
        <p className="text-white/70 text-lg">Tell us about your project in 3 simple steps</p>
      </motion.div>

      {/* Progress Bar */}
      <div className="flex items-center justify-center gap-4 mb-12">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                s <= step
                  ? 'bg-gradient-to-r from-emerald-500 to-blue-500 text-white'
                  : 'bg-slate-700 text-white/50'
              }`}
            >
              {s}
            </div>
            {s < 3 && (
              <div
                className={`w-16 h-1 transition-all ${
                  s < step ? 'bg-gradient-to-r from-emerald-500 to-blue-500' : 'bg-slate-700'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Basic Info */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass-card p-8"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Basic Information</h2>

            <div className="space-y-4 mb-6">
              <input
                type="text"
                placeholder="Your Name *"
                value={formData.name}
                onChange={(e) => updateField('name', e.target.value)}
                className="w-full bg-slate-800 text-white px-4 py-3 rounded-lg border border-emerald-500/30 focus:border-emerald-500 focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email Address *"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="w-full bg-slate-800 text-white px-4 py-3 rounded-lg border border-emerald-500/30 focus:border-emerald-500 focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone Number (Optional)"
                value={formData.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                className="w-full bg-slate-800 text-white px-4 py-3 rounded-lg border border-emerald-500/30 focus:border-emerald-500 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Company Name (Optional)"
                value={formData.company}
                onChange={(e) => updateField('company', e.target.value)}
                className="w-full bg-slate-800 text-white px-4 py-3 rounded-lg border border-emerald-500/30 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <h3 className="text-xl font-bold text-white mb-4">What services do you need? * (Select all that apply)</h3>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {services.map((service) => {
                const IconComponent = service.Icon;
                return (
                  <button
                    key={service.id}
                    onClick={() => toggleService(service.id)}
                    className={`p-6 rounded-lg border-2 transition-all text-left ${
                      formData.serviceType.includes(service.id)
                        ? 'bg-emerald-500/20 border-emerald-500'
                        : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                    }`}
                  >
                    <IconComponent className="text-3xl mb-2 text-emerald-400" />
                    <div className="text-white font-semibold text-sm">{service.label}</div>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!canProceed()}
              className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              Next Step <FaArrowRight />
            </button>
          </motion.div>
        )}

        {/* Step 2: Project Details */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass-card p-8"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Project Details</h2>

            <div className="space-y-4 mb-6">
              <textarea
                placeholder="Describe your project *"
                value={formData.projectDescription}
                onChange={(e) => updateField('projectDescription', e.target.value)}
                rows={5}
                className="w-full bg-slate-800 text-white px-4 py-3 rounded-lg border border-emerald-500/30 focus:border-emerald-500 focus:outline-none resize-none"
              />
            </div>

            <h3 className="text-xl font-bold text-white mb-4">Budget Range *</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              {budgets.map((budget) => (
                <button
                  key={budget.id}
                  onClick={() => updateField('budget', budget.value)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.budget === budget.value
                      ? 'bg-emerald-500/20 border-emerald-500'
                      : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <div className="text-white font-semibold">{budget.label}</div>
                </button>
              ))}
            </div>
            {formData.budget === 'custom' && (
              <input
                type="text"
                placeholder="Enter your budget range (e.g., $20,000 - $30,000)"
                value={formData.customBudget}
                onChange={(e) => updateField('customBudget', e.target.value)}
                className="w-full bg-slate-800 text-white px-4 py-3 rounded-lg border border-emerald-500/30 focus:border-emerald-500 focus:outline-none mb-6"
              />
            )}

            <h3 className="text-xl font-bold text-white mb-4">Timeline *</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              {timelines.map((timeline) => (
                <button
                  key={timeline.id}
                  onClick={() => updateField('timeline', timeline.value)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.timeline === timeline.value
                      ? 'bg-emerald-500/20 border-emerald-500'
                      : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <div className="text-white font-semibold">{timeline.label}</div>
                </button>
              ))}
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <FaArrowLeft /> Back
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!canProceed()}
                className="flex-1 bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Next Step <FaArrowRight />
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Additional Info */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass-card p-8"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Additional Details</h2>

            <h3 className="text-xl font-bold text-white mb-4">Required Features (Optional - Select all that apply)</h3>
            <div className="grid md:grid-cols-3 gap-3 mb-6 max-h-96 overflow-y-auto">
              {features.map((feature) => (
                <button
                  key={feature}
                  onClick={() => toggleFeature(feature)}
                  className={`p-3 rounded-lg border-2 transition-all text-left ${
                    formData.features.includes(feature)
                      ? 'bg-emerald-500/20 border-emerald-500'
                      : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <div className="text-white text-sm">{feature}</div>
                </button>
              ))}
            </div>

            <h3 className="text-xl font-bold text-white mb-4">Anything else? (Optional)</h3>
            <textarea
              placeholder="Any additional information, requirements, or questions..."
              value={formData.additionalInfo}
              onChange={(e) => updateField('additionalInfo', e.target.value)}
              rows={4}
              className="w-full bg-slate-800 text-white px-4 py-3 rounded-lg border border-emerald-500/30 focus:border-emerald-500 focus:outline-none resize-none mb-6"
            />

            <div className="flex gap-4">
              <button
                onClick={() => setStep(2)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <FaArrowLeft /> Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? 'Submitting...' : 'Submit Request'} <FaCheckCircle />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
