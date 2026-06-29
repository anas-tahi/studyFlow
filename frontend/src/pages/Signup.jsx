import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import api from '../api';
import i18n from '../i18n';

const LANGS = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦' },
];

// Simple math captcha
function generateCaptcha() {
  const a = Math.floor(Math.random() * 9) + 1;
  const b = Math.floor(Math.random() * 9) + 1;
  return { q: `${a} + ${b} = ?`, answer: String(a + b) };
}

export default function Signup() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', language: 'en' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [captcha] = useState(generateCaptcha);
  const [captchaInput, setCaptchaInput] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    if (captchaInput.trim() !== captcha.answer) return setError('Incorrect answer — please solve the math question');
    setLoading(true); setError('');
    try {
      await api.post('/auth/register', {
        name: form.name, email: form.email,
        password: form.password, language: form.language
      });
      i18n.changeLanguage(form.language);
      // Redirect to login with success message
      navigate('/login', { state: { success: 'Account created! Please sign in.' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  const accentColor = '#e61c1c';

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg, #080808)', display: 'flex', fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Left visual */}
      <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}
        className="auth-left"
        style={{ flex: 1, background: 'linear-gradient(135deg, #0d0d0d 0%, #1a1a1a 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 48, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', bottom: '15%', right: '10%', width: 300, height: 300, background: `radial-gradient(circle, ${accentColor}12, transparent 70%)`, borderRadius: '50%', pointerEvents: 'none' }} />
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <span style={{ fontSize: 28 }}>📚</span>
          <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fff' }}>Study<span style={{ color: accentColor }}>Flow</span></span>
        </Link>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', fontWeight: 900, color: '#fff', letterSpacing: '-1px', lineHeight: 1.1, marginBottom: 16 }}>
            Join Thousands<br />of <span style={{ color: accentColor }}>Smart Students</span>
          </motion.h2>
          {['🆓 Free forever — no credit card', '🌍 English, Spanish, French, Arabic', '🤖 Your AI key, your data', '⚡ Set up in 30 seconds'].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.1 }}
              style={{ fontSize: '1.4rem', color: '#888', marginBottom: 10 }}>{item}</motion.div>
          ))}
        </div>
      </motion.div>

      {/* Right form */}
      <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
        style={{ width: '100%', maxWidth: 480, background: '#111', borderLeft: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '48px 40px', position: 'relative', overflowY: 'auto' }}>
        <Link to="/" style={{ position: 'absolute', top: 24, right: 24, fontSize: '1.3rem', color: '#555', textDecoration: 'none' }}
          onMouseEnter={e => e.target.style.color = accentColor} onMouseLeave={e => e.target.style.color = '#555'}>
          ← Home
        </Link>

        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          style={{ fontSize: '2rem', fontWeight: 900, color: '#fff', marginBottom: 6 }}>Create account</motion.h2>
        <p style={{ color: '#555', fontSize: '1.4rem', marginBottom: 28 }}>Start organizing your studies today</p>

        {error && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            style={{ background: 'rgba(230,28,28,0.1)', border: '1px solid rgba(230,28,28,0.3)', color: '#ff6b6b', padding: '12px 16px', borderRadius: 8, fontSize: '1.4rem', marginBottom: 18 }}>
            ❌ {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Name + Email */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[{ label: 'Full Name', key: 'name', type: 'text', ph: 'Your name' }, { label: 'Email', key: 'email', type: 'email', ph: 'you@uni.com' }].map(f => (
              <div key={f.key}>
                <label style={{ display: 'block', fontSize: '1.1rem', fontWeight: 700, color: '#555', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 6 }}>{f.label}</label>
                <input type={f.type} placeholder={f.ph} value={form[f.key]} required
                  onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  style={{ width: '100%', padding: '11px 12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#fff', fontSize: '1.3rem', outline: 'none', boxSizing: 'border-box' }}
                  onFocus={e => e.target.style.borderColor = accentColor} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
              </div>
            ))}
          </div>

          {/* Password */}
          <div>
            <label style={{ display: 'block', fontSize: '1.1rem', fontWeight: 700, color: '#555', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 6 }}>Password</label>
            <input type="password" placeholder="Min. 6 characters" value={form.password} required
              onChange={e => setForm({ ...form, password: e.target.value })}
              style={{ width: '100%', padding: '11px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#fff', fontSize: '1.4rem', outline: 'none', boxSizing: 'border-box' }}
              onFocus={e => e.target.style.borderColor = accentColor} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
          </div>

          {/* Language */}
          <div>
            <label style={{ display: 'block', fontSize: '1.1rem', fontWeight: 700, color: '#555', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>Language</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {LANGS.map(l => (
                <button key={l.code} type="button" onClick={() => { setForm({ ...form, language: l.code }); i18n.changeLanguage(l.code); }}
                  style={{ padding: '9px 12px', background: form.language === l.code ? 'rgba(230,28,28,0.12)' : 'rgba(255,255,255,0.03)', border: `1.5px solid ${form.language === l.code ? accentColor : 'rgba(255,255,255,0.08)'}`, borderRadius: 8, color: form.language === l.code ? accentColor : '#666', fontSize: '1.3rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                  {l.flag} {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Captcha */}
          <div style={{ background: 'rgba(230,28,28,0.05)', border: '1px solid rgba(230,28,28,0.15)', borderRadius: 10, padding: '14px 16px' }}>
            <label style={{ display: 'block', fontSize: '1.1rem', fontWeight: 700, color: '#555', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 10 }}>🤖 Not a Robot</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ background: '#1a1a1a', border: '1px solid rgba(230,28,28,0.3)', borderRadius: 8, padding: '10px 18px', fontSize: '1.6rem', fontWeight: 700, color: '#e61c1c', letterSpacing: 4, fontFamily: 'monospace', userSelect: 'none' }}>
                {captcha.q}
              </div>
              <input type="text" placeholder="Answer" value={captchaInput} onChange={e => setCaptchaInput(e.target.value)}
                maxLength={2} required
                style={{ width: 80, padding: '10px 12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, color: '#fff', fontSize: '1.6rem', fontWeight: 700, textAlign: 'center', outline: 'none' }}
                onFocus={e => e.target.style.borderColor = accentColor} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
            </div>
          </div>

          <motion.button type="submit"
            whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(230,28,28,0.4)' }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            style={{ padding: '13px', background: loading ? '#333' : 'linear-gradient(135deg, #e61c1c, #c91515)', border: 'none', borderRadius: 10, color: '#fff', fontSize: '1.5rem', fontWeight: 800, cursor: loading ? 'not-allowed' : 'pointer' }}>
            {loading ? '⏳ Creating account...' : 'Create Account →'}
          </motion.button>
        </form>

        <p style={{ textAlign: 'center', fontSize: '1.4rem', color: '#444', marginTop: 20 }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: accentColor, fontWeight: 700, textDecoration: 'none' }}>Sign In →</Link>
        </p>
        <style>{`@media (max-width: 768px) { .auth-left { display: none !important; } }`}</style>
      </motion.div>
    </div>
  );
}
