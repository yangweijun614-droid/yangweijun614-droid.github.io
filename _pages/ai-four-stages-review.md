---
title: "人工智能四大阶段复习地图"
permalink: /notes/ai-four-stages-review/
portfolio_landing: true
extra_css: /assets/css/review-map.css
description: "从机器学习、深度学习、预训练到大语言模型的四大阶段复习地图，附交互式集成投票、RNN 张量形状切换与 MoE 混合专家演示及原版 PDF 下载。"
---

<div class="rm-page">
  <div class="rm-topbar">
    <a class="rm-back" href="{{ '/notes/' | relative_url }}">← 返回文章列表</a>
    <a class="rm-btn-sm" href="{{ '/assets/pdfs/ai-four-stages-review-map.pdf' | relative_url }}">下载原版 PDF（10 页 · 1.0 MB）↗</a>
  </div>

  <section class="rm-hero" aria-labelledby="rm-title">
    <p class="eyebrow">Review · 从机器学习到大语言模型</p>
    <h1 id="rm-title">人工智能四大阶段复习地图</h1>
    <p class="rm-subtitle">一节课串起四个阶段：每个阶段记什么、忘什么，这一页划完。</p>
    <ol class="rm-stage-list">
      <li class="rm-stage-item">
        <span class="rm-num">01</span>
        <div class="rm-stage-text"><strong>机器学习</strong><span>干苦力：特征工程、调优全是人来</span></div>
        <span class="rm-badge">阶段①</span>
      </li>
      <li class="rm-stage-item">
        <span class="rm-num">02</span>
        <div class="rm-stage-text"><strong>深度学习</strong><span>特征工程交给程序（隐藏层）</span></div>
        <span class="rm-badge">阶段②</span>
      </li>
      <li class="rm-stage-item">
        <span class="rm-num">03</span>
        <div class="rm-stage-text"><strong>预训练</strong><span>别人训好的拿来用、可微调</span></div>
        <span class="rm-badge">2018–2022</span>
      </li>
      <li class="rm-stage-item">
        <span class="rm-num">04</span>
        <div class="rm-stage-text"><strong>大语言模型</strong><span>参数量为王，MoE 与微调降成本</span></div>
        <span class="rm-badge">2022底—</span>
      </li>
    </ol>
    <blockquote class="rm-quote">
      <p>「大家来的目的是高薪就业，我来的目的就是帮你高薪就业。」</p>
      <footer>—— 讲师开场立的规矩</footer>
    </blockquote>
  </section>

  <!-- PART 1 -->
  <div class="rm-part-header">
    <span class="rm-part-tag">PART 1</span>
    <h2>阶段①②：机器学习与深度学习</h2>
    <p class="rm-part-sub">哪些必须会、哪些该忘就忘——先把底子划出来</p>
  </div>

  <!-- ML-01 -->
  <section class="rm-card" aria-labelledby="ml-01">
    <p class="rm-card-code">ML-01 · Main Line</p>
    <h3 id="ml-01">机器学习主线：KNN 走到集成学习</h3>
    <p>标签是离散的：电影分成动作片、喜剧片、爱情片，这就是分类问题。主线只有三站：</p>
    <div class="rm-flow">
      <div class="rm-node"><strong>KNN · K近邻</strong><span>按最近的邻居判（一人说了算）</span></div>
      <span class="rm-arrow" aria-hidden="true">↓</span>
      <div class="rm-flow-branch">
        <div class="rm-node rm-node-muted"><strong>逻辑回归</strong><span>因时长拿掉</span></div>
        <div class="rm-node"><strong>决策树</strong><span>集成学习的底层</span></div>
      </div>
      <span class="rm-arrow" aria-hidden="true">↓</span>
      <div class="rm-node"><strong>集成学习</strong><span>多棵树投票定案</span></div>
      <span class="rm-arrow" aria-hidden="true">↓</span>
      <div class="rm-node rm-node-teal"><strong>随机森林</strong><span>bagging 思想</span></div>
    </div>
    <p>课程大纲是讲师自己定的：逻辑回归等因时长拿掉。集成学习底层全是树，决策树是必经一站；bagging、boosting 两种思想里只走 bagging，长成随机森林，boosting 不聊。</p>

    <div class="rm-demo" id="demo-bagging">
      <div class="rm-demo-head">
        <span class="rm-demo-title">DEMO · 集成投票：给新电影定类型</span>
        <span class="rm-demo-tag">交互示例 · 点击改票</span>
      </div>
      <p style="margin:0 0 12px;color:var(--muted);font-size:.86rem;">KNN：一个模型说了算 → <strong style="color:var(--rm-teal);">集成学习：多棵树投票</strong></p>
      <div class="rm-trees" id="rm-trees"></div>
      <div class="rm-vote-bars" id="rm-vote-bars"></div>
      <div class="rm-demo-result" id="rm-vote-result">最终分类：动作片（3 / 5 票）</div>
      <div class="rm-demo-actions">
        <button type="button" class="rm-btn-sm" id="rm-random-vote">换一组示例投票</button>
        <span style="color:var(--muted);font-size:.82rem;">点每棵树的票可以改票，票多者胜——这就是 bagging 的骨架。</span>
      </div>
    </div>
  </section>

  <!-- ML-02 -->
  <section class="rm-card" aria-labelledby="ml-02">
    <p class="rm-card-code">ML-02 · Scope</p>
    <h3 id="ml-02">无监督很难遇上，日常主攻分类</h3>
    <p>讲师划的两件事之一：把算法归类数清楚——回归几个、分类几个、聚类几个。日常就三类：</p>
    <div class="rm-grid-3">
      <div class="rm-mini-card">
        <h4>回归</h4>
        <p>日常遇到得少，会着就行。</p>
      </div>
      <div class="rm-mini-card">
        <h4>分类</h4>
        <p>标签离散（电影类型），日常主力。</p>
      </div>
      <div class="rm-mini-card">
        <h4>聚类 <span class="rm-badge">无监督</span></h4>
        <p>没有标签，只能按样本相似性分。</p>
      </div>
    </div>
    <div class="rm-bar-ratio" aria-hidden="true">
      <div class="rm-bar-sup"></div>
      <div class="rm-bar-unsup"></div>
    </div>
    <div class="rm-legend">
      <span><i class="rm-dot" style="background:var(--rm-blue);"></i>有监督（回归＋分类）· 90% 以上的日常</span>
      <span><i class="rm-dot" style="background:var(--rm-teal);"></i>无监督 · 只有开荒才用</span>
    </div>
    <div class="rm-callout">
      无监督只有「开荒」才用得上：全国乃至全球没有一家公司做过、没有任何先验和参考，从零开一个领域。而且就算开了荒，聚类最后也会转成分类问题。
    </div>
    <div class="rm-callout rm-callout-accent">结论：会回归、会分类就够，日常主力是分类。</div>
    <div class="rm-callout">讲师的减法贯穿全课：用不到的先放下（无监督、boosting、逻辑回归）；简历要写的、后面要用的，才是重点。</div>
  </section>

  <!-- ML-03 -->
  <section class="rm-card" aria-labelledby="ml-03">
    <p class="rm-card-code">ML-03 · Metrics</p>
    <h3 id="ml-03">评估指标两组，混淆矩阵自查</h3>
    <p>两件事之二：评估指标。回归和分类各背一组：</p>
    <div class="rm-grid-2">
      <div class="rm-mini-card">
        <h4>回归怎么评</h4>
        <div class="rm-pill-row">
          <span class="rm-pill">MAE</span>
          <span class="rm-pill">MSE</span>
          <span class="rm-pill">RMSE</span>
        </div>
      </div>
      <div class="rm-mini-card">
        <h4>分类怎么评</h4>
        <div class="rm-pill-row">
          <span class="rm-pill">准确率</span>
          <span class="rm-pill">精确率</span>
          <span class="rm-pill">F1 值</span>
          <span class="rm-pill">召回率</span>
        </div>
      </div>
    </div>
    <div class="rm-matrix-wrap">
      <div class="rm-matrix" id="rm-matrix">
        <span></span><span>预测：正（第1列）</span><span>预测：负（第2列）</span>
        <span>真实：正</span>
        <button type="button" class="rm-cell" data-ans="TP（真正例）">?</button>
        <button type="button" class="rm-cell" data-ans="FN（假负例）">?</button>
        <span>真实：负</span>
        <button type="button" class="rm-cell" data-ans="FP（假正例）">?</button>
        <button type="button" class="rm-cell" data-ans="TN（真负例）">?</button>
      </div>
      <div>
        <p style="color:var(--muted);font-size:.88rem;margin:0 0 8px;">精确率 = 哪格 ÷ 哪格？</p>
        <button type="button" class="rm-btn-sm" id="rm-reveal-matrix">点击翻开自查参考</button>
        <p id="rm-matrix-formula" style="margin-top:8px;font-size:.84rem;color:var(--rm-teal);display:none;">精确率 Precision = TP ÷ (TP + FP)；召回率 Recall = TP ÷ (TP + FN)</p>
      </div>
    </div>
    <div class="rm-callout">讲师刻意不带过：第一行第一列、第二列各是啥，精确率用哪格除哪格——先自己想一遍，再点卡片核对。</div>
  </section>

  <!-- DL-01 -->
  <section class="rm-card" aria-labelledby="dl-01">
    <p class="rm-card-code">DL-01 · Core &amp; Fork</p>
    <h3 id="dl-01">深度学习三大件与 ANN 去向</h3>
    <p>机器学习和深度学习最大的区别就一条：特征工程以前人来干，现在交给程序（隐藏层）。深度学习本身只抓三大件：</p>
    <div class="rm-pill-row">
      <span class="rm-pill rm-pill-accent">前向传播</span>
      <span class="rm-pill rm-pill-accent">损失函数</span>
      <span class="rm-pill rm-pill-accent">反向传播</span>
    </div>
    <div class="rm-callout">就这仨，其他内容该忘就忘。课程顺序：先学框架 <strong>PyTorch</strong>，再学 <strong>ANN（人工神经网络）</strong>。</div>
    <div class="rm-svg-wrap" aria-label="ANN 前向全连与本层隔离示意图">
      <svg viewBox="0 0 420 175" width="420" height="175" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g stroke="currentColor" stroke-opacity="0.25" stroke-width="1.2">
          <line x1="90" y1="45" x2="210" y2="32"/><line x1="90" y1="45" x2="210" y2="66"/><line x1="90" y1="45" x2="210" y2="100"/><line x1="90" y1="45" x2="210" y2="134"/>
          <line x1="90" y1="83" x2="210" y2="32"/><line x1="90" y1="83" x2="210" y2="66"/><line x1="90" y1="83" x2="210" y2="100"/><line x1="90" y1="83" x2="210" y2="134"/>
          <line x1="90" y1="121" x2="210" y2="32"/><line x1="90" y1="121" x2="210" y2="66"/><line x1="90" y1="121" x2="210" y2="100"/><line x1="90" y1="121" x2="210" y2="134"/>
          <line x1="210" y1="32" x2="330" y2="64"/><line x1="210" y1="66" x2="330" y2="64"/><line x1="210" y1="100" x2="330" y2="64"/><line x1="210" y1="134" x2="330" y2="64"/>
          <line x1="210" y1="32" x2="330" y2="102"/><line x1="210" y1="66" x2="330" y2="102"/><line x1="210" y1="100" x2="330" y2="102"/><line x1="210" y1="134" x2="330" y2="102"/>
        </g>
        <ellipse cx="210" cy="83" rx="26" ry="66" stroke="var(--rm-teal)" stroke-dasharray="5 4" stroke-width="1.4" fill="var(--rm-teal)" fill-opacity="0.08"/>
        <circle cx="90" cy="45" r="7" fill="var(--rm-blue)"/><circle cx="90" cy="83" r="7" fill="var(--rm-blue)"/><circle cx="90" cy="121" r="7" fill="var(--rm-blue)"/>
        <circle cx="210" cy="32" r="7" fill="var(--rm-teal)"/><circle cx="210" cy="66" r="7" fill="var(--rm-teal)"/><circle cx="210" cy="100" r="7" fill="var(--rm-teal)"/><circle cx="210" cy="134" r="7" fill="var(--rm-teal)"/>
        <circle cx="330" cy="64" r="7" fill="var(--rm-blue)"/><circle cx="330" cy="102" r="7" fill="var(--rm-blue)"/>
        <text x="150" y="20" fill="var(--muted)" font-size="11" text-anchor="middle">前向全连</text>
        <text x="274" y="24" fill="var(--rm-teal)" font-size="11" text-anchor="middle">本层隔离</text>
        <text x="90" y="162" fill="var(--ink)" font-size="12" text-anchor="middle">输入层</text>
        <text x="210" y="162" fill="var(--ink)" font-size="12" text-anchor="middle">隐藏层</text>
        <text x="330" y="162" fill="var(--ink)" font-size="12" text-anchor="middle">输出层</text>
      </svg>
    </div>
    <p>「参数量怎么算」是点名要求——规则就是图上两条：<strong>前向全连、本层隔离</strong>。</p>
    <div class="rm-callout">隐藏层的威力：24 维丢进去，直接怼到 1024 维。效果更好，怎么提升的不用知道。</div>
    <div class="rm-grid-2">
      <div class="rm-mini-card">
        <h4>ANN → RNN · 处理序列</h4>
        <p>通往 NLP（自然语言处理），下一部分展开。</p>
      </div>
      <div class="rm-mini-card">
        <h4>ANN → CNN · 处理图像</h4>
        <p>通往 CV（计算机视觉）。</p>
      </div>
    </div>
  </section>

  <!-- PART 2 -->
  <div class="rm-part-header">
    <span class="rm-part-tag">PART 2</span>
    <h2>序列模型这条线</h2>
    <p class="rm-part-sub">RNN 卡在哪、LSTM/GRU 修到哪——这一段都要写进简历</p>
  </div>

  <!-- NLP-01 -->
  <section class="rm-card" aria-labelledby="nlp-01">
    <p class="rm-card-code">NLP-01 · Embedding</p>
    <h3 id="nlp-01">词嵌入层：人话与词向量互转</h3>
    <p>RNN（Recurrent Neural Network，循环神经网络）的层里，先记住词嵌入层。NLP 就是处理人说的话。</p>
    <div class="rm-pipeline">
      <span class="rm-pipe-box is-teal">人话</span>
      <span class="rm-arrow">→</span>
      <span class="rm-pipe-box is-blue">词向量</span>
      <span class="rm-arrow">→</span>
      <span class="rm-pipe-box is-blue">模型</span>
      <span class="rm-arrow">→</span>
      <span class="rm-pipe-box is-blue">词向量</span>
      <span class="rm-arrow">→</span>
      <span class="rm-pipe-box is-teal">人话</span>
    </div>
    <p style="text-align:center;font-size:.86rem;">所有大模型，一个算一个，全是这一套（词嵌入 → 模型处理 → 转回人话）</p>
    <p>顶多是词嵌入公式不同：<code>one-hot</code>、<code>word2vec</code>、<code>CBOW</code>、<code>skip-gram</code> 都属于这一步的复习范围。</p>
    <div class="rm-callout rm-callout-accent">从这里开始的内容，都要写进简历。</div>
  </section>

  <!-- RNN-01 -->
  <section class="rm-card" aria-labelledby="rnn-01">
    <p class="rm-card-code">RNN-01 · Timestep</p>
    <h3 id="rnn-01">RNN 时间步与输入形状</h3>
    <div class="rm-svg-wrap" aria-label="RNN 时间步循环结构图">
      <svg viewBox="0 0 380 165" width="380" height="165" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="190" cy="84" r="34" stroke="var(--rm-blue)" stroke-width="2" fill="var(--rm-blue)" fill-opacity="0.12"/>
        <text x="190" y="80" fill="var(--ink)" font-size="12" font-weight="600" text-anchor="middle">当前</text>
        <text x="190" y="96" fill="var(--ink)" font-size="12" font-weight="600" text-anchor="middle">时间步</text>
        <line x1="76" y1="84" x2="152" y2="84" stroke="var(--rm-blue)" stroke-width="1.6"/>
        <line x1="224" y1="84" x2="300" y2="84" stroke="var(--rm-blue)" stroke-width="1.6"/>
        <line x1="190" y1="150" x2="190" y2="122" stroke="var(--rm-blue)" stroke-width="1.6"/>
        <line x1="190" y1="48" x2="190" y2="18" stroke="var(--rm-blue)" stroke-width="1.6"/>
        <text x="112" y="75" fill="var(--muted)" font-size="11" text-anchor="middle">上次隐藏状态 →</text>
        <text x="266" y="75" fill="var(--muted)" font-size="11" text-anchor="middle">→ 本次输出</text>
        <text x="234" y="142" fill="var(--muted)" font-size="11" text-anchor="middle">↑ 本次输入</text>
        <text x="238" y="30" fill="var(--muted)" font-size="11" text-anchor="middle">↑ 本次隐藏状态</text>
      </svg>
    </div>
    <p>循环层逐个时间步处理：进两样（本次输入＋上次隐藏状态），出两样（本次输出＋本次隐藏状态）。</p>
    <div class="rm-callout">循环层参数确切说 <strong>12 个</strong>；因为隐藏层维度都一样，要求背下来的是 <strong>9 个</strong>。</div>

    <div class="rm-demo" id="demo-shape">
      <div class="rm-demo-head">
        <span class="rm-demo-title">DEMO · 输入形状切换</span>
        <span class="rm-demo-tag">示例张量 · 点击切换</span>
      </div>
      <div class="rm-demo-actions" style="margin-top:0;">
        <button type="button" class="rm-btn-sm is-active" data-bf="false">默认：不写 batch_first</button>
        <button type="button" class="rm-btn-sm" data-bf="true">batch_first=True</button>
      </div>
      <p style="margin:12px 0 0;color:var(--muted);font:500 .83rem/1.5 var(--mono);"># 示例：一批 3 个句子，每句 10 个词，每词 24 维</p>
      <div class="rm-shape-boxes" id="rm-shape-boxes"></div>
      <div class="rm-code-line" id="rm-shape-code">input.shape → torch.Size([10, 3, 24])</div>
      <p id="rm-shape-note" style="margin:10px 0 0;color:var(--muted);font-size:.88rem;">默认：序列在前、批次在后，第三维是词向量维度。讲师说这个顺序「看着难受」，但默认值就是它。</p>
    </div>
  </section>

  <!-- RNN-02 -->
  <section class="rm-card" aria-labelledby="rnn-02">
    <p class="rm-card-code">RNN-02 · Variants</p>
    <h3 id="rnn-02">LSTM / GRU 修长序列，串行仍无解</h3>
    <p>RNN 有两个弊端，直接引出后面的内容：</p>
    <div class="rm-grid-2">
      <div class="rm-mini-card">
        <h4>弊端① 只能串行</h4>
        <p>一个时间步算完才能算下一个，快不起来。</p>
      </div>
      <div class="rm-mini-card">
        <h4>弊端② 长序列遗忘</h4>
        <p>离得远的信息就忘了，长序列效果差。</p>
      </div>
    </div>
    <div class="rm-callout">讲师的比喻：让你背下这十几年每天每件事，不可能；但回想「过电影」式的大事却想得起来——想要的就是<strong>跨时间步的记忆</strong>。</div>
    <div class="rm-grid-2">
      <div class="rm-mini-card">
        <h4>LSTM 单元：三门一状态</h4>
        <p>输入门 · 遗忘门 · 输出门 ＋ 细胞状态（≈ 日记本）。逐时间步照常传输，重要知识写进「日记本」带走。</p>
      </div>
      <div class="rm-mini-card">
        <h4>变体与增强</h4>
        <p>长序列有建树（超长依旧做不了）；GRU 用简化结构办成类似的事（后面要用）；性能再加双向：Bi-LSTM / Bi-GRU。</p>
      </div>
    </div>
    <div class="rm-callout rm-callout-accent">没解决的问题：还是只能串行，一个步一个步算，效率慢——这就是后面课程要学的知识点（Transformer）。</div>
  </section>

  <!-- PART 3 -->
  <div class="rm-part-header">
    <span class="rm-part-tag">PART 3</span>
    <h2>阶段③④：预训练与大语言模型</h2>
    <p class="rm-part-sub">从「拿来用」到「参数量为王」，大模型还剩四个毛病要解</p>
  </div>

  <!-- PRE-01 -->
  <section class="rm-card" aria-labelledby="pre-01">
    <p class="rm-card-code">PRE-01 · Transfer</p>
    <h3 id="pre-01">预训练：拿别人训好的模型来用</h3>
    <p>科学家发现：序列模型不必每次从 0 到 1 自己造，直接拿别人训练好的来用——这就是<strong>迁移学习</strong>。这样的模型叫预训练模型，人工智能第三大时代由此开始。</p>
    <div class="rm-grid-2">
      <div class="rm-mini-card">
        <h4>直接迁移</h4>
        <p>训练好的半成品，拿来直接用。</p>
      </div>
      <div class="rm-mini-card">
        <h4>微调式迁移</h4>
        <p>喂一些自己的数据，集中调优后再用。</p>
      </div>
    </div>
    <div class="rm-callout">HuggingFace 的库叫 <code>transformers</code>（带 s）；不带 s 的 <strong>Transformer</strong> 是框架——这点要搞清楚。</div>
    <div class="rm-pill-row">
      <span class="rm-pill">用法① 管道方式</span>
      <span class="rm-pill">用法② 自动模型</span>
      <span class="rm-pill">用法③ 具体模型</span>
    </div>
    <p style="font-size:.86rem;">加载模型、分词器的具体写法，课上略过。</p>
  </section>

  <!-- LLM-01 -->
  <section class="rm-card" aria-labelledby="llm-01">
    <p class="rm-card-code">LLM-01 · Scale</p>
    <h3 id="llm-01">参数量为王：从 0.1B 到 671B</h3>
    <div class="rm-scale-list">
      <div class="rm-scale-row">
        <span>BERT / GPT-1</span>
        <div class="rm-scale-bar rm-scale-1">≈0.1B（约 1 亿）</div>
      </div>
      <div class="rm-scale-row">
        <span>中期各家模型</span>
        <div class="rm-scale-bar rm-scale-2">几十B ~ 几百B</div>
      </div>
      <div class="rm-scale-row">
        <span>DeepSeek 满血版</span>
        <div class="rm-scale-bar rm-scale-3">671B（6710 亿）</div>
      </div>
    </div>
    <p style="font-size:.82rem;">条长非等比 · 只看数量级。科学家发现参数量越多模型越强，于是疯了一样堆参数。</p>
    <div class="rm-timeline">
      <div class="rm-tl-row"><strong>2017</strong><span>谷歌论文《Attention is all you need》提出注意力机制——后面会讲。</span></div>
      <div class="rm-tl-row"><strong>2018–22</strong><span>预训练模型的天下：BERT、GPT 都在这几年迭代。</span></div>
      <div class="rm-tl-row"><strong>2022底</strong><span>ChatGPT 点燃 LLM（大语言模型）时代，创下全球注册最快破亿的纪录。</span></div>
    </div>
    <div class="rm-callout rm-callout-teal">
      <strong>简历分界线</strong>：4 年以下经验，不懂预训练那段影响不大；4 年以上（尤其写 7、8 年经验）必须把 BERT、GPT 这段补上——那是你经历过的年代。
    </div>
  </section>

  <!-- LLM-02 -->
  <section class="rm-card" aria-labelledby="llm-02">
    <p class="rm-card-code">LLM-02 · Cost</p>
    <h3 id="llm-02">DeepSeek：两招把成本打下来</h3>
    <div class="rm-callout">课堂插叙：2024 年底 DeepSeek 作为「国运模型」起势，美股市值蒸发 3000 多亿。讲师春晚看到宇树科技机器人，预感要火，连夜备好课件，第二天拜年电话里和领导对上了。他还笑称：这就是「把价格打下来了」。</div>
    <p>以前调模型全靠全量微调，烧钱：6B 模型约 72＋4＝76GB，也就 80G 上下。照此算 671B，要的显卡数量「不扯淡吗」。后来两条思路把成本降下来：</p>
    <div class="rm-grid-2">
      <div class="rm-mini-card">
        <h4>思路一 · 少调参数</h4>
        <p>数学的「秩」＝矩阵里的有效信息。N×2 矩阵里第二行正好是第一行的两倍——冗余，删掉不亏。所以微调不必海量，只调一部分参数（微软研究员提出，即 LoRA 思路）。</p>
      </div>
      <div class="rm-mini-card">
        <h4>思路二 · MoE 混合专家</h4>
        <p>671B 拆成几 B 管数学、几 B 管化学、几 B 管语文，按需激活。</p>
      </div>
    </div>

    <div class="rm-demo" id="demo-moe">
      <div class="rm-demo-head">
        <span class="rm-demo-title">DEMO · MoE 混合专家：问什么，唤醒谁</span>
        <span class="rm-demo-tag">示意 · 不调用真实模型</span>
      </div>
      <div class="rm-orch">
        <strong>orchestrator · 编排者</strong>
        <span id="rm-orch-status">意图识别 · 任务分配（点下方问题查看分活）</span>
      </div>
      <div class="rm-experts">
        <div class="rm-expert" data-exp="math">
          <strong>数学专家</strong>
          <small>几 B</small>
          <span class="rm-exp-state">待命</span>
        </div>
        <div class="rm-expert" data-exp="chem">
          <strong>化学专家</strong>
          <small>几 B</small>
          <span class="rm-exp-state">待命</span>
        </div>
        <div class="rm-expert" data-exp="lit">
          <strong>语文专家</strong>
          <small>几 B</small>
          <span class="rm-exp-state">待命</span>
        </div>
      </div>
      <div class="rm-demo-actions">
        <button type="button" class="rm-btn-sm" data-q="math">1+1 等于几？</button>
        <button type="button" class="rm-btn-sm" data-q="chem">水的分子式是什么？</button>
        <button type="button" class="rm-btn-sm" data-q="lit">写一句春天的诗</button>
      </div>
      <div class="rm-callout" id="rm-moe-log" style="margin-top:12px;">点一个问题，看编排者怎么分活。（专家规模讲师只说「几 B」，未给具体数；问句为演示示例。）</div>
    </div>
    <p>orchestrator 做意图识别、任务分配，只触发对应那部分参数——讲师说项目里也有这个角色。微调技术从那时火到现在，必须学，后面内容有关联。</p>
  </section>

  <!-- LLM-03 -->
  <section class="rm-card" aria-labelledby="llm-03">
    <p class="rm-card-code">LLM-03 · Risks</p>
    <h3 id="llm-03">大模型四个问题，两条解法</h3>
    <p>大语言模型时代有四个问题，面试会问：</p>
    <div class="rm-grid-2">
      <div class="rm-mini-card"><h4>① 专业领域知识缺乏</h4></div>
      <div class="rm-mini-card"><h4>② 消息过时</h4></div>
      <div class="rm-mini-card"><h4>③ 幻觉</h4></div>
      <div class="rm-mini-card"><h4>④ 数据安全</h4></div>
    </div>
    <div class="rm-callout">讲师点名：很多问题都出在<strong>幻觉</strong>这一块。</div>
    <p>为了解决这些问题，有两条方案路线：</p>
    <div class="rm-grid-2">
      <div class="rm-mini-card" style="border-color:var(--rm-teal);">
        <h4>方案一 · IG（RAG 路线）</h4>
        <p>录音原词记作「IG」；讲师确认它先出现。</p>
      </div>
      <div class="rm-mini-card">
        <h4>方案二 · 微调</h4>
        <p>用领域数据定向调整模型参数。</p>
      </div>
    </div>
  </section>
</div>

<script>
(() => {
  // Demo 1: Bagging ensemble voting
  const labels = ['动作片', '喜剧片', '爱情片'];
  const shortLabels = ['动作', '喜剧', '爱情'];
  const presets = [
    [0, 0, 0, 1, 2],
    [1, 1, 0, 1, 2],
    [2, 2, 0, 2, 1],
    [0, 1, 0, 2, 0]
  ];
  let presetIdx = 0;
  let votes = [...presets[0]];
  const treesEl = document.getElementById('rm-trees');
  const barsEl = document.getElementById('rm-vote-bars');
  const resEl = document.getElementById('rm-vote-result');

  function renderBagging() {
    if (!treesEl || !barsEl || !resEl) return;
    treesEl.innerHTML = votes.map((v, i) => `
      <div class="rm-tree">
        <div class="rm-tree-name">决策树 T${i + 1}</div>
        <div class="rm-vote-btns">
          ${shortLabels.map((lbl, c) => `<button type="button" class="rm-vote-btn${v === c ? ' is-active' : ''}" data-tree="${i}" data-cls="${c}">${lbl}</button>`).join('')}
        </div>
      </div>
    `).join('');
    const counts = [0, 0, 0];
    votes.forEach((v) => counts[v]++);
    const maxVal = Math.max(...counts);
    const winners = labels.filter((_, idx) => counts[idx] === maxVal);
    barsEl.innerHTML = labels.map((lbl, idx) => `
      <div class="rm-vote-row">
        <span>${lbl}</span>
        <div class="rm-track"><div class="rm-fill${counts[idx] === maxVal ? ' is-win' : ''}" style="width:${(counts[idx] / 5) * 100}%"></div></div>
        <span style="text-align:right;font-family:var(--mono);color:var(--muted);">${counts[idx]} 票</span>
      </div>
    `).join('');
    resEl.textContent = winners.length === 1
      ? `最终分类：${winners[0]}（${maxVal} / 5 票）`
      : `平票：${winners.join(' / ')}（各 ${maxVal} 票）— 可点任一棵树改票决胜`;
  }
  treesEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-tree]');
    if (!btn) return;
    votes[Number(btn.dataset.tree)] = Number(btn.dataset.cls);
    renderBagging();
  });
  document.getElementById('rm-random-vote')?.addEventListener('click', () => {
    presetIdx = (presetIdx + 1) % presets.length;
    votes = [...presets[presetIdx]];
    renderBagging();
  });
  renderBagging();

  // Confusion matrix self-check
  const cells = document.querySelectorAll('#rm-matrix .rm-cell');
  const formulaEl = document.getElementById('rm-matrix-formula');
  const revealBtn = document.getElementById('rm-reveal-matrix');
  let revealedAll = false;
  cells.forEach((cell) => {
    cell.addEventListener('click', () => {
      const open = cell.classList.toggle('is-revealed');
      cell.textContent = open ? cell.dataset.ans : '?';
    });
  });
  revealBtn?.addEventListener('click', () => {
    revealedAll = !revealedAll;
    cells.forEach((cell) => {
      cell.classList.toggle('is-revealed', revealedAll);
      cell.textContent = revealedAll ? cell.dataset.ans : '?';
    });
    if (formulaEl) formulaEl.style.display = revealedAll ? 'block' : 'none';
    revealBtn.textContent = revealedAll ? '隐藏参考答案' : '点击翻开自查参考';
  });

  // Demo 2: RNN input shape toggle
  const shapeBtns = document.querySelectorAll('#demo-shape button[data-bf]');
  const shapeBoxes = document.getElementById('rm-shape-boxes');
  const shapeCode = document.getElementById('rm-shape-code');
  const shapeNote = document.getElementById('rm-shape-note');
  function renderShape(batchFirst) {
    const dims = batchFirst
      ? [['3', '批次大小 (B)'], ['10', '序列长度 (L)'], ['24', '词向量维度 (D)']]
      : [['10', '序列长度 (L)'], ['3', '批次大小 (B)'], ['24', '词向量维度 (D)']];
    if (shapeBoxes) {
      shapeBoxes.innerHTML = dims.map(([n, t]) => `<div class="rm-shape-box"><strong>${n}</strong><span>${t}</span></div>`).join('');
    }
    if (shapeCode) {
      shapeCode.textContent = batchFirst
        ? 'input.shape → torch.Size([3, 10, 24])'
        : 'input.shape → torch.Size([10, 3, 24])';
    }
    if (shapeNote) {
      shapeNote.textContent = batchFirst
        ? 'batch_first=True：批次在前、序列在后，第三维仍是词向量维度——平时写代码最顺手的顺序。'
        : '默认：序列在前、批次在后，第三维是词向量维度。讲师说这个顺序「看着难受」，但默认值就是它。';
    }
  }
  shapeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      shapeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderShape(btn.dataset.bf === 'true');
    });
  });
  renderShape(false);

  // Demo 3: MoE expert routing
  const moeInfo = {
    math: { name: '数学专家', msg: '编排者识别为「数学计算」意图 → 仅唤醒【数学专家】（几 B 参数），化学/语文专家继续待命。' },
    chem: { name: '化学专家', msg: '编排者识别为「化学知识」意图 → 仅唤醒【化学专家】（几 B 参数），数学/语文专家继续待命。' },
    lit:  { name: '语文专家', msg: '编排者识别为「文学创作」意图 → 仅唤醒【语文专家】（几 B 参数），数学/化学专家继续待命。' }
  };
  const qBtns = document.querySelectorAll('#demo-moe button[data-q]');
  const expCards = document.querySelectorAll('#demo-moe .rm-expert');
  const orchStatus = document.getElementById('rm-orch-status');
  const moeLog = document.getElementById('rm-moe-log');
  qBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.q;
      qBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      expCards.forEach((card) => {
        const awake = card.dataset.exp === key;
        card.classList.toggle('is-awake', awake);
        const st = card.querySelector('.rm-exp-state');
        if (st) st.textContent = awake ? '已激活' : '待命';
      });
      if (orchStatus) orchStatus.textContent = `已路由至：${moeInfo[key].name}（按需激活）`;
      if (moeLog) moeLog.textContent = moeInfo[key].msg;
    });
  });
})();
</script>
