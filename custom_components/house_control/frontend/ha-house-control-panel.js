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
import{Aa as oe,Ba as wt,Ca as kt,Da as St,Ea as Ct,Fa as Ce,Ga as At,Ha as Ue,Ia as $t,Ja as It,Ka as ce,La as Et,Ma as Pt,Oa as Mt,Pa as Lt,Qa as Ae,Ra as te,Sa as Bt,ua as He,va as vt,wa as je,xa as xt,za as yt}from"./shared-4PKEOGJV.js";function Rt(e,t){return`house-control:review:${e._hass.user?.id}:${t}`}function Tt(e,t){let i=Rt(e,e._activePlanId),n={revision:e._serverRevision,skip:t};(e._progress||=new Map).set(i,n);try{localStorage.setItem(i,JSON.stringify(n))}catch{}}function Ye(e,{id:t,hasDraft:i,draftRevision:n,lightCount:r,boundLightCount:l}){let o=Rt(e,t),a=e._progress?.get(o);try{a||=JSON.parse(localStorage.getItem(o))}catch{}let s=r||0,d=Math.min(s,Math.max(0,l||0)),p=!!n&&a?.revision===n&&!(t===e._activePlanId&&e._pendingDraft),c=!i||p,h=!s||!d&&(!i||p&&a.skip===!0);return{step:c?!d&&!h?3:i?4:5:2,reviewed:c,skipped:h,count:s,linked:d}}function Dt(e){let t=e._controller.plan.floors.flatMap(i=>(i.deviceAnchors||[]).filter(n=>n.kind==="light"));return Ye(e,{id:e._activePlanId,hasDraft:e._hasDraft,draftRevision:e._serverRevision,lightCount:t.length,boundLightCount:t.filter(i=>Object.hasOwn(e._bindings,i.id)).length})}var Ot=`/* The library has its own scrollport, above the scene but below HA dialogs. */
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
`;function Xt(e){return typeof e>"u"||e===null}function _n(e){return typeof e=="object"&&e!==null}function vn(e){return Array.isArray(e)?e:Xt(e)?[]:[e]}function xn(e,t){var i,n,r,l;if(t)for(l=Object.keys(t),i=0,n=l.length;i<n;i+=1)r=l[i],e[r]=t[r];return e}function yn(e,t){var i="",n;for(n=0;n<t;n+=1)i+=e;return i}function wn(e){return e===0&&Number.NEGATIVE_INFINITY===1/e}var kn=Xt,Sn=_n,Cn=vn,An=yn,$n=wn,In=xn,N={isNothing:kn,isObject:Sn,toArray:Cn,repeat:An,isNegativeZero:$n,extend:In};function ei(e,t){var i="",n=e.reason||"(unknown reason)";return e.mark?(e.mark.name&&(i+='in "'+e.mark.name+'" '),i+="("+(e.mark.line+1)+":"+(e.mark.column+1)+")",!t&&e.mark.snippet&&(i+=`

`+e.mark.snippet),n+" "+i):n}function _e(e,t){Error.call(this),this.name="YAMLException",this.reason=e,this.mark=t,this.message=ei(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}_e.prototype=Object.create(Error.prototype);_e.prototype.constructor=_e;_e.prototype.toString=function(t){return this.name+": "+ei(this,t)};var Y=_e;function We(e,t,i,n,r){var l="",o="",a=Math.floor(r/2)-1;return n-t>a&&(l=" ... ",t=n-a+l.length),i-n>a&&(o=" ...",i=n+a-o.length),{str:l+e.slice(t,i).replace(/\t/g,"\u2192")+o,pos:n-t+l.length}}function Ve(e,t){return N.repeat(" ",t-e.length)+e}function En(e,t){if(t=Object.create(t||null),!e.buffer)return null;t.maxLength||(t.maxLength=79),typeof t.indent!="number"&&(t.indent=1),typeof t.linesBefore!="number"&&(t.linesBefore=3),typeof t.linesAfter!="number"&&(t.linesAfter=2);for(var i=/\r?\n|\r|\0/g,n=[0],r=[],l,o=-1;l=i.exec(e.buffer);)r.push(l.index),n.push(l.index+l[0].length),e.position<=l.index&&o<0&&(o=n.length-2);o<0&&(o=n.length-1);var a="",s,d,p=Math.min(e.line+t.linesAfter,r.length).toString().length,c=t.maxLength-(t.indent+p+3);for(s=1;s<=t.linesBefore&&!(o-s<0);s++)d=We(e.buffer,n[o-s],r[o-s],e.position-(n[o]-n[o-s]),c),a=N.repeat(" ",t.indent)+Ve((e.line-s+1).toString(),p)+" | "+d.str+`
`+a;for(d=We(e.buffer,n[o],r[o],e.position,c),a+=N.repeat(" ",t.indent)+Ve((e.line+1).toString(),p)+" | "+d.str+`
`,a+=N.repeat("-",t.indent+p+3+d.pos)+`^
`,s=1;s<=t.linesAfter&&!(o+s>=r.length);s++)d=We(e.buffer,n[o+s],r[o+s],e.position-(n[o]-n[o+s]),c),a+=N.repeat(" ",t.indent)+Ve((e.line+s+1).toString(),p)+" | "+d.str+`
`;return a.replace(/\n$/,"")}var Pn=En,Mn=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],Ln=["scalar","sequence","mapping"];function Bn(e){var t={};return e!==null&&Object.keys(e).forEach(function(i){e[i].forEach(function(n){t[String(n)]=i})}),t}function Rn(e,t){if(t=t||{},Object.keys(t).forEach(function(i){if(Mn.indexOf(i)===-1)throw new Y('Unknown option "'+i+'" is met in definition of "'+e+'" YAML type.')}),this.options=t,this.tag=e,this.kind=t.kind||null,this.resolve=t.resolve||function(){return!0},this.construct=t.construct||function(i){return i},this.instanceOf=t.instanceOf||null,this.predicate=t.predicate||null,this.represent=t.represent||null,this.representName=t.representName||null,this.defaultStyle=t.defaultStyle||null,this.multi=t.multi||!1,this.styleAliases=Bn(t.styleAliases||null),Ln.indexOf(this.kind)===-1)throw new Y('Unknown kind "'+this.kind+'" is specified for "'+e+'" YAML type.')}var z=Rn;function Nt(e,t){var i=[];return e[t].forEach(function(n){var r=i.length;i.forEach(function(l,o){l.tag===n.tag&&l.kind===n.kind&&l.multi===n.multi&&(r=o)}),i[r]=n}),i}function Tn(){var e={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}},t,i;function n(r){r.multi?(e.multi[r.kind].push(r),e.multi.fallback.push(r)):e[r.kind][r.tag]=e.fallback[r.tag]=r}for(t=0,i=arguments.length;t<i;t+=1)arguments[t].forEach(n);return e}function Qe(e){return this.extend(e)}Qe.prototype.extend=function(t){var i=[],n=[];if(t instanceof z)n.push(t);else if(Array.isArray(t))n=n.concat(t);else if(t&&(Array.isArray(t.implicit)||Array.isArray(t.explicit)))t.implicit&&(i=i.concat(t.implicit)),t.explicit&&(n=n.concat(t.explicit));else throw new Y("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");i.forEach(function(l){if(!(l instanceof z))throw new Y("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(l.loadKind&&l.loadKind!=="scalar")throw new Y("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(l.multi)throw new Y("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),n.forEach(function(l){if(!(l instanceof z))throw new Y("Specified list of YAML types (or a single Type object) contains a non-Type object.")});var r=Object.create(Qe.prototype);return r.implicit=(this.implicit||[]).concat(i),r.explicit=(this.explicit||[]).concat(n),r.compiledImplicit=Nt(r,"implicit"),r.compiledExplicit=Nt(r,"explicit"),r.compiledTypeMap=Tn(r.compiledImplicit,r.compiledExplicit),r};var ti=Qe,ii=new z("tag:yaml.org,2002:str",{kind:"scalar",construct:function(e){return e!==null?e:""}}),ni=new z("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(e){return e!==null?e:[]}}),ri=new z("tag:yaml.org,2002:map",{kind:"mapping",construct:function(e){return e!==null?e:{}}}),oi=new ti({explicit:[ii,ni,ri]});function Dn(e){if(e===null)return!0;var t=e.length;return t===1&&e==="~"||t===4&&(e==="null"||e==="Null"||e==="NULL")}function On(){return null}function Nn(e){return e===null}var ai=new z("tag:yaml.org,2002:null",{kind:"scalar",resolve:Dn,construct:On,predicate:Nn,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"});function Fn(e){if(e===null)return!1;var t=e.length;return t===4&&(e==="true"||e==="True"||e==="TRUE")||t===5&&(e==="false"||e==="False"||e==="FALSE")}function qn(e){return e==="true"||e==="True"||e==="TRUE"}function zn(e){return Object.prototype.toString.call(e)==="[object Boolean]"}var li=new z("tag:yaml.org,2002:bool",{kind:"scalar",resolve:Fn,construct:qn,predicate:zn,represent:{lowercase:function(e){return e?"true":"false"},uppercase:function(e){return e?"TRUE":"FALSE"},camelcase:function(e){return e?"True":"False"}},defaultStyle:"lowercase"});function Hn(e){return 48<=e&&e<=57||65<=e&&e<=70||97<=e&&e<=102}function jn(e){return 48<=e&&e<=55}function Un(e){return 48<=e&&e<=57}function Yn(e){if(e===null)return!1;var t=e.length,i=0,n=!1,r;if(!t)return!1;if(r=e[i],(r==="-"||r==="+")&&(r=e[++i]),r==="0"){if(i+1===t)return!0;if(r=e[++i],r==="b"){for(i++;i<t;i++)if(r=e[i],r!=="_"){if(r!=="0"&&r!=="1")return!1;n=!0}return n&&r!=="_"}if(r==="x"){for(i++;i<t;i++)if(r=e[i],r!=="_"){if(!Hn(e.charCodeAt(i)))return!1;n=!0}return n&&r!=="_"}if(r==="o"){for(i++;i<t;i++)if(r=e[i],r!=="_"){if(!jn(e.charCodeAt(i)))return!1;n=!0}return n&&r!=="_"}}if(r==="_")return!1;for(;i<t;i++)if(r=e[i],r!=="_"){if(!Un(e.charCodeAt(i)))return!1;n=!0}return!(!n||r==="_")}function Wn(e){var t=e,i=1,n;if(t.indexOf("_")!==-1&&(t=t.replace(/_/g,"")),n=t[0],(n==="-"||n==="+")&&(n==="-"&&(i=-1),t=t.slice(1),n=t[0]),t==="0")return 0;if(n==="0"){if(t[1]==="b")return i*parseInt(t.slice(2),2);if(t[1]==="x")return i*parseInt(t.slice(2),16);if(t[1]==="o")return i*parseInt(t.slice(2),8)}return i*parseInt(t,10)}function Vn(e){return Object.prototype.toString.call(e)==="[object Number]"&&e%1===0&&!N.isNegativeZero(e)}var si=new z("tag:yaml.org,2002:int",{kind:"scalar",resolve:Yn,construct:Wn,predicate:Vn,represent:{binary:function(e){return e>=0?"0b"+e.toString(2):"-0b"+e.toString(2).slice(1)},octal:function(e){return e>=0?"0o"+e.toString(8):"-0o"+e.toString(8).slice(1)},decimal:function(e){return e.toString(10)},hexadecimal:function(e){return e>=0?"0x"+e.toString(16).toUpperCase():"-0x"+e.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),Gn=new RegExp("^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function Qn(e){return!(e===null||!Gn.test(e)||e[e.length-1]==="_")}function Kn(e){var t,i;return t=e.replace(/_/g,"").toLowerCase(),i=t[0]==="-"?-1:1,"+-".indexOf(t[0])>=0&&(t=t.slice(1)),t===".inf"?i===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:t===".nan"?NaN:i*parseFloat(t,10)}var Jn=/^[-+]?[0-9]+e/;function Zn(e,t){var i;if(isNaN(e))switch(t){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===e)switch(t){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===e)switch(t){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(N.isNegativeZero(e))return"-0.0";return i=e.toString(10),Jn.test(i)?i.replace("e",".e"):i}function Xn(e){return Object.prototype.toString.call(e)==="[object Number]"&&(e%1!==0||N.isNegativeZero(e))}var ci=new z("tag:yaml.org,2002:float",{kind:"scalar",resolve:Qn,construct:Kn,predicate:Xn,represent:Zn,defaultStyle:"lowercase"}),di=oi.extend({implicit:[ai,li,si,ci]}),hi=di,pi=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),ui=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function er(e){return e===null?!1:pi.exec(e)!==null||ui.exec(e)!==null}function tr(e){var t,i,n,r,l,o,a,s=0,d=null,p,c,h;if(t=pi.exec(e),t===null&&(t=ui.exec(e)),t===null)throw new Error("Date resolve error");if(i=+t[1],n=+t[2]-1,r=+t[3],!t[4])return new Date(Date.UTC(i,n,r));if(l=+t[4],o=+t[5],a=+t[6],t[7]){for(s=t[7].slice(0,3);s.length<3;)s+="0";s=+s}return t[9]&&(p=+t[10],c=+(t[11]||0),d=(p*60+c)*6e4,t[9]==="-"&&(d=-d)),h=new Date(Date.UTC(i,n,r,l,o,a,s)),d&&h.setTime(h.getTime()-d),h}function ir(e){return e.toISOString()}var fi=new z("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:er,construct:tr,instanceOf:Date,represent:ir});function nr(e){return e==="<<"||e===null}var mi=new z("tag:yaml.org,2002:merge",{kind:"scalar",resolve:nr}),et=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function rr(e){if(e===null)return!1;var t,i,n=0,r=e.length,l=et;for(i=0;i<r;i++)if(t=l.indexOf(e.charAt(i)),!(t>64)){if(t<0)return!1;n+=6}return n%8===0}function or(e){var t,i,n=e.replace(/[\r\n=]/g,""),r=n.length,l=et,o=0,a=[];for(t=0;t<r;t++)t%4===0&&t&&(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)),o=o<<6|l.indexOf(n.charAt(t));return i=r%4*6,i===0?(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)):i===18?(a.push(o>>10&255),a.push(o>>2&255)):i===12&&a.push(o>>4&255),new Uint8Array(a)}function ar(e){var t="",i=0,n,r,l=e.length,o=et;for(n=0;n<l;n++)n%3===0&&n&&(t+=o[i>>18&63],t+=o[i>>12&63],t+=o[i>>6&63],t+=o[i&63]),i=(i<<8)+e[n];return r=l%3,r===0?(t+=o[i>>18&63],t+=o[i>>12&63],t+=o[i>>6&63],t+=o[i&63]):r===2?(t+=o[i>>10&63],t+=o[i>>4&63],t+=o[i<<2&63],t+=o[64]):r===1&&(t+=o[i>>2&63],t+=o[i<<4&63],t+=o[64],t+=o[64]),t}function lr(e){return Object.prototype.toString.call(e)==="[object Uint8Array]"}var gi=new z("tag:yaml.org,2002:binary",{kind:"scalar",resolve:rr,construct:or,predicate:lr,represent:ar}),sr=Object.prototype.hasOwnProperty,cr=Object.prototype.toString;function dr(e){if(e===null)return!0;var t=[],i,n,r,l,o,a=e;for(i=0,n=a.length;i<n;i+=1){if(r=a[i],o=!1,cr.call(r)!=="[object Object]")return!1;for(l in r)if(sr.call(r,l))if(!o)o=!0;else return!1;if(!o)return!1;if(t.indexOf(l)===-1)t.push(l);else return!1}return!0}function hr(e){return e!==null?e:[]}var bi=new z("tag:yaml.org,2002:omap",{kind:"sequence",resolve:dr,construct:hr}),pr=Object.prototype.toString;function ur(e){if(e===null)return!0;var t,i,n,r,l,o=e;for(l=new Array(o.length),t=0,i=o.length;t<i;t+=1){if(n=o[t],pr.call(n)!=="[object Object]"||(r=Object.keys(n),r.length!==1))return!1;l[t]=[r[0],n[r[0]]]}return!0}function fr(e){if(e===null)return[];var t,i,n,r,l,o=e;for(l=new Array(o.length),t=0,i=o.length;t<i;t+=1)n=o[t],r=Object.keys(n),l[t]=[r[0],n[r[0]]];return l}var _i=new z("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:ur,construct:fr}),mr=Object.prototype.hasOwnProperty;function gr(e){if(e===null)return!0;var t,i=e;for(t in i)if(mr.call(i,t)&&i[t]!==null)return!1;return!0}function br(e){return e!==null?e:{}}var vi=new z("tag:yaml.org,2002:set",{kind:"mapping",resolve:gr,construct:br}),tt=hi.extend({implicit:[fi,mi],explicit:[gi,bi,_i,vi]}),ne=Object.prototype.hasOwnProperty,$e=1,xi=2,yi=3,Ie=4,Ge=1,_r=2,Ft=3,vr=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,xr=/[\x85\u2028\u2029]/,yr=/[,\[\]\{\}]/,wi=/^(?:!|!!|![a-z\-]+!)$/i,ki=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function qt(e){return Object.prototype.toString.call(e)}function J(e){return e===10||e===13}function le(e){return e===9||e===32}function W(e){return e===9||e===32||e===10||e===13}function he(e){return e===44||e===91||e===93||e===123||e===125}function wr(e){var t;return 48<=e&&e<=57?e-48:(t=e|32,97<=t&&t<=102?t-97+10:-1)}function kr(e){return e===120?2:e===117?4:e===85?8:0}function Sr(e){return 48<=e&&e<=57?e-48:-1}function zt(e){return e===48?"\0":e===97?"\x07":e===98?"\b":e===116||e===9?"	":e===110?`
`:e===118?"\v":e===102?"\f":e===114?"\r":e===101?"\x1B":e===32?" ":e===34?'"':e===47?"/":e===92?"\\":e===78?"\x85":e===95?"\xA0":e===76?"\u2028":e===80?"\u2029":""}function Cr(e){return e<=65535?String.fromCharCode(e):String.fromCharCode((e-65536>>10)+55296,(e-65536&1023)+56320)}function Si(e,t,i){t==="__proto__"?Object.defineProperty(e,t,{configurable:!0,enumerable:!0,writable:!0,value:i}):e[t]=i}var Ci=new Array(256),Ai=new Array(256);for(ae=0;ae<256;ae++)Ci[ae]=zt(ae)?1:0,Ai[ae]=zt(ae);var ae;function Ar(e,t){this.input=e,this.filename=t.filename||null,this.schema=t.schema||tt,this.onWarning=t.onWarning||null,this.legacy=t.legacy||!1,this.json=t.json||!1,this.listener=t.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=e.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.firstTabInLine=-1,this.documents=[]}function $i(e,t){var i={name:e.filename,buffer:e.input.slice(0,-1),position:e.position,line:e.line,column:e.position-e.lineStart};return i.snippet=Pn(i),new Y(t,i)}function k(e,t){throw $i(e,t)}function Ee(e,t){e.onWarning&&e.onWarning.call(null,$i(e,t))}var Ht={YAML:function(t,i,n){var r,l,o;t.version!==null&&k(t,"duplication of %YAML directive"),n.length!==1&&k(t,"YAML directive accepts exactly one argument"),r=/^([0-9]+)\.([0-9]+)$/.exec(n[0]),r===null&&k(t,"ill-formed argument of the YAML directive"),l=parseInt(r[1],10),o=parseInt(r[2],10),l!==1&&k(t,"unacceptable YAML version of the document"),t.version=n[0],t.checkLineBreaks=o<2,o!==1&&o!==2&&Ee(t,"unsupported YAML version of the document")},TAG:function(t,i,n){var r,l;n.length!==2&&k(t,"TAG directive accepts exactly two arguments"),r=n[0],l=n[1],wi.test(r)||k(t,"ill-formed tag handle (first argument) of the TAG directive"),ne.call(t.tagMap,r)&&k(t,'there is a previously declared suffix for "'+r+'" tag handle'),ki.test(l)||k(t,"ill-formed tag prefix (second argument) of the TAG directive");try{l=decodeURIComponent(l)}catch{k(t,"tag prefix is malformed: "+l)}t.tagMap[r]=l}};function ie(e,t,i,n){var r,l,o,a;if(t<i){if(a=e.input.slice(t,i),n)for(r=0,l=a.length;r<l;r+=1)o=a.charCodeAt(r),o===9||32<=o&&o<=1114111||k(e,"expected valid JSON character");else vr.test(a)&&k(e,"the stream contains non-printable characters");e.result+=a}}function jt(e,t,i,n){var r,l,o,a;for(N.isObject(i)||k(e,"cannot merge mappings; the provided source object is unacceptable"),r=Object.keys(i),o=0,a=r.length;o<a;o+=1)l=r[o],ne.call(t,l)||(Si(t,l,i[l]),n[l]=!0)}function pe(e,t,i,n,r,l,o,a,s){var d,p;if(Array.isArray(r))for(r=Array.prototype.slice.call(r),d=0,p=r.length;d<p;d+=1)Array.isArray(r[d])&&k(e,"nested arrays are not supported inside keys"),typeof r=="object"&&qt(r[d])==="[object Object]"&&(r[d]="[object Object]");if(typeof r=="object"&&qt(r)==="[object Object]"&&(r="[object Object]"),r=String(r),t===null&&(t={}),n==="tag:yaml.org,2002:merge")if(Array.isArray(l))for(d=0,p=l.length;d<p;d+=1)jt(e,t,l[d],i);else jt(e,t,l,i);else!e.json&&!ne.call(i,r)&&ne.call(t,r)&&(e.line=o||e.line,e.lineStart=a||e.lineStart,e.position=s||e.position,k(e,"duplicated mapping key")),Si(t,r,l),delete i[r];return t}function it(e){var t;t=e.input.charCodeAt(e.position),t===10?e.position++:t===13?(e.position++,e.input.charCodeAt(e.position)===10&&e.position++):k(e,"a line break is expected"),e.line+=1,e.lineStart=e.position,e.firstTabInLine=-1}function O(e,t,i){for(var n=0,r=e.input.charCodeAt(e.position);r!==0;){for(;le(r);)r===9&&e.firstTabInLine===-1&&(e.firstTabInLine=e.position),r=e.input.charCodeAt(++e.position);if(t&&r===35)do r=e.input.charCodeAt(++e.position);while(r!==10&&r!==13&&r!==0);if(J(r))for(it(e),r=e.input.charCodeAt(e.position),n++,e.lineIndent=0;r===32;)e.lineIndent++,r=e.input.charCodeAt(++e.position);else break}return i!==-1&&n!==0&&e.lineIndent<i&&Ee(e,"deficient indentation"),n}function Le(e){var t=e.position,i;return i=e.input.charCodeAt(t),!!((i===45||i===46)&&i===e.input.charCodeAt(t+1)&&i===e.input.charCodeAt(t+2)&&(t+=3,i=e.input.charCodeAt(t),i===0||W(i)))}function nt(e,t){t===1?e.result+=" ":t>1&&(e.result+=N.repeat(`
`,t-1))}function $r(e,t,i){var n,r,l,o,a,s,d,p,c=e.kind,h=e.result,u;if(u=e.input.charCodeAt(e.position),W(u)||he(u)||u===35||u===38||u===42||u===33||u===124||u===62||u===39||u===34||u===37||u===64||u===96||(u===63||u===45)&&(r=e.input.charCodeAt(e.position+1),W(r)||i&&he(r)))return!1;for(e.kind="scalar",e.result="",l=o=e.position,a=!1;u!==0;){if(u===58){if(r=e.input.charCodeAt(e.position+1),W(r)||i&&he(r))break}else if(u===35){if(n=e.input.charCodeAt(e.position-1),W(n))break}else{if(e.position===e.lineStart&&Le(e)||i&&he(u))break;if(J(u))if(s=e.line,d=e.lineStart,p=e.lineIndent,O(e,!1,-1),e.lineIndent>=t){a=!0,u=e.input.charCodeAt(e.position);continue}else{e.position=o,e.line=s,e.lineStart=d,e.lineIndent=p;break}}a&&(ie(e,l,o,!1),nt(e,e.line-s),l=o=e.position,a=!1),le(u)||(o=e.position+1),u=e.input.charCodeAt(++e.position)}return ie(e,l,o,!1),e.result?!0:(e.kind=c,e.result=h,!1)}function Ir(e,t){var i,n,r;if(i=e.input.charCodeAt(e.position),i!==39)return!1;for(e.kind="scalar",e.result="",e.position++,n=r=e.position;(i=e.input.charCodeAt(e.position))!==0;)if(i===39)if(ie(e,n,e.position,!0),i=e.input.charCodeAt(++e.position),i===39)n=e.position,e.position++,r=e.position;else return!0;else J(i)?(ie(e,n,r,!0),nt(e,O(e,!1,t)),n=r=e.position):e.position===e.lineStart&&Le(e)?k(e,"unexpected end of the document within a single quoted scalar"):(e.position++,r=e.position);k(e,"unexpected end of the stream within a single quoted scalar")}function Er(e,t){var i,n,r,l,o,a;if(a=e.input.charCodeAt(e.position),a!==34)return!1;for(e.kind="scalar",e.result="",e.position++,i=n=e.position;(a=e.input.charCodeAt(e.position))!==0;){if(a===34)return ie(e,i,e.position,!0),e.position++,!0;if(a===92){if(ie(e,i,e.position,!0),a=e.input.charCodeAt(++e.position),J(a))O(e,!1,t);else if(a<256&&Ci[a])e.result+=Ai[a],e.position++;else if((o=kr(a))>0){for(r=o,l=0;r>0;r--)a=e.input.charCodeAt(++e.position),(o=wr(a))>=0?l=(l<<4)+o:k(e,"expected hexadecimal character");e.result+=Cr(l),e.position++}else k(e,"unknown escape sequence");i=n=e.position}else J(a)?(ie(e,i,n,!0),nt(e,O(e,!1,t)),i=n=e.position):e.position===e.lineStart&&Le(e)?k(e,"unexpected end of the document within a double quoted scalar"):(e.position++,n=e.position)}k(e,"unexpected end of the stream within a double quoted scalar")}function Pr(e,t){var i=!0,n,r,l,o=e.tag,a,s=e.anchor,d,p,c,h,u,f=Object.create(null),m,g,v,b;if(b=e.input.charCodeAt(e.position),b===91)p=93,u=!1,a=[];else if(b===123)p=125,u=!0,a={};else return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=a),b=e.input.charCodeAt(++e.position);b!==0;){if(O(e,!0,t),b=e.input.charCodeAt(e.position),b===p)return e.position++,e.tag=o,e.anchor=s,e.kind=u?"mapping":"sequence",e.result=a,!0;i?b===44&&k(e,"expected the node content, but found ','"):k(e,"missed comma between flow collection entries"),g=m=v=null,c=h=!1,b===63&&(d=e.input.charCodeAt(e.position+1),W(d)&&(c=h=!0,e.position++,O(e,!0,t))),n=e.line,r=e.lineStart,l=e.position,ue(e,t,$e,!1,!0),g=e.tag,m=e.result,O(e,!0,t),b=e.input.charCodeAt(e.position),(h||e.line===n)&&b===58&&(c=!0,b=e.input.charCodeAt(++e.position),O(e,!0,t),ue(e,t,$e,!1,!0),v=e.result),u?pe(e,a,f,g,m,v,n,r,l):c?a.push(pe(e,null,f,g,m,v,n,r,l)):a.push(m),O(e,!0,t),b=e.input.charCodeAt(e.position),b===44?(i=!0,b=e.input.charCodeAt(++e.position)):i=!1}k(e,"unexpected end of the stream within a flow collection")}function Mr(e,t){var i,n,r=Ge,l=!1,o=!1,a=t,s=0,d=!1,p,c;if(c=e.input.charCodeAt(e.position),c===124)n=!1;else if(c===62)n=!0;else return!1;for(e.kind="scalar",e.result="";c!==0;)if(c=e.input.charCodeAt(++e.position),c===43||c===45)Ge===r?r=c===43?Ft:_r:k(e,"repeat of a chomping mode identifier");else if((p=Sr(c))>=0)p===0?k(e,"bad explicit indentation width of a block scalar; it cannot be less than one"):o?k(e,"repeat of an indentation width identifier"):(a=t+p-1,o=!0);else break;if(le(c)){do c=e.input.charCodeAt(++e.position);while(le(c));if(c===35)do c=e.input.charCodeAt(++e.position);while(!J(c)&&c!==0)}for(;c!==0;){for(it(e),e.lineIndent=0,c=e.input.charCodeAt(e.position);(!o||e.lineIndent<a)&&c===32;)e.lineIndent++,c=e.input.charCodeAt(++e.position);if(!o&&e.lineIndent>a&&(a=e.lineIndent),J(c)){s++;continue}if(e.lineIndent<a){r===Ft?e.result+=N.repeat(`
`,l?1+s:s):r===Ge&&l&&(e.result+=`
`);break}for(n?le(c)?(d=!0,e.result+=N.repeat(`
`,l?1+s:s)):d?(d=!1,e.result+=N.repeat(`
`,s+1)):s===0?l&&(e.result+=" "):e.result+=N.repeat(`
`,s):e.result+=N.repeat(`
`,l?1+s:s),l=!0,o=!0,s=0,i=e.position;!J(c)&&c!==0;)c=e.input.charCodeAt(++e.position);ie(e,i,e.position,!1)}return!0}function Ut(e,t){var i,n=e.tag,r=e.anchor,l=[],o,a=!1,s;if(e.firstTabInLine!==-1)return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=l),s=e.input.charCodeAt(e.position);s!==0&&(e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,k(e,"tab characters must not be used in indentation")),!(s!==45||(o=e.input.charCodeAt(e.position+1),!W(o))));){if(a=!0,e.position++,O(e,!0,-1)&&e.lineIndent<=t){l.push(null),s=e.input.charCodeAt(e.position);continue}if(i=e.line,ue(e,t,yi,!1,!0),l.push(e.result),O(e,!0,-1),s=e.input.charCodeAt(e.position),(e.line===i||e.lineIndent>t)&&s!==0)k(e,"bad indentation of a sequence entry");else if(e.lineIndent<t)break}return a?(e.tag=n,e.anchor=r,e.kind="sequence",e.result=l,!0):!1}function Lr(e,t,i){var n,r,l,o,a,s,d=e.tag,p=e.anchor,c={},h=Object.create(null),u=null,f=null,m=null,g=!1,v=!1,b;if(e.firstTabInLine!==-1)return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=c),b=e.input.charCodeAt(e.position);b!==0;){if(!g&&e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,k(e,"tab characters must not be used in indentation")),n=e.input.charCodeAt(e.position+1),l=e.line,(b===63||b===58)&&W(n))b===63?(g&&(pe(e,c,h,u,f,null,o,a,s),u=f=m=null),v=!0,g=!0,r=!0):g?(g=!1,r=!0):k(e,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),e.position+=1,b=n;else{if(o=e.line,a=e.lineStart,s=e.position,!ue(e,i,xi,!1,!0))break;if(e.line===l){for(b=e.input.charCodeAt(e.position);le(b);)b=e.input.charCodeAt(++e.position);if(b===58)b=e.input.charCodeAt(++e.position),W(b)||k(e,"a whitespace character is expected after the key-value separator within a block mapping"),g&&(pe(e,c,h,u,f,null,o,a,s),u=f=m=null),v=!0,g=!1,r=!1,u=e.tag,f=e.result;else if(v)k(e,"can not read an implicit mapping pair; a colon is missed");else return e.tag=d,e.anchor=p,!0}else if(v)k(e,"can not read a block mapping entry; a multiline key may not be an implicit key");else return e.tag=d,e.anchor=p,!0}if((e.line===l||e.lineIndent>t)&&(g&&(o=e.line,a=e.lineStart,s=e.position),ue(e,t,Ie,!0,r)&&(g?f=e.result:m=e.result),g||(pe(e,c,h,u,f,m,o,a,s),u=f=m=null),O(e,!0,-1),b=e.input.charCodeAt(e.position)),(e.line===l||e.lineIndent>t)&&b!==0)k(e,"bad indentation of a mapping entry");else if(e.lineIndent<t)break}return g&&pe(e,c,h,u,f,null,o,a,s),v&&(e.tag=d,e.anchor=p,e.kind="mapping",e.result=c),v}function Br(e){var t,i=!1,n=!1,r,l,o;if(o=e.input.charCodeAt(e.position),o!==33)return!1;if(e.tag!==null&&k(e,"duplication of a tag property"),o=e.input.charCodeAt(++e.position),o===60?(i=!0,o=e.input.charCodeAt(++e.position)):o===33?(n=!0,r="!!",o=e.input.charCodeAt(++e.position)):r="!",t=e.position,i){do o=e.input.charCodeAt(++e.position);while(o!==0&&o!==62);e.position<e.length?(l=e.input.slice(t,e.position),o=e.input.charCodeAt(++e.position)):k(e,"unexpected end of the stream within a verbatim tag")}else{for(;o!==0&&!W(o);)o===33&&(n?k(e,"tag suffix cannot contain exclamation marks"):(r=e.input.slice(t-1,e.position+1),wi.test(r)||k(e,"named tag handle cannot contain such characters"),n=!0,t=e.position+1)),o=e.input.charCodeAt(++e.position);l=e.input.slice(t,e.position),yr.test(l)&&k(e,"tag suffix cannot contain flow indicator characters")}l&&!ki.test(l)&&k(e,"tag name cannot contain such characters: "+l);try{l=decodeURIComponent(l)}catch{k(e,"tag name is malformed: "+l)}return i?e.tag=l:ne.call(e.tagMap,r)?e.tag=e.tagMap[r]+l:r==="!"?e.tag="!"+l:r==="!!"?e.tag="tag:yaml.org,2002:"+l:k(e,'undeclared tag handle "'+r+'"'),!0}function Rr(e){var t,i;if(i=e.input.charCodeAt(e.position),i!==38)return!1;for(e.anchor!==null&&k(e,"duplication of an anchor property"),i=e.input.charCodeAt(++e.position),t=e.position;i!==0&&!W(i)&&!he(i);)i=e.input.charCodeAt(++e.position);return e.position===t&&k(e,"name of an anchor node must contain at least one character"),e.anchor=e.input.slice(t,e.position),!0}function Tr(e){var t,i,n;if(n=e.input.charCodeAt(e.position),n!==42)return!1;for(n=e.input.charCodeAt(++e.position),t=e.position;n!==0&&!W(n)&&!he(n);)n=e.input.charCodeAt(++e.position);return e.position===t&&k(e,"name of an alias node must contain at least one character"),i=e.input.slice(t,e.position),ne.call(e.anchorMap,i)||k(e,'unidentified alias "'+i+'"'),e.result=e.anchorMap[i],O(e,!0,-1),!0}function ue(e,t,i,n,r){var l,o,a,s=1,d=!1,p=!1,c,h,u,f,m,g;if(e.listener!==null&&e.listener("open",e),e.tag=null,e.anchor=null,e.kind=null,e.result=null,l=o=a=Ie===i||yi===i,n&&O(e,!0,-1)&&(d=!0,e.lineIndent>t?s=1:e.lineIndent===t?s=0:e.lineIndent<t&&(s=-1)),s===1)for(;Br(e)||Rr(e);)O(e,!0,-1)?(d=!0,a=l,e.lineIndent>t?s=1:e.lineIndent===t?s=0:e.lineIndent<t&&(s=-1)):a=!1;if(a&&(a=d||r),(s===1||Ie===i)&&($e===i||xi===i?m=t:m=t+1,g=e.position-e.lineStart,s===1?a&&(Ut(e,g)||Lr(e,g,m))||Pr(e,m)?p=!0:(o&&Mr(e,m)||Ir(e,m)||Er(e,m)?p=!0:Tr(e)?(p=!0,(e.tag!==null||e.anchor!==null)&&k(e,"alias node should not have any properties")):$r(e,m,$e===i)&&(p=!0,e.tag===null&&(e.tag="?")),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):s===0&&(p=a&&Ut(e,g))),e.tag===null)e.anchor!==null&&(e.anchorMap[e.anchor]=e.result);else if(e.tag==="?"){for(e.result!==null&&e.kind!=="scalar"&&k(e,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+e.kind+'"'),c=0,h=e.implicitTypes.length;c<h;c+=1)if(f=e.implicitTypes[c],f.resolve(e.result)){e.result=f.construct(e.result),e.tag=f.tag,e.anchor!==null&&(e.anchorMap[e.anchor]=e.result);break}}else if(e.tag!=="!"){if(ne.call(e.typeMap[e.kind||"fallback"],e.tag))f=e.typeMap[e.kind||"fallback"][e.tag];else for(f=null,u=e.typeMap.multi[e.kind||"fallback"],c=0,h=u.length;c<h;c+=1)if(e.tag.slice(0,u[c].tag.length)===u[c].tag){f=u[c];break}f||k(e,"unknown tag !<"+e.tag+">"),e.result!==null&&f.kind!==e.kind&&k(e,"unacceptable node kind for !<"+e.tag+'> tag; it should be "'+f.kind+'", not "'+e.kind+'"'),f.resolve(e.result,e.tag)?(e.result=f.construct(e.result,e.tag),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):k(e,"cannot resolve a node with !<"+e.tag+"> explicit tag")}return e.listener!==null&&e.listener("close",e),e.tag!==null||e.anchor!==null||p}function Dr(e){var t=e.position,i,n,r,l=!1,o;for(e.version=null,e.checkLineBreaks=e.legacy,e.tagMap=Object.create(null),e.anchorMap=Object.create(null);(o=e.input.charCodeAt(e.position))!==0&&(O(e,!0,-1),o=e.input.charCodeAt(e.position),!(e.lineIndent>0||o!==37));){for(l=!0,o=e.input.charCodeAt(++e.position),i=e.position;o!==0&&!W(o);)o=e.input.charCodeAt(++e.position);for(n=e.input.slice(i,e.position),r=[],n.length<1&&k(e,"directive name must not be less than one character in length");o!==0;){for(;le(o);)o=e.input.charCodeAt(++e.position);if(o===35){do o=e.input.charCodeAt(++e.position);while(o!==0&&!J(o));break}if(J(o))break;for(i=e.position;o!==0&&!W(o);)o=e.input.charCodeAt(++e.position);r.push(e.input.slice(i,e.position))}o!==0&&it(e),ne.call(Ht,n)?Ht[n](e,n,r):Ee(e,'unknown document directive "'+n+'"')}if(O(e,!0,-1),e.lineIndent===0&&e.input.charCodeAt(e.position)===45&&e.input.charCodeAt(e.position+1)===45&&e.input.charCodeAt(e.position+2)===45?(e.position+=3,O(e,!0,-1)):l&&k(e,"directives end mark is expected"),ue(e,e.lineIndent-1,Ie,!1,!0),O(e,!0,-1),e.checkLineBreaks&&xr.test(e.input.slice(t,e.position))&&Ee(e,"non-ASCII line breaks are interpreted as content"),e.documents.push(e.result),e.position===e.lineStart&&Le(e)){e.input.charCodeAt(e.position)===46&&(e.position+=3,O(e,!0,-1));return}if(e.position<e.length-1)k(e,"end of the stream or a document separator is expected");else return}function Ii(e,t){e=String(e),t=t||{},e.length!==0&&(e.charCodeAt(e.length-1)!==10&&e.charCodeAt(e.length-1)!==13&&(e+=`
`),e.charCodeAt(0)===65279&&(e=e.slice(1)));var i=new Ar(e,t),n=e.indexOf("\0");for(n!==-1&&(i.position=n,k(i,"null byte is not allowed in input")),i.input+="\0";i.input.charCodeAt(i.position)===32;)i.lineIndent+=1,i.position+=1;for(;i.position<i.length-1;)Dr(i);return i.documents}function Or(e,t,i){t!==null&&typeof t=="object"&&typeof i>"u"&&(i=t,t=null);var n=Ii(e,i);if(typeof t!="function")return n;for(var r=0,l=n.length;r<l;r+=1)t(n[r])}function Nr(e,t){var i=Ii(e,t);if(i.length!==0){if(i.length===1)return i[0];throw new Y("expected a single document in the stream, but found more")}}var Fr=Or,qr=Nr,Ei={loadAll:Fr,load:qr},Pi=Object.prototype.toString,Mi=Object.prototype.hasOwnProperty,rt=65279,zr=9,ve=10,Hr=13,jr=32,Ur=33,Yr=34,Ke=35,Wr=37,Vr=38,Gr=39,Qr=42,Li=44,Kr=45,Pe=58,Jr=61,Zr=62,Xr=63,eo=64,Bi=91,Ri=93,to=96,Ti=123,io=124,Di=125,U={};U[0]="\\0";U[7]="\\a";U[8]="\\b";U[9]="\\t";U[10]="\\n";U[11]="\\v";U[12]="\\f";U[13]="\\r";U[27]="\\e";U[34]='\\"';U[92]="\\\\";U[133]="\\N";U[160]="\\_";U[8232]="\\L";U[8233]="\\P";var no=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],ro=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function oo(e,t){var i,n,r,l,o,a,s;if(t===null)return{};for(i={},n=Object.keys(t),r=0,l=n.length;r<l;r+=1)o=n[r],a=String(t[o]),o.slice(0,2)==="!!"&&(o="tag:yaml.org,2002:"+o.slice(2)),s=e.compiledTypeMap.fallback[o],s&&Mi.call(s.styleAliases,a)&&(a=s.styleAliases[a]),i[o]=a;return i}function ao(e){var t,i,n;if(t=e.toString(16).toUpperCase(),e<=255)i="x",n=2;else if(e<=65535)i="u",n=4;else if(e<=4294967295)i="U",n=8;else throw new Y("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+i+N.repeat("0",n-t.length)+t}var lo=1,xe=2;function so(e){this.schema=e.schema||tt,this.indent=Math.max(1,e.indent||2),this.noArrayIndent=e.noArrayIndent||!1,this.skipInvalid=e.skipInvalid||!1,this.flowLevel=N.isNothing(e.flowLevel)?-1:e.flowLevel,this.styleMap=oo(this.schema,e.styles||null),this.sortKeys=e.sortKeys||!1,this.lineWidth=e.lineWidth||80,this.noRefs=e.noRefs||!1,this.noCompatMode=e.noCompatMode||!1,this.condenseFlow=e.condenseFlow||!1,this.quotingType=e.quotingType==='"'?xe:lo,this.forceQuotes=e.forceQuotes||!1,this.replacer=typeof e.replacer=="function"?e.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function Yt(e,t){for(var i=N.repeat(" ",t),n=0,r=-1,l="",o,a=e.length;n<a;)r=e.indexOf(`
`,n),r===-1?(o=e.slice(n),n=a):(o=e.slice(n,r+1),n=r+1),o.length&&o!==`
`&&(l+=i),l+=o;return l}function Je(e,t){return`
`+N.repeat(" ",e.indent*t)}function co(e,t){var i,n,r;for(i=0,n=e.implicitTypes.length;i<n;i+=1)if(r=e.implicitTypes[i],r.resolve(t))return!0;return!1}function Me(e){return e===jr||e===zr}function ye(e){return 32<=e&&e<=126||161<=e&&e<=55295&&e!==8232&&e!==8233||57344<=e&&e<=65533&&e!==rt||65536<=e&&e<=1114111}function Wt(e){return ye(e)&&e!==rt&&e!==Hr&&e!==ve}function Vt(e,t,i){var n=Wt(e),r=n&&!Me(e);return(i?n:n&&e!==Li&&e!==Bi&&e!==Ri&&e!==Ti&&e!==Di)&&e!==Ke&&!(t===Pe&&!r)||Wt(t)&&!Me(t)&&e===Ke||t===Pe&&r}function ho(e){return ye(e)&&e!==rt&&!Me(e)&&e!==Kr&&e!==Xr&&e!==Pe&&e!==Li&&e!==Bi&&e!==Ri&&e!==Ti&&e!==Di&&e!==Ke&&e!==Vr&&e!==Qr&&e!==Ur&&e!==io&&e!==Jr&&e!==Zr&&e!==Gr&&e!==Yr&&e!==Wr&&e!==eo&&e!==to}function po(e){return!Me(e)&&e!==Pe}function be(e,t){var i=e.charCodeAt(t),n;return i>=55296&&i<=56319&&t+1<e.length&&(n=e.charCodeAt(t+1),n>=56320&&n<=57343)?(i-55296)*1024+n-56320+65536:i}function Oi(e){var t=/^\n* /;return t.test(e)}var Ni=1,Ze=2,Fi=3,qi=4,de=5;function uo(e,t,i,n,r,l,o,a){var s,d=0,p=null,c=!1,h=!1,u=n!==-1,f=-1,m=ho(be(e,0))&&po(be(e,e.length-1));if(t||o)for(s=0;s<e.length;d>=65536?s+=2:s++){if(d=be(e,s),!ye(d))return de;m=m&&Vt(d,p,a),p=d}else{for(s=0;s<e.length;d>=65536?s+=2:s++){if(d=be(e,s),d===ve)c=!0,u&&(h=h||s-f-1>n&&e[f+1]!==" ",f=s);else if(!ye(d))return de;m=m&&Vt(d,p,a),p=d}h=h||u&&s-f-1>n&&e[f+1]!==" "}return!c&&!h?m&&!o&&!r(e)?Ni:l===xe?de:Ze:i>9&&Oi(e)?de:o?l===xe?de:Ze:h?qi:Fi}function fo(e,t,i,n,r){e.dump=(function(){if(t.length===0)return e.quotingType===xe?'""':"''";if(!e.noCompatMode&&(no.indexOf(t)!==-1||ro.test(t)))return e.quotingType===xe?'"'+t+'"':"'"+t+"'";var l=e.indent*Math.max(1,i),o=e.lineWidth===-1?-1:Math.max(Math.min(e.lineWidth,40),e.lineWidth-l),a=n||e.flowLevel>-1&&i>=e.flowLevel;function s(d){return co(e,d)}switch(uo(t,a,e.indent,o,s,e.quotingType,e.forceQuotes&&!n,r)){case Ni:return t;case Ze:return"'"+t.replace(/'/g,"''")+"'";case Fi:return"|"+Gt(t,e.indent)+Qt(Yt(t,l));case qi:return">"+Gt(t,e.indent)+Qt(Yt(mo(t,o),l));case de:return'"'+go(t)+'"';default:throw new Y("impossible error: invalid scalar style")}})()}function Gt(e,t){var i=Oi(e)?String(t):"",n=e[e.length-1]===`
`,r=n&&(e[e.length-2]===`
`||e===`
`),l=r?"+":n?"":"-";return i+l+`
`}function Qt(e){return e[e.length-1]===`
`?e.slice(0,-1):e}function mo(e,t){for(var i=/(\n+)([^\n]*)/g,n=(function(){var d=e.indexOf(`
`);return d=d!==-1?d:e.length,i.lastIndex=d,Kt(e.slice(0,d),t)})(),r=e[0]===`
`||e[0]===" ",l,o;o=i.exec(e);){var a=o[1],s=o[2];l=s[0]===" ",n+=a+(!r&&!l&&s!==""?`
`:"")+Kt(s,t),r=l}return n}function Kt(e,t){if(e===""||e[0]===" ")return e;for(var i=/ [^ ]/g,n,r=0,l,o=0,a=0,s="";n=i.exec(e);)a=n.index,a-r>t&&(l=o>r?o:a,s+=`
`+e.slice(r,l),r=l+1),o=a;return s+=`
`,e.length-r>t&&o>r?s+=e.slice(r,o)+`
`+e.slice(o+1):s+=e.slice(r),s.slice(1)}function go(e){for(var t="",i=0,n,r=0;r<e.length;i>=65536?r+=2:r++)i=be(e,r),n=U[i],!n&&ye(i)?(t+=e[r],i>=65536&&(t+=e[r+1])):t+=n||ao(i);return t}function bo(e,t,i){var n="",r=e.tag,l,o,a;for(l=0,o=i.length;l<o;l+=1)a=i[l],e.replacer&&(a=e.replacer.call(i,String(l),a)),(Z(e,t,a,!1,!1)||typeof a>"u"&&Z(e,t,null,!1,!1))&&(n!==""&&(n+=","+(e.condenseFlow?"":" ")),n+=e.dump);e.tag=r,e.dump="["+n+"]"}function Jt(e,t,i,n){var r="",l=e.tag,o,a,s;for(o=0,a=i.length;o<a;o+=1)s=i[o],e.replacer&&(s=e.replacer.call(i,String(o),s)),(Z(e,t+1,s,!0,!0,!1,!0)||typeof s>"u"&&Z(e,t+1,null,!0,!0,!1,!0))&&((!n||r!=="")&&(r+=Je(e,t)),e.dump&&ve===e.dump.charCodeAt(0)?r+="-":r+="- ",r+=e.dump);e.tag=l,e.dump=r||"[]"}function _o(e,t,i){var n="",r=e.tag,l=Object.keys(i),o,a,s,d,p;for(o=0,a=l.length;o<a;o+=1)p="",n!==""&&(p+=", "),e.condenseFlow&&(p+='"'),s=l[o],d=i[s],e.replacer&&(d=e.replacer.call(i,s,d)),Z(e,t,s,!1,!1)&&(e.dump.length>1024&&(p+="? "),p+=e.dump+(e.condenseFlow?'"':"")+":"+(e.condenseFlow?"":" "),Z(e,t,d,!1,!1)&&(p+=e.dump,n+=p));e.tag=r,e.dump="{"+n+"}"}function vo(e,t,i,n){var r="",l=e.tag,o=Object.keys(i),a,s,d,p,c,h;if(e.sortKeys===!0)o.sort();else if(typeof e.sortKeys=="function")o.sort(e.sortKeys);else if(e.sortKeys)throw new Y("sortKeys must be a boolean or a function");for(a=0,s=o.length;a<s;a+=1)h="",(!n||r!=="")&&(h+=Je(e,t)),d=o[a],p=i[d],e.replacer&&(p=e.replacer.call(i,d,p)),Z(e,t+1,d,!0,!0,!0)&&(c=e.tag!==null&&e.tag!=="?"||e.dump&&e.dump.length>1024,c&&(e.dump&&ve===e.dump.charCodeAt(0)?h+="?":h+="? "),h+=e.dump,c&&(h+=Je(e,t)),Z(e,t+1,p,!0,c)&&(e.dump&&ve===e.dump.charCodeAt(0)?h+=":":h+=": ",h+=e.dump,r+=h));e.tag=l,e.dump=r||"{}"}function Zt(e,t,i){var n,r,l,o,a,s;for(r=i?e.explicitTypes:e.implicitTypes,l=0,o=r.length;l<o;l+=1)if(a=r[l],(a.instanceOf||a.predicate)&&(!a.instanceOf||typeof t=="object"&&t instanceof a.instanceOf)&&(!a.predicate||a.predicate(t))){if(i?a.multi&&a.representName?e.tag=a.representName(t):e.tag=a.tag:e.tag="?",a.represent){if(s=e.styleMap[a.tag]||a.defaultStyle,Pi.call(a.represent)==="[object Function]")n=a.represent(t,s);else if(Mi.call(a.represent,s))n=a.represent[s](t,s);else throw new Y("!<"+a.tag+'> tag resolver accepts not "'+s+'" style');e.dump=n}return!0}return!1}function Z(e,t,i,n,r,l,o){e.tag=null,e.dump=i,Zt(e,i,!1)||Zt(e,i,!0);var a=Pi.call(e.dump),s=n,d;n&&(n=e.flowLevel<0||e.flowLevel>t);var p=a==="[object Object]"||a==="[object Array]",c,h;if(p&&(c=e.duplicates.indexOf(i),h=c!==-1),(e.tag!==null&&e.tag!=="?"||h||e.indent!==2&&t>0)&&(r=!1),h&&e.usedDuplicates[c])e.dump="*ref_"+c;else{if(p&&h&&!e.usedDuplicates[c]&&(e.usedDuplicates[c]=!0),a==="[object Object]")n&&Object.keys(e.dump).length!==0?(vo(e,t,e.dump,r),h&&(e.dump="&ref_"+c+e.dump)):(_o(e,t,e.dump),h&&(e.dump="&ref_"+c+" "+e.dump));else if(a==="[object Array]")n&&e.dump.length!==0?(e.noArrayIndent&&!o&&t>0?Jt(e,t-1,e.dump,r):Jt(e,t,e.dump,r),h&&(e.dump="&ref_"+c+e.dump)):(bo(e,t,e.dump),h&&(e.dump="&ref_"+c+" "+e.dump));else if(a==="[object String]")e.tag!=="?"&&fo(e,e.dump,t,l,s);else{if(a==="[object Undefined]")return!1;if(e.skipInvalid)return!1;throw new Y("unacceptable kind of an object to dump "+a)}e.tag!==null&&e.tag!=="?"&&(d=encodeURI(e.tag[0]==="!"?e.tag.slice(1):e.tag).replace(/!/g,"%21"),e.tag[0]==="!"?d="!"+d:d.slice(0,18)==="tag:yaml.org,2002:"?d="!!"+d.slice(18):d="!<"+d+">",e.dump=d+" "+e.dump)}return!0}function xo(e,t){var i=[],n=[],r,l;for(Xe(e,i,n),r=0,l=n.length;r<l;r+=1)t.duplicates.push(i[n[r]]);t.usedDuplicates=new Array(l)}function Xe(e,t,i){var n,r,l;if(e!==null&&typeof e=="object")if(r=t.indexOf(e),r!==-1)i.indexOf(r)===-1&&i.push(r);else if(t.push(e),Array.isArray(e))for(r=0,l=e.length;r<l;r+=1)Xe(e[r],t,i);else for(n=Object.keys(e),r=0,l=n.length;r<l;r+=1)Xe(e[n[r]],t,i)}function yo(e,t){t=t||{};var i=new so(t);i.noRefs||xo(e,i);var n=e;return i.replacer&&(n=i.replacer.call({"":n},"",n)),Z(i,0,n,!0,!0)?i.dump+`
`:""}var wo=yo,ko={dump:wo};function ot(e,t){return function(){throw new Error("Function yaml."+e+" is removed in js-yaml 4. Use yaml."+t+" instead, which is now safe by default.")}}var So=z,Co=ti,Ao=oi,$o=di,Io=hi,Eo=tt,Po=Ei.load,Mo=Ei.loadAll,Lo=ko.dump,Bo=Y,Ro={binary:gi,float:ci,map:ri,null:ai,pairs:_i,set:vi,timestamp:fi,bool:li,int:si,merge:mi,omap:bi,seq:ni,str:ii},To=ot("safeLoad","load"),Do=ot("safeLoadAll","loadAll"),Oo=ot("safeDump","dump"),we={Type:So,Schema:Co,FAILSAFE_SCHEMA:Ao,JSON_SCHEMA:$o,CORE_SCHEMA:Io,DEFAULT_SCHEMA:Eo,load:Po,loadAll:Mo,dump:Lo,YAMLException:Bo,types:Ro,safeLoad:To,safeLoadAll:Do,safeDump:Oo};function No(e,t={}){if(typeof e!="string")throw new Error("YAML input must be a string.");let i=new TextEncoder().encode(e).length,n=t.maxBytes??He.maxFileBytes;if(i>n)throw new Error(`YAML file size (${i} bytes) exceeds limit (${n} bytes).`);let r;try{r=we.load(e,{schema:we.JSON_SCHEMA})}catch(s){throw new Error(`Invalid YAML syntax: ${s.message}`)}if(!r||typeof r!="object"||Array.isArray(r))throw new Error("YAML document must represent a floor plan object.");let l=St(r),o=t.migrateLegacy!==!1?yt(l):l,a=oe(o);return{plan:o,validation:a}}function Be(e){return we.dump(e,{schema:we.JSON_SCHEMA,noRefs:!0,sortKeys:!1,lineWidth:100,indent:2})}function Fo(e,t={}){if(typeof e!="string")throw new Error("Plan input must be a string.");if(e.trimStart().startsWith("{"))try{return{format:"json",...Ct(e,t)}}catch(n){if(!(n instanceof SyntaxError))throw n}return{format:"yaml",...No(e,t)}}async function at(e,t={}){let i=t.maxBytes??He.maxFileBytes;if(e.size>i)throw new Error(`Plan file size (${e.size} bytes) exceeds limit (${i} bytes).`);return Fo(await e.text(),t)}var fe=800,me=500;function qo(e){let t=document.createElement("canvas");t.width=fe,t.height=me;let i=t.getContext("2d");if(!i)throw Error("Thumbnail canvas unavailable");let n=fe/4,r=me/4;i.drawImage(e,0,0,n,r);let l=i.getImageData(0,0,n,r).data,o=n,a=0,s=r,d=0;for(let c=0;c<r;c++)for(let h=0;h<n;h++)l[4*(c*n+h)+3]<40||(o=Math.min(o,h),a=Math.max(a,h+1),s=Math.min(s,c),d=Math.max(d,c+1));if(a<=o||d<=s)throw Error("Empty floor snapshot");let p=Math.min(fe*.89/(a-o),me*.86/(d-s));return i.clearRect(0,0,fe,me),i.imageSmoothingQuality="high",i.drawImage(e,(fe-(o+a)*p)/2,(me-(s+d)*p)/2,n*p,r*p),t}async function zo(e){let t=document.createElement("canvas"),i=Math.min(window.devicePixelRatio||1,2);t.style.cssText="position:fixed;inset:0 auto auto 0;visibility:hidden;pointer-events:none;",t.style.width=fe*1.2/i+"px",t.style.height=me*1.2/i+"px",t.setAttribute("aria-hidden","true");let n={azimuth:e.camera?.azimuth??32,elevation:Math.min(56,Math.max(40,e.camera?.elevation??49)),zoom:1},r,l;document.body.appendChild(t);try{r=ce(t,{...e,camera:n},{theme:"natural",viewMode:"isometric",onProject(){}}),l=qo(t)}finally{r?.dispose(),t.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),t.remove()}let o=await new Promise(a=>l.toBlob(a,"image/webp",.92));if(!o)throw Error("Thumbnail encoding failed");return new Promise((a,s)=>{let d=new FileReader;d.onload=()=>a(d.result),d.onerror=()=>s(d.error),d.readAsDataURL(o)})}var zi=new WeakMap,Hi=Promise.resolve();function ji(e,t,i,n,r){let l=zi.get(e);l||zi.set(e,l=new Map);let o=Hi.then(async()=>{if(!n())return;if(l.has(t))return l.get(t);let a=await i();if(!n()||!a||(r(a),!a.floors?.[0]?.rooms?.length)||(await new Promise(d=>requestAnimationFrame(d)),!n()))return;let s=await zo(a);return n()&&(l.size>=12&&l.delete(l.keys().next().value),l.set(t,s)),s});return Hi=o.catch(()=>{}),o}function Re(e){let t=(e?.floors?.[0]?.rooms||[]).map(p=>p.polygon).filter(p=>Array.isArray(p)&&p.length>=3&&p.every(c=>Array.isArray(c)&&c.length===2&&c.every(Number.isFinite)));if(!t.length)return"";let i=t.flat(),n=i.map(p=>p[0]),r=i.map(p=>p[1]),l=Math.min(...n),o=Math.min(...r),a=Math.max(...n)-l,s=Math.max(...r)-o,d=t.map((p,c)=>`<polygon fill="${["#e0c8ac","#fbfaf5","#dbddd8"][c%3]}" stroke="#525650" stroke-width=".09" points="${p.map(u=>u.join(",")).join(" ")}"/>`);return`<svg aria-hidden="true" viewBox="${l-.2} ${o-.2} ${a+.4} ${s+.4}">${d.join("")}</svg>`}var Ho={menu:"M3 6h18M3 12h18M3 18h18",plus:"M12 5v14M5 12h14",prev:"m15 6-6 6 6 6",next:"m9 6 6 6-6 6",arrow:"M5 12H19M13 6l6 6-6 6",cube:"M12 2 22 7 12 12 2 7Z M2 7V17L12 22 22 17V7 M12 12V22",ai:"M14 4H4v16h16V10M4 16l5-5 4 4 2-2 5 5M18 1l1.5 4L23 6.5 19.5 8 18 12 16.5 8 13 6.5 16.5 5Z",load:"M12 3v12M7 10l5 5 5-5M3 14v6h18v-6",plan:"M3 3h18v18H3ZM11 3v7m0 4v7m0-10h5m3 0h2",edit:"M15 5l4 4M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1z",bulb:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4",star:"M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z",copy:"M8 8h12v13H8zM4 16V3h12",del:"M3 6h18m-12 0V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",more:"M5 12a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0M11 12a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0M17 12a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0",rename:"M5 20h14M4 8V4h16v4M12 4v12M9 16h6",steps:"M4 12h.5M4 5h.5M4 19h.5M9 5h11M9 12h11M9 19h11",dashboard:"M3 3h8v10H3zM15 3h6v5h-6zM3 17h8v4H3zM15 12h6v9h-6z"},jo=`<svg class="hcl-logo" viewBox="0 0 512 512" aria-hidden="true">
  <rect x="2" y="2" width="508" height="508" rx="114" fill="#f7f8f7" stroke="#d6d8d5" stroke-width="4"/>
  <path d="M178 400H136Q112 400 112 376V136Q112 112 136 112H376Q400 112 400 136V376Q400 400 376 400H268 M112 240H232V174" fill="none" stroke="#1e211f" stroke-width="42" stroke-linejoin="round"/>
  <circle cx="305" cy="305" r="48" fill="#ff571d"/></svg>`,X=e=>String(e??"").replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),H=e=>e?`<svg class="hcl-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${Ho[e]}"/></svg>`:"",V=(e,t,i="",n="")=>`<button type="button" class="${i}" data-do="${e}" ${n?`aria-label="${X(n)}" title="${X(n)}"`:""}>${t}</button>`,ct=e=>typeof e=="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/.test(e)&&!e.includes(".."),lt=e=>e.draftRevision??e.publishedRevision,st=e=>`house_control.default.${e._hass.user.id}`;function ge(e){if(!e._hass?.user?.id)return null;try{let t=localStorage.getItem(st(e));return ct(t)?t:null}catch{return null}}function Ui(e,t){if(!e._hass?.user?.id||t!=null&&!ct(t))return!1;try{return t==null?localStorage.removeItem(st(e)):localStorage.setItem(st(e),t),!0}catch{return!1}}function Uo(e,t){let i=(n,r,l,o)=>V(n,`${H(r)}<span><b>${l}</b><small>${o}</small></span>${H("next")}`,"hcl-row");return`<section class="hcl-welcome">
    ${V("demo",`<span class="hcl-line"><span class="hcl-tag">${e("\u793A\u4F8B\u6237\u578B","Sample plan")}</span>${H("cube")}</span>
      <span class="art"></span>
      <span class="hcl-line"><span><strong>${e("\u5357\u7A97","Southlight")}</strong><small class="hc-facts"><span>${e("\u7EA6 72 m\xB2","\u2248 72 m\xB2")}</span> <span>${e("7 \u76CF\u6A21\u62DF\u706F","7 simulated lights")}</span></small></span>
      <span class="hcl-primary">${e("\u4F53\u9A8C\u793A\u4F8B","Try demo")}${H("arrow")}</span></span>`,"hcl-hero")}
    <div><h1>${t?e("\u65B0\u5EFA\u6237\u578B","New floor plan"):e("\u521B\u5EFA\u6237\u578B","Create your floor plan")}</h1>
      <p>${e("\u5148\u5EFA\u6237\u578B\uFF0C\u706F\u5149\u53EF\u4EE5\u7A0D\u540E\u518D\u7ED1\u5B9A\u3002","Choose a starting point. You can link your lights later.")}</p>
      ${i("ai","ai",e("\u7528 AI \u521B\u5EFA","Create with AI"),e("\u8BA9\u652F\u6301 MCP \u7684 AI \u52A9\u624B\u6839\u636E\u6237\u578B\u56FE\u5EFA\u6A21","Use a floor plan image with an MCP assistant"))}
      ${i("import","load",e("\u5BFC\u5165\u6237\u578B","Import a plan"),e("\u6253\u5F00\u5DF2\u6709\u7684 JSON \u6216 YAML \u6587\u4EF6","Open a JSON or YAML file"))}
      ${i("template","plan",e("\u4EE5\u5357\u7A97\u4E3A\u6A21\u677F","Start with Southlight"),e("\u590D\u5236\u793A\u4F8B\u7684\u623F\u95F4\u548C\u706F\u4F4D\uFF0C\u518D\u6309\u9700\u4FEE\u6539","Copy the rooms and light positions into a new draft"))}
    </div></section>`}function Yo(e,t,i,n,r){let l=[null,null,t("\u6838\u5BF9\u6A21\u578B","Review"),t("\u914D\u7F6E\u706F\u5149","Lights"),t("\u53D1\u5E03\u6237\u578B","Publish"),t("\u4EEA\u8868\u677F","Dashboard")],o=Date.parse(e.updatedAt),a=Number.isFinite(o)?n.format(o):"",s=e.hasDraft?e.hasPublished?t("\u6709\u672A\u53D1\u5E03\u4FEE\u6539","Unpublished changes"):t("\u8349\u7A3F","Draft"):t("\u5DF2\u53D1\u5E03","Published"),p=[Number.isFinite(e.totalAreaM2)?`${e.estimatedDimensions?t("\u7EA6 ","\u2248 "):""}${e.totalAreaM2} m\xB2`:"\u2014"];Number.isInteger(e.roomCount)&&p.push(t(`${e.roomCount} \u4E2A\u7A7A\u95F4`,`${e.roomCount} ${e.roomCount===1?"room":"rooms"}`)),e.floorCount>1&&p.push(t(`${e.floorCount} \u5C42`,`${e.floorCount} floors`));let c=e.lightCount,h=Math.min(c,Math.max(0,e.boundLightCount||0)),u=c>0?V("lights",`${H("bulb")}<span>${t("\u706F\u5149\u7ED1\u5B9A","Lights linked")}</span><b>${h}/${c}</b>${H("next")}
    <i><span style="width:${100*h/c}%"></span></i>`,"meter"):`<p class="hcl-empty">${t("\u5C1A\u672A\u8BBE\u7F6E\u706F\u4F4D","No light positions yet")}</p>`,f=X(e.name||e.id);return`<article class="tile" data-plan="${X(e.id)}">
    ${V("control",`<span class="art"></span>${i?`<span class="hcl-cap">${H("star")}${t("\u9ED8\u8BA4\u6237\u578B","Default")}</span>`:""}`,"hcl-open",t(`\u6253\u5F00 ${e.name}`,`Open ${e.name}`))}
    <div class="hcl-info">
      <div class="hcl-line"><span class="status ${e.hasDraft?e.hasPublished?"hcl-changed":"":"hcl-live"}">${s}</span>
        <small>${a?t(`${a} \u4FEE\u6539`,`Edited ${a}`):""}</small></div>
      <div class="hcl-line hcl-title"><h2 title="${f}">${f}</h2>${V("more",H("more"),"hcl-round",t(`${e.name}\u7684\u66F4\u591A\u64CD\u4F5C`,`More actions for ${e.name}`))}</div>
      <p class="hcl-props hc-facts">${p.map(m=>`<span>${X(m)}</span>`).join(" ")}</p>
      ${V("guide",`${H("steps")}<span>${t("\u914D\u7F6E\u8FDB\u5EA6","Setup progress")}</span><b>${l[r]}</b>${H("next")}`,"hcl-progress")}
      ${u}
      <div class="hcl-run">${V("control",H("cube")+t("\u6253\u5F00 3D","Open 3D"),"hcl-primary")}${V("edit",H("edit")+t("\u7F16\u8F91","Edit"),"hcl-soft")}</div>
    </div></article>`}function Wo(e,t){for(let i=1;;i++){let n=i===1?"_copy":`_copy_${i}`,r=t.slice(0,64-n.length)+n;if(!e.some(l=>l.id===r))return r}}function Vo(e,t){let i=t==="yaml",n=i?Be(e):Ce(e),r=document.createElement("a");r.href=URL.createObjectURL(new Blob([n],{type:i?"application/yaml":"application/json"})),r.download=`${e.id}.${t}`,document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),3e3)}function Go(e,t,i,n){let r=e._tr.bind(e),l=X(t.name||t.id),o=ge(e)===t.id,a=(c,h,u)=>V(c,H(h)+u,"hcl-option"),s={delete:r("\u5220\u9664\u6237\u578B\uFF1F","Delete plan?"),duplicate:r("\u590D\u5236\u6237\u578B","Duplicate plan"),rename:r("\u91CD\u547D\u540D","Rename"),export:r("\u5BFC\u51FA\u6237\u578B","Export plan")},d=(c,h,u="")=>e._openModal(`
      <div class="modal-head hcl-head"><h2>${c}</h2>
        <button type="button" class="btn" aria-label="${r("\u5173\u95ED","Close")}" data-modal-close>\u2715</button>
      </div>
      <div class="modal-body hcl-dialog">${h}<div class="hcl-error" role="alert"></div></div>
      ${u?`<div class="modal-foot hcl-foot"><button type="button" class="btn" data-modal-close>${r("\u53D6\u6D88","Cancel")}</button>${u}</div>`:""}`)?.querySelector(".modal-card"),p=d(l,`
    <small>${X(t.id)}</small>
    ${a("default","star",o?r("\u53D6\u6D88\u9ED8\u8BA4\u6237\u578B","Remove default"):r("\u8BBE\u4E3A\u6B64\u8BBE\u5907\u7684\u9ED8\u8BA4\u6237\u578B","Set as default on this device"))}
    ${t.hasPublished?a("dashboard","dashboard",r("\u4EEA\u8868\u677F\u5361\u7247","Dashboard card")):""}
    ${a("rename","rename",s.rename)}
    ${a("duplicate","copy",s.duplicate)}
    ${a("export","load",s.export)}
    ${a("delete","del",r("\u5220\u9664\u6237\u578B","Delete plan"))}`);p&&(p.querySelector("[data-do=default]").focus(),p.onclick=c=>{let h=c.target.closest("button")?.dataset.do;if(!h||!i())return;if(h==="default"){e._closeModal(),n(o?null:t.id);return}if(h==="dashboard"){e._closeModal(),e._flow("dashboard",t.id);return}if(h==="export"){let w=d(s.export,`
        <p>${r("\u6587\u4EF6\u4E0D\u5305\u542B\u706F\u5149\u7ED1\u5B9A\u3002","Files exclude light bindings.")}</p>
        <label class="field">${r("\u7248\u672C","Version")}<select class="ctrl">
          ${t.hasDraft?`<option value="draft">${r("\u8349\u7A3F","Draft")}</option>`:""}
          ${t.hasPublished?`<option value="published">${r("\u53D1\u5E03\u7248","Published")}</option>`:""}
        </select></label>
        ${a("json","load","JSON")}${a("yaml","load","YAML")}`);w.onclick=async $=>{let I=$.target.closest("button")?.dataset.do;if(!["json","yaml"].includes(I)||!i())return;let E=w.querySelector("select").value;w.inert=!0;try{let{plan:R}=await e._hass.callWS({type:"house_control/plans/get",plan_id:t.id,target:E});if(!w.isConnected||!i())return;Vo(R,I),e._closeModal()}catch(R){w.querySelector("[role=alert]").textContent=R.message||r("\u5BFC\u51FA\u5931\u8D25","Export failed")}finally{w.inert=!1}};return}let u=h==="duplicate",f=h==="delete",m=u?X((t.name||t.id).slice(0,110)+r(" \u526F\u672C"," copy")):l,g=f?`<p>${r(`\u5C06\u6C38\u4E45\u5220\u9664\u300C${l}\u300D\u7684\u8349\u7A3F\u3001\u53D1\u5E03\u7248\u3001\u5386\u53F2\u7248\u672C\u548C\u7ED1\u5B9A\u8BB0\u5F55\u3002\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002`,`Permanently delete drafts, published versions, history and bindings for \u201C${l}\u201D? This cannot be undone.`)}</p>
      <p>${r("\u4F7F\u7528\u8FD9\u4E2A\u6237\u578B\u7684\u5361\u7247\u4F1A\u5931\u6548\uFF0C\u9700\u8981\u5230\u4EEA\u8868\u677F\u91CC\u624B\u52A8\u79FB\u9664\u3002","Linked dashboard cards will stop working. Remove them manually from your dashboards.")}</p>`:`
      <label class="field">${r("\u6237\u578B\u540D\u79F0","Name")}<input class="ctrl" type="text" id="libraryName" maxlength="120" value="${m}"></label>
      ${u?`<label class="field">${r("\u6237\u578B ID","Plan ID")}<input class="ctrl" type="text" id="libraryId" maxlength="64" value="${X(Wo(e._plans,t.id))}"></label>
        <p>${r("\u526F\u672C\u4F1A\u4FDD\u5B58\u4E3A\u65B0\u8349\u7A3F\uFF0C\u4E0D\u4F1A\u590D\u5236\u8BBE\u5907\u7ED1\u5B9A\u3002","Create an independent draft without copying bindings.")}</p>`:`<p>${r("\u65B0\u540D\u79F0\u4F1A\u5148\u5B58\u5165\u8349\u7A3F\u3002\u53D1\u5E03\u540E\uFF0C\u4EEA\u8868\u677F\u624D\u4F1A\u663E\u793A\u65B0\u540D\u79F0\u3002","The new name will appear on dashboards after you publish the draft.")}</p>`}`,v=d(s[h],g,V("accept",f?r("\u6C38\u4E45\u5220\u9664","Delete permanently"):u?r("\u521B\u5EFA\u526F\u672C","Duplicate"):r("\u4FDD\u5B58","Save"),f?"btn hcl-delete":"btn hcl-accept")),b=v.querySelector("#libraryName"),S=v.querySelector("[data-do=accept]"),x=v.querySelector("[role=alert]");b?(b.focus(),b.select(),v.onkeydown=w=>{w.key==="Enter"&&!w.isComposing&&w.target.tagName==="INPUT"&&S.click()}):v.querySelector("[data-modal-close]").focus(),S.onclick=async()=>{if(!i()||e._libraryWriting)return;let w=f?{confirm:!0}:{name:b.value.trim()};if(!f&&!w.name){x.textContent=r("\u8BF7\u8F93\u5165\u6237\u578B\u540D\u79F0\u3002","Enter a name.");return}if(u&&(w.new_plan_id=v.querySelector("#libraryId").value.trim(),!ct(w.new_plan_id)||e._plans.some(I=>I.id===w.new_plan_id))){x.textContent=r("\u8BF7\u6362\u4E00\u4E2A\u672A\u4F7F\u7528\u7684\u6237\u578B ID\u3002\u53EA\u80FD\u7528\u82F1\u6587\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u70B9\u3001\u77ED\u6A2A\u7EBF\u548C\u4E0B\u5212\u7EBF\u3002","Choose a unique ID using letters, digits, dots, hyphens and underscores.");return}let $=lt(t);if(!Number.isInteger($)||$<1){x.textContent=r("\u7F3A\u5C11\u7248\u672C\u4FE1\u606F\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u3002","Missing revision. Refresh before retrying.");return}S.disabled=!0,e._libraryWriting=!0;try{await e._hass.callWS({type:`house_control/plans/${h}`,plan_id:t.id,expected_revision:$,...w})}catch(I){let E=I.code==="REVISION_CONFLICT"?r("\u6237\u578B\u5DF2\u66F4\u6539\uFF0C\u8BF7\u5237\u65B0\u5E76\u91CD\u65B0\u6838\u5BF9\u3002","The plan changed. Refresh and review it first."):I.message||r("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Unable to save. Try again.");v.isConnected?x.textContent=E:i()&&e._toast(E);return}finally{S.disabled=!1,e._libraryWriting=!1}i()&&(v.isConnected&&e._closeModal(),f&&ge(e)===t.id&&Ui(e,null),await e._flow("changed",w.new_plan_id||t.id,{action:h,sourceId:t.id}))}})}function Yi(e,t,i){let n=e._tr.bind(e),r=e._hass.user?.id,l=e._hass.connection,o=!1,a=()=>!o&&t.isConnected&&e._hass?.user?.id===r&&e._hass?.connection===l,s=new Map(e._plans.map(m=>[m.id,m])),d=i==="home"||!s.size,p=new Intl.DateTimeFormat(e._zh()?"zh-CN":"en",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),c=typeof IntersectionObserver>"u"?null:new IntersectionObserver(m=>{for(let g of m)g.isIntersecting&&(c.unobserve(g.target),h(g.target))},{root:t,rootMargin:"180px"}),h=async m=>{let g=s.get(m.closest(".tile")?.dataset.plan),v=JSON.stringify([r,g?.id,g&&lt(g),g?.updatedAt]),b=()=>a()&&m.isConnected,S=async()=>{if(!g)return te(e._zh());let{plan:x}=await e._hass.callWS({type:"house_control/plans/get",plan_id:g.id,target:"auto"});return x.metadata?.revision!==lt(g)?null:x};try{let x=await ji(e,v,S,b,w=>{m.innerHTML=Re(w)});if(!b())return;if(x){let w=new Image;w.alt="",w.src=x,m.replaceChildren(w)}else m.textContent=n("\u6682\u65E0\u7F29\u7565\u56FE","No preview")}catch{b()&&!m.childElementCount&&(m.textContent=n("\u6682\u65F6\u65E0\u6CD5\u9884\u89C8","Preview unavailable"))}},u=()=>{c?.disconnect();let m=ge(e),g=[...s.values()].sort((b,S)=>+(S.id===m)-+(b.id===m)||(Date.parse(S.updatedAt)||0)-(Date.parse(b.updatedAt)||0)),v=g.length;t.innerHTML=`<style>${Ot}</style><div class="hc-lib">
      <header class="hcl-line"><div class="hcl-brand">${V("menu",H("menu"),"hcl-round",n("\u4E3B\u83DC\u5355","Main menu"))}${jo}Arvol Studio</div>
      ${d&&v?V("library",H("prev")+n("\u6211\u7684\u6237\u578B","My plans"),"hcl-back"):V("boards",H("dashboard")+n("\u4EEA\u8868\u677F","Dashboards"),"hcl-back")}</header>
      ${d?Uo(n,v>0):`
        <div class="hcl-intro"><h1>${n("\u6211\u7684\u6237\u578B","My plans")}</h1>
          <small>${n(`${v} \u4E2A\u6237\u578B`,`${v} ${v===1?"plan":"plans"}`)}</small>
          ${V("home",H("plus")+n("\u65B0\u5EFA\u6237\u578B","New plan"),"hcl-primary")}</div>
        <section class="hcl-grid">${g.map(b=>Yo(b,n,m===b.id,p,Ye(e,b).step)).join("")}</section>`}
    </div>`;for(let b of t.querySelectorAll(".art"))c?c.observe(b):h(b)},f=m=>{let g=m.target.closest("[data-do]");if(!g||!a()||e._libraryWriting)return;let v=g.dataset.do,b=g.closest(".tile")?.dataset.plan;if(v==="boards"){let S=s.get(ge(e)),x=S?.hasPublished?S:[...s.values()].find(w=>w.hasPublished);x?e._flow("dashboard",x.id):e._openModal(`<div class="modal-head"><h2>${n("\u4EEA\u8868\u677F","Dashboards")}</h2>
        <button class="btn" data-modal-close aria-label="Close">\u2715</button></div>
        <div class="modal-body">${n("\u53D1\u5E03\u6237\u578B\u540E\uFF0C\u5C31\u80FD\u9884\u89C8\u5361\u7247\u5E76\u628A\u5B83\u6DFB\u52A0\u5230\u4EEA\u8868\u677F\u3002","Publish your first plan to preview it here and add it to a dashboard.")}</div>
        <div class="modal-foot"><a class="btn" href="/lovelace">${n("\u6253\u5F00\u4EEA\u8868\u677F","Open dashboard")}</a>
        <button class="btn primary" data-modal-close>${n("\u8FD4\u56DE\u5DE5\u4F5C\u53F0","Back to Studio")}</button></div>`)}else v==="more"?Go(e,s.get(b),a,S=>{if(!Ui(e,S)){e._toast(n("\u6B64\u8BBE\u5907\u65E0\u6CD5\u4FDD\u5B58\u9ED8\u8BA4\u8BBE\u7F6E\u3002","Cannot save a default on this device."));return}u(),t.scrollTop=0,e._toast(S?n("\u5DF2\u8BBE\u7F6E\u6B64\u8BBE\u5907\u7684\u9ED8\u8BA4\u6237\u578B\u3002","Default set on this device."):n("\u5DF2\u53D6\u6D88\u9ED8\u8BA4\u6237\u578B\u3002","Default cleared."))}):e._flow(v,b)};return t.classList.add("hc-library"),t.addEventListener("click",f),u(),()=>{o=!0,c?.disconnect(),t.removeEventListener("click",f),t.classList.remove("hc-library")}}var ht="custom:ha-house-control",Vi=/^[a-zA-Z0-9][\w.-]{0,63}$/,De=e=>Array.isArray(e)?e:[],Wi=(e,t)=>JSON.stringify(e)===JSON.stringify(t),Te=new WeakMap;async function pt(e){let t=await e.callWS({type:"lovelace/dashboards/list"});if(!Array.isArray(t))throw Error("unavailable");let i=t.filter(r=>typeof r?.url_path=="string"&&/^[\w-]+$/.test(r.url_path)),n=e.panels?.lovelace;return n?.config?.mode==="storage"&&!i.some(r=>r.url_path==="lovelace")&&i.unshift({url_path:null,title:n.title||"Overview",mode:"storage"}),i}var Oe=(e,t)=>e.callWS({type:"lovelace/config",url_path:t.url_path}),Gi=async(e,t)=>{let i=await e.callWS({type:"house_control/plans/get",plan_id:t,target:"published"});if(i?.source!=="published"||i.plan?.id!==t)throw Error("unpublished");return i};function dt(e,t,i){let n=String(t?.path||i),r=n==="."||n===".."?i:encodeURIComponent(n);return`/${e.url_path||"lovelace"}/${r}`}function ut(e){return!e||typeof e!="object"||e.strategy||e.disabled||e.cards!=null&&!Array.isArray(e.cards)||e.sections!=null&&!Array.isArray(e.sections)?null:e.panel||e.type==="panel"?"panel":e.type==="sections"||!e.type&&e.sections?"sections":!e.type||["masonry","sidebar"].includes(e.type)?"cards":null}function ft(e,t){let i=[];for(let[n,r]of De(e?.views).entries()){let l=(o,a)=>{if(!(!o||typeof o!="object")){if(o.type===ht&&o.plan_id===t){let s=De(r?.sections).find(p=>p?.cards===a),d=Array.isArray(a)&&(a===r?.cards||s&&!s.strategy&&(!s.type||s.type==="grid"));i.push({index:n,card:o,parent:d&&ut(r)&&!e.strategy?a:null});return}for(let s of Object.values(o))l(s,o)}};l(r)}return i}async function mt(e,t){if(!Vi.test(t))return[];let n=(await Promise.all((await pt(e)).filter(r=>r.mode==="storage").map(async r=>{try{let l=await Oe(e,r);return ft(l,t).filter(o=>o.card.show_draft!==!0).map(({index:o})=>({url:dt(r,l.views[o],o),title:r.title||r.url_path}))}catch{return[]}}))).flat();return n.length&&Te.set(e.connection||e,{planId:t,url:n[0].url}),n}function Qi({planId:e,viewMode:t,theme:i}){if(!e||!Vi.test(e))throw Error("unpublished");return{type:ht,plan_id:e,show_draft:!1,theme:i==="night"?"night":"natural",view_mode:t==="top"?"top":"isometric"}}function Qo(e,t){let{action:i,planId:n,index:r}=t;if(!Array.isArray(e?.views)||e.strategy)throw Error("unsupported");let l=structuredClone(e),o=ft(l,n),a=Qi(t);if(i==="add"){if(o.length)throw Error("duplicate");r===0&&!l.views.length&&l.views.push({title:"Arvol",type:"sections"});let s=l.views[r],d=ut(s);if(!d||d==="panel"&&s.cards?.length)throw Error("unsupported");if(d==="sections"){a.grid_options={columns:"full",rows:"auto"};let p=Number.isInteger(s.max_columns)?Math.max(1,Math.min(3,s.max_columns)):3,c=s.sections??=[],h=c.find(u=>u?.type==="grid"&&Array.isArray(u.cards)&&!u.cards.length&&(u.column_span==null||u.column_span===p)&&Object.keys(u).every(f=>["cards","type","column_span"].includes(f)));h?h.cards.push(a):c.push({type:"grid",column_span:p,cards:[a]})}else(s.cards??=[]).push(a)}else{let s=o[0];if(o.length!==1||s.index!==r||!s.parent)throw Error("ambiguous");if(i==="remove")s.parent.splice(s.parent.indexOf(s.card),1);else if(i==="update")Object.assign(s.card,a);else throw Error("unsupported")}return l}async function Ko(e,t,i,n,r=()=>!0){if(!e.user?.is_admin||t.mode!=="storage")throw Error("readonly");let l=Qo(i,n);if(!(await pt(e)).some(a=>a.url_path===t.url_path&&a.id===t.id&&a.mode==="storage")||(n.action!=="remove"&&await Gi(e,n.planId),!Wi(await Oe(e,t),i)||!r()))throw Error("changed");if(await e.callWS({type:"lovelace/config/save",url_path:t.url_path,config:l}),!Wi(await Oe(e,t),l))throw Error("unverified");return l}var Jo=`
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
}`;function Ki({host:e,planId:t,onChange:i}){let n=(y,A)=>e._tr(y,A),r=e._openModal(`
    <style>${Jo}</style>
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
    </div>`);if(!r)return;let l=y=>r.querySelector("#"+y),o=l("boardTarget"),a=l("planTarget"),s=l("viewIndex"),d=l("themeTarget"),p=l("viewTarget"),c=l("dashCard"),h=l("saveCard"),u=l("removeCard"),f=l("openDashboard"),m=l("dashMessage"),g=l("reloadDashboard"),v=l("dashYaml"),b=[o,a,s,d,p],S=De(e._plans).filter(y=>y.hasPublished&&y.id!==t);a.add(new Option(e._plans?.find(y=>y.id===t)?.name||t,t));for(let y of S)a.add(new Option(y.publishedName||y.name||y.id,y.id));let x=[],w,$,I,E,R=0,T=()=>h.isConnected&&r.contains(h),B=y=>({action:y,index:Number(s.value),planId:a.value,theme:d.value,viewMode:p.value});function F(){for(let y of b)y.disabled=!0;h.disabled=!0,u.hidden=f.hidden=g.hidden=!0}function P(){let y=Qi(B());if(v.value=`type: ${ht}
plan_id: ${JSON.stringify(y.plan_id)}
show_draft: false
theme: ${y.theme}
view_mode: ${y.view_mode}`,c.replaceChildren(),!I)return;let A=document.createElement("ha-house-control");if(!A.setConfig){c.textContent=n("\u8BF7\u5237\u65B0\u9875\u9762\u4EE5\u52A0\u8F7D\u5361\u7247\u3002","Refresh to load the card.");return}let L=I;try{A.hass={language:e._hass.language,states:e._hass.states,callWS:async()=>L},A.setConfig(y),A.inert=!0,c.append(A)}catch{c.textContent=n("\u65E0\u6CD5\u9884\u89C8\uFF0C\u8BF7\u68C0\u67E5\u5361\u7247\u7248\u672C\u3002","Preview unavailable. Check the card version.")}}function M(){let y=ft($,a.value);E=y[0];let A=w?.mode==="storage"&&e._hass.user?.is_admin,L=De($?.views);s.replaceChildren(),L.forEach((D,q)=>{let Q=new Option(D?.title||D?.path||n("\u89C6\u56FE ","View ")+(q+1),q),K=ut(D);Q.disabled=!K||K==="panel"&&D.cards?.length>0,s.add(Q)}),!L.length&&Array.isArray($?.views)&&s.add(new Option(n("\u65B0\u5EFA\u9996\u4E2A\u89C6\u56FE","Create first view"),"0")),s.selectedIndex=E?.index??[...s.options].findIndex(D=>!D.disabled),s.disabled=!!E||!A||s.selectedIndex<0,w&&(E||!A||!L.length)&&(f.hidden=!1,f.href=dt(w,L[E?.index??0],E?.index??0)),p.value=E?.card.view_mode==="top"?"top":"isometric",d.value=(E?.card.theme||I?.plan.theme)==="night"?"night":"natural",h.textContent=E?n("\u4FDD\u5B58\u66F4\u6539","Save changes"):n("\u6DFB\u52A0\u5361\u7247","Add card"),I?A?!Array.isArray($?.views)||$.strategy||s.selectedIndex<0?m.textContent=n("\u6CA1\u6709\u53EF\u7F16\u8F91\u7684\u89C6\u56FE\u3002\u8BF7\u5148\u65B0\u5EFA\u89C6\u56FE\uFF0C\u6216\u6362\u4E00\u4E2A\u4EEA\u8868\u677F\u3002","Choose a dashboard with editable views, or create a view in HA."):E&&(y.length>1||!E.parent)?m.textContent=n("\u5361\u7247\u5D4C\u5728\u5176\u4ED6\u5361\u7247\u91CC\uFF0C\u6216\u540C\u4E00\u6237\u578B\u6709\u591A\u5F20\u5361\u7247\u3002\u8BF7\u5230\u4EEA\u8868\u677F\u91CC\u7F16\u8F91\u3002","Nested or multiple matches. Edit them in the dashboard."):(m.textContent=E?.card.show_draft===!0?n("\u8FD9\u5F20\u5361\u7247\u4F18\u5148\u663E\u793A\u8349\u7A3F\u3002\u4FDD\u5B58\u540E\u53EA\u663E\u793A\u5DF2\u53D1\u5E03\u7684\u7248\u672C\u3002","Saving switches this card from draft preview to published only."):E?n("\u8FD9\u4E2A\u4EEA\u8868\u677F\u5DF2\u6709\u8BE5\u6237\u578B\u7684\u5361\u7247\uFF0C\u53EF\u4EE5\u8C03\u6574\u89C6\u89D2\u548C\u5916\u89C2\u3002","Already added. Adjust its display settings."):n("\u4EE5\u540E\u6BCF\u6B21\u53D1\u5E03\u6237\u578B\uFF0C\u5361\u7247\u90FD\u4F1A\u81EA\u52A8\u66F4\u65B0\u3002","The card follows future publications."),h.disabled=!1,u.hidden=!E):m.textContent=n("\u65E0\u6CD5\u76F4\u63A5\u4FEE\u6539\u8FD9\u4E2A\u4EEA\u8868\u677F\u3002\u8BF7\u6362\u4E00\u4E2A\uFF0C\u6216\u624B\u52A8\u6DFB\u52A0\u5361\u7247\u3002","Select an editable storage dashboard or use manual setup."):m.textContent=n("\u8BF7\u5148\u53D1\u5E03\u6237\u578B\uFF0C\u518D\u6DFB\u52A0\u5361\u7247\u3002","Publish the plan before adding a card."),P()}async function _(y=!1){let A=++R;F(),I=$=null,c.replaceChildren(),m.textContent=n("\u6B63\u5728\u8BFB\u53D6\u4EEA\u8868\u677F\u2026","Loading dashboards\u2026");let L=Te.get(e._hass.connection||e._hass);if(!o.options.length&&L?.planId!==t){if(await mt(e._hass,t).catch(()=>[]),!T()||A!==R)return;L=Te.get(e._hass.connection||e._hass)}let D=o.options.length?o.value:L?.planId===t?L.url.split("/")[1]:void 0;if(y){if(x=await pt(e._hass).catch(()=>[]),!T()||A!==R)return;x.sort((G,gn)=>+(gn.mode==="storage")-+(G.mode==="storage")),o.replaceChildren(...x.map(G=>new Option(G.title||G.url_path,G.url_path||"")));let K=x.find(G=>(G.url_path??"")===D||!G.url_path&&D==="lovelace");K&&(o.value=K.url_path||"")}w=x[o.selectedIndex];let[q,Q]=await Promise.all([w?.mode==="storage"?Oe(e._hass,w).catch(()=>null):null,Gi(e._hass,a.value).catch(()=>null)]);if(!(!T()||A!==R)){$=q,I=Q,I&&(a.selectedOptions[0].text=I.plan.name||a.value);for(let K of b)K.disabled=!1;g.hidden=!!(q&&I),M()}}async function C(y){if(!T()||h.disabled)return;let A=B(y),L=o.selectedOptions[0].text;if(!(y==="remove"&&!window.confirm(n(`\u4ECE\u300C${L}\u300D\u79FB\u9664\u8FD9\u5F20\u5361\u7247\uFF1F\u6237\u578B\u4F1A\u4FDD\u7559\u3002`,`Remove this card from ${L}? The plan will be kept.`)))){F(),m.textContent=n("\u6B63\u5728\u4FDD\u5B58\u2026","Saving\u2026");try{await Ko(e._hass,w,$,A,T)}catch(D){if(!T())return;g.hidden=!1,m.textContent=D.message==="changed"?n("\u4EEA\u8868\u677F\u5DF2\u5728\u522B\u5904\u66F4\u65B0\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\u540E\u518D\u7F16\u8F91\u3002","Dashboard changed. Reload before editing."):n("\u65E0\u6CD5\u786E\u8BA4\u662F\u5426\u5DF2\u4FDD\u5B58\u3002\u8BF7\u5148\u67E5\u770B\u4EEA\u8868\u677F\uFF0C\u518D\u91CD\u65B0\u8F7D\u5165\u3002","Could not confirm the save. Check the dashboard and reload.");return}T()&&(m.textContent=y==="remove"?n("\u5361\u7247\u5DF2\u79FB\u9664\uFF0C\u6237\u578B\u5DF2\u4FDD\u7559\u3002","Card removed. Plan kept."):n("\u5DF2\u4FDD\u5B58\u3002\u6253\u5F00\u4EEA\u8868\u677F\u5373\u53EF\u67E5\u770B\u3002","Saved. Open the dashboard to view it."),f.href=dt(w,$.views[A.index],A.index),f.hidden=g.hidden=!1,h.hidden=!0),Te.delete(e._hass.connection||e._hass),T()&&i?.()}}return o.onchange=a.onchange=()=>_(),d.onchange=p.onchange=P,u.onclick=()=>C("remove"),h.onclick=()=>C(E?"update":"add"),g.onclick=()=>{h.hidden=!1,_(!0)},l("copyCard").onclick=async()=>{let y=await e._copyText(v.value,v);m.textContent=y?n("\u5DF2\u590D\u5236\u5361\u7247\u914D\u7F6E","Configuration copied"):n("\u8BF7\u624B\u52A8\u590D\u5236\u914D\u7F6E\u3002","Copy the configuration manually.")},_(!0)}var Ji=`.pg-wrap{max-width:1230px;margin:auto;padding:24px 4.5% 38px;color:#232624;font:15px/1.5 -apple-system,BlinkMacSystemFont,system-ui,sans-serif}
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
`;var se=e=>String(e??"").replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`);function Zi(e,t,i){let n=e._tr.bind(e),r=e._activePlanId,l=e._serverRevision,o=e._controller.plan,{valid:a,stats:s,warnings:d,errors:p}=e._controller.validation,{step:c,reviewed:h,skipped:u,count:f,linked:m}=Dt(e),g=s?.rooms??0,v=s?.openings??0,b=[`${o.metadata?.estimatedDimensions?n("\u7EA6 ","\u2248 "):""}${s?.totalAreaM2??"\u2013"} m\xB2`,n(`${g} \u4E2A\u7A7A\u95F4`,`${g} ${g===1?"space":"spaces"}`)];i&&b.push(n(`\u95E8\u7A97\u53CA\u6D1E\u53E3 ${v} \u5904`,`${v} ${v===1?"opening":"openings"}`));let S=b.map(P=>`<span>${se(P)}</span>`).join(" "),x=(P,M,_="")=>`<button type="button" class="${_}" data-step="${P}">${se(M)}</button>`,w=o.floors.length>1?`<select aria-label="${n("\u697C\u5C42","Floor")}">${o.floors.map(P=>`<option value="${se(P.id)}">${se(P.name||P.id)}</option>`).join("")}</select>`:"",$=se(o.name||r);t.innerHTML=`<style>${Ji}</style><div class="pg-wrap">
    <div class="pg-line pg-header"><b>Arvol Studio</b>${i?x("guide",n("\u2039 \u914D\u7F6E\u8FDB\u5EA6","\u2039 Setup")):x("library",n("\u2039 \u6211\u7684\u6237\u578B","\u2039 My plans"))}</div>
    <div class="pg-layout ${i?"pg-review":""}"><div class="pg-scene">
      <div class="pg-line">${i?`<div class="pg-tabs">${x("iso","3D")}${x("top",n("\u4FEF\u89C6","Top"))}</div><div class="pg-tabs">${x("natural",n("\u81EA\u7136","Natural"))}${x("white",n("\u767D\u6A21","White model"))}</div>`:x("control",n("\u6253\u5F00 3D","Open 3D"),"pg-pill")}</div>
      <div class="pg-canvas"><canvas aria-label="${n("3D \u6237\u578B","3D floor plan")}"></canvas></div>
      <div class="pg-line">${w||(i?`<small>${n("\u62D6\u52A8\u65CB\u8F6C\uFF0C\u53CC\u6307\u7F29\u653E","Drag to rotate. Pinch to zoom.")}</small>`:"")}
      ${i?`<div>${x("out","\u2212")}${x("in","+")}${x("reset",n("\u91CD\u7F6E","Reset"))}</div>`:""}</div>
      ${i?"":`<div class="pg-line pg-caption"><div><h2>${$}</h2><small class="hc-facts">${S}</small></div>${x("edit",n("\u7F16\u8F91","Edit"),"pg-pill")}</div>`}
    </div>
    ${i?`<div class="pg-summary"><small>${$}</small><h1>${n("\u548C\u539F\u56FE\u4E00\u81F4\u5417\uFF1F","Does the layout match?")}</h1>
      <p class="hc-facts">${S}</p>
      <h3>${n("\u5148\u770B\u5E73\u9762\u5E03\u5C40","Check the layout")}</h3><p>${n("\u5207\u5230\u4FEF\u89C6\u56FE\uFF0C\u6838\u5BF9\u623F\u95F4\u5E03\u5C40\u3001\u95E8\u7A97\u4F4D\u7F6E\u548C\u671D\u5411\u3002\u4E5F\u53EF\u4EE5\u5728\u7F16\u8F91\u5668\u91CC\u53E0\u52A0\u539F\u56FE\u3002","Check rooms, openings and orientation from above. Overlay a drawing in Edit.")}</p>
      <h3>${n("\u518D\u770B\u6BD4\u4F8B","Check proportions")}</h3><p>${n("\u8F6C\u52A8\u6A21\u578B\uFF0C\u770B\u770B\u9694\u5899\u7684\u4F4D\u7F6E\u548C\u5BB6\u5177\u4E4B\u95F4\u7684\u8DDD\u79BB\u662F\u5426\u5408\u9002\u3002\u767D\u6A21\u53EA\u7528\u4E8E\u9884\u89C8\u3002","Rotate to inspect partitions and clearances. White model only affects this preview.")}</p>
      ${p.length||d.length?`<details><summary>${p.length} ${n("\u9879\u9519\u8BEF\uFF0C",p.length===1?"error, ":"errors, ")}${d.length} ${n("\u9879\u63D0\u9192",d.length===1?"warning":"warnings")}</summary>
      ${[...p,...d].map(P=>`<p>${se(P.message)}</p>`).join("")}</details>`:""}
      <div class="pg-actions">${x("edit",n("\u7F16\u8F91\u6237\u578B","Edit"))}${a?x("confirm",n("\u6838\u5BF9\u5B8C\u6210","Finish review"),"pg-primary"):""}</div></div>`:'<div class="pg-steps"></div>'}
    </div></div>`;let I=P=>t.querySelector(P),E,R=!1,T=()=>!R&&e._controller.plan===o&&e._serverRevision===l&&e._activePlanId===r;function B(P=[]){let M=c===5&&P.length>0,_=[[n("\u521B\u5EFA\u6237\u578B","Create a plan"),n("\u5DF2\u4FDD\u5B58\u5230 Home Assistant","Saved to Home Assistant")],[n("\u6838\u5BF9\u6A21\u578B","Review model"),h?n("\u5DF2\u6838\u5BF9","Reviewed"):n("\u5BF9\u7167\u5E73\u9762\u56FE\u68C0\u67E5\u5E03\u5C40\u3001\u95E8\u7A97\u548C\u5BB6\u5177","Compare layout, openings and furniture"),x("review",h?n("\u91CD\u65B0\u67E5\u770B","Review"):n("\u5F00\u59CB\u6838\u5BF9","Start review"),h?"pg-link":"pg-primary")],[n("\u914D\u7F6E\u706F\u5149\uFF08\u53EF\u9009\uFF09","Connect lights (optional)"),u?n("\u5DF2\u8DF3\u8FC7","Skipped"):m?n(`\u5DF2\u7ED1\u5B9A ${m}/${f} \u4E2A\u706F\u4F4D`,`${m} of ${f} linked`):n(`${f} \u4E2A\u706F\u4F4D\uFF0C\u53EF\u7A0D\u540E\u914D\u7F6E`,`${f} ${f===1?"light":"lights"} in this plan`),f&&c>=3?x("lights",c===3?n("\u7ED1\u5B9A\u706F\u5149","Link lights"):n("\u8C03\u6574","Edit"),c===3?"pg-primary":"pg-link")+(c===3?x("skip",n("\u7A0D\u540E\u518D\u8BF4","Skip for now")):""):""],[n("\u53D1\u5E03\u6237\u578B","Publish plan"),e._hasDraft?n("\u4F7F\u7528\u8FD9\u4E2A\u6237\u578B\u7684\u5361\u7247\u4E5F\u4F1A\u66F4\u65B0","Updates cards using this plan"):n("\u5DF2\u53D1\u5E03","Published"),c===4?x("publish",n("\u53D1\u5E03\u6237\u578B","Publish"),"pg-primary"):""],[n("\u6DFB\u52A0\u5230\u4EEA\u8868\u677F","Add to dashboard"),P.length?e._hasDraft?n("\u5361\u7247\u4ECD\u663E\u793A\u4E0A\u6B21\u53D1\u5E03\u7684\u7248\u672C","Cards still show the last publication"):P.map(C=>C.title).join(n("\u3001",", ")):c===5?n("\u9009\u62E9\u4EEA\u8868\u677F\uFF0C\u9884\u89C8\u5E76\u4FDD\u5B58\u5361\u7247","Choose a dashboard and preview the card"):n("\u53D1\u5E03\u540E\u5373\u53EF\u6DFB\u52A0","Available after publishing"),c===5||P.length?x("dashboard",P.length?n("\u7BA1\u7406\u5361\u7247","Manage cards"):n("\u6DFB\u52A0\u5230\u4EEA\u8868\u677F","Add to dashboard"),c===5?"pg-primary":"pg-link"):""]];I(".pg-steps").innerHTML=`<div class="pg-line"><h1>${n("\u914D\u7F6E\u8FDB\u5EA6","Setup")}</h1><small>${M?n("\u914D\u7F6E\u5DF2\u5B8C\u6210","Complete"):n(`\u7B2C ${c} \u6B65\uFF0C\u5171 5 \u6B65`,`Step ${c} of 5`)}</small></div>
      <ol>${_.map(([C,y,A],L)=>{let D=L+1<c||M,q=L+1===c;return`<li class="${D?"pg-done":q?"pg-now":""}" ${q&&!M?'aria-current="step"':""}>
          <span>${L===2&&u?"\u2013":D?"\u2713":L+1}</span><div><h3>${C}</h3><p>${se(y)}</p>${q&&A?`<div class="pg-actions">${A}</div>`:""}</div>${!q&&A?A:""}</li>`}).join("")}</ol>`}i||(B(),e._hasPublished&&mt(e._hass,r).then(P=>{T()&&B(P)}).catch(()=>{}));try{E=ce(I("canvas"),o,{theme:"natural",viewMode:"isometric",onProject(){}}),I("select")&&(I("select").onchange=P=>E.setFloor(P.target.value))}catch{I(".pg-canvas").textContent=n("\u65E0\u6CD5\u663E\u793A\u6A21\u578B\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u662F\u5426\u652F\u6301 WebGL 2\uFF0C\u6216\u5728\u7F16\u8F91\u5668\u4E2D\u68C0\u67E5\u6237\u578B\u3002","WebGL 2 unavailable. Check the model in Edit."),t.querySelectorAll(".pg-scene button:not(.pg-pill),[data-step=confirm]").forEach(P=>P.disabled=!0)}let F=(P,M)=>{i&&(I(`[data-step=${P}]`).setAttribute("aria-pressed","true"),I(`[data-step=${M}]`).setAttribute("aria-pressed","false"))};return F("iso","top"),F("natural","white"),t.onclick=P=>{let M=P.target.closest("[data-step]")?.dataset.step;if(M){if(!T()){e._flow("guide",r);return}if(M==="confirm"||M==="skip"){if(!a||e._pendingDraft||e._loadError)return;Tt(e,M==="skip"),e._flow("guide",r)}else M==="white"||M==="natural"?(E.setTheme(M==="white"?"architectural":"natural"),F(M,M==="white"?"natural":"white")):M==="top"||M==="iso"?(E.setViewMode(M==="top"?"top":"isometric"),F(M,M==="top"?"iso":"top")):M==="out"||M==="in"?E.zoomBy(M==="in"?1.25:.8):M==="reset"?E.resetView():e._flow(M,r)}},()=>{R=!0,t.onclick=null,E&&(E.dispose(),I("canvas")?.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext())}}function Xi(e,t,i){return Math.max(0,t)+(e>0&&Math.abs(i-e)<=2?e:0)}function Xo(e,t,i,n){let r=Math.max(0,e);return n&&(!i||i>=t-1)?`calc(100dvh - ${r}px)`:Math.max(0,(i||t)-r)+"px"}function en(e,t,i){let n=window.visualViewport,r=window.CSS?.supports("height","100dvh"),l=t.querySelector("#haMenuBtn"),o=t.querySelector(".rail-probe"),a,s,d,p=()=>{a=0;let g=e.getBoundingClientRect(),v=document.documentElement.clientWidth;if(!v||!g.width||n&&Math.abs(n.scale-1)>.01)return;let b=window.screen.width-v,S=o.offsetHeight,x=o.offsetWidth;t.classList.toggle("has-rail",!!(S||x)),t.style.setProperty("--hc-left",Xi(S,g.left,b)+"px"),t.style.setProperty("--hc-right",Xi(x,v-g.right,b)+"px"),(n?.height||window.innerHeight)>g.top&&e.style.setProperty("--hc-height",Xo(g.top,window.innerHeight,n?.height,r)),l.hidden=!e.narrow&&g.left>=44&&Math.abs(g.left-S)>2},c=()=>{a||(a=requestAnimationFrame(p))},h=()=>{c(),clearTimeout(s),clearTimeout(d),s=setTimeout(u,150),d=setTimeout(()=>{u(),i()},750)};function u(){a&&cancelAnimationFrame(a),p()}let f=new ResizeObserver(h);for(let g of[e,t,o])f.observe(g);let m=[[window,"resize"],[window,"orientationchange"],[window,"pageshow"],[document,"visibilitychange"],[n,"resize"],[n,"scroll"]];for(let[g,v]of m)g?.addEventListener(v,h);return p(),h(),{settle:h,dispose(){f.disconnect();for(let[g,v]of m)g?.removeEventListener(v,h);cancelAnimationFrame(a),clearTimeout(s),clearTimeout(d)}}}function gt(e,t){return!!e&&!!t&&Object.keys(e).length===Object.keys(t).length&&Object.entries(e).every(([i,n])=>Object.hasOwn(t,i)&&t[i]===n)}function ee(e,t){return!!e&&["on","off"].includes(t?.[e.entity_id]?.state)}function ke(e,t){let i=e?.identify_entity_id;if(e?.domain!=="light"||!ee(e,t)||!/^button\.[a-z0-9_]+$/.test(i||""))return null;let n=t[i];return n&&n.state!=="unavailable"&&n.attributes?.device_class==="identify"?i:null}function tn(e,{rooms:t,anchors:i,areas:n,entities:r,states:l,links:o,touched:a}){let s=new Map(Object.entries(o.areaBindings)),d={rooms:new Map,anchors:new Map};for(let m of e.roomMatches||[]){let{roomId:g,suggestedHaAreaId:v}=m;m.autoMatch===!1||!t.has(g)||!n.has(v)||s.has(g)||a.rooms.has(g)||(s.set(g,v),d.rooms.set(g,v))}let p=new Set(Object.values(o.entityBindings)),c=(e.entitySuggestions||[]).filter(m=>m.domain==="light"&&m.anchorId),h=m=>{let g=new Map;for(let v of c)g.set(v[m],(g.get(v[m])||0)+1);return v=>g.get(v)===1},u=h("anchorId"),f=h("entityId");for(let{anchorId:m,entityId:g,roomId:v,reason:b}of c){let S=r.get(g);!u(m)||!f(g)||a.anchors.has(m)||Object.hasOwn(o.entityBindings,m)||p.has(g)||!i.has(m)||i.get(m).roomId!==v||S?.domain!=="light"||S.auto_match===!1||!ee(S,l)||(S.area_id?b!=="name_area"||s.get(v)!==S.area_id:b!=="name_only")||d.anchors.set(m,{entityId:g,reason:b})}return d}function Ne(e,t,{rooms:i,anchors:n,entities:r,areas:l,states:o}){let a=[],s=new Map,d=!1,p=new Set;for(let[c,h,u]of[["area",i,"areaBindings"],["light",n,"entityBindings"]]){let f=new Map(Object.entries(e[u])),m=new Map(Object.entries(t[u]));for(let[g,v]of h){let b=f.get(g),S=m.get(g),x=b!==S;if(x&&a.push({kind:c,id:g,from:b,to:S}),c==="area"){x&&p.add(g),x&&S&&!l.has(S)&&(d=!0);continue}if(!S)continue;let w=r.get(S),$=[];ee(w,o)||($.push("offline"),x&&(d=!0));let I=[...m].filter(([R,T])=>R!==g&&T===S).map(([R])=>R);I.length&&$.push("shared");let E=Object.hasOwn(t.areaBindings,v.roomId)&&t.areaBindings[v.roomId];E&&w?.area_id&&E!==w.area_id&&$.push("otherArea"),w?.domain==="switch"&&$.push("switch"),w?.auto_match===!1&&$.push("special"),/旧绑定|已停用|legacy|deprecated/i.test(v.name||"")&&$.push("legacy"),$.length&&s.set(g,{warn:$,shared:I,review:x||p.has(v.roomId)&&$.includes("otherArea")})}}return{changes:a,warnings:s,blocked:d}}function nn(e){let t=[],i=new Set;for(let[n,{warn:r,shared:l,review:o}]of e){if(!o)continue;if(l.length&&!i.has(n)){let s=[n,...l];t.push({ids:s,warn:["shared"]});for(let d of s)i.add(d)}let a=r.filter(s=>s!=="shared");a.length&&t.push({ids:[n],warn:a})}return t}var Fe=e=>String(e??"").replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),qe=(e,t="id")=>new Map(e.map(i=>[i[t],i])),rn=e=>Object.fromEntries([...e].filter(([,t])=>t.value).map(([t,i])=>[t,i.value])),ze=(e,t)=>e?.name||t;function bt(e,t){let i=new Map,n=new Map;for(let[r]of e){let l=t(r);i.set(r,l),n.set(l,(n.get(l)||0)+1)}return r=>n.get(i.get(r))>1?`${i.get(r)} (${r})`:i.get(r)||r}function on(e,t,i,n,r,l,o,a){let s=new Map,d=document.createElement("select");d.className="ctrl",d.add(new Option(o,""));for(let[p,c]of i)d.add(new Option(a(c,p),p));for(let[p]of t){let c=document.createElement("label");c.className="link-row";let h=d.cloneNode(!0);h.setAttribute(r,p);let u=Object.hasOwn(n,p)?n[p]:"";u&&!i.has(u)&&h.add(new Option(u,u)),h.value=u;let f=document.createElement("b");f.textContent=l(p),c.append(f,h,document.createElement("small")),e.append(c),s.set(p,h)}return s}function an(e,t){let i=e._tr.bind(e),n=e._activePlanId;if(!n){t.innerHTML=`<div class="tab-intro">${i("\u8BF7\u5148\u4FDD\u5B58\u6237\u578B\uFF0C\u518D\u7ED1\u5B9A\u706F\u5177\u3002","Save your plan before linking lights.")}</div>`;return}let r=e._controller.plan,l=r.floors||[],o=qe(l.flatMap(_=>_.rooms||[])),a=qe(l.flatMap(_=>(_.deviceAnchors||[]).filter(C=>C.kind==="light"))),s=qe(e._haContext.areas||[],"area_id"),d=qe((e._haContext.entities||[]).filter(_=>["light","switch"].includes(_.domain)),"entity_id"),p={areaBindings:{...e._areaBindings},entityBindings:{...e._bindings}},c={anchors:new Set,rooms:new Set},h=new Map,u=bt(o,_=>ze(o.get(_),_)),f=bt(s,_=>ze(s.get(_),_)),m=bt(a,_=>{let C=a.get(_),y=ze(C,_),A=u(C?.roomId);return A&&!y.startsWith(A)?`${A} / ${y}`:y}),g=(_,C)=>_?.name&&_.name!==C?`${_.name}  (${C})`:C,v={area:u,light:m},b=_=>t.querySelector(_);t.innerHTML=`
    <section class="card link-tools">
      <h3>${i("\u706F\u5149\u7ED1\u5B9A","Light links")}<span id="linkCount"></span></h3>
      <div class="link-actions">
        <button class="btn" id="suggestBtn">${i("\u81EA\u52A8\u5339\u914D","Suggest")}</button>
        <button class="btn" id="identifyLights">${i("\u9010\u706F\u8BC6\u522B","Identify")}</button>
        <button class="btn primary" id="saveBindBtn">${i("\u6838\u5BF9\u4FEE\u6539","Review")}</button>
      </div>
      <small id="linkStatus" role="status"></small>
    </section>
    <section class="card link-list" id="linkLights"><h3>${i("\u706F\u4F4D\u4E0E\u8BBE\u5907","Lights and devices")}</h3>
      ${a.size?"":`<small>${i("\u8FD8\u6CA1\u6709\u706F\u4F4D\u3002\u8BF7\u5148\u5728\u6237\u578B\u4E2D\u6DFB\u52A0\u706F\u4F4D\u3002","Add light positions to your plan first.")}</small>`}
    </section>
    <section class="card link-list" id="linkRooms"><h3>${i("\u623F\u95F4\u4E0E\u533A\u57DF","Rooms and areas")}</h3></section>`;let S=b("#saveBindBtn"),x=b("#suggestBtn"),w=b("#identifyLights"),$=on(b("#linkLights"),a,d,p.entityBindings,"data-entity-anchor",m,i("\u672A\u7ED1\u5B9A","Not linked"),(_,C)=>(ee(_,e._hass.states)?"":i("\u79BB\u7EBF / ","Offline / "))+g(_,C)),I=on(b("#linkRooms"),o,s,p.areaBindings,"data-area-room",u,i("\u672A\u5206\u914D\u533A\u57DF","No area"),(_,C)=>f(C)),E=()=>({areaBindings:rn(I),entityBindings:rn($)}),R=()=>({rooms:o,anchors:a,areas:s,entities:d,states:e._hass.states}),T=()=>S.isConnected&&e._controller?.plan===r&&e._activePlanId===n&&e._mode==="edit"&&e._tab==="bindings"&&!e._screenName&&e._isAdmin(),B=()=>T()&&e._online&&!e._loadError&&!e._committing&&!e._loadingSeq&&!e._remoteChanged&&!e._bindingsPending,F=()=>e._toast(i("\u8BF7\u5148\u540C\u6B65\u6237\u578B\u548C\u8BBE\u5907\uFF0C\u518D\u91CD\u8BD5\u3002","Sync plans and devices before trying again.")),P=({warn:_,shared:C=[]})=>_.map(y=>({offline:i("\u8BBE\u5907\u4E0D\u53EF\u7528","Device unavailable"),shared:i(`\u4E0E${C.map(A=>`\u300C${m(A)}\u300D`).join("\u3001")}\u5171\u7528\u540C\u4E00\u8BBE\u5907`,"Shares a device with "+C.map(m).join(", ")),otherArea:i("\u8BBE\u5907\u5728\u53E6\u4E00\u4E2A\u533A\u57DF","Device is in a different area"),switch:i("\u8BF7\u786E\u8BA4\u8FD9\u4E2A\u5F00\u5173\u53EA\u63A7\u5236\u7167\u660E","Check that this switch controls lighting only"),special:i("\u8BF7\u6838\u5BF9\u8BBE\u5907\u7528\u9014\u548C\u63A7\u5236\u8303\u56F4","Check the device and what it controls"),legacy:i("\u8FD9\u662F\u65E7\u706F\u4F4D\uFF0C\u8BF7\u786E\u8BA4\u4ECD\u5728\u4F7F\u7528","Check that this older position is still in use")})[y]).join(i("\u3002",". "));function M(_){let C=E(),{changes:y,warnings:A,blocked:L}=Ne(p,C,R());e._formDirty=y.length>0,S.disabled=!e._formDirty;let D=Object.keys(C.entityBindings).length;b("#linkCount").textContent=i(`\u5DF2\u9009 ${D} / ${a.size}`,`${D} / ${a.size} selected`),b("#linkStatus").textContent=L?i("\u65B0\u9009\u7684\u8BBE\u5907\u6216\u533A\u57DF\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u3002","A new selection is unavailable. Choose another."):_||(y.length?i(`${y.length} \u9879\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58\u3002`,`Unsaved changes: ${y.length}`):i("\u81EA\u52A8\u5339\u914D\u53EA\u586B\u7A7A\u4F4D\u3002\u540C\u540D\u706F\u5177\u53EF\u9010\u4E2A\u8BC6\u522B\u3002","Suggestions fill empty fields. Identify similar lights one at a time."));for(let[q,Q]of $){let K=h.get(q),G=Q.nextElementSibling;G.classList.toggle("link-warning",A.has(q)),G.textContent=A.has(q)?P(A.get(q)):K==="name_area"?i("\u540D\u79F0\u548C\u533A\u57DF\u76F8\u7B26","Name and area match"):K==="name_only"?i("\u4EC5\u540D\u79F0\u76F8\u7B26\uFF0C\u8BF7\u6838\u5BF9\u4F4D\u7F6E","Name only. Check the location."):""}for(let[q,Q]of I)Q.nextElementSibling.textContent=Q.value&&!s.has(Q.value)?i("\u533A\u57DF\u4E0D\u53EF\u7528","Area unavailable"):"";e._updateSyncNotice()}for(let[_,C]of I)C.onchange=()=>{c.rooms.add(_);for(let[y,A]of a)A.roomId===_&&h.delete(y);M()};for(let[_,C]of $)C.onchange=()=>{c.anchors.add(_),h.delete(_),M()};M(),x.onclick=async()=>{if(!B())return F();x.disabled=!0;try{if(!await e._flushDraft()||!B())return;let _=await e._hass.callWS({type:"house_control/bindings/suggest",plan_id:n,area_bindings:E().areaBindings});if(!B()||!e.shadowRoot.getElementById("modalBackdrop").hidden)return;let C=tn(_,{...R(),links:E(),touched:c});for(let[L,D]of C.rooms)I.get(L).value=D;for(let[L,{entityId:D,reason:q}]of C.anchors)$.get(L).value=D,h.set(L,q);let y=C.anchors.size,A=C.rooms.size;M(y+A?i(`\u5DF2\u586B\u5165 ${y} \u4E2A\u706F\u4F4D\u3001${A} \u4E2A\u533A\u57DF\uFF0C\u8BF7\u6838\u5BF9\u3002`,`Suggested lights: ${y}. Areas: ${A}. Review before saving.`):i("\u6CA1\u6709\u627E\u5230\u80FD\u786E\u5B9A\u7684\u5339\u914D\u9879\u3002\u53EF\u9010\u706F\u8BC6\u522B\u6216\u624B\u52A8\u9009\u62E9\u3002","No clear matches. Identify lights or select them manually."))}catch{T()&&e._toast(i("\u5339\u914D\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Could not load suggestions. Try again."))}finally{x.disabled=!1}},w.disabled=!a.size||![...d.values()].some(_=>_.domain==="light"),w.onclick=()=>{if(!B())return F();ia(e,{tr:i,entities:d,areas:s,lights:$,anchorName:m,deviceName:g,ready:B,stale:F})},S.onclick=async()=>{if(!B())return F();if(!await e._flushDraft()||!B())return;let _=E(),C=Ne(p,_,R());if(!C.changes.length||C.blocked)return M();let y=e._serverRevision;ea(e,{tr:i,...C,names:v,areaName:f,entities:d,deviceName:g,warningText:P,reasons:h},async()=>{if(!B()||e._serverRevision!==y)return F();if(Ne(p,_,R()).blocked)return M();await ta(e,{planId:n,revision:y,before:p,after:_,current:T,tr:i})})}}function ea(e,{tr:t,changes:i,names:n,areaName:r,entities:l,deviceName:o,warnings:a,warningText:s,reasons:d},p){let c=(v,b)=>{let S=i.filter(w=>w.kind===v);if(!S.length)return"";let x=w=>v==="light"?o(l.get(w),w):r(w);return`<section><h3>${b}</h3>${S.map(({id:w,from:$,to:I})=>`
      <div class="link-diff">
        <b>${Fe(n[v](w))}</b>
        <div>${$?`<del>${Fe(x($))}</del>`:""}
        <span>${I?Fe(x(I)):t("\u89E3\u9664\u7ED1\u5B9A","Unlink")}</span></div>
        ${v==="light"&&d.get(w)==="name_only"?`<small>${t("\u4EC5\u540D\u79F0\u76F8\u7B26\uFF0C\u8BF7\u6838\u5BF9\u4F4D\u7F6E","Name only. Check the location.")}</small>`:""}
      </div>`).join("")}</section>`},h=nn(a),u=({ids:v,warn:b})=>{let S=v.map(n.light);return b.includes("shared")?t(`${S.map(x=>`\u300C${x}\u300D`).join("\u3001")}\u9009\u4E86\u540C\u4E00\u53F0\u8BBE\u5907\u3002`,`${S.join(", ")} will control the same device.`):t(`\u300C${S[0]}\u300D${s({warn:b})}\u3002`,`${S[0]} \u2014 ${s({warn:b})}.`)},f=e._openModal(`
    <div class="modal-head"><h2>${t("\u6838\u5BF9\u7ED1\u5B9A","Review links")}</h2></div>
    <div class="modal-body link-dialog">
      <small>${t("\u4FDD\u5B58\u540E\uFF0C\u5DE5\u4F5C\u53F0\u548C\u5DF2\u53D1\u5E03\u7684\u5361\u7247\u4F1A\u7ACB\u5373\u4F7F\u7528\u65B0\u7ED1\u5B9A\u3002\u706F\u5149\u72B6\u6001\u4E0D\u53D8\u3002","Studio and published cards will use these links immediately. Saving leaves lights as they are.")}</small>
      ${h.length?`<section class="link-alert">
        ${h.map(v=>`<div>${Fe(u(v))}</div>`).join("")}
        <label><input id="ackBindings" type="checkbox">${t("\u6211\u5DF2\u6838\u5BF9\uFF0C\u4FDD\u7559\u8FD9\u4E9B\u9009\u62E9","I\u2019ve checked these links and want to keep them.")}</label>
      </section>`:""}
      ${c("light",t("\u706F\u4F4D\u4E0E\u8BBE\u5907","Lights and devices"))}
      ${c("area",t("\u623F\u95F4\u4E0E\u533A\u57DF","Rooms and areas"))}
    </div>
    <div class="modal-foot">
      <button class="btn subtle" data-modal-close>${t("\u8FD4\u56DE\u4FEE\u6539","Back")}</button>
      <button id="confirmBindings" class="btn primary" ${h.length?"disabled":""}>${t("\u4FDD\u5B58\u7ED1\u5B9A","Save links")}</button>
    </div>`),m=f.querySelector("#ackBindings"),g=f.querySelector("#confirmBindings");m&&(m.onchange=()=>{g.disabled=!m.checked}),f.querySelector("[data-modal-close]").focus(),g.onclick=async()=>{!g.isConnected||m&&!m.checked||(g.disabled=!0,e._closeModal(),await p())}}async function ta(e,{planId:t,revision:i,before:n,after:r,current:l,tr:o}){let a=e.shadowRoot.getElementById("appShell");e._committing=!0,a.inert=!0;try{let s=await e._hass.callWS({type:"house_control/bindings/save",plan_id:t,expected_revision:i,expected_area_bindings:n.areaBindings,expected_entity_bindings:n.entityBindings,area_bindings:r.areaBindings,entity_bindings:r.entityBindings});if(!l())return;if(!gt(s?.areaBindings,r.areaBindings)||!gt(s?.entityBindings,r.entityBindings))throw new Error("Unexpected binding snapshot");e._areaBindings=s.areaBindings,e._bindings=s.entityBindings,e._hasStaleBindings=s.hasStaleBindings===!0,e._formDirty=!1,e._remoteChanged=!1,e._bindingsPending=null,e._rebuildLightState(),e._updateSyncNotice(),e._toast(o("\u5DF2\u4FDD\u5B58\u7ED1\u5B9A","Links saved"))}catch(s){l()&&(e._remoteChanged=s?.code==="REVISION_CONFLICT",e._invalidateBindings(),e._updateSyncNotice(),e._toast(s?.code==="REVISION_CONFLICT"?o("\u7ED1\u5B9A\u5DF2\u5728\u522B\u5904\u4FEE\u6539\uFF0C\u8BF7\u540C\u6B65\u540E\u518D\u6838\u5BF9\u3002","Links changed elsewhere. Sync and review again."):s?.code==="invalid_input"?o("\u8BBE\u5907\u6216\u533A\u57DF\u5DF2\u4E0D\u53EF\u7528\uFF0C\u672A\u4FDD\u5B58\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002","A device or area is unavailable. Reload before trying again."):o("\u65E0\u6CD5\u786E\u8BA4\u4FDD\u5B58\u7ED3\u679C\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u5E76\u91CD\u65B0\u540C\u6B65\u3002","Could not verify the save. Check devices and sync again.")));return}finally{a.inert=!!e._screenName,e._committing=!1}await e._flow("guide",t)}function ia(e,{tr:t,entities:i,areas:n,lights:r,anchorName:l,deviceName:o,ready:a,stale:s}){let d=new Set([...r.values()].map(_=>_.value)),p=_=>(d.has(_.entity_id)?4:0)+(ke(_,e._hass.states)?0:ee(_,e._hass.states)?1:2),c=[...i.values()].filter(_=>_.domain==="light").sort((_,C)=>p(_)-p(C)||_.entity_id.localeCompare(C.entity_id,"en",{numeric:!0})),h=e._openModal(`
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
    </div>`),u=_=>h.querySelector("#"+_),f=u("identifyDevice"),m=u("identifyAnchor"),g=u("useIdentified"),v=u("identifyOnce"),b=u("verifyDevice"),S=u("confirmIdentify"),x=u("identifyStatus"),w=u("prevDevice"),$=u("nextDevice"),I=u("useAndNext"),E=()=>{f.replaceChildren();for(let _ of c){let C=o(_,_.entity_id);f.add(new Option(d.has(_.entity_id)?t("\u5DF2\u9009 / ","Selected / ")+C:C,_.entity_id))}m.replaceChildren(new Option(t("\u9009\u62E9\u706F\u4F4D","Choose a position"),""));for(let[_,C]of r)m.add(new Option(l(_)+(C.value?t("\uFF08\u5DF2\u9009\uFF09"," (selected)"):""),_))};E();let R=e._hass.connection,T=()=>f.isConnected&&a()&&R===e._hass.connection,B=!1,F=()=>{w.disabled=B||f.selectedIndex===0,$.disabled=B||f.selectedIndex===c.length-1;let _=i.get(f.value);v.disabled=B||!ke(_,e._hass.states),g.disabled=B||!m.value||!ee(_,e._hass.states),I.disabled=g.disabled||$.disabled},P=()=>{let _=i.get(f.value);b.hidden=!0,S.onclick=null,m.value="",F(),u("deviceNumber").textContent=`${f.selectedIndex+1} / ${c.length}`,u("deviceInfo").textContent=`${ze(n.get(_.area_id),t("\u672A\u5206\u914D\u533A\u57DF","No area"))} / ${_.entity_id}`,x.textContent=ee(_,e._hass.states)?v.disabled?t("\u8BBE\u5907\u6CA1\u6709\u53EF\u7528\u7684\u8BC6\u522B\u6309\u94AE\u3002\u8BF7\u6838\u5BF9\u5B9E\u4F53 ID \u540E\u624B\u52A8\u9009\u62E9\u706F\u4F4D\u3002","No Identify button available. Check the entity ID and select a position manually."):t("\u8BF7\u5728\u5BB6\u4E2D\u64CD\u4F5C\uFF0C\u89C2\u5BDF\u54EA\u76CF\u706F\u54CD\u5E94\u3002","Use this at home where you can see which light responds."):t("\u706F\u5177\u79BB\u7EBF\uFF0C\u8BF7\u9009\u62E9\u5176\u4ED6\u706F\u5177\u3002","This light is offline. Choose another.")};w.onclick=()=>{f.selectedIndex--,P()},$.onclick=()=>{f.selectedIndex++,P()},f.onchange=P,m.onchange=()=>{F(),b.hidden=!0},v.onclick=()=>{if(!T())return s();let _=i.get(f.value),C=ke(_,e._hass.states);if(!C||B)return P();b.firstElementChild.textContent=t(`\u5C06\u5411 ${_.entity_id} \u53D1\u9001\u4E00\u6B21\u8BC6\u522B\u6307\u4EE4\uFF0C\u706F\u5177\u53EF\u80FD\u77ED\u6682\u95EA\u70C1\u3002`,`Send one Identify command to ${_.entity_id}? It may flash briefly.`),b.hidden=!1,S.focus(),S.onclick=async()=>{if(!(B||b.hidden||!T()||f.value!==_.entity_id)){B=f.disabled=m.disabled=!0,F(),b.hidden=!0,S.onclick=null;try{let y=await e._hass.callWS({type:"house_control/ha_context"});if(!T()||f.value!==_.entity_id)return;let A=y.entities.find(L=>L.entity_id===_.entity_id);if(A?.available===!1||ke(A,e._hass.states)!==C)return s();await e._hass.callService("button","press",{entity_id:C}),x.textContent=t("\u5DF2\u53D1\u9001\u8BC6\u522B\u6307\u4EE4\u3002\u770B\u5230\u54CD\u5E94\u540E\uFF0C\u9009\u62E9\u5BF9\u5E94\u7684\u706F\u4F4D\u3002","Identify sent. Select the position of the light that responded.")}catch{x.textContent=t("\u8BC6\u522B\u5931\u8D25\u3002\u8BF7\u68C0\u67E5\u8BBE\u5907\u662F\u5426\u5728\u7EBF\u3001\u662F\u5426\u6709\u64CD\u4F5C\u6743\u9650\u3002","Identify failed. Check the device and your permissions.")}finally{B=f.disabled=m.disabled=!1,F()}}}};let M=_=>{if(B||!T()||!ee(i.get(f.value),e._hass.states))return s();let C=r.get(m.value);if(C){if(C.value=f.value,C.onchange(),_&&!$.disabled){let y=f.selectedIndex+1;d.clear();for(let A of r.values())A.value&&d.add(A.value);E(),f.selectedIndex=y,P(),f.focus();return}e._closeModal(),C.focus()}};g.onclick=()=>M(!1),I.onclick=()=>M(!0),P(),f.focus()}var ln=`.link-tools, .link-list, .link-dialog { min-width: 0; overflow-wrap: anywhere; }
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
`;var sn=`/* Minimalist Scandinavian architectural studio styling (Natural / Architectural / Night) */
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
`;var cn=50,Se=class{constructor(t,{onChange:i=()=>{}}={}){this.plan=structuredClone(t),this.undoStack=[],this.redoStack=[],this.selected=null,this.onChange=i,this.validation=oe(this.plan)}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}setPlan(t,{resetHistory:i=!0,keepCamera:n=!1}={}){this.plan=structuredClone(t),i&&(this.undoStack=[],this.redoStack=[]),this.selected=null,this.validation=oe(this.plan),this._emit("load",n)}select(t){this.selected=t?{kind:t.kind,id:t.id}:null,this._emit("select")}dispatch(t){let i=Array.isArray(t)?t:[t],n=kt(this.plan,i,{strictValidation:!1});return n.ok&&(this.undoStack.push(structuredClone(this.plan)),this.undoStack.length>cn&&this.undoStack.shift(),this.redoStack=[],this.plan=n.plan,this.validation=n.validation,this._emit("mutate")),n}renameRoom(t,i){return this.dispatch({op:"update_room",roomId:t,name:i})}setRoomMaterial(t,i){return this.dispatch({op:"set_floor_material",roomId:t,material:i})}setAllFloorMaterial(t){return this.dispatch({op:"set_floor_material",material:t})}moveFurniture(t,i){return this.dispatch({op:"move_furniture",furnitureId:t,position:i})}resizeFurniture(t,i){return this.dispatch({op:"resize_furniture",furnitureId:t,dimensions:i})}rotateFurniture(t,{rotation:i,delta:n}){return this.dispatch({op:"rotate_furniture",furnitureId:t,...i!=null?{rotation:i}:{delta:n}})}deleteSelected(){return this.selected?this.dispatch({op:"remove_object",objectId:this.selected.id}):{ok:!1,error:{code:"NO_SELECTION",message:"Nothing selected."}}}calibrateScale({wallId:t,realLengthMeters:i,factor:n}){return this.dispatch({op:"calibrate_scale",wallId:t,realLengthMeters:i,factor:n})}repair(){let t=structuredClone(this.plan),i=wt(this.plan);return i.repairCount>0&&(this.undoStack.push(t),this.undoStack.length>cn&&this.undoStack.shift(),this.redoStack=[],this.plan=i.plan,this.validation=i.validation,this._emit("mutate")),i}undo(){return this.undoStack.length?(this.redoStack.push(structuredClone(this.plan)),this.plan=this.undoStack.pop(),this.validation=oe(this.plan),this._emit("undo"),!0):!1}redo(){return this.redoStack.length?(this.undoStack.push(structuredClone(this.plan)),this.plan=this.redoStack.pop(),this.validation=oe(this.plan),this._emit("redo"),!0):!1}findSelectedObject(){if(!this.selected)return null;for(let t of this.plan.floors||[])if(this.selected.kind==="room"){let i=(t.rooms||[]).find(n=>n.id===this.selected.id);if(i)return{kind:"room",floorId:t.id,object:i}}else if(this.selected.kind==="furniture"){let i=(t.furniture||[]).find(n=>n.id===this.selected.id);if(i)return{kind:"furniture",floorId:t.id,object:i}}return null}_emit(t,i=!1){this.selected&&!this.findSelectedObject()&&(this.selected=null),this.onChange({reason:t,keepCamera:i,plan:this.plan,selected:this.selected,validation:this.validation,canUndo:this.canUndo,canRedo:this.canRedo})}};function dn(e,t,i){let n={};for(let p of["fx","fz","fw","fd","fh","frot"]){let c=i.querySelector("#"+p),h=c.valueAsNumber;if(!Number.isFinite(h)||["fw","fd","fh"].includes(p)&&h<=0){c.focus(),c.setCustomValidity("\u8BF7\u8F93\u5165\u6709\u6548\u6570\u503C\uFF0C\u5C3A\u5BF8\u987B\u5927\u4E8E 0 / Enter a number and use positive dimensions."),c.reportValidity(),c.setCustomValidity("");return}n[p]=h}let{fx:r,fz:l,fw:o,fd:a,fh:s,frot:d}=n;return e.dispatch([{op:"move_furniture",furnitureId:t,position:[r,l]},{op:"resize_furniture",furnitureId:t,dimensions:{width:o,depth:a,height:s}},{op:"rotate_furniture",furnitureId:t,rotation:d}])}var re="template:"+Ae,hn=[{id:Ae,zh:"\u5357\u7A97\uFF0872 m\xB2\uFF09",en:"Southlight (72 m\xB2)",create:te}];function pn(e,t){if(e!==Ae)throw Error("Unknown sample: "+e);return te(t)}var un=`\u8BF7\u7528 Home Assistant \u4E2D\u7684 Arvol \u5DE5\u5177\uFF08house_control__*\uFF09\uFF0C\u6839\u636E\u6211\u4E0A\u4F20\u7684\u5E73\u9762\u56FE\u521B\u5EFA 3D \u6237\u578B\u8349\u7A3F\u3002

1. \u5148\u8C03\u7528 house_control__get_guide \u4E86\u89E3\u5750\u6807\u89C4\u5219\u548C\u53EF\u7528\u5BB6\u5177\uFF0C\u8BFB\u53D6 Home Assistant \u4E2D\u5DF2\u6709\u7684\u697C\u5C42\u3001\u533A\u57DF\u548C\u706F\u5177\u3002
2. \u786E\u8BA4\u671D\u5411\u548C\u6BD4\u4F8B\u5C3A\u3002\u5982\u679C\u56FE\u4E0A\u6CA1\u6709\u6807\u6CE8\u5C3A\u5BF8\uFF0C\u8BF7\u6309\u539F\u56FE\u6BD4\u4F8B\u4F30\u7B97\uFF0C\u5E76\u5C06 metadata.estimatedDimensions \u8BBE\u4E3A true\u3002\u4E0D\u8981\u628A\u4F30\u7B97\u503C\u5F53\u4F5C\u5B9E\u6D4B\u503C\u3002
3. \u8C03\u7528 house_control__create_plan \u521B\u5EFA\u8349\u7A3F\uFF0C\u7136\u540E\u7528 house_control__apply_operations \u6279\u91CF\u6DFB\u52A0\u623F\u95F4\u3001\u72EC\u7ACB\u9694\u65AD\u3001\u95E8\u7A97\u548C\u4E3B\u8981\u5BB6\u5177\u3002\u7528\u591A\u8FB9\u5F62\u8868\u793A\u623F\u95F4\uFF0C\u76F8\u90BB\u623F\u95F4\u7684\u516C\u5171\u8FB9\u754C\u5750\u6807\u5FC5\u987B\u4E00\u81F4\u3002\u6309\u56FE\u7EB8\u533A\u5206\u666E\u901A\u95E8\u3001\u63A8\u62C9\u95E8\u3001\u9633\u53F0\u843D\u5730\u63A8\u62C9\u95E8\u3001\u666E\u901A\u7A97\u3001\u843D\u5730\u7A97\u548C\u98D8\u7A97\u3002\u5BB6\u5177\u5C3D\u91CF\u7B80\u6D01\uFF0C\u4E0D\u8981\u6DFB\u52A0\u56FE\u4E0A\u6CA1\u6709\u7684\u623F\u95F4\u6216\u6742\u7269\u3002
4. \u8C03\u7528 house_control__validate_plan \u68C0\u67E5\u6237\u578B\u3002\u5FC5\u8981\u65F6\u7528 house_control__repair_plan \u4FEE\u590D\uFF0C\u518D\u6B21\u68C0\u67E5\uFF0C\u76F4\u5230\u6CA1\u6709\u9519\u8BEF\u3002
5. \u8C03\u7528 house_control__get_top_view \u4E0E\u539F\u56FE\u6838\u5BF9\uFF0C\u518D\u8C03\u7528 house_control__get_isometric_view \u68C0\u67E5\u4E09\u7EF4\u6BD4\u4F8B\u3002
6. \u5217\u51FA\u5404\u4E2A\u623F\u95F4\u7684\u9762\u79EF\u548C\u9700\u8981\u6211\u786E\u8BA4\u7684\u5730\u65B9\u3002\u6211\u4F1A\u5728 Arvol \u5DE5\u4F5C\u53F0\u67E5\u770B\u8349\u7A3F\u3002\u7B49\u6211\u786E\u8BA4\u540E\uFF0C\u518D\u8C03\u7528 house_control__publish_plan(confirm=true) \u53D1\u5E03\u3002`,fn=`Analyze my uploaded residential floor plan image and build a 3D floor plan draft using Home Assistant's Arvol tools (house_control__*):

1. Call house_control__get_guide first to read the coordinate rules, furniture catalog, and my Home Assistant's real floors, areas, and entities.
2. Determine orientation and scale (if no dimension labels exist, preserve visual proportions, set metadata.estimatedDimensions = true, and ask me for one known wall length afterward to run calibrate_scale).
3. Call house_control__create_plan, then batch rooms (adjacent rooms share exact boundary coordinates), openings, and essential minimalist furniture via house_control__apply_operations (no invented clutter).
4. Call house_control__validate_plan (and house_control__repair_plan if needed) until there are 0 errors.
5. Call house_control__get_top_view and house_control__get_isometric_view to verify layout and proportions.
6. Summarize room areas and uncertain items. I will inspect the live 3D draft in Home Assistant's Arvol panel and confirm before you call house_control__publish_plan(confirm=true).`,oa=`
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

`;function j(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function mn(e,t){let i=new Blob([t],{type:"text/plain;charset=utf-8"}),n=document.createElement("a");n.href=URL.createObjectURL(i),n.download=e,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3)}var _t=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._hass=null,this._route=null,this._unsubEvent=null,this._scene=null,this._controller=null,this._plans=[],this._activePlanId=null,this._publishedControl=!1,this._planSource="template",this._hasDraft=!1,this._hasPublished=!1,this._bindings={},this._bindingsPending=null,this._areaBindings={},this._haContext={floors:[],areas:[],entities:[]},this._revisions=[],this._mode="control",this._tab="edit",this._theme="natural",this._viewMode="isometric",this._lowQuality=!1,this._focusedRoomId=null,this._lightPlan=null,this._lightStore=null,this._lights=null,this._underlayUrl=null,this._underlayOpacity=.35,this._underlayScale=1,this._saveTimer=null,this._pendingDraft=null,this._saving=null,this._serverRevision=0,this._loadSeq=0,this._listSeq=0,this._selectedPlan=re,this._saveError=!1,this._loadError=!1,this._failedTarget=null,this._subscriptionError=!1,this._formDirty=!1,this._remoteChanged=!1,this._online=!0,this._saveOnLeave=()=>{this._flushDraft()},this._toastTimer=null,this._initialized=!1,this._urlLocationHandler=null}set hass(t){let i=!this._hass,n=this._online,r=this._hass?.connection!==t?.connection;this._online=Mt(t),this._hass=t,i&&this.isConnected?this._boot():this._initialized&&((r||n!==this._online)&&(this._dismissBindingDialog(),this._loadSeq++,this._listSeq++,this._startupRequest=null,this._loadingSeq=null,this._unsubscribeEvents(),this._invalidateBindings(),this._updateSyncNotice(),this._online&&this._retrySync({automatic:!0})),this._lights?.sync())}_invalidateBindings(){this._activePlanId&&(this._bindingsPending={},this._board?.cancelAdjustment(),this._refreshControls())}_updateSyncNotice(){let t=this.shadowRoot.getElementById("syncNotice");if(!t)return;let i=this.shadowRoot.getElementById("startupStatus");i&&(i.textContent=this._online?this._loadError?this._tr("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u6237\u578B","Unable to load plans"):this._tr("\u6B63\u5728\u8BFB\u53D6\u6237\u578B\u2026","Loading plans\u2026"):this._tr("\u7B49\u5F85 Home Assistant \u8FDE\u63A5\u2026","Waiting for Home Assistant\u2026"));let n=!!this._pendingDraft,r=!this._online,l=n&&this._saveError,o=this._remoteChanged&&(this._formDirty||this._tab==="bindings");t.hidden=!r&&!l&&!this._loadError&&!this._subscriptionError&&!o&&!this._bindingsPending;let a=this.shadowRoot.getElementById("livePill");if(a&&(a.hidden=this._mode!=="edit"||!this._unsubEvent||!t.hidden||n),t.hidden)return;t.querySelector("span").textContent=r?n?this._tr("\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF0C\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58","Offline with unsaved changes"):this._tr("\u5DF2\u65AD\u7EBF","Offline"):l?this._tr("\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58","Unsaved changes"):o?this._tr("\u6237\u578B\u6216\u7ED1\u5B9A\u5DF2\u5728\u522B\u5904\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002","Plan or links changed elsewhere. Reload to continue."):this._bindingsPending&&!this._loadError?this._tr("\u706F\u4F4D\u5F85\u540C\u6B65","Light bindings pending"):this._tr("\u540C\u6B65\u5931\u8D25","Sync failed");let s=t.querySelector("button");s.disabled=r,s.textContent=o?this._tr("\u67E5\u770B\u66F4\u65B0","Review"):this._tr("\u91CD\u8BD5","Retry"),s.onclick=()=>this._retrySync()}async _retrySync({automatic:t=!1}={}){if(!this._online||this._committing||this._loadingSeq)return;let i=this._controller,n=this._pendingDraft;if(this._screenName==="startup")return this._startStudio();if(this._formDirty&&!n&&this._activePlanId&&!t){this._openConfirmModal({title:this._tr("\u91CD\u65B0\u8F7D\u5165\u6237\u578B","Reload plan"),message:this._tr("\u91CD\u65B0\u8F7D\u5165\u540E\uFF0C\u5C1A\u672A\u5E94\u7528\u7684\u4FEE\u6539\u4F1A\u4E22\u5931\u3002","Reloading discards unapplied form changes."),confirmLabel:this._tr("\u653E\u5F03\u8F93\u5165\u5E76\u8F7D\u5165","Discard input and reload"),danger:!0,onConfirm:async()=>{let o=this._activePlanId;this._tab==="bindings"&&!await this._refreshPlanList()||o===this._activePlanId&&i===this._controller&&await this._loadHAPlan(o)}});return}if(!await this._flushDraft()||i!==this._controller||!this.isConnected||(this._unsubEvent||await this._subscribeEvents(),!this.isConnected||i!==this._controller||this._pendingDraft))return;let r=this._loadSeq,l=this._screenName==="home"&&!this._plans.length;if(!(!await this._refreshPlanList()||r!==this._loadSeq||this._pendingDraft)){if(l&&this._screenName==="home"&&this._plans.length&&!this._creating){await this._openInitialPlan(),this._updateSyncNotice();return}if(!n&&this._failedTarget&&!this._formDirty&&this._plans.some(o=>o.id===this._failedTarget)){let o=this._failedTarget===this._activePlanId;await this._loadHAPlan(this._failedTarget,{keepCamera:o,bindingsOnly:o,publishedOnly:o&&this._publishedControl})}else if((!n||this._bindingsPending)&&this._activePlanId){let o=this._plans.find(a=>a.id===this._activePlanId);if(o)await this._loadHAPlan(o.id,{keepCamera:!0,bindingsOnly:!0,background:!0});else if(await this._loadHAPlan(re,{background:!0})){this._setMode("control"),this._screen(this._plans.length?"library":"home");return}}if(this._screenName){let o=this._activePlanId&&["review","guide"].includes(this._screenName),a=this._screenName==="home"||!this._plans.length;this._screen(o?"guide":a?"home":"library")}this._updateSyncNotice()}}get narrow(){return this._narrow}set narrow(t){this._narrow=t,this._viewportWatch?.settle()}set route(t){this._route=t,this._initialized&&this._applyUrlIntent()}connectedCallback(){this._hass&&!this._initialized&&this._boot()}disconnectedCallback(){this._startupRequest=null,this._disposeFlow?.(),this._disposeFlow=null,this._screenName=null,this._flowSeq=(this._flowSeq||0)+1,this._importRequest=null,this._loadSeq++,this._loadingSeq=null,this._listSeq++,window.removeEventListener("pagehide",this._saveOnLeave),this._saveOnLeave(),this._chipObserver?.disconnect(),this._viewportWatch?.dispose(),this._viewportWatch=null,this._unsubscribeEvents(),clearTimeout(this._toastTimer),this._clearUnderlay(),this._modalEscHandler&&(window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=null),this._urlLocationHandler&&(window.removeEventListener("location-changed",this._urlLocationHandler),window.removeEventListener("popstate",this._urlLocationHandler),this._urlLocationHandler=null),this._disposeLights(),this._board?.destroy(),this._board=null,this._scene?.dispose(),this._scene=null,this._initialized=!1}_zh(){return/^zh/i.test(this._hass?.language||navigator.language)}_tr(t,i){return this._zh()?t:i}_isAdmin(){return this._hass?.user?!!this._hass.user.is_admin:!0}_readUrlIntent(){try{let t=new URLSearchParams(window.location.search||"");return{planId:t.get("plan_id")||null,mode:["edit","control","guide"].includes(t.get("mode"))?t.get("mode"):null}}catch{return{planId:null,mode:null}}}async _applyUrlIntent(){if(this._screenName==="startup")return;let{planId:t,mode:i}=this._readUrlIntent();if(!t||!this._plans.some(r=>r.id===t))return;let n=this._publishedControl&&(i==="edit"||i==="guide");if(!this._committing){if(this._tab==="bindings"&&this._formDirty&&(t!==this._activePlanId||i==="control"||i==="guide"))return this._leaveBindings(()=>this._applyUrlIntent());(t!==this._activePlanId||n)&&!await this._loadHAPlan(t)||(this._screen(null),i==="guide"&&this._isAdmin()?await this._flow("guide",t):i==="edit"&&this._isAdmin()?this._setMode("edit"):i==="control"&&this._setMode("control"))}}_toast(t){let i=this.shadowRoot.getElementById("toast");i&&(i.textContent=t,i.hidden=!1,this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{i.hidden=!0},2600))}async _boot(){this._initialized=!0,this._pendingDraft||(this._viewMode="isometric");let t=this._readUrlIntent();this._mode=t.mode==="edit"&&this._isAdmin()?"edit":"control";let i=this.shadowRoot;i.innerHTML=`<style>${sn}
${oa}
${ln}</style>
    <div class="panel-root" id="panelRoot" data-theme="natural">
      <div class="rail-probe" aria-hidden="true"></div>
      <div class="app mode-${this._mode}" id="appShell">
        <main class="viewport">
          <div class="topbar">
            <div class="pill-group">
              <button class="btn menu-btn" id="haMenuBtn" type="button" aria-label="Menu"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 4H16M2 9H16M2 14H16" stroke="currentColor" stroke-width="1.6"/></svg></button>
              <div class="brand">Arvol <small id="brandMode"></small></div>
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
              <button class="btn" data-theme-btn="architectural" type="button">${this._tr("\u767D\u6A21","White model")}</button>
              <button class="btn" data-theme-btn="night" type="button">${this._tr("\u591C\u95F4","Night")}</button>
              <button class="btn" id="lowQBtn" type="button" hidden>${this._tr("\u7701\u7535","Low-Q")}</button>
              <button class="btn" id="copyPromptBtn" type="button" hidden>${this._tr("\u590D\u5236 AI \u63D0\u793A\u8BCD","Copy AI Prompt")}</button>
              <button class="btn primary" id="enterEditBtn" type="button">${this._tr("\u270E \u7F16\u8F91\u6237\u578B","\u270E Edit")}</button>
              <button class="btn primary" id="donePublishBtn" type="button" hidden>${this._tr("\u2713 \u53D1\u5E03\u6237\u578B","\u2713 Publish")}</button>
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
              <p>${this._tr("\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u662F\u5426\u652F\u6301 WebGL 2\uFF0C\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u3002\u4F60\u4ECD\u53EF\u68C0\u67E5\u6237\u578B\u3001\u7ED1\u5B9A\u706F\u5149\u6216\u5BFC\u5165\u5BFC\u51FA\u6587\u4EF6\u3002","Check WebGL 2 support. Right-side controls remain active.")}</p>
            </div>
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
      <div id="flowHost" hidden></div>
          <div class="toast" id="toast" role="status" hidden></div>
          <div class="sync-notice" id="syncNotice" role="status" hidden>
            <span></span><button type="button" class="btn primary">${this._tr("\u91CD\u8BD5","Retry")}</button>
          </div>

      <div class="modal-backdrop" id="modalBackdrop" hidden></div>
    </div>`,this._pendingDraft||this._screen("startup"),this._controller=new Se(this._pendingDraft?.plan||te(this._zh()),{onChange:({reason:o,plan:a,selected:s,keepCamera:d})=>{o!=="select"&&(this._scene?.setPlan(a,{keepCamera:o!=="load"||d}),this._rebuildLightState()),this._scene&&this._scene.setSelected(this._mode==="edit"?s:null),(o==="mutate"||o==="undo"||o==="redo")&&this._scheduleAutoSaveDraft(),(o==="load"||this._tab!=="bindings"||!this._formDirty)&&this._renderSidebar(),this._renderRoomChips(),this._updateTopbarState()}});let n=i.getElementById("stage"),r=i.getElementById("panelRoot");r.dataset.theme=this._theme;let l="house-control:safe-canvas";try{r.classList.toggle("safe-canvas",localStorage.getItem(l)==="true")}catch{}this._board=Et(i.getElementById("controlHost"),{chinese:this._zh(),canvas:n,onMenu:()=>i.getElementById("haMenuBtn").click(),onPlan:o=>this._loadHAPlan(o),onLibrary:()=>this._flow("library"),onGuide:()=>this._flow("guide"),onTemplate:()=>this._flow("template"),onEdit:()=>this._flow("edit"),onTheme:o=>this._setTheme(o),onView:o=>this._setView(o),onRoom:o=>this._focusRoom(o),onSend:(o,a)=>this._toggleLight(o,a),onFloor:o=>{this._focusedRoomId=null,this._scene?.setFloor(o),this._controller.select(null),this._refreshControls()},onZoom:o=>this._scene?.zoomBy(o),onReset:()=>i.getElementById("resetCamBtn").click(),onRail:()=>{let o=r.classList.toggle("safe-canvas");try{localStorage.setItem(l,String(o))}catch{}this._refreshControls(),this._viewportWatch?.settle()}}),this._placeCanvas();try{this._scene=ce(n,this._controller.plan,{theme:this._theme,viewMode:this._viewMode,lowQuality:this._lowQuality,editable:this._mode==="edit",onPick:o=>{if(this._mode==="control"){o?.kind==="room"?this._focusRoom(o.id):o||this._focusRoom(null);return}o?.kind==="room"||o?.kind==="furniture"?this._controller.select({kind:o.kind,id:o.id}):this._controller.select(null)},onProject:(o,a)=>this._board?.project(o,a),onLightToggle:o=>this._pickLight(o),onMoveFurniture:({id:o,position:a})=>{this._mode!=="edit"||this._tab!=="edit"||this._controller.moveFurniture(o,a)}})}catch(o){console.warn("Arvol Studio WebGL unavailable:",o),i.getElementById("webglFallback").hidden=!1,this._board.setUnavailable(!0)}if(this._viewportWatch=en(this,r,()=>this._scene?.resize()),this._wireTopbar(),i.getElementById("tabBody").addEventListener("input",o=>{o.target.matches("input:not([type=file]),select,textarea")&&(this._formDirty=!0)}),this._updateTopbarState(),this._urlLocationHandler=()=>this._applyUrlIntent(),window.addEventListener("location-changed",this._urlLocationHandler),window.addEventListener("popstate",this._urlLocationHandler),window.addEventListener("pagehide",this._saveOnLeave),this._chipObserver=new ResizeObserver(()=>this._revealActiveRoom()),this._chipObserver.observe(i.getElementById("roomChips")),this._pendingDraft){this._renderRoomChips(),this._renderSidebar();let o=this._controller,a=this._activePlanId;await this._refreshPlanList()&&this.isConnected&&o===this._controller&&a&&await this._loadHAPlan(a),this.isConnected&&o===this._controller&&await this._subscribeEvents();return}await this._startStudio()}async _startStudio(){let t=this._startupRequest={},i=()=>this.isConnected&&this._online&&this._startupRequest===t;try{if(!i())return;for(await this._subscribeEvents();i();){if(t.changed=!1,!await this._refreshPlanList({confirmEmpty:!0})||!i())return;if(!t.changed&&(await this._openInitialPlan(t),!t.changed))break}}finally{this._startupRequest===t&&(this._startupRequest=null,this._updateSyncNotice())}}async _openInitialPlan(t){let{planId:i,mode:n}=this._readUrlIntent(),r=this._plans.filter(p=>p.hasPublished),l=ge(this),o=i?this._plans.find(p=>p.id===i):this._plans.find(p=>p.id===l)||(r.length===1?r[0]:null);if(!o){this._setMode("control"),this._screen(this._plans.length?"library":"home"),i&&this._toast(this._tr("\u672A\u627E\u5230\u6307\u5B9A\u6237\u578B","Requested plan not found"));return}let a=n==="edit"&&this._isAdmin(),s=n==="guide"&&this._isAdmin(),d=!a&&!s&&!!o.hasPublished;await this._loadHAPlan(o.id,{publishedOnly:d})&&(t&&(t!==this._startupRequest||t.changed)||(this._setMode(a?"edit":"control"),this._screen(s?"guide":null)))}_placeCanvas(){if(!this._board)return;let t=this.shadowRoot,i=this._board.canvas,n=t.getElementById("controlHost");this._mode==="edit"?n.after(i):n.querySelector(".hc-render").prepend(i)}_setMode(t){let i=t==="edit"&&this._isAdmin()?"edit":"control";if(i==="control"&&this._theme==="architectural"&&this._setTheme("natural"),this._mode===i&&this.shadowRoot.getElementById("appShell")?.classList.contains(`mode-${i}`)){this._updateTopbarState();return}this._mode=i;let n=this.shadowRoot.getElementById("appShell");n&&(n.classList.toggle("mode-control",i==="control"),n.classList.toggle("mode-edit",i==="edit")),this._placeCanvas(),this._scene?.setEditable(i==="edit"&&this._tab==="edit"),i==="control"?(this._flushDraft(),this._controller?.select(null),this._scene?.setSelected(null),this._scene?.focusRoom(this._focusedRoomId)):this._renderSidebar(),this._updateTopbarState(),this._renderRoomChips(),requestAnimationFrame(()=>this._scene?.resize())}_updateTopbarState(){let t=this.shadowRoot;if(!t)return;this._refreshControls();let i=this._mode==="edit",n=this._isAdmin(),r=!!(this._activePlanId&&(this._hasDraft||this._pendingDraft)),l=t.getElementById("brandMode");l&&(l.textContent=i?this._tr("\u7F16\u8F91\u4E2D","Editing"):"");let o=t.getElementById("draftIndicator");o&&(o.hidden=i||!r||!n);let a=t.getElementById("newPlanBtn");a&&(a.hidden=!i);let s=t.getElementById("lowQBtn");s&&(s.hidden=!i);let d=t.getElementById("copyPromptBtn");d&&(d.hidden=!i),this._updateSyncNotice();let p=t.getElementById("enterEditBtn");p&&(p.hidden=i||!n);let c=t.getElementById("donePublishBtn");c&&(c.hidden=!(i&&r));let h=t.getElementById("exitEditBtn");h&&(h.hidden=!i,h.textContent=r?this._tr("\u9000\u51FA\u7F16\u8F91","Exit"):this._tr("\u2713 \u5B8C\u6210\u7F16\u8F91","\u2713 Done"),h.classList.toggle("primary",!r))}_wireTopbar(){let t=this.shadowRoot,i=t.getElementById("moreTools"),n=()=>i.setAttribute("aria-expanded","false");i.onclick=()=>i.setAttribute("aria-expanded",String(i.getAttribute("aria-expanded")!=="true")),t.getElementById("appShell").addEventListener("click",r=>{i.contains(r.target)||n()}),i.closest(".topbar").onkeydown=r=>{r.key==="Escape"&&(n(),i.focus())},t.getElementById("extraTools").prepend(t.getElementById("newPlanBtn")),t.getElementById("haMenuBtn").onclick=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))},t.getElementById("planSelect").onchange=r=>{let l=r.target.value;r.target.value=this._selectedPlan,this._leaveBindings(()=>this._loadHAPlan(l))},t.getElementById("draftIndicator").onclick=()=>this._flow("edit"),t.getElementById("enterEditBtn").onclick=()=>this._flow("edit"),t.getElementById("exitEditBtn").onclick=()=>this._flow(this._activePlanId?"guide":"library"),t.getElementById("donePublishBtn").onclick=()=>this._leaveBindings(()=>this._confirmPublish({exitAfterPublish:!0})),t.getElementById("newPlanBtn").onclick=()=>this._flow("home"),t.getElementById("viewIsoBtn").onclick=()=>this._setView("isometric"),t.getElementById("viewTopBtn").onclick=()=>this._setView("top"),t.getElementById("resetCamBtn").onclick=()=>{this._focusedRoomId=null,this._scene?.resetView(),this._refreshControls(),this._renderRoomChips()},t.getElementById("lowQBtn").onclick=()=>{this._lowQuality=!this._lowQuality,this._scene?.setLowQuality(this._lowQuality),t.getElementById("lowQBtn").classList.toggle("active",this._lowQuality)},t.querySelectorAll("[data-theme-btn]").forEach(r=>{r.onclick=()=>this._setTheme(r.dataset.themeBtn)}),t.getElementById("copyPromptBtn").onclick=()=>this._openAiPromptModal(),t.querySelectorAll("[data-tab]").forEach(r=>{r.onclick=()=>{this._tab===r.dataset.tab&&this._formDirty||this._leaveBindings(()=>{this._tab=r.dataset.tab,this._scene?.setEditable(this._mode==="edit"&&this._tab==="edit"),t.querySelectorAll("[data-tab]").forEach(l=>l.classList.toggle("active",l.dataset.tab===this._tab)),this._renderSidebar(),r.closest(".sidebar").scrollTop=0})}})}_focusRoom(t){this._focusedRoomId=t||null,this._scene?.focusRoom(this._focusedRoomId),this._renderRoomChips(),this._refreshControls()}_disposeLights(){this._offLight?.(),this._lights?.dispose(),this._offLight=this._lights=this._lightStore=this._lightPlan=null}_rebuildLightState(){if(!this._controller?.plan)return;this._board?.resetBindings();for(let n of this._lightPlan?.model.lights||[])this._scene?.setLightState(n.id,$t);if(this._disposeLights(),!this._controller.validation.valid){this._refreshControls();return}try{let n=!!this._activePlanId;this._lightPlan=Pt(At(this._controller.plan),n?this._bindings:{},{saved:n,hasStaleBindings:n&&this._hasStaleBindings}),!n&&this._selectedPlan===re&&(this._lightPlan.initialBrightness=Bt())}catch(n){this._refreshControls(),this._toast(n.message);return}this._lightPlan.hasStaleBindings&&this._toast(this._tr("\u90E8\u5206\u706F\u4F4D\u5DF2\u79FB\u9664\uFF0C\u8BF7\u68C0\u67E5\u706F\u5149\u7ED1\u5B9A","Some light anchors are missing. Review bindings.")),this._lights=It(this._lightPlan,Lt(()=>this._hass),()=>this._refreshControls());let t=this._lightStore=this._lights.store,i=n=>this._scene?.setLightState(n,t.state.lights[n]);this._offLight=t.on(({id:n})=>i(n));for(let n of Object.keys(t.state.lights))i(n);this._refreshControls()}async _toggleLight(t,i){let n=this._lights;if(!(this._screenName||this._loadError||!n||this._bindingsPending||this._mode!=="control"||this._lightPlan.demo&&this._activePlanId))try{await n.send(t,i)}catch(r){n===this._lights&&this._toast(r?.message||this._tr("\u706F\u5149\u63A7\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u6743\u9650","Light control failed"))}}_pickLight(t){if(!this._board||!this._lightPlan||this._mode!=="control")return;let{demo:i,links:n}=this._lightPlan;if(!i&&!n.has(t))return;let r=this._scene?.floorId,l=a=>a.find(s=>i?s.id===t:n.get(s.id)===n.get(t)),o=l(Ue(this._lightPlan,r,this._focusedRoomId));!o&&this._focusedRoomId&&(this._focusRoom(null),o=l(Ue(this._lightPlan,r,null))),o&&this._board.selectLight(o.id)}_refreshControls(){if(!this._board||this._mode!=="control"||!this._controller)return;let t=this._controller.plan,i=t.floors||[],n=i.find(d=>d.id===this._scene?.floorId)||i[0],r=this._lightPlan,l=r?.demo&&!this._activePlanId,o=this._lights?.controls(n?.id,this._focusedRoomId,!!this._bindingsPending)||[],a=o.filter(d=>d.on&&d.available).length,s=a?this._tr(`${a} \u76CF\u706F\u4EAE\u7740`,`${a} on`):this._tr("\u672A\u5F00\u706F","All off");o.length?o.every(d=>!d.available)&&(s=this._tr("\u706F\u5177\u4E0D\u53EF\u7528","Lights unavailable")):r?.hasStaleBindings?s=this._tr("\u6CA1\u6709\u6709\u6548\u7ED1\u5B9A","No valid bindings"):this._focusedRoomId?s=this._tr("\u6B64\u623F\u95F4\u6CA1\u6709\u53EF\u63A7\u706F\u5177","No lights in room"):s=this._tr("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"),this._board.update({planId:this._selectedPlan,title:t.name||t.id,status:s,lights:o,plans:Array.from(this.shadowRoot.getElementById("planSelect").options,d=>({id:d.value,name:d.text})),hint:l?this._tr("\u6F14\u793A","Demo"):this._planSource==="draft"?this._tr("\u8349\u7A3F","Draft"):"",floors:i,floorId:n?.id,rooms:n?.rooms||[],roomId:this._focusedRoomId,theme:this._theme,view:this._viewMode,saved:!!this._activePlanId,canEdit:this._isAdmin()&&!!this._activePlanId,safeCanvas:this.shadowRoot.getElementById("panelRoot").classList.contains("safe-canvas")})}_leaveBindings(t){if(this._tab!=="bindings"||!this._formDirty)return t();this._openConfirmModal({title:this._tr("\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u7684\u7ED1\u5B9A\uFF1F","Discard unsaved links?"),message:this._tr("\u5F53\u524D\u9009\u62E9\u8FD8\u6CA1\u6709\u4FDD\u5B58\u3002\u53D6\u6D88\u540E\u53EF\u7EE7\u7EED\u4FEE\u6539\u3002","Cancel to continue editing your selections."),confirmLabel:this._tr("\u653E\u5F03\u4FEE\u6539","Discard changes"),danger:!0,onConfirm:()=>(this._renderSidebar(),t())})}_dismissBindingDialog(){this.shadowRoot.getElementById("modalBackdrop")?.querySelector?.(".link-dialog")&&this._closeModal()}_closeModal(){let t=this.shadowRoot.getElementById("modalBackdrop");t&&(t.querySelector?.(".link-dialog")&&(this.shadowRoot.getElementById("appShell").inert=!!this._screenName||!!this._committing),t.hidden=!0,t.replaceChildren(),this._modalEscHandler&&(window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=null))}_openModal(t){let i=this.shadowRoot.getElementById("modalBackdrop");return i?(this._dismissBindingDialog(),i.innerHTML=`<div class="modal-card" role="dialog" aria-modal="true">${t}</div>`,i.querySelector(".link-dialog")&&(i.querySelector(".modal-card").setAttribute("aria-label",i.querySelector("h2").textContent),this.shadowRoot.getElementById("appShell").inert=!0),i.hidden=!1,i.onclick=n=>{n.target===i&&this._closeModal()},this._modalEscHandler&&window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=n=>{n.key==="Escape"&&this._closeModal()},window.addEventListener("keydown",this._modalEscHandler),i.querySelectorAll("[data-modal-close]").forEach(n=>{n.onclick=()=>this._closeModal()}),i):null}async _copyText(t,i=null){try{if(navigator.clipboard?.writeText&&window.isSecureContext)return await navigator.clipboard.writeText(t),!0}catch{}try{let n=i||document.createElement("textarea");i||(n.value=t,n.setAttribute("readonly",""),n.style.cssText="position:fixed;top:-9999px;left:-9999px;opacity:0;",this.shadowRoot.appendChild(n)),n.focus(),n.select(),n.setSelectionRange(0,n.value.length);let r=document.execCommand("copy");return i||n.remove(),!!r}catch{return!1}}_buildAiPrompt(){let t=this._zh()?un:fn;if(!this._activePlanId)return t;let i=this._zh()?`

\u8BF7\u76F4\u63A5\u66F4\u65B0\u6237\u578B ${this._activePlanId} \u7684\u8349\u7A3F\uFF0C\u4E0D\u8981\u53E6\u5EFA\u6237\u578B\u3002`:`

Target plan_id: ${this._activePlanId} (update this draft directly instead of creating another ID).`;return t+i}async _openAiPromptModal(t=!1){let i=t?this._zh()?un:fn:this._buildAiPrompt(),n=await this._copyText(i),r=n?`<span class="badge ok">\u2713 ${this._tr("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","Copied to clipboard")}</span>`:`<span class="badge">${this._tr("\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u590D\u5236","Click Copy below")}</span>`,l=this._openModal(`
      <div class="modal-head">
        <h2>${this._tr("\u7528 AI \u521B\u5EFA\u6237\u578B","AI Floor Plan Modeling Prompt")}</h2>
        <div class="row">${r}<button class="btn" data-modal-close type="button" aria-label="Close">\u2715</button></div>
      </div>
      <div class="modal-body">
        <ol class="guide-steps">
          <li>${this._tr("\u5728 HA\u300C\u8BBE\u7F6E \u2192 \u8BBE\u5907\u4E0E\u670D\u52A1\u300D\u542F\u7528\u5B98\u65B9 <b>Model Context Protocol Server</b>\uFF0C\u5E76\u52FE\u9009 <b>Arvol</b>\u3002","Enable the built-in HA <b>Model Context Protocol Server</b> and allow <b>Arvol</b>.")}</li>
          <li>${this._tr("\u5728\u652F\u6301\u8BC6\u56FE\u7684 AI \u52A9\u624B\u91CC\u8FDE\u63A5 Home Assistant\uFF0C\u518D\u628A\u4E0B\u9762\u7684\u63D0\u793A\u8BCD\u548C\u6237\u578B\u56FE\u4E00\u8D77\u53D1\u7ED9\u5B83\u3002","Send this prompt with your floor plan image to a vision-capable AI client connected to HA MCP.")}</li>
          <li>${this._tr("\u8349\u7A3F\u751F\u6210\u540E\uFF0C\u5728\u300C\u6211\u7684\u6237\u578B\u300D\u91CC\u6253\u5F00\u300C\u914D\u7F6E\u8FDB\u5EA6\u300D\u3002\u6838\u5BF9\u6A21\u578B\u540E\u5C31\u80FD\u53D1\u5E03\uFF0C\u706F\u5149\u53EF\u4EE5\u7A0D\u540E\u518D\u7ED1\u5B9A\u3002","In My plans, open Setup. Review the draft, link lights or skip, then confirm publication.")}</li>
        </ol>
        <textarea class="prompt-area" id="aiPromptArea" spellcheck="false">${j(i)}</textarea>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr("\u5173\u95ED","Close")}</button>
        <button class="btn primary" id="modalCopyBtn" type="button">${this._tr("\u4E00\u952E\u590D\u5236\u63D0\u793A\u8BCD","Copy Prompt")}</button>
      </div>
    `);if(!l)return;let o=l.querySelector("#aiPromptArea"),a=l.querySelector("#modalCopyBtn");n&&this._toast(this._tr("\u5DF2\u590D\u5236\u63D0\u793A\u8BCD","Prompt copied")),a.onclick=async()=>{await this._copyText(o.value,o)?(a.textContent=this._tr("\u2713 \u5DF2\u590D\u5236","\u2713 Copied"),this._toast(this._tr("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","Copied to clipboard")),setTimeout(()=>{a.textContent=this._tr("\u4E00\u952E\u590D\u5236\u63D0\u793A\u8BCD","Copy Prompt")},1800)):(o.focus(),o.select(),this._toast(this._tr("\u5DF2\u5168\u9009\uFF0C\u8BF7\u6309 Ctrl/Cmd+C \u590D\u5236","Selected all \u2014 press Ctrl/Cmd+C")))}}_screen(t){let i=this.shadowRoot.getElementById("flowHost");if(i){if(this._disposeFlow?.(),this._disposeFlow=null,this._screenName=t,i.hidden=!t,i.replaceChildren(),i.scrollTop=0,this.shadowRoot.getElementById("appShell").inert=!!t,t&&this._board?.cancelAdjustment(),t==="startup"){let n=document.createElement("div");n.id="startupStatus",n.setAttribute("role","status"),n.textContent=this._tr("\u6B63\u5728\u8BFB\u53D6\u6237\u578B\u2026","Loading plans\u2026"),i.append(n);return}if(!t){this._viewportWatch?.settle();return}this._disposeFlow=["guide","review"].includes(t)?Zi(this,i,t==="review"):Yi(this,i,t)}}async _flow(t,i=this._activePlanId,n={}){if(!this.isConnected||this._committing)return;let r=this._tr.bind(this);if(this._mode==="edit"&&this._formDirty&&!this._screenName){this._openConfirmModal({title:r("\u79BB\u5F00\u7F16\u8F91\u5668","Leave editor"),message:r("\u79BB\u5F00\u540E\uFF0C\u5C1A\u672A\u5E94\u7528\u7684\u4FEE\u6539\u4F1A\u4E22\u5931\u3002","Unapplied changes in the form will be lost."),confirmLabel:r("\u653E\u5F03\u4FEE\u6539\u5E76\u79BB\u5F00","Discard and leave"),danger:!0,onConfirm:()=>(this._renderSidebar(),this._flow(t,i,n))});return}let l=this._flowSeq=(this._flowSeq||0)+1,o=()=>this._flowSeq===l&&this.isConnected;try{if(t==="menu")return this.shadowRoot.getElementById("haMenuBtn").click();if(t==="ai")return this._openAiPromptModal(!0);if(t==="template")return this._openNewPlanModal(te(this._zh()));if(t==="import")return this._pickImport();if(t==="dashboard"){if(!this._plans.some(d=>d.id===i&&d.hasPublished)){this._toast(r("\u8BF7\u5148\u53D1\u5E03\u6237\u578B","Publish the plan first"));return}return await Ki({host:this,planId:i,onChange:()=>{this.isConnected&&this._screenName==="guide"&&this._screen("guide")}})}if(t==="publish"){i===this._activePlanId&&this._confirmPublish({exitAfterPublish:!0});return}if(!await this._flushDraft()||!o())return;if(["home","library","changed"].includes(t)){if(!await this._refreshPlanList()||!o()||t==="changed"&&n.action==="delete"&&i===this._activePlanId&&(!await this._loadHAPlan(re)||!o()))return;if(t==="changed"&&n.action==="duplicate")t="guide";else{this._setMode("control"),this._screen(t==="home"||!this._plans.length?"home":"library");return}}let a=t==="demo"?re:i;if(!a||(this._publishedControl&&["guide","review","edit","lights"].includes(t)||this._selectedPlan!==a||["library","home"].includes(this._screenName)||this._loadError)&&(!await this._loadHAPlan(a)||!o()))return;if(t==="guide"||t==="review"){this._setMode("control"),this._screen(t);return}this._screen(null),t==="lights"||t==="edit"?(this._tab=t==="lights"?"bindings":"edit",this._setMode("edit"),this.shadowRoot.querySelector(`[data-tab="${this._tab}"]`).click()):this._setMode("control")}catch(a){o()&&this._toast(a.message||r("\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5","Action failed. Please retry."))}}_pickImport(){let t=document.createElement("input");t.type="file",t.accept=".json,.yaml,.yml";let i=this._importRequest={};t.onchange=async()=>{let n=t.files?.[0];if(n)try{let{plan:r,validation:l}=await at(n);if(!this.isConnected||i!==this._importRequest)return;if(!l.valid)throw Error(l.errors[0]?.message||"Invalid plan");this._openNewPlanModal(r,!0)}catch(r){this._toast(r.message||this._tr("\u5BFC\u5165\u5931\u8D25","Import failed"))}},t.click()}_openNewPlanModal(t,i=!1){let n=new Se(t).validation.stats,r=t.metadata?.estimatedDimensions?"\u2248 ":"",l=t.floors.reduce((h,u)=>h+(u.deviceAnchors||[]).filter(f=>f.kind==="light").length,0),o=this._openModal(`
      <div class="modal-head">
        <h2>${i?this._tr("\u786E\u8BA4\u5BFC\u5165","Confirm import"):this._tr("\u4EE5\u5357\u7A97\u4E3A\u6A21\u677F","Start with Southlight")}</h2>
        <button class="btn" data-modal-close type="button" aria-label="Close">\u2715</button>
      </div>
      <div class="modal-body">
        <div class="hc-import">${Re(t)}
          <div><b>${j(t.name||t.id)}</b>
          <small class="hc-facts">
            <span>${r}${n?.totalAreaM2??"\u2013"} m\xB2</span>
            <span>${n?.rooms??0} ${this._tr("\u4E2A\u7A7A\u95F4","spaces")}</span>
            <span>${l} ${this._tr("\u4E2A\u706F\u4F4D","lights")}</span>
          </small></div>
        </div>
        <div class="field"><label for="newPlanName">${this._tr("\u6237\u578B\u540D\u79F0","Name")}</label><input class="ctrl" id="newPlanName" maxlength="120" type="text" placeholder="${this._tr("\u4F8B\u5982\uFF1A\u6211\u7684\u5BB6","e.g. My Home")}" value="${this._tr("\u6211\u7684\u4F4F\u5B85","My Home")}"></div>
        <div class="field"><label for="newPlanId">${this._tr("\u6237\u578B ID","Plan ID")}</label><input class="ctrl" id="newPlanId" maxlength="64" type="text" placeholder="my_home" value="my_home"></div>
        <p>${this._tr("\u5C06\u521B\u5EFA\u4E00\u4EFD\u65B0\u8349\u7A3F\uFF0C\u4FDD\u7559\u539F\u6709\u6237\u578B\u3002\u706F\u5149\u9700\u8981\u53E6\u884C\u7ED1\u5B9A\u3002","Creates a separate draft without replacing plans or linking devices.")}</p>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr("\u53D6\u6D88","Cancel")}</button>
        <button class="btn primary" id="confirmNewPlanBtn" type="button">${this._tr("\u521B\u5EFA\u8349\u7A3F","Create Draft")}</button>
      </div>
    `);if(!o)return;let a=o.querySelector("#newPlanName"),s=o.querySelector("#newPlanId"),d=o.querySelector("#confirmNewPlanBtn"),p=i&&t?.id?t.id.toLowerCase():"my_home",c=p;for(let h=2;this._plans.some(u=>u.id===c);h++){let u="_"+h;c=p.slice(0,64-u.length)+u}s.value=c,i&&t?.name&&(a.value=String(t.name).slice(0,120)),a.focus(),a.select(),d.onclick=async()=>{let h=s.value.trim().toLowerCase().replace(/[^a-z0-9_.-]+/g,"_"),u=a.value.trim()||h;if(!/^[a-z0-9][a-z0-9_.-]{0,63}$/.test(h)||h.includes("..")){this._toast(this._tr("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6237\u578B ID","Enter a valid plan ID"));return}if(this._plans.some(f=>f.id===h)){s.setCustomValidity(this._tr("\u8FD9\u4E2A\u6237\u578B ID \u5DF2\u5728\u4F7F\u7528","This plan ID already exists")),s.reportValidity(),s.setCustomValidity("");return}if(!this._creating){this._creating=!0,d.disabled=!0;try{if(!await this._flushDraft()){d.disabled=!1;return}if(await this._hass.callWS({type:"house_control/plans/save_draft",plan_id:h,expected_revision:0,plan:{...t,id:h,name:u}}),!this.isConnected)return;d.isConnected&&this._closeModal(),this._toast(this._tr(`\u5DF2\u521B\u5EFA\u8349\u7A3F ${h}`,`Created draft ${h}`)),await this._refreshPlanList(),await this._flow("guide",h)}catch(f){d.disabled=!1,this._toast(f.message||"Create failed")}finally{this._creating=!1}}}}_openConfirmModal({title:t,message:i,confirmLabel:n,danger:r=!1,onConfirm:l}){let o=this._controller.plan,a=this._openModal(`
      <div class="modal-head">
        <h2>${j(t)}</h2>
        <button class="btn" data-modal-close type="button" aria-label="Close">\u2715</button>
      </div>
      <div class="modal-body">
        <p style="margin:0;font-size:13.5px;line-height:1.55;color:var(--text)">${j(i)}</p>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr("\u53D6\u6D88","Cancel")}</button>
        <button class="btn ${r?"danger subtle":"primary"}" id="modalConfirmOk" type="button">${j(n)}</button>
      </div>
    `);a&&(a.querySelector("#modalConfirmOk").onclick=async()=>{if(this._closeModal(),o!==this._controller.plan){this._toast(this._tr("\u6237\u578B\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u6838\u5BF9\u540E\u786E\u8BA4","The plan changed. Review it before confirming."));return}await l()})}_confirmPublish({exitAfterPublish:t=!1}={}){let i=this._activePlanId;!i||!this._hasDraft&&!this._pendingDraft||this._openConfirmModal({title:this._tr("\u53D1\u5E03\u6237\u578B","Publish plan"),message:this._tr(`\u53D1\u5E03\u300C${this._activePlanId}\u300D\u7684\u8349\u7A3F\uFF1F\u4F7F\u7528\u8FD9\u4E2A\u6237\u578B\u7684\u4EEA\u8868\u677F\u5361\u7247\u4E5F\u4F1A\u66F4\u65B0\u3002`,`Publish the draft for \u201C${this._activePlanId}\u201D? Dashboard cards using this plan will update automatically.`),confirmLabel:this._tr("\u786E\u8BA4\u53D1\u5E03","Publish"),onConfirm:async()=>{await this._commitPlanAction(i,"publish",{confirm:!0})&&(this._toast(this._tr("\u6237\u578B\u5DF2\u53D1\u5E03","Plan published")),t&&await this._flow("guide",i))}})}async _commitPlanAction(t,i,n={}){if(this._committing||this._loadingSeq||t!==this._activePlanId)return!1;let r=this.shadowRoot.getElementById("appShell");this._committing=!0,r.inert=!0;try{if(!await this._flushDraft()||t!==this._activePlanId||(await this._hass.callWS({type:"house_control/plans/"+i,plan_id:t,expected_revision:this._serverRevision,...n}),await this._refreshPlanList(),t!==this._activePlanId))return!1;let l=i==="discard_draft"&&!this._hasPublished,o=l?this._plans[0]?.id||re:t;return await this._loadHAPlan(o,{keepCamera:!l})}catch(l){return this._toast(l.message||this._tr("\u64CD\u4F5C\u5931\u8D25","Action failed")),!1}finally{r.inert=!!this._screenName,this._committing=!1}}_setTheme(t){!vt.includes(t)||t==="architectural"&&this._mode!=="edit"||(this._theme=t,this.shadowRoot.getElementById("panelRoot").dataset.theme=t,this._scene?.setTheme(t),this._refreshControls(),this.shadowRoot.querySelectorAll("[data-theme-btn]").forEach(i=>i.classList.toggle("active",i.dataset.themeBtn===t)))}_setView(t){this._viewMode=t,this._scene?.setViewMode(t),this._refreshControls(),this.shadowRoot.getElementById("viewIsoBtn").classList.toggle("active",t==="isometric"),this.shadowRoot.getElementById("viewTopBtn").classList.toggle("active",t==="top")}_unsubscribeEvents(){this._eventToken=null;try{this._unsubEvent?.()?.catch?.(()=>{})}catch{}this._unsubEvent=null}async _subscribeEvents(){if(!this._online||!this._hass?.connection?.subscribeEvents||this._eventToken)return;let t=this._eventToken={},i=this._controller,n=()=>this.isConnected&&this._controller===i&&this._eventToken===t;try{let r=await this._hass.connection.subscribeEvents(async l=>{let o=l?.data?.plan_id,a=l?.data?.action;if(!n()||this._committing||this._creating||this._libraryWriting)return;if(this._screenName==="startup"){this._startupRequest?this._startupRequest.changed=!0:await this._startStudio();return}!["home","library"].includes(this._screenName)&&o===this._activePlanId&&["bindings_saved","deleted"].includes(a)&&(this._invalidateBindings(),this._updateSyncNotice());let d=this._loadSeq,p=!this._plans.length&&!this._activePlanId&&!i.canUndo;if(await this._refreshPlanList()&&!(!n()||d!==this._loadSeq||this._loadingSeq||this._pendingDraft||this._committing)){if(this._screenName==="home"||this._screenName==="library"){this.shadowRoot.getElementById("modalBackdrop")?.querySelector(".hcl-dialog")&&(this._closeModal(),this._toast(this._tr("\u6237\u578B\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u64CD\u4F5C\u3002","Plans changed. Select an action again."))),p&&this._screenName==="home"&&this._plans.length?await this._openInitialPlan():this._screen(this._plans.length?"library":"home");return}if(o&&(this._activePlanId===o||p)){let c=this._plans.find(h=>h.id===o);if(a==="draft_saved"&&c?.draftRevision===this._serverRevision&&this._hasDraft)return;if(this._formDirty){this._remoteChanged=!0,this._updateSyncNotice();return}if(["draft_discarded","deleted"].includes(a)&&!c){await this._loadHAPlan(re,{background:!0})&&(this._setMode("control"),this._screen(this._plans.length?"library":"home"));return}if(!await this._loadHAPlan(o,{keepCamera:!p,bindingsOnly:a==="bindings_saved",background:!0}))return;this._screenName&&this._screen("guide"),this._toast(this._tr(`\u300C${o}\u300D\u5DF2\u540C\u6B65`,`Live update: ${o} (${a})`))}}},"house_control_plan_updated");n()?(this._unsubEvent=r,this._subscriptionError=!1):await r()}catch{n()&&(this._eventToken=null,this._subscriptionError=!0)}finally{this._controller===i&&this.isConnected&&this._updateSyncNotice()}}async _refreshPlanList({confirmEmpty:t=!1}={}){let i=++this._listSeq;try{let r=()=>this._hass.callWS({type:"house_control/plans/list"}),[l,o]=await Promise.all([r(),this._hass.callWS({type:"house_control/ha_context"}).catch(()=>this._haContext)]);if(i!==this._listSeq)return;let a=t&&Array.isArray(l?.plans)&&!l.plans.length?await r():l;if(i!==this._listSeq)return;if(!Array.isArray(a?.plans)||a.plans.some(s=>typeof s?.id!="string"||!s.id))throw Error(this._tr("\u6237\u578B\u5217\u8868\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u91CD\u8BD5","Incomplete plan list. Please retry."));this._loadError=!1,this._plans=a.plans,this._haContext=o||{floors:[],areas:[],entities:[]}}catch(r){return i!==this._listSeq?void 0:(this._toast(r.message||this._tr("\u52A0\u8F7D\u6237\u578B\u5217\u8868\u5931\u8D25","Could not load plans")),this._loadError=!0,this._updateSyncNotice(),!1)}let n=this.shadowRoot.getElementById("planSelect");n.replaceChildren();for(let r of this._plans){let l=r.hasDraft?r.hasPublished?this._tr(" [\u8349\u7A3F]"," [Draft]"):this._tr(" [\u65B0\u8349\u7A3F]"," [New draft]"):"",o=`${r.name} (${r.id})${l}`,a=new Option(this._plans.length===1?r.name||r.id:o,r.id);a.title=o,n.add(a)}for(let r of hn)n.add(new Option(this._tr("\u793A\u4F8B\u6237\u578B "+r.zh,"Sample plan "+r.en),"template:"+r.id));return n.value=this._selectedPlan,this._refreshControls(),!0}async _loadHAPlan(t,{keepCamera:i=!1,bindingsOnly:n=!1,discardLocal:r=!1,background:l=!1,publishedOnly:o=l&&this._publishedControl&&t===this._activePlanId}={}){let a=++this._loadSeq;this._loadingSeq=a;let s=this.shadowRoot.getElementById("planSelect");s.value=this._selectedPlan;try{if(!r&&!await this._flushDraft()||a!==this._loadSeq)return!1;let d=this._controller.plan,p=t.startsWith("template:"),c,h;do if(h=this._bindingsPending,c=p?{plan:pn(t.slice(9),this._zh()),source:"template"}:await this._hass.callWS({type:"house_control/plans/get",plan_id:t,target:o?"published":"auto"}),a!==this._loadSeq||this._controller.plan!==d)return!1;while(t===this._activePlanId&&h!==this._bindingsPending);if(!c?.plan||o&&(c.source!=="published"||c.plan.id!==t))throw new Error(this._tr("\u672A\u627E\u5230\u6237\u578B","Plan not found"));return l&&this._formDirty?(this._remoteChanged=!0,this._updateSyncNotice(),!1):(r&&(this._pendingDraft=null,this._saveError=!1),this._loadError=!1,this._failedTarget=null,this._bindingsPending=null,this._publishedControl=o,this._bindings=c.bindings||{},this._hasStaleBindings=c.hasStaleBindings===!0,this._areaBindings=c.areaBindings||{},n&&t===this._selectedPlan&&this._serverRevision===c.plan.metadata?.revision&&this._planSource===c.source?(this._rebuildLightState(),this._tab==="bindings"&&!this._formDirty&&this._renderSidebar(),!0):(t!==this._selectedPlan&&this._clearUnderlay(),this._selectedPlan=t,this._activePlanId=p?null:t,this._serverRevision=c.plan.metadata?.revision??0,this._planSource=c.source,this._hasDraft=!!c.hasDraft,this._hasPublished=!!c.hasPublished,this._revisions=[],(!i||!c.plan.floors?.some(u=>u.rooms?.some(f=>f.id===this._focusedRoomId)))&&(this._focusedRoomId=null,this._scene?.focusRoom(null)),s.value=t,this._controller.setPlan(c.plan,{keepCamera:i}),p||this._refreshRevisions(t),!0))}catch(d){return a===this._loadSeq&&(this._toast(d.message||`Failed to load ${t}`),this._failedTarget=t,this._loadError=!0,this._updateSyncNotice()),!1}finally{this._loadingSeq===a&&(this._loadingSeq=null,this._updateSyncNotice())}}async _refreshRevisions(t){let i=this._loadSeq;try{let n=await this._hass.callWS({type:"house_control/plans/revisions",plan_id:t});if(i!==this._loadSeq||t!==this._activePlanId)return;this._revisions=n?.revisions||[],this._tab==="revisions"&&this._renderSidebar()}catch(n){i===this._loadSeq&&this._tab==="revisions"&&this._toast(n.message||"History unavailable")}}_clearUnderlay(){this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=null;let t=this.shadowRoot.getElementById("underlayLayer");t&&(t.hidden=!0),this.shadowRoot.getElementById("underlayImg")?.removeAttribute("src")}_scheduleAutoSaveDraft(){this._activePlanId&&(this._pendingDraft={plan_id:this._activePlanId,plan:this._controller.plan},clearTimeout(this._saveTimer),this._saveTimer=setTimeout(()=>this._flushDraft(),650))}_flushDraft(){return clearTimeout(this._saveTimer),this._saving?this._saving:this._pendingDraft?(this._saving=this._savePendingDrafts().finally(()=>{this._saving=null}),this._saving):Promise.resolve(!0)}async _savePendingDrafts(){try{for(;this._pendingDraft;){let t=this._pendingDraft,i=await this._hass.callWS({type:"house_control/plans/save_draft",...t,expected_revision:this._serverRevision});this._serverRevision=i.revision,i.plan?.metadata&&this._controller.plan===t.plan&&(this._controller.plan.metadata=i.plan.metadata),t===this._pendingDraft&&(this._pendingDraft=null)}return this._saveError=!1,this._hasDraft=!0,this._planSource="draft",this.isConnected&&(this._updateTopbarState(),this._refreshRevisions(this._activePlanId),this._toast(this._tr("\u8349\u7A3F\u5DF2\u4FDD\u5B58","Saved changes to draft"))),!0}catch(t){return this._saveError=!0,this._updateSyncNotice(),this.isConnected&&t.code==="REVISION_CONFLICT"?this._openConfirmModal({title:this._tr("\u8349\u7A3F\u7248\u672C\u51B2\u7A81","Draft changed elsewhere"),message:this._tr("\u4FEE\u6539\u8FD8\u6CA1\u4FDD\u5B58\u3002\u8981\u4FDD\u7559\u8FD9\u4E9B\u4FEE\u6539\uFF0C\u8BF7\u70B9\u300C\u53D6\u6D88\u300D\uFF0C\u518D\u5230\u300C\u5BF9\u7167\u6237\u578B\u56FE\u300D\u5BFC\u51FA\u526F\u672C\u3002\u91CD\u65B0\u52A0\u8F7D\u4F1A\u4E22\u5931\u672C\u5730\u4FEE\u6539\u3002","Changes were not saved. Cancel to export a copy under Tools, or discard local edits and reload."),confirmLabel:this._tr("\u653E\u5F03\u672C\u5730\u4FEE\u6539\u5E76\u91CD\u65B0\u52A0\u8F7D","Discard local edits and reload"),danger:!0,onConfirm:async()=>{await this._loadHAPlan(this._activePlanId,{discardLocal:!0})}}):this._toast(t.message||this._tr("\u8349\u7A3F\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5","Save failed. Please retry.")),!1}}_renderRoomChips(){let t=this.shadowRoot.getElementById("roomChips");if(!t||!this._controller)return;t.replaceChildren();let i=this._controller.plan.floors||[],n=i.find(o=>o.id===this._scene?.floorId)||i[0];if(i.length>1&&this._scene){let o=document.createElement("select");o.className="ctrl",o.setAttribute("aria-label",this._tr("\u697C\u5C42","Floor"));for(let a of i)o.add(new Option(a.name||a.id,a.id));o.value=n.id,o.onchange=()=>{this._focusedRoomId=null,this._scene.setFloor(o.value),this._controller.select(null),this._refreshControls()},t.append(o)}let r=this._mode==="control"?!this._focusedRoomId:!this._controller.selected,l=document.createElement("button");l.className="btn"+(r?" active":""),l.textContent=this._tr("\u5168\u90E8","All"),l.onclick=()=>{this._focusedRoomId=null,this._scene?.focusRoom(null),this._mode==="edit"?this._controller.select(null):(this._renderRoomChips(),this._refreshControls())},t.append(l);for(let o of n?.rooms||[]){let a=this._mode==="control"?this._focusedRoomId===o.id:this._controller.selected?.kind==="room"&&this._controller.selected.id===o.id,s=document.createElement("button");s.className="btn"+(a?" active":""),s.textContent=o.name,s.onclick=()=>{this._mode==="control"?this._focusRoom(o.id):(this._scene?.focusRoom(o.id),this._controller.select({kind:"room",id:o.id}))},t.append(s)}this._revealActiveRoom()}_revealActiveRoom(){let t=this.shadowRoot.getElementById("roomChips"),i=t?.querySelector(".active");if(!i||!t.clientWidth)return;let n=t.getBoundingClientRect(),r=i.getBoundingClientRect();i===t.querySelector("button")?t.scrollLeft=0:r.left<n.left?t.scrollLeft+=r.left-n.left-4:r.right>n.right&&(t.scrollLeft+=r.right-n.right+4)}_renderSidebar(){let t=this.shadowRoot.getElementById("tabBody");!t||!this._controller||(this._dismissBindingDialog(),this._formDirty=!1,this._remoteChanged=!1,this._updateSyncNotice(),this._tab==="edit"?this._renderEditTab(t):this._tab==="bindings"?this._renderBindingsTab(t):this._tab==="revisions"?this._renderRevisionsTab(t):this._renderToolsTab(t))}_renderEditTab(t){let i=this._controller.validation,n=i.stats||{rooms:0,walls:0,furniture:0,totalAreaM2:0,sharedWalls:0,openings:0},r=this._controller.findSelectedObject(),l=this._controller.plan.metadata?.uncertainItems||[],o=`<div class="tab-intro">${this._tr("\u53EF\u4EE5\u4FEE\u6539\u623F\u95F4\u540D\u79F0\u548C\u5730\u677F\u6750\u8D28\uFF0C\u8C03\u6574\u5BB6\u5177\u7684\u4F4D\u7F6E\u3001\u5C3A\u5BF8\u6216\u6574\u4E2A\u6237\u578B\u7684\u6BD4\u4F8B\u3002","Edit room names, floor materials, furniture placement/size, scale, and validation.")}</div>`,a=this._activePlanId?this._hasDraft||this._pendingDraft?`<div class="draft-banner">
              <div style="font-size:12.5px;font-weight:600">${this._tr("\u6B63\u5728\u7F16\u8F91\u8349\u7A3F\u3002\u53D1\u5E03\u540E\uFF0C\u4EEA\u8868\u677F\u4E0A\u7684\u6237\u578B\u624D\u4F1A\u66F4\u65B0\u3002","Editing a draft. Publish to update your dashboards.")}</div>
              <div class="row">
                <button class="btn primary" id="publishBtn">${this._tr("\u53D1\u5E03\u6237\u578B","Publish")}</button>
                <button class="btn" id="repairBtn">${this._tr("\u81EA\u52A8\u4FEE\u590D","Repair")}</button>
                <button class="btn danger" id="discardBtn">${this._tr("\u653E\u5F03\u8349\u7A3F","Discard")}</button>
              </div>
            </div>`:`<div class="row" style="justify-content:space-between">
              <span class="badge ok">${this._tr("\u5DF2\u53D1\u5E03","Published")}</span>
              <span style="font-size:11.5px;color:var(--muted)">plan_id: <code>${j(this._activePlanId)}</code></span>
            </div>`:`<div class="draft-banner">
          <div style="font-size:12px">${this._tr("\u8FD9\u662F\u793A\u4F8B\u6237\u578B\u3002\u8981\u7F16\u8F91\u81EA\u5DF1\u7684\u5BB6\uFF0C\u8BF7\u5728\u300C\u6211\u7684\u6237\u578B\u300D\u91CC\u65B0\u5EFA\u6237\u578B\u3002","Viewing built-in sample. Click + New or ask your MCP AI client to model your home.")}</div>
        </div>`,s="";if(!r)s=`
        <h3>${this._tr("\u7F16\u8F91\u6A21\u578B","Edit Model")}</h3>
        <div style="color:var(--muted);font-size:12px">${this._tr("\u70B9\u9009\u623F\u95F4\u6216\u5BB6\u5177\u8FDB\u884C\u7F16\u8F91\u3002\u9009\u4E2D\u5BB6\u5177\u540E\uFF0C\u62D6\u52A8\u5C31\u80FD\u79FB\u52A8\u5B83\u3002","Click any room or furniture to edit; drag selected furniture on the floor.")}</div>
        <div class="field"><label>${this._tr("\u5168\u5C4B\u5730\u677F","All Floors")}</label>
          <select class="ctrl" id="allFloorMat">
            ${Object.values(je).map(c=>`<option value="${c.id}">${c.zh} (${c.name})</option>`).join("")}
          </select>
        </div>
        <div class="row"><button class="btn primary" id="applyAllFloorBtn">${this._tr("\u5E94\u7528\u5230\u6240\u6709\u623F\u95F4","Apply to all rooms")}</button></div>
        <div class="field"><label>${this._tr("\u6BD4\u4F8B\u6821\u51C6","Scale")}</label><input class="ctrl" id="scaleFactorIn" type="number" step="0.01" value="1.00" min="0.2" max="5"></div>
        <div class="row"><button class="btn" id="applyScaleBtn">${this._tr("\u5E94\u7528\u7F29\u653E\u6BD4\u4F8B","Calibrate scale")}</button></div>
      `;else if(r.kind==="room"){let c=r.object;s=`
        <h3>${this._tr("\u623F\u95F4","Room")} <code>${j(c.id)}</code></h3>
        <div class="field"><label>${this._tr("\u540D\u79F0","Name")}</label><input class="ctrl" id="roomNameIn" value="${j(c.name)}"></div>
        <div class="field"><label>${this._tr("\u5730\u677F","Floor")}</label>
          <select class="ctrl" id="roomMatIn">
            ${Object.values(je).map(h=>`<option value="${h.id}" ${h.id===c.floorMaterial?"selected":""}>${h.zh} (${h.name})</option>`).join("")}
          </select>
        </div>
        <div class="field"><label>${this._tr("\u5899\u9762","Wall")}</label>
          <select class="ctrl" id="roomWallMatIn">
            ${Object.values(xt).map(h=>`<option value="${h.id}" ${h.id===(c.wallMaterial||"warm_white")?"selected":""}>${h.zh} (${h.name})</option>`).join("")}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="saveRoomBtn">${this._tr("\u4FDD\u5B58\u4FEE\u6539","Apply")}</button>
          <button class="btn danger" id="delObjBtn">${this._tr("\u5220\u9664\u623F\u95F4","Delete")}</button>
        </div>
      `}else if(r.kind==="furniture"){let c=r.object,h=i.normalized?.floors.find(u=>u.id===r.floorId)?.furniture.find(u=>u.id===c.id)?.dimensions||c.dimensions||{};s=`
        <h3>${this._tr("\u5BB6\u5177","Furniture")} <code>${j(c.id)}</code></h3>
        <div class="grid-2">
          <label style="font-size:11px;color:var(--muted)">X (m)<input class="ctrl" id="fx" type="number" step="0.05" value="${c.position[0]}"></label>
          <label style="font-size:11px;color:var(--muted)">Z (m)<input class="ctrl" id="fz" type="number" step="0.05" value="${c.position[1]}"></label>
        </div>
        <div class="grid-3">
          <label style="font-size:11px;color:var(--muted)">W<input class="ctrl" id="fw" type="number" step="0.05" value="${h.width}"></label>
          <label style="font-size:11px;color:var(--muted)">D<input class="ctrl" id="fd" type="number" step="0.05" value="${h.depth}"></label>
          <label style="font-size:11px;color:var(--muted)">H<input class="ctrl" id="fh" type="number" step="0.05" value="${h.height}"></label>
        </div>
        <div class="field"><label>${this._tr("\u65CB\u8F6C","Rot")}</label><input class="ctrl" id="frot" type="number" step="15" value="${c.rotation??0}"></div>
        <div class="row">
          <button class="btn" id="rotMinus">-90\xB0</button>
          <button class="btn" id="rotPlus">+90\xB0</button>
          <button class="btn primary" id="applyFurnBtn">${this._tr("\u5E94\u7528","Apply")}</button>
          <button class="btn danger" id="delObjBtn">${this._tr("\u5220\u9664","Delete")}</button>
        </div>
      `}let d=i.valid?`<span class="badge ok">\u2713 ${this._tr("\u6821\u9A8C\u901A\u8FC7","Valid")}</span>`:`<span class="badge err">${i.errorCount} ${this._tr("\u9879\u9519\u8BEF","errors")}</span>`,p=[...i.issues.map(c=>`<div class="issue ${c.severity}"><b>${j(c.code)}</b>: ${j(c.message)}<small>${j(c.suggestion||"")}</small></div>`),...l.map(c=>`<div class="issue"><b>${this._tr("\u5F85\u786E\u8BA4","Uncertain")}</b>: ${j(c.message)}</div>`)].join("")||`<div class="issue">${this._tr("\u672A\u53D1\u73B0\u6A21\u578B\u9519\u8BEF\u3002","No validation issues.")}</div>`;t.innerHTML=`
      ${o}
      ${a}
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
      <section class="card"><h3>${this._tr("\u68C0\u67E5\u7ED3\u679C","Validation")} ${d}</h3><div class="issue-list">${p}</div></section>
    `,t.querySelector("#undoBtn").onclick=()=>this._controller.undo(),t.querySelector("#redoBtn").onclick=()=>this._controller.redo(),t.querySelector("#publishBtn")&&(t.querySelector("#publishBtn").onclick=()=>this._confirmPublish({exitAfterPublish:!1})),t.querySelector("#repairBtn")&&(t.querySelector("#repairBtn").onclick=()=>{let c=this._controller.repair();this._toast(this._tr(`\u5DF2\u4FEE\u590D ${c.repairCount} \u9879\u95EE\u9898`,`Repaired ${c.repairCount} item(s)`))}),t.querySelector("#discardBtn")&&(t.querySelector("#discardBtn").onclick=()=>{this._openConfirmModal({title:this._tr("\u653E\u5F03\u672A\u53D1\u5E03\u8349\u7A3F","Discard Draft"),message:this._tr(`\u653E\u5F03\u300C${this._activePlanId}\u300D\u7684\u8349\u7A3F\uFF1F\u5DF2\u53D1\u5E03\u7684\u7248\u672C\u4E0D\u53D7\u5F71\u54CD\u3002`,`Discard the active draft for "${this._activePlanId}"? Your published plan will not be affected.`),confirmLabel:this._tr("\u786E\u8BA4\u653E\u5F03","Discard"),danger:!0,onConfirm:async()=>{await this._commitPlanAction(this._activePlanId,"discard_draft")&&this._toast(this._tr("\u8349\u7A3F\u5DF2\u653E\u5F03","Draft discarded"))}})}),t.querySelector("#applyAllFloorBtn")&&(t.querySelector("#applyAllFloorBtn").onclick=()=>this._controller.setAllFloorMaterial(t.querySelector("#allFloorMat").value),t.querySelector("#applyScaleBtn").onclick=()=>{let c=parseFloat(t.querySelector("#scaleFactorIn").value);Number.isFinite(c)&&c>0&&c!==1&&this._controller.calibrateScale({factor:c})}),t.querySelector("#saveRoomBtn")&&(t.querySelector("#saveRoomBtn").onclick=()=>{this._controller.dispatch({op:"update_room",roomId:r.object.id,name:t.querySelector("#roomNameIn").value.trim()||r.object.name,floorMaterial:t.querySelector("#roomMatIn").value,wallMaterial:t.querySelector("#roomWallMatIn").value})},t.querySelector("#delObjBtn").onclick=()=>this._controller.deleteSelected()),t.querySelector("#applyFurnBtn")&&(t.querySelector("#rotMinus").onclick=()=>this._controller.rotateFurniture(r.object.id,{delta:-90}),t.querySelector("#rotPlus").onclick=()=>this._controller.rotateFurniture(r.object.id,{delta:90}),t.querySelector("#applyFurnBtn").onclick=()=>dn(this._controller,r.object.id,t),t.querySelector("#delObjBtn").onclick=()=>this._controller.deleteSelected())}_renderBindingsTab(t){an(this,t)}_renderRevisionsTab(t){let i=`<div class="tab-intro">${this._tr("\u6062\u590D\u65E7\u7248\u672C\u4F1A\u66FF\u6362\u5F53\u524D\u8349\u7A3F\u3002\u91CD\u65B0\u53D1\u5E03\u524D\uFF0C\u4EEA\u8868\u677F\u4E0A\u7684\u6237\u578B\u4E0D\u4F1A\u6539\u53D8\u3002","Browse saved snapshots and restore any previous revision back to draft.")}</div>`;if(!this._activePlanId){t.innerHTML=`${i}<section class="card"><h3>${this._tr("\u5386\u53F2\u7248\u672C","Revisions")}</h3><p style="color:var(--muted);font-size:12px">${this._tr("\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u5DF2\u4FDD\u5B58\u7684\u6237\u578B\u3002","Select a saved plan first.")}</p></section>`;return}let n=this._revisions.map(r=>`
      <div class="rev-row">
        <div><b>${j(r.revisionId)}</b> <span>${this._tr(`\uFF08\u7B2C ${r.planRevision} \u7248\uFF09`,`(v${r.planRevision})`)}</span><div style="font-size:11px;color:var(--muted)">${j(r.reason)} <time>${j((r.createdAt||"").slice(0,19).replace("T"," "))}</time></div></div>
        <button class="btn" data-restore="${j(r.revisionId)}">${this._tr("\u6062\u590D","Restore")}</button>
      </div>
    `).join("")||`<div style="color:var(--muted);font-size:12px">${this._tr("\u8FD8\u6CA1\u6709\u53EF\u6062\u590D\u7684\u7248\u672C\u3002","No revisions yet.")}</div>`;t.innerHTML=`${i}<section class="card"><h3>${this._tr("\u5386\u53F2\u7248\u672C","Revision History")}</h3>${n}</section>`,t.querySelectorAll("[data-restore]").forEach(r=>{r.onclick=async()=>{let l=r.dataset.restore,o=this._activePlanId;this._openConfirmModal({title:this._tr("\u6062\u590D\u5386\u53F2\u7248\u672C","Restore revision"),message:this._tr(`\u7528 ${l} \u66FF\u6362\u5F53\u524D\u8349\u7A3F\uFF1F\u5DF2\u53D1\u5E03\u7248\u672C\u4E0D\u53D7\u5F71\u54CD\u3002`,`Replace the draft with ${l}? The published version stays unchanged.`),confirmLabel:this._tr("\u6062\u590D\u4E3A\u8349\u7A3F","Restore draft"),onConfirm:async()=>{await this._commitPlanAction(o,"restore",{revision_id:l})&&this._toast(this._tr(`\u5DF2\u5C06 ${l} \u6062\u590D\u4E3A\u8349\u7A3F`,`Restored ${l} to draft`))}})}})}_renderToolsTab(t){let i=`<div class="tab-intro">${this._tr("\u5728\u4FEF\u89C6\u56FE\u4E2D\u5BF9\u7167\u539F\u56FE\u68C0\u67E5\u5C3A\u5BF8\uFF0C\u4E5F\u53EF\u4EE5\u5BFC\u5165\u6216\u5BFC\u51FA\u6237\u578B\u6587\u4EF6\u3002","Overlay your original floor plan locally to verify proportions, or import/export JSON & YAML.")}</div>`;t.innerHTML=`
      ${i}
      <section class="card">
        <h3>${this._tr("\u5BF9\u7167\u6237\u578B\u56FE","Local Floor Plan Underlay")}</h3>
        <div style="font-size:12px;color:var(--muted)">${this._tr("\u9009\u62E9\u539F\u56FE\uFF0C\u53E0\u52A0\u5230\u4FEF\u89C6\u56FE\u4E0A\u6838\u5BF9\u5899\u4F53\u4F4D\u7F6E\u3002\u56FE\u7247\u53EA\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u4E2D\u4F7F\u7528\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u3002","Overlay your original floor plan image in Top View to verify accuracy. Stays 100% local in browser memory.")}</div>
        <div class="row">
          <button class="btn" id="pickUnderlayBtn">${this._tr("\u9009\u62E9\u6237\u578B\u56FE\u7247","Pick Image")}</button>
          <button class="btn danger" id="clearUnderlayBtn" ${this._underlayUrl?"":"disabled"}>${this._tr("\u6E05\u9664\u5E95\u56FE","Clear")}</button>
          <input type="file" id="underlayInput" accept="image/*" hidden>
        </div>
        <div class="field"><label>${this._tr("\u900F\u660E\u5EA6","Opacity")}</label><input type="range" id="underlayOp" min="0.05" max="0.85" step="0.05" value="${this._underlayOpacity}"></div>
        <div class="field"><label>${this._tr("\u7F29\u653E","Scale")}</label><input type="range" id="underlaySc" min="0.4" max="2.0" step="0.02" value="${this._underlayScale}"></div>
      </section>
      <section class="card">
        <h3>${this._tr("\u5BFC\u5165 / \u5BFC\u51FA","Import / Export")}</h3>
        <div class="row">
          <button class="btn" id="importBtn">${this._tr("\u5BFC\u5165\u5230\u8349\u7A3F","Import")}</button>
          <button class="btn" id="exportJsonBtn">${this._tr("\u5BFC\u51FA JSON","Export JSON")}</button>
          <button class="btn" id="exportYamlBtn">${this._tr("\u5BFC\u51FA YAML","Export YAML")}</button>
          <input type="file" id="planFileInput" accept=".json,.yaml,.yml" hidden>
        </div>
      </section>
    `;let n=()=>{let o=this.shadowRoot.getElementById("underlayLayer"),a=this.shadowRoot.getElementById("underlayImg");if(!this._underlayUrl){o.hidden=!0;return}o.hidden=!1,a.src=this._underlayUrl,a.style.opacity=String(this._underlayOpacity),a.style.transform=`scale(${this._underlayScale})`},r=t.querySelector("#underlayInput");t.querySelector("#pickUnderlayBtn").onclick=()=>r.click(),r.onchange=()=>{let o=r.files?.[0];o&&(this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=URL.createObjectURL(o),this._setView("top"),n(),this._renderToolsTab(t))},t.querySelector("#clearUnderlayBtn").onclick=()=>{this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=null,n(),this._renderToolsTab(t)},t.querySelector("#underlayOp").oninput=o=>{this._underlayOpacity=parseFloat(o.target.value),n()},t.querySelector("#underlaySc").oninput=o=>{this._underlayScale=parseFloat(o.target.value),n()};let l=t.querySelector("#planFileInput");t.querySelector("#importBtn").onclick=()=>l.click(),l.onchange=async()=>{let o=l.files?.[0];if(!o)return;l.value="";let a=this._importRequest={},s=this._controller.plan,d=this._loadSeq;try{let{plan:p,validation:c}=await at(o);if(a!==this._importRequest||d!==this._loadSeq||s!==this._controller?.plan)return;if(!c.normalized)throw new Error(c.errors[0]?.message||"Invalid plan");let h=this._activePlanId||p.id||"imported_home",u={plan:{...p,id:h}};this._activePlanId?this._openConfirmModal({title:this._tr("\u5BFC\u5165\u6237\u578B","Import plan"),message:this._tr(`\u5C06\u6587\u4EF6\u5BFC\u5165\u300C${h}\u300D\u5E76\u66FF\u6362\u5F53\u524D\u8349\u7A3F\uFF1F`,`Import this file and replace the draft for "${h}"?`),confirmLabel:this._tr("\u5BFC\u5165\u5230\u8349\u7A3F","Import draft"),onConfirm:()=>this._commitPlanAction(h,"save_draft",u)}):(await this._hass.callWS({type:"house_control/plans/save_draft",plan_id:h,expected_revision:0,...u}),await this._refreshPlanList(),await this._loadHAPlan(h))}catch(p){a===this._importRequest&&this._toast(p.message||"Import failed")}},t.querySelector("#exportJsonBtn").onclick=()=>mn(`${this._controller.plan.id}.json`,Ce(this._controller.plan)),t.querySelector("#exportYamlBtn").onclick=()=>mn(`${this._controller.plan.id}.yaml`,Be(this._controller.plan))}};customElements.get("house-control-panel")||customElements.define("house-control-panel",_t);
/*! Bundled license information:

js-yaml/dist/js-yaml.mjs:
  (*! js-yaml 4.1.1 https://github.com/nodeca/js-yaml @license MIT *)
*/
