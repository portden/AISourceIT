import { useEffect, useRef, useState } from 'react';

export interface MotionZone {
  x: number;
  y: number;
  rx: number;
  ry: number;
  ampX: number;
  ampY: number;
  freq: number;
  phase: number;
}

interface LiveSceneCanvasProps {
  src: string;
  alt: string;
  zones: MotionZone[];
  reducedMotion: boolean;
}

const VERT_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision highp float;
  uniform sampler2D u_tex;
  uniform float u_time;
  uniform float u_texAspect;
  uniform float u_viewAspect;
  uniform vec2 u_pointer;
  uniform vec4 u_centerRad[5];
  uniform vec4 u_motion[5];
  varying vec2 v_uv;

  void main() {
    // Convert GL bottom-left v_uv to top-down [0..1] screen coords
    vec2 screenUv = vec2(v_uv.x, 1.0 - v_uv.y);

    // Crisp micro-parallax & gentle living camera breath without soft upscaling
    float breathe = 1.008 + 0.005 * sin(u_time * 0.85);
    vec2 centered = (screenUv - 0.5) / breathe + 0.5 - u_pointer * 0.009;

    // Exact object-cover mapping from viewport coords to image texture coords
    vec2 imgUv = centered;
    if (u_viewAspect > u_texAspect) {
      float scale = u_texAspect / u_viewAspect;
      imgUv.y = (centered.y - 0.5) * scale + 0.5;
    } else {
      float scale = u_viewAspect / u_texAspect;
      imgUv.x = (centered.x - 0.5) * scale + 0.5;
    }

    // Cohesive, low-strain whole-body conversational motion (zero local tearing)
    vec2 totalOffset = vec2(0.0);
    for (int i = 0; i < 5; i++) {
      vec4 cr = u_centerRad[i];
      vec4 mo = u_motion[i];
      if (cr.z > 0.001) {
        vec2 d = (imgUv - cr.xy) / cr.zw;
        float w = exp(-dot(d, d) * 1.15);
        float s = sin(u_time * mo.z + mo.w);
        float c = cos(u_time * mo.z * 0.8 + mo.w);
        totalOffset += vec2(mo.x * s, mo.y * c) * w;
      }
    }

    vec2 sampleUv = clamp(imgUv - totalOffset, vec2(0.002), vec2(0.998));
    gl_FragColor = texture2D(u_tex, sampleUv);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function LiveSceneCanvas({ src, alt, zones, reducedMotion }: LiveSceneCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setCanvasReady(false);
      return;
    }

    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      powerPreference: 'default',
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTex = gl.getUniformLocation(program, 'u_tex');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uTexAspect = gl.getUniformLocation(program, 'u_texAspect');
    const uViewAspect = gl.getUniformLocation(program, 'u_viewAspect');
    const uPointer = gl.getUniformLocation(program, 'u_pointer');

    const centerRadData = new Float32Array(20);
    const motionData = new Float32Array(20);
    for (let i = 0; i < Math.min(zones.length, 5); i++) {
      const z = zones[i];
      centerRadData[i * 4 + 0] = z.x;
      centerRadData[i * 4 + 1] = z.y;
      centerRadData[i * 4 + 2] = z.rx;
      centerRadData[i * 4 + 3] = z.ry;
      motionData[i * 4 + 0] = z.ampX;
      motionData[i * 4 + 1] = z.ampY;
      motionData[i * 4 + 2] = z.freq;
      motionData[i * 4 + 3] = z.phase;
    }

    const uCenterRad =
      gl.getUniformLocation(program, 'u_centerRad[0]') ??
      gl.getUniformLocation(program, 'u_centerRad');
    const uMotion =
      gl.getUniformLocation(program, 'u_motion[0]') ??
      gl.getUniformLocation(program, 'u_motion');

    gl.uniform4fv(uCenterRad, centerRadData);
    gl.uniform4fv(uMotion, motionData);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let disposed = false;
    let texLoaded = false;
    let texAspect = 16 / 9;
    let isVisible = true;
    let rafId = 0;
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    const startTime = performance.now();

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';
    img.onload = () => {
      if (disposed) return;
      texAspect = img.naturalWidth / Math.max(img.naturalHeight, 1);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      texLoaded = true;
      setCanvasReady(true);
    };
    img.onerror = () => {
      if (!disposed) setImgFailed(true);
    };
    img.src = src;

    const updateSize = () => {
      const rect = wrapper.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(Math.round(rect.width * dpr), 200);
      const h = Math.max(Math.round(rect.height * dpr), 120);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(wrapper);

    const onPointerMove = (e: PointerEvent) => {
      const rect = wrapper.getBoundingClientRect();
      pointerTarget.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerTarget.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    wrapper.addEventListener('pointermove', onPointerMove);
    wrapper.addEventListener('pointerleave', onPointerLeave);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(wrapper);

    const renderFrame = () => {
      if (disposed) return;
      if (texLoaded && isVisible) {
        const elapsed = (performance.now() - startTime) / 1000;
        pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.08;
        pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.08;

        gl.useProgram(program);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.uniform1i(uTex, 0);
        gl.uniform1f(uTime, elapsed);
        gl.uniform1f(uTexAspect, texAspect);
        gl.uniform1f(uViewAspect, canvas.width / Math.max(canvas.height, 1));
        gl.uniform2f(uPointer, pointerCurrent.x, pointerCurrent.y);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      io.disconnect();
      wrapper.removeEventListener('pointermove', onPointerMove);
      wrapper.removeEventListener('pointerleave', onPointerLeave);
      gl.deleteTexture(texture);
      gl.deleteBuffer(posBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [src, zones, reducedMotion]);

  if (imgFailed) {
    return null;
  }

  return (
    <div ref={wrapperRef} className="relative h-full w-full overflow-hidden">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover object-center transition-opacity duration-300 ${
          canvasReady && !reducedMotion ? 'opacity-0' : 'opacity-100'
        }`}
      />
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 ${
            canvasReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
