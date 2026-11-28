// Scene 4 · timers · blueprint interlude (shared/vstyles.tsx · Official Fig 3):
// b0: Separate Timers table so the agent wakes on time without staying awake.
// b1: Card 1 — Follow-up set by the agent (Thu 18:00 · Check whether reply came).
// b2: Card 2 — Schedule set by the user (Fri 09:00 · Daily newsletter).
// b3: Scheduler scans due timers -> drops event into Event inbox -> updates recurrence to next occurrence (Sat 09:00)!
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {Packet, VS, useSub} from './common';

const {Abs, BlueprintStage, BpArrow, BpBox, Mono, pop, prog, rise, Sans, slam, Sparkles, V} = VS;

export const Timers: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();

  const ex1At = sub(1, 1); // 周四傍晚六点看对方回信没有
  const ex2At = sub(2, 1); // 周五早上九点发一份每日简报
  const scanAt = b[3]; // 后台调度员定期看表
  const pushAt = sub(3, 1); // 到点往收件箱塞字条叫醒它
  const nextAt = sub(3, 2); // 固定日程翻到下一次

  return (
    <BlueprintStage sheet="">
      {/* Header inside SAFE */}
      <Abs x={100} y={334} style={rise(b[0], 0, 20)}>
        <Mono size={26} color={V.yellow}>
          PRIMITIVE 02 // 定时器 TIMERS
        </Mono>
      </Abs>
      <Abs x={100} y={376} w={860} style={rise(b[0], 5, 24)}>
        <Sans size={60} w={900} color={V.line}>
          没人找，也能<span style={{color: V.yellow}}>到点自己醒</span>
        </Sans>
      </Abs>

      {/* Spinning blueprint clock emblem inside SAFE (x <= 960) */}
      <Abs x={844} y={336} style={pop(b[0], 8)}>
        <svg width={108} height={108} viewBox="0 0 110 110">
          <circle cx={55} cy={55} r={46} fill="rgba(11,46,88,0.8)" stroke={V.yellow} strokeWidth={4} />
          <line
            x1={55}
            y1={55}
            x2={55 + Math.cos(frame / 12) * 30}
            y2={55 + Math.sin(frame / 12) * 30}
            stroke={V.yellow}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <line x1={55} y1={55} x2={55} y2={28} stroke={V.line} strokeWidth={5} strokeLinecap="round" />
          <circle cx={55} cy={55} r={5} fill={V.yellow} />
        </svg>
      </Abs>

      {/* Sub-note at b0 */}
      {b[1] < 0 && (
        <BpBox x={100} y={520} w={860} h={240} p={prog(sub(0, 1), 22)}>
          <Sans size={42} w={900} color={V.yellow}>
            独立闹钟数据库表
          </Sans>
          <div style={{marginTop: 18}}>
            <Sans size={34} w={700} color={V.line}>
              和收件箱分开存 · 不用干瞪眼傻等烧钱
            </Sans>
          </div>
          <div style={{marginTop: 14}}>
            <Mono size={26} color={V.note}>
              到点才触发 → 塞进收件箱唤醒管家
            </Mono>
          </div>
        </BpBox>
      )}

      {/* Card 1: Follow-up (b1+) */}
      <BpBox x={100} y={476} w={860} h={226} p={prog(b[1], 22)}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{whiteSpace: 'nowrap'}}>
            <Sans size={38} w={900} color={V.yellow}>
              ① 跟进闹钟 Follow-up
            </Sans>
            <Sans size={26} w={700} color={V.note} style={{marginLeft: 14}}>
              AI 设死线
            </Sans>
          </div>
          {nextAt >= 0 && (
            <div style={{...slam(nextAt, 0, 2), flexShrink: 0}}>
              <span style={{border: '3px solid #7FFFD0', padding: '4px 14px', color: '#7FFFD0', fontWeight: 900, fontSize: 26, whiteSpace: 'nowrap'}}>
                ✓ 标为完成
              </span>
            </div>
          )}
        </div>
        {ex1At >= 0 && (
          <div
            style={{
              marginTop: 18,
              background: 'rgba(255,224,138,0.14)',
              border: `2px solid ${V.yellow}`,
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              ...pop(ex1At, 0, 0.8),
            }}
          >
            <Mono size={28} color={V.yellow}>
              周四 Thu 18:00
            </Mono>
            <Sans size={30} w={800} color={V.line}>
              醒来看看对方回信没有
            </Sans>
          </div>
        )}
      </BpBox>

      {/* Card 2: Schedule (b2+) */}
      <BpBox x={100} y={728} w={860} h={226} p={prog(b[2], 22)}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{whiteSpace: 'nowrap'}}>
            <Sans size={38} w={900} color={V.yellow}>
              ② 固定日程 Schedule
            </Sans>
            <Sans size={26} w={700} color={V.note} style={{marginLeft: 14}}>
              你定周期
            </Sans>
          </div>
          {nextAt >= 0 && (
            <div style={{...slam(nextAt, 4, 2), flexShrink: 0}}>
              <span style={{border: `3px solid ${V.yellow}`, padding: '4px 14px', color: V.yellow, fontWeight: 900, fontSize: 26, whiteSpace: 'nowrap'}}>
                ↻ 翻到下一次
              </span>
            </div>
          )}
        </div>
        {ex2At >= 0 && (
          <div
            style={{
              marginTop: 18,
              background: 'rgba(159,208,255,0.16)',
              border: `2px solid ${V.note}`,
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              ...pop(ex2At, 0, 0.8),
            }}
          >
            <Mono size={28} color={V.yellow}>
              {nextAt >= 0 ? '次日 Sat 09:00' : '周五 Fri 09:00'}
            </Mono>
            <Sans size={30} w={800} color={V.line}>
              准时发一份每日简报
            </Sans>
          </div>
        )}
      </BpBox>

      {/* Beat 3: Scheduler -> Event inbox */}
      {scanAt >= 0 && (
        <>
          <BpArrow x1={530} y1={956} x2={300} y2={1012} p={prog(scanAt, 14)} />
          <BpBox x={100} y={1014} w={380} h={210} p={prog(scanAt, 18)}>
            <Sans size={36} w={900} color={V.yellow}>
              调度员 scheduler
            </Sans>
            <div style={{marginTop: 14}}>
              <Sans size={28} w={700} color={V.line}>
                定期巡逻看表
              </Sans>
            </div>
            <div style={{marginTop: 8}}>
              <Mono size={24} color={V.note}>
                找出所有到期闹钟
              </Mono>
            </div>
          </BpBox>

          <BpArrow x1={484} y1={1118} x2={566} y2={1118} p={prog(pushAt, 14)} />
          <Packet x1={484} y1={1118} x2={566} y2={1118} f={pushAt} dur={24} color={V.yellow} label="塞字条" />

          <BpBox x={570} y={1014} w={390} h={210} p={prog(pushAt, 18)} color={V.yellow}>
            <Sans size={36} w={900} color={V.yellow}>
              📬 事件收件箱
            </Sans>
            <div style={{marginTop: 14}}>
              <Sans size={28} w={700} color={V.line}>
                塞入新事件 → 叫醒管家！
              </Sans>
            </div>
            <div style={{marginTop: 8}}>
              <Mono size={24} color="#7FFFD0">
                开始下一轮 run
              </Mono>
            </div>
          </BpBox>
          <Sparkles x={526} y={986} f={nextAt} n={4} color={V.yellow} r={24} />
        </>
      )}

      <Abs x={100} y={1246}>
        <Mono size={24} color={V.note}>
          FIG.3 · 原图3还原 · 示意
        </Mono>
      </Abs>
    </BlueprintStage>
  );
};
