import pg from 'pg';
const { Pool } = pg;

const pool = new Pool({
  user: 'postgres',      
  host: 'localhost',     
  database: 'pmw',         
  password: 'abdu_1234',  
  port: 5432,              
});

const setupDatabase = async () => {
  try {
    console.log('Байланыс орнатылуда...');

    await pool.query('DROP TABLE IF EXISTS messages CASCADE');
    await pool.query('DROP TABLE IF EXISTS notifications CASCADE');
    await pool.query('DROP TABLE IF EXISTS workers CASCADE');
    await pool.query('DROP TABLE IF EXISTS services CASCADE');
    await pool.query('DROP TABLE IF EXISTS users CASCADE');

    await pool.query(`
      CREATE TABLE users (
          id SERIAL PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          role VARCHAR(50) CHECK (role IN ('client', 'worker', 'admin')) NOT NULL
      );

      CREATE TABLE services (
          id SERIAL PRIMARY KEY,
          title VARCHAR(255) NOT NULL
      );

      CREATE TABLE workers (
          id SERIAL PRIMARY KEY,
          user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          service_id INT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
          rating NUMERIC(3, 2) DEFAULT 0.0 CHECK (rating >= 0 AND rating <= 5)
      );

      CREATE TABLE notifications (
          id SERIAL PRIMARY KEY,
          user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          title VARCHAR(255) NOT NULL,
          message TEXT NOT NULL,
          is_read BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE messages (
          id SERIAL PRIMARY KEY,
          sender_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          receiver_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          message_text TEXT NOT NULL,
          is_read BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('Кестелер (Users, Services, Workers, Notifications, Messages) сәтті құрылды!');

    await pool.query(`
      INSERT INTO services (title) VALUES 
      ('Тазалау (Клининг)'),
      ('Жөндеу (Ремонт)'),
      ('Сантехник'),
      ('Электрик'),
      ('Жүк тасу'),
      ('IT және Компьютер');
      
      -- Пайдаланушыларды қосу
      INSERT INTO users (name, role) VALUES 
      ('Азамат Қайратұлы', 'worker'),
      ('Арайлым Серікқызы', 'worker'),
      ('Ерлан', 'client'),
      ('Бас Әкімші (Admin)', 'admin');
      
      -- Мамандардың деректерін (Workers) қосу
      INSERT INTO workers (user_id, service_id, rating) VALUES 
      (1, 3, 4.8), -- Азамат -> Сантехник
      (2, 1, 5.0); -- Арайлым -> Тазалау

      -- Хабарландыруларды (Notifications) қосу
      INSERT INTO notifications (user_id, title, message, is_read) VALUES 
      (1, 'Жаңа тапсырыс!', 'Ерлан сіздің Сантехник қызметіңізге өтінім қалдырды.', false),
      (3, 'Өтінім қабылданды', 'Азамат сіздің тапсырысыңызды қабылдады.', true);

      -- Чат хабарламаларын (Messages) қосу (Азамат пен Ерлан арасында)
      INSERT INTO messages (sender_id, receiver_id, message_text, is_read) VALUES 
      (3, 1, 'Сәлеметсіз бе! Бүгін кешке келе аласыз ба?', true),
      (1, 3, 'Сәлеметсіз бе, иә, сағат 19:00-де бара аламын.', false);
    `);
    
    console.log('Барлық қажетті мәліметтер базаға сәтті енгізілді!');
  } catch (error) {
    console.error('Қате шықты:', error);
  } finally {
    pool.end(); // Жұмыс біткен соң байланысты жабу
  }
};

// Функцияны іске қосу
setupDatabase();
