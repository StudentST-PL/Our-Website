import { useEffect, useRef, useState } from 'react';

// Dokładne parametry przeniesione z panelu Shaders (KGI360Tech — Warstwowe fale)
const WAVE_CONFIG = {
  baseColor: '#0B0E14',   // Base (Top-Left)
  midColor: '#11151F',    // Mid Layers
  lightColor: '#253759',  // Light (Bottom-Right)
  shadowColor: '#03050A', // Shadow
  edgeGlow: '#3B82F6',    // Edge Glow
  edgeAccent: '#383EF8',  // Edge Accent

  shadowStrength: 0.73,
  shadowSpread: 0.096,
  glowStrength: 0.42,
  glowWidth: 0.009,
  rimHighlight: 0.6,

  speed: 0.82,
  layerDrift: 0.012,
  lightSpeed: 1.45,

  angle: 43,
  amplitude: 0.052,
  frequency: 1.5,
  edgeSoftness: 0.0002,

  opacity: 1, // 100%

  // Wymusza ruch nawet przy włączonym ograniczaniu animacji w systemie/przeglądarce
  respectReducedMotion: false,
};

const FALLBACK_BACKGROUND = [
  'radial-gradient(circle at 95% 95%, rgba(37, 55, 89, 0.92) 0%, rgba(17, 21, 31, 0.88) 48%, rgba(11, 14, 20, 1) 82%)',
  'linear-gradient(133deg, #0B0E14 0%, #11151F 45%, #253759 100%)',
].join(', ');

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif

  uniform vec2 uResolution;
  uniform float uTime;

  uniform vec3 uBaseColor;
  uniform vec3 uMidColor;
  uniform vec3 uLightColor;
  uniform vec3 uShadowColor;
  uniform vec3 uEdgeGlow;
  uniform vec3 uEdgeAccent;

  uniform float uShadowStrength;
  uniform float uShadowSpread;
  uniform float uGlowStrength;
  uniform float uGlowWidth;
  uniform float uRimHighlight;

  uniform float uSpeed;
  uniform float uLayerDrift;
  uniform float uLightSpeed;

  uniform float uAngleDeg;
  uniform float uAmplitude;
  uniform float uFrequency;
  uniform float uEdgeSoftness;
  uniform float uOpacity;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float waveOffset(float u, float fi, float t) {
    float freq = uFrequency * 3.6;
    float primary = sin(u * freq + fi * 1.45 + t * uSpeed);
    float secondary = sin(u * (freq * 0.55) - fi * 0.85 - t * (uSpeed * 0.62));
    float drift = uLayerDrift * sin(t * (uSpeed * 0.9) + fi * 1.8);
    return (primary * 0.82 + secondary * 0.24) * uAmplitude + drift;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    float rad = radians(uAngleDeg);
    vec2 along = vec2(cos(rad), sin(rad));
    vec2 across = vec2(sin(rad), -cos(rad));

    float u = dot(p, along);
    float d = dot(p, across);

    vec3 col = uBaseColor;
    float aa = max(uEdgeSoftness, 1.2 / max(uResolution.y, 1.0));

    // 4 falujące krawędzie dające 5 warstw od najciemniejszej (góra-lewo) do najjaśniejszej (dół-prawo)
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      float basePos = -0.47 + fi * 0.355;
      float ridgePos = basePos + waveOffset(u, fi, uTime);
      float dist = d - ridgePos;

      float cover = smoothstep(-aa, aa, dist);

      // Miękki cień rzucany na niższą warstwę (po stronie góra-lewo)
      float underDist = max(-dist, 0.0);
      float shadowMask = exp(-underDist / max(uShadowSpread, 0.001)) * (1.0 - cover);
      col = mix(col, uShadowColor, clamp(shadowMask * uShadowStrength, 0.0, 1.0));

      // Kolor kolejnej warstwy z lekkim cieniowaniem głębi
      vec3 nextColor = uLightColor;
      if (i == 0) nextColor = mix(uBaseColor, uMidColor, 0.92);
      else if (i == 1) nextColor = mix(uMidColor, uLightColor, 0.34);
      else if (i == 2) nextColor = mix(uMidColor, uLightColor, 0.66);

      float localShade = clamp(0.5 + 0.5 * dist, 0.0, 1.0);
      nextColor *= (0.94 + 0.1 * localShade);
      col = mix(col, nextColor, cover);

      // Wędrujące światło wzdłuż krawędzi fali
      float pulse1 = 0.5 + 0.5 * sin(u * 2.4 + fi * 1.9 - uTime * uLightSpeed);
      float pulse2 = 0.5 + 0.5 * sin(u * 1.25 - fi * 2.6 + uTime * (uLightSpeed * 0.72));
      float travelSweep = pulse1 * pulse1;
      float lightWave = mix(travelSweep, pulse2, 0.38);
      float edgeIntensity = 0.32 + 1.12 * lightWave;

      vec3 edgeColor = mix(uEdgeGlow, uEdgeAccent, smoothstep(0.15, 0.85, pulse2));

      // Rozproszona poświata wokół krawędzi
      float absDist = abs(dist);
      float glowTight = exp(-absDist / max(uGlowWidth, 0.0005));
      float glowWide = exp(-absDist / max(uGlowWidth * 3.0, 0.001));
      float glow = (glowTight * 0.72 + glowWide * 0.34) * uGlowStrength * edgeIntensity;
      col += edgeColor * glow;

      // Cienki, jasny błysk (Rim Highlight) na samej krawędzi
      float rimWidth = max(uGlowWidth * 0.2, 1.25 / max(uResolution.y, 1.0));
      float rim = exp(-(absDist * absDist) / (2.0 * rimWidth * rimWidth));
      vec3 rimColor = mix(edgeColor, vec3(0.76, 0.88, 1.0), 0.32);
      col += rimColor * rim * uRimHighlight * edgeIntensity;
    }

    // Dithering zapobiega paskowaniu ciemnych gradientów na monitorach 8-bitowych
    col += (hash(gl_FragCoord.xy) - 0.5) * (1.0 / 255.0);
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), uOpacity);
  }
`;

function hexToVec3(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return [r, g, b];
}

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error('[LayeredWaves] Błąd kompilacji shadera:', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function LayeredWavesBackground() {
  const canvasRef = useRef(null);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl =
      canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }) ||
      canvas.getContext('experimental-webgl');

    if (!gl) {
      console.error('[LayeredWaves] Brak wsparcia WebGL — włączony statyczny fallback CSS.');
      setUseFallback(true);
      return undefined;
    }

    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);

    if (!vertexShader || !fragmentShader) {
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
      setUseFallback(true);
      return undefined;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setUseFallback(true);
      return undefined;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('[LayeredWaves] Błąd linkowania programu:', gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setUseFallback(true);
      return undefined;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const loc = (name) => gl.getUniformLocation(program, name);
    const uResolution = loc('uResolution');
    const uTime = loc('uTime');

    gl.uniform3fv(loc('uBaseColor'), hexToVec3(WAVE_CONFIG.baseColor));
    gl.uniform3fv(loc('uMidColor'), hexToVec3(WAVE_CONFIG.midColor));
    gl.uniform3fv(loc('uLightColor'), hexToVec3(WAVE_CONFIG.lightColor));
    gl.uniform3fv(loc('uShadowColor'), hexToVec3(WAVE_CONFIG.shadowColor));
    gl.uniform3fv(loc('uEdgeGlow'), hexToVec3(WAVE_CONFIG.edgeGlow));
    gl.uniform3fv(loc('uEdgeAccent'), hexToVec3(WAVE_CONFIG.edgeAccent));

    gl.uniform1f(loc('uShadowStrength'), WAVE_CONFIG.shadowStrength);
    gl.uniform1f(loc('uShadowSpread'), WAVE_CONFIG.shadowSpread);
    gl.uniform1f(loc('uGlowStrength'), WAVE_CONFIG.glowStrength);
    gl.uniform1f(loc('uGlowWidth'), WAVE_CONFIG.glowWidth);
    gl.uniform1f(loc('uRimHighlight'), WAVE_CONFIG.rimHighlight);

    gl.uniform1f(loc('uSpeed'), WAVE_CONFIG.speed);
    gl.uniform1f(loc('uLayerDrift'), WAVE_CONFIG.layerDrift);
    gl.uniform1f(loc('uLightSpeed'), WAVE_CONFIG.lightSpeed);

    gl.uniform1f(loc('uAngleDeg'), WAVE_CONFIG.angle);
    gl.uniform1f(loc('uAmplitude'), WAVE_CONFIG.amplitude);
    gl.uniform1f(loc('uFrequency'), WAVE_CONFIG.frequency);
    gl.uniform1f(loc('uEdgeSoftness'), WAVE_CONFIG.edgeSoftness);
    gl.uniform1f(loc('uOpacity'), WAVE_CONFIG.opacity);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(window.innerWidth * dpr));
      const height = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      gl.uniform2f(uResolution, width, height);
    };

    const drawFrame = (seconds) => {
      if (gl.isContextLost()) return;
      gl.uniform1f(uTime, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;
    let rafId = 0;
    let startTime = null;
    let lastElapsed = 0;
    let loggedTick = false;

    const shouldPause = () => WAVE_CONFIG.respectReducedMotion && motionQuery.matches;

    const startLoop = () => {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
      drawFrame(lastElapsed);

      console.log(
        '[LayeredWaves] Start | system reduced-motion:',
        motionQuery.matches,
        '| pauza:',
        shouldPause()
      );

      if (shouldPause()) return;

      startTime = null;
      const offsetMs = lastElapsed * 1000;

      const tick = (now) => {
        if (disposed) return;
        if (startTime === null) startTime = now - offsetMs;
        lastElapsed = Math.max(0, (now - startTime) * 0.001);
        drawFrame(lastElapsed);

        if (!loggedTick && lastElapsed >= 1.0) {
          loggedTick = true;
          console.log('[LayeredWaves] Animacja żyje! uTime =', lastElapsed.toFixed(2), 's');
        }

        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    startLoop();

    const handleResize = () => {
      resize();
      if (shouldPause()) drawFrame(lastElapsed);
    };

    const handleMotionChange = () => {
      startLoop();
    };

    const handleContextLost = (event) => {
      event.preventDefault();
      console.error('[LayeredWaves] Utracono kontekst WebGL.');
      window.cancelAnimationFrame(rafId);
      rafId = 0;
      setUseFallback(true);
    };

    window.addEventListener('resize', handleResize);
    motionQuery.addEventListener('change', handleMotionChange);
    canvas.addEventListener('webglcontextlost', handleContextLost);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, []);

  const sharedStyle = {
    position: 'fixed',
    inset: 0,
    width: '100%',
    height: '100%',
    zIndex: -1,
    pointerEvents: 'none',
    opacity: WAVE_CONFIG.opacity,
    mixBlendMode: 'normal',
    backgroundColor: WAVE_CONFIG.baseColor,
    backgroundImage: FALLBACK_BACKGROUND,
  };

  if (useFallback) {
    return <div aria-hidden="true" style={sharedStyle} />;
  }

  return <canvas ref={canvasRef} aria-hidden="true" style={sharedStyle} />;
}