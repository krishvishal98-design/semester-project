import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Clock } from 'lucide-react'
import { useApp } from '../context/AppContext'
import AddTaskModal from '../components/AddTaskModal'

const Calendar = () => {
  const { tasks } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  // Get days in current month
  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const prevMonthDates = Array.from({ length: firstDay }, (_, i) => '');

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const handlePrevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }}
      className="p-8 max-w-7xl mx-auto space-y-8"
    >
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <h1 className="text-4xl font-bold font-['Space_Grotesk'] text-gradient">
            {monthNames[month]} {year}
          </h1>
          <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/5">
            <button onClick={handlePrevMonth} className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-all">
              <ChevronLeft size={20} />
            </button>
            <button onClick={handleNextMonth} className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-all">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} />
          <span>Schedule Task</span>
        </button>
      </header>

      <div className="glass-card border-white/5 overflow-hidden">
        {/* Calendar Grid */}
        <div className="grid grid-cols-7 border-b border-white/5">
          {days.map(day => (
            <div key={day} className="py-4 text-center text-xs font-black uppercase tracking-widest text-slate-500 border-r border-white/5 last:border-r-0">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {[...prevMonthDates, ...dates].map((date, i) => {
            const isToday = date === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear();
            const hasTasks = tasks.filter(t => {
              if (!t.dueDate) return false;
              const d = new Date(t.dueDate);
              return d.getDate() === date && d.getMonth() === month && d.getFullYear() === year;
            });

            return (
              <div 
                key={i} 
                className={`min-h-[140px] p-3 border-r border-b border-white/5 last:border-r-0 relative group transition-colors hover:bg-white/[0.02] ${!date ? 'bg-black/20' : ''}`}
              >
                {date && (
                  <>
                    <span className={`text-sm font-bold ${isToday ? 'w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white blue-glow' : 'text-slate-500'}`}>
                      {date}
                    </span>
                    
                    <div className="mt-2 space-y-1">
                      {hasTasks.map((task, idx) => (
                        <div key={idx} className={`text-[10px] p-1.5 rounded-lg border flex flex-col gap-0.5 ${
                          task.priority === 'high' ? 'bg-red-500/10 border-red-500/20 text-red-400' :
                          task.priority === 'medium' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' :
                          'bg-blue-500/10 border-blue-500/20 text-blue-400'
                        }`}>
                          <span className="font-bold truncate">{task.title}</span>
                          <div className="flex items-center gap-1 opacity-60">
                            <Clock size={8} />
                            <span>09:00 AM</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {date && (
                      <button 
                        onClick={() => setIsModalOpen(true)}
                        className="absolute bottom-2 right-2 p-1 rounded-md bg-blue-600/0 hover:bg-blue-600 text-transparent hover:text-white transition-all"
                      >
                        <Plus size={14} />
                      </button>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <AddTaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </motion.div>
  )
}

export default Calendar
