// 15 Mac · 16 DGX Spark · 17 建议一、二 · 18 建议三、四和收尾
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Arrow, At, B, Bar, bob, CardP, Check, clamp01, Clock, Confetti, count, CrossI, ease, Flag, GOLD, Gpu, grow, Head, Laptop, Lift, MacBox, Mo, Num, Phone, pick, Pill, PillP, Pin, Pow, QwenTile, Ram, Row, S, Server, shakeAt, Sheet, slap, Spark, Spec, Speed, Stream, TagP, TIER_C, TierHead, TIERS, Tx, useBeats, useSub} from './kit';

// ------------------------------------------------------------------ 15
export const Mac: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const gpu = sub(1, 2) >= 0;
  const long = b[2] >= 0;
  const p = ease(sub(2, 1), 0, 110);
  const W = 796;
  return (
    <Sheet id="mac">
      <TierHead tier={10} f={f} />
      <Lift p={ease(b[2], 0, 16)} dy={b[1] >= 0 ? 90 : 90 + 60 * (1 - ease(b[1], 0, 12))}>
      <CardP x={100} y={484} w={860} h={264 + 120 * ease(b[1], 0, 12)} anim={slap(sub(0, 0), 10, -0.6, 1.25)}>
        <B x={186} y={84} style={{opacity: 1 - ease(sub(0, 1), -5, 0)}}><Tx size={72}>先看统一内存</Tx></B>
        <Bar x={176} y={14} w={420} v={27.3} max={203} p={ease(sub(0, 1), 0, 20)} show="27" label="M4 Pro · 24GB" tags={<><Pill size={24}>短提示</Pill><Pill size={24}>没开投机</Pill></>} color={S.mint} h={46} />
        <Bar x={176} y={134} w={420} v={203} max={203} p={ease(sub(0, 2), 0, 30)} label="M5 Max · 128GB" tags={<><Pill size={24}>写代码</Pill><Spec size={24} /></>} color={S.tomato} h={46} />
        {b[1] >= 0 && <Bar x={176} y={254} w={420} v={gpu ? 10.7 + 27.4 * ease(sub(1, 2), 0, 24) : 10.7} max={203} dec={1} p={ease(sub(1, 1), 0, 16)} label="M1 Max · 32GB" tags={<><Pill size={24} bg={gpu ? S.mint : S.peach}>{gpu ? '专家全交给 GPU' : '专家放 CPU'}</Pill><Pill size={24}>没开投机</Pill></>} color={gpu ? S.sky : S.peach} h={46} />}
      </CardP>
      <Pin x={184} y={552} anim={slap(f, 16, -5)}><MacBox w={116} mood={long ? 'sad' : 'ok'} f={f} /></Pin>
      <Pin x={184} y={672} anim={slap(f, 22, 5)}><Laptop w={134} mood="cool" bg={S.lilac} f={f} /></Pin>
      <Pin x={184} y={794} anim={slap(sub(1, 0), 0, -4)}><Laptop w={134} mood={gpu ? 'happy' : 'sweat'} bg={S.sky} f={f} /></Pin>
      </Lift>
      {b[1] >= 0 && !long && <TagP x={540} y={1060} size={48} bg={S.yellow} anim={slap(sub(1, 3), 0, -1.5)}>先关掉占 22GB 的后台 Ollama</TagP>}
      {long && (
        <CardP x={100} y={904} w={860} h={330} bg="#FFF6E3" anim={slap(b[2], 8, 0.8, 1.25)}>
          <B x={32} y={18}><Tx size={42}>24GB 那台喂进 25.8 万 token</Tx></B>
          <B x={640} y={34} w={188} style={{textAlign: 'right', opacity: ease(sub(2, 1), 4, 12)}}><Tx size={24} w={800} color={S.greyDk}>标记位置为示意</Tx></B>
          <div style={{position: 'absolute', left: 32, top: 142, width: W, height: 42, boxSizing: 'border-box', borderRadius: 21, border: `5px solid ${S.ink}`, background: '#fff'}} />
          <div style={{position: 'absolute', left: 32, top: 142, width: Math.max(42, W * p), height: 42, boxSizing: 'border-box', borderRadius: 21, border: `5px solid ${S.ink}`, background: S.sky}} />
          {[0.22, 0.52, 0.82].map((q, i) => (
            <React.Fragment key={q}>
              <B x={32 + W * q - 10} y={82} style={slap(sub(2, 1), 4 + i * 5, 0)}><Flag s={50} bg={p > q ? S.tomato : S.grey} /></B>
              <B x={32 + W * q - 18} y={190}><CrossI s={44} p={ease(sub(2, 3), i * 7, i * 7 + 12)} /></B>
            </React.Fragment>
          ))}
          <B x={32} y={244} style={{opacity: ease(sub(2, 2), 0, 8)}}><Tx size={34}>读了 </Tx><Mo size={58}>{Math.floor((856 * p) / 60)}</Mo><Tx size={34}> 分 </Tx><Mo size={58}>{String(Math.floor((856 * p) % 60)).padStart(2, '0')}</Mo><Tx size={34}> 秒</Tx></B>
          <B x={440} y={250} style={slap(sub(2, 3), 10, 0)}><Pill bg={S.tomato} color="#fff" size={38}>3 个标记，找到 0 个</Pill></B>
        </CardP>
      )}
      <PillP x={796} y={1270} size={24}>GB = 统一内存 · 都是 4-bit</PillP>
    </Sheet>
  );
};

// ------------------------------------------------------------------ 16
export const SparkScene: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const C = [
    {t: '写代码', d: '关思考', v: 90, g: sub(0, 1), c: S.yellow},
    {t: '写散文', d: '关思考', v: 42, g: sub(0, 2), c: S.sky},
    {t: '换引擎', d: '开思考', v: 76, g: sub(0, 3), c: S.lilac},
  ];
  const many = b[1] >= 0;
  const run = sub(1, 3);
  return (
    <Sheet id="spark">
      <TierHead tier={11} f={f} />
      {C.map((d, i) => (
        <CardP key={d.t} x={100 + i * 294} y={many ? 484 : 760} w={272} h={many ? 260 : 420} bg={d.c} anim={slap(d.g, 0, [-1.5, 1, 1.5][i], 1.3)}>
          <B x={22} y={14}><Tx size={40}>{d.t}</Tx><Tx size={28} w={800} style={{marginLeft: 10, opacity: 0.75}}>{d.d}</Tx></B>
          <B x={22} y={72}><Mo size={many ? 104 : 140}>{count(d.g, 20, d.v)}</Mo></B>
          <B x={20} y={many ? 190 : 250}><Stream w={222} h={many ? 46 : 140} rate={d.v} f={d.g} cell={many ? 17 : 20} bg="#fff" color={S.tomato} /></B>
        </CardP>
      ))}
      {!many && <Pin x={540} y={606 + bob(f, 5)} anim={slap(f, 8, -3)}><Spark w={400} mood="cool" f={f} /></Pin>}
      {!many && <Pin x={842} y={560} r={22} anim={slap(sub(0, 1), 14, 5)}><Spec size={36} /></Pin>}
      {many && (
        <CardP x={100} y={790} w={860} h={446} bg="#FFF8E6" anim={slap(b[1], 0, 0.5, 1.25)}>
          <B x={30} y={12}><Row gap={16}><Tx size={40}>48 路合计</Tx><At g={sub(1, 1)}><Speed v={count(sub(1, 1), 26, 595)} size={92} color={S.tomato} /></At></Row></B>
          <B x={690} y={42} w={134} style={{textAlign: 'right', opacity: ease(sub(1, 1), 10, 18)}}><Spec size={30} /></B>
          {Array.from({length: 48}, (_, i) => {
            const on = i < 27;
            const k = on && run >= 0 ? ease(run, i * 0.6, i * 0.6 + 8) : 0;
            return (
              <svg key={i} width={50} height={50} viewBox="0 0 60 60" style={{position: 'absolute', left: 32 + (i % 12) * 67.5, top: 122 + Math.floor(i / 12) * 57, overflow: 'visible', opacity: ease(b[1], 8 + i * 0.4, 16 + i * 0.4), transform: k > 0.5 ? `translateY(${Math.sin(f / 5 + i) * 2}px)` : undefined}} strokeLinecap="round">
                <rect x="3" y="3" width="54" height="54" rx="14" fill={k > 0.5 ? GOLD : '#E4DFEE'} stroke={S.ink} strokeWidth="5" />
                {k > 0.5 ? <><circle cx="21" cy="26" r="4.6" fill={S.ink} /><circle cx="39" cy="26" r="4.6" fill={S.ink} /><path d="M20 37Q30 48 40 37" fill="none" stroke={S.ink} strokeWidth="5" /></> : <path d="M14 29Q20 34 26 29M34 29Q40 34 46 29" fill="none" stroke={S.greyDk} strokeWidth="4.5" />}
              </svg>
            );
          })}
          <B x={30} y={356}><Row gap={14}><span style={slap(run, 6, -1)}><Pill bg={GOLD} size={32}>同时最多跑 27 路</Pill></span><span style={slap(sub(1, 4), 0, 1)}><Pill size={32}>其余 21 路排队</Pill></span></Row></B>
          <B x={660} y={372} w={166} style={{textAlign: 'right', opacity: ease(sub(1, 2), 0, 8)}}><Tx size={30} w={800} color={S.greyDk}>配了 64 路</Tx></B>
        </CardP>
      )}
      <PillP x={836} y={1274} size={24}>tok/s · 都是 4-bit</PillP>
    </Sheet>
  );
};

// ------------------------------------------------------------------ 17
const Tip: React.FC<{n: number; y: number; f: number; children: React.ReactNode; bg?: string}> = ({n, y, f, children, bg = S.tomato}) => (
  <>
    <Pin x={156} y={y} r={60} anim={slap(f, 0, -8)}><Num n={n} s={108} bg={bg} /></Pin>
    <div style={{position: 'absolute', left: 240, top: y, width: 0, height: 0}}>
      <div style={{position: 'absolute', transform: 'translateY(-50%)'}}>
        <div style={{...slap(f, 4, -1), transformOrigin: 'left center', filter: 'drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 7px 5px rgba(43,33,64,0.28))'}}><Tx size={66} style={{display: 'block'}}>{children}</Tx></div>
      </div>
    </div>
  </>
);
export const TipsOne: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const land = sub(0, 2);
  const G = [sub(0, 0) - 36, sub(0, 1), sub(0, 1) - 16];
  const st = [{t: '显存', c: S.sky, I: <Gpu w={150} f={f} />}, {t: '内存', c: S.mint, I: <Ram w={150} />}, {t: '最长输入', c: S.peach, I: <Clock s={104} t={f / 90} />}];
  return (
    <Sheet id="ask">
      <Tip n={1} y={396} f={f}>先找到自己那一档</Tip>
      <Lift p={ease(b[1], 0, 16)} dy={120}>
      {st.map((d, i) => (
        <React.Fragment key={d.t}>
          <CardP x={100 + i * 300} y={486} w={260} h={186} bg={d.c} anim={slap(G[i], 0, [-1.5, 1, -1][i], 1.3)}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 248, height: 116, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{d.I}</div>
            <B x={0} y={118} w={248} style={{textAlign: 'center'}}><Tx size={42}>{d.t}</Tx></B>
          </CardP>
          {i < 2 && <div style={{position: 'absolute', left: 362 + i * 300, top: 562, opacity: ease(G[i + 1], 0, 6)}}><Arrow w={36} /></div>}
        </React.Fragment>
      ))}
      {TIERS.map((t, i) => {
        const on = i === 6 && land >= 20;
        const h = 30 + i * 9;
        return <div key={t} style={{position: 'absolute', left: 100 + i * 78.4, top: 834 - h * ease(land, i * 1.2, i * 1.2 + 10), width: 72, height: h * ease(land, i * 1.2, i * 1.2 + 10), boxSizing: 'border-box', border: land > i ? `4px solid ${S.ink}` : 'none', borderRadius: 14, background: on ? S.tomato : '#fff', opacity: clamp01(land - i)}} />;
      })}
      {land >= 20 && <Pin x={100 + 6 * 78.4 + 40} y={727 + bob(f, 3, 30)} anim={slap(land, 20, 4)}><Flag s={38} /></Pin>}
      </Lift>
      {b[1] >= 0 && (
        <>
          <Tip n={2} y={914} f={b[1] - 6}>能上 3-bit，别用 2-bit</Tip>
          <CardP x={100} y={994} w={860} h={238} anim={slap(sub(1, 2), 0, 0.6, 1.25)}>
            {Array.from({length: 100}, (_, i) => {
              const bad = i >= 85;
              const t = bad ? ease(sub(1, 3), i - 85, i - 75) : 0;
              return <div key={i} style={{position: 'absolute', left: 28 + (i % 20) * 23, top: 26 + Math.floor(i / 20) * 36, width: 18, height: 30, boxSizing: 'border-box', border: `3px solid ${S.ink}`, borderRadius: 5, background: t > 0.5 ? S.tomato : S.mint, opacity: ease(sub(1, 2), i * 0.25, i * 0.25 + 8), transform: t > 0.5 ? 'rotate(14deg)' : undefined}} />;
            })}
            <B x={518} y={2} style={{opacity: ease(sub(1, 3), 0, 8)}}><Mo size={108}>85</Mo><Mo size={62}>%</Mo></B>
            <B x={520} y={112} style={{opacity: ease(sub(1, 2), 0, 8)}}><Tx size={30} w={800} style={{display: 'block'}}>2-bit 对 8-bit</Tx><Tx size={36} style={{display: 'block'}}>首选词一样的比例</Tx><Tx size={23} w={700} color={S.greyDk}>UD-IQ2_M · WikiText-2</Tx></B>
          </CardP>
        </>
      )}
    </Sheet>
  );
};

// ------------------------------------------------------------------ 18
const DO = ['拿最长的输入真跑一遍', '看日志，专家在显卡上', '后台没有程序抢内存'];
export const TipsTwo: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  if (b[2] >= 0) {
    const bye = b[3] >= 0;
    const go = sub(2, 1);
    const cast = [<Server w={158} mood="happy" f={f} />, <Phone w={112} mood="happy" f={f + 20} />, <Laptop w={216} mood="happy" f={f + 9} />, <Gpu w={226} mood="happy" f={f} />, <MacBox w={184} mood="happy" f={f + 30} />, <Spark w={226} mood="cool" f={f} />];
    return (
      <Sheet id="cream" shake={shakeAt(f, [f - b[3] + 4], bye ? 7 : 0)}>
        <Head f={go >= 0 ? go : b[2]} size={78}>{go >= 0 ? '找到自己那一档' : '数据从哪来'}</Head>
        <Pin x={540} y={644} r={56} anim={bye ? {transform: `rotate(${Math.sin(f / 9) * 4}deg)`} : grow(b[2], 4, 0.4)}><QwenTile s={250} /></Pin>
        {cast.map((I, i) => <Pin key={i} x={[214, 236, 390, 860, 846, 690][i]} y={[600, 850, 1000, 590, 842, 1010][i] - Math.abs(Math.sin((f + i * 9) / 11)) * 14} anim={slap(b[2], 8 + i * 5, i % 2 ? 4 : -4)}>{I}</Pin>)}
        <TagP x={540} y={1142} size={bye ? 60 : 50} bg={bye ? S.yellow : '#fff'} anim={slap(bye ? b[3] : b[2], bye ? 0 : 30, -1.5)}>{bye ? '我是老潘，下期见' : go >= 0 ? '先跑起来' : '老潘实测和网络实测'}</TagP>
        <PillP x={540} y={1222} size={26} anim={slap(b[2], 40, 0.5)}>测法各不相同，别直接比快慢</PillP>
        {bye && <Confetti f={b[3]} n={34} />}
      </Sheet>
    );
  }
  return (
    <Sheet id="cream">
      <Tip n={3} y={396} f={f} bg={S.purple}>峰值不等于日常</Tip>
      <Lift p={ease(b[1], 0, 16)}>
      <CardP x={100} y={482} w={860} h={344} anim={slap(sub(0, 0), 8, -0.6, 1.25)}>
        <B x={28} y={20}><Row gap={14}><span style={slap(sub(0, 1), 0, -1)}><Pill bg={S.yellow} size={36}>开没开投机？</Pill></span><span style={slap(sub(0, 2), 0, 1)}><Pill bg={S.sky} size={36}>测的是不是代码？</Pill></span></Row></B>
        {[{t: '写代码', v: 90, c: S.tomato, g: sub(0, 0) - 14}, {t: '写散文', v: 42, c: S.sky, g: sub(0, 3)}].map((d, i) => (
          <React.Fragment key={d.t}>
            <B x={28} y={114 + i * 86} style={{opacity: ease(d.g, 0, 6)}}><Tx size={38}>{d.t}</Tx></B>
            <Bar x={160} y={106 + i * 86} w={490} v={d.v} max={90} p={ease(d.g, 0, 20)} color={d.c} h={64} size={60} unit="" />
          </React.Fragment>
        ))}
        <B x={28} y={286}><Tx size={26} w={800} color={S.greyDk}>同一台 DGX Spark，关思考，都开投机，tok/s</Tx></B>
      </CardP>
      </Lift>
      {b[1] >= 0 && (
        <>
          <Tip n={4} y={910} f={b[1] - 6} bg={S.green}>装好以后，自己测</Tip>
          {DO.map((t, i) => (
            <CardP key={t} x={100 + i * 14} y={988 + i * 84} w={820} h={74} r={24} bg={[S.lemon, S.mint, S.peach][i]} anim={slap(sub(1, i + 1), 0, i % 2 ? 0.8 : -0.8, 1.3)}>
              <B x={18} y={5}><Check s={52} p={ease(sub(1, i + 1), 8, 20)} /></B>
              <B x={92} y={8}><Tx size={40}>{t}</Tx></B>
            </CardP>
          ))}
        </>
      )}
    </Sheet>
  );
};
void pick; void Pow; void TIER_C;
