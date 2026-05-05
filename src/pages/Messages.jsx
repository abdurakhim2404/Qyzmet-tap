import { useState } from 'react';
import { Send, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Messages = () => {
  const { currentUser } = useAuth();

  // Список контактов (в реальном приложении — из базы данных)
  const [contacts] = useState([
    { id: 1, name: 'Азамат Қайратұлы', role: 'worker', lastMsg: 'Сағат 19:00-де бара аламын.' },
    { id: 2, name: 'Арайлым Серікқызы', role: 'worker', lastMsg: 'Бүгін бос емеспін.' },
  ]);

  const [activeContact, setActiveContact] = useState(contacts[0]);

  // Чат привязан к конкретному собеседнику
  const [chatHistory, setChatHistory] = useState({
    1: [
      { id: 1, senderId: 1, text: 'Сәлеметсіз бе! Бүгін кешке келе аласыз ба?', time: '10:45' },
      { id: 2, senderId: currentUser?.id, text: 'Иә, сағат 19:00-де бара аламын.', time: '10:50' },
    ],
    2: [
      { id: 1, senderId: 2, text: 'Сәлем! Қандай қызмет қажет?', time: '09:00' },
    ],
  });

  const [newMessage, setNewMessage] = useState('');

  const currentMessages = chatHistory[activeContact.id] || [];

  const handleSend = (e) => {
    e.preventDefault();
    const text = newMessage.trim();
    if (!text) return;
    if (text.length > 500) { alert('Хабарлама тым ұзын! (500 таңбадан аспауы тиіс)'); return; }

    const msg = {
      id: Date.now(),
      senderId: currentUser?.id,
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatHistory(prev => ({
      ...prev,
      [activeContact.id]: [...(prev[activeContact.id] || []), msg],
    }));
    setNewMessage('');
  };

  return (
    <div className="container" style={{ padding: '2rem', height: 'calc(100vh - 64px)' }}>
      <div className="chat-layout animate-in">
        {/* Sidebar */}
        <div className="chat-sidebar">
          <div className="chat-sidebar-header">Диалогтар</div>
          {contacts.map(c => (
            <div key={c.id} className={`chat-contact ${activeContact.id === c.id ? 'active' : ''}`} onClick={() => setActiveContact(c)}>
              <div className="avatar" style={{ width: 38, height: 38, fontSize: '0.85rem' }}>
                {c.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{c.name}</div>
                <div className="preview">{c.lastMsg}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Chat */}
        <div className="chat-main">
          <div className="chat-header">
            <div className="avatar" style={{ width: 36, height: 36, fontSize: '0.8rem' }}>
              {activeContact.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
            <div>
              <div>{activeContact.name}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{activeContact.role === 'worker' ? 'Маман' : 'Клиент'}</div>
            </div>
          </div>

          <div className="chat-messages">
            {currentMessages.map(msg => (
              <div key={msg.id} className={`chat-bubble ${msg.senderId === currentUser?.id ? 'own' : 'other'}`}>
                {msg.text}
                <div className="time">{msg.time}</div>
              </div>
            ))}
          </div>

          <form className="chat-input-area" onSubmit={handleSend}>
            <input
              placeholder="Хабарлама жазыңыз..."
              value={newMessage}
              onChange={e => setNewMessage(e.target.value)}
              maxLength={500}
            />
            <button type="submit" className="send-btn"><Send size={18} /></button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Messages;
