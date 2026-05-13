import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';

const GoogleLoginModal = ({ isOpen, onClose, onLogin }) => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('password123');

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setEmail('');
      setIsLoading(false);
      setShowPassword(false);
    }
  }, [isOpen]);

  const handleNext = () => {
    if (!email) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
    }, 1000);
  };

  const handleFinal = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin({
        name: email.split('@')[0],
        email: email,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
      });
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="google-modal-overlay">
          <motion.div 
            className="google-modal"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
          >
            <div className="google-modal-header">
              <img src="https://www.gstatic.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" alt="Google" height="24" />
              <button onClick={onClose} className="close-btn"><X size={20} /></button>
            </div>

            <div className="google-modal-content">
              {step === 1 ? (
                <>
                  <h2>Sign in</h2>
                  <p>to continue to Flowqit OS</p>
                  
                  <div className="google-input-group">
                    <input 
                      type="email" 
                      placeholder="Email or phone" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoFocus
                    />
                    <a href="#" className="forgot-email">Forgot email?</a>
                  </div>

                  <div className="guest-info">
                    Not your computer? Use Guest mode to sign in privately. <a href="#">Learn more</a>
                  </div>

                  <div className="google-modal-footer">
                    <button className="create-account-btn">Create account</button>
                    <button className="next-btn" onClick={handleNext} disabled={isLoading}>
                      {isLoading ? "..." : "Next"}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="user-identity">
                    <div className="user-icon">
                      {email[0].toUpperCase()}
                    </div>
                    <div className="user-details">
                      <h3>Welcome</h3>
                      <p>{email}</p>
                    </div>
                  </div>

                  <div className="google-input-group">
                    <input 
                      type={showPassword ? "text" : "password"} 
                      placeholder="Enter your password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoFocus
                    />
                    <div className="show-password">
                      <input 
                        type="checkbox" 
                        id="show-pass" 
                        checked={showPassword}
                        onChange={() => setShowPassword(!showPassword)}
                      />
                      <label htmlFor="show-pass">Show password</label>
                    </div>
                  </div>

                  <div className="google-modal-footer">
                    <button className="forgot-pass-btn">Forgot password?</button>
                    <button className="next-btn" onClick={handleFinal} disabled={isLoading}>
                      {isLoading ? "..." : "Next"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </motion.div>

          <style>{`
            .google-modal-overlay {
              position: fixed;
              top: 0;
              left: 0;
              width: 100%;
              height: 100%;
              background: rgba(0, 0, 0, 0.5);
              display: flex;
              align-items: center;
              justify-content: center;
              z-index: 9999;
            }
            .google-modal {
              background: white;
              width: 450px;
              border-radius: 8px;
              padding: 36px 40px;
              box-shadow: 0 12px 24px rgba(0,0,0,0.2);
              color: #202124;
              font-family: 'Roboto', arial, sans-serif;
            }
            .google-modal-header {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 24px;
            }
            .close-btn {
              background: none;
              border: none;
              color: #5f6368;
              cursor: pointer;
            }
            .google-modal-content h2 {
              font-size: 24px;
              font-weight: 400;
              margin-bottom: 8px;
              text-align: center;
            }
            .google-modal-content p {
              text-align: center;
              margin-bottom: 32px;
              color: #202124;
            }
            .google-input-group {
              margin-bottom: 24px;
            }
            .google-input-group input {
              width: 100%;
              padding: 13px 15px;
              border: 1px solid #dadce0;
              border-radius: 4px;
              font-size: 16px;
              color: #202124;
            }
            .google-input-group input:focus {
              outline: none;
              border: 2px solid #1a73e8;
              padding: 12px 14px;
            }
            .forgot-email, .create-account-btn, .forgot-pass-btn {
              color: #1a73e8;
              font-weight: 500;
              font-size: 14px;
              background: none;
              border: none;
              cursor: pointer;
              padding: 0;
              margin-top: 8px;
              text-decoration: none;
            }
            .guest-info {
              font-size: 14px;
              color: #5f6368;
              line-height: 1.4;
              margin-bottom: 40px;
            }
            .guest-info a {
              color: #1a73e8;
              text-decoration: none;
            }
            .google-modal-footer {
              display: flex;
              justify-content: space-between;
              align-items: center;
            }
            .next-btn {
              background: #1a73e8;
              color: white;
              border: none;
              padding: 10px 24px;
              border-radius: 4px;
              font-weight: 500;
              cursor: pointer;
            }
            .next-btn:disabled {
              opacity: 0.7;
              cursor: wait;
            }
            .user-identity {
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 12px;
              border: 1px solid #dadce0;
              border-radius: 20px;
              padding: 4px 12px;
              width: fit-content;
              margin: 0 auto 24px;
            }
            .user-icon {
              width: 20px;
              height: 20px;
              background: #1a73e8;
              color: white;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 12px;
            }
            .user-details p {
              margin: 0;
              font-size: 14px;
              color: #3c4043;
            }
            .show-password {
              display: flex;
              align-items: center;
              gap: 12px;
              margin-top: 16px;
              font-size: 14px;
              color: #202124;
              cursor: pointer;
              user-select: none;
            }
            .show-password input {
              width: 18px;
              height: 18px;
              cursor: pointer;
            }
          `}</style>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GoogleLoginModal;
