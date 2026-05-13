import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Zap, 
  Layers, 
  MessageSquare,
  Trash2,
  Copy,
  ThumbsUp,
  ThumbsDown,
  Command
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const AIAssistant = () => {
  const { user } = useAuth();
  const { tasks, projects } = useApp();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      content: `Hello ${user?.name || 'there'}! I'm your Flowqit AI assistant. I've analyzed your workspace with ${projects.length} projects and ${tasks.length} tasks. How can I help you today?`,
      id: 1
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input, id: Date.now() };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    try {
      const baseUrl = '/api';
      console.log('AI Request to:', `${baseUrl}/ai/chat`);
      
      const response = await fetch(`${baseUrl}/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: currentInput,
          history: messages.slice(-10).map(m => ({ role: m.role, content: m.content })),
          context: {
            user: { name: user?.name, email: user?.email },
            projects: projects.map(p => ({ name: p.name, description: p.description, status: p.status })),
            tasks: tasks.map(t => ({ title: t.title, status: t.status, priority: t.priority, category: t.category, dueDate: t.dueDate }))
          }
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const assistantMessage = { 
          role: 'assistant', 
          content: data.text,
          id: Date.now() + 1
        };
        setMessages(prev => [...prev, assistantMessage]);
      } else {
        throw new Error(data.message || `Server Error (${response.status})`);
      }
    } catch (error) {
      console.error('AI Chat Error:', error);
      const errorMessage = {
        role: 'assistant',
        content: `Connection Error: ${error.message}. Please ensure the backend server is running on port 5000.`,
        id: Date.now() + 1,
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto h-[calc(100vh-120px)] flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold font-['Space_Grotesk'] text-gradient mb-2 flex items-center gap-3">
            <Bot size={32} className="text-blue-500" />
            Flowqit AI
          </h1>
          <p className="text-slate-400">Collaborate with our advanced intelligence to ship faster.</p>
        </div>
        <button 
          onClick={() => {
            setMessages([{ 
              role: 'assistant', 
              content: "Chat cleared. How else can I help you?",
              id: Date.now()
            }]);
            toast.success('Chat history cleared');
          }}
          className="btn-secondary flex items-center gap-2 text-red-400 hover:bg-red-500/10"
        >
          <Trash2 size={18} />
          <span>Clear Chat</span>
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 glass-card border-white/5 overflow-hidden flex flex-col relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-cyan-600"></div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar">
          {messages.map((msg) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-lg ${
                msg.role === 'assistant' 
                ? 'bg-blue-600 text-white blue-glow' 
                : 'bg-white/10 text-slate-400'
              }`}>
                {msg.role === 'assistant' ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className={`max-w-[80%] space-y-2`}>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'assistant' 
                  ? 'bg-white/5 border border-white/10 text-slate-200' 
                  : 'bg-blue-600 text-white font-medium'
                }`}>
                  {msg.content}
                </div>
                {msg.role === 'assistant' && (
                  <div className="flex items-center gap-3 ml-2">
                    <button className="text-slate-600 hover:text-white transition-colors"><Copy size={14} /></button>
                    <button className="text-slate-600 hover:text-white transition-colors"><ThumbsUp size={14} /></button>
                    <button className="text-slate-600 hover:text-white transition-colors"><ThumbsDown size={14} /></button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
          
          {isTyping && (
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center blue-glow">
                <Bot size={20} />
              </div>
              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 bg-black/40 border-t border-white/5">
          <form onSubmit={handleSend} className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-20 group-focus-within:opacity-40 transition duration-300"></div>
            <div className="relative flex items-center bg-[#0d0d0d] border border-white/10 rounded-2xl px-4 py-2">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-500 mr-2">
                <MessageSquare size={18} />
              </div>
              <input 
                type="text" 
                placeholder="Message AI Assistant..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder-slate-600 py-3"
              />
              <div className="flex items-center gap-2">
                <button type="button" className="p-2 text-slate-500 hover:text-white transition-colors">
                  <Command size={16} />
                </button>
                <button 
                  type="submit"
                  disabled={!input.trim()}
                  className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-all blue-glow"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </form>
          <p className="text-[10px] text-center text-slate-600 mt-4 uppercase tracking-widest font-bold">
            Flowqit AI may provide inaccurate information. Verify critical data.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AIAssistant
