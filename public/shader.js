/**
 * ATELIER VANCE — Minimalist Beauty-Tech WebGL Background Shader
 * Inspired by high-biotech luxury skincare & photonic beauty campaigns:
 * Liquid mother-of-pearl silk, champagne gold caustics & interactive mouse photonic lens.
 */
(() => {
  const canvas = document.getElementById('photonic-shader');
  if (!canvas) return;

  const gl =
    canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' }) ||
    canvas.getContext('experimental-webgl');

  if (!gl) {
    canvas.style.display = 'none';
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const vertexSrc = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  // Luxury Biotech Liquid Pearl & Photonic Gold Caustics Fragment Shader
  const fragmentSrc = `
    precision highp float;
    varying vec2 v_uv;
    uniform vec2 u_res;
    uniform float u_time;
    uniform vec2 u_mouse;
    uniform float u_energy;

    // Smooth rotational 2D matrix
    mat2 rot(float a) {
      float s = sin(a), c = cos(a);
      return mat2(c, -s, s, c);
    }

    // Silk harmonic wave field (organic serum & photonic interference)
    float silkField(vec2 p, float t) {
      vec2 q = p;
      float acc = 0.0;
      float amp = 0.52;
      for (int i = 0; i < 4; i++) {
        q = rot(0.58) * q * 1.32;
        q += vec2(
          sin(q.y * 1.65 + t * 0.42 + float(i) * 1.3),
          cos(q.x * 1.45 - t * 0.36 + float(i) * 1.7)
        ) * 0.42;
        acc += sin(q.x + cos(q.y + t * 0.28)) * amp;
        amp *= 0.54;
      }
      return acc;
    }

    void main() {
      vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
      vec2 uv = (v_uv - 0.5) * aspect;
      vec2 mouse = (u_mouse - 0.5) * aspect;

      // Interactive mouse fluid displacement (photonic serum ripple)
      vec2 toMouse = uv - mouse;
      float dist = length(toMouse);
      float lens = exp(-dist * dist * 5.8);
      float ripple = sin(dist * 18.0 - u_time * 2.4) * exp(-dist * 4.2) * (0.025 + 0.045 * u_energy);

      vec2 warpedUv = uv * 1.55 - toMouse * lens * (0.20 + 0.12 * u_energy) + toMouse * ripple;

      float f1 = silkField(warpedUv, u_time * 0.55);
      float f2 = silkField(warpedUv * 1.25 + vec2(f1 * 0.38, -f1 * 0.28), u_time * 0.42 + 2.1);

      // Sharp yet silky caustic crest (like light refracting through serum & crystal)
      float ridge = pow(clamp(1.0 - abs(f2) * 1.15, 0.0, 1.0), 3.4);
      float softFold = smoothstep(-0.85, 0.95, f1 + f2 * 0.5);

      // Violaine & Jérémy + Swiss Biotech Palette
      vec3 paperBase    = vec3(0.966, 0.946, 0.916); // Warm Parisian parchment (#F6F1E9)
      vec3 pearlSilk    = vec3(0.994, 0.989, 0.980); // Luminous mother-of-pearl
      vec3 roseSerum    = vec3(0.922, 0.842, 0.804); // Subtle rose-quartz essence
      vec3 champagneFoil= vec3(0.855, 0.742, 0.548); // Liquid champagne gold (#DABDF0 -> #DAC08C)
      vec3 mineralSage  = vec3(0.878, 0.896, 0.874); // Swiss glacial mineral tint

      vec3 col = mix(paperBase, pearlSilk, softFold * 0.75);
      col = mix(col, roseSerum, smoothstep(0.15, 0.9, sin(f1 * 1.8 + v_uv.x * 2.0)) * 0.26);
      col = mix(col, mineralSage, smoothstep(0.2, 0.95, cos(f2 * 1.6 - v_uv.y * 2.2)) * 0.20);

      // Golden photonic caustic filaments + pure specular silk highlights
      col = mix(col, champagneFoil, ridge * 0.34);
      col += vec3(1.0, 0.985, 0.95) * pow(ridge, 2.2) * 0.22;

      // Interactive cursor photonic aura (warm champagne + pearl glow)
      vec3 cursorGlow = mix(champagneFoil, vec3(1.0, 0.99, 0.96), 0.58);
      col = mix(col, cursorGlow, lens * (0.22 + 0.14 * u_energy));
      col += vec3(1.0, 0.97, 0.90) * exp(-dist * dist * 18.0) * (0.08 + 0.10 * u_energy);

      // Subtle vignette to frame editorial typography cleanly
      float vig = smoothstep(1.35, 0.25, length(uv * 0.85));
      col = mix(paperBase * 0.97, col, 0.82 + 0.18 * vig);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  const vs = compile(gl.VERTEX_SHADER, vertexSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fragmentSrc);
  if (!vs || !fs) {
    canvas.style.display = 'none';
    return;
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    canvas.style.display = 'none';
    return;
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

  const aPos = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');
  const uEnergy = gl.getUniformLocation(prog, 'u_energy');

  let width = 0;
  let height = 0;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    width = Math.max(1, Math.floor(window.innerWidth * dpr));
    height = Math.max(1, Math.floor(window.innerHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Damped spring mouse tracking
  const target = { x: 0.68, y: 0.58 };
  const current = { x: 0.68, y: 0.58 };
  let energy = 0.0;

  window.addEventListener(
    'pointermove',
    (e) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1);
      const ny = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
      const dx = nx - target.x;
      const dy = ny - target.y;
      energy = Math.min(1.0, energy + Math.hypot(dx, dy) * 3.8);
      target.x = nx;
      target.y = ny;
    },
    { passive: true }
  );

  let rafId = 0;
  let running = false;
  const start = performance.now();

  function renderFrame(now) {
    const t = (now - start) * 0.001;
    current.x += (target.x - current.x) * 0.065;
    current.y += (target.y - current.y) * 0.065;
    energy *= 0.94;

    gl.uniform2f(uRes, width, height);
    gl.uniform1f(uTime, t);
    gl.uniform2f(uMouse, current.x, current.y);
    gl.uniform1f(uEnergy, energy);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    if (running && !prefersReducedMotion.matches) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  function startLoop() {
    if (running) return;
    running = true;
    rafId = requestAnimationFrame(renderFrame);
  }

  function stopLoop() {
    running = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  // Conserve GPU/battery when tab is hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop();
    else startLoop();
  });

  prefersReducedMotion.addEventListener?.('change', () => {
    if (prefersReducedMotion.matches) {
      stopLoop();
      renderFrame(performance.now());
    } else if (!document.hidden) {
      startLoop();
    }
  });

  if (prefersReducedMotion.matches) {
    renderFrame(performance.now());
  } else {
    startLoop();
  }
})();
