// hook · brain · channels — what Muse is, where its brain lives, and the three pipes between cloud and device.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {
  Arr, At, BigNum, CardP, Cross, Eye, FONT_MONO, Hand, Laptop, Lock, MUSE_BLUE, Magnifier, MuseChar, MuseIcon, MuseLogo, NoBox, Num, Packet, Phone, Pill, PillP, Pin, Question,
  Rack, S, Stage, TagP, Title, Tx, VMBox, at, bob, clamp, count, ease, fmt, grow, lerp, peel, slap, span,
} from './kit';

// ------------------------------------------------------------------ hook
const SEG = [
  {k: '存储', v: 44.53, c: S.sky},
  {k: '动作', v: 19.39, c: S.mint},
  {k: '自我改进', v: 18.04, c: S.lilac},
  {k: '其他', v: 17.9, c: S.peach},
];

export const Hook: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const title = span(b, 5) ? '它在忙什么？' : '没人找它的时候';
  // the plush Muse: big in the middle, then steps aside to the lower left
  const mv = ease(at(b, 1), 0, 18);
  const cx = lerp(540, 205, mv);
  const cy = lerp(800, 1150, mv);
  const cw = lerp(470, 270, mv);
  const BX = 120;
  const BW = 840;
  return (
    <Stage>
      <Title y={405} size={78} anim={slap(span(b, 5) ? at(b, 5) : at(b, 0), 0, -1.5)}>
        {title}
      </Title>

      {/* beat 0: Muse herself, logo and a question */}
      {span(b, 0, 1) && (
        <>
          <Pin x={860} y={560} r={36} anim={slap(at(b, 0), 10, 6)}>
            <MuseIcon s={150} />
          </Pin>
          <Pin x={210} y={590} anim={slap(at(b, 0), 22, -8)}>
            <Question s={120} />
          </Pin>
          <TagP x={540} y={1215} bg={S.white} size={40} anim={slap(at(b, 0), 30, -1)}>
            没聊天的时候，它在干什么
          </TagP>
        </>
      )}
      <Pin x={cx} y={cy + bob(f, 6, 50)} anim={grow(at(b, 0), 0, 0.4)}>
        <MuseChar pose="wave" w={cw} />
      </Pin>

      {/* beat 1: three months of run records */}
      {span(b, 1, 2) && (
        <CardP x={620} y={760} w={600} h={420} bg="#2B2140" r={30} anim={at(b, 2) >= 0 ? peel(at(b, 2), 0, 0, -300, -10) : slap(at(b, 1), 6, 2)}>
          <div style={{padding: '18px 24px', height: '100%', boxSizing: 'border-box', overflow: 'hidden'}}>
            <Tx size={30} color="#A99BD8" style={{fontFamily: FONT_MONO, display: 'block', marginBottom: 8}}>
              运行记录 · 09-24 → 12-13
            </Tx>
            {Array.from({length: 9}, (_, i) => {
              const row = Math.floor(at(b, 1) / 4) + i;
              const kinds = ['storage', 'action', 'self_improve', 'storage', 'monitor', 'storage', 'action', 'cron', 'storage', 'recovery'];
              return (
                <div key={i} style={{fontFamily: FONT_MONO, fontWeight: 600, fontSize: 25, lineHeight: 1.45, color: i === 8 ? '#FFD60A' : '#F4F1FF', whiteSpace: 'nowrap', opacity: 0.5 + i * 0.06}}>
                  {`#${fmt(100000 + row * 37)}  ${kinds[row % kinds.length]}`}
                </div>
              );
            })}
          </div>
        </CardP>
      )}
      {span(b, 1, 2) && (
        <TagP x={700} y={1030} bg={S.yellow} size={40} anim={slap(at(b, 1), 18, -2)}>
          用了三个月的一台 Muse
        </TagP>
      )}

      {/* beat 2: the count */}
      {span(b, 2) && (
        <Pin x={540} y={span(b, 3) ? 600 : 700} r={36} anim={slap(at(b, 2), 6, -1)}>
          <BigNum n={fmt(count(at(b, 2), 6, 40, 274434))} unit="次内部请求" size={span(b, 3) ? 84 : 110} />
        </Pin>
      )}

      {/* beat 3–4: one long bar; chat is a sliver you cannot see */}
      {span(b, 3) && (
        <>
          <div style={{position: 'absolute', left: BX, top: 760, width: BW, height: 96, borderRadius: 22, background: '#fff', border: `6px solid ${S.ink}`, boxSizing: 'border-box', overflow: 'hidden', boxShadow: '0 0 0 5px #fff, 0 9px 10px rgba(43,33,64,0.25)', opacity: ease(at(b, 3), 0, 8)}}>
            <div style={{display: 'flex', height: '100%'}}>
              {SEG.map((s, i) => (
                <div key={s.k} style={{width: `${s.v * (span(b, 4) ? ease(at(b, 4), i * 8, i * 8 + 14) : 0)}%`, background: s.c, borderRight: `4px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
                  <Tx size={28}>{s.v > 15 ? s.k : ''}</Tx>
                </div>
              ))}
            </div>
            {!span(b, 4) && (
              <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Tx size={34} color={S.greyDk}>
                  274,434
                </Tx>
              </div>
            )}
            <div style={{position: 'absolute', right: 0, top: 0, width: 3, height: '100%', background: S.tomato}} />
          </div>
          <Arr x1={850} y1={1010} x2={952} y2={870} p={ease(at(b, 3), 12, 26)} color={S.tomato} w={7} bend={0.15} />
          <Pin x={700} y={1040} r={40} anim={slap(at(b, 3), 18, -2)}>
            <div style={{background: S.white, border: `6px solid ${S.ink}`, borderRadius: 40, padding: '10px 28px', display: 'flex', alignItems: 'center', gap: 16}}>
              <Magnifier s={70} />
              <div>
                <Tx size={44} style={{display: 'block'}}>
                  聊天 370 次
                </Tx>
                <Tx size={32} color={S.tomato} style={{display: 'block', fontFamily: FONT_MONO}}>
                  0.135%
                </Tx>
              </div>
            </div>
          </Pin>
        </>
      )}
      {span(b, 4, 5) && (
        <TagP x={640} y={1215} bg={S.lemon} size={40} anim={slap(at(b, 4), 30, 2)}>
          剩下的，全是它自己在忙
        </TagP>
      )}

      {/* beat 5: what this video covers */}
      {span(b, 5) &&
        ['云端大脑', '三层记忆', '后台自维护', 'Mac 当手眼'].map((t, i) => (
          <TagP key={t} x={[520, 820, 520, 820][i]} y={[1180, 1180, 1262, 1262][i] - 40} bg={[S.sky, S.lemon, S.lilac, S.mint][i]} size={34} anim={slap(at(b, 5), 8 + i * 8, i % 2 ? 2 : -2)}>
            {t}
          </TagP>
        ))}
    </Stage>
  );
};

// ------------------------------------------------------------------ brain
export const Brain: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const title = span(b, 2) ? '大脑在云端' : 'Meta 的个人 AI 助理';
  return (
    <Stage dark>
      <Title y={405} size={70} color={S.ink} anim={slap(span(b, 2) ? at(b, 2) : at(b, 0), 0, -1.5)}>
        {title}
      </Title>

      {/* beat 0: the product */}
      {span(b, 0, 1) && (
        <>
          <Pin x={540} y={640} r={48} anim={slap(at(b, 0), 0, -3)}>
            <MuseIcon s={220} />
          </Pin>
          <TagP x={540} y={830} bg={S.yellow} size={40} anim={slap(at(b, 0), 12, 2)}>
            Meta · 2026 年 9 月
          </TagP>
          {['网页', '手机', 'Mac'].map((t, i) => (
            <PillP key={t} x={[300, 540, 780][i]} y={980} bg={[S.sky, S.mint, S.peach][i]} size={44} anim={slap(at(b, 0), 30 + i * 10, i - 1)}>
              {t}
            </PillP>
          ))}
          <Pin x={540} y={1170} anim={slap(at(b, 0), 50, 0)}>
            <MuseChar pose="wave" w={260} />
          </Pin>
        </>
      )}

      {/* beat 1+: the laptop */}
      {span(b, 1) && (
        <Pin x={540} y={1090} r={20} anim={slap(at(b, 1), 0, 0)}>
          <Laptop w={380}>
            <MuseLogo s={110} />
          </Laptop>
        </Pin>
      )}
      {/* beat 1: a model does not go in */}
      {span(b, 1, 2) && (
        <>
          <Pin x={540} y={lerp(700, 760, ease(at(b, 1), 6, 20))} r={30} anim={slap(at(b, 1), 6, -3)}>
            <div style={{background: S.lilac, border: `6px solid ${S.ink}`, borderRadius: 30, padding: '10px 30px'}}>
              <Tx size={50}>大模型</Tx>
            </div>
          </Pin>
          {at(b, 1) >= 22 && (
            <Pin x={540} y={760} anim={slap(at(b, 1), 22, 0)}>
              <Cross s={150} />
            </Pin>
          )}
        </>
      )}

      {/* beat 2+: one cloud VM per user */}
      {span(b, 2) && (
        <>
          <At x={540} y={640} anim={grow(at(b, 2), 0, 0.3)}>
            <VMBox w={560} label="云端 Linux VM" sub="每人一台 · 一直开着" glow={0.5 + 0.5 * Math.sin(f / 12)}>
              <Rack s={80} f={f} />
            </VMBox>
          </At>
          <TagP x={860} y={520} bg={S.yellow} size={44} anim={slap(at(b, 2), 16, 8)}>
            大脑
          </TagP>
        </>
      )}

      {/* beat 3: no model weights in the client */}
      {span(b, 3, 5) && (
        <Pin x={540} y={880} r={28} anim={slap(at(b, 3), 4, -2)}>
          <NoBox p={ease(at(b, 3), 18, 32)} size={40}>
            Mac 端的大模型权重
          </NoBox>
        </Pin>
      )}

      {/* beat 4: the on-device AI only does chores */}
      {span(b, 4, 5) && (
        <>
          <PillP x={300} y={1262} bg={S.sky} size={28} anim={slap(at(b, 4), 4, -2)}>
            屏幕识字 · 系统自带
          </PillP>
          <PillP x={780} y={1262} bg={S.mint} size={28} anim={slap(at(b, 4), 16, 2)}>
            通话降噪 · 小模型
          </PillP>
          <TagP x={540} y={975} bg={S.white} size={30} anim={slap(at(b, 4), 30, 0)}>
            都和对话无关
          </TagP>
        </>
      )}

      {/* beat 5: hands and eyes */}
      {span(b, 5) && (
        <>
          <Arr x1={430} y1={800} x2={420} y2={950} p={ease(at(b, 5), 4, 20)} color={S.yellow} w={9} under={'#1E1736'} />
          <Arr x1={650} y1={800} x2={660} y2={950} p={ease(at(b, 5), 8, 24)} color={S.yellow} w={9} under={'#1E1736'} />
          <Pin x={190} y={1000} anim={slap(at(b, 5), 16, -6)}>
            <Eye s={130} />
          </Pin>
          <Pin x={890} y={960} anim={slap(at(b, 5), 26, 8)}>
            <Hand s={110} />
          </Pin>
          <PillP x={190} y={1100} bg={S.white} size={34} anim={slap(at(b, 5), 30, -2)}>
            眼睛
          </PillP>
          <Pin x={890} y={1170} r={20} anim={slap(at(b, 5), 36, 4)}>
            <Phone w={100}>
              <MuseLogo s={60} />
            </Phone>
          </Pin>
          <PillP x={890} y={1070} bg={S.white} size={34} anim={slap(at(b, 5), 40, 2)}>
            手
          </PillP>
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ channels
const LANES = [
  {x: 330, c: S.lemon, n: '控制面'},
  {x: 540, c: S.mint, n: '加密隧道'},
  {x: 750, c: S.peach, n: '媒体通道'},
];
const LY0 = 735;
const LY1 = 1065;

export const Channels: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const focus = span(b, 5) ? 2 : span(b, 2) ? 1 : span(b, 1) ? 0 : -1;
  const card = span(b, 3, 5) || span(b, 6);
  return (
    <Stage>
      <Title y={400} size={76} anim={slap(at(b, 0), 0, -1.5)}>
        三条通道
      </Title>
      <At x={540} y={590} anim={grow(at(b, 0), 0, 0.3)}>
        <VMBox w={420} label="云端 VM">
          <Rack s={56} f={f} />
        </VMBox>
      </At>
      <Pin x={500} y={1170} r={16} anim={grow(at(b, 0), 6, 0.3)}>
        <Laptop w={260}>
          <MuseLogo s={70} />
        </Laptop>
      </Pin>
      <Pin x={760} y={1190} r={14} anim={grow(at(b, 0), 10, 0.3)}>
        <Phone w={70}>
          <MuseLogo s={40} />
        </Phone>
      </Pin>

      {/* the three lanes */}
      {LANES.map((l, i) => {
        const h = (LY1 - LY0) * ease(at(b, 0), 8 + i * 6, 26 + i * 6);
        const op = focus < 0 || focus === i ? 1 : 0.28;
        const open = i < 2 || span(b, 5);
        return (
          <div key={i} style={{position: 'absolute', left: l.x - 34, top: LY0, width: 68, height: h, borderRadius: 34, background: open ? l.c : 'transparent', border: `6px ${open ? 'solid' : 'dashed'} ${S.ink}`, boxSizing: 'border-box', opacity: op, boxShadow: open ? '0 0 0 5px #fff' : undefined}} />
        );
      })}
      {LANES.map((l, i) => (
        <At key={i} x={l.x} y={LY0 + 50} anim={{...grow(at(b, 0), 30 + i * 6, 0.3), opacity: focus < 0 || focus === i ? 1 : 0.35}}>
          <Num n={i + 1} s={58} bg={S.white} color={S.ink} />
        </At>
      ))}

      {/* beat 1: control plane */}
      {span(b, 1, 2) &&
        ['登录', '唤醒 VM', '发令牌', '远程开关'].map((t, i) => (
          <PillP key={t} x={165} y={800 + i * 78} bg={S.lemon} size={28} anim={slap(at(b, 1), 8 + i * 8, i % 2 ? 2 : -2)}>
            {t}
          </PillP>
        ))}

      {/* beat 2: the encrypted tunnel carries chats and files */}
      {span(b, 2, 3) && (
        <>
          {[0, 1, 2].map((k) => {
            const t = (((at(b, 2) - 6 - k * 22) % 66) + 66) % 66 / 66;
            return (
              <Packet key={k} x1={540} y1={LY1 - 20} x2={540} y2={LY0 + 100} t={at(b, 2) > 6 + k * 22 ? t : 0} color={k === 1 ? S.sky : S.white} s={52}>
                <Tx size={24}>{k === 1 ? '文' : '聊'}</Tx>
              </Packet>
            );
          })}
          <Pin x={640} y={900} anim={slap(at(b, 2), 4, 8)}>
            <Lock s={70} />
          </Pin>
          <PillP x={890} y={830} bg={S.mint} size={28} anim={slap(at(b, 2), 14, 2)}>
            端到端加密
          </PillP>
          <PillP x={890} y={910} bg={S.white} size={28} anim={slap(at(b, 2), 22, -2)}>
            对话
          </PillP>
          <PillP x={890} y={990} bg={S.white} size={28} anim={slap(at(b, 2), 28, 2)}>
            文件
          </PillP>
        </>
      )}

      {/* beat 3–4: 195 of 493 routes are tunnel-only */}
      {card && span(b, 3, 5) && (
        <CardP x={540} y={900} w={780} h={300} bg={S.white} r={34} anim={span(b, 5) ? peel(at(b, 5), 0, 0, -200, -6) : slap(at(b, 3), 0, -1)}>
          <div style={{padding: '18px 28px'}}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}>
              <Tx size={60} style={{fontFamily: FONT_MONO}}>
                {count(at(b, 3), 4, 30, 493)}
              </Tx>
              <Tx size={34}>条路由</Tx>
            </div>
            <div style={{display: 'flex', height: 56, borderRadius: 14, border: `5px solid ${S.ink}`, overflow: 'hidden', marginTop: 10}}>
              <div style={{width: `${39.55 * ease(at(b, 3), 22, 40)}%`, background: S.mint, borderRight: `4px solid ${S.ink}`}} />
              <div style={{flex: 1, background: S.grey}} />
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14, opacity: ease(at(b, 3), 34, 44)}}>
              <Lock s={44} />
              <Tx size={36}>195 条只许走隧道</Tx>
              <div style={{position: 'relative', marginLeft: 8}}>
                <Tx size={34} color={S.greyDk}>
                  退回明文
                </Tx>
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: 0}}>
                  <line x1="0" y1="55" x2="100" y2="45" stroke={S.tomato} strokeWidth={5} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(at(b, 3), 46, 58)} />
                </svg>
              </div>
            </div>
          </div>
        </CardP>
      )}
      {span(b, 4, 5) && (
        <>
          <Pin x={250} y={1110} r={28} anim={slap(at(b, 4), 0, -3)}>
            <div style={{background: S.ink, border: `5px solid ${S.ink}`, borderRadius: 28, padding: '8px 20px', display: 'flex', alignItems: 'center', gap: 12}}>
              <Eye s={70} />
              <Tx size={30} color="#fff">
                Meta 控制面
              </Tx>
            </div>
          </Pin>
          <Pin x={790} y={1110} r={20} anim={slap(at(b, 4), 16, 3)}>
            <div style={{background: S.white, border: `5px solid ${S.ink}`, borderRadius: 20, padding: '6px 18px'}}>
              <Tx size={34} style={{fontFamily: FONT_MONO}}>
                {'x9#Qe@7…'}
              </Tx>
            </div>
          </Pin>
          <Arr x1={420} y1={1110} x2={640} y2={1110} p={ease(at(b, 4), 8, 22)} color={S.ink} w={6} dash head={false} />
          <TagP x={790} y={1190} bg={S.lemon} size={30} anim={slap(at(b, 4), 26, -2)}>
            只看得到密文
          </TagP>
        </>
      )}

      {/* beat 5: the media lane opens */}
      {span(b, 5, 6) &&
        ['图片', '语音', '预览'].map((t, i) => (
          <PillP key={t} x={905} y={800 + i * 82} bg={S.peach} size={30} anim={slap(at(b, 5), 10 + i * 8, i % 2 ? 2 : -2)}>
            {t}
          </PillP>
        ))}
      {span(b, 5, 6) && (
        <TagP x={165} y={900} bg={S.white} size={28} anim={slap(at(b, 5), 30, -3)}>
          单独一条
        </TagP>
      )}

      {/* beat 6: 64 MiB → 256 MiB */}
      {span(b, 6) && (
        <CardP x={540} y={900} w={780} h={290} bg={S.white} r={34} anim={slap(at(b, 6), 0, 1)}>
          <div style={{padding: '22px 30px', display: 'flex', flexDirection: 'column', gap: 18}}>
            {[
              ['主连接', 64, S.mint],
              ['媒体通道', 256, S.peach],
            ].map(([n, v, c], i) => (
              <div key={n as string} style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <div style={{width: 150, textAlign: 'right'}}>
                  <Tx size={32}>{n as string}</Tx>
                </div>
                <div style={{width: (v as number) * 1.75 * ease(at(b, 6), 6 + i * 14, 26 + i * 14), height: 52, background: c as string, border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: 'border-box'}} />
                <Tx size={34} style={{fontFamily: FONT_MONO}}>
                  {v as number} MiB
                </Tx>
              </div>
            ))}
            <Tx size={30} color={S.greyDk} style={{textAlign: 'center'}}>
              单次响应上限
            </Tx>
          </div>
        </CardP>
      )}
      {span(b, 6) && (
        <TagP x={790} y={1060} bg={S.lemon} size={34} anim={slap(at(b, 6), 40, 3)}>
          大文件不堵聊天
        </TagP>
      )}
    </Stage>
  );
};
