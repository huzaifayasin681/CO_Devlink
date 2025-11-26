'use client';

import { useEffect, useState } from 'react';
import { FaEdit, FaTrash, FaPlus, FaSave, FaTimes, FaImage } from 'react-icons/fa';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  image?: string;
  social?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export default function TeamManager() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<TeamMember, 'id'>>({
    name: '',
    role: '',
    bio: '',
    skills: [],
    social: {},
  });

  const fetchMembers = () => {
    fetch('/api/team')
      .then(res => res.json())
      .then(data => {
        setMembers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleSave = async () => {
    try {
      const method = editing ? 'PATCH' : 'POST';
      const body = editing ? { id: editing, ...formData } : formData;

      await fetch('/api/team', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      setFormData({ name: '', role: '', bio: '', skills: [], social: {} });
      setEditing(null);
      setShowForm(false);
      fetchMembers();
    } catch (error) {
      alert('Failed to save');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this team member?')) return;
    try {
      await fetch('/api/team', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      fetchMembers();
    } catch (error) {
      alert('Failed to delete');
    }
  };

  const handleEdit = (member: TeamMember) => {
    setFormData(member);
    setEditing(member.id);
    setShowForm(true);
  };

  const handleImageUpload = async (memberId: string, file: File) => {
    setUploading(memberId);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('memberId', memberId);

    try {
      const res = await fetch('/api/team/upload', {
        method: 'POST',
        body: formData,
      });
      if (res.ok) {
        fetchMembers();
      }
    } catch (error) {
      alert('Upload failed');
    } finally {
      setUploading(null);
    }
  };

  if (loading) return <div className="text-white">Loading...</div>;

  return (
    <div>
      <button
        onClick={() => {
          setFormData({ name: '', role: '', bio: '', skills: [], social: {} });
          setEditing(null);
          setShowForm(!showForm);
        }}
        className="mb-6 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded flex items-center gap-2"
      >
        <FaPlus /> Add Team Member
      </button>

      {showForm && (
        <div className="bg-slate-800/50 border border-emerald-500/30 rounded-lg p-6 mb-6">
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-slate-700 text-white px-3 py-2 rounded mb-3 border border-emerald-500/30"
          />
          <input
            type="text"
            placeholder="Role"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="w-full bg-slate-700 text-white px-3 py-2 rounded mb-3 border border-emerald-500/30"
          />
          <textarea
            placeholder="Bio"
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            className="w-full bg-slate-700 text-white px-3 py-2 rounded mb-3 border border-emerald-500/30 resize-none"
            rows={3}
          />
          <input
            type="text"
            placeholder="Skills (comma separated)"
            value={formData.skills.join(', ')}
            onChange={(e) => setFormData({ ...formData, skills: e.target.value.split(',').map(s => s.trim()) })}
            className="w-full bg-slate-700 text-white px-3 py-2 rounded mb-3 border border-emerald-500/30"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-2 rounded flex items-center justify-center gap-2"
            >
              <FaSave /> Save
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="flex-1 bg-slate-600 hover:bg-slate-700 text-white px-3 py-2 rounded flex items-center justify-center gap-2"
            >
              <FaTimes /> Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {members.map((member) => (
          <div key={member.id} className="bg-slate-800/50 border border-emerald-500/20 rounded-lg p-4">
            <div className="flex gap-4">
              {member.image ? (
                <img src={member.image} alt={member.name} className="w-16 h-16 rounded-full object-cover" />
              ) : (
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-white font-bold text-xl">
                  {member.name.charAt(0)}
                </div>
              )}
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-white">{member.name}</h3>
                    <p className="text-emerald-400 text-sm">{member.role}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(member)}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(member.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
                <p className="text-white/70 text-sm mb-2">{member.bio}</p>
                <div className="flex flex-wrap gap-2 mb-2">
                  {member.skills.map((skill) => (
                    <span key={skill} className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs border border-blue-500/30">
                      {skill}
                    </span>
                  ))}
                </div>
                <label className="cursor-pointer text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleImageUpload(member.id, file);
                    }}
                    disabled={uploading === member.id}
                  />
                  <FaImage />
                  {uploading === member.id ? 'Uploading...' : 'Upload Photo'}
                </label>
              </div>
            </div>
          </div>
        ))}
      </div>

      {members.length === 0 && (
        <div className="text-center py-12 text-white/70">No team members yet</div>
      )}
    </div>
  );
}
