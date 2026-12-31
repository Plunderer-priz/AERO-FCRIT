import{C as N,V as Q,M as P,S as yt,a as Dt,B as ie,P as _t,I as Ot,b as E,c as ce,d as Mt,e as le,f as he,Q as fe,g as ht,h as Ct,i as bt,D as ue,j as $t,G as H,R as de,T as Ft,W as pe,A as me,k as ve,F as xe,s as we,l as ge,m as ye,H as Me,n as be,o as Ae,p as ke,q as Se,r as Ut,L as ze,t as Fe}from"./craft-C3bpDUQS.js";const Pe={garuda:{city:!1,top:"#1B5C9E",mid:"#7FB6DE",horizon:"#F6D9B8",sun:"#FFE2B0",sunAt:[-.42,.24,-.87],light:"#FFF1DC",shade:"#6E8FB0",craft:[1.25,1.2,1.14],exposure:.92},thestral:{city:!0,top:"#12080F",mid:"#5E1A22",horizon:"#F0573F",sun:"#FFB089",sunAt:[.3,.1,-.95],light:"#FF9A7A",shade:"#4A2030",craft:[1.7,1.35,1.3],exposure:1}},Ce=(a,o,s)=>{const n=Math.min(Math.max((s-a)/(o-a),0),1);return n*n*(3-2*n)};function U(a,o,s){if(a)return 0;const{sin:n,abs:u,max:p,min:y}=Math,i=3.2*n(o*.045+s*.021)+2.6*n(s*.037-o*.028+1.7)+1.4*n(o*.11+s*.083),h=Ce(24,100,u(o))*(24+16*n(s*.017+o*.01)+9*n(s*.043+o*.05)+5*n(o*.13+s*.11)),k=(6+9*y(p(s,0)/1500,1))*p(0,n(s*.01122-2.9))**8;return i*.55+1+h+k}const Te=`
  float ground(vec2 p) {
    #ifdef CITY
    return 0.0;
    #else
    float x = p.x, d = p.y;
    float roll = 3.2 * sin(x * 0.045 + d * 0.021) + 2.6 * sin(d * 0.037 - x * 0.028 + 1.7) + 1.4 * sin(x * 0.11 + d * 0.083);
    float side = smoothstep(24.0, 100.0, abs(x)) * (24.0 + 16.0 * sin(d * 0.017 + x * 0.01) + 9.0 * sin(d * 0.043 + x * 0.05) + 5.0 * sin(x * 0.13 + d * 0.11));
    float ridge = (6.0 + 9.0 * min(max(d, 0.0) / 1500.0, 1.0)) * pow(max(0.0, sin(d * 0.01122 - 2.9)), 8.0);
    return roll * 0.55 + 1.0 + side + ridge;
    #endif
  }`,It=`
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
  }`;function De(a){return{uTop:{value:new N(a.top)},uMid:{value:new N(a.mid)},uHorizon:{value:new N(a.horizon)},uSun:{value:new N(a.sun)},uSunDir:{value:new Q(...a.sunAt).normalize()},uLight:{value:new N(a.light)},uShade:{value:new N(a.shade)},uTime:{value:0}}}const Rt=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>`;function Ie(a,o){const s=new P(new yt(600,32,20),new Dt({uniforms:a,side:ie,depthWrite:!1,defines:o?{CITY:1}:{},vertexShader:"varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir;${It}
        void main() {
          vec3 dir = normalize(vDir);
          vec3 c = sky(dir);
          float s = dot(dir, uSunDir);
          c += uSun * smoothstep(0.9987, 0.9994, s) * 5.0;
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
          gl_FragColor = vec4(c, 1.0);${Rt}
        }`}));return s.renderOrder=-10,s.frustumCulled=!1,s}const At=3;function Re(a,o){const s=o?2:110,n=o?2:160,u=o?700:s*At,p=o?700:n*At,y=new _t(u,p,s,n).rotateX(-Math.PI/2).translate(0,0,-p/2+30),i=new P(y,new Dt({uniforms:a,defines:o?{CITY:1}:{},vertexShader:`
        varying vec3 vPos;
        varying float vRaw;
        varying vec3 vN;${Te}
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
        uniform vec3 uLight, uShade;${It}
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
            c *= 0.78 + fine * 0.44;
            float sun = max(dot(n, uSunDir), 0.0);
            c *= uLight * sun * 2.9 + uShade * (0.55 + 0.45 * n.y);
          }
          #endif
          float fog = 1.0 - exp(-pow(max(far - 40.0, 0.0) * 0.0042, 1.6));
          c = mix(c, sky(normalize(vec3(view.x, max(view.y, 0.015), view.z))), fog);
          gl_FragColor = vec4(c, 1.0);${Rt}
        }`}));return i.frustumCulled=!1,i}function V(a){const o=a.map(([n,u])=>{const p=n.index?n.toNonIndexed():n,y=new N(u),i=new Float32Array(p.attributes.position.count*3);for(let h=0;h<i.length;h+=3)i.set([y.r,y.g,y.b],h);return p.setAttribute("color",new ht(i,3)),p}),s=new Ct;for(const n of["position","normal","color"]){const u=o.reduce((i,h)=>i+h.attributes[n].array.length,0),p=new Float32Array(u);let y=0;o.forEach(i=>{p.set(i.attributes[n].array,y),y+=i.attributes[n].array.length}),s.setAttribute(n,new ht(p,3))}return s}const W=a=>{const o=Math.sin(a*127.1+311.7)*43758.5453;return o-Math.floor(o)};function jt(a,o,s,n){const u=new Int32Array(o).fill(-1),p=new he,y=new fe,i=new Q(0,1,0),h=new Q,k=new Q;return a.frustumCulled=!1,m=>{let b=!1;for(let g=0;g<o;g++){const C=g/o*s,l=Math.ceil((m-25-C)/s);if(u[g]===l)continue;u[g]=l;const Z=n(h,k,C+l*s,g+l*977);a.setMatrixAt(g,p.compose(h,y.setFromAxisAngle(i,Z),k)),b=!0}b&&(a.instanceMatrix.needsUpdate=!0)}}function Ee(a){const o=a?260:620,s=Array.from({length:7},(y,i)=>{const h=1.75*(1-i/7.6),k=new ce(h,1.7-i*.08,13,1,!0).toNonIndexed(),m=k.attributes.position;for(let b=0;b<m.count;b++){if(m.getY(b)>0)continue;const g=Math.atan2(m.getZ(b),m.getX(b)),C=.78+.34*W(Math.round(g*20)+i*31);m.setXYZ(b,m.getX(b)*C,m.getY(b)-(C-.78)*.9,m.getZ(b)*C)}return k.computeVertexNormals(),[k.translate(0,1.5+i*.78,0),new N("#2F4F24").lerp(new N("#6C8F3E"),i/8)]}),n=V([[new Mt(.14,.24,1.8,5).translate(0,.9,0),"#5A4030"],...s]),u=new Ot(n,new le({vertexColors:!0}),o),p=jt(u,o,420,(y,i,h,k)=>{const b=(W(k)<.5?-1:1)*(27+W(k+.3)**1.6*85),g=U(!1,b,h),C=g<.9||g>30?1e-4:.7+W(k+.7)*1.1;return y.set(b,g-.2,-h),i.set(C,C*(.85+W(k+.9)*.5),C),W(k+.1)*6});return{mesh:u,place:p}}function Le(a,o){const s=o?90:170,n=new Ot(new E(1,1,1).translate(0,.5,0),new Dt({uniforms:a,vertexShader:`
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
        uniform vec3 uLight;${It}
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
          gl_FragColor = vec4(c, 1.0);${Rt}
        }`}),s),u=jt(n,s,420,(p,y,i,h)=>{const k=W(h)<.5?-1:1,m=Math.floor(W(h+.3)*4),b=7+W(h+.5)*9;return p.set(k*(19+b/2+m*17),0,-i),y.set(b,9+W(h+.7)**2*48+m*11,7+W(h+.9)*10),0});return{mesh:n,place:u}}function Be(a,o,s){const n=De(o),u=Ie(n,o.city),p=Re(n,o.city),y=o.city?Le(n,s):Ee(s);return a.add(u,p,y.mesh),{update(i,h,k){n.uTime.value+=k,u.position.copy(h.position),p.position.z=-Math.floor(i/At)*At,y.place(i)}}}const Pt="#E74C3C",wt="#ECF0F1",Ne="#2C3E50",Ge=()=>new $t({vertexColors:!0,roughness:.55,metalness:.1}),Ye={ring:a=>{const o=new H;return o.add(new P(new Ft(5,.22,10,48),a),new P(new Ft(5.35,.07,6,48),a)),o},hex:(a,o)=>{const s=new H;s.add(new P(new Ft(3.5,.2,8,6),a));const n=new P(new Mt(.12,.12,40,6).translate(0,-23.2,0),o);return s.add(n),s},mast:(a,o)=>{const s=Array.from({length:9},(u,p)=>[new Mt(.72-p*.05,.78-p*.05,5,10).translate(0,p*5+2.5,0),p%2?wt:Pt]),n=new H;return n.add(new P(V(s),o),new P(new yt(.4,8,8).translate(0,45.3,0),a)),n},line:(a,o)=>{const s=[];for(const u of[-27,27])s.push([new E(.8,60,.8).translate(u,-28,0),"#8A97A3"],[new E(5,.4,.4).translate(u,0,0),"#8A97A3"]);for(const u of[-.5,.5])s.push([new E(54,.09,.09).translate(0,u,0),"#1B232B"]);for(let u=-21;u<=21;u+=6)s.push([new yt(.62,10,8).translate(u,0,0),u%4?Pt:wt]);const n=new H;return n.add(new P(V(s),o)),n},balloon:(a,o)=>{const s=Array.from({length:12},(u,p)=>[new yt(4.6,3,14,p/12*Math.PI*2,Math.PI/6+.01).scale(1,1.12,1),[Pt,wt,"#3498DB",wt][p%4]]);s.push([new Mt(1.7,.75,1.9,12).translate(0,-5.4,0),Ne],[new E(1.3,1,1.3).translate(0,-8,0),"#6B4A2C"]);const n=new H;return n.add(new P(V(s),o)),n},wall:(a,o)=>{const s=new H;return s.add(new P(V([[new E(34,1,1.4).translate(0,.5,0),"#2A2028"]]),o),new P(new E(34,.22,1.5),a)),s},bridge:(a,o)=>{const s=[[new E(36,26,2).translate(0,13,0),"#241C26"]];for(let u=-15;u<=15;u+=5)s.push([new E(.5,26,2.4).translate(u,13,0),"#352834"]);const n=new H;return n.add(new P(V(s),o),new P(new E(36,.25,2.2),a)),n},pillar:(a,o)=>{const s=new H;s.add(new P(V([[new E(3,60,3).translate(0,30,0),"#2A2028"]]),o));for(const n of[-1.5,1.5])s.add(new P(new E(.16,60,.16).translate(n,30,1.5),a));return s},slider:(a,o)=>{const s=new H;return s.add(new P(V([[new E(9,1.5,1.2),"#352834"]]),o),new P(new E(9.2,.16,1.3).translate(0,.75,0),a),new P(new E(9.2,.16,1.3).translate(0,-.75,0),a)),s},pad:a=>{const o=new H;for(const[s,n]of[[0,.7],[1.6,2.1],[3.4,3.9]])o.add(new P(new de(s,n,40).rotateX(-Math.PI/2),a));return o}};function He(a,o){const s=Ge(),n=new bt({color:o?16734789:16777215,side:ue}),u=new bt({color:o?16761512:5092607}),p=new bt({color:16777215});u.color.multiplyScalar(1.8),n.color.multiplyScalar(1.5),p.color.multiplyScalar(2.5);const y={},i=[];let h=0,k=0,m=0,b=0,g=1;const C=()=>(g=g*16807%2147483647,g/2147483647),l=(c,d)=>c+C()*(d-c);function Z(c){const v=(y[c]??(y[c]=[])).pop()||Ye[c](c==="ring"||c==="hex"?u:n,s);return v.userData.type=c,v.visible=!0,a.add(v),v}function st(c){c.mesh.visible=!1,a.remove(c.mesh),T(c.mesh,u),y[c.mesh.userData.type].push(c.mesh)}function T(c,d){/ring|hex/.test(c.userData.type)&&c.children.forEach(v=>v.material!==s&&(v.material=d))}function R(c,d,v,A,S){const _=Z(c);_.position.set(d,v,-A);const G={type:c,mesh:_,d:A,x:d,y:v,depth:.7,...S};return i.push(G),G}function kt(c){if(o)m=Math.min(Math.max(m+l(-8,8),-10),10),b=Math.min(Math.max(b+l(-6,6),5),17),R("hex",m,b,c,{gate:!0,r:3.1});else{m=Math.min(Math.max(m+l(-13,13),-17),17);const d=Math.max(U(!1,m,c),0);b=Math.min(Math.max(b+l(-9,9),d+8),d+26),R("ring",m,b,c,{gate:!0,r:4.9})}}const $={mast(c){const d=m+l(-5,5);for(const v of C()<.5?[-10,9]:[0]){const A=U(!1,d+v,c)-.5;R("mast",d+v,A,c,{hit:(S,_)=>Math.abs(S-d-v)<.95&&_<A+46})}},line(c){const v=Math.max(U(!1,0,c),0)+l(8,17);R("line",0,v,c,{hit:(A,S)=>Math.abs(A)<27&&Math.abs(S-v)<.95})},balloon(c){const d=m+l(-7,7),v=Math.max(U(!1,d,c),0)+l(12,22);R("balloon",d,v,c,{depth:3.6,hit:(A,S)=>Math.hypot(A-d,(S-v)/1.1)<4.6||Math.abs(A-d)<1.2&&S<v&&S>v-8.6})},wall(c){const d=l(5,11),v=R("wall",0,0,c,{hit:(A,S)=>S<d});v.mesh.children[0].scale.y=d,v.mesh.children[1].position.y=d},bridge(c){const d=l(7,12);R("bridge",0,d,c,{depth:1.1,hit:(v,A)=>A>d&&A<d+26})},pillar(c){const d=m+l(-3,3);for(const v of C()<.6?[-8.5,8.5]:[0])R("pillar",d+v,0,c,{depth:1.6,hit:A=>Math.abs(A-d-v)<1.55})},slider(c){const d=C()*6,v=l(.9,1.5),A=Math.min(Math.max(b+l(-3,3),4),16),S=R("slider",0,A,c,{hit:(_,G)=>Math.abs(_-S.mesh.position.x)<4.6&&Math.abs(G-A)<.85});S.move=_=>S.mesh.position.x=Math.sin(_*v+d)*9}},J=["mast","line","balloon","mast","line"],nt=["wall","pillar","slider","bridge","pillar","wall"];return{items:i,reset(){i.splice(0).forEach(st),g=Math.floor(Math.random()*1e9)+1,h=o?75:130,k=0,m=0,b=o?7:13},update(c,d){var v;for(;h<c+330;){const A=Math.min(k/30,1);if(k%2===0)kt(h);else{const S=o?nt:J;$[S[Math.floor(C()*S.length)]](h)}o&&k%6===4&&R("pad",l(-7,7),.06,h+14,{pad:!0}),h+=(o?25:48)-A*(o?5:12),k++}for(;i.length&&i[0].d<c-14;)st(i.shift());for(const A of i)(v=A.move)==null||v.call(A,d)},pass(c){c.done=!0,T(c.mesh,p)}}}const Tt=14,gt=.24,Wt=9.8/(Tt*Tt*1.5),lt=40,D=(a,o,s)=>Math.min(s,Math.max(o,a)),Ue=(a,o,s)=>a+(o-a)*s,I=(a,o)=>1-Math.exp(-a*o);async function _e(a,o,s,{input:n,onProgress:u,onEvent:p,reduce:y}){const i=o==="thestral",h=Pe[o],k=window.matchMedia("(max-width: 1023px), (pointer: coarse)").matches,m=new pe({antialias:!0,powerPreference:"high-performance"}),b=m.domElement;b.className="absolute inset-0 block h-full w-full",m.toneMapping=me,m.toneMappingExposure=h.exposure;const g=new ve;g.fog=new xe(new N(h.horizon).lerp(new N(h.mid),.25),70,330);const C=we(m);g.environment=C.texture,g.environmentIntensity=.75;const l=new ge(60,1,.1,900),Z=new ye(h.light,i?1.2:1.6);Z.position.set(...h.sunAt),Z.position.z*=-.4,g.add(Z,new Me(h.mid,i?"#301015":"#5A6B45",i?1.3:1));const st=()=>{g.traverse(e=>{var r,x,f,z;(r=e.geometry)==null||r.dispose(),(f=(x=e.material)==null?void 0:x.map)==null||f.dispose(),(z=e.material)==null||z.dispose(),e.isInstancedMesh&&e.dispose()}),C.dispose(),m.dispose(),m.forceContextLoss(),b.remove()};let T;try{T=await be(m,s,{few:k,onProgress:u})}catch(e){throw st(),e}T.light.setRGB(...h.craft),T.root.rotation.y=Math.PI;const R=new H;R.rotation.order="YXZ",R.add(T.root),g.add(R);const kt=Be(g,h,k),$=He(g,h.city),J=document.createElement("canvas");J.width=J.height=64;const nt=J.getContext("2d"),c=nt.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(0,0,0,.7)"),c.addColorStop(1,"rgba(0,0,0,0)"),nt.fillStyle=c,nt.fillRect(0,0,64,64);const d=new P(new _t(2.6,2.4).rotateX(-Math.PI/2),new bt({map:new Ae(J),transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4}));g.add(d);const v=(e,r)=>{const x=new Ct;x.setAttribute("position",new ht(new Float32Array(e*6),3)),x.setAttribute("color",new ht(new Float32Array(e*6),3));const f=new ze(x,new Fe({vertexColors:!0,transparent:!0,opacity:r,blending:Ut,depthWrite:!1,fog:!1}));return f.frustumCulled=!1,g.add(f),f},A=y?0:60,S=v(Math.max(A,1),.5),_=Array.from({length:A},()=>[Math.random()*6.28,3+Math.random()*11,Math.random()*60]),G=46,at=v(G*2,.75),tt=new N(i?"#FF6A52":"#BFE4FF");for(let e=0;e<G*2;e++){const r=Math.floor(e/2)/G,x=(1-r)**1.5,f=(1-r-1/G)**1.5||0;at.geometry.attributes.color.array.set([tt.r*x,tt.g*x,tt.b*x,tt.r*f,tt.g*f,tt.b*f],e*6)}const j=[],ft=90,ut=new Ct().setAttribute("position",new ht(new Float32Array(ft*3),3)),et=new ke(ut,new Se({color:i?16747100:16767392,size:.16,transparent:!0,blending:Ut,depthWrite:!1}));et.frustumCulled=!1,et.visible=!1,g.add(et);const rt=new Float32Array(ft*3),K=new P(new E(.62,.42,.42),new $t({color:"#C79A62",roughness:.8}));K.visible=!1,g.add(K);const Et=s.parts.names.indexOf("Payload"),t={},q=new Q,dt=new Q,X=new Q;let O="fly",pt=1,mt=1,vt=Math.min(window.devicePixelRatio||1,k?1.6:2),it=0,ot=0,xt=0,Lt=0;function Bt(){Object.assign(t,{x:0,y:i?6:13,d:0,v:i?14:26,vx:0,vy:0,roll:0,pitch:0,t:0,path:0,aoa:.05,turn:0,buffet:0,yank:0,dip:1,why:"",stick:[0,0],thr:0,shake:0,stalled:!1,gates:0,streak:0,drops:0,score:0,warn:"",box:null,crashT:0}),O="fly",T.offsets.fill(0),T.offsetMap.needsUpdate=!0,et.visible=K.visible=!1,j.length=0,$.reset(),l.position.set(5.5,t.y+.6,1.5)}function Nt(e){O="crash",t.crashT=0,t.shake=y?0:1,t.reason=e,t.floor=Math.max(U(h.city,t.x,t.d),0),t.kick=s.parts.moves.map(()=>[(Math.random()-.5)*4,Math.random()*4,(Math.random()-.6)*4]);for(let r=0;r<ft;r++){ut.attributes.position.array.set([t.x,t.y,-t.d],r*3);const x=Math.random()*6.28,f=2+Math.random()*9;rt.set([Math.cos(x)*f,Math.random()*9,Math.sin(x)*f-5],r*3)}et.visible=!0,p("crash",Xt())}const Xt=()=>({reason:t.reason,score:Math.round(t.score),gates:t.gates,drops:t.drops,metres:Math.round(t.d)}),Vt=e=>e<gt?.3+5*e:Math.max(.75,1.5-(e-gt)*6);function Zt(e){let x=n.y*.76;t.y>lt-6&&(x=Math.min(x,(lt-t.y)*.1));const f=Math.max(Math.cos(t.roll),.3),z=D(Math.cos(t.path)/f+(x-t.path)*t.v*3/9.8,-.6,2.4);let w=D((z*9.8/(Wt*t.v*t.v)-.3)/5,-.2,.4);t.yank+=(D((n.y-.6)/.4,0,1)-t.yank)*I(n.y>.6?.8:6,e),w+=t.yank*.17*Math.min((27/t.v)**2,1.4),t.stalled&&(w=n.y>.5?.36:.09),t.aoa+=(w-t.aoa)*I(t.stalled?2.6:6,e);const M=Tt/Math.sqrt(f);!t.stalled&&t.aoa>gt?(t.stalled=!0,t.dip=Math.abs(t.roll)>.15?Math.sign(t.roll):Math.random()<.5?-1:1,t.why=Math.abs(t.roll)>.75?"Banked too hard":"Nose too high",p("stall",{})):t.stalled&&t.aoa<.14&&t.v>M*1.06&&(t.stalled=!1),t.dip*=Math.exp(-1.6*e);const L=Vt(t.aoa),F=Wt*t.v*t.v*L,B=D((t.aoa-.16)/(gt-.16),0,1);t.buffet+=((t.stalled?1:B)-t.buffet)*I(8,e);const Y=t.stalled?.35:1-B*.35,ct=t.stalled?t.dip*.75+n.x*.45:n.x*1.08;t.roll+=(ct-t.roll)*I(4.4*Y,e),t.path=D(t.path+(F*Math.cos(t.roll)-9.8*Math.cos(t.path))/t.v*e,-1.05,.95),t.path-=D(t.y-(lt-4),0,8)*.24*Math.max(t.path+.25,0)*2*e,t.pitch=t.path+t.aoa-.03;const se=Ue(4.4,15.5,t.thr)*D((lt+4-t.y)/10,0,1),ne=(.0095+.0055*L*L+(t.stalled?.012:0))*t.v*t.v;t.v=D(t.v+(se-ne-9.8*Math.sin(t.path)*.95)*e,7,48),t.turn+=(F*Math.sin(t.roll)/t.v*2.2-t.turn*2.4)*e,t.turn=D(t.turn,-.85,.85);const Ht=t.v*Math.cos(t.path);t.vx=Ht*Math.sin(t.turn),t.vy=t.v*Math.sin(t.path),t.d+=Ht*Math.cos(t.turn*.6)*e,t.warn=t.stalled?n.y>.5?`${t.why}. Let the nose drop`:"Stall! Hold the throttle":B>.35?Math.abs(t.roll)>.75?"Too much bank, ease off":"Nose too high, ease off":t.y>lt-6?"Too high, come down":"";const ae=D((ct-t.roll)*1.1+n.x*.22,-.5,.5),re=D(t.aoa*1.3+(x-t.path)*.4,-.5,.5);t.stick[0]+=(ae-t.stick[0])*I(14,e),t.stick[1]+=(re-t.stick[1])*I(14,e)}function Kt(e){const r=15+n.y*8+Math.min(t.d/500,4);t.v+=(r-t.v)*I(1.6,e),t.vx+=(n.x*15-t.vx)*I(3.6,e),t.vy=D(t.vy+(t.thr*34-14-t.vy*.9)*e,-10,11),t.y>24&&(t.vy=Math.min(t.vy,(27-t.y)*2)),t.roll+=(t.vx*.045-t.roll)*I(7,e),t.pitch+=(-.1-(r-13)*.024-t.pitch)*I(5,e),t.d+=t.v*e,t.x=D(t.x,-15.2,15.2),t.warn=t.y<1.8&&t.vy<-2?"Too low, throttle up":t.y>25?"Too high, let go":""}function qt(e){const r=i?.72:.86,x=Math.cos(t.roll)*r,f=Math.sin(t.roll)*r,z=[[t.x,t.y],[t.x+x,t.y-f],[t.x-x,t.y+f]];for(const[w,M]of z){const L=Math.max(U(h.city,w,t.d),0);if(M<L+.22)if(i&&t.vy>-7.5)t.y=Math.max(t.y,L+.8),t.vy=Math.max(t.vy,0);else return Nt(!i&&U(!1,w,t.d)<0?"You hit the water":"You hit the ground")}for(const w of $.items){if(w.d-w.depth>t.d+.9)break;if(w.d+w.depth<t.d-e-.9){w.gate&&!w.done&&!w.missed&&(w.missed=!0,t.streak=0);continue}if(w.gate){if(w.done||w.missed||t.d<w.d)continue;if(Math.hypot(t.x-w.x,t.y-w.y)<w.r){$.pass(w),t.gates++,t.streak++;const M=10*Math.min(t.streak,5);t.score+=M,p("gate",{points:M,streak:t.streak})}}else if(w.hit&&z.some(([M,L])=>w.hit(M,L)))return Nt({mast:"You hit a mast",line:"You hit a power line",balloon:"You hit a balloon",wall:"You hit the wall",bridge:"You hit the bridge",pillar:"You hit a pillar",slider:"You hit a moving bar"}[w.type])}}function Qt(){!i||O!=="fly"||t.box||(t.box={x:t.x,y:t.y-.7,d:t.d,vx:t.vx,vy:Math.min(t.vy,0),v:t.v},K.visible=!0,T.offsets[Et*4+1]=-900,T.offsetMap.needsUpdate=!0)}function Jt(e){const r=t.box;if(r){if(r.wait===void 0){if(r.vy-=14*e,r.v*=1-.55*e,r.x+=r.vx*e,r.y+=r.vy*e,r.d+=r.v*e,r.y<.22){r.y=.22,r.wait=.7;const x=$.items.find(f=>f.pad&&!f.done&&Math.hypot(f.x-r.x,f.d-r.d)<4.3);x?(x.done=!0,t.drops++,t.score+=50,p("drop",{points:50})):p("miss",{})}}else if((r.wait-=e)<0){t.box=null,K.visible=!1,T.offsets[Et*4+1]=0,T.offsetMap.needsUpdate=!0;return}K.position.set(r.x,r.y,-r.d),K.rotation.set(r.y*.12,0,r.y*.08)}}function te(e){t.crashT+=e;const r=t.crashT,x=1-Math.exp(-r*5),{offsets:f,count:z}=T;for(let M=0;M<z;M++){const L=s.parts.moves[M],F=t.kick[M];X.set(-L[0],L[1],-L[2]).multiplyScalar(x*1.5),f[M*4]=X.x+F[0]*x*.5,f[M*4+1]=Math.max(X.y+F[1]*r-5.5*r*r,t.floor-t.y+.12+M%7*.02),f[M*4+2]=X.z+F[2]*x*.45-Math.min(r,.8)*2.5,f[M*4+3]=Math.min(x,1)}T.offsetMap.needsUpdate=!0;const w=ut.attributes.position.array;for(let M=0;M<ft*3;M+=3)rt[M+1]-=12*e,w[M]+=rt[M]*e,w[M+1]=Math.max(w[M+1]+rt[M+1]*e,t.floor+.05),w[M+2]+=rt[M+2]*e;ut.attributes.position.needsUpdate=!0,et.material.opacity=Math.max(0,1-r/2)}function ee(e){if(!A)return;const r=S.geometry.attributes.position.array,x=S.geometry.attributes.color.array,f=t.v*.045,z=D((t.v-12)/30,0,1)*.5;_.forEach((F,B)=>{F[2]-=t.v*1.3*e,F[2]<-6&&(F[2]+=60);const Y=t.x+Math.cos(F[0])*F[1],ct=t.y+Math.sin(F[0])*F[1]*.7;r.set([Y,ct,-t.d-F[2],Y,ct,-t.d-F[2]-f],B*6),x.set([z,z,z,0,0,0],B*6)}),S.geometry.attributes.position.needsUpdate=S.geometry.attributes.color.needsUpdate=!0;const w=Math.cos(t.roll)*.88,M=Math.sin(t.roll)*.88;j.unshift([t.x-w,t.y+M,-t.d+.1,t.x+w,t.y-M,-t.d+.1]),j.length>G+1&&j.pop();const L=at.geometry.attributes.position.array;for(let F=0;F<G;F++){const B=j[Math.min(F,j.length-1)],Y=j[Math.min(F+1,j.length-1)];L.set([B[0],B[1],B[2],Y[0],Y[1],Y[2],B[3],B[4],B[5],Y[3],Y[4],Y[5]],F*12)}at.geometry.attributes.position.needsUpdate=!0,at.material.opacity=i?.35:.12+D(t.aoa*4,0,.8)}function oe(e){const r=D((t.v-14)/30,0,1);if(O==="crash"){const f=.5+t.crashT*.35,z=Math.max(t.y+1.5*t.crashT-5.5*t.crashT**2,t.floor+.4);q.set(t.x+Math.sin(f)*4.4,z+1.7,-t.d+Math.cos(f)*4.4-1.5),dt.lerp(X.set(t.x,z,-t.d-1.8),I(7,e)),l.position.lerp(q,I(3.4,e))}else{q.set(t.x-t.vx*.055,t.y+(i?1.35:1.5)-t.vy*.03,-t.d+(i?3.5:3)+r*.6);const f=t.t<1.6?2.2:9;l.position.x+=(q.x-l.position.x)*I(f,e),l.position.y+=(q.y-l.position.y)*I(f,e),l.position.z=q.z+(l.position.z-t.v*e-q.z)*Math.exp(-f*e);const z=Math.max(U(h.city,l.position.x,-l.position.z),0)+.6;l.position.y=Math.max(l.position.y,z);const w=t.t<1.2?2:12;X.set(t.x+t.vx*.12,t.y+(i?.5:.25)+t.vy*.1,-t.d-w),dt.lerp(X,t.t<.1?1:I(8,e)),dt.z=X.z}!y&&!i&&t.buffet>.05&&O==="fly"&&(l.position.x+=Math.sin(t.t*71)*t.buffet*.018,l.position.y+=Math.sin(t.t*83)*t.buffet*.026),t.shake>.01&&(t.shake*=Math.exp(-3.5*e),l.position.x+=(Math.random()-.5)*t.shake*.5,l.position.y+=(Math.random()-.5)*t.shake*.5),l.up.set(O==="crash"?0:Math.sin(t.roll*.22),1,0),l.lookAt(dt);const x=(pt<mt?74:58)+(y?0:r*16);Math.abs(x-l.fov)>.05&&(l.fov+=(x-l.fov)*I(4,e),l.updateProjectionMatrix())}function Gt(e){if(t.t+=e,O==="fly"){t.thr+=((n.throttle?1:0)-t.thr)*I(n.throttle?7:5,e);const z=t.d;i?Kt(e):Zt(e),t.x+=t.vx*e,t.y+=t.vy*e,t.score+=(t.d-z)*.1,$.update(t.d,t.t),qt(t.d-z),Jt(e),ee(e),Lt+=e*(i?24+t.thr*14:18+t.thr*22)}else te(e*(y?1:t.crashT<.5?.45:1));if(R.position.set(t.x,t.y,-t.d),O==="fly"){const z=i||y?0:t.buffet*.02;R.rotation.set(t.pitch+Math.sin(t.t*67)*z,i?-t.vx*.012:-t.turn*.8,-t.roll+Math.sin(t.t*59)*z)}i||T.steer([-t.stick[0],t.stick[0],t.stick[1],t.stick[0]*.5,t.stick[0]*.5]);const r=at.visible=S.visible=O==="fly";T.spinProps(Lt,r?0:1),T.sortFilms(l.position.y>t.y);const x=Math.max(U(h.city,t.x,t.d),0),f=t.y-x;d.position.set(t.x,x+.06,-t.d),d.scale.setScalar(1+f*.05),d.material.opacity=D(1-f/26,.12,1)*(r?1:0),oe(e),kt.update(t.d,l,e)}function St(e){ot=requestAnimationFrame(St);const r=Math.min((e-xt)/1e3,.05);xt=e,Gt(r),m.render(g,l),O==="fly"&&p("tick",{score:t.score,height:t.y-Math.max(U(h.city,t.x,t.d),0),speed:t.v,throttle:t.thr,warn:t.warn,roll:t.roll}),it=r>.022?it+1:Math.max(0,it-.5),it>40&&vt>.8&&(vt=Math.max(vt*.8,.8),it=0,zt())}function zt(){pt=a.clientWidth||1,mt=a.clientHeight||1,m.setPixelRatio(vt),m.setSize(pt,mt,!1),l.aspect=pt/mt,l.updateProjectionMatrix()}Bt(),zt(),$.update(0,0),Gt(.016),await m.compileAsync(g,l);const Yt=new ResizeObserver(zt);return Yt.observe(a),{canvas:b,start(){Bt(),xt=performance.now(),cancelAnimationFrame(ot),ot=requestAnimationFrame(St)},pause(e){cancelAnimationFrame(ot),!e&&(xt=performance.now(),ot=requestAnimationFrame(St))},dropParcel:Qt,state:t,items:$.items,dispose(){cancelAnimationFrame(ot),Yt.disconnect(),st()}}}export{_e as createFlightGame};
