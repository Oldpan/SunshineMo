// format 固定格式 · context 上下文 · rules 三条做法 · outro 收尾
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, bob, Bubble, C, CardP, ClawdAt, clamp01, Confetti, CrossI, DEEP, Dice, DotAt, ease, fade, Head, lerp, Magnifier, Mail, Mo, MuseAt, Num, Pill, Pin, QCard, Robot, S, Sheet, Show, slap, Slot, Solved, TagP, TickI, Tok, Tx, useBeats, useSub, Win,
} from './kit';

// ------------------------------------------------------------------ format
const Field: React.FC<{y: number; k: string; g: number; children: React.ReactNode}> = ({y, k, g, children}) => (
  <B x={30} y={y}><div style={{display: 'flex', alignItems: 'center', gap: 18}}><Tx size={38} style={{width: 90, display: 'inline-block'}}>{k}</Tx>
    <div style={{width: 660, height: 76, border: `5px ${g >= 0 ? 'solid' : 'dashed'} ${g >= 0 ? S.ink : S.greyDk}`, borderRadius: 16, boxSizing: 'border-box', background: '#F7F8FF', display: 'flex', alignItems: 'center', paddingLeft: 18}}>{children}</div></div></B>
);
export const Format: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const form = b[1];
  const cd = b[2];
  const tool = b[3];
  const chk = b[4];
  const kill = cd >= 0 ? ease(sub(2, 2), 6, 24) : 0;
  const CAND: [string, number, boolean][] = [['约见面', 0.34, true], ['跟进', 0.16, true], ['吃饭', 0.3, false], ['嗯……', 0.2, false], ['介绍', 0.08, true]];
  return (
    <Sheet id="form" foot={tool >= 0 && chk < 0 ? undefined : cd >= 0 && tool < 0 ? '概率是示意' : chk >= 0 ? '邮件例子出自讲义第 155 页；填错的这份是演示' : '邮件例子出自讲义第 155 页，译成中文'}>
      <Head f={chk >= 0 ? chk : tool >= 0 ? tool : cd >= 0 ? cd : form >= 0 ? form : f} size={82}>{chk >= 0 ? '格式对，不等于内容对' : tool >= 0 ? '工具调用，也先约好' : cd >= 0 ? '不合格式的，概率清零' : form >= 0 ? '一封邮件，填三格' : '文字，要变成格式'}</Head>
      {form < 0 && <>
        <CardP x={100} y={478} w={860} h={340} r={36} bg="#fff" anim={slap(f, 4, -0.5, 1.15)}><B x={300} y={36}><Tx size={44}>模型写出来的：文字</Tx></B></CardP>
        <ClawdAt x={244} y={650} s={210} anim={slap(f, 8, -4)} />
        <Pin x={650} y={690} anim={slap(sub(0, 1), 0, 1)}><Bubble size={42} tail="l">对方叫 Sarah，想约个时间</Bubble></Pin>
        <Slot x={100} y={846} w={860} h={390} r={36} f={f - 6} gone={sub(0, 2)} />
        <CardP x={100} y={846} w={860} h={390} r={36} bg="#fff" anim={slap(sub(0, 2), 0, 0.5, 1.15)}><B x={300} y={30}><Tx size={44}>程序要的：固定格式</Tx></B></CardP>
        <DotAt who="felipe" x={238} y={1050} w={190} f={f} anim={slap(sub(0, 2), 6, -4)} />
        <Pin x={650} y={1078} r={22} anim={slap(sub(0, 2), 10, 1)}><div style={{background: '#221B33', border: `6px solid ${S.ink}`, borderRadius: 22, padding: '20px 30px'}}><Mo size={42} color="#fff">{'{'}</Mo><br /><Mo size={42} color="#fff" style={{whiteSpace: 'pre'}}>{'  "名字": '}</Mo><Mo size={42} color={S.yellow}>？</Mo><br /><Mo size={42} color="#fff" style={{whiteSpace: 'pre'}}>{'  "邮箱": '}</Mo><Mo size={42} color={S.yellow}>？</Mo><br /><Mo size={42} color="#fff" style={{whiteSpace: 'pre'}}>{'  "来意": '}</Mo><Mo size={42} color={S.yellow}>？</Mo><br /><Mo size={42} color="#fff">{'}'}</Mo></div></Pin>
        <TagP x={236} y={836} size={48} bg={S.lemon} anim={slap(sub(0, 3), 0, -2)}>两边先约好</TagP>
      </>}
      {form >= 0 && tool < 0 && <>
        <Pin x={530} y={588} r={26} anim={slap(form, 0, -0.5, 1.15)}><Mail w={860}><Tx size={44} style={{display: 'block'}}>我是 Sarah（sarah@acme.co），</Tx><Tx size={44} style={{display: 'block', marginTop: 12}}>周四能见一面吗？</Tx></Mail></Pin>
      </>}
      {form >= 0 && cd < 0 && <>
        <CardP x={100} y={724} w={860} h={512} r={36} bg="#fff" anim={slap(form, 10, 0.5, 1.15)}>
          <Field y={34} k="名字" g={sub(1, 1)}><Show g={sub(1, 1)}><Mo size={44}>Sarah</Mo></Show></Field>
          <Field y={134} k="邮箱" g={sub(1, 1) - 18}><Show g={sub(1, 1) - 18}><Mo size={44}>sarah@acme.co</Mo></Show></Field>
          <Field y={234} k="来意" g={sub(1, 1) - 34}><Show g={sub(1, 3) - 14}><Tx size={46} color={DEEP}>约见面</Tx></Show></Field>
          <B x={30} y={352}><Show g={sub(1, 2)}><Tx size={36} w={800}>只能三选一：</Tx></Show></B>
          <B x={262} y={342}><div style={{display: 'flex', gap: 18}}>{['约见面', '介绍', '跟进'].map((t, i) => <Show key={t} g={sub(1, 3) - i * 12}><Pill bg={i === 0 && sub(1, 3) > 14 ? S.yellow : S.grey} size={42}>{t}</Pill></Show>)}</div></B>
        </CardP>
      </>}
      {cd >= 0 && tool < 0 && <>
        <CardP x={100} y={724} w={860} h={512} r={36} bg="#fff" anim={slap(cd, 0, 0.4, 1.12)}>
          <B x={30} y={20}><Tx size={38}>来意 ← 下一个写什么？</Tx></B>
          {CAND.map(([t, v, ok], i) => {
            const k = ok ? 1 + 0.5 * kill : 1 - kill;
            return <div key={t} style={{position: 'absolute', left: 30, top: 88 + i * 78, display: 'flex', alignItems: 'center', gap: 16, opacity: ease(sub(2, 1), i * 5, 6 + i * 5)}}><Tok size={34} w={150} bg={ok ? S.mint : '#fff'} color={!ok && kill > 0.5 ? S.greyDk : S.ink}>{t}</Tok><div style={{width: Math.max(10, 900 * v * k), height: 44, background: ok ? S.tomato : '#FFB3AA', border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box', opacity: ok ? 1 : 1 - 0.7 * kill}} />{!ok && kill > 0.6 && <Tx size={40} color={DEEP}>0</Tx>}</div>;
          })}
        </CardP>
        <TagP x={760} y={1180} size={48} bg={S.yellow} anim={slap(sub(2, 3), 0, -2)}>约束解码</TagP>
        <DotAt who="alfred" x={880} y={820} w={130} f={f} anim={slap(cd, 8, 5)} />
      </>}
      {tool >= 0 && chk < 0 && <>
        <CardP x={100} y={478} w={860} h={360} r={36} bg="#fff" anim={slap(tool, 0, -0.5, 1.15)}><B x={270} y={26}><Tx size={42}>模型写：工具名 + 参数</Tx></B></CardP>
        <ClawdAt x={228} y={660} s={200} anim={slap(tool, 6, -4)} wave={8} />
        <Pin x={650} y={692} r={22} anim={slap(sub(3, 1), 0, 1)}><div style={{background: '#221B33', border: `6px solid ${S.ink}`, borderRadius: 22, padding: '18px 26px'}}><Mo size={42} color="#fff">{'工具: '}</Mo><Mo size={42} color={S.yellow}>read_file</Mo><br /><Mo size={42} color="#fff">{'参数: '}</Mo><Mo size={42} color="#7DF0B0">"test.py"</Mo></div></Pin>
        <Arr x1={640} y1={812} x2={640} y2={916} p={ease(sub(3, 2), 0, 12)} w={12} color={S.tomato} />
        <Slot x={100} y={930} w={860} h={306} r={36} f={tool} gone={sub(3, 2)}><B x={0} y={112} w={850} style={{textAlign: 'center'}}><Tx size={54} color={S.greyDk}>程序</Tx></B></Slot>
        <CardP x={100} y={930} w={860} h={306} r={36} bg={S.sky} anim={slap(sub(3, 2), 0, 0.5, 1.15)}><B x={300} y={44}><Tx size={52}>程序照着执行</Tx></B><B x={300} y={138}><Show g={sub(3, 2) - 12}><Tx size={40} w={800}>真的去读 test.py，</Tx></Show></B><B x={300} y={196}><Show g={sub(3, 2) - 18}><Tx size={40} w={800}>再把内容送回来</Tx></Show></B></CardP>
        <DotAt who="felipe" x={234} y={1086} w={190} f={f} anim={slap(sub(3, 2), 6, -4)} />
      </>}
      {chk >= 0 && <>
        <Pin x={530} y={588} r={26} anim={slap(chk, 0, -0.5, 1.15)}><Mail w={860}><Tx size={44} style={{display: 'block'}}>我是 Sarah（<span style={{background: ease(chk, 40, 46) > 0 ? S.yellow : undefined, borderRadius: 8}}>sarah@acme.co</span>），</Tx><Tx size={44} style={{display: 'block', marginTop: 12}}>周四能见一面吗？</Tx></Mail></Pin>
        <CardP x={100} y={724} w={860} h={330} r={36} bg="#fff" anim={slap(chk, 4, 0.5, 1.15)}>
          <Field y={34} k="名字" g={0}><Mo size={44}>Sarah</Mo></Field>
          <Field y={128} k="邮箱" g={0}><Mo size={44} color={DEEP}>sara@acme.com</Mo></Field>
          <Field y={222} k="来意" g={0}><Tx size={44}>约见面</Tx></Field>
        </CardP>
        <Pin x={704} y={914} anim={slap(chk, 40, 6)}><Magnifier s={110} /></Pin>
        {[['格式', S.mint, true, chk], ['内容', S.peach, false, chk - 40]].map(([t, c, ok, g], i) => <React.Fragment key={t as string}><Slot x={100 + i * 440} y={1080} w={420} h={156} r={34} f={chk} gone={g as number} /><CardP x={100 + i * 440} y={1080} w={420} h={156} r={34} bg={c as string} anim={slap(g as number, 8, i ? 1 : -1, 1.2)}><B x={40} y={30}><Tx size={72}>{t}</Tx></B><B x={270} y={32}>{ok ? <TickI s={84} c="#0E8F56" p={ease(g as number, 12, 26)} /> : <CrossI s={80} c={DEEP} p={ease(g as number, 12, 26)} />}</B></CardP></React.Fragment>)}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ context
const CTX = [['系统提示', S.lemon], ['聊天记录', S.sky], ['记忆', S.mint], ['工具结果', S.lilac], ['文件', S.peach]] as const;
const OOL: [string, number][] = [['8 千', 86], ['1.6 万', 84], ['3.2 万', 76], ['6.4 万', 61], ['12.8 万', 46]];
export const Context: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const test = b[2];
  const num = b[3];
  const rot = b[4];
  const g = (i: number) => (i < 2 ? sub(1, 1) - i * 28 : sub(1, 2) - (i - 2) * 22);
  const px = (i: number) => 196 + i * 166;
  const py = (v: number) => 1076 - (v / 100) * 470;
  const draw = num >= 0 ? ease(sub(3, 2), 0, 40) : 0;
  const path = OOL.map(([, v], i) => `${i ? 'L' : 'M'}${px(i)} ${py(v)}`).join('');
  return (
    <Sheet id="window" foot={rot >= 0 ? '示意：按平均分画，红的是关键那句' : num >= 0 ? 'OOLONG 论文表 2（合成题），满分 100；越长，要数的也越多' : test >= 0 ? '题目改写自 OOLONG 论文的例子' : undefined}>
      <Head f={rot >= 0 ? rot : num >= 0 ? (sub(3, 2) >= 34 ? sub(3, 2) - 34 : num) : test >= 0 ? test : b[1] >= 0 ? b[1] : f} size={82}>{rot >= 0 ? '上下文腐烂' : num >= 0 ? (sub(3, 2) >= 34 ? '读得越多，分越低' : 'GPT-5 考了多少分？') : test >= 0 ? '全塞满，行不行？' : b[1] >= 0 ? '里面都有什么？' : '上下文：它看到的全部'}</Head>
      {test < 0 && <>
        <Pin x={400} y={858} r={26} anim={slap(f, 2, -0.5, 1.15)}><Win w={600} h={756} title="这一次能看到的" ts={38} /></Pin>
        {CTX.map(([t, c], i) => <React.Fragment key={t}>
          {b[1] >= 0 && g(i) < 0 && <div style={{position: 'absolute', left: 134, top: 566 + i * 132, width: 532, height: 114, border: `5px dashed ${S.grey}`, borderRadius: 24, boxSizing: 'border-box'}} />}
          <Pin x={400} y={623 + i * 132} r={24} anim={slap(g(i), 0, i % 2 ? 0.8 : -0.8, 1.3)}><div style={{width: 532, height: 114, background: c, border: `6px solid ${S.ink}`, borderRadius: 24, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={54}>{t}</Tx></div></Pin>
        </React.Fragment>)}
        {b[1] < 0 && <ClawdAt x={400} y={960} s={280} anim={slap(f, 8, -3)} pose={{eyes: f % 70 < 35 ? 'left' : 'right'}} />}
        {b[1] < 0 && <Pin x={464} y={700} anim={slap(sub(0, 1), 0, -1)}><Bubble size={46} tail="bl">窗外的，我看不见</Bubble></Pin>}
        <Tx size={40} style={{position: 'absolute', left: 758, top: 486, width: 160, textAlign: 'center', opacity: ease(f, 12, 18)}}>用量</Tx>
        <Pin x={838} y={730} r={26} anim={slap(f, 10, 3)}><div style={{position: 'relative', width: 150, height: 370, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${6 + 82 * (CTX.reduce((a, _, i) => a + ease(g(i), 0, 10), 0) / 5) * (b[1] >= 0 ? 1 : 0)}%`, background: C.ctx}} /></div></Pin>
        {b[1] >= 0 && <ClawdAt x={840} y={1090} s={190} anim={slap(b[1], 6, 4)} />}
      </>}
      {test >= 0 && num < 0 && <>
        <CardP x={100} y={478} w={860} h={448} r={36} bg="#fff" anim={slap(test, 0, -0.5, 1.15)}><B x={34} y={22}><Tx size={40}>一堆文章，读完再统计</Tx></B></CardP>
        {Array.from({length: 12}, (_, i) => { const aug = i % 2 === 0; const eco = [0, 1, 3, 5, 8, 9].includes(i); const hit = sub(2, 4) >= 0 && eco; const sc = sub(2, 1) >= 0 ? Math.floor(sub(2, 1) / 6) === i : false; return <Pin key={i} x={176 + (i % 6) * 142} y={640 + Math.floor(i / 6) * 156} r={14} anim={slap(test, 6 + i * 2, i % 2 ? 2 : -2)}><div style={{width: 118, height: 136, background: hit ? S.yellow : sc ? S.lemon : '#fff', border: `5px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box', padding: '8px 12px'}}><Tx size={32} color={hit ? S.ink : aug ? S.blue : DEEP} style={{display: 'block'}}>{aug ? '8 月' : '9 月'}</Tx>{(hit ? [0] : [0, 1]).map((k) => <div key={k} style={{height: 7, width: k ? 50 : 76, background: S.greyDk, borderRadius: 4, marginTop: 9}} />)}{hit && <Tx size={31} style={{display: 'block', marginTop: 4}}>经济</Tx>}</div></Pin>; })}
        <Slot x={100} y={952} w={860} h={284} r={36} f={test} gone={sub(2, 3)}><B x={0} y={108} w={850} style={{textAlign: 'center'}}><Tx size={44} color={S.greyDk}>读完，要回答一个问题</Tx></B></Slot>
        <CardP x={100} y={952} w={860} h={284} r={36} bg={S.lemon} anim={slap(sub(2, 3), 0, 0.5, 1.15)}><B x={280} y={44}><Tx size={50}>8 月和 9 月，</Tx></B><B x={280} y={118}><Show g={sub(2, 4)}><Tx size={50}>哪个月讲经济的多？</Tx></Show></B><B x={280} y={200}><Show g={sub(2, 4) - 14}><Tx size={34} w={800}>先一篇篇认，再数</Tx></Show></B></CardP>
        <DotAt who="alfred" x={226} y={1096} w={170} f={f} anim={slap(sub(2, 3), 6, -4)} />
      </>}
      {num >= 0 && <>
        <CardP x={100} y={478} w={860} h={rot >= 0 ? 500 : 758} r={36} bg="#fff" anim={slap(num, 0, -0.4, 1.12)}>
          {rot < 0 && <><B x={34} y={22}><Mo size={52}>GPT-5</Mo></B><B x={214} y={32}><Tx size={36} w={800}>的得分</Tx></B></>}
          {rot >= 0 && [['短文：4 句', 4, 1], ['长文：20 句', 20, 13]].map(([t, n, k], c) => (
            <React.Fragment key={t as string}>
              <B x={34 + c * 410} y={24}><Tx size={42}>{t}</Tx></B>
              {Array.from({length: n as number}, (_, i) => { const h = c ? 11 : 26; const key = i === k; return <div key={i} style={{position: 'absolute', left: 34 + c * 410, top: 96 + i * (c ? 11.4 : 58), width: [330, 280, 350, 300][i % 4], height: c ? 7 : h, borderRadius: 13, background: key ? S.tomato : S.grey, opacity: ease(rot, 4 + (i * (c ? 1 : 4)), 9 + (i * (c ? 1 : 4)))}} />; })}
              <B x={34 + c * 410} y={344}><Show g={sub(4, 2)}><Tx size={34} w={800}>假如平均分给每一句</Tx></Show></B>
              <div style={{position: 'absolute', left: 34 + c * 410, top: 398, width: 360, height: 66, border: `5px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box', overflow: 'hidden', display: 'flex', opacity: ease(sub(4, 2), 2, 8)}}>{Array.from({length: n as number}, (_, i) => <div key={i} style={{flex: 1, background: i === k ? S.tomato : S.lemon, borderLeft: i ? `${c ? 2 : 4}px solid ${S.ink}` : undefined, opacity: ease(sub(4, 2), 4 + i, 10 + i)}} />)}</div>
            </React.Fragment>
          ))}
        </CardP>
        {rot < 0 && <>
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: ease(num, 6, 14)}} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M150 1076H910" stroke={S.ink} strokeWidth={7} />{[50, 100].map((v) => <path key={v} d={`M178 ${py(v)}H910`} stroke={S.grey} strokeWidth={4} strokeDasharray="4 14" />)}
            <path d={path} stroke={S.tomato} strokeWidth={14} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
            {OOL.map(([, v], i) => <circle key={i} cx={px(i)} cy={py(v)} r={17} fill={i === 4 ? S.tomato : S.yellow} stroke={S.ink} strokeWidth={6} opacity={i === 0 ? ease(num, 26, 32) : clamp01(draw * 4 - i + 1)} />)}
          </svg>
          {OOL.map(([t], i) => <div key={t} style={{position: 'absolute', left: px(i) - 90, top: 1096, width: 180, textAlign: 'center', opacity: ease(num, 8, 16)}}><Tx size={36}>{t}</Tx></div>)}
          {[50, 100].map((v) => <div key={v} style={{position: 'absolute', left: 114, top: py(v) - 18, width: 52, textAlign: 'right', opacity: ease(num, 8, 16)}}><Mo size={30} color={S.greyDk}>{v}</Mo></div>)}
          <div style={{position: 'absolute', left: 100, top: 1154, width: 860, textAlign: 'center', opacity: ease(num, 10, 18)}}><Tx size={36} w={800}>读了多少 token</Tx></div>
          <TagP x={226} y={py(86) + 92} size={56} bg={S.mint} anim={slap(sub(3, 1), 0, -3)}>86 分</TagP>
          <TagP x={826} y={py(46) + 98} size={60} bg={S.tomato} color="#fff" anim={slap(sub(3, 2), 34, 3)}>46 分</TagP>
        </>}
        {rot >= 0 && <>
          <CardP x={100} y={1002} w={420} h={234} r={34} bg={S.lemon} anim={slap(sub(4, 1), 0, -0.8, 1.2)}><B x={30} y={24}><Tx size={36} w={800}>内容越长</Tx></B><B x={30} y={92}><Show g={sub(4, 2)}><Tx size={52}>注意力越散</Tx></Show></B><B x={30} y={172}><Show g={sub(4, 2)}><Tx size={30} w={800}>常见的解释</Tx></Show></B></CardP>
          <Slot x={540} y={1002} w={420} h={234} r={34} f={rot} gone={sub(4, 3)} />
          <CardP x={540} y={1002} w={420} h={234} r={34} bg={S.sky} anim={slap(sub(4, 3), 0, 0.8, 1.2)}><B x={30} y={24}><Tx size={36} w={800}>训练时多半读短的</Tx></B><B x={30} y={92}><Show g={sub(4, 4)}><Tx size={52}>长的练得少</Tx></Show></B></CardP>
          <Solved n={3} x={876} y={468} g={sub(4, 4)} />
        </>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ rules
const RULE = ['少放', '往后加', '压缩'];
export const Rules: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const cost = b[1];
  const add = b[2];
  const zip = b[3];
  const rlm = b[4];
  const own = b[5];
  const cur = rlm >= 0 ? 3 : zip >= 0 ? 2 : add >= 0 ? 1 : sub(0, 0) >= 30 ? 0 : -1;
  const broke = add >= 0 ? sub(2, 3) : -1;
  const TOOLS = ['读', '写', '改', '运行命令'];
  return (
    <Sheet id="stack" foot={cost >= 0 && add < 0 ? 'HarnessTax：7 个模型的平均；两套编程测试，各抽 30 题跑 3 次' : zip >= 0 && rlm < 0 ? '压缩改了前面的内容，缓存也要重来' : rlm >= 0 && own < 0 ? '这种做法叫递归语言模型（arXiv 2512.24601）' : undefined}>
      <Head f={own >= 0 ? own : rlm >= 0 ? rlm : zip >= 0 ? zip : add >= 0 ? add : cost >= 0 ? (sub(1, 3) >= 0 ? sub(1, 3) : cost) : f} size={82} dark>{own >= 0 ? '拿自己的任务测' : rlm >= 0 ? '更彻底：先不放进来' : zip >= 0 ? '快满了，就压缩' : add >= 0 ? '只往后加，别动前面' : cost >= 0 ? (sub(1, 3) >= 0 ? '成绩差不多，花费更高' : '开场就差十倍') : '上下文，该怎么放？'}</Head>
      {/* progress: the three rules */}
      {RULE.map((t, i) => <Pin key={t} x={216 + i * 314} y={516} r={24} anim={slap(f, 4 + i * 4, 0)}><div style={{width: 292, height: 78, background: cur === i || own >= 0 ? S.yellow : cur > i ? S.mint : '#fff', border: `6px solid ${S.ink}`, borderRadius: 24, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}><Num n={i + 1} s={46} /><Tx size={40}>{t}</Tx></div></Pin>)}
      {cost < 0 && <>
        <CardP x={100} y={586} w={860} h={650} r={36} bg="#fff" anim={slap(f, 8, -0.4, 1.12)}>
          <B x={34} y={26}><Tx size={44}>{sub(0, 2) >= 0 ? '编程 Agent：Pi' : '工具的说明，也占上下文'}</Tx></B>
          {sub(0, 2) < 0 && Array.from({length: 5}, (_, i) => <div key={i} style={{position: 'absolute', left: 34, top: 112 + i * 100, width: 500, height: 86, background: C.ctx, border: `5px solid ${S.ink}`, borderRadius: 18, boxSizing: 'border-box', opacity: ease(sub(0, 1), i * 5, 6 + i * 5), display: 'flex', alignItems: 'center', gap: 18, paddingLeft: 20}}><Tx size={36}>工具 {i + 1}</Tx><div>{[250, 190].map((w) => <div key={w} style={{width: w, height: 10, borderRadius: 5, background: 'rgba(43,33,64,0.45)', margin: '9px 0'}} />)}</div></div>)}
          {sub(0, 2) >= 0 && TOOLS.map((t, i) => <B key={t} x={34 + (i % 2) * 270} y={150 + Math.floor(i / 2) * 210}><div style={{width: 250, height: 180, background: [S.sky, S.peach, S.lemon, S.mint][i], border: `6px solid ${S.ink}`, borderRadius: 28, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...slap(sub(0, 4) - i * 10, 0, 0, 1.3)}}><Tx size={t.length > 1 ? 50 : 84}>{t}</Tx></div>{sub(0, 4) - i * 10 < 0 && <div style={{position: 'absolute', left: 0, top: 0, width: 250, height: 180, border: `5px dashed ${S.grey}`, borderRadius: 28, boxSizing: 'border-box'}} />}</B>)}
        </CardP>
        <Pin x={796} y={940} anim={slap(f, 12, 4)}><Robot w={220} f={f} mood="ok" /></Pin>
      </>}
      {cost >= 0 && add < 0 && <>
        <CardP x={100} y={586} w={860} h={324} r={36} bg="#fff" anim={slap(cost, 0, -0.4, 1.12)}>
          <B x={34} y={22}><Tx size={42}>一开场要读的内容</Tx></B>
          <B x={34} y={100}><Tx size={38} style={{display: 'inline-block', width: 200}}>Pi</Tx></B><div style={{position: 'absolute', left: 290, top: 98, width: 46, height: 60, background: S.mint, border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} />
          <B x={34} y={206}><Tx size={36}>Claude Code</Tx></B><div style={{position: 'absolute', left: 290, top: 200, width: 46 + 414 * ease(sub(1, 1), 0, 30), height: 60, background: S.tomato, border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} />
          <B x={600} y={82}><Show g={sub(1, 1) - 20}><Tx size={64} color={DEEP}>10 倍多</Tx></Show></B>
        </CardP>
        {[['成功率', '差不多', S.mint, sub(1, 2)], ['平均花费', '更高', S.peach, sub(1, 3) - 26]].map(([a, v, c, g], i) => <React.Fragment key={a as string}><Slot x={100 + i * 440} y={936} w={420} h={300} r={36} f={cost} gone={g as number} dark><B x={0} y={112} w={410} style={{textAlign: 'center'}}><Tx size={46} color={S.greyDk}>{i ? '花费？' : '成功率？'}</Tx></B></Slot><CardP x={100 + i * 440} y={936} w={420} h={300} r={36} bg={c as string} anim={slap(g as number, 0, i ? 0.8 : -0.8, 1.2)}><B x={34} y={34}><Tx size={46}>{a}</Tx></B><B x={34} y={118}><Show g={i ? (g as number) : sub(1, 3)}><Tx size={84} color={i ? DEEP : S.ink}>{v}</Tx></Show></B><B x={34} y={236}><Tx size={30} w={800}>{i ? '约为 Pi 的 1.5 到 2 倍' : '同一批模型，编程测试'}</Tx></B></CardP></React.Fragment>)}
      </>}
      {add >= 0 && zip < 0 && <>
        <CardP x={100} y={586} w={860} h={300} r={36} bg="#fff" anim={slap(add, 0, -0.4, 1.12)}>
          <B x={34} y={22}><Pill bg={S.mint} size={38}>往后面加：前面的缓存还能用</Pill></B>
        </CardP>
        {['系统', '第 1 句', '第 2 句', '新的'].map((t, i) => <Pin key={t} x={227 + i * 202} y={762} r={18} anim={slap(add, 8 + (i === 3 ? 26 : i * 4), 0, 1.3)}><div style={{width: 184, height: 122, background: i === 3 ? S.yellow : S.mint, border: `6px solid ${S.ink}`, borderRadius: 18, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><Tx size={40}>{t}</Tx><Tx size={32} w={800}>{i === 3 ? '只算这个' : '已存好'}</Tx></div></Pin>)}
        {sub(2, 1) >= 0 && broke < 0 && [0, 1, 2].map((i) => <Arr key={i} x1={227 + 3 * 202} y1={832} x2={227 + i * 202} y2={832} bend={-0.1 - i * 0.02} p={ease(sub(2, 2), (2 - i) * 6, 14 + (2 - i) * 6)} w={9} color={S.tomato} />)}
        <Slot x={100} y={914} w={860} h={322} r={36} f={add} gone={broke} dark><B x={0} y={123} w={850} style={{textAlign: 'center'}}><Tx size={50} color={S.greyDk}>要是动了开头？</Tx></B></Slot>
        <CardP x={100} y={914} w={860} h={322} r={36} bg="#fff" anim={slap(broke, 0, 0.5, 1.15)}>
          <B x={34} y={22}><Pill bg={S.tomato} color="#fff" size={38}>动了开头：后面全部重算</Pill></B>
          <B x={34} y={254}><Show g={broke - 30}><Tx size={36} w={800}>比如把精确到秒的时间写在最前面</Tx></Show></B>
        </CardP>
        {broke >= 0 && ['10:32:07', '系统', '第 1 句', '第 2 句'].map((t, i) => <Pin key={t} x={227 + i * 202} y={1080} r={18} anim={slap(broke, 6, 0, 1.2)}><div style={{width: 184, height: 118, background: i === 0 ? S.yellow : broke > 18 + i * 8 ? S.peach : S.mint, border: `6px solid ${S.ink}`, borderRadius: 18, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>{i === 0 ? <Mo size={34}>{`10:32:${String(7 + Math.floor(broke / 30)).padStart(2, '0')}`}</Mo> : <Tx size={38}>{t}</Tx>}<Tx size={32} w={800} color={i && broke > 18 + i * 8 ? DEEP : S.ink}>{i === 0 ? '一直在变' : broke > 18 + i * 8 ? '重算' : '已存好'}</Tx></div></Pin>)}
      </>}
      {zip >= 0 && rlm < 0 && <>
        <CardP x={100} y={586} w={860} h={330} r={36} bg="#fff" anim={slap(zip, 0, -0.4, 1.12)}><B x={34} y={22}><Tx size={42}>长长的记录 → 一段摘要</Tx></B></CardP>
        {Array.from({length: 6}, (_, i) => { const k = ease(zip, 26, 54); return <div key={i} style={{position: 'absolute', left: lerp(140, 640, k), top: lerp(690 + i * 34, 760 + (i % 3) * 30, k), width: lerp([560, 640, 480, 600, 520, 420][i], 220 - (i % 3) * 30, k), height: 20, borderRadius: 10, background: i % 2 ? S.sky : S.greyDk, opacity: i > 2 ? 1 - k : 1}} />; })}
        <Pin x={750} y={790} r={22} anim={{opacity: ease(zip, 46, 56) * 0.999}} shadow={false}><div style={{width: 300, height: 150, border: `6px solid ${S.ink}`, borderRadius: 22, boxSizing: 'border-box'}} /></Pin>
        <ClawdAt x={300} y={800} s={190} anim={fade(slap(zip, 50, -4), 1)} />
        {[['留太多', '很快又满', S.sky, sub(3, 1), 0.95], ['丢太多', '关键要求可能没了', S.peach, sub(3, 2), 0.14]].map(([a, v, c, g, lv], i) => <React.Fragment key={a as string}><Slot x={100 + i * 440} y={942} w={420} h={294} r={36} f={zip} gone={g as number} dark /><CardP x={100 + i * 440} y={942} w={420} h={294} r={36} bg={c as string} anim={slap(g as number, 0, i ? 0.8 : -0.8, 1.2)}><B x={32} y={28}><Tx size={60}>{a}</Tx></B><B x={32} y={122}><Show g={(g as number) - 18}><Tx size={42} color={DEEP}>{v}</Tx></Show></B>{i === 1 && <div style={{position: 'absolute', left: 32, top: 192, width: 344, height: 64, background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 14, boxSizing: 'border-box', textAlign: 'center'}}><Tx size={38}>“动手前先问我”</Tx><div style={{position: 'absolute', left: 14, top: 24, height: 8, borderRadius: 4, background: S.tomato, width: 306 * ease(g as number, 20, 34)}} /></div>}{i === 0 && <div style={{position: 'absolute', left: 32, top: 204, width: 344, height: 46, border: `5px solid ${S.ink}`, borderRadius: 14, background: '#fff', boxSizing: 'border-box', overflow: 'hidden'}}><div style={{width: `${100 * (lv as number) * ease(g as number, 4, 26)}%`, height: '100%', background: i ? S.mint : S.tomato}} /></div>}</CardP></React.Fragment>)}
      </>}
      {rlm >= 0 && own < 0 && <>
        <CardP x={100} y={586} w={400} h={650} r={36} bg="#fff" anim={slap(rlm, 0, -0.6, 1.12)}><B x={30} y={24}><Tx size={42}>长文放在外面</Tx></B>
          {Array.from({length: 12}, (_, i) => { const on = sub(4, 2) >= 0 && Math.floor(sub(4, 2) / 5) % 12 === i && sub(4, 3) < 0; const pick = sub(4, 3) >= 0 && i === 6; return <div key={i} style={{position: 'absolute', left: 34, top: 104 + i * 43, width: i % 3 === 2 ? 250 : 318, height: 28, borderRadius: 14, background: pick ? S.tomato : on ? S.yellow : S.grey, border: `4px solid ${pick || on ? S.ink : 'transparent'}`, boxSizing: 'border-box', opacity: ease(rlm, 4 + i * 2, 10 + i * 2)}} />; })}
        </CardP>
        <Pin x={740} y={742} r={22} anim={slap(sub(4, 2), 0, 0.8)}><div style={{width: 430, background: '#221B33', border: `6px solid ${S.ink}`, borderRadius: 22, boxSizing: 'border-box', padding: '20px 24px'}}><Mo size={36} color="#7DF0B0">搜(长文, "价格")</Mo><br /><Mo size={36} color="#fff">读(第 7 段)</Mo></div></Pin>
        {sub(4, 2) < 0 && <Slot x={526} y={660} w={430} h={164} r={22} f={rlm} gone={sub(4, 2)} dark />}
        <ClawdAt x={740} y={1090} s={230} anim={slap(rlm, 8, 4)} pose={{eyes: 'left'}} />
        <Pin x={lerp(320, 730, ease(sub(4, 3), 4, 26))} y={lerp(960, 930, ease(sub(4, 3), 4, 26))} r={16} anim={slap(sub(4, 3), 0, 0)}><div style={{background: S.tomato, border: `6px solid ${S.ink}`, borderRadius: 16, padding: '8px 24px'}}><Tx size={40} color="#fff">只读这一段</Tx></div></Pin>
      </>}
      {own >= 0 && <>
        <CardP x={100} y={586} w={860} h={650} r={36} bg="#fff" anim={slap(own, 0, -0.4, 1.12)}><B x={34} y={26}><Tx size={44}>同一批任务，换着放法跑</Tx></B>
          {['全放进去', '只放需要的', '让它自己翻'].map((t, i) => <B key={t} x={34} y={124 + i * 116}><div style={{display: 'flex', alignItems: 'center', gap: 20}}><Tx size={42} style={{display: 'inline-block', width: 240}}>{t}</Tx>{Array.from({length: 5}, (_, k) => { const g = sub(5, 1) - i * 5 - k * 6; const ok = [[1, 0, 1, 0, 1], [1, 1, 0, 0, 1], [0, 1, 1, 1, 0]][i][k]; return <div key={k} style={{width: 78, height: 78, border: `5px ${g >= 0 ? 'solid' : 'dashed'} ${g >= 0 ? S.ink : S.grey}`, borderRadius: 18, boxSizing: 'border-box', background: g >= 0 ? (ok ? S.mint : S.peach) : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{g >= 0 && (ok ? <TickI s={42} c="#0E8F56" p={ease(g, 0, 8)} /> : <CrossI s={40} c={DEEP} p={ease(g, 0, 8)} />)}</div>; })}</div></B>)}
          <B x={34} y={540}><Tx size={34} w={800}>格子是示意：谁赢，跑过才知道</Tx></B>
        </CardP>
        <DotAt who="alfred" x={868} y={1140} w={150} f={f} anim={slap(own, 8, 5)} />
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ outro
export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const key = b[3];
  const nx = b[4];
  return (
    <Sheet id="cream" foot="资料：斯坦福 CS329Z 第 2 讲讲义，和它引用的论文、文章">
      <Head f={nx >= 0 ? nx : key >= 0 ? key : f} size={82}>{nx >= 0 ? '下一集：检索' : key >= 0 ? '做 Agent 的功夫' : '三个问题，都有答案了'}</Head>
      {[0, 1, 2].map((i) => <QCard key={i} i={i as 0 | 1 | 2} y={478 + i * 164} h={146} g={f - 2 - i * 5} a={i === 0 ? sub(0, 2) : i === 1 ? sub(1, 0) - 40 : sub(2, 0) - 34} />)}
      <Slot x={100} y={974} w={860} h={262} r={36} f={f - 10} gone={key >= 0 ? key : -1} />
      {key < 0 && <><ClawdAt x={300} y={1108} s={210} anim={slap(f, 10, -4)} hop /><MuseAt x={530} y={1100} w={170} anim={slap(f, 14, 2)} /><DotAt who="todd" x={760} y={1112} w={160} f={f} anim={slap(f, 18, 4)} /></>}
      {key >= 0 && nx < 0 && <><CardP x={100} y={974} w={860} h={262} r={36} bg={C.ctx} anim={slap(key, 0, -0.5, 1.15)}><B x={280} y={44}><Tx size={50}>每一步，</Tx></B><B x={280} y={122}><Show g={sub(3, 2)}><Tx size={66}>给模型看什么？</Tx></Show></B></CardP><ClawdAt x={228} y={1104} s={190} anim={slap(key, 6, -4)} pose={{eyes: 'right'}} /></>}
      {nx >= 0 && <><CardP x={100} y={974} w={860} h={262} r={36} bg={S.mint} anim={slap(nx, 0, 0.5, 1.15)}>
        {Array.from({length: 10}, (_, i) => { const hit = i === 2 || i === 6; const p = ease(sub(4, 2), 0, 14); return <div key={i} style={{position: 'absolute', left: 40 + (i % 5) * 92, top: 40 + Math.floor(i / 5) * 92 - (hit ? 10 * p : 0), width: 74, height: 78, background: hit && p > 0.3 ? S.yellow : '#fff', border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box', opacity: ease(sub(4, 1), i * 2, 6 + i * 2) * (hit ? 1 : 1 - 0.6 * p)}}>{[18, 34, 50].map((y) => <div key={y} style={{position: 'absolute', left: 11, top: y - 6, width: 40, height: 7, borderRadius: 4, background: S.greyDk}} />)}</div>; })}
      </CardP><Pin x={lerp(260, 640, 0.5 + 0.5 * Math.sin(nx / 22))} y={1104} anim={slap(nx, 6, 0)}><Magnifier s={130} /></Pin><DotAt who="alfred" x={846} y={1106} w={180} f={f} anim={slap(nx, 8, 5)} /></>}
      {b[5] >= 0 && <Confetti f={b[5]} />}
    </Sheet>
  );
};
void Dice;
