import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // При загрузке проверяем localStorage на сохранённую сессию
  useEffect(() => {
    const savedUser = localStorage.getItem('sf_currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Регистрация нового пользователя
  const register = (name, email, password, role) => {
    const users = JSON.parse(localStorage.getItem('sf_users') || '[]');

    // Проверка: email уже зарегистрирован?
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'Бұл email тіркелген!' };
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role, // 'client' или 'worker'
    };

    users.push(newUser);
    localStorage.setItem('sf_users', JSON.stringify(users));

    // Сразу логиним
    const sessionUser = { id: newUser.id, name, email, role };
    setCurrentUser(sessionUser);
    localStorage.setItem('sf_currentUser', JSON.stringify(sessionUser));

    return { success: true };
  };

  // Авторизация
  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('sf_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      return { success: false, error: 'Email немесе құпия сөз қате!' };
    }

    const sessionUser = { id: user.id, name: user.name, email: user.email, role: user.role };
    setCurrentUser(sessionUser);
    localStorage.setItem('sf_currentUser', JSON.stringify(sessionUser));
    return { success: true };
  };

  // Выход
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('sf_currentUser');
  };

  const value = { currentUser, loading, register, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
