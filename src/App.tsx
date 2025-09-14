import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import TablesPage from './pages/TablesPage';
import ChartsPage from './pages/ChartsPage';
import FormsPage from './pages/FormsPage';
import ComponentExamples from './examples/ComponentExamples';
import './index.css';

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/tables" element={<TablesPage />} />
            <Route path="/charts" element={<ChartsPage />} />
            <Route path="/forms" element={<FormsPage />} />
            <Route path="/examples" element={<ComponentExamples />} />
          </Routes>
        </MainLayout>
      </Router>
    </ThemeProvider>
  );
}

export default App;