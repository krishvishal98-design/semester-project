import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  User, 
  MoreVertical, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Tag,
  ArrowRight,
  Trash2,
  Edit2
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import AddTaskModal from '../components/AddTaskModal'
import toast from 'react-hot-toast'
import confetti from 'canvas-confetti'

const Tasks = () => {
  const { tasks, updateTask, deleteTask } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeMenuTaskId, setActiveMenuTaskId] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('newest'); // 'newest', 'oldest', 'date'
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const filteredTasks = tasks
    .filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
      const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
      return matchesSearch && matchesPriority && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === 'date') return new Date(a.dueDate) - new Date(b.dueDate);
      return 0;
    });

  const toggleTaskStatus = async (task) => {
    const newStatus = task.status === 'done' ? 'todo' : 'done';
    
    if (newStatus === 'done') {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

      const randomInRange = (min, max) => Math.random() * (max - min) + min;

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      toast.success('Outstanding Achievement! 🚀', {
        icon: '🏆',
        style: {
          borderRadius: '10px',
          background: '#0d0d0d',
          color: '#fff',
          border: '1px solid rgba(255,255,255,0.1)',
          padding: '16px',
          fontWeight: 'bold'
        },
      });
    }

    await updateTask(task._id, { status: newStatus });
    setActiveMenuTaskId(null);
  };

  const handleEdit = (task) => {
    setSelectedTask(task);
    setIsAddModalOpen(true);
    setActiveMenuTaskId(null);
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    setActiveMenuTaskId(null);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  // Close menus when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => {
      setActiveMenuTaskId(null);
      setIsFilterOpen(false);
      setIsSortOpen(false);
    };
    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-8 max-w-7xl mx-auto space-y-10"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold font-['Space_Grotesk'] text-gradient mb-2">My Tasks</h1>
          <p className="text-slate-400">Manage and track your project deliverables efficiently.</p>
        </div>
        <button 
          onClick={() => { setSelectedTask(null); setIsAddModalOpen(true); }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} />
          <span>Create Task</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between glass-card p-4 border-white/5 relative z-[60]">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search tasks..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-2.5 text-sm focus:outline-none focus:border-blue-500/50"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Filters Dropdown */}
          <div className="relative flex-1 md:flex-none">
            <button 
              onClick={(e) => { e.stopPropagation(); setIsFilterOpen(!isFilterOpen); setIsSortOpen(false); }}
              className={`w-full md:w-auto btn-secondary flex items-center justify-center gap-2 py-2.5 transition-all ${isFilterOpen ? 'bg-white/10 border-blue-500/50 text-blue-400' : ''}`}
            >
              <Filter size={18} />
              <span>Filters</span>
              {(filterPriority !== 'all' || filterStatus !== 'all') && (
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              )}
            </button>
            
            <AnimatePresence>
              {isFilterOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-full mt-2 w-64 bg-[#0d0d0d] border border-white/10 rounded-2xl shadow-2xl z-50 p-4 backdrop-blur-xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-2">Priority</label>
                      <div className="grid grid-cols-2 gap-2">
                        {['all', 'high', 'medium', 'low'].map(p => (
                          <button 
                            key={p}
                            onClick={() => setFilterPriority(p)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize border transition-all ${
                              filterPriority === p ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                            }`}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-2">Status</label>
                      <div className="grid grid-cols-3 gap-2">
                        {['all', 'todo', 'done'].map(s => (
                          <button 
                            key={s}
                            onClick={() => setFilterStatus(s)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize border transition-all ${
                              filterStatus === s ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button 
                      onClick={() => { setFilterPriority('all'); setFilterStatus('all'); }}
                      className="w-full pt-2 text-[10px] font-black uppercase text-blue-500 hover:text-blue-400 text-center"
                    >
                      Reset All Filters
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sort Dropdown */}
          <div className="relative flex-1 md:flex-none">
            <button 
              onClick={(e) => { e.stopPropagation(); setIsSortOpen(!isSortOpen); setIsFilterOpen(false); }}
              className={`w-full md:w-auto btn-secondary flex items-center justify-center gap-2 py-2.5 transition-all ${isSortOpen ? 'bg-white/10 border-blue-500/50 text-blue-400' : ''}`}
            >
              <Calendar size={18} />
              <span>Sort By</span>
            </button>

            <AnimatePresence>
              {isSortOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-full mt-2 w-48 bg-[#0d0d0d] border border-white/10 rounded-2xl shadow-2xl z-50 py-2 overflow-hidden backdrop-blur-xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  {[
                    { id: 'newest', label: 'Newest First' },
                    { id: 'oldest', label: 'Oldest First' },
                    { id: 'date', label: 'Due Date' }
                  ].map(item => (
                    <button 
                      key={item.id}
                      onClick={() => { setSortBy(item.id); setIsSortOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold transition-all ${
                        sortBy === item.id ? 'text-blue-400 bg-blue-500/10' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <Clock size={16} /> {item.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task, i) => (
              <motion.div 
                key={task._id || i}
                variants={itemVariants}
                layout
                className={`glass-card p-5 border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-white/[0.07] transition-all group relative ${activeMenuTaskId === task._id ? 'z-50' : 'z-10'}`}
              >
                <div className="flex items-center gap-5 flex-1">
                  <button 
                    onClick={() => toggleTaskStatus(task)}
                    className={`w-6 h-6 rounded-lg border-2 transition-all flex items-center justify-center ${
                      task.status === 'done' 
                      ? 'bg-blue-600 border-blue-600 text-white' 
                      : 'border-white/10 hover:border-blue-500/50'
                    }`}
                  >
                    {task.status === 'done' && <CheckCircle2 size={14} />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-bold text-lg mb-1 group-hover:text-blue-400 transition-colors truncate ${
                      task.status === 'done' ? 'line-through text-slate-500' : ''
                    }`}>
                      {task.title}
                    </h3>
                    <div className="flex items-center gap-4 text-xs text-slate-500 uppercase tracking-wider font-semibold">
                      <span className="flex items-center gap-1.5">
                        <Tag size={12} />
                        {task.category || 'General'}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={12} />
                        {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 border-white/5 pt-4 md:pt-0">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                      task.priority === 'high' ? 'bg-red-500/10 text-red-500' :
                      task.priority === 'medium' ? 'bg-yellow-500/10 text-yellow-500' :
                      'bg-emerald-500/10 text-emerald-500'
                    }`}>
                      {task.priority || 'Low'}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-[10px] font-bold">
                      {task.assignee?.[0] || 'U'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 relative">
                    <button 
                      onClick={() => handleDelete(task._id)}
                      className="p-2 rounded-lg hover:bg-red-500/10 text-slate-500 hover:text-red-500 transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveMenuTaskId(activeMenuTaskId === task._id ? null : task._id);
                      }}
                      className={`p-2 rounded-lg transition-all ${
                        activeMenuTaskId === task._id ? 'bg-white/10 text-white' : 'hover:bg-white/10 text-slate-500 hover:text-white'
                      }`}
                    >
                      <MoreVertical size={20} />
                    </button>

                    <AnimatePresence>
                      {activeMenuTaskId === task._id && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.9, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.9, y: 10 }}
                          className="absolute right-0 top-full mt-2 w-48 bg-[#0d0d0d] border border-white/10 rounded-2xl shadow-2xl z-50 py-2 overflow-hidden backdrop-blur-xl"
                        >
                          <button 
                            onClick={() => handleEdit(task)}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-slate-400 hover:bg-white/5 hover:text-white transition-all"
                          >
                            <Edit2 size={16} /> Edit Task
                          </button>
                          <button 
                            onClick={() => toggleTaskStatus(task)}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-slate-400 hover:bg-white/5 hover:text-white transition-all"
                          >
                            {task.status === 'done' ? <Clock size={16} /> : <CheckCircle2 size={16} />}
                            {task.status === 'done' ? 'Mark as Todo' : 'Mark as Done'}
                          </button>
                          <hr className="my-1 border-white/5" />
                          <button 
                            onClick={() => handleDelete(task._id)}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-red-400 hover:bg-red-500/10 transition-all"
                          >
                            <Trash2 size={16} /> Delete Task
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-24 glass-card border-white/5">
              <div className="w-20 h-20 bg-blue-600/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={40} className="text-blue-500/30" />
              </div>
              <h3 className="text-xl font-bold mb-2">No tasks found</h3>
              <p className="text-slate-500">Try adjusting your search or create a new task.</p>
              <button 
                onClick={() => setIsAddModalOpen(true)}
                className="mt-8 text-blue-500 font-bold flex items-center gap-2 mx-auto hover:text-blue-400"
              >
                Create your first task
                <ArrowRight size={18} />
              </button>
            </div>
          )}
        </AnimatePresence>
      </div>

      <AddTaskModal 
        isOpen={isAddModalOpen} 
        onClose={() => { setIsAddModalOpen(false); setSelectedTask(null); }} 
        taskToEdit={selectedTask}
      />
    </motion.div>
  )
}

export default Tasks
