// hook 只会写字 · format 约好写法 · manual 工具说明
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Blocks, BLOCKS, bob, BrakeI, Bubble, C, Cal, CallP, CardP, clamp01, ClawdAt, CrossI, DEEP, DocI, DotAt, ease, fade, FolderI, Head, Hint, Lens, Mo, MuseAt, Pill, PillP, Pin, Robot, S, Sheet, Show, slap, Slot, TagP, TickI, TurnP, Tx, useBeats, useSub, Win,
} from './kit';

// ------------------------------------------------------------------ hook
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const ask = b[1];
  const lie = b[2];
  const word = b[3];
  const hs = b[4];
  const ev = ease(sub(1, 1), 4, 16);
  const look = sub(2, 1);
  return (
    <Sheet id="cal" foot={ask >= 0 && word < 0 ? '例子改自 CS329Z 第 5 讲的课堂代码' : '卡通角色只负责演示'}>
      <Head f={hs >= 0 ? (sub(4, 2) >= 0 ? sub(4, 2) : hs) : word >= 0 ? word : look >= 0 ? look : lie >= 0 ? lie : ask >= 0 ? ask : f} size={86}>{hs >= 0 ? (sub(4, 2) >= 0 ? '这层程序，叫 Harness' : '外面搭一层程序') : word >= 0 ? '模型只会写字' : look >= 0 ? '日历没变' : lie >= 0 ? '“好的，改好了”' : ask >= 0 ? '往后推半小时' : '怎么让模型动手？'}</Head>
      {ask < 0 && <>
        <CardP x={100} y={490} w={414} h={300} r={36} bg={S.mint} anim={slap(f, 6, -1.5, 1.15)}><B x={30} y={24}><Tx size={46}>查资料</Tx></B><B x={318} y={24}><TickI s={56} p={ease(f, 18, 28)} /></B><B x={120} y={114}><Lens w={150} /></B></CardP>
        <CardP x={546} y={490} w={414} h={300} r={36} bg={S.lemon} anim={slap(f, 40, 1.5, 1.2)}><B x={30} y={24}><Tx size={46}>动手</Tx></B><B x={322} y={16}><Mo size={76} color={DEEP}>?</Mo></B>
          <B x={36} y={118}><div style={{display: 'grid', gridTemplateColumns: 'repeat(2, auto)', gap: 14}}>{['改日历', '发消息', '改文件', '跑代码'].map((t) => <Pill key={t} size={36}>{t}</Pill>)}</div></B></CardP>
        <Slot x={546} y={490} w={414} h={300} r={36} f={f - 4} gone={f - 40} />
        <ClawdAt x={530} y={1030} s={320} anim={slap(f, 2, -2)} pose={{eyes: f % 70 < 35 ? 'open' : 'right'}} />
      </>}
      {ask >= 0 && word < 0 && <>
        {lie < 0 ? <><MuseAt x={184} y={574} w={168} anim={slap(ask, 0, -3)} /><Pin x={624} y={566} anim={slap(ask, 4, 1)}><Bubble size={42} tail="l" w={650}><Show g={sub(1, 1)}>周三 3:00–3:30</Show><br /><Show g={sub(1, 2)}>和 John 喝咖啡，往后推半小时</Show></Bubble></Pin></>
          : <><ClawdAt x={196} y={574} s={190} anim={slap(lie, 0, -3)} pose={{eyes: 'open'}} wave={look < 0 ? 9 : undefined} /><Pin x={610} y={566} anim={slap(lie, 5, 1)}><Bubble size={60} tail="l">好的，改好了</Bubble></Pin></>}
        <Pin x={530} y={960} r={30} anim={slap(ask, 8, 0.4, 1.12)}><Cal from={900} to={900 + 30 * Math.max(0.6, ev)} none={ev < 0.1} hot={look >= 0 && Math.floor(look / 8) % 2 === 0 && look < 40 ? S.tomato : S.peach} /></Pin>
        {look >= 0 && <TagP x={760} y={1172} size={52} bg={S.tomato} color="#fff" anim={slap(look, 14, -4)}>还是三点</TagP>}
      </>}
      {word >= 0 && <>
        {hs < 0 && <>
          <CardP x={100} y={490} w={860} h={330} r={36} bg="#fff" anim={slap(word, 0, -0.4, 1.12)} />
          <ClawdAt x={270} y={640} s={220} anim={slap(word, 4, -3)} pose={{eyes: f % 40 < 20 ? 'open' : 'right'}} />
          <Pin x={670} y={640} anim={slap(word, 8, 1)}><div style={{width: 470, background: '#FBF7EC', border: `6px solid ${S.ink}`, borderRadius: 22, padding: '26px 30px', boxSizing: 'border-box'}}><Tx size={56}>{'好的，改好了'.slice(0, Math.ceil(clamp01((word - 10) / 24) * 6))}<span style={{opacity: f % 20 < 10 ? 1 : 0, color: S.tomato}}>|</span></Tx><div style={{height: 14, width: 300, background: '#D9D3E6', borderRadius: 8, marginTop: 22}} /></div></Pin>
          <Slot x={100} y={860} w={860} h={360} r={36} f={word - 6} gone={sub(3, 1)}><Hint y={150}>日历那边呢？</Hint></Slot>
          {sub(3, 1) >= 0 && <><CardP x={100} y={860} w={860} h={360} r={36} bg="#fff" anim={slap(sub(3, 1), 0, 0.4, 1.12)}><B x={36} y={24}><Tx size={44}>日历那边，什么都没发生</Tx></B><B x={36} y={118}><div style={{display: 'flex', gap: 20, alignItems: 'center', background: S.peach, border: `5px solid ${S.ink}`, borderRadius: 18, padding: '20px 26px', width: 780, boxSizing: 'border-box', justifyContent: 'space-between'}}><Tx size={42}>和 John 喝咖啡</Tx><Mo size={42}>15:00–15:30</Mo></div></B><B x={36} y={258}><Tx size={42} color={DEEP}>“改好了”，只是一句话</Tx></B></CardP></>}
        </>}
        {hs >= 0 && <>
          <CardP x={100} y={490} w={860} h={740} r={44} bg="rgba(255,255,255,0.72)" anim={slap(sub(4, 1), 0, 0, 1.15)} />
          <Slot x={100} y={490} w={860} h={740} r={44} f={hs} gone={sub(4, 1)}><Hint y={440} size={56}>谁来替它动手？</Hint></Slot>
          <ClawdAt x={530} y={660} s={260} anim={slap(hs, 2, -2)} pose={{eyes: f % 80 < 40 ? 'open' : 'right'}} />
          {sub(4, 1) >= 0 && <PillP x={800} y={560} size={40} bg={S.peach} anim={slap(sub(4, 1), 6, 4)}>模型在里面</PillP>}
          {sub(4, 2) >= 0 && <TagP x={250} y={560} size={52} bg={S.ink} color="#fff" anim={slap(sub(4, 2), 0, -4)}>Harness</TagP>}
          {sub(4, 1) >= 0 && BLOCKS.map((k, i) => { const x = 254 + (i % 3) * 276 + (i > 2 ? 138 : 0); const y = 910 + Math.floor(i / 3) * 180; const g = sub(4, 3) - i * 5; return <Pin key={i} x={x} y={y} r={28} shadow={g >= 0} anim={g >= 0 ? slap(g, 0, [-2, 1, 2, 1.5, -1.5][i], 1.3) : slap(sub(4, 1), 8 + i * 2, 0, 1.1)}><div style={{width: 248, height: 144, boxSizing: 'border-box', background: g >= 0 ? k.c : 'rgba(255,255,255,0.6)', border: `6px ${g >= 0 ? 'solid' : 'dashed'} ${g >= 0 ? S.ink : S.greyDk}`, borderRadius: 28, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mo size={84} color={g >= 0 ? S.ink : S.greyDk}>{g >= 0 ? i + 1 : '?'}</Mo></div></Pin>; })}
        </>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ format
const CALL = ['<call>', '{"tool": "update_event", "id": "a7",', ' "start": "15:30", "end": "16:00"}', '</call>'];
const RM = ['<call>', '{"tool": "run_terminal",', ' "cmd": "rm -r project/img/old.png"}', '</call>'];
const RM_CUT = RM[0].length + RM[1].length + ' "cmd": "rm -r project'.length;
export const Format: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const run = b[1];
  const cut = b[2];
  const all = CALL.join('').length;
  const typed = run < 0 ? 0 : Math.floor(all * clamp01((run - 4) / Math.max(20, sub(1, 0) - sub(1, 1) - 10)));
  const done = run >= 0 && sub(1, 1) >= 0;
  const brk = sub(2, 3);
  const boom = sub(2, 4);
  return (
    <Sheet id="mark" foot={cut >= 0 ? '例子是编的；写到一半的调用不能执行，是作业 5.2 节的要求' : '标记长什么样自己定，这里用 <call>'}>
      <Head f={cut >= 0 ? cut : run >= 0 ? run : f} size={84}>{cut >= 0 ? (boom >= 0 ? '写到一半，不能执行' : '为什么要等结尾？') : run >= 0 ? '看到结尾，才执行' : '工具名、参数、标记'}</Head>
      <Blocks f={f} n={1} g={f - 4} />
      {cut < 0 && <>
        <Slot x={100} y={576} w={860} h={280} r={26} f={f} gone={sub(0, 2)}><Hint y={112}>想用工具，怎么开口？</Hint></Slot>
        {sub(0, 2) >= 0 && <CallP y={576} h={280} size={36} anim={slap(sub(0, 2), 0, -0.4, 1.12)} lines={run >= 0 ? CALL : [sub(0, 3) >= 0 ? CALL[0] : ' ', sub(0, 2) >= 0 ? CALL[1] : ' ', sub(0, 2) >= 18 ? CALL[2] : ' ', sub(0, 3) >= 0 ? CALL[3] : ' ']} cut={run >= 0 && !done ? typed : 1e4} caret={run >= 0 && !done} hot={run < 0 ? ['update_event'] : []} hot2={run < 0 ? ['"a7"', '"15:30"', '"16:00"'] : []} />}
        {run < 0 && <>
          {sub(0, 1) >= 0 && <ClawdAt x={220} y={1060} s={230} anim={slap(sub(0, 1), 4, -3)} pose={{eyes: 'open'}} />}
          {[['工具名', S.yellow, sub(0, 2)], ['参数', S.mint, sub(0, 2) - 18], ['前后加标记', C.fmt, sub(0, 3)]].map(([t, c, g], i) => (g as number) >= 0 ? <TagP key={i} x={670} y={940 + i * 116} size={52} bg={c as string} anim={slap(g as number, 0, [-2, 1.5, -1][i])}>{t}</TagP> : <Slot key={i} x={500} y={894 + i * 116} w={340} h={92} r={26} f={f - 6 - i * 2} gone={-1} />)}
        </>}
        {run >= 0 && <>
          <DotAt who="felipe" x={210} y={980} w={150} f={f} anim={slap(run, 4, -4)} /><TagP x={210} y={1090} size={38} bg="#fff" anim={slap(run, 8, -2)}>程序</TagP>
          {!done && <Pin x={560} y={970} anim={slap(run, 10, 1)}><Bubble size={50} tail="l">等结尾……</Bubble></Pin>}
          {done && <><PillP x={530} y={976} size={46} bg={S.mint} anim={slap(sub(1, 1), 0, -2)}>去执行</PillP><Arr x1={316} y1={976} x2={400} y2={976} p={ease(sub(1, 1), 4, 12)} w={11} /><Arr x1={656} y1={976} x2={730} y2={976} p={ease(sub(1, 1), 10, 20)} w={11} />
            <Pin x={846} y={972} anim={slap(sub(1, 1), 12, 4)}><div style={{width: 180, height: 160, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 24, boxSizing: 'border-box', overflow: 'hidden'}}><div style={{height: 40, background: S.tomato, borderBottom: `6px solid ${S.ink}`}} /><div style={{textAlign: 'center', paddingTop: 22}}><Tx size={46}>日历</Tx></div></div></Pin></>}
          <Slot x={100} y={1140} w={860} h={92} r={22} f={run - 8} gone={sub(1, 2)}><Hint y={20}>结果呢？</Hint></Slot>
          <TurnP y={1140} g={sub(1, 2)} who="程序" ok><Tx size={42}>改成 15:30–16:00 了</Tx></TurnP>
        </>}
      </>}
      {cut >= 0 && <>
        <CallP y={576} h={280} size={36} anim={slap(cut, 0, -0.4, 1.12)} lines={sub(2, 2) >= 0 ? RM : [' ', ' ', ' ', ' ']} cut={brk >= 0 ? RM_CUT : 1e4} hot={brk >= 0 ? [] : ['old.png']} bad={brk >= 0 ? ['rm -r project'] : []} caret={brk >= 0} />
        {sub(2, 2) < 0 && <Tx size={46} color="#fff" style={{position: 'absolute', left: 150, top: 690}}>{sub(2, 1) >= 0 ? '写着写着，断了……' : '……'}</Tx>}
        {brk >= 0 && <TagP x={782} y={820} size={44} bg={S.tomato} color="#fff" anim={slap(brk, 6, 4)}>断在这儿</TagP>}
        <Slot x={100} y={896} w={860} h={330} r={36} f={cut - 6} gone={sub(2, 2)}><Hint y={138}>照着做，会怎样？</Hint></Slot>
        {sub(2, 2) >= 0 && <CardP x={100} y={896} w={860} h={330} r={36} bg="#fff" anim={slap(sub(2, 2), 0, 0.4, 1.12)}>
          <B x={36} y={24}><Tx size={42}>{boom >= 0 ? '要是照着执行，整个项目就没了' : '本来只想删这张旧图'}</Tx></B>
          <B x={40} y={104}><FolderI w={190} c={boom >= 0 ? '#FFC2BB' : S.lemon} x={boom >= 0} /></B><B x={70} y={262}><Mo size={36}>project</Mo></B>
          {['code', 'data', 'img'].map((t, i) => <B key={t} x={300 + i * 180} y={112}><FolderI w={130} c={boom >= 0 ? '#FFC2BB' : S.sky} x={boom >= 6 + i * 4} /><div style={{textAlign: 'center', width: 130}}><Mo size={32}>{t}</Mo></div></B>)}
          <B x={664} y={258}>{boom < 0 ? <Pill bg={S.yellow} size={32} mono>old.png</Pill> : null}</B>
        </CardP>}
        {boom >= 26 && <Pin x={398} y={810} r={26} anim={slap(boom, 26, -1)}><div style={{display: 'flex', alignItems: 'center', gap: 16, background: C.fmt, border: `6px solid ${S.ink}`, borderRadius: 26, padding: '12px 26px'}}><BrakeI w={64} /><Tx size={42}>没看到结尾，不执行</Tx></div></Pin>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ manual
export const Manual: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const read = b[1];
  const ex = b[2];
  const fix = b[3];
  const ROWS: [string, React.ReactNode, number][] = [['名字', <Mo key="n" size={42}>update_event</Mo>, sub(0, 3)], ['干什么用', <Tx key="d" size={42}>改一个已有的日程</Tx>, sub(0, 3) - 16], ['填哪些参数', <span key="p" style={{display: 'flex', gap: 14}}><Pill size={38} bg={S.mint}>id 必填</Pill><Pill mono size={38}>start</Pill><Pill mono size={38}>end</Pill></span>, sub(0, 4)]];
  const many = sub(2, 2);
  const added = sub(2, 3);
  const ok = sub(2, 4);
  return (
    <Sheet id="book" foot={ex >= 0 ? '例子出自作业 5.6 节；这种写法叫 here-document' : read >= 0 ? '工具说明之外，系统提示词也会影响它怎么用' : undefined}>
      <Head f={fix >= 0 ? fix : ex >= 0 ? ex : read >= 0 ? read : f} size={84}>{fix >= 0 ? '用错了，先改说明' : ex >= 0 ? (added >= 0 ? '说明里加一句' : '终端不收这种写法') : read >= 0 ? '它主要看这几行字' : '模型看得到什么？'}</Head>
      <Blocks f={f} n={2} g={f - 4} />
      {ex < 0 && <>
        <CardP x={100} y={576} w={860} h={210} r={30} bg={S.ink} anim={fade(slap(sub(0, 1), 0, -0.4, 1.12), 1 - 0.45 * ease(sub(0, 2), 4, 14))}>
          {[620, 480, 560, 380].map((w, i) => <div key={i} style={{position: 'absolute', left: 36 + (i % 3) * 34, top: 26 + i * 42, width: w, height: 18, borderRadius: 9, background: ['#8FD3FF', '#CDB8FF', '#8DEFC3', '#FFB48A'][i], opacity: 0.55}} />)}
        </CardP>
        <Slot x={100} y={576} w={860} h={210} r={30} f={f} gone={sub(0, 1)}><Hint y={78}>工具里面的代码？</Hint></Slot>
        {sub(0, 1) >= 0 && <TagP x={530} y={682} size={48} bg="#fff" anim={slap(sub(0, 1), 10, -2)}>里面的代码，它看不到</TagP>}
        <CardP x={100} y={822} w={860} h={410} r={36} bg={C.doc} anim={slap(sub(0, 2), 0, 0.4, 1.12)} />
        <Slot x={100} y={822} w={860} h={410} r={36} f={f - 6} gone={sub(0, 2)}><Hint y={176}>那它看得到什么？</Hint></Slot>
        {sub(0, 2) >= 0 && ROWS.map(([t, v, g], i) => <Pin key={t} x={530} y={894 + i * 132} r={22} shadow={false} anim={slap(sub(0, 2), 2 + i * 3, 0, 1.05)}><div style={{width: 804, height: 112, background: read >= 0 && (sub(1, 1) >= 0 || Math.floor(read / 14) % 3 === i) ? S.yellow : '#fff', border: `5px ${g >= 0 ? 'solid' : 'dashed'} ${g >= 0 ? S.ink : S.greyDk}`, borderRadius: 22, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 26px'}}>{g >= 0 && <><Tx size={38} w={800} style={{width: 236, display: 'inline-block'}}>{t}</Tx>{v}</>}</div></Pin>)}
        {read >= 0 && <ClawdAt x={856} y={800} s={170} anim={slap(read, 0, 5)} pose={{eyes: f % 40 < 20 ? 'left' : 'open'}} />}
      </>}
      {ex >= 0 && <>
        <Pin x={530} y={702} r={26} anim={slap(ex, 0, -0.4, 1.12)}><Win w={860} h={252} bg={S.ink} bar={S.grey} title="终端" ts={34}>
          <div style={{padding: '14px 30px'}}>{(ok >= 0 ? ['printf "你好\\n" > a.txt'] : ['cat > a.txt << EOF', '你好', 'EOF']).map((l, i) => <div key={i} style={{height: 54}}><Mo size={40} color="#fff"><span style={i === 0 && ok < 0 && sub(2, 1) >= 0 ? {background: S.tomato, borderRadius: 8, padding: '0 8px'} : undefined}>{l}</span></Mo></div>)}</div></Win></Pin>
        <Pin x={850} y={776} anim={slap(ok >= 0 ? ok - 14 : sub(2, 1), 0, 5)}><div style={{background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 60, padding: 16}}>{ok >= 0 ? <TickI s={56} p={ease(ok, 16, 26)} /> : <CrossI s={52} p={ease(sub(2, 1), 2, 14)} />}</div></Pin>
        {[0, 1, 2].map((i) => many >= 0 && <Pin key={i} x={240 + i * 290} y={926} anim={slap(many, i * 6, [-3, 0, 3][i])}><Robot w={134} f={f + i * 17} mood={ok >= 0 ? 'ok' : 'busy'} c={[S.sky, S.mint, S.lilac][i]} /></Pin>)}
        {many >= 0 && ok < 0 && [0, 1, 2].map((i) => <PillP key={i} x={340 + i * 290} y={870} size={36} mono bg="#fff" anim={slap(many, 8 + i * 6, 4)}>{'<<'}</PillP>)}
        {many < 0 && <Slot x={100} y={852} w={860} h={150} r={30} f={ex - 6} gone={-1}><Hint y={50}>谁爱这么写？</Hint></Slot>}
        <CardP x={100} y={1030} w={860} h={202} r={34} bg={C.doc} anim={slap(ex, 10, 0.4, 1.12)}><B x={32} y={20}><Tx size={42}>说明：在终端里跑一条命令。</Tx></B><B x={32} y={98}>{added >= 0 ? <div style={{...slap(added, 0, 0, 1.2), transformOrigin: 'left center'}}><Tx size={46} color={DEEP}><span style={{background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 16, padding: '6px 20px'}}>＋ 别用 {'<<'} 这种写法</span></Tx></div> : <div style={{width: 560, height: 70, border: `5px dashed ${S.greyDk}`, borderRadius: 16}} />}</B></CardP>
        {fix >= 0 && <TagP x={800} y={1180} size={44} bg={S.tomato} color="#fff" anim={slap(fix, 0, -4)}>先改这里</TagP>}
      </>}
    </Sheet>
  );
};
void bob; void MuseAt; void DocI;
