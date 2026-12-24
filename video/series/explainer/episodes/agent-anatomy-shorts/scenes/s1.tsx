// hook 开场 · origin 来历 · anatomy 五个部件 · loop 循环
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {
  Arr, Arrow, B, bob, Book, Bubble, Cabinet, CardP, ClawdAt, Counter, CrossI, DEEP, ease, EnvBox, EnvLink, Flow, GoBoard, Head, Mo, MuseAt, Num, PART, Pill, PillP, Pin, Pow, Ring3, Row, S, Shaker, shakeAt, Sheet, Show, slap, Slot, TagP, TickI, Tx, useBeats, useSub, Vase, Win, Brain, fade,
} from './kit';

// ------------------------------------------------------------------ hook
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const gone = ease(b[1], 0, 10);
  const ring = ease(b[1], 4, 34);
  const head = b[2] >= 0 ? '模型 + 这一圈 = Agent' : b[1] >= 0 ? '加上一圈，就能干活' : 'Agent 到底是什么？';
  return (
    <Sheet id="chat" shake={shakeAt(f, [f - sub(2, 1) + 26], 8)} foot="卡通角色只负责演示，不代表各家产品">
      <Head f={b[2] >= 0 ? b[2] : b[1] >= 0 ? b[1] : f} size={82}>{head}</Head>
      {gone < 1 && (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - gone, transform: `translateY(${-60 * gone}px) scale(${1 - 0.12 * gone})`, transformOrigin: '540px 760px'}}>
          <Pin x={540} y={800} r={26} anim={slap(f, 4, -0.8, 1.2)}>
            <Win w={840} h={620} title="聊天框" bg="#FFFDF6" />
          </Pin>
          <MuseAt x={824} y={1020} w={200} anim={slap(f, 12, 0)} />
          <Pin x={556} y={640} anim={slap(f, 18, 1)}><Bubble size={42} bg={S.peach} tail="br">帮我订张去上海的票</Bubble></Pin>
          <ClawdAt x={262} y={1010} s={210} anim={slap(f, 8, -2)} wave={16} />
          <Pin x={470} y={826} anim={slap(sub(0, 1), 0, -1.5)}><Bubble size={42} tail="bl">可以打开订票网站，然后……</Bubble></Pin>
          <TagP x={540} y={1180} size={44} bg="#fff" anim={slap(sub(0, 1), 20, 1.5)}>只会说，不会做</TagP>
        </div>
      )}
      {b[1] >= 0 && (
        <>
          <Ring3 cx={540} cy={790} R={238} p={ring} t={f / 96} />
          <ClawdAt x={540} y={800} s={250} anim={slap(b[1], 2, 0, 1.2)} hop={sub(1, 2) >= 0} />
          <TagP x={196} y={650} size={46} bg={PART.mem.c} anim={slap(sub(1, 1), 0, -5)}>记忆</TagP>
          <TagP x={884} y={650} size={46} bg={PART.tool.c} anim={slap(sub(1, 1), 16, 5)}>工具</TagP>
          {['查资料', '改文件', '订票'].map((t, i) => (
            <Pin key={t} x={270 + i * 270} y={1130} r={26} anim={fade(slap(sub(1, 2), i * 9, i % 2 ? 2 : -2), 1 - ease(b[2], 0, 8))}>
              <Pill size={36}><Row gap={10}><span>{t}</span><TickI s={34} p={ease(sub(1, 2), 8 + i * 9, 20 + i * 9)} /></Row></Pill>
            </Pin>
          ))}
          <TagP x={540} y={1106} size={72} bg={S.tomato} color="#fff" anim={slap(sub(2, 1), 26, -2, 1.9)}>Agent</TagP>
          <Pow x={540} y={1106} f={sub(2, 1) - 29} r0={200} r1={330} />
          <TagP x={360} y={1206} size={38} bg={S.yellow} anim={slap(sub(3, 0) - 30, 0, -2)}>五个部件</TagP>
          <TagP x={720} y={1206} size={38} bg={S.sky} anim={slap(sub(3, 1), 0, 2)}>一个循环</TagP>
        </>
      )}
    </Sheet>
  );
};

// ------------------------------------------------------------------ origin
const JOBS = ['写代码', '查资料', '订行程', '做表格'];
export const Origin: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const k = Math.max(0, sub(2, 1));
  const job = JOBS[Math.floor(k / 22) % 4];
  const head = b[3] >= 0 ? 'ReAct：推理也进循环' : b[2] >= 0 ? '大模型：换句话就换活' : b[1] >= 0 ? 'AlphaGo：只会下棋' : '先看它从哪儿来';
  return (
    <Sheet id="go">
      <Head f={b[3] >= 0 ? b[3] : b[2] >= 0 ? b[2] : b[1] >= 0 ? b[1] : f} size={74}>{head}</Head>
      <CardP x={100} y={472} w={860} h={262} bg="#fff" r={36} anim={slap(f, 4, -0.7, 1.2)}>
        <B x={216} y={20}><Tx size={32} w={800} color={S.greyDk}>教科书的定义</Tx></B>
      </CardP>
      <Pin x={196} y={606} anim={slap(f, 8, -6)}><Book w={140} t="1995" /></Pin>
      <Pin x={428} y={622} r={24} anim={slap(sub(0, 0), 14, 0)}><Pill bg={sub(0, 3) >= 0 ? S.tomato : S.yellow} color={sub(0, 3) >= 0 ? '#fff' : S.ink} size={46}>Agent</Pill></Pin>
      <Pin x={836} y={622} r={24} anim={slap(sub(0, 0), 22, 0)}><Pill bg={PART.env.c} size={46}>环境</Pill></Pin>
      <Arr x1={762} y1={600} x2={532} y2={600} bend={0.12} p={ease(sub(0, 1), 0, 14)} color={S.blue} />
      <Arr x1={532} y1={644} x2={762} y2={644} bend={0.12} p={ease(sub(0, 2), 0, 14)} color={S.tomato} />
      <B x={610} y={530}><Show g={sub(0, 1)}><Tx size={36} color={S.blue}>感知</Tx></Show></B>
      <B x={610} y={672}><Show g={sub(0, 2)}><Tx size={36} color={S.tomato}>行动</Tx></Show></B>

      <Slot x={100} y={758} w={418} h={262} r={36} f={f - 12} gone={b[1]} />
      <CardP x={100} y={758} w={418} h={262} bg="#fff" r={36} anim={slap(b[1], 0, 1, 1.25)}>
        <B x={206} y={34}><Tx size={36}>AlphaGo</Tx></B>
        <B x={206} y={90}><Tx size={28} w={800} color={S.greyDk}>强化学习</Tx></B>
        <B x={204} y={160}><Show g={sub(1, 2)}><Pill bg={S.peach} size={28}>只为下棋</Pill></Show></B>
      </CardP>
      <Pin x={200} y={890} anim={slap(b[1], 6, -4)}><GoBoard w={176} n={Math.min(14, 3 + Math.floor(Math.max(0, b[1]) / 11))} /></Pin>

      <Slot x={542} y={758} w={418} h={262} r={36} f={f - 16} gone={b[2]} />
      <CardP x={542} y={758} w={418} h={262} bg={S.lemon} r={36} anim={slap(b[2], 0, -1, 1.25)}>
        <B x={194} y={30}><Tx size={36}>大模型</Tx></B>
        <B x={194} y={92}><Show g={sub(2, 1)}><Pill size={32}>帮我{job}</Pill></Show></B>
        <B x={28} y={188}><Show g={sub(2, 2)}><Row gap={14}><Pill bg={PART.think.c} size={30}>会推理</Pill><Pill bg={PART.tool.c} size={30}>会用工具</Pill></Row></Show></B>
      </CardP>
      <Pin x={634} y={850} anim={slap(b[2], 6, -4)}><Brain w={130} f={f} /></Pin>

      <Slot x={100} y={1044} w={860} h={196} r={36} f={f - 20} gone={b[3]} />
      <CardP x={100} y={1044} w={860} h={196} bg="#fff" r={36} anim={slap(b[3], 0, 0.6, 1.25)}>
        <B x={30} y={22}><Tx size={30} w={800} color={S.greyDk}>2022 年的论文</Tx></B>
        <B x={30} y={76}><Mo size={92}><span style={{color: S.blue}}>Re</span><span style={{color: S.tomato}}>Act</span></Mo></B>
        <B x={356} y={56}><Show g={sub(3, 2)}><Row gap={16}>
          <div style={{textAlign: 'center'}}><Mo size={44} color={S.blue}>Reason</Mo><br /><Tx size={36}>推理</Tx></div><Tx size={54}>+</Tx>
          <div style={{textAlign: 'center'}}><Mo size={44} color={S.tomato}>Act</Mo><br /><Tx size={36}>行动</Tx></div>
        </Row></Show></B>
      </CardP>
      {sub(3, 1) >= 0 && <Pin x={868} y={1142 + bob(f, 3, 40)} anim={slap(sub(3, 1), 0, 0)}><svg width={128} height={128} viewBox="0 0 100 100" style={{display: 'block', transform: `rotate(${f * 3}deg)`}}><circle cx="50" cy="50" r="36" fill="none" stroke={S.ink} strokeWidth="16" /><circle cx="50" cy="50" r="36" fill="none" stroke={S.yellow} strokeWidth="8" strokeDasharray="60 15" /></svg></Pin>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ anatomy
const ROW_Y = 632;
const ROW_H = 122;
export const Anatomy: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const ids = ['model', 'think', 'tool', 'env', 'mem'] as const;
  const at = [sub(1, 0), sub(2, 0), sub(3, 0), sub(4, 0), sub(5, 0)];
  const fin = sub(5, 2) - 12;
  const sayAt = (i: number) => fin - 2 - i * 6;
  const body: React.ReactNode[] = [
    <Tx size={38} w={800}>每一步都由它决定</Tx>,
    <div><Tx size={36} w={800}>先想：</Tx><Show g={sub(2, 1)}><Tx size={36} w={800}>胡椒瓶多半在</Tx><Tx size={36} color={S.blue}>柜子</Tx></Show><Show g={sub(2, 2)}><Tx size={36} w={800}>或</Tx><Tx size={36} color={S.blue}>台面</Tx></Show><br /><Tx size={28} w={800} color={S.greyDk}>再决定怎么做</Tx></div>,
    <div><Tx size={36} w={800}>动手：</Tx><Show g={sub(3, 1)}><Tx size={36} w={800}>去 1 号柜子</Tx></Show><br /><Tx size={28} w={800} color={S.greyDk}>能做的每个动作，都算工具</Tx></div>,
    <div><Tx size={36} w={800}>反馈：</Tx><Show g={sub(4, 2)}><Tx size={36} w={800}>柜子上有花瓶</Tx></Show><br /><Show g={sub(4, 1)}><Tx size={30} w={800} color={sub(4, 2) >= 30 ? DEEP : S.greyDk}>{sub(4, 2) >= 30 ? '没有胡椒瓶' : '来自外面的世界'}</Tx></Show></div>,
    <div><Show g={sub(5, 1)}><Tx size={36} w={800}>想 → 做 → 看，每一步</Tx></Show><br /><Show g={sub(5, 2)}><Tx size={30} w={800} color={S.greyDk}>都留在记录里</Tx></Show></div>,
  ];
  return (
    <Sheet id="kitchen" foot="ReAct 论文里的 ALFWorld 文字游戏，译文有删减">
      <Head f={fin >= 0 ? fin : f} size={78}>{fin >= 0 ? '五个部件，齐了' : '拆开一段运行记录'}</Head>
      <CardP x={100} y={472} w={860} h={134} bg="#1E1736" r={30} anim={slap(f, 4, -0.5, 1.2)}>
        <B x={30} y={20}><Tx size={28} w={800} color="#B9AEDB">文字游戏 · 任务</Tx></B>
        <B x={30} y={64}><Show g={sub(0, 1)}><Tx size={40} color="#fff">找到胡椒瓶，</Tx></Show><Show g={sub(0, 2)}><Tx size={40} color={S.yellow}>放进抽屉</Tx></Show></B>
      </CardP>
      <Pin x={690} y={540} anim={slap(f, 26, -8)}><Shaker w={74} /></Pin>
      <Pin x={856} y={538} anim={slap(f, 34, 5)}><Cabinet w={124} drawer={0.5 + 0.5 * Math.sin(f / 14)} c={S.peach} /></Pin>
      {ids.map((id, i) => {
        const y = ROW_Y + i * ROW_H;
        const hot = fin >= 0 && sayAt(i) >= 0 ? 1 + 0.035 * Math.max(0, 1 - sayAt(i) / 14) : 1;
        return (
          <React.Fragment key={id}>
            <Slot x={100} y={y} w={860} h={108} r={26} f={f - 10 - i * 5} gone={at[i]}><B x={20} y={18}><Num n={i + 1} s={62} bg="#fff" color={S.greyDk} /></B></Slot>
            <div style={{position: 'absolute', inset: 0, transform: `scale(${hot})`, transformOrigin: `540px ${y + 54}px`}}>
              <CardP x={100} y={y} w={860} h={108} r={26} bg="#fff" anim={slap(at[i], 0, i % 2 ? 0.5 : -0.5, 1.2)}>
                <B x={0} y={0} w={262} h={108} style={{background: PART[id].c, borderRight: `6px solid ${S.ink}`}} />
                <B x={16} y={17}><Num n={i + 1} s={62} /></B>
                {id === 'env' ? <B x={96} y={3}><Tx size={46} style={{display: 'block'}}>环境</Tx><Tx size={27} w={800} style={{display: 'block', marginTop: -3, whiteSpace: 'nowrap'}}>在 Agent 外</Tx></B> : <B x={96} y={16}><Tx size={56}>{PART[id].t}</Tx></B>}
                <B x={286} y={0} h={96} style={{display: 'flex', alignItems: 'center'}}>{body[i]}</B>
              </CardP>
            </div>
          </React.Fragment>
        );
      })}
      <ClawdAt x={866} y={ROW_Y + 54} s={124} anim={slap(at[0], 8, 4)} />
      <Pin x={884} y={ROW_Y + 3 * ROW_H + 48} anim={slap(sub(4, 2), 4, 5)}><Vase w={68} /></Pin>
      <Pin x={812} y={ROW_Y + 3 * ROW_H + 56} anim={slap(sub(4, 2) - 30, 0, -8)}><CrossI s={60} p={ease(sub(4, 2) - 30, 2, 16)} /></Pin>
      <Pin x={884} y={ROW_Y + 2 * ROW_H + 54} anim={slap(sub(3, 1), 4, -3)}><Cabinet w={104} n="1" /></Pin>
      {sub(5, 1) >= 0 && <Pin x={880} y={ROW_Y + 4 * ROW_H + 54} r={10} anim={slap(sub(5, 1), 6, 3)}><div style={{width: 118, background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 10, padding: 9, boxSizing: 'border-box'}}>{[0, 1, 2, 3].map((i) => <div key={i} style={{height: 9, marginTop: i ? 7 : 0, borderRadius: 5, width: `${[90, 60, 80, 50][i] * ease(sub(5, 1), 10 + i * 9, 22 + i * 9)}%`, background: [S.sky, S.lilac, S.peach, S.sky][i]}} />)}</div></Pin>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ loop
const STORY = ['换地方找', '3 号台面找到', '拿起来', '放进抽屉'];
export const LoopS: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const at = [sub(1, 0), sub(1, 1), sub(1, 2), sub(1, 2) - 20];
  const head = b[3] >= 0 ? '换个环境，还是这张图' : b[2] >= 0 ? '什么时候停？' : '一个循环';
  // the token follows the words of the first line (想，做，看结果，再想), then keeps running
  const w = sub(0, 1);
  const turn = w < 0 ? 0 : w < 52 ? interpolate(w, [0, 14, 30, 52], [0, 1 / 3, 2 / 3, 1]) : 1 + (w - 52) / 84;
  const stop = b[2] >= 0 && b[3] < 0 && sub(2, 1) >= 0;
  return (
    <Sheet id="loop">
      <Head f={b[3] >= 0 ? b[3] : b[2] >= 0 ? b[2] : f} size={82}>{head}</Head>
      <EnvBox x={64} y={690} w={196} h={290} g={f - 8} />
      <Ring3 cx={560} cy={740} R={206} p={ease(f, 2, 26)} t={stop ? 0 : turn} size={136} labels={['想', '做', '看']} />
      <ClawdAt x={560} y={752} s={200} anim={slap(f, 6, 0)} hop={b[1] >= 0 && !stop} />
      <PillP x={162} y={690} size={34} bg={PART.env.c} anim={slap(f, 12, -2)}>环境</PillP>
      {b[3] < 32 ? (
        <>
          <Pin x={162} y={880} anim={slap(f, 14, 0)}><Counter w={158} n="3" /></Pin>
          <Pin x={162} y={806} anim={fade(slap(sub(1, 1), 4, -6), 1 - ease(sub(1, 2), 0, 8))}><Shaker w={56} /></Pin>
        </>
      ) : (
        <>
          <Pin x={162} y={788} anim={slap(b[3], 32, -1)}><div style={{width: 158, height: 104, background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 18, boxSizing: 'border-box', textAlign: 'center', paddingTop: 10}}><Tx size={32} style={{display: 'block'}}>代码库</Tx><Mo size={21} color={S.blue}>def add():</Mo></div></Pin>
          <Pin x={162} y={906} anim={slap(b[3], 52, 1)}><div style={{width: 158, height: 104, background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 18, boxSizing: 'border-box', textAlign: 'center', paddingTop: 10}}><Tx size={32} style={{display: 'block'}}>浏览器</Tx><div style={{width: 112, height: 20, borderRadius: 10, background: S.sky, border: `3px solid ${S.ink}`, boxSizing: 'border-box', margin: '9px auto 0'}} /></div></Pin>
        </>
      )}
      <EnvLink ax={738} ay={922} ex={162} ey={984} dip={1052} bx={262} by={842} lx={314} f={f} g={f - 24} />
      {b[2] < 0 && STORY.map((t, i) => (
        <React.Fragment key={t}>
          <Slot x={100 + i * 219} y={1052} w={203} h={176} r={26} f={f - 14 - i * 4} gone={at[i]} />
          <CardP x={100 + i * 219} y={1052} w={203} h={176} r={26} bg={i === 3 ? S.mint : '#fff'} anim={slap(at[i], 0, i % 2 ? 1.4 : -1.4, 1.3)}>
            <B x={0} y={14} w={191} h={92} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{[<Row gap={2} key="a"><Cabinet w={78} n="1" /><CrossI s={44} p={ease(at[0], 4, 18)} /></Row>, <Counter key="b" w={130} n="3" />, <Shaker key="c" w={60} />, <Cabinet key="d" w={104} drawer={ease(at[3], 6, 18) * (1 - ease(at[3], 26, 40))} />][i]}</B>
            <B x={0} y={116} w={191} style={{textAlign: 'center'}}><Tx size={i === 1 ? 27 : 32}>{t}</Tx></B>
          </CardP>
        </React.Fragment>
      ))}
      {b[2] >= 0 && b[3] < 0 && (
        <>
          <TagP x={310} y={1110} size={42} bg={S.mint} anim={slap(b[2], 0, -2)}>模型认为做完了</TagP>
          <TagP x={778} y={1110} size={42} bg={S.peach} anim={slap(b[2], 34, 2)}>步数用完了</TagP>
          <TagP x={540} y={1208} size={50} bg={S.tomato} color="#fff" anim={slap(sub(2, 1), 0, -1, 1.8)}>停</TagP>
        </>
      )}
      {b[3] >= 0 && (
        <>
          {(['model', 'think', 'tool', 'env', 'mem'] as const).map((id, i) => id === 'env' ? <EnvBox key={id} x={164 + i * 188 - 78} y={1092} w={156} h={78} g={b[3] - 24}><Tx size={46} style={{display: 'block', textAlign: 'center', marginTop: 4}}>环境</Tx></EnvBox> : <PillP key={id} x={164 + i * 188} y={1130} size={46} bg={PART[id].c} anim={slap(b[3], 6 + i * 6, i % 2 ? 3 : -3)}>{PART[id].t}</PillP>)}
        </>
      )}
    </Sheet>
  );
};
void Arrow; void Flow;
