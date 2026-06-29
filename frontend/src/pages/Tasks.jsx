import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import api from '../api';

const COLS = ['todo', 'in-progress', 'done'];
const COL_ICONS = { 'todo': '📋', 'in-progress': '⚡', 'done': '✅' };
const COL_COLORS = { 'todo': '#6366f1', 'in-progress': '#f59e0b', 'done': '#22c55e' };
const PRIORITY_COLORS = { low: '#64748b', normal: '#6366f1', urgent: '#ef4444' };

function TaskModal({ task, onClose, onSave }) {
  const { t } = useTranslation();
  const [form, setForm] = useState(task || { title: '', description: '', subject: 'General', priority: 'normal', status: 'todo', dueDate: '' });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
        style={{ background: '#16162e', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 18, padding: 28, width: '100%', maxWidth: 520 }}>
        <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 20 }}>{task ? t('edit') : t('newTask')}</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <input placeholder={t('title')} value={form.title} onChange={e => setForm({...form, title: e.target.value})}
            style={{ padding: '12px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#fff', fontSize: '1.4rem', outline: 'none', boxSizing: 'border-box' }}
            onFocus={e => e.target.style.borderColor = '#6366f1'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
          <textarea placeholder={t('description')} value={form.description} onChange={e => setForm({...form, description: e.target.value})}
            rows={3} style={{ padding: '12px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#fff', fontSize: '1.4rem', outline: 'none', resize: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { label: t('priority'), key: 'priority', opts: ['low','normal','urgent'] },
              { label: t('status'), key: 'status', opts: ['todo','in-progress','done'] },
            ].map(f => (
              <div key={f.key}>
                <label style={{ fontSize: '1.1rem', color: '#64748b', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 1 }}>{f.label}</label>
                <select value={form[f.key]} onChange={e => setForm({...form, [f.key]: e.target.value})}
                  style={{ width: '100%', padding: '10px 12px', background: '#1a1a35', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, color: '#ccc', fontSize: '1.3rem', outline: 'none' }}>
                  {f.opts.map(o => <option key={o} value={o} style={{ background: '#1a1a35' }}>{t(o) || o}</option>)}
                </select>
              </div>
            ))}
          </div>
          <div>
            <label style={{ fontSize: '1.1rem', color: '#64748b', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 1 }}>{t('dueDate')}</label>
            <input type="date" value={form.dueDate ? form.dueDate.split('T')[0] : ''} onChange={e => setForm({...form, dueDate: e.target.value})}
              style={{ width: '100%', padding: '10px 12px', background: '#1a1a35', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, color: '#ccc', fontSize: '1.3rem', outline: 'none', boxSizing: 'border-box' }} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
          <button onClick={onClose} style={{ flex: 1, padding: 12, background: 'none', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#64748b', fontSize: '1.4rem', cursor: 'pointer' }}>{t('cancel')}</button>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => onSave(form)}
            style={{ flex: 2, padding: 12, background: 'linear-gradient(135deg, #6366f1, #4f46e5)', border: 'none', borderRadius: 10, color: '#fff', fontSize: '1.4rem', fontWeight: 700, cursor: 'pointer' }}>
            {t('save')}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Tasks() {
  const { t } = useTranslation();
  const [tasks, setTasks] = useState([]);
  const [modal, setModal] = useState(null);

  const fetchTasks = async () => {
    const res = await api.get('/tasks');
    setTasks(res.data);
  };

  useEffect(() => { fetchTasks(); }, []);

  const saveTask = async (form) => {
    if (modal._id) await api.put(`/tasks/${modal._id}`, form);
    else await api.post('/tasks', form);
    setModal(null);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const moveTask = async (task, newStatus) => {
    await api.put(`/tasks/${task._id}`, { status: newStatus });
    fetchTasks();
  };

  const getCol = (status) => tasks.filter(t => t.status === status);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: 4 }}>✅ {t('tasks')}</h1>
          <p style={{ color: '#64748b', fontSize: '1.4rem' }}>{tasks.filter(t=>t.status!=='done').length} remaining</p>
        </div>
        <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} onClick={() => setModal({})}
          style={{ padding: '11px 22px', background: 'linear-gradient(135deg, #6366f1, #4f46e5)', border: 'none', borderRadius: 10, color: '#fff', fontSize: '1.4rem', fontWeight: 700, cursor: 'pointer' }}>
          + {t('newTask')}
        </motion.button>
      </div>

      {/* Kanban */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        {COLS.map(col => (
          <div key={col} style={{ background: '#12122a', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, overflow: 'hidden' }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 18 }}>{COL_ICONS[col]}</span>
              <span style={{ fontSize: '1.4rem', fontWeight: 700, color: COL_COLORS[col] }}>{t(col) || col}</span>
              <span style={{ marginLeft: 'auto', background: `${COL_COLORS[col]}20`, color: COL_COLORS[col], padding: '2px 8px', borderRadius: 20, fontSize: '1.2rem', fontWeight: 600 }}>
                {getCol(col).length}
              </span>
            </div>
            <div style={{ padding: 12, minHeight: 200, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <AnimatePresence>
                {getCol(col).map((task, i) => {
                  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'done';
                  return (
                    <motion.div key={task._id}
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ delay: i * 0.04 }}
                      whileHover={{ y: -2 }}
                      style={{ background: '#16162e', border: `1px solid ${isOverdue ? 'rgba(239,68,68,0.3)' : 'rgba(255,255,255,0.07)'}`, borderRadius: 10, padding: '13px 14px', cursor: 'pointer', transition: 'border-color .2s' }}
                      onClick={() => setModal(task)}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                        <span style={{ fontSize: '1.4rem', fontWeight: 600, flex: 1, paddingRight: 8 }}>{task.title}</span>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: PRIORITY_COLORS[task.priority], flexShrink: 0, marginTop: 4 }} />
                      </div>
                      {task.description && <div style={{ fontSize: '1.2rem', color: '#475569', marginBottom: 8, lineHeight: 1.5 }}>{task.description}</div>}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '1.1rem', color: '#475569' }}>{task.subject}</span>
                        {task.dueDate && <span style={{ fontSize: '1.1rem', color: isOverdue ? '#ef4444' : '#64748b' }}>{new Date(task.dueDate).toLocaleDateString()}</span>}
                      </div>
                      <div style={{ display: 'flex', gap: 4, marginTop: 10 }} onClick={e => e.stopPropagation()}>
                        {COLS.filter(c => c !== col).map(c => (
                          <button key={c} onClick={() => moveTask(task, c)}
                            style={{ flex: 1, padding: '5px', background: `${COL_COLORS[c]}15`, border: `1px solid ${COL_COLORS[c]}30`, borderRadius: 6, color: COL_COLORS[c], fontSize: '1.1rem', cursor: 'pointer' }}>
                            {COL_ICONS[c]}
                          </button>
                        ))}
                        <button onClick={() => deleteTask(task._id)}
                          style={{ padding: '5px 8px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 6, color: '#ef4444', fontSize: '1.1rem', cursor: 'pointer' }}>
                          🗑
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              {getCol(col).length === 0 && (
                <div style={{ textAlign: 'center', color: '#2d2d4a', fontSize: '1.3rem', padding: '20px 0' }}>Drop tasks here</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {modal !== null && <TaskModal task={modal._id ? modal : null} onClose={() => setModal(null)} onSave={saveTask} />}
      </AnimatePresence>
    </div>
  );
}
