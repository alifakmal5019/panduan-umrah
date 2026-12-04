const $ = (selector) => document.querySelector(selector);
const storageKey = "panduan-umrah-v1";
const phases = {before: "Sebelum", during: "Semasa", after: "Selepas"};
const counterIds = ["tawaf", "saie"];
const blankProgress = () => ({counts: {tawaf: 0, saie: 0}, done: {}, phase: {}});
const defaults = {...blankProgress(), duas: [], large: false};
let state = defaults;
try {
  state = {...defaults, ...JSON.parse(localStorage.getItem(storageKey))};
} catch {
  $("#storage-warning").hidden = false;
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    $("#storage-warning").hidden = true;
  } catch {
    $("#storage-warning").hidden = false;
  }
}

function announce(message) {
  $("#announcement").textContent = message;
}

function done(id) {
  return counterIds.includes(id) ? state.counts[id] === 7 : Boolean(state.done[id]);
}

function hasCompletedUmrah() {
  return ["ihram", "tawaf", "saie", "tahallul"].every(done);
}

function currentStep() {
  const id = location.hash.slice(1);
  return steps.find(step => step.id === id) ?? steps[0];
}

function openStep(id) {
  if (location.hash === "#" + id) render();
  else location.hash = id;
}

function sourceLink(id) {
  const [label, url] = sources[id];
  return `<a class="evidence" href="${url}" target="_blank" rel="noopener">${label}</a>`;
}

function renderSteps(step) {
  $("#steps").innerHTML = steps.map((item, index) => `
    <li><button type="button" class="step" data-step="${item.id}" ${item.id === step.id ? 'aria-current="step"' : ""}>
      <span class="step-num" aria-label="${done(item.id) ? "Selesai" : "Langkah " + (index + 1)}">${done(item.id) ? "✓" : index + 1}</span>
      <span class="step-label">${item.label}<small>${item.subtitle}</small></span>
    </button></li>`).join("");
}

function renderHero(step) {
  const complete = step.id === "tahallul" && hasCompletedUmrah();
  let graphic = '<span class="orbit"></span><span class="kaaba"></span>';
  if (step.id === "saie") graphic = '<div class="route"><span>Safa</span><span>Marwah</span><b>• • • • • • •</b></div>';
  if (step.id === "tahallul") graphic = '<span class="seal">✦</span>';
  $("#hero").innerHTML = `<div>
    <span class="stage">${complete ? "Kemajuan direkodkan" : "Langkah " + (steps.indexOf(step) + 1) + " daripada 5"}</span>
    <h1 id="step-title" tabindex="-1">${complete ? "Umrah selesai" : step.title}</h1>
    <p>${complete ? "Semoga Allah menerima umrah anda." : step.intro}</p>
  </div><div class="illustration" aria-hidden="true">${graphic}</div>`;
}

function renderTracker(step) {
  const tracker = $("#tracker");
  tracker.hidden = !step.unit;
  if (tracker.hidden) {
    tracker.replaceChildren();
    return;
  }
  const count = state.counts[step.id];
  let hint = "Tambah satu setiap kali kembali ke jajaran Hajar Aswad.";
  if (step.id === "saie") {
    const route = count % 2 === 0 ? "Safa ke Marwah" : "Marwah ke Safa";
    hint = count === 7 ? "Perjalanan ketujuh selesai di Marwah." : `Perjalanan ${count + 1}: ${route}. Kira apabila tiba di hujung.`;
  } else if (count === 7) hint = "Tujuh pusingan selesai.";
  tracker.innerHTML = `<div class="counter">
    <div class="counter-top"><h2>Kiraan ${step.label.toLowerCase()}</h2><span class="count">${count} / 7</span></div>
    <p>${hint}</p>
    <div class="segments" aria-hidden="true">${Array.from({length: 7}, (_, i) => `<span class="${i < count ? "filled" : ""}"></span>`).join("")}</div>
    <div class="counter-buttons">
      <button class="primary" data-count="1" ${count === 7 ? "disabled" : ""}>+ 1 ${step.unit}</button>
      <button class="secondary" data-count="-1" ${count === 0 ? "disabled" : ""}>Undur 1</button>
    </div>
    <button type="button" class="secondary counter-duas" id="step-duas">Doa saya</button>
  </div>`;
  $("#step-duas").onclick = () => showDuas(step.id);
}

function renderReadings(step) {
  const active = state.phase[step.id] ?? (step.id === "ihram" && done(step.id) ? "during" : "before");
  const showTawafLink = step.id === "ihram" && done(step.id) && active !== "before";
  $("#phase-action").innerHTML = showTawafLink
    ? '<div class="phase-action"><span>✓ Niat ditanda</span><button type="button" class="primary" data-step="tawaf">Terus ke Tawaf</button></div>'
    : "";
  $("#phases").innerHTML = Object.entries(phases).map(([id, label]) =>
    `<button type="button" class="phase" data-phase="${id}" aria-pressed="${id === active}">${label}</button>`).join("");
  $("#readings").innerHTML = step[active].map(item => {
    if (typeof item === "string") return `<p class="phase-note">${item}</p>`;
    const [title, type, arabic, roman, meaning, source, context] = item;
    return `<details class="reading">
      <summary><strong>${title}</strong> <small>${type}</small></summary>
      ${context ? `<p>${context}</p>` : ""}
      <p lang="ar" dir="rtl" class="arabic">${arabic}</p>
      ${roman ? `<p>${roman}</p>` : ""}
      ${meaning ? `<p class="meaning">${meaning}</p>` : ""}
      ${sourceLink(source)}
    </details>`;
  }).join("");
  const first = $("#readings details");
  if (first) first.open = true;
}

function renderFooter(step) {
  const later = steps[steps.indexOf(step) + 1];
  const complete = done(step.id);
  const controls = [];
  if (step.next) {
    controls.push(`<button type="button" class="${complete ? "secondary" : "primary"}" data-done="${step.id}">${complete ? "Batal tanda" : step.next}</button>`);
  }
  if (later && (step.id !== "ihram" || (complete && state.phase.ihram === "before"))) {
    const skip = step.id === "solat" && !complete;
    const label = skip ? "Langkau solat sunat" : step.id === "ihram" ? "Terus ke Tawaf" : "Seterusnya · " + later.label;
    controls.push(`<button type="button" class="${skip ? "secondary" : "primary"}" data-step="${later.id}">${label}</button>`);
  }
  $("#step-footer").innerHTML = controls.join("");
}

function render() {
  const step = currentStep();
  renderSteps(step);
  renderHero(step);
  renderTracker(step);
  renderReadings(step);
  renderFooter(step);
  $("#scale").setAttribute("aria-pressed", state.large);
  document.documentElement.style.setProperty("--arabic", state.large ? "2.25rem" : "1.75rem");
}

const dialog = $("#dialog");
let duaFilter = "all";
function showDialog(title) {
  $("#dialog-title").textContent = title;
  if (!dialog.open) dialog.showModal();
}

function textNode(tag, value, attributes = {}) {
  const node = document.createElement(tag);
  node.textContent = value;
  Object.assign(node, attributes);
  return node;
}

function showDuas(filter = "all") {
  duaFilter = filter;
  const content = $("#dialog-content");
  content.innerHTML = `<div id="dua-list"></div>
    <details id="dua-editor">
    <summary id="dua-editor-label">Tambah doa</summary>
    <form id="dua-form">
      <label for="dua-title">Tajuk</label><input id="dua-title" maxlength="100" placeholder="Contoh: Doa untuk keluarga">
      <label for="dua-text">Doa</label><textarea id="dua-text" dir="auto" required maxlength="5000"></textarea>
      <label for="dua-scope">Paparkan ketika</label>
      <select id="dua-scope"><option value="both">Tawaf dan sa’i</option><option value="tawaf">Tawaf</option><option value="saie">Sa’i</option></select>
      <div class="dialog-actions"><button class="primary" type="submit" id="save-dua">Simpan doa</button><button type="button" class="secondary" id="cancel-dua" hidden>Batal suntingan</button></div>
    </form></details>`;
  const list = $("#dua-list");
  const form = $("#dua-form");
  const scopes = {both: "Tawaf dan sa’i", tawaf: "Tawaf", saie: "Sa’i"};
  $("#dua-scope").value = filter === "all" ? "both" : filter;
  let editingId;
  const matching = state.duas.filter(dua => filter === "all" || dua.scope === "both" || dua.scope === filter);
  if (!matching.length) list.append(textNode("p", "Belum ada doa disimpan di sini."));
  for (const dua of matching) {
    const row = document.createElement("section");
    row.className = "dua-row";
    row.append(textNode("h3", dua.title || "Doa peribadi", {dir: "auto"}),
      textNode("small", scopes[dua.scope]),
      textNode("p", dua.text, {dir: "auto"}));
    const edit = textNode("button", "Sunting", {type: "button", className: "secondary"});
    edit.onclick = () => {
      editingId = dua.id;
      $("#dua-editor").open = true;
      $("#dua-editor-label").textContent = "Sunting doa";
      $("#dua-title").value = dua.title;
      $("#dua-text").value = dua.text;
      $("#dua-scope").value = dua.scope;
      $("#save-dua").textContent = "Simpan perubahan";
      $("#cancel-dua").hidden = false;
      $("#dua-title").focus();
    };
    const remove = textNode("button", "Padam", {type: "button", className: "secondary"});
    remove.onclick = () => {
      if (!window.confirm("Padam doa ini?")) return;
      state.duas = state.duas.filter(item => item.id !== dua.id);
      save();
      showDuas(duaFilter);
      announce("Doa dipadam.");
    };
    const actions = document.createElement("div");
    actions.className = "dialog-actions";
    actions.append(edit, remove);
    row.append(actions);
    list.append(row);
  }
  $("#cancel-dua").onclick = () => showDuas(duaFilter);
  $("#dua-text").oninput = (event) => event.target.setCustomValidity("");
  form.onsubmit = (event) => {
    event.preventDefault();
    const field = $("#dua-text");
    const value = field.value.trim();
    if (!value) {
      field.setCustomValidity("Masukkan doa.");
      field.reportValidity();
      return;
    }
    const dua = {
      id: editingId ?? crypto.randomUUID(),
      title: $("#dua-title").value.trim(),
      text: value,
      scope: $("#dua-scope").value
    };
    state.duas = editingId ? state.duas.map(item => item.id === editingId ? dua : item) : [...state.duas, dua];
    save();
    showDuas(duaFilter);
    $("#dua-editor-label").focus({preventScroll: true});
    announce("Doa disimpan.");
  };
  showDialog(filter === "all" ? "Doa saya" : "Doa saya · " + scopes[filter]);
}

function showReferences() {
  $("#dialog-content").innerHTML = `<ul>${["th","niat","syarat","tawaf","jawhar","mufti","nusuk","talbiah","takbir","rabbana","jabir","bebas"].map(id => "<li>" + sourceLink(id) + "</li>").join("")}</ul>`;
  showDialog("Rujukan panduan");
}

function resetProgress() {
  $("#dialog-content").innerHTML = `<p>Kiraan dan tanda selesai bagi umrah semasa akan kembali ke awal. Doa peribadi kekal disimpan.</p>
    <div class="dialog-actions"><button class="primary" id="confirm-reset">Tetapkan semula</button></div>`;
  $("#confirm-reset").onclick = () => {
    Object.assign(state, blankProgress());
    save();
    dialog.close();
    openStep("ihram");
    announce("Kemajuan ditetapkan semula.");
  };
  showDialog("Mulakan semula?");
}

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const {step, count, phase, done: mark} = button.dataset;
  const active = currentStep();
  if (step) {
    openStep(step);
    return;
  }
  if (count) {
    const value = Math.max(0, Math.min(7, state.counts[active.id] + Number(count)));
    state.counts[active.id] = value;
    save();
    renderTracker(active);
    renderSteps(active);
    const nextFocus = value === 7 ? "-1" : value === 0 ? "1" : count;
    $("[data-count='" + nextFocus + "']").focus({preventScroll: true});
    announce(`${value} daripada 7 ${active.unit} selesai.`);
    return;
  }
  if (phase) {
    state.phase[active.id] = phase;
    save();
    renderReadings(active);
    renderFooter(active);
    $("[data-phase='" + phase + "']").focus();
    return;
  }
  if (mark) {
    state.done[mark] = !state.done[mark];
    const completed = state.done[mark];
    if (mark === "ihram") state.phase.ihram = completed ? "during" : "before";
    save();
    if (completed && mark === "solat") {
      openStep("saie");
      return;
    }
    renderSteps(active);
    renderHero(active);
    renderReadings(active);
    renderFooter(active);
    const target = mark === "ihram" ? $("#reading-title") : $("#step-title");
    target.focus();
    target.scrollIntoView({block: "start"});
    announce(completed ? "Langkah ditanda selesai." : "Tanda selesai dibatalkan.");
  }
});

$("#library").onclick = () => showDuas();
$("#close-dialog").onclick = () => dialog.close();
$("#references").onclick = $("#mobile-references").onclick = showReferences;
$("#reset").onclick = $("#mobile-reset").onclick = resetProgress;
$("#scale").onclick = () => {
  state.large = !state.large;
  save();
  $("#scale").setAttribute("aria-pressed", state.large);
  document.documentElement.style.setProperty("--arabic", state.large ? "2.25rem" : "1.75rem");
};
window.addEventListener("hashchange", () => {
  render();
  $("#step-title").focus({preventScroll: true});
  window.scrollTo(0, 0);
});
render();

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
