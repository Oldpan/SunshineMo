// hook 十一封到二十封 · need 先备三样 · guess 猜哪句好
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, BigP, bob, Bubble, C, CalI, CardP, clamp01, ClawdAt, count, CrossI, DEEP, DiceI, DotAt, ease, Field, Head, Hint, LockI, Loop3, Mail, MailsP, Mo, MuseAt, Name, Num, Of20, PillP, Pin, PromptP, Robot, S, Sheet, slap, Slot, SmallP, Show, TagP, TickI, Tx, useBeats, useSub,
} from './kit';

// ------------------------------------------------------------------ hook
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, same, who, ask] = b;
  const eleven = sub(0, 3);
  const all = sub(1, 3);
  const h = ask >= 0 ? ask : who >= 0 ? (sub(2, 1) >= 0 ? sub(2, 1) : who) : same >= 0 ? (all >= 0 ? all : sub(1, 1) >= 0 ? sub(1, 1) : same) : eleven >= 0 ? eleven : f;
  return (
    <Sheet id="mail" foot={ask >= 0 ? undefined : who >= 0 ? '第 5 讲 PDF 第 40、42 页；更强的模型是 gpt-5.4-nano' : same >= 0 ? '第 5 讲 PDF 第 43–44 页；日期、开始、时长全对才算对' : '斯坦福 CS329Z 第 5 讲 PDF 第 41 页；小模型是 Gemma 3 12B'}>
      <Head f={h} size={84}>{ask >= 0 ? '怎么越用越准？' : who >= 0 ? (sub(2, 1) >= 0 ? '是另一个模型改的' : '这一页，不是人写的') : same >= 0 ? (all >= 0 ? '二十封，全对' : sub(1, 1) >= 0 ? '只改了提示词' : '模型没换') : eleven >= 0 ? '只对了十一封' : '读邮件，记日历'}</Head>
      {same < 0 && <>
        <SmallP x={210} y={590} w={190} f={f} mood={eleven >= 0 ? 'dizzy' : 'busy'} anim={slap(f, 2, -3)} t="小模型" />
        <Slot x={400} y={520} w={220} h={170} r={34} f={f} gone={sub(0, 1)} />
        {sub(0, 1) >= 0 && <Pin x={510} y={604} anim={slap(sub(0, 1), 0, -3)}><Mail w={210} /></Pin>}
        <Slot x={740} y={520} w={220} h={170} r={34} f={f - 3} gone={sub(0, 2)} />
        {sub(0, 2) >= 0 && <><Arr x1={632} y1={606} x2={728} y2={606} p={ease(sub(0, 2), 0, 9)} w={14} color={S.tomato} /><Pin x={850} y={600} anim={slap(sub(0, 2), 3, 3)}><CalI w={196} t="活动" /></Pin></>}
        <MailsP x={420} y={1010} w={112} gap={20} g={eleven >= 0 ? eleven - 2 : -1} anim={slap(f, 6, 0, 1.12)} step={1.3} />
        <Slot x={762} y={850} w={198} h={320} r={36} f={f - 6} gone={eleven}><Hint y={120} size={40}>考 20 封</Hint></Slot>
        {eleven >= 0 && <CardP x={762} y={850} w={198} h={320} r={36} bg="#FFE1DD" anim={slap(eleven, 6, 2, 1.2)}><B x={0} y={30} w={186} style={{textAlign: 'center'}}><Mo size={128} color={DEEP}>{count(eleven - 6, 22, 11)}</Mo></B><B x={0} y={196} w={186} style={{textAlign: 'center'}}><Tx size={44}>封对</Tx></B></CardP>}
      </>}
      {same >= 0 && who < 0 && <>
        <PromptP x={300} y={885} w={400} h={680} size={32} t="提示词" lines={['提取邮件里的活动信息']} ghost={sub(1, 2) >= 0 ? Math.min(16, Math.floor(sub(1, 2) / 1.6)) : 0} anim={slap(same, 0, -0.8, 1.12)} />
        {sub(1, 1) >= 0 && sub(1, 2) < 0 && <TagP x={300} y={860} size={46} bg={C.prompt} anim={slap(sub(1, 1), 0, -2)}>一句话</TagP>}
        {sub(1, 2) >= 0 && <TagP x={310} y={1200} size={50} bg={C.prompt} anim={slap(sub(1, 2), 10, -2)}>一整页</TagP>}
        <SmallP x={750} y={630} w={190} f={f} mood={all >= 0 ? 'ok' : 'busy'} anim={slap(same, 3, 2)} t="没动" />
        <MailsP x={750} y={925} w={68} gap={16} g={all >= 0 ? all : -1} all anim={slap(same, 6, 0, 1.12)} step={0.9} />
        <Slot x={550} y={1088} w={400} h={140} r={34} f={same - 4} gone={all}><Hint y={40}>再考一次</Hint></Slot>
        {all >= 0 && <CardP x={550} y={1088} w={400} h={140} r={34} bg="#DDF8EA" anim={slap(all, 14, 1, 1.2)}><B x={70} y={2}><Of20 n={count(all - 14, 14, 20)} size={104} /></B></CardP>}
      </>}
      {who >= 0 && ask < 0 && <>
        <PromptP x={680} y={860} w={560} h={730} size={38} t="提示词，一整页" lines={['提取邮件里的活动信息']} ghost={18} mark={sub(2, 3) >= 0 ? Math.min(6, Math.floor(sub(2, 3) / 6)) : 0} anim={slap(who, 0, 0.6, 1.1)} />
        <Slot x={100} y={500} w={270} h={310} r={36} f={who - 2} gone={sub(2, 1)}><Hint y={120} size={42}>谁写的？</Hint></Slot>
        {sub(2, 1) >= 0 && <BigP x={235} y={620} w={250} f={f} mood="busy" anim={slap(sub(2, 1), 0, -3)} t="更强的模型" />}
        {sub(2, 2) >= 0 && <><Name x={235} y={900} size={34} bg="#FFE1DD" anim={slap(sub(2, 2), 0, -2)}>练习时的错题</Name>{[0, 1, 2].map((i) => <Pin key={i} x={185 + i * 52} y={990 + i * 62} anim={slap(sub(2, 2), 3 + i * 4, [-6, 3, -3][i])}><Mail w={140} mark="bad" /></Pin>)}<Arr x1={235} y1={874} x2={235} y2={824} p={ease(sub(2, 2), 8, 16)} w={12} color={S.tomato} /></>}
        {sub(2, 3) >= 0 && <><Arr x1={360} y1={640} x2={424} y2={690} p={ease(sub(2, 3), 0, 9)} w={13} color={S.tomato} /><TagP x={690} y={1190} size={54} bg={C.prompt} anim={slap(sub(2, 3), 6, -2)}>一轮轮改</TagP></>}
      </>}
      {ask >= 0 && <>
        {([['提示词：写给它的说明书', '怎么自动改？', C.prompt, 2, 3], ['训练：改模型本身', '什么时候才值得？', C.train, 4, 5]] as const).map(([t, q, c, a, z], i) => { const g = sub(3, a); const q0 = sub(3, z); return <React.Fragment key={t}><Slot x={100} y={500 + i * 372} w={860} h={340} r={38} f={ask - i * 3} gone={g}><Hint y={112} size={64}>{i ? '办法二' : '办法一'}</Hint></Slot>{g >= 0 && <CardP x={100} y={500 + i * 372} w={860} h={340} r={38} bg={c} anim={slap(g, 0, i ? 0.7 : -0.7, 1.12)}><B x={42} y={40}><Tx size={50} color="#4A4260">{t}</Tx></B><B x={42} y={170}>{q0 >= 0 ? <div style={slap(q0, 0, 0, 1.15)}><Tx size={78}>{q}</Tx></div> : <div style={{width: i ? 560 : 440, height: 104, border: `5px dashed ${S.ink}`, opacity: 0.35, borderRadius: 26, boxSizing: 'border-box'}} />}</B></CardP>}{g >= 0 && (i ? <SmallP x={850} y={972} w={150} f={f} anim={slap(g, 5, 4)} /> : <Pin x={850} y={640} r={18} anim={slap(g, 5, 4)}><div style={{width: 150, height: 180, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 18, boxSizing: 'border-box', padding: 18}}>{[88, 64, 78, 50, 80].map((w, k) => <div key={k} style={{height: 12, borderRadius: 6, background: '#C9C4D6', width: `${w}%`, marginBottom: 13}} />)}</div></Pin>)}</React.Fragment>; })}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ need
const THREE = [['带答案的题', C.up], ['打分的办法', '#FFC27A'], ['要改的东西', C.prompt]] as const;
export const Need: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, hide, score, what, go] = b;
  const on = [sub(0, 1), score, what];
  const cur = go >= 0 ? -1 : what >= 0 ? 2 : score >= 0 ? 1 : sub(0, 1) >= 0 ? 0 : -1;
  const split = sub(0, 4);
  const h = go >= 0 ? (sub(4, 2) >= 0 ? sub(4, 2) : go) : what >= 0 ? what : score >= 0 ? (sub(2, 3) >= 0 ? sub(2, 3) : score) : hide >= 0 ? (sub(1, 1) >= 0 ? sub(1, 1) : hide) : sub(0, 1) >= 0 ? sub(0, 1) : f;
  const sp = ease(split, 0, 12);
  return (
    <Sheet id="kit" foot={go >= 0 ? undefined : what >= 0 ? '第 9 讲 PDF 第 8 页：数据、系统、打分，缺一不可' : score >= 0 ? '第 5 讲 PDF 第 39 页；活动名不打分；错的那一栏是我们举的例子' : hide >= 0 ? undefined : '第 5 讲 PDF 第 37–38 页，讲义里的例信和答案；日期省了年份'}>
      <Head f={h} size={84}>{go >= 0 ? (sub(4, 2) >= 0 ? '这才敢让它自己改' : '三样齐了') : what >= 0 ? '第三样：要改的东西' : score >= 0 ? (sub(2, 3) >= 0 ? '说出错在哪儿' : '第二样：打分的办法') : hide >= 0 ? (sub(1, 1) >= 0 ? '真会，还是背的？' : '考题别拿去练') : sub(0, 1) >= 0 ? '第一样：带答案的题' : '先备三样东西'}</Head>
      {THREE.map(([t, c], i) => <Pin key={t} x={241 + i * 289} y={530} r={26} anim={slap(f, 2 + i * 3, 0, 1.12)}><div style={{width: 274, height: 92, boxSizing: 'border-box', border: `5px ${on[i] >= 0 ? 'solid' : 'dashed'} ${on[i] >= 0 ? S.ink : S.greyDk}`, borderRadius: 26, background: on[i] < 0 ? '#FFFBEA' : cur === i || cur < 0 ? c : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12}}><Num n={i + 1} s={44} bg={on[i] >= 0 ? S.ink : S.greyDk} />{on[i] >= 0 ? <Tx size={36}>{t}</Tx> : <Tx size={36} color={S.greyDk}>？</Tx>}</div></Pin>)}
      {hide < 0 && <>
        {sub(0, 1) < 0 && [0, 1, 2].map((i) => <Pin key={i} x={241 + i * 289} y={900 + bob(f, 8, 54, i * 18)} anim={slap(f, 6 + i * 3, 0)}>{i === 0 ? <Mail w={210} /> : i === 1 ? <TickI s={190} /> : <Robot w={200} f={f} />}</Pin>)}
        {sub(0, 1) >= 0 && <CardP x={100} y={620} w={860} h={610} r={36} bg="#fff" anim={slap(sub(0, 1), 0, 0, 1.08)}>
          <B x={36} y={28}><Tx size={46} color="#4A4260">{split >= 0 ? <><span style={{color: '#8A5A00'}}>30 封练习</span></> : sub(0, 2) >= 0 ? '50 封邮件' : '……'}</Tx></B>
          {split >= 0 && <B x={562} y={28}><Tx size={46} color="#0D5E9C">20 封考试</Tx></B>}
          {sub(0, 2) >= 0 && Array.from({length: 50}, (_, i) => { const col = i % 10; const row = Math.floor(i / 10); const g = sub(0, 2) - col * 1.2 - row * 1.6; const exam = col >= 6; return <B key={i} x={34 + col * 78 + (exam ? 16 : -10) * sp} y={108 + row * 62}><div style={{transform: `scale(${ease(g, 0, 7)})`}}><Mail w={68} c={split < 0 ? '#fff' : exam ? '#9FD3FF' : '#FFE07A'} /></div></B>; })}
          {split >= 0 && <B x={499} y={30} w={0} h={390} style={{borderLeft: `6px dashed ${S.ink}`, opacity: sp}} />}
          <B x={0} y={440} w={848} h={6} style={{background: '#EDE8F6'}} />
          {sub(0, 3) >= 0 ? <><B x={34} y={458}><Tx size={36} color="#4A4260">“周三下午 2:45 理发，一个小时”，答案是：</Tx></B>{([['日期', '10-28', 262], ['开始', '14:45', 262], ['时长', '60 分', 250]] as const).map(([k, v, w], i) => <B key={k} x={34 + i * 268} y={514}><div style={slap(sub(0, 3), 2 + i * 4, 0, 1.12)}><Field k={k} v={v} w={w} h={72} size={42} /></div></B>)}</> : <B x={34} y={480}><Tx size={38} color={S.greyDk}>每封的答案？</Tx></B>}
        </CardP>}
      </>}
      {hide >= 0 && score < 0 && <>
        <CardP x={100} y={630} w={390} h={250} r={34} bg="#FFF3C4" anim={slap(hide, 0, -0.8, 1.1)}><B x={30} y={22}><Tx size={48}>练习 30 封</Tx></B>{[0, 1, 2].map((i) => <B key={i} x={34 + i * 108} y={110}><Mail w={100} c="#FFE07A" /></B>)}</CardP>
        <CardP x={570} y={630} w={390} h={250} r={34} bg="#D6ECFF" anim={slap(hide, 4, 0.8, 1.1)}><B x={30} y={22}><Tx size={48}>考试 20 封</Tx></B>{[0, 1, 2].map((i) => <B key={i} x={34 + i * 108} y={110}><Mail w={100} c="#9FD3FF" /></B>)}</CardP>
        <Pin x={530} y={762} anim={slap(hide, 10, 0)}><LockI w={120} /></Pin>
        <SmallP x={530} y={1040} w={200} f={f} anim={slap(hide, 8, 0)} />
        {sub(1, 1) >= 0 && <Pin x={530} y={1190} r={24} anim={slap(sub(1, 1), 0, 0)}><div style={{background: '#DDF8EA', border: `5px solid ${S.ink}`, borderRadius: 24, padding: '0 24px'}}><Tx size={44}>考得真好？</Tx></div></Pin>}
        {([['真会了', C.up, 220, -3], ['背了答案', C.down, 840, 3]] as const).map(([t, c, x, r], i) => { const g = sub(1, 2) - i * 14; return <React.Fragment key={t}><Slot x={x - 120} y={960} w={240} h={140} r={34} f={hide - 6} gone={g}><Hint y={36} size={48}>？</Hint></Slot>{g >= 0 && <Pin x={x} y={1030} anim={slap(g, 0, r)}><Bubble size={50} tail={i ? 'l' : 'r'} bg={c}>{t}</Bubble></Pin>}</React.Fragment>; })}
      </>}
      {score >= 0 && what < 0 && <>
        <CardP x={100} y={620} w={860} h={150} r={32} bg="#fff" anim={slap(score, 0, -0.4, 1.1)}><B x={28} y={26}><Mail w={110} /></B><B x={156} y={46}><Tx size={42}>“周三下午 2:45 理发，一个小时”</Tx></B></CardP>
        {([['日期', '10-28', true], ['开始', '2:45', false], ['时长', '60 分', true]] as const).map(([k, v, ok], i) => { const g = sub(2, 1) - i * 9; const m = sub(2, 2) - i * 5; return <B key={k} x={100} y={796 + i * 104}><div style={slap(score, 4 + i * 2, 0, 1.05)}><Field k={k} v={g >= 0 ? v : null} g={g} ok={m >= 0 ? ok : null} w={500} h={92} size={50} /></div></B>; })}
        <Slot x={640} y={796} w={320} h={300} r={34} f={score - 4} gone={sub(2, 2)}><Hint y={110} size={44}>得几分？</Hint></Slot>
        {sub(2, 2) >= 0 && <CardP x={640} y={796} w={320} h={300} r={34} bg="#FFE1DD" anim={slap(sub(2, 2), 14, 1, 1.2)}><B x={0} y={8} w={308} style={{textAlign: 'center'}}><Mo size={150} color={DEEP}>0</Mo></B><B x={0} y={206} w={308} style={{textAlign: 'center'}}><Tx size={40}>错一样，就不算</Tx></B></CardP>}
        <Slot x={100} y={1118} w={860} h={112} r={30} f={score - 6} gone={sub(2, 3)} />
        {sub(2, 3) >= 0 && <Pin x={530} y={1174} r={30} anim={slap(sub(2, 3), 0, -0.6, 1.15)}><div style={{width: 860, height: 112, boxSizing: 'border-box', background: S.ink, border: `6px solid ${S.ink}`, borderRadius: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={52} color="#fff">开始：该是 <span style={{color: '#8CF0BE'}}>14:45</span>，填了 <span style={{color: '#FFB3AB'}}>2:45</span></Tx></div></Pin>}
      </>}
      {what >= 0 && go < 0 && <>
        {sub(3, 2) >= 0 && <CardP x={100} y={620} w={860} h={610} r={44} bg={C.agent} anim={slap(sub(3, 2), 0, 0, 1.06)}><B x={0} y={520} w={848} style={{textAlign: 'center'}}><Tx size={56}>整套 Agent</Tx></B></CardP>}
        <Slot x={140} y={660} w={370} h={460} r={36} f={what} gone={sub(3, 1)} /><Slot x={550} y={660} w={370} h={460} r={36} f={what - 3} gone={sub(3, 1) - 14} />
        {sub(3, 1) >= 0 && <PromptP x={325} y={890} w={350} h={450} size={34} lines={['提取活动信息']} ghost={8} anim={slap(sub(3, 1), 0, -1.5)} />}
        {sub(3, 1) >= 14 && <CardP x={560} y={665} w={350} h={450} r={34} bg="#fff" anim={slap(sub(3, 1), 14, 1.5)}><B x={0} y={0} w={338} h={62} style={{background: C.train, borderBottom: `5px solid ${S.ink}`, borderRadius: '26px 26px 0 0'}}><Tx size={36} style={{margin: '4px 0 0 24px'}}>模型</Tx></B><B x={64} y={120}><Robot w={210} f={f} /></B></CardP>}
      </>}
      {go >= 0 && <>
        <Loop3 cx={530} cy={910} r={235} f={f} />
        {([['改', 530, 680, C.prompt], ['考', 730, 1030, C.train], ['看分', 330, 1030, '#FFC27A']] as const).map(([t, x, y, c], i) => <Pin key={t} x={x} y={y} r={90} anim={slap(go, 3 + i * 4, 0, 1.2)}><div style={{width: 170, height: 170, borderRadius: 170, background: c, border: `7px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={60}>{t}</Tx></div></Pin>)}
        {sub(4, 1) >= 0 && <Pin x={530} y={900} anim={slap(sub(4, 1), 0, 0)} o={3}><Of20 n={Math.round(11 + 9 * clamp01(sub(4, 1) / 60))} size={120} /></Pin>}
        {sub(4, 2) >= 0 && <TagP x={530} y={1186} size={56} bg={C.up} anim={slap(sub(4, 2), 0, -2)}>自动转起来</TagP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ guess
const SAY = [['一步一步想', 71.8], ['深呼吸，再一步一步做', 80.2], ['用好算数本事和清晰思路，', 74.5]] as const;
export const Guess: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, three, ans, why] = b;
  const hid = sub(3, 3);
  const h = why >= 0 ? (sub(3, 7) >= 0 ? sub(3, 7) : hid >= 0 ? hid : sub(3, 1) >= 0 ? sub(3, 1) : why) : ans >= 0 ? (sub(2, 3) >= 0 ? sub(2, 3) : ans) : three >= 0 ? three : sub(0, 1) >= 0 ? sub(0, 1) : f;
  const said = [three, sub(1, 1), sub(1, 2)];
  const num = [sub(2, 2), sub(2, 1), sub(2, 2) - 12];
  return (
    <Sheet id="dice" foot={why >= 0 ? (hid >= 0 ? '第 9 讲 PDF 第 9 页；两个例子是老师讲课时举的' : '第 9 讲讲课；今天的模型没那么吃字眼') : ans >= 0 ? '论文 OPRO 表 1；做题的是 PaLM 2-L，2023 年的模型' : '论文 OPRO；三句由英文译来，原句见第 9 讲 PDF 第 3 页'}>
      <Head f={h} size={84}>{why >= 0 ? (sub(3, 7) >= 0 ? '一考，就露出来了' : hid >= 0 ? '默认的要求，忘了写' : sub(3, 1) >= 0 ? '今天不用这么抠了' : '说不准，只能试') : ans >= 0 ? (sub(2, 3) >= 0 ? '也是模型试出来的' : '答案是第二句') : three >= 0 ? '哪句分最高？' : sub(0, 1) >= 0 ? '你来猜一猜' : '光凭感觉行不行？'}</Head>
      {why < 0 && <>
        <CardP x={100} y={490} w={860} h={150} r={34} bg="#fff" anim={slap(f, 2, 0, 1.08)}><B x={30} y={12}><Robot w={104} f={f} /></B>{sub(0, 2) >= 0 ? <B x={160} y={14}><div style={slap(sub(0, 2), 0, 0, 1.12)}><Tx size={48}>同一个模型，做小学应用题</Tx></div><Show g={sub(0, 3)}><Tx size={38} color="#5F5778">只在回答开头加一句话</Tx></Show></B> : <B x={160} y={40}><Tx size={46} color={S.greyDk}>……</Tx></B>}</CardP>
        {three < 0 && <><ClawdAt x={235} y={1040} s={230} anim={slap(f, 6, -3)} pose={{eyes: 'open'}} /><DotAt who="todd" x={530} y={1040} w={230} f={f} anim={slap(f, 9, 2)} /><MuseAt x={830} y={1030} w={240} anim={slap(f, 12, 3)} />
          {sub(0, 1) >= 0 && [0, 1, 2].map((i) => <Pin key={i} x={[260, 545, 840][i]} y={810 + bob(f, 6, 50, i * 16)} anim={slap(sub(0, 1), i * 5, [-2, 1, 2][i])}><Bubble size={46} tail="bl" bg={[C.prompt, C.up, C.train][i]}>第 {i + 1} 句？</Bubble></Pin>)}</>}
        {SAY.map(([t, v], i) => { const g = said[i]; const n = num[i]; const win = i === 1 && ans >= 0; const y = 664 + i * 192; const mt = i > 0 ? sub(2, 4) - (i - 1) * 12 : -1; return <React.Fragment key={t}>
          <Slot x={100} y={y} w={860} h={174} r={34} f={three - i * 2} gone={g}><Hint y={52} size={52}>第 {['一', '二', '三'][i]} 句</Hint></Slot>
          {g >= 0 && <CardP x={100} y={y} w={860} h={174} r={34} bg={win ? S.yellow : ans >= 0 ? '#F3EFFA' : '#fff'} anim={win ? slap(ans, 0, -0.8, 1.1) : slap(g, 0, i % 2 ? 0.4 : -0.4, 1.12)}>
            <B x={24} y={52}><Num n={i + 1} s={62} /></B>
            <B x={108} y={i === 2 ? 26 : 44}><Tx size={i === 0 ? 58 : i === 1 ? (ans >= 0 ? 46 : 54) : 44}>{t}{i === 2 && <Show g={sub(1, 3)}><br />又快又准地解出来</Show>}</Tx></B>
            {ans >= 0 && <B x={596} y={mt >= 0 ? 12 : 46} w={226} style={{textAlign: 'right'}}>{n >= 0 ? <div style={slap(n, 0, 0, 1.3)}><Mo size={i === 1 ? 66 : 58} color={i === 1 ? DEEP : S.ink}>{v}%</Mo></div> : <Mo size={58} color={S.greyDk}>？</Mo>}</B>}
          </CardP>}
          {mt >= 0 && <PillP x={838} y={y + 128} size={34} bg={C.agent} anim={slap(mt, 0, -1.5)}>模型写的</PillP>}
        </React.Fragment>; })}
      </>}
      {why >= 0 && hid < 0 && <>
        <Pin x={320} y={760 + bob(f, 10, 40)} anim={slap(why, 0, -8)}><DiceI w={300} n={[5, 3, 6, 2, 4, 1][Math.floor(Math.min(f, 1e6) / 9) % 6]} /></Pin>
        <Pin x={760} y={740} anim={slap(why, 6, 2)}><Bubble size={74} tail="l">试了才知道</Bubble></Pin>
        <Slot x={100} y={1000} w={420} h={220} r={34} f={why} gone={sub(3, 1)} /><Slot x={540} y={1000} w={420} h={220} r={34} f={why - 3} gone={sub(3, 2)} />
        {sub(3, 1) >= 0 && <CardP x={100} y={1000} w={420} h={220} r={34} bg={S.grey} anim={slap(sub(3, 1), 0, -1)}><B x={24} y={42}><Robot w={118} f={f} c="#D9D4E3" /></B><B x={158} y={40}><Tx size={42}>2023 年的<br />老模型</Tx></B></CardP>}
        {sub(3, 2) >= 0 && <CardP x={540} y={1000} w={420} h={220} r={34} bg="#fff" anim={slap(sub(3, 2), 0, 1)}><B x={0} y={62} w={408} style={{textAlign: 'center'}}><Tx size={76} color={S.greyDk}>抠字眼</Tx></B></CardP>}
        {sub(3, 2) >= 6 && <Pin x={750} y={1110}><svg width={330} height={40} style={{display: 'block'}}><path d={`M12 20H${12 + 306 * ease(sub(3, 2), 6, 16)}`} stroke={S.tomato} strokeWidth={16} strokeLinecap="round" /></svg></Pin>}
      </>}
      {hid >= 0 && <>
        <MuseAt x={225} y={590} w={210} anim={slap(hid, 0, -3)} />
        <Pin x={640} y={580} anim={slap(hid, 4, 1)}><Bubble size={58} tail="l">这还用说？</Bubble></Pin>
        <CardP x={100} y={710} w={420} h={510} r={36} bg="#fff" anim={slap(hid, 2, -0.6, 1.1)}><B x={28} y={22}><Tx size={46}>你心里的要求</Tx></B>
          {(['日期写成\n2026-10-28', '一封信两个活动\n该怎么记'] as const).map((t, i) => { const g = sub(3, 5 + i); return <B key={t} x={24} y={106 + i * 192} w={360} h={172} style={{border: `5px ${g >= 0 ? 'solid' : 'dashed'} ${g >= 0 ? S.ink : S.greyDk}`, background: g >= 0 ? '#FFF3C4' : 'transparent', borderRadius: 26, boxSizing: 'border-box', padding: '22px 22px'}}>{g >= 0 && <div style={slap(g, 0, 0, 1.12)}><Tx size={42}>{t.split('\n').map((x, k) => <div key={k}>{x}</div>)}</Tx></div>}</B>; })}</CardP>
        <CardP x={540} y={710} w={420} h={510} r={24} bg="#fff" anim={slap(hid, 5, 0.6, 1.1)}><B x={0} y={0} w={408} h={78} style={{background: C.prompt, borderBottom: `5px solid ${S.ink}`, borderRadius: '16px 16px 0 0', display: 'flex', alignItems: 'center', boxSizing: 'border-box', paddingLeft: 26}}><Tx size={46}>提示词</Tx></B>
          {[0, 1].map((i) => { const miss = sub(3, 5 + i); const fix = sub(3, 7) - 8 - i * 12; return <B key={i} x={24} y={106 + i * 192} w={360} h={172} style={{border: `5px ${fix >= 0 ? 'solid' : 'dashed'} ${fix >= 0 ? S.ink : miss >= 0 ? S.tomato : S.greyDk}`, background: fix >= 0 ? '#FFE1DD' : 'transparent', borderRadius: 26, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{fix >= 0 ? <div style={{...slap(fix, 0, 0, 1.2), display: 'flex', alignItems: 'center', gap: 16}}><CrossI s={62} /><Tx size={44}>漏了这条</Tx></div> : (sub(3, 4) >= 0 || miss >= 0) && <Tx size={48} color={miss >= 0 ? DEEP : S.greyDk}>没写</Tx>}</B>; })}</CardP>
      </>}
    </Sheet>
  );
};
