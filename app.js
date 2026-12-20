import { exercises } from "./exercises.js";
import { icon, labels } from "./ui.js";
import { drawMap } from "./map.js";

const $ = selector => document.querySelector(selector);
const root = document.documentElement;
const search = $("input");
const equipment = $("#equipment");
const results = $("#results");
const stage = $("#stage");
const dialog = $("dialog");
const video = $("video");
const small = matchMedia("(max-width: 800px)");
const motion = matchMedia("(prefers-reduced-motion: no-preference)");

function read(key) {
  try { return localStorage.getItem("flex-gym-" + key); } catch { return null; }
}
function store(key, value) {
  try { localStorage.setItem("flex-gym-" + key, value); } catch { /* Use in-memory settings. */ }
}

const saved = new Set((read("saved") || "").split(",").filter(Boolean));
let lang = read("language") === "ar" ? "ar" : "en";
let group = "chest";
let part = "all";
let view = "front";
let library = true;
let filtered = [];
let playing = 0;
const t = key => labels[key][lang === "ar" ? 1 : 0];
const pressed = (button, value) => button.setAttribute("aria-pressed", value);

function theme() {
  const mode = root.dataset.theme === "light" ? "dark" : "light";
  $("#theme").innerHTML = icon(mode);
  $("#theme").setAttribute("aria-label", t(mode));
  $("#theme").title = t(mode);
}
function translate() {
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-icon],[data-label]").forEach(el => {
    const { icon: name, label } = el.dataset;
    if (name) el.innerHTML = icon(name);
    if (!label) return;
    el.setAttribute("aria-label", t(label));
    if (el.classList.contains("icon")) el.title = t(label);
    else if (name) el.insertAdjacentHTML("beforeend", `<span>${t(label)}</span>`);
    else el.textContent = t(label);
  });
  $("#language").append(lang === "ar" ? "AR" : "EN");
  $("#language").setAttribute("aria-label", lang === "ar" ? "English" : "العربية");
  $("#language").title = $("#language").ariaLabel;
  search.placeholder = t("search") + "…";
  search.setAttribute("aria-label", t("search"));
  equipment.setAttribute("aria-label", t("equipment"));
  $("#fallback").textContent = t("retry");
  theme();
}

function navigate(target, section = "all", push = true) {
  const isGroup = exercises.some(ex => ex.group === target);
  library = target !== "saved";
  if (isGroup) group = target;
  part = isGroup && exercises.some(ex => ex.group === target && ex.section === section) ? section : "all";
  if (group === "back") view = "back";
  if (group === "chest" || group === "core") view = "front";
  search.value = "";
  hideSearch();
  equipment.value = "";
  const hash = "#" + (library ? group : "saved") + (part === "all" ? "" : "/" + part);
  if (push && hash !== location.hash) history.pushState(null, "", hash);
  render();
}
function fromUrl() {
  const [target = "chest", section] = location.hash.slice(1).split("/");
  navigate(target || "chest", section, false);
}
function showResults() {
  $("#library-panel").scrollIntoView({ block: "start" });
}
function hideSearch() {
  $("header").classList.remove("searching");
  search.blur();
}

function updateMap() {
  pressed($("#front"), view === "front");
  pressed($("#back"), view === "back");
  drawMap(stage, view, library && !search.value.trim() ? group : null, t);
}

function changeView(side) {
  view = side;
  if (library && !search.value && side === "back" && ["chest", "core"].includes(group)) navigate("back");
  else if (library && !search.value && side === "front" && group === "back") navigate("chest");
  else updateMap();
  if (motion.matches) $(".body-map").animate([
    { transform: "scaleX(.65)", opacity: .4 }, { transform: "scaleX(1)", opacity: 1 }
  ], { duration: 290, easing: "ease-out" });
}
$("#front").onclick = () => changeView("front");
$("#back").onclick = () => changeView("back");
stage.onclick = event => {
  const hit = event.target.closest("[data-group]");
  if (!hit) return;
  const target = hit.dataset.group;
  navigate(target);
  if (event.detail === 0) stage.querySelector(`button[data-group="${target}"]`).focus({preventScroll:true});
  showResults();
};

function bookmark(ex) {
  const active = saved.has(ex.id);
  return `<button class="bookmark icon" aria-pressed="${active}" aria-label="${t(active ? 'remove' : 'save')} · ${ex[lang]}">${icon("save")}</button>`;
}

function card(ex, index) {
  const x = (ex.tile - 1) % 3;
  const y = Math.floor((ex.tile - 1) / 3);
  return `<article data-index="${index}">
    <button class="exercise" aria-label="${t("play")} · ${ex[lang]}">
      <span class="preview">
        <span class="photo" style="--x:${x};--y:${y};background-image:url(images/${ex.sheet}.webp)"></span>
        <span class="play">${icon("play")}</span>
        <span dir="ltr" class="duration">0:${String(ex.seconds).padStart(2,"0")}</span>
      </span>
      <span class="caption">
        <strong>${ex[lang]}</strong>
        <span class="meta">${icon("library")}${t(ex.equipment)}<i></i>${t(ex.section)}</span>
      </span>
    </button>
    ${bookmark(ex)}
  </article>`;
}

// Re-arm cards only after they leave the viewport, in either scroll direction.
const observer = new IntersectionObserver(entries => {
  for (const {target, isIntersecting, boundingClientRect} of entries) {
    if (!isIntersecting) {
      target.dataset.enter = boundingClientRect.bottom <= 0 ? "above" : "below";
    } else if (target.dataset.enter && motion.matches) {
      const dy = target.dataset.enter === "above" ? -18 : 18;
      target.animate([{opacity:.25,transform:`translateY(${dy}px)`},{opacity:1,transform:"none"}],
        { duration: 340, easing:"cubic-bezier(.2,.7,.2,1)" });
      delete target.dataset.enter;
    }
  }
});

function render() {
  updateMap();
  pressed($("#saved"), !library);
  pressed($("#library"), library);
  const query = search.value.trim().toLowerCase();
  $("#clear").hidden = !query && !$("header").classList.contains("searching");
  const category = library ? (query ? "results" : group) : "saved";
  const title = t(category);
  $("#title").textContent = title;
  document.title = title + " · FLEX Gym";
  const scoped = library && !query;
  const matches = exercises.filter(ex => {
    if (!library && !saved.has(ex.id)) return false;
    if (scoped) return ex.group === group;
    const terms = [ex.en, ex.ar, ...labels[ex.group], ...labels[ex.section], ...labels[ex.equipment]];
    const text = terms.join(" ").toLowerCase().replaceAll("-", " ");
    return query.split(/[\s-]+/).every(word => text.includes(word));
  });
  const parts = scoped ? [...new Set(matches.map(ex => ex.section))] : [];
  if (group === "chest" && scoped) parts.sort((a,b) => ["upper","middle","lower"].indexOf(a) - ["upper","middle","lower"].indexOf(b));
  $("#parts").innerHTML = parts.length ? ["all", ...parts].map(key =>
    `<button data-part="${key}" aria-pressed="${part === key}">${t(key)}</button>`).join("") : "";

  const available = matches.filter(ex => part === "all" || ex.section === part);
  const tools = [...new Set(available.map(ex => ex.equipment))];
  const current = tools.includes(equipment.value) ? equipment.value : "";
  equipment.replaceChildren(new Option(t("equipment"), ""), ...tools.map(key => new Option(t(key), key)));
  equipment.value = current;
  $("#equipment-title").textContent = t(current || "equipment");
  $(".equipment").classList.toggle("active", !!current);
  $(".equipment").hidden = tools.length <= 1 && !current;
  $(".filters").hidden = !parts.length && $(".equipment").hidden;

  const unique = new Map();
  for (const ex of available) {
    if (!current || current === ex.equipment) unique.set(ex.id, ex);
  }
  filtered = [...unique.values()];
  const count = filtered.length;
  $("#count").textContent = lang === "ar" ? `${count} ${count >= 3 && count <= 10 ? "تمارين" : "تمرين"}` : `${count} exercise${count === 1 ? "" : "s"}`;
  observer.disconnect();
  results.innerHTML = filtered.map(card).join("");
  for (const item of results.children) observer.observe(item);
  $("#empty").hidden = !!count;
  const emptySaved = !library && !saved.size;
  $("#empty-icon").innerHTML = icon(emptySaved ? "save" : "search");
  $("#empty h2").textContent = t(emptySaved ? "noSaved" : "none");
  $("#reset").textContent = t(emptySaved ? "library" : "reset");
}

$("#parts").onclick = event => {
  if (!event.target.dataset.part) return;
  const key = event.target.dataset.part;
  navigate(group, key);
  $(`[data-part="${key}"]`).focus({preventScroll:true});
};
equipment.onchange = render;
$("#reset").onclick = () => navigate(library || !saved.size ? group : "saved");
$("#library").onclick = () => { navigate(group); window.scrollTo(0,0); };
$("#saved").onclick = () => { navigate("saved"); showResults(); };
$("#theme").onclick = () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  store("theme", root.dataset.theme);
  theme();
};
$("#language").onclick = () => {
  lang = lang === "en" ? "ar" : "en";
  store("language", lang);
  translate();
  render();
};
for (const id of ["grid","list"]) {
  $("#" + id).onclick = () => {
    results.classList.toggle("list", id === "list");
    pressed($("#grid"), id === "grid");
    pressed($("#list"), id === "list");
  };
}
$("#grid").click();
$("#open-search").onclick = () => {
  $("header").classList.add("searching");
  $("#clear").hidden = false;
  search.focus();
};
$("form").onsubmit = event => {
  event.preventDefault();
  search.blur();
  showResults();
};
search.oninput = () => {
  part = "all";
  equipment.value = "";
  render();
  showResults();
};
$("#clear").onclick = () => {
  search.value = "";
  hideSearch();
  render();
  if (small.matches) $("#open-search").focus();
  else search.focus();
};
search.onkeydown = event => { if (event.key === "Escape") $("#clear").click(); };

function play(index) {
  playing = (index + filtered.length) % filtered.length;
  const ex = filtered[playing];
  $("#video-title").textContent = ex[lang];
  $(".details p").textContent = t(ex.equipment) + " · " + t(ex.section);
  $("#previous").disabled = $("#next").disabled = filtered.length < 2;
  $("#fallback").hidden = true;
  $("#waiting").hidden = false;
  if (!dialog.open) dialog.showModal();
  // Preserve the tap's user activation, including on iOS. Never wait for canplay.
  video.src = `videos/${ex.id}.mp4`;
  video.muted = true;
  video.play().catch(error => {
    if (!dialog.open || error.name === "AbortError") return;
    $("#waiting").hidden = true;
    $("#fallback").href = video.src;
    $("#fallback").hidden = false;
  });
}
video.onplaying = video.oncanplay = () => { $("#waiting").hidden = true; };
$("#previous").onclick = () => play(playing - 1);
$("#next").onclick = () => play(playing + 1);
$("#close").onclick = () => dialog.close();
dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
dialog.onclose = () => {
  video.pause();
  video.removeAttribute("src");
  video.load();
};
results.onclick = event => {
  const item = event.target.closest("article");
  if (!item) return;
  const index = Number(item.dataset.index);
  const btn = event.target.closest(".bookmark");
  if (!btn) {
    play(index);
    return;
  }
  const ex = filtered[index];
  if (saved.has(ex.id)) saved.delete(ex.id);
  else saved.add(ex.id);
  store("saved", [...saved].join(","));
  if (!library) render();
  else btn.outerHTML = bookmark(ex);
  if (!event.detail) {
    const next = results.children[Math.min(index,filtered.length - 1)];
    (next?.querySelector(".bookmark") || $("#reset")).focus();
  }
};
$("#top").onclick = () => window.scrollTo(0,0);
window.addEventListener("scroll", () => { $("#top").hidden = scrollY < 420; }, {passive:true});
window.onpopstate = () => { if (dialog.open) dialog.close(); fromUrl(); };
translate();
fromUrl();
