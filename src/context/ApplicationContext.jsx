import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { fetchMockApplications } from '../services/api';

// Fixed IDs of the 10 pre-seeded demo applications
const DEMO_IDS = ['TCS-SE-1','I-TA-2','W-SSE-3','HCL-LD-4','TM-CA-5','G-SEL-6','M-SDEII-7','A-SDEI-8','A-AD-9','C-FD-10'];

export const ApplicationContext = createContext();

export const useApplicationContext = () => {
  return useContext(ApplicationContext);
};

export const ApplicationProvider = ({ children }) => {
  const [applications, setApplications] = useLocalStorage('applications', null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useLocalStorage('theme', 'dark');
  const [isInitialized, setIsInitialized] = useLocalStorage('job-app-initialized', false);

  useEffect(() => {
    const initData = async () => {
      if (!isInitialized) {
        const data = await fetchMockApplications();
        setApplications(data);
        setIsInitialized(true);
      }
      setLoading(false);
    };
    initData();
  }, [isInitialized, setApplications, setIsInitialized]);

  const addApplication = (app) => setApplications(prev => [app, ...prev]);
  
  const updateApplication = (id, updatedApp) => {
    setApplications(prev => prev.map(app => app.id === id ? { ...app, ...updatedApp } : app));
  };
  
  const deleteApplication = (id) => {
    setApplications(prev => prev.filter(app => app.id !== id));
  };
  
  const toggleBookmark = useCallback((id) => {
    setApplications(prev => prev.map(app => 
      app.id === id ? { ...app, bookmarked: !app.bookmarked } : app
    ));
  }, [setApplications]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, [setTheme]);

  const addDemoData = useCallback(async () => {
    const demoApps = await fetchMockApplications();
    setApplications(prev => {
      const existingIds = new Set(prev.map(a => a.id));
      const toAdd = demoApps.filter(a => !existingIds.has(a.id));
      return [...toAdd, ...prev];
    });
  }, [setApplications]);

  const removeDemoData = useCallback(() => {
    setApplications(prev => prev.filter(a => !DEMO_IDS.includes(a.id)));
  }, [setApplications]);

  const value = {
    applications: applications || [],
    loading,
    theme,
    addApplication,
    updateApplication,
    deleteApplication,
    toggleBookmark,
    toggleTheme,
    addDemoData,
    removeDemoData,
  };

  return (
    <ApplicationContext.Provider value={value}>
      {children}
    </ApplicationContext.Provider>
  );
};
