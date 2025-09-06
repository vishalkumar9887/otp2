import React, { useState, useRef, useEffect } from 'react';
import './EmailVerification.css';
import illustration from "../assets/image.png";   // ✅ illustration image (left side)

const EmailVerification = () => {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);
  const [timer, setTimer] = useState(30);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [error, setError] = useState("");

  const userEmail = "vishal@gmail.com"; 

  const maskEmail = (email) => {
    const [name, domain] = email.split('@');
    if (name.length <= 2) return name[0] + "****@" + domain;
    return name[0] + "****" + name[name.length - 1] + "@" + domain;
  };

  const handleChange = (index, value) => {
    if (/^[0-9]?$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);
      setError("");
      if (value && index < 5) inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (/^\d+$/.test(pastedData)) {
      const newCode = pastedData.split('');
      setCode(newCode);
      const nextIndex = Math.min(pastedData.length, 5);
      inputRefs.current[nextIndex].focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const verificationCode = code.join('');
    if (verificationCode.length === 6) {
      console.log('Verification code:', verificationCode);
      setError(""); 
    } else {
      setError("Please enter a valid 6-digit code.");
    }
  };

  const handleResend = () => {
    console.log('Resending code...');
    setTimer(30);
    setResendDisabled(true);
  };

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setResendDisabled(false);
    }
  }, [timer]);

  return (
    <div className="verification-wrapper">
      
      {/* ✅ Top Navbar */}
      
        <h2 className="logo-text">Phaton</h2>
      

      <div className="verification-container">
        
        {/* Left Illustration */}
        <div className="illustration">
          <img 
            src={illustration}   
            alt="Illustration" 
            className="illustration"
          />
        </div>

        {/* Right Form Section */}
        <div className="form-section">
          <div className="form-container">
            <h1>Check your email</h1>
            <p>We have sent a 6-digit verification code to</p>
            <p className="email-address">{maskEmail(userEmail)}</p>
            
            <form onSubmit={handleSubmit}>
              <div className="code-inputs">
                {code.map((digit, index) => (
                  <input
                    key={index}
                    type="tel"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    ref={(el) => (inputRefs.current[index] = el)}
                    className="code-input"
                    autoFocus={index === 0}
                  />
                ))}
              </div>
              {error && <p className="error-message">{error}</p>}
              <button type="submit" className="verify-button">Verify Code</button>
            </form>
            
            <div className="resend-section">
              <p>Didn't receive the code?</p>
              <button 
                onClick={handleResend} 
                disabled={resendDisabled}
                className="resend-button"
              >
                {resendDisabled ? `Resend code (${timer}s)` : "Resend code"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailVerification;
