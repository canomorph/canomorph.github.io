/*
  Canomorph site betiği.
  İçerik: content/source.json (Türkçe, tek kaynak)
  Çeviriler: content/i18n/<dil>.json (otomatik üretilir, scripts/translate.py)
  Yeni içerik eklemek için yalnızca content/source.json düzenlenir.
*/
const HOME_PRODUCTS = 6;
const HOME_NEWS = 5;
const NEWS_PER_PAGE = 5;
const PRODUCTS_PER_PAGE = 9;
const RTL = ["ar"];
const THEME_ORDER = ["system", "light", "dark"];

let SRC = null;          // kaynak içerik
let LANGS = [];          // dil listesi
let I18N = {};           // seçili dilin çevirileri
let lang = "tr";
let theme = localStorage.getItem("canomorph-theme") || "system";

const tr = s => (s && I18N[s]) || s || "";
const u = k => tr((SRC && SRC.ui[k]) || "");
const fmtDate = d => { try { return new Date(d).toLocaleDateString(lang, { year: "numeric", month: "long", day: "numeric" }); } catch (e) { return d; } };

function detectLang(supported) {
  for (const l of (navigator.languages || [navigator.language || "en"])) {
    const c = (l || "").slice(0, 2).toLowerCase();
    if (supported.includes(c)) return c;
  }
  return "en";
}

async function loadContent() {
  const get = p => fetch(p, { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error(p); return r.json(); });
  SRC = await get("content/source.json");
  LANGS = await get("content/languages.json");
}

async function loadTranslations(code) {
  I18N = {};
  if (code === SRC.source_lang) return;
  try { I18N = await (await fetch(`content/i18n/${code}.json`, { cache: "no-cache" })).json(); } catch (e) { I18N = {}; }
}

function applyTheme(v) {
  if (!THEME_ORDER.includes(v)) v = "system";
  theme = v;
  localStorage.setItem("canomorph-theme", v);
  document.documentElement.setAttribute("data-theme", v);
  document.querySelectorAll("#theme-btn .ti").forEach(i => i.style.display = i.dataset.t === v ? "block" : "none");
}

async function applyLang(code) {
  lang = LANGS.some(l => l.code === code) ? code : "en";
  localStorage.setItem("canomorph-lang", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL.includes(lang) ? "rtl" : "ltr";
  await loadTranslations(lang);
  document.getElementById("lang-select").value = lang;
  renderPage();
}

/* ===== Ürünler ===== */
function productCard(p) {
  const icon = p.icon.img ? `<img src="${p.icon.img}" alt="">` : p.icon.emoji;
  return `<article class="card">
      <div class="ico">${icon}</div>
      <h3>${p.name}</h3>
      <span class="tag">${tr(p.tag)}</span>
      <p>${tr(p.desc)}</p>
      <div class="links">${p.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener">${u(l.label)} →</a>`).join("")}</div></article>`;
}

function renderProducts(limit) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  grid.innerHTML = SRC.products.slice(0, limit || SRC.products.length).map(productCard).join("");
}

function renderProductsPage() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  const items = SRC.products;
  const pages = Math.max(1, Math.ceil(items.length / PRODUCTS_PER_PAGE));
  const page = clampPage(pages);
  const start = (page - 1) * PRODUCTS_PER_PAGE;
  grid.innerHTML = items.slice(start, start + PRODUCTS_PER_PAGE).map(productCard).join("");
  renderPager("pager", pages, page, "products.html");
}

/* ===== Duyurular ===== */
function newsItem(n) {
  return `<li><time>${fmtDate(n.date)}</time><h3>${tr(n.title)}</h3><p>${tr(n.text)}</p></li>`;
}

function renderHomeNews() {
  const list = document.getElementById("news-list");
  if (!list) return;
  list.innerHTML = SRC.news.slice(0, HOME_NEWS).map(newsItem).join("");
  const more = document.getElementById("more-news");
  if (more) more.hidden = SRC.news.length <= HOME_NEWS;
}

function renderNewsPage() {
  const list = document.getElementById("news-list");
  if (!list) return;
  const pages = Math.max(1, Math.ceil(SRC.news.length / NEWS_PER_PAGE));
  const page = clampPage(pages);
  const start = (page - 1) * NEWS_PER_PAGE;
  list.innerHTML = SRC.news.slice(start, start + NEWS_PER_PAGE).map(newsItem).join("");
  renderPager("pager", pages, page, "news.html");
}

/* ===== Yardımcılar: sayfalama, statik metinler, bağış ===== */
function clampPage(pages) {
  const p = parseInt(new URLSearchParams(location.search).get("page"), 10) || 1;
  return Math.min(Math.max(1, p), pages);
}

function renderPager(id, pages, page, base) {
  const pager = document.getElementById(id);
  if (!pager) return;
  if (pages <= 1) { pager.innerHTML = ""; return; }
  let html = page > 1 ? `<a href="${base}?page=${page - 1}">‹ ${u("prev")}</a>` : `<span class="dis">‹ ${u("prev")}</span>`;
  for (let p = 1; p <= pages; p++)
    html += p === page ? `<span class="cur">${p}</span>` : `<a href="${base}?page=${p}">${p}</a>`;
  html += page < pages ? `<a href="${base}?page=${page + 1}">${u("next")} ›</a>` : `<span class="dis">${u("next")} ›</span>`;
  pager.innerHTML = html;
}

function translateStatic() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    if (!el.dataset.orig) el.dataset.orig = el.textContent.trim();
    el.textContent = u(el.dataset.i18n) || el.dataset.orig;
  });
}

function renderDonate() {
  const url = SRC.donation && SRC.donation.url;
  const sec = document.getElementById("donate");
  if (!sec) return;
  sec.hidden = !url;
  const btn = document.getElementById("donate-btn");
  if (btn) btn.href = url || "#";
}

function renderPage() {
  const page = document.body.dataset.page;
  translateStatic();
  document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle("active", a.dataset.nav === page));
  if (page === "home") { renderProducts(HOME_PRODUCTS); renderHomeNews(); renderDonate(); }
  if (page === "products") renderProductsPage();
  if (page === "news") renderNewsPage();
  if (page === "contact") renderContact();
  if (page === "test") renderTestList();
  if (page === "apply") renderApply();
}

function renderContact() {
  const c = SRC.contact;
  const em = document.getElementById("contact-email");
  const gh = document.getElementById("contact-github");
  if (em) { em.href = "mailto:" + c.email; em.querySelector("p").textContent = c.email; }
  if (gh) { gh.href = c.github; gh.querySelector("p").textContent = c.github.replace("https://", ""); }
}

/* ===== Test uygulamaları ===== */
function renderTestList() {
  const root = document.getElementById("test-list");
  if (!root) return;
  root.innerHTML = (SRC.testApps || []).map(a => `
    <article class="test-card">
      <div class="tc-icon"><img src="${a.icon}" alt="${a.name}"></div>
      <div class="tc-main">
        <h3>${a.name}</h3>
        <p>${tr(a.description)}</p>
        <div class="tc-cta"><a class="btn primary" href="apply.html?app=${a.id}">${u("becomeTester")}</a></div>
      </div>
      <div class="tc-shots">${a.screenshots.map(src => `<img src="${src}" alt="${a.name}">`).join("")}</div>
    </article>`).join("");
}

/* Adımlardaki kritik ögeleri (bağlantı, e-posta, tırnak içi buton metni) kalın yazar */
function emphasize(text) {
  const safe = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return safe.replace(/("[^"]+"|“[^”]+”|„[^“]+“|https?:\/\/\S+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g, m => `<strong>${m}</strong>`);
}

function renderApply() {
  const root = document.getElementById("apply-root");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("app");
  const a = (SRC.testApps || []).find(x => x.id === id);
  if (!a) { root.innerHTML = `<p>${u("testNotFound")}</p>`; return; }
  document.title = `Canomorph · ${a.name}`;
  root.innerHTML = `
    <div class="apply-head"><img src="${a.icon}" alt="${a.name}"><h1>${a.name}</h1></div>
    <p class="apply-desc">${tr(a.description)}</p>
    <ul class="apply-features">${(a.features || []).map(f => `<li>${tr(f)}</li>`).join("")}</ul>
    <div class="apply-shots">${a.screenshots.map(src => `<img src="${src}" alt="${a.name}">`).join("")}</div>
    <div class="apply-form-wrap">
    <h2 class="form-title">${u("applyTitle")}</h2>
    <form class="apply-form" id="apply-form" novalidate>
      <label>${u("formName")}<input name="name" autocomplete="name" required></label>
      <label>${u("formEmail")}<input name="email" type="email" autocomplete="email" required></label>
      <label class="consent"><input type="checkbox" name="consent" required> <span>${u("formConsent")}</span></label>
      <input type="text" name="botcheck" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
      <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" style="display:none">
      <button type="submit">${u("formSubmit")}</button>
      <p id="form-msg" class="form-msg" role="status"></p>
    </form>
    </div>
    <section class="apply-info">
      <h2>${u("testInfoTitle")}</h2>
      <ol>${a.steps.map(st => `<li>${emphasize(tr(st))}</li>`).join("")}</ol>
    </section>`;
  document.getElementById("apply-form").addEventListener("submit", e => submitApply(e, a));
}

async function submitApply(e, app) {
  e.preventDefault();
  const f = e.target, msg = document.getElementById("form-msg"), btn = f.querySelector("button");
  const set = (cls, text) => { msg.className = "form-msg " + cls; msg.textContent = text; };
  // Gizli alan doldurulmuşsa bottur, sessizce yok say
  if (f.elements.botcheck.value) return;
  const name = f.elements.name.value.trim(), email = f.elements.email.value.trim();
  if (!name || !f.elements.email.checkValidity() || !email || !f.elements.consent.checked) { set("err", u("formError")); return; }
  const data = { app: app.id, name, email };

  const endpoint = SRC.forms && SRC.forms.endpoint;
  if (!endpoint) {
    msg.className = "form-msg err"; msg.textContent = u("formError"); return;
  }
  try {
    const r = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    });
    if (!r.ok) throw new Error(r.status);
    msg.className = "form-msg ok"; msg.textContent = u("formSent"); f.reset();
  } catch (err) {
    msg.className = "form-msg err"; msg.textContent = u("formError");
  }
}

/* ===== Başlatma ===== */
document.addEventListener("DOMContentLoaded", async () => {
  await loadContent();
  document.getElementById("year").textContent = new Date().getFullYear();

  const ls = document.getElementById("lang-select");
  ls.innerHTML = LANGS.map(l => `<option value="${l.code}">${l.name}</option>`).join("");
  ls.addEventListener("change", e => applyLang(e.target.value));

  const tbtn = document.getElementById("theme-btn");
  if (tbtn) tbtn.addEventListener("click", () =>
    applyTheme(THEME_ORDER[(THEME_ORDER.indexOf(theme) + 1) % THEME_ORDER.length]));

  applyTheme(theme);
  const supported = LANGS.map(l => l.code);
  const saved = localStorage.getItem("canomorph-lang");
  await applyLang(saved && supported.includes(saved) ? saved : detectLang(supported));
});
