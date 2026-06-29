import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import api from '../api';

const COLORS = ['#1a1a35', '#1a2535', '#251a35', '#1a3525', '#35251a'];
const SUBJECTS = ['General', 'Math', 'Physics', 'Computer Science', 'History', 'Languages', 'Biology', 'Chemistry', 'Literature', 'Other'];

function NoteModal({ note, onClose, onSave }) {
  const { t } = useTranslation();
  const [form, setForm] = useState(note || { title: '', content: '', subject: 'General', tags: [], color: COLORS[0] });
  const [tag, setTag] = useState('');

  const addTag = () => { if (tag && !form.tags.includes(tag)) { setForm({ ...form, tags: [...form.tags, tag] }); setTag(''); } };
  const removeTag = (t) => setForm({ ...form, tags: form.tags.filter(x => x !== t) });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
        style={{ background: '#16162e', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 18, padding: 28, width: '100%', maxWidth: 640, maxHeight: '90vh', overflowY: 'auto' }}>
        <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 20 }}>{note ? t('edit') : t('newNote')}</h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <input placeholder={t('title')} value={form.title} onChange={e => setForm({...form, title: e.target.value})}
            style={{ width: '100%', padding: '12px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#fff', fontSize: '1.5rem', fontWeight: 600, outline: 'none', boxSizing: 'border-box' }}
            onFocus={e => e.target.style.borderColor = '#6366f1'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />

          <select value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}
            style={{ padding: '11px 14px', background: '#1a1a35', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#ccc', fontSize: '1.4rem', outline: 'none' }}>
            {SUBJECTS.map(s => <option key={s} value={s} style={{ background: '#1a1a35' }}>{s}</option>)}
          </select>

          <textarea placeholder={t('content')} value={form.content} onChange={e => setForm({...form, content: e.target.value})}
            rows={10} style={{ width: '100%', padding: '12px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#fff', fontSize: '1.4rem', outline: 'none', resize: 'vertical', fontFamily: 'inherit', lineHeight: 1.6, boxSizing: 'border-box' }}
            onFocus={e => e.target.style.borderColor = '#6366f1'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />

          {/* Tags */}
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
              {form.tags.map(tg => (
                <span key={tg} style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)', color: '#818cf8', padding: '3px 10px', borderRadius: 20, fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  {tg} <button onClick={() => removeTag(tg)} style={{ background: 'none', border: 'none', color: '#818cf8', cursor: 'pointer', fontSize: 14, lineHeight: 1 }}>×</button>
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input placeholder="Add tag..." value={tag} onChange={e => setTag(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTag()}
                style={{ flex: 1, padding: '9px 12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, color: '#fff', fontSize: '1.3rem', outline: 'none' }} />
              <button onClick={addTag} style={{ padding: '9px 14px', background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 8, color: '#818cf8', cursor: 'pointer', fontSize: '1.3rem' }}>+</button>
            </div>
          </div>

          {/* Color picker */}
          <div>
            <label style={{ fontSize: '1.2rem', color: '#64748b', display: 'block', marginBottom: 8 }}>Card Color</label>
            <div style={{ display: 'flex', gap: 8 }}>
              {COLORS.map(c => (
                <button key={c} onClick={() => setForm({...form, color: c})}
                  style={{ width: 28, height: 28, borderRadius: '50%', background: c, border: form.color === c ? '2px solid #6366f1' : '2px solid transparent', cursor: 'pointer', transition: 'border .2s' }} />
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
          <button onClick={onClose}
            style={{ flex: 1, padding: 12, background: 'none', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#64748b', fontSize: '1.4rem', cursor: 'pointer' }}>
            {t('cancel')}
          </button>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={() => onSave(form)}
            style={{ flex: 2, padding: 12, background: 'linear-gradient(135deg, #6366f1, #4f46e5)', border: 'none', borderRadius: 10, color: '#fff', fontSize: '1.4rem', fontWeight: 700, cursor: 'pointer' }}>
            {t('save')}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Notes() {
  const { t } = useTranslation();
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('');
  const [modal, setModal] = useState(null); // null | 'new' | note obj
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    const params = {};
    if (search) params.search = search;
    if (subject) params.subject = subject;
    const res = await api.get('/notes', { params });
    setNotes(res.data);
    setLoading(false);
  };

  useEffect(() => { fetchNotes(); }, [search, subject]);

  const saveNote = async (form) => {
    if (modal._id) {
      await api.put(`/notes/${modal._id}`, form);
    } else {
      await api.post('/notes', form);
    }
    setModal(null);
    fetchNotes();
  };

  const deleteNote = async (id) => {
    if (window.confirm('Delete this note?')) {
      await api.delete(`/notes/${id}`);
      fetchNotes();
    }
  };

  const togglePin = async (note) => {
    await api.put(`/notes/${note._id}`, { isPinned: !note.isPinned });
    fetchNotes();
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: 4 }}>📝 {t('notes')}</h1>
          <p style={{ color: '#64748b', fontSize: '1.4rem' }}>{notes.length} notes</p>
        </div>
        <motion.button whileHover={{ scale: 1.04, boxShadow: '0 0 20px rgba(99,102,241,0.4)' }} whileTap={{ scale: 0.97 }}
          onClick={() => setModal({})}
          style={{ padding: '11px 22px', background: 'linear-gradient(135deg, #6366f1, #4f46e5)', border: 'none', borderRadius: 10, color: '#fff', fontSize: '1.4rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
          + {t('newNote')}
        </motion.button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
        <input placeholder={t('search')} value={search} onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: 200, padding: '10px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#fff', fontSize: '1.4rem', outline: 'none' }} />
        <select value={subject} onChange={e => setSubject(e.target.value)}
          style={{ padding: '10px 14px', background: '#16162e', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#ccc', fontSize: '1.4rem', outline: 'none' }}>
          <option value="">All subjects</option>
          {SUBJECTS.map(s => <option key={s} value={s} style={{ background: '#16162e' }}>{s}</option>)}
        </select>
      </div>

      {/* Notes grid */}
      {loading ? (
        <div style={{ textAlign: 'center', color: '#475569', padding: 40 }}>Loading...</div>
      ) : notes.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          style={{ textAlign: 'center', padding: '60px 20px', color: '#475569' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📝</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 600, marginBottom: 8 }}>No notes yet</div>
          <div style={{ fontSize: '1.4rem', marginBottom: 20 }}>Create your first note to get started</div>
          <button onClick={() => setModal({})}
            style={{ padding: '11px 22px', background: '#6366f1', border: 'none', borderRadius: 10, color: '#fff', fontSize: '1.4rem', fontWeight: 600, cursor: 'pointer' }}>
            + Create Note
          </button>
        </motion.div>
      ) : (
        <motion.div layout style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          <AnimatePresence>
            {notes.map((note, i) => (
              <motion.div key={note._id} layout
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}
                style={{ background: note.color || '#1a1a35', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: 20, cursor: 'pointer', position: 'relative', transition: 'box-shadow .3s' }}
                onClick={() => setModal(note)}>
                {note.isPinned && <span style={{ position: 'absolute', top: 12, right: 12, fontSize: 16 }}>📌</span>}
                <div style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 8, paddingRight: 24 }}>{note.title}</div>
                <div style={{ fontSize: '1.1rem', color: '#6366f1', marginBottom: 8 }}>{note.subject}</div>
                <div style={{ fontSize: '1.3rem', color: '#64748b', lineHeight: 1.6, marginBottom: 14, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {note.content || 'Empty note...'}
                </div>
                {note.tags?.length > 0 && (
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
                    {note.tags.map(tg => (
                      <span key={tg} style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8', padding: '2px 8px', borderRadius: 20, fontSize: '1.1rem' }}>{tg}</span>
                    ))}
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 10 }}>
                  <span style={{ fontSize: '1.1rem', color: '#475569' }}>{new Date(note.updatedAt).toLocaleDateString()}</span>
                  <div style={{ display: 'flex', gap: 6 }} onClick={e => e.stopPropagation()}>
                    <button onClick={() => togglePin(note)}
                      style={{ background: 'none', border: 'none', color: '#475569', cursor: 'pointer', fontSize: 16, padding: 4 }} title={note.isPinned ? t('unpin') : t('pin')}>
                      📌
                    </button>
                    <button onClick={() => deleteNote(note._id)}
                      style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: 14, padding: 4 }}>🗑</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <AnimatePresence>
        {modal !== null && <NoteModal note={modal._id ? modal : null} onClose={() => setModal(null)} onSave={saveNote} />}
      </AnimatePresence>
    </div>
  );
}
