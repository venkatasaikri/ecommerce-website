import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const Signup = () => {
  const { registerUser } = useStore();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'user'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = registerUser(formData.username, formData.password, formData.role);
    
    if (result.success) {
      alert("Registration Successful! Please Login.");
      navigate('/login');
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '400px', marginTop: '50px' }}>
      <form onSubmit={handleSubmit}>
        <h2 style={{ textAlign: 'center' }}>Sign Up</h2>
        
        <label>Username</label>
        <input 
          name="username" 
          type="text" 
          placeholder="Enter username" 
          required 
          onChange={handleChange} 
        />
        
        <label>Password</label>
        <input 
          name="password" 
          type="password" 
          placeholder="Enter password" 
          required 
          onChange={handleChange} 
        />

        <label>I am a:</label>
        <select name="role" onChange={handleChange} style={{ marginBottom: '15px' }}>
          <option value="user">Customer</option>
          <option value="vendor">Vendor</option>
        </select>

        <button type="submit" className="btn-primary">Register</button>
        
        <p style={{ marginTop: '15px', textAlign: 'center' }}>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;