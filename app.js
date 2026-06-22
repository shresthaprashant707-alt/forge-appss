// ============ FEEDBACK: SOUND + "HAPTIC-STYLE" ANIMATION ============
// iOS Safari does not support the real Vibration API in PWAs, so the tactile
// feel comes from a quick punchy tap-animation paired with a synthesized sound
// (Web Audio API — no external audio files needed, instant load).

let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  // iOS suspends audio context until a user gesture resumes it
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playTone(freq, duration, type, gainPeak) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type || "sine";
  osc.frequency.value = freq;
  gain.gain.value = 0;
  osc.connect(gain);
  gain.connect(ctx.destination);
  const now = ctx.currentTime;
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playCheckSound() {
  // punchy two-note "ding" — quick low thump then a bright high click
  playTone(440, 0.07, "sine", 0.16);
  setTimeout(() => playTone(880, 0.09, "sine", 0.12), 35);
}

function playUncheckSound() {
  // soft single low tone for un-checking — deliberately quieter, no celebration
  playTone(220, 0.08, "sine", 0.08);
}

function playDayCompleteSound() {
  // short ascending 3-note fanfare for hitting 100% on a day
  playTone(523.25, 0.12, "sine", 0.15); // C5
  setTimeout(() => playTone(659.25, 0.12, "sine", 0.15), 90);  // E5
  setTimeout(() => playTone(783.99, 0.18, "sine", 0.18), 180); // G5
}

function pulseTapAnimation(el) {
  el.classList.remove("tap-pulse");
  // restart animation even if rapidly tapped
  void el.offsetWidth;
  el.classList.add("tap-pulse");
}

function celebrateDayComplete() {
  playDayCompleteSound();
  const summary = document.getElementById("daySummary");
  if (summary) {
    summary.classList.remove("day-complete-burst");
    void summary.offsetWidth;
    summary.classList.add("day-complete-burst");
  }
}

// ============ STORAGE KEYS ============
const LS_CHECKS = "forge_checks";
const LS_LOGS = "forge_logs";
const LS_WEEKSTART = "forge_weekstart";
const LS_TEMPLATE = "forge_template";      // which template key this user picked
const LS_CUSTOM_SCHEDULE = "forge_custom_schedule"; // user's own schedule (for blank template, or edits)
const LS_CUSTOM_TARGETS = "forge_custom_targets";
const LS_SETUP_DONE = "forge_setup_done";

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) { return fallback; }
}
function saveJSON(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
}

let checks = loadJSON(LS_CHECKS, {});
let logs = loadJSON(LS_LOGS, []);

// ============ DETECT EXISTING USER ============
// If checks already has data in it, or setup was already completed, skip the picker.
const hasExistingData = Object.keys(checks).length > 0;
const setupDone = localStorage.getItem(LS_SETUP_DONE) === "true";

// If this looks like an existing install with real history but no template
// ever explicitly chosen, default them to "prashant" (the original week)
// and mark setup done so they never see the picker.
if (hasExistingData && !localStorage.getItem(LS_TEMPLATE)) {
  localStorage.setItem(LS_TEMPLATE, "prashant");
  localStorage.setItem(LS_SETUP_DONE, "true");
}

let SCHEDULE, TARGETS;

function loadActiveTemplate() {
  const tplKey = localStorage.getItem(LS_TEMPLATE);
  const customSchedule = loadJSON(LS_CUSTOM_SCHEDULE, null);
  const customTargets = loadJSON(LS_CUSTOM_TARGETS, null);

  if (customSchedule) {
    SCHEDULE = customSchedule;
    TARGETS = customTargets || [];
    return;
  }
  if (tplKey && TEMPLATES[tplKey]) {
    SCHEDULE = TEMPLATES[tplKey].schedule;
    TARGETS = TEMPLATES[tplKey].targets;
    // store as the "custom" copy too, so future edits don't mutate the shared template object
    saveJSON(LS_CUSTOM_SCHEDULE, SCHEDULE);
    saveJSON(LS_CUSTOM_TARGETS, TARGETS);
    return;
  }
  // fallback
  SCHEDULE = TEMPLATES.blank.schedule;
  TARGETS = TEMPLATES.blank.targets;
}
loadActiveTemplate();

// ============ WEEK START ============
let weekStartStr = localStorage.getItem(LS_WEEKSTART);
if (!weekStartStr) {
  const t = new Date();
  const dow = t.getDay();
  const diffToMon = dow === 0 ? -6 : 1 - dow;
  const mon = new Date(t);
  mon.setDate(t.getDate() + diffToMon);
  weekStartStr = isoDateStr(mon);
  localStorage.setItem(LS_WEEKSTART, weekStartStr);
}

// ============ DATE HELPERS ============
function isoDateStr(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth()+1).padStart(2,"0");
  const day = String(d.getDate()).padStart(2,"0");
  return `${y}-${m}-${day}`;
}
function todayIso() { return isoDateStr(new Date()); }
function dayAbbrev(d) { return DAYS[(d.getDay()+6)%7]; }
function fmtDateLabel(d) {
  return d.toLocaleDateString("en-AU", { weekday:"short", day:"numeric", month:"short" });
}
function weekIndexOf(dateObj) {
  const start = new Date(weekStartStr+"T00:00:00");
  const diffDays = Math.floor((dateObj - start) / 86400000);
  return Math.floor(diffDays / 7);
}
function mondayOfWeek(weekIdx) {
  const start = new Date(weekStartStr+"T00:00:00");
  const d = new Date(start);
  d.setDate(start.getDate() + weekIdx*7);
  return d;
}

// ============ APP STATE ============
const today = new Date();
let selectedDate = new Date(today);
let activeTab = "today";
let selectedMood = null;

// ============ CHECK HELPERS ============
function getDayChecks(dateIso) { return checks[dateIso] || {}; }
function setCheck(dateIso, idx, val) {
  if (!checks[dateIso]) checks[dateIso] = {};
  checks[dateIso][idx] = val;
  saveJSON(LS_CHECKS, checks);
}
function dayCompletionPct(dateIso, dayAbbr) {
  const items = SCHEDULE[dayAbbr];
  if (!items || !items.length) return 0;
  const dc = getDayChecks(dateIso);
  const done = items.filter((_, i) => dc[i]).length;
  return Math.round((done/items.length)*100);
}

// ============ TAB SWITCHING ============
function setTab(tab) {
  activeTab = tab;
  ["today","week","log"].forEach(t => {
    document.getElementById("view-"+t).classList.toggle("hidden", t !== tab);
    document.getElementById("tab-"+t).classList.toggle("active", t === tab);
  });
  if (tab === "today") renderToday();
  if (tab === "week") renderWeek();
  if (tab === "log") renderLog();
}
document.getElementById("tab-today").onclick = () => setTab("today");
document.getElementById("tab-week").onclick = () => setTab("week");
document.getElementById("tab-log").onclick = () => setTab("log");
document.getElementById("settingsBtn").onclick = () => {
  const ok = confirm("Switch templates? This replaces your current week's schedule and targets (your past check-ins and log entries stay safe).");
  if (ok) renderSetup();
};

// ============ TOP DATE ============
function renderTopDate() {
  document.getElementById("topDate").textContent = fmtDateLabel(new Date());
}

// ============ TODAY VIEW ============
function renderDaySwitch() {
  const wrap = document.getElementById("daySwitch");
  wrap.innerHTML = "";
  const curMonday = mondayOfWeek(weekIndexOf(today));
  for (let i=0;i<7;i++){
    const d = new Date(curMonday);
    d.setDate(curMonday.getDate()+i);
    const abbr = DAYS[i];
    const iso = isoDateStr(d);
    const pct = dayCompletionPct(iso, abbr);
    const btn = document.createElement("button");
    const isSelected = isoDateStr(selectedDate) === iso;
    btn.className = isSelected ? "active" : "";
    btn.innerHTML = `${abbr}<span class="pct">${pct||0}%</span>`;
    btn.onclick = () => { selectedDate = d; renderToday(); };
    wrap.appendChild(btn);
  }
}

function renderTimeline() {
  const abbr = dayAbbrev(selectedDate);
  const iso = isoDateStr(selectedDate);
  const items = SCHEDULE[abbr] || [];
  const dc = getDayChecks(iso);
  const tl = document.getElementById("timeline");
  tl.innerHTML = "";

  if (!items.length) {
    tl.innerHTML = `<div class="empty-state">No blocks for this day yet.<br><button class="save-btn" id="addBlockBtn" style="margin-top:12px;">Add a block</button></div>`;
    document.getElementById("addBlockBtn").onclick = () => openBlockEditor(abbr);
    document.getElementById("daySummary").innerHTML = "";
    return;
  }

  items.forEach((item, i) => {
    const done = !!dc[i];
    const row = document.createElement("div");
    row.className = "tl-item" + (done ? " done" : "");
    row.innerHTML = `
      <span class="tl-dot"></span>
      <span class="tl-time">${item.t}</span>
      <div class="tl-body">
        <div class="tl-label">${item.l}</div>
        <span class="tl-tag">${tagName(item.tag)}</span>
      </div>
      <div class="tl-check">
        <svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>
      </div>
    `;
    const checkEl = row.querySelector(".tl-check");
    checkEl.onclick = () => {
      const newVal = !done;
      setCheck(iso, i, newVal);

      pulseTapAnimation(checkEl);
      if (newVal) {
        playCheckSound();
      } else {
        playUncheckSound();
      }

      renderToday();

      // check if this action just completed the whole day
      if (newVal) {
        const updatedChecks = getDayChecks(iso);
        const doneNow = items.filter((_, idx) => updatedChecks[idx]).length;
        if (doneNow === items.length) {
          celebrateDayComplete();
        }
      }
    };
    tl.appendChild(row);
  });

  const doneCount = items.filter((_,i) => dc[i]).length;
  const summary = document.getElementById("daySummary");
  summary.innerHTML = `<span>${doneCount} of ${items.length} done</span><b>${Math.round((doneCount/items.length)*100)}%</b>`;
}

function tagName(tag) { return TAG_NAMES[tag] || tag; }

function renderToday() {
  renderTopDate();
  renderDaySwitch();
  renderTimeline();
}

// ============ ADD-BLOCK EDITOR (for blank / custom schedules) ============
function openBlockEditor(dayAbbr) {
  const time = prompt("Time (e.g. 9:00)");
  if (!time) return;
  const label = prompt("What's the block? (e.g. Job apps — 3 applications)");
  if (!label) return;
  const tag = (prompt("Category tag (run, gym, jobs, network, build, lang, az900, ig, life, side, deep, read): ", "life") || "life").trim();
  if (!SCHEDULE[dayAbbr]) SCHEDULE[dayAbbr] = [];
  SCHEDULE[dayAbbr].push({t:time, l:label, tag});
  SCHEDULE[dayAbbr].sort((a,b) => a.t.localeCompare(b.t, undefined, {numeric:true}));
  saveJSON(LS_CUSTOM_SCHEDULE, SCHEDULE);
  renderToday();
}

// ============ WEEK VIEW ============
function renderRuler() {
  const wrap = document.getElementById("ruler");
  wrap.innerHTML = "";
  const curMonday = mondayOfWeek(weekIndexOf(today));
  for (let i=0;i<7;i++){
    const d = new Date(curMonday);
    d.setDate(curMonday.getDate()+i);
    const abbr = DAYS[i];
    const iso = isoDateStr(d);
    const pct = dayCompletionPct(iso, abbr);
    const tick = document.createElement("div");
    tick.className = "ruler-tick" + (pct >= 100 ? " full" : "");
    tick.innerHTML = `<div class="fill" style="height:${pct}%"></div><div class="lbl">${abbr[0]}</div>`;
    wrap.appendChild(tick);
  }
}

function computeWeekCounts(weekIdx) {
  const monday = mondayOfWeek(weekIdx);
  const counts = {};
  TARGETS.forEach(t => counts[t.key] = 0);
  for (let i=0;i<7;i++){
    const d = new Date(monday);
    d.setDate(monday.getDate()+i);
    const iso = isoDateStr(d);
    const abbr = DAYS[i];
    const items = SCHEDULE[abbr] || [];
    const dc = getDayChecks(iso);
    items.forEach((item, idx) => {
      if (dc[idx] && counts.hasOwnProperty(item.tag)) {
        if (item.tag === "build" || item.tag === "deep") counts[item.tag] += 2;
        else if (item.tag === "az900") counts[item.tag] += 1;
        else counts[item.tag] += 1;
      }
    });
  }
  return counts;
}

function renderMetricGrid() {
  const wrap = document.getElementById("metricGrid");
  wrap.innerHTML = "";
  if (!TARGETS.length) {
    wrap.innerHTML = `<div class="empty-state">No targets set for this week yet.</div>`;
    return;
  }
  const curWeekIdx = weekIndexOf(today);
  const counts = computeWeekCounts(curWeekIdx);
  TARGETS.forEach(t => {
    const val = counts[t.key] || 0;
    const ratio = t.target ? val / t.target : 0;
    let statusClass = "";
    if (ratio >= 1) statusClass = "ontrack";
    else if (ratio < 0.4 && dayProgressFractionOfWeek() > 0.5) statusClass = "behind";
    const card = document.createElement("div");
    card.className = "metric-card " + statusClass;
    card.innerHTML = `
      <div class="label">${t.label}</div>
      <div class="val">${val}${t.unit}</div>
      <div class="target">of ${t.target}${t.unit} target</div>
    `;
    wrap.appendChild(card);
  });
}
function dayProgressFractionOfWeek() {
  const dow = (today.getDay()+6)%7;
  return (dow+1)/7;
}

function renderTrend() {
  const wrap = document.getElementById("trendWrap");
  wrap.innerHTML = "";
  const curWeekIdx = weekIndexOf(today);
  const numWeeksToShow = Math.min(curWeekIdx+1, 6);
  const startWeek = curWeekIdx - numWeeksToShow + 1;

  const row = document.createElement("div");
  row.className = "trend-row";

  for (let w = startWeek; w <= curWeekIdx; w++) {
    const monday = mondayOfWeek(w);
    let totalItems = 0, totalDone = 0;
    for (let i=0;i<7;i++){
      const d = new Date(monday);
      d.setDate(monday.getDate()+i);
      const iso = isoDateStr(d);
      const abbr = DAYS[i];
      const items = SCHEDULE[abbr] || [];
      const dc = getDayChecks(iso);
      totalItems += items.length;
      totalDone += items.filter((_, idx) => dc[idx]).length;
    }
    const pct = totalItems ? Math.round((totalDone/totalItems)*100) : 0;
    const bar = document.createElement("div");
    bar.className = "trend-bar";
    const isCur = w === curWeekIdx;
    bar.innerHTML = `
      <div class="stack"><div class="fill" style="height:${pct}%; background:${isCur ? "var(--accent)" : "var(--mute)"}"></div></div>
      <div class="wk">${isCur ? "now" : "wk "+(w+1)}</div>
    `;
    row.appendChild(bar);
  }
  wrap.appendChild(row);

  if (numWeeksToShow === 1) {
    const note = document.createElement("div");
    note.style.cssText = "margin-top:10px; font-size:12px; color:var(--mute); text-align:center;";
    note.textContent = "Trend builds up as you complete more weeks.";
    wrap.appendChild(note);
  }
}

function renderWeek() {
  renderTopDate();
  renderRuler();
  renderMetricGrid();
  renderTrend();
}

// ============ LOG VIEW ============
const MOODS = ["😣","😐","🙂","💪"];
function renderMoodPicker() {
  const wrap = document.getElementById("moodPick");
  wrap.innerHTML = "";
  MOODS.forEach(m => {
    const b = document.createElement("button");
    b.className = "mood-btn" + (selectedMood === m ? " active" : "");
    b.textContent = m;
    b.onclick = () => { selectedMood = m; renderMoodPicker(); };
    wrap.appendChild(b);
  });
}

document.getElementById("saveLog").onclick = () => {
  const text = document.getElementById("logText").value.trim();
  if (!text) return;
  logs.unshift({ id: Date.now(), date: todayIso(), text, mood: selectedMood, ts: new Date().toISOString() });
  saveJSON(LS_LOGS, logs);
  document.getElementById("logText").value = "";
  selectedMood = null;
  renderLog();
};

function renderLogHistory() {
  const wrap = document.getElementById("logHistory");
  wrap.innerHTML = "";
  if (!logs.length) {
    wrap.innerHTML = `<div class="empty-state">No entries yet. Write your first reflection above.</div>`;
    return;
  }
  logs.forEach(entry => {
    const d = new Date(entry.date+"T00:00:00");
    const div = document.createElement("div");
    div.className = "log-entry";
    div.innerHTML = `
      <div class="meta"><span>${fmtDateLabel(d)}</span><span>${entry.mood || ""}</span></div>
      <div class="txt"></div>
      <button class="del">Delete</button>
    `;
    div.querySelector(".txt").textContent = entry.text;
    div.querySelector(".del").onclick = () => {
      logs = logs.filter(l => l.id !== entry.id);
      saveJSON(LS_LOGS, logs);
      renderLogHistory();
    };
    wrap.appendChild(div);
  });
}

function renderLog() {
  renderTopDate();
  renderMoodPicker();
  renderLogHistory();
}

// ============ SETUP / TEMPLATE PICKER ============
function needsSetup() {
  return !hasExistingData && !setupDone;
}

function renderSetup() {
  document.getElementById("app").style.display = "none";
  const setup = document.getElementById("setup");
  setup.classList.remove("hidden");

  const grid = document.getElementById("templateGrid");
  grid.innerHTML = "";
  Object.keys(TEMPLATES).forEach(key => {
    if (key === "prashant") return; // that one is reserved/personal, not offered to new users
    const tpl = TEMPLATES[key];
    const card = document.createElement("button");
    card.className = "tpl-card";
    card.innerHTML = `<div class="tpl-name">${tpl.name}</div><div class="tpl-blurb">${tpl.blurb}</div>`;
    card.onclick = () => chooseTemplate(key);
    grid.appendChild(card);
  });
}

function chooseTemplate(key) {
  localStorage.setItem(LS_TEMPLATE, key);
  localStorage.setItem(LS_SETUP_DONE, "true");
  saveJSON(LS_CUSTOM_SCHEDULE, JSON.parse(JSON.stringify(TEMPLATES[key].schedule)));
  saveJSON(LS_CUSTOM_TARGETS, JSON.parse(JSON.stringify(TEMPLATES[key].targets)));
  loadActiveTemplate();
  document.getElementById("setup").classList.add("hidden");
  document.getElementById("app").style.display = "";
  renderToday();
}

// ============ INIT ============
if (needsSetup()) {
  renderSetup();
} else {
  renderToday();
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(()=>{});
  });
}
