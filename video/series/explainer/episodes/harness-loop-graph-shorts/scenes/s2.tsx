// harness · contract · tools · walls · twice — the space the agent works in: the six jobs of a harness.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {
  Arr, At, BigNum, Bubble, CardP, ClawdAt, Clock, CodeCard, Cross, FONT_MONO, L, LayerChip, Lock, Mark, MuseChar, Node, NoBox, Pill, PillP, Pin, Rows, S, Stage, Stamp, Strike, TagP,
  Question, Tests, Title, Tx, Wall, at, bob, clamp, count, ease, fade, fmt, grow, lerp, out, peel, rng, slap, span, wiggle,
} from './kit';

// ------------------------------------------------------------------ harness: delete the model, what is left is the harness
const PARTS = ['Prompt', '工具', '文件', '记忆', '权限', '沙盒', '日志'];
export const Harness: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const erase = ease(at(b, 0), 50, 64);
  const title = span(b, 3) ? '变的只是 Harness' : span(b, 2) ? '同一个模型，两个地方' : '把模型删掉';
  const tkey = span(b, 3) ? 3 : span(b, 2) ? 2 : 0;
  const CX = 540;
  const CY = 830;
  return (
    <Stage>
      <Title y={405} size={76} anim={slap(at(b, tkey), 0, -1.5)}>
        {title}
      </Title>
      {span(b, 0, 2) && (
        <>
          {PARTS.map((p, i) => {
            const a = (i / PARTS.length) * Math.PI * 2 - Math.PI / 2;
            const x = CX + Math.cos(a) * 310;
            const y = CY + Math.sin(a) * 300;
            const lit = at(b, 1) >= 0 ? ease(at(b, 1), i * 4, i * 4 + 10) : 0;
            return (
              <React.Fragment key={p}>
                <Arr x1={CX + Math.cos(a) * 110} y1={CY + Math.sin(a) * 100} x2={CX + Math.cos(a) * 225} y2={CY + Math.sin(a) * 215} p={ease(at(b, 0), 10 + i * 3, 24 + i * 3)} head={false} w={6} op={1 - erase * 0.7} />
                <PillP x={x} y={y} bg={lit > 0.5 ? L.harness : S.white} size={38} anim={slap(at(b, 0), 6 + i * 4, (i % 3) - 1)}>
                  {p}
                </PillP>
              </React.Fragment>
            );
          })}
          <Pin x={CX} y={CY} r={26} anim={{opacity: 1 - erase, transform: `scale(${1 - erase * 0.6}) rotate(${erase * 30}deg)`}}>
            <Node label="模型" w={200} h={120} bg={S.lemon} size={48} />
          </Pin>
          {erase > 0 && (
            <At x={CX} y={CY}>
              <div style={{width: 200, height: 120, borderRadius: 22, border: `6px dashed ${S.greyDk}`, opacity: erase}} />
            </At>
          )}
          {span(b, 0, 1) && (
            <TagP x={CX} y={1250} bg={S.white} size={34} anim={slap(at(b, 0), 50, 1)}>
              从架构图里删掉模型
            </TagP>
          )}
          {span(b, 1, 2) && (
            <Pin x={CX} y={CY} r={40} anim={slap(at(b, 1), 30, -3)}>
              <LayerChip k="harness" size={60} sub="= 剩下的" />
            </Pin>
          )}
        </>
      )}

      {/* beat 2: chat box vs repo */}
      {span(b, 2, 3) && (
        <>
          <CardP x={290} y={820} w={400} h={540} bg={S.white} r={30} anim={slap(at(b, 2), 0, -2, 1.3)}>
            <div style={{padding: 22}}>
              <Tx size={36} style={{display: 'block'}}>
                聊天框
              </Tx>
              <div style={{marginTop: 26, display: 'flex', flexDirection: 'column', gap: 14}}>
                <div style={{alignSelf: 'flex-end', background: S.sky, border: `4px solid ${S.ink}`, borderRadius: 20, padding: '6px 14px'}}>
                  <Tx size={26}>重置邮件收不到</Tx>
                </div>
                <div style={{background: S.grey, border: `4px solid ${S.ink}`, borderRadius: 20, padding: '6px 14px', width: 290}}>
                  <Tx size={26} style={{whiteSpace: 'normal'}}>
                    你可以先检查一下邮件服务的配置……
                  </Tx>
                </div>
              </div>
            </div>
          </CardP>
          <CardP x={790} y={820} w={400} h={540} bg={L.harness} r={30} anim={slap(at(b, 2), 30, 2, 1.3)}>
            <div style={{padding: 22}}>
              <Tx size={36} style={{display: 'block'}}>
                代码仓库
              </Tx>
              <div style={{marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12}}>
                {['终端', '测试 ✓', '项目记忆', '权限'].map((t, i) => (
                  <div key={t} style={{background: '#fff', border: `4px solid ${S.ink}`, borderRadius: 16, padding: '6px 14px', opacity: ease(at(b, 2), 40 + i * 6, 50 + i * 6)}}>
                    <Tx size={28}>{t}</Tx>
                  </div>
                ))}
              </div>
            </div>
          </CardP>
          <ClawdAt x={290} y={1170} s={170} pose={{arms: 'down', eyes: 'left'}} anim={slap(at(b, 2), 10, -3)} />
          <ClawdAt x={790} y={1170 + bob(f, 6, 30)} s={170} pose={{arms: 'up'}} hop anim={slap(at(b, 2), 44, 3)} />
          <TagP x={290} y={1300} bg={S.white} size={32} anim={slap(at(b, 2), 20, -1)}>
            只能出主意
          </TagP>
          <TagP x={790} y={1300} bg={S.green} color="#fff" size={32} anim={slap(at(b, 2), 56, 1)}>
            交付修复 PR
          </TagP>
        </>
      )}

      {/* beat 3: weights unchanged, harness changed */}
      {span(b, 3) && (
        <>
          <CardP x={540} y={680} w={820} h={200} r={30} anim={slap(at(b, 3), 0, -1)}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 34px'}}>
              <Tx size={50}>模型权重</Tx>
              <Pill bg={S.grey} size={44}>
                一点没变
              </Pill>
            </div>
          </CardP>
          <CardP x={540} y={940} w={820} h={200} bg={L.harness} r={30} anim={slap(at(b, 3), 26, 1)}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 34px'}}>
              <Tx size={50}>Harness</Tx>
              <Pill bg={S.yellow} size={44}>
                变了
              </Pill>
            </div>
          </CardP>
          <ClawdAt x={540} y={1180 + bob(f, 5, 36)} s={200} pose={{arms: 'up', eyes: 'right'}} anim={slap(at(b, 3), 40, 0)} />
        </>
      )}
    </Stage>
  );
};

// ------------------------------------------------------------------ contract + map
const CONTRACT: [string, string][] = [
  ['目标', 'Google 注册用户能收到重置邮件'],
  ['输入', '问题单、代码仓库、邮件日志'],
  ['输出', '可供审阅的 PR'],
  ['约束', '不改表结构，只动 auth/ 和 mail/'],
  ['完成条件', '三条，见下'],
];
const DONE = ['新测试在现有代码上复现问题', '修复后，同一条测试通过', '全量测试套件全部通过'];
export const Contract: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const map = at(b, 4) >= 0;
  const title = span(b, 5) ? '上下文是注意力预算' : map ? '给地图，别给手册' : '① 契约';
  const tkey = span(b, 5) ? 5 : map ? 4 : 0;
  return (
    <Stage dark>
      <Title y={405} size={76} anim={slap(at(b, tkey), 0, -1.5)}>
        {title}
      </Title>
      {span(b, 0, 4) && (
        <>
          {at(b, 1) >= 0 && <Pin x={540} y={span(b, 2) ? 640 : 760} r={26} anim={fade(slap(at(b, 0), 10, -1), 1)}>
            <div style={{transition: 'none'}}>
              <Rows
                w={860}
                size={34}
                leftW={170}
                rows={CONTRACT.map(([a, c]) => [a, c])}
                show={at(b, 1) >= 0 ? 5 : 0}
                hi={at(b, 1) >= 0 ? 4 : -1}
              />
            </div>
          </Pin>}
          {span(b, 0, 1) && (
            <>
              <TagP x={540} y={760} bg={S.white} size={44} anim={slap(at(b, 0), 0, -2)}>
                任务契约
              </TagP>
              <Pin x={540} y={1050} anim={slap(at(b, 0), 30, 4)}>
                <FinishFlag f={f} />
              </Pin>
              <TagP x={540} y={1230} bg={S.yellow} size={36} anim={slap(at(b, 0), 44, -1)}>
                先画好终点线
              </TagP>
            </>
          )}
          {span(b, 1, 2) && (
            <TagP x={540} y={1150} bg={S.yellow} size={40} anim={slap(at(b, 1), 40, -2)}>
              最关键的一栏：完成条件
            </TagP>
          )}
          {span(b, 2, 3) && (
            <CardP x={540} y={1060} w={860} h={330} bg={S.lemon} r={30} anim={slap(at(b, 2), 0, 1)}>
              <div style={{padding: '18px 26px'}}>
                <Tx size={34} style={{display: 'block', marginBottom: 6}}>
                  #3107 的完成条件
                </Tx>
                {DONE.map((d, i) => (
                  <div key={d} style={{display: 'flex', alignItems: 'center', gap: 14, height: 76}}>
                    <div style={{width: 50, height: 50, borderRadius: 12, background: '#fff', border: `5px solid ${S.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                      {at(b, 2) > 30 + i * 18 && (
                        <Tx size={40} color={S.green}>
                          ✓
                        </Tx>
                      )}
                    </div>
                    <Tx size={36}>{d}</Tx>
                  </div>
                ))}
              </div>
            </CardP>
          )}
          {span(b, 3, 4) && (
            <>
              <ClawdAt x={230} y={1000} s={200} pose={{arms: 'one-up', eyes: 'right'}} anim={slap(at(b, 3), 0, -4)} />
              <Pin x={640} y={1000} r={20} anim={slap(at(b, 3), 16, 3)}>
                <div style={{position: 'relative', background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 20, padding: '10px 22px'}}>
                  <Tx size={36}>简单版本 → 已完成</Tx>
                  <Strike p={ease(at(b, 3), 40, 54)} w={9} />
                </div>
              </Pin>
              <TagP x={640} y={1150} bg={S.tomato} color="#fff" size={32} anim={slap(at(b, 3), 50, -2)}>
                没有完成条件，就会这样糊弄
              </TagP>
            </>
          )}
        </>
      )}

      {/* beat 4: a map, not a manual */}
      {map && (
        <>
          <Pin x={290} y={span(b, 5) ? 640 : 800} r={26} anim={slap(at(b, 4), 0, -2)}>
            <CodeCard name="AGENTS.md" w={380} size={30} lines={['# 地图', '架构 → docs/', '鉴权 → docs/', '测试 → docs/', '命令 → docs/']} />
          </Pin>
          {['architecture.md', 'auth.md', 'testing.md', 'commands.md'].map((d, i) => {
            const y = (span(b, 5) ? 520 : 650) + i * (span(b, 5) ? 80 : 110);
            return (
              <React.Fragment key={d}>
                {!span(b, 5) && <Arr x1={485} y1={800} x2={600} y2={y} p={ease(at(b, 4), 20 + i * 5, 34 + i * 5)} w={6} bend={0.1} />}
                <PillP x={780} y={y} bg={i === 1 && at(b, 4) > 60 ? S.yellow : S.white} size={30} mono anim={slap(at(b, 4), 24 + i * 5, 0)}>
                  {d}
                </PillP>
              </React.Fragment>
            );
          })}
          {span(b, 4, 5) && (
            <TagP x={540} y={1180} bg={S.white} size={34} anim={slap(at(b, 4), 60, 1)}>
              简短索引：写明资料在哪，用到再打开
            </TagP>
          )}
        </>
      )}

      {/* beat 5: attention budget */}
      {span(b, 5) && (
        <>
          <Budget y={980} label="四十页手册" frac={ease(at(b, 5), 10, 60)} color={S.tomato} note="还没写代码就花光了" f={at(b, 5)} />
          <Budget y={1180} label="一张地图" frac={0.14 * ease(at(b, 5), 30, 50)} color={S.green} note="省下预算" f={at(b, 5) - 20} />
        </>
      )}
    </Stage>
  );
};
const FinishFlag: React.FC<{f: number}> = ({f}) => (
  <svg width={220} height={200} viewBox="0 0 110 100" strokeLinejoin="round">
    <line x1="18" y1="96" x2="18" y2="8" stroke={S.ink} strokeWidth="6" strokeLinecap="round" />
    <g transform={`translate(18 10) skewY(${Math.sin(f / 9) * 4})`}>
      {Array.from({length: 4}, (_, r) =>
        Array.from({length: 6}, (_, c) => <rect key={`${r}-${c}`} x={c * 13} y={r * 11} width="13" height="11" fill={(r + c) % 2 ? S.ink : '#fff'} />),
      )}
      <rect x="0" y="0" width="78" height="44" fill="none" stroke={S.ink} strokeWidth="5" />
    </g>
  </svg>
);
const Budget: React.FC<{y: number; label: string; frac: number; color: string; note: string; f: number}> = ({y, label, frac, color, note, f}) => (
  <CardP x={540} y={y} w={860} h={170} r={28} anim={slap(f, 0, 0)}>
    <div style={{padding: '14px 24px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between'}}>
        <Tx size={36}>{label}</Tx>
        <Tx size={30} color={color === S.tomato ? S.tomato : '#178A43'} style={{opacity: clamp(frac * 3)}}>
          {note}
        </Tx>
      </div>
      <div style={{marginTop: 14, height: 54, borderRadius: 16, border: `5px solid ${S.ink}`, background: S.grey, overflow: 'hidden'}}>
        <div style={{width: `${frac * 100}%`, height: '100%', background: color}} />
      </div>
    </div>
  </CardP>
);

// ------------------------------------------------------------------ tools + memory
const NARROW = ['read_file', 'run_tests', 'write_file', 'search_code', 'read_logs', 'git_diff', 'open_pr', 'list_dir', 'type_check', 'lint'];
const PERM: [string, React.ReactNode][] = [
  ['读取文件', '允许'],
  ['运行测试', '沙盒内'],
  ['写入文件', '工作区内'],
  ['网络访问', '仅限本任务'],
  ['线上部署', '人工审批'],
  ['删除数据', '人工审批'],
];
export const Tools: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const title = span(b, 4) ? '接班的拿到真实进度' : span(b, 2) ? '④ 记忆在对话外' : '③ 窄工具';
  const tkey = span(b, 4) ? 4 : span(b, 2) ? 2 : 0;
  const r = rng(5);
  return (
    <Stage>
      <Title y={405} size={76} anim={slap(at(b, tkey), 0, -1.5)}>
        {title}
      </Title>
      {span(b, 0, 1) && (
        <>
          {/* the messy drawer of 40 overlapping tools */}
          <CardP x={300} y={830} w={400} h={600} bg={S.peach} r={30} anim={slap(at(b, 0), 0, -2)}>
            <div style={{position: 'relative', width: '100%', height: '100%'}}>
              {Array.from({length: 40}, (_, i) => (
                <div key={i} style={{position: 'absolute', left: 20 + r() * 260, top: 80 + r() * 420, width: 90, height: 34, borderRadius: 10, background: [S.white, S.lemon, S.sky, S.lilac][i % 4], border: `3px solid ${S.ink}`, transform: `rotate(${(r() - 0.5) * 70}deg)`, opacity: ease(at(b, 0), i, i + 4)}} />
              ))}
              <div style={{position: 'absolute', left: 0, right: 0, top: 14, textAlign: 'center'}}>
                <Tx size={34}>四十个，功能重叠</Tx>
              </div>
            </div>
          </CardP>
          <CardP x={790} y={830} w={360} h={600} bg={S.mint} r={30} anim={slap(at(b, 0), 30, 2)}>
            <div style={{padding: '14px 20px'}}>
              <Tx size={34} style={{display: 'block', textAlign: 'center', marginBottom: 8}}>
                十个，职责单一
              </Tx>
              {NARROW.map((n, i) => (
                <div key={n} style={{background: '#fff', border: `3px solid ${S.ink}`, borderRadius: 10, padding: '2px 12px', marginTop: 8, opacity: ease(at(b, 0), 36 + i * 3, 42 + i * 3)}}>
                  <span style={{fontFamily: FONT_MONO, fontWeight: 800, fontSize: 26, color: S.ink}}>{n}</span>
                </div>
              ))}
            </div>
          </CardP>
          <At x={540} y={1220} anim={slap(at(b, 0), 60, 0)}>
            <Tx size={44} style={{background: S.yellow, border: `5px solid ${S.ink}`, borderRadius: 20, padding: '4px 20px'}}>
              窄的胜过多的
            </Tx>
          </At>
        </>
      )}
      {span(b, 1, 2) && (
        <>
          <Pin x={540} y={820} r={26} anim={slap(at(b, 1), 0, -1)}>
            <Rows
              w={820}
              size={38}
              leftW={230}
              rows={PERM.map(([a, c], i) => [
                a,
                <span key={i} style={{display: 'inline-flex', alignItems: 'center', gap: 12}}>
                  {i >= 4 && <Lock s={40} />}
                  <span style={{color: i >= 4 ? S.tomato : S.ink}}>{c}</span>
                </span>,
              ])}
              show={Math.floor(clamp(at(b, 1) / 50) * 6 + 0.999)}
              hi={at(b, 1) > 60 ? 4 : -1}
              hiBg={S.peach}
            />
          </Pin>
          <TagP x={540} y={1180} bg={S.white} size={32} anim={slap(at(b, 1), 30, 1)}>
            每个工具：清楚的输入输出
          </TagP>
          <TagP x={540} y={1265} bg={S.white} size={32} anim={slap(at(b, 1), 38, -1)}>
            明确的失败状态 · 权限级别
          </TagP>
        </>
      )}
      {span(b, 2, 3) && (
        <>
          <CardP x={300} y={800} w={400} h={440} bg={S.lemon} r={30} anim={slap(at(b, 2), 0, -2)}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 20}}>
              <RamStick />
              <Tx size={38}>上下文窗口</Tx>
              <Pill bg="#fff" size={34}>
                = 内存
              </Pill>
            </div>
          </CardP>
          <CardP x={790} y={800} w={400} h={440} bg={L.harness} r={30} anim={slap(at(b, 2), 30, 2)}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 20}}>
              <Disk f={f} />
              <Tx size={38}>文件</Tx>
              <Pill bg="#fff" size={34}>
                = 硬盘
              </Pill>
            </div>
          </CardP>
        </>
      )}
      {span(b, 3) && (
        <Pin x={span(b, 4) ? 660 : 540} y={span(b, 4) ? 760 : 820} r={26} anim={slap(at(b, 3), 0, -1)}>
          <CodeCard
            name="PROGRESS.md"
            w={span(b, 4) ? 660 : 860}
            size={span(b, 4) ? 26 : 32}
            lines={[
              {t: '目标    #3107 重置邮件收不到'},
              {t: '已尝试  通过队列重发 → 结果依旧'},
              {t: '已知    Google 用户没有 password_hash'},
              {t: '下一步  查 auth/reset.py:44', c: '#C2410C'},
              {t: '禁止    migrations/ 目录', c: S.tomato},
            ]}
            show={Math.floor(clamp(at(b, 3) / 60) * 5 + 0.999)}
          />
        </Pin>
      )}
      {span(b, 4) && (
        <>
          <At x={290} y={540}>
            <Stamp f={at(b, 4)} size={40} rot={-6}>
              崩溃 · 上下文重置
            </Stamp>
          </At>
          <Pin x={330} y={1080 + bob(f, 5, 44)} anim={slap(at(b, 4), 20, -3)}>
            <MuseChar pose="wave" w={300} />
          </Pin>
          <Pin x={720} y={1010} r={30} anim={slap(at(b, 4), 34, 2)}>
            <div style={{background: '#fff', border: `5px solid ${S.ink}`, borderRadius: 24, padding: '10px 20px'}}>
              <Tx size={28} style={{display: 'block'}}>
                新会话：读 PROGRESS.md
              </Tx>
              <Tx size={28} style={{display: 'block', marginTop: 4}}>
                → 下一步查 reset.py:44
              </Tx>
            </div>
          </Pin>
          <Pin x={720} y={1230} r={20} anim={slap(at(b, 4), 54, -2)}>
            <NoBox p={ease(at(b, 4), 66, 80)} size={32}>
              模糊的聊天摘要
            </NoBox>
          </Pin>
        </>
      )}
    </Stage>
  );
};
const RamStick: React.FC = () => (
  <svg width={240} height={100} viewBox="0 0 240 100">
    <rect x="6" y="10" width="228" height="64" rx="8" fill={S.green} stroke={S.ink} strokeWidth="6" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={24 + i * 52} y={22} width={38} height={38} rx="4" fill={S.ink} />
    ))}
    {Array.from({length: 18}, (_, i) => (
      <rect key={i} x={14 + i * 12} y={74} width={7} height={18} fill={S.yellow} stroke={S.ink} strokeWidth="2" />
    ))}
  </svg>
);
const Disk: React.FC<{f: number}> = ({f}) => (
  <svg width={160} height={120} viewBox="0 0 160 120">
    <rect x="6" y="6" width="148" height="108" rx="14" fill="#fff" stroke={S.ink} strokeWidth="6" />
    <circle cx="70" cy="60" r="38" fill={S.grey} stroke={S.ink} strokeWidth="5" />
    <circle cx="70" cy="60" r="8" fill={S.ink} />
    <line x1="70" y1="60" x2={70 + Math.cos(f / 6) * 30} y2={60 + Math.sin(f / 6) * 30} stroke={S.tomato} strokeWidth="5" strokeLinecap="round" />
    <rect x="120" y="86" width="20" height="12" rx="3" fill={S.green} stroke={S.ink} strokeWidth="3" />
  </svg>
);

// ------------------------------------------------------------------ walls + trace
export const Walls: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const trace = at(b, 3) >= 0;
  const title = trace ? '⑥ 运行轨迹' : '⑤ 围墙，不是许愿';
  const tkey = trace ? 3 : 0;
  const wallDrop = ease(at(b, 1), 0, 12);
  const bump = at(b, 1) >= 0 ? Math.max(0, 1 - Math.abs(at(b, 1) - 22) / 8) : 0;
  return (
    <Stage dark shake={{dx: bump * 6, dy: 0}}>
      <Title y={405} size={76} anim={slap(at(b, tkey), 0, -1.5)}>
        {title}
      </Title>
      {span(b, 0, 2) && (
        <>
          <Pin x={800} y={830} r={26} anim={slap(at(b, 0), 0, 3)}>
            <FolderCard name="migrations/" locked={at(b, 1) >= 0} />
          </Pin>
          <ClawdAt x={lerp(260, 380, ease(at(b, 0), 30, 70)) - bump * 30} y={860} s={220} pose={{arms: 'one-up', eyes: 'right'}} anim={slap(at(b, 0), 10, -3)} />
          <Pin x={330} y={600} anim={fade(slap(at(b, 0), 20, -6), out(b, 1) * 0.6 + 0.4)}>
            <div style={{width: 360, background: S.lemon, border: `5px solid ${S.ink}`, padding: '18px 20px', transform: 'rotate(-3deg)', position: 'relative'}}>
              <Tx size={34} style={{whiteSpace: 'normal', display: 'block'}}>
                请不要碰 migrations/
              </Tx>
              <Tx size={26} w={800} style={{display: 'block', marginTop: 8, opacity: 0.7}}>
                —— 一句愿望
              </Tx>
              {at(b, 1) >= 0 && <Strike p={ease(at(b, 1), 30, 44)} />}
            </div>
          </Pin>
          {at(b, 1) >= 0 && (
            <At x={590} y={lerp(560, 860, wallDrop)}>
              <Wall w={110} h={380} />
            </At>
          )}
          {span(b, 1, 2) && (
            <>
              <TagP x={540} y={1150} bg={S.yellow} size={38} anim={slap(at(b, 1), 26, -2)}>
                根本没这个权限 = 围墙
              </TagP>
              <TagP x={540} y={1280} bg={S.white} size={32} anim={slap(at(b, 1), 50, 1)}>
                放不放行：模型之外的规则说了算
              </TagP>
            </>
          )}
        </>
      )}
      {span(b, 2, 3) && (
        <>
          {['定计划', '批风险', '执行副作用'].map((t, i) => (
            <PillP key={t} x={540} y={640 + i * 130} bg={[S.sky, S.lemon, S.peach][i]} size={44} anim={slap(at(b, 2), i * 8, [-2, 1, -1][i])}>
              {t}
            </PillP>
          ))}
          <ClawdAt x={540} y={1090} s={220} pose={{arms: 'up', eyes: 'open'}} anim={slap(at(b, 2), 24, 0)} />
          <At x={540} y={830}>
            <div style={{opacity: 0.8 * ease(at(b, 2), 50, 56)}}>
              <svg width={560} height={480} viewBox="0 0 560 480">
                <line x1="40" y1="40" x2="520" y2="440" stroke={S.tomato} strokeWidth="18" strokeLinecap="round" />
                <line x1="520" y1="40" x2="40" y2="440" stroke={S.tomato} strokeWidth="18" strokeLinecap="round" />
              </svg>
            </div>
          </At>
          <TagP x={540} y={1280} bg={S.white} size={34} anim={slap(at(b, 2), 60, 1)}>
            别让同一个系统包办这三件事
          </TagP>
        </>
      )}
      {trace && (
        <>
          <Pin x={span(b, 4) ? 380 : 540} y={span(b, 4) ? 780 : 820} r={26} anim={slap(at(b, 3), 0, -1)}>
            <CodeCard
              name="trace · run #42（示意）"
              w={span(b, 4) ? 540 : 820}
              size={span(b, 4) ? 24 : 32}
              lines={[
                'context  AGENTS.md, docs/auth.md',
                'tools    read×12  test×3',
                'diff     auth/reset.py  +6 −2',
                'tests    3 次运行',
                'retries  2',
                {t: 'cost     $0.38', c: '#C2410C'},
              ]}
              show={Math.floor(clamp(at(b, 3) / 50) * 6 + 0.999)}
            />
          </Pin>
          {span(b, 3, 4) && (
            <>
              <Pin x={860} y={1130} anim={slap(at(b, 3), 30, 6)}>
                <Clock s={140} t={clamp(at(b, 3) / 80) * 0.4} />
              </Pin>
              <TagP x={500} y={1160} bg={S.yellow} size={38} anim={slap(at(b, 3), 40, -2)}>
                五分钟能读完
              </TagP>
            </>
          )}
          {span(b, 4) && (
            <>
              <Pin x={800} y={680} anim={slap(at(b, 4), 0, 6)}>
                <Question s={150} />
              </Pin>
              <TagP x={800} y={830} bg={S.white} size={32} anim={slap(at(b, 4), 10, 2)}>
                没轨迹：一团谜
              </TagP>
              <Arr x1={590} y1={980} x2={760} y2={1110} p={ease(at(b, 4), 30, 46)} color={S.yellow} w={9} bend={-0.2} />
              <TagP x={720} y={1180} bg={S.green} color="#fff" size={34} anim={slap(at(b, 4), 40, -2)}>
                下一次修复的输入
              </TagP>
            </>
          )}
        </>
      )}
    </Stage>
  );
};
const FolderCard: React.FC<{name: string; locked: boolean}> = ({name, locked}) => (
  <div style={{width: 300, height: 230, position: 'relative'}}>
    <svg width={300} height={230} viewBox="0 0 300 230" style={{position: 'absolute', inset: 0}}>
      <path d="M10 40 Q10 22 28 22 H110 L136 46 H272 Q290 46 290 64 V206 Q290 222 272 222 H28 Q10 222 10 206 Z" fill={S.lemon} stroke={S.ink} strokeWidth="7" strokeLinejoin="round" />
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}>
      <span style={{fontFamily: FONT_MONO, fontWeight: 900, fontSize: 32, color: S.ink}}>{name}</span>
    </div>
    {locked && (
      <div style={{position: 'absolute', right: -20, bottom: -30}}>
        <Lock s={96} bg={S.tomato} />
      </div>
    )}
  </div>
);

// ------------------------------------------------------------------ every rule twice + aging
export const Twice: React.FC = () => {
  const b = useBeats();
  const f = useCurrentFrame();
  const aging = at(b, 3) >= 0;
  const title = span(b, 4) ? '老化检查' : aging ? 'Harness 也会老化' : '重要规则写两遍';
  const tkey = span(b, 4) ? 4 : aging ? 3 : 0;
  return (
    <Stage>
      <Title y={405} size={76} anim={slap(at(b, tkey), 0, -1.5)}>
        {title}
      </Title>
      {span(b, 0, 3) && (
        <>
          <Pin x={540} y={span(b, 2) ? 590 : 660} r={26} anim={slap(at(b, 0), 0, -1.5)}>
            <div style={{position: 'relative'}}>
              <CodeCard name="AGENTS.md · 指南" w={860} size={34} lines={['界面代码绝不能直接查询数据库']} />
              <div style={{position: 'absolute', right: 18, top: 12}}>
                <Pill bg={S.sky} size={26}>
                  给 Agent 看
                </Pill>
              </div>
            </div>
          </Pin>
          {at(b, 1) >= 0 && (
            <Pin x={540} y={span(b, 2) ? 820 : 960} r={26} anim={slap(at(b, 1), 0, 1)}>
              <div style={{position: 'relative'}}>
                <CodeCard
                  name="CI · 检查"
                  dark
                  w={860}
                  size={32}
                  lines={['if src/ui/** imports src/db/**', at(b, 1) > 40 ? {t: '✗ Lint 失败，合并被拦下', c: '#FF8A80'} : ' ']}
                />
                <div style={{position: 'absolute', right: 18, top: 12}}>
                  <Pill bg={S.yellow} size={26}>
                    没法讨价还价
                  </Pill>
                </div>
              </div>
            </Pin>
          )}
          {span(b, 1, 2) && (
            <TagP x={540} y={1230} bg={S.white} size={34} anim={slap(at(b, 1), 30, 1)}>
              一遍讲道理，一遍兜底线
            </TagP>
          )}
          {span(b, 2, 3) && (
            <>
              <Pin x={540} y={1070} r={36} anim={slap(at(b, 2), 30, -2)}>
                <BigNum n={fmt(count(at(b, 2), 34, 70, 1500))} unit="个 PR" size={110} />
              </Pin>
              <TagP x={540} y={1230} bg={S.green} color="#fff" size={38} anim={slap(at(b, 2), 60, 1)}>
                零手写代码 · OpenAI 的一支团队
              </TagP>
            </>
          )}
        </>
      )}
      {span(b, 3, 4) && (
        <>
          {['Hook', 'Skill', '规则', '检查项', '规则'].map((t, i) => {
            const old = ease(at(b, 3), 50 + i * 5, 70 + i * 5);
            return (
              <PillP key={i} x={200 + (i % 3) * 340} y={640 + Math.floor(i / 3) * 150 + (i % 2) * 30} bg={old > 0.5 ? '#E8DCC0' : S.lilac} size={38} anim={slap(at(b, 3), i * 6, (i % 3) - 1)}>
                {t}
              </PillP>
            );
          })}
          <CardP x={540} y={1060} w={820} h={200} bg="#fff" r={30} anim={slap(at(b, 3), 30, 1)}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 24}}>
              <Pill bg={S.grey} size={36}>
                旧模型的短板
              </Pill>
              <Tx size={50}>→</Tx>
              <Pill bg={S.lemon} size={36}>
                新模型
              </Pill>
            </div>
          </CardP>
          <TagP x={540} y={1250} bg={S.white} size={32} anim={slap(at(b, 3), 60, -1)}>
            每条规则都是押注，换代就得重新核对
          </TagP>
        </>
      )}
      {span(b, 4) && <AgingFlow t0={at(b, 4)} />}
    </Stage>
  );
};
const AgingFlow: React.FC<{t0: number}> = ({t0}) => (
  <>
    {['开分支', '删掉一条', '重跑测试任务'].map((t, i) => (
      <React.Fragment key={t}>
        <PillP x={540} y={570 + i * 140} bg={[S.sky, S.peach, S.lemon][i]} size={42} anim={slap(t0, i * 12, [-1, 1, -1][i])}>
          {t}
        </PillP>
        {i < 2 && <Arr x1={540} y1={612 + i * 140} x2={540} y2={668 + i * 140} p={ease(t0, 8 + i * 12, 16 + i * 12)} w={7} />}
      </React.Fragment>
    ))}
    <Arr x1={480} y1={900} x2={300} y2={1010} p={ease(t0, 40, 54)} w={7} bend={0.15} />
    <Arr x1={600} y1={900} x2={780} y2={1010} p={ease(t0, 44, 58)} w={7} bend={-0.15} />
    <CardP x={290} y={1120} w={400} h={190} bg={S.mint} r={28} anim={slap(t0, 54, -2)}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%'}}>
        <Tx size={36}>持平或更好</Tx>
        <Tx size={48} color="#178A43">
          → 删掉
        </Tx>
      </div>
    </CardP>
    <CardP x={790} y={1120} w={400} h={190} bg={S.lemon} r={28} anim={slap(t0, 62, 2)}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%'}}>
        <Tx size={36}>变差了</Tx>
        <Tx size={40}>→ 留下，写清原因</Tx>
      </div>
    </CardP>
  </>
);
