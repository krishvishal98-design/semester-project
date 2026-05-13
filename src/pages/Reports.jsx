import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts'
import { 
  Download, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  Target, 
  Calendar,
  FileText,
  Zap
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import toast from 'react-hot-toast'

const Reports = () => {
  const { tasks, projects } = useApp();
  const reportRef = useRef();

  // Calculate Statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const pendingTasks = totalTasks - completedTasks;
  const productivityRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Mock Data for Productivity Flow (Last 7 Days)
  const flowData = [
    { day: 'Mon', tasks: 4 },
    { day: 'Tue', tasks: 3 },
    { day: 'Wed', tasks: 7 },
    { day: 'Thu', tasks: 5 },
    { day: 'Fri', tasks: 8 },
    { day: 'Sat', tasks: 2 },
    { day: 'Sun', tasks: 4 },
  ];

  // Data for Status Distribution
  const pieData = [
    { name: 'Completed', value: completedTasks, color: '#2563eb' },
    { name: 'Pending', value: pendingTasks, color: '#1e293b' },
  ];

  const exportPDF = async () => {
    const toastId = toast.loading('Generating professional report...');
    try {
      const element = reportRef.current;
      const canvas = await html2canvas(element, {
        backgroundColor: '#0d0d0d',
        scale: 2,
        logging: false,
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Flowqit-Report-${new Date().toLocaleDateString()}.pdf`);
      toast.success('Report downloaded successfully!', { id: toastId });
    } catch (err) {
      toast.error('Failed to generate PDF', { id: toastId });
      console.error(err);
    }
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
      className="p-8 max-w-7xl mx-auto space-y-10"
    >
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold font-['Space_Grotesk'] text-gradient mb-2">Performance Analytics</h1>
          <p className="text-slate-400">Detailed insights into your workspace productivity and team performance.</p>
        </div>
        <button 
          onClick={exportPDF}
          className="btn-primary flex items-center gap-2"
        >
          <Download size={18} />
          <span>Export PDF Report</span>
        </button>
      </header>

      <div ref={reportRef} className="space-y-10">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Tasks', value: totalTasks, icon: FileText, color: 'text-blue-500' },
            { label: 'Completed', value: completedTasks, icon: CheckCircle2, color: 'text-emerald-500' },
            { label: 'Pending', value: pendingTasks, icon: Clock, color: 'text-amber-500' },
            { label: 'Productivity', value: `${productivityRate}%`, icon: Zap, color: 'text-purple-500' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              variants={itemVariants}
              className="glass-card p-6 border-white/5 relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <stat.icon size={48} className={stat.color} />
              </div>
              <div className="relative z-10">
                <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
                <h3 className="text-3xl font-black font-['Space_Grotesk'] text-white">{stat.value}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chart */}
          <motion.div 
            variants={itemVariants}
            className="lg:col-span-2 glass-card p-6 border-white/5"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <TrendingUp size={20} className="text-blue-500" />
                Productivity Flow
              </h3>
              <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-600" />
                  Completed Tasks
                </span>
              </div>
            </div>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={flowData}>
                  <defs>
                    <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis 
                    dataKey="day" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#64748b', fontSize: 10, fontWeight: 'bold'}}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#64748b', fontSize: 10, fontWeight: 'bold'}}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0d0d0d', 
                      borderColor: 'rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="tasks" 
                    stroke="#2563eb" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorTasks)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Distribution Chart */}
          <motion.div 
            variants={itemVariants}
            className="glass-card p-6 border-white/5 flex flex-col"
          >
            <h3 className="font-bold text-lg mb-8 flex items-center gap-2">
              <Target size={20} className="text-purple-500" />
              Task Distribution
            </h3>
            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#0d0d0d', 
                        borderColor: 'rgba(255,255,255,0.1)',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-6 w-full space-y-3">
                {pieData.map((entry, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                      <span className="text-xs font-bold text-slate-400">{entry.name}</span>
                    </div>
                    <span className="text-xs font-black text-white">{entry.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Calendar View Placeholder */}
        <motion.div 
          variants={itemVariants}
          className="glass-card p-8 border-white/5 bg-gradient-to-br from-blue-600/5 to-purple-600/5"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-20 h-20 rounded-2xl bg-blue-600/10 flex items-center justify-center border border-blue-500/20 shadow-[0_0_20px_rgba(37,99,235,0.1)]">
              <Calendar size={40} className="text-blue-500" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-black font-['Space_Grotesk'] text-white mb-2">Automated Monthly Reports</h3>
              <p className="text-slate-400 max-w-xl">Flowqit is generating a deep-dive analysis of your team's workflow patterns. Check back at the end of the month for your full summary.</p>
            </div>
            <button className="btn-secondary whitespace-nowrap">View Calendar</button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Reports
