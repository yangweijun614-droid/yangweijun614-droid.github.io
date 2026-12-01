---
title: "简历"
permalink: /cv/
portfolio_landing: true
---

<section class="identity cv-identity" aria-labelledby="cv-title">
  <div class="identity-main">
    <p class="eyebrow">AI 应用开发工程师 · 北京</p>
    <h1 id="cv-title">杨伟俊</h1>
    <p class="identity-summary">Agent、RAG 与应用评测</p>
    <p class="identity-detail">有 Python 后端、检索、工具编排和应用评测的项目实践。关注回答能否追溯到原文、权限是否落实，以及改动能否通过固定题集验证。</p>
    <div class="actions">
      <a class="button button-primary" href="#experience">查看项目经历 <span aria-hidden="true">↓</span></a>
      <a class="button" href="https://github.com/{{ site.author.github }}">GitHub <span aria-hidden="true">↗</span></a>
    </div>
  </div>
  <nav class="cv-index" aria-label="简历目录">
    <a href="#experience">项目经历 <span aria-hidden="true">↓</span></a>
    <a href="#capabilities">专业技能 <span aria-hidden="true">↓</span></a>
    <a href="#education">教育与学习 <span aria-hidden="true">↓</span></a>
  </nav>
</section>

<section class="editorial-section" id="experience" aria-labelledby="experience-title">
  <div class="section-heading"><h2 id="experience-title">项目经历</h2></div>
  <div class="work-list">
    <article class="work-row">
      <p class="work-type">个人项目</p>
      <div><h3><a href="{{ '/projects/#searchatlas' | relative_url }}">SearchAtlas RAG Audit</a></h3><p>基于开源 SearchAtlas 开发中文检索轨迹审计和离线评测，核对条款是否被检索、引用及准确转述。</p></div>
    </article>
    <article class="work-row">
      <p class="work-type">开源演示</p>
      <div><h3><a href="{{ '/architecture/' | relative_url }}">企业知识库与审批查询 Agent</a></h3><p>实现带条款出处的报销制度问答与本人审批查询，使用虚构制度、模拟单据和只读工具。</p></div>
    </article>
    <article class="work-row">
      <p class="work-type">待实测</p>
      <div><h3><a href="{{ '/projects/#code-agent' | relative_url }}">Code Agent 与回归评测</a></h3><p>设计候选补丁、隔离测试与人工复核流程，预设原有测试和独立验收两道检查。</p></div>
    </article>
  </div>
</section>

<section class="editorial-section" id="capabilities" aria-labelledby="capabilities-title">
  <div class="section-heading"><h2 id="capabilities-title">专业技能</h2></div>
  <dl class="skill-grid">
    <div><dt>Python 后端</dt><dd>用 FastAPI 封装接口，处理参数校验和流式响应，通过 Docker 交付运行环境。</dd></div>
    <div><dt>检索与证据</dt><dd>融合 BM25 和向量召回，按权限过滤并重排，检查引用一致性和无答案题的拒答。</dd></div>
    <div><dt>Agent 与工具</dt><dd>用 LangGraph 管理状态和分支，通过 Function Calling 生成参数，用 MCP 接入业务工具。</dd></div>
    <div><dt>应用评测</dt><dd>用固定题集检查检索、引用及工具结果，通过日志和 pytest 定位回归，开展推理压测。</dd></div>
  </dl>
</section>

<section class="editorial-section" id="education" aria-labelledby="education-title">
  <div class="section-heading"><h2 id="education-title">教育与学习</h2></div>
  <ol class="education-list">
    <li><time datetime="2026-11">2026.11 起</time><div><h3>人工智能大模型开发课程</h3><p>在读</p></div></li>
    <li><span>2019.09 – 2023.07</span><div><h3>南开大学</h3><p>本科</p></div></li>
  </ol>
</section>
