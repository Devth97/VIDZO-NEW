/*
 * VIDZO template helper. In a HyperFrames render it only returns the runtime's variables.
 * In a plain browser opened with ?preview (the app's live preview), it reads variables from the
 * URL hash, binds data-var-text / data-var-src, mimics clip visibility and loops the timeline.
 *
 * Preview control (same-origin parent only):
 *   ?preview&paused&at=4.5    start paused on that frame instead of playing
 *   postMessage({ vidzo: 'play' | 'pause' | 'seek', t })   control playback
 *   posts back { vidzo: 'progress', t, d, playing } about ten times a second, and on every change
 */
(function () {
  window.__timelines = window.__timelines || {};
  var hf = window.__hyperframes;
  var preview = !hf && /[?&]preview\b/.test(location.search);
  var params = new URLSearchParams(location.search);
  function read() {
    if (!preview) return hf && hf.getVariables ? hf.getVariables() : {};
    try { return JSON.parse(decodeURIComponent(location.hash.slice(1)) || '{}') || {}; } catch (e) { return {}; }
  }
  var safeSrc = /^(https:\/\/|assets\/|data:image\/(png|jpeg|webp);base64,)/;
  window.VidzoTemplate = {
    preview: preview,
    vars: function () {
      var v = read();
      if (preview) {
        document.querySelectorAll('[data-var-text]').forEach(function (el) { var x = v[el.getAttribute('data-var-text')]; if (typeof x === 'string') el.textContent = x; });
        document.querySelectorAll('[data-var-src]').forEach(function (el) { var x = v[el.getAttribute('data-var-src')]; if (typeof x === 'string' && safeSrc.test(x)) el.setAttribute('src', x); });
      }
      var root = document.documentElement;
      ['brand', 'ink', 'accent', 'accentInk'].forEach(function (k) { if (typeof v[k] === 'string' && /^#[0-9a-f]{6}$/i.test(v[k])) root.style.setProperty('--' + k, v[k]); });
      return v;
    },
    finish: function (tl) {
      window.__timelines = window.__timelines || {};
      window.__timelines['main'] = tl;
      if (!preview) { tl.seek(0); return; }
      document.querySelectorAll('.clip').forEach(function (el) {
        var s = parseFloat(el.getAttribute('data-start')) || 0, d = parseFloat(el.getAttribute('data-duration')) || 0;
        tl.set(el, { visibility: 'hidden' }, 0);
        tl.set(el, { visibility: 'visible' }, s);
        if (d) tl.set(el, { visibility: 'hidden' }, s + d - 0.001);
      });
      var embedded = window.parent !== window, last = 0;
      function post() {
        if (!embedded) return;
        last = Date.now();
        window.parent.postMessage({ vidzo: 'progress', t: tl.time(), d: tl.duration(), playing: !tl.paused() }, location.origin);
      }
      tl.eventCallback('onUpdate', function () { if (Date.now() - last > 100) post(); });
      tl.eventCallback('onComplete', function () { tl.restart(); });
      window.addEventListener('message', function (e) {
        if (e.origin !== location.origin || e.source !== window.parent) return;
        var m = e.data;
        if (!m || typeof m.vidzo !== 'string') return;
        if (m.vidzo === 'play') tl.play();
        else if (m.vidzo === 'pause') tl.pause();
        else if (m.vidzo === 'seek' && typeof m.t === 'number' && isFinite(m.t)) tl.seek(Math.max(0, Math.min(tl.duration() - 0.01, m.t)), false);
        post();
      });
      if (params.has('paused')) { tl.seek(Math.max(0, parseFloat(params.get('at')) || 0), false); tl.pause(); }
      else tl.play(0);
      post();
    },
  };
})();
