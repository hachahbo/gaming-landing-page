import { useEffect, useRef } from 'react';

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;

uniform float u_time;
uniform vec2 u_res;
uniform float u_waveSpeed;
uniform float u_lineCount;
uniform vec2 u_mouse;

#define PI 3.14159265359

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 fade(vec2 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

float grad(float hash, vec2 p) {
  float h = float(int(hash) & 3);
  vec2 v;
  if (h < 2.0) {
    v = vec2(1.0 - h, h - 2.0);
  } else {
    v = vec2(h - 5.0, 3.0 - h);
  }
  return dot(v, p);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = fade(f);
  float result = mix(mix(grad(a, f), grad(b, f - vec2(1.0, 0.0)), u.x),
                     mix(grad(c, f - vec2(0.0, 1.0)), grad(d, f - vec2(1.0, 1.0)), u.x), u.y);
  return 0.5 + 0.5 * result;
}

vec3 wavePattern(vec2 uv, float time, float speed) {
  float t = time * speed;
  float w1 = sin(uv.x * 2.0 + t * 1.2) * 0.5 + sin(uv.x * 3.7 - t * 0.8) * 0.3;
  float w2 = sin(uv.x * 4.3 - t * 1.5) * 0.4 + sin(uv.x * 2.1 + t * 1.1) * 0.3;
  float w3 = sin(uv.y * 3.0 + t * 1.0) * 0.3;
  float lineY1 = w1 + w2 * 0.5;
  float lineY2 = w2 + w3 * 0.5;
  float lineY3 = (w1 + w2) * 0.3 + sin(t * 0.7) * 0.2;
  float n = noise(vec2(uv.x * 5.0 + t, uv.y * 5.0)) * 0.15;
  lineY1 += n;
  lineY2 += n;
  lineY3 += n;
  return vec3(lineY1, lineY2, lineY3);
}

float drawDot(vec2 uv, vec2 center, float radius, float glow) {
  float dist = length(uv - center);
  float core = smoothstep(radius, 0.0, dist);
  float glowR = radius * (2.0 + glow);
  float glowA = pow(smoothstep(glowR, 0.0, dist), 1.5) * (0.3 + glow * 0.3);
  return max(core, glowA);
}

float drawLine(vec2 uv, float lineY, float width, float glow) {
  float dist = abs(uv.y - lineY);
  float core = smoothstep(width * 0.5, 0.0, dist);
  float glowW = width * (1.5 + glow);
  float glowA = pow(smoothstep(glowW, 0.0, dist), 1.8) * (0.2 + glow * 0.2);
  return max(core, glowA);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / min(u_res.x, u_res.y);
  float aspect = u_res.x / u_res.y;
  float mouseEffect = length(u_mouse - uv) < 0.3 ? 1.0 : 0.0;
  float speed = u_waveSpeed + mouseEffect * 0.3;
  float lineCount = u_lineCount;
  float spacing = 2.0 / lineCount;
  vec3 col = vec3(0.0);

  vec3 waves = wavePattern(uv, u_time, speed);

  // Line 0
  float linePos0 = waves.x;
  float idx0 = floor((linePos0 + 1.0) / spacing);
  float baseY0 = idx0 * spacing - 1.0;
  float offset0 = (linePos0 - baseY0) / spacing;
  float lines0 = drawLine(uv, linePos0, 0.003 + mouseEffect * 0.002, 0.5 + mouseEffect * 0.5) * 0.4;
  col += lines0;

  // Line 1
  float linePos1 = waves.y;
  float idx1 = floor((linePos1 + 1.0) / spacing);
  float baseY1 = idx1 * spacing - 1.0;
  float offset1 = (linePos1 - baseY1) / spacing;
  float lines1 = drawLine(uv, linePos1, 0.003 + mouseEffect * 0.002, 0.5 + mouseEffect * 0.5) * 0.4;
  col += lines1;

  // Line 2
  float linePos2 = waves.z;
  float idx2 = floor((linePos2 + 1.0) / spacing);
  float baseY2 = idx2 * spacing - 1.0;
  float offset2 = (linePos2 - baseY2) / spacing;
  float lines2 = drawLine(uv, linePos2, 0.003 + mouseEffect * 0.002, 0.5 + mouseEffect * 0.5) * 0.4;
  col += lines2;

  // Dot grid
  float dotGridX = floor(uv.x * lineCount * 0.5 * aspect);
  float dotGridY = floor(uv.y * lineCount * 0.5);
  vec2 dotUV = vec2(dotGridX / (lineCount * 0.5 * aspect), dotGridY / (lineCount * 0.5));
  float hashVal = hash(dotUV + vec2(42.0, 17.0));
  float dotSize = 0.003 + hashVal * 0.002;
  float dotX = (dotGridX + 0.5) / (lineCount * 0.5 * aspect);
  float dotY = (dotGridY + 0.5) / (lineCount * 0.5);
  float d = drawDot(uv, vec2(dotX, dotY), dotSize, 0.5 + mouseEffect * 0.5);
  float brightness = 0.3 + hashVal * 0.4;
  col += d * brightness;

  // Horizontal connector
  float conn = smoothstep(0.05, 0.0, abs(uv.y - dotY)) * smoothstep(spacing * 0.8, 0.0, abs(uv.x - dotX)) * 0.15;
  col += conn;

  // Mouse-following dot cluster
  float mDist = length(uv - u_mouse);
  float mInfluence = smoothstep(0.5, 0.0, mDist);
  float mGridX = floor((uv.x - u_mouse.x + 0.25 * aspect) * 8.0 / aspect);
  float mGridY = floor((uv.y - u_mouse.y + 0.25) * 8.0);
  float mHash = hash(vec2(mGridX, mGridY) + vec2(99.0, 77.0));
  float mDotX = u_mouse.x + (mGridX + 0.5) * aspect / 8.0 - 0.25 * aspect;
  float mDotY = u_mouse.y + (mGridY + 0.5) / 8.0 - 0.25;
  float mD = drawDot(uv, vec2(mDotX, mDotY), 0.004, 1.0);
  col += mD * mInfluence * 0.8 * (0.5 + mHash * 0.5);

  // Vignette and grain
  float vig = 1.0 - smoothstep(0.5, 1.5, length(uv));
  col *= 0.5 + vig * 0.5;
  float grain = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + fract(u_time * 0.1) * 100.0) * 43758.5453) - 0.5) * 0.04;
  col += grain;

  col = clamp(col, 0.0, 1.0);
  gl_FragColor = vec4(col * vec3(0.784, 0.647, 0.486), 1.0);
}
`;

export default function DotMatrixCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false })!;
    if (!canvas || !gl) return;

    function compile(type: number, src: string) {
      const shader = gl!.createShader(type)!;
      gl!.shaderSource(shader, src);
      gl!.compileShader(shader);
      return shader;
    }

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT_SRC));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG_SRC));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      u_time: gl.getUniformLocation(prog, 'u_time'),
      u_res: gl.getUniformLocation(prog, 'u_res'),
      u_waveSpeed: gl.getUniformLocation(prog, 'u_waveSpeed'),
      u_lineCount: gl.getUniformLocation(prog, 'u_lineCount'),
      u_mouse: gl.getUniformLocation(prog, 'u_mouse'),
    };

    const mousePos = { x: -10, y: -10 };

    function onMove(e: MouseEvent | TouchEvent) {
      e.preventDefault();
      const r = canvas.getBoundingClientRect();
      if ('touches' in e) {
        if (e.touches.length > 0) {
          mousePos.x = e.touches[0].clientX - r.left;
          mousePos.y = e.touches[0].clientY - r.top;
        }
      } else {
        mousePos.x = e.clientX - r.left;
        mousePos.y = e.clientY - r.top;
      }
    }

    window.addEventListener('mousemove', onMove, { passive: false });
    window.addEventListener('touchmove', onMove, { passive: false });

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    }

    window.addEventListener('resize', resize);
    resize();

    let rafId: number;

    function render() {
      gl.clearColor(0.039, 0.039, 0.039, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uniforms.u_time, performance.now() * 0.001);
      gl.uniform2f(uniforms.u_res, canvas.width, canvas.height);
      gl.uniform1f(uniforms.u_waveSpeed, 0.3);
      gl.uniform1f(uniforms.u_lineCount, 15.0);

      const aspect = canvas.width / canvas.height;
      const mx = (mousePos.x / canvas.clientWidth - 0.5) * aspect;
      const my = (mousePos.y / canvas.clientHeight - 0.5) * -1;
      gl.uniform2f(uniforms.u_mouse, mx, my);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
      rafId = requestAnimationFrame(render);
    }

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="dot-canvas"
      role="presentation"
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'auto',
      }}
    />
  );
}
