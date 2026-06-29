import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import i18n from '../i18n';

const LANGS = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦' },
];

export default function Settings() {
  const { t } = useTranslation();
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', university: user?.university || '', language: user?.language || 'en' });
  const [saved, setSaved] = useState(false);

  const save = async () => {
    try {
      const res = await api.put('/auth/profile', form);
      updateUser(form);
      i18n.changeLanguage(form.language);
      localStorage.setItem('sf_lang', form.language);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) { alert('Failed to save'); }
  };

  return (
    <div style={{ maxWidth: 600 }}>
      <h1 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: 24 }}>⚙️ {t('settings')}</h1>

      {saved && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', color: '#4ade80', padding: '12px 16px', borderRadius: 10, marginBottom: 20, fontSize: '1.4rem' }}>
          ✅ Settings saved!
        </motion.div>
      )}

      {/* Profile */}
      <div style={{ background: '#16162e', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: 24, marginBottom: 20 }}>
        <h3 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: 18 }}>👤 Profile</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
          <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', fontWeight: 900, color: '#fff' }}>
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <div style={{ fontSize: '1.6rem', fontWeight: 700 }}>{user?.name}</div>
            <div style={{ fontSize: '1.3rem', color: '#64748b' }}>{user?.email}</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[{ label: 'Full Name', key: 'name', ph: 'Your name' }, { label: 'University', key: 'university', ph: 'Your university' }].map(f => (
            <div key={f.key}>
              <label style={{ fontSize: '1.1rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: 1.5, display: 'block', marginBottom: 6 }}>{f.label}</label>
              <input value={form[f.key]} onChange={e => setForm({...form, [f.key]: e.target.value})}
                placeholder={f.ph}
                style={{ width: '100%', padding: '11px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#fff', fontSize: '1.4rem', outline: 'none', boxSizing: 'border-box' }}
                onFocus={e => e.target.style.borderColor = '#6366f1'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
            </div>
          ))}
        </div>
      </div>

      {/* Language */}
      <div style={{ background: '#16162e', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: 24, marginBottom: 20 }}>
        <h3 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: 16 }}>🌍 {t('language')}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {LANGS.map(l => (
            <motion.button key={l.code} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={() => setForm({...form, language: l.code})}
              style={{ padding: '12px 16px', background: form.language === l.code ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.03)', border: `1.5px solid ${form.language === l.code ? '#6366f1' : 'rgba(255,255,255,0.08)'}`, borderRadius: 10, color: form.language === l.code ? '#818cf8' : '#94a3b8', fontSize: '1.4rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, transition: 'all .2s' }}>
              <span style={{ fontSize: 20 }}>{l.flag}</span> {l.label}
              {form.language === l.code && <span style={{ marginLeft: 'auto', color: '#6366f1' }}>✓</span>}
            </motion.button>
          ))}
        </div>
      </div>

      {/* AI Info */}
      <div style={{ background: '#16162e', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: 24, marginBottom: 24 }}>
        <h3 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: 12 }}>🤖 AI Assistant</h3>
        {user?.aiConfig?.provider ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '1.4rem', color: '#94a3b8' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
            Connected: <strong style={{ color: '#fff' }}>{user.aiConfig.provider === 'gemini' ? 'Google Gemini' : user.aiConfig.provider === 'openai' ? 'ChatGPT' : 'Claude'}</strong>
          </div>
        ) : (
          <div style={{ fontSize: '1.4rem', color: '#64748b' }}>No AI configured. Go to AI Assistant to set up.</div>
        )}
      </div>

      <motion.button whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(99,102,241,0.3)' }} whileTap={{ scale: 0.97 }}
        onClick={save}
        style={{ width: '100%', padding: '14px', background: 'linear-gradient(135deg, #6366f1, #4f46e5)', border: 'none', borderRadius: 10, color: '#fff', fontSize: '1.5rem', fontWeight: 700, cursor: 'pointer' }}>
        {t('save')} Settings
      </motion.button>
    </div>
  );
}
