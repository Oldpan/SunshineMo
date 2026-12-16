// services · memfiles · memindex · memgaps — what runs inside the VM, and the three-layer memory.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {
  Arr, At, BigNum, CardP, Clock, FONT_MONO, FileCard, Layers3, Lock, MuseAvatar, MuseChar, NoBox, Num, Pencil, Pill, PillP, Pin, S, Shield, Stage, TagP, Title, Tx,
  at, bob, clamp, count, ease, fmt, grow, lerp, peel, rng, slap, span,
} from './kit';

// ------------------------------------------------------------------ services
const Block: React.FC<{w: number; h: number; bg: string; name: string; n: number; sub?: string; children?: React.ReactNode}> = ({w, h, bg, name, n, sub, children}) => (
  <div style={{width: w, height: h, background: bg, border: `6px solid ${S.ink}`, borderRadius: 28, boxSizing: 'border-box', padding: '12px 18px', position: 'relative', overflow: 'hidden'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
      <Tx size={36} style={{fontFamily: FONT_MONO}}>
        {name}
      </Tx>
      <div style={{marginLeft: 'auto', background: S.ink, borderRadius: 12, padding: '0 10px'}}>
        <Tx size={24} color="#fff" style={{fontFamily: FONT_MONO}}>
          {n} 条
        </Tx>
      </div>
    </div>
    {sub && (
      <Tx size={28} w={800} style={{display: 'block', marginTop: 2}}>
        {sub}
      </Tx>
    )}
    {children}
  </div>
);

export const Services: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  return (
    <Stage dark>
      <Title y={400} size={70} anim={slap(at(b, 0), 0, -1.5)}>
        VM 里的六个服务
      </Title>
      {/* the VM frame */}
      <div style={{position: 'absolute', left: 110, top: 520, width: 850, height: 770, borderRadius: 44, border: `6px dashed #A99BD8`, boxSizing: 'border-box', opacity: ease(at(b, 0), 0, 12)}} />
      {/* six empty slots until each service lands */}
      {[
        [375, 810, 470, 420, 1],
        [790, 705, 300, 210, 2],
        [790, 915, 300, 190, 3],
        [250, 1150, 260, 150, 4],
        [540, 1150, 260, 150, 4],
        [830, 1150, 260, 150, 4],
      ].map(([x, y, w, h, k], i) =>
        at(b, k) < 0 ? (
          <div key={i} style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: 26, border: `5px dashed #6E648E`, boxSizing: 'border-box', ...grow(at(b, 0), 14 + i * 5, 0.4)}} />
        ) : null,
      )}
      <TagP x={540} y={522} bg={S.sky} size={34} anim={slap(at(b, 0), 6, 0)}>
        {`云端 VM · ${count(at(b, 0), 10, 40, 493)} 条路由`}
      </TagP>

      {span(b, 1) && (
        <Pin x={375} y={810} r={28} anim={slap(at(b, 1), 0, -1)}>
          <Block w={470} h={420} bg={S.lilac} name="daemon" n={447} sub="agent 本体">
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14}}>
              {['聊天', '目标', '定时任务', '记忆', '子 agent', 'Feed', '浏览器任务', '连接器'].map((t, i) => (
                <div key={t} style={{...grow(at(b, 1), 14 + i * 5, 0.3), background: '#fff', border: `4px solid ${S.ink}`, borderRadius: 16, padding: '2px 12px'}}>
                  <Tx size={26}>{t}</Tx>
                </div>
              ))}
            </div>
          </Block>
        </Pin>
      )}
      {span(b, 2) && (
        <>
          <Pin x={790} y={705} r={28} anim={slap(at(b, 2), 0, 2)}>
            <Block w={300} h={210} bg={S.mint} name="sentinel" n={23} sub="出口安检">
              <div style={{position: 'absolute', right: 14, bottom: 8}}>
                <Shield s={64} />
              </div>
            </Block>
          </Pin>
          <Arr x1={905} y1={600} x2={955} y2={545} p={ease(at(b, 2), 12, 26)} color={S.yellow} w={8} under="#1E1736" />
          {span(b, 2, 3) &&
            ['联网', '发消息', '买东西'].map((t, i) => (
              <PillP key={t} x={[300, 470, 640][i]} y={1100} bg={S.mint} size={30} anim={slap(at(b, 2), 18 + i * 8, i - 1)}>
                {t}
              </PillP>
            ))}
          {span(b, 2, 3) && (
            <TagP x={470} y={1190} bg={S.white} size={30} anim={slap(at(b, 2), 44, 1)}>
              都先过它，需要时推审批卡
            </TagP>
          )}
        </>
      )}
      {span(b, 3) && (
        <Pin x={790} y={915} r={28} anim={slap(at(b, 3), 0, -2)}>
          <Block w={300} h={190} bg={S.lemon} name="authd" n={18} sub="凭据保险库">
            <div style={{position: 'absolute', right: 14, bottom: 6}}>
              <Lock s={56} />
            </div>
          </Block>
        </Pin>
      )}
      {span(b, 3, 4) && (
        <>
          <Pin x={300} y={1110} r={24} anim={slap(at(b, 3), 14, -2)}>
            <div style={{background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 24, padding: '6px 20px', display: 'flex', alignItems: 'center', gap: 12}}>
              <Tx size={30}>密码</Tx>
              <Tx size={30} style={{fontFamily: FONT_MONO}}>
                ●●●●●●
              </Tx>
            </div>
          </Pin>
          <Pin x={640} y={1110} r={24} anim={slap(at(b, 3), 26, 2)}>
            <div style={{background: S.lilac, border: `5px solid ${S.ink}`, borderRadius: 24, padding: '6px 20px'}}>
              <Tx size={30}>模型：不知道</Tx>
            </div>
          </Pin>
          <TagP x={470} y={1200} bg={S.lemon} size={30} anim={slap(at(b, 3), 40, -1)}>
            照样替你调用第三方账号
          </TagP>
        </>
      )}
      {span(b, 4) &&
        [
          ['vault', 2, '磁盘加密', S.peach],
          ['yolk', 1, '核心密钥', S.pink],
          ['ssh_access', 2, '调试开关', S.grey],
        ].map(([n, k, d, c], i) => (
          <Pin key={n as string} x={[250, 540, 830][i]} y={1150} r={24} anim={slap(at(b, 4), 4 + i * 10, i - 1)}>
            <div style={{width: 260, height: 150, background: c as string, border: `5px solid ${S.ink}`, borderRadius: 24, boxSizing: 'border-box', padding: '10px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
              <Tx size={30} style={{fontFamily: FONT_MONO}}>
                {n as string}
              </Tx>
              <Tx size={28}>{d as string}</Tx>
              <Tx size={22} color={S.ink} style={{fontFamily: FONT_MONO, opacity: 0.7}}>
                {k as number} 条
              </Tx>
            </div>
          </Pin>
        ))}
      {/* a soft pulse on the daemon to show it is alive */}
      {span(b, 1) && <div style={{position: 'absolute', left: 130, top: 590, width: 12, height: 12, borderRadius: 6, background: S.green, opacity: 0.5 + 0.5 * Math.sin(f / 6)}} />}
    </Stage>
  );
};

// ------------------------------------------------------------------ memfiles
const DAILY = ['09-25', '10-14', '11-02', '11-27', '12-13'];

export const MemFiles: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const mv = ease(at(b, 1), 0, 16);
  return (
    <Stage>
      <Title y={400} size={74} anim={slap(at(b, 0), 0, -1.5)}>
        记忆 ① 文件层
      </Title>
      {/* the three layers: big first, then parked in the corner */}
      <At x={lerp(540, 870, mv)} y={lerp(720, 560, mv)} anim={grow(at(b, 0), 4, 0.3)}>
        <div style={{transform: `scale(${lerp(1, 0.5, mv)})`}}>
          <Pin x={0} y={0} r={20}>
            <Layers3 active={0} w={440} />
          </Pin>
        </div>
      </At>
      {span(b, 0, 1) && (
        <>
          <TagP x={540} y={960} bg={S.lemon} size={44} anim={slap(at(b, 0), 20, -2)}>
            源头都是 Markdown 文件
          </TagP>
          <Pin x={540} y={1170} anim={slap(at(b, 0), 30, 0)}>
            <MuseChar pose="wave" w={230} />
          </Pin>
        </>
      )}

      {/* beat 1–2: MEMORY.md, 51 lines, poured into every turn */}
      {span(b, 1, 3) && (
        <>
          <Pin x={290} y={870} r={24} anim={slap(at(b, 1), 6, -3)}>
            <FileCard name="MEMORY.md" w={320} h={400} lines={8} bg="#FFF8DC" />
          </Pin>
          <TagP x={290} y={1110} bg={S.white} size={34} anim={slap(at(b, 1), 18, 2)}>
            只有 51 行
          </TagP>
          <Pin x={770} y={880} r={30} anim={slap(at(b, 1), 14, 2)}>
            <div style={{width: 300, height: 380, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: 16, display: 'flex', flexDirection: 'column', gap: 10}}>
              <Tx size={32}>本轮上下文</Tx>
              <div style={{height: 70, borderRadius: 12, background: S.lemon, border: `4px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ease(at(b, 1), 30, 40)}}>
                <Tx size={24} style={{fontFamily: FONT_MONO}}>
                  MEMORY.md 全文
                </Tx>
              </div>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{height: 40, borderRadius: 10, background: S.grey, width: `${[90, 70, 82][i]}%`}} />
              ))}
            </div>
          </Pin>
          <Arr x1={460} y1={860} x2={610} y2={860} p={ease(at(b, 1), 22, 34)} w={8} />
          <TagP x={770} y={1110} bg={S.yellow} size={32} anim={slap(at(b, 1), 36, -2)}>
            每轮整份塞进去
          </TagP>
        </>
      )}
      {span(b, 2, 3) && (
        <Pin x={290} y={960} anim={slap(at(b, 2), 4, -12)}>
          <div style={{background: S.tomato, border: `6px solid ${S.ink}`, borderRadius: 18, padding: '6px 22px'}}>
            <Tx size={44} color="#fff">
              故意写短
            </Tx>
          </div>
        </Pin>
      )}

      {/* beat 3: one diary a day, 53 of them */}
      {span(b, 3, 4) && (
        <>
          {DAILY.map((d, i) => (
            <Pin key={d} x={300 + i * 55} y={880 - i * 22} r={20} anim={{...slap(at(b, 3), 4 + i * 6, -8 + i * 4)}}>
              <FileCard name="YYYY-MM-DD.md" w={260} h={330} lines={6} size={22} />
            </Pin>
          ))}
          <Pin x={790} y={1000} r={36} anim={slap(at(b, 3), 30, 3)}>
            <BigNum n={count(at(b, 3), 30, 56, 53)} unit="份日记" size={90} />
          </Pin>
          <TagP x={760} y={1140} bg={S.white} size={30} anim={slap(at(b, 3), 44, -2)}>
            每天一份 · 对话和事件
          </TagP>
        </>
      )}

      {/* beat 4–5: identity and rules are files too */}
      {span(b, 4) &&
        ['USER.md', 'SOUL.md', 'IDENTITY.md', 'AGENTS.md'].map((n, i) => (
          <Pin key={n} x={[300, 720][i % 2] + (span(b, 5) ? 0 : 0)} y={[760, 760, 980, 980][i]} r={20} anim={slap(at(b, 4), 4 + i * 8, [-3, 2, 2, -2][i])}>
            <FileCard name={n} w={330} h={190} lines={2} size={32} bg={[S.white, '#FFE9F3', S.white, '#E9FBF2'][i]} />
          </Pin>
        ))}
      {span(b, 4, 5) && (
        <TagP x={540} y={1180} bg={S.lemon} size={36} anim={slap(at(b, 4), 40, -1)}>
          身份和规则，也是文件
        </TagP>
      )}
      {span(b, 5) && (
        <>
          <Pin x={760} y={720} anim={slap(at(b, 5), 0, 20)}>
            <Pencil s={110} />
          </Pin>
          <Arr x1={540} y1={1090} x2={540} y2={1150} p={ease(at(b, 5), 14, 24)} w={8} />
          <Pin x={330} y={1190 + bob(f, 4, 40)} anim={slap(at(b, 5), 18, -2)}>
            <MuseChar pose="wave" w={200} />
          </Pin>
          <TagP x={700} y={1200} bg={S.yellow} size={38} anim={slap(at(b, 5), 28, 2)}>
            改文件 = 改行为
          </TagP>
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ memindex
const GRID_C = 12;
const GRID_R = 7;
const CLAIMS = ['喜欢早上跑步', '下个月去东京出差', '对花生过敏'];

export const MemIndex: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const claims = span(b, 4);
  const r = rng(11);
  const fall = (i: number) => {
    if (!span(b, 3)) return {};
    const t = at(b, 3);
    if (t < 26) {
      const d = Math.max(0, t - (i % 9));
      return {transform: `translateY(${d * d * 0.9}px) rotate(${(r() - 0.5) * d * 4}deg)`, opacity: 1 - clamp(d / 22)};
    }
    return grow(t, 26 + (i % 17), 0.2);
  };
  return (
    <Stage dark>
      <Title y={400} size={72} anim={slap(claims ? at(b, 4) : at(b, 0), 0, -1.5)}>
        {claims ? '记忆 ③ 断言层' : '记忆 ② 索引层'}
      </Title>
      <At x={830} y={525} anim={grow(at(b, 0), 0, 0.4)}>
        <Layers3 active={claims ? 2 : 1} w={240} />
      </At>

      {!claims && (
        <>
          {/* the sources */}
          <Pin x={200} y={700} r={18} anim={slap(at(b, 0), 0, -4)}>
            <FileCard name="日记 ×53" w={220} h={150} lines={2} size={30} />
          </Pin>
          <Pin x={200} y={890} r={18} anim={slap(at(b, 0), 6, 3)}>
            <FileCard name="MEMORY.md" w={220} h={150} lines={2} size={28} bg="#FFF8DC" />
          </Pin>
          <Arr x1={330} y1={800} x2={420} y2={800} p={ease(at(b, 0), 12, 24)} color={S.yellow} w={8} under="#1E1736" />
          {/* the chunks */}
          <div style={{position: 'absolute', left: 440, top: 640, width: 520, height: 340}}>
            {Array.from({length: GRID_C * GRID_R}, (_, i) => {
              const c = i % GRID_C;
              const rr = Math.floor(i / GRID_C);
              return (
                <div key={i} style={{position: 'absolute', left: c * 42, top: rr * 46, width: 34, height: 38, borderRadius: 8, background: rr === 6 && c > 8 ? S.lemon : S.sky, border: `3px solid ${S.ink}`, boxShadow: '0 0 0 2px #fff', ...grow(at(b, 0), 10 + ((c + rr) % 12) * 2, 0.2), ...fall(i)}} />
              );
            })}
          </div>
          {!span(b, 2) && (
            <TagP x={700} y={1025} bg={S.white} size={36} anim={slap(at(b, 0), 34, -2)}>
              {`${fmt(count(at(b, 0), 34, 60, 1301))} 块`}
            </TagP>
          )}
        </>
      )}

      {/* beat 1: a chunk becomes a 384-d vector, computed inside the VM */}
      {span(b, 1, 2) && (
        <>
          <Pin x={540} y={1120} r={20} anim={slap(at(b, 1), 0, -1)}>
            <div style={{background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 20, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 6}}>
              {Array.from({length: 16}, (_, i) => (
                <div key={i} style={{width: 30, height: 44, borderRadius: 6, background: `hsl(${200 + Math.sin(i * 1.7) * 40}, 80%, ${55 + Math.cos(i * 2.3) * 20}%)`, border: `3px solid ${S.ink}`, ...grow(at(b, 1), 6 + i * 2, 0.2)}} />
              ))}
              <Tx size={30} style={{fontFamily: FONT_MONO, marginLeft: 8}}>
                …384 维
              </Tx>
            </div>
          </Pin>
          <PillP x={300} y={1235} bg={S.mint} size={32} anim={slap(at(b, 1), 30, -2)}>
            VM 本地算
          </PillP>
          <Pin x={720} y={1235} r={24} anim={slap(at(b, 1), 40, 2)}>
            <NoBox p={ease(at(b, 1), 50, 62)} size={30}>
              云端向量接口
            </NoBox>
          </Pin>
        </>
      )}
      {/* beat 2: an English reranker */}
      {span(b, 2, 3) && (
        <CardP x={540} y={1120} w={760} h={250} bg={S.white} r={30} anim={slap(at(b, 2), 0, 1)}>
          <div style={{position: 'absolute', inset: 0, padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 22}}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
              <Tx size={36}>重排</Tx>
              <Pill bg={S.peach} size={28}>
                英文模型
              </Pill>
            </div>
            <Tx size={44}>→</Tx>
            <div style={{display: 'flex', flexDirection: 'column', gap: 10, ...grow(at(b, 2), 12, 0.3)}}>
              <Tx size={30}>中文记忆</Tx>
              {[0, 1].map((i) => (
                <div key={i} style={{width: 200, height: 30, borderRadius: 10, background: '#F1EEF8', border: `4px solid ${S.ink}`}} />
              ))}
            </div>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', ...grow(at(b, 2), 24, 0.3)}}>
              <Tx size={80} color={S.tomato}>
                ?
              </Tx>
              <Tx size={28}>排序可能受影响</Tx>
            </div>
          </div>
        </CardP>
      )}
      {/* beat 3: wipe it, rebuild it */}
      {span(b, 3, 4) && (
        <>
          <TagP x={700} y={1025} bg={S.yellow} size={34} anim={slap(at(b, 3), 30, -2)}>
            删了也能重建
          </TagP>
          <TagP x={540} y={1180} bg={S.white} size={40} anim={slap(at(b, 3), 50, 1)}>
            文件才是源头
          </TagP>
        </>
      )}

      {/* beat 4–5: claims */}
      {claims && (
        <>
          {CLAIMS.map((c, i) => (
            <Pin key={c} x={430 + (i % 2) * 40} y={660 + i * 120} r={24} anim={slap(at(b, 4), 4 + i * 10, i % 2 ? 1.5 : -1.5)}>
              <div style={{width: 520, background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 24, boxSizing: 'border-box', padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 14}}>
                <Tx size={48} color={S.purple}>
                  “
                </Tx>
                <Tx size={34}>{c}</Tx>
                <div style={{marginLeft: 'auto', background: S.lilac, border: `3px solid ${S.ink}`, borderRadius: 12, padding: '0 10px'}}>
                  <Tx size={22}>来自日记</Tx>
                </div>
              </div>
            </Pin>
          ))}
          <PillP x={170} y={590} bg={S.white} size={26} anim={slap(at(b, 4), 30, -6)}>
            示意
          </PillP>
          <Pin x={850} y={790} r={32} anim={slap(at(b, 4), 34, 4)}>
            <div style={{background: S.lemon, border: `6px solid ${S.ink}`, borderRadius: 32, padding: '6px 20px', textAlign: 'center'}}>
              <Tx size={70} style={{fontFamily: FONT_MONO, display: 'block'}}>
                {count(at(b, 4), 34, 60, 229)}
              </Tx>
              <Tx size={28} style={{display: 'block'}}>
                条断言
              </Tx>
            </div>
          </Pin>
        </>
      )}
      {span(b, 5) && (
        <CardP x={540} y={1150} w={840} h={230} bg={S.white} r={30} anim={slap(at(b, 5), 0, -1)}>
          <div style={{padding: '14px 26px', display: 'flex', flexDirection: 'column', gap: 10}}>
            {[
              ['带着原话', 92, S.mint],
              ['来自你说的', 91, S.sky],
              ['它自己说的', 0, S.tomato],
            ].map(([k, v, c], i) => (
              <div key={k as string} style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <div style={{width: 190, textAlign: 'right'}}>
                  <Tx size={30}>{k as string}</Tx>
                </div>
                <div style={{width: 440, height: 38, borderRadius: 10, border: `4px solid ${S.ink}`, background: '#F1EEF8', overflow: 'hidden'}}>
                  <div style={{width: `${(v as number) * ease(at(b, 5), 6 + i * 10, 24 + i * 10)}%`, height: '100%', background: c as string}} />
                </div>
                <Tx size={32} style={{fontFamily: FONT_MONO}}>
                  {v as number}%
                </Tx>
              </div>
            ))}
          </div>
        </CardP>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ memgaps
const CX = [315, 765];
const CY = [700, 1080];
const CW = 390;
const CH = 330;
const GapCard: React.FC<{i: number; on: boolean; f: number; title: string; bg: string; children?: React.ReactNode}> = ({i, on, f, title, bg, children}) => (
  <CardP x={CX[i % 2]} y={CY[Math.floor(i / 2)]} w={CW} h={CH} bg={on ? bg : '#fff'} r={32} anim={on ? slap(f, 0, [-2, 2, 2, -2][i]) : {opacity: 0.6}}>
    <div style={{position: 'absolute', left: 16, top: 14}}>
      <Num n={i + 1} s={56} bg={on ? S.ink : S.grey} />
    </div>
    {on && (
      <div style={{position: 'absolute', left: 84, top: 18, right: 12}}>
        <Tx size={32}>{title}</Tx>
      </div>
    )}
    <div style={{position: 'absolute', left: 18, right: 18, top: 92, bottom: 16}}>{on && children}</div>
  </CardP>
);

export const MemGaps: React.FC = () => {
  const b = useBeats();
  return (
    <Stage>
      <Title y={400} size={70} anim={slap(at(b, 0), 0, -1.5)}>
        和想象不一样的四处
      </Title>
      {/* 1: append-only */}
      <GapCard i={0} on={span(b, 1)} f={at(b, 1)} title="断言几乎只增不改" bg="#EFE8FF">
        {[
          ['被替换', 0],
          ['被强化', 0],
        ].map(([k, v], j) => (
          <div key={k as string} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6}}>
            <Tx size={36}>{k as string}</Tx>
            <Tx size={76} color={S.tomato} style={{fontFamily: FONT_MONO}}>
              {v as number}
            </Tx>
          </div>
        ))}
        <Tx size={24} color={S.greyDk}>
          229 条里
        </Tx>
      </GapCard>
      {/* 2: confidence is just salience */}
      <GapCard i={1} on={span(b, 3)} f={at(b, 3)} title="置信度=重要性" bg="#E6F6FF">
        {[
          ['高', '0.9'],
          ['中', '0.7'],
          ['低', '0.5'],
        ].map(([k, v], j) => (
          <div key={k} style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8, ...grow(at(b, 3), 10 + j * 8, 0.3)}}>
            <div style={{width: 70, textAlign: 'center', background: [S.tomato, S.yellow, S.grey][j], border: `4px solid ${S.ink}`, borderRadius: 14}}>
              <Tx size={32}>{k}</Tx>
            </div>
            <Tx size={34}>→</Tx>
            <Tx size={44} style={{fontFamily: FONT_MONO}}>
              {v}
            </Tx>
          </div>
        ))}
      </GapCard>
      {/* 3: idle chat is captured hours later */}
      <GapCard i={2} on={span(b, 4)} f={at(b, 4)} title="闲聊晚点才记" bg="#FFF6D6">
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <Clock s={140} t={ease(at(b, 4), 6, 50) * 3.38 / 12 + 0.05} />
          <div>
            <Tx size={56} style={{fontFamily: FONT_MONO, display: 'block'}}>
              3.38
            </Tx>
            <Tx size={32} style={{display: 'block'}}>
              小时后
            </Tx>
          </div>
        </div>
        <Tx size={26} color={S.greyDk} style={{display: 'block', marginTop: 8}}>
          才进结构化记忆
        </Tx>
      </GapCard>
      {/* 4: compaction */}
      <GapCard i={3} on={span(b, 5)} f={at(b, 5)} title="长对话常被压缩" bg="#E9FBF2">
        {[
          ['压缩前', 255743, 1],
          ['压缩后', 21594, 21594 / 255743],
        ].map(([k, v, w], j) => (
          <div key={k as string} style={{marginBottom: 10}}>
            <Tx size={24}>{k as string}</Tx>
            <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
              <div style={{width: Math.max(12, 220 * (w as number) * ease(at(b, 5), 8 + j * 18, 24 + j * 18)), height: 36, background: j ? S.green : S.peach, border: `4px solid ${S.ink}`, borderRadius: 8}} />
              <Tx size={26} style={{fontFamily: FONT_MONO}}>
                {fmt(v as number)}
              </Tx>
            </div>
          </div>
        ))}
        <Tx size={22} color={S.greyDk}>
          token · 撞上限的平均
        </Tx>
      </GapCard>

      {/* beat 2: conflicting claims are both recalled */}
      {span(b, 2, 3) && (
        <>
          <Pin x={540} y={1010} r={30} anim={slap(at(b, 2), 0, 1)}>
            <div style={{width: 840, background: S.lemon, border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 18}}>
              <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
                {['爱喝咖啡', '戒咖啡了'].map((t, i) => (
                  <div key={t} style={{background: '#fff', border: `4px solid ${S.ink}`, borderRadius: 16, padding: '2px 16px', ...grow(at(b, 2), 8 + i * 10, 0.3)}}>
                    <Tx size={32}>{t}</Tx>
                  </div>
                ))}
              </div>
              <Tx size={44}>→</Tx>
              <MuseAvatar s={110} />
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <Tx size={34}>一起拿出来</Tx>
                <Tx size={34}>当场判断</Tx>
              </div>
            </div>
          </Pin>
          <PillP x={880} y={935} bg={S.white} size={26} anim={slap(at(b, 2), 20, 6)}>
            示意
          </PillP>
        </>
      )}
    </Stage>
  );
};
