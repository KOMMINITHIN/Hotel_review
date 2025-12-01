// LoginPage.jsx
import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Hotel, Star, MessageSquare, TrendingUp, Shield, Sparkles, Award, Clock, Users } from 'lucide-react';
import HotelReview from './HotelReview';
import SignUpPage from './SignUp';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loggedInEmail, setLoggedInEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 900);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Handle responsive
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 900);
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
    charcoal: '#1a1a2e',
  };

  // Luxury hotel background image
  const hotelBgImage = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80';

  const handleLogin = async (e) => {
    if (e && e.preventDefault) e.preventDefault();

    if (!email || !password) {
      setMessageType('error');
      setMessage('Please enter both email and password');
      return;
    }

    setIsLoading(true);
    setMessage('');
    setMessageType('');

    try {
      const response = await fetch('http://localhost:8000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        setMessageType('success');
        setMessage(data.message);
        setLoggedInEmail(email);
        setTimeout(() => setIsLoggedIn(true), 500);
      } else {
        if (response.status === 404) {
          setMessageType('error');
          setMessage('Account not found. Please sign up first.');
          setTimeout(() => setShowSignUp(true), 1500);
        } else if (response.status === 401) {
          setMessageType('error');
          setMessage('Incorrect password. Please try again.');
        } else {
          setMessageType('error');
          setMessage(data.detail || 'Login failed. Please try again.');
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      setMessageType('error');
      setMessage('Failed to connect to server. Please ensure backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoggedInEmail('');
    setEmail('');
    setPassword('');
    setRememberMe(false);
    setMessage('');
    setMessageType('');
  };

  const handleSignUpSuccess = (userEmail) => {
    setLoggedInEmail(userEmail);
    setEmail(userEmail);
    setShowSignUp(false);
    setIsLoggedIn(true);
    setMessageType('success');
    setMessage('Account created and logged in.');
  };

  if (showSignUp) {
    return <SignUpPage onBackToLogin={() => setShowSignUp(false)} onSignUpSuccess={handleSignUpSuccess} />;
  }

  if (isLoggedIn) {
    return <HotelReview onLogout={handleLogout} userEmail={loggedInEmail} />;
  }

  // Responsive styles
  const containerStyle = {
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    width: '100vw',
    minHeight: '100vh',
    margin: 0,
    padding: 0,
    backgroundColor: theme.cream,
    overflowX: 'hidden',
  };

  const formPanelStyle = {
    flex: isMobile ? 'none' : 1,
    backgroundColor: theme.white,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: isMobile ? '2rem 1.5rem' : '3rem',
    boxSizing: 'border-box',
    minHeight: isMobile ? 'auto' : '100vh',
    order: isMobile ? 2 : 1,
  };

  const brandPanelStyle = {
    flex: isMobile ? 'none' : 1,
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: isMobile ? '3rem 1.5rem' : '4rem',
    minHeight: isMobile ? '40vh' : '100vh',
    overflow: 'hidden',
    order: isMobile ? 1 : 2,
  };

  return (
    <div style={containerStyle}>
      {/* Left Panel - Login Form */}
      <div style={formPanelStyle}>
        <div style={{ 
          width: '100%', 
          maxWidth: '420px',
          animation: 'fadeInUp 0.8s ease forwards',
        }}>
          {/* Logo Section */}
          <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '14px',
              marginBottom: '1.5rem',
            }}>
              <div style={{
                width: '56px',
                height: '56px',
                background: `linear-gradient(135deg, ${theme.gold} 0%, ${theme.goldDark} 100%)`,
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 25px rgba(212, 175, 55, 0.35)',
                animation: 'float 4s ease-in-out infinite',
              }}>
                <Hotel size={30} color={theme.white} />
              </div>
              <div>
                <span style={{ 
                  fontSize: '2rem', 
                  fontWeight: '700', 
                  color: theme.navy,
                  fontFamily: "'Playfair Display', serif",
                  letterSpacing: '-1px',
                  display: 'block',
                }}>
                  LuxeStay
                </span>
                <span style={{
                  fontSize: '0.7rem',
                  color: theme.gold,
                  textTransform: 'uppercase',
                  letterSpacing: '3px',
                  fontWeight: '600',
                }}>
                  Review Intelligence
                </span>
              </div>
            </div>

            {/* Star Rating */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginBottom: '1.5rem' }}>
              {[1, 2, 3, 4, 5].map((star, i) => (
                <Star 
                  key={star} 
                  size={20} 
                  fill={theme.gold} 
                  color={theme.gold}
                  style={{ 
                    animation: `fadeInUp 0.5s ease forwards`,
                    animationDelay: `${i * 0.1}s`,
                    opacity: 0,
                  }}
                />
              ))}
            </div>

            <h1 style={{
              fontSize: isMobile ? '1.8rem' : '2.2rem',
              fontWeight: '700',
              color: theme.navy,
              marginBottom: '0.5rem',
              fontFamily: "'Playfair Display', serif",
            }}>
              Welcome Back
            </h1>

            <p style={{ 
              color: '#64748b', 
              fontSize: '1rem',
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic',
              fontSize: '1.1rem',
            }}>
              Sign in to continue your journey
            </p>
          </div>

          {/* Email Input */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.8rem',
              fontWeight: '600',
              color: theme.navy,
              marginBottom: '0.5rem',
              textTransform: 'uppercase',
              letterSpacing: '1px',
            }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (message) setMessage(''); }}
              placeholder="guest@luxestay.com"
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '1rem 1.25rem',
                border: '2px solid #e2e8f0',
                borderRadius: '14px',
                fontSize: '1rem',
                outline: 'none',
                boxSizing: 'border-box',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                backgroundColor: theme.white,
                color: theme.navy,
                fontFamily: "'Montserrat', sans-serif",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = theme.gold;
                e.target.style.boxShadow = '0 0 0 4px rgba(212, 175, 55, 0.12)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.boxShadow = 'none';
                e.target.style.transform = 'translateY(0)';
              }}
            />
          </div>

          {/* Password Input */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.8rem',
              fontWeight: '600',
              color: theme.navy,
              marginBottom: '0.5rem',
              textTransform: 'uppercase',
              letterSpacing: '1px',
            }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); if (message) setMessage(''); }}
                placeholder="••••••••"
                disabled={isLoading}
                style={{
                  width: '100%',
                  padding: '1rem 3.5rem 1rem 1.25rem',
                  border: '2px solid #e2e8f0',
                  borderRadius: '14px',
                  fontSize: '1rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  backgroundColor: theme.white,
                  color: theme.navy,
                  fontFamily: "'Montserrat', sans-serif",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = theme.gold;
                  e.target.style.boxShadow = '0 0 0 4px rgba(212, 175, 55, 0.12)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.boxShadow = 'none';
                  e.target.style.transform = 'translateY(0)';
                }}
                onKeyPress={(e) => { if (e.key === 'Enter') handleLogin(e); }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#94a3b8',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                  transition: 'all 0.2s ease',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.color = theme.gold;
                  e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.color = '#94a3b8';
                  e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                }}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Remember & Forgot */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.5rem',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}>
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              cursor: 'pointer',
              fontSize: '0.9rem',
            }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ 
                  width: '18px', 
                  height: '18px', 
                  accentColor: theme.gold,
                  cursor: 'pointer',
                }}
              />
              <span style={{ color: '#64748b' }}>Remember me</span>
            </label>
            <a 
              href="#" 
              style={{ 
                fontSize: '0.9rem', 
                color: theme.gold, 
                fontWeight: '600',
                transition: 'all 0.2s ease',
              }}
              onMouseOver={(e) => e.target.style.color = theme.goldDark}
              onMouseOut={(e) => e.target.style.color = theme.gold}
            >
              Forgot Password?
            </a>
          </div>

          {/* Message */}
          {message && (
            <div style={{
              marginBottom: '1.25rem',
              padding: '1rem',
              borderRadius: '12px',
              backgroundColor: messageType === 'error' ? '#fef2f2' : '#f0fdf4',
              color: messageType === 'error' ? '#dc2626' : '#16a34a',
              border: `1px solid ${messageType === 'error' ? '#fecaca' : '#bbf7d0'}`,
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              animation: 'fadeInUp 0.3s ease',
            }}>
              <Shield size={18} />
              {message}
            </div>
          )}

          {/* Sign In Button */}
          <button
            onClick={handleLogin}
            disabled={isLoading}
            style={{
              width: '100%',
              background: isLoading ? '#94a3b8' : `linear-gradient(135deg, ${theme.gold} 0%, ${theme.goldDark} 100%)`,
              color: isLoading ? '#fff' : theme.navy,
              padding: '1.1rem',
              borderRadius: '14px',
              fontWeight: '700',
              fontSize: '1rem',
              border: 'none',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              marginBottom: '1.5rem',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: isLoading ? 'none' : '0 8px 25px rgba(212, 175, 55, 0.4)',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
            }}
            onMouseOver={(e) => {
              if (!isLoading) {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 12px 35px rgba(212, 175, 55, 0.5)';
              }
            }}
            onMouseOut={(e) => {
              if (!isLoading) {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(212, 175, 55, 0.4)';
              }
            }}
          >
            {isLoading ? (
              <>
                <div style={{
                  width: '20px',
                  height: '20px',
                  border: '3px solid rgba(255,255,255,0.3)',
                  borderTop: '3px solid white',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                }} />
                Signing in...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Sign In
              </>
            )}
          </button>

          {/* Divider */}
          <div style={{ position: 'relative', marginBottom: '1.5rem', textAlign: 'center' }}>
            <div style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: '50%',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, #e2e8f0, transparent)',
            }} />
            <span style={{
              position: 'relative',
              backgroundColor: theme.white,
              padding: '0 1.5rem',
              color: '#94a3b8',
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '2px',
            }}>or</span>
          </div>

          {/* Google Button */}
          <button
            type="button"
            disabled={isLoading}
            style={{
              width: '100%',
              border: '2px solid #e2e8f0',
              padding: '0.9rem',
              borderRadius: '14px',
              fontWeight: '600',
              fontSize: '0.95rem',
              backgroundColor: theme.white,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              transition: 'all 0.3s ease',
              color: '#64748b',
              marginBottom: '1.5rem',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = theme.gold;
              e.currentTarget.style.backgroundColor = theme.cream;
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = '#e2e8f0';
              e.currentTarget.style.backgroundColor = theme.white;
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          {/* Sign Up Link */}
          <p style={{ 
            textAlign: 'center', 
            color: '#64748b',
            fontSize: '0.95rem',
          }}>
            Don't have an account?{' '}
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); setShowSignUp(true); }}
              style={{ 
                color: theme.gold, 
                fontWeight: '700',
                transition: 'all 0.2s ease',
              }}
              onMouseOver={(e) => {
                e.target.style.color = theme.goldDark;
                e.target.style.textDecoration = 'underline';
              }}
              onMouseOut={(e) => {
                e.target.style.color = theme.gold;
                e.target.style.textDecoration = 'none';
              }}
            >
              Create Account
            </a>
          </p>
        </div>
      </div>

      {/* Right Panel - Hero Image & Branding */}
      <div style={brandPanelStyle}>
        {/* Background Image */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${hotelBgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.4)',
        }} />

        {/* Gradient Overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(135deg, ${theme.navyDark}ee 0%, ${theme.navy}dd 50%, ${theme.navyDark}ee 100%)`,
        }} />

        {/* Decorative Elements */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          right: '-10%',
          width: '50%',
          height: '50%',
          background: `radial-gradient(circle, ${theme.gold}25 0%, transparent 70%)`,
          borderRadius: '50%',
          animation: 'float 6s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-15%',
          left: '-10%',
          width: '60%',
          height: '60%',
          background: `radial-gradient(circle, ${theme.gold}15 0%, transparent 70%)`,
          borderRadius: '50%',
          animation: 'float 8s ease-in-out infinite reverse',
        }} />

        {/* Gold Accent Line */}
        {!isMobile && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '4px',
            height: '100%',
            background: `linear-gradient(180deg, transparent 0%, ${theme.gold} 20%, ${theme.gold} 80%, transparent 100%)`,
          }} />
        )}

        {/* Content */}
        <div style={{ 
          textAlign: 'center', 
          color: theme.white, 
          position: 'relative', 
          zIndex: 1, 
          maxWidth: '550px',
          padding: isMobile ? '0' : '2rem',
        }}>
          {/* Stars */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '10px', 
            marginBottom: '2rem',
          }}>
            {[1, 2, 3, 4, 5].map((star, i) => (
              <Star 
                key={star} 
                size={isMobile ? 20 : 28} 
                fill={theme.gold} 
                color={theme.gold}
                style={{ 
                  animation: 'pulse 2s ease-in-out infinite',
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
          </div>

          <h2 style={{ 
            fontSize: isMobile ? '1.8rem' : '3rem', 
            fontWeight: '700', 
            marginBottom: '1rem', 
            lineHeight: '1.1',
            fontFamily: "'Playfair Display', serif",
          }}>
            AI-Powered
            <br />
            <span style={{ 
              background: `linear-gradient(135deg, ${theme.gold} 0%, ${theme.goldLight} 50%, ${theme.gold} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Review Intelligence
            </span>
          </h2>

          <p style={{ 
            fontSize: isMobile ? '1rem' : '1.2rem', 
            opacity: 0.9, 
            marginBottom: '2.5rem',
            lineHeight: '1.8',
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: 'italic',
          }}>
            Transform guest feedback into actionable insights with our 
            advanced sentiment analysis technology.
          </p>

          {/* Feature Cards */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: '1rem',
          }}>
            {[
              { icon: MessageSquare, title: 'Sentiment Detection', desc: 'Real-time analysis' },
              { icon: TrendingUp, title: 'Business Insights', desc: 'Data-driven decisions' },
              { icon: Award, title: 'Aspect Analysis', desc: 'Cleanliness, Staff, Food' },
              { icon: Clock, title: 'Instant Results', desc: 'Under 1 second' },
            ].map((feature, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1rem 1.25rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  border: '1px solid rgba(212, 175, 55, 0.25)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  cursor: 'default',
                  animation: 'fadeInUp 0.6s ease forwards',
                  animationDelay: `${index * 0.15}s`,
                  opacity: 0,
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.borderColor = theme.gold;
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.25)';
                }}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  background: `linear-gradient(135deg, ${theme.gold} 0%, ${theme.goldDark} 100%)`,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <feature.icon size={24} color={theme.navy} />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <p style={{ fontWeight: '600', fontSize: '0.95rem', margin: 0 }}>{feature.title}</p>
                  <p style={{ opacity: 0.7, fontSize: '0.8rem', margin: 0 }}>{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          {!isMobile && (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '3rem',
              marginTop: '3rem',
              paddingTop: '2rem',
              borderTop: `1px solid rgba(212, 175, 55, 0.3)`,
            }}>
              {[
                { value: '99%', label: 'Accuracy' },
                { value: '10K+', label: 'Reviews Analyzed' },
                { value: '<1s', label: 'Response Time' },
              ].map((stat, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <p style={{ 
                    fontSize: '2rem', 
                    fontWeight: '700', 
                    color: theme.gold,
                    fontFamily: "'Playfair Display', serif",
                    margin: 0,
                  }}>
                    {stat.value}
                  </p>
                  <p style={{ 
                    fontSize: '0.8rem', 
                    opacity: 0.7, 
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    margin: 0,
                  }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
