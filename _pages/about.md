---
title: "关于我"
permalink: /
portfolio_home: true
---

<section class="hero" aria-labelledby="intro-title">
  <div class="hero-copy">
    <p class="hero-role">AI 应用开发工程师</p>
    <h1 id="intro-title">杨伟俊<span aria-hidden="true">.</span></h1>
    <p class="hero-description">我关注能查到证据、能调用工具、也能用测试说明效果的 AI 应用。近期主要在做中文知识库问答、Agent 工作流和应用评测。</p>
    <div class="hero-actions">
      <a class="button button-primary" href="{{ '/projects/' | relative_url }}">浏览项目 <span aria-hidden="true">↗</span></a>
      <a class="button button-light" href="{{ '/cv/' | relative_url }}">查看简历</a>
    </div>
  </div>
  <div class="hero-feature">
    <p class="feature-label">SearchAtlas RAG Audit</p>
    <h2>中文问答证据链审计</h2>
    <p>用检索轨迹定位漏召回、漏引用，以及引用与原文不符的问题。</p>
    <div class="feature-stat">
      <span><strong>98.82%</strong><small>扩展后 Recall@5</small></span>
      <span><strong>100</strong><small>合成标注题</small></span>
    </div>
    <a href="{{ '/projects/#searchatlas' | relative_url }}">查看评测结果 <span aria-hidden="true">↗</span></a>
  </div>
</section>

<section class="home-section" aria-labelledby="projects-heading">
  <div class="section-heading">
    <h2 id="projects-heading">精选项目</h2>
    <a href="{{ '/projects/' | relative_url }}">全部项目 <span aria-hidden="true">↗</span></a>
  </div>
  <div class="project-grid">
    <article class="project-card">
      <p class="card-topic">RAG 评测 · 个人项目</p>
      <h3><a href="{{ '/projects/#searchatlas' | relative_url }}">SearchAtlas RAG Audit</a></h3>
      <p>把查询改写、检索结果与最终引用串成证据图，用固定题集比较检索策略。</p>
    </article>
    <article class="project-card">
      <p class="card-topic">Agent · 开源演示</p>
      <h3><a href="{{ '/architecture/' | relative_url }}">企业知识库与审批查询 Agent</a></h3>
      <p>用虚构制度和模拟单据演示带条款出处的问答、按角色过滤检索和本人审批查询。</p>
    </article>
    <article class="project-card">
      <p class="card-topic">代码生成 · 方案设计</p>
      <h3><a href="{{ '/projects/#code-agent' | relative_url }}">Code Agent 与回归评测</a></h3>
      <p>设计候选补丁、隔离测试和人工复核流程，比较单轮生成与测试反馈修订。</p>
    </article>
  </div>
</section>

<section class="home-section" aria-labelledby="skills-heading">
  <div class="section-heading"><h2 id="skills-heading">技术方向</h2></div>
  <dl class="skill-grid">
    <div><dt>应用开发</dt><dd>Python · FastAPI · Docker</dd></div>
    <div><dt>检索与证据</dt><dd>BM25 · Milvus · 重排 · 引用校验</dd></div>
    <div><dt>Agent 与工具</dt><dd>LangGraph · Function Calling · MCP</dd></div>
    <div><dt>评测与工程</dt><dd>pytest · Git · 推理压测 · 日志定位</dd></div>
  </dl>
</section>
