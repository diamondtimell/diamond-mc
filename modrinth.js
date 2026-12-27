/* DIAMOND MC — Modrinth 全网搜索（官方 API 实时数据）
   全部模组 / 光影 / 材质包上架展示；下载走 Modrinth 官方文件链接，
   另有「去官网」按钮跳作者官方页面。本站不重新分发文件。 */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var T = window.DiamondI18N ? window.DiamondI18N.t : function (k, v) {
    if (v) for (var x in v) k = k.split("{" + x + "}").join(v[x]); return k;
  };
  var root = $("#allResources");
  if (!root) return;

  var API = "https://api.modrinth.com/v2";
  var PAGE = 24;
  var TYPE_LABEL = { mod: "🧩 模组", shader: "✨ 光影", resourcepack: "🎨 材质包" };
  var TYPE_EMOJI = { mod: "🧩", shader: "✨", resourcepack: "🎨" };
  var state = { q: "", type: "all", version: "all", loader: "all", sort: "downloads", offset: 0, total: 0, loading: false };
  var hits = [];
  var ctrl = null, timer = null, seq = 0;

  var input = $("#mrSearch"), clearBtn = $("#mrClear"), grid = $("#mrCards"),
      countEl = $("#mrCount"), statusEl = $("#mrStatus"), moreBtn = $("#mrMore"),
      versionSel = $("#mrVersion"), loaderSel = $("#mrLoader"), sortSel = $("#mrSort");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmt(n) {
    var zh = !window.DiamondI18N || window.DiamondI18N.lang.indexOf("zh") === 0;
    n = +n || 0;
    if (zh) {
      if (n >= 1e8) return (n / 1e8).toFixed(1).replace(/\.0$/, "") + " 亿";
      if (n >= 1e4) return (n / 1e4).toFixed(1).replace(/\.0$/, "") + " 万";
      return String(n);
    }
    if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M";
    if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, "") + "k";
    return String(n);
  }
  function toast(msg) {
    var el = $("#toast"); if (!el) return;
    el.textContent = msg; el.classList.add("show");
    clearTimeout(el._mrTimer);
    el._mrTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }

  function facets() {
    var f = [];
    if (state.type === "all") f.push(["project_type:mod", "project_type:shader", "project_type:resourcepack"]);
    else f.push(["project_type:" + state.type]);
    if (state.version !== "all") f.push(["versions:" + state.version]);
    if (state.loader !== "all") f.push(["categories:" + state.loader]);
    return f;
  }

  function cardHTML(h, i) {
    var type = h.project_type;
    var official = "https://modrinth.com/" + type + "/" + encodeURIComponent(h.slug);
    var vers = (h.versions || []).slice(-3).reverse().map(function (v) {
      return '<span class="tag tag-plain">' + esc(v) + "</span>";
    }).join("");
    var cats = (h.display_categories || h.categories || []).slice(0, 2).map(function (c) {
      return '<span class="tag">' + esc(c) + "</span>";
    }).join("");
    var icon = h.icon_url
      ? '<img src="' + esc(h.icon_url) + '" alt="" loading="lazy" onerror="this.remove()">'
      : "";
    return '<article class="card mr-card" style="--i:' + Math.min(i, 14) + '">' +
      '<div class="card-top"><span class="card-icon" aria-hidden="true">' +
      (TYPE_EMOJI[type] || "📦") + icon + "</span>" +
      "<div><h3>" + esc(h.title) + '</h3><div class="card-en">' +
      esc(h.author || "") + " · " + esc(T(TYPE_LABEL[type] || type)) + "</div></div></div>" +
      "<p>" + esc(h.description || "") + "</p>" +
      '<div class="card-tags">' + cats + vers + "</div>" +
      '<div class="card-foot"><span class="card-downloads">' +
      esc(T("⬇ {n} 下载", { n: fmt(h.downloads) })) + " · ❤ " + esc(fmt(h.follows)) + "</span></div>" +
      '<div class="mr-actions">' +
      '<button type="button" class="btn btn-primary mr-dl" data-id="' + esc(h.project_id) +
      '" data-slug="' + esc(h.slug) + '" data-type="' + esc(type) + '">' +
      esc(T("⬇ 下载")) + "</button>" +
      '<a class="btn btn-ghost" href="' + esc(official) + '" target="_blank" rel="noopener">' +
      esc(T("🌐 去官网")) + "</a></div></article>";
  }

  function paint(append) {
    if (!append) grid.innerHTML = "";
    var start = append ? grid.children.length : 0;
    grid.insertAdjacentHTML("beforeend",
      hits.slice(start).map(function (h, i) { return cardHTML(h, i); }).join(""));
    countEl.textContent = T("全网共 {n} 个资源，已显示 {m} 个", { n: fmt(state.total), m: hits.length });
    moreBtn.hidden = hits.length >= state.total;
    statusEl.hidden = hits.length > 0;
    if (!hits.length && !state.loading) statusEl.textContent = T("没有找到符合条件的资源，换个筛选试试。");
    bindDownloads();
  }

  function search(append) {
    if (state.loading && append) return;
    var my = ++seq;
    state.loading = true;
    if (!append) { state.offset = 0; hits = []; }
    statusEl.hidden = false;
    statusEl.textContent = T("正在从 Modrinth 官方加载…");
    moreBtn.disabled = true;
    if (ctrl) ctrl.abort();
    ctrl = window.AbortController ? new AbortController() : null;
    var params = new URLSearchParams({
      query: state.q, limit: String(PAGE), offset: String(state.offset),
      index: state.q && state.sort === "downloads" ? "relevance" : state.sort,
      facets: JSON.stringify(facets())
    });
    fetch(API + "/search?" + params.toString(), ctrl ? { signal: ctrl.signal } : {})
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (d) {
        if (my !== seq) return;
        state.total = d.total_hits || 0;
        hits = hits.concat(d.hits || []);
        state.offset = hits.length;
        state.loading = false;
        moreBtn.disabled = false;
        paint(append);
      })
      .catch(function (e) {
        if (my !== seq || (e && e.name === "AbortError")) return;
        state.loading = false;
        moreBtn.disabled = false;
        statusEl.hidden = false;
        statusEl.textContent = T("加载失败，网络可能不通，点这里重试。");
        statusEl.style.cursor = "pointer";
        statusEl.onclick = function () { statusEl.onclick = null; search(false); };
        if (!append) { grid.innerHTML = ""; countEl.textContent = ""; moreBtn.hidden = true; }
      });
  }
  function reload() { search(false); }

  /* 下载：查官方版本列表，挑匹配筛选的最新版主文件，跳官方文件链接 */
  function download(btn) {
    var id = btn.getAttribute("data-id"), slug = btn.getAttribute("data-slug"),
        type = btn.getAttribute("data-type");
    var official = "https://modrinth.com/" + type + "/" + encodeURIComponent(slug) + "/versions";
    var old = btn.textContent;
    btn.disabled = true; btn.textContent = T("获取中…");
    var q = new URLSearchParams();
    if (state.version !== "all") q.set("game_versions", JSON.stringify([state.version]));
    if (state.loader !== "all" && type === "mod") q.set("loaders", JSON.stringify([state.loader]));
    fetch(API + "/project/" + encodeURIComponent(id) + "/version?" + q.toString())
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (versions) {
        var file = null;
        (versions || []).some(function (v) {
          var files = v.files || [];
          file = files.filter(function (f) { return f.primary; })[0] || files[0] || null;
          return !!file;
        });
        btn.disabled = false; btn.textContent = old;
        if (file && file.url) {
          toast(T("开始下载官方文件：{name}", { name: file.filename || "" }));
          window.open(file.url, "_blank", "noopener");
        } else {
          toast(T("没找到匹配版本，去官网选版本下载。"));
          window.open(official, "_blank", "noopener");
        }
      })
      .catch(function () {
        btn.disabled = false; btn.textContent = old;
        toast(T("获取下载失败，去官网下载。"));
        window.open(official, "_blank", "noopener");
      });
  }
  function bindDownloads() {
    $$(".mr-dl", grid).forEach(function (btn) {
      if (btn._mrBound) return; btn._mrBound = true;
      btn.addEventListener("click", function () { download(btn); });
    });
  }

  /* 分类 chips */
  $$(".mr-type").forEach(function (chip) {
    chip.addEventListener("click", function () {
      $$(".mr-type").forEach(function (c) { c.classList.toggle("is-active", c === chip); });
      state.type = chip.getAttribute("data-type");
      reload();
    });
  });
  input.addEventListener("input", function () {
    clearBtn.hidden = !input.value;
    clearTimeout(timer);
    timer = setTimeout(function () { state.q = input.value.trim(); reload(); }, 350);
  });
  clearBtn.addEventListener("click", function () {
    input.value = ""; clearBtn.hidden = true; state.q = ""; reload(); input.focus();
  });
  versionSel.addEventListener("change", function () { state.version = versionSel.value; reload(); });
  loaderSel.addEventListener("change", function () { state.loader = loaderSel.value; reload(); });
  sortSel.addEventListener("change", function () { state.sort = sortSel.value; reload(); });
  moreBtn.addEventListener("click", function () { search(true); });

  document.addEventListener("diamond-lang-change", function () {
    /* 静态文案由 i18n.js 翻译；动态卡片/计数按新语言重绘 */
    if (hits.length) { var keep = hits; hits = keep; grid.innerHTML = ""; paint(false); }
  });

  /* 滚到附近再首次加载，省流量 */
  var started = false;
  function start() { if (!started) { started = true; reload(); } }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); start(); }
    }, { rootMargin: "600px 0px" });
    io.observe(root);
  } else start();
})();
