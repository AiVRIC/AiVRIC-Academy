/* AiVRIC Learning: the situation board of a lab. A lab's lab.json can carry a "board": the systems, sites and
   people of the scenario as a map (zones, nodes, links), and the states they can be in. The lab player
   (assets/learn/labs.js) redraws it as the exercise moves: on entering a stage (stage.board steps) and after each
   decision (option.board steps). The build (tools/build.mjs) draws the opening state on the briefing page.
     board  { title, caption, view: [w, h], zones: [{ label, x, y, w, h }], nodes: [{ id, label, sub, icon, x, y, w }],
              links: [{ id, from, to, via: [x, y] }], states: { key: { label, tone } }, link_states: { key: { label } },
              start: { nodes: { id: state }, links: { id: state } } }
     step   { set: { nodeId: state }, links: { linkId: state }, say: "what changed, in a line" }
   Tones (how a state is drawn): ok, warn, alert (pulses), dead, cut, good, live, dim, blind.
   Link states: ok, attack, data, flow, cut, off. The board is a "dark island": it keeps the dark palette in light mode.
   Works in the browser (window.AivricLabBoard) and in Node (module.exports). */
(function (root) {
  'use strict';
  var W = 156, H = 56;
  // 24 x 24 stroke icons
  var ICONS = {
    server: 'M4 5.5h16v5.5H4V5.5ZM4 13h16v5.5H4V13ZM7 8.2h.01M7 15.8h.01M11 8.2h6M11 15.8h6',
    gateway: 'M12 3 4.5 6v5.8c0 4.4 3.2 7.9 7.5 9.2 4.3-1.3 7.5-4.8 7.5-9.2V6L12 3ZM9 12h6M12.5 9.5 15 12l-2.5 2.5',
    db: 'M5 6.5c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3ZM5 6.5v11c0 1.7 3.1 3 7 3s7-1.3 7-3v-11M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3',
    backup: 'M4 6h16v12H4V6ZM8 15.5h.01M12 9v5M9.8 11.2 12 9l2.2 2.2',
    site: 'M3 20.5V10l9-5.5 9 5.5v10.5M3 20.5h18M8 20.5v-6h8v6M8 17.5h8',
    cloud: 'M7 18.5h9.5a4 4 0 0 0 .7-7.95A5.5 5.5 0 0 0 6.6 9.6 4.45 4.45 0 0 0 7 18.5Z',
    chat: 'M4 5h16v11H10l-4.5 3.5V16H4V5ZM8 9.5h8M8 12.5h5',
    safe: 'M4.5 4.5h15v14h-15v-14ZM7 18.5v2M17 18.5v2M12 8.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM12 11.5v.01',
    outside: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z',
    people: 'M9 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 11ZM3.5 19.5a5.5 5.5 0 0 1 11 0M16.5 5a3 3 0 0 1 0 6M17.5 14.2a5.2 5.2 0 0 1 3 5.3',
    printer: 'M7 8V4h10v4M5 8h14v8h-2.5M7.5 16H5M7.5 13h9v7h-9v-7Z',
    laptop: 'M5.5 5.5h13v9.5h-13V5.5ZM3 18.5h18',
    key: 'M14.5 4a5.5 5.5 0 1 0 3.4 9.8L21 17v3h-3v-2h-2v-2h-2l-1.2-1.2A5.5 5.5 0 0 0 14.5 4ZM15.5 8.5h.01',
    globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3.5 9h17M3.5 15h17M12 3v18',
    truck: 'M3 6.5h10.5v9.5H3V6.5ZM13.5 10h4l3 3v3h-7v-6ZM7 18.8a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM17 18.8a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Z',
    page: 'M6.5 3.5h8l3.5 3.5v13.5h-11.5V3.5ZM14.5 3.5V7H18M9 11.5h6M9 14.5h6M9 17.5h3.5',
    phone: 'M8 3.5h8v17H8v-17ZM11 17.5h2',
    app: 'M4 5h16v14H4V5ZM4 9h16M7 7h.01M9.5 7h.01',
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var LINK_LABEL = { attack: 'Attack path', data: 'Data leaving', flow: 'Traffic', cut: 'Cut off', off: 'Not in use' };
  var seq = 0;

  function start(board) {
    var s = (board && board.start) || {}, st = { nodes: {}, links: {} }, k;
    for (k in s.nodes || {}) st.nodes[k] = s.nodes[k];
    for (k in s.links || {}) st.links[k] = s.links[k];
    return st;
  }
  function apply(st, step) {
    var k;
    for (k in step.set || {}) st.nodes[k] = step.set[k];
    for (k in step.links || {}) st.links[k] = step.links[k];
    return st;
  }
  function copy(st) { return apply({ nodes: {}, links: {} }, { set: st.nodes, links: st.links }); }
  // ids whose state differs between two board states
  function diff(a, b) {
    var out = { nodes: [], links: [] }, seen = {}, k;
    ['nodes', 'links'].forEach(function (kind) {
      seen = {};
      for (k in a[kind]) seen[k] = 1;
      for (k in b[kind]) seen[k] = 1;
      for (k in seen) if ((a[kind][k] || 'ok') !== (b[kind][k] || 'ok')) out[kind].push(k);
    });
    return out;
  }
  function stateOf(board, key) { return (board.states || {})[key] || { label: '', tone: key === 'ok' || !key ? 'ok' : 'warn' }; }
  // where the line from a node's centre towards (tx, ty) leaves its box
  function edge(n, tx, ty, pad) {
    var w = (n.w || W) / 2 + pad, h = H / 2 + pad, cx = n.x + (n.w || W) / 2, cy = n.y + H / 2, dx = tx - cx, dy = ty - cy;
    if (!dx && !dy) return [cx, cy];
    var s = Math.min(dx ? w / Math.abs(dx) : Infinity, dy ? h / Math.abs(dy) : Infinity);
    return [cx + dx * s, cy + dy * s];
  }
  var f1 = function (n) { return Math.round(n * 10) / 10; };
  // text that would run past its box is set a little narrower: the attributes to add to its <text>
  var fitText = function (t, per, room) { return String(t || '').length * per > room ? ' textLength="' + room + '" lengthAdjust="spacingAndGlyphs"' : ''; };

  // the states in use on the board right now, for the legend
  function legend(board, st) {
    var seen = {}, out = [], k, key;
    (board.nodes || []).forEach(function (n) {
      key = st.nodes[n.id]; if (!key || key === 'ok' || seen[key]) return;
      seen[key] = 1; var s = stateOf(board, key); if (s.label) out.push({ kind: 'node', key: key, tone: s.tone, label: s.label });
    });
    seen = {};
    (board.links || []).forEach(function (l) {
      k = st.links[l.id]; if (!k || k === 'ok' || seen[k]) return;
      seen[k] = 1; out.push({ kind: 'link', key: k, tone: k, label: ((board.link_states || {})[k] || {}).label || LINK_LABEL[k] || k });
    });
    return out;
  }
  // one line a screen reader can use in place of the picture
  function describe(board, st) {
    var bits = (board.nodes || []).map(function (n) { var s = stateOf(board, st.nodes[n.id]); return s.label ? n.label + ': ' + s.label : null; }).filter(Boolean);
    return (board.title || 'Situation board') + '. ' + (bits.length ? bits.join('. ') + '.' : 'Everything is in its normal state.');
  }

  function svg(board, st, opt) {
    opt = opt || {}; st = st || start(board);
    var uid = 'lb' + (opt.uid || ++seq), view = board.view || [1000, 560], changed = opt.changed || { nodes: [], links: [] };
    // Every coordinate is made a number before it is written: the board is data, and nothing in it may reach the markup as text.
    var num = function (v) { return +v || 0; };
    var nodes = (board.nodes || []).map(function (n) { return { id: n.id, label: n.label, sub: n.sub, icon: n.icon, x: num(n.x), y: num(n.y), w: num(n.w) || W }; });
    view = [num(view[0]) || 1000, num(view[1]) || 560];
    var byId = {}; nodes.forEach(function (n) { byId[n.id] = n; });
    var h = '<svg xmlns="http://www.w3.org/2000/svg" class="lb" viewBox="0 0 ' + view[0] + ' ' + view[1] + '" role="img" aria-label="' + esc(describe(board, st)) + '">' +
      '<defs>' + ['attack', 'data', 'flow'].map(function (k) {
        return '<marker id="' + uid + k + '" class="lb-arrow is-' + k + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1.5 9 5 1 8.5Z"/></marker>';
      }).join('') + '</defs>';
    (board.zones || []).forEach(function (z) {
      h += '<g class="lb-zone"><rect x="' + num(z.x) + '" y="' + num(z.y) + '" width="' + num(z.w) + '" height="' + num(z.h) + '" rx="18"/><text x="' + (num(z.x) + 16) + '" y="' + (num(z.y) + 23) + '">' + esc(z.label) + '</text></g>';
    });
    (board.links || []).forEach(function (l) {
      var a = byId[l.from], b = byId[l.to]; if (!a || !b) return;
      var via = l.via && l.via.length === 2 ? [num(l.via[0]), num(l.via[1])] : null;
      var ac = [a.x + (a.w || W) / 2, a.y + H / 2], bc = [b.x + (b.w || W) / 2, b.y + H / 2], key = st.links[l.id] || 'ok';
      var endPad = 7, lab = stateOf(board, st.nodes[b.id] || 'ok').label;
      if (lab) {                                        // the label sits over the node's top right corner
        var pwB = Math.round(lab.length * 6.9 + 16), tip = edge(b, via ? via[0] : ac[0], via ? via[1] : ac[1], endPad);
        if (tip[1] < b.y && tip[0] > b.x + b.w - pwB - 14 && tip[0] < b.x + b.w - 2) endPad = 17;
      }
      var p1 = edge(a, via ? via[0] : bc[0], via ? via[1] : bc[1], 3), p2 = edge(b, via ? via[0] : ac[0], via ? via[1] : ac[1], endPad);
      var d = 'M' + f1(p1[0]) + ' ' + f1(p1[1]) + (via ? ' Q' + via[0] + ' ' + via[1] + ' ' : ' L') + f1(p2[0]) + ' ' + f1(p2[1]);
      var mid = via ? [(p1[0] + 2 * via[0] + p2[0]) / 4, (p1[1] + 2 * via[1] + p2[1]) / 4] : [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2];
      h += '<g class="lb-link is-' + esc(key) + (changed.links.indexOf(l.id) >= 0 ? ' is-changed' : '') + '"><path d="' + d + '"' +
        (key === 'attack' || key === 'data' || key === 'flow' ? ' marker-end="url(#' + uid + key + ')"' : '') + '/>' +
        (key === 'cut' ? '<g transform="translate(' + f1(mid[0]) + ' ' + f1(mid[1]) + ')"><circle r="8.5"/><path d="M-3.5 -3.5 3.5 3.5M3.5 -3.5 -3.5 3.5"/></g>' : '') + '</g>';
    });
    nodes.forEach(function (n) {
      var key = st.nodes[n.id] || 'ok', s = stateOf(board, key), w = n.w, pw = s.label ? Math.round(s.label.length * 6.9 + 16) : 0;
      h += '<g class="lb-node is-' + esc(s.tone || 'ok') + (changed.nodes.indexOf(n.id) >= 0 ? ' is-changed' : '') + '" transform="translate(' + n.x + ' ' + n.y + ')">' +
        (s.tone === 'alert' ? '<rect class="lb-pulse" x="-5" y="-5" width="' + (w + 10) + '" height="' + (H + 10) + '" rx="17"/>' : '') +
        '<rect class="lb-box" width="' + w + '" height="' + H + '" rx="13"/>' +
        '<circle class="lb-ic" cx="28" cy="28" r="17"/><g class="lb-glyph" transform="translate(16 16)"><path d="' + (ICONS[n.icon] || ICONS.server) + '"/></g>' +
        '<text class="lb-t" x="54" y="' + (n.sub ? 25 : 33) + '"' + fitText(n.label, 7.3, w - 62) + '>' + esc(n.label) + '</text>' +
        (n.sub ? '<text class="lb-s" x="54" y="41"' + fitText(n.sub, 5.7, w - 62) + '>' + esc(n.sub) + '</text>' : '') +
        (s.label ? '<g class="lb-pill" transform="translate(' + (w - pw - 8) + ' -10)"><rect width="' + pw + '" height="19" rx="9.5"/><text x="' + pw / 2 + '" y="13.2">' + esc(s.label) + '</text></g>' : '') +
        '</g>';
    });
    return h + '</svg>';
  }

  var api = { svg: svg, start: start, apply: apply, copy: copy, diff: diff, legend: legend, describe: describe, ICONS: ICONS, W: W, H: H };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.AivricLabBoard = api;
})(this);
