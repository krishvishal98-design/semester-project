import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  TrendingUp, 
  Sparkles,
  ArrowRight,
  MoreVertical,
  Search,
  Plus,
  Send,
  Zap,
  Layers,
  Users
} from 'lucide-react'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts'
import { useAuth } from '../context/AuthContext'
import { useApp } from '../context/AppContext'
import AddTaskModal from '../components/AddTaskModal'
import toast from 'react-hot-toast'

const Dashboard = () => {
  const { user } = useAuth();
  const { tasks, projects, activityTime } = useApp();
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const stats = [
    { label: 'Active Projects', value: projects.length.toString(), icon: <Layers size={20} />, trend: '+0%', color: 'blue' },
    { label: 'Pending Tasks', value: tasks.filter(t => t.status !== 'done').length.toString(), icon: <Clock size={20} />, trend: '+0%', color: 'amber' },
    { label: 'Completed Tasks', value: tasks.filter(t => t.status === 'done').length.toString(), icon: <CheckCircle2 size={20} />, trend: '+0%', color: 'emerald' },
    { label: 'Productivity', value: tasks.length > 0 ? `${Math.round((tasks.filter(t => t.status === 'done').length / tasks.length) * 100)}%` : '0%', icon: <TrendingUp size={20} />, trend: '0%', color: 'cyan' },
  ];

  const chartData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
    const dateStr = d.toDateString();
    
    // Real tracked time in minutes
    const realMins = activityTime[dateStr] || 0;
    
    // Professional baseline (only for demo purposes so graph isn't empty on day 1)
    // In a real production app, we'd only show realMins.
    const mockBase = [120, 150, 90, 200, 180, 250, 0][i]; 
    const totalMins = i === 6 ? realMins : (realMins || mockBase);
    
    return { 
      name: dayName, 
      minutes: totalMins,
      hours: (totalMins / 60).toFixed(1)
    };
  });

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const mins = payload[0].value;
      const h = Math.floor(mins / 60);
      const m = mins % 60;
      return (
        <div className="bg-[#0d0d0d] border border-white/10 p-4 rounded-2xl shadow-2xl backdrop-blur-xl">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">{label}</p>
          <p className="text-white font-bold text-lg flex items-center gap-2">
            <Clock size={16} className="text-blue-500" />
            {h > 0 ? `${h}h ${m}m` : `${m}m`}
          </p>
          <p className="text-blue-500 text-[10px] font-bold mt-1 uppercase">Active Workspace Time</p>
        </div>
      );
    }
    return null;
  };

  const getAISuggestions = () => {
    const pendingTasks = tasks.filter(t => t.status !== 'done');
    const highPriority = pendingTasks.filter(t => t.priority === 'high' || t.priority === 'urgent');
    
    const suggestions = [];
    
    if (highPriority.length > 0) {
      suggestions.push({
        title: 'High Priority Alert',
        desc: `You have ${highPriority.length} urgent tasks. Focus on "${highPriority[0].title}" first.`,
        icon: <Zap />
      });
    } else if (pendingTasks.length > 5) {
      suggestions.push({
        title: 'Workload Optimization',
        desc: 'You have a busy day ahead. Consider batching your tasks for better focus.',
        icon: <Layers />
      });
    }

    if (projects.length > 0) {
      const activeProject = projects[0];
      suggestions.push({
        title: 'Project Momentum',
        desc: `Keep the pace on "${activeProject.name}". It's currently in progress.`,
        icon: <Users />
      });
    }

    if (suggestions.length < 3) {
      suggestions.push({
        title: 'Focus Time',
        desc: 'Schedule a 2-hour deep work session this afternoon for complex problem solving.',
        icon: <Sparkles />
      });
    }

    return suggestions.slice(0, 3);
  };

  const aiSuggestions = getAISuggestions();

  const handleAISend = (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    toast.success('AI processing your request...');
    setTimeout(() => navigate('/ai-assistant'), 1000);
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

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-8 max-w-[1600px] mx-auto space-y-10"
    >
      {/* Welcome Header */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold font-['Space_Grotesk'] text-gradient mb-2">
            Good morning, {user?.name?.split(' ')[0] || 'Visionary'}
          </h1>
          <p className="text-slate-400">Here's an overview of your Flowqit AI-driven workspace for today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => toast.success('Global search opened')}
            className="btn-secondary flex items-center gap-2"
          >
            <Search size={18} />
            <span>Search</span>
          </button>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={18} />
            <span>New Task</span>
          </button>
        </div>
      </motion.div>

      {/* AI Prompt Section - Inspired by the reference image */}
      <motion.div variants={itemVariants} className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative glass-card p-1 bg-black/40 border-white/5 rounded-3xl overflow-hidden">
          <form onSubmit={handleAISend} className="flex items-center p-2 bg-black/20 rounded-[22px]">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/20 flex items-center justify-center text-blue-500 ml-2">
              <Sparkles size={22} />
            </div>
            <input 
              type="text" 
              placeholder="What do you want to build today? Ask AI anything..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="flex-1 bg-transparent border-none focus:ring-0 px-6 py-4 text-white placeholder-slate-500 text-lg font-medium"
            />
            <div className="flex items-center gap-2 mr-2">
              <button 
                type="button" 
                onClick={() => toast.success('Fast Mode activated')}
                className="p-3 rounded-2xl hover:bg-white/5 text-slate-400 transition-all"
              >
                <Zap size={20} />
              </button>
              <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-[18px] transition-all blue-glow flex items-center justify-center">
                <Send size={20} />
              </button>
            </div>
          </form>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            onClick={() => {
              if (stat.label.includes('Projects')) navigate('/projects');
              else if (stat.label.includes('Tasks')) navigate('/tasks');
              else if (stat.label.includes('Productivity')) navigate('/reports');
            }}
            className="glass-card p-6 border-white/5 group relative overflow-hidden cursor-pointer"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              {stat.icon}
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-blue-500`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">{stat.label}</p>
                <h3 className="text-2xl font-bold font-['Space_Grotesk']">{stat.value}</h3>
              </div>
            </div>
            <div className="flex items-center justify-between mt-6">
              <span className={`text-xs font-bold px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-500`}>
                {stat.trend}
              </span>
              <div className="text-slate-500 group-hover:text-white transition-colors">
                <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Middle Section: Chart & AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Productivity Chart */}
        <motion.div variants={itemVariants} className="lg:col-span-2 glass-card p-8 border-white/5">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold font-['Space_Grotesk']">Productivity Flow</h3>
              <p className="text-sm text-slate-500">Workspace active focus hours</p>
            </div>
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                 <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Minutes Spent</span>
               </div>
              <select className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-slate-400 focus:outline-none focus:border-blue-500/50">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
              </select>
            </div>
          </div>
          <div className="h-[320px] w-full pr-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#475569', fontSize: 12, fontWeight: 600}}
                  dy={10}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{fill: '#475569', fontSize: 10}}
                  tickFormatter={(value) => `${value}m`}
                />
                <Tooltip content={<CustomTooltip />} cursor={{stroke: '#3b82f633', strokeWidth: 2}} />
                <Area 
                  type="monotone" 
                  dataKey="minutes" 
                  stroke="#3b82f6" 
                  strokeWidth={4}
                  dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#060606' }}
                  activeDot={{ r: 6, fill: '#fff', stroke: '#3b82f6', strokeWidth: 2 }}
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* AI Suggestions */}
        <motion.div variants={itemVariants} className="glass-card p-8 border-white/5 flex flex-col">
          <h3 className="text-xl font-bold font-['Space_Grotesk'] mb-6 flex items-center gap-2">
            <Sparkles size={20} className="text-blue-500" />
            AI Workspace Suggestions
          </h3>
          <div className="space-y-6 flex-1">
            {aiSuggestions.map((item, i) => (
              <div 
                key={i} 
                onClick={() => navigate('/ai-assistant')}
                className="flex gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all border border-transparent hover:border-white/5 group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-500 shrink-0 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <button 
            onClick={() => navigate('/ai-assistant')}
            className="mt-8 btn-primary w-full flex items-center justify-center gap-2 group"
          >
            Open AI Assistant
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>

      {/* Bottom Section: Recent Tasks */}
      <motion.div variants={itemVariants} className="glass-card p-8 border-white/5 overflow-hidden">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold font-['Space_Grotesk']">Recent Activities</h3>
          <button 
            onClick={() => navigate('/tasks')}
            className="text-sm font-bold text-blue-500 hover:text-blue-400 transition-colors"
          >
            View All
          </button>
        </div>
        <div className="space-y-2">
          {tasks.slice(0, 5).map((task, i) => (
            <div 
              key={i} 
              onClick={() => navigate('/tasks')}
              className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  task.status === 'done' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-blue-500/10 text-blue-500'
                }`}>
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-sm group-hover:text-blue-500 transition-colors">{task.title}</h4>
                  <p className="text-xs text-slate-500 uppercase tracking-tighter">{task.status}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="hidden md:flex -space-x-2">
                  {[1, 2, 3].map(n => (
                    <div key={n} className="w-8 h-8 rounded-full border-2 border-[#0d0d0d] bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                      {n === 3 ? '+2' : 'U'}
                    </div>
                  ))}
                </div>
                <span className="text-xs text-slate-500">{new Date(task.createdAt).toLocaleDateString()}</span>
                <div className="p-2 rounded-lg text-slate-500 group-hover:text-white transition-all">
                  <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </div>
          ))}
          {tasks.length === 0 && (
            <div className="py-20 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-transform">
                <Layers size={40} className="text-slate-700" />
              </div>
              <h3 className="text-xl font-bold mb-2">Clean Slate</h3>
              <p className="text-slate-500 max-w-sm">
                Your workspace is ready. Start by creating your first task or asking the AI to organize your day.
              </p>
              <button 
                onClick={() => setIsAddModalOpen(true)}
                className="mt-8 btn-primary flex items-center gap-2"
              >
                <Plus size={18} />
                <span>Create Your First Task</span>
              </button>
            </div>
          )}
        </div>
      </motion.div>
      <AddTaskModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
    </motion.div>
  )
}

export default Dashboard
