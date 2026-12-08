---
layout: research
permalink: /
title: "Aswini Kumar Padhi — Language Models, Alignment & AI Safety"
description: "Aswini Kumar Padhi is a doctoral researcher at IIT Delhi studying controllable language generation, counterspeech, evaluation, and safer language models."
home: true
redirect_from:
  - /about/
  - /about.html
---
<div class="home-shell">
  <section class="hero" aria-labelledby="hero-name">
    <div class="hero-copy">
      <p class="eyebrow"><span class="eyebrow-rule"></span> Natural language processing · AI safety</p>
      <h1 id="hero-name">Aswini Kumar<br>Padhi<span class="name-period">.</span></h1>
      <p class="hero-role">Doctoral researcher at <a href="https://home.iitd.ac.in/">IIT Delhi</a><br><a href="https://www.lcs2.in/">Laboratory for Computational Social Systems</a></p>
      <p class="hero-statement">How can we make language models<br class="desktop-break"> respond with <em>care and purpose?</em></p>
      <p class="hero-description">I study how to guide what language models say, evaluate how well they say it, and align their responses with the people they affect.</p>
      <div class="hero-actions"><a class="button button-primary" href="{{ '/publications/' | relative_url }}">Explore my research</a><a class="text-link" href="mailto:{{ site.author.email }}">Get in touch</a></div>
    </div>
    <figure class="hero-portrait">
      <div class="portrait-frame"><img src="{{ '/images/optimized/profile_photo.webp' | relative_url }}" alt="Aswini Kumar Padhi smiling outdoors among palm trees" width="1119" height="1027" fetchpriority="high"><span class="portrait-corner" aria-hidden="true"></span></div>
      <figcaption><span>Based in New Delhi, India</span><span class="portrait-caption-mark" aria-hidden="true">✳</span></figcaption>
      <div class="portrait-note"><span class="small-label">Research focus</span><p>Language. Alignment.<br>Human impact.</p></div>
    </figure>
  </section>
  <div class="scholar-strip"><span>Find my work</span><a href="{{ site.author.googlescholar }}">Google Scholar</a><a href="https://github.com/AswiniNLP">GitHub</a><a href="{{ site.author.orcid }}">ORCID</a><a href="{{ '/files/cv.pdf' | relative_url }}">Full curriculum vitae</a></div>
  <section class="recognition-strip" aria-label="Selected recognition"><div><span class="small-label">Fellowship · 2025</span><p>Microsoft Research India<br>PhD Fellowship</p></div><div><span class="small-label">Academic recognition · 2023</span><p>Best Postgraduate Merit Award<br>IIITM Gwalior</p></div><div><span class="small-label">Research proposal · 2025</span><p>Qualcomm Innovation Fellowship India finalist<br><a href="{{ '/experience/#honours' | relative_url }}">Fellowships & honours</a></p></div></section>
  <section class="news-section" id="news" aria-labelledby="news-title">
    <div class="news-heading">
      <h2 id="news-title">News</h2>
      <p id="news-scroll-hint">Scroll for earlier updates</p>
    </div>
    <div class="news-scroll" role="region" aria-labelledby="news-title" aria-describedby="news-scroll-hint" tabindex="0">
      <ul class="news-list">
        {% for item in site.data.news %}
        <li>
          <span class="news-date">{{ item.date }}</span>
          <p>{{ item.text }}{% if item.url %} <a href="{{ item.url | relative_url }}">{{ item.link }}</a>{% endif %}</p>
        </li>
        {% endfor %}
      </ul>
    </div>
  </section>
  <section class="research-section" id="research" aria-labelledby="research-title">
    <div class="research-intro"><div><h2 id="research-title">Safer language models<br><em>for online conversations</em></h2></div><div class="research-prose"><p>A fluent response is only a starting point. In a difficult conversation, a useful language model must also understand intent, avoid escalating harm, and offer a constructive way forward.</p><p>My doctoral work at <a href="https://www.lcs2.in/">LCS2, IIT Delhi</a>, advised by <a href="https://tanmoychak.com/">Prof. Tanmoy Chakraborty</a>, studies this problem through counterspeech, controllable generation, and evaluation. I am also interested in diffusion language models and the learning dynamics behind model behaviour.</p></div></div>
    <div class="research-map">
      <div class="research-loop">
        <svg viewBox="0 0 420 254" role="img" aria-labelledby="loop-title">
          <title id="loop-title">Generation, alignment, and evaluation inform one another in the study of safer language models</title>
          <defs>
            <radialGradient id="research-halo">
              <stop stop-color="currentColor" stop-opacity=".16"/>
              <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="research-edge" x2="1" y2="1">
              <stop stop-color="currentColor"/>
              <stop offset="1" stop-color="currentColor" stop-opacity=".44"/>
            </linearGradient>
          </defs>
          <circle cx="210" cy="133" r="123" fill="url(#research-halo)"/>
          <circle class="research-ring" cx="210" cy="137" r="106"/>
          <circle class="research-ring research-ring-inner" cx="210" cy="137" r="82"/>
          <path class="research-triangle" d="M210 48 300 204 120 204Z"/>
          <circle class="research-node" cx="210" cy="48" r="6"/>
          <circle class="research-node" cx="300" cy="204" r="6"/>
          <circle class="research-node" cx="120" cy="204" r="6"/>
          <circle class="research-orbit" r="4.5" aria-hidden="true"/>
          <circle class="research-orbit research-orbit-trail" r="2.7" aria-hidden="true"/>
          <text x="210" y="25" text-anchor="middle">GENERATE</text>
          <text x="302" y="230" text-anchor="middle">EVALUATE</text>
          <text x="118" y="230" text-anchor="middle">ALIGN</text>
          <text class="loop-center" text-anchor="middle"><tspan x="210" y="145">Human</tspan><tspan x="210" y="172">impact</tspan></text>
        </svg>
      </div>
      <div class="research-directions">{% for direction in site.data.research %}<article><span class="direction-marker" aria-hidden="true"></span><div><h3>{{ direction.title }}</h3><p>{{ direction.description }}</p></div></article>{% endfor %}</div></div>
  </section>
  <figure class="research-quote">
    <blockquote cite="https://calteches.library.caltech.edu/51/2/CargoCult.htm">“The first principle is that you must not fool yourself”</blockquote>
    <figcaption>Richard Feynman · <a href="https://calteches.library.caltech.edu/51/2/CargoCult.htm">Cargo Cult Science, 1974</a></figcaption>
  </figure>
  <section class="content-section selected-work" aria-labelledby="selected-title"><div class="section-heading"><div><p class="eyebrow">Selected publications</p><h2 id="selected-title">Ideas, put to the test.</h2></div><a class="text-link" href="{{ '/publications/' | relative_url }}">All publications</a></div>{% assign conference_papers = site.publications | sort: 'date' | reverse %}
    <p class="publication-venues"><strong>Conference venues</strong> · {{ conference_papers | map: 'venue_short' | join: ' · ' }}</p>
    <div class="paper-list">{% assign selected_papers = site.publications | where: 'selected', true | sort: 'date' | reverse %}{% for paper in selected_papers %}{% include paper-entry.html compact=true %}{% endfor %}</div></section>
  <section class="content-section journey-preview" aria-labelledby="journey-title"><div class="journey-intro"><p class="eyebrow">Across labs & disciplines</p><h2 id="journey-title">Research shaped<br>by different perspectives.</h2><p>My path connects applied machine learning in industry with doctoral research on language and safety. Research visits and collaborations have brought new questions into that work.</p><a class="text-link" href="{{ '/experience/' | relative_url }}">Academic & industry experience</a></div><div class="compact-timeline">{% for position in site.data.profile.positions limit: 4 %}<article><span class="timeline-date">{{ position.period }}</span><div><h3>{{ position.institution }}</h3><p>{{ position.role }}</p></div></article>{% endfor %}</div></section>
  <section class="content-section highlights-section" aria-labelledby="highlights-title"><div class="section-heading"><div><p class="eyebrow">Academic life</p><h2 id="highlights-title">People, places & milestones.</h2></div><a class="text-link" href="{{ '/portfolio/' | relative_url }}">View the gallery</a></div><div class="highlight-grid"><a class="highlight-card" href="{{ '/portfolio/' | relative_url }}"><div class="highlight-image"><img src="{{ '/images/optimized/ACL.webp' | relative_url }}" width="1587" height="1002" loading="lazy" alt="Aswini presenting research at ACL 2025 in Vienna"></div><span class="small-label">ACL 2025 · Vienna</span><h3>Sharing work with the NLP community.</h3></a><a class="highlight-card" href="{{ '/portfolio/' | relative_url }}"><div class="highlight-image"><img class="full-photo" src="{{ '/images/optimized/msri.webp' | relative_url }}" width="1200" height="1200" alt="Microsoft Research India PhD Fellowship recognition"></div><span class="small-label">Microsoft Research India · 2025</span><h3>A fellowship for the next questions.</h3></a><a class="highlight-card" href="{{ '/portfolio/' | relative_url }}"><div class="highlight-image"><img src="{{ '/images/optimized/award_1.webp' | relative_url }}" width="6048" height="4024" loading="lazy" alt="Receiving the Best Postgraduate Merit Award from the President of India"></div><span class="small-label">IIITM Gwalior · 2023</span><h3>A milestone in my academic journey.</h3></a></div></section>
  <figure class="research-quote">
    <blockquote cite="https://academic.oup.com/mind/article/LIX/236/433/986238">“We can only see a short distance ahead, but we can see plenty there that needs to be done.”</blockquote>
    <figcaption>Alan Turing · <a href="https://academic.oup.com/mind/article/LIX/236/433/986238">Computing Machinery and Intelligence, 1950</a></figcaption>
  </figure>
  <section class="community-section"><div><p class="eyebrow">Teaching & service</p><h2>Ideas become stronger<br>when they are shared.</h2><p>I have served as a teaching assistant in machine learning, deep learning for NLP, and related courses at IIT Delhi and IIITM Gwalior. I also review for the ACL family of conferences.</p><a class="text-link" href="{{ '/teaching/' | relative_url }}">Teaching & mentorship</a></div><div class="personal-note"><span class="music-mark" aria-hidden="true">♮</span><p class="eyebrow">Beyond research</p><h3>A different kind of practice.</h3><p>Music is another part of my life. Away from language models and research papers, I enjoy being an instrumentalist.</p><a class="text-link" href="https://www.youtube.com/@{{ site.author.youtube }}">Music on YouTube</a></div></section>
</div>
