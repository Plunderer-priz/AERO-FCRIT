import{M as He,O as We,B as ce,a2 as Re,S as L,a3 as te,w as _,W,H as X,a4 as Xe,a5 as je,x as Ye,a6 as Ke,a7 as $e,a8 as Ze,a9 as qe,aa as Je,ab as et,ac as Fe,ad as tt,k as se,V as y,_ as De,d as st,$ as it,b as at,E as rt,A as ot,X as lt,a as Ae,a0 as nt,ae as ht,Y as ut,Z as ft,o as ct,af as dt}from"./craft-0hw3DJfI.js";const Ue={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class I{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const pt=new We(-1,1,1,-1,0,1);class mt extends ce{constructor(){super(),this.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Re([0,2,0,0,2,0],2))}}const gt=new mt;class de{constructor(e){this._mesh=new He(gt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,pt)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class vt extends I{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof L?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=te.clone(e.uniforms),this.material=new L({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new de(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Be extends I{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const a=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,d;this.inverse?(r=0,d=1):(r=1,d=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),s.buffers.stencil.setClear(d),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class xt extends I{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Mt{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new _);this._width=i.width,this._height=i.height,t=new W(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:X}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vt(Ue),this.copyPass.material.blending=Xe,this.clock=new je}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let a=0,s=this.passes.length;a<s;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){const d=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),u.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}Be!==void 0&&(r instanceof Be?i=!0:r instanceof xt&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new _);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(i,a),this.renderTarget2.setSize(i,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const bt={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Tt extends I{constructor(){super();const e=bt;this.uniforms=te.clone(e.uniforms),this.material=new Ye({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new de(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ke.getTransfer(this._outputColorSpace)===$e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ze?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qe?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Je?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===et?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fe?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tt&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ct extends I{constructor(e,t,i=null,a=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new se}render(e,t,i){const a=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=a}}const wt={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new se(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class O extends I{constructor(e,t,i,a){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=a,this.resolution=e!==void 0?new _(e.x,e.y):new _(256,256),this.clearColor=new se(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new W(s,r,{type:X}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){const D=new W(s,r,{type:X});D.texture.name="UnrealBloomPass.h"+p,D.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(D);const E=new W(s,r,{type:X});E.texture.name="UnrealBloomPass.v"+p,E.texture.generateMipmaps=!1,this.renderTargetsVertical.push(E),s=Math.round(s/2),r=Math.round(r/2)}const d=wt;this.highPassUniforms=te.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new L({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const u=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(u[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new _(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const S=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=S,this.bloomTintColors=[new y(1,1,1),new y(1,1,1),new y(1,1,1),new y(1,1,1),new y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const F=Ue;this.copyUniforms=te.clone(F.uniforms),this.blendMaterial=new L({uniforms:this.copyUniforms,vertexShader:F.vertexShader,fragmentShader:F.fragmentShader,blending:De,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new se,this.oldClearAlpha=1,this.basic=new st,this.fsQuad=new de(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(i,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,a),this.renderTargetsVertical[s].setSize(i,a),this.separableBlurMaterials[s].uniforms.invSize.value=new _(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(e,t,i,a,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let d=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this.fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[u].uniforms.direction.value=O.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[u]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=O.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[u]),e.clear(),this.fsQuad.render(e),d=this.renderTargetsVertical[u];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new L({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new _(.5,.5)},direction:{value:new _(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new L({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}O.BlurDirectionX=new _(1,0);O.BlurDirectionY=new _(0,1);const fe=28,N=(c,e,t)=>Math.min(t,Math.max(e,c)),w=(c,e,t)=>c+(e-c)*t,H=(c,e,t)=>{const i=N((t-c)/(e-c),0,1);return i*i*(3-2*i)};function St(c,e,t,i){c.width=e,c.height=t;const a=c.getContext("2d");a.fillStyle="#080c12",a.fillRect(0,0,e,t);const s=a.createRadialGradient(e*.55,t*.45,0,e*.55,t*.45,Math.max(e,t)*.6);s.addColorStop(0,i),s.addColorStop(1,"rgba(8,12,18,0)"),a.fillStyle=s,a.fillRect(0,0,e,t),a.fillStyle="rgba(236,240,241,0.03)";for(let r=0;r<e;r+=72)a.fillRect(r,0,1,t);for(let r=0;r<t;r+=72)a.fillRect(0,r,e,1)}async function yt(c,e,t,{reduce:i}){var ye;const a=e.parts,s=window.matchMedia("(max-width: 1023px), (pointer: coarse)").matches,r=new it({antialias:!1,powerPreference:"high-performance"}),d=r.domElement;d.className="absolute inset-0 block h-full w-full",r.toneMapping=Fe,r.toneMappingExposure=1.25;const u=new at,S=new rt(fe,1,.1,40),F=document.createElement("canvas");let p=null;const D=ot(r);u.environment=D.texture;const E=[],j=[],pe=()=>{u.traverse(o=>{var g,M,n,f;(g=o.geometry)==null||g.dispose(),(n=(M=o.material)==null?void 0:M.map)==null||n.dispose(),(f=o.material)==null||f.dispose()}),E.forEach(o=>o.dispose()),p==null||p.dispose(),D.dispose(),r.dispose(),r.forceContextLoss(),d.remove(),j.forEach(o=>o.el.remove())};let Y;try{Y=await lt(r,e,{reduce:i,few:s})}catch(o){throw pe(),o}const{root:ie,count:me,offsets:T,offsetMap:ge,blades:ze}=Y,Ne=a.names.map(e.delay);E.push(ge),u.add(ie);const ae=new Map;{const o=Array.from({length:me},()=>[0,0,0,0]),g=new y;ie.updateMatrixWorld(!0),ie.traverse(n=>{if(!n.isMesh||ze.some(h=>h.ghost&&h.mesh===n))return;const f=n.geometry.attributes.position,l=n.geometry.attributes._part;for(let h=0;h<f.count;h+=3){g.fromBufferAttribute(f,h).applyMatrix4(n.matrixWorld);const v=o[Math.round(l.getX(h))];v[0]+=g.x,v[1]+=g.y,v[2]+=g.z,v[3]++}});const M=n=>{const f=a.names.indexOf(n);return[f,f>=0&&o[f][3]?new y(o[f][0],o[f][1],o[f][2]).divideScalar(o[f][3]):null]};e.guides.forEach(n=>{const[f,l]=M(n);l&&ae.set(f,l)}),s||(ye=e.labels)==null||ye.forEach(([n,f])=>{const[l,h]=M(n);if(!h)return;const v=document.createElement("div");v.className="part-label",v.textContent=f,v.style.opacity=0,j.push({i:l,c:h,el:v,v:new y})})}const ve=new Float32Array(ae.size*6),xe=new ce().setAttribute("position",new Ae(ve,3)),Q=new nt(xe,new ht({color:e.line,dashSize:.022,gapSize:.016,transparent:!0,depthWrite:!1}));Q.frustumCulled=!1,u.add(Q);const Me=new ce;Me.setAttribute("position",new Ae(Float32Array.from({length:110*3},(o,g)=>(Math.random()-.5)*[4.6,3,4.6][g%3]),3));const re=new ut(Me,new ft({color:e.line,size:.007,transparent:!0,opacity:.55,blending:De,depthWrite:!1}));u.add(re);const be=new W(1,1,{type:X,samples:4}),R=new Mt(r,be);R.addPass(new Ct(u,S));const Te=new O(new _(256,256),.13,.5,1.1);s||R.addPass(Te),R.addPass(new Tt),E.push(R,be,Te);let C=1,x=1,K=Math.min(window.devicePixelRatio||1,s?1.75:2);const $={x:0,y:0},U={x:0,y:0},m={x:0,y:0,held:null},z=new y;let V=0,Ce=.5,oe=0,we=0,G=0;function le(){C=c.clientWidth||1,x=c.clientHeight||1,r.setPixelRatio(K),r.setSize(C,x,!1),R.setPixelRatio(K),R.setSize(C,x),S.aspect=C/x,St(F,C,x,e.glow),p==null||p.dispose(),p=new ct(F),p.colorSpace=dt,u.background=p}const Se=o=>{m.held?(m.x=N(m.x-(o.clientX-m.held.x)*.006,-3.1,3.1),m.y=N(m.y+(o.clientY-m.held.y)*.004,-.7,.8),m.held={x:o.clientX,y:o.clientY}):o.pointerType!=="touch"&&($.x=o.clientX/window.innerWidth*2-1,$.y=o.clientY/window.innerHeight*2-1)},Le=o=>{o.button||(m.held={x:o.clientX,y:o.clientY},d.style.cursor="grabbing")},Z=()=>{m.held=null,d.style.cursor="grab"};d.style.cursor="grab",d.style.touchAction="pan-y",d.addEventListener("pointerdown",Le),window.addEventListener("pointermove",Se,{passive:!0}),window.addEventListener("pointerup",Z),window.addEventListener("pointercancel",Z);const _e=t.map(o=>a.names.map(g=>{var n;const M=(n=o.parts)==null?void 0:n.find(([f])=>f.test(g));return M?M[1]:o.explode}));function Oe(o,g,M){let n=0;for(let l=0;l<me;l++){const h=Ne[l],v=_e[o][l],b=_e[g][l],q=b>v?h:.3-h,P=w(v,b,H(q,q+.7,M)),A=a.moves[l];T[l*4]=A[0]*P,T[l*4+1]=A[1]*P,T[l*4+2]=A[2]*P,T[l*4+3]=N(P,0,1),n=Math.max(n,P)}ge.needsUpdate=!0;let f=0;ae.forEach((l,h)=>{ve.set([l.x,l.y,l.z,l.x+T[h*4],l.y+T[h*4+1],l.z+T[h*4+2]],f),f+=6}),xe.attributes.position.needsUpdate=!0,Q.computeLineDistances(),Q.material.opacity=.75*H(.25,.8,n),Q.visible=n>.05}function Ie(o,g,M,n){V+=n;const f=Math.min(o+1,t.length-1),l=t[o],h=t[f],v=N((g-.55)/.45,0,1),b=H(0,1,v),q=n>0?Math.abs(M-we)/n:0;if(we=M,Oe(o,f,v),!i){const B=1-Math.exp(-n*4);oe=H(.1,.8,T[a.prop*4+3]);const k=w(19+Math.min(q*90,20),.35,oe);Ce+=n*k,U.x=w(U.x,$.x,B),U.y=w(U.y,$.y,B),re.rotation.y=V*.012,re.position.y=Math.sin(V*.2)*.04}if(Y.spinProps(Ce,oe),!m.held){const B=Math.exp(-n*1.1);m.x*=B,m.y*=B}const P=w(l.az,h.az,b)-U.x*.2+m.x+(i?0:Math.sin(V*.3)*.04),A=N(w(l.el,h.el,b)+U.y*.1+m.y,-.5,1.5),J=w(l.size,h.size,b);z.set(w(l.at[0],h.at[0],b),w(l.at[1],h.at[1],b),w(l.at[2],h.at[2],b));const ne=C>=1024,Qe=ne?Math.min(C*.6/J,x*.74/(J*.56)):Math.min(C*.98/J,x*.42/(J*.56)),Pe=w(l.fov??fe,h.fov??fe,b);S.fov=Pe;const he=x/(2*Math.tan(Pe*Math.PI/360)*Qe);S.position.set(z.x+Math.sin(P)*Math.cos(A)*he,z.y+Math.sin(A)*he+(i?0:Math.sin(V*.9)*.01),z.z+Math.cos(P)*Math.cos(A)*he),S.lookAt(z);const Ve=ne?w(l.side*(l.shift??.17),h.side*(h.shift??.17),b)*C:0,Ge=ne?x*.03:-x*.12;S.setViewOffset(C,x,-Ve,-Ge,C,x),Y.sortFilms(S.position.y>z.y),R.render(n),j.forEach(({i:B,c:k,el:Ee,v:ue})=>{const ee=B*4,ke=(l.labels?1-b:0)+(h.labels?b:0);ue.set(k.x+T[ee],k.y+T[ee+1],k.z+T[ee+2]).project(S),Ee.style.opacity=ke*H(.75,1,T[ee+3]),Ee.style.transform=`translate(${(ue.x+1)/2*C}px, ${(1-ue.y)/2*x}px) translate(14px, -50%)`}),G=n>.03?G+1:Math.max(0,G-1),G>45&&K>1&&(K=1,G=0,le())}return j.forEach(o=>c.appendChild(o.el)),le(),await r.compileAsync(u,S),{canvas:d,resize:le,render:Ie,dispose(){window.removeEventListener("pointermove",Se),window.removeEventListener("pointerup",Z),window.removeEventListener("pointercancel",Z),pe()}}}export{yt as createModelScene};
