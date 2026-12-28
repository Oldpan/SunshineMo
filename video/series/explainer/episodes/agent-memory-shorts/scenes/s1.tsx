// hook 老地方是哪儿 · store 最小的记忆
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Bot, Bubble, C, CardP, ClawdAt, CrossI, DEEP, DotAt, ease, Head, Hint, HotelI, L, Lens, MemBox, Mo, MuseAt, PillP, Pin, S, Sheet, slap, Slip, SlipP, Slot, Strip, TagP, TickI, Tx, useBeats, useSub, Win,
} from './kit';

const PLACE = '博尔德那家酒店';
/** Pencil for "write one down". */
const Pencil: React.FC<{w?: number}> = ({w = 110}) => <svg width={w} height={w} viewBox="0 0 110 110" style={{display: 'block', overflow: 'visible'}}><path d="M18 92L26 64L76 14L96 34L46 84Z" fill={S.sky} {...L} /><path d="M18 92L26 64L46 84Z" fill="#fff" {...L} strokeWidth={5} /><path d="M66 24L86 44" {...L} strokeWidth={5} /></svg>;

// ------------------------------------------------------------------ hook
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, again, gone, two] = b;
  const shut = sub(2, 2);
  const zero = sub(2, 4);
  const h = two >= 0 ? two : gone >= 0 ? (zero >= 0 ? zero : shut >= 0 ? shut : gone) : again >= 0 ? (sub(1, 2) >= 0 ? sub(1, 2) : again) : f;
  return (
    <Sheet id="note" foot={two >= 0 ? undefined : gone >= 0 ? '例子是我们配的；博尔德是美国城市' : again >= 0 ? '改自斯坦福 CS329Z 作业 1 的记忆测试' : '博尔德是美国城市；除了讲 Claude 的地方，角色只负责演示'}>
      <Head f={h} size={84}>{two >= 0 ? '这一集讲两件事' : gone >= 0 ? (zero >= 0 ? '下一次，从零开始' : shut >= 0 ? '可对话一关……' : '一次对话里，不丢') : again >= 0 ? (sub(1, 2) >= 0 ? '它不记得了' : '这个月，又要办') : '上次说好的一句话'}</Head>
      {again < 0 && <>
        <MuseAt x={220} y={630} w={250} anim={slap(f, 2, -3)} />
        <Slot x={360} y={530} w={600} h={190} r={36} f={f} gone={sub(0, 1)}><Hint y={64} size={46}>交代一句……</Hint></Slot>
        {sub(0, 1) >= 0 && <Pin x={660} y={620} anim={slap(sub(0, 1), 0, 1)}><Bubble size={58} tail="l">以后我说“老地方”</Bubble></Pin>}
        <Slot x={100} y={800} w={860} h={180} r={22} f={f - 4} gone={sub(0, 2)}><Hint y={60} size={46}>就是……</Hint></Slot>
        {sub(0, 2) >= 0 && <SlipP x={530} y={890} w={860} h={180} size={68} k="老地方" v={PLACE} anim={slap(sub(0, 2), 0, -1.5, 1.2)} />}
        <Pin x={270} y={1120} anim={slap(f, 10, -3)}><HotelI w={170} /></Pin>
        <ClawdAt x={780} y={1130} s={220} anim={slap(f, 7, 3)} pose={{eyes: sub(0, 2) >= 0 ? 'wink' : 'left'}} />
        {sub(0, 2) >= 14 && <Pin x={520} y={1130} anim={slap(sub(0, 2), 14, -2)}><Bubble size={52} tail="r">好的</Bubble></Pin>}
      </>}
      {again >= 0 && gone < 0 && <>
        <Pin x={530} y={840} r={26} anim={slap(again, 0, -0.4, 1.12)}><Win w={860} h={700} title="新对话" ts={36} bar={S.sky} bg="#FBF7EC">
          <div style={{position: 'absolute', right: 30, top: 100}}>{sub(1, 1) >= 0 ? <div style={slap(sub(1, 1), 0, 0, 1.12)}><div style={{background: S.mint, border: `6px solid ${S.ink}`, borderRadius: 34, padding: '24px 36px'}}><Tx size={60}>还是老地方，帮我订</Tx></div></div> : <div style={{width: 560, height: 116, border: `5px dashed ${S.greyDk}`, borderRadius: 34, boxSizing: 'border-box'}} />}</div>
          <div style={{position: 'absolute', left: 30, top: 300}}>{sub(1, 2) >= 0 ? <div style={slap(sub(1, 2), 4, 0, 1.15)}><div style={{background: S.peach, border: `6px solid ${S.ink}`, borderRadius: 34, padding: '26px 40px'}}><Tx size={76}>老地方是哪儿？</Tx></div></div> : <div style={{width: 430, height: 124, border: `5px dashed ${S.greyDk}`, borderRadius: 34, boxSizing: 'border-box'}} />}</div>
        </Win></Pin>
        <ClawdAt x={250} y={1110} s={230} anim={slap(again, 6, -3)} pose={{eyes: sub(1, 2) >= 0 ? (f % 30 < 15 ? 'left' : 'right') : 'open'}} />
        <MuseAt x={820} y={1090} w={220} anim={slap(again, 8, 3)} />
        {sub(1, 2) >= 10 && <Pin x={910} y={940} anim={slap(sub(1, 2), 10, 8)}><Tx size={110} color={S.tomato}>?</Tx></Pin>}
      </>}
      {gone >= 0 && two < 0 && <>
        <div style={{opacity: shut >= 0 ? 1 - 0.62 * ease(shut, 4, 16) : 1}}><Pin x={305} y={820} r={26} anim={slap(gone, 0, -1, 1.12)}><Win w={410} h={560} title="上次的对话" ts={36} bar={S.grey} bg="#FBF7EC">
          {[[300, S.mint], [240, S.peach], [270, S.peach]].map(([w, c], i) => <div key={i} style={{margin: `${i ? 18 : 30}px 24px 0 ${i ? 24 : 70}px`, width: w as number, height: 54, background: c as string, border: `5px solid ${S.ink}`, borderRadius: 18, boxSizing: 'border-box'}} />)}
          <div style={{margin: '24px 16px 0'}}><Slip k="老地方" v="博尔德" w={362} h={104} size={37} /></div>
        </Win></Pin></div>
        {shut >= 0 && <><Pin x={305} y={820} anim={slap(shut, 2, 0)}><CrossI s={220} p={ease(shut, 2, 14)} /></Pin>{sub(2, 3) >= 0 && <TagP x={305} y={1160} size={54} bg={S.tomato} color="#fff" anim={slap(sub(2, 3), 0, -2)}>没了</TagP>}</>}
        <Slot x={550} y={540} w={410} h={560} r={26} f={gone} gone={zero}><Hint y={240}>下一次对话</Hint></Slot>
        {zero >= 0 && <><Pin x={755} y={820} r={26} anim={slap(zero, 0, 1, 1.12)}><Win w={410} h={560} title="新对话" ts={36} bar={S.sky} bg="#fff"><div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center'}}><Tx size={64} color={S.greyDk}>空的</Tx></div></Win></Pin><Arr x1={506} y1={820} x2={556} y2={820} p={ease(zero, 0, 10)} w={12} /><ClawdAt x={755} y={1160} s={180} anim={slap(zero, 6, 3)} pose={{eyes: 'closed'}} /></>}
      </>}
      {two >= 0 && <>
        {([['换一次对话', '还记得', C.mem, sub(3, 1)], ['活太大了', '分给几个 Agent', C.team, sub(3, 2)]] as const).map(([t, d, c, g], i) => <React.Fragment key={t}><Slot x={100} y={500 + i * 370} w={860} h={330} r={36} f={two - i * 3} gone={g} />{g >= 0 && <CardP x={100} y={500 + i * 370} w={860} h={330} r={36} bg={c} anim={slap(g, 0, i ? 0.8 : -0.8, 1.12)}><B x={44} y={40}><Tx size={50} color="#4A4260">{t}</Tx></B><B x={44} y={130}><Tx size={78}>{d}</Tx></B><B x={44} y={246}>{i === 0 ? <Tx size={40} color="#4A4260">记忆</Tx> : <Tx size={36} color="#4A4260">Agent：会自己动手的 AI</Tx>}</B><B x={i ? 610 : 560} y={i ? 190 : 70}>{i === 0 ? <MemBox w={230} /> : <div style={{display: 'flex', gap: 6}}>{[0, 1].map((k) => <Bot key={k} w={96} f={f} seed={k} c={k ? '#B9C6DB' : S.yellow} />)}</div>}</B></CardP>}</React.Fragment>)}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ store
const LINE = (w: number, c = S.grey) => <div style={{width: w, height: 16, borderRadius: 8, background: c}} />;
export const Store: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, use, trap, some, two] = b;
  const put = sub(1, 0);
  const next = sub(1, 1);
  const got = sub(1, 2);
  const cc = sub(4, 3);
  const h = two >= 0 ? (cc >= 0 ? cc : two) : some >= 0 ? some : trap >= 0 ? (sub(2, 3) >= 0 ? sub(2, 3) : trap) : use >= 0 ? (next >= 0 ? next : use) : f;
  return (
    <Sheet id="shelf" foot={two >= 0 ? (cc >= 0 ? '说明文件：CLAUDE.md；目录：MEMORY.md；官方文档，2026-12' : '作业 1 的 5.8 节：开场放多少，自己定') : some >= 0 ? '作业 1 的 5.8 节：太少不知道查，太多占地方' : trap >= 0 ? undefined : '两个工具：remember 和 recall；作业 1 的 5.8 节'}>
      <Head f={h} size={84}>{two >= 0 ? (cc >= 0 ? 'Claude Code 两样都用' : '开场放多少？') : some >= 0 ? '开场先给它看几条' : trap >= 0 ? (sub(2, 3) >= 0 ? '有，但想不到去查' : '这里有个坑') : use >= 0 ? (next >= 0 ? '下次对话，接着用' : '这次对话，记下来') : '最小的记忆'}</Head>
      <Strip cur={0} f={f} t={two >= 0 || some >= 0 || trap >= 0 ? '开场给它看什么' : '存哪儿'} />
      {use < 0 && <>
        <Pin x={530} y={760} anim={slap(sub(0, 1), 0, -2, 1.2)}><MemBox w={430} t="文件夹" /></Pin>
        {([['记一条', '往里放', S.mint, sub(0, 2)], ['查一条', '往外找', S.sky, sub(0, 3)]] as const).map(([t, d, c, g], i) => <React.Fragment key={t}><Slot x={100 + i * 440} y={970} w={420} h={250} r={34} f={f - 4} gone={g} />{g >= 0 && <CardP x={100 + i * 440} y={970} w={420} h={250} r={34} bg={c} anim={slap(g, 0, i ? 1 : -1, 1.15)}><B x={34} y={34}><Tx size={66}>{t}</Tx></B><B x={34} y={150}><Tx size={42} color="#4A4260">{d}</Tx></B><B x={268} y={104}>{i ? <Lens w={118} /> : <Pencil w={118} />}</B></CardP>}</React.Fragment>)}
      </>}
      {use >= 0 && trap < 0 && <>
        <Pin x={530} y={1128} anim={slap(use, 0, 0, 1.08)}><MemBox w={320} t="文件夹" /></Pin>
        <CardP x={100} y={570} w={410} h={290} r={30} bg="#fff" anim={slap(use, 2, -0.8, 1.12)}><B x={26} y={20}><Tx size={44}>这次对话</Tx></B><B x={26} y={104}>{LINE(220, S.mint)}</B><B x={26} y={140}>{LINE(290, S.peach)}</B><B x={26} y={176}>{LINE(180, S.mint)}</B></CardP>
        <ClawdAt x={410} y={800} s={150} anim={slap(use, 6, 3)} pose={{eyes: next < 0 ? 'left' : 'closed'}} />
        <Slot x={550} y={570} w={410} h={290} r={30} f={use} gone={next}><Hint y={110}>下次对话</Hint></Slot>
        {next >= 0 && <><CardP x={550} y={570} w={410} h={290} r={30} bg="#fff" anim={slap(next, 0, 0.8, 1.12)}><B x={26} y={20}><Tx size={44}>下次对话</Tx></B><B x={26} y={104}><Tx size={42} color={got >= 0 ? S.green : S.greyDk}>{got >= 0 ? '就是博尔德那家' : '老地方？'}</Tx></B></CardP><ClawdAt x={870} y={800} s={150} anim={slap(next, 6, -3)} pose={{eyes: got >= 0 ? 'wink' : 'open'}} hop={got >= 0} /></>}
        <Arr x1={330} y1={874} x2={420} y2={952} bend={0.1} p={ease(put, 6, 20)} w={13} color={S.green} />
        <Arr x1={650} y1={948} x2={740} y2={870} bend={0.1} p={ease(got, 0, 14)} w={13} color={S.blue} />
        {put >= 14 && <SlipP x={530} y={1004} w={470} h={96} size={42} k="老地方" v="博尔德" anim={slap(put, 14, -2, 1.3)} />}
      </>}
      {trap >= 0 && some < 0 && <>
        <ClawdAt x={280} y={760} s={290} anim={slap(trap, 0, -3)} pose={{eyes: sub(2, 2) >= 0 ? (f % 40 < 20 ? 'left' : 'open') : 'open'}} />
        <Slot x={470} y={600} w={490} h={200} r={36} f={trap} gone={sub(2, 1)} />
        {sub(2, 1) >= 0 && <Pin x={715} y={690} anim={slap(sub(2, 1), 0, 1)}><Bubble size={56} tail="l">{sub(2, 2) >= 0 ? '我记过东西吗？' : '你好，新对话'}</Bubble></Pin>}
        <Pin x={700} y={1060} anim={slap(trap, 6, 2)}><MemBox w={330} t="文件夹" /></Pin>
        <SlipP x={700} y={922} w={470} h={96} size={42} k="老地方" v="博尔德" anim={slap(trap, 8, 2)} />
        {sub(2, 3) >= 0 && <><Arr x1={300} y1={910} x2={490} y2={1060} bend={-0.2} p={ease(sub(2, 3), 0, 12)} w={12} color={S.greyDk} /><Pin x={360} y={1040} anim={slap(sub(2, 3), 8, 0)}><CrossI s={90} p={ease(sub(2, 3), 8, 20)} /></Pin><TagP x={250} y={1170} size={50} bg={S.tomato} color="#fff" anim={slap(sub(2, 3), 12, -3)}>没去翻</TagP></>}
      </>}
      {some >= 0 && two < 0 && <>
        <Pin x={530} y={730} r={26} anim={slap(some, 0, -0.3, 1.1)}><Win w={860} h={330} title="新对话，一开场" ts={38} bar={S.sky} bg="#fff"><div style={{position: 'absolute', left: 36, top: 92}}><Slip k="老地方" v="博尔德那家酒店" w={776} h={110} size={52} /></div><div style={{position: 'absolute', left: 36, top: 228}}>{LINE(430, S.lemon)}</div><div style={{position: 'absolute', left: 36, top: 262}}>{LINE(330, S.lemon)}</div></Win></Pin>
        {([['放多了', '占地方', 14, sub(3, 1)], ['放少了', '还是想不到去查', 2, sub(3, 2)]] as const).map(([t, d, n, g], i) => <React.Fragment key={t}><Slot x={100 + i * 440} y={930} w={420} h={300} r={34} f={some - 4} gone={g} />{g >= 0 && <CardP x={100 + i * 440} y={930} w={420} h={300} r={34} bg="#fff" anim={slap(g, 0, i ? 0.8 : -0.8, 1.15)}><B x={30} y={22}><Tx size={56}>{t}</Tx></B><B x={30} y={98}><Tx size={44} color={DEEP}>{d}</Tx></B>{Array.from({length: n}, (_, k) => <B key={k} x={30 + (k % 7) * 50} y={176 + Math.floor(k / 7) * 50} w={42} h={40} style={{background: S.lemon, border: `4px solid ${S.ink}`, borderRadius: 8, boxSizing: 'border-box'}} />)}</CardP>}</React.Fragment>)}
      </>}
      {two >= 0 && cc < 0 && <>
        {([['记得不多', '整份读一遍', two], ['记得多了', '只读个目录', sub(4, 1)]] as const).map(([t, d, g], i) => <React.Fragment key={t}><Slot x={100 + i * 440} y={580} w={420} h={630} r={36} f={two} gone={g} />{g >= 0 && <CardP x={100 + i * 440} y={580} w={420} h={630} r={36} bg="#fff" anim={slap(g, 0, i ? 0.7 : -0.7, 1.12)}><B x={30} y={26}><Tx size={46} color="#4A4260">{t}</Tx></B><B x={30} y={92}><Tx size={64}>{d}</Tx></B>
          {i === 0 ? [0, 1, 2, 3].map((k) => <B key={k} x={30} y={206 + k * 92}><Slip v={LINE([210, 160, 230, 130][k], 'rgba(43,33,64,0.3)')} w={348} h={76} size={30} /></B>) : <>{[0, 1, 2, 3].map((k) => <B key={k} x={30} y={206 + k * 52} w={348} h={40} style={{background: S.lemon, border: `4px solid ${S.ink}`, borderRadius: 10, boxSizing: 'border-box', display: 'flex', alignItems: 'center', paddingLeft: 16, gap: 12}}><Mo size={24}>{k + 1}</Mo>{LINE([180, 130, 200, 110][k], 'rgba(43,33,64,0.3)')}</B>)}{sub(4, 2) >= 0 ? <><B x={30} y={440}><span style={{display: 'block', ...slap(sub(4, 2), 0, 0, 1.2)}}><Slip v="第 3 条的细节" w={348} h={90} size={40} bg={S.sky} /></span></B><B x={30} y={548}><Tx size={38} color="#4A4260">用到再查</Tx></B></> : <B x={30} y={440} w={348} h={90} style={{border: `5px dashed ${S.greyDk}`, borderRadius: 16, boxSizing: 'border-box'}} />}</>}</CardP>}</React.Fragment>)}
      </>}
      {cc >= 0 && <>
        <ClawdAt x={530} y={680} s={210} anim={slap(cc, 0, 0)} pose={{eyes: f % 60 < 30 ? 'left' : 'right'}} />
        {([['你写的说明文件', '整份读', S.mint, sub(4, 4), 4], ['它自己记的', '先读目录', C.mem, sub(4, 5), 1]] as const).map(([t, d, c, g, n], i) => <React.Fragment key={t}><Slot x={100} y={826 + i * 206} w={860} h={184} r={34} f={cc} gone={g} />{g >= 0 && <CardP x={100} y={826 + i * 206} w={860} h={184} r={34} bg={c} anim={slap(g, 0, i ? 0.5 : -0.5, 1.12)}><B x={36} y={24}><Tx size={46} color="#4A4260">{t}</Tx></B><B x={36} y={88}><Tx size={64}>{d}</Tx></B>{[0, 1, 2, 3].map((k) => <B key={k} x={500 + k * 84} y={44}><svg width={70} height={88} viewBox="0 0 70 88"><rect x={4} y={4} width={62} height={80} rx={10} fill={k < n ? '#fff' : 'rgba(255,255,255,0.25)'} stroke={k < n ? S.ink : S.greyDk} strokeWidth={5} strokeDasharray={k < n ? undefined : '9 8'} />{k < n && [24, 40, 56].map((y) => <path key={y} d={`M18 ${y}H${y === 56 ? 40 : 52}`} stroke={S.greyDk} strokeWidth={6} strokeLinecap="round" />)}</svg></B>)}</CardP>}</React.Fragment>)}
      </>}
    </Sheet>
  );
};
void DotAt; void PillP; void TickI;
