import React, { useState, useEffect } from 'react';
import API from '../api';

function Comments() {
  const [postId, setPostId] = useState('');
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  // Load comments for the selected post
  const loadComments = async () => {
    if (!postId) return;
    try {
      const res = await API.get(`/comments?post_id=${postId}`);
      setComments(res.data);
      setErr('');
    } catch (e) {
      setComments([]);
      setErr('No comments found or error loading.');
    }
  };

  // Add a new comment
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    try {
      await API.post('/comments', { post_id: postId, content });
      setContent('');
      setMsg('Comment posted!');
      loadComments();
    } catch (e) {
      setErr('Failed to add comment (check post ID).');
    }
  };

  return (
    <div>
      <h2>Comments</h2>
      <input
        type="number"
        placeholder="Post ID"
        value={postId}
        onChange={e => setPostId(e.target.value)}
        style={{ marginRight: '10px' }}
      />
      <button onClick={loadComments} disabled={!postId}>Load Comments</button>
      <form onSubmit={handleSubmit} style={{ marginTop: '15px' }}>
        <input
          type="text"
          placeholder="Your comment here..."
          value={content}
          onChange={e => setContent(e.target.value)}
          required
        />
        <button type="submit" disabled={!postId || !content}>Add Comment</button>
      </form>
      {msg && <div style={{ color: 'green' }}>{msg}</div>}
      {err && <div style={{ color: 'red' }}>{err}</div>}

      <div style={{ marginTop: '15px', borderTop: '1px solid #eee', paddingTop: '10px' }}>
        <h3>Comments for Post #{postId}</h3>
        {comments.length === 0 && <div>No comments yet.</div>}
        {comments.map(c => (
          <div key={c.comment_id || c.id} style={{ padding: '5px 0', borderBottom: '1px solid #fafafa' }}>
            <b>Doctor #{c.doctor_id}</b>: {c.content}
            <div style={{ color: '#888', fontSize: '0.85em' }}>{new Date(c.created_at).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Comments;
