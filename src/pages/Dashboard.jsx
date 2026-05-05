import { useState, useEffect } from 'react';
import { Search, Plus, Star, Phone, Edit2, Trash2, MessageCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ServiceModal from '../components/ServiceModal';

const CATEGORY_MAP = {
  repair: 'Жөндеу',
  cleaning: 'Тазалау',
  it: 'IT & Компьютер',
  beauty: 'Сұлулық',
  moving: 'Жүк тасу',
};

const Dashboard = () => {
  const { currentUser } = useAuth();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [serviceToEdit, setServiceToEdit] = useState(null);

  useEffect(() => {
    fetch('/data.json')
      .then(res => res.json())
      .then(data => { setServices(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = services.filter(s => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = s.name.toLowerCase().includes(q) || s.service.toLowerCase().includes(q);
    const matchesCat = filterCategory === 'all' || s.category === filterCategory;
    return matchesSearch && matchesCat;
  });

  const handleDelete = (id) => {
    if (confirm('Өшіруге сенімдісіз бе?')) setServices(services.filter(s => s.id !== id));
  };
  const handleSave = (data) => {
    if (serviceToEdit) {
      setServices(services.map(s => s.id === data.id ? data : s));
    } else {
      setServices([...services, { ...data, id: Date.now() }]);
    }
    setIsModalOpen(false);
    setServiceToEdit(null);
  };

  const isWorkerOrAdmin = currentUser?.role === 'worker' || currentUser?.role === 'admin';

  return (
    <div className="container animate-in">
      {/* Greetings */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="section-title" style={{ marginBottom: '0.25rem' }}>
          Сәлем, {currentUser?.name}! 👋
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          {currentUser?.role === 'client' && 'Өзіңізге қажет маманды іздеңіз'}
          {currentUser?.role === 'worker' && 'Сіздің қызметтеріңіз бен тапсырыстарыңыз'}
          {currentUser?.role === 'admin' && 'Платформаны толық басқарыңыз'}
        </p>
      </div>

      {/* Search */}
      <div className="search-bar">
        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
          <option value="all">Барлығы</option>
          <option value="repair">Жөндеу</option>
          <option value="cleaning">Тазалау</option>
          <option value="it">IT</option>
          <option value="beauty">Сұлулық</option>
          <option value="moving">Жүк тасу</option>
        </select>
        <div className="search-wrap">
          <Search size={18} />
          <input placeholder="Маман немесе қызмет іздеу..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
        </div>
        {isWorkerOrAdmin && (
          <button className="btn btn-primary btn-sm" onClick={() => { setServiceToEdit(null); setIsModalOpen(true); }}>
            <Plus size={16} /> Қосу
          </button>
        )}
      </div>

      {/* Cards */}
      {loading ? (
        <p className="empty-state">Жүктелуде...</p>
      ) : filtered.length === 0 ? (
        <div className="empty-state"><h3>Маман табылмады</h3></div>
      ) : (
        <div className="card-grid">
          {filtered.map(s => {
            const initials = s.name.split(' ').map(n => n[0]).join('').slice(0, 2);
            return (
              <div className="service-card" key={s.id}>
                <div className="card-header">
                  <div className="left">
                    <div className="avatar">{initials}</div>
                    <div>
                      <div className="card-title">{s.name}</div>
                      <div className="card-category">{CATEGORY_MAP[s.category] || s.category}</div>
                    </div>
                  </div>
                  <div className="rating"><Star size={14} fill="currentColor" />{s.rating}</div>
                </div>
                <div className="card-service">{s.service}</div>
                <div className="card-desc">{s.description}</div>
                <div className="card-footer">
                  <div className="contact-info"><Phone size={16} />{s.phone}</div>
                  <div className="price-actions">
                    <div className="price">{s.price}</div>
                    <div className="actions">
                      {currentUser?.role === 'client' && (
                        <button className="btn-icon" title="Хабарлама жіберу"><MessageCircle size={16} /></button>
                      )}
                      {isWorkerOrAdmin && (
                        <>
                          <button className="btn-icon" onClick={() => { setServiceToEdit(s); setIsModalOpen(true); }}><Edit2 size={16} /></button>
                          <button className="btn-icon danger" onClick={() => handleDelete(s.id)}><Trash2 size={16} /></button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ServiceModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSave} serviceToEdit={serviceToEdit} />
    </div>
  );
};

export default Dashboard;
