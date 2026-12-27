/*!
House Control for Home Assistant · https://github.com/waychane/ha-house-control

Based on House Control · https://github.com/0xProbabillity/house-control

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

Three.js · https://threejs.org/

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

js-yaml · https://github.com/nodeca/js-yaml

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
import{$ as Fo,A as qt,B as kt,C as Rt,D as Bo,E as Dt,F as ye,G as ct,H as A,I as co,J as je,K as Ye,L as vi,M as ho,N as Kt,O as nt,Oa as ki,P as Go,Q as Io,R as St,Ra as Pi,S as uo,Sa as Bi,T as Lo,Ta as Gi,U as Do,Ua as Ii,V as Uo,Va as As,W as bi,Wa as Vo,X as Ce,Xa as Li,Y as Oo,Z as at,_ as ue,a as ri,aa as Ei,b as Xe,ba as de,c as ai,ca as Pt,d as ce,da as xi,e as li,ea as J,f as ci,fa as yi,g as hi,ga as _s,h as Po,ha as Mi,i as ui,ia as Ae,j as di,ja as Ti,k as fi,ka as Ri,l as pi,la as Si,m as be,ma as Hi,n as Ie,na as fo,o as mi,oa as _i,p as Hs,pa as Ci,q as tt,qa as po,r as pt,ra as mo,s as k,sa as Ai,t as gi,ta as zi,u as Ee,ua as Cs,v as he,w as xe,x as F,y as N,z as wi}from"./shared-APS7GAZ6.js";var $e={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Xt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Dn=new Ti(-1,1,1,-1,0,1),zs=class extends Dt{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}},Un=new zs,ze=class{constructor(t){this._mesh=new A(Un,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Dn)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var No=class extends Xt{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Pt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=de.clone(t.uniforms),this.material=new Pt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ze(this.material)}render(t,e,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var go=class extends Xt{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,o){let i=t.getContext(),n=t.state;n.buffers.color.setMask(!1),n.buffers.depth.setMask(!1),n.buffers.color.setLocked(!0),n.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),n.buffers.stencil.setTest(!0),n.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),n.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),n.buffers.stencil.setClear(a),n.buffers.stencil.setLocked(!0),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),n.buffers.color.setLocked(!1),n.buffers.depth.setLocked(!1),n.buffers.color.setMask(!0),n.buffers.depth.setMask(!0),n.buffers.stencil.setLocked(!1),n.buffers.stencil.setFunc(i.EQUAL,1,4294967295),n.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),n.buffers.stencil.setLocked(!0)}},Wo=class extends Xt{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var qo=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let o=t.getSize(new pt);this._width=o.width,this._height=o.height,e=new he(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:be}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new No($e),this.copyPass.material.blending=ai,this.timer=new Hi}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),o=!1;for(let i=0,n=this.passes.length;i<n;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,o),r.needsSwap){if(o){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}go!==void 0&&(r instanceof go?o=!0:r instanceof Wo&&(o=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let o=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(o,i),this.renderTarget2.setSize(o,i);for(let n=0;n<this.passes.length;n++)this.passes[n].setSize(o,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Xo=class extends Xt{constructor(t,e,o=null,i=null,n=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=o,this.clearColor=i,this.clearAlpha=n,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new N}render(t,e,o){let i=t.autoClear;t.autoClear=!1;let n,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(n=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(n),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}};var Di={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new N(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ze=class s extends Xt{constructor(t,e=1,o,i){super(),this.strength=e,this.radius=o,this.threshold=i,this.resolution=t!==void 0?new pt(t.x,t.y):new pt(256,256),this.clearColor=new N(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new he(n,r,{type:be,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new he(n,r,{type:be,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new he(n,r,{type:be,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),n=Math.round(n/2),r=Math.round(r/2)}let a=Di;this.highPassUniforms=de.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];n=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new pt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=de.clone($e.uniforms),this.blendMaterial=new Pt({uniforms:this.copyUniforms,vertexShader:$e.vertexShader,fragmentShader:$e.fragmentShader,premultipliedAlpha:!0,blending:ce,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new N,this._oldClearAlpha=1,this._basic=new ct,this._fsQuad=new ze(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let o=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(o,i);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(o,i),this.renderTargetsVertical[n].setSize(o,i),this.separableBlurMaterials[n].uniforms.invSize.value=new pt(1/o,1/i),o=Math.round(o/2),i=Math.round(i/2)}render(t,e,o,i,n){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),n&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(o),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){let e=[],o=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(o*o))/o);let i=[],n=[];for(let r=1;r<t;r+=2){let a=e[r],c=r+1<t?e[r+1]:0,u=a+c;i.push((r*a+(r+1)*c)/u),n.push(u)}return new Pt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new pt(.5,.5)},direction:{value:new pt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:n}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Pt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ze.BlurDirectionX=new pt(1,0);Ze.BlurDirectionY=new pt(0,1);var wo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var vo=class extends Xt{constructor(){super(),this.isOutputPass=!0,this.uniforms=de.clone(wo.uniforms),this.material=new xi({name:wo.name,uniforms:this.uniforms,vertexShader:wo.vertexShader,fragmentShader:wo.fragmentShader}),this._fsQuad=new ze(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},gi.getTransfer(this._outputColorSpace)===mi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===li?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ci?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Po?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===di?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fi?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ui&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ui=new Map;function p(s,{rough:t=.85,metal:e=0,emissive:o=null,emissiveIntensity:i=1,opacity:n=1}={}){let r=[s,t,e,o,i,n].join("|"),a=Ui.get(r);return a||(a=new J({color:s,roughness:t,metalness:e}),o&&(a.emissive=new N(o),a.emissiveIntensity=i),n<1&&(a.transparent=!0,a.opacity=n),Ui.set(r,a)),a}function T(s,t,e,o,{r:i=.02}={}){let n=Math.max(0,Math.min(i,Math.min(s,t,e)/2-.001)),r=n>.002?new zi(s,t,e,2,n):new nt(s,t,e);return r.translate(0,t/2,0),new A(r,o)}function V(s,t,e,o,i=28){let n=new St(s,t,e,i);return n.translate(0,e/2,0),new A(n,o)}function g(s,t=0,e=0,o=0){return s.position.set(t,e,o),s}function Me(s){let t=s>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Oi=2.4;function Wi(s,t){let e=document.createElement("canvas");e.width=e.height=s,t(e.getContext("2d"),s);let o=new Kt(e);return o.wrapS=o.wrapT=pi,o.colorSpace=Ie,o.anisotropy=8,o}function qi(s,t){let e=new N(s),o={};return e.getHSL(o),e.setHSL(o.h,o.s,Math.min(1,Math.max(0,o.l+t))),`#${e.getHexString()}`}function Fi(s){return Wi(1024,(t,e)=>{let o=Me(s.length*97+s.charCodeAt(3)),i=16,n=e/i;for(let r=0;r<i;r++){let a=-o()*e*.5;for(;a<e;){let c=e*(.35+o()*.35);t.fillStyle=qi(s,(o()-.5)*.09),t.fillRect(a,r*n,c,n),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,r*n,1.5,n),t.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){let h=r*n+o()*n;t.beginPath(),t.moveTo(a,h),t.lineTo(a+c,h+(o()-.5)*3),t.stroke()}a+=c}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,r*n,e,1.5)}})}function Vi(s,t,e){return Wi(512,(o,i)=>{let n=Me(t*31+s.charCodeAt(2)),r=i/t;o.fillStyle=e,o.fillRect(0,0,i,i);for(let a=0;a<t;a++)for(let c=0;c<t;c++)o.fillStyle=qi(s,(n()-.5)*.05),o.fillRect(a*r+2,c*r+2,r-4,r-4)})}var Ni={oak:()=>Fi("#c7a47c"),walnut:()=>Fi("#94705a"),tile:()=>Vi("#d5dade",4,"#aab0b8"),stone:()=>Vi("#a2a7ae",3,"#7c828b")},ks=new Map;function On(s){let t=Ni[s]?s:"oak";return ks.has(t)||ks.set(t,new J({map:Ni[t](),roughness:t==="tile"||t==="stone"?.55:.75})),ks.get(t)}function Xi(s,t){let e=new Ce(s.w,s.d);e.rotateX(-Math.PI/2),e.translate(s.x+s.w/2,0,s.z+s.d/2);let o=e.attributes.position,i=e.attributes.uv;for(let r=0;r<o.count;r++)i.setXY(r,o.getX(r)/Oi,o.getZ(r)/Oi);let n=new A(e,On(t));return n.receiveShadow=!0,n}var bo=.2,Fn=.1,ji=.14,Ps=1e-4,Yi=.15,$i=.05,Vn=.28,Eo=s=>Math.round(s*1e3);function Nn(s){let t=new Map,e=(i,n)=>{let r=`${i}:${Eo(n)}`;return t.has(r)||t.set(r,{axis:i,c:n,edges:[],openings:[]}),t.get(r)};for(let i of s.rooms)e("x",i.z).edges.push({a:i.x,b:i.x+i.w,inside:1}),e("x",i.z+i.d).edges.push({a:i.x,b:i.x+i.w,inside:-1}),e("z",i.x).edges.push({a:i.z,b:i.z+i.d,inside:1}),e("z",i.x+i.w).edges.push({a:i.z,b:i.z+i.d,inside:-1});for(let i of s.openings){let n=i.from[1]===i.to[1],r=n?`x:${Eo(i.from[1])}`:`z:${Eo(i.from[0])}`,a=t.get(r);if(!a)continue;let c=n?[i.from[0],i.to[0]]:[i.from[1],i.to[1]];a.openings.push({...i,a:Math.min(...c),b:Math.max(...c)})}let o=[];for(let i of t.values()){let n=[...new Set([...i.edges,...i.openings].flatMap(a=>[Eo(a.a),Eo(a.b)]))].sort((a,c)=>a-c).map(a=>a/1e3),r=[];for(let a=0;a<n.length-1;a++){let c=(n[a]+n[a+1])/2,u=i.edges.filter(d=>d.a<c&&c<d.b);if(!u.length)continue;let h={axis:i.axis,c:i.c,a:n[a],b:n[a+1],kind:u.length>1?"interior":"exterior",inside:u[0].inside,opening:i.openings.find(d=>d.a<c&&c<d.b)||null},f=r[r.length-1];f&&Math.abs(f.b-h.a)<Ps&&f.kind===h.kind&&f.inside===h.inside&&f.opening===h.opening?f.b=h.b:r.push(h)}r.forEach((a,c)=>{a.freeA=!(r[c-1]&&Math.abs(r[c-1].b-a.a)<Ps),a.freeB=!(r[c+1]&&Math.abs(r[c+1].a-a.b)<Ps)}),o.push(...r)}return o}function Zi(s,t=s.levels[0]){let e=new F,o=[],i=t.wallHeight,n=Math.min(s.interiorWallHeight,i),r=s.rooms.filter(x=>x.level===t.id),a=s.openings.filter(x=>x.level===t.id),{minX:c,minZ:u,maxX:h,maxZ:f}=t.bounds;if(t.elevation===0){let x=T(h-c+.7,.3,f-u+.7,p("#141927",{rough:.9}),{r:.12});g(x,(c+h)/2,-.305,(u+f)/2),x.receiveShadow=!0,e.add(x)}else{let x=p("#1d2232",{rough:.9});for(let I of r){let G=T(I.w+bo,Cs-.01,I.d+bo,x,{r:0});g(G,I.x+I.w/2,-Cs,I.z+I.d/2),G.receiveShadow=!0,e.add(G)}}for(let x of r){let I=Xi(x,x.floor);I.userData={kind:"room",id:x.id},o.push(I),e.add(I)}let d=p("#e7e3db",{rough:.95}),w=p("#262b3a",{rough:.8}),b=[d,d,w,d,d,d],M=new ct({colorWrite:!1,depthWrite:!1}),v=new J({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),S=p("#2c3142",{rough:.6}),C=(x,I,G,P,X,st,mt=b,rt=e)=>{let re=G-I,Q=x.axis==="x"?new nt(re,X-P,st):new nt(st,X-P,re),W=new A(Q,mt),et=(I+G)/2;return W.position.set(x.axis==="x"?et:x.c,(P+X)/2,x.axis==="x"?x.c:et),W.castShadow=W.receiveShadow=!0,rt.add(W),W},H=new Map,R=(x,I)=>{let G=`${x},${I}`;if(!H.has(G)){let P={nx:x,nz:I,tall:new F,curb:new F,near:null,up:1,decor:[],snow:[]};e.add(P.tall,P.curb),H.set(G,P)}return H.get(G)};for(let x of Nn({rooms:r,openings:a})){let I=x.kind==="exterior",G=I?bo:Fn,P=x.a-(x.freeA?bo/2:0),X=x.b+(x.freeB?bo/2:0),st=x.opening?.type,mt=e,rt=null;if(I&&(rt=R(x.axis==="z"?-x.inside:0,x.axis==="x"?-x.inside:0),st!=="door"&&C(x,P,X,0,ji,G,b,rt.curb),mt=rt.tall),st==="door"||st==="open")continue;if(rt){let Q=(W,et,K=0)=>x.axis==="x"?rt.decor.push(W,et,x.c+K):rt.decor.push(x.c+K,et,W);for(let W=P+.08;W<X-.04;W+=.16)Q(W,i+.06);if(rt.snow.push({axis:x.axis,c:x.c,a:P,b:X,y:i}),st==="window"){let{sill:W,head:et}=x.opening,K=x.inside*(G/2+.02),Jt=Math.min(et,i)-.05;for(let bt=x.a+.06;bt<x.b-.03;bt+=.11)Q(bt,Jt,K),Q(bt,W+.05,K);for(let bt=W+.16;bt<Jt-.05;bt+=.11)Q(x.a+.06,bt,K),Q(x.b-.06,bt,K)}}let re=I?i:n;if(st==="window"&&I){let{sill:Q,head:W}=x.opening;C(x,P,X,0,Q,G,b,mt),C(x,P,X,Math.min(W,i),i,G,b,mt);let et=C(x,P,X,Q,W,.03,v,mt);et.castShadow=!1;let K=.05,Jt=[[P,P+K,Q,W],[X-K,X,Q,W],[P,X,Q,Q+K],[P,X,W-K,W]];X-P>1.2&&Jt.push([(P+X)/2-K/2,(P+X)/2+K/2,Q,W]);for(let[bt,Et,Re,Ut]of Jt)C(x,bt,Et,Re,Ut,.07,S,mt);continue}st!=="window"&&(C(x,P,X,0,re,G,b,mt),!I&&n<i&&(C(x,P,X,n,i,.04,M).receiveShadow=!1))}let L=ji/i,$=x=>{let I=x.up===0;x.curb.visible=I,x.tall.visible=!I,x.tall.scale.y=L+(1-L)*x.up*x.up*(3-2*x.up)};return{group:e,floors:o,decor:[...H.values()].map(x=>({nx:x.nx,nz:x.nz,parent:x.tall,points:x.decor,snow:x.snow})),standing(x,I){let G=H.get(`${x},${I}`);return!G||G.up>.5},view(x,I){for(let G of H.values()){let P=G.nx*x+G.nz*I;G.near===null?(G.near=P>Yi,G.up=G.near?0:1,$(G)):G.near=P>Yi+(G.near?-$i:$i)}},update(x){let I=!1,G=!1;for(let P of H.values()){let X=P.near?0:1;if(P.up===X)continue;let st=x/Vn;P.up=X>P.up?Math.min(X,P.up+st):Math.max(X,P.up-st),$(P),P.up===X?G=!0:I=!0}return I?"moving":G?"stopped":null}}}var Le="#a98459",xo="#5a4334",ke="#eceae5",Bt="#1b1c21",yo="#9a9fa8",ft=(...s)=>{let t=new F;return t.add(...s.flat().filter(Boolean)),t};function jo(s,t=.75){return`#${new N(s).multiplyScalar(t).getHexString()}`}function Te(s,t,e,o,i=.06,n=.022){let r=[];for(let a of[-1,1])for(let c of[-1,1])r.push(g(V(n,n*.8,e,o,10),a*(s/2-i),0,c*(t/2-i)));return r}function Qi(s,t,e,o){let i=p(e,{rough:1}),n=p(jo(e,.82),{rough:1}),r=.2,a=s-r*2,c=[...Te(s,t,.1,p(Bt,{rough:.5}),.08),g(T(s,.2,t,n,{r:.05}),0,.1,0),g(T(a,.52,.24,n,{r:.09}),0,.3,-t/2+.12)];for(let h of[-1,1])c.push(g(T(r,.36,t,n,{r:.08}),h*(s/2-r/2),.3,0));let u=a/o;for(let h=0;h<o;h++){let f=-a/2+u*(h+.5);c.push(g(T(u-.02,.17,t-.3,i,{r:.06}),f,.3,.1));let d=g(T(u-.04,.36,.16,i,{r:.07}),f,.46,-t/2+.3);d.rotation.x=-.14,c.push(d)}return ft(c)}function Ki(s=Bt){let t=p(s,{rough:.7}),e=g(T(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,ft(...Te(.42,.42,.44,t,.04,.015),g(T(.44,.05,.44,t,{r:.02}),0,.42,0),e)}function Qe(s,t,e,o,i,n){let r=[];for(let a=1;a<i;a++)r.push(g(T(.008,t,.006,n,{r:0}),-s/2+s/i*a,e,o));return r}var Ji={rug({size:s=[2,1.4],color:t="#3b4a66"}){let e=ft(g(T(s[0],.016,s[1],p(t,{rough:1}),{r:.006}),0,0,0),g(T(s[0]-.24,.018,s[1]-.24,p(jo(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:s=2.2,color:t="#8b93a7"}){let e=Qi(s,.95,t,s>2?3:2),o=g(T(.36,.36,.12,p("#d9b98a",{rough:1}),{r:.05}),-s/2+.42,.46,-.1);return o.rotation.set(-.25,.3,.1),e.add(o),e},armchair({color:s="#c28a5a"}){return Qi(.92,.88,s,1)},coffeeTable({width:s=1.1}){let t=p(Le,{rough:.6});return ft(g(T(s,.04,.58,t,{r:.015}),0,.36,0),g(T(s-.16,.02,.44,p(Bt,{rough:.5}),{r:.008}),0,.14,0),...Te(s,.58,.36,p(Bt,{rough:.5}),.07,.015),g(T(.24,.035,.17,p("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),g(V(.05,.04,.09,p(ke,{rough:.4})),-.3,.4,-.08))},tv({width:s=1.7}){let t=s*.84,e=t*.5625,o=new J({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return ft(g(T(s,.36,.4,p(xo,{rough:.6}),{r:.015}),0,.1,0),...Te(s,.4,.1,p(Bt),.08,.015),...Qe(s,.3,.13,.2,3,p(Bt)),g(T(t+.03,e+.03,.035,p(Bt,{rough:.4}),{r:.008}),0,.72,-.15),g(T(t-.02,e-.02,.01,o,{r:0}),0,.745,-.129),g(T(.5,.07,.09,p("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},sideboard({width:s=1.6}){return ft(...Te(s,.42,.16,p(Bt),.07,.015),g(T(s,.6,.42,p(Le,{rough:.6}),{r:.015}),0,.16,0),...Qe(s,.54,.19,.21,4,p(xo)),g(V(.07,.05,.26,p("#3d6b8c",{rough:.35})),-s/2+.3,.76,0),g(T(.3,.05,.2,p("#d8c9a8",{rough:.9}),{r:.006}),s/2-.35,.76,0))},diningSet({width:s=1.8,chairs:t=6}){let o=p("#b48d63",{rough:.55}),i=ft(g(T(s,.05,.95,o,{r:.02}),0,.71,0),...Te(s,.95,.71,p(Bt,{rough:.5}),.1,.028),g(V(.16,.1,.07,p(ke,{rough:.4})),0,.76,0)),n=Math.ceil(t/2);for(let r=0;r<t;r++){let a=r<n?1:-1,c=r<n?r:r-n,u=r<n?n:t-n,h=Ki("#2b2e37");h.position.set(-s/2+s/u*(c+.5),0,a*(.95/2+.12)),h.rotation.y=a>0?Math.PI:0,i.add(h)}return i},island({width:s=2,stools:t=3}){let e=ft(g(T(s-.12,.88,.62,p("#39424f",{rough:.7}),{r:.015}),0,0,-.04),g(T(s,.05,.86,p("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let o=0;o<t;o++){let i=-s/2+s/t*(o+.5);e.add(ft(g(V(.16,.16,.012,p(Bt,{rough:.4})),i,0,.62),g(V(.015,.015,.64,p(yo,{rough:.3,metal:.8}),10),i,0,.62),g(V(.17,.15,.05,p("#c28a5a",{rough:.9})),i,.64,.62)))}return e},kitchen({width:s=3,upper:t=!0}){let e=p("#e4e1da",{rough:.6}),o=p("#b9b6ae"),i=Math.max(2,Math.round(s/.6)),n=ft(g(T(s,.86,.6,e,{r:.008}),0,0,0),...Qe(s,.78,.06,.3,i,o),g(T(s+.02,.04,.63,p("#33363d",{rough:.35}),{r:.008}),0,.86,.005),g(T(.58,.012,.5,p("#0c0d10",{rough:.15}),{r:0}),-s/4,.9,0),g(T(.5,.012,.38,p(yo,{rough:.3,metal:.9}),{r:0}),s/4,.9,.02),g(V(.015,.015,.24,p(yo,{rough:.25,metal:.9}),10),s/4,.9,-.22));return t&&n.add(g(T(s,.72,.35,e,{r:.008}),0,1.48,-.125),...Qe(s,.66,1.51,.05,i,o),g(T(.7,.1,.42,p("#2f3239",{rough:.4,metal:.4}),{r:.008}),-s/4,1.42,-.09)),n},fridge(){let s=p("#c5c9d0",{rough:.35,metal:.5});return ft(g(T(.7,1.92,.68,s,{r:.025}),0,0,0),g(T(.66,.008,.005,p("#7c8088"),{r:0}),0,1.25,.34),g(T(.02,.5,.03,p("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),g(T(.02,.4,.03,p("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:s=1.6,color:t="#7f8fb5"}){let o=p("#f1efea",{rough:1}),i=ft(g(T(s+.1,.26,2.1+.04,p(xo,{rough:.7}),{r:.03}),0,.04,0),g(T(s+.16,1.02,.1,p(jo(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),g(T(s,.2,2.1-.06,o,{r:.07}),0,.28,.02),g(T(s+.05,.13,2.1*.63,p(t,{rough:1}),{r:.06}),0,.4,2.1*.17),g(T(s+.06,.05,.3,p(jo(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(let n of[-1,1]){let r=g(T(s/2-.14,.13,.42,o,{r:.06}),n*s/4,.46,-.6900000000000001);r.rotation.x=-.18,i.add(r)}return i},nightstand(){return ft(g(T(.46,.44,.4,p(Le,{rough:.6}),{r:.015}),0,.06,0),...Te(.46,.4,.06,p(Bt),.06,.014),g(T(.4,.006,.005,p(xo),{r:0}),0,.28,.2))},dresser({width:s=1.3}){let t=ft(...Te(s,.45,.1,p(Bt),.06,.015),g(T(s,.74,.45,p(ke,{rough:.6}),{r:.015}),0,.1,0),g(V(.09,.07,.18,p("#c9a15e",{rough:.4})),s/2-.3,.84,0));for(let e=1;e<3;e++)t.add(g(T(s-.06,.006,.005,p("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:s=1.2}){let t=Me(Math.round(s*1e3)),e=[p("#3f7d52",{rough:.9}),p("#4f9462",{rough:.9}),p("#35694a",{rough:.9})],o=ft(g(V(.17,.12,.3,p("#d7d0c4",{rough:.8})),0,0,0),g(V(.15,.15,.02,p("#3a2c22",{rough:1})),0,.285,0),g(V(.015,.02,s*.55,p("#6b4a33",{rough:1}),8),0,.3,0)),i=Math.round(6+s*5);for(let n=0;n<i;n++){let r=n/(i-1),a=.5+r*(s-.62),c=.28*Math.sin(Math.PI*(.25+r*.7)),u=t()*Math.PI*2,h=new A(new bi(.13+t()*.1,1),e[n%3]);h.position.set(Math.cos(u)*c*t(),a,Math.sin(u)*c*t()),h.scale.y=.75+t()*.3,o.add(h)}return o},vanity({width:s=1}){let t=new J({color:"#b9c7dc",roughness:.12,metalness:.9});return ft(g(T(s,.62,.48,p(Le,{rough:.6}),{r:.012}),0,.2,0),...Qe(s,.56,.23,.24,2,p(xo)),g(T(s+.03,.04,.5,p(ke,{rough:.25}),{r:.012}),0,.82,0),g(V(.19,.15,.1,p(ke,{rough:.2})),0,.86,.02),g(V(.012,.012,.2,p(yo,{rough:.2,metal:.9}),10),0,.86,-.18),g(T(s*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return ft(g(T(1.7,.56,.78,p(ke,{rough:.25}),{r:.1}),0,0,0),g(T(1.5,.02,.58,p("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),g(V(.014,.014,.2,p(yo,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){let s=p(ke,{rough:.25}),t=g(V(.19,.13,.4,s),0,0,.1);t.scale.z=1.25;let e=g(V(.2,.2,.03,s),0,.4,.1);return e.scale.z=1.25,ft(g(T(.38,.78,.17,s,{r:.03}),0,0,-.24),t,e)},desk({width:s=1.4}){let t=Ki("#2b2e37");return t.position.z=.5,t.rotation.y=Math.PI,ft(g(T(s,.04,.65,p(Le,{rough:.55}),{r:.012}),0,.72,0),...Te(s,.65,.72,p(Bt),.06,.02),g(T(.56,.34,.025,p(Bt,{rough:.3}),{r:.008}),0,.86,-.18),g(T(.2,.1,.12,p(Bt),{r:.008}),0,.76,-.18),t)},wardrobe({width:s=1.6,height:t=2.1}){return ft(g(T(s,t,.6,p(ke,{rough:.6}),{r:.015}),0,0,0),...Qe(s,t-.08,.04,.3,Math.max(2,Math.round(s/.55)),p("#b9b6ae")))},bookshelf({width:s=1,height:t=1.8}){let e=Me(Math.round(s*100+t*7)),o=p(Le,{rough:.6}),i=ft(g(T(s,t,.04,o,{r:0}),0,0,-.14));for(let a of[-1,1])i.add(g(T(.03,t,.32,o,{r:0}),a*(s/2-.015),0,0));let n=Math.round(t/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=n;a++){let c=(t-.03)*(a/n);if(i.add(g(T(s,.03,.32,o,{r:0}),0,c,0)),a===n)break;let u=-s/2+.06;for(;u<s/2-.12;){let h=.03+e()*.04,f=.2+e()*.1;i.add(g(T(h,f,.2,p(r[Math.floor(e()*r.length)],{rough:.9}),{r:0}),u+h/2,c+.03,0)),u+=h+.004,e()<.12&&(u+=.12)}}return i},stairs({width:s=1,depth:t=2.8,height:e=2.9}){let o=Math.max(3,Math.round(e/.18)),i=e/o,n=t/o,r=p("#d9d4cb",{rough:.9}),a=p(Le,{rough:.6}),c=new F;for(let w=0;w<o;w++){let b=t/2-n*(w+.5);c.add(g(T(s,i*w+i-.03,n,r,{r:0}),0,0,b)),c.add(g(T(s+.02,.03,n+.02,a,{r:.008}),0,i*(w+1)-.03,b))}let u=p(Bt,{rough:.5}),h=Math.atan2(e,t),f=Math.hypot(e,t),d=g(T(.04,.04,f,u,{r:.015}),s/2-.03,e/2+.9,0);d.rotation.x=h,c.add(d);for(let w of[.1,.5,.9])c.add(g(T(.025,.9,.025,u,{r:0}),s/2-.03,e*w,t/2-t*w));return c}},Ia=Object.keys(Ji);function tn(s){let t=s.width;switch(s.type){case"rug":return s.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,s.depth||2.8];default:return[.6,.6]}}function Bs(s){let t=new F;for(let e of s){let o=Ji[e.type];if(!o||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}let i=o(e);i.position.set(e.pos[0],e.y||0,e.pos[1]),i.rotation.y=tt.degToRad(e.rot||0);let n=i.userData.flat;i.traverse(r=>{r.isMesh&&(r.castShadow=!n,r.receiveShadow=!0)}),t.add(i)}return t}var Mo=[[2200,new N("#ff9438")],[3e3,new N("#ffbd7a")],[4200,new N("#ffe2c2")],[6500,new N("#dfe9ff")]];function Wn(s,t=new N){let e=Math.min(6500,Math.max(2200,s));for(let o=0;o<Mo.length-1;o++){let[i,n]=Mo[o],[r,a]=Mo[o+1];if(e<=r)return t.copy(n).lerp(a,(e-i)/(r-i))}return t.copy(Mo[Mo.length-1][1])}function qn(s,t=new N){return s.color?t.set(s.color):Wn(s.temp,t)}var Pe="#23262e";function De(){return new J({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function Gs(s,t){let e=new Mi(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=s,e.userData.canShadow=!0,e}function Yo(s,t,{shadow:e=!0,distance:o=0,x:i=0,z:n=0}={}){let r=new Ae(16777215,0,o,2);return r.position.set(i,t,n),e&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=s,r.userData.canShadow=r.castShadow,r}var Xn={ceiling(s,t){let e=s.y??t-.14;return{parts:[g(V(.012,.012,t-e-.05,p(Pe),8),0,e+.05,0)],glow:[g(V(.27,.27,.055,De(),40),0,e,0)],lights:[Gs(s.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(s,t){let e=s.y??1.8,o=new A(new at(.17,32,20),De());return o.position.set(0,e,0),{parts:[g(V(.006,.006,t-e-.15,p(Pe),6),0,e+.15,0),g(V(.04,.05,.05,p(Pe,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[o],lights:[Gs(s.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(s,t){let e=s.y??t-.16,o=[-.32,0,.32].map(i=>g(V(.055,.045,.1,De(),20),i,e-.06,0));return{parts:[g(T(.95,.03,.05,p(Pe,{rough:.5}),{r:.01}),0,e+.05,0)],glow:o,lights:[Gs(s.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(s){let t=V(.14,.19,.3,De(),32);return{parts:[g(V(.15,.16,.025,p(Pe,{rough:.4,metal:.5})),0,0,0),g(V(.011,.011,1.3,p(Pe,{rough:.4,metal:.5}),8),0,.02,0)],glow:[g(t,0,1.28,0)],lights:[Yo(s.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(s){let t=s.y??.5;return{parts:[g(V(.065,.075,.02,p(Pe,{rough:.4,metal:.5})),0,t,0),g(V(.01,.01,.18,p(Pe,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[g(V(.085,.125,.17,De(),28),0,t+.18,0)],lights:[Yo(s.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},outlet(s){let t=s.y??.13,e=p("#d8dbe2",{rough:.45}),o=V(.062,.066,.06,p("#eceef2",{rough:.35}),32);o.rotation.x=Math.PI/2;let i=V(.045,.045,.01,De(),32);return i.rotation.x=Math.PI/2,{parts:[g(T(.16,.16,.016,e,{r:.02}),0,t-.08,.008),g(o,0,t,.046)],glow:[g(i,0,t,.078)],lights:[Yo(s.intensity??.08,t,{shadow:!1,distance:.9,z:.16})],hit:[.45,.45,.4,t]}},strip(s){let t=s.y??1,e=s.length??1,o=Math.max(1,Math.round(e/1)),i=[];for(let n=0;n<o;n++){let r=-e/2+e/o*(n+.5);i.push(Yo((s.intensity??1.6)/o,t,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[g(T(e,.022,.022,De(),{r:.008}),0,t-.011,0)],lights:i,hit:[e+.2,.4,.4,t]}}},en=new N,$o=class{constructor(t,e){this.cfg=t,this.id=t.id;let o=Xn[t.outlet?"outlet":t.type](t,e),[i,n]=t.mount?.pos??t.pos;this.group=new F,this.group.position.set(i,0,n),this.group.rotation.y=tt.degToRad(t.mount?.rot??t.rot??0),this.model=new F,this.pivotY=o.hit[3],this.model.position.y=this.pivotY;for(let h of[...o.parts,...o.glow])h.position.y-=this.pivotY,h.castShadow=!1,h.receiveShadow=!1,this.model.add(h);this.group.add(this.model),this.glow=o.glow.map(h=>h.material),this.lights=o.lights;for(let h of this.lights)this.group.add(h),h.target&&this.group.add(h.target);let[r,a,c,u]=o.hit;this.hit=new A(new nt(r,a,c),new ct),this.hit.position.y=u,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new N("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:o=0}={}){let i=this.cfg.capabilities.includes("brightness");this.goal=t.on?i?t.brightness:1:0,this.cfg.outlet?this.goalColor.set("#62f0a2"):qn(t,this.goalColor),this.delay=o,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}update(t){if(this.delay>0)return this.delay-=t,!0;let e=1-Math.exp(-t*(this.goal>this.level?7:5)),o=this.goal-this.level,i=this.hoverGoal-this.hover,n=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(o)>.002||Math.abs(i)>.004||n>.004||this.pulse>.004?(this.level+=o*e,this.hover+=i*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){let t=Math.pow(this.level,1.5);for(let i of this.lights)i.intensity=i.userData.max*t,i.color.copy(this.color);let e=this.level>.001?.8+1.7*Math.pow(this.level,.7):0;for(let i of this.glow)i.emissive.copy(this.color),i.emissiveIntensity=e+this.hover*.5,this.level<.001&&i.emissive.copy(en.set("#5b6b93")),i.color.copy(en.set("#8d8f96")).lerp(this.color,Math.min(1,this.level*2));let o=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(o)}};var on=new qt,Zo=new k,Ke=class extends Si{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],o=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(o),this.setAttribute("position",new Rt(t,3)),this.setAttribute("uv",new Rt(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,o=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),o.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let o=new fo(e,6,1);return this.setAttribute("instanceStart",new ye(o,3,0)),this.setAttribute("instanceEnd",new ye(o,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let o=new fo(e,6,1);return this.setAttribute("instanceColorStart",new ye(o,3,0)),this.setAttribute("instanceColorEnd",new ye(o,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Ei(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qt);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),on.setFromBufferAttribute(e),this.boundingBox.union(on))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bo),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let o=this.boundingSphere.center;this.boundingBox.getCenter(o);let i=0;for(let n=0,r=t.count;n<r;n++)Zo.fromBufferAttribute(t,n),i=Math.max(i,o.distanceToSquared(Zo)),Zo.fromBufferAttribute(e,n),i=Math.max(i,o.distanceToSquared(Zo));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};po.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new pt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};mo.line={uniforms:de.merge([po.common,po.fog,po.line]),vertexShader:`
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
		`};var Je=class extends Pt{constructor(t){super({type:"LineMaterial",uniforms:de.clone(mo.line.uniforms),vertexShader:mo.line.vertexShader,fragmentShader:mo.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Is=new Ee,sn=new k,nn=new k,Ht=new Ee,_t=new Ee,fe=new Ee,Ls=new k,Ds=new xe,Ct=new Ci,rn=new k,Qo=new qt,Ko=new Bo,pe=new Ee,me,Ue;function an(s,t,e){return pe.set(0,0,-t,1).applyMatrix4(s.projectionMatrix),pe.multiplyScalar(1/pe.w),pe.x=Ue/e.width,pe.y=Ue/e.height,pe.applyMatrix4(s.projectionMatrixInverse),pe.multiplyScalar(1/pe.w),Math.abs(Math.max(pe.x,pe.y))}function jn(s,t){let e=s.matrixWorld,o=s.geometry,i=o.attributes.instanceStart,n=o.attributes.instanceEnd,r=Math.min(o.instanceCount,i.count);for(let a=0,c=r;a<c;a++){Ct.start.fromBufferAttribute(i,a),Ct.end.fromBufferAttribute(n,a),Ct.applyMatrix4(e);let u=new k,h=new k;me.distanceSqToSegment(Ct.start,Ct.end,h,u),h.distanceTo(u)<Ue*.5&&t.push({point:h,pointOnLine:u,distance:me.origin.distanceTo(h),object:s,face:null,faceIndex:a,uv:null,uv1:null})}}function Yn(s,t,e){let o=t.projectionMatrix,n=s.material.resolution,r=s.matrixWorld,a=s.geometry,c=a.attributes.instanceStart,u=a.attributes.instanceEnd,h=Math.min(a.instanceCount,c.count),f=-t.near;me.at(1,fe),fe.w=1,fe.applyMatrix4(t.matrixWorldInverse),fe.applyMatrix4(o),fe.multiplyScalar(1/fe.w),fe.x*=n.x/2,fe.y*=n.y/2,fe.z=0,Ls.copy(fe),Ds.multiplyMatrices(t.matrixWorldInverse,r);for(let d=0,w=h;d<w;d++){if(Ht.fromBufferAttribute(c,d),_t.fromBufferAttribute(u,d),Ht.w=1,_t.w=1,Ht.applyMatrix4(Ds),_t.applyMatrix4(Ds),Ht.z>f&&_t.z>f)continue;if(Ht.z>f){let H=Ht.z-_t.z,R=(Ht.z-f)/H;Ht.lerp(_t,R)}else if(_t.z>f){let H=_t.z-Ht.z,R=(_t.z-f)/H;_t.lerp(Ht,R)}Ht.applyMatrix4(o),_t.applyMatrix4(o),Ht.multiplyScalar(1/Ht.w),_t.multiplyScalar(1/_t.w),Ht.x*=n.x/2,Ht.y*=n.y/2,_t.x*=n.x/2,_t.y*=n.y/2,Ct.start.copy(Ht),Ct.start.z=0,Ct.end.copy(_t),Ct.end.z=0;let M=Ct.closestPointToPointParameter(Ls,!0);Ct.at(M,rn);let v=tt.lerp(Ht.z,_t.z,M),S=v>=-1&&v<=1,C=Ls.distanceTo(rn)<Ue*.5;if(S&&C){Ct.start.fromBufferAttribute(c,d),Ct.end.fromBufferAttribute(u,d),Ct.start.applyMatrix4(r),Ct.end.applyMatrix4(r);let H=new k,R=new k;me.distanceSqToSegment(Ct.start,Ct.end,R,H),e.push({point:R,pointOnLine:H,distance:me.origin.distanceTo(R),object:s,face:null,faceIndex:d,uv:null,uv1:null})}}}var Jo=class extends A{constructor(t=new Ke,e=new Je({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,o=t.attributes.instanceEnd,i=new Float32Array(2*e.count);for(let r=0,a=0,c=e.count;r<c;r++,a+=2)sn.fromBufferAttribute(e,r),nn.fromBufferAttribute(o,r),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+sn.distanceTo(nn);let n=new fo(i,2,1);return t.setAttribute("instanceDistanceStart",new ye(n,1,0)),t.setAttribute("instanceDistanceEnd",new ye(n,1,1)),this}raycast(t,e){let o=this.material.worldUnits,i=t.camera;if(i===null&&!o&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),o===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let n=t.params.Line2!==void 0&&t.params.Line2.threshold||0;me=t.ray;let r=this.matrixWorld,a=this.geometry,c=this.material;Ue=c.linewidth+n,a.boundingSphere===null&&a.computeBoundingSphere(),Ko.copy(a.boundingSphere).applyMatrix4(r);let u;if(o)u=Ue*.5;else{let f=Math.max(i.near,Ko.distanceToPoint(me.origin));u=an(i,f,c.resolution)}if(Ko.radius+=u,me.intersectsSphere(Ko)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Qo.copy(a.boundingBox).applyMatrix4(r);let h;if(o)h=Ue*.5;else{let f=Math.max(i.near,Qo.distanceToPoint(me.origin));h=an(i,f,c.resolution)}Qo.expandByScalar(h),me.intersectsBox(Qo)!==!1&&(o?jn(this,e):Yn(this,i,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Is),this.material.uniforms.resolution.value.set(Is.z,Is.w))}};var Us={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},Os={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},$n={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},Zn={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},ts=72,Qn=2.5,Kn=.02,es=class{constructor(t){this.cfg=t,this.id=t.id,this.group=new F,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=Zn[t.wall];let e=new F;e.position.z=.1+.105;let o=p("#f3f4f6",{rough:.35});this.led=new J({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=T(.8,.012,.075,p("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new F,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),e.add(g(T(.94,.29,.21,o,{r:.05}),0,-.145,0),g(T(.82,.03,.09,p("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),g(T(.9,.004,.006,p("#c9ccd2"),{r:0}),0,.02,.105),g(T(.085,.022,.006,this.led,{r:.003}),.34,-.06,.105),this.flapPivot),e.traverse(n=>{n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0)}),this.group.add(e),this.body=e,this.wash=new Ae(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);let i=new Ke;i.setPositions(new Float32Array(ts*6)),i.setColors(new Float32Array(ts*6)),this.flowPos=i.attributes.instanceStart.data,this.flowCol=i.attributes.instanceColorStart.data,this.flowPos.setUsage(Hs),this.flowCol.setUsage(Hs),this.flow=new Jo(i,new Je({linewidth:2.4,vertexColors:!0,blending:ce,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=Kn-(t.y+this.flow.position.y),this.flow.visible=!1,this.group.add(this.flow),this.seeds=Array.from({length:ts},(n,r)=>({phase:r*.618034%1,u:r*.381966%1*2-1,speed:.8+r*.7548%1*.5,wobble:r*2.399%(Math.PI*2)})),this.hit=new A(new nt(1.2,.6,.6),new ct),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new N(Us.cool),this.goalColor=this.color.clone(),this.speed=Os.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.goalColor.set(Us[t.mode]||Us.cool),this.speed=Os[t.fan]??Os.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;let e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:$n[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=tt.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);let o=this.power>.004;return this.flow.visible=o,o&&this.writeFlow(),o||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){let t=this.flowPos,e=this.flowCol,o=tt.degToRad(this.angle),i=Math.sin(o),n=Math.cos(o),{r,g:a,b:c}=this.color,u=(h,f,d,w)=>{let b=Qn*f,M=.36+.5*f,v=Math.sin(this.clock*1.6+h.wobble+f*5)*.035*f,S=-i*b-.35*f*f,C=Math.max(0,this.floorY-S);d[w]=h.u*(M+C*.5)+v,d[w+1]=S+C,d[w+2]=n*b+C*.6};for(let h=0;h<ts;h++){let f=this.seeds[h],d=(f.phase+this.clock*this.speed*f.speed)%1,w=Math.max(0,d-.085);u(f,d,t.array,h*6),u(f,w,t.array,h*6+3);let b=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;e.array[h*6]=r*b,e.array[h*6+1]=a*b,e.array[h*6+2]=c*b,e.array[h*6+3]=r*b*.1,e.array[h*6+4]=a*b*.1,e.array[h*6+5]=c*b*.1}t.needsUpdate=!0,e.needsUpdate=!0}};var Jn={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Ro=tt.degToRad,To={rec:new N("#ff4157"),live:new N("#4fa8ff"),off:new N("#000000")},ln=3.2,os=class{constructor(t){this.cfg=t,this.id=t.id,this.group=new F,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=Jn[t.wall];let e=p("#eef0f3",{rough:.32}),o=p("#14161b",{rough:.5}),i=new F;i.position.z=.1,i.add(g(T(.09,.12,.016,e,{r:.006}),0,-.06,.008),g(T(.03,.03,.1,e,{r:.008}),0,-.015,.06)),this.group.add(i),this.yaw=new F,this.yaw.position.set(0,0,.1+.11),this.pitch=new F,this.yaw.add(this.pitch);let n=T(.1,.085,.15,e,{r:.03});n.position.set(0,-.0425,0);let r=T(.11,.014,.07,e,{r:.006});r.position.set(0,.035,.045);let a=V(.033,.033,.012,o,32);a.rotation.x=Math.PI/2,a.position.set(0,0,.075),this.glass=new J({color:"#0b1020",roughness:.08,metalness:.6,emissive:"#0d2a5c",emissiveIntensity:.4});let c=V(.019,.019,.006,this.glass,28);c.rotation.x=Math.PI/2,c.position.set(0,0,.082),this.led=new J({color:"#202228",emissive:"#000000",roughness:.4});let u=new A(new at(.006,12,8),this.led);u.position.set(.034,.024,.076),this.pitch.add(n,r,a,c,u),this.yaw.add(g(T(.034,.03,.034,e,{r:.01}),0,.02,-.06)),this.group.add(this.yaw),this.group.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),this.cone=tr(t.fov,16/9),this.cone.visible=!1,this.pitch.add(this.cone),this.hit=new A(new nt(.42,.36,.5),new ct),this.hit.position.set(0,-.04,.3),this.hit.visible=!1,this.hit.userData={kind:"camera",id:t.id},this.group.add(this.hit),this.aim={yaw:0,pitch:0},this.goal={yaw:0,pitch:0},this.ledColor=To.off.clone(),this.ledGoal=To.off.clone(),this.blink=0,this.hover=0,this.hoverGoal=0,this.coneLevel=0,this.coneGoal=0,this.recording=!1}anchor(t){return t.set(0,.08,.25).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1}={}){let o=this.cfg;this.goal.yaw=t.on?Ro(o.aim+(t.pan||0)):0,this.goal.pitch=t.on?Ro(o.tilt+(t.tiltBy||0)):Ro(82),this.recording=t.on&&t.record,this.ledGoal.copy(!t.on||!t.led||t.online===!1?To.off:t.record?To.rec:To.live),e&&(this.aim.yaw=this.goal.yaw,this.aim.pitch=this.goal.pitch,this.ledColor.copy(this.ledGoal))}showCone(t){this.coneGoal=t?1:0}update(t){let e=1-Math.exp(-t*5);this.aim.yaw+=(this.goal.yaw-this.aim.yaw)*e,this.aim.pitch+=(this.goal.pitch-this.aim.pitch)*e,this.yaw.rotation.y=this.aim.yaw,this.pitch.rotation.x=this.aim.pitch,this.ledColor.lerp(this.ledGoal,1-Math.exp(-t*8)),this.blink+=t;let o=this.recording?.55+.45*Math.sin(this.blink*3.2):1;return this.led.emissive.copy(this.ledColor),this.led.emissiveIntensity=3*o,this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.yaw.scale.setScalar(1+this.hover*.12),this.coneLevel+=(this.coneGoal-this.coneLevel)*(1-Math.exp(-t*6)),this.cone.visible=this.coneLevel>.01,this.cone.visible&&(this.cone.userData.fill.opacity=.09*this.coneLevel,this.cone.userData.edges.opacity=.5*this.coneLevel),Math.abs(this.goal.yaw-this.aim.yaw)+Math.abs(this.goal.pitch-this.aim.pitch)>.001||Math.abs(this.hoverGoal-this.hover)>.004||Math.abs(this.coneGoal-this.coneLevel)>.004||this.recording&&this.coneLevel>.5}lens(t){this.group.updateWorldMatrix(!0,!0),t.position.set(0,0,.09).applyMatrix4(this.pitch.matrixWorld);let e=new k(0,0,1).applyMatrix4(this.pitch.matrixWorld);return t.up.set(0,1,0),t.lookAt(e),t}};function tr(s,t){let e=Math.tan(Ro(s/2))*ln,o=e/t,i=[0,0,.08],n=[[-e,o],[e,o],[e,-o],[-e,-o]].map(([w,b])=>[w,b,ln]),r=[];for(let w=0;w<4;w++)r.push(...i,...n[w],...n[(w+1)%4]);let a=new Dt;a.setAttribute("position",new Rt(r,3));let c=new ct({color:"#7cc4ff",transparent:!0,opacity:0,depthWrite:!1,side:Xe,toneMapped:!1}),u=[];for(let w=0;w<4;w++)u.push(...i,...n[w],...n[w],...n[(w+1)%4]);let h=new Dt;h.setAttribute("position",new Rt(u,3));let f=new je({color:"#9fd4ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),d=new F;return d.add(new A(a,c),new Ye(h,f)),d.userData={fill:c,edges:f},d.traverse(w=>{w.castShadow=!1,w.receiveShadow=!1,w.raycast=()=>{}}),d}var cn=(s,t)=>tt.radToDeg(2*Math.atan(Math.tan(Ro(s/2))/t));var ss={multi:["#ff3045","#ffb21f","#2fd85c","#2f7bff","#ff4fd2"],warm:["#ffb056","#ffc078","#ffa645"],cool:["#eef3ff","#dfe8ff"],blue:["#2f6dff","#4f86ff"],icy:["#eaf4ff","#5aa8ff"],red:["#ff2b3a","#ff4250"],green:["#22df5e","#3ce872"],purple:["#9d4dff","#b56bff"]};function hn(s,t){let e=t.map(o=>s.rooms.find(i=>i.id===o)).filter(Boolean).reduce((o,i)=>o+i.w*i.d,0);return Math.max(20,e*4.2)}var Oe=Math.PI*2,So=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,er=s=>[...String(s)].reduce((t,e)=>Math.imul(t^e.charCodeAt(0),16777619),2166136261),or={green:{base:"#1d5a34",tip:"#2f7f47",rough:.85,metal:0},blue:{base:"#2e5a63",tip:"#6f9ea2",rough:.8,metal:0},frosted:{base:"#25603b",tip:"#eef4f6",rough:.9,metal:0},white:{base:"#c9d3da",tip:"#f4f7fa",rough:.75,metal:0},silver:{base:"#8c97a3",tip:"#d6dde4",rough:.35,metal:.55},gold:{base:"#8a6a2a",tip:"#e0bd62",rough:.35,metal:.55}},sr={classic:["#c8102e","#d9a520","#b0101f"],silver:["#c6ccd4","#3466d6","#eef1f5"],candy:["#e0202f","#f5f5f5"],rainbow:["#e53935","#fdd835","#43a047","#1e88e5","#8e24aa"],none:[]},ir={classic:{tiers:5,flare:1.06,droop:.05},slim:{tiers:7,flare:1.02,droop:.035},full:{tiers:4,flare:1.14,droop:.07}},nr=new at(1,10,8),un=new N("#3a3f4c"),is=new N;function rr(s,t,e,o,i,n){switch(s){case"twinkle":{let r=.5+.5*Math.sin(o*(1.3+i*2.2)+i*40);return .28+.72*r*r*r}case"chase":return .18+.82*(.5+.5*Math.cos(Oe*(t/Math.max(1,e)*6-o*.55)))**4;case"fade":return .18+.82*(.5+.5*Math.sin(o*1.25-n*2.1));default:return 1}}var ns=class{constructor(t){this.cfg=t,this.id=t.id,this.rand=Me(er(t.id)),this.group=new F,this.model=new F,this.group.add(this.model),this.lights=[],this.glows=[],this.level=0,this.goal=0,this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.time=this.rand()*100,this.palette=t.festive.lights,this.effect=t.festive.effect,this.brightness=1}bulbs(t,e){let o=t.length/3,i=new co(nr,new ct({color:"#ffffff"}),o),n=new xe;for(let r=0;r<o;r++)n.makeScale(e,e,e).setPosition(t[r*3],t[r*3+1],t[r*3+2]),i.setMatrixAt(r,n),i.setColorAt(r,un);i.frustumCulled=!1,i.castShadow=i.receiveShadow=!1,this.bulbMesh=i,this.phases=Float32Array.from({length:o},()=>this.rand()),this.model.add(i),this.paint()}hitBox(t,e,o,i){this.pivotY=i,this.hit=new A(new nt(t,e,o),new ct),this.hit.position.y=i,this.hit.visible=!1,this.hit.userData={kind:"light",id:this.cfg.id},this.group.add(this.hit)}room(t,e,o,i,n){let r=new Ae(16777215,0,e,2);r.position.set(o,i,n),r.userData.max=t,r.userData.canShadow=!1,this.lights.push(r),this.group.add(r)}anchor(t){return t.set(0,(this.pivotY??1)+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:o=0}={}){let i=this.cfg.capabilities.includes("brightness");this.goal=t.on?1:0,this.brightness=i?t.brightness:1;let n=ss[t.palette]?t.palette:this.cfg.festive.lights,r=t.effect||this.cfg.festive.effect,a=n!==this.palette||r!==this.effect;this.palette=n,this.effect=r,this.delay=o,e?(this.level=this.goal,this.write()):a&&this.paint()}bump(){this.pulse=1}get animating(){return this.level>.01&&this.effect!=="steady"&&!So()}update(t){if(this.time+=t,this.delay>0)return this.delay-=t,!0;let e=this.goal-this.level,o=this.hoverGoal-this.hover;return Math.abs(e)>.002||Math.abs(o)>.004||this.pulse>.004?(this.level+=e*(1-Math.exp(-t*(this.goal>this.level?6:4.5))),this.hover+=o*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.write(),!0):(this.animating&&this.paint(),!1)}write(){this.paint();let t=1+this.hover*.05+Math.sin(this.pulse*Math.PI)*.06;this.model.scale.setScalar(t)}paint(){let t=this.bulbMesh;if(!t)return;let e=ss[this.palette]||ss.warm,o=t.count,i=Math.pow(this.level,1.3)*(.35+.65*this.brightness),n=So()?"steady":this.effect,r=0;for(let u=0;u<o;u++){let h=u%e.length;is.set(e[h]);let f=i>.001?rr(n,u,o,this.time,this.phases[u],h):0;r+=f;let d=i*f*3.2;t.setColorAt(u,is.multiplyScalar(d+.16).add(un.clone().multiplyScalar(.55*(1-Math.min(1,d)))))}t.instanceColor.needsUpdate=!0;let a=e.reduce((u,h)=>u.add(is.set(h)),new N(0,0,0)).multiplyScalar(1/e.length),c=o?.55+.45*(r/o):1;for(let u of this.lights)u.color.copy(a),u.intensity=u.userData.max*i*c;for(let u of this.glows)u.emissiveIntensity=.15+2.4*i}};function Ns(s,t,e,o,i,n){let a=new St(t,s,e,36,2,!0),c=a.attributes.position,u=[],h=new N(i.base),f=new N(i.tip),d=new N;for(let w=0;w<c.count;w++){let b=c.getX(w),M=c.getY(w),v=c.getZ(w),S=Math.atan2(v,b),C=M<-e/2+1e-4,H=Math.abs(M)<1e-4,R=Math.hypot(b,v),L=M;if(C){let x=Math.round((S+Math.PI)/Oe*18*2)%2;R*=x?1+n()*.06:.8,L=M-(x?o*(.7+n()*.6):-o*.4)}else H&&(R*=1.04+n()*.05);c.setXYZ(w,Math.cos(S)*R,L,Math.sin(S)*R);let $=C?1:H?.45:.1;d.copy(h).lerp(f,$*(.75+n()*.25)),u.push(d.r,d.g,d.b)}return a.setAttribute("color",new Rt(u,3)),a.computeVertexNormals(),a}function ar(s){let t=new Do;for(let o=0;o<10;o++){let i=Math.PI/2+o*Math.PI/5,n=o%2?s*.45:s;o?t.lineTo(Math.cos(i)*n,Math.sin(i)*n):t.moveTo(Math.cos(i)*n,Math.sin(i)*n)}let e=new Uo(t,{depth:s*.22,bevelEnabled:!0,bevelSize:s*.06,bevelThickness:s*.06,bevelSegments:1});return e.translate(0,0,-s*.11),e}var Fs=class extends ns{constructor(t){super(t);let e=t.festive,o=e.height,i=e.width/2,n=this.rand;this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=tt.degToRad(t.rot||0);let r=e.style==="spiral"?0:Math.max(.08,o*.1),a=r*.75,c=o*(e.topper==="none"?.99:.93),u=c-a,h=[],f=d=>i*Math.max(0,1-(d-a)/u);if(e.style==="spiral"){let d=p("#1d2a22",{rough:.5,metal:.4});this.model.add(g(V(.012,.016,c,d,8),0,0,0)),this.model.add(g(V(i*.35,i*.4,.025,p("#22262e",{rough:.5,metal:.5})),0,0,0));let w=Math.round(o*3.2)+3,b=[];for(let v=0;v<=240;v++){let S=v/240,C=S*w*Oe,H=i*(1-S)+.01;b.push(new k(Math.cos(C)*H,.04+S*(c-.04),Math.sin(C)*H))}this.model.add(new A(new Fo(new Lo(b),360,.006,5),d));let M=Math.round(Math.min(220,Math.max(60,o*95)));for(let v=0;v<M;v++){let S=(v+.5)/M,C=S*w*Oe,H=i*(1-S)+.018;h.push(Math.cos(C)*H,.04+S*(c-.04),Math.sin(C)*H)}f=()=>0}else{let d=ir[e.style],w=or[e.color],b=new J({vertexColors:!0,flatShading:!0,roughness:w.rough,metalness:w.metal,side:Xe});this.model.add(g(V(.03+i*.05,.04+i*.06,r+.05,p("#5a3a22",{rough:.9}),10),0,0,0));let M=[],v=u/d.tiers*1.7;for(let $=0;$<d.tiers;$++){let x=a+(u-v*.55)*($/Math.max(1,d.tiers-1))*($===d.tiers-1?1:.98),I=Math.min(c,x+v),G=f(x)*d.flare,P=Math.max(.012,f(I)*.35);M.push({yb:x,yt:I,rb:G,rt:P});let X=new A(Ns(G,P,I-x,d.droop*o*.35,w,n),b);X.position.y=(x+I)/2,X.rotation.y=n()*Oe,X.castShadow=!0,X.receiveShadow=!0,this.model.add(X)}f=$=>M.reduce((x,I)=>$<I.yb||$>I.yt?x:Math.max(x,I.rb+(I.rt-I.rb)*(($-I.yb)/(I.yt-I.yb))),0);let S=Math.round(o*2.6)+3,C=Math.round(Math.min(200,Math.max(45,o*70)));for(let $=0;$<C;$++){let x=($+.5)/C,I=a+.03+x*(u*.94),G=x*S*Oe+(n()-.5)*.35,P=f(I)*(.86+n()*.12)+.01;h.push(Math.cos(G)*P,I,Math.sin(G)*P)}let H=sr[e.ornaments];if(H.length){let $=Math.round(Math.min(70,Math.max(10,o*17))),x=new co(new at(1,14,10),new J({roughness:.22,metalness:.65}),$),I=new xe;for(let G=0;G<$;G++){let P=M[Math.floor(n()*M.length*.999)],X=P.yb+(P.yt-P.yb)*(.04+n()*.32),st=n()*Oe,mt=f(X)*.93,rt=(.022+n()*.016)*Math.min(1.4,Math.max(.8,o/1.8));I.makeScale(rt,rt,rt).setPosition(Math.cos(st)*mt,X-rt,Math.sin(st)*mt),x.setMatrixAt(G,I),x.setColorAt(G,is.set(H[G%H.length]))}x.castShadow=!0,this.model.add(x)}let R=new A(new Io(i*.62+.1,32),p("#7d1820",{rough:.95}));R.rotation.x=-Math.PI/2,R.position.y=.006;let L=new A(new Oo(i*.62+.08,i*.62+.13,40),p("#eef0f2",{rough:.95}));L.rotation.x=-Math.PI/2,L.position.y=.008,R.receiveShadow=L.receiveShadow=!0,this.model.add(R,L)}if(e.gifts&&this.model.add(lr(i,o,n)),e.topper!=="none"){let d=.06+o*.025,w=e.topper==="star",b=new J({color:w?"#e8b93c":"#e9f3ff",roughness:.3,metalness:w?.6:.2,emissive:w?"#ffb92e":"#9fd0ff",emissiveIntensity:.15});this.glows.push(b);let M=new F;if(w)M.add(new A(ar(d),b));else for(let v=0;v<3;v++){let S=new A(new nt(d*2,d*.16,d*.08),b);S.rotation.z=v*Math.PI/3,M.add(S);for(let C of[-1,1])for(let H of[-1,1]){let R=new A(new nt(d*.5,d*.1,d*.06),b),L=v*Math.PI/3,$=C*d*.62;R.position.set(Math.cos(L)*$,Math.sin(L)*$,0),R.rotation.z=L+H*Math.PI/4,M.add(R)}}M.position.y=c+d*.95,this.model.add(M)}this.bulbs(h,e.style==="spiral"?.015:.017+o*.002),this.room(2.6,3.6,0,o*.5,.25+i*.4),this.hitBox(Math.max(.5,e.width),o+.1,Math.max(.5,e.width),o/2)}};function lr(s,t,e){let o=new F,i=[["#b3202c","#e8c05a"],["#1f6b45","#d32f3a"],["#2e4fa8","#e6e9ee"],["#e8e1d0","#b3202c"],["#6c2a8a","#e8c05a"]],n=3+Math.floor(e()*3);for(let r=0;r<n;r++){let[a,c]=i[(r+Math.floor(e()*5))%i.length],u=.14+e()*.14,h=.1+e()*.12,f=.14+e()*.12,d=new F,w=p(a,{rough:.6}),b=p(c,{rough:.35,metal:.2});d.add(T(u,h,f,w,{r:.008})),d.add(T(u+.004,h+.004,.025,b,{r:0}),T(.025,h+.004,f+.004,b,{r:0}));let M=new A(new ue(.022,.008,6,12),b);M.position.y=h+.01,M.rotation.y=e()*Math.PI,d.add(M);let v=Math.PI/2+(r-(n-1)/2)*.85+(e()-.5)*.3,S=s*.75+.08+e()*.08;d.position.set(Math.cos(v)*S,.008,Math.sin(v)*S),d.rotation.y=e()*Math.PI,d.traverse(C=>{C.isMesh&&(C.castShadow=!0,C.receiveShadow=!0)}),o.add(d)}return t<.9&&o.scale.setScalar(.7),o}var Vs=class extends ns{constructor(t,e){super(t);let o=t.festive,i=o.length,[n,r]=t.mount?.pos??t.pos;this.group.position.set(n,0,r),this.group.rotation.y=tt.degToRad(t.mount?.rot??t.rot??0);let a=t.y??e-.12,c=.03,u=[],h=[];if(o.style==="curtain"){let b=Math.max(3,Math.round(i/.14));for(let M=0;M<b;M++){let v=-i/2+i*(M+.5)/b,S=o.drop*(.72+.28*(M*7%5)/4);h.push(v,a,c,v,a-S,c);for(let C=a-.06;C>a-S;C-=.1)u.push(v+(this.rand()-.5)*.01,C,c+.005)}h.push(-i/2,a,c,i/2,a,c),this.hitBox(i+.2,o.drop+.15,.3,a-o.drop/2)}else{let b=Math.max(1,Math.round(i/.7)),M=o.style==="swag"?Math.min(.22,i/b*.28):.015,v=H=>{let R=H*b%1;return a-M*4*R*(1-R)},S=o.style==="swag"?.075:.085,C=Math.max(6,Math.round(i*(o.style==="swag"?1.15:1)/S));for(let H=0;H<=80;H++){let R=H/80;h.push(-i/2+i*R,v(R),c),H&&H<80&&h.push(-i/2+i*R,v(R),c)}for(let H=0;H<C;H++){let R=(H+.5)/C;u.push(-i/2+i*R,v(R)-.02,c+.008)}this.hitBox(i+.2,.45,.3,a-.15)}let f=new Ye(new Dt().setAttribute("position",new Rt(h,3)),new je({color:"#1e3324"}));this.model.add(f),this.bulbs(u,.016);let d=o.style==="curtain"?a-o.drop/2:a-.25,w=Math.max(1,Math.round(i/2.4));for(let b=0;b<w;b++)this.room(1.4/Math.sqrt(w),2.4,-i/2+i*(b+.5)/w,d,.3)}};function dn(s,t){return s.festive.kind==="tree"?new Fs(s):new Vs(s,t)}function rs(s,t=!1){let e=s[0].index!==null,o=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),n={},r={},a=s[0].morphTargetsRelative,c=new Dt,u=0;for(let h=0;h<s.length;++h){let f=s[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let w in f.attributes){if(!o.has(w))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+w+'" attribute exists among all geometries, or in none of them.'),null;n[w]===void 0&&(n[w]=[]),n[w].push(f.attributes[w]),d++}if(d!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let w in f.morphAttributes){if(!i.has(w))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[w]===void 0&&(r[w]=[]),r[w].push(f.morphAttributes[w])}if(t){let w;if(e)w=f.index.count;else if(f.attributes.position!==void 0)w=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,w,h),u+=w}}if(e){let h=0,f=[];for(let d=0;d<s.length;++d){let w=s[d].index;for(let b=0;b<w.count;++b)f.push(w.getX(b)+h);h+=s[d].attributes.position.count}c.setIndex(f)}for(let h in n){let f=fn(n[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in r){let f=r[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let w=[];for(let M=0;M<r[h].length;++M)w.push(r[h][M][d]);let b=fn(w);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(b)}}}return c}function fn(s){let t,e,o,i=-1,n=0;for(let u=0;u<s.length;++u){let h=s[u];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=h.normalized),o!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=h.count*e}let r=new t(n),a=new kt(r,e,o),c=0;for(let u=0;u<s.length;++u){let h=s[u];if(h.isInterleavedBufferAttribute){let f=c/e;for(let d=0,w=h.count;d<w;d++)for(let b=0;b<e;b++){let M=h.getComponent(d,b);a.setComponent(d+f,b,M)}}else r.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var Fe=Math.PI*2,Ws=s=>{let t=Math.min(1,Math.max(0,s));return t*t*(3-2*t)},cr=s=>{let t=Math.min(1,Math.max(0,s))-1;return 1+t*t*(2.6*t+1.6)},Ho=null;function ls(){if(Ho)return Ho;let s=document.createElement("canvas");s.width=s.height=64;let t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ho=new Kt(s),Ho.colorSpace=Ie,Ho}var as=new pt;function vn(s,t){return s.getDrawingBufferSize(as),as.y/(2*Math.tan(tt.degToRad(t.fov)/2))}var hr=`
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
`,ur=`
  uniform sampler2D map;
  varying float vAlpha;
  void main() {
    float a = texture2D(map, gl_PointCoord).a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(0.93, 0.96, 1.0, a);
  }
`;function dr(s,t){let e=s.x1-s.x0,o=s.z1-s.z0,i=s.y1-s.y0,n=Math.round(Math.min(4200,Math.max(1500,e*o*i*1.25))),r=new Float32Array(n*3),a=new Float32Array(n),c=new Float32Array(n),u=new Float32Array(n);for(let w=0;w<n;w++){r[w*3]=s.x0+t()*e,r[w*3+1]=s.y0+t()*i,r[w*3+2]=s.z0+t()*o;let b=t();c[w]=b<.72?.028+t()*.018:b<.95?.05+t()*.02:.08+t()*.04,a[w]=(.35+t()*.35)*(c[w]>.07?.7:1),u[w]=t()}let h=new Dt().setAttribute("position",new kt(r,3)).setAttribute("speed",new kt(a,1)).setAttribute("size",new kt(c,1)).setAttribute("phase",new kt(u,1)),f={map:{value:ls()},time:{value:0},scale:{value:800},opacity:{value:0},wind:{value:.12},sway:{value:1},roofY:{value:3},area:{value:new Ee(s.x0,s.z0,e,o)},column:{value:new pt(s.y0,i)},roof:{value:new Ee}},d=new ho(h,new Pt({uniforms:f,vertexShader:hr,fragmentShader:ur,transparent:!0,depthWrite:!1}));return d.frustumCulled=!1,d.onBeforeRender=(w,b,M)=>{f.scale.value=vn(w,M)},{points:d,uniforms:f}}var fr=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,pr=`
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
`;function mr(s,t,e){let i=document.createElement("canvas");i.width=i.height=512;let n=i.getContext("2d");n.fillStyle="#ffffff",n.fillRect(0,0,512,512);for(let M=0;M<70;M++){let v=e()*512,S=e()*512,C=20+e()*70,H=n.createRadialGradient(v,S,0,v,S,C);H.addColorStop(0,`rgba(170,190,220,${.1+e()*.12})`),H.addColorStop(1,"rgba(170,190,220,0)"),n.fillStyle=H,n.fillRect(v-C,S-C,C*2,C*2)}let r=512/(2*s);for(let[M,v,S]of t){let C=256+M*r,H=512/2+v*r,R=S*r,L=n.createRadialGradient(C,H,0,C,H,R);L.addColorStop(0,"rgba(80,100,140,0.45)"),L.addColorStop(.55,"rgba(90,110,150,0.25)"),L.addColorStop(1,"rgba(90,110,150,0)"),n.fillStyle=L,n.fillRect(C-R,H-R,R*2,R*2)}let a=new Kt(i);a.colorSpace=Ie;let c=document.createElement("canvas");c.width=c.height=256;let u=c.getContext("2d"),h=u.createRadialGradient(128,128,20,128,128,128);h.addColorStop(0,"#ffffff"),h.addColorStop(.6,"#ffffff"),h.addColorStop(1,"#000000"),u.fillStyle=h,u.fillRect(0,0,256,256);let f=new Kt(c),d={map:{value:a},alphaMap:{value:f},opacity:{value:0},light:{value:new k(1,1,1)},glow:{value:gr("#2a3a5c",.9)}},w=new Pt({uniforms:d,vertexShader:fr,fragmentShader:pr,transparent:!0,depthWrite:!1}),b=new A(new Io(s,64),w);return b.rotation.x=-Math.PI/2,{mesh:b,uniforms:d,albedo:new N("#e3eaf5")}}function gr(s,t=1){let e=new N(s).multiplyScalar(t);return new k(e.r,e.g,e.b)}var wr=`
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
`,vr=`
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
`;function pn(s){return new Pt({uniforms:{...s,growth:{value:1},rising:{value:1},still:{value:1}},vertexShader:wr,fragmentShader:vr,side:Xe})}function Xs(s,{foot:t=s.position,delay:e=0,flat:o=!1,local:i=!1,skip:n=[]}={}){s.updateMatrixWorld(!0);let r=i?s.matrixWorld.clone().invert():s.parent?s.parent.matrixWorld.clone().invert():new xe,a=[t.x,t.y,t.z,e],c=(f,d)=>{let w=new Float32Array(f*d.length);for(let b=0;b<w.length;b++)w[b]=d[b%d.length];return w},u=[],h=f=>{if(!n.includes(f)){if(f.isMesh){let d=f.geometry.index?f.geometry.toNonIndexed():f.geometry.clone();for(let v of Object.keys(d.attributes))["position","normal","color"].includes(v)||d.deleteAttribute(v);d.applyMatrix4(new xe().multiplyMatrices(r,f.matrixWorld)),(o||!d.attributes.normal)&&d.computeVertexNormals();let w=d.attributes.position.count,b=f.material;d.attributes.color||d.setAttribute("color",new kt(c(w,b.color.clone().multiplyScalar(1-(b.metalness||0)*.55).toArray()),3));let M=b.emissive?b.emissive.clone().multiplyScalar(b.emissiveIntensity??1):new N(0);d.setAttribute("glow",new kt(c(w,M.toArray()),3)),d.setAttribute("grow",new kt(c(w,a),4)),u.push(d)}for(let d of f.children)h(d)}};return h(s),u}function qs(s,t,e=[]){let o=Xs(s,{local:!0,skip:e}),i=[],n=r=>{if(!e.includes(r)){r.isMesh&&i.push(r);for(let a of r.children)n(a)}};n(s);for(let r of i)r.parent.remove(r);o.length&&s.add(new A(rs(o),t))}var br=`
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
`,Er=`
  uniform sampler2D map;
  varying float vAlpha;
  void main() {
    float a = texture2D(map, gl_PointCoord).a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vec3(1.7, 1.85, 2.2) * a, 1.0);
  }
`;function xr(s,t){let e=s.length/3,o=new Dt().setAttribute("position",new Rt(s,3)).setAttribute("phase",new kt(Float32Array.from({length:e},()=>t()),1)),i={map:{value:ls()},time:{value:0},scale:{value:800},opacity:{value:0}},n=new ho(o,new Pt({uniforms:i,vertexShader:br,fragmentShader:Er,transparent:!0,depthWrite:!1,blending:ce}));return n.frustumCulled=!1,n.onBeforeRender=(r,a,c)=>{i.scale.value=vn(r,c)},{mesh:n,uniforms:i}}var yr={base:"#143524",tip:"#f2f6fb"},Mr=new J({roughness:.95});function mn(s,t){let e=new N(t),o=s.attributes.position.count,i=new Float32Array(o*3);for(let n=0;n<o;n++)i[n*3]=e.r,i[n*3+1]=e.g,i[n*3+2]=e.b;return s.setAttribute("color",new kt(i,3)),s}function Tr(s,t,e){let o=s*(.27+e()*.07),i=s*.12,n=i*.8,r=s-n,a=Math.min(5,3+Math.round(s)),c=[mn(V(o*.08,o*.11,i+.05,null,7).geometry,"#3b2a1d")],u=new at(1,12,5,0,Fe,0,Math.PI/2);u.scale(o*.95,.09,o*.95),c.push(mn(u,"#eef3fa"));let h=M=>o*Math.max(0,1-(M-n)/r),f=r/a*1.7,d=[];for(let M=0;M<a;M++){let v=n+(r-f*.55)*(M/Math.max(1,a-1)),S=Math.min(s,v+f),C=h(v)*1.1,H=Math.max(.01,h(S)*.3);d.push({yb:v,yt:S,rb:C,rt:H});let R=Ns(C,H,S-v,.06*s*.35,yr,e);R.rotateY(e()*Fe),R.translate(0,(v+S)/2,0),c.push(R)}return{mesh:new A(rs(c),t),outer:M=>d.reduce((v,S)=>M<S.yb||M>S.yt?v:Math.max(v,S.rb+(S.rt-S.rb)*((M-S.yb)/(S.yt-S.yb))),0),y0:n,span:r}}function Rr(){let s=new F,t=new J({color:"#f4f7fc",roughness:.9,emissive:"#22304c",emissiveIntensity:.35}),e=p("#15161a",{rough:.6}),o=[[.3,.26],[.22,.68],[.155,.99]];for(let[h,f]of o){let d=new A(new at(h,20,14),t);d.position.y=f,d.scale.y=.94,s.add(d)}for(let h of[-.05,.05])s.add(g(new A(new at(.018,8,6),e),h,1.03,.14));for(let h of[.6,.7,.8])s.add(g(new A(new at(.02,8,6),e),0,h,.215-Math.abs(h-.68)*.25));let i=new A(new uo(.025,.14,10),p("#ec7a1c",{rough:.5}));i.rotation.x=Math.PI/2,i.position.set(0,.99,.2),s.add(i);let n=p("#4a3322",{rough:.9});for(let h of[-1,1]){let f=new A(new St(.012,.016,.42,6),n);f.position.set(h*.34,.78,0),f.rotation.z=h*-1.05,s.add(f);let d=new A(new St(.008,.01,.12,5),n);d.position.set(h*.5,.92,0),d.rotation.z=h*-.3,s.add(d)}let r=p("#1b1d24",{rough:.7});s.add(g(V(.13,.13,.015,r,20),0,1.11,0)),s.add(g(V(.085,.09,.16,r,20),0,1.12,0)),s.add(g(V(.091,.091,.03,p("#b3202c",{rough:.6}),20),0,1.13,0));let a=p("#c8102e",{rough:.95}),c=new A(new ue(.15,.035,8,20),a);c.rotation.x=Math.PI/2,c.position.y=.86,s.add(c);let u=new A(new nt(.07,.24,.025),a);return u.position.set(.09,.74,.17),u.rotation.z=.25,s.add(u),s}function Sr(s){let t=new F,e=p("#7a5534",{rough:.9}),o=p("#c9a77d",{rough:.9}),i=p("#2b1d14",{rough:.8}),n=new A(new Go(.13,.36,4,10),e);n.rotation.x=Math.PI/2,n.position.y=.5,t.add(n);let r=new A(new St(.06,.08,.3,8),e);r.position.set(0,.68,.27),r.rotation.x=.6,t.add(r);let a=new A(new Go(.065,.12,4,8),e);a.rotation.x=Math.PI/2-.25,a.position.set(0,.82,.38),t.add(a);let c=new A(new at(.05,8,6),o);c.position.set(0,.79,.47),t.add(c);let u=s?new J({color:"#ff2a2a",emissive:"#ff1a1a",emissiveIntensity:3.2,roughness:.3}):i;t.add(g(new A(new at(s?.034:.022,10,8),u),0,.8,.52));let h=p("#d8c19a",{rough:.7});for(let w of[-1,1]){let b=new A(new St(.008,.012,.2,5),h);b.position.set(w*.06,.95,.33),b.rotation.z=w*-.5,b.rotation.x=-.3,t.add(b);let M=new A(new St(.006,.009,.09,5),h);M.position.set(w*.1,.99,.37),M.rotation.z=w*.2,M.rotation.x=.5,t.add(M);let v=new A(new uo(.025,.07,6),e);v.position.set(w*.07,.88,.32),v.rotation.z=w*-1.2,t.add(v)}t.add(g(new A(new at(.04,8,6),o),0,.55,-.31));let f=new A(new ue(.135,.018,6,16),p("#b3202c",{rough:.5}));f.position.set(0,.5,.12),t.add(f),t.add(g(new A(new at(.03,8,6),p("#e0b64a",{rough:.3,metal:.8})),0,.36,.14));let d=[];for(let[w,b,M]of[[-.07,.2,1],[.07,.2,1],[-.07,-.2,0],[.07,-.2,0]]){let v=new F;v.position.set(w,.45,b);let S=new A(new St(.022,.018,.36,6),e);S.position.y=-.18;let C=new A(new St(.022,.024,.04,6),i);C.position.y=-.37,v.add(S,C),v.userData.front=M,d.push(v),t.add(v)}return t.userData.legs=d,t}function Hr(s){let t=new F,e=new F;t.add(e);let o=new J({color:"#b5121b",roughness:.4,metalness:.15}),i=new J({color:"#e2b552",roughness:.25,metalness:.85,emissive:"#5a3a00",emissiveIntensity:.4}),n=.62,r=new Do;r.moveTo(-.6,0),r.lineTo(-.62,.6),r.quadraticCurveTo(-.6,.66,-.5,.62),r.lineTo(-.34,.34),r.lineTo(.3,.32),r.quadraticCurveTo(.6,.36,.62,.52),r.quadraticCurveTo(.7,.36,.5,.12),r.quadraticCurveTo(.42,0,.3,0),r.lineTo(-.6,0);let a=new Uo(r,{depth:n,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:10});a.rotateY(-Math.PI/2),a.translate(n/2,.12,0),e.add(new A(a,o));for(let H of[-1,1]){let R=new A(new nt(.02,.035,.86),i);R.position.set(H*(n/2+.02),.3,0),e.add(R)}for(let H of[-1,1]){let R=H*(n/2-.04),L=new Lo([new k(R,.02,-.72),new k(R,-.04,-.5),new k(R,-.04,.45),new k(R,.02,.72),new k(R,.18,.82),new k(R,.26,.72)]);e.add(new A(new Fo(L,40,.018,6),i));for(let $ of[-.4,.3])e.add(g(new A(new St(.012,.012,.16,6),i),R,.04,$))}let c=new F;c.position.set(0,.34,-.3);let u=p("#c8141e",{rough:.7}),h=p("#f3f1ec",{rough:.95}),f=p("#f0bfa0",{rough:.8}),d=new A(new at(.2,16,12),u);d.scale.set(1,1.15,.95),d.position.y=.2,c.add(d),c.add(g(V(.2,.2,.05,p("#17181c",{rough:.5}),16),0,.14,0)),c.add(g(new A(new nt(.06,.045,.02),i),0,.165,.2)),c.add(g(new A(new at(.1,14,10),f),0,.5,.02));let w=new A(new uo(.1,.2,12),h);w.rotation.x=Math.PI,w.position.set(0,.4,.07),c.add(w),c.add(g(new A(new at(.022,8,6),p("#e7928a",{rough:.6})),0,.5,.115));let b=new A(new ue(.095,.03,8,18),h);b.rotation.x=Math.PI/2,b.position.y=.58,c.add(b);let M=new A(new uo(.095,.24,14),u);M.position.set(0,.68,-.03),M.rotation.x=-.45,c.add(M),c.add(g(new A(new at(.035,10,8),h),0,.76,-.12));for(let H of[-1,1]){let R=new A(new Go(.05,.2,4,8),u);R.position.set(H*.17,.26,.12),R.rotation.x=1.1,c.add(R),c.add(g(new A(new at(.045,8,6),p("#202227",{rough:.7})),H*.15,.2,.25))}e.add(c);let v=new A(new at(.22,14,10),p("#7a4f2c",{rough:.95}));v.scale.set(1,1.1,.9),v.position.set(0,.52,-.52),e.add(v);for(let[H,R]of[[-.1,"#2e7d4f"],[.1,"#2e4fa8"]]){let L=new A(new nt(.12,.12,.12),p(R,{rough:.6}));L.position.set(H,.74,-.5),L.rotation.y=H*4,e.add(L)}let S=[];for(let H=0;H<2;H++)for(let R of[-1,1]){let L=Sr(H===1&&R===-1);L.position.set(R*.24,-.08,1.35+H*.95),L.userData.phase=H*1.3+(R>0?.5:0),S.push(L),t.add(L)}let C=[];for(let H of[-1,1])C.push(H*.15,.55,-.05,H*.24,.43,1.45),C.push(H*.24,.43,1.45,H*.24,.43,2.4);t.add(new Ye(new Dt().setAttribute("position",new Rt(C,3)),new je({color:"#d8b04a"}))),qs(e,s);for(let H of S){for(let R of H.userData.legs)qs(R,s);qs(H,s,H.userData.legs)}return{team:t,deer:S}}var gn=["#ff3b3b","#ffb21f","#2fd85c","#3b82ff","#ff4fd2","#fff1c9"],_r=["#ffd47a","#ffe7b3","#ffc35a"],Cr=`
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
`,Ar=`
  uniform sampler2D map;
  varying vec3 vColor;
  void main() {
    float a = texture2D(map, gl_PointCoord).a;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a);
  }
`,zr=()=>({map:{value:ls()},time:{value:0},level:{value:0},still:{value:0},scale:{value:400}});function wn(s,t,e,o,i){let n=s.length/3,r=new Float32Array(n*3),a=new N;for(let h=0;h<n;h++)a.set(t[h%t.length]).toArray(r,h*3);let c=new Dt().setAttribute("position",new Rt(s,3)).setAttribute("color",new kt(r,3)).setAttribute("phase",new kt(Float32Array.from({length:n},()=>i()),1)),u=new ho(c,new Pt({uniforms:{...o,size:{value:e}},vertexShader:Cr,fragmentShader:Ar,transparent:!0,depthWrite:!1,blending:ce}));return u.visible=!1,u.frustumCulled=!1,u.onBeforeRender=h=>{h.getDrawingBufferSize(as),o.scale.value=as.y/2},{pts:u}}var kr=new at(1,9,6);function Pr(s,t,e){let o=[];for(let r of s)for(let a=r.a+.03;a<r.b-.02;a+=.075){let c=.075+e()*.03,u=.12+e()*.025,h=.028+e()*.022,f=(e()-.5)*.02;o.push(r.axis==="x"?[a,r.c+f,c,h,u,r.y]:[r.c+f,a,u,h,c,r.y])}if(!o.length)return null;let i=new co(kr,t,o.length),n=new xe;return o.forEach(([r,a,c,u,h],f)=>i.setMatrixAt(f,n.makeScale(c,u,h).setPosition(r,0,a))),i.position.y=o[0][5]+.005,i.castShadow=!1,i.receiveShadow=!0,i.visible=!1,i}function bn(s,t,e,{azimuth:o=()=>t.camera.azimuth}={}){let i=new F;i.visible=!1,s.add(i);let n=Me(1225),{minX:r,minZ:a,maxX:c,maxZ:u}=t.bounds,h=(r+c)/2,f=(a+u)/2,d=Math.max(c-r,u-a),w=d*.75+3.5,b=-.3,M=null,v=null;s.traverse(z=>{z.isDirectionalLight&&!M&&(M=z),z.isHemisphereLight&&!v&&(v=z)});let S={moonDir:{value:new k(0,1,0)},moonColor:{value:new k},sky:{value:new k},earth:{value:new k}},C=pn(S),H=pn(S),R=(c-r)/2+.35,L=(u-a)/2+.35,$=z=>Math.min(R/Math.max(.001,Math.abs(Math.cos(z))),L/Math.max(.001,Math.abs(Math.sin(z)))),x=tt.degToRad(t.camera.azimuth),I=z=>Math.cos(z)*Math.sin(x)+Math.sin(z)*Math.cos(x),G=[],P=[],X=[],st=Rr();{let z=Math.atan2(Math.cos(x),Math.sin(x))+.62,j=$(z)+.9;st.position.set(h+Math.cos(z)*j,b,f+Math.sin(z)*j),st.rotation.y=x-.35,G.push(...Xs(st,{delay:.25})),X.push([st.position.x-h,st.position.z-f,.55])}let mt=[],rt=zr(),re=[],Q=Math.round(Math.min(22,Math.max(12,d*1.5)));for(let z=0;z<Q;z++){let j=z/Q*Fe+(n()-.5)*(Fe/Q)*.8,q=I(j),U=1.1+n()*1.3,O=.7+n()*1.9;q>.55&&(U*=.55,O+=1.2);let ot=$(j)+O+U*.25,It=h+Math.cos(j)*ot,Wt=f+Math.sin(j)*ot;if(ot>w*.86||Math.hypot(It-st.position.x,Wt-st.position.z)<.9||re.some(wt=>Math.hypot(wt.x-It,wt.z-Wt)<.75))continue;let oe=Tr(U,Mr,n),ut=.1+n()*.8;oe.mesh.position.set(It,b,Wt),G.push(...Xs(oe.mesh,{delay:ut,flat:!0})),X.push([It-h,Wt-f,U*.42]),re.push({x:It,z:Wt,tree:oe,h:U,facing:q,delay:ut})}let W=new F;i.add(W);let et=mr(w,X,n);et.mesh.position.set(h,b,f),W.add(et.mesh),W.add(new A(rs(G),C));for(let z of G)z.dispose();let K=re.filter(z=>z.h>1.4&&z.facing<.3),Jt=Math.min(4,K.length);for(let z=0;z<Jt;z++){let{x:j,z:q,tree:U,h:O,delay:ot}=K[Math.floor((z+.5)*K.length/Jt)],It=[],Wt=3+Math.round(O*1.5),oe=Math.round(30+O*22);for(let se=0;se<oe;se++){let io=(se+.5)/oe,no=U.y0+.05+io*U.span*.9,ro=io*Wt*Fe,ao=U.outer(no)*1.02+.03;It.push(Math.cos(ro)*ao,no,Math.sin(ro)*ao)}let ut=wn(It,z%2?gn:_r,.17,rt,n),wt=new F;wt.position.set(j,b,q),wt.add(ut.pts),W.add(wt),P.push({obj:wt,delay:ot}),mt.push(ut)}let bt=[];for(let z=0;z<520;z++){let j=n()*Fe,q=$(j)+.15+Math.sqrt(n())*(w*.78-$(j));bt.push(h+Math.cos(j)*q,b+.02,f+Math.sin(j)*q)}let Et=xr(bt,n);W.add(Et.mesh);let Re=3.5,Ut=dr({x0:r-Re,x1:c+Re,z0:a-Re,z1:u+Re,y0:b,y1:7},n);i.add(Ut.points);let Co=new J({color:"#f2f6fc",roughness:.92,emissive:"#26344f",emissiveIntensity:.45}),Ve=[];for(let{house:z}of e)for(let{parent:j,points:q,snow:U}of z.decor||[]){let O=Pr(U||[],Co,n);if(O&&(j.add(O),Ve.push(O)),!q.length)continue;let ot=wn(q,gn,.2,rt,n);j.add(ot.pts),mt.push(ot)}let gt=new F;i.add(gt);let{team:xt,deer:Ao}=Hr(H);xt.visible=!1,xt.scale.setScalar(1.1),gt.add(xt);let Gt=220,Se=new Float32Array(Gt*3),y=new Float32Array(Gt*3),vt=new Float32Array(Gt*3),we=new Float32Array(Gt),Yt=new Dt().setAttribute("position",new kt(Se,3)).setAttribute("color",new kt(y,3)),yt=new ho(Yt,new vi({size:.18,map:ls(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:ce}));yt.frustumCulled=!1,yt.visible=!1,gt.add(yt);let Ge=["#ffd66b","#fff2c4","#ffb84a","#d9ecff"].map(z=>new N(z)),He=0,te=!1,lt=null,_e=6,ve=new k,oo=new k;function zo(){let z=tt.degToRad(o()),j=new k(Math.cos(z),0,-Math.sin(z)),q=new k(-Math.sin(z),0,-Math.cos(z)),U=n()<.5?1:-1,O=d*.7+5,ot=new k(h,0,f).addScaledVector(q,.6+n()*1.2);lt={from:ot.clone().addScaledVector(j,-O*U),to:ot.clone().addScaledVector(j,O*U),height:ae.wallHeight+1.2+n()*.6,t:0,duration:(So()?13:9)+d*.25},xt.visible=!0,yt.visible=!0}function $t(z,j){return j.lerpVectors(lt.from,lt.to,z),j.y=lt.height+1.1*(1-Math.sin(Math.PI*z))+.12*Math.sin(z*Fe*3),j}function so(z){if(lt||(At&&(_e-=z),_e<=0&&At&&zo()),lt){lt.t+=z;let q=lt.t/lt.duration;if(q>=1)lt=null,xt.visible=!1,_e=50+n()*70;else{$t(q,xt.position),$t(Math.min(1,q+.01),oo),xt.lookAt(oo.add(gt.position));for(let U of Ao){let O=lt.t*9+U.userData.phase;U.position.y=-.08+Math.sin(O)*.04;for(let ot of U.userData.legs)ot.rotation.x=(ot.userData.front?1:-1)*(.25+.55*Math.sin(O))}for(He-=z;He<=0;){He+=1/45;let U=-1;for(let O=0;O<Gt;O++)if(we[O]<=0){U=O;break}if(U<0)break;xt.updateMatrix(),ve.set((n()-.5)*.5,-.02,-.5-n()*.2).applyMatrix4(xt.matrix),Se[U*3]=ve.x,Se[U*3+1]=ve.y,Se[U*3+2]=ve.z,vt[U*3]=(n()-.5)*.25,vt[U*3+1]=-.15-n()*.25,vt[U*3+2]=(n()-.5)*.25,we[U]=1,te=!0}}}if(!te)return;let j=!1;for(let q=0;q<Gt;q++){if(we[q]<=0){y[q*3]=y[q*3+1]=y[q*3+2]=0;continue}j=!0,we[q]-=z/1.8;for(let ot=0;ot<3;ot++)Se[q*3+ot]+=vt[q*3+ot]*z;let U=Ge[q%Ge.length],O=Math.max(0,we[q])**1.5*(.7+.6*Math.sin(ee*20+q))*1.8;y[q*3]=U.r*O,y[q*3+1]=U.g*O,y[q*3+2]=U.b*O}te=j,yt.visible=j||!!lt,Yt.attributes.position.needsUpdate=!0,Yt.attributes.color.needsUpdate=!0}let At=!1,Mt=0,zt=0,ee=0,ae=t.levels[0],Ot=new N;function ko(){M&&(S.moonDir.value.subVectors(M.position,M.target.position).normalize(),Ot.copy(M.color).multiplyScalar(M.intensity),S.moonColor.value.set(Ot.r,Ot.g,Ot.b)),v&&(Ot.copy(v.color).multiplyScalar(v.intensity),S.sky.value.set(Ot.r,Ot.g,Ot.b),Ot.copy(v.groundColor).multiplyScalar(v.intensity),S.earth.value.set(Ot.r,Ot.g,Ot.b));let z=Math.max(0,S.moonDir.value.y),j=S.moonColor.value,q=S.sky.value,{r:U,g:O,b:ot}=et.albedo;et.uniforms.light.value.set(U*(j.x*z+q.x)/Math.PI,O*(j.y*z+q.y)/Math.PI,ot*(j.z*z+q.z)/Math.PI)}function Ne(){lt||(gt.position.y=ae.elevation),Ut.uniforms.column.value.set(b,ae.elevation+7-b);let z=t.bounds;Ut.uniforms.roof.value.set(z.minX-.1,z.minZ-.1,z.maxX+.1,z.maxZ+.1),Ut.uniforms.roofY.value=ae.elevation+ae.wallHeight}return{get on(){return At},get animating(){return At||Mt>.001||zt>.001||!!lt},set(z){At=!!z,At&&(i.visible=!0,_e=Math.min(_e,6))},setLevel(z){ae=z,Ne()},santa(){At&&!lt&&zo()},update(z){let j=At?1:0;if(Mt===j&&zt===j&&!At&&!lt)return;Mt+=(j-Mt)*(1-Math.exp(-z*3)),Math.abs(j-Mt)<.002&&(Mt=j),zt=At?Math.min(1,zt+z/2.2):Math.max(0,zt-z/1.2),ee+=z,i.visible=Mt>.001||zt>.001;let q=So();ko(),et.uniforms.opacity.value=Mt,Ut.uniforms.time.value=ee,Ut.uniforms.opacity.value=.9*Mt,Ut.uniforms.wind.value=q?0:.12,Ut.uniforms.sway.value=q?0:1,q&&(Ut.uniforms.time.value=ee*.6),Et.uniforms.time.value=q?ee*.3:ee,Et.uniforms.opacity.value=Mt;let U=C.uniforms;U.growth.value=zt,U.rising.value=At?1:0,U.still.value=q?1:0;for(let{obj:O,delay:ot}of P){let It=(zt*1.8-ot)/.8,Wt=At?q?Ws(It):cr(It):Ws(zt*1.8-ot*.3);O.visible=Wt>.001,O.scale.setScalar(Math.max(.001,Wt))}for(let O of Ve)O.visible=zt>.001,O.scale.y=Math.max(.001,Ws(zt*1.5));rt.time.value=ee,rt.level.value=3*Mt,rt.still.value=q?1:0;for(let O of mt)O.pts.visible=Mt>.01;gt.position.y+=(ae.elevation-gt.position.y)*(1-Math.exp(-z*2.5)),so(z),!At&&Mt===0&&lt&&(lt=null,xt.visible=!1)},dispose(){s.remove(i);for(let z of mt)z.pts.parent?.remove(z.pts);for(let z of Ve)z.parent?.remove(z)}}}var Be=.17,Br=.38,cs=.24,En=.55,Gr=.32,js={cleaning:"#4fa8ff",returning:"#4fa8ff",paused:"#ffb21f",idle:"#9aa3b5",docked:"#3ce872",charging:"#3ce872",error:"#ff3b4a",offline:"#5b6170"},hs=class{constructor(t){this.points=t.length?t:[[0,0]],this.cum=[0];for(let e=1;e<this.points.length;e++){let[o,i]=this.points[e-1],[n,r]=this.points[e];this.cum.push(this.cum[e-1]+Math.hypot(n-o,r-i))}this.length=this.cum[this.cum.length-1]}along(t){let e=this.points;if(e.length<2)return{x:e[0][0],z:e[0][1],heading:0};let o=Math.min(Math.max(0,t),this.length),i=1;for(;i<e.length-1&&this.cum[i]<o;)i++;let n=this.cum[i]-this.cum[i-1]||1,r=(o-this.cum[i-1])/n,[a,c]=e[i-1],[u,h]=e[i];return{x:a+(u-a)*r,z:c+(h-c)*r,heading:Math.atan2(u-a,h-c)}}},Ys=(s,[t,e])=>t>s.x-.001&&t<s.x+s.w+.001&&e>s.z-.001&&e<s.z+s.d+.001;function Ir(s,t){let e=s.rooms.filter(i=>i.level===t),o=[];for(let i of s.openings){if(i.level!==t||i.type==="window")continue;let n=[(i.from[0]+i.to[0])/2,(i.from[1]+i.to[1])/2],a=i.from[1]===i.to[1]?[0,.32]:[.32,0],c=[n[0]-a[0],n[1]-a[1]],u=[n[0]+a[0],n[1]+a[1]],h=e.find(d=>Ys(d,c)),f=e.find(d=>Ys(d,u));h&&f&&h!==f&&o.push({a:h.id,b:f.id,pa:c,pb:u})}return o}function xn(s,t,e){if(t===e)return[];let o=new Map([[t,null]]),i=[t];for(;i.length;){let r=i.shift();if(r===e)break;for(let a of s)for(let[c,u,h,f]of[[a.a,a.b,a.pa,a.pb],[a.b,a.a,a.pb,a.pa]])c===r&&!o.has(u)&&(o.set(u,{room:r,through:[h,f]}),i.push(u))}if(!o.has(e))return[];let n=[];for(let r=e;o.get(r);r=o.get(r).room)n.unshift(...o.get(r).through);return n}function Lr(s,t){let e=s.x+cs,o=s.x+s.w-cs,i=s.z+cs,n=s.z+s.d-cs;if(o<=e||n<=i)return[[(s.x+s.x+s.w)/2,(s.z+s.z+s.d)/2]];let r=s.w>=s.d,a=r?[i,n]:[e,o],c=r?[e,o]:[i,n],u=Math.max(1,Math.round((a[1]-a[0])/Br)),h=Math.abs((r?t[1]:t[0])-a[1])<Math.abs((r?t[1]:t[0])-a[0]),f=Math.abs((r?t[0]:t[1])-c[1])<Math.abs((r?t[0]:t[1])-c[0]),d=[];for(let w=0;w<=u;w++){let b=a[0]+(a[1]-a[0])*(h?u-w:w)/u,M=w%2===0!==f,[v,S]=M?[c[0],c[1]]:[c[1],c[0]];r?d.push([v,b],[S,b]):d.push([b,v],[b,S])}return d}var us=class{constructor(t,e,{onReturnTime:o}={}){this.cfg=t,this.id=t.id,this.config=e,this.onReturnTime=o,this.ways=Ir(e,t.level),this.roomOf=C=>e.rooms.find(H=>H.level===t.level&&Ys(H,C))?.id,this.group=new F;let[i,n]=t.mount.pos,r=tt.degToRad(t.mount.rot),a=[Math.sin(r),Math.cos(r)];this.dockAt=[i+a[0]*.3,n+a[1]*.3],this.dockHeading=r,this.dock=new F,this.dock.position.set(i,0,n),this.dock.rotation.y=r;let c=p("#eef0f3",{rough:.35}),u=p("#1a1d24",{rough:.5});this.dock.add(g(T(.34,.012,.34,u,{r:.01}),0,0,.17)),this.dock.add(g(T(.32,.3,.13,c,{r:.03}),0,0,.065)),this.dockLed=new J({color:"#202228",emissive:"#000000",roughness:.4}),this.dock.add(g(new A(new nt(.09,.012,.004),this.dockLed),0,.24,.132)),this.group.add(this.dock),this.robot=new F;let h=V(Be,Be,.085,p("#f2f3f5",{rough:.3}),40);h.position.y=.012;let f=V(Be*.94,Be*.94,.006,p("#d9dce2",{rough:.25,metal:.1}),40);f.position.y=.097;let d=V(.045,.048,.03,p("#e9ebef",{rough:.3}),24);d.position.set(0,.1,.06);let w=new A(new St(Be+.004,Be+.004,.05,32,1,!0,-Math.PI/2.6,Math.PI/1.3),u);w.position.y=.045,this.ledMat=new J({color:"#202228",emissive:"#000000",roughness:.4});let b=new A(new ue(.03,.004,6,24),this.ledMat);b.rotation.x=Math.PI/2,b.position.set(0,.104,-.05),this.mop=new A(new St(Be*.8,Be*.8,.008,28),p("#5aa8ff",{rough:.9})),this.mop.position.set(0,.006,-.06),this.brush=new F,this.brush.position.set(.11,.008,.1);for(let C=0;C<3;C++){let H=g(T(.08,.003,.006,u,{r:0}),.04,0,0),R=new F;R.rotation.y=C*Math.PI*2/3,R.add(H),this.brush.add(R)}this.robot.add(h,f,d,w,b,this.mop,this.brush),this.robot.traverse(C=>{C.isMesh&&(C.castShadow=!0,C.receiveShadow=!0)}),this.ping=new A(new Oo(.2,.23,40),new ct({color:"#7fc4ff",transparent:!0,opacity:0,depthWrite:!1})),this.ping.rotation.x=-Math.PI/2,this.ping.position.y=.02,this.robot.add(this.ping);let M=document.createElement("canvas");M.width=M.height=64;let v=M.getContext("2d"),S=v.createRadialGradient(32,32,8,32,32,32);S.addColorStop(0,"rgba(255,255,255,0.9)"),S.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=S,v.fillRect(0,0,64,64),this.glow=new A(new Ce(.75,.75),new ct({map:new Kt(M),color:"#4fa8ff",transparent:!0,opacity:0,depthWrite:!1,blending:ce})),this.glow.rotation.x=-Math.PI/2,this.glow.position.y=.004,this.robot.add(this.glow),this.robot.scale.setScalar(1.35),this.group.add(this.robot),this.hit=new A(new St(.32,.32,.3,12),new ct),this.hit.position.y=.15,this.hit.visible=!1,this.hit.userData={kind:"vacuum",id:t.id},this.robot.add(this.hit),this.state={status:"docked",job:null,mop:"off"},this.pose={x:this.dockAt[0],z:this.dockAt[1],heading:this.dockHeading},this.shown={...this.pose},this.cleanPath=null,this.cleanKey="",this.homePath=null,this.homeKey="",this.pingT=0,this.time=0,this.hoverGoal=0,this.place(!0)}anchor(t){return t.set(0,.35,0).applyMatrix4(this.robot.matrixWorld)}get where(){return[this.shown.x,this.shown.z]}planClean(t){let e=t.join(",");if(this.cleanPath&&this.cleanKey===e)return this.cleanPath;let o=[this.dockAt],i=this.dockAt,n=this.roomOf(i)||this.cfg.room;for(let r of t){let a=this.config.rooms.find(u=>u.id===r);if(!a)continue;o.push(...xn(this.ways,n,r));let c=Lr(a,o[o.length-1]);o.push(...c),i=c[c.length-1],n=r}return this.cleanPath=new hs(o),this.cleanKey=e,this.cleanPath}planHome(t){let e=`${t[0].toFixed(2)},${t[1].toFixed(2)}`;if(this.homePath&&this.homeKey===e)return this.homePath;let o=this.roomOf(t)||this.cfg.room,i=this.roomOf(this.dockAt)||this.cfg.room;return this.homePath=new hs([t,...xn(this.ways,o,i),this.dockAt]),this.homeKey=e,this.onReturnTime?.(this.homePath.length/En),this.homePath}apply(t,{instant:e=!1}={}){this.state=t,this.demo=t.demo,this.mop.visible=t.mop&&t.mop!=="off";let o=t.online===!1?"offline":t.status,i=new N(js[o]||js.idle);this.ledMat.emissive.copy(i),this.ledMat.emissiveIntensity=o==="offline"?0:1.6,this.glow.material.color.copy(i),this.glow.material.opacity=o==="offline"?0:["cleaning","returning","error"].includes(o)?.55:.25,this.dockLed.emissive.set(t.status==="charging"?js.charging:t.status==="docked"?"#3a8f5a":"#000000"),this.dockLed.emissiveIntensity=t.status==="charging"?2:1,this.place(e)}locate(){this.pingT=2.4}target(){let{status:t,job:e}=this.state;if(!e||t==="docked"||t==="charging")return{x:this.dockAt[0],z:this.dockAt[1],heading:this.dockHeading};let o=e.rooms?.length?e.rooms:[this.cfg.room],i=this.planClean(o),n=this.state.real?Gr:i.length/hn(this.config,o),r=e.since?(Date.now()-e.since)/1e3:0;if(e.phase==="return"&&t==="returning"){let u=this.state.real?e.from*n%Math.max(1,i.length):e.from*n,h=i.along(u);return this.planHome([h.x,h.z]).along(r*En)}let c=((e.done||0)+(t==="cleaning"?r:0))*n;return i.along(this.state.real?c%Math.max(1,i.length):c)}place(t){this.pose=this.target(),t&&(this.shown={...this.pose}),this.write()}get moving(){return this.state.status==="cleaning"||this.state.status==="returning"}get animating(){return this.state.status==="charging"||this.pingT>0}update(t){this.time+=t;let e=!1;this.moving&&(this.pose=this.target(),e=!0);let o=this.pose.x-this.shown.x,i=this.pose.z-this.shown.z;if(Math.abs(o)+Math.abs(i)>.001){let r=1-Math.exp(-t*6);this.shown.x+=o*r,this.shown.z+=i*r,e=!0}let n=this.pose.heading-this.shown.heading;return n=Math.atan2(Math.sin(n),Math.cos(n)),Math.abs(n)>.002&&(this.shown.heading+=n*(1-Math.exp(-t*8)),e=!0),this.pingT>0&&(this.pingT=Math.max(0,this.pingT-t),e=!0),this.write(),e}write(){this.robot.position.set(this.shown.x,0,this.shown.z),this.robot.rotation.y=this.shown.heading,this.brush.rotation.y=this.moving?this.time*14:this.brush.rotation.y,this.state.status==="charging"&&(this.dockLed.emissiveIntensity=1+Math.sin(this.time*2.4)*.9);let t=this.pingT>0?this.pingT%.8/.8:0;this.ping.material.opacity=this.pingT>0?(1-(1-t))*.8:0,this.ping.scale.setScalar(1+(1-t)*2.2)}};var ds="#121317",Dr="#5a4636",yn={youtube:["#0f0f0f","#ff0033","#ffffff"],netflix:["#000000","#e50914","#b20710"],"prime video":["#0f171e","#00a8e1","#1a98ff"],"disney+":["#040714","#113ccf","#0bc5ea"],"apple tv":["#000000","#f5f5f7","#8a8a8f"],max:["#000824","#002be7","#8f6bff"],spotify:["#121212","#1db954","#1ed760"],"youtube music":["#030303","#ff0000","#ffffff"],twitch:["#0e0e10","#9146ff","#bf94ff"],plex:["#1f2326","#e5a00d","#ebaf00"],kodi:["#0f2537","#17b2e7","#ffffff"],kinopoisk:["#000000","#ff6600","#ffb300"],okko:["#0b0b1c","#5f2eea","#ff2d6f"],"vk video":["#0b0b0b","#0077ff","#ffffff"],"live tv":["#071224","#2f6dff","#ffb21f"]},Ur=["#ff0033","#e50914","#00a8e1","#1db954","#113ccf","#ffb21f"];function Or(s){if(!s)return null;let t=s.trim().toLowerCase();if(yn[t])return yn[t];if(/hdmi|antenna|input|tv\b/.test(t))return["#05070c","#3a4c6e","#8aa4d6"];let e=0;for(let i of t)e=e*31+i.charCodeAt(0)>>>0;return["#0c0d12",`#${new N().setHSL(e%360/360,.65,.5).getHexString()}`,"#ffffff"]}var fs=class{constructor(t){this.cfg=t,this.id=t.id;let e=t.width,o=e*.5625;this.group=new F,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=tt.degToRad(t.rot||0);let i=new F,n;if(t.wall)n=1.25,i.add(g(T(e+.03,o+.03,.04,p(ds,{rough:.4}),{r:.008}),0,n-o/2-.015,-.16));else{let a=e/.84;n=.72+o/2,i.add(g(T(a,.36,.4,p(Dr,{rough:.6}),{r:.015}),0,.1,0),g(T(a-.06,.012,.01,p(ds),{r:0}),0,.28,.2),g(T(e+.03,o+.03,.035,p(ds,{rough:.4}),{r:.008}),0,.72-.015,-.15),g(T(.5,.07,.09,p("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05),g(T(.06,.26,.05,p(ds),{r:.01}),0,.46,-.15))}i.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)}),this.group.add(i),this.canvas=document.createElement("canvas"),this.canvas.width=320,this.canvas.height=180,this.ctx=this.canvas.getContext("2d"),this.texture=new Kt(this.canvas),this.texture.colorSpace=Ie,this.screen=new J({color:"#05070c",roughness:.18,metalness:.1,emissive:"#ffffff",emissiveMap:this.texture,emissiveIntensity:0});let r=t.wall?-.138:-.13;this.panel=new A(new Ce(e-.02,o-.02),this.screen),this.panel.position.set(0,n,r),this.group.add(this.panel),this.glow=new Ae(16777215,0,3.2,2),this.glow.position.set(0,n,r+.55),this.group.add(this.glow),this.hit=new A(new nt(e+.1,o+.1,.4),new ct),this.hit.position.set(0,n,r+.1),this.hit.visible=!1,this.hit.userData={kind:"tv",id:t.id},this.group.add(this.hit),this.screenY=n,this.screenZ=r,this.power=0,this.goal=0,this.look=null,this.state={},this.clock=0,this.drawn=-1,this.flash=0,this.glowColor=new N("#8aa4d6"),this.hover=0,this.hoverGoal=0}anchor(t){return t.set(0,this.screenY+this.cfg.width*.3,this.screenZ).applyMatrix4(this.group.matrixWorld)}focusPoint(t){return t.set(0,this.screenY,this.screenZ).applyMatrix4(this.group.matrixWorld)}get animating(){return this.goal>0&&this.state.playing==="playing"}apply(t,{instant:e=!1}={}){this.state={...t},this.goal=t.on&&t.online!==!1?1:0,this.look=Or(t.app),this.glowColor.set(this.look?this.look[1]:"#8aa4d6"),this.drawn=-1,e&&(this.power=this.goal)}pulse(){this.goal&&(this.flash=1)}draw(){let{ctx:t,canvas:e}=this,o=e.width,i=e.height,n=this.clock,r=this.look;if(!r){let h=t.createLinearGradient(0,0,o,i);h.addColorStop(0,"#16233f"),h.addColorStop(1,"#0a0f1c"),t.fillStyle=h,t.fillRect(0,0,o,i),t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(20,26,150,34),Ur.forEach((f,d)=>{t.fillStyle=f,t.globalAlpha=d===1?1:.85,t.fillRect(20+d*48,92,42,30)}),t.globalAlpha=1,t.strokeStyle="#ffffff",t.lineWidth=2,t.strokeRect(67,91,44,32);return}let[a,c,u]=r;if(t.fillStyle=a,t.fillRect(0,0,o,i),this.state.playing&&this.state.playing!=="idle"){let h=[[c,.31,.7],[u,.53,.5],["#ffffff",.17,.35],[c,.71,.45]];for(let[f,[d,w,b]]of h.entries()){let M=o*(.5+.38*Math.sin(n*w+f*1.9)),v=i*(.5+.32*Math.cos(n*w*1.3+f)),S=i*b,C=t.createRadialGradient(M,v,0,M,v,S);C.addColorStop(0,d),C.addColorStop(1,"rgba(0,0,0,0)"),t.globalAlpha=f===2?.35:.55,t.fillStyle=C,t.fillRect(0,0,o,i)}t.globalAlpha=1,this.state.playing==="paused"&&(t.fillStyle="rgba(0,0,0,0.45)",t.fillRect(0,0,o,i),t.fillStyle="#ffffff",t.fillRect(o/2-14,i/2-18,10,36),t.fillRect(o/2+4,i/2-18,10,36)),t.fillStyle="rgba(255,255,255,0.25)",t.fillRect(16,i-12,o-32,3),t.fillStyle=c,t.fillRect(16,i-12,(o-32)*(n*.01%1),3)}else{t.fillStyle=c,t.font='bold 26px -apple-system, "Segoe UI", Roboto, sans-serif',t.fillText(this.state.app||"",18,42);for(let h=0;h<2;h++)for(let f=0;f<4;f++)t.fillStyle=f===0&&h===0?c:u,t.globalAlpha=f===0&&h===0?.9:.22,t.fillRect(18+f*74,62+h*56,66,44);t.globalAlpha=1}}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*6)),Math.abs(this.goal-this.power)<.003&&(this.power=this.goal),this.flash=Math.max(0,this.flash-t*4),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14));let e=this.power!==this.goal||this.flash>0;if(this.power>.01){this.clock+=t;let i=this.animating?Math.floor(this.clock*10):0;i!==this.drawn&&(this.draw(),this.texture.needsUpdate=!0,this.drawn=i),e=e||this.animating}let o=this.animating?.85+.15*Math.sin(this.clock*2.3)*Math.sin(this.clock*.7):1;return this.screen.emissiveIntensity=this.power*(1.15+this.flash*.6),this.glow.color.copy(this.glowColor),this.glow.intensity=this.power*1.1*o*(this.state.playing==="paused"?.6:1),e}};var Fr="#0a0e1a",ge=tt.degToRad,ps=tt.clamp,Vr=6,Nr=89,Wr=.3,qr=1.2,ms=1,Xr=.35;function Mn(s,t,e,{onHover:o,onPick:i,onLevel:n=()=>{},onView:r=()=>{},level:a,background:c=Fr,style:u}){let h=new Ai({canvas:s,antialias:!1,alpha:!1,powerPreference:"high-performance"});h.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),h.toneMapping=Po,h.toneMappingExposure=1.05,h.shadowMap.enabled=!0,h.shadowMap.type=ri,h.shadowMap.autoUpdate=!1;let f=new wi;f.background=new N(c);let d=new _s(24,1,.5,120),{minX:w,minZ:b,maxX:M,maxZ:v}=t.bounds,S=new k((w+M)/2,0,(b+v)/2),C=Math.max(M-w,v-b),H=new Map(t.levels.map(l=>[l.id,l])),R=H.get(a)||t.levels[0],L=t.camera.azimuth,$=t.camera.elevation,x=3,I=!1,G=new Map;for(let l of t.levels){let m=new F;m.position.y=l.elevation;let E=Zi(t,l),_=t.furniture.filter(B=>B.level===l.id);m.add(E.group,u?.furnish?.(_,Bs)??Bs(_)),u?.finish?.(E,t,l),f.add(m),G.set(l.id,{group:m,house:E})}let P=new Map,X=[];for(let l of t.lights){let m=H.get(l.level).wallHeight,E=l.festive?dn(l,m):new $o(l,m);u?.fixture?.(E),P.set(l.id,E),G.get(l.level).group.add(E.group);for(let _ of E.lights)_.userData.canShadow&&(_.shadow.autoUpdate=!1,X.push(_.shadow))}let st={ceiling:0,pendant:1,floor:2,spots:3,table:4,strip:9},mt=l=>l.lights.some(m=>m.userData.canShadow),rt=Math.max(1,Math.min(8,h.capabilities.maxTextures-6));function re(){let l=[...P.values()].filter(_=>_.cfg.level===R.id).sort((_,B)=>(st[_.cfg.type]??9)-(st[B.cfg.type]??9)),m=[],E=new Set;for(let _ of l){if(m.length>=rt)break;mt(_)&&!E.has(_.cfg.room)&&(m.push(_),E.add(_.cfg.room))}for(let _ of l){if(m.length>=rt)break;mt(_)&&!m.includes(_)&&m.push(_)}for(let _ of P.values()){let B=m.includes(_);for(let dt of _.lights)dt.userData.canShadow&&(dt.castShadow=B)}}let Q=new Map;for(let l of t.acs){let m=new es(l);Q.set(l.id,m),G.get(l.level).group.add(m.group)}let W=new Map;for(let l of t.cameras||[]){let m=new os(l);W.set(l.id,m),G.get(l.level).group.add(m.group)}let et=new Map;for(let l of t.vacuums||[]){let m=new us(l,t,{onReturnTime:E=>e.setReturnTime?.(l.id,E)});et.set(l.id,m),G.get(l.level).group.add(m.group)}let K=new Map;for(let l of t.tvs||[]){let m=new fs(l);K.set(l.id,m),G.get(l.level).group.add(m.group)}let Jt=l=>({...e.state.vacuums[l],real:!e.isDemoVacuum(l)}),bt=[],Et=null;function Re(l){l&&!Et&&(Et=bn(f,t,[...G.values()],{azimuth:()=>y.az})),Et&&(Et.set(l),Et.setLevel(R),Lt(4))}function Ut(){for(let[l,{group:m}]of G)m.visible=H.get(l).elevation<=R.elevation;for(let l of[...P.values(),...Q.values(),...W.values(),...et.values(),...K.values()])l.group.visible=l.cfg.level===R.id;bt=[...[...K.values()].filter(l=>l.group.visible).map(l=>l.hit),...[...et.values()].filter(l=>l.group.visible).map(l=>l.hit),...[...P.values()].filter(l=>l.group.visible).map(l=>l.hit),...[...Q.values()].filter(l=>l.group.visible).map(l=>l.hit),...[...W.values()].filter(l=>l.group.visible).map(l=>l.hit),...G.get(R.id).house.floors],re(),gt.target.position.set(S.x,R.elevation,S.z),Et?.setLevel(R),x=3}function Co(l){let m=ge(L),E=Math.sin(m)*3.2+1.5,_=Math.cos(m)*3.2-1.5,B=ge(l-L),dt=Math.cos(B),Ft=Math.sin(B);gt.position.set(S.x+E*dt+_*Ft,R.elevation+10,S.z+_*dt-E*Ft)}let Ve=new yi(9348863,724503,.42);f.add(Ve);let gt=new Ri(11124991,.6);gt.castShadow=!0,gt.shadow.mapSize.set(2048,2048);let xt=gt.shadow.camera;xt.left=xt.bottom=-C*.85,xt.right=xt.top=C*.85,xt.near=1,xt.far=30,Ut(),gt.shadow.bias=-8e-4,gt.shadow.normalBias=.04,gt.shadow.radius=4,f.add(gt,gt.target);let Ao=new he(4,4,{type:be,samples:4}),Gt=new qo(h,Ao);Gt.addPass(new Xo(f,d));let Se=new Ze(new pt(4,4),.34,.5,1);u?.lighting?.({sky:Ve,moon:gt,bloom:Se}),Gt.addPass(Se),Gt.addPass(new vo);let y={az:L,el:$,dist:30,target:S.clone(),goal:{az:L,el:$,dist:30,target:S.clone()},zoom:1,focus:null,pan:new k,framed:S.clone()},vt={az:L,el:$,zoom:1,pan:new k},we=(l,m)=>m+((l-m)%360+540)%360-180,Yt=1,yt=1,Ge=0,He=0,te=new k,lt=new k,_e=new k,ve=new k;function oo(l,m){let E=ge(l),_=ge(m);ve.set(-Math.sin(E)*Math.cos(_),-Math.sin(_),-Math.cos(E)*Math.cos(_)),lt.set(Math.cos(E),0,-Math.sin(E)),_e.crossVectors(lt,ve)}function zo(l,m,E,_){oo(m,E);let B=l.getCenter(new k),dt=Math.max(.3,(yt-Ge-He)/yt),Ft=Math.tan(ge(d.fov/2))*_*dt,Qt=Math.tan(ge(d.fov/2))*d.aspect*_,Z=0;for(let it=0;it<8;it++){te.set(it&1?l.max.x:l.min.x,it&2?l.max.y:l.min.y,it&4?l.max.z:l.min.z).sub(B);let Y=te.dot(ve);Z=Math.max(Z,Math.abs(te.dot(lt))/Qt-Y,Math.abs(te.dot(_e))/Ft-Y)}return{dist:Z,center:B}}function $t(){let l=y.focus,m,E=.96,_=R.elevation,B=R.wallHeight;if(l?.kind==="room"){let Z=t.rooms.find(it=>it.id===l.id);m=new qt(new k(Z.x,_,Z.z),new k(Z.x+Z.w,_+B*.75,Z.z+Z.d)),E=.84}else if(l?.kind==="camera"){let Z=W.get(l.id),it=Z.group.getWorldPosition(new k),Y=new k(0,0,1).applyQuaternion(Z.group.quaternion);m=new qt().setFromCenterAndSize(new k(it.x+Y.x*1.5,_+1.1,it.z+Y.z*1.5),new k(3.8,2.6,3.8)),E=.9}else if(l?.kind==="tv"){let Z=K.get(l.id),it=Z.focusPoint(new k),Y=new k(0,0,1).applyQuaternion(Z.group.quaternion),Vt=Z.cfg.width;m=new qt().setFromCenterAndSize(new k(it.x+Y.x*.9,it.y-.2,it.z+Y.z*.9),new k(Vt+1.6,Vt*.8+.6,Vt+1.6)),E=.9}else if(l?.kind==="vacuum"){let Z=et.get(l.id),it=Z.roomOf(Z.where)||Z.cfg.room,Y=t.rooms.find(Vt=>Vt.id===it);m=new qt(new k(Y.x,_,Y.z),new k(Y.x+Y.w,_+B*.5,Y.z+Y.d)),E=.84}else if(l?.kind==="light"){let Z=P.get(l.id),it=Z.group.getWorldPosition(new k),Y=Z.cfg.festive?.kind==="tree",Vt=Y?Math.max(1.6,Z.cfg.festive.width+1):Math.max(2.2,(Z.cfg.festive?.length??1)+.8),Ln=new k(0,0,1).applyQuaternion(Z.group.quaternion),ii=Y?it.clone():it.clone().addScaledVector(Ln,.9),ni=Y?Z.cfg.festive.height+.2:B;m=new qt().setFromCenterAndSize(new k(ii.x,_+ni/2,ii.z),new k(Vt,ni,Vt)),E=.86}else if(l?.kind==="ac"){let Z=Q.get(l.id),it=Z.group.getWorldPosition(new k),Y=new k(0,0,1).applyQuaternion(Z.group.quaternion);m=new qt().setFromCenterAndSize(new k(it.x+Y.x*1.3,_+1.25,it.z+Y.z*1.3),new k(3.6,2.6,3.6)),E=.92}else{let Z=R.bounds;m=new qt(new k(Z.minX-.26,_-.32,Z.minZ-.26),new k(Z.maxX+.26,_+B*.92,Z.maxZ+.26))}let{dist:dt,center:Ft}=zo(m,y.goal.az,y.goal.el,E);y.goal.dist=dt*y.zoom,y.framed.copy(Ft);let Qt=R.bounds;y.goal.target.copy(Ft).add(y.pan),y.goal.target.x=ps(y.goal.target.x,Qt.minX-ms,Qt.maxX+ms),y.goal.target.z=ps(y.goal.target.z,Qt.minZ-ms,Qt.maxZ+ms),y.pan.subVectors(y.goal.target,Ft)}function so(l,m,E){let _=ge(y.goal.az),B=2*E*Math.tan(ge(d.fov/2))/yt,dt=-m*B/Math.max(Xr,Math.sin(ge(y.goal.el)));return{x:Math.cos(_)*l*B-Math.sin(_)*dt,z:-Math.sin(_)*l*B-Math.cos(_)*dt}}let At=!1;function Mt(){let l=Math.abs(we(y.goal.az,L)-L)>1||Math.abs(y.goal.el-$)>1||Math.abs(y.zoom-1)>.01||y.pan.lengthSq()>.01;l!==At&&(At=l,r(l))}function zt(){["ac","camera","light","tv"].includes(y.focus?.kind)||(vt.az=y.goal.az,vt.el=y.goal.el),y.focus||(vt.zoom=y.zoom,vt.pan.copy(y.pan)),Mt()}function ee(l,m=!1){let E=wt||se||performance.now()<ro,_=m?1:1-Math.exp(-l*(E?28:5.5)),B=y.goal,dt=Math.abs(B.az-y.az)+Math.abs(B.el-y.el)+Math.abs(B.dist-y.dist)*2+y.target.distanceTo(B.target)*4;y.az+=(B.az-y.az)*_,y.el+=(B.el-y.el)*_,y.dist+=(B.dist-y.dist)*_,y.target.lerp(B.target,_),oo(y.az,y.el),d.position.copy(y.target).addScaledVector(ve,-y.dist),d.up.set(0,1,0),d.lookAt(y.target);let Ft=ge(y.az);for(let{house:Qt}of G.values())Qt.view(Math.sin(Ft),Math.cos(Ft));return m&&ko(),Co(y.az),dt>.002}function ae(l){let m=!1;for(let{house:E}of G.values()){let _=E.update(l);_&&(m=!0),_==="stopped"&&(I=!0)}return m&&ko(),m}let Ot=[...P.values()].filter(l=>l.cfg.festive?.kind==="garland"&&l.cfg.mount&&!l.cfg.mount.interior);function ko(){for(let l of Ot){let[m,E]=l.cfg.mount.out,_=G.get(l.cfg.level).house.standing(m,E);l.model.visible=_;for(let B of l.lights)B.visible=_}}function Ne(l={}){let m=0;for(let[E,_]of P)_.apply(e.state.lights[E],{...l,delay:l.stagger?.25+m++*.06:0});for(let[E,_]of Q)_.apply(e.state.acs[E],l);for(let[E,_]of W)_.apply(e.state.cameras[E],l);for(let[E,_]of et)_.apply(Jt(E),l);for(let[E,_]of K)_.apply(e.state.tvs[E],l);Re(e.state.festive),Lt()}let z=e.on(l=>{if(!(l.type==="tick"||l.type==="event")){if(l.type==="camera")W.get(l.id)?.apply(e.state.cameras[l.id]);else if(l.type==="tv"){let m=K.get(l.id);m?.apply(e.state.tvs[l.id]),l.key&&m?.pulse()}else if(l.type==="vacuum"){let m=et.get(l.id);l.locate?m?.locate():m?.apply(Jt(l.id))}else l.type==="light"?P.get(l.id).apply(e.state.lights[l.id]):l.type==="ac"?Q.get(l.id).apply(e.state.acs[l.id]):Ne();Lt()}}),j=new _i,q=new pt,U=null,O=null;function ot(l){let m=s.getBoundingClientRect();q.set((l.clientX-m.left)/m.width*2-1,-((l.clientY-m.top)/m.height)*2+1),j.setFromCamera(q,d);let E=j.intersectObjects(bt,!1);return E.length?(E.find(B=>B.object.userData.kind!=="room")||E[0]).object.userData:null}function It(l){return l?.kind==="light"?P.get(l.id):l?.kind==="ac"?Q.get(l.id):l?.kind==="camera"?W.get(l.id):l?.kind==="vacuum"?et.get(l.id):l?.kind==="tv"?K.get(l.id):null}function Wt(l){let m=It(l);return m?(m.anchor(te).project(d),{x:(te.x*.5+.5)*Yt,y:(-te.y*.5+.5)*yt}):null}function oe(l){if(U?.kind===l?.kind&&U?.id===l?.id)return;let E=It(U);E&&(E.hoverGoal=0),U=l&&l.kind!=="room"?l:null;let _=It(U);_&&(_.hoverGoal=1),s.style.cursor=U?"pointer":O?.moved?"grabbing":"grab",o(U?{...U,...Wt(U)}:null),Lt()}let ut=new Map,wt=null,se=null,io=null,no=0,ro=0,ao=()=>{let[l,m=l]=ut.values();return[l,m]},Js=()=>{let[l,m]=ao();return Math.max(1,Math.hypot(l.x-m.x,l.y-m.y))},vs=(l,m)=>{let E=s.getBoundingClientRect();return{x:l-E.left-Yt/2,y:m-E.top-yt/2-(Ge-He)/2}},ti=()=>{let[l,m]=ao();return vs((l.x+m.x)/2,(l.y+m.y)/2)},bs=l=>{let m=so(l.x,l.y,y.goal.dist);return{x:y.goal.target.x+m.x,z:y.goal.target.z+m.z}};function An(l,m){let E=so(m.x,m.y,y.goal.dist);y.pan.set(l.x-E.x-y.framed.x,0,l.z-E.z-y.framed.z),$t(),zt(),Lt()}function Es(l,m,E){y.zoom=ps(l,Wr,qr),$t(),An(m,E)}function xs(){wt={fingers:Math.min(2,ut.size),spread:Js(),zoom:y.zoom,spot:bs(ti())}}let zn=()=>Es(wt.zoom*wt.spread/Js(),wt.spot,ti());s.addEventListener("pointerdown",l=>{s.setPointerCapture(l.pointerId),ut.set(l.pointerId,{x:l.clientX,y:l.clientY});let m=l.pointerType==="mouse"&&(l.button===1||l.button===2||l.shiftKey);if(ut.size===2||m){xs(),O=null,oe(null),m&&(s.style.cursor="grabbing");return}ut.size>2||(O={x:l.clientX,y:l.clientY,az:y.goal.az,el:y.goal.el,moved:!1})}),s.addEventListener("pointermove",l=>{if(ut.has(l.pointerId)&&ut.set(l.pointerId,{x:l.clientX,y:l.clientY}),wt){ut.size>=wt.fingers&&zn();return}if(O){let m=l.clientX-O.x,E=l.clientY-O.y;!O.moved&&Math.hypot(m,E)>5&&(O.moved=!0,oe(null),s.style.cursor="grabbing"),O.moved&&(y.goal.az=O.az-m*.35,y.goal.el=ps(O.el+E*.3,Vr,Nr),$t(),zt(),Lt());return}oe(ot(l))});let kn=l=>{if(ut.delete(l.pointerId),wt){ut.size?ut.size>=2&&xs():(wt=null,s.style.cursor="grab");return}if(!O)return;let m=O.moved;if(O=null,s.style.cursor="grab",m)return;let E=ot(l);if(!E){i(null);return}E.kind==="light"&&P.get(E.id).bump(),i(E),Lt()};s.addEventListener("pointerup",kn),s.addEventListener("pointercancel",l=>{ut.delete(l.pointerId),ut.size?wt&&ut.size>=2&&xs():(wt=null,s.style.cursor="grab"),O=null}),s.addEventListener("contextmenu",l=>l.preventDefault()),s.addEventListener("pointerleave",()=>{O||oe(null)}),s.addEventListener("wheel",l=>{l.preventDefault();let m=l.ctrlKey||l.metaKey,E=l.deltaMode===1||l.deltaX===0&&l.wheelDeltaY!==0&&l.wheelDeltaY%120===0;l.timeStamp-no>160&&(io=E?"zoom":"pan"),no=l.timeStamp,ro=performance.now()+200;let _=l.deltaMode===1?16:1;if(m||io==="zoom"){let dt=vs(l.clientX,l.clientY);Es(y.zoom*Math.exp(l.deltaY*_*(m?.0075:.0015)),bs(dt),dt);return}let B=so(l.deltaX*_,l.deltaY*_,y.goal.dist);y.pan.x+=B.x,y.pan.z+=B.z,$t(),zt(),Lt()},{passive:!1}),s.addEventListener("gesturestart",l=>{if(ut.size)return;l.preventDefault();let m=vs(l.clientX,l.clientY);se={zoom:y.zoom,spot:bs(m),m}}),s.addEventListener("gesturechange",l=>{se&&(l.preventDefault(),Es(se.zoom/l.scale,se.spot,se.m))}),s.addEventListener("gestureend",()=>{se=null}),s.style.cursor="grab";let Zt=0,le=0,ys=0,We=0,qe=!1,ei=L;function Lt(l=2){We=Math.max(We,l),le&&(clearTimeout(le),le=0),qe&&!Zt&&(ys=performance.now(),Zt=requestAnimationFrame(Ms))}function Ms(l){Zt=0;let m=Math.min(.05,(l-ys)/1e3);ys=l;let E=ee(m);E=ae(m)||E;for(let B of P.values())E=B.update(m)||E;for(let B of Q.values())E=B.update(m)||E;for(let B of W.values())E=B.update(m)||E;for(let B of et.values())B.group.visible&&(E=B.update(m)||E);for(let B of K.values())B.group.visible&&(E=B.update(m)&&!B.animating||E);let _=!1;for(let B of P.values())B.animating&&B.group.visible&&(_=!0);Et?.animating&&(Et.update(m),_=!0);for(let B of et.values())B.animating&&B.group.visible&&(_=!0);for(let B of K.values())B.animating&&B.group.visible&&(_=!0);if(x>0||!E&&(I||Math.abs(y.az-ei)>1)){if(x>0||I)for(let B of X)B.needsUpdate=!0;h.shadowMap.needsUpdate=!0,x=Math.max(0,x-1),I=!1,ei=y.az,E=!0}(E||We>0||_)&&(Gt.render(m),We=Math.max(0,We-1),U&&E&&o({...U,...Wt(U)})),qe&&(E||We>0)?Zt=requestAnimationFrame(Ms):qe&&_&&(le=setTimeout(()=>{le=0,qe&&!Zt&&(Zt=requestAnimationFrame(Ms))},1e3/30-16))}function Ts(){let l=s.getBoundingClientRect();if(!l.width||!l.height)return;Yt=l.width,yt=l.height;let m=Math.min(window.devicePixelRatio||1,2);h.setPixelRatio(m),h.setSize(Yt,yt,!1),Gt.setPixelRatio(m),Gt.setSize(Yt,yt),d.aspect=Yt/yt,d.setViewOffset(Yt,yt,0,-(Ge-He)/2,Yt,yt),d.updateProjectionMatrix(),$t(),Lt(3)}let lo=new _s(50,16/9,.05,40),Rs=new vo,Tt={w:0,h:0,hdr:null,ldr:null,pixels:null};function Pn(l,m){Tt.w===l&&Tt.h===m||(Tt.hdr?.dispose(),Tt.ldr?.dispose(),Tt.w=l,Tt.h=m,Tt.hdr=new he(l,m,{type:be}),Tt.ldr=new he(l,m),Tt.pixels=new Uint8Array(l*m*4))}function Bn(l,m,E,_){let B=W.get(l);if(!B)return!1;Pn(E,_),B.lens(lo),lo.aspect=E/_,lo.fov=cn(B.cfg.fov,E/_),lo.updateProjectionMatrix();let dt=H.get(B.cfg.level),Ft=new Map,Qt=(Y,Vt)=>{Ft.set(Y,Y.visible),Y.visible=Vt};if(dt!==R){for(let[Y,{group:Vt}]of G)Qt(Vt,H.get(Y).elevation<=dt.elevation);for(let Y of[...P.values(),...Q.values(),...W.values(),...et.values(),...K.values()])Qt(Y.group,Y.cfg.level===dt.id)}for(let Y of W.values())Qt(Y.cone,!1);let Z=h.getRenderTarget();h.setRenderTarget(Tt.hdr),h.clear(),h.render(f,lo),Rs.renderToScreen=!1,Rs.render(h,Tt.ldr,Tt.hdr),h.readRenderTargetPixels(Tt.ldr,0,0,E,_,Tt.pixels),h.setRenderTarget(Z);for(let[Y,Vt]of Ft)Y.visible=Vt;let it=E*4;for(let Y=0;Y<_;Y++)m.set(Tt.pixels.subarray((_-1-Y)*it,(_-Y)*it),Y*it);return!0}let oi={lights:P,acs:Q,cameras:W,vacuums:et,tvs:K,renderFeed:Bn,get debug(){return null},setInsets(l,m){Ge=l,He=m,Ts()},resize:Ts,get level(){return R.id},setLevel(l){let m=H.get(l);!m||m===R||(R=m,Ut(),y.focus&&si(y.focus)!==R.id&&(y.focus=null),Co(y.az),$t(),zt(),Lt(4),n(R.id))},focus(l){let m=l&&si(l);m&&m!==R.id&&oi.setLevel(m),y.focus=l,y.zoom=l?1:vt.zoom,l?y.pan.set(0,0,0):y.pan.copy(vt.pan),y.goal.az=we(l?.kind==="ac"?Ss(Q.get(l.id).cfg):l?.kind==="camera"?Ss(W.get(l.id).cfg):l?.kind==="light"?Gn(P.get(l.id)):l?.kind==="tv"?In(K.get(l.id)):vt.az,y.goal.az),y.goal.el=l?.kind==="ac"?30:l?.kind==="camera"?36:l?.kind==="light"?24:l?.kind==="tv"?22:vt.el;for(let[E,_]of W)_.showCone(l?.kind==="camera"&&l.id===E);$t(),Mt(),Lt()},resetView(){vt.az=L,vt.el=$,vt.zoom=1,vt.pan.set(0,0,0),y.zoom=1,y.pan.set(0,0,0);let l=y.focus?.kind==="ac"?Q.get(y.focus.id):y.focus?.kind==="camera"?W.get(y.focus.id):null;y.goal.az=we(l?Ss(l.cfg):L,y.goal.az),y.goal.el=y.focus?.kind==="ac"?30:y.focus?.kind==="camera"?36:$,$t(),Mt(),Lt()},intro(){Ne({instant:!0});for(let l of P.values())l.level=0,l.write();for(let l of Q.values())l.power=0;Ne({stagger:!0});for(let[l,m]of W)m.apply(e.state.cameras[l],{instant:!0});$t(),y.az=y.goal.az-16,y.el=y.goal.el+9,y.dist=y.goal.dist*1.28,y.target.copy(y.goal.target),Lt(4)},setRunning(l){qe=l,l?Lt(4):(Zt&&(cancelAnimationFrame(Zt),Zt=0),le&&(clearTimeout(le),le=0))},dispose(){z(),qe=!1,le&&clearTimeout(le),Et?.dispose(),Zt&&cancelAnimationFrame(Zt),Zt=0,Gt.dispose(),Ao.dispose(),Tt.hdr?.dispose(),Tt.ldr?.dispose(),Rs.dispose(),h.dispose(),h.forceContextLoss()},santa(){Et?.santa(),Lt()},settle(l=6){for(let m=0;m<l;m+=.05){ee(.05),ae(.05);for(let E of P.values())E.update(.05);for(let E of Q.values())E.update(.05);for(let E of W.values())E.update(.05);for(let E of et.values())E.update(.05);for(let E of K.values())E.update(.05);Et?.update(.05)}for(let m of X)m.needsUpdate=!0;h.shadowMap.needsUpdate=!0,Gt.render(0)}},Ss=l=>L+(jr[l.wall]??0),Gn=l=>l.cfg.festive?.kind!=="garland"?vt.az:tt.radToDeg(l.group.rotation.y),In=l=>tt.radToDeg(l.group.rotation.y)+18;function si(l){return l.kind==="room"?t.rooms.find(m=>m.id===l.id)?.level:(l.kind==="ac"?Q:l.kind==="camera"?W:l.kind==="vacuum"?et:l.kind==="tv"?K:P).get(l.id)?.cfg.level}return Ne({instant:!0}),Ts(),ee(0,!0),oi}var jr={north:-14,west:14,south:0,east:0};var _o="#f4ead6",Yr="#d3b99a",ne="#b78960",to="#614231",jt="#343430",eo="#c59a5c",$r=tt.degToRad,Nt=(...s)=>{let t=new F;return s.length&&t.add(...s),t},Hn=s=>typeof s=="string"?p(s):s,D=(s,t,e,o,i,n,r,a=.012)=>g(T(t,e,o,Hn(s),{r:a}),i,n,r),ht=(s,t,e,o,i,n,r=t)=>g(V(t,r,e,Hn(s),32),o,i,n),$s;function Zr(s,t,e=.009){if(!$s){let i=document.createElement("canvas");i.width=i.height=128;let n=i.getContext("2d");n.filter="blur(10px)",n.fillStyle="#fff",n.fillRect(20,20,88,88),$s=new Kt(i)}let o=new A(new Ce(s*1.43,t*1.43),new ct({map:$s,color:2824462,transparent:!0,opacity:.42,depthWrite:!1}));return o.rotation.x=-Math.PI/2,g(o,0,e,0)}function Qr(s,t,e,o,i,n,r,a=0){let c=D(s,t,e,o,i,n,r,Math.min(e,o)*.46);return c.rotation.set(.17,a,-a*.46),c}function Tn({width:s=2.35,color:t=_o},e=!1){let o=e?.81:.95,i=Nt(D(to,s-.2,.12,o-.23,0,0,0,.04),D(t,s,.26,o,0,.08,0,.12),D(t,s,.58,.28,0,.19,-o/2+.13,.136));for(let a of[-1,1])i.add(D(t,.235,.45,o,a*(s/2-.117),.18,0,.115));let n=e?1:2,r=(s-.39)/n;for(let a=0;a<n;a++){let c=(a-(n-1)/2)*r;i.add(D(t,r-.008,.22,o-.25,c,.245,.116,.104));let u=D(t,r,.43,.245,c,.392,-o/2+.276,.118);u.rotation.x=-.19,i.add(u)}return i}var Rn={sofa:Tn,armchair:({color:s="#cabaa4"})=>Tn({width:.94,color:s},!0),bed({width:s=1.6,color:t="#c4b098"}){let e=Nt(D(to,s,.16,2.05,0,0,0),D(ne,s+.14,.17,2.17,0,.12,0,.05),D(Yr,s+.15,.93,.145,0,0,-1.04,.068),D(_o,s,.25,2,0,.25,.029,.108),D("#f3e5cc",s+.08,.27,1.49,0,.35,.307,.13),D("#fff7ec",s+.07,.132,.28,0,.547,-.299,.065),D(t,s+.12,.085,.55,0,.59,.645,.04));for(let o of[-1,1])e.add(D(t,.065,.32,.55,o*(s/2+.033),.312,.645,.031)),e.add(Qr("#fff9ee",s*.44,.22,.435,o*s*.236,.502,-.702,o*.05));return e},nightstand:()=>Nt(ht(to,.18,.46,0,0,0),ht(ne,.231,.04,0,.46,0)),coffeeTable({width:s=.86}){return Nt(ht("#987659",s*.255,.302,0,0,0,s*.295),ht("#ede1cd",s/2,.057,0,.302,0))},rug({size:[s,t]=[2,1.4],color:e="#d2c4af"}){return Nt(D(e,s,.018,t,0,0,0,.008))},desk({width:s=1.4}){return Nt(D(ne,s,.055,.68,0,.705,0),D(ne,.34,.68,.58,-s/2+.22,.022,-.014),D(jt,.05,.708,.58,s/2-.09,0,0),D(jt,.38,.02,.24,-.09,.76,.11),D("#abaaa5",.74,.425,.048,-.09,.846,-.15),D(jt,.709,.385,.01,-.09,.87,-.123),ht(jt,.025,.125,-.09,.76,-.15),ht(jt,.11,.018,-.09,.76,-.15),ht(ne,.25,.055,-.05,.412,.65),ht(jt,.04,.42,-.05,.015,.65),ht(jt,.212,.04,-.05,.009,.65),D(ne,.47,.37,.079,-.05,.427,.857,.038))},sideboard({width:s=1.5}){let t=Nt(D(to,s-.11,.14,.32,0,0,0),D(ne,s,.641,.391,0,.114,0),D(_o,s+.02,.04,.417,0,.755,0));for(let e=0;e<4;e++)t.add(D("#bea080",s/4-.012,.584,.04,s*((e+.5)/4-.5),.15,.205));return t},bookshelf({width:s=1}){let t=Nt(D(ne,s,1.89,.036,0,0,-.127),D("#c3a581",s,.715,.305,0,.06,0),D(to,s-.08,.06,.25,0,0,0));for(let e of[-1,1])t.add(D(ne,.035,1.157,.305,e*(s-.035)/2,.775,0));for(let e of[.775,1.326,1.895])t.add(D(ne,s,.038,.305,0,e,0));return t},kitchen({width:s=2.5,upper:t=!1}){let e=Nt(D(to,s-.1,.12,.51,0,0,0),D("#b28a63",s,.74,.61,0,.1,0),D("#f1e9d9",s+.036,.062,.656,0,.84,0),D(jt,.506,.018,.42,-s*.28,.904,0),D("#d1c9bb",.48,.02,.35,s*.235,.902,0),D("#827e75",.408,.016,.29,s*.235,.92,0),ht(jt,.018,.25,s*.235,.902,-.208),D(jt,.038,.038,.21,s*.235,1.142,-.128));for(let o of[-1,1])e.add(ht("#5e5a54",.09,.005,-s*.28+.113*o,.922,0));for(let o=0;o<5;o++)e.add(D("#bda489",s/5-.015,.705,.027,s*((o+.5)/5-.5),.11,.31));return t&&e.add(D(_o,s,.745,.32,0,1.46,-.117)),e},shower(){let s=p("#c0e2db",{opacity:.22,rough:.1});return Nt(D("#d4cec0",.84,.05,1.1,0,0,0),D(s,.015,1.94,1.1,-.408,.05,0),D(s,.82,1.94,.015,0,.05,.54),D(jt,.022,.022,1.1,-.41,1.98,0),D(jt,.82,.022,.022,0,1.98,.54),ht(jt,.014,1.99,-.409,0,.54),ht(eo,.016,1.24,0,.83,-.43),D(eo,.04,.035,.382,0,2.06,-.252),ht(eo,.15,.034,0,2.04,-.06))},vanity({width:s=1.14,wallMirror:t=!0}){let e=ht("#aac1c1",.397,.024,0,1.633,-.242);e.rotation.x=Math.PI/2;let o=ht(eo,.425,.026,0,1.633,-.268);return o.rotation.x=Math.PI/2,Nt(D(ne,s,.454,.485,0,.359,0),D(_o,s+.04,.05,.525,0,.817,0),ht("#fff9f1",.192,.099,0,.868,.042,.134),ht("#d1c8b9",.157,.01,0,.965,.042),ht(eo,.018,.252,0,.86,-.182),...t?[o,e]:[])}};function Sn(s){let t=Nt(D("#795e4b",s+.54,.033,.044,0,2.492,0));for(let e of[-1,1])for(let o=0;o<6;o++)t.add(ht(o%2?"#eee1c8":"#dbccb5",.045,2.39,(s/2+.18-o*.063)*e,.1,o%2*.034,.054));return t}function Kr(s){let t=s.decor.find(a=>a.nx===0&&a.nz===-1).parent,e=s.decor.find(a=>a.nx===0&&a.nz===1).parent,o=ht("#b9cfcc",.41,.018,6.95,1.646,.145),i=ht(eo,.439,.021,6.95,1.646,.119);o.rotation.x=i.rotation.x=Math.PI/2,t.add(o,i);for(let a=0;a<4;a++)e.add(D("#ddc7a7",.607,.724,.324,3.8+a*.622,1.51,4.519));let n=s.decor.find(a=>a.nx===-1&&a.nz===0).parent;t.add(g(Sn(1.6),3.4,0,.178));let r=g(Sn(1.88),.184,0,2.4);r.rotation.y=Math.PI/2,n.add(r);for(let a of[4.76,5.63])t.add(D("#c8aa85",.862,2.68,.044,a,0,.126,.004))}function Jr(s,t){let e=Nt();for(let o of s){if(!Array.isArray(o.pos))continue;let i=Object.hasOwn(Rn,o.type)&&Rn[o.type],[n,r]=o.pos,a=i?i(o):t([{...o,pos:[0,0],rot:0,y:0}]),c=o.type==="rug";a.traverse(d=>{d.isMesh&&(d.castShadow=!c&&!d.material.transparent,d.receiveShadow=!0)});let[u,h]=tn(o),f=g(Nt(a),n,o.y??0,r);c||f.add(Zr(u,h,.025)),f.rotation.y=$r(o.rot??0),e.add(f)}return e}function _n(s){return{furnish:Jr,finish(t){t.group.traverse(e=>{if(e.isMesh)if(Array.isArray(e.material)){let o=e.material.slice();o[2]=p("#fff5df"),e.material=o}else e.material.color.getHexString()==="141927"?e.material=p("#b2a495"):e.material.color.getHexString()==="9cc0ff"&&(e.material=p("#bedadc",{emissive:"#d9e5e5",emissiveIntensity:.83,opacity:.79}))}),s&&Kr(t)},lighting({sky:t,moon:e,bloom:o}){t.color.set("#fffaf4"),t.groundColor.set("#d7bca7"),t.intensity=.91,e.color.set("#e1eaff"),e.intensity=1.1,o.strength=.197},fixture(t){if(t.cfg.type!=="pendant"||t.cfg.festive||t.cfg.outlet)return;let e=t.model.children.find(o=>t.glow.includes(o.material));if(e){e.scale.set(1.66,1.12,1.66);for(let o=-4;o<=4;o++){let i=new A(new ue(.282*Math.sqrt(1-(o/5)**2),.003,5,36),p("#bb946b"));i.rotation.x=Math.PI/2,t.model.add(g(i,0,o*.038,0))}}}}}var Zs={pendant:'<path d="M12 2v5m-2 0h4v2h-4z"/><path class="shade" d="M4 16a8 7 0 0 1 16 0Z"/><path d="M10 18a2 2 0 0 0 4 0M5 19l-1 1m15-1 1 1"/>',table:'<path class="shade" d="M8 3h8l3 10H5Z"/><path d="M12 13v7m-4 1h8m0-7v3"/>',desk:'<path d="M4 21h12M9 21l-5-9 8-7 2 2"/><circle cx="4" cy="12" r="1.3" fill="currentColor"/><path class="shade" d="M10 13a6 6 0 0 1 9-7l2 1z"/><path d="m16 14 1 2m2-4 2 1"/>',strip:'<path class="shade" d="M3 9h18v6H3z"/><path d="M6 6V4m6 2V4m6 2V4M6 18v2m6-2v2m6-2v2M7 12h.1m4.9 0h.1m4.9 0h.1"/>',ceiling:'<path d="M3 5h18"/><path class="shade" d="M5 8h14v1a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5Z"/><path d="m6 16-2 2m8-1v3m6-4 2 2"/>',spots:'<path d="M3 4h18M7 4v4m10-4v4"/><path class="shade" d="m3 13 2-6 6 2-2 6zm12 2-2-6 6-2 2 6z"/><path d="m5 17-1 3m15-3 1 3"/>',floor:'<path class="shade" d="M8 3h8l2 8H6z"/><path d="M12 11v10m-4 0h8"/>',bulb:'<path class="shade" d="M9 16c0-3-3-3-3-8a6 6 0 0 1 12 0c0 5-3 5-3 8Z"/><path d="M10 19h4m-3 3h2"/>',reset:'<path d="M4.5 9A8 8 0 1 1 4 14M4 4v5h5"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/>',expand:'<path d="M9 4H4v5m11-5h5v5m-5 11h5v-5m-11 5H4v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"/>',home:'<path d="m3 10 9-7 9 7v10H3Z"/><path d="M10 20v-6h4v6"/>',main:'<path d="M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M5 18v2m14-2v2"/><path d="M6 14v-2a2 2 0 0 0-4 0v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-4 0v2Z"/>',bath:'<path d="M2 12h20M4 12v2a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5v-2M5 12V6a3 3 0 0 1 6 0M7 19l-1 2m11-2 1 2"/>',hall:'<path d="M3 21h18M6 21V3h12v18m-4-9h.3"/>',room:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v8h8"/>'};function gs(s){return`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${Object.hasOwn(Zs,s)?Zs[s]:Zs.bulb}</svg>`}var ta=`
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
`,Qs=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._config={},this._hass=null,this._plans=null,this._loadingPlans=!1,this._planError=null}setConfig(t){this._config={...t||{}},this._render()}set hass(t){let e=this._hass?.language,o=this._hass?.connection!==t?.connection||!this._online;this._hass=t,this._online=!!t?.callWS&&t.connected!==!1&&t.connection?.connected!==!1,this._online?o&&this._fetchPlans():(this._request=null,this._loadingPlans=!1,this._planError=!0,this.shadowRoot.childElementCount&&this._renderPlans()),(!this.shadowRoot.childElementCount||e!==t?.language)&&this._render()}_zh(){return/^zh/i.test(this._config?.language||this._hass?.language||navigator.language)}_tr(t,e){return this._zh()?t:e}async _fetchPlans(){if(!this._online)return;let t=this._request={};this._loadingPlans=!0,this._planError=null,this.shadowRoot.childElementCount&&this._renderPlans();try{let e=await this._hass.callWS({type:"house_control/plans/list"});t===this._request&&(this._plans=Array.isArray(e?.plans)?e.plans:[])}catch{t===this._request&&(this._planError=!0)}finally{t===this._request&&(this._loadingPlans=!1,this._renderPlans())}}_emit(t){let e={...this._config,...t};for(let o of["plan_id","title","theme","language"])e[o]||delete e[o];e.view_mode==="isometric"&&delete e.view_mode,e.low_quality||delete e.low_quality,e.show_draft||delete e.show_draft,this._config=e,("plan_id"in t||"show_draft"in t)&&this._renderPlans(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}_render(){let t=this._config||{},e=this.shadowRoot;e.innerHTML=`<style>${ta}</style>
      <div class="form">
        <div class="row">
          <label for="hc-plan">${this._tr("3D \u6237\u578B\u6A21\u578B","3D Floor Plan")}</label>
          <div class="plan-bar">
            <select id="hc-plan"></select>
            <button class="ghost" type="button" id="hc-refresh">${this._tr("\u5237\u65B0","Refresh")}</button>
          </div>
          <span class="hint" id="hc-plan-hint"></span>
        </div>

        <div class="row">
          <label for="hc-title">${this._tr("\u5361\u7247\u6807\u9898\uFF08\u53EF\u9009\uFF09","Card Title (optional)")}</label>
          <input id="hc-title" type="text" placeholder="${this._tr("\u9ED8\u8BA4\u4F7F\u7528\u6237\u578B\u540D\u79F0","Defaults to plan name")}">
        </div>

        <div class="grid">
          <div class="row">
            <label for="hc-theme">${this._tr("\u89C6\u89C9\u4E3B\u9898","Visual Theme")}</label>
            <select id="hc-theme">
              <option value="">${this._tr("\u8DDF\u968F\u6237\u578B\u8BBE\u7F6E","Follow plan default")}</option>
              <option value="natural">${this._tr("\u81EA\u7136\u539F\u6728 (Natural)","Natural Oak")}</option>
              <option value="architectural">${this._tr("\u7EAF\u767D\u5EFA\u7B51 (Architectural)","Architectural White")}</option>
              <option value="night">${this._tr("\u7B80\u7EA6\u591C\u95F4 (Night)","Minimal Night")}</option>
            </select>
          </div>

          <div class="row">
            <label for="hc-view">${this._tr("\u9ED8\u8BA4\u89C6\u89D2","Default View")}</label>
            <select id="hc-view">
              <option value="isometric">${this._tr("\u4E09\u7EF4\u659C\u4FEF\u89C6","3D Isometric")}</option>
              <option value="top">${this._tr("\u4E8C\u7EF4\u4FEF\u89C6","2D Top View")}</option>
            </select>
          </div>

          <div class="row">
            <label for="hc-lang">${this._tr("\u754C\u9762\u8BED\u8A00","Language")}</label>
            <select id="hc-lang">
              <option value="">${this._tr("\u81EA\u52A8\u8DDF\u968F HA","Auto (follow HA)")}</option>
              <option value="zh-Hans">\u7B80\u4F53\u4E2D\u6587</option>
              <option value="en">English</option>
            </select>
          </div>

          <div class="row" style="justify-content: flex-end;">
            <label class="check">
              <input id="hc-lowq" type="checkbox">
              <span>${this._tr("\u4F4E\u753B\u8D28\u8282\u80FD\u6A21\u5F0F","Low-quality power saver")}</span>
            </label>
            <label class="check">
              <input id="hc-draft" type="checkbox">
              <span>${this._tr("\u4F18\u5148\u663E\u793A\u672A\u53D1\u5E03\u8349\u7A3F","Show unpublished draft")}</span>
            </label>
          </div>
        </div>

        <div class="studio-banner">
          <span>${this._tr("\u65B0\u5EFA\u6237\u578B\u3001\u7528 AI \u5EFA\u6A21\u3001\u5FAE\u8C03\u5BB6\u5177\u6216\u7ED1\u5B9A\u706F\u5149\u5B9E\u4F53\uFF0C\u8BF7\u524D\u5F80\u4FA7\u8FB9\u680F\u5DE5\u4F5C\u53F0\u3002","Create plans, model with AI, tweak furniture, or bind lights in the sidebar Studio.")}</span>
          <a href="/house-control">${this._tr("\u6253\u5F00 3D \u5DE5\u4F5C\u53F0 \u2192","Open 3D Studio \u2192")}</a>
        </div>
      </div>`,this._renderPlans();let o=e.querySelector("#hc-plan"),i=e.querySelector("#hc-title"),n=e.querySelector("#hc-theme"),r=e.querySelector("#hc-view"),a=e.querySelector("#hc-lang"),c=e.querySelector("#hc-lowq"),u=e.querySelector("#hc-draft");i.value=t.title||"",n.value=t.theme||"",r.value=t.view_mode||"isometric",a.value=t.language||"",c.checked=!!t.low_quality,u.checked=t.show_draft===!0,o.onchange=()=>this._emit({plan_id:o.value}),i.onchange=()=>this._emit({title:i.value.trim()}),n.onchange=()=>this._emit({theme:n.value}),r.onchange=()=>this._emit({view_mode:r.value}),a.onchange=()=>this._emit({language:a.value}),c.onchange=()=>this._emit({low_quality:c.checked}),u.onchange=()=>this._emit({show_draft:u.checked}),e.querySelector("#hc-refresh").onclick=()=>this._fetchPlans()}_renderPlans(){let t=this.shadowRoot,e=this._plans||[],o=this._config.plan_id||"",i=e.find(c=>c.id===o);t.querySelector("#hc-refresh").disabled=this._loadingPlans||!this._online;let n=t.querySelector("#hc-plan");n.replaceChildren();let r=this._config.plan?this._tr("YAML \u5185\u8054\u6237\u578B","Inline YAML plan"):this._tr("\u5185\u7F6E\u6F14\u793A\u516C\u5BD3\uFF08\u96F6\u914D\u7F6E\uFF09","Built-in Studio Demo");n.add(new Option(r,""));for(let c of e){let u=c.hasPublished?c.hasDraft?this._tr("\uFF08\u5DF2\u53D1\u5E03 + \u8349\u7A3F\uFF09"," (published + draft)"):this._tr("\uFF08\u5DF2\u53D1\u5E03\uFF09"," (published)"):this._tr("\uFF08\u4EC5\u8349\u7A3F\uFF09"," (draft only)");n.add(new Option(`${c.name||c.id} \u2014 ${c.id}${u}`,c.id))}if(o&&!i){let c=this._loadingPlans||this._planError||!this._plans?"":this._tr("\uFF08\u672A\u627E\u5230\uFF09"," (not found)");n.add(new Option(o+c,o))}n.value=o;let a=t.querySelector("#hc-plan-hint");this._loadingPlans||!this._plans&&!this._planError?a.textContent=this._tr("\u6B63\u5728\u52A0\u8F7D\u5DF2\u4FDD\u5B58\u7684\u6237\u578B\u2026","Loading saved plans\u2026"):this._planError?a.textContent=this._tr("\u65E0\u6CD5\u5237\u65B0\u6237\u578B\u5217\u8868\uFF0C\u8BF7\u68C0\u67E5\u8FDE\u63A5\u548C House Control \u96C6\u6210\u540E\u91CD\u8BD5\u3002","Could not refresh plans. Check the connection and House Control integration, then retry."):i?.hasDraft&&!i.hasPublished&&this._config.show_draft!==!0?a.textContent=this._tr("\u8BE5\u6237\u578B\u4EC5\u6709\u8349\u7A3F\u3002\u8BF7\u5148\u53D1\u5E03\uFF0C\u6216\u52FE\u9009\u4E0B\u65B9\u7684\u8349\u7A3F\u9884\u89C8\u3002","This plan has only a draft. Publish it or enable draft preview below."):e.length?a.textContent=this._tr(`\u5DF2\u627E\u5230 ${e.length} \u4E2A\u4FDD\u5B58\u7684\u6237\u578B\uFF0C\u53D1\u5E03\u6216\u7ED1\u5B9A\u66F4\u65B0\u540E\u5361\u7247\u4F1A\u81EA\u52A8\u5B9E\u65F6\u5237\u65B0\u3002`,`${e.length} saved plan(s) found. Cards auto-refresh live on publish or binding updates.`):a.textContent=this._tr("\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u6237\u578B\u3002\u6253\u5F00\u5DE6\u4FA7\u300CHouse Control\u300D\u5DE5\u4F5C\u53F0\uFF0C\u901A\u8FC7 AI \u6216\u5BFC\u5165\u521B\u5EFA\u60A8\u7684\u7B2C\u4E00\u4E2A\u6237\u578B\u3002",'No saved plans yet. Open the sidebar "House Control" Studio to create one via AI or import.')}};customElements.get("ha-house-control-editor")||customElements.define("ha-house-control-editor",Qs);var ws=`:host {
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
.board-card {border-radius:var(--ha-card-border-radius,16px)}
.board-card .layout {width:100%;height:clamp(570px,calc(330px + 82cqw),740px)}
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
`;var Cn={"main.ceiling":["\u4E3B\u706F","Pendant"],"main.bed":["\u5E8A\u5934\u706F","Bedside"],"main.desk":["\u4E66\u684C\u706F","Desk"],"main.shelf":["\u4E66\u67B6\u706F\u5E26","Shelf"],"bath.ceiling":["\u6D74\u5BA4\u706F","Bathroom"],"hall.ceiling":["\u7384\u5173\u706F","Hall"]},Ks=class extends HTMLElement{static getStubConfig(){return{bindings:{}}}static getConfigElement(){return document.createElement("ha-house-control-editor")}constructor(){super(),this.attachShadow({mode:"open"})}getCardSize(){return 12}setConfig(t){let e=t.plan_id?null:Pi(t);this._disconnectPlan(),this.stop(),this.rawConfig=t,this.plan=e,this.titleText=t.title,this.configLanguage=t.language,this.themeName=t.theme||e?.model.v1?.theme||"night",this.lowQuality=!!t.low_quality,this.viewMode=t.view_mode||"isometric",this.showDraft=t.show_draft===!0,this.planId=t.plan_id||null,this.loadedPlanSource=null,this.store=e&&As(e),this.planError=null,this.isConnected&&this._mount()}set hass(t){let e=this.home?.connection!==t?.connection;this.home=t,this.isConnected&&(this.planId&&((e||!this._online())&&this._disconnectPlan(),this._connectPlan()),this.tiles&&(this.chinese!==this.useChinese()?(this.stop(),this.start()):this.sync()))}_online(){return!!this.home&&this.home.connected!==!1&&this.home.connection?.connected!==!1}_mount(){this.plan&&this.start(),this.planId&&this._connectPlan()}_connectPlan(){this._online()&&this.home?.callWS&&(this._planSubToken||this._subscribePlanEvents(),this._planRequest||this._loadPlanFromHA()),this.plan||this._renderPlanStatus()}_disconnectPlan(){this._planRequest=null,this._refreshing=!1,this._unsubscribePlanEvents()}_renderPlanStatus(){let t=[this._online(),this.planError,this.useChinese()].join("/");if(this._statusKey===t)return;this._statusKey=t;let e=(r,a)=>this.useChinese()?r:a,o=this.shadowRoot;o.innerHTML=`<style></style><ha-card><div class="plan-status">
      <span role="status"></span><button type="button" hidden></button>
    </div></ha-card>`,o.querySelector("style").textContent=ws;let i=o.querySelector("button");i.textContent=e("\u91CD\u8BD5","Retry"),i.hidden=!this.planError||!this._online(),i.onclick=()=>this._loadPlanFromHA();let n=this._online()?this.planError?this.planError==="not_found"&&!this.showDraft?e("\u672A\u627E\u5230\u5DF2\u53D1\u5E03\u6237\u578B\u3002\u8BF7\u6838\u5BF9\u6237\u578B ID\u3001\u53D1\u5E03\u8349\u7A3F\uFF0C\u6216\u5728\u5361\u7247\u914D\u7F6E\u4E2D\u5F00\u542F\u8349\u7A3F\u9884\u89C8\u3002","No published plan found. Check the plan ID, publish the draft, or enable draft preview in the card settings."):e("\u6237\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u96C6\u6210\u548C\u6237\u578B\u914D\u7F6E\u3002","Could not load the floor plan. Check the integration and card settings."):e("\u6B63\u5728\u52A0\u8F7D\u6237\u578B\u2026","Loading floor plan\u2026"):e("\u7B49\u5F85\u8FDE\u63A5 Home Assistant\u2026","Waiting for Home Assistant\u2026");o.querySelector("span").textContent=n}async _loadPlanFromHA(){if(!this.isConnected||!this.planId||!this.home?.callWS||!this._online())return;let t=this._planRequest={};this.plan?(this._refreshing=!0,this._refreshControls()):(this.planError=null,this._renderPlanStatus());try{let{plan:e,source:o}=await Bi(this.home,this.rawConfig);if(this._planRequest!==t)return;this.stop(),this._refreshing=!1,e.isV1&&(e.demo=!1),this.plan=e,this.planError=null,this.loadedPlanSource=o,this.themeName=this.rawConfig.theme||e.model.v1?.theme||"natural",this.store=As(e),this.start()}catch(e){if(this._planRequest!==t)return;this._refreshing=!1,this.planError=e?.code||"error",!this.plan||this.planError==="not_found"?(this.stop(),this.plan=null,this._renderPlanStatus()):this._showRefreshError()}}_showRefreshError(){this.notice(this.tr("\u6237\u578B\u66F4\u65B0\u5931\u8D25\uFF0C\u663E\u793A\u4E0A\u6B21\u52A0\u8F7D\u7684\u7248\u672C\u3002","Refresh failed. Showing the previous version."));let t=document.createElement("button");t.type="button",t.textContent=this.tr("\u91CD\u8BD5","Retry"),t.onclick=()=>this._loadPlanFromHA(),this.message.append(t),this._refreshControls()}_subscribePlanEvents(){if(!this.planId||!this.home?.connection?.subscribeEvents)return;let t={};this._planSubToken=t,this.home.connection.subscribeEvents(e=>{if(this._planSubToken!==t)return;let o=e?.data||{};if(o.plan_id&&o.plan_id!==this.planId)return;let i=o.action||"updated";(this.showDraft||this.loadedPlanSource==="draft"||["published","bindings_saved","updated"].includes(i))&&this._loadPlanFromHA()},"house_control_plan_updated").then(e=>{if(this._planSubToken===t)this._planEventUnsub=e;else return e?.()}).catch(()=>{this._planSubToken===t&&(this._subRetry=setTimeout(()=>{this._planSubToken!==t||!this.isConnected||!this._online()||(this._subscribePlanEvents(),this._loadPlanFromHA())},3e4))})}_unsubscribePlanEvents(){clearTimeout(this._subRetry),this._planSubToken=null;try{this._planEventUnsub?.()?.catch?.(()=>{})}catch{}this._planEventUnsub=null}connectedCallback(){this.rawConfig&&this._mount()}disconnectedCallback(){this._disconnectPlan(),this.stop()}stop(){this._statusKey=null,this.roomObserver?.disconnect(),this.observer?.disconnect(),this.visibility?.disconnect(),this.world?.dispose(),this.v1Unsub?.(),this.board?.destroy(),this.board=this.world=this.v1Unsub=this.tiles=null,this.online=void 0,this.shadowRoot.replaceChildren()}useChinese(){return/^zh/i.test(this.configLanguage||this.home?.language||navigator.language)}start(){let{model:t,links:e,builtin:o,demo:i,isV1:n}=this.plan,r=this.shadowRoot;this.chinese=this.useChinese();let a=this.tr=(v,S)=>this.chinese?v:S;if(n)return this._startBoard();r.innerHTML=`<style></style><ha-card>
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
    </ha-card>`;let c=v=>r.querySelector(v);c("style").textContent=ws,c("h2").textContent=this.titleText||(o?a("\u6211\u7684\u516C\u5BD3","Studio"):t.name),this.hint=c(".status"),this.message=c(".message"),this.plan.hasStaleBindings&&this.notice(a("\u5F53\u524D\u7248\u672C\u7F3A\u5C11\u5DF2\u7ED1\u5B9A\u7684\u706F\u4F4D\uFF0C\u8BF7\u5728\u5DE5\u4F5C\u53F0\u68C0\u67E5\u7ED1\u5B9A\u3002","Some light anchors are missing from this version. Check bindings in Studio."));let u=this.editBtn=c(".edit"),h=c(".reset"),f=c(".expand"),d=(v,S,C)=>{v.innerHTML=gs(S),v.setAttribute("aria-label",C),v.title=C};d(u,"edit",a("\u7F16\u8F91\u6B64\u6237\u578B","Edit floor plan")),u.onclick=()=>this._openEditor(),this._syncEditButton(),d(h,"reset",a("\u91CD\u7F6E\u89C6\u89D2","Reset view")),h.onclick=()=>{this.selectRoom(null),this.world?.resetView()};let w=v=>{c(".layout").classList.toggle("expanded",v),f.setAttribute("aria-pressed",String(v)),v?d(f,"collapse",a("\u663E\u793A\u706F\u5149\u63A7\u5236","Show controls")):d(f,"expand",a("\u653E\u5927\u6237\u578B","Expand model"))};w(!1),f.onclick=()=>w(f.getAttribute("aria-pressed")!=="true"),c(".layout").onkeydown=v=>{v.key==="Escape"&&w(!1)};let b=c("select");b.hidden=t.levels.length<2,b.setAttribute("aria-label",a("\u697C\u5C42","Floor"));for(let v of t.levels)b.add(new Option(v.name||v.id,v.id));b.onchange=()=>{this.selectRoom(null),this.world?.setLevel(b.value),this.updateRooms(b.value)},this.tiles=new Map,this.roomButtons=new Map,this.level=t.levels[0].id,this.showHover=v=>{this.tiles.get(this.hovered)?.tile.classList.remove("hovered"),this.hovered=v,this.tiles.get(v)?.tile.classList.add("hovered")};for(let v of t.lights){if(!i&&!e.has(v.id))continue;let S=o&&Cn[v.id]?a(...Cn[v.id]):v.name,C=document.createElement("div");C.className="tile";let H=o&&v.id==="main.desk"?"desk":v.type;C.innerHTML=`<button type="button">
        <span class="top"><span class="icon">${gs(H)}</span><span class="switch" aria-hidden="true"></span></span>
        <span class="label"><b></b><small></small></span>
      </button><input type="range" min="1" max="100" hidden>`;let R=C.querySelector("button"),L=C.querySelector("input");C.querySelector("b").textContent=S,R.title=S,L.setAttribute("aria-label",S+a("\u4EAE\u5EA6"," brightness"));let $=C.querySelector("small");L.oninput=()=>{$.textContent=L.value+"%",L.style.setProperty("--value",L.value+"%")},L.onchange=()=>this.send(v.id,L.valueAsNumber),R.onclick=()=>this.send(v.id),C.onpointerenter=x=>{x.pointerType!=="touch"&&this.highlight(v.id,1)},C.onpointerleave=()=>this.highlight(v.id,0),this.tiles.set(v.id,{tile:C,button:R,input:L,info:$,name:S,lamp:v}),c(".controls").append(C)}this.updateRooms(this.level),this.roomObserver=new ResizeObserver(()=>this._revealRoom()),this.roomObserver.observe(c(".rooms")),this.sync(),this.planError&&this._showRefreshError();let M=c("canvas");M.setAttribute("aria-label",a("\u4E09\u7EF4\u6237\u578B","3D floor plan"));try{this.world=Mn(M,t,this.store,{background:"#000000",style:_n(o),onPick:v=>{v?.kind==="light"?this.send(v.id):this.selectRoom(v?.id??null)},onHover:v=>{this.showHover(v?.id),M.title=this.tiles.get(v?.id)?.name??""},onLevel:v=>{b.value=v}}),this.world.setInsets(3,8),this.observer=new ResizeObserver(()=>this.world?.resize()),this.observer.observe(M),this.visibility=new IntersectionObserver(([v])=>this.world?.setRunning(v.isIntersecting)),this.visibility.observe(M),matchMedia("(prefers-reduced-motion: reduce)").matches||this.world.intro()}catch(v){console.warn("House Control: renderer unavailable",v),c(".stage").hidden=h.hidden=f.hidden=!0,c(".layout").classList.add("flat"),this.notice(a("\u65E0\u6CD5\u663E\u793A\u4E09\u7EF4\u6237\u578B\uFF0C\u8BF7\u68C0\u67E5 WebGL 2 \u652F\u6301\u3002","3D view unavailable. Check WebGL 2 support."))}}_openEditor(){if(!this.planId||!this.home?.user?.is_admin)return;let t=`/house-control?plan_id=${encodeURIComponent(this.planId)}&mode=edit`;window.history.pushState(null,"",t),window.dispatchEvent(new Event("location-changed"))}_startBoard(){let{model:t,demo:e,links:o,hasStaleBindings:i}=this.plan,n=this.shadowRoot;n.innerHTML=`<style></style><ha-card class="board-card">
      <div class="layout"></div><div class="message" role="status" hidden></div>
    </ha-card>`,n.querySelector("style").textContent=ws,this.message=n.querySelector(".message");let r=n.querySelector(".layout");this.level=t.levels[0].id,this.selectedRoom=null,this.expanded=!1,this.tiles=new Map(t.lights.filter(c=>e||o.has(c.id)).map(c=>[c.id,{lamp:c,busy:!1}]));let a=c=>{this.expanded=c,r.classList.toggle("expanded",c),this.board.setExpanded(c)};this.board=Li(r,{chinese:this.chinese,onSend:(c,u)=>this.send(c,u),onRoom:c=>this.selectRoom(c),onExpand:a,onEdit:()=>this._openEditor(),onReset:()=>{this.selectRoom(null),this.world?.resetView()},onZoom:c=>this.world?.zoomBy(c),onTheme:c=>{this.themeName=c,this.world?.setTheme(c),this._updateBoard()},onView:c=>{this.viewMode=c,this.world?.setViewMode(c),this._updateBoard()},onFloor:c=>{t.levels.some(u=>u.id===c)&&(this.level=c,this.world?.setFloor(c),this.selectRoom(null))}}),this.sync(),i&&this.notice(this.tr("\u5F53\u524D\u7248\u672C\u7F3A\u5C11\u5DF2\u7ED1\u5B9A\u7684\u706F\u4F4D\uFF0C\u8BF7\u5728\u5DE5\u4F5C\u53F0\u68C0\u67E5\u7ED1\u5B9A\u3002","Some light anchors are missing from this version. Check bindings in Studio."));try{let c=this.world=ki(this.board.canvas,t.v1,{theme:this.themeName,lowQuality:this.lowQuality,viewMode:this.viewMode,onProject:(u,h)=>this.board?.project(u,h),onPick:u=>{u?.kind==="room"?this.selectRoom(u.id):u||this.selectRoom(null)},onLightToggle:u=>this._pickLight(u)});for(let[u,h]of Object.entries(this.store.state.lights))c.setLightState(u,h);this.v1Unsub=this.store.on(({id:u})=>c.setLightState(u,this.store.state.lights[u]))}catch(c){console.warn("House Control: renderer unavailable",c),this.board.setUnavailable(!0)}this.planError&&this._showRefreshError()}_pickLight(t){let e=this.tiles.get(t)?.lamp;if(!e||e.level!==this.level)return;this.selectedRoom&&e.room!==this.selectedRoom&&this.selectRoom(null);let o=this.plan.links.get(t),n=Vo(this.plan,this.level,this.selectedRoom).find(r=>r.id===t||o&&this.plan.links.get(r.id)===o);n&&this.board.selectLight(n.id)}_updateBoard(){let{model:t,links:e,demo:o}=this.plan,i=Vo(this.plan,this.level,this.selectedRoom).map(({id:a,name:c})=>{let u=this.store.state.lights[a];return{id:a,name:c,on:u.on,percent:u.on?Math.max(1,Math.round(u.brightness*100)):0,available:u.available,dimmable:u.dimmable&&(o||e.get(a)?.startsWith("light.")),busy:this.tiles.get(a).busy||!!this.planError||!!this._refreshing}}),r=[!o&&!this._online()&&this.tr("\u5DF2\u65AD\u5F00","Offline"),this.loadedPlanSource==="draft"&&this.tr("\u8349\u7A3F","Draft"),o&&this.tr("\u6F14\u793A","Demo")].filter(Boolean).join(" \xB7 ");this.canEdit=!!(this.planId&&this.home?.user?.is_admin),this.board.update({planId:this.planId||t.v1.id,title:this.titleText||t.name,status:!e.size&&!o&&!this.plan.hasStaleBindings?this.tr("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"):this._lightStatus(i),hint:r,theme:this.themeName,view:this.viewMode,canEdit:this.canEdit,expanded:this.expanded,floors:t.levels,floorId:this.level,rooms:t.rooms.filter(a=>a.level===this.level),roomId:this.selectedRoom,lights:i})}highlight(t,e){let o=this.world?.lights?.get(t);!o||o.hoverGoal===e||(o.hoverGoal=e,this.store.update(t,{}))}updateRooms(t){this.level=t;let e=this.shadowRoot.querySelector(".rooms");e.replaceChildren(),e.setAttribute("aria-label",this.tr("\u9009\u62E9\u623F\u95F4","Select a room")),this.roomButtons.clear();let o={main:["\u8D77\u5C45\u5BA4","Studio"],bath:["\u6D74\u5BA4","Bath"],hall:["\u7384\u5173","Hall"]},i=this.plan.model.rooms.filter(r=>r.level===t),n=(r,a,c)=>{let u=document.createElement("button");u.type="button",u.innerHTML=gs(a),u.append(document.createTextNode(c)),u.onclick=()=>this.selectRoom(r),this.roomButtons.set(r,u),e.append(u)};n(null,"home",this.tr("\u5168\u90E8","All"));for(let r of i){let a=this.plan.builtin;n(r.id,a?r.id:"room",a?this.tr(...o[r.id]):r.name)}e.hidden=i.length<2,this.selectRoom(null)}selectRoom(t){if(this.board){let o=this.plan.model.rooms.some(i=>i.level===this.level&&i.id===t);this.selectedRoom=o?t:null,this.world?.focusRoom(this.selectedRoom),this._updateBoard();return}this.roomButtons.has(t)||(t=null),this.selectedRoom=t,this.world?.focus(t?{kind:"room",id:t}:null);for(let[o,i]of this.roomButtons)i.setAttribute("aria-pressed",String(o===t));this._revealRoom();let e=new Set(Vo(this.plan,this.level,t).map(o=>o.id));for(let{lamp:o,tile:i}of this.tiles.values())i.hidden=!e.has(o.id);this.summary()}_revealRoom(){let t=this.shadowRoot.querySelector(".rooms"),e=t?.querySelector("[aria-pressed=true]");if(!e||!t.clientWidth)return;let o=t.getBoundingClientRect(),i=e.getBoundingClientRect();i.left<o.left?t.scrollLeft+=i.left-o.left-4:i.right>o.right&&(t.scrollLeft+=i.right-o.right+4)}summary(){let t=[...this.tiles].filter(([,o])=>!o.tile.hidden),e=t.map(([o])=>this.store.state.lights[o]);this.shadowRoot.querySelector(".controls").classList.toggle("single",t.length===1),this.shadowRoot.querySelector(".summary").textContent=this._lightStatus(e)}_lightStatus(t){if(!this.plan.links.size&&this.plan.hasStaleBindings)return this.tr("\u6CA1\u6709\u6709\u6548\u7ED1\u5B9A","No valid bindings");if(!t.length)return this.selectedRoom?this.tr("\u6B64\u623F\u95F4\u6CA1\u6709\u53EF\u63A7\u706F\u5177","No controllable lights in this room"):this.tr("\u6B64\u697C\u5C42\u6CA1\u6709\u53EF\u63A7\u706F\u5177","No controllable lights on this floor");if(t.every(o=>!o.available))return this.tr("\u706F\u5177\u4E0D\u53EF\u7528","Lights unavailable");let e=t.filter(o=>o.on).length;return e?this.tr(e+" \u76CF\u706F\u4EAE\u7740",e+(e===1?" light on":" lights on")):this.tr("\u672A\u5F00\u706F","No lights on")}_refreshControls(){if(this.board)this._updateBoard();else for(let t of this.tiles.keys())this.paint(t)}notice(t){this.message.textContent=t,this.message.hidden=!t}_syncEditButton(){if(!this.editBtn)return;let t=!!this.home?.user?.is_admin;this.editBtn.hidden=!this.planId||!t}sync(){this.board||this._syncEditButton();let{links:t,demo:e}=this.plan,o=this._online(),i=!1;for(let[a,c]of this.tiles){let u=o?this.home.states?.[t.get(a)]:void 0;!e&&(!c.loaded||u!==c.last)?(i=!0,c.loaded=!0,c.last=u,this.store.update(a,Gi(u)),this.board||this.paint(a)):e&&!this.board&&this.paint(a)}let n=this.board&&this.canEdit!==!!(this.planId&&this.home?.user?.is_admin);if((!e||this.board)&&!i&&!n&&this.online===o)return;if(this.online=o,this.board)return this._updateBoard();this.summary();let r=this.loadedPlanSource==="draft";this.hint.hidden=!e&&o&&!r,this.hint.textContent=!o&&!e?this.tr("\u5DF2\u65AD\u5F00","Offline"):r&&e?this.tr("\u8349\u7A3F \xB7 \u6F14\u793A","Draft \xB7 Demo"):r?this.tr("\u8349\u7A3F","Draft"):this.tr("\u6F14\u793A","Demo")}paint(t){let{tile:e,input:o,button:i,info:n,busy:r}=this.tiles.get(t),a=this.store.state.lights[t],c=a.dimmable&&(this.plan.demo||this.plan.links.get(t)?.startsWith("light.")),u=Math.max(1,Math.round(a.brightness*100));e.classList.toggle("on",a.on),e.classList.toggle("unavailable",!a.available);let h=/^#[a-f0-9]{6}$/i.test(a.color)?a.color:a.temp>4700?"#bcddff":a.temp>3600?"#ffe4ae":"#ffc06e";e.style.setProperty("--hue",h),e.classList.toggle("adjustable",c&&a.on),i.setAttribute("aria-pressed",String(a.on)),i.disabled=o.disabled=!!r||!a.available||!!this.planError||!!this._refreshing,o.hidden=!c||!a.on,o.disabled||=!a.on,o.style.visibility=a.on?"visible":"hidden",o.matches(":active")||(o.value=u,o.style.setProperty("--value",u+"%")),n.textContent=a.available?a.on?c?u+"%":this.tr("\u5DF2\u6253\u5F00","On"):this.tr("\u5DF2\u5173\u95ED","Off"):this.tr("\u4E0D\u53EF\u7528","Unavailable")}async send(t,e){let o=this.tiles?.get(t);if(!o||o.busy||o.button?.disabled||this.planError||this._refreshing)return;if(this.plan.demo){let a=this.store.state.lights[t];this.store.update(t,e===void 0?{on:!a.on}:{on:!0,brightness:e/100}),this.board?this._updateBoard():this.sync();return}let i=this.plan.links.get(t),n=[...this.tiles].filter(([a])=>this.plan.links.get(a)===i),r=a=>{for(let[c,u]of n)u.busy=a,this.board||this.paint(c);this.board&&this._updateBoard()};r(!0),this.notice("");try{await Ii(this.home,this.plan.links,t,e)}catch{this.tiles?.get(t)===o&&!this.planError&&this.notice(this.tr("\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u548C\u63A7\u5236\u6743\u9650\u3002","Command failed. Check device access."))}finally{this.tiles?.get(t)===o&&r(!1)}}};customElements.get("ha-house-control")||(customElements.define("ha-house-control",Ks),(window.customCards??=[]).push({type:"ha-house-control",name:"House Control",preview:!0,description:"Interactive 3D lighting \xB7 3D \u6237\u578B\u706F\u5149\u63A7\u5236"}));
