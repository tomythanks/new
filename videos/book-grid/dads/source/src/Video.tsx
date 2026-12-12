import React from 'react';
import {AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import data from './data.json';

const D: any = data;
const T = D.theme;
const BLACK = 'ArchivoBlack';
const NB = 'ArchivoNarrowBold';
const NM = 'ArchivoNarrowMed';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ---------- text fitting (fonts are loaded before render) ----------
let _ctx: CanvasRenderingContext2D | null = null;
const measure = (text: string, font: string, size: number, spacing = 0) => {
  if (!_ctx) _ctx = document.createElement('canvas').getContext('2d');
  _ctx!.font = `${size}px ${font}`;
  return _ctx!.measureText(text).width + spacing * Math.max(0, text.length - 1);
};
const fit = (text: string, font: string, maxW: number, maxSize: number, minSize = 20, spacing = 0) => {
  let s = maxSize;
  while (s > minSize && measure(text, font, s, spacing) > maxW) s -= 1;
  return s;
};

const shake = (f: number, at: number, amp = 9) => {
  const t = f - at;
  if (t < 0) return 0;
  return amp * Math.exp(-t / 3) * Math.sin(t * 2.3);
};

const Arrow: React.FC<{w: number; right: boolean; color: string; grow: number}> = ({w, right, color, grow}) => {
  const len = Math.max(0, w * grow);
  return (
    <svg width={w} height={30} style={{overflow: 'visible'}}>
      <g transform={right ? '' : `translate(${w},0) scale(-1,1)`}>
        <line x1={w - len} y1={15} x2={w - 12} y2={15} stroke={color} strokeWidth={6} />
        {grow > 0.15 && <polygon points={`${w},15 ${w - 22},3 ${w - 22},27`} fill={color} />}
      </g>
    </svg>
  );
};

// ---------- HOOK ----------
const Hook: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const h = D.hook;
  const st = [0, 7, 14, 21];
  const slam = (i: number) => {
    const s = spring({frame: f - st[i], fps, config: {damping: 13, stiffness: 190, mass: 0.6}});
    return {
      transform: `scale(${interpolate(s, [0, 1], [2.6, 1])})`,
      opacity: interpolate(f - st[i], [0, 3], [0, 1], clamp),
    };
  };
  const sx = st.reduce((a, s) => a + shake(f, s + 3), 0);
  const sy = st.reduce((a, s) => a + shake(f, s + 4, 6), 0);
  const zoom = interpolate(f, [24, dur], [1, 1.035], clamp);
  const out = interpolate(f, [dur - 6, dur], [0, 1], clamp);
  const s1 = fit(h.l1, BLACK, 900, 120, 40, 6);
  const sBig = fit(h.big, BLACK, 960, 320, 80, 4);
  const s3 = fit(h.l3, BLACK, 640, 124, 40, 3);
  const w3 = measure(h.l3, BLACK, s3, 3);
  const sBan = fit(h.banner, BLACK, 760, 84, 30, 10);
  const grow = interpolate(f - st[2] - 4, [0, 10], [0, 1], clamp);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', transform: `translate(${sx}px, ${sy - out * 80}px) scale(${zoom})`, opacity: 1 - out}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: -170}}>
        <div style={{...slam(0), fontFamily: BLACK, fontSize: s1, color: T.main, letterSpacing: 6, lineHeight: 1.05}}>{h.l1}</div>
        <div style={{...slam(1), fontFamily: BLACK, fontSize: sBig, color: T.main, letterSpacing: 4, lineHeight: 0.92, marginTop: 4}}>{h.big}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 14}}>
          <Arrow w={Math.min(170, (1000 - w3) / 2 - 30)} right color={T.accent} grow={grow} />
          <div style={{...slam(2), fontFamily: BLACK, fontSize: s3, color: T.accent, letterSpacing: 3, lineHeight: 1.05}}>{h.l3}</div>
          <Arrow w={Math.min(170, (1000 - w3) / 2 - 30)} right={false} color={T.accent} grow={grow} />
        </div>
        <div style={{...slam(3), position: 'relative', width: 940, height: 150, marginTop: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Img src={staticFile('banner.png')} style={{position: 'absolute', inset: 0, width: 940, height: 150}} />
          <div style={{position: 'relative', fontFamily: BLACK, fontSize: sBan, color: T.bg, letterSpacing: 10}}>{h.banner}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- BOOK ----------
const CoverImg: React.FC<{b: any; h: number; maxW: number; style?: React.CSSProperties; shadow?: string; sheen?: number}> = ({b, h, maxW, style, shadow, sheen}) => {
  let hh = h, w = h * b.aspect;
  if (w > maxW) { w = maxW; hh = maxW / b.aspect; }
  return (
    <div style={{position: 'relative', width: w, height: hh, borderRadius: 3, boxShadow: shadow, ...style}}>
      <Img src={staticFile(`covers/${b.isbn}.jpg`)} style={{width: w, height: hh, display: 'block', borderRadius: 3}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: 3,
        background: 'linear-gradient(90deg, rgba(0,0,0,0.22) 0%, rgba(255,255,255,0.22) 2.5%, rgba(255,255,255,0) 5%, rgba(0,0,0,0.10) 6%, rgba(0,0,0,0) 9%)'}} />
      {sheen !== undefined && (
        <div style={{position: 'absolute', inset: 0, borderRadius: 3, overflow: 'hidden'}}>
          <div style={{position: 'absolute', top: -hh * 0.2, bottom: -hh * 0.2, width: w * 0.35, left: interpolate(sheen, [0, 1], [-w * 0.5, w * 1.2]),
            transform: 'rotate(14deg)', background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.28), rgba(255,255,255,0))'}} />
        </div>
      )}
    </div>
  );
};

const Book: React.FC<{n: number; dur: number}> = ({n, dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const b = D.books[String(n)];
  const s = spring({frame: f, fps, config: {damping: 15, stiffness: 120, mass: 0.8}});
  const ry = interpolate(s, [0, 1], [-42, -12]) + interpolate(f, [0, dur], [0, 7]);
  const sc = interpolate(s, [0, 1], [0.55, 1]) + interpolate(f, [0, dur], [0, 0.02]);
  const ty = interpolate(s, [0, 1], [90, 0]);
  const bs = spring({frame: f - 2, fps, config: {damping: 10, stiffness: 200, mass: 0.6}});
  const fade = (d: number) => ({opacity: interpolate(f - d, [0, 6], [0, 1], clamp), transform: `translateY(${interpolate(f - d, [0, 8], [28, 0], clamp)}px)`});
  const wipe = interpolate(f - 10, [0, 9], [100, 0], clamp);
  const out = interpolate(f, [dur - 6, dur], [0, 1], clamp);
  const badge = `#${n}`;
  const sBadge = 150;
  const wBadge = measure(badge, BLACK, sBadge, 2);
  // title: one line if it fits at >= 52 px, else two lines at 58 px
  let ts = fit(b.title, BLACK, 960, 68, 30);
  const twoLines = ts < 52;
  if (twoLines) ts = 58;
  const rs = fit(b.reason, NB, 860, 52, 30, 1);
  return (
    <AbsoluteFill style={{transform: `translateX(${-out * 160}px)`, opacity: 1 - out}}>
      <div style={{position: 'absolute', top: 172, width: '100%', textAlign: 'center', fontFamily: NB, fontSize: 38, letterSpacing: 7, color: T.main, opacity: 0.75}}>
        {D.header}
      </div>
      <div style={{position: 'absolute', top: 228, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28}}>
        <Arrow w={150} right color={T.accent} grow={interpolate(f - 4, [0, 8], [0, 1], clamp)} />
        <div style={{fontFamily: BLACK, fontSize: sBadge, lineHeight: 1, color: T.accent, letterSpacing: 2, width: wBadge + 10, textAlign: 'center',
          transform: `scale(${interpolate(bs, [0, 1], [0.2, 1])}) rotate(${interpolate(bs, [0, 1], [-10, 0])}deg)`, opacity: interpolate(f, [0, 3], [0, 1], clamp)}}>{badge}</div>
        <Arrow w={150} right={false} color={T.accent} grow={interpolate(f - 4, [0, 8], [0, 1], clamp)} />
      </div>
      <div style={{position: 'absolute', top: 420, height: 680, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'flex-end', perspective: 1800}}>
        <div style={{transform: `translateY(${ty}px) rotateY(${ry}deg) rotateX(3deg) scale(${sc})`, transformOrigin: '50% 100%', opacity: interpolate(f, [0, 4], [0, 1], clamp)}}>
          <CoverImg b={b} h={680} maxW={560} sheen={interpolate(f, [10, 34], [0, 1], clamp)}
            shadow={'10px 0 0 -1px #F1ECE2, 13px 3px 0 -1px #D9D0C0, 16px 6px 0 -2px #EFE9DE, 34px 44px 60px rgba(30,25,20,0.42)'} />
        </div>
      </div>
      <div style={{position: 'absolute', top: 1128, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{...fade(4), fontFamily: BLACK, fontSize: ts, lineHeight: 1.06, color: T.main, textAlign: 'center', maxWidth: 960,
          whiteSpace: twoLines ? 'normal' : 'nowrap'}}>{b.title}</div>
        <div style={{...fade(7), fontFamily: NM, fontSize: 46, color: T.grey || '#5A5A5A', marginTop: 8}}>{b.author}</div>
        {/* wipe-in with an overflow box (clip-path next to a 3D transform glitches in headless Chrome renders) */}
        <div style={{width: 1000, height: 104, marginTop: 18}}>
          <div style={{width: 1000 * (1 - wipe / 100), height: 104, overflow: 'hidden'}}>
            <div style={{position: 'relative', width: 1000, height: 104, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Img src={staticFile('strip.png')} style={{position: 'absolute', inset: 0, width: 1000, height: 104}} />
              <div style={{position: 'relative', fontFamily: NB, fontSize: rs, color: T.bg, letterSpacing: 1, opacity: interpolate(f - 13, [0, 5], [0, 1], clamp)}}>{b.reason}</div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- END: grid snaps together + CTA ----------
const End: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const e = D.end || {l1: 'CHRISTIAN BOOKS', l3: 'FOR DADS'};
  const xs = [220, 540, 860];
  const rowTop = [372, 640, 908];
  const CH = 236;
  const s1 = fit(e.l1, BLACK, 960, 100, 40, 3);
  const s3 = fit(e.l3, BLACK, 640, 82, 30, 3);
  const w3 = measure(e.l3, BLACK, s3, 3);
  const head = spring({frame: f, fps, config: {damping: 14, stiffness: 170}});
  const cta = spring({frame: f - 28, fps, config: {damping: 11, stiffness: 170, mass: 0.7}});
  const links = interpolate(f - 36, [0, 8], [0, 1], clamp);
  const pulse = 1 + 0.022 * Math.sin(Math.max(0, f - 44) / 6);
  const sCta = fit(D.cta.save, NB, 900, 54, 30, 0.5);
  const sUrl = fit(D.url, BLACK, 940, 56, 24, 0);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 160, width: '100%', textAlign: 'center', transform: `scale(${interpolate(head, [0, 1], [1.35, 1])})`, opacity: interpolate(f, [0, 3], [0, 1], clamp)}}>
        <div style={{fontFamily: BLACK, fontSize: s1, color: T.main, letterSpacing: 3, lineHeight: 1}}>{e.l1}</div>
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, marginTop: 8}}>
          <Arrow w={Math.min(150, (1000 - w3) / 2 - 30)} right color={T.accent} grow={interpolate(f - 4, [0, 8], [0, 1], clamp)} />
          <div style={{fontFamily: BLACK, fontSize: s3, color: T.accent, letterSpacing: 3, lineHeight: 1}}>{e.l3}</div>
          <Arrow w={Math.min(150, (1000 - w3) / 2 - 30)} right={false} color={T.accent} grow={interpolate(f - 4, [0, 8], [0, 1], clamp)} />
        </div>
      </div>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, i) => {
        const b = D.books[String(n)];
        const col = i % 3, row = Math.floor(i / 3);
        const d = 3 + (8 - i) * 2;           // #9 lands first, #1 last
        const s = spring({frame: f - d, fps, config: {damping: 13, stiffness: 170, mass: 0.7}});
        let w = CH * b.aspect, h = CH;
        if (w > 270) { w = 270; h = 270 / b.aspect; }
        const tx = xs[col] - w / 2, ty = rowTop[row] + CH - h;
        const x = interpolate(s, [0, 1], [540 - w / 2 + (col - 1) * 60, tx]);
        const y = interpolate(s, [0, 1], [760 + (row - 1) * 60, ty]);
        return (
          <div key={n} style={{position: 'absolute', left: x, top: y, opacity: interpolate(f - d, [0, 3], [0, 1], clamp),
            transform: `scale(${interpolate(s, [0, 1], [2.3, 1])}) rotate(${interpolate(s, [0, 1], [(i % 2 ? 1 : -1) * 14, 0])}deg)`}}>
            <CoverImg b={b} h={h} maxW={w + 1} shadow="8px 12px 22px rgba(30,25,20,0.38)" />
          </div>
        );
      })}
      <div style={{position: 'absolute', top: 1168, width: '100%', display: 'flex', justifyContent: 'center',
        transform: `scale(${interpolate(cta, [0, 1], [0.4, 1])})`, opacity: interpolate(f - 28, [0, 4], [0, 1], clamp)}}>
        <div style={{position: 'relative', width: 1020, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Img src={staticFile('cta.png')} style={{position: 'absolute', inset: 0, width: 1020, height: 120}} />
          <div style={{position: 'relative', fontFamily: NB, fontSize: sCta, color: T.bg, letterSpacing: 0.5}}>{D.cta.save}</div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 1306, width: '100%', textAlign: 'center', opacity: links, transform: `translateY(${(1 - links) * 24}px)`}}>
        <div style={{fontFamily: NB, fontSize: 46, color: T.main, letterSpacing: 1}}>{D.cta.links}</div>
        <div style={{display: 'inline-block', marginTop: 6, transform: `scale(${pulse})`}}>
          <div style={{fontFamily: BLACK, fontSize: sUrl, color: T.main, lineHeight: 1.1}}>{D.url}</div>
          <div style={{height: 7, background: T.accent, borderRadius: 4, marginTop: 4}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- CAPTIONS (Version B) ----------
type W = [string, number, number];
const chunks = (words: W[]) => {
  const out: W[][] = [];
  let cur: W[] = [];
  words.forEach((w, i) => {
    cur.push(w);
    const left = words.length - i - 1;
    const punct = /[,.?!;:]$/.test(w[0]);
    // words until the next punctuation mark: avoid leaving a 1-2 word tail on its own
    let toPunct = 0;
    for (let j = i + 1; j < words.length; j++) { toPunct++; if (/[,.?!;:]$/.test(words[j][0])) break; }
    const tailSmall = !punct && toPunct > 0 && toPunct <= 2 && cur.length + toPunct <= 8;
    if ((cur.length >= 6 && !tailSmall) || (punct && cur.length >= 2 && left !== 1)) {
      out.push(cur); cur = [];
    }
  });
  if (cur.length) {
    if (cur.length <= 2 && out.length && out[out.length - 1].length + cur.length <= 7) out[out.length - 1].push(...cur);
    else out.push(cur);
  }
  return out;
};

const Captions: React.FC<{words: W[]}> = ({words}) => {
  const f = useCurrentFrame();
  const cs = chunks(words);
  let idx = -1;
  cs.forEach((c, i) => { if (f >= c[0][1] - 2) idx = i; });
  if (idx < 0) return null;
  const c = cs[idx];
  const last = c[c.length - 1];
  if (idx === cs.length - 1 && f > last[2] + 14) return null;
  const text = c.map((w) => w[0]).join(' ');
  const size = fit(text, NB, 900, 58, 34, 0);
  return (
    <div style={{position: 'absolute', top: 1492, width: '100%', display: 'flex', justifyContent: 'center'}}>
      <div style={{background: 'rgba(251,247,240,0.94)', borderRadius: 22, padding: '12px 30px', maxWidth: 980, textAlign: 'center',
        boxShadow: '0 10px 26px rgba(30,25,20,0.16)', fontFamily: NB, fontSize: size, lineHeight: 1.15}}>
        {c.map((w, i) => {
          const active = f >= w[1] && f < w[2];
          const said = f >= w[2];
          return (
            <span key={i} style={{color: active ? T.accent : T.main, opacity: active || said ? 1 : 0.45, marginRight: i < c.length - 1 ? '0.28em' : 0}}>{w[0]}</span>
          );
        })}
      </div>
    </div>
  );
};

// ---------- composition ----------
export const Short: React.FC<{v: 'A' | 'B'}> = ({v}) => {
  const tl = D[v];
  return (
    <AbsoluteFill style={{background: T.bg}}>
      <Img src={staticFile('bg.jpg')} style={{position: 'absolute', inset: 0, width: 1080, height: 1920}} />
      {tl.scenes.map((s: any, i: number) => (
        <Sequence key={i} from={s.start} durationInFrames={s.frames}>
          {s.kind === 'hook' && <Hook dur={s.frames} />}
          {s.kind === 'book' && <Book n={s.n} dur={s.frames} />}
          {s.kind === 'end' && <End dur={s.frames} />}
        </Sequence>
      ))}
      {v === 'B' && tl.scenes.map((s: any, i: number) => (
        <Sequence key={'c' + i} from={0} durationInFrames={tl.total}>
          <CapWindow s={s} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const CapWindow: React.FC<{s: any}> = ({s}) => {
  const f = useCurrentFrame();
  if (f < s.start || f >= s.start + s.frames) return null;
  return <Captions words={s.words} />;
};
