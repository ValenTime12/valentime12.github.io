// ValenTime : styles (thèmes) et lien de téléchargement. Chargé avant la page pour éviter un flash de couleurs.
window.VT_DL = 'https://github.com/ValenTime12/valentime12.github.io/releases/latest/download/ValenTime-Setup.exe';
(function () {
  var gold = { acc: '#c9a96e', hi: '#efdcae', b1: '#f2deae', b2: '#c9a96e', b3: '#a5824a', a1: '#f2deae', a2: '#b8945a',
    z1: '#f4e0b0', z2: '#a5824a', z3: '#ead09b', z4: '#76592f', tick: '#dcc08a', num: '#e6cf9b', hA: '#f4e2b6', hB: '#b38f55',
    trk: 'rgba(201,169,110,.13)', rest: 'rgba(201,169,110,.38)', over: '#fff3d4', line: 'rgba(201,169,110,.22)', fb: 'rgba(201,169,110,.4)',
    cwd: 'rgba(201,169,110,.075)', cell: 'rgba(255,255,255,.02)', ray: '#ffffff', gink: '#1b1b1b', dsh: 'rgba(0,0,0,.55)', g3: 'transparent' };
  var x = function (a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; };
  window.VT_THEMES = {
    emeraude: { name: 'Émeraude', v: x(gold, { bg: '#0a1c17', g1: '#174232', g2: '#11322a', c1: 'rgba(25,64,51,.6)', c2: 'rgba(10,28,23,.6)',
      s1: '#123228', s2: '#0c221c', fld: '#07150f', ink: '#f0e9db', mute: '#9fada4', neg: '#e59a85', bink: '#0b1d17', bsh: 'rgba(201,169,110,.7)',
      ov: 'rgba(3,10,8,.72)', toast: '#0f2720', chap: '#06130e', f1: '#1d4d3d', f2: '#0f2e25', f3: '#071712', sec: '#e59a85', win: '#06130e',
      wtx: '#f0e9db', wlb: '#9fada4', gbg: '#f0e9db' }) },
    onyx: { name: 'Onyx', v: x(gold, { bg: '#0b0a09', g1: '#2a2216', g2: '#17130d', c1: 'rgba(44,37,26,.55)', c2: 'rgba(14,12,10,.7)',
      s1: '#1c1813', s2: '#100e0b', fld: '#060505', ink: '#f3eee6', mute: '#a8a196', neg: '#e59a85', bink: '#141008', bsh: 'rgba(201,169,110,.6)',
      ov: 'rgba(0,0,0,.72)', toast: '#1a1611', chap: '#050404', f1: '#2e2a24', f2: '#161412', f3: '#070606', sec: '#e59a85', win: '#050404',
      wtx: '#f3eee6', wlb: '#a8a196', gbg: '#f3eee6', cwd: 'rgba(201,169,110,.08)', cell: 'rgba(255,255,255,.025)' }) },
    bordeaux: { name: 'Bordeaux', v: x(gold, { bg: '#1a0a0e', g1: '#4a1622', g2: '#2e0f17', c1: 'rgba(80,24,37,.55)', c2: 'rgba(26,10,14,.7)',
      s1: '#3a121b', s2: '#220b10', fld: '#12060a', line: 'rgba(214,176,120,.24)', acc: '#d6b078', hi: '#f1dfb8', ink: '#f5ebe6', mute: '#bba3a7',
      neg: '#ff9e8a', b1: '#f5e2b8', b2: '#d6b078', b3: '#a8834d', bink: '#2a0c13', bsh: 'rgba(214,176,120,.6)', ov: 'rgba(15,4,7,.72)',
      toast: '#2e0f17', trk: 'rgba(214,176,120,.13)', rest: 'rgba(214,176,120,.38)', over: '#fff1d6', a1: '#f5e2b8', a2: '#c09a62',
      z1: '#f6e3b6', z2: '#a8834d', z3: '#ecd29f', z4: '#6e5129', chap: '#12060a', f1: '#6a2232', f2: '#3a1019', f3: '#16060b', tick: '#e2c590',
      num: '#ecd3a2', hA: '#f6e5bc', hB: '#b8935b', sec: '#ff9e8a', win: '#12060a', wtx: '#f5ebe6', wlb: '#bba3a7', gbg: '#f5ebe6',
      cwd: 'rgba(214,176,120,.08)', cell: 'rgba(255,255,255,.025)', fb: 'rgba(214,176,120,.4)' }) },
    saphir: { name: 'Saphir', v: x(gold, { bg: '#0a1020', g1: '#1b2c55', g2: '#121d3a', c1: 'rgba(30,48,92,.5)', c2: 'rgba(10,16,32,.7)',
      s1: '#16234a', s2: '#0d1630', fld: '#070c18', line: 'rgba(185,198,222,.22)', acc: '#b9c6de', hi: '#e9eefa', ink: '#eef2fa', mute: '#9aa6bf',
      neg: '#f2a0a0', b1: '#f6f8fd', b2: '#c3cde0', b3: '#8994ad', bink: '#0d1424', bsh: 'rgba(185,198,222,.5)', ov: 'rgba(4,7,15,.72)',
      toast: '#121d3a', trk: 'rgba(185,198,222,.13)', rest: 'rgba(185,198,222,.38)', over: '#ffffff', a1: '#f6f8fd', a2: '#9aa6bf',
      z1: '#f7f9fe', z2: '#8c97b0', z3: '#e1e7f3', z4: '#5b6680', chap: '#070c18', f1: '#24376a', f2: '#121e3e', f3: '#070c1a', tick: '#d4dbea',
      num: '#e1e7f3', hA: '#f4f6fb', hB: '#9aa6bf', sec: '#f2a0a0', win: '#070c18', wtx: '#eef2fa', wlb: '#9aa6bf', gbg: '#eef2fa',
      cwd: 'rgba(185,198,222,.08)', cell: 'rgba(255,255,255,.025)', fb: 'rgba(185,198,222,.4)' }) },
    pastel: { name: 'Pastel', light: 1, v: x(gold, { bg: '#f6f3fc', g1: '#dcd3ff', g2: '#ffd6e7', g3: '#cfe8ff', c1: 'rgba(255,255,255,.82)',
      c2: 'rgba(255,255,255,.62)', s1: '#ffffff', s2: '#f6f2ff', fld: '#ffffff', line: 'rgba(124,108,240,.2)', acc: '#7c6cf0', hi: '#5b4ad8',
      ink: '#2b2645', mute: '#6f6a88', neg: '#e05a7d', b1: '#b3a6ff', b2: '#8f80f7', b3: '#7462ea', bink: '#ffffff', bsh: 'rgba(124,108,240,.45)',
      ov: 'rgba(70,60,120,.28)', toast: '#ffffff', trk: 'rgba(124,108,240,.14)', rest: 'rgba(124,108,240,.38)', over: '#f08aa8', a1: '#b3a6ff',
      a2: '#7462ea', z1: '#e6e0ff', z2: '#a99bff', z3: '#f3efff', z4: '#8b7cf6', chap: '#ece7ff', f1: '#ffffff', f2: '#f1edff', f3: '#e0d8ff',
      tick: '#7c6cf0', num: '#6a5ae0', hA: '#a99bff', hB: '#5b4ad8', sec: '#f08aa8', win: '#ffffff', wtx: '#2b2645', wlb: '#6f6a88', ray: '#7c6cf0',
      gbg: '#ffffff', cwd: 'rgba(124,108,240,.09)', cell: 'rgba(124,108,240,.04)', fb: 'rgba(124,108,240,.35)', dsh: 'rgba(90,70,180,.25)' }) }
  };
  window.vtApply = function (t) {
    if (!VT_THEMES[t]) t = 'emeraude';
    var th = VT_THEMES[t], r = document.documentElement, k;
    for (k in th.v) r.style.setProperty('--' + k, th.v[k]);
    r.style.colorScheme = th.light ? 'light' : 'dark';
    r.setAttribute('data-style', t);
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = th.v.bg;
    try { localStorage.setItem('vt.style', t); } catch (e) {}
    return t;
  };
  var s; try { s = localStorage.getItem('vt.style'); } catch (e) {}
  vtApply(s || 'emeraude');
})();
