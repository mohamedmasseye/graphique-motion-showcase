const D = {
  home: 'M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  compass: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM16 8l-2.5 5.5L8 16l2.5-5.5z',
  tag: 'M3 3h9l9 9-9 9-9-9zM7.5 7.5h.01',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  phone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
  pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
  share: 'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4',
  video: 'M2 6h13v12H2zM15 10.5 22 7v10l-7-3.5',
  cal: 'M3 5h18v16H3zM3 10h18M8 2v5M16 2v5',
  print: 'M6 9V3h12v6M6 18H3V9h18v9h-3M6 14h12v7H6z',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2c3 3 4 6.5 4 10s-1 7-4 10c-3-3-4-6.5-4-10s1-7 4-10z',
  bag: 'M5 8h14l1 13H4zM9 8V6a3 3 0 0 1 6 0v2',
  news: 'M4 3h12v18H4zM16 8h4v13h-4M7 8h6M7 12h6M7 16h4',
  gift: 'M3 8h18v4H3zM5 12h14v9H5zM12 8v13M12 8C7 8 7 3 10 3s2 5 2 5 0-5 2-5 3 5-2 5',
  go: 'M9 5l7 7-7 7',
  prev: 'M19 12H5M12 5l-7 7 7 7',
  next: 'M5 12h14M12 5l7 7-7 7',
  down: 'M5 9l7 7 7-7',
} as const;

export type IconName = keyof typeof D;

export default function Icon({ n }: { n: IconName }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={D[n]} /></svg>;
}
