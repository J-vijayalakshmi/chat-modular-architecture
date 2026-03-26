import React, { useState, useEffect, useRef } from 'react';

interface Message {
  id: string;
  user: string;
  text: string;
  timestamp: number;
}

interface ChatProps {
  token: string;
}

export function Chat({ token }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('/api/messages/history', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(setMessages)
      .catch(() => setError('Failed to load messages'));
  }, [token]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/messages/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ text: input })
      });
      if (!res.ok) throw new Error('Send failed');
      const msg = await res.json();
      setMessages(m => [...m, msg]);
      setInput('');
    } catch {
      setError('Failed to send message');
    }
  }

  return (
    <div>
      <div style={{ height: 300, overflowY: 'auto', border: '1px solid #ccc', marginBottom: 8 }}>
        {messages.map(m => (
          <div key={m.id}>
            <b>{m.user}</b>: {m.text} <span style={{ fontSize: 10, color: '#888' }}>{new Date(m.timestamp).toLocaleTimeString()}</span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={sendMessage}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type a message..."
          required
        />
        <button type="submit">Send</button>
      </form>
      {error && <div>{error}</div>}
    </div>
  );
}
