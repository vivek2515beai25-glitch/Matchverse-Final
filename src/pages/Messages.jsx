import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PROFILES } from '../utils/profiles.js';
import { useAuth } from '../context/AuthContext.jsx';
import Avatar from '../components/Avatar.jsx';

export default function Messages() {
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const [active, setActive] = useState(params.get('with') || '');
  const [draft, setDraft] = useState('');
  const [threads, setThreads] = useState(() => { try { return JSON.parse(localStorage.getItem(`matchverse_messages_${user.id}`) || '{}'); } catch { return {}; } });
  const contacts = useMemo(() => PROFILES.filter((p) => threads[p.id]?.length || p.id === active), [threads, active]);
  const person = PROFILES.find((p) => p.id === active);
  const messages = threads[active] || [];
  useEffect(() => { if (active) setParams({ with: active }, { replace: true }); }, [active, setParams]);
  function send(e) { e.preventDefault(); if (!draft.trim() || !active) return; const next = { ...threads, [active]: [...messages, { id: crypto.randomUUID(), text: draft.trim(), at: new Date().toISOString(), mine: true }] }; setThreads(next); localStorage.setItem(`matchverse_messages_${user.id}`, JSON.stringify(next)); setDraft(''); }
  return <div className="bg-flow"><div className="container feature-page"><div className="feature-heading"><div><span className="eyebrow">KEEP THE CONVERSATION GOING</span><h1>Messages <span>✉</span></h1><p className="lead">A simple space for good conversations.</p></div></div>
    <section className="chat-shell"><aside className="chat-sidebar"><h2>Conversations</h2>{contacts.length ? contacts.map((p) => <button className={`chat-contact ${active === p.id ? 'selected' : ''}`} key={p.id} onClick={() => setActive(p.id)}><Avatar src={p.avatar} name={p.name} size="sm"/><span><b>{p.name}</b><small>{threads[p.id]?.at(-1)?.text || 'Open conversation'}</small></span></button>) : <p className="hint chat-empty">No conversations yet. Visit Matches and start a conversation.</p>}</aside>
    <section className="chat-main">{person ? <><header className="chat-person"><Avatar src={person.avatar} name={person.name} size="sm"/><div><b>{person.name}</b><small>{person.city}</small></div></header><div className="chat-messages">{messages.length ? messages.map((m) => <div key={m.id} className={`message ${m.mine ? 'mine' : ''}`}><p>{m.text}</p><time>{new Date(m.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</time></div>) : <div className="chat-start"><div>💬</div><h2>Say hello to {person.name.split(' ')[0]}</h2><p>Start with a shared interest or ask about something in their profile.</p></div>}</div><form className="chat-compose" onSubmit={send}><input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Write a message…" aria-label="Write a message"/><button className="btn btn-red" type="submit">Send</button></form></> : <div className="chat-start"><div>💌</div><h2>Your next great conversation starts here.</h2><p>Choose a conversation or find a mutual match.</p></div>}</section></section>
    <p className="hint chat-disclaimer">Frontend demo: conversations are saved in this browser only. Messages are not delivered to other users or a server.</p>
  </div></div>;
}
