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
import{Ba as An,Ca as Xe,Da as In,Ea as Mn,Fa as En,Ga as Ln,Ha as Zt,Ia as Pn,Ja as Bn,Ka as Tn,La as Rn,Ma as Qt,Na as je,Oa as zn,Pa as Dn,Ra as Nn,Sa as On,Ta as Xt,Ua as Be,Va as Fn,Wa as St,Xa as at,Ya as qn,ua as Ii,va as $n,wa as kt,xa as Cn,ya as Mi,za as Ei}from"./shared-T3C4SDI4.js";function jn(e,t){return`house-control:review:${e._hass.user?.id}:${t}`}function Hn(e,t){let i=jn(e,e._activePlanId),n={revision:e._serverRevision,skip:t};(e._progress||=new Map).set(i,n);try{localStorage.setItem(i,JSON.stringify(n))}catch{}}function Li(e,{id:t,hasDraft:i,draftRevision:n,lightCount:o,boundLightCount:a}){let r=jn(e,t),s=e._progress?.get(r);try{s||=JSON.parse(localStorage.getItem(r))}catch{}let d=o||0,h=Math.min(d,Math.max(0,a||0)),f=!!n&&s?.revision===n&&!(t===e._activePlanId&&e._pendingDraft),c=!i||f,u=!d||!h&&(!i||f&&s.skip===!0);return{step:c?!h&&!u?3:i?4:5:2,reviewed:c,skipped:u,count:d,linked:h}}function Un(e){let t=e._controller.plan.floors.flatMap(i=>(i.deviceAnchors||[]).filter(n=>n.kind==="light"));return Li(e,{id:e._activePlanId,hasDraft:e._hasDraft,draftRevision:e._serverRevision,lightCount:t.length,boundLightCount:t.filter(i=>Object.hasOwn(e._bindings,i.id)).length})}var Yn=`/* The library has its own scrollport, above the scene but below HA dialogs. */
.hc-library {
  --lib-paper: #fcfcfa;
  --lib-ink: #222524;
  --lib-mid: #646966;
  --lib-line: #dedfdb;
  --lib-soft: #eeefec;
  --lib-accent: #f75321;
  overflow: auto;
  overscroll-behavior: contain;
  container: library / inline-size;
  color-scheme: light;
  color: var(--lib-ink);
  background: var(--lib-paper);
}
.hc-lib {
  margin: 0 auto;
  width: min(1180px, 100%);
  padding: 0 clamp(18px, 4.3cqw, 52px) 32px;
  font: 15px/1.5 -apple-system, BlinkMacSystemFont, "PingFang SC", system-ui, sans-serif;
}
.hc-lib :is(h1,h2,p) { margin: 0; }
.hc-lib :is(h1,h2,b,strong,span) { min-width: 0; overflow-wrap: anywhere; }
.hc-lib h1 { font-size: clamp(30px,3.4cqw,40px); line-height: 1.25; letter-spacing: -1.2px; }
.hc-lib h2 { font-size: 21px; line-height: 1.35; letter-spacing: -.6px; }
.hc-lib :is(p,small) { font-size: 14px; font-weight: 400; color: var(--lib-mid); }
.hc-lib button, .hcl-dialog button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: inherit;
  background: none;
  cursor: pointer;
  touch-action: manipulation;
  min-height: 44px;
  border: 0;
  padding: 0;
  font: inherit;
}
.hc-lib button:focus-visible, .hcl-dialog button:focus-visible {
  outline: 2px solid #c54f26;
  outline-offset: -2px;
}
.hcl-icon {
  width: 20px;
  height: 20px;
  stroke: currentColor;
  stroke-width: 1.65;
  stroke-linejoin: round;
  stroke-linecap: round;
  fill: none;
  flex-shrink: 0;
}
.hc-lib :is(.hcl-line,.hcl-brand,.hcl-intro,.hcl-run) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.hc-lib header { padding: 20px 0; }
.hc-lib .hcl-brand { font-size: 18px; font-weight: 650; letter-spacing: -.65px; gap: 10px; }
.hcl-logo { width: 35px; height: 35px; }
.hc-lib .hcl-round { flex-shrink: 0; width: 44px; border-radius: 50%; }
.hc-lib .hcl-brand .hcl-round { margin-left: -11px; }
.panel-root:has(#haMenuBtn[hidden]) .hc-lib .hcl-brand .hcl-round { display: none; }
.hc-lib .hcl-back { font-size: 14px; color: var(--lib-mid); gap: 3px; }
.hc-lib :is(.hcl-primary, .hcl-soft), .hcl-foot .btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 44px;
  padding: 0 18px;
  flex-shrink: 0;
  font-size: 14px;
  font-weight: 550;
  border-radius: 24px;
  background: var(--lib-soft);
}
.hc-lib .hcl-primary, .hcl-foot .btn.hcl-accept { background: var(--lib-ink, #222524); color: #fff; }
.hc-lib .hcl-welcome {
  display: grid;
  grid-template-columns: minmax(0,1.35fr) minmax(0,1fr);
  gap: 5%;
  align-items: center;
  padding: clamp(10px,8vh,110px) 0 24px;
}
.hc-lib .hcl-hero {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: space-between;
  text-align: left;
  padding: 22px 26px;
  gap: 5px;
  background: #eaebe9;
  border-radius: 20px;
}
.hc-lib .hcl-hero strong { font-size: 23px; }
.hc-lib .hcl-hero small, .hc-lib .hcl-row small { margin-top: 4px; }
.hc-lib .hcl-row small { display: block; }
.hc-lib :is(.hcl-tag,.status) { display: flex; align-items: center; gap: 7px; font-size: 13px; color: #535853; }
.hc-lib :is(.hcl-tag,.status)::before { content: ""; width: 8px; height: 8px; background: var(--lib-accent); border-radius: 50%; flex-shrink: 0; }
.hc-lib .hcl-welcome h1 { margin-bottom: 12px; }
.hc-lib .hcl-row {
  width: 100%;
  text-align: left;
  border-top: 1px solid var(--lib-line);
  padding: 22px 0;
  gap: 17px;
}
.hc-lib .hcl-row:first-of-type { margin-top: 32px; }
.hc-lib .hcl-row span { flex: 1; }
.hc-lib .hcl-row b { font-size: 17px; }
.hc-lib .hcl-row svg:first-child { width: 26px; height: 26px; }
.hc-lib .hcl-row svg:last-child { color: var(--lib-mid); }
.hc-lib .hcl-intro { margin: 12px 0 24px; }
.hc-lib .hcl-intro h1 { font-size: 32px; }
.hc-lib .hcl-intro button { margin-left: auto; }
.hc-lib .hcl-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 20px; }
.hc-lib .hcl-grid:has(.tile:nth-child(2):last-child) { grid-template-columns: repeat(2,minmax(0,1fr)); }
.hc-lib .tile {
  min-width: 0;
  border: 1px solid var(--lib-line);
  background: #fff;
  border-radius: 21px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.hc-lib :is(.hcl-open,.art) {
  width: 100%;
  display: grid;
  place-items: center;
  position: relative;
  aspect-ratio: 1.6;
  overflow: hidden;
  font-size: 13px;
  color: var(--lib-mid);
}
.hc-lib .hcl-open { background: radial-gradient(ellipse at center,#f4f4f1,#e7e9e6); }
.hc-lib .hcl-open .art { position: absolute; inset: 0; height: 100%; aspect-ratio: auto; }
.hc-lib .art :is(img,svg) { width: 100%; height: 100%; object-fit: contain; position: absolute; inset: 0; }
.hc-lib .art svg { padding: 9%; }
.hc-lib .hcl-cap {
  position: absolute;
  inset: 14px auto auto 14px;
  display: inline-flex;
  gap: 4px;
  align-items: center;
  color: #393d39;
  background: #fffffff0;
  border-radius: 22px;
  padding: 4px 10px;
  font-size: 12px;
}
.hc-lib .hcl-cap svg { width: 15px; height: 15px; color: var(--lib-accent); fill: currentColor; }
.hc-lib .hcl-info { padding: 18px 20px 21px; flex: 1; display: flex; flex-direction: column; }
.hc-lib .hcl-info small { font-size: 12px; text-align: right; }
.hc-lib .hcl-title { gap: 4px; margin-top: 8px; }
.hc-lib .hcl-title h2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.hc-lib .hcl-title button { margin: -4px -10px -4px 0; }
.hc-lib .status { font-size: 12px; }
.hc-lib .status::before { width: 7px; height: 7px; background: #a7aaa6; }
.hc-lib .hcl-live::before { background: #458068; }
.hc-lib .hcl-changed::before { background: var(--lib-accent); }
.hc-lib .hcl-props { margin: 4px 0 18px; font-variant-numeric: tabular-nums; }
.hc-lib :is(.hcl-progress, .meter, .hcl-empty) {
  width: 100%;
  display: flex;
  justify-content: start;
  text-align: left;
  font-size: 13px;
  color: #4d534e;
  padding: 12px 0;
  gap: 8px;
  border-top: 1px solid var(--lib-line);
}
.hc-lib .hcl-progress { margin-top: auto; }
.hc-lib .hcl-progress span { flex: 1; }
.hc-lib .meter { display: grid; grid-template-columns: auto 1fr auto auto; padding-bottom: 4px; }
.hc-lib .meter b { font-weight: 500; }
.hc-lib :is(.hcl-progress,.meter) svg:last-of-type { width: 15px; }
.hc-lib .meter i { height: 4px; border-radius: 4px; background: #eceeeb; grid-column: 1 / -1; overflow: hidden; }
.hc-lib .meter i span { display: block; height: 100%; background: var(--lib-accent); }
.hc-lib .hcl-run { margin-top: 18px; gap: 9px; }
.hc-lib .hcl-run .hcl-primary { flex: 1; }
.hc-lib .hcl-grid:has(.tile:only-child) { display: block; }
.hc-lib .tile:only-child { display: grid; grid-template-columns: minmax(0,1.48fr) minmax(330px,1fr); }
.hc-lib .tile:only-child .hcl-open { aspect-ratio: auto; min-height: 360px; }
.hc-lib .tile:only-child .hcl-info { justify-content: center; padding: 36px; }
.hc-lib .tile:only-child h2 { font-size: 28px; }
.hc-lib .tile:only-child .hcl-progress { margin-top: 6px; }
.hcl-head h2 { overflow-wrap: anywhere; }
.modal-card:has(.hcl-dialog) { width: min(420px,100%); background: #fcfcfa; color-scheme: light; --text: #222524; --surface: #fcfcfa; --panel: #fff; --muted: #646966; --border: #dedfdb; color: var(--text); }
.hcl-dialog.modal-body { gap: 5px; padding: 10px 15px; }
.hcl-dialog :is(small,p) { padding: 3px 6px; color: var(--muted); overflow-wrap: anywhere; margin: 0; }
.hcl-dialog .field { padding: 6px; margin: 0; }
.hcl-dialog .ctrl { font-size: 16px; width: 100%; min-height: 44px; }
.hcl-dialog button { justify-content: start; gap: 13px; border-radius: 10px; padding: 8px; }
.hcl-dialog [data-do=delete],.hcl-error { color: #b1371e; }
.hcl-error:empty { display: none; }
.hcl-foot .btn.hcl-delete { background: #b1371e; color: white; }
@media (hover:hover) {
  .hc-lib .hcl-row:hover, .hc-lib .hcl-progress:hover, .hc-lib .meter:hover { color: #c2461d; }
  .hc-lib .hcl-primary:hover, .hc-lib .hcl-hero:hover .hcl-primary { background: #444845; }
  .hc-lib .hcl-round:hover, .hcl-dialog .hcl-option:hover { background: #ebede9; }
}
@container library (max-width: 990px) {
  .hc-lib .hcl-grid { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 15px; }
  .hc-lib .tile:only-child { grid-template-columns: minmax(0,1.1fr) minmax(320px,1fr); }
  .hc-lib .tile:only-child .hcl-open { min-height: 315px; }
  .hc-lib .tile:only-child .hcl-info { padding: 25px; }
  .hc-lib .hcl-welcome { grid-template-columns: minmax(0,1.12fr) minmax(0,1fr); gap: 4%; padding-top: 16px; }
  .hc-lib .hcl-hero { padding: 18px; }
  .hc-lib .hcl-hero .hcl-primary { padding: 0 13px; }
  .hc-lib .hcl-row { padding: 16px 0; gap: 10px; }
  .hc-lib .hcl-row:first-of-type { margin-top: 20px; }
  .hc-lib .hcl-row small { font-size: 13px; }
}
@container library (max-width: 700px) {
  .hc-lib header { padding: 14px 0; }
  .hc-lib .hcl-brand { font-size: 16px; gap: 7px; }
  .hc-lib .hcl-logo { width: 30px; height: 30px; }
  .hc-lib .hcl-back { font-size: 13px; }
  .hc-lib .hcl-welcome { display: flex; flex-direction: column; gap: 21px; padding: 0; align-items: stretch; }
  .hc-lib .hcl-hero { padding: 15px 17px; }
  .hc-lib .hcl-hero .art { aspect-ratio: auto; height: min(53cqw,230px); }
  .hc-lib .hcl-hero strong { font-size: 19px; }
  .hc-lib .hcl-hero small { font-size: 12px; }
  .hc-lib .hcl-welcome h1 { font-size: 26px; margin-bottom: 6px; letter-spacing: -.75px; }
  .hc-lib :is(p,small) { font-size: 13px; }
  .hc-lib .hcl-row { padding: 14px 0; }
  .hc-lib .hcl-row:first-of-type { margin-top: 18px; }
  .hc-lib .hcl-row b { font-size: 16px; }
  .hc-lib .hcl-intro { margin: 5px 0 18px; gap: 8px; }
  .hc-lib .hcl-intro small { display: none; }
  .hc-lib .hcl-intro h1 { font-size: 25px; letter-spacing: -.6px; }
  .hc-lib :is(.hcl-primary,.hcl-soft) { padding: 0 13px; gap: 6px; }
  .hc-lib .hcl-grid, .hc-lib .hcl-grid:has(.tile:nth-child(2):last-child) { grid-template-columns: 1fr; }
  .hc-lib .tile:only-child { display: flex; }
  .hc-lib .tile:only-child .hcl-open { aspect-ratio: 1.55; min-height: 0; }
  .hc-lib .tile .hcl-info, .hc-lib .tile:only-child .hcl-info { padding: 18px; }
  .hc-lib .tile:only-child h2 { font-size: 22px; }
  .hc-lib .tile:only-child .hcl-progress { margin: 0; }
  .hc-lib .hcl-run { margin-top: 15px; }
}
`;function so(e){return typeof e>"u"||e===null}function Va(e){return typeof e=="object"&&e!==null}function Ga(e){return Array.isArray(e)?e:so(e)?[]:[e]}function Ka(e,t){var i,n,o,a;if(t)for(a=Object.keys(t),i=0,n=a.length;i<n;i+=1)o=a[i],e[o]=t[o];return e}function Za(e,t){var i="",n;for(n=0;n<t;n+=1)i+=e;return i}function Qa(e){return e===0&&Number.NEGATIVE_INFINITY===1/e}var Xa=so,Ja=Va,er=Ga,tr=Za,ir=Qa,nr=Ka,de={isNothing:Xa,isObject:Ja,toArray:er,repeat:tr,isNegativeZero:ir,extend:nr};function lo(e,t){var i="",n=e.reason||"(unknown reason)";return e.mark?(e.mark.name&&(i+='in "'+e.mark.name+'" '),i+="("+(e.mark.line+1)+":"+(e.mark.column+1)+")",!t&&e.mark.snippet&&(i+=`

`+e.mark.snippet),n+" "+i):n}function Ct(e,t){Error.call(this),this.name="YAMLException",this.reason=e,this.mark=t,this.message=lo(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}Ct.prototype=Object.create(Error.prototype);Ct.prototype.constructor=Ct;Ct.prototype.toString=function(t){return this.name+": "+lo(this,t)};var ve=Ct;function Pi(e,t,i,n,o){var a="",r="",s=Math.floor(o/2)-1;return n-t>s&&(a=" ... ",t=n-s+a.length),i-n>s&&(r=" ...",i=n+s-r.length),{str:a+e.slice(t,i).replace(/\t/g,"\u2192")+r,pos:n-t+a.length}}function Bi(e,t){return de.repeat(" ",t-e.length)+e}function or(e,t){if(t=Object.create(t||null),!e.buffer)return null;t.maxLength||(t.maxLength=79),typeof t.indent!="number"&&(t.indent=1),typeof t.linesBefore!="number"&&(t.linesBefore=3),typeof t.linesAfter!="number"&&(t.linesAfter=2);for(var i=/\r?\n|\r|\0/g,n=[0],o=[],a,r=-1;a=i.exec(e.buffer);)o.push(a.index),n.push(a.index+a[0].length),e.position<=a.index&&r<0&&(r=n.length-2);r<0&&(r=n.length-1);var s="",d,h,f=Math.min(e.line+t.linesAfter,o.length).toString().length,c=t.maxLength-(t.indent+f+3);for(d=1;d<=t.linesBefore&&!(r-d<0);d++)h=Pi(e.buffer,n[r-d],o[r-d],e.position-(n[r]-n[r-d]),c),s=de.repeat(" ",t.indent)+Bi((e.line-d+1).toString(),f)+" | "+h.str+`
`+s;for(h=Pi(e.buffer,n[r],o[r],e.position,c),s+=de.repeat(" ",t.indent)+Bi((e.line+1).toString(),f)+" | "+h.str+`
`,s+=de.repeat("-",t.indent+f+3+h.pos)+`^
`,d=1;d<=t.linesAfter&&!(r+d>=o.length);d++)h=Pi(e.buffer,n[r+d],o[r+d],e.position-(n[r]-n[r+d]),c),s+=de.repeat(" ",t.indent)+Bi((e.line+d+1).toString(),f)+" | "+h.str+`
`;return s.replace(/\n$/,"")}var ar=or,rr=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],sr=["scalar","sequence","mapping"];function lr(e){var t={};return e!==null&&Object.keys(e).forEach(function(i){e[i].forEach(function(n){t[String(n)]=i})}),t}function dr(e,t){if(t=t||{},Object.keys(t).forEach(function(i){if(rr.indexOf(i)===-1)throw new ve('Unknown option "'+i+'" is met in definition of "'+e+'" YAML type.')}),this.options=t,this.tag=e,this.kind=t.kind||null,this.resolve=t.resolve||function(){return!0},this.construct=t.construct||function(i){return i},this.instanceOf=t.instanceOf||null,this.predicate=t.predicate||null,this.represent=t.represent||null,this.representName=t.representName||null,this.defaultStyle=t.defaultStyle||null,this.multi=t.multi||!1,this.styleAliases=lr(t.styleAliases||null),sr.indexOf(this.kind)===-1)throw new ve('Unknown kind "'+this.kind+'" is specified for "'+e+'" YAML type.')}var ce=dr;function Wn(e,t){var i=[];return e[t].forEach(function(n){var o=i.length;i.forEach(function(a,r){a.tag===n.tag&&a.kind===n.kind&&a.multi===n.multi&&(o=r)}),i[o]=n}),i}function cr(){var e={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}},t,i;function n(o){o.multi?(e.multi[o.kind].push(o),e.multi.fallback.push(o)):e[o.kind][o.tag]=e.fallback[o.tag]=o}for(t=0,i=arguments.length;t<i;t+=1)arguments[t].forEach(n);return e}function Ri(e){return this.extend(e)}Ri.prototype.extend=function(t){var i=[],n=[];if(t instanceof ce)n.push(t);else if(Array.isArray(t))n=n.concat(t);else if(t&&(Array.isArray(t.implicit)||Array.isArray(t.explicit)))t.implicit&&(i=i.concat(t.implicit)),t.explicit&&(n=n.concat(t.explicit));else throw new ve("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");i.forEach(function(a){if(!(a instanceof ce))throw new ve("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(a.loadKind&&a.loadKind!=="scalar")throw new ve("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(a.multi)throw new ve("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),n.forEach(function(a){if(!(a instanceof ce))throw new ve("Specified list of YAML types (or a single Type object) contains a non-Type object.")});var o=Object.create(Ri.prototype);return o.implicit=(this.implicit||[]).concat(i),o.explicit=(this.explicit||[]).concat(n),o.compiledImplicit=Wn(o,"implicit"),o.compiledExplicit=Wn(o,"explicit"),o.compiledTypeMap=cr(o.compiledImplicit,o.compiledExplicit),o};var co=Ri,po=new ce("tag:yaml.org,2002:str",{kind:"scalar",construct:function(e){return e!==null?e:""}}),ho=new ce("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(e){return e!==null?e:[]}}),uo=new ce("tag:yaml.org,2002:map",{kind:"mapping",construct:function(e){return e!==null?e:{}}}),fo=new co({explicit:[po,ho,uo]});function pr(e){if(e===null)return!0;var t=e.length;return t===1&&e==="~"||t===4&&(e==="null"||e==="Null"||e==="NULL")}function hr(){return null}function ur(e){return e===null}var mo=new ce("tag:yaml.org,2002:null",{kind:"scalar",resolve:pr,construct:hr,predicate:ur,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"});function fr(e){if(e===null)return!1;var t=e.length;return t===4&&(e==="true"||e==="True"||e==="TRUE")||t===5&&(e==="false"||e==="False"||e==="FALSE")}function mr(e){return e==="true"||e==="True"||e==="TRUE"}function gr(e){return Object.prototype.toString.call(e)==="[object Boolean]"}var go=new ce("tag:yaml.org,2002:bool",{kind:"scalar",resolve:fr,construct:mr,predicate:gr,represent:{lowercase:function(e){return e?"true":"false"},uppercase:function(e){return e?"TRUE":"FALSE"},camelcase:function(e){return e?"True":"False"}},defaultStyle:"lowercase"});function br(e){return 48<=e&&e<=57||65<=e&&e<=70||97<=e&&e<=102}function xr(e){return 48<=e&&e<=55}function vr(e){return 48<=e&&e<=57}function _r(e){if(e===null)return!1;var t=e.length,i=0,n=!1,o;if(!t)return!1;if(o=e[i],(o==="-"||o==="+")&&(o=e[++i]),o==="0"){if(i+1===t)return!0;if(o=e[++i],o==="b"){for(i++;i<t;i++)if(o=e[i],o!=="_"){if(o!=="0"&&o!=="1")return!1;n=!0}return n&&o!=="_"}if(o==="x"){for(i++;i<t;i++)if(o=e[i],o!=="_"){if(!br(e.charCodeAt(i)))return!1;n=!0}return n&&o!=="_"}if(o==="o"){for(i++;i<t;i++)if(o=e[i],o!=="_"){if(!xr(e.charCodeAt(i)))return!1;n=!0}return n&&o!=="_"}}if(o==="_")return!1;for(;i<t;i++)if(o=e[i],o!=="_"){if(!vr(e.charCodeAt(i)))return!1;n=!0}return!(!n||o==="_")}function yr(e){var t=e,i=1,n;if(t.indexOf("_")!==-1&&(t=t.replace(/_/g,"")),n=t[0],(n==="-"||n==="+")&&(n==="-"&&(i=-1),t=t.slice(1),n=t[0]),t==="0")return 0;if(n==="0"){if(t[1]==="b")return i*parseInt(t.slice(2),2);if(t[1]==="x")return i*parseInt(t.slice(2),16);if(t[1]==="o")return i*parseInt(t.slice(2),8)}return i*parseInt(t,10)}function wr(e){return Object.prototype.toString.call(e)==="[object Number]"&&e%1===0&&!de.isNegativeZero(e)}var bo=new ce("tag:yaml.org,2002:int",{kind:"scalar",resolve:_r,construct:yr,predicate:wr,represent:{binary:function(e){return e>=0?"0b"+e.toString(2):"-0b"+e.toString(2).slice(1)},octal:function(e){return e>=0?"0o"+e.toString(8):"-0o"+e.toString(8).slice(1)},decimal:function(e){return e.toString(10)},hexadecimal:function(e){return e>=0?"0x"+e.toString(16).toUpperCase():"-0x"+e.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),kr=new RegExp("^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function Sr(e){return!(e===null||!kr.test(e)||e[e.length-1]==="_")}function $r(e){var t,i;return t=e.replace(/_/g,"").toLowerCase(),i=t[0]==="-"?-1:1,"+-".indexOf(t[0])>=0&&(t=t.slice(1)),t===".inf"?i===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:t===".nan"?NaN:i*parseFloat(t,10)}var Cr=/^[-+]?[0-9]+e/;function Ar(e,t){var i;if(isNaN(e))switch(t){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===e)switch(t){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===e)switch(t){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(de.isNegativeZero(e))return"-0.0";return i=e.toString(10),Cr.test(i)?i.replace("e",".e"):i}function Ir(e){return Object.prototype.toString.call(e)==="[object Number]"&&(e%1!==0||de.isNegativeZero(e))}var xo=new ce("tag:yaml.org,2002:float",{kind:"scalar",resolve:Sr,construct:$r,predicate:Ir,represent:Ar,defaultStyle:"lowercase"}),vo=fo.extend({implicit:[mo,go,bo,xo]}),_o=vo,yo=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),wo=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function Mr(e){return e===null?!1:yo.exec(e)!==null||wo.exec(e)!==null}function Er(e){var t,i,n,o,a,r,s,d=0,h=null,f,c,u;if(t=yo.exec(e),t===null&&(t=wo.exec(e)),t===null)throw new Error("Date resolve error");if(i=+t[1],n=+t[2]-1,o=+t[3],!t[4])return new Date(Date.UTC(i,n,o));if(a=+t[4],r=+t[5],s=+t[6],t[7]){for(d=t[7].slice(0,3);d.length<3;)d+="0";d=+d}return t[9]&&(f=+t[10],c=+(t[11]||0),h=(f*60+c)*6e4,t[9]==="-"&&(h=-h)),u=new Date(Date.UTC(i,n,o,a,r,s,d)),h&&u.setTime(u.getTime()-h),u}function Lr(e){return e.toISOString()}var ko=new ce("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:Mr,construct:Er,instanceOf:Date,represent:Lr});function Pr(e){return e==="<<"||e===null}var So=new ce("tag:yaml.org,2002:merge",{kind:"scalar",resolve:Pr}),Fi=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function Br(e){if(e===null)return!1;var t,i,n=0,o=e.length,a=Fi;for(i=0;i<o;i++)if(t=a.indexOf(e.charAt(i)),!(t>64)){if(t<0)return!1;n+=6}return n%8===0}function Tr(e){var t,i,n=e.replace(/[\r\n=]/g,""),o=n.length,a=Fi,r=0,s=[];for(t=0;t<o;t++)t%4===0&&t&&(s.push(r>>16&255),s.push(r>>8&255),s.push(r&255)),r=r<<6|a.indexOf(n.charAt(t));return i=o%4*6,i===0?(s.push(r>>16&255),s.push(r>>8&255),s.push(r&255)):i===18?(s.push(r>>10&255),s.push(r>>2&255)):i===12&&s.push(r>>4&255),new Uint8Array(s)}function Rr(e){var t="",i=0,n,o,a=e.length,r=Fi;for(n=0;n<a;n++)n%3===0&&n&&(t+=r[i>>18&63],t+=r[i>>12&63],t+=r[i>>6&63],t+=r[i&63]),i=(i<<8)+e[n];return o=a%3,o===0?(t+=r[i>>18&63],t+=r[i>>12&63],t+=r[i>>6&63],t+=r[i&63]):o===2?(t+=r[i>>10&63],t+=r[i>>4&63],t+=r[i<<2&63],t+=r[64]):o===1&&(t+=r[i>>2&63],t+=r[i<<4&63],t+=r[64],t+=r[64]),t}function zr(e){return Object.prototype.toString.call(e)==="[object Uint8Array]"}var $o=new ce("tag:yaml.org,2002:binary",{kind:"scalar",resolve:Br,construct:Tr,predicate:zr,represent:Rr}),Dr=Object.prototype.hasOwnProperty,Nr=Object.prototype.toString;function Or(e){if(e===null)return!0;var t=[],i,n,o,a,r,s=e;for(i=0,n=s.length;i<n;i+=1){if(o=s[i],r=!1,Nr.call(o)!=="[object Object]")return!1;for(a in o)if(Dr.call(o,a))if(!r)r=!0;else return!1;if(!r)return!1;if(t.indexOf(a)===-1)t.push(a);else return!1}return!0}function Fr(e){return e!==null?e:[]}var Co=new ce("tag:yaml.org,2002:omap",{kind:"sequence",resolve:Or,construct:Fr}),qr=Object.prototype.toString;function jr(e){if(e===null)return!0;var t,i,n,o,a,r=e;for(a=new Array(r.length),t=0,i=r.length;t<i;t+=1){if(n=r[t],qr.call(n)!=="[object Object]"||(o=Object.keys(n),o.length!==1))return!1;a[t]=[o[0],n[o[0]]]}return!0}function Hr(e){if(e===null)return[];var t,i,n,o,a,r=e;for(a=new Array(r.length),t=0,i=r.length;t<i;t+=1)n=r[t],o=Object.keys(n),a[t]=[o[0],n[o[0]]];return a}var Ao=new ce("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:jr,construct:Hr}),Ur=Object.prototype.hasOwnProperty;function Yr(e){if(e===null)return!0;var t,i=e;for(t in i)if(Ur.call(i,t)&&i[t]!==null)return!1;return!0}function Wr(e){return e!==null?e:{}}var Io=new ce("tag:yaml.org,2002:set",{kind:"mapping",resolve:Yr,construct:Wr}),qi=_o.extend({implicit:[ko,So],explicit:[$o,Co,Ao,Io]}),Ue=Object.prototype.hasOwnProperty,Jt=1,Mo=2,Eo=3,ei=4,Ti=1,Vr=2,Vn=3,Gr=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,Kr=/[\x85\u2028\u2029]/,Zr=/[,\[\]\{\}]/,Lo=/^(?:!|!!|![a-z\-]+!)$/i,Po=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function Gn(e){return Object.prototype.toString.call(e)}function Ee(e){return e===10||e===13}function et(e){return e===9||e===32}function ye(e){return e===9||e===32||e===10||e===13}function st(e){return e===44||e===91||e===93||e===123||e===125}function Qr(e){var t;return 48<=e&&e<=57?e-48:(t=e|32,97<=t&&t<=102?t-97+10:-1)}function Xr(e){return e===120?2:e===117?4:e===85?8:0}function Jr(e){return 48<=e&&e<=57?e-48:-1}function Kn(e){return e===48?"\0":e===97?"\x07":e===98?"\b":e===116||e===9?"	":e===110?`
`:e===118?"\v":e===102?"\f":e===114?"\r":e===101?"\x1B":e===32?" ":e===34?'"':e===47?"/":e===92?"\\":e===78?"\x85":e===95?"\xA0":e===76?"\u2028":e===80?"\u2029":""}function es(e){return e<=65535?String.fromCharCode(e):String.fromCharCode((e-65536>>10)+55296,(e-65536&1023)+56320)}function Bo(e,t,i){t==="__proto__"?Object.defineProperty(e,t,{configurable:!0,enumerable:!0,writable:!0,value:i}):e[t]=i}var To=new Array(256),Ro=new Array(256);for(Je=0;Je<256;Je++)To[Je]=Kn(Je)?1:0,Ro[Je]=Kn(Je);var Je;function ts(e,t){this.input=e,this.filename=t.filename||null,this.schema=t.schema||qi,this.onWarning=t.onWarning||null,this.legacy=t.legacy||!1,this.json=t.json||!1,this.listener=t.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=e.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.firstTabInLine=-1,this.documents=[]}function zo(e,t){var i={name:e.filename,buffer:e.input.slice(0,-1),position:e.position,line:e.line,column:e.position-e.lineStart};return i.snippet=ar(i),new ve(t,i)}function D(e,t){throw zo(e,t)}function ti(e,t){e.onWarning&&e.onWarning.call(null,zo(e,t))}var Zn={YAML:function(t,i,n){var o,a,r;t.version!==null&&D(t,"duplication of %YAML directive"),n.length!==1&&D(t,"YAML directive accepts exactly one argument"),o=/^([0-9]+)\.([0-9]+)$/.exec(n[0]),o===null&&D(t,"ill-formed argument of the YAML directive"),a=parseInt(o[1],10),r=parseInt(o[2],10),a!==1&&D(t,"unacceptable YAML version of the document"),t.version=n[0],t.checkLineBreaks=r<2,r!==1&&r!==2&&ti(t,"unsupported YAML version of the document")},TAG:function(t,i,n){var o,a;n.length!==2&&D(t,"TAG directive accepts exactly two arguments"),o=n[0],a=n[1],Lo.test(o)||D(t,"ill-formed tag handle (first argument) of the TAG directive"),Ue.call(t.tagMap,o)&&D(t,'there is a previously declared suffix for "'+o+'" tag handle'),Po.test(a)||D(t,"ill-formed tag prefix (second argument) of the TAG directive");try{a=decodeURIComponent(a)}catch{D(t,"tag prefix is malformed: "+a)}t.tagMap[o]=a}};function He(e,t,i,n){var o,a,r,s;if(t<i){if(s=e.input.slice(t,i),n)for(o=0,a=s.length;o<a;o+=1)r=s.charCodeAt(o),r===9||32<=r&&r<=1114111||D(e,"expected valid JSON character");else Gr.test(s)&&D(e,"the stream contains non-printable characters");e.result+=s}}function Qn(e,t,i,n){var o,a,r,s;for(de.isObject(i)||D(e,"cannot merge mappings; the provided source object is unacceptable"),o=Object.keys(i),r=0,s=o.length;r<s;r+=1)a=o[r],Ue.call(t,a)||(Bo(t,a,i[a]),n[a]=!0)}function lt(e,t,i,n,o,a,r,s,d){var h,f;if(Array.isArray(o))for(o=Array.prototype.slice.call(o),h=0,f=o.length;h<f;h+=1)Array.isArray(o[h])&&D(e,"nested arrays are not supported inside keys"),typeof o=="object"&&Gn(o[h])==="[object Object]"&&(o[h]="[object Object]");if(typeof o=="object"&&Gn(o)==="[object Object]"&&(o="[object Object]"),o=String(o),t===null&&(t={}),n==="tag:yaml.org,2002:merge")if(Array.isArray(a))for(h=0,f=a.length;h<f;h+=1)Qn(e,t,a[h],i);else Qn(e,t,a,i);else!e.json&&!Ue.call(i,o)&&Ue.call(t,o)&&(e.line=r||e.line,e.lineStart=s||e.lineStart,e.position=d||e.position,D(e,"duplicated mapping key")),Bo(t,o,a),delete i[o];return t}function ji(e){var t;t=e.input.charCodeAt(e.position),t===10?e.position++:t===13?(e.position++,e.input.charCodeAt(e.position)===10&&e.position++):D(e,"a line break is expected"),e.line+=1,e.lineStart=e.position,e.firstTabInLine=-1}function le(e,t,i){for(var n=0,o=e.input.charCodeAt(e.position);o!==0;){for(;et(o);)o===9&&e.firstTabInLine===-1&&(e.firstTabInLine=e.position),o=e.input.charCodeAt(++e.position);if(t&&o===35)do o=e.input.charCodeAt(++e.position);while(o!==10&&o!==13&&o!==0);if(Ee(o))for(ji(e),o=e.input.charCodeAt(e.position),n++,e.lineIndent=0;o===32;)e.lineIndent++,o=e.input.charCodeAt(++e.position);else break}return i!==-1&&n!==0&&e.lineIndent<i&&ti(e,"deficient indentation"),n}function oi(e){var t=e.position,i;return i=e.input.charCodeAt(t),!!((i===45||i===46)&&i===e.input.charCodeAt(t+1)&&i===e.input.charCodeAt(t+2)&&(t+=3,i=e.input.charCodeAt(t),i===0||ye(i)))}function Hi(e,t){t===1?e.result+=" ":t>1&&(e.result+=de.repeat(`
`,t-1))}function is(e,t,i){var n,o,a,r,s,d,h,f,c=e.kind,u=e.result,b;if(b=e.input.charCodeAt(e.position),ye(b)||st(b)||b===35||b===38||b===42||b===33||b===124||b===62||b===39||b===34||b===37||b===64||b===96||(b===63||b===45)&&(o=e.input.charCodeAt(e.position+1),ye(o)||i&&st(o)))return!1;for(e.kind="scalar",e.result="",a=r=e.position,s=!1;b!==0;){if(b===58){if(o=e.input.charCodeAt(e.position+1),ye(o)||i&&st(o))break}else if(b===35){if(n=e.input.charCodeAt(e.position-1),ye(n))break}else{if(e.position===e.lineStart&&oi(e)||i&&st(b))break;if(Ee(b))if(d=e.line,h=e.lineStart,f=e.lineIndent,le(e,!1,-1),e.lineIndent>=t){s=!0,b=e.input.charCodeAt(e.position);continue}else{e.position=r,e.line=d,e.lineStart=h,e.lineIndent=f;break}}s&&(He(e,a,r,!1),Hi(e,e.line-d),a=r=e.position,s=!1),et(b)||(r=e.position+1),b=e.input.charCodeAt(++e.position)}return He(e,a,r,!1),e.result?!0:(e.kind=c,e.result=u,!1)}function ns(e,t){var i,n,o;if(i=e.input.charCodeAt(e.position),i!==39)return!1;for(e.kind="scalar",e.result="",e.position++,n=o=e.position;(i=e.input.charCodeAt(e.position))!==0;)if(i===39)if(He(e,n,e.position,!0),i=e.input.charCodeAt(++e.position),i===39)n=e.position,e.position++,o=e.position;else return!0;else Ee(i)?(He(e,n,o,!0),Hi(e,le(e,!1,t)),n=o=e.position):e.position===e.lineStart&&oi(e)?D(e,"unexpected end of the document within a single quoted scalar"):(e.position++,o=e.position);D(e,"unexpected end of the stream within a single quoted scalar")}function os(e,t){var i,n,o,a,r,s;if(s=e.input.charCodeAt(e.position),s!==34)return!1;for(e.kind="scalar",e.result="",e.position++,i=n=e.position;(s=e.input.charCodeAt(e.position))!==0;){if(s===34)return He(e,i,e.position,!0),e.position++,!0;if(s===92){if(He(e,i,e.position,!0),s=e.input.charCodeAt(++e.position),Ee(s))le(e,!1,t);else if(s<256&&To[s])e.result+=Ro[s],e.position++;else if((r=Xr(s))>0){for(o=r,a=0;o>0;o--)s=e.input.charCodeAt(++e.position),(r=Qr(s))>=0?a=(a<<4)+r:D(e,"expected hexadecimal character");e.result+=es(a),e.position++}else D(e,"unknown escape sequence");i=n=e.position}else Ee(s)?(He(e,i,n,!0),Hi(e,le(e,!1,t)),i=n=e.position):e.position===e.lineStart&&oi(e)?D(e,"unexpected end of the document within a double quoted scalar"):(e.position++,n=e.position)}D(e,"unexpected end of the stream within a double quoted scalar")}function as(e,t){var i=!0,n,o,a,r=e.tag,s,d=e.anchor,h,f,c,u,b,x=Object.create(null),v,y,$,S;if(S=e.input.charCodeAt(e.position),S===91)f=93,b=!1,s=[];else if(S===123)f=125,b=!0,s={};else return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=s),S=e.input.charCodeAt(++e.position);S!==0;){if(le(e,!0,t),S=e.input.charCodeAt(e.position),S===f)return e.position++,e.tag=r,e.anchor=d,e.kind=b?"mapping":"sequence",e.result=s,!0;i?S===44&&D(e,"expected the node content, but found ','"):D(e,"missed comma between flow collection entries"),y=v=$=null,c=u=!1,S===63&&(h=e.input.charCodeAt(e.position+1),ye(h)&&(c=u=!0,e.position++,le(e,!0,t))),n=e.line,o=e.lineStart,a=e.position,dt(e,t,Jt,!1,!0),y=e.tag,v=e.result,le(e,!0,t),S=e.input.charCodeAt(e.position),(u||e.line===n)&&S===58&&(c=!0,S=e.input.charCodeAt(++e.position),le(e,!0,t),dt(e,t,Jt,!1,!0),$=e.result),b?lt(e,s,x,y,v,$,n,o,a):c?s.push(lt(e,null,x,y,v,$,n,o,a)):s.push(v),le(e,!0,t),S=e.input.charCodeAt(e.position),S===44?(i=!0,S=e.input.charCodeAt(++e.position)):i=!1}D(e,"unexpected end of the stream within a flow collection")}function rs(e,t){var i,n,o=Ti,a=!1,r=!1,s=t,d=0,h=!1,f,c;if(c=e.input.charCodeAt(e.position),c===124)n=!1;else if(c===62)n=!0;else return!1;for(e.kind="scalar",e.result="";c!==0;)if(c=e.input.charCodeAt(++e.position),c===43||c===45)Ti===o?o=c===43?Vn:Vr:D(e,"repeat of a chomping mode identifier");else if((f=Jr(c))>=0)f===0?D(e,"bad explicit indentation width of a block scalar; it cannot be less than one"):r?D(e,"repeat of an indentation width identifier"):(s=t+f-1,r=!0);else break;if(et(c)){do c=e.input.charCodeAt(++e.position);while(et(c));if(c===35)do c=e.input.charCodeAt(++e.position);while(!Ee(c)&&c!==0)}for(;c!==0;){for(ji(e),e.lineIndent=0,c=e.input.charCodeAt(e.position);(!r||e.lineIndent<s)&&c===32;)e.lineIndent++,c=e.input.charCodeAt(++e.position);if(!r&&e.lineIndent>s&&(s=e.lineIndent),Ee(c)){d++;continue}if(e.lineIndent<s){o===Vn?e.result+=de.repeat(`
`,a?1+d:d):o===Ti&&a&&(e.result+=`
`);break}for(n?et(c)?(h=!0,e.result+=de.repeat(`
`,a?1+d:d)):h?(h=!1,e.result+=de.repeat(`
`,d+1)):d===0?a&&(e.result+=" "):e.result+=de.repeat(`
`,d):e.result+=de.repeat(`
`,a?1+d:d),a=!0,r=!0,d=0,i=e.position;!Ee(c)&&c!==0;)c=e.input.charCodeAt(++e.position);He(e,i,e.position,!1)}return!0}function Xn(e,t){var i,n=e.tag,o=e.anchor,a=[],r,s=!1,d;if(e.firstTabInLine!==-1)return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=a),d=e.input.charCodeAt(e.position);d!==0&&(e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,D(e,"tab characters must not be used in indentation")),!(d!==45||(r=e.input.charCodeAt(e.position+1),!ye(r))));){if(s=!0,e.position++,le(e,!0,-1)&&e.lineIndent<=t){a.push(null),d=e.input.charCodeAt(e.position);continue}if(i=e.line,dt(e,t,Eo,!1,!0),a.push(e.result),le(e,!0,-1),d=e.input.charCodeAt(e.position),(e.line===i||e.lineIndent>t)&&d!==0)D(e,"bad indentation of a sequence entry");else if(e.lineIndent<t)break}return s?(e.tag=n,e.anchor=o,e.kind="sequence",e.result=a,!0):!1}function ss(e,t,i){var n,o,a,r,s,d,h=e.tag,f=e.anchor,c={},u=Object.create(null),b=null,x=null,v=null,y=!1,$=!1,S;if(e.firstTabInLine!==-1)return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=c),S=e.input.charCodeAt(e.position);S!==0;){if(!y&&e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,D(e,"tab characters must not be used in indentation")),n=e.input.charCodeAt(e.position+1),a=e.line,(S===63||S===58)&&ye(n))S===63?(y&&(lt(e,c,u,b,x,null,r,s,d),b=x=v=null),$=!0,y=!0,o=!0):y?(y=!1,o=!0):D(e,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),e.position+=1,S=n;else{if(r=e.line,s=e.lineStart,d=e.position,!dt(e,i,Mo,!1,!0))break;if(e.line===a){for(S=e.input.charCodeAt(e.position);et(S);)S=e.input.charCodeAt(++e.position);if(S===58)S=e.input.charCodeAt(++e.position),ye(S)||D(e,"a whitespace character is expected after the key-value separator within a block mapping"),y&&(lt(e,c,u,b,x,null,r,s,d),b=x=v=null),$=!0,y=!1,o=!1,b=e.tag,x=e.result;else if($)D(e,"can not read an implicit mapping pair; a colon is missed");else return e.tag=h,e.anchor=f,!0}else if($)D(e,"can not read a block mapping entry; a multiline key may not be an implicit key");else return e.tag=h,e.anchor=f,!0}if((e.line===a||e.lineIndent>t)&&(y&&(r=e.line,s=e.lineStart,d=e.position),dt(e,t,ei,!0,o)&&(y?x=e.result:v=e.result),y||(lt(e,c,u,b,x,v,r,s,d),b=x=v=null),le(e,!0,-1),S=e.input.charCodeAt(e.position)),(e.line===a||e.lineIndent>t)&&S!==0)D(e,"bad indentation of a mapping entry");else if(e.lineIndent<t)break}return y&&lt(e,c,u,b,x,null,r,s,d),$&&(e.tag=h,e.anchor=f,e.kind="mapping",e.result=c),$}function ls(e){var t,i=!1,n=!1,o,a,r;if(r=e.input.charCodeAt(e.position),r!==33)return!1;if(e.tag!==null&&D(e,"duplication of a tag property"),r=e.input.charCodeAt(++e.position),r===60?(i=!0,r=e.input.charCodeAt(++e.position)):r===33?(n=!0,o="!!",r=e.input.charCodeAt(++e.position)):o="!",t=e.position,i){do r=e.input.charCodeAt(++e.position);while(r!==0&&r!==62);e.position<e.length?(a=e.input.slice(t,e.position),r=e.input.charCodeAt(++e.position)):D(e,"unexpected end of the stream within a verbatim tag")}else{for(;r!==0&&!ye(r);)r===33&&(n?D(e,"tag suffix cannot contain exclamation marks"):(o=e.input.slice(t-1,e.position+1),Lo.test(o)||D(e,"named tag handle cannot contain such characters"),n=!0,t=e.position+1)),r=e.input.charCodeAt(++e.position);a=e.input.slice(t,e.position),Zr.test(a)&&D(e,"tag suffix cannot contain flow indicator characters")}a&&!Po.test(a)&&D(e,"tag name cannot contain such characters: "+a);try{a=decodeURIComponent(a)}catch{D(e,"tag name is malformed: "+a)}return i?e.tag=a:Ue.call(e.tagMap,o)?e.tag=e.tagMap[o]+a:o==="!"?e.tag="!"+a:o==="!!"?e.tag="tag:yaml.org,2002:"+a:D(e,'undeclared tag handle "'+o+'"'),!0}function ds(e){var t,i;if(i=e.input.charCodeAt(e.position),i!==38)return!1;for(e.anchor!==null&&D(e,"duplication of an anchor property"),i=e.input.charCodeAt(++e.position),t=e.position;i!==0&&!ye(i)&&!st(i);)i=e.input.charCodeAt(++e.position);return e.position===t&&D(e,"name of an anchor node must contain at least one character"),e.anchor=e.input.slice(t,e.position),!0}function cs(e){var t,i,n;if(n=e.input.charCodeAt(e.position),n!==42)return!1;for(n=e.input.charCodeAt(++e.position),t=e.position;n!==0&&!ye(n)&&!st(n);)n=e.input.charCodeAt(++e.position);return e.position===t&&D(e,"name of an alias node must contain at least one character"),i=e.input.slice(t,e.position),Ue.call(e.anchorMap,i)||D(e,'unidentified alias "'+i+'"'),e.result=e.anchorMap[i],le(e,!0,-1),!0}function dt(e,t,i,n,o){var a,r,s,d=1,h=!1,f=!1,c,u,b,x,v,y;if(e.listener!==null&&e.listener("open",e),e.tag=null,e.anchor=null,e.kind=null,e.result=null,a=r=s=ei===i||Eo===i,n&&le(e,!0,-1)&&(h=!0,e.lineIndent>t?d=1:e.lineIndent===t?d=0:e.lineIndent<t&&(d=-1)),d===1)for(;ls(e)||ds(e);)le(e,!0,-1)?(h=!0,s=a,e.lineIndent>t?d=1:e.lineIndent===t?d=0:e.lineIndent<t&&(d=-1)):s=!1;if(s&&(s=h||o),(d===1||ei===i)&&(Jt===i||Mo===i?v=t:v=t+1,y=e.position-e.lineStart,d===1?s&&(Xn(e,y)||ss(e,y,v))||as(e,v)?f=!0:(r&&rs(e,v)||ns(e,v)||os(e,v)?f=!0:cs(e)?(f=!0,(e.tag!==null||e.anchor!==null)&&D(e,"alias node should not have any properties")):is(e,v,Jt===i)&&(f=!0,e.tag===null&&(e.tag="?")),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):d===0&&(f=s&&Xn(e,y))),e.tag===null)e.anchor!==null&&(e.anchorMap[e.anchor]=e.result);else if(e.tag==="?"){for(e.result!==null&&e.kind!=="scalar"&&D(e,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+e.kind+'"'),c=0,u=e.implicitTypes.length;c<u;c+=1)if(x=e.implicitTypes[c],x.resolve(e.result)){e.result=x.construct(e.result),e.tag=x.tag,e.anchor!==null&&(e.anchorMap[e.anchor]=e.result);break}}else if(e.tag!=="!"){if(Ue.call(e.typeMap[e.kind||"fallback"],e.tag))x=e.typeMap[e.kind||"fallback"][e.tag];else for(x=null,b=e.typeMap.multi[e.kind||"fallback"],c=0,u=b.length;c<u;c+=1)if(e.tag.slice(0,b[c].tag.length)===b[c].tag){x=b[c];break}x||D(e,"unknown tag !<"+e.tag+">"),e.result!==null&&x.kind!==e.kind&&D(e,"unacceptable node kind for !<"+e.tag+'> tag; it should be "'+x.kind+'", not "'+e.kind+'"'),x.resolve(e.result,e.tag)?(e.result=x.construct(e.result,e.tag),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):D(e,"cannot resolve a node with !<"+e.tag+"> explicit tag")}return e.listener!==null&&e.listener("close",e),e.tag!==null||e.anchor!==null||f}function ps(e){var t=e.position,i,n,o,a=!1,r;for(e.version=null,e.checkLineBreaks=e.legacy,e.tagMap=Object.create(null),e.anchorMap=Object.create(null);(r=e.input.charCodeAt(e.position))!==0&&(le(e,!0,-1),r=e.input.charCodeAt(e.position),!(e.lineIndent>0||r!==37));){for(a=!0,r=e.input.charCodeAt(++e.position),i=e.position;r!==0&&!ye(r);)r=e.input.charCodeAt(++e.position);for(n=e.input.slice(i,e.position),o=[],n.length<1&&D(e,"directive name must not be less than one character in length");r!==0;){for(;et(r);)r=e.input.charCodeAt(++e.position);if(r===35){do r=e.input.charCodeAt(++e.position);while(r!==0&&!Ee(r));break}if(Ee(r))break;for(i=e.position;r!==0&&!ye(r);)r=e.input.charCodeAt(++e.position);o.push(e.input.slice(i,e.position))}r!==0&&ji(e),Ue.call(Zn,n)?Zn[n](e,n,o):ti(e,'unknown document directive "'+n+'"')}if(le(e,!0,-1),e.lineIndent===0&&e.input.charCodeAt(e.position)===45&&e.input.charCodeAt(e.position+1)===45&&e.input.charCodeAt(e.position+2)===45?(e.position+=3,le(e,!0,-1)):a&&D(e,"directives end mark is expected"),dt(e,e.lineIndent-1,ei,!1,!0),le(e,!0,-1),e.checkLineBreaks&&Kr.test(e.input.slice(t,e.position))&&ti(e,"non-ASCII line breaks are interpreted as content"),e.documents.push(e.result),e.position===e.lineStart&&oi(e)){e.input.charCodeAt(e.position)===46&&(e.position+=3,le(e,!0,-1));return}if(e.position<e.length-1)D(e,"end of the stream or a document separator is expected");else return}function Do(e,t){e=String(e),t=t||{},e.length!==0&&(e.charCodeAt(e.length-1)!==10&&e.charCodeAt(e.length-1)!==13&&(e+=`
`),e.charCodeAt(0)===65279&&(e=e.slice(1)));var i=new ts(e,t),n=e.indexOf("\0");for(n!==-1&&(i.position=n,D(i,"null byte is not allowed in input")),i.input+="\0";i.input.charCodeAt(i.position)===32;)i.lineIndent+=1,i.position+=1;for(;i.position<i.length-1;)ps(i);return i.documents}function hs(e,t,i){t!==null&&typeof t=="object"&&typeof i>"u"&&(i=t,t=null);var n=Do(e,i);if(typeof t!="function")return n;for(var o=0,a=n.length;o<a;o+=1)t(n[o])}function us(e,t){var i=Do(e,t);if(i.length!==0){if(i.length===1)return i[0];throw new ve("expected a single document in the stream, but found more")}}var fs=hs,ms=us,No={loadAll:fs,load:ms},Oo=Object.prototype.toString,Fo=Object.prototype.hasOwnProperty,Ui=65279,gs=9,At=10,bs=13,xs=32,vs=33,_s=34,zi=35,ys=37,ws=38,ks=39,Ss=42,qo=44,$s=45,ii=58,Cs=61,As=62,Is=63,Ms=64,jo=91,Ho=93,Es=96,Uo=123,Ls=124,Yo=125,fe={};fe[0]="\\0";fe[7]="\\a";fe[8]="\\b";fe[9]="\\t";fe[10]="\\n";fe[11]="\\v";fe[12]="\\f";fe[13]="\\r";fe[27]="\\e";fe[34]='\\"';fe[92]="\\\\";fe[133]="\\N";fe[160]="\\_";fe[8232]="\\L";fe[8233]="\\P";var Ps=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],Bs=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function Ts(e,t){var i,n,o,a,r,s,d;if(t===null)return{};for(i={},n=Object.keys(t),o=0,a=n.length;o<a;o+=1)r=n[o],s=String(t[r]),r.slice(0,2)==="!!"&&(r="tag:yaml.org,2002:"+r.slice(2)),d=e.compiledTypeMap.fallback[r],d&&Fo.call(d.styleAliases,s)&&(s=d.styleAliases[s]),i[r]=s;return i}function Rs(e){var t,i,n;if(t=e.toString(16).toUpperCase(),e<=255)i="x",n=2;else if(e<=65535)i="u",n=4;else if(e<=4294967295)i="U",n=8;else throw new ve("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+i+de.repeat("0",n-t.length)+t}var zs=1,It=2;function Ds(e){this.schema=e.schema||qi,this.indent=Math.max(1,e.indent||2),this.noArrayIndent=e.noArrayIndent||!1,this.skipInvalid=e.skipInvalid||!1,this.flowLevel=de.isNothing(e.flowLevel)?-1:e.flowLevel,this.styleMap=Ts(this.schema,e.styles||null),this.sortKeys=e.sortKeys||!1,this.lineWidth=e.lineWidth||80,this.noRefs=e.noRefs||!1,this.noCompatMode=e.noCompatMode||!1,this.condenseFlow=e.condenseFlow||!1,this.quotingType=e.quotingType==='"'?It:zs,this.forceQuotes=e.forceQuotes||!1,this.replacer=typeof e.replacer=="function"?e.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function Jn(e,t){for(var i=de.repeat(" ",t),n=0,o=-1,a="",r,s=e.length;n<s;)o=e.indexOf(`
`,n),o===-1?(r=e.slice(n),n=s):(r=e.slice(n,o+1),n=o+1),r.length&&r!==`
`&&(a+=i),a+=r;return a}function Di(e,t){return`
`+de.repeat(" ",e.indent*t)}function Ns(e,t){var i,n,o;for(i=0,n=e.implicitTypes.length;i<n;i+=1)if(o=e.implicitTypes[i],o.resolve(t))return!0;return!1}function ni(e){return e===xs||e===gs}function Mt(e){return 32<=e&&e<=126||161<=e&&e<=55295&&e!==8232&&e!==8233||57344<=e&&e<=65533&&e!==Ui||65536<=e&&e<=1114111}function eo(e){return Mt(e)&&e!==Ui&&e!==bs&&e!==At}function to(e,t,i){var n=eo(e),o=n&&!ni(e);return(i?n:n&&e!==qo&&e!==jo&&e!==Ho&&e!==Uo&&e!==Yo)&&e!==zi&&!(t===ii&&!o)||eo(t)&&!ni(t)&&e===zi||t===ii&&o}function Os(e){return Mt(e)&&e!==Ui&&!ni(e)&&e!==$s&&e!==Is&&e!==ii&&e!==qo&&e!==jo&&e!==Ho&&e!==Uo&&e!==Yo&&e!==zi&&e!==ws&&e!==Ss&&e!==vs&&e!==Ls&&e!==Cs&&e!==As&&e!==ks&&e!==_s&&e!==ys&&e!==Ms&&e!==Es}function Fs(e){return!ni(e)&&e!==ii}function $t(e,t){var i=e.charCodeAt(t),n;return i>=55296&&i<=56319&&t+1<e.length&&(n=e.charCodeAt(t+1),n>=56320&&n<=57343)?(i-55296)*1024+n-56320+65536:i}function Wo(e){var t=/^\n* /;return t.test(e)}var Vo=1,Ni=2,Go=3,Ko=4,rt=5;function qs(e,t,i,n,o,a,r,s){var d,h=0,f=null,c=!1,u=!1,b=n!==-1,x=-1,v=Os($t(e,0))&&Fs($t(e,e.length-1));if(t||r)for(d=0;d<e.length;h>=65536?d+=2:d++){if(h=$t(e,d),!Mt(h))return rt;v=v&&to(h,f,s),f=h}else{for(d=0;d<e.length;h>=65536?d+=2:d++){if(h=$t(e,d),h===At)c=!0,b&&(u=u||d-x-1>n&&e[x+1]!==" ",x=d);else if(!Mt(h))return rt;v=v&&to(h,f,s),f=h}u=u||b&&d-x-1>n&&e[x+1]!==" "}return!c&&!u?v&&!r&&!o(e)?Vo:a===It?rt:Ni:i>9&&Wo(e)?rt:r?a===It?rt:Ni:u?Ko:Go}function js(e,t,i,n,o){e.dump=(function(){if(t.length===0)return e.quotingType===It?'""':"''";if(!e.noCompatMode&&(Ps.indexOf(t)!==-1||Bs.test(t)))return e.quotingType===It?'"'+t+'"':"'"+t+"'";var a=e.indent*Math.max(1,i),r=e.lineWidth===-1?-1:Math.max(Math.min(e.lineWidth,40),e.lineWidth-a),s=n||e.flowLevel>-1&&i>=e.flowLevel;function d(h){return Ns(e,h)}switch(qs(t,s,e.indent,r,d,e.quotingType,e.forceQuotes&&!n,o)){case Vo:return t;case Ni:return"'"+t.replace(/'/g,"''")+"'";case Go:return"|"+io(t,e.indent)+no(Jn(t,a));case Ko:return">"+io(t,e.indent)+no(Jn(Hs(t,r),a));case rt:return'"'+Us(t)+'"';default:throw new ve("impossible error: invalid scalar style")}})()}function io(e,t){var i=Wo(e)?String(t):"",n=e[e.length-1]===`
`,o=n&&(e[e.length-2]===`
`||e===`
`),a=o?"+":n?"":"-";return i+a+`
`}function no(e){return e[e.length-1]===`
`?e.slice(0,-1):e}function Hs(e,t){for(var i=/(\n+)([^\n]*)/g,n=(function(){var h=e.indexOf(`
`);return h=h!==-1?h:e.length,i.lastIndex=h,oo(e.slice(0,h),t)})(),o=e[0]===`
`||e[0]===" ",a,r;r=i.exec(e);){var s=r[1],d=r[2];a=d[0]===" ",n+=s+(!o&&!a&&d!==""?`
`:"")+oo(d,t),o=a}return n}function oo(e,t){if(e===""||e[0]===" ")return e;for(var i=/ [^ ]/g,n,o=0,a,r=0,s=0,d="";n=i.exec(e);)s=n.index,s-o>t&&(a=r>o?r:s,d+=`
`+e.slice(o,a),o=a+1),r=s;return d+=`
`,e.length-o>t&&r>o?d+=e.slice(o,r)+`
`+e.slice(r+1):d+=e.slice(o),d.slice(1)}function Us(e){for(var t="",i=0,n,o=0;o<e.length;i>=65536?o+=2:o++)i=$t(e,o),n=fe[i],!n&&Mt(i)?(t+=e[o],i>=65536&&(t+=e[o+1])):t+=n||Rs(i);return t}function Ys(e,t,i){var n="",o=e.tag,a,r,s;for(a=0,r=i.length;a<r;a+=1)s=i[a],e.replacer&&(s=e.replacer.call(i,String(a),s)),(Te(e,t,s,!1,!1)||typeof s>"u"&&Te(e,t,null,!1,!1))&&(n!==""&&(n+=","+(e.condenseFlow?"":" ")),n+=e.dump);e.tag=o,e.dump="["+n+"]"}function ao(e,t,i,n){var o="",a=e.tag,r,s,d;for(r=0,s=i.length;r<s;r+=1)d=i[r],e.replacer&&(d=e.replacer.call(i,String(r),d)),(Te(e,t+1,d,!0,!0,!1,!0)||typeof d>"u"&&Te(e,t+1,null,!0,!0,!1,!0))&&((!n||o!=="")&&(o+=Di(e,t)),e.dump&&At===e.dump.charCodeAt(0)?o+="-":o+="- ",o+=e.dump);e.tag=a,e.dump=o||"[]"}function Ws(e,t,i){var n="",o=e.tag,a=Object.keys(i),r,s,d,h,f;for(r=0,s=a.length;r<s;r+=1)f="",n!==""&&(f+=", "),e.condenseFlow&&(f+='"'),d=a[r],h=i[d],e.replacer&&(h=e.replacer.call(i,d,h)),Te(e,t,d,!1,!1)&&(e.dump.length>1024&&(f+="? "),f+=e.dump+(e.condenseFlow?'"':"")+":"+(e.condenseFlow?"":" "),Te(e,t,h,!1,!1)&&(f+=e.dump,n+=f));e.tag=o,e.dump="{"+n+"}"}function Vs(e,t,i,n){var o="",a=e.tag,r=Object.keys(i),s,d,h,f,c,u;if(e.sortKeys===!0)r.sort();else if(typeof e.sortKeys=="function")r.sort(e.sortKeys);else if(e.sortKeys)throw new ve("sortKeys must be a boolean or a function");for(s=0,d=r.length;s<d;s+=1)u="",(!n||o!=="")&&(u+=Di(e,t)),h=r[s],f=i[h],e.replacer&&(f=e.replacer.call(i,h,f)),Te(e,t+1,h,!0,!0,!0)&&(c=e.tag!==null&&e.tag!=="?"||e.dump&&e.dump.length>1024,c&&(e.dump&&At===e.dump.charCodeAt(0)?u+="?":u+="? "),u+=e.dump,c&&(u+=Di(e,t)),Te(e,t+1,f,!0,c)&&(e.dump&&At===e.dump.charCodeAt(0)?u+=":":u+=": ",u+=e.dump,o+=u));e.tag=a,e.dump=o||"{}"}function ro(e,t,i){var n,o,a,r,s,d;for(o=i?e.explicitTypes:e.implicitTypes,a=0,r=o.length;a<r;a+=1)if(s=o[a],(s.instanceOf||s.predicate)&&(!s.instanceOf||typeof t=="object"&&t instanceof s.instanceOf)&&(!s.predicate||s.predicate(t))){if(i?s.multi&&s.representName?e.tag=s.representName(t):e.tag=s.tag:e.tag="?",s.represent){if(d=e.styleMap[s.tag]||s.defaultStyle,Oo.call(s.represent)==="[object Function]")n=s.represent(t,d);else if(Fo.call(s.represent,d))n=s.represent[d](t,d);else throw new ve("!<"+s.tag+'> tag resolver accepts not "'+d+'" style');e.dump=n}return!0}return!1}function Te(e,t,i,n,o,a,r){e.tag=null,e.dump=i,ro(e,i,!1)||ro(e,i,!0);var s=Oo.call(e.dump),d=n,h;n&&(n=e.flowLevel<0||e.flowLevel>t);var f=s==="[object Object]"||s==="[object Array]",c,u;if(f&&(c=e.duplicates.indexOf(i),u=c!==-1),(e.tag!==null&&e.tag!=="?"||u||e.indent!==2&&t>0)&&(o=!1),u&&e.usedDuplicates[c])e.dump="*ref_"+c;else{if(f&&u&&!e.usedDuplicates[c]&&(e.usedDuplicates[c]=!0),s==="[object Object]")n&&Object.keys(e.dump).length!==0?(Vs(e,t,e.dump,o),u&&(e.dump="&ref_"+c+e.dump)):(Ws(e,t,e.dump),u&&(e.dump="&ref_"+c+" "+e.dump));else if(s==="[object Array]")n&&e.dump.length!==0?(e.noArrayIndent&&!r&&t>0?ao(e,t-1,e.dump,o):ao(e,t,e.dump,o),u&&(e.dump="&ref_"+c+e.dump)):(Ys(e,t,e.dump),u&&(e.dump="&ref_"+c+" "+e.dump));else if(s==="[object String]")e.tag!=="?"&&js(e,e.dump,t,a,d);else{if(s==="[object Undefined]")return!1;if(e.skipInvalid)return!1;throw new ve("unacceptable kind of an object to dump "+s)}e.tag!==null&&e.tag!=="?"&&(h=encodeURI(e.tag[0]==="!"?e.tag.slice(1):e.tag).replace(/!/g,"%21"),e.tag[0]==="!"?h="!"+h:h.slice(0,18)==="tag:yaml.org,2002:"?h="!!"+h.slice(18):h="!<"+h+">",e.dump=h+" "+e.dump)}return!0}function Gs(e,t){var i=[],n=[],o,a;for(Oi(e,i,n),o=0,a=n.length;o<a;o+=1)t.duplicates.push(i[n[o]]);t.usedDuplicates=new Array(a)}function Oi(e,t,i){var n,o,a;if(e!==null&&typeof e=="object")if(o=t.indexOf(e),o!==-1)i.indexOf(o)===-1&&i.push(o);else if(t.push(e),Array.isArray(e))for(o=0,a=e.length;o<a;o+=1)Oi(e[o],t,i);else for(n=Object.keys(e),o=0,a=n.length;o<a;o+=1)Oi(e[n[o]],t,i)}function Ks(e,t){t=t||{};var i=new Ds(t);i.noRefs||Gs(e,i);var n=e;return i.replacer&&(n=i.replacer.call({"":n},"",n)),Te(i,0,n,!0,!0)?i.dump+`
`:""}var Zs=Ks,Qs={dump:Zs};function Yi(e,t){return function(){throw new Error("Function yaml."+e+" is removed in js-yaml 4. Use yaml."+t+" instead, which is now safe by default.")}}var Xs=ce,Js=co,el=fo,tl=vo,il=_o,nl=qi,ol=No.load,al=No.loadAll,rl=Qs.dump,sl=ve,ll={binary:$o,float:xo,map:uo,null:mo,pairs:Ao,set:Io,timestamp:ko,bool:go,int:bo,merge:So,omap:Co,seq:ho,str:po},dl=Yi("safeLoad","load"),cl=Yi("safeLoadAll","loadAll"),pl=Yi("safeDump","dump"),Et={Type:Xs,Schema:Js,FAILSAFE_SCHEMA:el,JSON_SCHEMA:tl,CORE_SCHEMA:il,DEFAULT_SCHEMA:nl,load:ol,loadAll:al,dump:rl,YAMLException:sl,types:ll,safeLoad:dl,safeLoadAll:cl,safeDump:pl};function hl(e,t={}){if(typeof e!="string")throw new Error("YAML input must be a string.");let i=new TextEncoder().encode(e).length,n=t.maxBytes??Ii.maxFileBytes;if(i>n)throw new Error(`YAML file size (${i} bytes) exceeds limit (${n} bytes).`);let o;try{o=Et.load(e,{schema:Et.JSON_SCHEMA})}catch(d){throw new Error(`Invalid YAML syntax: ${d.message}`)}if(!o||typeof o!="object"||Array.isArray(o))throw new Error("YAML document must represent a floor plan object.");let a=En(o),r=t.migrateLegacy!==!1?An(a):a,s=Xe(r);return{plan:r,validation:s}}function ai(e){return Et.dump(e,{schema:Et.JSON_SCHEMA,noRefs:!0,sortKeys:!1,lineWidth:100,indent:2})}function ul(e,t={}){if(typeof e!="string")throw new Error("Plan input must be a string.");if(e.trimStart().startsWith("{"))try{return{format:"json",...Ln(e,t)}}catch(n){if(!(n instanceof SyntaxError))throw n}return{format:"yaml",...hl(e,t)}}async function Wi(e,t={}){let i=t.maxBytes??Ii.maxFileBytes;if(e.size>i)throw new Error(`Plan file size (${e.size} bytes) exceeds limit (${i} bytes).`);return ul(await e.text(),t)}var ct=800,pt=500;function fl(e){let t=document.createElement("canvas");t.width=ct,t.height=pt;let i=t.getContext("2d");if(!i)throw Error("Thumbnail canvas unavailable");let n=ct/4,o=pt/4;i.drawImage(e,0,0,n,o);let a=i.getImageData(0,0,n,o).data,r=n,s=0,d=o,h=0;for(let c=0;c<o;c++)for(let u=0;u<n;u++)a[4*(c*n+u)+3]<40||(r=Math.min(r,u),s=Math.max(s,u+1),d=Math.min(d,c),h=Math.max(h,c+1));if(s<=r||h<=d)throw Error("Empty floor snapshot");let f=Math.min(ct*.89/(s-r),pt*.86/(h-d));return i.clearRect(0,0,ct,pt),i.imageSmoothingQuality="high",i.drawImage(e,(ct-(r+s)*f)/2,(pt-(d+h)*f)/2,n*f,o*f),t}async function ml(e){let t=document.createElement("canvas"),i=Math.min(window.devicePixelRatio||1,2);t.style.cssText="position:fixed;inset:0 auto auto 0;visibility:hidden;pointer-events:none;",t.style.width=ct*1.2/i+"px",t.style.height=pt*1.2/i+"px",t.setAttribute("aria-hidden","true");let n={azimuth:e.camera?.azimuth??32,elevation:Math.min(56,Math.max(40,e.camera?.elevation??49)),zoom:1},o,a;document.body.appendChild(t);try{o=je(t,{...e,camera:n},{theme:"natural",viewMode:"isometric",onProject(){}}),a=fl(t)}finally{o?.dispose(),t.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),t.remove()}let r=await new Promise(s=>a.toBlob(s,"image/webp",.92));if(!r)throw Error("Thumbnail encoding failed");return new Promise((s,d)=>{let h=new FileReader;h.onload=()=>s(h.result),h.onerror=()=>d(h.error),h.readAsDataURL(r)})}var Zo=new WeakMap,Qo=Promise.resolve();function Xo(e,t,i,n,o){let a=Zo.get(e);a||Zo.set(e,a=new Map);let r=Qo.then(async()=>{if(!n())return;if(a.has(t))return a.get(t);let s=await i();if(!n()||!s||(o(s),!s.floors?.[0]?.rooms?.length)||(await new Promise(h=>requestAnimationFrame(h)),!n()))return;let d=await ml(s);return n()&&(a.size>=12&&a.delete(a.keys().next().value),a.set(t,d)),d});return Qo=r.catch(()=>{}),r}function ri(e){let t=(e?.floors?.[0]?.rooms||[]).map(f=>f.polygon).filter(f=>Array.isArray(f)&&f.length>=3&&f.every(c=>Array.isArray(c)&&c.length===2&&c.every(Number.isFinite)));if(!t.length)return"";let i=t.flat(),n=i.map(f=>f[0]),o=i.map(f=>f[1]),a=Math.min(...n),r=Math.min(...o),s=Math.max(...n)-a,d=Math.max(...o)-r,h=t.map((f,c)=>`<polygon fill="${["#e0c8ac","#fbfaf5","#dbddd8"][c%3]}" stroke="#525650" stroke-width=".09" points="${f.map(b=>b.join(",")).join(" ")}"/>`);return`<svg aria-hidden="true" viewBox="${a-.2} ${r-.2} ${s+.4} ${d+.4}">${h.join("")}</svg>`}var gl={menu:"M3 6h18M3 12h18M3 18h18",plus:"M12 5v14M5 12h14",prev:"m15 6-6 6 6 6",next:"m9 6 6 6-6 6",arrow:"M5 12H19M13 6l6 6-6 6",cube:"M12 2 22 7 12 12 2 7Z M2 7V17L12 22 22 17V7 M12 12V22",ai:"M14 4H4v16h16V10M4 16l5-5 4 4 2-2 5 5M18 1l1.5 4L23 6.5 19.5 8 18 12 16.5 8 13 6.5 16.5 5Z",load:"M12 3v12M7 10l5 5 5-5M3 14v6h18v-6",plan:"M3 3h18v18H3ZM11 3v7m0 4v7m0-10h5m3 0h2",edit:"M15 5l4 4M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1z",bulb:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4",star:"M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z",copy:"M8 8h12v13H8zM4 16V3h12",del:"M3 6h18m-12 0V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",more:"M5 12a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0M11 12a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0M17 12a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0",rename:"M5 20h14M4 8V4h16v4M12 4v12M9 16h6",steps:"M4 12h.5M4 5h.5M4 19h.5M9 5h11M9 12h11M9 19h11",dashboard:"M3 3h8v10H3zM15 3h6v5h-6zM3 17h8v4H3zM15 12h6v9h-6z"},bl=`<svg class="hcl-logo" viewBox="0 0 512 512" aria-hidden="true">
  <rect x="2" y="2" width="508" height="508" rx="114" fill="#f7f8f7" stroke="#d6d8d5" stroke-width="4"/>
  <path d="M178 400H136Q112 400 112 376V136Q112 112 136 112H376Q400 112 400 136V376Q400 400 376 400H268 M112 240H232V174" fill="none" stroke="#1e211f" stroke-width="42" stroke-linejoin="round"/>
  <circle cx="305" cy="305" r="48" fill="#ff571d"/></svg>`,Re=e=>String(e??"").replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),pe=e=>e?`<svg class="hcl-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${gl[e]}"/></svg>`:"",we=(e,t,i="",n="")=>`<button type="button" class="${i}" data-do="${e}" ${n?`aria-label="${Re(n)}" title="${Re(n)}"`:""}>${t}</button>`,Ki=e=>typeof e=="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/.test(e)&&!e.includes(".."),Vi=e=>e.draftRevision??e.publishedRevision,Gi=e=>`house_control.default.${e._hass.user.id}`;function ht(e){if(!e._hass?.user?.id)return null;try{let t=localStorage.getItem(Gi(e));return Ki(t)?t:null}catch{return null}}function Jo(e,t){if(!e._hass?.user?.id||t!=null&&!Ki(t))return!1;try{return t==null?localStorage.removeItem(Gi(e)):localStorage.setItem(Gi(e),t),!0}catch{return!1}}function xl(e,t){let i=(n,o,a,r)=>we(n,`${pe(o)}<span><b>${a}</b><small>${r}</small></span>${pe("next")}`,"hcl-row");return`<section class="hcl-welcome">
    ${we("demo",`<span class="hcl-line"><span class="hcl-tag">${e("\u793A\u4F8B\u6237\u578B","Sample plan")}</span>${pe("cube")}</span>
      <span class="art"></span>
      <span class="hcl-line"><span><strong>${e("\u5357\u7A97","Southlight")}</strong><small class="hc-facts"><span>${e("\u7EA6 72 m\xB2","\u2248 72 m\xB2")}</span> <span>${e("7 \u76CF\u6A21\u62DF\u706F","7 simulated lights")}</span></small></span>
      <span class="hcl-primary">${e("\u4F53\u9A8C\u793A\u4F8B","Try demo")}${pe("arrow")}</span></span>`,"hcl-hero")}
    <div><h1>${t?e("\u65B0\u5EFA\u6237\u578B","New floor plan"):e("\u521B\u5EFA\u6237\u578B","Create your floor plan")}</h1>
      <p>${e("\u5148\u5EFA\u6237\u578B\uFF0C\u706F\u5149\u53EF\u4EE5\u7A0D\u540E\u518D\u7ED1\u5B9A\u3002","Choose a starting point. You can link your lights later.")}</p>
      ${i("ai","ai",e("\u7528 AI \u521B\u5EFA","Create with AI"),e("\u8BA9\u652F\u6301 MCP \u7684 AI \u52A9\u624B\u6839\u636E\u6237\u578B\u56FE\u5EFA\u6A21","Use a floor plan image with an MCP assistant"))}
      ${i("import","load",e("\u5BFC\u5165\u6237\u578B","Import a plan"),e("\u6253\u5F00\u5DF2\u6709\u7684 JSON \u6216 YAML \u6587\u4EF6","Open a JSON or YAML file"))}
      ${i("template","plan",e("\u4EE5\u5357\u7A97\u4E3A\u6A21\u677F","Start with Southlight"),e("\u590D\u5236\u793A\u4F8B\u7684\u623F\u95F4\u548C\u706F\u4F4D\uFF0C\u518D\u6309\u9700\u4FEE\u6539","Copy the rooms and light positions into a new draft"))}
    </div></section>`}function vl(e,t,i,n,o){let a=[null,null,t("\u6838\u5BF9\u6A21\u578B","Review"),t("\u914D\u7F6E\u706F\u5149","Lights"),t("\u53D1\u5E03\u6237\u578B","Publish"),t("\u4EEA\u8868\u677F","Dashboard")],r=Date.parse(e.updatedAt),s=Number.isFinite(r)?n.format(r):"",d=e.hasDraft?e.hasPublished?t("\u6709\u672A\u53D1\u5E03\u4FEE\u6539","Unpublished changes"):t("\u8349\u7A3F","Draft"):t("\u5DF2\u53D1\u5E03","Published"),f=[Number.isFinite(e.totalAreaM2)?`${e.estimatedDimensions?t("\u7EA6 ","\u2248 "):""}${e.totalAreaM2} m\xB2`:"\u2014"];Number.isInteger(e.roomCount)&&f.push(t(`${e.roomCount} \u4E2A\u7A7A\u95F4`,`${e.roomCount} ${e.roomCount===1?"room":"rooms"}`)),e.floorCount>1&&f.push(t(`${e.floorCount} \u5C42`,`${e.floorCount} floors`));let c=e.lightCount,u=Math.min(c,Math.max(0,e.boundLightCount||0)),b=c>0?we("lights",`${pe("bulb")}<span>${t("\u706F\u5149\u7ED1\u5B9A","Lights linked")}</span><b>${u}/${c}</b>${pe("next")}
    <i><span style="width:${100*u/c}%"></span></i>`,"meter"):`<p class="hcl-empty">${t("\u5C1A\u672A\u8BBE\u7F6E\u706F\u4F4D","No light positions yet")}</p>`,x=Re(e.name||e.id);return`<article class="tile" data-plan="${Re(e.id)}">
    ${we("control",`<span class="art"></span>${i?`<span class="hcl-cap">${pe("star")}${t("\u9ED8\u8BA4\u6237\u578B","Default")}</span>`:""}`,"hcl-open",t(`\u6253\u5F00 ${e.name}`,`Open ${e.name}`))}
    <div class="hcl-info">
      <div class="hcl-line"><span class="status ${e.hasDraft?e.hasPublished?"hcl-changed":"":"hcl-live"}">${d}</span>
        <small>${s?t(`${s} \u4FEE\u6539`,`Edited ${s}`):""}</small></div>
      <div class="hcl-line hcl-title"><h2 title="${x}">${x}</h2>${we("more",pe("more"),"hcl-round",t(`${e.name}\u7684\u66F4\u591A\u64CD\u4F5C`,`More actions for ${e.name}`))}</div>
      <p class="hcl-props hc-facts">${f.map(v=>`<span>${Re(v)}</span>`).join(" ")}</p>
      ${we("guide",`${pe("steps")}<span>${t("\u914D\u7F6E\u8FDB\u5EA6","Setup progress")}</span><b>${a[o]}</b>${pe("next")}`,"hcl-progress")}
      ${b}
      <div class="hcl-run">${we("control",pe("cube")+t("\u6253\u5F00 3D","Open 3D"),"hcl-primary")}${we("edit",pe("edit")+t("\u7F16\u8F91","Edit"),"hcl-soft")}</div>
    </div></article>`}function _l(e,t){for(let i=1;;i++){let n=i===1?"_copy":`_copy_${i}`,o=t.slice(0,64-n.length)+n;if(!e.some(a=>a.id===o))return o}}function yl(e,t){let i=t==="yaml",n=i?ai(e):Zt(e),o=document.createElement("a");o.href=URL.createObjectURL(new Blob([n],{type:i?"application/yaml":"application/json"})),o.download=`${e.id}.${t}`,document.body.append(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),3e3)}function wl(e,t,i,n){let o=e._tr.bind(e),a=Re(t.name||t.id),r=ht(e)===t.id,s=(c,u,b)=>we(c,pe(u)+b,"hcl-option"),d={delete:o("\u5220\u9664\u6237\u578B\uFF1F","Delete plan?"),duplicate:o("\u590D\u5236\u6237\u578B","Duplicate plan"),rename:o("\u91CD\u547D\u540D","Rename"),export:o("\u5BFC\u51FA\u6237\u578B","Export plan")},h=(c,u,b="")=>e._openModal(`
      <div class="modal-head hcl-head"><h2>${c}</h2>
        <button type="button" class="btn" aria-label="${o("\u5173\u95ED","Close")}" data-modal-close>\u2715</button>
      </div>
      <div class="modal-body hcl-dialog">${u}<div class="hcl-error" role="alert"></div></div>
      ${b?`<div class="modal-foot hcl-foot"><button type="button" class="btn" data-modal-close>${o("\u53D6\u6D88","Cancel")}</button>${b}</div>`:""}`)?.querySelector(".modal-card"),f=h(a,`
    <small>${Re(t.id)}</small>
    ${s("default","star",r?o("\u53D6\u6D88\u9ED8\u8BA4\u6237\u578B","Remove default"):o("\u8BBE\u4E3A\u6B64\u8BBE\u5907\u7684\u9ED8\u8BA4\u6237\u578B","Set as default on this device"))}
    ${t.hasPublished?s("dashboard","dashboard",o("\u4EEA\u8868\u677F\u5361\u7247","Dashboard card")):""}
    ${s("rename","rename",d.rename)}
    ${s("duplicate","copy",d.duplicate)}
    ${s("export","load",d.export)}
    ${s("delete","del",o("\u5220\u9664\u6237\u578B","Delete plan"))}`);f&&(f.querySelector("[data-do=default]").focus(),f.onclick=c=>{let u=c.target.closest("button")?.dataset.do;if(!u||!i())return;if(u==="default"){e._closeModal(),n(r?null:t.id);return}if(u==="dashboard"){e._closeModal(),e._flow("dashboard",t.id);return}if(u==="export"){let L=h(d.export,`
        <p>${o("\u6587\u4EF6\u4E0D\u5305\u542B\u706F\u5149\u7ED1\u5B9A\u3002","Files exclude light bindings.")}</p>
        <label class="field">${o("\u7248\u672C","Version")}<select class="ctrl">
          ${t.hasDraft?`<option value="draft">${o("\u8349\u7A3F","Draft")}</option>`:""}
          ${t.hasPublished?`<option value="published">${o("\u53D1\u5E03\u7248","Published")}</option>`:""}
        </select></label>
        ${s("json","load","JSON")}${s("yaml","load","YAML")}`);L.onclick=async O=>{let z=O.target.closest("button")?.dataset.do;if(!["json","yaml"].includes(z)||!i())return;let q=L.querySelector("select").value;L.inert=!0;try{let{plan:G}=await e._hass.callWS({type:"house_control/plans/get",plan_id:t.id,target:q});if(!L.isConnected||!i())return;yl(G,z),e._closeModal()}catch(G){L.querySelector("[role=alert]").textContent=G.message||o("\u5BFC\u51FA\u5931\u8D25","Export failed")}finally{L.inert=!1}};return}let b=u==="duplicate",x=u==="delete",v=b?Re((t.name||t.id).slice(0,110)+o(" \u526F\u672C"," copy")):a,y=x?`<p>${o(`\u5C06\u6C38\u4E45\u5220\u9664\u300C${a}\u300D\u7684\u8349\u7A3F\u3001\u53D1\u5E03\u7248\u3001\u5386\u53F2\u7248\u672C\u548C\u7ED1\u5B9A\u8BB0\u5F55\u3002\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002`,`Permanently delete drafts, published versions, history and bindings for \u201C${a}\u201D? This cannot be undone.`)}</p>
      <p>${o("\u4F7F\u7528\u8FD9\u4E2A\u6237\u578B\u7684\u5361\u7247\u4F1A\u5931\u6548\uFF0C\u9700\u8981\u5230\u4EEA\u8868\u677F\u91CC\u624B\u52A8\u79FB\u9664\u3002","Linked dashboard cards will stop working. Remove them manually from your dashboards.")}</p>`:`
      <label class="field">${o("\u6237\u578B\u540D\u79F0","Name")}<input class="ctrl" type="text" id="libraryName" maxlength="120" value="${v}"></label>
      ${b?`<label class="field">${o("\u6237\u578B ID","Plan ID")}<input class="ctrl" type="text" id="libraryId" maxlength="64" value="${Re(_l(e._plans,t.id))}"></label>
        <p>${o("\u526F\u672C\u4F1A\u4FDD\u5B58\u4E3A\u65B0\u8349\u7A3F\uFF0C\u4E0D\u4F1A\u590D\u5236\u8BBE\u5907\u7ED1\u5B9A\u3002","Create an independent draft without copying bindings.")}</p>`:`<p>${o("\u65B0\u540D\u79F0\u4F1A\u5148\u5B58\u5165\u8349\u7A3F\u3002\u53D1\u5E03\u540E\uFF0C\u4EEA\u8868\u677F\u624D\u4F1A\u663E\u793A\u65B0\u540D\u79F0\u3002","The new name will appear on dashboards after you publish the draft.")}</p>`}`,$=h(d[u],y,we("accept",x?o("\u6C38\u4E45\u5220\u9664","Delete permanently"):b?o("\u521B\u5EFA\u526F\u672C","Duplicate"):o("\u4FDD\u5B58","Save"),x?"btn hcl-delete":"btn hcl-accept")),S=$.querySelector("#libraryName"),R=$.querySelector("[data-do=accept]"),E=$.querySelector("[role=alert]");S?(S.focus(),S.select(),$.onkeydown=L=>{L.key==="Enter"&&!L.isComposing&&L.target.tagName==="INPUT"&&R.click()}):$.querySelector("[data-modal-close]").focus(),R.onclick=async()=>{if(!i()||e._libraryWriting)return;let L=x?{confirm:!0}:{name:S.value.trim()};if(!x&&!L.name){E.textContent=o("\u8BF7\u8F93\u5165\u6237\u578B\u540D\u79F0\u3002","Enter a name.");return}if(b&&(L.new_plan_id=$.querySelector("#libraryId").value.trim(),!Ki(L.new_plan_id)||e._plans.some(z=>z.id===L.new_plan_id))){E.textContent=o("\u8BF7\u6362\u4E00\u4E2A\u672A\u4F7F\u7528\u7684\u6237\u578B ID\u3002\u53EA\u80FD\u7528\u82F1\u6587\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u70B9\u3001\u77ED\u6A2A\u7EBF\u548C\u4E0B\u5212\u7EBF\u3002","Choose a unique ID using letters, digits, dots, hyphens and underscores.");return}let O=Vi(t);if(!Number.isInteger(O)||O<1){E.textContent=o("\u7F3A\u5C11\u7248\u672C\u4FE1\u606F\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u3002","Missing revision. Refresh before retrying.");return}R.disabled=!0,e._libraryWriting=!0;try{await e._hass.callWS({type:`house_control/plans/${u}`,plan_id:t.id,expected_revision:O,...L})}catch(z){let q=z.code==="REVISION_CONFLICT"?o("\u6237\u578B\u5DF2\u66F4\u6539\uFF0C\u8BF7\u5237\u65B0\u5E76\u91CD\u65B0\u6838\u5BF9\u3002","The plan changed. Refresh and review it first."):z.message||o("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Unable to save. Try again.");$.isConnected?E.textContent=q:i()&&e._toast(q);return}finally{R.disabled=!1,e._libraryWriting=!1}i()&&($.isConnected&&e._closeModal(),x&&ht(e)===t.id&&Jo(e,null),await e._flow("changed",L.new_plan_id||t.id,{action:u,sourceId:t.id}))}})}function ea(e,t,i){let n=e._tr.bind(e),o=e._hass.user?.id,a=e._hass.connection,r=!1,s=()=>!r&&t.isConnected&&e._hass?.user?.id===o&&e._hass?.connection===a,d=new Map(e._plans.map(v=>[v.id,v])),h=i==="home"||!d.size,f=new Intl.DateTimeFormat(e._zh()?"zh-CN":"en",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),c=typeof IntersectionObserver>"u"?null:new IntersectionObserver(v=>{for(let y of v)y.isIntersecting&&(c.unobserve(y.target),u(y.target))},{root:t,rootMargin:"180px"}),u=async v=>{let y=d.get(v.closest(".tile")?.dataset.plan),$=JSON.stringify([o,y?.id,y&&Vi(y),y?.updatedAt]),S=()=>s()&&v.isConnected,R=async()=>{if(!y)return Be(e._zh());let{plan:E}=await e._hass.callWS({type:"house_control/plans/get",plan_id:y.id,target:"auto"});return E.metadata?.revision!==Vi(y)?null:E};try{let E=await Xo(e,$,R,S,L=>{v.innerHTML=ri(L)});if(!S())return;if(E){let L=new Image;L.alt="",L.src=E,v.replaceChildren(L)}else v.textContent=n("\u6682\u65E0\u7F29\u7565\u56FE","No preview")}catch{S()&&!v.childElementCount&&(v.textContent=n("\u6682\u65F6\u65E0\u6CD5\u9884\u89C8","Preview unavailable"))}},b=()=>{c?.disconnect();let v=ht(e),y=[...d.values()].sort((S,R)=>+(R.id===v)-+(S.id===v)||(Date.parse(R.updatedAt)||0)-(Date.parse(S.updatedAt)||0)),$=y.length;t.innerHTML=`<style>${Yn}</style><div class="hc-lib">
      <header class="hcl-line"><div class="hcl-brand">${we("menu",pe("menu"),"hcl-round",n("\u4E3B\u83DC\u5355","Main menu"))}${bl}Arvol Studio</div>
      ${h&&$?we("library",pe("prev")+n("\u6211\u7684\u6237\u578B","My plans"),"hcl-back"):we("boards",pe("dashboard")+n("\u4EEA\u8868\u677F","Dashboards"),"hcl-back")}</header>
      ${h?xl(n,$>0):`
        <div class="hcl-intro"><h1>${n("\u6211\u7684\u6237\u578B","My plans")}</h1>
          <small>${n(`${$} \u4E2A\u6237\u578B`,`${$} ${$===1?"plan":"plans"}`)}</small>
          ${we("home",pe("plus")+n("\u65B0\u5EFA\u6237\u578B","New plan"),"hcl-primary")}</div>
        <section class="hcl-grid">${y.map(S=>vl(S,n,v===S.id,f,Li(e,S).step)).join("")}</section>`}
    </div>`;for(let S of t.querySelectorAll(".art"))c?c.observe(S):u(S)},x=v=>{let y=v.target.closest("[data-do]");if(!y||!s()||e._libraryWriting)return;let $=y.dataset.do,S=y.closest(".tile")?.dataset.plan;if($==="boards"){let R=d.get(ht(e)),E=R?.hasPublished?R:[...d.values()].find(L=>L.hasPublished);E?e._flow("dashboard",E.id):e._openModal(`<div class="modal-head"><h2>${n("\u4EEA\u8868\u677F","Dashboards")}</h2>
        <button class="btn" data-modal-close aria-label="${n("\u5173\u95ED","Close")}">\u2715</button></div>
        <div class="modal-body">${n("\u53D1\u5E03\u6237\u578B\u540E\uFF0C\u5C31\u80FD\u9884\u89C8\u5361\u7247\u5E76\u628A\u5B83\u6DFB\u52A0\u5230\u4EEA\u8868\u677F\u3002","Publish your first plan to preview it here and add it to a dashboard.")}</div>
        <div class="modal-foot"><a class="btn" href="/lovelace">${n("\u6253\u5F00\u4EEA\u8868\u677F","Open dashboard")}</a>
        <button class="btn primary" data-modal-close>${n("\u8FD4\u56DE\u5DE5\u4F5C\u53F0","Back to Studio")}</button></div>`)}else $==="more"?wl(e,d.get(S),s,R=>{if(!Jo(e,R)){e._toast(n("\u6B64\u8BBE\u5907\u65E0\u6CD5\u4FDD\u5B58\u9ED8\u8BA4\u8BBE\u7F6E\u3002","Cannot save a default on this device."));return}b(),t.scrollTop=0,e._toast(R?n("\u5DF2\u8BBE\u7F6E\u6B64\u8BBE\u5907\u7684\u9ED8\u8BA4\u6237\u578B\u3002","Default set on this device."):n("\u5DF2\u53D6\u6D88\u9ED8\u8BA4\u6237\u578B\u3002","Default cleared."))}):e._flow($,S)};return t.classList.add("hc-library"),t.addEventListener("click",x),b(),()=>{r=!0,c?.disconnect(),t.removeEventListener("click",x),t.classList.remove("hc-library")}}var Qi="custom:ha-house-control",ia=/^[a-zA-Z0-9][\w.-]{0,63}$/,li=e=>Array.isArray(e)?e:[],ta=(e,t)=>JSON.stringify(e)===JSON.stringify(t),si=new WeakMap;async function Xi(e){let t=await e.callWS({type:"lovelace/dashboards/list"});if(!Array.isArray(t))throw Error("unavailable");let i=t.filter(o=>typeof o?.url_path=="string"&&/^[\w-]+$/.test(o.url_path)),n=e.panels?.lovelace;return n?.config?.mode==="storage"&&!i.some(o=>o.url_path==="lovelace")&&i.unshift({url_path:null,title:n.title||(at(St(e))?"\u6982\u89C8":"Overview"),mode:"storage"}),i}var di=(e,t)=>e.callWS({type:"lovelace/config",url_path:t.url_path}),na=async(e,t)=>{let i=await e.callWS({type:"house_control/plans/get",plan_id:t,target:"published"});if(i?.source!=="published"||i.plan?.id!==t)throw Error("unpublished");return i};function Zi(e,t,i){let n=String(t?.path||i),o=n==="."||n===".."?i:encodeURIComponent(n);return`/${e.url_path||"lovelace"}/${o}`}function Ji(e){return!e||typeof e!="object"||e.strategy||e.disabled||e.cards!=null&&!Array.isArray(e.cards)||e.sections!=null&&!Array.isArray(e.sections)?null:e.panel||e.type==="panel"?"panel":e.type==="sections"||!e.type&&e.sections?"sections":!e.type||["masonry","sidebar"].includes(e.type)?"cards":null}function en(e,t){let i=[];for(let[n,o]of li(e?.views).entries()){let a=(r,s)=>{if(!(!r||typeof r!="object")){if(r.type===Qi&&r.plan_id===t){let d=li(o?.sections).find(f=>f?.cards===s),h=Array.isArray(s)&&(s===o?.cards||d&&!d.strategy&&(!d.type||d.type==="grid"));i.push({index:n,card:r,parent:h&&Ji(o)&&!e.strategy?s:null});return}for(let d of Object.values(r))a(d,r)}};a(o)}return i}async function tn(e,t){if(!ia.test(t))return[];let n=(await Promise.all((await Xi(e)).filter(o=>o.mode==="storage").map(async o=>{try{let a=await di(e,o);return en(a,t).filter(r=>r.card.show_draft!==!0).map(({index:r})=>({url:Zi(o,a.views[r],r),title:o.title||o.url_path}))}catch{return[]}}))).flat();return n.length&&si.set(e.connection||e,{planId:t,url:n[0].url}),n}function oa({planId:e,viewMode:t,theme:i}){if(!e||!ia.test(e))throw Error("unpublished");return{type:Qi,plan_id:e,show_draft:!1,theme:i==="night"?"night":"natural",view_mode:t==="top"?"top":"isometric"}}function kl(e,t){let{action:i,planId:n,index:o}=t;if(!Array.isArray(e?.views)||e.strategy)throw Error("unsupported");let a=structuredClone(e),r=en(a,n),s=oa(t);if(i==="add"){if(r.length)throw Error("duplicate");o===0&&!a.views.length&&a.views.push({title:"Arvol",type:"sections"});let d=a.views[o],h=Ji(d);if(!h||h==="panel"&&d.cards?.length)throw Error("unsupported");if(h==="sections"){s.grid_options={columns:"full",rows:"auto"};let f=Number.isInteger(d.max_columns)?Math.max(1,Math.min(3,d.max_columns)):3,c=d.sections??=[],u=c.find(b=>b?.type==="grid"&&Array.isArray(b.cards)&&!b.cards.length&&(b.column_span==null||b.column_span===f)&&Object.keys(b).every(x=>["cards","type","column_span"].includes(x)));u?u.cards.push(s):c.push({type:"grid",column_span:f,cards:[s]})}else(d.cards??=[]).push(s)}else{let d=r[0];if(r.length!==1||d.index!==o||!d.parent)throw Error("ambiguous");if(i==="remove")d.parent.splice(d.parent.indexOf(d.card),1);else if(i==="update")Object.assign(d.card,s);else throw Error("unsupported")}return a}async function Sl(e,t,i,n,o=()=>!0){if(!e.user?.is_admin||t.mode!=="storage")throw Error("readonly");let a=kl(i,n);if(!(await Xi(e)).some(s=>s.url_path===t.url_path&&s.id===t.id&&s.mode==="storage")||(n.action!=="remove"&&await na(e,n.planId),!ta(await di(e,t),i)||!o()))throw Error("changed");if(await e.callWS({type:"lovelace/config/save",url_path:t.url_path,config:a}),!ta(await di(e,t),a))throw Error("unverified");return a}var $l=`
.modal-card:has(.hc-dash) {
  width:min(1130px,100%);max-height:min(92dvh,900px);min-width:0;
  container-type:inline-size;background:var(--surface);
}
.modal-card:has(.hc-dash) .modal-body {
  display:grid;grid-template-columns:minmax(220px,26%) minmax(0,1fr);align-items:start;
  gap:22px;overscroll-behavior:contain;
}
.hc-dash .dash-form {display:grid;gap:14px;min-width:0}
.hc-dash label {display:grid;gap:5px;font-size:13px;min-width:0}
.hc-dash select,.hc-dash textarea {
  width:100%;min-width:0;margin:0;color:var(--text);padding:9px;
  border-radius:11px;background:var(--panel);border:1px solid var(--border);font-size:14px;
}
.hc-dash select{min-height:42px;text-overflow:ellipsis}
.hc-dash p,.hc-dash details{font-size:13px;line-height:1.5;overflow-wrap:anywhere;margin:0;color:var(--muted)}
.hc-dash summary{cursor:pointer;padding:4px 0;color:var(--text)}
.hc-dash textarea {font:12px/1.5 ui-monospace,monospace;resize:vertical;margin-block:6px}
.hc-dash #dashMessage {color:var(--text)}
.hc-dash .dash-preview {min-width:0}
.hc-dash ha-house-control {display:block;min-width:0;margin-top:10px}
.modal-card:has(.hc-dash) .modal-foot {flex-wrap:wrap;padding:10px 16px;}
.modal-card:has(.hc-dash) .btn {min-height:40px;white-space:normal}
.modal-card:has(.hc-dash) #openDashboard {text-decoration:none}
@container (max-width: 895px) {
  .modal-card:has(.hc-dash) .modal-body{grid-template-columns:minmax(0,1fr);gap:14px;padding:12px}
  .hc-dash .dash-form {grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  .hc-dash .dash-wide {grid-column:1/-1}
  .hc-dash select{font-size:16px}
  .modal-card:has(.hc-dash) .modal-foot{padding:8px;gap:6px}
  .modal-card:has(.hc-dash) .btn{padding:6px 10px}
}`;function aa({host:e,planId:t,onChange:i}){let n=(M,g)=>e._tr(M,g),o=e._openModal(`
    <style>${$l}</style>
    <div class="modal-head">
      <h2>${n("\u4EEA\u8868\u677F\u5361\u7247","Dashboard card")}</h2>
      <button type="button" class="btn" data-modal-close aria-label="${n("\u5173\u95ED","Close")}">\u2715</button>
    </div>
    <div class="modal-body hc-dash">
      <div class="dash-form">
        <label>${n("\u4EEA\u8868\u677F","Dashboard")}<select id="boardTarget"></select></label>
        <label>${n("\u89C6\u56FE","View")}<select id="viewIndex"></select></label>
        <label class="dash-wide">${n("\u5DF2\u53D1\u5E03\u6237\u578B","Published plan")}<select id="planTarget"></select></label>
        <label>${n("\u521D\u59CB\u89C6\u89D2","Initial view")}<select id="viewTarget">
          <option value="isometric">${n("3D","3D")}</option><option value="top">${n("\u4FEF\u89C6","Top")}</option>
        </select></label>
        <label>${n("\u9ED8\u8BA4\u5916\u89C2","Appearance")}<select id="themeTarget">
          <option value="natural">${n("\u81EA\u7136","Natural")}</option><option value="night">${n("\u591C\u95F4","Night")}</option>
        </select></label>
        <p role="status" id="dashMessage" class="dash-wide"></p>
        <details class="dash-wide"><summary>${n("\u624B\u52A8\u6DFB\u52A0","Manual setup")}</summary>
          <p>${n("\u7F16\u8F91\u4EEA\u8868\u677F\u65F6\uFF0C\u9009\u62E9\u300C\u6DFB\u52A0\u5361\u7247\u300D\u91CC\u7684\u300C\u624B\u52A8\u300D\uFF0C\u518D\u7C98\u8D34\u4E0B\u9762\u7684 YAML\u3002","Add a manual card in dashboard edit mode and paste the YAML below.")}</p>
          <textarea id="dashYaml" readonly rows="6" aria-label="YAML"></textarea>
          <button type="button" class="btn" id="copyCard">${n("\u590D\u5236 YAML","Copy YAML")}</button>
        </details>
      </div>
      <div class="dash-preview">
        <p>${n("\u9884\u89C8\u7684\u662F\u5DF2\u53D1\u5E03\u7684\u6237\u578B\uFF0C\u4E0D\u4F1A\u5F00\u5173\u5BB6\u91CC\u7684\u706F\u3002","Previewing the published plan. Device controls are disabled.")}</p>
        <div id="dashCard"></div>
      </div>
    </div>
    <div class="modal-foot">
      <a class="btn" id="openDashboard" hidden>${n("\u6253\u5F00\u4EEA\u8868\u677F","Open dashboard")}</a>
      <button type="button" class="btn danger subtle" id="removeCard" hidden>${n("\u79FB\u9664\u5361\u7247","Remove card")}</button>
      <button type="button" class="btn" id="reloadDashboard" hidden>${n("\u91CD\u65B0\u8F7D\u5165","Reload")}</button>
      <button type="button" class="btn primary" id="saveCard" disabled>${n("\u6DFB\u52A0\u5361\u7247","Add card")}</button>
    </div>`);if(!o)return;let a=M=>o.querySelector("#"+M),r=a("boardTarget"),s=a("planTarget"),d=a("viewIndex"),h=a("themeTarget"),f=a("viewTarget"),c=a("dashCard"),u=a("saveCard"),b=a("removeCard"),x=a("openDashboard"),v=a("dashMessage"),y=a("reloadDashboard"),$=a("dashYaml"),S=[r,s,d,h,f],R=li(e._plans).filter(M=>M.hasPublished&&M.id!==t);s.add(new Option(e._plans?.find(M=>M.id===t)?.name||t,t));for(let M of R)s.add(new Option(M.publishedName||M.name||M.id,M.id));let E=[],L,O,z,q,G=0,K=()=>u.isConnected&&o.contains(u),H=M=>({action:M,index:Number(d.value),planId:s.value,theme:h.value,viewMode:f.value});function ne(){for(let M of S)M.disabled=!0;u.disabled=!0,b.hidden=x.hidden=y.hidden=!0}function F(){let M=oa(H());if($.value=`type: ${Qi}
plan_id: ${JSON.stringify(M.plan_id)}
show_draft: false
theme: ${M.theme}
view_mode: ${M.view_mode}`,c.replaceChildren(),!z)return;let g=document.createElement("ha-house-control");if(!g.setConfig){c.textContent=n("\u8BF7\u5237\u65B0\u9875\u9762\u4EE5\u52A0\u8F7D\u5361\u7247\u3002","Refresh to load the card.");return}let _=z;try{g.hass={language:St(e._hass),states:e._hass.states,callWS:async()=>_},g.setConfig(M),g.inert=!0,c.append(g)}catch{c.textContent=n("\u65E0\u6CD5\u9884\u89C8\uFF0C\u8BF7\u68C0\u67E5\u5361\u7247\u7248\u672C\u3002","Preview unavailable. Check the card version.")}}function N(){let M=en(O,s.value);q=M[0];let g=L?.mode==="storage"&&e._hass.user?.is_admin,_=li(O?.views);d.replaceChildren(),_.forEach((C,P)=>{let B=new Option(C?.title||C?.path||n("\u89C6\u56FE ","View ")+(P+1),P),W=Ji(C);B.disabled=!W||W==="panel"&&C.cards?.length>0,d.add(B)}),!_.length&&Array.isArray(O?.views)&&d.add(new Option(n("\u65B0\u5EFA\u9996\u4E2A\u89C6\u56FE","Create first view"),"0")),d.selectedIndex=q?.index??[...d.options].findIndex(C=>!C.disabled),d.disabled=!!q||!g||d.selectedIndex<0,L&&(q||!g||!_.length)&&(x.hidden=!1,x.href=Zi(L,_[q?.index??0],q?.index??0)),f.value=q?.card.view_mode==="top"?"top":"isometric",h.value=(q?.card.theme||z?.plan.theme)==="night"?"night":"natural",u.textContent=q?n("\u4FDD\u5B58\u66F4\u6539","Save changes"):n("\u6DFB\u52A0\u5361\u7247","Add card"),z?g?!Array.isArray(O?.views)||O.strategy||d.selectedIndex<0?v.textContent=n("\u6CA1\u6709\u53EF\u7F16\u8F91\u7684\u89C6\u56FE\u3002\u8BF7\u5148\u65B0\u5EFA\u89C6\u56FE\uFF0C\u6216\u6362\u4E00\u4E2A\u4EEA\u8868\u677F\u3002","Choose a dashboard with editable views, or create a view in HA."):q&&(M.length>1||!q.parent)?v.textContent=n("\u5361\u7247\u5D4C\u5728\u5176\u4ED6\u5361\u7247\u91CC\uFF0C\u6216\u540C\u4E00\u6237\u578B\u6709\u591A\u5F20\u5361\u7247\u3002\u8BF7\u5230\u4EEA\u8868\u677F\u91CC\u7F16\u8F91\u3002","Nested or multiple matches. Edit them in the dashboard."):(v.textContent=q?.card.show_draft===!0?n("\u8FD9\u5F20\u5361\u7247\u4F18\u5148\u663E\u793A\u8349\u7A3F\u3002\u4FDD\u5B58\u540E\u53EA\u663E\u793A\u5DF2\u53D1\u5E03\u7684\u7248\u672C\u3002","Saving switches this card from draft preview to published only."):q?n("\u8FD9\u4E2A\u4EEA\u8868\u677F\u5DF2\u6709\u8BE5\u6237\u578B\u7684\u5361\u7247\uFF0C\u53EF\u4EE5\u8C03\u6574\u89C6\u89D2\u548C\u5916\u89C2\u3002","Already added. Adjust its display settings."):n("\u4EE5\u540E\u6BCF\u6B21\u53D1\u5E03\u6237\u578B\uFF0C\u5361\u7247\u90FD\u4F1A\u81EA\u52A8\u66F4\u65B0\u3002","The card follows future publications."),u.disabled=!1,b.hidden=!q):v.textContent=n("\u65E0\u6CD5\u76F4\u63A5\u4FEE\u6539\u8FD9\u4E2A\u4EEA\u8868\u677F\u3002\u8BF7\u6362\u4E00\u4E2A\uFF0C\u6216\u624B\u52A8\u6DFB\u52A0\u5361\u7247\u3002","Select an editable storage dashboard or use manual setup."):v.textContent=n("\u8BF7\u5148\u53D1\u5E03\u6237\u578B\uFF0C\u518D\u6DFB\u52A0\u5361\u7247\u3002","Publish the plan before adding a card."),F()}async function w(M=!1){let g=++G;ne(),z=O=null,c.replaceChildren(),v.textContent=n("\u6B63\u5728\u8BFB\u53D6\u4EEA\u8868\u677F\u2026","Loading dashboards\u2026");let _=si.get(e._hass.connection||e._hass);if(!r.options.length&&_?.planId!==t){if(await tn(e._hass,t).catch(()=>[]),!K()||g!==G)return;_=si.get(e._hass.connection||e._hass)}let C=r.options.length?r.value:_?.planId===t?_.url.split("/")[1]:void 0;if(M){if(E=await Xi(e._hass).catch(()=>[]),!K()||g!==G)return;E.sort((Y,U)=>+(U.mode==="storage")-+(Y.mode==="storage")),r.replaceChildren(...E.map(Y=>new Option(Y.title||Y.url_path,Y.url_path||"")));let W=E.find(Y=>(Y.url_path??"")===C||!Y.url_path&&C==="lovelace");W&&(r.value=W.url_path||"")}L=E[r.selectedIndex];let[P,B]=await Promise.all([L?.mode==="storage"?di(e._hass,L).catch(()=>null):null,na(e._hass,s.value).catch(()=>null)]);if(!(!K()||g!==G)){O=P,z=B,z&&(s.selectedOptions[0].text=z.plan.name||s.value);for(let W of S)W.disabled=!1;y.hidden=!!(P&&z),N()}}async function A(M){if(!K()||u.disabled)return;let g=H(M),_=r.selectedOptions[0].text;if(!(M==="remove"&&!window.confirm(n(`\u4ECE\u300C${_}\u300D\u79FB\u9664\u8FD9\u5F20\u5361\u7247\uFF1F\u6237\u578B\u4F1A\u4FDD\u7559\u3002`,`Remove this card from ${_}? The plan will be kept.`)))){ne(),v.textContent=n("\u6B63\u5728\u4FDD\u5B58\u2026","Saving\u2026");try{await Sl(e._hass,L,O,g,K)}catch(C){if(!K())return;y.hidden=!1,v.textContent=C.message==="changed"?n("\u4EEA\u8868\u677F\u5DF2\u5728\u522B\u5904\u66F4\u65B0\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\u540E\u518D\u7F16\u8F91\u3002","Dashboard changed. Reload before editing."):n("\u65E0\u6CD5\u786E\u8BA4\u662F\u5426\u5DF2\u4FDD\u5B58\u3002\u8BF7\u5148\u67E5\u770B\u4EEA\u8868\u677F\uFF0C\u518D\u91CD\u65B0\u8F7D\u5165\u3002","Could not confirm the save. Check the dashboard and reload.");return}K()&&(v.textContent=M==="remove"?n("\u5361\u7247\u5DF2\u79FB\u9664\uFF0C\u6237\u578B\u5DF2\u4FDD\u7559\u3002","Card removed. Plan kept."):n("\u5DF2\u4FDD\u5B58\u3002\u6253\u5F00\u4EEA\u8868\u677F\u5373\u53EF\u67E5\u770B\u3002","Saved. Open the dashboard to view it."),x.href=Zi(L,O.views[g.index],g.index),x.hidden=y.hidden=!1,u.hidden=!0),si.delete(e._hass.connection||e._hass),K()&&i?.()}}return r.onchange=s.onchange=()=>w(),h.onchange=f.onchange=F,b.onclick=()=>A("remove"),u.onclick=()=>A(q?"update":"add"),y.onclick=()=>{u.hidden=!1,w(!0)},a("copyCard").onclick=async()=>{let M=await e._copyText($.value,$);v.textContent=M?n("\u5DF2\u590D\u5236\u5361\u7247\u914D\u7F6E","Configuration copied"):n("\u8BF7\u624B\u52A8\u590D\u5236\u914D\u7F6E\u3002","Copy the configuration manually.")},w(!0)}var ra=`.pg-wrap{max-width:1230px;margin:auto;padding:24px 4.5% 38px;color:#232624;font:15px/1.5 -apple-system,BlinkMacSystemFont,system-ui,sans-serif}
.pg-wrap :is(h1,h2,h3,ol,p){margin:0}
.pg-wrap h1{font-size:clamp(24px,3cqw,32px);letter-spacing:-.8px}
.pg-wrap h2{font-size:23px;overflow-wrap:anywhere}
.pg-wrap h3{font-size:17px;font-weight:590}
.pg-wrap small,.pg-wrap p{color:#646966;font-size:13px;overflow-wrap:anywhere}
.pg-wrap button,.pg-wrap select{font:inherit;color:inherit;background:none;border:0;padding:7px 11px;min-height:42px;cursor:pointer;font-size:14px;border-radius:22px}
.pg-wrap :disabled{opacity:.45;cursor:default}
.pg-wrap select{max-width:48%;background:white}
.pg-wrap .pg-primary{background:#242624;color:white;padding:11px 20px;font-weight:560}
.pg-wrap .pg-link{text-decoration:underline;text-underline-offset:4px;font-size:13px}
.pg-line,.pg-actions,.pg-tabs{display:flex;align-items:center;justify-content:space-between;gap:10px}
.pg-header{margin-bottom:22px;font-size:19px;letter-spacing:-.65px}
.pg-layout{display:grid;grid-template-columns:minmax(0,1.23fr) minmax(315px,1fr);gap:6%;align-items:center}
.pg-review{grid-template-columns:minmax(0,1.65fr) minmax(300px,1fr);gap:4%}
.pg-scene{border-radius:21px;overflow:hidden;background:#ebecea}
.pg-scene>.pg-line{padding:14px 17px 0}
.pg-scene .pg-line:empty{display:none}
.pg-scene .pg-caption{padding:18px 22px;background:#f3f4f1}
.pg-wrap .pg-pill{background:white;white-space:nowrap;padding:7px 16px}
.pg-canvas{position:relative;height:clamp(260px,33cqw,445px);display:grid;place-items:center}
.pg-canvas canvas{width:100%;height:100%;position:absolute;inset:0;touch-action:none;cursor:grab}
.pg-tabs{gap:1px;background:#dbdeda;padding:3px;border-radius:12px}
.pg-tabs button{min-height:36px;border-radius:10px}
.pg-tabs [aria-pressed=true]{background:white;box-shadow:0 1px 4px #0002}
.pg-review .pg-line:last-child{padding:0 16px 12px}
.pg-zoom{display:flex;flex:none;white-space:nowrap}
.pg-zoom button{min-width:38px}
.pg-review .pg-line:last-child small{overflow-wrap:normal}
.pg-review select{min-width:0}
@container(max-width:360px){
 .pg-review .pg-line:last-child{padding-inline:10px;gap:4px}
 .pg-review .pg-line:last-child small{font-size:12px}
 .pg-zoom button{padding-inline:6px}
 .pg-tabs{flex:none}
 .pg-review .pg-tabs button{padding-inline:5px;font-size:12px}
}
.pg-summary h3,.pg-summary details{margin-top:17px}
.pg-summary p{margin-top:6px;font-size:14px}
.pg-actions{margin-top:13px;justify-content:start;flex-wrap:wrap}
.pg-steps ol{list-style:none;padding:0;margin-top:18px}
.pg-steps li{position:relative;display:flex;align-items:flex-start;gap:15px;padding:0 0 22px}
.pg-steps li>div{flex:1;min-width:0;padding-top:2px}
.pg-steps li:last-child{padding-bottom:0}
.pg-steps li:not(:last-child):after{content:"";width:1px;position:absolute;left:15px;top:35px;bottom:4px;background:#d6d9d6}
.pg-steps li>span{width:31px;height:31px;display:grid;place-items:center;flex-shrink:0;font-size:14px;font-weight:600;border:1px solid #cfd2cf;color:#686e6b;border-radius:50%}
.pg-steps .pg-done>span{background:#303431;color:white;border:none}
.pg-steps .pg-now>span{background:#f65423;color:white;border:none;box-shadow:0 0 0 4px #ff572415}
.pg-wrap button:hover{box-shadow:0 0 0 2px #80808044}
@container(max-width:740px){
 .pg-layout{display:flex;flex-direction:column;align-items:stretch;gap:20px}
 .pg-wrap{padding-top:12px}.pg-header{margin-bottom:12px;font-size:16px}
 .pg-canvas{height:clamp(174px,54cqw,300px)}
 .pg-scene>.pg-line{padding:9px 11px 0}.pg-scene .pg-caption{padding:10px 14px}
 .pg-wrap h2{font-size:18px}.pg-wrap h3{font-size:16px}
 .pg-steps li{padding-bottom:16px;gap:10px}
 .pg-tabs button{padding-inline:7px;font-size:13px}
 .pg-header button,.pg-scene button{font-size:13px}
}
`;var Ye=e=>String(e??"").replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`);function sa(e,t,i){let n=e._tr.bind(e),o=e._activePlanId,a=e._serverRevision,r=e._controller.plan,{valid:s,stats:d,warnings:h,errors:f}=e._controller.validation,{step:c,reviewed:u,skipped:b,count:x,linked:v}=Un(e),y=d?.rooms??0,$=d?.openings??0,S=[`${r.metadata?.estimatedDimensions?n("\u7EA6 ","\u2248 "):""}${d?.totalAreaM2??"\u2013"} m\xB2`,n(`${y} \u4E2A\u7A7A\u95F4`,`${y} ${y===1?"space":"spaces"}`)];i&&S.push(n(`\u95E8\u7A97\u53CA\u6D1E\u53E3 ${$} \u5904`,`${$} ${$===1?"opening":"openings"}`));let R=S.map(F=>`<span>${Ye(F)}</span>`).join(" "),E=(F,N,w="",A="")=>`<button type="button" class="${w}" data-step="${F}"${A?` aria-label="${Ye(A)}"`:""}>${Ye(N)}</button>`,L=r.floors.length>1?`<select aria-label="${n("\u697C\u5C42","Floor")}">${r.floors.map(F=>`<option value="${Ye(F.id)}">${Ye(F.name||F.id)}</option>`).join("")}</select>`:"",O=Ye(r.name||o);t.innerHTML=`<style>${ra}</style><div class="pg-wrap">
    <div class="pg-line pg-header"><b>Arvol Studio</b>${i?E("guide",n("\u2039 \u914D\u7F6E\u8FDB\u5EA6","\u2039 Setup")):E("library",n("\u2039 \u6211\u7684\u6237\u578B","\u2039 My plans"))}</div>
    <div class="pg-layout ${i?"pg-review":""}"><div class="pg-scene">
      <div class="pg-line">${i?`<div class="pg-tabs">${E("iso","3D")}${E("top",n("\u4FEF\u89C6","Top"))}</div><div class="pg-tabs">${E("natural",n("\u81EA\u7136","Natural"))}${E("white",n("\u767D\u6A21","White model"))}</div>`:E("control",n("\u6253\u5F00 3D","Open 3D"),"pg-pill")}</div>
      <div class="pg-canvas"><canvas aria-label="${n("3D \u6237\u578B","3D floor plan")}"></canvas></div>
      <div class="pg-line">${L||(i?`<small>${n("\u62D6\u52A8\u65CB\u8F6C\uFF0C\u53CC\u6307\u7F29\u653E","Drag to rotate. Pinch to zoom.")}</small>`:"")}
      ${i?`<div class="pg-zoom">${E("out","\u2212","",n("\u7F29\u5C0F","Zoom out"))}${E("in","+","",n("\u653E\u5927","Zoom in"))}${E("reset",n("\u91CD\u7F6E","Reset"))}</div>`:""}</div>
      ${i?"":`<div class="pg-line pg-caption"><div><h2>${O}</h2><small class="hc-facts">${R}</small></div>${E("edit",n("\u7F16\u8F91","Edit"),"pg-pill")}</div>`}
    </div>
    ${i?`<div class="pg-summary"><small>${O}</small><h1>${n("\u548C\u539F\u56FE\u4E00\u81F4\u5417\uFF1F","Does the layout match?")}</h1>
      <p class="hc-facts">${R}</p>
      <h3>${n("\u5148\u770B\u5E73\u9762\u5E03\u5C40","Check the layout")}</h3><p>${n("\u5207\u5230\u4FEF\u89C6\u56FE\uFF0C\u6838\u5BF9\u623F\u95F4\u5E03\u5C40\u3001\u95E8\u7A97\u4F4D\u7F6E\u548C\u671D\u5411\u3002\u4E5F\u53EF\u4EE5\u5728\u7F16\u8F91\u5668\u91CC\u53E0\u52A0\u539F\u56FE\u3002","Use the top view to check rooms, doors, windows and orientation. In the editor, choose Overlay to compare with your drawing.")}</p>
      <h3>${n("\u518D\u770B\u6BD4\u4F8B","Check proportions")}</h3><p>${n("\u8F6C\u52A8\u6A21\u578B\uFF0C\u770B\u770B\u9694\u5899\u7684\u4F4D\u7F6E\u548C\u5BB6\u5177\u4E4B\u95F4\u7684\u8DDD\u79BB\u662F\u5426\u5408\u9002\u3002\u767D\u6A21\u53EA\u7528\u4E8E\u9884\u89C8\u3002","Rotate the model to check the walls and the space between furniture. White model only affects this preview.")}</p>
      ${f.length||h.length?`<details><summary>${f.length} ${n("\u9879\u9519\u8BEF\uFF0C",f.length===1?"error, ":"errors, ")}${h.length} ${n("\u9879\u63D0\u9192",h.length===1?"warning":"warnings")}</summary>
      ${[...f,...h].map(F=>`<p>${Ye(F.message)}</p>`).join("")}</details>`:""}
      <div class="pg-actions">${E("edit",n("\u7F16\u8F91\u6237\u578B","Edit"))}${s?E("confirm",n("\u6838\u5BF9\u5B8C\u6210","Finish review"),"pg-primary"):""}</div></div>`:'<div class="pg-steps"></div>'}
    </div></div>`;let z=F=>t.querySelector(F),q,G=!1,K=()=>!G&&e._controller.plan===r&&e._serverRevision===a&&e._activePlanId===o;function H(F=[]){let N=c===5&&F.length>0,w=[[n("\u521B\u5EFA\u6237\u578B","Create a plan"),n("\u5DF2\u4FDD\u5B58\u5230 Home Assistant","Saved to Home Assistant")],[n("\u6838\u5BF9\u6A21\u578B","Review model"),u?n("\u5DF2\u6838\u5BF9","Reviewed"):n("\u5BF9\u7167\u5E73\u9762\u56FE\u68C0\u67E5\u5E03\u5C40\u3001\u95E8\u7A97\u548C\u5BB6\u5177","Check the layout, doors, windows and furniture"),E("review",u?n("\u91CD\u65B0\u67E5\u770B","Review"):n("\u5F00\u59CB\u6838\u5BF9","Start review"),u?"pg-link":"pg-primary")],[n("\u914D\u7F6E\u706F\u5149\uFF08\u53EF\u9009\uFF09","Connect lights (optional)"),b?n("\u5DF2\u8DF3\u8FC7","Skipped"):v?n(`\u5DF2\u7ED1\u5B9A ${v}/${x} \u4E2A\u706F\u4F4D`,`${v} of ${x} linked`):n(`${x} \u4E2A\u706F\u4F4D\uFF0C\u53EF\u7A0D\u540E\u914D\u7F6E`,`${x} ${x===1?"light":"lights"} in this plan`),c>=3?E("lights",x?c===3?n("\u7ED1\u5B9A\u706F\u5149","Link lights"):n("\u8C03\u6574","Edit"):n("\u6DFB\u52A0\u706F\u4F4D","Add lights"),c===3?"pg-primary":"pg-link")+(c===3?E("skip",n("\u7A0D\u540E\u518D\u8BF4","Skip for now")):""):""],[n("\u53D1\u5E03\u6237\u578B","Publish plan"),e._hasDraft?n("\u4F7F\u7528\u8FD9\u4E2A\u6237\u578B\u7684\u5361\u7247\u4E5F\u4F1A\u66F4\u65B0","Updates cards using this plan"):n("\u5DF2\u53D1\u5E03","Published"),c===4?E("publish",n("\u53D1\u5E03\u6237\u578B","Publish"),"pg-primary"):""],[n("\u6DFB\u52A0\u5230\u4EEA\u8868\u677F","Add to dashboard"),F.length?e._hasDraft?n("\u5361\u7247\u4ECD\u663E\u793A\u4E0A\u6B21\u53D1\u5E03\u7684\u7248\u672C","Cards still show the last published version"):F.map(A=>A.title).join(n("\u3001",", ")):c===5?n("\u9009\u62E9\u4EEA\u8868\u677F\uFF0C\u9884\u89C8\u5E76\u4FDD\u5B58\u5361\u7247","Choose a dashboard and preview the card"):n("\u53D1\u5E03\u540E\u5373\u53EF\u6DFB\u52A0","Available after publishing"),c===5||F.length?E("dashboard",F.length?n("\u7BA1\u7406\u5361\u7247","Manage cards"):n("\u6DFB\u52A0\u5230\u4EEA\u8868\u677F","Add to dashboard"),c===5?"pg-primary":"pg-link"):""]];z(".pg-steps").innerHTML=`<div class="pg-line"><h1>${n("\u914D\u7F6E\u8FDB\u5EA6","Setup")}</h1><small>${N?n("\u914D\u7F6E\u5DF2\u5B8C\u6210","Complete"):n(`\u7B2C ${c} \u6B65\uFF0C\u5171 5 \u6B65`,`Step ${c} of 5`)}</small></div>
      <ol>${w.map(([A,M,g],_)=>{let C=_+1<c||N,P=_+1===c;return`<li class="${C?"pg-done":P?"pg-now":""}" ${P&&!N?'aria-current="step"':""}>
          <span>${_===2&&b?"\u2013":C?"\u2713":_+1}</span><div><h3>${A}</h3><p>${Ye(M)}</p>${P&&g?`<div class="pg-actions">${g}</div>`:""}</div>${!P&&g?g:""}</li>`}).join("")}</ol>`}i||(H(),e._hasPublished&&tn(e._hass,o).then(F=>{K()&&H(F)}).catch(()=>{}));try{q=je(z("canvas"),r,{theme:"natural",viewMode:"isometric",onProject(){}}),z("select")&&(z("select").onchange=F=>q.setFloor(F.target.value))}catch{z(".pg-canvas").textContent=n("\u65E0\u6CD5\u663E\u793A\u6A21\u578B\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u662F\u5426\u652F\u6301 WebGL 2\uFF0C\u6216\u5728\u7F16\u8F91\u5668\u4E2D\u68C0\u67E5\u6237\u578B\u3002","WebGL 2 is unavailable. Open the editor to check your plan."),t.querySelectorAll(".pg-scene button:not(.pg-pill),[data-step=confirm]").forEach(F=>F.disabled=!0)}let ne=(F,N)=>{i&&(z(`[data-step=${F}]`).setAttribute("aria-pressed","true"),z(`[data-step=${N}]`).setAttribute("aria-pressed","false"))};return ne("iso","top"),ne("natural","white"),t.onclick=F=>{let N=F.target.closest("[data-step]")?.dataset.step;if(N){if(!K()){e._flow("guide",o);return}if(N==="confirm"||N==="skip"){if(!s||e._pendingDraft||e._loadError)return;Hn(e,N==="skip"),e._flow("guide",o)}else N==="white"||N==="natural"?(q.setTheme(N==="white"?"architectural":"natural"),ne(N,N==="white"?"natural":"white")):N==="top"||N==="iso"?(q.setViewMode(N==="top"?"top":"isometric"),ne(N,N==="top"?"iso":"top")):N==="out"||N==="in"?q.zoomBy(N==="in"?1.25:.8):N==="reset"?q.resetView():e._flow(N,o)}},()=>{G=!0,t.onclick=null,q&&(q.dispose(),z("canvas")?.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext())}}function la(e,t,i,n){let o=e.getContext("2d");if(!o)throw new Error("Canvas 2D unavailable");let a=(g,_,C)=>Math.max(_,Math.min(C,g)),r=new Map,s=new Map,d=new AbortController,h=!1,f=Ei(t),c=f.floors.find(g=>g.id===n)??f.floors[0],u=null,b,x,v,y,$,S=0,R=0,E=1,L=(g,_,C)=>({x:.5+(g-y)*v/b,y:.5+(C-$)*v/x}),O=(g,_)=>[y+(g-.5)*b/v,$+(_-.5)*x/v],z=(g,_,C,P)=>{o.beginPath(),o.moveTo(...g),o.lineTo(..._),o.strokeStyle=C,o.lineWidth=Math.max(.75/v,P),o.stroke()};function q(g){let _=kt[g.floorMaterial]?.pattern,C=_==="planks";o.save(),o.beginPath();for(let ee of g.polygon)o.lineTo(...ee);o.closePath(),o.fillStyle=g.floorMaterial==="walnut"?"#dbc5ad":_==="tiles"?"#e3e2dc":"#ede9df",o.fill(),o.clip();let{minX:P,maxX:B,minZ:W,maxZ:Y}=g.bounds,U=C?.19:.72;if(!C&&_!=="tiles"||U*v<3||Math.max(B-P,Y-W)/U>1024){o.restore();return}let T=C?"#88633b21":"#736e631a",te=Math.floor(W/U)*U;for(let ee=0;ee<1025&&te+ee*U<Y;ee++){let oe=te+ee*U;if(z([P,oe],[B,oe],T,.008),C)for(let me=ee%3*.58;me<B-P;me+=1.74)z([P+me,oe],[P+me,oe+U],T,.008)}if(!C){let ee=Math.ceil(P/U)*U;for(let oe=0;oe<B-ee;oe+=U)z([ee+oe,W],[ee+oe,Y],T,.008)}o.restore()}function G(g){let{width:_,depth:C}=g.dimensions,P=g.type||"";o.save(),o.translate(...g.position),o.rotate(-g.rotation*Math.PI/180),o.translate(-_/2,-C/2);let B=(U,T,te,ee,oe,me=.03)=>{o.beginPath(),o.roundRect?o.roundRect(U,T,te,ee,me):o.rect(U,T,te,ee),o.fillStyle=oe,o.fill(),o.strokeStyle="#594c413f",o.lineWidth=Math.max(.012,.7/v),o.stroke()},W="#faf8f2",Y="#c1b9b0";if(P==="rug")B(0,0,_,C,"#b4aca19c");else if(P.endsWith("_bed")){B(0,0,_,C,W,.08);for(let U of[.06,.53])B(_*U,.09,_*.41,C*.19,W,.07);B(0,C*.32,_,C*.68,"#e7ded2",.06),z([0,C*.41],[_,C*.41],"#aaa095",.015)}else if(P==="sofa"){B(0,0,_,C,Y,.12);for(let U of[.08,.505])B(_*U,C*.25,_*.415,C*.7,"#dfd7cd",.09)}else if(P==="toilet"||P==="coffee_table")B(0,0,_,C,W,.4);else if(P==="tv"||P==="stove")B(0,0,_,C,"#514f4b");else if(P==="sink"||P==="vanity")B(0,0,_,C,W),B(.07,.07,_-.14,C-.14,"#cccfcc",.05);else if(P==="shower")B(0,0,_,C,"#d0dddc");else{B(0,0,_,C,P==="desk"?"#b39779":"#f1ede5",P.endsWith("chair")?.1:.02);let U=Math.min(32,Math.ceil(_/.8));if(P!=="desk")for(let T=1;T<U;T++)z([_*T/U,0],[_*T/U,C],"#8c7e6e70",.012)}o.restore()}function K(g){if(!g.from||!g.to)return;let _=c.walls.find(Y=>Y.id===g.wallId),C=g.to[0]-g.from[0],P=g.to[1]-g.from[1],B=Math.hypot(C,P);o.save(),o.translate(...g.from),o.rotate(Math.atan2(P,C)),o.lineCap="butt";let W=g.kind==="window"||g.subtype?.includes("sliding");if(z([0,0],[B,0],W?"#e4eeef":"#efeae2",(_?.thickness||.14)+.018),W){for(let Y of[-.035,.035])z([0,Y],[B,Y],"#7f918f",.018);z([B/2,-.05],[B/2,.05],"#696e69",.04)}else if(g.kind==="door"&&g.swing!=="none"&&g.subtype!=="pocket"){g.swing?.endsWith("right")&&(o.translate(B,0),o.scale(-1,1)),o.scale(1,g.swing?.startsWith("out")?-1:1);let Y=["double","french"].includes(g.subtype)?2:1,U=B/Y;for(let T=0;T<Y;T++)T&&(o.translate(B,0),o.scale(-1,1)),o.beginPath(),o.arc(0,0,U,0,Math.PI/2),o.strokeStyle="#968d7e",o.lineWidth=Math.max(.012,.8/v),o.stroke(),z([0,0],[0,U],"#756859",.038)}o.restore()}function H(){if(d.signal.aborted||!b||!x)return;if(o.resetTransform(),o.clearRect(0,0,e.width,e.height),!c)return i([],0);let g=c.rooms.find(B=>B.id===u),_=g?.bounds||c.bounds,C=g?.85:.5;v=Math.min(b/(_.width+C*2),x/(_.depth+C*2))/E,y=(_.minX+_.maxX)/2+S,$=(_.minZ+_.maxZ)/2+R,o.scale(e.width/b,e.height/x),o.translate(b/2,x/2),o.scale(v,v),o.translate(-y,-$);for(let B of c.rooms)q(B);for(let B of[!0,!1])for(let W of c.furniture)W.type==="rug"===B&&G(W);o.lineCap="square";for(let B of c.walls)B.kind!=="open"&&z(B.start,B.end,B.kind==="railing"?"#9c9b94":"#635e56",B.thickness);for(let B of c.openings)K(B);let P=[];for(let B of c.deviceAnchors){if(B.kind!=="light")continue;let[W,Y]=B.position,U=L(W,0,Y),T=s.get(B.id);if(T&&(o.save(),o.globalAlpha=.1+T*.18,o.beginPath(),o.arc(W,Y,.45,0,2*Math.PI),o.fillStyle="#ffb24e",o.fill(),o.restore()),B.subtype==="strip"){let te=c.rooms.find(me=>me.id===B.roomId)?.polygon,ee=-B.rotation*Math.PI/180,oe=(B.length??Qt(B,te))/2;o.save(),o.translate(W,Y),o.rotate(ee),o.lineCap="round",z([-oe,0],[oe,0],"#817464",.085),z([-oe,0],[oe,0],T?"#ffbd5b":"#fff9ed",.046),o.restore()}U.x>=0&&U.x<=1&&U.y>=0&&U.y<=1&&P.push({id:B.id,...U})}i(P,0)}function ne(){for(let g of r.keys())e.hasPointerCapture?.(g)&&e.releasePointerCapture(g);r.clear()}function F(){if(d.signal.aborted)return;let g=e.getBoundingClientRect();if((b!==g.width||x!==g.height)&&ne(),b=g.width,x=g.height,!b||!x)return;let _=Math.min(globalThis.devicePixelRatio||1,3,4096/Math.max(b,x)),C=Math.max(1,Math.round(b*_)),P=Math.max(1,Math.round(x*_));C!==e.width&&(e.width=C),P!==e.height&&(e.height=P),H()}function N(){let[g,_=g]=r.values(),C=e.getBoundingClientRect();return{u:((g.clientX+_.clientX)/2-C.left)/b,v:((g.clientY+_.clientY)/2-C.top)/x,distance:Math.max(1,Math.hypot(g.clientX-_.clientX,g.clientY-_.clientY))}}function w(g,_){if(!b||!x||!v)return;let C=a(E*g.distance/_.distance,.35,2.2),P=C/E;S+=(g.u-.5-(_.u-.5)*P)*b/v,R+=(g.v-.5-(_.v-.5)*P)*x/v,E=C,H()}e.style.touchAction="none";let A=(g,_)=>e.addEventListener(g,_,{passive:!1,signal:d.signal});A("pointerdown",g=>{!b||!x||g.button||r.size>=2||(e.setPointerCapture?.(g.pointerId),r.set(g.pointerId,g))}),A("pointermove",g=>{if(!r.has(g.pointerId))return;let _=N();r.set(g.pointerId,g),w(_,N())});for(let g of["pointerup","pointercancel","lostpointercapture"])A(g,_=>r.delete(_.pointerId));A("wheel",g=>{g.preventDefault();let _=e.getBoundingClientRect(),C=(g.clientX-_.left)/b,P=(g.clientY-_.top)/x;w({u:C,v:P,distance:Math.exp(g.deltaY*.0015)},{u:C,v:P,distance:1})});function M(g){ne(),u=g,S=R=0,E=1,H()}return F(),{flat:!0,resize:F,focusRoom:M,project:L,unproject:O,get floorId(){return c?.id},setPlan(g,{keepCamera:_=g.id===f.id}={}){ne(),f=Ei(g);let C=f.floors.find(P=>P.id===c?.id);_&&C?(c=C,H()):(s.clear(),c=f.floors[0],M(null))},setLightState(g,_){if(d.signal.aborted)return;let C=_?.on?a(Number.isFinite(_.brightness)?_.brightness:.8,.05,1):0;C!==(s.get(g)||0)&&(C?s.set(g,C):s.delete(g),h||(h=!0,queueMicrotask(()=>{h=!1,H()})))},setFloor(g){let _=f.floors.find(C=>C.id===g);!_||c===_||(c=_,M(null))},zoomBy(g){!Number.isFinite(g)||g<=0||(E=a(E/g,.35,2.2),H())},setCamera({zoom:g}={}){Number.isFinite(g)&&(E=a(g,.35,2.2)),H()},setViewMode(){M(u)},resetView(){M(null)},dispose(){d.abort(),ne()}}}var nn={down:"m6 9 6 6 6-6",cube:"m12 2 9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5M12 12v10",top:"M3 13V3h18v18H3v-4M3 11h10m0-8v5m0 3v4m0 6v-2",plus:"M12 5v14M5 12h14",minus:"M5 12h14",fit:"M3 9V4a1 1 0 0 1 1-1h5m6 0h5a1 1 0 0 1 1 1v5m0 6v5a1 1 0 0 1-1 1h-5M9 21H4a1 1 0 0 1-1-1v-5M9 12h6m-3-3v6",more:"M5 12h.1M12 12h.1M19 12h.1",undo:"m8 4-5 5 5 5M3 9h11a6 6 0 0 1 0 12h-2",redo:"m16 4 5 5-5 5M21 9H10a6 6 0 0 0 0 12h2",next:"m9 5 7 7-7 7",back:"m15 5-7 7 7 7",arrow:"M4 12h16m-6-6 6 6-6 6",check:"m4 12 5 5L20 6",close:"M6 6l12 12M18 6 6 18",link:"m10 13 4-4m-3-3 2-2a5 5 0 0 1 7 7l-3 3m-4 4-2 2a5 5 0 0 1-7-7l3-3M9 15l6-6",scan:"M3 9V5q0-2 2-2h4m6 0h4q2 0 2 2v4m0 6v4q0 2-2 2h-4M9 21H5q-2 0-2-2v-4M8.5 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0",edit:"m4 16 12-12q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zM14 6l4 4",list:"M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1",sliders:"M4 7h8m5 0h3M4 17h3m5 0h8M12 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M7 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0",spots:"M3 5h18M6 5v4q0 2 6 2t6-2V5M9 14l-2 5m5-5v6m3-6 2 5",strip:"M4 8h16a1 1 0 0 1 1 1v5H3V9a1 1 0 0 1 1-1ZM6 11h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M6 17v1m6-1v1m6-1v1",floor:"M8 3h8l3 8H5ZM12 11v10M8 21h8M16 11v4",pendant:"M12 2v6M4 15a8 7 0 0 1 16 0ZM9 17a3 3 0 0 0 6 0",ceiling:"M3 8h18M5 8v2a7 5 0 0 0 14 0V8M7 17l-1 2m6-1v2m5-3 1 2",search:"M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 1 0 0-15ZM16 16l5 5",trash:"M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15m-9 4v7m4-7v7",warn:"m10.4 4-8 14q-1 2 1.7 2h15.8q2.7 0 1.7-2l-8-14q-1.6-2.8-3.2 0ZM12 9v4m0 3v.2",offline:"M3 3l18 18M3 9a15 15 0 0 1 3-2m4-1a14 14 0 0 1 11 3m-15 4a9 9 0 0 1 4-2m5 0 3 2m-9 4a5 5 0 0 1 6 0M12 20h.1",move:"M3 12h18M12 3v18m-4-14 4-4 4 4M8 17l4 4 4-4m-9-1-4-4 4-4m10 0 4 4-4 4"};function _e(e,t=19){return`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${e==="more"?3.4:1.7}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Object.hasOwn(nn,e)?nn[e]:nn.spots}"/></svg>`}function on(e,t){return!!e&&!!t&&Object.keys(e).length===Object.keys(t).length&&Object.entries(e).every(([i,n])=>Object.hasOwn(t,i)&&t[i]===n)}function Ie(e,t){return!!e&&["on","off"].includes(t?.[e.entity_id]?.state)}function tt(e,t){let i=e?.identify_entity_id;if(e?.domain!=="light"||!Ie(e,t)||!/^button\.[a-z0-9_]+$/.test(i||""))return null;let n=t[i];return n&&n.state!=="unavailable"&&n.attributes?.device_class==="identify"?i:null}function da(e,{rooms:t,anchors:i,areas:n,entities:o,states:a,links:r,touched:s}){let d=new Map(Object.entries(r.areaBindings)),h={rooms:new Map,anchors:new Map};for(let v of e.roomMatches||[]){let{roomId:y,suggestedHaAreaId:$}=v;v.autoMatch===!1||!t.has(y)||!n.has($)||d.has(y)||s.rooms.has(y)||(d.set(y,$),h.rooms.set(y,$))}let f=new Set(Object.values(r.entityBindings)),c=(e.entitySuggestions||[]).filter(v=>v.domain==="light"&&v.anchorId),u=v=>{let y=new Map;for(let $ of c)y.set($[v],(y.get($[v])||0)+1);return $=>y.get($)===1},b=u("anchorId"),x=u("entityId");for(let{anchorId:v,entityId:y,roomId:$,reason:S}of c){let R=o.get(y);!b(v)||!x(y)||s.anchors.has(v)||Object.hasOwn(r.entityBindings,v)||f.has(y)||!i.has(v)||i.get(v).roomId!==$||R?.domain!=="light"||R.auto_match===!1||!Ie(R,a)||(R.area_id?S!=="name_area"||d.get($)!==R.area_id:S!=="name_only")||h.anchors.set(v,{entityId:y,reason:S})}return h}function ci(e,t,{rooms:i,anchors:n,entities:o,areas:a,states:r}){let s=[],d=new Map,h=!1,f=new Set;for(let[c,u,b]of[["area",i,"areaBindings"],["light",n,"entityBindings"]]){let x=new Map(Object.entries(e[b])),v=new Map(Object.entries(t[b]));for(let[y,$]of u){let S=x.get(y),R=v.get(y),E=S!==R;if(E&&s.push({kind:c,id:y,from:S,to:R}),c==="area"){E&&f.add(y),E&&R&&!a.has(R)&&(h=!0);continue}if(!R)continue;let L=o.get(R),O=[];Ie(L,r)||(O.push("offline"),E&&(h=!0));let z=[...v].filter(([G,K])=>G!==y&&K===R).map(([G])=>G);z.length&&O.push("shared");let q=Object.hasOwn(t.areaBindings,$.roomId)&&t.areaBindings[$.roomId];q&&L?.area_id&&q!==L.area_id&&O.push("otherArea"),L?.domain==="switch"&&O.push("switch"),L?.auto_match===!1&&O.push("special"),/旧绑定|已停用|legacy|deprecated/i.test($.name||"")&&O.push("legacy"),O.length&&d.set(y,{warn:O,shared:z,review:E||f.has($.roomId)&&O.includes("otherArea")})}}return{changes:s,warnings:d,blocked:h}}function ca(e){let t=[],i=new Set;for(let[n,{warn:o,shared:a,review:r}]of e){if(!r)continue;if(a.length&&!i.has(n)){let d=[n,...a];t.push({ids:d,warn:["shared"]});for(let h of d)i.add(h)}let s=o.filter(d=>d!=="shared");s.length&&t.push({ids:[n],warn:s})}return t}var an=new WeakSet,pa=e=>e?.connected===!1||e?.connection?.connected===!1,ut=e=>Object.assign(new Error(e),{code:e});function ft(e,t){let i=new Map((t?.areas||[]).map(s=>[s.area_id,s.name])),n=(t?.entities||[]).filter(s=>s.domain==="light"&&/^light\.[a-z0-9_]+$/.test(s.entity_id)),o=new Map;for(let{entity_id:s,identify_entity_id:d}of n)for(let h of[s,d])h&&o.set(h,(o.get(h)||0)+1);let a=new Map,r=e?.states;for(let s of n){let d=s.entity_id,h=r?.[d],f=h?.attributes,c=pa(e)||!Ie(s,r),u=tt(s,r),b=!c&&e?.user?.is_admin===!0&&u&&o.get(d)===1&&o.get(u)===1?u:"";a.set(d,{id:d,name:f?.friendly_name||s.name||d,areaId:s.area_id||"",area:i.get(s.area_id)||"",special:s.auto_match===!1,offline:c,identify:b,on:!c&&h.state==="on",brightness:!c&&Number.isFinite(f?.brightness)?f.brightness:null})}return[...a.values()].sort((s,d)=>s.id.localeCompare(d.id,"en",{numeric:!0}))}async function ha(e,t,i,n=()=>e){let o=e?.connection,a=e?.user?.id,r=()=>{let f=n();if(!f||pa(f)||f.connection!==o||f.user?.id!==a)throw ut("STALE");if(f.user?.is_admin!==!0||e.user?.is_admin!==!0)throw ut("FORBIDDEN");return f},s=r(),d=o||s;if(an.has(d))throw ut("BUSY");let h=ft(s,t).find(f=>f.id===i)?.identify;if(!h)throw ut("UNAVAILABLE");an.add(d);try{let f=await s.callWS({type:"house_control/ha_context"}),c=r();if(f?.entities?.find(b=>b.entity_id===i)?.available===!1||ft(c,f).find(b=>b.id===i)?.identify!==h)throw ut("STALE");await c.callService("button","press",{entity_id:h})}catch(f){throw f?.code==="STALE"||f?.code==="FORBIDDEN"?f:ut("FAILED")}finally{an.delete(d)}}var ua=`*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
[hidden]{display:none!important}
:host{position:absolute;display:block;inset:0;z-index:90;overflow:hidden;font-variant-numeric:tabular-nums;overscroll-behavior:none;--ink:#1e211f;--sub:#686d69;--line:#e0e2df;--pale:#f0f1ef;--orange:#fc581d;--rust:#c43d0b;--paper:#fafbf9;--r:12px;color-scheme:light;font:14px/1.4 -apple-system,BlinkMacSystemFont,"Helvetica Neue","PingFang SC","Microsoft YaHei",sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased;background:#e8eae8}
h1,h2,h3,p{margin:0}
button,input{font:inherit;color:inherit}
button{background:none;letter-spacing:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:0;border:0;min-width:0;flex-shrink:0;white-space:nowrap;touch-action:manipulation;user-select:none;-webkit-user-select:none}
button:hover{filter:brightness(.965)}
button:active:not(:disabled){opacity:.74}
button:disabled{opacity:.42;cursor:default}
button:focus-visible,input:focus-visible{outline:2px solid var(--orange);outline-offset:2px}
svg,i[data-i]{display:block;flex-shrink:0}
b,strong,h2,h3{font-weight:600}
small{display:block;font-size:12px;color:var(--sub)}
.tools,.seg,#stats,.zoom,#mapfoot,#key,.selection,.connect,.current,.name,.detail small,header,.history,.row,.lhead,.status,.subhead,.actions,.dhead,.meta,.movebox,.option,.device,.idstep,.field,.slider,.warn label,.deviceHead,.stepper{display:flex;align-items:center}
.seg{padding:3px;background:#ebedeb;border-radius:11px;gap:2px}
.seg button{height:31px;font-size:13px;border-radius:8px;padding:0 14px;color:#656966;font-weight:520;gap:6px}
.seg button svg{width:17px}
.seg button[aria-pressed=true]{background:#fff;color:#1e211f;box-shadow:0 1px 3px #1a201b1f,0 0 0 .5px #141c1610}
#frame{outline:none;width:100%;height:100%;isolation:isolate;position:relative;min-width:0;min-height:0;overflow:hidden;container:app / size;background:#e9ebe8}
#app{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1fr) clamp(340px,28.6cqw,394px);grid-template-rows:minmax(0,1fr);--safeR:var(--clear-right,env(safe-area-inset-right,0px));--safeL:var(--clear-left,env(safe-area-inset-left,0px));--safeT:var(--rail-top,env(safe-area-inset-top,0px));--safeB:var(--rail-bottom,env(safe-area-inset-bottom,0px))}
#map{position:relative;min-height:0;min-width:0;overflow:hidden;background:radial-gradient(ellipse 82% 84% at 48% 30%,#f5f6f3,#eceeeb 65%,#e4e7e4);--p:clamp(22px,3.45cqw,62px);--right:0px}
#maphead{position:absolute;left:calc(var(--p) + var(--safeL));right:calc(var(--p) + var(--right));top:calc(var(--safeT) + clamp(22px,4.5cqh,54px));display:flex;justify-content:space-between;align-items:flex-start;gap:12px;pointer-events:none}
#heading,.tools,#mapfoot>*{pointer-events:auto}
#heading{min-width:0}
#heading button{max-width:100%;justify-content:flex-start;gap:10px;font-size:clamp(26px,2.6cqw,40px);font-weight:625;letter-spacing:.03em;line-height:1.14}
#heading strong,.name b,.row>span:first-of-type,.chosen strong,.chosenFor,#label{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#heading i svg{stroke-width:2.1}
#stats{gap:12px;white-space:nowrap;margin-top:10px;color:var(--sub);font-size:13px}
.meter{width:76px;background:#d5d9d4;display:block;height:4px;border-radius:4px;overflow:hidden}.meter b{display:block;height:100%;background:#465c51;border-radius:4px;transition:width .2s}
.tools{gap:16px;margin-top:3px}.view{background:#dfe2dedb;padding:4px;border-radius:13px}.view button{height:34px;font-size:14px;border-radius:10px;padding:0 13px}
.tools .add,.more{background:#ffffffd6;border-radius:12px;height:42px;box-shadow:inset 0 0 0 1px #202c2220,0 1px 1px #10181009;padding:0 15px 0 12px;gap:5px;font-weight:540}
.more{display:none}
#stage{position:absolute;inset:calc(var(--safeT) + 65px) var(--right) calc(var(--safeB) + 54px) var(--safeL)}
canvas,#lines,#points{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none}
canvas{cursor:grab;filter:drop-shadow(0 14px 17px #20282019)}
[data-view=add] canvas{cursor:crosshair}
#lines,#points,#label,#hint{pointer-events:none}
#lines{overflow:visible;stroke:#fff;stroke-width:1.5;fill:var(--ink);filter:drop-shadow(0 1px 1px #0004)}
#lines .leader{stroke:var(--orange);stroke-width:1.6;fill:none;stroke-linejoin:round}
.pin{position:absolute;transform:translate(-50%,-50%);width:38px;height:38px;touch-action:none;pointer-events:auto;border-radius:50%;padding:0;cursor:grab}
.pin i{display:grid;place-items:center;height:25px;min-width:25px;border-radius:50%;font:600 13px/1 -apple-system,BlinkMacSystemFont,sans-serif;border:2px solid #fff;box-shadow:0 0 0 .7px #171e1944,0 2px 6px #1116;transition:background .16s,box-shadow .18s;color:white;background:var(--color)}
.pin i svg{stroke-width:2.6}
.pin.unbound i{background:#fffffc;color:#252821;border-color:#fff;box-shadow:inset 0 0 0 1px #56564c70,0 1px 5px #1115}
.pin.active{z-index:3}
.pin.active i,.pin.moving i{width:29px;height:29px;background:var(--orange);color:white;box-shadow:0 0 0 5px #ff68284d,0 2px 6px #3116,0 0 0 6px #ffffffd9}
.pin:hover,.pin:focus-visible{z-index:5}.pin:hover i{scale:1.08}
.pin.moving{z-index:6;cursor:grabbing}.pin.invalid i{background:#b0251d}.pin.faded{opacity:.22}
[data-view=add] .pin{pointer-events:none;opacity:.42}
#label,#hint,#message{background:#222523f5;color:white;max-width:155px;position:absolute;box-shadow:0 4px 18px #191f1922;z-index:7;border-radius:9px;font-weight:520;padding:8px 12px;font-size:13px;transform:translateY(-50%)}
#hint,#message{left:50%;transform:translateX(-50%);width:max-content;max-width:92%;top:8%;text-align:center}
#message{z-index:11;top:auto;bottom:15px;pointer-events:none}
#mapfoot{position:absolute;bottom:calc(clamp(16px,3.4cqh,48px) + var(--safeB));left:calc(var(--safeL) + var(--p));right:calc(var(--right) + var(--p));justify-content:space-between;pointer-events:none}
#compass,#compass svg{width:44px;height:44px}
.zoom{height:42px;background:#fbfcfad9;border-radius:13px;box-shadow:0 1px 3px #21292216,inset 0 0 0 .5px #1921191f}
.zoom button{width:43px;height:42px}
.zoom button+button:before{content:'';height:15px;width:1px;background:#dfe1dd;position:absolute;margin-left:-43px}
#key{gap:17px;position:absolute;left:50%;transform:translateX(-50%)}
.legend,.status{gap:6px;color:var(--sub);font-size:12px;white-space:nowrap}
.legend{height:38px;font-size:13px;gap:7px}
.legend[aria-pressed=true]{font-weight:650;color:var(--ink)}
.bound{--color:#346551}.unbound{--color:#818680}.offline{--color:#9b463e}.shared{--color:#b77318}
.legend i,.status i{display:inline-block;width:8px;height:8px;border:1.5px solid var(--color);background:var(--color);border-radius:50%}
.unbound.status i,.unbound.legend i{background:none}
.bound.status,.offline.status,.shared.status{color:var(--color)}
.legend i{height:12px;width:12px;box-shadow:0 0 0 2px white,0 1px 5px #17191755}
.unbound.legend i{background:white}
#panel{--pad:clamp(20px,2.15cqw,33px);padding:var(--safeT) var(--safeR) var(--safeB) 0;background:var(--paper);border-left:1px solid #20232013;display:flex;flex-direction:column;position:relative;min-height:0;min-width:0;overflow:hidden}
header,.subhead,.dhead{padding:0 var(--pad);justify-content:space-between;flex:none}
header{height:clamp(65px,9.9cqh,96px)}
h2{font-size:19px;letter-spacing:.02em}
.history,.stepper{gap:0;margin-right:-8px}
.icon{width:37px;height:40px;border-radius:9px}
.icon:not(:disabled):hover,.row:not(.selected):hover,.device:hover,.option:hover{background:#e7e9e67a}
.detail{padding:0 var(--pad) 24px}
.selection{gap:8px;justify-content:space-between}
.current{flex:1;text-align:left;gap:12px}
.kind{display:grid;place-items:center;width:48px;height:48px;border:1px solid #dcdfdc;border-radius:15px;background:linear-gradient(#fafbf9,#eff1ee);color:#333834;flex:none}
.grow{min-width:0;flex:1;display:block}
.name{gap:6px;min-width:0}
.name b{font-size:18px;min-width:0}.name svg{color:#747972}
.detail small{margin-top:4px;gap:7px;font-size:12px}
em{color:#b8bbb7;font-style:normal}
.stepper .icon{width:30px}
.selection>[data-act=list]{display:none}
.connect{gap:9px;margin-top:20px}
.connect button,.actions button,.idfoot button{flex:1;min-width:0}
.dark,.pale,.primary,.review,.danger,.red{height:44px;border-radius:12px;font-weight:550;padding:0 11px;gap:8px}
.dark{background:var(--ink);color:#fff}
.pale{background:#f0f2ef;color:#30352f;box-shadow:inset 0 0 0 1px #1f282013}
.primary{background:#de450e;color:white}
.red{background:#b63025;color:white}
.chosen{gap:4px;font-size:12px}.chosen strong{min-width:0}.chosen svg{width:15px}
.old,.feedback,.warn{color:#83421f;background:#f8ebdd;padding:10px 12px;border-radius:9px;font-size:13px;line-height:1.5;margin-top:12px}
.listArea{display:flex;flex-direction:column;min-height:0;flex:1;border-top:1px solid var(--line);padding-top:5px}
.lhead,.meta,.movebox{justify-content:space-between}
.lhead{flex:none;padding:0 var(--pad);height:56px}
.lhead b{font-size:15px}.lhead sup{font-size:12px;vertical-align:baseline;color:var(--sub);margin-left:3px;font-weight:500}
.lhead button{font-size:12px;color:var(--sub);gap:3px;height:40px}
.scroll{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#23292328 transparent;min-height:0;flex:1;-webkit-overflow-scrolling:touch}
.rows{position:relative;padding:0 calc(var(--pad) - 12px) 12px}
.row{gap:11px;height:clamp(44px,6.5cqh,57px);width:100%;border-radius:11px;padding:0 12px;text-align:left}
.row>span:first-of-type{flex:1}
.row>svg{color:#686f68}.row.selected{background:#e9ece8;font-weight:590}
.row.selected>svg{color:var(--rust)}
footer{display:flex;align-items:center;gap:8px;flex-shrink:0;border-top:1px solid var(--line);padding:16px var(--pad) 21px;background:#fbfcfafa}
footer>button,.wide{width:100%}
.review:disabled{opacity:1;background:#edf0ed;color:#878c86;box-shadow:none}
.subhead{height:64px;border-bottom:1px solid var(--line);padding:0 11px}
.subhead h2{font-size:17px}.subhead>span{width:37px}
.inset{padding:22px var(--pad)}
.field,.slider{align-items:stretch;flex-direction:column;gap:9px;font-size:13px;font-weight:550}
input{accent-color:var(--orange);min-width:0}
input[type=text],.search{width:100%;height:43px;border-radius:10px;border:1px solid #dcdfda;background:white;padding:0 12px;font-size:15px;font-weight:430}
.meta,.movebox{padding:17px 0;border-bottom:1px solid var(--line);gap:4px}
.meta span{color:var(--sub)}
.movebox{border:none;padding-bottom:0}
.pad{display:flex}.pad button{width:34px;background:#eff1ee;height:38px;margin-left:3px}
.pad button:nth-child(2) svg{rotate:90deg}.pad button:nth-child(3) svg{rotate:90deg}
.note{color:var(--sub);margin:15px 0;font-size:13px;line-height:1.6}
.slider{display:grid;grid-template-columns:1fr auto;padding:12px 0 0;border-top:1px solid var(--line)}
.slider b{font-weight:500}.slider input{width:100%;grid-column:1/3;margin:0;height:34px}
.danger{color:#ae3e31;margin:12px 0;padding-left:0}
.types{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.types button{border-radius:12px;height:78px;flex-direction:column;border:1px solid #d8dbd6;gap:6px}
.types button.active{border-color:var(--ink);background:#e9ece7;font-weight:600}
.deviceHead{align-items:stretch;flex-direction:column;padding:15px var(--pad) 0;flex:none;border-bottom:1px solid var(--line);gap:10px}
.search{display:flex;align-items:center;gap:8px;color:var(--sub)}.search input{border:none;background:transparent;flex:1;color:var(--ink);outline:none;font-size:15px;padding:0}
.search:focus-within{box-shadow:0 0 0 2px #f8622344}
.tabs{display:flex;justify-content:space-between;gap:6px}
.tabs button{height:36px;border-bottom:2px solid transparent;color:var(--sub);font-size:13px}
.tabs button.on{color:var(--ink);border-color:var(--ink);font-weight:600}
#devices{padding:0 var(--pad) 8px}
.device{width:100%;text-align:left;padding:12px 1px;white-space:normal;word-break:break-word}
.device small{margin-top:3px}.device+.device{border-top:1px solid var(--line)}
.offlineTag{color:#a34238;font-size:12px}
.devicecard{text-align:center;padding:6px 12px 20px;background:#eeefed;border-radius:14px}
.idstep{justify-content:space-between;font-size:12px;color:var(--sub)}
h3{font-size:18px;margin:7px 0 2px}
#backdrop{position:absolute;inset:0;z-index:20;display:grid;place-items:center;background:#1c231d40;backdrop-filter:blur(8px);padding:max(14px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));grid-template:100% / 100%}
#dialog{--pad:23px;outline:none;width:min(428px,100%);max-height:100%;border-radius:21px;background:var(--paper);box-shadow:0 15px 60px #0002;display:flex;flex-direction:column;overflow:hidden}
.dhead{height:62px;padding-right:12px}.dhead h2{font-size:18px}
.dbody{flex:0 1 auto;padding:0 var(--pad) 20px;line-height:1.6;overflow-wrap:anywhere}
.dbody .note:first-child{margin-top:0}
.option{min-height:44px;width:100%;justify-content:flex-start;gap:6px;border-bottom:1px solid var(--line)}
.option span{margin-left:auto;color:var(--sub);font-size:12px}
.option svg{color:var(--rust)}
.change{padding:13px 0;border-top:1px solid var(--line)}
.change small{font-size:13px;margin-top:4px}
.warn label{gap:6px;padding-top:10px}.warn input{width:17px;height:17px;margin:0}
.actions{gap:10px;padding:0 var(--pad) 20px}
@container app (max-width:1090px){
 #app{grid-template-columns:minmax(0,1fr) calc(clamp(268px,34cqw,325px) + var(--safeR))}
 #panel{--pad:18px}
 .tools{gap:9px}.tools .add,.more{width:40px;padding:0;height:40px;border-radius:11px}.tools .add span{display:none}
 .view button{padding:0 10px;font-size:13px;height:32px}
 #map{--p:21px}
 #maphead{top:calc(var(--safeT) + 22px)}
 .history{margin-right:0}.stepper .icon{width:23px}.current{gap:8px}.kind{height:41px;width:41px;border-radius:12px}
 .name b{font-size:16px}.connect button{font-size:13px;gap:5px;padding:0 6px}
 .connect{gap:7px}.connect button svg{width:17px}
 .row{gap:9px;font-size:13px}.status{font-size:11px}
 .lhead{height:46px}
 #key{gap:12px}.legend{font-size:11px}
 .zoom button{width:37px}.zoom button+button:before{margin-left:-37px}
 .zoom{height:38px}
 .pin{width:33px;height:33px}.pin i{height:22px;min-width:22px;font-size:12px}
 .pin.active i,.pin.moving i{width:25px;height:25px}
 .inset{padding:15px var(--pad)}
}
@container app (max-width:959px){
 .more{display:flex}
 .meter{display:none}
 #stage{top:calc(var(--safeT) + 73px)}
 #key{position:static;transform:none;gap:11px}
 #compass,#compass svg{width:36px;height:36px}
 #mapfoot{bottom:calc(16px + var(--safeB))}
 .legend i{height:9px;width:9px}
 #heading button{font-size:23px;gap:5px}#stats{margin-top:6px;font-size:12px}
 #map{--p:17px}
 .selection{gap:3px}
 .kind{width:36px;height:36px}.kind svg{width:22px}
 .stepper button svg{width:16px}
 .subhead{height:50px}
 footer{padding:12px var(--pad)}
 header{height:58px}header h2{font-size:17px}
 .detail{padding-bottom:17px}.connect{margin-top:14px}
 .tools{gap:6px;margin-top:0}.view button{padding:0 8px;gap:4px}
 #hint{top:1%;font-size:12px;padding:6px 9px}
 .name svg{width:14px}
}
@container app (max-width:805px){
 #panel{--pad:14px}
 .tools .view i{display:none}
 .view button{width:42px;padding:0}
 .tools .add,.more{width:38px}
 .legend{font-size:11px;gap:5px}
 #key:has(.offline) .bound,#key:has(.shared) .bound{display:none}
 .connect button,.idfoot button{font-size:13px;padding:0 4px}
 .connect button.chosen{font-size:12px}.chosen>svg:last-child{display:none}
 .device small{font-size:11px}
}
@container app ((max-width:710px) and (orientation:portrait)) or (max-width:600px){
 #app{grid-template-columns:100%;grid-template-rows:minmax(0,1fr) auto}
 #map{--right:var(--safeR);--p:14px;--safeB:0px}
 #maphead{top:calc(var(--safeT) + 14px);gap:5px}
 #heading button{font-size:22px}
 #stats{margin-top:4px}
 .tools .add,.more{width:40px}
 .view button{width:43px}
 #key{gap:13px}
 #mapfoot{bottom:8px}
 #stage{top:calc(56px + var(--safeT));bottom:44px}
 #panel{border-left:0;border-top:1px solid #d8dbd7;--pad:16px;padding-top:0;padding-left:var(--safeL);padding-bottom:max(var(--safeB),4px);box-shadow:0 -4px 17px #161b1605}
 #panel header,.listArea,.stepper{display:none}
 .detail{padding:14px var(--pad) 12px}
 .selection>[data-act=list]{display:flex;margin-left:auto;width:40px;background:var(--pale);border-radius:11px}
 .kind{height:42px;width:42px}.name b{font-size:17px}
 .current{gap:11px}
 .connect{margin-top:12px;gap:9px}.connect button{font-size:14px;height:42px}
 [data-view=home] footer{border:0;padding:0 var(--pad) 8px}
 [data-view=home] footer:has(button:disabled){display:none}
 .old{font-size:11px;padding:6px 8px;margin-top:6px}
 #panel:has(.subhead){height:min(46cqh,355px)}
 [data-view=devices] #panel:has(.subhead),[data-view=list] #panel:has(.subhead){height:min(63cqh,490px)}
 [data-view=add] #panel:has(.subhead){height:clamp(157px,30cqh,213px)}
 [data-view=add] footer{display:none}
 .subhead{height:45px}.subhead h2{font-size:16px}
 .inset{padding:11px var(--pad)}
 .deviceHead{padding-top:7px;gap:6px}.chosenFor{display:none}
 .device{padding:8px 2px}
 #panel footer:not(:has(.review)){padding:7px var(--pad)}
 .types{grid-template-columns:repeat(5,1fr);gap:4px}.types button{height:61px;font-size:12px}
 .note{font-size:12px;margin:8px 0}
 .identify .devicecard{padding:0 7px 8px}.idstep .icon{height:33px}h3{margin-top:0;font-size:16px}
 .identify .wide{height:38px}.feedback{margin-top:6px;padding:5px 10px}
 .row{height:48px}
 input[type=text],.search input{font-size:16px}
 #message,#hint{left:calc((100% - var(--safeR,0px))/2);font-size:12px}
 #hint{left:50%}
 #message{bottom:auto;top:12%}
 .pin{height:30px;width:30px}.pin i{height:21px;min-width:21px}
 .pin.active i,.pin.moving i{height:24px;width:24px}
 #dialog{--pad:17px}
}
@container app (max-height:495px) and (min-width:601px){
 #app{grid-template-columns:minmax(0,1fr) calc(247px + var(--safeR))}
 #map{--p:10px}
 #maphead{top:calc(8px + var(--safeT));gap:4px}
 #stage{top:calc(44px + var(--safeT));bottom:38px}
 #mapfoot{bottom:3px}
 .lhead{height:36px}header{height:43px}
 .kind{display:none}.current{padding-left:3px}.detail{padding-bottom:8px}
 .connect{margin-top:7px}.connect button{height:36px}
 footer{padding:6px var(--pad)}
 .subhead{height:40px}
 footer button{height:36px!important}
 #stats{margin-top:1px;font-size:11px}
 #heading button{font-size:18px}
 #panel{--pad:10px}
 .old{font-size:10px;padding:4px 6px;margin-top:4px}
}
@container app (max-width:345px){
 .legend{font-size:10px}#key{gap:8px}.zoom button{width:32px}.zoom button+button:before{margin-left:-32px}
 .tools .add,.more{width:35px}.tools{gap:4px}
 .view button{width:36px}
 #heading button{font-size:18px}
 .connect button{font-size:13px}
}
@container app (max-height:470px) and (max-width:600px){
 #stage{top:47px;bottom:30px}#mapfoot{bottom:1px}#maphead{top:6px}#heading button{font-size:18px}
 #panel:has(.subhead){height:57cqh}
 .detail{padding:7px 12px}.connect{margin-top:6px}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
/* The native status area belongs to the host. Only the drawing can approach it. */
#frame{--rail-r:var(--clear-right,env(safe-area-inset-right,0px));--rail-l:var(--clear-left,env(safe-area-inset-left,0px))}
#backdrop{padding-right:calc(12px + var(--rail-r));padding-left:calc(12px + var(--rail-l))}
#message{left:calc((100% - var(--rail-r) + var(--rail-l))/2);max-width:calc(100% - var(--rail-r) - var(--rail-l) - 24px)}
#stage{right:calc(var(--right)*.48)}
#label{font-weight:550}
#hint{line-height:1.25;pointer-events:none}
#compass svg{transition:transform .1s}
#app:has(#room) .selection .current{cursor:pointer}
#app:has(#room) .selection .current:hover .name svg{color:var(--orange)}
#frame[data-view=edit] #lines{filter:drop-shadow(0 1px 1px #1116)}
@container app (max-height:500px) or ((max-width:710px) and (orientation:portrait)) or (max-width:600px){
 .identify .feedback{display:none}
 .identify .note{margin:8px 0;text-align:center;font-size:12px}
 .identify .devicecard{padding:0 8px 8px}
 .identify .devicecard h3{font-size:16px;margin-top:0}
 .identify .devicecard .icon{height:34px}
 #hint{padding:5px 9px;top:0}
}
@container app ((max-width:710px) and (orientation:portrait)) or (max-width:600px){
 #map{--p:14px}
 #panel:has(.slider){height:min(55cqh,375px)}
 .inset:has(.field){display:grid;grid-template-columns:1fr 1fr;column-gap:13px;align-content:start;padding:10px var(--pad) 6px}
 .inset .field,.inset .movebox,.inset .note,.inset .danger{grid-column:1/-1}
 .inset .field{gap:5px;padding:0}
 .inset .meta{position:absolute;right:var(--pad);top:52px;line-height:21px;font-size:12px;padding:0;border:0;gap:7px}
 .meta b{font-weight:450}
 .meta span{display:none}
 .inset .movebox{padding:9px 0}
 .movebox>div:not(.pad){display:flex;align-items:center;gap:5px}
 .movebox>div b{font-size:13px}
 .inset:has(.slider) .note{display:none}
 .inset .slider{display:flex;flex-direction:row;flex-wrap:wrap;gap:2px;justify-content:space-between;padding:9px 0 0;font-size:12px}
 .slider input{height:37px;flex-basis:100%}
 .inset .danger{margin:3px auto 0;height:36px;font-size:13px}
 .field input[type=text]{height:37px}
 #panel .connect button{font-size:14px}
 .identify .devicecard small{font-size:11px}
 #panel:has(.identify){height:min(46cqh,305px)}
 #panel:has(.identify) .inset{padding:6px var(--pad)}
 #panel:has(.identify) .idfoot button{height:40px}
 .identify .wide{height:38px}
 #panel:has(.deviceHead) #devices .device{padding:10px 2px}
}
@container app (max-width:370px){
 .movebox>div small{font-size:11px}.pad .icon{width:32px}
}
@container app (max-height:495px) and (max-width:600px){
 #panel:has(.deviceHead){height:74cqh}
 #panel:has(.subhead) .subhead{height:36px}
 .identify .devicecard .idstep{height:29px}
}
@container app (max-width:345px){
 #panel .connect button{font-size:12px}
 .movebox>div small{display:none}
}
#backdrop{padding-top:calc(var(--rail-top,0px) + 10px);padding-bottom:calc(var(--rail-bottom,0px) + 10px)}
#exit{position:relative;height:40px;width:32px;pointer-events:auto;flex:none;border-radius:12px;}
#exit:hover{background:#2024200b}
#heading{flex:1}
#stats{overflow:hidden}
#stats span:first-child{overflow:hidden;text-overflow:ellipsis}
.option{white-space:normal;text-align:left;overflow-wrap:anywhere}
.option span{flex:none}
header h2{font-size:18px}
header .history{margin-left:auto}
#panel .meta b{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;max-width:35cqw}
#panel .meta{max-width:55%}
#panel .current .name b{min-width:0}
#app[aria-busy=true] {pointer-events:none}
#panel h3, #panel .devicecard small {overflow-wrap:anywhere}
#maphead{gap:8px}
#dialog .actions button{white-space:normal;line-height:1.2}
#key{max-width:100%}
#frame:lang(en) .legend{font-size:11px}
@container app (max-width:959px){
 #exit{width:26px;height:35px}
 #maphead{gap:4px}
 #frame:lang(en) #key .legend:is(.offline,.shared){display:none}
}
@container app (max-width:810px){
 .view button{font-size:12px}
 #stats{font-size:11px}
 #key .legend:is(.offline,.shared){display:none}
 #key:has(.offline) .bound,#key:has(.shared) .bound{display:flex}
 .connect button svg{width:15px}
 #panel .idfoot button{font-size:12px}
}
@container app (max-width:380px) or ((max-height:495px) and (min-width:601px)){
 #key{gap:8px}
 #exit{width:22px}
 .tools{gap:4px}
 #heading button{font-size:18px;gap:3px}
}
@container app (max-width:360px){
 #heading i{display:none}
 .view button{width:33px}
 .tools .add,.tools .more{width:32px;height:38px}
 #map{--p:9px}
 #panel .connect button{font-size:12px}
}
`;var Lt=e=>structuredClone(e),se=e=>String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),it=(e,t)=>JSON.stringify(e)===JSON.stringify(t),pi=e=>(e.deviceAnchors||[]).filter(t=>t.kind==="light"),hi=e=>/旧绑定|已停用|legacy|deprecated/i.test(e.name||""),Q=e=>e?.name||e?.id||"";function fa(e,t,i,n,o){let a=e._tr.bind(e),r=t.attachShadow({mode:"open"}),s=l=>r.querySelector(l),d=l=>[...r.querySelectorAll(l)],h=e._hass.user?.id,f=e._hass.connection,c=()=>!u&&t.isConnected&&e._activePlanId===v.id&&e._hass.user?.is_admin===!0&&h===e._hass.user.id&&e._online&&e._hass.connection===f,u=!1,b=!1,x=!1;r.innerHTML=`<style>${ua}</style><main id="frame" tabindex="-1">
<div id="app">
<section id="map">
<div id="stage"><canvas></canvas><svg id="lines"></svg><div id="points"></div>
<div id="label"></div><div id="hint" role="status" hidden></div></div>
<div id="maphead"><button id="exit" data-act="exit"><i data-i="back"></i></button>
<div id="heading"><button data-act="rooms"><strong id="room"></strong><i data-i="down"></i></button><div id="stats"></div></div>
<div class="tools"><div class="seg view"><button data-act="iso"><i data-i="cube"></i>3D</button><button data-act="top"><i data-i="top"></i><span></span></button></div>
<button data-act="add" class="add"><i data-i="plus"></i><span></span></button>
<button data-act="menu" class="more"><i data-i="more"></i></button>
</div></div>
<div id="mapfoot">
<button data-act="north" id="compass"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" stroke="#242a2530" fill="#fff6"/><path fill="#eb521c" d="M22 13 28 24 22 22 16 24Z"/><path fill="#424641" d="M22 34 28 24 22 26 16 24Z"/><text x="22" y="11" font-size="8" font-weight="640" text-anchor="middle" fill="#363935">N</text></svg></button>
<div id="key"></div>
<div class="zoom"><button data-act="minus"><i data-i="minus"></i></button><button data-act="fit"><i data-i="fit"></i></button><button data-act="plus"><i data-i="plus"></i></button></div>
</div>
</section>
<aside id="panel"></aside>
</div>
<div id="message" role="status" hidden></div>
<div id="backdrop" hidden><section id="dialog" tabindex="-1" role="dialog" aria-labelledby="title" aria-modal="true"></section></div>
</main>`;let v=i.plan,y=v.floors,$=y.find(l=>l.id===e._scene?.floorId)||y[0],S=$.rooms||[],R=y.length>1?Q($):Q(v),E=()=>y.filter(l=>l!==$).flatMap(pi),L=l=>l.map(p=>({...p,device:Object.hasOwn(i.bindings,p.id)?i.bindings[p.id]:""})),O=L(E()),z=L(pi($)),q=s("#frame"),G=s("#stage"),K=s("#panel"),H=s("#points"),ne=s("#map"),F=s("#dialog"),N=s("#backdrop"),w=s("canvas"),A,M="iso",g="home",_="",C="all",P="all",B="",W=0,Y={get spots(){return a("\u5C04\u706F","Spot")},get strip(){return a("\u706F\u5E26","Strip")},get floor(){return a("\u843D\u5730\u706F","Floor")},get ceiling(){return a("\u5438\u9876\u706F","Ceiling")},get pendant(){return a("\u540A\u706F","Pendant")}},U=Lt(z),T=Lt(z),te=(T.find(l=>!l.device&&!hi(l))||T[0])?.id||"",ee=[],oe=[],me="spots",ge="",Se="",Le="",mt,gi=[],ie=null,De=null,Ne=ft(e._hass,n),$e=()=>T.find(l=>l.id===te),We=l=>S.find(p=>p.id===l),ln=l=>!!l.device,Bt=l=>Ne.find(p=>p.id===l),Tt=l=>l?l.name:a("\u672A\u7ED1\u5B9A","Unlinked"),dn=l=>{let p=Bt(l);return p?p.name===l?p.name:p.name+" ("+l+")":l||Tt(null)},nt=l=>[...T,...O].filter(p=>p.device===l&&l),cn=l=>nt(l.device).length>1,Aa=l=>!["on","off"].includes(e._hass.states?.[l]?.state)||!e._online,Ce=l=>l.device?cn(l)?"shared":Aa(l.device)?"offline":"bound":"unbound",gt={get bound(){return a("\u5DF2\u7ED1\u5B9A","Linked")},get unbound(){return a("\u672A\u7ED1\u5B9A","Unlinked")},get shared(){return a("\u5171\u7528\u8BBE\u5907","Shared")},get offline(){return a("\u79BB\u7EBF","Offline")}},Rt=({device:l,...p})=>p,zt=()=>({...v,floors:[{...$,deviceAnchors:T.map(Rt)}]}),pn=()=>Math.max(1.8,($.height||2.8)-.15),Dt=l=>l.elevation??pn(),Nt=l=>Object.hasOwn(Y,l.subtype)?Y[l.subtype]:a("\u706F\u5177","Light"),hn=l=>`<span class="status ${Ce(l)}"><i></i>${gt[Ce(l)]}</span>`,Z=(l,p,m="",k="",I="")=>`<button class="${k}" data-act="${l}" ${I}>${m?_e(m):""}${p}</button>`,Me=(l,p,m,k="")=>Z(l,"",p,"icon",`aria-label="${m}" title="${m}" ${k}`),un=l=>nt(l).map(Q).join(a("\u3001",", ")),Ia=l=>`<span class="kind">${_e(l.subtype,25)}</span>`,Oe=l=>`data-v="${se(l)}"`,ot=(l,p="back")=>`<div class="subhead">${Me(p,"back",a("\u8FD4\u56DE","Back"))}<h2>${l}</h2><span></span></div>`;function be(l){clearTimeout(mt),s("#message").textContent=l,s("#message").hidden=!1,mt=setTimeout(()=>s("#message").hidden=!0,2600)}function Fe(l,p,m=""){clearTimeout(mt),s("#message").hidden=!0,F.innerHTML=`<div class="dhead"><h2 id="title">${l}</h2>${Me("close","close",a("\u5173\u95ED","Close"))}</div><div class="scroll dbody">${p}</div>${m?`<div class="actions">${m}</div>`:""}`,N.hidden=!1,s("#app").inert=!0,F.focus({preventScroll:!0})}function ke(){N.hidden=!0,s("#app").inert=!1,F.innerHTML=""}function bt(){return[...new Set([...T,...U].map(l=>l.id))].map(l=>{let p=U.find(I=>I.id===l),m=T.find(I=>I.id===l);if(it(p,m))return null;let k=[];if(!p)k.push(a("\u65B0\u589E"+Nt(m)+"\uFF0C\u4F4D\u4E8E"+Q(We(m.roomId)),"Added "+Nt(m).toLowerCase()+" in "+Q(We(m.roomId))));else if(!m)k.push(a("\u4ECE\u8349\u7A3F\u79FB\u9664\u706F\u4F4D","Removed from draft"));else{if(p.name!==m.name&&k.push(Q(p)+" \u2192 "+Q(m)),!it(p.position,m.position)){let I=Math.round(Math.hypot(m.position[0]-p.position[0],m.position[1]-p.position[1])*100);k.push(a("\u79FB\u52A8 "+I+" \u5398\u7C73","Moved "+I+" cm")+(p.roomId!==m.roomId?" \u2192 "+Q(We(m.roomId)):""))}(p.length!==m.length||p.rotation!==m.rotation)&&k.push(a("\u706F\u5E26\u957F\u5EA6\u548C\u65B9\u5411","Strip length and angle")+" "+Ot(m).toFixed(2)+" m / "+(m.rotation||0)+"\xB0")}return m&&(p?.device||"")!==m.device&&k.push(dn(p?.device)+" \u2192 "+dn(m.device)),{a:p,b:m,log:k}}).filter(Boolean)}function fn(){let l=bt(),p=new Set,m=!1;for(let{a:I,b:j}of l)if(j?.device){let V=Bt(j.device);j.device!==I?.device&&(!V||V.offline)&&(m=!0,p.add(a("\u8BBE\u5907\u79BB\u7EBF\u6216\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u3002","Select an available device.")+" "+j.device)),cn(j)&&p.add(un(j.device)+a(" \u5171\u7528\u540C\u4E00\u8BBE\u5907\uFF0C\u8BF7\u6838\u5BF9\u56DE\u8DEF\u3002"," share one device. Check the circuit."));let X=i.areaBindings?.[j.roomId];X&&V?.areaId&&V.areaId!==X&&p.add(Q(j)+a(" \u7684\u8BBE\u5907\u5728\u53E6\u4E00\u4E2A\u533A\u57DF\u3002"," is linked to a different area.")),(V?.special||hi(j)||j.device.startsWith("switch."))&&p.add(Q(j)+a(" \u7684\u8BBE\u5907\u9700\u8981\u624B\u52A8\u6838\u5BF9\u3002"," needs a manual check."))}let k=l.some(({a:I,b:j})=>!I||!j||!it(Rt(I),Rt(j)));return{changes:l,geometry:k,warning:[...p],blocked:m}}let xt;function mn(){xt=fn();let{changes:l,warning:p,geometry:m,blocked:k}=xt;if(!l.length)return be(a("\u8FD8\u6CA1\u6709\u9700\u8981\u4FDD\u5B58\u7684\u4FEE\u6539","Nothing to save yet"));let I=m?a("\u706F\u4F4D\u6539\u52A8\u4F1A\u5B58\u5165\u8349\u7A3F\uFF0C\u53D1\u5E03\u540E\u624D\u4F1A\u66F4\u65B0\u6237\u578B\u3002\u5DF2\u6709\u706F\u4F4D\u7684\u7ED1\u5B9A\u66F4\u6539\u4F1A\u7ACB\u5373\u751F\u6548\u3002","Position edits go to a draft. Publish it to update the plan. Link changes on existing lights take effect immediately."):a("\u4FDD\u5B58\u540E\uFF0C\u5DF2\u6709\u706F\u4F4D\u7684\u7ED1\u5B9A\u4F1A\u7ACB\u5373\u751F\u6548\u3002","Links to existing lights will take effect immediately.");Fe(a("\u6838\u5BF9\u4FEE\u6539","Review changes"),`<p class="note">${I}</p>${l.map(({a:j,b:V,log:X})=>`<section class="change"><b>${se(Q(V||j))}</b><small>${X.map(se).join("<br>")}</small></section>`).join("")}${p.length?`<div class="warn">${p.map(se).join("<br>")}${k?"":`<label><input type="checkbox" id="ack">${a("\u6211\u5DF2\u6838\u5BF9\u8FD9\u4E9B\u8BBE\u5907","I checked these devices")}</label>`}</div>`:""}`,Z("close",a("\u8FD4\u56DE\u4FEE\u6539","Back"),"","pale")+Z("save",a("\u786E\u8BA4\u4FDD\u5B58","Save"),"","primary",p.length?"disabled":"")),s("#ack")&&(s("#ack").onchange=j=>s("[data-act=save]").disabled=!j.target.checked)}function Ve(){x=!0,!(u||b)&&Fe(a("\u8BF7\u91CD\u65B0\u6253\u5F00\u706F\u4F4D\u7F16\u8F91","Reopen the editor"),`<p>${a("\u8FDE\u63A5\u3001\u6237\u578B\u6216\u7ED1\u5B9A\u5DF2\u66F4\u65B0\u3002\u4E3A\u907F\u514D\u8986\u76D6\u5176\u4ED6\u4FEE\u6539\uFF0C\u5F53\u524D\u5185\u5BB9\u672A\u4FDD\u5B58\u3002","The connection, plan or links changed. Your changes were not saved to avoid overwriting newer data.")}</p>`,Z("close",a("\u8FD4\u56DE\u67E5\u770B","Back"),"","pale")+Z("exit",a("\u9000\u51FA\u7F16\u8F91","Exit"),"","dark"))}async function Ma(){if(!c()||x)return Ve();Ne=ft(e._hass,n);let l=fn();if(!xt||!it(l,xt)||l.blocked||l.warning.length&&!s("#ack")?.checked)return mn();b=!0;let p=s("[data-act=save]");p.textContent=a("\u4FDD\u5B58\u4E2D\u2026","Saving\u2026"),p.disabled=!0,e._committing=!0;try{let m=await e._hass.callWS({type:"house_control/lights/save",plan_id:v.id,floor_id:$.id,device_anchors:T.map(Rt),entity_bindings:Object.fromEntries(T.filter(ln).map(k=>[k.id,k.device])),expected_revision:i.plan.metadata.revision,expected_entity_bindings:i.bindings,expected_area_bindings:i.areaBindings||{}});if(u)return;if(!m?.plan||m.plan.id!==v.id||!m.bindings)throw Error("Missing save response");i=m,v=m.plan,y=v.floors,$=y.find(k=>k.id===$.id),S=$.rooms||[],O=L(E()),U=L(pi($)),T=Lt(U),ee=[],oe=[],C="all",xt=null,Ae("home",!0),be(l.geometry?a("\u5DF2\u5B58\u5165\u8349\u7A3F\uFF0C\u53D1\u5E03\u540E\u66F4\u65B0\u6237\u578B","Draft saved. Publish to update the plan."):a("\u5DF2\u4FDD\u5B58\u7ED1\u5B9A","Links saved"))}catch(m){u||(/conflict|revision|changed/i.test(String(m?.code)+" "+m?.message)?x=!0:(ke(),be(a("\u672A\u80FD\u786E\u8BA4\u4FDD\u5B58\u7ED3\u679C\uFF0C\u8BF7\u68C0\u67E5\u8FDE\u63A5\u548C\u8BBE\u5907\u540E\u91CD\u8BD5","Save not confirmed. Check your connection and devices."))))}finally{e._committing=!1,b=!1,!u&&x&&Ve()}}function Ea(){if(!bt().length)return o();Fe(a("\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF1F","Discard unsaved changes?"),`<p>${a("\u9000\u51FA\u540E\uFF0C\u672C\u6B21\u672A\u4FDD\u5B58\u7684\u706F\u4F4D\u548C\u7ED1\u5B9A\u4FEE\u6539\u4F1A\u4E22\u5931\u3002","Leaving will discard pending edits and links.")}</p>`,Z("close",a("\u7EE7\u7EED\u7F16\u8F91","Keep editing"),"","pale")+Z("discard",a("\u653E\u5F03\u4FEE\u6539","Discard"),"","red"))}function bi(){return{arr:Lt(T),sel:te}}function vt(l,p=!1,m="home"){let k=bi();l(),it(k.arr,T)||(ee.push(k),ee.length>60&&ee.shift(),oe=[]),$e()||(te=T[0]?.id||""),_&&$e()?.roomId!==_&&(_="",A.focusRoom(null)),Ae(m,p)}function gn(l,p){if(!l.length)return;p.push(bi());let m=l.pop();T=m.arr,te=m.sel,_="",A.focusRoom(null),Ae("home",!0)}function bn(){for(let l of T){let p=l.device&&e._hass.states?.[l.device],m=p?.attributes;A.setLightState(l.id,{on:e._online&&p?.state==="on",brightness:Number.isFinite(m?.brightness)?m.brightness/255:.8,temp:Number.isFinite(m?.color_temp_kelvin)?m.color_temp_kelvin:3e3})}}function Ae(l,p=!1){l!=="identify"&&jt(),g!==l&&(clearTimeout(mt),s("#message").hidden=!0),ke(),g=l,q.dataset.view=g,q.contains(r.activeElement)||q.focus({preventScroll:!0}),p&&A.setPlan(zt()),bn(),l==="devices"&&(P="all",B=""),ue()}function xn(){let l=T.filter(ln).length;s("#room").textContent=We(_)?.name||R,s("#stats").innerHTML=`<span>${a("\u5DF2\u7ED1\u5B9A","Linked")} ${l} / ${T.length}</span><span class="meter" aria-hidden="true"><b style="width:${l*100/(T.length||1)}%"></b></span>`;for(let m of["iso","top"])s("[data-act="+m+"]").setAttribute("aria-pressed",m===M);let p=["bound","unbound","offline","shared"].filter((m,k)=>k<2||T.some(I=>Ce(I)===m));s("#key").innerHTML=p.map(m=>Z("legend",`<i></i>${gt[m]}`,"","legend "+m,`data-v="${m}" aria-pressed="${C===m}"`)).join("")}function La(){t.lang=a("zh-Hans","en");let l=(m,k,I=!1)=>{let j=s(m);j.setAttribute("aria-label",k),I&&(j.title=k)};l("#map",a("\u6237\u578B\u56FE","Floor plan")),l("canvas",a("\u53EF\u62D6\u52A8\u65CB\u8F6C\u3001\u53CC\u6307\u7F29\u653E\u7684\u6237\u578B\u56FE","Drag to rotate, pinch to zoom")),l("#exit",a("\u8FD4\u56DE\u8BBE\u5907\u7ED1\u5B9A","Back to bindings"),!0),s("[data-act=rooms]").title=a("\u6309\u623F\u95F4\u67E5\u770B","View by room"),s("[data-act=top] span").textContent=a("\u4FEF\u89C6","Top"),s("[data-act=iso]").disabled&&(s("[data-act=iso]").title=a("\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u5207\u6362\u4FEF\u89C6\u56FE","WebGL unavailable. Using 2D view."));let p=a("\u6DFB\u52A0\u706F\u4F4D","Add light");l("[data-act=add]",p,!0),s("[data-act=add] span").textContent=p,l("[data-act=menu]",a("\u66F4\u591A\u64CD\u4F5C","More")),l("#compass",a("\u671D\u5317","Face north"),!0),l("[data-act=minus]",a("\u7F29\u5C0F","Zoom out")),l("[data-act=plus]",a("\u653E\u5927","Zoom in")),l("[data-act=fit]",a("\u590D\u4F4D\u89C6\u89D2","Reset view"),!0),l("#panel",a("\u706F\u4F4D\u5C5E\u6027","Light details"))}function ue(){t.lang!==a("zh-Hans","en")&&La();let l=$e(),p=bt().length,m=g==="home";xn();let k=s("#hint");k.hidden=!(g==="add"||Le),k.textContent=g==="add"?a("\u5728\u56FE\u4E0A\u70B9\u4E00\u4E0B\uFF0C\u653E\u7F6E"+Y[me],"Tap the map to place a light"):Se?a("\u5DF2\u9009 ","Selected ")+(T.find(J=>J.id===Se)?.name||""):Le?a("\u70B9\u9009\u521A\u624D\u4EAE\u8D77\u7684\u706F\u4F4D","Select the light that responded"):"";let I=Me("undo","undo",a("\u64A4\u9500","Undo"),ee.length?"":"disabled")+Me("redo","redo",a("\u91CD\u505A","Redo"),oe.length?"":"disabled"),j=Z("review",p?a("\u6838\u5BF9\u4FEE\u6539\uFF08"+p+"\uFF09","Review ("+p+")"):a("\u6838\u5BF9\u4FEE\u6539","Review"),"","review "+(p?"primary":"pale"),p?"":"disabled"),V=`<header><h2>${a("\u706F\u4F4D\u7F16\u8F91","Light editor")}</h2><div class="history">${I}</div></header>`,X=l&&(!_||l.roomId===_)?`<div class="selection">
  <button data-act="edit" class="current" aria-label="${a("\u7F16\u8F91\u5F53\u524D\u706F\u4F4D","Edit selected light")}">${Ia(l)}<span class="grow"><span class="name"><b>${se(Q(l))}</b>${_e("edit",15)}</span><small>${Nt(l)}<em>/</em>${hn(l)}</small></span></button>
  <div class="stepper">${Me("prev","back",a("\u4E0A\u4E00\u706F\u4F4D","Previous light"))}${Me("next","next",a("\u4E0B\u4E00\u706F\u4F4D","Next light"))}</div>
  ${Me("list","list",a("\u706F\u4F4D\u6E05\u5355","Light list"))}
 </div>
 <div class="connect">
 ${Z("devices",l.device?`<strong>${se(Bt(l.device)?.name||l.device)}</strong>${_e("down",15)}`:a("\u9009\u62E9\u8BBE\u5907","Choose device"),"link",l.device?"pale chosen":"dark")}
 ${Z("identify",a("\u9010\u706F\u8BC6\u522B","Identify"),"scan","pale")}
 </div>
 ${hi(l)?`<p class="old">${a("\u8FD9\u662F\u65E7\u706F\u4F4D\uFF0C\u8BF7\u5148\u6838\u5BF9\u56DE\u8DEF\u3002","Legacy position. Check the circuit first.")}</p>`:""}`:Z("add",a("\u5728\u8FD9\u91CC\u6DFB\u52A0\u706F\u4F4D","Add a light here"),"plus","dark wide");if(K.innerHTML=m?`${V}<section class="detail">${X}</section><section class="listArea">${vn()}</section><footer>${j}</footer>`:g==="edit"?Pa(l):g==="devices"?Ba(l):g==="identify"?Ta():g==="list"?ot(a("\u706F\u4F4D\u6E05\u5355","Light list"))+vn():Da(),g==="devices"&&(s("#search").value=B,qt()),g==="home"||g==="list"){let J=K.querySelector(".row.selected"),ae=K.querySelector(".rows");J&&ae&&(ae.scrollTop=Math.max(0,J.offsetTop-ae.clientHeight*.35))}Ua(),Pe()}function vn(){let l=S.map(m=>m.id),p=T.filter(m=>C==="all"||Ce(m)===C).sort((m,k)=>l.indexOf(m.roomId)-l.indexOf(k.roomId));return`<div class="lhead"><b>${a("\u5168\u90E8\u706F\u4F4D","All lights")} <sup>${T.length}</sup></b><button data-act="filter">${gt[C]||a("\u5168\u90E8\u72B6\u6001","All states")}${_e("down",14)}</button></div>
 <div class="scroll rows">${p.map(m=>`<button class="row ${te===m.id?"selected":""}" data-act="select" ${Oe(m.id)}>${_e(m.subtype,20)}<span>${se(Q(m))}</span>${hn(m)}</button>`).join("")||`<p class="note">${a("\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u706F\u4F4D","No matching lights")}</p>`}</div>`}function Ot(l){return Number.isFinite(l.length)?l.length:Qt(l,We(l.roomId)?.polygon||[])}function Pa(l){return ot(a("\u8C03\u6574\u706F\u4F4D","Edit light"))+`<div class="scroll inset">
 <label class="field">${a("\u706F\u4F4D\u540D\u79F0","Name")}<input type="text" id="rename" value="${se(Q(l))}" maxlength="80" autocomplete="off"></label>
 <div class="meta"><b>${se(We(l.roomId)?.name)}</b><span>${Nt(l)}</span></div>
 <div class="movebox"><div><b>${a("\u5FAE\u8C03\u4F4D\u7F6E","Adjust position")}</b><small>${a("\u6BCF\u6B21 5 \u5398\u7C73","5 cm per step")}</small></div><div class="pad">${["\u5DE6","\u4E0A","\u4E0B","\u53F3"].map((p,m)=>Me("nudge",["back","back","next","next"][m],a("\u5411"+p+"\u79FB\u52A8",["Move left","Move up","Move down","Move right"][m]),Oe(m))).join("")}</div></div>
 <p class="note">${a("\u4E5F\u53EF\u4EE5\u76F4\u63A5\u62D6\u52A8\u56FE\u4E0A\u7684\u706F\u4F4D\u3002","You can also drag lights on the map.")}</p>
 ${l.subtype==="strip"?`<label class="slider">${a("\u957F\u5EA6","Length")} <b id="len">${Ot(l).toFixed(2)} m</b><input type="range" min=".1" max="${Math.max(.1,Ft(l),Ot(l))}" step=".01" value="${Ot(l)}" id="length"></label>
 <label class="slider">${a("\u65B9\u5411","Angle")} <b id="deg">${Number(l.rotation)||0}\xB0</b><input type="range" min="-360" max="360" step="1" value="${Number(l.rotation)||0}" id="rotation"></label>`:""}
 ${Z("delete",a("\u5220\u9664\u706F\u4F4D","Delete position"),"trash","danger")}</div><footer>${Z("back",a("\u5B8C\u6210","Done"),"","dark")}</footer>`}function Ft(l){let p=(l.rotation||0)*Math.PI/180,m=0;for(let k=1;k<=400&&[-1,1].every(I=>Mi([l.position[0]+I*k*.01*Math.cos(p),l.position[1]-I*k*.01*Math.sin(p)],We(l.roomId)?.polygon||[]));k++)m=k;return Math.max(.1,Math.round(m*2-6)/100)}function Ba(l){return ot(a("\u9009\u62E9\u8BBE\u5907","Choose device"))+`<div class="deviceHead"><small class="chosenFor">${se(Q(l))}</small>
 <label class="search">${_e("search",17)}<input type="search" id="search" placeholder="${a("\u8F93\u5165\u540D\u79F0\u6216\u8BBE\u5907\u7F16\u53F7","Search by name, ID or area")}" autocomplete="off"></label>
 <div class="tabs">${[a("\u5168\u90E8","All"),a("\u672A\u4F7F\u7528","Free"),a("\u5DF2\u4F7F\u7528","In use"),a("\u79BB\u7EBF","Offline")].map((p,m)=>Z("tab",p,"","",Oe(["all","free","used","offline"][m]))).join("")}</div></div>
 <div id="devices" class="scroll"></div>
 ${l.device?`<footer>${Z("unlink",a("\u89E3\u9664\u5F53\u524D\u7ED1\u5B9A","Unlink device"),"","pale")}</footer>`:""}`}function qt(){let l=$e(),p=B.trim().toLowerCase(),m=Ne.filter(I=>{let j=nt(I.id).length;return(P==="all"||P==="free"&&!j&&!I.offline||P==="used"&&j||P==="offline"&&I.offline)&&(Tt(I)+" "+I.id+" "+I.area).toLowerCase().includes(p)}),k=I=>I.id===l.device?-10:I.offline?10:nt(I.id).length?6:I.areaId&&I.areaId===i.areaBindings?.[l.roomId]?1:2;m.sort((I,j)=>k(I)-k(j)),d(".tabs button").forEach(I=>I.classList.toggle("on",P===I.dataset.v)),s("#devices").innerHTML=m.map(I=>`<button class="device" data-act="choose" ${Oe(I.id)} ${I.offline?"disabled":""}>
 <span class="grow"><b>${se(Tt(I))}</b><small>${se(I.id)}</small>${I.area?`<small>${se(I.area)}</small>`:""}${nt(I.id).length&&I.id!==l.device?`<small>${a("\u5DF2\u7528\u4E8E","Used by ")}${se(un(I.id))}</small>`:""}</span>${I.id===l.device?_e("check"):I.offline?`<span class="offlineTag">${a("\u79BB\u7EBF","Offline")}</span>`:_e("next",15)}</button>`).join("")||`<p class="note">${a("\u6CA1\u6709\u627E\u5230\u8BBE\u5907","No matching devices")}</p>`,s("#devices").scrollTop=0}function jt(){Le="",Se=""}function qe(){return Ne.filter(l=>l.identify&&!l.offline&&!nt(l.id).length)}function Ht(l=1){jt();let p=qe(),m=p.findIndex(k=>ge===k.id);ge=p.length?p[m<0?0:(m+l+p.length)%p.length].id:""}function Ta(){let l=qe(),p=l.find(m=>m.id===ge);return p?ot(a("\u9010\u706F\u8BC6\u522B","Identify"))+`<div class="scroll inset identify">
 <div class="devicecard"><div class="idstep">${Me("lastSpot","back",a("\u4E0A\u4E00\u4E2A\u8BBE\u5907","Previous device"))}<span>${l.indexOf(p)+1} / ${l.length} ${a("\u4E2A\u53EF\u7528\u8BBE\u5907","available")}</span>${Me("nextSpot","next",a("\u4E0B\u4E00\u4E2A\u8BBE\u5907","Next device"))}</div>
 <h3>${se(Tt(p))}</h3><small>${se(p.id)}</small></div>
 <p class="note">${a("\u8BF7\u5728\u73B0\u573A\u89C2\u5BDF\u54EA\u76CF\u706F\u54CD\u5E94\u3002","Watch for the light that responds.")}</p>
 ${Z("identifyOnce",Le?a("\u518D\u6B21\u8BC6\u522B","Identify again"):a("\u8BC6\u522B\u4E00\u6B21","Identify once"),"scan","pale wide")}
 ${Le?`<p class="feedback">${Se?a("\u5DF2\u9009\u62E9 ","Selected ")+se(Q(T.find(m=>m.id===Se))):a("\u8BF7\u5728\u56FE\u4E0A\u70B9\u9009\u521A\u624D\u54CD\u5E94\u7684\u706F\u4F4D\u3002","Select its position on the map.")}</p>`:""}
 </div><footer class="idfoot">${Z("use",a("\u586B\u5165\u706F\u4F4D","Assign"),"","dark",Se?"":"disabled")}${Z("continue",a("\u586B\u5165\u5E76\u7EE7\u7EED","Assign & next"),"","primary",Se?"":"disabled")}</footer>`:ot(a("\u9010\u706F\u8BC6\u522B","Identify"))+`<p class="note inset">${a("\u6CA1\u6709\u53EF\u8BC6\u522B\u7684\u672A\u7ED1\u5B9A\u706F\u5177\u3002\u53EF\u5728\u300C\u9009\u62E9\u8BBE\u5907\u300D\u4E2D\u624B\u52A8\u7ED1\u5B9A\u3002","No unlinked light supports Identify right now. Use Choose device instead.")}</p>`}let xi;function Ra(){let l=qe().find(p=>p.id===ge);if(!l||x||!c())return Ve();xi=l.id,Fe(a("\u8BC6\u522B\u8FD9\u76CF\u706F\uFF1F","Identify this light?"),`<b>${se(l.name)}</b><p>${se(l.id)}</p><p class="note">${a("\u5C06\u5411\u8FD9\u53F0\u8BBE\u5907\u53D1\u4E00\u6B21\u8BC6\u522B\u6307\u4EE4\uFF0C\u706F\u5177\u53EF\u80FD\u95EA\u70C1\u3002\u8BF7\u5728\u73B0\u573A\u786E\u8BA4\u3002","This sends one Identify command. The light may flash. Check it in person.")}</p>`,Z("close",a("\u53D6\u6D88","Cancel"),"","pale")+Z("press",a("\u53D1\u9001\u4E00\u6B21","Send once"),"","primary"))}async function za(){let l=xi;if(!l||l!==ge||!c()||x||!qe().some(m=>m.id===l))return Ve();xi="",jt(),b=!0;let p=s("[data-act=press]");p.disabled=!0,p.textContent=a("\u53D1\u9001\u4E2D\u2026","Sending\u2026");try{if(await ha(e._hass,n,l,()=>c()&&!x&&ge===l&&g==="identify"?e._hass:null),!c()||ge!==l||x)return;Le=l,ke(),ue()}catch{u||(ke(),ue(),be(a("\u65E0\u6CD5\u8BC6\u522B\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u72B6\u6001\u548C\u6743\u9650","Check device availability and permissions.")))}finally{b=!1,x&&!u&&Ve()}}function Da(){return ot(a("\u6DFB\u52A0\u706F\u4F4D","Add light"))+`<div class="scroll inset"><div class="types">${Object.keys(Y).map(l=>Z("kind",Y[l],l,l===me?"active":"",Oe(l))).join("")}</div><p class="note">${a("\u5148\u9009\u706F\u5177\u7C7B\u578B\uFF0C\u518D\u70B9\u56FE\u4E0A\u7684\u5B89\u88C5\u4F4D\u7F6E\u3002\u653E\u597D\u540E\u53EF\u4EE5\u6539\u540D\u6216\u62D6\u52A8\u5FAE\u8C03\u3002","Choose a type and tap the map. You can rename the light or drag it into position.")}</p></div><footer>${Z("back",a("\u53D6\u6D88\u6DFB\u52A0","Cancel"),"","pale")}</footer>`}function vi(l,p,m=!1){let k=T.find(V=>V.id===l);if(!k)return;let I=m?qe():[],j=I[(I.findIndex(V=>V.id===p)+1)%I.length]?.id;if(p&&Bt(p)?.offline)return be(a("\u8BBE\u5907\u79BB\u7EBF\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9","This device is offline"));vt(()=>{te=l,k.device=p},!1,m?"identify":"home"),m&&(jt(),ge=j||"",qe().some(V=>V.id===ge)||Ht(),ue()),be(p?a("\u5DF2\u586B\u5165"+Q(k)+"\uFF0C\u8BF7\u6838\u5BF9\u540E\u4FDD\u5B58","Assigned to "+Q(k)+". Review to save."):a("\u5DF2\u6682\u65F6\u89E3\u9664\u7ED1\u5B9A","Unlinked. Review to save."))}function Na(l){let p=$e(),m=p.position.slice();m[l===0||l===3?0:1]+=(l<2?-1:1)*.05,_n(p,m)}let _i=l=>l.map(p=>Math.round(p*100)/100),yi=l=>S.find(p=>Mi(l,p.polygon,!1));function _n(l,p){let m=_i(p),k=yi(m);if(!k)return Pe(),be(a("\u8BF7\u628A\u706F\u4F4D\u653E\u5728\u6237\u578B\u5185","Place the light inside a room"));if(T.some(I=>l.id!==I.id&&Math.hypot(m[0]-I.position[0],m[1]-I.position[1])<.08))return Pe(),be(a("\u8FD9\u91CC\u5DF2\u7ECF\u6709\u4E00\u4E2A\u706F\u4F4D\u4E86","A light is already here"));vt(()=>{l.position=m,l.roomId=k.id,te=l.id,l.length&&(l.length=Math.min(Ft(l),l.length))},!0,g==="edit"?"edit":"home")}function Oa(l){l=_i(l);let p=yi(l);if(!p)return be(a("\u8BF7\u5728\u623F\u95F4\u5185\u70B9\u9009\u4F4D\u7F6E","Select a position inside a room"));if(T.some(I=>Math.hypot(l[0]-I.position[0],l[1]-I.position[1])<.08))return be(a("\u8FD9\u91CC\u5DF2\u7ECF\u6709\u4E00\u4E2A\u706F\u4F4D\u4E86","A light is already here"));let m=1,k=(Q(p)+a(""," ")+Y[me]).slice(0,70);for(;T.some(I=>I.name===k+" "+m);)m++;vt(()=>{te="lamp_"+Date.now().toString(36)+"_"+ ++W+"_"+Math.random().toString(36).slice(2,9),T.push({id:te,kind:"light",name:k+" "+m,subtype:me,position:_i(l),elevation:me==="floor"?1.5:Math.round(pn()*100)/100,roomId:p.id,device:""})},!0,"edit")}function _t(l,p=!1){let m=T.find(k=>k.id===l);if(!(!m||u||b||!N.hidden)){if(g==="identify"){if(Le!==ge||!Le)return be(a("\u8BF7\u5148\u53D1\u9001\u8BC6\u522B\u6307\u4EE4","Send Identify first"));if(m.device)return be(a("\u8FD9\u4E2A\u706F\u4F4D\u5DF2\u6709\u7ED1\u5B9A\uFF0C\u8BF7\u9009\u62E9\u672A\u7ED1\u5B9A\u7684\u706F\u4F4D","Choose an unlinked position"));Se=l,ue();return}if(g==="add")return be(a("\u8BF7\u9009\u62E9\u4E00\u4E2A\u7A7A\u4F4D","Choose an empty position"));te=l,_&&m.roomId!==_?(_=m.roomId,A.focusRoom(_)):gi.some(k=>k.id===l)||(_=m.roomId,A.focusRoom(_)),C!=="all"&&Ce(m)!==C&&(C="all"),Ae(g==="edit"&&!p?"edit":g==="devices"?"devices":"home")}}function Fa(){Fe(a("\u7B5B\u9009\u706F\u4F4D","Filter positions"),Object.entries({all:a("\u5168\u90E8\u72B6\u6001","All states"),...gt}).map(([l,p])=>Z("legend",p+"<span>"+T.filter(m=>l==="all"||Ce(m)===l).length+"</span>",C===l?"check":"","option",Oe(l))).join(""))}function qa(l){if(l===$.id)return ke();if(bt().length)return ke(),be(a("\u8BF7\u5148\u6838\u5BF9\u5E76\u4FDD\u5B58\u672C\u5C42\u7684\u4FEE\u6539","Review and save this floor first."));let p=y.find(m=>m.id===l);p&&($=p,S=$.rooms||[],R=Q($),O=L(E()),U=L(pi($)),T=Lt(U),te=(T.find(m=>!m.device&&!hi(m))||T[0])?.id||"",_="",C="all",ee=[],oe=[],A.setPlan(zt(),{keepCamera:!1}),Ge(M,!0),Ae("home"))}function ja(){Fe(a("\u67E5\u770B\u623F\u95F4","View room"),(y.length>1?y.map(l=>Z("floor",se(Q(l)),l===$?"check":"top","option",Oe(l.id))).join(""):"")+[{id:"",name:R+a("\u5168\u666F"," overview")},...S].map(l=>Z("focus",se(l.name)+"<span>"+T.filter(p=>!l.id||l.id===p.roomId).length+" "+a("\u4E2A\u706F\u4F4D","lights")+"</span>",_===l.id?"check":"","option",Oe(l.id))).join(""))}function Ha(){Fe(a("\u706F\u4F4D\u7F16\u8F91","Light editor"),yt("undo","undo",a("\u64A4\u9500","Undo"),!ee.length)+yt("redo","redo",a("\u91CD\u505A","Redo"),!oe.length)+yt("list","list",a("\u706F\u4F4D\u6E05\u5355","Light list"))+yt("review","check",a("\u6838\u5BF9\u4FEE\u6539","Review"),!bt().length)+yt("exit","back",a("\u8FD4\u56DE\u8BBE\u5907\u7ED1\u5B9A","Back to bindings")))}function yt(l,p,m,k){return Z(l,m,p,"option",k?"disabled":"")}function Ge(l,p=!1){A.flat&&l==="iso"||(p&&(_="",A.focusRoom(null)),M=l,A.setViewMode(l==="iso"?"isometric":"top",{instant:!0}),A.setCamera({zoom:_?1:M==="iso"?.918:.967}),xn())}function yn(l,p){let m=$e(),k=T.indexOf(m);switch(!N.hidden&&["list","undo","redo"].includes(l)&&ke(),l){case"exit":return Ea();case"discard":return o();case"iso":case"top":return Ge(l);case"north":return Ge("top");case"minus":case"plus":return A.zoomBy(l==="plus"?1.25:.8);case"fit":return Ge(M,!0);case"rooms":return ja();case"floor":return qa(p);case"focus":return _=p,A.focusRoom(p||null),p?m?.roomId!==p&&(te=T.find(I=>I.roomId===p)?.id||te):Ge(M),ke(),["edit","devices"].includes(g)&&$e()?.roomId!==_?Ae("home"):ue();case"menu":return Ha();case"close":return ke();case"list":case"add":case"edit":case"devices":return Ae(l);case"legend":return C=C===p?"all":p,ke(),ue();case"filter":return Fa();case"back":return Ae("home");case"select":return _t(p,!0);case"next":case"prev":return _t(T[(k+(l==="next"?1:-1)+T.length)%T.length].id);case"choose":return vi(te,p);case"unlink":return vi(te,"");case"tab":return P=p,qt();case"identify":return ge="",Ht(),Ae("identify");case"lastSpot":case"nextSpot":return Ht(l==="nextSpot"?1:-1),ue();case"identifyOnce":return Ra();case"press":return za();case"use":case"continue":if(Se&&Le===ge&&qe().some(I=>I.id===ge))return vi(Se,ge,l==="continue");break;case"delete":return Fe(a("\u5220\u9664\u706F\u4F4D\uFF1F","Delete this position?"),`<p>${a("\u5C06\u4ECE\u8349\u7A3F\u4E2D\u79FB\u9664\u300C"+se(Q(m))+"\u300D\u3002\u5B9E\u9645\u8BBE\u5907\u4E0D\u4F1A\u88AB\u5220\u9664\u3002","Remove "+se(Q(m))+" from the draft? The physical device will stay in HA.")}</p>`,Z("close",a("\u53D6\u6D88","Cancel"),"","pale")+Z("remove",a("\u5220\u9664\u706F\u4F4D","Delete position"),"","red"));case"remove":return vt(()=>{T.splice(k,1),te=T[Math.min(k,T.length-1)]?.id||""},!0);case"kind":return me=p,ue();case"nudge":return Na(+p);case"undo":return gn(ee,oe);case"redo":return gn(oe,ee);case"review":return mn();case"save":return Ma()}}r.addEventListener("click",l=>{if(b)return;let p=l.target.closest("[data-act]");p&&!p.disabled&&yn(p.dataset.act,p.dataset.v),l.target===N&&!b&&ke()}),r.addEventListener("input",l=>{let p=l.target;p.id==="search"&&(B=p.value,qt()),(p.id==="length"||p.id==="rotation")&&(s("#deg").textContent=s("#rotation").value+"\xB0",s("#len").textContent=(+s("#length").value).toFixed(2)+" m",Pe())}),r.addEventListener("change",l=>{let{id:p,value:m}=l.target,k=$e();if(k){if(p==="rename"){if(!m.trim())return l.target.value=Q(k),be(a("\u8BF7\u8F93\u5165\u706F\u4F4D\u540D\u79F0","Enter a name"));m.trim()!==k.name&&(ee.push(bi()),oe=[],k.name=m.trim(),Pe())}(p==="length"||p==="rotation")&&vt(()=>{k[p]=+m,k.length&&(k.length=Math.min(Ft(k),k.length))},!0,"edit")}}),r.addEventListener("keydown",l=>{if(!(b||l.isComposing)){if(l.key==="Escape"&&(N.hidden?g!=="home"?Ae("home"):Ge(M,!0):ke()),l.key==="Enter"&&l.target.id==="rename"&&l.target.blur(),l.key==="Tab"&&!N.hidden){let p=[...F.querySelectorAll("button:not(:disabled),input")];l.shiftKey&&r.activeElement===p[0]?(l.preventDefault(),p.at(-1)?.focus()):!l.shiftKey&&r.activeElement===p.at(-1)&&(l.preventDefault(),p[0]?.focus())}(l.metaKey||l.ctrlKey)&&l.key.toLowerCase()==="z"&&l.target.tagName!=="INPUT"&&N.hidden&&(l.preventDefault(),yn(l.shiftKey?"redo":"undo"))}});let Ut=(l,p,m)=>Math.max(p,Math.min(l,m)),Yt=new Map;function Ua(){H.innerHTML="",Yt.clear();for(let l of T){let p=document.createElement("button"),m=l.id===(g==="identify"?Se:te);p.className="pin "+Ce(l)+(m?" active":"")+(C!=="all"&&Ce(l)!==C&&!m?" faded":""),p.dataset.id=l.id,p.title=Q(l)+" / "+gt[Ce(l)],p.setAttribute("aria-label",p.title),p.setAttribute("aria-pressed",m);let k=l.subtype==="spots"&&Q(l).match(/\d+$/)?.[0];p.innerHTML=`<i>${Ce(l)==="shared"?_e("warn",14):Ce(l)==="offline"?_e("offline",14):l.device?_e("check",14):k||_e("plus",14)}</i>`,p.addEventListener("click",I=>{I.detail||_t(l.id)}),H.append(p),Yt.set(l.id,p)}}function Pe(){let l=G.clientWidth,p=G.clientHeight;if(!l||!p)return;let m=l<470||p<390?15:18,k=[],I=Math.max(0,Math.round((G.getBoundingClientRect().right-s("#maphead").getBoundingClientRect().right)*l/(G.getBoundingClientRect().width||l))-parseFloat(getComputedStyle(ne).getPropertyValue("--p")||"0")||0);for(let X of gi){let J=Yt.get(X.id);if(!J)continue;let ae=X.x*l,re=X.y*p;Number.isFinite(ae+re)&&k.push({x:ae,y:re,ox:ae,oy:re,el:J,id:X.id})}for(let X=0;X<12;X++)for(let J=0;J<k.length;J++){let ae=k[J];for(let re of k.slice(J+1)){let xe=ae.x-re.x||.02,Ke=ae.y-re.y||.01,Ze=Math.hypot(xe,Ke);if(Ze>=2*m)continue;let Qe=(2*m-Ze)/Ze*.5;ae.x+=xe*Qe,ae.y+=Ke*Qe,re.x-=xe*Qe,re.y-=Ke*Qe}ae.x=Ut(ae.x,m+2,l-m-I-2),ae.y=Ut(ae.y,m+2,p-m-2)}for(let[X,J]of Yt)J.hidden=!k.some(ae=>ae.id===X);let j="";if(g==="edit"&&$e()?.subtype==="strip"&&A&&s("#length")){let X=$e(),J=+s("#rotation").value*Math.PI/180,ae=Math.min(+s("#length").value,Ft({...X,rotation:+s("#rotation").value}))/2,re=[-1,1].map(xe=>A.project(X.position[0]+xe*Math.cos(J)*ae,Dt(X),X.position[1]-xe*Math.sin(J)*ae));j+=`<line x1="${re[0].x*l}" y1="${re[0].y*p}" x2="${re[1].x*l}" y2="${re[1].y*p}" style="stroke:#fc581d;stroke-width:4;stroke-linecap:round"/>`,j+=re.map(xe=>`<circle cx="${xe.x*l}" cy="${xe.y*p}" r="4" style="fill:#fc581d"/>`).join("")}let V=s("#label");V.hidden=!0;for(let X of k){let{el:J,id:ae,x:re,y:xe,ox:Ke,oy:Ze}=X;if(!(ie?.moved&&ie.id===ae)&&(J.style.left=re+"px",J.style.top=xe+"px",Math.hypot(Ke-re,Ze-xe)>3&&(j+=`<line x1="${re}" x2="${Ke}" y1="${xe}" y2="${Ze}"/><circle cx="${Ke}" cy="${Ze}" r="1.8"/>`),ae===te&&g!=="identify"&&g!=="add"&&l>530&&p>355&&!ie?.moved)){let Qe=$e();if(!Qe)continue;V.hidden=!1,V.textContent=Q(Qe);let $i=!(re>l/2),Gt=V.offsetWidth,wt=Ut($i?re-Gt-44:re+44,6,l-Gt-6),Ci=Ut(xe-24,21,p-21);V.style.left=wt+"px",V.style.top=Ci+"px";let Ai=$i?wt+Gt:wt;if(Math.abs(Ai-re)<24||k.some(Kt=>Kt!==X&&Math.abs(Kt.y-Ci)<28&&Kt.x>wt-13&&Kt.x<wt+Gt+13)){V.hidden=!0;continue}j+=`<path d="M${re},${xe} L${Ai+($i?18:-18)},${Ci} H${Ai}" class="leader"/>`}}s("#lines").innerHTML=j}function wn(l,p){gi=l,s("#compass svg").style.transform="rotate("+p+"deg)",Pe()}function wi(l,p=0){let m=w.getBoundingClientRect();return A.unproject((l.clientX-m.left)/m.width,(l.clientY-m.top)/m.height,p)}function Wt(){ie=null,De=null,Pe()}function Ya(){w.addEventListener("pointerdown",l=>{if(!(g!=="add"||l.button!==0)){if(!l.isPrimary){De=null;return}De={x:l.clientX,y:l.clientY,id:l.pointerId}}},!0),w.addEventListener("pointerup",l=>{if(!De||g!=="add")return;let p=De;De=null,p.id===l.pointerId&&Math.hypot(p.x-l.clientX,p.y-l.clientY)<6&&Oa(wi(l))}),w.addEventListener("pointercancel",Wt)}H.addEventListener("pointerdown",l=>{let p=l.target.closest(".pin");if(!p||l.button!==0||ie||!l.isPrimary)return;let m=T.find(k=>k.id===p.dataset.id);H.setPointerCapture(l.pointerId),ie={a:m,id:m.id,el:p,p:l.pointerId,x:l.clientX,y:l.clientY,origin:wi(l,Dt(m)),moved:!1}}),H.addEventListener("pointermove",l=>{if(!ie||ie.p!==l.pointerId||!["home","edit","list"].includes(g))return;let{el:p,a:m,origin:k}=ie;if(!ie.moved&&Math.hypot(l.clientX-ie.x,l.clientY-ie.y)<6)return;ie.moved=!0,p.classList.add("moving");let I=wi(l,Dt(m));ie.pos=m.position.map((X,J)=>Math.round((X+I[J]-k[J])*20)/20);let j=A.project(ie.pos[0],Dt(m),ie.pos[1]);p.style.left=j.x*100+"%",p.style.top=j.y*100+"%",s("#label").hidden=!0;let V=yi(ie.pos);p.classList.toggle("invalid",!V),s("#hint").hidden=!1,s("#hint").textContent=V?a("\u79FB\u81F3"+Q(V)+" / \u677E\u624B\u653E\u7F6E","Release to move to "+Q(V)):a("\u677E\u624B\u53D6\u6D88","Release to cancel")}),H.addEventListener("pointerup",l=>{if(!ie||ie.p!==l.pointerId)return;let{a:p,moved:m,pos:k}=ie;ie=null,m?(ue(),_n(p,k)):_t(p.id)});for(let l of["pointercancel","lostpointercapture"])H.addEventListener(l,()=>{ie&&(Wt(),ue())});r.addEventListener("pointerdown",l=>{!l.isPrimary&&ie&&(Wt(),ue())},!0);for(let l of d("[data-i]"))l.innerHTML=_e(l.dataset.i);try{if(!window.WebGL2RenderingContext)throw Error("2D");A=je(w,zt(),{floorId:$.id,onProject:wn,onLightToggle:l=>{g!=="add"&&_t(l)},viewMode:"isometric"})}catch{let l=w.cloneNode();w.replaceWith(l),w=l,A=la(w,zt(),wn,$.id),M="top",s("[data-act=iso]").disabled=!0}Ya(),Ge(M),Ae("home");let ki,Si;function Vt(){(ie||De)&&(Wt(),ue()),cancelAnimationFrame(ki),ki=requestAnimationFrame(()=>{A.resize(),Pe()}),clearTimeout(Si),Si=setTimeout(()=>{A.resize(),Pe()},350)}let kn=new ResizeObserver(Vt);kn.observe(G);let Sn=[[window,"resize"],[window,"orientationchange"],[window,"pageshow"],[window.visualViewport,"resize"],[document,"visibilitychange"]];for(let[l,p]of Sn)l?.addEventListener(p,Vt);return Vt(),q.focus({preventScroll:!0}),{invalidate:Ve,sync(){if(!c())return Ve();if(t.lang!==a("zh-Hans","en")&&!b&&!ie&&!De&&N.hidden){let m=[...K.querySelectorAll("input[id]")].map(k=>({id:k.id,value:k.value,focused:r.activeElement===k,start:k.selectionStart,end:k.selectionEnd}));ue();for(let{id:k,value:I,focused:j,start:V,end:X}of m){let J=r.getElementById(k);J&&(J.value=I,j&&(J.focus({preventScroll:!0}),V!=null&&J.setSelectionRange(V,X)))}}let l=ft(e._hass,n);if(it(l,Ne))return;let p=Ne;if(Ne=l,bn(),!(b||ie||!N.hidden))if(g==="devices"){let m=s("#devices").scrollTop;qt(),s("#devices").scrollTop=m}else g==="identify"?(qe().some(m=>m.id===ge)||Ht(),ue()):(g==="home"||g==="list")&&(it(p.map(m=>[m.name,m.offline]),Ne.map(m=>[m.name,m.offline]))||ue())},dispose(){u=!0,kn.disconnect();for(let[l,p]of Sn)l?.removeEventListener(p,Vt);cancelAnimationFrame(ki),clearTimeout(Si),clearTimeout(mt),A.dispose(),t.remove()}}}var ui=e=>String(e??"").replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),fi=(e,t="id")=>new Map(e.map(i=>[i[t],i])),ma=e=>Object.fromEntries([...e].filter(([,t])=>t.value).map(([t,i])=>[t,i.value])),mi=(e,t)=>e?.name||t;function rn(e,t){let i=new Map,n=new Map;for(let[o]of e){let a=t(o);i.set(o,a),n.set(a,(n.get(a)||0)+1)}return o=>n.get(i.get(o))>1?`${i.get(o)} (${o})`:i.get(o)||o}function ga(e,t,i,n,o,a,r,s){let d=new Map,h=document.createElement("select");h.className="ctrl",h.add(new Option(r,""));for(let[f,c]of i)h.add(new Option(s(c,f),f));for(let[f]of t){let c=document.createElement("label");c.className="link-row";let u=h.cloneNode(!0);u.setAttribute(o,f);let b=Object.hasOwn(n,f)?n[f]:"";b&&!i.has(b)&&u.add(new Option(b,b)),u.value=b;let x=document.createElement("b");x.textContent=a(f),c.append(x,u,document.createElement("small")),e.append(c),d.set(f,u)}return d}function ba(e,t){let i=e._tr.bind(e),n=e._activePlanId;if(!n){t.innerHTML=`<div class="tab-intro">${i("\u8BF7\u5148\u4FDD\u5B58\u6237\u578B\uFF0C\u518D\u7ED1\u5B9A\u706F\u5177\u3002","Save your plan before linking lights.")}</div>`;return}let o=e._controller.plan,a=o.floors||[],r=fi(a.flatMap(w=>w.rooms||[])),s=fi(a.flatMap(w=>(w.deviceAnchors||[]).filter(A=>A.kind==="light"))),d=fi(e._haContext.areas||[],"area_id"),h=fi((e._haContext.entities||[]).filter(w=>["light","switch"].includes(w.domain)),"entity_id"),f={areaBindings:{...e._areaBindings},entityBindings:{...e._bindings}},c={anchors:new Set,rooms:new Set},u=new Map,b=rn(r,w=>mi(r.get(w),w)),x=rn(d,w=>mi(d.get(w),w)),v=rn(s,w=>{let A=s.get(w),M=mi(A,w),g=b(A?.roomId);return g&&!M.startsWith(g)?`${g} / ${M}`:M}),y=(w,A)=>w?.name&&w.name!==A?`${w.name}  (${A})`:A,$={area:b,light:v},S=w=>t.querySelector(w);t.innerHTML=`
    <section class="card link-tools">
      <h3>${i("\u706F\u5149\u7ED1\u5B9A","Light links")}<span id="linkCount"></span></h3>
      <button class="btn primary" id="openLightMap">${i("\u56FE\u4E0A\u7F16\u8F91\u706F\u4F4D","Edit on map")}</button>
      <div class="link-actions">
        <button class="btn" id="suggestBtn">${i("\u81EA\u52A8\u5339\u914D","Suggest")}</button>
        <button class="btn" id="identifyLights">${i("\u9010\u706F\u8BC6\u522B","Identify")}</button>
        <button class="btn primary" id="saveBindBtn">${i("\u6838\u5BF9\u4FEE\u6539","Review")}</button>
      </div>
      <small id="linkStatus" role="status"></small>
    </section>
    <section class="card link-list" id="linkLights"><h3>${i("\u706F\u4F4D\u4E0E\u8BBE\u5907","Lights and devices")}</h3>
      ${s.size?"":`<small>${i("\u8FD8\u6CA1\u6709\u706F\u4F4D\u3002\u8BF7\u5148\u5728\u6237\u578B\u4E2D\u6DFB\u52A0\u706F\u4F4D\u3002","Add light positions to your plan first.")}</small>`}
    </section>
    <section class="card link-list" id="linkRooms"><h3>${i("\u623F\u95F4\u4E0E\u533A\u57DF","Rooms and areas")}</h3></section>`,S("#openLightMap").onclick=()=>e._openLightMap();let R=S("#saveBindBtn"),E=S("#suggestBtn"),L=S("#identifyLights"),O=ga(S("#linkLights"),s,h,f.entityBindings,"data-entity-anchor",v,i("\u672A\u7ED1\u5B9A","Not linked"),(w,A)=>(Ie(w,e._hass.states)?"":i("\u79BB\u7EBF / ","Offline / "))+y(w,A)),z=ga(S("#linkRooms"),r,d,f.areaBindings,"data-area-room",b,i("\u672A\u5206\u914D\u533A\u57DF","No area"),(w,A)=>x(A)),q=()=>({areaBindings:ma(z),entityBindings:ma(O)}),G=()=>({rooms:r,anchors:s,areas:d,entities:h,states:e._hass.states}),K=()=>R.isConnected&&e._controller?.plan===o&&e._activePlanId===n&&e._mode==="edit"&&e._tab==="bindings"&&!e._screenName&&e._isAdmin(),H=()=>K()&&e._online&&!e._loadError&&!e._committing&&!e._loadingSeq&&!e._remoteChanged&&!e._bindingsPending,ne=()=>e._toast(i("\u8BF7\u5148\u540C\u6B65\u6237\u578B\u548C\u8BBE\u5907\uFF0C\u518D\u91CD\u8BD5\u3002","Sync plans and devices before trying again.")),F=({warn:w,shared:A=[]})=>w.map(M=>({offline:i("\u8BBE\u5907\u4E0D\u53EF\u7528","Device unavailable"),shared:i(`\u4E0E${A.map(g=>`\u300C${v(g)}\u300D`).join("\u3001")}\u5171\u7528\u540C\u4E00\u8BBE\u5907`,"Shares a device with "+A.map(v).join(", ")),otherArea:i("\u8BBE\u5907\u5728\u53E6\u4E00\u4E2A\u533A\u57DF","Device is in a different area"),switch:i("\u8BF7\u786E\u8BA4\u8FD9\u4E2A\u5F00\u5173\u53EA\u63A7\u5236\u7167\u660E","Check that this switch controls lighting only"),special:i("\u8BF7\u6838\u5BF9\u8BBE\u5907\u7528\u9014\u548C\u63A7\u5236\u8303\u56F4","Check the device and what it controls"),legacy:i("\u8FD9\u662F\u65E7\u706F\u4F4D\uFF0C\u8BF7\u786E\u8BA4\u4ECD\u5728\u4F7F\u7528","Check that this older position is still in use")})[M]).join(i("\u3002",". "));function N(w){let A=q(),{changes:M,warnings:g,blocked:_}=ci(f,A,G());e._formDirty=M.length>0,R.disabled=!e._formDirty;let C=Object.keys(A.entityBindings).length;S("#linkCount").textContent=i(`\u5DF2\u9009 ${C} / ${s.size}`,`${C} / ${s.size} selected`),S("#linkStatus").textContent=_?i("\u65B0\u9009\u7684\u8BBE\u5907\u6216\u533A\u57DF\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u3002","A new selection is unavailable. Choose another."):w||(M.length?i(`${M.length} \u9879\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58\u3002`,`Unsaved changes: ${M.length}`):i("\u81EA\u52A8\u5339\u914D\u53EA\u586B\u7A7A\u4F4D\u3002\u540C\u540D\u706F\u5177\u53EF\u9010\u4E2A\u8BC6\u522B\u3002","Suggestions fill empty fields. Identify similar lights one at a time."));for(let[P,B]of O){let W=u.get(P),Y=B.nextElementSibling;Y.classList.toggle("link-warning",g.has(P)),Y.textContent=g.has(P)?F(g.get(P)):W==="name_area"?i("\u540D\u79F0\u548C\u533A\u57DF\u76F8\u7B26","Name and area match"):W==="name_only"?i("\u4EC5\u540D\u79F0\u76F8\u7B26\uFF0C\u8BF7\u6838\u5BF9\u4F4D\u7F6E","Name only. Check the location."):""}for(let[P,B]of z)B.nextElementSibling.textContent=B.value&&!d.has(B.value)?i("\u533A\u57DF\u4E0D\u53EF\u7528","Area unavailable"):"";e._updateSyncNotice()}for(let[w,A]of z)A.onchange=()=>{c.rooms.add(w);for(let[M,g]of s)g.roomId===w&&u.delete(M);N()};for(let[w,A]of O)A.onchange=()=>{c.anchors.add(w),u.delete(w),N()};N(),E.onclick=async()=>{if(!H())return ne();E.disabled=!0;try{if(!await e._flushDraft()||!H())return;let w=await e._hass.callWS({type:"house_control/bindings/suggest",plan_id:n,area_bindings:q().areaBindings});if(!H()||!e.shadowRoot.getElementById("modalBackdrop").hidden)return;let A=da(w,{...G(),links:q(),touched:c});for(let[_,C]of A.rooms)z.get(_).value=C;for(let[_,{entityId:C,reason:P}]of A.anchors)O.get(_).value=C,u.set(_,P);let M=A.anchors.size,g=A.rooms.size;N(M+g?i(`\u5DF2\u586B\u5165 ${M} \u4E2A\u706F\u4F4D\u3001${g} \u4E2A\u533A\u57DF\uFF0C\u8BF7\u6838\u5BF9\u3002`,`Suggested lights: ${M}. Areas: ${g}. Review before saving.`):i("\u6CA1\u6709\u627E\u5230\u80FD\u786E\u5B9A\u7684\u5339\u914D\u9879\u3002\u53EF\u9010\u706F\u8BC6\u522B\u6216\u624B\u52A8\u9009\u62E9\u3002","No clear matches. Identify lights or select them manually."))}catch{K()&&e._toast(i("\u5339\u914D\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Could not load suggestions. Try again."))}finally{E.disabled=!1}},L.disabled=!s.size||![...h.values()].some(w=>w.domain==="light"),L.onclick=()=>{if(!H())return ne();El(e,{tr:i,entities:h,areas:d,lights:O,anchorName:v,deviceName:y,ready:H,stale:ne})},R.onclick=async()=>{if(!H())return ne();if(!await e._flushDraft()||!H())return;let w=q(),A=ci(f,w,G());if(!A.changes.length||A.blocked)return N();let M=e._serverRevision;Il(e,{tr:i,...A,names:$,areaName:x,entities:h,deviceName:y,warningText:F,reasons:u},async()=>{if(!H()||e._serverRevision!==M)return ne();if(ci(f,w,G()).blocked)return N();await Ml(e,{planId:n,revision:M,before:f,after:w,current:K,tr:i})})}}function Il(e,{tr:t,changes:i,names:n,areaName:o,entities:a,deviceName:r,warnings:s,warningText:d,reasons:h},f){let c=($,S)=>{let R=i.filter(L=>L.kind===$);if(!R.length)return"";let E=L=>$==="light"?r(a.get(L),L):o(L);return`<section><h3>${S}</h3>${R.map(({id:L,from:O,to:z})=>`
      <div class="link-diff">
        <b>${ui(n[$](L))}</b>
        <div>${O?`<del>${ui(E(O))}</del>`:""}
        <span>${z?ui(E(z)):t("\u89E3\u9664\u7ED1\u5B9A","Unlink")}</span></div>
        ${$==="light"&&h.get(L)==="name_only"?`<small>${t("\u4EC5\u540D\u79F0\u76F8\u7B26\uFF0C\u8BF7\u6838\u5BF9\u4F4D\u7F6E","Name only. Check the location.")}</small>`:""}
      </div>`).join("")}</section>`},u=ca(s),b=({ids:$,warn:S})=>{let R=$.map(n.light);return S.includes("shared")?t(`${R.map(E=>`\u300C${E}\u300D`).join("\u3001")}\u9009\u4E86\u540C\u4E00\u53F0\u8BBE\u5907\u3002`,`${R.join(", ")} will control the same device.`):t(`\u300C${R[0]}\u300D${d({warn:S})}\u3002`,`${R[0]} \u2014 ${d({warn:S})}.`)},x=e._openModal(`
    <div class="modal-head"><h2>${t("\u6838\u5BF9\u7ED1\u5B9A","Review links")}</h2></div>
    <div class="modal-body link-dialog">
      <small>${t("\u4FDD\u5B58\u540E\uFF0C\u5DE5\u4F5C\u53F0\u548C\u5DF2\u53D1\u5E03\u7684\u5361\u7247\u4F1A\u7ACB\u5373\u4F7F\u7528\u65B0\u7ED1\u5B9A\u3002\u706F\u5149\u72B6\u6001\u4E0D\u53D8\u3002","Studio and published cards will use these links immediately. Saving leaves lights as they are.")}</small>
      ${u.length?`<section class="link-alert">
        ${u.map($=>`<div>${ui(b($))}</div>`).join("")}
        <label><input id="ackBindings" type="checkbox">${t("\u6211\u5DF2\u6838\u5BF9\uFF0C\u4FDD\u7559\u8FD9\u4E9B\u9009\u62E9","I\u2019ve checked these links and want to keep them.")}</label>
      </section>`:""}
      ${c("light",t("\u706F\u4F4D\u4E0E\u8BBE\u5907","Lights and devices"))}
      ${c("area",t("\u623F\u95F4\u4E0E\u533A\u57DF","Rooms and areas"))}
    </div>
    <div class="modal-foot">
      <button class="btn subtle" data-modal-close>${t("\u8FD4\u56DE\u4FEE\u6539","Back")}</button>
      <button id="confirmBindings" class="btn primary" ${u.length?"disabled":""}>${t("\u4FDD\u5B58\u7ED1\u5B9A","Save links")}</button>
    </div>`),v=x.querySelector("#ackBindings"),y=x.querySelector("#confirmBindings");v&&(v.onchange=()=>{y.disabled=!v.checked}),x.querySelector("[data-modal-close]").focus(),y.onclick=async()=>{!y.isConnected||v&&!v.checked||(y.disabled=!0,e._closeModal(),await f())}}async function Ml(e,{planId:t,revision:i,before:n,after:o,current:a,tr:r}){let s=e.shadowRoot.getElementById("appShell");e._committing=!0,s.inert=!0;try{let d=await e._hass.callWS({type:"house_control/bindings/save",plan_id:t,expected_revision:i,expected_area_bindings:n.areaBindings,expected_entity_bindings:n.entityBindings,area_bindings:o.areaBindings,entity_bindings:o.entityBindings});if(!a())return;if(!on(d?.areaBindings,o.areaBindings)||!on(d?.entityBindings,o.entityBindings))throw new Error("Unexpected binding snapshot");e._areaBindings=d.areaBindings,e._bindings=d.entityBindings,e._hasStaleBindings=d.hasStaleBindings===!0,e._formDirty=!1,e._remoteChanged=!1,e._bindingsPending=null,e._rebuildLightState(),e._updateSyncNotice(),e._toast(r("\u5DF2\u4FDD\u5B58\u7ED1\u5B9A","Links saved"))}catch(d){a()&&(e._remoteChanged=d?.code==="REVISION_CONFLICT",e._invalidateBindings(),e._updateSyncNotice(),e._toast(d?.code==="REVISION_CONFLICT"?r("\u7ED1\u5B9A\u5DF2\u5728\u522B\u5904\u4FEE\u6539\uFF0C\u8BF7\u540C\u6B65\u540E\u518D\u6838\u5BF9\u3002","Links changed elsewhere. Sync and review again."):d?.code==="invalid_input"?r("\u8BBE\u5907\u6216\u533A\u57DF\u5DF2\u4E0D\u53EF\u7528\uFF0C\u672A\u4FDD\u5B58\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002","A device or area is unavailable. Reload before trying again."):r("\u65E0\u6CD5\u786E\u8BA4\u4FDD\u5B58\u7ED3\u679C\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u5E76\u91CD\u65B0\u540C\u6B65\u3002","Could not verify the save. Check devices and sync again.")));return}finally{s.inert=!!e._screenName,e._committing=!1}await e._flow("guide",t)}function El(e,{tr:t,entities:i,areas:n,lights:o,anchorName:a,deviceName:r,ready:s,stale:d}){let h=new Set([...o.values()].map(w=>w.value)),f=w=>(h.has(w.entity_id)?4:0)+(tt(w,e._hass.states)?0:Ie(w,e._hass.states)?1:2),c=[...i.values()].filter(w=>w.domain==="light").sort((w,A)=>f(w)-f(A)||w.entity_id.localeCompare(A.entity_id,"en",{numeric:!0})),u=e._openModal(`
    <div class="modal-head"><h2>${t("\u9010\u706F\u8BC6\u522B","Identify lights")}</h2><small id="deviceNumber"></small></div>
    <div class="modal-body link-dialog">
      <label>${t("\u9009\u62E9\u706F\u5177","Choose a light")}<select class="ctrl" id="identifyDevice"></select></label>
      <small id="deviceInfo"></small>
      <div class="link-actions">
        <button class="btn" id="prevDevice">${t("\u4E0A\u4E00\u76CF","Previous")}</button>
        <button class="btn" id="identifyOnce">${t("\u8BC6\u522B\u8FD9\u76CF\u706F","Identify")}</button>
        <button class="btn" id="nextDevice">${t("\u4E0B\u4E00\u76CF","Next")}</button>
      </div>
      <small role="status" id="identifyStatus"></small>
      <div class="link-alert" id="verifyDevice" hidden>
        <div></div>
        <button class="btn primary" id="confirmIdentify">${t("\u786E\u8BA4\u8BC6\u522B\u4E00\u6B21","Confirm once")}</button>
      </div>
      <label>${t("\u5B83\u5728\u54EA\u4E2A\u706F\u4F4D\uFF1F","Where is this light?")}<select class="ctrl" id="identifyAnchor"></select></label>
      <small>${t("\u9009\u597D\u706F\u4F4D\u540E\uFF0C\u56DE\u5230\u7ED1\u5B9A\u9875\u7EDF\u4E00\u6838\u5BF9\u548C\u4FDD\u5B58\u3002","Review and save your selection back in the links panel.")}</small>
    </div>
    <div class="modal-foot link-footer">
      <button class="btn subtle" data-modal-close>${t("\u8FD4\u56DE","Back")}</button>
      <button id="useAndNext" class="btn subtle" disabled>${t("\u586B\u5165\u5E76\u7EE7\u7EED","Use & next")}</button>
      <button id="useIdentified" class="btn primary" disabled>${t("\u586B\u5165\u706F\u4F4D","Use light")}</button>
    </div>`),b=w=>u.querySelector("#"+w),x=b("identifyDevice"),v=b("identifyAnchor"),y=b("useIdentified"),$=b("identifyOnce"),S=b("verifyDevice"),R=b("confirmIdentify"),E=b("identifyStatus"),L=b("prevDevice"),O=b("nextDevice"),z=b("useAndNext"),q=()=>{x.replaceChildren();for(let w of c){let A=r(w,w.entity_id);x.add(new Option(h.has(w.entity_id)?t("\u5DF2\u9009 / ","Selected / ")+A:A,w.entity_id))}v.replaceChildren(new Option(t("\u9009\u62E9\u706F\u4F4D","Choose a position"),""));for(let[w,A]of o)v.add(new Option(a(w)+(A.value?t("\uFF08\u5DF2\u9009\uFF09"," (selected)"):""),w))};q();let G=e._hass.connection,K=()=>x.isConnected&&s()&&G===e._hass.connection,H=!1,ne=()=>{L.disabled=H||x.selectedIndex===0,O.disabled=H||x.selectedIndex===c.length-1;let w=i.get(x.value);$.disabled=H||!tt(w,e._hass.states),y.disabled=H||!v.value||!Ie(w,e._hass.states),z.disabled=y.disabled||O.disabled},F=()=>{let w=i.get(x.value);S.hidden=!0,R.onclick=null,v.value="",ne(),b("deviceNumber").textContent=`${x.selectedIndex+1} / ${c.length}`,b("deviceInfo").textContent=`${mi(n.get(w.area_id),t("\u672A\u5206\u914D\u533A\u57DF","No area"))} / ${w.entity_id}`,E.textContent=Ie(w,e._hass.states)?$.disabled?t("\u8BBE\u5907\u6CA1\u6709\u53EF\u7528\u7684\u8BC6\u522B\u6309\u94AE\u3002\u8BF7\u6838\u5BF9\u5B9E\u4F53 ID \u540E\u624B\u52A8\u9009\u62E9\u706F\u4F4D\u3002","No Identify button available. Check the entity ID and select a position manually."):t("\u8BF7\u5728\u5BB6\u4E2D\u64CD\u4F5C\uFF0C\u89C2\u5BDF\u54EA\u76CF\u706F\u54CD\u5E94\u3002","Use this at home where you can see which light responds."):t("\u706F\u5177\u79BB\u7EBF\uFF0C\u8BF7\u9009\u62E9\u5176\u4ED6\u706F\u5177\u3002","This light is offline. Choose another.")};L.onclick=()=>{x.selectedIndex--,F()},O.onclick=()=>{x.selectedIndex++,F()},x.onchange=F,v.onchange=()=>{ne(),S.hidden=!0},$.onclick=()=>{if(!K())return d();let w=i.get(x.value),A=tt(w,e._hass.states);if(!A||H)return F();S.firstElementChild.textContent=t(`\u5C06\u5411 ${w.entity_id} \u53D1\u9001\u4E00\u6B21\u8BC6\u522B\u6307\u4EE4\uFF0C\u706F\u5177\u53EF\u80FD\u77ED\u6682\u95EA\u70C1\u3002`,`Send one Identify command to ${w.entity_id}? It may flash briefly.`),S.hidden=!1,R.focus(),R.onclick=async()=>{if(!(H||S.hidden||!K()||x.value!==w.entity_id)){H=x.disabled=v.disabled=!0,ne(),S.hidden=!0,R.onclick=null;try{let M=await e._hass.callWS({type:"house_control/ha_context"});if(!K()||x.value!==w.entity_id)return;let g=M.entities.find(_=>_.entity_id===w.entity_id);if(g?.available===!1||tt(g,e._hass.states)!==A)return d();await e._hass.callService("button","press",{entity_id:A}),E.textContent=t("\u5DF2\u53D1\u9001\u8BC6\u522B\u6307\u4EE4\u3002\u770B\u5230\u54CD\u5E94\u540E\uFF0C\u9009\u62E9\u5BF9\u5E94\u7684\u706F\u4F4D\u3002","Identify sent. Select the position of the light that responded.")}catch{E.textContent=t("\u8BC6\u522B\u5931\u8D25\u3002\u8BF7\u68C0\u67E5\u8BBE\u5907\u662F\u5426\u5728\u7EBF\u3001\u662F\u5426\u6709\u64CD\u4F5C\u6743\u9650\u3002","Identify failed. Check the device and your permissions.")}finally{H=x.disabled=v.disabled=!1,ne()}}}};let N=w=>{if(H||!K()||!Ie(i.get(x.value),e._hass.states))return d();let A=o.get(v.value);if(A){if(A.value=x.value,A.onchange(),w&&!O.disabled){let M=x.selectedIndex+1;h.clear();for(let g of o.values())g.value&&h.add(g.value);q(),x.selectedIndex=M,F(),x.focus();return}e._closeModal(),A.focus()}};y.onclick=()=>N(!1),z.onclick=()=>N(!0),F(),x.focus()}var xa=`.link-tools, .link-list, .link-dialog { min-width: 0; overflow-wrap: anywhere; }
.link-tools small, .link-list small, .link-dialog small, #deviceNumber {
  color: var(--muted); font-size: 12px; line-height: 1.45; font-weight: 400;
}
.link-tools .link-actions, .link-dialog .link-actions {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 5px;
}
.link-actions .btn, .link-dialog .btn, .link-dialog + .modal-foot .btn {
  min-height: 38px; padding-inline: 5px; white-space: normal; line-height: 1.25;
}
.link-dialog + .modal-foot .btn, .link-dialog .link-alert .btn { padding-inline: 14px; }
.link-actions .btn:not(.primary) { border: 1px solid var(--border); background: var(--panel); }
.link-list { gap: 0; }
.link-row, .link-dialog label { display: grid; grid-template-columns: minmax(0, 1fr); gap: 5px; font-size: 13px; }
.link-row { padding: 10px 0; }
.link-row b, .link-dialog b, .link-dialog label { font-weight: 550; }
.link-row:last-child { padding-bottom: 0; }
.link-row small:empty { display: none; }
.link-row + .link-row, .link-diff + .link-diff { border-top: 1px solid var(--border); }
.link-dialog select.ctrl, .link-row select.ctrl {
  min-height: 36px; width: 100%; max-width: 100%; text-overflow: ellipsis; background: var(--panel);
}
.link-row .link-warning { color: var(--danger); }
.modal-backdrop:has(.link-dialog) { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); }
.modal-card:has(.link-dialog) { max-height: min(100%, 680px); width: min(100%, 470px); }
.link-dialog > * { flex: none; }
.link-dialog h3 { margin: 0; color: var(--muted); font-size: 12px; }
.link-dialog { font-size: 13px; overscroll-behavior: contain; }
.link-alert {
  display: grid; grid-template-columns: minmax(0, 1fr); gap: 9px; padding: 12px; border-radius: 12px;
  background: color-mix(in srgb, var(--accent) 10%, var(--surface));
}
.link-alert label { grid-template-columns: auto minmax(0, 1fr); gap: 7px; cursor: pointer; align-items: center; }
.link-alert input { width: 17px; height: 17px; margin: 0; accent-color: var(--accent); }
.link-diff { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); padding: 10px 0; gap: 2px 12px; }
.link-diff small { grid-column: 1 / -1; }
.link-diff del { color: var(--muted); display: block; }
.link-dialog + .link-footer { display: grid; grid-template-columns: auto minmax(0, 1fr) minmax(0, 1fr); gap: 6px; }
.link-dialog + .link-footer .btn { height: 100%; padding-inline: 8px; }
@container panel (max-width: 440px) {
  .link-dialog select.ctrl, .link-row select.ctrl { font-size: 16px; min-height: 40px; }
  .link-dialog .btn, .link-dialog + .modal-foot .btn, .link-actions .btn { min-height: 42px; }
}
`;var va=`/* Minimalist Scandinavian architectural studio styling (Natural / Architectural / Night) */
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

#sampleSelect {
  max-width: min(192px, 48vw);
  text-overflow: ellipsis;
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
`;var _a=50,Pt=class{constructor(t,{onChange:i=()=>{}}={}){this.plan=structuredClone(t),this.undoStack=[],this.redoStack=[],this.selected=null,this.onChange=i,this.validation=Xe(this.plan)}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}setPlan(t,{resetHistory:i=!0,keepCamera:n=!1}={}){this.plan=structuredClone(t),i&&(this.undoStack=[],this.redoStack=[]),this.selected=null,this.validation=Xe(this.plan),this._emit("load",n)}select(t){this.selected=t?{kind:t.kind,id:t.id}:null,this._emit("select")}dispatch(t){let i=Array.isArray(t)?t:[t],n=Mn(this.plan,i,{strictValidation:!1});return n.ok&&(this.undoStack.push(structuredClone(this.plan)),this.undoStack.length>_a&&this.undoStack.shift(),this.redoStack=[],this.plan=n.plan,this.validation=n.validation,this._emit("mutate")),n}renameRoom(t,i){return this.dispatch({op:"update_room",roomId:t,name:i})}setRoomMaterial(t,i){return this.dispatch({op:"set_floor_material",roomId:t,material:i})}setAllFloorMaterial(t){return this.dispatch({op:"set_floor_material",material:t})}moveFurniture(t,i){return this.dispatch({op:"move_furniture",furnitureId:t,position:i})}resizeFurniture(t,i){return this.dispatch({op:"resize_furniture",furnitureId:t,dimensions:i})}rotateFurniture(t,{rotation:i,delta:n}){return this.dispatch({op:"rotate_furniture",furnitureId:t,...i!=null?{rotation:i}:{delta:n}})}deleteSelected(){return this.selected?this.dispatch({op:"remove_object",objectId:this.selected.id}):{ok:!1,error:{code:"NO_SELECTION",message:"Nothing selected."}}}calibrateScale({wallId:t,realLengthMeters:i,factor:n}){return this.dispatch({op:"calibrate_scale",wallId:t,realLengthMeters:i,factor:n})}repair(){let t=structuredClone(this.plan),i=In(this.plan);return i.repairCount>0&&(this.undoStack.push(t),this.undoStack.length>_a&&this.undoStack.shift(),this.redoStack=[],this.plan=i.plan,this.validation=i.validation,this._emit("mutate")),i}undo(){return this.undoStack.length?(this.redoStack.push(structuredClone(this.plan)),this.plan=this.undoStack.pop(),this.validation=Xe(this.plan),this._emit("undo"),!0):!1}redo(){return this.redoStack.length?(this.undoStack.push(structuredClone(this.plan)),this.plan=this.redoStack.pop(),this.validation=Xe(this.plan),this._emit("redo"),!0):!1}findSelectedObject(){if(!this.selected)return null;for(let t of this.plan.floors||[])if(this.selected.kind==="room"){let i=(t.rooms||[]).find(n=>n.id===this.selected.id);if(i)return{kind:"room",floorId:t.id,object:i}}else if(this.selected.kind==="furniture"){let i=(t.furniture||[]).find(n=>n.id===this.selected.id);if(i)return{kind:"furniture",floorId:t.id,object:i}}return null}_emit(t,i=!1){this.selected&&!this.findSelectedObject()&&(this.selected=null),this.onChange({reason:t,keepCamera:i,plan:this.plan,selected:this.selected,validation:this.validation,canUndo:this.canUndo,canRedo:this.canRedo})}};function ya(e,t,i,n=at()){let o={};for(let c of["fx","fz","fw","fd","fh","frot"]){let u=i.querySelector("#"+c),b=u.valueAsNumber;if(!Number.isFinite(b)||["fw","fd","fh"].includes(c)&&b<=0){u.focus(),u.setCustomValidity(n?"\u8BF7\u8F93\u5165\u6709\u6548\u6570\u503C\uFF0C\u5C3A\u5BF8\u987B\u5927\u4E8E 0\u3002":"Enter a number. Dimensions must be greater than zero."),u.reportValidity(),u.setCustomValidity("");return}o[c]=b}let{fx:a,fz:r,fw:s,fd:d,fh:h,frot:f}=o;return e.dispatch([{op:"move_furniture",furnitureId:t,position:[a,r]},{op:"resize_furniture",furnitureId:t,dimensions:{width:s,depth:d,height:h}},{op:"rotate_furniture",furnitureId:t,rotation:f}])}var ze="template:"+Xt,wa=[{id:Xt,zh:"\u5357\u7A97\uFF0872 m\xB2\uFF09",en:"Southlight (72 m\xB2)",create:Be}];function ka(e,t){if(e!==Xt)throw Error("Unknown sample: "+e);return Be(t)}var Sa=`\u8BF7\u7528 Home Assistant \u4E2D\u7684 Arvol \u5DE5\u5177\uFF08house_control__*\uFF09\uFF0C\u6839\u636E\u6211\u4E0A\u4F20\u7684\u5E73\u9762\u56FE\u521B\u5EFA 3D \u6237\u578B\u8349\u7A3F\u3002

1. \u5148\u8C03\u7528 house_control__get_guide \u4E86\u89E3\u5750\u6807\u89C4\u5219\u548C\u53EF\u7528\u5BB6\u5177\uFF0C\u8BFB\u53D6 Home Assistant \u4E2D\u5DF2\u6709\u7684\u697C\u5C42\u3001\u533A\u57DF\u548C\u706F\u5177\u3002
2. \u786E\u8BA4\u671D\u5411\u548C\u6BD4\u4F8B\u5C3A\u3002\u5982\u679C\u56FE\u4E0A\u6CA1\u6709\u6807\u6CE8\u5C3A\u5BF8\uFF0C\u8BF7\u6309\u539F\u56FE\u6BD4\u4F8B\u4F30\u7B97\uFF0C\u5E76\u5C06 metadata.estimatedDimensions \u8BBE\u4E3A true\u3002\u4E0D\u8981\u628A\u4F30\u7B97\u503C\u5F53\u4F5C\u5B9E\u6D4B\u503C\u3002
3. \u8C03\u7528 house_control__create_plan \u521B\u5EFA\u8349\u7A3F\uFF0C\u7136\u540E\u7528 house_control__apply_operations \u6279\u91CF\u6DFB\u52A0\u623F\u95F4\u3001\u72EC\u7ACB\u9694\u65AD\u3001\u95E8\u7A97\u548C\u4E3B\u8981\u5BB6\u5177\u3002\u7528\u591A\u8FB9\u5F62\u8868\u793A\u623F\u95F4\uFF0C\u76F8\u90BB\u623F\u95F4\u7684\u516C\u5171\u8FB9\u754C\u5750\u6807\u5FC5\u987B\u4E00\u81F4\u3002\u6309\u56FE\u7EB8\u533A\u5206\u666E\u901A\u95E8\u3001\u63A8\u62C9\u95E8\u3001\u9633\u53F0\u843D\u5730\u63A8\u62C9\u95E8\u3001\u666E\u901A\u7A97\u3001\u843D\u5730\u7A97\u548C\u98D8\u7A97\u3002\u5BB6\u5177\u5C3D\u91CF\u7B80\u6D01\uFF0C\u4E0D\u8981\u6DFB\u52A0\u56FE\u4E0A\u6CA1\u6709\u7684\u623F\u95F4\u6216\u6742\u7269\u3002
4. \u8C03\u7528 house_control__validate_plan \u68C0\u67E5\u6237\u578B\u3002\u5FC5\u8981\u65F6\u7528 house_control__repair_plan \u4FEE\u590D\uFF0C\u518D\u6B21\u68C0\u67E5\uFF0C\u76F4\u5230\u6CA1\u6709\u9519\u8BEF\u3002
5. \u8C03\u7528 house_control__get_top_view \u4E0E\u539F\u56FE\u6838\u5BF9\uFF0C\u518D\u8C03\u7528 house_control__get_isometric_view \u68C0\u67E5\u4E09\u7EF4\u6BD4\u4F8B\u3002
6. \u5217\u51FA\u5404\u4E2A\u623F\u95F4\u7684\u9762\u79EF\u548C\u9700\u8981\u6211\u786E\u8BA4\u7684\u5730\u65B9\u3002\u6211\u4F1A\u5728 Arvol \u5DE5\u4F5C\u53F0\u67E5\u770B\u8349\u7A3F\u3002\u7B49\u6211\u786E\u8BA4\u540E\uFF0C\u518D\u8C03\u7528 house_control__publish_plan(confirm=true) \u53D1\u5E03\u3002`,$a=`Use the Arvol tools in Home Assistant (house_control__*) to create a 3D draft from my floor plan.

1. Start with house_control__get_guide. Check the coordinate rules, furniture catalog, and the floors, areas and lights in Home Assistant.
2. Check the orientation and scale. If the drawing has no dimensions, keep its proportions, set metadata.estimatedDimensions = true and ask me for a known wall length to calibrate the scale. Label estimates clearly.
3. Use house_control__create_plan for a new draft. Use house_control__apply_operations to add room polygons, partitions, doors, windows and the main furniture shown. Use identical coordinates for shared boundaries. Match the door and window types on the drawing.
4. Run house_control__validate_plan. If necessary, use house_control__repair_plan and validate again until no errors remain.
5. Call house_control__get_top_view and house_control__get_isometric_view to verify layout and proportions.
6. List room areas and anything I need to check. Wait for me to review the draft in Arvol Studio and confirm before calling house_control__publish_plan(confirm=true).`,Bl=`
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
  position: relative;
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
#flowHost {
  position: absolute; inset: var(--rail-top) var(--clear-right) var(--rail-bottom) var(--clear-left);
  z-index: 16; overflow: auto; overscroll-behavior: contain; container-type: inline-size;
  background: #fcfcfa; color: #242625; color-scheme: light;
}
#appShell[inert]:has(+ #flowHost:not([hidden])) { visibility: hidden; }
#panelRoot:has(#flowHost:not([hidden])) {
  --panel: #f3f4f2; --surface: #fcfcfa; --text: #242624; --muted: #626763;
  --border: #dfe1de; --accent: #222524; --accent-text: #fff; color-scheme: light;
}
#startupStatus { display: grid; place-items: center; height: 100%; color: #656964; }
#toast { z-index: 72; }
#syncNotice { z-index: 17; }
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
/* Paint through the gesture area. Only the controls need bottom clearance.
   The editor and setup screens still use the panel's padded viewport. */
#controlHost { position: absolute; inset: 0 0 calc(-1 * var(--rail-bottom)); }
#controlHost #hc-switchboard { --safe-bottom: var(--rail-bottom); }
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
.hc-facts { display: flex; flex-wrap: wrap; gap: 2px 1em; font-variant-numeric: tabular-nums; }
.hc-facts > span { white-space: nowrap; }
.rev-row time { display: inline-block; margin-inline-start: .75em; }
.hc-import { display: flex; align-items: center; gap: 16px; background: var(--panel); padding: 14px; border-radius: 13px; }
.hc-import svg { width: 42%; height: 116px; }
.hc-import b { font-size: 16px; overflow-wrap: anywhere; }
.hc-import small { font-size: 13px; color: var(--muted); margin-top: 6px; }
.modal-card { min-width: 0; }
.modal-foot { flex-wrap: wrap; }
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

`;function he(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Ca(e,t){let i=new Blob([t],{type:"text/plain;charset=utf-8"}),n=document.createElement("a");n.href=URL.createObjectURL(i),n.download=e,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3)}var sn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._hass=null,this._route=null,this._unsubEvent=null,this._scene=null,this._controller=null,this._plans=[],this._activePlanId=null,this._publishedControl=!1,this._planSource="template",this._hasDraft=!1,this._hasPublished=!1,this._bindings={},this._bindingsPending=null,this._areaBindings={},this._haContext={floors:[],areas:[],entities:[]},this._revisions=[],this._mode="control",this._tab="edit",this._theme="natural",this._viewMode="isometric",this._lowQuality=!1,this._focusedRoomId=null,this._lightPlan=null,this._lightStore=null,this._lights=null,this._underlayUrl=null,this._underlayOpacity=.35,this._underlayScale=1,this._saveTimer=null,this._pendingDraft=null,this._saving=null,this._serverRevision=0,this._loadSeq=0,this._listSeq=0,this._selectedPlan=ze,this._saveError=!1,this._loadError=!1,this._failedTarget=null,this._subscriptionError=!1,this._formDirty=!1,this._remoteChanged=!1,this._online=!0,this._saveOnLeave=()=>{this._flushDraft()},this._toastTimer=null,this._initialized=!1,this._urlLocationHandler=null}set hass(t){let i=!this._hass,n=this._online,o=this._hass?.connection!==t?.connection;this._online=Nn(t),this._hass=t,i&&this.isConnected?this._boot():this._initialized&&((o||n!==this._online)&&(this._dismissBindingDialog(),this._loadSeq++,this._listSeq++,this._startupRequest=null,this._loadingSeq=null,this._unsubscribeEvents(),this._invalidateBindings(),this._updateSyncNotice(),this._online&&this._retrySync({automatic:!0})),this._panelChinese!=null&&this._panelChinese!==this._zh()&&this._refreshLanguage(),this._lights?.sync(),this._lightEditor?.sync())}_invalidateBindings(){this._activePlanId&&(this._bindingsPending={},this._board?.resetBindings(),this._refreshControls())}_updateSyncNotice(){let t=this.shadowRoot.getElementById("syncNotice");if(!t)return;let i=this.shadowRoot.getElementById("startupStatus");i&&(i.textContent=this._online?this._loadError?this._tr("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u6237\u578B","Unable to load plans"):this._tr("\u6B63\u5728\u8BFB\u53D6\u6237\u578B\u2026","Loading plans\u2026"):this._tr("\u7B49\u5F85 Home Assistant \u8FDE\u63A5\u2026","Waiting for Home Assistant\u2026"));let n=!!this._pendingDraft,o=!this._online,a=n&&this._saveError,r=this._remoteChanged&&(this._formDirty||this._tab==="bindings");t.hidden=!o&&!a&&!this._loadError&&!this._subscriptionError&&!r&&!this._bindingsPending;let s=this.shadowRoot.getElementById("livePill");if(s&&(s.hidden=this._mode!=="edit"||!this._unsubEvent||!t.hidden||n),t.hidden)return;t.querySelector("span").textContent=o?n?this._tr("\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF0C\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58","Offline with unsaved changes"):this._tr("\u5DF2\u65AD\u7EBF","Offline"):a?this._tr("\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58","Unsaved changes"):r?this._tr("\u6237\u578B\u6216\u7ED1\u5B9A\u5DF2\u5728\u522B\u5904\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002","Plan or links changed elsewhere. Reload to continue."):this._bindingsPending&&!this._loadError?this._tr("\u706F\u4F4D\u5F85\u540C\u6B65","Light bindings pending"):this._tr("\u540C\u6B65\u5931\u8D25","Sync failed");let d=t.querySelector("button");d.disabled=o,d.textContent=r?this._tr("\u67E5\u770B\u66F4\u65B0","Review"):this._tr("\u91CD\u8BD5","Retry"),d.onclick=()=>this._retrySync()}async _retrySync({automatic:t=!1}={}){if(!this._online||this._committing||this._loadingSeq)return;let i=this._controller,n=this._pendingDraft;if(this._screenName==="startup")return this._startStudio();if(this._formDirty&&!n&&this._activePlanId&&!t){this._openConfirmModal({title:this._tr("\u91CD\u65B0\u8F7D\u5165\u6237\u578B","Reload plan"),message:this._tr("\u91CD\u65B0\u8F7D\u5165\u540E\uFF0C\u5C1A\u672A\u5E94\u7528\u7684\u4FEE\u6539\u4F1A\u4E22\u5931\u3002","Reloading discards unapplied form changes."),confirmLabel:this._tr("\u653E\u5F03\u8F93\u5165\u5E76\u8F7D\u5165","Discard input and reload"),danger:!0,onConfirm:async()=>{let r=this._activePlanId;this._tab==="bindings"&&!await this._refreshPlanList()||r===this._activePlanId&&i===this._controller&&await this._loadHAPlan(r)}});return}if(!await this._flushDraft()||i!==this._controller||!this.isConnected||(this._unsubEvent||await this._subscribeEvents(),!this.isConnected||i!==this._controller||this._pendingDraft))return;let o=this._loadSeq,a=this._screenName==="home"&&!this._plans.length;if(!(!await this._refreshPlanList()||o!==this._loadSeq||this._pendingDraft)){if(a&&this._screenName==="home"&&this._plans.length&&!this._creating){await this._openInitialPlan(),this._updateSyncNotice();return}if(!n&&this._failedTarget&&!this._formDirty&&this._plans.some(r=>r.id===this._failedTarget)){let r=this._failedTarget===this._activePlanId;await this._loadHAPlan(this._failedTarget,{keepCamera:r,bindingsOnly:r,publishedOnly:r&&this._publishedControl})}else if((!n||this._bindingsPending)&&this._activePlanId){let r=this._plans.find(s=>s.id===this._activePlanId);if(r)await this._loadHAPlan(r.id,{keepCamera:!0,bindingsOnly:!0,background:!0});else if(await this._loadHAPlan(ze,{background:!0})){this._setMode("control"),this._screen(this._plans.length?"library":"home");return}}if(this._screenName){let r=this._activePlanId&&["review","guide"].includes(this._screenName),s=this._screenName==="home"||!this._plans.length;this._screen(r?"guide":s?"home":"library")}this._updateSyncNotice()}}get narrow(){return this._narrow}set narrow(t){this._narrow=t,this._viewportWatch?.settle()}set route(t){this._route=t,this._initialized&&this._applyUrlIntent()}connectedCallback(){this._hass&&!this._initialized&&this._boot()}disconnectedCallback(){this._lightEditor?.dispose(),this._lightEditor=this._mapRequest=null,this._startupRequest=null,this._disposeFlow?.(),this._disposeFlow=null,this._screenName=null,this._flowSeq=(this._flowSeq||0)+1,this._importRequest=null,this._loadSeq++,this._loadingSeq=null,this._listSeq++,window.removeEventListener("pagehide",this._saveOnLeave),this._saveOnLeave(),this._chipObserver?.disconnect(),this._viewportWatch?.dispose(),this._viewportWatch=null,this._unsubscribeEvents(),clearTimeout(this._toastTimer),this._clearUnderlay(),this._modalEscHandler&&(window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=null),this._urlLocationHandler&&(window.removeEventListener("location-changed",this._urlLocationHandler),window.removeEventListener("popstate",this._urlLocationHandler),this._urlLocationHandler=null),this._disposeLights(),this._board?.destroy(),this._board=null,this._scene?.dispose(),this._scene=null,this._initialized=!1}_zh(){return at(St(this._hass))}_tr(t,i){return this._zh()?t:i}_translatePanel(){let t=n=>this.shadowRoot.querySelector(n),i=this._tr.bind(this);this._panelChinese=this._zh(),this._sampleLabels=null,t("#panelRoot").lang=i("zh-Hans","en"),t("#haMenuBtn").setAttribute("aria-label",i("\u83DC\u5355","Menu")),t("#planSelect").setAttribute("aria-label",i("\u6237\u578B","Floor plan")),t("#moreTools").setAttribute("aria-label",i("\u66F4\u591A\u5DE5\u5177","More tools")),t("#stage").setAttribute("aria-label",i("\u4E09\u7EF4\u6237\u578B\uFF0C\u53EF\u62D6\u52A8\u65CB\u8F6C\u6216\u53CC\u6307\u7F29\u653E","3D floor plan. Drag to rotate or pinch to zoom")),t("#underlayImg").alt=i("\u6237\u578B\u5E95\u56FE","Floor plan underlay"),t("#draftIndicator .long-label").textContent=i("\u6709\u672A\u53D1\u5E03\u8349\u7A3F","Unpublished draft"),t("#draftIndicator .short-label").textContent=i("\u8349\u7A3F","Draft"),t("#newPlanBtn").textContent=i("+ \u65B0\u5EFA","+ New"),t("#viewIsoBtn .long-label").textContent=i("3D \u659C\u4FEF\u89C6","3D"),t("#viewTopBtn .long-label").textContent=i("\u4FEF\u89C6\u56FE","Top view"),t("#viewTopBtn .short-label").textContent=i("\u4FEF\u89C6","Top"),t("#resetCamBtn").textContent=i("\u91CD\u7F6E","Reset"),t("[data-theme-btn=natural]").textContent=i("\u81EA\u7136","Natural"),t("[data-theme-btn=architectural]").textContent=i("\u767D\u6A21","White model"),t("[data-theme-btn=night]").textContent=i("\u591C\u95F4","Night"),t("#lowQBtn").textContent=i("\u7701\u7535","Save power"),t("#copyPromptBtn").textContent=i("\u590D\u5236 AI \u63D0\u793A\u8BCD","Copy AI prompt"),t("#enterEditBtn").textContent=i("\u270E \u7F16\u8F91\u6237\u578B","\u270E Edit"),t("#donePublishBtn").textContent=i("\u2713 \u53D1\u5E03\u6237\u578B","\u2713 Publish"),t("#exitEditBtn").textContent=i("\u5B8C\u6210\u7F16\u8F91","Done"),t("#livePill span:last-child").textContent=i("\u5B9E\u65F6\u540C\u6B65","Live"),t("#webglFallback h2").textContent=i("WebGL 2 \u4E0D\u53EF\u7528","WebGL 2 unavailable"),t("#webglFallback p").textContent=i("\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u662F\u5426\u652F\u6301 WebGL 2\uFF0C\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u3002\u4F60\u4ECD\u53EF\u68C0\u67E5\u6237\u578B\u3001\u7ED1\u5B9A\u706F\u5149\u6216\u5BFC\u5165\u5BFC\u51FA\u6587\u4EF6\u3002","Check that your browser supports WebGL 2 and hardware acceleration is on. You can still edit the plan, link lights, and import or export files."),t("[data-tab=edit]").textContent=i("\u7F16\u8F91\u6A21\u578B","Edit model"),t("[data-tab=bindings]").textContent=i("\u8BBE\u5907\u7ED1\u5B9A","Bindings"),t("[data-tab=revisions]").textContent=i("\u7248\u672C","History"),t("[data-tab=tools]").textContent=i("\u5BF9\u7167\u6237\u578B\u56FE","Overlay"),t("#syncNotice button").textContent=i("\u91CD\u8BD5","Retry")}_refreshLanguage(){if(this._translatePanel(),this._board?.setLanguage(this._panelChinese),this._renderPlanOptions(),this._renderRoomChips(),this._updateTopbarState(),this._screenName&&!this._libraryWriting&&this._screen(this._screenName),!(this._mode!=="edit"||this._remoteChanged||this._committing||!this.shadowRoot.getElementById("modalBackdrop").hidden)){if(!this._formDirty)this._renderSidebar();else if(this._tab==="edit"){let t=this.shadowRoot.getElementById("tabBody"),i=[...t.querySelectorAll("input[id],select[id]")],n=this.shadowRoot.activeElement;this._renderEditTab(t);for(let o of i){let a=this.shadowRoot.getElementById(o.id);a&&(a.value=o.value,o===n&&(a.focus({preventScroll:!0}),o.selectionStart!=null&&a.setSelectionRange(o.selectionStart,o.selectionEnd)))}}}}_isAdmin(){return this._hass?.user?!!this._hass.user.is_admin:!0}_readUrlIntent(){try{let t=new URLSearchParams(window.location.search||"");return{planId:t.get("plan_id")||null,mode:["edit","control","guide"].includes(t.get("mode"))?t.get("mode"):null}}catch{return{planId:null,mode:null}}}async _applyUrlIntent(){if(this._lightEditor||this._screenName==="startup")return;let{planId:t,mode:i}=this._readUrlIntent();if(!t||!this._plans.some(o=>o.id===t))return;let n=this._publishedControl&&(i==="edit"||i==="guide");if(!this._committing){if(this._tab==="bindings"&&this._formDirty&&(t!==this._activePlanId||i==="control"||i==="guide"))return this._leaveBindings(()=>this._applyUrlIntent());(t!==this._activePlanId||n)&&!await this._loadHAPlan(t)||(this._screen(null),i==="guide"&&this._isAdmin()?await this._flow("guide",t):i==="edit"&&this._isAdmin()?this._setMode("edit"):i==="control"&&this._setMode("control"))}}_toast(t){let i=this.shadowRoot.getElementById("toast");i&&(i.textContent=t,i.hidden=!1,this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{i.hidden=!0},2600))}async _boot(){this._initialized=!0,this._pendingDraft||(this._viewMode="isometric");let t=this._readUrlIntent();this._mode=t.mode==="edit"&&this._isAdmin()?"edit":"control";let i=this.shadowRoot;i.innerHTML=`<style>${va}
${Bl}
${xa}</style>
    <div class="panel-root" id="panelRoot" data-theme="natural">
      <div class="rail-probe" aria-hidden="true"></div>
      <div class="app mode-${this._mode}" id="appShell">
        <main class="viewport">
          <div class="topbar">
            <div class="pill-group">
              <button class="btn menu-btn" id="haMenuBtn" type="button" aria-label=""><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 4H16M2 9H16M2 14H16" stroke="currentColor" stroke-width="1.6"/></svg></button>
              <div class="brand">Arvol <small id="brandMode"></small></div>
              <select class="ctrl" id="planSelect" aria-label=""></select>
              <button class="draft-pill" id="draftIndicator" type="button" hidden><span class="long-label"></span><span class="short-label"></span></button>
              <button class="btn" id="newPlanBtn" type="button" hidden></button>
            </div>
            <div class="pill-group">
              <button class="btn active" id="viewIsoBtn" type="button"><span class="long-label"></span><span class="short-label">3D</span></button>
              <button class="btn" id="viewTopBtn" type="button"><span class="long-label"></span><span class="short-label"></span></button>
              <button class="btn" id="resetCamBtn" type="button"></button>
            </div>
            <button class="btn" id="moreTools" type="button" aria-controls="extraTools" aria-expanded="false" aria-label=""><svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><circle cx="4" cy="10" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="16" cy="10" r="1.6"/></svg></button>
            <div class="pill-group" id="extraTools">
              <button class="btn active" data-theme-btn="natural" type="button"></button>
              <button class="btn" data-theme-btn="architectural" type="button"></button>
              <button class="btn" data-theme-btn="night" type="button"></button>
              <button class="btn" id="lowQBtn" type="button" hidden></button>
              <button class="btn" id="copyPromptBtn" type="button" hidden></button>
              <button class="btn primary" id="enterEditBtn" type="button"></button>
              <button class="btn primary" id="donePublishBtn" type="button" hidden></button>
              <button class="btn" id="exitEditBtn" type="button" hidden></button>
              <span class="live-pill" id="livePill" hidden><span class="live-dot"></span><span></span></span>
            </div>
          </div>

          <div class="underlay-layer" id="underlayLayer" hidden>
            <img id="underlayImg" alt="">
          </div>
          <div id="controlHost"></div>
          <canvas id="stage" aria-label=""></canvas>
          <div class="fallback" id="webglFallback" hidden>
            <div>
              <h2></h2>
              <p></p>
            </div>
          </div>
          <div class="bottom-dock">
            <div class="room-chips" id="roomChips"></div>
          </div>
        </main>

        <aside class="sidebar">
          <div class="tabs" id="tabBar">
            <button class="btn active" data-tab="edit" type="button"></button>
            <button class="btn" data-tab="bindings" type="button"></button>
            <button class="btn" data-tab="revisions" type="button"></button>
            <button class="btn" data-tab="tools" type="button"></button>
          </div>
          <div id="tabBody" style="display:flex;flex-direction:column;gap:12px;"></div>
        </aside>
      </div>
      <div id="flowHost" hidden></div>
          <div class="toast" id="toast" role="status" hidden></div>
          <div class="sync-notice" id="syncNotice" role="status" hidden>
            <span></span><button type="button" class="btn primary"></button>
          </div>

      <div class="modal-backdrop" id="modalBackdrop" hidden></div>
    </div>`,this._translatePanel(),this._pendingDraft||this._screen("startup"),this._controller=new Pt(this._pendingDraft?.plan||Be(this._zh()),{onChange:({reason:r,plan:s,selected:d,keepCamera:h})=>{r!=="select"&&(this._scene?.setPlan(s,{keepCamera:r!=="load"||h}),this._rebuildLightState()),this._scene&&this._scene.setSelected(this._mode==="edit"?d:null),(r==="mutate"||r==="undo"||r==="redo")&&this._scheduleAutoSaveDraft(),(r==="load"||this._tab!=="bindings"||!this._formDirty)&&this._renderSidebar(),this._renderRoomChips(),this._updateTopbarState()}});let n=i.getElementById("stage"),o=i.getElementById("panelRoot");o.dataset.theme=this._theme;let a="house-control:safe-canvas";try{o.classList.toggle("safe-canvas",localStorage.getItem(a)==="true")}catch{}this._board=zn(i.getElementById("controlHost"),{chinese:this._zh(),canvas:n,onMenu:()=>i.getElementById("haMenuBtn").click(),onPlan:r=>this._loadHAPlan(r),onLibrary:()=>this._flow("library"),onGuide:()=>this._flow("guide"),onTemplate:()=>this._flow("template"),onEdit:()=>this._flow("edit"),onTheme:r=>this._setTheme(r),onView:r=>this._setView(r),onRoom:r=>this._focusRoom(r),onSend:(r,s)=>this._toggleLight(r,s),onGroup:r=>{if(this._canControlLights())return this._lights.groupAction(r)},onFloor:r=>{this._focusedRoomId=null,this._scene?.setFloor(r),this._controller.select(null),this._refreshControls()},onZoom:r=>this._scene?.zoomBy(r),onReset:()=>i.getElementById("resetCamBtn").click(),onRail:()=>{let r=o.classList.toggle("safe-canvas");try{localStorage.setItem(a,String(r))}catch{}this._refreshControls(),this._viewportWatch?.settle()}}),this._placeCanvas();try{this._scene=je(n,this._controller.plan,{theme:this._theme,viewMode:this._viewMode,lowQuality:this._lowQuality,editable:this._mode==="edit",onPick:r=>{if(this._mode==="control"){r?.kind==="room"?this._focusRoom(r.id):r||this._focusRoom(null);return}r?.kind==="room"||r?.kind==="furniture"?this._controller.select({kind:r.kind,id:r.id}):this._controller.select(null)},onProject:(r,s,d)=>this._board?.project(r,s,d),onLightToggle:r=>this._pickLight(r),onMoveFurniture:({id:r,position:s})=>{this._mode!=="edit"||this._tab!=="edit"||this._controller.moveFurniture(r,s)}})}catch(r){console.warn("Arvol Studio WebGL unavailable:",r),i.getElementById("webglFallback").hidden=!1,this._board.setUnavailable(!0)}if(this._viewportWatch=qn(this,o,()=>this._scene?.resize()),this._wireTopbar(),i.getElementById("tabBody").addEventListener("input",r=>{r.target.matches("input:not([type=file]),select,textarea")&&(this._formDirty=!0)}),this._updateTopbarState(),this._urlLocationHandler=()=>this._applyUrlIntent(),window.addEventListener("location-changed",this._urlLocationHandler),window.addEventListener("popstate",this._urlLocationHandler),window.addEventListener("pagehide",this._saveOnLeave),this._chipObserver=new ResizeObserver(()=>this._revealActiveRoom()),this._chipObserver.observe(i.getElementById("roomChips")),this._pendingDraft){this._renderRoomChips(),this._renderSidebar();let r=this._controller,s=this._activePlanId;await this._refreshPlanList()&&this.isConnected&&r===this._controller&&s&&await this._loadHAPlan(s),this.isConnected&&r===this._controller&&await this._subscribeEvents();return}await this._startStudio()}async _startStudio(){let t=this._startupRequest={},i=()=>this.isConnected&&this._online&&this._startupRequest===t;try{if(!i())return;for(await this._subscribeEvents();i();){if(t.changed=!1,!await this._refreshPlanList({confirmEmpty:!0})||!i())return;if(!t.changed&&(await this._openInitialPlan(t),!t.changed))break}}finally{this._startupRequest===t&&(this._startupRequest=null,this._updateSyncNotice())}}async _openInitialPlan(t){let{planId:i,mode:n}=this._readUrlIntent(),o=this._plans.filter(f=>f.hasPublished),a=ht(this),r=i?this._plans.find(f=>f.id===i):this._plans.find(f=>f.id===a)||(o.length===1?o[0]:null);if(!r){this._setMode("control"),this._screen(this._plans.length?"library":"home"),i&&this._toast(this._tr("\u672A\u627E\u5230\u6307\u5B9A\u6237\u578B","Requested plan not found"));return}let s=n==="edit"&&this._isAdmin(),d=n==="guide"&&this._isAdmin(),h=!s&&!d&&!!r.hasPublished;await this._loadHAPlan(r.id,{publishedOnly:h})&&(t&&(t!==this._startupRequest||t.changed)||(this._setMode(s?"edit":"control"),this._screen(d?"guide":null)))}_placeCanvas(){if(!this._board)return;let t=this.shadowRoot,i=this._board.canvas,n=t.getElementById("controlHost");this._mode==="edit"?n.after(i):n.querySelector(".hc-render").prepend(i)}_setMode(t){let i=t==="edit"&&this._isAdmin()?"edit":"control";if(i==="control"&&this._theme==="architectural"&&this._setTheme("natural"),this._mode===i&&this.shadowRoot.getElementById("appShell")?.classList.contains(`mode-${i}`)){this._updateTopbarState();return}this._mode=i;let n=this.shadowRoot.getElementById("appShell");n&&(n.classList.toggle("mode-control",i==="control"),n.classList.toggle("mode-edit",i==="edit")),this._placeCanvas(),this._scene?.setEditable(i==="edit"&&this._tab==="edit"),i==="control"?(this._flushDraft(),this._controller?.select(null),this._scene?.setSelected(null),this._scene?.focusRoom(this._focusedRoomId)):this._renderSidebar(),this._updateTopbarState(),this._renderRoomChips(),requestAnimationFrame(()=>this._scene?.resize())}_updateTopbarState(){let t=this.shadowRoot;if(!t)return;this._refreshControls();let i=this._mode==="edit",n=this._isAdmin(),o=!!(this._activePlanId&&(this._hasDraft||this._pendingDraft)),a=t.getElementById("brandMode");a&&(a.textContent=i?this._tr("\u7F16\u8F91\u4E2D","Editing"):"");let r=t.getElementById("draftIndicator");r&&(r.hidden=i||!o||!n);let s=t.getElementById("newPlanBtn");s&&(s.hidden=!i);let d=t.getElementById("lowQBtn");d&&(d.hidden=!i);let h=t.getElementById("copyPromptBtn");h&&(h.hidden=!i),this._updateSyncNotice();let f=t.getElementById("enterEditBtn");f&&(f.hidden=i||!n);let c=t.getElementById("donePublishBtn");c&&(c.hidden=!(i&&o));let u=t.getElementById("exitEditBtn");u&&(u.hidden=!i,u.textContent=o?this._tr("\u9000\u51FA\u7F16\u8F91","Exit"):this._tr("\u2713 \u5B8C\u6210\u7F16\u8F91","\u2713 Done"),u.classList.toggle("primary",!o))}_wireTopbar(){let t=this.shadowRoot,i=t.getElementById("moreTools"),n=()=>i.setAttribute("aria-expanded","false");i.onclick=()=>i.setAttribute("aria-expanded",String(i.getAttribute("aria-expanded")!=="true")),t.getElementById("appShell").addEventListener("click",o=>{i.contains(o.target)||n()}),i.closest(".topbar").onkeydown=o=>{o.key==="Escape"&&(n(),i.focus())},t.getElementById("extraTools").prepend(t.getElementById("newPlanBtn")),t.getElementById("haMenuBtn").onclick=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))},t.getElementById("planSelect").onchange=o=>{let a=o.target.value;o.target.value=this._selectedPlan,this._leaveBindings(()=>this._loadHAPlan(a))},t.getElementById("draftIndicator").onclick=()=>this._flow("edit"),t.getElementById("enterEditBtn").onclick=()=>this._flow("edit"),t.getElementById("exitEditBtn").onclick=()=>this._flow(this._activePlanId?"guide":"library"),t.getElementById("donePublishBtn").onclick=()=>this._leaveBindings(()=>this._confirmPublish({exitAfterPublish:!0})),t.getElementById("newPlanBtn").onclick=()=>this._flow("home"),t.getElementById("viewIsoBtn").onclick=()=>this._setView("isometric"),t.getElementById("viewTopBtn").onclick=()=>this._setView("top"),t.getElementById("resetCamBtn").onclick=()=>{this._focusedRoomId=null,this._scene?.resetView(),this._refreshControls(),this._renderRoomChips()},t.getElementById("lowQBtn").onclick=()=>{this._lowQuality=!this._lowQuality,this._scene?.setLowQuality(this._lowQuality),t.getElementById("lowQBtn").classList.toggle("active",this._lowQuality)},t.querySelectorAll("[data-theme-btn]").forEach(o=>{o.onclick=()=>this._setTheme(o.dataset.themeBtn)}),t.getElementById("copyPromptBtn").onclick=()=>this._openAiPromptModal(),t.querySelectorAll("[data-tab]").forEach(o=>{o.onclick=()=>{this._tab===o.dataset.tab&&this._formDirty||this._leaveBindings(()=>{this._tab=o.dataset.tab,this._scene?.setEditable(this._mode==="edit"&&this._tab==="edit"),t.querySelectorAll("[data-tab]").forEach(a=>a.classList.toggle("active",a.dataset.tab===this._tab)),this._renderSidebar(),o.closest(".sidebar").scrollTop=0})}})}_focusRoom(t){this._focusedRoomId=t||null,this._scene?.focusRoom(this._focusedRoomId),this._renderRoomChips(),this._refreshControls()}_disposeLights(){this._offLight?.(),this._lights?.dispose(),this._offLight=this._lights=this._lightStore=this._lightPlan=null}_rebuildLightState(){if(!this._controller?.plan)return;this._board?.resetBindings();for(let n of this._lightPlan?.model.lights||[])this._scene?.setLightState(n.id,Tn);if(this._disposeLights(),!this._controller.validation.valid){this._refreshControls();return}try{let n=!!this._activePlanId;this._lightPlan=Dn(Pn(this._controller.plan),n?this._bindings:{},{saved:n,hasStaleBindings:n&&this._hasStaleBindings}),!n&&this._selectedPlan===ze&&(this._lightPlan.initialBrightness=Fn())}catch(n){this._refreshControls(),this._toast(n.message);return}this._lightPlan.hasStaleBindings&&this._toast(this._tr("\u90E8\u5206\u706F\u4F4D\u5DF2\u79FB\u9664\uFF0C\u8BF7\u68C0\u67E5\u706F\u5149\u7ED1\u5B9A","Some light anchors are missing. Review bindings.")),this._lights=Rn(this._lightPlan,On(()=>this._hass,()=>this._canControlLights()),()=>this._refreshControls());let t=this._lightStore=this._lights.store,i=n=>this._scene?.setLightState(n,t.state.lights[n]);this._offLight=t.on(({id:n})=>i(n));for(let n of Object.keys(t.state.lights))i(n);this._refreshControls()}_canControlLights(){return!!this._lights&&this._mode==="control"&&!this._screenName&&!this._loadError&&!this._loadingSeq&&!this._bindingsPending&&(this._lightPlan.demo?!this._activePlanId:this._online)}async _toggleLight(t,i){let n=this._lights;if(this._canControlLights())try{await n.send(t,i)}catch(o){n===this._lights&&this._toast(o?.message||this._tr("\u706F\u5149\u63A7\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u6743\u9650","Light control failed"))}}_pickLight(t){if(!this._board||!this._lightPlan||this._mode!=="control")return;let{demo:i,links:n}=this._lightPlan;if(!i&&!n.has(t))return;let o=this._scene?.floorId,a=this._lightPlan.model.lights.find(s=>s.id===t&&s.level===o);if(!a)return;this._focusedRoomId!==a.room&&this._focusRoom(a.room);let r=Bn(this._lightPlan,o,a.room).find(s=>i?s.id===t:n.get(s.id)===n.get(t));r&&this._board.selectLight(r.id)}_displayPlan(){return this._selectedPlan===ze&&!this._activePlanId&&!this._controller.canUndo?this._sampleLabels??=Be(this._zh()):this._controller.plan}_refreshControls(){if(!this._board||this._mode!=="control"||!this._controller)return;let t=this._displayPlan(),i=t.floors||[],n=i.find(c=>c.id===this._scene?.floorId)||i[0],o=this._lightPlan,a=o?.demo&&!this._activePlanId,r=!!this._bindingsPending||!!this._loadError||!!this._loadingSeq,s=this._lights?.controls(n?.id,this._focusedRoomId,r)||[],d=this._lights?.groups(n?.id,r);if(a&&t===this._sampleLabels){let c=new Map(n.deviceAnchors.map(u=>[u.id,u.name]));for(let u of d.rooms)u.name=n.rooms.find(b=>b.id===u.id)?.name||u.name;for(let u of[...s,...d.lights,...d.rooms.flatMap(b=>b.lights)])u.name=c.get(u.id)||u.name}let h=s.filter(c=>c.on&&c.available).length,f=h?this._tr(`${h} \u76CF\u706F\u4EAE\u7740`,h===1?"1 light on":`${h} lights on`):this._tr("\u672A\u5F00\u706F","No lights on");s.length?s.every(c=>!c.available)&&(f=this._tr("\u706F\u5177\u4E0D\u53EF\u7528","Lights unavailable")):o?.hasStaleBindings?f=this._tr("\u6CA1\u6709\u6709\u6548\u7ED1\u5B9A","No valid bindings"):this._focusedRoomId?f=this._tr("\u6B64\u623F\u95F4\u6CA1\u6709\u53EF\u63A7\u706F\u5177","No lights in room"):f=this._tr("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"),this._board.update({planId:this._selectedPlan,title:t.name||t.id,status:f,lights:s,groups:d,plans:Array.from(this.shadowRoot.getElementById("planSelect").options,c=>({id:c.value,name:c.text})),hint:a?this._tr("\u6F14\u793A","Demo"):this._planSource==="draft"?this._tr("\u8349\u7A3F","Draft"):"",floors:i,floorId:n?.id,rooms:n?.rooms||[],roomId:this._focusedRoomId,theme:this._theme,view:this._viewMode,saved:!!this._activePlanId,canEdit:this._isAdmin()&&!!this._activePlanId,safeCanvas:this.shadowRoot.getElementById("panelRoot").classList.contains("safe-canvas")})}_leaveBindings(t){if(this._tab!=="bindings"||!this._formDirty)return t();this._openConfirmModal({title:this._tr("\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u7684\u7ED1\u5B9A\uFF1F","Discard unsaved links?"),message:this._tr("\u5F53\u524D\u9009\u62E9\u8FD8\u6CA1\u6709\u4FDD\u5B58\u3002\u53D6\u6D88\u540E\u53EF\u7EE7\u7EED\u4FEE\u6539\u3002","Cancel to continue editing your selections."),confirmLabel:this._tr("\u653E\u5F03\u4FEE\u6539","Discard changes"),danger:!0,onConfirm:()=>(this._renderSidebar(),t())})}_dismissBindingDialog(){this.shadowRoot.getElementById("modalBackdrop")?.querySelector?.(".link-dialog")&&this._closeModal()}_closeModal(){let t=this.shadowRoot.getElementById("modalBackdrop");t&&(t.querySelector?.(".link-dialog")&&(this.shadowRoot.getElementById("appShell").inert=!!this._screenName||!!this._committing),t.hidden=!0,t.replaceChildren(),this._modalEscHandler&&(window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=null))}_openModal(t){let i=this.shadowRoot.getElementById("modalBackdrop");return i?(this._dismissBindingDialog(),i.innerHTML=`<div class="modal-card" role="dialog" aria-modal="true">${t}</div>`,i.querySelector(".link-dialog")&&(i.querySelector(".modal-card").setAttribute("aria-label",i.querySelector("h2").textContent),this.shadowRoot.getElementById("appShell").inert=!0),i.hidden=!1,i.onclick=n=>{n.target===i&&this._closeModal()},this._modalEscHandler&&window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=n=>{n.key==="Escape"&&this._closeModal()},window.addEventListener("keydown",this._modalEscHandler),i.querySelectorAll("[data-modal-close]").forEach(n=>{n.onclick=()=>this._closeModal()}),i):null}async _copyText(t,i=null){try{if(navigator.clipboard?.writeText&&window.isSecureContext)return await navigator.clipboard.writeText(t),!0}catch{}try{let n=i||document.createElement("textarea");i||(n.value=t,n.setAttribute("readonly",""),n.style.cssText="position:fixed;top:-9999px;left:-9999px;opacity:0;",this.shadowRoot.appendChild(n)),n.focus(),n.select(),n.setSelectionRange(0,n.value.length);let o=document.execCommand("copy");return i||n.remove(),!!o}catch{return!1}}_buildAiPrompt(){let t=this._zh()?Sa:$a;if(!this._activePlanId)return t;let i=this._zh()?`

\u8BF7\u76F4\u63A5\u66F4\u65B0\u6237\u578B ${this._activePlanId} \u7684\u8349\u7A3F\uFF0C\u4E0D\u8981\u53E6\u5EFA\u6237\u578B\u3002`:`

Target plan_id: ${this._activePlanId} (update this draft directly instead of creating another ID).`;return t+i}async _openAiPromptModal(t=!1){let i=t?this._zh()?Sa:$a:this._buildAiPrompt(),n=await this._copyText(i),o=n?`<span class="badge ok">\u2713 ${this._tr("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","Copied to clipboard")}</span>`:`<span class="badge">${this._tr("\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u590D\u5236","Click Copy below")}</span>`,a=this._openModal(`
      <div class="modal-head">
        <h2>${this._tr("\u7528 AI \u521B\u5EFA\u6237\u578B","Create a floor plan with AI")}</h2>
        <div class="row">${o}<button class="btn" data-modal-close type="button" aria-label="${this._tr("\u5173\u95ED","Close")}">\u2715</button></div>
      </div>
      <div class="modal-body">
        <ol class="guide-steps">
          <li>${this._tr("\u5728 HA\u300C\u8BBE\u7F6E \u2192 \u8BBE\u5907\u4E0E\u670D\u52A1\u300D\u542F\u7528\u5B98\u65B9 <b>Model Context Protocol Server</b>\uFF0C\u5E76\u52FE\u9009 <b>Arvol</b>\u3002","Enable the built-in HA <b>Model Context Protocol Server</b> and allow <b>Arvol</b>.")}</li>
          <li>${this._tr("\u5728\u652F\u6301\u8BC6\u56FE\u7684 AI \u52A9\u624B\u91CC\u8FDE\u63A5 Home Assistant\uFF0C\u518D\u628A\u4E0B\u9762\u7684\u63D0\u793A\u8BCD\u548C\u6237\u578B\u56FE\u4E00\u8D77\u53D1\u7ED9\u5B83\u3002","Send this prompt with your floor plan image to a vision-capable AI client connected to HA MCP.")}</li>
          <li>${this._tr("\u8349\u7A3F\u751F\u6210\u540E\uFF0C\u5728\u300C\u6211\u7684\u6237\u578B\u300D\u91CC\u6253\u5F00\u300C\u914D\u7F6E\u8FDB\u5EA6\u300D\u3002\u6838\u5BF9\u6A21\u578B\u540E\u5C31\u80FD\u53D1\u5E03\uFF0C\u706F\u5149\u53EF\u4EE5\u7A0D\u540E\u518D\u7ED1\u5B9A\u3002","In My plans, open Setup. Review the draft, link lights or skip, then confirm publication.")}</li>
        </ol>
        <textarea class="prompt-area" id="aiPromptArea" spellcheck="false">${he(i)}</textarea>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr("\u5173\u95ED","Close")}</button>
        <button class="btn primary" id="modalCopyBtn" type="button">${this._tr("\u4E00\u952E\u590D\u5236\u63D0\u793A\u8BCD","Copy prompt")}</button>
      </div>
    `);if(!a)return;let r=a.querySelector("#aiPromptArea"),s=a.querySelector("#modalCopyBtn");n&&this._toast(this._tr("\u5DF2\u590D\u5236\u63D0\u793A\u8BCD","Prompt copied")),s.onclick=async()=>{await this._copyText(r.value,r)?(s.textContent=this._tr("\u2713 \u5DF2\u590D\u5236","\u2713 Copied"),this._toast(this._tr("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","Copied to clipboard")),setTimeout(()=>{s.textContent=this._tr("\u4E00\u952E\u590D\u5236\u63D0\u793A\u8BCD","Copy prompt")},1800)):(r.focus(),r.select(),this._toast(this._tr("\u5DF2\u5168\u9009\uFF0C\u8BF7\u6309 Ctrl/Cmd+C \u590D\u5236","Selected all \u2014 press Ctrl/Cmd+C")))}}_screen(t){let i=this.shadowRoot.getElementById("flowHost");if(i){if(this._disposeFlow?.(),this._disposeFlow=null,this._screenName=t,i.hidden=!t,i.replaceChildren(),i.scrollTop=0,this.shadowRoot.getElementById("appShell").inert=!!t,t&&this._board?.cancelAdjustment(),t==="startup"){let n=document.createElement("div");n.id="startupStatus",n.setAttribute("role","status"),n.textContent=this._tr("\u6B63\u5728\u8BFB\u53D6\u6237\u578B\u2026","Loading plans\u2026"),i.append(n);return}if(!t){this._viewportWatch?.settle();return}this._disposeFlow=["guide","review"].includes(t)?sa(this,i,t==="review"):ea(this,i,t)}}async _flow(t,i=this._activePlanId,n={}){if(!this.isConnected||this._committing)return;let o=this._tr.bind(this);if(this._mode==="edit"&&this._formDirty&&!this._screenName){this._openConfirmModal({title:o("\u79BB\u5F00\u7F16\u8F91\u5668","Leave editor"),message:o("\u79BB\u5F00\u540E\uFF0C\u5C1A\u672A\u5E94\u7528\u7684\u4FEE\u6539\u4F1A\u4E22\u5931\u3002","Unapplied changes in the form will be lost."),confirmLabel:o("\u653E\u5F03\u4FEE\u6539\u5E76\u79BB\u5F00","Discard and leave"),danger:!0,onConfirm:()=>(this._renderSidebar(),this._flow(t,i,n))});return}let a=this._flowSeq=(this._flowSeq||0)+1,r=()=>this._flowSeq===a&&this.isConnected;try{if(t==="menu")return this.shadowRoot.getElementById("haMenuBtn").click();if(t==="ai")return this._openAiPromptModal(!0);if(t==="template")return this._openNewPlanModal(Be(this._zh()));if(t==="import")return this._pickImport();if(t==="dashboard"){if(!this._plans.some(h=>h.id===i&&h.hasPublished)){this._toast(o("\u8BF7\u5148\u53D1\u5E03\u6237\u578B","Publish the plan first"));return}return await aa({host:this,planId:i,onChange:()=>{this.isConnected&&this._screenName==="guide"&&this._screen("guide")}})}if(t==="publish"){i===this._activePlanId&&this._confirmPublish({exitAfterPublish:!0});return}if(!await this._flushDraft()||!r())return;if(["home","library","changed"].includes(t)){if(!await this._refreshPlanList()||!r()||t==="changed"&&n.action==="delete"&&i===this._activePlanId&&(!await this._loadHAPlan(ze)||!r()))return;if(t==="changed"&&n.action==="duplicate")t="guide";else{this._setMode("control"),this._screen(t==="home"||!this._plans.length?"home":"library");return}}let s=t==="demo"?ze:i;if(!s||(this._publishedControl&&["guide","review","edit","lights"].includes(t)||this._selectedPlan!==s||["library","home"].includes(this._screenName)||this._loadError)&&(!await this._loadHAPlan(s)||!r()))return;if(t==="guide"||t==="review"){this._setMode("control"),this._screen(t);return}this._screen(null),t==="lights"||t==="edit"?(this._tab=t==="lights"?"bindings":"edit",this._setMode("edit"),this.shadowRoot.querySelector(`[data-tab="${this._tab}"]`).click(),t==="lights"&&await this._openLightMap()):this._setMode("control")}catch(s){r()&&this._toast(s.message||o("\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5","Action failed. Please retry."))}}_pickImport(){let t=document.createElement("input");t.type="file",t.accept=".json,.yaml,.yml";let i=this._importRequest={};t.onchange=async()=>{let n=t.files?.[0];if(n)try{let{plan:o,validation:a}=await Wi(n);if(!this.isConnected||i!==this._importRequest)return;if(!a.valid)throw Error(a.errors[0]?.message||"Invalid plan");this._openNewPlanModal(o,!0)}catch(o){this._toast(o.message||this._tr("\u5BFC\u5165\u5931\u8D25","Import failed"))}},t.click()}_openNewPlanModal(t,i=!1){let n=new Pt(t).validation.stats,o=t.metadata?.estimatedDimensions?"\u2248 ":"",a=t.floors.reduce((u,b)=>u+(b.deviceAnchors||[]).filter(x=>x.kind==="light").length,0),r=this._openModal(`
      <div class="modal-head">
        <h2>${i?this._tr("\u786E\u8BA4\u5BFC\u5165","Confirm import"):this._tr("\u4EE5\u5357\u7A97\u4E3A\u6A21\u677F","Start with Southlight")}</h2>
        <button class="btn" data-modal-close type="button" aria-label="${this._tr("\u5173\u95ED","Close")}">\u2715</button>
      </div>
      <div class="modal-body">
        <div class="hc-import">${ri(t)}
          <div><b>${he(t.name||t.id)}</b>
          <small class="hc-facts">
            <span>${o}${n?.totalAreaM2??"\u2013"} m\xB2</span>
            <span>${n?.rooms??0} ${this._tr("\u4E2A\u7A7A\u95F4",n?.rooms===1?"room":"rooms")}</span>
            <span>${a} ${this._tr("\u4E2A\u706F\u4F4D",a===1?"light":"lights")}</span>
          </small></div>
        </div>
        <div class="field"><label for="newPlanName">${this._tr("\u6237\u578B\u540D\u79F0","Name")}</label><input class="ctrl" id="newPlanName" maxlength="120" type="text" placeholder="${this._tr("\u4F8B\u5982\uFF1A\u6211\u7684\u5BB6","e.g. My Home")}" value="${this._tr("\u6211\u7684\u4F4F\u5B85","My Home")}"></div>
        <div class="field"><label for="newPlanId">${this._tr("\u6237\u578B ID","Plan ID")}</label><input class="ctrl" id="newPlanId" maxlength="64" type="text" placeholder="my_home" value="my_home"></div>
        <p>${this._tr("\u5C06\u521B\u5EFA\u4E00\u4EFD\u65B0\u8349\u7A3F\uFF0C\u4FDD\u7559\u539F\u6709\u6237\u578B\u3002\u706F\u5149\u9700\u8981\u53E6\u884C\u7ED1\u5B9A\u3002","Creates a separate draft without replacing plans or linking devices.")}</p>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr("\u53D6\u6D88","Cancel")}</button>
        <button class="btn primary" id="confirmNewPlanBtn" type="button">${this._tr("\u521B\u5EFA\u8349\u7A3F","Create draft")}</button>
      </div>
    `);if(!r)return;let s=r.querySelector("#newPlanName"),d=r.querySelector("#newPlanId"),h=r.querySelector("#confirmNewPlanBtn"),f=i&&t?.id?t.id.toLowerCase():"my_home",c=f;for(let u=2;this._plans.some(b=>b.id===c);u++){let b="_"+u;c=f.slice(0,64-b.length)+b}d.value=c,i&&t?.name&&(s.value=String(t.name).slice(0,120)),s.focus(),s.select(),h.onclick=async()=>{let u=d.value.trim().toLowerCase().replace(/[^a-z0-9_.-]+/g,"_"),b=s.value.trim()||u;if(!/^[a-z0-9][a-z0-9_.-]{0,63}$/.test(u)||u.includes("..")){this._toast(this._tr("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6237\u578B ID","Enter a valid plan ID"));return}if(this._plans.some(x=>x.id===u)){d.setCustomValidity(this._tr("\u8FD9\u4E2A\u6237\u578B ID \u5DF2\u5728\u4F7F\u7528","This plan ID already exists")),d.reportValidity(),d.setCustomValidity("");return}if(!this._creating){this._creating=!0,h.disabled=!0;try{if(!await this._flushDraft()){h.disabled=!1;return}if(await this._hass.callWS({type:"house_control/plans/save_draft",plan_id:u,expected_revision:0,plan:{...t,id:u,name:b}}),!this.isConnected)return;h.isConnected&&this._closeModal(),this._toast(this._tr(`\u5DF2\u521B\u5EFA\u8349\u7A3F ${u}`,`Created draft ${u}`)),await this._refreshPlanList(),await this._flow("guide",u)}catch(x){h.disabled=!1,this._toast(x.message||"Create failed")}finally{this._creating=!1}}}}_openConfirmModal({title:t,message:i,confirmLabel:n,danger:o=!1,onConfirm:a}){let r=this._controller.plan,s=this._openModal(`
      <div class="modal-head">
        <h2>${he(t)}</h2>
        <button class="btn" data-modal-close type="button" aria-label="${this._tr("\u5173\u95ED","Close")}">\u2715</button>
      </div>
      <div class="modal-body">
        <p style="margin:0;font-size:13.5px;line-height:1.55;color:var(--text)">${he(i)}</p>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr("\u53D6\u6D88","Cancel")}</button>
        <button class="btn ${o?"danger subtle":"primary"}" id="modalConfirmOk" type="button">${he(n)}</button>
      </div>
    `);s&&(s.querySelector("#modalConfirmOk").onclick=async()=>{if(this._closeModal(),r!==this._controller.plan){this._toast(this._tr("\u6237\u578B\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u6838\u5BF9\u540E\u786E\u8BA4","The plan changed. Review it before confirming."));return}await a()})}_confirmPublish({exitAfterPublish:t=!1}={}){let i=this._activePlanId;!i||!this._hasDraft&&!this._pendingDraft||this._openConfirmModal({title:this._tr("\u53D1\u5E03\u6237\u578B","Publish plan"),message:this._tr(`\u53D1\u5E03\u300C${this._activePlanId}\u300D\u7684\u8349\u7A3F\uFF1F\u4F7F\u7528\u8FD9\u4E2A\u6237\u578B\u7684\u4EEA\u8868\u677F\u5361\u7247\u4E5F\u4F1A\u66F4\u65B0\u3002`,`Publish the draft for \u201C${this._activePlanId}\u201D? Dashboard cards using this plan will update automatically.`),confirmLabel:this._tr("\u786E\u8BA4\u53D1\u5E03","Publish"),onConfirm:async()=>{await this._commitPlanAction(i,"publish",{confirm:!0})&&(this._toast(this._tr("\u6237\u578B\u5DF2\u53D1\u5E03","Plan published")),t&&await this._flow("guide",i))}})}async _commitPlanAction(t,i,n={}){if(this._committing||this._loadingSeq||t!==this._activePlanId)return!1;let o=this.shadowRoot.getElementById("appShell");this._committing=!0,o.inert=!0;try{if(!await this._flushDraft()||t!==this._activePlanId||(await this._hass.callWS({type:"house_control/plans/"+i,plan_id:t,expected_revision:this._serverRevision,...n}),await this._refreshPlanList(),t!==this._activePlanId))return!1;let a=i==="discard_draft"&&!this._hasPublished,r=a?this._plans[0]?.id||ze:t;return await this._loadHAPlan(r,{keepCamera:!a})}catch(a){return this._toast(a.message||this._tr("\u64CD\u4F5C\u5931\u8D25","Action failed")),!1}finally{o.inert=!!this._screenName,this._committing=!1}}_setTheme(t){!$n.includes(t)||t==="architectural"&&this._mode!=="edit"||(this._theme=t,this.shadowRoot.getElementById("panelRoot").dataset.theme=t,this._scene?.setTheme(t),this._refreshControls(),this.shadowRoot.querySelectorAll("[data-theme-btn]").forEach(i=>i.classList.toggle("active",i.dataset.themeBtn===t)))}_setView(t){this._viewMode=t,this._scene?.setViewMode(t),this._refreshControls(),this.shadowRoot.getElementById("viewIsoBtn").classList.toggle("active",t==="isometric"),this.shadowRoot.getElementById("viewTopBtn").classList.toggle("active",t==="top")}_unsubscribeEvents(){this._eventToken=null;try{this._unsubEvent?.()?.catch?.(()=>{})}catch{}this._unsubEvent=null}async _subscribeEvents(){if(!this._online||!this._hass?.connection?.subscribeEvents||this._eventToken)return;let t=this._eventToken={},i=this._controller,n=()=>this.isConnected&&this._controller===i&&this._eventToken===t;try{let o=await this._hass.connection.subscribeEvents(async a=>{let r=a?.data?.plan_id,s=a?.data?.action;if(!n()||this._committing||this._creating||this._libraryWriting)return;if(this._screenName==="startup"){this._startupRequest?this._startupRequest.changed=!0:await this._startStudio();return}if(this._lightEditor&&r===this._activePlanId){this._lightEditor.invalidate();return}!["home","library"].includes(this._screenName)&&r===this._activePlanId&&["bindings_saved","deleted"].includes(s)&&(this._invalidateBindings(),this._updateSyncNotice());let h=this._loadSeq,f=!this._plans.length&&!this._activePlanId&&!i.canUndo;if(await this._refreshPlanList()&&!(!n()||h!==this._loadSeq||this._loadingSeq||this._pendingDraft||this._committing)){if(this._screenName==="home"||this._screenName==="library"){this.shadowRoot.getElementById("modalBackdrop")?.querySelector(".hcl-dialog")&&(this._closeModal(),this._toast(this._tr("\u6237\u578B\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u64CD\u4F5C\u3002","Plans changed. Select an action again."))),f&&this._screenName==="home"&&this._plans.length?await this._openInitialPlan():this._screen(this._plans.length?"library":"home");return}if(r&&(this._activePlanId===r||f)){let c=this._plans.find(u=>u.id===r);if(s==="draft_saved"&&c?.draftRevision===this._serverRevision&&this._hasDraft)return;if(this._formDirty){this._remoteChanged=!0,this._updateSyncNotice();return}if(["draft_discarded","deleted"].includes(s)&&!c){await this._loadHAPlan(ze,{background:!0})&&(this._setMode("control"),this._screen(this._plans.length?"library":"home"));return}if(!await this._loadHAPlan(r,{keepCamera:!f,bindingsOnly:s==="bindings_saved",background:!0}))return;this._screenName&&this._screen("guide"),this._toast(this._tr(`\u300C${r}\u300D\u5DF2\u540C\u6B65`,`Updated ${r}`))}}},"house_control_plan_updated");n()?(this._unsubEvent=o,this._subscriptionError=!1):await o()}catch{n()&&(this._eventToken=null,this._subscriptionError=!0)}finally{this._controller===i&&this.isConnected&&this._updateSyncNotice()}}async _refreshPlanList({confirmEmpty:t=!1}={}){let i=++this._listSeq;try{let n=()=>this._hass.callWS({type:"house_control/plans/list"}),[o,a]=await Promise.all([n(),this._hass.callWS({type:"house_control/ha_context"}).catch(()=>this._haContext)]);if(i!==this._listSeq)return;let r=t&&Array.isArray(o?.plans)&&!o.plans.length?await n():o;if(i!==this._listSeq)return;if(!Array.isArray(r?.plans)||r.plans.some(s=>typeof s?.id!="string"||!s.id))throw Error(this._tr("\u6237\u578B\u5217\u8868\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u91CD\u8BD5","Incomplete plan list. Please retry."));this._loadError=!1,this._plans=r.plans,this._haContext=a||{floors:[],areas:[],entities:[]}}catch(n){return i!==this._listSeq?void 0:(this._toast(n.message||this._tr("\u52A0\u8F7D\u6237\u578B\u5217\u8868\u5931\u8D25","Could not load plans")),this._loadError=!0,this._updateSyncNotice(),!1)}return this._renderPlanOptions(),this._refreshControls(),!0}_renderPlanOptions(){let t=this.shadowRoot.getElementById("planSelect");t.replaceChildren();for(let i of this._plans){let n=i.hasDraft?i.hasPublished?this._tr(" [\u8349\u7A3F]"," [Draft]"):this._tr(" [\u65B0\u8349\u7A3F]"," [New draft]"):"",o=`${i.name} (${i.id})${n}`,a=new Option(this._plans.length===1?i.name||i.id:o,i.id);a.title=o,t.add(a)}for(let i of wa)t.add(new Option(this._tr("\u793A\u4F8B\u6237\u578B "+i.zh,"Sample plan "+i.en),"template:"+i.id));t.value=this._selectedPlan}async _loadHAPlan(t,{keepCamera:i=!1,bindingsOnly:n=!1,discardLocal:o=!1,background:a=!1,publishedOnly:r=a&&this._publishedControl&&t===this._activePlanId}={}){let s=++this._loadSeq;this._loadingSeq=s,this._board?.resetBindings(),this._refreshControls();let d=this.shadowRoot.getElementById("planSelect");d.value=this._selectedPlan;try{if(!o&&!await this._flushDraft()||s!==this._loadSeq)return!1;let h=this._controller.plan,f=t.startsWith("template:"),c,u;do if(u=this._bindingsPending,c=f?{plan:ka(t.slice(9),this._zh()),source:"template"}:await this._hass.callWS({type:"house_control/plans/get",plan_id:t,target:r?"published":"auto"}),s!==this._loadSeq||this._controller.plan!==h)return!1;while(t===this._activePlanId&&u!==this._bindingsPending);if(!c?.plan||r&&(c.source!=="published"||c.plan.id!==t))throw new Error(this._tr("\u672A\u627E\u5230\u6237\u578B","Plan not found"));return a&&this._formDirty?(this._remoteChanged=!0,this._updateSyncNotice(),!1):(o&&(this._pendingDraft=null,this._saveError=!1),this._loadError=!1,this._failedTarget=null,this._bindingsPending=null,this._publishedControl=r,this._bindings=c.bindings||{},this._hasStaleBindings=c.hasStaleBindings===!0,this._areaBindings=c.areaBindings||{},n&&t===this._selectedPlan&&this._serverRevision===c.plan.metadata?.revision&&this._planSource===c.source?(this._rebuildLightState(),this._tab==="bindings"&&!this._formDirty&&this._renderSidebar(),!0):(t!==this._selectedPlan&&this._clearUnderlay(),this._selectedPlan=t,this._activePlanId=f?null:t,this._serverRevision=c.plan.metadata?.revision??0,this._planSource=c.source,this._hasDraft=!!c.hasDraft,this._hasPublished=!!c.hasPublished,this._revisions=[],(!i||!c.plan.floors?.some(b=>b.rooms?.some(x=>x.id===this._focusedRoomId)))&&(this._focusedRoomId=null,this._scene?.focusRoom(null)),d.value=t,this._controller.setPlan(c.plan,{keepCamera:i}),f||this._refreshRevisions(t),!0))}catch(h){return s===this._loadSeq&&(this._toast(h.message||`Failed to load ${t}`),this._failedTarget=t,this._loadError=!0,this._updateSyncNotice()),!1}finally{this._loadingSeq===s&&(this._loadingSeq=null,this._refreshControls(),this._updateSyncNotice())}}async _refreshRevisions(t){let i=this._loadSeq;try{let n=await this._hass.callWS({type:"house_control/plans/revisions",plan_id:t});if(i!==this._loadSeq||t!==this._activePlanId)return;this._revisions=n?.revisions||[],this._tab==="revisions"&&this._renderSidebar()}catch(n){i===this._loadSeq&&this._tab==="revisions"&&this._toast(n.message||"History unavailable")}}_clearUnderlay(){this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=null;let t=this.shadowRoot.getElementById("underlayLayer");t&&(t.hidden=!0),this.shadowRoot.getElementById("underlayImg")?.removeAttribute("src")}_scheduleAutoSaveDraft(){this._activePlanId&&(this._pendingDraft={plan_id:this._activePlanId,plan:this._controller.plan},clearTimeout(this._saveTimer),this._saveTimer=setTimeout(()=>this._flushDraft(),650))}_flushDraft(){return clearTimeout(this._saveTimer),this._saving?this._saving:this._pendingDraft?(this._saving=this._savePendingDrafts().finally(()=>{this._saving=null}),this._saving):Promise.resolve(!0)}async _savePendingDrafts(){try{for(;this._pendingDraft;){let t=this._pendingDraft,i=await this._hass.callWS({type:"house_control/plans/save_draft",...t,expected_revision:this._serverRevision});this._serverRevision=i.revision,i.plan?.metadata&&this._controller.plan===t.plan&&(this._controller.plan.metadata=i.plan.metadata),t===this._pendingDraft&&(this._pendingDraft=null)}return this._saveError=!1,this._hasDraft=!0,this._planSource="draft",this.isConnected&&(this._updateTopbarState(),this._refreshRevisions(this._activePlanId),this._toast(this._tr("\u8349\u7A3F\u5DF2\u4FDD\u5B58","Saved changes to draft"))),!0}catch(t){return this._saveError=!0,this._updateSyncNotice(),this.isConnected&&t.code==="REVISION_CONFLICT"?this._openConfirmModal({title:this._tr("\u8349\u7A3F\u7248\u672C\u51B2\u7A81","Draft changed elsewhere"),message:this._tr("\u4FEE\u6539\u8FD8\u6CA1\u4FDD\u5B58\u3002\u8981\u4FDD\u7559\u8FD9\u4E9B\u4FEE\u6539\uFF0C\u8BF7\u70B9\u300C\u53D6\u6D88\u300D\uFF0C\u518D\u5230\u300C\u5BF9\u7167\u6237\u578B\u56FE\u300D\u5BFC\u51FA\u526F\u672C\u3002\u91CD\u65B0\u52A0\u8F7D\u4F1A\u4E22\u5931\u672C\u5730\u4FEE\u6539\u3002","Changes were not saved. Cancel to export a copy under Tools, or discard local edits and reload."),confirmLabel:this._tr("\u653E\u5F03\u672C\u5730\u4FEE\u6539\u5E76\u91CD\u65B0\u52A0\u8F7D","Discard local edits and reload"),danger:!0,onConfirm:async()=>{await this._loadHAPlan(this._activePlanId,{discardLocal:!0})}}):this._toast(t.message||this._tr("\u8349\u7A3F\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5","Save failed. Please retry.")),!1}}_renderRoomChips(){let t=this.shadowRoot.getElementById("roomChips");if(!t||!this._controller)return;t.replaceChildren();let i=this._displayPlan().floors||[],n=i.find(r=>r.id===this._scene?.floorId)||i[0];if(i.length>1&&this._scene){let r=document.createElement("select");r.className="ctrl",r.setAttribute("aria-label",this._tr("\u697C\u5C42","Floor"));for(let s of i)r.add(new Option(s.name||s.id,s.id));r.value=n.id,r.onchange=()=>{this._focusedRoomId=null,this._scene.setFloor(r.value),this._controller.select(null),this._refreshControls()},t.append(r)}let o=this._mode==="control"?!this._focusedRoomId:!this._controller.selected,a=document.createElement("button");a.className="btn"+(o?" active":""),a.textContent=this._tr("\u5168\u90E8","All"),a.onclick=()=>{this._focusedRoomId=null,this._scene?.focusRoom(null),this._mode==="edit"?this._controller.select(null):(this._renderRoomChips(),this._refreshControls())},t.append(a);for(let r of n?.rooms||[]){let s=this._mode==="control"?this._focusedRoomId===r.id:this._controller.selected?.kind==="room"&&this._controller.selected.id===r.id,d=document.createElement("button");d.className="btn"+(s?" active":""),d.textContent=r.name,d.onclick=()=>{this._mode==="control"?this._focusRoom(r.id):(this._scene?.focusRoom(r.id),this._controller.select({kind:"room",id:r.id}))},t.append(d)}this._revealActiveRoom()}_revealActiveRoom(){let t=this.shadowRoot.getElementById("roomChips"),i=t?.querySelector(".active");if(!i||!t.clientWidth)return;let n=t.getBoundingClientRect(),o=i.getBoundingClientRect();i===t.querySelector("button")?t.scrollLeft=0:o.left<n.left?t.scrollLeft+=o.left-n.left-4:o.right>n.right&&(t.scrollLeft+=o.right-n.right+4)}_renderSidebar(){let t=this.shadowRoot.getElementById("tabBody");!t||!this._controller||(this._dismissBindingDialog(),this._formDirty=!1,this._remoteChanged=!1,this._updateSyncNotice(),this._tab==="edit"?this._renderEditTab(t):this._tab==="bindings"?this._renderBindingsTab(t):this._tab==="revisions"?this._renderRevisionsTab(t):this._renderToolsTab(t))}_renderEditTab(t){let i=this._controller.validation,n=i.stats||{rooms:0,walls:0,furniture:0,totalAreaM2:0,sharedWalls:0,openings:0},o=this._controller.findSelectedObject(),a=this._controller.plan.metadata?.uncertainItems||[],r=`<div class="tab-intro">${this._tr("\u53EF\u4EE5\u4FEE\u6539\u623F\u95F4\u540D\u79F0\u548C\u5730\u677F\u6750\u8D28\uFF0C\u8C03\u6574\u5BB6\u5177\u7684\u4F4D\u7F6E\u3001\u5C3A\u5BF8\u6216\u6574\u4E2A\u6237\u578B\u7684\u6BD4\u4F8B\u3002","Rename rooms, change flooring, move or resize furniture, and adjust the scale.")}</div>`,s=this._activePlanId?this._hasDraft||this._pendingDraft?`<div class="draft-banner">
              <div style="font-size:12.5px;font-weight:600">${this._tr("\u6B63\u5728\u7F16\u8F91\u8349\u7A3F\u3002\u53D1\u5E03\u540E\uFF0C\u4EEA\u8868\u677F\u4E0A\u7684\u6237\u578B\u624D\u4F1A\u66F4\u65B0\u3002","Editing a draft. Publish to update your dashboards.")}</div>
              <div class="row">
                <button class="btn primary" id="publishBtn">${this._tr("\u53D1\u5E03\u6237\u578B","Publish")}</button>
                <button class="btn" id="repairBtn">${this._tr("\u81EA\u52A8\u4FEE\u590D","Repair")}</button>
                <button class="btn danger" id="discardBtn">${this._tr("\u653E\u5F03\u8349\u7A3F","Discard")}</button>
              </div>
            </div>`:`<div class="row" style="justify-content:space-between">
              <span class="badge ok">${this._tr("\u5DF2\u53D1\u5E03","Published")}</span>
              <span style="font-size:11.5px;color:var(--muted)">plan_id: <code>${he(this._activePlanId)}</code></span>
            </div>`:`<div class="draft-banner">
          <div style="font-size:12px">${this._tr("\u8FD9\u662F\u793A\u4F8B\u6237\u578B\u3002\u8981\u7F16\u8F91\u81EA\u5DF1\u7684\u5BB6\uFF0C\u8BF7\u5728\u300C\u6211\u7684\u6237\u578B\u300D\u91CC\u65B0\u5EFA\u6237\u578B\u3002","This is a sample plan. Open My plans and choose New plan to create your own.")}</div>
        </div>`,d="";if(!o)d=`
        <h3>${this._tr("\u7F16\u8F91\u6A21\u578B","Edit model")}</h3>
        <div style="color:var(--muted);font-size:12px">${this._tr("\u70B9\u9009\u623F\u95F4\u6216\u5BB6\u5177\u8FDB\u884C\u7F16\u8F91\u3002\u9009\u4E2D\u5BB6\u5177\u540E\uFF0C\u62D6\u52A8\u5C31\u80FD\u79FB\u52A8\u5B83\u3002","Select a room or a piece of furniture to edit it. Drag selected furniture to move it.")}</div>
        <div class="field"><label>${this._tr("\u5168\u5C4B\u5730\u677F","Flooring for all rooms")}</label>
          <select class="ctrl" id="allFloorMat">
            ${Object.values(kt).map(c=>`<option value="${c.id}">${this._tr(c.zh,c.name)}</option>`).join("")}
          </select>
        </div>
        <div class="row"><button class="btn primary" id="applyAllFloorBtn">${this._tr("\u5E94\u7528\u5230\u6240\u6709\u623F\u95F4","Apply to all rooms")}</button></div>
        <div class="field"><label>${this._tr("\u6BD4\u4F8B\u6821\u51C6","Scale")}</label><input class="ctrl" id="scaleFactorIn" type="number" step="0.01" value="1.00" min="0.2" max="5"></div>
        <div class="row"><button class="btn" id="applyScaleBtn">${this._tr("\u5E94\u7528\u7F29\u653E\u6BD4\u4F8B","Calibrate scale")}</button></div>
      `;else if(o.kind==="room"){let c=o.object;d=`
        <h3>${this._tr("\u623F\u95F4","Room")} <code>${he(c.id)}</code></h3>
        <div class="field"><label>${this._tr("\u540D\u79F0","Name")}</label><input class="ctrl" id="roomNameIn" value="${he(c.name)}"></div>
        <div class="field"><label>${this._tr("\u5730\u677F","Flooring")}</label>
          <select class="ctrl" id="roomMatIn">
            ${Object.values(kt).map(u=>`<option value="${u.id}" ${u.id===c.floorMaterial?"selected":""}>${this._tr(u.zh,u.name)}</option>`).join("")}
          </select>
        </div>
        <div class="field"><label>${this._tr("\u5899\u9762","Wall finish")}</label>
          <select class="ctrl" id="roomWallMatIn">
            ${Object.values(Cn).map(u=>`<option value="${u.id}" ${u.id===(c.wallMaterial||"warm_white")?"selected":""}>${this._tr(u.zh,u.name)}</option>`).join("")}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="saveRoomBtn">${this._tr("\u4FDD\u5B58\u4FEE\u6539","Apply")}</button>
          <button class="btn danger" id="delObjBtn">${this._tr("\u5220\u9664\u623F\u95F4","Delete")}</button>
        </div>
      `}else if(o.kind==="furniture"){let c=o.object,u=i.normalized?.floors.find(b=>b.id===o.floorId)?.furniture.find(b=>b.id===c.id)?.dimensions||c.dimensions||{};d=`
        <h3>${this._tr("\u5BB6\u5177","Furniture")} <code>${he(c.id)}</code></h3>
        <div class="grid-2">
          <label style="font-size:11px;color:var(--muted)">X (m)<input class="ctrl" id="fx" type="number" step="0.05" value="${c.position[0]}"></label>
          <label style="font-size:11px;color:var(--muted)">Z (m)<input class="ctrl" id="fz" type="number" step="0.05" value="${c.position[1]}"></label>
        </div>
        <div class="grid-3">
          <label style="font-size:11px;color:var(--muted)">${this._tr("\u5BBD (m)","Width (m)")}<input class="ctrl" id="fw" type="number" step="0.05" value="${u.width}"></label>
          <label style="font-size:11px;color:var(--muted)">${this._tr("\u6DF1 (m)","Depth (m)")}<input class="ctrl" id="fd" type="number" step="0.05" value="${u.depth}"></label>
          <label style="font-size:11px;color:var(--muted)">${this._tr("\u9AD8 (m)","Height (m)")}<input class="ctrl" id="fh" type="number" step="0.05" value="${u.height}"></label>
        </div>
        <div class="field"><label>${this._tr("\u65CB\u8F6C\u89D2\u5EA6","Rotation (\xB0)")}</label><input class="ctrl" id="frot" type="number" step="15" value="${c.rotation??0}"></div>
        <div class="row">
          <button class="btn" id="rotMinus">-90\xB0</button>
          <button class="btn" id="rotPlus">+90\xB0</button>
          <button class="btn primary" id="applyFurnBtn">${this._tr("\u5E94\u7528","Apply")}</button>
          <button class="btn danger" id="delObjBtn">${this._tr("\u5220\u9664","Delete")}</button>
        </div>
      `}let h=i.valid?`<span class="badge ok">\u2713 ${this._tr("\u6821\u9A8C\u901A\u8FC7","Valid")}</span>`:`<span class="badge err">${i.errorCount} ${this._tr("\u9879\u9519\u8BEF",i.errorCount===1?"error":"errors")}</span>`,f=[...i.issues.map(c=>`<div class="issue ${c.severity}"><b>${he(c.code)}</b>: ${he(c.message)}<small>${he(c.suggestion||"")}</small></div>`),...a.map(c=>`<div class="issue"><b>${this._tr("\u5F85\u786E\u8BA4","Uncertain")}</b>: ${he(c.message)}</div>`)].join("")||`<div class="issue">${this._tr("\u672A\u53D1\u73B0\u6A21\u578B\u9519\u8BEF\u3002","No validation issues.")}</div>`;t.innerHTML=`
      ${r}
      ${s}
      <section class="card">
        <h3>${this._tr("\u6A21\u578B\u6982\u89C8","Summary")}</h3>
        <div class="stats">
          <div class="stat"><b>${n.totalAreaM2} m\xB2</b><span>${this._tr("\u603B\u9762\u79EF","Area")}</span></div>
          <div class="stat"><b>${n.rooms}</b><span>${this._tr("\u623F\u95F4","Rooms")}</span></div>
          <div class="stat"><b>${n.furniture}</b><span>${this._tr("\u5BB6\u5177","Items")}</span></div>
        </div>
        <div class="row">
          <button class="btn" id="undoBtn" ${this._controller.canUndo?"":"disabled"}>${this._tr("\u64A4\u9500","Undo")}</button>
          <button class="btn" id="redoBtn" ${this._controller.canRedo?"":"disabled"}>${this._tr("\u91CD\u505A","Redo")}</button>
        </div>
      </section>
      <section class="card">${d}</section>
      <section class="card"><h3>${this._tr("\u68C0\u67E5\u7ED3\u679C","Validation")} ${h}</h3><div class="issue-list">${f}</div></section>
    `,t.querySelector("#undoBtn").onclick=()=>this._controller.undo(),t.querySelector("#redoBtn").onclick=()=>this._controller.redo(),t.querySelector("#publishBtn")&&(t.querySelector("#publishBtn").onclick=()=>this._confirmPublish({exitAfterPublish:!1})),t.querySelector("#repairBtn")&&(t.querySelector("#repairBtn").onclick=()=>{let c=this._controller.repair();this._toast(this._tr(`\u5DF2\u4FEE\u590D ${c.repairCount} \u9879\u95EE\u9898`,`Repaired ${c.repairCount} item(s)`))}),t.querySelector("#discardBtn")&&(t.querySelector("#discardBtn").onclick=()=>{this._openConfirmModal({title:this._tr("\u653E\u5F03\u672A\u53D1\u5E03\u8349\u7A3F","Discard draft"),message:this._tr(`\u653E\u5F03\u300C${this._activePlanId}\u300D\u7684\u8349\u7A3F\uFF1F\u5DF2\u53D1\u5E03\u7684\u7248\u672C\u4E0D\u53D7\u5F71\u54CD\u3002`,`Discard the active draft for "${this._activePlanId}"? Your published plan will not be affected.`),confirmLabel:this._tr("\u786E\u8BA4\u653E\u5F03","Discard"),danger:!0,onConfirm:async()=>{await this._commitPlanAction(this._activePlanId,"discard_draft")&&this._toast(this._tr("\u8349\u7A3F\u5DF2\u653E\u5F03","Draft discarded"))}})}),t.querySelector("#applyAllFloorBtn")&&(t.querySelector("#applyAllFloorBtn").onclick=()=>this._controller.setAllFloorMaterial(t.querySelector("#allFloorMat").value),t.querySelector("#applyScaleBtn").onclick=()=>{let c=parseFloat(t.querySelector("#scaleFactorIn").value);Number.isFinite(c)&&c>0&&c!==1&&this._controller.calibrateScale({factor:c})}),t.querySelector("#saveRoomBtn")&&(t.querySelector("#saveRoomBtn").onclick=()=>{this._controller.dispatch({op:"update_room",roomId:o.object.id,name:t.querySelector("#roomNameIn").value.trim()||o.object.name,floorMaterial:t.querySelector("#roomMatIn").value,wallMaterial:t.querySelector("#roomWallMatIn").value})},t.querySelector("#delObjBtn").onclick=()=>this._controller.deleteSelected()),t.querySelector("#applyFurnBtn")&&(t.querySelector("#rotMinus").onclick=()=>this._controller.rotateFurniture(o.object.id,{delta:-90}),t.querySelector("#rotPlus").onclick=()=>this._controller.rotateFurniture(o.object.id,{delta:90}),t.querySelector("#applyFurnBtn").onclick=()=>ya(this._controller,o.object.id,t,this._zh()),t.querySelector("#delObjBtn").onclick=()=>this._controller.deleteSelected())}async _openLightMap(){let t=this._activePlanId;if(!t||!this._isAdmin()||this._lightEditor||this._committing||this._mapRequest)return;if(this._formDirty)return this._leaveBindings(()=>this._openLightMap());let i=this._mapRequest={},n=this.shadowRoot.getElementById("panelRoot"),o=this.shadowRoot.getElementById("appShell"),a=document.createElement("div");a.id="lightEditor";let r=this._hass.connection,s=()=>this.isConnected&&this._activePlanId===t&&this._tab==="bindings"&&this._mode==="edit"&&!this._screenName&&this._isAdmin()&&!this._formDirty&&this._hass.connection===r&&this._mapRequest===i;o.inert=!0;try{if(!await this._flushDraft()||!s())return;let[d,h]=await Promise.all([this._hass.callWS({type:"house_control/plans/get",plan_id:t,target:"auto"}),this._hass.callWS({type:"house_control/ha_context"})]);if(!s())return;if(d?.plan?.id!==t||!d.plan.floors?.length||!Array.isArray(h?.entities))throw new Error("Invalid light editor data");this._haContext=h,n.append(a),this._lightEditor=fa(this,a,d,h,async()=>{if(!(!a.isConnected||this._committing||a.inert)){a.inert=!0,this._lightEditor.dispose(),this._lightEditor=null;try{this._activePlanId===t&&this._online&&(await this._refreshPlanList(),this.isConnected&&this._activePlanId===t&&(this._plans.some(f=>f.id===t)?await this._loadHAPlan(t,{keepCamera:!0}):await this._flow("library")))}finally{o.inert=!!this._screenName,this.shadowRoot.getElementById("openLightMap")?.focus({preventScroll:!0})}}})}catch{a.remove(),s()&&this._toast(this._tr("\u65E0\u6CD5\u6253\u5F00\u706F\u4F4D\u7F16\u8F91\uFF0C\u8BF7\u68C0\u67E5\u8FDE\u63A5\u540E\u91CD\u8BD5","Could not load lights. Check your connection."))}finally{this._mapRequest===i&&(this._mapRequest=null,o.inert=!!this._lightEditor||!!this._screenName)}}_renderBindingsTab(t){ba(this,t)}_renderRevisionsTab(t){let i=`<div class="tab-intro">${this._tr("\u6062\u590D\u65E7\u7248\u672C\u4F1A\u66FF\u6362\u5F53\u524D\u8349\u7A3F\u3002\u91CD\u65B0\u53D1\u5E03\u524D\uFF0C\u4EEA\u8868\u677F\u4E0A\u7684\u6237\u578B\u4E0D\u4F1A\u6539\u53D8\u3002","Restoring a version replaces the current draft. Your dashboard stays the same until you publish again.")}</div>`;if(!this._activePlanId){t.innerHTML=`${i}<section class="card"><h3>${this._tr("\u5386\u53F2\u7248\u672C","Revisions")}</h3><p style="color:var(--muted);font-size:12px">${this._tr("\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u5DF2\u4FDD\u5B58\u7684\u6237\u578B\u3002","Select a saved plan first.")}</p></section>`;return}let n=this._revisions.map(o=>`
      <div class="rev-row">
        <div><b>${he(o.revisionId)}</b> <span>${this._tr(`\uFF08\u7B2C ${o.planRevision} \u7248\uFF09`,`(v${o.planRevision})`)}</span><div style="font-size:11px;color:var(--muted)">${he(o.reason)} <time>${he((o.createdAt||"").slice(0,19).replace("T"," "))}</time></div></div>
        <button class="btn" data-restore="${he(o.revisionId)}">${this._tr("\u6062\u590D","Restore")}</button>
      </div>
    `).join("")||`<div style="color:var(--muted);font-size:12px">${this._tr("\u8FD8\u6CA1\u6709\u53EF\u6062\u590D\u7684\u7248\u672C\u3002","No revisions yet.")}</div>`;t.innerHTML=`${i}<section class="card"><h3>${this._tr("\u5386\u53F2\u7248\u672C","Version history")}</h3>${n}</section>`,t.querySelectorAll("[data-restore]").forEach(o=>{o.onclick=async()=>{let a=o.dataset.restore,r=this._activePlanId;this._openConfirmModal({title:this._tr("\u6062\u590D\u5386\u53F2\u7248\u672C","Restore revision"),message:this._tr(`\u7528 ${a} \u66FF\u6362\u5F53\u524D\u8349\u7A3F\uFF1F\u5DF2\u53D1\u5E03\u7248\u672C\u4E0D\u53D7\u5F71\u54CD\u3002`,`Replace the draft with ${a}? The published version stays unchanged.`),confirmLabel:this._tr("\u6062\u590D\u4E3A\u8349\u7A3F","Restore draft"),onConfirm:async()=>{await this._commitPlanAction(r,"restore",{revision_id:a})&&this._toast(this._tr(`\u5DF2\u5C06 ${a} \u6062\u590D\u4E3A\u8349\u7A3F`,`Restored ${a} to draft`))}})}})}_renderToolsTab(t){let i=`<div class="tab-intro">${this._tr("\u5728\u4FEF\u89C6\u56FE\u4E2D\u5BF9\u7167\u539F\u56FE\u68C0\u67E5\u5C3A\u5BF8\uFF0C\u4E5F\u53EF\u4EE5\u5BFC\u5165\u6216\u5BFC\u51FA\u6237\u578B\u6587\u4EF6\u3002","Check the scale against your floor plan image or import and export plan files.")}</div>`;t.innerHTML=`
      ${i}
      <section class="card">
        <h3>${this._tr("\u5BF9\u7167\u6237\u578B\u56FE","Floor plan overlay")}</h3>
        <div style="font-size:12px;color:var(--muted)">${this._tr("\u9009\u62E9\u539F\u56FE\uFF0C\u53E0\u52A0\u5230\u4FEF\u89C6\u56FE\u4E0A\u6838\u5BF9\u5899\u4F53\u4F4D\u7F6E\u3002\u56FE\u7247\u53EA\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u4E2D\u4F7F\u7528\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u3002","Choose an image to compare the walls in top view. The image stays in this browser.")}</div>
        <div class="row">
          <button class="btn" id="pickUnderlayBtn">${this._tr("\u9009\u62E9\u6237\u578B\u56FE\u7247","Choose image")}</button>
          <button class="btn danger" id="clearUnderlayBtn" ${this._underlayUrl?"":"disabled"}>${this._tr("\u6E05\u9664\u5E95\u56FE","Clear")}</button>
          <input type="file" id="underlayInput" accept="image/*" hidden>
        </div>
        <div class="field"><label>${this._tr("\u900F\u660E\u5EA6","Opacity")}</label><input type="range" id="underlayOp" min="0.05" max="0.85" step="0.05" value="${this._underlayOpacity}"></div>
        <div class="field"><label>${this._tr("\u7F29\u653E","Scale")}</label><input type="range" id="underlaySc" min="0.4" max="2.0" step="0.02" value="${this._underlayScale}"></div>
      </section>
      <section class="card">
        <h3>${this._tr("\u5BFC\u5165 / \u5BFC\u51FA","Import and export")}</h3>
        <div class="row">
          <button class="btn" id="importBtn">${this._tr("\u5BFC\u5165\u5230\u8349\u7A3F","Import")}</button>
          <button class="btn" id="exportJsonBtn">${this._tr("\u5BFC\u51FA JSON","Export JSON")}</button>
          <button class="btn" id="exportYamlBtn">${this._tr("\u5BFC\u51FA YAML","Export YAML")}</button>
          <input type="file" id="planFileInput" accept=".json,.yaml,.yml" hidden>
        </div>
      </section>
    `;let n=()=>{let r=this.shadowRoot.getElementById("underlayLayer"),s=this.shadowRoot.getElementById("underlayImg");if(!this._underlayUrl){r.hidden=!0;return}r.hidden=!1,s.src=this._underlayUrl,s.style.opacity=String(this._underlayOpacity),s.style.transform=`scale(${this._underlayScale})`},o=t.querySelector("#underlayInput");t.querySelector("#pickUnderlayBtn").onclick=()=>o.click(),o.onchange=()=>{let r=o.files?.[0];r&&(this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=URL.createObjectURL(r),this._setView("top"),n(),this._renderToolsTab(t))},t.querySelector("#clearUnderlayBtn").onclick=()=>{this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=null,n(),this._renderToolsTab(t)},t.querySelector("#underlayOp").oninput=r=>{this._underlayOpacity=parseFloat(r.target.value),n()},t.querySelector("#underlaySc").oninput=r=>{this._underlayScale=parseFloat(r.target.value),n()};let a=t.querySelector("#planFileInput");t.querySelector("#importBtn").onclick=()=>a.click(),a.onchange=async()=>{let r=a.files?.[0];if(!r)return;a.value="";let s=this._importRequest={},d=this._controller.plan,h=this._loadSeq;try{let{plan:f,validation:c}=await Wi(r);if(s!==this._importRequest||h!==this._loadSeq||d!==this._controller?.plan)return;if(!c.normalized)throw new Error(c.errors[0]?.message||"Invalid plan");let u=this._activePlanId||f.id||"imported_home",b={plan:{...f,id:u}};this._activePlanId?this._openConfirmModal({title:this._tr("\u5BFC\u5165\u6237\u578B","Import plan"),message:this._tr(`\u5C06\u6587\u4EF6\u5BFC\u5165\u300C${u}\u300D\u5E76\u66FF\u6362\u5F53\u524D\u8349\u7A3F\uFF1F`,`Import this file and replace the draft for "${u}"?`),confirmLabel:this._tr("\u5BFC\u5165\u5230\u8349\u7A3F","Import draft"),onConfirm:()=>this._commitPlanAction(u,"save_draft",b)}):(await this._hass.callWS({type:"house_control/plans/save_draft",plan_id:u,expected_revision:0,...b}),await this._refreshPlanList(),await this._loadHAPlan(u))}catch(f){s===this._importRequest&&this._toast(f.message||"Import failed")}},t.querySelector("#exportJsonBtn").onclick=()=>Ca(`${this._controller.plan.id}.json`,Zt(this._controller.plan)),t.querySelector("#exportYamlBtn").onclick=()=>Ca(`${this._controller.plan.id}.yaml`,ai(this._controller.plan))}};customElements.get("house-control-panel")||customElements.define("house-control-panel",sn);
/*! Bundled license information:

js-yaml/dist/js-yaml.mjs:
  (*! js-yaml 4.1.1 https://github.com/nodeca/js-yaml @license MIT *)
*/
