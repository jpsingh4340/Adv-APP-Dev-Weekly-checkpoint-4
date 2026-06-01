import React, { useState } from 'react';

function Registration({ onNavigateToLogin }: { onNavigateToLogin: () => void }) {
  // State to hold all form inputs
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    gender: 'Male', 
    password: '',
    confirmPassword: ''
  });

  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  // Function to handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Function to handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic frontend validation
    if (formData.password !== formData.confirmPassword) {
      setIsError(true);
      setMessage("Passwords do not match!");
      return;
    }

    try {
      // Send data to backend
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setIsError(false);
        setMessage(data.message);
        // Clear form after successful registration
        setFormData({
            name: '', email: '', contact: '', gender: 'Male', password: '', confirmPassword: ''
        });
      } else {
        setIsError(true);
        setMessage(data.message || "Registration failed");
      }
    } catch (error) {
      setIsError(true);
      setMessage("Cannot connect to server.");
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
      <h2>Student Registration</h2>
      
      {/* Display Success or Error Message */}
      {message && (
        <div style={{ color: isError ? 'red' : 'green', marginBottom: '10px' }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div>
          <label>Name:</label><br />
          <input type="text" name="name" value={formData.name} onChange={handleChange} required style={{width: '100%'}}/>
        </div>
        
        <div>
          <label>Email Address:</label><br />
          <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{width: '100%'}}/>
        </div>
        
        <div>
          <label>Contact Number:</label><br />
          <input type="tel" name="contact" value={formData.contact} onChange={handleChange} required style={{width: '100%'}}/>
        </div>
        
        <div>
          <label>Gender:</label><br />
          <select name="gender" value={formData.gender} onChange={handleChange} style={{width: '100%'}}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        
        <div>
          <label>Password:</label><br />
          <input type="password" name="password" value={formData.password} onChange={handleChange} required style={{width: '100%'}}/>
        </div>
        
        <div>
          <label>Confirm Password:</label><br />
          <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required style={{width: '100%'}}/>
        </div>
        
        <button type="submit" style={{ padding: '10px', marginTop: '10px', backgroundColor: 'blue', color: 'white', border: 'none', cursor: 'pointer' }}>
          Register
        </button>
      </form>
      
      <p style={{ textAlign: 'center', marginTop: '20px' }}>
        Already have an account? <button onClick={onNavigateToLogin} style={{ background: 'none', border: 'none', color: 'blue', textDecoration: 'underline', cursor: 'pointer' }}>Login here</button>
      </p>
    </div>
  );
}

export default Registration;
