/*
 * VIDZO template helper. In a HyperFrames render it only returns the runtime's variables.
 * In a plain browser opened with ?preview (the app's live preview), it reads variables from the
 * URL hash, binds data-var-text / data-var-src, mimics clip visibility and loops the timeline.
 */
(function () {
  window.__timelines = window.__timelines || {};
  var hf = window.__hyperframes;
  var preview = !hf && /[?&]preview\b/.test(location.search);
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
      tl.eventCallback('onComplete', function () { tl.restart(); });
      tl.play(0);
    },
  };
})();
