const shapes = {
  heart: '<path d="M12 21 3.6 12.4A5.7 5.7 0 0 1 12 4.7a5.7 5.7 0 0 1 8.4 7.7Z"/>',
  bookmark: '<path d="M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-4-7 4Z"/>',
  desktop: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-4 0h8"/>',
  tablet: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 18h2"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  expand: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
  code: '<path d="m7 6-6 6 6 6m10-12 6 6-6 6M14 4l-4 16"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  moon: '<path d="M20.8 14A9 9 0 1 1 10 3.2 8 8 0 0 0 20.8 14Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5m0-15.6-1.5 1.5M5.7 18.3l-1.5 1.5"/>',
  // Heroicons (MIT), 24/outline/arrow-up.svg. See licenses.txt and scripts/icons/.
  up: '<path d="M4.5 10.5L12 3 19.5 10.5M12 3V21"/>',
  stop: '<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" stroke="none"/>',
  right: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  left: '<path d="M20 12H4m7-7-7 7 7 7"/>',
  diagonal: '<path d="M5 19 19 5M6 5h13v13"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.5"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V3H3v13h2"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  grid: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
  list: '<path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/>',
}

export function icon(name, size = 18, strokeWidth = 1.8) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linejoin="round" stroke-linecap="round">${shapes[name]}</svg>`
}
