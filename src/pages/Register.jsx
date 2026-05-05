import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Wrench, User } from 'lucide-react';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('client');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password) {
      setError('Барлық өрістерді толтырыңыз!');
      return;
    }
    if (password.length < 6) {
      setError('Құпия сөз кемінде 6 таңба болуы тиіс!');
      return;
    }

    const result = register(name, email, password, role);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card animate-in">
        <h1>Тіркелу</h1>
        <p className="subtitle">ServiceFind платформасына қосылыңыз</p>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Аты-жөні</label>
            <input type="text" className="form-input" placeholder="Мысалы: Ерлан" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" className="form-input" placeholder="email@example.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Құпия сөз</label>
            <input type="password" className="form-input" placeholder="Кемінде 6 таңба" value={password} onChange={e => setPassword(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Рөліңізді таңдаңыз</label>
            <div className="role-selector">
              <div className={`role-option ${role === 'client' ? 'active' : ''}`} onClick={() => setRole('client')}>
                <User size={24} style={{ margin: '0 auto 0.5rem' }} />
                <h4>Клиент</h4>
                <p>Қызмет іздеймін</p>
              </div>
              <div className={`role-option ${role === 'worker' ? 'active' : ''}`} onClick={() => setRole('worker')}>
                <Wrench size={24} style={{ margin: '0 auto 0.5rem' }} />
                <h4>Маман</h4>
                <p>Қызмет көрсетемін</p>
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Тіркелу</button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Аккаунтыңыз бар ма? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Кіру</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
