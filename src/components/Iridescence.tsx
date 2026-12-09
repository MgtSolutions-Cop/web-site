'use client';

import { Renderer, Program, Mesh, Color, Triangle } from 'ogl';
import { useEffect, useRef, type HTMLAttributes } from 'react';
import styles from './Iridescence.module.css';

const vertexShader = `
attribute vec2 uv;
attribute vec2 position;

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragmentShader = `
precision highp float;

uniform float uTime;
uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;
uniform float uBalance;
uniform vec3 uResolution;
uniform vec2 uMouse;
uniform float uAmplitude;
uniform float uSpeed;

varying vec2 vUv;

void main() {
  float mr = min(uResolution.x, uResolution.y);
  vec2 uv = (vUv.xy * 2.0 - 1.0) * uResolution.xy / mr;

  uv += (uMouse - vec2(0.5)) * uAmplitude;

  float d = -uTime * 0.45 * uSpeed;
  float a = 0.0;
  for (float i = 0.0; i < 8.0; ++i) {
    a += cos(i - d - a * uv.x);
    d += sin(uv.y * i + a);
  }
  d += uTime * 0.45 * uSpeed;

  // Ondas líquidas normalizadas entre 0 y 1
  float waveA = cos(uv.x * d + a * 0.5) * 0.5 + 0.5;
  float waveB = sin(uv.y * a - d * 0.5) * 0.5 + 0.5;
  float waveC = cos(a + d) * 0.5 + 0.5;

  // Campo escalar único para evitar colores arcoíris
  float field = waveA * 0.45 + waveB * 0.35 + waveC * 0.20;

  // Transición fluida entre vinotinto (#5c1219) y gris principal (#e1e1e1)
  float mixMask = smoothstep(uBalance - 0.22, uBalance + 0.32, field);
  vec3 col = mix(uColorSecondary, uColorPrimary, mixMask);

  // Profundidad sutil dentro de los pliegues vinotinto
  float deepFold = 1.0 - smoothstep(0.0, uBalance, field);
  col = mix(col, uColorSecondary * 0.62, deepFold * 0.45);

  // Reflejo blanco tipo cristal en las crestas más claras
  float sheen = smoothstep(0.72, 0.96, field * waveC);
  col = mix(col, vec3(1.0), sheen * 0.55);

  gl_FragColor = vec4(col, 1.0);
}
`;

const isValidHex = (color: string): boolean =>
  /^#([A-Fa-f0-9]{3}){1,2}$/.test(color);

const hexToNormalizedRgb = (
  hex: string,
  fallback: [number, number, number]
): [number, number, number] => {
  if (!isValidHex(hex)) return fallback;
  let clean = hex.replace(/^#/, '');
  if (clean.length === 3) {
    clean = clean.split('').map((c) => c + c).join('');
  }
  return [
    parseInt(clean.substring(0, 2), 16) / 255,
    parseInt(clean.substring(2, 4), 16) / 255,
    parseInt(clean.substring(4, 6), 16) / 255,
  ];
};

interface IridescenceProps extends HTMLAttributes<HTMLDivElement> {
  primaryColor?: string;
  secondaryColor?: string;
  /** 0.28 = domina mucho el gris | 0.48 = más protagonismo vinotinto */
  colorBalance?: number;
  speed?: number;
  amplitude?: number;
  mouseReact?: boolean;
}

export default function Iridescence({
  primaryColor = '#e1e1e1',
  secondaryColor = '#5c1219',
  colorBalance = 0.38,
  speed = 0.7,
  amplitude = 0.1,
  mouseReact = true,
  className = '',
  ...rest
}: IridescenceProps) {
  const ctnDom = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const ctn = ctnDom.current;
    if (!ctn) return;

    const renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio, 2) });
    const gl = renderer.gl;
    gl.clearColor(0.882, 0.882, 0.882, 1);

    const primaryRgb = hexToNormalizedRgb(primaryColor, [0.882, 0.882, 0.882]);
    const secondaryRgb = hexToNormalizedRgb(secondaryColor, [0.361, 0.071, 0.098]);

    let program: Program;

    function resize() {
      if (!ctn) return;
      renderer.setSize(ctn.offsetWidth, ctn.offsetHeight);
      if (program) {
        program.uniforms.uResolution.value = new Color(
          gl.canvas.width,
          gl.canvas.height,
          gl.canvas.width / gl.canvas.height
        );
      }
    }

    const geometry = new Triangle(gl);
    program = new Program(gl, {
      vertex: vertexShader,
      fragment: fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uColorPrimary: { value: new Color(...primaryRgb) },
        uColorSecondary: { value: new Color(...secondaryRgb) },
        uBalance: { value: colorBalance },
        uResolution: {
          value: new Color(
            gl.canvas.width || 1,
            gl.canvas.height || 1,
            (gl.canvas.width || 1) / (gl.canvas.height || 1)
          ),
        },
        uMouse: { value: new Float32Array([mousePos.current.x, mousePos.current.y]) },
        uAmplitude: { value: amplitude },
        uSpeed: { value: speed },
      },
    });

    resize();
    window.addEventListener('resize', resize, false);

    const mesh = new Mesh(gl, { geometry, program });
    let animateId: number;

    function update(t: number) {
      animateId = requestAnimationFrame(update);
      program.uniforms.uTime.value = t * 0.001;
      renderer.render({ scene: mesh });
    }
    animateId = requestAnimationFrame(update);
    ctn.appendChild(gl.canvas);

    function handleMouseMove(e: MouseEvent) {
      if (!ctn) return;
      const rect = ctn.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = 1.0 - (e.clientY - rect.top) / rect.height;
      mousePos.current = { x, y };
      program.uniforms.uMouse.value[0] = x;
      program.uniforms.uMouse.value[1] = y;
    }

    if (mouseReact) {
      ctn.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      cancelAnimationFrame(animateId);
      window.removeEventListener('resize', resize);
      if (mouseReact) {
        ctn.removeEventListener('mousemove', handleMouseMove);
      }
      if (ctn.contains(gl.canvas)) {
        ctn.removeChild(gl.canvas);
      }
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [primaryColor, secondaryColor, colorBalance, speed, amplitude, mouseReact]);

  return (
    <div
      ref={ctnDom}
      className={`${styles.iridescenceContainer} ${className}`}
      {...rest}
    />
  );
}