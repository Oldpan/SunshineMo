// Scene 7 · permissions · popflat master (Primitive 4: Three Safety Locks for Unattended Runs):
// b0: Operating unattended at 3 AM -> 3 hard locks check every tool call.
// b1: Lock 1 (External credential proxy) + Lock 2 (Auto mode classifier blocks risky calls).
// b2: Lock 3 (Deferred tool calls: pause & save session mid-call -> "Approve a refund?" card).
// b3: User's answer returns to Event inbox to resume; worker handles other events meanwhile!
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {
  Burst,
  Card,
  Center,
  IconCheck,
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
  Sparkles,
  Stage,
  T,
  useSub,
} from './common';

export const Permissions: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();

  const lock1At = sub(1, 0); // @158: 第一道屋外密码代理
  const injectAt = sub(1, 2); // @248: 出门才由外面的代理填上
  const lock2At = sub(1, 3); // @308: 第二道自动模式安检
  const blockAt = sub(1, 4); // @357: 拦下危险动作换安全招
  const lock3At = b[2]; // @413: 第三道延迟调用暂停键
  const cardAt = sub(2, 2); // @525: 当场存好会话弹卡问你
  const replyAt = b[3]; // @580: 答复变新事件流回收件箱
  const freeAt = sub(3, 1); // @663: 等待期间照样处理别的事

  const sh = shakeAt(frame, [frame - sub(0, 2), frame - injectAt, frame - blockAt, frame - cardAt, frame - replyAt], 15);

  return (
    <Stage shake={sh}>
      <Kicker tag="零件 ④ / 5 · 权限闸门 Permissions" f={b[0]} />

      <Center y={400}>
        <div style={pop(b[0], 4)}>
          <T size={60} style={{textShadow: OUTLINE}}>
            半夜自己干活，<span style={{color: P.yellow}}>三道硬锁</span>防闯祸
          </T>
        </div>
      </Center>

      {/* Placeholder slots during b0 */}
      {lock1At < 0 &&
        [0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 100,
              top: 496 + i * 244,
              width: 860,
              height: 216,
              borderRadius: 26,
              border: '5px dashed rgba(255,255,255,0.55)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              ...pop(sub(0, 2), i * 5, 0.85),
            }}
          >
            <T size={52} color="rgba(255,255,255,0.8)">
              🔒 第 {'一二三'[i]} 道安全锁
            </T>
          </div>
        ))}

      {/* LOCK 1: External Credential Proxy */}
      {lock1At >= 0 && (
        <div style={{position: 'absolute', left: 100, top: 488, ...pop(lock1At, 0, 0.7)}}>
          <Card x={0} y={0} w={860} h={212} bg={P.white} r={26} pad="20px 28px">
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <T size={38} color={P.ink}>
                🔑 ① 屋外密码代理 proxy
              </T>
              <Pill size={26} bg={P.navy} color={P.white}>
                真密码不进 AI 环境
              </Pill>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 22}}>
              <Pill size={28} bg="#EEF0FA" color={P.ink}>
                AI 请求（无密码）
              </Pill>
              <T size={34} color={P.ink}>→</T>
              <Pill size={28} bg={injectAt >= 0 ? P.mint : P.yellow} color={P.ink}>
                {injectAt >= 0 ? '✓ 屋外代理填上真密码转发' : '屋外代理保险箱'}
              </Pill>
            </div>
          </Card>
        </div>
      )}

      {/* LOCK 2: Auto Mode Classifier */}
      {lock2At >= 0 && (
        <div style={{position: 'absolute', left: 100, top: 718, ...pop(lock2At, 0, 0.7)}}>
          <Card x={0} y={0} w={860} h={212} bg={P.yellow} r={26} pad="20px 28px">
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <T size={38} color={P.ink}>
                🛡️ ② 自动模式安检 auto mode
              </T>
              <Mono size={24} color={P.ink}>
                分类器实时审查
              </Mono>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 22}}>
              {blockAt >= 0 ? (
                <>
                  <div style={slam(blockAt, 0, 2)}>
                    <Pill size={30} bg={P.coral} color={P.white}>
                      ✕ 拦下高危动作
                    </Pill>
                  </div>
                  <T size={34} color={P.ink}>→</T>
                  <div style={pop(blockAt, 8)}>
                    <Pill size={30} bg={P.mint} color="#0D2B1F">
                      ✓ 换个更安全的办法
                    </Pill>
                  </div>
                </>
              ) : (
                <T size={32} w={800} color={P.ink}>
                  紧盯每一次高风险工具调用…
                </T>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* LOCK 3: Deferred Tool Calls (Pause + Interactive Approval Card) */}
      {lock3At >= 0 && (
        <div style={{position: 'absolute', left: 100, top: 948, ...pop(lock3At, 0, 0.7)}}>
          <Card
            x={0}
            y={0}
            w={860}
            h={286}
            bg={P.navy}
            r={28}
            pad="22px 28px"
            style={{border: `5px solid ${replyAt >= 0 ? P.mint : P.coral}`, position: 'relative'}}
          >
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <T size={36} color={P.yellow}>
                ⏸️ ③ 延迟调用暂停键 deferred
              </T>
              <Pill size={26} bg={replyAt >= 0 ? P.mint : P.coral} color={replyAt >= 0 ? '#0D2B1F' : P.white}>
                {replyAt >= 0 ? '✓ 已回流收件箱续跑' : '会话半路存档暂停'}
              </Pill>
            </div>

            {/* Approval dialog card */}
            {cardAt >= 0 && (
              <div
                style={{
                  marginTop: 18,
                  background: P.white,
                  borderRadius: 18,
                  padding: '14px 22px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  ...slam(cardAt, 0, 1.7),
                }}
              >
                <div>
                  <T size={32} color={P.ink} style={{display: 'block'}}>
                    🙋 请示卡片：批准这笔退款吗？
                  </T>
                  <Mono size={24} color="#5C6299">
                    Approve a refund? (原图6示例)
                  </Mono>
                </div>
                <Pill size={30} bg={replyAt >= 0 ? P.mint : P.yellow} color={P.ink}>
                  {replyAt >= 0 ? '✓ 你已点批准' : '等你拍板'}
                </Pill>
              </div>
            )}

            {freeAt >= 0 && (
              <div style={{marginTop: 14, ...pop(freeAt, 0)}}>
                <T size={28} w={800} color={P.mint}>
                  ⚡ 等你回复期间不卡死：办事员照样去处理别的事！
                </T>
              </div>
            )}
          </Card>

          <Ring x={530} y={1090} f={replyAt} color={P.mint} max={420} />
          <Burst x={780} y={1080} f={replyAt} n={28} spread={300} seed={71} />
          <Sparkles x={530} y={1090} f={freeAt} n={6} r={260} />
        </div>
      )}

      <Illus x={790} y={1242} />
    </Stage>
  );
};
