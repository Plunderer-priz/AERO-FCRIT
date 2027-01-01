import{C as Y,V as O,M as P,S as vt,a as It,B as pe,P as Ut,I as $t,b as L,c as ue,d as xt,e as me,f as de,Q as ve,g as nt,h as Ct,i as wt,D as xe,j as jt,G as q,R as we,T as At,W as ye,A as ge,k as Me,F as be,s as ke,l as Ae,m as Se,H as ze,n as Fe,o as Pe,p as Ce,q as Te,r as _t,L as Ie,t as De}from"./craft-C3bpDUQS.js";const Le={garuda:{city:!1,top:"#1B5C9E",mid:"#7FB6DE",horizon:"#F6D9B8",sun:"#FFE2B0",sunAt:[-.42,.24,-.87],light:"#FFF1DC",shade:"#6E8FB0",craft:[1.25,1.2,1.14],exposure:.92},thestral:{city:!0,top:"#12080F",mid:"#5E1A22",horizon:"#F0573F",sun:"#FFB089",sunAt:[.3,.1,-.95],light:"#FF9A7A",shade:"#4A2030",craft:[1.7,1.35,1.3],exposure:1}},St=(r,o,a)=>{const s=Math.min(Math.max((a-r)/(o-r),0),1);return s*s*(3-2*s)};function E(r,o,a){if(r)return 0;const{sin:s,abs:p,max:w,min:M}=Math,i=3.2*s(o*.045+a*.021)+2.6*s(a*.037-o*.028+1.7)+1.4*s(o*.11+a*.083),h=St(24,100,p(o))*(24+16*s(a*.017+o*.01)+9*s(a*.043+o*.05)+5*s(o*.13+a*.11)),z=(6+9*M(w(a,0)/1500,1))*w(0,s(a*.01122-2.9))**8,u=(1-St(120,215,a))*(1-St(16,46,p(o)));return(i*.55+1+h+z)*(1-u)+1.3*u}const Re=`
  float ground(vec2 p) {
    #ifdef CITY
    return 0.0;
    #else
    float x = p.x, d = p.y;
    float roll = 3.2 * sin(x * 0.045 + d * 0.021) + 2.6 * sin(d * 0.037 - x * 0.028 + 1.7) + 1.4 * sin(x * 0.11 + d * 0.083);
    float side = smoothstep(24.0, 100.0, abs(x)) * (24.0 + 16.0 * sin(d * 0.017 + x * 0.01) + 9.0 * sin(d * 0.043 + x * 0.05) + 5.0 * sin(x * 0.13 + d * 0.11));
    float ridge = (6.0 + 9.0 * min(max(d, 0.0) / 1500.0, 1.0)) * pow(max(0.0, sin(d * 0.01122 - 2.9)), 8.0);
    float flatten = (1.0 - smoothstep(120.0, 215.0, d)) * (1.0 - smoothstep(16.0, 46.0, abs(x)));
    return mix(roll * 0.55 + 1.0 + side + ridge, 1.3, flatten);
    #endif
  }`,Dt=`
  uniform vec3 uTop, uMid, uHorizon, uSun, uSunDir;
  uniform float uTime;
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  vec3 sky(vec3 dir) {
    float h = max(dir.y, 0.0);
    vec3 c = mix(uHorizon, uMid, smoothstep(0.0, 0.2, h));
    c = mix(c, uTop, smoothstep(0.14, 0.75, h));
    float s = max(dot(dir, uSunDir), 0.0);
    return c + uSun * (pow(s, 6.0) * 0.16 + pow(s, 60.0) * 0.35);
  }`;function Ne(r){return{uTop:{value:new Y(r.top)},uMid:{value:new Y(r.mid)},uHorizon:{value:new Y(r.horizon)},uSun:{value:new Y(r.sun)},uSunDir:{value:new O(...r.sunAt).normalize()},uLight:{value:new Y(r.light)},uShade:{value:new Y(r.shade)},uTime:{value:0}}}const Lt=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>`;function Be(r,o){const a=new P(new vt(600,32,20),new It({uniforms:r,side:pe,depthWrite:!1,defines:o?{CITY:1}:{},vertexShader:"varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir;${Dt}
        void main() {
          vec3 dir = normalize(vDir);
          vec3 c = sky(dir);
          float s = dot(dir, uSunDir);
          c += uSun * (smoothstep(0.9990, 0.9996, s) * 5.0 + pow(max(s, 0.0), 900.0) * 0.9 + pow(max(s, 0.0), 180.0) * 0.35);
          if (dir.y > 0.02) {
            vec2 p = dir.xz / (dir.y + 0.12) * 1.5 + vec2(uTime * 0.012, 0.0);
            float n = noise(p) * 0.55 + noise(p * 2.3 + 4.0) * 0.28 + noise(p * 5.1) * 0.17;
            float cloud = smoothstep(0.52, 0.82, n) * smoothstep(0.02, 0.2, dir.y);
            vec3 lit = mix(uHorizon * 1.05, vec3(1.0), 0.35) + uSun * pow(max(s, 0.0), 8.0) * 0.6;
            #ifdef CITY
            lit = mix(uMid, uHorizon, 0.45) + uSun * pow(max(s, 0.0), 8.0) * 0.5;
            vec2 q = floor(dir.xz / (dir.y + 0.3) * 190.0);
            c += step(0.9975, hash(q)) * smoothstep(0.25, 0.6, dir.y) * 0.8;
            #endif
            c = mix(c, lit, cloud * 0.75);
          }
          gl_FragColor = vec4(c, 1.0);${Lt}
        }`}));return a.renderOrder=-10,a.frustumCulled=!1,a}const yt=3;function Ee(r,o){const a=o?2:110,s=o?2:160,p=o?700:a*yt,w=o?700:s*yt,M=new Ut(p,w,a,s).rotateX(-Math.PI/2).translate(0,0,-w/2+30),i=new P(M,new It({uniforms:r,defines:o?{CITY:1}:{},vertexShader:`
        varying vec3 vPos;
        varying float vRaw;
        varying vec3 vN;${Re}
        void main() {
          vec3 p = (modelMatrix * vec4(position, 1.0)).xyz;
          vec2 g = vec2(p.x, -p.z);
          vRaw = ground(g);
          p.y = max(vRaw, 0.0);
          vN = vec3(ground(g - vec2(1.5, 0.0)) - ground(g + vec2(1.5, 0.0)), 3.0, ground(g + vec2(0.0, 1.5)) - ground(g - vec2(0.0, 1.5)));
          vPos = p;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        varying vec3 vPos;
        varying float vRaw;
        varying vec3 vN;
        uniform vec3 uLight, uShade;${Dt}
        void main() {
          vec3 view = vPos - cameraPosition;
          float far = length(view);
          view /= far;
          vec3 c;
          #ifdef CITY
          // Wet tarmac: rough reflections of the sky plus painted lines
          vec2 g = vPos.xz;
          float grain = noise(g * 0.55) * 0.6 + noise(g * 3.0) * 0.4;
          vec3 n = normalize(vec3((noise(g * 1.3) - 0.5) * 0.10, 1.0, (noise(g * 1.3 + 9.0) - 0.5) * 0.22));
          vec3 r = reflect(view, n);
          float puddle = smoothstep(0.42, 0.62, noise(g * 0.12 + 3.0));
          float f = mix(0.10, 0.55, puddle) * pow(1.0 - max(-view.y, 0.0), 2.0) + 0.03;
          c = vec3(0.016, 0.013, 0.018) * (0.6 + grain) + sky(vec3(r.x, abs(r.y), r.z)) * f;
          vec2 grid = abs(fract(g / 10.0) - 0.5) * 10.0;
          float px = far * 0.0016 + 0.035;
          float line = max(smoothstep(px, 0.0, 5.0 - grid.x), smoothstep(px, 0.0, 5.0 - grid.y));
          c += vec3(0.95, 0.16, 0.10) * line * 0.5 * smoothstep(22.0, 15.0, abs(g.x));
          float edge = smoothstep(0.16 + px, 0.0, abs(abs(g.x) - 16.0));
          c += vec3(1.0, 0.24, 0.14) * edge * 1.6;
          #else
          vec3 n = normalize(vN);
          float patches = noise(vPos.xz * 0.08) * 0.6 + noise(vPos.xz * 0.5) * 0.4;
          float fine = noise(vPos.xz * 2.4);
          if (vRaw < 0.0) {
            vec3 wn = normalize(vec3(noise(vPos.xz * 0.9 + uTime * 0.7) - 0.5, 9.0, noise(vPos.xz * 0.9 - uTime * 0.6 + 7.0) - 0.5));
            vec3 r = reflect(view, wn);
            float f = 0.06 + 0.94 * pow(1.0 - max(-dot(view, wn), 0.0), 4.0);
            c = mix(mix(vec3(0.03, 0.17, 0.22), vec3(0.01, 0.06, 0.11), smoothstep(0.0, -2.5, vRaw)), sky(vec3(r.x, abs(r.y), r.z)), f);
            c += uSun * pow(max(dot(r, uSunDir), 0.0), 260.0) * 3.0;
            c = mix(vec3(0.75), c, smoothstep(0.0, 0.10, -vRaw + (fine - 0.5) * 0.06));
          } else {
            vec3 grass = mix(vec3(0.085, 0.145, 0.035), vec3(0.24, 0.25, 0.075), patches);
            vec3 rock = mix(vec3(0.17, 0.145, 0.125), vec3(0.33, 0.29, 0.25), fine * 0.6 + patches * 0.4);
            c = mix(vec3(0.46, 0.38, 0.25), grass, smoothstep(0.25, 1.1, vRaw + patches * 0.4));
            c = mix(c, rock, smoothstep(0.90, 0.74, n.y + (patches - 0.5) * 0.12));
            c = mix(c, vec3(0.85, 0.9, 0.96), smoothstep(33.0, 41.0, vRaw + patches * 9.0) * smoothstep(0.55, 0.8, n.y));
            c *= mix(vec3(1.0), vec3(1.18, 1.02, 0.78), smoothstep(0.45, 0.75, noise(vPos.xz * 0.018 + 5.0)));
            // The runway: worn tarmac, centre dashes, edge lines and threshold bars
            vec2 w = vec2(abs(vPos.x), -vPos.z);
            float px = far * 0.0012 + 0.02;
            float deck = smoothstep(5.2, 5.2 - px * 2.0, w.x) * step(-27.0, w.y) * step(w.y, 118.0);
            vec3 tar = vec3(0.075, 0.078, 0.085) * (0.75 + patches * 0.5);
            float mark = smoothstep(0.13 + px, 0.13, w.x) * step(0.45, fract(w.y / 9.0)) * step(-12.0, w.y);
            mark = max(mark, smoothstep(0.1 + px, 0.1, abs(w.x - 4.75)));
            mark = max(mark, step(-24.0, w.y) * step(w.y, -16.0) * step(0.5, fract(w.x / 1.5 + 0.1)) * step(w.x, 4.4));
            c = mix(c, mix(tar, vec3(0.62), mark * (0.6 + fine * 0.3)), deck);
            c *= 0.78 + fine * 0.44;
            float sun = max(dot(n, uSunDir), 0.0);
            c *= uLight * sun * 2.9 + uShade * (0.55 + 0.45 * n.y);
          }
          #endif
          float fog = 1.0 - exp(-pow(max(far - 40.0, 0.0) * 0.0042, 1.6));
          c = mix(c, sky(normalize(vec3(view.x, max(view.y, 0.015), view.z))), fog);
          gl_FragColor = vec4(c, 1.0);${Lt}
        }`}));return i.frustumCulled=!1,i}function U(r){const o=r.map(([s,p])=>{const w=s.index?s.toNonIndexed():s,M=new Y(p),i=new Float32Array(w.attributes.position.count*3);for(let h=0;h<i.length;h+=3)i.set([M.r,M.g,M.b],h);return w.setAttribute("color",new nt(i,3)),w}),a=new Ct;for(const s of["position","normal","color"]){const p=o.reduce((i,h)=>i+h.attributes[s].array.length,0),w=new Float32Array(p);let M=0;o.forEach(i=>{w.set(i.attributes[s].array,M),M+=i.attributes[s].array.length}),a.setAttribute(s,new nt(w,3))}return a}const G=r=>{const o=Math.sin(r*127.1+311.7)*43758.5453;return o-Math.floor(o)};function Vt(r,o,a,s){const p=new Int32Array(o).fill(-999),w=new de,M=new ve,i=new O(0,1,0),h=new O,z=new O;return r.frustumCulled=!1,u=>{let A=!1;for(let d=0;d<o;d++){const D=d/o*a,c=Math.ceil((u-25-D)/a);if(p[d]===c)continue;p[d]=c;const $=s(h,z,D+c*a,d+c*977);r.setMatrixAt(d,w.compose(h,M.setFromAxisAngle(i,$),z)),A=!0}A&&(r.instanceMatrix.needsUpdate=!0)}}function Ge(r){const o=r?260:620,a=Array.from({length:7},(i,h)=>{const z=1.75*(1-h/7.6),u=new ue(z,1.7-h*.08,13,1,!0).toNonIndexed(),A=u.attributes.position;for(let d=0;d<A.count;d++){if(A.getY(d)>0)continue;const D=Math.atan2(A.getZ(d),A.getX(d)),c=.78+.34*G(Math.round(D*20)+h*31);A.setXYZ(d,A.getX(d)*c,A.getY(d)-(c-.78)*.9,A.getZ(d)*c)}return u.computeVertexNormals(),[u.translate(0,1.5+h*.78,0),new Y("#2F4F24").lerp(new Y("#6C8F3E"),h/8)]}),s=U([[new xt(.14,.24,1.8,5).translate(0,.9,0),"#5A4030"],...a]),p=new $t(s,new me({vertexColors:!0}),o),w=new Y;for(let i=0;i<o;i++)p.setColorAt(i,w.setHSL(.2+G(i+.2)*.12,.25,.5+G(i+.6)*.34));const M=Vt(p,o,420,(i,h,z,u)=>{const d=(G(u)<.5?-1:1)*(27+G(u+.3)**1.6*85),D=E(!1,d,z),c=D<.9||D>30?1e-4:.7+G(u+.7)*1.1;return i.set(d,D-.2,-z),h.set(c,c*(.85+G(u+.9)*.5),c),G(u+.1)*6});return{mesh:p,place:M}}function Ye(r,o){const a=o?90:170,s=new $t(new L(1,1,1).translate(0,.5,0),new It({uniforms:r,vertexShader:`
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
        uniform vec3 uLight;${Dt}
        void main() {
          vec3 view = vPos - cameraPosition;
          float far = length(view);
          view /= far;
          float along = abs(vN.x) > 0.5 ? vPos.z : vPos.x;
          vec2 uv = vec2(along / 1.9, vPos.y / 2.7);
          vec2 id = floor(uv), f = fract(uv);
          float sun = max(dot(normalize(vN), uSunDir), 0.0);
          vec3 c = vec3(0.028, 0.022, 0.032) + uLight * sun * 0.05;
          float pane = step(0.18, f.x) * step(f.x, 0.82) * step(0.25, f.y) * step(f.y, 0.8) * step(abs(vN.y), 0.5);
          vec3 r = reflect(view, normalize(vN));
          c = mix(c, sky(vec3(r.x, abs(r.y), r.z)) * 0.32, pane * 0.8);
          float on = step(0.7, hash(id + floor(vSeed)));
          vec3 lamp = mix(vec3(1.0, 0.55, 0.25), vec3(1.0, 0.22, 0.14), step(0.75, hash(id * 1.7 + 3.0)));
          c += lamp * pane * on * 0.85;
          c += vec3(1.0, 0.2, 0.12) * smoothstep(0.35, 0.0, vTop - vPos.y) * step(abs(vN.y), 0.5) * 0.9;
          float fog = 1.0 - exp(-pow(max(far - 30.0, 0.0) * 0.0052, 1.5));
          c = mix(c, sky(normalize(vec3(view.x, max(view.y, 0.015), view.z))), fog);
          gl_FragColor = vec4(c, 1.0);${Lt}
        }`}),a),p=Vt(s,a,420,(w,M,i,h)=>{const z=G(h)<.5?-1:1,u=Math.floor(G(h+.3)*4),A=7+G(h+.5)*9;return w.set(z*(19+A/2+u*17),0,-i),M.set(A,9+G(h+.7)**2*48+u*11,7+G(h+.9)*10),0});return{mesh:s,place:p}}function He(r,o,a){const s=Ne(o),p=Be(s,o.city),w=Ee(s,o.city),M=o.city?Ye(s,a):Ge(a);return r.add(p,w,M.mesh),{update(i,h,z){s.uTime.value+=z,p.position.copy(h.position),w.position.z=-Math.floor(i/yt)*yt,M.place(i)}}}const zt="#E74C3C",mt="#ECF0F1",qe="#2C3E50",We=()=>new jt({vertexColors:!0,roughness:.55,metalness:.1}),_e={ring:r=>{const o=new q;return o.add(new P(new At(5,.22,10,48),r),new P(new At(5.35,.07,6,48),r)),o},hex:(r,o)=>{const a=new q;a.add(new P(new At(3.5,.2,8,6),r));const s=new P(new xt(.12,.12,40,6).translate(0,-23.2,0),o);return a.add(s),a},mast:(r,o)=>{const a=Array.from({length:9},(p,w)=>[new xt(.72-w*.05,.78-w*.05,5,10).translate(0,w*5+2.5,0),w%2?mt:zt]),s=new q;return s.add(new P(U(a),o),new P(new vt(.4,8,8).translate(0,45.3,0),r)),s},line:(r,o)=>{const a=[];for(const p of[-27,27])a.push([new L(.8,60,.8).translate(p,-28,0),"#8A97A3"],[new L(5,.4,.4).translate(p,0,0),"#8A97A3"]);for(const p of[-.5,.5])a.push([new L(54,.09,.09).translate(0,p,0),"#1B232B"]);for(let p=-21;p<=21;p+=6)a.push([new vt(.62,10,8).translate(p,0,0),p%4?zt:mt]);const s=new q;return s.add(new P(U(a),o)),s},balloon:(r,o)=>{const a=Array.from({length:12},(p,w)=>[new vt(4.6,3,14,w/12*Math.PI*2,Math.PI/6+.01).scale(1,1.12,1),[zt,mt,"#3498DB",mt][w%4]]);a.push([new xt(1.7,.75,1.9,12).translate(0,-5.4,0),qe],[new L(1.3,1,1.3).translate(0,-8,0),"#6B4A2C"]);const s=new q;return s.add(new P(U(a),o)),s},wall:(r,o)=>{const a=new q;return a.add(new P(U([[new L(34,1,1.4).translate(0,.5,0),"#2A2028"]]),o),new P(new L(34,.22,1.5),r)),a},bridge:(r,o)=>{const a=[[new L(36,26,2).translate(0,13,0),"#241C26"]];for(let p=-15;p<=15;p+=5)a.push([new L(.5,26,2.4).translate(p,13,0),"#352834"]);const s=new q;return s.add(new P(U(a),o),new P(new L(36,.25,2.2),r)),s},pillar:(r,o)=>{const a=new q;a.add(new P(U([[new L(3,60,3).translate(0,30,0),"#2A2028"]]),o));for(const s of[-1.5,1.5])a.add(new P(new L(.16,60,.16).translate(s,30,1.5),r));return a},slider:(r,o)=>{const a=new q;return a.add(new P(U([[new L(9,1.5,1.2),"#352834"]]),o),new P(new L(9.2,.16,1.3).translate(0,.75,0),r),new P(new L(9.2,.16,1.3).translate(0,-.75,0),r)),a},pad:r=>{const o=new q;for(const[a,s]of[[0,.7],[1.6,2.1],[3.4,3.9]])o.add(new P(new we(a,s,40).rotateX(-Math.PI/2),r));return o}};function Oe(r,o){const a=We(),s=new wt({color:o?16734789:16777215,side:xe}),p=new wt({color:o?16761512:5092607}),w=new wt({color:16777215});p.color.multiplyScalar(1.8),s.color.multiplyScalar(1.5),w.color.multiplyScalar(2.5);const M={},i=[];let h=0,z=0,u=0,A=0,d=1;const D=()=>(d=d*16807%2147483647,d/2147483647),c=(l,v)=>l+D()*(v-l);function $(l){const y=(M[l]??(M[l]=[])).pop()||_e[l](l==="ring"||l==="hex"?p:s,a);return y.userData.type=l,y.visible=!0,r.add(y),y}function J(l){l.mesh.visible=!1,r.remove(l.mesh),T(l.mesh,p),M[l.mesh.userData.type].push(l.mesh)}function T(l,v){/ring|hex/.test(l.userData.type)&&l.children.forEach(y=>y.material!==a&&(y.material=v))}function C(l,v,y,g,S){const R=$(l);R.position.set(v,y,-g);const N={type:l,mesh:R,d:g,x:v,y,depth:.7,...S};return i.push(N),N}function gt(l){if(o)u=Math.min(Math.max(u+c(-8,8),-10),10),A=Math.min(Math.max(A+c(-6,6),5),17),C("hex",u,A,l,{gate:!0,r:3.1});else{u=Math.min(Math.max(u+c(-13,13),-17),17);const v=Math.max(E(!1,u,l),0);A=Math.min(Math.max(A+c(-9,9),v+8),v+26),C("ring",u,A,l,{gate:!0,r:4.9})}}const W={mast(l){const v=u+c(-5,5);for(const y of D()<.5?[-10,9]:[0]){const g=E(!1,v+y,l)-.5;C("mast",v+y,g,l,{hit:(S,R)=>Math.abs(S-v-y)<.95&&R<g+46})}},line(l){const y=Math.max(E(!1,0,l),0)+c(8,17);C("line",0,y,l,{hit:(g,S)=>Math.abs(g)<27&&Math.abs(S-y)<.95})},balloon(l){const v=u+c(-7,7),y=Math.max(E(!1,v,l),0)+c(12,22);C("balloon",v,y,l,{depth:3.6,hit:(g,S)=>Math.hypot(g-v,(S-y)/1.1)<4.6||Math.abs(g-v)<1.2&&S<y&&S>y-8.6})},wall(l){const v=c(5,11),y=C("wall",0,0,l,{hit:(g,S)=>S<v});y.mesh.children[0].scale.y=v,y.mesh.children[1].position.y=v},bridge(l){const v=c(7,12);C("bridge",0,v,l,{depth:1.1,hit:(y,g)=>g>v&&g<v+26})},pillar(l){const v=u+c(-3,3);for(const y of D()<.6?[-8.5,8.5]:[0])C("pillar",v+y,0,l,{depth:1.6,hit:g=>Math.abs(g-v-y)<1.55})},slider(l){const v=D()*6,y=c(.9,1.5),g=Math.min(Math.max(A+c(-3,3),4),16),S=C("slider",0,g,l,{hit:(R,N)=>Math.abs(R-S.mesh.position.x)<4.6&&Math.abs(N-g)<.85});S.move=R=>S.mesh.position.x=Math.sin(R*y+v)*9}},Z=["mast","line","balloon","mast","line"],tt=["wall","pillar","slider","bridge","pillar","wall"];return{items:i,reset(){i.splice(0).forEach(J),d=Math.floor(Math.random()*1e9)+1,h=o?75:250,z=0,u=0,A=o?7:13},update(l,v){var y;for(;h<l+330;){const g=Math.min(z/30,1);if(z%2===0)gt(h);else{const S=o?tt:Z;W[S[Math.floor(D()*S.length)]](h)}o&&z%6===4&&C("pad",c(-7,7),.06,h+14,{pad:!0}),h+=(o?25:48)-g*(o?5:12),z++}for(;i.length&&i[0].d<l-14;)J(i.shift());for(const g of i)(y=g.move)==null||y.call(g,v)},pass(l){l.done=!0,T(l.mesh,w)}}}const Tt=14,dt=.24,Ot=9.8/(Tt*Tt*1.5),Ft=17,st=40,I=(r,o,a)=>Math.min(a,Math.max(o,r)),Pt=(r,o,a)=>r+(o-r)*a,F=(r,o)=>1-Math.exp(-r*o);async function $e(r,o,a,{input:s,onProgress:p,onEvent:w,reduce:M}){const i=o==="thestral",h=Le[o],z=window.matchMedia("(max-width: 1023px), (pointer: coarse)").matches,u=new ye({antialias:!0,powerPreference:"high-performance"}),A=u.domElement;A.className="absolute inset-0 block h-full w-full",u.toneMapping=ge,u.toneMappingExposure=h.exposure;const d=new Me;d.fog=new be(new Y(h.horizon).lerp(new Y(h.mid),.25),70,330);const D=ke(u);d.environment=D.texture,d.environmentIntensity=.75;const c=new Ae(60,1,.06,900),$=new Se(h.light,i?1.2:1.6);$.position.set(...h.sunAt),$.position.z*=-.4,d.add($,new ze(h.mid,i?"#301015":"#5A6B45",i?1.3:1));const J=()=>{d.traverse(e=>{var n,m,f,k;(n=e.geometry)==null||n.dispose(),(f=(m=e.material)==null?void 0:m.map)==null||f.dispose(),(k=e.material)==null||k.dispose(),e.isInstancedMesh&&e.dispose()}),D.dispose(),u.dispose(),u.forceContextLoss(),A.remove()};let T;try{T=await Fe(u,a,{few:z,onProgress:p})}catch(e){throw J(),e}T.light.setRGB(...h.craft),T.root.rotation.y=Math.PI;const C=new q;C.rotation.order="YXZ",C.add(T.root),d.add(C);const gt=He(d,h,z),W=Oe(d,h.city),Z=document.createElement("canvas");Z.width=Z.height=64;const tt=Z.getContext("2d"),l=tt.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(0,0,0,.7)"),l.addColorStop(1,"rgba(0,0,0,0)"),tt.fillStyle=l,tt.fillRect(0,0,64,64);const v=new P(new Ut(2.6,2.4).rotateX(-Math.PI/2),new wt({map:new Pe(Z),transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4}));d.add(v);const y=(e,n)=>{const m=new Ct;m.setAttribute("position",new nt(new Float32Array(e*6),3)),m.setAttribute("color",new nt(new Float32Array(e*6),3));const f=new Ie(m,new De({vertexColors:!0,transparent:!0,opacity:n,blending:_t,depthWrite:!1,fog:!1}));return f.frustumCulled=!1,d.add(f),f},g=46,S=y(g*2,.75),R=new Y(i?"#FF6A52":"#BFE4FF");for(let e=0;e<g*2;e++){const n=Math.floor(e/2)/g,m=(1-n)**1.5,f=(1-n-1/g)**1.5||0;S.geometry.attributes.color.array.set([R.r*m,R.g*m,R.b*m,R.r*f,R.g*f,R.b*f],e*6)}const N=[],rt=90,it=new Ct().setAttribute("position",new nt(new Float32Array(rt*3),3)),K=new Ce(it,new Te({color:i?16747100:16767392,size:.16,transparent:!0,blending:_t,depthWrite:!1}));K.frustumCulled=!1,K.visible=!1,d.add(K);const et=new Float32Array(rt*3),j=new P(new L(.62,.42,.42),new jt({color:"#C79A62",roughness:.8}));j.visible=!1,d.add(j);const Rt=a.parts.names.indexOf("Payload"),t={},V=new O,ct=new O,_=new O;let H="fly",lt=!1;const Xt=i?new O(0,.34,-.16):new O(0,.46,.34);let ht=1,ft=1,ot=Math.min(window.devicePixelRatio||1,z?1.6:2),at=0,pt=0,Nt=!1,Q=0,ut=0,Bt=0;function Et(){Object.assign(t,{ground:!0,air:0,g:1,near:0,x:0,y:Math.max(E(h.city,0,0),0)+(i?.2:0),d:0,v:0,vx:0,vy:0,roll:0,pitch:0,t:0,path:0,aoa:0,turn:0,buffet:0,yank:0,dip:1,why:"",stick:[0,0],thr:0,shake:0,stalled:!1,gates:0,streak:0,drops:0,score:0,warn:"",box:null,crashT:0}),H="fly",T.offsets.fill(0),T.offsetMap.needsUpdate=!0,K.visible=j.visible=!1,N.length=0,W.reset(),c.position.set(3.4,t.y+.7,2.6)}function Gt(e){H="crash",t.crashT=0,t.shake=M?0:1,t.reason=e,t.floor=Math.max(E(h.city,t.x,t.d),0),t.kick=a.parts.moves.map(()=>[(Math.random()-.5)*4,Math.random()*4,(Math.random()-.6)*4]);for(let n=0;n<rt;n++){it.attributes.position.array.set([t.x,t.y,-t.d],n*3);const m=Math.random()*6.28,f=2+Math.random()*9;et.set([Math.cos(m)*f,Math.random()*9,Math.sin(m)*f-5],n*3)}K.visible=!0,w("crash",Zt())}const Zt=()=>({reason:t.reason,score:Math.round(t.score),gates:t.gates,drops:t.drops,metres:Math.round(t.d)}),Kt=e=>e<dt?.3+5*e:Math.max(.75,1.5-(e-dt)*6);function Qt(e){const n=(t.thr>.1?.5:2.4)+.006*t.v*t.v;t.v=Math.max(0,t.v+(t.thr*7.5-n)*e),t.vx+=(s.x*Math.min(t.v*.12,1.8)-t.vx)*F(4,e),t.vy=0,t.d+=t.v*e,t.y=Math.max(E(!1,t.x,t.d),0);const m=I((t.v-10)/(Ft-10),0,1);t.pitch+=(m*Math.max(s.y,0)*.17-t.pitch)*F(4,e),t.roll+=(0-t.roll)*F(6,e),t.turn=t.vx*.05,t.buffet=Math.min(t.v/30,.45),t.stick=[s.x*.4,I(s.y,-1,1)*.4],t.warn=t.v<1&&t.thr<.1?"Hold to open the throttle":t.v>Ft-2?"Nose up":"",(t.v>Ft&&s.y>.1||t.v>22)&&(t.ground=!1,t.path=.08,t.aoa=.1)}function Jt(e){if(t.ground)return Qt(e);t.air+=e;const n=9.8;let m=s.y*.76;t.air<2.5&&(m=Math.max(m,.12)),t.y>st-6&&(m=Math.min(m,(st-t.y)*.1));const f=Math.max(Math.cos(t.roll),.3),k=I(Math.cos(t.path)/f+(m-t.path)*t.v*3/n,-.6,2.4);let x=I((k*n/(Ot*t.v*t.v)-.3)/5,-.2,.4);t.yank+=(I((s.y-.6)/.4,0,1)-t.yank)*F(s.y>.6?.8:6,e),x+=t.yank*.17*Math.min((27/t.v)**2,1.4),t.stalled&&(x=s.y>.5?.36:.09),t.aoa+=(x-t.aoa)*F(t.stalled?2.6:6,e);const b=Tt/Math.sqrt(f);!t.stalled&&t.aoa>dt?(t.stalled=!0,t.dip=Math.abs(t.roll)>.15?Math.sign(t.roll):Math.random()<.5?-1:1,t.why=Math.abs(t.roll)>.75?"Banked too hard":"Nose too high",w("stall",{})):t.stalled&&t.aoa<.14&&t.v>b*1.06&&(t.stalled=!1),t.dip*=Math.exp(-1.6*e);const B=Kt(t.aoa),X=Ot*t.v*t.v*B;t.g+=(X/n-t.g)*F(5,e);const kt=I((t.aoa-.16)/(dt-.16),0,1);t.buffet+=((t.stalled?1:kt)-t.buffet)*F(8,e);const ie=t.stalled?.35:1-kt*.35,qt=t.stalled?t.dip*.75+s.x*.45:s.x*1.08;t.roll+=(qt-t.roll)*F(4.4*ie,e),M||(t.roll+=(Math.sin(t.t*1.7)*Math.sin(t.t*.61+1)+Math.sin(t.t*3.1)*.35)*.14*e,t.path+=Math.sin(t.t*1.3+2)*Math.sin(t.t*.47)*.05*e),t.path=I(t.path+(X*Math.cos(t.roll)-n*Math.cos(t.path))/t.v*e,-1.05,.95),t.path-=I(t.y-(st-4),0,8)*.24*Math.max(t.path+.25,0)*2*e,t.pitch=t.path+t.aoa-.03;const ce=Pt(4.4,15.5,t.thr)*I((st+4-t.y)/10,0,1),le=(.0095+.0055*B*B+(t.stalled?.012:0))*t.v*t.v;t.v=I(t.v+(ce-le-n*Math.sin(t.path)*.95)*e,7,48),t.turn+=(X*Math.sin(t.roll)/t.v*2.2-t.turn*2.4)*e,t.turn=I(t.turn,-.85,.85);const Wt=t.v*Math.cos(t.path);t.vx=Wt*Math.sin(t.turn),t.vy=t.v*Math.sin(t.path),t.d+=Wt*Math.cos(t.turn*.6)*e,t.warn=t.stalled?s.y>.5?`${t.why}. Let the nose drop`:"Stall! Hold the throttle":kt>.35?Math.abs(t.roll)>.75?"Too much bank, ease off":"Nose too high, ease off":t.y>st-6?"Too high, come down":"";const he=I((qt-t.roll)*1.1+s.x*.22,-.5,.5),fe=I(t.aoa*1.3+(m-t.path)*.4,-.5,.5);t.stick[0]+=(he-t.stick[0])*F(14,e),t.stick[1]+=(fe-t.stick[1])*F(14,e)}function te(e){if(t.ground){t.warn="Hold to lift off",t.thr>.45&&(t.ground=!1,t.vy=1.5);return}const n=15+s.y*8+Math.min(t.d/500,4);t.v+=(n-t.v)*F(1.6,e),t.vx+=(s.x*15-t.vx)*F(3.6,e),t.vy=I(t.vy+(t.thr*34-14-t.vy*.9)*e,-10,11),t.y>24&&(t.vy=Math.min(t.vy,(27-t.y)*2)),t.roll+=(t.vx*.045-t.roll)*F(7,e),t.pitch+=(-.1-(n-13)*.024-t.pitch)*F(5,e),t.d+=t.v*e,t.x=I(t.x,-15.2,15.2),t.warn=t.y<1.8&&t.vy<-2?"Too low, throttle up":t.y>25?"Too high, let go":""}function ee(e){const n=i?.72:.86,m=Math.cos(t.roll)*n,f=Math.sin(t.roll)*n,k=[[t.x,t.y],[t.x+m,t.y-f],[t.x-m,t.y+f]];for(const[x,b]of k){const B=Math.max(E(h.city,x,t.d),0);if(!i&&(t.ground||t.air<1.2))t.y=Math.max(t.y,B);else if(b<B+.22){if(i&&t.vy>-7.5)t.y=Math.max(t.y,B+.2),t.vy=Math.max(t.vy,0);else if(!t.ground)return Gt(!i&&E(!1,x,t.d)<0?"You hit the water":"You hit the ground")}}for(const x of W.items){if(x.d-x.depth>t.d+.9)break;if(x.d+x.depth<t.d-e-.9){x.gate&&!x.done&&!x.missed&&(x.missed=!0,t.streak=0);continue}if(x.gate){if(x.done||x.missed||t.d<x.d)continue;if(Math.hypot(t.x-x.x,t.y-x.y)<x.r){W.pass(x),t.gates++,t.streak++;const b=10*Math.min(t.streak,5);t.score+=b,w("gate",{points:b,streak:t.streak})}}else if(x.hit&&k.some(([b,B])=>x.hit(b,B)))return Gt({mast:"You hit a mast",line:"You hit a power line",balloon:"You hit a balloon",wall:"You hit the wall",bridge:"You hit the bridge",pillar:"You hit a pillar",slider:"You hit a moving bar"}[x.type])}}function oe(){!i||H!=="fly"||t.box||(t.box={x:t.x,y:t.y-.7,d:t.d,vx:t.vx,vy:Math.min(t.vy,0),v:t.v},j.visible=!0,T.offsets[Rt*4+1]=-900,T.offsetMap.needsUpdate=!0)}function ae(e){const n=t.box;if(n){if(n.wait===void 0){if(n.vy-=14*e,n.v*=1-.55*e,n.x+=n.vx*e,n.y+=n.vy*e,n.d+=n.v*e,n.y<.22){n.y=.22,n.wait=.7;const m=W.items.find(f=>f.pad&&!f.done&&Math.hypot(f.x-n.x,f.d-n.d)<4.3);m?(m.done=!0,t.drops++,t.score+=50,w("drop",{points:50})):w("miss",{})}}else if((n.wait-=e)<0){t.box=null,j.visible=!1,T.offsets[Rt*4+1]=0,T.offsetMap.needsUpdate=!0;return}j.position.set(n.x,n.y,-n.d),j.rotation.set(n.y*.12,0,n.y*.08)}}function se(e){t.crashT+=e;const n=t.crashT,m=1-Math.exp(-n*5),{offsets:f,count:k}=T;for(let b=0;b<k;b++){const B=a.parts.moves[b],X=t.kick[b];_.set(-B[0],B[1],-B[2]).multiplyScalar(m*1.5),f[b*4]=_.x+X[0]*m*.5,f[b*4+1]=Math.max(_.y+X[1]*n-5.5*n*n,t.floor-t.y+.12+b%7*.02),f[b*4+2]=_.z+X[2]*m*.45-Math.min(n,.8)*2.5,f[b*4+3]=Math.min(m,1)}T.offsetMap.needsUpdate=!0;const x=it.attributes.position.array;for(let b=0;b<rt*3;b+=3)et[b+1]-=12*e,x[b]+=et[b]*e,x[b+1]=Math.max(x[b+1]+et[b+1]*e,t.floor+.05),x[b+2]+=et[b+2]*e;it.attributes.position.needsUpdate=!0,K.material.opacity=Math.max(0,1-n/2)}function ne(){const e=Math.cos(t.roll)*.88,n=Math.sin(t.roll)*.88;N.unshift([t.x-e,t.y+n,-t.d+.1,t.x+e,t.y-n,-t.d+.1]),N.length>g+1&&N.pop();const m=S.geometry.attributes.position.array;for(let f=0;f<g;f++){const k=N[Math.min(f,N.length-1)],x=N[Math.min(f+1,N.length-1)];m.set([k[0],k[1],k[2],x[0],x[1],x[2],k[3],k[4],k[5],x[3],x[4],x[5]],f*12)}S.geometry.attributes.position.needsUpdate=!0,S.material.opacity=i?.14:I((t.aoa-.09)*5,0,.7)}function re(e){const n=I((t.v-14)/30,0,1);if(H==="crash"){const f=.5+t.crashT*.35,k=Math.max(t.y+1.5*t.crashT-5.5*t.crashT**2,t.floor+.4);V.set(t.x+Math.sin(f)*4.4,k+1.7,-t.d+Math.cos(f)*4.4-1.5),ct.lerp(_.set(t.x,k,-t.d-1.8),F(7,e)),c.position.lerp(V,F(3.4,e))}else{t.near+=((t.ground?0:1)-t.near)*F(1.2,e);const f=Pt(1.5,0,t.near);V.set(t.x-t.vx*.055,t.y+(i?1.35:1.5)-f*.2-t.vy*.03,-t.d+(i?3.5:3)+f+n*.6);const k=t.t<1.6?2.2:9;c.position.x+=(V.x-c.position.x)*F(k,e),c.position.y+=(V.y-c.position.y)*F(k,e),c.position.z=V.z+(c.position.z-t.v*e-V.z)*Math.exp(-k*e);const x=Math.max(E(h.city,c.position.x,-c.position.z),0)+.6;c.position.y=Math.max(c.position.y,x);const b=t.t<1.2?2:12;_.set(t.x+t.vx*.12,t.y+(i?.5:.25)+t.vy*.1,-t.d-Pt(5,b,t.near)),ct.lerp(_,t.t<.1?1:F(8,e)),ct.z=_.z}!M&&!i&&t.buffet>.05&&H==="fly"&&(c.position.x+=Math.sin(t.t*71)*t.buffet*.018,c.position.y+=Math.sin(t.t*83)*t.buffet*.026),t.shake>.01&&(t.shake*=Math.exp(-3.5*e),c.position.x+=(Math.random()-.5)*t.shake*.5,c.position.y+=(Math.random()-.5)*t.shake*.5),lt&&H==="fly"?(C.updateMatrixWorld(),c.position.copy(_.copy(Xt).applyMatrix4(C.matrixWorld)),c.quaternion.copy(C.quaternion)):(c.up.set(H==="crash"?0:Math.sin(t.roll*.34),1,0),c.lookAt(ct));const m=(ht<ft?74:lt?66:58)+(M?0:n*16);Math.abs(m-c.fov)>.05&&(c.fov+=(m-c.fov)*F(4,e),c.updateProjectionMatrix())}function Yt(e){if(t.t+=e,H==="fly"){t.thr+=((s.throttle?1:0)-t.thr)*F(s.throttle?7:5,e);const k=t.d;i?te(e):Jt(e),t.x+=t.vx*e,t.y+=t.vy*e,t.score+=(t.d-k)*.1,W.update(t.d,t.t),ee(t.d-k),ae(e),ne(),Bt+=e*(i?(t.ground?6:24)+t.thr*14:18+t.thr*22)}else se(e*(M?1:t.crashT<.5?.45:1));if(C.position.set(t.x,t.y,-t.d),H==="fly"){const k=i||M?0:t.buffet*.02;C.rotation.set(t.pitch+Math.sin(t.t*67)*k,i?-t.vx*.012:-t.turn*.8,-t.roll+Math.sin(t.t*59)*k)}i||T.steer([-t.stick[0],t.stick[0],t.stick[1],t.stick[0]*.5,t.stick[0]*.5]);const n=S.visible=H==="fly";T.spinProps(Bt,n?0:1),T.sortFilms(c.position.y>t.y);const m=Math.max(E(h.city,t.x,t.d),0),f=t.y-m;v.position.set(t.x,m+.06,-t.d),v.scale.setScalar(1+f*.05),v.material.opacity=I(1-f/26,.12,1)*(n?1:0),re(e),gt.update(t.d,c,e)}function Mt(e){Q=requestAnimationFrame(Mt);const n=Math.min((e-ut)/1e3,.05);ut=e,Yt(n),u.render(d,c),H==="fly"&&w("tick",{score:t.score,height:t.y-Math.max(E(h.city,t.x,t.d),0),speed:t.v,throttle:t.thr,warn:t.warn,roll:t.roll,pitch:t.pitch,aoa:i?0:t.aoa,g:t.g,fov:c.fov,onboard:lt}),!Nt&&(at=n>.022?at+1:Math.max(0,at-.5),!(at<=40)&&(at=0,pt&&ot<=pt*.66?(Nt=!0,n>.03&&n<.037&&(ot=pt)):(pt||(pt=ot),ot*=.8),bt()))}function bt(){ht=r.clientWidth||1,ft=r.clientHeight||1,u.setPixelRatio(ot),u.setSize(ht,ft,!1),c.aspect=ht/ft,c.updateProjectionMatrix()}Et(),bt(),W.update(0,0),Yt(.016),await u.compileAsync(d,c);const Ht=new ResizeObserver(bt);return Ht.observe(r),{canvas:A,start(){Et(),ut=performance.now(),cancelAnimationFrame(Q),Q=requestAnimationFrame(Mt)},pause(e){cancelAnimationFrame(Q),!e&&(ut=performance.now(),Q=requestAnimationFrame(Mt))},dropParcel:oe,setView(e){lt=e},state:t,items:W.items,dispose(){cancelAnimationFrame(Q),Ht.disconnect(),J()}}}export{$e as createFlightGame};
