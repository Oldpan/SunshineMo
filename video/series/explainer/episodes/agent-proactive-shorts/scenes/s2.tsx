// sweep 不告诉它哪儿坏了 · wake 自己醒 · know 它怎么懂你 · speak 该不该开口
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Badge, bob, Bubble, BugI, C, CalI, CardP, ClawdAt, ClockI, CoinI, count, DEEP, DocI, ease, EyeI, FolderI, GuessP, Halves, Head, Hint, Hundred, InboxI, Ledger, Lens, LineP, LockI, MailI, Mid, Mo, MoonI, MuseAt, PdfI, Person, PhoneI, Pin, Pop, Robot, S, Scales, Sheet, slap, Slot, TagP, TickI, Tx, useBeats, useSub, Zzz,
} from './kit';

// ------------------------------------------------------------------ sweep
export const Sweep: React.FC = () => {
  const f = useCurrentFrame();
  const [, res, so] = useBeats();
  const sub = useSub();
  const up = sub(0, 1), old = sub(0, 2), neu = sub(0, 3), self = sub(0, 4);
  const see = sub(2, 1);
  const h = so >= 0 ? (see >= 0 ? see : so) : res >= 0 ? (sub(1, 3) >= 0 ? sub(1, 3) : sub(1, 2) >= 0 ? sub(1, 2) : sub(1, 1) >= 0 ? sub(1, 1) : res) : neu >= 0 ? neu : old >= 0 ? old : f;
  const steps = up < 0 ? 1 : Math.min(4, 2 + Math.floor(up / 14));
  return (
    <Sheet id="bugs" foot={so >= 0 ? undefined : res >= 0 ? `SWE-sweep，2026 年；同一个模型，684 个毛病${sub(1, 3) >= 0 ? '，4.8% 对 75.3%' : ''}` : neu >= 0 ? 'SWE-sweep，2026 年，100 个开源项目；“登录后白屏”是示意' : '第 18 讲 PDF 第 75 页；问题描述是示意'}>
      <Head f={h} size={84}>{so >= 0 ? (see >= 0 ? '难的是看出来' : '修，它挺在行') : res >= 0 ? (sub(1, 3) >= 0 ? '说了，修好 75 个' : sub(1, 2) >= 0 ? '告诉它呢？' : sub(1, 1) >= 0 ? '不说，不到 5 个' : '不说哪儿坏了呢？') : neu >= 0 ? '新的一套，不说了' : old >= 0 ? '以前会告诉它' : '考题和模型，互相逼'}</Head>
      {res < 0 && <>
        {([0, 1, 2, 3] as const).map((i) => { const x = 100 + i * 220, y = 640 - i * 50; return i < steps ? <CardP key={i} x={x} y={y} w={200} h={96} r={26} bg={i % 2 ? S.lemon : '#fff'} anim={slap(i ? up - (i - 1) * 14 : f, 0, i % 2 ? 1 : -1, 1.15)}><Mid w={200} y={0} h={82}><Tx size={42}>{['考题', '练会了', '更难的', '再练'][i]}</Tx></Mid></CardP> : <Slot key={i} x={x} y={y} w={200} h={96} r={26} f={f - 4} gone={-1}><Mid w={200} y={0} h={82}><Tx size={42} color={S.greyDk}>？</Tx></Mid></Slot>; })}
        {([['以前的题', old, '#fff'], ['新的一套', neu, C.it]] as const).map(([t, g, bg], i) => { const x = 100 + i * 440; return <React.Fragment key={t}><Slot x={x} y={770} w={420} h={460} r={38} f={f - 6 - i * 3} gone={g}><Hint y={200} size={50}>{i ? '现在呢？' : '以前怎么考？'}</Hint></Slot>{g >= 0 && <CardP x={x} y={770} w={420} h={460} r={38} bg={bg} anim={slap(g, 0, i ? 0.7 : -0.7, 1.12)}>
          <Mid w={420} y={20}><Tx size={56}>{t}</Tx></Mid><Mid w={420} y={104} h={150}><FolderI w={166} c={C.it} /></Mid>
          {i === 0 ? <B x={26} y={282} w={356}><div style={{width: 356, height: 136, boxSizing: 'border-box', background: S.lemon, border: `6px solid ${S.ink}`, borderRadius: 26, padding: '12px 22px'}}><Tx size={36} color={C.sub}>有人报：</Tx><Tx size={46} style={{marginTop: 4}}>登录后白屏</Tx></div></B>
            : <B x={26} y={282} w={356}><div style={{width: 356, height: 136, boxSizing: 'border-box', background: self >= 0 ? S.yellow : C.idle, border: `6px solid ${S.ink}`, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{self >= 0 ? <div style={slap(self, 0, 0, 1.12)}><Tx size={44}>自己找，自己修</Tx></div> : <Tx size={50} color={C.sub}>什么都不说</Tx>}</div></B>}
        </CardP>}</React.Fragment>; })}
      </>}
      {res >= 0 && so < 0 && ([['不说哪儿有毛病', 4, 1, sub(1, 1), '不到 5', C.badBg, S.tomato], ['给它看问题描述', 75, 0, sub(1, 3), '75', C.goodBg, S.green]] as const).map(([t, n, more, g, big, bg, c], i) => { const y = 490 + i * 380, show = i ? sub(1, 2) : res; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={360} r={38} f={res - 3} gone={show}><Hint y={146} size={50}>告诉它呢？</Hint></Slot>{show >= 0 && <CardP x={100} y={y} w={860} h={360} r={38} bg={bg} anim={slap(show, 0, i ? 0.4 : -0.4, 1.08)}><B x={34} y={18}><Tx size={58}>{t}</Tx></B><B x={34} y={126}><Hundred n={n} more={more} g={g} s={22} gap={6} c={c} dur={i ? 20 : 6} /></B><B x={34} y={286}><Tx size={40} color={C.sub}>每一百个毛病，修好的涂色</Tx></B><B x={600} y={130} w={230}>{g >= 0 ? <div style={{...slap(g, 4, 0, 1.15), textAlign: 'center'}}>{i ? <Mo size={150}>{big}</Mo> : <><Tx size={56}>不到</Tx><Mo size={130}>5</Mo></>}</div> : <Tx size={90} color={S.greyDk} style={{textAlign: 'center'}}>？</Tx>}</B></CardP>}</React.Fragment>; })}
      {so >= 0 && <>
        <LineP y={490} h={190} g={so} rot={-0.4} bg={C.goodBg} size={74} icon={<Badge ok s={100} />}>修，挺在行</LineP>
        <Slot x={100} y={710} w={860} h={520} r={38} f={so - 4} gone={see}><Hint y={230} size={52}>那难在哪儿？</Hint></Slot>
        {see >= 0 && <CardP x={100} y={710} w={860} h={520} r={38} bg="#fff" anim={slap(see, 0, 0.3, 1.08)}><B x={40} y={22}><Tx size={66}>看出这儿有毛病</Tx></B>{Array.from({length: 9}, (_, i) => <B key={i} x={44 + ((i * 2) % 3) * 40} y={140 + i * 38} w={300 + ((i * 137) % 380)} h={18} style={{background: '#D5CDEB', borderRadius: 9}} />)}<div style={{position: 'absolute', left: 430 + 46 * (1 - ease(see, 6, 34)), top: 126 + 30 * (1 - ease(see, 6, 34))}}><Lens w={370} c="#E9F8FF" /><div style={{position: 'absolute', left: 73, top: 70}}><BugI w={150} /></div></div></CardP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ wake
const WHY = [['更懂你的意思', S.lemon], ['跑一趟便宜了', C.good], ['都碰得到', C.it]] as const;
const DAY = [['醒一下', C.it], ['翻翻记忆', S.lemon], ['把活备好', C.good], ['记下来', '#fff'], ['再睡', '#C9CFEA']] as const;
const ADD = [['待办箱', '事情\n先排队', C.it], ['闹钟', '到点叫它', S.lemon], ['发件箱', '先放着\n挑着问', C.good]] as const;
export const Wake: React.FC = () => {
  const f = useCurrentFrame();
  const [, why, day, add] = useBeats();
  const sub = useSub();
  const none = sub(0, 1), ev = sub(0, 2), look = sub(0, 3);
  const h = add >= 0 ? add : day >= 0 ? (sub(2, 2) >= 0 ? sub(2, 2) : day) : why >= 0 ? why : ev >= 0 ? ev : none >= 0 ? none : f;
  const evs = sub(2, 2), dg = (i: number) => (i < 2 ? sub(2, 2) - 6 - i * 26 : sub(2, 3) - 2 - (i - 2) * 18);
  return (
    <Sheet id="night" foot={add >= 0 ? 'Anthropic 2026 年 11 月的做法；记忆和权限，第 6、10 集讲过' : day >= 0 ? '靠邮件、闹钟叫醒的这种；第 19 讲 PDF 第 19 页' : why >= 0 ? '第 19 讲 PDF 第 5、11 页；最早的一批，九十年代就有了' : undefined}>
      <Head f={h} size={84} dark>{add >= 0 ? '多装三样' : day >= 0 ? (evs >= 0 ? '事来了，才醒一下' : '其实平时都在睡') : why >= 0 ? '这两年，又火起来' : ev >= 0 ? '它自己醒，自己看' : none >= 0 ? '第二种，没人叫' : '那也是你叫它去的'}</Head>
      {why < 0 && <>
        <Halves key={none >= 0 ? 'b' : 'a'} cur={none >= 0 ? 1 : 0} f={none >= 0 ? none : f} />
        {none < 0 && <><CardP x={100} y={580} w={860} h={650} r={38} bg="#fff" anim={slap(f, 3, -0.3, 1.06)}><B x={56} y={330}><Person w={250} f={f} /></B><B x={96} y={60}><Bubble w={480} size={62} tail="bl">去，找找毛病</Bubble></B><B x={540} y={300}><Robot w={260} f={f} mood="busy" /></B><B x={640} y={70}><Lens w={180} /></B></CardP></>}
        {none >= 0 && <><Slot x={100} y={580} w={330} h={300} r={34} f={none - 2} gone={ev} dark><Hint y={120} dark size={48}>谁叫它？</Hint></Slot>
        <Slot x={100} y={910} w={330} h={320} r={34} f={none - 4} gone={ev < 0 ? ev : ev - 18} dark />
        {([['来了封邮件', ev, <MailI key="m" w={170} />], ['到点了', ev < 0 ? -1 : ev - 18, <ClockI key="c" w={150} h={9} />]] as const).map(([t, g, ic], i) => g >= 0 && <React.Fragment key={t}><CardP x={100} y={580 + i * 330} w={330} h={i ? 320 : 300} r={34} bg={i ? S.lemon : C.it} anim={slap(g, 0, i ? 0.7 : -0.7, 1.12)}><Mid w={330} y={30} h={150}>{ic}</Mid><Mid w={330} y={200}><Tx size={52}>{t}</Tx></Mid></CardP><Flow1 y={730 + i * 340} f={f} g={g} /></React.Fragment>)}
        <ClawdAt x={760} y={930} s={300} anim={slap(none, 2, 0)} pose={{eyes: ev >= 0 ? 'open' : 'closed', arms: ev >= 0 && ev < 24 ? 'up' : 'down'}} hop={ev >= 0 && ev < 30} seed={2} />
        {ev < 0 && <div style={{position: 'absolute', left: 830, top: 690}}><Zzz f={f} s={70} /></div>}</>}
        {look >= 0 && <Pin x={740} y={700} r={34} anim={slap(look, 0, -2, 1.12)}><Pop w={430} size={56}>有没有该做的？</Pop></Pin>}
      </>}
      {why >= 0 && day < 0 && WHY.map(([t, bg], i) => { const g = sub(1, 1 + i), y = 490 + i * 250; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={230} r={38} f={why - i * 3} gone={g} dark><Hint y={82} dark size={50}>原因{['一', '二', '三'][i]}</Hint></Slot>{g >= 0 && <CardP x={100} y={y} w={860} h={230} r={38} bg={bg} anim={slap(g, 0, i % 2 ? 0.5 : -0.5, 1.1)}><Mid w={i === 2 ? 480 : 250} y={0} h={214}>{i === 0 ? <Robot w={150} f={f} /> : i === 1 ? <CoinI w={150} t="¥" /> : <><MailI w={128} /><CalI w={118} /><FolderI w={128} /></>}</Mid><B x={i === 2 ? 508 : 262} y={62}><Tx size={68}>{t}</Tx></B></CardP>}</React.Fragment>; })}
      {day >= 0 && add < 0 && <>
        <Pin x={530} y={600} r={34} anim={slap(day, 1, 0, 1.06)}><div style={{position: 'relative', width: 860, height: 220, boxSizing: 'border-box', background: '#3A4478', border: `6px solid ${S.ink}`, borderRadius: 34, overflow: 'hidden'}}>
          {[0.17, 0.52, 0.8].map((x, i) => <div key={x} style={{position: 'absolute', left: x * 848, top: 0, width: 70, height: 208, background: S.yellow, opacity: evs >= 0 ? ease(evs, i * 4, 6 + i * 4) : 0, borderLeft: `5px solid ${S.ink}`, borderRight: `5px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={46}>醒</Tx></div>)}
          {[0.01, 0.31, 0.65, 0.88].map((x, i) => <div key={x} style={{position: 'absolute', left: x * 848, top: 14, width: 92, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Zzz f={f + i * 9} s={44} /><Tx size={46} color="#CFE0FF" style={{marginTop: 8}}>睡</Tx></div>)}
        </div></Pin>
        <Slot x={100} y={740} w={860} h={190} r={34} f={day - 4} gone={sub(2, 1)} dark><Hint y={66} dark size={50}>睡着花多少 token？</Hint></Slot>
        {sub(2, 1) >= 0 && <CardP x={100} y={740} w={860} h={190} r={34} bg={C.good} anim={slap(sub(2, 1), 0, -0.4, 1.1)}><Mid w={860} y={0} h={174}><Tx size={58}>睡着时</Tx><Tx size={138} style={{lineHeight: 1}}>0</Tx><Tx size={58}>token</Tx></Mid></CardP>}
        {DAY.map(([t, bg], i) => { const x = 100 + i * 174, g = dg(i); return <React.Fragment key={t}><Slot x={x} y={960} w={164} h={270} r={30} f={day - 6 - i} gone={g} dark />{g >= 0 && <CardP x={x} y={960} w={164} h={270} r={30} bg={bg} anim={slap(g, 0, i % 2 ? 1 : -1, 1.14)}><Mid w={164} y={24} h={100}>{i === 0 ? <EyeI w={104} /> : i === 1 ? <FolderI w={92} /> : i === 2 ? <DocI w={78} n={4} /> : i === 3 ? <TickI s={78} /> : <MoonI w={80} />}</Mid><Mid w={164} y={140} h={110}><Tx size={t.length === 3 ? 42 : 46} style={{textAlign: 'center', lineHeight: 1.12}}>{t.length > 3 ? <>{t.slice(0, 2)}<br />{t.slice(2)}</> : t}</Tx></Mid></CardP>}</React.Fragment>; })}
      </>}
      {add >= 0 && <>
        <Pin x={530} y={1000} anim={slap(add, 1, 0)}><Robot w={236} f={f} mood={sub(3, 1) >= 0 ? 'busy' : 'ok'} /></Pin>
        {ADD.map(([t, d, bg], i) => { const g = sub(3, 1 + i), [x, y, w, h] = i === 1 ? [280, 490, 500, 232] : [i ? 700 : 100, 760, 260, 470]; return <React.Fragment key={t}><Slot x={x} y={y} w={w} h={h} r={36} f={add - i * 3} gone={g} dark><Mid w={w} y={0} h={h - 14}><Tx size={50} color="#CFC6EA">第{['一', '二', '三'][i]}样</Tx></Mid></Slot>{g >= 0 && <CardP x={x} y={y} w={w} h={h} r={36} bg={bg} anim={slap(g, 0, i === 1 ? 0 : i ? 0.8 : -0.8, 1.12)}>{i === 1
          ? <><B x={40} y={38}><div style={{transform: `rotate(${g < 40 ? bob(f, 10, 8) : 0}deg)`}}><ClockI w={144} h={9} /></div></B><B x={222} y={36}><Tx size={72}>{t}</Tx><Tx size={52} color={C.sub} style={{marginTop: 4}}>{d}</Tx></B></>
          : <><Mid w={w} y={26} h={160}><InboxI w={156} up={i === 2} /></Mid><Mid w={w} y={200}><Tx size={66}>{t}</Tx></Mid><Mid w={w} y={306} h={130}><Tx size={46} color={C.sub} style={{textAlign: 'center', lineHeight: 1.3, whiteSpace: 'pre-line'}}>{d}</Tx></Mid></>}</CardP>}</React.Fragment>; })}
        {sub(3, 1) >= 0 && <Arr x1={368} y1={1000} x2={420} y2={1000} p={ease(sub(3, 1), 8, 16)} color={S.yellow} w={14} under="#0B0720" />}
        {sub(3, 2) >= 0 && <Arr x1={530} y1={736} x2={530} y2={852} p={ease(sub(3, 2), 8, 16)} color={S.yellow} w={14} under="#0B0720" />}
        {sub(3, 3) >= 0 && <Arr x1={638} y1={1000} x2={692} y2={1000} p={ease(sub(3, 3), 4, 12)} color={S.yellow} w={14} under="#0B0720" />}
      </>}
    </Sheet>
  );
};
const Arr2: React.FC = () => <svg width={44} height={34} viewBox="0 0 44 34" style={{marginRight: -10}}><path d="M4 17H36M24 5L38 17L24 29" fill="none" stroke={S.tomato} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Flow1: React.FC<{y: number; f: number; g: number}> = ({y, g}) => <Arr x1={446} y1={y} x2={588} y2={y > 900 ? 1000 : 880} p={ease(g, 4, 12)} color={S.yellow} w={13} under="#0B0720" />;

// ------------------------------------------------------------------ know
export const Know: React.FC = () => {
  const f = useCurrentFrame();
  const [, fix, acc, next] = useBeats();
  const sub = useSub();
  const scr = sub(0, 1), wr = sub(0, 2), kk = sub(0, 3);
  const h = next >= 0 ? (sub(3, 1) >= 0 ? sub(3, 1) : next) : acc >= 0 ? (sub(2, 1) >= 0 ? sub(2, 1) : acc) : fix >= 0 ? (sub(1, 2) >= 0 ? sub(1, 2) : fix) : wr >= 0 ? wr : scr >= 0 ? scr : f;
  const low = sub(1, 1);
  return (
    <Sheet id="eye" foot={next >= 0 ? `LongNAP，20 人约一个月手机屏幕${sub(3, 1) >= 0 ? '，17.1%' : ''}；模型裁判打分，得分过半算中` : acc >= 0 ? `GUM，每人最近 200 封邮件，本人判对错${sub(2, 1) >= 0 ? '，平均 76%' : ''}` : fix >= 0 ? 'GUM；180 条里，本人说 7 条越界，比如点出朋友名字；猜测是示意' : wr >= 0 ? '斯坦福的 GUM，2025 年；这几条猜测是示意' : undefined}>
      <Head f={h} size={84}>{next >= 0 ? (sub(3, 1) >= 0 ? '六回里，中一回' : '猜下一步，难多了') : acc >= 0 ? (sub(2, 1) >= 0 ? '四分之三是对的' : '准不准？') : fix >= 0 ? (sub(1, 2) >= 0 ? '有些事，不往里记' : '看见新的，就改') : wr >= 0 ? '一边看，一边猜' : scr >= 0 ? '得一直看着屏幕' : '它看不见你在填表'}</Head>
      {fix < 0 && <>
        <CardP x={100} y={490} w={860} h={350} r={38} bg="#fff" anim={slap(f, 2, 0, 1.06)}><B x={36} y={24}><Ledger w={460} h={286} rows={3} n={3} f={f} size={42} /></B></CardP>
        {scr < 0 ? <><MuseAt x={770} y={672} w={230} anim={slap(f, 5, 0)} /><div style={{position: 'absolute', left: 100, top: 872, width: 860, borderTop: `8px dashed ${S.ink}`, opacity: ease(f, 6, 12)}} /><Pin x={224} y={1040} anim={slap(f, 8, -3)}><MailI w={210} /></Pin><Pin x={464} y={1040} anim={slap(f, 11, 3)}><ClockI w={180} h={9} /></Pin><ClawdAt x={786} y={1050} s={270} anim={slap(f, 6, 0)} pose={{eyes: 'closed', arms: 'down'}} seed={2} /><TagP x={344} y={1190} size={50} bg={S.ink} color="#fff" anim={slap(f, 18, -2)}>都没说这事</TagP></>
          : <><Pin x={770} y={664} anim={slap(scr, 0, 0, 1.2)}><EyeI w={250} /></Pin></>}
        <Slot x={100} y={870} w={860} h={170} r={30} f={scr >= 0 ? scr - 2 : -1} gone={wr}><Hint y={56} size={50}>它看出了什么？</Hint></Slot>
        <Slot x={100} y={1060} w={860} h={170} r={30} f={scr >= 0 ? scr - 4 : -1} gone={wr < 0 ? wr : wr - 24} />
        <GuessP y={870} h={170} g={wr} t="在手工搬数字" k={kk >= 0 ? 8 * ease(kk, 0, 14) : -1} size={58} bg={C.itBg} />
        <GuessP y={1060} h={170} g={wr < 0 ? wr : wr - 24} t="在记自己的账" k={kk >= 0 ? 6 * ease(kk, 10, 24) : -1} size={58} rot={-0.4} bg={C.itBg} />
      </>}
      {fix >= 0 && acc < 0 && <>
        <GuessP y={490} h={170} g={fix} t="在记自己的账" k={low >= 0 ? 6 - 4 * ease(low, 0, 16) : 6} size={58} off={low >= 12} />
        {low >= 0 && <Arr x1={530} y1={668} x2={530} y2={712} p={ease(low, 10, 18)} color={S.tomato} w={12} />}
        <Slot x={100} y={720} w={860} h={170} r={30} f={fix - 3} gone={low < 0 ? low : low - 14}><Hint y={56} size={50}>猜偏了怎么办？</Hint></Slot>
        <GuessP y={720} h={170} g={low < 0 ? low : low - 14} t="在做月底对账" k={7} size={58} rot={-0.3} bg={C.itBg} />
        <Slot x={100} y={930} w={860} h={300} r={38} f={fix - 5} gone={sub(1, 2)}><Hint y={122} size={50}>什么都记吗？</Hint></Slot>
        {sub(1, 2) >= 0 && <CardP x={100} y={930} w={860} h={300} r={38} bg={C.badBg} anim={slap(sub(1, 2), 0, 0.3, 1.1)}><B x={40} y={64}><LockI w={140} /></B><B x={220} y={42}><Tx size={66}>银行账单</Tx><Tx size={66} color={DEEP} style={{marginTop: 14}}>认出来，就不记</Tx></B></CardP>}
        {sub(1, 3) >= 0 && <TagP x={796} y={988} size={46} bg={S.ink} color="#fff" anim={slap(sub(1, 3), 0, -3)}>也有漏网的</TagP>}
      </>}
      {acc >= 0 && next < 0 && <>
        <CardP x={100} y={490} w={860} h={330} r={38} bg="#fff" anim={slap(acc, 1, -0.3, 1.08)}><B x={30} y={26}><div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 58px)', gap: '6px 4px'}}>{Array.from({length: 18}, (_, i) => <div key={i} style={{opacity: ease(acc, 4 + i, 9 + i)}}><Person w={56} f={f + i * 7} c={[S.mint, S.lemon, S.sky][i % 3]} /></div>)}</div></B><B x={460} y={60}><MailI w={130} /></B><B x={676} y={36}><Robot w={134} f={f} mood="busy" /></B><Mid w={860} y={222} h={86}><Tx size={54}>十八个人的邮件，给它读</Tx></Mid></CardP><Arr x1={510} y1={606} x2={556} y2={606} p={ease(acc, 20, 27)} w={12} /><Arr x1={714} y1={606} x2={768} y2={606} p={ease(acc, 28, 35)} w={12} />
        <Slot x={100} y={850} w={860} h={380} r={38} f={acc - 4} gone={sub(2, 1)}><Hint y={162} size={50}>它猜的，对了多少？</Hint></Slot>
        {sub(2, 1) >= 0 && <CardP x={100} y={850} w={860} h={380} r={38} bg={C.goodBg} anim={slap(sub(2, 1), 0, 0.3, 1.08)}><B x={34} y={22}><Tx size={54}>每一百条猜测，本人说对的</Tx></B><B x={36} y={130}><Hundred n={76} g={sub(2, 1) - 2} s={22} gap={6} c={S.green} /></B><B x={610} y={134} w={220}><div style={{textAlign: 'right'}}><Mo size={118}>{count(sub(2, 1), 20, 76)}%</Mo></div></B><B x={34} y={296}><Tx size={42} color={C.sub}>对没对，本人来判</Tx></B></CardP>}
      </>}
      {next >= 0 && <>
        {Array.from({length: 6}, (_, i) => { const x = 100 + (i % 3) * 293, y = 490 + Math.floor(i / 3) * 380, s = sub(3, 1), g = s - i * 5, hit = i === 3; return <CardP key={i} x={x} y={y} w={274} h={360} r={38} bg={g >= 0 ? (hit ? C.good : C.idle) : '#fff'} anim={slap(next, 2 + i * 3, (i % 3) - 1, 1.12)}><Mid w={274} y={34} h={200}><PhoneI w={120} /></Mid><Mid w={274} y={248} h={90}>{g >= 0 ? <div style={slap(g, 0, 0, 1.3)}><Badge ok={hit} s={84} /></div> : <><Arr2 /><Tx size={44} color={C.sub}>下一步？</Tx></>}</Mid></CardP>; })}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ speak
const CELL = [['帮上了', '赚', C.good, 2], ['白打扰你', '亏', C.bad, 3], ['该帮没帮', '亏', C.bad, 4], ['没事', '', '#fff', 5]] as const;
export const Speak: React.FC = () => {
  const f = useCurrentFrame();
  const [, sum, tab, ask] = useBeats();
  const sub = useSub();
  const see = sub(0, 1), all = sub(0, 2), rec = sub(0, 3), fal = sub(0, 4);
  const h = ask >= 0 ? (sub(3, 2) >= 0 ? sub(3, 2) : ask) : tab >= 0 ? (sub(2, 2) >= 0 ? sub(2, 2) : tab) : sum >= 0 ? (sub(1, 5) >= 0 ? sub(1, 5) : sum) : fal >= 0 ? fal : all >= 0 ? all : f;
  const go = sub(2, 2), nine = sub(2, 1);
  return (
    <Sheet id="scale" foot={ask >= 0 ? '猜错的代价，压得越低越好（第 19 讲 PDF 第 13 页）' : tab >= 0 ? '示意' : sum >= 0 ? 'Horvitz，1999 年；GUM 也这么算（讲义第 12、27 页）；八成是示意' : rec >= 0 ? `ProactiveBench，233 件真事${fal >= 0 ? '，98% 和 52%' : ''}；要不要帮，由模型裁判判` : undefined}>
      <Head f={h} size={84}>{ask >= 0 ? (sub(3, 2) >= 0 ? '做错了，你来收拾' : '先问，别直接动手') : tab >= 0 ? (go >= 0 ? '划得来，开口' : '填表格这回呢？') : sum >= 0 ? (sub(1, 5) >= 0 ? '再看有几成把握' : '得算笔账') : fal >= 0 ? '一半多，是白打扰' : all >= 0 ? '这回，什么都想管' : '猜对了，就该开口？'}</Head>
      {sum < 0 && <>
        {rec >= 0 && <LineP y={490} h={180} g={rec} rot={-0.4} bg={S.lemon} size={54} icon={<Robot w={108} f={f} />}>GPT-4o，2024 年的测试</LineP>}
        {rec < 0 && ([['找毛病', '看不出来', see, C.badBg], ['主动开口', '什么都想管', all, S.lemon]] as const).map(([t, d, g, bg], i) => { const x = 100 + i * 440; return <React.Fragment key={t}><Slot x={x} y={490} w={420} h={180} r={34} f={f - i * 3} gone={g}><Mid w={420} y={0} h={166}><Tx size={50} color={S.greyDk}>{i ? '主动开口？' : '找毛病？'}</Tx></Mid></Slot>{g >= 0 && <CardP x={x} y={490} w={420} h={180} r={34} bg={bg} anim={slap(g, 0, i ? 0.6 : -0.6, 1.12)}><Mid w={420} y={12}><Tx size={46} color={C.sub}>{t}</Tx></Mid><Mid w={420} y={76}><Tx size={62}>{d}</Tx></Mid></CardP>}</React.Fragment>; })}
        {([['该帮的时候', 98, S.green, rec, '开口 98 回'], ['它开的口', 52, S.tomato, fal, '52 回白打扰']] as const).map(([t, n, c, g, d], i) => { const y = 700 + i * 274; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={256} r={36} f={f - 6 - i * 3} gone={g}><Hint y={94} size={50}>{i ? '开口那些次呢？' : '该帮的，帮了吗？'}</Hint></Slot>{g >= 0 && <CardP x={100} y={y} w={860} h={256} r={36} anim={slap(g, 0, i ? 0.3 : -0.3, 1.08)}><B x={34} y={16}><Tx size={52}>{t}</Tx></B><B x={330} y={22}><Tx size={44} color={C.sub}>每一百回，{d}</Tx></B><B x={34} y={104}><Hundred n={n} g={g} s={22} gap={9.4} cols={25} c={c} /></B></CardP>}</React.Fragment>; })}
      </>}
      {sum >= 0 && tab < 0 && <>
        {['真用得着', '用不着'].map((t, i) => <Pin key={t} x={(i ? 794 : 430)} y={536} r={26} anim={slap(sum, 1 + i * 2, 0)}><div style={{width: 340, height: 88, boxSizing: 'border-box', background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={52}>{t}</Tx></div></Pin>)}
        {['开口', '不开'].map((t, i) => <Pin key={t} x={170} y={(i ? 924 : 702)} r={26} anim={slap(sum, 3 + i * 2, 0)}><div style={{width: 140, height: 204, boxSizing: 'border-box', background: i ? '#fff' : C.it, border: `5px solid ${S.ink}`, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={52}>{t}</Tx></div></Pin>)}
        {CELL.map(([t, v, bg, c], i) => { const x = 260 + (i % 2) * 364, y = 600 + Math.floor(i / 2) * 222, g = sub(1, c); return <React.Fragment key={t}><Slot x={x} y={y} w={340} h={204} r={34} f={sum - 5 - i} gone={g} />{g >= 0 && <CardP x={x} y={y} w={340} h={204} r={34} bg={bg} anim={slap(g, 0, i % 2 ? 0.8 : -0.8, 1.14)}>{v ? <><Mid w={340} y={18}><Tx size={50}>{t}</Tx></Mid><Mid w={340} y={88}><Tx size={78} color={v === '亏' ? DEEP : '#0B5B3A'}>{v}</Tx></Mid></> : <Mid w={340} y={0} h={188}><Tx size={54} color={C.sub}>{t}</Tx></Mid>}</CardP>}</React.Fragment>; })}
        {sub(1, 1) >= 0 && sub(1, 2) < 0 && <TagP x={612} y={812} size={84} bg={S.ink} color="#fff" anim={slap(sub(1, 1), 0, -4)}>1999 年</TagP>}
        <Slot x={100} y={1050} w={860} h={180} r={30} f={sum - 9} gone={sub(1, 5)}><Hint y={60} size={50}>还差一样</Hint></Slot>
        <GuessP y={1050} h={180} g={sub(1, 5)} t="它有几成把握" k={8 * ease(sub(1, 5), 4, 18)} size={60} bg={C.itBg} />
      </>}
      {tab >= 0 && ask < 0 && <>
        <Pin x={530} y={572} r={34} anim={slap(tab, 1, 0, 1.06)}><div style={{width: 860, height: 164, boxSizing: 'border-box', background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 34, position: 'relative'}}>{Array.from({length: 12}, (_, i) => <B key={i} x={24 + i * 67} y={14} style={{opacity: i < 3 || nine >= 0 ? 1 : 0.3}}><PdfI w={52} c={i < 3 ? C.good : nine >= 0 ? S.lemon : '#fff'} /></B>)}<B x={24} y={88} w={220}><Tx size={46}>做了 3 遍</Tx></B>{nine >= 0 && <B x={262} y={88}><div style={slap(nine, 0, 0, 1.12)}><Tx size={46}>还有 9 份，能省不少工夫</Tx></div></B>}</div></Pin>
        <GuessP y={672} h={122} g={tab - 34} t="你在手工搬数字" k={8 * ease(tab, 40, 54)} size={54} bg={C.itBg} />
        <Slot x={100} y={816} w={860} h={414} r={38} f={tab - 6} gone={nine}><Hint y={176} size={52}>值不值得开口？</Hint></Slot>
        {nine >= 0 && <Pin x={530} y={974} o={0} shadow={false} anim={slap(nine, 0, 0, 1.04)}><Scales h={356} t={(go >= 0 ? -1 : -0.45) + (go >= 0 ? 0 : bob(f, 0.05, 50))} left={<div style={{display: 'flex', alignItems: 'center', gap: 6}}><PdfI w={78} c={S.lemon} /><Tx size={56}>×9</Tx></div>} right={<Pop w={186} size={42}>要不要？</Pop>} /></Pin>}
        {nine >= 0 && ([['能省的工夫', C.good, 250], ['打扰你一下', C.bad, 810]] as const).map(([t, bg, x], i) => <TagP key={t} x={x} y={1186} size={48} bg={bg} anim={slap(nine, 6 + i * 6, i ? 2 : -2)}>{t}</TagP>)}
      </>}
      {ask >= 0 && <>
        {([['先问一句', 1, C.goodBg, '关掉就行', C.good], ['直接动手', 2, C.badBg, '你来收拾', C.bad]] as const).map(([t, c, bg, d, dc], i) => { const x = 100 + i * 440, g = sub(3, c), on = i === 0 ? ask : g; return <React.Fragment key={t}><Slot x={x} y={490} w={420} h={740} r={38} f={ask - i * 3} gone={on}><Hint y={330} size={50}>要是直接做？</Hint></Slot>{on >= 0 && <CardP x={x} y={490} w={420} h={740} r={38} bg={bg} anim={slap(on, 0, i ? 0.6 : -0.6, 1.1)}><Mid w={420} y={26}><Tx size={66}>{t}</Tx></Mid>
          <Mid w={420} y={140} h={350}>{i === 0 ? <Pop w={366} size={56} bs={42} btn on={sub(3, 1) >= 10 ? 'no' : undefined}><span style={{display: 'block', textAlign: 'center'}}>要不要<br />我替你填？</span></Pop> : <div style={{position: 'relative'}}><Ledger w={350} h={330} rows={3} n={3} f={f} size={42} /><div style={{position: 'absolute', left: 96, top: 150, transform: 'rotate(-8deg)', background: S.tomato, border: `6px solid ${S.ink}`, borderRadius: 22, padding: '6px 26px 14px'}}><Tx size={56} color="#fff">填错了</Tx></div></div>}</Mid>
          <Mid w={420} y={522}><Tx size={48} color={C.sub}>{i ? '做错了' : '问错了'}</Tx></Mid><Mid w={420} y={594} h={110}>{g >= 0 ? <div style={{...slap(g, i ? 14 : 4, 0, 1.15), background: dc, border: `6px solid ${S.ink}`, borderRadius: 28, padding: '10px 34px 18px'}}><Tx size={58}>{d}</Tx></div> : <Tx size={64} color={S.greyDk}>？</Tx>}</Mid>
        </CardP>}</React.Fragment>; })}
      </>}
    </Sheet>
  );
};
