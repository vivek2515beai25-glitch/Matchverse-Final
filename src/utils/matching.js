export const getSharedInterests = (a = [], b = []) => a.filter((i) => b.includes(i));
// Jaccard: shared / all distinct interests of both people x 100
export const getOverlapPercent = (a = [], b = []) => {
  const all = new Set([...a, ...b]);
  return all.size ? Math.round((getSharedInterests(a, b).length / all.size) * 100) : 0;
};


// Explainable demo compatibility model: interests (30), age preference (20),
// location preference (15), shared lifestyle/interests (20), profile preference fit (15).
export function getCompatibilityScore(user = {}, profile = {}, preferences = {}) {
  const shared = getSharedInterests(user.interests, profile.interests);
  const union = new Set([...(user.interests || []), ...(profile.interests || [])]);
  const interestScore = union.size ? (shared.length / union.size) * 100 : 50;
  const min = Number(preferences.minAge || 18);
  const max = Number(preferences.maxAge || 100);
  const ageScore = profile.age >= min && profile.age <= max ? 100 : 0;
  const cityScore = preferences.city ? (profile.city || '').toLowerCase().includes(preferences.city.toLowerCase()) ? 100 : 0 : 65;
  const lifestyleScore = user.interests?.length && profile.interests?.length ? (shared.length / Math.max(1, Math.min(user.interests.length, profile.interests.length))) * 100 : 50;
  const preferenceScore = preferences.interests?.length ? (preferences.interests.filter((x) => profile.interests?.includes(x)).length / preferences.interests.length) * 100 : 70;
  return Math.round(interestScore * .30 + ageScore * .20 + cityScore * .15 + lifestyleScore * .20 + preferenceScore * .15);
}
