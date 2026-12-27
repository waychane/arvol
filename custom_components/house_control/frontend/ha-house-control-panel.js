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

Earcut 3.0.2 · https://github.com/mapbox/earcut/tree/v3.0.2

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
import{Aa as B,Ba as Ee,Ca as Pe,Da as Le,Ea as Be,Fa as Me,Ga as Te,Ha as ne,Ia as Re,Ja as $e,Ka as Fe,La as Oe,Ma as De,Oa as He,Pa as Ne,Qa as M,Ra as W,Sa as qe,ua as ie,va as Ae,wa as te,xa as Se,za as Ce}from"./shared-2CQ3AN67.js";function ze(e,i,t){return Math.max(0,i)+(e>0&&Math.abs(t-e)<=2?e:0)}function Zi(e,i,t,n){let o=Math.max(0,e);return n&&(!t||t>=i-1)?`calc(100dvh - ${o}px)`:Math.max(0,(t||i)-o)+"px"}function je(e,i,t){let n=window.visualViewport,o=window.CSS?.supports("height","100dvh"),a=i.querySelector("#haMenuBtn"),r=i.querySelector(".rail-probe"),l,s,c,h=()=>{l=0;let m=e.getBoundingClientRect(),x=document.documentElement.clientWidth;if(!x||!m.width||n&&Math.abs(n.scale-1)>.01)return;let g=window.screen.width-x,ee=r.offsetHeight,Ie=r.offsetWidth;i.classList.toggle("has-rail",!!(ee||Ie)),i.style.setProperty("--hc-left",ze(ee,m.left,g)+"px"),i.style.setProperty("--hc-right",ze(Ie,x-m.right,g)+"px"),(n?.height||window.innerHeight)>m.top&&e.style.setProperty("--hc-height",Zi(m.top,window.innerHeight,n?.height,o)),a.hidden=!e.narrow&&m.left>=44&&Math.abs(m.left-ee)>2},d=()=>{l||(l=requestAnimationFrame(h))},p=()=>{d(),clearTimeout(s),clearTimeout(c),s=setTimeout(u,150),c=setTimeout(()=>{u(),t()},750)};function u(){l&&cancelAnimationFrame(l),h()}let _=new ResizeObserver(p);for(let m of[e,i,r])_.observe(m);let b=[[window,"resize"],[window,"orientationchange"],[window,"pageshow"],[document,"visibilitychange"],[n,"resize"],[n,"scroll"]];for(let[m,x]of b)m?.addEventListener(x,p);return h(),p(),{settle:p,dispose(){_.disconnect();for(let[m,x]of b)m?.removeEventListener(x,p);cancelAnimationFrame(l),clearTimeout(s),clearTimeout(c)}}}var Ue=`/* Minimalist Scandinavian architectural studio styling (Natural / Architectural / Night) */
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
`;function ai(e){return typeof e>"u"||e===null}function it(e){return typeof e=="object"&&e!==null}function tt(e){return Array.isArray(e)?e:ai(e)?[]:[e]}function nt(e,i){var t,n,o,a;if(i)for(a=Object.keys(i),t=0,n=a.length;t<n;t+=1)o=a[t],e[o]=i[o];return e}function ot(e,i){var t="",n;for(n=0;n<i;n+=1)t+=e;return t}function rt(e){return e===0&&Number.NEGATIVE_INFINITY===1/e}var at=ai,lt=it,st=tt,dt=ot,ct=rt,ht=nt,w={isNothing:at,isObject:lt,toArray:st,repeat:dt,isNegativeZero:ct,extend:ht};function li(e,i){var t="",n=e.reason||"(unknown reason)";return e.mark?(e.mark.name&&(t+='in "'+e.mark.name+'" '),t+="("+(e.mark.line+1)+":"+(e.mark.column+1)+")",!i&&e.mark.snippet&&(t+=`

`+e.mark.snippet),n+" "+t):n}function q(e,i){Error.call(this),this.name="YAMLException",this.reason=e,this.mark=i,this.message=li(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}q.prototype=Object.create(Error.prototype);q.prototype.constructor=q;q.prototype.toString=function(i){return this.name+": "+li(this,i)};var A=q;function oe(e,i,t,n,o){var a="",r="",l=Math.floor(o/2)-1;return n-i>l&&(a=" ... ",i=n-l+a.length),t-n>l&&(r=" ...",t=n+l-r.length),{str:a+e.slice(i,t).replace(/\t/g,"\u2192")+r,pos:n-i+a.length}}function re(e,i){return w.repeat(" ",i-e.length)+e}function pt(e,i){if(i=Object.create(i||null),!e.buffer)return null;i.maxLength||(i.maxLength=79),typeof i.indent!="number"&&(i.indent=1),typeof i.linesBefore!="number"&&(i.linesBefore=3),typeof i.linesAfter!="number"&&(i.linesAfter=2);for(var t=/\r?\n|\r|\0/g,n=[0],o=[],a,r=-1;a=t.exec(e.buffer);)o.push(a.index),n.push(a.index+a[0].length),e.position<=a.index&&r<0&&(r=n.length-2);r<0&&(r=n.length-1);var l="",s,c,h=Math.min(e.line+i.linesAfter,o.length).toString().length,d=i.maxLength-(i.indent+h+3);for(s=1;s<=i.linesBefore&&!(r-s<0);s++)c=oe(e.buffer,n[r-s],o[r-s],e.position-(n[r]-n[r-s]),d),l=w.repeat(" ",i.indent)+re((e.line-s+1).toString(),h)+" | "+c.str+`
`+l;for(c=oe(e.buffer,n[r],o[r],e.position,d),l+=w.repeat(" ",i.indent)+re((e.line+1).toString(),h)+" | "+c.str+`
`,l+=w.repeat("-",i.indent+h+3+c.pos)+`^
`,s=1;s<=i.linesAfter&&!(r+s>=o.length);s++)c=oe(e.buffer,n[r+s],o[r+s],e.position-(n[r]-n[r+s]),d),l+=w.repeat(" ",i.indent)+re((e.line+s+1).toString(),h)+" | "+c.str+`
`;return l.replace(/\n$/,"")}var ut=pt,ft=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],mt=["scalar","sequence","mapping"];function _t(e){var i={};return e!==null&&Object.keys(e).forEach(function(t){e[t].forEach(function(n){i[String(n)]=t})}),i}function gt(e,i){if(i=i||{},Object.keys(i).forEach(function(t){if(ft.indexOf(t)===-1)throw new A('Unknown option "'+t+'" is met in definition of "'+e+'" YAML type.')}),this.options=i,this.tag=e,this.kind=i.kind||null,this.resolve=i.resolve||function(){return!0},this.construct=i.construct||function(t){return t},this.instanceOf=i.instanceOf||null,this.predicate=i.predicate||null,this.represent=i.represent||null,this.representName=i.representName||null,this.defaultStyle=i.defaultStyle||null,this.multi=i.multi||!1,this.styleAliases=_t(i.styleAliases||null),mt.indexOf(this.kind)===-1)throw new A('Unknown kind "'+this.kind+'" is specified for "'+e+'" YAML type.')}var k=gt;function Ye(e,i){var t=[];return e[i].forEach(function(n){var o=t.length;t.forEach(function(a,r){a.tag===n.tag&&a.kind===n.kind&&a.multi===n.multi&&(o=r)}),t[o]=n}),t}function bt(){var e={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}},i,t;function n(o){o.multi?(e.multi[o.kind].push(o),e.multi.fallback.push(o)):e[o.kind][o.tag]=e.fallback[o.tag]=o}for(i=0,t=arguments.length;i<t;i+=1)arguments[i].forEach(n);return e}function le(e){return this.extend(e)}le.prototype.extend=function(i){var t=[],n=[];if(i instanceof k)n.push(i);else if(Array.isArray(i))n=n.concat(i);else if(i&&(Array.isArray(i.implicit)||Array.isArray(i.explicit)))i.implicit&&(t=t.concat(i.implicit)),i.explicit&&(n=n.concat(i.explicit));else throw new A("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");t.forEach(function(a){if(!(a instanceof k))throw new A("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(a.loadKind&&a.loadKind!=="scalar")throw new A("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(a.multi)throw new A("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),n.forEach(function(a){if(!(a instanceof k))throw new A("Specified list of YAML types (or a single Type object) contains a non-Type object.")});var o=Object.create(le.prototype);return o.implicit=(this.implicit||[]).concat(t),o.explicit=(this.explicit||[]).concat(n),o.compiledImplicit=Ye(o,"implicit"),o.compiledExplicit=Ye(o,"explicit"),o.compiledTypeMap=bt(o.compiledImplicit,o.compiledExplicit),o};var si=le,di=new k("tag:yaml.org,2002:str",{kind:"scalar",construct:function(e){return e!==null?e:""}}),ci=new k("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(e){return e!==null?e:[]}}),hi=new k("tag:yaml.org,2002:map",{kind:"mapping",construct:function(e){return e!==null?e:{}}}),pi=new si({explicit:[di,ci,hi]});function vt(e){if(e===null)return!0;var i=e.length;return i===1&&e==="~"||i===4&&(e==="null"||e==="Null"||e==="NULL")}function yt(){return null}function xt(e){return e===null}var ui=new k("tag:yaml.org,2002:null",{kind:"scalar",resolve:vt,construct:yt,predicate:xt,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"});function wt(e){if(e===null)return!1;var i=e.length;return i===4&&(e==="true"||e==="True"||e==="TRUE")||i===5&&(e==="false"||e==="False"||e==="FALSE")}function kt(e){return e==="true"||e==="True"||e==="TRUE"}function It(e){return Object.prototype.toString.call(e)==="[object Boolean]"}var fi=new k("tag:yaml.org,2002:bool",{kind:"scalar",resolve:wt,construct:kt,predicate:It,represent:{lowercase:function(e){return e?"true":"false"},uppercase:function(e){return e?"TRUE":"FALSE"},camelcase:function(e){return e?"True":"False"}},defaultStyle:"lowercase"});function At(e){return 48<=e&&e<=57||65<=e&&e<=70||97<=e&&e<=102}function St(e){return 48<=e&&e<=55}function Ct(e){return 48<=e&&e<=57}function Et(e){if(e===null)return!1;var i=e.length,t=0,n=!1,o;if(!i)return!1;if(o=e[t],(o==="-"||o==="+")&&(o=e[++t]),o==="0"){if(t+1===i)return!0;if(o=e[++t],o==="b"){for(t++;t<i;t++)if(o=e[t],o!=="_"){if(o!=="0"&&o!=="1")return!1;n=!0}return n&&o!=="_"}if(o==="x"){for(t++;t<i;t++)if(o=e[t],o!=="_"){if(!At(e.charCodeAt(t)))return!1;n=!0}return n&&o!=="_"}if(o==="o"){for(t++;t<i;t++)if(o=e[t],o!=="_"){if(!St(e.charCodeAt(t)))return!1;n=!0}return n&&o!=="_"}}if(o==="_")return!1;for(;t<i;t++)if(o=e[t],o!=="_"){if(!Ct(e.charCodeAt(t)))return!1;n=!0}return!(!n||o==="_")}function Pt(e){var i=e,t=1,n;if(i.indexOf("_")!==-1&&(i=i.replace(/_/g,"")),n=i[0],(n==="-"||n==="+")&&(n==="-"&&(t=-1),i=i.slice(1),n=i[0]),i==="0")return 0;if(n==="0"){if(i[1]==="b")return t*parseInt(i.slice(2),2);if(i[1]==="x")return t*parseInt(i.slice(2),16);if(i[1]==="o")return t*parseInt(i.slice(2),8)}return t*parseInt(i,10)}function Lt(e){return Object.prototype.toString.call(e)==="[object Number]"&&e%1===0&&!w.isNegativeZero(e)}var mi=new k("tag:yaml.org,2002:int",{kind:"scalar",resolve:Et,construct:Pt,predicate:Lt,represent:{binary:function(e){return e>=0?"0b"+e.toString(2):"-0b"+e.toString(2).slice(1)},octal:function(e){return e>=0?"0o"+e.toString(8):"-0o"+e.toString(8).slice(1)},decimal:function(e){return e.toString(10)},hexadecimal:function(e){return e>=0?"0x"+e.toString(16).toUpperCase():"-0x"+e.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),Bt=new RegExp("^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function Mt(e){return!(e===null||!Bt.test(e)||e[e.length-1]==="_")}function Tt(e){var i,t;return i=e.replace(/_/g,"").toLowerCase(),t=i[0]==="-"?-1:1,"+-".indexOf(i[0])>=0&&(i=i.slice(1)),i===".inf"?t===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:i===".nan"?NaN:t*parseFloat(i,10)}var Rt=/^[-+]?[0-9]+e/;function $t(e,i){var t;if(isNaN(e))switch(i){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===e)switch(i){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===e)switch(i){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(w.isNegativeZero(e))return"-0.0";return t=e.toString(10),Rt.test(t)?t.replace("e",".e"):t}function Ft(e){return Object.prototype.toString.call(e)==="[object Number]"&&(e%1!==0||w.isNegativeZero(e))}var _i=new k("tag:yaml.org,2002:float",{kind:"scalar",resolve:Mt,construct:Tt,predicate:Ft,represent:$t,defaultStyle:"lowercase"}),gi=pi.extend({implicit:[ui,fi,mi,_i]}),bi=gi,vi=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),yi=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function Ot(e){return e===null?!1:vi.exec(e)!==null||yi.exec(e)!==null}function Dt(e){var i,t,n,o,a,r,l,s=0,c=null,h,d,p;if(i=vi.exec(e),i===null&&(i=yi.exec(e)),i===null)throw new Error("Date resolve error");if(t=+i[1],n=+i[2]-1,o=+i[3],!i[4])return new Date(Date.UTC(t,n,o));if(a=+i[4],r=+i[5],l=+i[6],i[7]){for(s=i[7].slice(0,3);s.length<3;)s+="0";s=+s}return i[9]&&(h=+i[10],d=+(i[11]||0),c=(h*60+d)*6e4,i[9]==="-"&&(c=-c)),p=new Date(Date.UTC(t,n,o,a,r,l,s)),c&&p.setTime(p.getTime()-c),p}function Ht(e){return e.toISOString()}var xi=new k("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:Ot,construct:Dt,instanceOf:Date,represent:Ht});function Nt(e){return e==="<<"||e===null}var wi=new k("tag:yaml.org,2002:merge",{kind:"scalar",resolve:Nt}),pe=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function qt(e){if(e===null)return!1;var i,t,n=0,o=e.length,a=pe;for(t=0;t<o;t++)if(i=a.indexOf(e.charAt(t)),!(i>64)){if(i<0)return!1;n+=6}return n%8===0}function zt(e){var i,t,n=e.replace(/[\r\n=]/g,""),o=n.length,a=pe,r=0,l=[];for(i=0;i<o;i++)i%4===0&&i&&(l.push(r>>16&255),l.push(r>>8&255),l.push(r&255)),r=r<<6|a.indexOf(n.charAt(i));return t=o%4*6,t===0?(l.push(r>>16&255),l.push(r>>8&255),l.push(r&255)):t===18?(l.push(r>>10&255),l.push(r>>2&255)):t===12&&l.push(r>>4&255),new Uint8Array(l)}function jt(e){var i="",t=0,n,o,a=e.length,r=pe;for(n=0;n<a;n++)n%3===0&&n&&(i+=r[t>>18&63],i+=r[t>>12&63],i+=r[t>>6&63],i+=r[t&63]),t=(t<<8)+e[n];return o=a%3,o===0?(i+=r[t>>18&63],i+=r[t>>12&63],i+=r[t>>6&63],i+=r[t&63]):o===2?(i+=r[t>>10&63],i+=r[t>>4&63],i+=r[t<<2&63],i+=r[64]):o===1&&(i+=r[t>>2&63],i+=r[t<<4&63],i+=r[64],i+=r[64]),i}function Ut(e){return Object.prototype.toString.call(e)==="[object Uint8Array]"}var ki=new k("tag:yaml.org,2002:binary",{kind:"scalar",resolve:qt,construct:zt,predicate:Ut,represent:jt}),Yt=Object.prototype.hasOwnProperty,Wt=Object.prototype.toString;function Vt(e){if(e===null)return!0;var i=[],t,n,o,a,r,l=e;for(t=0,n=l.length;t<n;t+=1){if(o=l[t],r=!1,Wt.call(o)!=="[object Object]")return!1;for(a in o)if(Yt.call(o,a))if(!r)r=!0;else return!1;if(!r)return!1;if(i.indexOf(a)===-1)i.push(a);else return!1}return!0}function Kt(e){return e!==null?e:[]}var Ii=new k("tag:yaml.org,2002:omap",{kind:"sequence",resolve:Vt,construct:Kt}),Gt=Object.prototype.toString;function Qt(e){if(e===null)return!0;var i,t,n,o,a,r=e;for(a=new Array(r.length),i=0,t=r.length;i<t;i+=1){if(n=r[i],Gt.call(n)!=="[object Object]"||(o=Object.keys(n),o.length!==1))return!1;a[i]=[o[0],n[o[0]]]}return!0}function Jt(e){if(e===null)return[];var i,t,n,o,a,r=e;for(a=new Array(r.length),i=0,t=r.length;i<t;i+=1)n=r[i],o=Object.keys(n),a[i]=[o[0],n[o[0]]];return a}var Ai=new k("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:Qt,construct:Jt}),Xt=Object.prototype.hasOwnProperty;function Zt(e){if(e===null)return!0;var i,t=e;for(i in t)if(Xt.call(t,i)&&t[i]!==null)return!1;return!0}function en(e){return e!==null?e:{}}var Si=new k("tag:yaml.org,2002:set",{kind:"mapping",resolve:Zt,construct:en}),ue=bi.extend({implicit:[xi,wi],explicit:[ki,Ii,Ai,Si]}),L=Object.prototype.hasOwnProperty,V=1,Ci=2,Ei=3,K=4,ae=1,tn=2,We=3,nn=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,on=/[\x85\u2028\u2029]/,rn=/[,\[\]\{\}]/,Pi=/^(?:!|!!|![a-z\-]+!)$/i,Li=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function Ve(e){return Object.prototype.toString.call(e)}function C(e){return e===10||e===13}function R(e){return e===9||e===32}function S(e){return e===9||e===32||e===10||e===13}function O(e){return e===44||e===91||e===93||e===123||e===125}function an(e){var i;return 48<=e&&e<=57?e-48:(i=e|32,97<=i&&i<=102?i-97+10:-1)}function ln(e){return e===120?2:e===117?4:e===85?8:0}function sn(e){return 48<=e&&e<=57?e-48:-1}function Ke(e){return e===48?"\0":e===97?"\x07":e===98?"\b":e===116||e===9?"	":e===110?`
`:e===118?"\v":e===102?"\f":e===114?"\r":e===101?"\x1B":e===32?" ":e===34?'"':e===47?"/":e===92?"\\":e===78?"\x85":e===95?"\xA0":e===76?"\u2028":e===80?"\u2029":""}function dn(e){return e<=65535?String.fromCharCode(e):String.fromCharCode((e-65536>>10)+55296,(e-65536&1023)+56320)}function Bi(e,i,t){i==="__proto__"?Object.defineProperty(e,i,{configurable:!0,enumerable:!0,writable:!0,value:t}):e[i]=t}var Mi=new Array(256),Ti=new Array(256);for(T=0;T<256;T++)Mi[T]=Ke(T)?1:0,Ti[T]=Ke(T);var T;function cn(e,i){this.input=e,this.filename=i.filename||null,this.schema=i.schema||ue,this.onWarning=i.onWarning||null,this.legacy=i.legacy||!1,this.json=i.json||!1,this.listener=i.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=e.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.firstTabInLine=-1,this.documents=[]}function Ri(e,i){var t={name:e.filename,buffer:e.input.slice(0,-1),position:e.position,line:e.line,column:e.position-e.lineStart};return t.snippet=ut(t),new A(i,t)}function f(e,i){throw Ri(e,i)}function G(e,i){e.onWarning&&e.onWarning.call(null,Ri(e,i))}var Ge={YAML:function(i,t,n){var o,a,r;i.version!==null&&f(i,"duplication of %YAML directive"),n.length!==1&&f(i,"YAML directive accepts exactly one argument"),o=/^([0-9]+)\.([0-9]+)$/.exec(n[0]),o===null&&f(i,"ill-formed argument of the YAML directive"),a=parseInt(o[1],10),r=parseInt(o[2],10),a!==1&&f(i,"unacceptable YAML version of the document"),i.version=n[0],i.checkLineBreaks=r<2,r!==1&&r!==2&&G(i,"unsupported YAML version of the document")},TAG:function(i,t,n){var o,a;n.length!==2&&f(i,"TAG directive accepts exactly two arguments"),o=n[0],a=n[1],Pi.test(o)||f(i,"ill-formed tag handle (first argument) of the TAG directive"),L.call(i.tagMap,o)&&f(i,'there is a previously declared suffix for "'+o+'" tag handle'),Li.test(a)||f(i,"ill-formed tag prefix (second argument) of the TAG directive");try{a=decodeURIComponent(a)}catch{f(i,"tag prefix is malformed: "+a)}i.tagMap[o]=a}};function P(e,i,t,n){var o,a,r,l;if(i<t){if(l=e.input.slice(i,t),n)for(o=0,a=l.length;o<a;o+=1)r=l.charCodeAt(o),r===9||32<=r&&r<=1114111||f(e,"expected valid JSON character");else nn.test(l)&&f(e,"the stream contains non-printable characters");e.result+=l}}function Qe(e,i,t,n){var o,a,r,l;for(w.isObject(t)||f(e,"cannot merge mappings; the provided source object is unacceptable"),o=Object.keys(t),r=0,l=o.length;r<l;r+=1)a=o[r],L.call(i,a)||(Bi(i,a,t[a]),n[a]=!0)}function D(e,i,t,n,o,a,r,l,s){var c,h;if(Array.isArray(o))for(o=Array.prototype.slice.call(o),c=0,h=o.length;c<h;c+=1)Array.isArray(o[c])&&f(e,"nested arrays are not supported inside keys"),typeof o=="object"&&Ve(o[c])==="[object Object]"&&(o[c]="[object Object]");if(typeof o=="object"&&Ve(o)==="[object Object]"&&(o="[object Object]"),o=String(o),i===null&&(i={}),n==="tag:yaml.org,2002:merge")if(Array.isArray(a))for(c=0,h=a.length;c<h;c+=1)Qe(e,i,a[c],t);else Qe(e,i,a,t);else!e.json&&!L.call(t,o)&&L.call(i,o)&&(e.line=r||e.line,e.lineStart=l||e.lineStart,e.position=s||e.position,f(e,"duplicated mapping key")),Bi(i,o,a),delete t[o];return i}function fe(e){var i;i=e.input.charCodeAt(e.position),i===10?e.position++:i===13?(e.position++,e.input.charCodeAt(e.position)===10&&e.position++):f(e,"a line break is expected"),e.line+=1,e.lineStart=e.position,e.firstTabInLine=-1}function y(e,i,t){for(var n=0,o=e.input.charCodeAt(e.position);o!==0;){for(;R(o);)o===9&&e.firstTabInLine===-1&&(e.firstTabInLine=e.position),o=e.input.charCodeAt(++e.position);if(i&&o===35)do o=e.input.charCodeAt(++e.position);while(o!==10&&o!==13&&o!==0);if(C(o))for(fe(e),o=e.input.charCodeAt(e.position),n++,e.lineIndent=0;o===32;)e.lineIndent++,o=e.input.charCodeAt(++e.position);else break}return t!==-1&&n!==0&&e.lineIndent<t&&G(e,"deficient indentation"),n}function X(e){var i=e.position,t;return t=e.input.charCodeAt(i),!!((t===45||t===46)&&t===e.input.charCodeAt(i+1)&&t===e.input.charCodeAt(i+2)&&(i+=3,t=e.input.charCodeAt(i),t===0||S(t)))}function me(e,i){i===1?e.result+=" ":i>1&&(e.result+=w.repeat(`
`,i-1))}function hn(e,i,t){var n,o,a,r,l,s,c,h,d=e.kind,p=e.result,u;if(u=e.input.charCodeAt(e.position),S(u)||O(u)||u===35||u===38||u===42||u===33||u===124||u===62||u===39||u===34||u===37||u===64||u===96||(u===63||u===45)&&(o=e.input.charCodeAt(e.position+1),S(o)||t&&O(o)))return!1;for(e.kind="scalar",e.result="",a=r=e.position,l=!1;u!==0;){if(u===58){if(o=e.input.charCodeAt(e.position+1),S(o)||t&&O(o))break}else if(u===35){if(n=e.input.charCodeAt(e.position-1),S(n))break}else{if(e.position===e.lineStart&&X(e)||t&&O(u))break;if(C(u))if(s=e.line,c=e.lineStart,h=e.lineIndent,y(e,!1,-1),e.lineIndent>=i){l=!0,u=e.input.charCodeAt(e.position);continue}else{e.position=r,e.line=s,e.lineStart=c,e.lineIndent=h;break}}l&&(P(e,a,r,!1),me(e,e.line-s),a=r=e.position,l=!1),R(u)||(r=e.position+1),u=e.input.charCodeAt(++e.position)}return P(e,a,r,!1),e.result?!0:(e.kind=d,e.result=p,!1)}function pn(e,i){var t,n,o;if(t=e.input.charCodeAt(e.position),t!==39)return!1;for(e.kind="scalar",e.result="",e.position++,n=o=e.position;(t=e.input.charCodeAt(e.position))!==0;)if(t===39)if(P(e,n,e.position,!0),t=e.input.charCodeAt(++e.position),t===39)n=e.position,e.position++,o=e.position;else return!0;else C(t)?(P(e,n,o,!0),me(e,y(e,!1,i)),n=o=e.position):e.position===e.lineStart&&X(e)?f(e,"unexpected end of the document within a single quoted scalar"):(e.position++,o=e.position);f(e,"unexpected end of the stream within a single quoted scalar")}function un(e,i){var t,n,o,a,r,l;if(l=e.input.charCodeAt(e.position),l!==34)return!1;for(e.kind="scalar",e.result="",e.position++,t=n=e.position;(l=e.input.charCodeAt(e.position))!==0;){if(l===34)return P(e,t,e.position,!0),e.position++,!0;if(l===92){if(P(e,t,e.position,!0),l=e.input.charCodeAt(++e.position),C(l))y(e,!1,i);else if(l<256&&Mi[l])e.result+=Ti[l],e.position++;else if((r=ln(l))>0){for(o=r,a=0;o>0;o--)l=e.input.charCodeAt(++e.position),(r=an(l))>=0?a=(a<<4)+r:f(e,"expected hexadecimal character");e.result+=dn(a),e.position++}else f(e,"unknown escape sequence");t=n=e.position}else C(l)?(P(e,t,n,!0),me(e,y(e,!1,i)),t=n=e.position):e.position===e.lineStart&&X(e)?f(e,"unexpected end of the document within a double quoted scalar"):(e.position++,n=e.position)}f(e,"unexpected end of the stream within a double quoted scalar")}function fn(e,i){var t=!0,n,o,a,r=e.tag,l,s=e.anchor,c,h,d,p,u,_=Object.create(null),b,m,x,g;if(g=e.input.charCodeAt(e.position),g===91)h=93,u=!1,l=[];else if(g===123)h=125,u=!0,l={};else return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=l),g=e.input.charCodeAt(++e.position);g!==0;){if(y(e,!0,i),g=e.input.charCodeAt(e.position),g===h)return e.position++,e.tag=r,e.anchor=s,e.kind=u?"mapping":"sequence",e.result=l,!0;t?g===44&&f(e,"expected the node content, but found ','"):f(e,"missed comma between flow collection entries"),m=b=x=null,d=p=!1,g===63&&(c=e.input.charCodeAt(e.position+1),S(c)&&(d=p=!0,e.position++,y(e,!0,i))),n=e.line,o=e.lineStart,a=e.position,H(e,i,V,!1,!0),m=e.tag,b=e.result,y(e,!0,i),g=e.input.charCodeAt(e.position),(p||e.line===n)&&g===58&&(d=!0,g=e.input.charCodeAt(++e.position),y(e,!0,i),H(e,i,V,!1,!0),x=e.result),u?D(e,l,_,m,b,x,n,o,a):d?l.push(D(e,null,_,m,b,x,n,o,a)):l.push(b),y(e,!0,i),g=e.input.charCodeAt(e.position),g===44?(t=!0,g=e.input.charCodeAt(++e.position)):t=!1}f(e,"unexpected end of the stream within a flow collection")}function mn(e,i){var t,n,o=ae,a=!1,r=!1,l=i,s=0,c=!1,h,d;if(d=e.input.charCodeAt(e.position),d===124)n=!1;else if(d===62)n=!0;else return!1;for(e.kind="scalar",e.result="";d!==0;)if(d=e.input.charCodeAt(++e.position),d===43||d===45)ae===o?o=d===43?We:tn:f(e,"repeat of a chomping mode identifier");else if((h=sn(d))>=0)h===0?f(e,"bad explicit indentation width of a block scalar; it cannot be less than one"):r?f(e,"repeat of an indentation width identifier"):(l=i+h-1,r=!0);else break;if(R(d)){do d=e.input.charCodeAt(++e.position);while(R(d));if(d===35)do d=e.input.charCodeAt(++e.position);while(!C(d)&&d!==0)}for(;d!==0;){for(fe(e),e.lineIndent=0,d=e.input.charCodeAt(e.position);(!r||e.lineIndent<l)&&d===32;)e.lineIndent++,d=e.input.charCodeAt(++e.position);if(!r&&e.lineIndent>l&&(l=e.lineIndent),C(d)){s++;continue}if(e.lineIndent<l){o===We?e.result+=w.repeat(`
`,a?1+s:s):o===ae&&a&&(e.result+=`
`);break}for(n?R(d)?(c=!0,e.result+=w.repeat(`
`,a?1+s:s)):c?(c=!1,e.result+=w.repeat(`
`,s+1)):s===0?a&&(e.result+=" "):e.result+=w.repeat(`
`,s):e.result+=w.repeat(`
`,a?1+s:s),a=!0,r=!0,s=0,t=e.position;!C(d)&&d!==0;)d=e.input.charCodeAt(++e.position);P(e,t,e.position,!1)}return!0}function Je(e,i){var t,n=e.tag,o=e.anchor,a=[],r,l=!1,s;if(e.firstTabInLine!==-1)return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=a),s=e.input.charCodeAt(e.position);s!==0&&(e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,f(e,"tab characters must not be used in indentation")),!(s!==45||(r=e.input.charCodeAt(e.position+1),!S(r))));){if(l=!0,e.position++,y(e,!0,-1)&&e.lineIndent<=i){a.push(null),s=e.input.charCodeAt(e.position);continue}if(t=e.line,H(e,i,Ei,!1,!0),a.push(e.result),y(e,!0,-1),s=e.input.charCodeAt(e.position),(e.line===t||e.lineIndent>i)&&s!==0)f(e,"bad indentation of a sequence entry");else if(e.lineIndent<i)break}return l?(e.tag=n,e.anchor=o,e.kind="sequence",e.result=a,!0):!1}function _n(e,i,t){var n,o,a,r,l,s,c=e.tag,h=e.anchor,d={},p=Object.create(null),u=null,_=null,b=null,m=!1,x=!1,g;if(e.firstTabInLine!==-1)return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=d),g=e.input.charCodeAt(e.position);g!==0;){if(!m&&e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,f(e,"tab characters must not be used in indentation")),n=e.input.charCodeAt(e.position+1),a=e.line,(g===63||g===58)&&S(n))g===63?(m&&(D(e,d,p,u,_,null,r,l,s),u=_=b=null),x=!0,m=!0,o=!0):m?(m=!1,o=!0):f(e,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),e.position+=1,g=n;else{if(r=e.line,l=e.lineStart,s=e.position,!H(e,t,Ci,!1,!0))break;if(e.line===a){for(g=e.input.charCodeAt(e.position);R(g);)g=e.input.charCodeAt(++e.position);if(g===58)g=e.input.charCodeAt(++e.position),S(g)||f(e,"a whitespace character is expected after the key-value separator within a block mapping"),m&&(D(e,d,p,u,_,null,r,l,s),u=_=b=null),x=!0,m=!1,o=!1,u=e.tag,_=e.result;else if(x)f(e,"can not read an implicit mapping pair; a colon is missed");else return e.tag=c,e.anchor=h,!0}else if(x)f(e,"can not read a block mapping entry; a multiline key may not be an implicit key");else return e.tag=c,e.anchor=h,!0}if((e.line===a||e.lineIndent>i)&&(m&&(r=e.line,l=e.lineStart,s=e.position),H(e,i,K,!0,o)&&(m?_=e.result:b=e.result),m||(D(e,d,p,u,_,b,r,l,s),u=_=b=null),y(e,!0,-1),g=e.input.charCodeAt(e.position)),(e.line===a||e.lineIndent>i)&&g!==0)f(e,"bad indentation of a mapping entry");else if(e.lineIndent<i)break}return m&&D(e,d,p,u,_,null,r,l,s),x&&(e.tag=c,e.anchor=h,e.kind="mapping",e.result=d),x}function gn(e){var i,t=!1,n=!1,o,a,r;if(r=e.input.charCodeAt(e.position),r!==33)return!1;if(e.tag!==null&&f(e,"duplication of a tag property"),r=e.input.charCodeAt(++e.position),r===60?(t=!0,r=e.input.charCodeAt(++e.position)):r===33?(n=!0,o="!!",r=e.input.charCodeAt(++e.position)):o="!",i=e.position,t){do r=e.input.charCodeAt(++e.position);while(r!==0&&r!==62);e.position<e.length?(a=e.input.slice(i,e.position),r=e.input.charCodeAt(++e.position)):f(e,"unexpected end of the stream within a verbatim tag")}else{for(;r!==0&&!S(r);)r===33&&(n?f(e,"tag suffix cannot contain exclamation marks"):(o=e.input.slice(i-1,e.position+1),Pi.test(o)||f(e,"named tag handle cannot contain such characters"),n=!0,i=e.position+1)),r=e.input.charCodeAt(++e.position);a=e.input.slice(i,e.position),rn.test(a)&&f(e,"tag suffix cannot contain flow indicator characters")}a&&!Li.test(a)&&f(e,"tag name cannot contain such characters: "+a);try{a=decodeURIComponent(a)}catch{f(e,"tag name is malformed: "+a)}return t?e.tag=a:L.call(e.tagMap,o)?e.tag=e.tagMap[o]+a:o==="!"?e.tag="!"+a:o==="!!"?e.tag="tag:yaml.org,2002:"+a:f(e,'undeclared tag handle "'+o+'"'),!0}function bn(e){var i,t;if(t=e.input.charCodeAt(e.position),t!==38)return!1;for(e.anchor!==null&&f(e,"duplication of an anchor property"),t=e.input.charCodeAt(++e.position),i=e.position;t!==0&&!S(t)&&!O(t);)t=e.input.charCodeAt(++e.position);return e.position===i&&f(e,"name of an anchor node must contain at least one character"),e.anchor=e.input.slice(i,e.position),!0}function vn(e){var i,t,n;if(n=e.input.charCodeAt(e.position),n!==42)return!1;for(n=e.input.charCodeAt(++e.position),i=e.position;n!==0&&!S(n)&&!O(n);)n=e.input.charCodeAt(++e.position);return e.position===i&&f(e,"name of an alias node must contain at least one character"),t=e.input.slice(i,e.position),L.call(e.anchorMap,t)||f(e,'unidentified alias "'+t+'"'),e.result=e.anchorMap[t],y(e,!0,-1),!0}function H(e,i,t,n,o){var a,r,l,s=1,c=!1,h=!1,d,p,u,_,b,m;if(e.listener!==null&&e.listener("open",e),e.tag=null,e.anchor=null,e.kind=null,e.result=null,a=r=l=K===t||Ei===t,n&&y(e,!0,-1)&&(c=!0,e.lineIndent>i?s=1:e.lineIndent===i?s=0:e.lineIndent<i&&(s=-1)),s===1)for(;gn(e)||bn(e);)y(e,!0,-1)?(c=!0,l=a,e.lineIndent>i?s=1:e.lineIndent===i?s=0:e.lineIndent<i&&(s=-1)):l=!1;if(l&&(l=c||o),(s===1||K===t)&&(V===t||Ci===t?b=i:b=i+1,m=e.position-e.lineStart,s===1?l&&(Je(e,m)||_n(e,m,b))||fn(e,b)?h=!0:(r&&mn(e,b)||pn(e,b)||un(e,b)?h=!0:vn(e)?(h=!0,(e.tag!==null||e.anchor!==null)&&f(e,"alias node should not have any properties")):hn(e,b,V===t)&&(h=!0,e.tag===null&&(e.tag="?")),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):s===0&&(h=l&&Je(e,m))),e.tag===null)e.anchor!==null&&(e.anchorMap[e.anchor]=e.result);else if(e.tag==="?"){for(e.result!==null&&e.kind!=="scalar"&&f(e,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+e.kind+'"'),d=0,p=e.implicitTypes.length;d<p;d+=1)if(_=e.implicitTypes[d],_.resolve(e.result)){e.result=_.construct(e.result),e.tag=_.tag,e.anchor!==null&&(e.anchorMap[e.anchor]=e.result);break}}else if(e.tag!=="!"){if(L.call(e.typeMap[e.kind||"fallback"],e.tag))_=e.typeMap[e.kind||"fallback"][e.tag];else for(_=null,u=e.typeMap.multi[e.kind||"fallback"],d=0,p=u.length;d<p;d+=1)if(e.tag.slice(0,u[d].tag.length)===u[d].tag){_=u[d];break}_||f(e,"unknown tag !<"+e.tag+">"),e.result!==null&&_.kind!==e.kind&&f(e,"unacceptable node kind for !<"+e.tag+'> tag; it should be "'+_.kind+'", not "'+e.kind+'"'),_.resolve(e.result,e.tag)?(e.result=_.construct(e.result,e.tag),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):f(e,"cannot resolve a node with !<"+e.tag+"> explicit tag")}return e.listener!==null&&e.listener("close",e),e.tag!==null||e.anchor!==null||h}function yn(e){var i=e.position,t,n,o,a=!1,r;for(e.version=null,e.checkLineBreaks=e.legacy,e.tagMap=Object.create(null),e.anchorMap=Object.create(null);(r=e.input.charCodeAt(e.position))!==0&&(y(e,!0,-1),r=e.input.charCodeAt(e.position),!(e.lineIndent>0||r!==37));){for(a=!0,r=e.input.charCodeAt(++e.position),t=e.position;r!==0&&!S(r);)r=e.input.charCodeAt(++e.position);for(n=e.input.slice(t,e.position),o=[],n.length<1&&f(e,"directive name must not be less than one character in length");r!==0;){for(;R(r);)r=e.input.charCodeAt(++e.position);if(r===35){do r=e.input.charCodeAt(++e.position);while(r!==0&&!C(r));break}if(C(r))break;for(t=e.position;r!==0&&!S(r);)r=e.input.charCodeAt(++e.position);o.push(e.input.slice(t,e.position))}r!==0&&fe(e),L.call(Ge,n)?Ge[n](e,n,o):G(e,'unknown document directive "'+n+'"')}if(y(e,!0,-1),e.lineIndent===0&&e.input.charCodeAt(e.position)===45&&e.input.charCodeAt(e.position+1)===45&&e.input.charCodeAt(e.position+2)===45?(e.position+=3,y(e,!0,-1)):a&&f(e,"directives end mark is expected"),H(e,e.lineIndent-1,K,!1,!0),y(e,!0,-1),e.checkLineBreaks&&on.test(e.input.slice(i,e.position))&&G(e,"non-ASCII line breaks are interpreted as content"),e.documents.push(e.result),e.position===e.lineStart&&X(e)){e.input.charCodeAt(e.position)===46&&(e.position+=3,y(e,!0,-1));return}if(e.position<e.length-1)f(e,"end of the stream or a document separator is expected");else return}function $i(e,i){e=String(e),i=i||{},e.length!==0&&(e.charCodeAt(e.length-1)!==10&&e.charCodeAt(e.length-1)!==13&&(e+=`
`),e.charCodeAt(0)===65279&&(e=e.slice(1)));var t=new cn(e,i),n=e.indexOf("\0");for(n!==-1&&(t.position=n,f(t,"null byte is not allowed in input")),t.input+="\0";t.input.charCodeAt(t.position)===32;)t.lineIndent+=1,t.position+=1;for(;t.position<t.length-1;)yn(t);return t.documents}function xn(e,i,t){i!==null&&typeof i=="object"&&typeof t>"u"&&(t=i,i=null);var n=$i(e,t);if(typeof i!="function")return n;for(var o=0,a=n.length;o<a;o+=1)i(n[o])}function wn(e,i){var t=$i(e,i);if(t.length!==0){if(t.length===1)return t[0];throw new A("expected a single document in the stream, but found more")}}var kn=xn,In=wn,Fi={loadAll:kn,load:In},Oi=Object.prototype.toString,Di=Object.prototype.hasOwnProperty,_e=65279,An=9,z=10,Sn=13,Cn=32,En=33,Pn=34,se=35,Ln=37,Bn=38,Mn=39,Tn=42,Hi=44,Rn=45,Q=58,$n=61,Fn=62,On=63,Dn=64,Ni=91,qi=93,Hn=96,zi=123,Nn=124,ji=125,I={};I[0]="\\0";I[7]="\\a";I[8]="\\b";I[9]="\\t";I[10]="\\n";I[11]="\\v";I[12]="\\f";I[13]="\\r";I[27]="\\e";I[34]='\\"';I[92]="\\\\";I[133]="\\N";I[160]="\\_";I[8232]="\\L";I[8233]="\\P";var qn=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],zn=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function jn(e,i){var t,n,o,a,r,l,s;if(i===null)return{};for(t={},n=Object.keys(i),o=0,a=n.length;o<a;o+=1)r=n[o],l=String(i[r]),r.slice(0,2)==="!!"&&(r="tag:yaml.org,2002:"+r.slice(2)),s=e.compiledTypeMap.fallback[r],s&&Di.call(s.styleAliases,l)&&(l=s.styleAliases[l]),t[r]=l;return t}function Un(e){var i,t,n;if(i=e.toString(16).toUpperCase(),e<=255)t="x",n=2;else if(e<=65535)t="u",n=4;else if(e<=4294967295)t="U",n=8;else throw new A("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+t+w.repeat("0",n-i.length)+i}var Yn=1,j=2;function Wn(e){this.schema=e.schema||ue,this.indent=Math.max(1,e.indent||2),this.noArrayIndent=e.noArrayIndent||!1,this.skipInvalid=e.skipInvalid||!1,this.flowLevel=w.isNothing(e.flowLevel)?-1:e.flowLevel,this.styleMap=jn(this.schema,e.styles||null),this.sortKeys=e.sortKeys||!1,this.lineWidth=e.lineWidth||80,this.noRefs=e.noRefs||!1,this.noCompatMode=e.noCompatMode||!1,this.condenseFlow=e.condenseFlow||!1,this.quotingType=e.quotingType==='"'?j:Yn,this.forceQuotes=e.forceQuotes||!1,this.replacer=typeof e.replacer=="function"?e.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function Xe(e,i){for(var t=w.repeat(" ",i),n=0,o=-1,a="",r,l=e.length;n<l;)o=e.indexOf(`
`,n),o===-1?(r=e.slice(n),n=l):(r=e.slice(n,o+1),n=o+1),r.length&&r!==`
`&&(a+=t),a+=r;return a}function de(e,i){return`
`+w.repeat(" ",e.indent*i)}function Vn(e,i){var t,n,o;for(t=0,n=e.implicitTypes.length;t<n;t+=1)if(o=e.implicitTypes[t],o.resolve(i))return!0;return!1}function J(e){return e===Cn||e===An}function U(e){return 32<=e&&e<=126||161<=e&&e<=55295&&e!==8232&&e!==8233||57344<=e&&e<=65533&&e!==_e||65536<=e&&e<=1114111}function Ze(e){return U(e)&&e!==_e&&e!==Sn&&e!==z}function ei(e,i,t){var n=Ze(e),o=n&&!J(e);return(t?n:n&&e!==Hi&&e!==Ni&&e!==qi&&e!==zi&&e!==ji)&&e!==se&&!(i===Q&&!o)||Ze(i)&&!J(i)&&e===se||i===Q&&o}function Kn(e){return U(e)&&e!==_e&&!J(e)&&e!==Rn&&e!==On&&e!==Q&&e!==Hi&&e!==Ni&&e!==qi&&e!==zi&&e!==ji&&e!==se&&e!==Bn&&e!==Tn&&e!==En&&e!==Nn&&e!==$n&&e!==Fn&&e!==Mn&&e!==Pn&&e!==Ln&&e!==Dn&&e!==Hn}function Gn(e){return!J(e)&&e!==Q}function N(e,i){var t=e.charCodeAt(i),n;return t>=55296&&t<=56319&&i+1<e.length&&(n=e.charCodeAt(i+1),n>=56320&&n<=57343)?(t-55296)*1024+n-56320+65536:t}function Ui(e){var i=/^\n* /;return i.test(e)}var Yi=1,ce=2,Wi=3,Vi=4,F=5;function Qn(e,i,t,n,o,a,r,l){var s,c=0,h=null,d=!1,p=!1,u=n!==-1,_=-1,b=Kn(N(e,0))&&Gn(N(e,e.length-1));if(i||r)for(s=0;s<e.length;c>=65536?s+=2:s++){if(c=N(e,s),!U(c))return F;b=b&&ei(c,h,l),h=c}else{for(s=0;s<e.length;c>=65536?s+=2:s++){if(c=N(e,s),c===z)d=!0,u&&(p=p||s-_-1>n&&e[_+1]!==" ",_=s);else if(!U(c))return F;b=b&&ei(c,h,l),h=c}p=p||u&&s-_-1>n&&e[_+1]!==" "}return!d&&!p?b&&!r&&!o(e)?Yi:a===j?F:ce:t>9&&Ui(e)?F:r?a===j?F:ce:p?Vi:Wi}function Jn(e,i,t,n,o){e.dump=(function(){if(i.length===0)return e.quotingType===j?'""':"''";if(!e.noCompatMode&&(qn.indexOf(i)!==-1||zn.test(i)))return e.quotingType===j?'"'+i+'"':"'"+i+"'";var a=e.indent*Math.max(1,t),r=e.lineWidth===-1?-1:Math.max(Math.min(e.lineWidth,40),e.lineWidth-a),l=n||e.flowLevel>-1&&t>=e.flowLevel;function s(c){return Vn(e,c)}switch(Qn(i,l,e.indent,r,s,e.quotingType,e.forceQuotes&&!n,o)){case Yi:return i;case ce:return"'"+i.replace(/'/g,"''")+"'";case Wi:return"|"+ii(i,e.indent)+ti(Xe(i,a));case Vi:return">"+ii(i,e.indent)+ti(Xe(Xn(i,r),a));case F:return'"'+Zn(i)+'"';default:throw new A("impossible error: invalid scalar style")}})()}function ii(e,i){var t=Ui(e)?String(i):"",n=e[e.length-1]===`
`,o=n&&(e[e.length-2]===`
`||e===`
`),a=o?"+":n?"":"-";return t+a+`
`}function ti(e){return e[e.length-1]===`
`?e.slice(0,-1):e}function Xn(e,i){for(var t=/(\n+)([^\n]*)/g,n=(function(){var c=e.indexOf(`
`);return c=c!==-1?c:e.length,t.lastIndex=c,ni(e.slice(0,c),i)})(),o=e[0]===`
`||e[0]===" ",a,r;r=t.exec(e);){var l=r[1],s=r[2];a=s[0]===" ",n+=l+(!o&&!a&&s!==""?`
`:"")+ni(s,i),o=a}return n}function ni(e,i){if(e===""||e[0]===" ")return e;for(var t=/ [^ ]/g,n,o=0,a,r=0,l=0,s="";n=t.exec(e);)l=n.index,l-o>i&&(a=r>o?r:l,s+=`
`+e.slice(o,a),o=a+1),r=l;return s+=`
`,e.length-o>i&&r>o?s+=e.slice(o,r)+`
`+e.slice(r+1):s+=e.slice(o),s.slice(1)}function Zn(e){for(var i="",t=0,n,o=0;o<e.length;t>=65536?o+=2:o++)t=N(e,o),n=I[t],!n&&U(t)?(i+=e[o],t>=65536&&(i+=e[o+1])):i+=n||Un(t);return i}function eo(e,i,t){var n="",o=e.tag,a,r,l;for(a=0,r=t.length;a<r;a+=1)l=t[a],e.replacer&&(l=e.replacer.call(t,String(a),l)),(E(e,i,l,!1,!1)||typeof l>"u"&&E(e,i,null,!1,!1))&&(n!==""&&(n+=","+(e.condenseFlow?"":" ")),n+=e.dump);e.tag=o,e.dump="["+n+"]"}function oi(e,i,t,n){var o="",a=e.tag,r,l,s;for(r=0,l=t.length;r<l;r+=1)s=t[r],e.replacer&&(s=e.replacer.call(t,String(r),s)),(E(e,i+1,s,!0,!0,!1,!0)||typeof s>"u"&&E(e,i+1,null,!0,!0,!1,!0))&&((!n||o!=="")&&(o+=de(e,i)),e.dump&&z===e.dump.charCodeAt(0)?o+="-":o+="- ",o+=e.dump);e.tag=a,e.dump=o||"[]"}function io(e,i,t){var n="",o=e.tag,a=Object.keys(t),r,l,s,c,h;for(r=0,l=a.length;r<l;r+=1)h="",n!==""&&(h+=", "),e.condenseFlow&&(h+='"'),s=a[r],c=t[s],e.replacer&&(c=e.replacer.call(t,s,c)),E(e,i,s,!1,!1)&&(e.dump.length>1024&&(h+="? "),h+=e.dump+(e.condenseFlow?'"':"")+":"+(e.condenseFlow?"":" "),E(e,i,c,!1,!1)&&(h+=e.dump,n+=h));e.tag=o,e.dump="{"+n+"}"}function to(e,i,t,n){var o="",a=e.tag,r=Object.keys(t),l,s,c,h,d,p;if(e.sortKeys===!0)r.sort();else if(typeof e.sortKeys=="function")r.sort(e.sortKeys);else if(e.sortKeys)throw new A("sortKeys must be a boolean or a function");for(l=0,s=r.length;l<s;l+=1)p="",(!n||o!=="")&&(p+=de(e,i)),c=r[l],h=t[c],e.replacer&&(h=e.replacer.call(t,c,h)),E(e,i+1,c,!0,!0,!0)&&(d=e.tag!==null&&e.tag!=="?"||e.dump&&e.dump.length>1024,d&&(e.dump&&z===e.dump.charCodeAt(0)?p+="?":p+="? "),p+=e.dump,d&&(p+=de(e,i)),E(e,i+1,h,!0,d)&&(e.dump&&z===e.dump.charCodeAt(0)?p+=":":p+=": ",p+=e.dump,o+=p));e.tag=a,e.dump=o||"{}"}function ri(e,i,t){var n,o,a,r,l,s;for(o=t?e.explicitTypes:e.implicitTypes,a=0,r=o.length;a<r;a+=1)if(l=o[a],(l.instanceOf||l.predicate)&&(!l.instanceOf||typeof i=="object"&&i instanceof l.instanceOf)&&(!l.predicate||l.predicate(i))){if(t?l.multi&&l.representName?e.tag=l.representName(i):e.tag=l.tag:e.tag="?",l.represent){if(s=e.styleMap[l.tag]||l.defaultStyle,Oi.call(l.represent)==="[object Function]")n=l.represent(i,s);else if(Di.call(l.represent,s))n=l.represent[s](i,s);else throw new A("!<"+l.tag+'> tag resolver accepts not "'+s+'" style');e.dump=n}return!0}return!1}function E(e,i,t,n,o,a,r){e.tag=null,e.dump=t,ri(e,t,!1)||ri(e,t,!0);var l=Oi.call(e.dump),s=n,c;n&&(n=e.flowLevel<0||e.flowLevel>i);var h=l==="[object Object]"||l==="[object Array]",d,p;if(h&&(d=e.duplicates.indexOf(t),p=d!==-1),(e.tag!==null&&e.tag!=="?"||p||e.indent!==2&&i>0)&&(o=!1),p&&e.usedDuplicates[d])e.dump="*ref_"+d;else{if(h&&p&&!e.usedDuplicates[d]&&(e.usedDuplicates[d]=!0),l==="[object Object]")n&&Object.keys(e.dump).length!==0?(to(e,i,e.dump,o),p&&(e.dump="&ref_"+d+e.dump)):(io(e,i,e.dump),p&&(e.dump="&ref_"+d+" "+e.dump));else if(l==="[object Array]")n&&e.dump.length!==0?(e.noArrayIndent&&!r&&i>0?oi(e,i-1,e.dump,o):oi(e,i,e.dump,o),p&&(e.dump="&ref_"+d+e.dump)):(eo(e,i,e.dump),p&&(e.dump="&ref_"+d+" "+e.dump));else if(l==="[object String]")e.tag!=="?"&&Jn(e,e.dump,i,a,s);else{if(l==="[object Undefined]")return!1;if(e.skipInvalid)return!1;throw new A("unacceptable kind of an object to dump "+l)}e.tag!==null&&e.tag!=="?"&&(c=encodeURI(e.tag[0]==="!"?e.tag.slice(1):e.tag).replace(/!/g,"%21"),e.tag[0]==="!"?c="!"+c:c.slice(0,18)==="tag:yaml.org,2002:"?c="!!"+c.slice(18):c="!<"+c+">",e.dump=c+" "+e.dump)}return!0}function no(e,i){var t=[],n=[],o,a;for(he(e,t,n),o=0,a=n.length;o<a;o+=1)i.duplicates.push(t[n[o]]);i.usedDuplicates=new Array(a)}function he(e,i,t){var n,o,a;if(e!==null&&typeof e=="object")if(o=i.indexOf(e),o!==-1)t.indexOf(o)===-1&&t.push(o);else if(i.push(e),Array.isArray(e))for(o=0,a=e.length;o<a;o+=1)he(e[o],i,t);else for(n=Object.keys(e),o=0,a=n.length;o<a;o+=1)he(e[n[o]],i,t)}function oo(e,i){i=i||{};var t=new Wn(i);t.noRefs||no(e,t);var n=e;return t.replacer&&(n=t.replacer.call({"":n},"",n)),E(t,0,n,!0,!0)?t.dump+`
`:""}var ro=oo,ao={dump:ro};function ge(e,i){return function(){throw new Error("Function yaml."+e+" is removed in js-yaml 4. Use yaml."+i+" instead, which is now safe by default.")}}var lo=k,so=si,co=pi,ho=gi,po=bi,uo=ue,fo=Fi.load,mo=Fi.loadAll,_o=ao.dump,go=A,bo={binary:ki,float:_i,map:hi,null:ui,pairs:Ai,set:Si,timestamp:xi,bool:fi,int:mi,merge:wi,omap:Ii,seq:ci,str:di},vo=ge("safeLoad","load"),yo=ge("safeLoadAll","loadAll"),xo=ge("safeDump","dump"),Y={Type:lo,Schema:so,FAILSAFE_SCHEMA:co,JSON_SCHEMA:ho,CORE_SCHEMA:po,DEFAULT_SCHEMA:uo,load:fo,loadAll:mo,dump:_o,YAMLException:go,types:bo,safeLoad:vo,safeLoadAll:yo,safeDump:xo};function wo(e,i={}){if(typeof e!="string")throw new Error("YAML input must be a string.");let t=new TextEncoder().encode(e).length,n=i.maxBytes??ie.maxFileBytes;if(t>n)throw new Error(`YAML file size (${t} bytes) exceeds limit (${n} bytes).`);let o;try{o=Y.load(e,{schema:Y.JSON_SCHEMA})}catch(s){throw new Error(`Invalid YAML syntax: ${s.message}`)}if(!o||typeof o!="object"||Array.isArray(o))throw new Error("YAML document must represent a floor plan object.");let a=Le(o),r=i.migrateLegacy!==!1?Ce(a):a,l=B(r);return{plan:r,validation:l}}function Ki(e){return Y.dump(e,{schema:Y.JSON_SCHEMA,noRefs:!0,sortKeys:!1,lineWidth:100,indent:2})}function ko(e,i={}){if(typeof e!="string")throw new Error("Plan input must be a string.");if(e.trimStart().startsWith("{"))try{return{format:"json",...Be(e,i)}}catch(n){if(!(n instanceof SyntaxError))throw n}return{format:"yaml",...wo(e,i)}}async function Gi(e,i={}){let t=i.maxBytes??ie.maxFileBytes;if(e.size>t)throw new Error(`Plan file size (${e.size} bytes) exceeds limit (${t} bytes).`);return ko(await e.text(),i)}var Qi=50,Z=class{constructor(i,{onChange:t=()=>{}}={}){this.plan=structuredClone(i),this.undoStack=[],this.redoStack=[],this.selected=null,this.onChange=t,this.validation=B(this.plan)}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}setPlan(i,{resetHistory:t=!0,keepCamera:n=!1}={}){this.plan=structuredClone(i),t&&(this.undoStack=[],this.redoStack=[]),this.selected=null,this.validation=B(this.plan),this._emit("load",n)}select(i){this.selected=i?{kind:i.kind,id:i.id}:null,this._emit("select")}dispatch(i){let t=Array.isArray(i)?i:[i],n=Pe(this.plan,t,{strictValidation:!1});return n.ok&&(this.undoStack.push(structuredClone(this.plan)),this.undoStack.length>Qi&&this.undoStack.shift(),this.redoStack=[],this.plan=n.plan,this.validation=n.validation,this._emit("mutate")),n}renameRoom(i,t){return this.dispatch({op:"update_room",roomId:i,name:t})}setRoomMaterial(i,t){return this.dispatch({op:"set_floor_material",roomId:i,material:t})}setAllFloorMaterial(i){return this.dispatch({op:"set_floor_material",material:i})}moveFurniture(i,t){return this.dispatch({op:"move_furniture",furnitureId:i,position:t})}resizeFurniture(i,t){return this.dispatch({op:"resize_furniture",furnitureId:i,dimensions:t})}rotateFurniture(i,{rotation:t,delta:n}){return this.dispatch({op:"rotate_furniture",furnitureId:i,...t!=null?{rotation:t}:{delta:n}})}deleteSelected(){return this.selected?this.dispatch({op:"remove_object",objectId:this.selected.id}):{ok:!1,error:{code:"NO_SELECTION",message:"Nothing selected."}}}calibrateScale({wallId:i,realLengthMeters:t,factor:n}){return this.dispatch({op:"calibrate_scale",wallId:i,realLengthMeters:t,factor:n})}repair(){let i=structuredClone(this.plan),t=Ee(this.plan);return t.repairCount>0&&(this.undoStack.push(i),this.undoStack.length>Qi&&this.undoStack.shift(),this.redoStack=[],this.plan=t.plan,this.validation=t.validation,this._emit("mutate")),t}undo(){return this.undoStack.length?(this.redoStack.push(structuredClone(this.plan)),this.plan=this.undoStack.pop(),this.validation=B(this.plan),this._emit("undo"),!0):!1}redo(){return this.redoStack.length?(this.undoStack.push(structuredClone(this.plan)),this.plan=this.redoStack.pop(),this.validation=B(this.plan),this._emit("redo"),!0):!1}findSelectedObject(){if(!this.selected)return null;for(let i of this.plan.floors||[])if(this.selected.kind==="room"){let t=(i.rooms||[]).find(n=>n.id===this.selected.id);if(t)return{kind:"room",floorId:i.id,object:t}}else if(this.selected.kind==="furniture"){let t=(i.furniture||[]).find(n=>n.id===this.selected.id);if(t)return{kind:"furniture",floorId:i.id,object:t}}return null}_emit(i,t=!1){this.selected&&!this.findSelectedObject()&&(this.selected=null),this.onChange({reason:i,keepCamera:t,plan:this.plan,selected:this.selected,validation:this.validation,canUndo:this.canUndo,canRedo:this.canRedo})}};function Ji(e,i,t){let n={};for(let h of["fx","fz","fw","fd","fh","frot"]){let d=t.querySelector("#"+h),p=d.valueAsNumber;if(!Number.isFinite(p)||["fw","fd","fh"].includes(h)&&p<=0){d.focus(),d.setCustomValidity("\u8BF7\u8F93\u5165\u6709\u6548\u6570\u503C\uFF0C\u5C3A\u5BF8\u987B\u5927\u4E8E 0 / Enter a number and use positive dimensions."),d.reportValidity(),d.setCustomValidity("");return}n[h]=p}let{fx:o,fz:a,fw:r,fd:l,fh:s,frot:c}=n;return e.dispatch([{op:"move_furniture",furnitureId:i,position:[o,a]},{op:"resize_furniture",furnitureId:i,dimensions:{width:r,depth:l,height:s}},{op:"rotate_furniture",furnitureId:i,rotation:c}])}var be={schemaVersion:"1.0",id:"apt_50m2",name:"50\u33A1 \u4E00\u5BA4\u4E00\u5385 \xB7 Nordic 1BR Apartment",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:0},theme:"natural",camera:{azimuth:32,elevation:48,mode:"isometric"},floors:[{id:"floor_1",name:"\u4E00\u5C42",levelIndex:0,height:2.8,interiorWallHeight:2.4,rooms:[{id:"living_room",name:"\u5BA2\u5385",type:"living_room",polygon:[[0,0],[4.6,0],[4.6,4.8],[0,4.8]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Living Room","\u8D77\u5C45\u5BA4"]},{id:"balcony",name:"\u5357\u9633\u53F0",type:"balcony",polygon:[[0,4.8],[4.6,4.8],[4.6,6],[0,6]],floorMaterial:"decking",wallMaterial:"warm_white",aliases:["Balcony"]},{id:"master_bedroom",name:"\u4E3B\u5367",type:"master_bedroom",polygon:[[4.6,0],[8.4,0],[8.4,3.4],[4.6,3.4]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Master Bedroom","\u5367\u5BA4"]},{id:"kitchen",name:"\u53A8\u623F",type:"kitchen",polygon:[[4.6,3.4],[6.6,3.4],[6.6,6],[4.6,6]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Kitchen"]},{id:"bathroom",name:"\u536B\u751F\u95F4",type:"bathroom",polygon:[[6.6,3.4],[8.4,3.4],[8.4,6],[6.6,6]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Bathroom"]}],walls:[],openings:[{id:"door_entry",kind:"door",subtype:"single",from:[.7,0],to:[1.65,0],height:2.15,swing:"inward_right"},{id:"door_bedroom",kind:"door",subtype:"single",from:[4.6,2.2],to:[4.6,3.05],height:2.1,swing:"inward_left"},{id:"door_kitchen",kind:"door",subtype:"sliding",from:[4.6,3.65],to:[4.6,4.65],height:2.15},{id:"door_bathroom",kind:"door",subtype:"single",from:[6.6,3.7],to:[6.6,4.45],height:2.1,swing:"inward_right"},{id:"door_balcony",kind:"door",subtype:"balcony_sliding",from:[.8,4.8],to:[3.8,4.8],sillHeight:0,height:2.35},{id:"win_living_west",kind:"window",subtype:"standard",from:[0,1.4],to:[0,3.4],sillHeight:.85,height:1.45},{id:"win_bedroom_bay",kind:"window",subtype:"bay",from:[5.5,0],to:[7.5,0],sillHeight:.5,height:1.75,bayDepth:.5},{id:"win_bath_east",kind:"window",subtype:"fixed",from:[8.4,4.3],to:[8.4,5.1],sillHeight:1.35,height:.85}],furniture:[{id:"living_rug",type:"rug",roomId:"living_room",position:[2.2,3],rotation:0,dimensions:{width:2.5,depth:1.7,height:.018}},{id:"living_sofa",type:"sofa",roomId:"living_room",position:[.95,3],rotation:90,dimensions:{width:2.2,depth:.92,height:.82}},{id:"living_coffee_table",type:"coffee_table",subtype:"round",roomId:"living_room",position:[2.25,3],rotation:0,dimensions:{width:.88,depth:.88,height:.36}},{id:"living_tv_stand",type:"tv_stand",roomId:"living_room",position:[4.22,3],rotation:-90,dimensions:{width:1.85,depth:.42,height:.46}},{id:"living_tv",type:"tv",subtype:"wall_mounted",roomId:"living_room",position:[4.46,3],elevation:.95,rotation:-90,dimensions:{width:1.35,depth:.06,height:.78}},{id:"living_lamp",type:"floor_lamp",roomId:"living_room",position:[.55,1.55],rotation:0},{id:"living_dining",type:"dining_table",roomId:"living_room",position:[2.9,1],rotation:0,dimensions:{width:1.3,depth:.8,height:.75}},{id:"living_chair_1",type:"dining_chair",roomId:"living_room",position:[2.6,.45],rotation:0},{id:"living_chair_2",type:"dining_chair",roomId:"living_room",position:[3.2,1.55],rotation:180},{id:"living_ac",type:"air_conditioner",subtype:"wall_split",roomId:"living_room",position:[2.5,.16],elevation:2.2,rotation:0},{id:"balcony_washer",type:"washing_machine",roomId:"balcony",position:[4.15,5.4],rotation:-90},{id:"balcony_vacuum",type:"robot_vacuum",roomId:"balcony",position:[.48,5.4],rotation:90},{id:"bed_main",type:"double_bed",roomId:"master_bedroom",position:[6.5,1.65],rotation:0,dimensions:{width:1.65,depth:2.08,height:1}},{id:"bed_ns_l",type:"nightstand",roomId:"master_bedroom",position:[5.32,.85],rotation:0},{id:"bed_ns_r",type:"nightstand",roomId:"master_bedroom",position:[7.68,.85],rotation:0},{id:"bed_wardrobe",type:"wardrobe",roomId:"master_bedroom",position:[7.95,2.3],rotation:-90,dimensions:{width:1.8,depth:.58,height:2.25}},{id:"kitchen_cab",type:"kitchen_cabinet",subtype:"with_upper",roomId:"kitchen",position:[6.18,4.7],rotation:-90,dimensions:{width:2,depth:.6,height:.88}},{id:"kitchen_fridge",type:"fridge",roomId:"kitchen",position:[5.1,5.52],rotation:180,dimensions:{width:.68,depth:.66,height:1.88}},{id:"bath_vanity",type:"vanity",roomId:"bathroom",position:[7.45,3.72],rotation:0,dimensions:{width:.92,depth:.48,height:.84}},{id:"bath_toilet",type:"toilet",roomId:"bathroom",position:[7.96,4.65],rotation:-90},{id:"bath_shower",type:"shower",roomId:"bathroom",position:[7.82,5.42],rotation:180,dimensions:{width:.92,depth:.92,height:2.02}}],deviceAnchors:[{id:"living.ceiling",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[2.3,2.5],elevation:2.25,capabilities:["brightness","temp"]},{id:"bedroom.ceiling",name:"\u4E3B\u5367\u5438\u9876\u706F",kind:"light",subtype:"ceiling",roomId:"master_bedroom",position:[6.5,1.7],elevation:2.65,capabilities:["brightness","temp"]},{id:"kitchen.ceiling",name:"\u53A8\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"kitchen",position:[5.6,4.7],elevation:2.65,capabilities:["brightness"]},{id:"bath.ceiling",name:"\u536B\u751F\u95F4\u706F",kind:"light",subtype:"ceiling",roomId:"bathroom",position:[7.5,4.7],elevation:2.65,capabilities:["brightness"]}]}],metadata:{source:"fictional_benchmark_50m2",scaleCalibrated:!0,estimatedDimensions:!1,confidence:.98,uncertainItems:[],assumptions:["Fictional 50.4 m\xB2 Nordic minimalist 1-bedroom benchmark apartment."],revision:1}};var ve={schemaVersion:"1.0",id:"apt_100m2",name:"100\u33A1 \u4E09\u5BA4\u4E24\u5385 \xB7 Minimalist 3BR Residence",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:0},theme:"natural",camera:{azimuth:30,elevation:48,mode:"isometric"},floors:[{id:"floor_1",name:"\u4E00\u5C42",levelIndex:0,height:2.8,interiorWallHeight:2.45,rooms:[{id:"entryway",name:"\u7384\u5173",type:"entryway",polygon:[[0,0],[2,0],[2,2.2],[0,2.2]],floorMaterial:"stone",wallMaterial:"warm_white",aliases:["Entryway","\u5165\u6237"]},{id:"kitchen",name:"\u53A8\u623F",type:"kitchen",polygon:[[2,0],[4.8,0],[4.8,2.2],[2,2.2]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Kitchen"]},{id:"dining_room",name:"\u9910\u5385",type:"dining_room",polygon:[[4.8,0],[8.2,0],[8.2,3],[4.8,3]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Dining Room"]},{id:"study",name:"\u4E66\u623F",type:"study",polygon:[[8.2,0],[11,0],[11,3],[8.2,3]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Study","Office"]},{id:"guest_bath",name:"\u5BA2\u536B",type:"bathroom",polygon:[[11,0],[12.5,0],[12.5,3],[11,3]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Guest Bathroom"]},{id:"living_room",name:"\u5BA2\u5385",type:"living_room",polygon:[[0,2.2],[4.8,2.2],[4.8,6.6],[0,6.6]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Living Room"]},{id:"hallway",name:"\u8FC7\u9053",type:"hallway",polygon:[[4.8,3],[8.2,3],[8.2,4.2],[4.8,4.2]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Hallway"]},{id:"second_bedroom",name:"\u6B21\u5367",type:"bedroom",polygon:[[4.8,4.2],[8.2,4.2],[8.2,8],[4.8,8]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Second Bedroom","Guest Bedroom"]},{id:"master_bedroom",name:"\u4E3B\u5367",type:"master_bedroom",polygon:[[8.2,3],[12.5,3],[12.5,6.4],[8.2,6.4]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Master Bedroom","\u4E3B\u4EBA\u623F"]},{id:"master_bath",name:"\u4E3B\u536B",type:"bathroom",polygon:[[8.2,6.4],[12.5,6.4],[12.5,8],[8.2,8]],floorMaterial:"marble",wallMaterial:"ceramic_tile",aliases:["Master Bathroom"]},{id:"balcony",name:"\u5357\u9633\u53F0",type:"balcony",polygon:[[0,6.6],[4.8,6.6],[4.8,8],[0,8]],floorMaterial:"decking",wallMaterial:"warm_white",aliases:["Balcony"]}],walls:[],openings:[{id:"door_entry",kind:"door",subtype:"single",from:[.55,0],to:[1.5,0],height:2.15,swing:"inward_right"},{id:"open_entry_living",kind:"opening",subtype:"open_passage",from:[.35,2.2],to:[1.75,2.2],height:2.35},{id:"door_kitchen",kind:"door",subtype:"sliding",from:[4.8,.5],to:[4.8,1.8],height:2.15},{id:"open_living_dining",kind:"opening",subtype:"open_passage",from:[4.8,2.25],to:[4.8,2.95],height:2.35},{id:"open_living_hall",kind:"opening",subtype:"open_passage",from:[4.8,3.1],to:[4.8,4.1],height:2.35},{id:"open_dining_hall",kind:"opening",subtype:"open_passage",from:[5.4,3],to:[7.6,3],height:2.35},{id:"door_study",kind:"door",subtype:"single",from:[8.2,1.9],to:[8.2,2.75],height:2.1,swing:"inward_left"},{id:"door_guest_bath",kind:"door",subtype:"single",from:[11,2],to:[11,2.75],height:2.1,swing:"inward_right"},{id:"door_second_bed",kind:"door",subtype:"single",from:[6,4.2],to:[6.85,4.2],height:2.1,swing:"inward_left"},{id:"door_master_bed",kind:"door",subtype:"single",from:[8.2,3.15],to:[8.2,4.05],height:2.1,swing:"inward_right"},{id:"door_master_bath",kind:"door",subtype:"single",from:[9,6.4],to:[9.8,6.4],height:2.1,swing:"inward_left"},{id:"door_balcony",kind:"door",subtype:"balcony_sliding",from:[.7,6.6],to:[4.1,6.6],sillHeight:0,height:2.35},{id:"win_kitchen",kind:"window",subtype:"standard",from:[2.7,0],to:[4.1,0],sillHeight:.95,height:1.25},{id:"win_study",kind:"window",subtype:"standard",from:[8.9,0],to:[10.4,0],sillHeight:.85,height:1.45},{id:"win_second_bed",kind:"window",subtype:"standard",from:[5.6,8],to:[7.5,8],sillHeight:.8,height:1.5},{id:"win_master_bay",kind:"window",subtype:"bay",from:[12.5,3.8],to:[12.5,5.7],sillHeight:.5,height:1.75,bayDepth:.52},{id:"win_living_west",kind:"window",subtype:"floor_to_ceiling",from:[0,3.4],to:[0,5.6],sillHeight:.15,height:2.3}],furniture:[{id:"entry_cabinet",type:"storage_cabinet",subtype:"shoe_cabinet",roomId:"entryway",position:[.3,1.15],rotation:90,dimensions:{width:1.2,depth:.4,height:2.1}},{id:"kitchen_base",type:"kitchen_cabinet",subtype:"with_upper",roomId:"kitchen",position:[3.4,.38],rotation:0,dimensions:{width:2.4,depth:.6,height:.88}},{id:"kitchen_stove",type:"stove",roomId:"kitchen",position:[2.6,1.82],rotation:180,dimensions:{width:.78,depth:.56,height:.88}},{id:"kitchen_fridge",type:"fridge",roomId:"kitchen",position:[4.3,1.78],rotation:180,dimensions:{width:.72,depth:.68,height:1.92}},{id:"dining_set_1",type:"dining_set",subtype:"6_seat",roomId:"dining_room",position:[6.5,1.45],rotation:0,dimensions:{width:1.75,depth:1.65,height:.82}},{id:"dining_sideboard",type:"sideboard",roomId:"dining_room",position:[6.5,.3],rotation:0,dimensions:{width:1.5,depth:.42,height:.8}},{id:"study_desk",type:"desk",roomId:"study",position:[9.6,.65],rotation:0,dimensions:{width:1.5,depth:.68,height:.75}},{id:"study_chair",type:"chair",roomId:"study",position:[9.6,1.25],rotation:180},{id:"study_bookshelf",type:"bookshelf",roomId:"study",position:[10.7,1.8],rotation:-90,dimensions:{width:1.4,depth:.34,height:1.95}},{id:"gbath_vanity",type:"vanity",roomId:"guest_bath",position:[11.75,.35],rotation:0,dimensions:{width:.9,depth:.46,height:.84}},{id:"gbath_toilet",type:"toilet",roomId:"guest_bath",position:[12.05,1.45],rotation:-90},{id:"gbath_shower",type:"shower",roomId:"guest_bath",position:[11.9,2.42],rotation:180,dimensions:{width:.9,depth:.9,height:2.02}},{id:"living_rug",type:"rug",roomId:"living_room",position:[2.4,4.6],rotation:0,dimensions:{width:2.8,depth:2,height:.018}},{id:"living_sofa",type:"sofa",subtype:"l_shaped",roomId:"living_room",position:[.95,4.65],rotation:90,dimensions:{width:2.6,depth:.95,height:.82}},{id:"living_coffee",type:"coffee_table",roomId:"living_room",position:[2.45,4.65],rotation:90,dimensions:{width:1.2,depth:.65,height:.38}},{id:"living_tv_stand",type:"tv_stand",roomId:"living_room",position:[4.4,5.1],rotation:-90,dimensions:{width:2.1,depth:.44,height:.46}},{id:"living_tv",type:"tv",subtype:"wall_mounted",roomId:"living_room",position:[4.66,5.1],elevation:.95,rotation:-90,dimensions:{width:1.5,depth:.07,height:.86}},{id:"living_lamp",type:"floor_lamp",roomId:"living_room",position:[.55,2.95],rotation:0},{id:"second_bed",type:"single_bed",roomId:"second_bedroom",position:[6.5,6.45],rotation:180,dimensions:{width:1.35,depth:2.05,height:.96}},{id:"second_ns",type:"nightstand",roomId:"second_bedroom",position:[7.55,7.25],rotation:180},{id:"second_wardrobe",type:"wardrobe",roomId:"second_bedroom",position:[5.22,6.1],rotation:90,dimensions:{width:1.8,depth:.58,height:2.25}},{id:"master_bed",type:"double_bed",roomId:"master_bedroom",position:[10.5,4.75],rotation:-90,dimensions:{width:1.85,depth:2.15,height:1.02}},{id:"master_ns_1",type:"nightstand",roomId:"master_bedroom",position:[11.35,3.45],rotation:-90},{id:"master_ns_2",type:"nightstand",roomId:"master_bedroom",position:[11.35,6],rotation:-90},{id:"master_wardrobe",type:"wardrobe",roomId:"master_bedroom",position:[9.65,3.38],rotation:0,dimensions:{width:2.2,depth:.6,height:2.28}},{id:"master_ac",type:"air_conditioner",subtype:"wall_split",roomId:"master_bedroom",position:[8.42,5.1],elevation:2.2,rotation:90},{id:"mbath_vanity",type:"vanity",subtype:"double",roomId:"master_bath",position:[10.65,6.72],rotation:0,dimensions:{width:1.3,depth:.48,height:.85}},{id:"mbath_toilet",type:"toilet",roomId:"master_bath",position:[8.75,7.55],rotation:180},{id:"mbath_tub",type:"bathtub",roomId:"master_bath",position:[11.4,7.52],rotation:0,dimensions:{width:1.65,depth:.76,height:.58}},{id:"balcony_washer",type:"washing_machine",roomId:"balcony",position:[.45,7.3],rotation:90},{id:"balcony_dryer",type:"dryer",roomId:"balcony",position:[4.35,7.3],rotation:-90}],deviceAnchors:[{id:"living.ceiling",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[2.4,4.6],elevation:2.25,capabilities:["brightness","temp"]},{id:"dining.pendant",name:"\u9910\u5385\u540A\u706F",kind:"light",subtype:"pendant",roomId:"dining_room",position:[6.5,1.45],elevation:2.1,capabilities:["brightness","temp"]},{id:"master.ceiling",name:"\u4E3B\u5367\u5438\u9876\u706F",kind:"light",subtype:"ceiling",roomId:"master_bedroom",position:[10.3,4.7],elevation:2.65,capabilities:["brightness","temp"]},{id:"study.ceiling",name:"\u4E66\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"study",position:[9.6,1.5],elevation:2.65,capabilities:["brightness"]},{id:"second.ceiling",name:"\u6B21\u5367\u706F",kind:"light",subtype:"ceiling",roomId:"second_bedroom",position:[6.5,6.1],elevation:2.65,capabilities:["brightness"]},{id:"kitchen.ceiling",name:"\u53A8\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"kitchen",position:[3.4,1.1],elevation:2.65,capabilities:["brightness"]}]}],metadata:{source:"fictional_benchmark_100m2",scaleCalibrated:!0,estimatedDimensions:!1,confidence:.98,uncertainItems:[],assumptions:["Fictional 100.0 m\xB2 3-bedroom 2-living-area benchmark residence."],revision:1}};var ye={schemaVersion:"1.0",id:"apt_160m2",name:"160\u33A1 \u4E0D\u89C4\u5219\u5927\u5E73\u5C42 \xB7 Irregular Luxury Residence",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:0},theme:"natural",camera:{azimuth:34,elevation:46,mode:"isometric"},floors:[{id:"floor_1",name:"\u4E00\u5C42",levelIndex:0,height:3,interiorWallHeight:2.6,rooms:[{id:"entryway",name:"\u5165\u6237\u7384\u5173",type:"entryway",polygon:[[0,0],[3,0],[3,2.4],[0,2.4]],floorMaterial:"stone",wallMaterial:"warm_white"},{id:"open_kitchen",name:"\u5F00\u653E\u5F0F\u53A8\u623F",type:"open_kitchen",polygon:[[3,0],[7.4,0],[7.4,3.2],[3,3.2]],floorMaterial:"terrazzo",wallMaterial:"warm_white",openSides:[2]},{id:"laundry",name:"\u5BB6\u653F\u95F4",type:"laundry",polygon:[[7.4,0],[9.8,0],[9.8,3.2],[7.4,3.2]],floorMaterial:"tile",wallMaterial:"warm_white"},{id:"kids_room",name:"\u513F\u7AE5\u623F",type:"kids_room",polygon:[[9.8,0],[13.6,0],[13.6,4.2],[9.8,4.2]],floorMaterial:"pale_ash",wallMaterial:"warm_white"},{id:"guest_bath",name:"\u5BA2\u536B",type:"bathroom",polygon:[[13.6,0],[16,0],[16,4.2],[13.6,4.2]],floorMaterial:"tile",wallMaterial:"ceramic_tile"},{id:"living_room",name:"L\u578B\u5BA2\u9910\u5385",type:"living_room",polygon:[[0,2.4],[3,2.4],[3,3.2],[9.8,3.2],[9.8,6.2],[7.4,6.2],[7.4,8.2],[0,8.2]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Living Room","\u5927\u5BA2\u5385"]},{id:"sunroom_study",name:"\u659C\u89D2\u9633\u5149\u4E66\u623F",type:"study",polygon:[[0,8.2],[3.8,8.2],[3.8,10.8],[1.4,10.8],[0,9.4]],floorMaterial:"oak",wallMaterial:"warm_white",notes:"Features a 45-degree non-orthogonal south-west chamfer window wall."},{id:"balcony",name:"\u89C2\u666F\u5927\u9633\u53F0",type:"balcony",polygon:[[3.8,8.2],[11.2,8.2],[11.2,10.2],[3.8,10.2]],floorMaterial:"decking",wallMaterial:"warm_white"},{id:"guest_bedroom",name:"\u6B21\u5367",type:"bedroom",polygon:[[7.4,6.2],[11.2,6.2],[11.2,8.2],[7.4,8.2]],floorMaterial:"light_oak",wallMaterial:"warm_white"},{id:"master_bedroom",name:"\u4E3B\u5367\u5957\u95F4",type:"master_bedroom",polygon:[[9.8,4.2],[16,4.2],[16,7.6],[11.2,7.6],[11.2,6.2],[9.8,6.2]],floorMaterial:"walnut",wallMaterial:"warm_white"},{id:"cloakroom",name:"\u8863\u5E3D\u95F4",type:"cloakroom",polygon:[[11.2,7.6],[13.4,7.6],[13.4,10.2],[11.2,10.2]],floorMaterial:"walnut",wallMaterial:"warm_white"},{id:"master_bath",name:"\u4E3B\u536B",type:"bathroom",polygon:[[13.4,7.6],[16,7.6],[16,10.2],[13.4,10.2]],floorMaterial:"marble",wallMaterial:"ceramic_tile"}],walls:[{id:"wall_entry_screen",start:[2.2,2.4],end:[2.2,4.1],thickness:.12,height:2.4,kind:"partition",material:"oak_slat",notes:"Freestanding oak slat privacy partition between entryway and living zone."}],openings:[{id:"door_entry",kind:"door",subtype:"double",from:[.8,0],to:[2.2,0],height:2.25},{id:"open_entry",kind:"opening",subtype:"open_passage",from:[.4,2.4],to:[2,2.4],height:2.5},{id:"door_laundry",kind:"door",subtype:"sliding",from:[8.1,3.2],to:[9.1,3.2],height:2.15},{id:"door_kids",kind:"door",subtype:"single",from:[9.8,3.28],to:[9.8,4.12],height:2.15,swing:"inward_left"},{id:"door_gbath",kind:"door",subtype:"single",from:[13.6,2.9],to:[13.6,3.7],height:2.15,swing:"inward_right"},{id:"door_sunroom",kind:"door",subtype:"french",from:[1.1,8.2],to:[2.7,8.2],height:2.35},{id:"door_balcony",kind:"door",subtype:"balcony_sliding",from:[4.1,8.2],to:[7.1,8.2],sillHeight:0,height:2.5},{id:"door_guest_bed",kind:"door",subtype:"single",from:[8.2,6.2],to:[9.05,6.2],height:2.15,swing:"inward_left"},{id:"door_master",kind:"door",subtype:"single",from:[9.8,4.55],to:[9.8,5.45],height:2.2,swing:"inward_right"},{id:"open_cloak",kind:"opening",subtype:"open_passage",from:[11.8,7.6],to:[12.9,7.6],height:2.4},{id:"door_mbath",kind:"door",subtype:"sliding",from:[14.1,7.6],to:[15.1,7.6],height:2.2},{id:"win_kitchen",kind:"window",subtype:"standard",from:[4.2,0],to:[6.4,0],sillHeight:.95,height:1.35},{id:"win_kids",kind:"window",subtype:"bay",from:[10.8,0],to:[12.7,0],sillHeight:.5,height:1.8,bayDepth:.55},{id:"win_living_west",kind:"window",subtype:"floor_to_ceiling",from:[0,4],to:[0,7.2],sillHeight:.12,height:2.55},{id:"win_sunroom_angled",kind:"window",subtype:"floor_to_ceiling",from:[.2,9.6],to:[1.2,10.6],sillHeight:.2,height:2.4},{id:"win_master_east",kind:"window",subtype:"floor_to_ceiling",from:[16,4.6],to:[16,7],sillHeight:.15,height:2.5}],furniture:[{id:"entry_shoe",type:"storage_cabinet",subtype:"shoe_cabinet",roomId:"entryway",position:[.32,1.2],rotation:90,dimensions:{width:1.6,depth:.42,height:2.2}},{id:"k_cab",type:"kitchen_cabinet",subtype:"with_upper",roomId:"open_kitchen",position:[5.2,.36],rotation:0,dimensions:{width:3.6,depth:.62,height:.88}},{id:"k_island",type:"kitchen_cabinet",subtype:"island",roomId:"open_kitchen",position:[5.2,2.25],rotation:0,dimensions:{width:2.4,depth:.85,height:.9}},{id:"k_fridge",type:"fridge",subtype:"double_door",roomId:"open_kitchen",position:[3.45,.45],rotation:0,dimensions:{width:.88,depth:.72,height:1.95}},{id:"k_dishwasher",type:"dishwasher",roomId:"open_kitchen",position:[6.95,1.4],rotation:-90},{id:"laundry_washer",type:"washing_machine",roomId:"laundry",position:[8.1,.42],rotation:0},{id:"laundry_dryer",type:"dryer",roomId:"laundry",position:[8.85,.42],rotation:0},{id:"laundry_vac",type:"robot_vacuum",roomId:"laundry",position:[9.45,2.75],rotation:-90},{id:"dining_table_main",type:"dining_set",subtype:"6_seat",roomId:"living_room",position:[7.2,4.6],rotation:0,dimensions:{width:2,depth:1.75,height:.82}},{id:"living_rug",type:"rug",roomId:"living_room",position:[3.5,5.75],rotation:0,dimensions:{width:3.4,depth:2.4,height:.018}},{id:"living_sofa",type:"sofa",subtype:"l_shaped",roomId:"living_room",position:[1.4,5.75],rotation:90,dimensions:{width:3,depth:1,height:.84}},{id:"living_armchair",type:"armchair",roomId:"living_room",position:[3.6,3.95],rotation:0},{id:"living_coffee",type:"coffee_table",roomId:"living_room",position:[3.4,5.8],rotation:90,dimensions:{width:1.35,depth:.75,height:.36}},{id:"living_tv_stand",type:"tv_stand",roomId:"living_room",position:[6.95,6.2],rotation:-90,dimensions:{width:2.4,depth:.45,height:.46}},{id:"living_tv",type:"tv",subtype:"wall_mounted",roomId:"living_room",position:[7.24,6.2],elevation:1,rotation:-90,dimensions:{width:1.65,depth:.07,height:.94}},{id:"living_lamp",type:"floor_lamp",roomId:"living_room",position:[.7,3.85],rotation:0},{id:"sun_desk",type:"desk",roomId:"sunroom_study",position:[2.2,9.55],rotation:-45,dimensions:{width:1.5,depth:.7,height:.75}},{id:"sun_chair",type:"chair",roomId:"sunroom_study",position:[2.75,9.05],rotation:135},{id:"sun_shelf",type:"bookshelf",roomId:"sunroom_study",position:[3.48,9.45],rotation:-90,dimensions:{width:1.6,depth:.34,height:2}},{id:"kids_bed",type:"single_bed",roomId:"kids_room",position:[11.6,1.5],rotation:0,dimensions:{width:1.25,depth:2,height:.95}},{id:"kids_desk",type:"desk",roomId:"kids_room",position:[12.95,2.55],rotation:-90,dimensions:{width:1.2,depth:.6,height:.74}},{id:"kids_wardrobe",type:"wardrobe",roomId:"kids_room",position:[10.18,1.35],rotation:90,dimensions:{width:1.5,depth:.56,height:2.2}},{id:"gbath_vanity",type:"vanity",roomId:"guest_bath",position:[14.8,.36],rotation:0,dimensions:{width:1.1,depth:.48,height:.85}},{id:"gbath_toilet",type:"toilet",roomId:"guest_bath",position:[15.5,1.65],rotation:-90},{id:"gbath_shower",type:"shower",roomId:"guest_bath",position:[15.35,3.1],rotation:180,dimensions:{width:1,depth:1,height:2.05}},{id:"guest_bed",type:"single_bed",roomId:"guest_bedroom",position:[9.6,7.2],rotation:-90,dimensions:{width:1.35,depth:2,height:.96}},{id:"master_bed",type:"double_bed",subtype:"king",roomId:"master_bedroom",position:[13.5,5.55],rotation:0,dimensions:{width:2,depth:2.18,height:1.05}},{id:"master_ns_l",type:"nightstand",roomId:"master_bedroom",position:[12.15,4.72],rotation:0},{id:"master_ns_r",type:"nightstand",roomId:"master_bedroom",position:[14.85,4.72],rotation:0},{id:"master_dresser",type:"dresser",roomId:"master_bedroom",position:[10.45,5.1],rotation:90,dimensions:{width:1.3,depth:.45,height:.82}},{id:"master_ac",type:"air_conditioner",subtype:"wall_split",roomId:"master_bedroom",position:[13.5,4.38],elevation:2.35,rotation:0},{id:"cloak_w1",type:"wardrobe",roomId:"cloakroom",position:[11.55,8.95],rotation:90,dimensions:{width:2.1,depth:.56,height:2.4}},{id:"cloak_w2",type:"wardrobe",roomId:"cloakroom",position:[13.05,8.95],rotation:-90,dimensions:{width:2.1,depth:.56,height:2.4}},{id:"mbath_vanity",type:"vanity",subtype:"double",roomId:"master_bath",position:[13.78,8.95],rotation:90,dimensions:{width:1.5,depth:.5,height:.85}},{id:"mbath_tub",type:"bathtub",roomId:"master_bath",position:[15.35,8.95],rotation:-90,dimensions:{width:1.7,depth:.8,height:.58}},{id:"mbath_toilet",type:"toilet",roomId:"master_bath",position:[14.7,9.78],rotation:180}],deviceAnchors:[{id:"living.main",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[3.5,5.75],elevation:2.35,capabilities:["brightness","temp"]},{id:"dining.pendant",name:"\u9910\u684C\u540A\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[7.2,4.6],elevation:2.2,capabilities:["brightness","temp"]},{id:"kitchen.spots",name:"\u53A8\u623F\u5C04\u706F",kind:"light",subtype:"spots",roomId:"open_kitchen",position:[5.2,1.6],elevation:2.85,capabilities:["brightness"]},{id:"master.ceiling",name:"\u4E3B\u5367\u4E3B\u706F",kind:"light",subtype:"ceiling",roomId:"master_bedroom",position:[13.5,5.6],elevation:2.85,capabilities:["brightness","temp"]},{id:"sunroom.pendant",name:"\u4E66\u623F\u540A\u706F",kind:"light",subtype:"pendant",roomId:"sunroom_study",position:[2.1,9.4],elevation:2.35,capabilities:["brightness","temp"]},{id:"kids.ceiling",name:"\u513F\u7AE5\u623F\u5438\u9876\u706F",kind:"light",subtype:"ceiling",roomId:"kids_room",position:[11.7,1.9],elevation:2.85,capabilities:["brightness"]}]}],metadata:{source:"fictional_benchmark_160m2",scaleCalibrated:!0,estimatedDimensions:!1,confidence:.97,uncertainItems:[{objectId:"wall_entry_screen",path:"$.floors[0].walls[0]",message:"\u7384\u5173\u9694\u65AD\u9AD8\u5EA6\u6309 2.4m \u4F30\u7B97\uFF0C\u53EF\u6309\u5B9E\u9645\u5B9A\u5236\u9AD8\u5EA6\u5FAE\u8C03\u3002",confidence:.85}],assumptions:["Fictional ~160 m\xB2 irregular multi-room residence with L-shaped living room, open kitchen, freestanding partition, and 45-degree chamfered sunroom."],revision:1}};var $="template:"+M,xe=[{id:M,zh:"\u5357\u7A97 \xB7 72\u33A1",en:"Southlight \xB7 72 m\xB2",create:W},{id:be.id,zh:"50\u33A1 \u4E00\u5BA4\u4E00\u5385",en:"50 m\xB2 \xB7 One bedroom",create:()=>structuredClone(be)},{id:ve.id,zh:"100\u33A1 \u4E09\u5BA4\u4E24\u5385",en:"100 m\xB2 \xB7 Three bedrooms",create:()=>structuredClone(ve)},{id:ye.id,zh:"160\u33A1 \u4E0D\u89C4\u5219\u6237\u578B",en:"160 m\xB2 \xB7 Irregular plan",create:()=>structuredClone(ye)}];function we(e,i){let t=xe.find(n=>n.id===e);if(!t)throw Error("Unknown sample: "+e);return t.create(i)}var Co=`\u8BF7\u6839\u636E\u6211\u4E0A\u4F20\u7684\u4F4F\u5B85\u6237\u578B\u5E73\u9762\u56FE\uFF0C\u4F7F\u7528 Home Assistant \u4E2D\u7684 House Control \u5DE5\u5177\uFF08house_control__*\uFF09\u5E2E\u6211\u5EFA\u7ACB 3D \u6237\u578B\u8349\u7A3F\uFF1A

1. \u5148\u8C03\u7528 house_control__get_guide \u83B7\u53D6\u5750\u6807\u89C4\u8303\u3001\u5BB6\u5177\u76EE\u5F55\u4EE5\u53CA\u6211 Home Assistant \u4E2D\u771F\u5B9E\u7684\u697C\u5C42\u3001\u533A\u57DF\u548C\u706F\u5177\u5217\u8868\u3002
2. \u8BC6\u522B\u6237\u578B\u65B9\u5411\u4E0E\u6BD4\u4F8B\u5C3A\uFF08\u82E5\u65E0\u5C3A\u5BF8\u6807\u6CE8\uFF0C\u8BF7\u4FDD\u6301\u6B63\u786E\u6BD4\u4F8B\u5E76\u5C06 metadata.estimatedDimensions \u8BBE\u4E3A true\uFF0C\u4E0D\u8981\u628A\u4F30\u7B97\u5C3A\u5BF8\u6807\u4E3A\u5B9E\u6D4B\u503C\uFF09\u3002
3. \u8C03\u7528 house_control__create_plan \u521B\u5EFA\u8349\u7A3F\uFF0C\u7136\u540E\u7528 house_control__apply_operations \u6279\u91CF\u6DFB\u52A0\u623F\u95F4\u591A\u8FB9\u5F62\uFF08\u76F8\u90BB\u623F\u95F4\u5171\u4EAB\u7CBE\u786E\u8FB9\u754C\u5750\u6807\uFF09\u3001\u72EC\u7ACB\u9694\u65AD\u3001\u95E8\u7A97\uFF08\u666E\u901A\u95E8/\u63A8\u62C9\u95E8/\u9633\u53F0\u843D\u5730\u63A8\u62C9\u95E8/\u666E\u901A\u7A97/\u843D\u5730\u7A97/\u98D8\u7A97\uFF09\u548C\u4E3B\u8981\u7B80\u7EA6\u5BB6\u5177\uFF08\u4E0D\u8981\u6DFB\u52A0\u4E0D\u5B58\u5728\u7684\u623F\u95F4\u6216\u6742\u7269\uFF09\u3002
4. \u8C03\u7528 house_control__validate_plan\uFF08\u5FC5\u8981\u65F6\u8C03\u7528 house_control__repair_plan\uFF09\u4FEE\u590D\u6240\u6709\u9519\u8BEF\u3002
5. \u8C03\u7528 house_control__get_top_view \u4E0E\u539F\u56FE\u6838\u5BF9\uFF0C\u518D\u8C03\u7528 house_control__get_isometric_view \u68C0\u67E5\u4E09\u7EF4\u6BD4\u4F8B\u3002
6. \u5411\u6211\u6C47\u62A5\u623F\u95F4\u9762\u79EF\u4E0E\u5F85\u786E\u8BA4\u9879\uFF1B\u6211\u4F1A\u5728 Home Assistant \u5DE6\u4FA7\u8FB9\u680F\u7684 House Control \u4E2D\u5B9E\u65F6\u67E5\u770B 3D \u6548\u679C\uFF0C\u5F85\u6211\u786E\u8BA4\u540E\u518D\u8C03\u7528 house_control__publish_plan(confirm=true) \u6B63\u5F0F\u53D1\u5E03\u3002`,Eo=`Analyze my uploaded residential floor plan image and build a 3D floor plan draft using Home Assistant's House Control tools (house_control__*):

1. Call house_control__get_guide first to read the coordinate rules, furniture catalog, and my Home Assistant's real floors, areas, and entities.
2. Determine orientation and scale (if no dimension labels exist, preserve visual proportions, set metadata.estimatedDimensions = true, and ask me for one known wall length afterward to run calibrate_scale).
3. Call house_control__create_plan, then batch rooms (adjacent rooms share exact boundary coordinates), openings, and essential minimalist furniture via house_control__apply_operations (no invented clutter).
4. Call house_control__validate_plan (and house_control__repair_plan if needed) until there are 0 errors.
5. Call house_control__get_top_view and house_control__get_isometric_view to verify layout and proportions.
6. Summarize room areas and uncertain items. I will inspect the live 3D draft in Home Assistant's House Control panel and confirm before you call house_control__publish_plan(confirm=true).`,Po=`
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
.radio-card:first-child { grid-column: 1 / -1; }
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

`;function v(e){return String(e??"").replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i])}function Xi(e,i){let t=new Blob([i],{type:"text/plain;charset=utf-8"}),n=document.createElement("a");n.href=URL.createObjectURL(t),n.download=e,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3)}var ke=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._hass=null,this._route=null,this._unsubEvent=null,this._scene=null,this._controller=null,this._plans=[],this._activePlanId=null,this._planSource="template",this._hasDraft=!1,this._hasPublished=!1,this._bindings={},this._bindingsPending=null,this._areaBindings={},this._suggestions=null,this._haContext={floors:[],areas:[],entities:[]},this._revisions=[],this._mode="control",this._tab="edit",this._theme="natural",this._viewMode="isometric",this._lowQuality=!1,this._focusedRoomId=null,this._lightPlan=null,this._lightStore=null,this._lights=null,this._underlayUrl=null,this._underlayOpacity=.35,this._underlayScale=1,this._saveTimer=null,this._pendingDraft=null,this._saving=null,this._serverRevision=0,this._loadSeq=0,this._listSeq=0,this._selectedPlan=$,this._saveError=!1,this._loadError=!1,this._failedTarget=null,this._subscriptionError=!1,this._formDirty=!1,this._remoteChanged=!1,this._online=!0,this._saveOnLeave=()=>{this._flushDraft()},this._toastTimer=null,this._initialized=!1,this._urlLocationHandler=null}set hass(i){let t=!this._hass,n=this._online,o=this._hass?.connection!==i?.connection;this._online=He(i),this._hass=i,t&&this.isConnected?this._boot():this._initialized&&((o||n!==this._online)&&(this._loadSeq++,this._listSeq++,this._loadingSeq=null,this._unsubscribeEvents(),this._invalidateBindings(),this._updateSyncNotice(),this._online&&this._retrySync({automatic:!0})),this._lights?.sync())}_invalidateBindings(){this._activePlanId&&(this._bindingsPending={},this._board?.cancelAdjustment(),this._refreshControls())}_updateSyncNotice(){let i=this.shadowRoot.getElementById("syncNotice");if(!i)return;let t=!!this._pendingDraft,n=!this._online,o=t&&this._saveError,a=this._remoteChanged&&this._formDirty;i.hidden=!n&&!o&&!this._loadError&&!this._subscriptionError&&!a&&!this._bindingsPending;let r=this.shadowRoot.getElementById("livePill");if(r&&(r.hidden=this._mode!=="edit"||!this._unsubEvent||!i.hidden||t),i.hidden)return;i.querySelector("span").textContent=n?t?this._tr("\u5DF2\u65AD\u7EBF\uFF0C\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58","Offline \xB7 Unsaved changes"):this._tr("\u5DF2\u65AD\u7EBF","Offline"):o?this._tr("\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58","Unsaved changes"):a?this._tr("\u53E6\u4E00\u7AEF\u5DF2\u66F4\u65B0\uFF0C\u8F93\u5165\u5185\u5BB9\u5C1A\u672A\u5E94\u7528","Remote update \xB7 Unapplied input"):this._bindingsPending&&!this._loadError?this._tr("\u706F\u4F4D\u5F85\u540C\u6B65","Light bindings pending"):this._tr("\u540C\u6B65\u5931\u8D25","Sync failed");let l=i.querySelector("button");l.disabled=n,l.textContent=a?this._tr("\u67E5\u770B\u66F4\u65B0","Review"):this._tr("\u91CD\u8BD5","Retry"),l.onclick=()=>this._retrySync()}async _retrySync({automatic:i=!1}={}){if(!this._online||this._committing||this._loadingSeq)return;let t=this._controller,n=this._pendingDraft;if(this._formDirty&&!n&&this._activePlanId&&!i){this._openConfirmModal({title:this._tr("\u91CD\u65B0\u8F7D\u5165\u6237\u578B","Reload plan"),message:this._tr("\u91CD\u65B0\u8F7D\u5165\u4F1A\u653E\u5F03\u8868\u5355\u91CC\u5C1A\u672A\u5E94\u7528\u7684\u5185\u5BB9\u3002","Reloading discards unapplied form changes."),confirmLabel:this._tr("\u653E\u5F03\u8F93\u5165\u5E76\u8F7D\u5165","Discard input and reload"),danger:!0,onConfirm:()=>this._loadHAPlan(this._activePlanId)});return}if(!await this._flushDraft()||t!==this._controller||!this.isConnected||(this._unsubEvent||await this._subscribeEvents(),!this.isConnected||t!==this._controller||this._pendingDraft))return;let o=this._loadSeq;if(!(!await this._refreshPlanList(!1)||o!==this._loadSeq||this._pendingDraft)){if(!n&&this._failedTarget&&!this._formDirty&&this._plans.some(a=>a.id===this._failedTarget)){let a=this._failedTarget===this._activePlanId;await this._loadHAPlan(this._failedTarget,{keepCamera:a,bindingsOnly:a})}else if((!n||this._bindingsPending)&&this._activePlanId){let a=this._plans.find(l=>l.id===this._activePlanId),r=a?.id||this._plans[0]?.id||$;await this._loadHAPlan(r,{keepCamera:!!a,bindingsOnly:!0,background:!0})}else!this._activePlanId&&!t.canUndo&&this._plans.length&&await this._loadHAPlan(this._plans[0].id);this._updateSyncNotice()}}get narrow(){return this._narrow}set narrow(i){this._narrow=i,this._viewportWatch?.settle()}set route(i){this._route=i,this._initialized&&this._applyUrlIntent()}connectedCallback(){this._hass&&!this._initialized&&this._boot()}disconnectedCallback(){this._loadSeq++,this._loadingSeq=null,this._listSeq++,window.removeEventListener("pagehide",this._saveOnLeave),this._saveOnLeave(),this._chipObserver?.disconnect(),this._viewportWatch?.dispose(),this._viewportWatch=null,this._unsubscribeEvents(),clearTimeout(this._toastTimer),this._clearUnderlay(),this._modalEscHandler&&(window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=null),this._urlLocationHandler&&(window.removeEventListener("location-changed",this._urlLocationHandler),window.removeEventListener("popstate",this._urlLocationHandler),this._urlLocationHandler=null),this._disposeLights(),this._board?.destroy(),this._board=null,this._scene?.dispose(),this._scene=null,this._initialized=!1}_zh(){return/^zh/i.test(this._hass?.language||navigator.language)}_tr(i,t){return this._zh()?i:t}_isAdmin(){return this._hass?.user?!!this._hass.user.is_admin:!0}_readUrlIntent(){try{let i=new URLSearchParams(window.location.search||"");return{planId:i.get("plan_id")||null,mode:i.get("mode")==="edit"?"edit":i.get("mode")==="control"?"control":null}}catch{return{planId:null,mode:null}}}async _applyUrlIntent(){let{planId:i,mode:t}=this._readUrlIntent();i&&i!==this._activePlanId&&this._plans.some(n=>n.id===i)&&await this._loadHAPlan(i),t==="edit"&&this._isAdmin()?this._setMode("edit"):t==="control"&&this._setMode("control")}_toast(i){let t=this.shadowRoot.getElementById("toast");t&&(t.textContent=i,t.hidden=!1,this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{t.hidden=!0},2600))}async _boot(){this._initialized=!0;let i=this._readUrlIntent();this._mode=i.mode==="edit"&&this._isAdmin()?"edit":"control";let t=this.shadowRoot;t.innerHTML=`<style>${Ue}
${Po}</style>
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
    </div>`,this._controller=new Z(this._pendingDraft?.plan||W(this._zh()),{onChange:({reason:l,plan:s,selected:c,keepCamera:h})=>{l!=="select"&&(this._scene?.setPlan(s,{keepCamera:l!=="load"||h}),this._rebuildLightState()),this._scene&&this._scene.setSelected(this._mode==="edit"?c:null),(l==="mutate"||l==="undo"||l==="redo")&&this._scheduleAutoSaveDraft(),this._renderSidebar(),this._renderRoomChips(),this._updateTopbarState()}});let n=t.getElementById("stage"),o=t.getElementById("panelRoot");o.dataset.theme=this._theme;let a="house-control:safe-canvas";try{o.classList.toggle("safe-canvas",localStorage.getItem(a)==="true")}catch{}this._board=Oe(t.getElementById("controlHost"),{chinese:this._zh(),canvas:n,onMenu:()=>t.getElementById("haMenuBtn").click(),onPlan:l=>this._loadHAPlan(l),onEdit:()=>this._setMode("edit"),onTheme:l=>this._setTheme(l),onView:l=>this._setView(l),onRoom:l=>this._focusRoom(l),onSend:(l,s)=>this._toggleLight(l,s),onFloor:l=>{this._focusedRoomId=null,this._scene?.setFloor(l),this._controller.select(null),this._refreshControls()},onZoom:l=>this._scene?.zoomBy(l),onReset:()=>t.getElementById("resetCamBtn").click(),onRail:()=>{let l=o.classList.toggle("safe-canvas");try{localStorage.setItem(a,String(l))}catch{}this._refreshControls(),this._viewportWatch?.settle()}}),this._placeCanvas();try{this._scene=Fe(n,this._controller.plan,{theme:this._theme,viewMode:this._viewMode,lowQuality:this._lowQuality,editable:this._mode==="edit",onPick:l=>{if(this._mode==="control"){l?.kind==="room"?this._focusRoom(l.id):l||this._focusRoom(null);return}l?.kind==="room"||l?.kind==="furniture"?this._controller.select({kind:l.kind,id:l.id}):this._controller.select(null)},onProject:(l,s)=>this._board?.project(l,s),onLightToggle:l=>this._pickLight(l),onMoveFurniture:({id:l,position:s})=>{this._mode==="edit"&&this._controller.moveFurniture(l,s)}})}catch(l){console.warn("House Control Studio WebGL unavailable:",l),t.getElementById("webglFallback").hidden=!1,this._board.setUnavailable(!0)}this._viewportWatch=je(this,o,()=>this._scene?.resize()),this._wireTopbar(),t.getElementById("tabBody").addEventListener("input",l=>{l.target.matches("input:not([type=file]),select,textarea")&&(this._formDirty=!0)}),this._updateTopbarState(),this._urlLocationHandler=()=>this._applyUrlIntent(),window.addEventListener("location-changed",this._urlLocationHandler),window.addEventListener("popstate",this._urlLocationHandler),window.addEventListener("pagehide",this._saveOnLeave),this._chipObserver=new ResizeObserver(()=>this._revealActiveRoom()),this._chipObserver.observe(t.getElementById("roomChips"));let r=this._controller;this._pendingDraft&&(this._renderRoomChips(),this._renderSidebar()),await this._refreshPlanList(!0,i.planId||this._activePlanId),this.isConnected&&this._controller===r&&await this._subscribeEvents()}_placeCanvas(){if(!this._board)return;let i=this.shadowRoot,t=this._board.canvas,n=i.getElementById("controlHost");this._mode==="edit"?n.after(t):n.querySelector(".hc-render").prepend(t)}_setMode(i){let t=i==="edit"&&this._isAdmin()?"edit":"control";if(this._mode===t&&this.shadowRoot.getElementById("appShell")?.classList.contains(`mode-${t}`)){this._updateTopbarState();return}this._mode=t;let n=this.shadowRoot.getElementById("appShell");n&&(n.classList.toggle("mode-control",t==="control"),n.classList.toggle("mode-edit",t==="edit")),this._placeCanvas(),this._scene?.setEditable(t==="edit"),t==="control"?(this._flushDraft(),this._controller?.select(null),this._scene?.setSelected(null),this._scene?.focusRoom(this._focusedRoomId)):this._renderSidebar(),this._updateTopbarState(),this._renderRoomChips(),requestAnimationFrame(()=>this._scene?.resize())}_updateTopbarState(){let i=this.shadowRoot;if(!i)return;this._refreshControls();let t=this._mode==="edit",n=this._isAdmin(),o=!!(this._activePlanId&&(this._hasDraft||this._pendingDraft)),a=i.getElementById("brandMode");a&&(a.textContent=t?this._tr("\u7F16\u8F91\u4E2D","Editing"):"");let r=i.getElementById("draftIndicator");r&&(r.hidden=t||!o||!n);let l=i.getElementById("newPlanBtn");l&&(l.hidden=!t);let s=i.getElementById("lowQBtn");s&&(s.hidden=!t);let c=i.getElementById("copyPromptBtn");c&&(c.hidden=!t),this._updateSyncNotice();let h=i.getElementById("enterEditBtn");h&&(h.hidden=t||!n);let d=i.getElementById("donePublishBtn");d&&(d.hidden=!(t&&o));let p=i.getElementById("exitEditBtn");p&&(p.hidden=!t,p.textContent=o?this._tr("\u9000\u51FA\u7F16\u8F91","Exit"):this._tr("\u2713 \u5B8C\u6210\u7F16\u8F91","\u2713 Done"),p.classList.toggle("primary",!o))}_wireTopbar(){let i=this.shadowRoot,t=i.getElementById("moreTools"),n=()=>t.setAttribute("aria-expanded","false");t.onclick=()=>t.setAttribute("aria-expanded",String(t.getAttribute("aria-expanded")!=="true")),i.getElementById("appShell").addEventListener("click",o=>{t.contains(o.target)||n()}),t.closest(".topbar").onkeydown=o=>{o.key==="Escape"&&(n(),t.focus())},i.getElementById("extraTools").prepend(i.getElementById("newPlanBtn")),i.getElementById("haMenuBtn").onclick=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))},i.getElementById("planSelect").onchange=async o=>{await this._loadHAPlan(o.target.value)},i.getElementById("draftIndicator").onclick=()=>this._setMode("edit"),i.getElementById("enterEditBtn").onclick=()=>this._setMode("edit"),i.getElementById("exitEditBtn").onclick=()=>this._setMode("control"),i.getElementById("donePublishBtn").onclick=()=>this._confirmPublish({exitAfterPublish:!0}),i.getElementById("newPlanBtn").onclick=()=>this._openNewPlanModal(),i.getElementById("viewIsoBtn").onclick=()=>this._setView("isometric"),i.getElementById("viewTopBtn").onclick=()=>this._setView("top"),i.getElementById("resetCamBtn").onclick=()=>{this._focusedRoomId=null,this._scene?.resetView(),this._refreshControls(),this._renderRoomChips()},i.getElementById("lowQBtn").onclick=()=>{this._lowQuality=!this._lowQuality,this._scene?.setLowQuality(this._lowQuality),i.getElementById("lowQBtn").classList.toggle("active",this._lowQuality)},i.querySelectorAll("[data-theme-btn]").forEach(o=>{o.onclick=()=>this._setTheme(o.dataset.themeBtn)}),i.getElementById("copyPromptBtn").onclick=()=>this._openAiPromptModal(),i.querySelectorAll("[data-tab]").forEach(o=>{o.onclick=()=>{this._tab=o.dataset.tab,i.querySelectorAll("[data-tab]").forEach(a=>a.classList.toggle("active",a.dataset.tab===this._tab)),this._renderSidebar()}})}_focusRoom(i){this._focusedRoomId=i||null,this._scene?.focusRoom(this._focusedRoomId),this._renderRoomChips(),this._refreshControls()}_disposeLights(){this._offLight?.(),this._lights?.dispose(),this._offLight=this._lights=this._lightStore=this._lightPlan=null}_rebuildLightState(){if(!this._controller?.plan)return;this._board?.resetBindings();for(let n of this._lightPlan?.model.lights||[])this._scene?.setLightState(n.id,Re);if(this._disposeLights(),!this._controller.validation.valid){this._refreshControls();return}try{let n=!!this._activePlanId;this._lightPlan=De(Te(this._controller.plan),n?this._bindings:{},{saved:n,hasStaleBindings:n&&this._hasStaleBindings}),!n&&this._selectedPlan===$&&(this._lightPlan.initialBrightness=qe())}catch(n){this._refreshControls(),this._toast(n.message);return}this._lightPlan.hasStaleBindings&&this._toast(this._tr("\u90E8\u5206\u706F\u4F4D\u5DF2\u79FB\u9664\uFF0C\u8BF7\u590D\u6838\u8BBE\u5907\u7ED1\u5B9A","Some light anchors are missing. Review bindings.")),this._lights=$e(this._lightPlan,Ne(()=>this._hass),()=>this._refreshControls());let i=this._lightStore=this._lights.store,t=n=>this._scene?.setLightState(n,i.state.lights[n]);this._offLight=i.on(({id:n})=>t(n));for(let n of Object.keys(i.state.lights))t(n);this._refreshControls()}async _toggleLight(i,t){let n=this._lights;if(!(!n||this._bindingsPending||this._mode!=="control"||this._lightPlan.demo&&this._activePlanId))try{await n.send(i,t)}catch(o){n===this._lights&&this._toast(o?.message||this._tr("\u706F\u5149\u63A7\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u6743\u9650","Light control failed"))}}_pickLight(i){if(!this._board||!this._lightPlan||this._mode!=="control")return;let{demo:t,links:n}=this._lightPlan;if(!t&&!n.has(i))return;let o=this._scene?.floorId,a=l=>l.find(s=>t?s.id===i:n.get(s.id)===n.get(i)),r=a(ne(this._lightPlan,o,this._focusedRoomId));!r&&this._focusedRoomId&&(this._focusRoom(null),r=a(ne(this._lightPlan,o,null))),r&&this._board.selectLight(r.id)}_refreshControls(){if(!this._board||this._mode!=="control"||!this._controller)return;let i=this._controller.plan,t=i.floors||[],n=t.find(c=>c.id===this._scene?.floorId)||t[0],o=this._lightPlan,a=o?.demo&&!this._activePlanId,r=this._lights?.controls(n?.id,this._focusedRoomId,!!this._bindingsPending)||[],l=r.filter(c=>c.on&&c.available).length,s=l?this._tr(`${l} \u76CF\u706F\u4EAE\u7740`,`${l} on`):this._tr("\u672A\u5F00\u706F","All off");r.length?r.every(c=>!c.available)&&(s=this._tr("\u706F\u5177\u4E0D\u53EF\u7528","Lights unavailable")):o?.hasStaleBindings?s=this._tr("\u6CA1\u6709\u6709\u6548\u7ED1\u5B9A","No valid bindings"):this._focusedRoomId?s=this._tr("\u6B64\u623F\u95F4\u6CA1\u6709\u53EF\u63A7\u706F\u5177","No lights in room"):s=this._tr("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"),this._board.update({planId:this._selectedPlan,title:i.name||i.id,status:s,lights:r,plans:Array.from(this.shadowRoot.getElementById("planSelect").options,c=>({id:c.value,name:c.text})),hint:a?this._tr("\u6F14\u793A","Demo"):this._hasDraft?this._tr("\u8349\u7A3F","Draft"):"",floors:t,floorId:n?.id,rooms:n?.rooms||[],roomId:this._focusedRoomId,theme:this._theme,view:this._viewMode,canEdit:this._isAdmin(),safeCanvas:this.shadowRoot.getElementById("panelRoot").classList.contains("safe-canvas")})}_closeModal(){let i=this.shadowRoot.getElementById("modalBackdrop");i&&(i.hidden=!0,i.replaceChildren(),this._modalEscHandler&&(window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=null))}_openModal(i){let t=this.shadowRoot.getElementById("modalBackdrop");return t?(t.innerHTML=`<div class="modal-card" role="dialog" aria-modal="true">${i}</div>`,t.hidden=!1,t.onclick=n=>{n.target===t&&this._closeModal()},this._modalEscHandler&&window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=n=>{n.key==="Escape"&&this._closeModal()},window.addEventListener("keydown",this._modalEscHandler),t.querySelectorAll("[data-modal-close]").forEach(n=>{n.onclick=()=>this._closeModal()}),t):null}async _copyText(i,t=null){try{if(navigator.clipboard?.writeText&&window.isSecureContext)return await navigator.clipboard.writeText(i),!0}catch{}try{let n=t||document.createElement("textarea");t||(n.value=i,n.setAttribute("readonly",""),n.style.cssText="position:fixed;top:-9999px;left:-9999px;opacity:0;",this.shadowRoot.appendChild(n)),n.focus(),n.select(),n.setSelectionRange(0,n.value.length);let o=document.execCommand("copy");return t||n.remove(),!!o}catch{return!1}}_buildAiPrompt(){let i=this._zh()?Co:Eo;if(!this._activePlanId)return i;let t=this._zh()?`

\u76EE\u6807\u6237\u578B ID\uFF1A${this._activePlanId}\uFF08\u8BF7\u76F4\u63A5\u66F4\u65B0\u6216\u5199\u5165\u6B64\u8349\u7A3F\uFF0C\u65E0\u9700\u65B0\u5EFA\u5176\u4ED6 ID\uFF09\u3002`:`

Target plan_id: ${this._activePlanId} (update this draft directly instead of creating another ID).`;return i+t}async _openAiPromptModal(){let i=this._buildAiPrompt(),t=await this._copyText(i),n=t?`<span class="badge ok">\u2713 ${this._tr("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","Copied to clipboard")}</span>`:`<span class="badge">${this._tr("\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u590D\u5236","Click Copy below")}</span>`,o=this._openModal(`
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
        <textarea class="prompt-area" id="aiPromptArea" spellcheck="false">${v(i)}</textarea>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr("\u5173\u95ED","Close")}</button>
        <button class="btn primary" id="modalCopyBtn" type="button">${this._tr("\u4E00\u952E\u590D\u5236\u63D0\u793A\u8BCD","Copy Prompt")}</button>
      </div>
    `);if(!o)return;let a=o.querySelector("#aiPromptArea"),r=o.querySelector("#modalCopyBtn");t&&this._toast(this._tr("\u5DF2\u590D\u5236 AI \u5EFA\u6A21\u63D0\u793A\u8BCD\uFF01\u53BB\u53D1\u7ED9\u8FDE\u63A5 HA MCP \u7684 AI \u5427","Copied AI modeling prompt!")),r.onclick=async()=>{await this._copyText(a.value,a)?(r.textContent=this._tr("\u2713 \u5DF2\u590D\u5236","\u2713 Copied"),this._toast(this._tr("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","Copied to clipboard")),setTimeout(()=>{r.textContent=this._tr("\u4E00\u952E\u590D\u5236\u63D0\u793A\u8BCD","Copy Prompt")},1800)):(a.focus(),a.select(),this._toast(this._tr("\u5DF2\u5168\u9009\uFF0C\u8BF7\u6309 Ctrl/Cmd+C \u590D\u5236","Selected all \u2014 press Ctrl/Cmd+C")))}}_openNewPlanModal(){let i=this._openModal(`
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
            <input type="radio" name="planSeed" value="${M}">
            <div><b>${this._tr("\u5357\u7A97 \xB7 72\u33A1","Southlight \xB7 72 m\xB2")}</b><small>${this._tr("\u4E00\u5BA4\u4E00\u4E66\u623F\uFF0C\u5F00\u653E\u5F0F\u9910\u53A8\u548C\u5357\u5411\u9633\u53F0\u3002\u53EA\u590D\u5236\u6237\u578B\uFF0C\u4E0D\u7ED1\u5B9A\u8BBE\u5907\u3002","A bedroom, study, open kitchen and balcony. Copies the plan without device bindings.")}</small></div>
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
    `);if(!i)return;let t=i.querySelector("#newPlanName"),n=i.querySelector("#newPlanId"),o=i.querySelector("#confirmNewPlanBtn");n.focus(),n.select(),o.onclick=async()=>{let a=n.value.trim().toLowerCase().replace(/[^a-z0-9_.-]+/g,"_"),r=t.value.trim()||a;if(!/^[a-z0-9][a-z0-9_.-]{0,63}$/.test(a)||a.includes("..")){this._toast(this._tr("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6237\u578B ID","Enter a valid plan ID"));return}if(this._plans.some(s=>s.id===a)){n.setCustomValidity(this._tr("\u8BE5\u6237\u578B ID \u5DF2\u5B58\u5728","This plan ID already exists")),n.reportValidity(),n.setCustomValidity("");return}let l=i.querySelector('input[name="planSeed"]:checked')?.value||"blank";o.disabled=!0;try{if(!await this._flushDraft()){o.disabled=!1;return}if(l==="sample"||l===M){let s=we(l==="sample"?"apt_100m2":M,this._zh());await this._hass.callWS({type:"house_control/plans/save_draft",plan_id:a,expected_revision:0,plan:{...s,id:a,name:r}})}else await this._hass.callWS({type:"house_control/plans/create",plan_id:a,name:r,theme:this._theme});this._closeModal(),this._toast(this._tr(`\u5DF2\u521B\u5EFA\u8349\u7A3F ${a}`,`Created draft ${a}`)),await this._refreshPlanList(!1),await this._loadHAPlan(a),this._setMode("edit")}catch(s){o.disabled=!1,this._toast(s.message||"Create failed")}}}_openConfirmModal({title:i,message:t,confirmLabel:n,danger:o=!1,onConfirm:a}){let r=this._controller.plan,l=this._openModal(`
      <div class="modal-head">
        <h2>${v(i)}</h2>
        <button class="btn" data-modal-close type="button" aria-label="Close">\u2715</button>
      </div>
      <div class="modal-body">
        <p style="margin:0;font-size:13.5px;line-height:1.55;color:var(--text)">${v(t)}</p>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr("\u53D6\u6D88","Cancel")}</button>
        <button class="btn ${o?"danger subtle":"primary"}" id="modalConfirmOk" type="button">${v(n)}</button>
      </div>
    `);l&&(l.querySelector("#modalConfirmOk").onclick=async()=>{if(this._closeModal(),r!==this._controller.plan){this._toast(this._tr("\u6237\u578B\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u6838\u5BF9\u540E\u786E\u8BA4","The plan changed. Review it before confirming."));return}await a()})}_confirmPublish({exitAfterPublish:i=!1}={}){let t=this._activePlanId;!t||!this._hasDraft&&!this._pendingDraft||this._openConfirmModal({title:this._tr("\u786E\u8BA4\u53D1\u5E03\u6B63\u5F0F\u6237\u578B","Publish Floor Plan"),message:this._tr(`\u786E\u8BA4\u5C06\u8349\u7A3F\u300C${this._activePlanId}\u300D\u53D1\u5E03\u4E3A\u6B63\u5F0F\u6237\u578B\uFF1F\u53D1\u5E03\u540E\u6240\u6709\u5F15\u7528\u8BE5\u6237\u578B\u7684\u4EEA\u8868\u76D8\u5361\u7247\u5C06\u81EA\u52A8\u540C\u6B65\u66F4\u65B0\u3002`,`Publish draft "${this._activePlanId}" live? All dashboard cards using this plan will auto-refresh.`),confirmLabel:this._tr("\u786E\u8BA4\u53D1\u5E03","Publish Live"),onConfirm:async()=>{await this._commitPlanAction(t,"publish",{confirm:!0})&&(this._toast(this._tr("\u5DF2\u6B63\u5F0F\u53D1\u5E03","Published live!")),i&&this._setMode("control"))}})}async _commitPlanAction(i,t,n={}){if(this._committing||this._loadingSeq||i!==this._activePlanId)return!1;let o=this.shadowRoot.getElementById("appShell");this._committing=!0,o.inert=!0;try{if(!await this._flushDraft()||i!==this._activePlanId||(await this._hass.callWS({type:"house_control/plans/"+t,plan_id:i,expected_revision:this._serverRevision,...n}),await this._refreshPlanList(!1),i!==this._activePlanId))return!1;let a=t==="discard_draft"&&!this._hasPublished,r=a?this._plans[0]?.id||$:i;return await this._loadHAPlan(r,{keepCamera:!a})}catch(a){return this._toast(a.message||this._tr("\u64CD\u4F5C\u5931\u8D25","Action failed")),!1}finally{o.inert=!1,this._committing=!1}}_setTheme(i){Ae.includes(i)&&(this._theme=i,this.shadowRoot.getElementById("panelRoot").dataset.theme=i,this._scene?.setTheme(i),this._refreshControls(),this.shadowRoot.querySelectorAll("[data-theme-btn]").forEach(t=>t.classList.toggle("active",t.dataset.themeBtn===i)))}_setView(i){this._viewMode=i,this._scene?.setViewMode(i),this._refreshControls(),this.shadowRoot.getElementById("viewIsoBtn").classList.toggle("active",i==="isometric"),this.shadowRoot.getElementById("viewTopBtn").classList.toggle("active",i==="top")}_unsubscribeEvents(){this._eventToken=null;try{this._unsubEvent?.()?.catch?.(()=>{})}catch{}this._unsubEvent=null}async _subscribeEvents(){if(!this._online||!this._hass?.connection?.subscribeEvents||this._eventToken)return;let i=this._eventToken={},t=this._controller,n=()=>this.isConnected&&this._controller===t&&this._eventToken===i;try{let o=await this._hass.connection.subscribeEvents(async a=>{let r=a?.data?.plan_id,l=a?.data?.action;if(!n()||this._committing)return;r===this._activePlanId&&l==="bindings_saved"&&(this._invalidateBindings(),this._updateSyncNotice());let s=this._loadSeq,c=!this._plans.length&&!this._activePlanId&&!t.canUndo;if(await this._refreshPlanList(!1),!(!n()||s!==this._loadSeq||this._loadingSeq||this._pendingDraft||this._committing)&&r&&(this._activePlanId===r||c)){let h=this._plans.find(d=>d.id===r);if(l==="draft_saved"&&h?.draftRevision===this._serverRevision&&this._hasDraft)return;if(this._formDirty){this._remoteChanged=!0,this._updateSyncNotice();return}if(l==="draft_discarded"&&!h){await this._loadHAPlan(this._plans[0]?.id||$,{background:!0});return}if(!await this._loadHAPlan(r,{keepCamera:!c,bindingsOnly:l==="bindings_saved",background:!0}))return;this._toast(this._tr(`\u5B9E\u65F6\u540C\u6B65\uFF1A${r}\uFF08${l}\uFF09`,`Live update: ${r} (${l})`))}},"house_control_plan_updated");n()?(this._unsubEvent=o,this._subscriptionError=!1):await o()}catch{n()&&(this._eventToken=null,this._subscriptionError=!0)}finally{this._controller===t&&this.isConnected&&this._updateSyncNotice()}}async _refreshPlanList(i=!1,t=null){let n=++this._listSeq;try{let[a,r]=await Promise.all([this._hass.callWS({type:"house_control/plans/list"}),this._hass.callWS({type:"house_control/ha_context"}).catch(()=>this._haContext)]);if(n!==this._listSeq)return;this._loadError=!1,this._plans=a?.plans||[],this._haContext=r||{floors:[],areas:[],entities:[]}}catch(a){return n!==this._listSeq?void 0:(this._toast(a.message||this._tr("\u52A0\u8F7D\u6237\u578B\u5217\u8868\u5931\u8D25","Could not load plans")),this._loadError=!0,this._updateSyncNotice(),!1)}let o=this.shadowRoot.getElementById("planSelect");o.replaceChildren();for(let a of this._plans){let r=a.hasDraft?a.hasPublished?this._tr(" [\u8349\u7A3F]"," [Draft]"):this._tr(" [\u65B0\u8349\u7A3F]"," [New draft]"):"",l=`${a.name} (${a.id})${r}`,s=new Option(this._plans.length===1?a.name||a.id:l,a.id);s.title=l,o.add(s)}for(let a of xe)o.add(new Option(this._tr("\u793A\u4F8B \xB7 "+a.zh,"Sample \xB7 "+a.en),"template:"+a.id));if(o.value=this._selectedPlan,this._refreshControls(),i){let a=this._plans.find(r=>r.id===t);return this._loadHAPlan(a?.id||this._plans[0]?.id||$)}return!0}async _loadHAPlan(i,{keepCamera:t=!1,bindingsOnly:n=!1,discardLocal:o=!1,background:a=!1}={}){let r=++this._loadSeq;this._loadingSeq=r;let l=this.shadowRoot.getElementById("planSelect");l.value=this._selectedPlan;try{if(!o&&!await this._flushDraft()||r!==this._loadSeq)return!1;let s=this._controller.plan,c=i.startsWith("template:"),h,d;do if(d=this._bindingsPending,h=c?{plan:we(i.slice(9),this._zh()),source:"template"}:await this._hass.callWS({type:"house_control/plans/get",plan_id:i,target:"auto"}),r!==this._loadSeq||this._controller.plan!==s)return!1;while(i===this._activePlanId&&d!==this._bindingsPending);if(!h?.plan)throw new Error(this._tr("\u672A\u627E\u5230\u6237\u578B","Plan not found"));return a&&this._formDirty?(this._remoteChanged=!0,this._updateSyncNotice(),!1):(o&&(this._pendingDraft=null,this._saveError=!1),this._loadError=!1,this._failedTarget=null,this._bindingsPending=null,this._bindings=h.bindings||{},this._hasStaleBindings=h.hasStaleBindings===!0,this._areaBindings=h.areaBindings||{},this._suggestions=null,n&&i===this._selectedPlan&&this._serverRevision===h.plan.metadata?.revision&&this._planSource===h.source?(this._rebuildLightState(),this._tab==="bindings"&&!this._formDirty&&this._renderSidebar(),!0):(i!==this._selectedPlan&&this._clearUnderlay(),this._selectedPlan=i,this._activePlanId=c?null:i,this._serverRevision=h.plan.metadata?.revision??0,this._planSource=h.source,this._hasDraft=!!h.hasDraft,this._hasPublished=!!h.hasPublished,this._revisions=[],(!t||!h.plan.floors?.some(p=>p.rooms?.some(u=>u.id===this._focusedRoomId)))&&(this._focusedRoomId=null,this._scene?.focusRoom(null)),l.value=i,this._controller.setPlan(h.plan,{keepCamera:t}),c||this._refreshRevisions(i),!0))}catch(s){return r===this._loadSeq&&(this._toast(s.message||`Failed to load ${i}`),this._failedTarget=i,this._loadError=!0,this._updateSyncNotice()),!1}finally{this._loadingSeq===r&&(this._loadingSeq=null,this._updateSyncNotice())}}async _refreshRevisions(i){let t=this._loadSeq;try{let n=await this._hass.callWS({type:"house_control/plans/revisions",plan_id:i});if(t!==this._loadSeq||i!==this._activePlanId)return;this._revisions=n?.revisions||[],this._tab==="revisions"&&this._renderSidebar()}catch(n){t===this._loadSeq&&this._tab==="revisions"&&this._toast(n.message||"History unavailable")}}_clearUnderlay(){this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=null;let i=this.shadowRoot.getElementById("underlayLayer");i&&(i.hidden=!0),this.shadowRoot.getElementById("underlayImg")?.removeAttribute("src")}_scheduleAutoSaveDraft(){this._activePlanId&&(this._pendingDraft={plan_id:this._activePlanId,plan:this._controller.plan},clearTimeout(this._saveTimer),this._saveTimer=setTimeout(()=>this._flushDraft(),650))}_flushDraft(){return clearTimeout(this._saveTimer),this._saving?this._saving:this._pendingDraft?(this._saving=this._savePendingDrafts().finally(()=>{this._saving=null}),this._saving):Promise.resolve(!0)}async _savePendingDrafts(){try{for(;this._pendingDraft;){let i=this._pendingDraft,t=await this._hass.callWS({type:"house_control/plans/save_draft",...i,expected_revision:this._serverRevision});this._serverRevision=t.revision,t.plan?.metadata&&this._controller.plan===i.plan&&(this._controller.plan.metadata=t.plan.metadata),i===this._pendingDraft&&(this._pendingDraft=null)}return this._saveError=!1,this._hasDraft=!0,this._planSource="draft",this.isConnected&&(this._updateTopbarState(),this._refreshRevisions(this._activePlanId),this._toast(this._tr("\u4FEE\u6539\u5DF2\u81EA\u52A8\u4FDD\u5B58\u81F3\u8349\u7A3F","Saved changes to draft"))),!0}catch(i){return this._saveError=!0,this._updateSyncNotice(),this.isConnected&&i.code==="REVISION_CONFLICT"?this._openConfirmModal({title:this._tr("\u8349\u7A3F\u7248\u672C\u51B2\u7A81","Draft changed elsewhere"),message:this._tr("\u4F60\u7684\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58\u3002\u53D6\u6D88\u540E\u53EF\u5728\u300C\u5BF9\u7167\u6237\u578B\u56FE\u300D\u5BFC\u51FA\u526F\u672C\uFF0C\u6216\u653E\u5F03\u672C\u5730\u4FEE\u6539\u5E76\u91CD\u65B0\u52A0\u8F7D\u3002","Changes were not saved. Cancel to export a copy under Tools, or discard local edits and reload."),confirmLabel:this._tr("\u653E\u5F03\u672C\u5730\u4FEE\u6539\u5E76\u91CD\u65B0\u52A0\u8F7D","Discard local edits and reload"),danger:!0,onConfirm:async()=>{await this._loadHAPlan(this._activePlanId,{discardLocal:!0})}}):this._toast(i.message||this._tr("\u8349\u7A3F\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5","Save failed. Please retry.")),!1}}_renderRoomChips(){let i=this.shadowRoot.getElementById("roomChips");if(!i||!this._controller)return;i.replaceChildren();let t=this._controller.plan.floors||[],n=t.find(r=>r.id===this._scene?.floorId)||t[0];if(t.length>1&&this._scene){let r=document.createElement("select");r.className="ctrl",r.setAttribute("aria-label",this._tr("\u697C\u5C42","Floor"));for(let l of t)r.add(new Option(l.name||l.id,l.id));r.value=n.id,r.onchange=()=>{this._focusedRoomId=null,this._scene.setFloor(r.value),this._controller.select(null),this._refreshControls()},i.append(r)}let o=this._mode==="control"?!this._focusedRoomId:!this._controller.selected,a=document.createElement("button");a.className="btn"+(o?" active":""),a.textContent=this._tr("\u5168\u90E8","All"),a.onclick=()=>{this._focusedRoomId=null,this._scene?.focusRoom(null),this._mode==="edit"?this._controller.select(null):(this._renderRoomChips(),this._refreshControls())},i.append(a);for(let r of n?.rooms||[]){let l=this._mode==="control"?this._focusedRoomId===r.id:this._controller.selected?.kind==="room"&&this._controller.selected.id===r.id,s=document.createElement("button");s.className="btn"+(l?" active":""),s.textContent=r.name,s.onclick=()=>{this._mode==="control"?this._focusRoom(r.id):(this._scene?.focusRoom(r.id),this._controller.select({kind:"room",id:r.id}))},i.append(s)}this._revealActiveRoom()}_revealActiveRoom(){let i=this.shadowRoot.getElementById("roomChips"),t=i?.querySelector(".active");if(!t||!i.clientWidth)return;let n=i.getBoundingClientRect(),o=t.getBoundingClientRect();t===i.querySelector("button")?i.scrollLeft=0:o.left<n.left?i.scrollLeft+=o.left-n.left-4:o.right>n.right&&(i.scrollLeft+=o.right-n.right+4)}_renderSidebar(){let i=this.shadowRoot.getElementById("tabBody");!i||!this._controller||(this._formDirty=!1,this._remoteChanged=!1,this._updateSyncNotice(),this._tab==="edit"?this._renderEditTab(i):this._tab==="bindings"?this._renderBindingsTab(i):this._tab==="revisions"?this._renderRevisionsTab(i):this._renderToolsTab(i))}_renderEditTab(i){let t=this._controller.validation,n=t.stats||{rooms:0,walls:0,furniture:0,totalAreaM2:0,sharedWalls:0,openings:0},o=this._controller.findSelectedObject(),a=this._controller.plan.metadata?.uncertainItems||[],r=`<div class="tab-intro">${this._tr("\u8C03\u6574\u623F\u95F4\u540D\u79F0\u3001\u5730\u677F\u6750\u8D28\u3001\u5BB6\u5177\u4F4D\u7F6E\u5C3A\u5BF8\u4E0E\u6BD4\u4F8B\uFF0C\u5E76\u67E5\u770B\u6821\u9A8C\u7ED3\u679C\u3002","Edit room names, floor materials, furniture placement/size, scale, and validation.")}</div>`,l=this._activePlanId?this._hasDraft||this._pendingDraft?`<div class="draft-banner">
              <div style="font-size:12.5px;font-weight:600">${this._tr("\u5F53\u524D\u6B63\u5728\u9884\u89C8\u8349\u7A3F \xB7 \u786E\u8BA4\u65E0\u8BEF\u540E\u53D1\u5E03\u5230\u4EEA\u8868\u76D8","Viewing Draft \xB7 Confirm to publish live")}</div>
              <div class="row">
                <button class="btn primary" id="publishBtn">${this._tr("\u5B8C\u6210\u5E76\u53D1\u5E03","Publish")}</button>
                <button class="btn" id="repairBtn">${this._tr("\u81EA\u52A8\u4FEE\u590D","Repair")}</button>
                <button class="btn danger" id="discardBtn">${this._tr("\u653E\u5F03\u8349\u7A3F","Discard")}</button>
              </div>
            </div>`:`<div class="row" style="justify-content:space-between">
              <span class="badge ok">${this._tr("\u5DF2\u53D1\u5E03\u7248\u672C Published","Published")}</span>
              <span style="font-size:11.5px;color:var(--muted)">plan_id: <code>${v(this._activePlanId)}</code></span>
            </div>`:`<div class="draft-banner">
          <div style="font-size:12px">${this._tr("\u5F53\u524D\u4E3A\u5185\u7F6E\u793A\u4F8B\u3002\u70B9\u51FB\u4E0A\u65B9\u300C+ \u65B0\u5EFA\u300D\u6216\u76F4\u63A5\u8BA9\u8FDE\u63A5 HA MCP \u7684 AI \u6839\u636E\u6237\u578B\u56FE\u751F\u6210\u4F60\u7684\u4F4F\u5B85\u3002","Viewing built-in sample. Click + New or ask your MCP AI client to model your home.")}</div>
        </div>`,s="";if(!o)s=`
        <h3>${this._tr("\u7F16\u8F91\u6A21\u578B","Edit Model")}</h3>
        <div style="color:var(--muted);font-size:12px">${this._tr("\u70B9\u51FB 3D \u6A21\u578B\u4E2D\u7684\u623F\u95F4\u6216\u5BB6\u5177\u5373\u53EF\u7F16\u8F91\uFF1B\u62D6\u52A8\u5DF2\u9009\u4E2D\u7684\u5BB6\u5177\u53EF\u5728\u5730\u9762\u5E73\u79FB\u3002","Click any room or furniture to edit; drag selected furniture on the floor.")}</div>
        <div class="field"><label>${this._tr("\u5168\u5C4B\u5730\u677F","All Floors")}</label>
          <select class="ctrl" id="allFloorMat">
            ${Object.values(te).map(d=>`<option value="${d.id}">${d.zh} (${d.name})</option>`).join("")}
          </select>
        </div>
        <div class="row"><button class="btn primary" id="applyAllFloorBtn">${this._tr("\u5E94\u7528\u5230\u6240\u6709\u623F\u95F4","Apply to all rooms")}</button></div>
        <div class="field"><label>${this._tr("\u6BD4\u4F8B\u6821\u51C6","Scale")}</label><input class="ctrl" id="scaleFactorIn" type="number" step="0.01" value="1.00" min="0.2" max="5"></div>
        <div class="row"><button class="btn" id="applyScaleBtn">${this._tr("\u6309\u500D\u7387\u6821\u51C6\u6BD4\u4F8B","Calibrate scale")}</button></div>
      `;else if(o.kind==="room"){let d=o.object;s=`
        <h3>${this._tr("\u623F\u95F4","Room")} \xB7 ${v(d.id)}</h3>
        <div class="field"><label>${this._tr("\u540D\u79F0","Name")}</label><input class="ctrl" id="roomNameIn" value="${v(d.name)}"></div>
        <div class="field"><label>${this._tr("\u5730\u677F","Floor")}</label>
          <select class="ctrl" id="roomMatIn">
            ${Object.values(te).map(p=>`<option value="${p.id}" ${p.id===d.floorMaterial?"selected":""}>${p.zh} (${p.name})</option>`).join("")}
          </select>
        </div>
        <div class="field"><label>${this._tr("\u5899\u9762","Wall")}</label>
          <select class="ctrl" id="roomWallMatIn">
            ${Object.values(Se).map(p=>`<option value="${p.id}" ${p.id===(d.wallMaterial||"warm_white")?"selected":""}>${p.zh} (${p.name})</option>`).join("")}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="saveRoomBtn">${this._tr("\u4FDD\u5B58\u4FEE\u6539","Apply")}</button>
          <button class="btn danger" id="delObjBtn">${this._tr("\u5220\u9664\u623F\u95F4","Delete")}</button>
        </div>
      `}else if(o.kind==="furniture"){let d=o.object,p=t.normalized?.floors.find(u=>u.id===o.floorId)?.furniture.find(u=>u.id===d.id)?.dimensions||d.dimensions||{};s=`
        <h3>${this._tr("\u5BB6\u5177","Furniture")} \xB7 ${v(d.id)}</h3>
        <div class="grid-2">
          <label style="font-size:11px;color:var(--muted)">X (m)<input class="ctrl" id="fx" type="number" step="0.05" value="${d.position[0]}"></label>
          <label style="font-size:11px;color:var(--muted)">Z (m)<input class="ctrl" id="fz" type="number" step="0.05" value="${d.position[1]}"></label>
        </div>
        <div class="grid-3">
          <label style="font-size:11px;color:var(--muted)">W<input class="ctrl" id="fw" type="number" step="0.05" value="${p.width}"></label>
          <label style="font-size:11px;color:var(--muted)">D<input class="ctrl" id="fd" type="number" step="0.05" value="${p.depth}"></label>
          <label style="font-size:11px;color:var(--muted)">H<input class="ctrl" id="fh" type="number" step="0.05" value="${p.height}"></label>
        </div>
        <div class="field"><label>${this._tr("\u65CB\u8F6C","Rot")}</label><input class="ctrl" id="frot" type="number" step="15" value="${d.rotation??0}"></div>
        <div class="row">
          <button class="btn" id="rotMinus">-90\xB0</button>
          <button class="btn" id="rotPlus">+90\xB0</button>
          <button class="btn primary" id="applyFurnBtn">${this._tr("\u5E94\u7528","Apply")}</button>
          <button class="btn danger" id="delObjBtn">${this._tr("\u5220\u9664","Delete")}</button>
        </div>
      `}let c=t.valid?`<span class="badge ok">\u2713 ${this._tr("\u6821\u9A8C\u901A\u8FC7","Valid")}</span>`:`<span class="badge err">${t.errorCount} Errors</span>`,h=[...t.issues.map(d=>`<div class="issue ${d.severity}"><b>${v(d.code)}</b>: ${v(d.message)}<small>${v(d.suggestion||"")}</small></div>`),...a.map(d=>`<div class="issue"><b>${this._tr("\u5F85\u786E\u8BA4","Uncertain")}</b>: ${v(d.message)}</div>`)].join("")||`<div class="issue">${this._tr("\u65E0\u51E0\u4F55\u6216\u7ED3\u6784\u9519\u8BEF\u3002","No validation issues.")}</div>`;i.innerHTML=`
      ${r}
      ${l}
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
      <section class="card">${s}</section>
      <section class="card"><h3>${this._tr("\u6821\u9A8C\u4E0E\u5F85\u786E\u8BA4","Validation")} ${c}</h3><div class="issue-list">${h}</div></section>
    `,i.querySelector("#undoBtn").onclick=()=>this._controller.undo(),i.querySelector("#redoBtn").onclick=()=>this._controller.redo(),i.querySelector("#publishBtn")&&(i.querySelector("#publishBtn").onclick=()=>this._confirmPublish({exitAfterPublish:!1})),i.querySelector("#repairBtn")&&(i.querySelector("#repairBtn").onclick=()=>{let d=this._controller.repair();this._toast(this._tr(`\u81EA\u52A8\u4FEE\u590D\u5B8C\u6210\uFF08${d.repairCount} \u9879\uFF09`,`Repaired ${d.repairCount} item(s)`))}),i.querySelector("#discardBtn")&&(i.querySelector("#discardBtn").onclick=()=>{this._openConfirmModal({title:this._tr("\u653E\u5F03\u672A\u53D1\u5E03\u8349\u7A3F","Discard Draft"),message:this._tr(`\u786E\u8BA4\u653E\u5F03\u300C${this._activePlanId}\u300D\u5F53\u524D\u7684\u672A\u53D1\u5E03\u8349\u7A3F\uFF1F\u5DF2\u53D1\u5E03\u7684\u6B63\u5F0F\u7248\u672C\u4E0D\u4F1A\u53D7\u5F71\u54CD\u3002`,`Discard the active draft for "${this._activePlanId}"? Your published plan will not be affected.`),confirmLabel:this._tr("\u786E\u8BA4\u653E\u5F03","Discard"),danger:!0,onConfirm:async()=>{await this._commitPlanAction(this._activePlanId,"discard_draft")&&this._toast(this._tr("\u8349\u7A3F\u5DF2\u653E\u5F03","Draft discarded"))}})}),i.querySelector("#applyAllFloorBtn")&&(i.querySelector("#applyAllFloorBtn").onclick=()=>this._controller.setAllFloorMaterial(i.querySelector("#allFloorMat").value),i.querySelector("#applyScaleBtn").onclick=()=>{let d=parseFloat(i.querySelector("#scaleFactorIn").value);Number.isFinite(d)&&d>0&&d!==1&&this._controller.calibrateScale({factor:d})}),i.querySelector("#saveRoomBtn")&&(i.querySelector("#saveRoomBtn").onclick=()=>{this._controller.dispatch({op:"update_room",roomId:o.object.id,name:i.querySelector("#roomNameIn").value.trim()||o.object.name,floorMaterial:i.querySelector("#roomMatIn").value,wallMaterial:i.querySelector("#roomWallMatIn").value})},i.querySelector("#delObjBtn").onclick=()=>this._controller.deleteSelected()),i.querySelector("#applyFurnBtn")&&(i.querySelector("#rotMinus").onclick=()=>this._controller.rotateFurniture(o.object.id,{delta:-90}),i.querySelector("#rotPlus").onclick=()=>this._controller.rotateFurniture(o.object.id,{delta:90}),i.querySelector("#applyFurnBtn").onclick=()=>Ji(this._controller,o.object.id,i),i.querySelector("#delObjBtn").onclick=()=>this._controller.deleteSelected())}_renderBindingsTab(i){let t=`<div class="tab-intro">${this._tr("\u5C06\u6237\u578B\u4E2D\u7684\u623F\u95F4\u4E0E\u706F\u5177\u951A\u70B9\u7ED1\u5B9A\u5230 Home Assistant \u533A\u57DF\u4E0E\u771F\u5B9E\u706F\u5149\u5B9E\u4F53\u3002","Link rooms and light anchors in your plan to real Home Assistant areas and light entities.")}</div>`;if(!this._activePlanId){i.innerHTML=`${t}<section class="card"><h3>${this._tr("\u8BBE\u5907\u7ED1\u5B9A","HA Bindings")}</h3><p style="color:var(--muted);font-size:12.5px">${this._tr("\u8BF7\u5148\u9009\u62E9\u6216\u521B\u5EFA\u4E00\u4E2A\u5DF2\u4FDD\u5B58\u7684 HA \u6237\u578B\u540E\u518D\u7ED1\u5B9A Home Assistant \u533A\u57DF\u4E0E\u706F\u5177\u3002","Select or create a saved HA plan first.")}</p></section>`;return}let n=(this._haContext.entities||[]).filter(c=>c.domain==="light"||c.domain==="switch"),o=this._haContext.areas||[],a=(this._controller.plan.floors||[]).flatMap(c=>c.rooms||[]),r=(this._controller.plan.floors||[]).flatMap(c=>(c.deviceAnchors||[]).filter(h=>h.kind==="light")),l=a.map(c=>{let h=this._areaBindings[c.id]||this._suggestions?.roomMatches?.find(d=>d.roomId===c.id)?.suggestedHaAreaId||"";return`<div class="bind-row">
        <b>${v(c.name)} <small>(${v(c.id)})</small></b>
        <select class="ctrl" data-area-room="${v(c.id)}">
          <option value="">\u2014 ${this._tr("\u672A\u7ED1\u5B9A\u533A\u57DF","Unassigned")} \u2014</option>
          ${o.map(d=>`<option value="${v(d.area_id)}" ${d.area_id===h?"selected":""}>${v(d.name)} (${v(d.area_id)})</option>`).join("")}
        </select>
      </div>`}).join(""),s=r.map(c=>{let h=this._bindings[c.id]||this._suggestions?.entitySuggestions?.find(d=>d.anchorId===c.id)?.entityId||"";return`<div class="bind-row">
        <b>${v(c.name||c.id)} <small>(${v(c.id)})</small></b>
        <select class="ctrl" data-entity-anchor="${v(c.id)}">
          <option value="">\u2014 ${this._tr("\u672A\u7ED1\u5B9A\u706F\u5177\uFF08\u6F14\u793A\uFF09","Unbound")} \u2014</option>
          ${n.map(d=>`<option value="${v(d.entity_id)}" ${d.entity_id===h?"selected":""}>${v(d.name)} (${v(d.entity_id)})</option>`).join("")}
        </select>
      </div>`}).join("")||`<div style="color:var(--muted);font-size:12px">${this._tr("\u6B64\u6237\u578B\u6682\u65E0\u706F\u5177\u951A\u70B9\uFF08\u53EF\u5728 AI \u5BF9\u8BDD\u4E2D\u8BA9 AI \u6DFB\u52A0\u5404\u623F\u95F4\u706F\u5149\u951A\u70B9\uFF09\u3002","No light anchors yet.")}</div>`;i.innerHTML=`
      ${t}
      <section class="card">
        <h3>${this._tr("\u667A\u80FD\u5339\u914D\u5EFA\u8BAE","Auto-Match HA Registry")}</h3>
        <div style="font-size:12px;color:var(--muted)">${this._tr("\u7ED1\u5B9A\u5173\u7CFB\u72EC\u7ACB\u4FDD\u5B58\uFF0CAI \u4E0D\u4F1A\u81EA\u52A8\u83B7\u53D6\u8BBE\u5907\u63A7\u5236\u6743\uFF0C\u9700\u4F60\u786E\u8BA4\u5E76\u4FDD\u5B58\u540E\u624D\u751F\u6548\u3002","Bindings are stored separately and only activate after you confirm and save.")}</div>
        <div class="row">
          <button class="btn" id="suggestBtn">${this._tr("\u81EA\u52A8\u5339\u914D HA \u533A\u57DF/\u706F\u5177","Suggest Matches")}</button>
          <button class="btn primary" id="saveBindBtn">${this._tr("\u786E\u8BA4\u5E76\u4FDD\u5B58\u7ED1\u5B9A","Confirm & Save")}</button>
        </div>
      </section>
      <section class="card"><h3>${this._tr("\u706F\u5177\u5B9E\u4F53\u7ED1\u5B9A","Light Entity Bindings")}</h3>${s}</section>
      <section class="card"><h3>${this._tr("\u623F\u95F4 \u2194 HA \u533A\u57DF\u6620\u5C04","Room \u2194 HA Area")}</h3>${l}</section>
    `,i.querySelector("#suggestBtn").onclick=async()=>{try{let c=this._activePlanId;if(!await this._flushDraft()||c!==this._activePlanId)return;let h=await this._hass.callWS({type:"house_control/bindings/suggest",plan_id:c});if(this._activePlanId!==c||this._tab!=="bindings")return;this._suggestions=h,this._toast(this._tr("\u5DF2\u751F\u6210\u4E2D\u82F1\u6587\u5339\u914D\u5EFA\u8BAE\uFF0C\u8BF7\u6838\u5BF9\u540E\u70B9\u300C\u786E\u8BA4\u5E76\u4FDD\u5B58\u7ED1\u5B9A\u300D","Suggestions generated! Review and click Confirm & Save.")),this._renderBindingsTab(i)}catch(c){this._toast(c.message||"Suggest failed")}},i.querySelector("#saveBindBtn").onclick=async()=>{let c={},h={};i.querySelectorAll("[data-area-room]").forEach(d=>{d.value&&(c[d.dataset.areaRoom]=d.value)}),i.querySelectorAll("[data-entity-anchor]").forEach(d=>{d.value&&(h[d.dataset.entityAnchor]=d.value)});try{let d=this._activePlanId;if(!await this._flushDraft()||d!==this._activePlanId)return;let p=await this._hass.callWS({type:"house_control/bindings/save",plan_id:d,area_bindings:c,entity_bindings:h});if(this._activePlanId!==d)return;this._suggestions=null,this._areaBindings=c,this._bindings=h,this._hasStaleBindings=p?.hasStaleBindings===!0,this._rebuildLightState(),this._toast(this._tr("\u7ED1\u5B9A\u5DF2\u4FDD\u5B58\uFF01\u4EEA\u8868\u76D8\u5361\u7247\u5C06\u81EA\u52A8\u540C\u6B65","Bindings saved!"))}catch(d){this._toast(d.message||"Save bindings failed")}}}_renderRevisionsTab(i){let t=`<div class="tab-intro">${this._tr("\u67E5\u770B\u5DF2\u53D1\u5E03\u7684\u5386\u53F2\u5FEB\u7167\uFF0C\u53EF\u968F\u65F6\u5C06\u4EFB\u610F\u65E7\u7248\u672C\u6062\u590D\u5230\u8349\u7A3F\u91CD\u65B0\u7F16\u8F91\u3002","Browse saved snapshots and restore any previous revision back to draft.")}</div>`;if(!this._activePlanId){i.innerHTML=`${t}<section class="card"><h3>${this._tr("\u5386\u53F2\u7248\u672C","Revisions")}</h3><p style="color:var(--muted);font-size:12px">${this._tr("\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u5DF2\u4FDD\u5B58\u7684\u6237\u578B\u3002","Select a saved plan first.")}</p></section>`;return}let n=this._revisions.map(o=>`
      <div class="rev-row">
        <div><b>${v(o.revisionId)}</b> \xB7 r${o.planRevision}<div style="font-size:11px;color:var(--muted)">${v(o.reason)} \xB7 ${v((o.createdAt||"").slice(0,19).replace("T"," "))}</div></div>
        <button class="btn" data-restore="${v(o.revisionId)}">${this._tr("\u6062\u590D","Restore")}</button>
      </div>
    `).join("")||`<div style="color:var(--muted);font-size:12px">${this._tr("\u6682\u65E0\u5386\u53F2\u5FEB\u7167\u3002","No revisions yet.")}</div>`;i.innerHTML=`${t}<section class="card"><h3>${this._tr("\u7248\u672C\u5386\u53F2\u4E0E\u56DE\u6EDA","Revision History")}</h3>${n}</section>`,i.querySelectorAll("[data-restore]").forEach(o=>{o.onclick=async()=>{let a=o.dataset.restore,r=this._activePlanId;this._openConfirmModal({title:this._tr("\u6062\u590D\u5386\u53F2\u7248\u672C","Restore revision"),message:this._tr(`\u7528 ${a} \u66FF\u6362\u5F53\u524D\u8349\u7A3F\uFF1F\u5DF2\u53D1\u5E03\u7248\u672C\u4E0D\u53D7\u5F71\u54CD\u3002`,`Replace the draft with ${a}? The published version stays unchanged.`),confirmLabel:this._tr("\u6062\u590D\u4E3A\u8349\u7A3F","Restore draft"),onConfirm:async()=>{await this._commitPlanAction(r,"restore",{revision_id:a})&&this._toast(this._tr(`\u5DF2\u5C06 ${a} \u6062\u590D\u4E3A\u8349\u7A3F`,`Restored ${a} to draft`))}})}})}_renderToolsTab(i){let t=`<div class="tab-intro">${this._tr("\u5728\u672C\u5730\u53E0\u52A0\u539F\u6237\u578B\u56FE\u6838\u5BF9\u5C3A\u5BF8\u6BD4\u4F8B\uFF0C\u6216\u5BFC\u5165\u5BFC\u51FA JSON / YAML \u6237\u578B\u6587\u4EF6\u3002","Overlay your original floor plan locally to verify proportions, or import/export JSON & YAML.")}</div>`;i.innerHTML=`
      ${t}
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
    `;let n=()=>{let r=this.shadowRoot.getElementById("underlayLayer"),l=this.shadowRoot.getElementById("underlayImg");if(!this._underlayUrl){r.hidden=!0;return}r.hidden=!1,l.src=this._underlayUrl,l.style.opacity=String(this._underlayOpacity),l.style.transform=`scale(${this._underlayScale})`},o=i.querySelector("#underlayInput");i.querySelector("#pickUnderlayBtn").onclick=()=>o.click(),o.onchange=()=>{let r=o.files?.[0];r&&(this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=URL.createObjectURL(r),this._setView("top"),n(),this._renderToolsTab(i))},i.querySelector("#clearUnderlayBtn").onclick=()=>{this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=null,n(),this._renderToolsTab(i)},i.querySelector("#underlayOp").oninput=r=>{this._underlayOpacity=parseFloat(r.target.value),n()},i.querySelector("#underlaySc").oninput=r=>{this._underlayScale=parseFloat(r.target.value),n()};let a=i.querySelector("#planFileInput");i.querySelector("#importBtn").onclick=()=>a.click(),a.onchange=async()=>{let r=a.files?.[0];if(!r)return;a.value="";let l=this._importRequest={},s=this._controller.plan,c=this._loadSeq;try{let{plan:h,validation:d}=await Gi(r);if(l!==this._importRequest||c!==this._loadSeq||s!==this._controller?.plan)return;if(!d.normalized)throw new Error(d.errors[0]?.message||"Invalid plan");let p=this._activePlanId||h.id||"imported_home",u={plan:{...h,id:p}};this._activePlanId?this._openConfirmModal({title:this._tr("\u5BFC\u5165\u6237\u578B","Import plan"),message:this._tr(`\u5C06\u6587\u4EF6\u5BFC\u5165\u300C${p}\u300D\u5E76\u66FF\u6362\u5F53\u524D\u8349\u7A3F\uFF1F`,`Import this file and replace the draft for "${p}"?`),confirmLabel:this._tr("\u5BFC\u5165\u5230\u8349\u7A3F","Import draft"),onConfirm:()=>this._commitPlanAction(p,"save_draft",u)}):(await this._hass.callWS({type:"house_control/plans/save_draft",plan_id:p,expected_revision:0,...u}),await this._refreshPlanList(!1),await this._loadHAPlan(p))}catch(h){l===this._importRequest&&this._toast(h.message||"Import failed")}},i.querySelector("#exportJsonBtn").onclick=()=>Xi(`${this._controller.plan.id}.json`,Me(this._controller.plan)),i.querySelector("#exportYamlBtn").onclick=()=>Xi(`${this._controller.plan.id}.yaml`,Ki(this._controller.plan))}};customElements.get("house-control-panel")||customElements.define("house-control-panel",ke);
/*! Bundled license information:

js-yaml/dist/js-yaml.mjs:
  (*! js-yaml 4.1.1 https://github.com/nodeca/js-yaml @license MIT *)
*/
