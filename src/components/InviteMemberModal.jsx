import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, UserPlus, Check, Loader2, Send } from 'lucide-react';
import axios from 'axios';
import API_BASE_URL from '../api/config';
import toast from 'react-hot-toast';

const InviteMemberModal = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [sendingInviteId, setSendingInviteId] = useState(null);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchTerm.length >= 2) {
        handleSearch();
      } else {
        setSearchResults([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const handleSearch = async () => {
    setIsSearching(true);
    try {
      const { data } = await axios.get(`${API_BASE_URL}/auth/search/${searchTerm}`);
      setSearchResults(data);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const sendInvite = async (userId) => {
    setSendingInviteId(userId);
    try {
      await axios.post(`${API_BASE_URL}/team/invite`, { receiverId: userId });
      toast.success('Invitation sent successfully!');
      setSearchResults(prev => prev.filter(u => u.id !== userId));
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send invitation');
    } finally {
      setSendingInviteId(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="glass-card w-full max-w-md p-6 relative z-10 border-blue-500/20"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">
          <X size={20} />
        </button>

        <h2 className="text-2xl font-bold mb-6 font-['Space_Grotesk'] text-gradient">Invite Team Member</h2>

        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text"
            placeholder="Search by username..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="premium-input pl-12 h-12"
            autoFocus
          />
        </div>

        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
          <AnimatePresence mode="popLayout">
            {isSearching ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="animate-spin text-blue-500" size={24} />
              </div>
            ) : searchResults.length > 0 ? (
              searchResults.map((user) => (
                <motion.div 
                  key={user.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center text-blue-500 font-bold border border-blue-500/20">
                      {user.username[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-white">{user.name}</p>
                      <p className="text-xs text-slate-500">@{user.username}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => sendInvite(user.id)}
                    disabled={sendingInviteId === user.id}
                    className="p-2 rounded-lg bg-blue-600/10 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/20 transition-all disabled:opacity-50"
                  >
                    {sendingInviteId === user.id ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Send size={18} />
                    )}
                  </button>
                </motion.div>
              ))
            ) : searchTerm.length >= 2 ? (
              <p className="text-center py-8 text-slate-500 text-sm">No users found matching "{searchTerm}"</p>
            ) : (
              <p className="text-center py-8 text-slate-500 text-sm italic">Start typing to search members...</p>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest text-center">
            Invitations will appear in their notifications
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default InviteMemberModal;
