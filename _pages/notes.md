---
title: "文章"
permalink: /notes/
---

<p class="page-intro">收录技术阅读索引与项目工程复盘，记录 RAG 评测、Agent 编排及独立产品开发中的实践取舍。</p>

<h2 id="hello-agents">Hello-Agents · 从零开始构建智能体</h2>

Datawhale 的开源中文教程。这份阅读索引对应 **V1.0.3**，页码按该版 PDF 标注。

| 阅读问题 | 从哪里开始 |
| --- | --- |
| 智能体如何根据工具返回的结果决定下一步？ | 第 4 章「智能体经典范式构建」，第 82 页。对照 ReAct 边执行边决策与 Plan-and-Solve 先规划再执行的过程。 |
| 如何把办事流程接进 Dify？ | 第 5 章「基于低代码平台的智能体搭建」，第 115 页。可以结合[政务门户]({{ '/projects/#gov-portal' | relative_url }})，沿着一个问题追踪分类、检索、追问和回复。 |
| 什么信息值得带进下一轮对话？ | 第 8 章「记忆与检索」，第 257 页；第 9 章「上下文工程」，第 308 页。区分用户已经提供的背景和本轮需要检索的外部资料。 |
| 改过提示词或工具后，怎样判断效果？ | 第 12 章「智能体性能评估」，第 497 页。阅读时可以选一组固定问题，分别记录工具选择和最终回答是否正确。 |

[在线阅读](https://datawhalechina.github.io/hello-agents/) · [下载中文版 PDF（V1.0.3）](https://github.com/datawhalechina/hello-agents/releases/download/V1.0.3/Hello-Agents-V1.0.3-20260717.pdf)

<h2 id="retrospectives">工程与产品复盘</h2>

- **RAG 检索评测复盘：高召回率下为何仍难以正确拒答** <span class="status-pill">撰写中 · Draft</span>  
  结合 [SearchAtlas RAG Audit]({{ '/projects/#searchatlas' | relative_url }}) 实验数据，拆解同义词扩展、证据对齐与无答案拒答阈值标定。
- **独立开发《砺速 Coach》：离线视频关键点分析与本机数据演进** <span class="status-pill">撰写中 · Draft</span>  
  整理 [砺速 Coach]({{ '/independent-projects/#coach' | relative_url }}) 在 SwiftUI、Vision 关键点追踪、解码限流与本机备份恢复中的设计取舍。
