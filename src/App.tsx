import { useState, useEffect } from 'react';
import Registration from './components/Registration';
import Login from './components/Login';
import { isAuthenticated, removeToken } from './utils/Auth';

function App() {
  // 'login', 'register', 'dashboard'
  const [currentView, setCurrentView] = useState<'login' | 'register' | 'dashboard'>('login');

  useEffect(() => {
    // Check if user is already logged in when the app loads
    if (isAuthenticated()) {
      setCurrentView('dashboard');
    }
  }, []);

  const handleLogout = () => {
    removeToken();
    setCurrentView('login');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>School Students Registration App</h1>
      
      {currentView === 'register' && (
        <Registration onNavigateToLogin={() => setCurrentView('login')} />
      )}

      {currentView === 'login' && (
        <Login 
          onNavigateToRegistration={() => setCurrentView('register')} 
          onLoginSuccess={() => setCurrentView('dashboard')} 
        />
      )}

      {currentView === 'dashboard' && (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <h2>Welcome to the Student Dashboard!</h2>
          <p>You have successfully logged in securely using JWT.</p>
          <button onClick={handleLogout} style={{ padding: '10px 20px', backgroundColor: 'red', color: 'white', border: 'none', cursor: 'pointer' }}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
