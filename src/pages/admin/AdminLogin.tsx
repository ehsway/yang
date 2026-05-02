import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkAuth } from '../../store/auth';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkAuth(username, password)) {
      sessionStorage.setItem('ehs-admin-auth', 'true');
      navigate('/admin');
    } else {
      setError('用户名或密码错误');
    }
  };

  return (
    <div style={{
      height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#0f1923',
    }}>
      <form onSubmit={handleSubmit} style={{
        background: 'rgba(20,30,45,0.9)', border: '1px solid rgba(0,150,255,0.3)',
        borderRadius: 12, padding: 40, width: 360,
      }}>
        <h2 style={{ color: '#00d4ff', textAlign: 'center', marginBottom: 28, letterSpacing: 4 }}>
          管理端登录
        </h2>
        <div style={{ marginBottom: 16 }}>
          <input
            placeholder="用户名"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              width: '100%', padding: '10px 14px', borderRadius: 6, border: '1px solid rgba(0,150,255,0.3)',
              background: 'rgba(0,0,0,0.3)', color: '#e0e6ed', fontSize: 14, outline: 'none',
            }}
          />
        </div>
        <div style={{ marginBottom: 20 }}>
          <input
            type="password"
            placeholder="密码"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: '100%', padding: '10px 14px', borderRadius: 6, border: '1px solid rgba(0,150,255,0.3)',
              background: 'rgba(0,0,0,0.3)', color: '#e0e6ed', fontSize: 14, outline: 'none',
            }}
          />
        </div>
        {error && <p style={{ color: '#ff1744', fontSize: 13, marginBottom: 12, textAlign: 'center' }}>{error}</p>}
        <button type="submit" style={{
          width: '100%', padding: 10, borderRadius: 6, border: '1px solid #00d4ff',
          background: 'rgba(0,212,255,0.15)', color: '#00d4ff', fontSize: 16, fontWeight: 700,
          cursor: 'pointer', letterSpacing: 4,
        }}>
          登 录
        </button>
        <p style={{ color: '#556', fontSize: 12, textAlign: 'center', marginTop: 16 }}>
          默认密码: ehs2026
        </p>
      </form>
    </div>
  );
}
