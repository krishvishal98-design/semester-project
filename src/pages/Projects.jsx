import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Plus, 
  MoreVertical, 
  Layers, 
  Users, 
  Calendar, 
  TrendingUp,
  ExternalLink,
  ChevronRight
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import AddProjectModal from '../components/AddProjectModal'
import ProjectDetailsModal from '../components/ProjectDetailsModal'
import toast from 'react-hot-toast'

const Projects = () => {
  const { projects, tasks } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 }
  };

  const calculateProgress = (projectId) => {
    const projectTasks = tasks.filter(t => t.project === projectId);
    if (projectTasks.length === 0) return 0;
    const completed = projectTasks.filter(t => t.status === 'done').length;
    return Math.round((completed / projectTasks.length) * 100);
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-8 max-w-7xl mx-auto space-y-10"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold font-['Space_Grotesk'] text-gradient mb-2">Projects</h1>
          <p className="text-slate-400">Manage your workspace projects and team collaboration.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} />
          <span>New Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => {
          const progress = calculateProgress(project._id);
          return (
            <motion.div 
              key={project._id || i}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="glass-card p-6 border-white/5 relative overflow-hidden group"
            >
              {/* Glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/5 rounded-full blur-[80px] group-hover:bg-blue-600/10 transition-all duration-700" />
              
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-600/10 flex items-center justify-center text-blue-500 border border-blue-500/20">
                  <Layers size={24} />
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); toast.success('Project settings opened'); }}
                  className="p-2 rounded-lg hover:bg-white/10 text-slate-500 hover:text-white transition-all"
                >
                  <MoreVertical size={20} />
                </button>
              </div>

              <h3 className="text-xl font-bold font-['Space_Grotesk'] mb-2 group-hover:text-blue-400 transition-colors">
                {project.name}
              </h3>
              <p className="text-sm text-slate-500 line-clamp-2 mb-6 h-10">
                {project.description || 'No description provided for this project.'}
              </p>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                  <span className="text-slate-500">Progress</span>
                  <span className="text-blue-400">{progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 shadow-[0_0_10px_rgba(37,99,235,0.3)]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-6">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(n => (
                    <div key={n} className="w-8 h-8 rounded-full border-2 border-[#0d0d0d] bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                      U
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-[#0d0d0d] bg-blue-600/20 flex items-center justify-center text-[10px] font-bold text-blue-400">
                    +4
                  </div>
                </div>
                <button 
                  onClick={(e) => { 
                    e.stopPropagation(); 
                    setSelectedProject(project);
                  }}
                  className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
                >
                  View Details
                  <ChevronRight size={14} />
                </button>
              </div>
            </motion.div>
          );
        })}

        {/* Empty Project Card */}
        <motion.div 
          variants={itemVariants}
          onClick={() => setIsModalOpen(true)}
          className="glass-card p-6 border-white/5 border-dashed border-2 bg-transparent flex flex-col items-center justify-center text-center group cursor-pointer hover:border-blue-500/50 transition-all min-h-[300px]"
        >
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Plus size={32} className="text-slate-600 group-hover:text-blue-500" />
          </div>
          <h3 className="font-bold text-slate-500 group-hover:text-white transition-colors">Start New Project</h3>
          <p className="text-xs text-slate-600 mt-2">Initialize a fresh workspace for your team.</p>
        </motion.div>
      </div>

      <AddProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

      <ProjectDetailsModal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
        tasks={tasks}
      />
    </motion.div>
  )
}

export default Projects
