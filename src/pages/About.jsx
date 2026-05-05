const About = () => (
  <div className="container animate-in" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
    <h1 className="section-title" style={{ color: 'var(--primary)' }}>Біз туралы</h1>
    <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
      ServiceFind — жергілікті тұрғындарды кәсіби мамандармен байланыстыратын заманауи платформа. Біздің мақсатымыз — сіздің күнделікті тұрмыстық мәселелеріңізді тез әрі сенімді шешу.
    </p>
    <div className="glass-panel" style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'left' }}>
      <h2 style={{ marginBottom: '0.75rem' }}>Біздің миссия</h2>
      <p style={{ color: 'var(--text-muted)' }}>
        Әрбір адам өзіне қажетті қызметті еш қиындықсыз тауып, мамандардың еңбегі лайықты бағалануы үшін ашық экожүйе құру.
      </p>
    </div>
  </div>
);

export default About;
