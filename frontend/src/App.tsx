import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { SubpagePlaceholder } from './pages/SubpagePlaceholder';
import { NotFoundPage } from './pages/NotFoundPage';

export const App: React.FC = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/development" element={<SubpagePlaceholder pageKey="development" />} />
        <Route path="/scouting" element={<SubpagePlaceholder pageKey="scouting" />} />
        <Route path="/education" element={<SubpagePlaceholder pageKey="education" />} />
        <Route path="/about" element={<SubpagePlaceholder pageKey="about" />} />
        <Route path="/contact" element={<SubpagePlaceholder pageKey="contact" />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Analytics />
    </Layout>
  );
};
