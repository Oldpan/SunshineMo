// Scene 9 · outro · popflat master (Official Fig 7 Full Closed Loop + Takeaway + 老潘 Sign-off):
// b0: Exact Fig 7 hub-and-spoke topology (Timers -> Inbox -> Run; Memory <-> Run -> Permissions; Run -> Outbox -> User -> return lane x=942 back to Inbox without touching any card!).
// b1: Core takeaway banner split across sub(1,0) and sub(1,1) for brisk half-sentence cadence.
// b2: Signature sign-off ("我是老潘 · 下期再见") with shock rings & confetti burst!
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {
  Burst,
  Card,
  Center,
  Illus,
  Kicker,
  OUTLINE,
  P,
  Packet,
  Pill,
  pop,
  prog,
  Ring,
  shakeAt,
  slam,
  Sparkles,
  Stage,
  T,
  useSub,
} from './common';

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();

  const wakePairAt = sub(0, 1); // 定时器和收件箱管叫醒
  const workPairAt = sub(0, 2); // 记忆本和权限锁陪它干活
  const outAt = sub(0, 3); // 发件箱把结果送给你
  const loopBackAt = sub(0, 4); // 你的回答又流回收件箱
  const banner2At = sub(1, 1); // 而是靠这五个小零件
  const signOff = b[2]; // 我是老潘，下期再见

  const fadeLoop = signOff >= 0 ? 1 - prog(signOff, 10) : 1;
  const sh = shakeAt(frame, [frame - wakePairAt, frame - workPairAt, frame - outAt, frame - b[1], frame - banner2At, frame - signOff + 4], 16);

  return (
    <Stage shake={sh} spin={0.2}>
      {/* ==================== PHASE A: b0..b1 (Fig 7 Hub-and-Spoke + Outer Return Loop) ==================== */}
      {fadeLoop > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: fadeLoop, transform: `translateY(${(1 - fadeLoop) * -140}px)`}}>
          <Kicker tag="全景合体 · 5 个零件闭环（原图7）" f={b[0]} />

          {/* Exact Fig 7 Directional Arrows + Clean Right-Lane Return Loop (x=942, never crossing ④ 权限锁!) */}
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
            {/* ② Timers -> ① Inbox & ① Inbox -> ⚡ Run */}
            {wakePairAt >= 0 && (
              <>
                <line x1={454} y1={502} x2={504} y2={502} stroke={P.white} strokeWidth={7} strokeLinecap="round" />
                <path d="M 494 490 L 510 502 L 494 514" fill="none" stroke={P.white} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
                <line x1={650} y1={576} x2={570} y2={638} stroke={P.yellow} strokeWidth={8} strokeLinecap="round" />
                <path d="M 568 620 L 566 642 L 588 638" fill="none" stroke={P.yellow} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
              </>
            )}

            {/* ③ Memory <-> ⚡ Run & ⚡ Run -> ④ Permissions */}
            {workPairAt >= 0 && (
              <>
                <line x1={314} y1={728} x2={346} y2={728} stroke={P.white} strokeWidth={7} strokeLinecap="round" />
                <line x1={674} y1={728} x2={702} y2={728} stroke={P.coral} strokeWidth={7} strokeLinecap="round" />
                <path d="M 692 716 L 706 728 L 692 740" fill="none" stroke={P.coral} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
              </>
            )}

            {/* ⚡ Run -> ⑤ Outbox */}
            {outAt >= 0 && (
              <>
                <line x1={510} y1={816} x2={510} y2={858} stroke={P.sky} strokeWidth={8} strokeLinecap="round" />
                <path d="M 496 846 L 510 862 L 524 846" fill="none" stroke={P.sky} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
              </>
            )}

            {/* User Reply Return Path along x=942 (cleanly outside ④ 权限锁 right edge x=896, inside SAFE <=960!) */}
            {loopBackAt >= 0 && (
              <>
                <path
                  d="M 852 936 L 942 936 L 942 502 L 876 502"
                  fill="none"
                  stroke={P.yellow}
                  strokeWidth={9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - prog(loopBackAt, 24)}
                />
                {prog(loopBackAt, 24) > 0.9 && (
                  <path d="M 892 488 L 874 502 L 892 516" fill="none" stroke={P.yellow} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
                )}
              </>
            )}
          </svg>

          {/* Center Core Run Node (x=350..670, y=642..814) */}
          <div style={{position: 'absolute', left: 350, top: 642, ...pop(b[0], 0, 0.5)}}>
            <Card
              x={0}
              y={0}
              w={320}
              h={172}
              bg={P.navy}
              r={86}
              pad="22px 18px"
              style={{textAlign: 'center', border: `6px solid ${P.yellow}`}}
            >
              <T size={38} color={P.yellow} style={{display: 'block'}}>
                ⚡ 跑一轮 run
              </T>
              <T size={26} w={700} color={P.white} style={{display: 'block', marginTop: 8}}>
                干完秒睡 · 0 消耗
              </T>
            </Card>
          </div>

          {/* Top Row: ② Timers (x=100..450) -> ① Event inbox (x=514..868) */}
          {wakePairAt >= 0 && (
            <>
              <div style={{position: 'absolute', left: 100, top: 430, ...pop(wakePairAt, 0, 0.6)}}>
                <Card x={0} y={0} w={350} h={144} bg={P.mint} r={24} pad="18px 22px">
                  <T size={34} color="#0D2B1F" style={{display: 'block'}}>
                    ② 定时器闹钟
                  </T>
                  <T size={26} w={800} color="#0D2B1F" style={{display: 'block', marginTop: 8}}>
                    到点往收件箱塞信 →
                  </T>
                </Card>
              </div>
              <div style={{position: 'absolute', left: 514, top: 430, ...pop(wakePairAt, 8, 0.6)}}>
                <Card x={0} y={0} w={354} h={144} bg={P.yellow} r={24} pad="18px 22px">
                  <T size={34} color={P.ink} style={{display: 'block'}}>
                    ① 事件收件箱
                  </T>
                  <T size={26} w={800} color={P.ink} style={{display: 'block', marginTop: 8}}>
                    去重排队 · 叫醒管家
                  </T>
                </Card>
              </div>
            </>
          )}

          {/* Middle Sides: ③ Memory (x=100..310) & ④ Permissions (x=708..896, leaving x=900..956 open for return loop!) */}
          {workPairAt >= 0 && (
            <>
              <div style={{position: 'absolute', left: 100, top: 652, ...pop(workPairAt, 0, 0.6)}}>
                <Card x={0} y={0} w={210} h={152} bg={P.white} r={24} pad="18px 16px" style={{textAlign: 'center'}}>
                  <T size={32} color={P.ink} style={{display: 'block'}}>
                    ③ 记忆本
                  </T>
                  <T size={26} w={800} color="#5C6299" style={{display: 'block', marginTop: 8}}>
                    读写进度
                  </T>
                </Card>
              </div>
              <div style={{position: 'absolute', left: 708, top: 652, ...pop(workPairAt, 8, 0.6)}}>
                <Card x={0} y={0} w={188} h={152} bg={P.coral} r={24} pad="18px 14px" style={{textAlign: 'center'}}>
                  <T size={32} color={P.white} style={{display: 'block'}}>
                    ④ 权限锁
                  </T>
                  <T size={26} w={800} color={P.yellow} style={{display: 'block', marginTop: 8}}>
                    三道把关
                  </T>
                </Card>
              </div>
            </>
          )}

          {/* Bottom Node: ⑤ Outbox -> User (x=168..852, y=864..1010) */}
          {outAt >= 0 && (
            <div style={{position: 'absolute', left: 168, top: 864, ...pop(outAt, 0, 0.6)}}>
              <Card x={0} y={0} w={684} h={146} bg={P.sky} r={24} pad="18px 26px" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div>
                  <T size={34} color={P.ink} style={{display: 'block'}}>
                    ⑤ 发件箱 → 送到你手上
                  </T>
                  <T size={26} w={800} color="#24306E" style={{display: 'block', marginTop: 8}}>
                    {loopBackAt >= 0 ? '你的回答 → 沿右侧外道流回收件箱 ↻' : '先保持安静 · 少打扰'}
                  </T>
                </div>
                <Pill size={28} bg={P.white} color={P.ink}>
                  闭环
                </Pill>
              </Card>
            </div>
          )}

          {loopBackAt >= 0 && (
            <Packet x1={942} y1={930} x2={942} y2={510} f={loopBackAt} dur={34} color={P.yellow} loop />
          )}

          {/* Beat 1: Final Takeaway Banner split across sub(1,0) and sub(1,1) */}
          {b[1] >= 0 && (
            <div style={{position: 'absolute', left: 100, top: 1048, ...slam(b[1], 0, 1.7)}}>
              <Card x={0} y={0} w={860} h={178} bg={P.yellow} r={28} pad="22px 28px" style={{textAlign: 'center'}}>
                <T size={34} color={P.coral} style={{display: 'block'}}>
                  一句话带走：常驻 AI 从来不是死撑着不睡
                </T>
                {banner2At >= 0 && (
                  <div style={{marginTop: 14, ...pop(banner2At, 0)}}>
                    <T size={38} color={P.ink} style={{display: 'block', whiteSpace: 'nowrap'}}>
                      而是靠 5 个小零件，转起随叫随醒的循环！
                    </T>
                  </div>
                )}
              </Card>
              <Burst x={530} y={1130} f={banner2At} n={40} spread={440} seed={91} />
            </div>
          )}

          <Illus x={108} y={1242} text="原图7·示意" />
        </div>
      )}

      {/* ==================== PHASE B: b2 (Sign-off: 我是老潘 · 下期再见) ==================== */}
      {signOff >= 0 && (
        <>
          <Ring x={530} y={720} f={signOff - 4} max={620} />
          <Ring x={530} y={720} f={signOff - 9} color={P.yellow} max={440} width={10} />
          <Burst x={530} y={720} f={signOff - 4} n={72} spread={620} seed={51} />
          <Center y={560}>
            <div style={slam(signOff, 4, 2.4)}>
              <T size={150} shadow={P.coral} style={{textShadow: OUTLINE}}>
                我是<span style={{color: P.yellow}}>老潘</span>
              </T>
            </div>
          </Center>
          <Center y={820}>
            <div style={pop(signOff, 16)}>
              <Pill size={64}>下期再见</Pill>
            </div>
          </Center>
          <Sparkles x={530} y={760} f={signOff - 18} n={10} r={380} />
        </>
      )}
    </Stage>
  );
};
