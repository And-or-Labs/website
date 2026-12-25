/* Foundation charts — a small, dependency-free SVG chart library.
   window.Foundation.chart(el, spec) renders one chart into el.
   Colour comes from Foundation.palette only; every chart gets a hover tooltip,
   keyboard focus on marks, an accessible name and a "View as table" toggle. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';

  var palette = {
    categorical: ['#1B4DFF', '#FF4FA3', '#B0145F', '#7B5CFF', '#E0338A', '#5B8CFF'],
    categoricalNames: ['Blue', 'Pink', 'Raspberry', 'Violet', 'Cerise', 'Sky'],
    other: '#979590',
    context: '#B6B4AF',
    blue: { 100: '#DFE8FE', 200: '#BED0FF', 300: '#93B2FF', 400: '#638EFE', 500: '#1B4DFF', 600: '#0031E4', 700: '#0B1F7A' },
    pink: { 100: '#FEDDEC', 200: '#FFB9D8', 300: '#F98BBE', 400: '#FF4FA3', 500: '#D0027C', 600: '#9B0059', 700: '#6E003B' },
    grey: { 100: '#EAE8E2', 200: '#D3D1CB', 300: '#B6B4AF', 400: '#979590', 500: '#76746F', 600: '#575550', 700: '#3C3A36' },
    diverging: { negative: ['#9B0059', '#D0027C', '#FF4FA3', '#F98BBE', '#FFB9D8'], mid: '#EAE8E2', positive: ['#BED0FF', '#93B2FF', '#638EFE', '#1B4DFF', '#0031E4'] },
    status: { good: '#14935A', warning: '#F2A600', serious: '#EB6A2E', critical: '#D7263D' },
    statusText: { good: '#0E6B41', critical: '#B3192E' },
    ledge: { '#1B4DFF': '#0B1F7A', '#FF4FA3': '#E0338A', '#B0145F': '#6E003B', '#7B5CFF': '#4A33C2', '#E0338A': '#9B0059', '#5B8CFF': '#1B4DFF', '#979590': '#575550', '#B6B4AF': '#76746F' },
    ink: '#16140f', inkSecondary: '#4e4e4e', surface: '#fdfdf8', grid: '#e7e5dd', axis: '#c6c6c6'
  };
  /* label colour inside a fill: white or ink, whichever contrasts more */
  var onFill = { '#1B4DFF': '#ffffff', '#FF4FA3': '#16140f', '#B0145F': '#ffffff', '#7B5CFF': '#ffffff', '#E0338A': '#16140f', '#5B8CFF': '#16140f', '#979590': '#16140f', '#B6B4AF': '#16140f' };

  function s(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function h(tag, cls, parent, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }
  function fmt(v, unit) {
    var a = Math.abs(v), out;
    if (a >= 1e9) out = (v / 1e9).toFixed(a >= 1e10 ? 0 : 1) + 'B';
    else if (a >= 1e6) out = (v / 1e6).toFixed(a >= 1e7 ? 0 : 1) + 'M';
    else if (a >= 1e4) out = (v / 1e3).toFixed(a >= 1e5 ? 0 : 1) + 'K';
    else out = (Math.round(v * 10) / 10).toLocaleString();
    out = out.replace('.0', '').replace('-', '');
    var sign = v < 0 ? '−' : '';
    if (unit === '%') return sign + out + '%';
    if (unit === '$') return sign + '$' + out;
    return sign + out;
  }
  function nice(max, count) {
    count = count || 4;
    if (max <= 0) return { max: 1, ticks: [0, 1] };
    var raw = max / count, mag = Math.pow(10, Math.floor(Math.log10(raw))), r = raw / mag;
    var step = (r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10) * mag;
    var top = Math.ceil(max / step) * step, ticks = [];
    for (var t = 0; t <= top + 1e-9; t += step) ticks.push(Math.round(t * 1e6) / 1e6);
    return { max: top, ticks: ticks };
  }
  /* column with 4px rounded data end, square at the baseline */
  function colPath(x, y, w, hgt, r) {
    r = Math.min(r, w / 2, hgt);
    if (hgt <= 0) return '';
    return 'M' + x + ',' + (y + hgt) + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + hgt) + 'Z';
  }
  function barPath(x, y, w, hgt, r) {
    r = Math.min(r, hgt / 2, w);
    if (w <= 0) return '';
    return 'M' + x + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + hgt - r) + 'Q' + (x + w) + ',' + (y + hgt) + ' ' + (x + w - r) + ',' + (y + hgt) + 'H' + x + 'Z';
  }

  function barPathLeft(x0, y, w, hgt, r) {
    r = Math.min(r, hgt / 2, w);
    if (w <= 0) return '';
    var x = x0 - w;
    return 'M' + x0 + ',' + y + 'H' + (x + r) + 'Q' + x + ',' + y + ' ' + x + ',' + (y + r) + 'V' + (y + hgt - r) + 'Q' + x + ',' + (y + hgt) + ' ' + (x + r) + ',' + (y + hgt) + 'H' + x0 + 'Z';
  }

  /* ---------- shell: title, legend, svg, tooltip, table toggle ---------- */
  function shell(el, spec, series) {
    el.innerHTML = '';
    var root = h('figure', 'f-viz', el);
    if (spec.title) h('figcaption', 'f-viz-title', root, spec.title);
    if (spec.subtitle) h('p', 'f-viz-sub', root, spec.subtitle);
    if (series && series.length >= 2) {
      var lg = h('div', 'f-viz-legend', root);
      series.forEach(function (sr) {
        var it = h('span', 'f-viz-key', lg);
        var sw = h('i', null, it); sw.style.background = sr.color;
        it.appendChild(document.createTextNode(sr.name));
      });
    }
    var stage = h('div', 'f-viz-stage', root);
    var W = spec.width || 560, H = spec.height || 240;
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': spec.title || spec.type }, stage);
    var tip = h('div', 'f-viz-tip', stage);
    tip.setAttribute('role', 'status');
    return { root: root, stage: stage, svg: svg, tip: tip, W: W, H: H };
  }
  function showTip(c, x, y, html) {
    c.tip.innerHTML = html;
    c.tip.style.opacity = 1;
    var sw = c.stage.clientWidth / c.W, sh = c.stage.clientHeight / c.H;
    var px = x * sw, py = y * sh, tw = c.tip.offsetWidth;
    var th = c.tip.offsetHeight;
    var left = px - tw / 2;
    left = Math.max(0, Math.min(c.stage.clientWidth - tw, left));
    var top = py - th - 12; if (top < 0) top = py + 16;
    c.tip.style.left = left + 'px';
    c.tip.style.top = top + 'px';
  }
  function hideTip(c) { c.tip.style.opacity = 0; }
  function tipRow(color, name, value) {
    return '<div class="r">' + (color ? '<i style="background:' + color + '"></i>' : '') + '<span>' + name + '</span><b>' + value + '</b></div>';
  }
  function bindMark(c, node, x, y, html, label) {
    node.setAttribute('tabindex', '0');
    node.setAttribute('aria-label', label);
    node.classList.add('f-viz-mark');
    var on = function () { node.classList.add('is-hot'); showTip(c, x, y, html); };
    var off = function () { node.classList.remove('is-hot'); hideTip(c); };
    node.addEventListener('mouseenter', on); node.addEventListener('focus', on);
    node.addEventListener('mouseleave', off); node.addEventListener('blur', off);
  }
  function tableToggle(c, head, rows) {
    var btn = h('button', 'f-viz-tablebtn', c.root, 'View as table');
    btn.type = 'button';
    var wrap = h('div', 'f-viz-table', c.root);
    wrap.hidden = true;
    var t = h('table', 'f-table', wrap), tr = h('tr', null, h('thead', null, t));
    head.forEach(function (x, i) { var th = h('th', i ? 'num' : null, tr, x); });
    var tb = h('tbody', null, t);
    rows.forEach(function (r) { var row = h('tr', null, tb); r.forEach(function (v, i) { h('td', i ? 'num' : null, row, v); }); });
    btn.addEventListener('click', function () { wrap.hidden = !wrap.hidden; btn.textContent = wrap.hidden ? 'View as table' : 'Hide table'; });
  }
  function yAxis(c, g, plot, scale, unit) {
    scale.ticks.forEach(function (t) {
      var y = plot.y + plot.h - (t / scale.max) * plot.h;
      s('line', { x1: plot.x, x2: plot.x + plot.w, y1: y, y2: y, class: t === 0 ? 'f-viz-axis' : 'f-viz-grid' }, g);
      s('text', { x: plot.x - 8, y: y + 4, 'text-anchor': 'end', class: 'f-viz-tick' }, g).textContent = fmt(t, unit);
    });
  }
  function ledgeFor(col) { return palette.ledge[col] || palette.ink; }

  /* ---------- chart types ---------- */
  var types = {};

  /* Column: one series. Highlight one bar; the rest stay context grey. */
  types.column = function (el, spec) {
    var c = shell(el, spec), d = spec.data, unit = spec.unit;
    var plot = { x: 44, y: 16, w: c.W - 56, h: c.H - 44 };
    var sc = nice(Math.max.apply(null, d.map(function (x) { return x.value; })));
    var g = s('g', null, c.svg); yAxis(c, g, plot, sc, unit);
    var band = plot.w / d.length, bw = Math.min(24, band * 0.6);
    d.forEach(function (p, i) {
      var hl = spec.highlight == null || spec.highlight === i;
      var col = hl ? palette.categorical[0] : palette.context;
      var bh = (p.value / sc.max) * plot.h, x = plot.x + band * i + (band - bw) / 2, y = plot.y + plot.h - bh;
      var m = s('g', null, c.svg);
      s('path', { d: colPath(x, y + 2, bw, bh, 4), fill: ledgeFor(col), class: 'f-viz-ledge' }, m);
      s('path', { d: colPath(x, y, bw, bh, 4), fill: col }, m);
      s('text', { x: x + bw / 2, y: plot.y + plot.h + 16, 'text-anchor': 'middle', class: 'f-viz-tick' }, c.svg).textContent = p.label;
      if (spec.highlight === i) s('text', { x: x + bw / 2, y: y - 6, 'text-anchor': 'middle', class: 'f-viz-val' }, c.svg).textContent = fmt(p.value, unit);
      bindMark(c, m, x + bw / 2, y, tipRow(col, p.label, fmt(p.value, unit)), p.label + ': ' + fmt(p.value, unit));
    });
    tableToggle(c, [spec.xLabel || 'Label', spec.yLabel || 'Value'], d.map(function (p) { return [p.label, fmt(p.value, unit)]; }));
  };

  /* Bar: horizontal, ranked, value at the tip. */
  types.bar = function (el, spec) {
    var d = spec.data.slice().sort(function (a, b) { return b.value - a.value; }), unit = spec.unit;
    spec.height = spec.height || d.length * 32 + 16;
    var c = shell(el, spec), lw = spec.labelWidth || 120;
    var plot = { x: lw, y: 8, w: c.W - lw - 56, h: c.H - 16 };
    var max = nice(d[0].value).max, rowH = plot.h / d.length, bh = Math.min(20, rowH * 0.62);
    s('line', { x1: plot.x, x2: plot.x, y1: plot.y, y2: plot.y + plot.h, class: 'f-viz-axis' }, c.svg);
    d.forEach(function (p, i) {
      var hl = spec.highlight == null || spec.highlight === p.label;
      var col = hl ? palette.categorical[0] : palette.context;
      var w = (p.value / max) * plot.w, y = plot.y + rowH * i + (rowH - bh) / 2;
      var m = s('g', null, c.svg);
      s('path', { d: barPath(plot.x, y + 2, w, bh, 4), fill: ledgeFor(col), class: 'f-viz-ledge' }, m);
      s('path', { d: barPath(plot.x, y, w, bh, 4), fill: col }, m);
      s('text', { x: plot.x - 10, y: y + bh / 2 + 4, 'text-anchor': 'end', class: 'f-viz-cat' }, c.svg).textContent = p.label;
      s('text', { x: plot.x + w + 8, y: y + bh / 2 + 4, class: 'f-viz-val' }, c.svg).textContent = fmt(p.value, unit);
      bindMark(c, m, plot.x + w, y, tipRow(col, p.label, fmt(p.value, unit)), p.label + ': ' + fmt(p.value, unit));
    });
    tableToggle(c, [spec.xLabel || 'Label', spec.yLabel || 'Value'], d.map(function (p) { return [p.label, fmt(p.value, unit)]; }));
  };

  /* Grouped and stacked columns: 2+ series, categorical slots in fixed order. */
  function multiSeries(spec) {
    return spec.series.map(function (sr, i) { return { name: sr.name, values: sr.values, color: sr.color || palette.categorical[i] || palette.other }; });
  }
  types.grouped = function (el, spec) {
    var ser = multiSeries(spec), cats = spec.categories, unit = spec.unit;
    var c = shell(el, spec, ser), plot = { x: 44, y: 12, w: c.W - 56, h: c.H - 40 };
    var all = []; ser.forEach(function (sr) { all = all.concat(sr.values); });
    var sc = nice(Math.max.apply(null, all)); yAxis(c, c.svg, plot, sc, unit);
    var band = plot.w / cats.length, bw = Math.min(24, (band * 0.7) / ser.length - 2);
    cats.forEach(function (cat, ci) {
      var gx = plot.x + band * ci + (band - (bw + 2) * ser.length + 2) / 2;
      ser.forEach(function (sr, si) {
        var v = sr.values[ci], bh = (v / sc.max) * plot.h, x = gx + si * (bw + 2), y = plot.y + plot.h - bh;
        var m = s('g', null, c.svg);
        s('path', { d: colPath(x, y + 2, bw, bh, 4), fill: ledgeFor(sr.color), class: 'f-viz-ledge' }, m);
        s('path', { d: colPath(x, y, bw, bh, 4), fill: sr.color }, m);
        bindMark(c, m, x + bw / 2, y, '<div class="h">' + cat + '</div>' + tipRow(sr.color, sr.name, fmt(v, unit)), cat + ', ' + sr.name + ': ' + fmt(v, unit));
      });
      s('text', { x: plot.x + band * ci + band / 2, y: plot.y + plot.h + 16, 'text-anchor': 'middle', class: 'f-viz-tick' }, c.svg).textContent = cat;
    });
    tableToggle(c, [''].concat(ser.map(function (x) { return x.name; })), cats.map(function (cat, ci) { return [cat].concat(ser.map(function (sr) { return fmt(sr.values[ci], unit); })); }));
  };
  types.stacked = function (el, spec) {
    var ser = multiSeries(spec), cats = spec.categories, unit = spec.unit;
    var c = shell(el, spec, ser), plot = { x: 44, y: 12, w: c.W - 56, h: c.H - 40 };
    var totals = cats.map(function (_, ci) { return ser.reduce(function (a, sr) { return a + sr.values[ci]; }, 0); });
    var sc = nice(Math.max.apply(null, totals)); yAxis(c, c.svg, plot, sc, unit);
    var band = plot.w / cats.length, bw = Math.min(24, band * 0.6);
    cats.forEach(function (cat, ci) {
      var x = plot.x + band * ci + (band - bw) / 2, acc = 0;
      var rows = '<div class="h">' + cat + ' · ' + fmt(totals[ci], unit) + '</div>';
      ser.slice().reverse().forEach(function (sr) { rows += tipRow(sr.color, sr.name, fmt(sr.values[ci], unit)); });
      var m = s('g', null, c.svg);
      ser.forEach(function (sr, si) {
        var v = sr.values[ci], bh = (v / sc.max) * plot.h, y = plot.y + plot.h - acc - bh;
        var top = si === ser.length - 1;
        var gap = si === 0 ? 0 : 2; /* 2px surface gap between segments */
        s('path', { d: top ? colPath(x, y, bw, bh - gap, 4) : 'M' + x + ',' + y + 'h' + bw + 'v' + Math.max(0, bh - gap) + 'h' + (-bw) + 'Z', fill: sr.color }, m);
        acc += bh;
      });
      bindMark(c, m, x + bw / 2, plot.y + plot.h - acc, rows, cat + ': total ' + fmt(totals[ci], unit));
      s('text', { x: x + bw / 2, y: plot.y + plot.h + 16, 'text-anchor': 'middle', class: 'f-viz-tick' }, c.svg).textContent = cat;
    });
    tableToggle(c, [''].concat(ser.map(function (x) { return x.name; })).concat(['Total']), cats.map(function (cat, ci) { return [cat].concat(ser.map(function (sr) { return fmt(sr.values[ci], unit); })).concat([fmt(totals[ci], unit)]); }));
  };

  /* Line / area: 2px lines, end dots with a surface ring, crosshair tooltip. */
  types.line = function (el, spec) {
    var ser = multiSeries(spec), xs = spec.x, unit = spec.unit, area = spec.area;
    var c = shell(el, spec, ser);
    var right = ser.length <= 4 && !spec.noEndLabels ? 96 : 16;
    var plot = { x: 44, y: 12, w: c.W - 44 - right, h: c.H - 40 };
    var all = []; ser.forEach(function (sr) { all = all.concat(sr.values); });
    var sc = nice(Math.max.apply(null, all)); yAxis(c, c.svg, plot, sc, unit);
    var X = function (i) { return plot.x + (plot.w * i) / (xs.length - 1); };
    var Y = function (v) { return plot.y + plot.h - (v / sc.max) * plot.h; };
    /* andor-labs patch: thin x labels by plot width, and drop the regular tick that would collide with the always-shown last label (they overlapped at phone widths). */ var every = Math.ceil(xs.length / Math.max(3, Math.min(6, Math.floor(plot.w / 64))));
    xs.forEach(function (lab, i) { if ((i % every === 0 && xs.length - 1 - i >= every / 2) || i === xs.length - 1) s('text', { x: X(i), y: plot.y + plot.h + 16, 'text-anchor': 'middle', class: 'f-viz-tick' }, c.svg).textContent = lab; });
    var ends = [];
    ser.forEach(function (sr) {
      var pts = sr.values.map(function (v, i) { return X(i) + ',' + Y(v); }).join(' ');
      if (area) s('polygon', { points: X(0) + ',' + Y(0) + ' ' + pts + ' ' + X(xs.length - 1) + ',' + Y(0), fill: sr.color, 'fill-opacity': 0.1 }, c.svg);
      s('polyline', { points: pts, fill: 'none', stroke: sr.color, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, c.svg);
      var li = sr.values.length - 1;
      s('circle', { cx: X(li), cy: Y(sr.values[li]), r: 4, fill: sr.color, stroke: palette.surface, 'stroke-width': 2 }, c.svg);
      ends.push({ y: Y(sr.values[li]), sr: sr, v: sr.values[li] });
    });
    if (right > 16) { /* direct end labels only where they don't collide */
      ends.sort(function (a, b) { return a.y - b.y; });
      var last = -99;
      ends.forEach(function (e) { if (e.y - last >= 16 || ends.length === 1) { s('text', { x: plot.x + plot.w + 10, y: e.y + 4, class: 'f-viz-cat' }, c.svg).textContent = (ser.length > 1 ? e.sr.name + ' ' : '') + fmt(e.v, unit); last = e.y; } });
    }
    /* crosshair */
    var cross = s('line', { y1: plot.y, y2: plot.y + plot.h, class: 'f-viz-cross', opacity: 0 }, c.svg);
    var dots = ser.map(function (sr) { return s('circle', { r: 5, fill: sr.color, stroke: palette.surface, 'stroke-width': 2, opacity: 0 }, c.svg); });
    var hit = s('rect', { x: plot.x, y: plot.y, width: plot.w, height: plot.h, fill: 'transparent', tabindex: 0, 'aria-label': (spec.title || 'Line chart') + ': use arrow keys to read values' }, c.svg);
    var cur = xs.length - 1;
    function at(i) {
      cur = Math.max(0, Math.min(xs.length - 1, i));
      cross.setAttribute('x1', X(cur)); cross.setAttribute('x2', X(cur)); cross.setAttribute('opacity', 1);
      var html = '<div class="h">' + xs[cur] + '</div>';
      ser.forEach(function (sr, si) { dots[si].setAttribute('cx', X(cur)); dots[si].setAttribute('cy', Y(sr.values[cur])); dots[si].setAttribute('opacity', 1); html += tipRow(sr.color, sr.name, fmt(sr.values[cur], unit)); });
      showTip(c, X(cur), plot.y + 10, html);
    }
    function off() { cross.setAttribute('opacity', 0); dots.forEach(function (d) { d.setAttribute('opacity', 0); }); hideTip(c); }
    hit.addEventListener('mousemove', function (e) {
      var r = c.svg.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * c.W;
      at(Math.round(((x - plot.x) / plot.w) * (xs.length - 1)));
    });
    hit.addEventListener('mouseleave', off); hit.addEventListener('blur', off);
    hit.addEventListener('focus', function () { at(cur); });
    hit.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { at(cur - 1); e.preventDefault(); } if (e.key === 'ArrowRight') { at(cur + 1); e.preventDefault(); } });
    tableToggle(c, [spec.xLabel || ''].concat(ser.map(function (x) { return x.name; })), xs.map(function (lab, i) { return [lab].concat(ser.map(function (sr) { return fmt(sr.values[i], unit); })); }));
  };
  types.area = function (el, spec) { spec.area = true; types.line(el, spec); };

  /* Scatter: up to three series (all-pairs validated). */
  types.scatter = function (el, spec) {
    var ser = multiSeries(spec).slice(0, 3), unit = spec.unit;
    var c = shell(el, spec, ser), plot = { x: 48, y: 12, w: c.W - 64, h: c.H - 48 };
    var xs = [], ys = []; ser.forEach(function (sr) { sr.values.forEach(function (p) { xs.push(p[0]); ys.push(p[1]); }); });
    var sx = nice(Math.max.apply(null, xs)), sy = nice(Math.max.apply(null, ys)); yAxis(c, c.svg, plot, sy, unit);
    sx.ticks.forEach(function (t) { s('text', { x: plot.x + (t / sx.max) * plot.w, y: plot.y + plot.h + 16, 'text-anchor': 'middle', class: 'f-viz-tick' }, c.svg).textContent = fmt(t, spec.xUnit); });
    if (spec.xLabel) s('text', { x: plot.x + plot.w, y: plot.y + plot.h + 32, 'text-anchor': 'end', class: 'f-viz-tick' }, c.svg).textContent = spec.xLabel;
    var rows = [];
    ser.forEach(function (sr) {
      sr.values.forEach(function (p) {
        var x = plot.x + (p[0] / sx.max) * plot.w, y = plot.y + plot.h - (p[1] / sy.max) * plot.h;
        var m = s('circle', { cx: x, cy: y, r: 5, fill: sr.color, stroke: palette.surface, 'stroke-width': 2 }, c.svg);
        var name = p[2] || sr.name;
        bindMark(c, m, x, y, '<div class="h">' + name + '</div>' + tipRow(null, spec.xLabel || 'x', fmt(p[0], spec.xUnit)) + tipRow(null, spec.yLabel || 'y', fmt(p[1], unit)), name);
        rows.push([name + (p[2] ? ' (' + sr.name + ')' : ''), fmt(p[0], spec.xUnit), fmt(p[1], unit)]);
      });
    });
    tableToggle(c, ['Point', spec.xLabel || 'x', spec.yLabel || 'y'], rows);
  };

  /* Heatmap: sequential, one hue (blue by default, pink for a second context). */
  types.heatmap = function (el, spec) {
    var ramp = palette[spec.hue || 'blue'], steps = [100, 200, 300, 400, 500, 600, 700];
    spec.height = spec.height || spec.rows.length * 30 + 28;
    var c = shell(el, spec), lw = 56, plot = { x: lw, y: 22, w: c.W - lw - 8, h: spec.rows.length * 30 };
    var flat = []; spec.values.forEach(function (r) { flat = flat.concat(r); });
    var max = Math.max.apply(null, flat), cw = plot.w / spec.cols.length, chh = 30;
    spec.cols.forEach(function (col, j) { s('text', { x: plot.x + cw * j + cw / 2, y: 14, 'text-anchor': 'middle', class: 'f-viz-tick' }, c.svg).textContent = col; });
    var rows = [];
    spec.rows.forEach(function (rw, i) {
      s('text', { x: lw - 8, y: plot.y + chh * i + chh / 2 + 4, 'text-anchor': 'end', class: 'f-viz-cat' }, c.svg).textContent = rw;
      spec.values[i].forEach(function (v, j) {
        var k = Math.min(6, Math.floor((v / max) * 6.999)), fill = ramp[steps[k]];
        var m = s('rect', { x: plot.x + cw * j + 1, y: plot.y + chh * i + 1, width: cw - 2, height: chh - 2, rx: 4, fill: fill }, c.svg);
        bindMark(c, m, plot.x + cw * (j + 1), plot.y + chh * i, '<div class="h">' + rw + ' · ' + spec.cols[j] + '</div>' + tipRow(fill, spec.valueLabel || 'Value', fmt(v, spec.unit)), rw + ' ' + spec.cols[j] + ': ' + fmt(v, spec.unit));
      });
      rows.push([rw].concat(spec.values[i].map(function (v) { return fmt(v, spec.unit); })));
    });
    var sc = h('div', 'f-viz-scale', c.root);
    h('span', null, sc, fmt(0, spec.unit));
    steps.forEach(function (st) { var i = h('i', null, sc); i.style.background = ramp[st]; });
    h('span', null, sc, fmt(max, spec.unit));
    tableToggle(c, [''].concat(spec.cols), rows);
  };

  /* Diverging bar: blue arm positive, pink arm negative, grey zero line. */
  types.diverging = function (el, spec) {
    var d = spec.data, unit = spec.unit;
    spec.height = spec.height || d.length * 30 + 24;
    var c = shell(el, spec), lw = 120, plot = { x: lw, y: 8, w: c.W - lw - 16, h: c.H - 24 };
    var m = nice(Math.max.apply(null, d.map(function (p) { return Math.abs(p.value); }))).max;
    var zx = plot.x + plot.w / 2, rowH = plot.h / d.length, bh = Math.min(18, rowH * 0.6);
    var pos = palette.diverging.positive[3], neg = palette.diverging.negative[1];
    d.forEach(function (p, i) {
      var w = (Math.abs(p.value) / m) * (plot.w / 2 - 40), y = plot.y + rowH * i + (rowH - bh) / 2, col = p.value >= 0 ? pos : neg;
      var g = s('g', null, c.svg);
      if (p.value >= 0) s('path', { d: barPath(zx, y, w, bh, 4), fill: col }, g);
      else s('path', { d: barPathLeft(zx, y, w, bh, 4), fill: col }, g);
      s('text', { x: lw - 10, y: y + bh / 2 + 4, 'text-anchor': 'end', class: 'f-viz-cat' }, c.svg).textContent = p.label;
      var vx = p.value >= 0 ? zx + w + 6 : zx - w - 6;
      s('text', { x: vx, y: y + bh / 2 + 4, 'text-anchor': p.value >= 0 ? 'start' : 'end', class: 'f-viz-val' }, c.svg).textContent = (p.value > 0 ? '+' : '') + fmt(p.value, unit);
      bindMark(c, g, p.value >= 0 ? zx + w : zx, y, tipRow(col, p.label, (p.value > 0 ? '+' : '') + fmt(p.value, unit)), p.label + ': ' + fmt(p.value, unit));
    });
    s('line', { x1: zx, x2: zx, y1: plot.y, y2: plot.y + plot.h, stroke: palette.grey[400], 'stroke-width': 1 }, c.svg);
    tableToggle(c, ['Label', spec.valueLabel || 'Change'], d.map(function (p) { return [p.label, fmt(p.value, unit)]; }));
  };

  /* Segmented bar: one whole split into parts (tall 28px, or thin 8px). */
  types.segmented = function (el, spec) {
    var d = spec.data, total = d.reduce(function (a, p) { return a + p.value; }, 0), tall = spec.variant !== 'thin';
    var ser = d.map(function (p, i) { return { name: p.label, color: p.color || palette.categorical[i] || palette.other }; });
    spec.height = tall ? 28 : 8;
    var c = shell(el, spec, ser), x = 0;
    c.svg.setAttribute('preserveAspectRatio', 'none');
    d.forEach(function (p, i) {
      var w = (p.value / total) * c.W, col = ser[i].color, gap = i < d.length - 1 ? 2 : 0;
      var m = s('g', null, c.svg);
      s('rect', { x: x, y: 0, width: Math.max(0, w - gap), height: spec.height, rx: tall ? 4 : 4, fill: col }, m);
      var pct = Math.round((p.value / total) * 100) + '%';
      if (tall && w > 44) s('text', { x: x + 8, y: 18, class: 'f-viz-in', fill: onFill[col] || '#16140f' }, m).textContent = pct;
      bindMark(c, m, x + w / 2, 0, tipRow(col, p.label, fmt(p.value, spec.unit) + ' · ' + pct), p.label + ': ' + pct);
      x += w;
    });
    tableToggle(c, ['Part', 'Value', 'Share'], d.map(function (p) { return [p.label, fmt(p.value, spec.unit), Math.round((p.value / total) * 100) + '%']; }));
  };

  /* Funnel: ordinal blue steps (700 → 400), conversion between stages. */
  types.funnel = function (el, spec) {
    var d = spec.data, steps = [700, 600, 500, 400];
    spec.height = spec.height || d.length * 40 + 8;
    var c = shell(el, spec), lw = 110, plot = { x: lw, y: 4, w: c.W - lw - 96, h: c.H - 8 }, rowH = plot.h / d.length, bh = Math.min(24, rowH * 0.62);
    d.forEach(function (p, i) {
      var col = palette.blue[steps[Math.min(i, steps.length - 1)]], w = (p.value / d[0].value) * plot.w, y = plot.y + rowH * i + (rowH - bh) / 2;
      var g = s('g', null, c.svg);
      s('path', { d: barPath(plot.x, y, w, bh, 4), fill: col }, g);
      s('text', { x: lw - 10, y: y + bh / 2 + 4, 'text-anchor': 'end', class: 'f-viz-cat' }, c.svg).textContent = p.label;
      var conv = i ? ' · ' + Math.round((p.value / d[i - 1].value) * 100) + '%' : '';
      s('text', { x: plot.x + w + 8, y: y + bh / 2 + 4, class: 'f-viz-val' }, c.svg).textContent = fmt(p.value) + conv;
      bindMark(c, g, plot.x + w, y, tipRow(col, p.label, fmt(p.value) + (i ? ' (' + Math.round((p.value / d[i - 1].value) * 100) + '% of previous)' : '')), p.label + ': ' + fmt(p.value));
    });
    tableToggle(c, ['Stage', 'Count', 'From previous'], d.map(function (p, i) { return [p.label, fmt(p.value), i ? Math.round((p.value / d[i - 1].value) * 100) + '%' : '—']; }));
  };

  /* Sparkline: 2px line, current point in the accent, history in context grey. */
  types.sparkline = function (el, spec) {
    el.innerHTML = '';
    var W = spec.width || 120, H = spec.height || 32, v = spec.values, mx = Math.max.apply(null, v), mn = Math.min.apply(null, v);
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, role: 'img', 'aria-label': (spec.label || 'Trend') + ', latest ' + fmt(v[v.length - 1], spec.unit) }, el);
    var X = function (i) { return 3 + ((W - 8) * i) / (v.length - 1); }, Y = function (x) { return H - 4 - ((x - mn) / (mx - mn || 1)) * (H - 8); };
    s('polyline', { points: v.map(function (x, i) { return X(i) + ',' + Y(x); }).join(' '), fill: 'none', stroke: spec.color || palette.grey[400], 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg);
    s('circle', { cx: X(v.length - 1), cy: Y(v[v.length - 1]), r: 4, fill: palette.categorical[0], stroke: palette.surface, 'stroke-width': 2 }, svg);
  };

  /* Stat tile: label · value · delta (direction × whether up is good) · sparkline. */
  types.stat = function (el, spec) {
    el.innerHTML = '';
    var t = h('div', 'f-stat-tile', el);
    h('div', 'f-stat-label', t, spec.label);
    var row = h('div', 'f-stat-row', t);
    h('div', 'f-stat-value', row, spec.display || fmt(spec.value, spec.unit));
    if (spec.trend) { var sp = h('div', null, row); types.sparkline(sp, { values: spec.trend, label: spec.label }); }
    if (spec.delta != null) {
      var up = spec.delta >= 0, good = spec.upIsGood === false ? !up : up;
      var d = h('div', 'f-stat-delta ' + (good ? 'good' : 'bad'), t);
      d.innerHTML = '<span aria-hidden="true">' + (up ? '▲' : '▼') + '</span> ' + (up ? '+' : '−') + Math.abs(spec.delta) + (spec.deltaUnit || '%') + ' <span class="vs">' + (spec.vs || 'vs last period') + '</span>';
    }
  };

  /* Meter: fill on a lighter step of the same ramp; severity changes the ramp. */
  types.meter = function (el, spec) {
    el.innerHTML = '';
    var m = h('div', 'f-meter', el), pct = Math.max(0, Math.min(1, spec.value / (spec.max || 100)));
    var top = h('div', 'f-meter-top', m);
    h('span', null, top, spec.label);
    h('b', null, top, spec.display || Math.round(pct * 100) + '%');
    var tr = h('div', 'f-meter-track', m), sev = spec.status;
    var fill = sev ? palette.status[sev] : palette.blue[500], track = sev ? palette.grey[100] : palette.blue[100];
    tr.style.background = track;
    var f = h('div', 'f-meter-fill', tr); f.style.width = pct * 100 + '%'; f.style.background = fill;
    tr.setAttribute('role', 'meter'); tr.setAttribute('aria-valuenow', spec.value); tr.setAttribute('aria-valuemax', spec.max || 100); tr.setAttribute('aria-label', spec.label);
    if (sev) { var st = h('div', 'f-status ' + sev, m); st.innerHTML = '<i aria-hidden="true"></i>' + (spec.statusLabel || sev); }
  };


  /* ---------- Binary: the brand's one ambient motion (see Motion policy) ----------
     Foundation.binary(el, {mode:'rain'|'symbol'|'still', ground:'paper'|'deep', symbol:'slash'|'venn'|'amp', from:0..1, rain:true})
     `rain` lets drops fall through a symbol field too (site footer; added here, not yet in the design system artifact).
     Faint, slow, structured. Pauses off-screen and in hidden tabs; draws one still frame under reduced motion. */
  function binary(el, o) {
    if (typeof el === 'string') el = document.querySelector(el);
    o = o || {};
    var mode = o.mode || 'still', deep = o.ground === 'deep';
    var ink = deep ? '245,245,238' : '22,20,15', base = deep ? 0.1 : 0.05;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.innerHTML = '';
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    var c = document.createElement('canvas');
    c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    el.appendChild(c);
    var x = c.getContext('2d'), W, H, cw = 9, rh = 13, cols, rows, bits, drops = [], next = 0, last = 0, glow = 0, hover = false, visible = true, raf;
    function size() {
      var d = window.devicePixelRatio || 1; W = el.clientWidth; H = el.clientHeight;
      c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
      cols = Math.floor(W / cw); rows = Math.ceil(H / rh); bits = [];
      for (var k = 0; k < cols; k++) { bits[k] = []; for (var r = 0; r < rows; r++) bits[k][r] = Math.random() < 0.5 ? 0 : 1; }
    }
    var from = o.from == null ? (mode === 'rain' ? 0.45 : 0) : o.from;
    function inSym(px, py) {
      var cx = W * (o.symbolX || 0.62);
      if ((o.symbol || 'slash') === 'slash') { var t = (py - H * 0.08) / (H * 0.84); if (t < 0 || t > 1) return false; return Math.abs(px - (cx + H * 0.22 - t * H * 0.44)) < 9; }
      var R = H * 0.34, cy = H * 0.48;
      if (o.symbol === 'venn') { var d1 = Math.hypot(px - cx, py - cy), d2 = Math.hypot(px - cx - R * 1.1, py - cy); return Math.abs(d1 - R) < 6 || Math.abs(d2 - R) < 6; }
      x.font = 'bold ' + Math.round(H * 0.9) + 'px Georgia,serif'; return false;
    }
    var ampMask = null;
    function buildAmp() {
      var m = document.createElement('canvas'); m.width = W; m.height = H; var mx = m.getContext('2d');
      mx.font = 'italic ' + Math.round(H * 0.95) + 'px "Source Serif 4",Georgia,serif'; mx.textAlign = 'center'; mx.textBaseline = 'middle';
      mx.fillText('&', W * (o.symbolX || 0.62), H * 0.52); ampMask = mx.getImageData(0, 0, W, H).data;
    }
    function hit(px, py) {
      if (o.symbol === 'amp') { if (!ampMask) buildAmp(); var i = ((Math.round(py) * W) + Math.round(px)) * 4 + 3; return ampMask[i] > 100; }
      return inSym(px, py);
    }
    function draw(ms) {
      var s = ms / 1000, dt = Math.min(0.05, s - last || 0); last = s;
      x.clearRect(0, 0, W, H); x.font = '10px ui-monospace,Menlo,monospace';
      var lit = {};
      if (mode === 'rain' || o.rain) {
        if (!reduce && s > next) { drops.push({ k: Math.floor(cols * from + Math.random() * cols * (1 - from)), y: -2, v: 0.7 + Math.random() * 0.5, len: 3 + Math.floor(Math.random() * 3) }); next = s + 1.2 + Math.random() * 2.5; }
        for (var i = drops.length - 1; i >= 0; i--) {
          var d = drops[i]; d.y += d.v * dt * 2.2; var hy = Math.floor(d.y);
          for (var j = 0; j < d.len; j++) { var ry = hy - j; if (ry >= 0 && ry < rows) { var key = d.k + ',' + ry; lit[key] = Math.max(lit[key] || 0, 1 - j / d.len); if (j === 0 && Math.random() < 0.02) bits[d.k][ry] ^= 1; } }
          if (hy - d.len > rows) drops.splice(i, 1);
        }
      }
      if (mode === 'symbol') glow += ((hover ? 1 : 0) - glow) * Math.min(1, dt * 1.5);
      for (var k = 0; k < cols; k++) for (var r = 0; r < rows; r++) {
        var px = k * cw + 4, py = r * rh + 11, a, col = ink, b = bits[k][r];
        var fade = from > 0 ? Math.min(1, Math.max(0, (k / cols - from * 0.6) / (from * 0.6 + 0.01))) : 1;
        if (mode === 'symbol' && hit(px, py)) { b = 1; a = 0.16 + glow * 0.6; if (glow > 0.3) col = '255,79,163'; }
        else a = (base + (lit[k + ',' + r] || 0) * 0.22) * fade;
        if (a < 0.012) continue;
        x.fillStyle = 'rgba(' + col + ',' + a.toFixed(3) + ')'; x.fillText(b, px, py);
      }
    }
    function loop(ms) { draw(ms); if (visible && !document.hidden && !reduce && mode !== 'still') raf = requestAnimationFrame(loop); }
    size(); draw(0);
    if (mode === 'symbol') {
      el.addEventListener('mouseenter', function () { hover = true; }); el.addEventListener('mouseleave', function () { hover = false; });
      el.addEventListener('touchstart', function () { hover = !hover; }, { passive: true });
    }
    if (mode === 'still' || reduce) return el;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); } }).observe(el);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); } });
    window.addEventListener('resize', function () { size(); ampMask = null; });
    raf = requestAnimationFrame(loop);
    return el;
  }

  function chart(el, spec) {
    if (typeof el === 'string') el = document.querySelector(el);
    var fn = types[spec.type];
    if (!fn) throw new Error('Foundation.chart: unknown type "' + spec.type + '"');
    fn(el, spec);
    return el;
  }

  window.Foundation = window.Foundation || {};
  window.Foundation.chart = chart;
  window.Foundation.binary = binary;
  window.Foundation.palette = palette;
  window.Foundation.format = fmt;
  window.Foundation.chartTypes = Object.keys(types);
})();
