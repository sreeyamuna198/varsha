import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const backgroundImage = 'https://images.unsplash.com/photo-1550565118-3a14e8d0386f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

const Login = ({ setIsAuthenticated }) => {
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setAccount('');
    setPassword('');
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if(account === "123456" && password === "password") {
      setIsAuthenticated(true);
      navigate('/dashboard');
    } else {
      alert("Invalid credentials!");
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>
      <form style={styles.form} onSubmit={handleLogin}>

        <h2 style={styles.title}>Welcome Back</h2>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Account Number</label>
          <input
            type="text"
            style={styles.input}
            value={account}
            onChange={e => setAccount(e.target.value)}
            autoComplete="off"
            required
            placeholder="Enter your account number"
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Password</label>
          <input
            type="password"
            style={styles.input}
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoComplete="new-password"
            required
            placeholder="Enter your password"
          />
        </div>

        <button type="submit" style={styles.button}>Login</button>
      </form>
    </div>
  );
};

const styles = {
  page: {
    position: 'relative',
    height: '100vh',
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(0, 47, 77, 0.6)', // navy blue translucent overlay
    zIndex: 0,
  },
  form: {
    position: 'relative',
    zIndex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: '40px 30px',
    borderRadius: 16,
    boxShadow: '0 15px 30px rgba(0,0,0,0.3)',
    width: 360,
    display: 'flex',
    flexDirection: 'column',
    animation: 'fadeIn 0.8s ease forwards',
  },
  title: {
    marginBottom: 30,
    fontWeight: '700',
    color: '#003366',
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 20,
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: 6,
    fontWeight: '600',
    color: '#004080',
  },
  input: {
    padding: '10px 14px',
    fontSize: 16,
    borderRadius: 8,
    border: '2px solid #ccc',
    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
    outline: 'none',
  },
  button: {
    padding: '12px',
    fontSize: 18,
    fontWeight: '700',
    borderRadius: 10,
    border: 'none',
    backgroundColor: '#0077FF',
    color: 'white',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease, box-shadow 0.3s ease',
    boxShadow: '0 6px 12px rgba(0, 119, 255, 0.5)',
  },
  // Adding pseudo-classes in JS styles (you'll need CSS for hover/focus in real app)
};

// For animation, add this CSS globally in your styles:
// @keyframes fadeIn {
//   from { opacity: 0; transform: translateY(20px); }
//   to { opacity: 1; transform: translateY(0); }
// }

// You could also add input focus effect via CSS like:
// input:focus {
//   border-color: #0077FF;
//   box-shadow: 0 0 10px #0077FF;
// }

export default Login;
