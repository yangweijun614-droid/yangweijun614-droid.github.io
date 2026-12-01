---
title: "关于我"
permalink: /
portfolio_landing: true
---

<section class="identity" aria-labelledby="intro-title">
  <div class="identity-main">
    <p class="eyebrow">AI 应用开发工程师</p>
    <h1 id="intro-title">杨伟俊</h1>
    <p class="identity-summary">我做能给出可信证据的 AI 应用。</p>
    <p class="identity-detail">近期关注中文知识库问答、Agent 工具工作流和应用评测。从检索和权限过滤，到引用核查和回归测试，我希望每一步都有迹可循。</p>
    <div class="actions">
      <a class="button button-primary" href="{{ '/cv/' | relative_url }}">查看简历 <span aria-hidden="true">↗</span></a>
      <a class="button" href="{{ '/projects/' | relative_url }}">浏览项目</a>
      <a class="button" href="https://github.com/{{ site.author.github }}">GitHub <span aria-hidden="true">↗</span></a>
    </div>
  </div>
  <aside class="evidence" aria-labelledby="audit-title">
    <h2 id="audit-title"><a href="{{ '/projects/#searchatlas' | relative_url }}">SearchAtlas RAG Audit <span aria-hidden="true">↗</span></a></h2>
    <dl class="score-list">
      <div><dt>前 5 条结果的证据召回率</dt><dd>98.82%</dd></div>
      <div><dt>离线评测标注题</dt><dd>100<span> 道</span></dd></div>
      <div><dt>无答案题正确拒答</dt><dd>0 / 15</dd></div>
    </dl>
    <p>合成题集 · BM25 同义词扩展。召回率按 85 道可回答题统计。</p>
  </aside>
</section>

<section class="editorial-section" aria-labelledby="work-title">
  <div class="section-heading">
    <h2 id="work-title">精选项目</h2>
    <a href="{{ '/projects/' | relative_url }}">查看全部 <span aria-hidden="true">↗</span></a>
  </div>
  <div class="work-list">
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
