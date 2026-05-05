import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container animate-in" style={{ padding: '4rem 2rem' }}>
      <h1 className="section-title" style={{ textAlign: 'center', color: 'var(--primary)' }}>Байланыс</h1>
      <div className="glass-panel" style={{ maxWidth: '550px', margin: '0 auto' }}>
        {submitted ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <h2 style={{ color: 'var(--success)', marginBottom: '0.5rem' }}>Рахмет!</h2>
            <p style={{ color: 'var(--text-muted)' }}>Хабарламаңыз жіберілді. Жақын арада хабарласамыз.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Атыңыз</label>
              <input required type="text" className="form-input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input required type="email" className="form-input" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Хабарлама</label>
              <textarea required className="form-input" rows="4" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Жіберу</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;
