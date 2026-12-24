// why 为什么先想 · remote 遥控器题 · errors 错在哪 · reflect 复盘
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  B, bob, Bubble, Cabinet, CardP, ClawdAt, clamp01, CrossI, DEEP, DotAt, ease, fade, Head, Keyboard, Lift, Magnifier, Mo, Note, PART, Pill, PillP, Pin, Pow, Remote, Row, S, Salt, shakeAt, Sheet, Show, slap, Slot, Soy, Stove, TagP, TickI, Tx, useBeats, useSub,
} from './kit';

// ------------------------------------------------------------------ why
export const Why: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const open = ease(b[2], 0, 14);
  const y3 = 716 + 262 * open;
  const warn = b[4];
  return (
    <Sheet id="sauce" foot="例子出自斯坦福 CS329Z 第 1 讲讲义第 34 页">
      <Head f={warn >= 0 ? warn : b[2] >= 0 ? b[2] : f} size={80}>{warn >= 0 ? '留个心眼' : b[2] >= 0 ? '补上想法，就看懂了' : '动手前，为什么要先想？'}</Head>
      <Lift p={open} dy={150}>
      {b[1] < 12 && <>
        <ClawdAt x={330} y={860} s={300} anim={fade(slap(f, 4, -4), 1 - ease(b[1], 0, 8))} pose={{eyes: f % 60 < 30 ? 'left' : 'right'}} />
        <Pin x={730} y={760} anim={fade(slap(f, 12, 3), 1 - ease(b[1], 0, 8))}><Bubble size={54} tail="l">先动手？先想？</Bubble></Pin>
      </>}
      {b[1] >= 0 && <Slot x={100} y={478} w={860} h={196} r={36} f={f} gone={b[1]} />}
      <CardP x={100} y={478} w={860} h={196} r={36} bg="#fff" anim={slap(b[1], 0, -0.8, 1.2)}>
        <B x={30} y={24}><Pill bg={PART.env.c} size={34}>看到</Pill></B>
        <B x={30} y={94}><Show g={sub(1, 1)}><Tx size={56}>盐用完了</Tx></Show></B>
      </CardP>
      <Pin x={610} y={576} anim={slap(sub(1, 1), 0, -10)}><Salt w={96} /></Pin>
      <ClawdAt x={816} y={578} s={210} anim={slap(b[1], 6, 3)} flip />

      {b[1] >= 0 && <Slot x={100} y={716} w={860} h={150} r={36} f={b[1]} gone={sub(1, 1) - 20} />}
      <CardP x={100} y={716} w={860} h={238} r={36} bg={S.sky} anim={fade(slap(b[2], 4, 0.6, 1.15), open)}>
        <B x={30} y={22}><Pill size={34}>想</Pill></B>
        <B x={128} y={24}><Show g={sub(2, 1)}><Tx size={42}>菜要有咸味</Tx></Show></B>
        <B x={128} y={88}><Show g={sub(2, 1) - 26}><Tx size={42}>没盐，可以换</Tx><Tx size={42} color={DEEP}>酱油</Tx></Show></B>
        <B x={128} y={152}><Show g={sub(2, 2)}><Tx size={42}>酱油在</Tx><Tx size={42} color={DEEP}>右边柜子</Tx><Tx size={42}>里</Tx></Show></B>
      </CardP>
      <Pin x={680} y={836} anim={slap(sub(2, 1), 28, -6)}><Soy w={84} /></Pin>
      <Pin x={836} y={842} anim={slap(sub(2, 2), 2, 4)}><Cabinet w={156} /></Pin>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${y3 - 716}px)`}}>
        <CardP x={100} y={716} w={860} h={150} r={36} bg="#fff" anim={slap(sub(1, 1) - 20, 0, 0.8, 1.2)}>
          <B x={30} y={44}><Pill bg={PART.tool.c} size={34}>做</Pill></B>
          <B x={128} y={34}><Tx size={56}>向右转</Tx></B>
        </CardP>
        <Pin x={560 + bob(f, 12, 26)} y={792} anim={slap(sub(1, 1) - 20, 6, 0)}><svg width={150} height={84} viewBox="0 0 150 84"><path d="M8 28H88V8L142 42L88 76V56H8Z" fill={S.tomato} stroke={S.ink} strokeWidth="6" strokeLinejoin="round" /></svg></Pin>
        <Pin x={832} y={794} anim={fade(slap(sub(1, 2), 0, 6, 1.9), 1 - open)}><Tx size={92} color={S.tomato}>？？</Tx></Pin>
        <Pin x={842} y={794} anim={slap(b[2], 60, -4)}><TickI s={70} p={ease(b[2], 62, 76)} /></Pin>
      </div>
      </Lift>
      {b[3] >= 0 && warn < 0 && (
        <>
          <TagP x={312} y={1196} size={38} bg={S.lemon} anim={slap(sub(3, 1), 0, -1.5)}>换道菜，照样能用</TagP>
          <TagP x={756} y={1196} size={38} bg={S.mint} anim={slap(sub(3, 2), 0, 1.5)}>人看得懂为什么</TagP>
        </>
      )}
      {warn >= 0 && (
        <TagP x={530} y={1196} size={42} bg={S.tomato} color="#fff" anim={slap(sub(4, 0), 26, -1.2)}>理由只能参考{sub(4, 1) >= 0 ? '，未必是真实想法' : ''}</TagP>
      )}
    </Sheet>
  );
};

// ------------------------------------------------------------------ remote
export const RemoteS: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const lie = b[5] >= 0 && b[6] < 0;
  const Step: React.FC<{g: number; q: string; a: React.ReactNode; ok?: boolean}> = ({g, q, a, ok}) => (
    <Row gap={12} style={{opacity: ease(g, 0, 6), transform: `translateX(${-24 * (1 - ease(g, 0, 10))}px)`}}>
      <Pill bg={S.lilac} size={27}>搜</Pill><Mo size={29}>{q}</Mo><Tx size={30}>→</Tx><Tx size={30} color={ok ? S.blue : DEEP}>{a}</Tx>
    </Row>
  );
  return (
    <Sheet id="remote" foot="ReAct 论文图 1，模型是 PaLM-540B，译文有删减；角色只负责演示">
      <Head f={b[6] >= 0 ? b[6] : f} size={82}>{b[6] >= 0 ? 'ReAct：边想边查' : '光想，够不够？'}</Head>
      <CardP x={100} y={472} w={860} h={204} r={34} bg="#fff" anim={slap(f, 4, -0.6, 1.2)}>
        <B x={30} y={22}><Pill bg={S.yellow} size={30}>一道题</Pill></B>
        <B x={170} y={24}><Show g={sub(1, 1)}><Tx size={34}>Apple Remote 遥控器</Tx></Show></B>
        <B x={30} y={84}><Show g={sub(2, 0)}><Tx size={40}>它最初要控制的那个程序，</Tx></Show></B>
        <B x={30} y={138}><Show g={sub(2, 1)}><Tx size={40} color={S.tomato}>还有什么设备能控制？</Tx></Show></B>
      </CardP>
      <Pin x={874} y={572 + bob(f, 4, 50)} anim={slap(b[1], 0, 14)}><Remote w={76} /></Pin>

      <Slot x={100} y={692} w={860} h={84} r={28} f={f - 10} gone={b[3]} />
      <CardP x={100} y={692} w={860} h={84} r={28} bg="#fff" anim={slap(b[3], 0, 0.6, 1.2)}>
        <B x={22} y={12}><Pill size={32}>直接答</Pill></B>
        <B x={204} y={14}><Show g={b[3] - 34}><Tx size={40}>iPod</Tx></Show></B>
      </CardP>
      <Pin x={894} y={734} anim={slap(b[3], 52, 6)}><CrossI s={58} p={ease(b[3], 54, 66)} /></Pin>

      <Slot x={100} y={792} w={860} h={136} r={28} f={f - 14} gone={b[4]} />
      <CardP x={100} y={792} w={860} h={136} r={28} bg={S.sky} anim={slap(b[4], 0, -0.6, 1.2)}>
        <B x={22} y={18}><Pill size={32}>光想</Pill></B>
        <B x={204} y={18}><Show g={sub(4, 1)}><Tx size={36}>它控制的是 </Tx><Tx size={36} style={{textDecoration: sub(4, 2) >= 0 ? `line-through ${S.tomato} 6px` : undefined}}>Apple TV</Tx></Show></B>
        <B x={204} y={72}><Show g={sub(4, 1) - 16}><Tx size={30} w={800}>→ iPhone、iPad、iPod Touch</Tx></Show></B>
      </CardP>
      <Pin x={894} y={860} anim={slap(sub(4, 2), 0, -6)}><CrossI s={66} p={ease(sub(4, 2), 2, 14)} /></Pin>

      <Slot x={100} y={944} w={860} h={298} r={28} f={f - 18} gone={b[6]} />
      <ClawdAt x={258} y={1096} s={210} anim={fade(slap(f, 10, -3), 1 - ease(b[6], 0, 6))} wave={lie ? 9 : undefined} pose={lie ? undefined : {eyes: f % 80 < 40 ? 'left' : 'right'}} />
      {b[5] < 0 && b[2] >= 0 && <Pin x={640} y={1090} anim={slap(b[2], 10, 2)}><Bubble size={42} tail="l">先找程序，再找设备</Bubble></Pin>}
      {b[2] < 0 && <Pin x={640} y={1090} anim={slap(f, 16, 2)}><Bubble size={46} tail="l">我光想就行？</Bubble></Pin>}
      {lie && (
        <>
          <Pin x={640} y={1050} anim={slap(b[5], 6, 1)}><Bubble size={38} tail="l">第一步……第二步……所以！</Bubble></Pin>
          <TagP x={650} y={1166} size={40} bg={S.tomato} color="#fff" anim={slap(sub(5, 1), 0, -2)}>更容易骗过人</TagP>
        </>
      )}
      <CardP x={100} y={944} w={860} h={298} r={28} bg="#fff" anim={slap(b[6], 0, 0.5, 1.2)}>
        <B x={24} y={14}><Show g={b[6] - 8}><Row gap={12}><Pill bg={S.sky} size={27}>想</Pill><Tx size={30}>先查它控制的是哪个程序</Tx></Row></Show></B>
        <B x={520} y={14}><Pill bg={S.mint} size={32}>边想边查</Pill></B>
        <B x={24} y={66}><Step g={sub(6, 1)} q="Apple Remote" a={<Show g={sub(6, 2)}>Front Row</Show>} ok /></B>
        <B x={24} y={118}><Step g={b[7]} q="Front Row" a={<Show g={b[7] - 34}>没找到</Show>} /></B>
        <B x={424} y={118}><Show g={sub(7, 1)}><Row gap={12}><Pill bg={S.sky} size={27}>想</Pill><Tx size={30}>换个关键词</Tx></Row></Show></B>
        <B x={24} y={170}><Step g={sub(7, 1) - 14} q="Front Row (software)" a={<Show g={sub(7, 1) - 36}>查到了</Show>} ok /></B>
        <B x={24} y={222}><Show g={b[8]}><Row gap={12}><Pill bg={S.mint} size={27}>答</Pill><Tx size={36}>键盘上的功能键</Tx></Row></Show></B>
      </CardP>
      <Pin x={876} y={1030 + bob(f, 5, 34)} anim={slap(sub(6, 1), 4, 8)}><Magnifier s={104} /></Pin>
      <Pin x={760} y={1188} anim={slap(b[8], 24, -3)}><Keyboard w={136} hot /></Pin>
      <Pin x={896} y={1190} anim={slap(b[8], 34, 4)}><TickI s={72} p={ease(b[8], 36, 50)} /></Pin>
    </Sheet>
  );
};

// ------------------------------------------------------------------ errors
const PAIR = [
  {t: '光想不查', c: S.sky},
  {t: '边想边查', c: S.mint},
];
const EBar: React.FC<{x: number; y: number; v: number; g: number; t: string; c: string; hot?: boolean; on?: boolean}> = ({x, y, v, g, t, c, hot, on}) => {
  const p = ease(g, 0, 22);
  if (g < 0) return ( // the empty track says a number is coming
    <div style={{position: 'absolute', inset: 0, opacity: on ? 1 : 0.45}}>
      <B x={x} y={y + 3}><Pill bg={c} size={30}>{t}</Pill></B>
      <div style={{position: 'absolute', left: x + 178, top: y, width: 448, height: 58, background: '#EEF0F6', border: `4px dashed ${S.grey}`, borderRadius: 12, boxSizing: 'border-box'}} />
      <B x={x + 196} y={y + 1}><Mo size={46} color={S.greyDk}>?%</Mo></B>
    </div>
  );
  return (
    <>
      <B x={x} y={y + 3}><Pill bg={c} size={30}>{t}</Pill></B>
      <div style={{position: 'absolute', left: x + 178, top: y, width: Math.max(8, v * 8 * p), height: 58, background: c, border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} />
      <B x={x + 194 + Math.max(8, v * 8 * p)} y={y - 2}><Mo size={56} color={hot ? S.tomato : S.ink}>{Math.round(v * p)}%</Mo></B>
    </>
  );
};
export const Errors: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const end = b[5];
  const S3 = [
    {t: '光想不查', v: 29.4, g: sub(4, 1), c: S.sky},
    {t: '边想边查', v: 27.4, g: sub(4, 1), c: S.mint},
    {t: '两种结合', v: 35.1, g: sub(4, 2), c: S.yellow},
  ];
  return (
    <Sheet id="dark">
      <Head f={end >= 0 ? end : f} size={80} dark>{end >= 0 ? '循环的好处和代价' : '答错的题，错在哪里？'}</Head>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.55 * ease(b[4], 0, 10) * (1 - ease(end, 0, 8))}}>
      <CardP x={100} y={470} w={860} h={236} r={34} anim={slap(f, 6, -0.6, 1.2)}>
        <B x={586} y={22}><Tx size={28} w={800} color={S.greyDk}>占答错题的比例</Tx></B>
        <B x={28} y={16}><Tx size={42}>幻觉</Tx><Show g={sub(1, 2)}><Tx size={30} w={800} color={S.greyDk}>　编造事实</Tx></Show></B>
        <EBar x={28} y={84} v={56} g={sub(1, 1)} {...PAIR[0]} hot on />
        <EBar x={28} y={154} v={0} g={sub(2, 1)} {...PAIR[1]} on={b[2] >= 0 || b[1] < 0} />
      </CardP>
      <CardP x={100} y={728} w={860} h={236} r={34} anim={slap(f, 12, 0.6, 1.2)}>
        <B x={28} y={16}><Tx size={42}>推理出错</Tx></B>
        <B x={446} y={22}><Tx size={28} w={800} color={S.greyDk}>占答错题的比例</Tx></B>
        <EBar x={28} y={84} v={16} g={sub(3, 1)} {...PAIR[0]} />
        <EBar x={28} y={154} v={47} g={sub(3, 0) - 56} {...PAIR[1]} hot />
      </CardP>
      <DotAt who="alfred" x={880} y={792} w={136} f={f} anim={slap(f, 16, 6)} />
      </div>
      <Slot x={100} y={986} w={860} h={256} r={34} f={f - 14} gone={b[4]} dark><B x={26} y={20}><Tx size={28} w={700} color="rgba(255,255,255,0.85)">其余答错的题：</Tx><br /><Tx size={28} w={700} color="rgba(255,255,255,0.85)">没搜到有用资料，或答案没对上标准写法</Tx></B></Slot>
      <CardP x={100} y={986} w={860} h={256} r={34} anim={fade(slap(b[4], 0, -0.5, 1.2), 1 - ease(end, 0, 10))}>
        <B x={28} y={14}><Tx size={36}>总分</Tx><Tx size={28} w={800} color={S.greyDk}>　整套题（HotpotQA）答对的比例</Tx></B>
        {S3.map((d, i) => {
          const p = ease(d.g, i === 0 ? 10 : 0, i === 0 ? 26 : 16);
          return (
            <React.Fragment key={d.t}>
              <B x={28 + i * 272} y={84}><Tx size={30}>{d.t}</Tx></B>
              <B x={28 + i * 272} y={122} style={{opacity: clamp01(p * 3)}}><Mo size={56} color={i === 2 ? S.tomato : S.ink}>{(d.v * p).toFixed(1)}%</Mo></B>
              <div style={{position: 'absolute', left: 28 + i * 272, top: 194, width: d.v * 6.6 * p, height: 28, borderRadius: 9, background: d.c, border: `4px solid ${S.ink}`, boxSizing: 'border-box', opacity: clamp01(p * 3)}} />
            </React.Fragment>
          );
        })}
      </CardP>
      <Note g={end >= 0 ? end : b[4]} dark>{end >= 0 ? '数字出自 ReAct 论文表 1、表 2' : '结合 = ReAct + 多次推理投票；只比论文里的提示方法'}</Note>
      {end >= 0 && (
        <>
          <TagP x={530} y={1056} size={56} bg={S.mint} anim={slap(end, 10, -1.5, 1.7)}>用新信息减少瞎编</TagP>
          <TagP x={530} y={1182} size={52} bg={S.peach} anim={slap(sub(5, 1), 0, 1.5, 1.7)}>不保证每一步都想对</TagP>
          <Pow x={530} y={1056} f={end - 12} r0={320} r1={480} color="#fff" n={14} />
        </>
      )}
    </Sheet>
  );
};

// ------------------------------------------------------------------ reflect
export const Reflect: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const end = b[2];
  return (
    <Sheet id="note" shake={shakeAt(f, [f - sub(1, 1) + 4], 7)} foot="平底锅的例子出自 Reflexion 论文图 1">
      <Head f={end >= 0 ? end : f} size={82}>{end >= 0 ? '改的是文字，不是模型' : '做错了？让它复盘'}</Head>
      {/* first try */}
      <Slot x={100} y={478} w={418} h={270} r={34} f={f} gone={b[1]} />
      <CardP x={100} y={478} w={418} h={270} r={34} bg="#fff" anim={slap(b[1], 0, -1.4, 1.25)}><B x={24} y={18}><Tx size={36}>第一次</Tx></B></CardP>
      <Pin x={282} y={656} anim={slap(b[1], 6, 0)}><Stove w={196} n="1 号" /></Pin>
      <Pin x={446} y={536} anim={slap(sub(1, 1), 0, 6)}><CrossI s={70} p={ease(sub(1, 1), 2, 14)} /></Pin>
      <PillP x={302} y={588} size={30} bg={S.peach} anim={slap(sub(1, 1), 4, -4)}>锅不在</PillP>
      {/* second try */}
      <Slot x={542} y={478} w={418} h={270} r={34} f={f - 4} gone={sub(1, 2)} />
      <CardP x={542} y={478} w={418} h={270} r={34} bg={S.mint} anim={slap(sub(1, 2), 0, 1.4, 1.25)}><B x={24} y={18}><Tx size={36}>第二次</Tx></B></CardP>
      <Pin x={738} y={648} anim={slap(sub(1, 2), 8, 0)}><Stove w={196} n="2 号" pan /></Pin>
      <Pin x={890} y={536} anim={slap(sub(1, 2), 26, 4)}><TickI s={70} p={ease(sub(1, 2), 28, 42)} /></Pin>
      {/* the lesson */}
      <Pin x={620} y={918} r={12} anim={slap(sub(0, 1), 0, 1.6, 1.3)}>
        <div style={{position: 'relative', width: 620, height: 250, background: S.lemon, border: `6px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}}>
          <B x={26} y={18}><Tx size={32} color={DEEP}>教训</Tx></B>
          {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 26, right: 26, top: 118 + i * 58, height: 3, background: 'rgba(43,33,64,0.22)'}} />)}
          <B x={26} y={62}><Show g={sub(1, 1) - 26}><Tx size={40}>平底锅不在 1 号灶台</Tx></Show></B>
          <B x={26} y={120}><Show g={sub(1, 2)}><Tx size={40}>下次去 2 号找</Tx></Show></B>
        </div>
      </Pin>
      <ClawdAt x={204} y={940} s={210} anim={slap(f, 8, -4)} hop={sub(1, 2) >= 0} pose={{eyes: sub(1, 1) >= 0 && sub(1, 2) < 0 ? 'closed' : 'open'}} />
      {b[0] >= 0 && end < 0 && <TagP x={530} y={1150} size={44} bg="#fff" anim={slap(sub(0, 1), 32, -1.5)}>带着教训，再试一次</TagP>}
      {end >= 0 && (
        <>
          <TagP x={312} y={1160} size={42} bg={S.yellow} anim={slap(end, 4, -1.5)}>模型：一点没改</TagP>
          <TagP x={750} y={1160} size={42} bg={S.sky} anim={slap(sub(2, 1), 0, 1.5)}>读到的文字：多一条</TagP>
        </>
      )}
    </Sheet>
  );
};
