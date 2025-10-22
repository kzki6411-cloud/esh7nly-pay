import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Overview from '../components/dashboard/Overview';
import Transactions from '../components/dashboard/Transactions';
import Invoices from '../components/dashboard/Invoices';
import Analytics from '../components/dashboard/Analytics';
import Settings from '../components/dashboard/Settings';

const Dashboard = () => (
  <div className="flex">
    <aside className="w-64 bg-gray-800 text-white p-4">
      <nav className="space-y-4">
        <Link to="/dashboard/overview">نظرة عامة</Link>
        <Link to="/dashboard/transactions">المعاملات</Link>
        <Link to="/dashboard/invoices">الفواتير</Link>
        <Link to="/dashboard/analytics">التحليلات</Link>
        <Link to="/dashboard/settings">الإعدادات</Link>
      </nav>
    </aside>
    <main className="flex-1">
      <Routes>
        <Route path="overview" element={<Overview />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="invoices" element={<Invoices />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
      </Routes>
    </main>
  </div>
);

export default Dashboard;
