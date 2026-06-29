import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const PROVIDERS = [
  {
    id: 'gemini', name: 'Google Gemini', color: '#4285f4', icon: '🔵',
    description: 'Free tier available · gemini-2.0-flash model',
    getKeyUrl: 'https://aistudio.google.com/app/apikey',
    placeholder: 'AIza...'
  },
  {
    id: 'openai', name: 'ChatGPT (OpenAI)', color: '#10a37f', icon: '🟢',
    description: 'GPT-4o mini model · Pay per use',
    getKeyUrl: 'https://platform.openai.com/api-keys',
    placeholder: 'sk-...'
  },
  {
    id: 'claude', name: 'Claude (Anthropic)', color: '#d97706', icon: '🟠',
    description: 'Claude 3 Haiku · Fast and smart',
    getKeyUrl: 'https://console.anthropic.com/settings/keys',
    placeholder: 'sk-ant-...'
  },
];

function SetupPanel({ onSave }) {
  const { t } = useTranslation();
  const [selected, setSelected] = useState('');
  const [key, setKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const provider = PROVIDERS.find(p => p.id === selected);

  return (
    <div style={{ maxWidth: 580, margin: '0 auto', padding: '20px 0' }}>
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <div style={{ fontSize: 56, marginBottom: 12 }}>🤖</div>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: 8 }}>{t('aiSetup')}</h2>
        <p style={{ color: '#64748b', fontSize: '1.4rem', lineHeight: 1.6 }}>
          Use your own API key. We never share or send it anywhere else.<br />
          Your key is stored securely in your account.
        </p>
      </div>

      <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 14 }}>{t('aiProvider')}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
        {PROVIDERS.map(p => (
          <motion.div key={p.id} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
            onClick={() => setSelected(p.id)}
            style={{ background: selected === p.id ? `${p.color}12` : '#16162e', border: `1.5px solid ${selected === p.id ? p.color : 'rgba(255,255,255,0.07)'}`, borderRadius: 12, padding: '16px 18px', cursor: 'pointer', display: 'flex', alignItems: 'flex-start', gap: 14, transition: 'all .2s' }}>
            <span style={{ fontSize: 28 }}>{p.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: selected === p.id ? p.color : '#fff', marginBottom: 4 }}>{p.name}</div>
              <div style={{ fontSize: '1.2rem', color: '#64748b' }}>{p.description}</div>
              {selected === p.id && (
                <motion.a href={p.getKeyUrl} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 8, fontSize: '1.2rem', color: p.color, textDecoration: 'none', fontWeight: 600 }}>
                  🔗 Get your {p.name} API key →
                </motion.a>
              )}
            </div>
            <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${selected === p.id ? p.color : '#475569'}`, background: selected === p.id ? p.color : 'transparent', flexShrink: 0, marginTop: 2 }} />
          </motion.div>
        ))}
      </div>

      {selected && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <label style={{ display: 'block', fontSize: '1.2rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>{t('aiKey')}</label>
          <div style={{ position: 'relative' }}>
            <input type={showKey ? 'text' : 'password'} value={key} onChange={e => setKey(e.target.value)}
              placeholder={provider?.placeholder}
              style={{ width: '100%', padding: '12px 44px 12px 14px', background: 'rgba(255,255,255,0.04)', border: `1px solid ${provider?.color}40`, borderRadius: 10, color: '#fff', fontSize: '1.4rem', outline: 'none', boxSizing: 'border-box' }} />
            <button onClick={() => setShowKey(!showKey)}
              style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: 16 }}>
              {showKey ? '🙈' : '👁️'}
            </button>
          </div>
          <p style={{ fontSize: '1.2rem', color: '#475569', marginTop: 6 }}>🔒 {t('aiKeyHint')}</p>

          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={() => onSave({ provider: selected, apiKey: key })}
            disabled={!key}
            style={{ width: '100%', padding: '13px', background: key ? `linear-gradient(135deg, ${provider?.color}, ${provider?.color}aa)` : '#333', border: 'none', borderRadius: 10, color: '#fff', fontSize: '1.5rem', fontWeight: 700, cursor: key ? 'pointer' : 'not-allowed', marginTop: 16 }}>
            Save & Start Chatting →
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}

export default function AIAssistant() {
  const { t } = useTranslation();
  const { user, updateUser } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('chat'); // chat | setup
  const messagesEndRef = useRef(null);

  const hasAI = user?.aiConfig?.provider && user?.aiConfig?.apiKey;
  const provider = PROVIDERS.find(p => p.id === user?.aiConfig?.provider);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const saveAI = async (config) => {
    try {
      const res = await api.put('/auth/profile', { aiConfig: config });
      updateUser({ aiConfig: config });
      setMode('chat');
      setMessages([{ role: 'assistant', text: `✅ ${config.provider === 'gemini' ? 'Gemini' : config.provider === 'openai' ? 'ChatGPT' : 'Claude'} connected! Ask me anything about your studies.` }]);
    } catch (err) {
      alert('Failed to save AI config');
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);
    try {
      const res = await api.post('/ai/chat', { message: userMsg });
      setMessages(prev => [...prev, { role: 'assistant', text: res.data.reply }]);
    } catch (err) {
      if (err.response?.data?.needsSetup) {
        setMode('setup');
      } else {
        setMessages(prev => [...prev, { role: 'assistant', text: '❌ ' + (err.response?.data?.message || 'Error. Please try again.') }]);
      }
    } finally { setLoading(false); }
  };

  if (!hasAI || mode === 'setup') {
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 900 }}>🤖 {t('aiAssistant')}</h1>
          {hasAI && <button onClick={() => setMode('chat')} style={{ background: 'none', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#64748b', padding: '8px 16px', cursor: 'pointer', fontSize: '1.3rem' }}>← Back to Chat</button>}
        </div>
        <SetupPanel onSave={saveAI} />
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 100px)' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: 4 }}>🤖 {t('aiAssistant')}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.3rem', color: '#64748b' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
            {provider?.name} · {provider?.description}
          </div>
        </div>
        <button onClick={() => setMode('setup')}
          style={{ padding: '8px 16px', background: 'none', border: `1px solid ${provider?.color}30`, borderRadius: 8, color: provider?.color, fontSize: '1.3rem', cursor: 'pointer' }}>
          ⚙️ Change AI
        </button>
      </div>

      {/* Suggested prompts */}
      {messages.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16, flexShrink: 0 }}>
          {['Explain this concept simply', 'Summarize my last note', 'Help me study for exams', 'Create a study plan', 'Quiz me on a topic'].map(s => (
            <button key={s} onClick={() => { setInput(s); }}
              style={{ padding: '8px 14px', background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 20, color: '#818cf8', fontSize: '1.2rem', cursor: 'pointer', transition: 'all .2s' }}
              onMouseEnter={e => e.target.style.background = 'rgba(99,102,241,0.15)'}
              onMouseLeave={e => e.target.style.background = 'rgba(99,102,241,0.08)'}>
              {s}
            </button>
          ))}
        </motion.div>
      )}

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12, paddingRight: 4, marginBottom: 16 }}>
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              style={{ display: 'flex', gap: 10, flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, background: msg.role === 'user' ? 'linear-gradient(135deg, #6366f1, #4f46e5)' : `${provider?.color}20`, border: msg.role !== 'user' ? `1px solid ${provider?.color}40` : 'none' }}>
                {msg.role === 'user' ? '👤' : provider?.icon}
              </div>
              <div style={{ maxWidth: '78%', padding: '12px 16px', borderRadius: 14, fontSize: '1.4rem', lineHeight: 1.7, background: msg.role === 'user' ? 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(79,70,229,0.2))' : '#16162e', border: msg.role === 'user' ? '1px solid rgba(99,102,241,0.25)' : '1px solid rgba(255,255,255,0.07)', borderBottomRightRadius: msg.role === 'user' ? 4 : 14, borderBottomLeftRadius: msg.role !== 'user' ? 4 : 14, color: '#ddd', whiteSpace: 'pre-wrap' }}>
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {loading && (
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: `${provider?.color}20`, border: `1px solid ${provider?.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{provider?.icon}</div>
            <div style={{ padding: '14px 18px', background: '#16162e', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '14px 14px 14px 4px', display: 'flex', gap: 6 }}>
              {[0,1,2].map(i => <motion.span key={i} animate={{ y:[0,-6,0] }} transition={{ duration:0.8, delay:i*0.15, repeat:Infinity }} style={{ width:8,height:8,borderRadius:'50%',background:'#6366f1',display:'inline-block' }} />)}
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div style={{ display: 'flex', gap: 10, flexShrink: 0 }}>
        <div style={{ flex: 1, display: 'flex', gap: 10, background: '#16162e', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '8px 12px', alignItems: 'flex-end' }}>
          <textarea value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            placeholder={t('askAI')} rows={1}
            style={{ flex: 1, background: 'none', border: 'none', outline: 'none', color: '#fff', fontSize: '1.4rem', resize: 'none', fontFamily: 'inherit', maxHeight: 100, lineHeight: 1.5 }} />
        </div>
        <motion.button whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(99,102,241,0.4)' }} whileTap={{ scale: 0.97 }}
          onClick={sendMessage} disabled={!input.trim() || loading}
          style={{ padding: '12px 20px', background: input.trim() ? 'linear-gradient(135deg, #6366f1, #4f46e5)' : '#1a1a35', border: 'none', borderRadius: 12, color: input.trim() ? '#fff' : '#475569', fontSize: '1.6rem', cursor: input.trim() ? 'pointer' : 'not-allowed', transition: 'all .2s' }}>
          ➤
        </motion.button>
      </div>
    </div>
  );
}
