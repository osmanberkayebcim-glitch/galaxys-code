/** Ham WebGL ile sarmal galaksi. Kütüphane yok, tek çizim çağrısı. */
const VS = `
attribute vec4 a; // yarıçap, açı, yükseklik, rastgele
uniform float t, intro, px, asp; uniform vec2 tilt;
varying vec4 v;
void main(){
  float r = a.x * mix(.15, 1., intro);
  float an = a.y - t * .16 - (1.-intro) * 3.5 * (1.2 - a.x);
  vec3 p = vec3(cos(an)*r, a.z * intro, sin(an)*r);
  float cx = cos(tilt.x), sx = sin(tilt.x), cy = cos(tilt.y), sy = sin(tilt.y);
  p = vec3(p.x*cy - p.y*sy, p.x*sy + p.y*cy, p.z);
  p = vec3(p.x, p.y*cx - p.z*sx, p.y*sx + p.z*cx);
  float w = 2.6 + p.z;
  gl_Position = vec4(p.x*1.72/asp, p.y*1.72, 0., w);
  float big = step(.985, a.w);
  gl_PointSize = px * (1.3 + a.w*1.5 + big*4.5) * 2.6 / w;
  vec3 c = mix(vec3(1.,.93,.82), vec3(1.,.5,.08), smoothstep(.0,.26,a.x));
  c = mix(c, vec3(.62,.34,1.), smoothstep(.22,.52,a.x));
  c = mix(c, vec3(.24,.2,1.), smoothstep(.5,.95,a.x));
  c = mix(c, vec3(1.,.72,.45), big*.6);
  float tw = .72 + .28*sin(t*1.7 + a.w*90.);
  v = vec4(c, tw * intro * (1. - smoothstep(.82,1.08,a.x)) * mix(.5,.95,a.w));
}`;
const FS = `
precision mediump float; varying vec4 v;
void main(){
  float d = length(gl_PointCoord - .5);
  float f = 1. - smoothstep(.0,.5,d); f *= f;
  gl_FragColor = vec4(v.rgb * v.a * f, v.a * f * .5);
}`;

export function galaxy(root: HTMLElement, still: boolean) {
  const cv = root.querySelector('canvas')!;
  const gl = cv.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return;
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src); gl.compileShader(s);
    return s;
  };
  const pr = gl.createProgram()!;
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  root.classList.add('gl');
  cv.addEventListener('webglcontextlost', () => root.classList.remove('gl'));

  const mobile = innerWidth < 900, N = mobile ? 6500 : 15000, ARMS = 4;
  const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
  const data = new Float32Array(N * 4);
  for (let i = 0; i < N; i++) {
    const bulge = i < N * 0.16, dust = i > N * 0.86;
    const r = bulge ? Math.pow(Math.random(), 1.7) * 0.22 : 0.07 + Math.pow(Math.random(), 0.8) * 0.96;
    const arm = ((i % ARMS) / ARMS) * Math.PI * 2 + Math.log(r + 0.12) * 2.35;
    const ang = bulge || dust ? Math.random() * 6.283 : arm + gauss() * (0.24 + 0.12 / (r + 0.2));
    data.set([r, ang, gauss() * (bulge ? 0.12 * (1 - r * 3.4) : 0.028), Math.random()], i * 4);
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'a');
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
  const u = (n: string) => gl.getUniformLocation(pr, n);
  const U = { t: u('t'), intro: u('intro'), px: u('px'), asp: u('asp'), tilt: u('tilt') };

  let raf = 0, seen = true, t0 = 0, mx = 0, my = 0, cx = 0, cy = 0;
  const frame = (now: number) => {
    t0 ||= now;
    const e = (now - t0) / 1000, k = still ? 1 : Math.min(e / 2.4, 1);
    cx += (mx - cx) * 0.05; cy += (my - cy) * 0.05;
    const sc = Math.min(scrollY / innerHeight, 1);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U.t, still ? 4 : e); gl.uniform1f(U.intro, 1 - Math.pow(1 - k, 3));
    gl.uniform2f(U.tilt, -0.95 + cy * 0.22 + sc * 0.5, -0.28 + cx * 0.18);
    gl.drawArrays(gl.POINTS, 0, N);
    if (!still && seen && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const kick = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };
  new ResizeObserver(() => {
    const d = Math.min(devicePixelRatio, mobile ? 1.5 : 2), w = cv.clientWidth;
    cv.width = w * d; cv.height = cv.clientHeight * d;
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform1f(U.px, (d * w) / 620 + 0.35 * d); gl.uniform1f(U.asp, cv.width / Math.max(cv.height, 1));
    kick();
  }).observe(cv);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) kick(); }).observe(root);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && seen) kick(); });
  if (!still && matchMedia('(pointer:fine)').matches)
    addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
}
