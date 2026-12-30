(function () {
  "use strict";
  const Q = window.EPA609_QUESTIONS;
  const C = window.EPA_CORE;
  const L = window.EPA_LICENSE;
  const CFG = window.EPA609_CONFIG;
  const REF = window.EPA609_REFERENCE;
  const S = CFG.sections;
  const BY = Object.fromEntries(Q.map(q => [q.id, q]));
  const FREE = new Set(Q.filter(q => q.free).map(q => q.id));
  const STORE = "epa609-field-prep-v1";
  const PASS_RATIO = 0.84;
  const main = document.getElementById("main");
  const dialog = document.getElementById("unlock");
  let storageOK = true;

  function load() {
    try {
      const raw = localStorage.getItem(STORE);
      if (!raw) return C.initialState();
      const data = JSON.parse(raw);
      const base = C.initialState();
      if (!data || typeof data !== "object" || Array.isArray(data)) return base;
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
  const keys = Object.keys(S);
  let view = "home";
  let result = null;
  let practiceChoice = { section: "all", length: "10" };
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
    const m = Math.floor(total / 60), s = total % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }
  function fmtDate(ts) {
    return new Date(ts).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  }
  function bar(value, label) {
    return '<div class="bar" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + value + '"><span style="width:' + value + '%"></span></div>';
  }
  function sectionList(sec) { return sec === "all" ? Q.slice() : Q.filter(q => q.section === sec); }
  function sectionName(sec) { return sec === "all" ? "All topics" : (S[sec] ? S[sec].name : sec); }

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
    const checkout = L.safeUrl(CFG.stripe.checkoutUrl);
    if (checkout && !isPro()) btn.setAttribute("href", checkout); else btn.href = "#";
  }

  function render() {
    updateChrome();
    document.body.classList.toggle("in-session", view === "session");
    const views = { home: homeView, practice: practiceView, exam: examView, review: reviewView, reference: referenceView, session: sessionView, result: resultView };
    if (view === "session" && !state.session) view = "home";
    if (view === "result" && !result) view = "home";
    main.innerHTML = (views[view] || homeView)();
  }

  function resumeBanner() {
    const s = state.session;
    if (!s) return "";
    return '<div class="resume"><div><strong>Session in progress</strong><span>' + esc(s.title) + ' · ' + Object.keys(s.answers).length + ' of ' + s.items.length + ' answered</span></div><button class="btn primary small" data-action="resume">Resume</button></div>';
  }

  function modeCard(id, tag, title, desc, cta, attrs) {
    return '<article class="mode mode-' + id + '"><span class="tag">' + tag + '</span><h3>' + title + '</h3><p>' + desc + '</p><button class="text-btn" ' + attrs + '>' + cta + ' <span aria-hidden="true">→</span></button></article>';
  }
  function pageHead(kicker, title, desc) {
    return '<div class="page-head"><p class="kicker">' + kicker + '</p><h1>' + title + '</h1>' + (desc ? '<p class="lede">' + desc + '</p>' : "") + '</div>';
  }

  function homeView() {
    const cards = keys.map(sec => {
      const list = sectionList(sec);
      const r = C.readiness(state, list);
      const status = !r.seen ? "Not started" : r.accuracy < 84 ? "Needs work" : r.score >= 80 ? "On track" : "Building";
      return '<button class="meter-card" data-practice="' + sec + '">' +
        '<span class="meter-top"><span class="meter-name">' + esc(S[sec].name) + '</span><span class="meter-value">' + r.score + '<small>%</small></span></span>' +
        bar(r.score, S[sec].name + " readiness") +
        '<span class="meter-bottom"><span>' + r.seen + '/' + r.total + ' seen</span><span>' + status + '</span></span></button>';
    }).join("");
    const reviewIds = Object.keys(state.review);
    const due = reviewIds.filter(id => state.review[id].due <= Date.now()).length;
    const history = state.history.slice(-5).reverse();

    return resumeBanner() +
      '<section class="hero">' +
        '<div class="hero-copy"><p class="eyebrow"><span class="dot"></span> EPA Section 609 · Motor vehicle A/C</p>' +
        '<h1>EPA 609 MVAC Certification Practice</h1>' +
        '<p class="hero-sub">Study for the Section 609 exam for servicing motor vehicle air conditioners</p>' +
        '<p class="lede">Learn the certification rules, approved recovery and recycling equipment standards, refrigerant rules for R-12, R-134a, and R-1234yf, and the sales and recordkeeping requirements. Every answer includes an explanation and its source.</p>' +
        '<div class="actions"><button class="btn primary" data-action="diagnostic">Start free 10-question diagnostic <span aria-hidden="true">→</span></button>' +
        '<button class="btn" data-nav="reference">Open cheat sheet</button></div>' +
        '<p class="fine">No account required. Progress stays on this device. Also studying stationary systems? Try <a href="../index.html">608 Field Prep</a>.</p></div>' +
        '<aside class="spec" aria-label="Exam specifications"><div class="spec-head">EXAM SPEC / SECTION 609</div>' +
        '<dl><div><dt>Format</dt><dd>Open book</dd></div><div><dt>Questions</dt><dd>Set by program</dd></div><div><dt>Typical pass mark</dt><dd>About 84%</dd></div><div><dt>Practice bank</dt><dd>' + Q.length + ' questions</dd></div></dl>' +
        '<p>EPA-approved programs write and grade their own tests, so the number of questions varies. Check your program\'s rules before test day.</p></aside>' +
      '</section>' +

      '<section class="section"><div class="section-head"><div><p class="kicker">01 / YOUR PROGRESS</p><h2>Readiness by topic</h2></div><p class="muted small-text">Based on your latest answer to each question.</p></div>' +
      '<div class="meters">' + cards + '</div></section>' +

      '<section class="section"><div class="section-head"><div><p class="kicker">02 / STUDY MODES</p><h2>Choose your next session</h2></div></div>' +
      '<div class="modes">' +
        modeCard("diagnostic", "FREE", "10-question diagnostic", "Questions drawn from every topic area. Get an instant score and see which topic needs work.", "Start diagnostic", 'data-action="diagnostic"') +
        modeCard("practice", isPro() ? "PRO" : FREE.size + " FREE", "Topic practice", "Study one topic or all topics, with an explanation and source after every question.", "Choose a topic", 'data-nav="practice"') +
        modeCard("exam", isPro() ? "PRO" : "PRO · LOCKED", "Timed practice exam", "A " + CFG.examQuestions + "-question timed exam drawn from the full bank. Flag questions and change answers before submitting.", "Set up exam", 'data-nav="exam"') +
        modeCard("review", reviewIds.length ? due + " DUE" : "SPACED REVIEW", "Missed-question review", "Every missed question returns here. Answer it correctly in two review sessions to clear it.", reviewIds.length ? "Review " + reviewIds.length + " missed" : "Open review queue", 'data-nav="review"') +
        modeCard("reference", "FREE · PRINTABLE", "Quick-reference cheat sheet", "Equipment standards, fittings, purity limits, sales rules, and recordkeeping on one printable reference.", "View reference", 'data-nav="reference"') +
      '</div></section>' +

      (history.length ? '<section class="section"><div class="section-head"><div><p class="kicker">03 / HISTORY</p><h2>Recent sessions</h2></div></div><div class="history">' +
        history.map(h => '<div class="history-row"><span><strong>' + esc(h.title) + '</strong><small>' + fmtDate(h.at) + '</small></span><span class="history-score">' + h.correct + '/' + h.total + ' <small>' + h.percent + '%</small></span></div>').join("") +
        '</div></section>' : "") +

      '<section class="section pricing" id="pricing"><div class="section-head"><div><p class="kicker">ACCESS</p><h2>Start free. Pay once for the rest.</h2></div></div>' +
      '<div class="price-grid"><div class="price-card"><p class="kicker">FREE</p><h3>$0</h3><ul><li>10-question diagnostic across all topics</li><li>' + FREE.size + ' free practice questions</li><li>Full printable cheat sheet</li><li>Review for missed free questions</li><li>Free study guide and practice test pages</li></ul><button class="btn wide" data-action="diagnostic">Take the diagnostic</button></div>' +
      '<div class="price-card featured"><p class="kicker">609 PRO · ONE-TIME PURCHASE</p><h3>$' + CFG.price + ' <small>once, no subscription</small></h3><ul><li>All ' + Q.length + ' practice questions</li><li>Unlimited timed ' + CFG.examQuestions + '-question practice exams</li><li>Full missed-question review queue</li></ul>' +
      (isPro() ? '<button class="btn wide" data-action="unlock">Manage Pro access</button>' : '<button class="btn primary wide" data-action="unlock">Unlock 609 Pro</button>') +
      '<p class="fine">609 Pro is separate from 608 Field Prep Pro. Buying one does not unlock the other.</p></div></div></section>' +

      '<section class="section faq"><div class="section-head"><div><p class="kicker">NOTES</p><h2>About the Section 609 exam</h2></div></div>' +
      '<details><summary>Who needs Section 609 certification?</summary><p>Anyone who repairs or services a motor vehicle air conditioner for consideration, meaning payment or bartering, must be trained and certified by an EPA-approved Section 609 program.</p></details>' +
      '<details><summary>Is the Section 609 test open book?</summary><p>Approved programs commonly offer the Section 609 test as an open-book exam based on their training manual. The number of questions and passing score are set by each program, and several programs require about 84%.</p></details>' +
      '<details><summary>Does Section 608 certification cover MVAC work?</summary><p>No. Technicians who service MVACs for consideration need Section 609 certification. People who service MVAC-like appliances, such as farm and other non-road equipment, may hold either Section 609 or Section 608 Type II certification.</p></details>' +
      '<div class="danger-zone"><button class="btn ghost small" data-action="reset">Reset study progress</button></div></section>';
  }

  function practiceView() {
    const sec = practiceChoice.section;
    const avail = sectionList(sec).filter(allowed);
    return resumeBanner() + pageHead("PRACTICE", "Topic practice", "Get immediate feedback, with an explanation and source after each answer.") +
      '<div class="choice-grid">' + ["all", ...keys].map(k => {
        const list = sectionList(k), av = list.filter(allowed);
        return '<button class="select-card ' + (k === sec ? "selected" : "") + '" aria-pressed="' + (k === sec) + '" data-select-practice="' + k + '"><strong>' + esc(sectionName(k)) + '</strong><span>' + esc(k === "all" ? "Every topic in the bank" : S[k].desc) + '</span><small>' + av.length + ' of ' + list.length + ' questions available</small></button>';
      }).join("") + '</div>' +
      '<div class="panel settings"><label for="practice-length">Session length</label><select id="practice-length">' +
      [["5", "5 questions"], ["10", "10 questions"], ["all", "All available (" + avail.length + ")"]].map(o => '<option value="' + o[0] + '"' + (practiceChoice.length === o[0] ? " selected" : "") + '>' + o[1] + '</option>').join("") +
      '</select><button class="btn primary" data-action="start-practice">Start ' + esc(sectionName(sec)) + ' practice</button></div>' +
      (!isPro() ? '<p class="notice">Free practice includes ' + FREE.size + ' questions spread across the topics. <button class="link" data-action="unlock">Unlock the full bank</button> to practice every question.</p>' : "");
  }

  function examView() {
    const need = Math.ceil(CFG.examQuestions * PASS_RATIO - 1e-9);
    return resumeBanner() + pageHead("SIMULATOR", "Timed practice exam", "No explanations until you submit. You can flag questions, move freely, and change answers.") +
      '<div class="panel"><h2>' + CFG.examQuestions + ' questions · ' + CFG.examMinutes + ' minutes</h2>' +
      '<p>Each exam draws ' + CFG.examQuestions + ' questions from across the topic areas. This practice exam counts a score of <strong>' + need + ' of ' + CFG.examQuestions + ' (84%)</strong> as a pass, matching the pass mark used by several approved programs. Your program may use a different number of questions, so check its rules.</p>' +
      '<p class="muted">The timer is a practice setting. The exam submits automatically when time runs out.</p>' +
      (isPro() ? '<button class="btn primary" data-action="start-exam">Start timed exam</button>' :
        '<button class="btn primary" data-action="unlock">Unlock timed exams · $' + CFG.price + '</button><p class="fine">Timed practice exams are part of 609 Pro. The free diagnostic and practice questions remain available.</p>') +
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
      return '<div class="review-row"><div><span class="kicker">' + esc(sectionName(q.section)) + ' · ' + esc(q.topic) + '</span><p>' + (allowed(q) ? esc(q.question) : "Pro question locked") + '</p></div><div class="review-meta"><span>' + r.stage + '/2 correct</span><small>' + (r.due <= now ? "Due now" : "Due " + fmtDate(r.due)) + '</small></div></div>';
    }).join("") + '</div>';
    return html;
  }

  function canReplace() {
    if (!state.session) return true;
    if (window.confirm("You have a session in progress. Discard it and start a new one?")) {
      state.session = null;
      save();
      return true;
    }
    return false;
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

  function diagnosticList() {
    const out = [];
    const pools = keys.map(k => C.shuffle(Q.filter(q => q.section === k && q.free)));
    let i = 0;
    while (out.length < 10 && pools.some(p => p.length)) {
      const p = pools[i % pools.length];
      if (p.length) out.push(p.pop());
      i++;
    }
    return C.shuffle(out);
  }

  function examList() {
    const ranked = list => C.shuffle(list).sort((a, b) => {
      const pa = state.progress[a.id] ? state.progress[a.id].at : 0;
      const pb = state.progress[b.id] ? state.progress[b.id].at : 0;
      return pa - pb;
    });
    const picked = [];
    const pools = keys.map(k => ranked(Q.filter(q => q.section === k)));
    let i = 0;
    while (picked.length < CFG.examQuestions && pools.some(p => p.length)) {
      const p = pools[i % pools.length];
      if (p.length) picked.push(p.shift());
      i++;
    }
    return C.shuffle(picked);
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
    html += '<div class="quiz-layout"><section class="question-card"><div class="q-meta"><span>Question ' + (s.index + 1) + ' of ' + s.items.length + '</span><span>' + esc(sectionName(q.section)) + ' · ' + esc(q.topic) + '</span></div>';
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
    let correct = 0, answered = 0;
    const sections = {};
    s.items.forEach((it, i) => {
      const q = BY[it.id];
      if (!sections[q.section]) sections[q.section] = { total: 0, correct: 0 };
      sections[q.section].total++;
      const a = s.answers[i];
      if (a !== undefined && a !== null) {
        answered++;
        if (a === q.answerIndex) { correct++; sections[q.section].correct++; }
      }
    });
    const sc = { total: s.items.length, correct, answered, percent: s.items.length ? Math.round(correct / s.items.length * 100) : 0, sections };
    sc.pass = correct >= Math.ceil(sc.total * PASS_RATIO - 1e-9);
    result = { session: s, score: sc, expired: !!expired, filter: "all" };
    state.history.push({ title: s.title, mode: s.mode, at: Date.now(), correct, total: sc.total, percent: sc.percent });
    state.history = state.history.slice(-30);
    state.session = null;
    save();
    go("result");
  }

  function resultView() {
    const { session: s, score: sc } = result;
    const entries = Object.entries(sc.sections);
    const weakest = entries.slice().sort((a, b) => (a[1].correct / a[1].total) - (b[1].correct / b[1].total))[0];
    let html = '<section class="result-head panel"><p class="kicker">' + esc(s.title) + '</p><div class="result-score">' + sc.correct + '<span> / ' + sc.total + '</span><em>' + sc.percent + '%</em></div>';
    if (result.expired) html += '<p class="notice">Time expired. Your exam was submitted automatically.</p>';
    if (s.mode === "exam") {
      html += '<div class="verdicts"><div class="' + (sc.pass ? "pass" : "fail") + '"><span>Practice pass mark · 84%</span><strong>' + (sc.pass ? "PASS" : "FAIL") + '</strong></div></div>';
    } else if (s.mode === "diagnostic") {
      html += '<p>' + (weakest && weakest[1].correct < weakest[1].total ? "Focus next on <strong>" + esc(sectionName(weakest[0])) + "</strong>, your lowest-scoring topic." : "You answered every diagnostic question correctly.") + ' This short diagnostic is a starting point, not a prediction of your official result.</p>';
    }
    html += '<div class="breakdown">' + entries.map(([k, v]) => {
      const pct = Math.round(v.correct / v.total * 100);
      return '<div class="break-row"><div><strong>' + esc(sectionName(k)) + '</strong><span>' + v.correct + '/' + v.total + ' · ' + pct + '%' +
        (pct < 84 ? ' · <b class="text-bad">Needs work</b>' : ' · <b class="text-good">Good</b>') +
        '</span></div>' + bar(pct, sectionName(k) + " score") + '</div>';
    }).join("") + '</div>';
    html += '<div class="actions">';
    if (weakest && weakest[1].correct < weakest[1].total) html += '<button class="btn primary" data-practice="' + weakest[0] + '">Practice ' + esc(sectionName(weakest[0])) + '</button>';
    if (Object.keys(state.review).length) html += '<button class="btn" data-nav="review">Open missed-question review</button>';
    html += '<button class="btn" data-nav="home">Dashboard</button></div>';
    if (!isPro() && s.mode === "diagnostic") html += '<p class="notice">Want the full bank and timed practice exams? <button class="link" data-action="unlock">Unlock 609 Pro for $' + CFG.price + ' once</button>.</p>';
    html += '</section><section class="section"><div class="section-head"><h2>Answer review</h2><div class="segmented"><button class="' + (result.filter === "all" ? "selected" : "") + '" data-filter="all">All</button><button class="' + (result.filter === "missed" ? "selected" : "") + '" data-filter="missed">Missed or unanswered</button></div></div>';
    const rows = s.items.map((it, i) => {
      const q = BY[it.id], a = s.answers[i], ok = a === q.answerIndex;
      if (result.filter === "missed" && ok) return "";
      return '<details class="result-item"><summary><span class="result-mark ' + (ok ? "text-good" : "text-bad") + '">' + (ok ? "✓" : "✗") + '</span><span><small>' + (i + 1) + ' · ' + esc(sectionName(q.section)) + '</small>' + esc(q.question) + '</span></summary><div class="result-body"><p><b>Your answer:</b> ' + (a === undefined ? "Unanswered" : esc(q.choices[a])) + '</p>' + feedback(q, ok) + '</div></details>';
    }).join("");
    return html + (rows || '<p class="muted">Nothing to show here.</p>') + '</section>';
  }

  function referenceView() {
    let html = pageHead("REFERENCE", "Quick-reference cheat sheet", "Checked against EPA's Section 609 pages and 40 CFR Part 82 in December 2026. Free to print.");
    html += '<div class="ref-tools no-print"><label class="sr-only" for="ref-search">Search cheat sheet</label><input id="ref-search" type="search" placeholder="Search the cheat sheet…" value="' + esc(refFilter) + '">' +
      '<button class="btn primary" data-action="print">Print cheat sheet</button></div>';
    html += '<div class="print-title">609 Field Prep — EPA Section 609 Cheat Sheet</div><div id="ref-content">' + referenceContent() + '</div>';
    return html;
  }

  function referenceContent() {
    const term = refFilter.trim().toLowerCase();
    let found = 0;
    const html = REF.map(s => {
      const rows = !term || s.title.toLowerCase().includes(term) ? s.rows : s.rows.filter(r => r.join(" ").toLowerCase().includes(term));
      if (!rows.length) return "";
      found += rows.length;
      return '<section class="ref-section"><h2>' + esc(s.title) + '</h2><div class="table-wrap"><table><thead><tr>' + s.head.map(h => '<th scope="col">' + esc(h) + '</th>').join("") + '</tr></thead><tbody>' +
        rows.map(r => '<tr>' + r.map((c, i) => '<td data-label="' + esc(s.head[i]) + '">' + esc(c) + '</td>').join("") + '</tr>').join("") + '</tbody></table></div></section>';
    }).join("");
    return found ? html : '<p class="muted">No matching reference entries.</p>';
  }

  function openUnlock(message) {
    const checkout = L.safeUrl(CFG.stripe.checkoutUrl);
    const body = document.getElementById("unlock-body");
    if (isPro()) {
      body.innerHTML = '<p class="kicker">609 PRO ACTIVE</p><h2 id="unlock-title">609 Pro is unlocked</h2><p>Your access is saved in this browser.</p><div class="actions"><button class="btn primary" data-action="close-unlock">Continue studying</button><button class="btn" data-action="deactivate">Remove access from this browser</button></div><a class="btn wide restore-link" href="./unlock.html#restore">Restore purchase on this device</a>';
    } else {
      body.innerHTML = '<p class="kicker">609 PRO · ONE-TIME PURCHASE</p><h2 id="unlock-title">Unlock the full 609 prep</h2>' +
        (message ? '<p>' + esc(message) + '</p>' : "") +
        '<p class="unlock-price">$' + CFG.price + ' <small>one payment · no subscription</small></p><ul><li>All ' + Q.length + ' practice questions</li><li>Unlimited timed practice exams</li><li>Complete missed-question review</li></ul>' +
        (checkout ? '<a class="btn primary wide" href="' + esc(checkout) + '">Buy 609 Pro for $' + CFG.price + ' →</a>' : '<div class="notice">Checkout is not available yet.</div>') +
        '<a class="btn wide restore-link" href="./unlock.html#restore">Already purchased? Restore purchase on this device</a>';
    }
    if (!dialog.open) dialog.showModal();
  }

  document.querySelector(".skip").addEventListener("click", e => { e.preventDefault(); main.focus(); });

  document.addEventListener("click", e => {
    const t = e.target.closest("button, a[data-action], [data-nav]");
    if (!t) return;
    const d = t.dataset;
    if (d.nav) { go(d.nav); return; }
    if (d.practice) { practiceChoice.section = d.practice; go("practice"); return; }
    if (d.selectPractice) { practiceChoice.section = d.selectPractice; render(); return; }
    if (d.answer !== undefined) { answer(Number(d.answer)); return; }
    if (d.jump !== undefined) { state.session.index = Number(d.jump); save(); render(); return; }
    if (d.filter) { result.filter = d.filter; render(); return; }

    switch (d.action) {
      case "diagnostic": startSession("diagnostic", "609 diagnostic", diagnosticList()); break;
      case "start-practice": startPractice(practiceChoice.section); break;
      case "start-exam":
        if (!isPro()) { openUnlock(); break; }
        startSession("exam", "609 timed practice exam", examList(), CFG.examMinutes);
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
      case "print": refFilter = ""; render(); window.print(); break;
      case "unlock": {
        // Show the upgrade screen so returning buyers can restore instead of paying again.
        e.preventDefault();
        openUnlock();
        break;
      }
      case "close-unlock": dialog.close(); break;
      case "deactivate":
        state.license = null;
        if (state.session && state.session.items.some(i => !FREE.has(i.id))) state.session = null;
        save(); dialog.close(); go("home"); toast("Access removed from this browser."); break;
      case "reset":
        if (window.confirm("Reset all 609 study progress, history, and missed questions? Your Pro access will remain active.")) {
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

  function reloadLicense() { state = load(); render(); }
  window.addEventListener("storage", e => { if (e.key === STORE) reloadLicense(); });
  window.addEventListener("pageshow", e => { if (e.persisted) reloadLicense(); });

  function route() {
    const h = location.hash.slice(1);
    view = ["home", "practice", "exam", "review", "reference", "session", "result"].includes(h) ? h : "home";
    const p = new URLSearchParams(location.search).get("practice");
    if (p && (S[p] || p === "all")) {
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
  // if the network is unavailable; remove access only if the server rejects it.
  L.watch({
    cfg: CFG,
    get: () => state.license,
    set: lic => {
      const wasPro = isPro();
      state.license = lic;
      if (!lic && state.session && state.session.items.some(i => !FREE.has(i.id))) state.session = null;
      save();
      if (wasPro !== isPro()) {
        if (!isPro() && view === "session" && !state.session) go("home");
        else render();
      }
    }
  });

})();
