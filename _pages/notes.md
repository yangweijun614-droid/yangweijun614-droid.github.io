---
title: "文章"
permalink: /notes/
---

<p class="page-intro">收录技术阅读索引与项目工程复盘，记录 RAG 评测、Agent 编排及独立产品开发中的实践取舍。</p>

<h2 id="original-writing">原创文章</h2>

### 脑机接口与人类一生记忆的储存和迁移

Ethan Yang 的叙述性文献综述与研究设计。梳理情景记忆读取、长期储存和跨脑写入的现有证据，并讨论如何验证未来的研究设想。

[中文版（Word）]({{ '/assets/documents/brain-computer-interface-memory.docx' | relative_url }}) · [英文稿（Word）]({{ '/assets/documents/episodic-memory-decoding-en.docx' | relative_url }})

英文稿题名 *What Does a Brain–Computer Interface Read During Episodic Recall?*

### 动态算力路由（Model Router）与小模型蒸馏架构方案

Ethan Yang 的架构方案。讨论语义缓存、模型路由和小模型蒸馏如何分担推理流量，并给出成本估算、部署步骤和监控指标。

[阅读全文]({{ '/notes/model-router-distillation/' | relative_url }})

<h2 id="ai-four-stages-review">人工智能四大阶段复习地图（机器学习 → 大语言模型）</h2>

一页串起机器学习、深度学习、预训练与大语言模型四个阶段的复习主线，明确每个阶段「记什么、忘什么」，内置 **Bagging 集成投票**、**RNN `batch_first` 张量形状切换**、**混淆矩阵自查** 与 **MoE 混合专家路由** 交互演示。

[打开交互版复习地图]({{ '/notes/ai-four-stages-review/' | relative_url }})

<h2 id="hello-agents">Hello-Agents · 从零开始构建智能体</h2>

Datawhale 的开源中文教程。这份阅读索引对应 **V1.0.3**，页码按该版 PDF 标注。

| 阅读问题 | 从哪里开始 |
| --- | --- |
| 智能体如何根据工具返回的结果决定下一步？ | 第 4 章「智能体经典范式构建」，第 82 页。对照 ReAct 边执行边决策与 Plan-and-Solve 先规划再执行的过程。 |
| 如何把办事流程接进 Dify？ | 第 5 章「基于低代码平台的智能体搭建」，第 115 页。可以结合[政务门户]({{ '/projects/#gov-portal' | relative_url }})，沿着一个问题追踪分类、检索、追问和回复。 |
| 什么信息值得带进下一轮对话？ | 第 8 章「记忆与检索」，第 257 页；第 9 章「上下文工程」，第 308 页。区分用户已经提供的背景和本轮需要检索的外部资料。 |
| 改过提示词或工具后，怎样判断效果？ | 第 12 章「智能体性能评估」，第 497 页。阅读时可以选一组固定问题，分别记录工具选择和最终回答是否正确。 |

[在线阅读](https://datawhalechina.github.io/hello-agents/) · [下载中文版 PDF（V1.0.3）](https://github.com/datawhalechina/hello-agents/releases/download/V1.0.3/Hello-Agents-V1.0.3-20260717.pdf)

<h2 id="understanding-ai-agent">深入理解 AI Agent：设计原理与工程实践</h2>

李博杰开源发布的中文技术书（**3.0 版**），围绕核心公式 **Agent = LLM + 上下文 + 工具**，系统拆解从上下文工程、RAG 记忆、MCP/Skills 到评估、后训练与多 Agent 协作的完整工程实践。

| 章节主题 | 核心内容速览 |
| --- | --- |
| 第 1 章 · AI Agent 入门 | 现代 Agent 组成、ReAct 循环、Harness 工程与编排模式选择。 |
| 第 2 章 · 上下文工程 | KV Cache / Prompt Cache 友好设计、系统提示词、Agent Skills、状态栏与分层上下文压缩。 |
| 第 3 章 · 用户记忆和知识库 | 记忆评估与存储格式、RAG 混合检索与重排、文件系统范式与智能体化 RAG。 |
| 第 4 章 · 工具 | 工具设计原则、MCP 与 Skill Hub 生态、海量工具的层次化组织与按需发现。 |
| 第 5–6 章 · Coding Agent 与交互扩展 | 代码作为通用 Agent 元能力、异步事件驱动、语音与 Computer Use（GUI 自动化）。 |
| 第 7 章 · Agent 的评估 | 以 τ²-bench 为例讲解成功标准、评估环境、数据集设计与自动化评估方法。 |
| 第 8–9 章 · 模型后训练与持续进化 | 预训练到 RL 四阶段全景、SFT 与强化学习、从运行轨迹构建持续进化闭环。 |
| 第 10 章 · 多 Agent 协作 | 上下文经济学、共享与独立上下文分工、Loop 工程（提议者—审核者）与 A2A 协议。 |

[开源仓库](https://github.com/bojieli/ai-agent-book) · [下载中文版 EPUB（最新版）](https://github.com/bojieli/ai-agent-book/releases/download/latest/AI-Agents-in-Depth-mn.epub) · [下载中文版 PDF（最新版）](https://github.com/bojieli/ai-agent-book/releases/download/latest/AI-Agents-in-Depth-mn.pdf)

<h2 id="retrospectives">工程与产品复盘</h2>

- **RAG 检索评测复盘：高召回率下为何仍难以正确拒答** <span class="status-pill">撰写中 · Draft</span>  
  结合 [SearchAtlas RAG Audit]({{ '/projects/#searchatlas' | relative_url }}) 实验数据，拆解同义词扩展、证据对齐与无答案拒答阈值标定。
- **独立开发《砺速 Coach》：离线视频关键点分析与本机数据演进** <span class="status-pill">撰写中 · Draft</span>  
  整理 [砺速 Coach]({{ '/independent-projects/#coach' | relative_url }}) 在 SwiftUI、Vision 关键点追踪、解码限流与本机备份恢复中的设计取舍。
