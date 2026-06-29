import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { io } from 'socket.io-client';

export default function Groups() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [groups, setGroups] = useState([]);
  const [active, setActive] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [showJoin, setShowJoin] = useState(false);
  const [newForm, setNewForm] = useState({ name: '', subject: '', description: '' });
  const [joinCode, setJoinCode] = useState('');
  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    socketRef.current = io(process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000');
    socketRef.current.on('new-message', (msg) => setMessages(prev => [...prev, msg]));
    fetchGroups();
    return () => socketRef.current?.disconnect();
  }, []);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const fetchGroups = async () => {
    const res = await api.get('/groups');
    setGroups(res.data);
  };

  const selectGroup = async (group) => {
    setActive(group);
    const res = await api.get(`/groups/${group._id}`);
    setMessages(res.data.messages || []);
    socketRef.current?.emit('join-group', group._id);
  };

  const sendMsg = () => {
    if (!input.trim() || !active) return;
    socketRef.current?.emit('send-message', { groupId: active._id, userId: user.id, userName: user.name, text: input.trim() });
    setInput('');
  };

  const createGroup = async () => {
    await api.post('/groups', newForm);
    setShowNew(false);
    setNewForm({ name: '', subject: '', description: '' });
    fetchGroups();
  };

  const joinGroup = async () => {
    await api.post('/groups/join', { inviteCode: joinCode.trim().toUpperCase() });
    setShowJoin(false);
    setJoinCode('');
    fetchGroups();
  };

  return (
    <div style={{ height: 'calc(100vh - 80px)', display: 'flex', gap: 16 }}>
      {/* Sidebar */}
      <div style={{ width: 260, background: '#12122a', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, display: 'flex', flexDirection: 'column', overflow: 'hidden', flexShrink: 0 }}>
        <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: 10 }}>👥 {t('groups')}</h2>
          <div style={{ display: 'flex', gap: 6 }}>
            <button onClick={() => setShowNew(true)}
              style={{ flex: 1, padding: '8px', background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 8, color: '#818cf8', fontSize: '1.2rem', cursor: 'pointer' }}>
              + {t('createGroup')}
            </button>
            <button onClick={() => setShowJoin(true)}
              style={{ flex: 1, padding: '8px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, color: '#64748b', fontSize: '1.2rem', cursor: 'pointer' }}>
              {t('joinGroup')}
            </button>
          </div>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: 8 }}>
          {groups.length === 0 ? (
            <div style={{ padding: 20, textAlign: 'center', color: '#475569', fontSize: '1.3rem' }}>No groups yet</div>
          ) : groups.map(g => (
            <motion.div key={g._id} whileHover={{ x: 2 }}
              onClick={() => selectGroup(g)}
              style={{ padding: '11px 12px', borderRadius: 10, cursor: 'pointer', background: active?._id === g._id ? 'rgba(99,102,241,0.15)' : 'transparent', border: `1px solid ${active?._id === g._id ? 'rgba(99,102,241,0.3)' : 'transparent'}`, marginBottom: 4, transition: 'all .2s' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 600, color: active?._id === g._id ? '#818cf8' : '#fff', marginBottom: 2 }}>{g.name}</div>
              <div style={{ fontSize: '1.2rem', color: '#475569' }}>{g.subject} · {g.members?.length || 1} members</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Chat */}
      <div style={{ flex: 1, background: '#12122a', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {!active ? (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12, color: '#475569' }}>
            <div style={{ fontSize: 48 }}>👥</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>Select a group to chat</div>
          </div>
        ) : (
          <>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '1.6rem', fontWeight: 700 }}>{active.name}</div>
                <div style={{ fontSize: '1.2rem', color: '#64748b' }}>{active.subject}</div>
              </div>
              <div style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 8, padding: '6px 12px', fontSize: '1.2rem', color: '#818cf8' }}>
                Code: <strong>{active.inviteCode}</strong>
              </div>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {messages.map((msg, i) => {
                const isMe = msg.userId?.toString() === user?.id?.toString();
                return (
                  <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                    style={{ display: 'flex', flexDirection: isMe ? 'row-reverse' : 'row', gap: 8 }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: isMe ? 'linear-gradient(135deg, #6366f1, #4f46e5)' : '#1a1a35', border: isMe ? 'none' : '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', fontWeight: 700, flexShrink: 0 }}>
                      {msg.userName?.[0]?.toUpperCase()}
                    </div>
                    <div style={{ maxWidth: '70%' }}>
                      {!isMe && <div style={{ fontSize: '1.1rem', color: '#64748b', marginBottom: 3 }}>{msg.userName}</div>}
                      <div style={{ padding: '10px 14px', background: isMe ? 'rgba(99,102,241,0.2)' : '#1a1a35', border: `1px solid ${isMe ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.06)'}`, borderRadius: isMe ? '12px 12px 4px 12px' : '12px 12px 12px 4px', fontSize: '1.3rem', color: '#ddd', lineHeight: 1.5 }}>
                        {msg.text}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
            <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 10 }}>
              <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMsg()}
                placeholder={t('typeMessage')}
                style={{ flex: 1, padding: '10px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#fff', fontSize: '1.4rem', outline: 'none' }} />
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} onClick={sendMsg}
                style={{ padding: '10px 18px', background: 'linear-gradient(135deg, #6366f1, #4f46e5)', border: 'none', borderRadius: 10, color: '#fff', fontSize: '1.4rem', cursor: 'pointer' }}>
                ➤
              </motion.button>
            </div>
          </>
        )}
      </div>

      {/* Modals */}
      <AnimatePresence>
        {(showNew || showJoin) && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
            onClick={e => { if (e.target === e.currentTarget) { setShowNew(false); setShowJoin(false); } }}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              style={{ background: '#16162e', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 18, padding: 28, width: '100%', maxWidth: 440 }}>
              {showNew ? (
                <>
                  <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 18 }}>Create Study Group</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {[{ key: 'name', ph: 'Group name', label: 'Name' }, { key: 'subject', ph: 'Subject', label: 'Subject' }, { key: 'description', ph: 'Description (optional)', label: 'Description' }].map(f => (
                      <div key={f.key}>
                        <label style={{ fontSize: '1.1rem', color: '#64748b', display: 'block', marginBottom: 5, textTransform: 'uppercase', letterSpacing: 1 }}>{f.label}</label>
                        <input placeholder={f.ph} value={newForm[f.key]} onChange={e => setNewForm({...newForm, [f.key]: e.target.value})}
                          style={{ width: '100%', padding: '11px 13px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#fff', fontSize: '1.4rem', outline: 'none', boxSizing: 'border-box' }} />
                      </div>
                    ))}
                    <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
                      <button onClick={() => setShowNew(false)} style={{ flex: 1, padding: 11, background: 'none', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#64748b', fontSize: '1.4rem', cursor: 'pointer' }}>Cancel</button>
                      <button onClick={createGroup} style={{ flex: 2, padding: 11, background: 'linear-gradient(135deg, #6366f1, #4f46e5)', border: 'none', borderRadius: 10, color: '#fff', fontSize: '1.4rem', fontWeight: 700, cursor: 'pointer' }}>Create Group</button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 18 }}>Join Group</h3>
                  <label style={{ fontSize: '1.2rem', color: '#64748b', display: 'block', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>{t('inviteCode')}</label>
                  <input placeholder="e.g. AB3F" value={joinCode} onChange={e => setJoinCode(e.target.value.toUpperCase())}
                    style={{ width: '100%', padding: '12px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 10, color: '#fff', fontSize: '1.8rem', fontWeight: 700, letterSpacing: 4, outline: 'none', textAlign: 'center', boxSizing: 'border-box', marginBottom: 14 }} />
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button onClick={() => setShowJoin(false)} style={{ flex: 1, padding: 11, background: 'none', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#64748b', fontSize: '1.4rem', cursor: 'pointer' }}>Cancel</button>
                    <button onClick={joinGroup} style={{ flex: 2, padding: 11, background: 'linear-gradient(135deg, #6366f1, #4f46e5)', border: 'none', borderRadius: 10, color: '#fff', fontSize: '1.4rem', fontWeight: 700, cursor: 'pointer' }}>Join →</button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
