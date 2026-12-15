const API_URL = 'https://dummyjson.com/users?limit=12&select=id,firstName,lastName,age,address,image,company';

export async function fetchDemoProfiles({ signal } = {}) {
  const response = await fetch(API_URL, { signal, headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`Profile service returned ${response.status}`);
  const payload = await response.json();
  if (!Array.isArray(payload.users)) throw new Error('Unexpected profile response');
  return payload.users.map((u) => ({
    id: `api-${u.id}`, name: `${u.firstName} ${u.lastName}`, age: Math.max(18, Math.min(35, Number(u.age) || 22)),
    city: u.address?.city || 'Location unavailable', bio: ` ${u.company?.title || 'Curious explorer'} at ${u.company?.name || 'a growing team'}. Here to meet people and discover shared interests.`,
    interests: ['Travel', 'Music', 'Coffee'], avatar: u.image, source: 'api',
  }));
}
