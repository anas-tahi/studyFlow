import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const successMsg = location.state?.success;
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally { setLoading(false); }
  };

  const accentColor = '#e61c1c';

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg, #080808)', display: 'flex', fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Left */}
      <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}
        className="auth-left"
        style={{ flex: 1, background: 'linear-gradient(135deg, #0d0d0d 0%, #1a1a1a 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 48, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '20%', left: '10%', width: 300, height: 300, background: `radial-gradient(circle, ${accentColor}10, transparent 70%)`, borderRadius: '50%', pointerEvents: 'none' }} />
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <span style={{ fontSize: 28 }}>📚</span>
          <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fff' }}>Study<span style={{ color: accentColor }}>Flow</span></span>
        </Link>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', fontWeight: 900, color: '#fff', letterSpacing: '-1.5px', lineHeight: 1.05, marginBottom: 16 }}>
            Welcome Back<br />to <span style={{ color: accentColor }}>StudyFlow</span>
          </motion.h2>
          <p style={{ fontSize: '1.5rem', color: '#666', maxWidth: 360, lineHeight: 1.7, marginBottom: 32 }}>
            Notes · Tasks · AI · Groups — all in one place, in your language.
          </p>
          {['📝 Smart notes with AI summaries', '✅ Kanban tasks with deadlines', '🤖 Gemini / ChatGPT / Claude', '👥 Real-time study groups'].map((f, i) => (
            <motion.div key={f} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.1 }}
              style={{ fontSize: '1.4rem', color: '#888', marginBottom: 10 }}>{f}</motion.div>
          ))}
        </div>
      </motion.div>

      {/* Right */}
      <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
        style={{ width: '100%', maxWidth: 460, background: '#111', borderLeft: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '48px 40px', position: 'relative' }}>
        <Link to="/" style={{ position: 'absolute', top: 24, right: 24, fontSize: '1.3rem', color: '#555', textDecoration: 'none' }}
          onMouseEnter={e => e.target.style.color = accentColor} onMouseLeave={e => e.target.style.color = '#555'}>
          ← Home
        </Link>

        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          style={{ fontSize: '2.2rem', fontWeight: 900, color: '#fff', marginBottom: 6 }}>Sign In</motion.h2>
        <p style={{ color: '#555', fontSize: '1.4rem', marginBottom: 28 }}>Enter your credentials to continue</p>

        {successMsg && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', color: '#4ade80', padding: '12px 16px', borderRadius: 8, fontSize: '1.4rem', marginBottom: 18 }}>
            ✅ {successMsg}
          </motion.div>
        )}

        {error && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            style={{ background: 'rgba(230,28,28,0.1)', border: '1px solid rgba(230,28,28,0.3)', color: '#ff6b6b', padding: '12px 16px', borderRadius: 8, fontSize: '1.4rem', marginBottom: 18 }}>
            ❌ {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <label style={{ display: 'block', fontSize: '1.1rem', fontWeight: 700, color: '#555', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>Email Address</label>
            <input type="email" placeholder="you@university.com" value={form.email} required
              onChange={e => setForm({ ...form, email: e.target.value })}
              style={{ width: '100%', padding: '12px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#fff', fontSize: '1.4rem', outline: 'none', boxSizing: 'border-box' }}
              onFocus={e => e.target.style.borderColor = accentColor} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '1.1rem', fontWeight: 700, color: '#555', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>Password</label>
            <div style={{ position: 'relative' }}>
              <input type={showPass ? 'text' : 'password'} placeholder="••••••••" value={form.password} required
                onChange={e => setForm({ ...form, password: e.target.value })}
                style={{ width: '100%', padding: '12px 44px 12px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#fff', fontSize: '1.4rem', outline: 'none', boxSizing: 'border-box' }}
                onFocus={e => e.target.style.borderColor = accentColor} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
              <button type="button" onClick={() => setShowPass(!showPass)}
                style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#555', cursor: 'pointer', fontSize: 16 }}>
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <motion.button type="submit"
            whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(230,28,28,0.4)' }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            style={{ padding: '14px', background: loading ? '#333' : 'linear-gradient(135deg, #e61c1c, #c91515)', border: 'none', borderRadius: 10, color: '#fff', fontSize: '1.5rem', fontWeight: 800, cursor: loading ? 'not-allowed' : 'pointer', marginTop: 4 }}>
            {loading ? '⏳ Signing in...' : 'Sign In →'}
          </motion.button>
        </form>

        <p style={{ textAlign: 'center', fontSize: '1.4rem', color: '#444', marginTop: 20 }}>
          No account?{' '}
          <Link to="/signup" style={{ color: accentColor, fontWeight: 700, textDecoration: 'none' }}>Create one free →</Link>
        </p>
        <style>{`@media (max-width: 768px) { .auth-left { display: none !important; } }`}</style>
      </motion.div>
    </div>
  );
}
