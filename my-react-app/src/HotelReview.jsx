// HotelReview.jsx - Professional Hotel Review Sentiment Analyzer
import React, { useState, useEffect } from 'react';
import { 
  Hotel, Send, LogOut, MessageSquare, ThumbsUp, ThumbsDown, 
  User, Utensils, Users, Wifi, MapPin, DollarSign, SprayCan, 
  Menu, X, Clock, BarChart3, Brain, Zap, Shield, 
  ChevronRight, ChevronLeft, History, PenLine, TrendingUp, CheckCircle,
  AlertCircle, RefreshCw, Sparkles, Award, Calendar, Eye,
  Building2, Coffee, Bed, Bath, Car, Waves, Dumbbell, UtensilsCrossed
} from 'lucide-react';

export default function HotelReview({ onLogout, userEmail }) {
  const [review, setReview] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth >= 768 && window.innerWidth < 1024);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [reviewHistory, setReviewHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [activeSection, setActiveSection] = useState('analyze'); // 'analyze', 'history', 'about'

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

  // Sample hotel images for visual appeal
  const hotelImages = {
    lobby: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    room: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    pool: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
    restaurant: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    spa: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
  };

  // Handle responsive breakpoints
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024);
      if (mobile) {
        setSidebarOpen(false);
        setSidebarCollapsed(false);
      } else {
        setSidebarOpen(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Fetch review history on mount
  useEffect(() => {
    fetchHistory();
  }, [userEmail]);

  const fetchHistory = async () => {
    setLoadingHistory(true);
    try {
      const response = await fetch('http://localhost:8000/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail })
      });
      if (response.ok) {
        const data = await response.json();
        setReviewHistory(data.reviews || []);
      }
    } catch (error) {
      console.error('Failed to fetch history:', error);
    } finally {
      setLoadingHistory(false);
    }
  };

  const handleSubmitReview = async () => {
    if (!review.trim()) {
      setMessageType('error');
      setMessage('Please write a review first!');
      return;
    }

    setIsSubmitting(true);
    setResult(null);
    setMessage('');
    setMessageType('');

    try {
      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail, text: review })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to analyze review');
      }

      const data = await response.json();
      setResult(data);
      setMessageType('success');
      setMessage('Analysis complete!');
      fetchHistory(); // Refresh history
    } catch (error) {
      setMessageType('error');
      setMessage(error.message || 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = () => {
    if (onLogout) onLogout();
  };

  // Sidebar width based on state
  const sidebarWidth = sidebarCollapsed ? '80px' : '280px';

  // Menu items for sections
  const menuItems = [
    { id: 'analyze', icon: PenLine, label: 'Write Review', desc: 'Analyze sentiment' },
    { id: 'history', icon: History, label: 'My Reviews', desc: `${reviewHistory.length} reviews`, badge: reviewHistory.length },
    { id: 'about', icon: Brain, label: 'How It Works', desc: 'AI explained' },
  ];

  // Aspect icons and colors
  const aspectConfig = {
    cleanliness: { icon: SprayCan, color: '#06b6d4', label: 'Cleanliness' },
    food: { icon: UtensilsCrossed, color: '#f59e0b', label: 'Food & Dining' },
    staff: { icon: Users, color: '#8b5cf6', label: 'Staff & Service' },
    amenities: { icon: Wifi, color: '#3b82f6', label: 'Amenities' },
    location: { icon: MapPin, color: '#10b981', label: 'Location' },
    value: { icon: DollarSign, color: '#ef4444', label: 'Value for Money' },
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      fontFamily: "'Poppins', sans-serif",
      backgroundColor: theme.cream,
      position: 'relative',
    }}>

      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 40,
            transition: 'opacity 0.3s',
          }}
        />
      )}

      {/* Mobile Header */}
      {isMobile && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '60px',
          background: `linear-gradient(135deg, ${theme.navy} 0%, ${theme.navyDark} 100%)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 1rem',
          zIndex: 30,
          boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
        }}>
          <button
            onClick={() => setSidebarOpen(true)}
            style={{
              background: 'none',
              border: 'none',
              color: theme.gold,
              cursor: 'pointer',
              padding: '8px',
            }}
          >
            <Menu size={24} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Hotel size={24} color={theme.gold} />
            <span style={{ color: theme.white, fontWeight: '600', fontFamily: "'Playfair Display', serif" }}>
              ReviewAI
            </span>
          </div>
          <div style={{ width: '40px' }} />
        </div>
      )}

      {/* Sidebar */}
      <aside style={{
        position: isMobile ? 'fixed' : 'sticky',
        top: 0,
        left: isMobile ? (sidebarOpen ? 0 : '-300px') : 0,
        width: isMobile ? '280px' : sidebarWidth,
        height: '100vh',
        background: `linear-gradient(180deg, ${theme.navy} 0%, ${theme.navyDark} 100%)`,
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s ease',
        zIndex: 50,
        boxShadow: '4px 0 20px rgba(0,0,0,0.15)',
        overflow: 'hidden',
      }}>

        {/* Sidebar Header */}
        <div style={{
          padding: sidebarCollapsed ? '1.5rem 0.5rem' : '1.5rem',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: sidebarCollapsed ? 'center' : 'space-between',
        }}>
          {!sidebarCollapsed && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '45px',
                height: '45px',
                background: `linear-gradient(135deg, ${theme.gold} 0%, ${theme.goldDark} 100%)`,
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Hotel size={24} color={theme.navy} />
              </div>
              <div>
                <h1 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: theme.white,
                  margin: 0,
                  fontFamily: "'Playfair Display', serif",
                }}>
                  ReviewAI
                </h1>
                <p style={{ fontSize: '0.7rem', color: theme.gold, margin: 0, letterSpacing: '1px' }}>
                  HOTEL SENTIMENT
                </p>
              </div>
            </div>
          )}
          
          {sidebarCollapsed && (
            <div style={{
              width: '40px',
              height: '40px',
              background: `linear-gradient(135deg, ${theme.gold} 0%, ${theme.goldDark} 100%)`,
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Hotel size={20} color={theme.navy} />
            </div>
          )}

          {/* Close button for mobile */}
          {isMobile && (
            <button
              onClick={() => setSidebarOpen(false)}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                borderRadius: '8px',
                padding: '8px',
                cursor: 'pointer',
                color: theme.white,
              }}
            >
              <X size={20} />
            </button>
          )}

          {/* Collapse button for desktop */}
          {!isMobile && !sidebarCollapsed && (
            <button
              onClick={() => setSidebarCollapsed(true)}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                borderRadius: '8px',
                padding: '6px',
                cursor: 'pointer',
                color: 'rgba(255,255,255,0.7)',
                transition: 'all 0.2s',
              }}
              title="Collapse sidebar"
            >
              <ChevronLeft size={18} />
            </button>
          )}
        </div>

        {/* Expand button when collapsed */}
        {!isMobile && sidebarCollapsed && (
          <button
            onClick={() => setSidebarCollapsed(false)}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              borderRadius: '8px',
              padding: '8px',
              margin: '1rem auto',
              cursor: 'pointer',
              color: 'rgba(255,255,255,0.7)',
              transition: 'all 0.2s',
            }}
            title="Expand sidebar"
          >
            <ChevronRight size={18} />
          </button>
        )}

        {/* User Card */}
        {!sidebarCollapsed && (
          <div style={{
            margin: '1rem',
            padding: '1rem',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '12px',
            border: '1px solid rgba(212,175,55,0.2)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{
                width: '38px',
                height: '38px',
                background: `linear-gradient(135deg, ${theme.gold} 0%, ${theme.goldDark} 100%)`,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <User size={18} color={theme.navy} />
              </div>
              <div>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.65rem', margin: 0, textTransform: 'uppercase' }}>
                  Welcome
                </p>
                <p style={{ color: theme.white, fontSize: '0.85rem', margin: 0, fontWeight: '600' }}>
                  {userEmail?.split('@')[0] || 'Guest'}
                </p>
              </div>
            </div>
            {/* Mini Stats */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ flex: 1, textAlign: 'center', padding: '8px', background: 'rgba(34,197,94,0.15)', borderRadius: '8px' }}>
                <p style={{ color: '#22c55e', fontSize: '1rem', fontWeight: '700', margin: 0 }}>
                  {reviewHistory.filter(r => r.sentiment === 'POSITIVE').length}
                </p>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.6rem', margin: 0 }}>Positive</p>
              </div>
              <div style={{ flex: 1, textAlign: 'center', padding: '8px', background: 'rgba(239,68,68,0.15)', borderRadius: '8px' }}>
                <p style={{ color: '#ef4444', fontSize: '1rem', fontWeight: '700', margin: 0 }}>
                  {reviewHistory.filter(r => r.sentiment === 'NEGATIVE').length}
                </p>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.6rem', margin: 0 }}>Negative</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Menu */}
        <nav style={{ flex: 1, padding: sidebarCollapsed ? '0.5rem' : '0 1rem', overflowY: 'auto' }}>
          <p style={{
            fontSize: '0.65rem',
            color: 'rgba(255,255,255,0.4)',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            margin: '0 0 0.75rem',
            padding: sidebarCollapsed ? '0' : '0 0.5rem',
            textAlign: sidebarCollapsed ? 'center' : 'left',
            display: sidebarCollapsed ? 'none' : 'block',
          }}>
            Menu
          </p>

          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  if (isMobile) setSidebarOpen(false);
                  if (item.id === 'history') fetchHistory();
                }}
                title={sidebarCollapsed ? item.label : undefined}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
                  gap: '12px',
                  padding: sidebarCollapsed ? '12px' : '12px 16px',
                  marginBottom: '6px',
                  background: isActive ? 'rgba(212,175,55,0.15)' : 'transparent',
                  border: isActive ? `1px solid ${theme.gold}40` : '1px solid transparent',
                  borderRadius: '10px',
                  color: isActive ? theme.gold : 'rgba(255,255,255,0.7)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  textAlign: 'left',
                }}
              >
                <item.icon size={20} />
                {!sidebarCollapsed && (
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: '500' }}>{item.label}</p>
                    <p style={{ margin: 0, fontSize: '0.7rem', opacity: 0.6 }}>{item.desc}</p>
                  </div>
                )}
                {!sidebarCollapsed && item.badge > 0 && (
                  <span style={{
                    background: theme.gold,
                    color: theme.navy,
                    padding: '2px 8px',
                    borderRadius: '10px',
                    fontSize: '0.7rem',
                    fontWeight: '700',
                  }}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sign Out Button */}
        <div style={{ padding: sidebarCollapsed ? '1rem 0.5rem' : '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
              gap: '10px',
              padding: '12px',
              background: 'rgba(239,68,68,0.1)',
              border: '1px solid rgba(239,68,68,0.3)',
              borderRadius: '10px',
              color: '#f87171',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: '500',
              transition: 'all 0.2s',
            }}
          >
            <LogOut size={18} />
            {!sidebarCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main style={{
        flex: 1,
        padding: isMobile ? '80px 1rem 2rem' : '2rem 3rem',
        overflowY: 'auto',
        minHeight: '100vh',
      }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

          {/* ========== ANALYZE SECTION ========== */}
          {activeSection === 'analyze' && (
            <>
              {/* Hero Banner */}
              <div style={{
                background: `linear-gradient(135deg, ${theme.navy} 0%, ${theme.navyLight} 100%)`,
                borderRadius: '20px',
                padding: isMobile ? '1.5rem' : '2.5rem',
                marginBottom: '2rem',
                position: 'relative',
                overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '40%',
                  height: '100%',
                  backgroundImage: `url(${hotelImages.lobby})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  opacity: 0.3,
                  maskImage: 'linear-gradient(to left, rgba(0,0,0,0.5), transparent)',
                  WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,0.5), transparent)',
                }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.75rem' }}>
                    <Sparkles size={28} color={theme.gold} />
                    <h1 style={{
                      fontSize: isMobile ? '1.5rem' : '2.25rem',
                      fontWeight: '700',
                      color: theme.white,
                      margin: 0,
                      fontFamily: "'Playfair Display', serif",
                    }}>
                      AI-Powered Review Analysis
                    </h1>
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: isMobile ? '0.9rem' : '1.1rem', margin: 0, maxWidth: '500px' }}>
                    Share your hotel experience and our advanced AI will instantly analyze the sentiment and key aspects of your review.
                  </p>
                </div>
              </div>

              {/* Review Input Card */}
              <div style={{
                background: theme.white,
                borderRadius: '20px',
                padding: isMobile ? '1.5rem' : '2rem',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                marginBottom: '2rem',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.25rem' }}>
                  <MessageSquare size={22} color={theme.gold} />
                  <h2 style={{ margin: 0, color: theme.navy, fontSize: '1.25rem', fontFamily: "'Playfair Display', serif" }}>
                    Your Hotel Review
                  </h2>
                </div>

                <textarea
                  value={review}
                  onChange={(e) => {
                    setReview(e.target.value);
                    if (message) setMessage('');
                  }}
                  placeholder="Share your experience... How was the room? What about the staff? Was the location convenient? Tell us everything!"
                  disabled={isSubmitting}
                  style={{
                    width: '100%',
                    minHeight: '180px',
                    padding: '1.25rem',
                    border: '2px solid #e2e8f0',
                    borderRadius: '14px',
                    fontSize: '1rem',
                    fontFamily: "'Poppins', sans-serif",
                    resize: 'vertical',
                    outline: 'none',
                    boxSizing: 'border-box',
                    lineHeight: '1.7',
                    transition: 'border-color 0.3s, box-shadow 0.3s',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = theme.gold;
                    e.target.style.boxShadow = `0 0 0 4px rgba(212,175,55,0.15)`;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e2e8f0';
                    e.target.style.boxShadow = 'none';
                  }}
                />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{review.length} characters</span>
                  {message && (
                    <span style={{
                      color: messageType === 'error' ? '#ef4444' : '#22c55e',
                      fontSize: '0.9rem',
                      fontWeight: '500',
                    }}>
                      {message}
                    </span>
                  )}
                </div>

                <button
                  onClick={handleSubmitReview}
                  disabled={isSubmitting}
                  style={{
                    width: '100%',
                    marginTop: '1.25rem',
                    padding: '1rem',
                    background: isSubmitting ? '#94a3b8' : `linear-gradient(135deg, ${theme.gold} 0%, ${theme.goldDark} 100%)`,
                    color: theme.navy,
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    boxShadow: isSubmitting ? 'none' : '0 4px 15px rgba(212,175,55,0.4)',
                    transition: 'all 0.3s',
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw size={20} style={{ animation: 'spin 1s linear infinite' }} />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Analyze Review
                    </>
                  )}
                </button>
              </div>

              {/* Result Display */}
              {result && (
                <div style={{
                  background: result.sentiment === 'POSITIVE'
                    ? 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)'
                    : 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
                  borderRadius: '20px',
                  padding: isMobile ? '1.5rem' : '2rem',
                  marginBottom: '2rem',
                  border: `2px solid ${result.sentiment === 'POSITIVE' ? '#22c55e' : '#ef4444'}`,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '1.5rem' }}>
                    <div style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      background: result.sentiment === 'POSITIVE' ? '#22c55e' : '#ef4444',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      {result.sentiment === 'POSITIVE' ? <ThumbsUp size={28} color="white" /> : <ThumbsDown size={28} color="white" />}
                    </div>
                    <div>
                      <h3 style={{
                        margin: 0,
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: result.sentiment === 'POSITIVE' ? '#166534' : '#991b1b',
                        fontFamily: "'Playfair Display', serif",
                      }}>
                        {result.sentiment} Review
                      </h3>
                      <p style={{ margin: '4px 0 0', color: result.sentiment === 'POSITIVE' ? '#15803d' : '#dc2626' }}>
                        Confidence: {(result.confidence * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>

                  {/* Confidence Bar */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontSize: '0.85rem', color: '#64748b' }}>AI Confidence Level</span>
                      <span style={{ fontSize: '0.85rem', fontWeight: '600', color: result.sentiment === 'POSITIVE' ? '#22c55e' : '#ef4444' }}>
                        {(result.confidence * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div style={{ height: '10px', background: 'rgba(0,0,0,0.1)', borderRadius: '5px', overflow: 'hidden' }}>
                      <div style={{
                        height: '100%',
                        width: `${result.confidence * 100}%`,
                        background: result.sentiment === 'POSITIVE' ? '#22c55e' : '#ef4444',
                        borderRadius: '5px',
                        transition: 'width 0.5s ease',
                      }} />
                    </div>
                  </div>

                  {/* Detected Aspects */}
                  {result.aspects && Object.keys(result.aspects).length > 0 && (
                    <div>
                      <h4 style={{ margin: '0 0 1rem', fontSize: '1rem', color: '#374151' }}>
                        Topics Detected in Your Review
                      </h4>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                        {Object.entries(result.aspects).map(([aspect, keywords]) => {
                          const config = aspectConfig[aspect];
                          if (!config) return null;
                          const Icon = config.icon;
                          return (
                            <div key={aspect} style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px',
                              padding: '10px 16px',
                              background: `${config.color}15`,
                              border: `1px solid ${config.color}40`,
                              borderRadius: '25px',
                            }}>
                              <Icon size={18} color={config.color} />
                              <span style={{ color: config.color, fontWeight: '500' }}>{config.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Feature Cards */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
                gap: '1.25rem',
              }}>
                {[
                  { icon: Brain, title: 'Deep Learning AI', desc: 'Powered by advanced neural networks trained on thousands of hotel reviews', color: '#8b5cf6' },
                  { icon: Zap, title: 'Instant Analysis', desc: 'Get real-time sentiment analysis in less than a second', color: '#f59e0b' },
                  { icon: Shield, title: 'Accurate Results', desc: 'Over 90% accuracy rate with continuous model improvements', color: '#22c55e' },
                ].map((item, idx) => (
                  <div key={idx} style={{
                    background: theme.white,
                    borderRadius: '16px',
                    padding: '1.5rem',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                    border: '1px solid rgba(0,0,0,0.05)',
                  }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      background: `${item.color}15`,
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1rem',
                    }}>
                      <item.icon size={24} color={item.color} />
                    </div>
                    <h3 style={{ margin: '0 0 0.5rem', color: theme.navy, fontSize: '1.1rem', fontFamily: "'Playfair Display', serif" }}>
                      {item.title}
                    </h3>
                    <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem', lineHeight: '1.5' }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ========== HISTORY SECTION ========== */}
          {activeSection === 'history' && (
            <>
              {/* History Header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '2rem',
                flexWrap: 'wrap',
                gap: '1rem',
              }}>
                <div>
                  <h1 style={{
                    fontSize: isMobile ? '1.5rem' : '2rem',
                    fontWeight: '700',
                    color: theme.navy,
                    margin: 0,
                    fontFamily: "'Playfair Display', serif",
                  }}>
                    My Review History
                  </h1>
                  <p style={{ color: '#64748b', margin: '0.5rem 0 0' }}>
                    View all your previously analyzed hotel reviews
                  </p>
                </div>
                <button
                  onClick={fetchHistory}
                  disabled={loadingHistory}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 20px',
                    background: theme.white,
                    border: `1px solid ${theme.gold}`,
                    borderRadius: '10px',
                    color: theme.gold,
                    fontWeight: '500',
                    cursor: loadingHistory ? 'not-allowed' : 'pointer',
                  }}
                >
                  <RefreshCw size={18} style={{ animation: loadingHistory ? 'spin 1s linear infinite' : 'none' }} />
                  Refresh
                </button>
              </div>

              {/* Stats Overview */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
                gap: '1rem',
                marginBottom: '2rem',
              }}>
                {[
                  { label: 'Total Reviews', value: reviewHistory.length, color: theme.navy, bg: theme.goldLight },
                  { label: 'Positive', value: reviewHistory.filter(r => r.sentiment === 'POSITIVE').length, color: '#166534', bg: '#dcfce7' },
                  { label: 'Negative', value: reviewHistory.filter(r => r.sentiment === 'NEGATIVE').length, color: '#991b1b', bg: '#fee2e2' },
                  { label: 'Avg. Confidence', value: reviewHistory.length ? `${(reviewHistory.reduce((a, r) => a + r.confidence, 0) / reviewHistory.length * 100).toFixed(0)}%` : '0%', color: theme.navy, bg: '#e0e7ff' },
                ].map((stat, idx) => (
                  <div key={idx} style={{
                    background: stat.bg,
                    padding: '1.25rem',
                    borderRadius: '14px',
                    textAlign: 'center',
                  }}>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase' }}>{stat.label}</p>
                    <p style={{ margin: '8px 0 0', fontSize: '1.75rem', fontWeight: '700', color: stat.color, fontFamily: "'Playfair Display', serif" }}>
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Review List */}
              {loadingHistory ? (
                <div style={{ textAlign: 'center', padding: '3rem' }}>
                  <RefreshCw size={40} color={theme.gold} style={{ animation: 'spin 1s linear infinite' }} />
                  <p style={{ color: '#64748b', marginTop: '1rem' }}>Loading your reviews...</p>
                </div>
              ) : reviewHistory.length === 0 ? (
                <div style={{
                  background: theme.white,
                  borderRadius: '20px',
                  padding: '3rem',
                  textAlign: 'center',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                }}>
                  <MessageSquare size={60} color={theme.gold} style={{ opacity: 0.5, marginBottom: '1rem' }} />
                  <h3 style={{ color: theme.navy, margin: '0 0 0.5rem', fontFamily: "'Playfair Display', serif" }}>No Reviews Yet</h3>
                  <p style={{ color: '#64748b', margin: '0 0 1.5rem' }}>Start analyzing hotel reviews to build your history</p>
                  <button
                    onClick={() => setActiveSection('analyze')}
                    style={{
                      padding: '12px 24px',
                      background: `linear-gradient(135deg, ${theme.gold} 0%, ${theme.goldDark} 100%)`,
                      color: theme.navy,
                      border: 'none',
                      borderRadius: '10px',
                      fontWeight: '600',
                      cursor: 'pointer',
                    }}
                  >
                    Write Your First Review
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {reviewHistory.map((item, idx) => (
                    <div key={item.id || idx} style={{
                      background: theme.white,
                      borderRadius: '16px',
                      padding: '1.5rem',
                      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                      borderLeft: `4px solid ${item.sentiment === 'POSITIVE' ? '#22c55e' : '#ef4444'}`,
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          {item.sentiment === 'POSITIVE' ? <ThumbsUp size={20} color="#22c55e" /> : <ThumbsDown size={20} color="#ef4444" />}
                          <span style={{
                            padding: '4px 12px',
                            borderRadius: '20px',
                            fontSize: '0.8rem',
                            fontWeight: '600',
                            background: item.sentiment === 'POSITIVE' ? '#dcfce7' : '#fee2e2',
                            color: item.sentiment === 'POSITIVE' ? '#166534' : '#991b1b',
                          }}>
                            {item.sentiment}
                          </span>
                          <span style={{ color: '#64748b', fontSize: '0.85rem' }}>
                            {(item.confidence * 100).toFixed(0)}% confidence
                          </span>
                        </div>
                        <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>
                          {item.created_at && item.created_at !== 'Recently' 
                            ? new Date(item.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                            : 'Recently'}
                        </span>
                      </div>
                      <p style={{ color: theme.navy, lineHeight: '1.7', margin: 0 }}>
                        "{item.review_text.length > 250 ? item.review_text.substring(0, 250) + '...' : item.review_text}"
                      </p>
                      {item.aspects && Object.keys(item.aspects).length > 0 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '1rem' }}>
                          {Object.keys(item.aspects).map(aspect => {
                            const config = aspectConfig[aspect];
                            if (!config) return null;
                            return (
                              <span key={aspect} style={{
                                fontSize: '0.75rem',
                                padding: '4px 10px',
                                background: `${config.color}15`,
                                color: config.color,
                                borderRadius: '15px',
                              }}>
                                {config.label}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* ========== ABOUT SECTION ========== */}
          {activeSection === 'about' && (
            <>
              <div style={{
                background: `linear-gradient(135deg, ${theme.navy} 0%, ${theme.navyLight} 100%)`,
                borderRadius: '20px',
                padding: isMobile ? '1.5rem' : '2.5rem',
                marginBottom: '2rem',
                color: theme.white,
              }}>
                <h1 style={{ margin: '0 0 0.5rem', fontSize: isMobile ? '1.5rem' : '2rem', fontFamily: "'Playfair Display', serif" }}>
                  How Our AI Works
                </h1>
                <p style={{ margin: 0, opacity: 0.8, fontSize: '1.1rem' }}>
                  Understanding the technology behind hotel review sentiment analysis
                </p>
              </div>

              {/* How It Works Steps */}
              <div style={{
                background: theme.white,
                borderRadius: '20px',
                padding: isMobile ? '1.5rem' : '2rem',
                marginBottom: '2rem',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              }}>
                <h2 style={{ margin: '0 0 1.5rem', color: theme.navy, fontFamily: "'Playfair Display', serif" }}>
                  The Analysis Process
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {[
                    { step: 1, title: 'Text Input', desc: 'You write your hotel review describing your experience - the room, service, amenities, location, and more.', icon: PenLine },
                    { step: 2, title: 'Natural Language Processing', desc: 'Our AI preprocesses the text, removing noise and identifying key sentiment-bearing words and phrases.', icon: Brain },
                    { step: 3, title: 'Deep Learning Analysis', desc: 'A bidirectional GRU neural network analyzes the context and meaning of your words to determine sentiment.', icon: Zap },
                    { step: 4, title: 'Aspect Detection', desc: 'The system identifies specific topics like cleanliness, food, staff, amenities, location, and value.', icon: BarChart3 },
                    { step: 5, title: 'Results Delivered', desc: 'You receive instant sentiment classification with confidence scores and detected topics.', icon: CheckCircle },
                  ].map((item) => (
                    <div key={item.step} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                      <div style={{
                        width: '50px',
                        height: '50px',
                        background: `linear-gradient(135deg, ${theme.gold} 0%, ${theme.goldDark} 100%)`,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                        <item.icon size={22} color={theme.navy} />
                      </div>
                      <div>
                        <h3 style={{ margin: '0 0 0.25rem', color: theme.navy, fontSize: '1.1rem' }}>
                          Step {item.step}: {item.title}
                        </h3>
                        <p style={{ margin: 0, color: '#64748b', lineHeight: '1.6' }}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Aspects Explained */}
              <div style={{
                background: theme.white,
                borderRadius: '20px',
                padding: isMobile ? '1.5rem' : '2rem',
                marginBottom: '2rem',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              }}>
                <h2 style={{ margin: '0 0 1.5rem', color: theme.navy, fontFamily: "'Playfair Display', serif" }}>
                  What We Analyze
                </h2>
                <p style={{ color: '#64748b', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                  Our AI detects mentions of these key hotel aspects in your review:
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: '1rem' }}>
                  {Object.entries(aspectConfig).map(([key, config]) => {
                    const Icon = config.icon;
                    return (
                      <div key={key} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '1rem',
                        background: `${config.color}10`,
                        borderRadius: '12px',
                        border: `1px solid ${config.color}30`,
                      }}>
                        <Icon size={24} color={config.color} />
                        <div>
                          <p style={{ margin: 0, fontWeight: '600', color: theme.navy }}>{config.label}</p>
                          <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: '#64748b' }}>
                            {key === 'cleanliness' && 'Room hygiene, housekeeping quality'}
                            {key === 'food' && 'Restaurant, breakfast, dining experience'}
                            {key === 'staff' && 'Reception, concierge, service quality'}
                            {key === 'amenities' && 'Pool, gym, wifi, room facilities'}
                            {key === 'location' && 'Neighborhood, accessibility, views'}
                            {key === 'value' && 'Price, worth, overall value'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Hotel Images Gallery */}
              <div style={{
                background: theme.white,
                borderRadius: '20px',
                padding: isMobile ? '1.5rem' : '2rem',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              }}>
                <h2 style={{ margin: '0 0 1.5rem', color: theme.navy, fontFamily: "'Playfair Display', serif" }}>
                  Hotel Experience Categories
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '1rem' }}>
                  {[
                    { img: hotelImages.lobby, label: 'Lobby & Reception' },
                    { img: hotelImages.room, label: 'Room & Comfort' },
                    { img: hotelImages.restaurant, label: 'Dining Experience' },
                  ].map((item, idx) => (
                    <div key={idx} style={{
                      position: 'relative',
                      height: '180px',
                      borderRadius: '14px',
                      overflow: 'hidden',
                    }}>
                      <img
                        src={item.img}
                        alt={item.label}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: '1rem',
                        background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
                      }}>
                        <p style={{ margin: 0, color: theme.white, fontWeight: '600' }}>{item.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

        </div>
      </main>

      {/* Spinner Animation */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
