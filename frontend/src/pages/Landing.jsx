import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const FEATURES = [
  { icon: '📝', key: 'notes', desc: 'Rich notes organized by subject with search and tags' },
  { icon: '✅', key: 'tasks', desc: 'Kanban tasks with priorities and deadline tracking' },
  { icon: '🤖', key: 'aiAssistant', desc: 'Use your own Gemini, OpenAI or Claude API key' },
  { icon: '👥', key: 'groups', desc: 'Real-time group chat and shared notes' },
];

const LANGS = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦' },
];

export default function Landing() {
  const { t, i18n } = useTranslation();

  return (
    <div style={{ minHeight: '100vh', background: '#0d0d1a', fontFamily: 'Inter, system-ui, sans-serif', color: '#fff' }}>

      {/* Navbar */}
      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 40px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 28 }}>📚</span>
          <span style={{ fontSize: '1.8rem', fontWeight: 900, background: 'linear-gradient(135deg, #6366f1, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>StudyFlow</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {LANGS.map(l => (
            <button key={l.code} onClick={() => { i18n.changeLanguage(l.code); localStorage.setItem('sf_lang', l.code); }}
              style={{ padding: '6px 12px', background: i18n.language === l.code ? 'rgba(99,102,241,0.2)' : 'transparent', border: `1px solid ${i18n.language === l.code ? '#6366f1' : 'rgba(255,255,255,0.1)'}`, borderRadius: 8, color: '#ccc', fontSize: '1.3rem', cursor: 'pointer' }}>
              {l.flag} {l.code.toUpperCase()}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link to="/login">
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              style={{ padding: '9px 20px', background: 'none', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 10, color: '#ccc', fontSize: '1.4rem', cursor: 'pointer' }}>
              {t('login')}
            </motion.button>
          </Link>
          <Link to="/signup">
            <motion.button whileHover={{ scale: 1.04, boxShadow: '0 0 20px rgba(99,102,241,0.4)' }} whileTap={{ scale: 0.97 }}
              style={{ padding: '9px 20px', background: 'linear-gradient(135deg, #6366f1, #4f46e5)', border: 'none', borderRadius: 10, color: '#fff', fontSize: '1.4rem', fontWeight: 700, cursor: 'pointer' }}>
              {t('signup')}
            </motion.button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '100px 24px 80px', position: 'relative', overflow: 'hidden' }}>
        <motion.div animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 6, repeat: Infinity }}
          style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 600, background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)', color: '#818cf8', padding: '6px 16px', borderRadius: 20, fontSize: '1.2rem', fontWeight: 700, marginBottom: 28, textTransform: 'uppercase', letterSpacing: 2 }}>
          <motion.span animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 2, repeat: Infinity }} style={{ width: 6, height: 6, background: '#6366f1', borderRadius: '50%', display: 'inline-block' }} />
          Free for students worldwide
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{ fontSize: 'clamp(3rem,7vw,6rem)', fontWeight: 900, letterSpacing: '-2px', lineHeight: 1.05, marginBottom: 20 }}>
          {t('welcome')}<br />
          <span style={{ background: 'linear-gradient(135deg, #6366f1, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            AI-Powered
          </span>
        </motion.h1>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          style={{ fontSize: '1.6rem', color: '#94a3b8', maxWidth: 560, margin: '0 auto 48px', lineHeight: 1.7 }}>
          {t('welcomeSub')}. Notes, tasks, AI assistant and study groups — all in one place.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/signup">
            <motion.button whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(99,102,241,0.5)' }} whileTap={{ scale: 0.97 }}
              style={{ padding: '16px 36px', background: 'linear-gradient(135deg, #6366f1, #4f46e5)', border: 'none', borderRadius: 12, color: '#fff', fontSize: '1.6rem', fontWeight: 800, cursor: 'pointer' }}>
              {t('getStarted')} →
            </motion.button>
          </Link>
          <motion.button whileHover={{ borderColor: '#6366f1', color: '#818cf8' }} whileTap={{ scale: 0.97 }}
            style={{ padding: '16px 36px', background: 'none', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 12, color: '#94a3b8', fontSize: '1.6rem', cursor: 'pointer', transition: 'all .2s' }}>
            {t('learnMore')}
          </motion.button>
        </motion.div>
      </section>

      {/* Features */}
      <section style={{ padding: '60px 24px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
          {FEATURES.map((f, i) => (
            <motion.div key={f.key}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, borderColor: 'rgba(99,102,241,0.4)' }}
              style={{ background: '#16162e', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 28, transition: 'all .3s' }}>
              <div style={{ fontSize: 36, marginBottom: 14 }}>{f.icon}</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: 8 }}>{t(f.key)}</div>
              <div style={{ fontSize: '1.3rem', color: '#64748b', lineHeight: 1.6 }}>{f.desc}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AI Section */}
      <section style={{ padding: '60px 24px', background: '#12122a', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, letterSpacing: '-1px', marginBottom: 16 }}>
              Your AI, Your Rules
            </h2>
            <p style={{ fontSize: '1.5rem', color: '#64748b', marginBottom: 36, lineHeight: 1.7 }}>
              Use your own API key from any provider. We never store or share your key — it stays in your account.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
              {[
                { name: 'Gemini', color: '#4285f4', icon: '🔵', hint: 'Free tier available' },
                { name: 'ChatGPT', color: '#10a37f', icon: '🟢', hint: 'GPT-4o mini' },
                { name: 'Claude', color: '#d97706', icon: '🟠', hint: 'Haiku model' },
              ].map(p => (
                <motion.div key={p.name} whileHover={{ scale: 1.05 }}
                  style={{ background: '#1a1a35', border: `1px solid ${p.color}30`, borderRadius: 14, padding: '16px 24px', textAlign: 'center', minWidth: 140 }}>
                  <div style={{ fontSize: 28, marginBottom: 6 }}>{p.icon}</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: p.color }}>{p.name}</div>
                  <div style={{ fontSize: '1.1rem', color: '#64748b', marginTop: 4 }}>{p.hint}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '32px 24px', color: '#475569', fontSize: '1.3rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        © {new Date().getFullYear()} StudyFlow — Built by Anas Tahir
      </footer>
    </div>
  );
}
