---
title: "首页"
permalink: /
portfolio_landing: true
home_intro: true
extra_css: /assets/css/home-intro.css
description: "Ethan Yang 的个人作品集与技术博客，聚焦 AI 应用工程、RAG/Agent 评测与独立 iOS 产品开发。"
---

<section class="identity identity-with-portrait" aria-labelledby="profile-title">
  <div class="identity-copy">
    <p class="eyebrow">AI Engineer  /  Independent Developer</p>
    <h1 id="profile-title">{{ site.name }}</h1>
    <p class="identity-summary">我做中文知识库问答和智能体评测，也在为健身教练开发一款离线使用的 iPhone 应用。</p>
    <div class="actions">
      <a class="button button-primary" href="#featured-work">浏览代表作</a>
      <a class="button" href="mailto:yangweijun614@gmail.com">发送邮件</a>
    </div>
    <nav class="profile-links" aria-label="外部与专题链接">
      <a href="https://github.com/{{ site.author.github }}">GitHub ↗</a>
      <a href="{{ '/architecture/' | relative_url }}">架构与权限设计</a>
      <a href="{{ '/cv/' | relative_url }}">关于我 ↗</a>
      <button type="button" id="replay" hidden>↻ 重播开场</button>
    </nav>
  </div>
  <div class="orbit">
    <img class="profile-portrait" src="{{ '/images/ethan-yang-portrait.jpg' | relative_url }}" alt="Ethan Yang 的个人照片" width="800" height="800" fetchpriority="high" decoding="async">
    <span>BEIJING · CHINA</span>
  </div>
</section>

<p class="status-now"><span class="status-label">Now</span>正在打磨《砺速 Coach》真机体验，并推进 SearchAtlas 无答案拒答评测与工程复盘。</p>

<section class="editorial-section" id="featured-work" aria-labelledby="featured-title">
  <div class="section-heading">
    <h2 id="featured-title">自研产品与代表作</h2>
    <a href="{{ '/projects/' | relative_url }}">全部作品 <span aria-hidden="true">↗</span></a>
  </div>
  <div class="featured-grid">
    <article class="featured-card">
      <canvas class="cover-art" width="1000" height="340" hidden aria-hidden="true"></canvas>
      <div class="card-top">
        <p class="work-type">自研产品 · iOS</p>
        <span class="card-metric">离线原生 · v0.13</span>
      </div>
      <h3><a href="{{ '/independent-projects/#coach' | relative_url }}">砺速 Coach · 本机教练工具</a></h3>
      <p>把会员档案、训练视频人体关键点分析、体态体测和课后复盘放进一个离线 iPhone 应用，帮助教练从一次训练持续跟进到下一次。</p>
      <ul class="tag-list" aria-label="技术栈">
        <li>SwiftUI</li>
        <li>Vision</li>
        <li>AVFoundation</li>
      </ul>
    </article>
    <article class="featured-card">
      <canvas class="cover-art" width="1000" height="340" hidden aria-hidden="true"></canvas>
      <div class="card-top">
        <p class="work-type">代表作 · 检索评测</p>
        <span class="card-metric">Top-5 召回 98.82%</span>
      </div>
      <h3><a href="{{ '/projects/#searchatlas' | relative_url }}">SearchAtlas RAG Audit</a></h3>
      <p>串联中文问答的改写、召回与引用证据图并离线核验；同义词扩展显著提升召回，同时暴露 15 道无答案题 0 拒答的基线问题。</p>
      <ul class="tag-list" aria-label="技术栈">
        <li>Python</li>
        <li>BM25</li>
        <li>RAG 评测</li>
      </ul>
    </article>
  </div>
</section>

<section class="profile-card" aria-labelledby="profile-story">
  <h2 id="profile-story">从用户的一句话，到系统的下一步</h2>
  <p>“我想退款”和“退款到哪了”只差几个字，客服系统却要走两条流程。我在中文电商客服项目里带队做意图识别，也做了一个政务门户，让用户填过的办事资料能接着用在下一轮问答里。</p>
  <p>我也关心系统答错时能否找到原因。在 SearchAtlas 里，我把检索到的条款和回答里的引用逐条对照，区分是没找到依据，还是找到了却用错了。</p>
</section>

<section class="editorial-section" aria-labelledby="engineering-title">
  <div class="section-heading">
    <h2 id="engineering-title">AI 工程实践</h2>
    <a href="{{ '/projects/' | relative_url }}">更多项目与案例 <span aria-hidden="true">↗</span></a>
  </div>
  <div class="compact-list">
    <article class="compact-row">
      <div class="compact-main">
        <h3><a href="{{ '/projects/#edurag' | relative_url }}">EduRAG 教育知识库问答系统</a></h3>
        <p>高频咨询优先走缓存与 BM25 复用标准答案，专业问题进入 Milvus 混合检索并回溯完整段落重排。</p>
      </div>
      <ul class="tag-list compact-tags" aria-label="技术标签">
        <li>Milvus</li>
        <li>Redis</li>
        <li>RAGAS</li>
      </ul>
    </article>
    <article class="compact-row">
      <div class="compact-main">
        <h3><a href="{{ '/projects/#gov-portal' | relative_url }}">政务门户</a></h3>
        <p>打通办事表单与 Dify 助手，表单资料直接带入多轮追问并按事项分流政策检索与流式回复。</p>
      </div>
      <ul class="tag-list compact-tags" aria-label="技术标签">
        <li>Dify</li>
        <li>Python</li>
        <li>工作流</li>
      </ul>
    </article>
    <article class="compact-row">
      <div class="compact-main">
        <h3><a href="{{ '/projects/#ecommerce-intent-classification' | relative_url }}">中文电商客服意图识别系统</a></h3>
        <p>担任项目负责人，fastText → BERT → 大模型三级级联在 324 条测试集达 89.81% 准确率，大模型调用率仅 6.48%。</p>
      </div>
      <ul class="tag-list compact-tags" aria-label="技术标签">
        <li>FastAPI</li>
        <li>BERT</li>
        <li>三级级联</li>
      </ul>
    </article>
  </div>
</section>

<section class="editorial-section" aria-labelledby="skills-title">
  <div class="section-heading"><h2 id="skills-title">技术方向</h2></div>
  <dl class="skill-grid">
    <div><dt>应用开发</dt><dd>Python · FastAPI · Docker · SwiftUI</dd></div>
    <div><dt>检索与证据</dt><dd>BM25 · Milvus · 重排 · 引用校验</dd></div>
    <div><dt>Agent 与工具</dt><dd>LangGraph · Function Calling · MCP</dd></div>
    <div><dt>评测与工程</dt><dd>pytest · Git · 推理压测 · 日志定位</dd></div>
  </dl>
</section>

<section class="editorial-section" aria-labelledby="articles-title">
  <div class="section-heading">
    <h2 id="articles-title">最新文章</h2>
    <a href="{{ '/notes/' | relative_url }}">全部文章 <span aria-hidden="true">↗</span></a>
  </div>
  <div class="work-list article-list">
    <article class="work-row">
      <p class="work-type">原创文章</p>
      <div>
        <h3><a href="{{ '/notes/#original-writing' | relative_url }}">脑机接口与人类一生记忆的储存和迁移</a></h3>
        <p>关于情景记忆读取、长期储存与跨脑写入的文献综述及研究设计，含中英文稿。</p>
      </div>
    </article>
    <article class="work-row">
      <p class="work-type">复习地图 · 交互笔记</p>
      <div>
        <h3><a href="{{ '/notes/ai-four-stages-review/' | relative_url }}">人工智能四大阶段复习地图（机器学习 → 大语言模型）</a></h3>
        <p>一页串起机器学习、深度学习、预训练与 LLM 核心主线，内置集成投票、混淆矩阵自查、RNN 输入形状与 MoE 路由交互演示。</p>
      </div>
    </article>
    <article class="work-row">
      <p class="work-type">阅读索引 · 开源电子书</p>
      <div>
        <h3><a href="{{ '/notes/#understanding-ai-agent' | relative_url }}">《深入理解 AI Agent：设计原理与工程实践》阅读索引与 EPUB</a></h3>
        <p>李博杰 3.0 版开源教程，覆盖上下文工程、KV Cache、RAG 记忆、MCP/Skills、评估基准、后训练与多 Agent 协作，附 EPUB 下载。</p>
      </div>
    </article>
    <article class="work-row">
      <p class="work-type">阅读索引 · 智能体开发</p>
      <div>
        <h3><a href="{{ '/notes/#hello-agents' | relative_url }}">《Hello-Agents》阅读索引</a></h3>
        <p>按四个问题找章节：何时调用工具、怎样编排 Dify 工作流、下一轮对话该保留什么，以及如何评估一次改动。</p>
      </div>
    </article>
    <!-- 预留复盘文章 1：正文完成后将 <span class="article-draft-title"> 替换为 <a href="..."> -->
    <article class="work-row is-draft">
      <p class="work-type">工程复盘 <span class="status-pill">撰写中 · Draft</span></p>
      <div>
        <h3><span class="article-draft-title">RAG 检索评测复盘：高召回率下为何仍难以正确拒答</span></h3>
        <p>结合 SearchAtlas RAG Audit 实验数据，拆解同义词扩展、证据对齐与无答案拒答阈值标定的取舍。</p>
      </div>
    </article>
    <!-- 预留复盘文章 2：正文完成后将 <span class="article-draft-title"> 替换为 <a href="..."> -->
    <article class="work-row is-draft">
      <p class="work-type">产品复盘 <span class="status-pill">撰写中 · Draft</span></p>
      <div>
        <h3><span class="article-draft-title">独立开发《砺速 Coach》：离线视频关键点分析与本机数据演进</span></h3>
        <p>记录从零构建 iOS 教练工具时的视频解码限流、Vision 关键点关联与本机备份恢复设计。</p>
      </div>
    </article>
  </div>
</section>
