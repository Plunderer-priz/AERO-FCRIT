import{V as X,W as De,L as Me,S as xe,M as N,B as de,a as oe,b as Ee,O as $e,D as Lt,U as It,c as io,d as Se,e as le,f as co,R as Bt,g as Wt,h as kt,i as ft,j as Nt,H as at,C as lo,k as me,F as uo,N as fo,l as Ht,I as ho,m as Oe,n as st,o as $t,p as vo,q as He,r as po,P as nt,s as Y,Q as mo,t as ht,G as te,u as xo,v as je,T as Ze,w as Xe,x as yo,y as wo,z as go,A as bo,E as Mo,J as So,K as ko,X as zo,Y as zt,Z as Pt,_ as At,$ as Po,a0 as Ao,a1 as Fo}from"./craft-0hw3DJfI.js";const Ge=`
  uniform sampler2D uHills;
  uniform vec3 uHillsAt; // middle x, middle z, size
  uniform highp sampler2DShadow uShadow;
  uniform mat4 uShadowAt;
  float hills(vec3 p) { return texture(uHills, (p.xz - uHillsAt.xy) / uHillsAt.z + 0.5).r; }
  float sunlit(vec3 p) {
    float open = hills(p);
    vec3 q = (uShadowAt * vec4(p, 1.0)).xyz;
    vec2 e = abs(q.xy - 0.5);
    float inside = smoothstep(0.5, 0.42, max(e.x, e.y));
    if (inside > 0.0 && open > 0.0) {
      vec2 s = 0.9 / vec2(textureSize(uShadow, 0));
      float z = q.z - 0.0015;
      float n = texture(uShadow, vec3(q.xy + s * vec2(0.5, 1.5), z)) + texture(uShadow, vec3(q.xy + s * vec2(-1.5, 0.5), z))
        + texture(uShadow, vec3(q.xy + s * vec2(1.5, -0.5), z)) + texture(uShadow, vec3(q.xy + s * vec2(-0.5, -1.5), z));
      open *= mix(1.0, n * 0.25, inside);
    }
    return open;
  }`,Qe=2400;function To(o,t,a,{city:s,HEIGHT:p,cutouts:f,few:c}){const r=a.uSunDir.value,i=new X(r.x,Math.max(r.y,s?.5:.42),r.z).normalize(),l=new De(192,192,{depthBuffer:!1,minFilter:Me,magFilter:Me}),m=new xe({depthTest:!1,depthWrite:!1,defines:s?{CITY:1}:{},uniforms:{...a,uRay:{value:i}},vertexShader:"varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 vUv;
      uniform vec3 uHillsAt, uRay;${p}
      void main() {
        vec2 at = uHillsAt.xy + (vUv - 0.5) * uHillsAt.z;
        vec3 p = vec3(at.x, max(ground(vec2(at.x, -at.y)), 0.0) + 1.0, at.y);
        float open = 1.0, t = 14.0;
        for (int i = 0; i < 15; i++) {
          vec3 q = p + uRay * t;
          open = min(open, (q.y - ground(vec2(q.x, -q.z))) / (t * 0.09) + 0.5);
          t *= 1.32;
        }
        gl_FragColor = vec4(vec3(smoothstep(0.0, 1.0, open)), 1.0);
      }`}),x=new N(new de().setAttribute("position",new oe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),m);x.frustumCulled=!1;const u=new Ee;u.add(x);const y=new $e,g=c?1024:1536,b=new De(g,1024,{depthTexture:new Lt(g,1024,It)});b.depthTexture.compareFunction=io,b.depthTexture.minFilter=b.depthTexture.magFilter=Me;const h=new $e(-125,125,66,-66,1,700);h.layers.set(1);const E=new Se({fog:!1,colorWrite:!1}),P=new Ee;f.forEach(L=>P.add(L));const D=new le().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C=new X;let A=null,S=null;return Object.assign(a,{uHills:{value:l.texture},uHillsAt:{value:new X(0,0,Qe)},uShadow:{value:b.depthTexture},uShadowAt:{value:new le}}),m.uniforms.uHillsAt=a.uHillsAt,{reset:()=>A=S=null,update(L){const $=Math.floor(L/75)*75,d=Math.floor(L/7)*7;if($===A&&d===S)return;const M=o.autoClear;o.autoClear=!1,$!==A&&(A=$,a.uHillsAt.value.set(0,-$-Qe/2+150,Qe),o.setRenderTarget(l),o.render(u,y)),d!==S&&(S=d,C.set(0,8,-d-88),h.position.copy(i).multiplyScalar(350).add(C),h.lookAt(C),h.updateMatrixWorld(),a.uShadowAt.value.multiplyMatrices(D,h.projectionMatrix).multiply(h.matrixWorldInverse),o.setRenderTarget(b),o.clear(),t.overrideMaterial=E,o.render(t,h),t.overrideMaterial=null,f.length&&o.render(P,h)),o.autoClear=M,o.setRenderTarget(null)},dispose(){l.dispose(),b.dispose(),b.depthTexture.dispose(),m.dispose(),E.dispose(),x.geometry.dispose()}}}const ke=256,Re=new Float32Array(ke*ke);let Je=20260132;for(let o=0;o<Re.length;o++)Je=Je*16807%2147483647,Re[o]=Je/2147483647;function Co(o,t){let a=0,s=1,p=0,f=0;for(let c=0;c<6;c++){const r=Math.floor(o),i=Math.floor(t),l=o-r,m=t-i,x=l*l*l*(l*(l*6-15)+10),u=m*m*m*(m*(m*6-15)+10),y=(C,A)=>Re[(i+A&255)*ke+(r+C&255)],g=y(0,0),b=y(1,0),h=y(0,1),E=y(1,1),P=g-b-h+E;p+=30*l*l*(l*(l-2)+1)*(b-g+P*u),f+=30*m*m*(m*(m-2)+1)*(h-g+P*x),a+=s*(g+(b-g)*x+(h-g)*u+P*x*u)/(1+p*p+f*f),s*=.46;const D=1.6*o-1.2*t;t=1.2*o+1.6*t,o=D}return a}const Do=`
  uniform highp sampler2D uLattice;
  float cell(ivec2 p) { return texelFetch(uLattice, p & 255, 0).r; }
  float erosion(vec2 p) {
    float a = 0.0, b = 1.0;
    vec2 s = vec2(0.0);
    for (int i = 0; i < 6; i++) {
      ivec2 q = ivec2(floor(p));
      vec2 f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
      float A = cell(q), B = cell(q + ivec2(1, 0)), C = cell(q + ivec2(0, 1)), D = cell(q + ivec2(1, 1));
      float k = A - B - C + D;
      s += 30.0 * f * f * (f * (f - 2.0) + 1.0) * (vec2(B - A, C - A) + k * u.yx);
      a += b * (A + (B - A) * u.x + (C - A) * u.y + k * u.x * u.y) / (1.0 + dot(s, s));
      b *= 0.46;
      p = vec2(1.6 * p.x - 1.2 * p.y, 1.2 * p.x + 1.6 * p.y);
    }
    return a;
  }`;function Eo(){const o=new ft(Re,ke,ke,Bt,uo);return o.minFilter=o.magFilter=fo,o.needsUpdate=!0,o}const rt=o=>o*o*(3-2*o);function it(o,t,a,s){const p=Math.floor(o),f=Math.floor(t),c=rt(o-p),r=rt(t-f),i=(m,x)=>Re[((f+x)%a+s&255)*ke+((p+m)%a+s*7&255)],l=i(0,0)+(i(1,0)-i(0,0))*c;return l+(i(0,1)+(i(1,1)-i(0,1))*c-l)*r}function Ro(o){const a=new Float32Array(65536),s=new Float32Array(256*256);for(let i=0;i<256;i++)for(let l=0;l<256;l++){let m=0,x=0;for(let u=0,y=4,g=.5;u<6;u++,y*=2,g*=.5){const b=it(l/256*y,i/256*y,y,u*11+3);m+=b*g,x+=(1-Math.abs(2*b-1))*g}a[i*256+l]=m,s[i*256+l]=x}const p=new Uint8Array(256*256*4),f=(i,l)=>a[(l+256)%256*256+(i+256)%256]+s[(l+256)%256*256+(i+256)%256]*.6,c=i=>Math.min(255,Math.max(0,i*255));for(let i=0;i<256;i++)for(let l=0;l<256;l++)p.set([c(a[i*256+l]),c(s[i*256+l]),c(.5+(f(l-1,i)-f(l+1,i))*2.2),c(.5+(f(l,i-1)-f(l,i+1))*2.2)],(i*256+l)*4);const r=new ft(p,256,256,Nt);return r.wrapS=r.wrapT=Wt,r.magFilter=Me,r.minFilter=Ht,r.generateMipmaps=!0,r.anisotropy=o,r.needsUpdate=!0,r}function qo(){const t=new Uint8Array(32768),a=(p,f,c,r,i)=>{const l=Math.floor(c),m=it(p,f,r,i+l%r*13);return m+(it(p,f,r,i+(l+1)%r*13)-m)*rt(c-l)};for(let p=0;p<32;p++)for(let f=0;f<32;f++)for(let c=0;c<32;c++){let r=0;for(let i=4,l=.55;i<=16;i*=2,l*=.5)r+=a(c/32*i,f/32*i,p/32*i,i,i)*l;t[(p*32+f)*32+c]=Math.min(255,r/.9625*255)}const s=new co(t,32,32,32);return s.format=Bt,s.wrapS=s.wrapT=s.wrapR=Wt,s.minFilter=s.magFilter=Me,s.unpackAlignment=1,s.needsUpdate=!0,s}const Ft=[58e-7,135e-7,331e-7],Uo=[65e-8,188e-8,85e-9],Ie=636e4,Tt=642e4;function Lo(o,{dust:t=1,tint:a=[1,1,1],power:s=20}){const p=9e-6*t,f=96,c=48,r=o[1]/Math.hypot(...o),i=Math.sqrt(1-r*r),l=(P,D,C,A)=>{const S=P*C+D*A;return-S+Math.sqrt(Math.max(S*S-(P*P+D*D)+Tt*Tt,0))};function m(P,D,C){const A=Math.hypot(P,D,C),S=(P*i+D*r)/A,L=l(0,A,Math.sqrt(Math.max(1-S*S,0)),S),$=[0,0,0];let d=0;for(let M=1;M<=7;M++){const k=L*(M/7)**2,F=(d+k)/2,R=Math.max(Math.sqrt(A*A+F*F+2*A*F*S)-Ie,0),H=k-d;$[0]+=Math.exp(-R/8e3)*H,$[1]+=Math.exp(-R/1200)*H,$[2]+=Math.max(0,1-Math.abs(R-25e3)/15e3)*H,d=k}return $}const x=P=>Ft.map((D,C)=>Math.exp(-(D*P[0]+p*1.1*P[1]+Uo[C]*P[2]))),u=new Uint16Array(f*c*4),y=.76,g=(P,D)=>{const C=D*D*Math.PI*.5,A=P*Math.PI,S=[Math.cos(C)*Math.cos(A),Math.sin(C),Math.cos(C)*Math.sin(A)],L=S[0]*i+S[1]*r,$=3/(16*Math.PI)*(1+L*L),d=3/(8*Math.PI)*((1-y*y)*(1+L*L))/((2+y*y)*(1+y*y-2*y*L)**1.5),M=Ie+200,k=l(0,M,Math.cos(C),S[1]),F=[0,0,0],R=[0,0,0],H=[0,0,0];let B=0;for(let I=1;I<=16;I++){const G=k*(I/16)**2,ee=(B+G)/2,re=[S[0]*ee,M+S[1]*ee,S[2]*ee],ae=Math.max(Math.hypot(...re)-Ie,0),j=Math.exp(-ae/8e3)*(G-B),fe=Math.exp(-ae/1200)*(G-B),ye=Math.max(0,1-Math.abs(ae-25e3)/15e3)*(G-B),se=m(...re),Pe=x([F[0]+j/2+se[0],F[1]+fe/2+se[1],F[2]+ye/2+se[2]]);for(let Q=0;Q<3;Q++)R[Q]+=Pe[Q]*j,H[Q]+=Pe[Q]*fe;F[0]+=j,F[1]+=fe,F[2]+=ye,B=G}return Ft.map((I,G)=>s*a[G]*(R[G]*I*($+.035)+H[G]*p*(d+.02)))};for(let P=0;P<c;P++)for(let D=0;D<f;D++){const C=g(D/(f-1),P/(c-1)),A=(P*f+D)*4;for(let S=0;S<3;S++)u[A+S]=kt.toHalfFloat(C[S]);u[A+3]=kt.toHalfFloat(1)}const b=new ft(u,f,c,Nt,at);b.magFilter=b.minFilter=Me,b.wrapS=b.wrapT=lo,b.needsUpdate=!0;const h=x(m(0,Ie+200,0)),E=Math.max(...h);return{map:b,sun:new me(...h.map((P,D)=>P/E*a[D])),haze:new me(...g(.3,.12)),zenith:new me(...g(.5,.85)),front:new me(...g(.15,.5)),back:new me(...g(.95,.45))}}const ze=`
  uniform sampler2D uSky;
  uniform sampler2D uSurface;
  uniform vec3 uSun, uSunDir;
  uniform float uTime, uHaze;
  vec3 sky(vec3 dir) {
    float up = clamp(dir.y, 0.0, 1.0);
    float az = acos(clamp(dot(normalize(dir.xz + 1e-5), normalize(uSunDir.xz)), -1.0, 1.0)) / 3.14159;
    return texture(uSky, vec2(az, sqrt(asin(up) / 1.5708)) * vec2(95.0, 47.0) / vec2(96.0, 48.0) + vec2(0.5 / 96.0, 0.5 / 48.0)).rgb;
  }
  // Soft light from the whole sky on a surface, without looking the sky up
  uniform vec3 uZenith, uFront, uBack;
  vec3 ambient(vec3 n) { return mix(mix(uBack, uFront, 0.5 + 0.5 * dot(n.xz, normalize(uSunDir.xz))), uZenith, smoothstep(-0.1, 0.95, n.y)); }
  // Air between you and a point: thick low down, thin high up
  vec3 haze(vec3 c, vec3 view, float far, float y) {
    float f = 1.0 - exp(-pow(far * uHaze * mix(1.0, 0.45, smoothstep(0.0, 180.0, y)), 1.3));
    return mix(c, sky(normalize(vec3(view.x, max(view.y, 0.02), view.z))), min(f, 0.965));
  }`,ve=256;function Io(){const o=document.createElement("canvas");o.width=ve*4,o.height=512;const t=o.getContext("2d");let a=7;const s=()=>(a=a*16807%2147483647)/2147483647,p=r=>`rgb(${Math.round(Math.min(Math.max(r,0),1)*255)},255,0)`,f=(r,i,l,m,x,u)=>{t.strokeStyle=p(u),t.lineWidth=x,t.beginPath(),t.moveTo(r,i),t.lineTo(l,m),t.stroke()};t.fillStyle="#000",t.fillRect(0,0,o.width,512),t.lineCap="round";for(const[r,i,l,m]of[[0,112,8,.34],[1,84,12,.5]]){t.save(),t.beginPath(),t.rect(r*ve,0,ve,512),t.clip();const x=r*ve+ve/2;t.fillStyle=p(.16),t.beginPath(),t.moveTo(x-6,512),t.lineTo(x,20),t.lineTo(x+6,512),t.fill();for(let u=470;u>12;u-=l*(.45+u/512*.75)){const y=i*((u-4)/470)**.86;for(const g of[-1,1,-.55,.5]){const b=y*g*(.66+s()*.42),h=Math.abs(b),E=h*(m+s()*.16);f(x,u,x+b*.9,u+E,2,.2);const P=Math.ceil(h/2.6);for(let D=1;D<=P;D++){const C=D/P,A=x+b*C,S=u+E*C**1.35,L=6+9*(1-C*.5)*(u/512+.35);f(A,S,A+Math.sign(b)*L*(.25+s()*.5),S+L*(.35+s()*.75),2.1,.2+C*.42+s()*.24),D%2&&f(A,S,A+Math.sign(b)*L*.5,S-L*.3*s(),1.8,.45+C*.4+s()*.2)}}}t.restore()}for(let r=0;r<1500;r++){const i=s()*6.283,l=Math.sqrt(s()),m=.84+.16*Math.sin(i*5+1)*Math.cos(i*3),x=ve*2.5+Math.cos(i)*l*112*m,u=300+Math.sin(i)*l*200*m;t.fillStyle=p(.2+(1-(u-100)/400)*.5+s()*.28),t.beginPath(),t.ellipse(x,Math.min(u,506),4+s()*5,2.5+s()*3,s()*3,0,7),t.fill()}for(let r=0;r<130;r++){const i=ve*3.5+(s()-.5)*120,l=(s()-.5)*110,m=180+s()*310;t.strokeStyle=p(.35+s()*.5),t.lineWidth=2.5+s()*2.5,t.beginPath(),t.moveTo(i,512),t.quadraticCurveTo(i+l*.2,512-m*.6,i+l,512-m),t.stroke()}const c=new $t(o);return c.colorSpace=vo,c.minFilter=Ht,c.anisotropy=4,c}function Bo(){const o=[],t=[],a=[];for(let p=0;p<3;p++){const f=p/3*Math.PI,[c,r]=[Math.cos(f)/2,Math.sin(f)/2];for(const[i,l]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])o.push(c*i,l,r*i),t.push(-r*2,0,c*2),a.push(i/2+.5,l)}const s=new de;return s.setAttribute("position",new oe(new Float32Array(o),3)),s.setAttribute("normal",new oe(new Float32Array(t),3)),s.setAttribute("uv",new oe(new Float32Array(a),2)),s}function Ct(o,t){const a=Bo();a.setAttribute("aKind",new ho(new Float32Array(t),1)),o.uPlants??(o.uPlants={value:Io()});const s=`
    attribute float aKind;
    varying vec2 vUv;
    varying vec3 vPos, vOut, vFace, vFoot;
    varying float vKind;
    uniform float uTime;
    void main() {
      mat4 m = modelMatrix * instanceMatrix;
      vFoot = m[3].xyz;
      // Plants grow in far away instead of popping up
      float near = aKind > 2.5 ? smoothstep(105.0, 70.0, distance(cameraPosition, vFoot)) : smoothstep(540.0, 430.0, distance(cameraPosition, vFoot));
      #ifdef SHADE
      near = 1.0;
      #endif
      vec4 w = m * vec4(position * near, 1.0);
      float h = w.y - vFoot.y;
      w.x += sin(uTime * 1.4 + vFoot.x + vFoot.z * 0.3) * h * uv.y * 0.012;
      vPos = w.xyz;
      vFace = normalize(mat3(m) * normal);
      vOut = vec3(w.x - vFoot.x, 0.0, w.z - vFoot.z) / max(length(m[0].xyz) * 0.5, 1e-3);
      vKind = aKind;
      vUv = vec2((aKind + clamp(uv.x, 0.01, 0.99)) * 0.25, uv.y);
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,p=new xe({uniforms:o,side:Oe,alphaToCoverage:!0,vertexShader:s,fragmentShader:`
      varying vec2 vUv;
      varying vec3 vPos, vOut, vFace, vFoot;
      varying float vKind;
      uniform sampler2D uPlants;${ze}${Ge}
      void main() {
        vec2 t = texture(uPlants, vUv).rg;
        vec3 view = vPos - cameraPosition;
        float far = length(view);
        view /= far;
        // soft cut-out; a plane seen edge-on fades out
        float a = t.g * smoothstep(0.06, 0.3, abs(dot(vFace, view)));
        float cut = mix(0.5, 0.24, smoothstep(25.0, 260.0, far));
        a = clamp((a - cut) / max(fwidth(a), 0.02) + 0.5, 0.0, 1.0);
        if (a < 0.08) discard;
        float bright = t.r / max(t.g, 0.05);
        float high = vUv.y;
        bool grass = vKind > 2.5;
        float seed = fract(sin(dot(vFoot.xz, vec2(12.99, 78.23))) * 43758.5);
        vec3 leaf = grass ? mix(vec3(0.07, 0.095, 0.03), vec3(0.19, 0.16, 0.08), seed * 0.7 + high * 0.3)
          : vKind > 1.5 ? mix(vec3(0.055, 0.085, 0.03), vec3(0.12, 0.115, 0.04), seed) : mix(vec3(0.026, 0.05, 0.028), vec3(0.06, 0.075, 0.033), seed);
        leaf *= 0.35 + bright * 1.15;
        float inner = mix(0.35, 1.0, clamp(length(vOut) * 0.75 + high * 0.55, 0.0, 1.0)) * mix(0.5, 1.0, smoothstep(0.0, 0.35, high));
        if (grass) inner = mix(0.45, 1.0, high);
        vec3 n = normalize(vOut * 1.1 - view * 0.35 + vec3(0.0, 0.55, 0.0));
        float sun = grass ? sunlit(vFoot + vec3(0.0, 0.5, 0.0)) : hills(vPos);
        float through = pow(max(dot(view, uSunDir), 0.0), 4.0) * (1.0 - inner * 0.35); // light shining through the needles
        vec3 c = leaf * (uSun * sun * (max(dot(n, uSunDir) * 0.75 + 0.25, 0.0) * inner + through * (grass ? 0.3 : 0.38)) + ambient(n) * 1.9 * inner);
        gl_FragColor = vec4(haze(c, view, far, vPos.y), a);
      }`}),f=new xe({uniforms:o,defines:{SHADE:1},side:Oe,vertexShader:s,fragmentShader:"varying vec2 vUv; uniform sampler2D uPlants; void main() { if (texture(uPlants, vUv).g < 0.4) discard; gl_FragColor = vec4(1.0); }"}),c=new st(a,p,t.length),r=new st(a,f,t.length);return r.instanceMatrix=c.instanceMatrix,r.frustumCulled=!1,r.layers.enable(1),{mesh:c,cutout:r,dispose(){o.uPlants.value.dispose(),f.dispose(),r.dispose()}}}const Wo={garuda:{city:!1,sunAt:[-.5,.2,-.87],air:{dust:1.1,power:17},haze:.00125,sunPower:5.2,craft:[1.6,1.45,1.3],exposure:.92},thestral:{city:!0,sunAt:[-.3,.085,-.95],air:{dust:2,power:17,tint:[1.12,.6,.64]},haze:.0023,sunPower:4.4,craft:[2.5,2,1.95],exposure:1.05}},be=(o,t,a)=>{const s=Math.min(Math.max((a-o)/(t-o),0),1);return s*s*(3-2*s)},ce=o=>o<200?0:be(0,.6,Math.sin((o-260)*.00698));function V(o,t,a){if(o)return 0;const{sin:s,abs:p,max:f,min:c}=Math,r=p(t),i=ce(a),l=3.2*s(t*.045+a*.021)+2.6*s(a*.037-t*.028+1.7)+1.4*s(t*.11+a*.083),m=(6+9*c(f(a,0)/1500,1))*f(0,s(a*.01122-2.9))**8*(1-i),x=i*(t<0?1:1-be(60,170,r));let u=(l*.55+1)*(1-x)+(l*.3-6.5)*x+m;if(r>24){const g=Co(t*.0042+7.3,a*.0042+3.1);u+=(be(24,120,r)*(3+36*g*g)+be(90,430,r)*300*g*g)*(t<0?1-.93*i:1)}const y=(1-be(120,215,a))*(1-be(16,46,r));return u*(1-y)+1.3*y}const ct=`${Do}
  float coast(float d) { return d < 200.0 ? 0.0 : smoothstep(0.0, 0.6, sin((d - 260.0) * 0.00698)); }
  float ground(vec2 p) {
    float x = p.x, d = p.y, ax = abs(x), sea = coast(d);
    float e = erosion(vec2(x * 0.0042 + 7.3, d * 0.0042 + 3.1));
    #ifdef CITY
    // A flat city with a quay on the left and mountains behind it
    float bay = sea * smoothstep(-18.5, -19.5, x);
    return mix(0.0, -6.0, bay) + smoothstep(130.0, 480.0, ax) * 260.0 * e * e * (x < 0.0 ? 1.0 - 0.93 * sea : 1.0);
    #else
    float roll = 3.2 * sin(x * 0.045 + d * 0.021) + 2.6 * sin(d * 0.037 - x * 0.028 + 1.7) + 1.4 * sin(x * 0.11 + d * 0.083);
    float ridge = (6.0 + 9.0 * min(max(d, 0.0) / 1500.0, 1.0)) * pow(max(0.0, sin(d * 0.01122 - 2.9)), 8.0) * (1.0 - sea);
    float open = sea * (x < 0.0 ? 1.0 : 1.0 - smoothstep(60.0, 170.0, ax));
    float h = mix(roll * 0.55 + 1.0, roll * 0.3 - 6.5, open) + ridge;
    h += (smoothstep(24.0, 120.0, ax) * (3.0 + 36.0 * e * e) + smoothstep(90.0, 430.0, ax) * 300.0 * e * e) * (x < 0.0 ? 1.0 - 0.93 * sea : 1.0);
    float flatten = (1.0 - smoothstep(120.0, 215.0, d)) * (1.0 - smoothstep(16.0, 46.0, ax));
    return mix(h, 1.3, flatten);
    #endif
  }`;function No(o,t){const a=Lo(o.sunAt,o.air);return{uSky:{value:a.map},uSurface:{value:Ro(t)},uLattice:{value:Eo()},uSun:{value:a.sun.clone().multiplyScalar(o.sunPower)},uSunDir:{value:new X(...o.sunAt).normalize()},uHaze:{value:o.haze},uZenith:{value:a.zenith},uFront:{value:a.front},uBack:{value:a.back},uTime:{value:0},uNear:{value:0},air:a}}const Ce=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>`;function Ho(o,t){const a=new N(new He(600,32,20),new xe({uniforms:o,side:po,depthWrite:!1,defines:t?{CITY:1}:{},vertexShader:"varying vec3 vDir; void main() { vDir = position; gl_Position = (projectionMatrix * modelViewMatrix * vec4(position, 1.0)).xyww; }",fragmentShader:`varying vec3 vDir;${ze}
        void main() {
          vec3 dir = normalize(vDir);
          vec3 c = sky(dir);
          float s = dot(dir, uSunDir);
          c += uSun * (smoothstep(0.99925, 0.99965, s) * 9.0 + pow(max(s, 0.0), 700.0) * 0.5);
          if (dir.y > 0.02) {
            // thin high cloud
            vec2 p = dir.xz / (dir.y + 0.14) * 0.16 + vec2(uTime * 0.0012, 0.0);
            float n = texture(uSurface, p * vec2(1.0, 2.2)).r * 0.6 + texture(uSurface, p * 2.7 + 0.3).r * 0.4;
            float cloud = smoothstep(0.5, 0.72, n) * smoothstep(0.02, 0.22, dir.y);
            c = mix(c, c * 1.25 + uSun * (0.035 + pow(max(s, 0.0), 6.0) * 0.16), cloud * 0.7);
            #ifdef CITY
            vec2 q = floor(dir.xz / (dir.y + 0.3) * 190.0);
            c += step(0.9975, fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453)) * smoothstep(0.25, 0.6, dir.y) * 0.5;
            #endif
          }
          gl_FragColor = vec4(c, 1.0);${Ce}
        }`}));return a.renderOrder=10,a.frustumCulled=!1,a}const Dt=`
  float ggx(vec3 n, vec3 v, vec3 l, float rough) {
    vec3 h = normalize(v + l);
    float a = rough * rough, a2 = a * a;
    float nh = max(dot(n, h), 0.0), nl = max(dot(n, l), 0.0), nv = max(dot(n, v), 0.05);
    float d = nh * nh * (a2 - 1.0) + 1.0;
    float k = a * 0.5;
    float f = 0.04 + 0.96 * pow(1.0 - clamp(dot(h, v), 0.0, 1.0), 5.0);
    return a2 / (3.14159 * d * d) * f * 0.25 / ((nl * (1.0 - k) + k) * (nv * (1.0 - k) + k)) * nl;
  }`,$o=3,ue={w:330,l:480,back:30},Et=`
    #ifdef FAR
    if (abs(vPos.x) < ${(ue.w/2-1).toFixed(1)} && vPos.z < uNear + ${(ue.back-1).toFixed(1)} && vPos.z > uNear - ${(ue.l-ue.back-1).toFixed(1)}) discard;
    #endif`;function Rt(o,t,a,s){const p=a?s?18:11:$o,f=a?2600:ue.w,c=a?1900:ue.l,r=new nt(f,c,Math.round(f/p),Math.round(c/p)).rotateX(-Math.PI/2).translate(0,0,-c/2+ue.back),i={...t&&{CITY:1},...a&&{FAR:1},STEP:a?"6.0":"1.5"},l=new N(r,new xe({uniforms:o,defines:i,vertexShader:`
        varying vec3 vPos;
        varying vec3 vN;${ct}
        void main() {
          vec3 p = (modelMatrix * vec4(position, 1.0)).xyz;
          vec2 g = vec2(p.x, -p.z);
          p.y = ground(g);
          vN = vec3(p.y - ground(g + vec2(STEP, 0.0)), STEP, ground(g + vec2(0.0, STEP)) - p.y);
          vPos = p;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        varying vec3 vPos;
        varying vec3 vN;
        uniform float uNear;${ze}${Ge}${Dt}
        void main() {${Et}
          vec3 view = vPos - cameraPosition;
          float far = length(view);
          view /= far;
          vec3 flatN = normalize(vN), n = flatN, c;
          // Three-way projection, so cliffs are not smeared. Flat ground needs one.
          vec3 w = pow(abs(n), vec3(5.0));
          w /= w.x + w.y + w.z;
          vec4 plain = vec4(0.5, 0.62, 0.5, 0.5);
          // Far away the fine pattern would show as a grid, so it fades to its average
          float fade = smoothstep(70.0, 260.0, far);
          vec4 tx = plain, ty = plain, tz = plain;
          vec4 bx = plain, by = texture(uSurface, vPos.xz * 0.011), bz = plain;
          if (fade < 1.0) ty = mix(texture(uSurface, vPos.xz * 0.085), plain, fade);
          if (w.y < 0.97) {
            bx = texture(uSurface, vPos.zy * 0.011), bz = texture(uSurface, vPos.xy * 0.011);
            if (fade < 1.0) tx = mix(texture(uSurface, vPos.zy * 0.085), plain, fade), tz = mix(texture(uSurface, vPos.xy * 0.085), plain, fade);
          }
          vec4 fine = tx * w.x + ty * w.y + tz * w.z, big = bx * w.x + by * w.y + bz * w.z;
          float lit = sunlit(vPos);
          #ifdef CITY
          if (flatN.y > 0.985 && vPos.y > -0.5) {
            // A street: worn asphalt with lane markings, wet patches and a pavement
            vec2 g = vPos.xz;
            float ax = abs(g.x), px = far * 0.0014 + 0.02;
            vec4 grit = mix(texture(uSurface, g * 0.45), plain, smoothstep(15.0, 60.0, far));
            float walk = smoothstep(12.6 - px, 12.6 + px, ax);
            float puddle = smoothstep(0.5, 0.64, by.r + (ty.r - 0.5) * 0.25) * (1.0 - walk * 0.7);
            float tar = smoothstep(0.52, 0.55, texture(uSurface, g * vec2(0.03, 0.013) + 0.2).g); // repaired strips
            vec3 stone = vec3(0.042, 0.043, 0.05) * (0.55 + ty.r * 0.5 + grit.r * 0.55) * mix(1.0, 0.72, tar);
            // slabs, darker in the joints
            vec2 slab = abs(fract(g / vec2(1.5, 1.5)) - 0.5) * 1.5;
            float joint = smoothstep(0.03 + px, 0.0, 0.75 - max(slab.x, slab.y)) * smoothstep(0.25, 0.05, px);
            stone = mix(stone, vec3(0.115, 0.105, 0.105) * (0.6 + ty.r * 0.4 + grit.r * 0.35) * (1.0 - joint * 0.55), walk);
            stone = mix(stone, vec3(0.19, 0.18, 0.175), smoothstep(0.17 + px, 0.17, abs(ax - 12.45)) * 0.8); // kerb
            float worn = smoothstep(0.22, 0.5, grit.g) * smoothstep(0.25, 0.5, ty.g);
            float mark = smoothstep(0.09 + px, 0.09, ax) * step(0.5, fract(g.y / 8.0)) + smoothstep(0.07 + px, 0.07, abs(ax - 11.5)) + smoothstep(0.07 + px, 0.07, abs(ax - 5.8)) * step(0.66, fract(g.y / 6.0));
            stone = mix(stone, vec3(0.85, 0.83, 0.78), min(mark, 1.0) * mix(0.35, 1.0, worn) * min(0.11 / px, 1.0));
            n = normalize(vec3((ty.b - 0.5) * 0.35 + (grit.b - 0.5) * 0.5, 1.0, (ty.a - 0.5) * 0.35 + (grit.a - 0.5) * 0.5));
            n = normalize(mix(n, vec3(0.0, 1.0, 0.0), puddle * 0.93));
            vec3 r = reflect(view, n);
            float f = (0.03 + 0.97 * pow(1.0 - clamp(dot(-view, n), 0.0, 1.0), 5.0)) * mix(0.035, 0.8, puddle);
            // the sides of the street reflect dark towers, the middle the open sky
            float open = mix(0.3, 1.0, smoothstep(0.5, 0.05, abs(r.x) - r.y * 0.4));
            c = stone * ((uZenith * 1.3 + vec3(0.3, 0.29, 0.34)) + uSun * lit * 0.12) * mix(1.0, 0.5, puddle);
            c += sky(vec3(r.x, abs(r.y), r.z)) * f * open * mix(0.5, 1.0, puddle);
            c += uSun * ggx(n, -view, uSunDir, mix(0.34, 0.13, puddle)) * mix(0.006, 0.35, puddle) * mix(0.1, 1.0, lit);
            gl_FragColor = vec4(haze(c, view, far, vPos.y), 1.0);${Ce}
            return;
          }
          #endif
          // Which material: sand, grass and forest, bare rock, snow
          float rock = smoothstep(0.88, 0.70, flatN.y + (big.r - 0.5) * 0.35 + (fine.g - 0.5) * 0.1);
          float snow = smoothstep(62.0, 104.0, vPos.y + (big.r - 0.5) * 90.0) * smoothstep(0.52, 0.74, flatN.y + (fine.r - 0.5) * 0.25);
          float shore = 1.0 - smoothstep(0.35, 1.5, vPos.y + fine.r * 0.6);
          float forest = smoothstep(0.42, 0.56, big.g) * smoothstep(7.0, 16.0, vPos.y) * (1.0 - smoothstep(64.0, 88.0, vPos.y)) * smoothstep(60.0, 180.0, far);
          // Grass: green hollows, dry tops, bare earth in patches, blades close by
          vec4 blade = far < 60.0 ? mix(texture(uSurface, vPos.xz * 0.6), plain, smoothstep(12.0, 60.0, far)) : plain;
          vec3 grass = mix(vec3(0.05, 0.088, 0.022), vec3(0.17, 0.155, 0.058), smoothstep(0.3, 0.75, big.r * 0.75 + fine.r * 0.35));
          grass = mix(grass, vec3(0.15, 0.108, 0.066), smoothstep(0.56, 0.66, fine.r * 0.55 + by.g * 0.5) * 0.75);
          grass *= (0.55 + blade.g * 0.75) * (0.7 + fine.g * 0.5);
          grass = mix(grass, vec3(0.028, 0.05, 0.022), forest);
          float strata = texture(uSurface, vec2(vPos.y * 0.022 + big.r * 0.25, 0.37)).r;
          vec3 stone = mix(vec3(0.105, 0.09, 0.082), vec3(0.34, 0.29, 0.25), strata * 0.65 + fine.r * 0.45) * mix(0.55, 1.1, smoothstep(0.25, 0.6, fine.g));
          vec3 albedo = mix(mix(grass, stone, rock), vec3(0.78, 0.82, 0.9), snow);
          albedo = mix(albedo, vec3(0.36, 0.29, 0.2) * (0.7 + fine.r * 0.5), shore * (1.0 - rock));
          float rough = mix(mix(0.95, 0.62 + fine.r * 0.25, rock), 0.42, snow);
          rough = mix(rough, 0.3, shore * smoothstep(0.7, 0.1, vPos.y)); // wet sand
          // Relief from the surface map, strongest on rock
          float bump = mix(mix(0.55, 1.7, rock), 0.35, snow);
          n = normalize(n + w.y * vec3(ty.b - 0.5, 0.0, ty.a - 0.5) * bump + w.x * vec3(0.0, tx.a - 0.5, tx.b - 0.5) * bump + w.z * vec3(tz.b - 0.5, tz.a - 0.5, 0.0) * bump
            + (w.y * vec3(by.b - 0.5, 0.0, by.a - 0.5) + w.x * vec3(0.0, bx.a - 0.5, bx.b - 0.5) + w.z * vec3(bz.b - 0.5, bz.a - 0.5, 0.0)) * bump * 1.2);
          #ifndef CITY
          // The runway: worn tarmac, centre dashes, edge lines and threshold bars
          vec2 q = vec2(abs(vPos.x), -vPos.z);
          float px = far * 0.0012 + 0.02;
          float deck = smoothstep(5.2, 5.2 - px * 2.0, q.x) * step(-27.0, q.y) * step(q.y, 118.0);
          float mark = smoothstep(0.13 + px, 0.13, q.x) * step(0.45, fract(q.y / 9.0)) * step(-12.0, q.y);
          mark = max(mark, smoothstep(0.1 + px, 0.1, abs(q.x - 4.75)));
          mark = max(mark, step(-24.0, q.y) * step(q.y, -16.0) * step(0.5, fract(q.x / 1.5 + 0.1)) * step(q.x, 4.4));
          albedo = mix(albedo, mix(vec3(0.07, 0.072, 0.08) * (0.7 + fine.r * 0.6), vec3(0.6), mark * smoothstep(0.25, 0.5, fine.g)), deck);
          rough = mix(rough, 0.7, deck);
          #endif
          float hollow = mix(0.6, 1.0, smoothstep(0.2, 0.55, fine.g * 0.5 + big.g * 0.5));
          vec3 sun = uSun * lit;
          c = albedo * (sun * max(dot(n, uSunDir) * 0.92 + 0.08, 0.0) + (ambient(n) * 1.5 + uBack * 0.5) * hollow);
          c += sun * ggx(n, -view, uSunDir, rough);
          gl_FragColor = vec4(haze(c, view, far, vPos.y), 1.0);${Ce}
        }`})),m=`
  // direction, length, height
  const vec4 WAVE[4] = vec4[4](vec4(0.8, 0.6, 31.0, 0.13), vec4(-0.35, 0.94, 22.0, 0.10), vec4(0.98, -0.2, 15.0, 0.06), vec4(0.3, -0.95, 11.0, 0.04));
  vec3 swell(vec2 p, float t) {
    vec3 o = vec3(0.0); // height, slope x, slope z
    for (int i = 0; i < 4; i++) {
      float k = 6.2832 / WAVE[i].z;
      float a = dot(WAVE[i].xy, p) * k + t * sqrt(9.8 * k);
      float crest = exp(sin(a) - 1.0);
      o.x += WAVE[i].w * (crest * 1.6 - 0.75);
      o.yz += WAVE[i].w * 1.6 * crest * cos(a) * k * WAVE[i].xy;
    }
    return o;
  }`,x=new N(a?new nt(f,c,90,66).rotateX(-Math.PI/2).translate(0,0,-c/2+ue.back):r,new xe({uniforms:o,defines:i,transparent:!0,vertexShader:`
        varying vec3 vPos;
        varying float vDeep;
        uniform float uTime;${ct}${m}
        void main() {
          vec3 p = (modelMatrix * vec4(position, 1.0)).xyz;
          vDeep = -ground(vec2(p.x, -p.z));
          p.y = swell(p.xz, uTime).x * smoothstep(0.0, 3.0, vDeep) * smoothstep(260.0, 120.0, distance(p, cameraPosition));
          vPos = p;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        varying vec3 vPos;
        varying float vDeep;
        uniform float uNear;${ze}${Ge}${Dt}${m}
        void main() {
          #ifdef CITY
          if (vDeep < 0.1) discard; // the street lies at sea level
          #endif
          if (vDeep < 0.0) discard;${Et}
          vec3 view = vPos - cameraPosition;
          float far = length(view);
          view /= far;
          vec3 wave = swell(vPos.xz, uTime);
          vec4 a = texture(uSurface, vPos.xz * 0.061 + uTime * vec2(0.021, 0.013)), b = texture(uSurface, vPos.zx * 0.023 - uTime * vec2(0.011, 0.007));
          float calm = 1.0 / (1.0 + far * 0.012);
          vec3 n = normalize(vec3(-wave.yz * mix(0.35, 1.0, calm) - (a.ba - 0.5) * 0.55 * calm - (b.ba - 0.5) * 0.4 * mix(0.35, 1.0, calm), 1.0).xzy);
          vec3 r = reflect(view, n);
          float f = 0.02 + 0.98 * pow(1.0 - clamp(dot(-view, n), 0.0, 1.0), 5.0);
          vec3 up = uZenith;
          vec3 body = mix(vec3(0.05, 0.19, 0.17), vec3(0.008, 0.045, 0.075), smoothstep(0.3, 5.0, vDeep)) * (up * 2.2 + uSun * 0.06 * hills(vPos));
          // sun shining through the crests
          body += vec3(0.05, 0.2, 0.15) * uSun * max(wave.x + 0.12, 0.0) * pow(max(dot(view, uSunDir), 0.0), 2.0) * 0.5;
          vec3 c = mix(body, sky(vec3(r.x, abs(r.y) + 0.01, r.z)), f);
          float lit = hills(vPos);
          c += uSun * ggx(n, -view, uSunDir, mix(0.24, 0.13, calm)) * lit;
          float foam = smoothstep(0.17, 0.34, wave.x + (a.r - 0.5) * 0.3) * smoothstep(0.35, 0.6, a.g) * 0.55;
          float lap = sin(vDeep * 5.0 - uTime * 1.1 + b.r * 7.0) * 0.5 + 0.5;
          foam = max(foam, smoothstep(1.1, 0.0, vDeep) * smoothstep(0.35, 0.75, lap * 0.6 + a.g * 0.6));
          c = mix(c, (uSun * 0.16 + up * 1.6) * 0.8, clamp(foam, 0.0, 1.0) * mix(0.3, 1.0, calm));
          gl_FragColor = vec4(haze(c, view, far, 0.0), smoothstep(0.0, 0.7, vDeep + foam * 0.3));${Ce}
        }`}));return l.renderOrder=a?3:2,l.frustumCulled=x.frustumCulled=!1,{cell:p,earth:l,water:x}}function pe(o){const t=o.map(([s,p])=>{const f=s.index?s.toNonIndexed():s,c=new me(p),r=new Float32Array(f.attributes.position.count*3);for(let i=0;i<r.length;i+=3)r.set([c.r,c.g,c.b],i);return f.setAttribute("color",new oe(r,3)),f}),a=new de;for(const s of["position","normal","color"]){const p=t.reduce((r,i)=>r+i.attributes[s].array.length,0),f=new Float32Array(p);let c=0;t.forEach(r=>{f.set(r.attributes[s].array,c),c+=r.attributes[s].array.length}),a.setAttribute(s,new oe(f,3))}return a}const Z=o=>{const t=Math.sin(o*127.1+311.7)*43758.5453;return t-Math.floor(t)};function lt(o,t,a,s,p){const f=new Int32Array(t).fill(-999),c=new le,r=new mo,i=new X(0,1,0),l=new X,m=new X;o.frustumCulled=!1;const x=new Float32Array(t*16);return u=>{let y=!1;for(let E=0;E<t;E++){const P=E/t*a,D=Math.ceil((u-25-P)/a);if(f[E]===D)continue;f[E]=D;const C=s(l,m,P+D*a,E+D*977,E);c.compose(l,r.setFromAxisAngle(i,C),m).toArray(x,E*16),y=!0}if(!y)return;const g=Math.max(f.indexOf(Math.min(...f)),0),b=o.instanceMatrix.array;if(b.set(x.subarray(g*16)),b.set(x.subarray(0,g*16),(t-g)*16),o.instanceMatrix.needsUpdate=!0,!p)return;const h=o.geometry.attributes.aKind;for(let E=0;E<t;E++)h.array[E]=p[(E+g)%t];h.needsUpdate=!0}}function Oo(o,t){const a=t?700:1700,s=t?350:1100,p=Array.from({length:a},(x,u)=>Z(u+.4)<.1?2:Z(u+.4)<.4?1:0),{mesh:f,cutout:c,dispose:r}=Ct(o,p),i=lt(f,a,560,(x,u,y,g,b)=>{const E=(Z(g)<.5?-1:1)*(25+Z(g+.3)**1.5*150),P=V(!1,E,y),A=Math.sin(E*.06+y*.031)+Math.sin(y*.047-E*.05)<-.75||P<1.5||P>78||Math.abs(V(!1,E+2,y)-P)>2.9?1e-4:p[b]===2?2+Z(g+.7)*2.2:6.5+Z(g+.7)**2*9;x.set(E,P-.15,-y);const S=A*(p[b]===2?1.25:.52);return u.set(S,A,S),Z(g+.1)*6},p),l=Ct(o,Array(s).fill(3)),m=lt(l.mesh,s,130,(x,u,y,g)=>{const b=(Z(g)-.5)*48,h=V(!1,b,y),E=h<1.2||y<120&&Math.abs(b)<6?1e-4:.3+Z(g+.7)**2*.75;return x.set(b,h-.04,-y),u.set(E*1.5,E,E*1.5),Z(g+.1)*6});return{meshes:[f,l.mesh],cutouts:[c],place(x){i(x),m(x)},dispose(){r(),l.dispose()}}}function Go(o,t){const a=t?90:170,s=new st(new Y(1,1,1).translate(0,.5,0),new xe({uniforms:o,vertexShader:`
        varying vec3 vPos, vN;
        varying float vTop, vSeed;
        void main() {
          mat4 m = modelMatrix * instanceMatrix;
          vPos = (m * vec4(position, 1.0)).xyz;
          vN = normal;
          vTop = m[1][1];
          vSeed = m[3][0] * 1.7 + m[3][2];
          gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
        }`,fragmentShader:`
        varying vec3 vPos, vN;
        varying float vTop, vSeed;
        ${ze}${Ge}
        float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        // 1 inside a strip, with a soft edge as wide as a pixel
        float strip(float x, float a, float b, float px) { return smoothstep(a - px, a + px, x) * smoothstep(b + px, b - px, x); }
        void main() {
          vec3 view = vPos - cameraPosition, n = normalize(vN);
          float far = length(view);
          view /= far;
          float along = abs(n.x) > 0.5 ? vPos.z : vPos.x;
          float seed = floor(vSeed * 3.0), kind = hash(vec2(seed, 3.1)), tone = hash(vec2(seed, 7.7));
          // Three kinds of front: all glass, ribbons of windows, single windows
          vec2 bay = kind < 0.4 ? vec2(1.5, 3.6) : kind < 0.7 ? vec2(3.0, 3.5) : vec2(2.6, 3.3);
          vec2 uv = vec2(along, vPos.y) / bay, id = floor(uv), f = fract(uv);
          vec2 px = clamp(fwidth(uv), 0.0, 0.5);
          vec4 room = kind < 0.4 ? vec4(0.04, 0.96, 0.16, 0.97) : kind < 0.7 ? vec4(0.015, 0.985, 0.34, 0.86) : vec4(0.24, 0.76, 0.26, 0.82);
          float glass = strip(f.x, room.x, room.y, px.x) * strip(f.y, room.z, room.w, px.y);
          glass = mix(glass, (room.y - room.x) * (room.w - room.z), smoothstep(0.25, 0.5, max(px.x, px.y)));
          float side = step(abs(n.y), 0.5);
          glass *= side * step(vPos.y, vTop - 1.1) * step(4.2, vPos.y);
          // Concrete, brick or dark metal, streaked by rain
          float grime = texture(uSurface, vec2(along * 0.05, vPos.y * 0.012)).r, rough = texture(uSurface, vec2(along, vPos.y) * 0.16).r;
          vec3 wall = mix(mix(vec3(0.15, 0.135, 0.13), vec3(0.16, 0.075, 0.058), step(0.55, tone)), vec3(0.045, 0.043, 0.052), step(kind, 0.4)) * (0.45 + grime * 0.7 + rough * 0.4);
          wall *= 1.0 - 0.3 * strip(f.y, 0.0, 0.05, px.y); // shadow line under every floor
          float deep = mix(0.45, 1.0, smoothstep(0.0, 22.0, vPos.y)); // the street is darker further down
          vec3 light = ambient(n) * 1.9 * deep;
          float s = max(dot(n, uSunDir), 0.0);
          if (s > 0.0) s *= sunlit(vPos + n * 0.6);
          vec3 c = wall * (light + uSun * s);
          // Every pane leans a little differently, which breaks up the reflection
          vec3 r = reflect(view, normalize(n + (vec3(hash(id + seed), hash(id + seed + 5.0), hash(id + seed + 9.0)) - 0.5) * 0.045));
          float f0 = 0.07 + 0.93 * pow(1.0 - clamp(dot(-view, n), 0.0, 1.0), 5.0);
          vec3 pane = sky(vec3(r.x, abs(r.y), r.z)) * (f0 + 0.13) * mix(0.35, 1.0, smoothstep(0.0, 30.0, vPos.y)) + vec3(0.006, 0.005, 0.008);
          // Rooms with the light on: brighter at the ceiling, some with blinds
          float h = hash(id * 1.3 + seed), on = step(0.8, h) * step(0.2, hash(vec2(id.y, seed)));
          float blind = step(0.5, hash(id + seed + 2.0)) * step(f.y, 0.62);
          vec3 lamp = mix(vec3(1.0, 0.62, 0.3), vec3(1.0, 0.8, 0.58), hash(id + 4.0)) * (0.16 + 0.5 * f.y * f.y) * (0.5 + hash(id + 8.0)) * (1.0 - blind * 0.6);
          c = mix(c, pane + lamp * on, glass);
          // Shop fronts at street level
          float shop = side * strip(vPos.y, 0.5, 3.3, fwidth(vPos.y)) * strip(fract(along / 5.2), 0.05, 0.95, fwidth(along / 5.2));
          float open = step(0.45, hash(vec2(floor(along / 5.2), seed)));
          c = mix(c, pane * 0.7 + vec3(1.0, 0.56, 0.3) * open * (0.12 + 0.28 * smoothstep(0.5, 3.3, vPos.y)), shop);
          // Warning light on the tallest roofs
          c += vec3(1.0, 0.13, 0.07) * step(44.0, vTop) * side * smoothstep(0.5, 0.0, abs(vTop - 0.5 - vPos.y)) * 0.55;
          c = haze(c, view, far, vPos.y);
          gl_FragColor = vec4(c, 1.0);${Ce}
        }`}),a),p=lt(s,a,420,(f,c,r,i)=>{const l=Z(i)<.5?-1:1,m=Math.floor(Z(i+.3)*4),x=7+Z(i+.5)*9;return f.set(l*(19+x/2+m*17),0,-r),c.set(x,9+Z(i+.7)**2*48+m*11,7+Z(i+.9)*10),l<0&&ce(r)>.02&&c.setScalar(1e-4),0});return s.layers.enable(1),{meshes:[s],cutouts:[],place:p,dispose(){}}}function _o(o,t,a,s,p){const{air:f,...c}=No(a,p),r=Ho(c,a.city),i=Rt(c,a.city,!1,s),l=Rt(c,a.city,!0,s),m=a.city?Go(c,s):Oo(c,s),x=To(o,t,c,{city:a.city,HEIGHT:ct,cutouts:m.cutouts,few:s});return t.add(r,i.earth,i.water,l.earth,l.water,...m.meshes),{uniforms:c,air:f,isSea:u=>ce(u)>.5,update(u,y,g){c.uTime.value+=g,r.position.copy(y.position);for(const b of[i,l])b.earth.position.z=b.water.position.z=-Math.floor(u/b.cell)*b.cell;c.uNear.value=i.earth.position.z,m.place(u),a.city&&(i.water.visible=ce(u-30)+ce(u+120)+ce(u+240)+ce(u+360)+ce(u+450)>0)},shade:u=>x.update(u),reset:()=>x.reset(),dispose(){x.dispose(),m.dispose();for(const u of["uSky","uSurface","uLattice"])c[u].value.dispose()}}}const et="#E74C3C",Be="#ECF0F1",Ko="#2C3E50";function Yo(o){const t=new ht({vertexColors:!0,roughness:.5,metalness:.1});return t.onBeforeCompile=a=>{a.uniforms.uSurface=o,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt;
varying vec3 vFace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vAt = position * vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz)) + modelMatrix[3].xzx * 0.37;
        vFace = abs(normal);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt;
varying vec3 vFace;
uniform sampler2D uSurface;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec2 wuv = vFace.x > max(vFace.y, vFace.z) ? vAt.zy : vFace.y > vFace.z ? vAt.xz : vAt.xy;
        vec4 wa = texture2D(uSurface, wuv * 0.21), wb = texture2D(uSurface, wuv * 0.9);
        float chip = smoothstep(0.63, 0.67, wa.r * 0.7 + wb.g * 0.36);
        float rust = smoothstep(0.5, 0.66, texture2D(uSurface, wuv * vec2(0.5, 0.06)).r * 0.7 + wa.r * 0.4) * (1.0 - chip);
        diffuseColor.rgb *= 0.72 + wb.r * 0.5;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.21, 0.085, 0.035) * (0.6 + wb.r), rust * 0.45);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.49, 0.47), chip * 0.7);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(mix(0.42 + wb.r * 0.3, 0.95, rust), 0.24 + wb.g * 0.3, chip);").replace("#include <metalnessmap_fragment>","float metalnessFactor = mix(0.05, 0.95, chip);")},t}const Vo={ring:o=>{const t=new te;return t.add(new N(new Ze(5,.22,10,48),o),new N(new Ze(5.35,.07,6,48),o)),t},hex:(o,t)=>{const a=new te;a.add(new N(new Ze(3.5,.2,8,6),o));const s=new N(new je(.12,.12,40,6).translate(0,-23.2,0),t);return a.add(s),a},mast:(o,t)=>{const a=Array.from({length:9},(p,f)=>[new je(.72-f*.05,.78-f*.05,5,10).translate(0,f*5+2.5,0),f%2?Be:et]),s=new te;return s.add(new N(pe(a),t),new N(new He(.4,8,8).translate(0,45.3,0),o)),s},line:(o,t)=>{const a=[];for(const p of[-27,27])a.push([new Y(.8,60,.8).translate(p,-28,0),"#8A97A3"],[new Y(5,.4,.4).translate(p,0,0),"#8A97A3"]);for(const p of[-.5,.5])a.push([new Y(54,.09,.09).translate(0,p,0),"#1B232B"]);for(let p=-21;p<=21;p+=6)a.push([new He(.62,10,8).translate(p,0,0),p%4?et:Be]);const s=new te;return s.add(new N(pe(a),t)),s},balloon:(o,t)=>{const a=Array.from({length:12},(p,f)=>[new He(4.6,3,14,f/12*Math.PI*2,Math.PI/6+.01).scale(1,1.12,1),[et,Be,"#3498DB",Be][f%4]]);a.push([new je(1.7,.75,1.9,12).translate(0,-5.4,0),Ko],[new Y(1.3,1,1.3).translate(0,-8,0),"#6B4A2C"]);const s=new te;return s.add(new N(pe(a),t)),s},wall:(o,t)=>{const a=new te;return a.add(new N(pe([[new Y(34,1,1.4).translate(0,.5,0),"#2A2028"]]),t),new N(new Y(34,.22,1.5),o)),a},bridge:(o,t)=>{const a=[[new Y(36,26,2).translate(0,13,0),"#241C26"]];for(let p=-15;p<=15;p+=5)a.push([new Y(.5,26,2.4).translate(p,13,0),"#352834"]);const s=new te;return s.add(new N(pe(a),t),new N(new Y(36,.25,2.2),o)),s},pillar:(o,t)=>{const a=new te;a.add(new N(pe([[new Y(3,60,3).translate(0,30,0),"#2A2028"]]),t));for(const s of[-1.5,1.5])a.add(new N(new Y(.16,60,.16).translate(s,30,1.5),o));return a},slider:(o,t)=>{const a=new te;return a.add(new N(pe([[new Y(9,1.5,1.2),"#352834"]]),t),new N(new Y(9.2,.16,1.3).translate(0,.75,0),o),new N(new Y(9.2,.16,1.3).translate(0,-.75,0),o)),a},pad:o=>{const t=new te;for(const[a,s]of[[0,.7],[1.6,2.1],[3.4,3.9]])t.add(new N(new xo(a,s,40).rotateX(-Math.PI/2),o));return t}};function jo(o,t,a){const s=Yo(a),p=new ht({vertexColors:!0,roughness:.8}),f=new Se({color:t?16734789:16777215,side:Oe}),c=new Se({color:t?16761512:5092607}),r=new Se({color:16777215});c.color.multiplyScalar(1.8),f.color.multiplyScalar(1.5),r.color.multiplyScalar(2.5);const i={},l=[];let m=0,x=0,u=0,y=0,g=1;const b=()=>(g=g*16807%2147483647,g/2147483647),h=(d,M)=>d+b()*(M-d);function E(d){const k=(i[d]??(i[d]=[])).pop()||Vo[d](d==="ring"||d==="hex"?c:f,d==="balloon"?p:s);return k.userData.type=d,k.traverse(F=>(F.material===s||F.material===p)&&F.layers.enable(1)),k.visible=!0,o.add(k),k}function P(d){d.mesh.visible=!1,o.remove(d.mesh),D(d.mesh,c),i[d.mesh.userData.type].push(d.mesh)}function D(d,M){/ring|hex/.test(d.userData.type)&&d.children.forEach(k=>k.material!==s&&(k.material=M))}function C(d,M,k,F,R){const H=E(d);H.position.set(M,k,-F);const B={type:d,mesh:H,d:F,x:M,y:k,depth:.7,...R};return l.push(B),B}function A(d){if(t)u=Math.min(Math.max(u+h(-8,8),-10),10),y=Math.min(Math.max(y+h(-6,6),5),17),C("hex",u,y,d,{gate:!0,r:3.1});else{u=Math.min(Math.max(u+h(-13,13),-17),17);const M=Math.max(V(!1,u,d),0);y=Math.min(Math.max(y+h(-9,9),M+8),M+26),C("ring",u,y,d,{gate:!0,r:4.9})}}const S={mast(d){const M=u+h(-5,5);for(const k of b()<.5?[-10,9]:[0]){const F=V(!1,M+k,d)-.5;C("mast",M+k,F,d,{hit:(R,H)=>Math.abs(R-M-k)<.95&&H<F+46})}},line(d){const k=Math.max(V(!1,0,d),0)+h(8,17);C("line",0,k,d,{hit:(F,R)=>Math.abs(F)<27&&Math.abs(R-k)<.95})},balloon(d){const M=u+h(-7,7),k=Math.max(V(!1,M,d),0)+h(12,22);C("balloon",M,k,d,{depth:3.6,hit:(F,R)=>Math.hypot(F-M,(R-k)/1.1)<4.6||Math.abs(F-M)<1.2&&R<k&&R>k-8.6})},wall(d){const M=h(5,11),k=C("wall",0,0,d,{hit:(F,R)=>R<M});k.mesh.children[0].scale.y=M,k.mesh.children[1].position.y=M},bridge(d){const M=h(7,12);C("bridge",0,M,d,{depth:1.1,hit:(k,F)=>F>M&&F<M+26})},pillar(d){const M=u+h(-3,3);for(const k of b()<.6?[-8.5,8.5]:[0])C("pillar",M+k,0,d,{depth:1.6,hit:F=>Math.abs(F-M-k)<1.55})},slider(d){const M=b()*6,k=h(.9,1.5),F=Math.min(Math.max(y+h(-3,3),4),16),R=C("slider",0,F,d,{hit:(H,B)=>Math.abs(H-R.mesh.position.x)<4.6&&Math.abs(B-F)<.85});R.move=H=>R.mesh.position.x=Math.sin(H*k+M)*9}},L=["mast","line","balloon","mast","line"],$=["wall","pillar","slider","bridge","pillar","wall"];return{items:l,reset(){l.splice(0).forEach(P),g=Math.floor(Math.random()*1e9)+1,m=t?75:250,x=0,u=0,y=t?7:13},update(d,M){var k;for(;m<d+520;){const F=Math.min(x/30,1);if(x%2===0)A(m);else{const R=t?$:L;S[R[Math.floor(b()*R.length)]](m)}t&&x%6===4&&C("pad",h(-7,7),.06,m+14,{pad:!0}),m+=(t?25:48)-F*(t?5:12),x++}for(;l.length&&l[0].d<d-14;)P(l.shift());for(const F of l)(k=F.move)==null||k.call(F,M)},pass(d){d.done=!0,D(d.mesh,r)}}}const Zo=`precision highp float;
  precision highp sampler3D;
  in vec2 vUv;
  out vec4 o;`,Xo=`in vec3 position;
  out vec2 vUv;
  void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,qt=`
  uniform sampler2D uDepth;
  uniform mat4 uInverse;
  vec3 place(vec2 uv) {
    vec4 p = uInverse * vec4(vec3(uv, texture(uDepth, uv).r) * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
  }
  float grain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }`;function Qo(o,t,{few:a,reduce:s,city:p,exposure:f}){const c=new Xe,r=new De(4,4,{type:at,samples:a?2:4,depthTexture:new Lt(4,4,It)}),i=()=>new De(4,4,{type:at,depthBuffer:!1}),l=i(),m=i(),x=i(),u=i(),y=qo(),g={value:new le},b={value:r.depthTexture},h=(B,I,G={})=>new yo({glslVersion:wo,vertexShader:Xo,fragmentShader:Zo+B,uniforms:I,defines:G,depthTest:!1,depthWrite:!1}),E=h(`${qt}${ze}
    uniform sampler3D uNoise;
    uniform vec3 uEye;
    // Two kinds: a broken deck between the peaks, and low banks across the course
    float density(vec3 p) {
      vec3 drift = vec3(uTime * 2.2, 0.0, uTime * 0.8);
      float cover = 0.0, deck = clamp((p.y - DECK) / 52.0, 0.0, 1.0), low = smoothstep(11.0, 0.0, abs(p.y - LOW));
      if (deck > 0.0 && deck < 1.0) cover = texture(uSurface, (p.xz + drift.xz) * 0.0019).r;
      deck = smoothstep(0.0, 0.25, deck) * smoothstep(1.0, 0.4, deck) * smoothstep(0.42, 0.62, cover);
      if (low > 0.0) low *= smoothstep(0.5, 0.64, texture(uSurface, p.xz * 0.0043 + 0.41).r) * smoothstep(190.0, 330.0, -p.z);
      if (deck + low < 0.004) return 0.0;
      float shape = texture(uNoise, (p + drift) * vec3(0.0075, 0.013, 0.0075)).r;
      // fine wisps only close by, where there are enough steps to draw them
      shape = mix(shape, texture(uNoise, (p + drift * 1.6) * 0.035).r, 0.36 * smoothstep(650.0, 120.0, distance(p, uEye)));
      return max(smoothstep(0.62 - deck * 0.3, 0.9 - deck * 0.3, shape + deck * 0.12) * step(0.001, deck), smoothstep(0.64 - low * 0.3, 1.0 - low * 0.25, shape) * step(0.001, low) * 0.5);
    }
    void main() {
      vec3 ray = place(vUv);
      float stop = min(length(ray), 1300.0);
      ray = normalize(ray);
      ray.y = abs(ray.y) < 1e-4 ? 1e-4 : ray.y;
      // only the slab of air that can hold clouds
      float a = (LOW - 12.0 - uEye.y) / ray.y, b = (DECK + 52.0 - uEye.y) / ray.y;
      float t0 = max(min(a, b), 0.0), t1 = min(max(a, b), stop);
      o = vec4(0.0, 0.0, 0.0, 1.0);
      if (t1 <= t0) return;
      float mu = dot(ray, uSunDir);
      float phase = mix(0.6, 1.0, mu * 0.5 + 0.5) * 0.11 + 0.10 * pow(max(mu, 0.0), 8.0) + 0.22 * pow(max(mu, 0.0), 60.0);
      vec3 top = uZenith * 1.5, under = uBack * 0.9;
      // 16 offsets in every 4x4 block; the next pass averages exactly one block
      ivec2 k = ivec2(gl_FragCoord.xy) & 3;
      int m = (k.x ^ k.y), v = k.y;
      float jitter = (float(((m & 1) << 3) | ((v & 1) << 2) | (m & 2) | ((v & 2) >> 1)) + 0.5) / 16.0, before = t0, sum = 0.0;
      vec3 light = vec3(0.0);
      for (int i = 0; i < STEPS; i++) {
        float t = t0 + (t1 - t0) * pow((float(i) + jitter) / float(STEPS), 1.6);
        float stride = t - before;
        before = t;
        vec3 p = uEye + ray * t;
        float d = density(p);
        if (d < 0.004) continue;
        float shadow = density(p + uSunDir * 12.0) * 1.5;
        vec3 c = uSun * phase * (exp(-shadow * 2.1) + 0.28 * exp(-shadow * 0.5)) + mix(under, top, clamp((p.y - DECK) / 52.0, 0.2, 1.0)) * 0.75;
        float keep = exp(-d * stride * 0.085);
        light += o.a * (1.0 - keep) * haze(c, ray, t, p.y);
        sum += o.a * (1.0 - keep);
        o.a *= keep;
        if (o.a < 0.02) break;
      }
      o.rgb = light;
    }`,{...t.uniforms,uDepth:b,uInverse:g,uNoise:{value:y},uEye:{value:new X}},{STEPS:a?16:28,DECK:p?"95.0":"78.0",LOW:p?"40.0":"27.0"}),P=h(`
    uniform sampler2D uScene;
    void main() {
      vec2 e = 1.0 / vec2(textureSize(uScene, 0));
      o = vec4(0.0);
      for (int i = 0; i < 4; i++) o += texture(uScene, vUv + (vec2(i & 1, i >> 1) * 2.0 - 1.5) * e) * 0.25;
    }`,{uScene:{value:l.texture}}),D=h(`
    uniform sampler2D uScene;
    uniform vec2 uPixel;
    void main() {
      vec3 c = vec3(0.0);
      for (int i = 0; i < 4; i++) c += clamp(texture(uScene, vUv + (vec2(i & 1, i >> 1) - 0.5) * uPixel).rgb, 0.0, 12.0);
      if (any(isnan(c)) || any(isinf(c))) c = vec3(0.0);
      c *= 0.25;
      float l = max(c.r, max(c.g, c.b));
      o = vec4(c * smoothstep(0.9, 2.2, l), 1.0);
    }`,{uScene:{value:r.texture},uPixel:{value:new Xe}}),C=h(`
    uniform sampler2D uScene;
    uniform vec2 uPixel;
    void main() {
      vec3 c = texture(uScene, vUv).rgb * 0.16;
      for (int i = 1; i < 7; i++) c += (texture(uScene, vUv + uPixel * float(i) * 1.6).rgb + texture(uScene, vUv - uPixel * float(i) * 1.6).rgb) * 0.14 * exp(-float(i * i) / 13.0);
      o = vec4(c, 1.0);
    }`,{uScene:{value:null},uPixel:{value:new Xe}}),A=h(`${qt}
    uniform sampler2D uScene, uClouds, uGlow;
    uniform mat4 uBefore;
    uniform vec3 uMoved;
    uniform float uKeepZ, uShutter, uKeep, uExposure, uRush, uFrame, uAspect;
    vec3 film(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
    void main() {
      vec3 c = texture(uScene, vUv).rgb;
      #if BLUR > 1
      // Where this point was one frame ago; what you fly stays sharp
      vec3 p = place(vUv);
      float far = smoothstep(uKeep, uKeep + 5.0, length(p));
      vec4 q = uBefore * vec4(p + uMoved, 1.0);
      vec2 v = (vUv - (q.xy / q.w * 0.5 + 0.5)) * uShutter * far * step(0.0, q.w);
      v *= min(1.0, 0.045 / max(length(v), 1e-5));
      if (length(v) > 0.0006) {
        float n = 1.0, j = grain(gl_FragCoord.xy) - 0.5;
        for (int i = 0; i < BLUR; i++) {
          vec2 uv = vUv + v * ((float(i) + 0.5 + j) / float(BLUR) - 0.5);
          float ok = step(uKeepZ, texture(uDepth, uv).r);
          c += texture(uScene, uv).rgb * ok;
          n += ok;
        }
        c /= n;
      }
      else {
        // a touch of sharpening where nothing moves
        vec2 e = 1.0 / vec2(textureSize(uScene, 0));
        vec3 m = min(c, 4.0);
        vec3 r = (min(texture(uScene, vUv + vec2(e.x, 0.0)).rgb, 4.0) + min(texture(uScene, vUv - vec2(e.x, 0.0)).rgb, 4.0) + min(texture(uScene, vUv + vec2(0.0, e.y)).rgb, 4.0) + min(texture(uScene, vUv - vec2(0.0, e.y)).rgb, 4.0)) * 0.25;
        c = max(c + (m - r) * 0.35, 0.0);
      }
      #endif
      vec4 cloud = texture(uClouds, vUv + 0.5 / vec2(textureSize(uClouds, 0)));
      c = c * cloud.a + cloud.rgb + texture(uGlow, vUv).rgb * 0.22;
      c *= uExposure;
      c = film(c * 0.72);
      // Grade: cool shadows, warm highlights, a little contrast
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, 1.1);
      c += mix(COOL, WARM, smoothstep(0.05, 0.75, l)) * l * (1.0 - l);
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
      vec2 e = (vUv - 0.5) * vec2(mix(1.0, uAspect, 0.4), 1.0);
      c *= 1.0 - dot(e, e) * (0.42 + uRush * 0.5);
      c = mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
      o = vec4(c + (grain(gl_FragCoord.xy + uFrame * 5.3) - 0.5) * 0.022, 1.0);
    }`,{uScene:{value:r.texture},uClouds:{value:m.texture},uGlow:{value:x.texture},uDepth:b,uInverse:g,uBefore:{value:new le},uMoved:{value:new X},uShutter:{value:0},uKeepZ:{value:0},uKeep:{value:6},uExposure:{value:f},uRush:{value:0},uFrame:{value:0},uAspect:{value:1}},{BLUR:s?0:a?4:7,COOL:p?"vec3(0.03, -0.03, 0.05)":"vec3(-0.06, 0.01, 0.09)",WARM:p?"vec3(0.10, 0.0, -0.05)":"vec3(0.10, 0.03, -0.07)"}),S=new N(new de().setAttribute("position",new oe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)));S.frustumCulled=!1;const L=new Ee;L.add(S);const $=new $e,d=(B,I)=>{S.material=B,o.setRenderTarget(I),o.render(L,$)},M=new le,k=new le,F=new le,R=new X;let H=0;return{target:r,resize(){o.getDrawingBufferSize(c),r.setSize(c.x,c.y);const B=a?4:3.4;for(const I of[l,m])I.setSize(Math.ceil(c.x/B),Math.ceil(c.y/B));for(const I of[x,u])I.setSize(Math.ceil(c.x/6),Math.ceil(c.y/6));A.uniforms.uAspect.value=c.x/c.y,H=0},render(B,I,{dt:G,keep:ee,rush:re,cut:ae}){o.setRenderTarget(r),o.render(B,I),M.copy(I.matrixWorldInverse).setPosition(0,0,0),k.multiplyMatrices(I.projectionMatrix,M),g.value.copy(k).invert();const j=A.uniforms;(!H||ae)&&(F.copy(k),R.copy(I.position)),j.uBefore.value.copy(F),j.uMoved.value.copy(I.position).sub(R),j.uShutter.value=Math.min(.0095/Math.max(G,.004),1.2),j.uKeep.value=ee,j.uKeepZ.value=I.far*(ee-I.near)/(ee*(I.far-I.near)),j.uRush.value=re,j.uFrame.value=H++%64,E.uniforms.uEye.value.copy(I.position),d(E,l),d(P,m),D.uniforms.uPixel.value.set(2.5/c.x,2.5/c.y),d(D,x),C.uniforms.uScene.value=x.texture,C.uniforms.uPixel.value.set(5/c.x,0),d(C,u),C.uniforms.uScene.value=u.texture,C.uniforms.uPixel.value.set(0,5/c.y),d(C,x),d(A,null),F.copy(k),R.copy(I.position)},dispose(){for(const B of[r,l,m,x,u])B.dispose();r.depthTexture.dispose(),y.dispose();for(const B of[E,P,D,C,A])B.dispose();S.geometry.dispose()}}}const ut=14,We=.24,Ut=9.8/(ut*ut*1.5),tt=17,Te=40,O=(o,t,a)=>Math.min(a,Math.max(t,o)),Ne=(o,t,a)=>o+(t-o)*a,W=(o,t)=>1-Math.exp(-o*t);let ot=1;async function Jo(){for(const o of["high-performance","high-performance","default"])try{return new Po({antialias:!1,powerPreference:o})}catch{await new Promise(t=>setTimeout(t,400))}throw new Error("WebGL is not available")}async function t0(o,t,a,{input:s,onProgress:p,onEvent:f,reduce:c}){const r=t==="thestral",i=Wo[t],l=window.matchMedia("(max-width: 1023px), (pointer: coarse)").matches,m=await Jo(),x=m.domElement;x.className="absolute inset-0 block h-full w-full";const u=new Ee,y=_o(m,u,i,l,Math.min(l?2:4,m.capabilities.getMaxAnisotropy())),{air:g}=y;u.fog=new go(g.haze,i.haze*1.15);const b=bo(m);u.environment=b.texture,u.environmentIntensity=.75;const h=new Mo(60,1,.06,2600),E=new So(g.sun,r?2.2:3);E.position.set(...i.sunAt),E.position.z*=-.15,E.layers.enable(1),u.add(E,new ko(r?"#9A4A4A":"#8FB2D9",r?"#301015":"#4A4632",r?1.2:1.5));let P=null,D=null;const C=()=>{u.traverse(n=>{var v,z,T,q;(v=n.geometry)==null||v.dispose(),(T=(z=n.material)==null?void 0:z.map)==null||T.dispose(),(q=n.material)==null||q.dispose(),n.isInstancedMesh&&n.dispose()}),b.dispose(),y.dispose(),P==null||P.dispose(),D==null||D.dispose(),m.dispose(),m.forceContextLoss(),x.remove()};let A;try{A=await zo(m,a,{few:!0,lean:l?.007:.005,onProgress:p})}catch(n){throw C(),n}A.light.setRGB(...i.craft),A.root.rotation.y=Math.PI;const S=new te;S.rotation.order="YXZ",S.add(A.root),u.add(S);const L=jo(u,i.city,y.uniforms.uSurface);P=Qo(m,y,{few:l,reduce:c,city:r,exposure:i.exposure}),D=new De(256,256);{const n=new $e(-1.3,1.3,1.3,-1.3,.1,9);n.position.set(0,4,0),n.up.set(0,0,-1),n.lookAt(0,0,0);const v=new Ee;v.overrideMaterial=new Se({color:16777215,side:Oe}),v.add(S),m.setRenderTarget(D),m.render(v,n),m.setRenderTarget(null),v.overrideMaterial.dispose(),u.add(S)}const $=new N(new nt(2.6,2.6).rotateX(-Math.PI/2),new Se({color:0,alphaMap:D.texture,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4}));u.add($);const d=(n,v)=>{const z=new de;z.setAttribute("position",new oe(new Float32Array(n*6),3)),z.setAttribute("color",new oe(new Float32Array(n*6),3));const T=new Ao(z,new Fo({vertexColors:!0,transparent:!0,opacity:v,blending:At,depthWrite:!1,fog:!1}));return T.frustumCulled=!1,u.add(T),T},M=46,k=d(M*2,.75),F=new me(r?"#FF6A52":"#BFE4FF");for(let n=0;n<M*2;n++){const v=Math.floor(n/2)/M,z=(1-v)**1.5,T=(1-v-1/M)**1.5||0;k.geometry.attributes.color.array.set([F.r*z,F.g*z,F.b*z,F.r*T,F.g*T,F.b*T],n*6)}const R=[],H=90,B=new de().setAttribute("position",new oe(new Float32Array(H*3),3)),I=new zt(B,new Pt({color:r?16747100:16767392,size:.16,transparent:!0,blending:At,depthWrite:!1}));I.frustumCulled=!1,I.visible=!1,u.add(I);const G=new Float32Array(H*3),ee=130,re=new de().setAttribute("position",new oe(new Float32Array(ee*3).fill(-99),3)),ae=document.createElement("canvas");ae.width=ae.height=32;const j=ae.getContext("2d"),fe=j.createRadialGradient(16,16,0,16,16,16);fe.addColorStop(0,"rgba(255,255,255,1)"),fe.addColorStop(1,"rgba(255,255,255,0)"),j.fillStyle=fe,j.fillRect(0,0,32,32);const ye=new zt(re,new Pt({map:new $t(ae),size:.34,transparent:!0,opacity:.24,depthWrite:!1}));ye.frustumCulled=!1,u.add(ye);const se=new Float32Array(ee*3);let Pe=0;const Q=new N(new Y(.62,.42,.42),new ht({color:"#C79A62",roughness:.8}));Q.visible=!1,u.add(Q);const vt=a.parts.names.indexOf("Payload"),e={},he=new X,qe=new X,ne=new X;let K="fly",we=!1;const Ot=r?new X(0,.34,-.16):new X(0,.46,.34);let Ae=1,Fe=1,Ue=0,ge=0,Le=0,_e=1/60,pt=0;function mt(){Object.assign(e,{ground:!0,air:0,g:1,near:0,rate:1,surge:0,slow:null,pull:0,lagV:0,skim:0,lowFor:0,fov:0,x:0,y:Math.max(V(i.city,0,0),0)+(r?.2:0),d:0,v:0,vx:0,vy:0,roll:0,pitch:0,t:0,path:0,aoa:0,turn:0,buffet:0,yank:0,dip:1,why:"",stick:[0,0],thr:0,shake:0,stalled:!1,gates:0,streak:0,drops:0,score:0,warn:"",box:null,crashT:0}),K="fly",A.offsets.fill(0),A.offsetMap.needsUpdate=!0,I.visible=Q.visible=!1,R.length=0,L.reset(),y.reset(),h.position.set(3.4,e.y+.7,2.6)}function dt(n){K="crash",e.crashT=0,e.shake=c?0:1,e.reason=n,e.floor=Math.max(V(i.city,e.x,e.d),0),e.kick=a.parts.moves.map(()=>[(Math.random()-.5)*4,Math.random()*4,(Math.random()-.6)*4]);for(let v=0;v<H;v++){B.attributes.position.array.set([e.x,e.y,-e.d],v*3);const z=Math.random()*6.28,T=2+Math.random()*9;G.set([Math.cos(z)*T,Math.random()*9,Math.sin(z)*T-5],v*3)}I.visible=!0,f("crash",Gt())}const Gt=()=>({reason:e.reason,score:Math.round(e.score),gates:e.gates,drops:e.drops,metres:Math.round(e.d)}),_t=n=>n<We?.3+5*n:Math.max(.75,1.5-(n-We)*6);function Kt(n){const v=(e.thr>.1?.5:2.4)+.006*e.v*e.v;e.v=Math.max(0,e.v+(e.thr*7.5-v)*n),e.vx+=(s.x*Math.min(e.v*.12,1.8)-e.vx)*W(4,n),e.vy=0,e.d+=e.v*n,e.y=Math.max(V(!1,e.x,e.d),0);const z=O((e.v-10)/(tt-10),0,1);e.pitch+=(z*Math.max(s.y,0)*.17-e.pitch)*W(4,n),e.roll+=(0-e.roll)*W(6,n),e.turn=e.vx*.05,e.buffet=Math.min(e.v/30,.45),e.stick=[s.x*.4,O(s.y,-1,1)*.4],e.warn=e.v<1&&e.thr<.1?"Hold to open the throttle":e.v>tt-2?"Nose up":"",(e.v>tt&&s.y>.1||e.v>22)&&(e.ground=!1,e.path=.08,e.aoa=.1)}function Yt(n){if(e.ground)return Kt(n);e.air+=n;const v=9.8;let z=s.y*.76;e.air<2.5&&(z=Math.max(z,.12)),e.y>Te-6&&(z=Math.min(z,(Te-e.y)*.1));const T=Math.max(Math.cos(e.roll),.3),q=O(Math.cos(e.path)/T+(z-e.path)*e.v*3/v,-.6,2.4);let w=O((q*v/(Ut*e.v*e.v)-.3)/5,-.2,.4);e.yank+=(O((s.y-.6)/.4,0,1)-e.yank)*W(s.y>.6?.8:6,n),w+=e.yank*.17*Math.min((27/e.v)**2,1.4),e.stalled&&(w=s.y>.5?.36:.09),e.aoa+=(w-e.aoa)*W(e.stalled?2.6:6,n);const U=ut/Math.sqrt(T);!e.stalled&&e.aoa>We?(e.stalled=!0,e.dip=Math.abs(e.roll)>.15?Math.sign(e.roll):Math.random()<.5?-1:1,e.why=Math.abs(e.roll)>.75?"Banked too hard":"Nose too high",f("stall",{})):e.stalled&&e.aoa<.14&&e.v>U*1.06&&(e.stalled=!1),e.dip*=Math.exp(-1.6*n);const _=_t(e.aoa),J=Ut*e.v*e.v*_;e.g+=(J/v-e.g)*W(5,n);const ie=O((e.aoa-.16)/(We-.16),0,1);e.buffet+=((e.stalled?1:ie)-e.buffet)*W(8,n);const Ve=e.stalled?.35:1-ie*.35,Mt=e.stalled?e.dip*.75+s.x*.45:s.x*1.08;e.roll+=(Mt-e.roll)*W(4.4*Ve,n),c||(e.roll+=(Math.sin(e.t*1.7)*Math.sin(e.t*.61+1)+Math.sin(e.t*3.1)*.35)*.14*n,e.path+=Math.sin(e.t*1.3+2)*Math.sin(e.t*.47)*.05*n),e.path=O(e.path+(J*Math.cos(e.roll)-v*Math.cos(e.path))/e.v*n,-1.05,.95),e.path-=O(e.y-(Te-4),0,8)*.24*Math.max(e.path+.25,0)*2*n,e.pitch=e.path+e.aoa-.03;const ao=Ne(4.4,15.5,e.thr)*O((Te+4-e.y)/10,0,1),so=(.0095+.0055*_*_+(e.stalled?.012:0))*e.v*e.v;e.v=O(e.v+(ao-so-v*Math.sin(e.path)*.95)*n,7,48),e.turn+=(J*Math.sin(e.roll)/e.v*2.2+(e.stalled?0:s.x*.45)-e.turn*2.4)*n,e.turn=O(e.turn,-.85,.85);const St=e.v*Math.cos(e.path);e.vx=St*Math.sin(e.turn),e.vy=e.v*Math.sin(e.path),e.d+=St*Math.cos(e.turn*.6)*n,e.warn=e.stalled?s.y>.5?`${e.why}. Let the nose drop`:"Stall! Hold the throttle":ie>.35?Math.abs(e.roll)>.75?"Too much bank, ease off":"Nose too high, ease off":e.y>Te-6?"Too high, come down":"";const no=O((Mt-e.roll)*1.1+s.x*.22,-.5,.5),ro=O(e.aoa*1.3+(z-e.path)*.4,-.5,.5);e.stick[0]+=(no-e.stick[0])*W(14,n),e.stick[1]+=(ro-e.stick[1])*W(14,n)}function Vt(n){if(e.ground){e.warn="Hold to lift off",e.thr>.45&&(e.ground=!1,e.vy=1.5);return}const v=15+s.y*8+Math.min(e.d/500,4);e.v+=(v-e.v)*W(1.6,n),e.vx+=(s.x*15-e.vx)*W(3.6,n),e.vy=O(e.vy+(e.thr*34-14-e.vy*.9)*n,-10,11),e.y>24&&(e.vy=Math.min(e.vy,(27-e.y)*2)),e.roll+=(e.vx*.045-e.roll)*W(7,n),e.pitch+=(-.1-(v-13)*.024-e.pitch)*W(5,n),e.d+=e.v*n,e.x=O(e.x,-15.2,15.2),e.warn=e.y<1.8&&e.vy<-2?"Too low, throttle up":e.y>25?"Too high, let go":""}function jt(n){const v=r?.72:.86,z=Math.cos(e.roll)*v,T=Math.sin(e.roll)*v,q=[[e.x,e.y],[e.x+z,e.y-T],[e.x-z,e.y+T]];for(const[w,U]of q){const _=Math.max(V(i.city,w,e.d),0);if(!r&&(e.ground||e.air<1.2))e.y=Math.max(e.y,_);else if(U<_+.22){if(r&&e.vy>-7.5)e.y=Math.max(e.y,_+.2),e.vy=Math.max(e.vy,0);else if(!e.ground)return dt(!r&&V(!1,w,e.d)<0?"You hit the water":"You hit the ground")}}for(const w of L.items){if(w.d-w.depth>e.d+.9)break;if(w.d+w.depth<e.d-n-.9){w.gate&&!w.done&&!w.missed&&(w.missed=!0,e.streak=0);continue}if(w.gate){if(w.done||w.missed||e.d<w.d)continue;if(Math.hypot(e.x-w.x,e.y-w.y)<w.r){L.pass(w),e.gates++,e.streak++;const U=10*Math.min(e.streak,5);e.score+=U,xt(w===e.slow?1:.35),f("gate",{points:U,streak:e.streak})}}else if(w.hit&&q.some(([U,_])=>w.hit(U,_)))return dt({mast:"You hit a mast",line:"You hit a power line",balloon:"You hit a balloon",wall:"You hit the wall",bridge:"You hit the bridge",pillar:"You hit a pillar",slider:"You hit a moving bar"}[w.type])}}function xt(n){e.surge=Math.max(e.surge,n),n===1&&(e.v+=r?3:4),e.slow=null}function Zt(n){if(c||K!=="fly")return 1;if(e.slow&&(e.slow.missed||e.slow.done)&&(e.slow=null),!e.slow&&e.streak%3===2){const z=L.items.find(q=>q.gate&&!q.done&&!q.missed),T=z?(z.d-e.d)/Math.max(e.v,1):9;T<.42&&T>0&&Math.hypot(e.x+e.vx*T-z.x,e.y+e.vy*T-z.y)<z.r&&(e.slow=z)}const v=e.slow?.34:1+e.surge*.22;return e.rate+=(v-e.rate)*W(e.slow?13:24,n),e.rate}function Xt(n,v){const z=e.y-v,T=!e.ground&&e.air>2.5&&z<(r?1.9:3.4);e.skim+=((T?1:0)-e.skim)*W(4,n),e.lowFor=T?e.lowFor+n:0,T&&(e.score+=9*n),e.lowFor>1&&e.lowFor-n<=1&&(e.score+=15,xt(.6),f("low",{points:15}));const q=re.attributes.position.array;if(!e.ground&&e.air>2&&z<(r?3:5)){const w=V(i.city,e.x,e.d)<0;ye.material.color.set(w?"#FFFFFF":r?"#B5675A":"#C9AE83");for(let U=0;U<2;U++){const _=(Pe=(Pe+1)%ee)*3,J=U?1:-1;q.set([e.x+J*(.3+Math.random()*.7),v+.1,-e.d+.6+Math.random()],_),se.set([J*(.6+Math.random()*1.8),1+Math.random()*(w?2.6:1.5),-e.v*.3],_)}}for(let w=0;w<q.length;w+=3)se[w+1]-=4.5*n,q[w]+=se[w]*n,q[w+1]+=se[w+1]*n,q[w+2]+=se[w+2]*n;re.attributes.position.needsUpdate=!0}function Qt(){!r||K!=="fly"||e.box||(e.box={x:e.x,y:e.y-.7,d:e.d,vx:e.vx,vy:Math.min(e.vy,0),v:e.v},Q.visible=!0,A.offsets[vt*4+1]=-900,A.offsetMap.needsUpdate=!0)}function Jt(n){const v=e.box;if(v){if(v.wait===void 0){if(v.vy-=14*n,v.v*=1-.55*n,v.x+=v.vx*n,v.y+=v.vy*n,v.d+=v.v*n,v.y<.22){v.y=.22,v.wait=.7;const z=L.items.find(T=>T.pad&&!T.done&&Math.hypot(T.x-v.x,T.d-v.d)<4.3);z?(z.done=!0,e.drops++,e.score+=50,f("drop",{points:50})):f("miss",{})}}else if((v.wait-=n)<0){e.box=null,Q.visible=!1,A.offsets[vt*4+1]=0,A.offsetMap.needsUpdate=!0;return}Q.position.set(v.x,v.y,-v.d),Q.rotation.set(v.y*.12,0,v.y*.08)}}function eo(n){e.crashT+=n;const v=e.crashT,z=1-Math.exp(-v*5),{offsets:T,count:q}=A;for(let U=0;U<q;U++){const _=a.parts.moves[U],J=e.kick[U];ne.set(-_[0],_[1],-_[2]).multiplyScalar(z*1.5),T[U*4]=ne.x+J[0]*z*.5,T[U*4+1]=Math.max(ne.y+J[1]*v-5.5*v*v,e.floor-e.y+.12+U%7*.02),T[U*4+2]=ne.z+J[2]*z*.45-Math.min(v,.8)*2.5,T[U*4+3]=Math.min(z,1)}A.offsetMap.needsUpdate=!0;const w=B.attributes.position.array;for(let U=0;U<H*3;U+=3)G[U+1]-=12*n,w[U]+=G[U]*n,w[U+1]=Math.max(w[U+1]+G[U+1]*n,e.floor+.05),w[U+2]+=G[U+2]*n;B.attributes.position.needsUpdate=!0,I.material.opacity=Math.max(0,1-v/2)}function to(){const n=Math.cos(e.roll)*.88,v=Math.sin(e.roll)*.88;R.unshift([e.x-n,e.y+v,-e.d+.1,e.x+n,e.y-v,-e.d+.1]),R.length>M+1&&R.pop();const z=k.geometry.attributes.position.array;for(let T=0;T<M;T++){const q=R[Math.min(T,R.length-1)],w=R[Math.min(T+1,R.length-1)];z.set([q[0],q[1],q[2],w[0],w[1],w[2],q[3],q[4],q[5],w[3],w[4],w[5]],T*12)}k.geometry.attributes.position.needsUpdate=!0,k.material.opacity=r?.14:O((e.aoa-.09)*5,0,.7)}function oo(n){const v=O((e.v-14)/30,0,1);if(K==="crash"){const q=.5+e.crashT*.35,w=Math.max(e.y+1.5*e.crashT-5.5*e.crashT**2,e.floor+.4);he.set(e.x+Math.sin(q)*4.4,w+1.7,-e.d+Math.cos(q)*4.4-1.5),qe.lerp(ne.set(e.x,w,-e.d-1.8),W(7,n)),h.position.lerp(he,W(3.4,n))}else{e.near+=((e.ground?0:1)-e.near)*W(1.2,n),e.lagV+=(e.v-e.lagV)*W(1.1,n),e.pull+=(O((e.v-e.lagV)*.3,-.5,2.2)-e.pull)*W(5,n);const q=Ne(1.5,0,e.near)+e.pull*(c?.3:1)+e.surge*.5;he.set(e.x-e.vx*.055,e.y+(r?1.35:1.5)-Ne(1.5,0,e.near)*.2-e.skim*.55-e.vy*.05,-e.d+(r?3.5:3)+q+v*.6);const w=e.t<1.6?2.2:9,U=e.t<1.6?2.2:5.2;h.position.x+=(he.x-h.position.x)*W(U,n),h.position.y+=(he.y-h.position.y)*W(U,n),e.t>1.6&&(h.position.x=O(h.position.x,e.x-1.5,e.x+1.5),h.position.y=O(h.position.y,e.y+.2,e.y+2.5)),h.position.z=he.z+(h.position.z-e.v*n-he.z)*Math.exp(-w*n);const _=Math.max(V(i.city,h.position.x,-h.position.z),0)+.6;h.position.y=Math.max(h.position.y,_);for(const ie of L.items){if(ie.type!=="bridge"||e.y>ie.y)continue;const Ve=Math.max(Math.abs(ie.d+h.position.z)-2,0);h.position.y=Math.min(h.position.y,ie.y-.45+Ve*.35)}const J=e.t<1.2?2:12;ne.set(e.x+e.vx*.12,e.y+(r?.5:.25)+e.vy*.1,-e.d-Ne(5,J,e.near)),qe.lerp(ne,e.t<.1?1:W(8,n)),qe.z=ne.z}!c&&!r&&e.buffet>.05&&K==="fly"&&(h.position.x+=Math.sin(e.t*71)*e.buffet*.018,h.position.y+=Math.sin(e.t*83)*e.buffet*.026),e.shake>.01&&(e.shake*=Math.exp(-3.5*n),h.position.x+=(Math.random()-.5)*e.shake*.5,h.position.y+=(Math.random()-.5)*e.shake*.5),we&&K==="fly"?(S.updateMatrixWorld(),h.position.copy(ne.copy(Ot).applyMatrix4(S.matrixWorld)),h.quaternion.copy(S.quaternion)):(h.up.set(K==="crash"?0:Math.sin(e.roll*(c?.2:.5)),1,0),h.lookAt(qe));const z=(Ae<Fe?74:we?66:56)+(c?0:v*15+e.skim*4-(e.slow?7:0));e.fov=e.fov?e.fov+(z-e.fov)*W(4,n):z,e.surge*=Math.exp(-2.6*n);const T=e.fov+(c||K==="crash"?0:e.surge*17);Math.abs(T-h.fov)>.02&&(h.fov=T,h.updateProjectionMatrix())}function yt(n){if(e.t+=n,K==="fly"){e.thr+=((s.throttle?1:0)-e.thr)*W(s.throttle?7:5,n);const q=e.d;r?Vt(n):Yt(n),e.x+=e.vx*n,e.y+=e.vy*n,e.score+=(e.d-q)*.1,L.update(e.d,e.t),jt(e.d-q),Jt(n),to(),pt+=n*(r?(e.ground?6:24)+e.thr*14:18+e.thr*22)}else eo(n*(c?1:e.crashT<.5?.45:1));if(S.position.set(e.x,e.y,-e.d),K==="fly"){const q=r||c?0:e.buffet*.02;S.rotation.set(e.pitch+Math.sin(e.t*67)*q,r?-e.vx*.012:-e.turn*.8,-e.roll+Math.sin(e.t*59)*q)}r||A.steer([-e.stick[0],e.stick[0],e.stick[1],e.stick[0]*.5,e.stick[0]*.5]);const v=k.visible=K==="fly";A.spinProps(pt,v?0:1),A.sortFilms(h.position.y>e.y);const z=Math.max(V(i.city,e.x,e.d),0),T=e.y-z;$.position.set(e.x,z+.06,-e.d),$.scale.setScalar(1+T*.05),$.material.opacity=O(1-T/26,.15,1)*.72*(v?1:0),$.rotation.y=r?0:S.rotation.y,K==="fly"&&(r&&!e.ground&&(e.air+=n),Xt(n,z)),oo(n),y.update(e.d,h,n)}let wt="";function gt(n){y.shade(e.d);const v=K+we;P.render(u,h,{dt:n,keep:K==="crash"?14:we?1.5:h.position.distanceTo(S.position)+1.6,rush:c?0:Math.min(e.surge+e.skim*.3,1),cut:v!==wt||e.t<.1}),wt=v}function Ke(n){ge=requestAnimationFrame(Ke),_e+=(Math.min((n-Le)/1e3,.05)-_e)*.25;const v=_e;Le=n,yt(v*Zt(v)),gt(v),K==="fly"&&f("tick",{dt:v,score:e.score,height:e.y-Math.max(V(i.city,e.x,e.d),0),speed:e.v,throttle:e.thr,warn:e.warn,roll:e.roll,pitch:e.pitch,aoa:r?0:e.aoa,g:e.g,fov:h.fov,onboard:we}),!(ot<1||e.t<1.5)&&(Ue=v>.022?Ue+1:Math.max(0,Ue-.5),!(Ue<=40)&&(ot=.74,Ye()))}function Ye(){Ae=o.clientWidth||1,Fe=o.clientHeight||1,m.setPixelRatio(Math.min(window.devicePixelRatio||1,Math.sqrt((l?65e4:95e4)/(Ae*Fe)))*ot),m.setSize(Ae,Fe,!1),h.aspect=Ae/Fe,h.updateProjectionMatrix(),P.resize()}mt(),Ye(),L.update(0,0),yt(.016),m.setRenderTarget(P.target),await m.compileAsync(u,h),gt(.016);const bt=new ResizeObserver(Ye);return bt.observe(o),{canvas:x,start(){mt(),Le=performance.now(),cancelAnimationFrame(ge),ge=requestAnimationFrame(Ke)},pause(n){cancelAnimationFrame(ge),!n&&(Le=performance.now(),ge=requestAnimationFrame(Ke))},dropParcel:Qt,setView(n){we=n},state:e,items:L.items,dispose(){cancelAnimationFrame(ge),bt.disconnect(),C()}}}export{t0 as createFlightGame};
