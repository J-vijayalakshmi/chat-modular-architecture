import React, { useState, useEffect } from 'react';
import { Chat } from './components/Chat';
import { Login } from './components/Login';

export default function App() {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('token');
    if (stored) setToken(stored);
  }, []);

  if (!token) {
    return <Login onLogin={setToken} />;
  }
  return <Chat token={token} />;
}
