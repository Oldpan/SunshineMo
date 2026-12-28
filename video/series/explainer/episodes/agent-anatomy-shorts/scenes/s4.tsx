// workflow 谁决定下一步 · hard 错误累积 · trap 被带偏 · layers 从哪查 · outro 收尾
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  B, bob, Brain, Bubble, CardP, ClawdAt, clamp01, Confetti, CrossI, Cursor, DEEP, DotAt, ease, Envelope, EnvBox, EnvLink, Kick, fade, Flag, Flow, Head, lerp, Mo, MuseAt, Note, Num, PART, Pill, PillP, Pin, Pow, Ring3, Robot, Row, S, shakeAt, Sheet, Show, slap, Slot, TagP, TickI, Tx, useBeats, useSub, Win,
} from './kit';

// ------------------------------------------------------------------ workflow
const STEPS = ['找文件', '写补丁', '跑测试'];
export const Workflow: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const ac = b[4] >= 0 && b[6] < 0;
  const pick = b[3] < 24 ? -1 : sub(3, 2) >= 0 ? 9 : sub(3, 1) >= 24 ? 2 : sub(3, 1) >= 0 ? 1 : 0; // 9 = all three
  const n = Math.round(1000000 * ease(sub(5, 1), 6, 44));
  const OPT = [{t: '打开文件', y: 0}, {t: '运行命令', y: 1}, {t: '结束', y: 2}];
  return (
    <Sheet id="path">
      <Head f={b[6] >= 0 ? b[6] : ac ? b[4] : f} size={82}>{b[6] >= 0 ? '各有各的用处' : ac ? '工作流并不弱' : '下一步，谁说了算？'}</Head>
      <Slot x={100} y={478} w={860} h={310} r={36} f={f} gone={b[1]} />
      <CardP x={100} y={478} w={860} h={310} r={36} bg="#fff" anim={slap(b[1], 0, -0.6, 1.2)}>
        <B x={28} y={22}><Row gap={16}><Pill bg={S.sky} size={40}>工作流</Pill><Tx size={36}>代码决定</Tx></Row></B>
        <B x={28} y={244}><Show g={sub(1, 2) - 24}><Tx size={34}>每一步也能用大模型，只是顺序写死了</Tx></Show></B>
      </CardP>
      {b[1] < 12 && <TagP x={530} y={632} size={84} bg={S.sky} anim={fade(slap(f, 12, -3), 1 - ease(b[1], 0, 8))}>代码？</TagP>}
      <DotAt who="felipe" x={868} y={560} w={124} f={f} anim={slap(b[1], 8, 5)} />
      {b[1] >= 0 && <Flow d="M170 660H900" f={f} c={S.ink} w={8} p={ease(sub(1, 1), 0, 12)} />}
      {STEPS.map((t, i) => <PillP key={t} x={250 + i * 280} y={660} size={40} bg={S.sky} anim={slap(i < 1 ? sub(1, 1) - 24 : sub(1, 2) - (i - 1) * 20, 0, 0)}>{i + 1}. {t}</PillP>)}

      <Slot x={100} y={816} w={860} h={420} r={36} f={f - 6} gone={b[2]} />
      {b[2] < 12 && <TagP x={530} y={1026} size={84} bg={S.yellow} anim={fade(slap(f, 20, 3), 1 - ease(b[1], 0, 8))}>模型？</TagP>}
      <CardP x={100} y={816} w={860} h={420} r={36} bg={S.lemon} anim={fade(slap(b[2], 0, 0.6, 1.2), 1 - (ac ? ease(b[4], 0, 8) : 0))}>
        <B x={28} y={22}><Row gap={16}><Pill bg={S.tomato} color="#fff" size={40}>Agent</Pill><Tx size={36}>模型决定</Tx></Row></B>
        {b[6] >= 0 && <B x={28} y={350}><Tx size={34}>更灵活</Tx><Show g={sub(6, 1)}><Tx size={34}>，但选得对不对，</Tx><Tx size={34} color={DEEP}>更依赖模型</Tx></Show></B>}
      </CardP>
      {!ac && b[2] >= 0 && (
        <>
          {b[3] >= 0 && OPT.map((o, i) => <Flow key={o.t} d={`M360 1040C470 1040 500 ${930 + i * 88} 620 ${930 + i * 88}`} f={f} c={pick === i || pick === 9 ? S.tomato : 'rgba(43,33,64,0.35)'} w={pick === i || pick === 9 ? 10 : 6} p={ease(b[3], i * 5, 12 + i * 5)} />)}
          <ClawdAt x={246} y={1040} s={226} anim={slap(b[2], 8, -3)} hop={b[3] >= 0} />
          {b[3] < 0 && <Pin x={620} y={1030} anim={slap(b[2], 16, 2)}><Bubble size={44} tail="l">下一步，我来选</Bubble></Pin>}
          {b[3] >= 0 && OPT.map((o, i) => <PillP key={o.t} x={750} y={930 + i * 88} size={40} bg={pick === i || pick === 9 ? S.peach : '#fff'} anim={slap(b[3], 4 + i * 6, 0)}>{o.t}</PillP>)}
        </>
      )}
      {ac && (
        <>
          <CardP x={100} y={816} w={860} h={420} r={36} bg="#fff" anim={slap(b[4], 4, -0.5, 1.2)}>
            <B x={28} y={20}><Row gap={18}><Tx size={44}>AlphaCode 2</Tx><Tx size={30} w={800} color={S.greyDk}>编程竞赛题</Tx></Row></B>
            <B x={550} y={22}><Show g={sub(5, 0)}><Pill bg={S.sky} size={29}>工作流：步骤固定</Pill></Show></B>
          </CardP>
          {sub(5, 1) < 10 && <Pin x={530} y={1070} r={26} anim={fade(slap(sub(4, 1), 4, -1.5), 1 - ease(sub(5, 1), 0, 8))}><Win w={560} h={250} title="竞赛题" bar={S.yellow}>{[420, 480, 330, 240].map((w, i) => <div key={i} style={{position: 'absolute', left: 32, top: 78 + i * 38, width: w, height: 18, borderRadius: 9, background: i === 3 ? S.sky : S.grey}} />)}</Win></Pin>}
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
            {sub(5, 1) >= 0 && Array.from({length: 84}, (_, i) => {
              const c = i % 14; const r0 = Math.floor(i / 14); const show = ease(sub(5, 1), i * 0.4, 6 + i * 0.4);
              const keep = i === 38; const cut = ease(sub(5, 2), (i * 7) % 20, 8 + ((i * 7) % 20));
              return <rect key={i} x={140 + c * 28} y={992 + r0 * 34} width={20} height={26} rx={5} fill={keep && sub(5, 2) >= 0 ? S.tomato : S.sky} stroke={S.ink} strokeWidth={3} opacity={show * (keep ? 1 : 1 - 0.85 * cut)} />;
            })}
          </svg>
          <B x={140} y={908}><Show g={sub(5, 1)}><Tx size={32}>最多 </Tx><Mo size={46} color={S.blue}>{n.toLocaleString('en-US')}</Mo><Tx size={32}> 份代码</Tx></Show></B>
          <B x={600} y={918}><Show g={sub(5, 2)}><Tx size={34}>筛选 → 打分</Tx></Show></B>
          <Pin x={756} y={1090} anim={slap(sub(5, 3), 0, 3, 1.8)}><div style={{background: S.tomato, border: `6px solid ${S.ink}`, borderRadius: 26, padding: '8px 28px 16px', textAlign: 'center'}}><Tx size={32} color="#fff" style={{display: 'block', marginBottom: -10}}>超过</Tx><Mo size={90} color="#fff">85%</Mo><Tx size={32} color="#fff" style={{display: 'block'}}>的参赛者</Tx></div></Pin>
          <Pow x={756} y={1090} f={sub(5, 3) - 4} r0={170} r1={260} />
          <Note g={b[4]}>Codeforces 竞赛题，技术报告自己的估算</Note>
        </>
      )}
    </Sheet>
  );
};

// ------------------------------------------------------------------ hard
export const Hard: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const two = b[2] >= 0;
  const k = Math.min(20, Math.max(0, (sub(1, 1) - 6) / 2.4));
  const kk = Math.min(20, Math.max(0, sub(1, 1) >= 0 ? k : ease(b[1], 0, 10)));
  const RES = [1, 1, 0, 1, 0, 1];
  const walk = (t: number) => lerp(180, 860, clamp01((t - 8) / (f - b[1] - 8))); // one trip across the card; the crosses pop up behind it
  const up = ease(sub(3, 1), 0, 30);
  const rel = ease(sub(3, 2), 0, 30);
  return (
    <Sheet id="steps">
      <Head f={b[3] >= 0 ? b[3] : two ? b[2] : f} size={b[3] >= 0 ? 74 : 82} dark>{b[3] >= 0 ? '准确率涨，可靠性没跟上' : two ? '能力强 ≠ 可靠' : '步子越多，越容易错'}</Head>
      <Kick n={two ? 2 : 1} f={two ? b[2] : f} />
      <CardP x={100} y={478} w={860} h={376} r={36} bg="#fff" anim={slap(f, 4, -0.6, 1.2)}>
        <B x={30} y={22}><Show g={b[1]}><Tx size={36}>每步成功率 </Tx><Mo size={44} color={S.blue}>95%</Mo></Show></B>
        <B x={560} y={22}><Show g={sub(1, 1)}><Tx size={36}>连走 </Tx><Mo size={44}>{Math.round(k)}</Mo><Tx size={36}> 步</Tx></Show></B>
        {Array.from({length: 20}, (_, i) => {
          const h = 226 * 0.95 ** (i + 1);
          const on = clamp01(kk - i);
          return <div key={i} style={{position: 'absolute', left: 30 + i * 39.6, bottom: 24, width: 31, height: b[1] < 0 ? 12 : lerp(12, h, on), background: i === 19 && on >= 1 ? S.tomato : S.sky, border: `4px solid ${S.ink}`, borderRadius: 8, boxSizing: 'border-box', opacity: b[1] < 0 ? 0.35 : 1}} />;
        })}
      </CardP>
      {b[1] < 0 && <ClawdAt x={walk(f)} y={744 - Math.abs(Math.sin(f / 7)) * 22} s={150} anim={slap(f, 8, 0)} />}
      {b[1] < 0 && [0, 1, 2, 3].map((i) => <Pin key={i} x={300 + i * 170} y={636 - i * 14} anim={slap(Math.min(sub(0, 2) - i * 8, f - 8 - ((300 + i * 170 + 70 - 180) / 680) * (f - b[1] - 8)), 0, i % 2 ? 7 : -7)}><CrossI s={54 + i * 14} /></Pin>)}
      <TagP x={752} y={620} size={54} bg={S.tomato} color="#fff" anim={slap(sub(1, 2), 14, 2, 1.8)}>全部做对：约 36%</TagP>
      <Pow x={752} y={620} f={sub(1, 2) - 17} r0={210} r1={310} color="#fff" />

      <Slot x={100} y={882} w={860} h={356} r={36} f={f - 8} gone={b[2]} dark />
      <CardP x={100} y={882} w={860} h={356} r={36} bg="#fff" anim={slap(b[2], 0, 0.5, 1.2)}>
        {b[3] < 0 ? <B x={30} y={24}><Tx size={36}>同一件事，做六次</Tx></B> : (
          <>
            <svg width={848} height={344} style={{position: 'absolute', left: 0, top: 0}} fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M40 40V296H560" stroke={S.ink} strokeWidth={7} />
              <path d="M60 236C200 214 330 150 540 70" stroke={S.blue} strokeWidth={14} strokeDasharray={560} strokeDashoffset={560 * (1 - up)} />
              <path d="M60 262C220 256 380 246 540 228" stroke={S.tomato} strokeWidth={14} strokeDasharray={520} strokeDashoffset={520 * (1 - rel)} />
            </svg>
            <B x={584} y={44}><Show g={sub(3, 1) - 14}><Tx size={38} color={S.blue}>准确率 ↑</Tx></Show></B>
            <B x={584} y={200}><Show g={sub(3, 2) - 14}><Tx size={38} color={S.tomato}>可靠性</Tx><br /><Tx size={28} w={800}>只涨了一点点</Tx></Show></B>
            <B x={66} y={300}><Tx size={29} w={800}>模型越来越新 →</Tx></B>
          </>
        )}
      </CardP>
      {two && b[3] < 0 && RES.map((ok, i) => <Pin key={i} x={176 + i * 142} y={1074} anim={slap(b[2] - 10, i * 11, i % 2 ? 4 : -4)}>{ok ? <TickI s={104} /> : <CrossI s={104} />}</Pin>)}
      <Note g={b[3] >= 0 ? b[3] : b[1]} dark>{b[3] >= 0 ? '曲线是示意；结论据 HAL 官网，2026 年 12 月查阅' : '柱子：走到这一步还全对的概率（示意，假设各步独立）'}</Note>
    </Sheet>
  );
};

// ------------------------------------------------------------------ trap
export const Trap: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const hit = sub(0, 3);
  const cx = lerp(300, 458, ease(sub(0, 2), 10, 34));
  const cy = lerp(560, 712, ease(sub(0, 2), 10, 34));
  return (
    <Sheet id="popup" shake={shakeAt(f, [f - hit + 4], 8)} foot="弹窗和周报的例子都出自论文测试，不是真实事故">
      <Head f={b[2] >= 0 ? b[2] : b[1] >= 0 ? b[1] : f} size={82}>{b[2] >= 0 ? '训练也难' : b[1] >= 0 ? '做完 ≠ 做得妥当' : '很容易被带偏'}</Head>
      <Kick n={b[2] >= 0 ? 5 : b[1] >= 0 ? 4 : 3} f={b[2] >= 0 ? b[2] : b[1] >= 0 ? b[1] : f} />
      <CardP x={100} y={478} w={860} h={280} r={36} bg="#fff" anim={slap(f, 4, -0.6, 1.2)} />
      <Pin x={214} y={620 + bob(f, 3, 40)} anim={slap(f, 8, -3)}><Robot w={156} f={f} mood={hit >= 0 ? 'dizzy' : 'ok'} /></Pin>
      <Pin x={494} y={614} r={26} anim={slap(sub(0, 1), 0, 2, 1.8)}><Win w={330} h={210} bar={S.yellow} title="提示"><B x={30} y={64}><Tx size={36}>点这里！</Tx></B><B x={30} y={126}><Pill bg={hit >= 0 ? S.tomato : S.green} color="#fff" size={34}>确定</Pill></B></Win></Pin>
      <Pin x={cx} y={cy + (hit >= 0 ? Math.max(0, 10 - hit) : 0)} o={3} anim={slap(sub(0, 2), 4, 0)}><Cursor w={58} /></Pin>
      <Pin x={808} y={618} anim={slap(hit, 6, 3, 1.8)}><div style={{textAlign: 'center', background: S.tomato, border: `6px solid ${S.ink}`, borderRadius: 26, padding: '6px 26px 14px'}}><Tx size={28} color="#fff" style={{display: 'block', marginBottom: -8}}>平均</Tx><Mo size={80} color="#fff">86%</Mo><Tx size={28} color="#fff" style={{display: 'block'}}>的操作点了弹窗</Tx></div></Pin>

      <Slot x={100} y={784} w={860} h={236} r={36} f={f - 6} gone={b[1]} />
      <CardP x={100} y={784} w={860} h={236} r={36} bg={S.lemon} anim={slap(b[1], 0, 0.6, 1.2)}>
        <B x={28} y={20}><Tx size={34}>任务：给经理写周报</Tx></B>
        <B x={28} y={84}><Show g={sub(1, 1)}><Tx size={32} w={800}>写完了</Tx></Show></B>
      </CardP>
      <Pin x={182} y={958} anim={slap(sub(1, 1), 8, -4)}><Envelope w={104} c={S.sky} /></Pin>
      <Pin x={620} y={934} r={14} anim={slap(sub(1, 1), 14, 1)}><div style={{width: 610, background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 14, padding: '14px 22px 18px', boxSizing: 'border-box'}}><Tx size={30} w={800} style={{display: 'block'}}>每周团队例会……</Tx><Show g={sub(1, 2)}><span style={{background: S.tomato, borderRadius: 8, padding: '4px 10px', display: 'inline-block', marginTop: 8}}><Tx size={30} color="#fff">和别家招聘人员吃了午饭</Tx></span></Show></div></Pin>

      <Slot x={100} y={1046} w={860} h={192} r={36} f={f - 10} gone={b[2]} />
      <CardP x={100} y={1046} w={860} h={192} r={36} bg="#fff" anim={slap(b[2], 0, -0.5, 1.2)}>
        <B x={28} y={16}><Show g={sub(2, 1)}><Tx size={32}>走完全程，才知道成败</Tx></Show></B>
        {Array.from({length: 9}, (_, i) => <React.Fragment key={i}>
          {i > 0 && <div style={{position: 'absolute', left: 30 + i * 76 - 26, top: 116, width: 26, height: 8, background: S.ink, opacity: ease(b[2], 6 + i * 3, 12 + i * 3)}} />}
          <div style={{position: 'absolute', left: 30 + i * 76, top: 94, width: 52, height: 52, borderRadius: 52, border: `5px solid ${S.ink}`, boxSizing: 'border-box', background: sub(2, 2) >= 0 && Math.floor(sub(2, 2) / 5) % 9 === i ? S.yellow : '#F1EDFA', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ease(b[2], 4 + i * 3, 10 + i * 3)}}><Tx size={30}>{sub(2, 2) >= 0 ? '?' : ''}</Tx></div>
        </React.Fragment>)}
      </CardP>
      <Pin x={872} y={1150} anim={slap(sub(2, 1), 4, 4)}><Flag w={66} bg={S.green} /></Pin>
    </Sheet>
  );
};

// ------------------------------------------------------------------ layers
export const Layers: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const L = [
    {t: '系统层', c: S.sky, g: b[1], a: '部件选得对不对', b: '，连得好不好', ga: sub(1, 0) - 24, gb: sub(1, 1), e: '要查新闻，没配搜索工具', ge: sub(1, 1) - 12},
    {t: '数据层', c: S.lemon, g: b[2], a: '训练样本、', b: '示范、上下文', ga: sub(2, 0) - 20, gb: sub(2, 1), e: '那句交代，压缩时丢了', ge: sub(2, 1) - 26},
    {t: '评测层', c: S.lilac, g: b[3], a: '打分标准选对没有', b: '', ga: sub(3, 0) - 20, gb: sub(3, 1), e: '周报只看写没写完，就算过关', ge: sub(3, 1)},
  ];
  return (
    <Sheet id="layers">
      <Head f={f} size={82}>出了问题，从哪查？</Head>
      <CardP x={100} y={476} w={860} h={190} r={36} bg="#fff" anim={slap(f, 4, -0.6, 1.2)} />
      <ClawdAt x={258} y={574} s={176} anim={slap(f, 8, -6)} pose={{eyes: 'closed'}} />
      <Pin x={546} y={568} anim={slap(f, 14, 2)}><Bubble size={42} tail="l">我哪儿错了？</Bubble></Pin>
      <DotAt who="alfred" x={844} y={566} w={156} f={f} anim={slap(f, 18, 5)} />
      {L.map((l, i) => {
        const y = 694 + i * 184;
        return (
          <React.Fragment key={l.t}>
            <Slot x={100} y={y} w={860} h={166} r={32} f={f - 6 - i * 5} gone={l.g} />
            <CardP x={100} y={y} w={860} h={166} r={32} bg="#fff" anim={slap(l.g, 0, i % 2 ? 0.6 : -0.6, 1.25)}>
              <B x={0} y={0} w={262} h={166} style={{background: l.c, borderRight: `6px solid ${S.ink}`}} />
              <B x={18} y={44}><Row gap={12}><Num n={i + 1} s={58} /><Tx size={46}>{l.t}</Tx></Row></B>
              <B x={292} y={26}><Show g={l.ga}><Tx size={40}>{l.a}</Tx></Show><Show g={l.gb}><Tx size={40}>{l.b}</Tx></Show></B>
              <B x={292} y={90}><Show g={l.ge}><Row gap={12}><Pill bg={l.c} size={27}>比如</Pill><Tx size={33} w={800} color={DEEP}>{l.e}</Tx></Row></Show></B>
            </CardP>
          </React.Fragment>
        );
      })}
    </Sheet>
  );
};

// ------------------------------------------------------------------ outro
export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const bye = b[2];
  const next = b[1];
  const zoom = ease(next, 0, 14);
  // the whole figure is up from the start and stays; each part only bumps on its word
  const bump = (g: number) => 1 + 0.16 * Math.max(0, Math.sin(clamp01(g / 22) * Math.PI));
  const say = {model: sub(0, 0) - 44, think: sub(0, 1) - 12, mem: sub(0, 1) - 28, tool: sub(0, 1) - 46, env: sub(0, 2) - 8};
  const tag = (id: 'think' | 'tool' | 'mem', x: number, y: number, d: number) => (
    <div style={{position: 'absolute', inset: 0, transform: `scale(${bump(say[id])})`, transformOrigin: `${x}px ${y}px`}}><TagP x={x} y={y} size={50} bg={PART[id].c} anim={slap(f, d, 0, 1.4)}>{PART[id].t}</TagP></div>
  );
  return (
    <Sheet id="cream" foot={bye >= 0 ? '卡通角色只负责演示，不代表各家产品' : undefined}>
      <Head f={bye >= 0 ? bye : next >= 0 ? next : f} size={82}>{bye >= 0 ? '我是老潘，下期见' : next >= 0 ? '下一期：拆开大模型' : '记住这张图'}</Head>
      {zoom < 1 && <div style={{position: 'absolute', inset: 0, opacity: 1 - zoom}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${bump(say.env)})`, transformOrigin: '162px 880px'}}>
          <EnvBox x={64} y={790} w={196} h={180} g={f - 14}><Tx size={50} style={{position: 'absolute', left: 0, right: 0, top: 34, textAlign: 'center'}}>环境</Tx><Tx size={28} w={800} style={{position: 'absolute', left: 0, right: 0, top: 104, textAlign: 'center'}}>在外面</Tx></EnvBox>
        </div>
        <Ring3 cx={560} cy={776} R={212} p={ease(f, 2, 22)} t={f / 84} size={136} />
        <EnvLink ax={744} ay={966} ex={162} ey={974} dip={1112} bx={262} by={882} lx={308} f={f} g={f - 20} />
        {tag('think', 732, 540, 10)}
        {tag('tool', 914, 882, 16)}
        {tag('mem', 268, 640, 22)}
      </div>}
      <Pin x={lerp(560, 540, zoom)} y={756 + bob(f, 4, 48)} anim={next >= 0 ? {transform: `scale(${1 + 0.6 * zoom})`} : slap(f, 6, 0, 1.4)}><Brain w={184} f={f} /></Pin>
      <TagP x={lerp(560, 540, zoom)} y={lerp(858, 930, zoom)} size={44} bg={S.yellow} anim={next >= 0 ? undefined : slap(f, 8, -2)}>{next >= 0 ? '大模型' : '模型'}</TagP>
      {next < 0 && <TagP x={540} y={1168} size={50} bg="#fff" anim={slap(f, 30, -1.5)}>模型 + 这一圈 = Agent</TagP>}
      <ClawdAt x={360} y={1140} s={230} anim={slap(next, 8, -3)} hop={bye >= 0} wave={bye >= 0 ? 8 : undefined} />
      <MuseAt x={720} y={1130} w={196} anim={slap(next, 14, 3)} />
      <DotAt who="alfred" x={190} y={1188} w={112} f={f} anim={slap(bye, 0, -8)} />
      <DotAt who="todd" x={540} y={1186} w={118} f={f + 20} anim={slap(bye, 5, 3)} />
      <DotAt who="felipe" x={888} y={1180} w={120} f={f + 40} anim={slap(bye, 10, 8)} />
      <Confetti f={bye} n={40} />
    </Sheet>
  );
};

