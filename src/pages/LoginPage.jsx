import React, { useState } from 'react';
import { auth } from '../firebaseConfig';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';  // ✅ เพิ่ม Link

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/');
    } catch (error) {
      alert(`❌ ล็อกอินไม่สำเร็จ: ${error.message}`);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        //backgroundColor: '#ffffff',
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          maxWidth: '400px',
          width: '100%',
          padding: '2rem',
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          textAlign: 'center',
        }}
      >
        <h2 style={{ marginBottom: '1.5rem' }}>🔐 เข้าสู่ระบบ</h2>

        <input
          type="email"
          placeholder="อีเมล"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '0.75rem',
            marginBottom: '1rem',
            borderRadius: '4px',
            border: '1px solid #ccc',
          }}
        />

        <input
          type="password"
          placeholder="รหัสผ่าน"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '0.75rem',
            marginBottom: '1.5rem',
            borderRadius: '4px',
            border: '1px solid #ccc',
          }}
        />

        <button
          type="submit"
          style={{
            padding: '0.75rem 1.5rem',
            borderRadius: '4px',
            border: 'none',
            backgroundColor: '#00796b',
            color: '#fff',
            fontWeight: 'bold',
            cursor: 'pointer',
            width: '100%',
            marginBottom: '1rem',
          }}
        >
          เข้าสู่ระบบ
        </button>

        <p style={{ marginTop: '1rem' }}>
          ยังไม่มีบัญชี?{' '}
          <Link to="/register" style={{ color: '#00796b', fontWeight: 'bold' }}>
            สมัครสมาชิก
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
