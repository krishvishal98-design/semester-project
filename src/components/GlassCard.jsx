import React from 'react'
import { motion } from 'framer-motion'
import './GlassCard.css'

const GlassCard = ({ children, title, subtitle, className = "" }) => {
  return (
    <motion.div 
      className={`glass-card ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {(title || subtitle) && (
        <div className="card-header">
          {title && <h3>{title}</h3>}
          {subtitle && <p className="subtitle">{subtitle}</p>}
        </div>
      )}
      <div className="card-body">
        {children}
      </div>
    </motion.div>
  )
}

export default GlassCard
