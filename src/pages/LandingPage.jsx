import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Avatar from '../components/Avatar.jsx';
import { PROFILES } from '../utils/profiles.js';
import { getOverlapPercent } from '../utils/matching.js';
import { LanguageSelect } from '../context/LanguageContext.jsx';

const FAQS = [
  ['How does MatchVerse work?', 'Create a profile, choose the interests that matter to you, and explore people with similar interests. Compatibility is based on shared interests in this demonstration.'],
  ['Can I browse before signing up?', 'Yes. You can scroll through the public preview and learn how matching works. Create an account to like, pass, save preferences and use the personal feed.'],
  ['How is compatibility calculated?', 'The demo compares the overlap between two interest lists using Jaccard similarity. Shared interests are highlighted on profile cards.'],
  ['Are these real people?', 'No. Profiles shown in this university project are fictional sample profiles with illustrated avatars. The app does not connect to real users.'],
  ['Is MatchVerse free?', 'Yes. This student project is a frontend demonstration and does not require payment.'],
];

function PreviewCard({ profile }) {
  return (
    <article className="public-profile-card">
      <div className="public-profile-art"><Avatar src={profile.avatar} name={profile.name} size="card" /><span className="public-match">{profile.percent}% shared interests</span></div>
      <div className="public-profile-info">
        <h3>{profile.name}, {profile.age}</h3>
        <p className="city">⌖ {profile.city}</p>
        <p>{profile.bio}</p>
        <div className="tags">{profile.interests.slice(0, 3).map((interest) => <span className="tag" key={interest}>{interest}</span>)}</div>
      </div>
    </article>
  );
}

export default function LandingPage() {
  const { user } = useAuth();
  const [openFaq, setOpenFaq] = useState(0);
  const previewProfiles = PROFILES.slice(0, 6).map((profile) => ({
    ...profile,
    percent: user ? getOverlapPercent(user.interests || [], profile.interests) : 72 + (Number(profile.id.slice(1)) * 7) % 24,
  }));

  return (
    <div className="public-home">
      <section className="public-hero">
        <div className="container public-hero-grid">
          <div className="public-hero-copy">
            <span className="eyebrow">MATCHING, MADE HONEST</span>
            <h1>Two profiles. One thread.<br />Find who's <em>worth the conversation.</em></h1>
            <p className="lead">Meet people through the things you genuinely have in common. Explore interests, discover compatibility and make room for a good conversation.</p>
            <div className="hero-cta">
              {user ? <Link className="btn btn-red btn-lg" to="/home">Open my discover feed</Link> : <><Link className="btn btn-red btn-lg" to="/signup">Create your profile</Link><Link className="btn btn-ghost btn-lg" to="/login">I already have an account</Link></>}
            </div>
            <p className="public-note">A student-built matching experience · Fictional profiles in this preview</p>
          </div>
          <div className="public-hero-art" aria-label="Illustrated profile preview">
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="hero-float-card hero-float-back"><Avatar src={PROFILES[7].avatar} name={PROFILES[7].name} size="card" /><span>Shared interests</span><b>Music · Travel · Books</b></div>
            <div className="hero-float-card hero-float-front"><Avatar src={PROFILES[2].avatar} name={PROFILES[2].name} size="card" /><span className="public-match">91% compatibility</span><h3>{PROFILES[2].name}</h3><p>Good conversations start with something in common.</p></div>
            <div className="hero-heart">♡</div>
          </div>
        </div>
      </section>

      <section className="language-section" aria-label="Language preferences">
        <div className="language-copy"><span className="eyebrow">SPEAK YOUR WAY</span><h2>MatchVerse, in your language.</h2><p>Choose a language for the interface. Your preference is saved on this device.</p></div>
        <LanguageSelect />
      </section>

      <section className="public-stats-section">
        <div className="container public-stats">
          <div><strong>90</strong><span>sample profiles</span></div>
          <div><strong>8+</strong><span>interest categories</span></div>
          <div><strong>1</strong><span>shared-interest score</span></div>
          <div><strong>∞</strong><span>ways to start a conversation</span></div>
        </div>
      </section>

      <section className="container public-preview-section" id="preview">
        <div className="section-heading-row"><div><span className="eyebrow">A LITTLE PREVIEW</span><h2>Get a feel for your people.</h2><p className="lead">Scroll through a few sample profiles. Sign up to unlock your personalized feed and interactions.</p></div><Link to={user ? '/home' : '/signup'} className="text-link">{user ? 'Go to Discover →' : 'Join to discover →'}</Link></div>
        <div className="public-profile-grid">{previewProfiles.map((profile) => <PreviewCard key={profile.id} profile={profile} />)}</div>
        <div className="preview-bottom"><span>You're seeing a preview of fictional demo profiles.</span><Link className="btn btn-red" to={user ? '/home' : '/signup'}>{user ? 'Explore all profiles' : 'Create a free profile'}</Link></div>
      </section>

      <section className="public-how-section">
        <div className="container"><div className="section-heading centered"><span className="eyebrow">HOW IT WORKS</span><h2>Less random swiping. More common ground.</h2><p className="lead">A simple journey designed around shared interests and thoughtful discovery.</p></div>
          <div className="public-steps"><article><span>01</span><div className="step-icon">✍️</div><h3>Build your profile</h3><p>Add a short bio, your city and the interests that make you, you.</p></article><article><span>02</span><div className="step-icon">✦</div><h3>Find common ground</h3><p>Browse profiles and see compatibility with shared interests highlighted.</p></article><article><span>03</span><div className="step-icon">♡</div><h3>Make a connection</h3><p>Like profiles, discover mutual matches and start a conversation in the demo.</p></article></div>
        </div>
      </section>

      <section className="quote-ribbon" aria-label="MatchVerse quote">
        <blockquote>
          The best connections begin when you feel free to be completely yourself.
          <cite>— The MatchVerse philosophy</cite>
        </blockquote>
      </section>

      <section className="container public-feature-section"><div className="section-heading centered"><span className="eyebrow">MADE FOR BETTER DISCOVERY</span><h2>Everything starts with a little common ground.</h2></div><div className="public-feature-grid"><article><span>♡</span><h3>Compatibility that makes sense</h3><p>See the interests you share instead of relying on a mysterious number.</p></article><article><span>⌕</span><h3>Filters that feel useful</h3><p>Explore by city, interests, age range and the things you want to find.</p></article><article><span>⌁</span><h3>Your comfort comes first</h3><p>Use profile controls and safety tools in the signed-in experience.</p></article><article><span>✉</span><h3>From match to message</h3><p>Keep mutual matches and demo conversations together in one place.</p></article></div></section>

      <section className="public-faq-section" id="faq"><div className="container"><div className="section-heading centered"><span className="eyebrow">FAQ</span><h2>Questions, answered plainly.</h2></div><div className="public-faq-list">{FAQS.map(([question, answer], index) => <article className={`public-faq-item ${openFaq === index ? 'open' : ''}`} key={question}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>{question}<span>{openFaq === index ? '−' : '+'}</span></button>{openFaq === index && <p>{answer}</p>}</article>)}</div></div></section>

      <section className="public-final-cta"><div className="container"><span className="eyebrow">YOUR NEXT CONVERSATION STARTS HERE</span><h2>Ready to find your common ground?</h2><p>Create your profile and see who shares your world.</p><Link className="btn btn-red btn-lg" to={user ? '/home' : '/signup'}>{user ? 'Explore Discover' : 'Join MatchVerse'} <span aria-hidden="true">→</span></Link><div className="hero-cta"><Link className="text-link" to="/plans">Explore plans →</Link><Link className="text-link" to="/support">Visit Help Centre →</Link></div></div></section>
    </div>
  );
}
