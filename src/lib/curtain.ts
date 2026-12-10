/* The intro's curtains: a still picture that ripples into cloth, then draws apart to both sides.
   Drawn with WebGL (two small meshes, one picture), so it stays smooth. Returns null where WebGL
   isn't available; the intro then simply fades instead. */

const ROWS = 40; // mesh detail, top to bottom
const COLS = 220; // and across each curtain: enough for smooth folds

const VERT = `
precision mediump float;
attribute vec2 g;                  // g.x: 0 = outer edge, 1 = where the curtains meet. g.y: 0 = top
uniform float side, open, fold, time, pleats, shadow;
varying float vU, vE, vC, vA;
varying vec2 vT;
void main() {
  float u = shadow > .5 ? 1. : g.x, v = g.y;
  // pulled along the rail at the top: the bottom follows a moment later
  float t = clamp(open * 1.2 - .2 * pow(v, 1.4), 0., 1.);
  float e = t * t * (3. - 2. * t);
  float w = mix(1., .27, e);       // the cloth gathers up...
  float sway = sin(v * 2.6 - time * 1.2 + u * 5.) * .55 * (1. - u);
  float p = 6.28318 * pleats * u + fold * sway;
  float x = u * w + .85 * fold * w / (6.28318 * pleats) * sin(p);
  x += .05 * fold * e * (1. - e) * sin(time * 1.9 + v * 3.2) * u;
  x -= .43 * e * e * e;            // ...and off the sides of the screen
  vA = 1.;
  if (shadow > .5) { x += g.x * .13; vA = (1. - g.x) * (1. - g.x) * .6 * smoothstep(0., .2, e); }
  vU = u; vE = e; vC = cos(p);
  vT = vec2(side < 0. ? u * .5 : 1. - u * .5, v);
  gl_Position = vec4(side < 0. ? x - 1. : 1. - x, 1. - 2. * v, 0., 1.);
}`;

const FRAG = `
precision mediump float;
uniform sampler2D pic;
uniform float fold, shadow;
varying float vU, vE, vC, vA;
varying vec2 vT;
void main() {
  if (shadow > .5) { gl_FragColor = vec4(vec3(.01, .03, .08) * vA, vA); return; }
  vec3 c = texture2D(pic, vT).rgb;
  c = mix(c, c * .85 + vec3(.02, .05, .14), fold * (.35 + .65 * vE));       // navy cloth showing through
  c *= 1. + fold * (.62 * vC - .2);                                         // valleys and crests
  c += vec3(.13, .21, .46) * fold * .55 * pow(max(vC, 0.), 3.);             // light catching the crests
  c += vec3(.22, .34, .62) * smoothstep(.975, 1., vU) * fold * .8;          // and the hem where they meet
  gl_FragColor = vec4(c, 1.);
}`;

export interface Curtain {
  /** start moving: the folds form over this many ms */
  fold(ms: number): void;
  /** draw the curtains open over this many ms */
  open(ms: number): void;
  stop(): void;
}

/** Puts the picture on the curtains, closed and flat. Setting up can take a moment, so call it while nothing is moving. */
export function hangCurtain(canvas: HTMLCanvasElement, picture: HTMLCanvasElement): Curtain | null {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, src] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const points: number[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const [x0, x1, y0, y1] = [c / COLS, (c + 1) / COLS, r / ROWS, (r + 1) / ROWS];
      points.push(x0, y0, x1, y0, x0, y1, x1, y0, x1, y1, x0, y1);
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
  const g = gl.getAttribLocation(program, 'g');
  gl.enableVertexAttribArray(g);
  gl.vertexAttribPointer(g, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, picture);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const set = (name: string) => {
    const at = gl.getUniformLocation(program, name);
    return (value: number) => gl.uniform1f(at, value);
  };
  const [uSide, uOpen, uFold, uTime, uPleats, uShadow] = ['side', 'open', 'fold', 'time', 'pleats', 'shadow'].map(set);

  const start = performance.now();
  let foldAt = Infinity;
  let foldMs = 1;
  let openAt = Infinity;
  let openMs = 1;
  let raf = 0;
  const ease = (n: number) => {
    const t = Math.min(Math.max(n, 0), 1);
    return t * t * (3 - 2 * t);
  };

  function draw() {
    const now = performance.now();
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.round(canvas.clientWidth * ratio);
    const h = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl!.viewport(0, 0, w, h);
    const open = Math.min(Math.max((now - openAt) / openMs, 0), 1);
    uOpen(open);
    uFold(0.62 * ease((now - foldAt) / foldMs) + 0.38 * ease(open * 2.5));
    uTime((now - start) / 1000);
    uPleats(w < h ? 5 : 8);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    for (const shadow of [1, 0]) {
      uShadow(shadow);
      for (const side of [-1, 1]) {
        uSide(side);
        gl!.drawArrays(gl!.TRIANGLES, 0, points.length / 2);
      }
    }
    if (foldAt !== Infinity) raf = requestAnimationFrame(draw);
  }
  draw();

  return {
    fold(ms) {
      foldAt = performance.now();
      foldMs = ms;
      draw();
    },
    open(ms) {
      openAt = performance.now();
      openMs = ms;
    },
    stop() {
      cancelAnimationFrame(raf);
    },
  };
}
