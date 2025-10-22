import React, { useEffect, useState } from 'react';
import API from '../api';

function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    API.get('/posts')
      .then(res => setPosts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Posts</h2>
      <button onClick={() => { localStorage.removeItem('token'); window.location.reload(); }}>
        Logout
      </button>
      {posts.map(post => (
        <div key={post.post_id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
          <h3>{post.title}</h3>
          <p>{post.description}</p>
          <small>Category: {post.category}</small>
        </div>
      ))}
    </div>
  );
}

export default Posts;
