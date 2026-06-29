import React from 'react';
import { Outlet, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '../components/layout/Sidebar';
import Dashboard from './Dashboard';
import Notes from './Notes';
import Tasks from './Tasks';
import AIAssistant from './AIAssistant';
import Groups from './Groups';
import Settings from './Settings';

export default function DashboardLayout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Inter, system-ui, sans-serif', background: '#0d0d1a', color: '#fff' }}>
      <Sidebar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ flex: 1, marginLeft: 220, padding: '28px 32px', minHeight: '100vh', overflowY: 'auto' }}>
        <Routes>
          <Route index element={<Dashboard />} />
          <Route path="notes" element={<Notes />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="ai" element={<AIAssistant />} />
          <Route path="groups" element={<Groups />} />
          <Route path="settings" element={<Settings />} />
        </Routes>
      </motion.main>
    </div>
  );
}
