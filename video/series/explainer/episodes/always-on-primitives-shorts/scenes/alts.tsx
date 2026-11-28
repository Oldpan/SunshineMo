// Candidate style comparison components (1080×1920 @ 30fps, strictly inside SAFE x 100–960, y 330–1290)
// Rendered via stills.mjs into aop_shorts_previews/alt_*.png so the user can visually compare every scene's look!
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useBeats} from '@atv/lib/timing';
import {
  Card,
  Center,
  Illus,
  Kicker,
  Mono,
  NUM_POOL,
  OUTLINE,
  P,
  Pill,
  pop,
  prog,
  PT,
  rise,
  slam,
  Stage,
  T,
  useSub,
  VS,
} from './common';

// 1. Alt for hook: particles (shared/particles.tsx)
export const AltHookParticles: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useBeats();
  const sub = useSub();
  const boom = sub(2, 3) >= 0 ? sub(2, 3) : 20;
  const ring = PT.ringPts(540, 820, 340, 36, 260);
  return (
    <PT.Field pool={NUM_POOL} bloom={0.8}>
      <PT.Swarm f={frame} to={ring} pool={NUM_POOL} seed={5} size={24} color={PT.Q.green} />
      <PT.Center y={346}>
        <PT.Tag>CLAUDE OFFICIAL // ALWAYS-ON AGENTS</PT.Tag>
      </PT.Center>
      <PT.Center y={420}>
        <PT.G size={62} glow={0.5}>
          长程编程基准成本直降
        </PT.G>
      </PT.Center>
      <PT.Panel x={120} y={540} w={840} h={400} hot color={PT.Q.green} style={{textAlign: 'center', paddingTop: 46}}>
        <PT.G size={34} color={PT.Q.mint}>
          官方自报 · Opus 5.5 对比 Opus 5
        </PT.G>
        <div style={{marginTop: 14, ...slam(boom, 0, 1.8)}}>
          <PT.G size={210} num color={PT.Q.green} glow={1.2}>
            −78%
          </PT.G>
        </div>
      </PT.Panel>
      <PT.Center y={1000}>
        <div style={{display: 'inline-block', background: PT.Q.panel, border: `3px solid ${PT.Q.yellow}`, borderRadius: 99, padding: '14px 36px'}}>
          <PT.G size={42} color={PT.Q.yellow}>
            日常任务成本 −40% · 睡眠 0 消耗
          </PT.G>
        </div>
      </PT.Center>
      <PT.Illus x={830} y={1220} />
    </PT.Field>
  );
};

// 2. Alt for loop: popflat (shared/popflat.tsx)
export const AltLoopPopflat: React.FC = () => {
  const b = useBeats();
  return (
    <Stage>
      <Kicker tag="备选画风 · 扁平动态母版 popflat" f={b[0]} />
      <Center y={404}>
        <T size={64} style={{textShadow: OUTLINE}}>
          平时睡觉，<span style={{color: P.yellow}}>醒来走四步</span>
        </T>
      </Center>
      {[
        ['① 收到新事件', '外部消息唤醒一轮 run', P.yellow, P.ink],
        ['② 读出旧存档', '开启会话读取 Stored state', P.white, P.ink],
        ['③ 开动循环干活', '推理并调用工具完成任务', P.mint, '#0D2B1F'],
        ['④ 新情况写回存档', '写完立刻睡回去 · 0 消耗', P.sky, P.ink],
      ].map(([t, s, bg, fg], i) => (
        <div key={t} style={{position: 'absolute', left: 100, top: 508 + i * 176, ...pop(20, i * 3, 0.8)}}>
          <Card x={0} y={0} w={860} h={152} bg={bg} r={24} pad="22px 32px" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <T size={42} color={fg}>{t}</T>
            <T size={30} w={800} color={fg}>{s}</T>
          </Card>
        </div>
      ))}
      <Illus x={820} y={1236} text="原图1·示意" />
    </Stage>
  );
};

// 3. Alt for inbox: blueprint (shared/vstyles.tsx)
export const AltInboxBlueprint: React.FC = () => (
  <VS.BlueprintStage sheet="ALT · FIG.2 INBOX BLUEPRINT">
    <VS.Abs x={100} y={336}>
      <VS.Mono size={26} color={VS.V.yellow}>PRIMITIVE 01 // EVENT INBOX</VS.Mono>
    </VS.Abs>
    <VS.Abs x={100} y={380}>
      <VS.Sans size={60} w={900} color={VS.V.line}>门口收件箱：去重防撞车</VS.Sans>
    </VS.Abs>
    <VS.BpBox x={100} y={490} w={860} h={170} p={1}>
      <VS.Sans size={40} w={900} color={VS.V.yellow}>① 接待员 Handler</VS.Sans>
      <div style={{marginTop: 10}}><VS.Sans size={30} color={VS.V.line}>秒收确认 → 写入数据库表</VS.Sans></div>
    </VS.BpBox>
    <VS.BpArrow x1={530} y1={664} x2={530} y2={716} p={1} />
    <VS.BpBox x={100} y={720} w={860} h={240} p={1} color={VS.V.yellow}>
      <VS.Sans size={40} w={900} color={VS.V.yellow}>② 事件收件箱表 Event inbox</VS.Sans>
      <div style={{marginTop: 14}}><VS.Sans size={30} color={VS.V.line}>• 相同唯一 ID 重复送达 → 直接丢弃 dropped</VS.Sans></div>
      <div style={{marginTop: 8}}><VS.Sans size={30} color={VS.V.line}>• 同聊天多条消息 → 合并成一批 pending</VS.Sans></div>
    </VS.BpBox>
    <VS.BpArrow x1={530} y1={964} x2={530} y2={1016} p={1} />
    <VS.BpBox x={100} y={1020} w={860} h={190} p={1}>
      <VS.Sans size={40} w={900} color="#7FFFD0">③ 唯一办事员 Worker</VS.Sans>
      <div style={{marginTop: 10}}><VS.Sans size={30} color={VS.V.line}>单进程串行取件 → 办完标 done · 崩溃可重试</VS.Sans></div>
    </VS.BpBox>
  </VS.BlueprintStage>
);

// 4. Alt for timers: popflat (shared/popflat.tsx)
export const AltTimersPopflat: React.FC = () => (
  <Stage>
    <Kicker tag="零件 ② / 5 · 定时器 Timers（popflat 备选）" f={20} />
    <Center y={404}>
      <T size={62} style={{textShadow: OUTLINE}}>
        两种闹钟，<span style={{color: P.yellow}}>到点塞信叫醒</span>
      </T>
    </Center>
    <Card x={100} y={510} w={860} h={240} bg={P.white} r={28} pad="26px 32px">
      <Pill size={30} bg={P.coral} color={P.white}>AI 自己设死线</Pill>
      <T size={44} color={P.ink} style={{display: 'block', marginTop: 14}}>⏰ 跟进闹钟 Follow-up</T>
      <T size={32} w={800} color="#555B8E" style={{display: 'block', marginTop: 10}}>周四 18:00 · 醒来看看对方回信没有</T>
    </Card>
    <Card x={100} y={780} w={860} h={240} bg={P.yellow} r={28} pad="26px 32px">
      <Pill size={30} bg={P.ink} color={P.white}>你定的周期表</Pill>
      <T size={44} color={P.ink} style={{display: 'block', marginTop: 14}}>📅 固定日程 Schedule</T>
      <T size={32} w={800} color={P.ink} style={{display: 'block', marginTop: 10}}>周五 09:00 · 准时发一份每日简报</T>
    </Card>
    <Card x={100} y={1050} w={860} h={170} bg={P.mint} r={26} pad="24px 32px" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <T size={38} color="#0D2B1F">调度员巡逻看表 →</T>
      <Pill size={34} bg={P.ink} color={P.white}>塞字条进收件箱唤醒！</Pill>
    </Card>
    <Illus x={820} y={1238} text="原图3·示意" />
  </Stage>
);

// 5. Alt for memory: particles (shared/particles.tsx)
export const AltMemoryParticles: React.FC = () => {
  const frame = useCurrentFrame();
  const pts = PT.gridPts(180, 560, 6, 4, 140, 70);
  return (
    <PT.Field pool={NUM_POOL} bloom={0.6}>
      <PT.Swarm f={frame} to={pts} pool={['instructions.md', 'index.md', 'reported.md', 'notes/', 'progress/', 'dream']} size={20} color={PT.Q.dim} />
      <PT.Center y={344}>
        <PT.Tag>PRIMITIVE 03 // MEMORY & DREAMING</PT.Tag>
      </PT.Center>
      <PT.Center y={412}>
        <PT.G size={58} glow={0.5}>两层记忆本 + 夜间做梦整理</PT.G>
      </PT.Center>
      <PT.Panel x={100} y={520} w={860} h={340} hot color={PT.Q.green} style={{padding: '28px 34px'}}>
        <PT.G size={38} color={PT.Q.green}>每轮必读三页薄本</PT.G>
        <div style={{marginTop: 18}}><PT.G size={32}>• instructions.md（你的规矩）</PT.G></div>
        <div style={{marginTop: 12}}><PT.G size={32}>• index.md（总目录）</PT.G></div>
        <div style={{marginTop: 12}}><PT.G size={32}>• reported.md（已汇报防重）</PT.G></div>
      </PT.Panel>
      <PT.Panel x={100} y={896} w={860} h={300} hot color={PT.Q.yellow} style={{padding: '28px 34px'}}>
        <PT.G size={38} color={PT.Q.yellow}>🌙 Dreaming 做梦整理机制</PT.G>
        <div style={{marginTop: 18}}><PT.G size={32} color={PT.Q.mint}>回看历史会话 · 换掉过期条目</PT.G></div>
        <div style={{marginTop: 12}}><PT.G size={32}>按需再查 notes/ 与 progress/</PT.G></div>
      </PT.Panel>
      <PT.Scan f={frame % 60} x={100} w={860} y0={520} y1={1180} dur={50} />
      <PT.Illus x={830} y={1224} />
    </PT.Field>
  );
};

// 6. Alt for context_data: popflat (shared/popflat.tsx)
export const AltContextPopflat: React.FC = () => (
  <Stage>
    <Kicker tag="脑容量水位对比（popflat 备选）" f={20} />
    <Center y={404}>
      <T size={60} style={{textShadow: OUTLINE}}>
        脑容量有上限，<span style={{color: P.yellow}}>别全背在身上</span>
      </T>
    </Center>
    <Card x={100} y={504} w={860} h={220} bg={P.coral} r={28} pad="26px 32px">
      <T size={40} color={P.white} style={{display: 'block'}}>📈 老对话全背上 whole transcript</T>
      <T size={32} w={800} color={P.yellow} style={{display: 'block', marginTop: 14}}>历史越积越厚 → 逼近上限又慢又贵！</T>
    </Card>
    <Card x={100} y={754} w={860} h={220} bg={P.mint} r={28} pad="26px 32px">
      <T size={40} color="#0D2B1F" style={{display: 'block'}}>📉 浓缩摘要 / 新对话只带几条</T>
      <T size={32} w={800} color="#0D2B1F" style={{display: 'block', marginTop: 14}}>compaction 或 last few messages 瞬间减负</T>
    </Card>
    <Card x={100} y={1004} w={860} h={210} bg={P.yellow} r={28} pad="26px 32px">
      <T size={38} color={P.ink} style={{display: 'block'}}>⚡ 核心提醒：两招都会丢细节</T>
      <T size={32} w={800} color={P.coral} style={{display: 'block', marginTop: 12}}>重要内容平时就要随手写进记忆本！</T>
    </Card>
    <Illus x={820} y={1236} text="原图5·示意" />
  </Stage>
);

// 7. Alt for permissions: particles HUD Lock (shared/particles.tsx)
export const AltPermissionsParticles: React.FC = () => (
  <PT.Field pool={NUM_POOL} bloom={0.5}>
    <PT.Center y={344}>
      <PT.Tag color={PT.Q.red}>SECURITY GATE // PERMISSIONS</PT.Tag>
    </PT.Center>
    <PT.Center y={412}>
      <PT.G size={58}>无人值守 · 三道安全防线</PT.G>
    </PT.Center>
    <PT.Panel x={100} y={520} w={860} h={200} hot color={PT.Q.green} style={{padding: '24px 32px'}}>
      <PT.G size={38} color={PT.Q.green}>① 屋外密码代理 proxy</PT.G>
      <div style={{marginTop: 12}}><PT.G size={30}>AI 请求不带真密码 · 出门由代理注入</PT.G></div>
    </PT.Panel>
    <PT.Panel x={100} y={748} w={860} h={200} hot color={PT.Q.red} style={{padding: '24px 32px'}}>
      <PT.G size={38} color={PT.Q.red}>② 自动模式安检 auto mode</PT.G>
      <div style={{marginTop: 12}}><PT.G size={30}>分类器锁定拦截高危动作 → 换安全方案</PT.G></div>
    </PT.Panel>
    <PT.Lock x={92} y={740} w={876} h={216} p={1} color={PT.Q.red} />
    <PT.Panel x={100} y={976} w={860} h={220} hot color={PT.Q.yellow} style={{padding: '24px 32px'}}>
      <PT.G size={38} color={PT.Q.yellow}>③ 延迟调用暂停键 deferred</PT.G>
      <div style={{marginTop: 12}}><PT.G size={30}>「批准退款？」存档等批复 · 期间照办别的事</PT.G></div>
    </PT.Panel>
    <PT.Illus x={830} y={1224} />
  </PT.Field>
);

// 8. Alt for outbox: editorial magazine look (shared/vstyles.tsx)
export const AltOutboxEditorial: React.FC = () => (
  <VS.EditorialStage masthead="CLAUDE PLATFORM · PRIMITIVE 05 OUTBOX">
    <VS.EKicker f={20} y={338}>PRIMITIVE 05 · 发件箱与打扰分寸</VS.EKicker>
    <VS.Abs x={100} y={392} w={860}>
      <VS.Serif size={64} w={900} color={VS.V.ink}>
        先保持安静，再慢慢赢得信任
      </VS.Serif>
    </VS.Abs>
    <VS.Abs x={100} y={506} w={860}>
      <div style={{borderTop: `4px solid ${VS.V.ink}`, borderBottom: `2px solid ${VS.V.rule}`, padding: '22px 0', display: 'flex', justifyContent: 'space-between'}}>
        {['① 没事闭嘴', '② 发送结果', '③ 向你提问'].map((t) => (
          <VS.Sans key={t} size={34} w={800} color={VS.V.red}>{t}</VS.Sans>
        ))}
      </div>
    </VS.Abs>
    <VS.Abs x={100} y={628} w={860}>
      <div style={{background: '#FFFFFF', border: `2px solid ${VS.V.rule}`, padding: '26px 32px', boxShadow: '0 10px 28px rgba(0,0,0,0.06)'}}>
        <VS.Serif size={38} w={800} color={VS.V.ink}>发件箱表 Outbox + 投递员 Dispatcher</VS.Serif>
        <div style={{marginTop: 16}}><VS.Sans size={30} color={VS.V.grey}>• 14:25 发票逾期了 (pending → 控节奏送达)</VS.Sans></div>
        <div style={{marginTop: 10}}><VS.Sans size={30} color={VS.V.grey}>• 15:05 报表准备好了 (pending → 稳妥投递)</VS.Sans></div>
      </div>
    </VS.Abs>
    <VS.Abs x={100} y={930} w={860}>
      <div style={{background: '#F1DCD6', borderLeft: `10px solid ${VS.V.red}`, padding: '24px 30px'}}>
        <VS.Serif size={38} w={800} color={VS.V.red}>官方金句 · 用评测 evals 找平衡</VS.Serif>
        <div style={{marginTop: 10}}><VS.Sans size={30} w={700} color={VS.V.ink}>发太多变噪音，发太少会漏事；宁可先安静少打扰。</VS.Sans></div>
      </div>
    </VS.Abs>
  </VS.EditorialStage>
);

// 9. Alt for outro: blueprint master assembly (shared/vstyles.tsx)
export const AltOutroBlueprint: React.FC = () => (
  <VS.BlueprintStage sheet="FIG.7 · FULL ARCHITECTURE">
    <VS.Abs x={100} y={336}>
      <VS.Mono size={26} color={VS.V.yellow}>FULL SYSTEM // 五个零件总装图</VS.Mono>
    </VS.Abs>
    <VS.Abs x={100} y={380}>
      <VS.Sans size={58} w={900} color={VS.V.line}>随叫随醒 · 五原语完整闭环</VS.Sans>
    </VS.Abs>
    <VS.BpBox x={100} y={488} w={860} h={168} p={1}>
      <VS.Sans size={38} w={900} color={VS.V.yellow}>启动层：② 定时器 → ① 事件收件箱</VS.Sans>
      <div style={{marginTop: 8}}><VS.Sans size={28} color={VS.V.line}>到点塞事件 · 去重排队启动一轮 run</VS.Sans></div>
    </VS.BpBox>
    <VS.BpArrow x1={530} y1={660} x2={530} y2={708} p={1} />
    <VS.BpBox x={100} y={712} w={860} h={190} p={1} color={VS.V.yellow}>
      <VS.Sans size={38} w={900} color="#7FFFD0">运行层：③ 两层记忆本 + ④ 三道权限锁</VS.Sans>
      <div style={{marginTop: 8}}><VS.Sans size={28} color={VS.V.line}>读写跨轮进度 · 屋外代理+自动安检+暂停请示</VS.Sans></div>
    </VS.BpBox>
    <VS.BpArrow x1={530} y1={906} x2={530} y2={954} p={1} />
    <VS.BpBox x={100} y={958} w={860} h={220} p={1}>
      <VS.Sans size={38} w={900} color={VS.V.yellow}>输出回流：⑤ 发件箱 → 用户答复回流收件箱 ↻</VS.Sans>
      <div style={{marginTop: 10}}><VS.Sans size={30} w={800} color={VS.V.line}>每轮很短 · 循环无限转下去 = 常驻体验！</VS.Sans></div>
    </VS.BpBox>
  </VS.BlueprintStage>
);
