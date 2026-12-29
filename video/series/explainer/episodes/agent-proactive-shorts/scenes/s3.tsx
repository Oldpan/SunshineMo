// two 一个看着一个干活 · learn 从你的反应里学 · priv 一直看着你 · outro 回到那张表 · all 十一集合起来
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  Arr, B, Badge, Bubble, C, CardP, ClawdAt, CrossI, DEEP, DocI, DotAt, ease, EyeI, Head, Hint, Ledger, LineP, LockI, Mid, Mo, MuseAt, Num, PdfI, Person, Pin, Pop, Robot, S, ScreenI, Sheet, slap, Slot, TagP, Term, ThumbI, Tx, useBeats, useSub, Win,
} from './kit';

// ------------------------------------------------------------------ two
export const Two: React.FC = () => {
  const f = useCurrentFrame();
  const sub = useSub();
  const split = sub(0, 1), eye = sub(0, 2), act = sub(0, 3), pi = sub(0, 4);
  const h = pi >= 0 ? pi : act >= 0 ? act : eye >= 0 ? eye : split >= 0 ? split : f;
  return (
    <Sheet id="pair" foot="第 19 讲 PDF 第 47 页；Coco 的代码仓库写明，动手的那个用 Pi 搭的">
      <Head f={h} size={84}>{pi >= 0 ? '底子就是 Pi' : act >= 0 ? '真要动手，叫另一个' : eye >= 0 ? '一个，一直看着' : split >= 0 ? '拆成两个' : '点了头，谁来干？'}</Head>
      {split < 0 && <>
        <Pin x={530} y={640} r={34} anim={slap(f, 0, -0.6, 1.08)}><Pop w={640} size={62} btn on>要不要我替你填？</Pop></Pin>
        <Arr x1={530} y1={786} x2={530} y2={850} p={ease(f, 10, 20)} w={14} />
        <Pin x={530} y={1046} r={26} anim={slap(f, 16, 0.4, 1.08)}><Term h={350} lines={[['写代码的那种'], ['写一段，跑一下，再改', '#8CF0BE']]} n={2} f={f} size={58} lh={1.7} title="命令行" /></Pin>
      </>}
      {split >= 0 && <>
        <Slot x={100} y={490} w={860} h={310} r={38} f={split - 1} gone={eye}><Hint y={126} size={52}>一个</Hint></Slot>
        <Slot x={100} y={920} w={860} h={310} r={38} f={split - 3} gone={act}><Hint y={126} size={52}>另一个</Hint></Slot>
        {eye >= 0 && <CardP x={100} y={490} w={860} h={310} r={38} bg={C.it} anim={slap(eye, 0, -0.4, 1.1)}><B x={30} y={34}><ScreenI w={236} /></B><B x={78} y={66}><EyeI w={140} /></B><B x={300} y={34}><Tx size={66}>一直看着屏幕</Tx><Tx size={50} color={C.sub} style={{marginTop: 18}}>只管一件事：</Tx><Tx size={62} style={{marginTop: 6}}>该不该帮</Tx></B></CardP>}
        {act >= 0 && <><Arr x1={330} y1={810} x2={330} y2={908} p={ease(act, 0, 9)} color={S.tomato} w={15} /><TagP x={560} y={860} size={50} bg={S.yellow} anim={slap(act, 4, -2)}>该帮，才叫它</TagP>
          <CardP x={100} y={920} w={860} h={310} r={38} bg={S.lemon} anim={slap(act, 6, 0.4, 1.1)}><B x={52} y={62}><Robot w={190} f={f} mood="busy" /></B><B x={300} y={34}><Tx size={66}>动手干活</Tx><div style={{marginTop: 26, height: 150, width: 510, boxSizing: 'border-box', borderRadius: 28, border: pi >= 0 ? `6px solid ${S.ink}` : `5px dashed ${S.greyDk}`, background: pi >= 0 ? '#fff' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>{pi >= 0 ? <><Mo size={92}>Pi</Mo><Tx size={48} color={C.sub}>第 2 集讲过</Tx></> : <Tx size={48} color={S.greyDk}>它是谁？</Tx>}</div></B></CardP></>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ learn
const ACTS = [['点了赞', '帮对了', C.good, 2], ['随手关掉', '白打扰', C.bad, 3], ['自己跑来问', '刚才漏了', S.lemon, 4]] as const;
export const Learn: React.FC = () => {
  const f = useCurrentFrame();
  const [, fine, week, first] = useBeats();
  const sub = useSub();
  const h = first >= 0 ? (sub(3, 2) >= 0 ? sub(3, 2) : sub(3, 1) >= 0 ? sub(3, 1) : first) : week >= 0 ? (sub(2, 2) >= 0 ? sub(2, 2) : week) : fine >= 0 ? fine : sub(0, 1) >= 0 ? sub(0, 1) : f;
  const fill = sub(1, 1), read = sub(1, 2);
  return (
    <Sheet id="notes" foot={first >= 0 ? (sub(3, 2) >= 0 ? '建议出自 Anthropic，2026 年 11 月' : 'Coco 的试用，2026 年') : week >= 0 ? '原始分 0.199 到 0.515，满分 1，这里换成十分；漏了几次只能估' : fine >= 0 ? 'Coco 一位作者自己用，到第五天学到的，不是通用规矩' : 'Coco 的做法；第 19 讲 PDF 第 46、48 页'}>
      <Head f={h} size={84}>{first >= 0 ? (sub(3, 2) >= 0 ? '一开始，先安静点' : sub(3, 1) >= 0 ? '六个人，没等到' : '头一天，不认识你') : week >= 0 ? (sub(2, 2) >= 0 ? '两分，涨到五分' : '十个人，用一周') : fine >= 0 ? '能细到这样' : sub(0, 1) >= 0 ? '只能看你的反应' : '对没对，谁说了算？'}</Head>
      {fine < 0 && <>
        {([['写代码', '跑一下', f - 1, C.idle], ['来得对不对', '看你的反应', sub(0, 1), C.it]] as const).map(([t, d, g, bg], i) => { const x = 100 + i * 440; return <React.Fragment key={t}><Slot x={x} y={490} w={420} h={186} r={34} f={f - 3} gone={g} />{g >= 0 && <CardP x={x} y={490} w={420} h={186} r={34} bg={bg} anim={slap(g, 0, i ? 0.6 : -0.6, 1.1)}><Mid w={420} y={14}><Tx size={48} color={C.sub}>{t}</Tx></Mid><Mid w={420} y={80}><Tx size={62}>{d}</Tx></Mid></CardP>}</React.Fragment>; })}
        {ACTS.map(([t, d, bg, c], i) => { const g = sub(0, c), y = 706 + i * 178; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={164} r={34} f={f - 6 - i * 2} gone={g}><Hint y={52} size={50}>第{['一', '二', '三'][i]}种反应</Hint></Slot>{g >= 0 && <CardP x={100} y={y} w={860} h={164} r={34} bg="#fff" anim={slap(g, 0, i % 2 ? 0.4 : -0.4, 1.1)}><Mid w={180} y={0} h={150}>{i === 0 ? <ThumbI w={104} /> : i === 1 ? <CrossI s={78} /> : <Person w={112} f={f} />}</Mid><B x={188} y={40}><Tx size={58}>{t}</Tx></B><B x={552} y={28}><div style={{...slap(g, 14, 0, 1.12), width: 270, height: 96, boxSizing: 'border-box', background: bg, border: `6px solid ${S.ink}`, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={52}>{d}</Tx></div></B></CardP>}</React.Fragment>; })}
      </>}
      {fine >= 0 && week < 0 && ([['填空着的几处', '来', fill, C.goodBg], ['从头通读', '不出声', read, C.idle]] as const).map(([t, d, g, bg], i) => { const x = 100 + i * 440; return <React.Fragment key={t}><Slot x={x} y={490} w={420} h={740} r={38} f={fine - i * 3} gone={g}><Hint y={330} size={50}>{i ? '另一种时候' : '同一份文档'}</Hint></Slot>{g >= 0 && <CardP x={x} y={490} w={420} h={740} r={38} bg={bg} anim={slap(g, 0, i ? 0.6 : -0.6, 1.1)}>
        <Mid w={420} y={22}><Tx size={56}>{t}</Tx></Mid>
        <B x={44} y={116}><div style={{position: 'relative', width: 320, height: 330, boxSizing: 'border-box', background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 22}}>{Array.from({length: 7}, (_, k) => { const gap = !i && (k === 2 || k === 5); return <div key={k} style={{position: 'absolute', left: 26, top: 26 + k * 42, width: gap ? 256 : [250, 230, 256, 214, 250, 240, 170][k], height: gap ? 28 : 16, boxSizing: 'border-box', borderRadius: 9, background: gap ? S.yellow : '#D5CDEB', border: gap ? `4px dashed ${S.ink}` : undefined}} />; })}{i === 1 && <div style={{position: 'absolute', left: 10, top: 14 + ((g * 1.6) % 270), width: 288, height: 34, borderRadius: 10, background: 'rgba(94,200,255,0.4)', border: `4px solid ${S.ink}`, boxSizing: 'border-box'}} />}</div></B>
        <Mid w={420} y={468} h={140}><div style={{opacity: i ? 0.45 : 1}}><Robot w={132} f={f} mood={i ? 'ok' : 'busy'} /></div>{i === 0 && <div style={slap(g, 12, 0, 1.12)}><Bubble w={190} size={36} tail="l">我来补？</Bubble></div>}</Mid>
        <Mid w={420} y={618}><div style={{background: i ? '#fff' : C.good, border: `6px solid ${S.ink}`, borderRadius: 26, padding: '4px 40px 14px'}}><Tx size={58}>{d}</Tx></div></Mid>
      </CardP>}</React.Fragment>; })}
      {week >= 0 && first < 0 && <>
        <CardP x={100} y={490} w={860} h={200} r={36} bg="#fff" anim={slap(week, 1, -0.3, 1.08)}><Mid w={860} y={0} h={184}><div style={{display: 'flex', gap: 4}}>{Array.from({length: 10}, (_, i) => <div key={i} style={{opacity: ease(week, 3 + i * 2, 8 + i * 2)}}><Person w={78} f={f + i * 9} /></div>)}</div></Mid></CardP>
        {([['第一天', 2, S.lemon], ['一周后', 5.2, C.good]] as const).map(([t, v, c], i) => { const g = sub(2, 2) - i * 18, y = 720 + i * 262; return <React.Fragment key={t}><Pin x={530} y={y + 124} r={36} anim={slap(week, 4 + i * 3, 0, 1.06)}><div style={{position: 'relative', width: 860, height: 248, boxSizing: 'border-box', background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 36}}><B x={34} y={20}><Tx size={56}>{t}</Tx></B>{sub(2, 1) >= 0 && <B x={620} y={28} w={200}><Tx size={44} color={C.sub} style={{textAlign: 'right'}}>满分 10</Tx></B>}
          <div style={{position: 'absolute', left: 34, top: 116, width: 780, height: 92, border: `5px dashed ${S.greyDk}`, borderRadius: 20, boxSizing: 'border-box'}} />{g >= 0 && <div style={{position: 'absolute', left: 34, top: 116, width: 78 * v * ease(g, 0, 18), height: 92, background: c, border: `6px solid ${S.ink}`, borderRadius: 20, boxSizing: 'border-box'}} />}{g >= 0 && <B x={34 + 78 * v + 20} y={116} style={{opacity: ease(g, 8, 16)}}><Mo size={84}>{i ? '5.2' : '2.0'}</Mo></B>}</div></Pin></React.Fragment>; })}
      </>}
      {first >= 0 && <>
        <CardP x={100} y={490} w={860} h={330} r={38} bg="#fff" anim={slap(first, 1, -0.3, 1.08)}><Mid w={860} y={30} h={150}><div style={{display: 'flex', gap: 4}}>{Array.from({length: 10}, (_, i) => { const off = i >= 4 && sub(3, 1) >= (i - 4) * 4; return <div key={i} style={{opacity: off ? 0.28 : 1, transform: `translateY(${off ? 10 : 0}px)`}}><Person w={78} f={f + i * 9} /></div>; })}</div></Mid><Mid w={860} y={196} h={100}>{sub(3, 1) >= 0 ? <div style={slap(sub(3, 1), 6, 0, 1.1)}><Tx size={54}>六个人，一条有用的也没等到</Tx></div> : <Tx size={54} color={S.greyDk}>它还不认识你</Tx>}</Mid></CardP>
        {([['一开始', '先安静点', sub(3, 3), C.idle], ['熟了', '再多说', sub(3, 3) - 20, C.good]] as const).map(([t, d, g, bg], i) => { const x = 100 + i * 440; return <React.Fragment key={t}><Slot x={x} y={850} w={420} h={380} r={38} f={first - 4 - i * 2} gone={sub(3, 3) < 0 ? -1 : g} />{g >= 0 && sub(3, 3) >= 0 && <CardP x={x} y={850} w={420} h={380} r={38} bg={bg} anim={slap(g, 0, i ? 0.6 : -0.6, 1.12)}><Mid w={420} y={20}><Tx size={50} color={C.sub}>{t}</Tx></Mid><Mid w={420} y={92} h={170}><Robot w={136} f={f} mood={i ? 'busy' : 'ok'} />{i === 1 && <Bubble w={124} size={40} tail="l">……</Bubble>}</Mid><Mid w={420} y={274}><Tx size={64}>{d}</Tx></Mid></CardP>}</React.Fragment>; })}
        {sub(3, 3) >= 20 && <Arr x1={506} y1={1040} x2={558} y2={1040} p={ease(sub(3, 3) - 20, 2, 9)} w={13} />}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ priv
const CHAT = [['小林', '下周三我去做手术'], ['阿七', '这个月先借我点']] as const;
const KEEP = [['能在自己电脑上跑，就别往外传', C.good], ['用不着的，不记', S.lemon], ['要往外发，先问你', C.it]] as const;
export const Priv: React.FC = () => {
  const f = useCurrentFrame();
  const [, quote, keep] = useBeats();
  const sub = useSub();
  const oth = sub(0, 1), gu = sub(0, 2);
  const h = keep >= 0 ? keep : quote >= 0 ? quote : gu >= 0 ? gu : oth >= 0 ? oth : f;
  return (
    <Sheet id="lock" foot={keep >= 0 ? '第 19 讲 PDF 第 54 页' : quote >= 0 ? 'GUM 论文里的一位试用者，认识作者' : '第 19 讲 PDF 第 53 页；聊天内容是示意'}>
      <Head f={h} size={84}>{keep >= 0 ? '那就这么管' : quote >= 0 ? '试用的人说' : gu >= 0 ? '还会猜你没说的' : oth >= 0 ? '他们没答应过' : '屏幕上不光有你'}</Head>
      {quote < 0 && <>
        <Pin x={530} y={700} r={26} anim={slap(f, 1, 0, 1.06)}><Win w={860} h={420} bar={S.sky} title="你的屏幕" ts={40}>{CHAT.map(([n, t], i) => <div key={n} style={{position: 'absolute', left: 30, top: 92 + i * 156, display: 'flex', alignItems: 'center', gap: 20}}><Person w={112} f={f + i * 20} /><div style={{background: '#F4F1FB', border: `5px solid ${S.ink}`, borderRadius: 26, padding: '14px 30px 22px'}}><Tx size={36} color={C.sub}>{n}</Tx><Tx size={52}>{t}</Tx></div></div>)}</Win></Pin>
        {oth >= 0 && [0, 1].map((i) => <TagP key={i} x={836} y={640 + i * 156} size={42} bg={S.tomato} color="#fff" anim={slap(oth, 2 + i * 8, i ? 3 : -3)}>没答应过</TagP>)}
        {(['身体怎么样', '手头紧不紧'] as const).map((t, i) => { const g = sub(0, 3) - i * 18, x = 100 + i * 440; return <React.Fragment key={t}><Slot x={x} y={940} w={420} h={290} r={38} f={f - 5 - i * 2} gone={sub(0, 3) < 0 ? -1 : g}>{gu >= 0 && <Hint y={112} size={50}>它猜……</Hint>}</Slot>{g >= 0 && sub(0, 3) >= 0 && <CardP x={x} y={940} w={420} h={290} r={38} bg={C.badBg} anim={slap(g, 0, i ? 0.7 : -0.7, 1.12)}><Mid w={420} y={26} h={130}><EyeI w={170} /></Mid><Mid w={420} y={174}><Tx size={60}>{t}</Tx></Mid></CardP>}</React.Fragment>; })}
      </>}
      {quote >= 0 && keep < 0 && <>
        <CardP x={100} y={490} w={860} h={560} r={44} bg="#fff" anim={slap(quote, 1, -0.5, 1.06)}><B x={36} y={4}><Tx size={180} color={S.tomato} style={{lineHeight: 1}}>“</Tx></B><B x={90} y={156}>{sub(1, 1) >= 0 && <div style={slap(sub(1, 1), 0, 0, 1.06)}><Tx size={68}>要不是认识你们，</Tx><Tx size={68} style={{marginTop: 14}}>信得过你们，</Tx></div>}</B><B x={90} y={370}>{sub(1, 2) >= 0 && <div style={{...slap(sub(1, 2), 0, 0, 1.06), background: S.yellow, border: `6px solid ${S.ink}`, borderRadius: 26, padding: '10px 26px 20px'}}><Tx size={72}>我绝不会装。</Tx></div>}</B></CardP>
        <Pin x={250} y={1140} anim={slap(quote, 6, -2)}><Person w={190} f={f} /></Pin><Pin x={790} y={1130} anim={slap(quote, 9, 3)}><LockI w={160} /></Pin>
      </>}
      {keep >= 0 && KEEP.map(([t, bg], i) => { const g = i ? sub(2, i) : keep, y = 490 + i * 250; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={230} r={38} f={keep - i * 3} gone={g}><Hint y={82} size={50}>第{['一', '二', '三'][i]}条</Hint></Slot>{g >= 0 && <CardP x={100} y={y} w={860} h={230} r={38} bg={bg} anim={slap(g, 0, i % 2 ? 0.5 : -0.5, 1.1)}><Mid w={230} y={0} h={214}>{i === 0 ? <ScreenI w={160} /> : i === 1 ? <DocI w={120} n={4} c="#EDE8F7" /> : <Bubble w={150} size={50} tail="bl">发？</Bubble>}</Mid>{i === 1 && <B x={92} y={66}><CrossI s={86} /></B>}<B x={246} y={i ? 66 : 26}>{i ? <Tx size={68}>{t}</Tx> : <><Tx size={62}>能在自己电脑上跑</Tx><Tx size={62} style={{marginTop: 10}}>就别往外传</Tx></>}</B></CardP>}</React.Fragment>; })}
    </Sheet>
  );
};

// ------------------------------------------------------------------ outro
export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const [, ans] = useBeats();
  const sub = useSub();
  const acc = sub(0, 1), nod = sub(0, 2), chk = sub(0, 3);
  const n = nod >= 0 ? Math.min(6, 3 + Math.floor(nod / 8)) : 3;
  const h = ans >= 0 ? (sub(1, 2) >= 0 ? sub(1, 2) : sub(1, 1) >= 0 ? sub(1, 1) : ans) : chk >= 0 ? chk : nod >= 0 ? nod : acc >= 0 ? acc : f;
  return (
    <Sheet id="desk" foot={ans >= 0 ? undefined : '示意；抽两行核对，是第 19 讲那个例子里的提醒'}>
      <Head f={h} size={84}>{ans >= 0 ? (sub(1, 2) >= 0 ? '先问，再动手' : sub(1, 1) >= 0 ? '该来' : '它该不该来？') : chk >= 0 ? '抽两行，核对一下' : nod >= 0 ? '你点了头' : acc >= 0 ? '算过账，才问' : '回到那张表格'}</Head>
      {ans < 0 && <>
        <Pin x={400} y={612} r={34} anim={slap(f, 0, -1, 1.08)}><Pop w={600} size={64} btn on={nod >= 0}>要不要我替你填？</Pop></Pin>
        <ClawdAt x={850} y={630} s={210} anim={slap(f, 3, 3)} hop={nod >= 0 && nod < 50} pose={{eyes: 'open'}} seed={2} />
        <Pin x={650} y={998} r={26} anim={slap(f, 5, 0.5, 1.06)}><Ledger w={620} h={464} rows={6} n={n} g={nod >= 0 ? (n < 6 ? nod % 8 + 6 : 99) : 99} f={f} size={46} /></Pin>
        <MuseAt x={206} y={1120} w={210} anim={slap(f, 7, 0)} />
        {[0, 1, 2].map((i) => <Pin key={i} x={160 + i * 34} y={850 + i * 18} o={5} anim={slap(f, 6 + i * 2, -8 + i * 7)}><PdfI w={112} /></Pin>)}
        {chk >= 0 && [1, 4].map((r, i) => <Pin key={r} x={912} y={926 + r * 54} anim={slap(chk, 4 + i * 12, 4)}><Badge ok s={70} /></Pin>)}
      </>}
      {ans >= 0 && <>
        <MuseAt x={280} y={620} w={250} anim={slap(ans, 2, 0)} /><ClawdAt x={740} y={640} s={280} anim={slap(ans, 4, 0)} pose={{eyes: 'open', arms: sub(1, 1) >= 0 && f % 28 < 14 ? 'up' : 'down'}} seed={2} />
        <Slot x={100} y={790} w={860} h={220} r={40} f={ans - 4} gone={sub(1, 1)}><Hint y={76} size={52}>什么时候该来？</Hint></Slot>
        {sub(1, 1) >= 0 && <CardP x={100} y={790} w={860} h={220} r={40} bg={C.good} anim={slap(sub(1, 1), 0, -0.5, 1.12)}><Mid w={860} y={0} h={204}><Tx size={82}>帮得上，又不添乱</Tx></Mid></CardP>}
        <Slot x={100} y={1030} w={860} h={200} r={40} f={ans - 6} gone={sub(1, 2)}><Hint y={66} size={52}>来了以后呢？</Hint></Slot>
        {sub(1, 2) >= 0 && <CardP x={100} y={1030} w={860} h={200} r={40} bg={S.yellow} anim={slap(sub(1, 2), 0, 0.4, 1.12)}><Mid w={860} y={0} h={184}><Tx size={78}>先问一句，再动手</Tx></Mid></CardP>}
      </>}
    </Sheet>
  );
};

// ------------------------------------------------------------------ all
const EPS: [string, number, number][] = [['全貌', 0, 0], ['模型', 1, 0], ['查资料', 1, 12], ['工具和循环', 1, 26], ['上下文', 2, 0], ['记忆和分工', 2, 14], ['改提示词\n再训练', 3, 0], ['攒考题', 3, 34], ['考试', 3, 48], ['防骗', 4, 0], ['什么时候\n该来', 5, 0]];
const FIXES = [['它不知道', '去补资料', '3', 2], ['它忘了', '上下文、记忆', '5、6', 3], ['它办砸了', '翻记录', '4', 4], ['改完了', '再考一遍', '9', 5]] as const;
export const All: React.FC = () => {
  const f = useCurrentFrame();
  const [, make, bye] = useBeats();
  const sub = useSub();
  const last = sub(0, 5);
  const h = bye >= 0 ? bye : make >= 0 ? (sub(1, 2) >= 0 ? sub(1, 2) : make) : last >= 0 ? last : sub(0, 3) >= 0 ? sub(0, 3) : f;
  return (
    <Sheet id="map" foot={bye >= 0 ? '跟着斯坦福 CS329Z 的顺序讲；卡通角色只负责演示' : make >= 0 ? 'mini-SWE-agent 的 Agent 主体约一百行' : undefined}>
      <Head f={h} size={84}>{bye >= 0 ? '我是老潘，下期见' : make >= 0 ? (sub(1, 2) >= 0 ? '哪儿不对，查哪儿' : '自己从零写一个') : last >= 0 ? '补上最后一块' : sub(0, 3) >= 0 ? '让它靠得住' : sub(0, 1) >= 0 ? '把它搭起来' : '十一集，讲完了'}</Head>
      {make < 0 && <>
        {EPS.map(([t, c, d], i) => { const x = 100 + (i % 3) * 293, y = 490 + Math.floor(i / 3) * 187, g0 = c ? sub(0, c) : f, g = g0 < 0 ? -1 : g0 - d; const bg = i === 10 ? S.yellow : i === 0 ? '#fff' : i < 6 ? C.it : C.good; return <React.Fragment key={t}><Slot x={x} y={y} w={274} h={170} r={30} f={f - i} gone={g} />{g >= 0 && <CardP x={x} y={y} w={274} h={170} r={30} bg={bg} anim={slap(g, 0, (i % 3) - 1, i === 10 ? 1.3 : 1.12)}><B x={14} y={10}><Num n={i + 1} s={50} /></B><Mid w={274} y={t.includes('\n') ? 50 : 46} h={110}><Tx size={t.includes('\n') ? 45 : t.length > 4 ? 46 : 52} style={{whiteSpace: 'pre-line', textAlign: 'center', lineHeight: 1.05}}>{t}</Tx></Mid></CardP>}</React.Fragment>; })}
        <ClawdAt x={756} y={1146} s={130} anim={slap(f, 8, -3)} hop={last >= 0} seed={1} /><DotAt who="todd" x={886} y={1150} w={96} f={f} anim={slap(f, 11, 3)} />
      </>}
      {make >= 0 && bye < 0 && <>
        <Slot x={100} y={490} w={860} h={170} r={36} f={make - 1} gone={sub(1, 1)}><Hint y={54} size={50}>先别用现成的框架</Hint></Slot>
        {sub(1, 1) >= 0 && <CardP x={100} y={490} w={860} h={170} r={36} bg={S.yellow} anim={slap(sub(1, 1), 0, -0.4, 1.1)}><Mid w={860} y={0} h={154}><Tx size={72}>一百来行，就能跑</Tx></Mid></CardP>}
        {FIXES.map(([t, d, ep, c], i) => { const g = sub(1, c), y = 682 + i * 139; return <React.Fragment key={t}><Slot x={100} y={y} w={860} h={126} r={32} f={make - 4 - i * 2} gone={g} />{g >= 0 && <LineP y={y} h={126} g={g} rot={i % 2 ? 0.3 : -0.3} bg={i === 3 ? C.good : '#fff'} size={54} right={<div style={{display: 'flex', alignItems: 'center', gap: 20}}><Tx size={54} color={DEEP}>{d}</Tx><div style={{background: S.ink, borderRadius: 18, padding: '4px 18px 10px'}}><Tx size={36} color="#fff">第 {ep} 集</Tx></div></div>}>{t}</LineP>}</React.Fragment>; })}
      </>}
      {bye >= 0 && <>
        <CardP x={100} y={490} w={860} h={330} r={44} bg={S.yellow} anim={slap(bye, 1, -0.8, 1.1)}><Mid w={860} y={36}><Tx size={118}>从零搭 Agent</Tx></Mid><Mid w={860} y={196}><Tx size={64}>全 11 集</Tx></Mid></CardP>
        <MuseAt x={250} y={1090} w={260} anim={slap(bye, 4, 0)} /><ClawdAt x={546} y={1100} s={270} anim={slap(bye, 7, 0)} wave={10} hop seed={2} />
        <DotAt who="todd" x={796} y={1130} w={130} f={f} anim={slap(bye, 10, -3)} /><DotAt who="felipe" x={912} y={1010} w={110} f={f} anim={slap(bye, 12, 4)} /><DotAt who="iggy" x={770} y={960} w={104} f={f} anim={slap(bye, 14, 3)} />
      </>}
    </Sheet>
  );
};
