import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Command, ArrowRight, Github, Chrome, Check, ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import axios from 'axios'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const { signup, googleLogin } = useAuth()
  const [isSuccess, setIsSuccess] = useState(false)
  const [isUsernameAvailable, setIsUsernameAvailable] = useState(null);
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);
  const navigate = useNavigate()

  const checkUsername = async (username) => {
    if (username.length < 3) {
      setIsUsernameAvailable(null);
      return;
    }
    setIsCheckingUsername(true);
    try {
      const { data } = await axios.get(`/api/auth/check-username/${username}`);
      setIsUsernameAvailable(data.available);
    } catch (err) {
      console.error(err);
    } finally {
      setIsCheckingUsername(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault()
    if (!formData.name || !formData.username || !formData.email || !formData.password) {
      toast.error('Please fill in all required fields')
      return
    }
    if (isUsernameAvailable === false) {
      toast.error('Username is already taken')
      return
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }
    setIsLoading(true)
    
    try {
      await signup(formData.name, formData.username, formData.email, formData.password)
      setIsSuccess(true)
      toast.success('Account created successfully!')
      setTimeout(() => navigate('/dashboard'), 2000)
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Signup failed';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === 'username') {
      checkUsername(value);
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.8, staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  }

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#050505] px-4 py-12">
      {/* Background Orbs */}
      <div className="orb orb-blue opacity-20 -top-20 -right-20" />
      <div className="orb orb-cyan opacity-10 bottom-0 left-0" />
      <div className="bg-mesh" />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-[500px] z-10"
      >
        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-2xl border border-white/10 backdrop-blur-md">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center blue-glow">
              <Command size={22} className="text-white" />
            </div>
            <span className="font-['Space_Grotesk'] font-bold text-xl tracking-tight text-white">Flowqit OS</span>
          </div>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="glass-card p-8 md:p-10 relative overflow-hidden group border-blue-500/20"
        >
          <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-blue-600/10 rounded-full blur-[100px] group-hover:bg-blue-600/20 transition-all duration-700" />
          
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-blue-600/20 border border-blue-600/30 rounded-full flex items-center justify-center mx-auto mb-6 blue-glow">
                  <Check className="text-blue-500" size={40} />
                </div>
                <h2 className="text-3xl font-bold mb-4 text-gradient font-['Space_Grotesk']">Welcome aboard!</h2>
                <p className="text-slate-400">Your account has been created successfully. Redirecting you to your workspace...</p>
              </motion.div>
            ) : (
              <motion.div key="form" exit={{ opacity: 0, x: -20 }}>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold mb-2 text-gradient font-['Space_Grotesk']">Create account</h1>
                  <p className="text-slate-400 text-sm">Join the next generation of productivity</p>
                </div>

                <form onSubmit={handleSignup} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Full Name</label>
                      <input 
                        type="text" 
                        name="name"
                        placeholder="John Doe" 
                        value={formData.name}
                        onChange={handleChange}
                        className="premium-input"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1 flex justify-between">
                        <span>Username</span>
                        {isCheckingUsername && <span className="animate-spin text-blue-500">...</span>}
                      </label>
                      <div className="relative">
                        <input 
                          type="text" 
                          name="username"
                          placeholder="johndoe" 
                          value={formData.username}
                          onChange={handleChange}
                          className={`premium-input ${
                            isUsernameAvailable === true ? 'border-emerald-500/50 pr-10' : 
                            isUsernameAvailable === false ? 'border-red-500/50 pr-10' : ''
                          }`}
                          required
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                          {isUsernameAvailable === true && <CheckCircle2 size={16} className="text-emerald-500" />}
                          {isUsernameAvailable === false && <AlertCircle size={16} className="text-red-500" />}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      placeholder="name@company.com" 
                      value={formData.email}
                      onChange={handleChange}
                      className="premium-input"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Password</label>
                      <div className="relative">
                        <input 
                          type={showPassword ? "text" : "password"} 
                          name="password"
                          placeholder="••••••••" 
                          value={formData.password}
                          onChange={handleChange}
                          className="premium-input pr-12"
                          required
                        />
                        <button 
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 hover:text-white/40 transition-colors"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Confirm</label>
                      <input 
                        type={showPassword ? "text" : "password"} 
                        name="confirmPassword"
                        placeholder="••••••••" 
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="premium-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button 
                      type="submit" 
                      disabled={isLoading}
                      className="btn-primary w-full flex items-center justify-center gap-2 group/btn h-12"
                    >
                      {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          Create account
                          <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>

                  <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-white/5"></div>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-[#0d0d0d] px-4 text-slate-500 font-medium tracking-widest">Or join with</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      type="button"
                      onClick={() => googleLogin(() => navigate('/dashboard'))}
                      className="btn-secondary flex items-center justify-center gap-3 py-3"
                    >
                      <Chrome size={18} />
                      <span className="text-sm">Google</span>
                    </button>
                    <button 
                      type="button"
                      className="btn-secondary flex items-center justify-center gap-3 py-3"
                    >
                      <Github size={18} />
                      <span className="text-sm">Github</span>
                    </button>
                  </div>
                </form>

                <div className="mt-10 text-center">
                  <p className="text-slate-400 text-sm">
                    Already have an account?{' '}
                    <Link to="/login" className="text-blue-400 font-bold hover:text-blue-300 transition-colors underline-offset-4">Sign in</Link>
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="mt-8 flex items-center justify-center gap-2 text-slate-500 text-[10px] uppercase tracking-widest"
        >
          <ShieldCheck size={14} className="text-blue-500" />
          <span>Enterprise-grade security standards</span>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Signup
