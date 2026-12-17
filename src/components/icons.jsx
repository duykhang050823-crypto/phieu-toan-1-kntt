import React from 'react'

const S = { strokeLinecap: 'round', strokeLinejoin: 'round' }

const DRAW = {
  // === Cơ bản ===
  bee: (<g {...S}>
    <ellipse cx="25" cy="19" rx="7" ry="11" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" transform="rotate(-20 25 19)" />
    <ellipse cx="38" cy="19" rx="7" ry="11" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" transform="rotate(20 38 19)" />
    <ellipse cx="32" cy="38" rx="17" ry="13" fill="#fbbf24" stroke="#78350f" strokeWidth="2.5" />
    <path d="M25 27v22M33 25v26" stroke="#78350f" strokeWidth="4.5" />
    <circle cx="44" cy="35" r="2.4" fill="#111" />
    <path d="M15 40l-6 3" stroke="#78350f" strokeWidth="2.5" />
  </g>),
  flower: (<g {...S}>
    <path d="M32 36V60" stroke="#15803d" strokeWidth="3.5" />
    <path d="M32 50c-10 0-12-8-12-8s10-1 12 8z" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
    {[0, 72, 144, 216, 288].map((a) => (
      <circle key={a} cx={32 + 12 * Math.cos((a * Math.PI) / 180)} cy={24 + 12 * Math.sin((a * Math.PI) / 180)} r="8.5" fill="#f9a8d4" stroke="#9d174d" strokeWidth="2" />
    ))}
    <circle cx="32" cy="24" r="7" fill="#fde047" stroke="#a16207" strokeWidth="2" />
  </g>),
  rabbit: (<g {...S}>
    <ellipse cx="23" cy="15" rx="6" ry="14" fill="#fff" stroke="#374151" strokeWidth="2.2" />
    <ellipse cx="41" cy="15" rx="6" ry="14" fill="#fff" stroke="#374151" strokeWidth="2.2" />
    <ellipse cx="23" cy="16" rx="2.8" ry="9" fill="#fbcfe8" />
    <ellipse cx="41" cy="16" rx="2.8" ry="9" fill="#fbcfe8" />
    <circle cx="32" cy="41" r="17" fill="#fff" stroke="#374151" strokeWidth="2.2" />
    <circle cx="26" cy="38" r="2.4" fill="#111" /><circle cx="38" cy="38" r="2.4" fill="#111" />
    <path d="M30 44l2 2 2-2z" fill="#f472b6" stroke="#be185d" strokeWidth="1.5" />
    <path d="M32 46v3M28 50c2 2 6 2 8 0" stroke="#374151" strokeWidth="1.8" fill="none" />
  </g>),
  carrot: (<g {...S}>
    <path d="M32 60L20 26c0-4 24-4 24 0z" fill="#fb923c" stroke="#9a3412" strokeWidth="2.4" />
    <path d="M24 34h8M30 44h8M28 52h5" stroke="#9a3412" strokeWidth="2" />
    <path d="M32 24c-6-6-8-12-6-16 6 2 8 8 6 16zM32 24c2-8 8-12 12-12-1 6-5 11-12 12z" fill="#4ade80" stroke="#166534" strokeWidth="2" />
  </g>),
  cat: (<g {...S}>
    <path d="M14 28L16 8l14 11zM50 28L48 8 34 19z" fill="#fdba74" stroke="#7c2d12" strokeWidth="2.2" />
    <circle cx="32" cy="38" r="19" fill="#fdba74" stroke="#7c2d12" strokeWidth="2.2" />
    <circle cx="25" cy="35" r="2.6" fill="#111" /><circle cx="39" cy="35" r="2.6" fill="#111" />
    <path d="M30 41l2 2 2-2z" fill="#be185d" stroke="#be185d" /><path d="M32 43v3M28 47c2 2 6 2 8 0" stroke="#7c2d12" strokeWidth="1.8" fill="none" />
    <path d="M8 40l10 2M8 46l10-1M56 40l-10 2M56 46l-10-1" stroke="#7c2d12" strokeWidth="1.6" />
  </g>),
  fish: (<g {...S}>
    <path d="M44 32l15-13v26z" fill="#0ea5e9" stroke="#0c4a6e" strokeWidth="2.2" />
    <ellipse cx="28" cy="32" rx="21" ry="14" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="2.2" />
    <circle cx="16" cy="28" r="3" fill="#fff" stroke="#0c4a6e" strokeWidth="1.5" /><circle cx="15.5" cy="28" r="1.3" fill="#111" />
    <path d="M32 24c3 5 3 11 0 16" stroke="#0c4a6e" strokeWidth="1.8" fill="none" />
  </g>),
  train: (<g {...S}>
    <rect x="12" y="10" width="9" height="12" rx="2" fill="#475569" stroke="#1e293b" strokeWidth="2" />
    <rect x="5" y="22" width="40" height="26" rx="4" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.2" />
    <rect x="45" y="14" width="14" height="34" rx="3" fill="#f87171" stroke="#7f1d1d" strokeWidth="2.2" />
    <rect x="48" y="19" width="8" height="9" rx="2" fill="#e0f2fe" stroke="#0c4a6e" strokeWidth="1.6" />
    {[16, 32, 52].map((x) => <circle key={x} cx={x} cy="52" r="6" fill="#334155" stroke="#0f172a" strokeWidth="2" />)}
  </g>),
  robot: (<g {...S}>
    <path d="M32 6v10" stroke="#475569" strokeWidth="2.5" /><circle cx="32" cy="6" r="3.5" fill="#f43f5e" stroke="#9f1239" strokeWidth="1.5" />
    <rect x="12" y="16" width="40" height="30" rx="8" fill="#cbd5e1" stroke="#334155" strokeWidth="2.4" />
    <circle cx="23" cy="30" r="5.5" fill="#fff" stroke="#334155" strokeWidth="2" /><circle cx="41" cy="30" r="5.5" fill="#fff" stroke="#334155" strokeWidth="2" />
    <circle cx="23" cy="30" r="2.4" fill="#0ea5e9" /><circle cx="41" cy="30" r="2.4" fill="#0ea5e9" />
    <path d="M24 40h16" stroke="#334155" strokeWidth="2.4" />
    <rect x="20" y="48" width="24" height="12" rx="4" fill="#94a3b8" stroke="#334155" strokeWidth="2.2" />
    <path d="M6 28v10M58 28v10" stroke="#475569" strokeWidth="4" />
  </g>),
  star: (<path {...S} d="M32 5l8 18 19 2-14 13 4 19-17-10-17 10 4-19L5 25l19-2z" fill="#facc15" stroke="#a16207" strokeWidth="2.6" />),
  apple: (<g {...S}>
    <path d="M32 18c-8-6-22-2-22 14 0 14 10 26 22 22 12 4 22-8 22-22 0-16-14-20-22-14z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.4" />
    <path d="M32 18c0-5 1-9 4-12" stroke="#78350f" strokeWidth="3" />
    <path d="M34 12c6-6 14-4 14-4-1 6-8 9-14 4z" fill="#4ade80" stroke="#166534" strokeWidth="2" />
  </g>),
  sun: (<g {...S}>
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i * Math.PI) / 4
      return <path key={i} d={`M${32 + 20 * Math.cos(a)} ${32 + 20 * Math.sin(a)}L${32 + 28 * Math.cos(a)} ${32 + 28 * Math.sin(a)}`} stroke="#f59e0b" strokeWidth="3.5" />
    })}
    <circle cx="32" cy="32" r="14" fill="#fde047" stroke="#b45309" strokeWidth="2.4" />
    <circle cx="27" cy="29" r="1.8" fill="#78350f" /><circle cx="37" cy="29" r="1.8" fill="#78350f" /><path d="M26 36c3 4 9 4 12 0" stroke="#78350f" strokeWidth="2" fill="none" />
  </g>),
  tree: (<g {...S}>
    <rect x="28" y="40" width="8" height="20" fill="#a16207" stroke="#713f12" strokeWidth="2" />
    <circle cx="32" cy="22" r="16" fill="#4ade80" stroke="#166534" strokeWidth="2.4" />
    <circle cx="20" cy="34" r="10" fill="#4ade80" stroke="#166534" strokeWidth="2.4" /><circle cx="44" cy="34" r="10" fill="#4ade80" stroke="#166534" strokeWidth="2.4" />
    <circle cx="32" cy="32" r="11" fill="#4ade80" />
  </g>),
  cloud: (<path {...S} d="M18 46a11 11 0 0 1-1-22 14 14 0 0 1 27-2 10 10 0 0 1 2 24z" fill="#fff" stroke="#0369a1" strokeWidth="2.4" />),
  cube: (<g {...S} strokeWidth="2.4" stroke="#7c2d12">
    <polygon points="32,6 55,18 32,30 9,18" fill="#fde68a" />
    <polygon points="9,18 32,30 32,58 9,46" fill="#fb923c" />
    <polygon points="55,18 32,30 32,58 55,46" fill="#f97316" />
  </g>),
  cylinder: (<g {...S} strokeWidth="2.4" stroke="#065f46">
    <path d="M13 16v32c0 4 8 8 19 8s19-4 19-8V16z" fill="#34d399" />
    <ellipse cx="32" cy="16" rx="19" ry="8" fill="#a7f3d0" />
  </g>),
  sphere: (<g {...S}>
    <circle cx="32" cy="32" r="24" fill="#f87171" stroke="#7f1d1d" strokeWidth="2.4" />
    <ellipse cx="24" cy="22" rx="6" ry="4" fill="#fff" opacity=".65" transform="rotate(-30 24 22)" />
  </g>),
  box: (<g {...S} strokeWidth="2.4" stroke="#1e3a8a">
    <polygon points="8,24 22,12 58,12 44,24" fill="#bfdbfe" />
    <rect x="8" y="24" width="36" height="28" fill="#60a5fa" />
    <polygon points="44,24 58,12 58,40 44,52" fill="#3b82f6" />
  </g>),
  balloon: (<g {...S}>
    <ellipse cx="32" cy="24" rx="16" ry="19" fill="#f472b6" stroke="#9d174d" strokeWidth="2.4" />
    <path d="M32 43l-3 5h6z" fill="#be185d" /><path d="M32 48c-4 4 4 8 0 14" stroke="#475569" strokeWidth="2" fill="none" />
  </g>),
  book: (<g {...S} strokeWidth="2.4" stroke="#7c2d12">
    <path d="M32 14C24 8 14 8 8 10v40c6-2 16-2 24 4 8-6 18-6 24-4V10c-6-2-16-2-24 4z" fill="#fde68a" />
    <path d="M32 14v40M14 20h12M14 28h12M38 20h12M38 28h12" strokeWidth="2" />
  </g>),
  pencil: (<g {...S} strokeWidth="2.4" stroke="#78350f">
    <polygon points="12,52 16,40 46,10 54,18 24,48" fill="#fbbf24" />
    <polygon points="12,52 16,40 24,48" fill="#fde68a" />
    <polygon points="46,10 50,6 58,14 54,18" fill="#f472b6" />
  </g>),
  heart: (<path {...S} d="M32 56C10 40 6 26 12 17c5-7 15-5 20 3 5-8 15-10 20-3 6 9 2 23-20 39z" fill="#fb7185" stroke="#9f1239" strokeWidth="2.4" />),
  boat: (<g {...S}>
    <path d="M32 6v36" stroke="#78350f" strokeWidth="3" />
    <path d="M34 8c12 8 16 20 16 32H34z" fill="#fff" stroke="#0369a1" strokeWidth="2.2" />
    <path d="M30 14c-8 6-12 16-12 26h12z" fill="#fde68a" stroke="#b45309" strokeWidth="2.2" />
    <path d="M8 44h48l-8 14H16z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.4" />
  </g>),
  rocket: (<g {...S}>
    <path d="M32 4c10 8 12 22 10 36H22C20 26 22 12 32 4z" fill="#f1f5f9" stroke="#334155" strokeWidth="2.4" />
    <circle cx="32" cy="22" r="5" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="2" />
    <path d="M22 30L12 42l10-2zM42 30l10 12-10-2z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.2" />
    <path d="M26 44c0 8 6 14 6 14s6-6 6-14z" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
  </g>),
  planet: (<g {...S}>
    <circle cx="32" cy="32" r="16" fill="#a78bfa" stroke="#4c1d95" strokeWidth="2.4" />
    <ellipse cx="32" cy="34" rx="28" ry="8" fill="none" stroke="#f59e0b" strokeWidth="3.5" transform="rotate(-18 32 34)" />
    <circle cx="26" cy="26" r="3" fill="#c4b5fd" />
  </g>),
  barn: (<g {...S} strokeWidth="2.4" stroke="#7f1d1d">
    <path d="M6 28L32 8l26 20v28H6z" fill="#f87171" />
    <rect x="22" y="34" width="20" height="22" fill="#fecaca" /><path d="M22 34l20 22M42 34L22 56" strokeWidth="2" />
  </g>),

  // === Chủ đề Nông trại ===
  chick: (<g {...S}>
    <circle cx="32" cy="37" r="16" fill="#fde047" stroke="#a16207" strokeWidth="2.4" />
    <circle cx="32" cy="20" r="11" fill="#fde047" stroke="#a16207" strokeWidth="2.4" />
    <circle cx="28" cy="18" r="2" fill="#111" /><circle cx="36" cy="18" r="2" fill="#111" />
    <polygon points="32,21 29,25 35,25" fill="#fb923c" stroke="#9a3412" strokeWidth="1.6" />
    <path d="M26 53v6M38 53v6M23 59h6M35 59h6" stroke="#b45309" strokeWidth="2.2" />
  </g>),
  wheat: (<g {...S} stroke="#92400e" strokeWidth="2">
    <path d="M32 58V14" strokeWidth="2.6" />
    {[18, 28, 38].map((y) => (
      <g key={y}>
        <ellipse cx="24" cy={y} rx="6" ry="3.5" fill="#facc15" transform={`rotate(-30 24 ${y})`} />
        <ellipse cx="40" cy={y} rx="6" ry="3.5" fill="#facc15" transform={`rotate(30 40 ${y})`} />
      </g>
    ))}
    <ellipse cx="32" cy="10" rx="4" ry="6" fill="#facc15" />
    <path d="M24 46h16" stroke="#dc2626" strokeWidth="3" />
  </g>),
  windmill: (<g {...S}>
    <polygon points="22,58 27,26 37,26 42,58" fill="#fca5a5" stroke="#7f1d1d" strokeWidth="2.2" />
    <rect x="29" y="44" width="6" height="14" rx="3" fill="#fde68a" stroke="#78350f" strokeWidth="1.8" />
    <path d="M32 24L12 10M32 24L52 10M32 24L12 38M32 24L52 38" stroke="#92400e" strokeWidth="3.5" />
    <circle cx="32" cy="24" r="4.5" fill="#fef08a" stroke="#92400e" strokeWidth="2" />
  </g>),

  // === Chủ đề Đại dương ===
  seahorse: (<g {...S}>
    <path d="M34 10c8 0 10 8 6 14-4 6 6 12 4 22-2 9-12 12-16 6-3-4 2-9 6-6 3 2 1 6-2 6" fill="#fb923c" stroke="#9a3412" strokeWidth="2.4" />
    <path d="M40 16h10l-2 4H39" fill="#fdba74" stroke="#9a3412" strokeWidth="2" />
    <circle cx="36" cy="15" r="2" fill="#111" />
    <path d="M26 24c-6-2-8 6-2 8" fill="#fde047" stroke="#9a3412" strokeWidth="2" />
  </g>),
  starfish: (<g {...S}>
    <path d="M32 6l7 17 19 2-14 12 4 19-16-10-16 10 4-19L6 25l19-2z" fill="#fb7185" stroke="#9f1239" strokeWidth="2.4" />
    <circle cx="28" cy="30" r="2" fill="#111" /><circle cx="36" cy="30" r="2" fill="#111" />
    <path d="M29 36c2 2 4 2 6 0" stroke="#9f1239" strokeWidth="2" fill="none" />
  </g>),
  crab: (<g {...S}>
    <ellipse cx="32" cy="38" rx="18" ry="13" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.4" />
    <path d="M18 28c-6-8-4-16 2-16 3 0 2 5 6 5M46 28c6-8 4-16-2-16-3 0-2 5-6 5" fill="#f87171" stroke="#7f1d1d" strokeWidth="2.2" />
    <path d="M26 25v-6M38 25v-6" stroke="#7f1d1d" strokeWidth="2.2" />
    <circle cx="26" cy="18" r="3" fill="#fff" stroke="#7f1d1d" strokeWidth="1.6" /><circle cx="26" cy="18" r="1.2" fill="#111" />
    <circle cx="38" cy="18" r="3" fill="#fff" stroke="#7f1d1d" strokeWidth="1.6" /><circle cx="38" cy="18" r="1.2" fill="#111" />
    <path d="M14 42l-7 4M16 48l-6 6M50 42l7 4M48 48l6 6" stroke="#7f1d1d" strokeWidth="2.4" />
  </g>),
  submarine: (<g {...S}>
    <path d="M30 20V10h8" fill="none" stroke="#0c4a6e" strokeWidth="3" />
    <rect x="22" y="18" width="16" height="10" rx="4" fill="#fbbf24" stroke="#92400e" strokeWidth="2.2" />
    <ellipse cx="32" cy="38" rx="22" ry="13" fill="#facc15" stroke="#92400e" strokeWidth="2.4" />
    <circle cx="24" cy="38" r="4.5" fill="#bae6fd" stroke="#0c4a6e" strokeWidth="2" />
    <circle cx="38" cy="38" r="4.5" fill="#bae6fd" stroke="#0c4a6e" strokeWidth="2" />
    <path d="M54 32v12l5-6z" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
  </g>),

  // === Chủ đề Vũ trụ ===
  astronaut: (<g {...S}>
    <circle cx="32" cy="22" r="14" fill="#f8fafc" stroke="#334155" strokeWidth="2.4" />
    <rect x="22" y="15" width="20" height="13" rx="6" fill="#38bdf8" stroke="#0369a1" strokeWidth="2" />
    <rect x="19" y="36" width="26" height="18" rx="7" fill="#e2e8f0" stroke="#334155" strokeWidth="2.4" />
    <rect x="27" y="42" width="10" height="6" rx="2" fill="#a78bfa" stroke="#4c1d95" strokeWidth="1.6" />
    <path d="M19 42l-8 5M45 42l8-5" stroke="#334155" strokeWidth="3.5" />
    <path d="M25 54v6M39 54v6" stroke="#334155" strokeWidth="4" />
  </g>),

  // === Chủ đề Khu rừng cổ tích ===
  squirrel: (<g {...S}>
    <path d="M18 46c-10-4-12-20-2-28 8-6 14 2 10 10-3 6 0 12 4 16" fill="#d97706" stroke="#78350f" strokeWidth="2.4" />
    <ellipse cx="36" cy="44" rx="12" ry="12" fill="#f59e0b" stroke="#78350f" strokeWidth="2.4" />
    <circle cx="40" cy="26" r="10" fill="#f59e0b" stroke="#78350f" strokeWidth="2.4" />
    <path d="M35 17l-2-6 6 4M44 17l3-6 2 6" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
    <circle cx="43" cy="25" r="2" fill="#111" />
  </g>),
  mushroom: (<g {...S}>
    <rect x="24" y="34" width="16" height="24" rx="6" fill="#fef3c7" stroke="#78350f" strokeWidth="2.4" />
    <path d="M8 36C8 16 20 8 32 8s24 8 24 28z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.4" />
    <circle cx="22" cy="22" r="4" fill="#fff" /><circle cx="38" cy="18" r="3.5" fill="#fff" /><circle cx="44" cy="29" r="3" fill="#fff" />
  </g>),
  beehive: (<g {...S}>
    <path d="M32 8v6" stroke="#78350f" strokeWidth="3" />
    <ellipse cx="32" cy="20" rx="14" ry="7" fill="#fbbf24" stroke="#92400e" strokeWidth="2.2" />
    <ellipse cx="32" cy="32" rx="20" ry="8" fill="#f59e0b" stroke="#92400e" strokeWidth="2.2" />
    <ellipse cx="32" cy="44" rx="16" ry="8" fill="#fbbf24" stroke="#92400e" strokeWidth="2.2" />
    <circle cx="32" cy="36" r="5" fill="#451a03" />
  </g>),

  // === Chủ đề Lễ hội Việt Nam ===
  lantern: (<g {...S}>
    <path d="M32 4v8M32 52v8" stroke="#9a3412" strokeWidth="2.5" />
    <path d="M32 12l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z" fill="#ef4444" stroke="#991b1b" strokeWidth="2.2" />
    <circle cx="32" cy="32" r="6" fill="#fde047" stroke="#b45309" strokeWidth="1.8" />
  </g>),
  banhchung: (<g {...S}>
    <rect x="10" y="10" width="44" height="44" rx="6" fill="#4ade80" stroke="#166534" strokeWidth="2.6" />
    <path d="M10 32h44M32 10v44" stroke="#fef08a" strokeWidth="4" />
    <path d="M10 32h44M32 10v44" stroke="#b45309" strokeWidth="1.2" />
    <circle cx="32" cy="32" r="4" fill="#fde047" stroke="#92400e" strokeWidth="1.6" />
  </g>),
  drum: (<g {...S}>
    <ellipse cx="32" cy="32" rx="22" ry="18" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.4" />
    <ellipse cx="32" cy="32" rx="14" ry="11" fill="#fef3c7" stroke="#92400e" strokeWidth="2.2" />
    <path d="M14 22l4 4M50 22l-4 4M14 42l4-4M50 42l-4-4" stroke="#fde047" strokeWidth="2.4" />
    <path d="M16 52l32-40M48 52L16 12" stroke="#78350f" strokeWidth="2" opacity=".35" />
  </g>),

  // === Mê cung / Chuỗi / Tô màu / Trắc nghiệm ===
  mouse: (<g {...S}>
    <circle cx="18" cy="20" r="9" fill="#cbd5e1" stroke="#475569" strokeWidth="2.2" />
    <circle cx="46" cy="20" r="9" fill="#cbd5e1" stroke="#475569" strokeWidth="2.2" />
    <circle cx="18" cy="20" r="4.5" fill="#fbcfe8" /><circle cx="46" cy="20" r="4.5" fill="#fbcfe8" />
    <ellipse cx="32" cy="38" rx="17" ry="15" fill="#e2e8f0" stroke="#475569" strokeWidth="2.2" />
    <circle cx="26" cy="35" r="2.2" fill="#111" /><circle cx="38" cy="35" r="2.2" fill="#111" />
    <circle cx="32" cy="43" r="3" fill="#f472b6" />
  </g>),
  cheese: (<g {...S}>
    <polygon points="8,46 56,46 50,18 12,30" fill="#facc15" stroke="#a16207" strokeWidth="2.4" />
    <circle cx="24" cy="38" r="4" fill="#fde047" stroke="#a16207" strokeWidth="1.6" />
    <circle cx="40" cy="35" r="5" fill="#fde047" stroke="#a16207" strokeWidth="1.6" />
    <circle cx="34" cy="26" r="2.6" fill="#fde047" stroke="#a16207" strokeWidth="1.4" />
  </g>),
  frog: (<g {...S}>
    <circle cx="21" cy="20" r="7" fill="#4ade80" stroke="#166534" strokeWidth="2.2" />
    <circle cx="43" cy="20" r="7" fill="#4ade80" stroke="#166534" strokeWidth="2.2" />
    <circle cx="21" cy="20" r="3" fill="#111" /><circle cx="43" cy="20" r="3" fill="#111" />
    <ellipse cx="32" cy="38" rx="20" ry="14" fill="#4ade80" stroke="#166534" strokeWidth="2.4" />
    <path d="M22 41c5 5 15 5 20 0" stroke="#166534" strokeWidth="2.2" fill="none" />
  </g>),
  kite: (<g {...S}>
    <polygon points="32,6 52,26 32,48 12,26" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="2.4" />
    <path d="M32 6v42M12 26h40" stroke="#0c4a6e" strokeWidth="1.8" />
    <path d="M32 48c-4 5 5 8 0 12" stroke="#9a3412" strokeWidth="2.2" fill="none" />
  </g>),
  leaf: (<g {...S}>
    <path d="M12 52C12 24 28 10 54 10c0 26-14 42-42 42z" fill="#86efac" stroke="#166534" strokeWidth="2.4" />
    <path d="M12 52L46 18" stroke="#166534" strokeWidth="2.2" />
  </g>),
}

export const ICON_LABELS = {
  bee: 'Ong', flower: 'Hoa', rabbit: 'Thỏ', carrot: 'Cà rốt', cat: 'Mèo', fish: 'Cá',
  train: 'Tàu hỏa', robot: 'Rô-bốt', star: 'Ngôi sao', apple: 'Quả táo', sun: 'Mặt trời',
  tree: 'Cây xanh', cloud: 'Đám mây', cube: 'Khối lập phương', cylinder: 'Khối trụ',
  sphere: 'Khối cầu', box: 'Khối hộp CN', balloon: 'Bóng bay', book: 'Quyển sách',
  pencil: 'Bút chì', heart: 'Trái tim', boat: 'Thuyền', rocket: 'Tên lửa', planet: 'Hành tinh',
  barn: 'Chuồng trại', chick: 'Gà con', wheat: 'Bó lúa', windmill: 'Cối xay gió',
  seahorse: 'Cá ngựa', starfish: 'Sao biển', crab: 'Con cua', submarine: 'Tàu ngầm',
  astronaut: 'Phi hành gia', squirrel: 'Sóc nâu', mushroom: 'Cây nấm', beehive: 'Tổ ong',
  lantern: 'Đèn ông sao', banhchung: 'Bánh chưng', drum: 'Trống hội',
  mouse: 'Chuột con', cheese: 'Pho mát', frog: 'Ếch xanh', kite: 'Cánh diều', leaf: 'Chiếc lá',
}
export const ICON_NAMES = Object.keys(DRAW)

export function Icon({ name, size = '2.4em', className = '', lineArt = false }) {
  const d = DRAW[name]
  if (!d) return null
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={`${lineArt ? 'svg-lineart' : ''} ${className}`}
      role="img"
      aria-label={ICON_LABELS[name]}
    >
      {d}
    </svg>
  )
}

export function Face({ kind, size = '2.2em', lineArt = false }) {
  const mouth = kind === 'happy' ? 'M19 38c4 8 22 8 26 0' : kind === 'ok' ? 'M22 42h20' : 'M20 46c4-8 20-8 24 0'
  const fill = lineArt ? '#ffffff' : kind === 'happy' ? '#fde047' : kind === 'ok' ? '#fed7aa' : '#bfdbfe'
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <circle cx="32" cy="32" r="26" fill={fill} stroke="#1f2937" strokeWidth="3" />
      <circle cx="23" cy="26" r="3.2" fill="#111" /><circle cx="41" cy="26" r="3.2" fill="#111" />
      <path d={mouth} stroke="#111" strokeWidth="3.2" fill="none" strokeLinecap="round" />
    </svg>
  )
}
