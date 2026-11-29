// TakNav – geodezijos funkcijos: UTM (Krüger serijos, WGS84), MGRS, Web Mercator, homografija
const GEO = (() => {
  const a = 6378137, f = 1 / 298.257223563, k0 = 0.9996, D = Math.PI / 180;
  const n = f / (2 - f), n2 = n * n, n3 = n2 * n;
  const A = a / (1 + n) * (1 + n2 / 4 + n2 * n2 / 64);
  const al = [n / 2 - 2 * n2 / 3 + 5 * n3 / 16, 13 * n2 / 48 - 3 * n3 / 5, 61 * n3 / 240];
  const be = [n / 2 - 2 * n2 / 3 + 37 * n3 / 96, n2 / 48 + n3 / 15, 17 * n3 / 480];
  const de = [2 * n - 2 * n2 / 3 - 2 * n3, 7 * n2 / 3 - 8 * n3 / 5, 56 * n3 / 15];
  const ec = 2 * Math.sqrt(n) / (1 + n);
  const C = 40075016.686;

  const zoneOf = lon => Math.min(60, Math.floor((lon + 180) / 6) + 1);
  const cm = z => (z - 1) * 6 - 180 + 3;

  function toUTM(lat, lon, zone) {
    zone = zone || zoneOf(lon);
    const phi = lat * D, lam = (lon - cm(zone)) * D, s = Math.sin(phi);
    const t = Math.sinh(Math.atanh(s) - ec * Math.atanh(ec * s));
    const xi = Math.atan2(t, Math.cos(lam)), eta = Math.atanh(Math.sin(lam) / Math.sqrt(1 + t * t));
    let E = eta, N = xi;
    for (let j = 1; j <= 3; j++) {
      E += al[j - 1] * Math.cos(2 * j * xi) * Math.sinh(2 * j * eta);
      N += al[j - 1] * Math.sin(2 * j * xi) * Math.cosh(2 * j * eta);
    }
    E = 500000 + k0 * A * E; N = k0 * A * N;
    const south = lat < 0; if (south) N += 1e7;
    return { zone, E, N, south };
  }

  function fromUTM(zone, E, N, south) {
    const xi = (N - (south ? 1e7 : 0)) / (k0 * A), eta = (E - 500000) / (k0 * A);
    let xp = xi, ep = eta;
    for (let j = 1; j <= 3; j++) {
      xp -= be[j - 1] * Math.sin(2 * j * xi) * Math.cosh(2 * j * eta);
      ep -= be[j - 1] * Math.cos(2 * j * xi) * Math.sinh(2 * j * eta);
    }
    const chi = Math.asin(Math.sin(xp) / Math.cosh(ep));
    let phi = chi;
    for (let j = 1; j <= 3; j++) phi += de[j - 1] * Math.sin(2 * j * chi);
    return { lat: phi / D, lon: cm(zone) + Math.atan2(Math.sinh(ep), Math.cos(xp)) / D };
  }

  // Meridianų konvergencija (laipsniais): tinklelio šiaurės kampas nuo tikrosios šiaurės, + į rytus
  const convergence = (lat, lon, zone) => Math.atan(Math.tan((lon - cm(zone || zoneOf(lon))) * D) * Math.sin(lat * D)) / D;
  const scaleK = E => k0 * (1 + (E - 500000) ** 2 / (2 * 6371000 ** 2));

  // ---- MGRS ----
  const BANDS = 'CDEFGHJKLMNPQRSTUVWX', COLS = ['ABCDEFGH', 'JKLMNPQR', 'STUVWXYZ'], ROWS = 'ABCDEFGHJKLMNPQRSTUV';
  const band = lat => BANDS[Math.max(0, Math.min(19, Math.floor((lat + 80) / 8)))];

  function toMGRS(lat, lon, digits = 5) {
    const u = toUTM(lat, lon);
    const col = COLS[(u.zone - 1) % 3][Math.floor(u.E / 1e5) - 1] || '?';
    const row = ROWS[(Math.floor(u.N / 1e5) + (u.zone % 2 ? 0 : 5)) % 20];
    const p = 10 ** (5 - digits);
    const e = String(Math.floor((u.E % 1e5) / p)).padStart(digits, '0');
    const nn = String(Math.floor((u.N % 1e5) / p)).padStart(digits, '0');
    return { zone: u.zone, band: band(lat), sq: col + row, e, n: nn, text: `${u.zone}${band(lat)} ${col}${row} ${e} ${nn}` };
  }

  // Priima: "35U LA 12345 67890", "35ULA1234567890", "LA 123 678" arba "12 67" (trūksta – imama iš ctx)
  function parseMGRS(str, ctx) {
    let s = String(str || '').toUpperCase().replace(/[\s,.;]+/g, '');
    let m = s.match(/^(\d{1,2})([C-HJ-NP-X])([A-HJ-NP-Z])([A-HJ-NP-V])(\d*)$/);
    if (!m && ctx) {
      let m2 = s.match(/^([A-HJ-NP-Z])([A-HJ-NP-V])(\d*)$/);
      if (m2) m = [0, ctx.zone, ctx.band, m2[1], m2[2], m2[3]];
      else if (/^\d+$/.test(s) && ctx.sq) m = [0, ctx.zone, ctx.band, ctx.sq[0], ctx.sq[1], s];
    }
    if (!m) throw new Error('Neatpažinta MGRS koordinatė');
    const zone = +m[1], b = m[2], d = m[5];
    if (zone < 1 || zone > 60) throw new Error('Bloga zona');
    if (d.length % 2 || d.length > 10) throw new Error('Skaitmenų skaičius turi būti lyginis (2–10)');
    const h = d.length / 2, p = 10 ** (5 - h);
    const e = h ? +d.slice(0, h) * p : 0, nn = h ? +d.slice(h) * p : 0;
    const ci = COLS[(zone - 1) % 3].indexOf(m[3]);
    if (ci < 0) throw new Error(`Stulpelio raidė ${m[3]} netinka ${zone} zonai`);
    let ri = ROWS.indexOf(m[4]);
    ri = (ri - (zone % 2 ? 0 : 5) + 20) % 20;
    const E = (ci + 1) * 1e5 + e;
    const latMin = -80 + BANDS.indexOf(b) * 8, south = latMin < 0;
    const nBand = toUTM(latMin, cm(zone), zone).N;
    let N = Math.floor(nBand / 2e6) * 2e6 + ri * 1e5 + nn;
    if (N < nBand - 2000) N += 2e6;
    const ll = fromUTM(zone, E, N, south);
    return { lat: ll.lat, lon: ll.lon, zone, band: b, sq: m[3] + m[4], E, N };
  }

  // ---- Web Mercator (0..1) ----
  const merc = (lat, lon) => [(lon + 180) / 360, (1 - Math.log(Math.tan(lat * D) + 1 / Math.cos(lat * D)) / Math.PI) / 2];
  const unmerc = (X, Y) => ({ lon: X * 360 - 180, lat: Math.atan(Math.sinh(Math.PI * (1 - 2 * Y))) / D });
  const mPerUnit = lat => C * Math.cos(lat * D);

  // ---- Matricos / homografija ----
  const mul = (P, Q) => {
    const R = new Array(9);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
      R[i * 3 + j] = P[i * 3] * Q[j] + P[i * 3 + 1] * Q[3 + j] + P[i * 3 + 2] * Q[6 + j];
    return R;
  };
  const ap = (H, x, y) => { const w = H[6] * x + H[7] * y + H[8]; return [(H[0] * x + H[1] * y + H[2]) / w, (H[3] * x + H[4] * y + H[5]) / w]; };
  function inv3(m) {
    const [a1, b1, c1, d1, e1, f1, g1, h1, i1] = m;
    const A1 = e1 * i1 - f1 * h1, B1 = -(d1 * i1 - f1 * g1), C1 = d1 * h1 - e1 * g1;
    const det = a1 * A1 + b1 * B1 + c1 * C1;
    return [A1, -(b1 * i1 - c1 * h1), b1 * f1 - c1 * e1, B1, a1 * i1 - c1 * g1, -(a1 * f1 - c1 * d1), C1, -(a1 * h1 - b1 * g1), a1 * e1 - b1 * d1].map(v => v / det);
  }
  function solve(M, b) {
    const N = b.length, A2 = M.map((r, i) => [...r, b[i]]);
    for (let c = 0; c < N; c++) {
      let p = c; for (let r = c + 1; r < N; r++) if (Math.abs(A2[r][c]) > Math.abs(A2[p][c])) p = r;
      if (Math.abs(A2[p][c]) < 1e-12) return null;
      [A2[c], A2[p]] = [A2[p], A2[c]];
      for (let r = 0; r < N; r++) if (r !== c) { const k = A2[r][c] / A2[c][c]; for (let j = c; j <= N; j++) A2[r][j] -= k * A2[c][j]; }
    }
    return A2.map((r, i) => r[N] / r[i]);
  }
  function normT(pts) {
    let cx = 0, cy = 0; for (const p of pts) { cx += p[0]; cy += p[1]; } cx /= pts.length; cy /= pts.length;
    let md = 0; for (const p of pts) md += Math.hypot(p[0] - cx, p[1] - cy); md /= pts.length;
    const s = Math.SQRT2 / (md || 1);
    return { T: [s, 0, -s * cx, 0, s, -s * cy, 0, 0, 1], Ti: [1 / s, 0, cx, 0, 1 / s, cy, 0, 0, 1] };
  }
  // kind: 'aff' (3+ taškai) arba 'hom' (4+ taškai, perspektyva)
  function fit(src, dst, kind) {
    const a2 = normT(src), b2 = normT(dst), U = kind === 'aff' ? 6 : 8;
    const AtA = Array.from({ length: U }, () => new Array(U).fill(0)), Atb = new Array(U).fill(0);
    const add = (row, v) => { for (let i = 0; i < U; i++) { Atb[i] += row[i] * v; for (let j = 0; j < U; j++) AtA[i][j] += row[i] * row[j]; } };
    src.forEach((p, k) => {
      const [x, y] = ap(a2.T, p[0], p[1]), [X, Y] = ap(b2.T, dst[k][0], dst[k][1]);
      if (U === 6) { add([x, y, 1, 0, 0, 0], X); add([0, 0, 0, x, y, 1], Y); }
      else { add([x, y, 1, 0, 0, 0, -x * X, -y * X], X); add([0, 0, 0, x, y, 1, -x * Y, -y * Y], Y); }
    });
    const h = solve(AtA, Atb);
    if (!h || h.some(v => !isFinite(v))) return null;
    const Hn = U === 6 ? [...h, 0, 0, 1] : [...h, 1];
    return mul(b2.Ti, mul(Hn, a2.T));
  }

  return { D, C, zoneOf, cm, toUTM, fromUTM, convergence, scaleK, toMGRS, parseMGRS, merc, unmerc, mPerUnit, mul, ap, inv3, fit };
})();
if (typeof module !== 'undefined') module.exports = GEO;
