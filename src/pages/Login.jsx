import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const Login = () => {
  const { loginUser } = useStore();
  const navigate = useNavigate();
  
  const [creds, setCreds] = useState({ username: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = loginUser(creds.username, creds.password);

    if (result.success) {
      if (result.role === 'vendor') {
        navigate('/vendor/dashboard');
      } else {
        navigate('/catalog');
      }
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '400px', marginTop: '50px' }}>
      <form onSubmit={handleSubmit}>
        <h2 style={{ textAlign: 'center' }}>Login</h2>
        
        <label>Username</label>
        <input 
          type="text" 
          placeholder="Enter username" 
          onChange={(e) => setCreds({ ...creds, username: e.target.value })} 
          required
        />
        
        <label>Password</label>
        <input 
          type="password" 
          placeholder="Enter password" 
          onChange={(e) => setCreds({ ...creds, password: e.target.value })} 
          required
        />

        <button type="submit" className="btn-primary">Login</button>
        
        <p style={{ marginTop: '15px', textAlign: 'center' }}>
          New here? <Link to="/signup">Create an Account</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;