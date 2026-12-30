(() => {
  'use strict';

  // ==================== 상태 & LocalStorage 관리 ====================
  const STORAGE_KEY = 'c_exam_master_v1';
  const defaultState = {
    theme: 'light',
    fastMode: false,
    strictNewline: true,
    guideRead: [],
    warmupDone: [],
    warmupIdx: 0,
    solvedIds: [],
    wrongIds: [],
    wrongAnswers: {},
    attempts: {},
    infStreak: 0,
    infTotal: 0,
    fcMastered: [],
    speedBest: 0,
    speedCorrect: 0,
    speedTotal: 0
  };

  let state = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const merged = raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
      if (!merged.wrongAnswers || typeof merged.wrongAnswers !== 'object') merged.wrongAnswers = {};
      if (!merged.attempts || typeof merged.attempts !== 'object') merged.attempts = {};
      return merged;
    } catch {
      return { ...defaultState };
    }
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  // 전체 출력 예측 문제 (1~6장 + 시험 직전 교수님 족보)
  function getAllQuestions() {
    return [...(window.PROFESSOR_HINTS || []), ...(window.TRACE_QUESTIONS || [])];
  }

  // 스포일러 방지용 중립 단원 라벨 (정답 제출 전 함정명/힌트성 제목 노출 차단)
  function getNeutralChapterLabel(q) {
    if (q.cats.includes('prof')) return '⭐ 시험 직전 족보';
    if (q.cats.includes('quiz')) return '📝 수업 퀴즈';
    if (q.cats.includes('ch6')) return '6장 반복문';
    if (q.cats.includes('ch5')) return '5장 조건문';
    if (q.cats.includes('basic')) return '왕초보 기초';
    return '1~4장';
  }

  // ==================== 유틸리티: HTML 이스케이프 & C 문법 하이라이팅 ====================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightCLine(line) {
    // 주석 분리
    let codePart = line;
    let cmtPart = '';
    const cmtIdx = line.indexOf('//');
    if (cmtIdx !== -1) {
      codePart = line.slice(0, cmtIdx);
      cmtPart = line.slice(cmtIdx);
    }

    let html = escapeHtml(codePart);

    // 전처리기
    if (/^\s*#/.test(codePart)) {
      html = `<span class="tok-pre">${html}</span>`;
    } else {
      // 문자열 & 문자 리터럴 보호 토큰
      const tokens = [];
      const saveTok = (m, cls) => {
        const id = `@@TOK${tokens.length}@@`;
        tokens.push(`<span class="${cls}">${m}</span>`);
        return id;
      };
      html = html.replace(/&quot;[^&]*?&quot;|"[^"]*?"/g, m => saveTok(m, 'tok-str'));
      html = html.replace(/'(\\.|[^'\\])'/g, m => saveTok(m, 'tok-str'));

      // 키워드 & 타입 & 함수 & 숫자
      html = html.replace(/\b(if|else|switch|case|default|break|continue|return|for|while|do|sizeof)\b/g, '<span class="tok-kw">$1</span>');
      html = html.replace(/\b(printf|scanf|getchar|main|pow|rand|srand|time)\b/g, '<span class="tok-fn">$1</span>');
      html = html.replace(/\b(int|short|long|float|double|char|void|unsigned)\b/g, '<span class="tok-type">$1</span>');
      html = html.replace(/\b(\d+(\.\d+)?)\b/g, '<span class="tok-num">$1</span>');

      tokens.forEach((t, i) => {
        html = html.replace(`@@TOK${i}@@`, t);
      });
    }

    if (cmtPart) {
      html += `<span class="tok-cmt">${escapeHtml(cmtPart)}</span>`;
    }
    return html || ' ';
  }

  function renderCodeWindow(code, filename = 'main.c') {
    const lines = code.replace(/\r\n/g, '\n').split('\n');
    const body = lines
      .map((l, idx) => `<div class="code-line"><span class="line-num">${idx + 1}</span><span class="line-code">${highlightCLine(l)}</span></div>`)
      .join('');
    return `
      <div class="code-window">
        <div class="code-titlebar">
          <div class="mac-dots"><span class="r"></span><span class="y"></span><span class="g"></span></div>
          <span>${escapeHtml(filename)}</span>
          <span>C (Visual Studio)</span>
        </div>
        <div class="code-body">${body}</div>
      </div>
    `;
  }

  // 유연 채점기 (앞뒤 공백, 줄 끝 공백, 연속 공백 유연 처리 + 핵심 값 빠른 입력 지원)
  function normalizeAns(str) {
    return String(str)
      .replace(/\r\n/g, '\n')
      .split('\n')
      .map(l => l.trim().replace(/\s+/g, ' '))
      .filter((l, i, arr) => !(l === '' && (i === 0 || i === arr.length - 1)))
      .join('\n')
      .toLowerCase();
  }

  const isTouchDevice = () => !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

  function checkAnswer(userRaw, q, isFastMode, isStrictNewline = false) {
    const u = normalizeAns(userRaw);
    if (!u) return { ok: false, newlineOnlyError: false, usedAlt: false };
    const exact = normalizeAns(q.answer);
    if (u === exact) return { ok: true, newlineOnlyError: false, usedAlt: false };

    if (Array.isArray(q.altAnswers)) {
      for (const alt of q.altAnswers) {
        const altNorm = normalizeAns(alt);
        if (u === altNorm) return { ok: true, newlineOnlyError: false, usedAlt: true };
        const altOneLine = altNorm.replace(/\n+/g, ' ');
        const uOneLineAlt = u.replace(/\s*\/\s*/g, ' ').replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim();
        if (uOneLineAlt === altOneLine) {
          if (isStrictNewline && !isFastMode && alt.includes('\n')) {
            return { ok: false, newlineOnlyError: true, usedAlt: false };
          }
          return { ok: true, newlineOnlyError: false, usedAlt: true };
        }
      }
    }

    if (isFastMode && q.fastAnswer) {
      const fast = normalizeAns(q.fastAnswer);
      const fastOneLine = fast.replace(/\s*\/\s*/g, ' ').replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim();
      const uOneLineFast = u.replace(/\s*\/\s*/g, ' ').replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim();
      if (u === fast || uOneLineFast === fastOneLine) return { ok: true, newlineOnlyError: false, usedAlt: false };
    }

    // 여러 줄 출력을 공백 또는 슬래시(/)로 한 줄에 적은 경우
    const exactOneLine = exact.replace(/\n+/g, ' ');
    const uOneLine = u.replace(/\s*\/\s*/g, ' ').replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim();
    if (uOneLine === exactOneLine) {
      if (isStrictNewline && !isFastMode && q.answer.includes('\n')) {
        return { ok: false, newlineOnlyError: true, usedAlt: false };
      }
      return { ok: true, newlineOnlyError: false, usedAlt: false };
    }
    return { ok: false, newlineOnlyError: false, usedAlt: false };
  }

  // ==================== 테마 & 탭 & 모달 ====================
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.getElementById('btn-theme').textContent = state.theme === 'dark' ? '☀️' : '🌙';
  }

  document.getElementById('btn-theme').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });

  document.getElementById('btn-reset').addEventListener('click', () => {
    if (!confirm('모든 학습 진행률, 오답노트, 암기 기록을 초기화할까요?')) return;
    const keepTheme = state.theme;
    state = { ...defaultState, theme: keepTheme };
    saveState();
    initAll();
  });

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    });
  });

  // 치트시트 모달
  const modal = document.getElementById('cheatsheet-modal');
  function renderCheatsheet(key) {
    document.querySelectorAll('#cheatsheet-tabs .chip').forEach(c => {
      c.classList.toggle('active', c.dataset.cs === key);
    });
    document.getElementById('cheatsheet-body').innerHTML = window.CHEATSHEET_DATA[key] || '';
  }
  document.getElementById('btn-cheatsheet').addEventListener('click', () => {
    modal.classList.remove('hidden');
    renderCheatsheet('glossary');
  });
  document.getElementById('btn-close-modal').addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', e => { if (e.target === modal) modal.classList.add('hidden'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.classList.add('hidden'); });
  document.querySelectorAll('#cheatsheet-tabs .chip').forEach(c => {
    c.addEventListener('click', () => renderCheatsheet(c.dataset.cs));
  });

  // ==================== TAB 0: 5분 왕초보 워밍업 ====================
  function renderWarmup() {
    const steps = window.WARMUP_STEPS || [];
    const doneSet = new Set(state.warmupDone);
    const doneCount = doneSet.size;

    document.getElementById('badge-warmup').textContent = `${doneCount}/${steps.length}`;
    document.getElementById('warmup-progress-text').textContent = `완료 ${doneCount} / ${steps.length}`;
    document.getElementById('warmup-progress-bar').style.width = `${Math.round((doneCount / steps.length) * 100)}%`;

    const stepper = document.getElementById('warmup-stepper');
    stepper.innerHTML = steps.map((s, i) => `
      <button class="step-pill ${i === state.warmupIdx ? 'active' : ''} ${doneSet.has(s.id) ? 'done' : ''}" data-idx="${i}">
        ${doneSet.has(s.id) ? '✅ ' : ''}${escapeHtml(s.shortTitle)}
      </button>
    `).join('');

    stepper.querySelectorAll('.step-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.warmupIdx = Number(btn.dataset.idx);
        saveState();
        renderWarmup();
      });
    });

    const cur = steps[state.warmupIdx] || steps[0];
    const card = document.getElementById('warmup-card');
    card.innerHTML = `
      <div class="q-header">
        <div class="tag-group">
          <span class="tag">Step ${state.warmupIdx + 1} / ${steps.length}</span>
          ${doneSet.has(cur.id) ? '<span class="tag" style="background:var(--success-soft);color:var(--success)">완료됨 ✓</span>' : ''}
        </div>
      </div>
      <h3 style="margin:0 0 8px; font-size:18px;">${escapeHtml(cur.title)}</h3>
      <div class="analogy-box">${cur.analogy}</div>
      <ul style="padding-left:20px; margin:10px 0 14px; font-size:14px;">
        ${cur.points.map(p => `<li style="margin-bottom:6px;">${p}</li>`).join('')}
      </ul>
      ${renderCodeWindow(cur.code, `step${state.warmupIdx + 1}.c`)}
      <div class="mini-check-box">
        <div style="font-weight:800; font-size:15px;">✅ 바로 확인 문제: ${escapeHtml(cur.checkQ)}</div>
        <div class="choice-grid" id="warmup-choices">
          ${cur.choices.map((ch, idx) => `<button class="choice-btn" data-c="${idx}">${escapeHtml(ch)}</button>`).join('')}
        </div>
        <div id="warmup-feedback"></div>
      </div>
      <div class="answer-actions" style="margin-top:16px;">
        <button class="btn btn-ghost" id="w-prev" ${state.warmupIdx === 0 ? 'disabled' : ''}>← 이전</button>
        ${state.warmupIdx < steps.length - 1
          ? `<button class="btn btn-primary" id="w-next">다음 단계 →</button>`
          : `<button class="btn btn-success" id="w-go-trace">🔥 이제 출력값 예측 양치기 시작하기 →</button>`
        }
      </div>
    `;

    card.querySelectorAll('#warmup-choices .choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const picked = Number(btn.dataset.c);
        const isOk = picked === cur.answerIdx;
        card.querySelectorAll('#warmup-choices .choice-btn').forEach((b, i) => {
          b.disabled = true;
          if (i === cur.answerIdx) b.classList.add('correct');
          else if (i === picked) b.classList.add('wrong');
        });
        if (isOk && !state.warmupDone.includes(cur.id)) {
          state.warmupDone.push(cur.id);
          saveState();
          document.getElementById('badge-warmup').textContent = `${state.warmupDone.length}/${steps.length}`;
          document.getElementById('warmup-progress-text').textContent = `완료 ${state.warmupDone.length} / ${steps.length}`;
          document.getElementById('warmup-progress-bar').style.width = `${Math.round((state.warmupDone.length / steps.length) * 100)}%`;
        }
        document.getElementById('warmup-feedback').innerHTML = `
          <div class="feedback-box ${isOk ? 'correct' : 'wrong'}" style="margin-top:12px;">
            <div class="feedback-title">${isOk ? '🎉 정확해요! 개념 잡혔습니다!' : '😅 괜찮아요! 아래 해설을 한 번만 읽어보세요.'}</div>
            <div style="font-size:13.5px;">${escapeHtml(cur.explain)}</div>
          </div>
        `;
      });
    });

    const prevBtn = document.getElementById('w-prev');
    if (prevBtn) prevBtn.addEventListener('click', () => { if (state.warmupIdx > 0) { state.warmupIdx--; saveState(); renderWarmup(); } });
    const nextBtn = document.getElementById('w-next');
    if (nextBtn) nextBtn.addEventListener('click', () => { state.warmupIdx++; saveState(); renderWarmup(); });
    const goTrace = document.getElementById('w-go-trace');
    if (goTrace) goTrace.addEventListener('click', () => {
      document.querySelector('.tab-btn[data-tab="trace"]').click();
    });
  }

  // ==================== TAB 1: 출력값 예측 훈련 (듀오링고식 재도전 포함) ====================
  let traceCat = 'all';
  let traceQueue = []; // { q, isRetry }
  let tracePos = 0;
  let traceSubmitted = false;

  function getFilteredQuestions(cat) {
    const all = getAllQuestions();
    if (cat === 'all') return all;
    if (cat === 'wrong') return all.filter(q => state.wrongIds.includes(q.id));
    return all.filter(q => q.cats.includes(cat));
  }

  function updateTraceCounts() {
    const all = getAllQuestions();
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    const profCount = all.filter(q => q.cats.includes('prof')).length;
    setText('cnt-all', all.length);
    setText('cnt-weak', all.filter(q => q.cats.includes('weak')).length);
    setText('cnt-basic', all.filter(q => q.cats.includes('basic')).length);
    setText('cnt-ch14', all.filter(q => q.cats.includes('ch14')).length);
    setText('cnt-ch5', all.filter(q => q.cats.includes('ch5')).length);
    setText('cnt-ch6', all.filter(q => q.cats.includes('ch6')).length);
    setText('cnt-quiz', all.filter(q => q.cats.includes('quiz')).length);
    setText('cnt-prof', profCount);
    setText('cnt-wrong', state.wrongIds.length);
    setText('badge-trace', `${state.solvedIds.length}/${all.length}`);
    const profChip = document.getElementById('chip-prof');
    if (profChip) profChip.classList.toggle('hidden', profCount === 0);
  }

  function buildTraceQueue(cat, shuffle = false) {
    traceCat = cat;
    let list = [...getFilteredQuestions(cat)];
    if (shuffle) {
      for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
    }
    traceQueue = list.map(q => ({ q, isRetry: false }));
    tracePos = 0;
    traceSubmitted = false;
    renderTraceQuestion();
  }

  function renderTraceQuestion() {
    updateTraceCounts();
    const area = document.getElementById('trace-question-area');
    const retryCount = traceQueue.slice(tracePos).filter(item => item.isRetry).length;
    const retryPill = document.getElementById('trace-retry-pill');
    if (retryCount > 0) {
      retryPill.classList.remove('hidden');
      retryPill.textContent = `🔄 틀린 문제 다시 도전 대기: ${retryCount}개`;
    } else {
      retryPill.classList.add('hidden');
    }

    const totalBase = getFilteredQuestions(traceCat).length;
    const solvedInCat = getFilteredQuestions(traceCat).filter(q => state.solvedIds.includes(q.id)).length;
    const pct = totalBase ? Math.round((solvedInCat / totalBase) * 100) : 0;
    document.getElementById('trace-progress-label').textContent = `현재 카테고리 정복: ${solvedInCat} / ${totalBase} 완료`;
    document.getElementById('trace-progress-pct').textContent = `${pct}%`;
    document.getElementById('trace-progress-bar').style.width = `${pct}%`;

    if (traceQueue.length === 0) {
      if (traceCat === 'prof') {
        area.innerHTML = `
          <div class="empty-state">
            <h3>⭐ 시험 직전 교수님 족보 전용 자리입니다!</h3>
            <p>12월 30일 시험 전날 교수님이 짚어주신 문제를 AGY에 올려주시면 <code>data/questions.js</code>의 <code>PROFESSOR_HINTS</code>에 즉시 추가해 드립니다.</p>
          </div>`;
      } else if (traceCat === 'wrong') {
        area.innerHTML = `
          <div class="empty-state">
            <h3>🎉 오답노트가 비어 있어요!</h3>
            <p>틀린 문제가 생기면 자동으로 여기에 모이고, 다시 맞히면 사라집니다.</p>
          </div>`;
      } else {
        area.innerHTML = `<div class="empty-state"><h3>문제가 없습니다.</h3></div>`;
      }
      return;
    }

    if (tracePos >= traceQueue.length) {
      area.innerHTML = `
        <div class="empty-state">
          <h3>🏆 현재 세트 완전 정복 완료!</h3>
          <p>틀린 문제까지 모두 내 손으로 맞혀서 클리어했습니다. 아래 버튼으로 이번 사이클 오답을 복사해 채팅에 붙여넣으면 바로 약점을 정밀 분석해 드려요!</p>
          <div style="display:flex; gap:10px; justify-content:center; margin-top:14px; flex-wrap:wrap;">
            <button class="btn btn-warning" id="btn-complete-export">📋 이번 사이클 오답 AI 분석용 복사</button>
            <button class="btn btn-primary" id="btn-restart-set">🔀 섞어서 다시 풀기</button>
            <button class="btn btn-secondary" id="btn-to-inf">♾️ 무한 랜덤 양치기로 이동</button>
          </div>
        </div>`;
      const completeExportBtn = document.getElementById('btn-complete-export');
      if (completeExportBtn) completeExportBtn.addEventListener('click', () => exportWrongReport(completeExportBtn));
      document.getElementById('btn-restart-set').addEventListener('click', () => buildTraceQueue(traceCat, true));
      document.getElementById('btn-to-inf').addEventListener('click', () => document.querySelector('.tab-btn[data-tab="infinite"]').click());
      return;
    }

    const item = traceQueue[tracePos];
    const q = item.q;
    traceSubmitted = false;
    const isMultiLine = q.answer.includes('\n');
    const useFastTip = state.fastMode && q.fastAnswer;
    const isSolved = state.solvedIds.includes(q.id);
    const isWrong = state.wrongIds.includes(q.id);
    const lastAttempt = (state.attempts && state.attempts[q.id]) || null;
    const statusBadge = item.isRetry
      ? '<span class="tag tag-retry">🔄 다시 도전 (틀렸던 문제)</span>'
      : (isSolved
        ? '<span class="tag tag-solved">✅ 이미 맞힘</span>'
        : (isWrong
          ? '<span class="tag tag-wrong-mark">❌ 오답 기록</span>'
          : '<span class="tag tag-unsolved">⬜ 미풀이</span>'));
    const showPrevWrongs = traceCat === 'wrong' || item.isRetry || (!isSolved && isWrong);
    const prevWrongs = (state.wrongAnswers && Array.isArray(state.wrongAnswers[q.id])) ? state.wrongAnswers[q.id] : [];
    const prevWrongHtml = showPrevWrongs
      ? (prevWrongs.length > 0
        ? `<div class="prev-wrong-box">
             <div class="prev-wrong-title">📝 내가 이전에 썼던 오답 (왜 이렇게 생각했을까?)</div>
             ${prevWrongs.map((w, wi) => `
               <div class="prev-wrong-item">
                 <div class="prev-wrong-meta">
                   <span>${wi === 0 ? '최근 시도' : `${wi + 1}번째 전`}${w.at ? ` · ${escapeHtml(w.at)}` : ''}</span>
                   ${w.newlineOnly ? '<span class="prev-wrong-badge">줄바꿈 오답</span>' : ''}
                 </div>
                 <pre>${escapeHtml(w.ans)}</pre>
               </div>
             `).join('')}
           </div>`
        : (traceCat === 'wrong'
          ? `<div class="prev-wrong-empty">📝 이전 오답 답안 기록이 없습니다. (이 업데이트 이후 틀린 문제부터 내가 쓴 답이 자동 저장됩니다)</div>`
          : ''))
      : '';
    const solvedBannerHtml = (!showPrevWrongs && isSolved)
      ? `<div class="solved-record-box">
           ✅ <strong>이미 맞힌 문제입니다</strong>${lastAttempt && lastAttempt.at ? ` (${escapeHtml(lastAttempt.at)})` : ''}${lastAttempt && lastAttempt.lastAns ? ` · 내 답안: <code>${escapeHtml(lastAttempt.lastAns.replace(/\n/g, ' / '))}</code>` : ''} — 다시 풀어보거나 <strong>→</strong> 키로 넘어가세요.
         </div>`
      : '';

    area.innerHTML = `
      <div class="card">
        <div class="q-header">
          <div class="tag-group">
            <span class="tag">${tracePos + 1} / ${traceQueue.length}</span>
            <span class="tag tag-source">${escapeHtml(getNeutralChapterLabel(q))}</span>
            ${q.cats.includes('weak') ? '<span class="tag tag-hot">🔥 필기강조·필출</span>' : ''}
            ${statusBadge}
          </div>
          <button class="btn btn-sm btn-warning" id="btn-toggle-hint">💡 한 줄 힌트</button>
        </div>

        <p class="q-prompt">다음 C 코드의 콘솔 출력 결과를 적으시오.</p>

        ${q.inputGiven ? `<div class="input-given-box">📥 <strong>주어진 키보드 입력값 (scanf):</strong> <code>${escapeHtml(q.inputGiven)}</code></div>` : ''}

        ${renderCodeWindow(q.code)}

        ${solvedBannerHtml}

        ${prevWrongHtml}

        <div class="hint-box hidden" id="trace-hint-box">${escapeHtml(q.hint)}</div>

        <div class="answer-area">
          <div class="answer-label">
            <span>🖥️ 콘솔 출력 예상 답안 ${isMultiLine ? (state.strictNewline && !state.fastMode ? '(⚠️ 여러 줄 — Shift+Enter로 줄바꿈 필수!)' : '(여러 줄 출력 — 줄바꿈 또는 공백으로 구분)') : '(한 줄 출력)'}</span>
            ${useFastTip ? `<span style="color:var(--primary)">⚡ 빠른 입력 모드 ON: 핵심 값만 적어도 정답!</span>` : ''}
          </div>
          <textarea id="trace-input" class="answer-input" rows="${isMultiLine ? 3 : 1}" placeholder="${useFastTip ? '핵심 값 또는 전체 출력 입력' : (isMultiLine ? (isTouchDevice() ? '줄바꿈은 엔터키, 제출은 아래 [정답 확인하기] 버튼을 누르세요' : '콘솔과 똑같이 줄을 바꿔 입력하세요 (줄바꿈: Shift+Enter, 제출: Enter)') : '출력 결과를 그대로 입력하세요 (Enter로 제출)')}"></textarea>
          <div class="answer-actions">
            <div style="display:flex; gap:8px;">
              <button class="btn btn-ghost btn-sm" id="btn-prev-q" ${tracePos === 0 ? 'disabled' : ''}>← 이전 (←)</button>
              <button class="btn btn-ghost btn-sm" id="btn-skip-q">건너뛰기 (→)</button>
            </div>
            <button class="btn btn-primary" id="btn-submit-q">정답 확인하기 (Enter)</button>
          </div>
        </div>

        <div id="trace-feedback"></div>
      </div>
    `;

    const inputEl = document.getElementById('trace-input');
    inputEl.focus();

    document.getElementById('btn-toggle-hint').addEventListener('click', () => {
      document.getElementById('trace-hint-box').classList.toggle('hidden');
    });

    document.getElementById('btn-prev-q').addEventListener('click', () => {
      if (tracePos > 0) { tracePos--; renderTraceQuestion(); }
    });
    document.getElementById('btn-skip-q').addEventListener('click', () => {
      tracePos++; renderTraceQuestion();
    });

    function submitTrace() {
      if (traceSubmitted) {
        tracePos++;
        renderTraceQuestion();
        return;
      }
      const userVal = inputEl.value;
      const res = checkAnswer(userVal, q, state.fastMode, state.strictNewline);
      const isOk = res.ok;
      traceSubmitted = true;

      const now = new Date();
      const at = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const cleanedAns = userVal.replace(/^\r?\n+|\r?\n+$/g, '').trimEnd() || '(비어 있음)';
      if (!state.attempts || typeof state.attempts !== 'object') state.attempts = {};
      state.attempts[q.id] = {
        status: isOk ? 'correct' : 'wrong',
        lastAns: userVal.trim() || '(비어 있음)',
        at,
        newlineOnly: !!res.newlineOnlyError
      };

      if (isOk) {
        if (!state.solvedIds.includes(q.id)) state.solvedIds.push(q.id);
        state.wrongIds = state.wrongIds.filter(id => id !== q.id);
      } else {
        if (!state.wrongIds.includes(q.id)) state.wrongIds.push(q.id);
        if (!state.wrongAnswers || typeof state.wrongAnswers !== 'object') state.wrongAnswers = {};
        if (!Array.isArray(state.wrongAnswers[q.id])) state.wrongAnswers[q.id] = [];
        state.wrongAnswers[q.id] = [
          { ans: cleanedAns, at, newlineOnly: !!res.newlineOnlyError },
          ...state.wrongAnswers[q.id]
        ].slice(0, 3);
        // 듀오링고식 완전 정복: 틀린 문제를 현재 세트 맨 뒤에 다시 도전으로 추가
        traceQueue.push({ q, isRetry: true });
      }
      saveState();
      updateTraceCounts();

      document.getElementById('btn-submit-q').textContent = '다음 문제로 → (Enter)';
      document.getElementById('trace-feedback').innerHTML = `
        <div class="feedback-box ${isOk ? 'correct' : 'wrong'}">
          <div class="feedback-title">
            ${isOk
              ? '🎉 정답입니다! 정확히 추적했어요!'
              : (res.newlineOnlyError
                ? '📏 값은 맞았지만 줄바꿈(\\n)이 다릅니다! 실제 시험(콘솔 기준) 감점 방지용 오답 처리!'
                : '❌ 아쉽지만 오답! 오답노트에 내 답안을 저장했고, 세트 끝에 🔄 다시 도전으로 한 번 더 출제됩니다.')}
          </div>
          ${res.newlineOnlyError ? `<div class="strict-nl-warn">💡 팁: 줄바꿈을 넣으려면 <strong>Shift + Enter</strong>를 누르세요. (6장 p.51 빨간 필기: 줄바꿈 유무 중요!)</div>` : ''}
          ${res.usedAlt ? `<div class="strict-nl-warn">💡 정답으로 인정했습니다! 다만 실제 코드에 대괄호 <code>[ ]</code> 등 고정 문자가 있으면 시험지에는 그대로 적어주세요.</div>` : ''}
          <div class="reveal-topic-box">🎯 <strong>출제 포인트:</strong> ${escapeHtml(q.title)} <span class="reveal-source">(${escapeHtml(q.source)})</span></div>
          <div class="compare-grid">
            <div class="compare-col">
              <div class="col-label">내 답안</div>
              <pre>${escapeHtml(userVal.replace(/^\r?\n+|\r?\n+$/g, '') || '(비어 있음)')}</pre>
            </div>
            <div class="compare-col">
              <div class="col-label">실제 콘솔 출력 ${q.fastAnswer && state.fastMode ? `(빠른 답: ${escapeHtml(q.fastAnswer)})` : ''}</div>
              <pre>${escapeHtml(q.answer)}</pre>
            </div>
          </div>
          <div class="trace-steps">
            <h4>🔍 한 줄씩 변수 추적 해설</h4>
            <ol>${q.trace.map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ol>
          </div>
        </div>
      `;
    }

    document.getElementById('btn-submit-q').addEventListener('click', submitTrace);
    inputEl.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        if (isMultiLine && isTouchDevice() && !traceSubmitted) return;
        e.preventDefault();
        submitTrace();
      }
    });
  }

  document.querySelectorAll('#trace-filters .chip').forEach(c => {
    c.addEventListener('click', () => {
      document.querySelectorAll('#trace-filters .chip').forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      buildTraceQueue(c.dataset.cat, false);
    });
  });

  document.getElementById('btn-shuffle-trace').addEventListener('click', () => {
    buildTraceQueue(traceCat, true);
  });

  // 아직 안 푼 첫 문제로 바로 이동
  const jumpUnsolvedBtn = document.getElementById('btn-jump-unsolved');
  if (jumpUnsolvedBtn) {
    jumpUnsolvedBtn.addEventListener('click', () => {
      if (traceQueue.length === 0) return;
      let idx = traceQueue.findIndex(item => !state.solvedIds.includes(item.q.id) && !state.wrongIds.includes(item.q.id));
      if (idx === -1) {
        idx = traceQueue.findIndex(item => !state.solvedIds.includes(item.q.id));
      }
      if (idx !== -1) {
        tracePos = idx;
        renderTraceQuestion();
      } else {
        alert('현재 세트의 모든 문제를 한 번 이상 풀고 맞혔습니다! 🎉');
      }
    });
  }

  // AI 오답 분석용 텍스트 리포트 생성 및 클립보드 복사
  function exportWrongReport(triggerBtn) {
    const all = getAllQuestions();
    const qMap = new Map(all.map(q => [q.id, q]));
    const historyIds = new Set([
      ...state.wrongIds,
      ...Object.keys(state.wrongAnswers || {})
    ]);
    const list = [...historyIds].map(id => qMap.get(id)).filter(Boolean);

    const chCounts = {};
    list.forEach(q => {
      const label = getNeutralChapterLabel(q);
      chCounts[label] = (chCounts[label] || 0) + 1;
    });
    const chSummary = Object.entries(chCounts).map(([k, v]) => `${k} ${v}개`).join(', ') || '없음';

    const lines = [
      `[C언어 필기시험 마스터 — 오답 분석 리포트]`,
      `- 전체 문제: ${all.length}개 | 맞힘(정복): ${state.solvedIds.length}개 | 현재 남은 오답: ${state.wrongIds.length}개 | 누적 틀린 이력: ${list.length}개`,
      `- 단원별 오답 분포: ${chSummary}`,
      ``
    ];

    if (list.length === 0) {
      lines.push('현재 기록된 오답이 없습니다.');
    } else {
      list.forEach((q, idx) => {
        const stillWrong = state.wrongIds.includes(q.id);
        const hist = (state.wrongAnswers && state.wrongAnswers[q.id]) || [];
        lines.push(`${idx + 1}. [${q.id}] (${getNeutralChapterLabel(q)}) ${q.title} — ${stillWrong ? '현재 오답 ❌' : '재도전 극복 ✅'}`);
        lines.push(`   출처: ${q.source}`);
        if (hist.length > 0) {
          hist.forEach((w, wi) => {
            lines.push(`   내 오답(${wi + 1}, ${w.at || '-'}): ${w.ans.replace(/\n/g, ' ↵ ')}${w.newlineOnly ? ' [줄바꿈 오답]' : ''}`);
          });
        } else {
          lines.push(`   내 오답: (업데이트 이전 오답이라 답안 미기록)`);
        }
        lines.push(`   정답: ${q.answer.replace(/\n/g, ' ↵ ')}`);
      });
    }

    const report = lines.join('\n');
    const done = () => {
      if (!triggerBtn) return;
      const orig = triggerBtn.textContent;
      triggerBtn.textContent = '✅ 복사 완료! 채팅에 Ctrl+V';
      setTimeout(() => { triggerBtn.textContent = orig; }, 2400);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(report).then(done).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = report;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch { window.prompt('아래 내용을 Ctrl+C로 복사해 채팅에 붙여넣으세요:', report); }
        document.body.removeChild(ta);
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = report;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch { window.prompt('아래 내용을 Ctrl+C로 복사해 채팅에 붙여넣으세요:', report); }
      document.body.removeChild(ta);
    }
  }

  const exportWrongBtn = document.getElementById('btn-export-wrong');
  if (exportWrongBtn) exportWrongBtn.addEventListener('click', () => exportWrongReport(exportWrongBtn));

  // 좌우 화살표 키보드 이동 (← 이전 / → 건너뛰기·다음, 입력 중 커서 이동 방해 안 함 / Alt+←·→는 언제든 동작)
  document.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const tracePanel = document.getElementById('tab-trace');
    if (!tracePanel || !tracePanel.classList.contains('active')) return;
    if (!modal.classList.contains('hidden')) return;
    if (traceQueue.length === 0) return;

    const activeEl = document.activeElement;
    if (!e.altKey && activeEl && activeEl.id === 'trace-input' && !traceSubmitted && activeEl.value.length > 0) {
      return;
    }

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (tracePos > 0) {
        tracePos--;
        renderTraceQuestion();
      }
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (tracePos < traceQueue.length) {
        tracePos++;
        renderTraceQuestion();
      }
    }
  });

  const fastToggle = document.getElementById('toggle-fast-mode');
  fastToggle.addEventListener('change', () => {
    state.fastMode = fastToggle.checked;
    saveState();
    renderTraceQuestion();
  });

  const strictNlToggle = document.getElementById('toggle-strict-nl');
  strictNlToggle.addEventListener('change', () => {
    state.strictNewline = strictNlToggle.checked;
    saveState();
    renderTraceQuestion();
  });

  // ==================== TAB: 📖 눈으로 읽는 핵심 개념서 (1~6장) ====================
  let guideCh = 'all';
  function renderStudyGuide() {
    const all = window.STUDY_GUIDE || [];
    const readSet = new Set(state.guideRead);
    const readCount = readSet.size;
    document.getElementById('badge-guide').textContent = `${readCount}/${all.length}`;
    document.getElementById('guide-status-text').textContent = `읽음: ${readCount} / ${all.length}`;
    document.getElementById('guide-progress-bar').style.width = `${all.length ? Math.round((readCount / all.length) * 100) : 0}%`;

    const list = guideCh === 'all'
      ? all
      : (guideCh === 'hot' ? all.filter(g => g.hot) : all.filter(g => g.ch === guideCh));

    const container = document.getElementById('guide-container');
    container.innerHTML = list.map((g, idx) => {
      const isRead = readSet.has(g.id);
      return `
        <article class="guide-card ${isRead ? 'is-read' : ''}" data-gid="${g.id}">
          <div class="guide-card-head">
            <div class="tag-group">
              <span class="tag">${idx + 1} / ${list.length}</span>
              <span class="tag tag-source">${escapeHtml(g.badge)}</span>
              ${g.hot ? '<span class="tag tag-hot">🔥 필출·핵심</span>' : ''}
            </div>
            <button class="guide-read-btn ${isRead ? 'done' : ''}" data-read-id="${g.id}">
              ${isRead ? '✅ 읽음 완료' : '☐ 읽음 체크'}
            </button>
          </div>
          <h3 class="guide-card-title">${escapeHtml(g.title)}</h3>
          <div class="analogy-box">${g.analogy}</div>
          <ul class="guide-points">
            ${g.points.map(p => `<li>${p}</li>`).join('')}
          </ul>
          ${renderCodeWindow(g.code, `${g.ch}_${g.id}.c`)}
          <div class="guide-console-box">
            <div class="guide-console-label">🖥️ 콘솔 실행 결과 (줄바꿈 그대로)</div>
            <pre>${escapeHtml(g.consoleOut)}</pre>
          </div>
          <div class="trace-steps">
            <h4>🔍 눈으로 따라가는 실행 흐름</h4>
            <ol>${g.trace.map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ol>
          </div>
          <div class="guide-mini-quiz">
            <div style="font-weight:800; font-size:14.5px; margin-bottom:8px;">✅ 1초 개념 확인: ${escapeHtml(g.miniQ)}</div>
            <div class="choice-grid" data-gquiz="${g.id}">
              ${g.choices.map((ch, ci) => `<button class="choice-btn" data-ans="${ci}">${ci + 1}. ${escapeHtml(ch)}</button>`).join('')}
            </div>
            <div id="gfb-${g.id}"></div>
          </div>
        </article>
      `;
    }).join('');

    container.querySelectorAll('.guide-read-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.readId;
        if (state.guideRead.includes(id)) {
          state.guideRead = state.guideRead.filter(x => x !== id);
        } else {
          state.guideRead.push(id);
        }
        saveState();
        renderStudyGuide();
      });
    });

    container.querySelectorAll('.choice-grid[data-gquiz]').forEach(grid => {
      const gid = grid.dataset.gquiz;
      const g = all.find(x => x.id === gid);
      grid.querySelectorAll('.choice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = Number(btn.dataset.ans);
          const ok = picked === g.ans;
          grid.querySelectorAll('.choice-btn').forEach((b, i) => {
            b.disabled = true;
            if (i === g.ans) b.classList.add('correct');
            else if (i === picked) b.classList.add('wrong');
          });
          if (ok && !state.guideRead.includes(gid)) {
            state.guideRead.push(gid);
            saveState();
            const cardEl = grid.closest('.guide-card');
            if (cardEl) cardEl.classList.add('is-read');
            const rBtn = cardEl?.querySelector('.guide-read-btn');
            if (rBtn) { rBtn.classList.add('done'); rBtn.textContent = '✅ 읽음 완료'; }
            document.getElementById('badge-guide').textContent = `${state.guideRead.length}/${all.length}`;
            document.getElementById('guide-status-text').textContent = `읽음: ${state.guideRead.length} / ${all.length}`;
            document.getElementById('guide-progress-bar').style.width = `${all.length ? Math.round((state.guideRead.length / all.length) * 100) : 0}%`;
          }
          document.getElementById(`gfb-${gid}`).innerHTML = `
            <div class="feedback-box ${ok ? 'correct' : 'wrong'}" style="margin-top:10px;">
              <div class="feedback-title">${ok ? '🎉 이해 완료! 자동으로 읽음 체크되었습니다.' : '😅 아래 해설만 3초 보고 넘어가세요!'}</div>
              <div style="font-size:13.5px;">${escapeHtml(g.exp)}</div>
            </div>
          `;
        });
      });
    });
  }

  document.querySelectorAll('#guide-filters .chip').forEach(c => {
    c.addEventListener('click', () => {
      document.querySelectorAll('#guide-filters .chip').forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      guideCh = c.dataset.ch;
      renderStudyGuide();
    });
  });

  // ==================== TAB 2: ♾️ 무한 랜덤 양치기 생성기 (4~5장 고난도 집중!) ====================
  let infTopic = 'mix';
  let currentInfQ = null;
  let infSubmitted = false;

  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = arr => arr[randInt(0, arr.length - 1)];

  function generateInfiniteQuestion(topic) {
    const topics = ['inc', 'cast', 'prec', 'divmod', 'compound', 'ifbrace', 'switchfall', 'loopcnt', 'breakcont'];
    const t = topic === 'mix' ? pick(topics) : topic;

    if (t === 'inc') {
      const x0 = randInt(2, 9);
      const mode = randInt(0, 2);
      if (mode === 0) {
        const y1 = x0 + 1; const x1 = x0 + 1;
        const y2 = x1; const x2 = x1 + 1;
        return {
          tag: '📈 전위/후위 증감',
          title: '전위(++x)와 후위(x++) 연속 실행 결과',
          code: `#include <stdio.h>\nint main(void) {\n    int x = ${x0}, y;\n    y = ++x;\n    printf("%d %d\\n", x, y);\n    y = x++;\n    printf("%d %d", x, y);\n    return 0;\n}`,
          answer: `${x1} ${y1}\n${x2} ${y2}`,
          hint: '++x는 먼저 1 올리고 대입, x++는 지금 값 먼저 대입하고 나중에 1 올림!',
          trace: [
            `시작: x=${x0}`,
            `y = ++x → x를 먼저 ${x1}로 올리고 y에 ${y1} 대입 → 첫 줄: ${x1} ${y1}`,
            `y = x++ → 현재 x(${x1})를 먼저 y에 대입(${y2}) 후 x를 ${x2}로 올림 → 둘째 줄: ${x2} ${y2}`
          ]
        };
      } else if (mode === 1) {
        const a0 = randInt(3, 9), b0 = randInt(3, 9);
        const a1 = a0 + 1, r = a1 + b0, b1 = b0 - 1;
        return {
          tag: '📈 전위/후위 수식 결합',
          title: '++a + b-- 수식 계산 및 최종 변수 값',
          code: `#include <stdio.h>\nint main(void) {\n    int a = ${a0}, b = ${b0};\n    int r = ++a + b--;\n    printf("%d %d %d", a, b, r);\n    return 0;\n}`,
          answer: `${a1} ${b1} ${r}`,
          hint: '++a는 먼저 증가한 값을 쓰고, b--는 지금 값을 먼저 더한 뒤 나중에 1 뺍니다!',
          trace: [
            `++a → a가 먼저 ${a1}이 되고 식에 ${a1} 사용`,
            `b-- → 식에 현재 b(${b0})를 먼저 사용 후 b가 ${b1}로 감소`,
            `r = ${a1} + ${b0} = ${r} → 출력: ${a1} ${b1} ${r}`
          ]
        };
      } else {
        const a0 = randInt(4, 10);
        const b1 = a0, a1 = a0 - 1;
        const a2 = a1 - 1, b2 = a2;
        return {
          tag: '📈 감소 연산자 (--)',
          title: '후위(a--)와 전위(--a) 추적',
          code: `#include <stdio.h>\nint main(void) {\n    int a = ${a0}, b;\n    b = a--;\n    printf("%d %d\\n", a, b);\n    b = --a;\n    printf("%d %d", a, b);\n    return 0;\n}`,
          answer: `${a1} ${b1}\n${a2} ${b2}`,
          hint: 'a--는 지금 값 주고 1 빼기, --a는 먼저 1 빼고 주기!',
          trace: [
            `b = a-- → b=${b1}, 그 후 a=${a1} → 첫 줄: ${a1} ${b1}`,
            `b = --a → a=${a2} 먼저 감소 후 b=${b2} → 둘째 줄: ${a2} ${b2}`
          ]
        };
      }
    }

    if (t === 'cast') {
      const mode = randInt(0, 1);
      if (mode === 0) {
        const a = pick([5, 7, 9, 11, 13, 15]);
        const b = pick([2, 4]);
        const v1 = Math.trunc(a / b).toFixed(2);
        const v2 = (a / b).toFixed(2);
        return {
          tag: '🔄 형변환 괄호 함정',
          title: '(double)(a / b) vs (double)a / b',
          code: `#include <stdio.h>\nint main(void) {\n    int a = ${a}, b = ${b};\n    printf("%.2lf %.2lf", (double)(a / b), (double)a / b);\n    return 0;\n}`,
          answer: `${v1} ${v2}`,
          hint: '(double)(a / b)는 정수 나눗셈이 먼저 끝나 소수점이 날아간 뒤 실수가 됩니다!',
          trace: [
            `(double)(${a} / ${b}) → 정수 몫 ${Math.trunc(a / b)} 먼저 계산 → ${v1}`,
            `(double)${a} / ${b} → ${a}.0 / ${b} = ${v2}`,
            `최종 출력: ${v1} ${v2}`
          ]
        };
      } else {
        const x = +(randInt(1, 3) + pick([0.6, 0.7, 0.8, 0.9])).toFixed(1);
        const y = +(randInt(1, 3) + pick([0.6, 0.7, 0.8, 0.9])).toFixed(1);
        const v1 = Math.trunc(x) + Math.trunc(y);
        const v2 = Math.trunc(+(x + y).toFixed(2));
        return {
          tag: '🔄 형변환 괄호 함정',
          title: '(int)x + (int)y vs (int)(x + y)',
          code: `#include <stdio.h>\nint main(void) {\n    printf("%d %d", (int)${x} + (int)${y}, (int)(${x} + ${y}));\n    return 0;\n}`,
          answer: `${v1} ${v2}`,
          hint: '앞은 각각 먼저 소수점 버림 후 덧셈, 뒤는 먼저 더한 뒤 소수점 버림!',
          trace: [
            `(int)${x} + (int)${y} = ${Math.trunc(x)} + ${Math.trunc(y)} = ${v1}`,
            `(int)(${x} + ${y}) = (int)${(x + y).toFixed(1)} = ${v2}`,
            `최종 출력: ${v1} ${v2}`
          ]
        };
      }
    }

    if (t === 'prec') {
      const a = randInt(2, 6), b = randInt(2, 6), c = randInt(2, 5);
      const r1 = (a >= b ? 1 : 0) + c;
      const r2 = a >= (b + c) ? 1 : 0;
      return {
        tag: '⚖️ 우선순위 & 관계연산',
        title: '괄호 유무에 따른 관계·산술 연산 결과',
        code: `#include <stdio.h>\nint main(void) {\n    printf("%d %d", (${a} >= ${b}) + ${c}, ${a} >= ${b} + ${c});\n    return 0;\n}`,
        answer: `${r1} ${r2}`,
        hint: '참=1, 거짓=0! 그리고 괄호가 없으면 산술(+)이 관계(>=)보다 우선순위가 높습니다.',
        trace: [
          `(${a} >= ${b}) + ${c} → (${a >= b ? '참=1' : '거짓=0'}) + ${c} = ${r1}`,
          `${a} >= ${b} + ${c} → 산술 먼저! ${a} >= ${b + c} → ${r2 ? '참(1)' : '거짓(0)'}`,
          `최종 출력: ${r1} ${r2}`
        ]
      };
    }

    if (t === 'divmod') {
      const a = randInt(13, 39), b = randInt(3, 8), c = randInt(2, 4);
      const step1 = a % b;
      const step2 = Math.trunc(step1 / c);
      const ans = step2 + (a - b);
      return {
        tag: '➗ 나머지 & 좌결합',
        title: 'a % b / c + (a - b) 좌결합 추적',
        code: `#include <stdio.h>\nint main(void) {\n    int a = ${a}, b = ${b}, c = ${c};\n    printf("%d", a % b / c + (a - b));\n    return 0;\n}`,
        answer: `${ans}`,
        hint: '%와 /는 우선순위가 같으므로 왼쪽에서 오른쪽(좌결합) 순서로 계산합니다!',
        trace: [
          `① 괄호: (a - b) = ${a} - ${b} = ${a - b}`,
          `② 좌결합 % 먼저: ${a} % ${b} = ${step1}`,
          `③ 다음 /: ${step1} / ${c} = ${step2} (정수 버림)`,
          `④ 덧셈: ${step2} + ${a - b} = ${ans}`
        ]
      };
    }

    if (t === 'compound') {
      const x0 = randInt(2, 8), y0 = randInt(2, 5), k = randInt(1, 4);
      const x1 = x0 * (y0 + k);
      return {
        tag: '📦 복합 대입 괄호 함정',
        title: 'x *= y + k 전개 계산',
        code: `#include <stdio.h>\nint main(void) {\n    int x = ${x0}, y = ${y0};\n    x *= y + ${k};\n    printf("%d", x);\n    return 0;\n}`,
        answer: `${x1}`,
        hint: 'x *= y + k 는 x = x * (y + k) 와 같습니다! 우변 전체에 괄호를 꼭 치세요.',
        trace: [
          `x *= y + ${k} → x = x * (y + ${k})`,
          `x = ${x0} * (${y0} + ${k}) = ${x0} * ${y0 + k} = ${x1}`
        ]
      };
    }

    if (t === 'ifbrace') {
      const score = pick([45, 55, 75, 85]);
      const pass = score >= 60;
      const out = pass ? 'A\nC' : 'B\nC';
      return {
        tag: '🚨 if-else 중괄호 생략',
        title: '중괄호 {} 없는 else 아래 두 번째 줄 추적',
        code: `#include <stdio.h>\nint main(void) {\n    int score = ${score};\n    if (score >= 60)\n        printf("A\\n");\n    else\n        printf("B\\n");\n        printf("C");\n    return 0;\n}`,
        answer: out,
        hint: 'else 뒤에 { }가 없으므로 "B"만 else 소속! "C"는 무조건 출력됩니다!',
        trace: [
          `score = ${score} → (score >= 60)은 ${pass ? '참' : '거짓'}`,
          pass ? `참이므로 "A" 출력, else의 "B"는 건너뜀` : `거짓이므로 else의 "B" 출력`,
          `"C"는 중괄호 바깥이므로 무조건 출력 → 결과: ${pass ? 'A / C' : 'B / C'}`
        ]
      };
    }

    if (t === 'loopcnt') {
      const mode = randInt(0, 1);
      if (mode === 0) {
        const start = randInt(8, 15);
        const step = randInt(2, 4);
        const vals = [];
        const tr = [];
        let i = start;
        while (i > 0) {
          vals.push(i);
          tr.push(`i=${i} (${i} > 0 참) → "${i}" 출력, cnt=${vals.length} → i=${i - step}`);
          i -= step;
        }
        tr.push(`i=${i} (${i} > 0 거짓) → 탈출! 최종 출력: ${vals.join(' ')} / ${vals.length}`);
        return {
          tag: '🔄 감소 for 반복 횟수',
          title: `for(i=${start}; i>0; i-=${step}) 출력값과 총 횟수`,
          code: `#include <stdio.h>\nint main(void) {\n    int i, cnt = 0;\n    for (i = ${start}; i > 0; i -= ${step}) {\n        printf("%d ", i);\n        cnt++;\n    }\n    printf("\\n%d", cnt);\n    return 0;\n}`,
          answer: `${vals.join(' ')}\n${vals.length}`,
          hint: 'i에서 step씩 빼면서 0보다 큰 동안 몇 번 실행되는지 하나씩 손으로 세어 보세요!',
          trace: tr
        };
      } else {
        const n = randInt(4, 7);
        const semi = randInt(0, 1) === 1;
        if (semi) {
          const fin = n + 1;
          return {
            tag: '🚨 for 뒤 세미콜론 함정',
            title: `for(i=1; i<=${n}; i++); 직후 sum += i`,
            code: `#include <stdio.h>\nint main(void) {\n    int i, sum = 0;\n    for (i = 1; i <= ${n}; i++);\n        sum += i;\n    printf("%d %d", i, sum);\n    return 0;\n}`,
            answer: `${fin} ${fin}`,
            hint: 'for문 끝의 세미콜론(;)을 놓치지 마세요! 공회전 후 i가 경계값+1이 된 채 sum += i가 딱 1번 실행됩니다.',
            trace: [
              `4행 끝에 ; 이 있어 빈 문장만 ${n}번 반복 → i=${fin}에서 탈출`,
              `5행: sum += ${fin} 딱 1회 실행 → sum=${fin}`,
              `출력: ${fin} ${fin}`
            ]
          };
        } else {
          let sum = 0;
          const tr = [];
          for (let i = 1; i <= n; i++) {
            sum += i;
            tr.push(`i=${i} → sum=${sum}`);
          }
          tr.push(`탈출 직후 i=${n + 1} → 출력: ${sum} ${n + 1}`);
          return {
            tag: '🔄 for 누적합 & 종료 후 i',
            title: `1부터 ${n}까지 누적합과 종료 직후 i`,
            code: `#include <stdio.h>\nint main(void) {\n    int i, sum = 0;\n    for (i = 1; i <= ${n}; i++) {\n        sum += i;\n    }\n    printf("%d %d", sum, i);\n    return 0;\n}`,
            answer: `${sum} ${n + 1}`,
            hint: `1부터 ${n}까지 더한 값과, 반복문을 빠져나온 직후 i(${n}+1)를 차례로 출력합니다!`,
            trace: tr
          };
        }
      }
    }

    if (t === 'breakcont') {
      const m = pick([2, 3, 4]);
      const limit = randInt(7, 10);
      const isBreak = randInt(0, 1) === 1;
      const out = [];
      const tr = [];
      for (let i = 1; i < limit; i++) {
        if (i % m === 0) {
          if (isBreak) {
            tr.push(`i=${i} (${i}%${m}==0 참) → break! 반복문 즉시 종료`);
            break;
          } else {
            tr.push(`i=${i} (${i}%${m}==0 참) → continue! 출력 건너뛰고 i++`);
            continue;
          }
        }
        out.push(i);
        tr.push(`i=${i} → "${i} " 출력`);
      }
      return {
        tag: isBreak ? '🚧 break 루프 탈출' : '⏭️ continue 회차 건너뛰기',
        title: `${m}의 배수에서 ${isBreak ? 'break' : 'continue'} 실행 결과`,
        code: `#include <stdio.h>\nint main(void) {\n    int i;\n    for (i = 1; i < ${limit}; i++) {\n        if (i % ${m} == 0) ${isBreak ? 'break' : 'continue'};\n        printf("%d ", i);\n    }\n    return 0;\n}`,
        answer: out.join(' '),
        hint: isBreak
          ? `break는 ${m}의 배수를 만나는 순간 반복문을 완전히 종료합니다!`
          : `continue는 ${m}의 배수일 때만 출력을 건너뛰고 끝(${limit - 1})까지 계속 돕니다!`,
        trace: tr
      };
    }

    // switchfall
    const n = randInt(1, 2);
    const add1 = randInt(1, 5) * 10;
    const add2 = randInt(1, 5) * 5;
    const add3 = randInt(2, 9);
    const breakAt2 = randInt(0, 1) === 1;
    let sum = 0;
    const tr = [`n = ${n} → case ${n}로 점프`];
    if (n === 1) {
      sum += add1;
      tr.push(`case 1: sum += ${add1} → sum=${sum} (break 없음! 아래로 떨어짐)`);
    }
    sum += add2;
    tr.push(`case 2: sum += ${add2} → sum=${sum} ${breakAt2 ? '(break 만나 탈출!)' : '(break 없음! 아래로 떨어짐)'}`);
    if (!breakAt2) {
      sum += add3;
      tr.push(`default: sum += ${add3} → sum=${sum}`);
    }
    return {
      tag: '🌊 switch break 누락',
      title: 'switch fall-through 누적값 추적',
      code: `#include <stdio.h>\nint main(void) {\n    int n = ${n}, sum = 0;\n    switch (n) {\n        case 1: sum += ${add1};\n        case 2: sum += ${add2};${breakAt2 ? ' break;' : ''}\n        default: sum += ${add3};\n    }\n    printf("%d", sum);\n    return 0;\n}`,
      answer: `${sum}`,
      hint: '일치한 case부터 break;를 만날 때까지 아래 문장들을 줄줄이 전부 실행합니다!',
      trace: tr
    };
  }

  function renderInfinite() {
    document.getElementById('inf-streak').textContent = state.infStreak;
    document.getElementById('inf-total').textContent = state.infTotal;
    currentInfQ = generateInfiniteQuestion(infTopic);
    infSubmitted = false;
    const q = currentInfQ;
    const isMulti = q.answer.includes('\n');

    const area = document.getElementById('infinite-question-area');
    area.innerHTML = `
      <div class="card">
        <div class="q-header">
          <div class="tag-group">
            <span class="tag tag-source">무한 랜덤 실전 문제</span>
          </div>
          <button class="btn btn-sm btn-warning" id="btn-inf-hint">💡 힌트</button>
        </div>
        <p class="q-prompt">다음 C 코드의 콘솔 출력 결과를 적으시오.</p>
        ${renderCodeWindow(q.code, 'drill.c')}
        <div class="hint-box hidden" id="inf-hint-box">${escapeHtml(q.hint)}</div>
        <div class="answer-area">
          <div class="answer-label"><span>🖥️ 콘솔 출력 예상 답안 ${isMulti ? '(줄바꿈 또는 공백 구분)' : ''}</span></div>
          <textarea id="inf-input" class="answer-input" rows="${isMulti ? 2 : 1}" placeholder="${isMulti && isTouchDevice() ? '줄바꿈은 엔터키, 제출은 아래 버튼 탭' : '출력 결과 입력 (Enter로 제출)'}"></textarea>
          <div class="answer-actions">
            <button class="btn btn-ghost btn-sm" id="btn-inf-new">🎲 새 문제 뽑기</button>
            <button class="btn btn-primary" id="btn-inf-submit">정답 확인하기 (Enter)</button>
          </div>
        </div>
        <div id="inf-feedback"></div>
      </div>
    `;

    const inp = document.getElementById('inf-input');
    inp.focus();
    document.getElementById('btn-inf-hint').addEventListener('click', () => {
      document.getElementById('inf-hint-box').classList.toggle('hidden');
    });
    document.getElementById('btn-inf-new').addEventListener('click', renderInfinite);

    function submitInf() {
      if (infSubmitted) { renderInfinite(); return; }
      const res = checkAnswer(inp.value, q, false, state.strictNewline);
      const ok = res.ok;
      infSubmitted = true;
      state.infTotal++;
      state.infStreak = ok ? state.infStreak + 1 : 0;
      saveState();
      document.getElementById('inf-streak').textContent = state.infStreak;
      document.getElementById('inf-total').textContent = state.infTotal;
      document.getElementById('btn-inf-submit').textContent = '다음 랜덤 문제 → (Enter)';

      document.getElementById('inf-feedback').innerHTML = `
        <div class="feedback-box ${ok ? 'correct' : 'wrong'}">
          <div class="feedback-title">${ok ? `🎉 정답! (${state.infStreak}연속 정답 중!)` : (res.newlineOnlyError ? '📏 값은 맞았지만 줄바꿈(\\n)이 다릅니다! (Shift+Enter로 줄바꿈)' : '❌ 오답! 아래 추적을 보고 바로 다음 문제로 감을 잡아요!')}</div>
          <div class="reveal-topic-box">🎯 <strong>출제 유형:</strong> ${escapeHtml(q.tag)} — ${escapeHtml(q.title)}</div>
          <div class="compare-grid">
            <div class="compare-col"><div class="col-label">내 답안</div><pre>${escapeHtml(inp.value.replace(/^\r?\n+|\r?\n+$/g, '') || '(비어 있음)')}</pre></div>
            <div class="compare-col"><div class="col-label">정답</div><pre>${escapeHtml(q.answer)}</pre></div>
          </div>
          <div class="trace-steps">
            <h4>🔍 단계별 추적</h4>
            <ol>${q.trace.map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ol>
          </div>
        </div>
      `;
    }

    document.getElementById('btn-inf-submit').addEventListener('click', submitInf);
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        if (isMulti && isTouchDevice() && !infSubmitted) return;
        e.preventDefault();
        submitInf();
      }
    });
  }

  document.querySelectorAll('#infinite-topic-chips .chip').forEach(c => {
    c.addEventListener('click', () => {
      document.querySelectorAll('#infinite-topic-chips .chip').forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      infTopic = c.dataset.topic;
      renderInfinite();
    });
  });

  // ==================== TAB 3: 개념 반복 암기 카드 (플래시카드) ====================
  let fcCat = 'all';
  let fcDeck = [];
  let fcFlipped = false;

  function buildFcDeck(cat) {
    fcCat = cat;
    const all = window.FLASHCARDS || [];
    const filtered = cat === 'all' ? all : all.filter(c => c.cat === cat);
    fcDeck = filtered.filter(c => !state.fcMastered.includes(c.id));
    fcFlipped = false;
    renderFlashcard();
  }

  function renderFlashcard() {
    const all = window.FLASHCARDS || [];
    document.getElementById('badge-flashcard').textContent = `${state.fcMastered.length}/${all.length}`;
    const filtered = fcCat === 'all' ? all : all.filter(c => c.cat === fcCat);
    const masteredHere = filtered.filter(c => state.fcMastered.includes(c.id)).length;
    document.getElementById('fc-status-text').textContent = `남은 카드: ${fcDeck.length}장 · 외움: ${masteredHere}/${filtered.length}장`;

    const stage = document.getElementById('flashcard-stage');
    if (fcDeck.length === 0) {
      stage.innerHTML = `
        <div class="empty-state">
          <h3>😎 이 카테고리 카드를 전부 외웠습니다!</h3>
          <p>기억을 유지하려면 덱을 초기화해서 시험 전에 한 번 더 돌려보세요.</p>
          <button class="btn btn-primary" id="btn-fc-redo" style="margin-top:12px;">🔄 이 카테고리 다시 암기하기</button>
        </div>`;
      document.getElementById('btn-fc-redo').addEventListener('click', () => {
        const ids = filtered.map(c => c.id);
        state.fcMastered = state.fcMastered.filter(id => !ids.includes(id));
        saveState();
        buildFcDeck(fcCat);
      });
      return;
    }

    const card = fcDeck[0];
    stage.innerHTML = `
      <div class="flashcard-box" id="fc-card-el">
        <div class="tag-group">
          <span class="tag">${card.cat.toUpperCase()}</span>
          <span class="tag tag-source">남은 카드 ${fcDeck.length}장 중 1번째</span>
          <span class="tag tag-source" style="margin-left:auto;">카드를 클릭해 정답 확인</span>
        </div>
        <div class="fc-front-q">${escapeHtml(card.q)}</div>
        <div class="fc-back ${fcFlipped ? '' : 'hidden'}" id="fc-back-el">
          <div class="fc-answer">✅ ${escapeHtml(card.a)}</div>
          <div class="fc-analogy">${escapeHtml(card.analogy)}</div>
        </div>
      </div>
      <div class="fc-actions">
        <button class="btn btn-ghost" id="btn-fc-flip">🔄 정답 보기 / 숨기기</button>
        <button class="btn btn-danger" id="btn-fc-again">😵 아직 헷갈림 (뒤로 보내기)</button>
        <button class="btn btn-success" id="btn-fc-know">😎 외웠음 (덱에서 제거)</button>
      </div>
    `;

    const toggleFlip = () => {
      fcFlipped = !fcFlipped;
      document.getElementById('fc-back-el').classList.toggle('hidden', !fcFlipped);
    };
    document.getElementById('fc-card-el').addEventListener('click', toggleFlip);
    document.getElementById('btn-fc-flip').addEventListener('click', toggleFlip);

    document.getElementById('btn-fc-again').addEventListener('click', () => {
      const first = fcDeck.shift();
      fcDeck.push(first); // 덱 맨 뒤로!
      fcFlipped = false;
      renderFlashcard();
    });

    document.getElementById('btn-fc-know').addEventListener('click', () => {
      const first = fcDeck.shift();
      if (!state.fcMastered.includes(first.id)) state.fcMastered.push(first.id);
      saveState();
      fcFlipped = false;
      renderFlashcard();
    });
  }

  document.querySelectorAll('#fc-filters .chip').forEach(c => {
    c.addEventListener('click', () => {
      document.querySelectorAll('#fc-filters .chip').forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      buildFcDeck(c.dataset.fc);
    });
  });

  document.getElementById('btn-fc-reset').addEventListener('click', () => {
    state.fcMastered = [];
    saveState();
    buildFcDeck(fcCat);
  });

  // ==================== TAB 4: ⚡ 1초 컷 스피드 드릴 ====================
  let spCat = 'all';
  let spCombo = 0;
  let spPool = [];
  let spCur = null;

  function updateSpeedStats() {
    document.getElementById('speed-combo').textContent = spCombo;
    document.getElementById('speed-best').textContent = state.speedBest;
    const acc = state.speedTotal ? Math.round((state.speedCorrect / state.speedTotal) * 100) : 0;
    document.getElementById('speed-acc').textContent = `${acc}%`;
  }

  function nextSpeedQuestion() {
    const all = window.SPEED_DRILL || [];
    const list = spCat === 'all' ? all : all.filter(x => x.cat === spCat);
    if (spPool.length === 0) {
      spPool = [...list].sort(() => Math.random() - 0.5);
    }
    spCur = spPool.pop();
    renderSpeedQuestion();
  }

  function renderSpeedQuestion() {
    updateSpeedStats();
    const stage = document.getElementById('speed-stage');
    if (!spCur) return;
    stage.innerHTML = `
      <div class="card">
        <div class="q-header">
          <span class="tag">${spCur.cat.toUpperCase()}</span>
          <span class="tag tag-source">4지선다 반사 암기</span>
        </div>
        <h3 style="margin:6px 0 14px; font-size:18px;">${escapeHtml(spCur.q)}</h3>
        <div class="choice-grid" id="sp-choices">
          ${spCur.choices.map((ch, idx) => `<button class="choice-btn" data-idx="${idx}">${idx + 1}. ${escapeHtml(ch)}</button>`).join('')}
        </div>
        <div id="sp-feedback"></div>
      </div>
    `;

    stage.querySelectorAll('#sp-choices .choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const picked = Number(btn.dataset.idx);
        const ok = picked === spCur.ans;
        stage.querySelectorAll('#sp-choices .choice-btn').forEach((b, i) => {
          b.disabled = true;
          if (i === spCur.ans) b.classList.add('correct');
          else if (i === picked) b.classList.add('wrong');
        });
        state.speedTotal++;
        if (ok) {
          state.speedCorrect++;
          spCombo++;
          if (spCombo > state.speedBest) state.speedBest = spCombo;
        } else {
          spCombo = 0;
        }
        saveState();
        updateSpeedStats();

        document.getElementById('sp-feedback').innerHTML = `
          <div class="feedback-box ${ok ? 'correct' : 'wrong'}" style="margin-top:14px;">
            <div class="feedback-title">${ok ? `⚡ 정답! (${spCombo} 콤보!)` : '💥 콤보 초기화! 아래 핵심을 1초만 눈에 찍으세요.'}</div>
            <div style="font-size:14px; margin-bottom:12px;">${escapeHtml(spCur.exp)}</div>
            <button class="btn btn-primary" id="btn-sp-next">다음 문제 →</button>
          </div>
        `;
        document.getElementById('btn-sp-next').addEventListener('click', nextSpeedQuestion);
      });
    });
  }

  document.querySelectorAll('#speed-filters .chip').forEach(c => {
    c.addEventListener('click', () => {
      document.querySelectorAll('#speed-filters .chip').forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      spCat = c.dataset.sp;
      spPool = [];
      nextSpeedQuestion();
    });
  });

  // ==================== 초기화 ====================
  function initAll() {
    applyTheme();
    fastToggle.checked = !!state.fastMode;
    strictNlToggle.checked = state.strictNewline !== false;
    renderWarmup();
    renderStudyGuide();
    buildTraceQueue('weak', false);
    renderInfinite();
    buildFcDeck('all');
    spPool = [];
    nextSpeedQuestion();
  }

  initAll();
})();
