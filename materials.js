/* Materials and shaders */
import * as THREE from 'three';
/* bright values are folded into 0..1 before edges are smoothed, and unfolded in pipeline.js */
export const SQ = 'vec3 sq(vec3 c){c=max(c,vec3(0.));return c/(1.+max(c.r,max(c.g,c.b)));}vec3 usq(vec3 c){float m=max(c.r,max(c.g,c.b));return c/max(1.-m,.015);}';
THREE.ShaderChunk.colorspace_fragment = 'gl_FragColor=linearToOutputTexel(gl_FragColor);gl_FragColor.rgb=max(gl_FragColor.rgb,vec3(0.));gl_FragColor.rgb/=1.+max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));';
/* tileable noise, drawn once into a small texture: far cheaper than computing it per pixel, and it cannot shimmer in the distance */
export const noiseTex = { value: null };
export function bakeNoise(renderer) {
  const rt = new THREE.WebGLRenderTarget(512, 512, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: 4 });
  const m = new THREE.ShaderMaterial({ depthTest: false, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 u;float h(vec2 p,float s){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)+s);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float v(vec2 p,float n,float s){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(mod(i,n),s),h(mod(i+vec2(1,0),n),s),f.x),mix(h(mod(i+vec2(0,1),n),s),h(mod(i+vec2(1,1),n),s),f.x),f.y);}
  float fb(float s){float a=.5,r=0.,n=8.;for(int i=0;i<5;i++){r+=a*v(u*n,n,s+float(i)*.37);a*=.5;n*=2.;}return r;}void main(){gl_FragColor=vec4(fb(.1),v(u*64.,64.,.7),fb(.53),1.);}` });
  const s = new THREE.Scene(), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; s.add(q); renderer.setRenderTarget(rt); renderer.render(s, new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)); renderer.setRenderTarget(null); q.geometry.dispose(); m.dispose(); return noiseTex.value = rt.texture;
}
const NT = 'uniform sampler2D nT;float F(vec2 p){return texture2D(nT,p*.125).r;}float F2(vec2 p){return texture2D(nT,p*.125).b;}float N(vec2 p){return texture2D(nT,p*.015625).g;}';
const noise = `
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
`;
export const glsl = { noise, NT };
const ALL = { v: '', f: '' };
/* baked shadowing (attribute aAO) dims reflections as well as ambient light, which seats every part into its neighbours */
function ao(s) {
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aAO;varying float vAO;varying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\nvAO=aAO.r;vW=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vAO;varying vec3 vW;' + noise).replace('#include <aomap_fragment>', `
  float aoD=vAO*mix(.55,1.,smoothstep(.0,.55,vW.y)),nvA=saturate(dot(geometryNormal,geometryViewDir));reflectedLight.indirectDiffuse*=aoD;
  float aoS=saturate(pow(nvA+aoD,exp2(-16.*material.roughness-1.))-1.+aoD);reflectedLight.indirectSpecular*=aoS;reflectedLight.directSpecular=min(reflectedLight.directSpecular*smoothstep(0.,.5,vAO),vec3(2.5));
  #ifdef USE_CLEARCOAT
  clearcoatSpecularIndirect*=saturate(pow(nvA+aoD,.5)-1.+aoD);clearcoatSpecularDirect=min(clearcoatSpecularDirect,vec3(4.));
  #endif`);
}
export function aoPatch(m) { m.onBeforeCompile = ao; m.customProgramCacheKey = () => 'ao'; return m; }

const pu = { colA: { value: new THREE.Color() }, colB: { value: new THREE.Color() }, flA: { value: new THREE.Color() }, flB: { value: new THREE.Color() }, finA: { value: new THREE.Vector4(.5, .4, 1, .03) }, finB: { value: new THREE.Vector4(.5, .4, 1, .03) }, wipe: { value: 9 }, pale: { value: 1 } };
export function paintMaterial(U, grille) {
  const m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: .5, roughness: .4, clearcoat: 1, clearcoatRoughness: .03 }); m.userData.u = pu;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, pu); ao(s);
    let f = s.fragmentShader; f = f.replace('varying vec3 vW;', 'varying vec3 vW;' + 'uniform vec3 colA,colB,flA,flB;uniform vec4 finA,finB;uniform float wipe,pale;vec4 fin;float wf;');
    f = f.replace('#include <color_fragment>', '#include <color_fragment>\nwf=0.;if(wipe<8.)wf=smoothstep(wipe-.05,wipe+.05,vW.x+.12*sin(vW.y*5.)+.05*vn(vW*14.));fin=mix(finB,finA,wf);');
    f = f.replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nroughnessFactor=fin.y;metalnessFactor=fin.x;');
    f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
    ${grille ? `{float per=.0128,q=vW.z/per,fw=fwidth(q),k=1.-smoothstep(.20,.48,fw);float a=q*6.28318;vec3 tz=normalize((viewMatrix*vec4(0.,0.,1.,0.)).xyz);normal=normalize(normal+tz*sin(a)*.75*k*-1.);clearcoatNormalG=normal;ribK=mix(.72,.40+.6*smoothstep(-.9,.6,cos(a)),k);}` : ''}
    float px=length(fwidth(vW))*620.;if(px<2.6)normal=normalize(normal+(h33(floor(vW*620.))-.5)*.16*fin.x*(1.-smoothstep(.5,2.6,px)));
    float nv=saturate(dot(normal,normalize(vViewPosition)));float fl=pow(1.-nv,1.35);diffuseColor.rgb=mix(mix(colB,colA,wf),mix(flB,flA,wf),saturate(fl*1.25)*.92);diffuseColor.rgb*=mix(1.,pale,smoothstep(.2,.45,dot(diffuseColor.rgb,vec3(.3333))));`);
    if (grille) f = f.replace('void main() {', 'vec3 clearcoatNormalG;float ribK=1.;\nvoid main() {').replace('#include <clearcoat_normal_fragment_begin>', 'vec3 clearcoatNormal=clearcoatNormalG;').replace('float aoD=vAO*', 'float aoD=ribK*vAO*');
    f = f.replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat=fin.z;material.clearcoatRoughness=clamp(fin.w,.02,1.);');
    f = f.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{float e=1.-abs(wf-.5)*2.;totalEmissiveRadiance+=mix(colB,vec3(1.),.45)*pow(e,3.)*1.6*step(wipe,8.);}');
    s.fragmentShader = f;
  }; m.customProgramCacheKey = () => 'paint' + !!grille; return m;
}
/* Fine repeating detail (grille ribs, slots, honeycomb, tyre blocks) is drawn by formula: crisp at any distance, no pictures to download.
   Each pattern returns .x = how open the surface is at this point (0..1) and .yzw = which way the edge leans. */
const PAT = {
  ribs: `float per=.0092,q=vW.z/per,fw=fwidth(q),k=1.-smoothstep(.18,.5,fw),a=q*6.28318;up*=smoothstep(.796,.806,vW.y);k*=up;lean=vec3(0.,0.,-sin(a)*.6*k);dk=mix(1.,.30+.70*smoothstep(-.8,.7,cos(a)),k)*mix(.45,1.,up);`,
  mesh: `vec2 q=vec2(abs(vW.z),vW.y-.013)/vec2(.0747,.0432);q.x*=1.1547;vec2 s=vec2(1.7320508,1.),a=mod(q,s)-s*.5,b=mod(q-s*.5,s)-s*.5,g=dot(a,a)<dot(b,b)?a:b;vec2 h=abs(g);float d=.5-max(dot(h,vec2(.8660254,.5)),h.y),px=length(fwidth(q))*.55;float on=smoothstep(.07-px,.07+px,d),sf=on*(1.-smoothstep(-.10-px,-.10+px,g.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055),sf);lean=vec3(0.,sf*.7,0.);dk=1.-.93*on*(1.-sf);`,
  slot: `float r=(vW.y-.545)/.0205,ro=floor(r),w=fwidth(r);float sh=abs(fract(r)-.5)*.0205,ln=(abs(vW.z)+ro*.037)/.105,e=abs(fract(ln)-.5)*.105;float px=max(fwidth(vW.y),fwidth(vW.z))*.75;float on=(1.-smoothstep(.0021-px,.0021+px,sh))*(1.-smoothstep(.046-px,.046+px,e))*min(1.,.0021/px);on*=step(.27,abs(vW.z));lean=vec3(0.,sign(fract(r)-.5)*on*.5,0.);dk=1.-.86*on;`,
  hex: `vec2 t=abs(vW.z)>.63?vec2(.80,.60):vec2(0.,1.);vec2 q=vec2(vW.x*t.x+abs(vW.z)*t.y,vW.y)/HX;q.x*=1.1547;vec2 s=vec2(1.7320508,1.),a=mod(q,s)-s*.5,b=mod(q-s*.5,s)-s*.5,g=dot(a,a)<dot(b,b)?a:b;vec2 h=abs(g);float d=.5-max(dot(h,vec2(.8660254,.5)),h.y),px=length(fwidth(q))*.55;float on=smoothstep(BW-px,BW+px,d);on=mix(on,.62,smoothstep(.25,.8,px));float ed=(1.-smoothstep(BW,BW+.16+px,d))*on;lean=vec3(0.,-sign(g.y)*ed*.8,0.);dk=on;`,
  tyre: `vec2 p=vec2(vW.x-(vW.x>1.375?2.75:0.),vW.y-.372);float r=length(p),an=atan(p.y,p.x)*11.459;float px=fwidth(r)/.0092;float blk=abs(fract(an)-.5),bw=.09,aw=min(.4,.0092*px*32.);float sh=smoothstep(.3455,.349,r);float cut=(1.-smoothstep(bw-aw,bw+aw,blk))*sh;dk=1.-.75*cut;float k=1.-smoothstep(.15,.5,fwidth(r)/.0045);lean=vec3(0.,0.,0.)+normalize(vec3(p,0.)+1e-5)*(.35*k*sin((r-.262)/.0045*6.28318)*(smoothstep(.322,.326,r)*(1.-smoothstep(.338,.341,r))));`
};
export function patternMaterial(kind, o, phys, d = {}) {
  const m = new THREE[phys ? 'MeshPhysicalMaterial' : 'MeshStandardMaterial'](o); m.onBeforeCompile = s => { ao(s); let p = PAT[kind]; for (const k in d) p = p.replaceAll(k, d[k]);
    s.fragmentShader = s.fragmentShader.replace('void main() {', 'float dk=1.;\nvoid main() {').replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n{vec3 lean=vec3(0.);float up=1.;${p}\nnormal=normalize(normal+(viewMatrix*vec4(lean,0.)).xyz);}`)
      .replace('float aoD=vAO*', `${d.glow ? 'diffuseColor.rgb*=dk;' : ''}float aoD=dk*vAO*`).replace('reflectedLight.directSpecular=min(', 'reflectedLight.directDiffuse*=dk;reflectedLight.directSpecular=min(dk*'); }; m.customProgramCacheKey = () => 'pat' + kind + JSON.stringify(d); return m;
}
/* privacy glass: black, polished and opaque, so the cabin never shows */
export function tintMaterial() { const m = aoPatch(new THREE.MeshPhysicalMaterial({ color: 0x010203, roughness: .03, metalness: 0, ior: 1.42, envMapIntensity: .8 })); m.onBeforeCompile = s => { ao(s); s.fragmentShader = s.fragmentShader.replace('smoothstep(0.,.5,vAO),vec3(2.5))', 'smoothstep(0.,.5,vAO),vec3(.45))'); }; m.customProgramCacheKey = () => 'tint'; return m; }
/* clear lamp covers: reflections keep full strength while the pane itself barely tints what is behind it */
export function glassMaterial(tint) {
  const m = new THREE.MeshPhysicalMaterial({ color: 0x050708, roughness: .025, metalness: 0, transparent: true, depthWrite: false, opacity: tint, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor, ior: 1.52, specularIntensity: 1 });
  m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'gl_FragColor=vec4(outgoingLight,saturate(opacity+(1.-opacity)*pow(1.-saturate(dot(geometryNormal,geometryViewDir)),4.)*.7));'); }; m.customProgramCacheKey = () => 'glass'; return m;
}
/* lamps: clear lens when off, light that runs outwards from the centre when they wake */
export function lampMaterial(U, kind) {
  const front = kind !== 'rear', m = new THREE.MeshPhysicalMaterial({ color: front ? 0xb9c0c6 : 0x8e0710, roughness: .22, metalness: front ? .25 : 0, clearcoat: 1, clearcoatRoughness: .04 });
  m.onBeforeCompile = s => {
    ao(s); s.uniforms.uK = kind === 'led' ? U.head : front ? U.drl : U.tail; s.uniforms.uSw = U.sweep; s.uniforms.uH = U.head; s.uniforms.uM = U.mode; s.fragmentShader = s.fragmentShader.replace('varying vec3 vW;', 'varying vec3 vW;uniform float uK,uSw,uH,uM;').replace('#include <emissivemap_fragment>', `
    {float d=(abs(vW.z)+max(0.,.95-vW.y)*${front ? '.9' : '.6'})/1.35;float on=smoothstep(d-.02,d+.05,uSw*1.25);float ed=smoothstep(.0,.35,saturate(dot(normalize(vNormal),normalize(vViewPosition))));
    totalEmissiveRadiance+=${front ? 'vec3(.90,1.,1.17)*' + (kind === 'led' ? '7.' : '(3.3+1.6*uH)') : 'vec3(1.,.0,.012)*1.9'}*uK*on*mix(.6,1.,ed)*(abs(uM-1.)<.5?.5:1.);}`);
  }; m.customProgramCacheKey = () => 'lamp' + kind; return m;
}
/* cloth: the simulated grid is smoothed on the GPU with cubic B-splines */
export function clothMaterial(U, tex, nx, nz, lx, lz) {
  const u = { cT: { value: tex }, gone: { value: 0 }, time: U.time, nT: noiseTex }; const v = `
  uniform highp sampler2D cT;varying vec2 cU;varying vec3 vW;
  vec4 bw(float t){float a=1.-t;return vec4(a*a*a,3.*t*t*t-6.*t*t+4.,-3.*t*t*t+3.*t*t+3.*t+1.,t*t*t)/6.;}
  vec4 bd(float t){float a=1.-t;return vec4(-a*a,3.*t*t-4.*t,-3.*t*t+2.*t+1.,t*t)*.5;}
  void clothAt(vec2 g,out vec3 p,out vec3 du,out vec3 dv){ivec2 i=ivec2(floor(g));vec2 f=g-vec2(i);vec4 a=bw(f.x),b=bw(f.y),da=bd(f.x),db=bd(f.y);p=du=dv=vec3(0.);for(int y=0;y<4;y++)for(int x=0;x<4;x++){vec3 q=texelFetch(cT,clamp(i+ivec2(x-1,y-1),ivec2(0),ivec2(${nz - 1},${nx - 1})),0).xyz;p+=q*a[x]*b[y];du+=q*da[x]*b[y];dv+=q*a[x]*db[y];}}`;
  const pos = `vec2 g=vec2(uv.x*${(nz - 1).toFixed(1)},(1.-uv.y)*${(nx - 1).toFixed(1)});vec3 cP,cA,cB;clothAt(g,cP,cA,cB);cU=vec2(uv.x*${lz.toFixed(2)},uv.y*${lx.toFixed(2)});`;
  const patchV = s => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + v); };
  const mat = new THREE.MeshPhysicalMaterial({ color: 0x3e4044, roughness: .40, metalness: .0, side: THREE.DoubleSide, sheen: 1, sheenRoughness: .38, sheenColor: new THREE.Color(.26, .27, .30), specularIntensity: .9, envMapIntensity: 1.25 }); mat.userData.u = u; mat.defines = { ...mat.defines, USE_UV: '' };
  mat.onBeforeCompile = s => {
    patchV(s); s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', pos + 'vec3 objectNormal=normalize(cross(cA,cB));').replace('#include <begin_vertex>', 'vec3 transformed=cP;vW=cP;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 cU;varying vec3 vW;uniform float gone,time;' + noise + NT).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(gone>0.&&h31(floor(gl_FragCoord.xyz))<gone)discard;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      {vec2 q=cU*vec2(2.1,1.3);float d1=F(q*2.),w=1.-smoothstep(.0008,.004,length(fwidth(cU)));float bump=d1*.011+F2(q.yx*7.)*.0022+w*.00022*(sin(cU.x*5200.)*sin(cU.y*5200.));
      vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1)*faceDirection;vec3 gr=sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2);normal=normalize(abs(det)*normal-gr);}`)
      .replace('#include <aomap_fragment>', 'float fo=smoothstep(-.02,.35,vW.y);reflectedLight.indirectDiffuse*=mix(.35,1.,fo);reflectedLight.indirectSpecular*=mix(.3,1.,fo);reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(1.6));');
  }; mat.customProgramCacheKey = () => 'cloth';
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); depth.onBeforeCompile = s => { patchV(s); s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', pos + 'vec3 transformed=cP;vW=cP;'); }; depth.defines = { USE_UV: '' }; depth.side = THREE.DoubleSide; return { mat, depth };
}
/* Scenery. One photographed place: a sharp strip for the skyline, a soft HDR sky around it, and the paving seen from above.
   The view is projected onto a round wall and floor centred where the photographer stood, so the plaza, railing and skyline meet without a seam. */
const backdrop = `
uniform sampler2D bgHDR,band,high;uniform vec2 bandV;uniform float bgGain,bgRot,bgMax,highK;
const vec3 TRI=vec3(1.45,1.62,0.);const float WALL=30.;
vec2 eq(vec3 d){return vec2(atan(d.z,d.x)/6.2831853+.5,.5-asin(clamp(d.y,-1.,1.))/3.14159265);}
vec4 dq(vec2 p){vec4 g=vec4(dFdx(p),dFdy(p));g.xz-=floor(g.xz+.5);return g;}
vec3 lightAt(vec2 p,vec4 g){return textureGrad(bgHDR,vec2(p.x,1.-p.y),g.xy,g.zw).rgb;}
vec3 bg(vec3 d){vec2 p=eq(d);vec4 g=dq(p);vec3 h=lightAt(p,g);if(highK>.5){float q=(p.y-28./180.)*180./48.;vec3 c=textureGrad(high,vec2(p.x-bgRot,1.-q),g.xy*vec2(1.,3.75),g.zw*vec2(1.,3.75)).rgb;c=c*.6/(1.-min(c,vec3(.985)));h=mix(h,c,smoothstep(0.,.2,q)*(1.-smoothstep(.96,.995,q)));}
 float k=1./(bandV.y-bandV.x),w=(p.y-bandV.x)*k;
 vec3 s=textureGrad(band,vec2(p.x-bgRot,1.-w),g.xy*vec2(1.,k),g.zw*vec2(1.,k)).rgb;s=s*.6/(1.-min(s,vec3(.985)));h=mix(h,s,smoothstep(0.,.10,w)*(1.-smoothstep(.985,1.,w)));return min(h,vec3(bgMax))*bgGain;}
vec3 dome(vec3 v){vec2 c=cameraPosition.xz-TRI.xz;float a=max(dot(v.xz,v.xz),1e-5),b=dot(c,v.xz),t=(-b+sqrt(max(b*b-a*(dot(c,c)-WALL*WALL),0.)))/a;return normalize(cameraPosition+v*t-TRI);}`;
const bgU = U => ({ bgHDR: U.bgHDR, band: U.band, high: U.high, highK: U.highK, bandV: U.bandV, bgGain: U.bgGain, bgMax: U.bgMax, bgRot: U.bgRot });
export function skyMaterial(U) { return new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: true, uniforms: bgU(U), vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p;}', fragmentShader: 'varying vec3 d;' + SQ + backdrop + 'void main(){gl_FragColor=vec4(sq(bg(dome(normalize(d)))),1.);}' }); }
export function groundMaterial(U) {
  return new THREE.ShaderMaterial({
    lights: true, uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.lights, {}]), onBeforeCompile(s) { Object.assign(s.uniforms, bgU(U), { mode: U.mode, lit: U.lit, head: U.head, tail: U.tail, drlK: U.drl, refl: U.refl, reflM: U.reflM, reflK: U.reflK, contact: U.contact, plaza: U.plaza, plazaFar: U.plazaFar, farV: U.farV, shade: U.shade, time: U.time, nT: noiseTex, frame: U.frame }); },
    vertexShader: `#include <common>\n#include <shadowmap_pars_vertex>\nvarying vec3 w;varying vec4 rP;uniform mat4 reflM;void main(){#include <beginnormal_vertex>\n#include <defaultnormal_vertex>\n#include <begin_vertex>\n#include <project_vertex>\n#include <worldpos_vertex>\n#include <shadowmap_vertex>\nw=worldPosition.xyz;rP=reflM*worldPosition;}`.replace('#include <worldpos_vertex>', 'vec4 worldPosition=modelMatrix*vec4(transformed,1.);').replace('void main(){', 'void main(){\n'),
    fragmentShader: `#include <common>\n#include <packing>\n#include <lights_pars_begin>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>
    varying vec3 w;varying vec4 rP;uniform sampler2D refl,contact,plaza,plazaFar;uniform vec2 farV;uniform float mode,lit,head,tail,drlK,reflK,time;uniform vec3 shade;uniform float frame;${SQ}${NT}${backdrop}
    float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
    vec3 mirrorAt(vec2 n,float lod){vec2 q=rP.xy/rP.w;vec3 s=vec3(0.);float a=fract(52.9829189*fract(dot(gl_FragCoord.xy+frame*5.588238,vec2(.06711056,.00583715))))*6.283;for(int i=0;i<4;i++){float r=sqrt((float(i)+.5)/4.),t=float(i)*2.4+a;s+=usq(textureLod(refl,q+n+vec2(cos(t),sin(t)*1.6)*r*.0042*lod,lod).rgb);}return min(s/4.,vec3(mode>2.5?3.:9.));}
    float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,e=b-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.));}
    void main(){
     vec2 c=w.xz-vec2(1.45,0.);float r=length(c);vec3 V=normalize(cameraPosition-w);float nv=max(V.y,.0),fr=pow(1.-nv,5.);
     vec2 cu=(w.xz-vec2(1.42,0.))/vec2(7.2,4.2)+.5;float co=1.;if(all(greaterThan(cu,vec2(0.)))&&all(lessThan(cu,vec2(1.)))){float e=min(min(cu.x,1.-cu.x),min(cu.y,1.-cu.y));co=mix(1.,texture2D(contact,vec2(cu.x,cu.y)).r,smoothstep(0.,.12,e));}
     float sh=getShadowMask();vec3 col;
     if(mode<.5){ // polished concrete
      float n=F2(w.xz*.55+1.10),n2=F(w.xz*5.+4.38),n3=N(w.xz*90.+2.19);vec2 j=abs(fract(w.xz/3.9+.25)-.5);float jw=fwidth(w.x)/3.9+.0006;float jt=smoothstep(.5-jw*2.2,.5-jw*.6,max(j.x,j.y))*(1.-smoothstep(12.,30.,r));
      vec3 alb=vec3(.092,.093,.096)*(.55+.75*n+.28*n2+.06*n3);alb*=1.-.42*jt;
      vec3 k0=vec3(2.5,2.45,2.35)*(exp(-r*r/8.5)*.95+.012)*mix(.30,1.,sh),k1=vec3(1.95,1.9,1.82)*(exp(-r*r/24.)+.09)*mix(.55,1.,sh);
      vec3 L=mix(k0,k1,lit);L+=vec3(1.5,1.2,.85)*mix(.015,.22,lit)*smoothstep(6.,31.,w.x);L+=vec3(.55,.68,.9)*lit*.35*smoothstep(4.,11.,abs(w.z));col=alb*L*co*co;
      float rough=.55+.9*n*n2;float lod=mix(1.0,3.6,saturate(rough));vec3 m=mirrorAt((n2-.5)*vec2(.004,.010),lod);col+=m*(.085+.72*fr)*mix(.75,1.15,n)*(1.-.7*jt)*mix(.55,1.,co)*reflK;
      col*=1.-smoothstep(24.,60.,r)*.7;
     }else{ // the photographed plaza: texture of the stone times the light falling on it
      vec3 q=w-TRI,d=normalize(q);float R=length(q.xz);vec2 p=eq(d);vec4 gd=dq(p);float a=-bgRot*6.2831853;vec2 s=mat2(cos(a),sin(a),-sin(a),cos(a))*q.xz;
      float kf=1./(farV.y-farV.x);vec3 tex=mix(texture2D(plaza,vec2(s.x,-s.y)/12.8+.5).rgb,textureGrad(plazaFar,vec2(p.x-bgRot,1.-(p.y-farV.x)*kf),gd.xy*vec2(1.,kf),gd.zw*vec2(1.,kf)).rgb,smoothstep(4.9,6.1,R))*2.5;
      vec3 lum=lightAt(p,gd)*bgGain;float fw=length(fwidth(w.xz)),near=1.-smoothstep(.003,.03,fw),g=N(w.xz*150.+1.1),g2=N(w.xz*420.+5.5),g3=N(w.xz*46.+3.3),mid=1.-smoothstep(.012,.07,fw);
      tex*=1.+near*((g-.5)*.42+(g2-.5)*.34)+mid*((g3-.5)*.20+(F(w.xz*5.+2.7)-.47)*.38);float stone=dot(tex,vec3(.333));vec3 far=vec3(0.);float fm=smoothstep(21.,28.,R);if(fm>0.)far=bg(d);
      col=tex*lum*mix(shade,vec3(1.),sh)*mix(.16,1.,co);
      if(mode>1.5){
       float wet=mode>2.5?1.:.35,pud=smoothstep(.47,.62,F2(w.xz*.21+7.02)+.16*(.95-stone))*wet;
       if(mode>2.5){float fx=-w.x-.75,hd=0.;for(int i=0;i<2;i++){float zz=w.z-(i==0?.70:-.70),sp=.35+max(fx,0.)*.17;hd+=exp(-zz*zz/(sp*sp)*1.1)*smoothstep(.2,2.6,fx)/(1.+max(fx-1.5,0.)*max(fx-1.5,0.)*.045);}
        vec3 L=vec3(8.4,8.8,9.6)*hd*head*.62+vec3(1.7,1.8,2.)*drlK*.28*exp(-seg(w.xz,vec2(-.98,-.7),vec2(-.98,.7))*1.9)+vec3(3.4,.05,.05)*tail*.55*exp(-seg(w.xz,vec2(3.86,-.7),vec2(3.86,.7))*1.7);col+=tex*.11*L*mix(.2,1.,co);col*=mix(1.,.55,pud);}
       vec2 rn=(vec2(g,g2)-.5)*vec2(.004,.013)*(1.-.92*pud);vec3 m=mirrorAt(rn,mix(mode>2.5?3.0:3.8,.7,pud));col+=m*mix(.035+.72*fr,.045+.95*fr,pud)*mix(.55,1.,co)*reflK*mix(.75,1.15,stone*.5+.25);
      }
      col=mix(col,far,fm);
     }
     gl_FragColor=vec4(sq(col),1.);}`
  });
}
export const shaftMaterial = U => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { k: { value: 1 }, time: U.time, nT: noiseTex }, vertexShader: 'varying vec3 p,n,v;void main(){p=(modelMatrix*vec4(position,1.)).xyz;n=normalize(mat3(modelMatrix)*normal);v=normalize(cameraPosition-p);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}', fragmentShader: 'uniform float k,time;varying vec3 p,n,v;' + SQ + NT + 'void main(){float e=pow(abs(dot(normalize(vec3(n.x,0.,n.z)),normalize(vec3(v.x,0.,v.z)))),2.2);float s=F(vec2(p.x*.7+p.z*.4+time*.03,p.y*.25-time*.05));float h=smoothstep(.0,2.2,p.y)*mix(.35,1.,smoothstep(1.,8.,p.y));gl_FragColor=vec4(sq(vec3(1.,.96,.9)*e*h*(.35+1.1*s)*.055*k),1.);}' });
export const dustMaterial = U => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { time: U.time, lit: U.lit }, vertexShader: 'attribute float r;uniform float time,lit;varying float a;void main(){vec3 p=position;p.x+=sin(time*.11+r*40.)*.5;p.y=mod(p.y+time*(.015+.03*r),6.5);p.z+=cos(time*.09+r*70.)*.5;vec4 m=viewMatrix*vec4(p,1.);float d=length(p.xz-vec2(1.3,.2)),c=mix(.55,3.9,1.-clamp((p.y-0.)/8.4,0.,1.));a=(exp(-pow(d/c,6.))*(1.-.4*lit)+.10+.25*lit)*(.35+.65*sin(time*(.5+r)+r*99.)*.5+.3);gl_PointSize=clamp((1.+2.2*r*r*r)*9./-m.z,1.,3.2);gl_Position=projectionMatrix*m;}', fragmentShader: 'varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.96,.9)*a*smoothstep(.5,.0,d)*.22,1.);}' });
export const beamMaterial = U => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { head: U.head, mode: U.mode, time: U.time, nT: noiseTex }, vertexShader: 'varying vec3 p,n,v,l;void main(){l=position;p=(modelMatrix*vec4(position,1.)).xyz;n=normalize(mat3(modelMatrix)*normal);v=normalize(cameraPosition-p);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}', fragmentShader: 'uniform float head,mode,time;varying vec3 p,n,v,l;' + SQ + NT + 'void main(){float m=mode<.5?.8:mode<1.5?0.:mode<2.5?.12:1.;float x=-l.x;float e=pow(abs(dot(n,v)),1.6);float f=exp(-x*.5)*smoothstep(0.,1.6,x)*smoothstep(.0,.25,p.y);gl_FragColor=vec4(sq(vec3(.86,.93,1.)*e*f*(.6+.8*F(p.xy*1.4+time*.08))*.15*head*m),1.);}' });
