import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const ServiceModal = ({ isOpen, onClose, onSave, serviceToEdit }) => {
  const [formData, setFormData] = useState({
    name: '', category: 'repair', service: '', phone: '', description: '', price: '', rating: 5.0
  });

  useEffect(() => {
    if (serviceToEdit) {
      setFormData(serviceToEdit);
    } else {
      setFormData({ name: '', category: 'repair', service: '', phone: '', description: '', price: '', rating: 5.0 });
    }
  }, [serviceToEdit, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{serviceToEdit ? 'Қызметті өңдеу' : 'Жаңа қызмет қосу'}</h2>
          <button className="btn-icon" onClick={onClose}><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Маманның аты-жөні</label>
            <input required name="name" className="form-input" value={formData.name} onChange={handleChange} placeholder="Мысалы: Азамат" />
          </div>
          <div className="form-group">
            <label>Санаты</label>
            <select name="category" className="form-input" value={formData.category} onChange={handleChange}>
              <option value="repair">Жөндеу</option>
              <option value="cleaning">Тазалау</option>
              <option value="it">IT</option>
              <option value="beauty">Сұлулық</option>
              <option value="moving">Жүк тасу</option>
            </select>
          </div>
          <div className="form-group">
            <label>Қызмет атауы</label>
            <input required name="service" className="form-input" value={formData.service} onChange={handleChange} placeholder="Мысалы: Сантехник" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div className="form-group">
              <label>Телефон</label>
              <input required name="phone" className="form-input" value={formData.phone} onChange={handleChange} placeholder="+7 7XX..." />
            </div>
            <div className="form-group">
              <label>Бағасы</label>
              <input required name="price" className="form-input" value={formData.price} onChange={handleChange} placeholder="5000 ₸" />
            </div>
          </div>
          <div className="form-group">
            <label>Сипаттама</label>
            <textarea required name="description" className="form-input" value={formData.description} onChange={handleChange} rows="3" placeholder="Қызмет туралы..."></textarea>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>
            {serviceToEdit ? 'Сақтау' : 'Қосу'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ServiceModal;
