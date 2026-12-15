import { useMemo, useState } from 'react';
import { makeIllustrationAvatar } from '../utils/illustrations.js';

export default function Avatar({ src, name = 'MatchVerse member', size = 'md' }) {
  const [bad, setBad] = useState(false);
  const illustrated = useMemo(() => makeIllustrationAvatar(name), [name]);
  // Replace the old external demo-photo service with a locally generated illustration.
  const useIllustration = !src || bad || String(src).includes('pravatar.cc');
  return useIllustration
    ? <img className={`avatar avatar-${size} ${size === 'card' ? 'avatar-card' : ''}`} src={illustrated} alt={`${name} illustrated avatar`} loading="lazy" />
    : <img className={`avatar avatar-${size}`} src={src} alt={`${name}'s avatar`} loading="lazy" onError={() => setBad(true)} />;
}
