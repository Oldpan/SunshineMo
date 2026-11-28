// Scene 2 · loop · pixel game-level interlude (shared/pixelplay.tsx):
// NOTE: All PixelText font sizes are strict multiples of 12 (24, 36, 48, 60, 72) per LESSONS.md!
// b0: Window customer-service AI vs Proactive Always-On Butler.
// b1: Asleep (0 token) -> Awake briefly for a run (4 tiles stay locked as mystery '?' cards — zero spoiler!).
// b2: Headline switches to "醒来固定走四步", and STEP 1..4 flip open one by one on sub(2,0..2)!
// b3: Back to sleep (0 token) -> sub(3,1) highlights Stored state -> sub(3,2) pops infinite loop badge!
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {PixelPanel, PixelText, PixelWindow} from '@atv/lib/styles';
import {useBeats, useScene} from '@atv/lib/timing';
import {PXKit, useSub} from './common';

const {blink, Bot, Headline, PP, PixelStage, PixelWipe, pxPop, snap, Stars, Tag} = PXKit;

const STEPS = [
  {n: '1', t: '收到新事件', en: 'Event arrives'},
  {n: '2', t: '开启会话读档', en: 'Session starts'},
  {n: '3', t: '开动循环干活', en: 'Agent loop'},
  {n: '4', t: '新情况写回存档', en: 'Write back'},
];

export const Loop: React.FC = () => {
  const f = useCurrentFrame();
  const sc = useScene();
  const b = useBeats();
  const sub = useSub();

  const proactiveAt = sub(0, 1); // 常驻 AI 不用人盯
  const wakeAt = sub(1, 1); // 来事才醒来跑一轮
  const runWordAt = sub(1, 2); // 官方叫一次运行 run
  const stepF = [
    sub(2, 0), // 收到事件
    sub(2, 1), // 读出之前的存档
    sub(2, 1) - 38, // 开动循环干活
    sub(2, 2), // 再写回存档
  ];
  const sleepBackAt = b[3]; // 干完立刻睡回去
  const keepStateAt = sub(3, 1); // 只留存档跨轮活着
  const infLoopAt = sub(3, 2); // 靠一睡一醒无限循环

  const isAwake = wakeAt >= 0 && sleepBackAt < 0;

  return (
    <PixelStage floorY={1220} seed={9}>
      {/* ==================== PHASE A: b0 (Passive AI vs Proactive AI) ==================== */}
      {b[1] < 0 && (
        <>
          <div style={{position: 'absolute', left: 0, width: 1080, top: 336, textAlign: 'center', transform: `scale(${pxPop(f, 2)})`}}>
            <Tag bg="#F6C445" size={24}>
              LEVEL 0 · 底层运行秘密
            </Tag>
            <div style={{marginTop: 12}}>
              <Headline size={72}>普通 AI vs 常驻管家</Headline>
            </div>
          </div>

          <div style={{position: 'absolute', left: 110, top: 492, transform: `scale(${pxPop(f, 8)})`}}>
            <PixelWindow w={840} h={310} title="普通聊天 AI · 窗口客服">
              <div style={{display: 'flex', alignItems: 'center', gap: 36, marginTop: 12}}>
                <div style={{width: 160, height: 150, position: 'relative'}}>
                  <Bot mood="sad" px={7} x={80} y={145} bob={false} />
                </div>
                <div>
                  <PixelText size={36} color={PP.ink}>
                    你问一句，才动一下
                  </PixelText>
                  <div style={{marginTop: 18}}>
                    <Tag bg="#D8D2F0" fg={PP.ink} size={24}>
                      关掉窗口 = 当场失忆
                    </Tag>
                  </div>
                </div>
              </div>
            </PixelWindow>
          </div>

          {proactiveAt >= 0 && (
            <div style={{position: 'absolute', left: 110, top: 840, transform: `scale(${pxPop(proactiveAt, 0)})`}}>
              <PixelWindow w={840} h={340} title="常驻 AI · 全职管家">
                <div style={{display: 'flex', alignItems: 'center', gap: 36, marginTop: 12}}>
                  <div style={{width: 160, height: 160, position: 'relative'}}>
                    <Bot mood="happy" px={8} x={80} y={154} bob />
                  </div>
                  <div>
                    <PixelText size={36} color={PP.ink}>
                      不用人盯 · 主动干活
                    </PixelText>
                    <div style={{marginTop: 14}}>
                      <Stars n={Math.min(5, Math.max(1, Math.floor(sub(0, 2) / 6) + 2))} px={4} />
                    </div>
                    <div style={{marginTop: 16}}>
                      <Tag bg="#3CC47C" fg="#fff" size={24}>
                        跨好几次对话接着办
                      </Tag>
                    </div>
                  </div>
                </div>
              </PixelWindow>
            </div>
          )}
        </>
      )}

      {/* ==================== PHASE B: b1..b3 (Fig 1 Sleep-Wake + 4-Step Loop) ==================== */}
      {b[1] >= 0 && (
        <>
          {/* Headline only reveals "醒来固定走四步" when b[2] starts! */}
          <div style={{position: 'absolute', left: 0, width: 1080, top: 334, textAlign: 'center', transform: `scale(${pxPop(b[2] >= 0 ? b[2] : b[1], 0)})`}}>
            <Tag bg={isAwake ? '#3CC47C' : '#F6C445'} fg={isAwake ? '#fff' : PP.ink} size={24}>
              {isAwake ? 'RUN · 短暂醒来干一轮' : 'ASLEEP · 休眠零消耗'}
            </Tag>
            <div style={{marginTop: 10}}>
              <Headline size={60}>
                {b[3] >= 0 ? '平时休眠 · 干完秒睡' : b[2] >= 0 ? '醒来固定走四步' : '平时躺着睡 · 来事跑一轮'}
              </Headline>
            </div>
          </div>

          {/* Fig 1 Discrete Timeline Bar */}
          <div style={{position: 'absolute', left: 110, top: 472, width: 840}}>
            <PixelPanel w={840} h={108} bg={PP.cream} shadow>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 4}}>
                <div
                  style={{
                    flex: 2,
                    height: 52,
                    background: !isAwake && sleepBackAt < 0 ? '#8BE0B0' : '#D8D2F0',
                    boxShadow: `0 0 0 4px ${PP.ink}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <PixelText size={24}>休眠 0 token</PixelText>
                </div>
                <div
                  style={{
                    flex: 2,
                    height: 52,
                    background: isAwake ? '#FFB84D' : '#F2E8CF',
                    boxShadow: `0 0 0 4px ${PP.ink}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: runWordAt >= 0 && b[2] < 0 ? `scale(${pxPop(runWordAt, 0)})` : undefined,
                  }}
                >
                  <PixelText size={24}>唤醒跑一轮 run</PixelText>
                </div>
                <div
                  style={{
                    flex: 2,
                    height: 52,
                    background: sleepBackAt >= 0 ? '#8BE0B0' : '#D8D2F0',
                    boxShadow: `0 0 0 4px ${PP.ink}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <PixelText size={24}>接着睡 0 token</PixelText>
                </div>
              </div>
            </PixelPanel>
          </div>

          {/* 2×2 Four-Step Quest Grid: locked '?' mystery backs until each stepF[i] >= 0! */}
          {STEPS.map((st, i) => {
            const col = i % 2;
            const row = Math.floor(i / 2);
            const x = 110 + col * 432;
            const y = 608 + row * 184;
            const unlocked = stepF[i] >= 0;
            const active = unlocked && (i === 3 ? sleepBackAt < 0 : stepF[i + 1] < 0);
            const scPop = unlocked ? pxPop(stepF[i], 0) : 1;
            return (
              <div
                key={st.n}
                style={{
                  position: 'absolute',
                  left: x,
                  top: y,
                  transform: `scale(${scPop})`,
                  transformOrigin: '50% 50%',
                }}
              >
                {unlocked ? (
                  <PixelPanel w={408} h={158} bg={active ? '#FFF3B0' : '#E4FBF0'} shadow>
                    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                      <Tag bg={PP.pink} fg="#fff" size={24}>
                        STEP {st.n}
                      </Tag>
                      <PixelText size={24} color="#6D6494">
                        {st.en}
                      </PixelText>
                    </div>
                    <div style={{marginTop: 16}}>
                      <PixelText size={36} color={PP.ink}>
                        {st.t}
                      </PixelText>
                    </div>
                  </PixelPanel>
                ) : (
                  <PixelPanel w={408} h={158} bg="#D8D2F0" shadow>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 22}}>
                      <Tag bg="#6D6494" fg="#fff" size={24}>
                        STEP {st.n}
                      </Tag>
                      <PixelText size={48} color="#6D6494">
                        ?
                      </PixelText>
                    </div>
                  </PixelPanel>
                )}
              </div>
            );
          })}

          {/* Bottom Stored State + Pixel Bot waking/sleeping + sub(3,1) & sub(3,2) sub-beat hits */}
          <div
            style={{
              position: 'absolute',
              left: 110,
              top: 994,
              transform: keepStateAt >= 0 ? `scale(${pxPop(keepStateAt, 0)})` : undefined,
              transformOrigin: '50% 50%',
            }}
          >
            <PixelPanel w={840} h={184} bg={keepStateAt >= 0 ? '#FFF3B0' : isAwake ? '#FFF9DF' : '#D9F5EC'} shadow>
              <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
                <div style={{width: 150, height: 136, position: 'relative'}}>
                  <Bot
                    mood={isAwake ? 'happy' : 'ok'}
                    px={7}
                    x={76}
                    y={132 - (isAwake ? snap(Math.abs(Math.sin(f / 4)) * 12, 6) : 0)}
                    bob={isAwake}
                  />
                </div>
                <div>
                  <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                    <Tag bg="#2A5BC4" fg="#fff" size={24}>
                      跨轮存档 Stored state
                    </Tag>
                    {keepStateAt >= 0 && (
                      <Tag bg="#3CC47C" fg="#fff" size={24}>
                        ✓ 跨轮存活
                      </Tag>
                    )}
                    {infLoopAt >= 0 && (
                      <div style={{transform: `scale(${pxPop(infLoopAt, 0)})`}}>
                        <Tag bg={PP.pink} fg="#fff" size={24}>
                          ↻ 无限循环
                        </Tag>
                      </div>
                    )}
                  </div>
                  <div style={{marginTop: 16}}>
                    <PixelText size={36} color={PP.ink}>
                      {infLoopAt >= 0
                        ? '一睡一醒 · 无限循环下去'
                        : keepStateAt >= 0
                        ? '干完秒睡 · 只留存档活着'
                        : sleepBackAt >= 0
                        ? '干完立刻躺回去睡觉！'
                        : isAwake
                        ? '叮咚！来事件醒来跑一轮 run'
                        : '平时躺着休眠 · 0 token'}
                    </PixelText>
                  </div>
                </div>
              </div>
            </PixelPanel>
          </div>

          {!isAwake && blink(f, 18) && (
            <div style={{position: 'absolute', left: 245, top: 966}}>
              <Tag bg="#F6C445" size={24}>
                Z z z
              </Tag>
            </div>
          )}

          {/* 示意 corner tag strictly inside SAFE (x <= 960, y <= 1290) */}
          <div style={{position: 'absolute', left: 740, top: 1232}}>
            <PixelText size={24} color="#B7AEDB">
              原图1 · 示意
            </PixelText>
          </div>
        </>
      )}

      <PixelWipe f={f} mode="in" />
      <PixelWipe f={f - (sc.duration - 12)} mode="out" />
    </PixelStage>
  );
};
