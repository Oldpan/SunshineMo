// 48–72 s: three habits as three stickers slapped one under the other, each with a small animated drawing.
import React from 'react';
import {useBeats} from '@atv/lib/timing';
import {Card, Check, Clipboard, Magnifier, Mascot, Pencil, Pin, Pow, S, Stage, Tag, Title, Tx, ease, grow, lerp, slap, wiggle} from './common';

const Num: React.FC<{n: number; bg: string}> = ({n, bg}) => (
  <div style={{width: 96, height: 96, borderRadius: 48, background: bg, border: `6px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Tx size={58}>{n}</Tx>
  </div>
);

const Row: React.FC<{y: number; bg: string; n: number; main: string; sub: string; f: number; rot: number; children: React.ReactNode}> = ({y, bg, n, main, sub, f, rot, children}) => (
  <>
    <Pin x={540} y={y} anim={slap(f, 0, rot, 1.35)}>
      <Card w={860} h={240} bg={bg} style={{display: 'flex', alignItems: 'center', padding: '0 34px', gap: 30}}>
        <Num n={n} bg={S.white} />
        <div style={{flex: 1}}>
          <Tx size={58} style={{display: 'block'}}>
            {main}
          </Tx>
          <Tx size={40} w={800} style={{display: 'block', opacity: 0.75}}>
            {sub}
          </Tx>
        </div>
        <div style={{width: 170, height: 170, position: 'relative'}}>{children}</div>
      </Card>
    </Pin>
    <Pow x={540} y={y} f={f - 3} n={12} r0={240} r1={330} seed={40 + n} />
  </>
);

export const Habits: React.FC = () => {
  const b = useBeats();
  const k = Math.max(0, Math.min(3, Math.floor((b[3] - 24) / 16) + 1));
  return (
    <Stage bg={S.lilac}>
      <Title x={380} y={410} size={86} anim={slap(b[0], 0, -2)}>
        三个习惯
      </Title>
      <Mascot x={850} y={420} size={200} pose={{arms: 'up'}} wave={12} anim={grow(b[0], 6, 0.4)} />

      <Row y={620} bg={S.yellow} n={1} main="先写下猜测" sub="再去问它" f={b[1]} rot={-1.5}>
        <svg width={170} height={170} viewBox="0 0 170 170" style={{position: 'absolute', left: 0, top: 0}} fill="none" strokeLinecap="round">
          <path d="M20 140 C 50 120, 70 150, 100 128 S 140 134, 150 124" stroke={S.ink} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(b[1], 14, 44)} />
        </svg>
        <div style={{position: 'absolute', left: 30 + ease(b[1], 14, 44) * 70, top: 10 + wiggle(b[1], 5, 10)}}>
          <Pencil s={110} />
        </div>
      </Row>

      <Row y={900} bg={S.mint} n={2} main="先看证据" sub="再读总结" f={b[2]} rot={1.5}>
        <div style={{position: 'absolute', left: 0, top: 20, width: 150, height: 110, borderRadius: 18, background: S.ink}}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{position: 'absolute', left: 16, top: 18 + i * 28, width: [90, 60, 110][i], height: 12, borderRadius: 6, background: S.green, opacity: ease(b[2], 14 + i * 8, 22 + i * 8)}} />
          ))}
        </div>
        <div style={{position: 'absolute', left: lerp(20, 70, (Math.sin(b[2] / 12) + 1) / 2), top: 40 + wiggle(b[2], 8, 22)}}>
          <Magnifier s={110} />
        </div>
      </Row>

      <Row y={1180} bg={S.pink} n={3} main="让它交代" sub="替你拍了哪些板" f={b[3]} rot={-1}>
        <div style={{position: 'absolute', left: 14, top: 4}}>
          <Clipboard s={150} ticks={k} />
        </div>
      </Row>
    </Stage>
  );
};
