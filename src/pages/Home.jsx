import React from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { 
  ArrowRight, 
  Sparkles, 
  Zap, 
  Shield, 
  Bot, 
  LayoutDashboard, 
  ChevronRight,
  Command,
  CheckCircle2
} from 'lucide-react'
import toast from 'react-hot-toast'

const Home = () => {
  const navigate = useNavigate();


  const handleLearnMore = () => {
    toast('Redirecting to documentation...', { icon: '📚' });
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050505]">
      {/* Background Elements */}
      <div className="bg-mesh" />
      <div className="orb orb-blue opacity-20 -top-40 -left-40" />
      <div className="orb orb-cyan opacity-20 top-1/4 -right-40" />
      
      {/* Navbar (Landing) */}
      <nav className="fixed top-0 left-0 w-full h-20 flex items-center justify-between px-8 md:px-20 z-50 bg-[#050505]/50 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center blue-glow">
            <Command size={22} className="text-white" />
          </div>
          <span className="font-['Space_Grotesk'] font-bold text-xl tracking-tight">Flowqit <span className="text-blue-500">OS</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Features</a>
          <a href="#solutions" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Solutions</a>
          <a href="#pricing" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Pricing</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-bold text-slate-400 hover:text-white transition-colors px-4 py-2">Sign In</Link>
          <Link to="/signup" className="btn-primary py-2.5 px-6 text-sm">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-sm font-bold mb-8"
          >
            <Sparkles size={16} />
            <span>AI-Powered Productivity is Here</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black font-['Space_Grotesk'] leading-tight mb-8"
          >
            The Future of <br />
            <span className="text-gradient">Intelligent Work.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 leading-relaxed mb-12"
          >
            Streamline your projects, tasks, and team collaboration with our 
            next-generation AI platform. Built for the modern 2026 workforce.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/signup" className="btn-primary px-10 py-4 text-lg flex items-center gap-3 group">
              Start Building Free
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>

          </motion.div>
        </div>

        {/* Hero Image / Dashboard Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="mt-24 max-w-6xl mx-auto relative group"
        >
          <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-[32px] blur-2xl opacity-20 group-hover:opacity-30 transition duration-1000"></div>
          <div className="relative rounded-3xl border border-white/10 bg-[#0d0d0d] overflow-hidden shadow-2xl">
            <div className="h-10 bg-white/5 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
              <div className="flex-1 flex justify-center">
                <div className="bg-white/5 px-10 py-1 rounded-md text-[10px] text-slate-500 border border-white/5">
                  app.flowqit.com/dashboard
                </div>
              </div>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=2000" 
              alt="Dashboard Preview" 
              className="w-full opacity-80"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent"></div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-8 bg-[#050505] relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold font-['Space_Grotesk'] mb-6">Built for High-Performance Teams</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Everything you need to ship faster and smarter, powered by advanced machine learning.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: 'AI Task Automation', 
                desc: 'Let AI handle the boring stuff. Auto-categorize, prioritize, and assign tasks with 99% accuracy.', 
                icon: <Bot className="text-blue-500" /> 
              },
              { 
                title: 'Real-time Insights', 
                desc: 'Deep analytics that predict bottlenecks before they happen. Stay 3 steps ahead of every project.', 
                icon: <Zap className="text-blue-500" /> 
              },
              { 
                title: 'Enterprise Security', 
                desc: 'End-to-end encryption for every message and file. Your data belongs to you, and no one else.', 
                icon: <Shield className="text-blue-500" /> 
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="glass-card p-10 border-white/5"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-600/10 flex items-center justify-center mb-8 border border-blue-500/20">
                  {React.cloneElement(feature.icon, { size: 32 })}
                </div>
                <h3 className="text-2xl font-bold font-['Space_Grotesk'] mb-4">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
                <button 
                  onClick={handleLearnMore}
                  className="mt-8 flex items-center gap-2 text-blue-400 font-bold hover:text-blue-300 transition-colors"
                >
                  Learn More
                  <ChevronRight size={18} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
          <div className="max-w-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <Command size={18} className="text-white" />
              </div>
              <span className="font-['Space_Grotesk'] font-bold text-lg tracking-tight">Flowqit <span className="text-blue-500">OS</span></span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-8">
              Building the next generation of productivity tools for the AI era. 
              Join 50,000+ teams worldwide.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            {[
              { 
                title: 'Product', 
                links: ['Features', 'Integrations', 'Enterprise'] 
              },
              { 
                title: 'Company', 
                links: ['About Us', 'Careers', 'Privacy Policy'] 
              },
              { 
                title: 'Support', 
                links: ['Help Center', 'API Docs', 'Contact'] 
              }
            ].map((col, i) => (
              <div key={i}>
                <h4 className="font-bold mb-6">{col.title}</h4>
                <ul className="space-y-4 text-sm text-slate-500">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <button 
                        onClick={() => toast(`Coming soon: ${link}`)}
                        className="hover:text-blue-500 transition-colors"
                      >
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600">
          <p>© 2026 Flowqit OS. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {['Twitter', 'LinkedIn', 'GitHub'].map(social => (
              <button 
                key={social}
                onClick={() => toast(`Opening ${social}...`)}
                className="hover:text-white transition-colors"
              >
                {social}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home
