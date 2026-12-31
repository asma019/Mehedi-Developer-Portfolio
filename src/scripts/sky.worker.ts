// WebGL cloud sky, rendered in a worker on an OffscreenCanvas.
// One fullscreen triangle + a fragment shader: sky gradient, a soft sun bloom
// and two fbm layers whose domain is bent by a third - clouds drift slowly and
// thin out behind the headline in the middle of the hero.

const TOP: [number, number, number] = [0.09, 0.42, 0.9];
const BOTTOM: [number, number, number] = [0.56, 0.8, 1.0];

const VERT = `attribute vec2 corner;
void main() { gl_Position = vec4(corner, 0., 1.); }`;

const FRAG = `precision highp float;
uniform vec2 size;
uniform float time;
uniform vec3 top, bottom;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}
/* five octaves of value noise, each one finer - the edge of a cloud */
float fbm(vec2 p) {
  float value = 0., weight = .5;
  for (int i = 0; i < 5; i++) {
    value += weight * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    weight *= .5;
  }
  return value;
}
void main() {
  vec2 uv = gl_FragCoord.xy / size;
  float y = uv.y;
  vec2 p = vec2(uv.x * size.x / size.y, uv.y) * vec2(1.45, 2.0);

  vec3 sky = mix(mix(vec3(1.), bottom, .08), bottom, smoothstep(.08, .7, y));
  sky = mix(sky, top, smoothstep(.62, 1.05, y));
  sky += vec3(.13, .17, .08) * exp(-4.6 * distance(vec2(uv.x * 1.35, y), vec2(1.01, .82)));

  vec2 drift = p + vec2(time * .028, 0.);
  float bend = fbm(drift * 1.05 + vec2(time * .01, 2.7));
  float cloud = fbm(drift * 1.45 + vec2(bend * .9, bend * .45));

  /* fewer clouds behind the words in the middle */
  float side = smoothstep(.15, .5, abs(uv.x - .5));
  float low = smoothstep(.74, .2, y);
  float edge = .61 - .12 * side - .15 * low + .2 * smoothstep(.72, .98, y);
  float cover = smoothstep(edge, edge + .12, cloud);
  float light = fbm(drift * 1.45 + vec2(bend * .9, bend * .45) + vec2(-.05, .12));
  vec3 white = mix(mix(vec3(1.), bottom, .4), vec3(1.), clamp(.72 + (cloud - light) * 4., 0., 1.));

  float thin = smoothstep(.52, .8, fbm(vec2(p.x * .7 + time * .03, p.y * 2.4 + p.x * .3) + 7.)) * .26;
  sky = mix(sky, vec3(1.), thin);
  gl_FragColor = vec4(mix(sky, white, cover * .93), 1.);
}`;

type InitMsg = { canvas: OffscreenCanvas; framesPerSecond: number };
type ResizeMsg = { width: number; height: number };
type PlayMsg = { play: boolean };
type Msg = InitMsg | ResizeMsg | PlayMsg;

interface Sky {
  resize(w: number, h: number): void;
  play(on: boolean): void;
}

let sky: Sky | null = null;

function createSky(canvas: OffscreenCanvas, framesPerSecond: number): Sky | null {
  const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" }) as
    | WebGLRenderingContext
    | null;
  if (!gl) return null;

  const program = gl.createProgram();
  if (!program) return null;
  const shaders: [number, string][] = [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ];
  for (const [type, src] of shaders) {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(program, sh);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const loc = (name: string) => gl.getUniformLocation(program, name);
  const uSize = loc("size");
  const uTime = loc("time");
  gl.uniform3fv(loc("top"), TOP);
  gl.uniform3fv(loc("bottom"), BOTTOM);

  const minDelta = 1000 / framesPerSecond;
  let playing = false;
  let raf = 0;
  let last = 0;

  const draw = (now: number) => {
    last = now;
    gl.uniform2f(uSize, canvas.width, canvas.height);
    gl.uniform1f(uTime, now / 1000 + 40);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const loop = (now: number) => {
    if (now - last >= minDelta) draw(now);
    raf = playing ? requestAnimationFrame(loop) : 0;
  };

  return {
    resize(w: number, h: number) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      draw(performance.now());
    },
    play(on: boolean) {
      if (on === playing) return;
      playing = on;
      if (on && !raf) raf = requestAnimationFrame(loop);
    },
  };
}

self.onmessage = (event: MessageEvent<Msg>) => {
  const data = event.data;
  if ("canvas" in data) {
    sky = createSky(data.canvas, data.framesPerSecond);
  } else if ("width" in data) {
    sky?.resize(data.width, data.height);
    (self as unknown as Worker).postMessage("drawn");
  } else if (sky) {
    sky.play(data.play);
  }
};
