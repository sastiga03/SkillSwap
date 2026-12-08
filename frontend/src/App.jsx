import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { AppDataProvider } from './context/AppDataContext';
import { ToastProvider } from './context/ToastContext';
import ToastContainer from './components/common/ToastContainer';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <AppDataProvider>
          <AppRoutes />
          <ToastContainer />
        </AppDataProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
