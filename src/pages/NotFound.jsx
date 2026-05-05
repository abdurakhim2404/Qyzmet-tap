import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="access-denied">
    <h1 style={{ fontSize: '5rem', color: 'var(--primary)', lineHeight: 1 }}>404</h1>
    <h2 style={{ fontSize: '1.5rem', margin: '1rem 0' }}>Бет табылмады</h2>
    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Сіз іздеген бет жойылған немесе мекенжай қате.</p>
    <Link to="/"><button className="btn btn-primary">Басты бетке қайту</button></Link>
  </div>
);

export default NotFound;
