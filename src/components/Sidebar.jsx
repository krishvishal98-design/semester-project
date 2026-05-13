import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, 
  CheckSquare, 
  Briefcase, 
  Calendar, 
  Bot, 
  Users, 
  BarChart3, 
  Settings,
  Command,
  LogOut,
  ChevronRight,
  Plus
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Sidebar = ({ onAddTask }) => {
  const { user, logout } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
    { icon: <CheckSquare size={20} />, label: 'Tasks', path: '/tasks' },
    { icon: <Briefcase size={20} />, label: 'Projects', path: '/projects' },
    { icon: <Calendar size={20} />, label: 'Calendar', path: '/calendar' },
    { icon: <Bot size={20} />, label: 'AI Assistant', path: '/ai-assistant' },
    { icon: <Users size={20} />, label: 'Team', path: '/team' },
    { icon: <BarChart3 size={20} />, label: 'Reports', path: '/reports' },
    { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
  ];

  const sidebarVariants = {
    expanded: { width: '260px' },
    collapsed: { width: '80px' }
  };

  return (
    <motion.aside 
      initial="expanded"
      animate={isCollapsed ? "collapsed" : "expanded"}
      variants={sidebarVariants}
      className="fixed left-0 top-0 h-screen bg-[#060606] border-r border-white/5 z-50 flex flex-col transition-all duration-300"
    >
      {/* Logo Section */}
      <div className="h-20 flex items-center px-6 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center blue-glow">
            <Command size={22} className="text-white" />
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="text-lg font-bold tracking-tight font-['Space_Grotesk']"
              >
                Flowqit <span className="text-blue-500">OS</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Collapse Toggle */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-24 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white border border-white/10 hover:bg-blue-500 transition-colors z-10"
      >
        <motion.div animate={{ rotate: isCollapsed ? 0 : 180 }}>
          <ChevronRight size={14} />
        </motion.div>
      </button>

      {/* New Task Button */}
      <div className="px-4 mb-6">
        <button 
          onClick={onAddTask}
          className={`w-full flex items-center justify-center gap-3 py-3 rounded-xl transition-all duration-300 ${
            isCollapsed ? 'bg-blue-600/10 text-blue-500' : 'bg-blue-600 text-white blue-glow'
          }`}
        >
          <Plus size={20} />
          {!isCollapsed && <span className="font-semibold">New Task</span>}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto no-scrollbar">
        {menuItems.map((item, index) => (
          <NavLink 
            key={index} 
            to={item.path} 
            className={({ isActive }) => `
              relative flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group
              ${isActive ? 'bg-blue-600/10 text-blue-500' : 'text-slate-400 hover:bg-white/5 hover:text-white'}
            `}
          >
            <div className="min-w-[20px]">{item.icon}</div>
            <AnimatePresence>
              {!isCollapsed && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="font-medium whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
            
            {/* Active Indicator */}
            {({ isActive }) => isActive && (
              <div className="absolute left-0 w-1 h-6 bg-blue-600 rounded-r-full" />
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer / User Profile */}
      <div className="p-4 border-t border-white/5 bg-black/20">
        <div className={`flex items-center gap-3 p-2 rounded-xl bg-white/5 ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-sm font-bold shadow-lg">
            {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{user?.name || 'Guest User'}</p>
              <p className="text-xs text-slate-500">Pro Account</p>
            </div>
          )}
        </div>
        
        <button 
          onClick={logout}
          className={`mt-4 w-full flex items-center gap-4 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-500 transition-all duration-300 ${isCollapsed ? 'justify-center' : ''}`}
        >
          <LogOut size={20} />
          {!isCollapsed && <span className="font-medium">Sign Out</span>}
        </button>
      </div>
    </motion.aside>
  )
}

export default Sidebar
