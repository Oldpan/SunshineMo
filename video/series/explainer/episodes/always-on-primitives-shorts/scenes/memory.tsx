// Scene 5 · memory · popflat master (Primitive 3 Part A: File Directory Memory + Dreaming · Official Fig 4):
// b0: Cloud durable directory of files so each new run remembers past context.
// b1: Layer 1 (Every run): instructions.md, index.md, reported.md.
// b2: Layer 2 (When needed): notes/, progress/.
// b3: Rule of thumb (pointers only) + Dreaming curation across runs.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {
  Burst,
  Card,
  Center,
  flyOut,
  Illus,
  Kicker,
  Mono,
  OUTLINE,
  P,
  Pill,
  pop,
  prog,
  rise,
  shakeAt,
  slam,
  Sparkles,
  Stage,
  Stamp,
  T,
  useSub,
} from './common';

const THIN_FILES = [
  {name: 'instructions.md', desc: '记你立下的规矩', bg: P.white},
  {name: 'index.md', desc: '笔记和进度的总目录', bg: '#FFF7D6'},
  {name: 'reported.md', desc: '记已汇报的事 · 防唠叨两遍', bg: '#E7FFF4'},
];

export const Memory: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();

  const f1 = sub(1, 1); // @228: instructions.md
  const f2 = sub(1, 2); // @298: index.md
  const f3 = sub(1, 3); // @346: reported.md
  const thinAt = [f1, f2, f3];

  const notesAt = sub(2, 1); // @496: notes
  const progAt = sub(2, 2); // @540: progress

  const dreamPhase = b[3]; // @595
  const dreamAt = sub(3, 1); // @643: 做梦机制
  const curateAt = sub(3, 2); // @707: 删过期事、找规律

  const part1 = dreamPhase >= 0 ? 1 - prog(dreamPhase, 12) : 1;
  const sh = shakeAt(frame, [frame - f1, frame - f2, frame - f3, frame - notesAt, frame - progAt, frame - curateAt], 13);

  return (
    <Stage shake={sh} spin={dreamAt >= 0 ? 0.06 : 0.12}>
      <Kicker tag="零件 ③ / 5 · 两层记忆本 Memory" f={b[0]} />

      {/* ==================== PHASE A: b0..b2 (Two-Layer File Directory · Fig 4) ==================== */}
      {part1 > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: part1}}>
          <Center y={402}>
            <div style={pop(b[0], 4)}>
              <T size={62} style={{textShadow: OUTLINE}}>
                持久<span style={{color: P.yellow}}>两层记忆本</span> · 不失忆
              </T>
            </div>
          </Center>

          {/* Layer 1: Thin 3 files loaded on EVERY run */}
          <div style={{position: 'absolute', left: 100, top: 492, ...rise(b[0], 12, 40)}}>
            <Card x={0} y={0} w={860} h={434} bg={P.navy} r={28} pad="22px 28px" style={{border: `5px solid ${P.mint}`}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <T size={36} color={P.white}>
                  第一层：随身三页薄本
                </T>
                <Pill size={28} bg={P.mint} color="#0D2B1F">
                  每轮醒来必读 Every run
                </Pill>
              </div>

              {THIN_FILES.map((item, i) => {
                const tf = thinAt[i];
                return (
                  <div
                    key={item.name}
                    style={{
                      marginTop: 16,
                      height: 96,
                      borderRadius: 18,
                      background: tf >= 0 ? item.bg : 'rgba(255,255,255,0.08)',
                      border: tf >= 0 ? 'none' : '3px dashed rgba(255,255,255,0.3)',
                      padding: '0 24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      ...(tf >= 0 ? pop(tf, 0, 0.75) : {}),
                    }}
                  >
                    {tf >= 0 ? (
                      <>
                        <Mono size={30} color={P.ink}>
                          📄 {item.name}
                        </Mono>
                        <T size={30} w={800} color={P.ink}>
                          {item.desc}
                        </T>
                      </>
                    ) : (
                      <T size={30} color="rgba(255,255,255,0.45)">
                        等待翻开第 {i + 1} 页…
                      </T>
                    )}
                  </div>
                );
              })}
            </Card>
          </div>

          {/* Layer 2: Heavy folders read ONLY WHEN NEEDED */}
          {b[2] >= 0 && (
            <div style={{position: 'absolute', left: 100, top: 954, width: 860, ...rise(b[2], 0, 40)}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12}}>
                <T size={34} style={{textShadow: OUTLINE}}>
                  第二层：厚资料夹
                </T>
                <Pill size={28} bg={P.yellow} color={P.ink}>
                  按需才翻 When needed
                </Pill>
              </div>
              <div style={{display: 'flex', gap: 22}}>
                <div style={{flex: 1, ...(notesAt >= 0 ? pop(notesAt, 0, 0.65) : {opacity: 0.45})}}>
                  <Card x={0} y={0} w={419} h={200} bg={P.yellow} r={24} pad="22px 26px" style={{position: 'relative'}}>
                    <Mono size={32} color={P.ink}>
                      📁 notes/
                    </Mono>
                    <T size={30} w={800} color={P.ink} style={{display: 'block', marginTop: 14}}>
                      你的角色、偏好与纠正
                    </T>
                    <T size={26} w={700} color="#574809" style={{display: 'block', marginTop: 6}}>
                      拆成小文件按需查
                    </T>
                  </Card>
                </div>
                <div style={{flex: 1, ...(progAt >= 0 ? pop(progAt, 0, 0.65) : {opacity: 0.45})}}>
                  <Card x={0} y={0} w={419} h={200} bg={P.sky} r={24} pad="22px 26px" style={{position: 'relative'}}>
                    <Mono size={32} color={P.ink}>
                      📁 progress/
                    </Mono>
                    <T size={30} w={800} color={P.ink} style={{display: 'block', marginTop: 14}}>
                      每个进行中任务的进度
                    </T>
                    <T size={26} w={700} color="#24306E" style={{display: 'block', marginTop: 6}}>
                      干了啥 · 还剩啥
                    </T>
                  </Card>
                </div>
              </div>
            </div>
          )}

          <Illus x={742} y={1236} text="原图4·示意" />
        </div>
      )}

      {/* ==================== PHASE B: b3 (Pointer Rule + Dreaming Memory Curation) ==================== */}
      {dreamPhase >= 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: prog(dreamPhase, 10)}}>
          {/* Rule 1: Save pointers ("门牌号") only */}
          <div style={{position: 'absolute', left: 100, top: 418, ...rise(dreamPhase, 0, 36)}}>
            <Card x={0} y={0} w={860} h={206} bg={P.white} r={26} pad="24px 32px">
              <Pill size={28} bg={P.coral} color={P.white}>
                省空间铁律
              </Pill>
              <div style={{marginTop: 14}}>
                <T size={40} color={P.ink}>
                  别处能查到的，只记个<span style={{color: P.coral}}>门牌号（指针）</span>
                </T>
              </div>
              <T size={28} w={700} color="#5C6299" style={{display: 'block', marginTop: 8}}>
                例如工单系统里已有的记录 → 绝不重复抄一遍
              </T>
            </Card>
          </div>

          {/* Dreaming Night Curation Card */}
          {dreamAt >= 0 && (
            <div style={{position: 'absolute', left: 100, top: 658, ...pop(dreamAt, 0, 0.78)}}>
              <Card
                x={0}
                y={0}
                w={860}
                h={550}
                bg={P.navy}
                r={30}
                pad="30px 36px"
                style={{border: `6px solid ${P.yellow}`, overflow: 'hidden', position: 'relative'}}
              >
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                  <Pill size={34} bg={P.yellow} color={P.ink}>
                    🌙 做梦整理机制 Dreaming
                  </Pill>
                  <Mono size={26} color={P.sky}>
                    回看历史会话
                  </Mono>
                </div>

                <div style={{marginTop: 26}}>
                  <T size={46} color={P.white}>
                    像人做梦一样整理旧记忆
                  </T>
                </div>

                {/* Outdated memory entry replaced by curated entry */}
                <div
                  style={{
                    marginTop: 28,
                    display: 'flex',
                    gap: 20,
                    alignItems: 'center',
                  }}
                >
                  <div style={{opacity: curateAt >= 0 ? 0.62 : 1}}>
                    <Card x={0} y={0} w={350} h={168} bg="#FFE1D8" r={20} pad="20px 22px" style={{position: 'relative'}}>
                      <T size={28} color={P.coral} style={{display: 'block', whiteSpace: 'nowrap'}}>
                        {curateAt >= 0 ? '↺ 过期旧项（待替换）' : '📄 旧会话记录'}
                      </T>
                      <T
                        size={26}
                        w={700}
                        color={P.ink}
                        style={{display: 'block', marginTop: 12, textDecoration: curateAt >= 0 ? 'line-through' : undefined}}
                      >
                        上个月已过时的旧设定
                      </T>
                    </Card>
                  </div>

                  {curateAt >= 0 && (
                    <div style={slam(curateAt, 4, 1.8)}>
                      <Card x={0} y={0} w={418} h={168} bg={P.mint} r={20} pad="20px 24px" style={{position: 'relative'}}>
                        <T size={34} color="#0D2B1F" style={{display: 'block'}}>
                          ✓ 换掉过期条目
                        </T>
                        <T size={28} w={800} color="#0D2B1F" style={{display: 'block', marginTop: 12}}>
                          找出跨好多轮才看出的规律
                        </T>
                      </Card>
                    </div>
                  )}
                </div>

                {/* Sparkles placed in clean empty lower area inside Dreaming card */}
                <Sparkles x={430} y={468} f={dreamAt} n={6} r={55} color={P.yellow} />
              </Card>
              <Burst x={620} y={1020} f={curateAt - 6} n={28} spread={300} seed={63} />
            </div>
          )}

          <Illus x={108} y={1232} />
        </div>
      )}
    </Stage>
  );
};
