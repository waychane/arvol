const paths = {
  down: 'm6 9 6 6 6-6',
  cube: 'm12 2 9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5M12 12v10',
  top: 'M3 13V3h18v18H3v-4M3 11h10m0-8v5m0 3v4m0 6v-2',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  fit: 'M3 9V4a1 1 0 0 1 1-1h5m6 0h5a1 1 0 0 1 1 1v5m0 6v5a1 1 0 0 1-1 1h-5M9 21H4a1 1 0 0 1-1-1v-5M9 12h6m-3-3v6',
  more: 'M5 12h.1M12 12h.1M19 12h.1',
  undo: 'm8 4-5 5 5 5M3 9h11a6 6 0 0 1 0 12h-2',
  redo: 'm16 4 5 5-5 5M21 9H10a6 6 0 0 0 0 12h2',
  next: 'm9 5 7 7-7 7',
  back: 'm15 5-7 7 7 7',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  check: 'm4 12 5 5L20 6',
  close: 'M6 6l12 12M18 6 6 18',
  link: 'm10 13 4-4m-3-3 2-2a5 5 0 0 1 7 7l-3 3m-4 4-2 2a5 5 0 0 1-7-7l3-3M9 15l6-6',
  scan: 'M3 9V5q0-2 2-2h4m6 0h4q2 0 2 2v4m0 6v4q0 2-2 2h-4M9 21H5q-2 0-2-2v-4M8.5 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0',
  edit: 'm4 16 12-12q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zM14 6l4 4',
  list: 'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',
  sliders:
    'M4 7h8m5 0h3M4 17h3m5 0h8M12 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M7 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
  spots: 'M3 5h18M6 5v4q0 2 6 2t6-2V5M9 14l-2 5m5-5v6m3-6 2 5',
  strip: 'M4 8h16a1 1 0 0 1 1 1v5H3V9a1 1 0 0 1 1-1ZM6 11h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M6 17v1m6-1v1m6-1v1',
  floor: 'M8 3h8l3 8H5ZM12 11v10M8 21h8M16 11v4',
  pendant: 'M12 2v6M4 15a8 7 0 0 1 16 0ZM9 17a3 3 0 0 0 6 0',
  ceiling: 'M3 8h18M5 8v2a7 5 0 0 0 14 0V8M7 17l-1 2m6-1v2m5-3 1 2',
  search: 'M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 1 0 0-15ZM16 16l5 5',
  trash: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15m-9 4v7m4-7v7',
  warn: 'm10.4 4-8 14q-1 2 1.7 2h15.8q2.7 0 1.7-2l-8-14q-1.6-2.8-3.2 0ZM12 9v4m0 3v.2',
  offline:
    'M3 3l18 18M3 9a15 15 0 0 1 3-2m4-1a14 14 0 0 1 11 3m-15 4a9 9 0 0 1 4-2m5 0 3 2m-9 4a5 5 0 0 1 6 0M12 20h.1',
  move: 'M3 12h18M12 3v18m-4-14 4-4 4 4M8 17l4 4 4-4m-9-1-4-4 4-4m10 0 4 4-4 4',
};
export function ic(name, size = 19) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${name === 'more' ? 3.4 : 1.7}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Object.hasOwn(paths, name) ? paths[name] : paths.spots}"/></svg>`;
}
