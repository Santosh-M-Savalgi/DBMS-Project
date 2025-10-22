import React, { useState, useEffect } from 'react';
import API from '../api';

// You may want to fetch a list of possible users to chat with.
// For now, user manually enters receiver's user ID.

function Chat() {
  const [receiverId, setReceiverId] = useState('');
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([]);
  const [chatUserId, setChatUserId] = useState('');
  const [err, setErr] = useState('');

  // Load chat history with selected user
  useEffect(() => {
    if (!chatUserId) return;
    API.get(`/chats?with_user=${chatUserId}`)
      .then(res => setChat(res.data))
      .catch(() => setChat([]));
  }, [chatUserId]);

  const handleSend = async (e) => {
    e.preventDefault();
    setErr('');
    if (!receiverId || !message) {
      setErr('Enter receiver ID and a message');
      return;
    }
    try {
      await API.post('/chats', { receiver_id: receiverId, message });
      setMessage('');
      setChatUserId(receiverId); // Will re-fetch messages
    } catch (error) {
      setErr('Message send failed.');
    }
  };

  return (
    <div>
      <h2>Chat</h2>
      <form onSubmit={handleSend} style={{ marginBottom: '10px' }}>
        <input
          type="number"
          placeholder="User ID to chat with"
          value={receiverId}
          onChange={e => setReceiverId(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Message"
          value={message}
          onChange={e => setMessage(e.target.value)}
          required
        />
        <button type="submit">Send</button>
      </form>
      {err && <div style={{ color: 'red' }}>{err}</div>}
      <button
        onClick={() => {
          if (receiverId) setChatUserId(receiverId);
        }}
        style={{ marginBottom: '20px' }}
      >
        Load Conversation
      </button>
      {chatUserId && (
        <div>
          <h3>Conversation with User #{chatUserId}</h3>
          {chat.length === 0 && <div>No messages yet.</div>}
          <div style={{ maxHeight: '300px', overflowY: 'auto', border: '1px solid #ddd', padding: '10px' }}>
            {chat.map(msg => (
              <div key={msg.message_id || msg.id} style={{ marginBottom: '10px' }}>
                <b>{msg.sender_id === Number(chatUserId) ? 'Them' : 'You'}:</b> {msg.message}
                <div style={{ fontSize: '0.8em', color: '#888' }}>
                  {new Date(msg.sent_at).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Chat;
