---
title: "关于"
permalink: /cv/
portfolio_landing: true
---

<section class="identity" aria-labelledby="profile-title">
  <p class="eyebrow">About &amp; CV</p>
  <h1 id="profile-title">{{ site.name }}</h1>
  <p class="identity-summary">AI 应用开发工程师 &amp; 独立产品开发者，专注于 Agent、知识检索评测与原生 iOS 工具开发。</p>
  <p class="profile-location" lang="en"><span>Beijing</span> · China</p>
  <div class="actions">
    <a class="button button-primary" href="#experience">查看项目经历</a>
    <a class="button" href="mailto:yangweijun614@gmail.com">联系我</a>
  </div>
  <nav class="profile-links" aria-label="个人链接与简历目录">
    <a href="https://github.com/{{ site.author.github }}">GitHub ↗</a>
    <a href="#capabilities">专业技能</a>
    <a href="#education">教育与学习</a>
    <a href="{{ '/independent-projects/' | relative_url }}">自研产品与专利</a>
  </nav>
</section>

<section class="profile-card" aria-labelledby="profile-story">
  <h2 id="profile-story">从 Python 后端到 AI 应用开发</h2>
  <p>我用 Python 和 FastAPI 开发后端接口，用 LangGraph 编排工具调用。在企业知识库项目里，我把权限过滤放进检索流程，让回答指向具体条款。在 SearchAtlas 项目里，我用固定题集追踪每次改动对召回、引用和拒答的影响。</p>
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
