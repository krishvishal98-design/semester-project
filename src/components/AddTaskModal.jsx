import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Tag, AlertCircle, Layout, Plus, Edit2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useEffect } from 'react';

const AddTaskModal = ({ isOpen, onClose, taskToEdit = null }) => {
  const { addTask, updateTask, projects } = useApp();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'todo',
    category: 'General',
    dueDate: new Date().toISOString().split('T')[0],
    project: ''
  });

  useEffect(() => {
    if (taskToEdit) {
      setFormData({
        title: taskToEdit.title || '',
        description: taskToEdit.description || '',
        priority: taskToEdit.priority || 'medium',
        status: taskToEdit.status || 'todo',
        category: taskToEdit.category || 'General',
        dueDate: taskToEdit.dueDate ? new Date(taskToEdit.dueDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        project: taskToEdit.project || ''
      });
    } else {
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        status: 'todo',
        category: 'General',
        dueDate: new Date().toISOString().split('T')[0],
        project: ''
      });
    }
  }, [taskToEdit, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title) return;
    
    setLoading(true);
    try {
      if (taskToEdit) {
        await updateTask(taskToEdit._id, formData);
      } else {
        await addTask(formData);
      }
      onClose();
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
                  {taskToEdit ? <Edit2 size={22} /> : <Plus size={22} />}
                </div>
                <h2 className="text-2xl font-bold font-['Space_Grotesk']">
                  {taskToEdit ? 'Edit Task' : 'Create New Task'}
                </h2>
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
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest ml-1">Task Title</label>
                <input 
                  type="text" 
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="What needs to be done?"
                  className="premium-input"
                  required
                  autoFocus
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest ml-1">Description</label>
                <textarea 
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Add some details..."
                  className="premium-input min-h-[100px] py-3 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest ml-1">Priority</label>
                  <div className="relative">
                    <AlertCircle size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                    <select 
                      name="priority"
                      value={formData.priority}
                      onChange={handleChange}
                      className="premium-input pl-12"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest ml-1">Due Date</label>
                  <div className="relative">
                    <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input 
                      type="date" 
                      name="dueDate"
                      value={formData.dueDate}
                      onChange={handleChange}
                      className="premium-input pl-12"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest ml-1">Category</label>
                  <div className="relative">
                    <Tag size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                    <select 
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="premium-input pl-12"
                    >
                      <option value="General">General</option>
                      <option value="Design">Design</option>
                      <option value="Development">Development</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Research">Research</option>
                      <option value="Finance">Finance</option>
                      <option value="Personal">Personal</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest ml-1">Project</label>
                  <div className="relative">
                    <Layout size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                    <select 
                      name="project"
                      value={formData.project}
                      onChange={handleChange}
                      className="premium-input pl-12"
                    >
                      <option value="">None</option>
                      {projects.map(p => (
                        <option key={p._id} value={p._id}>{p.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex pt-4">
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full btn-primary py-3 blue-glow"
                >
                  {loading ? 'Saving...' : (taskToEdit ? 'Update Task' : 'Create Task')}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AddTaskModal;
