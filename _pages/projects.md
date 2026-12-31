---
layout: paper
title: projects
description: Projects by Hrishikesh Kamath, including SF Context, StrataLens AI, Exposure, TheMarketCast.ai and PySyft.
permalink: /projects/
nav: true
nav_order: 1
---

<div class="title-row">
  <h1 class="page-title">Projects</h1>
  <p class="legend">
    <span><span class="dot dot-ai" aria-hidden="true"></span>AI</span>
    <span><span class="dot dot-markets" aria-hidden="true"></span>Markets</span>
    <span><span class="dot dot-web" aria-hidden="true"></span>Web data</span>
  </p>
</div>

<section class="section" aria-labelledby="built">
  <h2 class="section-title" id="built">Things I've built</h2>

  <article class="project">
    <div class="project-head">
      <h3 class="project-name"><span class="dot dot-web" aria-hidden="true"></span><a href="{{ '/#sf-context' | relative_url }}">SF Context</a></h3>
      <span class="project-year">2026</span>
    </div>
    <p class="project-desc">SF Context is my side project for large-scale web analysis. I built a distributed crawler and search index covering roughly 500 million web pages. AI agents use that index to curate and analyze datasets. I also used the same pages to build Openings for job searches and Disclosed for tracking vendor relationships.</p>
    <p class="project-tags">Rust · Redis · Tantivy</p>
    <p class="project-links">
      <a href="https://kamathhrishi.substack.com/p/what-if-you-could-query-the-web-like" target="_blank" rel="noopener">How I built SF Context →</a>
      <a href="https://kamathhrishi.substack.com/p/building-a-web-search-engine-1-crawling" target="_blank" rel="noopener">Part 1: Crawling →</a>
      <a href="https://kamathhrishi.substack.com/p/why-building-a-opinionated-web-crawler" target="_blank" rel="noopener">Why an opinionated crawler →</a>
    </p>
  </article>

  <article class="project">
    <div class="project-head">
      <h3 class="project-name"><span class="dot dot-markets" aria-hidden="true"></span><a href="https://github.com/kamathhrishi/finance-agent" target="_blank" rel="noopener">StrataLens AI</a></h3>
      <span class="project-year">2025–2026</span>
    </div>
    <p class="project-desc">I tried to turn my interest in investing into a startup. StrataLens was a platform where analysts could use research agents to study public equity markets. I later open-sourced it.</p>
    <p class="project-tags">Python · FastAPI · React</p>
    <div class="project-video">
      <iframe src="https://www.youtube.com/embed/3KwY8c-m2nc?start=2" title="StrataLens AI demo" loading="lazy" allowfullscreen></iframe>
    </div>
    <p class="project-links">
      <a href="https://github.com/kamathhrishi/finance-agent" target="_blank" rel="noopener">Code on GitHub →</a>
      <a href="https://kamathhrishi.substack.com/p/building-agentic-rag-for-financial" target="_blank" rel="noopener">How I built it →</a>
    </p>
  </article>

  <article class="project">
    <div class="project-head">
      <h3 class="project-name"><span class="dot dot-markets" aria-hidden="true"></span><a href="{{ '/#exposure' | relative_url }}">Exposure</a></h3>
      <span class="project-year">2026</span>
    </div>
    <p class="project-desc">I built Exposure so people could create model portfolios around a theme, like rising electricity demand from AI data centers. They could compare long-only and long/short portfolios and see why each holding fit the theme.</p>
  </article>

  <article class="project">
    <div class="project-head">
      <h3 class="project-name"><span class="dot dot-markets" aria-hidden="true"></span><a href="https://themarketcast.ai" target="_blank" rel="noopener">TheMarketCast.ai</a></h3>
      <span class="project-year">2025</span>
    </div>
    <p class="project-desc">A tracker for private fundraising, built on 450,000+ SEC Form D filings with sub-second queries thanks to Redis caching. It grew to 3,000+ weekly users and is now part of <a href="https://www.smartkarma.com/home/" target="_blank" rel="noopener">Smartkarma</a>.</p>
    <p class="project-tags">Python · PostgreSQL · Redis</p>
  </article>

  <article class="project">
    <div class="project-head">
      <h3 class="project-name"><span class="dot dot-ai" aria-hidden="true"></span><a href="https://github.com/kamathhrishi/sourcemapr" target="_blank" rel="noopener">SourceMapR</a></h3>
      <span class="project-year">2025</span>
    </div>
    <p class="project-desc">One line of code to trace a RAG pipeline back to its source documents, so you can spot bad chunking or parsing.</p>
    <p class="project-tags">Python · RAG · Observability</p>
  </article>

  <article class="project">
    <div class="project-head">
      <h3 class="project-name"><span class="dot dot-markets" aria-hidden="true"></span>Financial podcast platform</h3>
      <span class="project-year">Dec 2024–Jan 2025</span>
    </div>
    <p class="project-desc">I built an app that made a personalized podcast about the stocks in your portfolio. It gave me a feel for how hard consumer AI is before I pivoted to building a research platform.</p>
    <p class="project-tags">Python · Celery · React · WebSocket · AWS</p>
  </article>
</section>

<section class="section" aria-labelledby="open-source">
  <h2 class="section-title" id="open-source">Open source</h2>

  <article class="project">
    <div class="project-head">
      <h3 class="project-name"><span class="dot dot-ai" aria-hidden="true"></span><a href="https://github.com/OpenMined/PySyft" target="_blank" rel="noopener">PySyft, OpenMined</a></h3>
      <span class="project-year">2019–2022</span>
    </div>
    <p class="project-desc">I was a core contributor to OpenMined's library for privacy-preserving ML. I implemented operations for FALCON, a secure multi-party computation protocol for private deep learning, its first implementation in Python.</p>
    <p class="project-tags">Python · PyTorch · SMPC · Differential Privacy</p>
  </article>

  <article class="project">
    <div class="project-head">
      <h3 class="project-name"><span class="dot dot-ai" aria-hidden="true"></span><a href="https://github.com/kamathhrishi/GreyNSights" target="_blank" rel="noopener">GreyNSights</a></h3>
      <span class="project-year">2021</span>
    </div>
    <p class="project-desc">Privacy-preserving data analysis for Pandas, using differential privacy and secure multi-party computation.</p>
    <p class="project-tags">Python · Pandas · Differential Privacy · SMPC</p>
  </article>
</section>
