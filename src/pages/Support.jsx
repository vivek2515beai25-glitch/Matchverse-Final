import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

const CALL = '99999999999';
const TOPICS = [
  { label: 'Login or password', keywords: ['login', 'log in', 'password', 'sign in', 'account'], reply: 'Try checking that your email is correct, then use the password you registered with. If you are still stuck, return to Login and create a new password if that option is available. Your demo account is stored in this browser.' },
  { label: 'Sign up or verification', keywords: ['signup', 'sign up', 'register', 'verification', 'email'], reply: 'Make sure all required fields are filled in, your email is valid, and your password meets the form requirements. This project demo does not send real verification emails.' },
  { label: 'Profile or photos', keywords: ['profile', 'photo', 'picture', 'bio', 'edit'], reply: 'Open Profile from the navigation, update your details and interests, then save your changes. If a photo does not appear, refresh the page and check the selected image format.' },
  { label: 'Matches or likes', keywords: ['match', 'matches', 'like', 'discover', 'swipe'], reply: 'Check that you have selected interests and preferences on your profile. Try refreshing Discover. Matches in this demo are stored locally in your browser.' },
  { label: 'Messages or chat', keywords: ['message', 'messages', 'chat', 'send'], reply: 'Open Matches and select a match to continue the conversation. If the chat is not updating, refresh the page. Demo messages are stored locally and are not delivered to real users.' },
  { label: 'Payment or plan', keywords: ['payment', 'pay', 'plan', 'premium', 'pro', 'qr', 'subscription'], reply: 'Visit Plans to view Free, Pro and Premium. The QR shown in this student demo is a non-scannable sample, and no real payment is processed.' },
  { label: 'Safety, block or report', keywords: ['safety', 'block', 'report', 'abuse', 'harass'], reply: 'Use the Block or Report controls available on the relevant profile or conversation. If you feel unsafe, stop engaging and seek help from someone you trust. Reports in this demo are not sent to a live moderation team.' },
  { label: 'Technical issue', keywords: ['error', 'bug', 'broken', 'blank', 'loading', 'technical'], reply: 'Try refreshing the page, checking your internet connection, and reopening MatchVerse. If the issue continues, note which page you were using and contact the support number below.' }
];

function Support() {
  const [messages, setMessages] = useState([{ text: 'Hi! I’m the MatchVerse automated assistant. Choose a topic below or type your problem, and I’ll suggest a solution.' }]);
  const [input, setInput] = useState('');
  const [showContact, setShowContact] = useState(false);
  const suggestions = useMemo(() => TOPICS.map((topic) => topic.label), []);

  function respond(problem) {
    const clean = problem.trim();
    if (!clean) return;
    const normalized = clean.toLowerCase();
    const match = TOPICS.find((topic) => topic.keywords.some((word) => normalized.includes(word)) || normalized === topic.label.toLowerCase());
    const answer = match?.reply || 'I could not confidently identify this issue. Please try one of the support topics, or contact our assistance number for further help.';
    setMessages((old) => [...old, { text: clean, mine: true }, { text: answer }, { text: 'Did that solve your problem? If not, tap “Still need help” and contact our support team.' }]);
    setInput('');
    setShowContact(false);
  }

  return <main className="dashboard support-page">
    <Link to="/">&larr; Home</Link>
    <section className="panel support-panel">
      <div className="support-heading"><span className="support-icon">♡</span><div><span className="eyebrow">We’re here for you</span><h1>MatchVerse Help Centre</h1><p>Get quick answers from our automated support assistant.</p></div></div>
      <div className="chat-log support-chat" aria-live="polite">
        {messages.map((message, index) => <p key={index} className={`bubble ${message.mine ? 'mine' : ''}`}>{message.text}</p>)}
      </div>
      <h2 className="support-subtitle">What can we help you with?</h2>
      <div className="support-topics">{suggestions.map((topic) => <button key={topic} className="btn btn-ghost" onClick={() => respond(topic)}>{topic}</button>)}</div>
      <form className="support-input-row" onSubmit={(event) => { event.preventDefault(); respond(input); }}>
        <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Describe your problem…" aria-label="Describe your problem" />
        <button className="btn btn-primary" type="submit">Send</button>
      </form>
      <div className="support-escalation">
        <p>Did the automated solution not work?</p>
        <button className="btn btn-primary" onClick={() => setShowContact(true)}>Still need help</button>
        {showContact && <div className="support-callout" role="status"><strong>For more assistance, call:</strong> <a href={`tel:${CALL}`}>{CALL}</a><span>Our support contact is available for further assistance.</span></div>}
      </div>
    </section>
  </main>;
}

export default Support;
