import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  User, Bell, Shield, CreditCard, Moon, Save, Camera, 
  Mail, Lock, Globe, Smartphone, CheckCircle, Zap, 
  CreditCard as CardIcon, History, ExternalLink, Palette,
  Sun, Monitor
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const Settings = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('Profile');
  const fileInputRef = useRef(null);
  
  // Profile State
  const [profileData, setProfileData] = useState({
    name: user?.name || 'Vishal V',
    email: user?.email || 'vishal.v.aiml.2025@snsct.org',
    jobTitle: 'Senior Product Designer',
    location: 'Coimbatore',
    bio: 'Digital product designer and developer based in Coimbatore.',
    profileImage: null
  });

  // Notification State
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    weekly: true,
    marketing: false
  });

  // Security State
  const [security, setSecurity] = useState({
    twoFactor: false,
    sessionTimeout: '30'
  });

  // Theme State
  const [theme, setTheme] = useState('dark');
  const [accentColor, setAccentColor] = useState('blue');

  const handleSave = () => {
    toast.success(`${activeTab} settings saved successfully!`);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 1024 * 1024) {
        toast.error('Image size must be less than 1MB');
        e.target.value = ''; // Reset input even on error
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileData(prev => ({ ...prev, profileImage: reader.result }));
        toast.success('Profile picture updated!');
        e.target.value = ''; // Reset input to allow re-selecting same file
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setProfileData({ ...profileData, profileImage: null });
    toast.success('Profile picture removed');
  };

  const navItems = [
    { id: 'Profile', icon: <User size={18} />, label: 'Profile' },
    { id: 'Notifications', icon: <Bell size={18} />, label: 'Notifications' },
    { id: 'Security', icon: <Shield size={18} />, label: 'Security' },
    { id: 'Billing', icon: <CreditCard size={18} />, label: 'Billing' },
    { id: 'Theme', icon: <Moon size={18} />, label: 'Theme' },
  ];

  const renderProfile = () => (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="relative group">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-4xl font-bold blue-glow shadow-xl text-white overflow-hidden">
            {profileData.profileImage ? (
              <img src={profileData.profileImage} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              profileData.name.split(' ').map(n => n[0]).join('') || 'VV'
            )}
          </div>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="absolute bottom-0 right-0 p-2.5 rounded-full bg-blue-600 text-white border-4 border-[#0d0d0d] hover:bg-blue-500 transition-all hover:scale-110 shadow-lg"
          >
            <Camera size={16} />
          </button>
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
          />
        </div>
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-bold font-['Space_Grotesk'] mb-2">Profile Picture</h3>
          <p className="text-sm text-slate-500 mb-5">PNG, JPG or GIF. Max size of 1MB.</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="btn-primary py-2 px-6 text-sm font-medium"
            >
              Upload New
            </button>
            <button 
              onClick={handleRemoveImage}
              className="btn-secondary py-2 px-6 text-sm font-medium"
            >
              Remove
            </button>
          </div>
        </div>
      </div>

      <hr className="border-white/5" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              value={profileData.name}
              onChange={(e) => setProfileData({...profileData, name: e.target.value})}
              className="premium-input pl-12"
              placeholder="John Doe"
            />
          </div>
        </div>
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="email" 
              value={profileData.email}
              onChange={(e) => setProfileData({...profileData, email: e.target.value})}
              className="premium-input pl-12"
              placeholder="john@example.com"
            />
          </div>
        </div>
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Job Title</label>
          <div className="relative">
            <Zap className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              value={profileData.jobTitle}
              onChange={(e) => setProfileData({...profileData, jobTitle: e.target.value})}
              className="premium-input pl-12"
              placeholder="Designer"
            />
          </div>
        </div>
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Location</label>
          <div className="relative">
            <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              value={profileData.location}
              onChange={(e) => setProfileData({...profileData, location: e.target.value})}
              className="premium-input pl-12"
              placeholder="City, Country"
            />
          </div>
        </div>
      </div>
      
      <div className="space-y-3">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Bio</label>
        <textarea 
          value={profileData.bio}
          onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
          className="premium-input min-h-[120px] py-4 resize-none"
          placeholder="Tell us about yourself..."
        />
      </div>
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-8">
      <div className="space-y-6">
        <h3 className="text-xl font-bold font-['Space_Grotesk'] text-white">Notification Preferences</h3>
        <p className="text-slate-400 text-sm">Control how you receive updates and alerts.</p>
      </div>

      <div className="space-y-4">
        {[
          { id: 'email', label: 'Email Notifications', desc: 'Receive updates via your email address', icon: <Mail size={20} /> },
          { id: 'push', label: 'Push Notifications', desc: 'Get real-time alerts on your browser', icon: <Bell size={20} /> },
          { id: 'weekly', label: 'Weekly Digest', desc: 'A summary of your weekly project progress', icon: <History size={20} /> },
          { id: 'marketing', label: 'Marketing Updates', desc: 'Tips, features, and occasional offers', icon: <Zap size={20} /> },
        ].map((item) => (
          <div key={item.id} className="flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <div>
                <h4 className="font-semibold text-white">{item.label}</h4>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={notifications[item.id]} 
                onChange={() => setNotifications({...notifications, [item.id]: !notifications[item.id]})}
              />
              <div className="w-12 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-8">
      <div className="space-y-6">
        <h3 className="text-xl font-bold font-['Space_Grotesk'] text-white">Security Settings</h3>
        <p className="text-slate-400 text-sm">Update your password and secure your account.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-1">Change Password</h4>
          <div className="space-y-4">
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input type="password" placeholder="Current Password" className="premium-input pl-12" />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input type="password" placeholder="New Password" className="premium-input pl-12" />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input type="password" placeholder="Confirm New Password" className="premium-input pl-12" />
            </div>
            <button className="btn-secondary w-full py-3">Update Password</button>
          </div>
        </div>

        <hr className="border-white/5 my-4" />

        <div className="flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-green-500/10 text-green-500">
              <Smartphone size={20} />
            </div>
            <div>
              <h4 className="font-semibold text-white">Two-Factor Authentication</h4>
              <p className="text-sm text-slate-500">Add an extra layer of security to your account.</p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              className="sr-only peer" 
              checked={security.twoFactor} 
              onChange={() => setSecurity({...security, twoFactor: !security.twoFactor})}
            />
            <div className="w-12 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
          </label>
        </div>
      </div>
    </div>
  );

  const renderBilling = () => (
    <div className="space-y-8">
      <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white blue-glow relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-blue-100 text-sm font-medium mb-1">Current Plan</p>
              <h3 className="text-3xl font-bold font-['Space_Grotesk']">Pro Workspace</h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider backdrop-blur-md">Active</span>
          </div>
          <div className="flex justify-between items-end">
            <div>
              <p className="text-blue-100 text-sm mb-1">Next Billing Date</p>
              <p className="font-bold">June 15, 2026</p>
            </div>
            <button className="px-5 py-2 rounded-xl bg-white text-blue-600 text-sm font-bold hover:bg-blue-50 transition-colors shadow-lg">Manage Subscription</button>
          </div>
        </div>
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -left-10 -top-10 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl"></div>
      </div>

      <div className="space-y-6">
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-1">Payment Method</h4>
        <div className="flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-8 bg-slate-800 rounded flex items-center justify-center text-[10px] font-bold border border-white/10">VISA</div>
            <div>
              <h4 className="font-semibold text-white">•••• •••• •••• 4242</h4>
              <p className="text-sm text-slate-500">Expires 12/28</p>
            </div>
          </div>
          <button className="text-blue-500 text-sm font-bold hover:underline">Edit</button>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-1">Billing History</h4>
        <div className="divide-y divide-white/5">
          {[
            { date: 'May 15, 2026', amount: '$29.00', status: 'Paid' },
            { date: 'Apr 15, 2026', amount: '$29.00', status: 'Paid' },
            { date: 'Mar 15, 2026', amount: '$29.00', status: 'Paid' },
          ].map((inv, i) => (
            <div key={i} className="py-4 flex items-center justify-between group">
              <div>
                <p className="text-white font-medium">{inv.date}</p>
                <p className="text-xs text-slate-500">Pro Monthly Subscription</p>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-white font-bold">{inv.amount}</span>
                <span className="flex items-center gap-1 text-green-500 text-xs font-bold uppercase">
                  <CheckCircle size={12} /> {inv.status}
                </span>
                <button className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors">
                  <ExternalLink size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTheme = () => (
    <div className="space-y-10">
      <div className="space-y-6">
        <h3 className="text-xl font-bold font-['Space_Grotesk'] text-white">Appearance</h3>
        <p className="text-slate-400 text-sm">Customize how Flowqit looks on your device.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { id: 'light', label: 'Light', icon: <Sun size={20} /> },
          { id: 'dark', label: 'Dark', icon: <Moon size={20} /> },
          { id: 'system', label: 'System', icon: <Monitor size={20} /> },
        ].map((item) => (
          <button 
            key={item.id}
            onClick={() => setTheme(item.id)}
            className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${
              theme === item.id 
              ? 'bg-blue-600/10 border-blue-500 text-blue-500' 
              : 'bg-white/5 border-transparent text-slate-400 hover:border-white/10 hover:text-white'
            }`}
          >
            {item.icon}
            <span className="font-bold text-sm">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="space-y-6">
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-1">Accent Color</h4>
        <div className="flex flex-wrap gap-4">
          {[
            { id: 'blue', color: '#3b82f6' },
            { id: 'purple', color: '#a855f7' },
            { id: 'pink', color: '#ec4899' },
            { id: 'orange', color: '#f97316' },
            { id: 'emerald', color: '#10b981' },
          ].map((c) => (
            <button 
              key={c.id}
              onClick={() => setAccentColor(c.id)}
              className={`w-12 h-12 rounded-full border-4 transition-all hover:scale-110 flex items-center justify-center ${
                accentColor === c.id ? 'border-white' : 'border-transparent'
              }`}
              style={{ backgroundColor: c.color }}
            >
              {accentColor === c.id && <CheckCircle size={20} className="text-white drop-shadow-md" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'Profile': return renderProfile();
      case 'Notifications': return renderNotifications();
      case 'Security': return renderSecurity();
      case 'Billing': return renderBilling();
      case 'Theme': return renderTheme();
      default: return renderProfile();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }}
      className="p-8 max-w-6xl mx-auto pb-24"
    >
      <header className="mb-12">
        <h1 className="text-5xl font-extrabold font-['Space_Grotesk'] text-gradient mb-3 tracking-tight">Settings</h1>
        <p className="text-slate-400 text-lg">Manage your account preferences and workspace configuration.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-2">
          {navItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl text-sm font-bold transition-all ${
                activeTab === item.id 
                ? 'bg-blue-600/10 text-blue-500 border border-blue-500/20 blue-glow shadow-sm' 
                : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              <span className={`transition-transform duration-300 ${activeTab === item.id ? 'scale-110' : 'group-hover:scale-110'}`}>
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="lg:col-span-9">
          <div className="glass-card p-10 border-white/5 relative overflow-hidden">
            <div className="relative z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  {renderContent()}
                </motion.div>
              </AnimatePresence>

              <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
                <p className="text-xs text-slate-500 text-center sm:text-left">
                  Last saved: {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
                <div className="flex gap-4 w-full sm:w-auto">
                  <button className="btn-secondary flex-1 sm:flex-none px-8 py-3">Discard</button>
                  <button 
                    onClick={handleSave}
                    className="btn-primary flex-1 sm:flex-none px-10 py-3 flex items-center justify-center gap-2 blue-glow group"
                  >
                    <Save size={18} className="group-hover:scale-110 transition-transform" />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
            
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Settings

