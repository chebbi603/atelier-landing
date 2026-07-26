import { memo, useRef, useEffect } from 'react';

const vertexShaderSource = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const fragmentShaderSource = `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;       // smoothed mouse pos (0..1)
  uniform vec2 u_mouseVel;    // velocity vector
  uniform float u_mouseSpeed; // speed magnitude (0..1)
  uniform float u_hover;      // button hover light accentuation (0..1)
  uniform float u_introLight; // intro light level (0.15 -> 1.0)
  uniform float u_scrollDarken; // scroll darkening intensity (0..1)

  // Curated color palette
  const vec3 COL_BLACK  = vec3(0.001, 0.002, 0.004);
  const vec3 COL_BG_OFF = vec3(0.069, 0.188, 0.231); // HSL(196°, 54%, 15%)
  const vec3 COL_TEAL   = vec3(0.14, 0.28, 0.34);    // Muted slate-teal
  const vec3 COL_SAGE   = vec3(0.682, 0.741, 0.600); // #AEBD99 Sage accent

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  // Multi-scale Fractal Brownian Motion for volumetric smoke/mist
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / u_resolution.y;

    // --- Smooth Gaussian Mouse Interaction Field ---
    vec2 mDiff = uv - u_mouse;
    mDiff.x *= aspect;
    float mDistSq = dot(mDiff, mDiff);
    
    // Broad, silky smooth Gaussian falloff (no harsh edges)
    float mouseField = exp(-mDistSq / 0.045); 

    // Fluid domain displacement: cursor movement stirs & shifts the mist coordinates
    vec2 velOffset = u_mouseVel * aspect * mouseField * 0.45;
    vec2 curlWarp = vec2(
      noise(uv * 4.0 + vec2(u_time * 0.2, 0.0)) - 0.5,
      noise(uv * 4.0 + vec2(0.0, u_time * 0.2)) - 0.5
    ) * mouseField * 0.08;

    vec2 warpedUV = uv + velOffset + curlWarp;

    // --- Light Rays & Volumetric Mist ---
    vec2 trUV = vec2((1.0 - warpedUV.x) * aspect, 1.0 - warpedUV.y);
    float t = u_time * 0.22;

    float angle = 0.56;
    vec2 rayDir = vec2(cos(angle), sin(angle));
    vec2 perpDir = vec2(-sin(angle), cos(angle));

    float streamPos = dot(trUV, rayDir);
    float bandPos = dot(trUV, perpDir);

    // Light beams
    float bands = 0.0;
    bands += sin(bandPos * 8.0  + t * 0.5) * 0.35;
    bands += sin(bandPos * 16.0 - t * 0.3) * 0.20;
    bands += sin(bandPos * 26.0 + t * 0.8) * 0.12;
    bands += sin(bandPos * 4.0  + t * 0.2) * 0.25;
    bands = bands * 0.5 + 0.5;

    // Organic FBM noise fields
    vec2 mistUV1 = vec2(bandPos * 2.5 + t * 0.15, streamPos * 1.5 - t * 0.6);
    float mist1 = fbm(mistUV1);

    vec2 shadowUV = vec2(bandPos * 1.2 - t * 0.1, streamPos * 0.8 + t * 0.3);
    float shadowPatches = fbm(shadowUV);

    float brightnessModulation = smoothstep(0.1, 0.85, shadowPatches) * 0.7 + 0.35;
    float rayPattern = mix(bands, mist1, 0.5) * brightnessModulation;

    float falloff = 1.0 - smoothstep(0.0, 1.65 * aspect, streamPos);
    falloff = pow(max(0.0, falloff), 1.2);

    // --- Button Hover Light Accentuation ---
    float hoverGlow = u_hover * 0.35;
    float hoverRayIntensity = 1.0 + u_hover * 0.55;

    // u_introLight smoothly swells from 0.15 (dark ambient) -> 1.0 after preloader completes
    float sourceGlow = exp(-length(trUV) * 1.3) * (0.35 + hoverGlow) * u_introLight;
    float finalLight = (rayPattern * falloff * hoverRayIntensity * u_introLight + sourceGlow) * 1.05;

    // --- Interactive Darkening (Mouse + Scroll Darkening) ---
    float shadowDarkening = mouseField * (0.35 + u_mouseSpeed * 0.65);
    float scrollDarkening = clamp(u_scrollDarken * 1.2, 0.0, 1.0);

    finalLight = mix(finalLight, finalLight * 0.15, shadowDarkening * 0.7 + scrollDarkening * 0.85);
    finalLight = clamp(finalLight, 0.0, 1.0);

    // --- Color Palette Mapping ---
    float tTeal = smoothstep(0.02 - u_hover * 0.02, 0.40 + u_hover * 0.10, finalLight);
    float tSage = smoothstep(0.32 - u_hover * 0.08, 0.78, finalLight);

    // Shader background is pure black when visible
    vec3 color = mix(COL_BLACK, COL_TEAL, tTeal);
    color = mix(color, COL_SAGE, tSage);

    // --- Zero-Flicker Smooth Continuous Film Grain Drift ---
    float tSlow = u_time * 0.06;
    vec2 grainCoord = gl_FragCoord.xy * 0.75;

    float g1 = noise(grainCoord + vec2(tSlow * 1.4, tSlow * 0.9)) - 0.5;
    float g2 = noise(grainCoord * 1.7 - vec2(tSlow * 1.1, tSlow * 1.5)) - 0.5;

    float grainPattern = g1 * 0.65 + g2 * 0.35;
    float grainIntensity = 0.22 + shadowDarkening * 0.07;

    color = color * (1.0 + grainPattern * grainIntensity * 1.3) + vec3(grainPattern * grainIntensity * 0.3);
    color *= (1.0 - shadowDarkening * 0.12);

    // Canvas alpha fades when shader scene is not visible (scrollDarkening active),
    // revealing the HSL 196° 54 15 page background behind the shader canvas
    float canvasAlpha = clamp(1.0 - scrollDarkening * 0.95, 0.0, 1.0);

    gl_FragColor = vec4(clamp(color, 0.0, 1.0), canvasAlpha);
  }
`;

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error('Shader compile error:', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl, vs, fs) {
  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error('Program link error:', gl.getProgramInfoLog(program));
    return null;
  }
  return program;
}

function DitheringShader({ isHovered = false, isPreloaded = false, scrollProgressRef }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const hoverRef = useRef(isHovered);
  const preloadedRef = useRef(isPreloaded);

  useEffect(() => {
    hoverRef.current = isHovered;
  }, [isHovered]);

  useEffect(() => {
    preloadedRef.current = isPreloaded;
  }, [isPreloaded]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: false, alpha: true });
    if (!gl) return;

    const vs = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);
    if (!vs || !fs) return;

    const program = createProgram(gl, vs, fs);
    if (!program) return;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1
    ]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, 'a_position');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uRes = gl.getUniformLocation(program, 'u_resolution');
    const uMouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const uMouseVelLoc = gl.getUniformLocation(program, 'u_mouseVel');
    const uMouseSpeedLoc = gl.getUniformLocation(program, 'u_mouseSpeed');
    const uHoverLoc = gl.getUniformLocation(program, 'u_hover');
    const uIntroLightLoc = gl.getUniformLocation(program, 'u_introLight');
    const uScrollDarkenLoc = gl.getUniformLocation(program, 'u_scrollDarken');

    // Physics State
    const mouseState = {
      targetX: 0.5,
      targetY: 0.5,
      currentX: 0.5,
      currentY: 0.5,
      velX: 0,
      velY: 0,
      speed: 0,
      hoverVal: 0.0,
      introLightVal: 0.15,
      scrollDarkenVal: 0.0,
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseState.targetX = (e.clientX - rect.left) / rect.width;
      mouseState.targetY = 1.0 - (e.clientY - rect.top) / rect.height;
    };

    window.addEventListener('mousemove', onMouseMove);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resize, 150);
    };

    resize();
    window.addEventListener('resize', handleResize);
    const t0 = performance.now();

    const render = () => {
      const prevX = mouseState.currentX;
      const prevY = mouseState.currentY;

      mouseState.currentX += (mouseState.targetX - mouseState.currentX) * 0.08;
      mouseState.currentY += (mouseState.targetY - mouseState.currentY) * 0.08;

      const instVelX = mouseState.currentX - prevX;
      const instVelY = mouseState.currentY - prevY;

      mouseState.velX += (instVelX - mouseState.velX) * 0.15;
      mouseState.velY += (instVelY - mouseState.velY) * 0.15;

      const rawSpeed = Math.hypot(mouseState.velX, mouseState.velY) * 15.0;
      mouseState.speed += (Math.min(rawSpeed, 1.0) - mouseState.speed) * 0.1;

      // Lerp hover value
      const targetHover = hoverRef.current ? 1.0 : 0.0;
      mouseState.hoverVal += (targetHover - mouseState.hoverVal) * 0.02;

      // Lerp intro light level
      const targetIntro = preloadedRef.current ? 1.0 : 0.15;
      mouseState.introLightVal += (targetIntro - mouseState.introLightVal) * 0.035;

      // Lerp scroll darken level
      const targetScroll = scrollProgressRef?.current ?? 0;
      mouseState.scrollDarkenVal += (targetScroll - mouseState.scrollDarkenVal) * 0.08;

      gl.useProgram(program);
      gl.enableVertexAttribArray(aPos);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      gl.uniform1f(uTime, (performance.now() - t0) / 1000);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouseLoc, mouseState.currentX, mouseState.currentY);
      gl.uniform2f(uMouseVelLoc, mouseState.velX, mouseState.velY);
      gl.uniform1f(uMouseSpeedLoc, mouseState.speed);
      gl.uniform1f(uHoverLoc, mouseState.hoverVal);
      gl.uniform1f(uIntroLightLoc, mouseState.introLightVal);
      gl.uniform1f(uScrollDarkenLoc, mouseState.scrollDarkenVal);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
      if (animRef.current) cancelAnimationFrame(animRef.current);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
      }}
    />
  );
}

export default memo(DitheringShader);
