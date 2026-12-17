'use client';

import { useState } from 'react';
import type { CSSProperties, DragEvent } from 'react';

type ScreenPanel = {
  id: string;
  tab: string;
  years: string;
  place: string;
  title: string;
  copy: string;
  details?: [string, string];
  statLabel: string;
  stat: string;
};

type Story = {
  id: string;
  color: string;
  ink: string;
  scene: 'community' | 'meeting' | 'npc' | 'risk';
  tab: string;
  cardTitle: string;
  company: string;
  years: string;
  chapters: ScreenPanel[];
};

const profileScreen: ScreenPanel = {
  id: 'profile',
  tab: 'PLAYER PROFILE',
  years: '3+ YEARS IN GEN AI',
  place: 'AI PRODUCT MANAGER',
  title: '李泉锋',
  copy: '具备 3 年以上生成式 AI 产品经验，擅长连接业务、算法与体验，把模型能力变成真正可用、可衡量的产品。心理学背景让我始终从人的行为和感受出发。',
  statLabel: 'CURRENT ROLE',
  stat: '字节跳动 · 风控策略产品经理',
};

const stories: Story[] = [
  {
    id: '01', color: '#ff8b68', ink: '#241f35', scene: 'community', tab: 'ORIGIN QUEST',
    cardTitle: '电竞社区创业', company: 'DISCORD COMMUNITY', years: '2021—2022',
    chapters: [
      {
        id: '01-overview', tab: 'STAGE 01 / ORIGIN', years: '2021—2022',
        place: '电竞 DISCORD 社区', title: '从 0 到 1',
        copy: '以平台创始人兼运营负责人的身份，整合玩家资源与赛事信息，搭建用户激励机制和活动体系。',
        details: ['从 0 到 1 搭建 Discord 社区与内容结构', '设计用户激励机制、赛事信息与活动体系'],
        statLabel: 'BUSINESS RESULT', stat: 'GMV 50 万 · 付费率 12%',
      },
      {
        id: '01-growth', tab: 'MODULE 02 / GROWTH', years: '6 MONTHS',
        place: 'COMMUNITY SYSTEM', title: '社区与增长',
        copy: '从内容、活动到付费路径搭建完整运营闭环，在真实业务里完成第一次产品与商业化验证。',
        details: ['半年内完成社区冷启动与付费路径验证', '以运营数据持续调整内容和用户激励策略'],
        statLabel: 'PLAYER ROLE', stat: '创始人 / 运营负责人',
      },
    ],
  },
  {
    id: '02', color: '#ffd45a', ink: '#241f35', scene: 'meeting', tab: 'AGENT 0→1',
    cardTitle: 'AI 产品经理', company: '之维遇见', years: '2022.12—2024.04',
    chapters: [
      {
        id: '02-overview', tab: 'STAGE 02 / BUILD', years: '2022.12—2024.04',
        place: '之维遇见（北京）有限公司', title: 'AI 产品经理',
        copy: '负责 AI 产品规划、需求与原型设计，并协同算法、前端和设计团队完成从验证到交付的完整链路。',
        details: ['覆盖产品规划、需求分析、原型设计与交付', '协同算法、前端和设计团队推进复杂项目'],
        statLabel: 'CORE CAPABILITY', stat: '0→1 产品交付',
      },
      {
        id: '02-agent', tab: 'MODULE 02 / AI AGENT', years: 'MVP IN 2 WEEKS',
        place: 'AI AGENT 智能 NPC', title: 'Agent 商业化',
        copy: '设计覆盖文本、TTS、动作识别与向量记忆的 Agent 架构，两周交付 MVP，并拓展教育、直播、客服与医疗场景。',
        details: ['两周内完成 AI Agent MVP 交付', '以 Embedding / RAG 优化对话与动作准确率'],
        statLabel: 'BUSINESS RESULT', stat: '营收 352 万 · 续费率 46%',
      },
      {
        id: '02-face', tab: 'MODULE 03 / AIGC', years: 'AIGC 2023',
        place: '3D 人脸生成项目', title: '3 秒生成',
        copy: '主导竞品分析与差异化方案，把端到端 3D 人脸生成链路优化至 3 秒内，并在新加坡 AIGC 展会亮相。',
        details: ['协同算法与技术美术优化面部生成效果', '项目在新加坡 AIGC 2023 展会正式亮相'],
        statLabel: 'ADOPTION', stat: '换装用户使用率 6%',
      },
    ],
  },
  {
    id: '03', color: '#78d7b8', ink: '#241f35', scene: 'npc', tab: 'NPC WORLD',
    cardTitle: 'AI 研究专员', company: '网龙网络', years: '2024.04—2025.06',
    chapters: [
      {
        id: '03-overview', tab: 'STAGE 03 / NPC WORLD', years: '2024.04—2025.06',
        place: '网龙网络有限公司', title: 'AI 研究专员',
        copy: '负责 AI 智能 NPC 产品设计、Prompt 与 Workflow 工程、模型效果优化及评测验收，推动跨团队交付。',
        details: ['建设 Prompt 与 Workflow 工程体系', '负责模型优化、效果评测与功能验收'],
        statLabel: 'MAIN QUEST', stat: '智能 NPC 产品落地',
      },
      {
        id: '03-moyu', tab: 'MODULE 02 / LIVE', years: '《魔域新世界》',
        place: 'LLM 智能 NPC', title: '拟人化世界',
        copy: '设计行为自驱动、长期目标、对话记忆与好感度模块，让 NPC 形成连贯人格，并推动功能正式上线。',
        details: ['构建行为自驱动、长期目标和身份差异化', '协同算法设计工作流、节点 Prompt 与模型微调'],
        statLabel: 'MODEL RESULT', stat: '决策 86% · 对话好评 72%',
      },
      {
        id: '03-minecraft', tab: 'MODULE 03 / PROTOTYPE', years: 'GPT-4o + ToT',
        place: 'MINECRAFT 技术验证', title: '自主生存',
        copy: '设计决策引擎与 ToT 长期目标拆解框架，通过 Function Calling 驱动行为树，验证开放世界 AI 可行性。',
        details: ['ToT 拆解长期目标，Function Calling 驱动行为树', '协调跨职能团队制定 Prompt 模块评测指标'],
        statLabel: 'VALIDATION', stat: '生存 7+ 天 · 拆解准确率 82%',
      },
    ],
  },
  {
    id: '04', color: '#8388ef', ink: '#241f35', scene: 'risk', tab: 'RISK AI',
    cardTitle: '风控策略产品经理', company: '字节跳动', years: '2025.07—NOW',
    chapters: [
      {
        id: '04-overview', tab: 'STAGE 04 / CURRENT', years: '2025.07—NOW',
        place: '字节跳动', title: '风控策略产品经理',
        copy: '担任本地推广告审核体验侧 POC，围绕审核链路、误伤治理与模型能力建设，平衡风险识别和广告主体验。',
        details: ['负责广告机审策略优化与审核链路升级', '协同算法和工程团队治理误伤、建设模型能力'],
        statLabel: 'QUARTER RESULT', stat: 'CBR >110% · CQC Spot Bonus',
      },
      {
        id: '04-review', tab: 'MODULE 02 / MULTIMODAL', years: 'LLM UPGRADE',
        place: '投前广告审核链路升级', title: '理解上下文',
        copy: '推动传统机审升级为多模态 LLM 方案，主导需求、策略及跨团队落地，改善审核解释性与再次投放效率。',
        details: ['传统机审升级为多模态 LLM 审核方案', '建设模型能力与审核中台，提升问题定位效率'],
        statLabel: 'RISK RECALL', stat: '26Q1 达到 52%',
      },
      {
        id: '04-agent', tab: 'MODULE 03 / AGENT', years: 'IN PRODUCTION',
        place: '黑素材 AGENT', title: '半自动治理',
        copy: '设计风险识别、归因分析、建议生成和批量处理工作流，以人工确认、灰度测试和自动上线控制治理风险。',
        details: ['覆盖风险识别、归因、建议生成与批量处理', '人工确认 + 灰度测试 + 自动上线的安全闭环'],
        statLabel: 'DAILY USAGE', stat: '日均访问 100+ 次',
      },
    ],
  },
];

const sceneTokens: Record<string, [string, string, string]> = {
  '01-overview': ['玩家', '赛事', 'GMV'],
  '01-growth': ['# 社区', '活动', '12%'],
  '02-overview': ['PRD', '原型', '排期'],
  '02-agent': ['MVP', 'AGENT', 'TTS'],
  '02-face': ['3 SEC', '3D', 'AIGC'],
  '03-overview': ['PROMPT', '评测', 'FLOW'],
  '03-moyu': ['记忆', '好感度', '86%'],
  '03-minecraft': ['ToT', 'FC', '7 DAYS'],
  '04-overview': ['CBR', 'CODE', '52%'],
  '04-review': ['LLM', '多模态', '审核'],
  '04-agent': ['归因', 'AGENT', '100+'],
};

function PixelPerson({ className = '' }: { className?: string }) {
  return (
    <div className={`scene-person ${className}`}>
      <i className="person-head" />
      <i className="person-body" />
      <i className="person-arm arm-left" />
      <i className="person-arm arm-right" />
      <i className="person-leg leg-left" />
      <i className="person-leg leg-right" />
    </div>
  );
}

function WorkScene({ kind, tokens, color }: { kind: Story['scene']; tokens: [string, string, string]; color: string }) {
  const sceneName = {
    community: 'BUILDING COMMUNITY',
    meeting: 'PRODUCT MEETING',
    npc: 'NPC LAB',
    risk: 'RISK CONTROL ROOM',
  }[kind];

  return (
    <div className={`work-scene scene-${kind}`} style={{ '--scene-accent': color } as CSSProperties} aria-hidden="true">
      <div className="scene-grid" />
      <div className="scene-orbit orbit-alpha" />
      <div className="scene-orbit orbit-beta" />
      <div className="data-stream">{Array.from({ length: 10 }).map((_, index) => <i key={index} />)}</div>
      <span className="scene-spark spark-a">✦</span>
      <span className="scene-spark spark-b">+</span>
      <span className="scene-spark spark-c">✦</span>
      <span className="scene-token token-one">{tokens[0]}</span>
      <span className="scene-token token-two">{tokens[1]}</span>
      <span className="scene-token token-three">{tokens[2]}</span>

      {kind === 'community' && (
        <>
          <div className="scene-monitor"><b>#</b><i /><i /><i /></div>
          <div className="scene-desk"><i /></div>
          <PixelPerson className="community-person" />
          <div className="notification-stack"><i /><i /><i /></div>
        </>
      )}

      {kind === 'meeting' && (
        <>
          <div className="meeting-board"><b>ROADMAP</b><i /><i /><i /></div>
          <PixelPerson className="meeting-presenter" />
          <div className="meeting-table" />
          <PixelPerson className="meeting-person person-a" />
          <PixelPerson className="meeting-person person-b" />
        </>
      )}

      {kind === 'npc' && (
        <>
          <div className="npc-terminal"><i /><i /><b>...</b></div>
          <PixelPerson className="research-person" />
          <div className="pixel-npc"><i className="npc-antenna" /><i className="npc-head"><b /><b /></i><i className="npc-body" /></div>
          <div className="memory-line"><i /><i /><i /><i /></div>
        </>
      )}

      {kind === 'risk' && (
        <>
          <PixelPerson className="risk-person" />
          <div className="risk-console"><i /><i /><i /></div>
          <div className="review-belt"><i className="review-card card-a" /><i className="review-card card-b" /><i className="review-card card-c" /></div>
          <div className="risk-scanner"><b>✓</b></div>
        </>
      )}

      <small className="scene-name">{sceneName}</small>
      <small className="scene-loop">LIVE LOOP ●</small>
    </div>
  );
}

const projects = [
  {
    number: '01', type: 'MULTIMODAL LLM', title: '投前广告内容审核链路升级',
    note: '策略设计 · 模型能力 · 审核体验', metric: '风险召回率 52%', theme: 'sunset', mark: 'LLM',
    tags: ['多模态 LLM', '审核策略', '跨团队交付'],
    details: [
      { label: '挑战', text: '传统机审误伤率偏高，拒绝结果缺乏解释性，广告主难以定位问题并修改素材。' },
      { label: '方案', text: '提出并推动多模态 LLM 审核方案，以更完整的上下文理解升级传统机审链路。' },
      { label: '职责', text: '主导需求定义、策略设计与跨团队落地，同时推进模型能力和审核中台建设。' },
      { label: '结果', text: '推动 Code、CBR 与风险召回率持续改善，26Q1 风险召回率达到 52%。' },
    ],
  },
  {
    number: '02', type: 'AI AGENT', title: '黑素材半自动治理工作流',
    note: 'Agent 架构 · 风险归因 · 批量治理', metric: '日均访问 100+', theme: 'indigo', mark: '100+',
    tags: ['Agent Workflow', '风险归因', 'Human-in-the-loop'],
    details: [
      { label: '挑战', text: '黑素材迭代中的风险排查依赖人工，历史深水问题难以系统定位和批量治理。' },
      { label: '方案', text: '设计覆盖风险识别、归因分析、治理建议生成与批量辅助处理的 Agent 工作流。' },
      { label: '职责', text: '建立“人工确认 + 灰度测试 + 自动上线”的半自动化流程，控制治理风险。' },
      { label: '结果', text: '降低人工排查成本并支持历史问题批量自查，产品投入日常治理，日均访问超过 100 次。' },
    ],
  },
  {
    number: '03', type: 'INTELLIGENT NPC', title: '《魔域新世界》拟人化智能 NPC',
    note: '产品框架 · Prompt · 模型评测', metric: '决策 86% · 好评 72%', theme: 'mint', mark: 'NPC',
    tags: ['LLM NPC', 'Prompt', '记忆系统'],
    details: [
      { label: '挑战', text: '传统 NPC 行为重复、人格割裂，难以在长期互动中维持沉浸感与情感连续性。' },
      { label: '方案', text: '构建行为自驱动、长期目标、身份差异化、对话记忆与好感度模块。' },
      { label: '职责', text: '完成用户调研与产品框架设计，协同算法团队搭建 Workflow、Prompt 并推动模型微调。' },
      { label: '结果', text: '功能正式上线《魔域新世界》，NPC 决策合理性 86%，对话好评率 72%。' },
    ],
  },
  {
    number: '04', type: 'AI COMMERCIALIZATION', title: 'AI Agent SaaS 从 MVP 到商业化',
    note: '0→1 产品 · RAG · 场景拓展', metric: '营收 352 万 · 续费 46%', theme: 'pink', mark: '352',
    tags: ['AI Agent', 'RAG', 'SaaS'],
    details: [
      { label: '架构', text: '设计覆盖文本回复、TTS 语音、动作识别与向量数据库记忆的 Agent 产品架构。' },
      { label: '交付', text: '协同算法、前端和设计团队两周完成 MVP，并推进 Llama-2 训练数据验收。' },
      { label: '优化', text: '探索 Embedding 与 RAG，提高对话和动作准确率，并拓展教育、直播、客服与医疗场景。' },
      { label: '结果', text: '将能力转化为 SaaS 服务，实现 352 万元营收，B 端续费率达到 46%。' },
    ],
  },
];

const skillLoadout = [
  { id: '01', icon: '✦', name: 'AI 产品架构', items: 'AI Agent · 大模型应用', color: '#ffd45a' },
  { id: '02', icon: '⌘', name: '模型工程', items: 'Prompt · RAG / Embedding', color: '#78d7b8' },
  { id: '03', icon: '◇', name: '产品落地', items: '产品规划 · 原型设计', color: '#ff8b68' },
  { id: '04', icon: '↗', name: '研究与协作', items: '用户研究 · 跨团队交付', color: '#8388ef' },
];

export default function Home() {
  const [active, setActive] = useState<number | null>(null);
  const [chapter, setChapter] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [inserting, setInserting] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [tvOn, setTvOn] = useState(true);
  const [flippedProject, setFlippedProject] = useState<string | null>(null);

  const activeStory = active === null ? null : stories[active];
  const screen = activeStory ? activeStory.chapters[chapter] : profileScreen;
  const selectedStory = selected === null ? null : stories[selected];
  const insertingStory = inserting === null ? null : stories[inserting];

  const insertCartridge = (index: number) => {
    if (loading || !stories[index]) return;
    setTvOn(true);
    setInserting(index);
    setLoading(true);
    window.setTimeout(() => {
      setActive(index);
      setChapter(0);
      setSelected(null);
      setInserting(null);
      setLoading(false);
    }, 880);
  };

  const handleDrop = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    const index = Number(event.dataTransfer.getData('text/plain'));
    if (Number.isInteger(index) && stories[index]) insertCartridge(index);
  };

  const changeChapter = (direction: number) => {
    if (!tvOn || !activeStory || loading) return;
    setChapter((current) => (current + direction + activeStory.chapters.length) % activeStory.chapters.length);
  };

  const showProfile = () => {
    if (loading) return;
    setTvOn(true);
    setActive(null);
    setChapter(0);
    setSelected(null);
    setInserting(null);
    setFlippedProject(null);
  };

  return (
    <main>
      <nav className="topbar" aria-label="主导航">
        <a className="brand" href="#top" aria-label="李泉锋个人网站首页">
          <span className="brand-dot" /> LQF / PLAYER ONE
        </a>
        <div className="nav-links">
          <a href="#stories">经历</a>
          <a href="#work">项目</a>
          <a href="#stories" onClick={showProfile}>档案</a>
          <a className="nav-contact" href="#contact">联系我 ↗</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">李泉锋的玩家档案 / AI PM</p>
          <h1>插入一盘<br /><span>我的故事。</span></h1>
          <p className="intro">把生成式 AI、产品判断和真实业务装进同一个世界，让每次探索都有可衡量的结果。</p>
        </div>

        <div className="game-stage" id="stories">
          <div className="tv-wrap">
            <div className="antenna" aria-hidden="true"><i /><i /></div>
            <div className={`tv-shell ${loading ? 'is-reading' : ''}`}>
              <div className="tv-face">
                <div className={`screen ${loading ? 'is-loading' : ''} ${tvOn ? '' : 'is-off'}`} aria-live="polite">
                  <div className="scanlines" />
                  {tvOn && !loading && activeStory && <WorkScene kind={activeStory.scene} tokens={sceneTokens[screen.id]} color={activeStory.color} />}
                  {!tvOn ? (
                    <div className="power-off-screen">
                      <i aria-hidden="true" />
                      <strong>TV OFF</strong>
                      <small>PRESS PWR TO CONTINUE</small>
                    </div>
                  ) : loading ? (
                    <div className="loading-screen">
                      <span>INSERTING STAGE {insertingStory?.id}</span>
                      <strong>{insertingStory?.company}</strong>
                      <div className="load-bar"><i /></div>
                      <small>READING EXPERIENCE DATA…</small>
                    </div>
                  ) : activeStory ? (
                    <div className="screen-content is-story" key={screen.id}>
                      <div className="screen-meta"><span>{screen.tab}</span><span>{screen.years}</span></div>
                      <div className="story-copy-panel">
                        <p className="screen-place">{screen.place}</p>
                        <h2>{screen.title}</h2>
                        <p className="screen-copy">{screen.copy}</p>
                        <ul className="screen-details">
                          {screen.details?.map((detail) => <li key={detail}>{detail}</li>)}
                        </ul>
                      </div>
                      <div className="screen-stat">
                        <div><span>{screen.statLabel}</span><strong>{screen.stat}</strong></div>
                        <em>{`${String(chapter + 1).padStart(2, '0')} / ${String(activeStory.chapters.length).padStart(2, '0')}`}</em>
                      </div>
                    </div>
                  ) : (
                    <div className="screen-content is-profile-dashboard" key="profile-dashboard">
                      <div className="screen-meta"><span>ABOUT ME / PLAYER PROFILE</span><span>3+ YEARS IN GEN AI</span></div>
                      <div className="profile-dashboard-main">
                        <div className="profile-identity">
                          <p className="profile-role">AI PRODUCT MANAGER</p>
                          <h2>李泉锋</h2>
                          <p className="profile-thesis">{profileScreen.copy}</p>
                          <div className="profile-context">
                            <span><small>NOW PLAYING</small><strong>字节跳动 · 风控策略产品经理</strong></span>
                            <span><small>BACKGROUND</small><strong>爱荷华大学 · 心理学</strong></span>
                          </div>
                        </div>
                        <div className="profile-scoreboard">
                          <span className="score-primary"><small>GEN AI EXPERIENCE</small><b>3+</b><em>YEARS</em></span>
                          <span><b>04</b><small>CAREER STAGES</small></span>
                          <span><b>352万</b><small>PRODUCT REVENUE</small></span>
                        </div>
                      </div>
                      <div className="profile-screen-inventory">
                        <div><span>CORE LOADOUT / 核心能力</span><em>4 / 4 EQUIPPED</em></div>
                        <ul>
                          {skillLoadout.map((skill) => (
                            <li key={skill.id} style={{ '--skill-color': skill.color } as CSSProperties}>
                              <span className="skill-glyph">{skill.icon}</span>
                              <div><small>{skill.id} / EQUIPPED</small><strong>{skill.name}</strong><em>{skill.items}</em></div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
                <div className="tv-controls">
                  <div className="speaker" aria-hidden="true">{Array.from({ length: 15 }).map((_, i) => <i key={i} />)}</div>
                  <div className="control-unit">
                    <button
                      className="dial"
                      type="button"
                      onClick={() => changeChapter(1)}
                      disabled={!tvOn || !activeStory || loading}
                      aria-label="旋转频道旋钮，进入下一章节"
                      title="下一章节"
                      style={{ '--dial-turn': `${35 + chapter * 72}deg` } as CSSProperties}
                    >
                      <span aria-hidden="true" />
                    </button>
                    <small className="control-label">CH</small>
                  </div>
                  <div className="control-unit">
                    <div className="channel-buttons">
                      <button type="button" onClick={() => changeChapter(-1)} disabled={!tvOn || !activeStory || loading} aria-label="上一章节" title="上一章节">−</button>
                      <button type="button" onClick={() => changeChapter(1)} disabled={!tvOn || !activeStory || loading} aria-label="下一章节" title="下一章节">＋</button>
                    </div>
                    <small className="control-label">PAGE</small>
                  </div>
                  <button className="profile-reset" type="button" onClick={showProfile} disabled={loading} aria-label="刷新电视并返回默认首页" title="返回默认首页">
                    <span aria-hidden="true">↻</span><small>HOME</small>
                  </button>
                  <button
                    className={`power-switch ${tvOn ? 'is-on' : 'is-off'}`}
                    type="button"
                    onClick={() => setTvOn((current) => !current)}
                    disabled={loading}
                    aria-label={tvOn ? '关闭电视' : '打开电视'}
                    aria-pressed={tvOn}
                    title={tvOn ? '关闭电视' : '打开电视'}
                  >
                    <i aria-hidden="true" />
                    <small>PWR</small>
                  </button>
                </div>
              </div>
              <button
                type="button"
                className={`cartridge-slot ${selectedStory ? 'is-ready' : ''} ${loading ? 'is-loading' : ''}`}
                style={{ '--slot-color': selectedStory?.color ?? insertingStory?.color ?? '#b7a980' } as CSSProperties}
                onDragOver={(event) => event.preventDefault()}
                onDrop={handleDrop}
                onClick={() => selected !== null && insertCartridge(selected)}
                disabled={loading}
                aria-disabled={loading || selected === null}
                aria-label={selectedStory ? `插入${selectedStory.company}阶段到电视` : '请先选择一段经历'}
              >
                <span>{loading ? `正在读取 STAGE ${insertingStory?.id}…` : selectedStory ? `↓ 插入「${selectedStory.company}」` : '选择卡带后 · 在这里插入'}</span>
                <i />
              </button>
            </div>
            <div className="tv-shadow" />
          </div>

          <div className="cartridge-area">
            <p className="choose-label">
              <span>{selectedStory ? '02' : '01'}</span>
              {selectedStory ? `已选择 · ${selectedStory.company}` : '选择职业阶段'}
            </p>
            <div className="cartridges">
              {stories.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  draggable
                  onDragStart={(event) => {
                    setSelected(index);
                    event.dataTransfer.setData('text/plain', String(index));
                  }}
                  onClick={() => !loading && setSelected(index)}
                  className={`cartridge ${active === index ? 'is-active' : ''} ${selected === index ? 'is-selected' : ''} ${inserting === index ? 'is-inserting' : ''}`}
                  style={{ '--cart-color': item.color, '--cart-ink': item.ink, '--cart-index': index } as CSSProperties}
                  aria-label={`选择卡带：${item.company}，${item.cardTitle}`}
                  aria-pressed={selected === index}
                >
                  <span className="cart-ridges" />
                  <span className="cart-label"><small>{item.tab}</small><strong>{item.cardTitle}</strong><em>{item.company}</em><b>{item.years}</b></span>
                  <span className="cart-arrow">↗</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="scroll-note">SCROLL TO EXPLORE <span>↓</span></p>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          <span>AI PRODUCT MANAGER</span><i>✦</i><span>AGENT / LLM / RAG</span><i>✦</i><span>FROM MODEL TO PRODUCT</span><i>✦</i><span>AI PRODUCT MANAGER</span><i>✦</i><span>AGENT / LLM / RAG</span><i>✦</i>
        </div>
      </div>

      <section className="projects-section" id="work">
        <header className="section-heading">
          <div>
            <p className="eyebrow">LEVEL SELECT / 代表项目</p>
            <h2>把模型能力<br />变成产品结果</h2>
          </div>
          <p>从多模态内容审核、风险治理 Agent，到游戏智能 NPC 与 SaaS 商业化——每个项目都完成了从问题定义到真实落地的闭环。</p>
        </header>

        <div className="project-grid">
          {projects.map((project) => {
            const isFlipped = flippedProject === project.number;
            return (
              <article className={`project-card ${isFlipped ? 'is-flipped' : ''}`} key={project.number}>
                <button
                  type="button"
                  className="project-card-inner"
                  onClick={() => setFlippedProject(isFlipped ? null : project.number)}
                  aria-expanded={isFlipped}
                  aria-label={isFlipped ? `收起项目详情：${project.title}` : `查看项目详情：${project.title}`}
                >
                  <div className="project-face project-front">
                    <div className={`project-visual ${project.theme}`}>
                      <span className="project-index">LEVEL {project.number}</span>
                      <div className="project-mark">{project.mark}</div>
                      <div className="orbit orbit-one" />
                      <div className="orbit orbit-two" />
                      <span className="pixel-star star-one">✦</span>
                      <span className="pixel-star star-two">✦</span>
                    </div>
                    <div className="project-info">
                      <span>{project.type}</span>
                      <h3>{project.title}</h3>
                      <div><small>{project.note}</small><strong>{project.metric}</strong></div>
                      <p className="flip-hint">点击翻牌查看完整案例 <b>↻</b></p>
                    </div>
                  </div>

                  <div className={`project-face project-back ${project.theme}`}>
                    <div className="project-back-top"><span>CASE FILE / LEVEL {project.number}</span><em>点击返回 ↻</em></div>
                    <p className="project-back-type">{project.type}</p>
                    <h3>{project.title}</h3>
                    <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <div className="project-detail-grid">
                      {project.details.map((detail) => (
                        <div key={detail.label}><small>{detail.label}</small><p>{detail.text}</p></div>
                      ))}
                    </div>
                    <div className="project-back-result"><span>KEY RESULT</span><strong>{project.metric}</strong></div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="eyebrow">SAVE POINT / 联系我</p>
        <h2>一起把 AI<br /><span>做成真产品。</span></h2>
        <p>如果你正在探索 AI Agent、大模型应用或复杂业务里的智能化机会，很高兴和你交换想法。</p>
        <a href="mailto:qq649518381@gmail.com" className="contact-button"><span>qq649518381@gmail.com</span><i>↗</i></a>
        <div className="contact-decoration" aria-hidden="true"><span>✦</span><i /><b>1UP</b></div>
      </section>

      <footer>
        <a className="brand" href="#top"><span className="brand-dot" /> LQF / PLAYER ONE</a>
        <p>© 2026 李泉锋. ALL RIGHTS RESERVED.</p>
        <div><a href="https://wb-portfolio-blush.vercel.app">PORTFOLIO</a><a href="mailto:qq649518381@gmail.com">EMAIL</a></div>
      </footer>
    </main>
  );
}
