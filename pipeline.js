/* How a frame gets to the screen.
   moving: the scene is drawn once at a resolution the device can keep up with, then upscaled to the native canvas
   still:  up to 16 slightly shifted full-resolution frames are averaged, which removes stair-steps completely, then drawing stops
   Colours are stored compressed ("squashed") so that very bright pixels are smoothed as well as dark ones. */
import * as THREE from 'three';
import { SQ } from './materials.js';
const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); tri.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), HF = THREE.HalfFloatType;
const pass = (fs, uniforms, o = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false, ...o });
const target = (w, h, o = {}) => new THREE.WebGLRenderTarget(Math.max(2, w | 0), Math.max(2, h | 0), { type: HF, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, ...o });
export class Pipeline {
  constructor(renderer, scene, camera, o) {
    Object.assign(this, { r: renderer, scene, camera, o }); this.ratio = o.ratio; this.samples = o.samples; this.k = 0; this.spp = 16;
    this.quad = new THREE.Mesh(tri, null); this.quad.frustumCulled = false; this.qs = new THREE.Scene(); this.qs.add(this.quad);
    const V2 = () => ({ value: new THREE.Vector2() }), T = () => ({ value: null });
    this.u = { fade: { value: 0 }, contrast: { value: 1.1 }, cool: { value: new THREE.Vector3(1, 1, 1) }, warm: { value: new THREE.Vector3(1, 1, 1) }, vig: { value: .6 }, sat: { value: 1 }, exposure: { value: 1 }, bloomK: { value: .3 } };
    this.pre = pass(`varying vec2 u;uniform sampler2D t;uniform vec2 px;${SQ}vec3 p(vec2 o){vec3 c=usq(texture2D(t,u+o*px).rgb);float m=max(c.r,max(c.g,c.b));c*=smoothstep(.85,1.7,m);return min(c,vec3(14.));}void main(){vec3 s=vec3(0.);for(int y=0;y<3;y++)for(int x=0;x<3;x++)s+=p(vec2(float(x)-1.,float(y)-1.)*.66);gl_FragColor=vec4(s/9.,1.);}`, { t: T(), px: V2() });
    this.down = pass('varying vec2 u;uniform sampler2D t;uniform vec2 px;void main(){vec3 s=texture2D(t,u).rgb*4.;s+=texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+vec2(px.x,-px.y)).rgb+texture2D(t,u-vec2(px.x,-px.y)).rgb;gl_FragColor=vec4(s/8.,1.);}', { t: T(), px: V2() });
    this.up = pass('varying vec2 u;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 s=texture2D(t,u+vec2(-px.x*2.,0.)).rgb+texture2D(t,u+vec2(0.,px.y*2.)).rgb+texture2D(t,u+vec2(px.x*2.,0.)).rgb+texture2D(t,u+vec2(0.,-px.y*2.)).rgb;s+=2.*(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+vec2(px.x,-px.y)).rgb+texture2D(t,u-vec2(px.x,-px.y)).rgb);gl_FragColor=vec4(texture2D(b,u).rgb+s/12.*k,1.);}', { t: T(), b: T(), px: V2(), k: { value: 1 } });
    const look = `varying vec2 u;uniform sampler2D t,b;uniform vec2 sz,res;uniform float fade,contrast,vig,sat,exposure,bloomK,alpha,grain,seed,sharp;uniform vec3 cool,warm;${SQ}
    vec3 fit(vec3 v){vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return a/b;}
    vec3 aces(vec3 c){c*=exposure/.6;c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=fit(c);c=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c;return clamp(c,0.,1.);}
    vec3 enc(vec3 c){return mix(1.055*pow(max(c,vec3(1e-6)),vec3(1./2.4))-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308))));}
    vec3 get(){if(sharp<.5)return texture2D(t,u).rgb; // cubic upscale keeps edges tighter than the browser's own scaling
     vec2 p=u*sz,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2;vec2 a=(c-1.)/sz,m=(c+w2/w)/sz,d=(c+2.)/sz;
     vec3 s=texture2D(t,vec2(m.x,a.y)).rgb*w.x*w0.y+texture2D(t,vec2(a.x,m.y)).rgb*w0.x*w.y+texture2D(t,m).rgb*w.x*w.y+texture2D(t,vec2(d.x,m.y)).rgb*w3.x*w.y+texture2D(t,vec2(m.x,d.y)).rgb*w.x*w3.y;float g=w.x*w0.y+w0.x*w.y+w.x*w.y+w3.x*w.y+w.x*w3.y;return clamp(s/g,0.,.985);}
    float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    void main(){vec3 c=usq(get())+texture2D(b,u).rgb*bloomK;c=enc(aces(c));float l=dot(c,vec3(.2126,.7152,.0722));c*=mix(cool,warm,smoothstep(.05,.75,l));c=mix(vec3(l),c,sat);vec3 s=c*c*(3.-2.*c);c=mix(c,s,(contrast-1.)*3.);
     float rk=smoothstep(.22,.62,c.r-max(c.g*1.05,c.b));c.g=mix(c.g,min(c.g,c.b*1.05+.015),rk);vec2 d=u-.5;float a=res.x/res.y;c*=1.-smoothstep(.18,.95,length(d*vec2(min(a,1.6)/1.6,1.))*1.25)*vig;c+=(h(gl_FragCoord.xy+seed)-.5)*grain*(1.-.6*l);gl_FragColor=vec4(c*(1.-fade),alpha);}`;
    const lu = () => ({ ...this.u, t: T(), b: T(), sz: V2(), res: V2(), alpha: { value: 1 }, grain: { value: .018 }, seed: { value: 0 }, sharp: { value: 1 } });
    this.look = pass(look, lu()); this.add = pass(look, lu(), { transparent: true, blending: THREE.NormalBlending }); this.add.uniforms.grain.value = 0; this.add.uniforms.sharp.value = 0;
    this.copy = pass('varying vec2 u;uniform sampler2D t;uniform float seed;float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}void main(){vec3 c=texture2D(t,u).rgb;gl_FragColor=vec4(c+(h(gl_FragCoord.xy+seed)-.5)*.018*(1.-.6*c.g),1.);}', { t: T(), seed: { value: 0 } });
    this.bl = [];
  }
  size(w, h, dpr) {
    this.w = w; this.h = h; this.native = Math.max(1, Math.min(dpr, this.o.cap)); this.W = Math.round(w * this.native); this.H = Math.round(h * this.native); this.r.setPixelRatio(1); this.r.setSize(this.W, this.H, false); this.free(); this.ratio = Math.min(this.ratio, this.native); this.motionSize();
    const s = 270 / Math.min(w, h); let a = w * s, b = h * s; this.bl.forEach(t => t.dispose()); this.bl = []; for (let i = 0; i < 5; i++) { this.bl.push([target(a, b), target(a, b)]); a /= 2; b /= 2; } this.bl = this.bl.map(p => Object.assign(p, { dispose() { p[0].dispose(); p[1].dispose(); } }));
  }
  motionSize() { const w = Math.round(this.w * this.ratio), h = Math.round(this.h * this.ratio); if (this.mt && this.mt.width === w && this.mt.height === h && this.mt.samples === this.samples) return; this.mt?.dispose(); this.mt = target(w, h, { depthBuffer: true, samples: this.samples }); }
  free() { this.st?.dispose(); this.ac?.dispose(); this.st = this.ac = null; this.k = 0; }
  full(m, t) { this.quad.material = m; this.r.setRenderTarget(t || null); this.r.render(this.qs, flat); }
  offset(jx, jy) { const y = this.o.shift(); this.camera.setViewOffset(this.w, this.h, jx, y * this.h + jy, this.w, this.h); }
  bloom(src) {
    const L = this.bl, set = (m, t, w, h) => { m.uniforms.t.value = t; m.uniforms.px.value.set(1 / w, 1 / h); }; const g = L[0][0]; set(this.pre, src.texture, g.width, g.height); this.full(this.pre, g);
    for (let i = 1; i < 5; i++) { const s = L[i - 1][0]; set(this.down, s.texture, s.width, s.height); this.full(this.down, L[i][0]); }
    for (let i = 3; i >= 0; i--) { const s = i === 3 ? L[4][0] : L[i + 1][1]; set(this.up, s.texture, s.width * 2, s.height * 2); this.up.uniforms.b.value = L[i][0].texture; this.up.uniforms.k.value = .92; this.full(this.up, L[i][1]); } this.bloomTex = L[0][1].texture;
  }
  prep(m, src) { const q = m.uniforms; q.t.value = src.texture; q.b.value = this.bloomTex; q.sz.value.set(src.width, src.height); q.res.value.set(this.W, this.H); }
  moving(seed) { // one frame, live
    this.k = 0; this.motionSize(); this.offset(0, 0); this.r.setRenderTarget(this.mt); this.r.clear(); this.r.render(this.scene, this.camera); this.bloom(this.mt); this.prep(this.look, this.mt); this.look.uniforms.seed.value = seed; this.look.uniforms.sharp.value = this.ratio < this.native ? 1 : 0; this.full(this.look, null);
  }
  still() { // add one more sample; returns true once the picture is finished
    if (this.k >= this.spp) return true; if (!this.st) { this.st = target(this.W, this.H, { depthBuffer: true, samples: 0 }); this.ac = target(this.W, this.H); }
    const hal = (i, b) => { let f = 1, r = 0; while (i) { f /= b; r += f * (i % b); i = i / b | 0; } return r; }, i = this.k + 1; this.o.sample(this.k); this.offset((hal(i, 2) - .5) / this.native, (hal(i, 3) - .5) / this.native);
    this.r.setRenderTarget(this.st); this.r.clear(); this.r.render(this.scene, this.camera); if (this.k === 0) this.bloom(this.st); this.prep(this.add, this.st); this.add.uniforms.alpha.value = 1 / (this.k + 1); const ac = this.r.autoClear; this.r.autoClear = false; this.full(this.add, this.ac); this.r.autoClear = ac; this.k++;
    if (this.k >= 4) { this.copy.uniforms.t.value = this.ac.texture; this.full(this.copy, null); } if (this.k >= this.spp) this.offset(0, 0); return this.k >= this.spp;
  }
}
/* Picks the moving-picture resolution from measured frame times. It ignores one-off stalls, and it climbs back up. */
export class Governor {
  constructor(p, o) { Object.assign(this, { p, ...o }); this.t = []; this.skip = 30; this.cap = o.max; this.until = 0; this.wait = 12000; this.level = 0; this.bad = 0; this.lv = 0; this.fps = 0; }
  settle(n = 20) { this.skip = Math.max(this.skip, n); this.t.length = 0; }
  frame(ms, now) {
    if (ms > 250) return; if (this.skip-- > 0) return; this.t.push(ms); if (this.t.length < 24) return; const s = [...this.t].sort((a, b) => a - b), m = s[12]; this.fps = 1000 / m; this.t.length = 0; if (this.hold && m < 30) return; /* changing resolution costs a moment, so not while the cloth is in hand unless it is really slow */ const r = this.p.ratio, top = Math.min(this.max, this.p.native);
    if (m > 23) {
      if (r > this.min * 1.01) { this.cap = r * .97; this.until = now + this.wait; this.wait = Math.min(this.wait * 2, 120000); this.p.ratio = Math.max(this.min, r * (m > 40 ? .7 : .84)); this.settle(8); }
      else if (m > 27 && ++this.bad > 2 && this.level < 3) { this.bad = 0; this.lv = now; this.onLevel(++this.level); this.settle(12); } // lowest resolution is still slow for a while: drop an effect
    } else { this.bad = 0; if (m < 18.6) {
      if (this.level && now - this.lv > 6000) { this.lv = now; this.onLevel(--this.level); this.settle(12); } // effects come back first
      else if (r < top) { if (now > this.until) this.cap = this.max; const n = Math.min(r * 1.13, top); if (n <= this.cap * 1.001) { this.p.ratio = n; this.settle(8); } } } }
  }
}
