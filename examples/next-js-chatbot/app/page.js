import { useState } from 'react';
import { Memory } from 'aimemoryapi';

export default function Home() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');

  const handleSend = async () => {
    try {
      // Initialize memory for the user (in a real app, you'd get userId from auth)
      const memory = new Memory({ userId: 'current-user' });
      const result = await memory.chat(message);
      setResponse(result.reply);
    } catch (error) {
      setResponse('Error: ' + error.message);
    }
  };

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>AIMemoryAPI Chatbot Example</h1>
      <div>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          style={{ width: '100%', height: '100px' }}
        />
      </div>
      <button onClick={handleSend} style={{ marginTop: '1rem' }}>
        Send
      </button>
      {response && (
        <div style={{ marginTop: '1rem', padding: '1rem', background: '#f0f0f0' }}>
          <strong>Response:</strong> {response}
        </div>
      )}
    </main>
  );
}