---
title: "关于我"
permalink: /
portfolio_landing: true
description: "Ethan Yang 的 AI 应用开发作品集，收录政务助手、中文意图识别、检索评测项目与智能体学习笔记。"
---

<section class="identity identity-with-portrait" aria-labelledby="profile-title">
  <div class="identity-copy">
    <p class="eyebrow">Engineering Portfolio</p>
    <h1 id="profile-title">{{ site.name }}</h1>
    <p class="identity-summary">AI 应用开发工程师，关注中文问答、意图识别与智能体评测。</p>
    <p class="profile-location" lang="en"><span>Beijing</span> · China</p>
    <div class="actions">
      <a class="button button-primary" href="#work-title">看精选项目</a>
      <a class="button" href="{{ '/cv/' | relative_url }}">查看简历</a>
    </div>
    <nav class="profile-links" aria-label="个人链接">
      <a href="mailto:yangweijun614@gmail.com">yangweijun614@gmail.com</a>
      <a href="https://github.com/{{ site.author.github }}">GitHub</a>
      <a href="{{ '/architecture/' | relative_url }}">项目架构</a>
      <a href="{{ '/notes/' | relative_url }}">学习笔记</a>
    </nav>
  </div>
  <img class="profile-portrait" src="{{ '/images/ethan-yang-portrait.jpg' | relative_url }}" alt="Ethan Yang 的个人照片" width="800" height="800" fetchpriority="high" decoding="async">
</section>

<section class="profile-card" aria-labelledby="profile-story">
  <h2 id="profile-story">从用户的一句话，到系统的下一步</h2>
  <p>“我想退款”和“退款到哪了”只差几个字，客服系统却要走两条流程。我在中文电商客服项目里带队做意图识别，也做了一个政务门户，让用户填过的办事资料能接着用在下一轮问答里。</p>
  <p>我也关心系统答错时能否找到原因。在 SearchAtlas 里，我把检索到的条款和回答里的引用逐条对照，区分是没找到依据，还是找到了却用错了。</p>
</section>

<section class="editorial-section" aria-labelledby="work-title">
  <div class="section-heading">
    <h2 id="work-title">精选项目</h2>
    <a href="{{ '/projects/' | relative_url }}">查看全部 <span aria-hidden="true">↗</span></a>
  </div>
  <div class="work-list">
    <article class="work-row">
      <p class="work-type">自主开发 · iOS</p>
      <div><h3><a href="{{ '/independent-projects/#coach' | relative_url }}">砺速 Coach · 本机教练工具</a></h3><p>把会员档案、训练视频分析、体态体测和课后复盘放进一个 iPhone 应用，帮助教练从一次训练持续跟进到下一次。</p></div>
    </article>
    <article class="work-row">
      <p class="work-type">教育问答</p>
      <div><h3><a href="{{ '/projects/#edurag' | relative_url }}">EduRAG 教育知识库问答系统</a></h3><p>常见咨询优先匹配标准答案。遇到需要课程资料的专业问题，系统检索相关片段，找回完整段落，再生成回答。</p></div>
    </article>
    <article class="work-row">
      <p class="work-type">政务问答</p>
      <div><h3><a href="{{ '/projects/#gov-portal' | relative_url }}">政务门户</a></h3><p>把表单和 Dify 助手接在一起。用户填好办事资料后可以直接追问，助手根据事项检索政策或补问材料。</p></div>
    </article>
    <article class="work-row">
      <p class="work-type">团队实战</p>
      <div><h3><a href="{{ '/projects/#ecommerce-intent-classification' | relative_url }}">中文电商客服意图识别系统</a></h3><p>担任项目负责人。团队用 fastText、BERT 和大模型逐级处理五类客服意图，在 324 条测试样本上，三级方案的准确率为 89.81%。</p></div>
    </article>
    <article class="work-row">
      <p class="work-type">多标签分类</p>
      <div><h3><a href="{{ '/projects/#stack-overflow-tagger' | relative_url }}">Stack Overflow 标签推荐系统</a></h3><p>我独立完成了数据处理、模型对比、标签推荐和离线评估。系统从 20 个候选标签中为每道技术提问选出适用的标签。</p></div>
    </article>
    <article class="work-row">
      <p class="work-type">检索评测</p>
      <div><h3><a href="{{ '/projects/#searchatlas' | relative_url }}">SearchAtlas RAG Audit</a></h3><p>在合成题集上，同义词扩展使 85 道可回答题的前五条召回率达到 98.82%，但 15 道无答案题全部未能正确拒答。</p></div>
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

<section class="editorial-section" aria-labelledby="reading-title">
  <div class="section-heading"><h2 id="reading-title">学习笔记</h2></div>
  <article class="work-row">
    <p class="work-type">智能体开发</p>
    <div><h3><a href="{{ '/notes/#hello-agents' | relative_url }}">《Hello-Agents》阅读索引</a></h3><p>按四个问题找章节：何时调用工具、怎样编排 Dify 工作流、下一轮对话该保留什么，以及如何评估一次改动。</p></div>
  </article>
</section>
