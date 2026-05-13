import React, { useState } from 'react'
import { Bell, Search, Moon, Sun, MessageSquare, Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

const Navbar = ({ onNewProject }) => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="h-20 flex items-center justify-between px-8 sticky top-0 bg-[#050505]/80 backdrop-blur-md border-b border-white/5 z-40"
    >
      {/* Search Bar */}
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search for tasks, projects, or messages..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-2.5 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded border border-white/10 bg-white/5 text-[10px] text-slate-500">⌘</kbd>
            <kbd className="px-1.5 py-0.5 rounded border border-white/10 bg-white/5 text-[10px] text-slate-500">K</kbd>
          </div>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => toast('No new notifications', { icon: '🔔' })}
          className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:border-white/20 transition-all relative"
        >
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-blue-600 rounded-full border-2 border-[#050505]"></span>
        </button>
        
        <button 
          onClick={() => toast('No new messages', { icon: '💬' })}
          className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:border-white/20 transition-all"
        >
          <MessageSquare size={20} />
        </button>


        <div className="h-8 w-[1px] bg-white/10 mx-2"></div>

        <button 
          onClick={onNewProject}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-500 transition-all blue-glow"
        >
          <Plus size={18} />
          <span>New Project</span>
        </button>
      </div>
    </motion.header>
  )
}

export default Navbar
