---
title: "关于我"
permalink: /
portfolio_landing: true
---

<section class="identity" aria-labelledby="profile-title">
  <p class="eyebrow">Engineering Portfolio</p>
  <h1 id="profile-title">{{ site.name }}</h1>
  <p class="identity-summary">AI 应用开发工程师，专注于 Agent、知识检索与应用评测。</p>
  <p class="profile-location" lang="en"><span>Beijing</span> · China</p>
  <div class="actions">
    <a class="button button-primary" href="{{ '/cv/' | relative_url }}">查看简历</a>
    <a class="button" href="{{ '/projects/' | relative_url }}">浏览项目</a>
  </div>
  <nav class="profile-links" aria-label="个人链接">
    <a href="https://github.com/{{ site.author.github }}">GitHub</a>
    <a href="{{ '/architecture/' | relative_url }}">项目架构</a>
    <a href="{{ '/notes/' | relative_url }}">学习笔记</a>
  </nav>
</section>

<section class="profile-card" aria-labelledby="profile-story">
  <h2 id="profile-story">让知识库的回答有据可查</h2>
  <p>我做中文知识库问答和 Agent 工具工作流。遇到一个答错的问题，我会沿着查询改写、检索结果和最终引用往回查，找到证据在哪一步丢失。SearchAtlas RAG Audit 记录的就是这条路径。</p>
  <div class="audit-note">
    <a href="{{ '/projects/#searchatlas' | relative_url }}">SearchAtlas 离线评测 <span aria-hidden="true">↗</span></a>
    <p>在 100 道合成标注题中，使用同义词扩展的 BM25 在 85 道可回答题上的 Recall@5 为 98.82%；15 道无答案题中，系统正确拒答了 0 道。</p>
  </div>
</section>

<section class="editorial-section" aria-labelledby="work-title">
  <div class="section-heading">
    <h2 id="work-title">精选项目</h2>
    <a href="{{ '/projects/' | relative_url }}">查看全部 <span aria-hidden="true">↗</span></a>
  </div>
  <div class="work-list">
    <article class="work-row">
      <p class="work-type">智能体应用</p>
      <div><h3><a href="{{ '/projects/#gov-portal' | relative_url }}">政务门户</a></h3><p>把办事表单和政务问答接到同一段对话里，支持政策查询、材料追问和办事网点查询。</p></div>
    </article>
    <article class="work-row">
      <p class="work-type">离线评测</p>
      <div><h3><a href="{{ '/projects/#searchatlas' | relative_url }}">SearchAtlas RAG Audit</a></h3><p>把查询改写、召回结果和最终引用串成证据图，逐题定位漏召回、漏引用和引文错误。</p></div>
    </article>
    <article class="work-row">
      <p class="work-type">开源演示</p>
      <div><h3><a href="{{ '/architecture/' | relative_url }}">企业知识库与审批查询 Agent</a></h3><p>用模拟数据演示带版本的制度问答、按角色过滤，以及本人审批查询。</p></div>
    </article>
    <article class="work-row">
      <p class="work-type">方案设计</p>
      <div><h3><a href="{{ '/projects/#code-agent' | relative_url }}">Code Agent 与回归评测</a></h3><p>设计候选补丁、隔离测试与人工复核流程，对比单轮生成和测试反馈修订。</p></div>
    </article>
  </div>
</section>

<section class="editorial-section" aria-labelledby="skills-title">
  <div class="section-heading"><h2 id="skills-title">技术方向</h2></div>
  <dl class="skill-grid">
    <div><dt>应用开发</dt><dd>Python · FastAPI · Docker</dd></div>
    <div><dt>检索与证据</dt><dd>BM25 · Milvus · 重排 · 引用校验</dd></div>
    <div><dt>Agent 与工具</dt><dd>LangGraph · Function Calling · MCP</dd></div>
    <div><dt>评测与工程</dt><dd>pytest · Git · 推理压测 · 日志定位</dd></div>
  </dl>
</section>
