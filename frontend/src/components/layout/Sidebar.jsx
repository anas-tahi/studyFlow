import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const NAV = [
  { to: '/dashboard', icon: '🏠', key: 'dashboard', exact: true },
  { to: '/dashboard/notes', icon: '📝', key: 'notes' },
  { to: '/dashboard/tasks', icon: '✅', key: 'tasks' },
  { to: '/dashboard/ai', icon: '🤖', key: 'aiAssistant' },
  { to: '/dashboard/groups', icon: '👥', key: 'groups' },
  { to: '/dashboard/settings', icon: '⚙️', key: 'settings' },
];

export default function Sidebar() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const location = useLocation();
  const isActive = (to, exact) => exact ? location.pathname === to : location.pathname.startsWith(to) && !(exact && location.pathname !== to);

  const s = {
    sidebar: { width: 220, background: 'var(--bg2)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', padding: '20px 10px', position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 100 },
    logo: { display: 'flex', alignItems: 'center', gap: 10, padding: '0 8px 20px', borderBottom: '1px solid var(--border)', marginBottom: 14 },
    logoText: { fontSize: '1.6rem', fontWeight: 900, color: 'var(--text)' },
    navItem: (active) => ({ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', borderRadius: 10, background: active ? 'rgba(230,28,28,0.12)' : 'transparent', border: `1px solid ${active ? 'rgba(230,28,28,0.3)' : 'transparent'}`, color: active ? 'var(--accent)' : 'var(--text2)', fontSize: '1.4rem', fontWeight: active ? 600 : 400, transition: 'all .2s', cursor: 'pointer', marginBottom: 3, textDecoration: 'none', }),
  };

  return (
    <motion.aside initial={{ x: -80 }} animate={{ x: 0 }} transition={{ duration: 0.4 }} style={s.sidebar}>
      {/* Logo */}
      <div style={s.logo}>
        <span style={{ fontSize: 24 }}>📚</span>
        <span style={s.logoText}>Study<span style={{ color: 'var(--accent)' }}>Flow</span></span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {NAV.map(item => {
          const active = item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to);
          return (
            <Link key={item.to} to={item.to} style={s.navItem(active)}>
              <span style={{ fontSize: 17 }}>{item.icon}</span>
              {t(item.key)}
            </Link>
          );
        })}
      </nav>

      {/* Theme toggle */}
      <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
        onClick={toggle}
        style={{ width: '100%', padding: '9px', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text2)', fontSize: '1.3rem', cursor: 'pointer', marginBottom: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </motion.button>

      {/* User */}
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 8px', marginBottom: 8 }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), #8b0000)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 700, color: '#fff', flexShrink: 0 }}>
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '1.3rem', fontWeight: 600, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name}</div>
            <div style={{ fontSize: '1.1rem', color: 'var(--text3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.email}</div>
          </div>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          onClick={logout}
          style={{ width: '100%', padding: '8px', background: 'none', border: '1px solid rgba(230,28,28,0.2)', borderRadius: 8, color: 'var(--accent)', fontSize: '1.3rem', cursor: 'pointer' }}>
          {t('logout')}
        </motion.button>
      </div>
    </motion.aside>
  );
}
