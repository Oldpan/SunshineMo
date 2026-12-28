// both 到底听谁的、外加三条规矩 · outro 不训练模型怎么用
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, bob, Bubble, C, CardP, ClawdAt, count, CrossI, DEEP, DotAt, ease, Film, FolderI, Head, Hint, LineP, Mo, MuseAt, Name, Num, Pile, PillP, Pin, Proc, QI, Robot, S, Sheet, slap, Slot, StepI, Steps, TagP, TickI, Tx, useBeats, useSub, Win,
} from './kit';

const Vs: React.FC<{y: number; h: number; f: number; g: number; title: string; rows: [string, number, string][]; max: number; unit?: string; gs?: number[]; rot?: number; lw?: number; lx?: number}> = ({y, h, f, g, title, rows, max, unit = '%', gs, rot = -0.3, lw = 250, lx = 330}) => {
  void f;
  return g < 0 ? null : <CardP x={100} y={y} w={860} h={h} r={36} bg="#fff" anim={slap(g, 0, rot, 1.08)}><B x={30} y={14}><Tx size={42} color={C.sub}>{title}</Tx></B>{rows.map(([t, v, c], i) => { const q = gs ? gs[i] : g - 4 - i * 10; const rh = (h - 90) / rows.length; return <B key={t} x={30} y={74 + i * rh} w={800} h={rh} style={{display: 'flex', alignItems: 'center'}}><Tx size={42} style={{width: lw, flex: 'none'}}>{t}</Tx>{q >= 0 ? <><div style={{width: Math.max(12, lx * v / max * ease(q, 0, 14)), height: Math.min(70, rh - 14), background: c, border: `5px solid ${S.ink}`, borderRadius: 13, boxSizing: 'border-box', flex: 'none'}} /><Mo size={50} style={{marginLeft: 16}}>{v.toFixed(1)}{unit === '%' ? unit : ''}</Mo>{unit !== '%' && <Tx size={36} style={{marginLeft: 6}}>{unit}</Tx>}</> : <div style={{width: 180, height: Math.min(48, rh - 16), border: `5px dashed ${S.greyDk}`, borderRadius: 13, boxSizing: 'border-box'}} />}</B>; })}</CardP>;
};

// ------------------------------------------------------------------ both
export const Both: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, rule, dup, src, shell] = b;
  const h = shell >= 0 ? (sub(4, 4) >= 0 ? sub(4, 4) : sub(4, 2) >= 0 ? sub(4, 2) : shell) : src >= 0 ? (sub(3, 4) >= 0 ? sub(3, 4) : src) : dup >= 0 ? (sub(2, 2) >= 0 ? sub(2, 2) : dup) : rule >= 0 ? (sub(1, 2) >= 0 ? sub(1, 2) : sub(1, 1) >= 0 ? sub(1, 1) : rule) : sub(0, 6) >= 0 ? sub(0, 6) : sub(0, 5) >= 0 ? sub(0, 5) : sub(0, 2) >= 0 ? sub(0, 2) : f;
  return (
    <Sheet id="both" foot={shell >= 0 ? (sub(4, 4) >= 0 ? '论文 Orchard 表 9；也有的只是掉分' : '第 11 讲 PDF 第 69–71 页；格式是示意') : src >= 0 ? (sub(3, 4) >= 0 ? '论文 Orchard 表 10：集中在几个项目的，略好一点' : '论文 SWE-smith；第 12 讲 PDF 第 66–67 页') : dup >= 0 ? '论文 CWM；第 12 讲 PDF 第 7 页；图里的份数是示意' : rule >= 0 ? (sub(1, 5) >= 0 ? '考他们自己留的题；换成公开的 SWE-bench Pro，只多 0.2 分' : '论文 CodeMidas；第 12 讲 PDF 第 24 页') : sub(0, 5) >= 0 ? '同一张表，取最好的一次；多的这组练得更久' : '论文 Verification Horizon 表 10；第 12 讲 PDF 第 68 页'}>
      <Head dark f={h} size={84}>{shell >= 0 ? (sub(4, 4) >= 0 ? '换一种，可能不会' : sub(4, 2) >= 0 ? '只在一种里练' : '外壳也多换几种') : src >= 0 ? (sub(3, 4) >= 0 ? '也有相反的结果' : '来源多找几家') : dup >= 0 ? (sub(2, 2) >= 0 ? '太像的，不留' : '还有重复的') : rule >= 0 ? (sub(1, 2) >= 0 ? '但坏的一定先扔' : sub(1, 1) >= 0 ? '手里多，先用足' : '手里少，细细挑') : sub(0, 5) >= 0 ? sub(0, 6) >= 0 ? '剩下的，全用上' : '只扔明显坏的呢？' : sub(0, 2) >= 0 ? '同样九千份来比' : '到底听谁的？'}</Head>
      <Steps cur={4} f={f} />
      {rule < 0 && <>
        <CardP x={100} y={580} w={860} h={120} r={32} bg={S.yellow} anim={sub(0, 1) >= 0 ? slap(sub(0, 1), 0, -0.3, 1.1) : slap(f, 2, 0, 1.06)}><B x={0} y={24} w={848} style={{textAlign: 'center'}}><Tx size={56}>{sub(0, 1) >= 0 ? '看你手里有多少' : '少就够？多更好？'}</Tx></B></CardP>
        <Slot dark x={100} y={722} w={860} h={260} r={36} f={f - 4} gone={sub(0, 2)}><Hint dark y={96} size={50}>手里少的时候</Hint></Slot>
        <Vs y={722} h={260} f={f} g={sub(0, 2)} gs={[sub(0, 4), sub(0, 4) - 14]} title="都只用 9,139 份做题过程" rows={[['随便拿', 21.6, '#D9D4E3'], ['挑过的', 23.5, C.up]]} max={24.75} unit="分" />
        <Slot dark x={100} y={1002} w={860} h={228} r={36} f={f - 6} gone={sub(0, 5)}><Hint dark y={82} size={50}>手里多的时候</Hint></Slot>
        <Vs y={1002} h={228} f={f} g={sub(0, 5)} rot={0.3} gs={[sub(0, 7), sub(0, 7)]} title={sub(0, 6) >= 0 ? '只扔明显坏的，剩 19,050 份' : '只扔掉明显坏的'} rows={[['全用上', 24.75, C.run]]} max={24.75} unit="分" />
      </>}
      {rule >= 0 && dup < 0 && <>
        {([['手里少', '细细挑', S.sky, 0], ['手里多', '先用足', S.lilac, 1]] as const).map(([t, u, c, k], i) => { const g = i ? sub(1, 1) : rule; const x = 100 + i * 440; return <React.Fragment key={t}><Slot dark x={x} y={580} w={420} h={250} r={36} f={rule - 3} gone={g}><Hint dark y={90} size={46}>手里多呢？</Hint></Slot>{g >= 0 && <CardP x={x} y={580} w={420} h={250} r={36} bg={c} anim={slap(g, 0, i ? 1 : -1, 1.12)}><B x={26} y={k ? 34 : 50}><Proc w={k ? 112 : 124} n={k ? 4 : 1} c="#fff" /></B><B x={190} y={58}><Tx size={42} color={C.sub}>{t}</Tx><Tx size={62}>{u}</Tx></B></CardP>}</React.Fragment>; })}
        <Slot dark x={100} y={852} w={860} h={378} r={36} f={rule - 5} gone={sub(1, 2)}><Hint dark y={146} size={50}>什么都不管，全用上？</Hint></Slot>
        <Vs y={852} h={378} f={f} g={sub(1, 2)} rot={0.3} gs={[sub(1, 4), sub(1, 5)]} title={sub(1, 3) >= 0 ? '练完，考同一批新题' : '坏的，先扔'} rows={[['3,000 筛过的', 43.2, C.up], ['8,000 没筛的', 40.2, '#D9D4E3']]} max={43.2} unit="分" lw={300} lx={300} />
      </>}
      {dup >= 0 && src < 0 && <>
        <CardP x={100} y={580} w={860} h={400} r={38} bg="#fff" anim={slap(dup, 0, -0.3, 1.08)}><B x={30} y={20}><FolderI w={110} c={S.lemon} /></B><B x={164} y={40}><Tx size={48}>同一个项目里，跑出来的过程</Tx></B>{[0, 1, 2, 3].map((i) => { const out = sub(2, 2) >= 0 && (i === 1 || i === 2); return <B key={i} x={30 + i * 202} y={150} w={186} h={214} style={{border: `5px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', background: out ? '#EEEAF5' : i === 3 ? S.mint : C.run, opacity: out ? 0.75 : 1, textAlign: 'center'}}><div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 62px)', gap: 10, justifyContent: 'center', marginTop: 20}}>{(i === 3 ? ['see', 'think', 'do', 'ok'] : ['think', 'do', 'see', 'ok']).map((k, j) => <StepI key={j} k={k as never} w={62} bg="#fff" />)}</div>{out && <div style={{position: 'absolute', left: 46, top: 58, ...slap(sub(2, 2), i * 4, 0, 1.4)}}><CrossI s={92} /></div>}</B>; })}</CardP>
        {sub(2, 2) < 0 && <PillP x={431} y={1000} size={44} bg={S.tomato} color="#fff" anim={slap(dup, 12, -1)}>这三份几乎一样</PillP>}
        <Slot dark x={100} y={1050} w={860} h={178} r={36} f={dup - 5} gone={sub(2, 2)}><Hint dark y={56} size={48}>都留着吗？</Hint></Slot>
        <LineP y={1050} h={178} g={sub(2, 2)} rot={-0.4} bg={C.upBg} size={54} icon={<TickI s={86} />}>几乎一样的，只留一份</LineP>
      </>}
      {src >= 0 && shell < 0 && <>
        <Slot dark x={100} y={580} w={860} h={424} r={38} f={src} gone={sub(3, 1)}><Hint dark y={170} size={50}>从几个项目里取？</Hint></Slot>
        {sub(3, 1) >= 0 && <CardP x={100} y={580} w={860} h={424} r={38} bg="#fff" anim={slap(sub(3, 1), 0, -0.3, 1.06)}><B x={32} y={16}><Tx size={44} color={C.sub}>都只用 700 份，修好了几成</Tx></B>{([['几个项目', 4, 10.3, '#D9D4E3', 2], ['100 个项目', 14, 15.1, C.up, 3]] as const).map(([t, n, v, c, k], i) => { const g = sub(3, k); return <B key={t} x={32} y={88 + i * 162} w={790} h={150}><div style={{display: 'flex', alignItems: 'center', gap: 16}}><Tx size={46} style={{width: 236, flex: 'none'}}>{t}</Tx><div style={{display: 'flex', gap: 5}}>{Array.from({length: n}, (_, j) => <div key={j} style={{width: 30, height: 30, borderRadius: 8, background: S.lemon, border: `4px solid ${S.ink}`, boxSizing: 'border-box'}} />)}{n > 4 && <Tx size={36} style={{lineHeight: '30px'}}>…</Tx>}</div></div><div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 8}}>{g >= 0 ? <><div style={{width: 34 * v * ease(g, 0, 14), height: 62, background: c, border: `6px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box'}} /><Mo size={62}>{v}%</Mo></> : <div style={{width: 320, height: 58, border: `5px dashed ${S.greyDk}`, borderRadius: 14, boxSizing: 'border-box'}} />}</div></B>; })}</CardP>}
        <Slot dark x={100} y={1030} w={860} h={198} r={36} f={src - 5} gone={sub(3, 4)}><Hint dark y={66} size={50}>次次都这样吗？</Hint></Slot>
        {sub(3, 4) >= 0 && <CardP x={100} y={1030} w={860} h={198} r={36} bg={S.yellow} anim={slap(sub(3, 4), 0, 0.4, 1.1)}><B x={36} y={50}><Num n="！" s={84} /></B><B x={156} y={sub(3, 5) >= 0 ? 24 : 58}><Tx size={52}>另一篇论文，结果相反</Tx>{sub(3, 5) >= 0 && <div style={slap(sub(3, 5), 0, 0, 1.1)}><Tx size={52} color={DEEP}>拿自己的题试一试</Tx></div>}</B></CardP>}
      </>}
      {shell >= 0 && <>
        {([['外壳 A', S.sky, ['<查>', '  退货规则', '</查>'], 100], ['外壳 B', S.peach, ['{', '  查: 退货规则', '}'], 540]] as const).map(([t, c, code, x], i) => { const g = i ? sub(4, 1) : shell; return <React.Fragment key={t}><Slot dark x={x} y={590} w={420} h={350} r={36} f={shell - 3} gone={g}><Hint dark y={140} size={46}>别的外壳</Hint></Slot>{g >= 0 && <Pin x={x + 210} y={765} r={26} anim={slap(g, 0, i ? 0.8 : -0.8, 1.1)}><Win w={420} h={350} bar={c} title={t} ts={40}><div style={{padding: '18px 32px'}}><Tx size={37} color={C.sub} style={{marginBottom: 8}}>要查资料，得这么写</Tx>{code.map((l, k) => <Mo key={k} size={44} style={{display: 'block', lineHeight: 1.36, whiteSpace: 'pre'}}>{l}</Mo>)}</div></Win></Pin>}</React.Fragment>; })}
        <Pin x={sub(4, 4) >= 0 ? 750 : 310} y={1090} anim={slap(sub(4, 4) >= 0 ? sub(4, 4) : shell, sub(4, 4) >= 0 ? 0 : 6, sub(4, 4) >= 0 ? 4 : -3)}><Robot w={220} f={f} mood={sub(4, 4) >= 0 ? 'dizzy' : sub(4, 2) >= 0 ? 'ok' : 'busy'} /></Pin>
        {sub(4, 2) >= 0 && sub(4, 4) < 0 && <><Slot dark x={450} y={980} w={510} h={210} r={36} f={sub(4, 2)} gone={sub(4, 3)}><Hint dark y={72} size={46}>它背下了什么？</Hint></Slot>{sub(4, 3) >= 0 && <CardP x={450} y={980} w={510} h={210} r={36} bg="#fff" anim={slap(sub(4, 3), 0, 1, 1.12)}><B x={30} y={18}><Tx size={40} color={C.sub}>它背下来的</Tx></B><B x={30} y={82}><Mo size={52}>{'<查>……</查>'}</Mo></B></CardP>}</>}
        {sub(4, 4) >= 0 && <CardP x={100} y={980} w={500} h={210} r={36} bg={C.downBg} anim={slap(sub(4, 4), 6, -1, 1.12)}><B x={30} y={18}><Tx size={40} color={C.sub}>到了外壳 B，还写</Tx></B><B x={30} y={82} style={{display: 'flex', alignItems: 'center', gap: 20}}><Mo size={46}>{'<查>……</查>'}</Mo><CrossI s={70} /></B></CardP>}
        {sub(4, 2) < 0 && <LineP x={450} y={1000} w={510} h={170} g={sub(4, 1)} rot={0.6} bg={C.upBg} size={52}>几种混着练</LineP>}
        {sub(4, 1) < 0 && <Slot dark x={450} y={1000} w={510} h={170} r={36} f={shell - 5} gone={-1}><Hint dark y={52} size={46}>套着什么练？</Hint></Slot>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ outro
export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, gate, next] = b;
  const h = next >= 0 ? (sub(2, 2) >= 0 ? sub(2, 2) : next) : gate >= 0 ? (sub(1, 4) >= 0 ? sub(1, 4) : gate) : sub(0, 2) >= 0 ? sub(0, 2) : sub(0, 1) >= 0 ? sub(0, 1) : f;
  const Q = [['判分准不准', C.q, 1, 0], ['难度合不合适', S.sky, 1, 18], ['有没有走捷径', S.lilac, 2, 0]] as const;
  return (
    <Sheet id="cream" foot={next >= 0 ? '分数是示意' : gate >= 0 ? '按第 12 讲 PDF 第 69 页的清单；用在自己手里是我们的建议' : '这一段是把前面的办法用到自己手里；例子是编的'}>
      <Head f={h} size={84}>{next >= 0 ? (sub(2, 2) >= 0 ? '下一集见' : '题有了，然后呢？') : gate >= 0 ? (sub(1, 4) >= 0 ? '再考一遍' : '再过一遍三关') : sub(0, 2) >= 0 ? '记下来，写清楚' : sub(0, 1) >= 0 ? '干砸的活，就是题' : '不训练，怎么用？'}</Head>
      {gate < 0 && <>
        <Pin x={250} y={630} anim={slap(f, 2, -3)}><Robot w={250} f={f} mood={sub(0, 1) >= 0 ? 'dizzy' : 'busy'} /></Pin>
        <Slot x={420} y={500} w={540} h={250} r={36} f={f - 3} gone={sub(0, 1)}><Hint y={92} size={48}>题从哪儿来？</Hint></Slot>
        {sub(0, 1) >= 0 && <CardP x={420} y={500} w={540} h={250} r={36} bg={C.downBg} anim={slap(sub(0, 1), 0, 1, 1.12)}><B x={30} y={20}><Tx size={42} color={C.sub}>它平时干砸的</Tx></B><B x={30} y={88}><Tx size={52}>退款退错了人</Tx></B><B x={30} y={164} style={{display: 'flex', alignItems: 'center', gap: 16}}><CrossI s={50} /><Tx size={42} color={DEEP}>别白砸，记下来</Tx></B></CardP>}
        <Slot x={100} y={800} w={860} h={428} r={40} f={f - 5} gone={sub(0, 2)}><Hint y={170} size={50}>怎么变成一道题？</Hint></Slot>
        {sub(0, 2) >= 0 && <CardP x={100} y={800} w={860} h={428} r={40} bg={C.q} anim={slap(sub(0, 2), 0, -0.4, 1.1)}><B x={36} y={28}><QI w={130} c="#fff" /></B><B x={200} y={34}><Tx size={42} color={C.sub}>题目</Tx><Tx size={56}>给订单 1042 退款</Tx></B><B x={36} y={206} w={776} h={184} style={{border: `6px ${sub(0, 3) >= 0 ? 'solid' : 'dashed'} ${sub(0, 3) >= 0 ? S.ink : S.greyDk}`, borderRadius: 30, background: sub(0, 3) >= 0 ? '#fff' : 'transparent', boxSizing: 'border-box', padding: '16px 26px'}}>{sub(0, 3) >= 0 ? <div style={slap(sub(0, 3), 0, 0, 1.08)}><Tx size={42} color={C.sub}>怎样才算干好</Tx><Tx size={50}>钱退到原来那张卡，一分不差</Tx></div> : <Tx size={48} color={S.greyDk} style={{marginTop: 42}}>怎样才算干好？</Tx>}</B></CardP>}
      </>}
      {gate >= 0 && next < 0 && <>
        {Q.map(([t, c, k, d], i) => { const g = sub(1, k) - d; return <React.Fragment key={t}><Slot x={100} y={490 + i * 158} w={860} h={138} r={34} f={gate - i * 3} gone={g}><Hint y={34} size={50}>第 {['一', '二', '三'][i]} 关</Hint></Slot><LineP y={490 + i * 158} h={138} g={g} rot={i % 2 ? 0.4 : -0.4} bg={c} size={62} icon={<Num n={i + 1} s={80} />} right={<TickI s={68} />}>{t}</LineP></React.Fragment>; })}
        <Slot x={100} y={974} w={560} h={254} r={38} f={gate - 6} gone={sub(1, 3)}><Hint y={92} size={48}>什么时候用？</Hint></Slot>
        {sub(1, 3) >= 0 && <CardP x={100} y={974} w={560} h={254} r={38} bg="#fff" anim={slap(sub(1, 3), 0, -0.6, 1.12)}><B x={32} y={26}><Tx size={52}>改了提示词？</Tx></B><B x={32} y={94}><Tx size={52}>换了模型？</Tx></B>{sub(1, 4) >= 0 && <B x={32} y={162}><div style={slap(sub(1, 4), 0, 0, 1.15)}><Tx size={58} color={DEEP}>都再考一遍</Tx></div></B>}</CardP>}
        <Pin x={815} y={1090} anim={slap(gate, 8, 3)}><Robot w={230} f={f} mood={sub(1, 4) >= 0 ? 'busy' : 'ok'} /></Pin>
      </>}
      {next >= 0 && <>
        <Pin x={300} y={690} anim={slap(next, 0, -2)}><Pile w={230} n={5} /></Pin>
        <Slot x={500} y={500} w={460} h={380} r={40} f={next - 3} gone={sub(2, 1)}><Hint y={150} size={50}>考完了，然后？</Hint></Slot>
        {sub(2, 1) >= 0 && <CardP x={500} y={500} w={460} h={380} r={40} bg="#fff" anim={slap(sub(2, 1), 0, 1, 1.1)}><B x={34} y={24}><Tx size={42} color={C.sub}>改之前 → 改之后</Tx></B><B x={34} y={94}><Mo size={76}>71 → 74</Mo></B><B x={34} y={204}><Tx size={46}>真变好了？</Tx></B><B x={34} y={278}><Tx size={46}>还是碰巧？</Tx></B></CardP>}
        <ClawdAt x={230} y={1100} s={210} anim={slap(next, 6, -3)} pose={{eyes: 'open'}} hop={sub(2, 2) >= 0} /><DotAt who="todd" x={450} y={1110} w={150} f={f} anim={slap(next, 9, 2)} /><MuseAt x={830} y={1100} w={220} anim={slap(next, 12, 3)} />
        {sub(2, 2) >= 0 && <TagP x={630} y={930} size={66} bg={S.yellow} anim={slap(sub(2, 2), 0, -2)}>下一集：评测</TagP>}
      </>}
    </Sheet>
  );
};
void Arr; void bob; void Bubble; void Film; void Name; void count;
