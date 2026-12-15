import { INTERESTS } from './validation.js';
import { makeIllustrationAvatar } from './illustrations.js';
// Deterministic generator: same 90 profiles on every load (seeded random).
const seed = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const rnd = seed(2026);
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const FIRST = ['Aanya','Riya','Isha','Meera','Kiara','Naina','Tara','Diya','Sana','Zoya','Anika','Pooja','Simran','Avni','Rohan','Arjun','Kabir','Vihaan','Aditya','Dev','Karan','Neil','Ishaan','Veer','Yash','Reyansh','Aarav','Manav','Samar','Ayaan'];
const LAST = ['Sharma','Verma','Singh','Kaur','Gill','Mehta','Kapoor','Bedi','Malhotra','Chopra','Sandhu','Bhatia','Arora','Nair','Reddy','Joshi','Sethi','Grewal','Khanna','Dhillon'];
const CITIES = ['Patiala','Chandigarh','Ludhiana','Amritsar','Jalandhar','Mohali','Delhi','Jaipur','Pune','Bengaluru'];
const OPEN = ['Weekend explorer who','Overthinker with a playlist for every mood and who','Part-time dreamer, full-time','Coffee first, plans later. I','Introvert with extrovert energy; I'];
const MID = ['love trying new places','can talk about movies for hours','am always up for a spontaneous road trip','keep a list of books I will start tomorrow','believe the best conversations happen late at night'];
const END = ['Looking for someone who laughs easily.','Say hi if you can recommend a good show.','Swipe right if you have a good playlist.','Happy to meet new people and see where it goes.','Let us trade favourite places.'];
const mk = (i) => {
  const n = 3 + Math.floor(rnd() * 4);
  const interests = [...INTERESTS].sort(() => rnd() - 0.5).slice(0, n);
  return {
    id: `p${i + 1}`, name: `${pick(FIRST)} ${pick(LAST)}`, age: 19 + Math.floor(rnd() * 14), city: pick(CITIES),
    bio: `${pick(OPEN)} ${pick(MID)}. ${pick(END)}`, interests, avatar: makeIllustrationAvatar(`${i}-${pick(FIRST)}-${pick(LAST)}`),
  };
};
export const PROFILES = Array.from({ length: 90 }, (_, i) => mk(i));
export const getProfile = (id) => PROFILES.find((p) => p.id === id);
