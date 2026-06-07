import React, { useState } from 'react';
import './App.css';

const chatThreads = [
  {
    id: 'alex',
    name: 'Alex',
    last: 'I’ll send the docs shortly.',
    time: '09:12',
    status: 'online',
  },
  {
    id: 'maya',
    name: 'Maya',
    last: 'See you at 7 pm.',
    time: '08:45',
    status: 'away',
  },
  {
    id: 'team',
    name: 'Design team',
    last: 'Feedback is ready.',
    time: 'Yesterday',
    status: 'online',
  },
];

const chatMessages = {
  alex: [
    { from: 'incoming', text: 'Hey! Are you free for a quick call?', time: '09:10' },
    { from: 'outgoing', text: 'Yes, I am available now.', time: '09:11' },
    { from: 'incoming', text: 'Great, I’ll send the meeting link.', time: '09:12' },
  ],
  maya: [
    { from: 'incoming', text: 'Thanks for the update.', time: '08:42' },
    { from: 'outgoing', text: 'No problem! Talk later.', time: '08:45' },
  ],
  team: [
    { from: 'incoming', text: 'The new UI looks amazing.', time: 'Yesterday' },
    { from: 'outgoing', text: 'I’ll add the final assets today.', time: 'Yesterday' },
  ],
};

const igStories = [
  { id: 'you', name: 'Your Story' },
  { id: 'alex', name: 'Alex' },
  { id: 'maya', name: 'Maya' },
  { id: 'team', name: 'Design' },
  { id: 'sam', name: 'Sam' },
];

const igPosts = [
  { id: 'p1', user: 'alex', image: 'https://picsum.photos/seed/p1/800/600', caption: 'Sunset vibes' },
  { id: 'p2', user: 'maya', image: 'https://picsum.photos/seed/p2/800/600', caption: 'Design mockups' },
  { id: 'p3', user: 'team', image: 'https://picsum.photos/seed/p3/800/600', caption: 'Team offsite' },
];

function App() {
  const [mode, setMode] = useState('login');
  const [page, setPage] = useState('auth');
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [selectedChat, setSelectedChat] = useState(chatThreads[0].id);

  const handleLoginChange = (event) => {
    const { name, value } = event.target;
    setLoginData((current) => ({ ...current, [name]: value }));
  };

  const handleSignupChange = (event) => {
    const { name, value } = event.target;
    setSignupData((current) => ({ ...current, [name]: value }));
  };

  const handleLoginSubmit = (event) => {
    event.preventDefault();
    if (!loginData.email || !loginData.password) {
      setMessage('Please enter both email and password.');
      return;
    }
    setMessage('');
    setPage('dashboard');
  };

  const handleSignupSubmit = (event) => {
    event.preventDefault();
    if (!signupData.name || !signupData.email || !signupData.password) {
      setMessage('Please complete all signup fields.');
      return;
    }
    setMessage(`Account created for ${signupData.name}`);
  };

  const handleLogout = () => {
    setLoginData({ email: '', password: '' });
    setMode('login');
    setPage('auth');
    setMessage('Logged out successfully.');
  };

  const openWhatsAppPage = () => {
    setPage('whatsapp');
    setMessage('');
  };

  const openInstagramPage = () => {
    setPage('instagram');
    setMessage('');
  };

  const returnToDashboard = () => {
    setPage('dashboard');
    setMessage('');
  };

  const currentMessages = chatMessages[selectedChat] || [];

  return (
    <div className="App">
      <div className="background-name">VANJI</div>
      <div className="bubbles">
        <span className="bubble b1" />
        <span className="bubble b2" />
        <span className="bubble b3" />
        <span className="bubble b4" />
        <span className="bubble b5" />
      </div>

      <div className="house" aria-hidden="true">
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" role="img">
          <defs>
            <linearGradient id="g1" x1="0" x2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.7" />
            </linearGradient>
          </defs>
          <g fill="url(#g1)">
            <path d="M32 8 L6 32h6v18a2 2 0 0 0 2 2h12V40h8v12h12a2 2 0 0 0 2-2V32h6z" />
            <path d="M26 44v-8h12v8" fill="rgba(0,0,0,0.06)" />
          </g>
        </svg>
      </div>
      <div className="page-shell">
        <div className="auth-panel">
          <div className="auth-card whatsapp-card">
            <div className="card-top">
              <div className="icon-heart" aria-hidden="true">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3 9.24 3 10.91 3.81 12 5.08 13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
              <div>
                <span className="small-label">Secure access</span>
                <h2>
                  {page === 'whatsapp'
                    ? 'WhatsApp Messenger'
                    : page === 'dashboard'
                    ? 'Welcome to your dashboard'
                    : mode === 'login'
                    ? 'Sign in to continue'
                    : 'Create your new account'}
                </h2>
              </div>
            </div>

            {page === 'whatsapp' ? (
              <div className="whatsapp-shell">
                <div className="whatsapp-header">
                  <div>
                    <p className="status-chip">Online</p>
                    <h3>{chatThreads.find((thread) => thread.id === selectedChat)?.name}</h3>
                  </div>
                  <button className="secondary-button" onClick={returnToDashboard}>
                    Back
                  </button>
                </div>
                <div className="whatsapp-grid">
                  <div className="chat-sidebar">
                    <div className="chat-search">
                      <input type="text" placeholder="Search chats" disabled />
                    </div>
                    <div className="chat-list">
                      {chatThreads.map((thread) => (
                        <button
                          key={thread.id}
                          className={`chat-item ${thread.id === selectedChat ? 'active-chat' : ''}`}
                          onClick={() => setSelectedChat(thread.id)}
                        >
                          <div>
                            <strong>{thread.name}</strong>
                            <p>{thread.last}</p>
                          </div>
                          <span>{thread.time}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="chat-main">
                    <div className="chat-window">
                      {currentMessages.map((messageItem, index) => (
                        <div key={index} className={`chat-bubble ${messageItem.from}`}>
                          <p>{messageItem.text}</p>
                          <span>{messageItem.time}</span>
                        </div>
                      ))}
                    </div>
                    <div className="chat-footer">
                      <input type="text" placeholder="Type a message..." disabled />
                      <button type="button" className="primary-button" disabled>
                        Send
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : page === 'dashboard' ? (
              <div className="auth-form">
                <p style={{ margin: 0, color: '#334155', lineHeight: 1.75 }}>
                  You are now logged in as <strong>{loginData.email}</strong>.
                  Enjoy quick access to your secure workspace and account details.
                </p>
                <div className="dashboard-actions">
                  <button type="button" className="primary-button" onClick={openWhatsAppPage}>
                    Open WhatsApp
                  </button>
                  <button type="button" className="primary-button" onClick={openInstagramPage}>
                    Open Instagram
                  </button>
                  <button type="button" className="secondary-button" onClick={handleLogout}>
                    Log out
                  </button>
                </div>
              </div>
            ) : page === 'instagram' ? (
              <div className="instagram-shell">
                <div className="ig-header">
                  <h3>Instagram</h3>
                  <div>
                    <button className="secondary-button" onClick={returnToDashboard}>
                      Back
                    </button>
                  </div>
                </div>

                <div className="ig-stories">
                  {igStories.map((s) => (
                    <div key={s.id} className="story">
                      <div className="story-avatar" />
                      <small>{s.name}</small>
                    </div>
                  ))}
                </div>

                <div className="ig-feed">
                  {igPosts.map((post) => (
                    <div key={post.id} className="ig-post">
                      <div className="ig-post-top">
                        <div className="ig-post-user">{post.user}</div>
                        <div className="ig-post-actions">...</div>
                      </div>
                      <img src={post.image} alt={post.caption} className="ig-post-img" />
                      <div className="ig-post-caption">{post.caption}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="auth-tabs">
                  <button
                    className={mode === 'login' ? 'active' : ''}
                    onClick={() => {
                      setMode('login');
                      setMessage('');
                    }}
                  >
                    Login
                  </button>
                  <button
                    className={mode === 'signup' ? 'active' : ''}
                    onClick={() => {
                      setMode('signup');
                      setMessage('');
                    }}
                  >
                    Sign Up
                  </button>
                </div>

                {mode === 'login' ? (
                  <form className="auth-form" onSubmit={handleLoginSubmit}>
                    <label>
                      Email ID
                      <input
                        type="email"
                        name="email"
                        value={loginData.email}
                        onChange={handleLoginChange}
                        placeholder="you@example.com"
                        autoComplete="email"
                      />
                    </label>
                    <label>
                      Password
                      <input
                        type="password"
                        name="password"
                        value={loginData.password}
                        onChange={handleLoginChange}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                      />
                    </label>
                    <button type="submit" className="primary-button">
                      Login
                    </button>
                  </form>
                ) : (
                  <form className="auth-form" onSubmit={handleSignupSubmit}>
                    <label>
                      Name
                      <input
                        type="text"
                        name="name"
                        value={signupData.name}
                        onChange={handleSignupChange}
                        placeholder="Your full name"
                        autoComplete="name"
                      />
                    </label>
                    <label>
                      Email ID
                      <input
                        type="email"
                        name="email"
                        value={signupData.email}
                        onChange={handleSignupChange}
                        placeholder="you@example.com"
                        autoComplete="email"
                      />
                    </label>
                    <label>
                      Password
                      <input
                        type="password"
                        name="password"
                        value={signupData.password}
                        onChange={handleSignupChange}
                        placeholder="Choose a password"
                        autoComplete="new-password"
                      />
                    </label>
                    <button type="submit" className="primary-button">
                      Sign Up
                    </button>
                  </form>
                )}
              </>
            )}

            {message && <div className="auth-message">{message}</div>}
          </div>
        </div>

        <div className="bg-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>
    </div>
  );
}

export default App;
