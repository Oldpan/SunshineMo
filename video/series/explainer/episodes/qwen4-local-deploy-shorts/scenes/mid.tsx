// 11 两张 8GB 和 12GB · 12 16GB · 13 24GB · 14 32GB 和双卡
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Arrow, At, B, Bar, bob, CardP, count, ease, Gpu, Lift, LockI, Mo, Pill, PillP, Pin, Pow, Question, Row, S, shakeAt, Sheet, slap, Spec, Speed, Stream, TagP, TierHead, Tx, useBeats, useSub} from './kit';

// ------------------------------------------------------------------ 11
export const Gb812: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const tw = b[2] >= 0;
  const long = ease(sub(0, 2), 0, 20);
  const pull = ease(sub(1, 1), 0, 22);
  const lay = sub(1, 3);
  const T = [{t: '普通解码', v: 69, c: S.sky, g: sub(2, 1)}, {t: '开投机', v: 149, c: S.yellow, g: sub(2, 2)}, {t: '好猜的代码', v: 195, c: S.tomato, g: sub(2, 3)}];
  return (
    <Sheet id="dark">
      <TierHead tier={tw ? 6 : 5} f={tw ? b[2] : f} />
      {!tw && (
        <>
          <Lift p={ease(b[1], 0, 16)}>
          <CardP x={100} y={484} w={860} h={360} anim={slap(sub(0, 0), 8, -0.8, 1.25)}>
            <B x={476} y={18} style={{opacity: ease(sub(0, 1), 0, 6)}}><Speed v={long > 0 ? long > 0.98 ? <><Tx size={72}>约 </Tx>30</> : Math.round(47 - 17 * long) : count(sub(0, 1), 18, 47)} size={124} color={long > 0.5 ? S.tomato : S.ink} /></B>
            <B x={476} y={162}><Row><Pill bg={S.peach}>8GB + 8GB</Pill><Pill>3-bit</Pill></Row></B>
            <B x={26} y={228}><Stream w={796} h={98} rate={long > 0.5 ? 30 : 47} f={sub(0, 1)} cell={22} color={S.purple} /></B>
          </CardP>
          <Pin x={222} y={570 + bob(f, 4)} anim={slap(f, 10, -7)}><Gpu w={210} bg={S.peach} mood="happy" f={f} /></Pin>
          <Pin x={424} y={626 + bob(f, 4, 50, 25)} anim={slap(f, 18, 6)}><Gpu w={210} bg={S.lemon} mood="happy" f={f} /></Pin>
          {sub(0, 2) >= 0 && <PillP x={786} y={852} size={32} bg={S.tomato} color="#fff" anim={slap(sub(0, 2), 6, 2)}>输入到 10 万 token</PillP>}
          </Lift>
          {b[1] >= 0 && (
            <CardP x={100} y={904} w={860} h={330} bg="#FFF6E3" anim={slap(b[1], 8, 0.8, 1.25)}>
              <B x={28} y={20}><Tx size={36}>LM Studio 滑块</Tx></B>
              <div style={{position: 'absolute', left: 316, top: 34, width: 380, height: 18, borderRadius: 9, background: S.grey, border: `4px solid ${S.ink}`, boxSizing: 'border-box'}} />
              <div style={{position: 'absolute', left: 316, top: 34, width: 40 + 340 * pull, height: 18, borderRadius: 9, background: S.green, border: `4px solid ${S.ink}`, boxSizing: 'border-box'}} />
              <div style={{position: 'absolute', left: 316 + 340 * pull, top: 20, width: 46, height: 46, borderRadius: 23, background: '#fff', border: `5px solid ${S.ink}`, boxSizing: 'border-box'}} />
              <B x={722} y={20} style={{opacity: ease(sub(1, 1), 18, 26)}}><Tx size={36} color={S.green}>拉满</Tx></B>
              {Array.from({length: 41}, (_, i) => <div key={i} style={{position: 'absolute', left: 28 + i * 19.4, top: 100, width: 15, height: 84, boxSizing: 'border-box', border: `3px solid ${S.ink}`, borderRadius: 6, background: i < 8 && ease(lay, i * 2, i * 2 + 6) > 0.5 ? S.tomato : S.grey, opacity: ease(b[1], 4 + i * 0.5, 12 + i * 0.5)}} />)}
              <B x={28} y={214} style={{opacity: ease(lay, 0, 8)}}><Tx size={48}>日志：41 层，只有 </Tx><Mo size={76} color={S.tomato}>8</Mo><Tx size={48}> 层在显卡上</Tx></B>
            </CardP>
          )}
        </>
      )}
      {tw && (
        <>
          <Pin x={540} y={572 + 210 * (1 - ease(sub(2, 1), -8, 6)) + bob(f, 4)} anim={slap(b[2], 4, -3)}><Gpu w={300} bg={S.peach} mood={sub(2, 3) >= 0 ? 'cool' : sub(2, 2) >= 0 ? 'happy' : 'ok'} f={f} spin={f * (sub(2, 3) >= 0 ? 26 : sub(2, 2) >= 0 ? 18 : 9)} tag="3060" /></Pin>
          {T.map((d, i) => {
            const p = ease(d.g, 0, 18);
            const h = (d.v / 195) * 380 * p;
            const x = 110 + i * 292;
            return (
              <React.Fragment key={d.t}>
                {p > 0 && <div style={{position: 'absolute', left: x, top: 1150 - h, width: 256, height: h, background: d.c, border: `6px solid ${S.ink}`, borderRadius: 24, boxSizing: 'border-box', boxShadow: '0 0 0 4px #fff'}} />}
                {p > 0 && <B x={x} y={1150 - h + (i === 0 ? 14 : 24)} w={256} style={{textAlign: 'center'}}><Mo size={106} color={i === 2 ? '#fff' : S.ink}>{Math.round(d.v * p)}</Mo></B>}
                {i === 2 && p > 0.9 && <PillP x={x + 128} y={934} size={30} bg={S.yellow} anim={slap(d.g, 18, 2)}>投机 · 峰值</PillP>}
                <PillP x={x + 128} y={1190} size={36} bg="#fff" anim={slap(d.g, 4, i - 1)}>{d.t}</PillP>
              </React.Fragment>
            );
          })}
          <PillP x={900} y={1274} size={24}>tok/s</PillP>
        </>
      )}
    </Sheet>
  );
};

// ------------------------------------------------------------------ 12
export const Gb16: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const race = sub(1, 1);
  // both engines read the same input; 1 s of film = 27 s of waiting, so the gap is to scale
  const T = Math.max(0, race) / 30 * 27;
  const Lane: React.FC<{y: number; t: string; sec: number; c: string}> = ({y, t, sec, c}) => {
    const k = Math.min(1, T / sec);
    return (
      <>
        <B x={28} y={y + 8}><Tx size={36}>{t}</Tx></B>
        <div style={{position: 'absolute', left: 228, top: y, width: 598, height: 60, borderRadius: 18, border: `4px solid ${S.ink}`, boxSizing: 'border-box', background: '#F1EDFA'}} />
        <div style={{position: 'absolute', left: 228, top: y, width: race < 0 ? 0 : Math.max(18, (598 * sec * k) / 108), opacity: race < 0 ? 0 : 1, height: 60, borderRadius: 18, border: `4px solid ${S.ink}`, boxSizing: 'border-box', background: c}} />
        <B x={228 + Math.min(Math.max(18, (598 * sec * k) / 108) + 12, 430)} y={y + 4} style={{opacity: race < 0 ? 0 : 1}}><Mo size={46}>{Math.round(sec * k)}</Mo><Tx size={28} w={800}> 秒</Tx></B>
      </>
    );
  };
  return (
    <Sheet id="cream" shake={shakeAt(f, [f - sub(2, 0) + 4], 7)}>
      <TierHead tier={7} f={f} />
      <Lift p={ease(b[1], 0, 16)}>
      <CardP x={100} y={496} w={414} h={360} anim={slap(f, 10, -1.5, 1.3)}>
        <B x={24} y={96}><At g={sub(0, 2)}><Speed v="30" size={110} /></At></B>
        <B x={24} y={96} style={{opacity: 1 - ease(sub(0, 2), -4, 0)}}><Tx size={110} color={S.greyDk}>？</Tx></B>
        <B x={24} y={218}><Pill bg={S.sky}>Arc Pro B50 · 4-bit</Pill></B>
        <B x={22} y={268}><Stream w={360} h={70} rate={30} f={sub(0, 2)} cell={16} color={S.blue} /></B>
      </CardP>
      <Pin x={400} y={536 + bob(f, 4)} anim={slap(f, 18, 6)}><Gpu w={190} bg={S.sky} mood="ok" f={f} /></Pin>
      <CardP x={546} y={496} w={414} h={360} bg="#FFF6D0" anim={slap(f, 16, 1.5, 1.3)}>
        <B x={24} y={96}><At g={sub(0, 3)}><Speed v="300+" size={110} color={S.tomato} /></At></B>
        <B x={24} y={96} style={{opacity: 1 - ease(sub(0, 3), -4, 0)}}><Tx size={110} color={S.greyDk}>？</Tx></B>
        <B x={24} y={218}><Row><Pill bg={S.lemon}>RTX 5060 Ti</Pill><Pill>4-bit</Pill></Row></B>
        <B x={24} y={22} style={{opacity: ease(sub(0, 3), 24, 32)}}><Tx size={25} w={800} style={{display: 'block'}}>262K 上下文</Tx><Tx size={25} w={800}>约 215</Tx></B>
        <B x={22} y={268}><Stream w={360} h={70} rate={307} f={sub(0, 3)} cell={16} /></B>
      </CardP>
      <Pin x={846} y={536 + bob(f, 4, 50, 25)} anim={slap(f, 24, -6)}><Gpu w={190} bg={S.lemon} mood={sub(0, 4) >= 0 ? 'wow' : 'cool'} f={f} spin={f * 30} /></Pin>
      {sub(0, 4) >= 0 && <TagP x={752} y={872} size={38} bg={S.tomato} color="#fff" anim={slap(sub(0, 4), 0, -3)}>还没人独立复现</TagP>}
      </Lift>
      {b[1] >= 0 && (
        <CardP x={100} y={934} w={860} h={236} anim={slap(b[1], 8, 0.6, 1.2)}>
          <B x={28} y={16}><Row gap={12}><Tx size={34}>4070 Ti SUPER 读 22 万多 token，等首字</Tx><Pill>3-bit</Pill></Row></B>
          <Lane y={74} t="Strata" sec={45} c={S.mint} />
          <Lane y={150} t="LM Studio" sec={108} c={S.peach} />
        </CardP>
      )}
      {b[2] >= 0 && <TagP x={540} y={1208} size={48} bg={S.yellow} anim={slap(b[2], 0, -1.5)}>同一张卡，换引擎差出一倍多</TagP>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ 13
const Tank: React.FC<{x: number; name: string; gib: number; left: string; read: string; gen: string; c: string; note: string; ok: boolean; f: number; fr: number; fg: number; rot: number; fl?: number; fn?: number}> = ({x, name, gib, left, read, gen, c, note, ok, f, fr, fg, rot, fl = f - 20, fn = f}) => {
  const H = 330;
  const p = ease(f, 6, 30);
  const m: [string, string, number][] = [['每秒读入', read, fr], ['每秒生成', gen, fg]];
  return (
    <CardP x={x} y={484} w={418} h={610} bg="#fff" anim={slap(f, 0, rot, 1.3)}>
      <B x={24} y={16}><Mo size={54} color={ok ? '#0E8F5E' : S.tomato}>{name}</Mo></B>
      <div style={{position: 'absolute', left: 26, top: 96, width: 150, height: H, border: `6px solid ${S.ink}`, borderRadius: 22, boxSizing: 'border-box', background: '#F1EDFA', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: `${(gib / 24) * 100 * p}%`, background: c, borderTop: `5px solid ${S.ink}`, boxSizing: 'border-box'}} />
        <B x={0} y={(H - 12) / 2 + 40} w={138} style={{textAlign: 'center'}}><Mo size={56}>{gib}</Mo><Tx size={26} w={800} style={{display: 'block'}}>GiB</Tx></B>
      </div>
      <B x={196} y={92} style={{opacity: ease(fl, 0, 10)}}><Tx size={28} w={800} style={{display: 'block', opacity: 0.7}}>还剩约</Tx><Mo size={56} color={ok ? S.ink : S.tomato}>{left}</Mo><Tx size={26} w={800}> GiB</Tx></B>
      {m.map(([t, v, g], i) => <B key={t} x={196} y={204 + i * 112} style={{opacity: ease(g, 0, 8)}}><Tx size={28} w={800} style={{display: 'block', opacity: 0.7}}>{t}</Tx><Mo size={62}>{v}</Mo></B>)}
      <B x={24} y={450} w={360} style={{opacity: ease(fn, 0, 8)}}><div style={{background: ok ? S.mint : '#FFC9C4', border: `4px solid ${S.ink}`, borderRadius: 20, padding: '10px 0', textAlign: 'center'}}><Tx size={34}>{note}</Tx></div></B>
      <B x={24} y={530}><Row><Pill>4-bit</Pill><Pill>输入 12 万</Pill><Spec /></Row></B>
    </CardP>
  );
};
export const Gb24: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  return (
    <Sheet id="mint">
      <TierHead tier={8} f={f} />
      <Tank x={100} name="IQ4_XS" gib={19} left="4.9" read="7,101" gen="126" c={S.green} note="专家全在显卡里" ok f={sub(0, 2)} fr={sub(0, 3)} fg={sub(0, 4)} rot={-1} />
      {b[1] >= 0 && <Tank x={542} name="Q4_K_XL" gib={23} left="1.0" read="1,853" gen="89" c={S.peach} note="部分专家挪到内存" ok={false} f={b[1]} fr={sub(1, 3)} fg={sub(1, 3) - 10} fl={sub(1, 1)} fn={sub(1, 2)} rot={1} />}
      {b[1] < 0 && <Pin x={540 + 212 * ease(sub(0, 2), -12, 2)} y={740 + bob(f, 5)} anim={slap(sub(0, 0), 10, 5)}><Gpu w={330} bg={S.sky} mood="happy" f={f} tag="4090" /></Pin>}
      {b[2] >= 0 && <TagP x={540} y={1204} size={50} bg={S.yellow} anim={slap(b[2], 0, -2, 1.8)}>24GB 的卡，先选 IQ4_XS</TagP>}
      <Pow x={540} y={1200} f={b[2] - 3} r0={330} r1={480} n={12} />
      {b[1] >= 0 && <PillP x={540} y={1120} size={26} anim={slap(sub(1, 3), 6, 0)}>两套配置整体对比：KV 精度、微批大小也不同</PillP>}
      <PillP x={842} y={1274} size={24}>桶 = 24 GiB 显存</PillP>
    </Sheet>
  );
};

// ------------------------------------------------------------------ 14
export const Gb32: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  return (
    <Sheet id="dark">
      <TierHead tier={9} f={f} />
      <Lift p={ease(b[1], 0, 16)}>
      <CardP x={100} y={488} w={860} h={372} anim={slap(sub(0, 0), 8, -0.8, 1.25)}>
        <B x={300} y={14} style={{opacity: ease(sub(0, 2), 0, 6)}}><Mo size={132} color={S.tomato}>{count(sub(0, 2), 22, 689)}</Mo></B>
        <B x={304} y={164} style={{opacity: ease(sub(0, 2), 0, 6)}}><Pill bg={S.yellow} size={30}>开投机</Pill></B>
        <B x={26} y={186} style={slap(sub(0, 1), 0, -2)}><Pill bg={S.lemon} size={30}>低于 4-bit</Pill></B>
        <B x={590} y={42} style={{opacity: ease(sub(0, 3), 0, 6)}}><Mo size={104}>{count(sub(0, 3), 18, 493)}</Mo></B>
        <B x={594} y={164} style={{opacity: ease(sub(0, 3), 0, 6)}}><Pill size={30}>关掉投机</Pill></B>
        <B x={300} y={40} style={{opacity: ease(sub(0, 1), 0, 6) * (1 - ease(sub(0, 2), -4, 0))}}><Tx size={64}>量化后 24GB</Tx></B>
        <B x={26} y={234}><Stream w={796} h={104} rate={689} f={sub(0, 2)} cell={14} /></B>
      </CardP>
      <Pin x={238} y={580 + bob(f, 4)} anim={slap(sub(0, 0), 14, -6)}><Gpu w={236} bg={S.lilac} mood="cool" f={f} spin={f * 34} tag="5090" /></Pin>
      {sub(0, 4) >= 0 && (
        <Pin x={742} y={870} r={26} anim={slap(sub(0, 4), 0, 2)}>
          <div style={{background: '#FFE1DE', border: `5px solid ${S.ink}`, borderRadius: 26, padding: '6px 22px', display: 'flex', alignItems: 'center', gap: 14}}><LockI s={44} /><Tx size={34}>核心代码没开源</Tx></div>
        </Pin>
      )}
      </Lift>
      {b[1] >= 0 && (
        <CardP x={100} y={922} w={860} h={310} bg="#F3EEFF" anim={slap(b[1], 8, 0.8, 1.25)}>
          <B x={404} y={12}><Speed v={count(b[1], 20, 289)} size={104} /></B>
          <B x={404} y={136}><Row gap={8}><Pill bg={S.lilac} size={24}>两张 3090</Pill><Pill size={24}>4-bit</Pill><Pill size={24}>写代码</Pill><Spec size={24} /></Row></B>
          <B x={28} y={212} style={{opacity: ease(sub(1, 2), 0, 8)}}><Row gap={14}><Tx size={32}>两路总速度 升级前</Tx><Mo size={64} color={S.greyDk}>261</Mo><Arrow w={56} c={S.tomato} /><span style={{opacity: ease(sub(1, 3), 0, 8)}}><Tx size={32}>升级后 </Tx><Mo size={64} color={S.tomato}>233</Mo></span></Row></B>
          <B x={640} y={36} w={186} style={{textAlign: 'right', opacity: ease(sub(1, 1), 0, 8)}}><Tx size={26} w={800} style={{display: 'block'}}>单路升级前</Tx><Mo size={44} color={S.greyDk}>275</Mo></B>
        </CardP>
      )}
      {b[1] >= 0 && (
        <>
          <Pin x={214} y={990 + bob(f, 4)} anim={slap(b[1], 14, -6)}><Gpu w={186} bg={S.sky} mood={sub(1, 3) >= 0 ? 'sad' : 'happy'} f={f} /></Pin>
          <Pin x={378} y={1052 + bob(f, 4, 50, 25)} anim={slap(b[1], 20, 6)}><Gpu w={186} bg={S.mint} mood={sub(1, 3) >= 0 ? 'sad' : 'happy'} f={f} /></Pin>
          <Pin x={918} y={1186} anim={slap(sub(1, 4), 0, 8)}><Question s={96} /></Pin>
        </>
      )}
      <PillP x={900} y={1274} size={24}>tok/s</PillP>
    </Sheet>
  );
};
void Bar;
