export const INTERESTS = ['Music','Travel','Movies','Gaming','Fitness','Cooking','Reading','Photography','Hiking','Art','Coding','Dance','Cricket','Football','Yoga','Fashion','Podcasts','Anime','Coffee','Pets'];
export const REPORT_REASONS = ['Fake profile or spam','Harassment or hate','Inappropriate photo or bio','Underage user','Scam or asking for money','Other'];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const validators = {
  name: (v = '') => (v.trim().length < 2 ? 'Enter your full name' : ''),
  email: (v = '') => (EMAIL.test(v.trim()) ? '' : 'Enter a valid email address'),
  password: (v = '') => (v.length < 8 ? 'Use at least 8 characters' : !/\d/.test(v) ? 'Include at least one number' : ''),
  age: (v) => (Number(v) < 18 || Number(v) > 99 || !Number.isInteger(Number(v)) ? 'Age must be between 18 and 99' : ''),
  city: (v = '') => (v.trim().length < 2 ? 'Enter your city' : ''),
  bio: (v = '') => (v.trim().length < 20 ? 'Write at least 20 characters' : v.length > 240 ? 'Keep it under 240 characters' : ''),
  interests: (v = []) => (v.length < 3 ? 'Pick at least 3 interests' : ''),
  reportDetails: (v = '') => (v.length > 300 ? 'Keep it under 300 characters' : ''),
};
export const validate = (values, rules) =>
  Object.fromEntries(Object.entries(rules).map(([k, fn]) => [k, fn(values[k], values)]).filter(([, m]) => m));
