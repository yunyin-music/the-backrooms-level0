// 后处理管线：HDR 渲染 → Bloom → ACES 色调映射 → 胶片颗粒 / 色散 / 暗角 / 恐惧扭曲

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const FilmGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(1920, 1080) },
    uTerror: { value: 0 },
    uPulse: { value: 0 },
    uFlash: { value: 0 },
    uDead: { value: 0 },
    uFade: { value: 0 },
    uSat: { value: 1.0 },
    uReduceFx: { value: 0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec2 uResolution;
    uniform float uTerror;
    uniform float uPulse;
    uniform float uFlash;
    uniform float uDead;
    uniform float uFade;
    uniform float uSat;
    uniform float uReduceFx;
    varying vec2 vUv;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    void main() {
      vec2 uv = vUv;
      float aspect = uResolution.x / uResolution.y;
      vec2 centered = (uv - 0.5) * vec2(aspect, 1.0);
      float r = length(centered);

      float t2 = uTerror * uTerror;
      float calm = 1.0 - uReduceFx * 0.8;
      float wob = (t2 + uPulse * uPulse * 0.35) * calm;

      // 恐惧时的呼吸式扭曲
      uv.x += (sin(uv.y * 17.0 + uTime * 5.3) * 0.0016 + sin(uv.y * 61.0 + uTime * 19.0) * 0.0007) * wob;
      uv.y += cos(uv.x * 13.0 + uTime * 4.1) * 0.0012 * wob;

      // 偶发的 VHS 水平撕裂
      float band = floor(uv.y * 42.0);
      float tearSeed = floor(uTime * 8.0);
      float tear = step(0.975, hash(vec2(band, tearSeed)));
      uv.x += tear * calm * (hash(vec2(band, tearSeed + 3.0)) - 0.5) * 0.045 * (t2 + uPulse * 0.6);
      uv = clamp(uv, 0.001, 0.999);

      // 径向色散
      float ca = (0.0010 + (uTerror * 0.0060 + uPulse * 0.0022) * (0.35 + 0.65 * calm)) * (0.25 + r * 1.9);
      vec2 dir = normalize(centered + vec2(1e-5));
      vec2 off = dir * ca * vec2(1.0 / aspect, 1.0);
      vec3 col;
      col.r = texture2D(tDiffuse, uv + off).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - off).b;

      // 调色：低饱和、胶片 S 曲线、冷暗部 / 暖高光分离
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      float sat = 0.9 * uSat;
      col = mix(vec3(lum), col, sat);
      float lum2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
      vec3 tint = mix(vec3(0.92, 0.99, 0.96), vec3(1.065, 1.005, 0.9), smoothstep(0.06, 0.72, lum2));
      col *= tint;
      col = clamp(col, 0.0, 1.5);
      vec3 curved = col * col * (3.0 - 2.0 * col);
      col = mix(col, curved, 0.26);
      col = (col - 0.5) * 1.1 + 0.505;
      col = max(col, vec3(0.0));
      col += vec3(0.006, 0.009, 0.004) * (1.0 - smoothstep(0.0, 0.42, lum));

      // 暗角
      float vig = smoothstep(1.10, 0.24, length((uv - 0.5) * vec2(aspect * 0.86, 1.0)));
      float vigAmt = 0.36 + uTerror * 0.26 + uPulse * 0.08;
      col *= mix(1.0, vig, clamp(vigAmt, 0.0, 0.92));

      // 恐惧时视野边缘泛红
      float edge = smoothstep(0.52, 1.14, r) * (uTerror * 0.32 + uPulse * 0.20);
      col += vec3(0.44, 0.018, 0.0) * edge;

      // 胶片颗粒
      float g1 = hash(gl_FragCoord.xy * 0.7 + fract(uTime) * 471.3) - 0.5;
      float g2 = hash(floor(gl_FragCoord.xy * 0.5) + floor(uTime * 24.0) * 17.0) - 0.5;
      col += (g1 * 0.6 + g2 * 0.4) * (0.044 + uTerror * 0.06);

      // 极淡的扫描线
      col *= 1.0 - 0.026 * (0.5 + 0.5 * sin(gl_FragCoord.y * 1.57));

      // 死亡：暗红压暗
      float dl = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(col, vec3(dl * 0.5, 0.008, 0.004), uDead);

      // 闪白
      col = mix(col, vec3(1.0, 0.965, 0.88), clamp(uFlash * (1.0 - 0.6 * uReduceFx), 0.0, 1.0));
      col *= (1.0 - uFade);

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

export class PostFX {
  constructor(renderer, scene, camera) {
    this.renderer = renderer;
    this.composer = new EffectComposer(renderer);
    this.renderPass = new RenderPass(scene, camera);
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(1280, 720), 0.42, 0.62, 0.86);
    this.outputPass = new OutputPass();
    this.gradePass = new ShaderPass(FilmGradeShader);
    this.gradePass.renderToScreen = true;

    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(this.outputPass);
    this.composer.addPass(this.gradePass);

    this.uniforms = this.gradePass.uniforms;
    this.params = {
      time: 0,
      terror: 0,
      pulse: 0,
      flash: 0,
      dead: 0,
      fade: 0,
      sat: 1,
      bloom: 0.5,
      reduceFx: 0,
    };
  }

  setSize(w, h, pixelRatio) {
    this.composer.setPixelRatio(pixelRatio);
    this.composer.setSize(w, h);
    this.uniforms.uResolution.value.set(Math.max(1, Math.floor(w * pixelRatio)), Math.max(1, Math.floor(h * pixelRatio)));
  }

  setBloom(strength) {
    this.bloomPass.strength = strength;
  }

  setBloomEnabled(on) {
    this.bloomPass.enabled = !!on;
  }

  render(dt) {
    const p = this.params;
    const u = this.uniforms;
    u.uTime.value = p.time;
    u.uTerror.value = p.terror;
    u.uPulse.value = p.pulse;
    u.uFlash.value = p.flash;
    u.uDead.value = p.dead;
    u.uFade.value = p.fade;
    u.uSat.value = p.sat;
    u.uReduceFx.value = p.reduceFx;
    this.composer.render(dt);
  }
}
