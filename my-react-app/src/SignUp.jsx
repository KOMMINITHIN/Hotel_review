import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Hotel, Star, UserPlus, Shield, CheckCircle, Award, Users, TrendingUp } from 'lucide-react';

export default function SignUpPage({ onBackToLogin, onSignUpSuccess }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth >= 768 && window.innerWidth < 1024);

  // Handle responsive breakpoints
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Theme colors
  const theme = {
    gold: '#D4AF37',
    goldLight: '#F4E4BA',
    goldDark: '#B8960C',
    navy: '#1a365d',
    navyLight: '#2c5282',
    navyDark: '#0f2744',
    cream: '#FFFEF7',
    white: '#FFFFFF',
  };

  const handleSignUp = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    
    if (password !== confirmPassword) {
      setMessageType('error');
      setMessage('Passwords do not match!');
      return;
    }

    if (!fullName || !email || !password) {
      setMessageType('error');
      setMessage('Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      setMessageType('error');
      setMessage('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch('http://localhost:8000/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        setMessageType('success');
        setMessage(data.message);
        // Call the success callback with the email
        setTimeout(() => {
          if (onSignUpSuccess) onSignUpSuccess(email);
        }, 1000);
      } else {
        setMessageType('error');
        setMessage(data.detail || 'Sign up failed. Please try again.');
      }
    } catch (error) {
      console.error('Sign up error:', error);
      setMessageType('error');
      setMessage('Failed to connect to server. Please make sure the backend is running on http://localhost:8000');
    } finally {
      setIsLoading(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '1rem 1.25rem',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '1rem',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'all 0.3s ease',
    backgroundColor: theme.white,
    color: theme.navy,
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.9rem',
    fontWeight: '600',
    color: theme.navy,
    marginBottom: '0.5rem',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        width: '100vw',
        minHeight: '100vh',
        margin: 0,
        padding: 0,
        backgroundColor: theme.cream,
        alignItems: 'stretch',
        overflowX: 'hidden',
      }}
    >
      {/* Background Hero Section - Shows on top for mobile */}
      {isMobile && (
        <div
          style={{
            width: '100%',
            height: '200px',
            background: `linear-gradient(rgba(26, 54, 93, 0.85), rgba(15, 39, 68, 0.9)), url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
            position: 'relative',
          }}
        >
          <div style={{ textAlign: 'center', color: theme.white, zIndex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginBottom: '0.75rem' }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={14} fill={theme.gold} color={theme.gold} />
              ))}
            </div>
            <h2 style={{ 
              fontSize: '1.5rem', 
              fontWeight: '700', 
              marginBottom: '0.5rem',
              fontFamily: "'Playfair Display', serif",
            }}>
              Join <span style={{ color: theme.gold }}>LuxeStay</span>
            </h2>
            <p style={{ fontSize: '0.85rem', opacity: 0.9 }}>
              Premium Review Analytics Platform
            </p>
          </div>
        </div>
      )}

      {/* Left Side - Sign Up Form */}
      <div
        style={{
          flex: isMobile ? 'none' : 1,
          width: isMobile ? '100%' : 'auto',
          backgroundColor: isMobile ? 'transparent' : theme.white,
          background: isMobile 
            ? `linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,254,247,0.98) 100%)`
            : theme.white,
          backdropFilter: isMobile ? 'blur(20px)' : 'none',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: isMobile ? '2rem 1.5rem' : isTablet ? '2rem' : '3rem',
          boxSizing: 'border-box',
          position: 'relative',
          borderRadius: isMobile ? '24px 24px 0 0' : '0',
          marginTop: isMobile ? '-30px' : '0',
          zIndex: 2,
        }}
      >
        <div style={{ width: '100%', maxWidth: isMobile ? '100%' : '440px' }}>
          {/* Logo - Hidden on mobile since we show it in hero */}
          {!isMobile && (
            <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  marginBottom: '1.5rem',
                }}
              >
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    background: `linear-gradient(135deg, ${theme.gold} 0%, ${theme.goldDark} 100%)`,
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 15px rgba(212, 175, 55, 0.3)',
                  }}
                >
                  <Hotel size={28} color={theme.white} />
                </div>
                <span style={{ 
                  fontSize: '1.8rem', 
                  fontWeight: '700', 
                  color: theme.navy,
                  fontFamily: "'Playfair Display', serif",
                  letterSpacing: '-0.5px'
                }}>
                  LuxeStay
                </span>
              </div>

              {/* Star Rating Display */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginBottom: '1.5rem' }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={18} fill={theme.gold} color={theme.gold} />
                ))}
              </div>
            </div>
          )}

          <h1
            style={{
              fontSize: isMobile ? '1.75rem' : '2.2rem',
              fontWeight: '700',
              color: theme.navy,
              marginBottom: '0.5rem',
              lineHeight: '1.2',
              fontFamily: "'Playfair Display', serif",
              textAlign: 'center',
            }}
          >
            Create Account
          </h1>

          <p style={{ color: '#64748b', fontSize: isMobile ? '0.9rem' : '1rem', textAlign: 'center', marginBottom: '1.5rem' }}>
            Already have an account?{' '}
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                if (onBackToLogin) onBackToLogin();
              }}
              style={{ 
                color: theme.gold, 
                fontWeight: '600', 
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}
              onMouseOver={(e) => e.target.style.color = theme.goldDark}
              onMouseOut={(e) => e.target.style.color = theme.gold}
            >
              Sign In
            </a>
          </p>

          {/* Full Name Field */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={labelStyle}>Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (message) setMessage('');
              }}
              placeholder="John Doe"
              disabled={isLoading}
              style={{
                ...inputStyle,
                padding: isMobile ? '0.875rem 1rem' : '1rem 1.25rem',
                fontSize: isMobile ? '16px' : '1rem',
                opacity: isLoading ? 0.6 : 1
              }}
              onFocus={(e) => {
                e.target.style.borderColor = theme.gold;
                e.target.style.boxShadow = `0 0 0 4px rgba(212, 175, 55, 0.15)`;
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          {/* Email Field */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={labelStyle}>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (message) setMessage('');
              }}
              placeholder="guest@luxestay.com"
              disabled={isLoading}
              style={{
                ...inputStyle,
                padding: isMobile ? '0.875rem 1rem' : '1rem 1.25rem',
                fontSize: isMobile ? '16px' : '1rem',
                opacity: isLoading ? 0.6 : 1
              }}
              onFocus={(e) => {
                e.target.style.borderColor = theme.gold;
                e.target.style.boxShadow = `0 0 0 4px rgba(212, 175, 55, 0.15)`;
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          {/* Password Fields - Side by side on larger screens */}
          <div style={{ 
            display: 'flex', 
            flexDirection: isMobile ? 'column' : 'row',
            gap: '1rem',
            marginBottom: '1.25rem'
          }}>
            {/* Password Field */}
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (message) setMessage('');
                  }}
                  placeholder="••••••••"
                  disabled={isLoading}
                  style={{
                    ...inputStyle,
                    padding: isMobile ? '0.875rem 1rem' : '1rem 1.25rem',
                    paddingRight: '3.5rem',
                    fontSize: isMobile ? '16px' : '1rem',
                    opacity: isLoading ? 0.6 : 1
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = theme.gold;
                    e.target.style.boxShadow = `0 0 0 4px rgba(212, 175, 55, 0.15)`;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e2e8f0';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                  style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: '#94a3b8',
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    padding: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    transition: 'color 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.color = theme.gold}
                  onMouseOut={(e) => e.currentTarget.style.color = '#94a3b8'}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Confirm Password Field */}
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>Confirm Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (message) setMessage('');
                  }}
                  placeholder="••••••••"
                  disabled={isLoading}
                  style={{
                    ...inputStyle,
                    padding: isMobile ? '0.875rem 1rem' : '1rem 1.25rem',
                    paddingRight: '3.5rem',
                    fontSize: isMobile ? '16px' : '1rem',
                    opacity: isLoading ? 0.6 : 1
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = theme.gold;
                    e.target.style.boxShadow = `0 0 0 4px rgba(212, 175, 55, 0.15)`;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e2e8f0';
                    e.target.style.boxShadow = 'none';
                  }}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleSignUp(e);
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  disabled={isLoading}
                  style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: '#94a3b8',
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    padding: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    transition: 'color 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.color = theme.gold}
                  onMouseOut={(e) => e.currentTarget.style.color = '#94a3b8'}
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
          </div>

          {/* Message Display */}
          {message && (
            <div
              style={{
                marginBottom: "1.25rem",
                padding: "1rem 1.25rem",
                borderRadius: "12px",
                backgroundColor: messageType === "error" ? "#fef2f2" : "#f0fdf4",
                color: messageType === "error" ? "#dc2626" : "#16a34a",
                border: `1px solid ${messageType === "error" ? "#fecaca" : "#bbf7d0"}`,
                fontWeight: "500",
                fontSize: '0.95rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              {messageType === 'error' ? <Shield size={18} /> : <CheckCircle size={18} />}
              {message}
            </div>
          )}

          {/* Sign Up Button */}
          <button
            onClick={handleSignUp}
            disabled={isLoading}
            style={{
              width: '100%',
              background: isLoading ? '#94a3b8' : `linear-gradient(135deg, ${theme.gold} 0%, ${theme.goldDark} 100%)`,
              color: isLoading ? '#fff' : theme.navy,
              padding: isMobile ? '0.875rem' : '1rem',
              borderRadius: '12px',
              fontWeight: '700',
              fontSize: isMobile ? '1rem' : '1.1rem',
              border: 'none',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: isLoading ? 'none' : '0 4px 15px rgba(212, 175, 55, 0.4)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}
            onMouseOver={(e) => {
              if (!isLoading) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(212, 175, 55, 0.5)';
              }
            }}
            onMouseOut={(e) => {
              if (!isLoading) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(212, 175, 55, 0.4)';
              }
            }}
          >
            {isLoading ? 'Creating Account...' : (
              <>
                <UserPlus size={20} />
                Create Account
              </>
            )}
          </button>

          {/* Terms */}
          <p style={{
            marginTop: '1.25rem',
            fontSize: isMobile ? '0.8rem' : '0.85rem',
            color: '#94a3b8',
            textAlign: 'center',
            lineHeight: '1.6'
          }}>
            By signing up, you agree to our{' '}
            <a href="#" style={{ color: theme.gold, textDecoration: 'none' }}>Terms of Service</a>
            {' '}and{' '}
            <a href="#" style={{ color: theme.gold, textDecoration: 'none' }}>Privacy Policy</a>
          </p>

          {/* Quick benefits on mobile */}
          {isMobile && (
            <div style={{
              marginTop: '1.5rem',
              display: 'flex',
              justifyContent: 'center',
              gap: '1.5rem',
              flexWrap: 'wrap'
            }}>
              {[
                { icon: <Award size={16} color={theme.gold} />, text: 'AI Analysis' },
                { icon: <Users size={16} color={theme.gold} />, text: 'Free Trial' },
                { icon: <TrendingUp size={16} color={theme.gold} />, text: 'Insights' },
              ].map((item, i) => (
                <div key={i} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.35rem',
                  fontSize: '0.75rem',
                  color: theme.navy,
                  fontWeight: '500'
                }}>
                  {item.icon}
                  {item.text}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Side - Background/Branding - Hidden on mobile */}
      {!isMobile && (
        <div
          style={{
            flex: isTablet ? 0.8 : 1,
            background: `linear-gradient(135deg, rgba(26, 54, 93, 0.92) 0%, rgba(15, 39, 68, 0.95) 100%), url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: isTablet ? '2rem' : '4rem',
            position: 'relative',
            overflow: 'hidden',
            boxSizing: 'border-box',
          }}
        >
          {/* Decorative Elements */}
          <div
            style={{
              position: 'absolute',
              top: '-100px',
              right: '-100px',
              width: '400px',
              height: '400px',
              background: `radial-gradient(circle, ${theme.gold}20 0%, transparent 70%)`,
              borderRadius: '50%',
              animation: 'pulse 4s ease-in-out infinite',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '-150px',
              left: '-150px',
              width: '500px',
              height: '500px',
              background: `radial-gradient(circle, ${theme.gold}15 0%, transparent 70%)`,
              borderRadius: '50%',
              animation: 'pulse 5s ease-in-out infinite reverse',
            }}
          />

          {/* Gold accent line */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '4px',
            height: '100%',
            background: `linear-gradient(180deg, transparent 0%, ${theme.gold} 30%, ${theme.gold} 70%, transparent 100%)`,
          }} />

          <div style={{ textAlign: 'center', color: theme.white, position: 'relative', zIndex: 1, maxWidth: '500px' }}>
            {/* Stars decoration */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '2rem' }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={isTablet ? 20 : 24} fill={theme.gold} color={theme.gold} />
              ))}
            </div>

            <h2 style={{ 
              fontSize: isTablet ? '2rem' : '2.8rem', 
              fontWeight: '700', 
              marginBottom: '1rem', 
              lineHeight: '1.2',
              fontFamily: "'Playfair Display', serif",
            }}>
              Join Our
              <br />
              <span style={{ color: theme.gold }}>Premium Platform</span>
            </h2>

            <p style={{ 
              fontSize: isTablet ? '1rem' : '1.15rem', 
              opacity: 0.9, 
              marginBottom: '2.5rem',
              lineHeight: '1.7'
            }}>
              Start analyzing guest reviews with AI-powered sentiment detection and transform feedback into actionable insights.
            </p>

            {/* Benefits List */}
            <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { icon: <TrendingUp size={20} color={theme.gold} />, text: 'Unlimited Review Analysis' },
                { icon: <Award size={20} color={theme.gold} />, text: 'Real-time Sentiment Reports' },
                { icon: <Shield size={20} color={theme.gold} />, text: 'Secure Data Protection' },
              ].map((benefit, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: isTablet ? '0.75rem 1rem' : '1rem 1.5rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    borderRadius: '12px',
                    border: `1px solid rgba(212, 175, 55, 0.2)`,
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)';
                    e.currentTarget.style.transform = 'translateX(5px)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  {benefit.icon}
                  <span style={{ fontSize: isTablet ? '0.9rem' : '1rem', fontWeight: '500' }}>{benefit.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}