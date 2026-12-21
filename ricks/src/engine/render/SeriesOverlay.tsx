// Series overlay: small "PARTE N" badge just under the top 10 % safe zone, and (for non-final parts) a "PARTE N+1 NO PERFIL ↑" end card
// from `endAt` seconds. Usage in a story set.tsx:  export const Overlay = seriesOverlay({part: 1, next: 2, endAt: 52.7});
import React from 'react';
export const seriesOverlay = (o: {part: number; next?: number; endAt?: number; label?: string}) => {
  const C: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
    const t = f / 30, k = width / 1080, end = o.next && o.endAt !== undefined && t >= o.endAt, u = end ? Math.min(1, (t - o.endAt!) / 0.25) : 0;
    const font = '"Archivo Black", Impact, sans-serif';
    return (<>
      {!end && <div style={{position: 'absolute', top: height * 0.115, left: 0, right: 0, textAlign: 'center'}}>
        <span style={{fontFamily: font, fontSize: 44 * k, color: '#fff', background: 'rgba(36,23,38,.78)', padding: `${8 * k}px ${22 * k}px`, borderRadius: 40 * k, letterSpacing: 2 * k}}>{o.label ?? 'PARTE'} {o.part}</span></div>}
      {end && <div style={{position: 'absolute', inset: 0, background: `rgba(20,12,24,${0.55 * u})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{transform: `scale(${0.6 + 0.4 * u})`, opacity: u, textAlign: 'center', fontFamily: font, color: '#fff', WebkitTextStroke: `${10 * k}px #000`, paintOrder: 'stroke fill'}}>
          <div style={{fontSize: 120 * k, lineHeight: 1.05}}>PARTE {o.next}</div>
          <div style={{fontSize: 84 * k, lineHeight: 1.1, color: '#f2c23a'}}>NO PERFIL ↑</div></div></div>}
    </>);
  };
  return C;
};
