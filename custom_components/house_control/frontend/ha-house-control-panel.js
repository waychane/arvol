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
import{Aa as ze,Ba as Ue,Ca as x,Da as ne,Ea as Ye,Fa as We,Ga as ge,Ha as _e,Ia as be,Ja as oe,Ka as Ve,La as F,Ma as ye,Na as G,Oa as Ke,Pa as re,Qa as L,Ra as Ge,Ta as ve,Ua as Xe,Va as Qe,Wa as ae,Xa as Ze,va as K,wa as He,xa as me,ya as je,za as qe}from"./shared-APS7GAZ6.js";function Je(e,t,i){return Math.max(0,t)+(e>0&&Math.abs(i-e)<=2?e:0)}function et(e,t,i){let n=window.visualViewport,o=t.querySelector("#haMenuBtn"),a=t.querySelector(".rail-probe"),r,s,l,d=()=>{r=0;let b=e.getBoundingClientRect(),m=document.documentElement.clientWidth;if(!m||!b.width||n&&Math.abs(n.scale-1)>.01)return;let u=window.screen.width-m,g=a.offsetHeight,y=a.offsetWidth;t.classList.toggle("has-rail",!!(g||y)),t.style.setProperty("--hc-left",Je(g,b.left,u)+"px"),t.style.setProperty("--hc-right",Je(y,m-b.right,u)+"px");let v=n?.height||window.innerHeight;v>b.top&&e.style.setProperty("--hc-height",v-Math.max(0,b.top)+"px"),o.hidden=!e.narrow&&b.left>=44&&Math.abs(b.left-g)>2},h=()=>{r||(r=requestAnimationFrame(d))},c=()=>{h(),clearTimeout(s),clearTimeout(l),s=setTimeout(h,150),l=setTimeout(()=>{d(),i()},750)},p=new ResizeObserver(c);for(let b of[e,t,a])p.observe(b);let f=[[window,"resize"],[window,"orientationchange"],[window,"pageshow"],[document,"visibilitychange"],[n,"resize"],[n,"scroll"]];for(let[b,m]of f)b?.addEventListener(m,c);return d(),c(),{settle:c,dispose(){p.disconnect();for(let[b,m]of f)b?.removeEventListener(m,c);cancelAnimationFrame(r),clearTimeout(s),clearTimeout(l)}}}var tt=`/* Minimalist Scandinavian architectural studio styling (Natural / Architectural / Night) */
:root,
:host,
.panel-root {
  --bg: #ece7df;
  --panel: rgba(252, 250, 246, 0.94);
  --surface: #f7f4ee;
  --border: rgba(65, 56, 46, 0.14);
  --text: #27231e;
  --muted: #655d54;
  --accent: #a86f3c;
  --accent-text: #ffffff;
  --danger: #b54d40;
  --ok: #2f6f4c;
  --radius: 16px;
  color-scheme: light;
}

body[data-theme="architectural"],
.panel-root[data-theme="architectural"] {
  --bg: #e9e8e5;
  --panel: rgba(252, 252, 251, 0.96);
  --surface: #f3f2ef;
  --border: rgba(35, 35, 35, 0.14);
  --text: #1c1c1b;
  --muted: #5d5c59;
  --accent: #3f5c78;
  --accent-text: #ffffff;
  color-scheme: light;
}

body[data-theme="night"],
.panel-root[data-theme="night"] {
  --bg: #17181c;
  --panel: rgba(28, 30, 35, 0.94);
  --surface: #25272e;
  --border: rgba(255, 255, 255, 0.13);
  --text: #f3f1ec;
  --muted: #b0ada7;
  --accent: #d9a76c;
  --accent-text: #181614;
  --danger: #e47c6e;
  --ok: #68b88a;
  color-scheme: dark;
}

* { box-sizing: border-box; }
[hidden] { display: none !important; }
html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  background: var(--bg);
  color: var(--text);
  font: 13.5px/1.45 -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

.app {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 332px;
  height: 100dvh;
  overflow: hidden;
}

.viewport {
  position: relative;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
}

canvas#stage {
  width: 100%;
  height: 100%;
  display: block;
  touch-action: none;
}

.topbar {
  position: absolute;
  top: 14px;
  left: 14px;
  right: 14px;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  pointer-events: none;
  flex-wrap: wrap;
}

.pill-group {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border-radius: 14px;
  background: var(--panel);
  border: 1px solid var(--border);
  backdrop-filter: blur(14px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  pointer-events: auto;
}

.brand {
  padding: 4px 8px;
  font-weight: 620;
  letter-spacing: -0.02em;
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.brand small {
  font-weight: 500;
  color: var(--muted);
  font-size: 11px;
}

button, select, input {
  font: inherit;
  color: var(--text);
}

select option {
  background: var(--surface);
  color: var(--text);
}

.btn {
  border: 0;
  background: transparent;
  color: var(--text);
  padding: 5px 8px;
  border-radius: 9px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 540;
  transition: background 140ms, color 140ms;
  white-space: nowrap;
}

.btn:hover:not(:disabled) { background: rgba(127, 127, 127, 0.15); }
.btn:disabled { opacity: 0.42; cursor: default; }
.btn.active { background: var(--accent); color: var(--accent-text); }
.btn.primary { background: var(--accent); color: var(--accent-text); }
.btn.danger { color: var(--danger); }

select.ctrl, input.ctrl {
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  border-radius: 10px;
  padding: 6px 9px;
  font-size: 12.5px;
  min-width: 0;
}

.room-bar {
  position: absolute;
  bottom: 14px;
  left: 14px;
  right: 14px;
  z-index: 10;
  display: flex;
  justify-content: center;
  pointer-events: none;
}

.room-chips {
  display: flex;
  gap: 4px;
  overflow-x: auto;
  max-width: 100%;
  padding: 4px;
  border-radius: 14px;
  background: var(--panel);
  border: 1px solid var(--border);
  backdrop-filter: blur(14px);
  pointer-events: auto;
  scrollbar-width: none;
}
.room-chips::-webkit-scrollbar { display: none; }

.sidebar {
  border-left: 1px solid var(--border);
  background: var(--panel);
  backdrop-filter: blur(16px);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding: 16px;
  gap: 14px;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 12px 13px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.card h3 {
  margin: 0;
  font-size: 12px;
  font-weight: 650;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--muted);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.field {
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr);
  align-items: center;
  gap: 8px;
}
.field label { color: var(--muted); font-size: 12px; }

.row { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; }

.badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 99px;
}
.badge.ok { background: rgba(62, 122, 87, 0.14); color: var(--ok); }
.badge.err { background: rgba(181, 77, 64, 0.15); color: var(--danger); }

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}
.stat {
  padding: 8px;
  border-radius: 11px;
  border: 1px solid var(--border);
  text-align: center;
}
.stat b { display: block; font-size: 15px; font-weight: 640; }
.stat span { font-size: 11px; color: var(--muted); }

.issue-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 150px;
  overflow-y: auto;
  font-size: 12px;
}
.issue {
  padding: 6px 8px;
  border-radius: 9px;
  border: 1px solid var(--border);
}
.issue.error { border-color: rgba(181, 77, 64, 0.4); }
.issue small { display: block; color: var(--muted); margin-top: 2px; }

.fallback {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 24px;
  text-align: center;
  background: var(--bg);
}

@media (max-width: 860px) {
  .app {
    grid-template-columns: 1fr;
    grid-template-rows: 58dvh 42dvh;
  }
  .sidebar {
    border-left: 0;
    border-top: 1px solid var(--border);
    padding: 12px;
  }
  .topbar { top: 8px; left: 8px; right: 8px; }
  .room-bar { bottom: 8px; }
}
`;var yi=new Set(["__proto__","constructor","prototype"]);function X(e,t=0){if(t>24)throw new Error("Input nesting depth exceeds maximum allowed limit (24).");if(e===null||typeof e!="object")return e;if(Array.isArray(e))return e.map(n=>X(n,t+1));let i={};for(let[n,o]of Object.entries(e))yi.has(n)||n==="link"||n==="tuya"||n==="stream"||n==="bindings"||(i[n]=X(o,t+1));return i}function it(e,t={}){if(typeof e!="string")throw new Error("JSON input must be a string.");let i=new TextEncoder().encode(e).length,n=t.maxBytes??K.maxFileBytes;if(i>n)throw new Error(`JSON file size (${i} bytes) exceeds limit (${n} bytes).`);let o;try{o=JSON.parse(e)}catch(l){throw new SyntaxError(`Invalid JSON syntax: ${l.message}`,{cause:l})}let a=X(o),r=t.migrateLegacy!==!1?re(a):a,s=L(r);return{plan:r,validation:s}}function nt(e,{indent:t=2}={}){return JSON.stringify(e,null,t)+`
`}function yt(e){return typeof e>"u"||e===null}function vi(e){return typeof e=="object"&&e!==null}function wi(e){return Array.isArray(e)?e:yt(e)?[]:[e]}function xi(e,t){var i,n,o,a;if(t)for(a=Object.keys(t),i=0,n=a.length;i<n;i+=1)o=a[i],e[o]=t[o];return e}function Ii(e,t){var i="",n;for(n=0;n<t;n+=1)i+=e;return i}function Ai(e){return e===0&&Number.NEGATIVE_INFINITY===1/e}var ki=yt,Si=vi,Ci=wi,Ei=Ii,Mi=Ai,Li=xi,A={isNothing:ki,isObject:Si,toArray:Ci,repeat:Ei,isNegativeZero:Mi,extend:Li};function vt(e,t){var i="",n=e.reason||"(unknown reason)";return e.mark?(e.mark.name&&(i+='in "'+e.mark.name+'" '),i+="("+(e.mark.line+1)+":"+(e.mark.column+1)+")",!t&&e.mark.snippet&&(i+=`

`+e.mark.snippet),n+" "+i):n}function Z(e,t){Error.call(this),this.name="YAMLException",this.reason=e,this.mark=t,this.message=vt(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}Z.prototype=Object.create(Error.prototype);Z.prototype.constructor=Z;Z.prototype.toString=function(t){return this.name+": "+vt(this,t)};var C=Z;function we(e,t,i,n,o){var a="",r="",s=Math.floor(o/2)-1;return n-t>s&&(a=" ... ",t=n-s+a.length),i-n>s&&(r=" ...",i=n+s-r.length),{str:a+e.slice(t,i).replace(/\t/g,"\u2192")+r,pos:n-t+a.length}}function xe(e,t){return A.repeat(" ",t-e.length)+e}function Pi(e,t){if(t=Object.create(t||null),!e.buffer)return null;t.maxLength||(t.maxLength=79),typeof t.indent!="number"&&(t.indent=1),typeof t.linesBefore!="number"&&(t.linesBefore=3),typeof t.linesAfter!="number"&&(t.linesAfter=2);for(var i=/\r?\n|\r|\0/g,n=[0],o=[],a,r=-1;a=i.exec(e.buffer);)o.push(a.index),n.push(a.index+a[0].length),e.position<=a.index&&r<0&&(r=n.length-2);r<0&&(r=n.length-1);var s="",l,d,h=Math.min(e.line+t.linesAfter,o.length).toString().length,c=t.maxLength-(t.indent+h+3);for(l=1;l<=t.linesBefore&&!(r-l<0);l++)d=we(e.buffer,n[r-l],o[r-l],e.position-(n[r]-n[r-l]),c),s=A.repeat(" ",t.indent)+xe((e.line-l+1).toString(),h)+" | "+d.str+`
`+s;for(d=we(e.buffer,n[r],o[r],e.position,c),s+=A.repeat(" ",t.indent)+xe((e.line+1).toString(),h)+" | "+d.str+`
`,s+=A.repeat("-",t.indent+h+3+d.pos)+`^
`,l=1;l<=t.linesAfter&&!(r+l>=o.length);l++)d=we(e.buffer,n[r+l],o[r+l],e.position-(n[r]-n[r+l]),c),s+=A.repeat(" ",t.indent)+xe((e.line+l+1).toString(),h)+" | "+d.str+`
`;return s.replace(/\n$/,"")}var $i=Pi,Ti=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],Bi=["scalar","sequence","mapping"];function Fi(e){var t={};return e!==null&&Object.keys(e).forEach(function(i){e[i].forEach(function(n){t[String(n)]=i})}),t}function Ri(e,t){if(t=t||{},Object.keys(t).forEach(function(i){if(Ti.indexOf(i)===-1)throw new C('Unknown option "'+i+'" is met in definition of "'+e+'" YAML type.')}),this.options=t,this.tag=e,this.kind=t.kind||null,this.resolve=t.resolve||function(){return!0},this.construct=t.construct||function(i){return i},this.instanceOf=t.instanceOf||null,this.predicate=t.predicate||null,this.represent=t.represent||null,this.representName=t.representName||null,this.defaultStyle=t.defaultStyle||null,this.multi=t.multi||!1,this.styleAliases=Fi(t.styleAliases||null),Bi.indexOf(this.kind)===-1)throw new C('Unknown kind "'+this.kind+'" is specified for "'+e+'" YAML type.')}var k=Ri;function ot(e,t){var i=[];return e[t].forEach(function(n){var o=i.length;i.forEach(function(a,r){a.tag===n.tag&&a.kind===n.kind&&a.multi===n.multi&&(o=r)}),i[o]=n}),i}function Oi(){var e={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}},t,i;function n(o){o.multi?(e.multi[o.kind].push(o),e.multi.fallback.push(o)):e[o.kind][o.tag]=e.fallback[o.tag]=o}for(t=0,i=arguments.length;t<i;t+=1)arguments[t].forEach(n);return e}function Ae(e){return this.extend(e)}Ae.prototype.extend=function(t){var i=[],n=[];if(t instanceof k)n.push(t);else if(Array.isArray(t))n=n.concat(t);else if(t&&(Array.isArray(t.implicit)||Array.isArray(t.explicit)))t.implicit&&(i=i.concat(t.implicit)),t.explicit&&(n=n.concat(t.explicit));else throw new C("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");i.forEach(function(a){if(!(a instanceof k))throw new C("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(a.loadKind&&a.loadKind!=="scalar")throw new C("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(a.multi)throw new C("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),n.forEach(function(a){if(!(a instanceof k))throw new C("Specified list of YAML types (or a single Type object) contains a non-Type object.")});var o=Object.create(Ae.prototype);return o.implicit=(this.implicit||[]).concat(i),o.explicit=(this.explicit||[]).concat(n),o.compiledImplicit=ot(o,"implicit"),o.compiledExplicit=ot(o,"explicit"),o.compiledTypeMap=Oi(o.compiledImplicit,o.compiledExplicit),o};var wt=Ae,xt=new k("tag:yaml.org,2002:str",{kind:"scalar",construct:function(e){return e!==null?e:""}}),It=new k("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(e){return e!==null?e:[]}}),At=new k("tag:yaml.org,2002:map",{kind:"mapping",construct:function(e){return e!==null?e:{}}}),kt=new wt({explicit:[xt,It,At]});function Di(e){if(e===null)return!0;var t=e.length;return t===1&&e==="~"||t===4&&(e==="null"||e==="Null"||e==="NULL")}function Ni(){return null}function Hi(e){return e===null}var St=new k("tag:yaml.org,2002:null",{kind:"scalar",resolve:Di,construct:Ni,predicate:Hi,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"});function ji(e){if(e===null)return!1;var t=e.length;return t===4&&(e==="true"||e==="True"||e==="TRUE")||t===5&&(e==="false"||e==="False"||e==="FALSE")}function qi(e){return e==="true"||e==="True"||e==="TRUE"}function zi(e){return Object.prototype.toString.call(e)==="[object Boolean]"}var Ct=new k("tag:yaml.org,2002:bool",{kind:"scalar",resolve:ji,construct:qi,predicate:zi,represent:{lowercase:function(e){return e?"true":"false"},uppercase:function(e){return e?"TRUE":"FALSE"},camelcase:function(e){return e?"True":"False"}},defaultStyle:"lowercase"});function Ui(e){return 48<=e&&e<=57||65<=e&&e<=70||97<=e&&e<=102}function Yi(e){return 48<=e&&e<=55}function Wi(e){return 48<=e&&e<=57}function Vi(e){if(e===null)return!1;var t=e.length,i=0,n=!1,o;if(!t)return!1;if(o=e[i],(o==="-"||o==="+")&&(o=e[++i]),o==="0"){if(i+1===t)return!0;if(o=e[++i],o==="b"){for(i++;i<t;i++)if(o=e[i],o!=="_"){if(o!=="0"&&o!=="1")return!1;n=!0}return n&&o!=="_"}if(o==="x"){for(i++;i<t;i++)if(o=e[i],o!=="_"){if(!Ui(e.charCodeAt(i)))return!1;n=!0}return n&&o!=="_"}if(o==="o"){for(i++;i<t;i++)if(o=e[i],o!=="_"){if(!Yi(e.charCodeAt(i)))return!1;n=!0}return n&&o!=="_"}}if(o==="_")return!1;for(;i<t;i++)if(o=e[i],o!=="_"){if(!Wi(e.charCodeAt(i)))return!1;n=!0}return!(!n||o==="_")}function Ki(e){var t=e,i=1,n;if(t.indexOf("_")!==-1&&(t=t.replace(/_/g,"")),n=t[0],(n==="-"||n==="+")&&(n==="-"&&(i=-1),t=t.slice(1),n=t[0]),t==="0")return 0;if(n==="0"){if(t[1]==="b")return i*parseInt(t.slice(2),2);if(t[1]==="x")return i*parseInt(t.slice(2),16);if(t[1]==="o")return i*parseInt(t.slice(2),8)}return i*parseInt(t,10)}function Gi(e){return Object.prototype.toString.call(e)==="[object Number]"&&e%1===0&&!A.isNegativeZero(e)}var Et=new k("tag:yaml.org,2002:int",{kind:"scalar",resolve:Vi,construct:Ki,predicate:Gi,represent:{binary:function(e){return e>=0?"0b"+e.toString(2):"-0b"+e.toString(2).slice(1)},octal:function(e){return e>=0?"0o"+e.toString(8):"-0o"+e.toString(8).slice(1)},decimal:function(e){return e.toString(10)},hexadecimal:function(e){return e>=0?"0x"+e.toString(16).toUpperCase():"-0x"+e.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),Xi=new RegExp("^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function Qi(e){return!(e===null||!Xi.test(e)||e[e.length-1]==="_")}function Zi(e){var t,i;return t=e.replace(/_/g,"").toLowerCase(),i=t[0]==="-"?-1:1,"+-".indexOf(t[0])>=0&&(t=t.slice(1)),t===".inf"?i===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:t===".nan"?NaN:i*parseFloat(t,10)}var Ji=/^[-+]?[0-9]+e/;function en(e,t){var i;if(isNaN(e))switch(t){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===e)switch(t){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===e)switch(t){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(A.isNegativeZero(e))return"-0.0";return i=e.toString(10),Ji.test(i)?i.replace("e",".e"):i}function tn(e){return Object.prototype.toString.call(e)==="[object Number]"&&(e%1!==0||A.isNegativeZero(e))}var Mt=new k("tag:yaml.org,2002:float",{kind:"scalar",resolve:Qi,construct:Zi,predicate:tn,represent:en,defaultStyle:"lowercase"}),Lt=kt.extend({implicit:[St,Ct,Et,Mt]}),Pt=Lt,$t=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),Tt=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function nn(e){return e===null?!1:$t.exec(e)!==null||Tt.exec(e)!==null}function on(e){var t,i,n,o,a,r,s,l=0,d=null,h,c,p;if(t=$t.exec(e),t===null&&(t=Tt.exec(e)),t===null)throw new Error("Date resolve error");if(i=+t[1],n=+t[2]-1,o=+t[3],!t[4])return new Date(Date.UTC(i,n,o));if(a=+t[4],r=+t[5],s=+t[6],t[7]){for(l=t[7].slice(0,3);l.length<3;)l+="0";l=+l}return t[9]&&(h=+t[10],c=+(t[11]||0),d=(h*60+c)*6e4,t[9]==="-"&&(d=-d)),p=new Date(Date.UTC(i,n,o,a,r,s,l)),d&&p.setTime(p.getTime()-d),p}function rn(e){return e.toISOString()}var Bt=new k("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:nn,construct:on,instanceOf:Date,represent:rn});function an(e){return e==="<<"||e===null}var Ft=new k("tag:yaml.org,2002:merge",{kind:"scalar",resolve:an}),Me=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function sn(e){if(e===null)return!1;var t,i,n=0,o=e.length,a=Me;for(i=0;i<o;i++)if(t=a.indexOf(e.charAt(i)),!(t>64)){if(t<0)return!1;n+=6}return n%8===0}function ln(e){var t,i,n=e.replace(/[\r\n=]/g,""),o=n.length,a=Me,r=0,s=[];for(t=0;t<o;t++)t%4===0&&t&&(s.push(r>>16&255),s.push(r>>8&255),s.push(r&255)),r=r<<6|a.indexOf(n.charAt(t));return i=o%4*6,i===0?(s.push(r>>16&255),s.push(r>>8&255),s.push(r&255)):i===18?(s.push(r>>10&255),s.push(r>>2&255)):i===12&&s.push(r>>4&255),new Uint8Array(s)}function dn(e){var t="",i=0,n,o,a=e.length,r=Me;for(n=0;n<a;n++)n%3===0&&n&&(t+=r[i>>18&63],t+=r[i>>12&63],t+=r[i>>6&63],t+=r[i&63]),i=(i<<8)+e[n];return o=a%3,o===0?(t+=r[i>>18&63],t+=r[i>>12&63],t+=r[i>>6&63],t+=r[i&63]):o===2?(t+=r[i>>10&63],t+=r[i>>4&63],t+=r[i<<2&63],t+=r[64]):o===1&&(t+=r[i>>2&63],t+=r[i<<4&63],t+=r[64],t+=r[64]),t}function cn(e){return Object.prototype.toString.call(e)==="[object Uint8Array]"}var Rt=new k("tag:yaml.org,2002:binary",{kind:"scalar",resolve:sn,construct:ln,predicate:cn,represent:dn}),hn=Object.prototype.hasOwnProperty,un=Object.prototype.toString;function pn(e){if(e===null)return!0;var t=[],i,n,o,a,r,s=e;for(i=0,n=s.length;i<n;i+=1){if(o=s[i],r=!1,un.call(o)!=="[object Object]")return!1;for(a in o)if(hn.call(o,a))if(!r)r=!0;else return!1;if(!r)return!1;if(t.indexOf(a)===-1)t.push(a);else return!1}return!0}function fn(e){return e!==null?e:[]}var Ot=new k("tag:yaml.org,2002:omap",{kind:"sequence",resolve:pn,construct:fn}),mn=Object.prototype.toString;function gn(e){if(e===null)return!0;var t,i,n,o,a,r=e;for(a=new Array(r.length),t=0,i=r.length;t<i;t+=1){if(n=r[t],mn.call(n)!=="[object Object]"||(o=Object.keys(n),o.length!==1))return!1;a[t]=[o[0],n[o[0]]]}return!0}function _n(e){if(e===null)return[];var t,i,n,o,a,r=e;for(a=new Array(r.length),t=0,i=r.length;t<i;t+=1)n=r[t],o=Object.keys(n),a[t]=[o[0],n[o[0]]];return a}var Dt=new k("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:gn,construct:_n}),bn=Object.prototype.hasOwnProperty;function yn(e){if(e===null)return!0;var t,i=e;for(t in i)if(bn.call(i,t)&&i[t]!==null)return!1;return!0}function vn(e){return e!==null?e:{}}var Nt=new k("tag:yaml.org,2002:set",{kind:"mapping",resolve:yn,construct:vn}),Le=Pt.extend({implicit:[Bt,Ft],explicit:[Rt,Ot,Dt,Nt]}),O=Object.prototype.hasOwnProperty,se=1,Ht=2,jt=3,le=4,Ie=1,wn=2,rt=3,xn=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,In=/[\x85\u2028\u2029]/,An=/[,\[\]\{\}]/,qt=/^(?:!|!!|![a-z\-]+!)$/i,zt=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function at(e){return Object.prototype.toString.call(e)}function T(e){return e===10||e===13}function H(e){return e===9||e===32}function M(e){return e===9||e===32||e===10||e===13}function z(e){return e===44||e===91||e===93||e===123||e===125}function kn(e){var t;return 48<=e&&e<=57?e-48:(t=e|32,97<=t&&t<=102?t-97+10:-1)}function Sn(e){return e===120?2:e===117?4:e===85?8:0}function Cn(e){return 48<=e&&e<=57?e-48:-1}function st(e){return e===48?"\0":e===97?"\x07":e===98?"\b":e===116||e===9?"	":e===110?`
`:e===118?"\v":e===102?"\f":e===114?"\r":e===101?"\x1B":e===32?" ":e===34?'"':e===47?"/":e===92?"\\":e===78?"\x85":e===95?"\xA0":e===76?"\u2028":e===80?"\u2029":""}function En(e){return e<=65535?String.fromCharCode(e):String.fromCharCode((e-65536>>10)+55296,(e-65536&1023)+56320)}function Ut(e,t,i){t==="__proto__"?Object.defineProperty(e,t,{configurable:!0,enumerable:!0,writable:!0,value:i}):e[t]=i}var Yt=new Array(256),Wt=new Array(256);for(N=0;N<256;N++)Yt[N]=st(N)?1:0,Wt[N]=st(N);var N;function Mn(e,t){this.input=e,this.filename=t.filename||null,this.schema=t.schema||Le,this.onWarning=t.onWarning||null,this.legacy=t.legacy||!1,this.json=t.json||!1,this.listener=t.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=e.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.firstTabInLine=-1,this.documents=[]}function Vt(e,t){var i={name:e.filename,buffer:e.input.slice(0,-1),position:e.position,line:e.line,column:e.position-e.lineStart};return i.snippet=$i(i),new C(t,i)}function _(e,t){throw Vt(e,t)}function de(e,t){e.onWarning&&e.onWarning.call(null,Vt(e,t))}var lt={YAML:function(t,i,n){var o,a,r;t.version!==null&&_(t,"duplication of %YAML directive"),n.length!==1&&_(t,"YAML directive accepts exactly one argument"),o=/^([0-9]+)\.([0-9]+)$/.exec(n[0]),o===null&&_(t,"ill-formed argument of the YAML directive"),a=parseInt(o[1],10),r=parseInt(o[2],10),a!==1&&_(t,"unacceptable YAML version of the document"),t.version=n[0],t.checkLineBreaks=r<2,r!==1&&r!==2&&de(t,"unsupported YAML version of the document")},TAG:function(t,i,n){var o,a;n.length!==2&&_(t,"TAG directive accepts exactly two arguments"),o=n[0],a=n[1],qt.test(o)||_(t,"ill-formed tag handle (first argument) of the TAG directive"),O.call(t.tagMap,o)&&_(t,'there is a previously declared suffix for "'+o+'" tag handle'),zt.test(a)||_(t,"ill-formed tag prefix (second argument) of the TAG directive");try{a=decodeURIComponent(a)}catch{_(t,"tag prefix is malformed: "+a)}t.tagMap[o]=a}};function R(e,t,i,n){var o,a,r,s;if(t<i){if(s=e.input.slice(t,i),n)for(o=0,a=s.length;o<a;o+=1)r=s.charCodeAt(o),r===9||32<=r&&r<=1114111||_(e,"expected valid JSON character");else xn.test(s)&&_(e,"the stream contains non-printable characters");e.result+=s}}function dt(e,t,i,n){var o,a,r,s;for(A.isObject(i)||_(e,"cannot merge mappings; the provided source object is unacceptable"),o=Object.keys(i),r=0,s=o.length;r<s;r+=1)a=o[r],O.call(t,a)||(Ut(t,a,i[a]),n[a]=!0)}function U(e,t,i,n,o,a,r,s,l){var d,h;if(Array.isArray(o))for(o=Array.prototype.slice.call(o),d=0,h=o.length;d<h;d+=1)Array.isArray(o[d])&&_(e,"nested arrays are not supported inside keys"),typeof o=="object"&&at(o[d])==="[object Object]"&&(o[d]="[object Object]");if(typeof o=="object"&&at(o)==="[object Object]"&&(o="[object Object]"),o=String(o),t===null&&(t={}),n==="tag:yaml.org,2002:merge")if(Array.isArray(a))for(d=0,h=a.length;d<h;d+=1)dt(e,t,a[d],i);else dt(e,t,a,i);else!e.json&&!O.call(i,o)&&O.call(t,o)&&(e.line=r||e.line,e.lineStart=s||e.lineStart,e.position=l||e.position,_(e,"duplicated mapping key")),Ut(t,o,a),delete i[o];return t}function Pe(e){var t;t=e.input.charCodeAt(e.position),t===10?e.position++:t===13?(e.position++,e.input.charCodeAt(e.position)===10&&e.position++):_(e,"a line break is expected"),e.line+=1,e.lineStart=e.position,e.firstTabInLine=-1}function I(e,t,i){for(var n=0,o=e.input.charCodeAt(e.position);o!==0;){for(;H(o);)o===9&&e.firstTabInLine===-1&&(e.firstTabInLine=e.position),o=e.input.charCodeAt(++e.position);if(t&&o===35)do o=e.input.charCodeAt(++e.position);while(o!==10&&o!==13&&o!==0);if(T(o))for(Pe(e),o=e.input.charCodeAt(e.position),n++,e.lineIndent=0;o===32;)e.lineIndent++,o=e.input.charCodeAt(++e.position);else break}return i!==-1&&n!==0&&e.lineIndent<i&&de(e,"deficient indentation"),n}function ue(e){var t=e.position,i;return i=e.input.charCodeAt(t),!!((i===45||i===46)&&i===e.input.charCodeAt(t+1)&&i===e.input.charCodeAt(t+2)&&(t+=3,i=e.input.charCodeAt(t),i===0||M(i)))}function $e(e,t){t===1?e.result+=" ":t>1&&(e.result+=A.repeat(`
`,t-1))}function Ln(e,t,i){var n,o,a,r,s,l,d,h,c=e.kind,p=e.result,f;if(f=e.input.charCodeAt(e.position),M(f)||z(f)||f===35||f===38||f===42||f===33||f===124||f===62||f===39||f===34||f===37||f===64||f===96||(f===63||f===45)&&(o=e.input.charCodeAt(e.position+1),M(o)||i&&z(o)))return!1;for(e.kind="scalar",e.result="",a=r=e.position,s=!1;f!==0;){if(f===58){if(o=e.input.charCodeAt(e.position+1),M(o)||i&&z(o))break}else if(f===35){if(n=e.input.charCodeAt(e.position-1),M(n))break}else{if(e.position===e.lineStart&&ue(e)||i&&z(f))break;if(T(f))if(l=e.line,d=e.lineStart,h=e.lineIndent,I(e,!1,-1),e.lineIndent>=t){s=!0,f=e.input.charCodeAt(e.position);continue}else{e.position=r,e.line=l,e.lineStart=d,e.lineIndent=h;break}}s&&(R(e,a,r,!1),$e(e,e.line-l),a=r=e.position,s=!1),H(f)||(r=e.position+1),f=e.input.charCodeAt(++e.position)}return R(e,a,r,!1),e.result?!0:(e.kind=c,e.result=p,!1)}function Pn(e,t){var i,n,o;if(i=e.input.charCodeAt(e.position),i!==39)return!1;for(e.kind="scalar",e.result="",e.position++,n=o=e.position;(i=e.input.charCodeAt(e.position))!==0;)if(i===39)if(R(e,n,e.position,!0),i=e.input.charCodeAt(++e.position),i===39)n=e.position,e.position++,o=e.position;else return!0;else T(i)?(R(e,n,o,!0),$e(e,I(e,!1,t)),n=o=e.position):e.position===e.lineStart&&ue(e)?_(e,"unexpected end of the document within a single quoted scalar"):(e.position++,o=e.position);_(e,"unexpected end of the stream within a single quoted scalar")}function $n(e,t){var i,n,o,a,r,s;if(s=e.input.charCodeAt(e.position),s!==34)return!1;for(e.kind="scalar",e.result="",e.position++,i=n=e.position;(s=e.input.charCodeAt(e.position))!==0;){if(s===34)return R(e,i,e.position,!0),e.position++,!0;if(s===92){if(R(e,i,e.position,!0),s=e.input.charCodeAt(++e.position),T(s))I(e,!1,t);else if(s<256&&Yt[s])e.result+=Wt[s],e.position++;else if((r=Sn(s))>0){for(o=r,a=0;o>0;o--)s=e.input.charCodeAt(++e.position),(r=kn(s))>=0?a=(a<<4)+r:_(e,"expected hexadecimal character");e.result+=En(a),e.position++}else _(e,"unknown escape sequence");i=n=e.position}else T(s)?(R(e,i,n,!0),$e(e,I(e,!1,t)),i=n=e.position):e.position===e.lineStart&&ue(e)?_(e,"unexpected end of the document within a double quoted scalar"):(e.position++,n=e.position)}_(e,"unexpected end of the stream within a double quoted scalar")}function Tn(e,t){var i=!0,n,o,a,r=e.tag,s,l=e.anchor,d,h,c,p,f,b=Object.create(null),m,u,g,y;if(y=e.input.charCodeAt(e.position),y===91)h=93,f=!1,s=[];else if(y===123)h=125,f=!0,s={};else return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=s),y=e.input.charCodeAt(++e.position);y!==0;){if(I(e,!0,t),y=e.input.charCodeAt(e.position),y===h)return e.position++,e.tag=r,e.anchor=l,e.kind=f?"mapping":"sequence",e.result=s,!0;i?y===44&&_(e,"expected the node content, but found ','"):_(e,"missed comma between flow collection entries"),u=m=g=null,c=p=!1,y===63&&(d=e.input.charCodeAt(e.position+1),M(d)&&(c=p=!0,e.position++,I(e,!0,t))),n=e.line,o=e.lineStart,a=e.position,Y(e,t,se,!1,!0),u=e.tag,m=e.result,I(e,!0,t),y=e.input.charCodeAt(e.position),(p||e.line===n)&&y===58&&(c=!0,y=e.input.charCodeAt(++e.position),I(e,!0,t),Y(e,t,se,!1,!0),g=e.result),f?U(e,s,b,u,m,g,n,o,a):c?s.push(U(e,null,b,u,m,g,n,o,a)):s.push(m),I(e,!0,t),y=e.input.charCodeAt(e.position),y===44?(i=!0,y=e.input.charCodeAt(++e.position)):i=!1}_(e,"unexpected end of the stream within a flow collection")}function Bn(e,t){var i,n,o=Ie,a=!1,r=!1,s=t,l=0,d=!1,h,c;if(c=e.input.charCodeAt(e.position),c===124)n=!1;else if(c===62)n=!0;else return!1;for(e.kind="scalar",e.result="";c!==0;)if(c=e.input.charCodeAt(++e.position),c===43||c===45)Ie===o?o=c===43?rt:wn:_(e,"repeat of a chomping mode identifier");else if((h=Cn(c))>=0)h===0?_(e,"bad explicit indentation width of a block scalar; it cannot be less than one"):r?_(e,"repeat of an indentation width identifier"):(s=t+h-1,r=!0);else break;if(H(c)){do c=e.input.charCodeAt(++e.position);while(H(c));if(c===35)do c=e.input.charCodeAt(++e.position);while(!T(c)&&c!==0)}for(;c!==0;){for(Pe(e),e.lineIndent=0,c=e.input.charCodeAt(e.position);(!r||e.lineIndent<s)&&c===32;)e.lineIndent++,c=e.input.charCodeAt(++e.position);if(!r&&e.lineIndent>s&&(s=e.lineIndent),T(c)){l++;continue}if(e.lineIndent<s){o===rt?e.result+=A.repeat(`
`,a?1+l:l):o===Ie&&a&&(e.result+=`
`);break}for(n?H(c)?(d=!0,e.result+=A.repeat(`
`,a?1+l:l)):d?(d=!1,e.result+=A.repeat(`
`,l+1)):l===0?a&&(e.result+=" "):e.result+=A.repeat(`
`,l):e.result+=A.repeat(`
`,a?1+l:l),a=!0,r=!0,l=0,i=e.position;!T(c)&&c!==0;)c=e.input.charCodeAt(++e.position);R(e,i,e.position,!1)}return!0}function ct(e,t){var i,n=e.tag,o=e.anchor,a=[],r,s=!1,l;if(e.firstTabInLine!==-1)return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=a),l=e.input.charCodeAt(e.position);l!==0&&(e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,_(e,"tab characters must not be used in indentation")),!(l!==45||(r=e.input.charCodeAt(e.position+1),!M(r))));){if(s=!0,e.position++,I(e,!0,-1)&&e.lineIndent<=t){a.push(null),l=e.input.charCodeAt(e.position);continue}if(i=e.line,Y(e,t,jt,!1,!0),a.push(e.result),I(e,!0,-1),l=e.input.charCodeAt(e.position),(e.line===i||e.lineIndent>t)&&l!==0)_(e,"bad indentation of a sequence entry");else if(e.lineIndent<t)break}return s?(e.tag=n,e.anchor=o,e.kind="sequence",e.result=a,!0):!1}function Fn(e,t,i){var n,o,a,r,s,l,d=e.tag,h=e.anchor,c={},p=Object.create(null),f=null,b=null,m=null,u=!1,g=!1,y;if(e.firstTabInLine!==-1)return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=c),y=e.input.charCodeAt(e.position);y!==0;){if(!u&&e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,_(e,"tab characters must not be used in indentation")),n=e.input.charCodeAt(e.position+1),a=e.line,(y===63||y===58)&&M(n))y===63?(u&&(U(e,c,p,f,b,null,r,s,l),f=b=m=null),g=!0,u=!0,o=!0):u?(u=!1,o=!0):_(e,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),e.position+=1,y=n;else{if(r=e.line,s=e.lineStart,l=e.position,!Y(e,i,Ht,!1,!0))break;if(e.line===a){for(y=e.input.charCodeAt(e.position);H(y);)y=e.input.charCodeAt(++e.position);if(y===58)y=e.input.charCodeAt(++e.position),M(y)||_(e,"a whitespace character is expected after the key-value separator within a block mapping"),u&&(U(e,c,p,f,b,null,r,s,l),f=b=m=null),g=!0,u=!1,o=!1,f=e.tag,b=e.result;else if(g)_(e,"can not read an implicit mapping pair; a colon is missed");else return e.tag=d,e.anchor=h,!0}else if(g)_(e,"can not read a block mapping entry; a multiline key may not be an implicit key");else return e.tag=d,e.anchor=h,!0}if((e.line===a||e.lineIndent>t)&&(u&&(r=e.line,s=e.lineStart,l=e.position),Y(e,t,le,!0,o)&&(u?b=e.result:m=e.result),u||(U(e,c,p,f,b,m,r,s,l),f=b=m=null),I(e,!0,-1),y=e.input.charCodeAt(e.position)),(e.line===a||e.lineIndent>t)&&y!==0)_(e,"bad indentation of a mapping entry");else if(e.lineIndent<t)break}return u&&U(e,c,p,f,b,null,r,s,l),g&&(e.tag=d,e.anchor=h,e.kind="mapping",e.result=c),g}function Rn(e){var t,i=!1,n=!1,o,a,r;if(r=e.input.charCodeAt(e.position),r!==33)return!1;if(e.tag!==null&&_(e,"duplication of a tag property"),r=e.input.charCodeAt(++e.position),r===60?(i=!0,r=e.input.charCodeAt(++e.position)):r===33?(n=!0,o="!!",r=e.input.charCodeAt(++e.position)):o="!",t=e.position,i){do r=e.input.charCodeAt(++e.position);while(r!==0&&r!==62);e.position<e.length?(a=e.input.slice(t,e.position),r=e.input.charCodeAt(++e.position)):_(e,"unexpected end of the stream within a verbatim tag")}else{for(;r!==0&&!M(r);)r===33&&(n?_(e,"tag suffix cannot contain exclamation marks"):(o=e.input.slice(t-1,e.position+1),qt.test(o)||_(e,"named tag handle cannot contain such characters"),n=!0,t=e.position+1)),r=e.input.charCodeAt(++e.position);a=e.input.slice(t,e.position),An.test(a)&&_(e,"tag suffix cannot contain flow indicator characters")}a&&!zt.test(a)&&_(e,"tag name cannot contain such characters: "+a);try{a=decodeURIComponent(a)}catch{_(e,"tag name is malformed: "+a)}return i?e.tag=a:O.call(e.tagMap,o)?e.tag=e.tagMap[o]+a:o==="!"?e.tag="!"+a:o==="!!"?e.tag="tag:yaml.org,2002:"+a:_(e,'undeclared tag handle "'+o+'"'),!0}function On(e){var t,i;if(i=e.input.charCodeAt(e.position),i!==38)return!1;for(e.anchor!==null&&_(e,"duplication of an anchor property"),i=e.input.charCodeAt(++e.position),t=e.position;i!==0&&!M(i)&&!z(i);)i=e.input.charCodeAt(++e.position);return e.position===t&&_(e,"name of an anchor node must contain at least one character"),e.anchor=e.input.slice(t,e.position),!0}function Dn(e){var t,i,n;if(n=e.input.charCodeAt(e.position),n!==42)return!1;for(n=e.input.charCodeAt(++e.position),t=e.position;n!==0&&!M(n)&&!z(n);)n=e.input.charCodeAt(++e.position);return e.position===t&&_(e,"name of an alias node must contain at least one character"),i=e.input.slice(t,e.position),O.call(e.anchorMap,i)||_(e,'unidentified alias "'+i+'"'),e.result=e.anchorMap[i],I(e,!0,-1),!0}function Y(e,t,i,n,o){var a,r,s,l=1,d=!1,h=!1,c,p,f,b,m,u;if(e.listener!==null&&e.listener("open",e),e.tag=null,e.anchor=null,e.kind=null,e.result=null,a=r=s=le===i||jt===i,n&&I(e,!0,-1)&&(d=!0,e.lineIndent>t?l=1:e.lineIndent===t?l=0:e.lineIndent<t&&(l=-1)),l===1)for(;Rn(e)||On(e);)I(e,!0,-1)?(d=!0,s=a,e.lineIndent>t?l=1:e.lineIndent===t?l=0:e.lineIndent<t&&(l=-1)):s=!1;if(s&&(s=d||o),(l===1||le===i)&&(se===i||Ht===i?m=t:m=t+1,u=e.position-e.lineStart,l===1?s&&(ct(e,u)||Fn(e,u,m))||Tn(e,m)?h=!0:(r&&Bn(e,m)||Pn(e,m)||$n(e,m)?h=!0:Dn(e)?(h=!0,(e.tag!==null||e.anchor!==null)&&_(e,"alias node should not have any properties")):Ln(e,m,se===i)&&(h=!0,e.tag===null&&(e.tag="?")),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):l===0&&(h=s&&ct(e,u))),e.tag===null)e.anchor!==null&&(e.anchorMap[e.anchor]=e.result);else if(e.tag==="?"){for(e.result!==null&&e.kind!=="scalar"&&_(e,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+e.kind+'"'),c=0,p=e.implicitTypes.length;c<p;c+=1)if(b=e.implicitTypes[c],b.resolve(e.result)){e.result=b.construct(e.result),e.tag=b.tag,e.anchor!==null&&(e.anchorMap[e.anchor]=e.result);break}}else if(e.tag!=="!"){if(O.call(e.typeMap[e.kind||"fallback"],e.tag))b=e.typeMap[e.kind||"fallback"][e.tag];else for(b=null,f=e.typeMap.multi[e.kind||"fallback"],c=0,p=f.length;c<p;c+=1)if(e.tag.slice(0,f[c].tag.length)===f[c].tag){b=f[c];break}b||_(e,"unknown tag !<"+e.tag+">"),e.result!==null&&b.kind!==e.kind&&_(e,"unacceptable node kind for !<"+e.tag+'> tag; it should be "'+b.kind+'", not "'+e.kind+'"'),b.resolve(e.result,e.tag)?(e.result=b.construct(e.result,e.tag),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):_(e,"cannot resolve a node with !<"+e.tag+"> explicit tag")}return e.listener!==null&&e.listener("close",e),e.tag!==null||e.anchor!==null||h}function Nn(e){var t=e.position,i,n,o,a=!1,r;for(e.version=null,e.checkLineBreaks=e.legacy,e.tagMap=Object.create(null),e.anchorMap=Object.create(null);(r=e.input.charCodeAt(e.position))!==0&&(I(e,!0,-1),r=e.input.charCodeAt(e.position),!(e.lineIndent>0||r!==37));){for(a=!0,r=e.input.charCodeAt(++e.position),i=e.position;r!==0&&!M(r);)r=e.input.charCodeAt(++e.position);for(n=e.input.slice(i,e.position),o=[],n.length<1&&_(e,"directive name must not be less than one character in length");r!==0;){for(;H(r);)r=e.input.charCodeAt(++e.position);if(r===35){do r=e.input.charCodeAt(++e.position);while(r!==0&&!T(r));break}if(T(r))break;for(i=e.position;r!==0&&!M(r);)r=e.input.charCodeAt(++e.position);o.push(e.input.slice(i,e.position))}r!==0&&Pe(e),O.call(lt,n)?lt[n](e,n,o):de(e,'unknown document directive "'+n+'"')}if(I(e,!0,-1),e.lineIndent===0&&e.input.charCodeAt(e.position)===45&&e.input.charCodeAt(e.position+1)===45&&e.input.charCodeAt(e.position+2)===45?(e.position+=3,I(e,!0,-1)):a&&_(e,"directives end mark is expected"),Y(e,e.lineIndent-1,le,!1,!0),I(e,!0,-1),e.checkLineBreaks&&In.test(e.input.slice(t,e.position))&&de(e,"non-ASCII line breaks are interpreted as content"),e.documents.push(e.result),e.position===e.lineStart&&ue(e)){e.input.charCodeAt(e.position)===46&&(e.position+=3,I(e,!0,-1));return}if(e.position<e.length-1)_(e,"end of the stream or a document separator is expected");else return}function Kt(e,t){e=String(e),t=t||{},e.length!==0&&(e.charCodeAt(e.length-1)!==10&&e.charCodeAt(e.length-1)!==13&&(e+=`
`),e.charCodeAt(0)===65279&&(e=e.slice(1)));var i=new Mn(e,t),n=e.indexOf("\0");for(n!==-1&&(i.position=n,_(i,"null byte is not allowed in input")),i.input+="\0";i.input.charCodeAt(i.position)===32;)i.lineIndent+=1,i.position+=1;for(;i.position<i.length-1;)Nn(i);return i.documents}function Hn(e,t,i){t!==null&&typeof t=="object"&&typeof i>"u"&&(i=t,t=null);var n=Kt(e,i);if(typeof t!="function")return n;for(var o=0,a=n.length;o<a;o+=1)t(n[o])}function jn(e,t){var i=Kt(e,t);if(i.length!==0){if(i.length===1)return i[0];throw new C("expected a single document in the stream, but found more")}}var qn=Hn,zn=jn,Gt={loadAll:qn,load:zn},Xt=Object.prototype.toString,Qt=Object.prototype.hasOwnProperty,Te=65279,Un=9,J=10,Yn=13,Wn=32,Vn=33,Kn=34,ke=35,Gn=37,Xn=38,Qn=39,Zn=42,Zt=44,Jn=45,ce=58,eo=61,to=62,io=63,no=64,Jt=91,ei=93,oo=96,ti=123,ro=124,ii=125,S={};S[0]="\\0";S[7]="\\a";S[8]="\\b";S[9]="\\t";S[10]="\\n";S[11]="\\v";S[12]="\\f";S[13]="\\r";S[27]="\\e";S[34]='\\"';S[92]="\\\\";S[133]="\\N";S[160]="\\_";S[8232]="\\L";S[8233]="\\P";var ao=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],so=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function lo(e,t){var i,n,o,a,r,s,l;if(t===null)return{};for(i={},n=Object.keys(t),o=0,a=n.length;o<a;o+=1)r=n[o],s=String(t[r]),r.slice(0,2)==="!!"&&(r="tag:yaml.org,2002:"+r.slice(2)),l=e.compiledTypeMap.fallback[r],l&&Qt.call(l.styleAliases,s)&&(s=l.styleAliases[s]),i[r]=s;return i}function co(e){var t,i,n;if(t=e.toString(16).toUpperCase(),e<=255)i="x",n=2;else if(e<=65535)i="u",n=4;else if(e<=4294967295)i="U",n=8;else throw new C("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+i+A.repeat("0",n-t.length)+t}var ho=1,ee=2;function uo(e){this.schema=e.schema||Le,this.indent=Math.max(1,e.indent||2),this.noArrayIndent=e.noArrayIndent||!1,this.skipInvalid=e.skipInvalid||!1,this.flowLevel=A.isNothing(e.flowLevel)?-1:e.flowLevel,this.styleMap=lo(this.schema,e.styles||null),this.sortKeys=e.sortKeys||!1,this.lineWidth=e.lineWidth||80,this.noRefs=e.noRefs||!1,this.noCompatMode=e.noCompatMode||!1,this.condenseFlow=e.condenseFlow||!1,this.quotingType=e.quotingType==='"'?ee:ho,this.forceQuotes=e.forceQuotes||!1,this.replacer=typeof e.replacer=="function"?e.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function ht(e,t){for(var i=A.repeat(" ",t),n=0,o=-1,a="",r,s=e.length;n<s;)o=e.indexOf(`
`,n),o===-1?(r=e.slice(n),n=s):(r=e.slice(n,o+1),n=o+1),r.length&&r!==`
`&&(a+=i),a+=r;return a}function Se(e,t){return`
`+A.repeat(" ",e.indent*t)}function po(e,t){var i,n,o;for(i=0,n=e.implicitTypes.length;i<n;i+=1)if(o=e.implicitTypes[i],o.resolve(t))return!0;return!1}function he(e){return e===Wn||e===Un}function te(e){return 32<=e&&e<=126||161<=e&&e<=55295&&e!==8232&&e!==8233||57344<=e&&e<=65533&&e!==Te||65536<=e&&e<=1114111}function ut(e){return te(e)&&e!==Te&&e!==Yn&&e!==J}function pt(e,t,i){var n=ut(e),o=n&&!he(e);return(i?n:n&&e!==Zt&&e!==Jt&&e!==ei&&e!==ti&&e!==ii)&&e!==ke&&!(t===ce&&!o)||ut(t)&&!he(t)&&e===ke||t===ce&&o}function fo(e){return te(e)&&e!==Te&&!he(e)&&e!==Jn&&e!==io&&e!==ce&&e!==Zt&&e!==Jt&&e!==ei&&e!==ti&&e!==ii&&e!==ke&&e!==Xn&&e!==Zn&&e!==Vn&&e!==ro&&e!==eo&&e!==to&&e!==Qn&&e!==Kn&&e!==Gn&&e!==no&&e!==oo}function mo(e){return!he(e)&&e!==ce}function Q(e,t){var i=e.charCodeAt(t),n;return i>=55296&&i<=56319&&t+1<e.length&&(n=e.charCodeAt(t+1),n>=56320&&n<=57343)?(i-55296)*1024+n-56320+65536:i}function ni(e){var t=/^\n* /;return t.test(e)}var oi=1,Ce=2,ri=3,ai=4,q=5;function go(e,t,i,n,o,a,r,s){var l,d=0,h=null,c=!1,p=!1,f=n!==-1,b=-1,m=fo(Q(e,0))&&mo(Q(e,e.length-1));if(t||r)for(l=0;l<e.length;d>=65536?l+=2:l++){if(d=Q(e,l),!te(d))return q;m=m&&pt(d,h,s),h=d}else{for(l=0;l<e.length;d>=65536?l+=2:l++){if(d=Q(e,l),d===J)c=!0,f&&(p=p||l-b-1>n&&e[b+1]!==" ",b=l);else if(!te(d))return q;m=m&&pt(d,h,s),h=d}p=p||f&&l-b-1>n&&e[b+1]!==" "}return!c&&!p?m&&!r&&!o(e)?oi:a===ee?q:Ce:i>9&&ni(e)?q:r?a===ee?q:Ce:p?ai:ri}function _o(e,t,i,n,o){e.dump=(function(){if(t.length===0)return e.quotingType===ee?'""':"''";if(!e.noCompatMode&&(ao.indexOf(t)!==-1||so.test(t)))return e.quotingType===ee?'"'+t+'"':"'"+t+"'";var a=e.indent*Math.max(1,i),r=e.lineWidth===-1?-1:Math.max(Math.min(e.lineWidth,40),e.lineWidth-a),s=n||e.flowLevel>-1&&i>=e.flowLevel;function l(d){return po(e,d)}switch(go(t,s,e.indent,r,l,e.quotingType,e.forceQuotes&&!n,o)){case oi:return t;case Ce:return"'"+t.replace(/'/g,"''")+"'";case ri:return"|"+ft(t,e.indent)+mt(ht(t,a));case ai:return">"+ft(t,e.indent)+mt(ht(bo(t,r),a));case q:return'"'+yo(t)+'"';default:throw new C("impossible error: invalid scalar style")}})()}function ft(e,t){var i=ni(e)?String(t):"",n=e[e.length-1]===`
`,o=n&&(e[e.length-2]===`
`||e===`
`),a=o?"+":n?"":"-";return i+a+`
`}function mt(e){return e[e.length-1]===`
`?e.slice(0,-1):e}function bo(e,t){for(var i=/(\n+)([^\n]*)/g,n=(function(){var d=e.indexOf(`
`);return d=d!==-1?d:e.length,i.lastIndex=d,gt(e.slice(0,d),t)})(),o=e[0]===`
`||e[0]===" ",a,r;r=i.exec(e);){var s=r[1],l=r[2];a=l[0]===" ",n+=s+(!o&&!a&&l!==""?`
`:"")+gt(l,t),o=a}return n}function gt(e,t){if(e===""||e[0]===" ")return e;for(var i=/ [^ ]/g,n,o=0,a,r=0,s=0,l="";n=i.exec(e);)s=n.index,s-o>t&&(a=r>o?r:s,l+=`
`+e.slice(o,a),o=a+1),r=s;return l+=`
`,e.length-o>t&&r>o?l+=e.slice(o,r)+`
`+e.slice(r+1):l+=e.slice(o),l.slice(1)}function yo(e){for(var t="",i=0,n,o=0;o<e.length;i>=65536?o+=2:o++)i=Q(e,o),n=S[i],!n&&te(i)?(t+=e[o],i>=65536&&(t+=e[o+1])):t+=n||co(i);return t}function vo(e,t,i){var n="",o=e.tag,a,r,s;for(a=0,r=i.length;a<r;a+=1)s=i[a],e.replacer&&(s=e.replacer.call(i,String(a),s)),(B(e,t,s,!1,!1)||typeof s>"u"&&B(e,t,null,!1,!1))&&(n!==""&&(n+=","+(e.condenseFlow?"":" ")),n+=e.dump);e.tag=o,e.dump="["+n+"]"}function _t(e,t,i,n){var o="",a=e.tag,r,s,l;for(r=0,s=i.length;r<s;r+=1)l=i[r],e.replacer&&(l=e.replacer.call(i,String(r),l)),(B(e,t+1,l,!0,!0,!1,!0)||typeof l>"u"&&B(e,t+1,null,!0,!0,!1,!0))&&((!n||o!=="")&&(o+=Se(e,t)),e.dump&&J===e.dump.charCodeAt(0)?o+="-":o+="- ",o+=e.dump);e.tag=a,e.dump=o||"[]"}function wo(e,t,i){var n="",o=e.tag,a=Object.keys(i),r,s,l,d,h;for(r=0,s=a.length;r<s;r+=1)h="",n!==""&&(h+=", "),e.condenseFlow&&(h+='"'),l=a[r],d=i[l],e.replacer&&(d=e.replacer.call(i,l,d)),B(e,t,l,!1,!1)&&(e.dump.length>1024&&(h+="? "),h+=e.dump+(e.condenseFlow?'"':"")+":"+(e.condenseFlow?"":" "),B(e,t,d,!1,!1)&&(h+=e.dump,n+=h));e.tag=o,e.dump="{"+n+"}"}function xo(e,t,i,n){var o="",a=e.tag,r=Object.keys(i),s,l,d,h,c,p;if(e.sortKeys===!0)r.sort();else if(typeof e.sortKeys=="function")r.sort(e.sortKeys);else if(e.sortKeys)throw new C("sortKeys must be a boolean or a function");for(s=0,l=r.length;s<l;s+=1)p="",(!n||o!=="")&&(p+=Se(e,t)),d=r[s],h=i[d],e.replacer&&(h=e.replacer.call(i,d,h)),B(e,t+1,d,!0,!0,!0)&&(c=e.tag!==null&&e.tag!=="?"||e.dump&&e.dump.length>1024,c&&(e.dump&&J===e.dump.charCodeAt(0)?p+="?":p+="? "),p+=e.dump,c&&(p+=Se(e,t)),B(e,t+1,h,!0,c)&&(e.dump&&J===e.dump.charCodeAt(0)?p+=":":p+=": ",p+=e.dump,o+=p));e.tag=a,e.dump=o||"{}"}function bt(e,t,i){var n,o,a,r,s,l;for(o=i?e.explicitTypes:e.implicitTypes,a=0,r=o.length;a<r;a+=1)if(s=o[a],(s.instanceOf||s.predicate)&&(!s.instanceOf||typeof t=="object"&&t instanceof s.instanceOf)&&(!s.predicate||s.predicate(t))){if(i?s.multi&&s.representName?e.tag=s.representName(t):e.tag=s.tag:e.tag="?",s.represent){if(l=e.styleMap[s.tag]||s.defaultStyle,Xt.call(s.represent)==="[object Function]")n=s.represent(t,l);else if(Qt.call(s.represent,l))n=s.represent[l](t,l);else throw new C("!<"+s.tag+'> tag resolver accepts not "'+l+'" style');e.dump=n}return!0}return!1}function B(e,t,i,n,o,a,r){e.tag=null,e.dump=i,bt(e,i,!1)||bt(e,i,!0);var s=Xt.call(e.dump),l=n,d;n&&(n=e.flowLevel<0||e.flowLevel>t);var h=s==="[object Object]"||s==="[object Array]",c,p;if(h&&(c=e.duplicates.indexOf(i),p=c!==-1),(e.tag!==null&&e.tag!=="?"||p||e.indent!==2&&t>0)&&(o=!1),p&&e.usedDuplicates[c])e.dump="*ref_"+c;else{if(h&&p&&!e.usedDuplicates[c]&&(e.usedDuplicates[c]=!0),s==="[object Object]")n&&Object.keys(e.dump).length!==0?(xo(e,t,e.dump,o),p&&(e.dump="&ref_"+c+e.dump)):(wo(e,t,e.dump),p&&(e.dump="&ref_"+c+" "+e.dump));else if(s==="[object Array]")n&&e.dump.length!==0?(e.noArrayIndent&&!r&&t>0?_t(e,t-1,e.dump,o):_t(e,t,e.dump,o),p&&(e.dump="&ref_"+c+e.dump)):(vo(e,t,e.dump),p&&(e.dump="&ref_"+c+" "+e.dump));else if(s==="[object String]")e.tag!=="?"&&_o(e,e.dump,t,a,l);else{if(s==="[object Undefined]")return!1;if(e.skipInvalid)return!1;throw new C("unacceptable kind of an object to dump "+s)}e.tag!==null&&e.tag!=="?"&&(d=encodeURI(e.tag[0]==="!"?e.tag.slice(1):e.tag).replace(/!/g,"%21"),e.tag[0]==="!"?d="!"+d:d.slice(0,18)==="tag:yaml.org,2002:"?d="!!"+d.slice(18):d="!<"+d+">",e.dump=d+" "+e.dump)}return!0}function Io(e,t){var i=[],n=[],o,a;for(Ee(e,i,n),o=0,a=n.length;o<a;o+=1)t.duplicates.push(i[n[o]]);t.usedDuplicates=new Array(a)}function Ee(e,t,i){var n,o,a;if(e!==null&&typeof e=="object")if(o=t.indexOf(e),o!==-1)i.indexOf(o)===-1&&i.push(o);else if(t.push(e),Array.isArray(e))for(o=0,a=e.length;o<a;o+=1)Ee(e[o],t,i);else for(n=Object.keys(e),o=0,a=n.length;o<a;o+=1)Ee(e[n[o]],t,i)}function Ao(e,t){t=t||{};var i=new uo(t);i.noRefs||Io(e,i);var n=e;return i.replacer&&(n=i.replacer.call({"":n},"",n)),B(i,0,n,!0,!0)?i.dump+`
`:""}var ko=Ao,So={dump:ko};function Be(e,t){return function(){throw new Error("Function yaml."+e+" is removed in js-yaml 4. Use yaml."+t+" instead, which is now safe by default.")}}var Co=k,Eo=wt,Mo=kt,Lo=Lt,Po=Pt,$o=Le,To=Gt.load,Bo=Gt.loadAll,Fo=So.dump,Ro=C,Oo={binary:Rt,float:Mt,map:At,null:St,pairs:Dt,set:Nt,timestamp:Bt,bool:Ct,int:Et,merge:Ft,omap:Ot,seq:It,str:xt},Do=Be("safeLoad","load"),No=Be("safeLoadAll","loadAll"),Ho=Be("safeDump","dump"),ie={Type:Co,Schema:Eo,FAILSAFE_SCHEMA:Mo,JSON_SCHEMA:Lo,CORE_SCHEMA:Po,DEFAULT_SCHEMA:$o,load:To,loadAll:Bo,dump:Fo,YAMLException:Ro,types:Oo,safeLoad:Do,safeLoadAll:No,safeDump:Ho};function jo(e,t={}){if(typeof e!="string")throw new Error("YAML input must be a string.");let i=new TextEncoder().encode(e).length,n=t.maxBytes??K.maxFileBytes;if(i>n)throw new Error(`YAML file size (${i} bytes) exceeds limit (${n} bytes).`);let o;try{o=ie.load(e,{schema:ie.JSON_SCHEMA})}catch(l){throw new Error(`Invalid YAML syntax: ${l.message}`)}if(!o||typeof o!="object"||Array.isArray(o))throw new Error("YAML document must represent a floor plan object.");let a=X(o),r=t.migrateLegacy!==!1?re(a):a,s=L(r);return{plan:r,validation:s}}function si(e){return ie.dump(e,{schema:ie.JSON_SCHEMA,noRefs:!0,sortKeys:!1,lineWidth:100,indent:2})}function qo(e,t={}){if(typeof e!="string")throw new Error("Plan input must be a string.");if(e.trimStart().startsWith("{"))try{return{format:"json",...it(e,t)}}catch(n){if(!(n instanceof SyntaxError))throw n}return{format:"yaml",...jo(e,t)}}async function li(e,t={}){let i=t.maxBytes??K.maxFileBytes;if(e.size>i)throw new Error(`Plan file size (${e.size} bytes) exceeds limit (${i} bytes).`);return qo(await e.text(),t)}function j(e,t){if(!e.floors?.length)throw new Error("Plan has no floors. Call add_floor first.");if(!t)return e.floors[0];let i=e.floors.find(n=>n.id===t);if(!i)throw new Error(`Unknown floorId "${t}". Available floors: ${e.floors.map(n=>n.id).join(", ")}`);return i}function E(e,t){for(let i=0;i<e.floors.length;i++){let n=e.floors[i];if(n.id===t)return{kind:"floor",floor:n,floorIndex:i,item:n};for(let[o,a]of[["rooms","room"],["walls","wall"],["openings","opening"],["furniture","furniture"],["deviceAnchors","deviceAnchor"]]){let r=n[o]||[],s=r.findIndex(l=>l.id===t);if(s!==-1)return{kind:a,floor:n,floorIndex:i,list:r,index:s,item:r[s]}}}return null}function W(e){return e.rooms||=[],e.walls||=[],e.openings||=[],e.furniture||=[],e.deviceAnchors||=[],e}function V(e,t){let i=new Set([e.id]);for(let o of e.floors||[]){i.add(o.id);for(let a of["rooms","walls","openings","furniture","deviceAnchors"])for(let r of o[a]||[])i.add(r.id)}if(!i.has(t))return t;let n=2;for(;i.has(`${t}_${n}`);)n++;return`${t}_${n}`}function zo(e,t){if(!t||typeof t!="object"||typeof t.op!="string")throw new Error('Each operation must be an object with an "op" string.');switch(t.op){case"add_floor":{let i=t.id||V(e,`floor_${(e.floors?.length||0)+1}`);if(E(e,i))throw new Error(`Floor id "${i}" already exists.`);let n={id:i,name:t.name||`Floor ${(e.floors?.length||0)+1}`,levelIndex:t.levelIndex??(e.floors?.length||0),height:t.height??2.8,...t.interiorWallHeight!=null?{interiorWallHeight:t.interiorWallHeight}:{},...t.haFloorId?{haFloorId:t.haFloorId}:{},rooms:[],walls:[],openings:[],furniture:[],deviceAnchors:[]};return e.floors.push(n),{op:t.op,objectId:i}}case"add_room":{let i=W(j(e,t.floorId)),n=t.id||V(e,t.type||"room");if(E(e,n))throw new Error(`Object id "${n}" already exists.`);let o=Array.isArray(t.polygon)?t.polygon:Array.isArray(t.rect)?ye(t.rect):null;if(!o||o.length<3)throw new Error(`add_room "${n}" requires polygon (at least 3 [x,z] points) or rect [x,z,w,d].`);let a={id:n,name:t.name||n,type:t.type||"other",polygon:o,floorMaterial:t.floorMaterial||"light_oak",wallMaterial:t.wallMaterial||"warm_white",...t.ceilingHeight!=null?{ceilingHeight:t.ceilingHeight}:{},...t.openSides?{openSides:t.openSides}:{},...t.haAreaId?{haAreaId:t.haAreaId}:{},...t.aliases?{aliases:t.aliases}:{},...t.confidence!=null?{confidence:t.confidence}:{},...t.estimated!=null?{estimated:t.estimated}:{},...t.uncertain!=null?{uncertain:t.uncertain}:{},...t.notes?{notes:t.notes}:{}};return i.rooms.push(a),{op:t.op,floorId:i.id,objectId:n}}case"update_room":{let i=E(e,t.roomId||t.id);if(!i||i.kind!=="room")throw new Error(`Room "${t.roomId||t.id}" not found.`);let n=t.patch||t,o=i.item;for(let a of["name","type","floorMaterial","wallMaterial","ceilingHeight","openSides","haAreaId","aliases","confidence","estimated","uncertain","notes"])n[a]!==void 0&&(o[a]=n[a]);return Array.isArray(n.polygon)?o.polygon=n.polygon:Array.isArray(n.rect)&&(o.polygon=ye(n.rect)),{op:t.op,floorId:i.floor.id,objectId:o.id}}case"expand_room":{let i=E(e,t.roomId||t.id);if(!i||i.kind!=="room")throw new Error(`Room "${t.roomId||t.id}" not found.`);let n=i.item,o=t.direction,a=Number(t.delta??t.amount);if(!["east","west","north","south"].includes(o)||!Number.isFinite(a))throw new Error("expand_room requires direction (east|west|north|south) and numeric delta (meters).");let r=ge(n.polygon),s=.04,l=o==="east"?r.maxX:o==="west"?r.minX:o==="south"?r.maxZ:r.minZ,d=o==="east"||o==="west"?0:1,c=x(l+(o==="east"||o==="south"?1:-1)*a),p=f=>{if(Math.abs(f[d]-l)<=s){let b=[...f];return b[d]=c,b}return f};if(n.polygon=n.polygon.map(p),t.adjustAdjacent!==!1){for(let f of i.floor.rooms){if(f.id===n.id)continue;let b=ge(f.polygon);(d===0?Math.min(r.maxZ,b.maxZ)-Math.max(r.minZ,b.minZ)>.05:Math.min(r.maxX,b.maxX)-Math.max(r.minX,b.minX)>.05)&&(f.polygon=f.polygon.map(u=>{let g=u[1-d];if((d===0?g>=r.minZ-s&&g<=r.maxZ+s:g>=r.minX-s&&g<=r.maxX+s)&&Math.abs(u[d]-l)<=s){let v=[...u];return v[d]=c,v}return u}))}for(let f of i.floor.openings||[])Array.isArray(f.from)&&Array.isArray(f.to)&&Math.abs(f.from[d]-l)<=s&&Math.abs(f.to[d]-l)<=s&&(f.from=[...f.from],f.to=[...f.to],f.from[d]=c,f.to[d]=c,delete f.wallId,delete f.offset)}return{op:t.op,floorId:i.floor.id,objectId:n.id,direction:o,delta:a,newEdge:c}}case"add_wall":{let i=W(j(e,t.floorId)),n=t.id||V(e,"wall");if(E(e,n))throw new Error(`Wall id "${n}" already exists.`);if(!Array.isArray(t.start)||!Array.isArray(t.end))throw new Error(`add_wall "${n}" requires start [x,z] and end [x,z].`);let o={id:n,start:t.start,end:t.end,thickness:t.thickness??(t.kind==="exterior"?.2:t.kind==="load_bearing"?.24:.12),...t.height!=null?{height:t.height}:{},kind:t.kind||"partition",material:t.material||"warm_white",...t.rooms?{rooms:t.rooms}:{},...t.confidence!=null?{confidence:t.confidence}:{},...t.uncertain!=null?{uncertain:t.uncertain}:{},...t.notes?{notes:t.notes}:{}};return i.walls.push(o),{op:t.op,floorId:i.id,objectId:n}}case"update_wall":{let i=E(e,t.wallId||t.id),n=t.patch||t;if(i&&i.kind==="wall"){let a=i.item;for(let r of["start","end","thickness","height","kind","material","rooms","confidence","estimated","uncertain","notes"])n[r]!==void 0&&(a[r]=n[r]);return{op:t.op,floorId:i.floor.id,objectId:a.id}}let o=G(e);for(let a=0;a<o.floors.length;a++){let r=o.floors[a].walls.find(s=>s.id===(t.wallId||t.id));if(r){let s=W(e.floors[a]),l={id:r.id,start:n.start||r.start,end:n.end||r.end,thickness:n.thickness??r.thickness,height:n.height??r.height,kind:n.kind??r.kind,material:n.material??r.material,rooms:r.rooms,...n.confidence!=null?{confidence:n.confidence}:{},...n.uncertain!=null?{uncertain:n.uncertain}:{},...n.notes!=null?{notes:n.notes}:{}};return s.walls.push(l),{op:t.op,floorId:s.id,objectId:l.id}}}throw new Error(`Wall "${t.wallId||t.id}" not found.`)}case"add_door":case"add_window":case"add_opening":{let i=W(j(e,t.floorId)),n=t.op==="add_door"?"door":t.op==="add_window"?"window":t.kind||"opening",o=t.id||V(e,n);if(E(e,o))throw new Error(`Opening id "${o}" already exists.`);let a={id:o,kind:n,subtype:t.subtype||(n==="door"?"single":n==="window"?"standard":"open_passage"),...t.wallId?{wallId:t.wallId}:{},...t.offset!=null?{offset:t.offset}:{},...t.width!=null?{width:t.width}:{},...t.from?{from:t.from}:{},...t.to?{to:t.to}:{},...t.sillHeight!=null?{sillHeight:t.sillHeight}:{},...t.height!=null?{height:t.height}:{},...t.swing?{swing:t.swing}:{},...t.bayDepth!=null?{bayDepth:t.bayDepth}:{},...t.material?{material:t.material}:{},...t.confidence!=null?{confidence:t.confidence}:{},...t.estimated!=null?{estimated:t.estimated}:{},...t.uncertain!=null?{uncertain:t.uncertain}:{},...t.notes?{notes:t.notes}:{}};return i.openings.push(a),{op:t.op,floorId:i.id,objectId:o}}case"update_opening":{let i=E(e,t.openingId||t.id);if(!i||i.kind!=="opening")throw new Error(`Opening "${t.openingId||t.id}" not found.`);let n=t.patch||t,o=i.item;for(let a of["kind","subtype","wallId","offset","width","from","to","sillHeight","height","swing","bayDepth","material","confidence","estimated","uncertain","notes"])n[a]!==void 0&&(o[a]=n[a]);return{op:t.op,floorId:i.floor.id,objectId:o.id}}case"add_furniture":{let i=W(j(e,t.floorId)),n=ze(t.type)||t.type,o=Ue(n),a=t.id||V(e,n||"furniture");if(E(e,a))throw new Error(`Furniture id "${a}" already exists.`);if(!Array.isArray(t.position)||t.position.length!==2)throw new Error(`add_furniture "${a}" requires position: [x, z].`);let r={id:a,type:n,...t.subtype?{subtype:t.subtype}:o?.subtypes?.[0]?{subtype:o.subtypes[0]}:{},...t.name?{name:t.name}:{},...t.roomId?{roomId:t.roomId}:{},position:[x(t.position[0]),x(t.position[1])],...t.elevation!=null?{elevation:t.elevation}:{},rotation:t.rotation??0,dimensions:{width:t.dimensions?.width??t.width??o?.dimensions.width??.8,depth:t.dimensions?.depth??t.depth??o?.dimensions.depth??.6,height:t.dimensions?.height??t.height??o?.dimensions.height??.75},...t.material?{material:t.material}:{},...t.color?{color:t.color}:{},...t.deviceAnchorId?{deviceAnchorId:t.deviceAnchorId}:{},...t.tags?{tags:t.tags}:{},...t.confidence!=null?{confidence:t.confidence}:{},...t.estimated!=null?{estimated:t.estimated}:{},...t.uncertain!=null?{uncertain:t.uncertain}:{},...t.notes?{notes:t.notes}:{}};return i.furniture.push(r),{op:t.op,floorId:i.id,objectId:a}}case"move_furniture":{let i=E(e,t.furnitureId||t.id);if(!i||i.kind!=="furniture")throw new Error(`Furniture "${t.furnitureId||t.id}" not found.`);if(Array.isArray(t.position)&&t.position.length===2)i.item.position=[x(t.position[0]),x(t.position[1])];else if(Array.isArray(t.delta)&&t.delta.length===2)i.item.position=[x(i.item.position[0]+t.delta[0]),x(i.item.position[1]+t.delta[1])];else throw new Error("move_furniture requires position [x,z] or delta [dx,dz].");return t.elevation!=null&&(i.item.elevation=t.elevation),t.roomId!==void 0&&(i.item.roomId=t.roomId),{op:t.op,floorId:i.floor.id,objectId:i.item.id,position:i.item.position}}case"resize_furniture":{let i=E(e,t.furnitureId||t.id);if(!i||i.kind!=="furniture")throw new Error(`Furniture "${t.furnitureId||t.id}" not found.`);i.item.dimensions||={};let n=t.dimensions||t;for(let o of["width","depth","height"])Number.isFinite(n[o])&&(i.item.dimensions[o]=x(n[o]));return{op:t.op,floorId:i.floor.id,objectId:i.item.id,dimensions:i.item.dimensions}}case"rotate_furniture":{let i=E(e,t.furnitureId||t.id);if(!i||i.kind!=="furniture")throw new Error(`Furniture "${t.furnitureId||t.id}" not found.`);if(Number.isFinite(t.rotation))i.item.rotation=(t.rotation%360+360)%360;else if(Number.isFinite(t.delta))i.item.rotation=(((i.item.rotation||0)+t.delta)%360+360)%360;else throw new Error("rotate_furniture requires numeric rotation or delta (degrees).");return{op:t.op,floorId:i.floor.id,objectId:i.item.id,rotation:i.item.rotation}}case"update_furniture":{let i=E(e,t.furnitureId||t.id);if(!i||i.kind!=="furniture")throw new Error(`Furniture "${t.furnitureId||t.id}" not found.`);let n=t.patch||t;for(let o of["type","subtype","name","roomId","position","elevation","rotation","dimensions","material","color","deviceAnchorId","tags","confidence","estimated","uncertain","notes"])n[o]!==void 0&&(i.item[o]=n[o]);return{op:t.op,floorId:i.floor.id,objectId:i.item.id}}case"clear_furniture":{let i=0,n=t.floorId?[j(e,t.floorId)]:e.floors;for(let o of n){let a=(o.furniture||[]).length;o.furniture=(o.furniture||[]).filter(r=>t.roomId&&r.roomId!==t.roomId?!0:t.decorativeOnly?!(qe.has(r.type)||Array.isArray(r.tags)&&r.tags.includes("decorative")):!!(Array.isArray(t.types)&&t.types.length&&!t.types.includes(r.type))),i+=a-o.furniture.length}return{op:t.op,removedCount:i}}case"add_device_anchor":{let i=W(j(e,t.floorId)),n=t.id||V(e,`${t.roomId||"dev"}_${t.kind||"light"}`);if(E(e,n))throw new Error(`DeviceAnchor id "${n}" already exists.`);let o={id:n,name:t.name||n,kind:t.kind||"light",subtype:t.subtype||(t.kind==="light"?"ceiling":"standard"),roomId:t.roomId,position:t.position,...t.elevation!=null?{elevation:t.elevation}:{},...t.rotation!=null?{rotation:t.rotation}:{},...t.length!=null?{length:t.length}:{},...t.capabilities?{capabilities:t.capabilities}:{},...t.suggestedHaEntityId?{suggestedHaEntityId:t.suggestedHaEntityId}:{},...t.notes?{notes:t.notes}:{}};return i.deviceAnchors.push(o),{op:t.op,floorId:i.id,objectId:n}}case"set_floor_material":{if(!t.material)throw new Error("set_floor_material requires material id.");let i=0,n=t.floorId?[j(e,t.floorId)]:e.floors;for(let o of n)for(let a of o.rooms||[])t.roomId&&a.id!==t.roomId||Array.isArray(t.roomTypes)&&t.roomTypes.length&&!t.roomTypes.includes(a.type)||(a.floorMaterial=t.material,i++);return{op:t.op,updatedRooms:i,material:t.material}}case"set_theme":return e.theme=t.theme,{op:t.op,theme:t.theme};case"calibrate_scale":{let i=Number(t.factor),n=t.description||"Manual scale calibration";if(!Number.isFinite(i)&&t.wallId&&Number.isFinite(t.realLengthMeters)){let a=G(e),r=null;for(let s of a.floors)if(r=s.walls.find(l=>l.id===t.wallId),r)break;if(!r||r.length<=.01)throw new Error(`Wall "${t.wallId}" not found for calibration.`);i=t.realLengthMeters/r.length,n=`Wall ${t.wallId} calibrated to ${t.realLengthMeters}m`}else!Number.isFinite(i)&&Number.isFinite(t.currentLengthMeters)&&Number.isFinite(t.realLengthMeters)&&(i=t.realLengthMeters/t.currentLengthMeters);if(!Number.isFinite(i)||i<=.05||i>20)throw new Error(`Invalid scale calibration factor: ${i}.`);let o=[0,0];for(let a of e.floors){for(let r of a.rooms||[])r.polygon=r.polygon.map(s=>F(s,i,o));for(let r of a.walls||[])r.start=F(r.start,i,o),r.end=F(r.end,i,o);for(let r of a.openings||[])Array.isArray(r.from)&&(r.from=F(r.from,i,o)),Array.isArray(r.to)&&(r.to=F(r.to,i,o)),Number.isFinite(r.offset)&&(r.offset=x(r.offset*i)),Number.isFinite(r.width)&&(r.width=x(r.width*i));for(let r of a.furniture||[])r.position=F(r.position,i,o);for(let r of a.deviceAnchors||[])r.position=F(r.position,i,o)}return e.metadata={...e.metadata||{},scaleCalibrated:!0,estimatedDimensions:!1,scaleReference:{description:n,...t.wallId?{wallId:t.wallId}:{},...Number.isFinite(t.realLengthMeters)?{measuredMeters:t.realLengthMeters}:{}}},{op:t.op,factor:x(i,5)}}case"remove_object":{let i=t.objectId||t.id,n=E(e,i);if(!n)throw new Error(`Object "${i}" not found.`);if(n.kind==="floor"){if(e.floors.length<=1)throw new Error("Cannot remove the only floor in the plan.");e.floors.splice(n.floorIndex,1)}else n.list.splice(n.index,1);return{op:t.op,removedKind:n.kind,objectId:i}}default:throw new Error(`Unsupported operation "${t.op}".`)}}function di(e,t,i={}){let{dryRun:n=!1,expectedRevision:o=null,strictValidation:a=!1}=i,r=e?.metadata?.revision??0;if(o!=null&&r!==o)return{ok:!1,error:{code:"REVISION_CONFLICT",message:`Expected revision ${o}, but current revision is ${r}.`,suggestion:"Fetch the latest plan with get_plan or get_plan_summary and retry with the updated revision."},currentRevision:r};if(!Array.isArray(t)||t.length===0)return{ok:!1,error:{code:"EMPTY_OPERATIONS",message:"operations must be a non-empty array.",suggestion:"Provide one or more modeling operations."}};let s=structuredClone(e),l=[];try{for(let h=0;h<t.length;h++)l.push(zo(s,t[h]))}catch(h){return{ok:!1,rolledBack:!0,failedOperationIndex:l.length,error:{code:"OPERATION_FAILED",message:h.message,suggestion:"Inspect the failing operation parameters and retry; no partial changes were applied."}}}let d=L(s);return a&&!d.valid?{ok:!1,rolledBack:!0,error:{code:"VALIDATION_FAILED",message:`Transaction produced ${d.errorCount} validation error(s).`,suggestion:"Fix the reported validation issues or run with strictValidation: false on a draft and call repair_plan."},validation:d}:(n||(s.metadata={...s.metadata||{},revision:r+1,updatedAt:new Date().toISOString()}),{ok:!0,dryRun:n,revision:n?r:s.metadata.revision,appliedCount:l.length,results:l,plan:s,validation:d})}function ci(e,t={}){let i=structuredClone(e),n=[],o=t.snapTolerance??.03;i.schemaVersion||(i.schemaVersion="1.0",n.push({action:"set_schema_version",detail:`Set schemaVersion to "${"1.0"}".`})),i.units||(i.units="m",n.push({action:"set_units",detail:'Set units to "m".'})),i.id||(i.id="home",n.push({action:"set_id",detail:'Assigned default home id "home".'}));let a=new Set,r=(l,d)=>{let h=typeof l.id=="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/.test(l.id)?l.id:d;if(!a.has(h)){a.add(h),l.id!==h&&(n.push({action:"fix_id",from:l.id,to:h}),l.id=h);return}let c=2;for(;a.has(`${h}_${c}`);)c++;let p=`${h}_${c}`;a.add(p),n.push({action:"deduplicate_id",from:l.id,to:p}),l.id=p};for(let l=0;l<(i.floors||[]).length;l++){let d=i.floors[l];r(d,`floor_${l+1}`),(!Number.isFinite(d.height)||d.height<1.5||d.height>10)&&(d.height=2.8,n.push({action:"fix_floor_height",objectId:d.id,detail:"Reset invalid floor height to 2.8m."})),d.rooms=Array.isArray(d.rooms)?d.rooms:[],d.walls=Array.isArray(d.walls)?d.walls:[],d.openings=Array.isArray(d.openings)?d.openings:[],d.furniture=Array.isArray(d.furniture)?d.furniture:[],d.deviceAnchors=Array.isArray(d.deviceAnchors)?d.deviceAnchors:[];let h=[],c=[],p=(m,u)=>{for(let y of u)if(Math.abs(m-y)<=o)return y;let g=x(m,3);return u.push(g),g};for(let m=0;m<d.rooms.length;m++){let u=d.rooms[m];if(r(u,`room_${m+1}`),u.name||(u.name=u.id,n.push({action:"set_room_name",objectId:u.id})),Array.isArray(u.polygon)&&u.polygon.length>=3){let g=JSON.stringify(u.polygon),v=We(u.polygon).map(([$,D])=>[p($,h),p(D,c)]),P=Ye(v);JSON.stringify(P)!==g&&(u.polygon=P,n.push({action:"normalize_polygon",objectId:u.id,detail:"Cleaned duplicate vertices, snapped micro-gaps (<=3cm), and normalized winding."}))}}for(let m=0;m<d.walls.length;m++)r(d.walls[m],`wall_${m+1}`);let f=G(i).floors[l];for(let m=0;m<d.openings.length;m++){let u=d.openings[m];r(u,`${u.kind||"opening"}_${m+1}`);let g=u.wallId?f.walls.find(y=>y.id===u.wallId):null;if(!g&&Array.isArray(u.from)&&Array.isArray(u.to)){let y=[(u.from[0]+u.to[0])/2,(u.from[1]+u.to[1])/2],v=null,P=.35;for(let $ of f.walls){let D=oe(y,$.start,$.end);D.distance<P&&(P=D.distance,v=$)}if(v){g=v;let $=oe(u.from,v.start,v.end),D=oe(u.to,v.start,v.end),Oe=Math.min($.along,D.along),_i=Math.max($.along,D.along),De=(v.end[0]-v.start[0])/v.length,Ne=(v.end[1]-v.start[1])/v.length;u.wallId=v.id,u.offset=x(Math.max(0,Oe)),u.width=x(Math.max(.4,Math.min(v.length-u.offset,_i-Oe||ne(u.from,u.to)))),u.from=[x(v.start[0]+De*u.offset),x(v.start[1]+Ne*u.offset)],u.to=[x(v.start[0]+De*(u.offset+u.width)),x(v.start[1]+Ne*(u.offset+u.width))],n.push({action:"snap_opening_to_wall",objectId:u.id,wallId:v.id})}}if(g){let y=u.sillHeight??(u.kind==="window"?.85:0),v=u.height??(u.kind==="window"?1.4:2.1);if(y+v>g.height){let P=x(Math.max(.4,g.height-y-.05));u.height=P,n.push({action:"clamp_opening_height",objectId:u.id,height:P})}if(Number.isFinite(u.offset)&&Number.isFinite(u.width)&&u.offset+u.width>g.length){u.offset=x(Math.max(0,Math.min(u.offset,g.length-.4))),u.width=x(Math.max(.4,Math.min(u.width,g.length-u.offset)));let P=(g.end[0]-g.start[0])/g.length,$=(g.end[1]-g.start[1])/g.length;u.from=[x(g.start[0]+P*u.offset),x(g.start[1]+$*u.offset)],u.to=[x(g.start[0]+P*(u.offset+u.width)),x(g.start[1]+$*(u.offset+u.width))],n.push({action:"clamp_opening_width",objectId:u.id,offset:u.offset,width:u.width})}}}let b=new Map(d.rooms.map(m=>[m.id,m]));for(let m=0;m<d.furniture.length;m++){let u=d.furniture[m];if(r(u,`furn_${m+1}`),!Array.isArray(u.position))continue;let g=u.roomId?b.get(u.roomId):null;if(g||(g=d.rooms.find(y=>be(u.position,y.polygon,!0,.05)),g&&(u.roomId=g.id,n.push({action:"assign_furniture_room",objectId:u.id,roomId:g.id}))),!g&&d.rooms.length&&(g=d.rooms.reduce((y,v)=>ne(u.position,_e(v.polygon))<ne(u.position,_e(y.polygon))?v:y),u.roomId=g.id,n.push({action:"assign_nearest_room",objectId:u.id,roomId:g.id})),g&&!be(u.position,g.polygon,!0,.05)){let y=Ve(u.position,g.polygon,.25);n.push({action:"nudge_furniture_inside",objectId:u.id,from:u.position,to:y}),u.position=y}}for(let m=0;m<d.deviceAnchors.length;m++)r(d.deviceAnchors[m],`anchor_${m+1}`)}let s=L(i);return{plan:i,repairs:n,repairCount:n.length,validation:s}}var hi=50,pe=class{constructor(t,{onChange:i=()=>{}}={}){this.plan=structuredClone(t),this.undoStack=[],this.redoStack=[],this.selected=null,this.onChange=i,this.validation=L(this.plan)}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}setPlan(t,{resetHistory:i=!0,keepCamera:n=!1}={}){this.plan=structuredClone(t),i&&(this.undoStack=[],this.redoStack=[]),this.selected=null,this.validation=L(this.plan),this._emit("load",n)}select(t){this.selected=t?{kind:t.kind,id:t.id}:null,this._emit("select")}dispatch(t){let i=Array.isArray(t)?t:[t],n=di(this.plan,i,{strictValidation:!1});return n.ok&&(this.undoStack.push(structuredClone(this.plan)),this.undoStack.length>hi&&this.undoStack.shift(),this.redoStack=[],this.plan=n.plan,this.validation=n.validation,this._emit("mutate")),n}renameRoom(t,i){return this.dispatch({op:"update_room",roomId:t,name:i})}setRoomMaterial(t,i){return this.dispatch({op:"set_floor_material",roomId:t,material:i})}setAllFloorMaterial(t){return this.dispatch({op:"set_floor_material",material:t})}moveFurniture(t,i){return this.dispatch({op:"move_furniture",furnitureId:t,position:i})}resizeFurniture(t,i){return this.dispatch({op:"resize_furniture",furnitureId:t,dimensions:i})}rotateFurniture(t,{rotation:i,delta:n}){return this.dispatch({op:"rotate_furniture",furnitureId:t,...i!=null?{rotation:i}:{delta:n}})}deleteSelected(){return this.selected?this.dispatch({op:"remove_object",objectId:this.selected.id}):{ok:!1,error:{code:"NO_SELECTION",message:"Nothing selected."}}}calibrateScale({wallId:t,realLengthMeters:i,factor:n}){return this.dispatch({op:"calibrate_scale",wallId:t,realLengthMeters:i,factor:n})}repair(){let t=structuredClone(this.plan),i=ci(this.plan);return i.repairCount>0&&(this.undoStack.push(t),this.undoStack.length>hi&&this.undoStack.shift(),this.redoStack=[],this.plan=i.plan,this.validation=i.validation,this._emit("mutate")),i}undo(){return this.undoStack.length?(this.redoStack.push(structuredClone(this.plan)),this.plan=this.undoStack.pop(),this.validation=L(this.plan),this._emit("undo"),!0):!1}redo(){return this.redoStack.length?(this.undoStack.push(structuredClone(this.plan)),this.plan=this.redoStack.pop(),this.validation=L(this.plan),this._emit("redo"),!0):!1}findSelectedObject(){if(!this.selected)return null;for(let t of this.plan.floors||[])if(this.selected.kind==="room"){let i=(t.rooms||[]).find(n=>n.id===this.selected.id);if(i)return{kind:"room",floorId:t.id,object:i}}else if(this.selected.kind==="furniture"){let i=(t.furniture||[]).find(n=>n.id===this.selected.id);if(i)return{kind:"furniture",floorId:t.id,object:i}}return null}_emit(t,i=!1){this.selected&&!this.findSelectedObject()&&(this.selected=null),this.onChange({reason:t,keepCamera:i,plan:this.plan,selected:this.selected,validation:this.validation,canUndo:this.canUndo,canRedo:this.canRedo})}};function ui(e,t,i){let n={};for(let h of["fx","fz","fw","fd","fh","frot"]){let c=i.querySelector("#"+h),p=c.valueAsNumber;if(!Number.isFinite(p)||["fw","fd","fh"].includes(h)&&p<=0){c.focus(),c.setCustomValidity("\u8BF7\u8F93\u5165\u6709\u6548\u6570\u503C\uFF0C\u5C3A\u5BF8\u987B\u5927\u4E8E 0 / Enter a number and use positive dimensions."),c.reportValidity(),c.setCustomValidity("");return}n[h]=p}let{fx:o,fz:a,fw:r,fd:s,fh:l,frot:d}=n;return e.dispatch([{op:"move_furniture",furnitureId:t,position:[o,a]},{op:"resize_furniture",furnitureId:t,dimensions:{width:r,depth:s,height:l}},{op:"rotate_furniture",furnitureId:t,rotation:d}])}var pi={schemaVersion:"1.0",id:"apt_50m2",name:"50\u33A1 \u4E00\u5BA4\u4E00\u5385 \xB7 Nordic 1BR Apartment",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:0},theme:"natural",camera:{azimuth:32,elevation:48,mode:"isometric"},floors:[{id:"floor_1",name:"\u4E00\u5C42",levelIndex:0,height:2.8,interiorWallHeight:2.4,rooms:[{id:"living_room",name:"\u5BA2\u5385",type:"living_room",polygon:[[0,0],[4.6,0],[4.6,4.8],[0,4.8]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Living Room","\u8D77\u5C45\u5BA4"]},{id:"balcony",name:"\u5357\u9633\u53F0",type:"balcony",polygon:[[0,4.8],[4.6,4.8],[4.6,6],[0,6]],floorMaterial:"decking",wallMaterial:"warm_white",aliases:["Balcony"]},{id:"master_bedroom",name:"\u4E3B\u5367",type:"master_bedroom",polygon:[[4.6,0],[8.4,0],[8.4,3.4],[4.6,3.4]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Master Bedroom","\u5367\u5BA4"]},{id:"kitchen",name:"\u53A8\u623F",type:"kitchen",polygon:[[4.6,3.4],[6.6,3.4],[6.6,6],[4.6,6]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Kitchen"]},{id:"bathroom",name:"\u536B\u751F\u95F4",type:"bathroom",polygon:[[6.6,3.4],[8.4,3.4],[8.4,6],[6.6,6]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Bathroom"]}],walls:[],openings:[{id:"door_entry",kind:"door",subtype:"single",from:[.7,0],to:[1.65,0],height:2.15,swing:"inward_right"},{id:"door_bedroom",kind:"door",subtype:"single",from:[4.6,2.2],to:[4.6,3.05],height:2.1,swing:"inward_left"},{id:"door_kitchen",kind:"door",subtype:"sliding",from:[4.6,3.65],to:[4.6,4.65],height:2.15},{id:"door_bathroom",kind:"door",subtype:"single",from:[6.6,3.7],to:[6.6,4.45],height:2.1,swing:"inward_right"},{id:"door_balcony",kind:"door",subtype:"balcony_sliding",from:[.8,4.8],to:[3.8,4.8],sillHeight:0,height:2.35},{id:"win_living_west",kind:"window",subtype:"standard",from:[0,1.4],to:[0,3.4],sillHeight:.85,height:1.45},{id:"win_bedroom_bay",kind:"window",subtype:"bay",from:[5.5,0],to:[7.5,0],sillHeight:.5,height:1.75,bayDepth:.5},{id:"win_bath_east",kind:"window",subtype:"fixed",from:[8.4,4.3],to:[8.4,5.1],sillHeight:1.35,height:.85}],furniture:[{id:"living_rug",type:"rug",roomId:"living_room",position:[2.2,3],rotation:0,dimensions:{width:2.5,depth:1.7,height:.018}},{id:"living_sofa",type:"sofa",roomId:"living_room",position:[.95,3],rotation:90,dimensions:{width:2.2,depth:.92,height:.82}},{id:"living_coffee_table",type:"coffee_table",subtype:"round",roomId:"living_room",position:[2.25,3],rotation:0,dimensions:{width:.88,depth:.88,height:.36}},{id:"living_tv_stand",type:"tv_stand",roomId:"living_room",position:[4.22,3],rotation:-90,dimensions:{width:1.85,depth:.42,height:.46}},{id:"living_tv",type:"tv",subtype:"wall_mounted",roomId:"living_room",position:[4.46,3],elevation:.95,rotation:-90,dimensions:{width:1.35,depth:.06,height:.78}},{id:"living_lamp",type:"floor_lamp",roomId:"living_room",position:[.55,1.55],rotation:0},{id:"living_dining",type:"dining_table",roomId:"living_room",position:[2.9,1],rotation:0,dimensions:{width:1.3,depth:.8,height:.75}},{id:"living_chair_1",type:"dining_chair",roomId:"living_room",position:[2.6,.45],rotation:0},{id:"living_chair_2",type:"dining_chair",roomId:"living_room",position:[3.2,1.55],rotation:180},{id:"living_ac",type:"air_conditioner",subtype:"wall_split",roomId:"living_room",position:[2.5,.16],elevation:2.2,rotation:0},{id:"balcony_washer",type:"washing_machine",roomId:"balcony",position:[4.15,5.4],rotation:-90},{id:"balcony_vacuum",type:"robot_vacuum",roomId:"balcony",position:[.48,5.4],rotation:90},{id:"bed_main",type:"double_bed",roomId:"master_bedroom",position:[6.5,1.65],rotation:0,dimensions:{width:1.65,depth:2.08,height:1}},{id:"bed_ns_l",type:"nightstand",roomId:"master_bedroom",position:[5.32,.85],rotation:0},{id:"bed_ns_r",type:"nightstand",roomId:"master_bedroom",position:[7.68,.85],rotation:0},{id:"bed_wardrobe",type:"wardrobe",roomId:"master_bedroom",position:[7.95,2.3],rotation:-90,dimensions:{width:1.8,depth:.58,height:2.25}},{id:"kitchen_cab",type:"kitchen_cabinet",subtype:"with_upper",roomId:"kitchen",position:[6.18,4.7],rotation:-90,dimensions:{width:2,depth:.6,height:.88}},{id:"kitchen_fridge",type:"fridge",roomId:"kitchen",position:[5.1,5.52],rotation:180,dimensions:{width:.68,depth:.66,height:1.88}},{id:"bath_vanity",type:"vanity",roomId:"bathroom",position:[7.45,3.72],rotation:0,dimensions:{width:.92,depth:.48,height:.84}},{id:"bath_toilet",type:"toilet",roomId:"bathroom",position:[7.96,4.65],rotation:-90},{id:"bath_shower",type:"shower",roomId:"bathroom",position:[7.82,5.42],rotation:180,dimensions:{width:.92,depth:.92,height:2.02}}],deviceAnchors:[{id:"living.ceiling",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[2.3,2.5],elevation:2.25,capabilities:["brightness","temp"]},{id:"bedroom.ceiling",name:"\u4E3B\u5367\u5438\u9876\u706F",kind:"light",subtype:"ceiling",roomId:"master_bedroom",position:[6.5,1.7],elevation:2.65,capabilities:["brightness","temp"]},{id:"kitchen.ceiling",name:"\u53A8\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"kitchen",position:[5.6,4.7],elevation:2.65,capabilities:["brightness"]},{id:"bath.ceiling",name:"\u536B\u751F\u95F4\u706F",kind:"light",subtype:"ceiling",roomId:"bathroom",position:[7.5,4.7],elevation:2.65,capabilities:["brightness"]}]}],metadata:{source:"fictional_benchmark_50m2",scaleCalibrated:!0,estimatedDimensions:!1,confidence:.98,uncertainItems:[],assumptions:["Fictional 50.4 m\xB2 Nordic minimalist 1-bedroom benchmark apartment."],revision:1}};var fe={schemaVersion:"1.0",id:"apt_100m2",name:"100\u33A1 \u4E09\u5BA4\u4E24\u5385 \xB7 Minimalist 3BR Residence",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:0},theme:"natural",camera:{azimuth:30,elevation:48,mode:"isometric"},floors:[{id:"floor_1",name:"\u4E00\u5C42",levelIndex:0,height:2.8,interiorWallHeight:2.45,rooms:[{id:"entryway",name:"\u7384\u5173",type:"entryway",polygon:[[0,0],[2,0],[2,2.2],[0,2.2]],floorMaterial:"stone",wallMaterial:"warm_white",aliases:["Entryway","\u5165\u6237"]},{id:"kitchen",name:"\u53A8\u623F",type:"kitchen",polygon:[[2,0],[4.8,0],[4.8,2.2],[2,2.2]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Kitchen"]},{id:"dining_room",name:"\u9910\u5385",type:"dining_room",polygon:[[4.8,0],[8.2,0],[8.2,3],[4.8,3]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Dining Room"]},{id:"study",name:"\u4E66\u623F",type:"study",polygon:[[8.2,0],[11,0],[11,3],[8.2,3]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Study","Office"]},{id:"guest_bath",name:"\u5BA2\u536B",type:"bathroom",polygon:[[11,0],[12.5,0],[12.5,3],[11,3]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Guest Bathroom"]},{id:"living_room",name:"\u5BA2\u5385",type:"living_room",polygon:[[0,2.2],[4.8,2.2],[4.8,6.6],[0,6.6]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Living Room"]},{id:"hallway",name:"\u8FC7\u9053",type:"hallway",polygon:[[4.8,3],[8.2,3],[8.2,4.2],[4.8,4.2]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Hallway"]},{id:"second_bedroom",name:"\u6B21\u5367",type:"bedroom",polygon:[[4.8,4.2],[8.2,4.2],[8.2,8],[4.8,8]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Second Bedroom","Guest Bedroom"]},{id:"master_bedroom",name:"\u4E3B\u5367",type:"master_bedroom",polygon:[[8.2,3],[12.5,3],[12.5,6.4],[8.2,6.4]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Master Bedroom","\u4E3B\u4EBA\u623F"]},{id:"master_bath",name:"\u4E3B\u536B",type:"bathroom",polygon:[[8.2,6.4],[12.5,6.4],[12.5,8],[8.2,8]],floorMaterial:"marble",wallMaterial:"ceramic_tile",aliases:["Master Bathroom"]},{id:"balcony",name:"\u5357\u9633\u53F0",type:"balcony",polygon:[[0,6.6],[4.8,6.6],[4.8,8],[0,8]],floorMaterial:"decking",wallMaterial:"warm_white",aliases:["Balcony"]}],walls:[],openings:[{id:"door_entry",kind:"door",subtype:"single",from:[.55,0],to:[1.5,0],height:2.15,swing:"inward_right"},{id:"open_entry_living",kind:"opening",subtype:"open_passage",from:[.35,2.2],to:[1.75,2.2],height:2.35},{id:"door_kitchen",kind:"door",subtype:"sliding",from:[4.8,.5],to:[4.8,1.8],height:2.15},{id:"open_living_dining",kind:"opening",subtype:"open_passage",from:[4.8,2.25],to:[4.8,2.95],height:2.35},{id:"open_living_hall",kind:"opening",subtype:"open_passage",from:[4.8,3.1],to:[4.8,4.1],height:2.35},{id:"open_dining_hall",kind:"opening",subtype:"open_passage",from:[5.4,3],to:[7.6,3],height:2.35},{id:"door_study",kind:"door",subtype:"single",from:[8.2,1.9],to:[8.2,2.75],height:2.1,swing:"inward_left"},{id:"door_guest_bath",kind:"door",subtype:"single",from:[11,2],to:[11,2.75],height:2.1,swing:"inward_right"},{id:"door_second_bed",kind:"door",subtype:"single",from:[6,4.2],to:[6.85,4.2],height:2.1,swing:"inward_left"},{id:"door_master_bed",kind:"door",subtype:"single",from:[8.2,3.15],to:[8.2,4.05],height:2.1,swing:"inward_right"},{id:"door_master_bath",kind:"door",subtype:"single",from:[9,6.4],to:[9.8,6.4],height:2.1,swing:"inward_left"},{id:"door_balcony",kind:"door",subtype:"balcony_sliding",from:[.7,6.6],to:[4.1,6.6],sillHeight:0,height:2.35},{id:"win_kitchen",kind:"window",subtype:"standard",from:[2.7,0],to:[4.1,0],sillHeight:.95,height:1.25},{id:"win_study",kind:"window",subtype:"standard",from:[8.9,0],to:[10.4,0],sillHeight:.85,height:1.45},{id:"win_second_bed",kind:"window",subtype:"standard",from:[5.6,8],to:[7.5,8],sillHeight:.8,height:1.5},{id:"win_master_bay",kind:"window",subtype:"bay",from:[12.5,3.8],to:[12.5,5.7],sillHeight:.5,height:1.75,bayDepth:.52},{id:"win_living_west",kind:"window",subtype:"floor_to_ceiling",from:[0,3.4],to:[0,5.6],sillHeight:.15,height:2.3}],furniture:[{id:"entry_cabinet",type:"storage_cabinet",subtype:"shoe_cabinet",roomId:"entryway",position:[.3,1.15],rotation:90,dimensions:{width:1.2,depth:.4,height:2.1}},{id:"kitchen_base",type:"kitchen_cabinet",subtype:"with_upper",roomId:"kitchen",position:[3.4,.38],rotation:0,dimensions:{width:2.4,depth:.6,height:.88}},{id:"kitchen_stove",type:"stove",roomId:"kitchen",position:[2.6,1.82],rotation:180,dimensions:{width:.78,depth:.56,height:.88}},{id:"kitchen_fridge",type:"fridge",roomId:"kitchen",position:[4.3,1.78],rotation:180,dimensions:{width:.72,depth:.68,height:1.92}},{id:"dining_set_1",type:"dining_set",subtype:"6_seat",roomId:"dining_room",position:[6.5,1.45],rotation:0,dimensions:{width:1.75,depth:1.65,height:.82}},{id:"dining_sideboard",type:"sideboard",roomId:"dining_room",position:[6.5,.3],rotation:0,dimensions:{width:1.5,depth:.42,height:.8}},{id:"study_desk",type:"desk",roomId:"study",position:[9.6,.65],rotation:0,dimensions:{width:1.5,depth:.68,height:.75}},{id:"study_chair",type:"chair",roomId:"study",position:[9.6,1.25],rotation:180},{id:"study_bookshelf",type:"bookshelf",roomId:"study",position:[10.7,1.8],rotation:-90,dimensions:{width:1.4,depth:.34,height:1.95}},{id:"gbath_vanity",type:"vanity",roomId:"guest_bath",position:[11.75,.35],rotation:0,dimensions:{width:.9,depth:.46,height:.84}},{id:"gbath_toilet",type:"toilet",roomId:"guest_bath",position:[12.05,1.45],rotation:-90},{id:"gbath_shower",type:"shower",roomId:"guest_bath",position:[11.9,2.42],rotation:180,dimensions:{width:.9,depth:.9,height:2.02}},{id:"living_rug",type:"rug",roomId:"living_room",position:[2.4,4.6],rotation:0,dimensions:{width:2.8,depth:2,height:.018}},{id:"living_sofa",type:"sofa",subtype:"l_shaped",roomId:"living_room",position:[.95,4.65],rotation:90,dimensions:{width:2.6,depth:.95,height:.82}},{id:"living_coffee",type:"coffee_table",roomId:"living_room",position:[2.45,4.65],rotation:90,dimensions:{width:1.2,depth:.65,height:.38}},{id:"living_tv_stand",type:"tv_stand",roomId:"living_room",position:[4.4,5.1],rotation:-90,dimensions:{width:2.1,depth:.44,height:.46}},{id:"living_tv",type:"tv",subtype:"wall_mounted",roomId:"living_room",position:[4.66,5.1],elevation:.95,rotation:-90,dimensions:{width:1.5,depth:.07,height:.86}},{id:"living_lamp",type:"floor_lamp",roomId:"living_room",position:[.55,2.95],rotation:0},{id:"second_bed",type:"single_bed",roomId:"second_bedroom",position:[6.5,6.45],rotation:180,dimensions:{width:1.35,depth:2.05,height:.96}},{id:"second_ns",type:"nightstand",roomId:"second_bedroom",position:[7.55,7.25],rotation:180},{id:"second_wardrobe",type:"wardrobe",roomId:"second_bedroom",position:[5.22,6.1],rotation:90,dimensions:{width:1.8,depth:.58,height:2.25}},{id:"master_bed",type:"double_bed",roomId:"master_bedroom",position:[10.5,4.75],rotation:-90,dimensions:{width:1.85,depth:2.15,height:1.02}},{id:"master_ns_1",type:"nightstand",roomId:"master_bedroom",position:[11.35,3.45],rotation:-90},{id:"master_ns_2",type:"nightstand",roomId:"master_bedroom",position:[11.35,6],rotation:-90},{id:"master_wardrobe",type:"wardrobe",roomId:"master_bedroom",position:[9.65,3.38],rotation:0,dimensions:{width:2.2,depth:.6,height:2.28}},{id:"master_ac",type:"air_conditioner",subtype:"wall_split",roomId:"master_bedroom",position:[8.42,5.1],elevation:2.2,rotation:90},{id:"mbath_vanity",type:"vanity",subtype:"double",roomId:"master_bath",position:[10.65,6.72],rotation:0,dimensions:{width:1.3,depth:.48,height:.85}},{id:"mbath_toilet",type:"toilet",roomId:"master_bath",position:[8.75,7.55],rotation:180},{id:"mbath_tub",type:"bathtub",roomId:"master_bath",position:[11.4,7.52],rotation:0,dimensions:{width:1.65,depth:.76,height:.58}},{id:"balcony_washer",type:"washing_machine",roomId:"balcony",position:[.45,7.3],rotation:90},{id:"balcony_dryer",type:"dryer",roomId:"balcony",position:[4.35,7.3],rotation:-90}],deviceAnchors:[{id:"living.ceiling",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[2.4,4.6],elevation:2.25,capabilities:["brightness","temp"]},{id:"dining.pendant",name:"\u9910\u5385\u540A\u706F",kind:"light",subtype:"pendant",roomId:"dining_room",position:[6.5,1.45],elevation:2.1,capabilities:["brightness","temp"]},{id:"master.ceiling",name:"\u4E3B\u5367\u5438\u9876\u706F",kind:"light",subtype:"ceiling",roomId:"master_bedroom",position:[10.3,4.7],elevation:2.65,capabilities:["brightness","temp"]},{id:"study.ceiling",name:"\u4E66\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"study",position:[9.6,1.5],elevation:2.65,capabilities:["brightness"]},{id:"second.ceiling",name:"\u6B21\u5367\u706F",kind:"light",subtype:"ceiling",roomId:"second_bedroom",position:[6.5,6.1],elevation:2.65,capabilities:["brightness"]},{id:"kitchen.ceiling",name:"\u53A8\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"kitchen",position:[3.4,1.1],elevation:2.65,capabilities:["brightness"]}]}],metadata:{source:"fictional_benchmark_100m2",scaleCalibrated:!0,estimatedDimensions:!1,confidence:.98,uncertainItems:[],assumptions:["Fictional 100.0 m\xB2 3-bedroom 2-living-area benchmark residence."],revision:1}};var fi={schemaVersion:"1.0",id:"apt_160m2",name:"160\u33A1 \u4E0D\u89C4\u5219\u5927\u5E73\u5C42 \xB7 Irregular Luxury Residence",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:0},theme:"natural",camera:{azimuth:34,elevation:46,mode:"isometric"},floors:[{id:"floor_1",name:"\u4E00\u5C42",levelIndex:0,height:3,interiorWallHeight:2.6,rooms:[{id:"entryway",name:"\u5165\u6237\u7384\u5173",type:"entryway",polygon:[[0,0],[3,0],[3,2.4],[0,2.4]],floorMaterial:"stone",wallMaterial:"warm_white"},{id:"open_kitchen",name:"\u5F00\u653E\u5F0F\u53A8\u623F",type:"open_kitchen",polygon:[[3,0],[7.4,0],[7.4,3.2],[3,3.2]],floorMaterial:"terrazzo",wallMaterial:"warm_white",openSides:[2]},{id:"laundry",name:"\u5BB6\u653F\u95F4",type:"laundry",polygon:[[7.4,0],[9.8,0],[9.8,3.2],[7.4,3.2]],floorMaterial:"tile",wallMaterial:"warm_white"},{id:"kids_room",name:"\u513F\u7AE5\u623F",type:"kids_room",polygon:[[9.8,0],[13.6,0],[13.6,4.2],[9.8,4.2]],floorMaterial:"pale_ash",wallMaterial:"warm_white"},{id:"guest_bath",name:"\u5BA2\u536B",type:"bathroom",polygon:[[13.6,0],[16,0],[16,4.2],[13.6,4.2]],floorMaterial:"tile",wallMaterial:"ceramic_tile"},{id:"living_room",name:"L\u578B\u5BA2\u9910\u5385",type:"living_room",polygon:[[0,2.4],[3,2.4],[3,3.2],[9.8,3.2],[9.8,6.2],[7.4,6.2],[7.4,8.2],[0,8.2]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Living Room","\u5927\u5BA2\u5385"]},{id:"sunroom_study",name:"\u659C\u89D2\u9633\u5149\u4E66\u623F",type:"study",polygon:[[0,8.2],[3.8,8.2],[3.8,10.8],[1.4,10.8],[0,9.4]],floorMaterial:"oak",wallMaterial:"warm_white",notes:"Features a 45-degree non-orthogonal south-west chamfer window wall."},{id:"balcony",name:"\u89C2\u666F\u5927\u9633\u53F0",type:"balcony",polygon:[[3.8,8.2],[11.2,8.2],[11.2,10.2],[3.8,10.2]],floorMaterial:"decking",wallMaterial:"warm_white"},{id:"guest_bedroom",name:"\u6B21\u5367",type:"bedroom",polygon:[[7.4,6.2],[11.2,6.2],[11.2,8.2],[7.4,8.2]],floorMaterial:"light_oak",wallMaterial:"warm_white"},{id:"master_bedroom",name:"\u4E3B\u5367\u5957\u95F4",type:"master_bedroom",polygon:[[9.8,4.2],[16,4.2],[16,7.6],[11.2,7.6],[11.2,6.2],[9.8,6.2]],floorMaterial:"walnut",wallMaterial:"warm_white"},{id:"cloakroom",name:"\u8863\u5E3D\u95F4",type:"cloakroom",polygon:[[11.2,7.6],[13.4,7.6],[13.4,10.2],[11.2,10.2]],floorMaterial:"walnut",wallMaterial:"warm_white"},{id:"master_bath",name:"\u4E3B\u536B",type:"bathroom",polygon:[[13.4,7.6],[16,7.6],[16,10.2],[13.4,10.2]],floorMaterial:"marble",wallMaterial:"ceramic_tile"}],walls:[{id:"wall_entry_screen",start:[2.2,2.4],end:[2.2,4.1],thickness:.12,height:2.4,kind:"partition",material:"oak_slat",notes:"Freestanding oak slat privacy partition between entryway and living zone."}],openings:[{id:"door_entry",kind:"door",subtype:"double",from:[.8,0],to:[2.2,0],height:2.25},{id:"open_entry",kind:"opening",subtype:"open_passage",from:[.4,2.4],to:[2,2.4],height:2.5},{id:"door_laundry",kind:"door",subtype:"sliding",from:[8.1,3.2],to:[9.1,3.2],height:2.15},{id:"door_kids",kind:"door",subtype:"single",from:[9.8,3.28],to:[9.8,4.12],height:2.15,swing:"inward_left"},{id:"door_gbath",kind:"door",subtype:"single",from:[13.6,2.9],to:[13.6,3.7],height:2.15,swing:"inward_right"},{id:"door_sunroom",kind:"door",subtype:"french",from:[1.1,8.2],to:[2.7,8.2],height:2.35},{id:"door_balcony",kind:"door",subtype:"balcony_sliding",from:[4.1,8.2],to:[7.1,8.2],sillHeight:0,height:2.5},{id:"door_guest_bed",kind:"door",subtype:"single",from:[8.2,6.2],to:[9.05,6.2],height:2.15,swing:"inward_left"},{id:"door_master",kind:"door",subtype:"single",from:[9.8,4.55],to:[9.8,5.45],height:2.2,swing:"inward_right"},{id:"open_cloak",kind:"opening",subtype:"open_passage",from:[11.8,7.6],to:[12.9,7.6],height:2.4},{id:"door_mbath",kind:"door",subtype:"sliding",from:[14.1,7.6],to:[15.1,7.6],height:2.2},{id:"win_kitchen",kind:"window",subtype:"standard",from:[4.2,0],to:[6.4,0],sillHeight:.95,height:1.35},{id:"win_kids",kind:"window",subtype:"bay",from:[10.8,0],to:[12.7,0],sillHeight:.5,height:1.8,bayDepth:.55},{id:"win_living_west",kind:"window",subtype:"floor_to_ceiling",from:[0,4],to:[0,7.2],sillHeight:.12,height:2.55},{id:"win_sunroom_angled",kind:"window",subtype:"floor_to_ceiling",from:[.2,9.6],to:[1.2,10.6],sillHeight:.2,height:2.4},{id:"win_master_east",kind:"window",subtype:"floor_to_ceiling",from:[16,4.6],to:[16,7],sillHeight:.15,height:2.5}],furniture:[{id:"entry_shoe",type:"storage_cabinet",subtype:"shoe_cabinet",roomId:"entryway",position:[.32,1.2],rotation:90,dimensions:{width:1.6,depth:.42,height:2.2}},{id:"k_cab",type:"kitchen_cabinet",subtype:"with_upper",roomId:"open_kitchen",position:[5.2,.36],rotation:0,dimensions:{width:3.6,depth:.62,height:.88}},{id:"k_island",type:"kitchen_cabinet",subtype:"island",roomId:"open_kitchen",position:[5.2,2.25],rotation:0,dimensions:{width:2.4,depth:.85,height:.9}},{id:"k_fridge",type:"fridge",subtype:"double_door",roomId:"open_kitchen",position:[3.45,.45],rotation:0,dimensions:{width:.88,depth:.72,height:1.95}},{id:"k_dishwasher",type:"dishwasher",roomId:"open_kitchen",position:[6.95,1.4],rotation:-90},{id:"laundry_washer",type:"washing_machine",roomId:"laundry",position:[8.1,.42],rotation:0},{id:"laundry_dryer",type:"dryer",roomId:"laundry",position:[8.85,.42],rotation:0},{id:"laundry_vac",type:"robot_vacuum",roomId:"laundry",position:[9.45,2.75],rotation:-90},{id:"dining_table_main",type:"dining_set",subtype:"6_seat",roomId:"living_room",position:[7.2,4.6],rotation:0,dimensions:{width:2,depth:1.75,height:.82}},{id:"living_rug",type:"rug",roomId:"living_room",position:[3.5,5.75],rotation:0,dimensions:{width:3.4,depth:2.4,height:.018}},{id:"living_sofa",type:"sofa",subtype:"l_shaped",roomId:"living_room",position:[1.4,5.75],rotation:90,dimensions:{width:3,depth:1,height:.84}},{id:"living_armchair",type:"armchair",roomId:"living_room",position:[3.6,3.95],rotation:0},{id:"living_coffee",type:"coffee_table",roomId:"living_room",position:[3.4,5.8],rotation:90,dimensions:{width:1.35,depth:.75,height:.36}},{id:"living_tv_stand",type:"tv_stand",roomId:"living_room",position:[6.95,6.2],rotation:-90,dimensions:{width:2.4,depth:.45,height:.46}},{id:"living_tv",type:"tv",subtype:"wall_mounted",roomId:"living_room",position:[7.24,6.2],elevation:1,rotation:-90,dimensions:{width:1.65,depth:.07,height:.94}},{id:"living_lamp",type:"floor_lamp",roomId:"living_room",position:[.7,3.85],rotation:0},{id:"sun_desk",type:"desk",roomId:"sunroom_study",position:[2.2,9.55],rotation:-45,dimensions:{width:1.5,depth:.7,height:.75}},{id:"sun_chair",type:"chair",roomId:"sunroom_study",position:[2.75,9.05],rotation:135},{id:"sun_shelf",type:"bookshelf",roomId:"sunroom_study",position:[3.48,9.45],rotation:-90,dimensions:{width:1.6,depth:.34,height:2}},{id:"kids_bed",type:"single_bed",roomId:"kids_room",position:[11.6,1.5],rotation:0,dimensions:{width:1.25,depth:2,height:.95}},{id:"kids_desk",type:"desk",roomId:"kids_room",position:[12.95,2.55],rotation:-90,dimensions:{width:1.2,depth:.6,height:.74}},{id:"kids_wardrobe",type:"wardrobe",roomId:"kids_room",position:[10.18,1.35],rotation:90,dimensions:{width:1.5,depth:.56,height:2.2}},{id:"gbath_vanity",type:"vanity",roomId:"guest_bath",position:[14.8,.36],rotation:0,dimensions:{width:1.1,depth:.48,height:.85}},{id:"gbath_toilet",type:"toilet",roomId:"guest_bath",position:[15.5,1.65],rotation:-90},{id:"gbath_shower",type:"shower",roomId:"guest_bath",position:[15.35,3.1],rotation:180,dimensions:{width:1,depth:1,height:2.05}},{id:"guest_bed",type:"single_bed",roomId:"guest_bedroom",position:[9.6,7.2],rotation:-90,dimensions:{width:1.35,depth:2,height:.96}},{id:"master_bed",type:"double_bed",subtype:"king",roomId:"master_bedroom",position:[13.5,5.55],rotation:0,dimensions:{width:2,depth:2.18,height:1.05}},{id:"master_ns_l",type:"nightstand",roomId:"master_bedroom",position:[12.15,4.72],rotation:0},{id:"master_ns_r",type:"nightstand",roomId:"master_bedroom",position:[14.85,4.72],rotation:0},{id:"master_dresser",type:"dresser",roomId:"master_bedroom",position:[10.45,5.1],rotation:90,dimensions:{width:1.3,depth:.45,height:.82}},{id:"master_ac",type:"air_conditioner",subtype:"wall_split",roomId:"master_bedroom",position:[13.5,4.38],elevation:2.35,rotation:0},{id:"cloak_w1",type:"wardrobe",roomId:"cloakroom",position:[11.55,8.95],rotation:90,dimensions:{width:2.1,depth:.56,height:2.4}},{id:"cloak_w2",type:"wardrobe",roomId:"cloakroom",position:[13.05,8.95],rotation:-90,dimensions:{width:2.1,depth:.56,height:2.4}},{id:"mbath_vanity",type:"vanity",subtype:"double",roomId:"master_bath",position:[13.78,8.95],rotation:90,dimensions:{width:1.5,depth:.5,height:.85}},{id:"mbath_tub",type:"bathtub",roomId:"master_bath",position:[15.35,8.95],rotation:-90,dimensions:{width:1.7,depth:.8,height:.58}},{id:"mbath_toilet",type:"toilet",roomId:"master_bath",position:[14.7,9.78],rotation:180}],deviceAnchors:[{id:"living.main",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[3.5,5.75],elevation:2.35,capabilities:["brightness","temp"]},{id:"dining.pendant",name:"\u9910\u684C\u540A\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[7.2,4.6],elevation:2.2,capabilities:["brightness","temp"]},{id:"kitchen.spots",name:"\u53A8\u623F\u5C04\u706F",kind:"light",subtype:"spots",roomId:"open_kitchen",position:[5.2,1.6],elevation:2.85,capabilities:["brightness"]},{id:"master.ceiling",name:"\u4E3B\u5367\u4E3B\u706F",kind:"light",subtype:"ceiling",roomId:"master_bedroom",position:[13.5,5.6],elevation:2.85,capabilities:["brightness","temp"]},{id:"sunroom.pendant",name:"\u4E66\u623F\u540A\u706F",kind:"light",subtype:"pendant",roomId:"sunroom_study",position:[2.1,9.4],elevation:2.35,capabilities:["brightness","temp"]},{id:"kids.ceiling",name:"\u513F\u7AE5\u623F\u5438\u9876\u706F",kind:"light",subtype:"ceiling",roomId:"kids_room",position:[11.7,1.9],elevation:2.85,capabilities:["brightness"]}]}],metadata:{source:"fictional_benchmark_160m2",scaleCalibrated:!0,estimatedDimensions:!1,confidence:.97,uncertainItems:[{objectId:"wall_entry_screen",path:"$.floors[0].walls[0]",message:"\u7384\u5173\u9694\u65AD\u9AD8\u5EA6\u6309 2.4m \u4F30\u7B97\uFF0C\u53EF\u6309\u5B9E\u9645\u5B9A\u5236\u9AD8\u5EA6\u5FAE\u8C03\u3002",confidence:.85}],assumptions:["Fictional ~160 m\xB2 irregular multi-room residence with L-shaped living room, open kitchen, freestanding partition, and 45-degree chamfered sunroom."],revision:1}};var mi={apt_50m2:{label:"\u793A\u4F8B\uFF1A50\u33A1 \u4E00\u5BA4\u4E00\u5385",plan:pi},apt_100m2:{label:"\u793A\u4F8B\uFF1A100\u33A1 \u4E09\u5BA4\u4E24\u5385",plan:fe},apt_160m2:{label:"\u793A\u4F8B\uFF1A160\u33A1 \u4E0D\u89C4\u5219\u5927\u6237\u578B",plan:fi}},Vo=`\u8BF7\u6839\u636E\u6211\u4E0A\u4F20\u7684\u4F4F\u5B85\u6237\u578B\u5E73\u9762\u56FE\uFF0C\u4F7F\u7528 Home Assistant \u4E2D\u7684 House Control \u5DE5\u5177\uFF08house_control__*\uFF09\u5E2E\u6211\u5EFA\u7ACB 3D \u6237\u578B\u8349\u7A3F\uFF1A

1. \u5148\u8C03\u7528 house_control__get_guide \u83B7\u53D6\u5750\u6807\u89C4\u8303\u3001\u5BB6\u5177\u76EE\u5F55\u4EE5\u53CA\u6211 Home Assistant \u4E2D\u771F\u5B9E\u7684\u697C\u5C42\u3001\u533A\u57DF\u548C\u706F\u5177\u5217\u8868\u3002
2. \u8BC6\u522B\u6237\u578B\u65B9\u5411\u4E0E\u6BD4\u4F8B\u5C3A\uFF08\u82E5\u65E0\u5C3A\u5BF8\u6807\u6CE8\uFF0C\u8BF7\u4FDD\u6301\u6B63\u786E\u6BD4\u4F8B\u5E76\u5C06 metadata.estimatedDimensions \u8BBE\u4E3A true\uFF0C\u4E0D\u8981\u628A\u4F30\u7B97\u5C3A\u5BF8\u6807\u4E3A\u5B9E\u6D4B\u503C\uFF09\u3002
3. \u8C03\u7528 house_control__create_plan \u521B\u5EFA\u8349\u7A3F\uFF0C\u7136\u540E\u7528 house_control__apply_operations \u6279\u91CF\u6DFB\u52A0\u623F\u95F4\u591A\u8FB9\u5F62\uFF08\u76F8\u90BB\u623F\u95F4\u5171\u4EAB\u7CBE\u786E\u8FB9\u754C\u5750\u6807\uFF09\u3001\u72EC\u7ACB\u9694\u65AD\u3001\u95E8\u7A97\uFF08\u666E\u901A\u95E8/\u63A8\u62C9\u95E8/\u9633\u53F0\u843D\u5730\u63A8\u62C9\u95E8/\u666E\u901A\u7A97/\u843D\u5730\u7A97/\u98D8\u7A97\uFF09\u548C\u4E3B\u8981\u7B80\u7EA6\u5BB6\u5177\uFF08\u4E0D\u8981\u6DFB\u52A0\u4E0D\u5B58\u5728\u7684\u623F\u95F4\u6216\u6742\u7269\uFF09\u3002
4. \u8C03\u7528 house_control__validate_plan\uFF08\u5FC5\u8981\u65F6\u8C03\u7528 house_control__repair_plan\uFF09\u4FEE\u590D\u6240\u6709\u9519\u8BEF\u3002
5. \u8C03\u7528 house_control__get_top_view \u4E0E\u539F\u56FE\u6838\u5BF9\uFF0C\u518D\u8C03\u7528 house_control__get_isometric_view \u68C0\u67E5\u4E09\u7EF4\u6BD4\u4F8B\u3002
6. \u5411\u6211\u6C47\u62A5\u623F\u95F4\u9762\u79EF\u4E0E\u5F85\u786E\u8BA4\u9879\uFF1B\u6211\u4F1A\u5728 Home Assistant \u5DE6\u4FA7\u8FB9\u680F\u7684 House Control \u4E2D\u5B9E\u65F6\u67E5\u770B 3D \u6548\u679C\uFF0C\u5F85\u6211\u786E\u8BA4\u540E\u518D\u8C03\u7528 house_control__publish_plan(confirm=true) \u6B63\u5F0F\u53D1\u5E03\u3002`,Ko=`Analyze my uploaded residential floor plan image and build a 3D floor plan draft using Home Assistant's House Control tools (house_control__*):

1. Call house_control__get_guide first to read the coordinate rules, furniture catalog, and my Home Assistant's real floors, areas, and entities.
2. Determine orientation and scale (if no dimension labels exist, preserve visual proportions, set metadata.estimatedDimensions = true, and ask me for one known wall length afterward to run calibrate_scale).
3. Call house_control__create_plan, then batch rooms (adjacent rooms share exact boundary coordinates), openings, and essential minimalist furniture via house_control__apply_operations (no invented clutter).
4. Call house_control__validate_plan (and house_control__repair_plan if needed) until there are 0 errors.
5. Call house_control__get_top_view and house_control__get_isometric_view to verify layout and proportions.
6. Summarize room areas and uncertain items. I will inspect the live 3D draft in Home Assistant's House Control panel and confirm before you call house_control__publish_plan(confirm=true).`,Go=`
:host {
  display: block;
  height: 100vh;
  height: var(--hc-height, 100dvh);
  min-height: 0;
  min-width: 0;
  width: 100%;
  overflow: hidden;
  color: var(--text);
}
.rail-probe { position: absolute; inset: 0 auto auto 0; visibility: hidden; pointer-events: none; width: var(--rail-right); height: var(--rail-left); }
.panel-root {
  container: panel / size;
  --rail-left: var(--safe-area-inset-left, env(safe-area-inset-left, 0px));
  --rail-right: var(--safe-area-inset-right, env(safe-area-inset-right, 0px));
  --rail-top: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));
  --rail-bottom: var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px));
  --clear-left: max(0px, calc(var(--rail-left) - var(--hc-left, 0px)));
  --clear-right: max(0px, calc(var(--rail-right) - var(--hc-right, 0px)));
  /* Measure the tools against safe content, not the full screen. */
  padding: var(--rail-top) var(--clear-right) var(--rail-bottom) var(--clear-left);
  height: 100%;
  width: 100%;
  overflow: hidden;
  background: var(--bg);
  color: var(--text);
  font: 13.5px/1.45 -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif;
}
.app {
  width: 100%;
  height: 100%;
}
.app.mode-control {
  grid-template-columns: minmax(0, 1fr);
  overflow: visible;
}
.app.mode-control .topbar, .app.mode-control .bottom-dock, .app.mode-control #underlayLayer,
.app.mode-control #webglFallback, .app.mode-edit #controlHost { display: none; }
#controlHost { position: absolute; inset: 0; }
.panel-root:not(.safe-canvas) #controlHost {
  left: calc(-1 * var(--clear-left));
  right: calc(-1 * var(--clear-right));
}
.panel-root:not(.safe-canvas) #controlHost #hc-switchboard {
  --left: var(--clear-left);
  --side: var(--clear-right);
}
.panel-root #hc-switchboard canvas#stage { width: 100%; height: 100%; }
.panel-root:not(.has-rail) #hc-switchboard .hc-rail { display: none; }
.panel-root:has(#haMenuBtn[hidden]) #hc-switchboard .hc-menu { display: none; }
.panel-root:has(.mode-control) { background: #e2e4e3; }
.panel-root[data-theme=night]:has(.mode-control) { background: #191c21; }
.app.mode-control .sidebar {
  display: none;
}
.app.mode-edit {
  grid-template-columns: minmax(0, 1fr) clamp(312px, 26vw, 356px);
}
.sidebar {
  min-width: 0;
  overflow-x: hidden;
  overflow-y: auto;
  padding: 14px;
}
.sidebar select.ctrl, .sidebar input.ctrl { width: 100%; }
.topbar select.ctrl { max-width: 190px; }
.tabs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  background: var(--surface);
  padding: 4px;
  border-radius: 12px;
  border: 1px solid var(--border);
}
.tabs button {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 6px 3px;
  font-size: 11.5px;
  border-radius: 8px;
}
.tab-intro {
  font-size: 12px;
  line-height: 1.45;
  color: var(--muted);
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.draft-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--accent);
  background: rgba(168, 111, 60, 0.14);
  border: 1px solid rgba(168, 111, 60, 0.34);
  border-radius: 99px;
  padding: 4px 10px;
  cursor: pointer;
  white-space: nowrap;
}
.draft-pill:hover {
  background: rgba(168, 111, 60, 0.22);
}
.sync-notice { position: absolute; z-index: 15; bottom: 29%; left: 50%; transform: translateX(-50%); width: max-content; max-width: 95%; background: var(--panel); box-shadow: 0 2px 12px #0002; border-radius: 12px; padding: 5px 10px; }
.sync-notice button { margin-left: 6px; }
.live-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--ok); display: inline-block; flex-shrink: 0; }
.live-pill { display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; color: var(--muted); padding: 4px 8px; white-space: nowrap; }
.toast { position: absolute; bottom: 86px; left: 50%; transform: translateX(-50%); z-index: 20; background: var(--text); color: var(--bg); padding: 7px 14px; border-radius: 99px; font-size: 12.5px; box-shadow: 0 8px 24px rgba(0,0,0,0.22); pointer-events: none; transition: opacity 200ms; }
.underlay-layer { position: absolute; inset: 0; display: grid; place-items: center; pointer-events: none; z-index: 2; overflow: hidden; }
.underlay-layer img { max-width: 82%; max-height: 82%; object-fit: contain; transform-origin: center; }
.bottom-dock {
  position: absolute;
  bottom: 14px;
  left: 14px;
  right: 14px;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  pointer-events: none;
}
.bind-row { display: flex; flex-direction: column; gap: 4px; padding: 8px; border-radius: 10px; border: 1px solid var(--border); background: var(--panel); }
.bind-row b { font-size: 12.5px; color: var(--text); }
.bind-row small { font-size: 11px; color: var(--muted); }
.rev-row { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 7px 8px; border-radius: 10px; border: 1px solid var(--border); background: var(--panel); font-size: 12px; }
.draft-banner { background: rgba(168, 111, 60, 0.12); border: 1px solid rgba(168, 111, 60, 0.34); color: var(--text); border-radius: 12px; padding: 9px 10px; display: flex; flex-direction: column; gap: 7px; word-break: break-word; }
.menu-btn { display: none; }
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(16, 17, 20, 0.46);
  backdrop-filter: blur(6px);
  display: grid;
  place-items: center;
  padding: max(16px, var(--rail-top)) max(16px, var(--clear-right))
    max(16px, var(--rail-bottom)) max(16px, var(--clear-left));
}
.modal-card {
  width: min(580px, 100%);
  max-height: min(86dvh, 720px);
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 20px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 15px 18px 12px;
  border-bottom: 1px solid var(--border);
}
.modal-head h2 {
  margin: 0;
  font-size: 15.5px;
  font-weight: 650;
  color: var(--text);
}
.modal-body {
  padding: 14px 18px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.modal-foot {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
  padding: 12px 18px 15px;
  border-top: 1px solid var(--border);
}
.guide-steps {
  margin: 0;
  padding: 10px 12px 10px 26px;
  border-radius: 12px;
  background: var(--panel);
  border: 1px solid var(--border);
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--text);
}
.guide-steps li + li { margin-top: 4px; }
.prompt-area {
  width: 100%;
  min-height: 210px;
  resize: vertical;
  padding: 11px 12px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--panel);
  color: var(--text);
  font: 12.5px/1.55 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}
.prompt-area:focus {
  outline: 2px solid var(--accent);
  outline-offset: -1px;
}
.radio-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.radio-card {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 10px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--panel);
  cursor: pointer;
  font-size: 12.5px;
}
.radio-card input { margin-top: 2px; accent-color: var(--accent); }
.radio-card small { display: block; color: var(--muted); font-size: 11px; margin-top: 2px; }
.btn.subtle {
  border: 1px solid var(--border);
  background: var(--panel);
  padding: 6px 12px;
}
.modal-foot .btn { padding: 7px 14px; font-size: 13px; }
@media (max-width: 900px) {
  .app.mode-control { grid-template-columns: 1fr; grid-template-rows: 1fr; }
  .app.mode-edit { grid-template-columns: 1fr; grid-template-rows: 54% 46%; }
  .menu-btn { display: inline-flex; }
  .radio-cards { grid-template-columns: 1fr; }
  .bottom-dock { bottom: 8px; left: 8px; right: 8px; }
}
/* The HA content column can be much narrower than the browser window. */
.viewport { min-height: 0; container: scene / size; }
@container panel (max-width: 900px) {
  .app.mode-edit { grid-template-columns: minmax(0, 1fr); grid-template-rows: 55% 45%; }
  .app.mode-control { grid-template-rows: minmax(0, 1fr); }
  .sidebar { min-height: 0; }
}
@container panel (max-height: 440px) and (min-width: 600px) {
  .app.mode-edit { grid-template-columns: minmax(0, 1fr) 290px; grid-template-rows: 100%; }
}
@container scene (max-width: 1200px) or (max-height: 620px) {
  .topbar, .bottom-dock {
    position: static;
    flex: none;
    min-width: 0;
    padding: 5px 6px;
  }
  .topbar {
    flex-wrap: nowrap;
    overflow-x: auto;
    pointer-events: auto;
    scrollbar-width: none;
    gap: 5px;
  }
  .topbar::-webkit-scrollbar { display: none; }
  .topbar .pill-group { flex: none; white-space: nowrap; padding: 2px; }
  .topbar .brand { display: none; }
  .topbar select.ctrl { width: clamp(108px, 34cqw, 176px); min-width: 0; }
  .menu-btn { display: inline-flex; }
  .topbar button, .room-chips button {
    display: inline-flex; align-items: center; justify-content: center;
    height: 36px; line-height: 1.2; padding: 0 9px; flex: none; margin: 0;
  }
  .topbar select.ctrl { height: 36px; margin: 0; padding-block: 0; }
  .topbar svg { flex: none; pointer-events: none; }
  .room-chips { width: 100%; }
  .room-chips > button { flex-grow: 1; }
  canvas#stage { min-height: 0; height: 0; flex: 1 1 0; }
  .bottom-dock { gap: 5px; }
  .bottom-dock > div { min-width: 0; }
  .room-chips { padding: 2px; }
}
@container scene (max-height: 460px) {
  .bottom-dock { flex-direction: row; }
  .topbar { padding-bottom: 2px; }
  .bottom-dock { padding-top: 2px; }
}

#moreTools, .short-label { display: none; }
@container scene (max-width: 1050px) {
  .topbar { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; overflow: visible; gap: 4px; }
  .topbar .pill-group { min-width: 0; gap: 2px; }
  .topbar button { padding-inline: 7px; min-width: 34px; }
  .topbar select.ctrl { flex: 1; width: 0; padding-inline: 4px; max-width: none; }
  .topbar .long-label { display: none; }
  .topbar .short-label { display: inline; }
  #moreTools { display: inline-flex; background: var(--panel); font-size: 15px; height: 42px; width: 42px; border: 1px solid var(--border); border-radius: 14px; }
  #extraTools {
    display: none; position: absolute; top: 100%; right: 6px;
    padding: 6px; width: min(290px, 96%); flex-wrap: wrap;
    max-height: 65cqh; overflow-y: auto;
  }
  #moreTools[aria-expanded="true"] + #extraTools { display: flex; }
  .topbar { position: relative; inset: auto; z-index: 11; }
}
@container scene (max-width: 700px) {
  #extraTools { width: auto; left: 6px; justify-content: space-between; }
  #extraTools button { flex-grow: 1; }
}
@container scene (max-width: 350px) {
  .topbar button { padding-inline: 4px; min-width: 30px; }
  #moreTools { width: 34px; }
  #extraTools { left: 3px; right: 3px; }
  .topbar, .bottom-dock { padding-inline: 3px; }
  .topbar { gap: 2px; }
}

`;function w(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function gi(e,t){let i=new Blob([t],{type:"text/plain;charset=utf-8"}),n=document.createElement("a");n.href=URL.createObjectURL(i),n.download=e,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3)}var Re=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._hass=null,this._route=null,this._unsubEvent=null,this._scene=null,this._controller=null,this._plans=[],this._activePlanId=null,this._planSource="template",this._hasDraft=!1,this._hasPublished=!1,this._bindings={},this._pendingLights=new Set,this._areaBindings={},this._suggestions=null,this._haContext={floors:[],areas:[],entities:[]},this._revisions=[],this._mode="control",this._tab="edit",this._theme="natural",this._viewMode="isometric",this._lowQuality=!1,this._focusedRoomId=null,this._lightPlan=null,this._lightStore=null,this._lightLastStates=new Map,this._underlayUrl=null,this._underlayOpacity=.35,this._underlayScale=1,this._saveTimer=null,this._pendingDraft=null,this._saving=null,this._serverRevision=0,this._loadSeq=0,this._listSeq=0,this._selectedPlan="template:apt_100m2",this._saveError=!1,this._loadError=!1,this._failedTarget=null,this._subscriptionError=!1,this._formDirty=!1,this._remoteChanged=!1,this._online=!0,this._saveOnLeave=()=>{this._flushDraft()},this._toastTimer=null,this._initialized=!1,this._urlLocationHandler=null}set hass(t){let i=!this._hass,n=this._online;this._online=t?.connected!==!1&&t?.connection?.connected!==!1,this._hass=t,i&&this.isConnected?this._boot():this._initialized&&(this._syncLights(),n!==this._online&&(this._updateSyncNotice(),this._online&&this._retrySync({automatic:!0})))}_updateSyncNotice(){let t=this.shadowRoot.getElementById("syncNotice");if(!t)return;let i=!!this._pendingDraft,n=!this._online,o=i&&this._saveError,a=this._remoteChanged&&this._formDirty;t.hidden=!n&&!o&&!this._loadError&&!this._subscriptionError&&!a;let r=this.shadowRoot.getElementById("livePill");if(r&&(r.hidden=this._mode!=="edit"||!this._unsubEvent||!t.hidden||i),t.hidden)return;t.querySelector("span").textContent=n?i?this._tr("\u5DF2\u65AD\u7EBF\uFF0C\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58","Offline \xB7 Unsaved changes"):this._tr("\u5DF2\u65AD\u7EBF","Offline"):o?this._tr("\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58","Unsaved changes"):a?this._tr("\u53E6\u4E00\u7AEF\u5DF2\u66F4\u65B0\uFF0C\u8F93\u5165\u5185\u5BB9\u5C1A\u672A\u5E94\u7528","Remote update \xB7 Unapplied input"):this._tr("\u540C\u6B65\u5931\u8D25","Sync failed");let s=t.querySelector("button");s.disabled=n,s.textContent=a?this._tr("\u67E5\u770B\u66F4\u65B0","Review"):this._tr("\u91CD\u8BD5","Retry"),s.onclick=()=>this._retrySync()}async _retrySync({automatic:t=!1}={}){if(!this._online||this._committing||this._loadingSeq)return;let i=this._controller,n=this._pendingDraft;if(this._formDirty&&!n&&this._activePlanId&&!t){this._openConfirmModal({title:this._tr("\u91CD\u65B0\u8F7D\u5165\u6237\u578B","Reload plan"),message:this._tr("\u91CD\u65B0\u8F7D\u5165\u4F1A\u653E\u5F03\u8868\u5355\u91CC\u5C1A\u672A\u5E94\u7528\u7684\u5185\u5BB9\u3002","Reloading discards unapplied form changes."),confirmLabel:this._tr("\u653E\u5F03\u8F93\u5165\u5E76\u8F7D\u5165","Discard input and reload"),danger:!0,onConfirm:()=>this._loadHAPlan(this._activePlanId)});return}if(!await this._flushDraft()||i!==this._controller||!this.isConnected||(this._unsubEvent||await this._subscribeEvents(),!this.isConnected||i!==this._controller||this._pendingDraft))return;let o=this._loadSeq;if(!(!await this._refreshPlanList(!1)||o!==this._loadSeq||this._pendingDraft)){if(!n&&this._failedTarget&&!this._formDirty&&this._plans.some(a=>a.id===this._failedTarget))await this._loadHAPlan(this._failedTarget);else if(!n&&this._activePlanId){let a=this._plans.find(s=>s.id===this._activePlanId),r=a?.id||this._plans[0]?.id||"template:apt_100m2";await this._loadHAPlan(r,{keepCamera:!!a,bindingsOnly:!0,background:!0})}else!this._activePlanId&&!i.canUndo&&this._plans.length&&await this._loadHAPlan(this._plans[0].id);this._updateSyncNotice()}}get narrow(){return this._narrow}set narrow(t){this._narrow=t,this._viewportWatch?.settle()}set route(t){this._route=t,this._initialized&&this._applyUrlIntent()}connectedCallback(){this._hass&&!this._initialized&&this._boot()}disconnectedCallback(){this._loadSeq++,this._loadingSeq=null,this._listSeq++,window.removeEventListener("pagehide",this._saveOnLeave),this._saveOnLeave(),this._chipObserver?.disconnect(),this._viewportWatch?.dispose(),this._viewportWatch=null,this._unsubEvent&&(this._unsubEvent(),this._unsubEvent=null),clearTimeout(this._toastTimer),this._clearUnderlay(),this._modalEscHandler&&(window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=null),this._urlLocationHandler&&(window.removeEventListener("location-changed",this._urlLocationHandler),window.removeEventListener("popstate",this._urlLocationHandler),this._urlLocationHandler=null),this._board?.destroy(),this._board=null,this._scene?.dispose(),this._scene=null,this._initialized=!1}_zh(){return/^zh/i.test(this._hass?.language||navigator.language)}_tr(t,i){return this._zh()?t:i}_isAdmin(){return this._hass?.user?!!this._hass.user.is_admin:!0}_readUrlIntent(){try{let t=new URLSearchParams(window.location.search||"");return{planId:t.get("plan_id")||null,mode:t.get("mode")==="edit"?"edit":t.get("mode")==="control"?"control":null}}catch{return{planId:null,mode:null}}}async _applyUrlIntent(){let{planId:t,mode:i}=this._readUrlIntent();t&&t!==this._activePlanId&&this._plans.some(n=>n.id===t)&&await this._loadHAPlan(t),i==="edit"&&this._isAdmin()?this._setMode("edit"):i==="control"&&this._setMode("control")}_toast(t){let i=this.shadowRoot.getElementById("toast");i&&(i.textContent=t,i.hidden=!1,this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{i.hidden=!0},2600))}async _boot(){this._initialized=!0;let t=this._readUrlIntent();this._mode=t.mode==="edit"&&this._isAdmin()?"edit":"control";let i=this.shadowRoot;i.innerHTML=`<style>${tt}
${Go}</style>
    <div class="panel-root" id="panelRoot" data-theme="natural">
      <div class="rail-probe" aria-hidden="true"></div>
      <div class="app mode-${this._mode}" id="appShell">
        <main class="viewport">
          <div class="topbar">
            <div class="pill-group">
              <button class="btn menu-btn" id="haMenuBtn" type="button" aria-label="Menu"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 4H16M2 9H16M2 14H16" stroke="currentColor" stroke-width="1.6"/></svg></button>
              <div class="brand">House Control <small id="brandMode"></small></div>
              <select class="ctrl" id="planSelect" aria-label="Plan"></select>
              <button class="draft-pill" id="draftIndicator" type="button" hidden><span class="long-label">${this._tr("\u6709\u672A\u53D1\u5E03\u8349\u7A3F","Unpublished Draft")}</span><span class="short-label">${this._tr("\u8349\u7A3F","Draft")}</span></button>
              <button class="btn" id="newPlanBtn" type="button" hidden>+ ${this._tr("\u65B0\u5EFA","New")}</button>
            </div>
            <div class="pill-group">
              <button class="btn active" id="viewIsoBtn" type="button"><span class="long-label">${this._tr("3D \u659C\u4FEF\u89C6","3D")}</span><span class="short-label">3D</span></button>
              <button class="btn" id="viewTopBtn" type="button"><span class="long-label">${this._tr("\u4FEF\u89C6\u56FE","Top")}</span><span class="short-label">${this._tr("\u4FEF\u89C6","Top")}</span></button>
              <button class="btn" id="resetCamBtn" type="button">${this._tr("\u91CD\u7F6E","Reset")}</button>
            </div>
            <button class="btn" id="moreTools" type="button" aria-controls="extraTools" aria-expanded="false" aria-label="${this._tr("\u66F4\u591A\u5DE5\u5177","More tools")}"><svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><circle cx="4" cy="10" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="16" cy="10" r="1.6"/></svg></button>
            <div class="pill-group" id="extraTools">
              <button class="btn active" data-theme-btn="natural" type="button">${this._tr("\u81EA\u7136","Natural")}</button>
              <button class="btn" data-theme-btn="architectural" type="button">${this._tr("\u7EAF\u767D","White")}</button>
              <button class="btn" data-theme-btn="night" type="button">${this._tr("\u591C\u95F4","Night")}</button>
              <button class="btn" id="lowQBtn" type="button" hidden>${this._tr("\u7701\u7535","Low-Q")}</button>
              <button class="btn" id="copyPromptBtn" type="button" hidden>${this._tr("\u590D\u5236 AI \u63D0\u793A\u8BCD","Copy AI Prompt")}</button>
              <button class="btn primary" id="enterEditBtn" type="button">${this._tr("\u270E \u7F16\u8F91\u6237\u578B","\u270E Edit")}</button>
              <button class="btn primary" id="donePublishBtn" type="button" hidden>${this._tr("\u2713 \u5B8C\u6210\u5E76\u53D1\u5E03","\u2713 Publish")}</button>
              <button class="btn" id="exitEditBtn" type="button" hidden>${this._tr("\u5B8C\u6210\u7F16\u8F91","Done")}</button>
              <span class="live-pill" id="livePill" hidden><span class="live-dot"></span>${this._tr("\u5B9E\u65F6\u540C\u6B65","Live")}</span>
            </div>
          </div>

          <div class="underlay-layer" id="underlayLayer" hidden>
            <img id="underlayImg" alt="Floor plan underlay">
          </div>
          <div id="controlHost"></div>
          <canvas id="stage" aria-label="3D floor plan"></canvas>
          <div class="fallback" id="webglFallback" hidden>
            <div>
              <h2>${this._tr("WebGL 2 \u4E0D\u53EF\u7528","WebGL 2 Unavailable")}</h2>
              <p>${this._tr("\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668 WebGL 2 \u786C\u4EF6\u52A0\u901F\u3002\u53F3\u4FA7\u6821\u9A8C\u3001\u7ED1\u5B9A\u4E0E\u5BFC\u5165\u5BFC\u51FA\u4ECD\u53EF\u4F7F\u7528\u3002","Check WebGL 2 support. Right-side controls remain active.")}</p>
            </div>
          </div>
          <div class="toast" id="toast" role="status" hidden></div>
          <div class="sync-notice" id="syncNotice" role="status" hidden>
            <span></span><button type="button" class="btn primary">${this._tr("\u91CD\u8BD5","Retry")}</button>
          </div>

          <div class="bottom-dock">
            <div class="room-chips" id="roomChips"></div>
          </div>
        </main>

        <aside class="sidebar">
          <div class="tabs" id="tabBar">
            <button class="btn active" data-tab="edit" type="button">${this._tr("\u7F16\u8F91\u6A21\u578B","Edit Model")}</button>
            <button class="btn" data-tab="bindings" type="button">${this._tr("\u8BBE\u5907\u7ED1\u5B9A","Bindings")}</button>
            <button class="btn" data-tab="revisions" type="button">${this._tr("\u7248\u672C","History")}</button>
            <button class="btn" data-tab="tools" type="button">${this._tr("\u5BF9\u7167\u6237\u578B\u56FE","Floor Plan")}</button>
          </div>
          <div id="tabBody" style="display:flex;flex-direction:column;gap:12px;"></div>
        </aside>
      </div>
      <div class="modal-backdrop" id="modalBackdrop" hidden></div>
    </div>`,this._controller=new pe(this._pendingDraft?.plan||fe,{onChange:({reason:s,plan:l,selected:d,keepCamera:h})=>{s!=="select"&&(this._scene?.setPlan(l,{keepCamera:s!=="load"||h}),this._rebuildLightState()),this._scene&&this._scene.setSelected(this._mode==="edit"?d:null),(s==="mutate"||s==="undo"||s==="redo")&&this._scheduleAutoSaveDraft(),this._renderSidebar(),this._renderRoomChips(),this._updateTopbarState()}});let n=i.getElementById("stage"),o=i.getElementById("panelRoot");o.dataset.theme=this._theme;let a="house-control:safe-canvas";try{o.classList.toggle("safe-canvas",localStorage.getItem(a)==="true")}catch{}this._board=Ze(i.getElementById("controlHost"),{chinese:this._zh(),canvas:n,onMenu:()=>i.getElementById("haMenuBtn").click(),onPlan:s=>this._loadHAPlan(s),onEdit:()=>this._setMode("edit"),onTheme:s=>this._setTheme(s),onView:s=>this._setView(s),onRoom:s=>this._focusRoom(s),onSend:(s,l)=>this._toggleLight(s,l),onFloor:s=>{this._focusedRoomId=null,this._scene?.setFloor(s),this._controller.select(null),this._refreshControls()},onZoom:s=>this._scene?.zoomBy(s),onReset:()=>i.getElementById("resetCamBtn").click(),onRail:()=>{let s=o.classList.toggle("safe-canvas");try{localStorage.setItem(a,String(s))}catch{}this._refreshControls(),this._viewportWatch?.settle()}}),this._placeCanvas();try{this._scene=Ke(n,this._controller.plan,{theme:this._theme,viewMode:this._viewMode,lowQuality:this._lowQuality,editable:this._mode==="edit",onPick:s=>{if(this._mode==="control"){s?.kind==="room"?this._focusRoom(s.id):s||this._focusRoom(null);return}s?.kind==="room"||s?.kind==="furniture"?this._controller.select({kind:s.kind,id:s.id}):this._controller.select(null)},onProject:(s,l)=>this._board?.project(s,l),onLightToggle:s=>this._pickLight(s),onMoveFurniture:({id:s,position:l})=>{this._mode==="edit"&&this._controller.moveFurniture(s,l)}})}catch(s){console.warn("House Control Studio WebGL unavailable:",s),i.getElementById("webglFallback").hidden=!1,this._board.setUnavailable(!0)}this._viewportWatch=et(this,o,()=>this._scene?.resize()),this._wireTopbar(),i.getElementById("tabBody").addEventListener("input",s=>{s.target.matches("input:not([type=file]),select,textarea")&&(this._formDirty=!0)}),this._updateTopbarState(),this._urlLocationHandler=()=>this._applyUrlIntent(),window.addEventListener("location-changed",this._urlLocationHandler),window.addEventListener("popstate",this._urlLocationHandler),window.addEventListener("pagehide",this._saveOnLeave),this._chipObserver=new ResizeObserver(()=>this._revealActiveRoom()),this._chipObserver.observe(i.getElementById("roomChips"));let r=this._controller;this._pendingDraft&&(this._renderRoomChips(),this._renderSidebar()),await this._refreshPlanList(!0,t.planId||this._activePlanId),this.isConnected&&this._controller===r&&await this._subscribeEvents()}_placeCanvas(){if(!this._board)return;let t=this.shadowRoot,i=this._board.canvas,n=t.getElementById("controlHost");this._mode==="edit"?n.after(i):n.querySelector(".hc-render").prepend(i)}_setMode(t){let i=t==="edit"&&this._isAdmin()?"edit":"control";if(this._mode===i&&this.shadowRoot.getElementById("appShell")?.classList.contains(`mode-${i}`)){this._updateTopbarState();return}this._mode=i;let n=this.shadowRoot.getElementById("appShell");n&&(n.classList.toggle("mode-control",i==="control"),n.classList.toggle("mode-edit",i==="edit")),this._placeCanvas(),this._scene?.setEditable(i==="edit"),i==="control"?(this._flushDraft(),this._controller?.select(null),this._scene?.setSelected(null),this._scene?.focusRoom(this._focusedRoomId)):this._renderSidebar(),this._updateTopbarState(),this._renderRoomChips(),requestAnimationFrame(()=>this._scene?.resize())}_updateTopbarState(){let t=this.shadowRoot;if(!t)return;this._refreshControls();let i=this._mode==="edit",n=this._isAdmin(),o=!!(this._activePlanId&&(this._hasDraft||this._pendingDraft)),a=t.getElementById("brandMode");a&&(a.textContent=i?this._tr("\u7F16\u8F91\u4E2D","Editing"):"");let r=t.getElementById("draftIndicator");r&&(r.hidden=i||!o||!n);let s=t.getElementById("newPlanBtn");s&&(s.hidden=!i);let l=t.getElementById("lowQBtn");l&&(l.hidden=!i);let d=t.getElementById("copyPromptBtn");d&&(d.hidden=!i),this._updateSyncNotice();let h=t.getElementById("enterEditBtn");h&&(h.hidden=i||!n);let c=t.getElementById("donePublishBtn");c&&(c.hidden=!(i&&o));let p=t.getElementById("exitEditBtn");p&&(p.hidden=!i,p.textContent=o?this._tr("\u9000\u51FA\u7F16\u8F91","Exit"):this._tr("\u2713 \u5B8C\u6210\u7F16\u8F91","\u2713 Done"),p.classList.toggle("primary",!o))}_wireTopbar(){let t=this.shadowRoot,i=t.getElementById("moreTools"),n=()=>i.setAttribute("aria-expanded","false");i.onclick=()=>i.setAttribute("aria-expanded",String(i.getAttribute("aria-expanded")!=="true")),t.getElementById("appShell").addEventListener("click",o=>{i.contains(o.target)||n()}),i.closest(".topbar").onkeydown=o=>{o.key==="Escape"&&(n(),i.focus())},t.getElementById("extraTools").prepend(t.getElementById("newPlanBtn")),t.getElementById("haMenuBtn").onclick=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))},t.getElementById("planSelect").onchange=async o=>{await this._loadHAPlan(o.target.value)},t.getElementById("draftIndicator").onclick=()=>this._setMode("edit"),t.getElementById("enterEditBtn").onclick=()=>this._setMode("edit"),t.getElementById("exitEditBtn").onclick=()=>this._setMode("control"),t.getElementById("donePublishBtn").onclick=()=>this._confirmPublish({exitAfterPublish:!0}),t.getElementById("newPlanBtn").onclick=()=>this._openNewPlanModal(),t.getElementById("viewIsoBtn").onclick=()=>this._setView("isometric"),t.getElementById("viewTopBtn").onclick=()=>this._setView("top"),t.getElementById("resetCamBtn").onclick=()=>{this._focusedRoomId=null,this._scene?.resetView(),this._refreshControls(),this._renderRoomChips()},t.getElementById("lowQBtn").onclick=()=>{this._lowQuality=!this._lowQuality,this._scene?.setLowQuality(this._lowQuality),t.getElementById("lowQBtn").classList.toggle("active",this._lowQuality)},t.querySelectorAll("[data-theme-btn]").forEach(o=>{o.onclick=()=>this._setTheme(o.dataset.themeBtn)}),t.getElementById("copyPromptBtn").onclick=()=>this._openAiPromptModal(),t.querySelectorAll("[data-tab]").forEach(o=>{o.onclick=()=>{this._tab=o.dataset.tab,t.querySelectorAll("[data-tab]").forEach(a=>a.classList.toggle("active",a.dataset.tab===this._tab)),this._renderSidebar()}})}_focusRoom(t){this._focusedRoomId=t||null,this._scene?.focusRoom(this._focusedRoomId),this._renderRoomChips(),this._refreshControls()}_rebuildLightState(){if(this._controller?.plan){this._board?.cancelAdjustment();for(let t of this._lightPlan?.links.keys()||[])this._scene?.setLightState(t,ve(null));if(this._lightPlan=this._lightStore=null,!this._controller.validation.valid){this._refreshControls();return}try{this._lightPlan=Ge({plan:this._controller.plan,bindings:this._bindings||{}},{saved:!0,hasStaleBindings:this._hasStaleBindings}),this._activePlanId&&(this._lightPlan.demo=!1)}catch(t){this._refreshControls(),this._toast(t.message);return}this._lightPlan.hasStaleBindings&&this._toast(this._tr("\u90E8\u5206\u706F\u4F4D\u5DF2\u79FB\u9664\uFF0C\u8BF7\u590D\u6838\u8BBE\u5907\u7ED1\u5B9A","Some light anchors are missing. Review bindings.")),this._lightStore=Qe(this._lightPlan),this._lightLastStates.clear(),this._syncLights(!0)}}_syncLights(t=!1){if(!this._lightPlan||!this._lightStore)return;let{links:i,demo:n,model:o}=this._lightPlan,a=!!(this._hass&&this._hass.connected!==!1&&this._hass.connection?.connected!==!1),r=t;for(let s of o.lights){if(n){let d=this._lightStore.state.lights[s.id];d&&t&&this._scene?.setLightState(s.id,d);continue}if(!i.has(s.id))continue;let l=a?this._hass?.states?.[i.get(s.id)]:void 0;if(t||this._lightLastStates.get(s.id)!==l){this._lightLastStates.set(s.id,l);let d=ve(l);this._lightStore.update(s.id,d),this._scene?.setLightState(s.id,this._lightStore.state.lights[s.id]),r=!0}}r&&this._refreshControls()}async _toggleLight(t,i){if(!this._lightPlan||!this._lightStore||this._mode!=="control"||!this._lightPlan.demo&&!this._lightPlan.links.has(t))return;if(this._lightPlan.demo){let o=this._lightStore.state.lights[t];if(!o||this._activePlanId)return;this._lightStore.update(t,i===void 0?{on:!o.on}:{on:!0,brightness:i/100}),this._scene?.setLightState(t,this._lightStore.state.lights[t]),this._refreshControls();return}let n=this._lightPlan.links.get(t);if(!this._pendingLights.has(n)){this._pendingLights.add(n),this._refreshControls();try{await Xe(this._hass,this._lightPlan.links,t,i)}catch(o){this._toast(o?.message||this._tr("\u706F\u5149\u63A7\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u6743\u9650","Light control failed"))}finally{this._pendingLights.delete(n),this.isConnected&&this._refreshControls()}}}_pickLight(t){if(!this._board||!this._lightPlan||this._mode!=="control")return;let{demo:i,links:n}=this._lightPlan;if(!i&&!n.has(t))return;let o=this._scene?.floorId,a=s=>s.find(l=>i?l.id===t:n.get(l.id)===n.get(t)),r=a(ae(this._lightPlan,o,this._focusedRoomId));!r&&this._focusedRoomId&&(this._focusRoom(null),r=a(ae(this._lightPlan,o,null))),r&&this._board.selectLight(r.id)}_refreshControls(){if(!this._board||this._mode!=="control"||!this._controller)return;let t=this._controller.plan,i=t.floors||[],n=i.find(h=>h.id===this._scene?.floorId)||i[0],o=this._lightPlan,a=o?.demo&&!this._activePlanId,s=(o&&this._lightStore&&(a||o.links.size)?ae(o,n?.id,this._focusedRoomId):[]).map(h=>{let c=o.links.get(h.id),p=this._lightStore.state.lights[h.id];return{id:h.id,name:h.name||h.id,on:p.on,percent:p.on?Math.max(1,Math.round(p.brightness*100)):0,dimmable:p.dimmable&&(a||c?.startsWith("light.")),available:p.available&&(a||this._online),busy:this._pendingLights.has(c)}}),l=s.filter(h=>h.on&&h.available).length,d=l?this._tr(`${l} \u76CF\u706F\u4EAE\u7740`,`${l} on`):this._tr("\u672A\u5F00\u706F","All off");s.length?s.every(h=>!h.available)&&(d=this._tr("\u706F\u5177\u4E0D\u53EF\u7528","Lights unavailable")):o?.hasStaleBindings?d=this._tr("\u6CA1\u6709\u6709\u6548\u7ED1\u5B9A","No valid bindings"):this._focusedRoomId?d=this._tr("\u6B64\u623F\u95F4\u6CA1\u6709\u53EF\u63A7\u706F\u5177","No lights in room"):d=this._tr("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"),this._board.update({planId:this._selectedPlan,title:t.name||t.id,status:d,lights:s,plans:Array.from(this.shadowRoot.getElementById("planSelect").options,h=>({id:h.value,name:h.text})),hint:a?this._tr("\u6F14\u793A","Demo"):this._hasDraft?this._tr("\u8349\u7A3F","Draft"):"",floors:i,floorId:n?.id,rooms:n?.rooms||[],roomId:this._focusedRoomId,theme:this._theme,view:this._viewMode,canEdit:this._isAdmin(),safeCanvas:this.shadowRoot.getElementById("panelRoot").classList.contains("safe-canvas")})}_closeModal(){let t=this.shadowRoot.getElementById("modalBackdrop");t&&(t.hidden=!0,t.replaceChildren(),this._modalEscHandler&&(window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=null))}_openModal(t){let i=this.shadowRoot.getElementById("modalBackdrop");return i?(i.innerHTML=`<div class="modal-card" role="dialog" aria-modal="true">${t}</div>`,i.hidden=!1,i.onclick=n=>{n.target===i&&this._closeModal()},this._modalEscHandler&&window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=n=>{n.key==="Escape"&&this._closeModal()},window.addEventListener("keydown",this._modalEscHandler),i.querySelectorAll("[data-modal-close]").forEach(n=>{n.onclick=()=>this._closeModal()}),i):null}async _copyText(t,i=null){try{if(navigator.clipboard?.writeText&&window.isSecureContext)return await navigator.clipboard.writeText(t),!0}catch{}try{let n=i||document.createElement("textarea");i||(n.value=t,n.setAttribute("readonly",""),n.style.cssText="position:fixed;top:-9999px;left:-9999px;opacity:0;",this.shadowRoot.appendChild(n)),n.focus(),n.select(),n.setSelectionRange(0,n.value.length);let o=document.execCommand("copy");return i||n.remove(),!!o}catch{return!1}}_buildAiPrompt(){let t=this._zh()?Vo:Ko;if(!this._activePlanId)return t;let i=this._zh()?`

\u76EE\u6807\u6237\u578B ID\uFF1A${this._activePlanId}\uFF08\u8BF7\u76F4\u63A5\u66F4\u65B0\u6216\u5199\u5165\u6B64\u8349\u7A3F\uFF0C\u65E0\u9700\u65B0\u5EFA\u5176\u4ED6 ID\uFF09\u3002`:`

Target plan_id: ${this._activePlanId} (update this draft directly instead of creating another ID).`;return t+i}async _openAiPromptModal(){let t=this._buildAiPrompt(),i=await this._copyText(t),n=i?`<span class="badge ok">\u2713 ${this._tr("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","Copied to clipboard")}</span>`:`<span class="badge">${this._tr("\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u590D\u5236","Click Copy below")}</span>`,o=this._openModal(`
      <div class="modal-head">
        <h2>${this._tr("AI \u6237\u578B\u5EFA\u6A21\u63D0\u793A\u8BCD","AI Floor Plan Modeling Prompt")}</h2>
        <div class="row">${n}<button class="btn" data-modal-close type="button" aria-label="Close">\u2715</button></div>
      </div>
      <div class="modal-body">
        <ol class="guide-steps">
          <li>${this._tr("\u5728 HA\u300C\u8BBE\u7F6E \u2192 \u8BBE\u5907\u4E0E\u670D\u52A1\u300D\u542F\u7528\u5B98\u65B9 <b>Model Context Protocol Server</b>\uFF0C\u5E76\u52FE\u9009 <b>House Control 3D Floor Plan</b>\u3002","Enable HA built-in <b>Model Context Protocol Server</b> and allow <b>House Control 3D Floor Plan</b>.")}</li>
          <li>${this._tr("\u628A\u4E0B\u65B9\u63D0\u793A\u8BCD\u548C\u4F60\u7684\u4F4F\u5B85\u6237\u578B\u5E73\u9762\u56FE\u4E00\u8D77\u53D1\u7ED9\u5DF2\u8FDE\u63A5 HA MCP \u7684\u89C6\u89C9 AI\uFF08\u5982 Claude / Cursor / Codex\uFF09\u3002","Send this prompt with your floor plan image to a vision-capable AI client connected to HA MCP.")}</li>
          <li>${this._tr("\u4FDD\u6301\u5F53\u524D\u9875\u9762\u6253\u5F00\u5373\u53EF\u5B9E\u65F6\u770B\u5230 3D \u6210\u578B\uFF1B\u6838\u5BF9\u65E0\u8BEF\u540E\u70B9\u51FB\u300C\u5B8C\u6210\u5E76\u53D1\u5E03\u300D\uFF0C\u518D\u5230\u300C\u8BBE\u5907\u7ED1\u5B9A\u300D\u4E00\u952E\u7ED1\u706F\u3002","Keep this view open for live 3D sync; then click Publish and bind lights under Bindings.")}</li>
        </ol>
        <textarea class="prompt-area" id="aiPromptArea" spellcheck="false">${w(t)}</textarea>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr("\u5173\u95ED","Close")}</button>
        <button class="btn primary" id="modalCopyBtn" type="button">${this._tr("\u4E00\u952E\u590D\u5236\u63D0\u793A\u8BCD","Copy Prompt")}</button>
      </div>
    `);if(!o)return;let a=o.querySelector("#aiPromptArea"),r=o.querySelector("#modalCopyBtn");i&&this._toast(this._tr("\u5DF2\u590D\u5236 AI \u5EFA\u6A21\u63D0\u793A\u8BCD\uFF01\u53BB\u53D1\u7ED9\u8FDE\u63A5 HA MCP \u7684 AI \u5427","Copied AI modeling prompt!")),r.onclick=async()=>{await this._copyText(a.value,a)?(r.textContent=this._tr("\u2713 \u5DF2\u590D\u5236","\u2713 Copied"),this._toast(this._tr("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","Copied to clipboard")),setTimeout(()=>{r.textContent=this._tr("\u4E00\u952E\u590D\u5236\u63D0\u793A\u8BCD","Copy Prompt")},1800)):(a.focus(),a.select(),this._toast(this._tr("\u5DF2\u5168\u9009\uFF0C\u8BF7\u6309 Ctrl/Cmd+C \u590D\u5236","Selected all \u2014 press Ctrl/Cmd+C")))}}_openNewPlanModal(){let t=this._openModal(`
      <div class="modal-head">
        <h2>${this._tr("\u65B0\u5EFA 3D \u6237\u578B","Create New Floor Plan")}</h2>
        <button class="btn" data-modal-close type="button" aria-label="Close">\u2715</button>
      </div>
      <div class="modal-body">
        <div class="field"><label>${this._tr("\u6237\u578B\u540D\u79F0","Name")}</label><input class="ctrl" id="newPlanName" type="text" placeholder="${this._tr("\u4F8B\u5982\uFF1A\u6211\u7684\u5BB6 / \u676D\u5DDE\u6E7E","e.g. My Home")}" value="${this._tr("\u6211\u7684\u4F4F\u5B85","My Home")}"></div>
        <div class="field"><label>${this._tr("\u6237\u578B ID","Plan ID")}</label><input class="ctrl" id="newPlanId" type="text" placeholder="my_home" value="my_home"></div>
        <div style="font-size:12px;color:var(--muted)">${this._tr("\u521D\u59CB\u5185\u5BB9","Starting Content")}</div>
        <div class="radio-cards">
          <label class="radio-card">
            <input type="radio" name="planSeed" value="blank" checked>
            <div><b>${this._tr("\u7A7A\u767D\u8349\u7A3F\uFF08\u63A8\u8350\uFF09","Blank Draft (Recommended)")}</b><small>${this._tr("\u7B49\u5F85 AI \u6839\u636E\u4F60\u7684\u6237\u578B\u56FE\u76F4\u63A5\u5EFA\u6A21\uFF0C\u4E0D\u6DF7\u5165\u793A\u4F8B\u5BB6\u5177","Ready for AI modeling without sample rooms")}</small></div>
          </label>
          <label class="radio-card">
            <input type="radio" name="planSeed" value="sample">
            <div><b>${this._tr("100\u33A1 \u793A\u4F8B\u6A21\u677F","100\u33A1 Sample")}</b><small>${this._tr("\u5148\u4F53\u9A8C 3D \u7F16\u8F91\u3001\u4E3B\u9898\u5207\u6362\u4E0E\u706F\u5149\u7ED1\u5B9A\u6548\u679C","Explore 3D editing and light bindings")}</small></div>
          </label>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr("\u53D6\u6D88","Cancel")}</button>
        <button class="btn primary" id="confirmNewPlanBtn" type="button">${this._tr("\u521B\u5EFA\u8349\u7A3F","Create Draft")}</button>
      </div>
    `);if(!t)return;let i=t.querySelector("#newPlanName"),n=t.querySelector("#newPlanId"),o=t.querySelector("#confirmNewPlanBtn");n.focus(),n.select(),o.onclick=async()=>{let a=n.value.trim().toLowerCase().replace(/[^a-z0-9_.-]+/g,"_"),r=i.value.trim()||a;if(!/^[a-z0-9][a-z0-9_.-]{0,63}$/.test(a)||a.includes("..")){this._toast(this._tr("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6237\u578B ID","Enter a valid plan ID"));return}if(this._plans.some(l=>l.id===a)){n.setCustomValidity(this._tr("\u8BE5\u6237\u578B ID \u5DF2\u5B58\u5728","This plan ID already exists")),n.reportValidity(),n.setCustomValidity("");return}let s=t.querySelector('input[name="planSeed"]:checked')?.value||"blank";o.disabled=!0;try{if(!await this._flushDraft()){o.disabled=!1;return}s==="sample"?await this._hass.callWS({type:"house_control/plans/save_draft",plan_id:a,expected_revision:0,plan:{...structuredClone(fe),id:a,name:r}}):await this._hass.callWS({type:"house_control/plans/create",plan_id:a,name:r,theme:this._theme}),this._closeModal(),this._toast(this._tr(`\u5DF2\u521B\u5EFA\u8349\u7A3F ${a}`,`Created draft ${a}`)),await this._refreshPlanList(!1),await this._loadHAPlan(a),this._setMode("edit")}catch(l){o.disabled=!1,this._toast(l.message||"Create failed")}}}_openConfirmModal({title:t,message:i,confirmLabel:n,danger:o=!1,onConfirm:a}){let r=this._controller.plan,s=this._openModal(`
      <div class="modal-head">
        <h2>${w(t)}</h2>
        <button class="btn" data-modal-close type="button" aria-label="Close">\u2715</button>
      </div>
      <div class="modal-body">
        <p style="margin:0;font-size:13.5px;line-height:1.55;color:var(--text)">${w(i)}</p>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr("\u53D6\u6D88","Cancel")}</button>
        <button class="btn ${o?"danger subtle":"primary"}" id="modalConfirmOk" type="button">${w(n)}</button>
      </div>
    `);s&&(s.querySelector("#modalConfirmOk").onclick=async()=>{if(this._closeModal(),r!==this._controller.plan){this._toast(this._tr("\u6237\u578B\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u6838\u5BF9\u540E\u786E\u8BA4","The plan changed. Review it before confirming."));return}await a()})}_confirmPublish({exitAfterPublish:t=!1}={}){let i=this._activePlanId;!i||!this._hasDraft&&!this._pendingDraft||this._openConfirmModal({title:this._tr("\u786E\u8BA4\u53D1\u5E03\u6B63\u5F0F\u6237\u578B","Publish Floor Plan"),message:this._tr(`\u786E\u8BA4\u5C06\u8349\u7A3F\u300C${this._activePlanId}\u300D\u53D1\u5E03\u4E3A\u6B63\u5F0F\u6237\u578B\uFF1F\u53D1\u5E03\u540E\u6240\u6709\u5F15\u7528\u8BE5\u6237\u578B\u7684\u4EEA\u8868\u76D8\u5361\u7247\u5C06\u81EA\u52A8\u540C\u6B65\u66F4\u65B0\u3002`,`Publish draft "${this._activePlanId}" live? All dashboard cards using this plan will auto-refresh.`),confirmLabel:this._tr("\u786E\u8BA4\u53D1\u5E03","Publish Live"),onConfirm:async()=>{await this._commitPlanAction(i,"publish",{confirm:!0})&&(this._toast(this._tr("\u5DF2\u6B63\u5F0F\u53D1\u5E03","Published live!")),t&&this._setMode("control"))}})}async _commitPlanAction(t,i,n={}){if(this._committing||this._loadingSeq||t!==this._activePlanId)return!1;let o=this.shadowRoot.getElementById("appShell");this._committing=!0,o.inert=!0;try{if(!await this._flushDraft()||t!==this._activePlanId||(await this._hass.callWS({type:"house_control/plans/"+i,plan_id:t,expected_revision:this._serverRevision,...n}),await this._refreshPlanList(!1),t!==this._activePlanId))return!1;let a=i==="discard_draft"&&!this._hasPublished,r=a?this._plans[0]?.id||"template:apt_100m2":t;return await this._loadHAPlan(r,{keepCamera:!a})}catch(a){return this._toast(a.message||this._tr("\u64CD\u4F5C\u5931\u8D25","Action failed")),!1}finally{o.inert=!1,this._committing=!1}}_setTheme(t){He.includes(t)&&(this._theme=t,this.shadowRoot.getElementById("panelRoot").dataset.theme=t,this._scene?.setTheme(t),this._refreshControls(),this.shadowRoot.querySelectorAll("[data-theme-btn]").forEach(i=>i.classList.toggle("active",i.dataset.themeBtn===t)))}_setView(t){this._viewMode=t,this._scene?.setViewMode(t),this._refreshControls(),this.shadowRoot.getElementById("viewIsoBtn").classList.toggle("active",t==="isometric"),this.shadowRoot.getElementById("viewTopBtn").classList.toggle("active",t==="top")}async _subscribeEvents(){if(!this._hass?.connection?.subscribeEvents||this._unsubEvent||this._subscribing===this._controller)return;this._subscribing=this._controller;let t=this._controller;try{let i=await this._hass.connection.subscribeEvents(async n=>{let o=n?.data?.plan_id,a=n?.data?.action;if(this._controller!==t||!this.isConnected||this._committing)return;let r=this._loadSeq,s=!this._plans.length&&!this._activePlanId&&!t.canUndo;if(await this._refreshPlanList(!1),!(r!==this._loadSeq||this._loadingSeq||this._pendingDraft||this._committing)&&o&&(this._activePlanId===o||s)){let l=this._plans.find(d=>d.id===o);if(a==="draft_saved"&&l?.draftRevision===this._serverRevision&&this._hasDraft)return;if(this._formDirty){this._remoteChanged=!0,this._updateSyncNotice();return}if(a==="draft_discarded"&&!l){await this._loadHAPlan(this._plans[0]?.id||"template:apt_100m2",{background:!0});return}if(!await this._loadHAPlan(o,{keepCamera:!s,bindingsOnly:a==="bindings_saved",background:!0}))return;this._toast(this._tr(`\u5B9E\u65F6\u540C\u6B65\uFF1A${o}\uFF08${a}\uFF09`,`Live update: ${o} (${a})`))}},"house_control_plan_updated");this.isConnected&&this._controller===t?(this._unsubEvent=i,this._subscriptionError=!1):i()}catch{this._controller===t&&(this._subscriptionError=!0)}finally{this._subscribing===t&&(this._subscribing=null),this._controller===t&&this.isConnected&&this._updateSyncNotice()}}async _refreshPlanList(t=!1,i=null){let n=++this._listSeq;try{let[a,r]=await Promise.all([this._hass.callWS({type:"house_control/plans/list"}),this._hass.callWS({type:"house_control/ha_context"}).catch(()=>this._haContext)]);if(n!==this._listSeq)return;this._loadError=!1,this._plans=a?.plans||[],this._haContext=r||{floors:[],areas:[],entities:[]}}catch(a){return n!==this._listSeq?void 0:(this._toast(a.message||this._tr("\u52A0\u8F7D\u6237\u578B\u5217\u8868\u5931\u8D25","Could not load plans")),this._loadError=!0,this._updateSyncNotice(),!1)}let o=this.shadowRoot.getElementById("planSelect");o.replaceChildren();for(let a of this._plans){let r=a.hasDraft?a.hasPublished?this._tr(" [\u8349\u7A3F]"," [Draft]"):this._tr(" [\u65B0\u8349\u7A3F]"," [New draft]"):"",s=`${a.name} (${a.id})${r}`,l=new Option(this._plans.length===1?a.name||a.id:s,a.id);l.title=s,o.add(l)}for(let[a,r]of Object.entries(mi))o.add(new Option(r.label,`template:${a}`));if(o.value=this._selectedPlan,this._refreshControls(),t){let a=this._plans.find(r=>r.id===i);return this._loadHAPlan(a?.id||this._plans[0]?.id||"template:apt_100m2")}return!0}async _loadHAPlan(t,{keepCamera:i=!1,bindingsOnly:n=!1,discardLocal:o=!1,background:a=!1}={}){let r=++this._loadSeq;this._loadingSeq=r;let s=this.shadowRoot.getElementById("planSelect");s.value=this._selectedPlan;try{if(!o&&!await this._flushDraft()||r!==this._loadSeq)return!1;let l=this._controller.plan,d=t.startsWith("template:")&&mi[t.slice(9)],h=d?{plan:d.plan,source:"template"}:await this._hass.callWS({type:"house_control/plans/get",plan_id:t,target:"auto"});if(r!==this._loadSeq||this._controller.plan!==l)return!1;if(!h?.plan)throw new Error(this._tr("\u672A\u627E\u5230\u6237\u578B","Plan not found"));return a&&this._formDirty?(this._remoteChanged=!0,this._updateSyncNotice(),!1):(o&&(this._pendingDraft=null,this._saveError=!1),this._loadError=!1,this._failedTarget=null,this._bindings=h.bindings||{},this._hasStaleBindings=h.hasStaleBindings===!0,this._areaBindings=h.areaBindings||{},this._suggestions=null,n&&t===this._selectedPlan&&this._serverRevision===h.plan.metadata?.revision?(this._rebuildLightState(),this._tab==="bindings"&&!this._formDirty&&this._renderSidebar(),!0):(t!==this._selectedPlan&&this._clearUnderlay(),this._selectedPlan=t,this._activePlanId=d?null:t,this._serverRevision=h.plan.metadata?.revision??0,this._planSource=h.source,this._hasDraft=!!h.hasDraft,this._hasPublished=!!h.hasPublished,this._revisions=[],(!i||!h.plan.floors?.some(c=>c.rooms?.some(p=>p.id===this._focusedRoomId)))&&(this._focusedRoomId=null,this._scene?.focusRoom(null)),s.value=t,this._controller.setPlan(h.plan,{keepCamera:i}),d||this._refreshRevisions(t),!0))}catch(l){return r===this._loadSeq&&(this._toast(l.message||`Failed to load ${t}`),this._failedTarget=t,this._loadError=!0,this._updateSyncNotice()),!1}finally{this._loadingSeq===r&&(this._loadingSeq=null)}}async _refreshRevisions(t){let i=this._loadSeq;try{let n=await this._hass.callWS({type:"house_control/plans/revisions",plan_id:t});if(i!==this._loadSeq||t!==this._activePlanId)return;this._revisions=n?.revisions||[],this._tab==="revisions"&&this._renderSidebar()}catch(n){i===this._loadSeq&&this._tab==="revisions"&&this._toast(n.message||"History unavailable")}}_clearUnderlay(){this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=null;let t=this.shadowRoot.getElementById("underlayLayer");t&&(t.hidden=!0),this.shadowRoot.getElementById("underlayImg")?.removeAttribute("src")}_scheduleAutoSaveDraft(){this._activePlanId&&(this._pendingDraft={plan_id:this._activePlanId,plan:this._controller.plan},clearTimeout(this._saveTimer),this._saveTimer=setTimeout(()=>this._flushDraft(),650))}_flushDraft(){return clearTimeout(this._saveTimer),this._saving?this._saving:this._pendingDraft?(this._saving=this._savePendingDrafts().finally(()=>{this._saving=null}),this._saving):Promise.resolve(!0)}async _savePendingDrafts(){try{for(;this._pendingDraft;){let t=this._pendingDraft,i=await this._hass.callWS({type:"house_control/plans/save_draft",...t,expected_revision:this._serverRevision});this._serverRevision=i.revision,i.plan?.metadata&&this._controller.plan===t.plan&&(this._controller.plan.metadata=i.plan.metadata),t===this._pendingDraft&&(this._pendingDraft=null)}return this._saveError=!1,this._hasDraft=!0,this._planSource="draft",this.isConnected&&(this._updateTopbarState(),this._refreshRevisions(this._activePlanId),this._toast(this._tr("\u4FEE\u6539\u5DF2\u81EA\u52A8\u4FDD\u5B58\u81F3\u8349\u7A3F","Saved changes to draft"))),!0}catch(t){return this._saveError=!0,this._updateSyncNotice(),this.isConnected&&t.code==="REVISION_CONFLICT"?this._openConfirmModal({title:this._tr("\u8349\u7A3F\u7248\u672C\u51B2\u7A81","Draft changed elsewhere"),message:this._tr("\u4F60\u7684\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58\u3002\u53D6\u6D88\u540E\u53EF\u5728\u300C\u5BF9\u7167\u6237\u578B\u56FE\u300D\u5BFC\u51FA\u526F\u672C\uFF0C\u6216\u653E\u5F03\u672C\u5730\u4FEE\u6539\u5E76\u91CD\u65B0\u52A0\u8F7D\u3002","Changes were not saved. Cancel to export a copy under Tools, or discard local edits and reload."),confirmLabel:this._tr("\u653E\u5F03\u672C\u5730\u4FEE\u6539\u5E76\u91CD\u65B0\u52A0\u8F7D","Discard local edits and reload"),danger:!0,onConfirm:async()=>{await this._loadHAPlan(this._activePlanId,{discardLocal:!0})}}):this._toast(t.message||this._tr("\u8349\u7A3F\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5","Save failed. Please retry.")),!1}}_renderRoomChips(){let t=this.shadowRoot.getElementById("roomChips");if(!t||!this._controller)return;t.replaceChildren();let i=this._controller.plan.floors||[],n=i.find(r=>r.id===this._scene?.floorId)||i[0];if(i.length>1&&this._scene){let r=document.createElement("select");r.className="ctrl",r.setAttribute("aria-label",this._tr("\u697C\u5C42","Floor"));for(let s of i)r.add(new Option(s.name||s.id,s.id));r.value=n.id,r.onchange=()=>{this._focusedRoomId=null,this._scene.setFloor(r.value),this._controller.select(null),this._refreshControls()},t.append(r)}let o=this._mode==="control"?!this._focusedRoomId:!this._controller.selected,a=document.createElement("button");a.className="btn"+(o?" active":""),a.textContent=this._tr("\u5168\u90E8","All"),a.onclick=()=>{this._focusedRoomId=null,this._scene?.focusRoom(null),this._mode==="edit"?this._controller.select(null):(this._renderRoomChips(),this._refreshControls())},t.append(a);for(let r of n?.rooms||[]){let s=this._mode==="control"?this._focusedRoomId===r.id:this._controller.selected?.kind==="room"&&this._controller.selected.id===r.id,l=document.createElement("button");l.className="btn"+(s?" active":""),l.textContent=r.name,l.onclick=()=>{this._mode==="control"?this._focusRoom(r.id):(this._scene?.focusRoom(r.id),this._controller.select({kind:"room",id:r.id}))},t.append(l)}this._revealActiveRoom()}_revealActiveRoom(){let t=this.shadowRoot.getElementById("roomChips"),i=t?.querySelector(".active");if(!i||!t.clientWidth)return;let n=t.getBoundingClientRect(),o=i.getBoundingClientRect();i===t.querySelector("button")?t.scrollLeft=0:o.left<n.left?t.scrollLeft+=o.left-n.left-4:o.right>n.right&&(t.scrollLeft+=o.right-n.right+4)}_renderSidebar(){let t=this.shadowRoot.getElementById("tabBody");!t||!this._controller||(this._formDirty=!1,this._remoteChanged=!1,this._updateSyncNotice(),this._tab==="edit"?this._renderEditTab(t):this._tab==="bindings"?this._renderBindingsTab(t):this._tab==="revisions"?this._renderRevisionsTab(t):this._renderToolsTab(t))}_renderEditTab(t){let i=this._controller.validation,n=i.stats||{rooms:0,walls:0,furniture:0,totalAreaM2:0,sharedWalls:0,openings:0},o=this._controller.findSelectedObject(),a=this._controller.plan.metadata?.uncertainItems||[],r=`<div class="tab-intro">${this._tr("\u8C03\u6574\u623F\u95F4\u540D\u79F0\u3001\u5730\u677F\u6750\u8D28\u3001\u5BB6\u5177\u4F4D\u7F6E\u5C3A\u5BF8\u4E0E\u6BD4\u4F8B\uFF0C\u5E76\u67E5\u770B\u6821\u9A8C\u7ED3\u679C\u3002","Edit room names, floor materials, furniture placement/size, scale, and validation.")}</div>`,s=this._activePlanId?this._hasDraft||this._pendingDraft?`<div class="draft-banner">
              <div style="font-size:12.5px;font-weight:600">${this._tr("\u5F53\u524D\u6B63\u5728\u9884\u89C8\u8349\u7A3F \xB7 \u786E\u8BA4\u65E0\u8BEF\u540E\u53D1\u5E03\u5230\u4EEA\u8868\u76D8","Viewing Draft \xB7 Confirm to publish live")}</div>
              <div class="row">
                <button class="btn primary" id="publishBtn">${this._tr("\u5B8C\u6210\u5E76\u53D1\u5E03","Publish")}</button>
                <button class="btn" id="repairBtn">${this._tr("\u81EA\u52A8\u4FEE\u590D","Repair")}</button>
                <button class="btn danger" id="discardBtn">${this._tr("\u653E\u5F03\u8349\u7A3F","Discard")}</button>
              </div>
            </div>`:`<div class="row" style="justify-content:space-between">
              <span class="badge ok">${this._tr("\u5DF2\u53D1\u5E03\u7248\u672C Published","Published")}</span>
              <span style="font-size:11.5px;color:var(--muted)">plan_id: <code>${w(this._activePlanId)}</code></span>
            </div>`:`<div class="draft-banner">
          <div style="font-size:12px">${this._tr("\u5F53\u524D\u4E3A\u5185\u7F6E\u793A\u4F8B\u3002\u70B9\u51FB\u4E0A\u65B9\u300C+ \u65B0\u5EFA\u300D\u6216\u76F4\u63A5\u8BA9\u8FDE\u63A5 HA MCP \u7684 AI \u6839\u636E\u6237\u578B\u56FE\u751F\u6210\u4F60\u7684\u4F4F\u5B85\u3002","Viewing built-in sample. Click + New or ask your MCP AI client to model your home.")}</div>
        </div>`,l="";if(!o)l=`
        <h3>${this._tr("\u7F16\u8F91\u6A21\u578B","Edit Model")}</h3>
        <div style="color:var(--muted);font-size:12px">${this._tr("\u70B9\u51FB 3D \u6A21\u578B\u4E2D\u7684\u623F\u95F4\u6216\u5BB6\u5177\u5373\u53EF\u7F16\u8F91\uFF1B\u62D6\u52A8\u5DF2\u9009\u4E2D\u7684\u5BB6\u5177\u53EF\u5728\u5730\u9762\u5E73\u79FB\u3002","Click any room or furniture to edit; drag selected furniture on the floor.")}</div>
        <div class="field"><label>${this._tr("\u5168\u5C4B\u5730\u677F","All Floors")}</label>
          <select class="ctrl" id="allFloorMat">
            ${Object.values(me).map(c=>`<option value="${c.id}">${c.zh} (${c.name})</option>`).join("")}
          </select>
        </div>
        <div class="row"><button class="btn primary" id="applyAllFloorBtn">${this._tr("\u5E94\u7528\u5230\u6240\u6709\u623F\u95F4","Apply to all rooms")}</button></div>
        <div class="field"><label>${this._tr("\u6BD4\u4F8B\u6821\u51C6","Scale")}</label><input class="ctrl" id="scaleFactorIn" type="number" step="0.01" value="1.00" min="0.2" max="5"></div>
        <div class="row"><button class="btn" id="applyScaleBtn">${this._tr("\u6309\u500D\u7387\u6821\u51C6\u6BD4\u4F8B","Calibrate scale")}</button></div>
      `;else if(o.kind==="room"){let c=o.object;l=`
        <h3>${this._tr("\u623F\u95F4","Room")} \xB7 ${w(c.id)}</h3>
        <div class="field"><label>${this._tr("\u540D\u79F0","Name")}</label><input class="ctrl" id="roomNameIn" value="${w(c.name)}"></div>
        <div class="field"><label>${this._tr("\u5730\u677F","Floor")}</label>
          <select class="ctrl" id="roomMatIn">
            ${Object.values(me).map(p=>`<option value="${p.id}" ${p.id===c.floorMaterial?"selected":""}>${p.zh} (${p.name})</option>`).join("")}
          </select>
        </div>
        <div class="field"><label>${this._tr("\u5899\u9762","Wall")}</label>
          <select class="ctrl" id="roomWallMatIn">
            ${Object.values(je).map(p=>`<option value="${p.id}" ${p.id===(c.wallMaterial||"warm_white")?"selected":""}>${p.zh} (${p.name})</option>`).join("")}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="saveRoomBtn">${this._tr("\u4FDD\u5B58\u4FEE\u6539","Apply")}</button>
          <button class="btn danger" id="delObjBtn">${this._tr("\u5220\u9664\u623F\u95F4","Delete")}</button>
        </div>
      `}else if(o.kind==="furniture"){let c=o.object,p=i.normalized?.floors.find(f=>f.id===o.floorId)?.furniture.find(f=>f.id===c.id)?.dimensions||c.dimensions||{};l=`
        <h3>${this._tr("\u5BB6\u5177","Furniture")} \xB7 ${w(c.id)}</h3>
        <div class="grid-2">
          <label style="font-size:11px;color:var(--muted)">X (m)<input class="ctrl" id="fx" type="number" step="0.05" value="${c.position[0]}"></label>
          <label style="font-size:11px;color:var(--muted)">Z (m)<input class="ctrl" id="fz" type="number" step="0.05" value="${c.position[1]}"></label>
        </div>
        <div class="grid-3">
          <label style="font-size:11px;color:var(--muted)">W<input class="ctrl" id="fw" type="number" step="0.05" value="${p.width}"></label>
          <label style="font-size:11px;color:var(--muted)">D<input class="ctrl" id="fd" type="number" step="0.05" value="${p.depth}"></label>
          <label style="font-size:11px;color:var(--muted)">H<input class="ctrl" id="fh" type="number" step="0.05" value="${p.height}"></label>
        </div>
        <div class="field"><label>${this._tr("\u65CB\u8F6C","Rot")}</label><input class="ctrl" id="frot" type="number" step="15" value="${c.rotation??0}"></div>
        <div class="row">
          <button class="btn" id="rotMinus">-90\xB0</button>
          <button class="btn" id="rotPlus">+90\xB0</button>
          <button class="btn primary" id="applyFurnBtn">${this._tr("\u5E94\u7528","Apply")}</button>
          <button class="btn danger" id="delObjBtn">${this._tr("\u5220\u9664","Delete")}</button>
        </div>
      `}let d=i.valid?`<span class="badge ok">\u2713 ${this._tr("\u6821\u9A8C\u901A\u8FC7","Valid")}</span>`:`<span class="badge err">${i.errorCount} Errors</span>`,h=[...i.issues.map(c=>`<div class="issue ${c.severity}"><b>${w(c.code)}</b>: ${w(c.message)}<small>${w(c.suggestion||"")}</small></div>`),...a.map(c=>`<div class="issue"><b>${this._tr("\u5F85\u786E\u8BA4","Uncertain")}</b>: ${w(c.message)}</div>`)].join("")||`<div class="issue">${this._tr("\u65E0\u51E0\u4F55\u6216\u7ED3\u6784\u9519\u8BEF\u3002","No validation issues.")}</div>`;t.innerHTML=`
      ${r}
      ${s}
      <section class="card">
        <h3>${this._tr("\u6A21\u578B\u6982\u89C8","Summary")}</h3>
        <div class="stats">
          <div class="stat"><b>${n.totalAreaM2}\u33A1</b><span>${this._tr("\u603B\u9762\u79EF","Area")}</span></div>
          <div class="stat"><b>${n.rooms}</b><span>${this._tr("\u623F\u95F4","Rooms")}</span></div>
          <div class="stat"><b>${n.furniture}</b><span>${this._tr("\u5BB6\u5177","Items")}</span></div>
        </div>
        <div class="row">
          <button class="btn" id="undoBtn" ${this._controller.canUndo?"":"disabled"}>${this._tr("\u64A4\u9500","Undo")}</button>
          <button class="btn" id="redoBtn" ${this._controller.canRedo?"":"disabled"}>${this._tr("\u91CD\u505A","Redo")}</button>
        </div>
      </section>
      <section class="card">${l}</section>
      <section class="card"><h3>${this._tr("\u6821\u9A8C\u4E0E\u5F85\u786E\u8BA4","Validation")} ${d}</h3><div class="issue-list">${h}</div></section>
    `,t.querySelector("#undoBtn").onclick=()=>this._controller.undo(),t.querySelector("#redoBtn").onclick=()=>this._controller.redo(),t.querySelector("#publishBtn")&&(t.querySelector("#publishBtn").onclick=()=>this._confirmPublish({exitAfterPublish:!1})),t.querySelector("#repairBtn")&&(t.querySelector("#repairBtn").onclick=()=>{let c=this._controller.repair();this._toast(this._tr(`\u81EA\u52A8\u4FEE\u590D\u5B8C\u6210\uFF08${c.repairCount} \u9879\uFF09`,`Repaired ${c.repairCount} item(s)`))}),t.querySelector("#discardBtn")&&(t.querySelector("#discardBtn").onclick=()=>{this._openConfirmModal({title:this._tr("\u653E\u5F03\u672A\u53D1\u5E03\u8349\u7A3F","Discard Draft"),message:this._tr(`\u786E\u8BA4\u653E\u5F03\u300C${this._activePlanId}\u300D\u5F53\u524D\u7684\u672A\u53D1\u5E03\u8349\u7A3F\uFF1F\u5DF2\u53D1\u5E03\u7684\u6B63\u5F0F\u7248\u672C\u4E0D\u4F1A\u53D7\u5F71\u54CD\u3002`,`Discard the active draft for "${this._activePlanId}"? Your published plan will not be affected.`),confirmLabel:this._tr("\u786E\u8BA4\u653E\u5F03","Discard"),danger:!0,onConfirm:async()=>{await this._commitPlanAction(this._activePlanId,"discard_draft")&&this._toast(this._tr("\u8349\u7A3F\u5DF2\u653E\u5F03","Draft discarded"))}})}),t.querySelector("#applyAllFloorBtn")&&(t.querySelector("#applyAllFloorBtn").onclick=()=>this._controller.setAllFloorMaterial(t.querySelector("#allFloorMat").value),t.querySelector("#applyScaleBtn").onclick=()=>{let c=parseFloat(t.querySelector("#scaleFactorIn").value);Number.isFinite(c)&&c>0&&c!==1&&this._controller.calibrateScale({factor:c})}),t.querySelector("#saveRoomBtn")&&(t.querySelector("#saveRoomBtn").onclick=()=>{this._controller.dispatch({op:"update_room",roomId:o.object.id,name:t.querySelector("#roomNameIn").value.trim()||o.object.name,floorMaterial:t.querySelector("#roomMatIn").value,wallMaterial:t.querySelector("#roomWallMatIn").value})},t.querySelector("#delObjBtn").onclick=()=>this._controller.deleteSelected()),t.querySelector("#applyFurnBtn")&&(t.querySelector("#rotMinus").onclick=()=>this._controller.rotateFurniture(o.object.id,{delta:-90}),t.querySelector("#rotPlus").onclick=()=>this._controller.rotateFurniture(o.object.id,{delta:90}),t.querySelector("#applyFurnBtn").onclick=()=>ui(this._controller,o.object.id,t),t.querySelector("#delObjBtn").onclick=()=>this._controller.deleteSelected())}_renderBindingsTab(t){let i=`<div class="tab-intro">${this._tr("\u5C06\u6237\u578B\u4E2D\u7684\u623F\u95F4\u4E0E\u706F\u5177\u951A\u70B9\u7ED1\u5B9A\u5230 Home Assistant \u533A\u57DF\u4E0E\u771F\u5B9E\u706F\u5149\u5B9E\u4F53\u3002","Link rooms and light anchors in your plan to real Home Assistant areas and light entities.")}</div>`;if(!this._activePlanId){t.innerHTML=`${i}<section class="card"><h3>${this._tr("\u8BBE\u5907\u7ED1\u5B9A","HA Bindings")}</h3><p style="color:var(--muted);font-size:12.5px">${this._tr("\u8BF7\u5148\u9009\u62E9\u6216\u521B\u5EFA\u4E00\u4E2A\u5DF2\u4FDD\u5B58\u7684 HA \u6237\u578B\u540E\u518D\u7ED1\u5B9A Home Assistant \u533A\u57DF\u4E0E\u706F\u5177\u3002","Select or create a saved HA plan first.")}</p></section>`;return}let n=(this._haContext.entities||[]).filter(d=>d.domain==="light"||d.domain==="switch"),o=this._haContext.areas||[],a=(this._controller.plan.floors||[]).flatMap(d=>d.rooms||[]),r=(this._controller.plan.floors||[]).flatMap(d=>(d.deviceAnchors||[]).filter(h=>h.kind==="light")),s=a.map(d=>{let h=this._areaBindings[d.id]||this._suggestions?.roomMatches?.find(c=>c.roomId===d.id)?.suggestedHaAreaId||"";return`<div class="bind-row">
        <b>${w(d.name)} <small>(${w(d.id)})</small></b>
        <select class="ctrl" data-area-room="${w(d.id)}">
          <option value="">\u2014 ${this._tr("\u672A\u7ED1\u5B9A\u533A\u57DF","Unassigned")} \u2014</option>
          ${o.map(c=>`<option value="${w(c.area_id)}" ${c.area_id===h?"selected":""}>${w(c.name)} (${w(c.area_id)})</option>`).join("")}
        </select>
      </div>`}).join(""),l=r.map(d=>{let h=this._bindings[d.id]||this._suggestions?.entitySuggestions?.find(c=>c.anchorId===d.id)?.entityId||"";return`<div class="bind-row">
        <b>${w(d.name||d.id)} <small>(${w(d.id)})</small></b>
        <select class="ctrl" data-entity-anchor="${w(d.id)}">
          <option value="">\u2014 ${this._tr("\u672A\u7ED1\u5B9A\u706F\u5177\uFF08\u6F14\u793A\uFF09","Unbound")} \u2014</option>
          ${n.map(c=>`<option value="${w(c.entity_id)}" ${c.entity_id===h?"selected":""}>${w(c.name)} (${w(c.entity_id)})</option>`).join("")}
        </select>
      </div>`}).join("")||`<div style="color:var(--muted);font-size:12px">${this._tr("\u6B64\u6237\u578B\u6682\u65E0\u706F\u5177\u951A\u70B9\uFF08\u53EF\u5728 AI \u5BF9\u8BDD\u4E2D\u8BA9 AI \u6DFB\u52A0\u5404\u623F\u95F4\u706F\u5149\u951A\u70B9\uFF09\u3002","No light anchors yet.")}</div>`;t.innerHTML=`
      ${i}
      <section class="card">
        <h3>${this._tr("\u667A\u80FD\u5339\u914D\u5EFA\u8BAE","Auto-Match HA Registry")}</h3>
        <div style="font-size:12px;color:var(--muted)">${this._tr("\u7ED1\u5B9A\u5173\u7CFB\u72EC\u7ACB\u4FDD\u5B58\uFF0CAI \u4E0D\u4F1A\u81EA\u52A8\u83B7\u53D6\u8BBE\u5907\u63A7\u5236\u6743\uFF0C\u9700\u4F60\u786E\u8BA4\u5E76\u4FDD\u5B58\u540E\u624D\u751F\u6548\u3002","Bindings are stored separately and only activate after you confirm and save.")}</div>
        <div class="row">
          <button class="btn" id="suggestBtn">${this._tr("\u81EA\u52A8\u5339\u914D HA \u533A\u57DF/\u706F\u5177","Suggest Matches")}</button>
          <button class="btn primary" id="saveBindBtn">${this._tr("\u786E\u8BA4\u5E76\u4FDD\u5B58\u7ED1\u5B9A","Confirm & Save")}</button>
        </div>
      </section>
      <section class="card"><h3>${this._tr("\u706F\u5177\u5B9E\u4F53\u7ED1\u5B9A","Light Entity Bindings")}</h3>${l}</section>
      <section class="card"><h3>${this._tr("\u623F\u95F4 \u2194 HA \u533A\u57DF\u6620\u5C04","Room \u2194 HA Area")}</h3>${s}</section>
    `,t.querySelector("#suggestBtn").onclick=async()=>{try{let d=this._activePlanId;if(!await this._flushDraft()||d!==this._activePlanId)return;let h=await this._hass.callWS({type:"house_control/bindings/suggest",plan_id:d});if(this._activePlanId!==d||this._tab!=="bindings")return;this._suggestions=h,this._toast(this._tr("\u5DF2\u751F\u6210\u4E2D\u82F1\u6587\u5339\u914D\u5EFA\u8BAE\uFF0C\u8BF7\u6838\u5BF9\u540E\u70B9\u300C\u786E\u8BA4\u5E76\u4FDD\u5B58\u7ED1\u5B9A\u300D","Suggestions generated! Review and click Confirm & Save.")),this._renderBindingsTab(t)}catch(d){this._toast(d.message||"Suggest failed")}},t.querySelector("#saveBindBtn").onclick=async()=>{let d={},h={};t.querySelectorAll("[data-area-room]").forEach(c=>{c.value&&(d[c.dataset.areaRoom]=c.value)}),t.querySelectorAll("[data-entity-anchor]").forEach(c=>{c.value&&(h[c.dataset.entityAnchor]=c.value)});try{let c=this._activePlanId;if(!await this._flushDraft()||c!==this._activePlanId)return;let p=await this._hass.callWS({type:"house_control/bindings/save",plan_id:c,area_bindings:d,entity_bindings:h});if(this._activePlanId!==c)return;this._suggestions=null,this._areaBindings=d,this._bindings=h,this._hasStaleBindings=p?.hasStaleBindings===!0,this._rebuildLightState(),this._toast(this._tr("\u7ED1\u5B9A\u5DF2\u4FDD\u5B58\uFF01\u4EEA\u8868\u76D8\u5361\u7247\u5C06\u81EA\u52A8\u540C\u6B65","Bindings saved!"))}catch(c){this._toast(c.message||"Save bindings failed")}}}_renderRevisionsTab(t){let i=`<div class="tab-intro">${this._tr("\u67E5\u770B\u5DF2\u53D1\u5E03\u7684\u5386\u53F2\u5FEB\u7167\uFF0C\u53EF\u968F\u65F6\u5C06\u4EFB\u610F\u65E7\u7248\u672C\u6062\u590D\u5230\u8349\u7A3F\u91CD\u65B0\u7F16\u8F91\u3002","Browse saved snapshots and restore any previous revision back to draft.")}</div>`;if(!this._activePlanId){t.innerHTML=`${i}<section class="card"><h3>${this._tr("\u5386\u53F2\u7248\u672C","Revisions")}</h3><p style="color:var(--muted);font-size:12px">${this._tr("\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u5DF2\u4FDD\u5B58\u7684\u6237\u578B\u3002","Select a saved plan first.")}</p></section>`;return}let n=this._revisions.map(o=>`
      <div class="rev-row">
        <div><b>${w(o.revisionId)}</b> \xB7 r${o.planRevision}<div style="font-size:11px;color:var(--muted)">${w(o.reason)} \xB7 ${w((o.createdAt||"").slice(0,19).replace("T"," "))}</div></div>
        <button class="btn" data-restore="${w(o.revisionId)}">${this._tr("\u6062\u590D","Restore")}</button>
      </div>
    `).join("")||`<div style="color:var(--muted);font-size:12px">${this._tr("\u6682\u65E0\u5386\u53F2\u5FEB\u7167\u3002","No revisions yet.")}</div>`;t.innerHTML=`${i}<section class="card"><h3>${this._tr("\u7248\u672C\u5386\u53F2\u4E0E\u56DE\u6EDA","Revision History")}</h3>${n}</section>`,t.querySelectorAll("[data-restore]").forEach(o=>{o.onclick=async()=>{let a=o.dataset.restore,r=this._activePlanId;this._openConfirmModal({title:this._tr("\u6062\u590D\u5386\u53F2\u7248\u672C","Restore revision"),message:this._tr(`\u7528 ${a} \u66FF\u6362\u5F53\u524D\u8349\u7A3F\uFF1F\u5DF2\u53D1\u5E03\u7248\u672C\u4E0D\u53D7\u5F71\u54CD\u3002`,`Replace the draft with ${a}? The published version stays unchanged.`),confirmLabel:this._tr("\u6062\u590D\u4E3A\u8349\u7A3F","Restore draft"),onConfirm:async()=>{await this._commitPlanAction(r,"restore",{revision_id:a})&&this._toast(this._tr(`\u5DF2\u5C06 ${a} \u6062\u590D\u4E3A\u8349\u7A3F`,`Restored ${a} to draft`))}})}})}_renderToolsTab(t){let i=`<div class="tab-intro">${this._tr("\u5728\u672C\u5730\u53E0\u52A0\u539F\u6237\u578B\u56FE\u6838\u5BF9\u5C3A\u5BF8\u6BD4\u4F8B\uFF0C\u6216\u5BFC\u5165\u5BFC\u51FA JSON / YAML \u6237\u578B\u6587\u4EF6\u3002","Overlay your original floor plan locally to verify proportions, or import/export JSON & YAML.")}</div>`;t.innerHTML=`
      ${i}
      <section class="card">
        <h3>${this._tr("\u539F\u6237\u578B\u56FE\u53E0\u5C42\u6838\u5BF9\uFF08\u4EC5\u672C\u5730\uFF09","Local Floor Plan Underlay")}</h3>
        <div style="font-size:12px;color:var(--muted)">${this._tr("\u5728\u4FEF\u89C6\u56FE\u4E0B\u53E0\u52A0\u4F60\u7684\u539F\u6237\u578B\u56FE\u7247\u6838\u5BF9\u5C3A\u5BF8\u4E0E\u5899\u4F53\u3002\u56FE\u7247\u4EC5\u4FDD\u7559\u5728\u6D4F\u89C8\u5668\u5185\u5B58\uFF0C\u7EDD\u4E0D\u4E0A\u4F20\u670D\u52A1\u5668\u3002","Overlay your original floor plan image in Top View to verify accuracy. Stays 100% local in browser memory.")}</div>
        <div class="row">
          <button class="btn" id="pickUnderlayBtn">${this._tr("\u9009\u62E9\u6237\u578B\u56FE\u7247","Pick Image")}</button>
          <button class="btn danger" id="clearUnderlayBtn" ${this._underlayUrl?"":"disabled"}>${this._tr("\u6E05\u9664\u5E95\u56FE","Clear")}</button>
          <input type="file" id="underlayInput" accept="image/*" hidden>
        </div>
        <div class="field"><label>${this._tr("\u900F\u660E\u5EA6","Opacity")}</label><input type="range" id="underlayOp" min="0.05" max="0.85" step="0.05" value="${this._underlayOpacity}"></div>
        <div class="field"><label>${this._tr("\u7F29\u653E","Scale")}</label><input type="range" id="underlaySc" min="0.4" max="2.0" step="0.02" value="${this._underlayScale}"></div>
      </section>
      <section class="card">
        <h3>${this._tr("JSON / YAML \u5BFC\u5165\u4E0E\u5BFC\u51FA","Import / Export")}</h3>
        <div class="row">
          <button class="btn" id="importBtn">${this._tr("\u5BFC\u5165\u5230\u8349\u7A3F","Import")}</button>
          <button class="btn" id="exportJsonBtn">${this._tr("\u5BFC\u51FA JSON","Export JSON")}</button>
          <button class="btn" id="exportYamlBtn">${this._tr("\u5BFC\u51FA YAML","Export YAML")}</button>
          <input type="file" id="planFileInput" accept=".json,.yaml,.yml" hidden>
        </div>
      </section>
    `;let n=()=>{let r=this.shadowRoot.getElementById("underlayLayer"),s=this.shadowRoot.getElementById("underlayImg");if(!this._underlayUrl){r.hidden=!0;return}r.hidden=!1,s.src=this._underlayUrl,s.style.opacity=String(this._underlayOpacity),s.style.transform=`scale(${this._underlayScale})`},o=t.querySelector("#underlayInput");t.querySelector("#pickUnderlayBtn").onclick=()=>o.click(),o.onchange=()=>{let r=o.files?.[0];r&&(this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=URL.createObjectURL(r),this._setView("top"),n(),this._renderToolsTab(t))},t.querySelector("#clearUnderlayBtn").onclick=()=>{this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=null,n(),this._renderToolsTab(t)},t.querySelector("#underlayOp").oninput=r=>{this._underlayOpacity=parseFloat(r.target.value),n()},t.querySelector("#underlaySc").oninput=r=>{this._underlayScale=parseFloat(r.target.value),n()};let a=t.querySelector("#planFileInput");t.querySelector("#importBtn").onclick=()=>a.click(),a.onchange=async()=>{let r=a.files?.[0];if(!r)return;a.value="";let s=this._importRequest={},l=this._controller.plan,d=this._loadSeq;try{let{plan:h,validation:c}=await li(r);if(s!==this._importRequest||d!==this._loadSeq||l!==this._controller?.plan)return;if(!c.normalized)throw new Error(c.errors[0]?.message||"Invalid plan");let p=this._activePlanId||h.id||"imported_home",f={plan:{...h,id:p}};this._activePlanId?this._openConfirmModal({title:this._tr("\u5BFC\u5165\u6237\u578B","Import plan"),message:this._tr(`\u5C06\u6587\u4EF6\u5BFC\u5165\u300C${p}\u300D\u5E76\u66FF\u6362\u5F53\u524D\u8349\u7A3F\uFF1F`,`Import this file and replace the draft for "${p}"?`),confirmLabel:this._tr("\u5BFC\u5165\u5230\u8349\u7A3F","Import draft"),onConfirm:()=>this._commitPlanAction(p,"save_draft",f)}):(await this._hass.callWS({type:"house_control/plans/save_draft",plan_id:p,expected_revision:0,...f}),await this._refreshPlanList(!1),await this._loadHAPlan(p))}catch(h){s===this._importRequest&&this._toast(h.message||"Import failed")}},t.querySelector("#exportJsonBtn").onclick=()=>gi(`${this._controller.plan.id}.json`,nt(this._controller.plan)),t.querySelector("#exportYamlBtn").onclick=()=>gi(`${this._controller.plan.id}.yaml`,si(this._controller.plan))}};customElements.get("house-control-panel")||customElements.define("house-control-panel",Re);
/*! Bundled license information:

js-yaml/dist/js-yaml.mjs:
  (*! js-yaml 4.1.1 https://github.com/nodeca/js-yaml @license MIT *)
*/
