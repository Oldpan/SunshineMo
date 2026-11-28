// Covers for always-on-primitives-shorts: 9:16 (抖音 1080×1920), 3:4 (小红书 1080×1440), 6:7 (视频号 1080×1260).
// All text and cards sit strictly inside SAFE (x 100–960) and the 1260px 6:7 common vertical band.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Clawd} from '@atv/lib/brand/claude';
import {Card, OUTLINE, P, Pill, T} from './common';

const VARIANT: 'A' | 'B' = 'A';

export const poster: React.FC<{w: number; h: number}> = ({w, h}) => {
  const top = (h - 1260) / 2;
  const cy = h / 2;
  const A = VARIANT === 'A';
  return (
    <AbsoluteFill style={{background: P.blue, overflow: 'hidden'}}>
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 20}, (_, i) => {
          const a = (i / 20) * Math.PI * 2 + 0.12;
          const a2 = a + Math.PI / 20;
          return (
            <path
              key={i}
              d={`M${w / 2} ${cy} L${w / 2 + Math.cos(a) * 2400} ${cy + Math.sin(a) * 2400} L${w / 2 + Math.cos(a2) * 2400} ${cy + Math.sin(a2) * 2400}Z`}
              fill={P.ray}
            />
          );
        })}
        <circle cx={w / 2} cy={cy} r={390} fill={P.yellow} opacity={0.13} />
      </svg>

      {/* Confetti accents */}
      {[
        [110, 44, P.yellow, 22],
        [890, 72, P.coral, -28],
        [120, 1150, P.mint, 36],
        [880, 1130, P.pink, -18],
        [104, 620, P.white, 54],
        [910, 580, P.yellow, -46],
      ].map(([x, y, c, r], i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: x as number,
            top: top + (y as number),
            width: 40,
            height: 24,
            borderRadius: 6,
            background: c as string,
            transform: `rotate(${r}deg)`,
            opacity: 0.9,
          }}
        />
      ))}

      {A ? (
        <>
          <div style={{position: 'absolute', left: 100, width: 860, top: top + 64, textAlign: 'center'}}>
            <Pill size={40} bg={P.yellow} color={P.ink}>
              Claude 官方工程指南 · 大白话拆解
            </Pill>
          </div>

          <div style={{position: 'absolute', left: 100, width: 860, top: top + 174, textAlign: 'center'}}>
            <T size={76} style={{textShadow: OUTLINE}}>
              24 小时常驻 AI
            </T>
          </div>

          <div style={{position: 'absolute', left: 100, width: 860, top: top + 286, textAlign: 'center'}}>
            <T size={86} color={P.yellow} shadow={P.coral} style={{whiteSpace: 'nowrap'}}>
              大部分时间在睡觉？
            </T>
          </div>

          {/* Sleeping Clawd hero card + 5 primitives pills strictly inside x 100..960 */}
          <Card
            x={100}
            y={top + 448}
            w={860}
            h={496}
            bg={P.navy}
            r={34}
            pad="32px 36px"
            style={{border: `7px solid ${P.yellow}`}}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
              <div
                style={{
                  width: 132,
                  height: 118,
                  borderRadius: 24,
                  background: '#1B2899',
                  border: `4px solid ${P.sky}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Clawd size={96} pose={{eyes: 'closed'}} blink={false} />
              </div>
              <div>
                <T size={44} color={P.white} style={{display: 'block'}}>
                  休眠 0 消耗 · 来事才醒
                </T>
                <T size={30} w={700} color={P.mint} style={{display: 'block', marginTop: 8}}>
                  官方自报：Opus 5.5 长程题成本省 78%
                </T>
              </div>
            </div>

            <div style={{display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 32}}>
              {[
                ['① 收件箱', P.yellow, P.ink],
                ['② 定时器', P.mint, '#0D2B1F'],
                ['③ 记忆本', P.white, P.ink],
                ['④ 权限锁', P.coral, P.white],
                ['⑤ 发件箱', P.sky, P.ink],
              ].map(([label, bg, fg]) => (
                <Pill key={label} size={36} bg={bg} color={fg}>
                  {label}
                </Pill>
              ))}
            </div>

            <div style={{marginTop: 28}}>
              <T size={34} w={800} color={P.yellow}>
                5 个基础零件，搭出全自动 AI 管家 →
              </T>
            </div>
          </Card>

          <div style={{position: 'absolute', left: 100, width: 860, top: top + 1004, textAlign: 'center'}}>
            <Pill size={54} bg={P.mint} color="#0D2B1F">
              ✓ 零编程基础也能一听就懂
            </Pill>
          </div>
        </>
      ) : (
        <>
          <div style={{position: 'absolute', left: 100, width: 860, top: top + 64, textAlign: 'center'}}>
            <Pill size={40}>Claude 官方《Building always-on agents》</Pill>
          </div>
          <div style={{position: 'absolute', left: 100, width: 860, top: top + 180, textAlign: 'center'}}>
            <T size={96} style={{textShadow: OUTLINE}}>
              全天候 AI 管家
            </T>
          </div>
          <div style={{position: 'absolute', left: 100, width: 860, top: top + 312, textAlign: 'center'}}>
            <T size={112} color={P.yellow} shadow={P.coral}>
              背后 5 个零件
            </T>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

export const Poster = poster;
