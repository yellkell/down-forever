import{a as T,C as k,V as _t,U as N,j as rt,k as ct,a2 as ht,a9 as s0,p as o0,b as I,B as it,f as z,o as i0,T as xt,Z as a0,m as bt,g as n0,w as Bt,aa as r0,D as Mt,ab as c0,n as h0,r as y,z as $t,y as qt,x as Kt,e as At,a3 as pt,ac as l0,ad as u0,ae as m0,i as U,S as f0,a4 as d0,G as kt,a8 as R,a7 as H,af as v0,ag as St,W as Rt}from"./index-ka5YeE-V.js";const ot={uFogRange:{value:new _t(90,620)},uVeil:{value:0},uGateAt:{value:new T}};class g0{constructor(){this.uniforms={...N,uFogRange:ot.uFogRange,front:{value:null},uNextFog:{value:new k},uHaze:{value:0},uOpen:{value:0},uGlow:{value:new k}},this.material=new rt({transparent:!0,depthWrite:!1,side:s0,uniforms:this.uniforms,vertexShader:`
varying vec2 vAt; varying float vRim; varying vec3 vTo;
${ht}
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz;
  vAt = position.xy; vRim = uv.x; vec3 b = bend(p); vTo = b - cameraPosition;
  gl_Position = projectionMatrix * viewMatrix * vec4(b, 1.0);
}`,fragmentShader:`
varying vec2 vAt; varying float vRim; varying vec3 vTo;
uniform sampler2D front; uniform vec3 uNextFog; uniform vec3 uFogColor; uniform vec2 uFogRange; uniform float uHaze; uniform float uOpen; uniform vec3 uGlow;
${ct}
void main() {
  // Part of the angle comes from the place in the frame, part from the eye: the picture lies far beyond the gate, and slides behind it.
  float az = vAt.x * 0.075 + 0.5 * vTo.x / max(-vTo.z, 1.0), el = (vAt.y - 2.4) * 3.4;
  vec3 col = textureLod(front, clamp(vec2(az / 3.1415927 + 0.5, (el + 12.0) / 45.0), 0.002, 0.998), 0.0).rgb;
  if (uHaze > -90.0) col = mix(uNextFog, col, smoothstep(uHaze - 7.0, uHaze, el));
  float rim = vRim * vRim; rim *= rim; rim *= rim;
  col = mix(col, uGlow, rim * 0.45);
  col = grade(mix(col, uFogColor, 0.6 * smoothstep(uFogRange.x, uFogRange.y, length(vTo))));
  gl_FragColor = vec4(col, uOpen * smoothstep(-0.2, 1.6, vAt.y));
  #include <colorspace_fragment>
}`})}}const F={city:[16747900,16773338,8838332,16768130,5995956,16758180].map(h=>new k(h)),alpine:[5218286,16054783,2921574,13625083,10242612,5617030].map(h=>new k(h)),desert:[13198399,16761994,6074968,16772301,10504752,2271388].map(h=>new k(h)),space:[10124528,16773341,8843208,14273791,4404640,16031951].map(h=>new k(h))},$=8,Z=6,st=7,Ft={city:new k(9151446),alpine:new k(15792127),desert:new k(16761994),space:new k(5983172)};function J(h,t,o=2){const s=[],i=h.length;for(let n=0;n<i;n++){const e=h[n],r=h[(n+i-1)%i],c=h[(n+1)%i],m=Math.hypot(r[0]-e[0],r[1]-e[1]),u=Math.hypot(c[0]-e[0],c[1]-e[1]),l=Math.min(t,m*.45,u*.45),f=[e[0]+(r[0]-e[0])/m*l,e[1]+(r[1]-e[1])/m*l],d=[e[0]+(c[0]-e[0])/u*l,e[1]+(c[1]-e[1])/u*l];for(let v=0;v<=o;v++){const p=v/o,g=1-p;s.push([g*g*f[0]+2*g*p*e[0]+p*p*d[0],g*g*f[1]+2*g*p*e[1]+p*p*d[1]])}}return s}function q(h,t,o){const s=h.length,i=Math.min(o,t*.49),n=[],e=[],r=[],c=h.map((l,f)=>{const d=h[(f+s-1)%s],v=h[(f+1)%s],p=[l[0]-d[0],l[1]-d[1]],g=[v[0]-l[0],v[1]-l[1]],A=Math.hypot(p[0],p[1])||1,w=Math.hypot(g[0],g[1])||1,M=p[1]/A+g[1]/w,b=-p[0]/A-g[0]/w,L=Math.hypot(M,b)||1;return[M/L,b/L]});[-90,-42,0,0,42,90].map(l=>l*Math.PI/180).forEach((l,f)=>{const d=(f<3?-1:1)*(t/2-i)+Math.sin(l)*i,v=i*(1-Math.cos(l));h.forEach((p,g)=>{n.push(p[0]-c[g][0]*v,p[1]-c[g][1]*v,d),e.push(c[g][0]*Math.cos(l),c[g][1]*Math.cos(l),Math.sin(l))})});for(let l=0;l<5;l++)for(let f=0;f<s;f++){const d=(f+1)%s,v=l*s+f,p=l*s+d;r.push(v,p,v+s,p,p+s,v+s)}for(let l=1;l<s-1;l++)r.push(0,l+1,l,5*s,5*s+l,5*s+l+1);const u=new it;return u.setAttribute("position",new I(new Float32Array(n),3)),u.setAttribute("normal",new I(new Float32Array(e),3)),u.setAttribute("uv",new I(new Float32Array(n.length/3*2),2)),u.setIndex(r),u}const Wt=(h,t)=>[[-h/2,-t/2],[h/2,-t/2],[h/2,t/2],[-h/2,t/2]],_=(h,t,o,s=Math.min(h,t,o)*.16)=>q(J(Wt(h,t),s*1.5),o,s),O=(h,t=h,o=14)=>z(new i0(1,o,Math.round(o*.62)),0,0,0,0,0,0,h,t,h);function p0(h,t){const o=q(h,t*2.4,t),s=h.length,i=18*s,n=[],e=o.index;for(let r=i;r<30*s;r++)n.push(e.getX(r));for(let r=1;r<s-1;r++)n.push(5*s,5*s+r,5*s+r+1);return z(o.setIndex(n),0,-t*1.2,0,-Math.PI/2)}const K=(h,t=14)=>new a0(h.map(([o,s])=>new _t(o,s)),t),S=(h,t,o=.12,s=14)=>K([[h-o*.6,-t/2],[h,-t/2+o],[h,t/2-o],[h-o*.3,t/2-o*.3],[h-o,t/2],[0,t/2]],s),lt=(h,t)=>K([[0,-t*.32],[h*.7,-t*.36],[h*.97,-t*.28],[h,-t*.16],[h*.8,t*.08],[h*.42,t*.42],[h*.16,t*.6],[0,t*.64]],14),x=(h,t,o,s,i,n=0)=>({g:h,slot:t,at:[o,s,i],glow:n}),wt=(h,t,o)=>q(J([[-h/2,-t/2],[h/2,-t/2],[0,t/2]],t*.2,2),o,.12),Pt=(h,t,o)=>[x(_(2.3,1.7,2.1,.16),h,0,.85,0),x(_(2.45,1.5,2.2,.16),t,0,2.42,0),x(wt(2.95,1.35,2.5),o,0,3.75,0),x(_(.72,1.15,.3,.12),4,-.5,.62,1.05),x(_(.95,1,.5,.14),h,.45,2.45,1.1),x(_(.55,.62,.2,.09),3,.45,2.45,1.36,.5)],Ct=[x(S(.32,1,.08,10),4,0,.4,0),x(lt(1.55,1.9),2,0,1.35,0),x(lt(1.22,1.7),5,0,2.35,0),x(lt(.88,1.5),2,0,3.25,0),x(K([[0,-.1],[.44,-.14],[.5,0],[.34,.24],[.14,.5],[0,.56]]),1,0,3.75,0)],w0=[x(_(2.5,1.7,2.1,.18),4,0,.85,0),x(wt(2.6,1.2,1.9),4,0,2.05,0),x(wt(3.3,1.35,2.6),1,0,2.55,-.02),x(_(.7,1.15,.3,.12),0,-.55,.62,1.05),x(_(.62,.62,.22,.1),3,.55,.95,1.06,.5),x(S(.26,1,.08,10),0,.8,3,-.5)],Tt=(h,t)=>{const o=z(new xt(.55,.3,8,7,Math.PI/2),0,0,0,0,0,h>0?-Math.PI/2:Math.PI);return bt([o,z(K([[.3,0],[.3,t-.25],[.21,t-.08],[0,t]],8),h*.55,0,0)])},y0=(h,t)=>{const o=K([[h*.8,-t/2],[h,-t*.3],[h,t*.2],[h*.85,t*.36],[h*.5,t*.46],[0,t/2]],16),s=o.attributes.position;for(let i=0;i<s.count;i++){const n=1+.045*Math.cos(Math.atan2(s.getZ(i),s.getX(i))*8);s.setX(i,s.getX(i)*n),s.setZ(i,s.getZ(i)*n)}return o},x0=[x(S(1.15,.7,.16),0,0,.35,0),x(y0(.7,3.4),2,0,2.25,0),x(Tt(1,1.15),2,.72,2,0),x(Tt(-1,.8),2,-.72,2.45,0),x(O(.36,.26,10),3,0,4.02,0),x(O(.24,.2,10),5,1.27,3.2,0)],b0=[x(S(1.6,1.1,.24,16),0,0,.5,0),x(S(1.28,.8,.2,16),1,.1,1.48,0),x(S(1.42,.7,.2,16),0,-.05,2.26,0),x(S(1,.6,.18,16),3,.06,2.92,0),x(S(1.18,.55,.18,16),4,0,3.5,0)],M0=[x(K([[0,-1],[1.4,-1],[1.55,-.9],[1.35,-.4],[.75,.3],[.2,.9],[0,1]],12),5,0,1.1,0),x(S(.1,1,.03,8),4,0,2.3,0),x(O(.24,.24,10),3,0,2.85,0)],A0=[x(S(.9,.5,.15),1,0,.25,0),x(S(.24,1.1,.07,10),3,0,.9,0),x(O(1.22,1.22,18),0,0,2.5,0),x(z(new xt(1.82,.24,8,26),0,0,0,Math.PI/2-.32,.24,0,1,1,.55),1,0,2.5,0,.15),x(O(.36,.36,10),2,1.25,3.75,.3,.2)],z0=[x(K([[.45,-1.3],[.72,-.8],[.8,0],[.7,.7],[.58,1.05]],14),1,0,1.95,0),x(K([[.6,-.4],[.45,0],[.22,.42],[0,.6]],14),5,0,3.38,0),...[0,1,2].map(h=>{const t=h/3*Math.PI*2+.5;return x(z(_(.8,1.1,.26,.11),0,0,0,0,-t,0),5,Math.cos(t)*.8,.75,Math.sin(t)*.8)}),x(z(S(.34,.22,.08,12),0,0,0,Math.PI/2),2,0,2.3,.74,.4)],k0=[x(S(1.6,.5,.16,16),1,0,.25,0),x(O(1.25,1.2,16),2,0,.7,0,.12),x(O(.62,.6,12),5,1.15,.65,.7),x(O(.22,.22,10),3,0,2.05,0,.6)],Vt={city:[Pt(0,1,2),[x(S(.26,1.3,.07,10),4,0,.6,0),x(O(1.2,1.1),2,0,1.9,0),x(O(.75,.7,12),2,.55,2.9,.1)],Pt(3,0,4)],alpine:[Ct,w0,Ct],desert:[x0,b0,M0],space:[A0,z0,k0]},S0=new k(1,1,1);function C(h,t,o,s=0,i=0,n=0,e=1.4){o0(h,(c,m,u,l,f,d,v)=>{v.copy(S0).multiplyScalar((f<0?1+f*.22:1)*(.7+.3*Math.min(1,Math.max(0,(m-n)/e))))},s,i);const r=new Float32Array(h.attributes.position.count*2);for(let c=0;c<r.length;c+=2)r[c]=t,r[c+1]=o;return h.setAttribute("uv",new I(r,2)),h}const V=5.7,P=4,ut=1.75,mt=0,R0=1,F0=2,It=3,P0=5.5,et=1.95,Lt=132,C0=52,B=(h,t)=>[Math.cos(t)*h,P+Math.sin(t)*h];function T0(h,t,o,s){const i=[B(o,t),B(o,(h+t)/2),B(o,h),B(s,h),B(s,(h*2+t)/3),B(s,(h+t*2)/3),B(s,t)],n=J([i[2],i[3],i[6],i[0]],.42,2);return[...n.slice(0,6),i[5],...n.slice(6,9),...n.slice(9),i[1]].filter((e,r,c)=>r===0||Math.hypot(e[0]-c[r-1][0],e[1]-c[r-1][1])>.02)}const ft=h=>{const t=[...h].sort((s,i)=>s[0]-i[0]||s[1]-i[1]),o=s=>{const i=[];for(const n of s){for(;i.length>1;){const[e,r]=[i[i.length-2],i[i.length-1]];if((r[0]-e[0])*(n[1]-e[1])-(r[1]-e[1])*(n[0]-e[0])>0)break;i.pop()}i.push(n)}return i.pop(),i};return[...o(t),...o([...t].reverse())]};function I0(h){const t=[],o=(e,r,c,m=0,u=-9)=>{const l=ut+m,f=e.reduce((p,g)=>p+g[0],0)/e.length,d=e.reduce((p,g)=>p+g[1],0)/e.length,v=(c-.5)*.07;for(const p of[1,-1]){const g=z(q(e.map(([A,w])=>[A-f,w-d]),l,.27),0,0,0,0,0,v);t.push(C(z(g,f,d,p*(l/2+.02)),p>0?r:r+$,mt,.04,c,u,1.6))}};for(const e of[-1,1]){const r=(c,m,u,l,f,d)=>{const v=[[c+0,f],[m+u,f],[m+l,d],[c,d]];return J(e>0?v:v.map(([p,g])=>[-p,g]).reverse(),.45,2)};o(r(V,8.5,.75,.3,-2.6,1.5),4,e>0?.35:.6,.35,-.2),o(r(V,8.2,.45,.1,1.56,P),1,e>0?.65:.3,.05)}const s=7;for(let e=0;e<s;e++){const c=e/s*Math.PI+.012,m=(e+1)/s*Math.PI-.012,u=e===3;o(ft(T0(c,m,V,u?8.35:e%2?7.75:8.05)),[0,1,2,0,2,1,0][e],[.35,.7,.42,.5,.6,.28,.62][e],u?.4:e%2?0:.18)}for(const e of[ut+.16,-ut-.16]){t.push(C(z(new xt(V-.02,.24,e>0?8:6,e>0?24:18,Math.PI),0,P,e),Z,mt,.45,.5,-9));for(const r of[-1,1])t.push(C(z(new n0(.24,.24,P+1,8,1,!0),r*(V-.02),(P-1)/2,e),Z,mt,.45,.5,-9))}const i=V-.32,n=[[.12,3.15],[3.27,6.35],[6.47,P+i]];for(const e of[-1,1])n.forEach(([r,c],m)=>{const u=w=>w<=P?i:Math.sqrt(Math.max(0,i*i-(w-P)**2)),l=[];for(let w=0;w<=5;w++){const M=r+(c-r)*w/5;l.push([Math.max(.5,u(M)),M])}let f=[[.06,r],...l,[.06,Math.min(c,P+i-.05)]];e<0&&(f=f.map(([w,M])=>[-w,M]));const d=L0(ft(f)),v=e<0?R0:F0,p=m*.2+(e>0?.06:0);if(t.push(C(z(q(d,.52,.2),0,0,et-.42),[0,3,0][m],v,.04,p,-.4)),t.push(C(z(q(d,.42,.16),0,0,et-.9),[0,3,2][m]+$,v,.12,p,-.4)),m!==1)return;const g=[];for(let w=0;w<=12;w++){const M=-Math.PI/2+w/12*Math.PI;g.push([.1+Math.cos(M)*1.32,4.81+Math.sin(M)*1.32])}const A=ft(e>0?g:g.map(([w,M])=>[-w,M]));t.push(C(z(q(A,.3,.13),0,0,et-.1),2,v,.04,p,-9)),t.push(C(z(O(.36,.36,12),e*.62,4.81,et+.3),Z,v,.35,p,-9))});t.push(C(z(S(1.55,.45,.16,18),0,P+8.45,0),3+$,It,.08,0,-9));for(const e of Vt[h][0])t.push(C(z(e.g,e.at[0]*.86,P+8.66+e.at[1]*.86,e.at[2]*.86,0,0,0,.86),e.slot+$,It,.06+(e.glow??0),0,P+8.2,1));return bt(t)}const L0=h=>{const t=h.length,o=[];return h.forEach((s,i)=>{const n=h[(i+t-1)%t],e=h[(i+1)%t],r=Math.atan2(s[1]-n[1],s[0]-n[0]),c=Math.atan2(e[1]-s[1],e[0]-s[0]);if(Math.abs(Math.atan2(Math.sin(c-r),Math.cos(c-r)))<.7){o.push(s);return}const m=Math.hypot(n[0]-s[0],n[1]-s[1]),u=Math.hypot(e[0]-s[0],e[1]-s[1]),l=Math.min(.34,m*.4,u*.4);for(const f of[0,.5,1]){const d=1-f;o.push([s[0]+(n[0]-s[0])/m*l*d*d+(e[0]-s[0])/u*l*f*f,s[1]+(n[1]-s[1])/m*l*d*d+(e[1]-s[1])/u*l*f*f])}}),o},jt=`
#ifdef attribute
uniform vec3 uPal[16]; uniform float uSwap;
vec3 fromSlot() { float s = uv.x; s = s < 7.5 ? s + uSwap : s - uSwap; if (abs(uv.x - ${Z.toFixed(1)}) < 0.5) s = ${Z.toFixed(1)}; return color * uPal[int(s + 0.5)]; }
#define color fromSlot()
#endif`,Xt=(h,t=0)=>({uPal:{value:h},uSwap:{value:t}});function D0(h){return Bt({gloss:.5,rim:.3,uniforms:{...ot,...Xt(h)},uniformsGlsl:`${jt}
uniform vec3 uGateAt;`,motion:`
  float far = -uGateAt.z, part = uv.y, open = clamp((${Lt.toFixed(1)} - far) / ${(Lt-C0).toFixed(1)}, 0.0, 1.0);
  vec3 L = p - uGateAt;
  if (part > 2.5) {
    // The toy rocks on its stand like clockwork, and jumps when the lids fly open.
    float a = sin(uTime * 1.3) * 0.28, c = cos(a), s = sin(a);
    L.xz = vec2(c * L.x + s * L.z, c * L.z - s * L.x); n.xz = vec2(c * n.x + s * n.z, c * n.z - s * n.x);
    L.y += 0.7 * sin(3.14159 * clamp(open * 1.7 - 0.35, 0.0, 1.0));
  } else if (part > 0.5) {
    float side = part > 1.5 ? 1.0 : -1.0, t = clamp((open - aFx.y * 0.75) / 0.5, 0.0, 1.0) * 6.0;
    // Past the end of its swing and back: a lid with some weight.
    float a = side * 1.98 * (1.0 - exp(-1.15 * t) * (cos(1.9 * t) + 0.6 * sin(1.9 * t))) , c = cos(a), s = sin(a);
    vec2 h = vec2(side * ${P0.toFixed(2)}, ${et.toFixed(2)}), r = L.xz - h;
    L.xz = h + vec2(c * r.x + s * r.y, c * r.y - s * r.x); n.xz = vec2(c * n.x + s * n.z, c * n.z - s * n.x);
  } else {
    // The blocks give a hop, one after another round the arch.
    vec2 d = normalize(L.xy - vec2(0.0, ${P.toFixed(1)}) + 0.001);
    float k = clamp(open * 2.2 - 0.3 - 0.5 * abs(d.x), 0.0, 1.0);
    if (uv.x < 5.5 || uv.x > 7.5) L.xy += d * (0.34 * sin(3.14159 * k) * step(0.0, d.y) + 0.03 * sin(uTime * 1.6 + aFx.y * 40.0));
  }
  p = uGateAt + L;`})}function O0(){const h=V,t=[[-h,-.5],[h,-.5]];for(let r=0;r<=24;r++)t.push(B(h,r/24*Math.PI));const o=[0,4,0],s=[0,0],i=[],n=t.length;for(const r of[.8,1])for(const[c,m]of t)o.push(c*r,4+(m-4)*r,0),s.push(r,0);for(let r=0;r<n;r++){const c=(r+1)%n,m=1+r,u=1+c;i.push(0,m,u,m,m+n,u,u,m+n,u+n)}const e=new it;return e.setAttribute("position",new I(new Float32Array(o),3)),e.setAttribute("uv",new I(new Float32Array(s),2)),e.setIndex(i),e}const j=4096,E=16,Q={uRide:{value:new T},uPast:{value:new T},uClock:{value:0}},G=0,G0=1,W=2,dt=0,Dt=1,Ut=`
attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; attribute vec4 iD;
uniform vec3 uRide; uniform vec3 uPast; uniform float uClock;
bool flight(out vec3 p, out vec3 v, out float age, out float k) {
  age = uClock - iA.w; k = age / max(iB.w, 0.001);
  if (k < 0.0 || k >= 1.0) return false;
  float drag = fract(iD.w) * 10.0, slow = exp(-drag * age), e = drag > 0.01 ? (1.0 - slow) / drag : age;
  v = iB.xyz * slow; v.y -= iD.z * age;
  p = vec3(iA.x + iB.x * e, iA.y + iB.y * e - 0.5 * iD.z * age * age, mod(uRide.z - iA.z + ${(j/2).toFixed(1)}, ${j.toFixed(1)}) - ${(j/2).toFixed(1)} + iB.z * e);
  return true;
}`,E0=`
${Ut}
uniform float uAir; uniform vec3 uDrift; uniform vec3 uBox; uniform vec3 uLow; uniform vec3 uWind; uniform float uTurn; uniform float uOpacity;
/** Per world, before and after: size, stretch in seconds, light instead of matter, tumbling. Then: how many, how low. */
uniform vec4 uLook[2]; uniform vec2 uMuch[2]; uniform vec3 uTint[4];
uniform vec2 uFogRange; uniform float uVeil; uniform vec3 uSunDir;
varying vec2 vC; varying vec3 vCol; varying vec2 vA; varying float vKind; varying vec3 vSun;
${ht}
void main() {
  vec2 c = position.xy;
  vec3 p, v; float size, stretch, tumble, alpha, add, age;
  vec3 col;
  if (uAir > 0.5) {
    // Matter changes: each grain has its own moment, shrinks to nothing and comes back as something else.
    float moment = smoothstep(-0.09, 0.09, uTurn * 1.2 - 0.1 - iA.w); int w = moment > 0.5 ? 1 : 0;
    vec4 look = uLook[w]; float seed = fract(iA.w * 7.31), n = fract(iA.w * 13.7);
    if (n > uMuch[w].x) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    // A box of drifting things that wraps round us: nothing is ever born or moved by the processor.
    p = mod(iA.xyz * uBox + uDrift, uBox);
    vec3 edge = min(p, uBox - p);
    p.y *= mix(uMuch[0].y, uMuch[1].y, moment);
    p += uLow; age = uClock + iA.w * 40.0;
    p.xy += vec2(sin(age * 1.3), cos(age * 0.9)) * 0.25 * look.w;
    alpha = uOpacity * smoothstep(0.0, 1.5, edge.x) * smoothstep(0.0, 9.0, edge.z) * smoothstep(0.0, 0.4, edge.y);
    // Thinner over the course itself, where one must see what is coming.
    alpha *= mix(0.4, 1.0, smoothstep(3.0, 6.5, abs(p.x + uRide.x)));
    v = uWind; size = look.x * (0.6 + 0.8 * seed) * abs(moment * 2.0 - 1.0); stretch = look.y; add = look.z; tumble = look.w;
    col = mix(uTint[w * 2], uTint[w * 2 + 1], seed);
    p.y -= uRide.y;
  } else {
    float k;
    if (!flight(p, v, age, k)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    if (p.y < 0.015) { p.y = 0.015; v.y = 0.0; }
    p.xy -= uRide.xy;
    tumble = floor(iD.w); add = iC.w < 0.0 ? 1.0 : 0.0; alpha = abs(iC.w);
    stretch = iD.y; col = iC.rgb;
    // Balls of icing swell up quickly and shrink away; they do not fade like smoke.
    size = iD.x * (tumble > 1.5 ? min(1.0, 0.35 + k * 4.0) * sqrt(1.0 - k * k) : 1.0);
    alpha *= smoothstep(0.0, 0.06, k) * (tumble > 1.5 ? 1.0 : 1.0 - k * k);
  }
  vec4 m = viewMatrix * vec4(bend(p), 1.0);
  float d = length(m.xyz), wide = max(size, d * 0.0011);
  alpha *= size / wide;
  float near = d;
  if (tumble > 0.5 && tumble < 1.5) {
    // A leaf or a splinter: a real little plane that turns over in space.
    float a = age * (2.0 + 4.0 * fract(iA.w * 3.7)) + iA.w * 60.0, b = a * 0.63 + iA.w * 17.0;
    vec3 s = vec3(cos(a), sin(a) * cos(b), sin(a) * sin(b)), t = vec3(-sin(a), cos(a) * cos(b), cos(a) * sin(b));
    m.xyz += mat3(viewMatrix) * (s * c.x * 0.7 + t * c.y) * wide;
    col *= 0.72 + 0.42 * abs(dot(cross(s, t), uSunDir));
  } else {
    // A ribbon along the way it seems to move, as long as it travels in \`stretch\` seconds.
    vec3 run = mat3(viewMatrix) * ((v + uPast) * max(stretch, 0.0));
    float len = length(run);
    vec3 A = m.xyz - run * 0.5, side = cross(run, m.xyz);
    float sl = length(side);
    side = sl > 0.0001 ? side / sl : vec3(1.0, 0.0, 0.0);
    vec3 along = len > 0.0001 ? cross(normalize(m.xyz), side) : vec3(0.0, 1.0, 0.0);
    near = length(A + run * clamp(-dot(A, run) / max(len * len, 0.0001), 0.0, 1.0));
    m.xyz += run * 0.5 * c.y + side * wide * c.x + along * wide * c.y;
  }
  // Nothing in the face: gone before it is a metre from the eyes.
  alpha *= smoothstep(1.05, 1.9, near);
  alpha *= 1.0 - max(smoothstep(uFogRange.x, uFogRange.y, d), uVeil * (uAir > 0.5 ? 0.35 : 1.0) * smoothstep(1.5, 16.0, d));
  if (alpha < 0.004) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vC = c; vCol = col; vA = vec2(alpha, add); vKind = tumble; vSun = mat3(viewMatrix) * uSunDir;
  gl_Position = projectionMatrix * m;
}`,H0=`
varying vec2 vC; varying vec3 vCol; varying vec2 vA; varying float vKind; varying vec3 vSun;
${ct}
void main() {
  float a, r2 = dot(vC, vC); vec3 col = vCol;
  if (vKind > 1.5) {
    if (r2 > 1.0) discard;
    a = 1.0 - smoothstep(0.78, 1.0, r2);
    float l = dot(vec3(vC, sqrt(1.0 - r2)), vSun);
    col *= mix(vec3(0.66, 0.69, 0.92), vec3(1.06), smoothstep(-0.45, 0.6, l));
  } else if (vKind > 0.5) { vec2 q = vec2(vC.x * (1.0 + 0.55 * vC.y), vC.y); a = 1.0 - smoothstep(0.8, 1.0, dot(q, q)); }
  else { a = (1.0 - vC.x * vC.x) * (1.0 - vC.y * vC.y); a *= a; }
  a *= vA.x;
  gl_FragColor = vec4(vA.y > 0.5 ? col : grade(col), 1.0);
  #include <colorspace_fragment>
  // One blend for matter and for light: light simply does not cover what is behind it.
  gl_FragColor = vec4(gl_FragColor.rgb * a, a * (1.0 - vA.y));
}`,Zt=()=>({uAir:{value:0},uDrift:{value:new T},uBox:{value:new T(1,1,1)},uLow:{value:new T},uWind:{value:new T},uTurn:{value:0},uOpacity:{value:0},uLook:{value:[new pt,new pt]},uMuch:{value:[0,1,0,1]},uTint:{value:[new T,new T,new T,new T]}}),Jt=h=>new rt({vertexShader:E0,fragmentShader:H0,transparent:!0,depthWrite:!1,side:Mt,blending:Kt,blendSrc:qt,blendDst:$t,uniforms:{...N,...Q,...h}}),Qt=(h,t)=>{const o=new l0;for(const[i,n]of Object.entries(h.attributes))o.setAttribute(i,n);o.setIndex(h.index);const s=new u0(t,E,1);return["iA","iB","iC","iD"].forEach((i,n)=>o.setAttribute(i,new m0(s,4,n*4))),{geometry:o,buffer:s}};function Yt(){const h=new it;return h.setAttribute("position",new I(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),h.setIndex([0,1,2,0,2,3])}function t0(h,t,o,s){const i=new U(h,t);return i.name=o,i.frustumCulled=!1,i.renderOrder=s,i.matrixAutoUpdate=!1,i}class e0{constructor(t,o,s,i,n){this.most=t,this.next=0,this.dirty=0,this.until=0,this.spans=[{start:0,count:0},{start:0,count:0}],this.data=new Float32Array(t*E);const{geometry:e,buffer:r}=Qt(o,this.data);r.setUsage(h0),this.buffer=r,e.instanceCount=t,this.mesh=t0(e,s,i,n)}emit(t,o,s,i,n,e,r,c,m,u,l,f,d,v,p,g,A=0){const{data:w,most:M}=this,b=this.next*E,L=Q.uClock.value+A;w[b]=t+y.x,w[b+1]=o,w[b+2]=((y.dist-s)%j+j)%j,w[b+3]=L,w[b+4]=i,w[b+5]=n,w[b+6]=e,w[b+7]=r,w[b+8]=d,w[b+9]=v,w[b+10]=p,w[b+11]=g,w[b+12]=c,w[b+13]=m,w[b+14]=u,w[b+15]=l+Math.min(9,f)/10,this.next=(this.next+1)%M,this.dirty=Math.min(M,this.dirty+1),this.until=Math.max(this.until,L+r)}flush(){if(this.mesh.visible=this.until>Q.uClock.value,!this.dirty)return;const{spans:t,buffer:o,most:s}=this,i=this.next-this.dirty,n=o.updateRanges;n.length?(n.length=0,t[0].start=0,t[0].count=this.data.length,n.push(t[0])):i>=0?(t[0].start=i*E,t[0].count=this.dirty*E,n.push(t[0])):(t[0].start=0,t[0].count=this.next*E,t[1].start=(i+s)*E,t[1].count=-i*E,t[0].count&&n.push(t[0]),n.push(t[1])),o.needsUpdate=!0,this.dirty=0}}class N0 extends e0{constructor(){super(560,Yt(),Jt(Zt()),"fx particles",920)}}function _0(){const h=[0,0,1],t=[0,0,1],o=[],s=10,i=(e,r)=>{for(let c=0;c<s;c++){const m=c/s*Math.PI*2+Math.PI/2,u=c%2?.56:1;h.push(Math.cos(m)*u*r,Math.sin(m)*u*r,e),t.push(Math.cos(m)*r*.8,Math.sin(m)*r*.8,e*.8)}};i(.72,.62),i(0,1),i(-.72,.62),h.push(0,0,-1),t.push(0,0,-1);for(let e=0;e<s;e++){const r=(e+1)%s;o.push(0,1+e,1+r,31,21+r,21+e);for(const c of[1,11])o.push(c+e,c+s+e,c+r,c+r,c+s+e,c+s+r)}const n=new it;return n.setAttribute("position",new I(new Float32Array(h),3)),n.setAttribute("aDisc",new I(new Float32Array(t),3)),n.setIndex(o)}class B0 extends e0{constructor(){super(84,_0(),new rt({uniforms:{...N,...Q},blending:c0,side:Mt,vertexShader:`
attribute vec3 aDisc;
varying vec3 vN; varying vec3 vTo; varying vec3 vCol; varying float vOwn;
${Ut}
${ht}
void main() {
  vec3 p, v; float age, k;
  if (!flight(p, v, age, k)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  p.xy -= uRide.xy;
  float kind = floor(iD.w), size = iD.x * smoothstep(0.0, 0.12, k) * (1.0 - smoothstep(0.78, 1.0, k)), seed = fract(iA.w * 13.3 + iA.x * 7.1);
  vec3 q, n; vCol = iC.rgb;
  vec3 s = kind > 0.5 ? aDisc : position;
  q = vec3(s.xy, s.z * 0.34); n = normalize(vec3(s.xy * 0.75, s.z));
  float a = age * iD.y * 6.2832 + seed * 6.28, b = age * iD.y * 3.1 + seed * 17.0, ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b);
  mat3 R = mat3(ca, 0.0, -sa, 0.0, 1.0, 0.0, sa, 0.0, ca) * mat3(cb, sb, 0.0, -sb, cb, 0.0, 0.0, 0.0, 1.0);
  q = R * q; n = R * n;
  vec3 b3 = bend(p + q * size); vN = n; vTo = b3 - cameraPosition; vOwn = iC.w;
  // Gone before it can touch the face.
  gl_Position = length(vTo) < 0.9 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(b3, 1.0);
}`,fragmentShader:`
varying vec3 vN; varying vec3 vTo; varying vec3 vCol; varying float vOwn;
uniform vec3 uSkyLight; uniform vec3 uGroundLight;
${r0}
${ct}
void main() {
  vec3 N = normalize(vN), V = normalize(-vTo); if (dot(N, V) < 0.0) N = -N;
  float nl = dot(N, uSunDir);
  vec3 light = mix(uGroundLight, uSkyLight, N.y * 0.5 + 0.5) + uSunColor * smoothstep(-0.28, 0.92, nl);
  vec3 col = vCol * mix(light, vec3(1.0), vOwn);
  float h = max(dot(N, normalize(V + uSunDir)), 0.0), rim = 1.0 - max(dot(N, V), 0.0);
  col += uSunColor * pow(h, 26.0) * 0.18 + uSkyLight * rim * rim * rim * 0.35;
  gl_FragColor = vec4(grade(applyFog(col, vTo)), 1.0);
  #include <colorspace_fragment>
}`}),"fx sweets",0)}}const Ot=[32,9,52],$0=[-16,-.1,-48];class q0{constructor(){this.own=Zt(),this.drift=new T;const t=At(77),o=400,s=new Float32Array(o*E);for(let n=0;n<o;n++)for(let e=0;e<4;e++)s[n*E+e]=t();const{geometry:i}=Qt(Yt(),s);i.instanceCount=o,this.own.uAir.value=1,this.own.uBox.value.fromArray(Ot),this.own.uLow.value.fromArray($0),this.mesh=t0(i,Jt(this.own),"fx air",910)}update(t,o,s,i,n,e,r,c,m){const{drift:u,own:l}=this,[f,d,v]=Ot,{value:p}=l.uWind;for(let g=0;g<2;g++){const A=g?e:n;l.uLook.value[g].set(A.size,A.stretch,A.light,A.tumble),l.uMuch.value[g*2]=Math.min(1,A.much*(1+m)),l.uMuch.value[g*2+1]=A.tall;for(let w=0;w<2;w++){const M=w?A.b:A.a,b=l.uTint.value[g*2+w];A.light?b.set(M.r,M.g,M.b):b.set(M.r*c.x,M.g*c.y,M.b*c.z)}}p.set(n.wind[0]+(e.wind[0]-n.wind[0])*r,n.wind[1]+(e.wind[1]-n.wind[1])*r,n.wind[2]+(e.wind[2]-n.wind[2])*r).multiplyScalar(1+m),u.x=(u.x+p.x*t)%f,u.y=(u.y+p.y*t)%d,u.z=(u.z+p.z*t)%v,l.uDrift.value.set(((u.x-o)%f+f)%f,(u.y+d)%d,(u.z+s%v+v)%v),l.uTurn.value=r,l.uOpacity.value=.6+.4*i}}const K0=0,W0=1,V0=2,j0=76,X0=6;function U0(){const h=[],t=[],o=[];let s=0;const i=(c,m,u,l,f=0)=>(h.push(c,m,u),t.push(l,f),s++),n=(c,m,u,l,f,d=0)=>{for(let v=0;v<=c;v++){const p=l+(f-l)*v/c,g=i(p,0,u,m,d);i(p,1,u,m,d),v<c&&o.push(g,g+2,g+1,g+1,g+2,g+3)}};n(48,K0,0,0,Math.PI*2);for(const c of[-1,1])n(36,W0,c,-3,-110);const e=At(5);for(let c=0;c<j0;c++)n(X0,V0,-.3+e()*(Math.PI+.6),-1,1,e());const r=new it;return r.setAttribute("position",new I(new Float32Array(h),3)),r.setAttribute("aKind",new I(new Float32Array(t),2)),r.setIndex(o)}class Z0{constructor(){this.ring=new pt,this.hurt={front:0,strength:0},this.from=[new k,new k],this.to=[new k,new k],this.ringTint=new k,this.own={uRing:{value:this.ring},uRingTint:{value:this.ringTint},uHurt:{value:[0,0]},uSignal:{value:new k(f0)},uPass:{value:[0,0,0]},uFrom:{value:this.from},uTo:{value:this.to}};const t=new rt({transparent:!0,depthWrite:!1,side:Mt,blending:Kt,blendSrc:qt,blendDst:$t,uniforms:{...N,...Q,...this.own},vertexShader:`
attribute vec2 aKind;
uniform vec3 uRide; uniform float uTime; uniform vec4 uRing; uniform vec3 uRingTint; uniform float uHurt[2]; uniform vec3 uSignal; uniform float uPass[3]; uniform vec3 uFrom[2]; uniform vec3 uTo[2];
varying vec3 vCol; varying vec2 vAcross; varying float vAlpha;
${ht}
void main() {
  vec3 p = vec3(0.0); float a = position.x, b = position.y, c = position.z, alpha = 0.0;
  vAcross = vec2(b * 2.0 - 1.0, 0.0);
  if (aKind.x < 0.5) {
    float r = uRing.z - (1.0 - b) * 0.42 * min(uRing.z, 1.4);
    p = vec3(uRing.x + cos(a) * r - uRide.x, 0.05 - uRide.y, uRing.y + sin(a) * r); alpha = uRing.w; vCol = uRingTint;
  } else if (aKind.x < 1.5) {
    p = vec3(c * (4.62 + 0.25 * b) - uRide.x, 0.03 + b * 1.1 - uRide.y, a);
    float w = (-a - uHurt[0]) / 30.0;
    alpha = uHurt[1] * exp(-w * w) * smoothstep(3.0, 16.0, -a); vCol = uSignal; vAcross = vec2(b, 0.0);
  } else {
    // A ribbon that runs with the wind and winds itself round the way, more the deeper we are in the mist.
    float s = aKind.y, s2 = fract(s * 9.7), r = 5.2 + s2 * 6.0, z = mod(s * 96.0 + uPass[2] * (0.6 + 0.5 * fract(s * 5.3)), 96.0) - 90.0, zz = z + a * (3.0 + 5.0 * fract(s * 3.1));
    float t = c + uPass[1] * (0.055 * (zz + 45.0) * (s2 > 0.5 ? 1.0 : 0.7) + 0.35 * sin(zz * 0.09 + uTime * 0.8 + s * 6.0)), w = (0.075 + 0.0016 * max(-zz, 0.0)) * (b - 0.5) * 2.0;
    p = vec3(cos(t) * r - uRide.x - sin(t) * w, 1.6 + sin(t) * r - uRide.y + cos(t) * w, zz);
    vAcross = vec2(b * 2.0 - 1.0, a);
    int k = fract(s * 13.0) > 0.5 ? 1 : 0;
    vCol = mix(uTo[k], uFrom[k], smoothstep(-20.0, 20.0, zz - uPass[0] + (fract(s * 7.0) - 0.5) * 24.0));
    alpha = uPass[1] * smoothstep(-90.0, -60.0, zz) * 0.85 * smoothstep(-0.6, 0.5, p.y + uRide.y);
  }
  vec4 m = viewMatrix * vec4(bend(p), 1.0);
  alpha *= smoothstep(1.6, 3.4, length(m.xyz));
  vAlpha = alpha;
  // Fold up only what is wholly dark: a band with one corner thrown away would smear across the view.
  float lit = aKind.x < 0.5 ? uRing.w : aKind.x < 1.5 ? uHurt[1] : uPass[1];
  gl_Position = lit < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * m;
}`,fragmentShader:`
varying vec3 vCol; varying vec2 vAcross; varying float vAlpha;
${ct}
void main() {
  float x = 1.0 - vAcross.x * vAcross.x, y = 1.0 - vAcross.y * vAcross.y, a = smoothstep(0.0, 0.5, x) * y * vAlpha;
  // A clean ribbon with a lit back, not a blur.
  gl_FragColor = vec4(grade(mix(vCol, vec3(1.0), 0.4 * smoothstep(0.75, 1.0, x))), 1.0);
  #include <colorspace_fragment>
  // Covers what it lights, so that its colour shows on white snow and in bright mist too.
  gl_FragColor = vec4(gl_FragColor.rgb * a, a);
}`});this.mesh=new U(U0(),t),this.mesh.name="fx lights",this.mesh.frustumCulled=!1,this.mesh.renderOrder=915,this.mesh.matrixAutoUpdate=!1}update(t,o,s){const{uHurt:i,uPass:n}=this.own;i.value[0]=this.hurt.front,i.value[1]=this.hurt.strength,n.value[0]=t,n.value[1]=o,n.value[2]=s,this.mesh.visible=o>.01||this.hurt.strength>.01||this.ring.w>.01}}const Gt=0,J0=1,Q0=2,Y0=[20,38,57],Y=7,te=[[9,-1,1,7.6],[13,1,0,7.4],[26,-1,0,7.8],[31,1,2,7.6],[44,-1,2,7.4],[50,1,1,7.8]],vt=9,nt=2.36,Et=4;function ee(h){const t=[],o=[],s=At(31),i=(c,m,u,l,f)=>{t.push(c);for(let d=c.attributes.position.count;d>0;d--)o.push(m,u,l,f)};for(const[c,m,u,l]of te){const f=Vt[h][u],d=m*-.45,v=Math.cos(d),p=Math.sin(d);i(C(z(S(1.95,1.9,.16,15),m*l,-.8,0),3,Gt,.03,.05,-1.2),m*l,-.8,0,c),f.forEach((g,A)=>{const[w,M,b]=g.at,L=m*l+v*w+p*b,at=v*b-p*w,zt=M+.12;i(C(z(g.g,L,zt,at,0,d,0),g.slot,Gt,.03+(g.glow??0),.15+.85*A/f.length,-.1,1.1),L,zt,at,c)})}const n=p0(J(Wt(nt,nt),.32,2),.07);for(let c=0;c<vt;c++)for(let m=0;m<Et;m++){if(c>vt-3&&s()<.3+.35*(c-vt+3))continue;const u=s()<.5*(1-c/5),l=(m-(Et-1)/2)*(nt+.08),f=1.25+c*(nt+.08),d=C(z(n,l,.028,0),[st,3,st,1,st,2][Math.floor(s()*6)]+(u?$:0),J0,.03,s(),-9);i(d,l,.028,0,f)}const e=t.reduce((c,m)=>c+(m.index?.count??m.attributes.position.count),0);Y0.forEach((c,m)=>{const u=6.5+m*.35,l=u+1.35,f=2;for(let d=0;d<Y;d++){const v=(d+.5)/Y*Math.PI,p=Math.PI/Y/2-.02,g=(l+u)/2,A=Math.tan(p)*u,w=Math.tan(p)*l,M=z(q(J([[-A,u-g],[A,u-g],[w,l-g],[-w,l-g]],.3,2),1.7,.24),0,0,0,0,0,v-Math.PI/2),b=Math.cos(v)*g,L=f+Math.sin(v)*g,at=1-Math.abs(d-(Y-1)/2)/((Y-1)/2);i(C(z(M,b,L,0),[0,1,2,3,5][(d+m)%5],Q0,.05,.12+.88*at,-9),b,L,0,c)}});const r=bt(t);return r.userData.short=e,r.setAttribute("aHome",new I(new Float32Array(o),4)),r}function Ht(h,t){return Bt({gloss:.45,rim:.25,uniforms:{...ot,...Xt(h,t?0:$),uSide:{value:t?1:-1}},uniformsGlsl:`${jt}
uniform vec3 uGateAt; uniform float uSide;
#ifdef attribute
attribute vec4 aHome;
#endif
mat3 about(vec3 a, float t) { float c = cos(t), s = sin(t), k = 1.0 - c; return mat3(c + a.x * a.x * k, a.x * a.y * k + a.z * s, a.x * a.z * k - a.y * s, a.x * a.y * k - a.z * s, c + a.y * a.y * k, a.y * a.z * k + a.x * s, a.x * a.z * k + a.y * s, a.y * a.z * k - a.x * s, c + a.z * a.z * k); }`,motion:`
  vec3 at0 = vec3(aHome.xy, aHome.z + aHome.w * uSide), part = position - aHome.xyz, from = vec3(0.0);
  float ahead = -(uGateAt.z + aHome.w * uSide), out_ = sign(aHome.x + 0.001), turn = 0.0, big = 1.0, nth = aFx.y;
  vec3 h = fract(sin(vec3(1.0, 2.3, 4.1) * (dot(aHome, vec4(3.1, 7.7, 5.3, 1.9)) + 0.7)) * 437.58);
  vec3 axis = normalize(h - 0.5 + vec3(0.01, 0.0, 0.0));
  if (uv.y > 0.5 && uv.y < 1.5) {
    // Tiles fall into place well ahead of us, turning over once.
    float k = clamp((52.0 - nth * 12.0 - ahead) / 20.0, 0.0, 1.0), e = 1.0 - pow(1.0 - k, 3.0);
    from = vec3(out_ * 5.0 * h.x, 3.0 + 6.0 * h.y, -5.0 * h.z) * (1.0 - e); axis = vec3(1.0, 0.0, 0.0); turn = (1.0 - e) * 1.25; big = smoothstep(0.0, 0.35, k);
    from.y += 0.25 * sin(3.14159 * clamp(k * 4.0 - 3.0, 0.0, 1.0));
  } else if (uSide > 0.0) {
    // From the top down the toy comes apart; its pieces rise, turn over and keep us company for a while.
    float k = clamp((34.0 - (1.0 - nth) * 12.0 - ahead) / 52.0, 0.0, 1.0), q = k * k;
    from = vec3(out_ * (1.5 * k + (6.0 + 5.0 * h.x) * q), (5.0 + 9.0 * h.y) * k * (1.0 - 0.35 * k), -(10.0 + 14.0 * h.z) * q) * step(0.1, nth);
    turn = q * (4.0 + 5.0 * h.z); big = 1.0 - smoothstep(0.75, 1.0, k);
  } else {
    // Out of the mist from all sides, the lowest first; each overshoots a little and sits.
    float k = clamp((64.0 - nth * 22.0 - ahead) / 22.0, 0.0, 1.0), m = 1.0 - k, e = 1.0 - m * m * (3.2 * m - 2.2);
    from = vec3(out_ * (1.0 + 7.0 * h.x), 4.0 + 8.0 * h.y, -7.0 * h.z + 3.0) * (1.0 - e); turn = (1.0 - e) * (2.0 + 2.5 * h.z); big = smoothstep(0.0, 0.3, k);
    // A squash as it lands.
    float hit = sin(3.14159 * clamp(k * 3.0 - 2.0, 0.0, 1.0)) * 0.12; part *= vec3(1.0 + hit * 0.5, 1.0 - hit, 1.0 + hit * 0.5);
  }
  mat3 R = about(axis, turn);
  p = uGateAt + at0 + from + R * part * big; n = R * normal;`})}const D=h=>new k(h),gt={city:{much:.3,size:.085,stretch:0,light:0,tumble:1,a:F.city[0],b:F.city[2],tall:.8,wind:[1.6,-.5,.6]},alpine:{much:.9,size:.034,stretch:0,light:0,tumble:2,a:D(16777215),b:D(15135487),tall:1,wind:[1.8,-1.6,.8]},desert:{much:.7,size:.02,stretch:.05,light:0,tumble:0,a:D(16764822),b:D(16769979),tall:.38,wind:[4.5,0,1.5]},space:{much:.8,size:.02,stretch:.045,light:1,tumble:0,a:D(12034303),b:D(13041641),tall:1.3,wind:[.4,.2,0]}},Nt={city:D(16775920),alpine:D(8830450),desert:D(16773330),space:D(13483263)},se=D(14715472),tt=470,a=(h,t)=>h+Math.random()*(t-h),yt=h=>Math.min(1,Math.max(0,h)),X=(h,t,o)=>{const s=yt((o-h)/(t-h));return s*s*(3-2*s)};class ne extends d0({}){constructor(){super(...arguments),this.gates=new Map,this.sets=new Map,this.pal=Array.from({length:16},()=>new k(kt)),this.light=new T,this.from="city",this.to="city",this.turn=0,this.border=-1,this.was=0,this.burst=-1,this.puffs=0,this.grains=0,this.trail=0,this.lines=0,this.powder=0,this.moment=0,this.ringAge=9,this.ringHard=0,this.hurtAge=9,this.ribbons=0,this.warm=0,this.gemTint=new k}init(){this.particles=new N0,this.sweets=new B0,this.air=new q0,this.lights=new Z0,this.portal=new g0;const t=[this.particles.mesh,this.sweets.mesh,this.air.mesh,this.lights.mesh];if(this.scene.add(...t),!R.only){for(const{world:n}of R.worlds)this.gates.set(n.id,I0(n.id)),this.sets.set(n.id,ee(n.id));const o=R.worlds[0].world.id,s=this.sets.get(o);this.portal.uniforms.front.value=R.worlds[0].sky.front,this.gate=new U(this.gates.get(o),D0(this.pal)),this.gate.name="gate",this.door=new U(O0(),this.portal.material),this.door.name="gate: the way through",this.door.renderOrder=905,this.before=new U(s,Ht(this.pal,!0)),this.before.name="gate: the old world",this.after=new U(s,Ht(this.pal,!1)),this.after.name="gate: the new world";const i=[this.gate,this.door,this.before,this.after];for(const n of i)n.frustumCulled=!1,R.course.stage.add(n);this.cleanupFuncs.push(()=>{for(const n of i)n.removeFromParent()})}this.cleanupFuncs.push(()=>{for(const o of t)o.removeFromParent()},H.on("coin",o=>this.coin(o.x,o.y+y.y,o.z,o.streak,o.tint)),H.on("gem",o=>this.gem(o.world,o.x,o.y+y.y,o.z)),H.on("grind:end",o=>{o.clean&&(this.sparks(16),this.cheer(y.boardX,y.y+.5,-2.2,Math.min(1,.45+o.metres/120)))}),H.on("jump",o=>{o.up>1.2&&(this.cheer(-1.7,y.y+.3,-2.4,.5,-1),this.cheer(1.7,y.y+.3,-2.4,.5,1))}),H.on("run:start",()=>{this.border=-1}),H.on("run:ready",()=>{this.border=-1}),H.on("hit",o=>this.hit(o.x)),H.on("nearMiss",o=>this.gust(o.side,1)),H.on("land",o=>this.land(o.hard)))}get at(){return R.course.current.world}update(t){const o=R.frozen||y.paused?0:Math.min(t,.05),{uRide:s,uPast:i,uClock:n}=Q,e=N.uSkyLight.value,r=N.uSunColor.value;n.value+=o,s.value.set(y.x,y.y,y.dist%j),i.value.set(-y.vx,-y.vy,y.speed),this.light.set(e.r*.9+r.r*.72,e.g*.9+r.g*.72,e.b*.9+r.b*.72),R.only?(this.from=this.to=this.at.id,this.glow(o,0,0)):this.passage(o);const c=y.scene>0&&y.scene<1?Math.sin(Math.PI*y.scene)**.6:0;this.air.update(o,y.x,y.dist,N.uRush.value,gt[this.from],gt[this.to],this.turn,this.light,c*.5),o&&(this.spray(o),this.wind(o),this.passing(),c&&this.piece(o,c)),this.was=y.dist,this.particles.flush(),this.sweets.flush()}spray(t){if(y.grinding){this.trail+=t*110*Math.min(1,y.speed/18);const w=Math.floor(this.trail);this.trail-=w,this.sparks(w);return}if(y.y>.05||y.speed<2)return;const{particles:o,light:s}=this,{spray:i,board:n}=this.at,e=Math.min(1.3,Math.abs(y.vx)/6),r=y.vx>0?-1:1,c=y.speed,m=Math.max(i.amount,n==="skateboard"?.45:0)*2*e**1.3*(.35+.65*Math.min(1,c/26)),u=y.boardX,l=c*t;this.puffs+=t*oe[n]*m,this.grains+=t*ie[n]*m,this.trail+=t*14*Math.min(1,c/15);const f=i.color[0]*s.x,d=i.color[1]*s.y,v=i.color[2]*s.z,p=r*(1.2+3.2*m);if(this.powder+=t*i.amount*46*X(13,30,c),n==="hover"){const[w,,M]=F.space;for(;this.grains>=1;this.grains--){const b=Math.random()<.5?w:M;o.emit(u+r*a(.3,.5),a(.03,.12),a(-.9,.7)+a(0,l),p*a(.5,1.2),a(.3,1.9)*(.5+m),-c*a(.78,1),a(.35,.8),a(.016,.034),.03,-.4,G,.8,b.r,b.g,b.b,-.9)}for(;this.powder>=1;this.powder--){const b=Math.random()<.5?-1:1;o.emit(u+b*a(.2,.4),.06,a(-1.8,-1.3),b*a(.8,2.4),a(.2,1),-c*a(.85,1),a(.3,.55),a(.014,.026),.03,0,G,.8,M.r,M.g,M.b,-.7)}this.puffs=0,this.trail=Math.min(this.trail,1);return}const g=n==="skateboard",A=n==="rug"?1.4:1;if(g)for(m<.25&&(this.grains=Math.min(this.grains,.9));this.grains>=1;this.grains--)o.emit(u+r*a(.1,.2),.04,(Math.random()<.5?-.35:.35)+a(0,l*.5),r*a(.8,4.2),a(.8,3),-c*a(.82,1.08),a(.25,.55),a(.01,.017),.02,9,G,.3,1,a(.5,.8),.22,-1);for(;this.puffs>=1;this.puffs--)o.emit(u+r*a(.2,.45),a(.05,.12),a(-1.1,0)+a(0,l*.3),p*a(.6,1.1),a(.8,1.9)*A*(.5+.5*e),-c*a(.8,1),a(.4,.75),a(.07,.19),0,g?1:2.4,W,.5,f,d,v,1);for(;!g&&this.grains>=1;this.grains--)o.emit(u+r*a(.15,.4),a(.02,.1),a(-1.15,.3)+a(0,l*.3),p*a(.5,1.5),a(.8,3.1)*A*(.45+.55*e),-c*a(.8,1.04),a(.45,.85),a(.014,.042),0,7,W,.25,f,d,v,1);for(;this.powder>=1;this.powder--){const w=Math.random()<.5?-1:1;o.emit(u+w*a(.1,.34),a(.03,.1),a(-2,-1.4),w*a(.7,2.6),a(.7,1.9),-c*a(.9,1.04),a(.3,.55),a(.025,.075),0,6,W,.4,f,d,v,1)}for(;this.trail>=1;this.trail--){const w=Math.random()<.5?-1:1;o.emit(u+w*a(.2,.4),.03,a(-.5,.9),w*a(.3,1),a(.2,.9),-c*a(.4,.8),.4,a(.012,.024),0,6,W,.5,f,d,v,1)}}wind(t){const o=y.speed,s=X(21,33,o)*(1-N.uVeil.value),i=Nt[this.at.id],{particles:n}=this;for(this.lines+=t*(s>0?6+38*s:0);this.lines>=1;this.lines--){const e=Math.random()<.5?-1:1,r=Math.random()<.22,c=y.x+e*(r?a(3,7):a(1.7,5.6));n.emit(c-y.x,r?a(2.6,5):a(.06,.6),a(-34,-16),0,0,0,a(.8,1.15),a(.022,.04),.13+.1*s,0,G,0,i.r,i.g,i.b,.5+.4*s)}}passing(){const{course:t}=R,o=t.current.assets.obstacles;for(const s of t.items){if(!s.live||s.s>y.dist||s.s<=this.was)continue;const i=o[s.def],n=i.half[0]*i.half[1],e=t.itemX(s,i)-y.x;i.kind==="ramp"||n<1.2||Math.abs(e)>5+i.half[0]||this.gust(i.kind==="over"?0:Math.sign(e)||1,yt(n/5)*yt(y.speed/26))}}gust(t,o){const{particles:s}=this,i=Nt[this.at.id],n=y.speed;for(let e=0;e<5+11*o;e++)s.emit(t?t*a(1.2,1.9):a(-1.6,1.6),y.y+(t?a(.4,2.1):a(2.3,2.8)),a(-13,-3),t*.5,0,-n*.35,a(.35,.55),a(.014,.03),.11,0,G,0,i.r,i.g,i.b,.75,a(0,.12));if(t)for(let e=0;e<7*o;e++)this.ball(t*a(1,1.8),a(.05,.4),a(-3,-1),-t*a(.5,2.5),a(.5,1.8),-n*a(.4,.7),a(.4,.7),a(.03,.09),3)}ball(t,o,s,i,n,e,r,c,m,u=0,l=0){const{light:f}=this,[d,v,p]=this.at.spray.color;if(l){this.particles.emit(t,o,s,i,n,e,r,c,0,m,W,.4,.55*l,.78*l,l,1,u);return}this.particles.emit(t,o,s,i,n,e,r,c,0,m,W,.4,d*f.x,v*f.y,p*f.z,1,u)}piece(t,o){const{particles:s,sweets:i,light:n}=this,e=y.speed,{id:r}=this.at;for(this.moment+=t*o*{alpine:62,desert:90,city:2.4,space:14}[r];this.moment>=1;this.moment--){const c=Math.random()<.5?-1:1;if(!(r==="space"&&y.scene>.8))if(r==="alpine")this.ball(c*a(5.4,10.5)-y.x,a(-.2,.3),a(-40,-5),-c*a(0,1.2),a(1.5,5.8),-e*a(.55,.98),a(.9,1.6),Math.random()<.3?a(.3,.45):a(.12,.3),3.2,0,a(.85,1.05));else if(r==="desert"){const m=a(-46,-5),u=Math.sin((y.dist-m)*.05),l=Math.random()<.5?gt.desert.b:se;s.emit(a(-8,8)-y.x*.5,a(.04,.22)+Math.max(0,Math.abs(u)-.6),m,7+u*3,.1,u*5,a(.7,1.1),a(.04,.09),.16,0,G,0,l.r*n.x,l.g*n.y,l.b*n.z,.8)}else if(r==="city")s.emit(c*a(8,14),a(1.5,5),a(-60,-34),-c*.8,.1,-e*.35,2.4,a(1.2,2.2),.12,0,G,0,n.x,n.y,n.z,.32);else{const m=F.space[[1,2,5,3][Math.floor(Math.random()*4)]];i.emit(c*a(5.5,13),a(.5,8),a(-60,-30),0,a(-.3,.5),-e*.35,2.4,a(.18,.46),.25,0,dt,0,m.r,m.g,m.b,.75)}}}sparks(t){const{particles:o}=this,s=y.speed,{board:i,id:n}=this.at,e=i==="skateboard"||i==="rug";for(let r=0;r<t;r++){const c=Math.random(),m=Math.random()<.5?-1:1,u=F[n][r%2?0:3];o.emit(y.boardX+m*a(.12,.34),y.y,a(-.9,.3),m*a(.6,3.8),a(.4,3),-s*a(.86,1.1),a(.35,.7),a(.012,.024),.026,e?9:5,G,.3,e?1:u.r,e?.5+.35*c:u.g,e?.12+.3*c:u.b,-1)}}cheer(t,o,s,i,n=0,e){const{sweets:r}=this,c=y.speed,m=F[this.at.id],u=Math.round(12+20*i);for(let l=0;l<u;l++){const f=n?a(.15,1.35):l/u*Math.PI*2+a(-.12,.12),d=(l%2?2.6:4)*(.7+.5*i),v=e&&l%3?e:m[[0,3,2,1,5][l%5]];r.emit(t,o,s,Math.cos(f)*d*(n||1),Math.sin(f)*d*.8+2.6,-c-a(1.2,3.8),a(1.1,1.8),l%2?a(.075,.11):a(.06,.085),a(.5,1.1),3.4,l%2?dt:Dt,.9,v.r,v.g,v.b,.2,l*.003)}}gem(t,o,s,i){const{particles:n}=this,[e,r,c]=v0[t].color,m=y.speed;i=Math.min(i,-1.8);for(let u=0;u<60;u++){const l=u%3,f=u/60*Math.PI*2*5,d=2.2+l*1.7,v=l===0?.5:Math.random()*.35;n.emit(o,s,i,Math.cos(f)*d,Math.sin(f)*d+.8,-m-2.5-l*1.4,a(.8,1.4),a(.02,.036),.045,1.8,G,.9,e+(1-e)*v,r+(1-r)*v,c+(1-c)*v,u%2?1:-1,l*.09)}this.cheer(o,s,i,1,0,this.gemTint.setRGB(e,r,c)),this.ringAge=0,this.ringHard=.8}coin(t,o,s,i,n){const{particles:e}=this,r=Math.min(1,i/24),c=Math.round(9+13*r),m=y.speed,u=St[n%St.length]??F[this.at.id][3],{light:l}=this;s=Math.min(s,-1.3);for(let f=0;f<c;f++){const d=f/c*Math.PI*2+a(-.2,.2),v=a(1.6,3.4)*(1+r*.7),p=Math.random()*.4;e.emit(t,o,s,Math.cos(d)*v,Math.sin(d)*v+1.2,-m-a(3,8),a(.4,.7),a(.018,.04)*(1+r*.4),0,5,W,1.2,(u.r+(1-u.r)*p)*l.x,(u.g+(1-u.g)*p)*l.y,(u.b+(1-u.b)*p)*l.z,1)}}hit(t){this.hurtAge=0;const{particles:o,light:s}=this,i=y.speed,n=F[this.at.id],e=t*.7;for(let r=0;r<20;r++){const c=n[r%2?4:0];o.emit(e+a(-.5,.5),a(.2,1.3),a(-1.6,-1.2),t*a(0,3)+a(-2.2,2.2),a(1,4.8),-i-a(1,7),a(.6,1.2),a(.03,.08),0,10,G0,.4,c.r*s.x,c.g*s.y,c.b*s.z,1)}for(let r=0;r<14;r++)this.ball(e+a(-.6,.6),a(.1,.9),-1.8,t*a(0,2)+a(-1.6,1.6),a(.5,2.6),-i-a(.5,3),a(.5,.8),a(.07,.17),4)}land(t){this.ringAge=0,this.ringHard=.35+.65*t;const{particles:o}=this,s=y.speed,i=this.at.board==="hover",n=F.space[2],e=Math.round(14+26*t);for(let r=0;r<e;r++){const c=r/e*Math.PI*2,m=a(1.8,4.6)*(.5+.5*t),u=Math.cos(c),l=Math.sin(c),f=a(.8,2.6)*(.5+.5*t);i?o.emit(y.boardX+u*.4,.05,l*.6,u*m,f,-s*.95+l*m,a(.35,.7),a(.014,.026),.012,0,G,.9,n.r,n.g,n.b,-.9):this.ball(y.boardX+u*.45,.06,l*.7,u*m,f,-s*.95+l*m,a(.4,.7),r%3?a(.02,.05):a(.07,.13),6)}}glow(t,o,s){const{lights:i}=this;if(this.ringAge===0){const r=F[this.at.id][3];i.ringTint.copy(r)}this.ringAge+=t,this.hurtAge+=t;const n=Math.min(1,this.ringAge/.65),e=Math.min(1,this.hurtAge/1.3);i.ring.set(y.x+y.boardX,0,.5+3*this.ringHard*(1-(1-n)**2.4),(1-n)**1.2*this.ringHard),i.hurt.front=6+75*e,i.hurt.strength=e<1?Math.sin(Math.PI*Math.min(1,e*1.15+.06))**.8:0,e>.8&&(i.hurt.strength*=(1-e)/.2),i.update(o,s,this.ribbons)}passage(t){const{gate:o,door:s,before:i,after:n,portal:e,lights:r,pal:c}=this,m=R.worlds.length,u=this.warm<m,l=Math.max(1,Math.floor((y.dist-90)/Rt)+1);if(this.warm<=m&&(this.border=-1),this.border!==l){this.border=l;const g=(u?R.worlds[this.warm]:R.worldAt(l-1)).world,A=u?R.worlds[this.warm]:R.worldAt(l),w=F[g.id],M=F[A.world.id];this.from=g.id,this.to=A.world.id;for(let b=0;b<6;b++)c[b].copy(w[b]),c[b+$].copy(M[b]);c[Z].set(kt),c[st].copy(Ft[this.from]),c[st+$].copy(Ft[this.to]),o.geometry=this.gates.get(this.to),i.geometry=this.sets.get(this.from),n.geometry=this.sets.get(this.to),n.geometry.setDrawRange(0,1/0),u||i.geometry.setDrawRange(0,i.geometry.userData.short),e.uniforms.front.value=A.sky.front,e.uniforms.uHaze.value=A.sky.haze??-100,e.uniforms.uNextFog.value.setRGB(...A.world.atmosphere.fog.color),e.uniforms.uGlow.value.copy(M[3]),r.from[0].copy(w[5]),r.from[1].copy(w[3]),r.to[0].copy(M[5]),r.to[1].copy(M[3])}const f=y.dist-l*Rt,d=-f,v=N.uVeil.value;for(const g of[o,i,n])g.position.z=f;s.position.z=f-.4,ot.uGateAt.value.set(-y.x,-y.y,f),ot.uVeil.value=Math.max(v*(.32+.68*X(14,26,f)),X(tt-90,tt,d)),o.visible=d<tt&&f<27||u,i.visible=d<tt&&f<24||u,n.visible=d<64&&f<76||u;const p=X(12,44,d);e.uniforms.uOpen.value=p,s.visible=p>.005&&d<tt||u,this.warm++,this.turn=X(-46,46,f),this.ribbons=v>0?this.ribbons+t*y.speed*1.5:0,t&&f>40&&f<60&&this.burst!==l&&(this.burst=l,this.arrive()),this.glow(t,f,v*v*(3-2*v))}arrive(){const{sweets:t}=this,o=F[this.to],s=y.speed;for(let i=0;i<48;i++){const n=i/24*Math.PI*2,e=i>=24,r=e?2.6:3.8,c=o[e?[1,5][i%2]:[0,3,2][i%3]],m=Math.cos(n)*r,u=3+Math.sin(n)*r*.8;t.emit(m-y.x*.6,Math.max(.3,u),-26-(e?6:0),Math.cos(n)*1.7,Math.sin(n)*1.5+.5,-s*.3,a(1.7,2.3),e?.15:.25,a(.3,.6),.5,e?Dt:dt,0,c.r,c.g,c.b,.25,i%24*.008)}}}const oe={snowboard:60,rug:40,skateboard:9,hover:0},ie={snowboard:200,rug:190,skateboard:70,hover:110};export{ne as FxSystem};
