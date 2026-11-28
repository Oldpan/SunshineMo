// Scene 8 · outbox · popflat master (Primitive 5: Outbox & Notification Pacing · Official Fig 6):
// b0: Sub-beat progression on sub(0,0), sub(0,1), sub(0,2) — zero premature spoiler of the 3 endings!
// b1: Three ways a run ends: Nothing to say / Send / Ask the user (all text >= 24px).
// b2: Outbox table keeps 14:25 & 15:05 as warm yellow `待发 pending` while Dispatcher reads & delivers!
// b3: Tune volume with evals: too many = noise, too few = missed alerts -> Start quiet & earn attention!
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {
  Burst,
  Card,
  Center,
  Illus,
  Kicker,
  Mono,
  OUTLINE,
  P,
  Packet,
  Pill,
  pop,
  rise,
  shakeAt,
  slam,
  Sparkles,
  Stage,
  T,
  useSub,
} from './common';

const ENDINGS = [
  {icon: '🤫', title: '没事闭嘴', en: 'Nothing to say', bg: P.white, fg: P.ink},
  {icon: '📤', title: '发送结果', en: 'Send', bg: P.mint, fg: '#0D2B1F'},
  {icon: '🙋', title: '向你提问', en: 'Ask the user', bg: P.yellow, fg: P.ink},
];

export const Outbox: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();

  const notifySub = sub(0, 1); // 管后台干完怎么通知你
  const hushSub = sub(0, 2); // 也管啥时候闭嘴

  const end0 = sub(1, 0); // 没事闭嘴
  const end1 = sub(1, 1); // 有结果发送
  const end2 = sub(1, 1) - 34; // 拿不准向你提问
  const endAt = [end0, end1, end2];

  const tableAt = sub(2, 1); // 先存进发件箱表
  const dispAt = sub(2, 2); // 投递员挑好送到你手上
  const balanceAt = b[3]; // 太吵烦人、太少漏事
  const evalAt = sub(3, 1); // 用评测找平衡
  const quietAt = sub(3, 2); // 先保持安静再慢慢赢得注意力

  const sh = shakeAt(
    frame,
    [frame - notifySub, frame - hushSub, frame - end0, frame - end1, frame - end2, frame - dispAt, frame - quietAt],
    14,
  );

  return (
    <Stage shake={sh}>
      <Kicker tag="零件 ⑤ / 5 · 发件箱 Outbox" f={b[0]} />

      <Center y={400}>
        <div style={pop(b[0], 4)}>
          <T size={60} style={{textShadow: OUTLINE}}>
            怎么发汇报，啥时候<span style={{color: P.yellow}}>闭嘴</span>？
          </T>
        </div>
      </Center>

      {/* Beat 0 dedicated sub-beat card (no spoiler of b1's 3 endings!) */}
      {b[1] < 0 && (
        <div style={{position: 'absolute', left: 100, top: 500, ...pop(b[0], 6, 0.8)}}>
          <Card x={0} y={0} w={860} h={340} bg={P.navy} r={28} pad="28px 32px" style={{border: `5px solid ${P.sky}`}}>
            <T size={38} color={P.white} style={{display: 'block'}}>
              📮 后台管家的对外窗口 Outbox
            </T>
            <T size={28} w={700} color={P.sky} style={{display: 'block', marginTop: 8}}>
              不用像普通聊天那样每一步都刷屏直播
            </T>

            <div style={{display: 'flex', gap: 20, marginTop: 28}}>
              {notifySub >= 0 && (
                <div style={{flex: 1, ...slam(notifySub, 0, 1.7)}}>
                  <Card x={0} y={0} w={388} h={142} bg={P.mint} r={20} pad="18px 22px" style={{position: 'relative'}}>
                    <T size={34} color="#0D2B1F" style={{display: 'block'}}>
                      📤 干完怎么通知你
                    </T>
                    <T size={26} w={800} color="#0D2B1F" style={{display: 'block', marginTop: 10}}>
                      只把结果和关键细节送出来
                    </T>
                  </Card>
                </div>
              )}
              {hushSub >= 0 && (
                <div style={{flex: 1, ...slam(hushSub, 0, 1.7)}}>
                  <Card x={0} y={0} w={388} h={142} bg={P.yellow} r={20} pad="18px 22px" style={{position: 'relative'}}>
                    <T size={34} color={P.ink} style={{display: 'block'}}>
                      🤫 啥时候闭嘴别打扰
                    </T>
                    <T size={26} w={800} color={P.ink} style={{display: 'block', marginTop: 10, whiteSpace: 'nowrap'}}>
                      守住注意力 · 不制造噪音
                    </T>
                  </Card>
                </div>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* Three Run Endings Row (only enters at b[1]!) */}
      {b[1] >= 0 && (
        <div style={{position: 'absolute', left: 100, top: 488, width: 860, display: 'flex', gap: 18}}>
          {ENDINGS.map((e, i) => {
            const ef = endAt[i];
            return (
              <div key={e.title} style={{flex: 1}}>
                {ef >= 0 ? (
                  <div style={pop(ef, 0, 0.55)}>
                    <Card x={0} y={0} w={274} h={194} bg={e.bg} r={24} pad="18px 16px" style={{position: 'relative', textAlign: 'center'}}>
                      <T size={46}>{e.icon}</T>
                      <T size={36} color={e.fg} style={{display: 'block', marginTop: 8}}>
                        {e.title}
                      </T>
                      <Mono size={24} color={e.fg} style={{display: 'block', marginTop: 6, opacity: 0.8}}>
                        {e.en}
                      </Mono>
                    </Card>
                  </div>
                ) : (
                  <div
                    style={{
                      width: 274,
                      height: 194,
                      borderRadius: 24,
                      border: '5px dashed rgba(255,255,255,0.5)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <T size={54} color="rgba(255,255,255,0.7)">
                      ?
                    </T>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Outbox Table + Dispatcher (b2+: keeps 14:25 & 15:05 as warm yellow pending per Fig 6!) */}
      {b[2] >= 0 && (
        <div style={{position: 'absolute', left: 100, top: 702, ...rise(b[2], 0, 36)}}>
          <Card x={0} y={0} w={860} h={292} bg={P.white} r={26} pad="18px 26px">
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '3px solid #ECEEF8', paddingBottom: 10}}>
              <T size={32} color={P.ink} style={{whiteSpace: 'nowrap'}}>
                📮 发件箱 Outbox
              </T>
              {dispAt >= 0 ? (
                <div style={pop(dispAt, 0)}>
                  <Pill size={26} bg={P.mint} color="#0D2B1F">
                    🚚 投递员 dispatcher 读取待发 → 你
                  </Pill>
                </div>
              ) : (
                <Mono size={24} color="#5C6299">
                  控节奏 · 防报错恢复
                </Mono>
              )}
            </div>

            {[
              ['09:00', '导出任务失败了 (The export failed)', '已送达 sent', '#E3F9EE', '#0D6838'],
              ['14:25', '这张发票逾期了 (The invoice is late)', '待发送 pending', '#FFF4C2', P.ink],
              ['15:05', '报表已经准备好 (The report is ready)', '待发送 pending', '#FFF4C2', P.ink],
            ].map(([tm, msg, st, sbg, sfg], idx) => (
              <div
                key={tm}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  height: 62,
                  borderBottom: idx < 2 ? '2px solid #F2F4FA' : 'none',
                  opacity: tableAt >= 0 || idx === 0 ? 1 : 0.45,
                }}
              >
                <Mono size={24} color="#5C6299">{tm}</Mono>
                <T size={28} w={800} color={P.ink}>{msg}</T>
                <Pill size={24} bg={sbg} color={sfg}>
                  {st}
                </Pill>
              </div>
            ))}
          </Card>
          <Packet x1={500} y1={736} x2={890} y2={736} f={dispAt} dur={24} color={P.mint} label="送达" />
        </div>
      )}

      {/* Beat 3: Notification Balance + "Start Quiet" Golden Rule */}
      {balanceAt >= 0 && (
        <div style={{position: 'absolute', left: 100, top: 1014, ...rise(balanceAt, 0, 36)}}>
          <Card x={0} y={0} w={860} h={220} bg={P.navy} r={26} pad="20px 24px" style={{border: `5px solid ${P.yellow}`}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10}}>
              <Pill size={25} bg={P.coral} color={P.white}>
                ✕ 太勤 = 噪音烦人
              </Pill>
              {evalAt >= 0 && (
                <div style={pop(evalAt, 0)}>
                  <Pill size={25} bg={P.yellow} color={P.ink}>
                    ⚖️ 用评测 evals 找平衡
                  </Pill>
                </div>
              )}
              <Pill size={25} bg="#46508A" color={P.white}>
                ✕ 太少 = 漏掉大事
              </Pill>
            </div>

            {quietAt >= 0 && (
              <div style={{marginTop: 22, textAlign: 'center', ...slam(quietAt, 0, 1.8)}}>
                <Pill size={38} bg={P.mint} color="#0D2B1F">
                  ✓ 官方建议：先保持安静，慢慢赢得注意力！
                </Pill>
              </div>
            )}
          </Card>
          <Burst x={530} y={1150} f={quietAt} n={34} spread={380} seed={83} />
          <Sparkles x={530} y={1140} f={quietAt} n={7} r={280} />
        </div>
      )}

      <Illus x={742} y={1244} text="原图6·示意" />
    </Stage>
  );
};
