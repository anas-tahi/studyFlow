import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

function StatCard({ icon, label, value, color, delay }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
      whileHover={{ y: -3, borderColor: color + '50' }}
      style={{ background: '#16162e', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: '20px 22px', transition: 'all .2s' }}>
      <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
      <div style={{ fontSize: '2.2rem', fontWeight: 900, color, letterSpacing: '-1px' }}>{value}</div>
      <div style={{ fontSize: '1.2rem', color: '#64748b', marginTop: 4, textTransform: 'uppercase', letterSpacing: 1 }}>{label}</div>
    </motion.div>
  );
}

export default function Dashboard() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    api.get('/notes').then(r => setNotes(r.data)).catch(() => {});
    api.get('/tasks').then(r => setTasks(r.data)).catch(() => {});
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? t('goodMorning') : hour < 18 ? t('goodAfternoon') : t('goodEvening');
  const dueTodayCount = tasks.filter(t => t.dueDate && new Date(t.dueDate).toDateString() === new Date().toDateString() && t.status !== 'done').length;
  const overdueCount = tasks.filter(t => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'done').length;

  const recentNotes = notes.slice(0, 4);
  const urgentTasks = tasks.filter(t => t.priority === 'urgent' && t.status !== 'done').slice(0, 4);

  return (
    <div>
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
        style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(99,102,241,0.04))', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 16, padding: '24px 28px', marginBottom: 28, position: 'relative', overflow: 'hidden' }}>
        <motion.div animate={{ scale: [1,1.2,1], opacity:[0.3,0.5,0.3] }} transition={{ duration:6, repeat:Infinity }}
          style={{ position:'absolute', right:-40, top:-40, width:200, height:200, background:'radial-gradient(circle, rgba(99,102,241,0.15), transparent)', borderRadius:'50%', pointerEvents:'none' }} />
        <div style={{ fontSize: '1.2rem', color: '#6366f1', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 6 }}>{greeting},</div>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: 6 }}>{user?.name} 👋</h2>
        <p style={{ fontSize: '1.4rem', color: '#64748b' }}>
          {dueTodayCount > 0 ? `You have ${dueTodayCount} ${t('tasksToday')}` : `You have ${notes.length} ${t('notesTotal')}`}
          {overdueCount > 0 && <span style={{ color: '#ef4444', marginLeft: 8 }}>· {overdueCount} overdue!</span>}
        </p>
        {!user?.aiConfig?.provider && (
          <Link to="/dashboard/ai">
            <motion.button whileHover={{ scale: 1.03 }} style={{ marginTop: 14, padding: '9px 20px', background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 8, color: '#818cf8', fontSize: '1.3rem', fontWeight: 600, cursor: 'pointer' }}>
              🤖 Setup AI Assistant →
            </motion.button>
          </Link>
        )}
      </motion.div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 16, marginBottom: 32 }}>
        <StatCard icon="📝" label="Notes" value={notes.length} color="#6366f1" delay={0.1} />
        <StatCard icon="✅" label="Tasks" value={tasks.length} color="#22c55e" delay={0.15} />
        <StatCard icon="⚡" label="Urgent" value={tasks.filter(t=>t.priority==='urgent'&&t.status!=='done').length} color="#f59e0b" delay={0.2} />
        <StatCard icon="🎯" label="Done" value={tasks.filter(t=>t.status==='done').length} color="#818cf8" delay={0.25} />
      </div>

      {/* Recent notes + urgent tasks */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Recent notes */}
        <div style={{ background: '#16162e', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>📝 Recent Notes</div>
            <Link to="/dashboard/notes" style={{ fontSize: '1.2rem', color: '#6366f1', textDecoration: 'none' }}>See all →</Link>
          </div>
          {recentNotes.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', color: '#475569', fontSize: '1.4rem' }}>
              No notes yet. <Link to="/dashboard/notes" style={{ color: '#6366f1' }}>Create one →</Link>
            </div>
          ) : recentNotes.map((note, i) => (
            <motion.div key={note._id} initial={{ opacity:0,x:-20 }} animate={{ opacity:1,x:0 }} transition={{ delay: i*0.05 }}
              style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#6366f1', marginTop: 6, flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: '1.4rem', fontWeight: 600 }}>{note.title}</div>
                <div style={{ fontSize: '1.2rem', color: '#475569' }}>{note.subject}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Urgent tasks */}
        <div style={{ background: '#16162e', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>⚡ Urgent Tasks</div>
            <Link to="/dashboard/tasks" style={{ fontSize: '1.2rem', color: '#6366f1', textDecoration: 'none' }}>See all →</Link>
          </div>
          {urgentTasks.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', color: '#475569', fontSize: '1.4rem' }}>
              No urgent tasks! 🎉
            </div>
          ) : urgentTasks.map((task, i) => (
            <motion.div key={task._id} initial={{ opacity:0,x:-20 }} animate={{ opacity:1,x:0 }} transition={{ delay: i*0.05 }}
              style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '1.4rem', fontWeight: 600 }}>{task.title}</div>
                <div style={{ fontSize: '1.2rem', color: '#475569' }}>{task.subject}</div>
              </div>
              {task.dueDate && (
                <div style={{ fontSize: '1.1rem', color: new Date(task.dueDate) < new Date() ? '#ef4444' : '#f59e0b' }}>
                  {new Date(task.dueDate).toLocaleDateString()}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
