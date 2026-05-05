import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, Trash2, Users, Wrench, BarChart3 } from 'lucide-react';

const Admin = () => {
  const { currentUser } = useAuth();

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="access-denied">
        <ShieldAlert size={64} color="#ef4444" />
        <h1 style={{ fontSize: '2.5rem', margin: '1rem 0 0.5rem', color: 'var(--danger)' }}>Кіруге тыйым!</h1>
        <p style={{ color: 'var(--text-muted)' }}>Бұл бет тек әкімшілерге арналған.</p>
      </div>
    );
  }

  const [users, setUsers] = useState([
    { id: 1, name: 'Азамат Қайратұлы', email: 'azamat@mail.kz', role: 'worker' },
    { id: 2, name: 'Арайлым Серікқызы', email: 'araylym@mail.kz', role: 'worker' },
    { id: 3, name: 'Ерлан', email: 'erlan@mail.kz', role: 'client' },
  ]);

  const [services, setServices] = useState([
    { id: 1, title: 'Тазалау (Клининг)' },
    { id: 2, title: 'Жөндеу (Ремонт)' },
    { id: 3, title: 'Сантехник' },
    { id: 4, title: 'Электрик' },
    { id: 5, title: 'Жүк тасу' },
    { id: 6, title: 'IT және Компьютер' },
  ]);

  const [newService, setNewService] = useState('');

  const handleDeleteUser = (id) => {
    if (confirm('Өшіруге сенімдісіз бе?')) setUsers(users.filter(u => u.id !== id));
  };

  const handleAddService = () => {
    if (!newService.trim()) return;
    setServices([...services, { id: Date.now(), title: newService }]);
    setNewService('');
  };

  const handleDeleteService = (id) => {
    setServices(services.filter(s => s.id !== id));
  };

  return (
    <div className="container animate-in">
      <h1 className="section-title">Әкімшілік панель</h1>

      {/* Stats */}
      <div className="stat-grid">
        <div className="stat-card">
          <div className="label"><Users size={16} style={{ marginRight: 6 }} />Пайдаланушылар</div>
          <div className="value">{users.length}</div>
        </div>
        <div className="stat-card">
          <div className="label"><Wrench size={16} style={{ marginRight: 6 }} />Қызмет түрлері</div>
          <div className="value">{services.length}</div>
        </div>
        <div className="stat-card">
          <div className="label"><BarChart3 size={16} style={{ marginRight: 6 }} />Мамандар</div>
          <div className="value">{users.filter(u => u.role === 'worker').length}</div>
        </div>
      </div>

      {/* Users Table */}
      <div className="glass-panel">
        <h2 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Пайдаланушылар</h2>
        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Аты-жөні</th>
                <th>Email</th>
                <th>Рөлі</th>
                <th style={{ textAlign: 'right' }}>Әрекет</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td style={{ fontWeight: 600 }}>{u.name}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{u.email}</td>
                  <td><span className={`role-tag ${u.role}`}>{u.role}</span></td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn-icon danger" onClick={() => handleDeleteUser(u.id)}><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Services Management */}
      <div className="glass-panel">
        <h2 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Қызмет түрлері</h2>
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
          <input className="form-input" placeholder="Жаңа қызмет атауы..." value={newService} onChange={e => setNewService(e.target.value)} style={{ flex: 1 }} />
          <button className="btn btn-primary btn-sm" onClick={handleAddService}>Қосу</button>
        </div>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {services.map(s => (
            <li key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: '1px solid var(--glass-border)' }}>
              <span>{s.title}</span>
              <button className="btn-icon danger" onClick={() => handleDeleteService(s.id)}><Trash2 size={16} /></button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Admin;
