// Scene 3 · inbox · popflat master (Primitive 1: Event inbox · Official Fig 2):
// b0..b1: Multiple wake-up sources rush directly into the agent -> CRASH! Competing runs + lost events on crash.
// b2..b3: Handler -> Event inbox table (deduplicates same ID -> dropped; batches messages -> single worker -> done + retry).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {
  Burst,
  Card,
  Center,
  clamp01,
  IconCheck,
  IconCross,
  Illus,
  Kicker,
  Mono,
  OUTLINE,
  P,
  Packet,
  Pill,
  pop,
  prog,
  Ring,
  rise,
  shakeAt,
  slam,
  Stage,
  Stamp,
  T,
  useSub,
} from './common';

const SOURCES = [
  {t: '你的消息', x0: 100, y0: 500, c: P.yellow},
  {t: '外部通知回调', x0: 590, y0: 500, c: P.sky},
  {t: '定时任务', x0: 100, y0: 936, c: P.mint},
  {t: '后台作业', x0: 630, y0: 936, c: P.pink},
];

export const Inbox: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();

  const rushAt = sub(1, 1); // @167: 直接冲进去叫它
  const crashAt = sub(1, 2); // @248: 撞一起抢着重干
  const loseAt = sub(1, 3); // @296: 崩溃还会丢单

  const tableAt = b[2]; // @330: 门口摆张收件箱表
  const handlerAt = sub(2, 1); // @385: 接待员秒收登记
  const dedupAt = sub(2, 2); // @423: 重复唯一 ID 直接丢掉
  const workerAt = b[3]; // @486: 后台只留一个办事员
  const batchAt = sub(3, 1); // @545: 连发几条合并办
  const retryAt = sub(3, 2); // @593: 挂了换人照表重试

  const part1 = tableAt >= 0 ? 1 - prog(tableAt, 12) : 1;
  const sh = shakeAt(frame, [frame - crashAt, frame - loseAt, frame - dedupAt, frame - batchAt], 16);

  return (
    <Stage shake={sh} glow={clamp01(1 - Math.abs(crashAt) / 24)}>
      <Kicker tag="零件 ① / 5 · 事件收件箱 Event inbox" f={b[0]} />

      {/* ==================== PHASE A: b0..b1 (Direct Calls Collide & Lose Events) ==================== */}
      {part1 > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: part1}}>
          <Center y={406}>
            <div style={pop(b[0], 4)}>
              <T size={64} style={{textShadow: OUTLINE}}>
                怎么稳稳叫醒，<span style={{color: P.yellow}}>不撞车</span>？
              </T>
            </div>
          </Center>

          {/* Center AI Butler target box */}
          <div style={{position: 'absolute', left: 290, top: 676, ...pop(b[0], 10, 0.7)}}>
            <Card
              x={0}
              y={0}
              w={480}
              h={206}
              bg={crashAt >= 0 ? P.coral : P.white}
              pad="28px 28px"
              style={{textAlign: 'center', border: crashAt >= 0 ? `6px solid ${P.yellow}` : 'none'}}
            >
              <T size={40} color={crashAt >= 0 ? P.white : P.ink} style={{display: 'block', whiteSpace: 'nowrap'}}>
                {crashAt >= 0 ? '⚡ 两轮运行当场撞车！' : 'AI 管家'}
              </T>
              <T size={30} w={700} color={crashAt >= 0 ? P.yellow : '#5C6299'} style={{display: 'block', marginTop: 14}}>
                {crashAt >= 0 ? '抢着重干 · 互相覆盖结果' : '如果每路消息直接叫醒…'}
              </T>
            </Card>
          </div>

          {/* 4 event sources rushing inward */}
          {b[1] >= 0 &&
            SOURCES.map((s, i) => {
              const k = rushAt >= 0 ? prog(rushAt, 22, i * 3) : 0;
              const x = s.x0 + (390 - s.x0) * k * 0.24;
              const y = s.y0 + (730 - s.y0) * k * 0.34;
              return (
                <div key={s.t} style={{position: 'absolute', left: x, top: y, ...pop(b[1], i * 5, 0.6)}}>
                  <Pill size={36} bg={s.c} color={P.ink}>
                    {s.t} →
                  </Pill>
                </div>
              );
            })}

          <Ring x={530} y={790} f={crashAt} color={P.coral} max={480} />

          {/* Two failure stamps */}
          <Stamp x={115} y={1045} f={crashAt} text="✕ 抢着重干 · 覆盖" color={P.coral} bg={P.white} rot={-6} size={38} />
          <Stamp x={535} y={1045} f={loseAt} text="✕ 崩溃直接丢单" color={P.white} bg={P.coral} rot={5} size={38} />
          <Illus x={110} y={1228} />
        </div>
      )}

      {/* ==================== PHASE B: b2..b3 (Official Fig 2 Inbox Table + Single Worker) ==================== */}
      {tableAt >= 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: prog(tableAt, 10)}}>
          {/* Top Handler bar */}
          <div style={{position: 'absolute', left: 100, top: 412, ...rise(tableAt, 0, 34)}}>
            <Card
              x={0}
              y={0}
              w={860}
              h={112}
              bg={P.navy}
              r={22}
              pad="0 30px"
              style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: `4px solid ${P.sky}`}}
            >
              <div>
                <T size={36} color={P.yellow}>
                  ① 门口接待员 handler
                </T>
              </div>
              {handlerAt >= 0 && (
                <div style={pop(handlerAt, 0)}>
                  <Pill size={30} bg={P.mint} color="#0D2B1F">
                    ✓ 秒收确认 · 写入收件箱
                  </Pill>
                </div>
              )}
            </Card>
          </div>

          <Packet x1={530} y1={526} x2={530} y2={566} f={handlerAt} dur={18} color={P.yellow} />

          {/* Center Event Inbox Database Table (exact Fig 2 rows!) */}
          <div style={{position: 'absolute', left: 100, top: 556, ...pop(tableAt, 6, 0.85)}}>
            <Card x={0} y={0} w={860} h={436} bg={P.white} r={26} pad="22px 28px">
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `4px solid ${P.ink}18`, paddingBottom: 12}}>
                <T size={38} color={P.ink}>
                  📬 事件收件箱表 Event inbox
                </T>
                <Mono size={24} color="#5C6299">
                  唯一事实来源
                </Mono>
              </div>

              {/* Row 1: 09:00 done */}
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 74, borderBottom: '2px solid #ECEEF8'}}>
                <Mono size={26} color="#5C6299">09:00</Mono>
                <T size={30} w={800} color={P.ink}>一条记录变更</T>
                <Pill size={26} bg="#E3F9EE" color="#0D6838">已办完 done</Pill>
              </div>

              {/* Row 2: 09:00 duplicate ID -> dropped! */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  height: 78,
                  borderBottom: '2px solid #ECEEF8',
                  background: dedupAt >= 0 ? '#FFF0ED' : 'transparent',
                  borderRadius: 12,
                  padding: '0 10px',
                }}
              >
                <Mono size={26} color={P.coral}>09:00</Mono>
                <T
                  size={30}
                  w={800}
                  color={dedupAt >= 0 ? '#999' : P.ink}
                  style={{textDecoration: dedupAt >= 0 ? 'line-through' : undefined}}
                >
                  重复送达（相同唯一 ID）
                </T>
                {dedupAt >= 0 ? (
                  <div style={slam(dedupAt, 0, 2.2)}>
                    <Pill size={28} bg={P.coral} color={P.white}>
                      ✕ 丢弃去重
                    </Pill>
                  </div>
                ) : (
                  <Pill size={26} bg="#F2F3F9" color="#666">待核对</Pill>
                )}
              </div>

              {/* Rows 3 & 4: 14:02 + 14:05 grouped in same Chat ID -> batched! */}
              <div
                style={{
                  marginTop: 10,
                  padding: '10px 14px',
                  borderRadius: 16,
                  border: batchAt >= 0 ? `5px solid ${P.mint}` : `4px dashed ${P.yellow}`,
                  background: batchAt >= 0 ? '#ECFFF5' : '#FFFBEB',
                  position: 'relative',
                }}
              >
                {[
                  ['14:02', '后台作业跑完了'],
                  ['14:05', '你在同一聊天追发消息'],
                ].map(([tm, msg]) => (
                  <div key={tm} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 54}}>
                    <Mono size={26} color="#5C6299">{tm}</Mono>
                    <T size={30} w={800} color={P.ink}>{msg}</T>
                    <Pill size={26} bg={batchAt >= 0 ? P.mint : P.yellow} color={P.ink}>
                      {batchAt >= 0 ? '✓ 合并办完' : '排队 pending'}
                    </Pill>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Bottom Single Worker Card */}
          {workerAt >= 0 && (
            <div style={{position: 'absolute', left: 100, top: 1020, ...rise(workerAt, 0, 40)}}>
              <Card
                x={0}
                y={0}
                w={860}
                h={220}
                bg={P.yellow}
                r={26}
                pad="22px 32px"
                style={{position: 'relative'}}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
                  <IconCheck s={80} c={P.ink} p={prog(batchAt >= 0 ? batchAt : workerAt, 16)} />
                  <div>
                    <T size={40} color={P.ink} style={{display: 'block'}}>
                      ② 唯一办事员（单 worker）
                    </T>
                    <T size={30} w={800} color="#3A3510" style={{display: 'block', marginTop: 6}}>
                      {batchAt >= 0 ? '连发消息打包一趟办 · 办完打勾' : '同一时间只跑一个，绝不抢活'}
                    </T>
                    {retryAt >= 0 && (
                      <div style={{marginTop: 10, ...pop(retryAt, 0)}}>
                        <Pill size={28} bg={P.ink} color={P.white}>
                          半路挂了？新办事员照表接着重试！
                        </Pill>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
              <Burst x={530} y={1080} f={batchAt} n={32} spread={360} seed={41} />
            </div>
          )}

          <Illus x={742} y={1244} text="原图2·示意" />
        </div>
      )}
    </Stage>
  );
};
