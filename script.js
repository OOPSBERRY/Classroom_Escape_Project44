'use strict';

/* ══════════════════════════════════════════════════════
   교실 탈출 프로젝트 — 범인 잡기 (스토리 1 피날레)
   script.js
   ══════════════════════════════════════════════════════

   ★ 이미지 교체 방법:
     1) type: 'placeholder'  →  type: 'image'
     2) src 필드에 base64 데이터 추가
        예) src: `data:image/png;base64,iVBOR...`
     3) answer 필드에 실제 정답 입력

   ★ 텍스트/SVG 문제:
     1) type: 'placeholder'  →  type: 'text'
     2) content 필드에 HTML/SVG 직접 작성
     3) answer 필드에 실제 정답 입력

   ★ note(힌트 박스) 사용법:
     note: '힌트 내용'  →  문제 위에 금색 박스로 표시
     힌트 없으면 note: ''  또는 note 필드 삭제
   ══════════════════════════════════════════════════════ */

/* ── 문제 데이터 ─────────────────────────────────── */
const problems = [
  {
    id: 1,
    title: '1번 문제',
    answer: '쁏',
    type: 'text',
    content: `<p style="font-family:'Noto Serif KR',serif; font-size:clamp(20px,3.5vw,46px); font-weight:700; letter-spacing:0.05em; line-height:2; color:#000; margin:0;">
        부부가 산에 올라간 모습을<br>한 글자로?
      </p>`,
    note: '',
  },
  {
    id: 2,
    title: '2번 문제',
    answer: '자원봉사자',
    type: 'text',
    content: `<p style="font-family:'Noto Serif KR',serif; font-size:clamp(20px,3.5vw,46px); font-weight:700; letter-spacing:0.05em; line-height:2; color:#000; margin:0;">
        세상에서 가장 착한 사자는?
      </p>`,
    note: '',
  },
  {
    id: 3,
    title: '3번 문제',
    answer: '해리포터',
    type: 'text',
    content: `<p style="font-family:'Noto Serif KR',serif; font-size:clamp(20px,3.5vw,46px); font-weight:700; letter-spacing:0.05em; line-height:2; color:#000; margin:0;">
        태양을 인터뷰하는 사람은?
      </p>`,
    note: '',
  },
  {
    id: 4,
    title: '4번 문제',
    answer: '40',
    type: 'text',
    content: `<svg viewBox="0 0 500 400" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:500px;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="500" height="400" fill="#bde5f9" rx="0"/>
      <text x="250" y="76"  text-anchor="middle" dominant-baseline="central" font-size="60" font-family="Arial Rounded MT Bold, Arial Black, sans-serif" font-weight="900" fill="#1565c0">2 + 10 = 24</text>
      <text x="250" y="168" text-anchor="middle" dominant-baseline="central" font-size="60" font-family="Arial Rounded MT Bold, Arial Black, sans-serif" font-weight="900" fill="#1565c0">3 + 6 = 27</text>
      <text x="250" y="260" text-anchor="middle" dominant-baseline="central" font-size="60" font-family="Arial Rounded MT Bold, Arial Black, sans-serif" font-weight="900" fill="#1565c0">7 + 2 = 63</text>
      <text x="250" y="352" text-anchor="middle" dominant-baseline="central" font-size="60" font-family="Arial Rounded MT Bold, Arial Black, sans-serif" font-weight="900">
        <tspan fill="#1565c0">5 + 3 = </tspan><tspan fill="#d32f2f">?</tspan>
      </text>
    </svg>`,
    note: '',
  },
  {
    id: 5,
    title: '5번 문제',
    answer: '번개',
    type: 'text',
    content: `<p style="font-family:'Noto Serif KR',serif; font-size:clamp(20px,3.5vw,46px); font-weight:700; letter-spacing:0.05em; line-height:2; color:#000; margin:0;">
        어두울수록 빛나는 개는?
      </p>`,
    note: '',
  },
  {
    id: 6,
    title: '6번 문제',
    answer: '하버드',
    type: 'text',
    content: `<p style="font-family:'Noto Serif KR',serif; font-size:clamp(20px,3.5vw,46px); font-weight:700; letter-spacing:0.05em; line-height:2; color:#000; margin:0;">
        세상에서 가장 똑똑한 새는?
      </p>`,
    note: '',
  },
  {
    id: 7,
    title: '7번 문제',
    answer: '오일',
    type: 'text',
    content: `<p style="font-family:'Noto Serif KR',serif; font-size:clamp(20px,3.5vw,46px); font-weight:700; letter-spacing:0.05em; line-height:2; color:#000; margin:0;">
        석유의 유통기한은 몇 일인가?
      </p>`,
    note: '',
  },
  {
    id: 8,
    title: '8번 문제',
    answer: '18',
    type: 'text',
    content: `<svg viewBox="0 0 560 370" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="560" height="370" fill="#f4f1e8" rx="0"/>
      <text x="280" y="80"  text-anchor="middle" dominant-baseline="central" font-size="70" font-family="Georgia, 'Times New Roman', serif" font-weight="900" fill="#0f0f1c">11 X 11 = 4</text>
      <text x="280" y="195" text-anchor="middle" dominant-baseline="central" font-size="70" font-family="Georgia, 'Times New Roman', serif" font-weight="900" fill="#0f0f1c">22 X 22 = 16</text>
      <text x="280" y="310" text-anchor="middle" dominant-baseline="central" font-size="70" font-family="Georgia, 'Times New Roman', serif" font-weight="900" fill="#0f0f1c">33 X 33 = ?</text>
    </svg>`,
    note: '',
  },
];

/* ── 상수 ─────────────────────────────────────────── */
const TOTAL     = problems.length;
const MAX_LIVES = 15;

/* ── 상태 ─────────────────────────────────────────── */
let cur   = 0;
let lives = MAX_LIVES;

/* ── DOM 참조 ─────────────────────────────────────── */
const $ = id => document.getElementById(id);

const startPanel    = $('startPanel');
const gamePanel     = $('gamePanel');
const startBtn      = $('startBtn');
const resetTopBtn   = $('resetTop');
const qrBtn         = $('qrBtn');
const qrOverlay     = $('qrOverlay');
const qrCloseBtn    = $('qrCloseBtn');
const answerInput   = $('answerInput');
const submitBtn     = $('submitBtn');
const feedbackEl    = $('feedback');
const progressEl    = $('progress');
const lifeText      = $('lifeText');
const heartsEl      = $('hearts');
const problemTitle  = $('problemTitle');
const problemNote   = $('problemNote');
const problemMedia  = $('problemMedia');
const problemNo     = $('problemNo');
const successOverlay= $('successOverlay');


const intro1Panel     = $('intro1Panel');
const intro1NextBtn   = $('intro1NextBtn');
const intro2Panel     = $('intro2Panel');
const dialogueText    = $('introDialogueText');
const dialogCursor    = $('dialogueCursor');
const dialogueDots    = $('dialogueDots');
const introNextBtn    = $('introNextBtn');
const silhouetteWrap  = $('silhouetteWrap');

const endingOverlay     = $('endingOverlay');
const endingTextEl      = $('endingText');
const endingCursorEl    = $('endingCursor');
const endingDotsEl      = $('endingDots');
const endingNextBtn     = $('endingNextBtn');
const endingDialogueBox = $('endingDialogueBox');

/* ── 인트로 대화 ──────────────────────────────────── */
const DIALOGUES = [
  '단서들은 모두 같은 곳을 가리키고 있었다.',
  '범인 — 마침내 그 정체가 드러났다.',
  '하지만 아는 것만으로는 충분하지 않다. 잡아야 한다.',
  '마지막 8개의 단서로 결정적 증거를 확보하라.',
  '이 사건을 — 오늘 여기서 끝낸다.',
];

/* ── 엔딩 대화 (카피바라 범인 대사) ──────────────── */
const ENDING_PHASE1_TEXT = '용의자가 검거됐다. 범인의 정체를 공개한다...';
const ENDING_DIALOGUES = [
  '어... 나였어...날 잡다니 대단바라',
  '너희들 모두 천재로 인정바라',
  '그동안 나 때문에 문제 푸느라 고생바라',
  '난 귀엽게 생겼으니 봐줘바라',
  '뿡~',
];

/* ══════════════════════════════════════════════════════
   인트로 1 — 타이틀 화면
   ══════════════════════════════════════════════════════ */
$('intro1QrBtn').addEventListener('click', () => qrOverlay.classList.add('show'));

intro1NextBtn.addEventListener('click', () => {
  intro1Panel.classList.remove('active');
  intro2Panel.classList.add('active');
  runDialogue(0);
});

/* ══════════════════════════════════════════════════════
   인트로 2 — 교실 장면 + 타이핑 대화
   ══════════════════════════════════════════════════════ */
let dlgIdx    = 0;
let typeTimer = null;

function runDialogue(idx) {
  dlgIdx = idx;
  syncDots(idx);

  /* ── 실루엣: 2번째 대사(idx=1)에서 등장, 다른 대사에서 퇴장 ── */
  if (idx === 1) {
    silhouetteWrap.classList.remove('sil-hide');
    void silhouetteWrap.offsetWidth;
    silhouetteWrap.classList.add('sil-show');
  } else if (silhouetteWrap.classList.contains('sil-show')) {
    silhouetteWrap.classList.remove('sil-show');
    silhouetteWrap.classList.add('sil-hide');
  }

  typeWriter(DIALOGUES[idx]);
}

function typeWriter(text) {
  dialogueText.textContent = '';
  dialogCursor.classList.remove('hidden');
  introNextBtn.style.display = 'none';
  let i = 0;
  clearInterval(typeTimer);
  typeTimer = setInterval(() => {
    dialogueText.textContent += text[i++];
    if (i >= text.length) {
      clearInterval(typeTimer);
      dialogCursor.classList.add('hidden');
      const isLast = (dlgIdx === DIALOGUES.length - 1);
      introNextBtn.textContent   = isLast ? '수사 시작 ▶' : '다음 ▶';
      introNextBtn.style.display = 'inline-block';
    }
  }, 50);
}

function syncDots(idx) {
  dialogueDots.querySelectorAll('span').forEach((s, i) => {
    s.classList.toggle('active', i === idx);
  });
}

introNextBtn.addEventListener('click', () => {
  clearInterval(typeTimer);
  if (dlgIdx < DIALOGUES.length - 1) {
    runDialogue(dlgIdx + 1);
  } else {
    intro2Panel.classList.remove('active');
    startPanel.classList.add('active');
  }
});

/* ══════════════════════════════════════════════════════
   시작 패널
   ══════════════════════════════════════════════════════ */
startBtn.addEventListener('click', () => {
  startPanel.classList.remove('active');
  gamePanel.classList.add('active');
  qrBtn.style.display = 'none';
  initGame();
});

resetTopBtn.addEventListener('click', () => {
  if (confirm('처음으로 돌아가시겠습니까?')) location.reload();
});

qrBtn.addEventListener('click',      () => qrOverlay.classList.add('show'));
qrCloseBtn.addEventListener('click', () => qrOverlay.classList.remove('show'));
qrOverlay.addEventListener('click',  e => { if (e.target === qrOverlay) qrOverlay.classList.remove('show'); });

/* ══════════════════════════════════════════════════════
   게임 로직
   ══════════════════════════════════════════════════════ */
function initGame() {
  cur   = 0;
  lives = MAX_LIVES;
  renderHearts();
  loadProblem();
}

/* 하트 렌더링 */
function renderHearts() {
  heartsEl.innerHTML = '';
  for (let i = 0; i < MAX_LIVES; i++) {
    const span = document.createElement('span');
    span.className   = 'heart' + (i >= lives ? ' off' : '');
    span.textContent = '❤';
    heartsEl.appendChild(span);
  }
  lifeText.textContent = `정답 도전 횟수 ${lives} / ${MAX_LIVES}`;
}

/* 문제 불러오기 */
function loadProblem() {
  const p = problems[cur];

  progressEl.textContent   = `문제 ${cur + 1} / ${TOTAL}`;
  problemTitle.textContent = p.title;
  problemNo.textContent    = `문제 번호 ${p.id}`;
  answerInput.value        = '';
  clearFeedback();

  /* 노트(힌트 박스) */
  if (p.note) {
    problemNote.textContent   = p.note;
    problemNote.style.display = 'block';
  } else {
    problemNote.style.display = 'none';
  }

  /* 미디어 영역 */
  problemMedia.innerHTML = '';

  if (p.type === 'image') {
    const img = document.createElement('img');
    img.src = p.src;
    img.alt = p.title;
    problemMedia.appendChild(img);

  } else if (p.type === 'text') {
    const box = document.createElement('div');
    box.className = 'fake5';
    box.innerHTML = p.content;
    problemMedia.appendChild(box);

  } else {
    /* ── 이미지 준비 중 (placeholder) ── */
    const box = document.createElement('div');
    box.className = 'fake5';
    box.innerHTML = `
      <p style="color:var(--muted);">
        🖼&nbsp;이미지 준비 중<br>
        <span style="font-size:13px; opacity:0.55;">${p.title}</span>
      </p>`;
    problemMedia.appendChild(box);
  }

  answerInput.focus();
}

/* 정답 제출 */
function checkAnswer() {
  const val = answerInput.value.trim();
  if (!val) return;

  if (val === problems[cur].answer) {
    showFeedback('ok', '✅ 정답입니다! 다음 단서로 이동합니다...');
    setTimeout(() => {
      cur++;
      if (cur >= TOTAL) {
        showEnding();
      } else {
        loadProblem();
      }
    }, 1200);
  } else {
    lives--;
    renderHearts();
    if (lives <= 0) {
      showFeedback('reset', '❌ 도전 횟수를 모두 소진했습니다. 처음부터 다시 시작합니다...');
      setTimeout(() => location.reload(), 2000);
    } else {
      showFeedback('bad', `❌ 틀렸습니다. 남은 도전 횟수: ${lives}회`);
    }
  }
}

submitBtn.addEventListener('click', checkAnswer);
answerInput.addEventListener('keydown', e => { if (e.key === 'Enter') checkAnswer(); });

/* 피드백 표시 */
function showFeedback(type, msg) {
  feedbackEl.className   = `feedback show ${type}`;
  feedbackEl.textContent = msg;
}
function clearFeedback() {
  feedbackEl.className   = 'feedback';
  feedbackEl.textContent = '';
}

/* ══════════════════════════════════════════════════════
   엔딩 시퀀스 — 범인 공개 + 카피바라 대사
   ══════════════════════════════════════════════════════ */
let endingIdx      = 0;
let endingTimer    = null;
let endingRevealed = false;

function showEnding() {
  stopBGM();
  endingRevealed = false;
  endingOverlay.classList.add('show');

  /* 실루엣 보이기, 카피바라 숨기기 */
  const sil  = $('endingSilhouette');
  const capy = $('endingCapybara');
  sil.style.display = '';
  sil.classList.remove('sil-exit');
  capy.classList.remove('revealed');
  endingDialogueBox.classList.remove('capybara-speaking');

  /* 점 인디케이터 — 카피바라 대사 수만큼 */
  endingDotsEl.innerHTML = ENDING_DIALOGUES.map(() => '<span></span>').join('');

  /* 배지 초기화 */
  $('endingBadge').textContent = 'CASE CLOSED';

  /* Phase 1: 나레이션 타이핑 */
  endingTextEl.textContent = '';
  endingCursorEl.classList.remove('hidden');
  endingNextBtn.style.display = 'none';
  let i = 0;
  clearInterval(endingTimer);
  endingTimer = setInterval(() => {
    endingTextEl.textContent += ENDING_PHASE1_TEXT[i++];
    if (i >= ENDING_PHASE1_TEXT.length) {
      clearInterval(endingTimer);
      endingCursorEl.classList.add('hidden');
      endingNextBtn.textContent   = '범인 공개 ▶';
      endingNextBtn.style.display = 'inline-block';
    }
  }, 55);
}

function revealCapybara() {
  const sil  = $('endingSilhouette');
  const capy = $('endingCapybara');

  endingNextBtn.style.display = 'none';
  endingTextEl.textContent    = '';
  endingCursorEl.classList.add('hidden');

  /* 실루엣 퇴장 */
  sil.classList.add('sil-exit');

  setTimeout(() => {
    sil.style.display = 'none';
    capy.classList.add('revealed');
    $('endingBadge').textContent = '🦫 범인 : 카피바라';
    endingDialogueBox.classList.add('capybara-speaking');
  }, 460);

  /* 카피바라 대사 시작 */
  setTimeout(() => {
    runEndingDialogue(0);
  }, 1100);
}

function runEndingDialogue(idx) {
  endingIdx = idx;
  endingDotsEl.querySelectorAll('span').forEach((s, i) => {
    s.classList.toggle('active', i === idx);
  });
  endingTypeWriter(ENDING_DIALOGUES[idx]);
}

function endingTypeWriter(text) {
  endingTextEl.textContent = '';
  endingCursorEl.classList.remove('hidden');
  endingNextBtn.style.display = 'none';
  let i = 0;
  clearInterval(endingTimer);
  endingTimer = setInterval(() => {
    endingTextEl.textContent += text[i++];
    if (i >= text.length) {
      clearInterval(endingTimer);
      endingCursorEl.classList.add('hidden');
      const isLast = (endingIdx === ENDING_DIALOGUES.length - 1);
      endingNextBtn.textContent   = isLast ? '✓ 완료' : '다음 ▶';
      endingNextBtn.style.display = 'inline-block';
    }
  }, 55);
}

endingNextBtn.addEventListener('click', () => {
  clearInterval(endingTimer);
  if (!endingRevealed) {
    endingRevealed = true;
    revealCapybara();
  } else if (endingIdx < ENDING_DIALOGUES.length - 1) {
    runEndingDialogue(endingIdx + 1);
  } else {
    endingOverlay.classList.remove('show');
    showSuccess();
  }
});

/* ══════════════════════════════════════════════════════
   성공 오버레이
   ══════════════════════════════════════════════════════ */
function showSuccess() {
  successOverlay.classList.add('show');
  launchFireworks();
}


/* ══════════════════════════════════════════════════════
   불꽃 효과
   ══════════════════════════════════════════════════════ */
function launchFireworks() {
  const canvas = $('fireworks');
  const ctx    = canvas.getContext('2d');
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  const COLORS    = ['#b8963e', '#a01c1c', '#f0ece3', '#c94040', '#e8c875', '#ffffff'];
  const particles = [];

  function burst(x, y) {
    for (let i = 0; i < 45; i++) {
      const a = (Math.PI * 2 * i) / 45;
      const s = 1.5 + Math.random() * 3.5;
      particles.push({
        x, y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 1,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        r: 1.5 + Math.random() * 2,
      });
    }
  }

  let frame = 0;
  (function tick() {
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (frame % 32 === 0) {
      burst(
        canvas.width  * (0.15 + Math.random() * 0.7),
        canvas.height * (0.05 + Math.random() * 0.55),
      );
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x    += p.vx;
      p.y    += p.vy;
      p.vy   += 0.07;
      p.life -= 0.016;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      ctx.globalAlpha = p.life;
      ctx.fillStyle   = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    frame++;
    if (frame < 320) requestAnimationFrame(tick);
  })();
}

/* ══════════════════════════════════════════════════════
   BGM — Web Audio API
   긴장감 있는 추격 분위기 — Dm 단조, BPM 68
   ══════════════════════════════════════════════════════ */
let bgmCtx     = null;
let bgmNodes   = [];
let bgmRunning = false;

function startBGM() {
  if (bgmRunning) return;
  bgmRunning = true;
  bgmCtx = new (window.AudioContext || window.webkitAudioContext)();

  /* ── 마스터 게인 ── */
  const master = bgmCtx.createGain();
  master.gain.setValueAtTime(0, bgmCtx.currentTime);
  master.gain.linearRampToValueAtTime(0.20, bgmCtx.currentTime + 2.5);
  master.connect(bgmCtx.destination);

  /* ── 리버브 ── */
  const convolver = bgmCtx.createConvolver();
  const revLen = bgmCtx.sampleRate * 3.0;
  const revBuf = bgmCtx.createBuffer(2, revLen, bgmCtx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = revBuf.getChannelData(ch);
    for (let i = 0; i < revLen; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / revLen, 2.5);
  }
  convolver.buffer = revBuf;
  const revGain = bgmCtx.createGain();
  revGain.gain.value = 0.38;
  convolver.connect(revGain);
  revGain.connect(master);

  /* ── 드론(지속 저음) ── */
  function makeDrone(freq, vol) {
    const osc = bgmCtx.createOscillator();
    const g   = bgmCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    g.gain.value = vol;
    osc.connect(g); g.connect(master); g.connect(convolver);
    osc.start();
    bgmNodes.push(osc, g);
  }
  makeDrone(49,  0.12);  // G1
  makeDrone(73,  0.07);  // D2
  makeDrone(98,  0.04);  // G2

  /* ── 멜로디 음표 (Dm 스케일 — 긴장감 있는 추격 패턴) ── */
  // D3=147, E3=165, F3=175, G3=196, A3=220, Bb3=233, C4=262, D4=294
  const scale = [147, 165, 175, 196, 220, 233, 262, 294];
  const melody = [
    [0,1,1],[2,1,1],[4,1,1.5],[3,1,1],
    [5,1,1],[6,1,1],[5,1,1.5],[4,1,1],
    [3,1,1],[2,1,1.5],[0,1,1],[4,1,1],
    [5,1,1.5],[3,1,1],[2,1,1],[0,1,2],
  ];
  const BPM  = 68;
  const BEAT = 60 / BPM;

  function scheduleNote(freq, start, dur) {
    const osc  = bgmCtx.createOscillator();
    const gain = bgmCtx.createGain();
    const filt = bgmCtx.createBiquadFilter();
    filt.type = 'lowpass'; filt.frequency.value = 900;
    osc.type = 'triangle';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.22, start + 0.07);
    gain.gain.setValueAtTime(0.17, start + dur * 0.6);
    gain.gain.linearRampToValueAtTime(0, start + dur + 0.16);
    osc.connect(filt); filt.connect(gain);
    gain.connect(master); gain.connect(convolver);
    osc.start(start);
    osc.stop(start + dur + 0.3);
    bgmNodes.push(osc, gain, filt);
  }

  function scheduleMelody(loopStart) {
    let t = loopStart;
    melody.forEach(([idx, oct, beats]) => {
      scheduleNote(scale[idx] * oct, t, beats * BEAT * 0.80);
      t += beats * BEAT;
    });
    return t;
  }

  /* ── 아르페지오 반주 ── */
  const arpNotes = [98, 123, 147, 196, 147, 123];
  function scheduleArp(loopStart, totalBeats) {
    const arpBeat = BEAT * 0.68;
    let t = loopStart;
    while (t < loopStart + totalBeats * BEAT) {
      const freq = arpNotes[Math.floor((t - loopStart) / arpBeat) % arpNotes.length];
      const osc  = bgmCtx.createOscillator();
      const gain = bgmCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.07, t + 0.03);
      gain.gain.linearRampToValueAtTime(0, t + arpBeat * 0.72);
      osc.connect(gain); gain.connect(master); gain.connect(convolver);
      osc.start(t); osc.stop(t + arpBeat);
      bgmNodes.push(osc, gain);
      t += arpBeat;
    }
  }

  /* ── 루프 스케줄러 ── */
  let loopTime = bgmCtx.currentTime + 0.5;
  function loop() {
    const totalBeats = melody.reduce((s, n) => s + n[2], 0);
    const end = scheduleMelody(loopTime);
    scheduleArp(loopTime, totalBeats);
    loopTime = end;
    if (bgmRunning) setTimeout(loop, (totalBeats * BEAT - 1) * 1000);
  }
  loop();
}

function stopBGM() {
  bgmRunning = false;
  bgmNodes.forEach(n => { try { n.stop ? n.stop() : n.disconnect(); } catch(_) {} });
  bgmNodes = [];
  if (bgmCtx) { bgmCtx.close(); bgmCtx = null; }
}

/* BGM은 첫 사용자 인터랙션 시 시작 */
document.addEventListener('click', function startOnce() {
  startBGM();
  document.removeEventListener('click', startOnce);
}, { once: true });
