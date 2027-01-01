/*!
Arvol for Home Assistant (https://github.com/waychane/arvol)

MIT License

Copyright (c) 2026 0xProbability
Copyright (c) 2026 waychane (Home Assistant adaptation)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Three.js (https://threejs.org/)

The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

Earcut 3.0.2 (https://github.com/mapbox/earcut/tree/v3.0.2)

ISC License

Copyright (c) 2024, Mapbox

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.

js-yaml (https://github.com/nodeca/js-yaml)

(The MIT License)

Copyright (C) 2011-2015 by Vitaly Puzrin

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
import{$ as Qo,A as jt,Aa as Xi,B as Bt,C as _t,D as Wo,E as Ot,F as Te,Fa as ji,G as dt,H as z,I as wo,Ia as Fs,J as Je,Ja as Ko,K as to,L as ki,La as Yi,M as vo,N as te,Na as $i,O as rt,Oa as Zi,P as qo,Pa as Ns,Q as Xo,Qa as Qi,R as Ht,Ra as Ki,S as bo,Sa as Ji,T as jo,Ta as Be,U as Yo,Ua as tn,V as $o,Va as en,W as Pi,Wa as Mo,X as ke,Xa as eo,Y as Zo,Ya as on,Z as ct,_ as fe,a as yi,aa as Bi,b as Ke,ba as pe,c as Ei,ca as Lt,d as de,da as Li,e as xi,ea as et,f as Mi,fa as Gi,g as Ti,ga as Os,h as Vo,ha as Ii,i as Ri,ia as Pe,j as Si,ja as Di,k as _i,ka as Ui,l as Hi,la as Oi,m as Ee,ma as Fi,n as Fe,na as yo,o as Ci,oa as Ni,p as Us,pa as Vi,q as ot,qa as Eo,r as wt,ra as xo,s as L,sa as Wi,t as Ai,ta as qi,u as xe,v as ue,w as Me,x as F,y as W,z as zi}from"./shared-T3C4SDI4.js";var oo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Yt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},dr=new Di(-1,1,1,-1,0,1),Vs=class extends Ot{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}},ur=new Vs,Le=class{constructor(t){this._mesh=new z(ur,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,dr)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Jo=class extends Yt{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Lt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=pe.clone(t.uniforms),this.material=new Lt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Le(this.material)}render(t,e,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var To=class extends Yt{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,s){let i=t.getContext(),n=t.state;n.buffers.color.setMask(!1),n.buffers.depth.setMask(!1),n.buffers.color.setLocked(!0),n.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),n.buffers.stencil.setTest(!0),n.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),n.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),n.buffers.stencil.setClear(a),n.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),n.buffers.color.setLocked(!1),n.buffers.depth.setLocked(!1),n.buffers.color.setMask(!0),n.buffers.depth.setMask(!0),n.buffers.stencil.setLocked(!1),n.buffers.stencil.setFunc(i.EQUAL,1,4294967295),n.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),n.buffers.stencil.setLocked(!0)}},ts=class extends Yt{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var es=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let s=t.getSize(new wt);this._width=s.width,this._height=s.height,e=new ue(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ee}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Jo(oo),this.copyPass.material.blending=Ei,this.timer=new Fi}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),s=!1;for(let i=0,n=this.passes.length;i<n;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),r.needsSwap){if(s){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}To!==void 0&&(r instanceof To?s=!0:r instanceof ts&&(s=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let s=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(s,i),this.renderTarget2.setSize(s,i);for(let n=0;n<this.passes.length;n++)this.passes[n].setSize(s,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var os=class extends Yt{constructor(t,e,s=null,i=null,n=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=s,this.clearColor=i,this.clearAlpha=n,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new W}render(t,e,s){let i=t.autoClear;t.autoClear=!1;let n,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(n=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(n),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}};var sn={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var so=class o extends Yt{constructor(t,e=1,s,i){super(),this.strength=e,this.radius=s,this.threshold=i,this.resolution=t!==void 0?new wt(t.x,t.y):new wt(256,256),this.clearColor=new W(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new ue(n,r,{type:Ee,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new ue(n,r,{type:Ee,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let f=new ue(n,r,{type:Ee,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),n=Math.round(n/2),r=Math.round(r/2)}let a=sn;this.highPassUniforms=pe.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Lt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];n=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new wt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pe.clone(oo.uniforms),this.blendMaterial=new Lt({uniforms:this.copyUniforms,vertexShader:oo.vertexShader,fragmentShader:oo.fragmentShader,premultipliedAlpha:!0,blending:de,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new W,this._oldClearAlpha=1,this._basic=new dt,this._fsQuad=new Le(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let s=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(s,i);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(s,i),this.renderTargetsVertical[n].setSize(s,i),this.separableBlurMaterials[n].uniforms.invSize.value=new wt(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2)}render(t,e,s,i,n){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),n&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=o.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=o.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(s),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){let e=[],s=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(s*s))/s);let i=[],n=[];for(let r=1;r<t;r+=2){let a=e[r],c=r+1<t?e[r+1]:0,u=a+c;i.push((r*a+(r+1)*c)/u),n.push(u)}return new Lt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new wt(.5,.5)},direction:{value:new wt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:n}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Lt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};so.BlurDirectionX=new wt(1,0);so.BlurDirectionY=new wt(0,1);var Ro={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var So=class extends Yt{constructor(){super(),this.isOutputPass=!0,this.uniforms=pe.clone(Ro.uniforms),this.material=new Li({name:Ro.name,uniforms:this.uniforms,vertexShader:Ro.vertexShader,fragmentShader:Ro.fragmentShader}),this._fsQuad=new Le(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ai.getTransfer(this._outputColorSpace)===Ci&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xi?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Mi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ti?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Si?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_i?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ri&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var nn=new Map;function g(o,{rough:t=.85,metal:e=0,emissive:s=null,emissiveIntensity:i=1,opacity:n=1}={}){let r=[o,t,e,s,i,n].join("|"),a=nn.get(r);return a||(a=new et({color:o,roughness:t,metalness:e}),s&&(a.emissive=new W(s),a.emissiveIntensity=i),n<1&&(a.transparent=!0,a.opacity=n),nn.set(r,a)),a}function _(o,t,e,s,{r:i=.02}={}){let n=Math.max(0,Math.min(i,Math.min(o,t,e)/2-.001)),r=n>.002?new qi(o,t,e,2,n):new rt(o,t,e);return r.translate(0,t/2,0),new z(r,s)}function N(o,t,e,s,i=28){let n=new Ht(o,t,e,i);return n.translate(0,e/2,0),new z(n,s)}function v(o,t=0,e=0,s=0){return o.position.set(t,e,s),o}function Re(o){let t=o>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var rn=2.4;function hn(o,t){let e=document.createElement("canvas");e.width=e.height=o,t(e.getContext("2d"),o);let s=new te(e);return s.wrapS=s.wrapT=Hi,s.colorSpace=Fe,s.anisotropy=8,s}function dn(o,t){let e=new W(o),s={};return e.getHSL(s),e.setHSL(s.h,s.s,Math.min(1,Math.max(0,s.l+t))),`#${e.getHexString()}`}function an(o){return hn(1024,(t,e)=>{let s=Re(o.length*97+o.charCodeAt(3)),i=16,n=e/i;for(let r=0;r<i;r++){let a=-s()*e*.5;for(;a<e;){let c=e*(.35+s()*.35);t.fillStyle=dn(o,(s()-.5)*.09),t.fillRect(a,r*n,c,n),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,r*n,1.5,n),t.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){let h=r*n+s()*n;t.beginPath(),t.moveTo(a,h),t.lineTo(a+c,h+(s()-.5)*3),t.stroke()}a+=c}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,r*n,e,1.5)}})}function ln(o,t,e){return hn(512,(s,i)=>{let n=Re(t*31+o.charCodeAt(2)),r=i/t;s.fillStyle=e,s.fillRect(0,0,i,i);for(let a=0;a<t;a++)for(let c=0;c<t;c++)s.fillStyle=dn(o,(n()-.5)*.05),s.fillRect(a*r+2,c*r+2,r-4,r-4)})}var cn={oak:()=>an("#c7a47c"),walnut:()=>an("#94705a"),tile:()=>ln("#d5dade",4,"#aab0b8"),stone:()=>ln("#a2a7ae",3,"#7c828b")},Ws=new Map;function fr(o){let t=cn[o]?o:"oak";return Ws.has(t)||Ws.set(t,new et({map:cn[t](),roughness:t==="tile"||t==="stone"?.55:.75})),Ws.get(t)}function un(o,t){let e=new ke(o.w,o.d);e.rotateX(-Math.PI/2),e.translate(o.x+o.w/2,0,o.z+o.d/2);let s=e.attributes.position,i=e.attributes.uv;for(let r=0;r<s.count;r++)i.setXY(r,s.getX(r)/rn,s.getZ(r)/rn);let n=new z(e,fr(t));return n.receiveShadow=!0,n}function Q(o,t={}){return o.replace(/\{(\w+)\}/g,(e,s)=>t[s]??e)}var fn=["ceiling","pendant","spots","floor","table","strip"],ss=["north","south","east","west"],qs=class extends Error{};var yl={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homebridge:{name:"Homebridge",short:"Homebridge"},homekit:{name:"Apple Home",short:"Apple Home"},roborock:{name:"Roborock",short:"Roborock"},tv:{name:Q("TVs"),short:Q("TV")}};var pr=["classic","slim","full","spiral"],mr=["green","blue","frosted","white","silver","gold"],gr=["classic","silver","candy","rainbow","none"],wr=["star","snowflake","none"],vr=["swag","straight","curtain"],pn=["multi","warm","cool","blue","icy","red","green","purple"],mn=["steady","twinkle","chase","fade"],br={classic:.6,slim:.36,full:.78,spiral:.5},Se=(o,t,e)=>t.includes(o)?o:e;function yr(o=new Date){let t=o.getMonth(),e=o.getDate();return t===10&&e>=15||t===11||t===0&&e<=20}function Er(o,t){if(o.tree&&typeof o.tree=="object"){let e=o.tree,s=Se(e.style,pr,"classic"),i=Ge(e.height,.4,Math.max(.6,t-.1),Math.min(1.8,t-.3));return{kind:"tree",style:s,height:i,width:Ge(e.width,.25,3,Math.round(i*br[s]*100)/100),color:Se(e.color,mr,"green"),ornaments:Se(e.ornaments,gr,s==="spiral"?"none":"classic"),topper:Se(e.topper,wr,"star"),gifts:e.gifts!==!1,lights:Se(e.lights,pn,"multi"),effect:Se(e.effect,mn,"twinkle")}}if(o.garland&&typeof o.garland=="object"){let e=o.garland;return{kind:"garland",style:Se(e.style,vr,"swag"),length:Ge(o.length,.4,20,2.4),drop:Ge(e.drop,.2,Math.max(.3,t-.4),Math.min(1.1,t*.45)),lights:Se(e.lights,pn,"warm"),effect:Se(e.effect,mn,"steady")}}return null}function gn(o,t,[e,s]){let n=[{d:s-o.z,pos:[e,o.z],rot:0,n:[0,1]},{d:o.z+o.d-s,pos:[e,o.z+o.d],rot:180,n:[0,-1]},{d:e-o.x,pos:[o.x,s],rot:90,n:[1,0]},{d:o.x+o.w-e,pos:[o.x+o.w,s],rot:-90,n:[-1,0]}].reduce((m,y)=>y.d<m.d?y:m),r=n.n[0]?1:0,a=r?o.z:o.x,c=r?o.z+o.d:o.x+o.w,u=[...n.pos];u[r]=Math.min(c-.15,Math.max(a+.15,u[r]));let h=[u[0]-n.n[0]*.1,u[1]-n.n[1]*.1],p=t.some(m=>m!==o&&m.level===o.level&&h[0]>m.x&&h[0]<m.x+m.w&&h[1]>m.z&&h[1]<m.z+m.d),f=(p?.05:.1)+.002;return{pos:[u[0]+n.n[0]*f,u[1]+n.n[1]*f],rot:n.rot,interior:p,out:[-n.n[0],-n.n[1]]}}var _o=.3;function xr(o){let t=Array.isArray(o?.levels)?o.levels.filter(e=>e&&typeof e.id=="string"&&e.id):[];return t.length?t:[{id:"main",name:Q("Ground floor")}]}function at(o,t){if(!o)throw new qs(t)}var Ge=(o,t,e,s)=>Number.isFinite(o)?Math.min(e,Math.max(t,o)):s,Ne=o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite);function wn(o){at(o&&typeof o=="object",Q("Plan must be a JSON object")),at(Array.isArray(o.rooms)&&o.rooms.length>0,Q('Plan needs at least one room in "rooms"'));let t=new Set,e=(d,H)=>{at(typeof d=="string"&&d,H),at(!t.has(d),Q('Duplicate id "{id}"',{id:d})),t.add(d)},s=o.wallHeight??2.6,i=new Set,n=0,r=xr(o).map(d=>{at(!i.has(d.id),Q('Duplicate floor id "{id}"',{id:d.id})),i.add(d.id);let H=Number.isFinite(d.wallHeight)&&d.wallHeight>0?d.wallHeight:s,k={id:d.id,name:d.name||d.id,wallHeight:H,elevation:n};return n+=H+_o,k}),a=r[0].id,c=(d,H)=>d.level==null?a:(at(i.has(d.level),H(d.level)),d.level),u=o.rooms.map(d=>{e(d.id,Q('A room is missing an "id"')),at(Array.isArray(d.rect)&&d.rect.length===4&&d.rect.every(Number.isFinite),Q('Room "{id}" needs "rect": [x, z, width, depth]',{id:d.id}));let[H,k,P,D]=d.rect;at(P>0&&D>0,Q('Room "{id}" has an empty rect',{id:d.id}));let tt=c(d,ft=>Q('Room "{id}" is on unknown floor "{floor}"',{id:d.id,floor:ft}));return{id:d.id,name:d.name||d.id,x:H,z:k,w:P,d:D,floor:d.floor||"oak",level:tt}}),h=new Set(u.map(d=>d.id)),p=new Map(u.map(d=>[d.id,d.level])),f=(o.openings||[]).map((d,H)=>{at(Ne(d.from)&&Ne(d.to),Q('Opening #{n} needs "from" and "to" points',{n:H+1})),at(d.from[0]===d.to[0]||d.from[1]===d.to[1],Q("Opening #{n} must be axis-aligned",{n:H+1}));let k=c(d,P=>Q('Opening #{n} is on unknown floor "{floor}"',{n:H+1,floor:P}));return{type:d.type||"door",from:d.from,to:d.to,sill:d.sill??.85,head:d.head??2.1,level:k}}),m=(o.lights||[]).filter(d=>d.seasonal!==!0||yr()).map(d=>{e(d.id,Q('A light is missing an "id"')),at(h.has(d.room),Q('Light "{id}" refers to unknown room "{room}"',{id:d.id,room:d.room})),at(fn.includes(d.type),Q('Light "{id}" has unknown type "{type}" (use {types})',{id:d.id,type:d.type,types:fn.join(", ")})),at(Ne(d.pos),Q('Light "{id}" needs "pos": [x, z]',{id:d.id}));let H=u.find(tt=>tt.id===d.room),k=Er(d,r.find(tt=>tt.id===H.level).wallHeight),P=d.outlet===!0&&!k,D=P||k?.kind==="garland";return{...d,name:d.name||d.id,rot:d.rot||0,outlet:P,festive:k,capabilities:P?[]:d.capabilities||[],level:p.get(d.room),...D?{mount:gn(H,u,d.pos)}:{}}}),y=(o.acs||[]).map(d=>(e(d.id,Q('An AC is missing an "id"')),at(h.has(d.room),Q('AC "{id}" refers to unknown room "{room}"',{id:d.id,room:d.room})),at(Ne(d.pos),Q('AC "{id}" needs "pos": [x, z]',{id:d.id})),at(ss.includes(d.wall),Q('AC "{id}" needs "wall": one of {walls}',{id:d.id,walls:ss.join(", ")})),{...d,name:d.name||d.id,y:d.y??2.2,min:d.min??16,max:d.max??30,level:p.get(d.room)})),R=(o.cameras||[]).map(d=>{e(d.id,Q('A camera is missing an "id"')),at(h.has(d.room),Q('Camera "{id}" refers to unknown room "{room}"',{id:d.id,room:d.room})),at(Ne(d.pos),Q('Camera "{id}" needs "pos": [x, z]',{id:d.id})),at(ss.includes(d.wall),Q('Camera "{id}" needs "wall": one of {walls}',{id:d.id,walls:ss.join(", ")}));let H=p.get(d.room),k=r.find(P=>P.id===H).wallHeight;return{...d,name:d.name||d.id,y:Math.min(d.y??k-.25,k-.08),aim:Ge(d.aim,-80,80,0),tilt:Ge(d.tilt,5,75,28),fov:Ge(d.fov,40,110,78),level:H}}),b=(o.vacuums||[]).map(d=>{e(d.id,Q('A vacuum is missing an "id"')),at(h.has(d.room),Q('Vacuum "{id}" refers to unknown room "{room}"',{id:d.id,room:d.room})),at(Ne(d.pos),Q('Vacuum "{id}" needs "pos": [x, z]',{id:d.id}));let H=u.find(k=>k.id===d.room);return{...d,name:d.name||d.id,level:H.level,mount:gn(H,u,d.pos)}}),x=(o.tvs||[]).map(d=>(e(d.id,Q('A TV is missing an "id"')),at(h.has(d.room),Q('TV "{id}" refers to unknown room "{room}"',{id:d.id,room:d.room})),at(Ne(d.pos),Q('TV "{id}" needs "pos": [x, z]',{id:d.id})),{...d,name:d.name||d.id,rot:Number(d.rot)||0,width:Ge(d.width,.5,3,1.22),wall:d.wall===!0,level:p.get(d.room)})),A=(o.scenes||[]).map(d=>(at(typeof d.id=="string"&&d.id,Q('A scene is missing an "id"')),{id:d.id,name:d.name||d.id,icon:d.icon||"sun",lights:d.lights||{},acs:d.acs||{},tvs:d.tvs||{},toggle:d.toggle===!0})),S=new Set(x.map(d=>d.id)),M=(o.furniture||[]).filter(d=>!(d.type==="tv"&&S.has(d.device))).map((d,H)=>{let k=c(d,D=>Q('Furniture #{n} is on unknown floor "{floor}"',{n:H+1,floor:D})),P=r.find(D=>D.id===k).wallHeight;return d.type==="stairs"&&d.height==null?{...d,level:k,height:P+_o}:{...d,level:k}}),V=d=>({minX:Math.min(...d.map(H=>H.x)),minZ:Math.min(...d.map(H=>H.z)),maxX:Math.max(...d.map(H=>H.x+H.w)),maxZ:Math.max(...d.map(H=>H.z+H.d))}),j=V(u);for(let d of r){let H=u.filter(k=>k.level===d.id);d.bounds=H.length?V(H):j}return{name:o.name||Q("Home"),wallHeight:s,interiorWallHeight:o.interiorWallHeight??1.25,camera:{azimuth:o.camera?.azimuth??34,elevation:o.camera?.elevation??47},outdoorTemp:o.outdoorTemp??27,levels:r,rooms:u,openings:f,furniture:M,lights:m,acs:y,cameras:R,vacuums:b,tvs:x,scenes:A,bounds:j}}var Ho=.2,Mr=.1,vn=.14,Xs=1e-4,bn=.15,yn=.05,Tr=.28,Co=o=>Math.round(o*1e3);function Rr(o){let t=new Map,e=(i,n)=>{let r=`${i}:${Co(n)}`;return t.has(r)||t.set(r,{axis:i,c:n,edges:[],openings:[]}),t.get(r)};for(let i of o.rooms)e("x",i.z).edges.push({a:i.x,b:i.x+i.w,inside:1}),e("x",i.z+i.d).edges.push({a:i.x,b:i.x+i.w,inside:-1}),e("z",i.x).edges.push({a:i.z,b:i.z+i.d,inside:1}),e("z",i.x+i.w).edges.push({a:i.z,b:i.z+i.d,inside:-1});for(let i of o.openings){let n=i.from[1]===i.to[1],r=n?`x:${Co(i.from[1])}`:`z:${Co(i.from[0])}`,a=t.get(r);if(!a)continue;let c=n?[i.from[0],i.to[0]]:[i.from[1],i.to[1]];a.openings.push({...i,a:Math.min(...c),b:Math.max(...c)})}let s=[];for(let i of t.values()){let n=[...new Set([...i.edges,...i.openings].flatMap(a=>[Co(a.a),Co(a.b)]))].sort((a,c)=>a-c).map(a=>a/1e3),r=[];for(let a=0;a<n.length-1;a++){let c=(n[a]+n[a+1])/2,u=i.edges.filter(f=>f.a<c&&c<f.b);if(!u.length)continue;let h={axis:i.axis,c:i.c,a:n[a],b:n[a+1],kind:u.length>1?"interior":"exterior",inside:u[0].inside,opening:i.openings.find(f=>f.a<c&&c<f.b)||null},p=r[r.length-1];p&&Math.abs(p.b-h.a)<Xs&&p.kind===h.kind&&p.inside===h.inside&&p.opening===h.opening?p.b=h.b:r.push(h)}r.forEach((a,c)=>{a.freeA=!(r[c-1]&&Math.abs(r[c-1].b-a.a)<Xs),a.freeB=!(r[c+1]&&Math.abs(r[c+1].a-a.b)<Xs)}),s.push(...r)}return s}function En(o,t=o.levels[0]){let e=new F,s=[],i=t.wallHeight,n=Math.min(o.interiorWallHeight,i),r=o.rooms.filter(d=>d.level===t.id),a=o.openings.filter(d=>d.level===t.id),{minX:c,minZ:u,maxX:h,maxZ:p}=t.bounds;if(t.elevation===0){let d=_(h-c+.7,.3,p-u+.7,g("#141927",{rough:.9}),{r:.12});v(d,(c+h)/2,-.305,(u+p)/2),d.receiveShadow=!0,e.add(d)}else{let d=g("#1d2232",{rough:.9});for(let H of r){let k=_(H.w+Ho,_o-.01,H.d+Ho,d,{r:0});v(k,H.x+H.w/2,-_o,H.z+H.d/2),k.receiveShadow=!0,e.add(k)}}for(let d of r){let H=un(d,d.floor);H.userData={kind:"room",id:d.id},s.push(H),e.add(H)}let f=g("#e7e3db",{rough:.95}),m=g("#262b3a",{rough:.8}),y=[f,f,m,f,f,f],R=new dt({colorWrite:!1,depthWrite:!1}),b=new et({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),x=g("#2c3142",{rough:.6}),A=(d,H,k,P,D,tt,ft=y,lt=e)=>{let le=k-H,K=d.axis==="x"?new rt(le,D-P,tt):new rt(tt,D-P,le),q=new z(K,ft),st=(H+k)/2;return q.position.set(d.axis==="x"?st:d.c,(P+D)/2,d.axis==="x"?d.c:st),q.castShadow=q.receiveShadow=!0,lt.add(q),q},S=new Map,M=(d,H)=>{let k=`${d},${H}`;if(!S.has(k)){let P={nx:d,nz:H,tall:new F,curb:new F,near:null,up:1,decor:[],snow:[]};e.add(P.tall,P.curb),S.set(k,P)}return S.get(k)};for(let d of Rr({rooms:r,openings:a})){let H=d.kind==="exterior",k=H?Ho:Mr,P=d.a-(d.freeA?Ho/2:0),D=d.b+(d.freeB?Ho/2:0),tt=d.opening?.type,ft=e,lt=null;if(H&&(lt=M(d.axis==="z"?-d.inside:0,d.axis==="x"?-d.inside:0),tt!=="door"&&A(d,P,D,0,vn,k,y,lt.curb),ft=lt.tall),tt==="door"||tt==="open")continue;if(lt){let K=(q,st,J=0)=>d.axis==="x"?lt.decor.push(q,st,d.c+J):lt.decor.push(d.c+J,st,q);for(let q=P+.08;q<D-.04;q+=.16)K(q,i+.06);if(lt.snow.push({axis:d.axis,c:d.c,a:P,b:D,y:i}),tt==="window"){let{sill:q,head:st}=d.opening,J=d.inside*(k/2+.02),ee=Math.min(st,i)-.05;for(let Et=d.a+.06;Et<d.b-.03;Et+=.11)K(Et,ee,J),K(Et,q+.05,J);for(let Et=q+.16;Et<ee-.05;Et+=.11)K(d.a+.06,Et,J),K(d.b-.06,Et,J)}}let le=H?i:n;if(tt==="window"&&H){let{sill:K,head:q}=d.opening;A(d,P,D,0,K,k,y,ft),A(d,P,D,Math.min(q,i),i,k,y,ft);let st=A(d,P,D,K,q,.03,b,ft);st.castShadow=!1;let J=.05,ee=[[P,P+J,K,q],[D-J,D,K,q],[P,D,K,K+J],[P,D,q-J,q]];D-P>1.2&&ee.push([(P+D)/2-J/2,(P+D)/2+J/2,K,q]);for(let[Et,xt,He,Ft]of ee)A(d,Et,xt,He,Ft,.07,x,ft);continue}tt!=="window"&&(A(d,P,D,0,le,k,y,ft),!H&&n<i&&(A(d,P,D,n,i,.04,R).receiveShadow=!1))}let V=vn/i,j=d=>{let H=d.up===0;d.curb.visible=H,d.tall.visible=!H,d.tall.scale.y=V+(1-V)*d.up*d.up*(3-2*d.up)};return{group:e,floors:s,decor:[...S.values()].map(d=>({nx:d.nx,nz:d.nz,parent:d.tall,points:d.decor,snow:d.snow})),standing(d,H){let k=S.get(`${d},${H}`);return!k||k.up>.5},view(d,H){for(let k of S.values()){let P=k.nx*d+k.nz*H;k.near===null?(k.near=P>bn,k.up=k.near?0:1,j(k)):k.near=P>bn+(k.near?-yn:yn)}},update(d){let H=!1,k=!1;for(let P of S.values()){let D=P.near?0:1;if(P.up===D)continue;let tt=d/Tr;P.up=D>P.up?Math.min(D,P.up+tt):Math.max(D,P.up-tt),j(P),P.up===D?k=!0:H=!0}return H?"moving":k?"stopped":null}}}var Ve="#a98459",Ao="#5a4334",Ie="#eceae5",Gt="#1b1c21",zo="#9a9fa8",gt=(...o)=>{let t=new F;return t.add(...o.flat().filter(Boolean)),t};function is(o,t=.75){return`#${new W(o).multiplyScalar(t).getHexString()}`}function _e(o,t,e,s,i=.06,n=.022){let r=[];for(let a of[-1,1])for(let c of[-1,1])r.push(v(N(n,n*.8,e,s,10),a*(o/2-i),0,c*(t/2-i)));return r}function xn(o,t,e,s){let i=g(e,{rough:1}),n=g(is(e,.82),{rough:1}),r=.2,a=o-r*2,c=[..._e(o,t,.1,g(Gt,{rough:.5}),.08),v(_(o,.2,t,n,{r:.05}),0,.1,0),v(_(a,.52,.24,n,{r:.09}),0,.3,-t/2+.12)];for(let h of[-1,1])c.push(v(_(r,.36,t,n,{r:.08}),h*(o/2-r/2),.3,0));let u=a/s;for(let h=0;h<s;h++){let p=-a/2+u*(h+.5);c.push(v(_(u-.02,.17,t-.3,i,{r:.06}),p,.3,.1));let f=v(_(u-.04,.36,.16,i,{r:.07}),p,.46,-t/2+.3);f.rotation.x=-.14,c.push(f)}return gt(c)}function Mn(o=Gt){let t=g(o,{rough:.7}),e=v(_(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,gt(..._e(.42,.42,.44,t,.04,.015),v(_(.44,.05,.44,t,{r:.02}),0,.42,0),e)}function io(o,t,e,s,i,n){let r=[];for(let a=1;a<i;a++)r.push(v(_(.008,t,.006,n,{r:0}),-o/2+o/i*a,e,s));return r}var Tn={rug({size:o=[2,1.4],color:t="#3b4a66"}){let e=gt(v(_(o[0],.016,o[1],g(t,{rough:1}),{r:.006}),0,0,0),v(_(o[0]-.24,.018,o[1]-.24,g(is(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:o=2.2,color:t="#8b93a7"}){let e=xn(o,.95,t,o>2?3:2),s=v(_(.36,.36,.12,g("#d9b98a",{rough:1}),{r:.05}),-o/2+.42,.46,-.1);return s.rotation.set(-.25,.3,.1),e.add(s),e},armchair({color:o="#c28a5a"}){return xn(.92,.88,o,1)},coffeeTable({width:o=1.1}){let t=g(Ve,{rough:.6});return gt(v(_(o,.04,.58,t,{r:.015}),0,.36,0),v(_(o-.16,.02,.44,g(Gt,{rough:.5}),{r:.008}),0,.14,0),..._e(o,.58,.36,g(Gt,{rough:.5}),.07,.015),v(_(.24,.035,.17,g("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),v(N(.05,.04,.09,g(Ie,{rough:.4})),-.3,.4,-.08))},tv({width:o=1.7}){let t=o*.84,e=t*.5625,s=new et({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return gt(v(_(o,.36,.4,g(Ao,{rough:.6}),{r:.015}),0,.1,0),..._e(o,.4,.1,g(Gt),.08,.015),...io(o,.3,.13,.2,3,g(Gt)),v(_(t+.03,e+.03,.035,g(Gt,{rough:.4}),{r:.008}),0,.72,-.15),v(_(t-.02,e-.02,.01,s,{r:0}),0,.745,-.129),v(_(.5,.07,.09,g("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},sideboard({width:o=1.6}){return gt(..._e(o,.42,.16,g(Gt),.07,.015),v(_(o,.6,.42,g(Ve,{rough:.6}),{r:.015}),0,.16,0),...io(o,.54,.19,.21,4,g(Ao)),v(N(.07,.05,.26,g("#3d6b8c",{rough:.35})),-o/2+.3,.76,0),v(_(.3,.05,.2,g("#d8c9a8",{rough:.9}),{r:.006}),o/2-.35,.76,0))},diningSet({width:o=1.8,chairs:t=6}){let s=g("#b48d63",{rough:.55}),i=gt(v(_(o,.05,.95,s,{r:.02}),0,.71,0),..._e(o,.95,.71,g(Gt,{rough:.5}),.1,.028),v(N(.16,.1,.07,g(Ie,{rough:.4})),0,.76,0)),n=Math.ceil(t/2);for(let r=0;r<t;r++){let a=r<n?1:-1,c=r<n?r:r-n,u=r<n?n:t-n,h=Mn("#2b2e37");h.position.set(-o/2+o/u*(c+.5),0,a*(.95/2+.12)),h.rotation.y=a>0?Math.PI:0,i.add(h)}return i},island({width:o=2,stools:t=3}){let e=gt(v(_(o-.12,.88,.62,g("#39424f",{rough:.7}),{r:.015}),0,0,-.04),v(_(o,.05,.86,g("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let s=0;s<t;s++){let i=-o/2+o/t*(s+.5);e.add(gt(v(N(.16,.16,.012,g(Gt,{rough:.4})),i,0,.62),v(N(.015,.015,.64,g(zo,{rough:.3,metal:.8}),10),i,0,.62),v(N(.17,.15,.05,g("#c28a5a",{rough:.9})),i,.64,.62)))}return e},kitchen({width:o=3,upper:t=!0}){let e=g("#e4e1da",{rough:.6}),s=g("#b9b6ae"),i=Math.max(2,Math.round(o/.6)),n=gt(v(_(o,.86,.6,e,{r:.008}),0,0,0),...io(o,.78,.06,.3,i,s),v(_(o+.02,.04,.63,g("#33363d",{rough:.35}),{r:.008}),0,.86,.005),v(_(.58,.012,.5,g("#0c0d10",{rough:.15}),{r:0}),-o/4,.9,0),v(_(.5,.012,.38,g(zo,{rough:.3,metal:.9}),{r:0}),o/4,.9,.02),v(N(.015,.015,.24,g(zo,{rough:.25,metal:.9}),10),o/4,.9,-.22));return t&&n.add(v(_(o,.72,.35,e,{r:.008}),0,1.48,-.125),...io(o,.66,1.51,.05,i,s),v(_(.7,.1,.42,g("#2f3239",{rough:.4,metal:.4}),{r:.008}),-o/4,1.42,-.09)),n},fridge(){let o=g("#c5c9d0",{rough:.35,metal:.5});return gt(v(_(.7,1.92,.68,o,{r:.025}),0,0,0),v(_(.66,.008,.005,g("#7c8088"),{r:0}),0,1.25,.34),v(_(.02,.5,.03,g("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),v(_(.02,.4,.03,g("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:o=1.6,color:t="#7f8fb5"}){let s=g("#f1efea",{rough:1}),i=gt(v(_(o+.1,.26,2.1+.04,g(Ao,{rough:.7}),{r:.03}),0,.04,0),v(_(o+.16,1.02,.1,g(is(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),v(_(o,.2,2.1-.06,s,{r:.07}),0,.28,.02),v(_(o+.05,.13,2.1*.63,g(t,{rough:1}),{r:.06}),0,.4,2.1*.17),v(_(o+.06,.05,.3,g(is(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(let n of[-1,1]){let r=v(_(o/2-.14,.13,.42,s,{r:.06}),n*o/4,.46,-.6900000000000001);r.rotation.x=-.18,i.add(r)}return i},nightstand(){return gt(v(_(.46,.44,.4,g(Ve,{rough:.6}),{r:.015}),0,.06,0),..._e(.46,.4,.06,g(Gt),.06,.014),v(_(.4,.006,.005,g(Ao),{r:0}),0,.28,.2))},dresser({width:o=1.3}){let t=gt(..._e(o,.45,.1,g(Gt),.06,.015),v(_(o,.74,.45,g(Ie,{rough:.6}),{r:.015}),0,.1,0),v(N(.09,.07,.18,g("#c9a15e",{rough:.4})),o/2-.3,.84,0));for(let e=1;e<3;e++)t.add(v(_(o-.06,.006,.005,g("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:o=1.2}){let t=Re(Math.round(o*1e3)),e=[g("#3f7d52",{rough:.9}),g("#4f9462",{rough:.9}),g("#35694a",{rough:.9})],s=gt(v(N(.17,.12,.3,g("#d7d0c4",{rough:.8})),0,0,0),v(N(.15,.15,.02,g("#3a2c22",{rough:1})),0,.285,0),v(N(.015,.02,o*.55,g("#6b4a33",{rough:1}),8),0,.3,0)),i=Math.round(6+o*5);for(let n=0;n<i;n++){let r=n/(i-1),a=.5+r*(o-.62),c=.28*Math.sin(Math.PI*(.25+r*.7)),u=t()*Math.PI*2,h=new z(new Pi(.13+t()*.1,1),e[n%3]);h.position.set(Math.cos(u)*c*t(),a,Math.sin(u)*c*t()),h.scale.y=.75+t()*.3,s.add(h)}return s},vanity({width:o=1}){let t=new et({color:"#b9c7dc",roughness:.12,metalness:.9});return gt(v(_(o,.62,.48,g(Ve,{rough:.6}),{r:.012}),0,.2,0),...io(o,.56,.23,.24,2,g(Ao)),v(_(o+.03,.04,.5,g(Ie,{rough:.25}),{r:.012}),0,.82,0),v(N(.19,.15,.1,g(Ie,{rough:.2})),0,.86,.02),v(N(.012,.012,.2,g(zo,{rough:.2,metal:.9}),10),0,.86,-.18),v(_(o*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return gt(v(_(1.7,.56,.78,g(Ie,{rough:.25}),{r:.1}),0,0,0),v(_(1.5,.02,.58,g("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),v(N(.014,.014,.2,g(zo,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){let o=g(Ie,{rough:.25}),t=v(N(.19,.13,.4,o),0,0,.1);t.scale.z=1.25;let e=v(N(.2,.2,.03,o),0,.4,.1);return e.scale.z=1.25,gt(v(_(.38,.78,.17,o,{r:.03}),0,0,-.24),t,e)},desk({width:o=1.4}){let t=Mn("#2b2e37");return t.position.z=.5,t.rotation.y=Math.PI,gt(v(_(o,.04,.65,g(Ve,{rough:.55}),{r:.012}),0,.72,0),..._e(o,.65,.72,g(Gt),.06,.02),v(_(.56,.34,.025,g(Gt,{rough:.3}),{r:.008}),0,.86,-.18),v(_(.2,.1,.12,g(Gt),{r:.008}),0,.76,-.18),t)},wardrobe({width:o=1.6,height:t=2.1}){return gt(v(_(o,t,.6,g(Ie,{rough:.6}),{r:.015}),0,0,0),...io(o,t-.08,.04,.3,Math.max(2,Math.round(o/.55)),g("#b9b6ae")))},bookshelf({width:o=1,height:t=1.8}){let e=Re(Math.round(o*100+t*7)),s=g(Ve,{rough:.6}),i=gt(v(_(o,t,.04,s,{r:0}),0,0,-.14));for(let a of[-1,1])i.add(v(_(.03,t,.32,s,{r:0}),a*(o/2-.015),0,0));let n=Math.round(t/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=n;a++){let c=(t-.03)*(a/n);if(i.add(v(_(o,.03,.32,s,{r:0}),0,c,0)),a===n)break;let u=-o/2+.06;for(;u<o/2-.12;){let h=.03+e()*.04,p=.2+e()*.1;i.add(v(_(h,p,.2,g(r[Math.floor(e()*r.length)],{rough:.9}),{r:0}),u+h/2,c+.03,0)),u+=h+.004,e()<.12&&(u+=.12)}}return i},stairs({width:o=1,depth:t=2.8,height:e=2.9}){let s=Math.max(3,Math.round(e/.18)),i=e/s,n=t/s,r=g("#d9d4cb",{rough:.9}),a=g(Ve,{rough:.6}),c=new F;for(let m=0;m<s;m++){let y=t/2-n*(m+.5);c.add(v(_(o,i*m+i-.03,n,r,{r:0}),0,0,y)),c.add(v(_(o+.02,.03,n+.02,a,{r:.008}),0,i*(m+1)-.03,y))}let u=g(Gt,{rough:.5}),h=Math.atan2(e,t),p=Math.hypot(e,t),f=v(_(.04,.04,p,u,{r:.015}),o/2-.03,e/2+.9,0);f.rotation.x=h,c.add(f);for(let m of[.1,.5,.9])c.add(v(_(.025,.9,.025,u,{r:0}),o/2-.03,e*m,t/2-t*m));return c}},Sl=Object.keys(Tn);function Rn(o){let t=o.width;switch(o.type){case"rug":return o.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,o.depth||2.8];default:return[.6,.6]}}function js(o){let t=new F;for(let e of o){let s=Tn[e.type];if(!s||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}let i=s(e);i.position.set(e.pos[0],e.y||0,e.pos[1]),i.rotation.y=ot.degToRad(e.rot||0);let n=i.userData.flat;i.traverse(r=>{r.isMesh&&(r.castShadow=!n,r.receiveShadow=!0)}),t.add(i)}return t}var ko=[[2200,new W("#ff9438")],[3e3,new W("#ffbd7a")],[4200,new W("#ffe2c2")],[6500,new W("#dfe9ff")]];function Sr(o,t=new W){let e=Math.min(6500,Math.max(2200,o));for(let s=0;s<ko.length-1;s++){let[i,n]=ko[s],[r,a]=ko[s+1];if(e<=r)return t.copy(n).lerp(a,(e-i)/(r-i))}return t.copy(ko[ko.length-1][1])}function _r(o,t=new W){return o.color?t.set(o.color):Sr(o.temp,t)}var De="#23262e";function We(){return new et({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function Ys(o,t){let e=new Ii(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=o,e.userData.canShadow=!0,e}function ns(o,t,{shadow:e=!0,distance:s=0,x:i=0,z:n=0}={}){let r=new Pe(16777215,0,s,2);return r.position.set(i,t,n),e&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=o,r.userData.canShadow=r.castShadow,r}var Hr={ceiling(o,t){let e=o.y??t-.14;return{parts:[v(N(.012,.012,t-e-.05,g(De),8),0,e+.05,0)],glow:[v(N(.27,.27,.055,We(),40),0,e,0)],lights:[Ys(o.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(o,t){let e=o.y??1.8,s=new z(new ct(.17,32,20),We());return s.position.set(0,e,0),{parts:[v(N(.006,.006,t-e-.15,g(De),6),0,e+.15,0),v(N(.04,.05,.05,g(De,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[s],lights:[Ys(o.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(o,t){let e=o.y??t-.16,s=[-.32,0,.32].map(i=>v(N(.055,.045,.1,We(),20),i,e-.06,0));return{parts:[v(_(.95,.03,.05,g(De,{rough:.5}),{r:.01}),0,e+.05,0)],glow:s,lights:[Ys(o.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(o){let t=N(.14,.19,.3,We(),32);return{parts:[v(N(.15,.16,.025,g(De,{rough:.4,metal:.5})),0,0,0),v(N(.011,.011,1.3,g(De,{rough:.4,metal:.5}),8),0,.02,0)],glow:[v(t,0,1.28,0)],lights:[ns(o.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(o){let t=o.y??.5;return{parts:[v(N(.065,.075,.02,g(De,{rough:.4,metal:.5})),0,t,0),v(N(.01,.01,.18,g(De,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[v(N(.085,.125,.17,We(),28),0,t+.18,0)],lights:[ns(o.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},outlet(o){let t=o.y??.13,e=g("#d8dbe2",{rough:.45}),s=N(.062,.066,.06,g("#eceef2",{rough:.35}),32);s.rotation.x=Math.PI/2;let i=N(.045,.045,.01,We(),32);return i.rotation.x=Math.PI/2,{parts:[v(_(.16,.16,.016,e,{r:.02}),0,t-.08,.008),v(s,0,t,.046)],glow:[v(i,0,t,.078)],lights:[ns(o.intensity??.08,t,{shadow:!1,distance:.9,z:.16})],hit:[.45,.45,.4,t]}},strip(o){let t=o.y??1,e=o.length??1,s=Math.max(1,Math.round(e/1)),i=[];for(let n=0;n<s;n++){let r=-e/2+e/s*(n+.5);i.push(ns((o.intensity??1.6)/s,t,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[v(_(e,.022,.022,We(),{r:.008}),0,t-.011,0)],lights:i,hit:[e+.2,.4,.4,t]}}},Sn=new W,rs=class{constructor(t,e){this.cfg=t,this.id=t.id;let s=Hr[t.outlet?"outlet":t.type](t,e),[i,n]=t.mount?.pos??t.pos;this.group=new F,this.group.position.set(i,0,n),this.group.rotation.y=ot.degToRad(t.mount?.rot??t.rot??0),this.model=new F,this.pivotY=s.hit[3],this.model.position.y=this.pivotY;for(let h of[...s.parts,...s.glow])h.position.y-=this.pivotY,h.castShadow=!1,h.receiveShadow=!1,this.model.add(h);this.group.add(this.model),this.glow=s.glow.map(h=>h.material),this.lights=s.lights;for(let h of this.lights)this.group.add(h),h.target&&this.group.add(h.target);let[r,a,c,u]=s.hit;this.hit=new z(new rt(r,a,c),new dt),this.hit.position.y=u,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new W("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:s=0}={}){let i=this.cfg.capabilities.includes("brightness");this.goal=t.on?i?t.brightness:1:0,this.cfg.outlet?this.goalColor.set("#62f0a2"):_r(t,this.goalColor),this.delay=s,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}update(t){if(this.delay>0)return this.delay-=t,!0;let e=1-Math.exp(-t*(this.goal>this.level?7:5)),s=this.goal-this.level,i=this.hoverGoal-this.hover,n=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(s)>.002||Math.abs(i)>.004||n>.004||this.pulse>.004?(this.level+=s*e,this.hover+=i*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){let t=Math.pow(this.level,1.5);for(let i of this.lights)i.intensity=i.userData.max*t,i.color.copy(this.color);let e=this.level>.001?.8+1.7*Math.pow(this.level,.7):0;for(let i of this.glow)i.emissive.copy(this.color),i.emissiveIntensity=e+this.hover*.5,this.level<.001&&i.emissive.copy(Sn.set("#5b6b93")),i.color.copy(Sn.set("#8d8f96")).lerp(this.color,Math.min(1,this.level*2));let s=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(s)}};var _n=new jt,as=new L,no=class extends Oi{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],s=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(s),this.setAttribute("position",new _t(t,3)),this.setAttribute("uv",new _t(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,s=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),s.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let s=new yo(e,6,1);return this.setAttribute("instanceStart",new Te(s,3,0)),this.setAttribute("instanceEnd",new Te(s,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let s=new yo(e,6,1);return this.setAttribute("instanceColorStart",new Te(s,3,0)),this.setAttribute("instanceColorEnd",new Te(s,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Bi(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jt);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),_n.setFromBufferAttribute(e),this.boundingBox.union(_n))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wo),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let s=this.boundingSphere.center;this.boundingBox.getCenter(s);let i=0;for(let n=0,r=t.count;n<r;n++)as.fromBufferAttribute(t,n),i=Math.max(i,s.distanceToSquared(as)),as.fromBufferAttribute(e,n),i=Math.max(i,s.distanceToSquared(as));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Eo.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new wt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};xo.line={uniforms:pe.merge([Eo.common,Eo.fog,Eo.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var ro=class extends Lt{constructor(t){super({type:"LineMaterial",uniforms:pe.clone(xo.line.uniforms),vertexShader:xo.line.vertexShader,fragmentShader:xo.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var $s=new xe,Hn=new L,Cn=new L,Ct=new xe,At=new xe,me=new xe,Zs=new L,Qs=new Me,zt=new Vi,An=new L,ls=new jt,cs=new Wo,ge=new xe,we,qe;function zn(o,t,e){return ge.set(0,0,-t,1).applyMatrix4(o.projectionMatrix),ge.multiplyScalar(1/ge.w),ge.x=qe/e.width,ge.y=qe/e.height,ge.applyMatrix4(o.projectionMatrixInverse),ge.multiplyScalar(1/ge.w),Math.abs(Math.max(ge.x,ge.y))}function Cr(o,t){let e=o.matrixWorld,s=o.geometry,i=s.attributes.instanceStart,n=s.attributes.instanceEnd,r=Math.min(s.instanceCount,i.count);for(let a=0,c=r;a<c;a++){zt.start.fromBufferAttribute(i,a),zt.end.fromBufferAttribute(n,a),zt.applyMatrix4(e);let u=new L,h=new L;we.distanceSqToSegment(zt.start,zt.end,h,u),h.distanceTo(u)<qe*.5&&t.push({point:h,pointOnLine:u,distance:we.origin.distanceTo(h),object:o,face:null,faceIndex:a,uv:null,uv1:null})}}function Ar(o,t,e){let s=t.projectionMatrix,n=o.material.resolution,r=o.matrixWorld,a=o.geometry,c=a.attributes.instanceStart,u=a.attributes.instanceEnd,h=Math.min(a.instanceCount,c.count),p=-t.near;we.at(1,me),me.w=1,me.applyMatrix4(t.matrixWorldInverse),me.applyMatrix4(s),me.multiplyScalar(1/me.w),me.x*=n.x/2,me.y*=n.y/2,me.z=0,Zs.copy(me),Qs.multiplyMatrices(t.matrixWorldInverse,r);for(let f=0,m=h;f<m;f++){if(Ct.fromBufferAttribute(c,f),At.fromBufferAttribute(u,f),Ct.w=1,At.w=1,Ct.applyMatrix4(Qs),At.applyMatrix4(Qs),Ct.z>p&&At.z>p)continue;if(Ct.z>p){let S=Ct.z-At.z,M=(Ct.z-p)/S;Ct.lerp(At,M)}else if(At.z>p){let S=At.z-Ct.z,M=(At.z-p)/S;At.lerp(Ct,M)}Ct.applyMatrix4(s),At.applyMatrix4(s),Ct.multiplyScalar(1/Ct.w),At.multiplyScalar(1/At.w),Ct.x*=n.x/2,Ct.y*=n.y/2,At.x*=n.x/2,At.y*=n.y/2,zt.start.copy(Ct),zt.start.z=0,zt.end.copy(At),zt.end.z=0;let R=zt.closestPointToPointParameter(Zs,!0);zt.at(R,An);let b=ot.lerp(Ct.z,At.z,R),x=b>=-1&&b<=1,A=Zs.distanceTo(An)<qe*.5;if(x&&A){zt.start.fromBufferAttribute(c,f),zt.end.fromBufferAttribute(u,f),zt.start.applyMatrix4(r),zt.end.applyMatrix4(r);let S=new L,M=new L;we.distanceSqToSegment(zt.start,zt.end,M,S),e.push({point:M,pointOnLine:S,distance:we.origin.distanceTo(M),object:o,face:null,faceIndex:f,uv:null,uv1:null})}}}var hs=class extends z{constructor(t=new no,e=new ro({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,s=t.attributes.instanceEnd,i=new Float32Array(2*e.count);for(let r=0,a=0,c=e.count;r<c;r++,a+=2)Hn.fromBufferAttribute(e,r),Cn.fromBufferAttribute(s,r),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+Hn.distanceTo(Cn);let n=new yo(i,2,1);return t.setAttribute("instanceDistanceStart",new Te(n,1,0)),t.setAttribute("instanceDistanceEnd",new Te(n,1,1)),this}raycast(t,e){let s=this.material.worldUnits,i=t.camera;if(i===null&&!s&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),s===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let n=t.params.Line2!==void 0&&t.params.Line2.threshold||0;we=t.ray;let r=this.matrixWorld,a=this.geometry,c=this.material;qe=c.linewidth+n,a.boundingSphere===null&&a.computeBoundingSphere(),cs.copy(a.boundingSphere).applyMatrix4(r);let u;if(s)u=qe*.5;else{let p=Math.max(i.near,cs.distanceToPoint(we.origin));u=zn(i,p,c.resolution)}if(cs.radius+=u,we.intersectsSphere(cs)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),ls.copy(a.boundingBox).applyMatrix4(r);let h;if(s)h=qe*.5;else{let p=Math.max(i.near,ls.distanceToPoint(we.origin));h=zn(i,p,c.resolution)}ls.expandByScalar(h),we.intersectsBox(ls)!==!1&&(s?Cr(this,e):Ar(this,i,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport($s),this.material.uniforms.resolution.value.set($s.z,$s.w))}};var Ks={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},Js={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},zr={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},kr={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},ds=72,Pr=2.5,Br=.02,us=class{constructor(t){this.cfg=t,this.id=t.id,this.group=new F,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=kr[t.wall];let e=new F;e.position.z=.1+.105;let s=g("#f3f4f6",{rough:.35});this.led=new et({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=_(.8,.012,.075,g("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new F,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),e.add(v(_(.94,.29,.21,s,{r:.05}),0,-.145,0),v(_(.82,.03,.09,g("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),v(_(.9,.004,.006,g("#c9ccd2"),{r:0}),0,.02,.105),v(_(.085,.022,.006,this.led,{r:.003}),.34,-.06,.105),this.flapPivot),e.traverse(n=>{n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0)}),this.group.add(e),this.body=e,this.wash=new Pe(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);let i=new no;i.setPositions(new Float32Array(ds*6)),i.setColors(new Float32Array(ds*6)),this.flowPos=i.attributes.instanceStart.data,this.flowCol=i.attributes.instanceColorStart.data,this.flowPos.setUsage(Us),this.flowCol.setUsage(Us),this.flow=new hs(i,new ro({linewidth:2.4,vertexColors:!0,blending:de,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=Br-(t.y+this.flow.position.y),this.flow.visible=!1,this.group.add(this.flow),this.seeds=Array.from({length:ds},(n,r)=>({phase:r*.618034%1,u:r*.381966%1*2-1,speed:.8+r*.7548%1*.5,wobble:r*2.399%(Math.PI*2)})),this.hit=new z(new rt(1.2,.6,.6),new dt),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new W(Ks.cool),this.goalColor=this.color.clone(),this.speed=Js.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.goalColor.set(Ks[t.mode]||Ks.cool),this.speed=Js[t.fan]??Js.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;let e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:zr[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=ot.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);let s=this.power>.004;return this.flow.visible=s,s&&this.writeFlow(),s||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){let t=this.flowPos,e=this.flowCol,s=ot.degToRad(this.angle),i=Math.sin(s),n=Math.cos(s),{r,g:a,b:c}=this.color,u=(h,p,f,m)=>{let y=Pr*p,R=.36+.5*p,b=Math.sin(this.clock*1.6+h.wobble+p*5)*.035*p,x=-i*y-.35*p*p,A=Math.max(0,this.floorY-x);f[m]=h.u*(R+A*.5)+b,f[m+1]=x+A,f[m+2]=n*y+A*.6};for(let h=0;h<ds;h++){let p=this.seeds[h],f=(p.phase+this.clock*this.speed*p.speed)%1,m=Math.max(0,f-.085);u(p,f,t.array,h*6),u(p,m,t.array,h*6+3);let y=Math.pow(Math.sin(Math.PI*f),.7)*this.power*1.25;e.array[h*6]=r*y,e.array[h*6+1]=a*y,e.array[h*6+2]=c*y,e.array[h*6+3]=r*y*.1,e.array[h*6+4]=a*y*.1,e.array[h*6+5]=c*y*.1}t.needsUpdate=!0,e.needsUpdate=!0}};var Lr={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Bo=ot.degToRad,Po={rec:new W("#ff4157"),live:new W("#4fa8ff"),off:new W("#000000")},kn=3.2,fs=class{constructor(t){this.cfg=t,this.id=t.id,this.group=new F,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=Lr[t.wall];let e=g("#eef0f3",{rough:.32}),s=g("#14161b",{rough:.5}),i=new F;i.position.z=.1,i.add(v(_(.09,.12,.016,e,{r:.006}),0,-.06,.008),v(_(.03,.03,.1,e,{r:.008}),0,-.015,.06)),this.group.add(i),this.yaw=new F,this.yaw.position.set(0,0,.1+.11),this.pitch=new F,this.yaw.add(this.pitch);let n=_(.1,.085,.15,e,{r:.03});n.position.set(0,-.0425,0);let r=_(.11,.014,.07,e,{r:.006});r.position.set(0,.035,.045);let a=N(.033,.033,.012,s,32);a.rotation.x=Math.PI/2,a.position.set(0,0,.075),this.glass=new et({color:"#0b1020",roughness:.08,metalness:.6,emissive:"#0d2a5c",emissiveIntensity:.4});let c=N(.019,.019,.006,this.glass,28);c.rotation.x=Math.PI/2,c.position.set(0,0,.082),this.led=new et({color:"#202228",emissive:"#000000",roughness:.4});let u=new z(new ct(.006,12,8),this.led);u.position.set(.034,.024,.076),this.pitch.add(n,r,a,c,u),this.yaw.add(v(_(.034,.03,.034,e,{r:.01}),0,.02,-.06)),this.group.add(this.yaw),this.group.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),this.cone=Gr(t.fov,16/9),this.cone.visible=!1,this.pitch.add(this.cone),this.hit=new z(new rt(.42,.36,.5),new dt),this.hit.position.set(0,-.04,.3),this.hit.visible=!1,this.hit.userData={kind:"camera",id:t.id},this.group.add(this.hit),this.aim={yaw:0,pitch:0},this.goal={yaw:0,pitch:0},this.ledColor=Po.off.clone(),this.ledGoal=Po.off.clone(),this.blink=0,this.hover=0,this.hoverGoal=0,this.coneLevel=0,this.coneGoal=0,this.recording=!1}anchor(t){return t.set(0,.08,.25).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1}={}){let s=this.cfg;this.goal.yaw=t.on?Bo(s.aim+(t.pan||0)):0,this.goal.pitch=t.on?Bo(s.tilt+(t.tiltBy||0)):Bo(82),this.recording=t.on&&t.record,this.ledGoal.copy(!t.on||!t.led||t.online===!1?Po.off:t.record?Po.rec:Po.live),e&&(this.aim.yaw=this.goal.yaw,this.aim.pitch=this.goal.pitch,this.ledColor.copy(this.ledGoal))}showCone(t){this.coneGoal=t?1:0}update(t){let e=1-Math.exp(-t*5);this.aim.yaw+=(this.goal.yaw-this.aim.yaw)*e,this.aim.pitch+=(this.goal.pitch-this.aim.pitch)*e,this.yaw.rotation.y=this.aim.yaw,this.pitch.rotation.x=this.aim.pitch,this.ledColor.lerp(this.ledGoal,1-Math.exp(-t*8)),this.blink+=t;let s=this.recording?.55+.45*Math.sin(this.blink*3.2):1;return this.led.emissive.copy(this.ledColor),this.led.emissiveIntensity=3*s,this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.yaw.scale.setScalar(1+this.hover*.12),this.coneLevel+=(this.coneGoal-this.coneLevel)*(1-Math.exp(-t*6)),this.cone.visible=this.coneLevel>.01,this.cone.visible&&(this.cone.userData.fill.opacity=.09*this.coneLevel,this.cone.userData.edges.opacity=.5*this.coneLevel),Math.abs(this.goal.yaw-this.aim.yaw)+Math.abs(this.goal.pitch-this.aim.pitch)>.001||Math.abs(this.hoverGoal-this.hover)>.004||Math.abs(this.coneGoal-this.coneLevel)>.004||this.recording&&this.coneLevel>.5}lens(t){this.group.updateWorldMatrix(!0,!0),t.position.set(0,0,.09).applyMatrix4(this.pitch.matrixWorld);let e=new L(0,0,1).applyMatrix4(this.pitch.matrixWorld);return t.up.set(0,1,0),t.lookAt(e),t}};function Gr(o,t){let e=Math.tan(Bo(o/2))*kn,s=e/t,i=[0,0,.08],n=[[-e,s],[e,s],[e,-s],[-e,-s]].map(([m,y])=>[m,y,kn]),r=[];for(let m=0;m<4;m++)r.push(...i,...n[m],...n[(m+1)%4]);let a=new Ot;a.setAttribute("position",new _t(r,3));let c=new dt({color:"#7cc4ff",transparent:!0,opacity:0,depthWrite:!1,side:Ke,toneMapped:!1}),u=[];for(let m=0;m<4;m++)u.push(...i,...n[m],...n[m],...n[(m+1)%4]);let h=new Ot;h.setAttribute("position",new _t(u,3));let p=new Je({color:"#9fd4ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),f=new F;return f.add(new z(a,c),new to(h,p)),f.userData={fill:c,edges:p},f.traverse(m=>{m.castShadow=!1,m.receiveShadow=!1,m.raycast=()=>{}}),f}var Pn=(o,t)=>ot.radToDeg(2*Math.atan(Math.tan(Bo(o/2))/t));var ps={multi:["#ff3045","#ffb21f","#2fd85c","#2f7bff","#ff4fd2"],warm:["#ffb056","#ffc078","#ffa645"],cool:["#eef3ff","#dfe8ff"],blue:["#2f6dff","#4f86ff"],icy:["#eaf4ff","#5aa8ff"],red:["#ff2b3a","#ff4250"],green:["#22df5e","#3ce872"],purple:["#9d4dff","#b56bff"]};function Bn(o,t){let e=t.map(s=>o.rooms.find(i=>i.id===s)).filter(Boolean).reduce((s,i)=>s+i.w*i.d,0);return Math.max(20,e*4.2)}var Xe=Math.PI*2,Lo=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Ir=o=>[...String(o)].reduce((t,e)=>Math.imul(t^e.charCodeAt(0),16777619),2166136261),Dr={green:{base:"#1d5a34",tip:"#2f7f47",rough:.85,metal:0},blue:{base:"#2e5a63",tip:"#6f9ea2",rough:.8,metal:0},frosted:{base:"#25603b",tip:"#eef4f6",rough:.9,metal:0},white:{base:"#c9d3da",tip:"#f4f7fa",rough:.75,metal:0},silver:{base:"#8c97a3",tip:"#d6dde4",rough:.35,metal:.55},gold:{base:"#8a6a2a",tip:"#e0bd62",rough:.35,metal:.55}},Ur={classic:["#c8102e","#d9a520","#b0101f"],silver:["#c6ccd4","#3466d6","#eef1f5"],candy:["#e0202f","#f5f5f5"],rainbow:["#e53935","#fdd835","#43a047","#1e88e5","#8e24aa"],none:[]},Or={classic:{tiers:5,flare:1.06,droop:.05},slim:{tiers:7,flare:1.02,droop:.035},full:{tiers:4,flare:1.14,droop:.07}},Fr=new ct(1,10,8),Ln=new W("#3a3f4c"),ms=new W;function Nr(o,t,e,s,i,n){switch(o){case"twinkle":{let r=.5+.5*Math.sin(s*(1.3+i*2.2)+i*40);return .28+.72*r*r*r}case"chase":return .18+.82*(.5+.5*Math.cos(Xe*(t/Math.max(1,e)*6-s*.55)))**4;case"fade":return .18+.82*(.5+.5*Math.sin(s*1.25-n*2.1));default:return 1}}var gs=class{constructor(t){this.cfg=t,this.id=t.id,this.rand=Re(Ir(t.id)),this.group=new F,this.model=new F,this.group.add(this.model),this.lights=[],this.glows=[],this.level=0,this.goal=0,this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.time=this.rand()*100,this.palette=t.festive.lights,this.effect=t.festive.effect,this.brightness=1}bulbs(t,e){let s=t.length/3,i=new wo(Fr,new dt({color:"#ffffff"}),s),n=new Me;for(let r=0;r<s;r++)n.makeScale(e,e,e).setPosition(t[r*3],t[r*3+1],t[r*3+2]),i.setMatrixAt(r,n),i.setColorAt(r,Ln);i.frustumCulled=!1,i.castShadow=i.receiveShadow=!1,this.bulbMesh=i,this.phases=Float32Array.from({length:s},()=>this.rand()),this.model.add(i),this.paint()}hitBox(t,e,s,i){this.pivotY=i,this.hit=new z(new rt(t,e,s),new dt),this.hit.position.y=i,this.hit.visible=!1,this.hit.userData={kind:"light",id:this.cfg.id},this.group.add(this.hit)}room(t,e,s,i,n){let r=new Pe(16777215,0,e,2);r.position.set(s,i,n),r.userData.max=t,r.userData.canShadow=!1,this.lights.push(r),this.group.add(r)}anchor(t){return t.set(0,(this.pivotY??1)+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:s=0}={}){let i=this.cfg.capabilities.includes("brightness");this.goal=t.on?1:0,this.brightness=i?t.brightness:1;let n=ps[t.palette]?t.palette:this.cfg.festive.lights,r=t.effect||this.cfg.festive.effect,a=n!==this.palette||r!==this.effect;this.palette=n,this.effect=r,this.delay=s,e?(this.level=this.goal,this.write()):a&&this.paint()}bump(){this.pulse=1}get animating(){return this.level>.01&&this.effect!=="steady"&&!Lo()}update(t){if(this.time+=t,this.delay>0)return this.delay-=t,!0;let e=this.goal-this.level,s=this.hoverGoal-this.hover;return Math.abs(e)>.002||Math.abs(s)>.004||this.pulse>.004?(this.level+=e*(1-Math.exp(-t*(this.goal>this.level?6:4.5))),this.hover+=s*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.write(),!0):(this.animating&&this.paint(),!1)}write(){this.paint();let t=1+this.hover*.05+Math.sin(this.pulse*Math.PI)*.06;this.model.scale.setScalar(t)}paint(){let t=this.bulbMesh;if(!t)return;let e=ps[this.palette]||ps.warm,s=t.count,i=Math.pow(this.level,1.3)*(.35+.65*this.brightness),n=Lo()?"steady":this.effect,r=0;for(let u=0;u<s;u++){let h=u%e.length;ms.set(e[h]);let p=i>.001?Nr(n,u,s,this.time,this.phases[u],h):0;r+=p;let f=i*p*3.2;t.setColorAt(u,ms.multiplyScalar(f+.16).add(Ln.clone().multiplyScalar(.55*(1-Math.min(1,f)))))}t.instanceColor.needsUpdate=!0;let a=e.reduce((u,h)=>u.add(ms.set(h)),new W(0,0,0)).multiplyScalar(1/e.length),c=s?.55+.45*(r/s):1;for(let u of this.lights)u.color.copy(a),u.intensity=u.userData.max*i*c;for(let u of this.glows)u.emissiveIntensity=.15+2.4*i}};function oi(o,t,e,s,i,n){let a=new Ht(t,o,e,36,2,!0),c=a.attributes.position,u=[],h=new W(i.base),p=new W(i.tip),f=new W;for(let m=0;m<c.count;m++){let y=c.getX(m),R=c.getY(m),b=c.getZ(m),x=Math.atan2(b,y),A=R<-e/2+1e-4,S=Math.abs(R)<1e-4,M=Math.hypot(y,b),V=R;if(A){let d=Math.round((x+Math.PI)/Xe*18*2)%2;M*=d?1+n()*.06:.8,V=R-(d?s*(.7+n()*.6):-s*.4)}else S&&(M*=1.04+n()*.05);c.setXYZ(m,Math.cos(x)*M,V,Math.sin(x)*M);let j=A?1:S?.45:.1;f.copy(h).lerp(p,j*(.75+n()*.25)),u.push(f.r,f.g,f.b)}return a.setAttribute("color",new _t(u,3)),a.computeVertexNormals(),a}function Vr(o){let t=new Yo;for(let s=0;s<10;s++){let i=Math.PI/2+s*Math.PI/5,n=s%2?o*.45:o;s?t.lineTo(Math.cos(i)*n,Math.sin(i)*n):t.moveTo(Math.cos(i)*n,Math.sin(i)*n)}let e=new $o(t,{depth:o*.22,bevelEnabled:!0,bevelSize:o*.06,bevelThickness:o*.06,bevelSegments:1});return e.translate(0,0,-o*.11),e}var ti=class extends gs{constructor(t){super(t);let e=t.festive,s=e.height,i=e.width/2,n=this.rand;this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=ot.degToRad(t.rot||0);let r=e.style==="spiral"?0:Math.max(.08,s*.1),a=r*.75,c=s*(e.topper==="none"?.99:.93),u=c-a,h=[],p=f=>i*Math.max(0,1-(f-a)/u);if(e.style==="spiral"){let f=g("#1d2a22",{rough:.5,metal:.4});this.model.add(v(N(.012,.016,c,f,8),0,0,0)),this.model.add(v(N(i*.35,i*.4,.025,g("#22262e",{rough:.5,metal:.5})),0,0,0));let m=Math.round(s*3.2)+3,y=[];for(let b=0;b<=240;b++){let x=b/240,A=x*m*Xe,S=i*(1-x)+.01;y.push(new L(Math.cos(A)*S,.04+x*(c-.04),Math.sin(A)*S))}this.model.add(new z(new Qo(new jo(y),360,.006,5),f));let R=Math.round(Math.min(220,Math.max(60,s*95)));for(let b=0;b<R;b++){let x=(b+.5)/R,A=x*m*Xe,S=i*(1-x)+.018;h.push(Math.cos(A)*S,.04+x*(c-.04),Math.sin(A)*S)}p=()=>0}else{let f=Or[e.style],m=Dr[e.color],y=new et({vertexColors:!0,flatShading:!0,roughness:m.rough,metalness:m.metal,side:Ke});this.model.add(v(N(.03+i*.05,.04+i*.06,r+.05,g("#5a3a22",{rough:.9}),10),0,0,0));let R=[],b=u/f.tiers*1.7;for(let j=0;j<f.tiers;j++){let d=a+(u-b*.55)*(j/Math.max(1,f.tiers-1))*(j===f.tiers-1?1:.98),H=Math.min(c,d+b),k=p(d)*f.flare,P=Math.max(.012,p(H)*.35);R.push({yb:d,yt:H,rb:k,rt:P});let D=new z(oi(k,P,H-d,f.droop*s*.35,m,n),y);D.position.y=(d+H)/2,D.rotation.y=n()*Xe,D.castShadow=!0,D.receiveShadow=!0,this.model.add(D)}p=j=>R.reduce((d,H)=>j<H.yb||j>H.yt?d:Math.max(d,H.rb+(H.rt-H.rb)*((j-H.yb)/(H.yt-H.yb))),0);let x=Math.round(s*2.6)+3,A=Math.round(Math.min(200,Math.max(45,s*70)));for(let j=0;j<A;j++){let d=(j+.5)/A,H=a+.03+d*(u*.94),k=d*x*Xe+(n()-.5)*.35,P=p(H)*(.86+n()*.12)+.01;h.push(Math.cos(k)*P,H,Math.sin(k)*P)}let S=Ur[e.ornaments];if(S.length){let j=Math.round(Math.min(70,Math.max(10,s*17))),d=new wo(new ct(1,14,10),new et({roughness:.22,metalness:.65}),j),H=new Me;for(let k=0;k<j;k++){let P=R[Math.floor(n()*R.length*.999)],D=P.yb+(P.yt-P.yb)*(.04+n()*.32),tt=n()*Xe,ft=p(D)*.93,lt=(.022+n()*.016)*Math.min(1.4,Math.max(.8,s/1.8));H.makeScale(lt,lt,lt).setPosition(Math.cos(tt)*ft,D-lt,Math.sin(tt)*ft),d.setMatrixAt(k,H),d.setColorAt(k,ms.set(S[k%S.length]))}d.castShadow=!0,this.model.add(d)}let M=new z(new Xo(i*.62+.1,32),g("#7d1820",{rough:.95}));M.rotation.x=-Math.PI/2,M.position.y=.006;let V=new z(new Zo(i*.62+.08,i*.62+.13,40),g("#eef0f2",{rough:.95}));V.rotation.x=-Math.PI/2,V.position.y=.008,M.receiveShadow=V.receiveShadow=!0,this.model.add(M,V)}if(e.gifts&&this.model.add(Wr(i,s,n)),e.topper!=="none"){let f=.06+s*.025,m=e.topper==="star",y=new et({color:m?"#e8b93c":"#e9f3ff",roughness:.3,metalness:m?.6:.2,emissive:m?"#ffb92e":"#9fd0ff",emissiveIntensity:.15});this.glows.push(y);let R=new F;if(m)R.add(new z(Vr(f),y));else for(let b=0;b<3;b++){let x=new z(new rt(f*2,f*.16,f*.08),y);x.rotation.z=b*Math.PI/3,R.add(x);for(let A of[-1,1])for(let S of[-1,1]){let M=new z(new rt(f*.5,f*.1,f*.06),y),V=b*Math.PI/3,j=A*f*.62;M.position.set(Math.cos(V)*j,Math.sin(V)*j,0),M.rotation.z=V+S*Math.PI/4,R.add(M)}}R.position.y=c+f*.95,this.model.add(R)}this.bulbs(h,e.style==="spiral"?.015:.017+s*.002),this.room(2.6,3.6,0,s*.5,.25+i*.4),this.hitBox(Math.max(.5,e.width),s+.1,Math.max(.5,e.width),s/2)}};function Wr(o,t,e){let s=new F,i=[["#b3202c","#e8c05a"],["#1f6b45","#d32f3a"],["#2e4fa8","#e6e9ee"],["#e8e1d0","#b3202c"],["#6c2a8a","#e8c05a"]],n=3+Math.floor(e()*3);for(let r=0;r<n;r++){let[a,c]=i[(r+Math.floor(e()*5))%i.length],u=.14+e()*.14,h=.1+e()*.12,p=.14+e()*.12,f=new F,m=g(a,{rough:.6}),y=g(c,{rough:.35,metal:.2});f.add(_(u,h,p,m,{r:.008})),f.add(_(u+.004,h+.004,.025,y,{r:0}),_(.025,h+.004,p+.004,y,{r:0}));let R=new z(new fe(.022,.008,6,12),y);R.position.y=h+.01,R.rotation.y=e()*Math.PI,f.add(R);let b=Math.PI/2+(r-(n-1)/2)*.85+(e()-.5)*.3,x=o*.75+.08+e()*.08;f.position.set(Math.cos(b)*x,.008,Math.sin(b)*x),f.rotation.y=e()*Math.PI,f.traverse(A=>{A.isMesh&&(A.castShadow=!0,A.receiveShadow=!0)}),s.add(f)}return t<.9&&s.scale.setScalar(.7),s}var ei=class extends gs{constructor(t,e){super(t);let s=t.festive,i=s.length,[n,r]=t.mount?.pos??t.pos;this.group.position.set(n,0,r),this.group.rotation.y=ot.degToRad(t.mount?.rot??t.rot??0);let a=t.y??e-.12,c=.03,u=[],h=[];if(s.style==="curtain"){let y=Math.max(3,Math.round(i/.14));for(let R=0;R<y;R++){let b=-i/2+i*(R+.5)/y,x=s.drop*(.72+.28*(R*7%5)/4);h.push(b,a,c,b,a-x,c);for(let A=a-.06;A>a-x;A-=.1)u.push(b+(this.rand()-.5)*.01,A,c+.005)}h.push(-i/2,a,c,i/2,a,c),this.hitBox(i+.2,s.drop+.15,.3,a-s.drop/2)}else{let y=Math.max(1,Math.round(i/.7)),R=s.style==="swag"?Math.min(.22,i/y*.28):.015,b=S=>{let M=S*y%1;return a-R*4*M*(1-M)},x=s.style==="swag"?.075:.085,A=Math.max(6,Math.round(i*(s.style==="swag"?1.15:1)/x));for(let S=0;S<=80;S++){let M=S/80;h.push(-i/2+i*M,b(M),c),S&&S<80&&h.push(-i/2+i*M,b(M),c)}for(let S=0;S<A;S++){let M=(S+.5)/A;u.push(-i/2+i*M,b(M)-.02,c+.008)}this.hitBox(i+.2,.45,.3,a-.15)}let p=new to(new Ot().setAttribute("position",new _t(h,3)),new Je({color:"#1e3324"}));this.model.add(p),this.bulbs(u,.016);let f=s.style==="curtain"?a-s.drop/2:a-.25,m=Math.max(1,Math.round(i/2.4));for(let y=0;y<m;y++)this.room(1.4/Math.sqrt(m),2.4,-i/2+i*(y+.5)/m,f,.3)}};function Gn(o,t){return o.festive.kind==="tree"?new ti(o):new ei(o,t)}function ws(o,t=!1){let e=o[0].index!==null,s=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),n={},r={},a=o[0].morphTargetsRelative,c=new Ot,u=0;for(let h=0;h<o.length;++h){let p=o[h],f=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in p.attributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;n[m]===void 0&&(n[m]=[]),n[m].push(p.attributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in p.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[m]===void 0&&(r[m]=[]),r[m].push(p.morphAttributes[m])}if(t){let m;if(e)m=p.index.count;else if(p.attributes.position!==void 0)m=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,m,h),u+=m}}if(e){let h=0,p=[];for(let f=0;f<o.length;++f){let m=o[f].index;for(let y=0;y<m.count;++y)p.push(m.getX(y)+h);h+=o[f].attributes.position.count}c.setIndex(p)}for(let h in n){let p=In(n[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,p)}for(let h in r){let p=r[h][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<p;++f){let m=[];for(let R=0;R<r[h].length;++R)m.push(r[h][R][f]);let y=In(m);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(y)}}}return c}function In(o){let t,e,s,i=-1,n=0;for(let u=0;u<o.length;++u){let h=o[u];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=h.normalized),s!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=h.count*e}let r=new t(n),a=new Bt(r,e,s),c=0;for(let u=0;u<o.length;++u){let h=o[u];if(h.isInterleavedBufferAttribute){let p=c/e;for(let f=0,m=h.count;f<m;f++)for(let y=0;y<e;y++){let R=h.getComponent(f,y);a.setComponent(f+p,y,R)}}else r.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var je=Math.PI*2,si=o=>{let t=Math.min(1,Math.max(0,o));return t*t*(3-2*t)},qr=o=>{let t=Math.min(1,Math.max(0,o))-1;return 1+t*t*(2.6*t+1.6)},Go=null;function bs(){if(Go)return Go;let o=document.createElement("canvas");o.width=o.height=64;let t=o.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Go=new te(o),Go.colorSpace=Fe,Go}var vs=new wt;function Nn(o,t){return o.getDrawingBufferSize(vs),vs.y/(2*Math.tan(ot.degToRad(t.fov)/2))}var Xr=`
  attribute float speed;
  attribute float size;
  attribute float phase;
  uniform float time;
  uniform float scale;
  uniform float wind;
  uniform float sway;
  uniform float roofY;
  uniform float opacity;
  uniform vec4 area;   // x0, z0, width, depth of the box the snow falls through
  uniform vec2 column; // its floor and height
  uniform vec4 roof;   // minX, minZ, maxX, maxZ of the home: snow settles on its walls there
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.y = column.x + mod(p.y - column.x - time * speed, column.y);
    p.x = area.x + mod(p.x - area.x + time * wind * (0.6 + phase * 0.8), area.z);
    float w = time * (0.45 + phase * 0.9) + phase * 40.0;
    p.x += sin(w) * 0.14 * sway;
    p.z += cos(w * 0.77) * 0.14 * sway;
    // In at the top, out at the bottom and at the ends the wind carries it round from.
    float a = smoothstep(column.x, column.x + 0.3, p.y) * (1.0 - smoothstep(column.x + column.y - 1.0, column.x + column.y, p.y));
    a *= smoothstep(0.0, 1.2, min(p.x - area.x, area.x + area.z - p.x));
    if (p.x > roof.x && p.x < roof.z && p.z > roof.y && p.z < roof.w) a *= smoothstep(roofY, roofY + 0.3, p.y);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = max(1.5, size * scale / -mv.z);
    gl_Position = projectionMatrix * mv;
    vAlpha = a * opacity * (0.5 + 0.5 * phase);
  }
`,jr=`
  uniform sampler2D map;
  varying float vAlpha;
  void main() {
    float a = texture2D(map, gl_PointCoord).a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(0.93, 0.96, 1.0, a);
  }
`;function Yr(o,t){let e=o.x1-o.x0,s=o.z1-o.z0,i=o.y1-o.y0,n=Math.round(Math.min(4200,Math.max(1500,e*s*i*1.25))),r=new Float32Array(n*3),a=new Float32Array(n),c=new Float32Array(n),u=new Float32Array(n);for(let m=0;m<n;m++){r[m*3]=o.x0+t()*e,r[m*3+1]=o.y0+t()*i,r[m*3+2]=o.z0+t()*s;let y=t();c[m]=y<.72?.028+t()*.018:y<.95?.05+t()*.02:.08+t()*.04,a[m]=(.35+t()*.35)*(c[m]>.07?.7:1),u[m]=t()}let h=new Ot().setAttribute("position",new Bt(r,3)).setAttribute("speed",new Bt(a,1)).setAttribute("size",new Bt(c,1)).setAttribute("phase",new Bt(u,1)),p={map:{value:bs()},time:{value:0},scale:{value:800},opacity:{value:0},wind:{value:.12},sway:{value:1},roofY:{value:3},area:{value:new xe(o.x0,o.z0,e,s)},column:{value:new wt(o.y0,i)},roof:{value:new xe}},f=new vo(h,new Lt({uniforms:p,vertexShader:Xr,fragmentShader:jr,transparent:!0,depthWrite:!1}));return f.frustumCulled=!1,f.onBeforeRender=(m,y,R)=>{p.scale.value=Nn(m,R)},{points:f,uniforms:p}}var $r=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Zr=`
  uniform sampler2D map;
  uniform sampler2D alphaMap;
  uniform vec3 light;
  uniform vec3 glow;
  uniform float opacity;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(map, vUv).rgb * light + glow;
    gl_FragColor = vec4(c, texture2D(alphaMap, vUv).g * opacity);
  }
`;function Qr(o,t,e){let i=document.createElement("canvas");i.width=i.height=512;let n=i.getContext("2d");n.fillStyle="#ffffff",n.fillRect(0,0,512,512);for(let R=0;R<70;R++){let b=e()*512,x=e()*512,A=20+e()*70,S=n.createRadialGradient(b,x,0,b,x,A);S.addColorStop(0,`rgba(170,190,220,${.1+e()*.12})`),S.addColorStop(1,"rgba(170,190,220,0)"),n.fillStyle=S,n.fillRect(b-A,x-A,A*2,A*2)}let r=512/(2*o);for(let[R,b,x]of t){let A=256+R*r,S=512/2+b*r,M=x*r,V=n.createRadialGradient(A,S,0,A,S,M);V.addColorStop(0,"rgba(80,100,140,0.45)"),V.addColorStop(.55,"rgba(90,110,150,0.25)"),V.addColorStop(1,"rgba(90,110,150,0)"),n.fillStyle=V,n.fillRect(A-M,S-M,M*2,M*2)}let a=new te(i);a.colorSpace=Fe;let c=document.createElement("canvas");c.width=c.height=256;let u=c.getContext("2d"),h=u.createRadialGradient(128,128,20,128,128,128);h.addColorStop(0,"#ffffff"),h.addColorStop(.6,"#ffffff"),h.addColorStop(1,"#000000"),u.fillStyle=h,u.fillRect(0,0,256,256);let p=new te(c),f={map:{value:a},alphaMap:{value:p},opacity:{value:0},light:{value:new L(1,1,1)},glow:{value:Kr("#2a3a5c",.9)}},m=new Lt({uniforms:f,vertexShader:$r,fragmentShader:Zr,transparent:!0,depthWrite:!1}),y=new z(new Xo(o,64),m);return y.rotation.x=-Math.PI/2,{mesh:y,uniforms:f,albedo:new W("#e3eaf5")}}function Kr(o,t=1){let e=new W(o).multiplyScalar(t);return new L(e.r,e.g,e.b)}var Jr=`
  attribute vec3 color;
  attribute vec3 glow;
  attribute vec4 grow; // xyz: the foot it grows from; w: its delay
  uniform float growth;
  uniform float rising;
  uniform float still;
  varying vec3 vColor;
  varying vec3 vGlow;
  varying vec3 vNormal;
  float ease(float x) { float t = clamp(x, 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
  float backOut(float x) { float t = clamp(x, 0.0, 1.0) - 1.0; return 1.0 + t * t * (2.6 * t + 1.6); }
  void main() {
    float k = (growth * 1.8 - grow.w) / 0.8;
    float e = rising > 0.5 ? (still > 0.5 ? ease(k) : backOut(k)) : ease(growth * 1.8 - grow.w * 0.3);
    vec3 p = grow.xyz + (position - grow.xyz) * max(0.001, e);
    vColor = color;
    vGlow = glow;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,ta=`
  uniform vec3 moonDir;
  uniform vec3 moonColor;
  uniform vec3 sky;
  uniform vec3 earth;
  varying vec3 vColor;
  varying vec3 vGlow;
  varying vec3 vNormal;
  void main() {
    vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
    vec3 light = moonColor * max(dot(n, moonDir), 0.0) + mix(earth, sky, 0.5 * n.y + 0.5);
    gl_FragColor = vec4(vColor * light * 0.31830989 + vGlow, 1.0);
  }
`;function Dn(o){return new Lt({uniforms:{...o,growth:{value:1},rising:{value:1},still:{value:1}},vertexShader:Jr,fragmentShader:ta,side:Ke})}function ni(o,{foot:t=o.position,delay:e=0,flat:s=!1,local:i=!1,skip:n=[]}={}){o.updateMatrixWorld(!0);let r=i?o.matrixWorld.clone().invert():o.parent?o.parent.matrixWorld.clone().invert():new Me,a=[t.x,t.y,t.z,e],c=(p,f)=>{let m=new Float32Array(p*f.length);for(let y=0;y<m.length;y++)m[y]=f[y%f.length];return m},u=[],h=p=>{if(!n.includes(p)){if(p.isMesh){let f=p.geometry.index?p.geometry.toNonIndexed():p.geometry.clone();for(let b of Object.keys(f.attributes))["position","normal","color"].includes(b)||f.deleteAttribute(b);f.applyMatrix4(new Me().multiplyMatrices(r,p.matrixWorld)),(s||!f.attributes.normal)&&f.computeVertexNormals();let m=f.attributes.position.count,y=p.material;f.attributes.color||f.setAttribute("color",new Bt(c(m,y.color.clone().multiplyScalar(1-(y.metalness||0)*.55).toArray()),3));let R=y.emissive?y.emissive.clone().multiplyScalar(y.emissiveIntensity??1):new W(0);f.setAttribute("glow",new Bt(c(m,R.toArray()),3)),f.setAttribute("grow",new Bt(c(m,a),4)),u.push(f)}for(let f of p.children)h(f)}};return h(o),u}function ii(o,t,e=[]){let s=ni(o,{local:!0,skip:e}),i=[],n=r=>{if(!e.includes(r)){r.isMesh&&i.push(r);for(let a of r.children)n(a)}};n(o);for(let r of i)r.parent.remove(r);s.length&&o.add(new z(ws(s),t))}var ea=`
  attribute float phase;
  uniform float time;
  uniform float scale;
  uniform float opacity;
  varying float vAlpha;
  void main() {
    float tw = sin(time * (0.6 + phase * 1.8) + phase * 60.0);
    vAlpha = pow(max(0.0, tw), 14.0) * opacity;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = max(1.0, 0.06 * scale / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`,oa=`
  uniform sampler2D map;
  varying float vAlpha;
  void main() {
    float a = texture2D(map, gl_PointCoord).a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vec3(1.7, 1.85, 2.2) * a, 1.0);
  }
`;function sa(o,t){let e=o.length/3,s=new Ot().setAttribute("position",new _t(o,3)).setAttribute("phase",new Bt(Float32Array.from({length:e},()=>t()),1)),i={map:{value:bs()},time:{value:0},scale:{value:800},opacity:{value:0}},n=new vo(s,new Lt({uniforms:i,vertexShader:ea,fragmentShader:oa,transparent:!0,depthWrite:!1,blending:de}));return n.frustumCulled=!1,n.onBeforeRender=(r,a,c)=>{i.scale.value=Nn(r,c)},{mesh:n,uniforms:i}}var ia={base:"#143524",tip:"#f2f6fb"},na=new et({roughness:.95});function Un(o,t){let e=new W(t),s=o.attributes.position.count,i=new Float32Array(s*3);for(let n=0;n<s;n++)i[n*3]=e.r,i[n*3+1]=e.g,i[n*3+2]=e.b;return o.setAttribute("color",new Bt(i,3)),o}function ra(o,t,e){let s=o*(.27+e()*.07),i=o*.12,n=i*.8,r=o-n,a=Math.min(5,3+Math.round(o)),c=[Un(N(s*.08,s*.11,i+.05,null,7).geometry,"#3b2a1d")],u=new ct(1,12,5,0,je,0,Math.PI/2);u.scale(s*.95,.09,s*.95),c.push(Un(u,"#eef3fa"));let h=R=>s*Math.max(0,1-(R-n)/r),p=r/a*1.7,f=[];for(let R=0;R<a;R++){let b=n+(r-p*.55)*(R/Math.max(1,a-1)),x=Math.min(o,b+p),A=h(b)*1.1,S=Math.max(.01,h(x)*.3);f.push({yb:b,yt:x,rb:A,rt:S});let M=oi(A,S,x-b,.06*o*.35,ia,e);M.rotateY(e()*je),M.translate(0,(b+x)/2,0),c.push(M)}return{mesh:new z(ws(c),t),outer:R=>f.reduce((b,x)=>R<x.yb||R>x.yt?b:Math.max(b,x.rb+(x.rt-x.rb)*((R-x.yb)/(x.yt-x.yb))),0),y0:n,span:r}}function aa(){let o=new F,t=new et({color:"#f4f7fc",roughness:.9,emissive:"#22304c",emissiveIntensity:.35}),e=g("#15161a",{rough:.6}),s=[[.3,.26],[.22,.68],[.155,.99]];for(let[h,p]of s){let f=new z(new ct(h,20,14),t);f.position.y=p,f.scale.y=.94,o.add(f)}for(let h of[-.05,.05])o.add(v(new z(new ct(.018,8,6),e),h,1.03,.14));for(let h of[.6,.7,.8])o.add(v(new z(new ct(.02,8,6),e),0,h,.215-Math.abs(h-.68)*.25));let i=new z(new bo(.025,.14,10),g("#ec7a1c",{rough:.5}));i.rotation.x=Math.PI/2,i.position.set(0,.99,.2),o.add(i);let n=g("#4a3322",{rough:.9});for(let h of[-1,1]){let p=new z(new Ht(.012,.016,.42,6),n);p.position.set(h*.34,.78,0),p.rotation.z=h*-1.05,o.add(p);let f=new z(new Ht(.008,.01,.12,5),n);f.position.set(h*.5,.92,0),f.rotation.z=h*-.3,o.add(f)}let r=g("#1b1d24",{rough:.7});o.add(v(N(.13,.13,.015,r,20),0,1.11,0)),o.add(v(N(.085,.09,.16,r,20),0,1.12,0)),o.add(v(N(.091,.091,.03,g("#b3202c",{rough:.6}),20),0,1.13,0));let a=g("#c8102e",{rough:.95}),c=new z(new fe(.15,.035,8,20),a);c.rotation.x=Math.PI/2,c.position.y=.86,o.add(c);let u=new z(new rt(.07,.24,.025),a);return u.position.set(.09,.74,.17),u.rotation.z=.25,o.add(u),o}function la(o){let t=new F,e=g("#7a5534",{rough:.9}),s=g("#c9a77d",{rough:.9}),i=g("#2b1d14",{rough:.8}),n=new z(new qo(.13,.36,4,10),e);n.rotation.x=Math.PI/2,n.position.y=.5,t.add(n);let r=new z(new Ht(.06,.08,.3,8),e);r.position.set(0,.68,.27),r.rotation.x=.6,t.add(r);let a=new z(new qo(.065,.12,4,8),e);a.rotation.x=Math.PI/2-.25,a.position.set(0,.82,.38),t.add(a);let c=new z(new ct(.05,8,6),s);c.position.set(0,.79,.47),t.add(c);let u=o?new et({color:"#ff2a2a",emissive:"#ff1a1a",emissiveIntensity:3.2,roughness:.3}):i;t.add(v(new z(new ct(o?.034:.022,10,8),u),0,.8,.52));let h=g("#d8c19a",{rough:.7});for(let m of[-1,1]){let y=new z(new Ht(.008,.012,.2,5),h);y.position.set(m*.06,.95,.33),y.rotation.z=m*-.5,y.rotation.x=-.3,t.add(y);let R=new z(new Ht(.006,.009,.09,5),h);R.position.set(m*.1,.99,.37),R.rotation.z=m*.2,R.rotation.x=.5,t.add(R);let b=new z(new bo(.025,.07,6),e);b.position.set(m*.07,.88,.32),b.rotation.z=m*-1.2,t.add(b)}t.add(v(new z(new ct(.04,8,6),s),0,.55,-.31));let p=new z(new fe(.135,.018,6,16),g("#b3202c",{rough:.5}));p.position.set(0,.5,.12),t.add(p),t.add(v(new z(new ct(.03,8,6),g("#e0b64a",{rough:.3,metal:.8})),0,.36,.14));let f=[];for(let[m,y,R]of[[-.07,.2,1],[.07,.2,1],[-.07,-.2,0],[.07,-.2,0]]){let b=new F;b.position.set(m,.45,y);let x=new z(new Ht(.022,.018,.36,6),e);x.position.y=-.18;let A=new z(new Ht(.022,.024,.04,6),i);A.position.y=-.37,b.add(x,A),b.userData.front=R,f.push(b),t.add(b)}return t.userData.legs=f,t}function ca(o){let t=new F,e=new F;t.add(e);let s=new et({color:"#b5121b",roughness:.4,metalness:.15}),i=new et({color:"#e2b552",roughness:.25,metalness:.85,emissive:"#5a3a00",emissiveIntensity:.4}),n=.62,r=new Yo;r.moveTo(-.6,0),r.lineTo(-.62,.6),r.quadraticCurveTo(-.6,.66,-.5,.62),r.lineTo(-.34,.34),r.lineTo(.3,.32),r.quadraticCurveTo(.6,.36,.62,.52),r.quadraticCurveTo(.7,.36,.5,.12),r.quadraticCurveTo(.42,0,.3,0),r.lineTo(-.6,0);let a=new $o(r,{depth:n,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:10});a.rotateY(-Math.PI/2),a.translate(n/2,.12,0),e.add(new z(a,s));for(let S of[-1,1]){let M=new z(new rt(.02,.035,.86),i);M.position.set(S*(n/2+.02),.3,0),e.add(M)}for(let S of[-1,1]){let M=S*(n/2-.04),V=new jo([new L(M,.02,-.72),new L(M,-.04,-.5),new L(M,-.04,.45),new L(M,.02,.72),new L(M,.18,.82),new L(M,.26,.72)]);e.add(new z(new Qo(V,40,.018,6),i));for(let j of[-.4,.3])e.add(v(new z(new Ht(.012,.012,.16,6),i),M,.04,j))}let c=new F;c.position.set(0,.34,-.3);let u=g("#c8141e",{rough:.7}),h=g("#f3f1ec",{rough:.95}),p=g("#f0bfa0",{rough:.8}),f=new z(new ct(.2,16,12),u);f.scale.set(1,1.15,.95),f.position.y=.2,c.add(f),c.add(v(N(.2,.2,.05,g("#17181c",{rough:.5}),16),0,.14,0)),c.add(v(new z(new rt(.06,.045,.02),i),0,.165,.2)),c.add(v(new z(new ct(.1,14,10),p),0,.5,.02));let m=new z(new bo(.1,.2,12),h);m.rotation.x=Math.PI,m.position.set(0,.4,.07),c.add(m),c.add(v(new z(new ct(.022,8,6),g("#e7928a",{rough:.6})),0,.5,.115));let y=new z(new fe(.095,.03,8,18),h);y.rotation.x=Math.PI/2,y.position.y=.58,c.add(y);let R=new z(new bo(.095,.24,14),u);R.position.set(0,.68,-.03),R.rotation.x=-.45,c.add(R),c.add(v(new z(new ct(.035,10,8),h),0,.76,-.12));for(let S of[-1,1]){let M=new z(new qo(.05,.2,4,8),u);M.position.set(S*.17,.26,.12),M.rotation.x=1.1,c.add(M),c.add(v(new z(new ct(.045,8,6),g("#202227",{rough:.7})),S*.15,.2,.25))}e.add(c);let b=new z(new ct(.22,14,10),g("#7a4f2c",{rough:.95}));b.scale.set(1,1.1,.9),b.position.set(0,.52,-.52),e.add(b);for(let[S,M]of[[-.1,"#2e7d4f"],[.1,"#2e4fa8"]]){let V=new z(new rt(.12,.12,.12),g(M,{rough:.6}));V.position.set(S,.74,-.5),V.rotation.y=S*4,e.add(V)}let x=[];for(let S=0;S<2;S++)for(let M of[-1,1]){let V=la(S===1&&M===-1);V.position.set(M*.24,-.08,1.35+S*.95),V.userData.phase=S*1.3+(M>0?.5:0),x.push(V),t.add(V)}let A=[];for(let S of[-1,1])A.push(S*.15,.55,-.05,S*.24,.43,1.45),A.push(S*.24,.43,1.45,S*.24,.43,2.4);t.add(new to(new Ot().setAttribute("position",new _t(A,3)),new Je({color:"#d8b04a"}))),ii(e,o);for(let S of x){for(let M of S.userData.legs)ii(M,o);ii(S,o,S.userData.legs)}return{team:t,deer:x}}var On=["#ff3b3b","#ffb21f","#2fd85c","#3b82ff","#ff4fd2","#fff1c9"],ha=["#ffd47a","#ffe7b3","#ffc35a"],da=`
  attribute vec3 color;
  attribute float phase;
  uniform float time;
  uniform float level;
  uniform float still;
  uniform float size;
  uniform float scale;
  varying vec3 vColor;
  void main() {
    float tw = still > 0.5 ? 1.0 : 0.55 + 0.45 * sin(time * (0.8 + phase) + phase * 30.0);
    vColor = color * level * tw;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * scale / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,ua=`
  uniform sampler2D map;
  varying vec3 vColor;
  void main() {
    float a = texture2D(map, gl_PointCoord).a;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a);
  }
`,fa=()=>({map:{value:bs()},time:{value:0},level:{value:0},still:{value:0},scale:{value:400}});function Fn(o,t,e,s,i){let n=o.length/3,r=new Float32Array(n*3),a=new W;for(let h=0;h<n;h++)a.set(t[h%t.length]).toArray(r,h*3);let c=new Ot().setAttribute("position",new _t(o,3)).setAttribute("color",new Bt(r,3)).setAttribute("phase",new Bt(Float32Array.from({length:n},()=>i()),1)),u=new vo(c,new Lt({uniforms:{...s,size:{value:e}},vertexShader:da,fragmentShader:ua,transparent:!0,depthWrite:!1,blending:de}));return u.visible=!1,u.frustumCulled=!1,u.onBeforeRender=h=>{h.getDrawingBufferSize(vs),s.scale.value=vs.y/2},{pts:u}}var pa=new ct(1,9,6);function ma(o,t,e){let s=[];for(let r of o)for(let a=r.a+.03;a<r.b-.02;a+=.075){let c=.075+e()*.03,u=.12+e()*.025,h=.028+e()*.022,p=(e()-.5)*.02;s.push(r.axis==="x"?[a,r.c+p,c,h,u,r.y]:[r.c+p,a,u,h,c,r.y])}if(!s.length)return null;let i=new wo(pa,t,s.length),n=new Me;return s.forEach(([r,a,c,u,h],p)=>i.setMatrixAt(p,n.makeScale(c,u,h).setPosition(r,0,a))),i.position.y=s[0][5]+.005,i.castShadow=!1,i.receiveShadow=!0,i.visible=!1,i}function Vn(o,t,e,{azimuth:s=()=>t.camera.azimuth}={}){let i=new F;i.visible=!1,o.add(i);let n=Re(1225),{minX:r,minZ:a,maxX:c,maxZ:u}=t.bounds,h=(r+c)/2,p=(a+u)/2,f=Math.max(c-r,u-a),m=f*.75+3.5,y=-.3,R=null,b=null;o.traverse(B=>{B.isDirectionalLight&&!R&&(R=B),B.isHemisphereLight&&!b&&(b=B)});let x={moonDir:{value:new L(0,1,0)},moonColor:{value:new L},sky:{value:new L},earth:{value:new L}},A=Dn(x),S=Dn(x),M=(c-r)/2+.35,V=(u-a)/2+.35,j=B=>Math.min(M/Math.max(.001,Math.abs(Math.cos(B))),V/Math.max(.001,Math.abs(Math.sin(B)))),d=ot.degToRad(t.camera.azimuth),H=B=>Math.cos(B)*Math.sin(d)+Math.sin(B)*Math.cos(d),k=[],P=[],D=[],tt=aa();{let B=Math.atan2(Math.cos(d),Math.sin(d))+.62,Y=j(B)+.9;tt.position.set(h+Math.cos(B)*Y,y,p+Math.sin(B)*Y),tt.rotation.y=d-.35,k.push(...ni(tt,{delay:.25})),D.push([tt.position.x-h,tt.position.z-p,.55])}let ft=[],lt=fa(),le=[],K=Math.round(Math.min(22,Math.max(12,f*1.5)));for(let B=0;B<K;B++){let Y=B/K*je+(n()-.5)*(je/K)*.8,X=H(Y),U=1.1+n()*1.3,O=.7+n()*1.9;X>.55&&(U*=.55,O+=1.2);let it=j(Y)+O+U*.25,Dt=h+Math.cos(Y)*it,Xt=p+Math.sin(Y)*it;if(it>m*.86||Math.hypot(Dt-tt.position.x,Xt-tt.position.z)<.9||le.some(bt=>Math.hypot(bt.x-Dt,bt.z-Xt)<.75))continue;let ie=ra(U,na,n),pt=.1+n()*.8;ie.mesh.position.set(Dt,y,Xt),k.push(...ni(ie.mesh,{delay:pt,flat:!0})),D.push([Dt-h,Xt-p,U*.42]),le.push({x:Dt,z:Xt,tree:ie,h:U,facing:X,delay:pt})}let q=new F;i.add(q);let st=Qr(m,D,n);st.mesh.position.set(h,y,p),q.add(st.mesh),q.add(new z(ws(k),A));for(let B of k)B.dispose();let J=le.filter(B=>B.h>1.4&&B.facing<.3),ee=Math.min(4,J.length);for(let B=0;B<ee;B++){let{x:Y,z:X,tree:U,h:O,delay:it}=J[Math.floor((B+.5)*J.length/ee)],Dt=[],Xt=3+Math.round(O*1.5),ie=Math.round(30+O*22);for(let ne=0;ne<ie;ne++){let uo=(ne+.5)/ie,fo=U.y0+.05+uo*U.span*.9,po=uo*Xt*je,mo=U.outer(fo)*1.02+.03;Dt.push(Math.cos(po)*mo,fo,Math.sin(po)*mo)}let pt=Fn(Dt,B%2?On:ha,.17,lt,n),bt=new F;bt.position.set(Y,y,X),bt.add(pt.pts),q.add(bt),P.push({obj:bt,delay:it}),ft.push(pt)}let Et=[];for(let B=0;B<520;B++){let Y=n()*je,X=j(Y)+.15+Math.sqrt(n())*(m*.78-j(Y));Et.push(h+Math.cos(Y)*X,y+.02,p+Math.sin(Y)*X)}let xt=sa(Et,n);q.add(xt.mesh);let He=3.5,Ft=Yr({x0:r-He,x1:c+He,z0:a-He,z1:u+He,y0:y,y1:7},n);i.add(Ft.points);let Uo=new et({color:"#f2f6fc",roughness:.92,emissive:"#26344f",emissiveIntensity:.45}),Ye=[];for(let{house:B}of e)for(let{parent:Y,points:X,snow:U}of B.decor||[]){let O=ma(U||[],Uo,n);if(O&&(Y.add(O),Ye.push(O)),!X.length)continue;let it=Fn(X,On,.2,lt,n);Y.add(it.pts),ft.push(it)}let vt=new F;i.add(vt);let{team:Mt,deer:Oo}=ca(S);Mt.visible=!1,Mt.scale.setScalar(1.1),vt.add(Mt);let It=220,Ce=new Float32Array(It*3),T=new Float32Array(It*3),yt=new Float32Array(It*3),be=new Float32Array(It),Zt=new Ot().setAttribute("position",new Bt(Ce,3)).setAttribute("color",new Bt(T,3)),Tt=new vo(Zt,new ki({size:.18,map:bs(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:de}));Tt.frustumCulled=!1,Tt.visible=!1,vt.add(Tt);let Oe=["#ffd66b","#fff2c4","#ffb84a","#d9ecff"].map(B=>new W(B)),Ae=0,oe=!1,ht=null,ze=6,ye=new L,co=new L;function Fo(){let B=ot.degToRad(s()),Y=new L(Math.cos(B),0,-Math.sin(B)),X=new L(-Math.sin(B),0,-Math.cos(B)),U=n()<.5?1:-1,O=f*.7+5,it=new L(h,0,p).addScaledVector(X,.6+n()*1.2);ht={from:it.clone().addScaledVector(Y,-O*U),to:it.clone().addScaledVector(Y,O*U),height:ce.wallHeight+1.2+n()*.6,t:0,duration:(Lo()?13:9)+f*.25},Mt.visible=!0,Tt.visible=!0}function Qt(B,Y){return Y.lerpVectors(ht.from,ht.to,B),Y.y=ht.height+1.1*(1-Math.sin(Math.PI*B))+.12*Math.sin(B*je*3),Y}function ho(B){if(ht||(kt&&(ze-=B),ze<=0&&kt&&Fo()),ht){ht.t+=B;let X=ht.t/ht.duration;if(X>=1)ht=null,Mt.visible=!1,ze=50+n()*70;else{Qt(X,Mt.position),Qt(Math.min(1,X+.01),co),Mt.lookAt(co.add(vt.position));for(let U of Oo){let O=ht.t*9+U.userData.phase;U.position.y=-.08+Math.sin(O)*.04;for(let it of U.userData.legs)it.rotation.x=(it.userData.front?1:-1)*(.25+.55*Math.sin(O))}for(Ae-=B;Ae<=0;){Ae+=1/45;let U=-1;for(let O=0;O<It;O++)if(be[O]<=0){U=O;break}if(U<0)break;Mt.updateMatrix(),ye.set((n()-.5)*.5,-.02,-.5-n()*.2).applyMatrix4(Mt.matrix),Ce[U*3]=ye.x,Ce[U*3+1]=ye.y,Ce[U*3+2]=ye.z,yt[U*3]=(n()-.5)*.25,yt[U*3+1]=-.15-n()*.25,yt[U*3+2]=(n()-.5)*.25,be[U]=1,oe=!0}}}if(!oe)return;let Y=!1;for(let X=0;X<It;X++){if(be[X]<=0){T[X*3]=T[X*3+1]=T[X*3+2]=0;continue}Y=!0,be[X]-=B/1.8;for(let it=0;it<3;it++)Ce[X*3+it]+=yt[X*3+it]*B;let U=Oe[X%Oe.length],O=Math.max(0,be[X])**1.5*(.7+.6*Math.sin(se*20+X))*1.8;T[X*3]=U.r*O,T[X*3+1]=U.g*O,T[X*3+2]=U.b*O}oe=Y,Tt.visible=Y||!!ht,Zt.attributes.position.needsUpdate=!0,Zt.attributes.color.needsUpdate=!0}let kt=!1,Rt=0,Pt=0,se=0,ce=t.levels[0],Nt=new W;function No(){R&&(x.moonDir.value.subVectors(R.position,R.target.position).normalize(),Nt.copy(R.color).multiplyScalar(R.intensity),x.moonColor.value.set(Nt.r,Nt.g,Nt.b)),b&&(Nt.copy(b.color).multiplyScalar(b.intensity),x.sky.value.set(Nt.r,Nt.g,Nt.b),Nt.copy(b.groundColor).multiplyScalar(b.intensity),x.earth.value.set(Nt.r,Nt.g,Nt.b));let B=Math.max(0,x.moonDir.value.y),Y=x.moonColor.value,X=x.sky.value,{r:U,g:O,b:it}=st.albedo;st.uniforms.light.value.set(U*(Y.x*B+X.x)/Math.PI,O*(Y.y*B+X.y)/Math.PI,it*(Y.z*B+X.z)/Math.PI)}function $e(){ht||(vt.position.y=ce.elevation),Ft.uniforms.column.value.set(y,ce.elevation+7-y);let B=t.bounds;Ft.uniforms.roof.value.set(B.minX-.1,B.minZ-.1,B.maxX+.1,B.maxZ+.1),Ft.uniforms.roofY.value=ce.elevation+ce.wallHeight}return{get on(){return kt},get animating(){return kt||Rt>.001||Pt>.001||!!ht},set(B){kt=!!B,kt&&(i.visible=!0,ze=Math.min(ze,6))},setLevel(B){ce=B,$e()},santa(){kt&&!ht&&Fo()},update(B){let Y=kt?1:0;if(Rt===Y&&Pt===Y&&!kt&&!ht)return;Rt+=(Y-Rt)*(1-Math.exp(-B*3)),Math.abs(Y-Rt)<.002&&(Rt=Y),Pt=kt?Math.min(1,Pt+B/2.2):Math.max(0,Pt-B/1.2),se+=B,i.visible=Rt>.001||Pt>.001;let X=Lo();No(),st.uniforms.opacity.value=Rt,Ft.uniforms.time.value=se,Ft.uniforms.opacity.value=.9*Rt,Ft.uniforms.wind.value=X?0:.12,Ft.uniforms.sway.value=X?0:1,X&&(Ft.uniforms.time.value=se*.6),xt.uniforms.time.value=X?se*.3:se,xt.uniforms.opacity.value=Rt;let U=A.uniforms;U.growth.value=Pt,U.rising.value=kt?1:0,U.still.value=X?1:0;for(let{obj:O,delay:it}of P){let Dt=(Pt*1.8-it)/.8,Xt=kt?X?si(Dt):qr(Dt):si(Pt*1.8-it*.3);O.visible=Xt>.001,O.scale.setScalar(Math.max(.001,Xt))}for(let O of Ye)O.visible=Pt>.001,O.scale.y=Math.max(.001,si(Pt*1.5));lt.time.value=se,lt.level.value=3*Rt,lt.still.value=X?1:0;for(let O of ft)O.pts.visible=Rt>.01;vt.position.y+=(ce.elevation-vt.position.y)*(1-Math.exp(-B*2.5)),ho(B),!kt&&Rt===0&&ht&&(ht=null,Mt.visible=!1)},dispose(){o.remove(i);for(let B of ft)B.pts.parent?.remove(B.pts);for(let B of Ye)B.parent?.remove(B)}}}var Ue=.17,ga=.38,ys=.24,Wn=.55,wa=.32,ri={cleaning:"#4fa8ff",returning:"#4fa8ff",paused:"#ffb21f",idle:"#9aa3b5",docked:"#3ce872",charging:"#3ce872",error:"#ff3b4a",offline:"#5b6170"},Es=class{constructor(t){this.points=t.length?t:[[0,0]],this.cum=[0];for(let e=1;e<this.points.length;e++){let[s,i]=this.points[e-1],[n,r]=this.points[e];this.cum.push(this.cum[e-1]+Math.hypot(n-s,r-i))}this.length=this.cum[this.cum.length-1]}along(t){let e=this.points;if(e.length<2)return{x:e[0][0],z:e[0][1],heading:0};let s=Math.min(Math.max(0,t),this.length),i=1;for(;i<e.length-1&&this.cum[i]<s;)i++;let n=this.cum[i]-this.cum[i-1]||1,r=(s-this.cum[i-1])/n,[a,c]=e[i-1],[u,h]=e[i];return{x:a+(u-a)*r,z:c+(h-c)*r,heading:Math.atan2(u-a,h-c)}}},ai=(o,[t,e])=>t>o.x-.001&&t<o.x+o.w+.001&&e>o.z-.001&&e<o.z+o.d+.001;function va(o,t){let e=o.rooms.filter(i=>i.level===t),s=[];for(let i of o.openings){if(i.level!==t||i.type==="window")continue;let n=[(i.from[0]+i.to[0])/2,(i.from[1]+i.to[1])/2],a=i.from[1]===i.to[1]?[0,.32]:[.32,0],c=[n[0]-a[0],n[1]-a[1]],u=[n[0]+a[0],n[1]+a[1]],h=e.find(f=>ai(f,c)),p=e.find(f=>ai(f,u));h&&p&&h!==p&&s.push({a:h.id,b:p.id,pa:c,pb:u})}return s}function qn(o,t,e){if(t===e)return[];let s=new Map([[t,null]]),i=[t];for(;i.length;){let r=i.shift();if(r===e)break;for(let a of o)for(let[c,u,h,p]of[[a.a,a.b,a.pa,a.pb],[a.b,a.a,a.pb,a.pa]])c===r&&!s.has(u)&&(s.set(u,{room:r,through:[h,p]}),i.push(u))}if(!s.has(e))return[];let n=[];for(let r=e;s.get(r);r=s.get(r).room)n.unshift(...s.get(r).through);return n}function ba(o,t){let e=o.x+ys,s=o.x+o.w-ys,i=o.z+ys,n=o.z+o.d-ys;if(s<=e||n<=i)return[[(o.x+o.x+o.w)/2,(o.z+o.z+o.d)/2]];let r=o.w>=o.d,a=r?[i,n]:[e,s],c=r?[e,s]:[i,n],u=Math.max(1,Math.round((a[1]-a[0])/ga)),h=Math.abs((r?t[1]:t[0])-a[1])<Math.abs((r?t[1]:t[0])-a[0]),p=Math.abs((r?t[0]:t[1])-c[1])<Math.abs((r?t[0]:t[1])-c[0]),f=[];for(let m=0;m<=u;m++){let y=a[0]+(a[1]-a[0])*(h?u-m:m)/u,R=m%2===0!==p,[b,x]=R?[c[0],c[1]]:[c[1],c[0]];r?f.push([b,y],[x,y]):f.push([y,b],[y,x])}return f}var xs=class{constructor(t,e,{onReturnTime:s}={}){this.cfg=t,this.id=t.id,this.config=e,this.onReturnTime=s,this.ways=va(e,t.level),this.roomOf=A=>e.rooms.find(S=>S.level===t.level&&ai(S,A))?.id,this.group=new F;let[i,n]=t.mount.pos,r=ot.degToRad(t.mount.rot),a=[Math.sin(r),Math.cos(r)];this.dockAt=[i+a[0]*.3,n+a[1]*.3],this.dockHeading=r,this.dock=new F,this.dock.position.set(i,0,n),this.dock.rotation.y=r;let c=g("#eef0f3",{rough:.35}),u=g("#1a1d24",{rough:.5});this.dock.add(v(_(.34,.012,.34,u,{r:.01}),0,0,.17)),this.dock.add(v(_(.32,.3,.13,c,{r:.03}),0,0,.065)),this.dockLed=new et({color:"#202228",emissive:"#000000",roughness:.4}),this.dock.add(v(new z(new rt(.09,.012,.004),this.dockLed),0,.24,.132)),this.group.add(this.dock),this.robot=new F;let h=N(Ue,Ue,.085,g("#f2f3f5",{rough:.3}),40);h.position.y=.012;let p=N(Ue*.94,Ue*.94,.006,g("#d9dce2",{rough:.25,metal:.1}),40);p.position.y=.097;let f=N(.045,.048,.03,g("#e9ebef",{rough:.3}),24);f.position.set(0,.1,.06);let m=new z(new Ht(Ue+.004,Ue+.004,.05,32,1,!0,-Math.PI/2.6,Math.PI/1.3),u);m.position.y=.045,this.ledMat=new et({color:"#202228",emissive:"#000000",roughness:.4});let y=new z(new fe(.03,.004,6,24),this.ledMat);y.rotation.x=Math.PI/2,y.position.set(0,.104,-.05),this.mop=new z(new Ht(Ue*.8,Ue*.8,.008,28),g("#5aa8ff",{rough:.9})),this.mop.position.set(0,.006,-.06),this.brush=new F,this.brush.position.set(.11,.008,.1);for(let A=0;A<3;A++){let S=v(_(.08,.003,.006,u,{r:0}),.04,0,0),M=new F;M.rotation.y=A*Math.PI*2/3,M.add(S),this.brush.add(M)}this.robot.add(h,p,f,m,y,this.mop,this.brush),this.robot.traverse(A=>{A.isMesh&&(A.castShadow=!0,A.receiveShadow=!0)}),this.ping=new z(new Zo(.2,.23,40),new dt({color:"#7fc4ff",transparent:!0,opacity:0,depthWrite:!1})),this.ping.rotation.x=-Math.PI/2,this.ping.position.y=.02,this.robot.add(this.ping);let R=document.createElement("canvas");R.width=R.height=64;let b=R.getContext("2d"),x=b.createRadialGradient(32,32,8,32,32,32);x.addColorStop(0,"rgba(255,255,255,0.9)"),x.addColorStop(1,"rgba(255,255,255,0)"),b.fillStyle=x,b.fillRect(0,0,64,64),this.glow=new z(new ke(.75,.75),new dt({map:new te(R),color:"#4fa8ff",transparent:!0,opacity:0,depthWrite:!1,blending:de})),this.glow.rotation.x=-Math.PI/2,this.glow.position.y=.004,this.robot.add(this.glow),this.robot.scale.setScalar(1.35),this.group.add(this.robot),this.hit=new z(new Ht(.32,.32,.3,12),new dt),this.hit.position.y=.15,this.hit.visible=!1,this.hit.userData={kind:"vacuum",id:t.id},this.robot.add(this.hit),this.state={status:"docked",job:null,mop:"off"},this.pose={x:this.dockAt[0],z:this.dockAt[1],heading:this.dockHeading},this.shown={...this.pose},this.cleanPath=null,this.cleanKey="",this.homePath=null,this.homeKey="",this.pingT=0,this.time=0,this.hoverGoal=0,this.place(!0)}anchor(t){return t.set(0,.35,0).applyMatrix4(this.robot.matrixWorld)}get where(){return[this.shown.x,this.shown.z]}planClean(t){let e=t.join(",");if(this.cleanPath&&this.cleanKey===e)return this.cleanPath;let s=[this.dockAt],i=this.dockAt,n=this.roomOf(i)||this.cfg.room;for(let r of t){let a=this.config.rooms.find(u=>u.id===r);if(!a)continue;s.push(...qn(this.ways,n,r));let c=ba(a,s[s.length-1]);s.push(...c),i=c[c.length-1],n=r}return this.cleanPath=new Es(s),this.cleanKey=e,this.cleanPath}planHome(t){let e=`${t[0].toFixed(2)},${t[1].toFixed(2)}`;if(this.homePath&&this.homeKey===e)return this.homePath;let s=this.roomOf(t)||this.cfg.room,i=this.roomOf(this.dockAt)||this.cfg.room;return this.homePath=new Es([t,...qn(this.ways,s,i),this.dockAt]),this.homeKey=e,this.onReturnTime?.(this.homePath.length/Wn),this.homePath}apply(t,{instant:e=!1}={}){this.state=t,this.demo=t.demo,this.mop.visible=t.mop&&t.mop!=="off";let s=t.online===!1?"offline":t.status,i=new W(ri[s]||ri.idle);this.ledMat.emissive.copy(i),this.ledMat.emissiveIntensity=s==="offline"?0:1.6,this.glow.material.color.copy(i),this.glow.material.opacity=s==="offline"?0:["cleaning","returning","error"].includes(s)?.55:.25,this.dockLed.emissive.set(t.status==="charging"?ri.charging:t.status==="docked"?"#3a8f5a":"#000000"),this.dockLed.emissiveIntensity=t.status==="charging"?2:1,this.place(e)}locate(){this.pingT=2.4}target(){let{status:t,job:e}=this.state;if(!e||t==="docked"||t==="charging")return{x:this.dockAt[0],z:this.dockAt[1],heading:this.dockHeading};let s=e.rooms?.length?e.rooms:[this.cfg.room],i=this.planClean(s),n=this.state.real?wa:i.length/Bn(this.config,s),r=e.since?(Date.now()-e.since)/1e3:0;if(e.phase==="return"&&t==="returning"){let u=this.state.real?e.from*n%Math.max(1,i.length):e.from*n,h=i.along(u);return this.planHome([h.x,h.z]).along(r*Wn)}let c=((e.done||0)+(t==="cleaning"?r:0))*n;return i.along(this.state.real?c%Math.max(1,i.length):c)}place(t){this.pose=this.target(),t&&(this.shown={...this.pose}),this.write()}get moving(){return this.state.status==="cleaning"||this.state.status==="returning"}get animating(){return this.state.status==="charging"||this.pingT>0}update(t){this.time+=t;let e=!1;this.moving&&(this.pose=this.target(),e=!0);let s=this.pose.x-this.shown.x,i=this.pose.z-this.shown.z;if(Math.abs(s)+Math.abs(i)>.001){let r=1-Math.exp(-t*6);this.shown.x+=s*r,this.shown.z+=i*r,e=!0}let n=this.pose.heading-this.shown.heading;return n=Math.atan2(Math.sin(n),Math.cos(n)),Math.abs(n)>.002&&(this.shown.heading+=n*(1-Math.exp(-t*8)),e=!0),this.pingT>0&&(this.pingT=Math.max(0,this.pingT-t),e=!0),this.write(),e}write(){this.robot.position.set(this.shown.x,0,this.shown.z),this.robot.rotation.y=this.shown.heading,this.brush.rotation.y=this.moving?this.time*14:this.brush.rotation.y,this.state.status==="charging"&&(this.dockLed.emissiveIntensity=1+Math.sin(this.time*2.4)*.9);let t=this.pingT>0?this.pingT%.8/.8:0;this.ping.material.opacity=this.pingT>0?(1-(1-t))*.8:0,this.ping.scale.setScalar(1+(1-t)*2.2)}};var Ms="#121317",ya="#5a4636",Xn={youtube:["#0f0f0f","#ff0033","#ffffff"],netflix:["#000000","#e50914","#b20710"],"prime video":["#0f171e","#00a8e1","#1a98ff"],"disney+":["#040714","#113ccf","#0bc5ea"],"apple tv":["#000000","#f5f5f7","#8a8a8f"],max:["#000824","#002be7","#8f6bff"],spotify:["#121212","#1db954","#1ed760"],"youtube music":["#030303","#ff0000","#ffffff"],twitch:["#0e0e10","#9146ff","#bf94ff"],plex:["#1f2326","#e5a00d","#ebaf00"],kodi:["#0f2537","#17b2e7","#ffffff"],kinopoisk:["#000000","#ff6600","#ffb300"],okko:["#0b0b1c","#5f2eea","#ff2d6f"],"vk video":["#0b0b0b","#0077ff","#ffffff"],"live tv":["#071224","#2f6dff","#ffb21f"]},Ea=["#ff0033","#e50914","#00a8e1","#1db954","#113ccf","#ffb21f"];function xa(o){if(!o)return null;let t=o.trim().toLowerCase();if(Xn[t])return Xn[t];if(/hdmi|antenna|input|tv\b/.test(t))return["#05070c","#3a4c6e","#8aa4d6"];let e=0;for(let i of t)e=e*31+i.charCodeAt(0)>>>0;return["#0c0d12",`#${new W().setHSL(e%360/360,.65,.5).getHexString()}`,"#ffffff"]}var Ts=class{constructor(t){this.cfg=t,this.id=t.id;let e=t.width,s=e*.5625;this.group=new F,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=ot.degToRad(t.rot||0);let i=new F,n;if(t.wall)n=1.25,i.add(v(_(e+.03,s+.03,.04,g(Ms,{rough:.4}),{r:.008}),0,n-s/2-.015,-.16));else{let a=e/.84;n=.72+s/2,i.add(v(_(a,.36,.4,g(ya,{rough:.6}),{r:.015}),0,.1,0),v(_(a-.06,.012,.01,g(Ms),{r:0}),0,.28,.2),v(_(e+.03,s+.03,.035,g(Ms,{rough:.4}),{r:.008}),0,.72-.015,-.15),v(_(.5,.07,.09,g("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05),v(_(.06,.26,.05,g(Ms),{r:.01}),0,.46,-.15))}i.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)}),this.group.add(i),this.canvas=document.createElement("canvas"),this.canvas.width=320,this.canvas.height=180,this.ctx=this.canvas.getContext("2d"),this.texture=new te(this.canvas),this.texture.colorSpace=Fe,this.screen=new et({color:"#05070c",roughness:.18,metalness:.1,emissive:"#ffffff",emissiveMap:this.texture,emissiveIntensity:0});let r=t.wall?-.138:-.13;this.panel=new z(new ke(e-.02,s-.02),this.screen),this.panel.position.set(0,n,r),this.group.add(this.panel),this.glow=new Pe(16777215,0,3.2,2),this.glow.position.set(0,n,r+.55),this.group.add(this.glow),this.hit=new z(new rt(e+.1,s+.1,.4),new dt),this.hit.position.set(0,n,r+.1),this.hit.visible=!1,this.hit.userData={kind:"tv",id:t.id},this.group.add(this.hit),this.screenY=n,this.screenZ=r,this.power=0,this.goal=0,this.look=null,this.state={},this.clock=0,this.drawn=-1,this.flash=0,this.glowColor=new W("#8aa4d6"),this.hover=0,this.hoverGoal=0}anchor(t){return t.set(0,this.screenY+this.cfg.width*.3,this.screenZ).applyMatrix4(this.group.matrixWorld)}focusPoint(t){return t.set(0,this.screenY,this.screenZ).applyMatrix4(this.group.matrixWorld)}get animating(){return this.goal>0&&this.state.playing==="playing"}apply(t,{instant:e=!1}={}){this.state={...t},this.goal=t.on&&t.online!==!1?1:0,this.look=xa(t.app),this.glowColor.set(this.look?this.look[1]:"#8aa4d6"),this.drawn=-1,e&&(this.power=this.goal)}pulse(){this.goal&&(this.flash=1)}draw(){let{ctx:t,canvas:e}=this,s=e.width,i=e.height,n=this.clock,r=this.look;if(!r){let h=t.createLinearGradient(0,0,s,i);h.addColorStop(0,"#16233f"),h.addColorStop(1,"#0a0f1c"),t.fillStyle=h,t.fillRect(0,0,s,i),t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(20,26,150,34),Ea.forEach((p,f)=>{t.fillStyle=p,t.globalAlpha=f===1?1:.85,t.fillRect(20+f*48,92,42,30)}),t.globalAlpha=1,t.strokeStyle="#ffffff",t.lineWidth=2,t.strokeRect(67,91,44,32);return}let[a,c,u]=r;if(t.fillStyle=a,t.fillRect(0,0,s,i),this.state.playing&&this.state.playing!=="idle"){let h=[[c,.31,.7],[u,.53,.5],["#ffffff",.17,.35],[c,.71,.45]];for(let[p,[f,m,y]]of h.entries()){let R=s*(.5+.38*Math.sin(n*m+p*1.9)),b=i*(.5+.32*Math.cos(n*m*1.3+p)),x=i*y,A=t.createRadialGradient(R,b,0,R,b,x);A.addColorStop(0,f),A.addColorStop(1,"rgba(0,0,0,0)"),t.globalAlpha=p===2?.35:.55,t.fillStyle=A,t.fillRect(0,0,s,i)}t.globalAlpha=1,this.state.playing==="paused"&&(t.fillStyle="rgba(0,0,0,0.45)",t.fillRect(0,0,s,i),t.fillStyle="#ffffff",t.fillRect(s/2-14,i/2-18,10,36),t.fillRect(s/2+4,i/2-18,10,36)),t.fillStyle="rgba(255,255,255,0.25)",t.fillRect(16,i-12,s-32,3),t.fillStyle=c,t.fillRect(16,i-12,(s-32)*(n*.01%1),3)}else{t.fillStyle=c,t.font='bold 26px -apple-system, "Segoe UI", Roboto, sans-serif',t.fillText(this.state.app||"",18,42);for(let h=0;h<2;h++)for(let p=0;p<4;p++)t.fillStyle=p===0&&h===0?c:u,t.globalAlpha=p===0&&h===0?.9:.22,t.fillRect(18+p*74,62+h*56,66,44);t.globalAlpha=1}}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*6)),Math.abs(this.goal-this.power)<.003&&(this.power=this.goal),this.flash=Math.max(0,this.flash-t*4),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14));let e=this.power!==this.goal||this.flash>0;if(this.power>.01){this.clock+=t;let i=this.animating?Math.floor(this.clock*10):0;i!==this.drawn&&(this.draw(),this.texture.needsUpdate=!0,this.drawn=i),e=e||this.animating}let s=this.animating?.85+.15*Math.sin(this.clock*2.3)*Math.sin(this.clock*.7):1;return this.screen.emissiveIntensity=this.power*(1.15+this.flash*.6),this.glow.color.copy(this.glowColor),this.glow.intensity=this.power*1.1*s*(this.state.playing==="paused"?.6:1),e}};var Ma="#0a0e1a",ve=ot.degToRad,Rs=ot.clamp,Ta=6,Ra=89,Sa=.3,_a=1.2,Ss=1,Ha=.35;function jn(o,t,e,{onHover:s,onPick:i,onLevel:n=()=>{},onView:r=()=>{},level:a,background:c=Ma,style:u}){let h=new Wi({canvas:o,antialias:!1,alpha:!1,powerPreference:"high-performance"});h.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),h.toneMapping=Vo,h.toneMappingExposure=1.05,h.shadowMap.enabled=!0,h.shadowMap.type=yi,h.shadowMap.autoUpdate=!1;let p=new zi;p.background=new W(c);let f=new Os(24,1,.5,120),{minX:m,minZ:y,maxX:R,maxZ:b}=t.bounds,x=new L((m+R)/2,0,(y+b)/2),A=Math.max(R-m,b-y),S=new Map(t.levels.map(l=>[l.id,l])),M=S.get(a)||t.levels[0],V=t.camera.azimuth,j=t.camera.elevation,d=3,H=!1,k=new Map;for(let l of t.levels){let w=new F;w.position.y=l.elevation;let E=En(t,l),C=t.furniture.filter(G=>G.level===l.id);w.add(E.group,u?.furnish?.(C,js)??js(C)),u?.finish?.(E,t,l),p.add(w),k.set(l.id,{group:w,house:E})}let P=new Map,D=[];for(let l of t.lights){let w=S.get(l.level).wallHeight,E=l.festive?Gn(l,w):new rs(l,w);u?.fixture?.(E),P.set(l.id,E),k.get(l.level).group.add(E.group);for(let C of E.lights)C.userData.canShadow&&(C.shadow.autoUpdate=!1,D.push(C.shadow))}let tt={ceiling:0,pendant:1,floor:2,spots:3,table:4,strip:9},ft=l=>l.lights.some(w=>w.userData.canShadow),lt=Math.max(1,Math.min(8,h.capabilities.maxTextures-6));function le(){let l=[...P.values()].filter(C=>C.cfg.level===M.id).sort((C,G)=>(tt[C.cfg.type]??9)-(tt[G.cfg.type]??9)),w=[],E=new Set;for(let C of l){if(w.length>=lt)break;ft(C)&&!E.has(C.cfg.room)&&(w.push(C),E.add(C.cfg.room))}for(let C of l){if(w.length>=lt)break;ft(C)&&!w.includes(C)&&w.push(C)}for(let C of P.values()){let G=w.includes(C);for(let mt of C.lights)mt.userData.canShadow&&(mt.castShadow=G)}}let K=new Map;for(let l of t.acs){let w=new us(l);K.set(l.id,w),k.get(l.level).group.add(w.group)}let q=new Map;for(let l of t.cameras||[]){let w=new fs(l);q.set(l.id,w),k.get(l.level).group.add(w.group)}let st=new Map;for(let l of t.vacuums||[]){let w=new xs(l,t,{onReturnTime:E=>e.setReturnTime?.(l.id,E)});st.set(l.id,w),k.get(l.level).group.add(w.group)}let J=new Map;for(let l of t.tvs||[]){let w=new Ts(l);J.set(l.id,w),k.get(l.level).group.add(w.group)}let ee=l=>({...e.state.vacuums[l],real:!e.isDemoVacuum(l)}),Et=[],xt=null;function He(l){l&&!xt&&(xt=Vn(p,t,[...k.values()],{azimuth:()=>T.az})),xt&&(xt.set(l),xt.setLevel(M),Ut(4))}function Ft(){for(let[l,{group:w}]of k)w.visible=S.get(l).elevation<=M.elevation;for(let l of[...P.values(),...K.values(),...q.values(),...st.values(),...J.values()])l.group.visible=l.cfg.level===M.id;Et=[...[...J.values()].filter(l=>l.group.visible).map(l=>l.hit),...[...st.values()].filter(l=>l.group.visible).map(l=>l.hit),...[...P.values()].filter(l=>l.group.visible).map(l=>l.hit),...[...K.values()].filter(l=>l.group.visible).map(l=>l.hit),...[...q.values()].filter(l=>l.group.visible).map(l=>l.hit),...k.get(M.id).house.floors],le(),vt.target.position.set(x.x,M.elevation,x.z),xt?.setLevel(M),d=3}function Uo(l){let w=ve(V),E=Math.sin(w)*3.2+1.5,C=Math.cos(w)*3.2-1.5,G=ve(l-V),mt=Math.cos(G),Vt=Math.sin(G);vt.position.set(x.x+E*mt+C*Vt,M.elevation+10,x.z+C*mt-E*Vt)}let Ye=new Gi(9348863,724503,.42);p.add(Ye);let vt=new Ui(11124991,.6);vt.castShadow=!0,vt.shadow.mapSize.set(2048,2048);let Mt=vt.shadow.camera;Mt.left=Mt.bottom=-A*.85,Mt.right=Mt.top=A*.85,Mt.near=1,Mt.far=30,Ft(),vt.shadow.bias=-8e-4,vt.shadow.normalBias=.04,vt.shadow.radius=4,p.add(vt,vt.target);let Oo=new ue(4,4,{type:Ee,samples:4}),It=new es(h,Oo);It.addPass(new os(p,f));let Ce=new so(new wt(4,4),.34,.5,1);u?.lighting?.({sky:Ye,moon:vt,bloom:Ce}),It.addPass(Ce),It.addPass(new So);let T={az:V,el:j,dist:30,target:x.clone(),goal:{az:V,el:j,dist:30,target:x.clone()},zoom:1,focus:null,pan:new L,framed:x.clone()},yt={az:V,el:j,zoom:1,pan:new L},be=(l,w)=>w+((l-w)%360+540)%360-180,Zt=1,Tt=1,Oe=0,Ae=0,oe=new L,ht=new L,ze=new L,ye=new L;function co(l,w){let E=ve(l),C=ve(w);ye.set(-Math.sin(E)*Math.cos(C),-Math.sin(C),-Math.cos(E)*Math.cos(C)),ht.set(Math.cos(E),0,-Math.sin(E)),ze.crossVectors(ht,ye)}function Fo(l,w,E,C){co(w,E);let G=l.getCenter(new L),mt=Math.max(.3,(Tt-Oe-Ae)/Tt),Vt=Math.tan(ve(f.fov/2))*C*mt,Jt=Math.tan(ve(f.fov/2))*f.aspect*C,Z=0;for(let nt=0;nt<8;nt++){oe.set(nt&1?l.max.x:l.min.x,nt&2?l.max.y:l.min.y,nt&4?l.max.z:l.min.z).sub(G);let $=oe.dot(ye);Z=Math.max(Z,Math.abs(oe.dot(ht))/Jt-$,Math.abs(oe.dot(ze))/Vt-$)}return{dist:Z,center:G}}function Qt(){let l=T.focus,w,E=.96,C=M.elevation,G=M.wallHeight;if(l?.kind==="room"){let Z=t.rooms.find(nt=>nt.id===l.id);w=new jt(new L(Z.x,C,Z.z),new L(Z.x+Z.w,C+G*.75,Z.z+Z.d)),E=.84}else if(l?.kind==="camera"){let Z=q.get(l.id),nt=Z.group.getWorldPosition(new L),$=new L(0,0,1).applyQuaternion(Z.group.quaternion);w=new jt().setFromCenterAndSize(new L(nt.x+$.x*1.5,C+1.1,nt.z+$.z*1.5),new L(3.8,2.6,3.8)),E=.9}else if(l?.kind==="tv"){let Z=J.get(l.id),nt=Z.focusPoint(new L),$=new L(0,0,1).applyQuaternion(Z.group.quaternion),Wt=Z.cfg.width;w=new jt().setFromCenterAndSize(new L(nt.x+$.x*.9,nt.y-.2,nt.z+$.z*.9),new L(Wt+1.6,Wt*.8+.6,Wt+1.6)),E=.9}else if(l?.kind==="vacuum"){let Z=st.get(l.id),nt=Z.roomOf(Z.where)||Z.cfg.room,$=t.rooms.find(Wt=>Wt.id===nt);w=new jt(new L($.x,C,$.z),new L($.x+$.w,C+G*.5,$.z+$.d)),E=.84}else if(l?.kind==="light"){let Z=P.get(l.id),nt=Z.group.getWorldPosition(new L),$=Z.cfg.festive?.kind==="tree",Wt=$?Math.max(1.6,Z.cfg.festive.width+1):Math.max(2.2,(Z.cfg.festive?.length??1)+.8),hr=new L(0,0,1).applyQuaternion(Z.group.quaternion),vi=$?nt.clone():nt.clone().addScaledVector(hr,.9),bi=$?Z.cfg.festive.height+.2:G;w=new jt().setFromCenterAndSize(new L(vi.x,C+bi/2,vi.z),new L(Wt,bi,Wt)),E=.86}else if(l?.kind==="ac"){let Z=K.get(l.id),nt=Z.group.getWorldPosition(new L),$=new L(0,0,1).applyQuaternion(Z.group.quaternion);w=new jt().setFromCenterAndSize(new L(nt.x+$.x*1.3,C+1.25,nt.z+$.z*1.3),new L(3.6,2.6,3.6)),E=.92}else{let Z=M.bounds;w=new jt(new L(Z.minX-.26,C-.32,Z.minZ-.26),new L(Z.maxX+.26,C+G*.92,Z.maxZ+.26))}let{dist:mt,center:Vt}=Fo(w,T.goal.az,T.goal.el,E);T.goal.dist=mt*T.zoom,T.framed.copy(Vt);let Jt=M.bounds;T.goal.target.copy(Vt).add(T.pan),T.goal.target.x=Rs(T.goal.target.x,Jt.minX-Ss,Jt.maxX+Ss),T.goal.target.z=Rs(T.goal.target.z,Jt.minZ-Ss,Jt.maxZ+Ss),T.pan.subVectors(T.goal.target,Vt)}function ho(l,w,E){let C=ve(T.goal.az),G=2*E*Math.tan(ve(f.fov/2))/Tt,mt=-w*G/Math.max(Ha,Math.sin(ve(T.goal.el)));return{x:Math.cos(C)*l*G-Math.sin(C)*mt,z:-Math.sin(C)*l*G-Math.cos(C)*mt}}let kt=!1;function Rt(){let l=Math.abs(be(T.goal.az,V)-V)>1||Math.abs(T.goal.el-j)>1||Math.abs(T.zoom-1)>.01||T.pan.lengthSq()>.01;l!==kt&&(kt=l,r(l))}function Pt(){["ac","camera","light","tv"].includes(T.focus?.kind)||(yt.az=T.goal.az,yt.el=T.goal.el),T.focus||(yt.zoom=T.zoom,yt.pan.copy(T.pan)),Rt()}function se(l,w=!1){let E=bt||ne||performance.now()<po,C=w?1:1-Math.exp(-l*(E?28:5.5)),G=T.goal,mt=Math.abs(G.az-T.az)+Math.abs(G.el-T.el)+Math.abs(G.dist-T.dist)*2+T.target.distanceTo(G.target)*4;T.az+=(G.az-T.az)*C,T.el+=(G.el-T.el)*C,T.dist+=(G.dist-T.dist)*C,T.target.lerp(G.target,C),co(T.az,T.el),f.position.copy(T.target).addScaledVector(ye,-T.dist),f.up.set(0,1,0),f.lookAt(T.target);let Vt=ve(T.az);for(let{house:Jt}of k.values())Jt.view(Math.sin(Vt),Math.cos(Vt));return w&&No(),Uo(T.az),mt>.002}function ce(l){let w=!1;for(let{house:E}of k.values()){let C=E.update(l);C&&(w=!0),C==="stopped"&&(H=!0)}return w&&No(),w}let Nt=[...P.values()].filter(l=>l.cfg.festive?.kind==="garland"&&l.cfg.mount&&!l.cfg.mount.interior);function No(){for(let l of Nt){let[w,E]=l.cfg.mount.out,C=k.get(l.cfg.level).house.standing(w,E);l.model.visible=C;for(let G of l.lights)G.visible=C}}function $e(l={}){let w=0;for(let[E,C]of P)C.apply(e.state.lights[E],{...l,delay:l.stagger?.25+w++*.06:0});for(let[E,C]of K)C.apply(e.state.acs[E],l);for(let[E,C]of q)C.apply(e.state.cameras[E],l);for(let[E,C]of st)C.apply(ee(E),l);for(let[E,C]of J)C.apply(e.state.tvs[E],l);He(e.state.festive),Ut()}let B=e.on(l=>{if(!(l.type==="tick"||l.type==="event")){if(l.type==="camera")q.get(l.id)?.apply(e.state.cameras[l.id]);else if(l.type==="tv"){let w=J.get(l.id);w?.apply(e.state.tvs[l.id]),l.key&&w?.pulse()}else if(l.type==="vacuum"){let w=st.get(l.id);l.locate?w?.locate():w?.apply(ee(l.id))}else l.type==="light"?P.get(l.id).apply(e.state.lights[l.id]):l.type==="ac"?K.get(l.id).apply(e.state.acs[l.id]):$e();Ut()}}),Y=new Ni,X=new wt,U=null,O=null;function it(l){let w=o.getBoundingClientRect();X.set((l.clientX-w.left)/w.width*2-1,-((l.clientY-w.top)/w.height)*2+1),Y.setFromCamera(X,f);let E=Y.intersectObjects(Et,!1);return E.length?(E.find(G=>G.object.userData.kind!=="room")||E[0]).object.userData:null}function Dt(l){return l?.kind==="light"?P.get(l.id):l?.kind==="ac"?K.get(l.id):l?.kind==="camera"?q.get(l.id):l?.kind==="vacuum"?st.get(l.id):l?.kind==="tv"?J.get(l.id):null}function Xt(l){let w=Dt(l);return w?(w.anchor(oe).project(f),{x:(oe.x*.5+.5)*Zt,y:(-oe.y*.5+.5)*Tt}):null}function ie(l){if(U?.kind===l?.kind&&U?.id===l?.id)return;let E=Dt(U);E&&(E.hoverGoal=0),U=l&&l.kind!=="room"?l:null;let C=Dt(U);C&&(C.hoverGoal=1),o.style.cursor=U?"pointer":O?.moved?"grabbing":"grab",s(U?{...U,...Xt(U)}:null),Ut()}let pt=new Map,bt=null,ne=null,uo=null,fo=0,po=0,mo=()=>{let[l,w=l]=pt.values();return[l,w]},fi=()=>{let[l,w]=mo();return Math.max(1,Math.hypot(l.x-w.x,l.y-w.y))},As=(l,w)=>{let E=o.getBoundingClientRect();return{x:l-E.left-Zt/2,y:w-E.top-Tt/2-(Oe-Ae)/2}},pi=()=>{let[l,w]=mo();return As((l.x+w.x)/2,(l.y+w.y)/2)},zs=l=>{let w=ho(l.x,l.y,T.goal.dist);return{x:T.goal.target.x+w.x,z:T.goal.target.z+w.z}};function sr(l,w){let E=ho(w.x,w.y,T.goal.dist);T.pan.set(l.x-E.x-T.framed.x,0,l.z-E.z-T.framed.z),Qt(),Pt(),Ut()}function ks(l,w,E){T.zoom=Rs(l,Sa,_a),Qt(),sr(w,E)}function Ps(){bt={fingers:Math.min(2,pt.size),spread:fi(),zoom:T.zoom,spot:zs(pi())}}let ir=()=>ks(bt.zoom*bt.spread/fi(),bt.spot,pi());o.addEventListener("pointerdown",l=>{o.setPointerCapture(l.pointerId),pt.set(l.pointerId,{x:l.clientX,y:l.clientY});let w=l.pointerType==="mouse"&&(l.button===1||l.button===2||l.shiftKey);if(pt.size===2||w){Ps(),O=null,ie(null),w&&(o.style.cursor="grabbing");return}pt.size>2||(O={x:l.clientX,y:l.clientY,az:T.goal.az,el:T.goal.el,moved:!1})}),o.addEventListener("pointermove",l=>{if(pt.has(l.pointerId)&&pt.set(l.pointerId,{x:l.clientX,y:l.clientY}),bt){pt.size>=bt.fingers&&ir();return}if(O){let w=l.clientX-O.x,E=l.clientY-O.y;!O.moved&&Math.hypot(w,E)>5&&(O.moved=!0,ie(null),o.style.cursor="grabbing"),O.moved&&(T.goal.az=O.az-w*.35,T.goal.el=Rs(O.el+E*.3,Ta,Ra),Qt(),Pt(),Ut());return}ie(it(l))});let nr=l=>{if(pt.delete(l.pointerId),bt){pt.size?pt.size>=2&&Ps():(bt=null,o.style.cursor="grab");return}if(!O)return;let w=O.moved;if(O=null,o.style.cursor="grab",w)return;let E=it(l);if(!E){i(null);return}E.kind==="light"&&P.get(E.id).bump(),i(E),Ut()};o.addEventListener("pointerup",nr),o.addEventListener("pointercancel",l=>{pt.delete(l.pointerId),pt.size?bt&&pt.size>=2&&Ps():(bt=null,o.style.cursor="grab"),O=null}),o.addEventListener("contextmenu",l=>l.preventDefault()),o.addEventListener("pointerleave",()=>{O||ie(null)}),o.addEventListener("wheel",l=>{l.preventDefault();let w=l.ctrlKey||l.metaKey,E=l.deltaMode===1||l.deltaX===0&&l.wheelDeltaY!==0&&l.wheelDeltaY%120===0;l.timeStamp-fo>160&&(uo=E?"zoom":"pan"),fo=l.timeStamp,po=performance.now()+200;let C=l.deltaMode===1?16:1;if(w||uo==="zoom"){let mt=As(l.clientX,l.clientY);ks(T.zoom*Math.exp(l.deltaY*C*(w?.0075:.0015)),zs(mt),mt);return}let G=ho(l.deltaX*C,l.deltaY*C,T.goal.dist);T.pan.x+=G.x,T.pan.z+=G.z,Qt(),Pt(),Ut()},{passive:!1}),o.addEventListener("gesturestart",l=>{if(pt.size)return;l.preventDefault();let w=As(l.clientX,l.clientY);ne={zoom:T.zoom,spot:zs(w),m:w}}),o.addEventListener("gesturechange",l=>{ne&&(l.preventDefault(),ks(ne.zoom/l.scale,ne.spot,ne.m))}),o.addEventListener("gestureend",()=>{ne=null}),o.style.cursor="grab";let Kt=0,he=0,Bs=0,Ze=0,Qe=!1,mi=V;function Ut(l=2){Ze=Math.max(Ze,l),he&&(clearTimeout(he),he=0),Qe&&!Kt&&(Bs=performance.now(),Kt=requestAnimationFrame(Ls))}function Ls(l){Kt=0;let w=Math.min(.05,(l-Bs)/1e3);Bs=l;let E=se(w);E=ce(w)||E;for(let G of P.values())E=G.update(w)||E;for(let G of K.values())E=G.update(w)||E;for(let G of q.values())E=G.update(w)||E;for(let G of st.values())G.group.visible&&(E=G.update(w)||E);for(let G of J.values())G.group.visible&&(E=G.update(w)&&!G.animating||E);let C=!1;for(let G of P.values())G.animating&&G.group.visible&&(C=!0);xt?.animating&&(xt.update(w),C=!0);for(let G of st.values())G.animating&&G.group.visible&&(C=!0);for(let G of J.values())G.animating&&G.group.visible&&(C=!0);if(d>0||!E&&(H||Math.abs(T.az-mi)>1)){if(d>0||H)for(let G of D)G.needsUpdate=!0;h.shadowMap.needsUpdate=!0,d=Math.max(0,d-1),H=!1,mi=T.az,E=!0}(E||Ze>0||C)&&(It.render(w),Ze=Math.max(0,Ze-1),U&&E&&s({...U,...Xt(U)})),Qe&&(E||Ze>0)?Kt=requestAnimationFrame(Ls):Qe&&C&&(he=setTimeout(()=>{he=0,Qe&&!Kt&&(Kt=requestAnimationFrame(Ls))},1e3/30-16))}function Gs(){let l=o.getBoundingClientRect();if(!l.width||!l.height)return;Zt=l.width,Tt=l.height;let w=Math.min(window.devicePixelRatio||1,2);h.setPixelRatio(w),h.setSize(Zt,Tt,!1),It.setPixelRatio(w),It.setSize(Zt,Tt),f.aspect=Zt/Tt,f.setViewOffset(Zt,Tt,0,-(Oe-Ae)/2,Zt,Tt),f.updateProjectionMatrix(),Qt(),Ut(3)}let go=new Os(50,16/9,.05,40),Is=new So,St={w:0,h:0,hdr:null,ldr:null,pixels:null};function rr(l,w){St.w===l&&St.h===w||(St.hdr?.dispose(),St.ldr?.dispose(),St.w=l,St.h=w,St.hdr=new ue(l,w,{type:Ee}),St.ldr=new ue(l,w),St.pixels=new Uint8Array(l*w*4))}function ar(l,w,E,C){let G=q.get(l);if(!G)return!1;rr(E,C),G.lens(go),go.aspect=E/C,go.fov=Pn(G.cfg.fov,E/C),go.updateProjectionMatrix();let mt=S.get(G.cfg.level),Vt=new Map,Jt=($,Wt)=>{Vt.set($,$.visible),$.visible=Wt};if(mt!==M){for(let[$,{group:Wt}]of k)Jt(Wt,S.get($).elevation<=mt.elevation);for(let $ of[...P.values(),...K.values(),...q.values(),...st.values(),...J.values()])Jt($.group,$.cfg.level===mt.id)}for(let $ of q.values())Jt($.cone,!1);let Z=h.getRenderTarget();h.setRenderTarget(St.hdr),h.clear(),h.render(p,go),Is.renderToScreen=!1,Is.render(h,St.ldr,St.hdr),h.readRenderTargetPixels(St.ldr,0,0,E,C,St.pixels),h.setRenderTarget(Z);for(let[$,Wt]of Vt)$.visible=Wt;let nt=E*4;for(let $=0;$<C;$++)w.set(St.pixels.subarray((C-1-$)*nt,(C-$)*nt),$*nt);return!0}let gi={lights:P,acs:K,cameras:q,vacuums:st,tvs:J,renderFeed:ar,get debug(){return null},setInsets(l,w){Oe=l,Ae=w,Gs()},resize:Gs,get level(){return M.id},setLevel(l){let w=S.get(l);!w||w===M||(M=w,Ft(),T.focus&&wi(T.focus)!==M.id&&(T.focus=null),Uo(T.az),Qt(),Pt(),Ut(4),n(M.id))},focus(l){let w=l&&wi(l);w&&w!==M.id&&gi.setLevel(w),T.focus=l,T.zoom=l?1:yt.zoom,l?T.pan.set(0,0,0):T.pan.copy(yt.pan),T.goal.az=be(l?.kind==="ac"?Ds(K.get(l.id).cfg):l?.kind==="camera"?Ds(q.get(l.id).cfg):l?.kind==="light"?lr(P.get(l.id)):l?.kind==="tv"?cr(J.get(l.id)):yt.az,T.goal.az),T.goal.el=l?.kind==="ac"?30:l?.kind==="camera"?36:l?.kind==="light"?24:l?.kind==="tv"?22:yt.el;for(let[E,C]of q)C.showCone(l?.kind==="camera"&&l.id===E);Qt(),Rt(),Ut()},resetView(){yt.az=V,yt.el=j,yt.zoom=1,yt.pan.set(0,0,0),T.zoom=1,T.pan.set(0,0,0);let l=T.focus?.kind==="ac"?K.get(T.focus.id):T.focus?.kind==="camera"?q.get(T.focus.id):null;T.goal.az=be(l?Ds(l.cfg):V,T.goal.az),T.goal.el=T.focus?.kind==="ac"?30:T.focus?.kind==="camera"?36:j,Qt(),Rt(),Ut()},intro(){$e({instant:!0});for(let l of P.values())l.level=0,l.write();for(let l of K.values())l.power=0;$e({stagger:!0});for(let[l,w]of q)w.apply(e.state.cameras[l],{instant:!0});Qt(),T.az=T.goal.az-16,T.el=T.goal.el+9,T.dist=T.goal.dist*1.28,T.target.copy(T.goal.target),Ut(4)},setRunning(l){Qe=l,l?Ut(4):(Kt&&(cancelAnimationFrame(Kt),Kt=0),he&&(clearTimeout(he),he=0))},dispose(){B(),Qe=!1,he&&clearTimeout(he),xt?.dispose(),Kt&&cancelAnimationFrame(Kt),Kt=0,It.dispose(),Oo.dispose(),St.hdr?.dispose(),St.ldr?.dispose(),Is.dispose(),h.dispose(),h.forceContextLoss()},santa(){xt?.santa(),Ut()},settle(l=6){for(let w=0;w<l;w+=.05){se(.05),ce(.05);for(let E of P.values())E.update(.05);for(let E of K.values())E.update(.05);for(let E of q.values())E.update(.05);for(let E of st.values())E.update(.05);for(let E of J.values())E.update(.05);xt?.update(.05)}for(let w of D)w.needsUpdate=!0;h.shadowMap.needsUpdate=!0,It.render(0)}},Ds=l=>V+(Ca[l.wall]??0),lr=l=>l.cfg.festive?.kind!=="garland"?yt.az:ot.radToDeg(l.group.rotation.y),cr=l=>ot.radToDeg(l.group.rotation.y)+18;function wi(l){return l.kind==="room"?t.rooms.find(w=>w.id===l.id)?.level:(l.kind==="ac"?K:l.kind==="camera"?q:l.kind==="vacuum"?st:l.kind==="tv"?J:P).get(l.id)?.cfg.level}return $e({instant:!0}),Gs(),se(0,!0),gi}var Ca={north:-14,west:14,south:0,east:0};var Io="#f4ead6",Aa="#d3b99a",ae="#b78960",ao="#614231",$t="#343430",lo="#c59a5c",za=ot.degToRad,qt=(...o)=>{let t=new F;return o.length&&t.add(...o),t},Qn=o=>typeof o=="string"?g(o):o,I=(o,t,e,s,i,n,r,a=.012)=>v(_(t,e,s,Qn(o),{r:a}),i,n,r),ut=(o,t,e,s,i,n,r=t)=>v(N(t,r,e,Qn(o),32),s,i,n),li;function ka(o,t,e=.009){if(!li){let i=document.createElement("canvas");i.width=i.height=128;let n=i.getContext("2d");n.filter="blur(10px)",n.fillStyle="#fff",n.fillRect(20,20,88,88),li=new te(i)}let s=new z(new ke(o*1.43,t*1.43),new dt({map:li,color:2824462,transparent:!0,opacity:.42,depthWrite:!1}));return s.rotation.x=-Math.PI/2,v(s,0,e,0)}function Pa(o,t,e,s,i,n,r,a=0){let c=I(o,t,e,s,i,n,r,Math.min(e,s)*.46);return c.rotation.set(.17,a,-a*.46),c}function Yn({width:o=2.35,color:t=Io},e=!1){let s=e?.81:.95,i=qt(I(ao,o-.2,.12,s-.23,0,0,0,.04),I(t,o,.26,s,0,.08,0,.12),I(t,o,.58,.28,0,.19,-s/2+.13,.136));for(let a of[-1,1])i.add(I(t,.235,.45,s,a*(o/2-.117),.18,0,.115));let n=e?1:2,r=(o-.39)/n;for(let a=0;a<n;a++){let c=(a-(n-1)/2)*r;i.add(I(t,r-.008,.22,s-.25,c,.245,.116,.104));let u=I(t,r,.43,.245,c,.392,-s/2+.276,.118);u.rotation.x=-.19,i.add(u)}return i}var $n={sofa:Yn,armchair:({color:o="#cabaa4"})=>Yn({width:.94,color:o},!0),bed({width:o=1.6,color:t="#c4b098"}){let e=qt(I(ao,o,.16,2.05,0,0,0),I(ae,o+.14,.17,2.17,0,.12,0,.05),I(Aa,o+.15,.93,.145,0,0,-1.04,.068),I(Io,o,.25,2,0,.25,.029,.108),I("#f3e5cc",o+.08,.27,1.49,0,.35,.307,.13),I("#fff7ec",o+.07,.132,.28,0,.547,-.299,.065),I(t,o+.12,.085,.55,0,.59,.645,.04));for(let s of[-1,1])e.add(I(t,.065,.32,.55,s*(o/2+.033),.312,.645,.031)),e.add(Pa("#fff9ee",o*.44,.22,.435,s*o*.236,.502,-.702,s*.05));return e},nightstand:()=>qt(ut(ao,.18,.46,0,0,0),ut(ae,.231,.04,0,.46,0)),coffeeTable({width:o=.86}){return qt(ut("#987659",o*.255,.302,0,0,0,o*.295),ut("#ede1cd",o/2,.057,0,.302,0))},rug({size:[o,t]=[2,1.4],color:e="#d2c4af"}){return qt(I(e,o,.018,t,0,0,0,.008))},desk({width:o=1.4}){return qt(I(ae,o,.055,.68,0,.705,0),I(ae,.34,.68,.58,-o/2+.22,.022,-.014),I($t,.05,.708,.58,o/2-.09,0,0),I($t,.38,.02,.24,-.09,.76,.11),I("#abaaa5",.74,.425,.048,-.09,.846,-.15),I($t,.709,.385,.01,-.09,.87,-.123),ut($t,.025,.125,-.09,.76,-.15),ut($t,.11,.018,-.09,.76,-.15),ut(ae,.25,.055,-.05,.412,.65),ut($t,.04,.42,-.05,.015,.65),ut($t,.212,.04,-.05,.009,.65),I(ae,.47,.37,.079,-.05,.427,.857,.038))},sideboard({width:o=1.5}){let t=qt(I(ao,o-.11,.14,.32,0,0,0),I(ae,o,.641,.391,0,.114,0),I(Io,o+.02,.04,.417,0,.755,0));for(let e=0;e<4;e++)t.add(I("#bea080",o/4-.012,.584,.04,o*((e+.5)/4-.5),.15,.205));return t},bookshelf({width:o=1}){let t=qt(I(ae,o,1.89,.036,0,0,-.127),I("#c3a581",o,.715,.305,0,.06,0),I(ao,o-.08,.06,.25,0,0,0));for(let e of[-1,1])t.add(I(ae,.035,1.157,.305,e*(o-.035)/2,.775,0));for(let e of[.775,1.326,1.895])t.add(I(ae,o,.038,.305,0,e,0));return t},kitchen({width:o=2.5,upper:t=!1}){let e=qt(I(ao,o-.1,.12,.51,0,0,0),I("#b28a63",o,.74,.61,0,.1,0),I("#f1e9d9",o+.036,.062,.656,0,.84,0),I($t,.506,.018,.42,-o*.28,.904,0),I("#d1c9bb",.48,.02,.35,o*.235,.902,0),I("#827e75",.408,.016,.29,o*.235,.92,0),ut($t,.018,.25,o*.235,.902,-.208),I($t,.038,.038,.21,o*.235,1.142,-.128));for(let s of[-1,1])e.add(ut("#5e5a54",.09,.005,-o*.28+.113*s,.922,0));for(let s=0;s<5;s++)e.add(I("#bda489",o/5-.015,.705,.027,o*((s+.5)/5-.5),.11,.31));return t&&e.add(I(Io,o,.745,.32,0,1.46,-.117)),e},shower(){let o=g("#c0e2db",{opacity:.22,rough:.1});return qt(I("#d4cec0",.84,.05,1.1,0,0,0),I(o,.015,1.94,1.1,-.408,.05,0),I(o,.82,1.94,.015,0,.05,.54),I($t,.022,.022,1.1,-.41,1.98,0),I($t,.82,.022,.022,0,1.98,.54),ut($t,.014,1.99,-.409,0,.54),ut(lo,.016,1.24,0,.83,-.43),I(lo,.04,.035,.382,0,2.06,-.252),ut(lo,.15,.034,0,2.04,-.06))},vanity({width:o=1.14,wallMirror:t=!0}){let e=ut("#aac1c1",.397,.024,0,1.633,-.242);e.rotation.x=Math.PI/2;let s=ut(lo,.425,.026,0,1.633,-.268);return s.rotation.x=Math.PI/2,qt(I(ae,o,.454,.485,0,.359,0),I(Io,o+.04,.05,.525,0,.817,0),ut("#fff9f1",.192,.099,0,.868,.042,.134),ut("#d1c8b9",.157,.01,0,.965,.042),ut(lo,.018,.252,0,.86,-.182),...t?[s,e]:[])}};function Zn(o){let t=qt(I("#795e4b",o+.54,.033,.044,0,2.492,0));for(let e of[-1,1])for(let s=0;s<6;s++)t.add(ut(s%2?"#eee1c8":"#dbccb5",.045,2.39,(o/2+.18-s*.063)*e,.1,s%2*.034,.054));return t}function Ba(o){let t=o.decor.find(a=>a.nx===0&&a.nz===-1).parent,e=o.decor.find(a=>a.nx===0&&a.nz===1).parent,s=ut("#b9cfcc",.41,.018,6.95,1.646,.145),i=ut(lo,.439,.021,6.95,1.646,.119);s.rotation.x=i.rotation.x=Math.PI/2,t.add(s,i);for(let a=0;a<4;a++)e.add(I("#ddc7a7",.607,.724,.324,3.8+a*.622,1.51,4.519));let n=o.decor.find(a=>a.nx===-1&&a.nz===0).parent;t.add(v(Zn(1.6),3.4,0,.178));let r=v(Zn(1.88),.184,0,2.4);r.rotation.y=Math.PI/2,n.add(r);for(let a of[4.76,5.63])t.add(I("#c8aa85",.862,2.68,.044,a,0,.126,.004))}function La(o,t){let e=qt();for(let s of o){if(!Array.isArray(s.pos))continue;let i=Object.hasOwn($n,s.type)&&$n[s.type],[n,r]=s.pos,a=i?i(s):t([{...s,pos:[0,0],rot:0,y:0}]),c=s.type==="rug";a.traverse(f=>{f.isMesh&&(f.castShadow=!c&&!f.material.transparent,f.receiveShadow=!0)});let[u,h]=Rn(s),p=v(qt(a),n,s.y??0,r);c||p.add(ka(u,h,.025)),p.rotation.y=za(s.rot??0),e.add(p)}return e}function Ga(o){return{furnish:La,finish(t){t.group.traverse(e=>{if(e.isMesh)if(Array.isArray(e.material)){let s=e.material.slice();s[2]=g("#fff5df"),e.material=s}else e.material.color.getHexString()==="141927"?e.material=g("#b2a495"):e.material.color.getHexString()==="9cc0ff"&&(e.material=g("#bedadc",{emissive:"#d9e5e5",emissiveIntensity:.83,opacity:.79}))}),o&&Ba(t)},lighting({sky:t,moon:e,bloom:s}){t.color.set("#fffaf4"),t.groundColor.set("#d7bca7"),t.intensity=.91,e.color.set("#e1eaff"),e.intensity=1.1,s.strength=.197},fixture(t){if(t.cfg.type!=="pendant"||t.cfg.festive||t.cfg.outlet)return;let e=t.model.children.find(s=>t.glow.includes(s.material));if(e){e.scale.set(1.66,1.12,1.66);for(let s=-4;s<=4;s++){let i=new z(new fe(.282*Math.sqrt(1-(s/5)**2),.003,5,36),g("#bb946b"));i.rotation.x=Math.PI/2,t.model.add(v(i,0,s*.038,0))}}}}}function Kn(o,{model:t,builtin:e},s,i){return jn(o,t,s,{background:"#000000",style:Ga(e),...i})}var Do={version:1,name:"Studio",wallHeight:2.7,interiorWallHeight:1.25,camera:{azimuth:30,elevation:50},outdoorTemp:31,rooms:[{id:"main",name:"Studio",rect:[0,0,6.2,4.8],floor:"walnut"},{id:"bath",name:"Bathroom",rect:[6.2,0,2.2,2.6],floor:"tile"},{id:"hall",name:"Hall",rect:[6.2,2.6,2.2,2.2],floor:"stone"}],openings:[{type:"door",from:[6.2,3.2],to:[6.2,4.1]},{type:"door",from:[6.9,2.6],to:[7.7,2.6]},{type:"window",from:[0,1.2],to:[0,3.6]},{type:"window",from:[2.6,0],to:[4.2,0]}],furniture:[{type:"rug",pos:[2.2,3.2],size:[2.6,1.9],color:"#5b4a6e"},{type:"bed",pos:[1.2,1.25],width:1.6,color:"#b98a7a"},{type:"nightstand",pos:[2.45,.4]},{type:"sofa",pos:[2.2,4.25],rot:180,width:2.1,color:"#6f8f86"},{type:"coffeeTable",pos:[2.2,3.1]},{type:"desk",pos:[4.9,.5],width:1.4},{type:"bookshelf",pos:[.28,4.2],rot:90,width:.9,height:1.9},{type:"kitchen",pos:[4.6,4.38],rot:180,width:2.4,upper:!1},{type:"plant",pos:[5.75,2.4],height:1.3},{type:"vanity",pos:[7.3,.38],width:.9},{type:"toilet",pos:[6.6,1.7],rot:90},{type:"sideboard",pos:[8.1,3.7],rot:-90,width:1.1}],lights:[{id:"main.ceiling",name:"Ceiling",room:"main",type:"pendant",pos:[3.1,2.6],y:2,capabilities:["brightness","temp"]},{id:"main.bed",name:"Bedside",room:"main",type:"table",pos:[2.45,.4],y:.5},{id:"main.desk",name:"Desk lamp",room:"main",type:"table",pos:[5.4,.35],y:.76},{id:"main.shelf",name:"Shelf glow",room:"main",type:"strip",pos:[.14,4.2],y:1.95,rot:90,length:.9,capabilities:["brightness","color"],color:"#ff5fc4"},{id:"bath.ceiling",name:"Ceiling",room:"bath",type:"ceiling",pos:[7.3,1.4],capabilities:["brightness"]},{id:"hall.ceiling",name:"Ceiling",room:"hall",type:"spots",pos:[7.3,3.7],rot:90},{id:"main.tree",name:"Christmas tree",room:"main",type:"floor",pos:[5.75,1.6],seasonal:!0,tree:{style:"slim",height:1.6,color:"frosted",ornaments:"silver",topper:"snowflake",lights:"icy",effect:"twinkle"}}],acs:[{id:"main.ac",name:"Studio AC",room:"main",wall:"north",pos:[1.2,0],y:2.3}],cameras:[{id:"main.camera",name:"Studio camera",room:"main",wall:"north",pos:[5.85,0],aim:-38,tilt:30}],tvs:[{id:"main.screen",name:"TV",room:"main",pos:[6.1,3.1],rot:-90,width:1.1,wall:!0}],vacuums:[{id:"hall.vacuum",name:"Robot vacuum",room:"hall",pos:[7.9,4.7]}],scenes:[{id:"bright",name:"Bright",icon:"sun",lights:{"*":{on:!0,brightness:1,temp:4200}}},{id:"work",name:"Work",icon:"table",lights:{"*":{on:!1},"main.desk":{on:!0},"main.ceiling":{on:!0,brightness:.6,temp:4500}}},{id:"chill",name:"Chill",icon:"sofa",lights:{"*":{on:!1},"main.shelf":{on:!0,brightness:.8,color:"#ff5fc4"},"main.bed":{on:!0}}},{id:"off",name:"All off",icon:"moon",lights:{"*":{on:!1}},acs:{"*":{on:!1}},tvs:{"*":{on:!1}}}]};var Da={...Do,camera:{azimuth:27,elevation:49},rooms:Do.rooms.map(o=>o.id==="main"?{...o,floor:"oak"}:o),openings:Do.openings.map(o=>o.type==="window"?{...o,sill:.38,head:2.43}:o),furniture:[{type:"bed",pos:[1.22,1.27],width:1.66},{type:"nightstand",pos:[2.45,.41]},{type:"desk",pos:[4.9,.5],width:1.68},{type:"rug",pos:[2.04,3.52],size:[2.8,1.92]},{type:"sofa",pos:[2.04,4.16],rot:180,width:2.35},{type:"coffeeTable",pos:[2.04,3.1],width:.86},{type:"bookshelf",pos:[.28,4.11],rot:90},{type:"kitchen",pos:[4.73,4.38],rot:180,width:2.49,upper:!1},{type:"vanity",pos:[6.95,.41],width:1.14,wallMirror:!1},{type:"shower",pos:[7.91,.7]},{type:"toilet",pos:[6.67,1.92],rot:90},{type:"sideboard",pos:[8.08,3.73],rot:-90,width:1.62}],lights:Do.lights.filter(o=>!o.seasonal).map(o=>o.id==="main.shelf"?{...o,color:"#ffad70",intensity:.52}:{...o,capabilities:["brightness"]})};function Jn(o){let t=o===void 0,e=ji(t?Da:o),s=wn({...e,acs:[],tvs:[],cameras:[],vacuums:[],scenes:[]});for(let n of s.lights)!n.outlet&&!n.capabilities.includes("brightness")&&(n.capabilities=[...n.capabilities,"brightness"]);return{model:s,builtin:t,initialBrightness:t?new Map([["main.ceiling",.85],["main.bed",.48],["main.shelf",.65],["hall.ceiling",.72]]):void 0}}function _s({plan:o,bindings:t,sample:e},s){if(o===void 0&&e!==void 0){if(e!==Be||s?.saved)throw Error("Unknown or unavailable sample");let a=!!s?.chinese;return{model:Fs(tn(a)),links:new Map,isV1:!0,builtin:!1,sample:e,chinese:a,demo:!0,initialBrightness:en()}}if(o!==void 0&&(!o||typeof o!="object"||Array.isArray(o)))throw Error("Expected a floor plan object");if(Xi(o))return{...Ns(Fs(o),t,s),isV1:!0,builtin:!1};let{model:i,builtin:n,initialBrightness:r}=Jn(o);return{...Ns(i,t,s),isV1:!1,builtin:n,initialBrightness:r}}async function tr(o,t){let e=await Qi(o,t);return{plan:_s({plan:e.plan,bindings:e.bindings},{saved:!0,hasStaleBindings:e.hasStaleBindings===!0}),source:e.source}}var ci={pendant:'<path d="M12 2v5m-2 0h4v2h-4z"/><path class="shade" d="M4 16a8 7 0 0 1 16 0Z"/><path d="M10 18a2 2 0 0 0 4 0M5 19l-1 1m15-1 1 1"/>',table:'<path class="shade" d="M8 3h8l3 10H5Z"/><path d="M12 13v7m-4 1h8m0-7v3"/>',desk:'<path d="M4 21h12M9 21l-5-9 8-7 2 2"/><circle cx="4" cy="12" r="1.3" fill="currentColor"/><path class="shade" d="M10 13a6 6 0 0 1 9-7l2 1z"/><path d="m16 14 1 2m2-4 2 1"/>',strip:'<path class="shade" d="M3 9h18v6H3z"/><path d="M6 6V4m6 2V4m6 2V4M6 18v2m6-2v2m6-2v2M7 12h.1m4.9 0h.1m4.9 0h.1"/>',ceiling:'<path d="M3 5h18"/><path class="shade" d="M5 8h14v1a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5Z"/><path d="m6 16-2 2m8-1v3m6-4 2 2"/>',spots:'<path d="M3 4h18M7 4v4m10-4v4"/><path class="shade" d="m3 13 2-6 6 2-2 6zm12 2-2-6 6-2 2 6z"/><path d="m5 17-1 3m15-3 1 3"/>',floor:'<path class="shade" d="M8 3h8l2 8H6z"/><path d="M12 11v10m-4 0h8"/>',bulb:'<path class="shade" d="M9 16c0-3-3-3-3-8a6 6 0 0 1 12 0c0 5-3 5-3 8Z"/><path d="M10 19h4m-3 3h2"/>',reset:'<path d="M4.5 9A8 8 0 1 1 4 14M4 4v5h5"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/>',expand:'<path d="M9 4H4v5m11-5h5v5m-5 11h5v-5m-11 5H4v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"/>',home:'<path d="m3 10 9-7 9 7v10H3Z"/><path d="M10 20v-6h4v6"/>',main:'<path d="M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M5 18v2m14-2v2"/><path d="M6 14v-2a2 2 0 0 0-4 0v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-4 0v2Z"/>',bath:'<path d="M2 12h20M4 12v2a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5v-2M5 12V6a3 3 0 0 1 6 0M7 19l-1 2m11-2 1 2"/>',hall:'<path d="M3 21h18M6 21V3h12v18m-4-9h.3"/>',room:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v8h8"/>'};function Hs(o){return`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${Object.hasOwn(ci,o)?ci[o]:ci.bulb}</svg>`}var hi="sample:"+Be,Ua=`
:host {
  display: block;
  container-type: inline-size;
  color: var(--primary-text-color, #222);
  font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif);
}
.form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 4px 0;
}
.row {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}
.row.inline {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
label {
  font-size: 13px;
  font-weight: 600;
  color: var(--primary-text-color, #222);
}
.hint {
  font-size: 12px;
  color: var(--secondary-text-color, #666);
  line-height: 1.45;
}
select, input[type="text"] {
  width: 100%;
  box-sizing: border-box;
  padding: 9px 10px;
  border-radius: 8px;
  border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
  background: var(--card-background-color, #fff);
  color: var(--primary-text-color, #222);
  font: inherit;
  font-size: 14px;
}
select:focus, input[type="text"]:focus {
  outline: 2px solid var(--primary-color, #03a9f4);
  outline-offset: -1px;
}
.plan-bar {
  display: flex;
  gap: 8px;
  align-items: center;
}
.plan-bar select {
  min-width: 0;
  flex: 1;
}
button.ghost {
  padding: 8px 11px;
  border-radius: 8px;
  border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
  background: transparent;
  color: var(--primary-text-color, #222);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  white-space: nowrap;
}
button.ghost:hover {
  background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
}
.check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
  cursor: pointer;
}
.check input {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  accent-color: var(--primary-color, #03a9f4);
}
.studio-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
  font-size: 12.5px;
  line-height: 1.4;
}
.studio-banner a {
  color: var(--primary-color, #03a9f4);
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}
.studio-banner a:hover {
  text-decoration: underline;
}
@container (max-width: 480px) {
  .studio-banner { flex-wrap: wrap; }
  .grid {
    grid-template-columns: 1fr;
  }
}
`,di=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._config={},this._hass=null,this._plans=null,this._loadingPlans=!1,this._planError=null}setConfig(t){this._config={...t||{}},this._render()}set hass(t){let e=this._hass?.connection!==t?.connection||!this._online;this._hass=t,this._online=!!t?.callWS&&t.connected!==!1&&t.connection?.connected!==!1,this._online?e&&this._fetchPlans():(this._request=null,this._loadingPlans=!1,this._planError=!0,this.shadowRoot.childElementCount&&this._renderPlans()),(!this.shadowRoot.childElementCount||this._renderedChinese!==this._zh())&&this._render(!0)}_zh(){return eo(Mo(this._hass,this._config.language))}_tr(t,e){return this._zh()?t:e}async _fetchPlans(){if(!this._online)return;let t=this._request={};this._loadingPlans=!0,this._planError=null,this.shadowRoot.childElementCount&&this._renderPlans();try{let e=await this._hass.callWS({type:"house_control/plans/list"});t===this._request&&(this._plans=Array.isArray(e?.plans)?e.plans:[])}catch{t===this._request&&(this._planError=!0)}finally{t===this._request&&(this._loadingPlans=!1,this._renderPlans())}}_emit(t){let e={...this._config,...t};for(let s of["plan_id","sample","title","theme","language"])e[s]||delete e[s];e.view_mode==="isometric"&&delete e.view_mode,e.low_quality||delete e.low_quality,e.show_draft||delete e.show_draft,this._config=e,"language"in t&&this._renderedChinese!==this._zh()&&this._render(!0),("plan_id"in t||"show_draft"in t)&&this._renderPlans(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}_render(t=!1){let e=this._config||{},s=this.shadowRoot,i=t&&s.querySelector("#hc-title"),n=i&&s.activeElement===i;this._renderedChinese=this._zh(),this.lang=this._renderedChinese?"zh-Hans":"en",s.innerHTML=`<style>${Ua}</style>
      <div class="form">
        <div class="row">
          <label for="hc-plan">${this._tr("3D \u6237\u578B","3D floor plan")}</label>
          <div class="plan-bar">
            <select id="hc-plan"></select>
            <button class="ghost" type="button" id="hc-refresh">${this._tr("\u5237\u65B0","Refresh")}</button>
          </div>
          <span class="hint" id="hc-plan-hint"></span>
        </div>

        <div class="row">
          <label for="hc-title">${this._tr("\u5361\u7247\u6807\u9898\uFF08\u53EF\u9009\uFF09","Card title (optional)")}</label>
          <input id="hc-title" type="text" placeholder="${this._tr("\u9ED8\u8BA4\u4F7F\u7528\u6237\u578B\u540D\u79F0","Use the floor plan name")}">
        </div>

        <div class="grid">
          <div class="row">
            <label for="hc-theme">${this._tr("\u5916\u89C2","Theme")}</label>
            <select id="hc-theme">
              <option value="">${this._tr("\u8DDF\u968F\u6237\u578B\u8BBE\u7F6E","Use plan theme")}</option>
              <option value="natural">${this._tr("\u81EA\u7136","Natural")}</option>
              <option value="night">${this._tr("\u591C\u95F4","Night")}</option>
            </select>
          </div>

          <div class="row">
            <label for="hc-view">${this._tr("\u9ED8\u8BA4\u89C6\u89D2","Default view")}</label>
            <select id="hc-view">
              <option value="isometric">3D</option>
              <option value="top">${this._tr("\u4FEF\u89C6","Top view")}</option>
            </select>
          </div>

          <div class="row">
            <label for="hc-lang">${this._tr("\u754C\u9762\u8BED\u8A00","Language")}</label>
            <select id="hc-lang">
              <option value="">${this._tr("\u8DDF\u968F Home Assistant","Follow Home Assistant")}</option>
              <option value="zh-Hans">${this._tr("\u7B80\u4F53\u4E2D\u6587","Simplified Chinese")}</option>
              <option value="en">English</option>
            </select>
          </div>

          <div class="row" style="justify-content: flex-end;">
            <label class="check">
              <input id="hc-lowq" type="checkbox">
              <span>${this._tr("\u964D\u4F4E\u753B\u8D28\u4EE5\u8282\u7701\u7535\u91CF","Reduce graphics quality to save power")}</span>
            </label>
            <label class="check">
              <input id="hc-draft" type="checkbox">
              <span>${this._tr("\u4F18\u5148\u663E\u793A\u672A\u53D1\u5E03\u8349\u7A3F","Show unpublished draft")}</span>
            </label>
          </div>
        </div>

        <div class="studio-banner">
          <span>${this._tr("\u5728\u5DE5\u4F5C\u53F0\u91CC\u53EF\u4EE5\u521B\u5EFA\u6237\u578B\u3001\u8C03\u6574\u5BB6\u5177\u4F4D\u7F6E\u548C\u7ED1\u5B9A\u706F\u5149\u3002","Create floor plans, move furniture and link lights in Studio.")}</span>
          <a href="/house-control">${this._tr("\u6253\u5F00 3D \u5DE5\u4F5C\u53F0 \u2192","Open 3D Studio \u2192")}</a>
        </div>
      </div>`,this._renderPlans();let r=s.querySelector("#hc-plan"),a=s.querySelector("#hc-title"),c=s.querySelector("#hc-theme"),u=s.querySelector("#hc-view"),h=s.querySelector("#hc-lang"),p=s.querySelector("#hc-lowq"),f=s.querySelector("#hc-draft");a.value=i?i.value:e.title||"",n&&(a.focus({preventScroll:!0}),a.setSelectionRange(i.selectionStart,i.selectionEnd)),c.value=e.theme==="architectural"?"natural":e.theme||"",u.value=e.view_mode||"isometric",h.value=e.language?this._tr("zh-Hans","en"):"",p.checked=!!e.low_quality,f.checked=e.show_draft===!0,r.onchange=()=>{let m=r.value===hi;this._emit({plan_id:m?void 0:r.value,sample:m?Be:void 0,show_draft:!1})},a.onchange=()=>this._emit({title:a.value.trim()}),c.onchange=()=>this._emit({theme:c.value}),u.onchange=()=>this._emit({view_mode:u.value}),h.onchange=()=>this._emit({language:h.value}),p.onchange=()=>this._emit({low_quality:p.checked}),f.onchange=()=>this._emit({show_draft:f.checked}),s.querySelector("#hc-refresh").onclick=()=>this._fetchPlans()}_renderPlans(){let t=this.shadowRoot,e=this._plans||[],s=this._config.plan_id||"",i=e.find(p=>p.id===s);t.querySelector("#hc-refresh").disabled=this._loadingPlans||!this._online;let n=t.querySelector("#hc-plan");n.replaceChildren();let r=!s&&!this._config.plan&&this._config.sample===Be,a=Object.keys(this._config.bindings||{}).length>0;(r||!this._config.plan&&!a)&&n.add(new Option(this._tr("\u5357\u7A97\uFF0872 m\xB2 \u793A\u4F8B\uFF09","Southlight (72 m\xB2 sample)"),hi));let c=this._config.plan?this._tr("YAML \u5185\u8054\u6237\u578B","Inline YAML plan"):a?this._tr("\u7ECF\u5178\u516C\u5BD3\uFF08\u5DF2\u6709\u7ED1\u5B9A\uFF09","Classic Studio (linked)"):this._tr("\u7ECF\u5178\u516C\u5BD3\uFF086 \u4E2A\u706F\u4F4D\uFF09","Classic Studio (6 lights)");(this._config.plan||a||!r&&!s)&&n.add(new Option(c,""));for(let p of e){let f=p.hasPublished?p.hasDraft?this._tr("\uFF08\u6709\u672A\u53D1\u5E03\u7684\u4FEE\u6539\uFF09"," (unpublished changes)"):this._tr("\uFF08\u5DF2\u53D1\u5E03\uFF09"," (published)"):this._tr("\uFF08\u4EC5\u8349\u7A3F\uFF09"," (draft only)");n.add(new Option(`${p.name||p.id} \u2014 ${p.id}${f}`,p.id))}if(s&&!i){let p=this._loadingPlans||this._planError||!this._plans?"":this._tr("\uFF08\u672A\u627E\u5230\uFF09"," (not found)");n.add(new Option(s+p,s))}n.value=r?hi:s;let u=t.querySelector("#hc-draft");u.disabled=!s,u.checked=this._config.show_draft===!0;let h=t.querySelector("#hc-plan-hint");this._loadingPlans||!this._plans&&!this._planError?h.textContent=this._tr("\u6B63\u5728\u52A0\u8F7D\u5DF2\u4FDD\u5B58\u7684\u6237\u578B\u2026","Loading saved plans\u2026"):this._planError?h.textContent=this._tr("\u65E0\u6CD5\u5237\u65B0\u6237\u578B\u5217\u8868\uFF0C\u8BF7\u68C0\u67E5\u8FDE\u63A5\u548C Arvol \u96C6\u6210\u540E\u91CD\u8BD5\u3002","Could not refresh plans. Check the connection and Arvol integration, then retry."):r?h.textContent=this._tr("\u793A\u4F8B\u91CC\u7684\u706F\u53EA\u7528\u4E8E\u6F14\u793A\u3002\u8981\u63A7\u5236\u5BB6\u91CC\u7684\u706F\uFF0C\u8BF7\u9009\u62E9\u5DF2\u7ED1\u5B9A\u706F\u5149\u7684\u6237\u578B\u3002","Sample lights are simulated locally. Select a saved plan to control linked devices."):i?.hasDraft&&!i.hasPublished&&this._config.show_draft!==!0?h.textContent=this._tr("\u8FD9\u4E2A\u6237\u578B\u8FD8\u6CA1\u53D1\u5E03\u3002\u8BF7\u5148\u53D1\u5E03\uFF0C\u6216\u52FE\u9009\u300C\u4F18\u5148\u663E\u793A\u672A\u53D1\u5E03\u8349\u7A3F\u300D\u3002","This floor plan is still a draft. Publish it or select \u201CShow unpublished draft\u201D below."):e.length?h.textContent=this._tr(`\u5171 ${e.length} \u4E2A\u6237\u578B\u3002\u53D1\u5E03\u6237\u578B\u6216\u66F4\u6539\u706F\u5149\u7ED1\u5B9A\u540E\uFF0C\u5361\u7247\u4F1A\u81EA\u52A8\u66F4\u65B0\u3002`,`${e.length} saved ${e.length===1?"plan":"plans"}. The card updates when you publish a plan or change its linked lights.`):h.textContent=this._tr("\u8FD8\u6CA1\u6709\u6237\u578B\u3002\u6253\u5F00\u4FA7\u8FB9\u680F\u7684 Arvol \u5DE5\u4F5C\u53F0\uFF0C\u7528 AI \u521B\u5EFA\u6216\u4ECE\u6587\u4EF6\u5BFC\u5165\u3002","No saved plans yet. Open Arvol in the sidebar to create one with AI or import a plan.")}};customElements.get("ha-house-control-editor")||customElements.define("ha-house-control-editor",di);var Cs=`:host {
  display:block; min-width:0; color-scheme:dark;
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;
}
*,*:before,*:after {box-sizing:border-box}
ha-card {
  display:block; overflow:hidden; container-type:inline-size; isolation:isolate;
  background:#1c1d20; color:#f7f6f3; border:1px solid #ffffff14;
  border-radius:26px; font:14px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;
}
[hidden] {display:none!important}
/* Give the size-contained switchboard a definite canvas even in auto-height HA sections. */
.board-card {
  border-radius:var(--ha-card-border-radius,16px);
  --rail-left:var(--safe-area-inset-left,env(safe-area-inset-left,0px));
  --rail-right:var(--safe-area-inset-right,env(safe-area-inset-right,0px));
  --rail-bottom:var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px));
  --viewport-limit:calc(100dvh - 2px);
}
.board-card .rail-probe {
  position:absolute;inset:0 auto auto 0;visibility:hidden;pointer-events:none;
  width:var(--rail-right);height:var(--rail-left);
}
.board-card #hc-switchboard {
  --left:max(0px,calc(var(--rail-left) - var(--hc-left,0px)));
  --side:max(0px,calc(var(--rail-right) - var(--hc-right,0px)));
  /* Only reserve the part of the inset inside a viewport-height card. */
  --safe-bottom:clamp(0px,calc(100cqh + var(--rail-bottom) - var(--viewport-limit)),var(--rail-bottom));
}
.board-card .layout {
  width:100%;height:clamp(570px,calc(330px + 82cqw),740px);
  max-height:max(420px,var(--viewport-limit));
}
@container (min-width:688px) {
  .board-card .layout {height:clamp(560px,60cqw,740px)}
}
:where(.legacy,.message,.plan-status) :is(button,select,input) {font:inherit;color:inherit;background:none;border:0;margin:0;padding:0;cursor:pointer}
:where(.legacy,.message,.plan-status) :is(button,select) {touch-action:manipulation;-webkit-tap-highlight-color:transparent}
:where(.legacy) button {transition:background 160ms, color 160ms, transform 160ms}
:where(.legacy,.message,.plan-status) :is(button,input):disabled {cursor:default}
:where(.legacy) button:enabled:active {transform:scale(.966)}
:focus-visible {outline:2px solid #ffe6ba;outline-offset:-2px}
:where(.legacy) svg {width:20px;height:20px;flex-shrink:0;display:block}
.layout {--pad:clamp(14px,3.3cqw,24px);--gap:clamp(9px,1.7cqw,14px);background:#1b1c20}
.scene {min-width:0;display:flex;flex-direction:column;position:relative;isolation:isolate;background:radial-gradient(ellipse farthest-side at 47% 42%,#403c39,#1b1c20 100%)}
:where(.legacy) header {display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 9px;align-items:center;padding:var(--pad) var(--pad) 0;position:relative;z-index:1}
.name {display:flex;align-items:center;gap:9px;min-width:0}
:where(.legacy) h2 {font-size:clamp(22px,3.8cqw,28px);font-weight:640;line-height:1.2;letter-spacing:-.6px;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.status {color:#d1d0ce;line-height:1.6;flex:none;font-size:11px;padding:1px 7px;border-radius:7px;border:1px solid #ffffff20;background:#ffffff08}
.summary {grid-column:1;font-size:13px;color:#c4c1be}
.actions {grid-column:2;grid-row:1/3;display:flex;align-items:center;gap:9px}
:where(.legacy) header button,:where(.legacy) select {display:grid;place-content:center;background:#ffffff0b;border:1px solid #ffffff14;border-radius:50%;width:39px;height:39px;color:#ebe9e6;flex:none}
:where(.legacy) select {max-width:19cqw;width:auto;border-radius:16px;padding:0 6px;font-size:13px;background:#353639}
.stage {position:relative;height:clamp(248px,69cqw,530px)}
.stage:before {content:'';position:absolute;inset:11% 3% 1%;background:radial-gradient(ellipse at 50% 65%,#000b,transparent 67%);pointer-events:none}
:where(.legacy) canvas {width:100%;height:100%;display:block;touch-action:none;cursor:grab;mix-blend-mode:screen;position:relative;mask-image:linear-gradient(transparent,#000 5%,#000 95%,transparent)}
:where(.legacy) canvas:active {cursor:grabbing}
.lighting {padding:4px var(--pad) var(--pad);min-width:0}
.rooms {display:flex;align-items:center;gap:5px;overflow-x:auto;padding:4px;background:#1111137d;box-shadow:inset 0 0 0 1px #ffffff07;border-radius:16px;margin:0 0 var(--gap);scrollbar-width:none}
.rooms::-webkit-scrollbar {display:none}
.rooms button {display:flex;gap:7px;flex:1 0 auto;align-items:center;justify-content:center;padding:0 11px;min-height:38px;white-space:nowrap;font-weight:520;font-size:14px;line-height:1.2;border-radius:12px;color:#b6b5b8}
.rooms button[aria-pressed=true] {color:#fff;background:#434345;box-shadow:inset 0 1px 0 #ffffff18,0 1px 6px #0003}
.rooms svg {width:17px;height:17px}
.controls {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--gap)}
.tile {
  --accent:#a3a5ac;--px:clamp(14px,2.5cqw,19px);--radius:20px;
  position:relative;border-radius:var(--radius);min-width:0;height:123px;overflow:hidden;
  background:linear-gradient(128deg,#333437,#28292d);box-shadow:inset 0 0 0 1px #ffffff0e,0 2px 4px #0000000a;
  transition:box-shadow .2s;
}
.tile.on {
  --accent:color-mix(in srgb,var(--hue) 84%,#fff);
  background:radial-gradient(ellipse farthest-corner at 7% 4%,color-mix(in srgb,var(--hue) 13%,transparent),transparent 94%),#2d2c2b;
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--hue) 16%,transparent),0 2px 4px #0000000a;
}
.tile button {width:100%;height:100%;display:flex;flex-direction:column;text-align:left;align-items:stretch;padding:15px var(--px) 0;border-radius:inherit}
.top,.label {display:flex;align-items:center;justify-content:space-between;gap:6px}
.icon {width:35px;height:35px;border-radius:50%;background:#ffffff0c;color:var(--accent);display:grid;place-items:center}
.icon svg {width:23px;height:23px}
.on .icon {background:color-mix(in srgb,var(--hue) 12%,transparent);box-shadow:0 0 22px color-mix(in srgb,var(--hue) 10%,transparent)}
.on .shade {fill:currentColor;fill-opacity:.68}
.switch {width:33px;height:20px;padding:3px;display:flex;align-items:center;background:#56575b;border-radius:16px;transition:background .2s}
.switch:after {content:'';width:14px;height:14px;background:#e5e4e6;box-shadow:0 1px 3px #0002;border-radius:50%;transition:transform .2s}
.on .switch {background:var(--accent)}
.on .switch:after {transform:translateX(13px);background:#373028}
.label {margin-top:12px;line-height:1.3}
.label b {font-size:15px;font-weight:540;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.label small {font-size:13px;white-space:nowrap;color:var(--accent);font-variant-numeric:tabular-nums}
.tile:not(.adjustable):after {content:'';position:absolute;bottom:18px;left:var(--px);right:var(--px);height:5px;border-radius:9px;background:#ffffff0f;pointer-events:none}
.tile.on:not(.adjustable):after {background:var(--accent)}
.unavailable {opacity:.64}
.unavailable .switch {visibility:hidden}
:where(.legacy) input[type=range] {
  position:absolute;left:var(--px);bottom:1px;width:calc(100% - 2 * var(--px));height:39px;
  appearance:none;touch-action:pan-y;cursor:ew-resize;
  --track:linear-gradient(to right,var(--hue),var(--accent) var(--value),#ffffff24 var(--value));
}
:where(.legacy) input::-webkit-slider-runnable-track {background:var(--track);border-radius:9px;height:5px}
:where(.legacy) input::-webkit-slider-thumb {appearance:none;box-sizing:border-box;border-radius:50%;width:13px;height:13px;margin-top:-4px;background:#fff7eb;box-shadow:0 1px 5px #0004}
:where(.legacy) input::-moz-range-track {background:var(--track);border-radius:9px;height:5px}
:where(.legacy) input::-moz-range-thumb {border:none;border-radius:50%;width:13px;height:13px;background:#fff7eb;box-shadow:0 1px 5px #0004}
.message,.plan-status {display:flex;align-items:center;justify-content:space-between;gap:12px;padding:var(--pad,16px);grid-column:1/-1;overflow-wrap:anywhere}
.message {color:#ffd69a}
.message button,.plan-status button {flex:none;min-height:40px;padding:0 12px;background:#ffffff14;border-radius:12px}
.controls .hovered {box-shadow:inset 0 0 0 1px var(--accent)}
@media (hover:hover) {
  :where(.legacy) header button:hover,.rooms button:hover {background:#ffffff16;color:white}
  .tile:not(.unavailable):hover {box-shadow:inset 0 0 0 1px #ffffff46}
}
@container (max-width:544px) {
  .controls {grid-template-columns:repeat(2,minmax(0,1fr))}
  .tile {height:111px;--radius:17px}
  .tile button {padding-top:11px}
  .icon {width:32px;height:32px}
  .icon svg {width:21px;height:21px}
  .label {margin-top:8px}
  .label b {font-size:14px}
  .label small {font-size:12px}
  .rooms {gap:2px}
  .legacy header:has(select:not([hidden])) {grid-template-columns:1fr}
  .legacy header:has(select:not([hidden])) .actions {grid-area:auto;justify-content:end}
  .legacy header:has(select:not([hidden])) select {flex:1;min-width:0;max-width:none}
  .rooms button {font-size:13px;gap:4px;padding:0 6px}
  .rooms svg {width:16px;height:16px}
}
@container (max-width:350px){
  .rooms svg {display:none}
  .tile {--px:10px}
  .label b {font-size:13px}
  :where(.legacy) header {column-gap:4px}
  .actions {gap:5px}
  :where(.legacy) header button {width:34px;height:34px}
}
@container (max-width:300px) {
  :where(.legacy) header {grid-template-columns:1fr}
  .actions {grid-area:auto;justify-content:end}
  .controls {grid-template-columns:minmax(0,1fr)}
  .name {flex-wrap:wrap;gap:4px}
}
@container (min-width:940px) {
  .legacy:not(.expanded,.flat) {display:grid;grid-template-columns: minmax(0,1fr) clamp(388px,40cqw,510px)}
  .scene {align-self:start}
  :where(.legacy) header {padding:24px 18px 0 28px}
  .lighting {padding:24px 24px 24px 12px;align-self:start}
  .controls {grid-template-columns:repeat(2,minmax(0,1fr))}
  .tile {height:125px;--px:16px}
  .rooms button {padding:0 6px;gap:5px}
  .stage {height:clamp(422px,39cqw,504px)}
}
.controls.single {grid-template-columns:minmax(0,1fr)}
.single .tile {height:104px}
.single .tile button {flex-direction:row;align-items:center;padding:0 var(--px) 22px;gap:12px}
.single .tile:not(.adjustable) button {padding-bottom:0}
.single .tile:not(.adjustable):after {display:none}
.single .label {margin:0;flex:1;min-width:0;padding-right:48px}
.single .switch {position:absolute;right:var(--px)}
.single input[type=range] {bottom:5px}
.layout.expanded .stage {height:clamp(380px,72cqw,78vh)}
.layout.expanded .lighting {display:none}
.layout.flat .lighting {padding:var(--pad)}
@media (prefers-reduced-motion:reduce){*,*:after{transition:none!important}}
`;var er=o=>o==="architectural"?"natural":o,or={"main.ceiling":["\u4E3B\u706F","Pendant"],"main.bed":["\u5E8A\u5934\u706F","Bedside"],"main.desk":["\u4E66\u684C\u706F","Desk"],"main.shelf":["\u4E66\u67B6\u706F\u5E26","Shelf"],"bath.ceiling":["\u6D74\u5BA4\u706F","Bathroom"],"hall.ceiling":["\u7384\u5173\u706F","Hall"]},ui=class extends HTMLElement{static getStubConfig(){return{sample:Be}}static getConfigElement(){return document.createElement("ha-house-control-editor")}constructor(){super(),this.attachShadow({mode:"open"})}getCardSize(){return 12}setConfig(t){if(this.rawConfig&&this.configLanguage!==t.language&&[...Object.keys(this.rawConfig),...Object.keys(t)].every(s=>s==="language"||this.rawConfig[s]===t[s])){this.rawConfig=t,this.configLanguage=t.language,this.isConnected?this.tiles?this._syncLanguage():this.planId&&this._renderPlanStatus():this._localizeSample();return}let e=t.plan_id?null:_s(t,{chinese:eo(Mo(this.home,t.language))});this._disconnectPlan(),this.stop(),this.rawConfig=t,this.plan=e,this.titleText=t.title,this.configLanguage=t.language,this.themeName=er(t.theme||e?.model.v1?.theme||"night"),this.lowQuality=!!t.low_quality,this.viewMode=t.view_mode||"isometric",this.showDraft=t.show_draft===!0,this.planId=t.plan_id||null,this.loadedPlanSource=null,this._bindLights(),this.planError=null,this.isConnected&&this._mount()}set hass(t){let e=this.home?.connection!==t?.connection;this.home=t,this.isConnected&&(this.planId&&((e||!this._online())&&this._disconnectPlan(),this._connectPlan()),this.tiles&&(this.chinese!==this.useChinese()?this._syncLanguage():this.sync()))}_online(){return Ki(this.home)}_bindLights(){this._lights?.dispose(),this._lights=this.plan&&Yi(this.plan,Ji(()=>this.home,()=>!this.planError&&!this._refreshing),()=>{this.tiles&&this._renderLights()}),this.store=this._lights?.store}_mount(){this.plan&&!this._lights&&this._bindLights(),this.plan&&this.start(),this.planId&&this._connectPlan()}_connectPlan(){this._online()&&this.home?.callWS&&(this._planSubToken||this._subscribePlanEvents(),this._planRequest||this._loadPlanFromHA()),this.plan||this._renderPlanStatus()}_disconnectPlan(){this._planRequest=null,this._refreshing=!1,this._unsubscribePlanEvents()}_renderPlanStatus(){let t=[this._online(),this.planError,this.useChinese()].join("/");if(this._statusKey===t)return;this._statusKey=t,this.lang=this.useChinese()?"zh-Hans":"en";let e=(r,a)=>this.useChinese()?r:a,s=this.shadowRoot;s.innerHTML=`<style></style><ha-card><div class="plan-status">
      <span role="status"></span><button type="button" hidden></button>
    </div></ha-card>`,s.querySelector("style").textContent=Cs;let i=s.querySelector("button");i.textContent=e("\u91CD\u8BD5","Retry"),i.hidden=!this.planError||!this._online(),i.onclick=()=>this._loadPlanFromHA();let n=this._online()?this.planError?this.planError==="not_found"&&!this.showDraft?e("\u627E\u4E0D\u5230\u5DF2\u53D1\u5E03\u7684\u6237\u578B\u3002\u8BF7\u68C0\u67E5\u6237\u578B ID\u3002\u5982\u679C\u53EA\u6709\u8349\u7A3F\uFF0C\u8BF7\u5148\u53D1\u5E03\uFF0C\u6216\u5728\u5361\u7247\u8BBE\u7F6E\u91CC\u52FE\u9009\u300C\u4F18\u5148\u663E\u793A\u672A\u53D1\u5E03\u8349\u7A3F\u300D\u3002","No published floor plan found. Check the plan ID, publish the draft or select \u201CShow unpublished draft\u201D in the card settings."):e("\u6237\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u96C6\u6210\u548C\u6237\u578B\u914D\u7F6E\u3002","Could not load the floor plan. Check the integration and card settings."):e("\u6B63\u5728\u52A0\u8F7D\u6237\u578B\u2026","Loading floor plan\u2026"):e("\u7B49\u5F85\u8FDE\u63A5 Home Assistant\u2026","Waiting for Home Assistant\u2026");s.querySelector("span").textContent=n}async _loadPlanFromHA(){if(!this.isConnected||!this.planId||!this.home?.callWS||!this._online())return;let t=this._planRequest={};this.plan?(this.board?.resetBindings?.(),this._refreshing=!0,this._refreshControls()):(this.planError=null,this._renderPlanStatus());try{let{plan:e,source:s}=await tr(this.home,this.rawConfig);if(this._planRequest!==t)return;this.stop(),this._refreshing=!1,this.plan=e,this.planError=null,this.loadedPlanSource=s,this.themeName=er(this.rawConfig.theme||e.model.v1?.theme||"natural"),this._bindLights(),this.start()}catch(e){if(this._planRequest!==t)return;this._refreshing=!1,this.planError=e?.code||"error",!this.plan||this.planError==="not_found"?(this.stop(),this.plan=null,this._bindLights(),this._renderPlanStatus()):this._showRefreshError()}}_showRefreshError(){this.notice("\u6237\u578B\u66F4\u65B0\u5931\u8D25\uFF0C\u663E\u793A\u4E0A\u6B21\u52A0\u8F7D\u7684\u7248\u672C\u3002","Could not refresh the floor plan. Showing the previous version.");let t=document.createElement("button");t.type="button",t.textContent=this.tr("\u91CD\u8BD5","Retry"),t.onclick=()=>this._loadPlanFromHA(),this.message.append(t),this._refreshControls()}_subscribePlanEvents(){if(!this.planId||!this.home?.connection?.subscribeEvents)return;let t={};this._planSubToken=t,this.home.connection.subscribeEvents(e=>{if(this._planSubToken!==t)return;let s=e?.data||{};if(s.plan_id&&s.plan_id!==this.planId)return;let i=s.action||"updated";if(i==="deleted"&&s.plan_id===this.planId){this._planRequest=null,this.stop(),this._lights?.dispose(),this.plan=this.store=this._lights=this.loadedPlanSource=null,this.planError="not_found",this._renderPlanStatus();return}(this.showDraft||this.loadedPlanSource==="draft"||["published","bindings_saved","updated"].includes(i))&&this._loadPlanFromHA()},"house_control_plan_updated").then(e=>{if(this._planSubToken===t)this._planEventUnsub=e;else return e?.()}).catch(()=>{this._planSubToken===t&&(this._subRetry=setTimeout(()=>{this._planSubToken!==t||!this.isConnected||!this._online()||(this._subscribePlanEvents(),this._loadPlanFromHA())},3e4))})}_unsubscribePlanEvents(){clearTimeout(this._subRetry),this._planSubToken=null;try{this._planEventUnsub?.()?.catch?.(()=>{})}catch{}this._planEventUnsub=null}connectedCallback(){this.rawConfig&&this._mount()}disconnectedCallback(){this._disconnectPlan(),this.stop(),this._lights?.dispose(),this._lights=this.store=null}stop(){this._statusKey=null,this._viewportWatch?.dispose(),this._viewportWatch=null,this.roomObserver?.disconnect(),this.observer?.disconnect(),this.visibility?.disconnect(),this.world?.dispose(),this.v1Unsub?.(),this.board?.destroy(),this.board=this.world=this.v1Unsub=this.tiles=null,this._legacyLabels=this._notice=null,this.online=void 0,this.shadowRoot.replaceChildren()}useChinese(){return eo(Mo(this.home,this.configLanguage))}_localizeSample(){let t=this.useChinese();if(!this.plan?.sample||this.plan.chinese===t)return;let e=_s(this.rawConfig,{chinese:t});Object.assign(this.plan.model,e.model),this.plan.chinese=t}_syncLanguage(){this.chinese=this.useChinese(),this.lang=this.chinese?"zh-Hans":"en",this._localizeSample(),this.board?.setLanguage(this.chinese),this._legacyLabels?.(),this.board||this._syncEditButton(),this._lights.sync()||this._renderLights(),this.planError?this._showRefreshError():this._notice&&this.notice(...this._notice)}start(){this.chinese=this.useChinese(),this.lang=this.chinese?"zh-Hans":"en",this._localizeSample();let{model:t,links:e,builtin:s,demo:i,isV1:n}=this.plan,r=this.shadowRoot,a=this.tr=(b,x)=>this.chinese?b:x;if(n)return this._startBoard();r.innerHTML=`<style></style><ha-card>
      <div class="layout legacy">
        <section class="scene">
          <header>
            <div class="name"><h2></h2><small class="status"></small></div>
            <div class="summary"></div>
            <div class="actions">
              <select hidden></select>
              <button class="edit" type="button" hidden></button>
              <button class="reset" type="button"></button>
              <button class="expand" type="button"></button>
            </div>
          </header>
          <div class="stage"><canvas></canvas></div>
        </section>
        <section class="lighting">
          <nav class="rooms"></nav>
          <div class="controls"></div>
        </section>
        <div class="message" role="status" hidden></div>
      </div>
    </ha-card>`;let c=b=>r.querySelector(b);c("style").textContent=Cs,this.hint=c(".status"),this.message=c(".message"),this.plan.hasStaleBindings&&this.notice("\u90E8\u5206\u5DF2\u7ED1\u5B9A\u7684\u706F\u4F4D\u4E0D\u5728\u8FD9\u4E2A\u7248\u672C\u91CC\uFF0C\u8BF7\u5230\u5DE5\u4F5C\u53F0\u68C0\u67E5\u706F\u5149\u7ED1\u5B9A\u3002","Some linked lights are missing from this version. Check the links in Studio.");let u=this.editBtn=c(".edit"),h=c(".reset"),p=c(".expand"),f=(b,x,A)=>{b.innerHTML=Hs(x),b.setAttribute("aria-label",A),b.title=A};u.onclick=()=>this._openEditor(),this._syncEditButton(),h.onclick=()=>{this.selectRoom(null),this.world?.resetView()};let m=b=>{c(".layout").classList.toggle("expanded",b),p.setAttribute("aria-pressed",String(b)),b?f(p,"collapse",a("\u663E\u793A\u706F\u5149\u63A7\u5236","Show controls")):f(p,"expand",a("\u653E\u5927\u6237\u578B","Expand model"))};p.onclick=()=>m(p.getAttribute("aria-pressed")!=="true"),c(".layout").onkeydown=b=>{b.key==="Escape"&&m(!1)};let y=c("select");y.hidden=t.levels.length<2;for(let b of t.levels)y.add(new Option(b.name||b.id,b.id));y.onchange=()=>{this.selectRoom(null),this.world?.setLevel(y.value),this.updateRooms(y.value)},this.tiles=new Map,this.roomButtons=new Map,this.level=t.levels[0].id,this.showHover=b=>{this.tiles.get(this.hovered)?.tile.classList.remove("hovered"),this.hovered=b,this.tiles.get(b)?.tile.classList.add("hovered")};for(let b of t.lights){if(!i&&!e.has(b.id))continue;let x=document.createElement("div");x.className="tile";let A=s&&b.id==="main.desk"?"desk":b.type;x.innerHTML=`<button type="button">
        <span class="top"><span class="icon">${Hs(A)}</span><span class="switch" aria-hidden="true"></span></span>
        <span class="label"><b></b><small></small></span>
      </button><input type="range" min="1" max="100" hidden>`;let S=x.querySelector("button"),M=x.querySelector("input"),V=x.querySelector("small");M.oninput=()=>{V.textContent=M.value+"%",M.style.setProperty("--value",M.value+"%")},M.onchange=()=>this.send(b.id,M.valueAsNumber),S.onclick=()=>this.send(b.id),x.onpointerenter=j=>{j.pointerType!=="touch"&&this.highlight(b.id,1)},x.onpointerleave=()=>this.highlight(b.id,0),this.tiles.set(b.id,{tile:x,button:S,input:M,info:V,lamp:b}),c(".controls").append(x)}let R=c("canvas");this._legacyLabels=()=>{c("h2").textContent=this.titleText||(s?a("\u6211\u7684\u516C\u5BD3","Studio"):t.name),f(u,"edit",a("\u7F16\u8F91\u6B64\u6237\u578B","Edit floor plan")),f(h,"reset",a("\u91CD\u7F6E\u89C6\u89D2","Reset view")),m(p.getAttribute("aria-pressed")==="true"),y.setAttribute("aria-label",a("\u697C\u5C42","Floor")),R.setAttribute("aria-label",a("\u4E09\u7EF4\u6237\u578B","3D floor plan"));for(let b of this.tiles.values()){let{lamp:x,tile:A,button:S,input:M}=b;b.name=s&&or[x.id]?a(...or[x.id]):x.name,A.querySelector("b").textContent=S.title=b.name,M.setAttribute("aria-label",b.name+a("\u4EAE\u5EA6"," brightness"))}this.updateRooms(this.level,this.selectedRoom)},this.selectedRoom=null,this._legacyLabels(),this.roomObserver=new ResizeObserver(()=>this._revealRoom()),this.roomObserver.observe(c(".rooms")),this.sync(),this.planError&&this._showRefreshError();try{this.world=Kn(R,this.plan,this.store,{onPick:b=>{b?.kind==="light"?this.send(b.id):this.selectRoom(b?.id??null)},onHover:b=>{this.showHover(b?.id),R.title=this.tiles.get(b?.id)?.name??""},onLevel:b=>{y.value=b}}),this.world.setInsets(3,8),this.observer=new ResizeObserver(()=>this.world?.resize()),this.observer.observe(R),this.visibility=new IntersectionObserver(([b])=>this.world?.setRunning(b.isIntersecting)),this.visibility.observe(R),matchMedia("(prefers-reduced-motion: reduce)").matches||this.world.intro()}catch(b){console.warn("Arvol: renderer unavailable",b),c(".stage").hidden=h.hidden=p.hidden=!0,c(".layout").classList.add("flat"),this.notice("\u65E0\u6CD5\u663E\u793A\u4E09\u7EF4\u6237\u578B\uFF0C\u8BF7\u68C0\u67E5 WebGL 2 \u652F\u6301\u3002","3D view unavailable. Check WebGL 2 support.")}}_openEditor(t="edit"){if(!this.planId||!this.home?.user?.is_admin)return;let e=`/house-control?plan_id=${encodeURIComponent(this.planId)}&mode=${t}`;window.history.pushState(null,"",e),window.dispatchEvent(new Event("location-changed"))}_startBoard(){let{model:t,demo:e,links:s,hasStaleBindings:i}=this.plan,n=this.shadowRoot;n.innerHTML=`<style></style><ha-card class="board-card">
      <div class="rail-probe" aria-hidden="true"></div>
      <div class="layout"></div><div class="message" role="status" hidden></div>
    </ha-card>`,n.querySelector("style").textContent=Cs,this.message=n.querySelector(".message");let r=n.querySelector(".layout");this._viewportWatch=on(this,n.querySelector(".board-card"),()=>this.world?.resize()),this.level=t.levels[0].id,this.selectedRoom=null,this.expanded=!1,this.tiles=new Map(t.lights.filter(c=>e||s.has(c.id)).map(c=>[c.id,{lamp:c}]));let a=c=>{this.expanded=c,r.classList.toggle("expanded",c),this.board.setExpanded(c)};this.board=Zi(r,{chinese:this.chinese,onSend:(c,u)=>this.send(c,u),onGroup:c=>this._groupAction(c),onRoom:c=>this.selectRoom(c),onExpand:a,onEdit:()=>this._openEditor(),onGuide:()=>this._openEditor("guide"),onReset:()=>{this.selectRoom(null),this.world?.resetView()},onZoom:c=>this.world?.zoomBy(c),onTheme:c=>{this.themeName=c,this.world?.setTheme(c),this._updateBoard()},onView:c=>{this.viewMode=c,this.world?.setViewMode(c),this._updateBoard()},onFloor:c=>{t.levels.some(u=>u.id===c)&&(this.level=c,this.world?.setFloor(c),this.selectRoom(null))}}),this.sync(),i&&this.notice("\u90E8\u5206\u5DF2\u7ED1\u5B9A\u7684\u706F\u4F4D\u4E0D\u5728\u8FD9\u4E2A\u7248\u672C\u91CC\uFF0C\u8BF7\u5230\u5DE5\u4F5C\u53F0\u68C0\u67E5\u706F\u5149\u7ED1\u5B9A\u3002","Some linked lights are missing from this version. Check the links in Studio.");try{let c=this.world=$i(this.board.canvas,t.v1,{theme:this.themeName,lowQuality:this.lowQuality,viewMode:this.viewMode,onProject:(u,h,p)=>this.board?.project(u,h,p),onPick:u=>{u?.kind==="room"?this.selectRoom(u.id):u||this.selectRoom(null)},onLightToggle:u=>this._pickLight(u)});for(let[u,h]of Object.entries(this.store.state.lights))c.setLightState(u,h);this.v1Unsub=this.store.on(({id:u})=>c.setLightState(u,this.store.state.lights[u]))}catch(c){console.warn("Arvol: renderer unavailable",c),this.board.setUnavailable(!0)}this.planError&&this._showRefreshError()}_pickLight(t){let e=this.tiles.get(t)?.lamp;if(!e||e.level!==this.level)return;e.room!==this.selectedRoom&&this.selectRoom(e.room);let s=this.plan.links.get(t),n=Ko(this.plan,this.level,this.selectedRoom).find(r=>r.id===t||s&&this.plan.links.get(r.id)===s);n&&this.board.selectLight(n.id)}_groupAction(t){if(!(!this.board||!this._lights||this.planError||this._refreshing||!this.plan.demo&&!this._online()))return this._lights.groupAction(t)}_updateBoard(){let{model:t,links:e,demo:s}=this.plan,i=!!this.planError||!!this._refreshing,n=this._lights.controls(this.level,this.selectedRoom,i),r=this._lights.groups(this.level,i),c=[!s&&!this._online()&&this.tr("\u5DF2\u65AD\u5F00","Offline"),this.loadedPlanSource==="draft"&&this.tr("\u8349\u7A3F","Draft"),s&&this.tr("\u6F14\u793A","Demo")].filter(Boolean).join(this.tr("\uFF0C",", "));this.canEdit=!!(this.planId&&this.home?.user?.is_admin),this.board.update({planId:this.planId||t.v1.id,title:this.titleText||t.name,status:!e.size&&!s&&!this.plan.hasStaleBindings?this.tr("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"):this._lightStatus(n),hint:c,theme:this.themeName,view:this.viewMode,canEdit:this.canEdit,saved:this.canEdit,expanded:this.expanded,floors:t.levels,floorId:this.level,rooms:t.rooms.filter(u=>u.level===this.level),roomId:this.selectedRoom,lights:n,groups:r})}highlight(t,e){let s=this.world?.lights?.get(t);!s||s.hoverGoal===e||(s.hoverGoal=e,this.store.update(t,{}))}updateRooms(t,e=null){this.level=t;let s=this.shadowRoot.querySelector(".rooms");s.replaceChildren(),s.setAttribute("aria-label",this.tr("\u9009\u62E9\u623F\u95F4","Select a room")),this.roomButtons.clear();let i={main:["\u8D77\u5C45\u5BA4","Studio"],bath:["\u6D74\u5BA4","Bath"],hall:["\u7384\u5173","Hall"]},n=this.plan.model.rooms.filter(a=>a.level===t),r=(a,c,u)=>{let h=document.createElement("button");h.type="button",h.innerHTML=Hs(c),h.append(document.createTextNode(u)),h.onclick=()=>this.selectRoom(a),this.roomButtons.set(a,h),s.append(h)};r(null,"home",this.tr("\u5168\u90E8","All"));for(let a of n){let c=this.plan.builtin;r(a.id,c?a.id:"room",c?this.tr(...i[a.id]):a.name)}s.hidden=n.length<2,this.selectRoom(e)}selectRoom(t){if(this.board){let s=this.plan.model.rooms.some(i=>i.level===this.level&&i.id===t);this.selectedRoom=s?t:null,this.world?.focusRoom(this.selectedRoom),this._updateBoard();return}this.roomButtons.has(t)||(t=null),this.selectedRoom=t,this.world?.focus(t?{kind:"room",id:t}:null);for(let[s,i]of this.roomButtons)i.setAttribute("aria-pressed",String(s===t));this._revealRoom();let e=new Set(Ko(this.plan,this.level,t).map(s=>s.id));for(let{lamp:s,tile:i}of this.tiles.values())i.hidden=!e.has(s.id);this.summary()}_revealRoom(){let t=this.shadowRoot.querySelector(".rooms"),e=t?.querySelector("[aria-pressed=true]");if(!e||!t.clientWidth)return;let s=t.getBoundingClientRect(),i=e.getBoundingClientRect();i.left<s.left?t.scrollLeft+=i.left-s.left-4:i.right>s.right&&(t.scrollLeft+=i.right-s.right+4)}summary(){let t=[...this.tiles].filter(([,s])=>!s.tile.hidden),e=t.map(([s])=>this.store.state.lights[s]);this.shadowRoot.querySelector(".controls").classList.toggle("single",t.length===1),this.shadowRoot.querySelector(".summary").textContent=this._lightStatus(e)}_lightStatus(t){if(!this.plan.links.size&&this.plan.hasStaleBindings)return this.tr("\u6CA1\u6709\u6709\u6548\u7ED1\u5B9A","No valid bindings");if(!t.length)return this.selectedRoom?this.tr("\u6B64\u623F\u95F4\u6CA1\u6709\u53EF\u63A7\u706F\u5177","No controllable lights in this room"):this.tr("\u6B64\u697C\u5C42\u6CA1\u6709\u53EF\u63A7\u706F\u5177","No controllable lights on this floor");if(t.every(s=>!s.available))return this.tr("\u706F\u5177\u4E0D\u53EF\u7528","Lights unavailable");let e=t.filter(s=>s.on).length;return e?this.tr(e+" \u76CF\u706F\u4EAE\u7740",e+(e===1?" light on":" lights on")):this.tr("\u672A\u5F00\u706F","No lights on")}_refreshControls(){if(this.board)this._updateBoard();else for(let t of this.tiles.keys())this.paint(t)}notice(t,e){this._notice=t?[t,e]:null,this.message.textContent=this._notice?this.tr(t,e):"",this.message.hidden=!this._notice}_syncEditButton(){if(!this.editBtn)return;let t=!!this.home?.user?.is_admin;this.editBtn.hidden=!this.planId||!t}sync(){this.board||this._syncEditButton();let t=this.board&&this.canEdit!==!!(this.planId&&this.home?.user?.is_admin);!this._lights.sync()&&(t||this.online!==this._online())&&this._renderLights()}_renderLights(){let{demo:t}=this.plan,e=this.online=this._online();if(this._refreshControls(),this.board)return;this.summary();let s=this.loadedPlanSource==="draft";this.hint.hidden=!t&&e&&!s,this.hint.textContent=!e&&!t?this.tr("\u5DF2\u65AD\u5F00","Offline"):s&&t?this.tr("\u8349\u7A3F\u6F14\u793A","Draft demo"):s?this.tr("\u8349\u7A3F","Draft"):this.tr("\u6F14\u793A","Demo")}paint(t){let{tile:e,input:s,button:i,info:n}=this.tiles.get(t),r=this._lights.isBusy(t),a=this.store.state.lights[t],c=a.dimmable,u=Math.max(1,Math.round(a.brightness*100));e.classList.toggle("on",a.on),e.classList.toggle("unavailable",!a.available);let h=/^#[a-f0-9]{6}$/i.test(a.color)?a.color:a.temp>4700?"#bcddff":a.temp>3600?"#ffe4ae":"#ffc06e";e.style.setProperty("--hue",h),e.classList.toggle("adjustable",c&&a.on),i.setAttribute("aria-pressed",String(a.on)),i.disabled=s.disabled=!!r||!a.available||!!this.planError||!!this._refreshing,s.hidden=!c||!a.on,s.disabled||=!a.on,s.style.visibility=a.on?"visible":"hidden",s.matches(":active")||(s.value=u,s.style.setProperty("--value",u+"%")),n.textContent=a.available?a.on?c?u+"%":this.tr("\u5DF2\u6253\u5F00","On"):this.tr("\u5DF2\u5173\u95ED","Off"):this.tr("\u4E0D\u53EF\u7528","Unavailable")}async send(t,e){let s=this.tiles?.get(t),i=this._lights;if(!(!s||!i||i.isBusy(t)||s.button?.disabled||this.planError||this._refreshing)){this.plan.demo||this.notice("");try{await i.send(t,e)}catch{i===this._lights&&this.tiles?.get(t)===s&&!this.planError&&this.notice("\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u548C\u63A7\u5236\u6743\u9650\u3002","Could not control this light. Check the device and your permissions.")}}}};customElements.get("ha-house-control")||(customElements.define("ha-house-control",ui),(window.customCards??=[]).push({type:"ha-house-control",name:"Arvol",preview:!0,get description(){return eo(globalThis.document?.documentElement?.lang||void 0)?"\u5728 3D \u6237\u578B\u56FE\u4E0A\u63A7\u5236\u706F\u5149":"Control your lights on a 3D floor plan."}}));
