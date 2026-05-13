import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Layers, Type, AlignLeft, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import axios from 'axios';
import API_BASE_URL from '../api/config';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const AddProjectModal = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const { fetchProjects } = useApp();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'active',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name) return;
    
    setLoading(true);
    try {
      await axios.post(`${API_BASE_URL}/projects`, formData, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      toast.success('Project created successfully');
      fetchProjects();
      onClose();
      setFormData({ name: '', description: '', status: 'active' });
    } catch (err) {
      toast.error('Failed to create project');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg glass-card border-white/10 p-8 shadow-2xl overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/10 rounded-full blur-[80px]" />
            
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center text-blue-500">
                  <Layers size={22} />
                </div>
                <h2 className="text-2xl font-bold font-['Space_Grotesk']">Start New Project</h2>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }} 
                className="relative z-10 p-2 hover:bg-white/5 rounded-lg text-slate-500 hover:text-white transition-all cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest ml-1">Project Name</label>
                <div className="relative">
                  <Type size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Project name"
                    className="premium-input pl-12"
                    required
                    autoFocus
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest ml-1">Description</label>
                <div className="relative">
                  <AlignLeft size={16} className="absolute left-4 top-4 text-slate-500" />
                  <textarea 
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="What's this project about?"
                    className="premium-input min-h-[120px] pl-12 py-3 resize-none"
                  />
                </div>
              </div>

              <div className="flex pt-4">
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full btn-primary py-3 blue-glow flex items-center justify-center gap-2"
                >
                  {loading ? 'Creating...' : (
                    <>
                      <Plus size={18} />
                      Create Project
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AddProjectModal;
