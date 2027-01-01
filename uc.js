// Küçük 3D motoru (WebGL2). Oyun, ciz(c) içinde U.sahne(...) ile başlar, şekilleri ekler, U.bitir(c) ile 2D tuvale basar.
// Eksenler: x sağ, y yukarı, z bakana doğru. Son parametre o: {r:[x,y,z] açı, q dördey, isik, parlak, saydam}
const V = {
  ekle: (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], cik: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], carp: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  nok: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], vek: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  boy: a => Math.hypot(a[0], a[1], a[2]), birim: a => { const n = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / n, a[1] / n, a[2] / n]; }
};
const Q = {
  bir: [0, 0, 0, 1],
  carp: (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]],
  don: (q, v) => { const t = V.carp(V.vek(q, v), 2); return V.ekle(V.ekle(v, t, q[3]), V.vek(q, t)); },
  eksen: (e, a) => { const s = Math.sin(a / 2); return [e[0] * s, e[1] * s, e[2] * s, Math.cos(a / 2)]; },
  euler: ([x, y, z]) => Q.carp(Q.carp(Q.eksen([0, 1, 0], y), Q.eksen([1, 0, 0], x)), Q.eksen([0, 0, 1], z)),
  // satırları verilen dönme: v -> (v.a, v.b, v.c)
  taban: (a, b, c) => { const m = [a, b, c], t = a[0] + b[1] + c[2]; let q; if (t > 0) { const s = Math.sqrt(t + 1) * 2; q = [(c[1] - b[2]) / s, (a[2] - c[0]) / s, (b[0] - a[1]) / s, s / 4]; } else { const i = a[0] > b[1] && a[0] > c[2] ? 0 : b[1] > c[2] ? 1 : 2, j = (i + 1) % 3, k = (i + 2) % 3, s = Math.sqrt(1 + m[i][i] - m[j][j] - m[k][k]) * 2; q = [0, 0, 0, (m[k][j] - m[j][k]) / s]; q[i] = s / 4; q[j] = (m[j][i] + m[i][j]) / s; q[k] = (m[k][i] + m[i][k]) / s; } return q; },
  ara: (a, b, k) => { let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]; const s = d < 0 ? -1 : 1, r = a.map((v, i) => v + (b[i] * s - v) * k), n = Math.hypot(...r) || 1; return r.map(v => v / n); }
};
const U = {
  gl: null, denendi: false, denet: false, gruplar: {}, yigin: [], simdi: { p: [0, 0, 0], q: Q.bir, s: 1 }, renkler: {},
  renk(h) { return this.renkler[h] ??= (h.length < 6 ? [...h.slice(1)].map(x => x + x) : h.slice(1).match(/../g)).slice(0, 3).map(x => (parseInt(x, 16) / 255) ** 2.2); },
  sahne(o) {
    this.S = Object.assign({ aci: 42, gok: ['#5fb4e8', '#d9f1fa'], yer: '#8a7a68', gunes: [.5, .9, .45], gunesRenk: '#fff1d6', guc: 1, ortam: .62, sis: [40, 120], alan: 11, merkez: o.hedef }, o);
    this.gruplar = {}; this.isiklar = []; this.yigin = []; this.simdi = { p: [0, 0, 0], q: Q.bir, s: 1 };
    const f = V.birim(V.cik(o.hedef, o.goz)), r = V.birim(V.vek(f, [0, 1, 0])); this.K = { e: o.goz, f, r, u: V.vek(r, f), T: Math.tan(this.S.aci * Math.PI / 360) };
  },
  grup(p, o, f) { const s = this.simdi; this.yigin.push(s); this.simdi = { p: V.ekle(s.p, Q.don(s.q, V.carp(p, s.s))), q: Q.carp(s.q, o.q || (o.r ? Q.euler(o.r) : Q.bir)), s: s.s * (o.s || 1) }; f(); this.simdi = this.yigin.pop(); },
  koy(tur, x, y, z, w, h, d, col, o = {}) {
    const s = this.simdi, p = V.ekle(s.p, Q.don(s.q, [x * s.s, y * s.s, z * s.s])), q = Q.carp(s.q, o.q || (o.r ? Q.euler(o.r) : Q.bir)), k = this.renk(col), a = o.saydam ?? 1, t = tur + (o.golge ? '^' : a < 1 ? '~' : '');
    const v = [...p, Math.max(1e-4, w * s.s), Math.max(1e-4, h * s.s), Math.max(1e-4, d * s.s), ...q, ...k, a, o.isik || 0, o.parlak ?? .25];
    if (this.denet && !v.every(Number.isFinite)) throw Error('3D NaN: ' + tur); (this.gruplar[t] ??= []).push(...v);
  },
  kutu(x, y, z, w, h, d, c, o) { this.koy('kutu', x, y, z, w, h, d, c, o); },
  yumusak(x, y, z, w, h, d, c, o) { this.koy('yumusak', x, y, z, w, h, d, c, o); },
  kure(x, y, z, r, c, o) { this.koy('kure', x, y, z, r * 2, r * 2, r * 2, c, o); },
  elips(x, y, z, a, b, d, c, o) { this.koy('kure', x, y, z, a * 2, b * 2, d * 2, c, o); },
  silindir(x, y, z, r, h, c, o) { this.koy('silindir', x, y, z, r * 2, h, r * 2, c, o); },
  koni(x, y, z, r, h, c, o) { this.koy('koni', x, y, z, r * 2, h, r * 2, c, o); },
  halka(x, y, z, r, c, o) { this.koy('halka', x, y, z, r * 2, r * 2, r * 2, c, o); },
  torna(profil, x, y, z, c, o) { this.profil = profil; this.koy('torna', x, y, z, 1, 1, 1, c, o); },
  cubuk(a, b, r, c, o = {}) { const d = V.cik(b, a), n = V.boy(d) || 1e-3, y = V.carp(d, 1 / n), e = V.vek([0, 1, 0], y), s = V.boy(e), q = s < 1e-5 ? (y[1] > 0 ? Q.bir : [1, 0, 0, 0]) : Q.eksen(V.carp(e, 1 / s), Math.atan2(s, y[1])), m = V.carp(V.ekle(a, b), .5); this.silindir(...m, r, n, c, { ...o, q }); },
  isik(x, y, z, col, r) { const s = this.simdi; if (this.isiklar.length < 4) this.isiklar.push([...V.ekle(s.p, Q.don(s.q, [x * s.s, y * s.s, z * s.s])), r, ...this.renk(col)]); },
  yor(a, e, m, h = [0, 0, 0]) { return [h[0] + Math.sin(a) * Math.cos(e) * m, h[1] + Math.sin(e) * m, h[2] + Math.cos(a) * Math.cos(e) * m]; }, // hedefin çevresinde bakış noktası
  ekran(x, y, z) { const K = this.K, d = V.cik([x, y, z], K.e), w = Math.max(.01, V.nok(d, K.f)); return [300 + V.nok(d, K.r) / w / K.T * 300, 300 - V.nok(d, K.u) / w / K.T * 300]; },
  isin(px, py, h = 0) { const K = this.K, d = V.ekle(V.ekle(K.f, K.r, (px - 300) / 300 * K.T), K.u, (300 - py) / 300 * K.T), t = (h - K.e[1]) / (d[1] || -1e-6); return t > 0 ? V.ekle(K.e, d, t) : null; },
  kur() {
    this.denendi = true; if (typeof document === 'undefined') return;
    const cv = document.createElement('canvas'), gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!gl) return;
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); this.gl = null; this.denendi = false; this.tam = null; });
    this.cv = cv;
    const ort = `#version 300 es
precision highp float; precision highp sampler2D; precision highp sampler2DShadow;`; // sampler2D belirtilmezse telefonlar derinliği kaba okur, zeminde siyah çizgiler çıkar
    const vs = `${ort}
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec3 ip; layout(location=3) in vec3 is; layout(location=4) in vec4 iq; layout(location=5) in vec4 ic; layout(location=6) in vec2 im;
uniform mat4 vp, lp; out vec3 W, N; out vec4 C, G; out vec2 M;
vec3 don(vec4 q, vec3 v){ return v + 2.*cross(q.xyz, cross(q.xyz, v) + q.w*v); }
void main(){ W = don(iq, p*is) + ip; N = normalize(don(iq, n/is)); C = ic; M = im; G = lp*vec4(W + N*.03, 1.); gl_Position = vp*vec4(W, 1.); }`;
    const fs = `${ort}
in vec3 W, N; in vec4 C, G; in vec2 M; out vec4 o; uniform sampler2DShadow gol; uniform vec3 goz, gun, gunC, gokA, gokB, yer; uniform vec2 sis; uniform float ort_, tx; uniform vec4 iA[4]; uniform vec3 iC[4];
void main(){ vec3 n = normalize(N), v = normalize(goz - W); vec3 g = G.xyz*.5 + .5; float s = 0.;
 if (g.x > 0. && g.x < 1. && g.y > 0. && g.y < 1. && g.z < 1.) { for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) s += texture(gol, vec3(g.xy + vec2(i, j)*tx*1.55, g.z - .0018)); s /= 9.; } else s = 1.;
 float d = max(dot(n, gun), 0.); vec3 h = normalize(gun + v); float par = mix(12., 160., M.y);
 vec3 am = mix(yer, mix(gokA, gokB, .5), n.y*.5 + .5)*ort_ + ort_*.22;
 float ys = smoothstep(-.25, 1., dot(n, gun)); vec3 r = C.rgb*(am + gunC*mix(d, ys, .35)*mix(.1, 1., s)); r += C.rgb*C.rgb*gunC*(ys - d)*.35*s; r += gunC*pow(max(dot(n, h), 0.), par)*M.y*1.1*s*step(.001, d);
 float f = pow(1. - max(dot(n, v), 0.), 3.); vec3 yv = reflect(-v, n); vec3 ya = mix(yer*.55, mix(gokB, gokA, smoothstep(0., .8, yv.y)), smoothstep(-.18, .12, yv.y)); ya += smoothstep(.72, .8, yv.y)*smoothstep(.5, .3, abs(yv.x))*.55; r += mix(gokB, gokA, .3)*f*.11*ort_ + ya*(f*.5 + .045)*M.y*ort_;
 for (int i = 0; i < 4; i++) if (iA[i].w > 0.) { vec3 l = iA[i].xyz - W; float m = length(l), a = max(1. - m/iA[i].w, 0.); l /= m; r += (C.rgb*max(dot(n, l)*.8 + .2, 0.) + pow(max(dot(n, normalize(l + v)), 0.), par)*M.y)*iC[i]*a*a*2.4; }
 r = mix(r, C.rgb*1.15, clamp(M.x, 0., 1.)); float t = smoothstep(sis.x, sis.y, length(goz - W)); r = mix(r, gokB, t);
 r = r*(1. + r*.18)/(1. + r*.32); o = vec4(pow(max(r, 0.), vec3(1./2.2)), C.a < 1. ? C.a : smoothstep(.42, .95, M.x)*(1. - t)); }`;
    const gf = `${ort}
void main(){}`;
    const sv = `${ort}
out vec2 q; void main(){ q = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.); gl_Position = vec4(q, .9999, 1.); }`;
    const sf = `${ort}
in vec2 q; out vec4 o; uniform vec3 f, r, u, gun, gunC, gokA, gokB; uniform float T, yil, duz;
float rn(vec2 p){ return fract(sin(dot(p, vec2(12.98, 78.23)))*43758.5); }
void main(){ vec3 d = normalize(f + r*q.x*T + u*q.y*T); vec3 c = mix(gokB, gokA, duz > .5 ? q.y*.5 + .5 : smoothstep(-.05, .65, d.y)); float s = duz > .5 ? 0. : max(dot(d, gun), 0.); c += gunC*(pow(s, 900.)*1.6 + pow(s, 12.)*.16);
 if (yil > 0.) { vec2 k = duz > .5 ? q*11. : vec2(atan(d.x, d.z)*26., d.y*34.), z = floor(k); float a = rn(z); vec2 m = fract(k) - .5 - (vec2(rn(z + 3.), rn(z + 7.)) - .5)*.6; c += yil*step(.72, a)*smoothstep(.11, .0, length(m))*a; }
 c = c*(1. + c*.18)/(1. + c*.32); o = vec4(pow(c, vec3(1./2.2)), clamp(pow(s, 900.), 0., 1.)); }`;
    // Son işlem: temas gölgesi (derinlikten), ışık taşması, renk
    const ao = `${ort}
in vec2 q; out vec4 o; uniform sampler2D der; uniform vec2 px; uniform float T, uz; const float F = 260., Y = .1;
float ters(vec2 p){ float d = texture(der, p).r*2. - 1.; return ((F + Y) - d*(F - Y))/(2.*F*Y); }
void main(){ vec2 u = q*.5 + .5; float c = ters(u), z = 1./c; if (z > mix(42., 95., uz)) { o = vec4(1.); return; } float a = 6.2831*fract(52.9829*fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))), t = 0., R = mix(.55 + z*.012, .62, uz);
 for (int i = 0; i < 7; i++) { float b = a + float(i)*2.4, m = (float(i) + .6)/7.; vec2 k = vec2(cos(b), sin(b))*min(.11, R*m*.5/(z*T)); float p1 = ters(u + k), p2 = ters(u - k); if (min(p1, p2) < mix(.016, .008, uz)) continue; float e = ((p1 + p2)*.5 - c)*z*z; t += smoothstep(.012*R, .4*R, e)*smoothstep(2.6*R, .9*R, e); }
 o = vec4(1. - t/7.*.8*smoothstep(mix(42., 95., uz), mix(22., 70., uz), z)); }`;
    const bl = `${ort}
in vec2 q; out vec4 o; uniform sampler2D res; uniform vec2 yon; uniform float ilk;
void main(){ vec2 u = q*.5 + .5; vec4 t = vec4(0.); float w = 0.; for (int i = -5; i < 6; i++) { float k = exp(-float(i*i)/11.); vec4 c = texture(res, u + yon*float(i)); t += (ilk > .5 ? vec4(c.rgb*c.a, 1.) : c)*k; w += k; } o = t/w; }`;
    const sn = `${ort}
in vec2 q; out vec4 o; uniform sampler2D res, aoT, isT; uniform vec2 px; uniform float gucI, aoV;
void main(){ vec2 u = q*.5 + .5; vec3 c = texture(res, u).rgb; if (aoV > .5) { float a = 0.; for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) a += texture(aoT, u + (vec2(i, j) - 1.5)*px*1.25).r; a = a*.0625; c *= mix(vec3(.42, .33, .46), vec3(1.), a); }
 vec3 b = texture(isT, u).rgb; c += b*gucI*(1. - c*.55); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.09); c = mix(c, c*c*(3. - 2.*c), .12); c = c*1.05 + .008; c *= 1. - .13*smoothstep(.7, 1.5, length(q)); o = vec4(c, 1.); }`;
    const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const L = {}; return { p, u: n => L[n] ??= gl.getUniformLocation(p, n) }; };
    this.ana = prog(vs, fs); this.golge = prog(vs, gf); this.gokP = prog(sv, sf); try { this.aoP = prog(sv, ao); this.blP = prog(sv, bl); this.snP = prog(sv, sn); } catch (e) { console.warn('Son işlem kapalı', e); this.kalite = 0; } this.bosVao = gl.createVertexArray();
    if (this.kalite > 1 && !this.aoSina(gl, prog, sv, ort)) this.kalite = 1;
    // Ağlar: hepsi 1 birimlik
    const kutu = b => { const v = [], ix = [], t = [-.5, -.5 + b * .3, -.5 + b, .5 - b, .5 - b * .3, .5]; for (let e = 0; e < 3; e++) for (const s of [-.5, .5]) { const k0 = v.length / 6; for (const a of t) for (const c of t) { const p = [0, 0, 0]; p[e] = s; p[(e + 1) % 3] = a; p[(e + 2) % 3] = c; const i = p.map(x => clamp(x, b - .5, .5 - b)), n = V.birim(V.cik(p, i)); v.push(...V.ekle(i, n, b), ...n); } for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const k = k0 + i * 6 + j; ix.push(k, k + 1, k + 6, k + 1, k + 7, k + 6); } } return [v, ix]; };
    const donel = (pr, m) => { const v = [], ix = []; pr.forEach(([r, y, nr, ny]) => { for (let i = 0; i <= m; i++) { const a = i / m * TAU; v.push(Math.cos(a) * r, y, Math.sin(a) * r, Math.cos(a) * nr, ny, Math.sin(a) * nr); } }); for (let j = 0; j < pr.length - 1; j++) for (let i = 0; i < m; i++) { const k = j * (m + 1) + i; ix.push(k, k + 1, k + m + 1, k + 1, k + m + 2, k + m + 1); } return [v, ix]; }; this.donel = donel;
    const kure = Array.from({ length: 19 }, (_, i) => { const a = i / 18 * Math.PI; return [Math.sin(a) * .5, -Math.cos(a) * .5, Math.sin(a), -Math.cos(a)]; });
    const halka = Array.from({ length: 13 }, (_, i) => { const a = i / 12 * TAU; return [.43 + Math.cos(a) * .07, Math.sin(a) * .07, Math.cos(a), Math.sin(a)]; });
    this.ag = {}; const ekle = (ad, [v, ix]) => { const vao = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer(), nb = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW); for (const i of [0, 1]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12); } gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, nb); let k = 0; [3, 3, 4, 4, 2].forEach((n, i) => { gl.enableVertexAttribArray(i + 2); gl.vertexAttribPointer(i + 2, n, gl.FLOAT, false, 64, k); gl.vertexAttribDivisor(i + 2, 1); k += n * 4; }); this.ag[ad] = { vao, vb, ib, nb, n: ix.length }; };
    ekle('kutu', kutu(.02)); ekle('yumusak', kutu(.16)); ekle('kure', donel(kure, 28));
    ekle('silindir', donel([[0, -.5, 0, -1], [.5, -.5, 0, -1], [.5, -.5, 1, 0], [.5, .5, 1, 0], [.5, .5, 0, 1], [0, .5, 0, 1]], 28)); ekle('koni', donel([[0, -.5, 0, -1], [.5, -.5, 0, -1], [.5, -.5, .89, .45], [.004, .5, .89, .45]], 28)); ekle('halka', donel(halka, 36)); ekle('torna', donel(kure, 40));
    const n = this.gn = Math.min(screen.width, screen.height) < 700 ? 1024 : 2048, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, n, n, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    this.gt = t; this.fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, t, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.gl = gl;
  },
  // Düz bir zeminin derinliğini çizip temas gölgesini dener: düz zeminde gölge çıkıyorsa bu cihaz derinliği kaba okuyor demektir.
  aoSina(gl, prog, sv, ort) {
    try {
      const w = 4, h = 2048, doku = (i, f, t) => { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, i, w, h, 0, f, t, null); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); return x; };
      const D = doku(gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT), R = doku(gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE), R2 = doku(gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE), cer = (r, z) => { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, r, 0); if (z) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, z, 0); return f; }, f1 = cer(R2, D), f2 = cer(R);
      const P = prog(sv, `${ort}
in vec2 q; out vec4 o; void main(){ float c = mix(1./9., 1./20., q.y*.5 + .5); gl_FragDepth = ((260.1 - c*52.)/259.9)*.5 + .5; o = vec4(1.); }`);
      gl.bindVertexArray(this.bosVao); gl.viewport(0, 0, w, h); gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, f1); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.ALWAYS); gl.useProgram(P.p); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthFunc(gl.LESS); gl.disable(gl.DEPTH_TEST);
      const A = this.aoP; gl.bindFramebuffer(gl.FRAMEBUFFER, f2); gl.useProgram(A.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, D); gl.uniform1i(A.u('der'), 0); gl.uniform1f(A.u('T'), .38); gl.uniform1f(A.u('uz'), 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
      const b = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, b); let t = 0, n = 0; for (let y = h >> 2; y < h * 3 >> 2; y++) for (let x = 0; x < w; x++) { t += b[(y * w + x) * 4]; n++; }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindVertexArray(null); for (const x of [D, R, R2]) gl.deleteTexture(x); for (const x of [f1, f2]) gl.deleteFramebuffer(x); gl.deleteProgram(P.p); this.sina = t / n / 255; return this.sina > .985;
    } catch (e) { console.warn('Gölge sınaması yapılamadı', e); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.depthFunc(gl.LESS); return true; }
  },
  kalite: 2, // 2: hepsi, 1: temas gölgesi yok, 0: son işlem yok
  hedef(n) { // çok örnekli sahne, çözülmüş renk ve derinlik, küçük ışık dokuları
    const gl = this.gl; if (this.tam?.n === n) return this.tam; if (this.tam) { for (const t of this.tam.tx) gl.deleteTexture(t); for (const f of this.tam.fb) gl.deleteFramebuffer(f); for (const r of this.tam.rb) gl.deleteRenderbuffer(r); }
    const H = this.tam = { n, tx: [], fb: [], rb: [] }, doku = (w, i, f, t) => { const x = gl.createTexture(); H.tx.push(x); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, i, w, w, 0, f, t, null); const l = i === gl.DEPTH_COMPONENT24 ? gl.NEAREST : gl.LINEAR; for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, l], [gl.TEXTURE_MAG_FILTER, l], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return x; }, cer = (c, d) => { const f = gl.createFramebuffer(); H.fb.push(f); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, c, 0); if (d) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, d, 0); if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) H.bozuk = true; return f; }, R = w => doku(w, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE);
    H.ms = gl.createFramebuffer(); H.fb.push(H.ms); gl.bindFramebuffer(gl.FRAMEBUFFER, H.ms); const or = Math.min(4, gl.getParameter(gl.MAX_SAMPLES)); for (const [f, a] of [[gl.RGBA8, gl.COLOR_ATTACHMENT0], [gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT]]) { const b = gl.createRenderbuffer(); H.rb.push(b); gl.bindRenderbuffer(gl.RENDERBUFFER, b); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, or, f, n, n); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, a, gl.RENDERBUFFER, b); } if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) H.bozuk = true;
    H.renk = R(n); H.der = doku(n, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT); H.coz = cer(H.renk, H.der); H.k = Math.max(64, n >> 2); H.yr = n >> 1; H.a = R(H.k); H.aF = cer(H.a); H.b = R(H.k); H.bF = cer(H.b); H.o = R(H.yr); H.oF = cer(H.o); gl.bindFramebuffer(gl.FRAMEBUFFER, null); if (H.bozuk) this.kalite = 0; return H;
  },
  bitir(c) {
    if (!this.gl && !this.denendi) { try { this.kur(); } catch (e) { console.error('3D açılamadı', e); } }
    const gl = this.gl, S = this.S, K = this.K; if (!gl) { rect(c, -20, -20, 640, 640, S.gok[1]); if (typeof document !== 'undefined') text(c, 'Bu tarayıcı 3D göstermiyor', 300, 300, 24, '#2a0a10'); return; }
    const n = c.canvas.width; if (this.cv.width !== n) this.cv.width = this.cv.height = n;
    if (this.gruplar.torna) { const p = this.profil, pr = p.map(([r, y], i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], k = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [r, y, (b[1] - a[1]) / k, -(b[0] - a[0]) / k]; }), [v, ix] = this.donel(pr, 40), A = this.ag.torna; gl.bindVertexArray(A.vao); gl.bindBuffer(gl.ARRAY_BUFFER, A.vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.DYNAMIC_DRAW); A.n = ix.length; }
    const satir = (a, b, c_, d) => new Float32Array([0, 1, 2, 3].flatMap(i => [a[i], b[i], c_[i], d[i]])), F = 260, Y = .1, A = (F + Y) / (F - Y), B = -2 * F * Y / (F - Y), k = (v, m, e = 0) => [...V.carp(v, m), -V.nok(v, K.e) * m + e];
    const vp = satir(k(K.r, 1 / K.T), k(K.u, 1 / K.T), k(K.f, A, B), k(K.f, 1)), L = V.birim(S.gunes), sr = V.birim(V.vek([0, 1, .01], L)), su = V.vek(L, sr), g = (v, m) => [...V.carp(v, m), -V.nok(v, S.merkez) * m], lp = satir(g(sr, 1 / S.alan), g(su, 1 / S.alan), g(L, -1 / 40), [0, 0, 0, 1]);
    const gunC = V.carp(this.renk(S.gunesRenk), S.guc), a = this.renk(S.gok[0]), b = this.renk(S.gok[1]), liste = Object.entries(this.gruplar);
    for (const [t, v] of liste) { const A = this.ag[t.replace(/[~^]/, '')]; if (t.endsWith('~')) continue; gl.bindBuffer(gl.ARRAY_BUFFER, A.nb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW); }
    const cizdir = (say, gz) => { for (const [t, v] of liste) if (t.endsWith('~') === say && (gz || !t.endsWith('^'))) { const A = this.ag[t.replace(/[~^]/, '')]; if (!say) gl.bindBuffer(gl.ARRAY_BUFFER, A.nb), gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW); if (say) { gl.bindBuffer(gl.ARRAY_BUFFER, A.nb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW); } gl.bindVertexArray(A.vao); gl.drawElementsInstanced(gl.TRIANGLES, A.n, gl.UNSIGNED_SHORT, 0, v.length / 16); } };
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.viewport(0, 0, this.gn, this.gn); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(this.golge.p); gl.uniformMatrix4fv(this.golge.u('vp'), false, lp); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 3); cizdir(false, true); gl.disable(gl.POLYGON_OFFSET_FILL);
    let H = this.kalite && !gl.isContextLost() ? this.hedef(n) : null; if (H?.bozuk) H = null; gl.bindFramebuffer(gl.FRAMEBUFFER, H ? H.ms : null); gl.viewport(0, 0, n, n); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    let P = this.gokP; gl.useProgram(P.p); for (const [m, v] of [['f', K.f], ['r', K.r], ['u', K.u], ['gun', L], ['gunC', gunC], ['gokA', a], ['gokB', b]]) gl.uniform3fv(P.u(m), v); gl.uniform1f(P.u('T'), K.T); gl.uniform1f(P.u('yil'), S.yildiz || 0); gl.uniform1f(P.u('duz'), S.duz ? 1 : 0); gl.bindVertexArray(this.bosVao); gl.depthMask(false); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthMask(true);
    P = this.ana; gl.useProgram(P.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.gt); gl.uniform1i(P.u('gol'), 0); gl.uniformMatrix4fv(P.u('vp'), false, vp); gl.uniformMatrix4fv(P.u('lp'), false, lp); for (const [m, v] of [['goz', K.e], ['gun', L], ['gunC', gunC], ['gokA', a], ['gokB', b], ['yer', this.renk(S.yer)]]) gl.uniform3fv(P.u(m), v); gl.uniform2fv(P.u('sis'), S.sis); gl.uniform1f(P.u('ort_'), S.ortam); gl.uniform1f(P.u('tx'), 1 / this.gn);
    const iA = new Float32Array(16), iC = new Float32Array(12); this.isiklar.forEach((v, i) => { iA.set(v.slice(0, 4), i * 4); iC.set(v.slice(4), i * 3); }); gl.uniform4fv(P.u('iA'), iA); gl.uniform3fv(P.u('iC'), iC);
    cizdir(false); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.depthMask(false); cizdir(true); gl.depthMask(true);
    if (H) {
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, H.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, H.coz); gl.blitFramebuffer(0, 0, n, n, 0, 0, n, n, gl.COLOR_BUFFER_BIT, gl.NEAREST); if (this.kalite > 1) gl.blitFramebuffer(0, 0, n, n, 0, 0, n, n, gl.DEPTH_BUFFER_BIT, gl.NEAREST);
      gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(this.bosVao); const cek = (P, f, w, dk, sy) => { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.viewport(0, 0, w, w); gl.useProgram(P.p); dk.forEach(([ad, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(P.u(ad), i); }); for (const [ad, v] of sy) Array.isArray(v) ? gl.uniform2fv(P.u(ad), v) : gl.uniform1f(P.u(ad), v); gl.drawArrays(gl.TRIANGLES, 0, 3); };
      if (this.kalite > 1) cek(this.aoP, H.oF, H.yr, [['der', H.der]], [['px', [1 / n, 1 / n]], ['T', K.T], ['uz', S.uzak ? 1 : 0]]); const e = 1.3 / H.k; cek(this.blP, H.aF, H.k, [['res', H.renk]], [['yon', [e, 0]], ['ilk', 1]]); cek(this.blP, H.bF, H.k, [['res', H.a]], [['yon', [0, e]], ['ilk', 0]]); cek(this.blP, H.aF, H.k, [['res', H.b]], [['yon', [e * 2.4, 0]], ['ilk', 0]]); cek(this.blP, H.bF, H.k, [['res', H.a]], [['yon', [0, e * 2.4]], ['ilk', 0]]);
      const ay = b[0] * .3 + b[1] * .59 + b[2] * .11; cek(this.snP, null, n, [['res', H.renk], ['aoT', H.o], ['isT', H.b]], [['px', [1 / H.yr, 1 / H.yr]], ['gucI', .3 + .75 * (1 - Math.min(1, ay * 1.3))], ['aoV', this.kalite > 1 ? 1 : 0]]); gl.activeTexture(gl.TEXTURE0);
    }
    gl.bindVertexArray(null);
    c.drawImage(this.cv, 0, 0, 600, 600);
  }
};
