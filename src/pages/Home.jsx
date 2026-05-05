import { useState, useEffect } from 'react';
import { Search, Plus } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import ServiceModal from '../components/ServiceModal';
import Button from '../components/Button';

const Home = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [serviceToEdit, setServiceToEdit] = useState(null);

  useEffect(() => {
    fetch('/data.json')
      .then(res => res.json())
      .then(data => {
        setServices(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Деректерді алуда қателік:", err);
        setLoading(false);
      });
  }, []);

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.service.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || service.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDelete = (id) => {
    if (window.confirm("Бұл қызметті өшіргіңіз келетініне сенімдісіз бе?")) {
      setServices(services.filter(s => s.id !== id));
    }
  };

  const handleSave = (serviceData) => {
    if (serviceToEdit) {
      setServices(services.map(s => s.id === serviceData.id ? serviceData : s));
    } else {
      const newService = { ...serviceData, id: Date.now() };
      setServices([...services, newService]);
    }
    setIsModalOpen(false);
    setServiceToEdit(null);
  };

  const openAddModal = () => {
    setServiceToEdit(null);
    setIsModalOpen(true);
  };

  const openEditModal = (service) => {
    setServiceToEdit(service);
    setIsModalOpen(true);
  };

  return (
    <main className="container">
      <section className="hero">
        <h1>Кез келген қызметті жақын маңнан табыңыз</h1>
        <p>Біздің платформа сіз үшін қалаңыздағы ең үздік әрі сенімді мамандарды бір секунтта табуға көмектеседі.</p>

        <Button onClick={openAddModal}>
          <Plus size={18} />
          <span>Қызмет қосу</span>
        </Button>

        <div className="search-container">
          <select
            className="category-select"
            value={filterCategory}
            onChange={e => setFilterCategory(e.target.value)}
          >
            <option value="all">Барлық санаттар</option>
            <option value="repair">Жөндеу</option>
            <option value="cleaning">Тазалау</option>
            <option value="it">Компьютер және IT</option>
            <option value="beauty">Сұлулық</option>
            <option value="moving">Жүк тасу</option>
          </select>

          <div className="search-input-wrapper">
            <Search size={20} />
            <input
              type="text"
              className="search-input"
              placeholder="Маманды немесе қызметті іздеу..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section>
        {loading ? (
          <p style={{ textAlign: 'center' }}>Деректер жүктелуде...</p>
        ) : (
          <>
            <h2 style={{ fontSize: '2rem', marginTop: '2rem' }}>
              {filterCategory === 'all' ? 'Популярлы мамандар' : 'Табылған мамандар'}
            </h2>

            {filteredServices.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                <h3>Бұл сұранысқа сәйкес маман табылмады.</h3>
              </div>
            ) : (
              <div className="services-grid">
                {filteredServices.map(service => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    onEdit={openEditModal}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </section>

      <ServiceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        serviceToEdit={serviceToEdit}
      />
    </main>
  );
};

export default Home;
