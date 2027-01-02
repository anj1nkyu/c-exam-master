(() => {
  'use strict';

  // ==================== 상태 & LocalStorage 관리 ====================
  const STORAGE_KEY = 'c_exam_master_v2_final';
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
    profMcqSolved: [],
    profMcqWrongIds: [],
    mockBest: null,
    infStreak: 0,
    infTotal: 0,
    fcMastered: [],
    speedBest: 0,
    speedCorrect: 0,
    speedTotal: 0,
    speedSolvedIds: [],
    speedWrongIds: [],
    speedWrongAnswers: {}
  };

  let state = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const merged = raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
      if (!merged.wrongAnswers || typeof merged.wrongAnswers !== 'object') merged.wrongAnswers = {};
      if (!merged.attempts || typeof merged.attempts !== 'object') merged.attempts = {};
      if (!Array.isArray(merged.profMcqSolved)) merged.profMcqSolved = [];
      if (!Array.isArray(merged.profMcqWrongIds)) merged.profMcqWrongIds = [];
      if (!Array.isArray(merged.speedSolvedIds)) merged.speedSolvedIds = [];
      if (!Array.isArray(merged.speedWrongIds)) merged.speedWrongIds = [];
      if (!merged.speedWrongAnswers || typeof merged.speedWrongAnswers !== 'object') merged.speedWrongAnswers = {};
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
    if (q.cats.includes('killer')) return '💣 고난도 킬러';
    if (q.cats.includes('ch8')) return '8장 함수';
    if (q.cats.includes('ch9')) return '9장 포인터';
    if (q.cats.includes('ch10')) return '10장 문자열';
    if (q.cats.includes('ch11')) return '11장 구조체·공용체';
    if (q.cats.includes('ch12')) return '12장 파일 입출력';
    if (q.cats.includes('ch13')) return '13장 동적 메모리';
    return '8~13장 기말';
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
      html = html.replace(/\b(if|else|switch|case|default|break|continue|return|for|while|do|sizeof|struct|union|enum|typedef|static|const|NULL|EOF|SEEK_SET|SEEK_CUR|SEEK_END)\b/g, '<span class="tok-kw">$1</span>');
      html = html.replace(/\b(printf|scanf|getchar|putchar|_getch|_putch|_getche|puts|gets_s|main|pow|rand|srand|time|ceil|floor|fabs|sqrt|strlen|strcpy|strcat|strcmp|atoi|sscanf|sprintf|fopen|fclose|fgetc|fputc|fgets|fputs|fprintf|fscanf|fread|fwrite|fseek|ftell|rewind|remove|malloc|calloc|realloc|free)\b/g, '<span class="tok-fn">$1</span>');
      html = html.replace(/\b(int|short|long|float|double|char|void|unsigned|FILE|size_t)\b/g, '<span class="tok-type">$1</span>');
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

  function renderAsciiTableBox() {
    const makeRange = (start, end) => {
      const cells = [];
      for (let code = start; code <= end; code++) {
        cells.push(`<span class="ascii-cell"><strong>${code}</strong>:${escapeHtml(String.fromCharCode(code))}</span>`);
      }
      return cells.join('');
    };
    const ctrl = [
      ['0', 'NUL'],
      ['7', 'BEL'],
      ['10', 'LF(\\n)'],
      ['32', 'SPACE']
    ].map(([c, lbl]) => `<span class="ascii-cell"><strong>${c}</strong>:${escapeHtml(lbl)}</span>`).join('');
    return `
      <div class="ascii-ref-box">
        <div class="ascii-ref-title">📋 참고: ASCII 코드 표 (시험지 제공)</div>
        <div class="ascii-ref-group">
          <div class="ascii-ref-label">제어·공백</div>
          <div class="ascii-ref-rows">${ctrl}</div>
        </div>
        <div class="ascii-ref-group">
          <div class="ascii-ref-label">숫자 ('0' ~ '9')</div>
          <div class="ascii-ref-rows">${makeRange(48, 57)}</div>
        </div>
        <div class="ascii-ref-group">
          <div class="ascii-ref-label">대문자 ('A' ~ 'Z')</div>
          <div class="ascii-ref-rows">${makeRange(65, 90)}</div>
        </div>
        <div class="ascii-ref-group">
          <div class="ascii-ref-label">소문자 ('a' ~ 'z')</div>
          <div class="ascii-ref-rows">${makeRange(97, 122)}</div>
        </div>
      </div>
    `;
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
  function normalizeAns(str, preserveLeadingNewlines = false) {
    let lines = String(str)
      .replace(/\r\n/g, '\n')
      .split('\n')
      .map(l => l.trim().replace(/\s+/g, ' '));
    // 끝쪽 빈 줄만 제거
    while (lines.length > 0 && lines[lines.length - 1] === '') lines.pop();
    if (!preserveLeadingNewlines) {
      while (lines.length > 0 && lines[0] === '') lines.shift();
    }
    return lines.join('\n').toLowerCase();
  }

  const isTouchDevice = () => !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

  function checkAnswer(userRaw, q, isFastMode, isStrictNewline = false) {
    const keepLead = !!q.preserveLeadingNewlines;
    const u = normalizeAns(userRaw, keepLead);
    if (!u || !u.replace(/\n/g, '').trim()) return { ok: false, newlineOnlyError: false, usedAlt: false };
    const exact = normalizeAns(q.answer, keepLead);
    if (u === exact) return { ok: true, newlineOnlyError: false, usedAlt: false };

    if (Array.isArray(q.altAnswers)) {
      for (const alt of q.altAnswers) {
        const altNorm = normalizeAns(alt, keepLead);
        if (u === altNorm) return { ok: true, newlineOnlyError: false, usedAlt: true };
        const altOneLine = altNorm.replace(/\n+/g, ' ').trim();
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
      const fast = normalizeAns(q.fastAnswer, false);
      const uFast = normalizeAns(userRaw, false);
      const fastOneLine = fast.replace(/\s*\/\s*/g, ' ').replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim();
      const uOneLineFast = uFast.replace(/\s*\/\s*/g, ' ').replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim();
      if (uFast === fast || uOneLineFast === fastOneLine) return { ok: true, newlineOnlyError: false, usedAlt: false };
    }

    // 여러 줄 출력을 공백 또는 슬래시(/)로 한 줄에 적은 경우
    const exactOneLine = exact.replace(/\n+/g, ' ').trim();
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
    renderCheatsheet('ch8');
  });
  document.getElementById('btn-close-modal').addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', e => { if (e.target === modal) modal.classList.add('hidden'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.classList.add('hidden'); });
  document.querySelectorAll('#cheatsheet-tabs .chip').forEach(c => {
    c.addEventListener('click', () => renderCheatsheet(c.dataset.cs));
  });

  // ==================== TAB 0: 5분 왕초보 워밍업 (레거시 안전 유지) ====================
  function renderWarmup() {
    const badgeEl = document.getElementById('badge-warmup');
    const card = document.getElementById('warmup-card');
    if (!badgeEl || !card) return;
    const steps = window.WARMUP_STEPS || [];
    const doneSet = new Set(state.warmupDone);
    const doneCount = doneSet.size;

    badgeEl.textContent = `${doneCount}/${steps.length}`;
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
    const killerCount = all.filter(q => q.cats.includes('killer')).length;
    setText('cnt-all', all.length);
    setText('cnt-killer', killerCount);
    setText('cnt-ch8', all.filter(q => q.cats.includes('ch8')).length);
    setText('cnt-ch9', all.filter(q => q.cats.includes('ch9')).length);
    setText('cnt-ch10', all.filter(q => q.cats.includes('ch10')).length);
    setText('cnt-ch11', all.filter(q => q.cats.includes('ch11')).length);
    setText('cnt-ch12', all.filter(q => q.cats.includes('ch12')).length);
    setText('cnt-ch13', all.filter(q => q.cats.includes('ch13')).length);
    setText('cnt-wrong', state.wrongIds.length);
    setText('badge-trace', `${state.solvedIds.length}/${all.length}`);
    const kChip = document.getElementById('chip-killer');
    if (kChip) kChip.classList.toggle('hidden', killerCount === 0);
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
      if (traceCat === 'killer') {
        area.innerHTML = `
          <div class="empty-state">
            <h3>💣 고난도 킬러 20제 자리입니다!</h3>
            <p>시험 직전 추가 족보가 생기면 <code>data/questions.js</code>의 <code>PROFESSOR_HINTS</code>에 즉시 추가할 수 있습니다.</p>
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

        ${q.showAsciiTable ? renderAsciiTableBox() : ''}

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
          ${q.gridNote ? `<div class="grid-note-box" style="margin:8px 0;">📏 ${escapeHtml(q.gridNote)}</div>` : ''}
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
      `[C언어 8~13장 기말고사 마스터 — 오답 분석 리포트]`,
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

  // ==================== TAB: ♾️ 무한 랜덤 양치기 (장별 × 1~5단계) ====================
  let infChapter = 'all';
  let infStage = 's5';
  let currentInfQ = null;
  let infSubmitted = false;
  let lastInfConceptId = null;
  let submitInfMcqFn = null;

  const CHAPTER_KEYS = ['ch8', 'ch9', 'ch10', 'ch11', 'ch12', 'ch13'];
  const CHAPTER_META = {
    ch8: { label: '8장 함수', desc: '함수 원형 · static/전역 shadowing · 재귀 호출 · 연쇄 나머지(%A%B+C)' },
    ch9: { label: '9장 포인터', desc: '주소 연산 · 포인터 산술 · 4대 천왕(*p++) · Call-by-Ref · p[-1] · 퇴화' },
    ch10: { label: '10장 문자열', desc: "NULL('\\0') 절단 · strlen/sizeof · strcmp · puts/printf · ASCII" },
    ch11: { label: '11장 구조체·공용체', desc: 'struct 복사/비교 · 화살표(->) · union 크기 · enum 자동증가 · typedef' },
    ch12: { label: '12장 파일 입출력', desc: 'fopen 모드 · fgetc(int) · fwrite/fread · fseek/ftell 임의 접근' },
    ch13: { label: '13장 동적 메모리', desc: 'malloc/calloc/realloc/free · 동적 구조체 배열 · 구조체 패딩' }
  };

  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = arr => arr[randInt(0, arr.length - 1)];
  const shuffleArr = arr => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = randInt(0, i);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  function toShuffledInfMcq(m, tagText) {
    const orig = m.choices.map((text, idx) => ({ text, isAns: m.answers.includes(idx) }));
    const shuf = shuffleArr(orig);
    return {
      kind: 'mcq',
      id: m.id,
      ch: m.ch || '',
      multi: !!m.multi,
      tag: tagText || (m.multi ? '☑️ 5지선다·모두 고르세요' : '☑️ 5지선다 객관식'),
      source: m.source || '핵심 개념',
      q: m.q,
      code: m.code || '',
      choices: shuf.map(x => x.text),
      answers: shuf.map((x, idx) => (x.isAns ? idx : -1)).filter(idx => idx !== -1).sort((a, b) => a - b),
      showAsciiTable: !!m.showAsciiTable,
      exp: m.exp
    };
  }

  function genInfBasicMcq(ch) {
    const warmupPool = (window.MUSIC_WARMUP || [])
      .filter(w => ch === 'all' || w.ch === ch)
      .map(w => ({ id: w.id, ch: w.ch, multi: false, source: `${CHAPTER_META[w.ch]?.label || w.ch} · 워밍업`, q: w.q, choices: w.choices, answers: [w.ans], exp: w.exp }));
    const speedPool = (window.SPEED_DRILL || [])
      .filter(s => ch === 'all' || s.cat === ch)
      .map(s => ({ id: s.id, ch: s.cat, multi: false, source: `${CHAPTER_META[s.cat]?.label || s.cat} · 스피드`, q: s.q, choices: s.choices, answers: [s.ans], exp: s.exp }));
    const pool = [...warmupPool, ...speedPool];
    const fallbackPool = pool.length ? pool : [...(window.MUSIC_WARMUP || []), ...(window.SPEED_DRILL || [])].map(x => ({ id: x.id, ch: x.ch || x.cat, multi: false, source: '기초 개념', q: x.q, choices: x.choices, answers: [x.ans], exp: x.exp }));
    const candidates = fallbackPool.length > 1 ? fallbackPool.filter(x => x.id !== lastInfConceptId) : fallbackPool;
    const chosen = pick(candidates);
    lastInfConceptId = chosen.id;
    return toShuffledInfMcq(chosen, '1단계 · 🎧 기초 개념');
  }

  function genInfHardMcq(ch) {
    const base = (window.PROFESSOR_MCQ || []).filter(m => ch === 'all' || m.ch === ch);
    const pool = base.length ? base : (window.PROFESSOR_MCQ || []);
    const candidates = pool.length > 1 ? pool.filter(x => x.id !== lastInfConceptId) : pool;
    const chosen = pick(candidates);
    lastInfConceptId = chosen.id;
    return toShuffledInfMcq(chosen, chosen.multi ? '2단계 · ☑️ 모두 고르세요' : '2단계 · ☑️ 5지선다 객관식');
  }

  const INF_TRACE_BASIC = {
    ch8: [
      () => {
        const b = randInt(2, 4), e = randInt(2, 4), pw = Math.pow(b, e);
        return { tag: '8장 3단계 · 반복 power', title: 'power(x, y)와 power(x, 0)', code: `#include <stdio.h>\nint power(int x, int y) {\n    int r = 1;\n    for (int i = 0; i < y; i++) r *= x;\n    return r;\n}\nint main(void) {\n    printf("%d %d", power(${b}, ${e}), power(${b}, 0));\n    return 0;\n}`, answer: `${pw} 1`, hint: 'y=0이면 for문이 0회 실행됩니다.', trace: [`${b}^${e}=${pw}`, `${b}^0=1`] };
      },
      () => {
        const n = randInt(2, 8) * 2 + 1, h = Math.trunc(n / 2);
        return { tag: '8장 3단계 · 반환형 형변환', title: 'int 반환형 vs double 반환형 나눗셈', code: `#include <stdio.h>\nint half(int n) { return n / 2.0; }\ndouble dhalf(int n) { return n / 2; }\nint main(void) {\n    printf("%d %.1f", half(${n}), dhalf(${n}));\n    return 0;\n}`, answer: `${h} ${h}.0`, hint: 'return 식 내부 계산과 함수 반환형 변환 시점을 분리하세요.', trace: [`half(${n})=${h}`, `dhalf(${n})=${h}.0`] };
      },
      () => {
        const s0 = randInt(0, 2);
        return { tag: '8장 3단계 · static vs auto', title: '일반 지역 변수와 static 지역 변수 비교', code: `#include <stdio.h>\nint f(void) {\n    int a = 0;\n    static int b = ${s0};\n    a++; b++;\n    return a + b;\n}\nint main(void) {\n    int r1 = f();\n    int r2 = f();\n    int r3 = f();\n    printf("%d %d %d", r1, r2, r3);\n    return 0;\n}`, answer: `${s0 + 2} ${s0 + 3} ${s0 + 4}`, hint: '매 호출마다 초기화되는 변수와 유지되는 변수를 구분하세요.', trace: [`r1=${s0 + 2}`, `r2=${s0 + 3}`, `r3=${s0 + 4}`] };
      }
    ],
    ch9: [
      () => {
        const x = randInt(2, 9), k1 = randInt(2, 6), k2 = randInt(2, 3);
        return { tag: '9장 3단계 · 포인터 에일리어싱', title: '두 포인터가 같은 변수를 가리킬 때', code: `#include <stdio.h>\nint main(void) {\n    int x = ${x};\n    int *p = &x, *q = &x;\n    *p += ${k1};\n    *q *= ${k2};\n    printf("%d", x);\n    return 0;\n}`, answer: `${(x + k1) * k2}`, hint: 'p와 q 모두 x의 주소를 저장하고 있습니다.', trace: [`x=${x}+${k1}=${x + k1}`, `x=${x + k1}*${k2}=${(x + k1) * k2}`] };
      },
      () => {
        const a = randInt(1, 9), b = randInt(10, 19), na = randInt(2, 8), nb = randInt(3, 9);
        return { tag: '9장 3단계 · 포인터 대상 변경', title: 'p = &b; 로 가리키는 변수 바꾸기', code: `#include <stdio.h>\nint main(void) {\n    int a = ${a}, b = ${b};\n    int *p = &a;\n    *p = ${na};\n    p = &b;\n    *p = ${nb};\n    printf("%d %d", a, b);\n    return 0;\n}`, answer: `${na} ${nb}`, hint: '*p = ... 와 p = ... 의 차이를 구분하세요.', trace: [`a=${na}`, `b=${nb}`] };
      },
      () => {
        const n = randInt(12, 39), d = randInt(3, 7);
        return { tag: '9장 3단계 · 출력 매개변수', title: '몫과 나머지를 포인터로 동시 반환', code: `#include <stdio.h>\nvoid dm(int a, int b, int *q, int *r) {\n    *q = a / b;\n    *r = a % b;\n}\nint main(void) {\n    int q, r;\n    dm(${n}, ${d}, &q, &r);\n    printf("%d %d", q, r);\n    return 0;\n}`, answer: `${Math.trunc(n / d)} ${n % d}`, hint: '정수 나눗셈 몫과 나머지입니다.', trace: [`q=${Math.trunc(n / d)}`, `r=${n % d}`] };
      }
    ],
    ch10: [
      () => {
        const w = pick(['abcdef', 'student', 'pointer', 'program']);
        const off = randInt(1, 3), sub = w.slice(off);
        return { tag: '10장 3단계 · strcpy 오프셋', title: 'strcpy(t, s + k) 복사 결과와 길이', code: `#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[20] = "${w}";\n    char t[20];\n    strcpy(t, s + ${off});\n    printf("%s %d", t, (int)strlen(t));\n    return 0;\n}`, answer: `${sub} ${sub.length}`, hint: 's + k부터 끝 NULL까지 복사됩니다.', trace: [`t="${sub}"`, `strlen=${sub.length}`] };
      },
      () => {
        const w = pick(['C lang', 'Hi dev', 'A B C', 'Code 1']);
        return { tag: '10장 3단계 · NULL 수동 길이', title: 'while (s[i] != 0) 종료 후 i', code: `#include <stdio.h>\nint main(void) {\n    char s[] = "${w}";\n    int i = 0;\n    while (s[i] != 0) i++;\n    printf("%d", i);\n    return 0;\n}`, answer: `${w.length}`, hint: '공백도 문자 1개입니다.', trace: [`문자 수: ${w.length}`] };
      },
      () => {
        const n1 = randInt(10, 45), n2 = randInt(5, 29);
        return { tag: '10장 3단계 · atoi & sprintf', title: '문자열 정수 변환 후 서식 버퍼 출력', code: `#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    char buf[20];\n    int n = atoi("${n1}") + ${n2};\n    sprintf(buf, "R=%d", n);\n    printf("%s", buf);\n    return 0;\n}`, answer: `R=${n1 + n2}`, hint: 'atoi로 숫자로 바꾼 뒤 sprintf 문자열을 출력합니다.', trace: [`n=${n1 + n2}`, `buf="R=${n1 + n2}"`] };
      }
    ],
    ch11: [
      () => {
        const x = randInt(1, 9), y = randInt(1, 9);
        return { tag: '11장 3단계 · 지정 초기화자', title: '멤버 순서를 바꾼 struct 초기화', code: `#include <stdio.h>\nstruct P { int x, y, z; };\nint main(void) {\n    struct P a = { .y = ${y}, .x = ${x} };\n    printf("%d %d %d", a.x, a.y, a.z);\n    return 0;\n}`, answer: `${x} ${y} 0`, hint: '생략된 멤버 z의 초기값을 기억하세요.', trace: [`x=${x}, y=${y}, z=0`] };
      },
      () => {
        const x = randInt(3, 12), add = randInt(2, 6), mul = randInt(2, 3);
        return { tag: '11장 3단계 · (*p).m & p->m', title: '구조체 포인터 멤버 연속 수정', code: `#include <stdio.h>\nstruct B { int n; };\nint main(void) {\n    struct B x = {${x}};\n    struct B *p = &x;\n    (*p).n += ${add};\n    p->n *= ${mul};\n    printf("%d", x.n);\n    return 0;\n}`, answer: `${(x + add) * mul}`, hint: '두 표기 모두 같은 x.n을 가리킵니다.', trace: [`(${x}+${add})*${mul}=${(x + add) * mul}`] };
      },
      () => {
        const m1 = randInt(1, 4), m2 = randInt(10, 18);
        return { tag: '11장 3단계 · enum 수식 계산', title: '지정값 이후 자동 +1 증가', code: `#include <stdio.h>\nenum D { D1 = ${m1}, D2, D3 = ${m2}, D4, D5 };\nint main(void) {\n    printf("%d", D2 + D5);\n    return 0;\n}`, answer: `${(m1 + 1) + (m2 + 2)}`, hint: '각 열거 상수의 숫자를 하나씩 적으세요.', trace: [`D2=${m1 + 1}`, `D5=${m2 + 2}`] };
      }
    ],
    ch12: [
      () => {
        const s = 'ABCDEFGH', off = randInt(1, 4);
        return { tag: '12장 3단계 · fseek(SEEK_END)', title: '파일 끝 기준 음수 오프셋 읽기', code: `#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\nint main(void) {\n    FILE *fp = fopen("_inf12a.txt", "w+");\n    fputs("${s}", fp);\n    fseek(fp, -${off}, SEEK_END);\n    int c = fgetc(fp);\n    fclose(fp);\n    remove("_inf12a.txt");\n    printf("%c", c);\n    return 0;\n}`, answer: s[s.length - off], hint: '파일 길이에서 뒤로 몇 칸 이동했는지 세어보세요.', trace: [`인덱스 ${s.length - off} → '${s[s.length - off]}'`] };
      },
      () => {
        const s = '01234567', p1 = randInt(0, 2), step = randInt(1, 3);
        const p2 = p1 + 1 + step;
        return { tag: '12장 3단계 · SEEK_CUR 상대 이동', title: 'fgetc 후 SEEK_CUR 이동 위치 추적', code: `#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\nint main(void) {\n    FILE *fp = fopen("_inf12b.txt", "w+");\n    fputs("${s}", fp);\n    fseek(fp, ${p1}, SEEK_SET);\n    int a = fgetc(fp);\n    fseek(fp, ${step}, SEEK_CUR);\n    int b = fgetc(fp);\n    fclose(fp);\n    remove("_inf12b.txt");\n    printf("%c%c", a, b);\n    return 0;\n}`, answer: `${s[p1]}${s[p2]}`, hint: 'fgetc 호출 직후 현재 위치가 자동으로 +1 이동합니다.', trace: [`a='${s[p1]}'(pos=${p1 + 1})`, `+${step} → pos=${p2}`, `b='${s[p2]}'`] };
      },
      () => {
        const a = pick(['AB', 'HI', 'GO']), b = pick(['CD', 'XY', 'UP']);
        return { tag: '12장 3단계 · "a" 이어쓰기', title: '"w" 후 "a" 모드로 파일 이어쓰기', code: `#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\nint main(void) {\n    FILE *fp = fopen("_inf12c.txt", "w");\n    fputs("${a}", fp); fclose(fp);\n    fp = fopen("_inf12c.txt", "a");\n    fputs("${b}", fp); fclose(fp);\n    fp = fopen("_inf12c.txt", "r");\n    char s[20] = {0};\n    fgets(s, 20, fp); fclose(fp);\n    remove("_inf12c.txt");\n    printf("%s", s);\n    return 0;\n}`, answer: `${a}${b}`, hint: '"a" 모드는 기존 내용 뒤에 추가합니다.', trace: [`"${a}" + "${b}" = "${a}${b}"`] };
      }
    ],
    ch13: [
      () => {
        const k = randInt(3, 9);
        return { tag: '13장 3단계 · malloc 동적 배열', title: '*(p + i) 동적 배열 채우기', code: `#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int *p = (int *)malloc(3 * sizeof(int));\n    for (int i = 0; i < 3; i++) *(p + i) = (i + 1) * ${k};\n    printf("%d %d", p[1], *(p + 2));\n    free(p);\n    return 0;\n}`, answer: `${2 * k} ${3 * k}`, hint: 'p[i]와 *(p + i)는 같은 표현입니다.', trace: [`p[1]=${2 * k}`, `p[2]=${3 * k}`] };
      },
      () => {
        const v0 = randInt(2, 9), v1 = randInt(3, 12);
        return { tag: '13장 3단계 · realloc 값 유지', title: 'realloc 확장 후 기존 원소 유지 확인', code: `#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int *p = (int *)malloc(2 * sizeof(int));\n    p[0] = ${v0}; p[1] = ${v1};\n    p = (int *)realloc(p, 4 * sizeof(int));\n    p[2] = p[0] + p[1];\n    printf("%d %d %d", p[0], p[1], p[2]);\n    free(p);\n    return 0;\n}`, answer: `${v0} ${v1} ${v0 + v1}`, hint: 'realloc은 앞쪽 기존 값을 보존합니다.', trace: [`p[0]=${v0}, p[1]=${v1}, p[2]=${v0 + v1}`] };
      },
      () => {
        const p0 = randInt(40, 120), p1 = randInt(50, 130);
        return { tag: '13장 3단계 · 동적 구조체 배열', title: '동적 Book 구조체 배열 멤버 합', code: `#include <stdio.h>\n#include <stdlib.h>\nstruct Book { int id; int page; };\nint main(void) {\n    struct Book *p = (struct Book *)malloc(2 * sizeof(struct Book));\n    p[0].page = ${p0};\n    (*(p + 1)).page = ${p1};\n    printf("%d", p->page + (p + 1)->page);\n    free(p);\n    return 0;\n}`, answer: `${p0 + p1}`, hint: 'p->page == p[0].page, (p+1)->page == p[1].page', trace: [`${p0}+${p1}=${p0 + p1}`] };
      }
    ]
  };

  const INF_TRACE_KILLER = {
    ch8: [
      () => {
        const g = randInt(50, 99), s0 = randInt(1, 3), d1 = randInt(2, 4), d2 = randInt(2, 5);
        const a = s0 + d1, b = a + d2;
        return { tag: '8장 4단계 · static & shadowing', title: 'static 지역 변수 누적과 전역 변수 가림', code: `#include <stdio.h>\nint x = ${g};\nint foo(int n) {\n    static int x = ${s0};\n    x += n;\n    return x;\n}\nint main(void) {\n    int a = foo(${d1});\n    int b = foo(${d2});\n    printf("%d %d %d", a, b, x);\n    return 0;\n}`, answer: `${a} ${b} ${g}`, hint: 'foo 안의 x와 main의 x가 같은 변수인지 확인하세요.', trace: [`1회: x=${a}`, `2회: x=${b}`, `전역 x=${g}`] };
      },
      () => {
        const n = randInt(2, 4), down = [], up = [];
        for (let i = n; i >= 1; i--) down.push(i);
        for (let i = 1; i <= n; i++) up.push(i);
        return { tag: '8장 4단계 · 재귀 전/후 출력', title: '재귀 호출 내려가기·올라오기 동시 출력', code: `#include <stdio.h>\nvoid f(int n) {\n    if (n <= 0) return;\n    printf("%d", n);\n    f(n - 1);\n    printf("%d", n);\n}\nint main(void) {\n    f(${n});\n    return 0;\n}`, answer: down.join('') + up.join(''), hint: '호출 전 printf와 호출 후 printf 순서를 따로 적으세요.', trace: [`내려감: ${down.join('')}`, `올라옴: ${up.join('')}`] };
      },
      () => {
        const n = randInt(3, 5);
        let sum = 0; for (let i = 2; i <= n; i++) sum += i;
        const ans = sum + n;
        return { tag: '8장 4단계 · 재귀 + static', title: '재귀 함수 안 static 카운터 누적 반환', code: `#include <stdio.h>\nint f(int n) {\n    static int cnt = 0;\n    cnt++;\n    if (n <= 1) return cnt;\n    return n + f(n - 1);\n}\nint main(void) {\n    int r = f(${n});\n    printf("%d", r);\n    return 0;\n}`, answer: `${ans}`, hint: '기저 조건 도달 시 cnt가 몇까지 올라갔는지 세어보세요.', trace: [`호출 횟수 cnt=${n}`, `합: ${sum} + ${n} = ${ans}`] };
      },
      () => {
        const A = randInt(6, 10), B = randInt(4, 7), C = randInt(1, 5);
        const x1 = randInt(5, 22), x2 = randInt(5, 22), x3 = randInt(5, 22);
        const fn = v => (v % A) % B + C;
        return { tag: '8장 4단계 · 연쇄 나머지', title: `연쇄 나머지 함수 (r % ${A} % ${B} + ${C})`, code: `#include <stdio.h>\nint pick(int r) {\n    return r % ${A} % ${B} + ${C};\n}\nint main(void) {\n    printf("%d %d %d", pick(${x1}), pick(${x2}), pick(${x3}));\n    return 0;\n}`, answer: `${fn(x1)} ${fn(x2)} ${fn(x3)}`, hint: `가능 범위는 ${C} ~ ${C + Math.min(A, B) - 1}입니다.`, trace: [`${x1}:${fn(x1)}, ${x2}:${fn(x2)}, ${x3}:${fn(x3)}`] };
      }
    ],
    ch9: [
      () => {
        const b = pick([1000, 2000, 4000]), k = randInt(1, 3), tot = 1 + k;
        return { tag: '9장 4단계 · 포인터 산술', title: 'short*, int*, double* 주소 이동 계산', code: `#include <stdio.h>\nint main(void) {\n    short *ps = (short *)${b};\n    int *pi = (int *)${b};\n    double *pd = (double *)${b};\n    ps++; pi++; pd++;\n    printf("%d %d %d", (int)(long long)(ps + ${k}), (int)(long long)(pi + ${k}), (int)(long long)(pd + ${k}));\n    return 0;\n}`, answer: `${b + tot * 2} ${b + tot * 4} ${b + tot * 8}`, hint: `총 ${tot}칸 × 자료형 바이트(2, 4, 8)!`, trace: [`${b + tot * 2} ${b + tot * 4} ${b + tot * 8}`] };
      },
      () => {
        const a0 = randInt(2, 9), a1 = randInt(10, 19), a2 = randInt(20, 29), a3 = randInt(30, 39);
        return { tag: '9장 4단계 · 4대 천왕', title: '*p++, (*p)++, *++p, ++*p 연속 실행', code: `#include <stdio.h>\nint main(void) {\n    int a[4] = {${a0}, ${a1}, ${a2}, ${a3}};\n    int *p = a;\n    int v1 = *p++;\n    int v2 = (*p)++;\n    int v3 = *++p;\n    int v4 = ++*p;\n    printf("%d %d %d %d", v1, v2, v3, v4);\n    return 0;\n}`, answer: `${a0} ${a1} ${a2} ${a2 + 1}`, hint: '각 줄마다 p의 위치와 배열 값을 따로 메모하세요.', trace: [`v1=${a0}, v2=${a1}, v3=${a2}, v4=${a2 + 1}`] };
      },
      () => {
        const a = randInt(2, 8), b = randInt(9, 19), k = randInt(1, 5);
        return { tag: '9장 4단계 · 반쪽 swap', title: 'Call-by-Value + Call-by-Reference 혼합', code: `#include <stdio.h>\nvoid mix(int x, int *y) {\n    int t = x;\n    x = *y;\n    *y = t + ${k};\n}\nint main(void) {\n    int a = ${a}, b = ${b};\n    mix(a, &b);\n    printf("%d %d", a, b);\n    return 0;\n}`, answer: `${a} ${a + k}`, hint: '주소를 넘긴 변수만 원본이 바뀝니다.', trace: [`a=${a}`, `b=${a + k}`] };
      },
      () => {
        const vals = [randInt(1, 5), randInt(2, 6), randInt(3, 7), randInt(4, 8), randInt(5, 9)], m = randInt(2, 4);
        return { tag: '9장 4단계 · 음수 인덱스 p[-1]', title: '중간 포인터 음수·양수 인덱스 수정', code: `#include <stdio.h>\nint main(void) {\n    int a[5] = {${vals.join(', ')}};\n    int *p = a + 2;\n    p[-1] += p[1];\n    p[2] = *p * ${m};\n    printf("%d %d %d", a[1], a[2], a[4]);\n    return 0;\n}`, answer: `${vals[1] + vals[3]} ${vals[2]} ${vals[2] * m}`, hint: 'p가 a[2]를 가리킴을 기준으로 계산하세요.', trace: [`a[1]=${vals[1] + vals[3]}, a[2]=${vals[2]}, a[4]=${vals[2] * m}`] };
      },
      () => {
        const s = randInt(1, 5) * 10, arr = [s, s + 5, s + 10, s + 15];
        return { tag: '9장 4단계 · 마지막 콤마', title: 'printf("%d,", *p++) 마지막 콤마 포함 출력', code: `#include <stdio.h>\nint main(void) {\n    int a[4] = {${arr.join(', ')}};\n    int *p = a;\n    for (int i = 0; i < 4; i++) printf("%d,", *p++);\n    return 0;\n}`, answer: `${arr.join(',')},`, hint: '큰따옴표 안의 문자는 매 반복마다 그대로 출력됩니다.', trace: [`출력: ${arr.join(',')},`] };
      }
    ],
    ch10: [
      () => {
        const word = pick(['ABCDEF', 'PROGRAM', 'STUDENT', 'POINTER']), cut = randInt(2, word.length - 2);
        return { tag: '10장 4단계 · 중간 NULL 절단', title: "s[k] = '\\0' 후 %s, strlen, sizeof", code: `#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[] = "${word}";\n    s[${cut}] = '\\0';\n    printf("%s %d %d", s, (int)strlen(s), (int)sizeof(s));\n    return 0;\n}`, answer: `${word.slice(0, cut)} ${cut} ${word.length + 1}`, hint: 'strlen과 sizeof의 기준을 구분하세요.', trace: [`%s=${word.slice(0, cut)}, strlen=${cut}, sizeof=${word.length + 1}`] };
      },
      () => {
        const c1 = pick(['a', 'b', 'c', 'd']), dig = randInt(1, 5), dd = randInt(1, 3);
        return { tag: '10장 4단계 · ASCII 변환', title: '소문자→대문자 및 숫자 문자 변환', showAsciiTable: true, code: `#include <stdio.h>\nint main(void) {\n    char s[] = "${c1}${dig}x";\n    s[0] = s[0] - ('a' - 'A');\n    s[1] = s[1] + ${dd};\n    printf("%s", s);\n    return 0;\n}`, answer: `${c1.toUpperCase()}${dig + dd}x`, hint: '아스키코드 표에서 대소문자 차이와 숫자 문자를 확인하세요.', trace: [`'${c1}'→'${c1.toUpperCase()}', '${dig}'+${dd}→'${dig + dd}'`] };
      },
      () => {
        const w1 = pick(['HI', 'OK', 'AB']), w2 = pick(['CD', 'XY', 'MN']), w3 = pick(['EF', 'ZZ', 'RS']);
        return { tag: '10장 4단계 · puts 줄바꿈', title: 'puts() 와 printf() 줄바꿈 혼용 추적', code: `#include <stdio.h>\nint main(void) {\n    puts("${w1}");\n    printf("${w2}");\n    puts("${w3}");\n    return 0;\n}`, answer: `${w1}\n${w2}${w3}`, hint: 'puts는 자동 줄바꿈, printf는 줄바꿈 없음!', trace: [`1행:${w1}`, `2행:${w2}${w3}`] };
      },
      () => {
        const rows = pick([2, 3, 4]), cols = pick([8, 10, 12]), w = pick(['cat', 'code', 'hello', 'exam']);
        return { tag: '10장 4단계 · 2D 문자열 크기', title: `char m[${rows}][${cols}] sizeof & strlen`, code: `#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char m[${rows}][${cols}] = {"a", "${w}"};\n    printf("%d %d %d", (int)sizeof(m), (int)sizeof(m[0]), (int)strlen(m[1]));\n    return 0;\n}`, answer: `${rows * cols} ${cols} ${w.length}`, hint: '전체 크기, 1행 크기, 문자열 길이를 각각 계산하세요.', trace: [`${rows * cols} ${cols} ${w.length}`] };
      }
    ],
    ch11: [
      () => {
        const x = randInt(1, 9), y = randInt(1, 9), k = randInt(2, 7);
        return { tag: '11장 4단계 · 구조체 값 vs 포인터', title: '복사 전달과 주소 전달 혼합', code: `#include <stdio.h>\nstruct V { int x, y; };\nvoid f1(struct V v) { v.x += ${k}; }\nvoid f2(struct V *p) { p->y += ${k}; }\nint main(void) {\n    struct V a = {${x}, ${y}}, b = a;\n    f1(a); f2(&b);\n    printf("%d %d %d %d", a.x, a.y, b.x, b.y);\n    return 0;\n}`, answer: `${x} ${y} ${x} ${y + k}`, hint: '구조체 기본 전달 방식은 Call-by-Value입니다.', trace: [`a:${x} ${y}`, `b:${x} ${y + k}`] };
      },
      () => {
        const codeNum = randInt(65, 70);
        return { tag: '11장 4단계 · union & enum', title: 'enum 상수를 union에 저장해 출력', showAsciiTable: true, code: `#include <stdio.h>\nenum M { M0, M1 = ${codeNum - 1}, M2 };\nunion U { int i; char c; };\nint main(void) {\n    union U u;\n    u.i = M2;\n    printf("%d %c %d", M0, u.c, (int)sizeof(u));\n    return 0;\n}`, answer: `0 ${String.fromCharCode(codeNum)} 4`, hint: 'M2의 숫자와 아스키코드 표, union 크기를 확인하세요.', trace: [`M0=0, M2=${codeNum}('${String.fromCharCode(codeNum)}'), sizeof=4`] };
      },
      () => {
        const n1 = pick(['Kim', 'Lee', 'Han']), n2 = pick(['Seo', 'Cho', 'Min']);
        return { tag: '11장 4단계 · 구조체 복사 + strcpy', title: '구조체 대입 b=a 이후 b.name 변경', code: `#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <string.h>\ntypedef struct { int no; char name[10]; } ST;\nint main(void) {\n    ST a = {1, "${n1}"}, b;\n    b = a;\n    strcpy(b.name, "${n2}");\n    printf("%s %s", a.name, b.name);\n    return 0;\n}`, answer: `${n1} ${n2}`, hint: '구조체 대입은 배열 멤버도 독립적으로 통째 복사합니다.', trace: [`a.name="${n1}"`, `b.name="${n2}"`] };
      }
    ],
    ch12: [
      () => {
        const base = 'HELLO WORLD', rep = pick(['CEXAM', 'FINAL', 'MAGIC']);
        return { tag: '12장 4단계 · fseek 덮어쓰기', title: 'SEEK_SET 중간 덮어쓰기와 ftell 길이', code: `#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\nint main(void) {\n    FILE *fp = fopen("_inf12k.txt", "w+");\n    fputs("${base}", fp);\n    fseek(fp, 6, SEEK_SET);\n    fputs("${rep}", fp);\n    fseek(fp, 0, SEEK_END);\n    long sz = ftell(fp);\n    rewind(fp);\n    char buf[30] = {0};\n    fgets(buf, 30, fp);\n    fclose(fp);\n    remove("_inf12k.txt");\n    printf("%s %ld", buf, sz);\n    return 0;\n}`, answer: `${base.slice(0, 6) + rep} ${base.length}`, hint: '6번 위치부터 5글자가 덮어씌워집니다.', trace: [`"${base.slice(0, 6) + rep}"`, `sz=${base.length}`] };
      },
      () => {
        const s = 'ABCDEFG', p = randInt(1, 3), rep = pick(['X', 'Z', 'Q']);
        const out = s.slice(0, p) + rep + s.slice(p + 1);
        return { tag: '12장 4단계 · fseek + fputc', title: '파일 중간 1바이트 덮어쓰기', code: `#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\nint main(void) {\n    FILE *fp = fopen("_inf12k2.txt", "w+");\n    fputs("${s}", fp);\n    fseek(fp, ${p}, SEEK_SET);\n    fputc('${rep}', fp);\n    rewind(fp);\n    char buf[20] = {0};\n    fgets(buf, 20, fp);\n    fclose(fp);\n    remove("_inf12k2.txt");\n    printf("%s", buf);\n    return 0;\n}`, answer: out, hint: '0부터 시작해 몇 번째 글자가 바뀌는지 확인하세요.', trace: [`인덱스 ${p} → '${rep}'`, `결과: ${out}`] };
      }
    ],
    ch13: [
      () => {
        const v0 = randInt(2, 7), add1 = randInt(3, 8), v3 = randInt(10, 20);
        return { tag: '13장 4단계 · calloc + 포인터', title: 'calloc 초기화 후 포인터 오프셋 갱신', code: `#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int *p = (int *)calloc(4, sizeof(int));\n    int *q = p;\n    *q++ = ${v0};\n    (*q) += ${add1};\n    q[2] = ${v3};\n    printf("%d %d %d %d", p[0], p[1], p[2], p[3]);\n    free(p);\n    return 0;\n}`, answer: `${v0} ${add1} 0 ${v3}`, hint: 'calloc 초기값(0)과 q의 현재 위치를 계속 따라가세요.', trace: [`p={${v0}, ${add1}, 0, ${v3}}`] };
      },
      () => {
        const pair = pick([
          { bodyA: 'char c1; int x; char c2;', szA: 12, bodyB: 'int x; char c1; char c2;', szB: 8 },
          { bodyA: 'char title[100]; double rating;', szA: 112, bodyB: 'char c; double d;', szB: 16 },
          { bodyA: 'char c; double d; int i;', szA: 24, bodyB: 'double d; int i; char c;', szB: 16 }
        ]);
        return { tag: '13장 4단계 · 구조체 패딩', title: '멤버 배치 순서에 따른 sizeof 차이', code: `#include <stdio.h>\nstruct A { ${pair.bodyA} };\nstruct B { ${pair.bodyB} };\nint main(void) {\n    printf("%d %d", (int)sizeof(struct A), (int)sizeof(struct B));\n    return 0;\n}`, answer: `${pair.szA} ${pair.szB}`, hint: '가장 큰 멤버 크기 배수 정렬(패딩)을 계산하세요.', trace: [`sizeof(A)=${pair.szA}`, `sizeof(B)=${pair.szB}`] };
      }
    ]
  };

  function generateInfiniteQuestion(ch = infChapter, stage = infStage) {
    const targetCh = ch === 'all' ? pick(CHAPTER_KEYS) : ch;
    let targetStage = stage;
    if (stage === 's5') {
      const r = Math.random();
      if (r < 0.20) targetStage = 's1';
      else if (r < 0.45) targetStage = 's2';
      else if (r < 0.70) targetStage = 's3';
      else targetStage = 's4';
    }
    if (targetStage === 's1') return genInfBasicMcq(ch);
    if (targetStage === 's2') return genInfHardMcq(ch);
    if (targetStage === 's3') return pick(INF_TRACE_BASIC[targetCh])();
    return pick(INF_TRACE_KILLER[targetCh])();
  }
  window.__testInfinite = (ch, stage) => generateInfiniteQuestion(ch, stage);

  function renderInfinite() {
    document.getElementById('inf-streak').textContent = state.infStreak;
    document.getElementById('inf-total').textContent = state.infTotal;
    currentInfQ = generateInfiniteQuestion(infChapter, infStage);
    infSubmitted = false;
    submitInfMcqFn = null;
    const q = currentInfQ;
    const area = document.getElementById('infinite-question-area');

    if (q.kind === 'mcq') {
      area.innerHTML = `
        <div class="card">
          <div class="q-header">
            <div class="tag-group">
              <span class="tag tag-source">무한 랜덤 실전 문제</span>
              <span class="tag ${q.multi ? 'tag-hot' : 'tag-source'}">${q.multi ? '복수정답 · 모두 고르세요' : '단일 객관식'}</span>
            </div>
            <span class="ans-box-preview">ANS: <span id="inf-ans-prev">_</span></span>
          </div>
          <p class="q-prompt" style="margin-top:6px;">${escapeHtml(q.q)}</p>
          ${q.code ? renderCodeWindow(q.code, 'concept.c') : ''}
          ${q.showAsciiTable ? renderAsciiTableBox() : ''}
          <div class="choice-grid" style="grid-template-columns: 1fr;">
            ${q.choices.map((ch, ci) => `
              <label class="multi-choice-item" data-mi="${ci}">
                <input type="${q.multi ? 'checkbox' : 'radio'}" name="inf-mcq" value="${ci}" />
                <span>${ci + 1}. ${escapeHtml(ch)}</span>
              </label>
            `).join('')}
          </div>
          <div class="answer-actions" style="margin-top:14px;">
            <button class="btn btn-ghost btn-sm" id="btn-inf-new">🎲 새 문제 뽑기</button>
            <button class="btn btn-primary" id="btn-inf-submit">정답 확인하기 (Enter)</button>
          </div>
          <div id="inf-feedback"></div>
        </div>
      `;

      const inputs = area.querySelectorAll('input[name="inf-mcq"]');
      const preview = document.getElementById('inf-ans-prev');
      inputs.forEach(inp => {
        inp.addEventListener('change', () => {
          const picked = [...inputs].filter(x => x.checked).map(x => Number(x.value) + 1);
          preview.textContent = picked.length ? picked.join(', ') : '_';
        });
      });

      document.getElementById('btn-inf-new').addEventListener('click', renderInfinite);

      function submitInfMcq() {
        if (infSubmitted) { renderInfinite(); return; }
        const picked = [...inputs].filter(x => x.checked).map(x => Number(x.value)).sort((a, b) => a - b);
        const expected = [...q.answers].sort((a, b) => a - b);
        const ok = picked.length === expected.length && picked.every((v, i) => v === expected[i]);
        infSubmitted = true;
        state.infTotal++;
        state.infStreak = ok ? state.infStreak + 1 : 0;
        saveState();
        document.getElementById('inf-streak').textContent = state.infStreak;
        document.getElementById('inf-total').textContent = state.infTotal;

        inputs.forEach(inp => { inp.disabled = true; });
        area.querySelectorAll('.multi-choice-item').forEach((lbl, i) => {
          if (expected.includes(i)) lbl.classList.add('is-correct');
          else if (picked.includes(i)) lbl.classList.add('is-wrong');
        });

        document.getElementById('btn-inf-submit').textContent = '다음 랜덤 문제 → (Enter)';
        document.getElementById('inf-feedback').innerHTML = `
          <div class="feedback-box ${ok ? 'correct' : 'wrong'}" style="margin-top:12px;">
            <div class="feedback-title">${ok ? `🎉 정답! (${state.infStreak}연속 정답 중!)` : `❌ 오답! 정답 ANS: ${expected.map(x => x + 1).join(', ')}`}</div>
            <div class="reveal-topic-box">🎯 <strong>출제 유형:</strong> ${escapeHtml(q.tag)} <span class="reveal-source">(${escapeHtml(q.source)})</span></div>
            <div style="font-size:13.5px; margin-top:6px;">${escapeHtml(q.exp)}</div>
          </div>
        `;
      }

      submitInfMcqFn = submitInfMcq;
      document.getElementById('btn-inf-submit').addEventListener('click', submitInfMcq);
      return;
    }

    const isMulti = q.answer.includes('\n');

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
        ${q.showAsciiTable ? renderAsciiTableBox() : ''}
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

  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const infPanel = document.getElementById('tab-infinite');
    if (!infPanel || !infPanel.classList.contains('active')) return;
    if (!modal.classList.contains('hidden')) return;
    if (!currentInfQ || currentInfQ.kind !== 'mcq' || !submitInfMcqFn) return;
    const activeEl = document.activeElement;
    if (activeEl && (activeEl.tagName === 'BUTTON' || activeEl.tagName === 'A')) return;
    e.preventDefault();
    submitInfMcqFn();
  });

  document.querySelectorAll('#infinite-chapter-chips .chip').forEach(c => {
    c.addEventListener('click', () => {
      document.querySelectorAll('#infinite-chapter-chips .chip').forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      infChapter = c.dataset.infCh;
      renderInfinite();
    });
  });

  document.querySelectorAll('#infinite-stage-chips .chip').forEach(c => {
    c.addEventListener('click', () => {
      document.querySelectorAll('#infinite-stage-chips .chip').forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      infStage = c.dataset.infStage;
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

  // ==================== TAB 4: 🎧 음악 워밍업 & ⚡ 1초 컷 스피드 드릴 (유한 세트 + 오답 다시 풀기) ====================
  let spCat = 'warmup_easy';
  let spCombo = 0;
  let spQueue = [];
  let spPos = 0;
  let spSelectedIdx = null;
  let spSubmitted = false;

  function getSpeedAll() {
    return [...(window.MUSIC_WARMUP || []), ...(window.SPEED_DRILL || [])];
  }

  function getSpeedCatLabel(cat) {
    const map = {
      warmup_easy: '🎧 음악 워밍업',
      ch8: '8장 함수',
      ch9: '9장 포인터',
      ch10: '10장 문자열',
      ch11: '11장 구조체·공용체',
      ch12: '12장 파일 입출력',
      ch13: '13장 동적 메모리'
    };
    return map[cat] || cat.toUpperCase();
  }

  function updateSpeedCounts() {
    const wEl = document.getElementById('cnt-sp-warmup');
    const wrEl = document.getElementById('cnt-sp-wrong');
    const allIds = new Set(getSpeedAll().map(x => x.id));
    state.speedWrongIds = state.speedWrongIds.filter(id => allIds.has(id));
    state.speedSolvedIds = state.speedSolvedIds.filter(id => allIds.has(id));
    if (wEl) wEl.textContent = (window.MUSIC_WARMUP || []).length;
    if (wrEl) wrEl.textContent = state.speedWrongIds.length;
  }

  function updateSpeedStats() {
    document.getElementById('speed-combo').textContent = spCombo;
    document.getElementById('speed-best').textContent = state.speedBest;
    const acc = state.speedTotal ? Math.round((state.speedCorrect / state.speedTotal) * 100) : 0;
    document.getElementById('speed-acc').textContent = `${acc}%`;
  }

  function updateSpeedProgress() {
    const lbl = document.getElementById('sp-progress-label');
    const pctEl = document.getElementById('sp-progress-pct');
    const bar = document.getElementById('sp-progress-bar');
    if (!lbl || !pctEl || !bar) return;
    const total = spQueue.length;
    const solvedSet = new Set(state.speedSolvedIds);
    const done = spQueue.filter(q => solvedSet.has(q.id)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    lbl.textContent = `현재 세트 정복: ${done} / ${total} 완료`;
    pctEl.textContent = `${pct}%`;
    bar.style.width = `${pct}%`;
  }

  function buildSpeedQueue(cat, shuffle = false) {
    spCat = cat;
    updateSpeedCounts();
    const all = getSpeedAll();
    const list = cat === 'all'
      ? all
      : (cat === 'wrong'
        ? all.filter(x => state.speedWrongIds.includes(x.id))
        : all.filter(x => x.cat === cat));
    spQueue = shuffle ? [...list].sort(() => Math.random() - 0.5) : [...list];
    spPos = 0;
    spSelectedIdx = null;
    spSubmitted = false;
    renderSpeedQuestion();
  }

  function submitSpeedCurrent() {
    if (spPos >= spQueue.length) return;
    const q = spQueue[spPos];
    if (spSubmitted) {
      spPos++;
      spSelectedIdx = null;
      spSubmitted = false;
      renderSpeedQuestion();
      return;
    }
    const fb = document.getElementById('sp-feedback');
    if (spSelectedIdx === null) {
      if (fb) {
        fb.innerHTML = `<div class="feedback-box wrong" style="margin-top:12px;"><div class="feedback-title">먼저 1~4번 중 하나를 선택한 뒤 Enter를 눌러주세요!</div></div>`;
      }
      return;
    }

    spSubmitted = true;
    const ok = spSelectedIdx === q.ans;
    const stage = document.getElementById('speed-stage');
    stage.querySelectorAll('#sp-choices .choice-btn').forEach((b, i) => {
      b.disabled = true;
      b.classList.remove('selected');
      if (i === q.ans) b.classList.add('correct');
      else if (i === spSelectedIdx) b.classList.add('wrong');
    });

    state.speedTotal++;
    if (ok) {
      state.speedCorrect++;
      spCombo++;
      if (spCombo > state.speedBest) state.speedBest = spCombo;
      if (!state.speedSolvedIds.includes(q.id)) state.speedSolvedIds.push(q.id);
      state.speedWrongIds = state.speedWrongIds.filter(id => id !== q.id);
    } else {
      spCombo = 0;
      if (!state.speedWrongIds.includes(q.id)) state.speedWrongIds.push(q.id);
      if (!state.speedWrongAnswers[q.id]) state.speedWrongAnswers[q.id] = [];
      state.speedWrongAnswers[q.id].push({
        picked: spSelectedIdx,
        text: q.choices[spSelectedIdx],
        at: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
      });
    }
    saveState();
    updateSpeedCounts();
    updateSpeedStats();
    updateSpeedProgress();

    const submitBtn = document.getElementById('btn-sp-submit');
    if (submitBtn) submitBtn.textContent = spPos + 1 >= spQueue.length ? '세트 결과 보기 → (Enter)' : '다음 문제 → (Enter)';

    if (fb) {
      fb.innerHTML = `
        <div class="feedback-box ${ok ? 'correct' : 'wrong'}" style="margin-top:14px;">
          <div class="feedback-title">${ok ? `⚡ 정답! (${spCombo} 콤보!)` : `❌ 오답! 정답은 ${q.ans + 1}번입니다. 오답노트에 저장했습니다.`}</div>
          <div style="font-size:14px;">${escapeHtml(q.exp)}</div>
        </div>
      `;
    }
  }

  function renderSpeedQuestion() {
    updateSpeedCounts();
    updateSpeedStats();
    updateSpeedProgress();
    const stage = document.getElementById('speed-stage');
    if (!stage) return;

    if (spQueue.length === 0) {
      stage.innerHTML = `
        <div class="empty-state">
          <h3>${spCat === 'wrong' ? '🎉 틀린 문제가 0개입니다!' : '표시할 문제가 없습니다.'}</h3>
          <p>${spCat === 'wrong' ? '완벽해요! 다른 카테고리를 풀어보거나 전체 믹스를 돌려보세요.' : '다른 카테고리를 선택해 주세요.'}</p>
        </div>
      `;
      return;
    }

    if (spPos >= spQueue.length) {
      const solvedSet = new Set(state.speedSolvedIds);
      const wrongInSet = spQueue.filter(q => state.speedWrongIds.includes(q.id));
      const doneInSet = spQueue.filter(q => solvedSet.has(q.id)).length;
      stage.innerHTML = `
        <div class="card empty-state" style="text-align:center;">
          <h3>🏁 이 세트(${spQueue.length}문제)를 끝까지 완료했습니다!</h3>
          <p>정복 완료: <strong>${doneInSet} / ${spQueue.length}</strong> · 현재 남은 오답: <strong>${wrongInSet.length}개</strong></p>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:16px;">
            ${wrongInSet.length > 0 ? `<button class="btn btn-danger" id="btn-sp-retry-wrong">🚨 오답만 다시 풀기 (${wrongInSet.length}개)</button>` : ''}
            <button class="btn btn-primary" id="btn-sp-restart">🔄 이 세트 처음부터 다시 풀기</button>
          </div>
        </div>
      `;
      const rwBtn = document.getElementById('btn-sp-retry-wrong');
      if (rwBtn) {
        rwBtn.addEventListener('click', () => {
          document.querySelectorAll('#speed-filters .chip').forEach(x => x.classList.toggle('active', x.dataset.sp === 'wrong'));
          buildSpeedQueue('wrong', false);
        });
      }
      document.getElementById('btn-sp-restart').addEventListener('click', () => buildSpeedQueue(spCat, false));
      return;
    }

    const q = spQueue[spPos];
    const isSolved = state.speedSolvedIds.includes(q.id);
    const isWrong = state.speedWrongIds.includes(q.id);
    const statusBadge = isWrong
      ? '<span class="tag tag-retry">❌ 오답</span>'
      : (isSolved ? '<span class="tag tag-solved">✅ 맞힘</span>' : '<span class="tag tag-source">⬜ 미풀이</span>');
    const prevWrong = state.speedWrongAnswers[q.id];
    const prevWrongHtml = (spCat === 'wrong' && prevWrong && prevWrong.length > 0)
      ? `<div class="solved-record-box" style="margin-bottom:10px;">📝 이전 내 오답: <code>${prevWrong[prevWrong.length - 1].picked + 1}번 (${escapeHtml(prevWrong[prevWrong.length - 1].text)})</code></div>`
      : '';

    stage.innerHTML = `
      <div class="card">
        <div class="q-header">
          <div class="tag-group">
            <span class="tag">${spPos + 1} / ${spQueue.length}</span>
            <span class="tag tag-source">${getSpeedCatLabel(q.cat)}</span>
            ${statusBadge}
          </div>
          <span class="tag tag-source">1~4 선택 · Enter 확정/다음 · ←/→ 이동</span>
        </div>
        ${prevWrongHtml}
        <h3 style="margin:6px 0 14px; font-size:18px;">${escapeHtml(q.q)}</h3>
        <div class="choice-grid" id="sp-choices">
          ${q.choices.map((ch, idx) => `<button class="choice-btn ${spSelectedIdx === idx ? 'selected' : ''}" data-idx="${idx}">${idx + 1}. ${escapeHtml(ch)}</button>`).join('')}
        </div>
        <div class="answer-actions" style="margin-top:16px;">
          <div style="display:flex; gap:8px;">
            <button class="btn btn-ghost btn-sm" id="btn-sp-prev" ${spPos === 0 ? 'disabled' : ''}>← 이전 (←)</button>
            <button class="btn btn-ghost btn-sm" id="btn-sp-skip">건너뛰기 (→)</button>
          </div>
          <button class="btn btn-primary" id="btn-sp-submit">정답 확인하기 (Enter)</button>
        </div>
        <div id="sp-feedback"></div>
      </div>
    `;

    stage.querySelectorAll('#sp-choices .choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (spSubmitted) return;
        spSelectedIdx = Number(btn.dataset.idx);
        stage.querySelectorAll('#sp-choices .choice-btn').forEach((b, i) => {
          b.classList.toggle('selected', i === spSelectedIdx);
        });
      });
    });

    document.getElementById('btn-sp-prev').addEventListener('click', () => {
      if (spPos > 0) {
        spPos--;
        spSelectedIdx = null;
        spSubmitted = false;
        renderSpeedQuestion();
      }
    });
    document.getElementById('btn-sp-skip').addEventListener('click', () => {
      if (spPos < spQueue.length) {
        spPos++;
        spSelectedIdx = null;
        spSubmitted = false;
        renderSpeedQuestion();
      }
    });
    document.getElementById('btn-sp-submit').addEventListener('click', submitSpeedCurrent);
  }

  // 음악 워밍업 / 스피드 드릴 키보드 단축키 (1~4 선택, Enter 확정/다음, ←/→ 이전·건너뛰기)
  document.addEventListener('keydown', e => {
    const spPanel = document.getElementById('tab-speed');
    if (!spPanel || !spPanel.classList.contains('active')) return;
    if (!modal.classList.contains('hidden')) return;
    if (spPos >= spQueue.length) return;

    if (!spSubmitted && ['1', '2', '3', '4'].includes(e.key)) {
      const idx = Number(e.key) - 1;
      const btn = spPanel.querySelector(`#sp-choices .choice-btn[data-idx="${idx}"]`);
      if (btn) btn.click();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (spPos > 0) {
        spPos--;
        spSelectedIdx = null;
        spSubmitted = false;
        renderSpeedQuestion();
      }
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (spPos < spQueue.length) {
        spPos++;
        spSelectedIdx = null;
        spSubmitted = false;
        renderSpeedQuestion();
      }
    } else if (e.key === 'Enter') {
      const activeEl = document.activeElement;
      if (activeEl && (activeEl.id === 'btn-sp-prev' || activeEl.id === 'btn-sp-skip' || activeEl.id === 'btn-cheatsheet' || activeEl.id === 'btn-reset' || activeEl.id === 'btn-theme')) return;
      e.preventDefault();
      submitSpeedCurrent();
    }
  });

  document.querySelectorAll('#speed-filters .chip').forEach(c => {
    c.addEventListener('click', () => {
      document.querySelectorAll('#speed-filters .chip').forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      buildSpeedQueue(c.dataset.sp, false);
    });
  });

  const spJumpBtn = document.getElementById('btn-sp-jump-unsolved');
  if (spJumpBtn) {
    spJumpBtn.addEventListener('click', () => {
      const solvedSet = new Set(state.speedSolvedIds);
      const idx = spQueue.findIndex(q => !solvedSet.has(q.id));
      if (idx !== -1) {
        spPos = idx;
        spSelectedIdx = null;
        spSubmitted = false;
        renderSpeedQuestion();
      } else if (spQueue.length > 0) {
        spPos = spQueue.length;
        renderSpeedQuestion();
      }
    });
  }

  const spShuffleBtn = document.getElementById('btn-sp-shuffle');
  if (spShuffleBtn) {
    spShuffleBtn.addEventListener('click', () => buildSpeedQueue(spCat, true));
  }

  // ==================== TAB 0: 🎯 D-1 최종 족보 & 35문제 모의고사 ====================
  let d1View = 'plan';
  let mockTimerHandle = null;
  let mockSecondsLeft = 3600;
  let mockSubmitted = false;
  let mockAnswers = {};

  function stopMockTimer() {
    if (mockTimerHandle) {
      clearInterval(mockTimerHandle);
      mockTimerHandle = null;
    }
  }

  function formatMMSS(sec) {
    const s = Math.max(0, sec);
    const m = String(Math.floor(s / 60)).padStart(2, '0');
    const r = String(s % 60).padStart(2, '0');
    return `${m}:${r}`;
  }

  function jumpToTab(tabName) {
    const btn = document.querySelector(`.tab-btn[data-tab="${tabName}"]`);
    if (btn) btn.click();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderD1Plan() {
    const stage = document.getElementById('d1-stage');
    const killerCount = (window.PROFESSOR_HINTS || []).length;
    const bestText = state.mockBest !== null ? `최고 ${state.mockBest}/40점` : '미응시';
    stage.innerHTML = `
      <div class="d1-hero">
        <h2>🎯 기말고사 8~13장 A 역전 작전실 (40점 만점)</h2>
        <p>중간고사 <strong>24/35</strong>(분포 25%=23 · 중앙값=27 · 평균=26.4 · 75%=31) · 퀴즈 1~5 <strong>전부 10/10</strong>! 재수강 비율이 높아 기말(가중치 <strong>29.63%</strong>, 40점 만점)에서 <strong>36~40점</strong>을 노립니다.</p>
        <div class="d1-hero-meta">
          <span class="d1-pill">총 40문제 / 40점 (60분)</span>
          <span class="d1-pill">목표: 36점+ (A 역전권)</span>
          <span class="d1-pill">최대 승부처: 9장 포인터</span>
          <span class="d1-pill">모의고사 기록: ${bestText}</span>
        </div>
      </div>

      <div class="d1-grid">
        <div class="d1-step-card">
          <h4>1단계 · 🎧 음악 들으며 워밍업 (${(window.MUSIC_WARMUP || []).length}제)</h4>
          <p>기말은 벼락치기가 안 통합니다! 매일 가볍게 5분씩 1~4 + Enter로 8~13장 기본 용어를 자동반사화하세요.</p>
          <button class="btn btn-primary btn-sm" id="d1-go-warmup">🎧 음악 워밍업 시작</button>
        </div>
        <div class="d1-step-card">
          <h4>2단계 · ☑️ 5지선다 핵심 객관식 (26제)</h4>
          <p>전 문항 5지선다 통일 + "모두 고르세요" 7제 포함! 연쇄 나머지(<code>%A%B+C</code>), 배열 매개변수 <code>sizeof</code> 퇴화, <code>struct/union/enum</code>, 패딩을 점검합니다.</p>
          <button class="btn btn-primary btn-sm" id="d1-go-mcq">☑️ 객관식 26제 풀기</button>
        </div>
        <div class="d1-step-card">
          <h4>3단계 · 💣 고난도 킬러 출력 훈련 (${killerCount}제)</h4>
          <p><code>static</code> shadowing, 재귀 전/후 출력, <strong>포인터 4대 천왕</strong>, 반쪽 swap, <code>p[-1]</code>, 중간 <code>'\\0'</code> 절단, <code>fseek</code> 덮어쓰기, 패딩까지 MSVC 검증 완료!</p>
          <button class="btn btn-primary btn-sm" id="d1-go-prof">💣 킬러 ${killerCount}제 풀기</button>
        </div>
        <div class="d1-step-card">
          <h4>4단계 · ⏱️ 실전 40문제 모의고사 (60분)</h4>
          <p>버튼을 누를 때마다 숫자·선지·순서·객관식/출력 비율이 완전히 바뀌는 동적 40문제 모의고사! 모든 객관식 5지선다 통일.</p>
          <button class="btn btn-danger btn-sm" id="d1-go-mock">⏱️ 40제 모의고사 시작</button>
        </div>
        <div class="d1-step-card">
          <h4>5단계 · 🚨 오답 0개 + 무한 랜덤 양치기</h4>
          <p>9장 포인터와 낯선 변형(연쇄 나머지 등)에 익숙해질 때까지 오답 리포트를 반복 복습하세요.</p>
          <button class="btn btn-secondary btn-sm" id="d1-go-wrong">🚨 오답만 다시 풀기 (${state.wrongIds.length})</button>
        </div>
        <div class="d1-step-card">
          <h4>보너스 · 📖 8~13장 개념서 (${(window.STUDY_GUIDE || []).length}장)</h4>
          <p>포인터가 막힐 때마다 일상 비유 + 실제 C 코드 + 실행 결과로 눈으로 1분씩 읽고 오세요.</p>
          <button class="btn btn-secondary btn-sm" id="d1-go-guide">📖 9장 포인터 개념서</button>
        </div>
        <div class="d1-step-card">
          <h4>데일리 · 📅 장별 1~5단계 마스터 (8~13장)</h4>
          <p>매일 그날 배운 장만 골라 개념서·워밍업·객관식·출력·무한 1~5단계를 한 번에 반복해 100점을 완성하세요.</p>
          <button class="btn btn-primary btn-sm" id="d1-go-chapter">📅 장별 데일리 탭 열기</button>
          <div class="chapter-quick-btns">
            <button class="chapter-mini-btn" data-jump-ch="ch8">8장</button>
            <button class="chapter-mini-btn" data-jump-ch="ch9">9장</button>
            <button class="chapter-mini-btn" data-jump-ch="ch10">10장</button>
            <button class="chapter-mini-btn" data-jump-ch="ch11">11장</button>
            <button class="chapter-mini-btn" data-jump-ch="ch12">12장</button>
            <button class="chapter-mini-btn" data-jump-ch="ch13">13장</button>
          </div>
        </div>
      </div>

      <div class="d1-rules-card">
        <h3>⚠️ 중간고사 복기 교훈 &amp; 기말고사 철칙</h3>
        <ul>
          <li><strong>강의자료 밖 변형 대비:</strong> 중간고사에서 <code>%8%5+3</code> 범위가 출제됐듯, 숫자만 외우지 말고 <strong>원리와 공식</strong>(예: <code>C ~ C + min(A,B) - 1</code>)으로 익힙니다.</li>
          <li><strong>9장 포인터가 핵심 분기점:</strong> <code>*p++</code>, <code>(*p)++</code>, <code>*++p</code>, <code>++*p</code> 4대 천왕과 <code>sizeof(*p)</code> 주소 이동 폭을 손으로 100% 추적할 수 있어야 합니다.</li>
          <li><strong>10장 문자열 주의:</strong> <code>strlen</code>(<code>'\\0'</code> 제외) vs <code>sizeof</code>(<code>'\\0'</code> 포함), <code>strcmp</code> 같을 때 <code>0</code>(거짓), <code>s[]</code> vs <code>*p</code> 차이를 반드시 구분!</li>
          <li><strong>11~13장 암기 포인트:</strong> <code>p2 = p1</code>(O) vs <code>p1 == p2</code>(X), <code>p-&gt;x == (*p).x</code>, <code>fgetc</code> 반환형 <code>int</code>, <code>calloc</code> 0 초기화, 구조체 패딩(<code>100+4+8=112</code>)!</li>
          <li><strong>교수님 출제 성향 추론 킬러 5종 반영:</strong> 배열 매개변수 <code>sizeof</code> 포인터 퇴화(<code>20 1</code>), 포인터 루프 마지막 콤마(<code>10,20,30,40,</code>), 재귀+<code>static</code> 결합, <code>puts</code>/<code>fputs</code> 줄바꿈 차이, 2차원 문자열 <code>sizeof</code> vs <code>strlen</code>!</li>
          <li><strong>시험지 작성 원칙:</strong> 객관식은 <code>ANS</code> 칸에 번호 기재, <code>printf</code> 큰따옴표 안 문자(콤마·공백·줄바꿈) 그대로 작성!</li>
        </ul>
      </div>
    `;

    document.getElementById('d1-go-warmup').addEventListener('click', () => {
      jumpToTab('speed');
      const c = document.querySelector('#speed-filters .chip[data-sp="warmup_easy"]');
      if (c) c.click();
    });
    document.getElementById('d1-go-mcq').addEventListener('click', () => switchD1View('mcq'));
    document.getElementById('d1-go-prof').addEventListener('click', () => {
      jumpToTab('trace');
      const c = document.querySelector('#trace-filters .chip[data-cat="killer"]');
      if (c) c.click();
    });
    document.getElementById('d1-go-mock').addEventListener('click', () => switchD1View('mock'));
    document.getElementById('d1-go-wrong').addEventListener('click', () => {
      jumpToTab('trace');
      const c = document.querySelector('#trace-filters .chip[data-cat="wrong"]');
      if (c) c.click();
    });
    document.getElementById('d1-go-guide').addEventListener('click', () => {
      jumpToTab('guide');
      const c = document.querySelector('#guide-filters .chip[data-ch="ch9"]');
      if (c) c.click();
    });
    document.getElementById('d1-go-chapter').addEventListener('click', () => {
      jumpToTab('chapter');
      renderChapterDaily(activeDailyCh);
    });
    stage.querySelectorAll('.chapter-mini-btn[data-jump-ch]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ch = btn.dataset.jumpCh;
        jumpToTab('chapter');
        renderChapterDaily(ch);
      });
    });
  }

  // ==================== TAB: 📅 장별 데일리 학습 (8~13장 개별 탭 + 1~5단계) ====================
  let activeDailyCh = 'ch8';
  let chMcqFilter = 'all';
  let chMcqQueue = [];
  let chMcqPos = 0;
  let chMcqSubmitted = false;
  let chMcqOpen = false;
  let submitChMcqFn = null;

  function openInfinitePreset(ch, stage) {
    infChapter = ch;
    infStage = stage;
    document.querySelectorAll('#infinite-chapter-chips .chip').forEach(x => {
      x.classList.toggle('active', x.dataset.infCh === ch);
    });
    document.querySelectorAll('#infinite-stage-chips .chip').forEach(x => {
      x.classList.toggle('active', x.dataset.infStage === stage);
    });
    jumpToTab('infinite');
    renderInfinite();
  }

  function renderChapterInlineMcq() {
    submitChMcqFn = null;
    const box = document.getElementById('chapter-inline-mcq');
    if (!box) return;
    if (!chMcqOpen) { box.innerHTML = ''; return; }

    const allChMcq = (window.PROFESSOR_MCQ || []).filter(m => m.ch === activeDailyCh);
    const solvedSet = new Set(state.profMcqSolved || []);
    const wrongSet = new Set(state.profMcqWrongIds || []);
    const wrongCount = allChMcq.filter(m => wrongSet.has(m.id)).length;
    const doneInSet = chMcqQueue.filter(m => solvedSet.has(m.id)).length;
    const pct = chMcqQueue.length ? Math.round((doneInSet / chMcqQueue.length) * 100) : 0;

    const head = `
      <div class="filter-wrap" style="margin:12px 0 8px;">
        <div class="filter-chips" id="ch-mcq-chips">
          <button class="chip ${chMcqFilter === 'all' ? 'active' : ''}" data-chmcqf="all">☑️ 전체 (${allChMcq.length})</button>
          <button class="chip ${chMcqFilter === 'wrong' ? 'active' : ''}" data-chmcqf="wrong">🚨 오답만 (${wrongCount})</button>
        </div>
        <button class="btn btn-ghost btn-sm" id="btn-ch-mcq-close">✕ 접기</button>
      </div>
      <div class="progress-meta"><span>진행률: ${doneInSet} / ${chMcqQueue.length} 완료</span><span class="progress-pct">${pct}%</span></div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    `;

    const bindHead = () => {
      box.querySelectorAll('#ch-mcq-chips .chip').forEach(c => {
        c.addEventListener('click', () => {
          chMcqFilter = c.dataset.chmcqf;
          chMcqQueue = chMcqFilter === 'wrong' ? allChMcq.filter(m => (state.profMcqWrongIds || []).includes(m.id)) : [...allChMcq];
          chMcqPos = 0;
          chMcqSubmitted = false;
          renderChapterInlineMcq();
        });
      });
      const closeBtn = document.getElementById('btn-ch-mcq-close');
      if (closeBtn) closeBtn.addEventListener('click', () => { chMcqOpen = false; renderChapterInlineMcq(); });
    };

    if (chMcqQueue.length === 0) {
      box.innerHTML = head + `<div class="card empty-state" style="text-align:center;"><h3>🎉 이 장의 틀린 객관식이 0개입니다!</h3></div>`;
      bindHead();
      return;
    }

    if (chMcqPos >= chMcqQueue.length) {
      const remWrong = chMcqQueue.filter(m => (state.profMcqWrongIds || []).includes(m.id));
      box.innerHTML = head + `
        <div class="card empty-state" style="text-align:center;">
          <h3>🏁 ${escapeHtml(CHAPTER_META[activeDailyCh].label)} 객관식 완료!</h3>
          <p>정복: <strong>${doneInSet} / ${chMcqQueue.length}</strong> · 남은 오답: <strong>${remWrong.length}개</strong></p>
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin-top:12px;">
            ${remWrong.length > 0 ? `<button class="btn btn-danger btn-sm" id="btn-ch-mcq-rw">🚨 오답만 다시 풀기 (${remWrong.length})</button>` : ''}
            <button class="btn btn-primary btn-sm" id="btn-ch-mcq-re">🔄 처음부터 다시</button>
          </div>
        </div>
      `;
      bindHead();
      const rw = document.getElementById('btn-ch-mcq-rw');
      if (rw) rw.addEventListener('click', () => { chMcqFilter = 'wrong'; chMcqQueue = remWrong; chMcqPos = 0; chMcqSubmitted = false; renderChapterInlineMcq(); });
      document.getElementById('btn-ch-mcq-re').addEventListener('click', () => { chMcqPos = 0; chMcqSubmitted = false; renderChapterInlineMcq(); });
      return;
    }

    const m = chMcqQueue[chMcqPos];
    const badge = wrongSet.has(m.id) ? '<span class="tag tag-retry">❌ 오답</span>' : (solvedSet.has(m.id) ? '<span class="tag tag-solved">✅ 맞힘</span>' : '<span class="tag tag-source">⬜ 미풀이</span>');
    box.innerHTML = head + `
      <div class="mock-q-card">
        <div class="q-header">
          <div class="tag-group">
            <span class="tag">${chMcqPos + 1} / ${chMcqQueue.length}</span>
            <span class="tag ${m.multi ? 'tag-hot' : 'tag-source'}">${m.multi ? '복수정답 · 모두 고르세요' : '5지선다 객관식'}</span>
            ${badge}
          </div>
          <span class="ans-box-preview">ANS: <span id="ch-mcq-prev">_</span></span>
        </div>
        <p class="q-prompt" style="margin-top:6px;">${escapeHtml(m.q)}</p>
        ${m.code ? renderCodeWindow(m.code, `${m.id}.c`) : ''}
        ${m.showAsciiTable ? renderAsciiTableBox() : ''}
        <div class="choice-grid" style="grid-template-columns: 1fr;">
          ${m.choices.map((ch, ci) => `
            <label class="multi-choice-item">
              <input type="${m.multi ? 'checkbox' : 'radio'}" name="ch-mcq-cur" value="${ci}" />
              <span>${ci + 1}. ${escapeHtml(ch)}</span>
            </label>
          `).join('')}
        </div>
        <div class="answer-actions" style="margin-top:14px;">
          <div style="display:flex; gap:8px;">
            <button class="btn btn-ghost btn-sm" id="btn-ch-mcq-prev" ${chMcqPos === 0 ? 'disabled' : ''}>← 이전 (←)</button>
            <button class="btn btn-ghost btn-sm" id="btn-ch-mcq-skip">건너뛰기 (→)</button>
          </div>
          <button class="btn btn-primary" id="btn-ch-mcq-submit">정답 확인하기 (Enter)</button>
        </div>
        <div id="ch-mcq-fb"></div>
      </div>
    `;
    bindHead();

    const inputs = box.querySelectorAll('input[name="ch-mcq-cur"]');
    const prevEl = document.getElementById('ch-mcq-prev');
    inputs.forEach(inp => inp.addEventListener('change', () => {
      const picked = [...inputs].filter(x => x.checked).map(x => Number(x.value) + 1);
      prevEl.textContent = picked.length ? picked.join(', ') : '_';
    }));
    document.getElementById('btn-ch-mcq-prev').addEventListener('click', () => { if (chMcqPos > 0) { chMcqPos--; chMcqSubmitted = false; renderChapterInlineMcq(); } });
    document.getElementById('btn-ch-mcq-skip').addEventListener('click', () => { if (chMcqPos < chMcqQueue.length) { chMcqPos++; chMcqSubmitted = false; renderChapterInlineMcq(); } });

    const doSubmit = () => {
      if (chMcqSubmitted) { chMcqPos++; chMcqSubmitted = false; renderChapterInlineMcq(); return; }
      const picked = [...inputs].filter(x => x.checked).map(x => Number(x.value)).sort((a, b) => a - b);
      const fb = document.getElementById('ch-mcq-fb');
      if (!picked.length) { fb.innerHTML = `<div class="feedback-box wrong" style="margin-top:10px;"><div class="feedback-title">먼저 보기를 선택한 뒤 Enter를 눌러주세요!</div></div>`; return; }
      chMcqSubmitted = true;
      const expected = [...m.answers].sort((a, b) => a - b);
      const ok = picked.length === expected.length && picked.every((v, i) => v === expected[i]);
      inputs.forEach(i => { i.disabled = true; });
      box.querySelectorAll('.multi-choice-item').forEach((lbl, i) => {
        if (expected.includes(i)) lbl.classList.add('is-correct');
        else if (picked.includes(i)) lbl.classList.add('is-wrong');
      });
      if (ok) {
        if (!state.profMcqSolved.includes(m.id)) state.profMcqSolved.push(m.id);
        state.profMcqWrongIds = state.profMcqWrongIds.filter(id => id !== m.id);
      } else {
        if (!state.profMcqWrongIds.includes(m.id)) state.profMcqWrongIds.push(m.id);
      }
      saveState();
      document.getElementById('btn-ch-mcq-submit').textContent = chMcqPos + 1 >= chMcqQueue.length ? '결과 보기 → (Enter)' : '다음 문제 → (Enter)';
      fb.innerHTML = `<div class="feedback-box ${ok ? 'correct' : 'wrong'}" style="margin-top:10px;"><div class="feedback-title">${ok ? '🎉 정확해요!' : `❌ 오답! 정답 ANS: ${expected.map(x => x + 1).join(', ')}`}</div><div style="font-size:13px;">${escapeHtml(m.exp)}</div></div>`;
    };
    submitChMcqFn = doSubmit;
    document.getElementById('btn-ch-mcq-submit').addEventListener('click', doSubmit);
  }

  document.addEventListener('keydown', e => {
    const chPanel = document.getElementById('tab-chapter');
    if (!chPanel || !chPanel.classList.contains('active') || !chMcqOpen) return;
    if (!modal.classList.contains('hidden')) return;
    if (chMcqPos >= chMcqQueue.length) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); if (chMcqPos > 0) { chMcqPos--; chMcqSubmitted = false; renderChapterInlineMcq(); } }
    else if (e.key === 'ArrowRight') { e.preventDefault(); if (chMcqPos < chMcqQueue.length) { chMcqPos++; chMcqSubmitted = false; renderChapterInlineMcq(); } }
    else if (e.key === 'Enter' && submitChMcqFn) {
      const ae = document.activeElement;
      if (ae && (ae.tagName === 'BUTTON' || ae.tagName === 'A')) return;
      e.preventDefault();
      submitChMcqFn();
    }
  });

  function renderChapterDaily(ch) {
    if (!CHAPTER_META[ch]) ch = 'ch8';
    if (activeDailyCh !== ch) { chMcqOpen = false; chMcqFilter = 'all'; }
    activeDailyCh = ch;
    document.querySelectorAll('#chapter-chips .chip').forEach(c => {
      c.classList.toggle('active', c.dataset.chapter === ch);
    });

    const meta = CHAPTER_META[ch];
    const guides = (window.STUDY_GUIDE || []).filter(g => g.ch === ch);
    const guideDone = guides.filter(g => state.guideRead.includes(g.id)).length;
    const fcs = (window.FLASHCARDS || []).filter(f => f.cat === ch);
    const fcDone = fcs.filter(f => state.fcMastered.includes(f.id)).length;
    const spItems = (window.SPEED_DRILL || []).filter(s => s.cat === ch);
    const wuItems = (window.MUSIC_WARMUP || []).filter(w => w.ch === ch);
    const spDone = spItems.filter(s => state.speedSolvedIds.includes(s.id)).length;
    const mcqs = (window.PROFESSOR_MCQ || []).filter(m => m.ch === ch);
    const mcqDone = mcqs.filter(m => (state.profMcqSolved || []).includes(m.id)).length;
    const traces = getAllQuestions().filter(q => q.cats.includes(ch));
    const traceDone = traces.filter(q => state.solvedIds.includes(q.id)).length;

    const stage = document.getElementById('chapter-stage');
    if (!stage) return;
    stage.innerHTML = `
      <div class="chapter-hero">
        <div>
          <h2>📅 ${escapeHtml(meta.label)} — 오늘의 100점 데일리 코스</h2>
          <p>${escapeHtml(meta.desc)}</p>
          <div class="chapter-hero-stats">
            <span class="d1-pill">개념서 ${guideDone}/${guides.length}</span>
            <span class="d1-pill">암기카드 ${fcDone}/${fcs.length}</span>
            <span class="d1-pill">스피드 ${spDone}/${spItems.length}</span>
            <span class="d1-pill">객관식 ${mcqDone}/${mcqs.length}</span>
            <span class="d1-pill">출력예측 ${traceDone}/${traces.length}</span>
          </div>
        </div>
        <button class="btn btn-warning btn-sm" id="ch-open-cs">📋 ${escapeHtml(meta.label)} 치트시트</button>
      </div>

      <div class="chapter-steps-grid">
        <div class="d1-step-card">
          <h4>1단계 · 📖 개념서 &amp; 📋 1분 치트시트</h4>
          <p>오늘 배운 핵심 비유, 실제 C 코드, 실행 결과를 눈으로 먼저 익히고 시작하세요. (${guideDone}/${guides.length} 완료)</p>
          <div class="chapter-quick-btns">
            <button class="btn btn-primary btn-sm" id="ch-go-guide">📖 이 장 개념서</button>
            <button class="btn btn-secondary btn-sm" id="ch-go-cs">📋 치트시트</button>
          </div>
        </div>
        <div class="d1-step-card">
          <h4>2단계 · 🎧 워밍업·스피드 &amp; 🔁 암기카드</h4>
          <p>스피드 4지선다 ${spItems.length}제(워밍업 ${wuItems.length}제 포함) + 암기카드 ${fcs.length}장으로 용어를 자동반사화하세요.</p>
          <div class="chapter-quick-btns">
            <button class="btn btn-primary btn-sm" id="ch-go-speed">⚡ 스피드 드릴</button>
            <button class="btn btn-secondary btn-sm" id="ch-go-fc">🔁 암기카드 (${fcDone}/${fcs.length})</button>
          </div>
        </div>
        <div class="d1-step-card">
          <h4>3단계 · ☑️ 이 장 5지선다 객관식 (${mcqs.length}제)</h4>
          <p>5지선다·"모두 고르세요"를 이 자리에서 바로 풀고 오답만 골라 다시 복습합니다. (${mcqDone}/${mcqs.length} 정복)</p>
          <button class="btn btn-primary btn-sm" id="ch-open-mcq">☑️ 여기서 바로 풀기</button>
        </div>
        <div class="d1-step-card">
          <h4>4단계 · 🖥️ 이 장 출력값 예측 (${traces.length}제)</h4>
          <p>MSVC 검증된 ${escapeHtml(meta.label)} C 코드를 손으로 추적하며 콘솔 출력을 정확히 맞혀보세요. (${traceDone}/${traces.length} 정복)</p>
          <button class="btn btn-danger btn-sm" id="ch-go-trace">🖥️ 출력값 예측 시작</button>
        </div>
        <div class="d1-step-card">
          <h4>5단계 · ♾️ 이 장 무한 랜덤 양치기 (1~5단계)</h4>
          <p>숫자와 선지가 계속 바뀌는 ${escapeHtml(meta.label)} 전용 무한 드릴! 원하는 단계를 눌러 바로 반복하세요.</p>
          <div class="chapter-quick-btns">
            <button class="chapter-mini-btn" data-inf-st="s1">1단계 기초</button>
            <button class="chapter-mini-btn" data-inf-st="s2">2단계 객관식</button>
            <button class="chapter-mini-btn" data-inf-st="s3">3단계 기본출력</button>
            <button class="chapter-mini-btn" data-inf-st="s4">4단계 킬러</button>
            <button class="chapter-mini-btn" data-inf-st="s5">5단계 올인원</button>
          </div>
        </div>
      </div>
      <div id="chapter-inline-mcq" class="chapter-inline-mcq"></div>
    `;

    const openCs = () => { modal.classList.remove('hidden'); renderCheatsheet(ch); };
    document.getElementById('ch-open-cs').addEventListener('click', openCs);
    document.getElementById('ch-go-cs').addEventListener('click', openCs);
    document.getElementById('ch-go-guide').addEventListener('click', () => {
      jumpToTab('guide');
      const c = document.querySelector(`#guide-filters .chip[data-ch="${ch}"]`);
      if (c) c.click();
    });
    document.getElementById('ch-go-speed').addEventListener('click', () => {
      jumpToTab('speed');
      const c = document.querySelector(`#speed-filters .chip[data-sp="${ch}"]`);
      if (c) c.click();
    });
    document.getElementById('ch-go-fc').addEventListener('click', () => {
      jumpToTab('flashcard');
      const c = document.querySelector(`#fc-filters .chip[data-fc="${ch}"]`);
      if (c) c.click();
    });
    document.getElementById('ch-go-trace').addEventListener('click', () => {
      jumpToTab('trace');
      const c = document.querySelector(`#trace-filters .chip[data-cat="${ch}"]`);
      if (c) c.click();
    });
    document.getElementById('ch-open-mcq').addEventListener('click', () => {
      chMcqOpen = true;
      chMcqFilter = 'all';
      chMcqQueue = [...mcqs];
      chMcqPos = 0;
      chMcqSubmitted = false;
      renderChapterInlineMcq();
      document.getElementById('chapter-inline-mcq')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    stage.querySelectorAll('.chapter-mini-btn[data-inf-st]').forEach(btn => {
      btn.addEventListener('click', () => openInfinitePreset(ch, btn.dataset.infSt));
    });

    if (chMcqOpen) renderChapterInlineMcq();
  }

  document.querySelectorAll('#chapter-chips .chip').forEach(c => {
    c.addEventListener('click', () => renderChapterDaily(c.dataset.chapter));
  });

  // 확정 객관식 유한 1문제씩 풀이 + 오답만 다시 풀기 + ←/→/Enter 키보드 지원
  let mcqFilter = 'all';
  let mcqQueue = [];
  let mcqPos = 0;
  let mcqSubmitted = false;
  let submitD1McqFn = null;

  function buildMcqQueue(filter) {
    mcqFilter = filter;
    const all = window.PROFESSOR_MCQ || [];
    const validIds = new Set(all.map(x => x.id));
    state.profMcqWrongIds = (state.profMcqWrongIds || []).filter(id => validIds.has(id));
    mcqQueue = filter === 'wrong'
      ? all.filter(x => state.profMcqWrongIds.includes(x.id))
      : [...all];
    mcqPos = 0;
    mcqSubmitted = false;
    renderD1McqCard();
  }

  function renderD1Mcq() {
    buildMcqQueue(mcqFilter);
  }

  function renderD1McqCard() {
    submitD1McqFn = null;
    const stage = document.getElementById('d1-stage');
    const all = window.PROFESSOR_MCQ || [];
    const solvedSet = new Set(state.profMcqSolved || []);
    const wrongCount = (state.profMcqWrongIds || []).length;
    const doneInSet = mcqQueue.filter(m => solvedSet.has(m.id)).length;
    const pct = mcqQueue.length ? Math.round((doneInSet / mcqQueue.length) * 100) : 0;

    const headerHtml = `
      <div class="filter-wrap" style="margin-bottom:10px;">
        <div class="filter-chips" id="mcq-mode-chips">
          <button class="chip ${mcqFilter === 'all' ? 'active' : ''}" data-mcqf="all">☑️ 전체 객관식 (${all.length})</button>
          <button class="chip ${mcqFilter === 'wrong' ? 'active' : ''}" data-mcqf="wrong">🚨 오답만 다시 풀기 (${wrongCount})</button>
        </div>
        <div class="trace-sub-controls">
          <span class="stat-chip">정복 <strong>${solvedSet.size}/${all.length}</strong></span>
        </div>
      </div>
      <div class="progress-meta">
        <span>진행률: ${doneInSet} / ${mcqQueue.length} 완료</span>
        <span class="progress-pct">${pct}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
    `;

    if (mcqQueue.length === 0) {
      stage.innerHTML = headerHtml + `
        <div class="card empty-state" style="text-align:center;">
          <h3>🎉 틀린 객관식 문제가 0개입니다!</h3>
          <p>모든 확정 객관식을 완벽히 정복했습니다!</p>
        </div>
      `;
      stage.querySelectorAll('#mcq-mode-chips .chip').forEach(c => {
        c.addEventListener('click', () => buildMcqQueue(c.dataset.mcqf));
      });
      return;
    }

    if (mcqPos >= mcqQueue.length) {
      const wrongInSet = mcqQueue.filter(m => state.profMcqWrongIds.includes(m.id));
      stage.innerHTML = headerHtml + `
        <div class="card empty-state" style="text-align:center;">
          <h3>🏁 확정 객관식(${mcqQueue.length}제)을 끝까지 완료했습니다!</h3>
          <p>정복 완료: <strong>${doneInSet} / ${mcqQueue.length}</strong> · 남은 오답: <strong>${wrongInSet.length}개</strong></p>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:16px;">
            ${wrongInSet.length > 0 ? `<button class="btn btn-danger" id="btn-mcq-retry-wrong">🚨 오답만 다시 풀기 (${wrongInSet.length}개)</button>` : ''}
            <button class="btn btn-primary" id="btn-mcq-restart">🔄 처음부터 다시 풀기</button>
          </div>
        </div>
      `;
      stage.querySelectorAll('#mcq-mode-chips .chip').forEach(c => {
        c.addEventListener('click', () => buildMcqQueue(c.dataset.mcqf));
      });
      const rw = document.getElementById('btn-mcq-retry-wrong');
      if (rw) rw.addEventListener('click', () => buildMcqQueue('wrong'));
      document.getElementById('btn-mcq-restart').addEventListener('click', () => buildMcqQueue(mcqFilter));
      return;
    }

    const m = mcqQueue[mcqPos];
    const statusBadge = state.profMcqWrongIds.includes(m.id)
      ? '<span class="tag tag-retry">❌ 오답</span>'
      : (solvedSet.has(m.id) ? '<span class="tag tag-solved">✅ 맞힘</span>' : '<span class="tag tag-source">⬜ 미풀이</span>');

    stage.innerHTML = headerHtml + `
      <div class="mock-q-card" data-mcq-id="${m.id}">
        <div class="q-header">
          <div class="tag-group">
            <span class="tag">${mcqPos + 1} / ${mcqQueue.length}</span>
            <span class="tag ${m.multi ? 'tag-hot' : 'tag-source'}">${m.multi ? '복수정답 · 모두 고르세요' : '단일 객관식'}</span>
            ${statusBadge}
          </div>
          <span class="ans-box-preview">ANS: <span id="mcq-ans-preview">_</span></span>
        </div>
        <p class="q-prompt" style="margin-top:6px;">${escapeHtml(m.q)}</p>
        ${m.code ? renderCodeWindow(m.code, `${m.id}.c`) : ''}
        ${m.showAsciiTable ? renderAsciiTableBox() : ''}
        <div class="choice-grid" style="grid-template-columns: 1fr;">
          ${m.choices.map((ch, ci) => `
            <label class="multi-choice-item" data-mi="${ci}">
              <input type="${m.multi ? 'checkbox' : 'radio'}" name="mcq-cur" value="${ci}" />
              <span>${ci + 1}. ${escapeHtml(ch)}</span>
            </label>
          `).join('')}
        </div>
        <div class="answer-actions" style="margin-top:14px;">
          <div style="display:flex; gap:8px;">
            <button class="btn btn-ghost btn-sm" id="btn-mcq-prev" ${mcqPos === 0 ? 'disabled' : ''}>← 이전 (←)</button>
            <button class="btn btn-ghost btn-sm" id="btn-mcq-skip">건너뛰기 (→)</button>
          </div>
          <button class="btn btn-primary" id="btn-mcq-submit">정답 확인하기 (Enter)</button>
        </div>
        <div id="mcq-fb"></div>
      </div>
    `;

    stage.querySelectorAll('#mcq-mode-chips .chip').forEach(c => {
      c.addEventListener('click', () => buildMcqQueue(c.dataset.mcqf));
    });

    const inputs = stage.querySelectorAll('input[name="mcq-cur"]');
    const preview = document.getElementById('mcq-ans-preview');
    inputs.forEach(inp => {
      inp.addEventListener('change', () => {
        const picked = [...inputs].filter(x => x.checked).map(x => Number(x.value) + 1);
        preview.textContent = picked.length ? picked.join(', ') : '_';
      });
    });

    document.getElementById('btn-mcq-prev').addEventListener('click', () => {
      if (mcqPos > 0) { mcqPos--; mcqSubmitted = false; renderD1McqCard(); }
    });
    document.getElementById('btn-mcq-skip').addEventListener('click', () => {
      if (mcqPos < mcqQueue.length) { mcqPos++; mcqSubmitted = false; renderD1McqCard(); }
    });

    function submitMcq() {
      if (mcqSubmitted) {
        mcqPos++;
        mcqSubmitted = false;
        renderD1McqCard();
        return;
      }
      const picked = [...inputs].filter(x => x.checked).map(x => Number(x.value)).sort((a, b) => a - b);
      const fb = document.getElementById('mcq-fb');
      if (picked.length === 0) {
        fb.innerHTML = `<div class="feedback-box wrong" style="margin-top:12px;"><div class="feedback-title">먼저 보기를 선택한 뒤 Enter를 눌러주세요!</div></div>`;
        return;
      }
      mcqSubmitted = true;
      const expected = [...m.answers].sort((a, b) => a - b);
      const ok = picked.length === expected.length && picked.every((v, i) => v === expected[i]);
      inputs.forEach(inp => { inp.disabled = true; });
      const card = stage.querySelector(`.mock-q-card[data-mcq-id="${m.id}"]`);
      card.querySelectorAll('.multi-choice-item').forEach((lbl, i) => {
        if (expected.includes(i)) lbl.classList.add('is-correct');
        else if (picked.includes(i)) lbl.classList.add('is-wrong');
      });

      if (ok) {
        if (!state.profMcqSolved.includes(m.id)) state.profMcqSolved.push(m.id);
        state.profMcqWrongIds = state.profMcqWrongIds.filter(id => id !== m.id);
      } else {
        if (!state.profMcqWrongIds.includes(m.id)) state.profMcqWrongIds.push(m.id);
      }
      saveState();

      document.getElementById('btn-mcq-submit').textContent = mcqPos + 1 >= mcqQueue.length ? '세트 결과 보기 → (Enter)' : '다음 문제 → (Enter)';
      fb.innerHTML = `
        <div class="feedback-box ${ok ? 'correct' : 'wrong'}" style="margin-top:12px;">
          <div class="feedback-title">${ok ? '🎉 정확해요!' : `❌ 오답! 정답 ANS: ${expected.map(x => x + 1).join(', ')} (오답노트에 저장됨)`}</div>
          <div style="font-size:12.5px; color:var(--text-muted); margin-bottom:4px;">출처: ${escapeHtml(m.source)}</div>
          <div style="font-size:13.5px;">${escapeHtml(m.exp)}</div>
        </div>
      `;
    }

    submitD1McqFn = submitMcq;
    document.getElementById('btn-mcq-submit').addEventListener('click', submitMcq);
  }

  document.addEventListener('keydown', e => {
    const d1Panel = document.getElementById('tab-d1');
    if (!d1Panel || !d1Panel.classList.contains('active') || d1View !== 'mcq') return;
    if (!modal.classList.contains('hidden')) return;
    if (mcqPos >= mcqQueue.length) return;

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (mcqPos > 0) { mcqPos--; mcqSubmitted = false; renderD1McqCard(); }
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (mcqPos < mcqQueue.length) { mcqPos++; mcqSubmitted = false; renderD1McqCard(); }
    } else if (e.key === 'Enter' && submitD1McqFn) {
      const activeEl = document.activeElement;
      if (activeEl && (activeEl.id === 'btn-mcq-prev' || activeEl.id === 'btn-mcq-skip' || activeEl.id === 'btn-cheatsheet' || activeEl.id === 'btn-reset' || activeEl.id === 'btn-theme')) return;
      e.preventDefault();
      submitD1McqFn();
    }
  });

  function renderD1Mock() {
    stopMockTimer();
    mockSecondsLeft = 3600;
    mockSubmitted = false;
    mockAnswers = {};
    const stage = document.getElementById('d1-stage');
    let items, mcqCount, traceCount;
    if (typeof window.generateDynamicMockExam === 'function') {
      const generated = window.generateDynamicMockExam();
      items = generated.items;
      mcqCount = generated.mcqCount;
      traceCount = generated.traceCount;
    } else {
      const bp = window.MOCK_EXAM_BLUEPRINT || [];
      const mcqMap = new Map((window.PROFESSOR_MCQ || []).map(m => [m.id, m]));
      const qMap = new Map(getAllQuestions().map(q => [q.id, q]));
      items = bp.map(ref => ref.type === 'mcq' ? { type: 'mcq', data: mcqMap.get(ref.id) } : { type: 'trace', data: qMap.get(ref.id) }).filter(x => x.data);
      mcqCount = items.filter(x => x.type === 'mcq').length;
      traceCount = items.filter(x => x.type === 'trace').length;
    }

    stage.innerHTML = `
      <div class="mock-topbar">
        <div>
          <strong>⏱️ 실전 40문제 기말고사 모의고사 (40점 만점 · 60분)</strong>
          <div class="muted-text" style="font-size:12px;">8~13장 전 범위 · 5지선다 통일 · 객관식 ${mcqCount}제 + 콘솔 출력 예측 ${traceCount}제</div>
        </div>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-ghost btn-sm" id="btn-regen-mock">🔄 새 모의고사 뽑기</button>
          <span class="mock-timer" id="mock-timer-el">60:00</span>
          <button class="btn btn-danger btn-sm" id="btn-submit-mock">제출 및 채점하기</button>
        </div>
      </div>
      <div id="mock-result-area"></div>
      <div id="mock-questions-wrap">
        ${items.map((it, idx) => {
          const num = idx + 1;
          if (it.type === 'mcq') {
            const m = it.data;
            return `
              <div class="mock-q-card" id="mock-card-${num}">
                <div class="q-header">
                  <div class="tag-group">
                    <span class="tag">${num} / ${items.length}</span>
                    <span class="tag ${m.multi ? 'tag-hot' : 'tag-source'}">${m.multi ? '모두 고르세요' : '객관식'}</span>
                  </div>
                  <span class="ans-box-preview">ANS: <span id="mock-ans-prev-${num}">_</span></span>
                </div>
                <p class="q-prompt" style="margin-top:6px;">${escapeHtml(m.q)}</p>
                ${m.code ? renderCodeWindow(m.code, `q${num}.c`) : ''}
                ${m.showAsciiTable ? renderAsciiTableBox() : ''}
                <div class="choice-grid" style="grid-template-columns: 1fr;">
                  ${m.choices.map((ch, ci) => `
                    <label class="multi-choice-item">
                      <input type="${m.multi ? 'checkbox' : 'radio'}" name="mock-${num}" value="${ci}" />
                      <span>${ci + 1}. ${escapeHtml(ch)}</span>
                    </label>
                  `).join('')}
                </div>
                <div id="mock-fb-${num}"></div>
              </div>
            `;
          } else {
            const q = it.data;
            const isMulti = q.answer.includes('\n');
            return `
              <div class="mock-q-card" id="mock-card-${num}">
                <div class="q-header">
                  <div class="tag-group">
                    <span class="tag">${num} / ${items.length}</span>
                    <span class="tag tag-source">${escapeHtml(getNeutralChapterLabel(q))} · 출력값</span>
                  </div>
                  <span class="ans-box-preview">${isMulti ? '그리드 여러 줄' : '답란'}</span>
                </div>
                <p class="q-prompt" style="margin-top:6px;">다음 C 코드의 콘솔 출력 결과를 적으시오.</p>
                ${renderCodeWindow(q.code, `q${num}.c`)}
                ${q.showAsciiTable ? renderAsciiTableBox() : ''}
                <textarea class="answer-input" id="mock-input-${num}" rows="${isMulti ? 3 : 1}" placeholder="${isMulti ? '콘솔과 똑같이 줄바꿈해서 입력' : '콘솔 출력 그대로 입력'}"></textarea>
                <div id="mock-fb-${num}"></div>
              </div>
            `;
          }
        }).join('')}
      </div>
      <div style="text-align:center; margin:20px 0;">
        <button class="btn btn-danger" id="btn-submit-mock-bottom">📝 시험 종료 및 40점 만점 채점하기</button>
      </div>
    `;

    items.forEach((it, idx) => {
      const num = idx + 1;
      if (it.type === 'mcq') {
        const inputs = stage.querySelectorAll(`input[name="mock-${num}"]`);
        const prev = document.getElementById(`mock-ans-prev-${num}`);
        inputs.forEach(inp => {
          inp.addEventListener('change', () => {
            const picked = [...inputs].filter(x => x.checked).map(x => Number(x.value) + 1);
            prev.textContent = picked.length ? picked.join(', ') : '_';
          });
        });
      }
    });

    function gradeMock() {
      if (mockSubmitted) return;
      mockSubmitted = true;
      stopMockTimer();
      let score = 0;
      const wrongSummary = [];

      items.forEach((it, idx) => {
        const num = idx + 1;
        const fb = document.getElementById(`mock-fb-${num}`);
        if (it.type === 'mcq') {
          const m = it.data;
          const inputs = stage.querySelectorAll(`input[name="mock-${num}"]`);
          const picked = [...inputs].filter(x => x.checked).map(x => Number(x.value)).sort((a, b) => a - b);
          const expected = [...m.answers].sort((a, b) => a - b);
          const ok = picked.length === expected.length && picked.every((v, i) => v === expected[i]);
          inputs.forEach(inp => { inp.disabled = true; });
          const cardEl = document.getElementById(`mock-card-${num}`);
          if (cardEl) {
            cardEl.querySelectorAll('.multi-choice-item').forEach((lbl, i) => {
              if (expected.includes(i)) lbl.classList.add('is-correct');
              else if (picked.includes(i)) lbl.classList.add('is-wrong');
            });
          }
          if (ok) score++;
          else wrongSummary.push(`${num}번 [객관식] ${m.q} | 내 답: ${picked.map(x => x + 1).join(',') || '미응답'} | 정답: ${expected.map(x => x + 1).join(',')}`);
          fb.innerHTML = `<div class="feedback-box ${ok ? 'correct' : 'wrong'}" style="margin-top:10px;"><div class="feedback-title">${ok ? '✅ 정답 (+1)' : `❌ 오답 (정답 ANS: ${expected.map(x => x + 1).join(', ')})`}</div><div style="font-size:12px; color:var(--text-muted); margin-bottom:4px;">출처: ${escapeHtml(m.source || '')}</div><div style="font-size:13px;">${escapeHtml(m.exp)}</div></div>`;
        } else {
          const q = it.data;
          const inpEl = document.getElementById(`mock-input-${num}`);
          const val = inpEl.value;
          inpEl.disabled = true;
          const res = checkAnswer(val, q, false, true);
          if (res.ok) score++;
          else wrongSummary.push(`${num}번 [${q.id}] ${q.title} | 내 답: ${(val.replace(/\r?\n/g, ' ↵ ') || '미응답')} | 정답: ${q.answer.replace(/\n/g, ' ↵ ')}`);
          fb.innerHTML = `<div class="feedback-box ${res.ok ? 'correct' : 'wrong'}" style="margin-top:10px;"><div class="feedback-title">${res.ok ? '✅ 정답 (+1)' : (res.newlineOnlyError ? '❌ 줄바꿈 오답 (부분점수 없음)' : '❌ 오답')}</div><div class="compare-grid"><div class="compare-col"><div class="col-label">내 답안</div><pre>${escapeHtml(val.replace(/^\r?\n+|\r?\n+$/g, '') || '(비어 있음)')}</pre></div><div class="compare-col"><div class="col-label">정답</div><pre>${escapeHtml(q.answer)}</pre></div></div><div class="trace-steps"><h4>해설 (${escapeHtml(q.source)})</h4><ol>${q.trace.map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ol></div></div>`;
        }
      });

      if (state.mockBest === null || score > state.mockBest) {
        state.mockBest = score;
        saveState();
      }
      const gradeLabel = score >= 36 ? '🏆 A+ 역전 안정권!' : (score >= 32 ? '🥇 A권 유력!' : (score >= 26 ? '👍 상승 중 — 포인터/오답 집중!' : '🔥 개념서·킬러 20제 먼저 정복!'));
      const resArea = document.getElementById('mock-result-area');
      resArea.innerHTML = `
        <div class="mock-score-hero">
          <div class="mock-score-big">${score} / ${items.length}점</div>
          <div style="font-size:17px; font-weight:800; margin:6px 0;">${gradeLabel}</div>
          <div class="muted-text" style="font-size:13px; margin-bottom:14px;">이번 구성: 객관식 ${mcqCount}제 + 출력 ${traceCount}제 · 최고 기록: ${state.mockBest}/40점</div>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <button class="btn btn-warning" id="btn-copy-mock-wrong">📋 모의고사 오답 AI 분석용 복사 (${wrongSummary.length}개)</button>
            <button class="btn btn-primary" id="btn-regen-mock-after">🔄 새 숫자로 모의고사 다시 뽑기</button>
          </div>
        </div>
      `;
      document.getElementById('btn-copy-mock-wrong').addEventListener('click', (e) => {
        const txt = [`[C언어 기말고사 실전 40문제 모의고사 — ${score}/40점 (객관식 ${mcqCount} + 출력 ${traceCount})]`, ...wrongSummary].join('\n');
        navigator.clipboard?.writeText(txt).then(() => { e.target.textContent = '✅ 복사 완료! 채팅에 Ctrl+V'; });
      });
      document.getElementById('btn-regen-mock-after').addEventListener('click', () => {
        renderD1Mock();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    document.getElementById('btn-regen-mock').addEventListener('click', () => {
      if (!mockSubmitted && !confirm('새 숫자와 선지로 40문제를 완전히 다시 뽑을까요? 현재 풀던 답안과 타이머가 초기화됩니다.')) return;
      renderD1Mock();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.getElementById('btn-submit-mock').addEventListener('click', gradeMock);
    document.getElementById('btn-submit-mock-bottom').addEventListener('click', gradeMock);

    mockTimerHandle = setInterval(() => {
      mockSecondsLeft--;
      const el = document.getElementById('mock-timer-el');
      if (!el) { stopMockTimer(); return; }
      el.textContent = formatMMSS(mockSecondsLeft);
      if (mockSecondsLeft <= 300) el.classList.add('urgent');
      if (mockSecondsLeft <= 0) gradeMock();
    }, 1000);
  }

  function switchD1View(view) {
    if (view === 'go-prof') {
      jumpToTab('trace');
      const c = document.querySelector('#trace-filters .chip[data-cat="killer"]');
      if (c) c.click();
      return;
    }
    d1View = view;
    document.querySelectorAll('#d1-subtabs .chip').forEach(c => {
      c.classList.toggle('active', c.dataset.d1 === view);
    });
    if (view === 'plan') renderD1Plan();
    else if (view === 'mcq') renderD1Mcq();
    else if (view === 'mock') renderD1Mock();
  }

  document.querySelectorAll('#d1-subtabs .chip').forEach(c => {
    c.addEventListener('click', () => switchD1View(c.dataset.d1));
  });

  // ==================== 초기화 ====================
  function initAll() {
    applyTheme();
    fastToggle.checked = !!state.fastMode;
    strictNlToggle.checked = state.strictNewline !== false;
    renderWarmup();
    renderStudyGuide();
    buildTraceQueue('killer', false);
    renderInfinite();
    buildFcDeck('all');
    buildSpeedQueue('warmup_easy', false);
    renderChapterDaily('ch8');
    renderD1Plan();
  }

  initAll();
})();
