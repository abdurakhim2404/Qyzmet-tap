import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Bell, MessageSquare, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="app-header">
      <Link to={currentUser ? '/dashboard' : '/'}>
        <div className="logo">
          <MapPin size={22} color="#f97316" />
          Service<span>Find</span>
        </div>
      </Link>

      {currentUser ? (
        <>
          <nav className="nav-links">
            <Link to="/dashboard">Басты бет</Link>
            <Link to="/messages">Хабарламалар</Link>
            <Link to="/about">Біз туралы</Link>
            {currentUser.role === 'admin' && (
              <Link to="/admin" style={{ color: 'var(--danger)', fontWeight: 700 }}>Admin</Link>
            )}
          </nav>
          <div className="header-actions">
            <Link to="/messages" className="icon-btn">
              <MessageSquare size={20} />
              <span className="badge">2</span>
            </Link>
            <button className="icon-btn">
              <Bell size={20} />
              <span className="badge">1</span>
            </button>
            <div className="user-chip" onClick={handleLogout} title="Шығу">
              <div className="avatar-sm">{currentUser.name.charAt(0)}</div>
              <span>{currentUser.name}</span>
              <span className={`role-tag ${currentUser.role}`}>{currentUser.role}</span>
              <LogOut size={14} style={{ marginLeft: 4, color: 'var(--text-muted)' }} />
            </div>
          </div>
        </>
      ) : (
        <div className="nav-links">
          <Link to="/login">
            <button className="btn btn-outline btn-sm">Кіру</button>
          </Link>
          <Link to="/register">
            <button className="btn btn-primary btn-sm">Тіркелу</button>
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
