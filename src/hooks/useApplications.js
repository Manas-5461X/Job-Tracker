import { useApplicationContext } from '../context/ApplicationContext';

export const useApplications = () => {
  const context = useApplicationContext();
  
  if (!context) {
    throw new Error('useApplications must be used within an ApplicationProvider');
  }
  
  return context;
};
