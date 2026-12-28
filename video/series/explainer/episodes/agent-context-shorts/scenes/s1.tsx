// hook 会忘了你开头说的话 · grow 对话是被什么撑长的
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, bob, Bubble, C, CardP, clamp01, ClawdAt, COL, CrossI, Ctx, DateI, DEEP, DotAt, ease, Eleven, ForkI, FULL, Head, Hint, HotelI, Mo, MuseAt, PillP, Pin, RES, Robot, S, Sheet, Show, slap, Slot, TagP, Tx, useBeats, useSub, viewAt, WANT, WantP, Win,
} from './kit';

const CHAT = [['me', 420], ['ai', 520], ['ai', 380], ['me', 300], ['ai', 560], ['ai', 440], ['me', 360], ['ai', 500], ['ai', 400]] as const;
// ------------------------------------------------------------------ hook
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, ask, work, lap, full, now] = b;
  const roll = 290 * ease(f, 16, Math.max(30, f - sub(0, 1) + 26));
  return (
    <Sheet id="note" foot={ask < 0 || (sub(4, 1) >= 0 && now < 0) ? '卡通角色只负责演示，不代表各家产品' : work < 0 ? '两条要求出自斯坦福 CS329Z 作业 1；博尔德是美国城市' : lap < 0 ? '查酒店这些活是我们配的；卡通角色不代表各家产品' : undefined}>
      <Head f={now >= 0 ? now : full >= 0 ? (sub(4, 1) >= 0 ? sub(4, 1) : full) : lap >= 0 ? (sub(3, 3) >= 0 ? sub(3, 3) : lap) : work >= 0 ? (sub(2, 2) >= 0 ? sub(2, 2) : work) : ask >= 0 ? ask : f} size={84}>{now >= 0 ? '每一圈，该给它看什么？' : full >= 0 ? (sub(4, 1) >= 0 ? '没递过去，就不知道' : '对话装不下了') : lap >= 0 ? (sub(3, 3) >= 0 ? '走一步，就是一圈' : '模型自己不记事') : work >= 0 ? (sub(2, 2) >= 0 ? '最后，你再问它' : '一连办了十一件事') : ask >= 0 ? '开头交代了两条' : '它忘了你说的话？'}</Head>
      {ask < 0 && <>
        <Pin x={530} y={780} r={26} anim={slap(f, 2, -0.4, 1.12)}><Win w={860} h={600} title="聊天" ts={34} bar={S.sky} bg="#FBF7EC">
          <div style={{position: 'absolute', left: 0, right: 0, top: 64, bottom: 0, overflow: 'hidden'}}>
            {CHAT.map(([k, w], i) => { const y = 20 + (i === 0 ? 0 : 110 + (i - 1) * 92) - roll; const me = k === 'me'; return <div key={i} style={{position: 'absolute', top: y, [me ? 'right' : 'left']: 28, width: i === 0 ? 470 : w, height: i === 0 ? 92 : 70, boxSizing: 'border-box', background: i === 0 ? WANT : me ? COL.me : COL.ai, border: `5px solid ${S.ink}`, borderRadius: 24, display: 'flex', alignItems: 'center', paddingLeft: 26, gap: 14}}>{i === 0 ? <Tx size={44}>你开头说的话</Tx> : <><div style={{width: w * 0.5, height: 12, borderRadius: 6, background: 'rgba(43,33,64,0.28)'}} /><div style={{width: w * 0.2, height: 12, borderRadius: 6, background: 'rgba(43,33,64,0.28)'}} /></>}</div>; })}
          </div></Win></Pin>
        <MuseAt x={880} y={1130} w={190} anim={slap(f, 8, 3)} />
        <ClawdAt x={220} y={1140} s={230} anim={slap(f, 5, -3)} pose={{eyes: sub(0, 1) >= 0 ? (f % 30 < 15 ? 'left' : 'right') : 'open'}} />
        {sub(0, 1) >= 0 && <Pin x={560} y={1130} anim={slap(sub(0, 1), 8, 2)}><Bubble size={60} tail="l">什么话？</Bubble></Pin>}
      </>}
      {ask >= 0 && work < 0 && <>
        <MuseAt x={230} y={640} w={250} anim={slap(ask, 0, -3)} />
        <Pin x={650} y={600} anim={slap(ask, 5, 1)}><Bubble size={54} tail="l">帮我办一次团建</Bubble></Pin>
        <Slot x={190} y={800} w={680} h={270} r={14} f={ask} gone={sub(1, 1)}><Hint y={104} size={46}>有两条要求……</Hint></Slot>
        {sub(1, 1) >= 0 && <WantP x={530} y={935} w={680} size={78} a={1} b={ease(sub(1, 2), 0, 6)} anim={slap(sub(1, 1), 0, -2, 1.2)} />}
        <ClawdAt x={830} y={1150} s={170} anim={slap(ask, 12, 3)} pose={{eyes: 'left'}} />
      </>}
      {work >= 0 && lap < 0 && <>
        {[[HotelI, '查酒店'], [ForkI, '问餐厅'], [DateI, '排日程']].map(([I, t], i) => { const Ic = I as React.FC<{w: number}>; const g = work - 6 - i * 16; return <React.Fragment key={i}><Slot x={100 + i * 296} y={486} w={268} h={240} r={30} f={work} gone={g} />{g >= 0 && <CardP x={100 + i * 296} y={486} w={268} h={240} bg="#fff" anim={slap(g, 0, [-1.5, 1, 1.5][i], 1.2)}><B x={74} y={22}><Ic w={120} /></B><B x={0} y={168} w={256} style={{textAlign: 'center'}}><Tx size={42}>{t as string}</Tx></B></CardP>}</React.Fragment>; })}
        <Pin x={530} y={800} r={16} shadow={false} anim={slap(work, 4, 0, 1.05)}><Eleven n={Math.floor(clamp01(sub(2, 1) / 26) * 11)} s={64} gap={13} /></Pin>
        {sub(2, 2) < 0 ? <WantP x={530} y={1040} w={560} size={62} anim={slap(work, 2, -1.5, 1.05)} /> : <>
          <MuseAt x={190} y={960} w={180} anim={slap(sub(2, 2), 0, -3)} /><Pin x={610} y={940} anim={slap(sub(2, 2), 4, 1)}><Bubble size={52} tail="l">预算多少，去哪儿？</Bubble></Pin>
          <ClawdAt x={840} y={1140} s={210} anim={slap(work, 0, 0, 1)} pose={{eyes: f % 40 < 20 ? 'left' : 'right'}} />
          {sub(2, 3) >= 0 ? <Pin x={500} y={1130} anim={slap(sub(2, 3), 2, -2)}><Bubble size={56} tail="r">呃……</Bubble></Pin> : null}</>}
      </>}
      {lap >= 0 && now < 0 && <>
        <DotAt who="felipe" x={220} y={620} w={190} f={f} anim={slap(lap, 3, -4)} /><TagP x={220} y={752} size={46} bg="#fff" anim={slap(lap, 6, -2)}>程序</TagP>
        <ClawdAt x={840} y={620} s={220} anim={slap(lap, 0, 3)} pose={{eyes: 'left'}} /><TagP x={840} y={752} size={46} bg={S.peach} anim={slap(lap, 6, 2)}>模型</TagP>
        {full < 0 ? <>
          <Slot x={352} y={510} w={350} h={230} r={24} f={lap} gone={sub(3, 2)}><Hint y={86} size={40}>转头就忘</Hint></Slot>
          {sub(3, 2) >= 0 && <><CardP x={352} y={510} w={350} h={230} r={24} bg="#fff" anim={slap(sub(3, 2), 0, 0, 1.15)}><B x={20} y={16}><Tx size={38}>前面的对话</Tx></B>{['me', 'ai', 'res', 'ai', 'res'].map((k, i) => <B key={i} x={20} y={74 + i * 27} w={298} h={20} style={{background: i ? COL[k as 'ai'] : WANT, borderRadius: 7, border: `3px solid ${S.ink}`, boxSizing: 'border-box'}} />)}</CardP></>}
          {(['查酒店', '看结果，再查一家', '问餐厅'] as const).map((t, i) => { const g = i === 0 ? sub(3, 1) : sub(3, 3) - (i - 1) * 8; return <React.Fragment key={t}><Slot x={100} y={836 + i * 132} w={860} h={112} r={28} f={lap - 4} gone={g} />{g >= 0 && <Pin x={530} y={892 + i * 132} r={28} anim={slap(g, 0, 0.3, 1.1)}><div style={{width: 860, height: 112, boxSizing: 'border-box', background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 28, display: 'flex', alignItems: 'center', padding: '0 30px', gap: 24}}><div style={{background: C.turn, border: `5px solid ${S.ink}`, borderRadius: 18, padding: '4px 20px'}}><Tx size={44}>第 {i + 1} 圈</Tx></div><Tx size={48}>{t}</Tx></div></Pin>}</React.Fragment>; })}
        </> : <>
          <Pin x={552} y={860} r={26} anim={slap(full, 0, 0, 1.1)}><Ctx w={290} h={620} {...viewAt(8 + ease(full, 2, 40) * 20, sub(4, 1) >= 0 ? 'drop' : 'all')} max={3300} /></Pin>
          {sub(4, 1) < 0 ? <TagP x={850} y={900} size={50} bg={S.tomato} color="#fff" anim={slap(full, 26, 4)}>装不下了</TagP>
            : <><WantP x={244} y={960} w={312} size={33} on={false} anim={slap(sub(4, 1), 0, -5, 1.15)} /><Pin x={244} y={1096} anim={slap(sub(4, 1), 6, 0)}><CrossI s={64} p={ease(sub(4, 1), 6, 18)} /></Pin><Pin x={838} y={960} anim={slap(sub(4, 1), 12, 2)}><Bubble size={44} tail="tl" w={230}>没看见这句</Bubble></Pin></>}
        </>}
      </>}
      {now >= 0 && <>
        <DotAt who="felipe" x={200} y={600} w={170} f={f} anim={slap(now, 0, -4)} />
        <Pin x={610} y={590} anim={slap(now, 4, 1)}><Bubble size={50} tail="l">{sub(5, 1) >= 0 ? '挑哪些递过去？' : 'Harness 搭好了'}</Bubble></Pin>
        <Pin x={330} y={960} r={26} anim={slap(now, 6, -0.5, 1.1)}><Win w={460} h={500} title="这一圈给它看的" ts={36} bar={C.carry}>{[0, 1, 2].map((i) => <div key={i} style={{margin: '26px 28px 0', height: 96, border: `5px dashed ${S.greyDk}`, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mo size={56} color={S.greyDk}>?</Mo></div>)}</Win></Pin>
        {[['你的要求', WANT], ['旧的结果', RES], ['存的文件', S.sky], ['一段摘要', S.lemon]].map(([t, c], i) => <TagP key={t} x={790 + bob(f, 5, 70, i * 20)} y={760 + i * 122} size={50} bg={c} anim={slap(sub(5, 1), i * 5, [3, -2, 2, -3][i])}>{t}</TagP>)}
        <Slot x={600} y={710} w={360} h={500} r={30} f={now} gone={sub(5, 1)} />
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ grow
export const Grow: React.FC = () => {
  const f = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const [, all, sim, two] = b;
  const res = sub(0, 3);
  const own = sub(0, 4);
  const n1 = 15 * ease(all, 4, Math.max(20, all - sub(1, 1)));
  const drop = sub(1, 2);
  const span = Math.max(30, sim - sub(2, 3));
  const n2 = sim < 0 ? 0 : sub(2, 3) < 0 ? (FULL.drop - 1) * clamp01((sim - 10) / (span - 10)) : sub(2, 4) < 0 ? FULL.drop - 1 : FULL.drop + 2;
  const V = sim >= 0 ? viewAt(n2, 'drop') : drop >= 0 ? viewAt(FULL.all + 2, 'drop') : viewAt(n1, 'all');
  const lost = sim >= 0 ? sub(2, 4) : drop;
  return (
    <Sheet id="tape" foot={sim >= 0 && two < 0 ? '自己写的模拟，没调真模型；四千是故意设小的' : all < 0 ? 'SWE-agent 的 50 题初步实验；斯坦福 CS329Z 第 6 讲 PDF 第 66 页' : undefined}>
      <Head f={two >= 0 ? two : sim >= 0 ? (lost >= 0 ? lost : sub(2, 3) >= 0 ? sub(2, 3) : sim) : drop >= 0 ? drop : all >= 0 ? all : res >= 0 ? res : f} size={84}>{two >= 0 ? '两路办法' : sim >= 0 ? (lost >= 0 ? '第一句，被挤掉了' : sub(2, 3) >= 0 ? '第三件，就满了' : '拿团建模拟一遍') : drop >= 0 ? '从最早的开始扔？' : all >= 0 ? '全带着，装不下' : res >= 0 ? '大头是工具结果' : '对话被什么撑长？'}</Head>
      {all < 0 && <>
        <Pin x={260} y={730} anim={slap(f, 2, -3)}><Robot w={250} f={f} mood="busy" /></Pin>
        {sub(0, 1) >= 0 && <TagP x={260} y={930} size={44} bg="#fff" anim={slap(sub(0, 1), 0, -2)}>写代码的 Agent</TagP>}
        <Tx size={42} style={{position: 'absolute', left: 520, top: 490, opacity: ease(sub(0, 2), 0, 6)}}>平均一圈的内容</Tx>
        <Slot x={500} y={560} w={460} h={660} r={34} f={f} gone={res}>{Array.from({length: 11}, (_, i) => <B key={i} x={18} y={16 + i * 57} w={412} h={46} style={{opacity: ease(f, 6 + i * 11, 12 + i * 11), background: '#E4DFEF', border: `4px solid ${S.greyDk}`, borderRadius: 12, boxSizing: 'border-box'}} />)}</Slot>
        {res < 0 && sub(0, 2) >= 0 && <TagP x={730} y={880} size={50} bg="#fff" anim={slap(sub(0, 2), 0, -2)}>都是些什么？</TagP>}
        {res >= 0 && <Pin x={730} y={560 + 277} r={30} anim={slap(res, 0, 0, 1.12)}><div style={{width: 460, height: 554, boxSizing: 'border-box', background: RES, border: `6px solid ${S.ink}`, borderRadius: '30px 30px 10px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}><Mo size={150}>84%</Mo><Tx size={48}>工具返回的结果</Tx></div></Pin>}
        {res >= 0 && (own >= 0 ? <Pin x={730} y={1172} r={20} anim={slap(own, 0, 0, 1.15)}><div style={{width: 460, height: 96, boxSizing: 'border-box', background: S.peach, border: `6px solid ${S.ink}`, borderRadius: '10px 10px 30px 30px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}>{sub(0, 5) >= 0 && <Mo size={64}>16%</Mo>}<Tx size={38}>想的＋写的命令</Tx></div></Pin> : <Slot x={500} y={1124} w={460} h={96} r={20} f={res} gone={-1} />)}
      </>}
      {all >= 0 && two < 0 && <>
        <Pin x={350} y={860} r={26} anim={slap(all, 0, -0.3, 1.1)}><Ctx w={460} h={620} v={V.v} over={sim < 0 && drop < 0 && V.over} /></Pin>
        {sim < 0 && drop < 0 && V.over && <TagP x={350} y={522} size={46} bg={S.tomato} color="#fff" anim={slap(sub(1, 1) + 10, 0, -3)}>装不下了</TagP>}
        {/* legend and counters */}
        {lost < 0 && <div style={{position: 'absolute', left: 620, top: 560, display: 'flex', flexDirection: 'column', gap: 22, opacity: ease(all, 4, 12)}}>{([['你说的', COL.me], ['模型写的', COL.ai], ['工具结果', RES]] as const).map(([t, c]) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 18}}><div style={{width: 58, height: 42, background: c, border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} /><Tx size={42}>{t}</Tx></div>)}</div>}
        {lost >= 0 ? <><Arr x1={566} y1={590} x2={740} y2={800} bend={-0.25} p={ease(lost, 0, 10)} w={11} color={S.tomato} /><WantP x={790} y={930} w={330} size={40} on={false} anim={slap(lost, 6, 5, 1.2)} /></>
          : sim >= 0 && sub(2, 1) >= 0 ? <Pin x={790} y={900} r={28} anim={slap(sub(2, 1), 0, 2)}><div style={{background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 28, padding: '14px 28px', textAlign: 'center'}}><Tx size={38} style={{display: 'block'}}>每圈最多</Tx><Mo size={76}>4,000</Mo><Tx size={34} style={{display: 'block'}}>token</Tx></div></Pin>
          : sim < 0 && drop < 0 ? <ClawdAt x={790} y={960} s={210} anim={slap(all, 6, 3)} pose={{eyes: 'left'}} /> : <ClawdAt x={790} y={960} s={210} pose={{eyes: 'left'}} />}
        {sim >= 0 && <Pin x={530} y={1212} r={14} shadow={false} anim={slap(sim, 4, 0, 1.05)}><Eleven n={Math.max(0, V.req - 1)} stop={sub(2, 3) >= 0 ? 3 : undefined} s={62} gap={15} /></Pin>}
        {drop >= 0 && sim < 0 && <TagP x={790} y={1160} size={40} bg="#fff" anim={slap(drop, 10, -2)}>最早的先走</TagP>}
      </>}
      {two >= 0 && <>
        {([['少让它自己绕', C.turn, sub(3, 1)], ['每圈少带一点', C.carry, sub(3, 2)]] as const).map(([t, c, g], i) => <React.Fragment key={t}><Slot x={100 + i * 446} y={490} w={414} h={400} r={38} f={two} gone={g} />{g >= 0 && <CardP x={100 + i * 446} y={490} w={414} h={400} r={38} bg={c} anim={slap(g, 0, i ? 1.2 : -1.2, 1.2)}>
          <B x={0} y={30} w={402} style={{textAlign: 'center'}}><Tx size={56}>{t}</Tx></B>
          <B x={96} y={130}>{i === 0 ? <svg width={210} height={210} viewBox="0 0 210 210" fill="none" strokeLinecap="round" strokeLinejoin="round"><g transform={`rotate(${f * 1.6} 105 105)`}><path d="M172 70A76 76 0 1 0 181 116" stroke="#fff" strokeWidth={32} /><path d="M172 70A76 76 0 1 0 181 116" stroke={S.ink} strokeWidth={15} /><path d="M140 76H178V36" stroke={S.ink} strokeWidth={15} /></g></svg>
            : <div style={{width: 210, height: 214, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 24, boxSizing: 'border-box', padding: 14}}>{[34, 12, 26, 12, 12, 26].map((h, k) => <div key={k} style={{height: h, marginBottom: 8, borderRadius: 6, border: `3px solid ${S.ink}`, boxSizing: 'border-box', background: [WANT, S.lemon, RES, S.peach, S.mint, RES][k]}} />)}</div>}</B>
        </CardP>}</React.Fragment>)}
        <Slot x={250} y={950} w={560} h={250} r={14} f={two - 4} gone={sub(3, 3)} />
        {sub(3, 3) >= 0 && <><WantP x={530} y={1060} w={560} size={62} anim={slap(sub(3, 3), 0, -1.5, 1.2)} /><TagP x={760} y={1196} size={46} bg={S.tomato} color="#fff" anim={slap(sub(3, 3), 14, -3)}>不能丢</TagP></>}
      </>}
    </Sheet>
  );
};
void PillP; void Show; void DEEP;
