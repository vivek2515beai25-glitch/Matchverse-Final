import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { endSession, findByEmail, getCurrentUser, hashPassword, makeSalt, saveUser, startSession } from '../utils/storage.js';
import { makeIllustrationAvatar } from '../utils/illustrations.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getCurrentUser);

  const signup = useCallback(async (v) => {
    if (findByEmail(v.email)) throw new Error('An account with this email already exists');
    const salt = makeSalt();
    const u = {
      id: crypto.randomUUID(), name: v.name.trim(), email: v.email.trim().toLowerCase(), salt, hash: await hashPassword(v.password, salt),
      age: Number(v.age), city: v.city.trim(), bio: v.bio.trim(), interests: v.interests,
      avatar: makeIllustrationAvatar(v.name || v.email), isNew: true,
    };
    saveUser(u); startSession(u.id); setUser(u);
  }, []);

  const login = useCallback(async ({ email, password }) => {
    const u = findByEmail(email);
    if (!u || u.hash !== (await hashPassword(password, u.salt))) throw new Error('Incorrect email or password');
    startSession(u.id); setUser(u);
  }, []);

  const logout = useCallback(() => { endSession(); setUser(null); }, []);
  const updateProfile = useCallback((patch) => {
    setUser((cur) => { const next = { ...cur, ...patch }; saveUser(next); return next; });
  }, []);

  const value = useMemo(() => ({ user, signup, login, logout, updateProfile }), [user, signup, login, logout, updateProfile]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
