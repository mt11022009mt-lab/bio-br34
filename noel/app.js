(function () {
  'use strict';

  var STORAGE_KEY = 'christmas_combo_gift_v3';

  // Generate 6 charming winter illustration SVG data URLs for default Heart Collage
  function makeSampleSvg(bg1, bg2, accent, iconSvg, label) {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">' +
      '<defs>' +
      '<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + bg1 + '"/>' +
      '<stop offset="100%" stop-color="' + bg2 + '"/>' +
      '</linearGradient>' +
      '<radialGradient id="h" cx="50%" cy="42%" r="50%">' +
      '<stop offset="0%" stop-color="' + accent + '" stop-opacity="0.45"/>' +
      '<stop offset="100%" stop-color="' + accent + '" stop-opacity="0"/>' +
      '</radialGradient>' +
      '</defs>' +
      '<rect width="300" height="300" fill="url(#g)"/>' +
      '<circle cx="150" cy="130" r="135" fill="url(#h)"/>' +
      '<g fill="#ffffff" opacity="0.75">' +
      '<circle cx="42" cy="48" r="2.2"/><circle cx="255" cy="58" r="2.5"/>' +
      '<circle cx="68" cy="230" r="1.8"/><circle cx="242" cy="215" r="2.2"/>' +
      '<circle cx="195" cy="38" r="1.7"/><circle cx="96" cy="64" r="1.5"/>' +
      '</g>' +
      iconSvg +
      '<text x="150" y="272" text-anchor="middle" fill="#fff8ee" font-family="Georgia,serif" font-size="16" font-style="italic">' +
      label +
      '</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  var SAMPLE_PHOTOS = [
    {
      caption: 'Mùa đông ấm áp',
      url: makeSampleSvg(
        '#2c1e38',
        '#4b2c46',
        '#ffb8d2',
        '<circle cx="150" cy="138" r="52" fill="#ffe6d6"/>' +
          '<path d="M96 125 C98 74 202 74 204 125 Z" fill="#f48fb1"/>' +
          '<rect x="92" y="116" width="116" height="18" rx="9" fill="#fce4ec"/>' +
          '<circle cx="150" cy="74" r="13" fill="#fce4ec"/>' +
          '<path d="M104 138 Q98 190 116 218 L184 218 Q202 190 196 138" fill="#5d3a32" opacity="0.35"/>' +
          '<circle cx="133" cy="144" r="4.5" fill="#3a2320"/><circle cx="167" cy="144" r="4.5" fill="#3a2320"/>' +
          '<circle cx="122" cy="156" r="7" fill="#ff8a9e" opacity="0.5"/><circle cx="178" cy="156" r="7" fill="#ff8a9e" opacity="0.5"/>' +
          '<path d="M142 160 Q150 167 158 160" fill="none" stroke="#b84a58" stroke-width="3" stroke-linecap="round"/>' +
          '<rect x="112" y="186" width="76" height="32" rx="12" fill="#e53945"/>',
        'Sweet Winter'
      )
    },
    {
      caption: 'Cacao nóng đêm Noel',
      url: makeSampleSvg(
        '#162842',
        '#2e4668',
        '#ffd98e',
        '<rect x="86" y="128" width="58" height="74" rx="12" fill="#c62839"/>' +
          '<path d="M144 142 C164 142 164 182 144 182" fill="none" stroke="#c62839" stroke-width="9"/>' +
          '<ellipse cx="115" cy="130" rx="26" ry="7" fill="#fff3e0"/>' +
          '<rect x="158" y="138" width="56" height="64" rx="12" fill="#eab85c"/>' +
          '<path d="M214 150 C232 150 232 186 214 186" fill="none" stroke="#eab85c" stroke-width="8"/>' +
          '<ellipse cx="186" cy="140" rx="25" ry="7" fill="#fff8eb"/>' +
          '<path d="M112 108 Q106 90 118 76 M184 118 Q178 100 190 86" fill="none" stroke="#fff6e5" stroke-width="4" stroke-linecap="round" opacity="0.7"/>',
        'Warm Cocoa'
      )
    },
    {
      caption: 'Cây thông ước nguyện',
      url: makeSampleSvg(
        '#0c2622',
        '#17473a',
        '#69f0ae',
        '<polygon points="150,58 104,132 196,132" fill="#2ebd74"/>' +
          '<polygon points="150,96 92,176 208,176" fill="#22995c"/>' +
          '<polygon points="150,136 80,218 220,218" fill="#187a48"/>' +
          '<rect x="138" y="218" width="24" height="22" fill="#6d4428"/>' +
          '<circle cx="150" cy="54" r="10" fill="#ffe57f"/>' +
          '<circle cx="132" cy="152" r="5.5" fill="#ff5252"/><circle cx="170" cy="168" r="5.5" fill="#ffd740"/>' +
          '<circle cx="122" cy="198" r="5.5" fill="#ff80ab"/><circle cx="176" cy="202" r="5.5" fill="#80d8ff"/>',
        'Christmas Wish'
      )
    },
    {
      caption: 'Người tuyết nhỏ',
      url: makeSampleSvg(
        '#172a4a',
        '#294a78',
        '#b3e5fc',
        '<circle cx="150" cy="186" r="46" fill="#f4f9ff"/>' +
          '<circle cx="150" cy="120" r="33" fill="#ffffff"/>' +
          '<rect x="124" y="78" width="52" height="10" rx="4" fill="#263238"/>' +
          '<rect x="132" y="52" width="36" height="28" rx="4" fill="#37474f"/>' +
          '<path d="M122 144 Q150 156 178 144 L174 176 L158 174 L158 154 L122 154 Z" fill="#d32f2f"/>' +
          '<circle cx="140" cy="114" r="3.5" fill="#1e272c"/><circle cx="160" cy="114" r="3.5" fill="#1e272c"/>' +
          '<polygon points="150,120 168,125 150,129" fill="#ff8f00"/>',
        'Snowy Night'
      )
    },
    {
      caption: 'Quà tặng đêm đông',
      url: makeSampleSvg(
        '#361422',
        '#5e1f32',
        '#ffcf87',
        '<rect x="96" y="122" width="108" height="96" rx="10" fill="#d62839"/>' +
          '<rect x="88" y="106" width="124" height="24" rx="7" fill="#e63946"/>' +
          '<rect x="140" y="106" width="20" height="112" fill="#f6d078"/>' +
          '<rect x="96" y="158" width="108" height="18" fill="#f6d078"/>' +
          '<ellipse cx="132" cy="96" rx="18" ry="11" transform="rotate(-18 132 96)" fill="none" stroke="#f6d078" stroke-width="7"/>' +
          '<ellipse cx="168" cy="96" rx="18" ry="11" transform="rotate(18 168 96)" fill="none" stroke="#f6d078" stroke-width="7"/>',
        'For You'
      )
    },
    {
      caption: 'Tuần lộc mũi đỏ',
      url: makeSampleSvg(
        '#241b18',
        '#463126',
        '#ffd59a',
        '<path d="M116 98 L102 64 M110 82 L94 80 M184 98 L198 64 M190 82 L206 80" stroke="#ffe0b2" stroke-width="7" stroke-linecap="round"/>' +
          '<ellipse cx="150" cy="148" rx="46" ry="50" fill="#c8874b"/>' +
          '<ellipse cx="150" cy="166" rx="30" ry="26" fill="#eac092"/>' +
          '<circle cx="133" cy="134" r="4.5" fill="#26160c"/><circle cx="167" cy="134" r="4.5" fill="#26160c"/>' +
          '<circle cx="150" cy="158" r="11" fill="#ff2a3a"/>' +
          '<circle cx="146" cy="154" r="3.5" fill="#ff9ea6"/>',
        'Merry Noel'
      )
    }
  ];

  var DEFAULT_DATA = {
    recipient: 'Gửi Công Chúa',
    passcode: '2412',
    passHint: 'Gợi ý: Đêm Giáng sinh (2412)',
    santaBanner: 'MERRY CHRISTMAS 2026',
    letterTitle: 'Chào Công Chúa',
    letterBody:
      'Noel này chẳng ước gì cao sang, chỉ mong những mùa đông sau này, khi gió lạnh ùa về, người nắm chặt tay anh vẫn luôn là em. Chúc em một đêm Giáng sinh ngọt ngào như chính nụ cười của em vậy. Yêu em!',
    photos: [],
    featuredIndex: 0
  };

  // Compact 5x7 dot-matrix bitmap font for Santa scene rainbow banner
  var FONT_5X7 = {
    A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
    B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
    C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
    D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
    E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
    F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
    G: ['01111', '10000', '10000', '10111', '10001', '10001', '01111'],
    H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
    I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
    J: ['00111', '00010', '00010', '00010', '10010', '10010', '01100'],
    K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
    L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
    M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
    N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
    O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
    P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
    Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
    R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
    S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
    T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
    U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
    V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
    W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
    X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
    Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
    Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
    '0': ['01110', '10011', '10101', '10101', '11001', '10001', '01110'],
    '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
    '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
    '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
    '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
    '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
    '6': ['01110', '10000', '11110', '10001', '10001', '10001', '01110'],
    '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
    '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
    '9': ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
    '!': ['00100', '00100', '00100', '00100', '00100', '00000', '00100'],
    '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
    ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000']
  };

  // 37 surrounding 1x1 coordinates [col(1..9), row(1..8)] around the 3x3 centerpiece (cols 4..6, rows 3..5)
  var HEART_SMALL_SLOTS = [
    // Row 1 (top two lobes)
    [2, 1], [3, 1], [7, 1], [8, 1],
    // Row 2
    [1, 2], [2, 2], [3, 2], [4, 2], [6, 2], [7, 2], [8, 2], [9, 2],
    // Row 3 (flanking centerpiece)
    [1, 3], [2, 3], [3, 3], [7, 3], [8, 3], [9, 3],
    // Row 4 (flanking centerpiece)
    [1, 4], [2, 4], [3, 4], [7, 4], [8, 4], [9, 4],
    // Row 5 (tapering inward around centerpiece)
    [2, 5], [3, 5], [7, 5], [8, 5],
    // Row 6
    [3, 6], [4, 6], [5, 6], [6, 6], [7, 6],
    // Row 7
    [4, 7], [5, 7], [6, 7],
    // Row 8 (bottom tip)
    [5, 8]
  ];

  function initExperience(initialData, options) {
    var opts = options || {};
    var state = Object.assign({}, DEFAULT_DATA, initialData || {});
    if (!Array.isArray(state.photos)) state.photos = [];

    // Stage enum: 'envelope' | 'keypad' | 'santa' | 'tree' | 'letter' | 'butterflies' | 'heart'
    var currentStage = 'envelope';
    var stageStartMs = performance.now();

    // DOM Elements
    var canvas = document.getElementById('main-canvas');
    var ctx = canvas.getContext('2d');

    var envelopeScreen = document.getElementById('envelope-screen');
    var btnOpenEnvelope = document.getElementById('btn-open-envelope');
    var envelopeBox = document.getElementById('envelope-box');
    var envRecipientText = document.getElementById('env-recipient-text');

    var keypadScreen = document.getElementById('keypad-screen');
    var keypadCard = document.getElementById('keypad-card');
    var keypadHint = document.getElementById('keypad-hint');
    var passDots = document.querySelectorAll('#pass-dots .pass-dot');
    var keypadGrid = document.getElementById('keypad-grid');

    var santaHud = document.getElementById('santa-hud');
    var asciiClock = document.getElementById('ascii-clock');
    var asciiStats = document.getElementById('ascii-stats');
    var btnSkipSanta = document.getElementById('btn-skip-santa');

    var treeHitZone = document.getElementById('tree-hit-zone');
    var treePrompt = document.getElementById('tree-prompt');

    var letterScreen = document.getElementById('letter-screen');
    var emeraldLetterCard = document.getElementById('emerald-letter-card');
    var letterTitleEl = document.getElementById('letter-title');
    var typewriterTextEl = document.getElementById('typewriter-text');
    var typeCursorEl = document.getElementById('type-cursor');
    var btnCloseLetter = document.getElementById('btn-close-letter');

    var heartScreen = document.getElementById('heart-screen');
    var heartGrid = document.getElementById('heart-grid');

    var lightboxModal = document.getElementById('lightbox-modal');
    var lightboxImg = document.getElementById('lightbox-img');
    var lightboxCaption = document.getElementById('lightbox-caption');
    var lightboxCounter = document.getElementById('lightbox-counter');
    var btnLbClose = document.getElementById('btn-lb-close');
    var btnLbPrev = document.getElementById('btn-lb-prev');
    var btnLbNext = document.getElementById('btn-lb-next');

    var btnMusic = document.getElementById('btn-music');
    var musicIcon = document.getElementById('music-icon');
    var btnReplay = document.getElementById('btn-replay');

    var width = window.innerWidth;
    var height = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Hash helper so exported HTML doesn't expose raw 4-digit passcode
    function hashPin(s) {
      s = String(s || '').trim();
      var h1 = 0x811c9dc5;
      var h2 = 0x2545f491;
      for (var i = 0; i < s.length; i++) {
        var c = s.charCodeAt(i);
        h1 = Math.imul(h1 ^ c, 16777619);
        h2 = Math.imul(h2 ^ c, 2246822507) ^ (h2 >>> 13);
      }
      return (h1 >>> 0).toString(16) + (h2 >>> 0).toString(16);
    }

    function hasPassLock() {
      return !!(state.passHash || String(state.passcode || '').trim());
    }

    function checkPinMatch(pin) {
      var target = state.passHash || hashPin(state.passcode);
      return hashPin(pin) === target;
    }

    function activePhotoList() {
      if (state.photos && state.photos.length > 0) {
        return state.photos;
      }
      return SAMPLE_PHOTOS;
    }

    // =========================================================================
    // WEB AUDIO API MUSIC BOX ("Jingle Bells" crystal celesta + warm bass)
    // =========================================================================
    var musicBox = (function () {
      var audioCtx = null;
      var playing = false;
      var timer = null;
      var idx = 0;

      // [melodyHz, bassHz, beats]
      var score = [
        [659.25, 261.63, 1], [659.25, 0, 1], [659.25, 196.0, 2],
        [659.25, 261.63, 1], [659.25, 0, 1], [659.25, 196.0, 2],
        [659.25, 261.63, 1], [783.99, 0, 1], [523.25, 196.0, 1.5], [587.33, 0, 0.5],
        [659.25, 261.63, 3], [0, 196.0, 1],
        [698.46, 174.61, 1], [698.46, 0, 1], [698.46, 261.63, 1.5], [698.46, 0, 0.5],
        [698.46, 174.61, 1], [659.25, 261.63, 1], [659.25, 0, 1], [659.25, 0, 0.5], [659.25, 0, 0.5],
        [659.25, 196.0, 1], [587.33, 0, 1], [587.33, 246.94, 1], [659.25, 0, 1],
        [587.33, 196.0, 2], [783.99, 293.66, 2],
        [659.25, 261.63, 1], [659.25, 0, 1], [659.25, 196.0, 2],
        [659.25, 261.63, 1], [659.25, 0, 1], [659.25, 196.0, 2],
        [659.25, 261.63, 1], [783.99, 0, 1], [523.25, 196.0, 1.5], [587.33, 0, 0.5],
        [659.25, 261.63, 3], [0, 196.0, 1],
        [698.46, 174.61, 1], [698.46, 0, 1], [698.46, 261.63, 1.5], [698.46, 0, 0.5],
        [698.46, 174.61, 1], [659.25, 261.63, 1], [659.25, 0, 1], [659.25, 0, 1],
        [783.99, 196.0, 1], [783.99, 0, 1], [698.46, 246.94, 1], [587.33, 0, 1],
        [523.25, 261.63, 3.5], [0, 0, 0.5]
      ];

      function chime(freq, gainPeak, dur, wave) {
        if (!audioCtx || !freq) return;
        var t0 = audioCtx.currentTime;
        var osc = audioCtx.createOscillator();
        var g = audioCtx.createGain();
        osc.type = wave || 'triangle';
        osc.frequency.setValueAtTime(freq, t0);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(gainPeak, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.start(t0);
        osc.stop(t0 + dur + 0.04);
      }

      function step() {
        if (!playing) return;
        var n = score[idx % score.length];
        var beatMs = 250;
        var durSec = (n[2] * beatMs) / 1000;
        if (n[0]) {
          chime(n[0], 0.075, durSec * 1.5, 'triangle');
          chime(n[0] * 2, 0.018, durSec * 0.85, 'sine');
        }
        if (n[1]) {
          chime(n[1], 0.04, durSec * 1.9, 'sine');
        }
        idx++;
        timer = setTimeout(step, n[2] * beatMs);
      }

      function ensureCtx() {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        return true;
      }

      return {
        playBeep: function (freq, dur) {
          if (!ensureCtx()) return;
          chime(freq || 880, 0.05, dur || 0.14, 'sine');
        },
        start: function () {
          if (playing) return;
          if (!ensureCtx()) return;
          playing = true;
          musicIcon.textContent = '🔊';
          step();
        },
        toggle: function () {
          if (!ensureCtx()) return;
          if (playing) {
            playing = false;
            clearTimeout(timer);
            musicIcon.textContent = '🔇';
          } else {
            playing = true;
            musicIcon.textContent = '🔊';
            step();
          }
        }
      };
    })();

    btnMusic.addEventListener('click', function () {
      musicBox.toggle();
    });

    // =========================================================================
    // STAGE 0 & 1: ENVELOPE -> 4-DOT NUMERIC KEYPAD
    // =========================================================================
    var enteredPin = '';
    var envelopeBusy = false;
    var keypadLocked = false;

    function syncStaticTexts() {
      envRecipientText.textContent = state.recipient || 'Gửi người thương';
      keypadHint.textContent = state.passHint || '';
      letterTitleEl.textContent = state.letterTitle || 'Chào Công Chúa';
    }

    function updatePinDots(isError) {
      for (var i = 0; i < passDots.length; i++) {
        passDots[i].classList.toggle('filled', !isError && i < enteredPin.length);
        passDots[i].classList.toggle('error', !!isError);
      }
    }

    function pushDigit(d) {
      if (currentStage !== 'keypad' || keypadLocked) return;
      var maxLen = Math.max(1, Math.min(4, (String(state.passcode || '2412').trim().length) || 4));
      if (state.passHash) maxLen = 4;
      if (enteredPin.length >= maxLen) return;

      enteredPin += d;
      musicBox.playBeep(660 + enteredPin.length * 90, 0.11);
      updatePinDots(false);

      if (enteredPin.length === maxLen) {
        keypadLocked = true;
        setTimeout(function () {
          if (checkPinMatch(enteredPin)) {
            musicBox.playBeep(1046.5, 0.28);
            keypadCard.classList.add('unlocked');
            spawnBurst(width * 0.5, height * 0.5, 42, ['#39e58c', '#ffe89c', '#ffffff']);
            spawnRing(width * 0.5, height * 0.5, Math.min(width, height) * 0.42, '#5effb0');
            setTimeout(function () {
              keypadCard.classList.remove('unlocked');
              keypadLocked = false;
              enterStage('santa');
            }, 420);
          } else {
            musicBox.playBeep(220, 0.24);
            updatePinDots(true);
            keypadCard.classList.remove('shake');
            void keypadCard.offsetWidth;
            keypadCard.classList.add('shake');
            setTimeout(function () {
              enteredPin = '';
              updatePinDots(false);
              keypadLocked = false;
            }, 520);
          }
        }, 180);
      }
    }

    function popDigit() {
      if (currentStage !== 'keypad' || keypadLocked || !enteredPin.length) return;
      enteredPin = enteredPin.slice(0, -1);
      updatePinDots(false);
    }

    keypadGrid.addEventListener('click', function (e) {
      var btn = e.target.closest('button');
      if (!btn) return;
      var d = btn.getAttribute('data-digit');
      if (d !== null) {
        pushDigit(d);
      } else if (btn.getAttribute('data-action') === 'back') {
        popDigit();
      }
    });

    window.addEventListener('keydown', function (e) {
      if (currentStage === 'keypad') {
        if (e.key >= '0' && e.key <= '9') {
          pushDigit(e.key);
        } else if (e.key === 'Backspace') {
          popDigit();
        }
      } else if (e.key === 'Escape' && lightboxModal.classList.contains('open')) {
        closeLightbox();
      } else if (lightboxModal.classList.contains('open')) {
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
      }
    });

    btnOpenEnvelope.addEventListener('pointermove', function (e) {
      if (envelopeBusy) return;
      var rect = envelopeBox.getBoundingClientRect();
      var nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      var ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      envelopeBox.style.transform =
        'rotateY(' + (nx * 11).toFixed(1) + 'deg) rotateX(' + (-ny * 8).toFixed(1) + 'deg) scale(1.03)';
    });

    btnOpenEnvelope.addEventListener('pointerleave', function () {
      envelopeBox.style.transform = '';
    });

    btnOpenEnvelope.addEventListener('click', function () {
      if (envelopeBusy) return;
      envelopeBusy = true;
      envelopeBox.style.transform = '';
      envelopeBox.classList.add('opening');
      var rect = envelopeBox.getBoundingClientRect();
      spawnBurst(
        rect.left + rect.width * 0.5,
        rect.top + rect.height * 0.56,
        36,
        ['#ffe89c', '#ffffff', '#ff7088', '#ffd166']
      );
      musicBox.playBeep(784, 0.18);
      setTimeout(function () {
        if (hasPassLock()) {
          enterStage('keypad');
        } else {
          enterStage('santa');
        }
      }, 1050);
    });

    // =========================================================================
    // STAGE 2: VIDEO 1 (@dwcminh.ascii) — 3D DOT-MATRIX SANTA FLYOVER (PRO DESIGN)
    // =========================================================================
    // 42 columns x 16 rows (every row length === 42), flying left -> right
    var SLEIGH_SPRITE = [
      '.........EEYE..CCWC.......................',
      '........EYYYE.CWMWC.......................',
      '..YY...GGGGGGUUCCCC.......................',
      '.YOOY.GGGGGGGGGGGGU.......................',
      'YRRRY.GGGGGGGGGGGUU.............YYO.......',
      'YHRRRYYGGGGGGGGGGUU............YHHYY......',
      '.YHRRRRGGGGGGGGGGU............YHRRRY......',
      '..YHRRRRRRRRRRRRRRYYYYYYYYYYYYHRRRY.......',
      '...YHRRRRRRRRRRRRRRRRRRRRRRRRRRRRRY.......',
      '....YRRRRYYRRRRRYYRRRRRYYRRRRRRRDY........',
      '.....YDRRRRRRRRRRRRRRRRRRRRRRRDDY.........',
      '......YDDDDDDDDDDDDDDDDDDDDDDDDY.....YYY..',
      '.........YO........YO........YO.....YO..Y.',
      '..Y.....YO........YO........YO.........YO.',
      '...YYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYO..',
      '..OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO....'
    ];

    // 22 columns x 15 rows (every row length === 22)
    var SANTA_SPRITE = [
      '..WW..................',
      '.WWSRRRR..............',
      '..SSRRRRRRR...........',
      '....HRRRRRRRR.........',
      '....RRRRRRRRRD........',
      '....WWWWWWWWWWW.......',
      '.....SWWFFFFKFF.......',
      '.....SWFFPPFFPFQ......',
      '.....SSWWWWWWWWWW.....',
      '......SWWWWWWWWW......',
      '.....HRRWWWWWWWR......',
      '....HRRRRRWWWRRRD.....',
      '....RRRRKKKKYKKRD.....',
      '....RRRRRRWWWRRRD.....',
      '....RRRRRRWWWRRDD.....'
    ];

    // 30 columns x 12 rows (every row length === 30)
    var DEER_SPRITE = [
      '...............A...A..A.......',
      '................AA..AA.A......',
      '.................AAAA.AA......',
      '..................LLTTT.......',
      '..................TTTTKTLL....',
      '.................TTTTTTTTQQ...',
      '.................TTTTTYY......',
      '.WL.............TTTTTLYT......',
      '..LLTTTTTTTTTTTTTTTLLT........',
      '...TTTTRRYRRRRTTTTTTLL........',
      '...NNNTTTTTTTTTTTTLLL.........',
      '....NNLLLLLLLLLLLNN...........'
    ];

    var SPRITE_COLORS = {
      R: '#f22c38', // Christmas crimson
      D: '#9e1320', // Deep crimson shadow
      H: '#ff6b72', // Highlight coral-red
      W: '#ffffff', // Crisp white snow / beard / fur trim
      S: '#d8e6f7', // Soft ice-white beard shadow
      Y: '#ffd84d', // Bright gold trim & runners
      O: '#d9981e', // Burnished bronze-gold shadow
      F: '#ffbe9e', // Warm face
      P: '#ff7b89', // Rosy cheeks & tip of nose
      K: '#182032', // Dark eyes, belt & hooves
      G: '#b87230', // Toy sack leather
      U: '#7a4518', // Toy sack crease shadow
      E: '#2ee592', // Emerald gift box
      C: '#4ecbff', // Ice-blue gift box
      M: '#ff73b9', // Rose-pink gift ribbon
      T: '#e09348', // Reindeer amber-tan
      N: '#a65d24', // Reindeer chestnut shadow
      L: '#ffe0a6', // Reindeer cream chest & belly
      A: '#fff0c4', // Ivory antlers
      Q: '#ff2438'  // Rudolph glowing red nose
    };

    var santaState = {
      dust: [],
      gifts: [],
      sparks: [],
      rockets: [],
      fireworks: [],
      droppedMask: {},
      launchedMask: {}
    };

    function resetSantaScene() {
      santaState.dust = [];
      santaState.gifts = [];
      santaState.sparks = [];
      santaState.rockets = [];
      santaState.fireworks = [];
      santaState.droppedMask = {};
      santaState.launchedMask = {};
    }

    function hillHeightAt(col, cols, scrollCols) {
      var x = (col + scrollCols) * 0.045;
      var h =
        Math.sin(x) * 6.5 +
        Math.sin(x * 2.15 + 1.3) * 3.8 +
        Math.cos(x * 0.55 - 0.7) * 5.2;
      return h;
    }

    function renderSantaAsciiFrame(elapsedSec, dt) {
      var cell = Math.max(3, Math.min(6, Math.floor(Math.min(width / 136, height / 102))));
      var cols = Math.ceil(width / cell);
      var rows = Math.ceil(height / cell);
      var dotSize = Math.max(2.5, cell * 0.88);

      // Deep night terminal background
      ctx.fillStyle = '#02050e';
      ctx.fillRect(0, 0, width, height);

      var dotCounter = 0;
      function plotCell(c, r, color, alpha, scale) {
        if (c < 0 || c >= cols || r < 0 || r >= rows) return;
        dotCounter++;
        var sz = dotSize * (scale || 1);
        var px = c * cell + (cell - sz) * 0.5;
        var py = r * cell + (cell - sz) * 0.5;
        if (alpha !== undefined && alpha < 0.99) {
          ctx.globalAlpha = Math.max(0, alpha);
          ctx.fillStyle = color;
          ctx.fillRect(px, py, sz, sz);
          ctx.globalAlpha = 1;
        } else {
          ctx.fillStyle = color;
          ctx.fillRect(px, py, sz, sz);
        }
      }

      // 1. Grid-snapped twinkling stars
      var starCount = 95;
      for (var s = 0; s < starCount; s++) {
        var sc = (s * 73 + 19) % cols;
        var sr = (s * 41 + 7) % Math.floor(rows * 0.68);
        var tw = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(elapsedSec * (1.5 + (s % 5) * 0.4) + s));
        plotCell(sc, sr, '#dbe9ff', tw, 0.75);
      }

      // 2. Dot-Matrix Full Moon (Upper Right)
      var moonC = Math.floor(cols * 0.68);
      var moonR = Math.floor(rows * 0.16);
      var moonRad = Math.max(6, Math.floor(Math.min(cols, rows) * 0.065));

      var moonGlow = ctx.createRadialGradient(
        moonC * cell,
        moonR * cell,
        moonRad * cell * 0.4,
        moonC * cell,
        moonR * cell,
        moonRad * cell * 2.8
      );
      moonGlow.addColorStop(0, 'rgba(225, 238, 255, 0.24)');
      moonGlow.addColorStop(1, 'rgba(225, 238, 255, 0)');
      ctx.fillStyle = moonGlow;
      ctx.beginPath();
      ctx.arc(moonC * cell, moonR * cell, moonRad * cell * 2.8, 0, Math.PI * 2);
      ctx.fill();

      for (var dy = -moonRad; dy <= moonRad; dy++) {
        for (var dx = -moonRad; dx <= moonRad; dx++) {
          var dist2 = dx * dx + dy * dy;
          if (dist2 <= moonRad * moonRad) {
            var isCrater =
              (dx - 2) * (dx - 2) + (dy + 1) * (dy + 1) <= 5 ||
              (dx + 3) * (dx + 3) + (dy - 2) * (dy - 2) <= 3;
            plotCell(moonC + dx, moonR + dy, isCrater ? '#c5d4ea' : '#ffffff', 0.96, 0.95);
          }
        }
      }

      // 2b. Subtle volumetric moonbeams slanting toward mountains
      ctx.save();
      var beamGrad = ctx.createLinearGradient(moonC * cell, moonR * cell, cols * cell * 0.35, rows * cell * 0.85);
      beamGrad.addColorStop(0, 'rgba(200, 226, 255, 0.11)');
      beamGrad.addColorStop(1, 'rgba(200, 226, 255, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo((moonC - moonRad) * cell, moonR * cell);
      ctx.lineTo((moonC + moonRad) * cell, moonR * cell);
      ctx.lineTo(width * 0.82, height * 0.88);
      ctx.lineTo(width * 0.25, height * 0.88);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 3. Two-Layer Parallax Blue Dot-Matrix Mountain Hills + Tiny Pine Silhouettes
      var farScroll = elapsedSec * 5.5;
      var farBaseRow = Math.floor(rows * 0.72);
      for (var fc = 0; fc < cols; fc++) {
        var fTop = Math.floor(farBaseRow - hillHeightAt(fc + 40, cols, farScroll) * 0.85);
        var fMax = Math.min(rows - 1, fTop + 14);
        for (var fr = fTop; fr <= fMax; fr++) {
          plotCell(fc, fr, fr === fTop ? '#3d63ad' : '#13244b', 0.55, 0.78);
        }
      }

      var scrollCols = elapsedSec * 14;
      var baseHillRow = Math.floor(rows * 0.78);
      for (var c = 0; c < cols; c++) {
        var topR = Math.floor(baseHillRow - hillHeightAt(c, cols, scrollCols));
        var maxDepth = Math.min(rows - 1, topR + 22);
        for (var r = topR; r <= maxDepth; r++) {
          var depth = r - topR;
          var hCol =
            depth === 0
              ? '#a8ccff'
              : depth < 3
              ? '#4f7ee0'
              : depth < 8
              ? '#294b94'
              : depth < 14
              ? '#182c5e'
              : '#0d1938';
          plotCell(c, r, hCol, 0.94, 0.88);
        }
        // Tiny dot-matrix pine trees dotting the ridge every 19 world columns
        var worldC = Math.floor(c + scrollCols);
        if (worldC % 19 === 0) {
          plotCell(c, topR - 3, '#38c78a', 0.85, 0.78);
          plotCell(c, topR - 2, '#229968', 0.85, 0.85);
          plotCell(c - 1, topR - 1, '#1a7a52', 0.8, 0.8);
          plotCell(c, topR - 1, '#26ad76', 0.85, 0.85);
          plotCell(c + 1, topR - 1, '#1a7a52', 0.8, 0.8);
        }
      }

      // 4. Santa + Sleigh + Reindeer Team Trajectory (110-col spacious convoy, no overlap!)
      var convoyCols = 110;
      var baseCenterStart = Math.max(6, Math.floor((cols - convoyCols) * 0.42));
      var exitBoost = elapsedSec > 11.0 ? Math.pow((elapsedSec - 11.0) / 2.3, 2.1) * cols * 0.95 : 0;
      var entrySlide = elapsedSec < 1.6 ? -(1 - elapsedSec / 1.6) * 22 : 0;
      var sleighBaseC = Math.floor(baseCenterStart + entrySlide + exitBoost);
      var waveOffset = Math.sin(elapsedSec * 2.4) * 3.2;
      var sleighBaseR = Math.floor(rows * 0.36 + waveOffset - exitBoost * 0.14);

      function drawSprite(sprite, originC, originR, revealProgress, flipScale, remap) {
        if (revealProgress <= 0) return;
        for (var sy = 0; sy < sprite.length; sy++) {
          var line = sprite[sy];
          for (var sx = 0; sx < line.length; sx++) {
            var ch = line.charAt(sx);
            if (ch === '.') continue;
            var hash = ((sx * 37 + sy * 17) % 29) / 29;
            if (hash > revealProgress) continue;
            var mappedCh = remap && remap[ch] ? remap[ch] : ch;
            var colHex = SPRITE_COLORS[mappedCh] || '#ffffff';
            if (revealProgress - hash < 0.12 && revealProgress < 1) {
              colHex = '#ffffff';
            }
            plotCell(originC + sx, originR + sy, colHex, 1, flipScale || 0.96);
          }
        }
      }

      // Materialization timeline matching Video 1
      var sleighReveal = Math.min(1, elapsedSec / 1.1);
      var santaReveal = Math.min(1, Math.max(0, (elapsedSec - 0.65) / 0.95));
      var deer1Reveal = Math.min(1, Math.max(0, (elapsedSec - 1.35) / 0.95));
      var deer2Reveal = Math.min(1, Math.max(0, (elapsedSec - 1.75) / 0.95));
      var reinsReveal = Math.min(1, Math.max(0, (elapsedSec - 2.3) / 0.6));

      // Spawn golden stardust behind sleigh runners
      if (sleighBaseC > -14 && sleighBaseC < cols + 14) {
        for (var di = 0; di < 4; di++) {
          santaState.dust.push({
            c: sleighBaseC + 1 + Math.random() * 5,
            r: sleighBaseR + 13 + (Math.random() - 0.5) * 2.6,
            vc: -(7 + Math.random() * 11),
            vr: (Math.random() - 0.35) * 2.4,
            life: 1,
            color: Math.random() < 0.72 ? '#ffd84d' : '#fff4c2'
          });
        }
      }

      // Update & draw golden stardust trail
      for (var u = santaState.dust.length - 1; u >= 0; u--) {
        var pt = santaState.dust[u];
        pt.c += pt.vc * dt;
        pt.r += pt.vr * dt;
        pt.life -= dt * 0.72;
        if (pt.life <= 0) {
          santaState.dust.splice(u, 1);
          continue;
        }
        plotCell(Math.round(pt.c), Math.round(pt.r), pt.color, pt.life * 0.9, 0.82);
      }

      // Articulated 4-leg galloping reindeer (depth shaded rear companion + glowing lead Rudolph)
      var REAR_REMAP = { T: 'N', L: 'T', Q: 'N', A: 'L' };
      function drawAnimatedReindeer(dc, dr, reveal, phase, isLead) {
        if (reveal <= 0) return;
        drawSprite(DEER_SPRITE, dc, dr, reveal, 0.96, isLead ? null : REAR_REMAP);

        var stride = Math.sin(elapsedSec * 9.2 + phase);
        var strideFar = Math.sin(elapsedSec * 9.2 + phase + 0.85);
        var fReach = Math.round(stride * 3);
        var bKick = -Math.round(stride * 3);
        var f2Reach = Math.round(strideFar * 2.4);
        var b2Kick = -Math.round(strideFar * 2.4);
        var bodyMain = isLead ? '#e09348' : '#a65d24';
        var bodyDark = isLead ? '#a65d24' : '#733d15';
        var hoofCol = '#182032';

        // Far pair
        plotCell(dc + 15 + Math.round(f2Reach * 0.3), dr + 12, bodyDark, reveal, 0.9);
        plotCell(dc + 15 + Math.round(f2Reach * 0.7), dr + 13, bodyDark, reveal, 0.88);
        plotCell(dc + 15 + f2Reach, dr + 14, hoofCol, reveal, 0.86);

        plotCell(dc + 8 + Math.round(b2Kick * 0.3), dr + 12, bodyDark, reveal, 0.9);
        plotCell(dc + 8 + Math.round(b2Kick * 0.7), dr + 13, bodyDark, reveal, 0.88);
        plotCell(dc + 8 + b2Kick, dr + 14, hoofCol, reveal, 0.86);

        // Near pair (full stride)
        plotCell(dc + 17 + Math.round(fReach * 0.35), dr + 12, bodyMain, reveal, 0.95);
        plotCell(dc + 17 + Math.round(fReach * 0.75), dr + 13, bodyMain, reveal, 0.94);
        plotCell(dc + 17 + fReach + (stride > 0 ? 1 : 0), dr + 14, bodyDark, reveal, 0.92);
        plotCell(dc + 17 + fReach + (stride > 0 ? 2 : -1), dr + 15, hoofCol, reveal, 0.9);

        plotCell(dc + 6 + Math.round(bKick * 0.35), dr + 12, bodyMain, reveal, 0.95);
        plotCell(dc + 6 + Math.round(bKick * 0.75), dr + 13, bodyDark, reveal, 0.94);
        plotCell(dc + 6 + bKick + (stride > 0 ? -1 : 0), dr + 14, bodyDark, reveal, 0.92);
        plotCell(dc + 6 + bKick + (stride > 0 ? -2 : 1), dr + 15, hoofCol, reveal, 0.9);

        if (isLead) {
          var noseX = (dc + 26) * cell;
          var noseY = (dr + 5) * cell;
          var ng = ctx.createRadialGradient(noseX, noseY, 1, noseX, noseY, cell * 4.6);
          ng.addColorStop(0, 'rgba(255, 36, 56, ' + (0.82 * reveal).toFixed(2) + ')');
          ng.addColorStop(1, 'rgba(255, 36, 56, 0)');
          ctx.fillStyle = ng;
          ctx.beginPath();
          ctx.arc(noseX, noseY, cell * 4.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 5-col clean gap between deer1 (46..75) and deer2 (80..109) so silhouettes never collide
      var deer1C = sleighBaseC + 46;
      var deer1R = Math.floor(sleighBaseR - 2 + Math.sin(elapsedSec * 2.4 + 0.9) * 2.1);
      var deer2C = sleighBaseC + 80;
      var deer2R = Math.floor(sleighBaseR - 5 + Math.sin(elapsedSec * 2.4 + 1.7) * 2.4);

      drawAnimatedReindeer(deer1C, deer1R, deer1Reveal, 0, false);
      drawAnimatedReindeer(deer2C, deer2R, deer2Reveal, 1.8, true);

      // Draw Santa inside carriage first, then Sleigh outer body + toy sack, then animated arm!
      drawSprite(SANTA_SPRITE, sleighBaseC + 16, sleighBaseR - 7, santaReveal, 0.96);
      drawSprite(SLEIGH_SPRITE, sleighBaseC, sleighBaseR, sleighReveal, 0.96);

      // Santa's forward arm holding reins + waving/tossing arm when dropping gifts
      var dropTimes = [2.7, 3.7, 4.7, 5.7, 6.7];
      var waveAmt = 0;
      for (var wt = 0; wt < dropTimes.length; wt++) {
        var dtDrop = elapsedSec - dropTimes[wt];
        if (dtDrop >= -0.32 && dtDrop <= 0.45) {
          waveAmt = Math.max(waveAmt, Math.sin(((dtDrop + 0.32) / 0.77) * Math.PI));
        }
      }
      if (santaReveal > 0.6) {
        // Forward rein-holding arm
        plotCell(sleighBaseC + 25, sleighBaseR + 4, '#ff6b72', santaReveal, 0.95);
        plotCell(sleighBaseC + 26, sleighBaseR + 4, '#f22c38', santaReveal, 0.95);
        plotCell(sleighBaseC + 27, sleighBaseR + 4, '#f22c38', santaReveal, 0.95);
        plotCell(sleighBaseC + 28, sleighBaseR + 4, '#f22c38', santaReveal, 0.95);
        plotCell(sleighBaseC + 29, sleighBaseR + 4, '#ffffff', santaReveal, 0.95);
        plotCell(sleighBaseC + 30, sleighBaseR + 4, '#ffd84d', santaReveal, 0.95);
        // Waving / tossing arm
        if (waveAmt > 0.2) {
          var lift = Math.round(waveAmt * 3);
          plotCell(sleighBaseC + 21, sleighBaseR + 3 - Math.round(lift * 0.4), '#f22c38', santaReveal, 0.95);
          plotCell(sleighBaseC + 20, sleighBaseR + 2 - Math.round(lift * 0.7), '#f22c38', santaReveal, 0.95);
          plotCell(sleighBaseC + 19, sleighBaseR + 1 - lift, '#ffffff', santaReveal, 0.95);
          plotCell(sleighBaseC + 18, sleighBaseR - lift, '#ffd84d', santaReveal, 0.95);
        }
      }

      // Soft warm glow around sleigh & Santa
      if (sleighBaseC < cols) {
        var sgX = (sleighBaseC + 24) * cell;
        var sgY = (sleighBaseR + 5) * cell;
        var sg = ctx.createRadialGradient(sgX, sgY, 6, sgX, sgY, cell * 28);
        sg.addColorStop(0, 'rgba(255, 195, 95, 0.16)');
        sg.addColorStop(1, 'rgba(255, 195, 95, 0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(sgX, sgY, cell * 28, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dual Red/Gold Reins + Under-Harness Traces connecting Sleigh & Reindeer
      if (reinsReveal > 0) {
        var handC = sleighBaseC + 30;
        var handR = sleighBaseR + 4;
        var targets = [
          { tc: deer1C + 21, tr: deer1R + 6, sag: 2.0 },
          { tc: deer2C + 21, tr: deer2R + 6, sag: 3.0 }
        ];
        for (var ti = 0; ti < targets.length; ti++) {
          var tg = targets[ti];
          var steps = Math.max(8, Math.floor((tg.tc - handC) * reinsReveal));
          for (var rs = 0; rs <= steps; rs++) {
            var rt = rs / Math.max(1, tg.tc - handC);
            var rc = Math.round(handC + (tg.tc - handC) * rt);
            var sag = Math.sin(rt * Math.PI) * tg.sag;
            var rr = Math.round(handR + (tg.tr - handR) * rt + sag);
            plotCell(rc, rr, rs % 6 === 0 ? '#ffd84d' : '#ff4757', 0.95, 0.8);
          }
        }
        // Golden harness trace from prow -> deer1 -> deer2
        var prowC = sleighBaseC + 34;
        var prowR = sleighBaseR + 8;
        var harEndC = deer2C + 17;
        var harEndR = deer2R + 9;
        var hSteps = Math.max(6, Math.floor((harEndC - prowC) * reinsReveal));
        for (var hs = 0; hs <= hSteps; hs++) {
          var ht = hs / Math.max(1, harEndC - prowC);
          var hc = Math.round(prowC + (harEndC - prowC) * ht);
          var hr = Math.round(prowR + (harEndR - prowR) * ht + Math.sin(ht * Math.PI) * 1.4);
          plotCell(hc, hr, '#d9981e', 0.65, 0.72);
        }
      }

      // 5. Dropping 5 Colorful 4x4 Glowing Presents (t = 2.7s .. 6.7s)
      var droppedCount = 0;
      var dropPalette = ['#ff4757', '#2ee592', '#4ecbff', '#ff73b9'];
      for (var k = 0; k < dropTimes.length; k++) {
        if (elapsedSec >= dropTimes[k]) {
          droppedCount++;
          if (!santaState.droppedMask[k]) {
            santaState.droppedMask[k] = true;
            santaState.gifts.push({
              c: sleighBaseC + 18,
              r: sleighBaseR + 5,
              vc: 4 + (k % 3) * 1.5,
              vr: -3.2,
              boxCol: dropPalette[k % dropPalette.length]
            });
          }
        }
      }

      for (var gi = santaState.gifts.length - 1; gi >= 0; gi--) {
        var gf = santaState.gifts[gi];
        gf.vr += 24 * dt;
        gf.c += gf.vc * dt;
        gf.r += gf.vr * dt;
        var groundR = Math.floor(baseHillRow - hillHeightAt(Math.round(gf.c), cols, scrollCols));

        if (gf.r >= groundR - 1) {
          for (var sp = 0; sp < 28; sp++) {
            var ang = -Math.PI * Math.random();
            var spd = 6 + Math.random() * 18;
            santaState.sparks.push({
              c: gf.c,
              r: groundR - 1,
              vc: Math.cos(ang) * spd,
              vr: Math.sin(ang) * spd - 4,
              life: 1,
              color: sp % 3 === 0 ? '#ffe57f' : sp % 4 === 0 ? gf.boxCol : '#ffffff'
            });
          }
          santaState.gifts.splice(gi, 1);
          continue;
        }

        // Draw 4x4 colorful gift box + cross ribbon + 2 bow dots on top
        var gc = Math.round(gf.c);
        var gr = Math.round(gf.r);
        for (var oy = -1; oy <= 2; oy++) {
          for (var ox = -1; ox <= 2; ox++) {
            var isRibbon = ox === 0 || oy === 0;
            plotCell(gc + ox, gr + oy, isRibbon ? '#ffe066' : gf.boxCol, 1, 0.96);
          }
        }
        plotCell(gc - 1, gr - 2, '#ffe066', 0.95, 0.85);
        plotCell(gc + 1, gr - 2, '#ffe066', 0.95, 0.85);
      }

      // 6. Fireworks Launching from Behind Hills (t = 7.2s .. 10.6s)
      var rocketSchedule = [
        { t: 7.2, xFrac: 0.34, hue: 345 },
        { t: 7.9, xFrac: 0.62, hue: 45 },
        { t: 8.6, xFrac: 0.48, hue: 160 },
        { t: 9.3, xFrac: 0.76, hue: 205 },
        { t: 10.0, xFrac: 0.24, hue: 285 }
      ];

      for (var rk = 0; rk < rocketSchedule.length; rk++) {
        var spec = rocketSchedule[rk];
        if (elapsedSec >= spec.t && !santaState.launchedMask[rk]) {
          santaState.launchedMask[rk] = true;
          santaState.rockets.push({
            c: Math.floor(cols * spec.xFrac),
            r: baseHillRow - 2,
            targetR: Math.floor(rows * (0.18 + (rk % 3) * 0.07)),
            vr: -(34 + (rk % 2) * 5),
            hue: spec.hue
          });
        }
      }

      for (var ri = santaState.rockets.length - 1; ri >= 0; ri--) {
        var roc = santaState.rockets[ri];
        roc.r += roc.vr * dt;
        plotCell(roc.c, Math.round(roc.r), '#fff5cc', 1, 1.05);
        plotCell(roc.c, Math.round(roc.r) + 1, '#ff9f43', 0.85, 0.85);
        plotCell(roc.c, Math.round(roc.r) + 2, '#ff5252', 0.55, 0.7);

        if (roc.r <= roc.targetR) {
          // Primary multi-ring bloom + secondary crackle sparks
          for (var fp = 0; fp < 64; fp++) {
            var fang = (fp / 64) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
            var ringLayer = fp % 2 === 0 ? 1 : 0.56;
            var fspd = (8 + Math.random() * 17) * ringLayer;
            var hShift = (roc.hue + (fp % 6) * 18) % 360;
            santaState.fireworks.push({
              c: roc.c,
              r: roc.r,
              vc: Math.cos(fang) * fspd,
              vr: Math.sin(fang) * fspd,
              life: 1.08,
              color: fp % 7 === 0 ? '#ffffff' : 'hsl(' + hShift + ', 96%, 70%)'
            });
          }
          // Soft ambient sky flash on firework burst
          var fx = roc.c * cell;
          var fy = roc.r * cell;
          var fg = ctx.createRadialGradient(fx, fy, 4, fx, fy, cell * 28);
          fg.addColorStop(0, 'hsla(' + roc.hue + ', 95%, 70%, 0.28)');
          fg.addColorStop(1, 'hsla(' + roc.hue + ', 95%, 70%, 0)');
          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.arc(fx, fy, cell * 28, 0, Math.PI * 2);
          ctx.fill();
          santaState.rockets.splice(ri, 1);
        }
      }

      // Update & draw gift sparks + firework shells
      var activeSparkles = 0;
      function stepSparkList(arr, gravity) {
        for (var i = arr.length - 1; i >= 0; i--) {
          var p = arr[i];
          p.vr += gravity * dt;
          p.vc *= 0.985;
          p.c += p.vc * dt;
          p.r += p.vr * dt;
          p.life -= dt * 0.62;
          if (p.life <= 0) {
            arr.splice(i, 1);
            continue;
          }
          activeSparkles++;
          plotCell(Math.round(p.c), Math.round(p.r), p.color, Math.min(1, p.life * 1.15), 0.9);
        }
      }
      stepSparkList(santaState.sparks, 22);
      stepSparkList(santaState.fireworks, 9);

      // 7. Rainbow Dot-Matrix Typewriter Banner ("MERRY CHRISTMAS 2026")
      if (elapsedSec >= 7.6) {
        var text = String(state.santaBanner || 'MERRY CHRISTMAS 2026').toUpperCase();
        var revealChars = Math.min(text.length, Math.floor((elapsedSec - 7.6) * 6.5) + 1);
        var glyphStep = 6; // 5 cols + 1 space
        var totalBannerCols = text.length * glyphStep - 1;
        // Scale down spacing slightly on narrow mobile screens
        var startC = Math.max(2, Math.floor((cols - totalBannerCols) * 0.5));
        var bannerR = Math.floor(rows * 0.58);

        for (var ci = 0; ci < revealChars; ci++) {
          var chKey = text.charAt(ci);
          var glyph = FONT_5X7[chKey] || FONT_5X7[' '];
          var hue = (ci * 22 - elapsedSec * 70 + 360) % 360;
          var charColor = 'hsl(' + hue + ', 95%, 70%)';

          for (var gy = 0; gy < 7; gy++) {
            var grow = glyph[gy];
            for (var gx = 0; gx < 5; gx++) {
              if (grow.charAt(gx) === '1') {
                plotCell(startC + ci * glyphStep + gx, bannerR + gy, charColor, 0.98, 0.95);
              }
            }
          }
        }
      }

      // Update @dwcminh.ascii style telemetry HUD
      var alt = Math.round(1180 + Math.sin(elapsedSec * 2.4) * 140 + exitBoost * 6);
      asciiClock.textContent = '• t ' + elapsedSec.toFixed(2) + 's';
      asciiStats.textContent =
        'altitude ' +
        alt.toLocaleString('en-US') +
        ' m   presents ' +
        droppedCount +
        '   sparkles ' +
        activeSparkles +
        '   dots ' +
        dotCounter.toLocaleString('en-US');

      // Soft cross-fade transition glow at the end (12.6s -> 13.4s)
      if (elapsedSec >= 12.6) {
        var fadeP = Math.min(1, (elapsedSec - 12.6) / 0.85);
        ctx.fillStyle = 'rgba(3, 14, 28, ' + fadeP.toFixed(3) + ')';
        ctx.fillRect(0, 0, width, height);
      }

      if (elapsedSec >= 13.45) {
        enterStage('tree');
      }
    }

    btnSkipSanta.addEventListener('click', function () {
      enterStage('tree');
    });

    // =========================================================================
    // STAGE 3, 4, 5: VIDEO 2 (@panbap369) — PARTICLE TREE + GLOWING BUTTERFLIES
    // =========================================================================
    var snowParticles = [];
    var warmBokeh = [];
    var treeParticles = [];
    var butterflies = [];
    var fxParticles = [];
    var fxRings = [];
    var shootingStars = [];
    var nextShootingStarAt = 2.2;
    var treeStarburstDone = false;

    function spawnBurst(x, y, count, colors) {
      var cols = colors || ['#ffffff', '#ffe58f', '#5effb0', '#ff8dc7', '#8ce3ff'];
      for (var i = 0; i < count; i++) {
        var a = Math.random() * Math.PI * 2;
        var sp = 1.6 + Math.random() * 5.4;
        fxParticles.push({
          x: x,
          y: y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 0.8,
          gravity: 0.06,
          size: 1.5 + Math.random() * 2.4,
          life: 1,
          decay: 0.015 + Math.random() * 0.015,
          color: cols[i % cols.length]
        });
      }
    }

    function spawnRing(x, y, maxR, color) {
      fxRings.push({
        x: x,
        y: y,
        r: 8,
        maxR: maxR || 200,
        life: 1,
        color: color || '#7cf7be'
      });
    }

    function spawnCursorSpark(x, y) {
      if (fxParticles.length > 260) return;
      var cols = ['#fff6cc', '#8effc8', '#a8e2ff', '#ffb8df'];
      for (var i = 0; i < 2; i++) {
        fxParticles.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 0.9,
          vy: 0.35 + Math.random() * 0.7,
          gravity: 0.018,
          size: 1.2 + Math.random() * 1.8,
          life: 1,
          decay: 0.024 + Math.random() * 0.015,
          color: cols[(Math.random() * cols.length) | 0]
        });
      }
    }

    function stepAndDrawFx(t, dt) {
      // Shooting stars across night sky
      if (t >= nextShootingStarAt && currentStage !== 'santa') {
        nextShootingStarAt = t + 3.2 + Math.random() * 4.5;
        shootingStars.push({
          x: width * (0.15 + Math.random() * 0.65),
          y: height * (0.05 + Math.random() * 0.22),
          vx: (Math.random() < 0.5 ? 1 : -1) * (380 + Math.random() * 180),
          vy: 140 + Math.random() * 110,
          life: 1
        });
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      for (var s = shootingStars.length - 1; s >= 0; s--) {
        var st = shootingStars[s];
        st.x += st.vx * dt;
        st.y += st.vy * dt;
        st.life -= dt * 1.45;
        if (st.life <= 0) {
          shootingStars.splice(s, 1);
          continue;
        }
        var tailX = st.x - st.vx * 0.14;
        var tailY = st.y - st.vy * 0.14;
        var sg = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        sg.addColorStop(0, 'rgba(255, 252, 230, ' + st.life.toFixed(3) + ')');
        sg.addColorStop(0.35, 'rgba(155, 220, 255, ' + (st.life * 0.55).toFixed(3) + ')');
        sg.addColorStop(1, 'rgba(155, 220, 255, 0)');
        ctx.strokeStyle = sg;
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 255, 255, ' + st.life.toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(st.x, st.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Expanding shockwave rings
      for (var r = fxRings.length - 1; r >= 0; r--) {
        var rg = fxRings[r];
        rg.r += (rg.maxR - rg.r) * Math.min(1, dt * 6.5);
        rg.life -= dt * 1.5;
        if (rg.life <= 0) {
          fxRings.splice(r, 1);
          continue;
        }
        ctx.strokeStyle = rg.color;
        ctx.globalAlpha = rg.life * 0.58;
        ctx.lineWidth = 2.5 * rg.life;
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Sparkles & fairy dust
      for (var p = fxParticles.length - 1; p >= 0; p--) {
        var fp = fxParticles[p];
        fp.vy += fp.gravity;
        fp.vx *= 0.985;
        fp.x += fp.vx;
        fp.y += fp.vy;
        fp.life -= fp.decay;
        if (fp.life <= 0) {
          fxParticles.splice(p, 1);
          continue;
        }
        ctx.fillStyle = fp.color;
        ctx.globalAlpha = fp.life * 0.35;
        ctx.beginPath();
        ctx.arc(fp.x, fp.y, fp.size * 2.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = fp.life * 0.95;
        ctx.beginPath();
        ctx.arc(fp.x, fp.y, fp.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.restore();
    }

    var TREE_TIERS = 9;
    var TREE_BODY = 0.94;
    var glowSpriteCache = {};

    function getGlowSprite(hex) {
      if (glowSpriteCache[hex]) return glowSpriteCache[hex];
      var c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      var gctx = c.getContext('2d');
      var grad = gctx.createRadialGradient(32, 32, 1, 32, 32, 32);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.22, hexToRgba(hex, 0.92));
      grad.addColorStop(0.55, hexToRgba(hex, 0.32));
      grad.addColorStop(1, hexToRgba(hex, 0));
      gctx.fillStyle = grad;
      gctx.fillRect(0, 0, 64, 64);
      glowSpriteCache[hex] = c;
      return c;
    }

    function treeTaper(ub) {
      return 0.065 + 0.935 * Math.pow(ub, 0.88);
    }

    function treeSurfaceR(ub) {
      var s = ub * TREE_TIERS;
      var v = ub >= 1 ? 1 : s - Math.floor(s);
      var flare = Math.pow(v, 0.78);
      return treeTaper(ub) * (0.50 + 0.50 * flare) * 0.98;
    }

    function initSnow() {
      snowParticles = [];
      var count = Math.min(165, Math.max(85, Math.floor(width / 9)));
      for (var i = 0; i < count; i++) {
        snowParticles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.9 + Math.random() * 2.4,
          vy: 0.45 + Math.random() * 1.15,
          vx: (Math.random() - 0.5) * 0.4,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.35 + Math.random() * 0.6
        });
      }

      // Warm golden bokeh firefly specks floating gently in the night sky (Video 2)
      warmBokeh = [];
      var bCount = Math.min(48, Math.max(24, Math.floor(width / 32)));
      for (var b = 0; b < bCount; b++) {
        warmBokeh.push({
          x: Math.random() * width,
          y: Math.random() * height * 0.85,
          r: 1.8 + Math.random() * 3.4,
          vy: -(0.08 + Math.random() * 0.22),
          vx: (Math.random() - 0.5) * 0.2,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function initParticleTree() {
      treeParticles = [];
      var N = TREE_TIERS;
      var i;

      // 1. Dense 9-tier frosted emerald foliage with fluted boughs & crisp edges (4,100 particles)
      for (i = 0; i < 4100; i++) {
        var ub = Math.pow(Math.random(), 0.64);
        var s = ub * N;
        var tier = Math.min(N - 1, Math.floor(s));
        var v = s - Math.floor(s);
        var rSurf = treeSurfaceR(ub);
        var theta = Math.random() * Math.PI * 2;
        var isShell = Math.random() < 0.84;
        var boughCount = 5 + Math.floor(tier * 0.75);
        var lobe = 1 + 0.13 * Math.cos(theta * boughCount + tier * 1.15);
        var rNorm = isShell
          ? rSurf * (0.83 + 0.17 * Math.random()) * lobe
          : rSurf * 0.82 * Math.sqrt(Math.random());

        var radialFrac = Math.min(1, rNorm / Math.max(0.04, rSurf));
        var droop =
          v > 0.32 && radialFrac > 0.55
            ? Math.pow((v - 0.32) / 0.68, 1.5) * radialFrac * (0.016 + 0.014 * ub)
            : 0;

        var pick = Math.random();
        var color;
        var size = 1.45 + Math.random() * 1.65;
        var glow = false;

        if (v > 0.68 && pick < 0.42) {
          color = pick < 0.25 ? '#ffffff' : '#e6fff7';
          size = 1.5 + Math.random() * 1.65;
          glow = pick < 0.14;
        } else if (pick < 0.46) {
          color = '#34f094';
        } else if (pick < 0.78) {
          color = '#14a662';
        } else if (pick < 0.91) {
          color = '#0b7547';
        } else {
          color = '#c4ffe7';
          glow = true;
        }

        var u = ub * TREE_BODY;
        var swirlAng = Math.random() * Math.PI * 2;
        var swirlDist = 0.35 + Math.random() * 0.95;

        treeParticles.push({
          bucket: glow ? 1 : 0,
          u: u,
          droop: droop,
          rNorm: rNorm,
          theta: theta,
          color: color,
          sprite: glow ? getGlowSprite(color) : null,
          size: size,
          glow: glow,
          twinklePhase: Math.random() * Math.PI * 2,
          appear: (1 - u) * 0.46 + Math.random() * 0.14,
          sw: Math.random(),
          startX: Math.cos(swirlAng) * swirlDist,
          startY: (Math.random() - 0.5) * 0.95
        });
      }

      // 1b. Subtle warm tree trunk peeking between bottom boughs & gift boxes (80 particles)
      var trunkCols = ['#734424', '#9e6236', '#5e3418'];
      for (i = 0; i < 80; i++) {
        var tu = 0.84 + Math.random() * 0.13;
        var tCol = trunkCols[i % trunkCols.length];
        treeParticles.push({
          bucket: 0,
          u: tu,
          droop: 0,
          rNorm: Math.random() * 0.11,
          theta: Math.random() * Math.PI * 2,
          color: tCol,
          sprite: null,
          size: 1.5 + Math.random() * 1.2,
          glow: false,
          twinklePhase: Math.random() * Math.PI * 2,
          appear: 0.04 + Math.random() * 0.12,
          sw: Math.random(),
          startX: (Math.random() - 0.5) * 0.4,
          startY: 0.65 + Math.random() * 0.25
        });
      }

      // 2. 90 Large 3D Glass Ornaments with colored halo + crisp specular highlight dot
      var ornCols = ['#ff3d5a', '#ffd166', '#56ccf2', '#ff7eb9', '#64ffda'];
      for (i = 0; i < 90; i++) {
        var oub = 0.10 + Math.pow(Math.random(), 0.76) * 0.87;
        var ou = oub * TREE_BODY;
        var oCol = ornCols[i % ornCols.length];
        var oAng = Math.random() * Math.PI * 2;
        treeParticles.push({
          bucket: 1,
          ornament: true,
          u: ou,
          droop: 0,
          rNorm: treeSurfaceR(oub) * (0.91 + Math.random() * 0.11),
          theta: Math.random() * Math.PI * 2,
          color: oCol,
          sprite: getGlowSprite(oCol),
          size: 3.8 + Math.random() * 2.4,
          glow: true,
          twinklePhase: Math.random() * Math.PI * 2,
          appear: (1 - ou) * 0.48 + 0.09,
          sw: Math.random(),
          startX: Math.cos(oAng) * 0.8,
          startY: (Math.random() - 0.5) * 0.8
        });
      }

      // 3. 150 Luminous Crystal Bokeh pearls scattered deep across the tree
      var bokehCols = ['#ffffff', '#fff2ba', '#ffd166', '#ff8dc7', '#8ce3ff'];
      for (i = 0; i < 150; i++) {
        var bub = 0.08 + Math.pow(Math.random(), 0.72) * 0.89;
        var bu = bub * TREE_BODY;
        var bCol = bokehCols[i % bokehCols.length];
        var bAng = Math.random() * Math.PI * 2;
        treeParticles.push({
          bucket: 1,
          u: bu,
          droop: 0,
          rNorm: treeSurfaceR(bub) * (0.76 + Math.random() * 0.26),
          theta: Math.random() * Math.PI * 2,
          color: bCol,
          sprite: getGlowSprite(bCol),
          size: 2.4 + Math.random() * 1.8,
          glow: true,
          bokeh: true,
          twinklePhase: Math.random() * Math.PI * 2,
          appear: (1 - bu) * 0.48 + 0.08,
          sw: Math.random(),
          startX: Math.cos(bAng) * 0.8,
          startY: (Math.random() - 0.5) * 0.8
        });
      }

      // 4. Double Ribbon Garland (2 x 270 = 540 particles: Champagne Gold + Aurora Crystal)
      var goldRibbon = ['#fff7d1', '#ffd166'];
      var crystalRibbon = ['#ff9ee0', '#8fe8ff'];
      for (var h = 0; h < 2; h++) {
        for (var j = 0; j < 270; j++) {
          var lub = 0.04 + 0.93 * (j / 270);
          var lu = lub * TREE_BODY;
          var rCol = h === 0 ? goldRibbon[j % 2] : crystalRibbon[j % 2];
          var isLed = j % 4 === 0;
          treeParticles.push({
            bucket: 1,
            u: lu,
            droop: 0,
            rNorm: treeTaper(lub) * (h === 0 ? 0.96 : 0.985),
            theta: lub * Math.PI * 2 * 6.2 + h * Math.PI,
            color: rCol,
            sprite: getGlowSprite(rCol),
            size: isLed ? 2.5 : 1.5 + Math.random() * 0.7,
            glow: true,
            light: true,
            twinklePhase: Math.random() * Math.PI * 2,
            appear: (1 - lu) * 0.45 + 0.06,
            sw: Math.random(),
            startX: Math.cos(lub * 8 + h) * 0.55,
            startY: (0.5 - lub) * 0.85
          });
        }
      }

      // 5. Golden Pearl Swags draping along outer skirts of tiers 1..8 (320 particles)
      var swagLeft = 320;
      for (var tierIdx = 1; tierIdx <= 8; tierIdx++) {
        var swagCount = 5 + Math.floor(tierIdx * 0.7);
        var ubBase = (tierIdx + 0.88) / N;
        var ptsPerTier = tierIdx === 8 ? swagLeft : Math.floor((320 * (tierIdx + 1)) / 44);
        swagLeft -= ptsPerTier;
        var swagR = treeSurfaceR(Math.min(1, ubBase)) * 1.01;
        for (var spIdx = 0; spIdx < ptsPerTier; spIdx++) {
          var frac = spIdx / Math.max(1, ptsPerTier);
          var swagTheta = frac * Math.PI * 2;
          var arcF = (frac * swagCount) % 1;
          var sag = Math.sin(arcF * Math.PI) * (0.022 + tierIdx * 0.002);
          var sCol = spIdx % 5 === 0 ? '#ffffff' : '#ffe89e';
          treeParticles.push({
            bucket: 1,
            u: Math.min(0.95, ubBase * TREE_BODY + sag),
            droop: 0,
            rNorm: swagR,
            theta: swagTheta,
            color: sCol,
            sprite: getGlowSprite(sCol),
            size: spIdx % 5 === 0 ? 2.1 : 1.45,
            glow: true,
            light: true,
            twinklePhase: Math.random() * Math.PI * 2,
            appear: (1 - ubBase * TREE_BODY) * 0.46 + 0.08,
            sw: Math.random(),
            startX: Math.cos(swagTheta) * 0.6,
            startY: (0.5 - ubBase) * 0.7
          });
        }
      }

      // 6. 6 Grand 2-layer Gift Boxes with Glowing Bows nestled beneath the wide tree (6 x 70 = 420 particles)
      var baseBoxes = [
        { cx: -0.52, w: 0.21, h: 0.115, gy: 0.895, gz: -0.08, body: '#ff4d64', rib: '#ffe89c' },
        { cx: -0.27, w: 0.23, h: 0.095, gy: 0.925, gz: 0.10, body: '#ffd166', rib: '#ff3b56' },
        { cx: -0.02, w: 0.24, h: 0.105, gy: 0.915, gz: 0.14, body: '#3ef0bd', rib: '#ffffff' },
        { cx: 0.24, w: 0.20, h: 0.125, gy: 0.890, gz: -0.06, body: '#c58aff', rib: '#fff3bd' },
        { cx: 0.47, w: 0.21, h: 0.092, gy: 0.928, gz: 0.11, body: '#5ad2ff', rib: '#eefaff' },
        { cx: 0.65, w: 0.15, h: 0.078, gy: 0.942, gz: 0.16, body: '#ff85b3', rib: '#ffe89c' }
      ];
      for (var bi = 0; bi < baseBoxes.length; bi++) {
        var bx = baseBoxes[bi];
        for (var gp = 0; gp < 58; gp++) {
          var rx = (Math.random() - 0.5) * bx.w;
          var ry = Math.random() * bx.h;
          var isRib = Math.abs(rx) < bx.w * 0.14 || Math.abs(ry - bx.h * 0.48) < bx.h * 0.14;
          var gCol = isRib ? bx.rib : bx.body;
          var gGlow = isRib || Math.random() < 0.35;
          treeParticles.push({
            bucket: gGlow ? 1 : 0,
            isBaseGift: true,
            gx: bx.cx + rx,
            gy: bx.gy + ry,
            gz: bx.gz + (Math.random() - 0.5) * 0.1,
            color: gCol,
            sprite: gGlow ? getGlowSprite(gCol) : null,
            size: isRib ? 2.1 : 1.7 + Math.random() * 1.1,
            glow: gGlow,
            twinklePhase: Math.random() * Math.PI * 2,
            appear: 0.05 + Math.random() * 0.18,
            sw: Math.random(),
            startX: bx.cx * 1.4,
            startY: 0.65 + Math.random() * 0.25
          });
        }
        // 12 glowing bow particles perched above lid
        for (var bw = 0; bw < 12; bw++) {
          var wingSign = bw < 6 ? -1 : 1;
          var bowRx = wingSign * (0.02 + Math.random() * 0.045);
          var bowRy = -0.004 - Math.random() * 0.014;
          treeParticles.push({
            bucket: 1,
            isBaseGift: true,
            gx: bx.cx + bowRx,
            gy: bx.gy + bowRy,
            gz: bx.gz,
            color: bx.rib,
            sprite: getGlowSprite(bx.rib),
            size: 2.2 + Math.random() * 0.6,
            glow: true,
            light: true,
            twinklePhase: Math.random() * Math.PI * 2,
            appear: 0.08 + Math.random() * 0.14,
            sw: Math.random(),
            startX: bx.cx * 1.4,
            startY: 0.62
          });
        }
      }

      // Pre-sort once for 2-pass batching (zero globalCompositeOperation thrashing)
      treeParticles.sort(function (a, b) {
        return a.bucket - b.bucket;
      });
    }

    // Crisp double-outlined 4-wing fairy butterfly with inner wing veins (Video 2)
    var BUTTERFLY_DOTS = (function () {
      var pts = [];
      function cubic(p0, p1, p2, p3, u) {
        var m = 1 - u;
        return (
          m * m * m * p0 +
          3 * m * m * u * p1 +
          3 * m * u * u * p2 +
          u * u * u * p3
        );
      }
      function sampleWingSide(sign) {
        // Upper forewing double rim
        for (var i = 0; i <= 20; i++) {
          var u = i / 20;
          var x = sign * cubic(0.04, 0.78, 1.25, 0.92, u);
          var y = cubic(-0.12, -1.04, -0.88, -0.06, u);
          pts.push({ x: x, y: y, s: 1.05 });
          if (i % 2 === 0) pts.push({ x: x * 0.88, y: y * 0.88, s: 0.72 });
        }
        for (var j = 1; j <= 10; j++) {
          var u2 = j / 10;
          pts.push({
            x: sign * (0.92 * (1 - u2) + 0.05 * u2),
            y: -0.06 * (1 - u2) + 0.02 * u2,
            s: 0.88
          });
        }
        // Lower hindwing double rim
        for (var k = 0; k <= 16; k++) {
          var u3 = k / 16;
          var x3 = sign * cubic(0.05, 0.84, 0.78, 0.26, u3);
          var y3 = cubic(0.04, 0.15, 0.92, 0.72, u3);
          pts.push({ x: x3, y: y3, s: 0.98 });
          if (k % 2 === 0) pts.push({ x: x3 * 0.84, y: y3 * 0.84, s: 0.7 });
        }
        for (var m = 1; m <= 6; m++) {
          var u4 = m / 6;
          pts.push({
            x: sign * (0.26 * (1 - u4) + 0.03 * u4),
            y: 0.72 * (1 - u4) + 0.22 * u4,
            s: 0.8
          });
        }
        // Delicate inner veins + eye-spot sparkles
        pts.push({ x: sign * 0.36, y: -0.34, s: 0.75 });
        pts.push({ x: sign * 0.56, y: -0.48, s: 0.85 });
        pts.push({ x: sign * 0.72, y: -0.32, s: 0.78 });
        pts.push({ x: sign * 0.42, y: 0.38, s: 0.82 });
        // Curled antennae
        pts.push({ x: sign * 0.1, y: -0.36, s: 0.75 });
        pts.push({ x: sign * 0.21, y: -0.54, s: 0.85 });
      }
      sampleWingSide(-1);
      sampleWingSide(1);
      for (var b = -3; b <= 3; b++) {
        pts.push({ x: 0, y: b * 0.09, s: 0.95 });
      }
      return pts;
    })();

    function initButterflies() {
      var palettes = [
        { core: '#d8f6ff', glow: '#62ccff' }, // Ice blue
        { core: '#f6dcff', glow: '#c87dff' }, // Violet pastel
        { core: '#fff1cc', glow: '#ffb84d' }, // Warm amber-gold
        { core: '#ffd9ec', glow: '#ff75aa' }, // Rose pink
        { core: '#d8fff0', glow: '#45eb9a' }  // Mint emerald
      ];
      butterflies = [];
      for (var i = 0; i < 5; i++) {
        butterflies.push({
          idx: i,
          orbitPhase: (i / 5) * Math.PI * 2,
          flapPhase: Math.random() * Math.PI * 2,
          flapSpeed: 8.2 + i * 0.85,
          scale: 28 + (i % 3) * 5,
          palette: palettes[i % palettes.length],
          trail: [],
          x: width * 0.5,
          y: height * 0.5,
          prevX: width * 0.5,
          prevY: height * 0.5
        });
      }
    }

    function drawParticleButterfly(bf, t, alphaMult) {
      var flap = 0.26 + 0.74 * Math.abs(Math.cos(t * bf.flapSpeed + bf.flapPhase));
      var dx = bf.x - bf.prevX;
      var tilt = Math.sin(t * 1.7 + bf.idx) * 0.32 + Math.max(-0.55, Math.min(0.55, dx * 0.08));

      // Record & draw luminous fairy-dust wake trailing the butterfly
      if (Math.hypot(dx, bf.y - bf.prevY) > 0.2) {
        bf.trail.push({ x: bf.x, y: bf.y });
        if (bf.trail.length > 14) bf.trail.shift();
      }
      if (bf.trail.length > 1) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (var ti = 0; ti < bf.trail.length - 1; ti++) {
          var frac = (ti + 1) / bf.trail.length;
          var tp = bf.trail[ti];
          ctx.fillStyle = bf.palette.glow;
          ctx.globalAlpha = frac * 0.28 * alphaMult;
          ctx.beginPath();
          ctx.arc(tp.x, tp.y, 1.4 + frac * 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      ctx.save();
      ctx.translate(bf.x, bf.y);
      ctx.rotate(tilt);

      var aura = ctx.createRadialGradient(0, 0, 1, 0, 0, bf.scale * 1.55);
      aura.addColorStop(0, 'rgba(255, 255, 255, ' + (0.2 * alphaMult).toFixed(3) + ')');
      aura.addColorStop(0.45, hexToRgba(bf.palette.glow, 0.16 * alphaMult));
      aura.addColorStop(1, hexToRgba(bf.palette.glow, 0));
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, bf.scale * 1.55, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalCompositeOperation = 'lighter';
      for (var i = 0; i < BUTTERFLY_DOTS.length; i++) {
        var d = BUTTERFLY_DOTS[i];
        var wx = d.x * flap * bf.scale;
        var wy = d.y * bf.scale;
        var r = (1.0 + d.s * 0.52) * (bf.scale / 29);

        ctx.fillStyle = i % 3 === 0 ? '#ffffff' : bf.palette.core;
        ctx.globalAlpha = (0.74 + 0.26 * Math.sin(t * 6 + i)) * alphaMult;
        ctx.beginPath();
        ctx.arc(wx, wy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.restore();
    }

    function hexToRgba(hex, a) {
      var n = parseInt(hex.slice(1), 16);
      var r = (n >> 16) & 255;
      var g = (n >> 8) & 255;
      var b = n & 255;
      return 'rgba(' + r + ',' + g + ',' + b + ',' + a.toFixed(3) + ')';
    }

    function drawWinterBackdropAndSnow(t, showSnowbank) {
      var sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, '#020a18');
      sky.addColorStop(0.55, '#071a33');
      sky.addColorStop(1, '#0c2748');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // Flowing Northern Lights (Aurora Borealis ribbons across upper night sky)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (var ar = 0; ar < 2; ar++) {
        var baseY = height * (0.17 + ar * 0.09);
        var aurGrad = ctx.createLinearGradient(0, baseY - 90, 0, baseY + 90);
        if (ar === 0) {
          aurGrad.addColorStop(0, 'rgba(30, 230, 165, 0)');
          aurGrad.addColorStop(0.45, 'rgba(40, 225, 168, 0.09)');
          aurGrad.addColorStop(1, 'rgba(30, 140, 220, 0)');
        } else {
          aurGrad.addColorStop(0, 'rgba(130, 110, 255, 0)');
          aurGrad.addColorStop(0.5, 'rgba(125, 115, 255, 0.075)');
          aurGrad.addColorStop(1, 'rgba(40, 200, 180, 0)');
        }
        ctx.fillStyle = aurGrad;
        ctx.beginPath();
        ctx.moveTo(0, baseY + 95);
        for (var ax = 0; ax <= width; ax += 48) {
          var wave = Math.sin(ax * 0.0045 + t * (0.35 + ar * 0.14) + ar * 2) * 34 +
            Math.cos(ax * 0.009 - t * 0.25) * 16;
          ctx.lineTo(ax, baseY + wave - 55);
        }
        ctx.lineTo(width, baseY + 95);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Floating warm golden bokeh specks in sky (cached glow sprite for 60fps)
      var skyBokehSprite = getGlowSprite('#ffd76e');
      ctx.globalCompositeOperation = 'lighter';
      for (var b = 0; b < warmBokeh.length; b++) {
        var bk = warmBokeh[b];
        bk.y += bk.vy;
        bk.x += bk.vx + Math.sin(t * 0.7 + bk.phase) * 0.14;
        if (bk.y < -12) bk.y = height * 0.85;
        if (bk.x > width + 12) bk.x = -10;
        if (bk.x < -12) bk.x = width + 10;

        var bAlpha = 0.24 + 0.32 * (0.5 + 0.5 * Math.sin(t * 1.9 + bk.phase));
        var gr = bk.r * 2.5;
        ctx.globalAlpha = bAlpha;
        ctx.drawImage(skyBokehSprite, bk.x - gr, bk.y - gr, gr * 2, gr * 2);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';

      // Crisp falling snow
      for (var i = 0; i < snowParticles.length; i++) {
        var sp = snowParticles[i];
        sp.y += sp.vy;
        sp.x += sp.vx + Math.sin(t * 1.1 + sp.phase) * 0.35;
        if (sp.y > height + 10) {
          sp.y = -8;
          sp.x = Math.random() * width;
        }
        if (sp.x > width + 10) sp.x = -8;
        if (sp.x < -10) sp.x = width + 8;

        ctx.fillStyle = 'rgba(242, 249, 255, ' + sp.alpha.toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (showSnowbank) {
        var bankTop = height * 0.865;
        ctx.beginPath();
        ctx.moveTo(0, height);
        ctx.lineTo(0, bankTop + 8);
        ctx.bezierCurveTo(
          width * 0.22,
          bankTop - 16,
          width * 0.42,
          bankTop + 14,
          width * 0.62,
          bankTop - 6
        );
        ctx.bezierCurveTo(
          width * 0.8,
          bankTop - 20,
          width * 0.92,
          bankTop + 6,
          width,
          bankTop - 4
        );
        ctx.lineTo(width, height);
        ctx.closePath();

        var snowGrad = ctx.createLinearGradient(0, bankTop - 18, 0, height);
        snowGrad.addColorStop(0, '#eef5fc');
        snowGrad.addColorStop(0.35, '#d5e3f2');
        snowGrad.addColorStop(1, '#9fb5cc');
        ctx.fillStyle = snowGrad;
        ctx.fill();
      }
    }

    function drawGlowingTreeTopper(cx, topY, scale, alpha, t) {
      var pulse = 0.94 + Math.sin(t * 3.2) * 0.08;
      var outerR = 19 * scale * pulse;
      var innerR = outerR * 0.40;

      ctx.save();
      ctx.translate(cx, topY);
      ctx.globalAlpha = alpha;

      // Soft luminous pearl halo
      var halo = ctx.createRadialGradient(0, 0, 2, 0, 0, outerR * 3.8);
      halo.addColorStop(0, 'rgba(255, 253, 235, 0.96)');
      halo.addColorStop(0.28, 'rgba(255, 236, 168, 0.56)');
      halo.addColorStop(0.65, 'rgba(255, 214, 115, 0.16)');
      halo.addColorStop(1, 'rgba(255, 214, 115, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, outerR * 3.8, 0, Math.PI * 2);
      ctx.fill();

      // Anamorphic crystal diamond rays rotating slowly behind star
      ctx.save();
      ctx.rotate(t * 0.25);
      ctx.globalCompositeOperation = 'lighter';
      for (var r = 0; r < 4; r++) {
        ctx.rotate(Math.PI / 4);
        var rayLen = r % 2 === 0 ? outerR * 2.55 : outerR * 1.45;
        var rayGrad = ctx.createLinearGradient(-rayLen, 0, rayLen, 0);
        rayGrad.addColorStop(0, 'rgba(255, 248, 210, 0)');
        rayGrad.addColorStop(0.5, 'rgba(255, 250, 224, 0.72)');
        rayGrad.addColorStop(1, 'rgba(255, 248, 210, 0)');
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(-rayLen, 0);
        ctx.lineTo(0, -1.6 * scale);
        ctx.lineTo(rayLen, 0);
        ctx.lineTo(0, 1.6 * scale);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      ctx.beginPath();
      for (var i = 0; i < 10; i++) {
        var a = (i * Math.PI) / 5 - Math.PI / 2;
        var rad = i % 2 === 0 ? outerR : innerR;
        var px = Math.cos(a) * rad;
        var py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      var starFill = ctx.createRadialGradient(0, 0, 1, 0, 0, outerR);
      starFill.addColorStop(0, '#ffffff');
      starFill.addColorStop(0.7, '#fff7d4');
      starFill.addColorStop(1, '#ffe28f');
      ctx.fillStyle = starFill;
      ctx.fill();

      ctx.restore();
    }

    function renderParticleTreeAndButterflies(t, stageElapsed, treeFadeMult) {
      var cx = width * 0.5;
      var topY = height * 0.095;
      var baseY = height * 0.87;
      var treeH = baseY - topY;
      var maxR = Math.min(width * 0.45, treeH * 0.56);

      // Coalescence timing (~2.45s): Vertical Summon Beam -> Helix Vortex -> Crystal Starburst
      var gather = currentStage === 'tree'
        ? Math.min(1, stageElapsed / 2.45)
        : 1;
      var easeAll = 1 - Math.pow(1 - gather, 3);

      if (treeFadeMult > 0.02) {
        // 0. Vertical Aurora Summon Beam during initial 1.1s of tree spawn
        if (currentStage === 'tree' && stageElapsed < 1.1) {
          var beamLife = Math.sin(Math.min(1, stageElapsed / 1.1) * Math.PI);
          var beamW = maxR * (0.28 + (1 - beamLife) * 0.18);
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          var bGrad = ctx.createLinearGradient(cx - beamW, 0, cx + beamW, 0);
          bGrad.addColorStop(0, 'rgba(55, 240, 175, 0)');
          bGrad.addColorStop(0.5, 'rgba(180, 255, 225, ' + (0.26 * beamLife).toFixed(3) + ')');
          bGrad.addColorStop(1, 'rgba(55, 240, 175, 0)');
          ctx.fillStyle = bGrad;
          ctx.fillRect(cx - beamW, 0, beamW * 2, baseY + 10);
          ctx.restore();
        }

        // 1. Center Emerald Mist Glow
        var spawnBoost = currentStage === 'tree' ? Math.max(0, 1 - gather * 0.7) : 0.3;
        var coreGlow = ctx.createRadialGradient(
          cx,
          topY + treeH * 0.54,
          12,
          cx,
          topY + treeH * 0.54,
          maxR * (1.2 + spawnBoost * 0.5)
        );
        coreGlow.addColorStop(0, 'rgba(65, 245, 165, ' + ((0.22 + spawnBoost * 0.26) * treeFadeMult).toFixed(3) + ')');
        coreGlow.addColorStop(0.5, 'rgba(24, 145, 102, ' + ((0.1 + spawnBoost * 0.12) * treeFadeMult).toFixed(3) + ')');
        coreGlow.addColorStop(1, 'rgba(8, 35, 45, 0)');
        ctx.fillStyle = coreGlow;
        ctx.beginPath();
        ctx.arc(cx, topY + treeH * 0.54, maxR * 1.65, 0, Math.PI * 2);
        ctx.fill();

        // 2. Frosted Inner Evergreen Silhouette
        if (easeAll > 0.22) {
          var bodyAlpha = Math.min(1, (easeAll - 0.22) / 0.65) * treeFadeMult;
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(cx, topY + 6);
          ctx.quadraticCurveTo(cx - maxR * 0.42, topY + treeH * 0.5, cx - maxR * 0.92, baseY - 12);
          ctx.quadraticCurveTo(cx, baseY + 6, cx + maxR * 0.92, baseY - 12);
          ctx.quadraticCurveTo(cx + maxR * 0.42, topY + treeH * 0.5, cx, topY + 6);
          ctx.closePath();
          var innerGrad = ctx.createRadialGradient(cx, topY + treeH * 0.58, 10, cx, topY + treeH * 0.58, maxR * 1.15);
          innerGrad.addColorStop(0, 'rgba(46, 200, 140, ' + (0.28 * bodyAlpha).toFixed(3) + ')');
          innerGrad.addColorStop(0.6, 'rgba(18, 118, 78, ' + (0.2 * bodyAlpha).toFixed(3) + ')');
          innerGrad.addColorStop(1, 'rgba(8, 58, 46, ' + (0.04 * bodyAlpha).toFixed(3) + ')');
          ctx.fillStyle = innerGrad;
          ctx.fill();
          ctx.restore();
        }

        // Reflection pool on snowbank beneath tree
        var snowGlow = ctx.createRadialGradient(cx, baseY + 12, 6, cx, baseY + 12, maxR * 1.12);
        snowGlow.addColorStop(0, 'rgba(120, 250, 185, ' + (0.26 * easeAll * treeFadeMult).toFixed(3) + ')');
        snowGlow.addColorStop(1, 'rgba(120, 250, 185, 0)');
        ctx.fillStyle = snowGlow;
        ctx.beginPath();
        ctx.ellipse(cx, baseY + 12, maxR * 1.12, 22, 0, 0, Math.PI * 2);
        ctx.fill();

        // 3. Two-Pass 60fps Particle Render (5,050 particles with zero state thrashing)
        var rotY = t * 0.42;
        var spawnVis = currentStage === 'tree' ? Math.min(1, gather * 3.2) : 1;
        var wavePos = (t * 0.42) % 1.6;
        var ornDrawQueue = [];
        var currentBucket = -1;
        ctx.globalCompositeOperation = 'source-over';

        for (var i = 0; i < treeParticles.length; i++) {
          var p = treeParticles[i];
          if (p.bucket !== currentBucket) {
            currentBucket = p.bucket;
            ctx.globalCompositeOperation = currentBucket === 1 ? 'lighter' : 'source-over';
          }

          var local = Math.max(0, Math.min(1, (gather - p.appear * 0.78) / 0.44));
          var eL = 1 - Math.pow(1 - local, 3);
          var inv = 1 - eL;

          var tx, ty, tz, ang;
          if (p.isBaseGift) {
            ang = p.sw * Math.PI * 2;
            tx = cx + p.gx * maxR;
            ty = topY + p.gy * treeH;
            tz = p.gz;
          } else {
            ang = p.theta + rotY;
            var x3 = Math.cos(ang) * p.rNorm;
            tz = Math.sin(ang) * p.rNorm;
            var persp = 1 / (1 + tz * 0.18);
            tx = cx + x3 * maxR * persp;
            ty = topY + (p.u + (p.droop || 0)) * treeH - tz * treeH * 0.028;
          }

          var px, py;
          if (inv > 0.002) {
            var mistX = cx + p.startX * maxR * 1.25;
            var mistY = topY + treeH * 0.52 + p.startY * treeH * 0.45;
            var swirlSpin = inv * 3.6;
            var rx = mistX + Math.cos(ang + swirlSpin) * inv * maxR * 0.38;
            var ry = mistY + Math.sin(ang + swirlSpin) * inv * treeH * 0.12;
            px = rx + (tx - rx) * eL;
            py = ry + (ty - ry) * eL;
          } else {
            px = tx;
            py = ty;
          }

          var tw = p.light
            ? 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * 4.4 + p.twinklePhase), 2)
            : 0.54 + 0.46 * Math.sin(t * 3.6 + p.twinklePhase);

          if (gather >= 1 && !p.isBaseGift) {
            var waveDist = Math.abs((1 - p.u) - wavePos);
            if (waveDist < 0.12) {
              tw = Math.min(1.35, tw + (1 - waveDist / 0.12) * 0.55);
            }
          }

          var depth = 0.5 - 0.5 * Math.max(-1, Math.min(1, tz));
          var dFac = p.glow ? 0.78 + 0.22 * depth : 0.46 + 0.54 * depth;
          var alpha = tw * treeFadeMult * spawnVis * dFac;
          if (alpha < 0.03) continue;

          var sz = p.size * (0.65 + 0.35 * eL) * (0.85 + 0.25 * depth);

          if (p.ornament) {
            // Pass 1 (lighter): soft colored halo; queue solid body + specular highlight for Pass 3
            var haloR = sz * 2.6;
            ctx.globalAlpha = alpha * 0.38;
            ctx.drawImage(p.sprite, px - haloR, py - haloR, haloR * 2, haloR * 2);
            ornDrawQueue.push({ px: px, py: py, sz: sz, col: p.color, alpha: alpha });
          } else if (p.sprite) {
            var spR = p.bokeh ? sz * 2.3 : sz * 2.1;
            ctx.globalAlpha = p.bokeh ? alpha * 0.78 : alpha * 0.92;
            ctx.drawImage(p.sprite, px - spR, py - spR, spR * 2, spR * 2);
          } else {
            ctx.fillStyle = p.color;
            ctx.globalAlpha = alpha;
            if (sz < 1.85) {
              ctx.fillRect(px - sz, py - sz, sz * 2, sz * 2);
            } else {
              ctx.beginPath();
              ctx.arc(px, py, sz, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        // Pass 3: Crisp 3D glass ornament spheres + white specular reflection dots
        ctx.globalCompositeOperation = 'source-over';
        for (var oi = 0; oi < ornDrawQueue.length; oi++) {
          var ob = ornDrawQueue[oi];
          ctx.fillStyle = ob.col;
          ctx.globalAlpha = Math.min(1, ob.alpha * 0.95);
          ctx.beginPath();
          ctx.arc(ob.px, ob.py, ob.sz, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.globalAlpha = Math.min(1, ob.alpha * 0.92);
          ctx.beginPath();
          ctx.arc(ob.px - ob.sz * 0.34, ob.py - ob.sz * 0.34, ob.sz * 0.3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        // Double-Helix Energy Ribbons spiraling upward during tree spawn
        if (currentStage === 'tree' && gather > 0.05 && gather < 0.97) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          var headU = Math.max(0.02, 1 - gather);
          for (var hx = 0; hx < 2; hx++) {
            for (var seg = 0; seg < 28; seg++) {
              var segU = Math.min(0.96, headU + seg * 0.015);
              var segAng = segU * 14 + t * 5 + hx * Math.PI;
              var segR = treeSurfaceR(segU) * maxR * 1.06;
              var sx = cx + Math.cos(segAng) * segR;
              var sy = topY + segU * treeH;
              var segAlpha = (1 - seg / 28) * Math.sin(gather * Math.PI) * 0.85 * treeFadeMult;
              ctx.fillStyle = hx === 0 ? '#a8ffda' : '#ffe89c';
              ctx.globalAlpha = segAlpha;
              ctx.beginPath();
              ctx.arc(sx, sy, (1 - seg / 28) * 3.4 + 0.8, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          ctx.restore();
        }

        // Grand Topper Star blooms smoothly on apex + triggers a celebratory starburst!
        if (gather > 0.72) {
          var sp = Math.min(1, (gather - 0.72) / 0.28);
          var c1 = 1.70158;
          var pop = 1 + (c1 + 1) * Math.pow(sp - 1, 3) + c1 * Math.pow(sp - 1, 2);
          var starAlpha = Math.min(1, sp * 2.2) * treeFadeMult;
          drawGlowingTreeTopper(cx, topY - 6, Math.max(1.08, maxR / 150) * pop, starAlpha, t);
          if (currentStage === 'tree' && !treeStarburstDone && gather > 0.9) {
            treeStarburstDone = true;
            spawnBurst(cx, topY - 6, 56, ['#ffffff', '#ffe88a', '#7cf7be', '#ffb0d8']);
            spawnRing(cx, topY - 6, maxR * 1.2, '#ffe89c');
          }
        }
      }

      // 5 Glowing Particle Butterflies orbiting around the wider tree
      for (var b = 0; b < butterflies.length; b++) {
        var bf = butterflies[b];
        bf.prevX = bf.x;
        bf.prevY = bf.y;

        if (currentStage === 'butterflies') {
          var prog = Math.min(1, stageElapsed / 1.9);
          var converge = 1 - Math.pow(prog, 1.8);
          var sweepAngle = bf.orbitPhase + prog * Math.PI * 2.2;
          var sweepRadX = Math.min(width * 0.45, maxR * 1.1) * converge;
          var sweepRadY = treeH * 0.34 * converge;
          bf.x = cx + Math.cos(sweepAngle) * sweepRadX;
          bf.y = height * 0.45 + Math.sin(sweepAngle * 1.2) * sweepRadY;
        } else if (currentStage === 'heart') {
          var hAngle = t * 0.42 + bf.orbitPhase;
          var hRx = Math.min(width * 0.43, 310);
          var hRy = Math.min(height * 0.37, 255);
          bf.x = cx + Math.cos(hAngle) * hRx;
          bf.y = height * 0.46 + Math.sin(hAngle * 1.25) * hRy;
        } else {
          var oAngle = t * (0.45 + b * 0.048) + bf.orbitPhase;
          var oRx = Math.min(width * 0.45, maxR * (1.06 + 0.30 * Math.sin(t * 0.42 + b)));
          var oRy = treeH * 0.35;
          bf.x = cx + Math.cos(oAngle) * oRx;
          bf.y = topY + treeH * 0.48 + Math.sin(oAngle * 1.3 + b) * oRy;
        }

        var bfAlpha = currentStage === 'letter' ? 0.38 : 0.96;
        drawParticleButterfly(bf, t, bfAlpha);
      }

      if (currentStage === 'butterflies' && stageElapsed >= 1.85) {
        spawnBurst(cx, height * 0.45, 56, ['#ff8dc7', '#ffe58f', '#ffffff', '#8ce3ff']);
        spawnRing(cx, height * 0.45, Math.min(width, height) * 0.44, '#ff9ed2');
        enterStage('heart');
      }
    }

    // =========================================================================
    // STAGE 4: TYPEWRITER LETTER (DARK EMERALD CARD)
    // =========================================================================
    var typeTimer = null;
    var typeIndex = 0;
    var fullLetterString = '';

    function startTypewriter() {
      clearTimeout(typeTimer);
      fullLetterString = String(state.letterBody || '');
      typeIndex = 0;
      typewriterTextEl.textContent = '';
      typeCursorEl.classList.remove('done');
      btnCloseLetter.classList.remove('ready');

      function typeNext() {
        if (currentStage !== 'letter') return;
        if (typeIndex < fullLetterString.length) {
          typeIndex++;
          typewriterTextEl.textContent = fullLetterString.slice(0, typeIndex);
          var ch = fullLetterString.charAt(typeIndex - 1);
          var delay = ch === '.' || ch === '!' || ch === '?' ? 150 : ch === ',' ? 85 : 32;
          typeTimer = setTimeout(typeNext, delay);
        } else {
          finishTypewriter();
        }
      }
      typeTimer = setTimeout(typeNext, 280);
    }

    function finishTypewriter() {
      clearTimeout(typeTimer);
      typeIndex = fullLetterString.length;
      typewriterTextEl.textContent = fullLetterString;
      typeCursorEl.classList.add('done');
      btnCloseLetter.classList.add('ready');
    }

    emeraldLetterCard.addEventListener('click', function (e) {
      if (e.target === btnCloseLetter) return;
      if (typeIndex < fullLetterString.length) {
        finishTypewriter();
      }
    });

    btnCloseLetter.addEventListener('click', function (e) {
      e.stopPropagation();
      musicBox.playBeep(880, 0.16);
      enterStage('butterflies');
    });

    treeHitZone.addEventListener('click', function () {
      if (currentStage !== 'tree') return;
      musicBox.playBeep(987.77, 0.18);
      enterStage('letter');
    });

    treeHitZone.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && currentStage === 'tree') {
        e.preventDefault();
        enterStage('letter');
      }
    });

    // =========================================================================
    // STAGE 5: 9x8 HEART PHOTO COLLAGE + LIGHTBOX (< / > / X)
    // =========================================================================
    var currentLightboxIndex = 0;

    function buildHeartCollage() {
      var list = activePhotoList();
      var featIdx = Math.min(Math.max(0, state.featuredIndex || 0), list.length - 1);
      heartGrid.innerHTML = '';
      heartGrid.classList.remove('revealed');

      // 1. Central 3x3 Hero Tile (cols 4..6, rows 3..5)
      var centerBtn = document.createElement('button');
      centerBtn.type = 'button';
      centerBtn.className = 'heart-tile center-piece';
      centerBtn.style.setProperty('--delay', '0.06s');
      centerBtn.setAttribute('aria-label', 'Xem ảnh trung tâm');
      var centerImg = document.createElement('img');
      centerImg.src = list[featIdx].url;
      centerImg.alt = list[featIdx].caption || 'Merry Christmas';
      centerBtn.appendChild(centerImg);
      centerBtn.addEventListener('click', function () {
        openLightbox(featIdx);
      });
      heartGrid.appendChild(centerBtn);

      // Build ordered pool for surrounding 37 tiles
      var poolIndices = [];
      if (list.length === 1) {
        poolIndices = [0];
      } else {
        for (var p = 0; p < list.length; p++) {
          if (p !== featIdx) poolIndices.push(p);
        }
        poolIndices.push(featIdx);
      }

      // 2. 37 Surrounding Heart Tiles
      for (var s = 0; s < HEART_SMALL_SLOTS.length; s++) {
        var coord = HEART_SMALL_SLOTS[s];
        var photoIdx = poolIndices[s % poolIndices.length];
        var item = list[photoIdx];

        var tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'heart-tile';
        tile.style.gridColumn = String(coord[0]);
        tile.style.gridRow = String(coord[1]);
        // Radial bloom delay from center outward
        var distFromCenter = Math.hypot(coord[0] - 5, coord[1] - 4);
        tile.style.setProperty('--delay', (0.1 + distFromCenter * 0.075).toFixed(2) + 's');
        tile.setAttribute('aria-label', 'Xem ảnh kỷ niệm ' + (photoIdx + 1));

        var img = document.createElement('img');
        img.src = item.url;
        img.alt = item.caption || 'Kỷ niệm Giáng sinh';
        tile.appendChild(img);

        (function (capturedIdx) {
          tile.addEventListener('click', function () {
            openLightbox(capturedIdx);
          });
        })(photoIdx);

        heartGrid.appendChild(tile);
      }

      requestAnimationFrame(function () {
        heartGrid.classList.add('revealed');
      });
    }

    function openLightbox(index) {
      var list = activePhotoList();
      currentLightboxIndex = ((index % list.length) + list.length) % list.length;
      renderLightboxSlide();
      lightboxModal.classList.add('open');
      lightboxModal.setAttribute('aria-hidden', 'false');
    }

    function closeLightbox() {
      lightboxModal.classList.remove('open');
      lightboxModal.setAttribute('aria-hidden', 'true');
    }

    function stepLightbox(delta) {
      var list = activePhotoList();
      currentLightboxIndex = ((currentLightboxIndex + delta) % list.length + list.length) % list.length;
      renderLightboxSlide();
    }

    function renderLightboxSlide() {
      var list = activePhotoList();
      var item = list[currentLightboxIndex];
      lightboxImg.src = item.url;
      lightboxCaption.textContent = item.caption || state.letterTitle || 'Merry Christmas';
      lightboxCounter.textContent = currentLightboxIndex + 1 + ' / ' + list.length;
    }

    btnLbClose.addEventListener('click', closeLightbox);
    btnLbPrev.addEventListener('click', function () {
      stepLightbox(-1);
    });
    btnLbNext.addEventListener('click', function () {
      stepLightbox(1);
    });
    lightboxModal.addEventListener('click', function (e) {
      if (e.target === lightboxModal) closeLightbox();
    });

    // =========================================================================
    // MASTER STAGE CONTROLLER & ANIMATION LOOP
    // =========================================================================
    function enterStage(nextStage) {
      currentStage = nextStage;
      stageStartMs = performance.now();
      clearTimeout(typeTimer);
      closeLightbox();

      envelopeScreen.classList.toggle('hidden', nextStage !== 'envelope');
      keypadScreen.classList.toggle('hidden', nextStage !== 'keypad');
      santaHud.classList.toggle('visible', nextStage === 'santa');
      treeHitZone.classList.toggle('active', nextStage === 'tree');
      treePrompt.classList.toggle('visible', nextStage === 'tree');
      letterScreen.classList.toggle('hidden', nextStage !== 'letter');
      heartScreen.classList.toggle('hidden', nextStage !== 'heart');

      if (nextStage === 'envelope') {
        envelopeBusy = false;
        envelopeBox.classList.remove('opening');
      } else if (nextStage === 'keypad') {
        enteredPin = '';
        keypadLocked = false;
        updatePinDots(false);
      } else if (nextStage === 'santa') {
        resetSantaScene();
        musicBox.start();
      } else if (nextStage === 'tree') {
        treeStarburstDone = false;
        for (var bi = 0; bi < butterflies.length; bi++) butterflies[bi].trail = [];
        spawnRing(width * 0.5, height * 0.78, Math.min(width, height) * 0.44, '#5effb0');
      } else if (nextStage === 'butterflies') {
        for (var b2 = 0; b2 < butterflies.length; b2++) butterflies[b2].trail = [];
      } else if (nextStage === 'letter') {
        startTypewriter();
      } else if (nextStage === 'heart') {
        buildHeartCollage();
      }
    }

    btnReplay.addEventListener('click', function () {
      enterStage('envelope');
    });

    var prevFrameMs = performance.now();
    function mainLoop(nowMs) {
      var dt = Math.min(0.05, Math.max(0.001, (nowMs - prevFrameMs) * 0.001));
      prevFrameMs = nowMs;
      var t = nowMs * 0.001;
      var stageElapsed = (nowMs - stageStartMs) * 0.001;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (currentStage === 'santa') {
        renderSantaAsciiFrame(stageElapsed, dt);
      } else if (currentStage === 'envelope' || currentStage === 'keypad') {
        drawWinterBackdropAndSnow(t, true);
      } else if (currentStage === 'tree') {
        drawWinterBackdropAndSnow(t, true);
        renderParticleTreeAndButterflies(t, stageElapsed, 1);
      } else if (currentStage === 'letter') {
        drawWinterBackdropAndSnow(t, true);
        renderParticleTreeAndButterflies(t, stageElapsed, 0.25);
      } else if (currentStage === 'butterflies') {
        drawWinterBackdropAndSnow(t, true);
        var fadeOut = Math.max(0, 0.25 * (1 - stageElapsed / 0.8));
        renderParticleTreeAndButterflies(t, stageElapsed, fadeOut);
      } else if (currentStage === 'heart') {
        drawWinterBackdropAndSnow(t, true);
        renderParticleTreeAndButterflies(t, stageElapsed, 0);
      }

      if (currentStage !== 'santa') {
        stepAndDrawFx(t, dt);
      }

      requestAnimationFrame(mainLoop);
    }

    window.addEventListener('pointermove', function (e) {
      if (currentStage !== 'santa') {
        spawnCursorSpark(e.clientX, e.clientY);
      }
    });

    function handleResize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      if (!snowParticles.length) initSnow();
    }

    window.addEventListener('resize', handleResize);

    // Boot
    handleResize();
    initParticleTree();
    initButterflies();
    syncStaticTexts();
    enterStage(opts.initialStage || 'envelope');
    requestAnimationFrame(mainLoop);

    return {
      getState: function () {
        return state;
      },
      updateState: function (patch) {
        Object.assign(state, patch);
        syncStaticTexts();
        if (currentStage === 'heart') buildHeartCollage();
        if (currentStage === 'letter') {
          letterTitleEl.textContent = state.letterTitle || 'Chào Công Chúa';
        }
      },
      jumpToStage: function (st) {
        enterStage(st);
      },
      hashPin: hashPin
    };
  }

  // ===========================================================================
  // CREATOR CUSTOMIZER & STANDALONE SINGLE-FILE HTML EXPORT
  // ===========================================================================
  var BODY_TEMPLATE = document.body.innerHTML;

  function slugify(str) {
    return (
      (str || 'cong-chua')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'noel'
    );
  }

  function serializeForScript(obj) {
    return JSON.stringify(obj)
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026');
  }

  function compressImage(file, maxSide, quality, cb) {
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        var w = img.naturalWidth;
        var h = img.naturalHeight;
        if (w > maxSide || h > maxSide) {
          if (w >= h) {
            h = Math.round((h * maxSide) / w);
            w = maxSide;
          } else {
            w = Math.round((w * maxSide) / h);
            h = maxSide;
          }
        }
        var c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        cb(c.toDataURL('image/jpeg', quality));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function buildStandaloneHtml(exportData) {
    var styleEl = document.getElementById('app-styles');
    var cssText = styleEl ? styleEl.textContent : '';

    var tpl = document.createElement('div');
    tpl.innerHTML = BODY_TEMPLATE;
    [
      '#editor-drawer',
      '#drawer-backdrop',
      '#btn-customize',
      '#creator-pass-tip',
      '#toast',
      'script'
    ].forEach(function (sel) {
      var nodes = tpl.querySelectorAll(sel);
      for (var i = 0; i < nodes.length; i++) {
        nodes[i].parentNode.removeChild(nodes[i]);
      }
    });

    var safeDefaults = Object.assign({}, DEFAULT_DATA, { passcode: '' });
    var pageTitle = String(exportData.letterTitle || 'Merry Christmas')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;');

    return (
      '<!DOCTYPE html>\n<html lang="vi">\n<head>\n' +
      '<meta charset="UTF-8" />\n' +
      '<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
      '<title>' + pageTitle + '</title>\n' +
      '<link rel="preconnect" href="https://fonts.googleapis.com" />\n' +
      '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n' +
      '<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,500&family=Dancing+Script:wght@600;700&family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />\n' +
      '<style>\n' + cssText + '\n</style>\n' +
      '</head>\n<body>\n' +
      tpl.innerHTML +
      '\n<script>\n(function () {\n"use strict";\n' +
      'var SAMPLE_PHOTOS = ' + serializeForScript(SAMPLE_PHOTOS) + ';\n' +
      'var DEFAULT_DATA = ' + serializeForScript(safeDefaults) + ';\n' +
      'var FONT_5X7 = ' + serializeForScript(FONT_5X7) + ';\n' +
      'var HEART_SMALL_SLOTS = ' + serializeForScript(HEART_SMALL_SLOTS) + ';\n' +
      initExperience.toString() + '\n' +
      'initExperience(' + serializeForScript(exportData) + ', { standalone: true });\n' +
      '})();\n<\/script>\n</body>\n</html>'
    );
  }

  function initCreator() {
    var saved = {};
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) saved = JSON.parse(raw);
    } catch (_) {}

    var app = initExperience(saved);

    var btnCustomize = document.getElementById('btn-customize');
    var drawer = document.getElementById('editor-drawer');
    var drawerBackdrop = document.getElementById('drawer-backdrop');
    var btnCloseDrawer = document.getElementById('btn-close-drawer');
    var creatorPassTip = document.getElementById('creator-pass-tip');

    var photoDropzone = document.getElementById('photo-dropzone');
    var photoInput = document.getElementById('photo-input');
    var photoThumbGrid = document.getElementById('photo-thumb-grid');

    var inputPass = document.getElementById('input-pass');
    var inputRecipient = document.getElementById('input-recipient');
    var inputHint = document.getElementById('input-hint');
    var inputBanner = document.getElementById('input-banner');
    var inputLetterTitle = document.getElementById('input-letter-title');
    var inputLetterBody = document.getElementById('input-letter-body');

    var btnExport = document.getElementById('btn-export-html');
    var btnClearPhotos = document.getElementById('btn-clear-photos');
    var btnResetAll = document.getElementById('btn-reset-all');
    var toastEl = document.getElementById('toast');
    var toastTimer = null;

    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toastEl.classList.remove('show');
      }, 2600);
    }

    function saveLocal() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(app.getState()));
      } catch (_) {}
    }

    function updateCreatorTip() {
      var p = String(app.getState().passcode || '').trim();
      creatorPassTip.textContent = p
        ? '(Bản chỉnh sửa — pass hiện tại: ' + p + ')'
        : '(Chưa đặt pass)';
    }

    function renderThumbs() {
      var s = app.getState();
      var photos = s.photos || [];
      photoThumbGrid.innerHTML = '';

      photos.forEach(function (ph, idx) {
        var box = document.createElement('div');
        box.className = 'thumb-item' + (idx === (s.featuredIndex || 0) ? ' is-featured' : '');

        var img = document.createElement('img');
        img.src = ph.url;
        img.alt = 'Ảnh ' + (idx + 1);

        var star = document.createElement('button');
        star.type = 'button';
        star.className = 'thumb-star';
        star.textContent = '★';
        star.title = 'Đặt làm ảnh lớn chính giữa trái tim';
        star.addEventListener('click', function () {
          app.updateState({ featuredIndex: idx });
          saveLocal();
          renderThumbs();
          showToast('⭐ Đã chọn làm ảnh lớn giữa trái tim');
        });

        var del = document.createElement('button');
        del.type = 'button';
        del.className = 'thumb-del';
        del.textContent = '✕';
        del.title = 'Xóa ảnh này';
        del.addEventListener('click', function () {
          var next = photos.slice();
          next.splice(idx, 1);
          var nextFeat = s.featuredIndex || 0;
          if (nextFeat >= next.length) nextFeat = Math.max(0, next.length - 1);
          app.updateState({ photos: next, featuredIndex: nextFeat });
          saveLocal();
          renderThumbs();
        });

        box.appendChild(img);
        box.appendChild(star);
        box.appendChild(del);
        photoThumbGrid.appendChild(box);
      });
    }

    function syncForm() {
      var s = app.getState();
      inputPass.value = s.passcode || '';
      inputRecipient.value = s.recipient || '';
      inputHint.value = s.passHint || '';
      inputBanner.value = s.santaBanner || '';
      inputLetterTitle.value = s.letterTitle || '';
      inputLetterBody.value = s.letterBody || '';
      updateCreatorTip();
      renderThumbs();
    }

    function openDrawer() {
      drawer.classList.add('open');
      drawerBackdrop.classList.add('open');
    }

    function closeDrawer() {
      drawer.classList.remove('open');
      drawerBackdrop.classList.remove('open');
    }

    btnCustomize.addEventListener('click', openDrawer);
    btnCloseDrawer.addEventListener('click', closeDrawer);
    drawerBackdrop.addEventListener('click', closeDrawer);

    // Quick stage jump buttons inside editor
    drawer.querySelector('.scene-jump-bar').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-jump]');
      if (!btn) return;
      app.jumpToStage(btn.getAttribute('data-jump'));
    });

    function addFiles(fileList) {
      var files = Array.prototype.slice.call(fileList || []).filter(function (f) {
        return f.type && f.type.indexOf('image/') === 0;
      });
      if (!files.length) return;

      var remaining = files.length;
      var added = [];
      files.forEach(function (file, i) {
        compressImage(file, 880, 0.84, function (dataUrl) {
          added[i] = {
            url: dataUrl,
            caption: file.name.replace(/\.[^.]+$/, '')
          };
          remaining--;
          if (remaining === 0) {
            var cur = (app.getState().photos || []).slice();
            var merged = cur.concat(added);
            app.updateState({ photos: merged });
            saveLocal();
            renderThumbs();
            showToast('💖 Đã thêm ' + added.length + ' ảnh vào trái tim!');
          }
        });
      });
    }

    photoInput.addEventListener('change', function (e) {
      addFiles(e.target.files);
      e.target.value = '';
    });

    photoDropzone.addEventListener('dragover', function (e) {
      e.preventDefault();
      photoDropzone.classList.add('dragover');
    });
    photoDropzone.addEventListener('dragleave', function () {
      photoDropzone.classList.remove('dragover');
    });
    photoDropzone.addEventListener('drop', function (e) {
      e.preventDefault();
      photoDropzone.classList.remove('dragover');
      addFiles(e.dataTransfer.files);
    });

    inputPass.addEventListener('input', function () {
      // Digits only (up to 4 digits) for keypad compatibility
      var clean = inputPass.value.replace(/\D+/g, '').slice(0, 4);
      if (inputPass.value !== clean) inputPass.value = clean;
      app.updateState({ passcode: clean });
      updateCreatorTip();
      saveLocal();
    });

    function bindField(el, key) {
      el.addEventListener('input', function () {
        var patch = {};
        patch[key] = el.value;
        app.updateState(patch);
        saveLocal();
      });
    }

    bindField(inputRecipient, 'recipient');
    bindField(inputHint, 'passHint');
    bindField(inputBanner, 'santaBanner');
    bindField(inputLetterTitle, 'letterTitle');
    bindField(inputLetterBody, 'letterBody');

    btnClearPhotos.addEventListener('click', function () {
      app.updateState({ photos: [], featuredIndex: 0 });
      saveLocal();
      renderThumbs();
      showToast('Đã chuyển về bộ ảnh minh họa mẫu');
    });

    btnResetAll.addEventListener('click', function () {
      if (!confirm('Đặt lại toàn bộ ảnh, mật khẩu và lời chúc về mặc định?')) return;
      app.updateState(Object.assign({}, DEFAULT_DATA, { photos: [] }));
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (_) {}
      syncForm();
      showToast('Đã đặt lại mặc định');
    });

    btnExport.addEventListener('click', function () {
      var clone = JSON.parse(JSON.stringify(app.getState()));
      var rawPin = String(clone.passcode || '').trim();
      if (rawPin && rawPin.length !== 4) {
        alert('Mật khẩu bàn phím số cần đúng 4 chữ số (hoặc để trống nếu không khóa) nha!');
        inputPass.focus();
        return;
      }
      if (rawPin) {
        clone.passHash = app.hashPin(rawPin);
      }
      clone.passcode = '';

      var html = buildStandaloneHtml(clone);
      var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'qua-noel-' + slugify(clone.recipient) + '.html';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1500);
      showToast('🎁 Đã tải file quà tặng (.html) thành công!');
    });

    syncForm();
  }

  initCreator();
})();
