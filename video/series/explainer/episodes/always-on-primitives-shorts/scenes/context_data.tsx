// Scene 6 · context_data · data narrative interlude (shared/vstyles.tsx · Official Fig 5 Context Window Chart):
// b0: Context window has a hard ceiling — stuffing everything costs more.
// b1: Fixed bottom band on every run (system prompt + tools + core memory, lean + prompt caching); Stored state sits below X-axis!
// b2: Existing session loads whole transcript -> curve climbs toward (but stays cleanly below) Context limit!
// b3: Compaction drops curve into summary, then Asleep gap -> New session loads last few messages cleanly from base!
import React from 'react';
import {useBeats} from '@atv/lib/timing';
import {VS, useSub} from './common';

const {Abs, Burst, clamp01, DataStage, EASE, Mono, pop, prog, rise, Sans, slam, V} = VS;

export const ContextData: React.FC = () => {
  const b = useBeats();
  const sub = useSub();

  const limitAt = sub(0, 1); // 脑容量窗口有上限
  const costAt = sub(0, 2); // 塞越多越贵
  const baseAt = b[1]; // 最底下是固定底座
  const cacheAt = sub(1, 2); // 精简加缓存最省钱
  const climbAt = b[2]; // 顺着老对话接着聊
  const highAt = sub(2, 1); // 把全部聊天记录背上
  const compactAt = b[3]; // 浓缩成摘要水位骤降
  const newSessAt = sub(3, 1); // 开新对话只带最近几条
  const saveAt = sub(3, 2); // 要紧事平时就要写进记忆本

  const baseP = prog(baseAt, 22);
  const climbP = prog(climbAt, 60);
  const compactP = prog(compactAt, 18);
  const newP = prog(newSessAt, 24);

  return (
    <DataStage>
      {/* Header inside SAFE */}
      <Abs x={100} y={334} style={rise(b[0], 0, 18)}>
        <Mono size={26} color={V.purple} w={700}>
          FIG.5 // 脑容量水位图 CONTEXT WINDOW
        </Mono>
      </Abs>
      <Abs x={100} y={376} w={860} style={rise(b[0], 5, 22)}>
        <Sans size={56} w={900} color={V.slate}>
          为什么不塞进<span style={{color: V.purple}}>全部聊天记录</span>？
        </Sans>
      </Abs>

      {/* Main Chart Frame (x=100, y=462, w=860, h=546) */}
      <Abs
        x={100}
        y={462}
        w={860}
        h={546}
        style={{
          background: '#FAF8FF',
          border: `4px solid ${V.purple}`,
          borderRadius: 24,
          boxShadow: '0 14px 34px rgba(109,63,224,0.12)',
          overflow: 'hidden',
        }}
      >
        {/* Top Context Limit Red Dashed Line at y=68 (curves stay >=108, never piercing!) */}
        {limitAt >= 0 && (
          <div style={{position: 'absolute', left: 32, right: 32, top: 18, ...pop(limitAt, 0, 0.9)}}>
            <div style={{borderBottom: '5px dashed #E53935', paddingBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <Sans size={28} w={900} color="#E53935">
                ⚠️ 脑容量上限 Context limit
              </Sans>
              {costAt >= 0 && (
                <span style={{background: '#E53935', color: '#fff', borderRadius: 99, padding: '4px 18px', fontWeight: 900, fontSize: 26, ...slam(costAt, 0, 2)}}>
                  塞越多越贵！
                </span>
              )}
            </div>
          </div>
        )}

        {/* SVG Water-Level Area & Curves */}
        <svg width={860} height={546} style={{position: 'absolute', left: 0, top: 0}}>
          {/* Fixed Bottom Overhead Band (y=396..482) */}
          {baseAt >= 0 && (
            <rect
              x={36}
              y={396}
              width={788 * EASE(baseP)}
              height={86}
              rx={10}
              fill={V.purple}
              opacity={0.92}
            />
          )}

          {/* Climbing Whole Transcript Curve (peak at (420,108), cleanly clear of left callout & y=68 limit!) */}
          {climbAt >= 0 && (
            <path
              d="M 56 396 L 190 326 L 318 242 L 420 108"
              fill="none"
              stroke="#E53935"
              strokeWidth={11}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - climbP}
            />
          )}

          {/* Compaction Drop Cliff (x=420 -> 528, cleanly left of green callout) */}
          {compactAt >= 0 && (
            <path
              d="M 420 108 L 482 308 L 528 286"
              fill="none"
              stroke="#FF8F00"
              strokeWidth={11}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - compactP}
            />
          )}

          {/* Asleep divider before New session */}
          {newSessAt >= 0 && (
            <line x1={586} y1={280} x2={586} y2={394} stroke="#8C8A95" strokeWidth={3} strokeDasharray="8 8" />
          )}

          {/* New Session Low Curve starting visibly from the fixed base (x=622 -> 812, y=396 -> 334) */}
          {newSessAt >= 0 && (
            <path
              d="M 622 396 L 664 352 L 812 332"
              fill="none"
              stroke="#16A34A"
              strokeWidth={11}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - newP}
            />
          )}

          {/* X-axis */}
          <line x1={36} y1={486} x2={824} y2={486} stroke={V.slate} strokeWidth={4} />
        </svg>

        {/* Fixed bottom band label (On every run overhead ONLY — separate from Stored state below axis) */}
        {baseAt >= 0 && (
          <div style={{position: 'absolute', left: 52, top: 406, right: 52, display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: clamp01(baseP * 2)}}>
            <div>
              <Sans size={28} w={900} color="#FFFFFF">
                固定底座：系统提示词 + 工具 + 必读记忆
              </Sans>
              <div style={{marginTop: 2}}>
                <Mono size={24} color="#E2D9FF">
                  On every run · 每轮固定开销
                </Mono>
              </div>
            </div>
            {cacheAt >= 0 && (
              <div style={pop(cacheAt, 0)}>
                <span style={{background: '#FFE08A', color: '#1A1A1A', borderRadius: 12, padding: '6px 16px', fontWeight: 900, fontSize: 26}}>
                  ✓ 精简+缓存省钱
                </span>
              </div>
            )}
          </div>
        )}

        {/* Stored state bar BELOW X-axis (faithful to Fig 5!) */}
        {baseAt >= 0 && (
          <div style={{position: 'absolute', left: 44, right: 44, top: 496, textAlign: 'center', opacity: clamp01(baseP * 2)}}>
            <Mono size={24} color={V.purple}>
              Stored state · 跨轮持久状态（存在对话窗口之外）
            </Mono>
          </div>
        )}

        {/* Climbing callout placed cleanly above-left of the red curve */}
        {highAt >= 0 && (
          <div style={{position: 'absolute', left: 42, top: 88, ...pop(highAt, 0, 0.7)}}>
            <div style={{background: '#FFEBEE', border: '3px solid #E53935', borderRadius: 14, padding: '6px 16px'}}>
              <Sans size={26} w={900} color="#C62828">
                老对话全背上
              </Sans>
              <div>
                <Mono size={24} color="#C62828">
                  whole transcript ↑
                </Mono>
              </div>
            </div>
          </div>
        )}

        {/* Compaction callout placed cleanly above the orange plateau */}
        {compactAt >= 0 && (
          <div style={{position: 'absolute', left: 452, top: 88, ...slam(compactAt, 0, 2)}}>
            <div style={{background: '#FFF8E1', border: '4px solid #FF8F00', borderRadius: 14, padding: '6px 14px'}}>
              <Sans size={26} w={900} color="#E65100">
                ① 浓缩成摘要 ↓
              </Sans>
              <div>
                <Mono size={24} color="#E65100">
                  compaction
                </Mono>
              </div>
            </div>
          </div>
        )}

        {/* Asleep label with opaque #FAF8FF mask + New Session callout anchored right: 22 inside chart */}
        {newSessAt >= 0 && (
          <>
            <div
              style={{
                position: 'absolute',
                left: 554,
                top: 334,
                background: '#FAF8FF',
                padding: '2px 8px',
                borderRadius: 6,
                opacity: clamp01(newP * 2),
              }}
            >
              <Mono size={24} color={V.mute} style={{letterSpacing: 0}}>
                休眠
              </Mono>
            </div>
            <div style={{position: 'absolute', right: 22, top: 194, ...pop(newSessAt, 0, 0.7)}}>
              <div style={{background: '#E8F5E9', border: '4px solid #16A34A', borderRadius: 14, padding: '6px 16px'}}>
                <Sans size={26} w={900} color="#15803D">
                  ② 新对话只带几条
                </Sans>
                <div>
                  <Mono size={24} color="#15803D" style={{letterSpacing: 0}}>
                    last few messages
                  </Mono>
                </div>
              </div>
            </div>
          </>
        )}
      </Abs>

      <Burst x={560} y={760} f={compactAt} n={26} spread={260} colors={[V.purple, '#FF8F00', '#16A34A']} size={18} />

      {/* Bottom Takeaway Card (y=1028..1228, strictly <=1290 SAFE) */}
      {saveAt >= 0 ? (
        <Abs x={100} y={1028} w={860} style={slam(saveAt, 0, 1.6)}>
          <div style={{background: V.purple, borderRadius: 22, padding: '22px 30px', color: '#fff', boxShadow: '0 12px 28px rgba(109,63,224,0.28)'}}>
            <Sans size={34} w={900} color="#FFE08A">
              ⚡ 核心结论：浓缩和新开对话都会丢细节！
            </Sans>
            <div style={{marginTop: 8}}>
              <Sans size={32} w={800} color="#FFFFFF">
                所以重要信息平时就要随手写进「记忆本」
              </Sans>
            </div>
          </div>
        </Abs>
      ) : (
        <Abs x={100} y={1042} w={860} style={rise(b[0], 14, 24)}>
          <div style={{background: V.lilac, borderRadius: 20, padding: '22px 30px'}}>
            <Sans size={32} w={800} color={V.slate}>
              对照 Claude 官方原图 5：看对话历史怎么吃掉脑容量
            </Sans>
          </div>
        </Abs>
      )}

      <Abs x={100} y={1246}>
        <Sans size={24} w={600} color={V.mute}>
          依据 Claude 官方《Building always-on agents》原图5重绘 · 示意
        </Sans>
      </Abs>
    </DataStage>
  );
};
