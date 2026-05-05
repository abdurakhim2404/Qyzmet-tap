import { Link } from 'react-router-dom';
import { MapPin, Search, Shield, MessageCircle, Star, ArrowRight } from 'lucide-react';

const Landing = () => {
  return (
    <>
      {/* Hero */}
      <section className="landing-hero animate-in">
        <h1>
          Жақын маңнан <em>сенімді маман</em> табудың ең оңай жолы
        </h1>
        <p>
          ServiceFind — сантехниктен бастап IT-маманға дейін, сіздің қалаңыздағы барлық жергілікті қызметтерді бір платформада біріктіреді.
        </p>
        <div className="landing-cta">
          <Link to="/register">
            <button className="btn btn-primary">
              Тегін тіркелу <ArrowRight size={18} />
            </button>
          </Link>
          <Link to="/login">
            <button className="btn btn-outline">Кіру</button>
          </Link>
        </div>

        {/* Features */}
        <div className="features-grid">
          <div className="feature-card">
            <div className="icon-wrap" style={{ background: 'rgba(249,115,22,0.15)' }}>
              <Search size={24} color="#f97316" />
            </div>
            <h3>Жылдам іздеу</h3>
            <p>Санаттар бойынша сүзгілеп, өзіңізге қажет маманды бірнеше секундта табасыз.</p>
          </div>
          <div className="feature-card">
            <div className="icon-wrap" style={{ background: 'rgba(56,189,248,0.15)' }}>
              <Shield size={24} color="#38bdf8" />
            </div>
            <h3>Сенімді мамандар</h3>
            <p>Барлық мамандардың рейтингтері мен пікірлері бар, ең үздіктерін таңдаңыз.</p>
          </div>
          <div className="feature-card">
            <div className="icon-wrap" style={{ background: 'rgba(129,140,248,0.15)' }}>
              <MessageCircle size={24} color="#818cf8" />
            </div>
            <h3>Тікелей байланыс</h3>
            <p>Маманмен чат арқылы тікелей хабарласып, бәрін келісіп алыңыз.</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Landing;
