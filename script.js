/* DIAMOND MC — 丝滑过渡 + 资源筛选 + 小游戏（原生 JS，无依赖） */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var T = window.DiamondI18N ? window.DiamondI18N.t : function (k, v) {
    if (v) for (var x in v) k = k.split("{" + x + "}").join(v[x]); return k;
  };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- 主题切换（浅色默认 / 深色，记住选择） ---------- */
  var themeToggle = $("#themeToggle");
  function setTheme(theme, animate) {
    if (animate && !reduced) {
      document.documentElement.classList.add("theme-anim");
      setTimeout(function () { document.documentElement.classList.remove("theme-anim"); }, 850);
    }
    document.documentElement.dataset.theme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0a1024" : "#eef3ff");
    try { localStorage.setItem("diamond-mc-theme", theme); } catch (e) {}
  }
  if (themeToggle) themeToggle.addEventListener("click", function () {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true);
  });

  /* ---------- Toast ---------- */
  var toastEl = $("#toast"), toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2300);
  }

  /* ---------- 背景漂浮像素 ---------- */
  var canvas = $("#pixels");
  if (canvas && !reduced) {
    var ctx = canvas.getContext("2d"), parts = [], W = 0, H = 0, running = true;
    var colors = ["56,189,248", "168,85,247", "74,222,128", "251,191,36", "255,77,94"];
    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    function spawn(init) {
      return {
        x: Math.random() * W,
        y: init ? Math.random() * H : H + 16,
        s: 3 + Math.random() * 7,
        v: .18 + Math.random() * .5,
        drift: (Math.random() - .5) * .35,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - .5) * .012,
        c: colors[(Math.random() * colors.length) | 0],
        a: .14 + Math.random() * .3
      };
    }
    resize();
    var count = Math.min(46, Math.max(20, (W / 30) | 0));
    for (var i = 0; i < count; i++) parts.push(spawn(true));
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", function () { running = !document.hidden; });
    (function loop() {
      requestAnimationFrame(loop);
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var j = 0; j < parts.length; j++) {
        var p = parts[j];
        p.y -= p.v; p.x += p.drift; p.rot += p.vr;
        if (p.y < -18) parts[j] = p = spawn(false);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = "rgba(" + p.c + "," + p.a + ")";
        ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s);
        ctx.restore();
      }
    })();
  }

  /* ---------- 滚动浮现 + 数字计数 ---------- */
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    if (reduced) { el.textContent = target; return; }
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var t = Math.min(1, (ts - start) / 1300);
      el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      $$("[data-count]", en.target).forEach(countUp);
      if (en.target.hasAttribute("data-count")) countUp(en.target);
      revealIO.unobserve(en.target);
    });
  }, { threshold: .14 });
  $$(".reveal").forEach(function (el) { revealIO.observe(el); });

  /* ---------- 草方块点击旋转 ---------- */
  var cubeWrap = $("#cubeWrap"), cube = $("#cube");
  function spinCube() {
    if (!cube || cube.classList.contains("spinning")) return;
    cube.classList.add("spinning");
    setTimeout(function () { cube.classList.remove("spinning"); }, 1180);
  }
  if (cubeWrap) {
    cubeWrap.addEventListener("click", spinCube);
    cubeWrap.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); spinCube(); }
    });
  }

  /* ---------- 滑动指示器（Dock / Tabs 共用） ---------- */
  function moveIndicator(indicator, item) {
    if (!indicator || !item) return;
    indicator.style.width = item.offsetWidth + "px";
    indicator.style.transform = "translateX(" + item.offsetLeft + "px)";
  }

  /* Dock：滚动高亮 + 平滑跳转 */
  var dockItems = $$(".dock-item"), dockIndicator = $("#dockIndicator");
  function setDock(id) {
    dockItems.forEach(function (it) {
      var on = it.getAttribute("data-section") === id;
      it.classList.toggle("is-active", on);
      if (on) moveIndicator(dockIndicator, it);
    });
  }
  var sectionIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) setDock(en.target.id); });
  }, { rootMargin: "-38% 0px -52% 0px" });
  ["home", "resources", "allResources", "games", "install", "faq"].forEach(function (id) {
    var s = document.getElementById(id);
    if (s) sectionIO.observe(s);
  });
  $$("[data-nav]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      history.replaceState(null, "", a.getAttribute("href"));
    });
  });

  /* ---------- 资源数据渲染与筛选 ---------- */
  var CAT_LABEL = { mods: "🧩 模组", shaders: "✨ 光影", packs: "🎨 材质包" };
  function catLabel(cat) { return T(CAT_LABEL[cat]); }
  var CAT_EMOJI = { mods: "🧩", shaders: "✨", packs: "🎨" };
  var LOADER_LABEL = { fabric: "Fabric", forge: "Forge", neoforge: "NeoForge",
    quilt: "Quilt", iris: "Iris", optifine: "OptiFine", datapack: "数据包" };
  function loaderLabel(l) { return l === "datapack" ? T("数据包") : (LOADER_LABEL[l] || l); }
  var state = { cat: "all", version: "all", loader: "all", q: "" };
  var cardsEl = $("#cards"), emptyEl = $("#empty"), countEl = $("#resultCount");

  function fmtDownloads(n) {
    var zh = !window.DiamondI18N || window.DiamondI18N.lang.indexOf("zh") === 0;
    if (zh) {
      if (n >= 100000000) return (n / 100000000).toFixed(1).replace(/\.0$/, "") + " 亿";
      if (n >= 10000) return (n / 10000).toFixed(1).replace(/\.0$/, "") + " 万";
      return String(n);
    }
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
    return String(n);
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function iconHTML(item, cls) {
    var img = item.icon
      ? '<img src="' + esc(item.icon) + '" alt="" loading="lazy" onerror="this.remove()">'
      : "";
    return '<span class="' + cls + '" aria-hidden="true">' + CAT_EMOJI[item.cat] + img + "</span>";
  }
  function filtered() {
    return RESOURCES.filter(function (it) {
      if (state.cat !== "all" && it.cat !== state.cat) return false;
      if (state.version !== "all" && it.versions.indexOf(state.version) < 0) return false;
      if (state.loader !== "all" && it.loaders.indexOf(state.loader) < 0) return false;
      if (state.q) {
        var hay = (it.name + " " + it.en + " " + it.desc + " " + T(it.desc) + " " + it.tags.join(" ") + " " + it.tags.map(function (x) { return T(x); }).join(" ")).toLowerCase();
        if (hay.indexOf(state.q.toLowerCase()) < 0) return false;
      }
      return true;
    });
  }
  function cardHTML(it, i) {
    var tags = it.tags.slice(0, 2).map(function (t) {
      return '<span class="tag">' + esc(T(t)) + "</span>";
    }).join("");
    var vers = it.versions.slice(0, 3).map(function (v) {
      return '<span class="tag tag-plain">' + esc(v) + "</span>";
    }).join("");
    return '<article class="card" style="--i:' + Math.min(i, 14) + '" tabindex="0" role="button" ' +
      'data-id="' + esc(it.id) + '" aria-haspopup="dialog" aria-label="' + esc(T("查看 {name} 详情", { name: T(it.name) })) + '">' +
      '<div class="card-top">' + iconHTML(it, "card-icon") +
      "<div><h3>" + esc(T(it.name)) + '</h3><div class="card-en">' + esc(it.en) + " · " + catLabel(it.cat) + "</div></div></div>" +
      "<p>" + esc(T(it.desc)) + "</p>" +
      '<div class="card-tags">' + tags + vers + "</div>" +
      '<div class="card-foot"><span class="card-downloads">' + esc(T("⬇ {n} 下载", { n: fmtDownloads(it.downloads) })) + '</span>' +
      '<span class="card-more">' + esc(T("详情")) + ' <span>→</span></span></div></article>';
  }
  var firstRender = true;
  function render() {
    var list = filtered();
    var paint = function () {
      cardsEl.innerHTML = list.map(cardHTML).join("");
      emptyEl.hidden = list.length > 0;
      countEl.textContent = T("共 {n} 个资源", { n: list.length }) +
        (state.cat === "all" ? "" : " · " + catLabel(state.cat));
      bindCards();
    };
    if (firstRender || reduced || !cardsEl.children.length) { paint(); firstRender = false; return; }
    /* 旧卡片先丝滑退场，新卡片再逐个浮入 */
    $$(".card", cardsEl).forEach(function (c, i) {
      c.style.transitionDelay = Math.min(i, 10) * 18 + "ms";
      c.classList.add("leaving");
    });
    setTimeout(paint, 300);
  }

  /* 分类 Tabs */
  var tabs = $$(".tab"), tabsIndicator = $("#tabsIndicator");
  function setTab(tab) {
    tabs.forEach(function (t) { t.classList.toggle("is-active", t === tab); });
    moveIndicator(tabsIndicator, tab);
    state.cat = tab.getAttribute("data-cat");
    render();
  }
  tabs.forEach(function (tab) { tab.addEventListener("click", function () { setTab(tab); }); });

  /* 筛选 Chips */
  function buildChips(el, values, key, labelFn) {
    el.innerHTML = values.map(function (v) {
      return '<button type="button" class="chip' + (v === "all" ? " is-active" : "") +
        '" data-value="' + esc(v) + '">' + esc(labelFn(v)) + "</button>";
    }).join("");
    $$(".chip", el).forEach(function (chip) {
      chip.addEventListener("click", function () {
        $$(".chip", el).forEach(function (c) { c.classList.toggle("is-active", c === chip); });
        state[key] = chip.getAttribute("data-value");
        render();
      });
    });
  }
  function buildAllChips() {
    buildChips($("#versionChips"), ["all", "26.x", "1.21.x", "1.20.1", "1.19.2", "1.18.2"],
      "version", function (v) { return v === "all" ? T("全部版本") : v; });
    buildChips($("#loaderChips"), ["all", "fabric", "forge", "neoforge", "iris", "optifine"],
      "loader", function (v) { return v === "all" ? T("全部加载器") : loaderLabel(v); });
    $$(".chips .chip").forEach(function (c) {
      var parent = c.parentNode.id;
      var cur = parent === "versionChips" ? state.version : state.loader;
      c.classList.toggle("is-active", c.getAttribute("data-value") === cur);
    });
  }
  buildAllChips();

  /* 搜索（防抖 + 实时筛选） */
  var searchInput = $("#searchInput"), searchClear = $("#searchClear"), searchTimer = null;
  searchInput.addEventListener("input", function () {
    searchClear.hidden = !searchInput.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () { state.q = searchInput.value.trim(); render(); }, 220);
  });
  searchClear.addEventListener("click", function () {
    searchInput.value = ""; searchClear.hidden = true; state.q = ""; render(); searchInput.focus();
  });
  $("#resetFilters").addEventListener("click", function () {
    state = { cat: "all", version: "all", loader: "all", q: "" };
    searchInput.value = ""; searchClear.hidden = true;
    $$(".chips .chip").forEach(function (c) {
      c.classList.toggle("is-active", c.getAttribute("data-value") === "all");
    });
    setTab(tabs[0]);
  });

  /* ---------- 详情展开层（FLIP 卡片展开） ---------- */
  var overlay = $("#overlay"), panel = $("#overlayPanel"), overlayBody = $("#overlayBody");
  var sourceCard = null, animating = false;

  function detailHTML(it) {
    var loaders = it.loaders.length
      ? it.loaders.map(loaderLabel).join(" / ")
      : T("无需加载器");
    return '<div class="overlay-head">' + iconHTML(it, "overlay-icon") +
      '<div><h3 id="overlayTitle">' + esc(T(it.name)) + '</h3><div class="overlay-en">' +
      esc(it.en) + " · " + catLabel(it.cat) + "</div></div></div>" +
      "<p>" + esc(T(it.long)) + "</p>" +
      '<ul class="overlay-meta">' +
      "<li>" + esc(T("支持版本：{v}", { v: it.versions.join(", ") || T("见官方页面") })) + "</li>" +
      "<li>" + esc(T("加载器：{v}", { v: loaders })) + "</li>" +
      "<li>" + esc(T("官方下载量：约 {n} 次（Modrinth 数据）", { n: fmtDownloads(it.downloads) })) + "</li>" +
      "<li>" + esc(T("标签：{v}", { v: it.tags.map(function (x) { return T(x); }).join(" · ") })) + "</li></ul>" +
      '<div class="overlay-actions"><a class="btn btn-primary" href="' + esc(it.url) +
      '" target="_blank" rel="noopener">' + esc(T("⬇ 去 Modrinth 官方下载")) + '</a></div>' +
      '<p class="overlay-note">' + esc(T("在官方页面选择你的游戏版本与加载器再下载，本站不重新分发文件。")) + '</p>';
  }
  function flipTransform(fromRect, toRect) {
    var dx = (fromRect.left + fromRect.width / 2) - (toRect.left + toRect.width / 2);
    var dy = (fromRect.top + fromRect.height / 2) - (toRect.top + toRect.height / 2);
    var sx = Math.max(.08, fromRect.width / toRect.width);
    var sy = Math.max(.08, fromRect.height / toRect.height);
    return "translate(calc(-50% + " + dx + "px), calc(-50% + " + dy + "px)) scale(" + sx + ", " + sy + ")";
  }
  function openDetail(item, card) {
    if (animating) return;
    animating = true;
    sourceCard = card;
    overlayBody.innerHTML = detailHTML(item);
    overlay.hidden = false;
    document.body.classList.add("overlay-locked");
    panel.scrollTop = 0;
    if (reduced || !card) {
      overlay.classList.add("open");
      animating = false;
      $("#overlayClose").focus();
      return;
    }
    var from = card.getBoundingClientRect();
    panel.style.transition = "none";
    panel.style.opacity = "0";
    var to = panel.getBoundingClientRect();
    panel.style.transform = flipTransform(from, to);
    panel.style.borderRadius = "28px";
    card.classList.add("is-source");
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        panel.style.transition = "transform .68s cubic-bezier(.22,1.18,.36,1), opacity .4s ease, border-radius .68s ease";
        panel.style.transform = "translate(-50%, -50%) scale(1, 1)";
        panel.style.opacity = "1";
        panel.style.borderRadius = "32px";
        overlay.classList.add("open");
        setTimeout(function () { animating = false; $("#overlayClose").focus(); }, 700);
      });
    });
  }
  function closeDetail() {
    if (overlay.hidden || animating) return;
    animating = true;
    overlay.classList.remove("open");
    var finish = function () {
      overlay.hidden = true;
      document.body.classList.remove("overlay-locked");
      if (sourceCard) sourceCard.classList.remove("is-source");
      panel.style.transition = ""; panel.style.transform = ""; panel.style.opacity = "";
      sourceCard = null; animating = false;
    };
    if (reduced || !sourceCard) { finish(); return; }
    var to = panel.getBoundingClientRect();
    var from = sourceCard.getBoundingClientRect();
    panel.style.transition = "transform .55s cubic-bezier(.32,.72,0,1), opacity .45s ease";
    panel.style.transform = flipTransform(from, to);
    panel.style.opacity = "0";
    setTimeout(finish, 560);
  }
  function bindCards() {
    $$(".card", cardsEl).forEach(function (card) {
      var open = function () {
        var item = RESOURCES.filter(function (r) { return r.id === card.getAttribute("data-id"); })[0];
        if (item) openDetail(item, card);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
        card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
      });
    });
  }
  $("#overlayClose").addEventListener("click", closeDetail);
  $("#overlayBackdrop").addEventListener("click", closeDetail);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDetail();
  });

  render();
  requestAnimationFrame(function () {
    moveIndicator(tabsIndicator, $(".tab.is-active"));
    setDock("home");
  });
  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      moveIndicator(tabsIndicator, $(".tab.is-active"));
      moveIndicator(dockIndicator, $(".dock-item.is-active"));
    }, 120);
  });

  /* ---------- FAQ 手风琴 ---------- */
  $$(".faq-item").forEach(function (item) {
    var btn = $(".faq-q", item);
    btn.addEventListener("click", function () {
      var willOpen = !item.classList.contains("open");
      $$(".faq-item.open").forEach(function (o) {
        o.classList.remove("open");
        $(".faq-q", o).setAttribute("aria-expanded", "false");
      });
      if (willOpen) { item.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
    });
  });

  /* ================= 小游戏 ================= */

  /* ---- 1) 挖矿点击 ---- */
  (function () {
    var stage = $("#mineStage"), block = $("#oreBlock"), face = $("#oreFace");
    var scoreEl = $("#mineScore"), comboEl = $("#mineCombo"), levelEl = $("#mineLevel");
    if (!stage) return;
    var score = 0;
    try { score = parseInt(localStorage.getItem("diamond-mc-mine") || "0", 10) || 0; } catch (e) {}
    var combo = 0, lastClick = 0, comboTimer = null;
    var ores = ["🪨", "⬛", "🟤", "⚪", "🟡", "🔴", "🟢", "💎"];
    var levels = [[0, "木镐"], [50, "石镐"], [150, "铁镐"], [400, "金镐"], [900, "钻石镐"], [2000, "下界合金镐"]];
    function level() {
      var name = levels[0][1];
      levels.forEach(function (l) { if (score >= l[0]) name = l[1]; });
      return name;
    }
    function paint(bump) {
      scoreEl.textContent = score;
      levelEl.textContent = T("镐子：{name}", { name: T(level()) });
      face.textContent = ores[Math.min(ores.length - 1, (score / 160) | 0)];
      if (bump && !reduced) {
        scoreEl.classList.remove("bump"); void scoreEl.offsetWidth; scoreEl.classList.add("bump");
      }
    }
    paint(false);
    block.addEventListener("click", function (e) {
      var now = Date.now();
      combo = (now - lastClick < 900) ? combo + 1 : 1;
      lastClick = now;
      var gain = 1 + Math.min(9, (combo / 6) | 0);
      score += gain;
      try { localStorage.setItem("diamond-mc-mine", String(score)); } catch (err) {}
      paint(true);
      if (combo >= 6) {
        comboEl.textContent = T("🔥 {n} 连击！每次 +{g}", { n: combo, g: gain });
        comboEl.classList.add("show");
        clearTimeout(comboTimer);
        comboTimer = setTimeout(function () { comboEl.classList.remove("show"); combo = 0; }, 1100);
      }
      if (!reduced) {
        var r = stage.getBoundingClientRect();
        var p = document.createElement("span");
        p.className = "mine-particle";
        p.textContent = "+" + gain;
        p.style.left = ((e.clientX || r.left + r.width / 2) - r.left) + "px";
        p.style.top = ((e.clientY || r.top + r.height / 2) - r.top) + "px";
        p.style.setProperty("--dx", ((Math.random() - .5) * 110) + "px");
        p.style.setProperty("--rot", ((Math.random() - .5) * 36) + "deg");
        stage.appendChild(p);
        setTimeout(function () { p.remove(); }, 980);
      }
    });
    $("#mineReset").addEventListener("click", function () {
      score = 0; combo = 0;
      try { localStorage.setItem("diamond-mc-mine", "0"); } catch (e) {}
      paint(false); toast(T("矿石已清空，重新开挖！"));
    });
  })();

  /* ---- 2) 合成记忆翻牌 ---- */
  (function () {
    var grid = $("#memoryGrid"), movesEl = $("#memoryMoves"), stateEl = $("#memoryState");
    if (!grid) return;
    var items = ["💎", "⛏️", "🍎", "🧨", "🌲", "🐷"];
    var first = null, lock = false, moves = 0, matched = 0;
    function shuffle(a) {
      for (var i = a.length - 1; i > 0; i--) {
        var j = (Math.random() * (i + 1)) | 0, t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }
    function start() {
      first = null; lock = false; moves = 0; matched = 0;
      movesEl.textContent = "0";
      stateEl.textContent = T("点一张牌开始");
      var deck = shuffle(items.concat(items).slice());
      grid.innerHTML = deck.map(function (emoji) {
        return '<button type="button" class="mem-card" data-emoji="' + emoji + '" aria-label="' + esc(T("翻牌")) + '">' +
          '<span class="mem-inner"><span class="mem-face mem-front">?</span>' +
          '<span class="mem-face mem-back">' + emoji + "</span></span></button>";
      }).join("");
      $$(".mem-card", grid).forEach(function (card) {
        card.addEventListener("click", function () { flip(card); });
      });
    }
    function flip(card) {
      if (lock || card.classList.contains("flipped") || card.classList.contains("matched")) return;
      card.classList.add("flipped");
      if (!first) { first = card; return; }
      moves++; movesEl.textContent = moves;
      if (first.getAttribute("data-emoji") === card.getAttribute("data-emoji")) {
        first.classList.add("matched"); card.classList.add("matched");
        first = null; matched++;
        stateEl.textContent = T("配对成功！还剩 {n} 对", { n: items.length - matched });
        if (matched === items.length) {
          stateEl.textContent = T("🎉 全部配齐！用了 {n} 步", { n: moves });
          toast(T("🎉 记忆翻牌通关！用了 {n} 步", { n: moves }));
        }
      } else {
        lock = true;
        var a = first, b = card; first = null;
        setTimeout(function () {
          a.classList.add("shake"); b.classList.add("shake");
          setTimeout(function () {
            a.classList.remove("flipped", "shake");
            b.classList.remove("flipped", "shake");
            lock = false;
          }, 460);
        }, 620);
      }
    }
    $("#memoryRestart").addEventListener("click", start);
    start();
  })();

  /* ---- 3) 打方块 · 躲苦力怕 ---- */
  (function () {
    var grid = $("#whackGrid"), scoreEl = $("#whackScore"), stateEl = $("#whackState");
    var startBtn = $("#whackStart");
    if (!grid) return;
    var cells = [], playing = false, score = 0, timeLeft = 0;
    var spawnTimer = null, tickTimer = null, active = null;
    for (var i = 0; i < 9; i++) {
      var cell = document.createElement("button");
      cell.type = "button"; cell.className = "whack-cell idle";
      cell.setAttribute("aria-label", T("方块格子"));
      cell.innerHTML = '<span class="whack-target">🟩</span>';
      grid.appendChild(cell); cells.push(cell);
      (function (c) { c.addEventListener("click", function () { hit(c); }); })(cell);
    }
    function clearActive() {
      if (active) {
        active.cell.innerHTML = '<span class="whack-target">🟩</span>';
        active.cell.classList.add("idle");
        active = null;
      }
    }
    function spawn() {
      if (!playing) return;
      clearActive();
      var cell = cells[(Math.random() * cells.length) | 0];
      var roll = Math.random();
      var kind = roll < .24 ? "creeper" : (roll < .62 ? "diamond" : "gold");
      var emoji = kind === "creeper" ? "💥" : (kind === "diamond" ? "💎" : "🟡");
      cell.innerHTML = '<span class="whack-target">' + emoji + "</span>";
      cell.classList.remove("idle");
      active = { cell: cell, kind: kind };
      var speed = Math.max(520, 980 - (30 - timeLeft) * 16);
      spawnTimer = setTimeout(spawn, speed);
    }
    function hit(cell) {
      if (!playing || !active || active.cell !== cell) return;
      var kind = active.kind;
      if (kind === "creeper") {
        score = Math.max(0, score - 3);
        cell.classList.add("hit-bad");
        stateEl.textContent = T("💥 嘶——点到苦力怕了，-3 分！");
      } else {
        score += kind === "diamond" ? 3 : 1;
        cell.classList.add("hit-good");
        stateEl.textContent = T(kind === "diamond" ? "💎 钻石 +3！" : "🟡 金子 +1");
      }
      scoreEl.textContent = score;
      if (!reduced) { scoreEl.classList.remove("bump"); void scoreEl.offsetWidth; scoreEl.classList.add("bump"); }
      var c = cell;
      clearActive();
      setTimeout(function () { c.classList.remove("hit-good", "hit-bad"); }, 420);
      clearTimeout(spawnTimer);
      spawnTimer = setTimeout(spawn, 240);
    }
    function end() {
      playing = false;
      clearTimeout(spawnTimer); clearInterval(tickTimer);
      clearActive();
      startBtn.disabled = false;
      startBtn.textContent = T("再来一局");
      stateEl.textContent = T("⏰ 时间到！最终得分 {n}", { n: score });
      var best = 0;
      try {
        best = parseInt(localStorage.getItem("diamond-mc-whack") || "0", 10) || 0;
        if (score > best) { best = score; localStorage.setItem("diamond-mc-whack", String(best)); }
      } catch (e) {}
      toast(T("🏁 得分 {n} · 历史最佳 {b}", { n: score, b: best }));
    }
    startBtn.addEventListener("click", function () {
      if (playing) return;
      playing = true; score = 0; timeLeft = 30;
      scoreEl.textContent = "0";
      startBtn.disabled = true;
      startBtn.textContent = T("游戏中…");
      stateEl.textContent = T("⏱️ 剩余 {n} 秒", { n: 30 });
      spawn();
      tickTimer = setInterval(function () {
        timeLeft--;
        if (timeLeft <= 0) { end(); return; }
        stateEl.textContent = T("⏱️ 剩余 {n} 秒", { n: timeLeft });
      }, 1000);
    });
  })();
  /* 语言切换后重渲染动态内容 */
  document.addEventListener("diamond-lang-change", function () {
    buildAllChips();
    firstRender = true;
    render();
    moveIndicator(tabsIndicator, $(".tab.is-active"));
    moveIndicator(dockIndicator, $(".dock-item.is-active"));
  });
})();
