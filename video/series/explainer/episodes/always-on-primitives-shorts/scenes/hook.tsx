// Scene 1 · hook · popflat master:
// b0: "24小时常驻 AI" flips into sleeping mode (ZZZ · 0 消耗 · 一分钱不花) within the first 4 seconds!
// b1: Claude official guide (2026.11.13 · William Hu).
// b2: Two reasons it's hot + official benchmark explosion: Opus 5.5 vs Opus 5 −78% (long-horizon) & −40% (typical).
// b3: Five plain-language primitives cascade in.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Clawd} from '@atv/lib/brand/claude';
import {useBeats} from '@atv/lib/timing';
import {
  Burst,
  Card,
  Center,
  clamp01,
  Illus,
  Kicker,
  OUTLINE,
  P,
  Pill,
  pop,
  prog,
  Ring,
  rise,
  RollNum,
  SAFE,
  shakeAt,
  slam,
  Sparkles,
  Stage,
  Stamp,
  T,
  useSub,
} from './common';

const PRIMS = [
  ['① 事件收件箱', '防撞车 · 不漏单', P.yellow, P.ink],
  ['② 定时器闹钟', '没人找 · 到点醒', P.mint, '#0D2B1F'],
  ['③ 两层记忆本', '薄目录 · 防失忆', P.white, P.ink],
  ['④ 三道权限锁', '管密码 · 防闯祸', P.coral, P.white],
  ['⑤ 发件箱投递', '控节奏 · 少打扰', P.sky, P.ink],
] as const;

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();

  const sleepAt = sub(0, 1); // @74: 其实大部分时间都在睡觉
  const zeroAt = sub(0, 2); // @134: 一分钱不花
  const boomAt = sub(2, 3); // @451: −78%
  const fortyAt = sub(2, 4); // @594: −40%
  const fiveAt = sub(3, 1); // @686: 五个好懂的基础零件

  const phaseA = b[2] >= 0 ? 1 - prog(b[2], 12) : 1;
  const phaseB = b[2] >= 0 ? (b[3] >= 0 ? 1 - prog(b[3], 12) : 1) : 0;
  const phaseC = b[3] >= 0 ? prog(b[3], 10) : 0;

  const sh = shakeAt(
    frame,
    [frame - sleepAt, frame - zeroAt, frame - boomAt, frame - fortyAt, frame - fiveAt],
    18,
  );

  return (
    <Stage
      shake={sh}
      glow={clamp01(1 - Math.abs(boomAt) / 28) + 0.5 * clamp01(1 - Math.abs(sleepAt) / 24)}
      spin={boomAt >= 0 && b[3] < 0 ? 0.28 : 0.12}
    >
      {/* ==================== PHASE A: b0..b1 (Sleeping AI Hook + Official Guide) ==================== */}
      {phaseA > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: phaseA, transform: `translateY(${(1 - phaseA) * -120}px)`}}>
          <Kicker tag="反常识真相 · 常驻 AI" f={b[0]} />

          <Center y={404}>
            <div style={pop(b[0], 4)}>
              <T size={68} style={{textShadow: OUTLINE}}>
                24 小时待命的 <span style={{color: P.yellow}}>常驻 AI</span>
              </T>
            </div>
          </Center>

          {/* Main hero card: flips from "看似全天睁眼" to Night Sleep Mode at sub(0,1) */}
          <div style={{position: 'absolute', left: 110, top: 510, ...pop(b[0], 8, 0.7)}}>
            <Card
              x={0}
              y={0}
              w={840}
              h={410}
              bg={sleepAt >= 0 ? P.navy : P.white}
              pad="34px 42px"
              style={{
                border: sleepAt >= 0 ? `6px solid ${P.yellow}` : 'none',
                overflow: 'hidden',
              }}
            >
              {sleepAt < 0 ? (
                <div style={{textAlign: 'center', marginTop: 28}}>
                  <Pill size={36} bg={P.coral} color={P.white}>
                    很多人以为
                  </Pill>
                  <div style={{marginTop: 28}}>
                    <T size={72} color={P.ink}>
                      一天 24 小时睁眼干等？
                    </T>
                  </div>
                  <div style={{marginTop: 22}}>
                    <T size={36} w={700} color="#5C6299">
                      错！那样既费算力又烧钱
                    </T>
                  </div>
                </div>
              ) : (
                <div style={slam(sleepAt, 0, 1.5)}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 32}}>
                    {/* Official sleeping Clawd mascot */}
                    <div
                      style={{
                        width: 190,
                        height: 190,
                        borderRadius: 34,
                        background: '#19258C',
                        border: `5px solid ${P.sky}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Clawd size={122} pose={{eyes: 'closed'}} blink={false} />
                      <T size={28} color={P.mint} style={{marginTop: 12}}>
                        休眠中
                      </T>
                    </div>
                    <div>
                      <Pill size={34} bg={P.yellow} color={P.ink}>
                        真实后台状态
                      </Pill>
                      <div style={{marginTop: 18}}>
                        <T size={50} color={P.white} style={{whiteSpace: 'nowrap'}}>
                          大部分时间都在<span style={{color: P.yellow}}>睡觉</span>
                        </T>
                      </div>
                      <div style={{marginTop: 12}}>
                        <T size={34} w={700} color={P.sky}>
                          有事才醒来跑一轮 · 干完秒睡
                        </T>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Floating Zzz bubbles when asleep */}
              {sleepAt >= 0 &&
                [0, 1, 2].map((k) => {
                  const zf = (sleepAt + k * 18) % 54;
                  const zp = zf / 54;
                  return (
                    <div
                      key={k}
                      style={{
                        position: 'absolute',
                        left: 220 + k * 28,
                        top: 90 - zp * 70,
                        opacity: Math.sin(zp * Math.PI),
                      }}
                    >
                      <T size={30 + k * 8} color={P.yellow}>
                        Z
                      </T>
                    </div>
                  );
                })}
            </Card>
          </div>

          <Ring x={530} y={715} f={sleepAt} color={P.yellow} max={480} />

          {/* Stamp at sub(0,2): 一分钱不花 (strictly inside SAFE x <= 960) */}
          <Stamp
            x={365}
            y={855}
            f={zeroAt}
            text="✓ 睡眠 0 消耗 · 一分钱不花"
            color="#0D2B1F"
            bg={P.mint}
            rot={-4}
            size={36}
          />

          {/* Beat 1: Claude official engineering article card */}
          {b[1] >= 0 && (
            <div style={{position: 'absolute', left: 110, top: 980, ...rise(b[1], 0, 50)}}>
              <Card x={0} y={0} w={840} h={240} bg={P.white} pad="28px 36px">
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                  <Pill size={32} bg={P.ink} color={P.white}>
                    Claude 官方工程指南
                  </Pill>
                  <T size={30} w={700} color="#5C6299">
                    2026.11.13 发布
                  </T>
                </div>
                <div style={{marginTop: 18}}>
                  <T size={44} color={P.ink}>
                    《Building always-on agents》
                  </T>
                </div>
                {sub(1, 1) >= 0 && (
                  <div style={{marginTop: 12, ...pop(sub(1, 1), 0)}}>
                    <T size={32} w={800} color={P.coral}>
                      作者：William Hu · 拆解全天候 AI 管家架构
                    </T>
                  </div>
                )}
              </Card>
            </div>
          )}
          <Illus x={116} y={1232} />
        </div>
      )}

      {/* ==================== PHASE B: b2 (Why Now + −78% / −40% Benchmark Explosion) ==================== */}
      {phaseB > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: phaseB}}>
          <Kicker tag="为什么最近突然实用了？" f={b[2]} />

          {/* Two reason pills */}
          <div style={{position: 'absolute', left: 100, top: 416, display: 'flex', gap: 20, width: 860}}>
            <div style={{flex: 1, ...pop(sub(2, 1), 0, 0.6)}}>
              <Card x={0} y={0} w={420} h={150} bg={P.white} pad="20px 26px" style={{position: 'relative'}}>
                <T size={36} color={P.ink} style={{display: 'block'}}>
                  ① 更有分寸
                </T>
                <T size={28} w={700} color="#555B8E" style={{display: 'block', marginTop: 8}}>
                  懂意图 · 知道啥时候问你
                </T>
              </Card>
            </div>
            <div style={{flex: 1, ...pop(sub(2, 2), 0, 0.6)}}>
              <Card x={0} y={0} w={420} h={150} bg={P.yellow} pad="20px 26px" style={{position: 'relative'}}>
                <T size={36} color={P.ink} style={{display: 'block'}}>
                  ② 算力大降价
                </T>
                <T size={28} w={800} color={P.coral} style={{display: 'block', marginTop: 8}}>
                  长任务省钱最多！
                </T>
              </Card>
            </div>
          </div>

          {/* Official self-reported tag */}
          {sub(2, 2) >= 0 && (
            <Center y={592}>
              <div style={pop(sub(2, 2), 8)}>
                <Pill size={30} bg={P.navy} color={P.white}>
                  官方自报 · 长程编程基准 Opus 5.5 对比 Opus 5
                </Pill>
              </div>
            </Center>
          )}

          {/* Giant −78% impact at sub(2,3) */}
          {boomAt >= 0 && (
            <>
              <Ring x={530} y={810} f={boomAt} color={P.white} max={620} />
              <Ring x={530} y={810} f={boomAt - 5} color={P.yellow} max={440} width={10} />
              <Burst x={530} y={810} f={boomAt} n={64} spread={580} seed={17} size={32} />

              <div style={{position: 'absolute', left: 100, top: 668, width: 860, textAlign: 'center', ...slam(boomAt, 0, 2.4)}}>
                <Card x={0} y={0} w={860} h={350} bg={P.navy} pad="26px 32px" style={{position: 'relative', border: `6px solid ${P.yellow}`}}>
                  <T size={36} color={P.sky} style={{display: 'block'}}>
                    每解决一道题的成本直降
                  </T>
                  <div style={{marginTop: 6}}>
                    <RollNum to={78} f={boomAt} dur={22} prefix="−" suffix="%" size={206} color={P.yellow} shadow={P.coral} />
                  </div>
                </Card>
              </div>
            </>
          )}

          {/* 40% typical workload pill at sub(2,4) */}
          {fortyAt >= 0 && (
            <>
              <Center y={1064}>
                <div style={slam(fortyAt, 0, 1.9)}>
                  <Pill size={48} bg={P.mint} color="#0D2B1F">
                    ✓ 日常普通任务成本也省 40%
                  </Pill>
                </div>
              </Center>
              <Sparkles x={530} y={1100} f={fortyAt - 4} n={8} r={340} />
            </>
          )}
        </div>
      )}

      {/* ==================== PHASE C: b3 (5 Primitives Teaser Stack) ==================== */}
      {phaseC > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: phaseC}}>
          <Center y={338}>
            <div style={pop(b[3], 0)}>
              <Pill size={36} bg={P.yellow} color={P.ink}>
                Claude 官方拆解后台骨架
              </Pill>
            </div>
          </Center>
          <Center y={412}>
            <div style={slam(b[3], 6, 1.8)}>
              <T size={68} style={{textShadow: OUTLINE}}>
                <span style={{color: P.yellow}}>5 个</span>人人好懂的基础零件
              </T>
            </div>
          </Center>

          {PRIMS.map(([name, desc, bg, fg], i) => {
            const pf = fiveAt - i * 6;
            return (
              <div
                key={name}
                style={{
                  position: 'absolute',
                  left: 110,
                  top: 520 + i * 142,
                  ...pop(pf, 0, 0.55),
                }}
              >
                <Card
                  x={0}
                  y={0}
                  w={840}
                  h={122}
                  bg={bg}
                  r={24}
                  pad="0 36px"
                  style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <T size={44} color={fg}>
                    {name}
                  </T>
                  <T size={32} w={800} color={fg} style={{opacity: 0.88}}>
                    {desc}
                  </T>
                </Card>
              </div>
            );
          })}
          <Burst x={530} y={840} f={fiveAt - 4} n={45} spread={520} seed={29} />
          <Illus x={SAFE.x0 + 6} y={1240} />
        </div>
      )}
    </Stage>
  );
};
