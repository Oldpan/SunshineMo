// proactive · hands · security · outro — reaching out, the Mac as hands and eyes, the safety rails, tips and sign-off.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {
  Approval, Arr, At, CardP, Check, Confetti, Cross, Eye, FONT_MONO, Laptop, Lock, MUSE_BLUE, MuseAvatar, MuseChar, MuseIcon, MuseLogo, Num, Packet, Pencil, Phone, Pill, PillP, Pin,
  Rack, S, Shield, Stage, TagP, Title, Tx, VMBox, at, bob, clamp, ease, grow, lerp, peel, slap, span,
} from './kit';

// ------------------------------------------------------------------ proactive
const Vol: React.FC<{n: number; s?: number}> = ({n, s = 70}) => (
  <svg width={s} height={s} viewBox="0 0 100 100" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 38 H32 L54 18 V82 L32 62 H14 Z" fill={S.white} stroke={S.ink} strokeWidth={7} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${64 + i * 10} ${36 - i * 8} Q${74 + i * 14} 50 ${64 + i * 10} ${64 + i * 8}`} fill="none" stroke={i < n ? S.ink : 'rgba(43,33,64,0.18)'} strokeWidth={7} />
    ))}
  </svg>
);

export const Proactive: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const lanes = span(b, 0, 4);
  return (
    <Stage dark>
      <Title y={400} size={72} anim={slap(at(b, 0), 0, -1.5)}>
        它也会主动找你
      </Title>
      {lanes &&
        [
          ['最安静', S.mint],
          ['先问主 agent', S.lemon],
          ['主动消息', S.peach],
        ].map(([t, c], i) => {
          const on = span(b, i + 1);
          return (
            <CardP key={i} x={540} y={600 + i * 220} w={840} h={190} bg={on ? (c as string) : S.white} r={32} anim={{...slap(at(b, 0), 6 + i * 14, i % 2 ? 1 : -1, 1.15), opacity: span(b, 1) && !on ? 0.55 : 1}}>
              <div style={{position: 'absolute', inset: 0, padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 18}}>
                <Num n={i + 1} s={60} />
                <Vol n={i + 1} s={70} />
                <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
                  <Tx size={40}>{t as string}</Tx>
                  {i === 0 && on && (
                    <div style={{display: 'flex', gap: 10, ...grow(at(b, 1), 6, 0.3)}}>
                      <Pill bg="#fff" size={26}>
                        新帖
                      </Pill>
                      <Pill bg="#fff" size={26}>
                        点子
                      </Pill>
                      <Pill bg="#fff" size={26}>
                        只放在页面里
                      </Pill>
                    </div>
                  )}
                  {i === 1 && on && (
                    <div style={{display: 'flex', alignItems: 'center', gap: 10, ...grow(at(b, 2), 6, 0.3)}}>
                      <Pill bg="#fff" size={26}>
                        定时任务结果
                      </Pill>
                      <Tx size={30}>→</Tx>
                      <MuseAvatar s={56} />
                      <Tx size={28}>值得打扰吗？</Tx>
                    </div>
                  )}
                  {i === 2 && on && (
                    <div style={{display: 'flex', gap: 10, ...grow(at(b, 3), 6, 0.3)}}>
                      <Pill bg="#fff" size={24}>
                        平时一天 2 期
                      </Pill>
                      <Pill bg="#fff" size={24}>
                        赶时效 3 期
                      </Pill>
                      <Pill bg="#fff" size={24}>
                        每期 8 条
                      </Pill>
                    </div>
                  )}
                </div>
                {i === 0 && on && (
                  <div style={{marginLeft: 'auto', position: 'relative', ...slap(at(b, 1), 20, 6)}}>
                    <svg width={70} height={70} viewBox="0 0 100 100">
                      <path d="M20 72 Q24 30 50 26 Q76 30 80 72 Z" fill={S.yellow} stroke={S.ink} strokeWidth={6} />
                      <line x1="12" y1="74" x2="88" y2="74" stroke={S.ink} strokeWidth={6} strokeLinecap="round" />
                    </svg>
                    <div style={{position: 'absolute', left: 0, top: 0}}>
                      <Cross s={70} />
                    </div>
                  </div>
                )}
              </div>
            </CardP>
          );
        })}
      {/* beat 4: the funnel */}
      {span(b, 4, 5) && (
        <>
          <Pin x={540} y={760} anim={slap(at(b, 4), 0, 0)}>
            <svg width={820} height={460} viewBox="0 0 820 460" strokeLinejoin="round">
              <path d="M10 10 H810 L520 300 V450 H300 V300 Z" fill={S.lemon} stroke={S.ink} strokeWidth={8} />
              <line x1="190" y1="185" x2="630" y2="185" stroke={S.ink} strokeWidth={4} strokeDasharray="12 10" />
            </svg>
          </Pin>
          <At x={540} y={620} anim={grow(at(b, 4), 10, 0.3)}>
            <div style={{textAlign: 'center'}}>
              <Tx size={40} style={{display: 'block'}}>
                找话题的 agent
              </Tx>
              <Tx size={30} style={{display: 'block'}}>
                最近一周 · 每天约 3 个
              </Tx>
            </div>
          </At>
          <At x={540} y={880} anim={grow(at(b, 4), 30, 0.3)}>
            <div style={{textAlign: 'center', background: S.white, border: `5px solid ${S.ink}`, borderRadius: 20, padding: '6px 18px'}}>
              <Tx size={34} style={{display: 'block'}}>
                拍板的
              </Tx>
              <Tx size={30} style={{display: 'block'}}>
                一共 2 个
              </Tx>
            </div>
          </At>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const t = (((at(b, 4) - i * 9) % 54) + 54) % 54 / 54;
            return <div key={i} style={{position: 'absolute', left: 220 + i * 110, top: 700 + t * 200, width: 26, height: 26, borderRadius: 13, background: '#fff', border: `4px solid ${S.ink}`, opacity: at(b, 4) > i * 9 ? 1 - t : 0}} />;
          })}
          <TagP x={540} y={1150} bg={S.white} size={34} anim={slap(at(b, 4), 40, -1)}>
            多数时候扫完一圈，决定不打扰你
          </TagP>
        </>
      )}
      {/* beat 5: 18 in nine weeks */}
      {span(b, 5) && (
        <>
          <CardP x={540} y={780} w={760} h={380} bg={S.white} r={32} anim={slap(at(b, 5), 0, -1)}>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 30px'}}>
              {[
                ['9', '周'],
                [String(Math.round(18 * ease(at(b, 5), 10, 40))), '条主动汇报'],
              ].map(([n, u], i) => (
                <div key={u} style={{textAlign: 'center', ...grow(at(b, 5), 6 + i * 12, 0.3)}}>
                  <Tx size={150} style={{fontFamily: FONT_MONO, display: 'block', color: i ? S.tomato : S.ink}}>
                    {n}
                  </Tx>
                  <Tx size={40} style={{display: 'block'}}>
                    {u}
                  </Tx>
                </div>
              ))}
            </div>
          </CardP>
          <TagP x={540} y={1080} bg={S.yellow} size={44} anim={slap(at(b, 5), 50, -2)}>
            大约一周两条
          </TagP>
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ hands
const SOURCES: [string, string][] = [
  ['信息', S.green],
  ['邮件', S.sky],
  ['日历', S.tomato],
  ['备忘录', S.lemon],
  ['提醒事项', S.lilac],
  ['通讯录', S.peach],
];

export const Hands: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const locked = span(b, 7);
  const VMY = 585;
  const MY = 1120;
  return (
    <Stage>
      <Title y={400} size={72} anim={slap(at(b, 0), 0, -1.5)}>
        Mac 当它的手和眼
      </Title>
      <At x={540} y={VMY} anim={grow(at(b, 0), 0, 0.3)}>
        <VMBox w={400} label="云端 VM" glow={locked ? 0.6 + 0.4 * Math.sin(f / 8) : 0}>
          <Rack s={54} f={f} />
        </VMBox>
      </At>
      <Pin x={540} y={MY} r={18} anim={grow(at(b, 0), 6, 0.3)}>
        <Laptop w={330} screen={locked ? '#2B2140' : '#fff'}>
          {locked ? <Lock s={70} /> : <MuseLogo s={80} />}
        </Laptop>
      </Pin>
      {span(b, 0, 1) && (
        <TagP x={540} y={850} bg={S.white} size={36} anim={slap(at(b, 0), 20, -1)}>
          本机数据怎么上云？
        </TagP>
      )}
      {/* beat 1+: six sources around the laptop */}
      {span(b, 1, 5) &&
        SOURCES.map(([t, c], i) => (
          <Pin key={t} x={i < 3 ? 190 : 890} y={960 + (i % 3) * 110} r={22} anim={slap(at(b, 1), 4 + i * 7, i < 3 ? -3 : 3)}>
            <div style={{width: 150, height: 86, background: c, border: `5px solid ${S.ink}`, borderRadius: 22, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Tx size={t.length > 3 ? 28 : 32}>{t}</Tx>
            </div>
          </Pin>
        ))}
      {/* beat 2: backfill, then deltas */}
      {span(b, 2, 3) && (
        <>
          <Arr x1={480} y1={1000} x2={480} y2={720} p={ease(at(b, 2), 4, 18)} color={S.green} w={9} />
          {[0, 1, 2, 3].map((k) => (
            <Packet key={k} x1={480} y1={990} x2={480} y2={730} t={clamp((at(b, 2) - 8 - k * 9) / 26)} color={k < 3 ? S.lemon : S.mint} s={k < 3 ? 56 : 36} />
          ))}
          <PillP x={330} y={800} bg={S.lemon} size={30} anim={slap(at(b, 2), 6, -2)}>
            历史 · 分块传
          </PillP>
          <PillP x={330} y={880} bg={S.mint} size={30} anim={slap(at(b, 2), 40, 2)}>
            之后只推变化
          </PillP>
        </>
      )}
      {/* beat 3: the Mac reports what it can do */}
      {span(b, 3, 5) && (
        <>
          <Arr x1={600} y1={1000} x2={600} y2={720} p={ease(at(b, 3), 4, 18)} color={S.ink} w={8} />
          <Pin x={790} y={830} r={24} anim={slap(at(b, 3), 10, 2)}>
            <div style={{background: S.white, border: `5px solid ${S.ink}`, borderRadius: 24, padding: '8px 18px', textAlign: 'center'}}>
              <Tx size={28} style={{display: 'block'}}>
                我能执行
              </Tx>
              <Tx size={44} style={{display: 'block', fontFamily: FONT_MONO}}>
                48 条
              </Tx>
              <Tx size={28} style={{display: 'block'}}>
                本机命令
              </Tx>
            </div>
          </Pin>
        </>
      )}
      {/* beat 4: an invoke comes down, a result goes up */}
      {span(b, 4, 5) && (
        <>
          <Packet x1={470} y1={720} x2={470} y2={990} t={clamp((at(b, 4) - 4) / 24)} color={S.sky} s={60}>
            <Tx size={22}>调</Tx>
          </Packet>
          <Packet x1={470} y1={990} x2={470} y2={720} t={clamp((at(b, 4) - 40) / 24)} color={S.mint} s={60}>
            <Tx size={22}>果</Tx>
          </Packet>
          <PillP x={310} y={800} bg={S.sky} size={28} anim={slap(at(b, 4), 4, -2)}>
            下发调用
          </PillP>
          <PillP x={310} y={900} bg={S.mint} size={28} anim={slap(at(b, 4), 40, 2)}>
            传回结果
          </PillP>
        </>
      )}
      {/* beat 5: examples */}
      {span(b, 5, 6) && (
        <CardP x={540} y={850} w={840} h={260} bg={S.white} r={32} anim={slap(at(b, 5), 0, -1)}>
          <div style={{padding: '18px 22px', display: 'flex', flexWrap: 'wrap', gap: 14}}>
            {[
              ['拍照', 'camera.snap'],
              ['系统通知', 'system.notify'],
              ['读邮件', 'email.read'],
              ['截屏', 'screen.snap'],
            ].map(([t, c], i) => (
              <div key={t} style={{background: [S.lemon, S.sky, S.mint, S.peach][i], border: `4px solid ${S.ink}`, borderRadius: 18, padding: '4px 14px', ...grow(at(b, 5), 4 + i * 7, 0.3)}}>
                <Tx size={30}>{t} </Tx>
                <Tx size={22} style={{fontFamily: FONT_MONO}}>
                  {c}
                </Tx>
              </div>
            ))}
            <div style={{background: S.lilac, border: `5px solid ${S.ink}`, borderRadius: 18, padding: '4px 14px', display: 'flex', alignItems: 'center', gap: 10, ...grow(at(b, 5), 40, 0.3)}}>
              <Lock s={34} />
              <Tx size={30}>运行程序：按程序单独授权</Tx>
            </div>
          </div>
        </CardP>
      )}
      {/* beat 6: screenshots go up, the UI tree stays */}
      {span(b, 6, 7) && (
        <>
          <Arr x1={470} y1={990} x2={470} y2={720} p={ease(at(b, 6), 4, 16)} color={S.ink} w={8} />
          <Packet x1={470} y1={990} x2={470} y2={720} t={clamp((at(b, 6) - 10) / 30)} color={S.white} s={70}>
            <Eye s={44} />
          </Packet>
          <PillP x={300} y={820} bg={S.white} size={30} anim={slap(at(b, 6), 6, -2)}>
            截图 ↑
          </PillP>
          <Pin x={850} y={980} r={24} anim={slap(at(b, 6), 24, 3)}>
            <div style={{background: S.white, border: `5px solid ${S.ink}`, borderRadius: 24, padding: '10px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
              <svg width={110} height={80} viewBox="0 0 110 80" strokeLinecap="round">
                <rect x="40" y="4" width="30" height="16" rx="4" fill={S.sky} stroke={S.ink} strokeWidth={4} />
                <path d="M55 20 V30 M22 30 H88 M22 30 V40 M55 30 V40 M88 30 V40" stroke={S.ink} strokeWidth={4} fill="none" />
                {[22, 55, 88].map((x) => (
                  <rect key={x} x={x - 14} y="40" width="28" height="14" rx="4" fill={S.mint} stroke={S.ink} strokeWidth={4} />
                ))}
                <path d="M22 54 V62 M8 62 H36" stroke={S.ink} strokeWidth={4} />
              </svg>
              <Tx size={26}>界面结构</Tx>
              <Tx size={26} color={S.tomato}>
                留在本地
              </Tx>
            </div>
          </Pin>
        </>
      )}
      {/* beat 7: locked */}
      {locked && (
        <>
          <PillP x={820} y={500} bg={S.mint} size={30} anim={slap(at(b, 7), 6, 4)}>
            任务照跑
          </PillP>
          <Arr x1={540} y1={730} x2={540} y2={990} p={ease(at(b, 7), 14, 28)} color={S.greyDk} w={8} dash head={false} />
          <Pin x={540} y={860} anim={slap(at(b, 7), 24, 0)}>
            <div style={{width: 80, height: 80, borderRadius: 40, background: S.yellow, border: `5px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Tx size={50}>?</Tx>
            </div>
          </Pin>
          {['连接', '权限', '你的授权'].map((t, i) => (
            <PillP key={t} x={[230, 230, 850][i] + (i === 1 ? 0 : 0)} y={[820, 920, 870][i]} bg={S.white} size={30} anim={slap(at(b, 7), 40 + i * 8, i % 2 ? 2 : -2)}>
              {t}
            </PillP>
          ))}
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ security
const DECISIONS = ['允许一次', '允许本次会话', '一直允许', '拒绝一次', '永远拒绝'];

export const Security: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const hw = span(b, 4, 6);
  return (
    <Stage dark>
      <Title y={400} size={74} anim={slap(at(b, 0), 0, -1.5)}>
        安全边界
      </Title>
      {span(b, 0, 1) && (
        <>
          <Pin x={540} y={730} anim={slap(at(b, 0), 4, -3)}>
            <Shield s={230} />
          </Pin>
          {['出口审批', '硬件验真', 'PIN 托管'].map((t, i) => (
            <TagP key={t} x={[270, 540, 810][i]} y={1000} bg={[S.mint, S.sky, S.lemon][i]} size={34} anim={slap(at(b, 0), 8 + i * 6, i - 1)}>
              {t}
            </TagP>
          ))}
        </>
      )}
      {/* beat 1–3: sentinel and the approval card */}
      {span(b, 1, 4) && (
        <>
          <Pin x={215} y={600} r={22} anim={slap(at(b, 1), 0, -2)}>
            <div style={{background: S.sky, border: `5px solid ${S.ink}`, borderRadius: 22, padding: '8px 16px'}}>
              <Tx size={30}>agent</Tx>
            </div>
          </Pin>
          <Pin x={540} y={600} r={22} anim={slap(at(b, 1), 8, 1)}>
            <div style={{background: S.mint, border: `5px solid ${S.ink}`, borderRadius: 22, padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 10}}>
              <Shield s={40} />
              <Tx size={30} style={{fontFamily: FONT_MONO}}>
                sentinel
              </Tx>
            </div>
          </Pin>
          <Pin x={880} y={600} r={22} anim={slap(at(b, 1), 16, 2)}>
            <div style={{background: S.white, border: `5px solid ${S.ink}`, borderRadius: 22, padding: '8px 16px'}}>
              <Tx size={30}>外面</Tx>
            </div>
          </Pin>
          <Arr x1={300} y1={600} x2={410} y2={600} p={ease(at(b, 1), 6, 16)} color={S.yellow} w={7} under="#1E1736" />
          <Arr x1={680} y1={600} x2={790} y2={600} p={ease(at(b, 1), 60, 72)} color={S.yellow} w={7} under="#1E1736" />
          <Arr x1={540} y1={650} x2={540} y2={720} p={ease(at(b, 1), 22, 32)} color={S.yellow} w={7} under="#1E1736" />
        </>
      )}
      {span(b, 1, 3) && (
        <Pin x={540} y={930} r={30} anim={slap(at(b, 1), 28, -1)}>
          <Approval
            w={760}
            title="Muse 想发一封邮件"
            body={
              <Tx size={28} w={700} style={{whiteSpace: 'normal'}}>
                收件人：同事 · 主题：周五会议改到三点
              </Tx>
            }
            buttons={span(b, 2) ? DECISIONS : ['允许', '拒绝']}
            hi={span(b, 2) ? Math.floor(at(b, 2) / 14) % 5 : -1}
          />
        </Pin>
      )}
      {span(b, 1, 4) && (
        <PillP x={880} y={765} bg={S.white} size={26} anim={slap(at(b, 1), 40, 6)}>
          示意
        </PillP>
      )}
      {span(b, 2, 3) && (
        <PillP x={540} y={1180} bg={S.white} size={28} anim={slap(at(b, 2), 30, 1)}>
          五种决定，由你来点
        </PillP>
      )}
      {span(b, 3, 4) && (
        <>
          <Pin x={540} y={950} r={30} anim={slap(at(b, 3), 0, 1)}>
            <div style={{width: 760, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: '18px 24px'}}>
              <Tx size={34} style={{display: 'block'}}>
                待发邮件
              </Tx>
              <div style={{position: 'relative', marginTop: 10, background: '#F6F3FF', border: `4px solid ${S.ink}`, borderRadius: 16, padding: '10px 14px'}}>
                <Tx size={30} w={700} style={{whiteSpace: 'normal'}}>
                  {at(b, 3) > 30 ? '周五会议改到下午三点，' : '周五会议改到三点，'}
                  <span style={{background: at(b, 3) > 30 ? S.yellow : 'transparent'}}>{at(b, 3) > 30 ? '地点不变。' : ''}</span>
                </Tx>
              </div>
            </div>
          </Pin>
          <Pin x={850} y={870} anim={slap(at(b, 3), 14, 18)}>
            <Pencil s={100} />
          </Pin>
          <TagP x={540} y={1170} bg={S.yellow} size={36} anim={slap(at(b, 3), 40, -2)}>
            先改正文，再放行
          </TagP>
        </>
      )}
      {/* beat 4–5: standard vs confidential VM */}
      {hw &&
        [
          ['标准虚拟机', '客户端|不验证硬件', S.grey, false],
          ['机密虚拟机', '客户端本地|校验硬件证明', S.mint, true],
        ].map(([t, d, c, ok], i) => {
          const on = i === 0 || span(b, 5);
          return (
            <CardP key={t as string} x={[300, 780][i]} y={850} w={360} h={480} bg={on ? (c as string) : '#3A2F66'} r={34} anim={i === 0 ? slap(at(b, 4), 0, -2) : span(b, 5) ? slap(at(b, 5), 0, 2) : {opacity: 0.4}}>
              {on && (
                <div style={{position: 'absolute', inset: 0, padding: '20px 22px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
                  <Tx size={40}>{t as string}</Tx>
                  <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                    <Laptop w={110}>
                      <MuseLogo s={36} />
                    </Laptop>
                    <svg width={70} height={20} viewBox="0 0 70 20">
                      <line x1="4" y1="10" x2="66" y2="10" stroke={S.ink} strokeWidth={5} strokeDasharray={ok ? undefined : '8 7'} />
                    </svg>
                    <div style={{width: 90, height: 90, borderRadius: 18, background: '#fff', border: `5px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                      <Rack s={60} f={f} />
                    </div>
                  </div>
                  <div style={{marginTop: 6}}>{ok ? <Check s={110} /> : <div style={{width: 110, height: 110, borderRadius: 55, background: '#fff', border: `5px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx size={64}>?</Tx></div>}</div>
                  <div style={{textAlign: 'center'}}>
                    {(d as string).split('|').map((l) => (
                      <Tx key={l} size={30} style={{display: 'block'}}>
                        {l}
                      </Tx>
                    ))}
                  </div>
                </div>
              )}
            </CardP>
          );
        })}
      {span(b, 5, 6) && (
        <PillP x={790} y={1150} bg={S.white} size={26} anim={slap(at(b, 5), 30, 2)}>
          需先开通资格
        </PillP>
      )}
      {/* beat 6: PIN escrow */}
      {span(b, 6) && (
        <>
          <Pin x={260} y={850} r={30} anim={slap(at(b, 6), 0, -3)}>
            <Phone w={240}>
              <div style={{position: 'absolute', inset: 0, padding: '30px 22px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
                <Tx size={26}>恢复 PIN</Tx>
                <div style={{display: 'flex', gap: 8}}>
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: at(b, 6) > 8 + i * 4 ? S.ink : S.grey}} />
                  ))}
                </div>
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8}}>
                  {Array.from({length: 9}, (_, i) => (
                    <div key={i} style={{width: 44, height: 44, borderRadius: 22, background: '#F1EEF8', border: `3px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                      <Tx size={22}>{i + 1}</Tx>
                    </div>
                  ))}
                </div>
                <Lock s={50} />
              </div>
            </Phone>
          </Pin>
          <TagP x={260} y={1170} bg={S.yellow} size={30} anim={slap(at(b, 6), 20, -2)}>
            PIN 不出设备
          </TagP>
          <Arr x1={420} y1={850} x2={600} y2={850} p={ease(at(b, 6), 26, 40)} color={S.yellow} w={8} under="#1E1736" dash />
          <Pin x={790} y={850} r={30} anim={slap(at(b, 6), 30, 2)}>
            <div style={{width: 320, background: '#fff', border: `6px solid ${S.ink}`, borderRadius: 30, boxSizing: 'border-box', padding: '16px 18px', textAlign: 'center'}}>
              <Tx size={32} style={{display: 'block'}}>
                服务器
              </Tx>
              <Tx size={26} w={800} color={S.greyDk} style={{display: 'block', marginTop: 6}}>
                只拿到加密记录
              </Tx>
              <div style={{marginTop: 12, background: S.lemon, border: `4px solid ${S.ink}`, borderRadius: 16, padding: '4px 10px'}}>
                <Tx size={30}>默认最多 10 次</Tx>
              </div>
              <div style={{position: 'relative', marginTop: 12}}>
                <Tx size={28}>离线猜 PIN</Tx>
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: 0}}>
                  <line x1="8" y1="55" x2="92" y2="45" stroke={S.tomato} strokeWidth={5} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(at(b, 6), 54, 66)} />
                </svg>
              </div>
            </div>
          </Pin>
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ outro
const TIPS: [string, string][] = [
  ['重要偏好', '直接让它写进 MEMORY.md'],
  ['Feed 和点子', '长期没反馈，推荐会原地打转'],
  ['连接器', '先只读，外发和跑命令逐次审批'],
  ['在意隐私', '换机密虚拟机，设好恢复 PIN'],
];

export const Outro: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const tips = span(b, 1, 5);
  const sign = span(b, 6);
  return (
    <Stage>
      <Title y={400} size={74} anim={slap(sign ? at(b, 6) : span(b, 5) ? at(b, 5) : at(b, 0), 0, -1.5)}>
        {sign ? '下期再见' : span(b, 5) ? '常驻云端的机器' : '几条使用建议'}
      </Title>
      {span(b, 0, 1) && (
        <Pin x={540} y={860 + bob(f, 6, 50)} anim={slap(at(b, 0), 4, -2)}>
          <MuseChar pose="travel" w={560} />
        </Pin>
      )}
      {tips &&
        TIPS.map(([k, v], i) =>
          span(b, i + 1) ? (
            <CardP key={k} x={540} y={570 + i * 140} w={840} h={120} bg={['#FFF6D6', '#E6F6FF', '#E9FBF2', '#EFE8FF'][i]} r={28} anim={slap(at(b, i + 1), 0, i % 2 ? 1 : -1)}>
              <div style={{position: 'absolute', inset: 0, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 18}}>
                <Num n={i + 1} s={60} />
                <div>
                  <Tx size={30} color={S.greyDk} style={{display: 'block'}}>
                    {k}
                  </Tx>
                  <Tx size={36} style={{display: 'block'}}>
                    {v}
                  </Tx>
                </div>
              </div>
            </CardP>
          ) : null,
        )}
      {tips && (
        <Pin x={830} y={1170 + bob(f, 5, 46)} anim={grow(at(b, 1), 10, 0.4)}>
          <MuseChar pose="wave" w={230} />
        </Pin>
      )}
      {/* beat 5: the machine, with the model as one part */}
      {span(b, 5, 6) && (
        <>
          <At x={540} y={760} anim={grow(at(b, 5), 0, 0.3)}>
            <VMBox w={700} label="常驻云端的虚拟机" glow={0.5 + 0.5 * Math.sin(f / 10)}>
              <div style={{display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', width: 440}}>
                {['记忆', '调度', '同步', '审批', '模型'].map((t, i) => (
                  <div key={t} style={{background: t === '模型' ? S.yellow : '#fff', border: `4px solid ${S.ink}`, borderRadius: 14, padding: '2px 12px', ...grow(at(b, 5), 10 + i * 6, 0.3)}}>
                    <Tx size={28}>{t}</Tx>
                  </div>
                ))}
              </div>
            </VMBox>
          </At>
          <TagP x={540} y={1110} bg={S.yellow} size={40} anim={slap(at(b, 5), 40, -2)}>
            模型只是其中一部分
          </TagP>
        </>
      )}
      {/* beat 6: sign-off */}
      {sign && (
        <>
          <Pin x={540} y={800 + bob(f, 6, 50)} anim={slap(at(b, 6), 0, -2)}>
            <MuseChar pose="travel" w={560} />
          </Pin>
          <Pin x={170} y={570} r={30} anim={slap(at(b, 6), 10, -8)}>
            <MuseIcon s={130} />
          </Pin>
          <TagP x={540} y={1180} bg={S.yellow} size={60} anim={slap(at(b, 6), 14, -2)}>
            我是老潘，下期再见
          </TagP>
          <div style={{position: 'absolute', left: -390, top: 380, width: 1080, height: 1920}}>
            <Confetti f={at(b, 6) - 14} n={14} seed={8} />
          </div>
          <div style={{position: 'absolute', left: 390, top: 380, width: 1080, height: 1920}}>
            <Confetti f={at(b, 6) - 18} n={14} seed={12} />
          </div>
        </>
      )}
    </Stage>
  );
};
