// memory 窗口装不下 · kinds 三种记忆 · lost 删邮件 · tools 请求单 · call 一次调用
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  B, bob, Book, Bubble, Calendar, CardP, ClawdAt, clamp01, CrossI, DEEP, DotAt, ease, Envelope, fade, Flow, Head, lerp, Lock, Magnifier, Mo, MuseAt, Num, PART, Person, Pill, PillP, Pin, Robot, Row, S, shakeAt, Sheet, Show, slap, Slot, TagP, TickI, Trash, Tx, useBeats, useSub, Win, rng,
} from './kit';

// ------------------------------------------------------------------ memory
const LOG = ['想', '做', '看'] as const;
const LC = [PART.think.c, PART.tool.c, PART.env.c];
const LINES = [340, 260, 300, 380, 220, 320, 280, 360, 240];
export const Memory: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const g = Math.max(0, sub(1, 0));
  const RH = 62;
  const g1 = sub(2, 1) >= 0 ? g - sub(2, 1) : g; // the log stands still while the magnifier searches it
  const n = g1 < 56 ? g1 / 7 : 8 + (g1 - 56) / 13; // rows written so far: 8 fill the window, then the oldest are pushed out
  const over = Math.max(0, n - 8);
  const end = b[3];
  const fill = clamp01(n / 8);
  return (
    <Sheet id="window">
      <Head f={end >= 0 ? end : b[2] >= 0 ? b[2] : b[1] >= 0 ? b[1] : f} size={80}>{end >= 0 ? '另外存一份' : b[2] >= 0 ? '窗口再大，也装不下' : b[1] >= 0 ? '上下文窗口有上限' : '教训，存在哪儿？'}</Head>
      <Slot x={100} y={478} w={600} h={600} r={26} f={f} gone={b[1]} />
      <Pin x={400} y={778} r={26} anim={slap(b[1], 0, -0.6, 1.15)}>
        <Win w={600} h={600} title={sub(1, 1) >= 0 ? '上下文窗口：眼前的记忆' : '模型一次能读的内容'}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 50, bottom: 0, overflow: 'hidden'}}>
            {Array.from({length: 10}, (_, k) => {
              const i = Math.floor(over) + k;
              const y = 22 + (i - over) * RH;
              if (i >= n) return null;
              const hot = b[2] >= 0 && sub(2, 1) >= 0 && i % 9 === 4;
              return (
                <div key={i} style={{position: 'absolute', left: 24, top: y, display: 'flex', alignItems: 'center', gap: 16, opacity: clamp01((n - i) * 3)}}>
                  <div style={{width: 48, height: 48, borderRadius: 14, background: LC[i % 3], border: `4px solid ${S.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={26}>{LOG[i % 3]}</Tx></div>
                  <div style={{width: LINES[i % 9], height: 20, borderRadius: 10, background: hot ? S.tomato : S.grey}} />
                </div>
              );
            })}
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 60, background: 'linear-gradient(#fff, rgba(255,255,255,0))', opacity: clamp01(over)}} />
          </div>
        </Win>
      </Pin>
      {/* rows pushed out of the window */}
      {b[2] >= 0 && sub(2, 1) < 10 && [0, 1, 2, 3].map((k) => {
        const t = ((b[2] + k * 22) % 88) / 88;
        if (b[2] < (3 - k) * 22) return null;
        return <Pin key={k} x={lerp(660, 880, t)} y={520 + 520 * t * t} r={14} anim={{opacity: Math.sin(Math.min(1, t * 1.15) * Math.PI) * (1 - ease(sub(2, 1), 0, 9)), transform: `rotate(${20 + t * 60}deg)`}}><div style={{width: 130, height: 44, borderRadius: 14, background: LC[k % 3], border: `5px solid ${S.ink}`, boxSizing: 'border-box'}} /></Pin>;
      })}
      <DotAt who="todd" x={836} y={b[1] >= 0 ? 990 : 760} w={210} f={f} anim={slap(f, 6, 4)} />
      {b[1] < 0 && <>
        <Pin x={400} y={776} r={12} anim={slap(f, 10, -3)}><div style={{width: 470, background: S.lemon, border: `6px solid ${S.ink}`, borderRadius: 12, padding: '16px 24px 22px', boxSizing: 'border-box'}}><Tx size={32} color={DEEP} style={{display: 'block'}}>教训</Tx><Tx size={42} style={{display: 'block', marginTop: 8}}>平底锅不在 1 号灶台</Tx></div></Pin>
        <Pin x={838} y={600} anim={slap(f, 26, 2)}><Bubble size={38} tail="bl">我来保管</Bubble></Pin>
      </>}
      {b[1] >= 0 && b[2] < 0 && <Pin x={832} y={680} r={26} anim={slap(b[1], 10, 2)}>
        <div style={{position: 'relative', width: 150, height: 330, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 26, boxSizing: 'border-box', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${fill * 100}%`, background: fill > 0.98 ? S.tomato : S.mint}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center'}}><Tx size={36}>{fill > 0.98 ? '满了' : '已用'}</Tx></div>
        </div>
      </Pin>}
      {sub(2, 1) >= 0 && end < 0 && <>
        <Pin x={400 + Math.sin(sub(2, 1) / 13) * 170} y={800 + Math.cos(sub(2, 1) / 17) * 150} anim={slap(sub(2, 1), 0, 0)}><Magnifier s={150} /></Pin>
        <TagP x={400} y={990} size={46} bg={S.peach} anim={slap(sub(2, 2), 0, -2)}>关键的是哪条？</TagP>
      </>}
      {[['情景', S.sky], ['语义', S.lemon], ['程序性', S.mint]].map(([t, c], i) => (
        <React.Fragment key={t}>
          <Slot x={100 + i * 292} y={1112} w={276} h={124} r={26} f={f - 14 - i * 4} gone={sub(3, 1) - i * 6} />
          <CardP x={100 + i * 292} y={1112} w={276} h={124} r={26} bg={c} anim={slap(sub(3, 1) - i * 6, 0, i % 2 ? 2 : -2, 1.4)}>
            <B x={0} y={14} w={264} style={{textAlign: 'center'}}><Tx size={46}>{t}</Tx></B>
            <div style={{position: 'absolute', left: 92, top: 86, width: 80, height: 14, borderRadius: 7, background: S.ink}} />
          </CardP>
        </React.Fragment>
      ))}
    </Sheet>
  );
};

// ------------------------------------------------------------------ kinds
const Sword: React.FC<{w: number}> = ({w}) => <svg width={w} height={w} viewBox="0 0 100 100" style={{display: 'block', overflow: 'visible'}} shapeRendering="crispEdges">{[[70, 10], [60, 20], [50, 30], [40, 40], [80, 10], [70, 20], [60, 30], [50, 40]].map(([x, y], i) => <rect key={i} x={x} y={y} width="12" height="12" fill={i < 4 ? '#C9CEDA' : '#9AA2B5'} />)}<path d="M20 40H32V52H44V64H56V76H44V64H32V52H20Z" fill="#7A5230" /><rect x="20" y="66" width="14" height="14" fill="#7A5230" /><rect x="10" y="76" width="14" height="14" fill="#5B3B20" /></svg>;
export const Kinds: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const R = [
    {t: '情景', d: '存经历', c: S.sky, y: 472, g: b[0]},
    {t: '语义', d: '存知识', c: S.lemon, y: 660, g: b[1]},
    {t: '程序性', d: '存技能', c: S.mint, y: 848, g: b[2]},
  ];
  const M = [{t: '新不新', g: sub(3, 1), v: 0.9, c: S.sky}, {t: '重不重要', g: sub(3, 1) - 22, v: 0.62, c: S.peach}, {t: '相不相关', g: sub(3, 2), v: 0.8, c: S.lilac}];
  return (
    <Sheet id="shelf" foot="例子出自 CS329Z 第 1 讲讲义第 47–49 页；时间、分数和代码是示意">
      <Head f={b[3] >= 0 ? b[3] : f} size={82}>{b[3] >= 0 ? '用的时候，再挑回来' : '长期记忆分三种'}</Head>
      {R.map((r, i) => (
        <React.Fragment key={r.t}>
          <Slot x={100} y={r.y} w={860} h={172} r={32} f={f - i * 5} gone={r.g} />
          <CardP x={100} y={r.y} w={860} h={172} r={32} bg="#fff" anim={slap(r.g, 0, i % 2 ? 0.6 : -0.6, 1.2)}>
            <B x={0} y={0} w={232} h={172} style={{background: r.c, borderRight: `6px solid ${S.ink}`}} />
            <B x={0} y={32} w={232} style={{textAlign: 'center'}}><Tx size={50} style={{display: 'block'}}>{r.t}</Tx><Tx size={32} w={800}>{r.d}</Tx></B>
          </CardP>
        </React.Fragment>
      ))}
      {['周一', '周三', '周五'].map((d, i) => (
        <Pin key={d} x={434 + i * 156} y={558 + i * 3} r={16} anim={slap(sub(0, 1), i * 12, [-3, 2, -2][i])}>
          <div style={{width: 144, height: 124, background: '#FFFDF6', border: `5px solid ${S.ink}`, borderRadius: 16, boxSizing: 'border-box', textAlign: 'center', paddingTop: 8}}><Tx size={26} color={S.greyDk} style={{display: 'block'}}>{d}</Tx><Tx size={29} style={{display: 'block', marginTop: 4}}>读研究</Tx><Tx size={29} style={{display: 'block'}}>资料</Tx></div>
        </Pin>
      ))}
      <Pin x={888} y={566} anim={slap(sub(0, 2), 0, 5)}><Book w={84} t="研究" c={S.purple} /></Pin>
      <Pin x={430} y={746} anim={slap(sub(1, 1), 0, 0)}><svg width={96} height={76} viewBox="0 0 96 76" fill="none" stroke={S.ink} strokeLinecap="round" strokeWidth={8}><path d="M8 12L48 38M8 38H48M8 64L48 38M48 38H84M70 24L86 38L70 52" strokeLinejoin="round" /></svg></Pin>
      <TagP x={722} y={746} size={42} bg={S.lemon} anim={slap(sub(1, 2), 0, -1.5)}>这个人热衷研究</TagP>
      <Pin x={594} y={934} r={18} anim={slap(sub(2, 1), 0, -1)}><div style={{background: '#221B33', border: `5px solid ${S.ink}`, borderRadius: 18, padding: '14px 22px'}}><Mo size={30} color="#8DEFC3">def </Mo><Mo size={30} color="#fff">造石剑():</Mo><br /><Mo size={30} color="#B9AEDB">  挖石头 → 合成</Mo></div></Pin>
      <Pin x={864} y={912} anim={slap(sub(2, 2), 0, 6)}><Sword w={92} /></Pin>
      <B x={764} y={968} w={200} style={{textAlign: 'center'}}><Show g={sub(2, 2)}><Tx size={26} w={800} color={S.greyDk}>《我的世界》</Tx></Show></B>
      <Slot x={100} y={1040} w={860} h={200} r={32} f={f - 16} gone={b[3]} />
      <CardP x={100} y={1040} w={860} h={200} r={32} bg="#fff" anim={slap(b[3], 0, 0.5, 1.2)}>
        {M.map((m, i) => (
          <B key={m.t} x={210} y={18 + i * 57}><Row gap={16}><Tx size={34} style={{width: 150, display: 'inline-block', opacity: ease(m.g, 0, 6)}}>{m.t}</Tx>
            <div style={{width: 430, height: 36, borderRadius: 18, border: `5px solid ${S.ink}`, background: '#F1EDFA', boxSizing: 'border-box', overflow: 'hidden', opacity: 0.35 + 0.65 * ease(m.g, 0, 6)}}><div style={{width: `${m.v * 100 * ease(m.g, 4, 26)}%`, height: '100%', background: m.c}} /></div></Row></B>
        ))}
      </CardP>
      <DotAt who="todd" x={206} y={1144} w={156} f={f} anim={slap(b[3], 6, -5)} />
    </Sheet>
  );
};

// ------------------------------------------------------------------ lost
export const Lost: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const sq = ease(sub(1, 1), 0, 22);
  const drop = sub(1, 2);
  const del = b[2];
  const rule = b[3];
  const r = rng(5);
  const H = lerp(272, 168, sq);
  return (
    <Sheet id="mail" shake={shakeAt(f, [f - drop + 6, f - sub(2, 1) + 2], 8)}>
      <Head f={rule >= 0 ? rule : del >= 0 ? del : b[1] >= 0 ? b[1] : f} size={82} dark>{rule >= 0 ? '规则要用权限拦' : del >= 0 ? '开始成批删邮件' : b[1] >= 0 ? '压缩时丢了一句话' : '记丢了会怎样？'}</Head>
      {/* top: the person and the Agent */}
      <Pin x={190} y={592} anim={slap(f, 6, -2)}><Person w={170} f={f} alarm={del >= 0 && rule < 0} /></Pin>
      <PillP x={190} y={690} size={28} bg="#fff" anim={slap(f, 10, 0)}>用户</PillP>
      <Robot0 x={846} y={596} f={f} g={sub(0, 1)} mood={rule >= 0 ? 'ok' : del >= 0 ? 'busy' : drop >= 0 ? 'dizzy' : 'ok'} />
      <Pin x={512} y={548} anim={fade(slap(sub(0, 1), 0, -1), 1 - ease(del, 0, 6))}><Bubble size={36} tail="l">帮我整理邮箱</Bubble></Pin>
      <Pin x={512} y={640} anim={fade(slap(sub(0, 2), 0, 1), 1 - ease(del, 0, 6))}><Bubble size={36} bg={S.yellow} tail="l">动手之前先问我</Bubble></Pin>
      {rule >= 0 && <Pin x={520} y={590} anim={slap(sub(3, 1), 4, 1)}><Bubble size={44} tail="r">这些可以删吗？</Bubble></Pin>}
      {del >= 0 && rule < 0 && <Pin x={510} y={590} anim={slap(sub(2, 1), 0, -4, 1.8)}><Bubble size={70} bg={S.tomato} tail="l" style={{padding: '8px 40px'}}><span style={{color: '#fff'}}>停！停！</span></Bubble></Pin>}
      {/* middle: the conversation gets squeezed into a summary */}
      <Slot x={100} y={720} w={860} h={272} r={32} f={f - 8} gone={b[1]} dark />
      <CardP x={100} y={720} w={860} h={H} r={32} bg="#fff" anim={slap(b[1], 0, -0.5, 1.2)}>
        <B x={28} y={16}><Pill bg={sq > 0.5 ? S.mint : S.grey} size={30}>{sq > 0.5 ? '压缩后的摘要' : '全部对话'}</Pill></B>
        {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 30 + (i % 3) * 10 * sq, top: 86 + i * lerp(58, 26, sq), width: [560, 700, 480][i] * lerp(1, 0.72, sq), height: lerp(26, 14, sq), borderRadius: 13, background: S.grey}} />)}
      </CardP>
      <Pin x={lerp(320, 560, ease(drop, 0, 26))} y={lerp(910 - 34 * sq, 930, ease(drop, 0, 26))} r={16} anim={fade(drop >= 0 ? {transform: `rotate(${-1 + 9 * ease(drop, 0, 26)}deg)`} : slap(b[1], 6, -1), drop >= 0 && rule >= 0 ? 0 : 1)}>
        <Pill bg={S.yellow} size={34}>动手之前先问我</Pill>
      </Pin>
      <Pin x={806} y={934} anim={fade(slap(drop, 20, 5), rule >= 0 ? 0 : 1)}><CrossI s={74} p={ease(drop, 22, 36)} /></Pin>
      {b[1] >= 0 && sub(1, 1) < 0 && Array.from({length: 7}, (_, i) => { const x = 500 + r() * 420; const g = b[1] - i * 3; return <Pin key={i} x={x} y={lerp(560, 780 + r() * 150, ease(g, 0, 16))} anim={{opacity: clamp01(g / 4), transform: `rotate(${r() * 40 - 20}deg)`}}><Envelope w={92} /></Pin>; })}
      {/* bottom: deleting, then the gate */}
      <Slot x={100} y={1016} w={860} h={224} r={32} f={f - 12} gone={del} dark />
      <CardP x={100} y={1016} w={860} h={224} r={32} bg={rule >= 0 ? S.mint : S.peach} anim={slap(rule >= 0 ? rule : del, 0, 0.5, 1.2)}>
        {rule >= 0 && <>
          <B x={190} y={34}><Tx size={36} w={800} style={{opacity: 0.75}}>只写在对话里：会丢</Tx></B>
          <B x={190} y={98}><Show g={sub(3, 1)}><Tx size={52}>写成权限：拦得住</Tx></Show></B>
          <B x={190} y={168}><Show g={sub(3, 1) - 20}><Tx size={28} w={800}>删除前，必须有人点头</Tx></Show></B>
        </>}
      </CardP>
      {rule >= 0 ? <Pin x={196} y={1126} anim={slap(rule, 8, -5)}><Lock w={116} /></Pin> : del >= 0 && <>
        <Pin x={826} y={1118} anim={slap(del, 4, 3)}><Trash w={150} /></Pin>
        {[0, 1, 2, 3, 4].map((i) => { const t = ((del + i * 9) % 45) / 45; return <Pin key={i} x={lerp(180, 822, t)} y={1130 - Math.sin(t * Math.PI) * 74} anim={{opacity: del > 3 ? clamp01((1 - t) * 6) * clamp01(t * 8) : 0, transform: `rotate(${t * 200}deg) scale(${1 - 0.45 * t})`}}><Envelope w={96} /></Pin>; })}
      </>}
      <Tx size={26} w={700} color="rgba(255,255,255,0.8)" style={{position: 'absolute', left: 100, top: 1262, opacity: ease(f, 0, 10)}}>当事人自述，媒体未能独立核实</Tx>
    </Sheet>
  );
};
const Robot0: React.FC<{x: number; y: number; f: number; g: number; mood: 'ok' | 'busy' | 'dizzy'}> = ({x, y, f, g, mood}) => (
  <><Pin x={x} y={y + bob(f, 3, 44)} anim={slap(g, 0, 3)}><Robot w={176} f={f} mood={mood} /></Pin><PillP x={x} y={y + 98} size={28} bg="#fff" anim={slap(g, 6, 0)}>另一个 Agent</PillP></>
);

// ------------------------------------------------------------------ tools
export const Tools: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const two = b[1] >= 0;
  const t = sub(1, 1) >= 0 ? ease(sub(1, 1), 14, 40) : 0;
  return (
    <Sheet id="wrench">
      <Head f={two ? b[1] : f} size={82}>{two ? '模型只写请求单' : '光靠模型，不够用'}</Head>
      <CardP x={100} y={478} w={860} h={316} r={36} bg="#fff" anim={slap(f, 4, -0.6, 1.2)} />
      <ClawdAt x={258} y={650} s={230} anim={slap(f, 8, -3)} pose={{eyes: two ? 'open' : 'left'}} />
      <Pin x={560} y={618} anim={slap(sub(0, 1), 0, -5)}><Calendar w={170} /></Pin>
      <B x={476} y={716} w={168} style={{textAlign: 'center'}}><Show g={sub(0, 1)}><Tx size={34}>今天的事</Tx></Show></B>
      <Pin x={800} y={624} r={22} anim={slap(sub(0, 2), 0, 4)}><div style={{background: '#221B33', border: `6px solid ${S.ink}`, borderRadius: 22, padding: '20px 24px'}}><Mo size={38} color="#fff">347×286</Mo><br /><Mo size={38} color={S.yellow}>= ？</Mo></div></Pin>
      <B x={700} y={716} w={200} style={{textAlign: 'center'}}><Show g={sub(0, 2)}><Tx size={34}>算术</Tx></Show></B>

      <Slot x={100} y={830} w={860} h={402} r={36} f={f - 10} gone={b[1]} />
      <CardP x={100} y={830} w={860} h={402} r={36} bg={S.lilac} anim={slap(b[1], 0, 0.6, 1.2)}>
        <B x={36} y={24}><Tx size={36}>模型</Tx></B>
        <B x={610} y={24} w={210} style={{textAlign: 'right', opacity: ease(sub(1, 2), 0, 8)}}><Tx size={36}>执行的程序</Tx></B>
      </CardP>
      <ClawdAt x={234} y={1010} s={190} anim={slap(b[1], 6, 2)} />
      {b[1] >= 0 && sub(1, 1) < 0 && <Pin x={556} y={1010} anim={slap(b[1], 14, -2)}><Bubble size={40} tail="l">我自己动不了手</Bubble></Pin>}
      {sub(1, 1) >= 0 && <Flow d="M340 1016H730" f={f} c={S.ink} w={7} p={ease(sub(1, 1), 0, 10)} />}
      <Pin x={lerp(330, 536, t)} y={1012 - Math.sin(t * Math.PI) * 60} r={14} anim={slap(sub(1, 1), 0, -4)}>
        <div style={{width: 232, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 14, padding: '12px 18px 16px', boxSizing: 'border-box'}}><Tx size={34} color={S.tomato} style={{display: 'block'}}>请求单</Tx><Tx size={27} w={800} style={{display: 'block', marginTop: 6}}>用什么工具</Tx><Tx size={27} w={800} style={{display: 'block'}}>参数是什么</Tx></div>
      </Pin>
      <DotAt who="felipe" x={832} y={1012} w={176} f={f} anim={slap(sub(1, 2), 0, 5)} />
      <TagP x={734} y={1184} size={38} bg="#fff" anim={slap(sub(1, 2), 16, -1)}>真正动手的是它 ↑</TagP>
    </Sheet>
  );
};

// ------------------------------------------------------------------ call
const CY = 588;
const CH = 130;
export const Call: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const cur = b[5] >= 0 ? 9 : b[4] >= 0 ? 3 : b[3] >= 0 ? 2 : b[2] >= 0 ? 1 : b[1] >= 0 ? 0 : -1;
  const T = ['选工具', '填参数', '检查', '执行'];
  const C = [PART.tool.c, S.sky, S.lemon, S.mint];
  const body = [
    <Row gap={8} key="0">{['search', 'read_file', 'run'].map((n, i) => { const on = i === 1 && sub(1, 1) >= 20; return <div key={n} style={{transform: `scale(${on ? 1.08 : 1})`}}><Pill mono bg={on ? S.yellow : '#fff'} size={27} style={{opacity: i === 1 || sub(1, 1) < 20 ? 1 : 0.4}}>{n}</Pill></div>; })}</Row>,
    <Show key="1" g={sub(2, 1)}><Mo size={38}>{'{"path": '}<span style={{color: S.tomato}}>"test.py"</span>{'}'}</Mo></Show>,
    <Show key="2" g={sub(3, 1)}><Row gap={18}><Mo size={36}>path</Mo><Tx size={34}>要填文字，填对了</Tx><TickI s={48} p={ease(sub(3, 1), 10, 24)} /></Row></Show>,
    <Row key="3" gap={14}><Show g={sub(4, 1)}><div style={{border: `4px dashed ${S.ink}`, borderRadius: 16, padding: '6px 16px', background: '#F1EDFA'}}><Row gap={16}><Tx size={30} w={800}>沙盒</Tx><Mo size={29}>def add(a, b): …</Mo></Row></div></Show></Row>,
  ];
  return (
    <Sheet id="code">
      <Head f={b[5] >= 0 ? b[5] : f} size={82}>{b[5] >= 0 ? 'MCP：统一的接口' : '一次工具调用'}</Head>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.62 * ease(b[5], 0, 10)}}>
      <MuseAt x={186} y={516} w={140} anim={slap(f, 4, -2)} />
      <Pin x={576} y={516} anim={slap(sub(0, 0), 8, -0.8)}><Bubble size={42} tail="l"><Mo size={42}>test.py</Mo> 里写了什么？</Bubble></Pin>
      {T.map((t, i) => {
        const g = b[i + 1];
        const y = CY + i * CH;
        return (
          <React.Fragment key={t}>
            <Slot x={100} y={y} w={860} h={114} r={26} f={f - 8 - i * 5} gone={g}><B x={18} y={21}><Num n={i + 1} s={62} bg="#fff" color={S.greyDk} /></B></Slot>
            <CardP x={100} y={y} w={860} h={114} r={26} bg="#fff" anim={slap(g, 0, i % 2 ? 0.5 : -0.5, 1.2)}>
              <B x={0} y={0} w={270} h={114} style={{background: C[i], borderRight: `6px solid ${S.ink}`}} />
              <B x={16} y={20}><Num n={i + 1} s={62} bg={cur === i ? S.tomato : S.ink} /></B>
              <B x={92} y={22}><Tx size={t.length > 2 ? 52 : 58}>{t}</Tx></B>
              <B x={296} y={0} h={102} style={{display: 'flex', alignItems: 'center'}}>{body[i]}</B>
            </CardP>
          </React.Fragment>
        );
      })}
      <ClawdAt x={900} y={CY + 56} s={112} anim={slap(b[1], 8, 4)} />
      <ClawdAt x={900} y={CY + CH + 56} s={112} anim={slap(b[2], 8, 4)} />
      <DotAt who="alfred" x={896} y={CY + 2 * CH + 56} w={104} f={f} anim={slap(b[3], 6, 5)} />
      <DotAt who="felipe" x={896} y={CY + 3 * CH + 56} w={104} f={f + 20} anim={slap(b[4], 6, -5)} />
      </div>
      {sub(4, 2) >= 0 && b[5] < 0 && <>
        <Flow d={`M72 ${CY + 3 * CH + 57}Q36 ${CY + 3 * CH + 57} 36 ${CY + 3 * CH + 10}V${CY + 90}Q36 ${CY + 57} 78 ${CY + 57}`} f={f} p={ease(sub(4, 2), 0, 8)} />
        <svg width={40} height={44} viewBox="0 0 40 44" style={{position: 'absolute', left: 72, top: CY + 35, opacity: ease(sub(4, 2), 4, 10)}}><path d="M5 5L35 22L5 39Z" fill={S.tomato} stroke="#fff" strokeWidth={4} strokeLinejoin="round" /></svg>
        <TagP x={530} y={1172} size={44} bg={S.mint} anim={slap(sub(4, 2), 4, -1.5)}>内容送回给模型，继续循环</TagP>
      </>}
      {b[5] >= 0 && (
        <CardP x={100} y={1112} w={860} h={132} r={28} bg="#fff" anim={slap(b[5], 0, 0.5, 1.2)}>
          <svg width={848} height={120} style={{position: 'absolute', left: 0, top: 0}} fill="none" strokeLinecap="round">
            {[24, 60, 96].flatMap((y1, i) => [24, 60, 96].map((y2, j) => { const m = ease(sub(5, 1), 0, 18); return <path key={`${i}${j}`} d={`M196 ${y1}C${lerp(330, 340, m)} ${y1} ${lerp(400, 344, m)} ${lerp(y2, 60, m)} ${lerp(650, 372, m)} ${lerp(y2, 60, m)}`} stroke={m > 0.5 ? S.ink : S.tomato} strokeWidth={5} opacity={0.85} />; }))}
            {[24, 60, 96].map((y2) => <path key={y2} d={`M484 60C540 60 560 ${y2} 650 ${y2}`} stroke={S.ink} strokeWidth={5} opacity={ease(sub(5, 1), 4, 18)} />)}
          </svg>
          {[24, 60, 96].map((y, i) => <React.Fragment key={y}><div style={{position: 'absolute', left: 176, top: y - 13, width: 26, height: 26, borderRadius: 8, background: [S.sky, S.yellow, S.pink][i], border: `4px solid ${S.ink}`, boxSizing: 'border-box'}} /><div style={{position: 'absolute', left: 640, top: y - 13, width: 26, height: 26, borderRadius: 26, background: S.lilac, border: `4px solid ${S.ink}`, boxSizing: 'border-box'}} /></React.Fragment>)}
          <B x={34} y={38}><Tx size={36}>AI 应用</Tx></B><B x={690} y={38}><Tx size={36}>各种工具</Tx></B>
          <div style={{position: 'absolute', left: 428, top: 60, transform: `translate(-50%,-50%) scale(${ease(sub(5, 1), 0, 12)})`}}><Pill bg={S.tomato} color="#fff" size={44}>MCP</Pill></div>
        </CardP>
      )}
    </Sheet>
  );
};
void PillP;
