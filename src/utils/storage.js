export const read = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
export const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked */ } };
export const getUsers = () => read('matchverse_users', []);
export const saveUser = (u) => write('matchverse_users', [...getUsers().filter((x) => x.id !== u.id), u]);
export const findByEmail = (e) => getUsers().find((u) => u.email === e.trim().toLowerCase());
export const startSession = (id) => write('matchverse_session', id);
export const endSession = () => localStorage.removeItem('matchverse_session');
export const getCurrentUser = () => { const id = read('matchverse_session', null); return getUsers().find((u) => u.id === id) || null; };
export const makeSalt = () => crypto.randomUUID();
export async function hashPassword(pw, salt) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + pw));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
