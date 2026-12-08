import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CameraPage from './pages/CameraPage';
import ResultPage from './pages/ResultPage';
import LoginPage from './pages/LoginPage';
import { auth } from './firebaseConfig';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import HistoryPage from './pages/HistoryPage';
import RegisterPage from './pages/RegisterPage';
import UserPage from './pages/UserPage';
import PhysioPage from './pages/PhysioPage';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    signOut(auth);
  };

  if (loading) return <p>⏳ กำลังโหลด...</p>;

  return (
    <Router>
      {/* ✅ Background Logo */}
      <div style={{
        position: 'fixed',
        top: 0,                                                   
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'url("/Logo.png")',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundSize: '350px',
        opacity: 0.15,
        pointerEvents: 'none',
        zIndex: 0
      }} />

      {/* ✅ Navigation Bar (แนวนอนเลื่อนได้) */}
      <nav
  style={{
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '1rem',
    maxWidth: '100%',
    boxSizing: 'border-box'

    

      }}>
        {user && (
          <>
            <Link to="/" style={navButton}>แบบประเมิน</Link>
            <Link to="/camera" style={navButton}>วิเคราะห์ด้วยกล้อง</Link>
            <Link to="/result" style={navButton}>ผลการประเมิน</Link>
            <Link to="/physio" style={navButton}>การกายภาพ</Link>
            <Link to="/user" style={navButton}>👤 โปรไฟล์ผู้ป่วย</Link>
            <button onClick={handleLogout} style={logoutStyle}>Logout</button>
          </>
        )}
        {!user && (
          <Link to="/login" style={navStyle}>Login</Link>
        )}
      </nav>

      {/* ✅ Route Section */}
      <div style={{ zIndex: 10, position: 'relative', padding: '1rem' }}>
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/" /> : <LoginPage />} />
          <Route path="/" element={user ? <HomePage /> : <Navigate to="/login" />} />
          <Route path="/camera" element={user ? <CameraPage /> : <Navigate to="/login" />} />
          <Route path="/result" element={user ? <ResultPage /> : <Navigate to="/login" />} />
          <Route path="/history" element={user ? <HistoryPage /> : <Navigate to="/login" />} />
          <Route path="/register" element={user ? <Navigate to="/" /> : <RegisterPage />} />
          <Route path="/user" element={user ? <UserPage /> : <Navigate to="/login" />} />
          <Route path="/physio" element={<PhysioPage />} />
        </Routes>
      </div>
    </Router>
  );
}

const navStyle = {
  padding: '0.5rem 1rem',
  border: '2px solid #00796b',
  borderRadius: '8px',
  textDecoration: 'none',
  color: '#00796b',
  fontWeight: 'bold',
  transition: 'background-color 0.3s, color 0.3s',
  whiteSpace: 'nowrap',
  flexShrink: 0,
  minWidth: '140px',
  textAlign: 'center',
  backgroundColor: 'white',
};



const logoutStyle = {
  ...navStyle,
  border: '2px solid #d32f2f',
  color: '#d32f2f',
};

const navButton = {
  flex: '1 1 auto',
  minWidth: '100px',
  maxWidth: '160px',
  padding: '0.5rem',
  textAlign: 'center',
  whiteSpace: 'nowrap',         // ❗ ไม่ให้ขึ้นบรรทัดใหม่
  overflow: 'hidden',           // ❗ ตัดข้อความล้น
  textOverflow: 'ellipsis',     // ❗ ใส่ ... ถ้าล้น
  border: '2px solid #00796b',
  borderRadius: '8px',
  textDecoration: 'none',
  color: '#00796b',
  fontWeight: 'bold',
  backgroundColor: 'white',
  transition: '0.3s'
};

export default App;
