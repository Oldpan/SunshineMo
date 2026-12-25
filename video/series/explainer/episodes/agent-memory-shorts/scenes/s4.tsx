// clash 拆得开也会砸 · board 16 个 Claude 怎么配合 · outro 回到老地方
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Bars, bob, Bot, Bubble, C, CakeI, CardP, CarI, Clawd, ClawdAt, CrossI, DEEP, DocI, DotAt, ease, Flow, FolderI, Head, Hint, HotelI, L, Mo, MuseAt, NoodleI, Num, PcI, PillP, Pin, S, Sheet, slap, SlipP, Slot, Strip, TagP, TickI, Tx, useBeats, useSub, Win,
} from './kit';
import {Confetti} from '../../../shared/stickerv';

const bar = (w: number, c: string = S.grey, h = 16) => <div style={{width: w, height: h, borderRadius: h / 2, background: c}} />;

// ------------------------------------------------------------------ clash
/** One agent at its own computer. */
const Desk: React.FC<{x: number; y: number; g: number; c?: string; f: number; seed?: number; w?: number; children?: React.ReactNode; sad?: boolean}> = ({x, y, g, c, f, seed = 0, w = 380, children, sad}) => <>
  <Pin x={x} y={y} anim={slap(g, 0, seed ? 1 : -1)}><PcI w={w}>{children}</PcI></Pin>
  <Pin x={x} y={y + w * 0.4 + 56} anim={slap(g, 4, seed ? 3 : -3)}><Bot w={128} c={c} f={f} seed={seed} sad={sad} /></Pin>
</>;
export const Clash: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, msg, why, good] = b;
  const deaf = sub(2, 2);
  const wall = sub(2, 3);
  const h = good >= 0 ? (sub(3, 3) >= 0 ? sub(3, 3) : good) : why >= 0 ? (wall >= 0 ? wall : deaf >= 0 ? deaf : why) : msg >= 0 ? (sub(1, 2) >= 0 ? sub(1, 2) : msg) : sub(0, 6) >= 0 ? sub(0, 6) : f;
  return (
    <Sheet id="clash" foot={good >= 0 ? sub(3, 3) >= 0 ? '论文附录 I：地方分清了，参数没商量，还是没做成' : '行号的例子出自第 8 讲 PDF 第 66 页' : why >= 0 ? '50 份失败记录里占 42%，第 8 讲第 76 页；对话是示意' : msg >= 0 ? '成功率没有显著变化，见论文图 5；对话是示意' : '论文 2601.13295，652 道题；第 8 讲 PDF 第 74–75 页'}>
      <Head f={h} size={84}>{good >= 0 ? (sub(3, 3) >= 0 ? '做法也得对上' : '说到第几行') : why >= 0 ? (wall >= 0 ? '看不见，没法核对' : deaf >= 0 ? '听见了，没当回事' : '最常见的原因') : msg >= 0 ? (sub(1, 2) >= 0 ? '做成的，没变多' : '让它们发消息呢？') : sub(0, 6) >= 0 ? '两个一起，反而差' : '活有重叠呢？'}</Head>
      <Strip cur={1} f={f} t={good >= 0 ? '怎么说才有用' : '为什么会砸'} />
      {msg < 0 && <>
        <Slot x={100} y={580} w={860} h={210} r={34} f={f} gone={sub(0, 2)}><Hint y={72}>考题是……</Hint></Slot>
        {sub(0, 2) >= 0 && <CardP x={100} y={580} w={860} h={210} r={34} bg="#fff" anim={slap(sub(0, 2), 0, -0.3, 1.12)}><B x={34} y={26}><DocI w={120} /></B><B x={190} y={24}><Tx size={50}>同一个项目</Tx></B>{['功能一', '功能二'].map((t, i) => <B key={t} x={190 + i * 262} y={104}><div style={{background: i ? S.sky : S.lemon, border: `5px solid ${S.ink}`, borderRadius: 20, padding: '4px 28px 8px', ...slap(sub(0, 2), 8 + i * 7, i ? 2 : -2, 1.2)}}><Tx size={46}>＋{t}</Tx></div></B>)}</CardP>}
        <CardP x={100} y={830} w={860} h={390} r={34} bg="#fff" anim={slap(f, 5, 0.2, 1.08)}><B x={34} y={24}><Tx size={40} color="#5B5470">GPT-5，两个功能都做成的比例</Tx></B><B x={34} y={100}><Bars full={300} max={60} lw={300} rh={128} size={46} rows={[{t: '一个全做', v: 48, g: sub(0, 4), c: C.up, s: '48%'}, {t: '一人做一个', v: 28, g: sub(0, 6), c: C.down, s: '28%', hot: true}]} /></B></CardP>
        {sub(0, 3) >= 0 && <TagP x={620} y={814} size={40} bg={S.tomato} color="#fff" anim={slap(sub(0, 3), 0, -1.5)}>常会改到同一段代码</TagP>}
        {sub(0, 1) >= 0 && <TagP x={800} y={592} size={38} bg={S.ink} color="#fff" anim={slap(sub(0, 1), 0, 2)}>CooperBench</TagP>}
      </>}
      {msg >= 0 && why < 0 && <>
        <Desk x={260} y={690} g={msg} c={S.lemon} f={f} w={310}><B x={30} y={36}>{bar(170, S.lemon, 20)}</B><B x={30} y={76}>{bar(210)}</B><B x={30} y={112}>{bar(140)}</B></Desk>
        <Desk x={800} y={690} g={msg - 3} c={S.sky} f={f} seed={2} w={310}><B x={30} y={36}>{bar(210)}</B><B x={30} y={76}>{bar(170, S.sky, 20)}</B><B x={30} y={112}>{bar(120)}</B></Desk>
        {([['我改这边', 640, -1], ['好，我改那边', 724, 1]] as const).map(([t, y, d], i) => <Pin key={t} x={530 - d * bob(f, 10, 46, i * 23)} y={y} anim={slap(msg, 8 + i * 9, d * 2)}><div style={{background: i ? S.sky : S.lemon, border: `5px solid ${S.ink}`, borderRadius: 26, padding: '3px 16px 7px'}}><Tx size={33}>{t}</Tx></div></Pin>)}
        {([['撞到同一处的', '少了', sub(1, 1), S.mint, 0], ['做成的', '没变多', sub(1, 2), '#FFB3AB', 1]] as const).map(([t, d, g, c, k]) => <React.Fragment key={t}><Slot x={100 + k * 440} y={950} w={420} h={270} r={34} f={msg - 4} gone={g} />{g >= 0 && <CardP x={100 + k * 440} y={950} w={420} h={270} r={34} bg={c} anim={slap(g, 0, k ? 1 : -1, 1.15)}><B x={34} y={34}><Tx size={46} color="#4A4260">{t}</Tx></B><B x={34} y={116}><Tx size={90}>{d}</Tx></B></CardP>}</React.Fragment>)}
      </>}
      {why >= 0 && good < 0 && <>
        <Desk x={260} y={880} g={why} c={S.lemon} f={f} w={340}><B x={26} y={30}><Tx size={38}>{sub(2, 4) >= 0 ? '改好了' : '在改 A 文件'}</Tx></B><B x={26} y={94}>{bar(200, S.lemon, 20)}</B><B x={26} y={130}>{bar(150)}</B></Desk>
        <Desk x={800} y={880} g={why - 3} c={S.sky} f={f} seed={2} w={340}><B x={26} y={30}><Tx size={38} color={deaf >= 0 ? DEEP : S.greyDk}>{deaf >= 0 ? '也在改 A 文件' : '……'}</Tx></B><B x={26} y={94}>{bar(200, deaf >= 0 ? S.tomato : S.grey, 20)}</B><B x={26} y={130}>{bar(150)}</B></Desk>
        <Slot x={100} y={580} w={440} h={140} r={34} f={why} gone={sub(2, 1)} />
        {sub(2, 1) >= 0 && <Pin x={310} y={650} anim={slap(sub(2, 1), 0, -1)}><Bubble size={50} tail="bl">{sub(2, 4) >= 0 ? '我这边改好了' : '我在改 A 文件'}</Bubble></Pin>}
        {deaf >= 0 && <Pin x={790} y={650} anim={slap(deaf, 0, 1)}><Bubble size={50} tail="br" bg="#FFE1DD">{sub(2, 5) >= 0 ? '真的？看不到' : '嗯嗯'}</Bubble></Pin>}
        {wall >= 0 && <div style={{position: 'absolute', left: 0, top: 0, ...slap(wall, 0, 0, 1.05)}}><svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><rect x={508} y={750} width={44} height={440} rx={10} fill="#F2A58C" {...L} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M508 ${794 + i * 44}H552M${i % 2 ? 522 : 538} ${794 + i * 44 - 44}V${794 + i * 44}`} stroke={S.ink} strokeWidth={5} />)}</svg></div>}
        {wall >= 0 && <PillP x={530} y={1212} size={40} bg="#fff" anim={slap(wall, 6, 0)}>各在各的机器上</PillP>}
      </>}
      {good >= 0 && <>
        <Pin x={530} y={890} r={26} anim={slap(good, 0, 0.2, 1.08)}><Win w={860} h={620} title="同一个文件" ts={40} bar={S.grey} bg="#fff">
          {([[68, 84, S.lemon, '我改这一段', sub(3, 1), 86], [85, 120, S.sky, '你改这一段', sub(3, 2), 352]] as const).map(([a, z, c, t, g, y]) => <div key={a} style={{position: 'absolute', left: 24, top: y, width: 800, height: 240, borderRadius: 22, background: g >= 0 ? c : 'transparent', border: `5px ${g >= 0 ? 'solid' : 'dashed'} ${g >= 0 ? S.ink : S.grey}`, boxSizing: 'border-box'}}>
            {[0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 24, top: 24 + i * 50, display: 'flex', alignItems: 'center', gap: 24}}><Mo size={38} color={g >= 0 ? S.ink : S.greyDk} style={{width: 76}}>{i === 0 ? a : i === 3 && a === 68 ? z : i === 3 ? '…' : i === 1 && a === 85 ? 86 : '…'}</Mo>{bar([230, 170, 250, 140][i], g >= 0 ? 'rgba(43,33,64,0.32)' : S.grey, 18)}</div>)}
            {g >= 0 && <div style={{position: 'absolute', right: 24, top: 66, ...slap(g, 4, 0, 1.2)}}><Tx size={60}>{t}</Tx></div>}
          </div>)}
        </Win></Pin>
        {sub(3, 1) >= 0 && <Pin x={890} y={604} anim={slap(sub(3, 1), 6, 4)}><Bot w={120} c={S.lemon} f={f} /></Pin>}
        {sub(3, 2) >= 0 && <Pin x={890} y={1176} anim={slap(sub(3, 2), 6, -4)}><Bot w={120} c={S.sky} f={f} seed={2} /></Pin>}
        {sub(3, 4) >= 0 && <TagP x={560} y={890} size={52} bg="#fff" anim={slap(sub(3, 4), 0, -1.5)}>参数填多少，也要说好</TagP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ board
const Pit: React.FC<{n: number; f: number; g: number; y?: number; dizzy?: boolean}> = ({n, f, g, y = 640, dizzy}) => <>{Array.from({length: n}, (_, i) => <ClawdAt key={i} x={160 + (i % 8) * 106} y={y + Math.floor(i / 8) * 110} s={102} seed={i} anim={slap(g, i, i % 2 ? 3 : -3)} pose={{eyes: dizzy ? 'closed' : (f + i * 17) % 70 < 8 ? 'closed' : 'open'}} />)}</>;
export const Board: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, claim, own, notes, linux] = b;
  const late = sub(2, 2);
  const big = sub(4, 2);
  const fix = sub(4, 6);
  const stuck = sub(4, 4);
  const h = linux >= 0 ? (fix >= 0 ? fix : stuck >= 0 ? stuck : big >= 0 ? big : linux) : notes >= 0 ? notes : own >= 0 ? (late >= 0 ? late : own) : claim >= 0 ? claim : sub(0, 2) >= 0 ? sub(0, 2) : f;
  return (
    <Sheet id="board" foot={linux >= 0 ? (fix >= 0 ? '两周，不到 2 万美元；个别环节还得借助现成的编译器' : big >= 0 ? '同一篇文章：一个改好，又被另一个盖掉' : '同一篇文章；第 8 讲 PDF 第 84–89 页') : claim >= 0 && own < 0 ? '同一篇文章；格子里的活是示意' : notes >= 0 ? '同一篇文章；文件内容是示意' : 'Nicholas Carlini 的文章，2026-02-05；第 8 讲第 84–89 页'}>
      <Head f={h} size={84}>{linux >= 0 ? (fix >= 0 ? '把它也拆开' : stuck >= 0 ? '一整件大事，卡住了' : big >= 0 ? '轮到 Linux 了' : '各挑一个，很顺') : notes >= 0 ? '第三，都写进文件' : own >= 0 ? (late >= 0 ? '别弄坏能用的' : '第二，各改各的') : claim >= 0 ? '第一，先认领' : sub(0, 2) >= 0 ? '16 个一起写' : '怎么才能配合好？'}</Head>
      <Strip cur={1} f={f} t={linux >= 0 ? '什么时候才管用' : claim >= 0 ? '三个办法' : '一个真做成的例子'} />
      {claim < 0 && <>
        {sub(0, 2) < 0 ? <><Slot x={100} y={580} w={860} h={250} r={34} f={f} gone={sub(0, 2)}><Hint y={90}>{sub(0, 1) >= 0 ? 'Anthropic 的一个实验' : '……'}</Hint></Slot></> : <Pit n={16} f={f} g={sub(0, 2)} />}
        <Slot x={100} y={870} w={860} h={250} r={34} f={f - 3} gone={sub(0, 3)}><Hint y={90}>编译器是什么？</Hint></Slot>
        {sub(0, 3) >= 0 && <CardP x={100} y={870} w={860} h={250} r={34} bg="#fff" anim={slap(sub(0, 3), 0, 0.3, 1.12)}><B x={40} y={26}><DocI w={110} /></B><B x={54} y={176}><Tx size={42}>代码</Tx></B><B x={308} y={46} w={236} h={130} style={{background: S.lilac, border: `6px solid ${S.ink}`, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}><Tx size={56}>编译器</Tx></B><B x={656} y={36}><PcI w={150}><div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><TickI s={56} /></div></PcI></B><B x={622} y={176}><Tx size={42}>能跑的程序</Tx></B>{[196, 562].map((x) => <B key={x} x={x} y={88}><svg width={80} height={50} viewBox="0 0 80 50" fill="none" stroke={S.tomato} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round"><path d="M6 25H72M54 8L72 25L54 42" /></svg></B>)}</CardP>}
        {sub(0, 4) >= 0 && <TagP x={530} y={1180} size={54} bg={S.yellow} anim={slap(sub(0, 4), 0, -1.5)}>没有领头的</TagP>}
      </>}
      {claim >= 0 && own < 0 && <>
        <Pin x={530} y={790} r={26} anim={slap(claim, 0, 0.2, 1.08)}><Win w={860} h={420} title="共用的文件夹" ts={40} bar={C.mem} bg="#fff">
          {['读懂 if', '读懂循环', '报错提示', '算加减', '存变量', '调用函数'].map((t, i) => { const mine = i === 4 && sub(1, 2) >= 0; const other = i === 5 && sub(1, 3) >= 28; const old = i === 0 || i === 3; return <div key={t} style={{position: 'absolute', left: 26 + (i % 3) * 270, top: 84 + Math.floor(i / 3) * 158, width: 252, height: 140, borderRadius: 20, boxSizing: 'border-box', border: `5px ${old || mine || other ? 'solid' : 'dashed'} ${old || mine || other ? S.ink : S.greyDk}`, background: mine ? S.yellow : other ? S.mint : old ? '#EFEBF7' : 'transparent', padding: '14px 20px'}}><Tx size={42}>{t}</Tx>{(old || mine || other) && <div style={{marginTop: 6, ...(mine ? slap(sub(1, 2), 2, 0, 1.3) : other ? slap(sub(1, 3), 30, 0, 1.3) : {})}}><Tx size={36} color="#5B5470">{mine ? '1 号在做' : other ? '2 号在做' : `${i + 5} 号在做`}</Tx></div>}</div>; })}
        </Win></Pin>
        <ClawdAt x={260} y={1130} s={200} anim={slap(claim, 5, -3)} pose={{eyes: 'open', arms: sub(1, 2) >= 0 ? 'one-up' : undefined}} />
        <ClawdAt x={700} y={1130} s={200} seed={4} anim={slap(claim, 8, 3)} pose={{eyes: sub(1, 3) >= 0 ? 'right' : 'left'}} />
        <PillP x={424} y={1190} size={40} bg={S.yellow} anim={slap(claim, 9, -3)}>1 号</PillP><PillP x={866} y={1190} size={40} bg={S.mint} anim={slap(claim, 12, 3)}>2 号</PillP>
        {sub(1, 2) >= 0 && <Arr x1={330} y1={1040} x2={450} y2={978} bend={-0.15} p={ease(sub(1, 2), 0, 12)} w={12} color={S.tomato} />}
        {sub(1, 3) >= 0 && <><Arr x1={650} y1={1040} x2={596} y2={978} p={ease(sub(1, 3), 0, 9)} w={12} color={S.greyDk} /><Pin x={600} y={1036} anim={slap(sub(1, 3), 8, 0)}><CrossI s={56} p={ease(sub(1, 3), 8, 15)} /></Pin><Arr x1={760} y1={1040} x2={840} y2={976} bend={0.15} p={ease(sub(1, 3), 20, 32)} w={12} color={S.green} /></>}
      </>}
      {own >= 0 && notes < 0 && <>
        {[0, 1, 2].map((i) => <React.Fragment key={i}><Pin x={226 + i * 304} y={680} anim={slap(own, i * 5, [-1, 0.5, 1][i])}><PcI w={264}><B x={20} y={22}>{bar(150, [S.lemon, S.sky, S.mint][i], 20)}</B><B x={20} y={58}>{bar(180)}</B><B x={20} y={90}>{bar(110)}</B></PcI></Pin><ClawdAt x={306 + i * 304} y={782} s={112} seed={i * 3} anim={slap(own, i * 5 + 4, 4)} /><Arr x1={196 + i * 304} y1={812} x2={196 + i * 304} y2={late >= 0 ? 884 : 1018} p={ease(sub(2, 1), i * 4, 12 + i * 4)} w={13} color={S.tomato} /></React.Fragment>)}
        {late >= 0 && <CardP x={100} y={892} w={860} h={110} r={28} bg={S.yellow} anim={slap(late, 0, -0.3, 1.12)}><B x={34} y={18}><Tx size={52}>{sub(2, 3) >= 0 ? '先测：原来能用的还行吗' : '后来又加一道'}</Tx></B><B x={752} y={16}><TickI s={64} p={ease(sub(2, 3), 4, 16)} /></B></CardP>}
        <Slot x={100} y={1030} w={860} h={190} r={34} f={own - 4} gone={sub(2, 1)} />
        {sub(2, 1) >= 0 && <CardP x={100} y={1030} w={860} h={190} r={34} bg="#fff" anim={slap(sub(2, 1), 8, 0.2, 1.12)}><B x={34} y={34}><FolderI w={130} /></B><B x={200} y={30}><Tx size={52}>合到一起的那份</Tx></B><B x={200} y={118}><div style={{display: 'flex', gap: 14}}>{[S.lemon, S.sky, S.mint].map((c) => <React.Fragment key={c}>{bar(180, c, 30)}</React.Fragment>)}</div></B></CardP>}
      </>}
      {notes >= 0 && linux < 0 && <>
        <Pin x={530} y={810} r={26} anim={slap(notes, 0, -0.2, 1.08)}><Win w={860} h={470} title="进度文件" ts={40} bar={C.mem} bg="#fff">
          {([['做到哪儿了', ['循环，做完了', '函数，做到一半'], true], ['走不通的路', ['这个写法，太慢', '那个写法，报错'], false]] as const).map(([t, a, ok], k) => <div key={t} style={{position: 'absolute', left: 24 + k * 406, top: 84, width: 390, height: 350, borderRadius: 24, background: ok ? '#E3F7E8' : '#FFE1DD', border: `5px solid ${S.ink}`, boxSizing: 'border-box', padding: '14px 18px', ...slap(notes, 6 + k * 18, 0, 1.12)}}><Tx size={50}>{t}</Tx>{a.map((s, i) => <div key={s} style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: i ? 34 : 36}}>{ok ? (i ? <div style={{width: 36, height: 36, borderRadius: 18, border: `6px solid ${S.green}`, borderRightColor: 'transparent', boxSizing: 'border-box', flex: 'none'}} /> : <TickI s={38} />) : <CrossI s={36} />}<Tx size={34}>{s}</Tx></div>)}</div>)}
        </Win></Pin>
        <Slot x={100} y={1070} w={860} h={160} r={34} f={notes - 4} gone={sub(3, 1)} />
        {sub(3, 1) >= 0 && <><ClawdAt x={220} y={1144} s={190} anim={slap(sub(3, 1), 0, -3)} pose={{eyes: f % 50 < 25 ? 'left' : 'right'}} hop={sub(3, 2) >= 0} />{sub(3, 2) >= 0 ? <TagP x={640} y={1146} size={56} bg={C.mem} anim={slap(sub(3, 2), 0, 1.5)}>大家共用的记忆</TagP> : <Pin x={620} y={1146} anim={slap(sub(3, 1), 5, 1)}><Bubble size={52} tail="l">刚来，先读一遍</Bubble></Pin>}</>}
      </>}
      {linux >= 0 && <>
        {big < 0 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const x = 100 + (i % 4) * 219; const y = 590 + Math.floor(i / 4) * 316; const g = sub(4, 1) - 4 - i * 4; return <CardP key={i} x={x} y={y} w={203} h={296} bg={g >= 14 ? '#D7F5DE' : '#fff'} anim={slap(linux, i * 2, i % 2 ? 0.8 : -0.8, 1.12)}><B x={20} y={18}><Tx size={36}>测试 {i + 1}</Tx></B><B x={62} y={74}>{g >= 14 ? <TickI s={70} p={ease(g, 14, 22)} /> : <CrossI s={62} />}</B>{g >= 0 && <B x={34} y={168}><div style={slap(g, 0, 0, 1.2)}><MiniClawd f={f} i={i} /></div></B>}</CardP>; })}
        {big >= 0 && fix < 0 && <>
          <CardP x={100} y={580} w={860} h={330} r={36} bg="#3A3357" anim={slap(big, 0, -0.3, 1.15)}><B x={44} y={34}><Tx size={76} color="#fff">编译 Linux</Tx></B><B x={44} y={140}><Tx size={46} color="#CFC6EA">一整件，不好拆</Tx></B><B x={640} y={70}><svg width={170} height={170} viewBox="0 0 170 170"><circle cx="85" cy="85" r="72" fill="#FFB3AB" {...L} /><path d="M58 58L112 112M112 58L58 112" stroke={S.tomato} strokeWidth={18} strokeLinecap="round" /></svg></B>{stuck >= 0 && <B x={44} y={222}><div style={{display: 'inline-block', background: S.tomato, border: `5px solid ${S.ink}`, borderRadius: 18, padding: '4px 24px 10px', ...slap(stuck, 0, 0, 1.2)}}><Tx size={46} color="#fff">都卡在同一个错上</Tx></div></B>}</CardP>
          <Pit n={16} f={f} g={big - 6} y={1010} dizzy={stuck >= 0} />
          {sub(4, 5) >= 0 && <TagP x={530} y={1204} size={46} bg={S.yellow} anim={slap(sub(4, 5), 0, 1)}>你改完，我又盖掉</TagP>}
        </>}
        {fix >= 0 && Array.from({length: 16}, (_, i) => { const x = 100 + (i % 4) * 219; const y = 580 + Math.floor(i / 4) * 162; const g = sub(4, 7) - i * 2; const done = i % 5 === 1 && g >= 24; return <CardP key={i} x={x} y={y} w={203} h={146} r={22} bg={done ? '#D7F5DE' : g >= 0 ? '#FFF3B0' : '#fff'} anim={slap(fix, i, i % 2 ? 0.8 : -0.8, 1.2)}><B x={16} y={10}><Tx size={34}>文件 {i + 1}</Tx></B>{g >= 0 && <B x={14} y={58}><div style={slap(g, 0, 0, 1.2)}><MiniClawd f={f} i={i} w={84} /></div></B>}<B x={g >= 0 && !done ? 108 : 120} y={66}>{done ? <TickI s={52} p={ease(g, 24, 32)} /> : g >= 0 ? <Tx size={36} color="#5B4E1E">在修</Tx> : <div style={{width: 48, height: 48, borderRadius: 24, border: `6px dashed ${S.greyDk}`, boxSizing: 'border-box'}} />}</B></CardP>; })}
      </>}
    </Sheet>
  );
};

const MiniClawd: React.FC<{f: number; i: number; w?: number}> = ({f, i, w = 124}) => <div style={{transform: `translateY(${bob(f, 3, 30, i * 11)}px)`}}><Clawd size={w} seed={i} /></div>;

// ------------------------------------------------------------------ outro
export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, mem, team, next, bye] = b;
  const look = sub(0, 1);
  const split = sub(0, 5);
  const sum = sub(0, 6);
  const LIST: [number, [string, string, number][]] = mem >= 0 && team < 0 ? [mem, [['原话', '别删', mem], ['要紧的', '一开场就给它看', sub(1, 1)], ['过时的', '及时改掉', sub(1, 2)]]] : [team, [['先用一个', '拆得开再加', team], ['谁在干哪块', '写出来，都看得到', sub(2, 1)], ['合到一起', '要过测试', sub(2, 2)]]];
  return (
    <Sheet id="cream" foot={next >= 0 ? undefined : mem >= 0 ? undefined : '除了讲 Claude 的地方，卡通角色只负责演示'}>
      {bye < 0 && <Head f={next >= 0 ? (sub(3, 2) >= 0 ? sub(3, 2) : next) : team >= 0 ? team : mem >= 0 ? mem : split >= 0 ? split : look >= 0 ? look : f} size={86}>{next >= 0 ? (sub(3, 2) >= 0 ? '下一集：优化' : '还能更好用吗？') : team >= 0 ? '分工这块' : mem >= 0 ? '记忆这块' : split >= 0 ? '派人分头去问' : look >= 0 ? '这回，它记得' : '回到这次团建'}</Head>}
      {mem < 0 && split < 0 && <>
        <MuseAt x={210} y={620} w={220} anim={slap(f, 2, -3)} /><Pin x={600} y={600} anim={slap(f, 6, 1)}><Bubble size={54} tail="l">还是老地方，帮我订</Bubble></Pin>
        <ClawdAt x={850} y={840} s={210} anim={slap(f, 8, 3)} pose={{eyes: look >= 0 ? 'left' : 'open'}} hop={sub(0, 4) >= 0} />
        <DotAt who="todd" x={860} y={1100} w={180} f={f} anim={slap(look, 0, -3)} />
        {([['博尔德那家酒店', sub(0, 2), <HotelI key="h" w={74} />], ['小林吃不了面食', sub(0, 3), <NoodleI key="n" w={92} no={1} />], ['车程别超过一小时', sub(0, 4), <CarI key="c" w={98} />]] as const).map(([t, g, ic], i) => <React.Fragment key={t}><Slot x={100} y={780 + i * 150} w={620} h={128} r={18} f={f - 6 - i * 2} gone={g} />{g >= 0 && <><SlipP x={410} y={844 + i * 150} w={620} h={128} size={50} v={t} anim={slap(g, 0, i % 2 ? 0.6 : -0.6, 1.15)} /><Pin x={660} y={844 + i * 150} o={3} shadow={false} anim={slap(g, 6, 0)}>{ic}</Pin></>}</React.Fragment>)}
      </>}
      {mem < 0 && split >= 0 && <>
        <ClawdAt x={530} y={680} s={280} anim={slap(split, 0, 0)} pose={{eyes: sum >= 0 ? 'wink' : 'open', arms: 'one-up'}} hop={sum >= 0} />
        {([['问酒店', '博尔德，有房', S.lemon, 0], ['问餐厅', '不点面食', S.sky, 2]] as const).map(([t, r, c, k], i) => <React.Fragment key={t}><CardP x={100 + i * 440} y={900} w={420} h={320} r={34} bg="#fff" anim={slap(split, 6 + i * 6, i ? 0.8 : -0.8, 1.15)}><B x={30} y={26}><Bot w={110} c={c} f={f} seed={k} /></B><B x={164} y={44}><Tx size={62}>{t}</Tx></B>{sum >= 0 ? <B x={30} y={170} w={348} h={110} style={{background: c, border: `5px solid ${S.ink}`, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', ...slap(sum, i * 5, 0, 1.15)}}><Tx size={50}>{r}</Tx></B> : <B x={30} y={170} w={348} h={110} style={{border: `5px dashed ${S.greyDk}`, borderRadius: 20, boxSizing: 'border-box'}} />}</CardP>
          <Arr x1={530 + (i ? 120 : -120)} y1={770} x2={i ? 770 : 290} y2={880} bend={i ? 0.2 : -0.2} p={ease(split, 6 + i * 6, 18 + i * 6)} w={12} color={S.tomato} /><Arr x1={i ? 850 : 210} y1={884} x2={530 + (i ? 170 : -170)} y2={720} bend={i ? -0.25 : 0.25} p={ease(sum, i * 5, 14 + i * 5)} w={12} color={S.green} /></React.Fragment>)}
      </>}
      {mem >= 0 && next < 0 && LIST[1].map(([t, d, g], i) => <React.Fragment key={t}><Slot x={100} y={560 + i * 224} w={860} h={200} r={36} f={LIST[0] - i * 2} gone={g} />{g >= 0 && <CardP x={100} y={560 + i * 224} w={860} h={200} r={36} bg={team >= 0 ? C.team : C.mem} anim={slap(g, 0, i % 2 ? 0.5 : -0.5, 1.15)}><B x={34} y={62}><Num n={i + 1} s={72} /></B><B x={140} y={22}><Tx size={46} color="#4A4260">{t}</Tx></B><B x={140} y={86}><Tx size={70}>{d}</Tx></B></CardP>}</React.Fragment>)}
      {next >= 0 && bye < 0 && <>
        <ClawdAt x={360} y={680} s={300} anim={slap(next, 0, -2)} pose={{eyes: f % 40 < 20 ? 'open' : 'right'}} /><DotAt who="felipe" x={760} y={690} w={200} f={f} anim={slap(next, 5, 3)} />
        {sub(3, 1) >= 0 && <Pin x={580} y={590} anim={slap(sub(3, 1), 0, 8)}><Mo size={110} color={S.tomato}>?</Mo></Pin>}
        {([['提示词', '怎么改', sub(3, 3), S.mint], ['模型', '要不要再训练', sub(3, 3) - 34, S.lilac]] as const).map(([t, d, g, c], i) => <React.Fragment key={t}><Slot x={100} y={870 + i * 184} w={860} h={162} r={34} f={next - 4} gone={g} />{g >= 0 && <CardP x={100} y={870 + i * 184} w={860} h={162} r={34} bg={c} anim={slap(g, 0, i ? 0.5 : -0.5, 1.15)}><B x={44} y={34}><Tx size={68}>{t}</Tx></B><B x={400} y={44}><Tx size={56} color="#4A4260">{d}</Tx></B></CardP>}</React.Fragment>)}
      </>}
      {bye >= 0 && <>
        <Confetti f={bye} />
        <Pin x={540} y={560} r={40} anim={slap(bye, 0, -1.5)}><div style={{background: S.yellow, border: `8px solid ${S.ink}`, borderRadius: 44, padding: '16px 48px'}}><Tx size={104}>我们下集见</Tx></div></Pin>
        <ClawdAt x={540} y={880} s={360} anim={slap(bye, 4, 0)} hop wave={9} pose={{eyes: 'open'}} />
        <MuseAt x={210} y={960} w={220} anim={slap(bye, 8, -3)} /><DotAt who="todd" x={840} y={840 + bob(f, 6, 44)} w={170} f={f} anim={slap(bye, 10, 4)} /><DotAt who="felipe" x={880} y={1050} w={170} f={f + 20} anim={slap(bye, 13, -4)} />
        <TagP x={540} y={1180} size={50} bg="#fff" anim={slap(bye, 12, -0.8)}>从零搭 Agent · 第 6 集</TagP>
      </>}
    </Sheet>
  );
};
void CakeI; void DEEP;
