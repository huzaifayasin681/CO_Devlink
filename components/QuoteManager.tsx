'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { FaEnvelope, FaPhone, FaBuilding, FaClock, FaDollarSign, FaCheckCircle, FaEye, FaTimes, FaTrash } from 'react-icons/fa';

interface QuoteRequest {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  serviceType: string;
  projectDescription: string;
  budget: string;
  timeline: string;
  features: string[];
  additionalInfo?: string;
  status: 'pending' | 'reviewed' | 'contacted' | 'closed';
  createdAt: number;
}

const statusColors = {
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  reviewed: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  contacted: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  closed: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

const serviceLabels: Record<string, string> = {
  web: 'Web Dev',
  mobile: 'Mobile App',
  fullstack: 'Full Stack',
  api: 'Backend/API',
  ecommerce: 'E-commerce',
  cms: 'CMS',
  'ui-ux': 'UI/UX',
  consulting: 'Consulting',
  other: 'Other',
};

export default function QuoteManager() {
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedQuote, setSelectedQuote] = useState<QuoteRequest | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fetchQuotes = () => {
    fetch('/api/quotes')
      .then(res => res.json())
      .then(data => {
        setQuotes(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  useEffect(() => {
    if (selectedQuote) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedQuote]);

  const updateStatus = async (id: string, status: QuoteRequest['status']) => {
    try {
      await fetch('/api/quotes', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      fetchQuotes();
    } catch (error) {
      alert('Failed to update status');
    }
  };

  const deleteQuote = async (id: string) => {
    if (!confirm('Delete this quote request?')) return;
    try {
      await fetch('/api/quotes', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      fetchQuotes();
      setSelectedQuote(null);
    } catch (error) {
      alert('Failed to delete quote');
    }
  };

  if (loading) return <div className="text-white">Loading...</div>;

  const modalContent = selectedQuote && mounted ? createPortal(
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 overflow-y-auto"
      onClick={() => setSelectedQuote(null)}
    >
      <div
        className="glass-card p-4 md:p-6 max-w-2xl w-full my-4 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl md:text-2xl font-bold text-white">{selectedQuote.name}</h2>
          <button
            onClick={() => setSelectedQuote(null)}
            className="text-white hover:text-emerald-400 transition-colors p-1 bg-white/10 rounded hover:bg-white/20"
          >
            <FaTimes size={20} />
          </button>
        </div>

        <div className="space-y-3 mb-4 max-h-[50vh] overflow-y-auto pr-2">
          <div>
            <label className="text-white/60 text-xs font-semibold">Email</label>
            <div className="text-white text-sm">{selectedQuote.email}</div>
          </div>
          {selectedQuote.phone && (
            <div>
              <label className="text-white/60 text-xs font-semibold">Phone</label>
              <div className="text-white text-sm">{selectedQuote.phone}</div>
            </div>
          )}
          {selectedQuote.company && (
            <div>
              <label className="text-white/60 text-xs font-semibold">Company</label>
              <div className="text-white text-sm">{selectedQuote.company}</div>
            </div>
          )}
          <div>
            <label className="text-white/60 text-xs font-semibold">Service Type(s)</label>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {(Array.isArray(selectedQuote.serviceType) ? selectedQuote.serviceType : [selectedQuote.serviceType]).map((service) => (
                <span
                  key={service}
                  className="px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded text-xs border border-blue-500/30 capitalize"
                >
                  {serviceLabels[service] || service}
                </span>
              ))}
            </div>
          </div>
          <div>
            <label className="text-white/60 text-xs font-semibold">Budget</label>
            <div className="text-white text-sm">
              {selectedQuote.budget === 'custom' && selectedQuote.customBudget 
                ? selectedQuote.customBudget 
                : selectedQuote.budget}
            </div>
          </div>
          <div>
            <label className="text-white/60 text-xs font-semibold">Timeline</label>
            <div className="text-white text-sm">{selectedQuote.timeline}</div>
          </div>
          <div>
            <label className="text-white/60 text-xs font-semibold">Project Description</label>
            <div className="text-white text-sm">{selectedQuote.projectDescription}</div>
          </div>
          {selectedQuote.features.length > 0 && (
            <div>
              <label className="text-white/60 text-xs font-semibold">Required Features</label>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {selectedQuote.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded text-xs border border-emerald-500/30"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          )}
          {selectedQuote.additionalInfo && (
            <div>
              <label className="text-white/60 text-xs font-semibold">Additional Information</label>
              <div className="text-white text-sm">{selectedQuote.additionalInfo}</div>
            </div>
          )}
        </div>

        <div className="border-t border-white/10 pt-4">
          <label className="text-white/60 text-xs font-semibold mb-2 block">Update Status</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {(['pending', 'reviewed', 'contacted', 'closed'] as const).map((status) => (
              <button
                key={status}
                onClick={() => {
                  updateStatus(selectedQuote.id, status);
                  setSelectedQuote({...selectedQuote, status});
                }}
                className={`px-3 py-1 rounded border text-xs transition-all capitalize ${
                  selectedQuote.status === status
                    ? statusColors[status]
                    : 'bg-slate-700 text-white/70 border-slate-600 hover:border-slate-500'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <button
            onClick={() => deleteQuote(selectedQuote.id)}
            className="w-full bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-400 px-3 py-1.5 rounded transition-all flex items-center justify-center gap-2 text-sm"
          >
            <FaTrash size={12} /> Delete Request
          </button>
        </div>
      </div>
    </div>,
    document.body
  ) : null;

  return (
    <>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {quotes.map((quote) => {
          const services = Array.isArray(quote.serviceType) ? quote.serviceType : [quote.serviceType];
          const displayBudget = quote.budget === 'custom' && quote.customBudget ? quote.customBudget : quote.budget;
          
          return (
            <div
              key={quote.id}
              className="bg-slate-800/50 dark:bg-slate-800/50 border border-emerald-500/20 rounded-lg p-4 hover:border-emerald-500/40 transition-all cursor-pointer relative"
              onClick={() => setSelectedQuote(quote)}
            >
              <div className="flex justify-between items-start gap-2 mb-3">
                <h3 className="text-base font-bold text-gray-900 dark:text-white truncate flex-1">{quote.name}</h3>
                <span className={`px-2 py-1 rounded text-xs border whitespace-nowrap ${statusColors[quote.status]}`}>
                  {quote.status}
                </span>
              </div>

              <div className="space-y-1.5 text-xs text-gray-700 dark:text-white/70 mb-3">
                <div className="flex items-center gap-2 truncate">
                  <FaEnvelope className="text-emerald-500 dark:text-emerald-400 flex-shrink-0 text-xs" />
                  <span className="truncate">{quote.email}</span>
                </div>
                {quote.phone && (
                  <div className="flex items-center gap-2">
                    <FaPhone className="text-emerald-500 dark:text-emerald-400 flex-shrink-0 text-xs" />
                    <span>{quote.phone}</span>
                  </div>
                )}
                {quote.company && (
                  <div className="flex items-center gap-2 truncate">
                    <FaBuilding className="text-emerald-500 dark:text-emerald-400 flex-shrink-0 text-xs" />
                    <span className="truncate">{quote.company}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {services.slice(0, 2).map((service) => (
                  <span
                    key={service}
                    className="px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded text-xs border border-blue-500/30"
                  >
                    {serviceLabels[service] || service}
                  </span>
                ))}
                {services.length > 2 && (
                  <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded text-xs border border-blue-500/30">
                    +{services.length - 2}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 text-xs text-gray-600 dark:text-white/60 mb-2">
                <span className="flex items-center gap-1">
                  <FaDollarSign className="flex-shrink-0" /> 
                  <span className="truncate max-w-[100px]">{displayBudget}</span>
                </span>
                <span className="flex items-center gap-1">
                  <FaClock className="flex-shrink-0" /> {quote.timeline}
                </span>
              </div>

              <p className="text-gray-800 dark:text-white/80 text-xs line-clamp-2 mb-2">{quote.projectDescription}</p>

              <div className="flex justify-between items-center">
                <div className="text-xs text-gray-500 dark:text-white/50">
                  {new Date(quote.createdAt).toLocaleDateString()}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedQuote(quote);
                  }}
                  className="text-emerald-500 dark:text-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors"
                >
                  <FaEye size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {quotes.length === 0 && (
        <div className="text-center py-12 text-white/70">No quote requests yet</div>
      )}

      {modalContent}
    </>
  );
}
