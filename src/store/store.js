import { configureStore } from '@reduxjs/toolkit';
import matches, { matchesKey } from './matchesSlice.js';
import { write } from '../utils/storage.js';

export const store = configureStore({ reducer: { matches } });
// persistence: save this user's likes, passes, blocks and reports on every change
store.subscribe(() => {
  const m = store.getState().matches;
  if (m.userId) write(matchesKey(m.userId), m);
});
