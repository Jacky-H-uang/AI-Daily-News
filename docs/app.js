/* AI Daily · GitHub Pages 版 — 纯静态站，数据全部来自 data.js（仓库原文逐字）。 */
(function () {
'use strict';
var DATA = window.PAGES_DATA || { days: [], meta: {} };
var DAYS = DATA.days || [];
var META = DATA.meta || {};
var REPO = 'https://github.com/Jacky-H-uang/AI-Daily-News';
var WEEK = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
var CAT_LABEL = { news: '新闻', blog: '博客', podcast: '播客' };
var CAT_ORDER = ['news', 'blog', 'podcast'];

function $(s, r) { return (r || document).querySelector(s); }
function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function wd(ds) {
  var p = ds.split('-').map(Number);
  return WEEK[new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay()];
}
function fmtDate(ds) {
  var p = ds.split('-');
  return (+p[0]) + ' 年 ' + (+p[1]) + ' 月 ' + (+p[2]) + ' 日';
}
function shortDate(ds) {
  var p = ds.split('-');
  return (+p[1]) + '-' + (+p[2]);
}

/* ---------- markdown ---------- */
function mdInline(s) {
  var t = esc(s);
  t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
  t = t.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2" loading="lazy">');
  t = t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/(^|[^*\w])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  return t;
}
function mdBlock(md) {
  var lines = String(md || '').split('\n');
  var html = '', i = 0, buf = [];
  function flush() {
    if (!buf.length) return;
    var txt = buf.join('\n').trim();
    if (txt) html += '<p>' + mdInline(txt).replace(/\n/g, '<br>') + '</p>';
    buf = [];
  }
  function tableHtml(rows) {
    function cells(r) {
      var c = r.trim().replace(/^\||\|$/g, '').split('|').map(function (x) { return x.trim(); });
      return c;
    }
    var h = cells(rows[0]);
    var out = '<table><thead><tr>' + h.map(function (c) { return '<th>' + mdInline(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
    for (var k = 2; k < rows.length; k++) {
      var b = cells(rows[k]);
      out += '<tr>' + b.map(function (c) { return '<td>' + mdInline(c) + '</td>'; }).join('') + '</tr>';
    }
    return out + '</tbody></table>';
  }
  while (i < lines.length) {
    var ln = lines[i];
    if (/^#{3,4}\s+/.test(ln)) {
      flush();
      html += '<h5 class="sub">' + mdInline(ln.replace(/^#{3,4}\s+/, '')) + '</h5>';
      i++; continue;
    }
    if (/^---+\s*$/.test(ln.trim())) { flush(); html += '<hr>'; i++; continue; }
    if (/^\s*>\s?/.test(ln)) {
      flush();
      var q = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) { q.push(lines[i].replace(/^\s*>\s?/, '')); i++; }
      html += '<blockquote>' + mdInline(q.join(' ')) + '</blockquote>';
      continue;
    }
    if (/^\|/.test(ln.trim())) {
      var rows = [];
      while (i < lines.length && /^\|/.test(lines[i].trim())) { rows.push(lines[i].trim()); i++; }
      if (rows.length >= 2 && /^\|[\s:|-]+\|$/.test(rows[1].replace(/\s/g, ''))) {
        flush(); html += tableHtml(rows);
      } else {
        rows.forEach(function (r) { buf.push(r); });
      }
      continue;
    }
    if (/^(\s*)([-•]|\d+\.)\s+/.test(ln)) {
      flush();
      var items = [], ordered = /^\s*\d+\.\s+/.test(ln);
      while (i < lines.length && /^(\s*)([-•]|\d+\.)\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^(\s*)([-•]|\d+\.)\s+/, '').trim()); i++;
      }
      var tag = ordered ? 'ol' : 'ul';
      html += '<' + tag + '>' + items.map(function (x) { return '<li>' + mdInline(x) + '</li>'; }).join('') + '</' + tag + '>';
      continue;
    }
    if (!ln.trim()) { flush(); i++; continue; }
    buf.push(ln); i++;
  }
  flush();
  return html;
}

/* ---------- data index ---------- */
var BY_ID = {};
var ALL = [];
DAYS.forEach(function (d) {
  d.items.forEach(function (a) {
    a._text = [a.title, a.takeaway, a.org, a.topics, (a.points || []).join(' ')]
      .concat((a.sections || []).map(function (s) { return s[0] + ' ' + s[1]; }))
      .join(' ').toLowerCase();
    BY_ID[a.id] = a;
    ALL.push(a);
  });
});

/* ---------- state ---------- */
var homeState = { cat: 'all', q: '' };
var catState = { cat: 'all', q: '' };
var curDay = 0;
var showTimer = null, showPaused = false, showIdx = 0;

/* ---------- shared bits ---------- */
function footerHtml() {
  return '<footer><div class="wrap"><b>AI Daily 网页版</b> · 内容全部取自仓库原文，逐字呈现。'
    + '本次同步到 ' + esc(META.synced || '') + '，共 ' + META.issues + ' 期 ' + META.articles + ' 篇、'
    + META.stars + ' 篇标星。'
    + '本站为静态页，打开时不会拉取 GitHub；仓库每推送一期，页面随之更新。'
    + '<br>仓库：<a href="' + REPO + '" target="_blank" rel="noopener">Jacky-H-uang/AI-Daily-News</a>'
    + '</div></footer>';
}
function tagHtml(a) {
  return '<span class="tag cat-' + a.cat + '">' + CAT_LABEL[a.cat] + '</span>'
    + '<span>·</span><span>' + shortDate(a.date) + '</span>'
    + (a.star ? '<span class="star-badge">★ 本期重点</span>' : '');
}
function thumbHtml(a, cls) {
  if (a.img) return '<div class="thumb ' + (cls || '') + '"><img src="' + esc(a.img) + '" alt="' + esc(a.imgAlt || a.title) + '" loading="lazy"></div>';
  return '<div class="thumb thumb-none ' + (cls || '') + '">AI Daily</div>';
}
function cardHtml(a, feature) {
  var body = '<div class="card-body"><div class="tagrow">' + tagHtml(a) + '</div>'
    + '<h3><a href="javascript:void(0)" data-open="' + a.id + '">' + esc(a.title) + '</a></h3>';
  if (a.takeaway) body += '<p class="takeaway">' + mdInline(a.takeaway) + '</p>';
  if (a.cat === 'podcast' && a.points && a.points.length) {
    body += '<ul class="points">' + a.points.map(function (p) { return '<li>' + mdInline(p) + '</li>'; }).join('') + '</ul>';
  } else if (a.toc && a.toc.length) {
    body += '<ul class="toc">' + a.toc.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
  }
  body += '<div class="card-foot"><span>' + esc(a.org || '') + '</span><span class="sp"></span>'
    + '<button class="share-btn" data-share="' + a.id + '" title="一键生成小红书/微博/X/朋友圈文案">✎ 生成文案</button>'
    + '<a href="javascript:void(0)" data-open="' + a.id + '">仓库全文 <span class="arr">→</span></a>'
    + (a.origUrl ? '<a href="' + esc(a.origUrl) + '" target="_blank" rel="noopener">阅读原文 ↗</a>' : '')
    + '</div></div>';
  return '<article class="card' + (feature ? ' feature' : '') + '" data-id="' + a.id + '" tabindex="0">'
    + thumbHtml(a) + body + '</article>';
}
function matchItem(a, st) {
  if (st.cat === 'star' && !a.star) return false;
  if (st.cat !== 'all' && st.cat !== 'star' && a.cat !== st.cat) return false;
  if (st.q && a._text.indexOf(st.q.toLowerCase()) === -1) return false;
  return true;
}
var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
function observeCards(root) {
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.06, rootMargin: '0px 0px -4% 0px' });
  $all('.card,.arch-card,.tease,.mod-head', root || document).forEach(function (c, i) {
    c.style.setProperty('--d', Math.min(i % 9, 8) * 0.06 + 's');
    io.observe(c);
  });
  if (!FINE || REDUCED) return;
  $all('.card,.arch-card', root || document).forEach(function (c) {
    var raf = null;
    c.addEventListener('mousemove', function (e) {
      var r = c.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = null;
        c.style.transition = 'transform .18s ease-out,box-shadow .35s ease,border-color .35s ease';
        c.style.transform = 'perspective(900px) translateY(-5px) rotateX(' + ((0.5 - py) * 5).toFixed(2) + 'deg) rotateY(' + ((px - 0.5) * 6).toFixed(2) + 'deg)';
      });
    });
    c.addEventListener('mouseleave', function () {
      c.style.transition = 'transform .55s cubic-bezier(.16,1,.3,1),box-shadow .35s ease,border-color .35s ease';
      c.style.transform = '';
    });
  });
}
function bindOpeners(root) {
  $all('[data-open]', root || document).forEach(function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); openDetail(el.getAttribute('data-open')); });
  });
  $all('[data-share]', root || document).forEach(function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); openShareItem(el.getAttribute('data-share')); });
  });
  $all('[data-share-day]', root || document).forEach(function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); openShareDay(el.getAttribute('data-share-day')); });
  });
  $all('.card[data-id]', root || document).forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (e.target.closest('a[target="_blank"]') || e.target.closest('[data-share]')) return;
      openDetail(el.getAttribute('data-id'));
    });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') openDetail(el.getAttribute('data-id'));
    });
  });
}

/* ---------- social copy generator （一键生成文案） ---------- */
var SITE = 'https://jacky-h-uang.github.io/AI-Daily-News/';
var CAT_EMOJI = { news: '📰', blog: '📚', podcast: '🎙️' };
function plain(s) {
  return String(s || '')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*\n]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ').trim();
}
function sentences(s) {
  return plain(s).split(/(?<=[。！？；])\s*/).map(function (x) { return x.trim(); }).filter(Boolean);
}
function trimTo(s, n) {
  s = plain(s);
  if (s.length <= n) return s;
  var cut = s.slice(0, n);
  var p = Math.max(cut.lastIndexOf('。'), cut.lastIndexOf('；'), cut.lastIndexOf('，'));
  var r = p > n * 0.5 ? cut.slice(0, p + 1) : cut;
  return r.replace(/[，；：、]$/, '') + '…';
}
function shortTitle(a) {
  var t = plain(a.title);
  if (t.length > 34 && t.indexOf('：') > 6) t = t.split('：')[0];
  return trimTo(t, 40);
}
function tagsFor(a, max) {
  var tags = ['AI', '人工智能'];
  var catTag = { news: 'AI新闻', blog: 'AI博客', podcast: 'AI播客' }[a.cat];
  if (catTag) tags.push(catTag);
  if (a.org) tags.push(plain(a.org).replace(/[\s·・/]+/g, ''));
  String(a.topics || '').split(/[,，、/·]+/).forEach(function (w) {
    w = w.replace(/^#/, '').replace(/\s+/g, '').trim();
    if (w && w.length <= 12 && tags.indexOf(w) === -1) tags.push(w);
  });
  return tags.slice(0, max || 6).map(function (t) { return '#' + t; }).join(' ');
}
function bulletsFor(a, n) {
  var src = (a.cat === 'podcast' && a.points && a.points.length)
    ? a.points.map(plain) : sentences(a.takeaway);
  return src.slice(0, n || 4);
}
function genItemCopy(a, platform) {
  var title = plain(a.title), take = plain(a.takeaway);
  var link = a.repoUrl || SITE;
  if (platform === 'xhs') {
    var lines = [CAT_EMOJI[a.cat] + ' ' + shortTitle(a), ''];
    if (a.star) lines.push('⭐ 本期重点，先码住！', '');
    bulletsFor(a, 4).forEach(function (b) { lines.push('✨ ' + trimTo(b, 110)); });
    lines.push('', '📌 ' + CAT_LABEL[a.cat] + (a.org ? ' · ' + plain(a.org) : '') + ' · ' + fmtDate(a.date));
    lines.push('全文中文总结见 AI Daily News（链接放评论区/主页）');
    lines.push('', tagsFor(a, 6));
    return lines.join('\n');
  }
  if (platform === 'weibo') {
    var head = '【' + CAT_LABEL[a.cat] + '】' + shortTitle(a) + ' ';
    var tail = ' ' + tagsFor(a, 3) + ' 全文：' + link;
    return head + trimTo(take, Math.max(40, 270 - head.length - tail.length)) + tail;
  }
  if (platform === 'x') {
    var first = sentences(a.takeaway)[0] || '';
    return trimTo(shortTitle(a) + ' — ' + first, 200) + '\n' + tagsFor(a, 3) + '\n' + link;
  }
  /* moments */
  return '今天看到一条有意思的 AI ' + CAT_LABEL[a.cat] + '：' + shortTitle(a) + '。\n'
    + trimTo(sentences(a.takeaway)[0] || take, 110) + '\n全文总结 👉 ' + SITE;
}
function oneLine(a, n) {
  var s = sentences(a.takeaway)[0]
    || (a.points && a.points.length ? plain(a.points[0]) : '');
  return s ? trimTo(s, n || 90) : '';
}
function dayGroups(day) {
  return CAT_ORDER.map(function (cat) {
    return { cat: cat, items: day.items.filter(function (a) { return a.cat === cat; }) };
  }).filter(function (g) { return g.items.length; });
}
function genDayCopy(day, platform) {
  var dstr = fmtDate(day.date);
  var total = day.items.length;
  var stars = day.items.filter(function (a) { return a.star; });
  var counts = day.counts.news + ' 新闻 · ' + day.counts.blog + ' 博客 · ' + day.counts.podcast + ' 播客';
  if (platform === 'xhs') {
    var lines = ['🤖 ' + dstr + ' AI 日报｜全天 ' + total + ' 条一次看完', '',
      '新闻、博客、播客全在这，⭐ 是重点，先码住👇'];
    var n = 0;
    dayGroups(day).forEach(function (g) {
      lines.push('', CAT_EMOJI[g.cat] + ' ' + CAT_LABEL[g.cat] + '（' + g.items.length + ' 条）');
      g.items.forEach(function (a) {
        n++;
        lines.push(n + '. ' + (a.star ? '⭐ ' : '') + shortTitle(a));
        var s = oneLine(a, 54);
        if (s) lines.push('   ' + s);
      });
    });
    lines.push('', '📌 全天 ' + total + ' 条（' + counts + '），每条的全文中文总结见 AI Daily News，链接放主页/评论区。');
    lines.push('觉得有用就点个赞收藏，明天见 👋');
    lines.push('', '#AI #人工智能 #AI日报 #科技资讯 #大模型');
    return lines.join('\n');
  }
  if (platform === 'weibo') {
    var head2 = '【AI 日报 ' + shortDate(day.date) + '】全天 ' + total + ' 条（' + counts + '）';
    var focus = (stars.length ? stars : day.items.slice(0, 3));
    var list = '重点：' + focus.map(function (a, i) { return (i + 1) + '.' + shortTitle(a); }).join('；');
    var tail2 = ' #AI# #人工智能# 全天完整版：' + SITE;
    var body = head2 + '。' + list;
    if (body.length + tail2.length > 270) {
      body = head2 + '。' + trimTo(list, Math.max(40, 270 - head2.length - tail2.length - 1));
      tail2 = '（微博字数有限，仅列重点）' + tail2;
    }
    return body + tail2;
  }
  if (platform === 'x') {
    var posts = ['🧵 AI Daily ' + day.date + '｜全天 ' + total + ' 条（' + counts + '），逐条速览👇 #AI #人工智能'];
    var m = 0;
    dayGroups(day).forEach(function (g) {
      g.items.forEach(function (a) {
        m++;
        var s = oneLine(a, 64);
        posts.push(m + '/' + total + ' ' + CAT_EMOJI[g.cat] + ' ' + (a.star ? '⭐ ' : '')
          + trimTo(shortTitle(a) + (s ? ' — ' + s : ''), 118));
      });
    });
    posts.push('全文中文总结（每条都有）👉 ' + SITE);
    return posts.join('\n\n');
  }
  /* moments */
  var hl = (stars.length ? stars : day.items.slice(0, 3)).map(shortTitle).join('、');
  return '🤖 今日 AI 日报（' + dstr + '）出炉：全天 ' + total + ' 条，' + counts + '。\n'
    + '⭐ 重点先看：' + hl + '。\n'
    + '每条都有中文总结，点开慢慢看 👉 ' + SITE;
}
var shareState = { kind: null, id: null, date: null, platform: 'xhs' };
function shareRender() {
  var txt = '';
  var isDay = shareState.kind !== 'item';
  $('.share-panel').classList.toggle('day', isDay);
  $('#shareTitle').textContent = isDay ? '生成今日大文案' : '一键生成文案';
  $('#shareTip').textContent = isDay
    ? '整天素材拼成一条：新闻 / 博客 / 播客分组列全，⭐ 为本期重点。复制前可直接在框里改；小红书正文约 1000 字上限，超了删几条即可，封面图建议用今日精选的配图。'
    : '文案由本条的标题与核心结论原文自动拼装，复制前可直接在框里改。封面图建议用卡片上的配图。';
  if (!isDay) {
    var a = BY_ID[shareState.id];
    if (!a) return;
    $('#shareSub').textContent = CAT_LABEL[a.cat] + ' · ' + plain(a.title);
    txt = genItemCopy(a, shareState.platform);
  } else {
    var day = DAYS.filter(function (d) { return d.date === shareState.date; })[0];
    if (!day) return;
    $('#shareSub').textContent = fmtDate(day.date) + ' · 全天 ' + day.items.length + ' 条（'
      + day.counts.news + ' 新闻 · ' + day.counts.blog + ' 博客 · ' + day.counts.podcast + ' 播客）';
    txt = genDayCopy(day, shareState.platform);
  }
  var ta = $('#shareText');
  ta.value = txt;
  shareCount();
  $all('#shareTabs .share-tab').forEach(function (t) {
    t.classList.toggle('on', t.getAttribute('data-platform') === shareState.platform);
  });
  var btn = $('#shareCopy');
  btn.textContent = '复制文案';
}
function shareCount() {
  var n = $('#shareText').value.length;
  var limit = shareState.kind === 'day'
    ? ({ xhs: ' / 小红书约 1000', weibo: ' / 约 280', x: '（thread，逐条发）' }[shareState.platform] || '')
    : ({ weibo: ' / 约 280', x: ' / 约 280' }[shareState.platform] || '');
  $('#shareCount').textContent = n + ' 字' + limit;
}
function openShareItem(id) {
  shareState = { kind: 'item', id: id, date: null, platform: shareState.platform || 'xhs' };
  $('#shareOverlay').hidden = false;
  shareRender();
}
function openShareDay(date) {
  shareState = { kind: 'day', id: null, date: date, platform: shareState.platform || 'xhs' };
  $('#shareOverlay').hidden = false;
  shareRender();
}
function closeShare() { $('#shareOverlay').hidden = true; }
$all('#shareTabs .share-tab').forEach(function (t) {
  t.addEventListener('click', function () {
    shareState.platform = t.getAttribute('data-platform');
    shareRender();
  });
});
$('#shareText').addEventListener('input', shareCount);
$('#shareClose').addEventListener('click', closeShare);
$('#shareOverlay').addEventListener('click', function (e) { if (e.target === e.currentTarget) closeShare(); });
$('#shareCopy').addEventListener('click', function () {
  var ta = $('#shareText'), btn = $('#shareCopy');
  function done() {
    btn.textContent = '✓ 已复制';
    setTimeout(function () { btn.textContent = '复制文案'; }, 1800);
  }
  function fallback() {
    ta.focus(); ta.select();
    try { document.execCommand('copy'); done(); }
    catch (e) { btn.textContent = '请手动复制'; }
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(ta.value).then(done, fallback);
  } else fallback();
});

/* ---------- home / day view ---------- */
function heroHtml(day) {
  return '<section class="hero"><canvas id="heroCanvas"></canvas><div class="hero-in wrap">'
    + '<p class="hero-date">' + fmtDate(day.date) + ' · ' + wd(day.date) + ' · 最新一期</p>'
    + '<h1>AI Daily</h1>'
    + '<p class="lede">Awesome AI Daily —— AI 新闻、创业动态、深度博客与播客的中文总结，'
    + '每一篇都取自仓库原文，逐字呈现。</p>'
    + '<div class="hero-actions"><button class="btn primary btn-bigcopy" data-share-day="' + day.date + '">'
    + '<span class="bigcopy-main">✎ 生成今日大文案</span>'
    + '<span class="bigcopy-sub">一天素材一键生成小红书/微博/X/朋友圈文案 · 全天 ' + day.items.length + ' 条</span>'
    + '</button></div>'
    + '<div class="stats">'
    + '<div class="stat"><b data-count="' + META.articles + '">0</b><span>篇中文总结</span><span class="sub">共 ' + META.issues + ' 期</span></div>'
    + '<div class="stat"><b data-count="' + META.stars + '">0</b><span>篇标星重点</span><span class="sub">分类列表中的 ★</span></div>'
    + '<div class="stat"><b data-count="' + day.items.length + '">0</b><span>本期条目</span><span class="sub">' + day.counts.news + ' 新闻 · ' + day.counts.blog + ' 博客 · ' + day.counts.podcast + ' 播客</span></div>'
    + '<div class="stat"><b data-count="' + day.stars + '">0</b><span>本期标星</span><span class="sub">值得重读的几篇</span></div>'
    + '</div></div>'
    + '<div class="ticker"><div class="ticker-track">' + tickerItems(day) + tickerItems(day) + '</div></div>'
    + '</section>';
}
function tickerItems(day) {
  return day.items.map(function (a) {
    return '<span><b>' + esc(a.title) + '</b></span>';
  }).join('<span>·</span>');
}
function showcaseHtml(day) {
  var stars = day.items.filter(function (a) { return a.star; });
  if (!stars.length) stars = day.items.slice(0, 3);
  var slides = stars.map(function (a, i) {
    return '<div class="show-slide' + (i === 0 ? ' on' : '') + '" data-slide="' + i + '">'
      + '<div class="show-img">' + (a.img ? '<img src="' + esc(a.img) + '" alt="' + esc(a.imgAlt || a.title) + '">' : '') + '</div>'
      + '<div class="show-body"><div class="kicker">★ 今日精选 · ' + CAT_LABEL[a.cat] + '</div>'
      + '<h3><a href="javascript:void(0)" data-open="' + a.id + '">' + esc(a.title) + '</a></h3>'
      + (a.takeaway ? '<p>' + mdInline(a.takeaway) + '</p>' : '')
      + '<div><a class="btn primary" href="javascript:void(0)" data-open="' + a.id + '">读仓库全文 <span class="arr">→</span></a> '
      + '<button class="btn" data-share="' + a.id + '">✎ 生成文案</button> '
      + (a.origUrl ? '<a class="btn" href="' + esc(a.origUrl) + '" target="_blank" rel="noopener">阅读原文 ↗</a>' : '') + '</div>'
      + '</div></div>';
  }).join('');
  var segs = stars.map(function (_, i) { return '<i class="' + (i === 0 ? 'on' : '') + '"></i>'; }).join('');
  return '<div class="mod-head"><span class="mod-no">01</span><h2>今日精选</h2><p>本期标星 · ' + stars.length + ' 篇</p></div>'
    + '<div class="showcase" id="showcase">' + slides
    + '<div class="show-ctrl" style="position:absolute;left:0;right:0;bottom:0;padding:0 40px 18px;display:flex;justify-content:space-between;align-items:center;pointer-events:none">'
    + '<div class="show-segs" style="pointer-events:auto">' + segs + '</div>'
    + '<div style="display:flex;gap:8px;align-items:center;pointer-events:auto">'
    + '<span class="show-idx" id="showIdx">01 / 0' + stars.length + '</span>'
    + '<button class="btn ghost" id="showPrev" aria-label="上一篇">‹</button>'
    + '<button class="btn ghost" id="showPause" aria-label="暂停">❚❚</button>'
    + '<button class="btn ghost" id="showNext" aria-label="下一篇">›</button>'
    + '</div></div></div>';
}
function controlsHtml(id, st) {
  function pill(v, label) {
    return '<button class="pill' + (st.cat === v ? ' on' : '') + '" data-pill="' + v + '">' + label + '</button>';
  }
  return '<div class="controls" id="' + id + '"><div class="controls-in"><div class="pills">'
    + pill('all', '全部') + pill('news', '新闻') + pill('blog', '博客') + pill('podcast', '播客') + pill('star', '★ 标星')
    + '</div><label class="search">🔍 <input type="search" placeholder="搜索标题、结论与正文…" value="' + esc(st.q) + '" data-search></label>'
    + '</div><p class="count-note" data-count-note></p></div>';
}
function moduleHtml(cat, items, st) {
  var label = CAT_LABEL[cat];
  var no = { news: '02', blog: '03', podcast: '04' }[cat];
  var total = items.length;
  var shown = items.filter(function (a) { return matchItem(a, st); });
  var note = total ? '共 ' + total + ' 篇' : '';
  var head = '<div class="mod-head"><span class="mod-no">' + no + '</span><h2>' + label + '</h2><p>' + note + '</p>'
    + '<button class="btn ghost mini" data-only="' + cat + '">只看' + label + '</button></div>';
  if (!shown.length) return head + '<div class="empty">这一类没有命中筛选的内容</div>';
  var first = (st.cat === 'all' && !st.q);
  var grid = '<div class="grid">' + shown.map(function (a, i) {
    return cardHtml(a, first && i === 0);
  }).join('') + '</div>';
  return head + grid;
}
function modulesHtml(day, st) {
  var cats = CAT_ORDER.filter(function (c) { return day.counts[c] > 0; });
  var html = cats.map(function (c) {
    var items = day.items.filter(function (a) { return a.cat === c; });
    return '<section class="cat-module" data-module="' + c + '">' + moduleHtml(c, items, st) + '</section>';
  }).join('');
  var shown = day.items.filter(function (a) { return matchItem(a, st); }).length;
  html += '<p class="count-note" style="margin-top:18px">本期显示 ' + shown + ' 条 · 共 ' + day.items.length + ' 条</p>';
  return html;
}
function renderHome(idx) {
  curDay = idx;
  var day = DAYS[idx];
  var crumbs = '';
  if (idx > 0) {
    crumbs = '<p class="crumbs"><a href="#/">首页</a> / <b>' + fmtDate(day.date) + '</b> · <a href="#/">回到最新一期</a></p>';
  }
  var teaser = '';
  if (DAYS.length > 1) {
    var past = DAYS.slice(1, 6);
    teaser = '<div class="mod-head"><span class="mod-no">05</span><h2>往期</h2><p>最近 5 期</p></div>'
      + '<div class="arch-teaser">'
      + past.map(function (d) {
          var lead = d.items[0];
          return '<div class="tease" data-day="' + d.date + '"><b>' + fmtDate(d.date) + '</b><span>'
            + esc(lead ? lead.title : '') + '<br>' + d.items.length + ' 篇 · ' + d.stars + ' 标星</span></div>';
        }).join('')
      + '<div class="tease more" data-goto="#/archive">往期归档页 →<span>' + META.issues + ' 期 · ' + META.articles + ' 篇</span></div>'
      + '</div>';
  }
  var pager = '<div class="pager">'
    + (idx > 0
        ? '<a class="btn" href="#/day/' + DAYS[idx - 1].date + '">← 较新一期 · ' + fmtDate(DAYS[idx - 1].date) + '</a>'
        : '<span></span>')
    + (idx < DAYS.length - 1
        ? '<a class="btn" href="#/day/' + DAYS[idx + 1].date + '">较早一期 · ' + fmtDate(DAYS[idx + 1].date) + ' →</a>'
        : '<span></span>')
    + '</div>';
  view.innerHTML = '<div class="wrap">' + crumbs + heroHtml(day) + '</div>'
    + '<div class="wrap">' + showcaseHtml(day) + controlsHtml('homeControls', homeState)
    + '<div id="modules">' + modulesHtml(day, homeState) + '</div>'
    + pager + teaser + '</div>' + footerHtml();
  afterHomeRender(day);
}
function afterHomeRender(day) {
  initParticles();
  initShowcase();
  initCountUp();
  observeCards();
  bindOpeners();
  bindControls('homeControls', homeState, function () {
    $('#modules').innerHTML = modulesHtml(day, homeState);
    observeCards(); bindOpeners();
  });
  $all('[data-day]').forEach(function (el) {
    el.addEventListener('click', function () { location.hash = '#/day/' + el.getAttribute('data-day'); });
  });
  $all('[data-goto]').forEach(function (el) {
    el.addEventListener('click', function () { location.hash = el.getAttribute('data-goto'); });
  });
  $all('[data-only]').forEach(function (el) {
    el.addEventListener('click', function () {
      homeState.cat = homeState.cat === el.getAttribute('data-only') ? 'all' : el.getAttribute('data-only');
      syncPills('homeControls', homeState);
      $('#modules').innerHTML = modulesHtml(day, homeState);
      observeCards(); bindOpeners();
    });
  });
}
function syncPills(id, st) {
  $all('#' + id + ' [data-pill]').forEach(function (p) {
    p.classList.toggle('on', p.getAttribute('data-pill') === st.cat);
  });
}
function bindControls(id, st, onChange) {
  var root = document.getElementById(id);
  if (!root) return;
  $all('[data-pill]', root).forEach(function (p) {
    p.addEventListener('click', function () {
      st.cat = p.getAttribute('data-pill');
      syncPills(id, st);
      onChange();
    });
  });
  var inp = $('[data-search]', root);
  if (inp) {
    inp.addEventListener('input', function () { st.q = inp.value.trim(); onChange(); });
  }
}

/* ---------- archive view ---------- */
function renderArchive() {
  var months = {};
  DAYS.forEach(function (d) {
    var k = d.date.slice(0, 7);
    (months[k] = months[k] || []).push(d);
  });
  var monthKeys = Object.keys(months).sort().reverse();
  function monthLabel(k) {
    var p = k.split('-');
    return (+p[0]) + ' 年 ' + (+p[1]) + ' 月';
  }
  var dirs = [['news', 'news/', '新闻目录', 'GitHub 仓库 news/ 文件夹'],
    ['blog', 'blog/', '博客目录', 'GitHub 仓库 blog/ 文件夹'],
    ['podcast', 'podcast/', '播客目录', 'GitHub 仓库 podcast/ 文件夹']].map(function (d) {
      var n = ALL.filter(function (a) { return a.cat === d[0]; }).length;
      return '<div class="dir" data-catdir="' + d[0] + '"><b>' + d[2] + '</b><span>' + n + ' 篇 · ' + d[3] + '</span></div>';
    }).join('')
    + '<div class="dir" data-ext="' + REPO + '"><b>README</b><span>仓库索引 · 在 GitHub 打开</span></div>';
  var monthHtml = monthKeys.map(function (k) {
    return '<h3 class="month">' + monthLabel(k) + '</h3><div class="arch-grid">'
      + months[k].map(function (d) {
          var lead = d.items[0];
          return '<div class="arch-card' + (DAYS.indexOf(d) === curDay ? ' cur' : '') + '" data-day="' + d.date + '">'
            + thumbHtml(lead)
            + '<div class="card-body"><div class="tagrow"><span>' + fmtDate(d.date) + ' · ' + wd(d.date) + '</span></div>'
            + '<h3>' + esc(lead ? lead.title : '') + '</h3>'
            + '<div class="card-foot"><span>' + d.items.length + ' 篇 · ' + d.stars + ' 标星</span><span class="sp"></span><span>'
            + d.counts.news + ' 新闻 · ' + d.counts.blog + ' 博客 · ' + d.counts.podcast + ' 播客</span></div></div></div>';
        }).join('') + '</div>';
  }).join('');
  var recHtml = '<div class="mod-head"><span class="mod-no">·</span><h2>每日记录</h2><p>与仓库 README 一致 · ' + META.articles + ' 行</p></div>'
    + DAYS.map(function (d) {
        var lead = d.items[0];
        return '<div class="rec-row" data-day="' + d.date + '"><span class="d">' + d.date + '</span>'
          + '<span class="t">' + esc(lead ? lead.title : '') + '</span>'
          + '<span class="c">' + d.items.length + ' 篇 · ' + d.stars + ' 标星</span></div>';
      }).join('');
  view.innerHTML = '<div class="wrap">'
    + '<p class="crumbs"><a href="#/">首页</a> / <b>往期归档</b></p>'
    + '<section class="hero" style="padding-top:24px"><div class="hero-in">'
    + '<h1 style="font-size:clamp(36px,4.5vw,56px)">往期归档</h1>'
    + '<p class="lede">共 ' + META.issues + ' 期 · ' + META.articles + ' 篇 · ' + META.stars + ' 篇标星，'
    + '从 ' + fmtDate(DAYS[DAYS.length - 1].date) + ' 到 ' + fmtDate(DAYS[0].date) + '。</p></div></section>'
    + '<div class="repo-dirs">' + dirs + '</div>'
    + monthHtml + recHtml
    + '</div>' + footerHtml();
  $all('[data-day]').forEach(function (el) {
    el.addEventListener('click', function () { location.hash = '#/day/' + el.getAttribute('data-day'); });
  });
  $all('[data-catdir]').forEach(function (el) {
    el.addEventListener('click', function () { location.hash = '#/catalog/' + el.getAttribute('data-catdir'); });
  });
  $all('[data-ext]').forEach(function (el) {
    el.addEventListener('click', function () { window.open(el.getAttribute('data-ext'), '_blank'); });
  });
  observeCards();
}

/* ---------- catalog view ---------- */
function catalogGroups(st) {
  var items = ALL.filter(function (a) { return matchItem(a, st); });
  var html = '';
  CAT_ORDER.forEach(function (cat) {
    var list = items.filter(function (a) { return a.cat === cat; });
    if (!list.length) return;
    var byDate = {};
    list.forEach(function (a) { (byDate[a.date] = byDate[a.date] || []).push(a); });
    html += '<div class="cat-group"><h3>' + CAT_LABEL[cat] + ' · ' + list.length + ' 篇</h3>';
    Object.keys(byDate).sort().reverse().forEach(function (d) {
      html += '<h3 style="font-size:16px;color:var(--muted);margin:22px 0 4px">' + fmtDate(d) + ' · ' + wd(d) + ' · ' + byDate[d].length + ' 篇</h3>';
      byDate[d].forEach(function (a, i) {
        html += '<div class="doc-row" style="--d:' + Math.min(i, 12) * 0.03 + 's" data-open="' + a.id + '">'
          + (a.star ? '<span class="st">★</span>' : '<span style="width:14px"></span>')
          + '<span class="ti">' + esc(a.title) + '</span>'
          + '<span class="or">' + esc(a.org || '') + '</span>'
          + '<span class="dt">' + shortDate(a.date) + '</span></div>';
      });
    });
    html += '</div>';
  });
  if (!items.length) html = '<div class="empty">没有命中筛选的文档</div>';
  return html;
}
function renderCatalog(cat) {
  if (cat) catState.cat = cat;
  view.innerHTML = '<div class="wrap">'
    + '<p class="crumbs"><a href="#/">首页</a> / <b>全部文档</b></p>'
    + '<section class="hero" style="padding-top:24px"><div class="hero-in">'
    + '<h1 style="font-size:clamp(36px,4.5vw,56px)">全部文档</h1>'
    + '<p class="lede">仓库全部 ' + META.articles + ' 篇中文总结，按分类与收录日期排列；点任意一篇打开仓库全文。</p>'
    + '<div class="stats">'
    + '<div class="stat"><b data-count="' + ALL.filter(function (a) { return a.cat === 'news'; }).length + '">0</b><span>篇新闻</span></div>'
    + '<div class="stat"><b data-count="' + ALL.filter(function (a) { return a.cat === 'blog'; }).length + '">0</b><span>篇博客</span></div>'
    + '<div class="stat"><b data-count="' + ALL.filter(function (a) { return a.cat === 'podcast'; }).length + '">0</b><span>期播客</span></div>'
    + '<div class="stat"><b data-count="' + META.stars + '">0</b><span>篇标星</span></div>'
    + '</div></div></section>'
    + controlsHtml('catControls', catState)
    + '<div id="catGroups">' + catalogGroups(catState) + '</div>'
    + '</div>' + footerHtml();
  initCountUp();
  bindOpeners();
  bindControls('catControls', catState, function () {
    $('#catGroups').innerHTML = catalogGroups(catState);
    bindOpeners();
  });
}

/* ---------- detail sheet ---------- */
var curDetailId = null;
function openDetail(id) {
  var a = BY_ID[id];
  if (!a) return;
  curDetailId = id;
  var metaHtml = '';
  if (a.meta && a.meta.length) {
    metaHtml = '<dl class="meta-list">' + a.meta.map(function (kv) {
      return '<div><dt>' + esc(kv[0]) + '</dt><dd>' + mdInline(kv[1]) + '</dd></div>';
    }).join('') + '</dl>';
  }
  var body = '';
  (a.sections || []).forEach(function (s) {
    if (s[0] === '核心结论' || s[0] === '一句话总结') return;
    body += '<h4 class="sec">' + esc(s[0]) + '</h4>' + mdBlock(s[1]);
  });
  sheetContent.innerHTML = '<div class="tagrow">' + tagHtml(a) + '</div>'
    + '<h1>' + esc(a.title) + '</h1>'
    + (a.img ? '<figure><img src="' + esc(a.img) + '" alt="' + esc(a.imgAlt || a.title) + '">'
        + (a.imgCredit ? '<figcaption>配图：' + esc(a.imgCredit) + '</figcaption>' : '') + '</figure>' : '')
    + metaHtml
    + (a.takeaway ? '<div class="takeaway-box"><h4>' + (a.cat === 'podcast' ? '一句话总结' : '核心结论') + '</h4><p>' + mdInline(a.takeaway) + '</p></div>' : '')
    + body
    + '<div class="sheet-links">'
    + '<button class="btn primary" data-share="' + a.id + '">✎ 一键生成文案</button>'
    + '<a class="btn" href="' + esc(a.repoUrl) + '" target="_blank" rel="noopener">在 GitHub 打开原文 ↗</a>'
    + (a.origUrl ? '<a class="btn" href="' + esc(a.origUrl) + '" target="_blank" rel="noopener">阅读原始来源 ↗</a>' : '')
    + '</div>';
  bindOpeners(sheetContent);
  sheet.scrollTop = 0;
  setFull(false);
  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
  updateSheetFill();
}
function closeDetail() {
  overlay.hidden = true;
  document.body.style.overflow = '';
  setFull(false);
}
function setFull(on) {
  overlay.classList.toggle('full', !!on);
  var btn = $('#sheetExpand');
  btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  btn.innerHTML = on ? '⛶ 退出全屏' : '⛶ 全屏阅读';
  updateSheetFill();
}
function updateSheetFill() {
  var p = $('#sheetProgress');
  if (!p || overlay.hidden) return;
  var max = sheet.scrollHeight - sheet.clientHeight;
  p.style.width = (max > 0 ? (sheet.scrollTop / max) * 100 : 0) + '%';
}
$('#sheetShare').addEventListener('click', function () {
  if (curDetailId) openShareItem(curDetailId);
});
$('#sheetClose').addEventListener('click', closeDetail);
$('#sheetExpand').addEventListener('click', function () {
  setFull(!overlay.classList.contains('full'));
});
overlay.addEventListener('click', function (e) { if (e.target === overlay) closeDetail(); });
sheet.addEventListener('scroll', updateSheetFill);
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !$('#shareOverlay').hidden) { closeShare(); return; }
  if (e.key === 'Escape' && !overlay.hidden) {
    if (overlay.classList.contains('full')) setFull(false);
    else closeDetail();
  }
});

/* ---------- motion ---------- */
function initCountUp() {
  var els = $all('[data-count]');
  if (!els.length) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      var end = +e.target.getAttribute('data-count'), t0 = null;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { e.target.textContent = end; return; }
      (function step(t) {
        if (t0 === null) t0 = t;
        var p = Math.min((t - t0) / 1100, 1);
        e.target.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      })(performance.now());
    });
  }, { threshold: 0.4 });
  els.forEach(function (el) { io.observe(el); });
}
function initParticles() {
  var cv = $('#heroCanvas');
  if (!cv) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ctx = cv.getContext('2d');
  var N = 120, pts = [], links = [], t = 0, raf = null, mx = 0, my = 0, visible = true;
  var GA = Math.PI * (3 - Math.sqrt(5));
  for (var i = 0; i < N; i++) {
    var y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(Math.max(0, 1 - y * y)), th = GA * i;
    pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
  }
  for (var a = 0; a < N; a++) for (var b = a + 1; b < N; b++) {
    var d = pts[a], e = pts[b];
    var dist = Math.hypot(d[0] - e[0], d[1] - e[1], d[2] - e[2]);
    if (dist < 0.55) links.push([a, b]);
  }
  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function draw() {
    var W = cv.clientWidth, H = cv.clientHeight, R = Math.min(W, H) * 0.36;
    var cx = W * 0.78, cy = H * 0.46;
    ctx.clearRect(0, 0, W, H);
    var rot = t * 0.00012, rx = 0.35 + my * 0.08, ry = mx * 0.12;
    var accent0 = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#0066cc';
    var glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.9);
    glow.addColorStop(0, accent0 + '2e'); glow.addColorStop(1, accent0 + '00');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.9, 0, 7); ctx.fill();
    var accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#0066cc';
    var proj = pts.map(function (p) {
      var x1 = p[0] * Math.cos(rot) + p[2] * Math.sin(rot);
      var z1 = -p[0] * Math.sin(rot) + p[2] * Math.cos(rot);
      var y1 = p[1] * Math.cos(rx) - z1 * Math.sin(rx);
      var z2 = p[1] * Math.sin(rx) + z1 * Math.cos(rx);
      var x2 = x1 * Math.cos(ry) - z2 * Math.sin(ry);
      var z3 = x1 * Math.sin(ry) + z2 * Math.cos(ry);
      var s = 1 / (1.6 - z3 * 0.45);
      return [cx + x2 * R * s, cy + y1 * R * s, z3, s];
    });
    ctx.lineWidth = 1;
    links.forEach(function (lk) {
      var p = proj[lk[0]], q = proj[lk[1]];
      var al = Math.max(0, Math.min(p[2], q[2]) + 0.55) * 0.16;
      ctx.strokeStyle = accent + Math.round(al * 255).toString(16).padStart(2, '0');
      ctx.globalAlpha = al;
      ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
    });
    ctx.globalAlpha = 1;
    proj.forEach(function (p) {
      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.35 + (p[2] + 1) * 0.3;
      ctx.beginPath(); ctx.arc(p[0], p[1], 1.6 * p[3], 0, 7); ctx.fill();
    });
    ctx.globalAlpha = 1;
    [0.42, 0.62].forEach(function (rr, ri) {
      ctx.strokeStyle = accent; ctx.globalAlpha = 0.25;
      ctx.beginPath(); ctx.ellipse(cx, cy, R * rr * 1.5, R * rr * 0.42, -0.35, 0, 7); ctx.stroke();
      var ang = t * 0.0004 * (ri ? -1 : 1) + ri * 2;
      var ox = cx + Math.cos(ang) * R * rr * 1.5, oy = cy + Math.sin(ang) * R * rr * 0.42;
      ctx.globalAlpha = 0.9; ctx.fillStyle = accent;
      ctx.beginPath(); ctx.arc(ox, oy, 3, 0, 7); ctx.fill();
    });
    ctx.globalAlpha = 1;
    t += 16;
    if (visible) raf = requestAnimationFrame(draw);
  }
  function start() { if (!raf) { resize(); raf = requestAnimationFrame(draw); } }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }
  resize();
  window.addEventListener('resize', resize);
  cv.parentElement.addEventListener('mousemove', function (e) {
    var r = cv.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width - 0.5;
    my = (e.clientY - r.top) / r.height - 0.5;
  });
  new IntersectionObserver(function (es) {
    visible = es[0].isIntersecting;
    if (visible) start(); else stop();
  }).observe(cv);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else if (visible) start();
  });
  start();
}
function initShowcase() {
  var box = $('#showcase');
  if (!box) return;
  var slides = $all('.show-slide', box);
  if (slides.length < 2) return;
  var segs = $all('.show-segs i', box);
  var idxEl = $('#showIdx');
  function show(n) {
    showIdx = (n + slides.length) % slides.length;
    slides.forEach(function (s, i) { s.classList.toggle('on', i === showIdx); });
    segs.forEach(function (s, i) {
      s.classList.toggle('on', i === showIdx);
      if (i === showIdx) { s.style.animation = 'none'; void s.offsetWidth; s.style.animation = ''; }
    });
    if (idxEl) idxEl.textContent = '0' + (showIdx + 1) + ' / 0' + slides.length;
  }
  function tick() {
    if (showTimer) clearInterval(showTimer);
    showTimer = setInterval(function () { if (!showPaused) show(showIdx + 1); }, 6000);
  }
  $('#showPrev').addEventListener('click', function () { show(showIdx - 1); tick(); });
  $('#showNext').addEventListener('click', function () { show(showIdx + 1); tick(); });
  var pauseBtn = $('#showPause');
  pauseBtn.addEventListener('click', function () {
    showPaused = !showPaused;
    pauseBtn.textContent = showPaused ? '▶' : '❚❚';
  });
  box.addEventListener('mouseenter', function () { showPaused = true; });
  box.addEventListener('mouseleave', function () { showPaused = false; });
  new IntersectionObserver(function (es) {
    if (!es[0].isIntersecting && showTimer) { clearInterval(showTimer); showTimer = null; }
    else if (es[0].isIntersecting && !showTimer) tick();
  }).observe(box);
  tick();
}

/* ---------- chrome ---------- */
var toTop = $('#toTop');
window.addEventListener('scroll', function () {
  var h = document.documentElement;
  var max = h.scrollHeight - h.clientHeight;
  $('#progress').style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  toTop.classList.toggle('show', h.scrollTop > 600);
  document.querySelector('.topbar').classList.toggle('scrolled', h.scrollTop > 24);
}, { passive: true });
toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
document.addEventListener('error', function (e) {
  if (e.target && e.target.tagName === 'IMG') {
    var th = e.target.closest('.thumb, figure');
    if (th) th.classList.add('thumb-none');
    e.target.remove();
  }
}, true);

/* ---------- router ---------- */
function route() {
  var h = location.hash || '#/';
  if (!overlay.hidden) closeDetail();
  $all('.nav a[data-nav]').forEach(function (a) { a.classList.remove('active'); });
  var m;
  if ((m = h.match(/^#\/day\/(\d{4}-\d{2}-\d{2})$/))) {
    var idx = DAYS.findIndex(function (d) { return d.date === m[1]; });
    if (idx === -1) idx = 0;
    var nav = $('.nav a[data-nav="home"]'); if (nav) nav.classList.add('active');
    renderHome(idx);
  } else if (h === '#/archive') {
    var nav2 = $('.nav a[data-nav="archive"]'); if (nav2) nav2.classList.add('active');
    renderArchive();
  } else if ((m = h.match(/^#\/catalog(?:\/(news|blog|podcast))?$/))) {
    var nav3 = $('.nav a[data-nav="catalog"]'); if (nav3) nav3.classList.add('active');
    renderCatalog(m[1] || null);
  } else {
    var nav4 = $('.nav a[data-nav="home"]'); if (nav4) nav4.classList.add('active');
    renderHome(0);
  }
  window.scrollTo(0, 0);
  var v = $('#view');
  v.classList.remove('view-in'); void v.offsetWidth; v.classList.add('view-in');
}
window.addEventListener('hashchange', route);
route();
})();
