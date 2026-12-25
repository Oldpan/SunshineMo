// test 考一遍 · split 分出去、用到再给 · outro
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, bob, Bubble, C, CardP, ClawdAt, Confetti, DateI, DEEP, DocI, DotAt, ease, Eleven, Head, Hint, Mo, MuseAt, Pill, Pin, RES, Robot, Routes, S, Sheet, slap, Slot, TagP, Tx, useBeats, useSub, WANT, WantP, Win,
} from './kit';

// ------------------------------------------------------------------ test
export const Test: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const you = b[1];
  const ask = sub(0, 2);
  return (
    <Sheet id="exam" foot={you >= 0 ? '这几条是举例' : '考法出自作业 1 的 5.7 节'}>
      <Head dark f={you >= 0 ? you : ask >= 0 ? ask : f} size={84}>{you >= 0 ? '拿自己的要求考' : ask >= 0 ? '最后再问它一遍' : '漏没漏？考一遍'}</Head>
      {you < 0 && <>
        <Pin x={530} y={540} r={14} shadow={false} anim={slap(f, 4, 0, 1.05)}><Eleven n={sub(0, 1) < 0 ? 0 : Math.min(11, Math.floor(sub(0, 1) / 3))} s={64} gap={13} /></Pin>
        <MuseAt x={200} y={730} w={190} anim={slap(ask, 0, -3)} />
        <Slot x={320} y={630} w={640} h={160} r={34} f={f} gone={ask} dark><Hint y={56} dark size={44}>办完以后……</Hint></Slot>
        {ask >= 0 && <Pin x={640} y={710} anim={slap(ask, 4, 1)}><Bubble size={56} tail="l">预算多少，去哪儿？</Bubble></Pin>}
        {([['答对预算', <Mo key="a" size={56}>$18,450</Mo>, sub(0, 3)], ['答对地点', <Tx key="b" size={56}>博尔德</Tx>, sub(0, 3) - 10], ['中间每一圈', <Tx key="c" size={56}>都没超上限</Tx>, sub(0, 4)]] as const).map(([t, v, g], i) => <React.Fragment key={t}><Slot x={100} y={850 + i * 130} w={860} h={112} r={28} f={f - 4 - i * 2} gone={g} dark />{g >= 0 && <Pin x={530} y={906 + i * 130} r={28} anim={slap(g, 0, 0.3, 1.12)}><div style={{width: 860, height: 112, boxSizing: 'border-box', background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 28, display: 'flex', alignItems: 'center', overflow: 'hidden'}}><div style={{width: 320, height: '100%', background: i < 2 ? WANT : C.carry, borderRight: `6px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={48}>{t}</Tx></div><div style={{marginLeft: 40}}>{v}</div></div></Pin>}</React.Fragment>)}
        {sub(0, 4) >= 16 && <TagP x={800} y={832} size={44} bg={S.yellow} anim={slap(sub(0, 4), 16, 3)}>三样都要</TagP>}
      </>}
      {you >= 0 && <>
        <CardP x={100} y={490} w={860} h={510} r={38} bg="#fff" anim={slap(you, 0, -0.4, 1.12)}><B x={36} y={24}><Tx size={48}>我交代过的</Tx></B>
          {['预算最多多少？', '去哪个城市？', '谁不吃辣？'].map((t, i) => { const g = sub(1, 1) - i * 9; const q = sub(1, 2) - 16 - i * 10; return <B key={t} x={34} y={108 + i * 124} w={780} h={106} style={{background: g >= 0 ? WANT : undefined, border: `5px ${g >= 0 ? 'solid' : 'dashed'} ${g >= 0 ? S.ink : S.greyDk}`, borderRadius: 24, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 30px'}}>{g >= 0 && <><Tx size={50}>{t}</Tx><div style={{flex: 1}} />{q >= 0 && <span style={slap(q, 0, 4, 1.3)}><Pill size={38} bg={S.yellow}>问</Pill></span>}</>}</B>; })}</CardP>
        <DotAt who="alfred" x={220} y={1130} w={190} f={f} anim={slap(you, 6, -4)} />
        {sub(1, 2) >= 0 && <Pin x={600} y={1120} anim={slap(sub(1, 2), 4, 1)}><Bubble size={56} tail="l">一条一条来</Bubble></Pin>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ split
const SK: [string, string][] = [['订酒店', '比价、下单、退改'], ['写通知', '邀请信和提醒'], ['报销', '发票怎么贴']];
export const Split: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const sk = b[1];
  const pi = b[2];
  const send = sub(0, 2);
  const read = sub(0, 3);
  const back = sub(0, 4);
  const open = sub(1, 2);
  return (
    <Sheet id="split" foot={pi >= 0 ? '第 6 讲 PDF 第 71、78、81 页' : sk >= 0 ? '例子是我们配的；第 6 讲 PDF 第 70 页' : 'Anthropic：往往带回一两千 token；第 6 讲 PDF 第 69 页'}>
      <Head f={pi >= 0 ? pi : sk >= 0 ? sk : f} size={84}>{pi >= 0 ? '能叠着用，不用全上' : sk >= 0 ? '用到哪份，开哪份' : '大块的活，分出去'}</Head>
      <Routes cur={1} f={f} t={pi >= 0 ? '挑着用' : sk >= 0 ? '说明书' : '子 Agent'} />
      {sk < 0 && <>
        <CardP x={100} y={590} w={340} h={620} r={34} bg="#fff" anim={slap(f, 4, -0.6, 1.12)}><B x={24} y={18}><Tx size={40}>主对话</Tx></B><B x={24} y={88} w={280} h={62} style={{background: WANT, border: `4px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={34}>两条要求</Tx></B>
          {sub(0, 1) >= 0 && <B x={24} y={164} w={280} h={62} style={{background: S.peach, border: `4px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={34}>去挑个场地</Tx></B>}
          <B x={24} y={240} w={280} h={94} style={back >= 0 ? {...slap(back, 8, 0, 1.25), background: S.lemon, border: `4px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'} : {border: `4px dashed ${S.greyDk}`, borderRadius: 12, boxSizing: 'border-box'}}>{back >= 8 && <Tx size={34}>结论：湖边那家</Tx>}</B></CardP>
        <ClawdAt x={270} y={1080} s={190} anim={slap(f, 8, -3)} pose={{eyes: 'right'}} />
        <Slot x={540} y={590} w={420} h={620} r={34} f={f} gone={send}><Hint y={280}>另一份对话</Hint></Slot>
        {send >= 0 && <CardP x={540} y={590} w={420} h={620} r={34} bg={RES} anim={slap(send, 0, 0.6, 1.12)}><B x={24} y={18}><Tx size={40}>子 Agent 的对话</Tx></B>
          {Array.from({length: 12}, (_, i) => read >= i * 3 && <B key={i} x={26 + (i % 4) * 90} y={92 + Math.floor(i / 4) * 116}><DocI w={78} n={5} c={i === 6 && back >= 0 ? S.yellow : '#fff'} /></B>)}
          {read >= 20 && <B x={24} y={436}><span style={slap(read, 20, 0, 1.2)}><Tx size={50} color={DEEP}>几万 token</Tx></span></B>}</CardP>}
        {send >= 0 && <ClawdAt x={866} y={1152} s={120} anim={slap(send, 6, 4)} pose={{eyes: f % 30 < 15 ? 'left' : 'open'}} />}
        <Arr x1={446} y1={786} x2={530} y2={786} p={ease(send, 0, 10)} w={12} /><Arr x1={534} y1={880} x2={450} y2={880} p={ease(back, 0, 10)} w={12} color={S.tomato} />
      </>}
      {sk >= 0 && pi < 0 && <>
        {SK.map(([t, d], i) => { const hit = i === 0 && open >= 0; const g = sub(1, 1) - i * 6; return <React.Fragment key={t}><Slot x={100} y={586 + i * 130} w={860} h={112} r={28} f={sk} gone={g} />{g >= 0 && <Pin x={530} y={642 + i * 130} r={28} anim={slap(g, 0, 0.3, 1.1)}><div style={{width: 860, height: 112, boxSizing: 'border-box', background: hit ? S.yellow : '#fff', border: `6px solid ${S.ink}`, borderRadius: 28, display: 'flex', alignItems: 'center', padding: '0 28px', gap: 28}}><DocI w={62} n={4} /><Tx size={50}>{t}</Tx><Tx size={38} color="#5B5470">{d}</Tx></div></Pin>}</React.Fragment>; })}
        <Slot x={100} y={990} w={860} h={236} r={34} f={sk - 4} gone={open}><Hint y={90}>正文先不放进对话</Hint></Slot>
        {open >= 0 && <CardP x={100} y={990} w={860} h={236} r={34} bg="#fff" anim={slap(open, 4, -0.3, 1.12)}><B x={34} y={20}><Tx size={46}>打开《订酒店》</Tx></B>{[620, 560, 420].map((w, i) => <B key={i} x={34} y={96 + i * 38} w={w * ease(open, 8 + i * 6, 20 + i * 6)} h={18} style={{background: RES, borderRadius: 9}} />)}</CardP>}
        {sub(1, 3) >= 0 && <TagP x={800} y={1160} size={60} bg={C.carry} anim={slap(sub(1, 3), 0, -4)}>Skills</TagP>}
      </>}
      {pi >= 0 && <>
        <Pin x={250} y={740} anim={slap(pi, 0, -3)}><Robot w={240} f={f} /></Pin>
        {sub(2, 1) >= 0 && <TagP x={250} y={930} size={62} bg={S.ink} color="#fff" anim={slap(sub(2, 1), 0, -2)}>Pi</TagP>}
        {([['记录', S.sky, sub(2, 2)], ['摘要', S.lemon, sub(2, 2) - 8], ['Skills', C.carry, sub(2, 2) - 16]] as const).map(([t, c, g], i) => g >= 0 ? <CardP key={t} x={460} y={590 + i * 138} w={500} h={118} bg={c} anim={slap(g, 0, i % 2 ? 0.6 : -0.6, 1.15)}><B x={36} y={24}><Tx size={54}>{t}</Tx></B><B x={350} y={32}><Pill size={36}>有</Pill></B></CardP> : <Slot key={t} x={460} y={590 + i * 138} w={500} h={118} r={30} f={pi} gone={-1} />)}
        <Slot x={460} y={1004} w={500} h={118} r={30} f={pi} gone={-1}>{sub(2, 1) >= 0 && <><B x={36} y={24}><Tx size={50} color="#5B5470">子 Agent</Tx></B><B x={300} y={30}><Pill size={34} bg="#EFEBF7">默认没有</Pill></B></>}</Slot>
        {sub(2, 2) >= 20 && <TagP x={530} y={1186} size={48} bg="#fff" anim={slap(sub(2, 2), 20, -1)}>照样干活</TagP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ outro
export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, how, name, next, bye] = b;
  const seen = sub(0, 2);
  const HOW: [string, string, string, number][] = [['流程固定', '写死', C.turn, how], ['能合成一步', '合起来', C.turn, sub(1, 1)], ['旧结果', '先省略', C.carry, sub(1, 2)], ['还不够', '再写摘要', C.carry, sub(1, 3)], ['大块的活', '分出去', C.carry, sub(1, 4)]];
  const FOUR: [string, string, string][] = [['写出去', '记录、文件', S.sky], ['挑进来', 'Skills', S.lemon], ['压短', '省略、摘要', S.mint], ['隔开', '子 Agent、代码', S.peach]];
  return (
    <Sheet id="cream" foot={name >= 0 && next < 0 ? '四分法来自 LangChain；第 6 讲 PDF 第 73 页' : next >= 0 || how >= 0 ? undefined : '卡通角色只负责演示'}>
      {bye < 0 && <Head f={next >= 0 ? next : name >= 0 ? name : how >= 0 ? how : f} size={86}>{next >= 0 ? (sub(3, 2) >= 0 ? '下一集：记忆和分工' : '下个月，还记得吗？') : name >= 0 ? '上下文工程' : how >= 0 ? '怎么做到的' : seen >= 0 ? '还在它眼前' : '再问它一遍'}</Head>}
      {how < 0 && <>
        <MuseAt x={210} y={620} w={220} anim={slap(f, 2, -3)} />
        <Slot x={340} y={520} w={620} h={160} r={34} f={f} gone={sub(0, 1)} />
        {sub(0, 1) >= 0 && <Pin x={650} y={600} anim={slap(sub(0, 1), 0, 1)}><Bubble size={56} tail="l">预算多少，去哪儿？</Bubble></Pin>}
        <Pin x={380} y={990} r={26} anim={slap(f, 6, -0.4, 1.1)}><Win w={560} h={440} title="这一圈给它看的" ts={38} bar={C.carry} bg="#fff">{[RES, S.peach, S.mint].map((c, i) => <div key={i} style={{position: 'absolute', left: 30, right: 30, top: 316 + i * 34, height: 24, background: c, border: `4px solid ${S.ink}`, borderRadius: 9, boxSizing: 'border-box'}} />)}</Win></Pin>
        <WantP x={380} y={970} w={480} size={56} on={seen >= 0} anim={slap(seen >= 0 ? seen : f, 0, -1.5, 1.15)} />
        <ClawdAt x={826} y={1010} s={230} anim={slap(f, 8, 3)} pose={{eyes: seen >= 0 ? 'left' : 'open'}} hop={seen >= 0} />
      </>}
      {how >= 0 && name < 0 && HOW.map(([t, d, c, g], i) => <React.Fragment key={t}><Slot x={100} y={484 + i * 150} w={860} h={130} r={30} f={how - i * 2} gone={g} />{g >= 0 && <CardP x={100} y={484 + i * 150} w={860} h={130} bg={c} anim={slap(g, 0, i % 2 ? 0.5 : -0.5, 1.15)}><B x={34} y={30}><Tx size={54}>{t}</Tx></B><B x={400} y={34}><svg width={70} height={48} viewBox="0 0 70 48" fill="none" stroke={S.ink} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"><path d="M6 24H62M46 8L62 24L46 40" /></svg></B><B x={520} y={26}><Tx size={60} color={DEEP}>{d}</Tx></B></CardP>}</React.Fragment>)}
      {name >= 0 && next < 0 && <>
        {FOUR.map(([t, d, c], i) => <CardP key={t} x={100 + (i % 2) * 446} y={484 + Math.floor(i / 2) * 220} w={414} h={196} r={34} bg={c} anim={slap(name, 4 + i * 6, i % 2 ? 1 : -1, 1.2)}><B x={0} y={28} w={402} style={{textAlign: 'center'}}><Tx size={62}>{t}</Tx></B><B x={0} y={116} w={402} style={{textAlign: 'center'}}><Tx size={38} color="#4A4260">{d}</Tx></B></CardP>)}
        {([['记录', '要留全', S.lilac, sub(2, 1)], ['你的要求', '一直看得见', WANT, sub(2, 2)]] as const).map(([t, d, c, g], i) => <React.Fragment key={t}><Slot x={100} y={940 + i * 150} w={860} h={130} r={30} f={name - 6} gone={g} />{g >= 0 && <CardP x={100} y={940 + i * 150} w={860} h={130} bg={c} anim={slap(g, 0, i ? 0.5 : -0.5, 1.15)}><B x={40} y={28}><Tx size={56}>{t}</Tx></B><B x={400} y={26}><Tx size={60} color={DEEP}>{d}</Tx></B></CardP>}</React.Fragment>)}
      </>}
      {next >= 0 && bye < 0 && <>
        <Pin x={260} y={640} anim={slap(next, 0, -3)}><DateI w={280} /></Pin>
        <ClawdAt x={760} y={650} s={270} anim={slap(next, 4, 3)} pose={{eyes: f % 40 < 20 ? 'left' : 'right'}} />
        {sub(3, 1) >= 0 && <Pin x={920} y={560} anim={slap(sub(3, 1), 0, 8)}><Mo size={96} color={S.tomato}>?</Mo></Pin>}
        {([['记忆', '下次还记得', sub(3, 2), S.sky], ['几个 Agent', '怎么分工', sub(3, 3), S.mint]] as const).map(([t, d, g, c], i) => <React.Fragment key={t}><Slot x={100} y={850 + i * 186} w={860} h={162} r={34} f={next - 4} gone={g} />{g >= 0 && <CardP x={100} y={850 + i * 186} w={860} h={162} r={34} bg={c} anim={slap(g, 0, i ? 0.5 : -0.5, 1.15)}><B x={44} y={38}><Tx size={64}>{t}</Tx></B><B x={440} y={46}><Tx size={52} color="#4A4260">{d}</Tx></B></CardP>}</React.Fragment>)}
      </>}
      {bye >= 0 && <>
        <Pin x={540} y={560} r={40} anim={slap(bye, 0, -1.5)}><div style={{background: S.yellow, border: `8px solid ${S.ink}`, borderRadius: 44, padding: '16px 48px'}}><Tx size={104}>我们下集见</Tx></div></Pin>
        <ClawdAt x={540} y={880} s={360} anim={slap(bye, 4, 0)} hop wave={9} pose={{eyes: 'open'}} />
        <MuseAt x={210} y={960} w={220} anim={slap(bye, 8, -3)} /><DotAt who="alfred" x={840} y={840 + bob(f, 6, 44)} w={170} f={f} anim={slap(bye, 10, 4)} /><DotAt who="felipe" x={880} y={1050} w={170} f={f + 20} anim={slap(bye, 13, -4)} />
        <TagP x={540} y={1180} size={50} bg="#fff" anim={slap(bye, 12, -0.8)}>从零搭 Agent · 第 5 集</TagP>
        <Confetti f={bye} />
      </>}
    </Sheet>
  );
};
void Routes; void Mo;
