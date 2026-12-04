(function () {
  var root = document.getElementById('quiz-root');
  if (!root || !window.QUIZ_DATA || !window.BQStore) return;

  var id = Number(root.getAttribute('data-module'));
  var mod = QUIZ_DATA[id - 1];
  if (!mod) return;
  var qs = mod.questions;
  var total = qs.length;
  var LETTERS = ['A', 'B', 'C', 'D'];
  var RANKS = [
    { min: 9, title: 'Fluent in Bittensor' },
    { min: 7, title: 'Validator in Training' },
    { min: 5, title: 'Subnet Apprentice' },
    { min: 0, title: 'Curious Observer' }
  ];
  var ICON_CHECK = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9.5 L7 13 L15 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_CROSS = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4 L14 14 M14 4 L4 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';

  var state = BQStore.getModule(id) || { picks: [], cur: 0, done: false };
  if (!Array.isArray(state.picks)) state.picks = [];
  if (typeof state.cur !== 'number') state.cur = 0;

  function save() { BQStore.setModule(id, state); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function scoreSoFar() {
    var s = 0;
    state.picks.forEach(function (p, i) { if (p === qs[i].correct) s++; });
    return s;
  }
  function rankFor(score) {
    for (var i = 0; i < RANKS.length; i++) if (score >= RANKS[i].min) return RANKS[i].title;
    return RANKS[RANKS.length - 1].title;
  }
  var MESSAGES = {
    'Curious Observer': 'You have the outline. Read the Why panels, then try the module again from the cards.',
    'Subnet Apprentice': 'You know how subnets pay out. The next step is tightening the details.',
    'Validator in Training': 'Solid understanding of how the network scores and rewards work.',
    'Fluent in Bittensor': 'You can explain how Bittensor works from start to finish.'
  };

  function progressSegments(cur, answered) {
    var h = '<div class="seg" aria-hidden="true">';
    for (var i = 0; i < total; i++) {
      var cls = i < cur || (i === cur && answered) ? 'done' : (i === cur ? 'now' : '');
      h += '<span class="' + cls + '"></span>';
    }
    return h + '</div>';
  }

  function renderQuestion() {
    var idx = state.cur;
    var q = qs[idx];
    var pick = state.picks[idx];
    var answered = typeof pick === 'number';
    var answeredCount = state.picks.length;
    var html = '';
    html += '<div class="quiz-card">';
    html += '<div class="quiz-head mono"><span>Module ' + String(id).padStart(2, '0') + ' · Question ' + (idx + 1) + ' of ' + total + '</span>';
    html += '<span class="quiz-score" aria-live="polite">' + (answeredCount ? 'Score ' + scoreSoFar() + ' of ' + answeredCount : 'Score 0 of 0') + '</span></div>';
    html += progressSegments(idx, answered);
    html += '<h2 class="quiz-question" id="q-title" tabindex="-1">' + esc(q.q) + '</h2>';
    html += '<ul class="options" role="list">';
    q.options.forEach(function (opt, i) {
      var cls = 'opt';
      var mark = '';
      if (answered) {
        if (i === q.correct) { cls += ' is-correct'; mark = '<span class="opt-mark" aria-hidden="true">' + ICON_CHECK + '</span>'; }
        else if (i === pick) { cls += ' is-wrong'; mark = '<span class="opt-mark" aria-hidden="true">' + ICON_CROSS + '</span>'; }
        else cls += ' is-dim';
      }
      var disabled = answered ? ' disabled' : '';
      html += '<li><button class="' + cls + '" type="button" data-choice="' + i + '"' + disabled +
        ' aria-label="' + LETTERS[i] + '. ' + esc(opt) + (answered && i === q.correct ? ' (correct answer)' : '') + (answered && i === pick && i !== q.correct ? ' (your answer, incorrect)' : '') + '">' +
        '<span class="opt-letter" aria-hidden="true">' + LETTERS[i] + '</span>' +
        '<span>' + esc(opt) + '</span>' + mark + '</button></li>';
    });
    html += '</ul>';
    if (answered) {
      html += '<div class="why" role="status"><p class="mono">Why</p><p>' + esc(q.why) + '</p></div>';
      html += '<div class="quiz-next"><button class="btn btn-primary" type="button" id="next-btn">' +
        (idx === total - 1 ? 'See my score' : 'Next question') + '</button></div>';
    } else {
      html += '<p class="hint">Press 1-4 or A-D to answer.</p>';
    }
    html += '</div>';
    root.innerHTML = html;
    bind(answered);
  }

  function bind(answered) {
    root.querySelectorAll('[data-choice]').forEach(function (b) {
      b.addEventListener('click', function () { choose(Number(b.getAttribute('data-choice'))); });
    });
    var next = document.getElementById('next-btn');
    if (next) next.addEventListener('click', goNext);
    if (answered && next) next.focus();
    else {
      var t = document.getElementById('q-title');
      if (t && !answered) t.focus({ preventScroll: true });
    }
  }

  function choose(c) {
    if (state.done || typeof state.picks[state.cur] === 'number') return;
    state.picks[state.cur] = c;
    save();
    renderQuestion();
  }

  function goNext() {
    if (typeof state.picks[state.cur] !== 'number') return;
    if (state.cur >= total - 1) {
      state.done = true;
      state.score = scoreSoFar();
      save();
      renderFinal();
      return;
    }
    state.cur += 1;
    save();
    renderQuestion();
  }

  function onKey(e) {
    if (state.done || e.ctrlKey || e.metaKey || e.altKey) return;
    if (typeof state.picks[state.cur] === 'number') return;
    var k = e.key.toUpperCase();
    var n = ['1', '2', '3', '4'].indexOf(e.key);
    var l = LETTERS.indexOf(k);
    var c = n !== -1 ? n : l;
    if (c === -1 || c >= qs[state.cur].options.length) return;
    e.preventDefault();
    choose(c);
  }

  function ringSvg(score) {
    var r = 80, C = 2 * Math.PI * r;
    var frac = total ? score / total : 0;
    return '<svg class="ring" viewBox="0 0 200 200" role="img" aria-label="Score ' + score + ' of ' + total + '">' +
      '<circle cx="100" cy="100" r="' + r + '" fill="none" stroke="#151515" stroke-width="1.5"/>' +
      '<circle cx="100" cy="100" r="' + r + '" fill="none" stroke="#D9481C" stroke-width="6" stroke-linecap="butt" ' +
      'stroke-dasharray="' + (C * frac).toFixed(2) + ' ' + C.toFixed(2) + '" transform="rotate(-90 100 100)"/>' +
      '<text x="100" y="112" text-anchor="middle" font-size="52">' + score + '/' + total + '</text></svg>';
  }

  function renderFinal() {
    var score = typeof state.score === 'number' ? state.score : scoreSoFar();
    var rank = rankFor(score);
    var html = '<div class="quiz-card">';
    html += '<div class="result-top">' + ringSvg(score) + '<div>';
    html += '<p class="mono">Module ' + String(id).padStart(2, '0') + ' · Complete</p>';
    html += '<p class="rank" style="margin-top:8px">' + esc(rank) + '</p>';
    html += '<p class="result-msg">' + esc(MESSAGES[rank]) + '</p>';
    html += '</div></div>';

    html += '<ol class="review" aria-label="Review of all ' + total + ' questions">';
    qs.forEach(function (q, i) {
      var ok = state.picks[i] === q.correct;
      html += '<li><span class="mk ' + (ok ? 'ok' : 'bad') + '" aria-label="' + (ok ? 'Correct' : 'Incorrect') + '">' + (ok ? ICON_CHECK : ICON_CROSS) + '</span>';
      html += '<div><p class="mono">Question ' + (i + 1) + '</p><p class="rq">' + esc(q.q) + '</p>';
      html += '<p class="ra"><b>Correct answer:</b> ' + esc(q.options[q.correct]) + '</p>';
      html += '<p class="rw">' + esc(q.why) + '</p></div></li>';
    });
    html += '</ol>';

    html += '<div class="card-preview"><p class="mono" style="color:var(--muted);margin-bottom:12px">Score card preview</p><div id="card-preview" style="aspect-ratio:16 / 9"></div></div>';
    html += '<div class="result-actions">';
    html += '<button class="btn btn-primary" type="button" id="dl-btn">Download score card</button>';
    html += '<button class="btn btn-secondary" type="button" id="copy-btn">Copy my score</button>';
    html += '<span class="copy-note" id="copy-note" role="status" aria-live="polite"></span></div>';
    html += '<p class="back-modules"><a class="btn btn-secondary" href="index.html#quiz">Back to modules</a></p>';
    html += '</div>';
    root.innerHTML = html;
    root.querySelector('#dl-btn').addEventListener('click', function () { downloadCard(score, rank); });
    root.querySelector('#copy-btn').addEventListener('click', function () { copyScore(score); });
    var h = root.querySelector('.rank');
    if (h) h.setAttribute('tabindex', '-1');
    showPreview(score, rank);
  }

  function dateLabel() {
    var m = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    var d = new Date();
    return d.getDate() + ' ' + m[d.getMonth()] + ' ' + d.getFullYear();
  }

  function makeCard(score, rank) {
    var fonts = [];
    if (document.fonts && document.fonts.load) {
      fonts = [
        document.fonts.load('400 96px "Instrument Serif"'),
        document.fonts.load('italic 400 40px "Instrument Serif"'),
        document.fonts.load('500 20px "IBM Plex Mono"')
      ];
    }
    return Promise.all(fonts).catch(function () {}).then(function () {
      var canvas = document.createElement('canvas');
      canvas.width = 1200; canvas.height = 675;
      drawCard(canvas.getContext('2d'), score, rank);
      return canvas;
    });
  }

  function downloadCard(score, rank) {
    var btn = document.getElementById('dl-btn');
    makeCard(score, rank).then(function (canvas) {
      canvas.toBlob(function (blob) {
        if (!blob) return;
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'bittensor-score-module-' + id + '.png';
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
        if (btn) btn.textContent = 'Downloaded';
      }, 'image/png');
    });
  }

  function showPreview(score, rank) {
    var box = document.getElementById('card-preview');
    if (!box) return;
    makeCard(score, rank).then(function (canvas) {
      var img = new Image();
      img.alt = 'Score card for Module ' + String(id).padStart(2, '0') + ': ' + score + '/' + total + ', ' + rank;
      img.src = canvas.toDataURL('image/png');
      img.style.cssText = 'display:block;width:100%;height:auto;border:1px solid var(--ink);border-radius:6px';
      box.innerHTML = '';
      box.appendChild(img);
    });
  }

  function drawCard(ctx, score, rank) {
    ctx.fillStyle = '#F3EFE6';
    ctx.fillRect(0, 0, 1200, 675);
    ctx.strokeStyle = '#151515';
    ctx.lineWidth = 1;
    ctx.strokeRect(24.5, 24.5, 1151, 626);

    // logo mark
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(74, 74, 14, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(84, 84); ctx.lineTo(93, 93); ctx.stroke();
    ctx.fillStyle = '#D9481C';
    ctx.beginPath(); ctx.arc(74, 74, 4, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#151515';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '500 20px "IBM Plex Mono", monospace';
    ctx.fillText('BITTENSOR QUIZ · SCORE CARD', 106, 82);
    ctx.textAlign = 'right';
    ctx.fillText(dateLabel(), 1136, 82);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#B53A14';
    ctx.font = '500 22px "IBM Plex Mono", monospace';
    ctx.fillText('MODULE ' + String(id).padStart(2, '0'), 64, 190);

    ctx.fillStyle = '#151515';
    ctx.font = '400 96px "Instrument Serif", serif';
    fitText(ctx, mod.title, 64, 320, 690, 96);

    // ring to the left of the score, vertically centred on its digits
    var ringR = 60, cx = 64 + ringR, cy = 420;
    ctx.font = '400 150px "Instrument Serif", serif';
    var scoreText = score + '/' + total;
    var scoreAscent = ctx.measureText(scoreText).actualBoundingBoxAscent;
    ctx.fillText(scoreText, cx + ringR + 40, cy + scoreAscent / 2);

    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#151515';
    ctx.beginPath(); ctx.arc(cx, cy, ringR, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#D9481C';
    ctx.beginPath();
    ctx.arc(cx, cy, ringR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (total ? score / total : 0));
    ctx.stroke();

    ctx.fillStyle = '#151515';
    ctx.font = 'italic 400 44px "Instrument Serif", serif';
    ctx.fillText(rank, 64, 550);

    // faded TAO watermark in the empty middle, drawn before the drawing so it sits behind it
    ctx.font = 'italic 400 480px "Instrument Serif", serif';
    var wm = ctx.measureText('τ');
    var wmLeft = wm.actualBoundingBoxLeft, wmRight = wm.actualBoundingBoxRight;
    var wmAscent = wm.actualBoundingBoxAscent, wmDescent = wm.actualBoundingBoxDescent;
    var wmMinX = 64 + ctx.measureText(scoreText).width + 40;
    var wmMaxX = 780;
    var wmX = 660;
    if (wmX - wmLeft < wmMinX) wmX = wmMinX + wmLeft;
    if (wmX + wmRight > wmMaxX) wmX = wmMaxX - wmRight;
    ctx.globalAlpha = 0.06;
    ctx.fillStyle = '#151515';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('τ', wmX, 560);
    ctx.globalAlpha = 1;
    ctx.textAlign = 'left';

    // chain and subnets drawing in the right third
    ctx.strokeStyle = '#151515';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(800, 250); ctx.lineTo(1120, 250); ctx.stroke();
    [846, 968, 1090].forEach(function (x) {
      ctx.strokeStyle = '#151515';
      ctx.lineWidth = 1;
      // chain down to the subnet circle
      ctx.beginPath(); ctx.moveTo(x, 250); ctx.lineTo(x, 332); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, 360, 28, 0, Math.PI * 2); ctx.stroke();
      // vermilion centre dot
      ctx.beginPath(); ctx.arc(x, 360, 3, 0, Math.PI * 2); ctx.fillStyle = '#D9481C'; ctx.fill();
      // ink dot where the line meets the chain
      ctx.beginPath(); ctx.arc(x, 250, 3, 0, Math.PI * 2); ctx.fillStyle = '#151515'; ctx.fill();
      // miners / validators hanging off the circle; lines start on the circle edge
      var dx = 22, dy = 90, len = Math.sqrt(dx * dx + dy * dy);
      ctx.beginPath(); ctx.moveTo(x - dx * 28 / len, 360 + dy * 28 / len); ctx.lineTo(x - 22 + dx * 7 / len, 450 - dy * 7 / len); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + dx * 28 / len, 360 + dy * 28 / len); ctx.lineTo(x + 22 - dx * 7 / len, 450 - dy * 7 / len); ctx.stroke();
      ctx.beginPath(); ctx.arc(x - 22, 450, 7, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(x + 22, 450, 7, 0, Math.PI * 2); ctx.fillStyle = '#151515'; ctx.fill();
    });

    ctx.font = '500 16px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#151515';
    ctx.fillText(location.host, 64, 612);
    ctx.textAlign = 'right';
    ctx.fillText('BUILT BY @MIZZYONCHAIN', 1136, 612);
    ctx.textAlign = 'left';
  }

  function fitText(ctx, text, x, y, maxW, size) {
    var s = size;
    while (s > 40 && (ctx.measureText(text).width > maxW)) {
      s -= 4;
      ctx.font = '400 ' + s + 'px "Instrument Serif", serif';
    }
    ctx.fillText(text, x, y);
  }

  function copyScore(score) {
    var home = new URL('index.html', location.href).href;
    var text = 'I scored ' + score + '/' + total + ' on Module ' + String(id).padStart(2, '0') + ': ' + mod.title + ' in the Bittensor Quiz\n' + home;
    var note = document.getElementById('copy-note');
    var done = function () { if (note) note.textContent = 'Copied'; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  function fallbackCopy(text) {
    var t = document.createElement('textarea');
    t.value = text;
    t.setAttribute('readonly', '');
    t.style.position = 'fixed';
    t.style.opacity = '0';
    document.body.appendChild(t);
    t.select();
    try { document.execCommand('copy'); } catch (e) { /* not available */ }
    t.remove();
  }

  document.addEventListener('keydown', onKey);
  if (state.done) renderFinal(); else renderQuestion();
  window.BQQuiz = { id: id };
})();
