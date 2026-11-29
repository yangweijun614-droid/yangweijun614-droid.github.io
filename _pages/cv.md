---
title: "简历"
permalink: /cv/
---

<p class="page-intro">杨伟俊 · AI 应用开发工程师 · 北京</p>

专注 Agent 与大模型应用开发，有 Python 后端、RAG 检索、工具编排和应用评测的项目实践。尤其关注证据是否能追溯到原文，权限检查是否在检索与业务服务中生效。

[GitHub](https://github.com/yangweijun614-droid)

## 教育与学习

- **南开大学** · 本科 · 2019.09 至 2023.07
- **人工智能大模型开发课程** · 2026.11 起在读

## 专业技能

- **Python 后端**：用 FastAPI 封装接口，处理参数校验和流式响应，通过 Docker 交付运行环境。
- **检索与证据**：结合 BM25 和向量召回，按权限过滤并重排，检查引用一致性和证据不足时的拒答。
- **Agent 与工具**：用 LangGraph 管理状态和分支，通过 Function Calling 生成参数，用 MCP 接入业务工具。
- **应用评测**：使用固定题集检查检索、引用及工具结果，通过日志和 pytest 定位回归。具备推理压测相关实践。

## 项目经历

- **SearchAtlas RAG Audit**：基于开源项目开发中文轨迹审计、证据图与离线评测。 [评测结果]({{ '/projects/#searchatlas' | relative_url }})
- **企业知识库与审批查询 Agent**：用模拟数据实现条款问答、权限过滤及本人审批查询。 [架构设计]({{ '/architecture/' | relative_url }})
- **Code Agent 与回归评测**：设计候选补丁、隔离测试与人工复核流程。 [方案说明]({{ '/projects/#code-agent' | relative_url }})
