// Scene 3: s03_gallery (5 beats: b[0]..b[4], v2 streamlined) · GalleryStage16.
// Showcases top T2I works & comedic catch with verbatim Prompts:
// b0 Genshin 4K, b1 GTA 2K full showcase (20.58s), b2 Badminton 2K EN vs 4K CN shuttle-vs-ball LoupeZoom,
// b3 Li River + Zhangjiajie 4K landscapes, b4 Gothic Cathedral Tyndall beams.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  FilmSlideOut,
  FONT_MONO,
  FONT_SERIF,
  FONT_ZH,
  GalleryStage16,
  GreaseCircle,
  LoupeZoom,
  MediaFrame16,
  PAL,
  prog,
  PromptTyper,
  rise,
  SceneHead16,
  ShutterFlashIn,
  SrcCaption16,
  StampSlam,
  subStart,
  useBeats,
  useImpactShake,
  useScene,
  useSerif,
} from './vfx';
import imgGenshin from './figs/r5cn_t2i_001.jpg';
import imgGta from './figs/r5cn_t2i_002.jpg';
import imgShuttleOk from './figs/r3_t2i_006.jpg';
import imgShuttleBall from './figs/r5cn_t2i_012.jpg';
import imgLiRiver from './figs/r3_t2i_003.jpg';
import imgZhangjiajie from './figs/r5cn_t2i_018.jpg';
import imgCathedral from './figs/r5cn_t2i_022.jpg';

const Placard16: React.FC<{
  x: number;
  y: number;
  w: number;
  title: string;
  sub: string;
  tags?: string[];
  f: number;
  hi?: boolean;
}> = ({x, y, w, title, sub, tags = [], f, hi = false}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      background: hi ? PAL.goldHi : PAL.galleryCard,
      color: '#161412',
      padding: '18px 24px',
      borderRadius: 6,
      boxShadow: '0 16px 40px rgba(0,0,0,0.55)',
      boxSizing: 'border-box',
      ...rise(f, 0, 18),
    }}
  >
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12}}>
      <span style={{fontFamily: FONT_SERIF, fontSize: 34, fontWeight: 900, color: '#161412'}}>{title}</span>
      <div style={{display: 'flex', gap: 8}}>
        {tags.map((t) => (
          <span
            key={t}
            style={{
              background: '#161412',
              color: PAL.goldHi,
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 800,
              padding: '4px 12px',
              borderRadius: 6,
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
    <div style={{fontFamily: FONT_ZH, fontSize: 23, fontWeight: 700, color: '#4A433B', marginTop: 8, lineHeight: 1.4}}>
      {sub}
    </div>
  </div>
);

export const S03Gallery: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = useScene();
  const b = useBeats();
  useSerif();

  // Impact micro-shakes synced to Badminton "圆白球和偏网球拍" (b2 sub 2) & Cathedral reveal (b4 sub 1)
  const sh = useImpactShake([subStart(scene, 2, 2), subStart(scene, 4, 1)], 8);

  const m0 = b[1] < 0; // Genshin 4K
  const m1 = b[1] >= 0 && b[2] < 0; // GTA 2K
  const m2 = b[2] >= 0 && b[3] < 0; // Badminton 2K EN vs 4K CN
  const m3 = b[3] >= 0 && b[4] < 0; // Li River + Zhangjiajie
  const m4 = b[4] >= 0; // Cathedral Tyndall beams

  return (
    <GalleryStage16 chapter={2} shake={sh} spotX={m0 || m4 ? 480 : 960}>
      <ShutterFlashIn dur={10} color="#161412" />

      <SceneHead16
        dark
        accent={PAL.goldHi}
        eyebrow="EXHIBITION 03 · TEXT-TO-IMAGE GALLERY"
        title={
          <>
            真香画质实拍：<span style={{color: PAL.goldHi}}>光影构图确实能打</span>
          </>
        }
        sub="真实出图 + 原文 Prompt 逐帧验货（纯视觉实测）"
        right={
          <span
            style={{
              border: `2px solid ${PAL.gold}`,
              background: 'rgba(233,201,135,0.12)',
              color: PAL.goldHi,
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 800,
              padding: '6px 16px',
              borderRadius: 999,
            }}
          >
            r3 &amp; r5-cn 精选样张
          </span>
        }
      />

      {/* ---------------- Beat 0: Genshin 4K (1:1 square, grounded from frame 0) ---------------- */}
      {m0 && (
        <div>
          <MediaFrame16
            x={88}
            y={196}
            w={676}
            h={676}
            src={imgGenshin}
            f={Math.max(0, frame)}
            variant="gallery"
            badge="4K · 117.56s"
            badgeColor={PAL.goldHi}
          />
          <Placard16
            x={794}
            y={196}
            w={1038}
            f={Math.max(0, frame)}
            hi
            title="原神风闪卡悬崖 · r5cn_t2i_001"
            sub="悬崖石台、薄荷绿风之符文、红灯笼拱桥与夕阳轮廓光，人物与景深纵深都很像样。"
            tags={['4096×4096', 'seed 31001', '中文 Prompt']}
          />
          <PromptTyper
            x={794}
            y={374}
            w={1038}
            h={396}
            f={Math.max(0, b[0])}
            lang="CN VERBATIM"
            title="r5-cn 中文完整提示词节选"
            tags={['UI-free', '赛璐璐色块', '35mm 电影感']}
            tone="dark"
            accent={PAL.goldHi}
            cps={75}
            fontSize={25}
            prompt="采用《原神》闪卡插画风格，描绘原创旅行者站在石林港湾上方的悬崖平台上。深青色头发高束短马尾，镶金线浅色斗篷，左手旁悬浮薄荷绿光风元素触媒法球，右手迸发薄荷绿与金色风之符文；中景拱桥挂红灯笼，背景喀斯特山峰融入桃紫色夕空，右上角碧玉宫殿与仙鹤。"
          />
          <div style={{position: 'absolute', left: 794, top: 790, width: 1038, display: 'flex', gap: 14, ...rise(Math.max(0, b[0]), 12, 14)}}>
            {['悬崖石台指南针 ✓', '薄荷绿风符文 ✓', '夕阳暖金轮廓光 ✓'].map((pill) => (
              <div
                key={pill}
                style={{
                  flex: 1,
                  background: 'rgba(233,201,135,0.14)',
                  border: `2px solid ${PAL.gold}`,
                  borderRadius: 10,
                  padding: '14px 18px',
                  fontFamily: FONT_ZH,
                  fontSize: 24,
                  fontWeight: 800,
                  color: PAL.goldHi,
                  textAlign: 'center',
                }}
              >
                {pill}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ---------------- Beat 1: GTA 2K Full Showcase (20.58s, clean & crisp) ---------------- */}
      {m1 && (
        <div style={{opacity: prog(b[1], 10)}}>
          <MediaFrame16
            x={88}
            y={196}
            w={1120}
            h={634}
            src={imgGta}
            f={b[1]}
            variant="gallery"
            badge="2K · 20.58s"
            badgeColor={PAL.goldHi}
            caption="r5cn_t2i_002 (2720×1536) · 紫色低趴跑车 + 湿滑路面 + 水洼霓虹倒影"
          />

          <Placard16
            x={1232}
            y={196}
            w={600}
            f={b[1]}
            hi
            title="GTA 午夜紫夜赛 · 2K"
            sub="只跑了 20.58 秒！金属午夜紫宽体跑车、底盘洋红霓虹灯与湿滑沥青水洼倒影一步到位。"
            tags={['2720×1536', '20.58s']}
          />

          <PromptTyper
            x={1232}
            y={394}
            w={600}
            h={436}
            f={b[1] - 4}
            lang="CN VERBATIM"
            title="r5-cn 中文 Prompt 节选"
            tags={['PBR 材质', '霓虹倒影', '35mm 镜头']}
            tone="dark"
            accent={PAL.goldHi}
            cps={72}
            fontSize={24}
            prompt="湿漉漉的市中心林荫大道上的夜间街头赛车。金属午夜紫色低趴宽体跑车呈四分之三后视角度，霓虹底盘灯在沥青路面投下洋红色光；水洼清晰倒映洋红店铺招牌、青色竖牌与黄色出租车顶灯，右下角压扁汽水罐。"
          />

          <StampSlam x={1108} y={760} f={frame - subStart(scene, 1, 1) + 4} text="20.58s 一步到位!" tone="gold" rot={-6} size={28} />
        </div>
      )}

      {/* ---------------- Beat 2: Badminton 2K EN (Shuttle) vs 4K CN (Ball + Tennis Racket) ---------------- */}
      {m2 && (
        <div style={{opacity: prog(b[2], 10)}}>
          <div style={{position: 'absolute', left: 88, top: 196, width: 382, height: 678}}>
            <LoupeZoom
              x={0}
              y={0}
              w={382}
              h={678}
              src={imgShuttleOk}
              imgW={1536}
              imgH={2720}
              focusX={0.74}
              focusY={0.055}
              zoom={2.6}
              p={prog(frame - subStart(scene, 2, 1), 16)}
              lensX={116}
              lensY={210}
              lensSize={170}
              accent="#3FB950"
              label="带羽羽毛球 ✓"
            />
            <div
              style={{
                position: 'absolute',
                left: 14,
                bottom: 14,
                background: 'rgba(12,11,10,0.88)',
                border: '2px solid #3FB950',
                color: '#3FB950',
                padding: '6px 14px',
                borderRadius: 8,
                fontFamily: FONT_ZH,
                fontSize: 21,
                fontWeight: 900,
              }}
            >
              英文 2K (r3_t2i_006 · 20.4s)
            </div>
          </div>

          <div style={{position: 'absolute', left: 496, top: 196, width: 382, height: 678}}>
            <LoupeZoom
              x={0}
              y={0}
              w={382}
              h={678}
              src={imgShuttleBall}
              imgW={3072}
              imgH={5472}
              focusX={0.485}
              focusY={0.055}
              zoom={2.6}
              p={prog(frame - subStart(scene, 2, 2), 16)}
              lensX={262}
              lensY={210}
              lensSize={170}
              accent="#FF5A3C"
              label="圆白球 ✗"
            />
            <div
              style={{
                position: 'absolute',
                left: 14,
                bottom: 14,
                background: 'rgba(12,11,10,0.88)',
                border: '2px solid #FF5A3C',
                color: '#FF8A7A',
                padding: '6px 14px',
                borderRadius: 8,
                fontFamily: FONT_ZH,
                fontSize: 21,
                fontWeight: 900,
              }}
            >
              中文 4K (r5cn_t2i_012 · 117.35s)
            </div>
          </div>

          <Placard16
            x={908}
            y={196}
            w={924}
            f={b[2]}
            hi
            title="运动抓拍节目效果：同种子羽毛球串台"
            sub="同样 seed=31006，英文 2K 准确画出带羽毛的羽毛球与细杆羽拍；中文 4K 却掏出一颗圆白球和偏网球拍！"
            tags={['seed 31006', '2K vs 4K']}
          />

          <PromptTyper
            x={908}
            y={390}
            w={924}
            h={272}
            f={b[2] - 6}
            lang="CN / EN PROMPT"
            title="Prompt 明写「白色羽毛球 / white shuttle」"
            tags={['室外羽毛球场', '1/1000s 冻结']}
            tone="dark"
            accent="#FFD23F"
            cps={70}
            fontSize={24}
            prompt="右臂完全伸过头顶，挥着一支碳素球拍击向右上方的<白色羽毛球>……背景铁丝网围栏、一排银杏树和红砖体育馆。英文原版：<white shuttle> in the upper right."
          />

          <div
            style={{
              position: 'absolute',
              left: 908,
              top: 686,
              width: 924,
              height: 188,
              background: '#1F1815',
              border: '3px solid #FF5A3C',
              borderRadius: 12,
              padding: '22px 26px',
              paddingRight: 230,
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              ...rise(b[2], 8, 14),
            }}
          >
            <div>
              <div style={{fontFamily: FONT_ZH, fontSize: 30, fontWeight: 900, color: '#FFFFFF'}}>
                腾空姿势与夕阳发丝质感极好
              </div>
              <div style={{fontFamily: FONT_ZH, fontSize: 23, fontWeight: 600, color: '#FFB49E', marginTop: 8}}>
                但中文 4K 球形与拍框退化成圆白球 + 偏网球拍
              </div>
            </div>
          </div>
          <StampSlam x={1690} y={778} f={frame - subStart(scene, 2, 2) + 4} text="羽球变网球?!" tone="red" rot={-8} size={32} />
        </div>
      )}

      {/* ---------------- Beat 3: Landscapes (Li River + Zhangjiajie) ---------------- */}
      {m3 && (
        <div style={{opacity: prog(b[3], 10)}}>
          <MediaFrame16
            x={88}
            y={198}
            w={856}
            h={482}
            src={imgLiRiver}
            f={b[3]}
            variant="gallery"
            badge="4K · 115.0s"
          />
          <MediaFrame16
            x={976}
            y={198}
            w={856}
            h={482}
            src={imgZhangjiajie}
            f={b[3] - 8}
            variant="gallery"
            badge="4K · 114.92s"
          />
          <GreaseCircle
            cx={1112}
            cy={484}
            rx={46}
            ry={40}
            f={frame - subStart(scene, 3, 1) + 4}
            color={PAL.goldHi}
            label="小观景台作比例尺"
            labelPos="right"
          />

          <Placard16
            x={88}
            y={698}
            w={856}
            f={b[3]}
            title="桂林漓江水雾渔村 · r3_t2i_003"
            sub="碧绿江水、收篷竹筏、站尾船夫、中景白鹭与右岸白墙黛瓦渔村，克制耐看。"
            tags={['5472×3072', '70mm f/8']}
          />
          <Placard16
            x={976}
            y={698}
            w={856}
            f={b[3] - 10}
            title="张家界日出云海 · r5cn_t2i_018"
            sub="石英砂岩峰林从云海升起，东侧暖金轮廓光，左下石柱还稳稳立出观景台双人。"
            tags={['5472×3072', '中文 Prompt']}
          />
        </div>
      )}

      {/* ---------------- Beat 4: Gothic Cathedral Tyndall Beams ---------------- */}
      {m4 && (
        <div style={{opacity: prog(b[4], 10)}}>
          <MediaFrame16
            x={116}
            y={196}
            w={382}
            h={678}
            src={imgCathedral}
            f={b[4]}
            variant="gallery"
            badge="4K · 114.64s"
            badgeColor={PAL.goldHi}
          />

          <Placard16
            x={538}
            y={196}
            w={1294}
            f={b[4]}
            hi
            title="全场最惊艳 · 哥特教堂丁达尔光束"
            sub="没有正面补光、彩窗为唯一主光：金、粉、绿三道体积光穿尘落到石板上成拉长菱形光斑。"
            tags={['r5cn_t2i_022', '114.64s', '中文 4K']}
          />

          <div style={{position: 'absolute', left: 538, top: 382, width: 1294, display: 'flex', gap: 18, ...rise(b[4], 6, 14)}}>
            {[
              {name: '金色光束', c: '#F6C85F', note: '左一高窗透射 · 地板最亮菱形光斑'},
              {name: '玫瑰粉光束', c: '#E9818E', note: '中窗透射 · 落入中殿长椅背'},
              {name: '青绿光束', c: '#4DC49C', note: '右侧细绿体积光 · 扫过远端剪影'},
            ].map((beam) => (
              <div
                key={beam.name}
                style={{
                  flex: 1,
                  background: '#1C1915',
                  border: `2.5px solid ${beam.c}`,
                  borderRadius: 12,
                  padding: '16px 20px',
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                  <span style={{width: 18, height: 18, borderRadius: 9, background: beam.c, boxShadow: `0 0 12px ${beam.c}`}} />
                  <span style={{fontFamily: FONT_ZH, fontSize: 26, fontWeight: 900, color: beam.c}}>{beam.name}</span>
                </div>
                <div style={{fontFamily: FONT_ZH, fontSize: 20, fontWeight: 600, color: PAL.galleryCard, marginTop: 8}}>
                  {beam.note}
                </div>
              </div>
            ))}
          </div>

          <PromptTyper
            x={538}
            y={534}
            w={1294}
            h={340}
            f={b[4] - 8}
            lang="CN VERBATIM"
            title="r5cn_t2i_022 完整 Prompt 关键句"
            tags={['35mm f/8', '零正面补光', '落下的赞美诗册']}
            tone="dark"
            accent={PAL.goldHi}
            cps={78}
            fontSize={24}
            prompt="真正的主体是光：彩色阳光的丁达尔（Tyndall）光束穿过哥特式大教堂中殿垂落。左侧三扇高窗投下分明的体积光束——金、玫瑰和一道细绿——打在石地板上变成拉长的菱形光斑。远处长椅坐着深色外套成年人剪影，前景长椅边一本落下的赞美诗册。"
          />

          <StampSlam x={1705} y={810} f={frame - subStart(scene, 4, 1) + 4} text="光影层次极稳!" tone="gold" rot={-7} size={30} />
        </div>
      )}

      <SrcCaption16 dark f={frame}>
        注：所有样张均为 DGX Spark 本地实拍原图（均按原比例完整展示，绝不拉伸）
      </SrcCaption16>

      <FilmSlideOut win={10} />
    </GalleryStage16>
  );
};
