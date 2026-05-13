import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { UserPlus, MessageCircle, Mail, MoreVertical, ShieldCheck, Zap, Star, Check, X, Bell } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import axios from 'axios'
import API_BASE_URL from '../api/config'
import toast from 'react-hot-toast'
import InviteMemberModal from '../components/InviteMemberModal'

const Team = () => {
  const { user } = useAuth();
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [invitations, setInvitations] = useState([]);
  const [isLoadingInvites, setIsLoadingInvites] = useState(true);
  
  const members = [
    { 
      name: 'Vishal V', 
      role: 'Project Owner', 
      status: 'Online', 
      email: 'vishal@flowqit.ai',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=Ryan&topType=shortHair&accessoriesType=blank&facialHairType=blank&clotheType=shirtVNeck&eyeType=default&eyebrowType=default&mouthType=default`,
      isOwner: true
    },
    { 
      name: 'Venkat E P', 
      role: 'Lead Designer', 
      status: 'In Meeting', 
      email: 'venkat@flowqit.ai',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=George&topType=shortHair&accessoriesType=blank&facialHairType=blank&clotheType=shirtVNeck&eyeType=default&eyebrowType=default&mouthType=default'
    },
    { 
      name: 'Surjith T', 
      role: 'Frontend Developer', 
      status: 'Coding', 
      email: 'surjith@flowqit.ai',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James&topType=shortHair&accessoriesType=blank&facialHairType=blank&clotheType=shirtVNeck&eyeType=default&eyebrowType=default&mouthType=default'
    },
    { 
      name: 'Sripriyan M', 
      role: 'Backend Developer', 
      status: 'Offline', 
      email: 'sripriyan@flowqit.ai',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jack&topType=shortHair&accessoriesType=blank&facialHairType=blank&clotheType=shirtVNeck&eyeType=default&eyebrowType=default&mouthType=default'
    },
  ];

  useEffect(() => {
    fetchInvitations();
  }, []);

  const fetchInvitations = async () => {
    try {
      const { data } = await axios.get(`${API_BASE_URL}/team/invitations`);
      setInvitations(data);
    } catch (error) {
      console.error('Error fetching invitations:', error);
    } finally {
      setIsLoadingInvites(false);
    }
  };

  const handleInvitation = async (id, action) => {
    try {
      await axios.post(`${API_BASE_URL}/team/invitations/${id}/${action}`);
      toast.success(`Invitation ${action}ed!`);
      setInvitations(prev => prev.filter(inv => inv.id !== id));
    } catch (error) {
      toast.error(`Failed to ${action} invitation`);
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
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 }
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
          <h1 className="text-4xl font-bold font-['Space_Grotesk'] text-gradient mb-2">Team Workspace</h1>
          <p className="text-slate-400">Collaborate with your team members and manage permissions.</p>
        </div>
        <button 
          onClick={() => setIsInviteModalOpen(true)}
          className="btn-primary flex items-center gap-2"
        >
          <UserPlus size={18} />
          <span>Invite Member</span>
        </button>
      </header>

      <AnimatePresence>
        {invitations.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-card p-6 border-blue-500/30 bg-blue-500/5"
          >
            <div className="flex items-center gap-3 mb-4">
              <Bell className="text-blue-500" size={20} />
              <h2 className="font-bold text-lg">Pending Invitations ({invitations.length})</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {invitations.map((inv) => (
                <div key={inv.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center text-blue-500 font-bold border border-blue-500/20">
                      {inv.sender.username[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{inv.sender.name}</p>
                      <p className="text-xs text-slate-500">invited you to team</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleInvitation(inv.id, 'accept')}
                      className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all"
                    >
                      <Check size={16} />
                    </button>
                    <button 
                      onClick={() => handleInvitation(inv.id, 'decline')}
                      className="p-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {members.map((m, i) => (
          <motion.div 
            key={i} 
            variants={itemVariants}
            whileHover={{ y: -5 }}
            className="glass-card p-6 border-white/5 relative group overflow-hidden"
          >
            {m.isOwner && (
              <div className="absolute top-0 right-0 p-2">
                <div className="bg-blue-600/20 text-blue-500 p-1.5 rounded-lg border border-blue-500/20">
                  <Star size={12} fill="currentColor" />
                </div>
              </div>
            )}
            
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-blue-600/10 flex items-center justify-center border border-blue-500/20 group-hover:border-blue-500/50 transition-colors shadow-[0_0_20px_rgba(37,99,235,0.1)]">
                  <span className="text-3xl font-bold text-blue-500 font-['Space_Grotesk']">
                    {m.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-[#0d0d0d] ${
                  m.status === 'Online' || m.status === 'Coding' ? 'bg-emerald-500' :
                  m.status === 'In Meeting' ? 'bg-amber-500' : 'bg-slate-500'
                }`} />
              </div>
              
              <div>
                <h3 className="font-bold text-lg group-hover:text-blue-400 transition-colors">{m.name}</h3>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">{m.role}</p>
              </div>

              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] font-bold text-slate-400">
                <Zap size={10} className="text-blue-500" />
                {m.status}
              </div>

              <div className="flex items-center gap-2 pt-4 w-full">
                <button 
                  onClick={() => toast.success(`Emailing ${m.name}...`)}
                  className="flex-1 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5 transition-all"
                >
                  <Mail size={18} className="mx-auto" />
                </button>
                <button 
                  onClick={() => toast.success(`Opening chat with ${m.name}...`)}
                  className="flex-1 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5 transition-all"
                >
                  <MessageCircle size={18} className="mx-auto" />
                </button>
                <button 
                  onClick={() => toast.success('Member options opened')}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5 transition-all"
                >
                  <MoreVertical size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Empty Member Card */}
        <motion.div 
          variants={itemVariants}
          onClick={() => setIsInviteModalOpen(true)}
          className="glass-card p-6 border-white/5 border-dashed border-2 bg-transparent flex flex-col items-center justify-center text-center group cursor-pointer hover:border-blue-500/50 transition-all min-h-[260px]"
        >
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <UserPlus size={32} className="text-slate-600 group-hover:text-blue-500" />
          </div>
          <h3 className="font-bold text-slate-500 group-hover:text-white transition-colors">Add Team Member</h3>
          <p className="text-xs text-slate-600 mt-2">Grow your workspace with more talent.</p>
        </motion.div>
      </div>
      
      {/* Security Badge */}
      <div className="flex items-center justify-center gap-2 text-slate-600 text-[10px] uppercase tracking-[0.2em] pt-10">
        <ShieldCheck size={14} className="text-blue-500/50" />
        <span>End-to-end encrypted collaboration</span>
      </div>

      <InviteMemberModal 
        isOpen={isInviteModalOpen} 
        onClose={() => setIsInviteModalOpen(false)} 
      />
    </motion.div>
  )
}

export default Team
