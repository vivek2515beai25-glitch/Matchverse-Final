// Locally generated vector portraits: no external photo service or network request required.
const PALETTES = [
  ['#FADADD', '#8B4565', '#F2B58D', '#2D1B2E'],
  ['#D9E9FF', '#355C9A', '#C98568', '#241B2D'],
  ['#FCE7C8', '#C45D48', '#A9654F', '#30202A'],
  ['#D9F0E5', '#397C70', '#E0A27D', '#252033'],
  ['#E9DDFB', '#7553A6', '#B9755D', '#2B1E34'],
  ['#F8E1EA', '#3F567B', '#E8B18F', '#292033'],
  ['#DCECF0', '#B65B74', '#8D594B', '#211D2A'],
  ['#F7E9B9', '#4D806A', '#D49A79', '#30202A'],
];

export function makeIllustrationAvatar(seed = 'matchverse') {
  const text = String(seed || 'matchverse');
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  const palette = PALETTES[hash % PALETTES.length];
  const [bg, shirt, skin, hair] = palette;
  const hairStyle = hash % 3;
  const accessory = hash % 4 === 0
    ? '<circle cx="180" cy="165" r="7" fill="#F6C453"/><circle cx="220" cy="165" r="7" fill="#F6C453"/>'
    : '';
  const hairShape = hairStyle === 0
    ? '<path d="M105 135c-8-57 20-91 75-91s83 36 73 95l-17 49H121z" fill="' + hair + '"/>'
    : hairStyle === 1
      ? '<path d="M101 139c-8-62 25-99 79-99 50 0 80 35 70 99l-12 55H113z" fill="' + hair + '"/><path d="M112 112c25-40 70-48 116-20-28-8-43 0-57 17-18 20-35 22-59 18z" fill="' + hair + '"/>'
      : '<path d="M105 142c-9-65 23-102 75-102 54 0 82 40 72 102l-9 65H113z" fill="' + hair + '"/><circle cx="107" cy="164" r="24" fill="' + hair + '"/><circle cx="249" cy="164" r="24" fill="' + hair + '"/>';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 420">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${bg}"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>
    <rect width="360" height="420" rx="30" fill="url(#g)"/>
    <circle cx="45" cy="80" r="24" fill="#fff" opacity=".38"/><circle cx="310" cy="105" r="36" fill="#fff" opacity=".3"/><path d="M0 330Q80 270 160 330T360 315V420H0Z" fill="#fff" opacity=".22"/>
    <path d="M55 420c8-87 49-128 125-128s117 41 125 128" fill="${shirt}"/>
    <path d="M145 276h70v65c-19 22-51 22-70 0z" fill="${skin}"/>
    ${hairShape}
    <ellipse cx="180" cy="166" rx="67" ry="82" fill="${skin}"/>
    <path d="M113 145c4-59 34-93 78-93 34 0 59 21 67 56-26-17-46-20-69-12-22 8-44 30-76 49z" fill="${hair}"/>
    <path d="M151 169q10-8 20 0M190 169q10-8 20 0" stroke="#382632" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M169 208q12 10 24 0" stroke="#9D5260" stroke-width="5" stroke-linecap="round" fill="none"/>
    <circle cx="133" cy="192" r="9" fill="#E88E91" opacity=".45"/><circle cx="227" cy="192" r="9" fill="#E88E91" opacity=".45"/>
    ${accessory}
    <path d="M146 292l34 32 34-32" fill="#fff" opacity=".72"/>
    <circle cx="285" cy="330" r="12" fill="#fff" opacity=".4"/><path d="M280 330h10m-5-5v10" stroke="${shirt}" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
