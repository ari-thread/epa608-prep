(function () {
  "use strict";
  const Q = window.EPA_QUESTIONS;
  const C = window.EPA_CORE;
  const REF = window.EPA_REFERENCE;
  const L = window.EPA_LICENSE;
  const CFG = window.EPA_CONFIG;
  const S = C.SECTIONS;
  const BY = Object.fromEntries(Q.map(q => [q.id, q]));
  const FREE = C.freeIds(Q);
  const STORE = "epa608-field-prep-v1";
  const main = document.getElementById("main");
  const dialog = document.getElementById("unlock");
  let storageOK = true;

  function load() {
    try {
      const raw = localStorage.getItem(STORE);
      if (!raw) return C.initialState();
      const data = JSON.parse(raw);
      const base = C.initialState();
      if (!data || typeof data !== "object") return base;
      const st = Object.assign(base, data);
      for (const k of ["progress", "review", "drills"]) if (!st[k] || typeof st[k] !== "object" || Array.isArray(st[k])) st[k] = {};
      if (!Array.isArray(st.history)) st.history = [];
      for (const id of Object.keys(st.review)) if (!BY[id]) delete st.review[id];
      if (st.session && (!Array.isArray(st.session.items) || st.session.items.some(i => !BY[i.id]))) st.session = null;
      return st;
    } catch (_) {
      storageOK = false;
      return C.initialState();
    }
  }
  let state = load();

  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); }
    catch (_) {
      if (storageOK) toast("Progress could not be saved. Browser storage is unavailable.");
      storageOK = false;
    }
  }

  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isPro = () => L.storedLicenseValid(state.license, CFG, window.location);
  const allowed = q => isPro() || FREE.has(q.id);
  const letters = ["A", "B", "C", "D"];
  let view = "home";
  let drill = null;
  let result = null;
  let practiceChoice = { section: "core", length: "10" };
  let examChoice = "universal";
  let refFilter = "";

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.classList.remove("show"), 3200);
  }

  function fmtTime(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(total / 3600), m = Math.floor(total % 3600 / 60), s = total % 60;
    return (h ? h + ":" : "") + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }
  function fmtDate(ts) {
    return new Date(ts).toLocaleString("en-US", { timeZone: "America/New_York", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " ET";
  }
  function bar(value, label) {
    return '<div class="bar" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + value + '"><span style="width:' + value + '%"></span></div>';
  }
  function sectionList(sec) {
    return sec === "a2l" ? Q.filter(q => q.isA2L) : Q.filter(q => q.section === sec);
  }
  function sectionName(sec) { return sec === "a2l" ? "A2L & AIM Act" : sec === "universal" ? "Universal" : S[sec].name; }

  function go(next) {
    view = next;
    const hash = "#" + next;
    if (location.hash !== hash) history.pushState(null, "", hash);
    render();
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }

  function updateChrome() {
    document.querySelectorAll("[data-nav]").forEach(b => {
      const active = b.dataset.nav === view;
      b.classList.toggle("active", active);
      if (active) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    const count = Object.keys(state.review).length;
    document.querySelectorAll(".review-count").forEach(el => { el.textContent = count ? String(count) : ""; el.hidden = !count; });
    const btn = document.getElementById("pro-button");
    btn.textContent = isPro() ? "Pro active" : "Unlock Pro · $" + CFG.price;
    if (btn.tagName === "A") {
      const p = L.providerConfig(CFG);
      const checkout = L.safeUrl(p.checkoutUrl);
      if (p.provider === "stripe" && checkout && !isPro()) btn.setAttribute("href", checkout);
      else btn.href = "#";
    }
  }

  function render() {
    updateChrome();
    document.body.classList.toggle("in-session", view === "session");
    const views = { home: homeView, practice: practiceView, exam: examView, drills: drillsView, review: reviewView, reference: referenceView, session: sessionView, result: resultView };
    if (view === "session" && !state.session) view = "home";
    if (view === "result" && !result) view = "home";
    main.innerHTML = (views[view] || homeView)();
  }

  function resumeBanner() {
    const s = state.session;
    if (!s) return "";
    return '<div class="resume"><div><strong>Session in progress</strong><span>' + esc(s.title) + ' · ' + Object.keys(s.answers).length + ' of ' + s.items.length + ' answered</span></div><button class="btn primary small" data-action="resume">Resume</button></div>';
  }

  function homeView() {
    const cards = ["core", "type1", "type2", "type3", "a2l"].map(sec => {
      const list = sectionList(sec);
      const r = C.readiness(state, list);
      const status = !r.seen ? "Not started" : r.accuracy < 72 ? "Needs work" : r.score >= 80 ? "On track" : "Building";
      return '<button class="meter-card" data-practice="' + sec + '">' +
        '<span class="meter-top"><span class="meter-name">' + (sec === "a2l" ? "2026 A2L Focus" : S[sec].name) + '</span><span class="meter-value">' + r.score + '<small>%</small></span></span>' +
        bar(r.score, sectionName(sec) + " readiness") +
        '<span class="meter-bottom"><span>' + r.seen + '/' + r.total + ' seen</span><span>' + status + '</span></span></button>';
    }).join("");
    const reviewIds = Object.keys(state.review);
    const due = reviewIds.filter(id => state.review[id].due <= Date.now()).length;
    const history = state.history.slice(-5).reverse();

    return resumeBanner() +
      '<section class="hero">' +
        '<div class="hero-copy"><p class="eyebrow"><span class="dot"></span> EPA 608 · 2027 exam update</p>' +
        '<h1>2027 EPA 608 Universal &amp; A2L Exam Prep</h1>' +
        '<p class="hero-sub">Updated for the Jan 1, 2027 ESCO Edition</p>' +
        '<p class="lede">Learn the recovery limits, leak rules, and refrigerant safety procedures you will be tested on. Every answer includes an explanation and a reference to the regulation or standard.</p>' +
        '<div class="actions"><button class="btn primary" data-action="diagnostic">Start free 20-question diagnostic <span aria-hidden="true">→</span></button>' +
        '<button class="btn" data-nav="reference">Open cheat sheet</button></div>' +
        '<p class="fine">No account required. Progress stays on this device.</p></div>' +
        '<aside class="spec" aria-label="Exam specifications"><div class="spec-head">EXAM SPEC / UNIVERSAL</div>' +
        '<dl><div><dt>Questions</dt><dd>4 × 25</dd></div><div><dt>To pass each section</dt><dd>18 / 25</dd></div><div><dt>Practice bank</dt><dd>' + Q.length + ' questions</dd></div><div><dt>Certification</dt><dd>No expiration</dd></div></dl>' +
        '<p>The 2018 test bank must be retired by January 1, 2027. The revised exam adds A2L and A3 refrigerants.</p></aside>' +
      '</section>' +

      '<section class="section"><div class="section-head"><div><p class="kicker">01 / YOUR PROGRESS</p><h2>Readiness by section</h2></div><p class="muted small-text">Based on your latest answer to each question. 100% = 25 correct, or every question in a smaller set.</p></div>' +
      '<div class="meters">' + cards + '</div></section>' +

      '<section class="section"><div class="section-head"><div><p class="kicker">02 / STUDY MODES</p><h2>Choose your next session</h2></div></div>' +
      '<div class="modes">' +
        modeCard("diagnostic", "FREE", "20-question diagnostic", "Five questions from each certification section. Get an instant score and see which section needs work.", "Start diagnostic", 'data-action="diagnostic"') +
        modeCard("practice", isPro() ? "PRO" : "10 FREE / SECTION", "Section practice", "Study Core, Type I, Type II, Type III, or A2L &amp; AIM Act with an explanation after every question.", "Choose a section", 'data-nav="practice"') +
        modeCard("exam", isPro() ? "PRO" : "PRO · LOCKED", "Timed exam simulator", "Take a 25-question section exam or a 100-question Universal exam. Flag questions and change answers before submitting.", "Set up exam", 'data-nav="exam"') +
        modeCard("drills", "FREE", "Numerical table drills", "Fast recall drills for evacuation levels, leak-repair thresholds, and A2L service rules.", "Start drilling", 'data-nav="drills"') +
        modeCard("review", reviewIds.length ? due + " DUE" : "SPACED REVIEW", "Missed-question review", "Every missed question returns here. Answer it correctly in two review sessions to clear it.", reviewIds.length ? "Review " + reviewIds.length + " missed" : "Open review queue", 'data-nav="review"') +
        modeCard("reference", "FREE · PRINTABLE", "Quick-reference cheat sheet", "Recovery levels, leak deadlines, safety classifications, and cylinder rules on one printable reference.", "View reference", 'data-nav="reference"') +
      '</div></section>' +

      (history.length ? '<section class="section"><div class="section-head"><div><p class="kicker">03 / HISTORY</p><h2>Recent sessions</h2></div></div><div class="history">' +
        history.map(h => '<div class="history-row"><span><strong>' + esc(h.title) + '</strong><small>' + fmtDate(h.at) + '</small></span><span class="history-score">' + h.correct + '/' + h.total + ' <small>' + h.percent + '%</small></span></div>').join("") +
        '</div></section>' : "") +

      '<section class="section pricing" id="pricing"><div class="section-head"><div><p class="kicker">' + (history.length ? "04" : "03") + ' / ACCESS</p><h2>Start free. Pay once for the rest.</h2></div></div>' +
      '<div class="price-grid"><div class="price-card"><p class="kicker">FREE</p><h3>$0</h3><ul><li>20-question diagnostic with section breakdown</li><li>10 practice questions in each certification section</li><li>All three numerical table drills</li><li>Full printable cheat sheet</li><li>Review for missed free questions</li></ul><button class="btn wide" data-action="diagnostic">Take the diagnostic</button></div>' +
      '<div class="price-card featured"><p class="kicker">PRO · ONE-TIME PURCHASE</p><h3>$' + CFG.price + ' <small>once, no subscription</small></h3><ul><li>All ' + Q.length + ' questions across four sections</li><li>Unlimited 25-question and 100-question timed exams</li><li>Full missed-question review queue</li><li>Works offline after your first visit</li></ul>' +
      (isPro() ? '<button class="btn wide" data-action="unlock">Manage Pro access</button>' : '<button class="btn primary wide" data-action="unlock">Unlock Pro</button>') + '</div></div></section>' +

      '<section class="section faq"><div class="section-head"><div><p class="kicker">NOTES</p><h2>About the 2027 exam</h2></div></div>' +
      '<details><summary>What changed for 2027?</summary><p>EPA updated the Section 608 test bank on August 28, 2026, and ESCO released updated materials that month. The old bank is retired by January 1, 2027. The format is unchanged: Core, Type I, Type II, and Type III. There is no new A2L certification type, and existing certifications remain valid.</p></details>' +
      '<details><summary>Are AIM Act rules on the Section 608 exam?</summary><p>ESCO has said that AIM Act regulatory requirements will not be included, because the AIM Act is separate from Clean Air Act Section 608. This app includes those rules as supplemental field knowledge, labels them clearly, and leaves them out of timed mock exams.</p></details>' +
      '<details><summary>How is passing scored?</summary><p>The federal minimum for a closed-book test is 70%. With 25 questions per section, 17 correct is 68% and 18 correct is 72%, so you need 18 in every section. ESCO uses the same 18-of-25 requirement. A high overall score cannot make up for a failed section.</p></details>' +
      '<div class="danger-zone"><button class="btn ghost small" data-action="reset">Reset study progress</button></div></section>';
  }

  function modeCard(id, tag, title, desc, cta, attrs) {
    return '<article class="mode mode-' + id + '"><span class="tag">' + tag + '</span><h3>' + title + '</h3><p>' + desc + '</p><button class="text-btn" ' + attrs + '>' + cta + ' <span aria-hidden="true">→</span></button></article>';
  }

  function pageHead(kicker, title, desc) {
    return '<div class="page-head"><p class="kicker">' + kicker + '</p><h1>' + title + '</h1>' + (desc ? '<p class="lede">' + desc + '</p>' : "") + '</div>';
  }

  function practiceView() {
    const sec = practiceChoice.section;
    const all = sectionList(sec);
    const avail = all.filter(allowed);
    return resumeBanner() + pageHead("PRACTICE", "Section practice", "Get immediate feedback, with an explanation and citation after each answer.") +
      '<div class="choice-grid">' + ["core", "type1", "type2", "type3", "a2l"].map(k => {
        const list = sectionList(k), av = list.filter(allowed);
        return '<button class="select-card ' + (k === sec ? "selected" : "") + '" aria-pressed="' + (k === sec) + '" data-select-practice="' + k + '"><strong>' + sectionName(k) + '</strong><span>' + (k === "a2l" ? "A2L safety, A3 hydrocarbons, and AIM Act rules" : S[k].desc) + '</span><small>' + av.length + ' of ' + list.length + ' questions available</small></button>';
      }).join("") + '</div>' +
      '<div class="panel settings"><label for="practice-length">Session length</label><select id="practice-length">' +
      [["5", "5 questions"], ["10", "10 questions"], ["all", "All available (" + avail.length + ")"]].map(o => '<option value="' + o[0] + '"' + (practiceChoice.length === o[0] ? " selected" : "") + '>' + o[1] + '</option>').join("") +
      '</select><button class="btn primary" data-action="start-practice">Start ' + sectionName(sec) + ' practice</button></div>' +
      (!isPro() ? '<p class="notice">Free practice includes 10 questions from each certification section. <button class="link" data-action="unlock">Unlock the full bank</button> to practice every question.</p>' : "");
  }

  function examView() {
    const opts = [["universal", "Universal", "100 questions · 25 from each section"], ...Object.keys(S).map(k => [k, S[k].name, "25 questions · " + S[k].desc])];
    return resumeBanner() + pageHead("SIMULATOR", "Timed exam simulator", "Closed-book conditions: no explanations until you submit. You can flag questions, move freely, and change answers.") +
      '<div class="choice-grid">' + opts.map(o => '<button class="select-card ' + (examChoice === o[0] ? "selected" : "") + '" aria-pressed="' + (examChoice === o[0]) + '" data-select-exam="' + o[0] + '"><strong>' + o[1] + '</strong><span>' + o[2] + '</span><small>' + (o[0] === "universal" ? CFG.examMinutes.universal : CFG.examMinutes.section) + ' minutes</small></button>').join("") + '</div>' +
      '<div class="panel"><h2>Scoring</h2><p>Each section is graded separately. You need <strong>18 of 25 (72%)</strong> in every section. The federal threshold is 70%, but 17 of 25 is only 68%, so both standards require the same 18 answers.</p>' +
      '<p class="muted">The timer is a practice setting and the exam submits automatically when time runs out. Check your testing provider for its actual time limit. Timed exams exclude supplemental AIM Act questions.</p>' +
      (isPro() ? '<button class="btn primary" data-action="start-exam">Start timed exam</button>' :
        '<button class="btn primary" data-action="unlock">Unlock timed exams · $' + CFG.price + '</button><p class="fine">Timed section and Universal exams are part of Pro. The free diagnostic and practice questions remain available.</p>') +
      '</div>';
  }

  function reviewView() {
    const ids = Object.keys(state.review);
    const now = Date.now();
    const accessible = ids.filter(id => allowed(BY[id]));
    const due = accessible.filter(id => state.review[id].due <= now);
    const locked = ids.length - accessible.length;
    let html = resumeBanner() + pageHead("REVIEW", "Missed-question review", "A missed question is due immediately. After one correct review answer, it comes back in 24 hours. A second correct review answer clears it. Missing it again starts the cycle over.");
    if (!ids.length) return html + '<div class="panel empty"><h2>No missed questions</h2><p>Questions you answer incorrectly in the diagnostic, practice, or exams will appear here.</p><button class="btn primary" data-nav="practice">Go to practice</button></div>';
    html += '<div class="stats"><div><strong>' + ids.length + '</strong><span>In queue</span></div><div><strong>' + due.length + '</strong><span>Due now</span></div><div><strong>' + (accessible.length - due.length) + '</strong><span>Scheduled later</span></div></div>';
    html += '<div class="actions">' + (due.length ? '<button class="btn primary" data-action="review-due">Review due questions (' + due.length + ')</button>' : "") +
      (accessible.length > due.length ? '<button class="btn" data-action="review-all">Review all available now (' + accessible.length + ')</button>' : "") + '</div>';
    if (locked) html += '<p class="notice">' + locked + ' missed question' + (locked === 1 ? " is" : "s are") + ' in the Pro bank. <button class="link" data-action="unlock">Unlock full review</button></p>';
    html += '<div class="review-list">' + ids.sort((a, b) => state.review[a].due - state.review[b].due).map(id => {
      const q = BY[id], r = state.review[id];
      return '<div class="review-row"><div><span class="kicker">' + sectionName(q.section) + ' · ' + esc(q.topic) + '</span><p>' + (allowed(q) ? esc(q.question) : "Pro question locked") + '</p></div><div class="review-meta"><span>' + r.stage + '/2 correct</span><small>' + (r.due <= now ? "Due now" : "Due " + fmtDate(r.due)) + '</small></div></div>';
    }).join("") + '</div>';
    return html;
  }

  function canReplace() {
    if (!state.session) return true;
    if (confirmDiscard()) {
      state.session = null;
      save();
      return true;
    }
    return false;
  }
  function confirmDiscard() {
    return window.confirm("You have a session in progress. Discard it and start a new one?");
  }

  function startSession(mode, title, list, minutes) {
    if (!list.length) { toast("No questions are available for this session."); return; }
    if (!canReplace()) return;
    state.session = {
      mode, title, items: C.makeItems(list), index: 0, answers: {}, flags: {},
      started: Date.now(), deadline: minutes ? Date.now() + minutes * 60000 : null
    };
    result = null;
    save();
    go("session");
  }

  function startPractice(sec) {
    const pool = sectionList(sec).filter(allowed);
    const ranked = C.shuffle(pool).sort((a, b) => {
      const pa = state.progress[a.id], pb = state.progress[b.id];
      const rank = p => !p ? 0 : !p.last ? 1 : 2;
      return rank(pa) - rank(pb);
    });
    const n = practiceChoice.length === "all" ? ranked.length : Number(practiceChoice.length);
    startSession("practice", sectionName(sec) + " practice", C.shuffle(ranked.slice(0, n)));
  }

  function startReview(all) {
    const now = Date.now();
    const ids = Object.keys(state.review).filter(id => allowed(BY[id]) && (all || state.review[id].due <= now));
    startSession("review", "Missed-question review", ids.map(id => BY[id]));
  }

  function sessionView() {
    const s = state.session;
    const item = s.items[s.index];
    const q = BY[item.id];
    const ans = s.answers[s.index];
    const answered = ans !== undefined;
    const examLike = s.mode === "exam" || s.mode === "diagnostic";
    const showFeedback = !examLike && answered;
    const answeredCount = Object.keys(s.answers).length;
    const last = s.index === s.items.length - 1;

    let html = '<div class="session-head"><div><button class="link back" data-nav="home">← Save and exit</button><h1>' + esc(s.title) + '</h1></div>' +
      (s.deadline ? '<div id="timer" class="timer ' + (s.deadline - Date.now() < 60000 ? "urgent" : "") + '" role="timer" aria-label="Time remaining">' + fmtTime(s.deadline - Date.now()) + '</div>' : '<div class="counter">' + answeredCount + '/' + s.items.length + ' answered</div>') + '</div>';
    html += bar(Math.round(answeredCount / s.items.length * 100), "Session progress");
    html += '<div class="quiz-layout"><section class="question-card"><div class="q-meta"><span>Question ' + (s.index + 1) + ' of ' + s.items.length + '</span><span>' + sectionName(q.section) + ' · ' + esc(q.topic) + '</span></div>';
    if (q.supplemental) html += '<p class="supp">AIM Act supplemental · field knowledge, not part of the revised Section 608 exam</p>';
    html += '<h2 class="question" id="question-text">' + esc(q.question) + '</h2><div class="answers" role="group" aria-labelledby="question-text">';
    item.order.forEach((choiceIdx, pos) => {
      let cls = "answer";
      if (ans === choiceIdx) cls += " chosen";
      if (showFeedback && choiceIdx === q.answerIndex) cls += " correct";
      if (showFeedback && ans === choiceIdx && choiceIdx !== q.answerIndex) cls += " wrong";
      html += '<button class="' + cls + '" data-answer="' + choiceIdx + '" aria-pressed="' + (ans === choiceIdx) + '"' + (showFeedback ? " disabled" : "") + '><span class="letter">' + letters[pos] + '</span><span>' + esc(q.choices[choiceIdx]) + '</span></button>';
    });
    html += '</div>';
    if (showFeedback) html += feedback(q, ans === q.answerIndex);
    html += '<div class="quiz-controls"><div>' +
      (examLike ? '<button class="btn small ' + (s.flags[s.index] ? "flagged" : "") + '" data-action="flag" aria-pressed="' + !!s.flags[s.index] + '">' + (s.flags[s.index] ? "⚑ Flagged" : "⚐ Flag for review") + '</button>' : "") +
      '</div><div class="control-right">' +
      (examLike ? '<button class="btn" data-action="prev"' + (s.index === 0 ? " disabled" : "") + '>Previous</button>' : "") +
      (!last ? '<button class="btn ' + (!examLike && !answered ? "" : "primary") + '" data-action="next"' + (!examLike && !answered ? " disabled" : "") + '>Next</button>' :
        '<button class="btn primary" data-action="finish"' + (!examLike && !answered ? " disabled" : "") + '>' + (examLike ? "Submit" : "Finish") + '</button>') +
      '</div></div><p class="fine keyboard-hint">Keyboard: 1–4 to answer · ← → to navigate' + (examLike ? " · F to flag" : "") + '</p></section>';

    if (examLike) {
      html += '<aside class="navigator panel"><div class="nav-head"><h2>Questions</h2><span>' + answeredCount + '/' + s.items.length + '</span></div><div class="nav-grid">' +
        s.items.map((it, i) => '<button class="' + (s.answers[i] !== undefined ? "done " : "") + (i === s.index ? "current " : "") + (s.flags[i] ? "flag " : "") + '" data-jump="' + i + '" aria-label="Question ' + (i + 1) + (s.answers[i] !== undefined ? ", answered" : ", unanswered") + (s.flags[i] ? ", flagged" : "") + '"' + (i === s.index ? ' aria-current="step"' : "") + '>' + (i + 1) + '</button>').join("") +
        '</div><p class="fine legend"><span class="swatch done"></span> Answered <span class="swatch flag"></span> Flagged</p><button class="btn wide" data-action="finish">Submit ' + (s.mode === "exam" ? "exam" : "diagnostic") + '</button></aside>';
    }
    return html + '</div>';
  }

  function feedback(q, correct) {
    return '<div class="feedback ' + (correct ? "good" : "bad") + '" role="status"><strong>' + (correct ? "Correct" : "Incorrect") + '</strong>' +
      (!correct ? '<p><b>Correct answer:</b> ' + esc(q.choices[q.answerIndex]) + '</p>' : "") +
      '<p>' + esc(q.explanation) + '</p><p class="citation">' + esc(q.citation) + '</p></div>';
  }

  function answer(choice) {
    const s = state.session;
    if (!s) return;
    if (s.deadline && Date.now() >= s.deadline) { finish(true); return; }
    const q = BY[s.items[s.index].id];
    const examLike = s.mode === "exam" || s.mode === "diagnostic";
    if (!examLike && s.answers[s.index] !== undefined) return;
    s.answers[s.index] = choice;
    if (!examLike) C.record(state, q, choice === q.answerIndex, s.mode);
    save();
    render();
    const next = main.querySelector(examLike ? '[data-answer="' + choice + '"]' : (s.index === s.items.length - 1 ? '[data-action="finish"]' : '[data-action="next"]'));
    if (next) next.focus({ preventScroll: true });
  }

  function finish(expired) {
    const s = state.session;
    if (!s) return;
    const examLike = s.mode === "exam" || s.mode === "diagnostic";
    if (examLike && !expired) {
      const missing = s.items.length - Object.keys(s.answers).length;
      const flagged = Object.values(s.flags).filter(Boolean).length;
      if ((missing || flagged) && !window.confirm((missing ? missing + " unanswered. " : "") + (flagged ? flagged + " flagged. " : "") + "Submit now?")) return;
    }
    if (examLike) {
      s.items.forEach((it, i) => {
        if (s.answers[i] !== undefined) {
          const q = BY[it.id];
          C.record(state, q, s.answers[i] === q.answerIndex, s.mode);
        }
      });
    }
    const sc = C.score(s, BY);
    result = { session: s, score: sc, expired: !!expired, filter: "all" };
    state.history.push({ title: s.title, mode: s.mode, at: Date.now(), correct: sc.correct, total: sc.total, percent: sc.percent });
    state.history = state.history.slice(-30);
    state.session = null;
    save();
    go("result");
  }

  function resultView() {
    const { session: s, score: sc } = result;
    const entries = Object.entries(sc.sections);
    const weakest = entries.slice().sort((a, b) => a[1].percent - b[1].percent)[0];
    let html = '<section class="result-head panel"><p class="kicker">' + esc(s.title) + '</p><div class="result-score">' + sc.correct + '<span> / ' + sc.total + '</span><em>' + sc.percent + '%</em></div>';
    if (result.expired) html += '<p class="notice">Time expired. Your exam was submitted automatically.</p>';
    if (s.mode === "exam") {
      html += '<div class="verdicts"><div class="' + (sc.esco ? "pass" : "fail") + '"><span>ESCO · 72% per section</span><strong>' + (sc.esco ? "PASS" : "FAIL") + '</strong></div><div class="' + (sc.federal ? "pass" : "fail") + '"><span>Federal minimum · 70% per section</span><strong>' + (sc.federal ? "PASS" : "FAIL") + '</strong></div></div>';
    } else if (s.mode === "diagnostic") {
      html += '<p>' + (weakest && weakest[1].percent < 100 ? "Focus next on <strong>" + sectionName(weakest[0]) + "</strong>, your lowest-scoring section." : "You answered every diagnostic question correctly.") + ' This short diagnostic is a starting point, not a prediction of your official result.</p>';
    }
    html += '<div class="breakdown">' + entries.map(([k, v]) => {
      const pct = Math.round(v.percent);
      return '<div class="break-row"><div><strong>' + sectionName(k) + '</strong><span>' + v.correct + '/' + v.total + ' · ' + pct + '%' +
        (s.mode === "exam" ? ' · <b class="' + (v.esco ? "text-good" : "text-bad") + '">' + (v.esco ? "Pass" : "Fail") + '</b>' : (v.percent < 72 ? ' · <b class="text-bad">Needs work</b>' : ' · <b class="text-good">Good</b>')) +
        '</span></div>' + bar(pct, sectionName(k) + " score") + '</div>';
    }).join("") + '</div>';
    html += '<div class="actions">';
    if (weakest && weakest[1].percent < 100) html += '<button class="btn primary" data-practice="' + weakest[0] + '">Practice ' + sectionName(weakest[0]) + '</button>';
    if (Object.keys(state.review).length) html += '<button class="btn" data-nav="review">Open missed-question review</button>';
    html += '<button class="btn" data-nav="home">Dashboard</button></div>';
    if (!isPro() && s.mode === "diagnostic") html += '<p class="notice">Want full-length timed exams? <button class="link" data-action="unlock">Unlock Pro for $' + CFG.price + ' once</button>.</p>';
    html += '</section><section class="section"><div class="section-head"><h2>Answer review</h2><div class="segmented"><button class="' + (result.filter === "all" ? "selected" : "") + '" data-filter="all">All</button><button class="' + (result.filter === "missed" ? "selected" : "") + '" data-filter="missed">Missed or unanswered</button></div></div>';
    const rows = s.items.map((it, i) => {
      const q = BY[it.id], a = s.answers[i], ok = a === q.answerIndex;
      if (result.filter === "missed" && ok) return "";
      return '<details class="result-item"><summary><span class="result-mark ' + (ok ? "text-good" : "text-bad") + '">' + (ok ? "✓" : "✗") + '</span><span><small>' + (i + 1) + ' · ' + sectionName(q.section) + '</small>' + esc(q.question) + '</span></summary><div class="result-body"><p><b>Your answer:</b> ' + (a === undefined ? "Unanswered" : esc(q.choices[a])) + '</p>' + feedback(q, ok) + '</div></details>';
    }).join("");
    return html + (rows || '<p class="muted">Nothing to show here.</p>') + '</section>';
  }

  function drillsView() {
    if (!drill) {
      return pageHead("FREE DRILLS", "Numerical table drills", "Quick recall practice for the numbers technicians most often mix up. Choose an answer to see the rule behind it.") +
        '<div class="modes three">' + Object.entries(REF.drills).map(([k, d], i) => {
          const st = state.drills[k];
          return '<article class="mode"><span class="tag">DRILL 0' + (i + 1) + ' · ' + d.items.length + ' CARDS</span><h3>' + esc(d.title) + '</h3><p>' + esc(d.subtitle) + '</p>' +
            (st ? '<p class="fine">Last score: ' + st.last + '% · Best: ' + st.best + '%</p>' : "") +
            '<button class="btn primary wide" data-drill="' + k + '">Start drill</button></article>';
        }).join("") + '</div>';
    }
    const d = REF.drills[drill.key];
    if (drill.index >= drill.items.length) {
      const pct = Math.round(drill.correct / drill.items.length * 100);
      return pageHead("DRILL COMPLETE", esc(d.title), "") + '<div class="panel"><div class="result-score">' + drill.correct + '<span> / ' + drill.items.length + '</span><em>' + pct + '%</em></div>' +
        '<div class="actions"><button class="btn primary" data-drill="' + drill.key + '">Run it again</button>' +
        (drill.missed.length ? '<button class="btn" data-action="drill-missed">Retry missed cards (' + drill.missed.length + ')</button>' : "") +
        '<button class="btn" data-action="drill-exit">All drills</button><button class="btn ghost" data-action="drill-sheet">View table</button></div></div>';
    }
    const it = drill.items[drill.index];
    const row = d.items[it.n];
    const parts = row[0].split("\n");
    let html = '<div class="session-head"><div><button class="link back" data-action="drill-exit">← All drills</button><h1>' + esc(d.title) + '</h1></div><div class="counter">' + (drill.index + 1) + ' / ' + drill.items.length + ' · ' + drill.streak + ' streak</div></div>';
    html += bar(Math.round(drill.index / drill.items.length * 100), "Drill progress");
    html += '<section class="question-card drill-card"><p class="kicker">' + esc(parts[0]) + '</p><h2 class="question">' + esc(parts.slice(1).join(" ") || parts[0]) + '</h2>';
    if (!drill.revealed) {
      html += '<div class="answers drill-answers">' + it.order.map((ci, pos) => '<button class="answer" data-drill-answer="' + ci + '"><span class="letter">' + letters[pos] + '</span><span>' + esc(row[ci + 1]) + '</span></button>').join("") + '</div>';
      html += '<button class="btn ghost small flip" data-action="drill-flip">Flashcard: reveal answer</button>';
    } else {
      const ok = drill.selected === 0;
      html += '<div class="feedback ' + (drill.selected === null ? "" : ok ? "good" : "bad") + '" role="status"><strong>' + (drill.selected === null ? "Answer" : ok ? "Correct" : "Incorrect") + '</strong><p class="drill-correct">' + esc(row[1]) + '</p><p>' + esc(row[5]) + '</p><p class="citation">' + esc(row[6]) + '</p></div>';
      if (drill.selected === null) html += '<div class="actions"><button class="btn" data-action="drill-self-miss">I missed it</button><button class="btn primary" data-action="drill-self-hit">I knew it</button></div>';
      else html += '<div class="actions"><button class="btn primary" data-action="drill-next">' + (drill.index === drill.items.length - 1 ? "See results" : "Next card") + '</button></div>';
    }
    return html + '</section>';
  }

  function startDrill(key, subset) {
    const nums = subset || REF.drills[key].items.map((_, i) => i);
    drill = { key, index: 0, correct: 0, streak: 0, missed: [], revealed: false, selected: null,
      items: C.shuffle(nums).map(n => ({ n, order: C.shuffle([0, 1, 2, 3]) })) };
    if (view !== "drills") go("drills"); else { render(); window.scrollTo(0, 0); }
  }

  function gradeDrill(ok) {
    if (ok) { drill.correct++; drill.streak++; }
    else { drill.streak = 0; drill.missed.push(drill.items[drill.index].n); }
  }
  function nextDrill() {
    drill.index++;
    drill.revealed = false;
    drill.selected = null;
    if (drill.index >= drill.items.length) {
      const pct = Math.round(drill.correct / drill.items.length * 100);
      const old = state.drills[drill.key] || { best: 0 };
      state.drills[drill.key] = { last: pct, best: Math.max(old.best, pct) };
      save();
    }
    render();
  }

  function referenceView() {
    let html = pageHead("REFERENCE", "Quick-reference cheat sheet", "Verified against the electronic Code of Federal Regulations in December 2026. Free to print and share.") ;
    html += '<div class="ref-tools no-print"><label class="sr-only" for="ref-search">Search cheat sheet</label><input id="ref-search" type="search" placeholder="Search the cheat sheet…" value="' + esc(refFilter) + '">' +
      '<button class="btn primary" data-action="print">Print cheat sheet</button></div>';
    html += '<nav class="ref-jump no-print" aria-label="Cheat sheet sections">' + REF.sheets.map(s => '<button class="btn small" data-sheet="' + s.id + '">' + esc(s.title) + '</button>').join("") + '</nav>';
    html += '<div class="print-title">608 Field Prep — 2027 EPA Section 608 Cheat Sheet</div><div id="ref-content">' + referenceContent() + '</div>';
    return html;
  }

  function referenceContent() {
    const term = refFilter.trim().toLowerCase();
    let found = 0;
    const html = REF.sheets.map(s => {
      let tables = s.tables.map(t => {
        const whole = !term || (s.title + " " + t.caption).toLowerCase().includes(term);
        const rows = whole ? t.rows : t.rows.filter(r => r.join(" ").toLowerCase().includes(term));
        if (!rows.length) return "";
        found++;
        return '<div class="table-wrap"><table><caption>' + esc(t.caption) + '</caption><thead><tr>' + t.head.map(h => '<th scope="col">' + esc(h) + '</th>').join("") + '</tr></thead><tbody>' +
          rows.map(r => '<tr>' + r.map((c, i) => '<td data-label="' + esc(t.head[i]) + '">' + esc(c) + '</td>').join("") + '</tr>').join("") + '</tbody></table></div>';
      }).join("");
      const notes = (s.notes || []).filter(n => !term || n.toLowerCase().includes(term));
      found += notes.length;
      if (!tables && !notes.length) return "";
      return '<section class="ref-section" id="ref-' + s.id + '"><h2>' + esc(s.title) + '</h2>' + (s.intro ? '<p class="muted">' + esc(s.intro) + '</p>' : "") + tables +
        (notes.length ? '<ul class="ref-notes">' + notes.map(n => '<li>' + esc(n) + '</li>').join("") + '</ul>' : "") + '</section>';
    }).join("");
    return found ? html : '<p class="muted">No matching reference entries.</p>';
  }

  function openUnlock(message) {
    const p = L.providerConfig(CFG);
    const checkout = L.safeUrl(p.checkoutUrl);
    const body = document.getElementById("unlock-body");
    if (isPro()) {
      body.innerHTML = '<p class="kicker">PRO ACTIVE</p><h2 id="unlock-title">Pro is unlocked</h2><p>' +
        (state.license.provider === "demo" ? "You are using the local preview key." : "Your license is saved in this browser.") + '</p><div class="actions"><button class="btn primary" data-action="close-unlock">Continue studying</button><button class="btn" data-action="deactivate">Remove license from this browser</button></div>';
    } else {
      body.innerHTML = '<p class="kicker">PRO · ONE-TIME PURCHASE</p><h2 id="unlock-title">Unlock the full exam prep</h2>' +
        (message ? '<p>' + esc(message) + '</p>' : "") +
        '<p class="unlock-price">$' + CFG.price + ' <small>one payment · no subscription</small></p><ul><li>All ' + Q.length + ' practice questions</li><li>Unlimited timed 25- and 100-question exams</li><li>Complete missed-question review</li></ul>' +
        (checkout ? (p.provider === "stripe" ?
          '<a class="btn primary wide" href="' + esc(checkout) + '">Buy Pro for $' + CFG.price + ' →</a>' :
          '<a class="btn primary wide" href="' + esc(checkout) + '" target="_blank" rel="noopener noreferrer">Buy Pro for $' + CFG.price + ' ↗</a>') :
          '<div class="notice">Checkout is not available yet. The free diagnostic, practice questions, drills, and cheat sheet are still open.</div>') +
        (p.provider === "stripe" ? '<p class="fine"><a href="./unlock.html">Already purchased? Restore Pro access</a></p>' : "") +
        (p.provider === "stripe" && !L.demoAllowed(CFG, location) ? "" : '<form id="license-form"><label for="license-key">Already purchased? Enter your license key</label><div class="license-row"><input id="license-key" name="license" autocomplete="off" autocapitalize="off" spellcheck="false" required placeholder="License key"><button class="btn" type="submit">Activate</button></div><p id="license-msg" class="license-msg" role="status"></p></form>') +
        (L.demoAllowed(CFG, location) ? '<p class="fine">Local preview is enabled. Use the demo key listed in LAUNCH_GUIDE.md.</p>' : "");
    }
    if (!dialog.open) dialog.showModal();
  }

  async function submitLicense(e) {
    e.preventDefault();
    const input = document.getElementById("license-key");
    const msg = document.getElementById("license-msg");
    const btn = e.target.querySelector("button[type=submit]");
    btn.disabled = true;
    msg.textContent = "Checking license…";
    msg.className = "license-msg";
    const res = await L.verify(input.value, CFG);
    btn.disabled = false;
    if (res.ok) {
      state.license = res.license;
      save();
      dialog.close();
      toast("Pro unlocked.");
      render();
    } else {
      msg.textContent = res.message;
      msg.className = "license-msg text-bad";
    }
  }

  document.querySelector(".skip").addEventListener("click", e => { e.preventDefault(); main.focus(); });

  document.addEventListener("click", e => {
    const t = e.target.closest("button, a[data-action], [data-nav]");
    if (!t) return;
    const d = t.dataset;
    if (d.nav) { if (d.nav === "drills") drill = null; go(d.nav); return; }
    if (d.practice) { practiceChoice.section = d.practice; go("practice"); return; }
    if (d.selectPractice) { practiceChoice.section = d.selectPractice; render(); return; }
    if (d.selectExam) { examChoice = d.selectExam; render(); return; }
    if (d.answer !== undefined) { answer(Number(d.answer)); return; }
    if (d.jump !== undefined) { state.session.index = Number(d.jump); save(); render(); return; }
    if (d.drill) { startDrill(d.drill); return; }
    if (d.drillAnswer !== undefined) {
      if (!drill || drill.revealed) return;
      drill.selected = Number(d.drillAnswer);
      drill.revealed = true;
      gradeDrill(drill.selected === 0);
      render();
      return;
    }
    if (d.filter) { result.filter = d.filter; render(); return; }
    if (d.sheet) { const el = document.getElementById("ref-" + d.sheet); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); return; }

    switch (d.action) {
      case "diagnostic": startSession("diagnostic", "2027 diagnostic", C.diagnostic(Q, FREE)); break;
      case "start-practice": startPractice(practiceChoice.section); break;
      case "start-exam":
        if (!isPro()) { openUnlock(); break; }
        startSession("exam", sectionName(examChoice) + " timed exam", C.examQuestions(Q, examChoice, state),
          examChoice === "universal" ? CFG.examMinutes.universal : CFG.examMinutes.section);
        break;
      case "resume":
        if (state.session && state.session.deadline && Date.now() >= state.session.deadline) finish(true);
        else go("session");
        break;
      case "prev": if (state.session.index > 0) { state.session.index--; save(); render(); } break;
      case "next": if (state.session.index < state.session.items.length - 1) { state.session.index++; save(); render(); } break;
      case "flag": state.session.flags[state.session.index] = !state.session.flags[state.session.index]; save(); render(); break;
      case "finish": finish(false); break;
      case "review-due": startReview(false); break;
      case "review-all": startReview(true); break;
      case "drill-exit": drill = null; render(); break;
      case "drill-flip": drill.revealed = true; drill.selected = null; render(); break;
      case "drill-self-hit": gradeDrill(true); nextDrill(); break;
      case "drill-self-miss": gradeDrill(false); nextDrill(); break;
      case "drill-next": nextDrill(); break;
      case "drill-missed": startDrill(drill.key, drill.missed.slice()); break;
      case "drill-sheet": {
        const key = drill.key; drill = null; refFilter = ""; go("reference");
        const el = document.getElementById("ref-" + key); if (el) el.scrollIntoView();
        break;
      }
      case "print": refFilter = ""; render(); window.print(); break;
      case "unlock": {
        const p = L.providerConfig(CFG);
        const checkout = L.safeUrl(p.checkoutUrl);
        if (p.provider === "stripe" && checkout && !isPro() && !L.demoAllowed(CFG, location)) {
          if (t.tagName === "A" && t.getAttribute("href") === checkout) break;
          e.preventDefault();
          window.location.assign(checkout);
        } else {
          if (t.tagName === "A") e.preventDefault();
          openUnlock();
        }
        break;
      }
      case "close-unlock": dialog.close(); break;
      case "deactivate":
        state.license = null;
        if (state.session && state.session.items.some(i => !FREE.has(i.id))) state.session = null;
        save(); dialog.close(); go("home"); toast("License removed from this browser."); break;
      case "reset":
        if (window.confirm("Reset all study progress, history, and missed questions? Your Pro license will remain active.")) {
          const lic = state.license;
          state = C.initialState(); state.license = lic;
          save(); render(); toast("Study progress reset.");
        }
        break;
    }
  });

  document.addEventListener("change", e => {
    if (e.target.id === "practice-length") practiceChoice.length = e.target.value;
  });
  document.addEventListener("input", e => {
    if (e.target.id === "ref-search") {
      refFilter = e.target.value;
      document.getElementById("ref-content").innerHTML = referenceContent();
    }
  });
  document.addEventListener("submit", e => { if (e.target.id === "license-form") submitLicense(e); });
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });

  document.addEventListener("keydown", e => {
    if (dialog.open || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (view === "session" && state.session) {
      const s = state.session;
      const n = Number(e.key);
      if (n >= 1 && n <= 4) { e.preventDefault(); answer(s.items[s.index].order[n - 1]); return; }
      const examLike = s.mode === "exam" || s.mode === "diagnostic";
      if (e.key === "ArrowRight" && s.index < s.items.length - 1 && (examLike || s.answers[s.index] !== undefined)) { s.index++; save(); render(); }
      else if (e.key === "ArrowLeft" && examLike && s.index > 0) { s.index--; save(); render(); }
      else if ((e.key === "f" || e.key === "F") && examLike) { s.flags[s.index] = !s.flags[s.index]; save(); render(); }
    } else if (view === "drills" && drill && drill.index < drill.items.length) {
      const n = Number(e.key);
      if (!drill.revealed && n >= 1 && n <= 4) {
        const b = main.querySelectorAll("[data-drill-answer]")[n - 1];
        if (b) b.click();
      }
    }
  });

  setInterval(() => {
    const s = state.session;
    if (!s || !s.deadline) return;
    const left = s.deadline - Date.now();
    if (left <= 0) { finish(true); return; }
    const el = document.getElementById("timer");
    if (el) { el.textContent = fmtTime(left); el.classList.toggle("urgent", left < 60000); }
  }, 1000);

  function reloadLicense() {
    const next = load();
    state = next;
    render();
  }
  window.addEventListener("storage", e => { if (e.key === STORE) reloadLicense(); });
  window.addEventListener("pageshow", e => { if (e.persisted) reloadLicense(); });

  function route() {
    const h = location.hash.slice(1);
    view = ["home", "practice", "exam", "drills", "review", "reference", "session", "result"].includes(h) ? h : "home";
    const params = new URLSearchParams(location.search);
    const p = params.get("practice");
    if (p && (S[p] || p === "a2l")) {
      practiceChoice.section = p;
      view = "practice";
      history.replaceState(null, "", location.pathname + "#practice");
    }
    render();
  }
  window.addEventListener("popstate", route);
  window.addEventListener("hashchange", route);
  route();

  // Recheck purchased licenses at most once a day when online. Keep offline access
  // if the network is unavailable; remove access only if the provider rejects it.
  if (state.license && state.license.provider !== "demo" && Date.now() - state.license.verifiedAt > C.DAY && navigator.onLine) {
    L.verify(state.license.key, CFG, { recheck: true }).then(res => {
      if (res.ok) { state.license = res.license; save(); }
      else if (res.invalid) {
        state.license = null;
        if (state.session && state.session.items.some(i => !FREE.has(i.id))) state.session = null;
        save();
        if (view !== "session" || !state.session) go(view === "session" ? "home" : view);
      }
    });
  }

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
  }
})();
