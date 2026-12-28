// post 后训练 · serve 先读再写 · think 先想再答
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, bob, BugI, Bubble, C, CardP, Chip, ClawdAt, clamp01, DEEP, DotAt, ease, fade, Fridge, Head, Jacket, lerp, Magnifier, Mo, MuseAt, Num, Pill, PillP, Pin, S, Sheet, Show, slap, Slot, Solved, TagP, TickI, CrossI, Tok, Tx, useBeats, useSub, Win, Look, Robot,
} from './kit';

// ------------------------------------------------------------------ post
export const Post: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const agent = b[4];
  const R = [
    {t: '照着指令做', d: '看大量的指令和回答', c: S.sky, g: b[1], g2: sub(1, 1)},
    {t: '学人的偏好', d: '人给几个回答排名次', c: S.pink, g: b[2], g2: sub(2, 1)},
    {t: '能检查的，看结果', d: '测试通过，加分', c: S.mint, g: b[3], g2: sub(3, 1)},
  ];
  return (
    <Sheet id="medal" foot={agent >= 0 ? 'SWE-smith：128 个真实代码库，5 万道题；代码是示意' : '对话是示意；角色只负责演示'}>
      <Head f={agent >= 0 ? agent : b[1] >= 0 ? b[1] : f} size={82}>{agent >= 0 ? '专门给 Agent 出题' : b[1] >= 0 ? '后训练：教它办事' : '只会接着往下写'}</Head>
      {b[1] < 0 && <>
        <MuseAt x={208} y={600} w={190} anim={slap(f, 4, -4)} />
        <Pin x={600} y={580} anim={slap(f, 10, 1)}><Bubble size={52} tail="l">帮我写封请假信</Bubble></Pin>
        <Slot x={100} y={744} w={860} h={492} r={36} f={f - 6} gone={16} />
        <CardP x={100} y={744} w={860} h={492} r={36} bg="#fff" anim={slap(f, 24, 0.5, 1.15)}>
          <B x={36} y={28}><Tx size={36} w={800}>还没教过的模型，可能这样接：</Tx></B>
          {['帮我写封感谢信', '帮我写篇作文', '帮我写份……'].map((t, i) => <B key={t} x={330} y={112 + i * 92}><Show g={f - 34 - i * 12}><Pill bg={S.grey} size={42}>{t}</Pill></Show></B>)}
        </CardP>
        <ClawdAt x={262} y={1040} s={230} anim={slap(f, 28, -3)} pose={{eyes: 'right'}} />
        <TagP x={620} y={1166} size={46} bg={S.tomato} color="#fff" anim={slap(sub(0, 1), 0, -2)}>不太会听话办事</TagP>
      </>}
      {b[1] >= 0 && agent < 0 && R.map((r, i) => (
        <React.Fragment key={r.t}>
          <Slot x={100} y={478 + i * 256} w={860} h={236} r={34} f={b[1] - i * 3} gone={r.g} />
          <CardP x={100} y={478 + i * 256} w={860} h={236} r={34} bg="#fff" anim={slap(r.g, 0, i % 2 ? 0.6 : -0.6, 1.2)}>
            <B x={0} y={0} w={92} h={236} style={{background: r.c, borderRight: `6px solid ${S.ink}`}} /><B x={18} y={84}><Num n={i + 1} s={56} /></B>
            <B x={120} y={24}><Tx size={56}>{r.t}</Tx></B><B x={120} y={98}><Tx size={34} w={800}>{r.d}</Tx></B>
            {i === 0 && <B x={120} y={156}><Show g={r.g2}><div style={{display: 'flex', gap: 12, alignItems: 'center'}}><Pill size={30} bg={S.grey}>写封请假信</Pill><Tx size={34}>→</Tx><Pill size={30} bg={S.sky}>“老师您好，我……”</Pill></div></Show></B>}
            {i === 1 && <B x={120} y={156}><Show g={sub(2, 2)}><Pill size={32} bg={S.tomato} color="#fff">毛病：可能学会讨好人</Pill></Show></B>}
            {i === 2 && <B x={120} y={156}><Show g={sub(3, 1)}><Pill size={32} bg={S.mint}>适合数学、代码</Pill></Show></B>}
          </CardP>
          {i === 1 && [['A', S.lemon, 2], ['B', S.sky, 1], ['C', S.grey, 3]].map(([t, c, n], j) => <Pin key={t as string} x={670 + j * 104} y={478 + 256 + 78} r={16} anim={slap(r.g, 10 + j * 5, j % 2 ? 4 : -4)}><div style={{width: 86, height: 96, background: c as string, border: `5px solid ${S.ink}`, borderRadius: 16, boxSizing: 'border-box', textAlign: 'center'}}><Tx size={32} style={{display: 'block'}}>{t}</Tx><Tx size={30} color={DEEP}>第{n}</Tx></div></Pin>)}
          {i === 2 && <Pin x={816} y={478 + 512 + 112} r={18} anim={slap(r.g2, 0, 3)}><div style={{background: '#221B33', border: `6px solid ${S.ink}`, borderRadius: 18, padding: '14px 20px'}}><Mo size={32} color="#7DF0B0">test_a ✓</Mo><br /><Mo size={32} color="#7DF0B0">test_b ✓</Mo></div></Pin>}
          {i === 0 && <ClawdAt x={858} y={478 + 86} s={120} anim={slap(r.g, 8, 4)} />}
        </React.Fragment>
      ))}
      {agent >= 0 && <>
        <Pin x={530} y={740} r={26} anim={slap(agent, 0, -0.5, 1.15)}><Win w={860} h={520} title="真实的代码库" ts={34} bg="#221B33">
          {['def total(items):', '    s = 0', '    for x in items:', sub(4, 1) >= 20 && sub(4, 2) < 8 ? '        s = x' : '        s += x', '    return s'].map((t, i) => <div key={i} style={{position: 'absolute', left: 36, top: 84 + i * 80, background: i === 3 && sub(4, 1) >= 20 ? (sub(4, 2) < 8 ? 'rgba(255,90,77,0.5)' : 'rgba(125,240,176,0.35)') : undefined, borderRadius: 10, padding: '4px 12px', whiteSpace: 'pre'}}><Mo size={46} color="#fff" style={{whiteSpace: 'pre'}}>{t}</Mo></div>)}
        </Win></Pin>
        <Pin x={640} y={820 + bob(f, 4, 20)} anim={fade(slap(sub(4, 1), 18, 10), 1 - ease(sub(4, 2), 4, 12))}><BugI w={110} /></Pin>
        <Pin x={250} y={1124} anim={slap(agent, 8, -4)}><Robot w={190} f={f} mood="ok" /></Pin>
        <TagP x={640} y={1084} size={46} bg={S.lemon} anim={slap(sub(4, 1), 0, 1.5)}>故意弄出一个 bug</TagP>
        <TagP x={640} y={1184} size={46} bg={S.mint} anim={slap(sub(4, 2), 0, -1.5)}>修好了，测试通过</TagP>
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ serve
const TURN = ['第 1 句', '第 2 句', '第 3 句', '第 4 句'];
export const Serve: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const ask = b[1];
  const rd = b[2] >= 0 ? sub(2, 1) : -1;
  const two = b[2];
  const wr = b[3];
  const kv = b[4];
  const long = b[5];
  const w = wr >= 0 ? Math.min(6, Math.floor(wr / 14)) : 0;
  // every new token looks back over everything before it: sweep both rows
  const scan = wr >= 0 && kv < 0 && sub(3, 1) >= 0 ? Math.floor(sub(3, 1) / 5) % 12 : -1;
  const grow = long >= 0 ? ease(long, 4, 80) : 0;
  const PROMPT = ['前面', '的', '对话', '加上', '新', '问题'];
  const OUT = ['第', '三', '行', '少了', '一个', '冒号'];
  const carry = ask >= 0 ? ease(sub(1, 1), 0, 20) : 0;
  return (
    <Sheet id="pages" foot={long >= 0 ? '长度是示意；收费指调用接口' : two >= 0 ? '开了思考，还要先等它写完思考；切词是示意' : '角色只负责演示'}>
      <Head f={long >= 0 ? long : kv >= 0 ? kv : wr >= 0 ? wr : two >= 0 ? two : ask >= 0 ? ask : f} size={82}>{long >= 0 ? '聊得越长，翻得越多' : kv >= 0 ? '算过的，存起来' : wr >= 0 ? '写：一个一个出' : two >= 0 ? '先读，后写' : ask >= 0 ? '每次都整段带上' : '它自己不记事'}</Head>
      {two < 0 && <>
        {ask < 0 && <>
          <MuseAt x={208} y={610} w={190} anim={slap(f, 4, -4)} />
          <Pin x={600} y={584} anim={slap(f, 8, 1)}><Bubble size={52} tail="l">刚才那段再改改</Bubble></Pin>
          <CardP x={100} y={744} w={860} h={492} r={36} bg="#fff" anim={slap(f, 8, 0.5, 1.15)} />
          <ClawdAt x={310} y={990} s={280} anim={slap(f, 12, -4)} pose={{eyes: f % 50 < 25 ? 'left' : 'right'}} />
          <Pin x={680} y={900} anim={slap(sub(0, 1), 10, 2)}><Bubble size={56} tail="l">刚才？哪段？</Bubble></Pin>
          <TagP x={690} y={1090} size={52} bg={S.lemon} anim={slap(sub(0, 2), 0, -2)}>不记得上一句</TagP>
        </>}
        {ask >= 0 && <>
          <CardP x={100} y={478} w={860} h={560} r={36} bg="#fff" anim={slap(ask, 0, -0.5, 1.15)}><B x={34} y={24}><Tx size={42}>这一次交给它的内容</Tx></B></CardP>
          {TURN.map((t, i) => {
            const nw = i === 3;
            const g = nw ? ask - 6 : sub(1, 1) - i * 7;
            return <Pin key={t} x={530} y={614 + i * 104} r={22} anim={slap(g, 0, i % 2 ? 0.8 : -0.8, 1.3)}><div style={{width: 770, height: 88, background: nw ? S.yellow : C.read, border: `6px solid ${S.ink}`, borderRadius: 22, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 26px', gap: 22}}><Tx size={42}>{nw ? '新问题' : t}</Tx><div style={{flex: 1, height: 18, borderRadius: 9, background: nw ? S.ink : 'rgba(43,33,64,0.35)'}} />{!nw && <Tx size={34} w={800}>又带一遍</Tx>}</div></Pin>;
          })}
          <Slot x={100} y={1064} w={860} h={172} r={34} f={ask} gone={sub(1, 2)} />
          <CardP x={100} y={1064} w={860} h={172} r={34} bg={S.peach} anim={slap(sub(1, 2), 0, 0.5, 1.2)}><B x={230} y={46}><Tx size={54}>一起再交给它</Tx></B></CardP>
          <ClawdAt x={220} y={1150} s={150} anim={slap(sub(1, 2), 6, -4)} />
          <MuseAt x={862} y={1118 - 14 * carry} w={140} anim={slap(ask, 8, 4)} />
        </>}
      </>}
      {two >= 0 && long < 0 && <>
        <Slot x={100} y={478} w={860} h={244} r={34} f={two} gone={rd} />
        <CardP x={100} y={478} w={860} h={244} r={34} bg={C.read} anim={slap(rd, 0, -0.6, 1.15)}>
          <B x={30} y={18}><Tx size={64}>读</Tx></B><B x={118} y={36}><Tx size={40} w={800}>一次处理完</Tx></B>
        </CardP>
        {PROMPT.map((t, i) => <Pin key={t} x={178 + i * 141} y={648} r={16} anim={slap(rd, 6, 0, 1.25)}><Tok size={38} w={130} bg={scan === i ? S.yellow : '#fff'}>{t}</Tok></Pin>)}
        <Slot x={100} y={744} w={860} h={244} r={34} f={two} gone={wr}><B x={30} y={18}><Tx size={64} color={S.greyDk}>写</Tx></B></Slot>
        <CardP x={100} y={744} w={860} h={244} r={34} bg={C.write} anim={slap(wr, 0, 0.6, 1.15)}>
          <B x={30} y={18}><Tx size={64}>写</Tx></B><B x={118} y={36}><Tx size={40} w={800}>一个一个出</Tx></B>
        </CardP>
        {OUT.map((t, i) => (w > i || kv >= 0) && <Pin key={t} x={178 + i * 141} y={914} r={16} anim={slap(wr - i * 14 - 14, 0, 0, 1.6)}><Tok size={38} w={130} bg={scan === i + 6 ? S.yellow : '#FFF3C4'}>{t}</Tok></Pin>)}
        {scan >= 0 && <Pin x={178 + (scan % 6) * 141 + 34} y={(scan < 6 ? 648 : 914) + 56} anim={{opacity: 1}}><Magnifier s={84} /></Pin>}
        <Slot x={100} y={1010} w={860} h={226} r={34} f={two} gone={kv >= 0 ? kv : sub(2, 2)} />
        {kv < 0 && <CardP x={100} y={1010} w={860} h={226} r={34} bg="#fff" anim={slap(sub(2, 2), 0, 0.4, 1.15)}>
          <div style={{position: 'absolute', left: 40, top: 56, width: 380 * ease(sub(2, 2), 4, 50), height: 34, background: C.read, border: `5px solid ${S.ink}`, borderRadius: 17, boxSizing: 'border-box'}} />
          <B x={40} y={116}><Show g={sub(2, 3)}><Tx size={40}>等第一个字</Tx></Show></B>
          {OUT.map((t, i) => <div key={t} style={{position: 'absolute', left: 456 + i * 62, top: 56, width: 34, height: 34, borderRadius: 34, background: C.write, border: `5px solid ${S.ink}`, boxSizing: 'border-box', opacity: w > i ? 1 : 0.16}} />)}
          <B x={456} y={116}><Show g={wr}><Tx size={40}>后面一个个蹦</Tx></Show></B>
        </CardP>}
        {kv >= 0 && <>
          <CardP x={100} y={1010} w={860} h={226} r={34} bg="#fff" anim={slap(kv, 0, 0.4, 1.15)}>
            <B x={262} y={32}><Tx size={50}>K 和 V 存下来</Tx></B>
            <B x={262} y={112}><Show g={sub(4, 1)}><Tx size={40} w={800}>直接拿，不用重算</Tx></Show></B>
          </CardP>
          <Pin x={226} y={1106} anim={slap(kv, 6, -4)}><Fridge w={172} t="" fill={0.1 + 0.4 * ease(kv, 10, 70)} /></Pin>
          <DotAt who="todd" x={866} y={1130} w={132} f={f} anim={slap(kv, 12, 5)} />
        </>}
      </>}
      {long >= 0 && <>
        <CardP x={100} y={478} w={560} h={500} r={34} bg="#fff" anim={slap(long, 0, -0.6, 1.15)}>
          {[1, 2, 3, 4].map((n, i) => { const k = ease(long, 4 + i * 16, 18 + i * 16); return <B key={n} x={28} y={24 + i * 114} style={{opacity: k}}><Tx size={36} style={{display: 'block'}}>第 {n} 轮</Tx><div style={{display: 'flex', marginTop: 6}}><div style={{width: 60 + i * 110, height: 48, background: C.read, border: `5px solid ${S.ink}`, borderRadius: '12px 0 0 12px', boxSizing: 'border-box'}} /><div style={{width: 62, height: 48, marginLeft: -5, background: C.write, border: `5px solid ${S.ink}`, borderRadius: '0 12px 12px 0', boxSizing: 'border-box'}} /></div></B>; })}
        </CardP>
        {[['前面带上的', C.read, 0], ['这轮新写的', C.write, 1]].map(([t, c, k]) => <div key={t as string} style={{position: 'absolute', left: 400, top: 502 + (k as number) * 48, display: 'flex', alignItems: 'center', gap: 8, opacity: ease(long, 6, 14)}}><div style={{width: 26, height: 26, background: c as string, border: `4px solid ${S.ink}`, borderRadius: 7, boxSizing: 'border-box'}} /><Tx size={32}>{t}</Tx></div>)}
        <Pin x={818} y={730} anim={slap(long, 6, 2)}><Fridge w={270} fill={0.3 + 0.7 * grow} /></Pin>
        <Slot x={100} y={1006} w={420} h={230} r={34} f={long} gone={sub(5, 2)}><B x={0} y={81} w={410} style={{textAlign: 'center'}}><Tx size={44} color={S.greyDk}>速度？</Tx></B></Slot>
        <CardP x={100} y={1006} w={420} h={230} r={34} bg={S.lemon} anim={slap(sub(5, 2), 0, -0.8, 1.2)}><B x={32} y={24}><Tx size={36} w={800}>翻得越来越多</Tx></B><B x={32} y={92}><Tx size={78} color={DEEP}>更慢</Tx></B></CardP>
        <Slot x={540} y={1006} w={420} h={230} r={34} f={long} gone={sub(5, 3)}><B x={0} y={81} w={410} style={{textAlign: 'center'}}><Tx size={44} color={S.greyDk}>花费？</Tx></B></Slot>
        <CardP x={540} y={1006} w={420} h={230} r={34} bg={S.lemon} anim={slap(sub(5, 3), 0, 0.8, 1.2)}><B x={32} y={24}><Tx size={36} w={800}>按 token 收费</Tx></B><B x={32} y={92}><Show g={sub(5, 4)}><Tx size={78} color={DEEP}>更贵</Tx></Show></B></CardP>
        <Solved n={2} x={872} y={994} g={sub(5, 4) - 14} />
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ think
const Price: React.FC<{n: string; bg?: string; s?: number; cross?: boolean}> = ({n, bg = S.yellow, s = 72}) => <div style={{background: bg, border: `6px solid ${S.ink}`, borderRadius: 20, padding: '4px 24px'}}><Mo size={s}>{n}</Mo><Tx size={s * 0.5}> 块</Tx></div>;
export const Think: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const knob = b[3];
  const many = b[4];
  const dial = knob >= 0 ? sub(3, 2) : -1;
  const lv = knob >= 0 && sub(3, 2) >= 0 ? Math.min(2, Math.floor(sub(3, 2) / 14)) : 0;
  return (
    <Sheet id="bulb" foot={many >= 0 ? '投票只适合答案能互相比对的题' : knob >= 0 ? dial >= 0 ? '档位的名字和数量各家不同；格子数是示意' : '例子改自讲义第 140 页，原题是 80 美元' : '例子改自讲义第 140 页，原题是 80 美元'}>
      <Head f={many >= 0 ? many : dial >= 0 ? dial : knob >= 0 ? knob : b[1] >= 0 ? b[1] : f} size={82} dark>{many >= 0 ? '办法二：多答几遍' : dial >= 0 ? '想得越久，花得越多' : knob >= 0 ? '步骤，就是依据' : b[1] >= 0 ? '办法一：先想再答' : '多花算力，能答更好'}</Head>
      {knob < 0 && <>
        {b[1] < 0 && <>
          <ClawdAt x={540} y={690} s={330} anim={slap(f, 4, -3)} pose={{eyes: f % 80 < 40 ? 'left' : 'right'}} />
          <Pin x={832} y={524 + bob(f, 6, 40)} anim={slap(f, 12, 5)}><Bubble size={54} tail="bl">让我想想……</Bubble></Pin>
          {['直接答', '先想再答'].map((t, i) => <React.Fragment key={t}><Slot x={100 + i * 440} y={944} w={420} h={292} r={34} f={f - 6} gone={i ? sub(0, 2) : f - 10} dark />
            <CardP x={100 + i * 440} y={944} w={420} h={292} r={34} bg={i ? S.mint : S.grey} anim={slap(i ? sub(0, 2) : f, i ? 0 : 10, i ? 1 : -1, 1.2)}><B x={34} y={28}><Tx size={52}>{t}</Tx></B>
              <div style={{position: 'absolute', left: 34, top: 130, display: 'flex', gap: 10}}>{Array.from({length: i ? 6 : 1}, (_, j) => <div key={j} style={{width: 44, height: 44, borderRadius: 12, background: i && j < 5 ? S.sky : S.yellow, border: `5px solid ${S.ink}`, boxSizing: 'border-box'}} />)}</div>
              <B x={34} y={204}><Tx size={32} w={800}>{i ? '多写几步，再给答案' : '张口就来'}</Tx></B></CardP></React.Fragment>)}
        </>}
        {b[1] >= 0 && <>
          <CardP x={100} y={478} w={860} h={332} r={36} bg="#fff" anim={slap(b[1], 0, -0.5, 1.15)} />
          <Pin x={250} y={646} anim={slap(b[1], 4, -4)}><Jacket w={230} /></Pin>
          <Pin x={572} y={552} r={20} anim={slap(b[1], 12, -2)}><Price n="80" /></Pin>
          <PillP x={730} y={650} size={40} bg={S.peach} anim={slap(sub(1, 1), 0, 2)}>先涨价 25%</PillP>
          <PillP x={730} y={736} size={40} bg={S.sky} anim={slap(sub(1, 1), 34, -2)}>再降价 25%</PillP>
          <Slot x={100} y={838} w={860} h={150} r={32} f={b[1]} gone={b[2]} dark><B x={0} y={41} w={850} style={{textAlign: 'center'}}><Tx size={44} color={S.greyDk}>一眼看，多少？</Tx></B></Slot>
          <CardP x={100} y={838} w={860} h={150} r={32} bg={S.grey} anim={slap(b[2], 0, 0.5, 1.2)}><B x={34} y={40}><Tx size={46}>一眼看过去：</Tx><Show g={sub(2, 1)}><Mo size={64}>80</Mo></Show></B></CardP>
          <Pin x={866} y={912} anim={slap(sub(2, 2), 0, 5)}><CrossI s={84} p={ease(sub(2, 2), 2, 14)} /></Pin>
          <Slot x={100} y={1010} w={860} h={226} r={32} f={b[1] - 4} gone={sub(2, 2)} dark><B x={0} y={79} w={850} style={{textAlign: 'center'}}><Tx size={44} color={S.greyDk}>一步一步算，多少？</Tx></B></Slot>
          <CardP x={100} y={1010} w={860} h={226} r={32} bg={S.mint} anim={slap(sub(2, 2), 0, -0.5, 1.2)}>
            <B x={34} y={22}><Tx size={36}>一步一步算</Tx></B>
            <B x={34} y={88}><div style={{display: 'flex', alignItems: 'center', gap: 14}}><Mo size={62}>80</Mo><Tx size={40}>→</Tx><Show g={sub(2, 2) - 34}><Mo size={62}>100</Mo></Show><Show g={sub(2, 3)}><Tx size={40}>→ 减 25 →</Tx></Show><Show g={sub(2, 3) - 44}><Mo size={96} color={DEEP}>75</Mo></Show></div></B>
          </CardP>
          <Pin x={882} y={1086} anim={slap(sub(2, 3), 50, 4)}><TickI s={84} p={ease(sub(2, 3), 52, 66)} c="#0E8F56" /></Pin>
        </>}
      </>}
      {knob >= 0 && dial < 0 && <>
        <CardP x={100} y={478} w={860} h={330} r={36} bg="#fff" anim={slap(knob, 0, -0.5, 1.15)}>
          <B x={34} y={24}><Pill bg={S.grey} size={38}>直接接答案</Pill></B>
          <B x={34} y={130}><div style={{display: 'flex', alignItems: 'center', gap: 16}}><Tok size={42} w={250}>外套现在</Tok><Tx size={44}>→</Tx><Tok size={42} ghost w={150}>？</Tok></div></B>
          <B x={34} y={248}><Tx size={36} w={800}>前面只有题目，没有步骤，只能猜</Tx></B>
        </CardP>
        <Slot x={100} y={836} w={860} h={400} r={36} f={knob - 2} gone={sub(3, 1)} dark />
        <CardP x={100} y={836} w={860} h={400} r={36} bg="#fff" anim={slap(sub(3, 1), 0, 0.5, 1.15)}>
          <B x={34} y={24}><Pill bg={S.mint} size={38}>先把步骤写出来</Pill></B>
          <B x={34} y={210}><div style={{display: 'flex', alignItems: 'center', gap: 16}}><Tok size={42} w={250} bg={S.sky}>涨到 100</Tok><Tok size={42} w={250} bg={S.sky}>减掉 25</Tok><Tx size={44}>→</Tx><Tok size={52} w={150} bg={S.yellow}>75</Tok></div></B>
          <B x={34} y={318}><Tx size={36} w={800}>后面能回头看前面的步骤</Tx></B>
        </CardP>
        {[530, 262].map((x, i) => <Look key={x} x1={800} x2={x} y={1032} h={[64, 100][i]} p={ease(sub(3, 1), 22 + i * 8, 40 + i * 8)} w={9} color={S.tomato} />)}
        <ClawdAt x={852} y={640} s={170} anim={slap(knob, 6, 4)} pose={{eyes: sub(3, 1) >= 0 ? 'left' : 'closed'}} />
      </>}
      {dial >= 0 && many < 0 && <>
        <CardP x={100} y={478} w={860} h={758} r={36} bg={S.lemon} anim={slap(dial, 0, 0.5, 1.12)}>
          <B x={36} y={28}><Tx size={46}>想多久，和花掉的 token</Tx></B>
          {[2, 5, 11].map((n, i) => <B key={n} x={36} y={130 + i * 140}><Tx size={54} style={{display: 'block', width: 160}}>{['想一下', '想一会', '想很久'][i]}</Tx><div style={{position: 'absolute', left: 184, top: 0, display: 'flex', gap: 6}}>{Array.from({length: n}, (_, j) => <div key={j} style={{width: 46, height: 66, borderRadius: 12, background: [S.mint, S.yellow, S.tomato][i], border: `5px solid ${S.ink}`, boxSizing: 'border-box', opacity: ease(dial, 8 + i * 10 + j * 2, 12 + i * 10 + j * 2)}} />)}</div></B>)}
          <B x={36} y={632}><Show g={sub(3, 3)}><Tx size={38} w={800}>不少模型能选想多久</Tx></Show></B>
        </CardP>
        <ClawdAt x={800} y={1116} s={200} anim={slap(dial, 6, 4)} pose={{eyes: f % 50 < 25 ? 'left' : 'open'}} />
      </>}
      {many >= 0 && <>
        <Slot x={100} y={478} w={860} h={368} r={36} f={many} gone={sub(4, 1)} dark />
        <CardP x={100} y={478} w={860} h={368} r={36} bg="#fff" anim={slap(sub(4, 1), 0, -0.5, 1.15)}><B x={34} y={24}><Pill bg={S.mint} size={38}>能检查：跑测试</Pill></B><B x={34} y={286}><Show g={sub(4, 1) - 34}><Tx size={36}>挑出通过的那份</Tx></Show></B></CardP>
        {sub(4, 1) >= 0 && ['A', 'B', 'C', 'D'].map((t, i) => <Pin key={t} x={214 + i * 208} y={660} r={18} anim={slap(sub(4, 1), 6 + i * 5, i % 2 ? 3 : -3)}><div style={{width: 176, height: 124, background: i === 2 && sub(4, 1) > 34 ? S.mint : S.grey, border: `6px solid ${S.ink}`, borderRadius: 18, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}><Tx size={46}>{t}</Tx>{i === 2 ? <TickI s={52} c="#0E8F56" p={ease(sub(4, 1), 30, 42)} /> : <CrossI s={48} p={ease(sub(4, 1), 22 + i * 4, 34 + i * 4)} />}</div></Pin>)}
        <Slot x={100} y={868} w={860} h={368} r={36} f={many - 3} gone={sub(4, 2)} dark />
        <CardP x={100} y={868} w={860} h={368} r={36} bg="#fff" anim={slap(sub(4, 2), 0, 0.5, 1.15)}><B x={34} y={24}><Pill bg={S.sky} size={38}>答案能互相比：投票</Pill></B><B x={34} y={286}><Show g={sub(4, 3)}><Tx size={36}>选出现次数最多的答案</Tx></Show></B></CardP>
        {sub(4, 2) >= 0 && ['75', '80', '75', '75'].map((t, i) => <Pin key={i} x={214 + i * 208} y={1050} r={18} anim={slap(sub(4, 2), 6 + i * 4, i % 2 ? 3 : -3)}><div style={{width: 176, height: 124, background: t === '75' && sub(4, 3) > 8 ? S.yellow : S.grey, border: `6px solid ${S.ink}`, borderRadius: 18, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mo size={64}>{t}</Mo></div></Pin>)}
        {sub(4, 1) < 0 && <ClawdAt x={530} y={690} s={250} anim={slap(many, 4, -3)} wave={7} />}
      </>}
    </Sheet>
  );
};
void lerp; void clamp01;
