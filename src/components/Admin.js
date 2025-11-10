import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Admin.css'; // ✅ Import the CSS file

const Admin = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [message, setMessage] = useState('');
  const [mode, setMode] = useState('login');
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('admin_logged_in') === 'true') {
      navigate('/dashboard');
    }
  }, [navigate]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    const endpoint =
      mode === 'create'
        ? 'https://taxtimez.com/admin_login.php?action=create'
        : 'https://taxtimez.com/admin_login.php';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const result = await res.json();
      setMessage(result.message);

      if (result.success && mode === 'login') {
        localStorage.setItem('admin_logged_in', 'true');
        localStorage.setItem('admin_username', form.username);
        navigate('/dashboard');
      }
    } catch (err) {
      setMessage('Something went wrong');
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-form-wrapper">
        <h2>{mode === 'login' ? 'Admin Login' : 'Create Admin'}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit">
            {mode === 'login' ? 'Login' : 'Create Admin'}
          </button>
          {message && <p>{message}</p>}
        </form>

        <div className="toggle-button">
          <button
            onClick={() => {
              setMode(prev => (prev === 'login' ? 'create' : 'login'));
              setMessage('');
            }}
          >
            {mode === 'login' ? 'Create Admin Account' : 'Back to Login'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Admin;
