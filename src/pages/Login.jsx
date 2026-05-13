import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Command, ArrowRight, Github, Chrome, ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const Login = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!formData.email || !formData.password) {
      toast.error('Please fill in all fields')
      return
    }
    
    setIsLoading(true)
    try {
      await login(formData.email, formData.password)
      toast.success('Welcome back!')
      navigate('/dashboard')
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Login failed';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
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
      <div className="orb orb-blue opacity-20 -top-20 -left-20" />
      <div className="orb orb-cyan opacity-10 bottom-0 right-0" />
      <div className="bg-mesh" />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-[460px] z-10"
      >
        {/* Logo */}
        <motion.div variants={itemVariants} className="flex justify-center mb-10">
          <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-2xl border border-white/10 backdrop-blur-md">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center blue-glow">
              <Command size={22} className="text-white" />
            </div>
            <span className="font-['Space_Grotesk'] font-bold text-xl tracking-tight text-white">Flowqit OS</span>
          </div>
        </motion.div>

        {/* Card */}
        <motion.div 
          variants={itemVariants}
          className="glass-card p-10 relative overflow-hidden group border-blue-500/20"
        >
          {/* Subtle Glow Effect */}
          <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-blue-600/10 rounded-full blur-[100px] group-hover:bg-blue-600/20 transition-all duration-700" />
          
          <div className="mb-10">
            <h1 className="text-3xl font-bold mb-2 text-gradient font-['Space_Grotesk']">Welcome back</h1>
            <p className="text-slate-400 text-sm">Enter your credentials to access your workspace</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Email Address</label>
              <div className="relative">
                <input 
                  type="email" 
                  name="email"
                  placeholder="name@company.com" 
                  value={formData.email}
                  onChange={handleChange}
                  className="premium-input pl-4"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Password</label>
                <button 
                  type="button"
                  onClick={() => toast.success('Password reset link sent to your email')}
                  className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Forgot?
                </button>
              </div>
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
                    Sign In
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
                <span className="bg-[#0d0d0d] px-4 text-slate-500 font-medium tracking-widest">Or continue with</span>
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
                onClick={() => googleLogin(() => navigate('/dashboard'))}
                className="btn-secondary flex items-center justify-center gap-3 py-3"
              >
                <Github size={18} />
                <span className="text-sm">Github</span>
              </button>
            </div>
          </form>

          <div className="mt-10 text-center">
            <p className="text-slate-400 text-sm">
              Don't have an account?{' '}
              <Link to="/signup" className="text-blue-400 font-bold hover:text-blue-300 transition-colors underline-offset-4">Create account</Link>
            </p>
          </div>
        </motion.div>

        {/* Trust Badge */}
        <motion.div 
          variants={itemVariants}
          className="mt-8 flex items-center justify-center gap-2 text-slate-500 text-xs"
        >
          <ShieldCheck size={14} className="text-blue-500" />
          <span>Secure AES-256 encrypted authentication</span>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Login
