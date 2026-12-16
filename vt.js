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
  // styles en plus, construits à partir de quelques couleurs
  var rgba = function (h, a) { var n = parseInt(h.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; };
  var mk = function (name, o) {
    var A = o.acc, L = !!o.light, v = {
      bg: o.bg, g1: o.g[0], g2: o.g[1], g3: o.g[2] || 'transparent',
      c1: L ? 'rgba(255,255,255,.8)' : rgba(o.card, .6), c2: L ? 'rgba(255,255,255,.6)' : rgba(o.bg, .65),
      s1: o.s[0], s2: o.s[1], fld: o.s[2], line: rgba(A, L ? .22 : .22), acc: A, hi: o.hi, ink: o.ink, mute: o.mute, neg: o.neg,
      b1: o.b[0], b2: o.b[1], b3: o.b[2], bink: o.bink, bsh: rgba(A, L ? .4 : .55), ov: L ? rgba(o.ink, .3) : rgba(o.chap, .74),
      toast: o.s[0], trk: rgba(A, L ? .15 : .13), rest: rgba(A, .38), over: o.over, a1: o.a[0], a2: o.a[1],
      z1: o.z[0], z2: o.z[1], z3: o.z[2], z4: o.z[3], chap: o.chap, f1: o.f[0], f2: o.f[1], f3: o.f[2], tick: o.tick, num: o.num,
      hA: o.h[0], hB: o.h[1], sec: o.sec, win: L ? '#ffffff' : o.chap, wtx: o.ink, wlb: o.mute, ray: L ? A : '#ffffff',
      gbg: L ? '#ffffff' : o.ink, gink: '#1b1b1b', cwd: rgba(A, L ? .09 : .08), cell: L ? rgba(A, .04) : 'rgba(255,255,255,.025)',
      fb: rgba(A, L ? .35 : .4), dsh: L ? rgba(o.ink, .2) : 'rgba(0,0,0,.55)'
    };
    return L ? { name: name, light: 1, v: v } : { name: name, v: v };
  };
  var more = {
    nuit: mk('Nuit', { bg: '#0b1220', g: ['#12324a', '#0f1b33'], card: '#162a44', s: ['#121d31', '#0c1424', '#070c16'], acc: '#4fd1c5',
      hi: '#a5f3ec', ink: '#e8f1f8', mute: '#8fa3b8', neg: '#ff8f8f', b: ['#9ff2ea', '#4fd1c5', '#2a9d94'], bink: '#062024', over: '#e8fffc',
      a: ['#9ff2ea', '#36b3a8'], z: ['#cfe9f2', '#5d7c94', '#a9c4d6', '#34495e'], chap: '#060b14', f: ['#16304a', '#0d1d30', '#060c17'],
      tick: '#6fe0d5', num: '#bdeee9', h: ['#e8f1f8', '#8fa3b8'], sec: '#ff8f8f' }),
    neon: mk('Néon', { bg: '#0d0718', g: ['#3b0f4f', '#0c2a3d', '#2a0a3a'], card: '#241038', s: ['#1a0c2b', '#12081f', '#08040f'], acc: '#ff4fd8',
      hi: '#7df9ff', ink: '#f6ecff', mute: '#a996c2', neg: '#ff6b8b', b: ['#ff8be6', '#ff4fd8', '#c026d3'], bink: '#1a0420', over: '#7df9ff',
      a: ['#ff4fd8', '#7df9ff'], z: ['#7df9ff', '#c026d3', '#ff8be6', '#4c1d95'], chap: '#07030d', f: ['#2a0f45', '#150828', '#07030d'],
      tick: '#ff4fd8', num: '#7df9ff', h: ['#f6ecff', '#ff4fd8'], sec: '#7df9ff' }),
    crepuscule: mk('Crépuscule', { bg: '#1a0f1f', g: ['#5a1f3a', '#4a2a12'], card: '#3a1a2e', s: ['#2a1424', '#1d0e19', '#12080f'], acc: '#ff9a4d',
      hi: '#ffd29a', ink: '#fff1e6', mute: '#c4a4a8', neg: '#ff7a85', b: ['#ffd29a', '#ff9a4d', '#e8613c'], bink: '#2a0e10', over: '#ffe7c2',
      a: ['#ffd29a', '#ff6f5e'], z: ['#ffd29a', '#d0643c', '#ffb27a', '#7a2f2a'], chap: '#12080f', f: ['#4a1d35', '#2a1022', '#12070f'],
      tick: '#ffb27a', num: '#ffd29a', h: ['#fff1e6', '#ff9a4d'], sec: '#ff7a85' }),
    cafe: mk('Café', { bg: '#1a120d', g: ['#3d2a1c', '#2a1c13'], card: '#3a2a1e', s: ['#2a1d15', '#1d140e', '#110b07'], acc: '#d9a066',
      hi: '#f3d2a8', ink: '#f6ede3', mute: '#b5a28f', neg: '#ef9a8a', b: ['#f3d2a8', '#d9a066', '#a8703d'], bink: '#24160b', over: '#fff0d9',
      a: ['#f3d2a8', '#c08048'], z: ['#e8c49a', '#8a5a35', '#d4a874', '#5a3820'], chap: '#0f0a06', f: ['#3e2b1d', '#261a11', '#100b07'],
      tick: '#e0b27e', num: '#f0cfa2', h: ['#f6e3c8', '#b88350'], sec: '#ef9a8a' }),
    menthe: mk('Menthe', { light: 1, bg: '#f1faf6', g: ['#c8f0de', '#d9f2ff', '#fff3c4'], s: ['#ffffff', '#f2fbf7', '#ffffff'], acc: '#1f9d74',
      hi: '#137556', ink: '#17332b', mute: '#5c766d', neg: '#d9485f', b: ['#5fd3a8', '#2bb487', '#1f9d74'], bink: '#ffffff', over: '#f5a524',
      a: ['#5fd3a8', '#1f9d74'], z: ['#d4f5e7', '#6fcfa9', '#eefbf5', '#3fae86'], chap: '#e3f6ee', f: ['#ffffff', '#f0fbf6', '#d6f2e5'],
      tick: '#1f9d74', num: '#198563', h: ['#6fcfa9', '#137556'], sec: '#f08a5d' }),
    sakura: mk('Sakura', { light: 1, bg: '#fff5f7', g: ['#ffd3df', '#ffe8d6', '#e8e0ff'], s: ['#ffffff', '#fff6f8', '#ffffff'], acc: '#e0567f',
      hi: '#c23c66', ink: '#3a2030', mute: '#8a6a78', neg: '#d0344d', b: ['#ff9fbb', '#f06d94', '#e0567f'], bink: '#ffffff', over: '#9b7bf5',
      a: ['#ff9fbb', '#e0567f'], z: ['#ffe1ea', '#f59ab5', '#fff2f6', '#d9708f'], chap: '#ffeef3', f: ['#ffffff', '#fff3f6', '#ffdde7'],
      tick: '#e0567f', num: '#c94c74', h: ['#f59ab5', '#c23c66'], sec: '#9b7bf5' }),
    lagon: mk('Lagon', { light: 1, bg: '#effafd', g: ['#bdeef7', '#d4f0ff', '#fff4cf'], s: ['#ffffff', '#f1fbfd', '#ffffff'], acc: '#0e9fbf',
      hi: '#087a93', ink: '#10303a', mute: '#587680', neg: '#e0525f', b: ['#5ad4ec', '#22b3d2', '#0e9fbf'], bink: '#ffffff', over: '#f5a524',
      a: ['#5ad4ec', '#0e9fbf'], z: ['#d2f3fa', '#6cc8dc', '#eefbfe', '#3597ae'], chap: '#e0f5fa', f: ['#ffffff', '#effafd', '#d3f0f7'],
      tick: '#0e9fbf', num: '#0b88a3', h: ['#6cc8dc', '#087a93'], sec: '#f07a5d' }),
    papier: mk('Papier', { light: 1, bg: '#f5f1e8', g: ['#ebe3d2', '#f0eadf'], s: ['#fbf9f4', '#f3eee4', '#ffffff'], acc: '#3d3a35',
      hi: '#1f1d1a', ink: '#23211d', mute: '#77716a', neg: '#c0453a', b: ['#4a4640', '#34312c', '#23211d'], bink: '#f5f1e8', over: '#d08a2e',
      a: ['#5a554d', '#23211d'], z: ['#e6dfd0', '#a59c8b', '#f3eee4', '#7d7566'], chap: '#efe9dc', f: ['#fbf8f2', '#f3eee4', '#e5ddcc'],
      tick: '#3d3a35', num: '#2b2925', h: ['#5a554d', '#1f1d1a'], sec: '#c0453a' })
  };
  for (var key in more) VT_THEMES[key] = more[key];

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
