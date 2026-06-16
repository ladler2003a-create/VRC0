const state = {
  data: null,
  activeSection: "Boundary",
  screeningType: "",
  projectName: "",
  answers: {},
};

const positiveMissingNoteExclusions = new Set([
  "No",
  "Unsure",
  "No economic basis / unsure",
  "No impact description",
  "No defined geography",
]);

const el = {};

document.addEventListener("DOMContentLoaded", async () => {
  bindElements();
  state.data = window.VRC_DATA;
  initialiseBlank();
  renderAll();
  bindActions();
});

function bindElements() {
  [
    "screeningType",
    "projectName",
    "sectionTabs",
    "questionList",
    "tier0Result",
    "interpretation",
    "tier0Score",
    "tier0Meter",
    "fatalBlockers",
    "splitFlag",
    "tier1Readiness",
    "provenanceYes",
    "evidencePosition",
    "tier1Implication",
    "basisCounts",
    "reviewItems",
    "loadExample",
    "resetForm",
    "exportJson",
    "printReport",
  ].forEach((id) => {
    el[id] = document.getElementById(id);
  });
}

function bindActions() {
  el.screeningType.addEventListener("change", () => {
    state.screeningType = el.screeningType.value;
    saveLocal();
    renderReport();
  });

  el.projectName.addEventListener("input", () => {
    state.projectName = el.projectName.value;
    saveLocal();
    renderReport();
  });

  el.loadExample.addEventListener("click", () => {
    loadTokyoExample();
    renderAll();
  });

  el.resetForm.addEventListener("click", () => {
    initialiseBlank(true);
    renderAll();
  });

  el.exportJson.addEventListener("click", exportAssessment);
  el.printReport.addEventListener("click", () => window.print());
}

function initialiseBlank(force = false) {
  const cached = force ? null : localStorage.getItem("vrcTier0Assessment");
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      state.screeningType = parsed.screeningType || state.data.screeningTypes[0];
      state.projectName = parsed.projectName || "";
      state.answers = parsed.answers || {};
      state.activeSection = parsed.activeSection || "Boundary";
      return;
    } catch {
      localStorage.removeItem("vrcTier0Assessment");
    }
  }

  state.screeningType = state.data.screeningTypes[0];
  state.projectName = "";
  state.answers = Object.fromEntries(
    state.data.blankQuestions.map((q) => [q.id, { response: "", basis: "", note: "" }])
  );
  state.activeSection = "Boundary";
  saveLocal();
}

function loadTokyoExample() {
  state.screeningType = state.data.tokyoExample.screeningType;
  state.projectName = state.data.tokyoExample.projectName;
  state.answers = Object.fromEntries(
    state.data.tokyoExample.questions.map((q) => [
      q.id,
      { response: q.response || "", basis: q.basis || "", note: q.note || "" },
    ])
  );
  state.activeSection = "Boundary";
  saveLocal();
}

function renderAll() {
  renderProject();
  renderTabs();
  renderQuestions();
  renderReport();
}

function renderProject() {
  el.screeningType.innerHTML = state.data.screeningTypes
    .map((type) => `<option value="${escapeAttr(type)}">${escapeHtml(type)}</option>`)
    .join("");
  el.screeningType.value = state.screeningType;
  el.projectName.value = state.projectName;
}

function renderTabs() {
  const sections = [...new Set(state.data.blankQuestions.map((q) => q.section))];
  el.sectionTabs.innerHTML = sections
    .map((section) => {
      const active = section === state.activeSection ? " active" : "";
      return `<button class="tab${active}" type="button" data-section="${escapeAttr(section)}">${escapeHtml(section)}</button>`;
    })
    .join("");

  el.sectionTabs.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeSection = button.dataset.section;
      saveLocal();
      renderTabs();
      renderQuestions();
    });
  });
}

function renderQuestions() {
  const questions = state.data.blankQuestions.filter((q) => q.section === state.activeSection);
  el.questionList.innerHTML = questions.map(questionCard).join("");

  el.questionList.querySelectorAll("[data-field]").forEach((input) => {
    input.addEventListener("input", () => {
      const answer = getAnswer(input.dataset.id);
      answer[input.dataset.field] = input.value;
      saveLocal();
      renderQuestions();
      renderReport();
    });
  });
}

function questionCard(q) {
  const answer = getAnswer(q.id);
  const score = scoreQuestion(q, answer.response);
  const flag = laterEvidenceFlag(q, answer);
  const options = state.data.responseSets[q.responseSet]
    .map((opt) => {
      const selected = opt.label === answer.response ? " selected" : "";
      return `<option value="${escapeAttr(opt.label)}"${selected}>${escapeHtml(opt.label)}</option>`;
    })
    .join("");
  const basisOptions = state.data.basisOptions
    .map((basis) => {
      const selected = basis === answer.basis ? " selected" : "";
      return `<option value="${escapeAttr(basis)}"${selected}>${escapeHtml(basis)}</option>`;
    })
    .join("");

  return `
    <article class="question-card">
      <div class="question-head">
        <span class="qid">${escapeHtml(q.id)}</span>
        <div>
          <h3>${escapeHtml(q.question)}</h3>
          <p class="guidance">${escapeHtml(q.guidance)}</p>
        </div>
        <span class="score-pill ${scoreClass(score)}">${scoreLabel(q, score)}</span>
      </div>
      <div class="question-fields">
        <label>
          Applicant response
          <select data-id="${escapeAttr(q.id)}" data-field="response">
            <option value=""></option>
            ${options}
          </select>
        </label>
        <label>
          Basis of response
          <select data-id="${escapeAttr(q.id)}" data-field="basis">
            <option value=""></option>
            ${basisOptions}
          </select>
        </label>
        <label>
          Optional note/source
          <textarea data-id="${escapeAttr(q.id)}" data-field="note" placeholder="Evidence note, source, or assessor comment">${escapeHtml(answer.note)}</textarea>
        </label>
      </div>
      ${flag ? `<div class="flag">${escapeHtml(flag)}</div>` : ""}
    </article>
  `;
}

function renderReport() {
  const report = calculateReport();
  el.tier0Result.textContent = report.result;
  el.interpretation.textContent = report.interpretation;
  el.tier0Score.textContent = `${report.tier0Score} / ${report.tier0Max} (${formatPct(report.tier0Pct)})`;
  el.tier0Meter.style.width = `${Math.round(report.tier0Pct * 100)}%`;
  el.fatalBlockers.textContent = report.fatalBlockers;
  el.splitFlag.textContent = report.splitFlag;
  el.tier1Readiness.textContent = `${report.tier1Class} (${formatPct(report.tier1Pct)})`;
  el.provenanceYes.textContent = report.provenanceYes;
  el.evidencePosition.textContent = report.evidencePosition;
  el.tier1Implication.textContent = report.tier1Implication;
  el.basisCounts.innerHTML = Object.entries(report.basisCounts)
    .map(([key, value]) => `<dt>${escapeHtml(key)}</dt><dd>${value}</dd>`)
    .join("");
  el.reviewItems.innerHTML = report.reviewItems.length
    ? report.reviewItems.map((item) => `<li>${escapeHtml(item)}</li>`).join("")
    : "<li>No review items raised yet.</li>";
}

function calculateReport() {
  const questions = state.data.blankQuestions;
  let tier0Score = 0;
  let tier0Max = 0;
  let tier1Score = 0;
  let tier1Max = 0;
  let fatalBlockers = 0;
  let splitNeeded = false;
  let incompleteTier0 = false;
  let positiveTier0MissingNotes = 0;
  let provenanceYes = 0;
  let controversy = false;
  const basisCounts = Object.fromEntries(state.data.basisOptions.map((basis) => [basis, 0]));
  const reviewItems = [];

  questions.forEach((q) => {
    const answer = getAnswer(q.id);
    const response = answer.response;
    const score = scoreQuestion(q, response);
    if (answer.basis && basisCounts[answer.basis] !== undefined) basisCounts[answer.basis] += 1;

    if (q.scoreGroup === "Tier0") {
      tier0Max += 4;
      tier0Score += score;
      if (!response) incompleteTier0 = true;
      if (q.gateType === "Fatal" && response === "No") {
        fatalBlockers += 1;
        reviewItems.push(`${q.id}: fatal gate answered No`);
      }
      if (q.gateType === "Split" && response === "No") {
        splitNeeded = true;
        reviewItems.push(`${q.id}: split into project clusters before unconditional pass`);
      }
      if (laterEvidenceFlag(q, answer)) positiveTier0MissingNotes += 1;
    }

    if (q.scoreGroup === "Tier1") {
      tier1Max += 4;
      tier1Score += score;
      if (response === "No" || response === "Unsure") {
        reviewItems.push(`${q.id}: Tier 1 readiness is ${response}`);
      }
    }

    if (q.scoreGroup === "Provenance" && response === "Yes") provenanceYes += 1;
    if (q.id === "R5" && response === "Yes") {
      controversy = true;
      reviewItems.push("R5: known controversy or safeguard concern declared");
    }
  });

  const tier0Pct = tier0Max ? tier0Score / tier0Max : 0;
  const tier1Pct = tier1Max ? tier1Score / tier1Max : 0;
  const splitFlag = splitNeeded ? "Yes - split into project clusters" : "No";
  const result = tier0Result({ incompleteTier0, splitNeeded, fatalBlockers, tier0Pct });
  const tier1Class = tier1Pct >= 0.7 ? "High" : tier1Pct >= 0.5 ? "Medium" : "Low";

  return {
    projectName: state.projectName,
    screeningType: state.screeningType,
    tier0Score,
    tier0Max,
    tier0Pct,
    fatalBlockers,
    splitFlag,
    result,
    tier1Score,
    tier1Max,
    tier1Pct,
    tier1Class,
    provenanceYes,
    controversyFlag: controversy ? "Yes - review required" : "No / not declared",
    basisCounts,
    positiveTier0MissingNotes,
    interpretation: interpretationFor(result),
    evidencePosition:
      positiveTier0MissingNotes > 0
        ? `Scoring does not penalize missing optional notes/sources, but ${positiveTier0MissingNotes} positive Tier 0 response(s) lack optional notes/sources and should be evidenced in later tiers.`
        : "All positive Tier 0 responses include some optional note/source, though later evidence may still be required.",
    tier1Implication:
      tier1Class === "High"
        ? "Tier 1 evidence readiness appears high."
        : `Tier 1 evidence readiness is ${tier1Class.toLowerCase()}; request focused data before full quantification.`,
    reviewItems,
  };
}

function tier0Result({ incompleteTier0, splitNeeded, fatalBlockers, tier0Pct }) {
  if (incompleteTier0) return "Incomplete / not yet assessed";
  if (splitNeeded) return "Preliminary only - split into clusters";
  if (fatalBlockers > 0) return "Reject / do not proceed until fatal gate resolved";
  if (tier0Pct >= 0.8) return "Unconditional Tier 0 pass";
  if (tier0Pct >= 0.65) return "Conditional pass";
  if (tier0Pct >= 0.5) return "Defer - evidence or logic gaps";
  return "Reject for VRC purposes";
}

function interpretationFor(result) {
  const text = {
    "Incomplete / not yet assessed": "Complete the applicant response column before relying on this report.",
    "Preliminary only - split into clusters":
      "The screening unit is not one coherent benefit pathway. Prepare separate cluster-level screens before considering an unconditional pass.",
    "Unconditional Tier 0 pass":
      "The activity clears the low-burden Tier 0 screen, subject to later evidence checks.",
    "Conditional pass": "The activity is plausible but should address evidence or logic gaps before Tier 1.",
    "Defer - evidence or logic gaps": "Do not proceed to Tier 1 until key evidence and logic gaps are addressed.",
  };
  return text[result] || "The activity does not currently meet VRC Tier 0 requirements.";
}

function getAnswer(id) {
  if (!state.answers[id]) state.answers[id] = { response: "", basis: "", note: "" };
  return state.answers[id];
}

function scoreQuestion(q, response) {
  if (q.scoreGroup === "Provenance" || !response) return 0;
  const option = state.data.responseSets[q.responseSet].find((item) => item.label === response);
  return option ? option.score : 0;
}

function laterEvidenceFlag(q, answer) {
  if (q.scoreGroup === "Provenance") return "";
  if (!answer.response || answer.note.trim()) return "";
  if (positiveMissingNoteExclusions.has(answer.response)) return "";
  return "Evidence likely required later";
}

function scoreLabel(q, score) {
  return q.scoreGroup === "Provenance" ? "Review" : `${score}/4`;
}

function scoreClass(score) {
  if (score >= 3) return "good";
  if (score >= 1) return "warn";
  return "bad";
}

function saveLocal() {
  localStorage.setItem(
    "vrcTier0Assessment",
    JSON.stringify({
      screeningType: state.screeningType,
      projectName: state.projectName,
      answers: state.answers,
      activeSection: state.activeSection,
    })
  );
}

function exportAssessment() {
  const payload = {
    exportedAt: new Date().toISOString(),
    sourceWorkbook: state.data.sourceWorkbook,
    report: calculateReport(),
    answers: state.data.blankQuestions.map((q) => ({
      id: q.id,
      section: q.section,
      question: q.question,
      ...getAnswer(q.id),
      score: scoreQuestion(q, getAnswer(q.id).response),
      laterEvidenceFlag: laterEvidenceFlag(q, getAnswer(q.id)),
    })),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const name = state.projectName.trim() || "vrc-tier0-assessment";
  a.href = url;
  a.download = `${slugify(name)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function formatPct(value) {
  return `${Math.round(value * 100)}%`;
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "assessment";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}
