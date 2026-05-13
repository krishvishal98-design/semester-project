import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Layers, Clock, CheckCircle2, Users, Calendar, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProjectDetailsModal = ({ isOpen, onClose, project, tasks }) => {
  const navigate = useNavigate();
  const projectTasks = project ? tasks.filter(t => t.project === project._id) : [];
  const completed = projectTasks.filter(t => t.status === 'done').length;
  const progress = projectTasks.length > 0 ? Math.round((completed / projectTasks.length) * 100) : 0;

  const handleGoToWorkspace = () => {
    onClose();
    navigate('/tasks');
  };

  return (
    <AnimatePresence>
      {isOpen && project && (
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
            className="relative w-full max-w-2xl glass-card border-white/10 p-8 shadow-2xl overflow-hidden"
          >
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/10 rounded-full blur-[80px]" />
            
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-600/20 flex items-center justify-center text-blue-500">
                  <Layers size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold font-['Space_Grotesk']">{project.name}</h2>
                  <p className="text-slate-500 text-sm">Project Details & Analytics</p>
                </div>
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Description</h4>
                  <p className="text-slate-300 leading-relaxed text-sm">
                    {project.description || 'No description provided for this project.'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <p className="text-xs text-slate-500 uppercase font-bold mb-1">Total Tasks</p>
                    <p className="text-xl font-bold">{projectTasks.length}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <p className="text-xs text-slate-500 uppercase font-bold mb-1">Completed</p>
                    <p className="text-xl font-bold text-emerald-500">{completed}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Progress</h4>
                  <div className="flex items-end gap-3 mb-2">
                    <span className="text-4xl font-bold text-blue-500">{progress}%</span>
                    <span className="text-slate-500 text-xs mb-1 uppercase font-bold tracking-tighter">Completed</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className="h-full bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.4)]"
                    />
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Team Members</h4>
                  <div className="flex flex-wrap gap-2">
                    {[1, 2, 3, 4].map(n => (
                      <div key={n} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5">
                        <div className="w-5 h-5 rounded-full bg-blue-600/20 flex items-center justify-center text-[10px] font-bold text-blue-500">U</div>
                        <span className="text-[10px] font-bold text-slate-300">User {n}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-6 border-t border-white/5">
              <button 
                onClick={handleGoToWorkspace}
                className="btn-primary px-8 py-2.5 text-sm blue-glow flex items-center gap-2"
              >
                Go to Workspace
                <TrendingUp size={16} />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectDetailsModal;
