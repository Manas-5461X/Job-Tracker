import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { ApplicationProvider } from './context/ApplicationContext';
import Sidebar from './components/Sidebar';

import Dashboard from './pages/Dashboard';
import Applications from './pages/Applications';
import AddApplication from './pages/AddApplication';
import JobDetails from './pages/JobDetails';
import Analytics from './pages/Analytics';
import Bookmarks from './pages/Bookmarks';
import { ApplicationContext } from './context/ApplicationContext';
import { useContext } from 'react';

function AppContent() {
  const { theme } = useContext(ApplicationContext);
  
  return (
    <div className="app-container" data-theme={theme}>
      <Router>
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/applications/new" element={<AddApplication />} />
            <Route path="/applications/:id" element={<AddApplication />} />
            <Route path="/applications/:id/details" element={<JobDetails />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/bookmarks" element={<Bookmarks />} />
          </Routes>
        </main>
        <ToastContainer theme="dark" position="bottom-right" />
      </Router>
    </div>
  );
}

function App() {
  return (
    <ApplicationProvider>
      <AppContent />
    </ApplicationProvider>
  );
}

export default App;
