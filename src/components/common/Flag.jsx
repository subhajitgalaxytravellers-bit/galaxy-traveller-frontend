// Small inline SVG country flags. Emoji flags don't render on Windows
// (they show as "IN", "US"...), so these are drawn by hand at 20x14.

const star = (cx, cy, r, points = 5) => {
  const inner = r * 0.42;
  let d = '';
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 ? inner : r;
    const a = (Math.PI / points) * i - Math.PI / 2;
    d += `${i ? 'L' : 'M'}${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`;
  }
  return d + 'Z';
};

const UnionJack = () => (
  <>
    <rect width='20' height='14' fill='#012169' />
    <path d='M0,0L20,14M20,0L0,14' stroke='#fff' strokeWidth='2.8' />
    <path d='M0,0L20,14M20,0L0,14' stroke='#C8102E' strokeWidth='1' />
    <path d='M10,0V14M0,7H20' stroke='#fff' strokeWidth='4.2' />
    <path d='M10,0V14M0,7H20' stroke='#C8102E' strokeWidth='2.4' />
  </>
);

const FLAGS = {
  IN: (
    <>
      <rect width='20' height='14' fill='#fff' />
      <rect width='20' height='4.67' fill='#FF9933' />
      <rect y='9.33' width='20' height='4.67' fill='#138808' />
      <circle cx='10' cy='7' r='1.75' fill='none' stroke='#000080' strokeWidth='0.5' />
      <circle cx='10' cy='7' r='0.4' fill='#000080' />
    </>
  ),
  US: (
    <>
      <rect width='20' height='14' fill='#fff' />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 14) / 13} width='20' height={14 / 13} fill='#B22234' />
      ))}
      <rect width='8.5' height='7.54' fill='#3C3B6E' />
    </>
  ),
  GB: <UnionJack />,
  AU: (
    <>
      <rect width='20' height='14' fill='#012169' />
      <g transform='scale(0.5)'>
        <UnionJack />
      </g>
      <path d={star(5, 10.6, 1.6, 7)} fill='#fff' />
      <path d={star(15, 3, 0.7, 7)} fill='#fff' />
      <path d={star(12.6, 6.4, 0.7, 7)} fill='#fff' />
      <path d={star(17.2, 6, 0.7, 7)} fill='#fff' />
      <path d={star(15, 11.4, 0.7, 7)} fill='#fff' />
    </>
  ),
  CN: (
    <>
      <rect width='20' height='14' fill='#DE2910' />
      <path d={star(3.6, 3.6, 2.2)} fill='#FFDE00' />
      <path d={star(6.7, 1.4, 0.7)} fill='#FFDE00' />
      <path d={star(7.9, 2.8, 0.7)} fill='#FFDE00' />
      <path d={star(7.9, 4.6, 0.7)} fill='#FFDE00' />
      <path d={star(6.7, 6, 0.7)} fill='#FFDE00' />
    </>
  ),
  JP: (
    <>
      <rect width='20' height='14' fill='#fff' />
      <circle cx='10' cy='7' r='4.2' fill='#BC002D' />
    </>
  ),
  DE: (
    <>
      <rect width='20' height='4.67' fill='#000' />
      <rect y='4.67' width='20' height='4.67' fill='#DD0000' />
      <rect y='9.33' width='20' height='4.67' fill='#FFCE00' />
    </>
  ),
  FR: (
    <>
      <rect width='20' height='14' fill='#fff' />
      <rect width='6.67' height='14' fill='#0055A4' />
      <rect x='13.33' width='6.67' height='14' fill='#EF4135' />
    </>
  ),
};

export default function Flag({ code, className = '' }) {
  const flag = FLAGS[code];
  if (!flag) return null;
  return (
    <svg
      viewBox='0 0 20 14'
      // inline size: the select's "[&_svg]:size-4" rule would otherwise squash it
      style={{ width: 20, height: 14 }}
      className={`shrink-0 overflow-hidden rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.12)] ${className}`}
      aria-hidden='true'>
      {flag}
    </svg>
  );
}
