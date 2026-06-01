import React, { useState } from 'react';
import { setToken } from '../utils/Auth';

function Login({ onNavigateToRegistration, onLoginSuccess }: { onNavigateToRegistration: () => void, onLoginSuccess: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        setIsError(false);
        setMessage("Login successful!");
        
        // Save the JWT token in Local Storage
        setToken(data.token);
        
        // Tell App.tsx we are logged in
        onLoginSuccess();
      } else {
        setIsError(true);
        setMessage(data.message || "Login failed");
      }
    } catch (error) {
      setIsError(true);
      setMessage("Cannot connect to server.");
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
      <h2>Student Login</h2>
      
      {message && (
        <div style={{ color: isError ? 'red' : 'green', marginBottom: '10px' }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div>
          <label>Email Address:</label><br />
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            style={{width: '100%'}}
          />
        </div>
        
        <div>
          <label>Password:</label><br />
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            style={{width: '100%'}}
          />
        </div>
        
        <button type="submit" style={{ padding: '10px', marginTop: '10px', backgroundColor: 'green', color: 'white', border: 'none', cursor: 'pointer' }}>
          Login
        </button>
      </form>
      
      <p style={{ textAlign: 'center', marginTop: '20px' }}>
        Don't have an account? <button onClick={onNavigateToRegistration} style={{ background: 'none', border: 'none', color: 'blue', textDecoration: 'underline', cursor: 'pointer' }}>Register here</button>
      </p>
    </div>
  );
}

export default Login;
