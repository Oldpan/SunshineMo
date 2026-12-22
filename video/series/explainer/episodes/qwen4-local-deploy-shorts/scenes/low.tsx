// 7 纯 CPU · 8 长输入 · 9 手机 · 10 4GB 和 6GB
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Arrow, At, B, Bar, bob, CardP, Clock, count, CrossI, ease, Illus, Laptop, Lift, Mo, Phone, Pill, PillP, Pin, Row, S, Server, Sheet, slap, Spec, Speed, Stream, TagP, TickI, TierHead, Tx, useBeats, useSub, Zs} from './kit';

// ------------------------------------------------------------------ 7
export const Cpu: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const g0 = sub(0, 3);
  const g1 = sub(1, 1);
  return (
    <Sheet id="board">
      <TierHead tier={1} f={f} />
      <Lift p={ease(b[1], 0, 16)}>
      <CardP x={100} y={484} w={860} h={356} anim={slap(f, 10, -0.8, 1.25)}>
        <B x={262} y={18}><At g={g0}><Speed v="5.7–6.2" size={116} /></At></B>
        <B x={262} y={36} style={{opacity: ease(f, 14, 20) * (1 - ease(g0, -4, 0))}}><Tx size={84}>没有显卡</Tx></B>
        <B x={262} y={156}><Row><At g={sub(0, 1)}><Pill bg={S.mint}>9 vCPU 云服务器</Pill></At><At g={sub(0, 2)}><Pill bg={S.lemon}>内存不到 10GB</Pill></At><At g={g0}><Spec /></At></Row></B>
        <B x={26} y={228}><Stream w={796} h={96} rate={5.9} f={g0} cell={28} /></B>
      </CardP>
      <Pin x={224} y={582 + bob(f, 4)} anim={slap(f, 16, -5)}><Server w={170} mood="sweat" f={f} /></Pin>
      </Lift>
      {b[1] >= 0 && (
        <CardP x={100} y={872} w={860} h={336} bg="#F4FFFA" anim={slap(b[1], 8, 0.8, 1.25)}>
          <B x={28} y={14}><At g={g1}><Speed v="8.3" size={116} /></At></B>
          {g1 < 0 && <B x={28} y={14}><Tx size={110} color={S.greyDk}>？</Tx></B>}
          <B x={390} y={40}><Row><Pill bg={S.mint}>8 核至强</Pill><Pill bg={S.lemon}>16GB 内存</Pill><At g={g1}><Pill>2-bit</Pill></At></Row></B>
          <B x={390} y={96} style={{opacity: ease(sub(1, 3), 0, 8)}}><Tx size={38}>17 项代码测试全过</Tx></B>
          <Row gap={10} style={{position: 'absolute', left: 30, top: 162}}>{Array.from({length: 17}, (_, i) => <TickI key={i} s={37} p={ease(sub(1, 3), i * 1.6, i * 1.6 + 8)} />)}</Row>
          <B x={26} y={216}><Stream w={796} h={90} rate={8.3} f={g1} cell={28} color={S.green} /></B>
        </CardP>
      )}
      <PillP x={790} y={1274} size={24} anim={slap(g0, 10, 0)}>1 格 = 1 个 token，按真实速度</PillP>
    </Sheet>
  );
};

// ------------------------------------------------------------------ 8
const mmss = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
export const CpuWait: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const w0 = ease(sub(0, 1), 0, Math.max(30, sub(0, 1) - sub(0, 2)));
  const w1 = ease(sub(1, 1), 0, Math.max(30, sub(1, 1) - sub(1, 2)) + 6);
  const Wait: React.FC<{sec: number; full: number; a: string; c: string}> = ({sec, full, a, c}) => (
    <>
      <B x={26} y={22}><Clock s={170} t={(sec / 60) % 60 / 60 + 0.0001} hand={c} /></B>
      <B x={212} y={34}><Mo size={78} color={sec >= full ? c : S.ink}>{mmss(sec)}</Mo></B>
      <B x={216} y={128}><Tx size={32}>{sec >= full ? a : '还在等…'}</Tx></B>
    </>
  );
  return (
    <Sheet id="night">
      <TierHead tier={1} f={f} />
      <CardP x={100} y={486} w={510} h={282} bg="#FFF6E3" anim={slap(sub(0, 1), 0, -1.5, 1.3)}>
        <Wait sec={1092 * w0} full={1091} a="才出第一个字" c={S.tomato} />
        <B x={30} y={206}><Pill bg={S.lemon} size={30}>喂进 3.2 万 token</Pill></B>
      </CardP>
      {b[1] >= 0 && (
        <CardP x={450} y={800} w={510} h={282} bg="#EFE7FF" anim={slap(b[1], 0, 1.5, 1.3)}>
          <Wait sec={1770 * w1} full={1769} a="才出正文" c={S.purple} />
          <B x={30} y={206}><Pill bg={S.lilac} size={30}>一道画图题 · xhigh 思考</Pill></B>
        </CardP>
      )}
      <Pin x={b[1] >= 0 ? 258 : 540} y={(b[1] >= 0 ? 940 : 990) + bob(f, 5, 80)} anim={slap(f, 6, -4)}><Server w={b[1] >= 0 ? 210 : 270} mood="sleep" bg="#A9B7F0" f={f} /></Pin>
      <div style={{position: 'absolute', left: b[1] >= 0 ? 322 : 640, top: b[1] >= 0 ? 768 : 760}}><Zs size={62} f={f} /></div>
      {b[2] >= 0 && (
        <>
          <TagP x={318} y={1176} size={42} bg={S.yellow} anim={slap(sub(2, 1), 0, -2)}>输入 ≤ 1.6 万</TagP>
          <TagP x={742} y={1176} size={42} bg={S.mint} anim={slap(sub(2, 2), 0, 2)}>简单任务关掉思考</TagP>
        </>
      )}
    </Sheet>
  );
};

// ------------------------------------------------------------------ 9
const GUESS = ['今天', '天气', '很', '热'];
export const PhoneScene: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const g = sub(0, 3);
  return (
    <Sheet id="phone">
      <TierHead tier={2} f={f} />
      <Lift p={ease(b[1], 0, 16)} dy={110}>
      <Pin x={246} y={742 + bob(f, 4, 60)} r={52} anim={slap(f, 10, -3)}>
        <div style={{width: 276, height: 520, background: S.ink, borderRadius: 52, padding: 16, boxSizing: 'border-box'}}>
          <div style={{width: '100%', height: '100%', background: '#fff', borderRadius: 38, overflow: 'hidden', position: 'relative'}}>
            <div style={{position: 'absolute', left: 80, top: 12, width: 84, height: 18, borderRadius: 9, background: S.ink}} />
            <B x={10} y={44}><Stream w={224} h={284} rate={64.9} f={g} cell={18} color={S.pink} /></B>
            <div style={{position: 'absolute', left: 62, top: 344}}>
              <svg width={120} height={110} viewBox="-40 -25 80 70" strokeLinecap="round"><circle cx="-15" cy="0" r="4.8" fill={S.ink} /><circle cx="15" cy="0" r="4.8" fill={S.ink} /><ellipse cx="-26" cy="11" rx="6" ry="4" fill={S.pink} /><ellipse cx="26" cy="11" rx="6" ry="4" fill={S.pink} /><path d="M-10 11Q0 24 10 11Z" fill={S.tomato} stroke={S.ink} strokeWidth="4" strokeLinejoin="round" /></svg>
            </div>
          </div>
        </div>
      </Pin>
      <Pin x={682} y={578} r={36} anim={slap(sub(0, 1), 0, 1.5)}>
        <div style={{background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 36, padding: '8px 30px 20px'}}>
          {g < 0 && <Tx size={110} color={S.greyDk} style={{position: 'absolute', left: 30, top: 20}}>？</Tx>}<At g={g}><Speed v={g >= 0 ? count(g, 20, 64.9, 1) : '64.9'} size={132} /></At>
          <Row><Pill bg={S.pink}>16GB 骁龙旗舰</Pill><At g={sub(0, 2)}><Pill>2-bit</Pill></At><At g={sub(0, 2) - 14}><Spec /></At></Row>
        </div>
      </Pin>
      </Lift>
      {b[1] >= 0 && (
        <CardP x={424} y={712} w={536} h={290} bg="#FFF6D0" anim={slap(b[1], 8, -1, 1.25)}>
          <B x={24} y={16}><Pill bg={S.yellow} size={34}>投机解码</Pill></B>
          <B x={24} y={86} style={{opacity: ease(sub(1, 1), 0, 8)}}><Tx size={30} w={800}>小模型先猜</Tx></B>
          <B x={24} y={196} style={{opacity: ease(sub(1, 2), 0, 8)}}><Tx size={30} w={800}>大模型</Tx><Tx size={30} w={800} style={{display: 'block'}}>一次验完</Tx></B>
          {GUESS.map((t, i) => {
            const ok = i < 3;
            const v = sub(1, 2);
            return (
              <React.Fragment key={t}>
                <B x={194 + [0, 88, 176, 246][i]} y={76} style={slap(sub(1, 1), 4 + i * 6, i % 2 ? 3 : -3)}><div style={{background: v > 10 ? (ok ? S.mint : '#FFC9C4') : '#fff', border: `4px solid ${S.ink}`, borderRadius: 14, padding: '6px 11px'}}><Tx size={30}>{t}</Tx></div></B>
                <B x={194 + [20, 108, 187, 257][i]} y={204}>{ok ? <TickI s={46} p={ease(v, 8, 18)} /> : <CrossI s={42} p={ease(v, 12, 22)} />}</B>
              </React.Fragment>
            );
          })}
        </CardP>
      )}
      {b[2] >= 0 && (
        <CardP x={100} y={1036} w={860} h={186} bg="#fff" anim={slap(b[2], 0, 0.8, 1.25)}>
          <B x={28} y={26}><Tx size={40} style={{display: 'block'}}>llama.cpp 给骁龙 GPU 补优化</Tx></B>
          <B x={28} y={98}><Row><Pill>1-bit</Pill><Pill>短文本测试</Pill></Row></B>
          <B x={392} y={82} style={{opacity: ease(sub(2, 1), 0, 8)}}><Row gap={18}><Mo size={76} color={S.greyDk}>6</Mo><Arrow w={64} c={S.tomato} /><Speed v="22" size={92} color={S.tomato} /></Row></B>
        </CardP>
      )}
      <Illus />
    </Sheet>
  );
};

// ------------------------------------------------------------------ 10
export const Gb46: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const six = b[1] >= 0;
  const lv = sub(0, 1);
  const LV = [{t: '显存', c: S.tomato, w: 0.075}, {t: '内存', c: S.sky, w: 0.3}, {t: '固态硬盘', c: S.lilac, w: 0.625}];
  let acc = 0;
  return (
    <Sheet id="laptop">
      <TierHead tier={six ? 4 : 3} f={six ? b[1] : f} />
      <Lift p={ease(b[1], 0, 14)} dy={70}>
      <CardP x={100} y={480} w={860} h={six ? 288 : 420} anim={slap(f, 10, -0.8, 1.25)}>
        <B x={284} y={14}><At g={sub(0, 2)}><Speed v="5.2" size={112} /></At></B>
        <B x={284} y={32} style={{opacity: ease(f, 14, 20) * (1 - ease(sub(0, 2), -4, 0))}}><Tx size={84}>4GB 显存</Tx></B>
        <B x={284} y={148}><Row><At g={lv}><Pill bg={S.sky}>RTX 3050 笔记本</Pill></At><At g={lv - 20}><Pill>6-bit</Pill></At><span style={{opacity: ease(sub(0, 3), 0, 8)}}><Pill bg={S.tomato} color="#fff">上下文 1024</Pill></span></Row></B>
        {!six && <B x={28} y={222} style={{opacity: ease(lv, 0, 8)}}><Tx size={34}>51GB 的模型，分三级放</Tx></B>}
        {LV.map((d, i) => {
          const x = 28 + acc * 796;
          acc += d.w;
          return (
            <React.Fragment key={d.t}>
              <div style={{position: 'absolute', left: x, top: six ? 214 : 278, width: d.w * 796 * ease(lv, 6 + i * 8, 20 + i * 8), opacity: lv > 6 + i * 8 ? 1 : 0, height: 52, background: d.c, border: `4px solid ${S.ink}`, borderRadius: 10, boxSizing: 'border-box'}} />
              {!six && <B x={x + (i === 0 ? -2 : 6)} y={340} style={{opacity: ease(lv, 14 + i * 8, 24 + i * 8)}}><Tx size={30} w={800}>{d.t}</Tx></B>}
            </React.Fragment>
          );
        })}
      </CardP>
      <Pin x={242} y={574 + bob(f, 4)} anim={slap(f, 16, -5)}><Laptop w={210} mood="sweat" bg={S.lemon} f={f} /></Pin>
      </Lift>
      {!six && <TagP x={540} y={1070} size={56} bg={S.yellow} anim={slap(sub(0, 4), 0, -2)}>只能算能跑</TagP>}
      {six && (
        <CardP x={100} y={788} w={860} h={290} anim={slap(sub(1, 1), 0, 0.8, 1.25)}>
          <B x={284} y={16}><Row><Pill bg={S.mint}>RTX 2060 笔记本</Pill><Pill>2-bit</Pill></Row></B>
          <Bar x={284} y={66} w={300} v={30} max={30} p={ease(sub(1, 2), 0, 20)} show={<><Tx size={40}>约 </Tx>30</>} label="8K 上下文" color={S.green} h={42} size={46} />
          <Bar x={284} y={166} w={300} v={22} max={30} p={ease(sub(1, 3), 0, 20)} show="21–23" label="64K 上下文" color={S.sky} h={42} size={46} />
        </CardP>
      )}
      {six && <Pin x={242} y={924 + bob(f, 4, 50, 20)} anim={slap(sub(1, 1), 6, 5)}><Laptop w={210} mood={b[2] >= 0 ? 'sad' : 'happy'} bg={S.mint} f={f + 30} /></Pin>}
      {b[2] >= 0 && (
        <CardP x={100} y={1100} w={860} h={142} bg="#FFE1DE" anim={slap(sub(2, 0), 4, -0.8, 1.25)}>
          <B x={28} y={14}><Tx size={36}>好的，<span style={{color: S.tomato}}>{'好的，'.repeat(Math.max(1, Math.min(4, Math.floor((sub(2, 0) - 34) / 6))))}</span></Tx></B>
          <B x={28} y={76} style={{opacity: ease(sub(2, 1), 0, 8)}}><Mo size={38}>{'{"ok": true'}<span style={{color: S.tomato}}>,,</span></Mo></B>
          <B x={530} y={42} w={294} style={{textAlign: 'right'}}><Row gap={12} style={{justifyContent: 'flex-end'}}><At g={sub(2, 0) - 34}><Pill bg={S.tomato} color="#fff" size={34}>复读</Pill></At><span style={{opacity: ease(sub(2, 1), 0, 8)}}><Pill bg={S.tomato} color="#fff" size={34}>写错</Pill></span></Row></B>
        </CardP>
      )}
      <Illus />
    </Sheet>
  );
};
