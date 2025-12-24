import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/students/login', formData);
      if (res.status === 200) {
        alert('Login Successful');
        navigate('/list'); // Go to Screen 2
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', border: '1px solid #000', width: '400px', margin: '50px auto', padding: '20px' }}>
      <h3>Login Form</h3>
      <div style={{ margin: '10px' }}>
        <label>User Id (Email): </label>
        <input name="email" type="email" onChange={handleChange} placeholder="abc@gmail.com" />
      </div>
      <div style={{ margin: '10px' }}>
        <label>Password: </label>
        <input name="password" type="password" onChange={handleChange} placeholder="********" />
      </div>
      <button onClick={handleLogin} style={{ padding: '5px 20px', borderRadius: '10px', background: 'white', border: '2px solid black' }}>Login</button>
    </div>
  );
}

export default Login;