// runs 偏心和运气、考几遍、甲和乙 · noise 差三分算不算真的
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Big, C, CardP, count, CrossI, DEEP, Dot1, ease, Head, Hint, LineP, MemI, Mid, Mo, Paper, Pin, Robot, S, Sheet, slap, Slot, Stack, TickI, Tries, Tx, useBeats, useSub, Win, WinCode,
} from './kit';

// ------------------------------------------------------------------ runs
const BIASED = [[34, -30], [46, -18], [30, -46], [52, -36], [40, -8], [58, -22], [24, -28], [48, -52]] as const;
const LUCKY = [[-44, -26], [38, 30], [-20, 48], [50, -34], [-54, 22], [8, -58], [20, 12], [2, 8]] as const;
const Target: React.FC<{pts: readonly (readonly [number, number])[]; g: number; mean?: boolean; mg?: number}> = ({pts, g, mean, mg = -1}) => <svg width={270} height={270} viewBox="-90 -90 180 180" style={{overflow: 'visible'}}>
  {[[84, '#fff'], [58, '#FFE3DA'], [32, '#fff'], [10, S.tomato]].map(([r, c]) => <circle key={String(r)} r={r as number} fill={c as string} stroke={S.ink} strokeWidth={4} />)}
  {pts.map(([x, y], i) => g - i * 3 >= 0 && <circle key={i} cx={x} cy={y} r={7 * ease(g - i * 3, 0, 5)} fill={S.blue} stroke={S.ink} strokeWidth={3} />)}
  {mean && mg >= 0 && (() => { const m = pts.reduce((a, p) => [a[0] + p[0] / pts.length, a[1] + p[1] / pts.length], [0, 0]); return <g transform={`translate(${m[0]} ${m[1]}) scale(${ease(mg, 0, 8)})`}><path d="M0 -17L5 -5L17 -5L7 3L11 15L0 8L-11 15L-7 3L-17 -5L-5 -5Z" fill={S.yellow} stroke={S.ink} strokeWidth={3.5} strokeLinejoin="round" /></g>; })()}
</svg>;
const JIA: (0 | 1)[][] = [[1, 0, 1, 0], [0, 1, 1, 0], [0, 0, 1, 1], [1, 0, 0, 1]], YI: (0 | 1)[][] = [[1, 1, 1, 1], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]];
const Duel: React.FC<{y: number; t: string; g: number; gv: number; v: readonly [number, number]; win: 0 | 1; f: number; delay: number; hint: string}> = ({y, t, g, gv, v, win, f, delay, hint}) => <><Slot x={100} y={y} w={860} h={350} r={40} f={f - delay} gone={g}><Hint y={138} size={50}>{hint}</Hint></Slot>{g >= 0 && <CardP x={100} y={y} w={860} h={350} r={40} bg="#fff" anim={slap(g, 0, 0.3, 1.08)}><B x={34} y={14}><Tx size={56}>{t}</Tx></B><B x={440} y={26} w={384} style={{textAlign: 'right'}}><Tx size={42} color={C.sub}>四道题里，过几道</Tx></B>{([['甲', C.a], ['乙', C.b]] as const).map(([n, c], i) => { const gg = gv - i * 6; return <B key={n} x={34} y={110 + i * 112} w={792} h={90} style={{display: 'flex', alignItems: 'center', gap: 22}}><Tx size={60} style={{width: 66}}>{n}</Tx><div style={{width: 430, height: 66, boxSizing: 'border-box', border: `5px solid ${S.ink}`, borderRadius: 20, background: '#EFEBF7', overflow: 'hidden'}}><div style={{width: `${v[i] * 25 * ease(gg, 0, 16)}%`, height: '100%', background: c, borderRight: gg > 2 && v[i] > 0 && v[i] < 4 ? `5px solid ${S.ink}` : undefined, boxSizing: 'border-box'}} /></div>{gg >= 0 && <Big n={v[i]} u="道" size={76} c={i === win ? '#1C6B43' : S.ink} />}</B>; })}</CardP>}</>;
export const Runs: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, five, avg, two, duel, use] = b;
  const h = use >= 0 ? use : duel >= 0 ? (sub(4, 2) >= 0 ? sub(4, 2) : duel) : two >= 0 ? (sub(3, 5) >= 0 ? sub(3, 5) : sub(3, 3) >= 0 ? sub(3, 3) : two) : avg >= 0 ? avg : five >= 0 ? five : sub(0, 2) >= 0 ? sub(0, 2) : f;
  return (
    <Sheet id="runs" foot={use >= 0 ? '第 15 讲 PDF 第 88 页；880 元是示意' : duel >= 0 ? '按上一屏的四遍数；第 15 讲第 87 页按任取两遍算，83% 和 17%' : two >= 0 ? '第 15 讲 PDF 第 87 页；哪遍对是示意' : five >= 0 ? '第 15 讲 PDF 第 9–10、84 页' : '第 15 讲 PDF 第 82 页；靶子是示意'}>
      <Head f={h} size={84}>{use >= 0 ? '用在哪儿，就看哪个' : duel >= 0 ? (sub(4, 2) >= 0 ? '一遍都不许错' : '只要对过一遍') : two >= 0 ? (sub(3, 5) >= 0 ? '乙：偏科' : sub(3, 3) >= 0 ? '甲：时灵时不灵' : '光看平均，看走眼') : five >= 0 ? '这算会，还是不会？' : sub(0, 2) >= 0 ? '运气，能摊平' : '偏心，总往一边歪'}</Head>
      {five < 0 && ([['偏心', 0, 1, C.downBg, BIASED, '考再多也抵不掉', '只能治'], ['运气', 2, 3, C.upBg, LUCKY, '多考几遍', '就能摊平']] as const).map(([t, c, d, bg, pts, u, w], i) => { const g = i ? sub(0, c) : f; const x = 100 + i * 440; return <React.Fragment key={t}><Slot x={x} y={490} w={420} h={740} r={42} f={f - 3} gone={g}><Hint y={330} size={50}>运气呢？</Hint></Slot>{g >= 0 && <CardP x={x} y={490} w={420} h={740} r={42} bg={bg} anim={slap(g, 0, i ? 0.8 : -0.8, 1.1)}><Mid w={420} y={18}><Tx size={72}>{t}</Tx></Mid>{sub(0, d) >= 0 && <Mid w={420} y={420}><Tx size={36} color={C.sub}>★ 是平均下来的位置</Tx></Mid>}<Mid w={420} y={122} h={290}><Target pts={pts} g={g - 6} mean mg={sub(0, d)} /></Mid><B x={34} y={468} w={340} h={220} style={{background: '#fff', border: `6px ${sub(0, d) >= 0 ? 'solid' : 'dashed'} ${sub(0, d) >= 0 ? S.ink : S.greyDk}`, borderRadius: 32, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>{sub(0, d) >= 0 ? <><Tx size={42}>{u}</Tx><Tx size={58} color={i ? '#1C6B43' : DEEP}>{w}</Tx></> : <Tx size={46} color={S.greyDk}>怎么办？</Tx>}</B></CardP>}</React.Fragment>; })}
      {five >= 0 && two < 0 && <>
        <CardP x={100} y={490} w={860} h={250} r={40} bg="#fff" anim={slap(five, 0, -0.3, 1.08)}><B x={34} y={14}><Tx size={46} color={C.sub}>同一道题，考五遍</Tx></B><B x={44} y={94}><Tries r={[0, 1, 0, 0, 1]} g={sub(1, 1)} s={124} step={9} gap={36} /></B></CardP>
        {([['算平均', 0, '四成', S.yellow], ['只要对过就算', 1, '会', C.up], ['每遍都得对', 2, '不会', C.down]] as const).map(([t, c, v, bg], i) => { const g = sub(2, c); const y = 772 + i * 156; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={138} r={36} f={five - 3 - i * 2} gone={g}><Hint y={38} size={48}>第 {['一', '二', '三'][i]} 种算法</Hint></Slot><LineP y={y} h={138} g={g} rot={i % 2 ? 0.4 : -0.4} bg="#fff" size={56} right={<div style={{background: bg, border: `5px solid ${S.ink}`, borderRadius: 28, padding: '0 34px 6px'}}><Tx size={64}>{v}</Tx></div>}>{t}</LineP></React.Fragment>; })}
      </>}
      {two >= 0 && duel < 0 && ([['甲', '每道都是一半一半', 3, 4, C.a, JIA], ['乙', '一半全对，一半全错', 5, 6, C.b, YI]] as const).map(([t, u, c, d, bg, m], i) => { const x = 100 + i * 440; const g = sub(3, 1) - i * 6; return <React.Fragment key={t}><Slot x={x} y={490} w={420} h={740} r={42} f={two - i * 3} gone={g} />{g >= 0 && <CardP x={x} y={490} w={420} h={740} r={42} bg={bg} anim={slap(g, 0, i ? 0.8 : -0.8, 1.1)}>
        <B x={30} y={14}><Tx size={78}>{t}</Tx></B><B x={134} y={30} w={250} h={78} style={{background: '#fff', border: `5px ${sub(3, 2) >= 0 ? 'solid' : 'dashed'} ${sub(3, 2) >= 0 ? S.ink : S.greyDk}`, borderRadius: 24, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={42} color={sub(3, 2) >= 0 ? S.ink : S.greyDk}>{sub(3, 2) >= 0 ? '平均五成' : '平均？'}</Tx></B>
        <B x={26} y={134} w={356} h={470} style={{background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 32, boxSizing: 'border-box', padding: '28px 18px'}}>{m.map((r, k) => <div key={k} style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 44}}><Tx size={32} color={C.sub} style={{width: 34}}>{k + 1}</Tx>{r.map((v, j) => <Dot1 key={j} v={v} s={60} g={sub(3, d) - k * 5 - j} />)}</div>)}</B>
        <Mid w={420} y={626} h={84}>{sub(3, d) >= 0 ? <div style={slap(sub(3, d), 10, 0, 1.12)}><Tx size={40}>{u}</Tx></div> : <Tx size={42} color={C.sub}>四道题，各考四遍</Tx>}</Mid>
      </CardP>}</React.Fragment>; })}
      {duel >= 0 && use < 0 && <>
        <Duel y={490} t="对过一遍就算过" g={sub(4, 0)} gv={sub(4, 1)} v={[4, 2]} win={0} f={duel} delay={0} hint="" />
        <Duel y={870} t="一遍都不许错" g={sub(4, 2)} gv={sub(4, 2) - 12} v={[0, 2]} win={1} f={duel} delay={3} hint="要是一遍都不许错？" />
      </>}
      {use >= 0 && ([['写代码', 1, 2, '对过一遍就行', C.upBg], ['直接替客人付钱', 3, 4, '一遍都不许错', C.downBg]] as const).map(([t, c, d, u, bg], i) => { const g = sub(5, c), gd = sub(5, d); const y = 490 + i * 380; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={350} r={40} f={use - i * 3} gone={g}><Hint y={138} size={50}>{i ? '直接动真格的呢？' : '能重来的活？'}</Hint></Slot>{g >= 0 && <CardP x={100} y={y} w={860} h={350} r={40} bg={bg} anim={slap(g, 0, i ? 0.4 : -0.4, 1.1)}>
        <B x={34} y={14}><Tx size={60}>{t}</Tx></B>
        {i === 0 ? <B x={34} y={116} style={{display: 'flex', gap: 22, alignItems: 'center'}}>{([0, 0, 1, 0] as const).map((v, k) => <div key={k} style={{...slap(g, 4 + k * 5, 0, 1.15), position: 'relative'}}><Win w={136} h={110} bar="#E9E4F2"><div style={{padding: '12px 14px'}}><WinCode w={96} /></div></Win>{gd >= 0 && <div style={{position: 'absolute', right: -14, bottom: -16}}><Dot1 v={v} s={58} g={gd - k * 3} /></div>}</div>)}<Tx size={42} color={C.sub}>多写几份</Tx></B>
          : <B x={34} y={112} style={{display: 'flex', gap: 24, alignItems: 'center'}}><Robot w={128} f={f} /><div style={{background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 26, padding: '6px 30px 12px'}}><Tx size={50}>付出去 880 元</Tx></div><Tx size={42} color={C.sub}>收不回来</Tx></B>}
        <B x={34} y={250} w={792} h={78} style={{background: gd >= 0 ? S.yellow : 'transparent', border: `5px ${gd >= 0 ? 'solid' : 'dashed'} ${gd >= 0 ? S.ink : S.greyDk}`, borderRadius: 26, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={46} color={gd >= 0 ? S.ink : S.greyDk}>{gd >= 0 ? `就看：${u}` : '看哪个数？'}</Tx></B>
      </CardP>}</React.Fragment>; })}
    </Sheet>
  );
};

// ------------------------------------------------------------------ noise
const px = (v: number) => 40 + (v - 50) * 19.2; // 50–90 分 on a 768 px track
const Band: React.FC<{y: number; h?: number; t: string; a: number; z: number; g: number; c: string; note: string}> = ({y, h = 230, t, a, z, g, c, note}) => <CardP x={100} y={y} w={860} h={h} r={38} bg="#fff" anim={slap(g, 0, 0.3, 1.08)}><B x={34} y={12}><Tx size={50}>{t}</Tx></B><B x={480} y={18} w={340} style={{textAlign: 'right'}}>{g >= 8 && <Tx size={42} color={C.sub}>{note}</Tx>}</B><B x={px(50)} y={148} w={768} h={12} style={{background: '#E2DCEF', borderRadius: 8}} /><B x={px(70) - (px(70) - px(a)) * ease(g, 6, 20)} y={128} w={(px(z) - px(a)) * ease(g, 6, 20)} h={52} style={{background: c, border: `5px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box'}} /><B x={px(70) - 17} y={137} w={34} h={34} style={{background: S.ink, borderRadius: 20}} /></CardP>;
export const Noise: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, many, mach, pair, cost] = b;
  const h = cost >= 0 ? (sub(4, 3) >= 0 ? sub(4, 3) : cost) : pair >= 0 ? (sub(3, 2) >= 0 ? sub(3, 2) : pair) : mach >= 0 ? (sub(2, 4) >= 0 ? sub(2, 4) : mach) : many >= 0 ? (sub(1, 2) >= 0 ? sub(1, 2) : many) : sub(0, 4) >= 0 ? sub(0, 4) : sub(0, 2) >= 0 ? sub(0, 2) : f;
  return (
    <Sheet id="noise" foot={cost >= 0 ? 'DeepSWE 榜，2026 年 7 月，模型名略；第 13 讲第 67 页' : pair >= 0 ? '论文 2411.00640 第 4 节；对错是示意' : mach >= 0 ? 'Anthropic，Terminal-Bench 2.0；六分是两头的差' : many >= 0 ? '论文 2411.00640 第 5 节：同一批题对着比，约 969 道；上下几分是我们算的' : '按 95% 的把握，我们自己算的'}>
      <Head dark f={h} size={84}>{cost >= 0 ? (sub(4, 3) >= 0 ? '钱，花了三倍' : '光报分数，不够') : pair >= 0 ? (sub(3, 2) >= 0 ? '一道一道，对着比' : '新版旧版怎么比？') : mach >= 0 ? (sub(2, 4) >= 0 ? '就多了六分' : '电脑也会添乱') : many >= 0 ? (sub(1, 2) >= 0 ? '少说要一千道' : '想看准三分？') : sub(0, 4) >= 0 ? '差三分，说明不了什么' : sub(0, 2) >= 0 ? '它真正的水平？' : '差三分，算真的吗？'}</Head>
      {many < 0 && <>
        <Slot dark x={100} y={490} w={860} h={170} r={38} f={f} gone={sub(0, 1)}><Hint dark y={54} size={48}>考了多少题？</Hint></Slot>
        <LineP y={490} h={170} g={sub(0, 1)} rot={-0.3} bg={C.q} size={62} icon={<Stack w={76} n={3} />} right={<Big n={70} u="分" size={104} />}>一百道，对七十</LineP>
        <Slot dark x={100} y={690} w={860} h={340} r={40} f={f - 3} gone={sub(0, 2)}><Hint dark y={132} size={48}>这个七十，有多准？</Hint></Slot>
        {sub(0, 2) >= 0 && <CardP x={100} y={690} w={860} h={340} r={40} bg="#fff" anim={slap(sub(0, 2), 0, 0.3, 1.08)}><B x={34} y={12}><Tx size={50}>真正的水平</Tx></B><B x={420} y={20} w={404} style={{textAlign: 'right'}}><Tx size={42} color={C.sub}>换一批题，就会晃</Tx></B><B x={px(50)} y={184} w={768} h={12} style={{background: '#E2DCEF', borderRadius: 8}} />
          <B x={px(70) - 173 * ease(sub(0, 3), 0, 16)} y={160} w={346 * ease(sub(0, 3), 0, 16)} h={60} style={{background: S.yellow, border: sub(0, 3) >= 0 ? `5px solid ${S.ink}` : undefined, borderRadius: 30, boxSizing: 'border-box'}} />
          <B x={px(70) - 20} y={170} w={40} h={40} style={{background: S.ink, borderRadius: 20}} /><B x={px(70) - 50} y={96} w={100} style={{textAlign: 'center'}}><Mo size={52}>70</Mo></B>
          {([[61, 4], [79, 16]] as const).map(([v, d]) => sub(0, 3) >= d && <B key={v} x={px(v) - 60} y={230} w={120} style={{textAlign: 'center'}}><div style={slap(sub(0, 3), d, 0, 1.2)}><Mo size={76} color={DEEP}>{v}</Mo></div></B>)}</CardP>}
        <Slot dark x={100} y={1060} w={860} h={170} r={38} f={f - 5} gone={sub(0, 4)}><Hint dark y={54} size={48}>那 70 和 73 呢？</Hint></Slot>
        <LineP y={1060} h={170} g={sub(0, 4)} rot={-0.4} bg={C.downBg} size={60} icon={<CrossI s={92} />}>70 和 73，分不出高低</LineP>
      </>}
      {many >= 0 && mach < 0 && <>
        <Band y={490} t="考一百道" a={61} z={79} g={many} c={S.yellow} note="上下各九分" />
        <Slot dark x={100} y={746} w={860} h={230} r={38} f={many - 3} gone={sub(1, 2)}><Hint dark y={84} size={50}>想看准三分，要多少道？</Hint></Slot>
        {sub(1, 2) >= 0 && <Band y={746} t="考一千道" a={67.2} z={72.8} g={sub(1, 2)} c={C.up} note="上下各不到三分" />}
        <Slot dark x={100} y={1002} w={860} h={228} r={38} f={many - 5} gone={sub(1, 2) - 14}><Hint dark y={84} size={50}>题得多出多少？</Hint></Slot>
        {sub(1, 2) >= 14 && <CardP x={100} y={1002} w={860} h={228} r={38} bg={C.q} anim={slap(sub(1, 2), 14, -0.4, 1.12)}><B x={36} y={28}><Paper w={106} c="#fff" /></B><B x={190} y={56}><Tx size={70}>→</Tx></B><B x={290} y={20} style={{display: 'flex', gap: 10}}>{[0, 1, 2].map((i) => <Stack key={i} w={92} n={5} c="#fff" />)}</B><B x={630} y={54}><Big n="×10" size={92} /></B></CardP>}
      </>}
      {mach >= 0 && pair < 0 && <>
        <Slot dark x={100} y={490} w={860} h={130} r={34} f={mach} gone={sub(2, 2)}><Hint dark y={36} size={48}>模型和题都不换</Hint></Slot>
        <LineP y={490} h={130} g={sub(2, 2)} rot={-0.3} bg="#fff" size={54} icon={<Robot w={96} f={f} />}>同一个模型，同一套题</LineP>
        {([['内存限得紧', 0, 1, C.downBg], ['内存不限', 18, 4, C.upBg]] as const).map(([t, d, n, bg], i) => { const g = sub(2, 3) - d; const x = 100 + i * 440; return <React.Fragment key={t}>{<CardP x={x} y={650} w={420} h={390} r={40} bg={g >= 0 ? bg : '#fff'} anim={slap(mach, 4 + i * 6, i ? 0.8 : -0.8, 1.12)}><Mid w={420} y={30} h={210}><Win w={330} h={210} bar="#E9E4F2" title="电脑" ts={30}><div style={{position: 'absolute', left: 38, top: 84}}><MemI w={242} n={g >= 0 ? n : 0} /></div></Win></Mid><Mid w={420} y={270}>{g >= 0 ? <div style={slap(g, 0, 0, 1.15)}><Tx size={62}>{t}</Tx></div> : <Tx size={50} color={S.greyDk}>内存给多少？</Tx>}</Mid></CardP>}</React.Fragment>; })}
        <Slot dark x={100} y={1070} w={860} h={160} r={38} f={mach - 6} gone={sub(2, 4)}><Hint dark y={50} size={48}>分数会变吗？</Hint></Slot>
        <LineP y={1070} h={160} g={sub(2, 4)} rot={-0.4} bg={S.yellow} size={60} right={<Big n="6" u="分" size={108} c={DEEP} />}>只松开限制，就多了</LineP>
      </>}
      {pair >= 0 && cost < 0 && <>
        {([['同一批题', 0], ['同样的电脑', 20]] as const).map(([t, d], i) => { const g = sub(3, 1) - d; return <React.Fragment key={t}><Slot dark x={100 + i * 440} y={490} w={420} h={130} r={34} f={pair - i * 2} gone={g}><Hint dark y={36} size={46}>什么要一样？</Hint></Slot>{g >= 0 && <CardP x={100 + i * 440} y={490} w={420} h={130} r={34} bg={i ? S.sky : C.q} anim={slap(g, 0, i ? 0.8 : -0.8, 1.15)}><Mid w={420} y={0} h={118}><Tx size={56}>{t}</Tx></Mid></CardP>}</React.Fragment>; })}
        <CardP x={100} y={650} w={860} h={580} r={40} bg="#fff" anim={slap(pair, 4, 0, 1.06)}>
          {(['', '旧版', '新版', '比一比'] as const).map((t, i) => <B key={i} x={[30, 210, 410, 610][i]} y={18} w={180} style={{textAlign: 'center'}}><Tx size={42} color={C.sub}>{t}</Tx></B>)}
          {([[1, 1], [0, 1], [1, 1], [0, 1], [1, 0]] as const).map(([o, n], k) => { const g = sub(3, 2) - k * 7; return <React.Fragment key={k}><B x={30} y={100 + k * 94}><Tx size={46}>第 {k + 1} 题</Tx></B><B x={264} y={92 + k * 94}><Dot1 v={o} s={72} g={g} /></B><B x={464} y={92 + k * 94}><Dot1 v={n} s={72} g={g} /></B><B x={610} y={98 + k * 94} w={180} style={{textAlign: 'center'}}>{g >= 4 && <div style={slap(g, 4, 0, 1.2)}><Tx size={46} color={n > o ? '#1C6B43' : n < o ? DEEP : S.greyDk}>{n > o ? '变好' : n < o ? '变差' : '一样'}</Tx></div>}</B></React.Fragment>; })}
        </CardP>
      </>}
      {cost >= 0 && <>
        <CardP x={100} y={490} w={860} h={740} r={42} bg="#fff" anim={slap(cost, 0, 0, 1.06)}>
          {(['', '分高的', '分低的'] as const).map((t, i) => i > 0 && <B key={t} x={[0, 270, 556][i]} y={24} w={262} h={104} style={{background: i === 1 ? S.lilac : S.mint, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={56}>{t}</Tx></B>)}
          {([['分数', 1, ['70', '67'], '分'], ['误差', 2, ['±4', '±6'], '分'], ['每题花费', 3, ['$21.63', '$7.23'], '']] as const).map(([t, c, v, u], k) => { const g = sub(4, c); const y = 162 + k * 188; return <React.Fragment key={t}><B x={32} y={y + 48}><Tx size={52}>{t}</Tx></B>{[0, 1].map((i) => <B key={i} x={[270, 556][i]} y={y} w={262} h={164} style={{border: `5px ${g >= 0 ? 'solid' : 'dashed'} ${g >= 0 ? S.ink : S.greyDk}`, background: g < 0 ? 'transparent' : k === 2 && i === 0 ? C.downBg : k === 1 ? '#FFF7CF' : '#F6F3FC', borderRadius: 30, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{g >= 0 ? <div style={slap(g, i * 6, 0, 1.2)}><Big n={v[i]} u={u} size={k === 2 ? 62 : 84} c={k === 2 && i === 0 ? DEEP : S.ink} /></div> : <Tx size={56} color={S.greyDk}>？</Tx>}</B>)}</React.Fragment>; })}
        </CardP>
      </>}
    </Sheet>
  );
};
void Arr; void count; void Pin; void TickI;
