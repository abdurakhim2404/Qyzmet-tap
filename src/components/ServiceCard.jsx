import { Phone, Star, Edit2, Trash2 } from 'lucide-react';

const ServiceCard = ({ service, onEdit, onDelete }) => {
  // Get initials for avatar
  const initials = service.name
    .split(' ')
    .map(n => n.charAt(0))
    .join('')
    .substring(0, 2);

  return (
    <div className="service-card">
      <div className="card-header">
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div className="avatar">{initials}</div>
          <div>
            <h3 className="card-title">{service.name}</h3>
            <span className="card-category">
              {service.category === 'repair' && 'Жөндеу'}
              {service.category === 'cleaning' && 'Тазалау'}
              {service.category === 'it' && 'IT & Компьютер'}
              {service.category === 'beauty' && 'Сұлулық'}
              {service.category === 'moving' && 'Жүк тасу'}
              {!['repair', 'cleaning', 'it', 'beauty', 'moving'].includes(service.category) && service.category}
            </span>
          </div>
        </div>
        <div className="rating">
          <Star size={16} fill="currentColor" />
          <span>{service.rating || 'Жаңа'}</span>
        </div>
      </div>

      <p style={{ fontWeight: 500, fontSize: '1.1rem', marginTop: '0.5rem' }}>{service.service}</p>
      
      <p className="card-desc">{service.description}</p>

      <div className="card-footer">
        <div className="contact-info">
          <Phone size={18} />
          <span>{service.phone}</span>
        </div>
        <div className="price-actions">
          <div className="price">{service.price}</div>
          <div className="actions">
            <button className="btn-icon" onClick={() => onEdit(service)} title="Өңдеу">
              <Edit2 size={18} />
            </button>
            <button className="btn-icon danger" onClick={() => onDelete(service.id)} title="Өшіру">
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
