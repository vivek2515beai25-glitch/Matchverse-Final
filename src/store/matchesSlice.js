import { createSlice } from '@reduxjs/toolkit';
import { read } from '../utils/storage.js';

export const matchesKey = (id) => `matchverse_matches_${id}`;
const empty = { userId: null, liked: [], passed: [], blocked: [], reports: [] };
const add = (arr, id) => (arr.includes(id) ? arr : [...arr, id]);
const drop = (arr, id) => arr.filter((x) => x !== id);

const slice = createSlice({
  name: 'matches',
  initialState: empty,
  reducers: {
    loadForUser: (_, { payload }) => ({ ...empty, ...read(matchesKey(payload), {}), userId: payload }),
    clearMatches: () => empty,
    like: (s, { payload }) => { s.liked = add(s.liked, payload); s.passed = drop(s.passed, payload); },
    toggleLike: (s, { payload }) => { if (s.liked.includes(payload)) s.liked = drop(s.liked, payload); else { s.liked = add(s.liked, payload); s.passed = drop(s.passed, payload); } },
    unlike: (s, { payload }) => { s.liked = drop(s.liked, payload); },
    pass: (s, { payload }) => { s.passed = add(s.passed, payload); s.liked = drop(s.liked, payload); },
    blockUser: (s, { payload }) => { s.blocked = add(s.blocked, payload); s.liked = drop(s.liked, payload); s.passed = drop(s.passed, payload); },
    unblockUser: (s, { payload }) => { s.blocked = drop(s.blocked, payload); },
    reportUser: (s, { payload }) => {
      s.reports.push({ ...payload, at: new Date().toISOString() });
      if (payload.alsoBlock) { s.blocked = add(s.blocked, payload.profileId); s.liked = drop(s.liked, payload.profileId); }
    },
  },
});
export const { loadForUser, clearMatches, like, toggleLike, unlike, pass, blockUser, unblockUser, reportUser } = slice.actions;
export default slice.reducer;
