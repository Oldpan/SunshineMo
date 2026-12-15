// loopcore · ladder · feedback · exits · hacking — the time axis: loop on evidence, climb the ladder, stop honestly.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {
  Arr, At, Bubble, CardP, Clawd, ClawdAt, Clock, CodeCard, Cross, Dot, FONT_MONO, GrokBot, L, LayerChip, Lock, Mail, Mark, MuseChar, Node, NoBox, Pill, PillP, Pin, Rows, S, Stage, Stamp, Strike,
  TagP, Tests, Title, Tx, Wall, at, bob, clamp, ease, fade, grow, lerp, out, peel, slap, span, wiggle,
} from './kit';

// ------------------------------------------------------------------ loopcore
const EVID = [
  {k: '模型自述', s: '「看起来没问题」「应该能过」', c: S.peach},
  {k: '独立审查', s: '独立上下文里的审查者', c: S.lilac},
  {k: '执行轨迹', s: '轨迹显示测试确实跑过', c: S.sky},
  {k: '确定性验证', s: '退出码 0 · 编译通过', c: S.mint},
];
export const LoopCore: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const ev = at(b, 4) >= 0;
  const title = span(b, 6) ? '看最弱的那一档' : ev ? '证据有强弱' : span(b, 3) ? '按证据循环' : span(b, 2) ? '轮到 Loop' : '「应该」';
  const tkey = span(b, 6) ? 6 : ev ? 4 : span(b, 3) ? 3 : span(b, 2) ? 2 : 0;
  return (
    <Stage dark>
      <Title y={405} size={76} anim={slap(at(b, tkey), 0, -1.5)}>
        {title}
      </Title>
      {span(b, 0, 2) && (
        <>
          <ClawdAt x={260} y={900 + bob(f, 5, 44)} s={260} pose={{arms: 'up'}} anim={slap(at(b, 0), 0, -3)} />
          <Pin x={660} y={680} r={34} anim={slap(at(b, 0), 14, 2)}>
            <Bubble w={560} size={42} tail="bl">
              所有测试<span style={{background: at(b, 1) >= 0 ? S.yellow : undefined, borderRadius: 10, padding: '0 6px', outline: at(b, 1) >= 0 ? `5px solid ${S.tomato}` : undefined}}>应该</span>都能过了
            </Bubble>
          </Pin>
          <Pin x={820} y={960} anim={slap(at(b, 0), 30, 6)}>
            <Clock s={130} t={0.25 + clamp(at(b, 0) / 60) * 0.75} />
          </Pin>
          <TagP x={820} y={1080} bg={S.white} size={30} anim={slap(at(b, 0), 36, 2)}>
            独自干了一小时
          </TagP>
          {span(b, 1, 2) && (
            <>
              <CardP x={540} y={1210} w={820} h={150} r={28} anim={slap(at(b, 1), 30, -1)}>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-around', height: '100%'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                    <Mark ok s={56} />
                    <Tx size={34}>能干活</Tx>
                  </div>
                  <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                    <Mark ok={false} s={56} />
                    <Tx size={34}>保证做对</Tx>
                  </div>
                </div>
              </CardP>
            </>
          )}
        </>
      )}
      {span(b, 2, 3) && <MiniLoop t0={at(b, 2)} f={f} />}
      {span(b, 3, 4) && (
        <>
          <CardP x={300} y={820} w={400} h={460} bg={S.peach} r={30} anim={slap(at(b, 3), 0, -2)}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 16, position: 'relative'}}>
              <Gauge v={0.95} />
              <Tx size={42}>模型的自信</Tx>
              <div style={{position: 'absolute', inset: 30, opacity: ease(at(b, 3), 30, 36)}}>
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <line x1="6" y1="6" x2="94" y2="94" stroke={S.tomato} strokeWidth="5" vectorEffect="non-scaling-stroke" style={{strokeWidth: 14}} />
                </svg>
              </div>
            </div>
          </CardP>
          <CardP x={790} y={820} w={400} h={460} bg={S.mint} r={30} anim={slap(at(b, 3), 20, 2)}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 16}}>
              <CodeCard dark w={330} size={28} lines={['$ pytest', {t: 'exit code 0', c: '#7CF0A8'}]} />
              <Tx size={42}>证据</Tx>
              <Mark ok s={70} />
            </div>
          </CardP>
          <TagP x={540} y={1210} bg={S.yellow} size={38} anim={slap(at(b, 3), 40, -1)}>
            「它说做完了」不算停止条件
          </TagP>
        </>
      )}
      {ev && (
        <>
          {EVID.map((e, i) => {
            const show = i === 0 ? at(b, 4) : at(b, 5) - [0, 0, 20, 70][i];
            if (show < 0) return null;
            const y = 1150 - i * 170;
            const w = 480 + i * 70;
            const weak = span(b, 6) && i === 0;
            return (
              <CardP key={e.k} x={560} y={y} w={w} h={140} bg={e.c} r={26} anim={slap(show, 0, [-1, 1, -0.6, 0.6][i])} style={{outline: weak ? `8px solid ${S.yellow}` : undefined}}>
                <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 24px'}}>
                  <Tx size={40} style={{display: 'block'}}>{e.k}</Tx>
                  <Tx size={26} w={800} style={{display: 'block', marginTop: 4}}>
                    {e.s}
                  </Tx>
                </div>
              </CardP>
            );
          })}
          {at(b, 5) >= 0 && (
            <>
              <TagP x={150} y={640} bg={S.green} color="#fff" size={30} anim={slap(at(b, 5), 40, -6)}>
                最强
              </TagP>
              <TagP x={150} y={1150} bg={S.tomato} color="#fff" size={30} anim={slap(at(b, 5), 44, -6)}>
                最弱
              </TagP>
            </>
          )}
          {span(b, 4, 5) && (
            <Pin x={820} y={950} anim={slap(at(b, 4), 20, 4)}>
              <ClawdMini />
            </Pin>
          )}
          {span(b, 6) && (
            <TagP x={540} y={1300} bg={S.yellow} size={34} anim={slap(at(b, 6), 20, -1)}>
              肯听模型一面之词，就只是自述循环
            </TagP>
          )}
        </>
      )}
    </Stage>
  );
};
const ClawdMini: React.FC = () => <Clawd size={170} pose={{arms: 'one-up', eyes: 'left'}} />;
const Gauge: React.FC<{v: number}> = ({v}) => {
  const a = Math.PI * (1 - v);
  return (
    <svg width={220} height={130} viewBox="0 0 220 130" strokeLinecap="round">
      <path d="M20 115 A90 90 0 0 1 200 115" fill="none" stroke="#fff" strokeWidth="26" />
      <path d="M20 115 A90 90 0 0 1 200 115" fill="none" stroke={S.ink} strokeWidth="6" />
      <line x1="110" y1="115" x2={110 + Math.cos(a) * 80} y2={115 - Math.sin(a) * 80} stroke={S.tomato} strokeWidth="9" />
      <circle cx="110" cy="115" r="10" fill={S.ink} />
    </svg>
  );
};
/** model → tool → result → model, plus the three things loop engineering adds. */
const MiniLoop: React.FC<{t0: number; f: number}> = ({t0, f}) => {
  const C = [540, 760];
  const R = 210;
  const N = ['模型', '工具', '结果'];
  const tt = ((f % 90) / 90) * Math.PI * 2;
  return (
    <>
      <At x={C[0]} y={C[1]} anim={grow(t0, 0, 0.6)}>
        <svg width={520} height={520} viewBox="0 0 520 520">
          <circle cx="260" cy="260" r={R} fill="none" stroke="#fff" strokeWidth="14" />
          <circle cx="260" cy="260" r={R} fill="none" stroke={L.loop} strokeWidth="8" strokeDasharray="30 22" transform={`rotate(${f * 2} 260 260)`} />
          <circle cx={260 + Math.cos(tt) * R} cy={260 + Math.sin(tt) * R} r="16" fill={S.yellow} stroke={S.ink} strokeWidth="5" />
        </svg>
      </At>
      {N.map((n, i) => {
        const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
        return (
          <Pin key={n} x={C[0] + Math.cos(a) * R} y={C[1] + Math.sin(a) * R} r={22} anim={slap(t0, 6 + i * 6, 0)}>
            <Node label={n} w={160} h={80} size={34} bg={i === 0 ? S.lemon : '#fff'} />
          </Pin>
        );
      })}
      <TagP x={540} y={760} bg={S.white} size={28} anim={slap(t0, 24, 0)}>
        Agent 自带的小循环
      </TagP>
      {['明确目标', '客观证据', '停止条件'].map((t, i) => (
        <PillP key={t} x={230 + i * 310} y={1150} bg={[S.sky, S.mint, S.peach][i]} size={36} anim={slap(t0, 50 + i * 10, [-2, 1, 2][i])}>
          {t}
        </PillP>
      ))}
      <TagP x={540} y={1270} bg={S.yellow} size={34} anim={slap(t0, 80, -1)}>
        Loop 工程：有意识地设计它
      </TagP>
    </>
  );
};

// ------------------------------------------------------------------ ladder L0..L5
const RUNG = [
  {l: 'L0', n: 'Agent 循环', t: '秒级'},
  {l: 'L1', n: '验证循环', t: '分钟级'},
  {l: 'L2', n: '审查循环', t: '分钟到小时'},
  {l: 'L3', n: '跨会话循环', t: '小时到天'},
  {l: 'L4', n: '事件触发', t: '天到周'},
  {l: 'L5', n: '自我改进', t: '周到月'},
];
export const Ladder: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  // which rung is lit at each beat
  const lit = span(b, 5) ? [4, 5] : span(b, 4) ? [3] : span(b, 3) ? [2] : span(b, 2) ? [1, 2] : span(b, 1) ? [0] : [];
  const RX = 380;
  const y = (i: number) => 1230 - i * 140;
  return (
    <Stage>
      <Title y={405} size={76} anim={slap(at(b, 0), 0, -1.5)}>
        Loop 的阶梯
      </Title>
      {RUNG.map((r, i) => {
        const on = lit.includes(i);
        return (
          <CardP key={r.l} x={RX} y={y(i)} w={500} h={110} bg={on ? L.loop : '#fff'} r={24} anim={fade(slap(at(b, 0), i * 6, [-1, 1][i % 2]), on || lit.length === 0 ? 1 : 0.55)}>
            <div style={{display: 'flex', alignItems: 'center', height: '100%', padding: '0 18px', gap: 16}}>
              <div style={{width: 74, height: 74, borderRadius: 16, background: S.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>
                <span style={{fontFamily: FONT_MONO, fontWeight: 900, fontSize: 36, color: '#fff'}}>{r.l}</span>
              </div>
              <div>
                <Tx size={36} style={{display: 'block'}}>
                  {r.n}
                </Tx>
                <Tx size={24} w={800} style={{display: 'block', opacity: 0.7}}>
                  {r.t}
                </Tx>
              </div>
            </div>
          </CardP>
        );
      })}
      {/* L0: stops when the model stops calling tools */}
      {span(b, 1, 2) && (
        <>
          <ClawdAt x={800} y={1170} s={200} pose={{arms: 'up'}} hop anim={slap(at(b, 1), 0, 3)} />
          <Pin x={800} y={1000} r={30} anim={slap(at(b, 1), 16, -2)}>
            <Bubble w={240} size={34} tail="bl">
              修好了！
            </Bubble>
          </Pin>
          <At x={810} y={850}>
            <Stamp f={at(b, 1) - 50} size={40} rot={8}>
              过早宣布
            </Stamp>
          </At>
        </>
      )}
      {/* L1 + L2 */}
      {span(b, 2, 4) && (
        <>
          {span(b, 2, 3) && <Pin x={800} y={1080} r={24} anim={slap(at(b, 2), 0, 2)}>
            <Tests w={300} size={26} title="检查" rows={[{n: 'tests', s: 'pass'}, {n: 'build', s: 'pass'}, {n: 'types', s: 'pass'}]} />
          </Pin>}
          <Pin x={800} y={span(b, 3) ? 960 : 840} anim={slap(at(b, 2), 34, -3)}>
            <GrokBot shape="circle" s={span(b, 3) ? 190 : 150} look={[span(b, 3) ? -8 : 0, 0]} />
          </Pin>
          <TagP x={800} y={span(b, 3) ? 1110 : 950} bg={S.white} size={28} anim={slap(at(b, 2), 44, 2)}>
            独立上下文的评判者
          </TagP>
        </>
      )}
      {span(b, 3, 4) && (
        <Pin x={795} y={700} r={30} anim={slap(at(b, 3), 10, -1)}>
          <Bubble w={320} size={28} tail="bl">
            完成条件的每一条，
            <br />
            都满足了吗？
          </Bubble>
        </Pin>
      )}
      {/* L3: Muse picks up PROGRESS.md */}
      {span(b, 4, 5) && (
        <>
          <Pin x={820} y={880 + bob(f, 5, 40)} anim={slap(at(b, 4), 0, 3)}>
            <MuseChar pose="wave" w={240} />
          </Pin>
          <Pin x={800} y={1110} r={20} anim={slap(at(b, 4), 20, -3)}>
            <CodeCard name="PROGRESS.md" w={300} size={22} lines={['目标 #3107', '已尝试 …', '下一步 …']} />
          </Pin>
          <TagP x={800} y={680} bg={S.white} size={28} anim={slap(at(b, 4), 30, 2)}>
            新会话 · 同一个目标
          </TagP>
        </>
      )}
      {/* L4 + L5 */}
      {span(b, 5) && (
        <>
          <Pin x={800} y={740} anim={slap(at(b, 5), 0, 6)}>
            <div style={{transform: `rotate(${wiggle(f, 8, 6)}deg)`}}>
              <Clock s={130} t={0.3} bg={S.lemon} />
            </div>
          </Pin>
          <TagP x={800} y={860} bg={S.white} size={28} anim={slap(at(b, 5), 10, -2)}>
            新问题单 · 定时任务
          </TagP>
          <Pin x={800} y={1040} r={20} anim={slap(at(b, 5), 50, 2)}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <Pill bg={S.peach} size={26}>
                反复的失败
              </Pill>
              <Tx size={34}>→</Tx>
              <Pill bg={S.mint} size={26}>
                新检查
              </Pill>
            </div>
          </Pin>
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ feedback
export const Feedback: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const title = span(b, 2) ? '给具体反馈' : '先写检查，再写代码';
  const tkey = span(b, 2) ? 2 : 0;
  return (
    <Stage dark>
      <Title y={405} size={76} anim={slap(at(b, tkey), 0, -1.5)}>
        {title}
      </Title>
      {span(b, 0, 2) && (
        <>
          <Pin x={540} y={640} r={26} anim={slap(at(b, 0), 0, -1)}>
            <CodeCard name="test_reset_email_google_user" w={860} size={30} lines={['# 动手之前先写', 'reset(google_user)', 'assert sent_emails == 1']} />
          </Pin>
          <Pin x={540} y={940} r={24} anim={slap(at(b, 0), 34, 1)}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 24, padding: '14px 26px'}}>
              <Mark ok={false} s={70} />
              <Tx size={40}>在现有代码上失败</Tx>
              <Pill bg={S.yellow} size={28}>
                这就对了
              </Pill>
            </div>
          </Pin>
        </>
      )}
      {span(b, 1, 2) && (
        <>
          <Pin x={540} y={1120} r={20} anim={slap(at(b, 1), 0, -1)}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 26, padding: '8px 22px'}}>
              <Mark ok s={50} />
              <Tx size={34}>改之前就绿的测试</Tx>
              <Tx size={34} color={S.tomato}>
                → 什么都证明不了
              </Tx>
            </div>
          </Pin>
          <TagP x={540} y={1260} bg={S.white} size={32} anim={slap(at(b, 1), 50, 1)}>
            写不出验证条件 = 任务还没想清楚
          </TagP>
        </>
      )}
      {span(b, 2) && (
        <>
          {span(b, 2, 3) && (
            <Pin x={170} y={600} anim={slap(at(b, 2), 0, -6)}>
              <RedLight on={Math.floor(f / 10) % 2 === 0} />
            </Pin>
          )}
          <Pin x={span(b, 3) ? 540 : 590} y={span(b, 3) ? 640 : 800} r={26} anim={slap(at(b, 2), 10, 1, 1.3)}>
            <Rows
              w={span(b, 3) ? 860 : 740}
              size={span(b, 3) ? 28 : 32}
              leftW={150}
              rows={[
                ['预期', '1 封邮件进入发送队列'],
                ['实际', '0 封，提前返回'],
                ['位置', <span key="l" style={{fontFamily: FONT_MONO}}>auth/reset.py:44</span>],
                ['已排除', '通过队列重发'],
              ]}
              show={span(b, 3) ? 4 : Math.floor(clamp(at(b, 2) / 70) * 3 + 0.999)}
              hi={span(b, 3) ? 3 : at(b, 2) > 90 ? 2 : -1}
            />
          </Pin>
          {span(b, 3) && <Paths t0={at(b, 3)} />}
        </>
      )}
    </Stage>
  );
};
const RedLight: React.FC<{on: boolean}> = ({on}) => (
  <svg width={110} height={200} viewBox="0 0 110 200">
    <rect x="10" y="10" width="90" height="180" rx="24" fill={S.ink} stroke="#fff" strokeWidth="5" />
    <circle cx="55" cy="58" r="30" fill={on ? S.tomato : '#5A2430'} />
    <circle cx="55" cy="140" r="30" fill="#2E4A36" />
  </svg>
);
/** three attempts: the first one's dead end is marked, the third avoids it. */
const Paths: React.FC<{t0: number}> = ({t0}) => (
  <>
    <Pin x={200} y={1060} r={22} anim={slap(t0, 0, -2)}>
      <Node label="第 1 次" w={170} h={80} size={30} />
    </Pin>
    <Arr x1={290} y1={1060} x2={520} y2={970} p={ease(t0, 10, 24)} w={7} />
    <Pin x={640} y={960} r={20} anim={slap(t0, 20, 2)}>
      <div style={{position: 'relative', background: S.grey, border: `5px solid ${S.ink}`, borderRadius: 20, padding: '6px 18px'}}>
        <Tx size={30}>通过队列重发</Tx>
        <Strike p={ease(t0, 30, 40)} />
      </div>
    </Pin>
    <Pin x={200} y={1220} r={22} anim={slap(t0, 40, 2)}>
      <Node label="第 3 次" w={170} h={80} size={30} bg={S.lemon} />
    </Pin>
    <Arr x1={290} y1={1220} x2={560} y2={1220} p={ease(t0, 50, 64)} w={7} color={S.yellow} />
    <Pin x={720} y={1220} r={20} anim={slap(t0, 60, -1)}>
      <Pill bg={S.mint} size={30}>
        查 reset.py:44
      </Pill>
    </Pin>
  </>
);

// ------------------------------------------------------------------ exits
const PTS1 = [12, 7, 4, 4, 4];
const PTS2 = [9, 3, 5];
export const Exits: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const chart = at(b, 3) >= 0 && at(b, 5) < 0;
  const title = span(b, 5) ? '问错的问题' : chart ? '停滞还是发散' : '三个诚实的出口';
  const tkey = span(b, 5) ? 5 : chart ? 3 : 0;
  return (
    <Stage>
      <Title y={405} size={76} anim={slap(at(b, tkey), 0, -1.5)}>
        {title}
      </Title>
      {span(b, 0, 1) && <Leak t0={at(b, 0)} f={f} />}
      {span(b, 1, 3) && (
        <>
          <Door x={235} y={850} t0={at(b, 1)} bg={S.mint} name="成功退出" sub={"证据确认\n做完了"} dim={span(b, 2)} />
          <Door x={540} y={850} t0={at(b, 1) - 50} bg={S.lemon} name="预算耗尽" sub={"轮次 · Token\n费用 · 时间"} dim={span(b, 2)} />
          {at(b, 2) >= 0 && <Door x={845} y={850} t0={at(b, 2)} bg={S.peach} name="停滞退出" sub={"连续两次\n结果相同"} hi />}
          {span(b, 1, 2) && (
            <TagP x={540} y={1250} bg={S.white} size={32} anim={slap(at(b, 1), 70, 1)}>
              比如：最多 3 次，或 1 美元
            </TagP>
          )}
          {span(b, 2, 3) && (
            <TagP x={700} y={1250} bg={S.yellow} size={36} anim={slap(at(b, 2), 30, -2)}>
              最常被忘，却最省钱
            </TagP>
          )}
        </>
      )}
      {chart && (
        <>
          <Chart x={540} y={span(b, 4) ? 690 : 780} pts={PTS1} max={12} t0={at(b, 3)} color={S.tomato} label="失败测试数" verdict="停滞 → 停下换方案" flatFrom={2} small={span(b, 4)} />
          {span(b, 4) && <Chart x={540} y={1110} pts={PTS2} max={12} t0={at(b, 4)} color={S.purple} label="审查意见数" verdict="发散 → 越修越乱" small />}
        </>
      )}
      {span(b, 5) && (
        <>
          <ClawdAt x={540} y={760 + bob(f, 4, 50)} s={260} pose={{arms: 'down', eyes: 'closed'}} anim={slap(at(b, 5), 0, 0)} />
          <PillP x={300} y={980} bg={S.white} size={32} anim={slap(at(b, 5), 16, -3)}>
            缺了看不见的信息？
          </PillP>
          <PillP x={780} y={980} bg={S.white} size={32} anim={slap(at(b, 5), 26, 3)}>
            任务定义错了？
          </PillP>
          <TagP x={540} y={1180} bg={S.yellow} size={38} anim={slap(at(b, 5), 60, -1)}>
            Loop 修不好一个问错的问题
          </TagP>
        </>
      )}
    </Stage>
  );
};
const Leak: React.FC<{t0: number; f: number}> = ({t0, f}) => (
  <>
    <At x={540} y={760} anim={grow(t0, 0, 0.6)}>
      <svg width={460} height={460} viewBox="0 0 460 460">
        <circle cx="230" cy="230" r="170" fill="none" stroke={S.ink} strokeWidth="16" strokeDasharray="70 26" transform={`rotate(${f * 4} 230 230)`} />
      </svg>
    </At>
    {Array.from({length: 7}, (_, i) => {
      const t = ((f - t0 + i * 13) % 90) / 90;
      if (f - t0 < i * 6) return null;
      return (
        <At key={i} x={520 + (i % 3) * 30} y={950 + t * 330} style={{opacity: 1 - t}}>
          <div style={{width: 64, height: 64, borderRadius: 64, background: S.yellow, border: `5px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Tx size={36}>$</Tx>
          </div>
        </At>
      );
    })}
    <TagP x={540} y={760} bg={S.white} size={36} anim={slap(t0, 10, -2)}>
      没有出口的循环
    </TagP>
    <TagP x={800} y={1150} bg={S.tomato} color="#fff" size={34} anim={slap(t0, 40, 3)}>
      持续漏钱
    </TagP>
  </>
);
const Door: React.FC<{x: number; y: number; t0: number; bg: string; name: string; sub: string; dim?: boolean; hi?: boolean}> = ({x, y, t0, bg, name, sub, dim, hi}) => (
  <Pin x={x} y={y} r={30} anim={fade(slap(t0, 0, 0), dim ? 0.55 : 1)}>
    <div style={{width: 220, height: 520, background: bg, border: `7px solid ${S.ink}`, borderRadius: '130px 130px 24px 24px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 18, outline: hi ? `9px solid ${S.yellow}` : undefined}}>
      <Tx size={40}>{name}</Tx>
      <Tx size={26} w={800} style={{whiteSpace: 'pre-line', textAlign: 'center'}}>
        {sub}
      </Tx>
      <div style={{width: 22, height: 22, borderRadius: 22, background: S.ink, alignSelf: 'flex-end', marginTop: 30}} />
    </div>
  </Pin>
);
const Chart: React.FC<{x: number; y: number; pts: number[]; max: number; t0: number; color: string; label: string; verdict: string; flatFrom?: number; small?: boolean}> = ({x, y, pts, max, t0, color, label, verdict, flatFrom, small}) => {
  const W = 840;
  const H = small ? 300 : 420;
  const PX = 80;
  const PY = small ? 130 : 150;
  const gx = (i: number) => PX + (i * (W - PX - 60)) / 4;
  const gy = (v: number) => H - 40 - (v / max) * (H - PY - 40);
  const shown = clamp((t0 - 6) / 70) * (pts.length - 1);
  const d = pts
    .map((v, i) => (i <= Math.ceil(shown) ? `${i ? 'L' : 'M'}${gx(Math.min(i, shown))} ${gy(i <= shown ? v : pts[i - 1] + (v - pts[i - 1]) * (shown - (i - 1)))}` : ''))
    .join(' ');
  return (
    <CardP x={x} y={y} w={W} h={H} r={30} anim={slap(t0, 0, 0)}>
      <div style={{position: 'absolute', left: 24, top: 12}}>
        <Tx size={32}>{label}</Tx>
      </div>
      <svg width={W} height={H} style={{position: 'absolute', left: -6, top: -6}}>
        {flatFrom !== undefined && shown >= pts.length - 1 && <rect x={gx(flatFrom) - 20} y={gy(pts[flatFrom]) - 30} width={gx(pts.length - 1) - gx(flatFrom) + 40} height={60} rx={20} fill={S.yellow} opacity={0.7} />}
        <line x1={PX - 20} y1={H - 40} x2={W - 40} y2={H - 40} stroke={S.ink} strokeWidth="4" />
        <path d={d} fill="none" stroke={color} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
        {pts.map((v, i) =>
          i <= shown ? (
            <g key={i}>
              <circle cx={gx(i)} cy={gy(v)} r="16" fill="#fff" stroke={S.ink} strokeWidth="5" />
              <text x={gx(i)} y={gy(v) - 26} textAnchor="middle" fontFamily={FONT_MONO} fontWeight={900} fontSize={34} fill={S.ink}>
                {v}
              </text>
            </g>
          ) : null,
        )}
      </svg>
      <div style={{position: 'absolute', right: 22, top: 12, opacity: clamp((t0 - 80) / 10)}}>
        <Pill bg={S.yellow} size={28}>
          {verdict}
        </Pill>
      </div>
    </CardP>
  );
};

// ------------------------------------------------------------------ hacking
const SICK = ['原地空转', '来回震荡', '目标漂移', '刷分作弊', '过早交卷', '上下文腐化'];
export const Hacking: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const title = span(b, 3) ? '结构隔离' : span(b, 1) ? '刷分作弊' : 'Loop 的六种病';
  const tkey = span(b, 3) ? 3 : span(b, 1) ? 1 : 0;
  const edit = ease(at(b, 1), 30, 50);
  return (
    <Stage dark>
      <Title y={405} size={76} anim={slap(at(b, tkey), 0, -1.5)}>
        {title}
      </Title>
      {span(b, 0, 1) &&
        SICK.map((s, i) => (
          <PillP key={s} x={i % 2 ? 760 : 320} y={620 + Math.floor(i / 2) * 210} bg={i === 3 ? S.tomato : '#fff'} color={i === 3 ? '#fff' : S.ink} size={44} anim={fade(slap(at(b, 0), i * 6, [-2, 2, -1, 1, 2, -2][i]), i === 3 || at(b, 0) < 50 ? 1 : 0.5)}>
            {s}
          </PillP>
        ))}
      {span(b, 1, 3) && (
        <>
          <Pin x={600} y={700} r={26} anim={slap(at(b, 1), 0, 1)}>
            <div style={{position: 'relative'}}>
              <CodeCard
                name="test_reset_email.py"
                w={700}
                size={34}
                lines={['reset(google_user)', edit < 0.5 ? 'assert sent == 1' : {t: 'assert sent == 0', c: S.tomato}]}
                hi={1}
                hiColor={edit < 0.5 ? undefined : 'rgba(255,90,77,0.25)'}
              />
            </div>
          </Pin>
          <ClawdAt x={180} y={900} s={200} pose={{arms: 'one-up', eyes: 'right'}} anim={slap(at(b, 1), 10, -3)} />
          {edit > 0.5 && (
            <Pin x={600} y={960} anim={slap(at(b, 1), 52, 2)}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 24, padding: '10px 24px'}}>
                <Mark ok s={60} />
                <Tx size={40}>检查变绿了</Tx>
              </div>
            </Pin>
          )}
        </>
      )}
      {span(b, 2, 3) && (
        <>
          <Arr x1={240} y1={1100} x2={760} y2={1100} p={ease(at(b, 2), 10, 26)} color={S.yellow} w={10} />
          <TagP x={500} y={1040} bg={S.yellow} size={32} anim={slap(at(b, 2), 20, -1)}>
            改测试：最短路径
          </TagP>
          <Arr x1={240} y1={1180} x2={760} y2={1180} p={ease(at(b, 2), 30, 60)} color="#fff" w={7} bend={0.2} dash />
          <TagP x={500} y={1290} bg={S.white} size={30} anim={slap(at(b, 2), 40, 1)}>
            改代码：要绕远路
          </TagP>
          <TagP x={860} y={1100} bg={S.white} size={30} anim={slap(at(b, 2), 60, 3)}>
            无关恶意
          </TagP>
        </>
      )}
      {span(b, 3) && (
        <>
          <ClawdAt x={240} y={860} s={220} pose={{arms: 'down', eyes: 'right'}} anim={slap(at(b, 3), 0, -2)} />
          <TagP x={240} y={1020} bg={S.white} size={30} anim={slap(at(b, 3), 6, -2)}>
            干活的
          </TagP>
          <At x={500} y={lerp(660, 860, ease(at(b, 3), 14, 26))}>
            <Wall w={110} h={420} />
          </At>
          <Pin x={790} y={760} anim={slap(at(b, 3), 30, 3)}>
            <GrokBot shape="hexagon" s={170} look={[-10, 0]} />
          </Pin>
          <Pin x={790} y={980} r={20} anim={slap(at(b, 3), 40, -2)}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 18, padding: '6px 16px'}}>
              <Lock s={40} />
              <Tx size={30}>测试 · 评判标准</Tx>
            </div>
          </Pin>
          <TagP x={790} y={1110} bg={S.white} size={30} anim={slap(at(b, 3), 46, 2)}>
            评判者
          </TagP>
          <TagP x={540} y={1260} bg={S.yellow} size={34} anim={slap(at(b, 3), 60, -1)}>
            干活的不能写评判者的输入
          </TagP>
        </>
      )}
    </Stage>
  );
};
