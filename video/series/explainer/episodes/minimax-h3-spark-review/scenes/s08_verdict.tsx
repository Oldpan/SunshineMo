// Scene 8: s08_verdict (4 beats: b[0]..b[3], hold: 0.8) · ProdStage16 + IrisClose finale.
// v2 streamlined focus: 3 bold Pillar Verdict Cards side-by-side ("显存 / 速度 / 效果")
//   b[0]: Scene header "330 张实测 · 三条干货结论" + 3 waiting pillar slots
//   b[1]: Card 01 显存与内存 ("128G 统一内存 · 高负载 MemAvailable 最低剩 23.2 GiB · 0 OOM") + "稳" stamp
//   b[2]: Card 02 跑的速度 ("2K ~19.5s · 4K ~115s (5.8×) · 四图 4K 455.9s") + "慢" stamp
//   b[3]: Card 03 生图与编辑效果 ("风景光影/换装能打 · 升4K换脸 · 多图易丢主角") + "慎" stamp + honesty ribbon + IrisClose
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {
  A,
  Abs,
  Chip,
  ComicWipeIn,
  FONT_MONO,
  FONT_NUM,
  FONT_ZH,
  IrisClose,
  PAL,
  ProdCard,
  ProdStage16,
  prog,
  rise,
  SceneHead16,
  SrcCaption16,
  StampSlam,
  subStart,
  useBeats,
  useImpactShake,
  useScene,
} from './vfx';

export const S08Verdict: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();

  // Impact micro-shakes synced to the 3 Pillar StampSlam badges landing on b1..b3
  const sh = useImpactShake([subStart(scene, 1, 0), subStart(scene, 2, 0), subStart(scene, 3, 0)], 7);

  // Sub-beat triggers inside b3
  const flawLitF = frame - subStart(scene, 3, 1);
  const outroLitF = frame - subStart(scene, 3, 2);

  // Card states: wait -> lit -> done (all stay readable on b3 wrap-up)
  const st1: 'wait' | 'lit' | 'done' = b[1] < 0 ? 'wait' : b[2] >= 0 && b[3] < 0 ? 'done' : 'lit';
  const st2: 'wait' | 'lit' | 'done' = b[2] < 0 ? 'wait' : 'lit';
  const st3: 'wait' | 'lit' | 'done' = b[3] < 0 ? 'wait' : 'lit';

  return (
    <AbsoluteFill style={{background: PAL.cream, overflow: 'hidden'}}>
      <ProdStage16 chapter={7} shake={sh} accent={PAL.terracotta}>
        <SceneHead16
          eyebrow="EPISODE 08 · FINAL VERDICT & AUDIT BOUNDARY"
          size={46}
          title={
            <>
              330 张实测复盘：<A>三条干货结论</A>
            </>
          }
          sub="DGX Spark 本地部署 MiniMax H3-Image (在线 FP8)"
          right={
            <Chip tone="ink" size={22}>
              330/330 零崩溃
            </Chip>
          }
        />

        {/* ---------------- Card 01 (x=88, w=558): 显存与内存 ---------------- */}
        <ProdCard x={88} y={212} w={558} h={504} f={b[1] < 0 ? frame : b[1]} state={st1} accent={PAL.green}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <span style={{width: 42, height: 42, borderRadius: 10, background: PAL.green, color: '#fff', fontFamily: FONT_MONO, fontSize: 21, fontWeight: 900, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
              01
            </span>
            <div>
              <div style={{fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: PAL.green}}>MEMORY · 显存与内存</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: PAL.ink}}>胃口不小但极稳</div>
            </div>
          </div>

          <div style={{marginTop: 22, padding: '16px 20px', borderRadius: 12, background: '#EFF9F3', border: '1.5px solid #B7E4C7'}}>
            <div style={{fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, color: PAL.green}}>DGX SPARK UNIFIED MEMORY</div>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 4}}>
              <span style={{fontFamily: FONT_NUM, fontSize: 52, fontWeight: 900, color: PAL.ink}}>128 GB</span>
              <span style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 700, color: PAL.sub}}>CPU+GPU 统一内存池</span>
            </div>
          </div>

          <div style={{marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10}}>
            <div style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 800, color: PAL.ink}}>
              • 高负载 MemAvailable 最低剩 <span style={{color: PAL.terracotta}}>23.2 GiB</span>
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 600, color: PAL.sub}}>
              • r3 英文轮最低余 35.273 GiB · 整机约占八成
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 600, color: PAL.sub}}>
              • 通宵 330 张零重启、0 OOM 崩溃
            </div>
          </div>

          <div style={{marginTop: 22, padding: '12px 16px', borderRadius: 10, background: '#F6F3EC', fontFamily: FONT_ZH, fontSize: 22, fontWeight: 800, color: PAL.ink}}>
            结论：普通小显存显卡很难直接硬扛
          </div>
        </ProdCard>

        {b[1] < 0 && (
          <Abs x={116} y={405} w={500} style={{pointerEvents: 'none'}}>
            <div style={{fontFamily: FONT_ZH, fontSize: 52, fontWeight: 900, color: 'rgba(27,27,27,0.18)'}}>01 · 显存水位</div>
            <div style={{fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: 'rgba(27,27,27,0.28)', marginTop: 8}}>PENDING REVIEW...</div>
          </Abs>
        )}
        <StampSlam x={576} y={282} f={b[1] - 8} text="稳" tone="green" size={50} rot={-8} />

        {/* ---------------- Card 02 (x=681, w=558): 跑的速度 ---------------- */}
        <ProdCard x={681} y={212} w={558} h={504} f={b[2] < 0 ? frame : b[2]} state={st2} accent={PAL.blue}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <span style={{width: 42, height: 42, borderRadius: 10, background: PAL.blue, color: '#fff', fontFamily: FONT_MONO, fontSize: 21, fontWeight: 900, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
              02
            </span>
            <div>
              <div style={{fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: PAL.blue}}>LATENCY · 跑的速度</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: PAL.ink}}>2K 爽快，4K 煎熬</div>
            </div>
          </div>

          <div style={{marginTop: 22, padding: '16px 20px', borderRadius: 12, background: '#EFF4FD', border: '1.5px solid #C6D8FA'}}>
            <div style={{fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, color: PAL.blue}}>4K VS 2K STEP-UP RATIO</div>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 4}}>
              <span style={{fontFamily: FONT_NUM, fontSize: 52, fontWeight: 900, color: PAL.blue}}>5.8×</span>
              <span style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 700, color: PAL.ink}}>2K ~19.5s vs 4K ~115s</span>
            </div>
          </div>

          <div style={{marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10}}>
            <div style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 800, color: PAL.ink}}>
              • 单图编辑：2K 72–73.4s · 4K 209–210s
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 800, color: PAL.ink}}>
              • 4 图 4K 多参考：<span style={{color: PAL.red}}>均值 455.9s (~7.6 分钟)</span>
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 600, color: PAL.sub}}>
              • 2K 刷两条消息出图，4K 必须挂机跑批
            </div>
          </div>

          <div style={{marginTop: 22, padding: '12px 16px', borderRadius: 10, background: '#F6F3EC', fontFamily: FONT_ZH, fontSize: 22, fontWeight: 800, color: PAL.ink}}>
            结论：日常抽卡先拿 2K 低清探路
          </div>
        </ProdCard>

        {b[2] < 0 && (
          <Abs x={709} y={405} w={500} style={{pointerEvents: 'none'}}>
            <div style={{fontFamily: FONT_ZH, fontSize: 52, fontWeight: 900, color: 'rgba(27,27,27,0.18)'}}>02 · 跑的速度</div>
            <div style={{fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: 'rgba(27,27,27,0.28)', marginTop: 8}}>PENDING REVIEW...</div>
          </Abs>
        )}
        <StampSlam x={1169} y={282} f={b[2] - 8} text="慢" tone="blue" size={50} rot={7} />

        {/* ---------------- Card 03 (x=1274, w=558): 生图与编辑效果 ---------------- */}
        <ProdCard x={1274} y={212} w={558} h={504} f={b[3] < 0 ? frame : b[3]} state={st3} accent={PAL.red}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <span style={{width: 42, height: 42, borderRadius: 10, background: PAL.red, color: '#fff', fontFamily: FONT_MONO, fontSize: 21, fontWeight: 900, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
              03
            </span>
            <div>
              <div style={{fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: PAL.red}}>QUALITY · 生图与编辑</div>
              <div style={{fontFamily: FONT_ZH, fontSize: 28, fontWeight: 900, color: PAL.ink}}>底子强但有边界</div>
            </div>
          </div>

          <div style={{marginTop: 20, padding: '14px 18px', borderRadius: 12, background: '#EFF9F3', border: '1.5px solid #B7E4C7'}}>
            <div style={{fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, color: PAL.green}}>STRENGTHS · 真香区 ✓</div>
            <div style={{fontFamily: FONT_ZH, fontSize: 22, fontWeight: 800, color: PAL.ink, marginTop: 6, lineHeight: 1.45}}>
              光影风景、人像质感与常规换装换光都很能打，中英画质处于同一梯队。
            </div>
          </div>

          <div
            style={{
              marginTop: 14,
              padding: '14px 18px',
              borderRadius: 12,
              background: '#FDF1EF',
              border: `1.5px solid ${flawLitF >= 0 ? '#F2B8B0' : '#EFECE5'}`,
              opacity: flawLitF >= 0 ? prog(flawLitF, 12) : 0.45,
            }}
          >
            <div style={{fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, color: PAL.red}}>LIMITS · 踩坑边界 ⚠</div>
            <div style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 700, color: PAL.ink, marginTop: 6, lineHeight: 1.5}}>
              • 同种子升 4K 会换脸 / 翻面
              <br />
              • 复杂多图易丢主角 · 删物偶留钉子户
            </div>
          </div>
        </ProdCard>

        {b[3] < 0 && (
          <Abs x={1302} y={405} w={500} style={{pointerEvents: 'none'}}>
            <div style={{fontFamily: FONT_ZH, fontSize: 52, fontWeight: 900, color: 'rgba(27,27,27,0.18)'}}>03 · 实测效果</div>
            <div style={{fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: 'rgba(27,27,27,0.28)', marginTop: 8}}>PENDING REVIEW...</div>
          </Abs>
        )}
        <StampSlam x={1762} y={282} f={b[3] - 8} text="慎" tone="red" size={50} rot={-7} />

        {/* ---------------- Bottom Slim Honesty Ribbon & Sign-off (illuminates at b3 sub 2) ---------------- */}
        <div
          style={{
            position: 'absolute',
            left: 88,
            top: 738,
            width: 1744,
            height: 128,
            background: '#1B1A18',
            border: `2.5px solid ${outroLitF >= 0 ? '#FFB870' : '#3A3632'}`,
            borderRadius: 16,
            padding: '18px 28px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
            opacity: outroLitF >= 0 ? 1 : 0.38,
          }}
        >
          <div style={{flex: 1}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <span style={{background: '#FFB870', color: '#1B1A18', fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, padding: '3px 10px', borderRadius: 6}}>
                HONEST AUDIT · 客观边界
              </span>
              <span style={{fontFamily: FONT_ZH, fontSize: 21, fontWeight: 800, color: '#FFB870'}}>
                本轮为验收对照，非自动化量化跑分
              </span>
            </div>
            <div style={{fontFamily: FONT_ZH, fontSize: 24, fontWeight: 700, color: '#F5F2EA', marginTop: 10}}>
              注：招牌文字未做逐张核查，实看街景店铺招牌大多偏装饰性拟形伪字。
            </div>
          </div>

          {outroLitF >= 0 && (
            <div
              style={{
                flex: 'none',
                background: PAL.terracotta,
                borderRadius: 12,
                padding: '14px 26px',
                textAlign: 'center',
                ...rise(outroLitF, 12),
              }}
            >
              <div style={{fontFamily: FONT_ZH, fontSize: 27, fontWeight: 900, color: '#FFFFFF'}}>
                摸清三点再上手 · 下期见！
              </div>
              <div style={{fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: 'rgba(255,255,255,0.85)', marginTop: 2}}>
                显存 · 速度 · 效果 | DGX SPARK FP8
              </div>
            </div>
          )}
        </div>

        <SrcCaption16>
          唯一事实来源：Notion 实测归档 r3 &amp; r5-cn · 330/330 张双轮实测 · 32 张精选本地核查
        </SrcCaption16>
      </ProdStage16>

      <ComicWipeIn bg={PAL.cream} accent={PAL.terracotta} />
      <IrisClose closeDur={30} />
    </AbsoluteFill>
  );
};
