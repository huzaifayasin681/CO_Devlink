'use client';

import { useEffect, useState } from 'react';
import { FaStar, FaCheck, FaTimes, FaTrash } from 'react-icons/fa';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  message: string;
  rating: number;
  projectType?: string;
  isApproved: boolean;
}

export default function TestimonialManager() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTestimonials = () => {
    fetch('/api/testimonials/admin')
      .then(res => res.json())
      .then(data => {
        setTestimonials(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const updateStatus = async (id: string, isApproved: boolean) => {
    try {
      await fetch('/api/testimonials/admin', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, isApproved }),
      });
      fetchTestimonials();
    } catch (error) {
      alert('Failed to update testimonial');
    }
  };

  const deleteTestimonial = async (id: string) => {
    if (!confirm('Delete this testimonial?')) return;
    try {
      await fetch('/api/testimonials/admin', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      fetchTestimonials();
    } catch (error) {
      alert('Failed to delete testimonial');
    }
  };

  if (loading) return <div className="text-white">Loading...</div>;

  return (
    <div className="space-y-4">
      {testimonials.map((testimonial) => (
        <div
          key={testimonial.id}
          className={`p-6 rounded-lg border-2 ${
            testimonial.isApproved
              ? 'bg-emerald-500/10 border-emerald-500/30'
              : 'bg-slate-800/50 border-slate-700'
          }`}
        >
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="text-lg font-bold text-white">{testimonial.name}</h3>
              <p className="text-sm text-white/70">
                {testimonial.role} {testimonial.company && `at ${testimonial.company}`}
              </p>
            </div>
            <div className="flex gap-2">
              {!testimonial.isApproved && (
                <button
                  onClick={() => updateStatus(testimonial.id, true)}
                  className="p-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded"
                  title="Approve"
                >
                  <FaCheck />
                </button>
              )}
              {testimonial.isApproved && (
                <button
                  onClick={() => updateStatus(testimonial.id, false)}
                  className="p-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded"
                  title="Unapprove"
                >
                  <FaTimes />
                </button>
              )}
              <button
                onClick={() => deleteTestimonial(testimonial.id)}
                className="p-2 bg-red-500 hover:bg-red-600 text-white rounded"
                title="Delete"
              >
                <FaTrash />
              </button>
            </div>
          </div>

          <div className="flex mb-2">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={i < testimonial.rating ? 'text-yellow-400' : 'text-gray-600'}
              />
            ))}
          </div>

          <p className="text-white/80 mb-2">{testimonial.message}</p>
          
          {testimonial.projectType && (
            <span className="text-xs text-blue-400">{testimonial.projectType}</span>
          )}
        </div>
      ))}

      {testimonials.length === 0 && (
        <div className="text-center py-12 text-white/70">No testimonials yet</div>
      )}
    </div>
  );
}
