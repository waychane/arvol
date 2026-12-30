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
import{Aa as te,Ba as ft,Ca as mt,Da as gt,Ea as bt,Fa as Se,Ga as _t,Ha as Oe,Ia as vt,Ja as xt,Ka as ae,La as yt,Ma as wt,Oa as St,Pa as At,Qa as Ae,Ra as G,Sa as Ct,ua as De,va as ht,wa as Fe,xa as pt,za as ut}from"./shared-JL5FPHWR.js";function kt(e,t){return`house-control:review:${e._hass.user?.id}:${t}`}function $t(e,t){let i=kt(e,e._activePlanId),n={revision:e._serverRevision,skip:t};(e._progress||=new Map).set(i,n);try{localStorage.setItem(i,JSON.stringify(n))}catch{}}function Ne(e,{id:t,hasDraft:i,draftRevision:n,lightCount:r,boundLightCount:a}){let o=kt(e,t),l=e._progress?.get(o);try{l||=JSON.parse(localStorage.getItem(o))}catch{}let s=r||0,d=Math.min(s,Math.max(0,a||0)),p=!!n&&l?.revision===n&&!(t===e._activePlanId&&e._pendingDraft),c=!i||p,h=!s||!d&&(!i||p&&l.skip===!0);return{step:c?!d&&!h?3:i?4:5:2,reviewed:c,skipped:h,count:s,linked:d}}function It(e){let t=e._controller.plan.floors.flatMap(i=>(i.deviceAnchors||[]).filter(n=>n.kind==="light"));return Ne(e,{id:e._activePlanId,hasDraft:e._hasDraft,draftRevision:e._serverRevision,lightCount:t.length,boundLightCount:t.filter(i=>Object.hasOwn(e._bindings,i.id)).length})}var Et=`/* The library has its own scrollport, above the scene but below HA dialogs. */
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
`;function Yt(e){return typeof e>"u"||e===null}function rn(e){return typeof e=="object"&&e!==null}function on(e){return Array.isArray(e)?e:Yt(e)?[]:[e]}function an(e,t){var i,n,r,a;if(t)for(a=Object.keys(t),i=0,n=a.length;i<n;i+=1)r=a[i],e[r]=t[r];return e}function ln(e,t){var i="",n;for(n=0;n<t;n+=1)i+=e;return i}function sn(e){return e===0&&Number.NEGATIVE_INFINITY===1/e}var cn=Yt,dn=rn,hn=on,pn=ln,un=sn,fn=an,L={isNothing:cn,isObject:dn,toArray:hn,repeat:pn,isNegativeZero:un,extend:fn};function Wt(e,t){var i="",n=e.reason||"(unknown reason)";return e.mark?(e.mark.name&&(i+='in "'+e.mark.name+'" '),i+="("+(e.mark.line+1)+":"+(e.mark.column+1)+")",!t&&e.mark.snippet&&(i+=`

`+e.mark.snippet),n+" "+i):n}function ge(e,t){Error.call(this),this.name="YAMLException",this.reason=e,this.mark=t,this.message=Wt(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}ge.prototype=Object.create(Error.prototype);ge.prototype.constructor=ge;ge.prototype.toString=function(t){return this.name+": "+Wt(this,t)};var F=ge;function ze(e,t,i,n,r){var a="",o="",l=Math.floor(r/2)-1;return n-t>l&&(a=" ... ",t=n-l+a.length),i-n>l&&(o=" ...",i=n+l-o.length),{str:a+e.slice(t,i).replace(/\t/g,"\u2192")+o,pos:n-t+a.length}}function qe(e,t){return L.repeat(" ",t-e.length)+e}function mn(e,t){if(t=Object.create(t||null),!e.buffer)return null;t.maxLength||(t.maxLength=79),typeof t.indent!="number"&&(t.indent=1),typeof t.linesBefore!="number"&&(t.linesBefore=3),typeof t.linesAfter!="number"&&(t.linesAfter=2);for(var i=/\r?\n|\r|\0/g,n=[0],r=[],a,o=-1;a=i.exec(e.buffer);)r.push(a.index),n.push(a.index+a[0].length),e.position<=a.index&&o<0&&(o=n.length-2);o<0&&(o=n.length-1);var l="",s,d,p=Math.min(e.line+t.linesAfter,r.length).toString().length,c=t.maxLength-(t.indent+p+3);for(s=1;s<=t.linesBefore&&!(o-s<0);s++)d=ze(e.buffer,n[o-s],r[o-s],e.position-(n[o]-n[o-s]),c),l=L.repeat(" ",t.indent)+qe((e.line-s+1).toString(),p)+" | "+d.str+`
`+l;for(d=ze(e.buffer,n[o],r[o],e.position,c),l+=L.repeat(" ",t.indent)+qe((e.line+1).toString(),p)+" | "+d.str+`
`,l+=L.repeat("-",t.indent+p+3+d.pos)+`^
`,s=1;s<=t.linesAfter&&!(o+s>=r.length);s++)d=ze(e.buffer,n[o+s],r[o+s],e.position-(n[o]-n[o+s]),c),l+=L.repeat(" ",t.indent)+qe((e.line+s+1).toString(),p)+" | "+d.str+`
`;return l.replace(/\n$/,"")}var gn=mn,bn=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],_n=["scalar","sequence","mapping"];function vn(e){var t={};return e!==null&&Object.keys(e).forEach(function(i){e[i].forEach(function(n){t[String(n)]=i})}),t}function xn(e,t){if(t=t||{},Object.keys(t).forEach(function(i){if(bn.indexOf(i)===-1)throw new F('Unknown option "'+i+'" is met in definition of "'+e+'" YAML type.')}),this.options=t,this.tag=e,this.kind=t.kind||null,this.resolve=t.resolve||function(){return!0},this.construct=t.construct||function(i){return i},this.instanceOf=t.instanceOf||null,this.predicate=t.predicate||null,this.represent=t.represent||null,this.representName=t.representName||null,this.defaultStyle=t.defaultStyle||null,this.multi=t.multi||!1,this.styleAliases=vn(t.styleAliases||null),_n.indexOf(this.kind)===-1)throw new F('Unknown kind "'+this.kind+'" is specified for "'+e+'" YAML type.')}var R=xn;function Pt(e,t){var i=[];return e[t].forEach(function(n){var r=i.length;i.forEach(function(a,o){a.tag===n.tag&&a.kind===n.kind&&a.multi===n.multi&&(r=o)}),i[r]=n}),i}function yn(){var e={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}},t,i;function n(r){r.multi?(e.multi[r.kind].push(r),e.multi.fallback.push(r)):e[r.kind][r.tag]=e.fallback[r.tag]=r}for(t=0,i=arguments.length;t<i;t+=1)arguments[t].forEach(n);return e}function je(e){return this.extend(e)}je.prototype.extend=function(t){var i=[],n=[];if(t instanceof R)n.push(t);else if(Array.isArray(t))n=n.concat(t);else if(t&&(Array.isArray(t.implicit)||Array.isArray(t.explicit)))t.implicit&&(i=i.concat(t.implicit)),t.explicit&&(n=n.concat(t.explicit));else throw new F("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");i.forEach(function(a){if(!(a instanceof R))throw new F("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(a.loadKind&&a.loadKind!=="scalar")throw new F("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(a.multi)throw new F("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),n.forEach(function(a){if(!(a instanceof R))throw new F("Specified list of YAML types (or a single Type object) contains a non-Type object.")});var r=Object.create(je.prototype);return r.implicit=(this.implicit||[]).concat(i),r.explicit=(this.explicit||[]).concat(n),r.compiledImplicit=Pt(r,"implicit"),r.compiledExplicit=Pt(r,"explicit"),r.compiledTypeMap=yn(r.compiledImplicit,r.compiledExplicit),r};var Vt=je,Gt=new R("tag:yaml.org,2002:str",{kind:"scalar",construct:function(e){return e!==null?e:""}}),Qt=new R("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(e){return e!==null?e:[]}}),Kt=new R("tag:yaml.org,2002:map",{kind:"mapping",construct:function(e){return e!==null?e:{}}}),Jt=new Vt({explicit:[Gt,Qt,Kt]});function wn(e){if(e===null)return!0;var t=e.length;return t===1&&e==="~"||t===4&&(e==="null"||e==="Null"||e==="NULL")}function Sn(){return null}function An(e){return e===null}var Zt=new R("tag:yaml.org,2002:null",{kind:"scalar",resolve:wn,construct:Sn,predicate:An,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"});function Cn(e){if(e===null)return!1;var t=e.length;return t===4&&(e==="true"||e==="True"||e==="TRUE")||t===5&&(e==="false"||e==="False"||e==="FALSE")}function kn(e){return e==="true"||e==="True"||e==="TRUE"}function $n(e){return Object.prototype.toString.call(e)==="[object Boolean]"}var Xt=new R("tag:yaml.org,2002:bool",{kind:"scalar",resolve:Cn,construct:kn,predicate:$n,represent:{lowercase:function(e){return e?"true":"false"},uppercase:function(e){return e?"TRUE":"FALSE"},camelcase:function(e){return e?"True":"False"}},defaultStyle:"lowercase"});function In(e){return 48<=e&&e<=57||65<=e&&e<=70||97<=e&&e<=102}function En(e){return 48<=e&&e<=55}function Pn(e){return 48<=e&&e<=57}function Mn(e){if(e===null)return!1;var t=e.length,i=0,n=!1,r;if(!t)return!1;if(r=e[i],(r==="-"||r==="+")&&(r=e[++i]),r==="0"){if(i+1===t)return!0;if(r=e[++i],r==="b"){for(i++;i<t;i++)if(r=e[i],r!=="_"){if(r!=="0"&&r!=="1")return!1;n=!0}return n&&r!=="_"}if(r==="x"){for(i++;i<t;i++)if(r=e[i],r!=="_"){if(!In(e.charCodeAt(i)))return!1;n=!0}return n&&r!=="_"}if(r==="o"){for(i++;i<t;i++)if(r=e[i],r!=="_"){if(!En(e.charCodeAt(i)))return!1;n=!0}return n&&r!=="_"}}if(r==="_")return!1;for(;i<t;i++)if(r=e[i],r!=="_"){if(!Pn(e.charCodeAt(i)))return!1;n=!0}return!(!n||r==="_")}function Ln(e){var t=e,i=1,n;if(t.indexOf("_")!==-1&&(t=t.replace(/_/g,"")),n=t[0],(n==="-"||n==="+")&&(n==="-"&&(i=-1),t=t.slice(1),n=t[0]),t==="0")return 0;if(n==="0"){if(t[1]==="b")return i*parseInt(t.slice(2),2);if(t[1]==="x")return i*parseInt(t.slice(2),16);if(t[1]==="o")return i*parseInt(t.slice(2),8)}return i*parseInt(t,10)}function Tn(e){return Object.prototype.toString.call(e)==="[object Number]"&&e%1===0&&!L.isNegativeZero(e)}var ei=new R("tag:yaml.org,2002:int",{kind:"scalar",resolve:Mn,construct:Ln,predicate:Tn,represent:{binary:function(e){return e>=0?"0b"+e.toString(2):"-0b"+e.toString(2).slice(1)},octal:function(e){return e>=0?"0o"+e.toString(8):"-0o"+e.toString(8).slice(1)},decimal:function(e){return e.toString(10)},hexadecimal:function(e){return e>=0?"0x"+e.toString(16).toUpperCase():"-0x"+e.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),Rn=new RegExp("^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function Bn(e){return!(e===null||!Rn.test(e)||e[e.length-1]==="_")}function Dn(e){var t,i;return t=e.replace(/_/g,"").toLowerCase(),i=t[0]==="-"?-1:1,"+-".indexOf(t[0])>=0&&(t=t.slice(1)),t===".inf"?i===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:t===".nan"?NaN:i*parseFloat(t,10)}var Fn=/^[-+]?[0-9]+e/;function On(e,t){var i;if(isNaN(e))switch(t){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===e)switch(t){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===e)switch(t){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(L.isNegativeZero(e))return"-0.0";return i=e.toString(10),Fn.test(i)?i.replace("e",".e"):i}function Nn(e){return Object.prototype.toString.call(e)==="[object Number]"&&(e%1!==0||L.isNegativeZero(e))}var ti=new R("tag:yaml.org,2002:float",{kind:"scalar",resolve:Bn,construct:Dn,predicate:Nn,represent:On,defaultStyle:"lowercase"}),ii=Jt.extend({implicit:[Zt,Xt,ei,ti]}),ni=ii,ri=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),oi=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function zn(e){return e===null?!1:ri.exec(e)!==null||oi.exec(e)!==null}function qn(e){var t,i,n,r,a,o,l,s=0,d=null,p,c,h;if(t=ri.exec(e),t===null&&(t=oi.exec(e)),t===null)throw new Error("Date resolve error");if(i=+t[1],n=+t[2]-1,r=+t[3],!t[4])return new Date(Date.UTC(i,n,r));if(a=+t[4],o=+t[5],l=+t[6],t[7]){for(s=t[7].slice(0,3);s.length<3;)s+="0";s=+s}return t[9]&&(p=+t[10],c=+(t[11]||0),d=(p*60+c)*6e4,t[9]==="-"&&(d=-d)),h=new Date(Date.UTC(i,n,r,a,o,l,s)),d&&h.setTime(h.getTime()-d),h}function Hn(e){return e.toISOString()}var ai=new R("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:zn,construct:qn,instanceOf:Date,represent:Hn});function jn(e){return e==="<<"||e===null}var li=new R("tag:yaml.org,2002:merge",{kind:"scalar",resolve:jn}),Ge=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function Un(e){if(e===null)return!1;var t,i,n=0,r=e.length,a=Ge;for(i=0;i<r;i++)if(t=a.indexOf(e.charAt(i)),!(t>64)){if(t<0)return!1;n+=6}return n%8===0}function Yn(e){var t,i,n=e.replace(/[\r\n=]/g,""),r=n.length,a=Ge,o=0,l=[];for(t=0;t<r;t++)t%4===0&&t&&(l.push(o>>16&255),l.push(o>>8&255),l.push(o&255)),o=o<<6|a.indexOf(n.charAt(t));return i=r%4*6,i===0?(l.push(o>>16&255),l.push(o>>8&255),l.push(o&255)):i===18?(l.push(o>>10&255),l.push(o>>2&255)):i===12&&l.push(o>>4&255),new Uint8Array(l)}function Wn(e){var t="",i=0,n,r,a=e.length,o=Ge;for(n=0;n<a;n++)n%3===0&&n&&(t+=o[i>>18&63],t+=o[i>>12&63],t+=o[i>>6&63],t+=o[i&63]),i=(i<<8)+e[n];return r=a%3,r===0?(t+=o[i>>18&63],t+=o[i>>12&63],t+=o[i>>6&63],t+=o[i&63]):r===2?(t+=o[i>>10&63],t+=o[i>>4&63],t+=o[i<<2&63],t+=o[64]):r===1&&(t+=o[i>>2&63],t+=o[i<<4&63],t+=o[64],t+=o[64]),t}function Vn(e){return Object.prototype.toString.call(e)==="[object Uint8Array]"}var si=new R("tag:yaml.org,2002:binary",{kind:"scalar",resolve:Un,construct:Yn,predicate:Vn,represent:Wn}),Gn=Object.prototype.hasOwnProperty,Qn=Object.prototype.toString;function Kn(e){if(e===null)return!0;var t=[],i,n,r,a,o,l=e;for(i=0,n=l.length;i<n;i+=1){if(r=l[i],o=!1,Qn.call(r)!=="[object Object]")return!1;for(a in r)if(Gn.call(r,a))if(!o)o=!0;else return!1;if(!o)return!1;if(t.indexOf(a)===-1)t.push(a);else return!1}return!0}function Jn(e){return e!==null?e:[]}var ci=new R("tag:yaml.org,2002:omap",{kind:"sequence",resolve:Kn,construct:Jn}),Zn=Object.prototype.toString;function Xn(e){if(e===null)return!0;var t,i,n,r,a,o=e;for(a=new Array(o.length),t=0,i=o.length;t<i;t+=1){if(n=o[t],Zn.call(n)!=="[object Object]"||(r=Object.keys(n),r.length!==1))return!1;a[t]=[r[0],n[r[0]]]}return!0}function er(e){if(e===null)return[];var t,i,n,r,a,o=e;for(a=new Array(o.length),t=0,i=o.length;t<i;t+=1)n=o[t],r=Object.keys(n),a[t]=[r[0],n[r[0]]];return a}var di=new R("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:Xn,construct:er}),tr=Object.prototype.hasOwnProperty;function ir(e){if(e===null)return!0;var t,i=e;for(t in i)if(tr.call(i,t)&&i[t]!==null)return!1;return!0}function nr(e){return e!==null?e:{}}var hi=new R("tag:yaml.org,2002:set",{kind:"mapping",resolve:ir,construct:nr}),Qe=ni.extend({implicit:[ai,li],explicit:[si,ci,di,hi]}),K=Object.prototype.hasOwnProperty,Ce=1,pi=2,ui=3,ke=4,He=1,rr=2,Mt=3,or=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,ar=/[\x85\u2028\u2029]/,lr=/[,\[\]\{\}]/,fi=/^(?:!|!!|![a-z\-]+!)$/i,mi=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function Lt(e){return Object.prototype.toString.call(e)}function U(e){return e===10||e===13}function ne(e){return e===9||e===32}function N(e){return e===9||e===32||e===10||e===13}function se(e){return e===44||e===91||e===93||e===123||e===125}function sr(e){var t;return 48<=e&&e<=57?e-48:(t=e|32,97<=t&&t<=102?t-97+10:-1)}function cr(e){return e===120?2:e===117?4:e===85?8:0}function dr(e){return 48<=e&&e<=57?e-48:-1}function Tt(e){return e===48?"\0":e===97?"\x07":e===98?"\b":e===116||e===9?"	":e===110?`
`:e===118?"\v":e===102?"\f":e===114?"\r":e===101?"\x1B":e===32?" ":e===34?'"':e===47?"/":e===92?"\\":e===78?"\x85":e===95?"\xA0":e===76?"\u2028":e===80?"\u2029":""}function hr(e){return e<=65535?String.fromCharCode(e):String.fromCharCode((e-65536>>10)+55296,(e-65536&1023)+56320)}function gi(e,t,i){t==="__proto__"?Object.defineProperty(e,t,{configurable:!0,enumerable:!0,writable:!0,value:i}):e[t]=i}var bi=new Array(256),_i=new Array(256);for(ie=0;ie<256;ie++)bi[ie]=Tt(ie)?1:0,_i[ie]=Tt(ie);var ie;function pr(e,t){this.input=e,this.filename=t.filename||null,this.schema=t.schema||Qe,this.onWarning=t.onWarning||null,this.legacy=t.legacy||!1,this.json=t.json||!1,this.listener=t.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=e.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.firstTabInLine=-1,this.documents=[]}function vi(e,t){var i={name:e.filename,buffer:e.input.slice(0,-1),position:e.position,line:e.line,column:e.position-e.lineStart};return i.snippet=gn(i),new F(t,i)}function _(e,t){throw vi(e,t)}function $e(e,t){e.onWarning&&e.onWarning.call(null,vi(e,t))}var Rt={YAML:function(t,i,n){var r,a,o;t.version!==null&&_(t,"duplication of %YAML directive"),n.length!==1&&_(t,"YAML directive accepts exactly one argument"),r=/^([0-9]+)\.([0-9]+)$/.exec(n[0]),r===null&&_(t,"ill-formed argument of the YAML directive"),a=parseInt(r[1],10),o=parseInt(r[2],10),a!==1&&_(t,"unacceptable YAML version of the document"),t.version=n[0],t.checkLineBreaks=o<2,o!==1&&o!==2&&$e(t,"unsupported YAML version of the document")},TAG:function(t,i,n){var r,a;n.length!==2&&_(t,"TAG directive accepts exactly two arguments"),r=n[0],a=n[1],fi.test(r)||_(t,"ill-formed tag handle (first argument) of the TAG directive"),K.call(t.tagMap,r)&&_(t,'there is a previously declared suffix for "'+r+'" tag handle'),mi.test(a)||_(t,"ill-formed tag prefix (second argument) of the TAG directive");try{a=decodeURIComponent(a)}catch{_(t,"tag prefix is malformed: "+a)}t.tagMap[r]=a}};function Q(e,t,i,n){var r,a,o,l;if(t<i){if(l=e.input.slice(t,i),n)for(r=0,a=l.length;r<a;r+=1)o=l.charCodeAt(r),o===9||32<=o&&o<=1114111||_(e,"expected valid JSON character");else or.test(l)&&_(e,"the stream contains non-printable characters");e.result+=l}}function Bt(e,t,i,n){var r,a,o,l;for(L.isObject(i)||_(e,"cannot merge mappings; the provided source object is unacceptable"),r=Object.keys(i),o=0,l=r.length;o<l;o+=1)a=r[o],K.call(t,a)||(gi(t,a,i[a]),n[a]=!0)}function ce(e,t,i,n,r,a,o,l,s){var d,p;if(Array.isArray(r))for(r=Array.prototype.slice.call(r),d=0,p=r.length;d<p;d+=1)Array.isArray(r[d])&&_(e,"nested arrays are not supported inside keys"),typeof r=="object"&&Lt(r[d])==="[object Object]"&&(r[d]="[object Object]");if(typeof r=="object"&&Lt(r)==="[object Object]"&&(r="[object Object]"),r=String(r),t===null&&(t={}),n==="tag:yaml.org,2002:merge")if(Array.isArray(a))for(d=0,p=a.length;d<p;d+=1)Bt(e,t,a[d],i);else Bt(e,t,a,i);else!e.json&&!K.call(i,r)&&K.call(t,r)&&(e.line=o||e.line,e.lineStart=l||e.lineStart,e.position=s||e.position,_(e,"duplicated mapping key")),gi(t,r,a),delete i[r];return t}function Ke(e){var t;t=e.input.charCodeAt(e.position),t===10?e.position++:t===13?(e.position++,e.input.charCodeAt(e.position)===10&&e.position++):_(e,"a line break is expected"),e.line+=1,e.lineStart=e.position,e.firstTabInLine=-1}function P(e,t,i){for(var n=0,r=e.input.charCodeAt(e.position);r!==0;){for(;ne(r);)r===9&&e.firstTabInLine===-1&&(e.firstTabInLine=e.position),r=e.input.charCodeAt(++e.position);if(t&&r===35)do r=e.input.charCodeAt(++e.position);while(r!==10&&r!==13&&r!==0);if(U(r))for(Ke(e),r=e.input.charCodeAt(e.position),n++,e.lineIndent=0;r===32;)e.lineIndent++,r=e.input.charCodeAt(++e.position);else break}return i!==-1&&n!==0&&e.lineIndent<i&&$e(e,"deficient indentation"),n}function Pe(e){var t=e.position,i;return i=e.input.charCodeAt(t),!!((i===45||i===46)&&i===e.input.charCodeAt(t+1)&&i===e.input.charCodeAt(t+2)&&(t+=3,i=e.input.charCodeAt(t),i===0||N(i)))}function Je(e,t){t===1?e.result+=" ":t>1&&(e.result+=L.repeat(`
`,t-1))}function ur(e,t,i){var n,r,a,o,l,s,d,p,c=e.kind,h=e.result,u;if(u=e.input.charCodeAt(e.position),N(u)||se(u)||u===35||u===38||u===42||u===33||u===124||u===62||u===39||u===34||u===37||u===64||u===96||(u===63||u===45)&&(r=e.input.charCodeAt(e.position+1),N(r)||i&&se(r)))return!1;for(e.kind="scalar",e.result="",a=o=e.position,l=!1;u!==0;){if(u===58){if(r=e.input.charCodeAt(e.position+1),N(r)||i&&se(r))break}else if(u===35){if(n=e.input.charCodeAt(e.position-1),N(n))break}else{if(e.position===e.lineStart&&Pe(e)||i&&se(u))break;if(U(u))if(s=e.line,d=e.lineStart,p=e.lineIndent,P(e,!1,-1),e.lineIndent>=t){l=!0,u=e.input.charCodeAt(e.position);continue}else{e.position=o,e.line=s,e.lineStart=d,e.lineIndent=p;break}}l&&(Q(e,a,o,!1),Je(e,e.line-s),a=o=e.position,l=!1),ne(u)||(o=e.position+1),u=e.input.charCodeAt(++e.position)}return Q(e,a,o,!1),e.result?!0:(e.kind=c,e.result=h,!1)}function fr(e,t){var i,n,r;if(i=e.input.charCodeAt(e.position),i!==39)return!1;for(e.kind="scalar",e.result="",e.position++,n=r=e.position;(i=e.input.charCodeAt(e.position))!==0;)if(i===39)if(Q(e,n,e.position,!0),i=e.input.charCodeAt(++e.position),i===39)n=e.position,e.position++,r=e.position;else return!0;else U(i)?(Q(e,n,r,!0),Je(e,P(e,!1,t)),n=r=e.position):e.position===e.lineStart&&Pe(e)?_(e,"unexpected end of the document within a single quoted scalar"):(e.position++,r=e.position);_(e,"unexpected end of the stream within a single quoted scalar")}function mr(e,t){var i,n,r,a,o,l;if(l=e.input.charCodeAt(e.position),l!==34)return!1;for(e.kind="scalar",e.result="",e.position++,i=n=e.position;(l=e.input.charCodeAt(e.position))!==0;){if(l===34)return Q(e,i,e.position,!0),e.position++,!0;if(l===92){if(Q(e,i,e.position,!0),l=e.input.charCodeAt(++e.position),U(l))P(e,!1,t);else if(l<256&&bi[l])e.result+=_i[l],e.position++;else if((o=cr(l))>0){for(r=o,a=0;r>0;r--)l=e.input.charCodeAt(++e.position),(o=sr(l))>=0?a=(a<<4)+o:_(e,"expected hexadecimal character");e.result+=hr(a),e.position++}else _(e,"unknown escape sequence");i=n=e.position}else U(l)?(Q(e,i,n,!0),Je(e,P(e,!1,t)),i=n=e.position):e.position===e.lineStart&&Pe(e)?_(e,"unexpected end of the document within a double quoted scalar"):(e.position++,n=e.position)}_(e,"unexpected end of the stream within a double quoted scalar")}function gr(e,t){var i=!0,n,r,a,o=e.tag,l,s=e.anchor,d,p,c,h,u,f=Object.create(null),m,g,v,b;if(b=e.input.charCodeAt(e.position),b===91)p=93,u=!1,l=[];else if(b===123)p=125,u=!0,l={};else return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=l),b=e.input.charCodeAt(++e.position);b!==0;){if(P(e,!0,t),b=e.input.charCodeAt(e.position),b===p)return e.position++,e.tag=o,e.anchor=s,e.kind=u?"mapping":"sequence",e.result=l,!0;i?b===44&&_(e,"expected the node content, but found ','"):_(e,"missed comma between flow collection entries"),g=m=v=null,c=h=!1,b===63&&(d=e.input.charCodeAt(e.position+1),N(d)&&(c=h=!0,e.position++,P(e,!0,t))),n=e.line,r=e.lineStart,a=e.position,de(e,t,Ce,!1,!0),g=e.tag,m=e.result,P(e,!0,t),b=e.input.charCodeAt(e.position),(h||e.line===n)&&b===58&&(c=!0,b=e.input.charCodeAt(++e.position),P(e,!0,t),de(e,t,Ce,!1,!0),v=e.result),u?ce(e,l,f,g,m,v,n,r,a):c?l.push(ce(e,null,f,g,m,v,n,r,a)):l.push(m),P(e,!0,t),b=e.input.charCodeAt(e.position),b===44?(i=!0,b=e.input.charCodeAt(++e.position)):i=!1}_(e,"unexpected end of the stream within a flow collection")}function br(e,t){var i,n,r=He,a=!1,o=!1,l=t,s=0,d=!1,p,c;if(c=e.input.charCodeAt(e.position),c===124)n=!1;else if(c===62)n=!0;else return!1;for(e.kind="scalar",e.result="";c!==0;)if(c=e.input.charCodeAt(++e.position),c===43||c===45)He===r?r=c===43?Mt:rr:_(e,"repeat of a chomping mode identifier");else if((p=dr(c))>=0)p===0?_(e,"bad explicit indentation width of a block scalar; it cannot be less than one"):o?_(e,"repeat of an indentation width identifier"):(l=t+p-1,o=!0);else break;if(ne(c)){do c=e.input.charCodeAt(++e.position);while(ne(c));if(c===35)do c=e.input.charCodeAt(++e.position);while(!U(c)&&c!==0)}for(;c!==0;){for(Ke(e),e.lineIndent=0,c=e.input.charCodeAt(e.position);(!o||e.lineIndent<l)&&c===32;)e.lineIndent++,c=e.input.charCodeAt(++e.position);if(!o&&e.lineIndent>l&&(l=e.lineIndent),U(c)){s++;continue}if(e.lineIndent<l){r===Mt?e.result+=L.repeat(`
`,a?1+s:s):r===He&&a&&(e.result+=`
`);break}for(n?ne(c)?(d=!0,e.result+=L.repeat(`
`,a?1+s:s)):d?(d=!1,e.result+=L.repeat(`
`,s+1)):s===0?a&&(e.result+=" "):e.result+=L.repeat(`
`,s):e.result+=L.repeat(`
`,a?1+s:s),a=!0,o=!0,s=0,i=e.position;!U(c)&&c!==0;)c=e.input.charCodeAt(++e.position);Q(e,i,e.position,!1)}return!0}function Dt(e,t){var i,n=e.tag,r=e.anchor,a=[],o,l=!1,s;if(e.firstTabInLine!==-1)return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=a),s=e.input.charCodeAt(e.position);s!==0&&(e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,_(e,"tab characters must not be used in indentation")),!(s!==45||(o=e.input.charCodeAt(e.position+1),!N(o))));){if(l=!0,e.position++,P(e,!0,-1)&&e.lineIndent<=t){a.push(null),s=e.input.charCodeAt(e.position);continue}if(i=e.line,de(e,t,ui,!1,!0),a.push(e.result),P(e,!0,-1),s=e.input.charCodeAt(e.position),(e.line===i||e.lineIndent>t)&&s!==0)_(e,"bad indentation of a sequence entry");else if(e.lineIndent<t)break}return l?(e.tag=n,e.anchor=r,e.kind="sequence",e.result=a,!0):!1}function _r(e,t,i){var n,r,a,o,l,s,d=e.tag,p=e.anchor,c={},h=Object.create(null),u=null,f=null,m=null,g=!1,v=!1,b;if(e.firstTabInLine!==-1)return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=c),b=e.input.charCodeAt(e.position);b!==0;){if(!g&&e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,_(e,"tab characters must not be used in indentation")),n=e.input.charCodeAt(e.position+1),a=e.line,(b===63||b===58)&&N(n))b===63?(g&&(ce(e,c,h,u,f,null,o,l,s),u=f=m=null),v=!0,g=!0,r=!0):g?(g=!1,r=!0):_(e,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),e.position+=1,b=n;else{if(o=e.line,l=e.lineStart,s=e.position,!de(e,i,pi,!1,!0))break;if(e.line===a){for(b=e.input.charCodeAt(e.position);ne(b);)b=e.input.charCodeAt(++e.position);if(b===58)b=e.input.charCodeAt(++e.position),N(b)||_(e,"a whitespace character is expected after the key-value separator within a block mapping"),g&&(ce(e,c,h,u,f,null,o,l,s),u=f=m=null),v=!0,g=!1,r=!1,u=e.tag,f=e.result;else if(v)_(e,"can not read an implicit mapping pair; a colon is missed");else return e.tag=d,e.anchor=p,!0}else if(v)_(e,"can not read a block mapping entry; a multiline key may not be an implicit key");else return e.tag=d,e.anchor=p,!0}if((e.line===a||e.lineIndent>t)&&(g&&(o=e.line,l=e.lineStart,s=e.position),de(e,t,ke,!0,r)&&(g?f=e.result:m=e.result),g||(ce(e,c,h,u,f,m,o,l,s),u=f=m=null),P(e,!0,-1),b=e.input.charCodeAt(e.position)),(e.line===a||e.lineIndent>t)&&b!==0)_(e,"bad indentation of a mapping entry");else if(e.lineIndent<t)break}return g&&ce(e,c,h,u,f,null,o,l,s),v&&(e.tag=d,e.anchor=p,e.kind="mapping",e.result=c),v}function vr(e){var t,i=!1,n=!1,r,a,o;if(o=e.input.charCodeAt(e.position),o!==33)return!1;if(e.tag!==null&&_(e,"duplication of a tag property"),o=e.input.charCodeAt(++e.position),o===60?(i=!0,o=e.input.charCodeAt(++e.position)):o===33?(n=!0,r="!!",o=e.input.charCodeAt(++e.position)):r="!",t=e.position,i){do o=e.input.charCodeAt(++e.position);while(o!==0&&o!==62);e.position<e.length?(a=e.input.slice(t,e.position),o=e.input.charCodeAt(++e.position)):_(e,"unexpected end of the stream within a verbatim tag")}else{for(;o!==0&&!N(o);)o===33&&(n?_(e,"tag suffix cannot contain exclamation marks"):(r=e.input.slice(t-1,e.position+1),fi.test(r)||_(e,"named tag handle cannot contain such characters"),n=!0,t=e.position+1)),o=e.input.charCodeAt(++e.position);a=e.input.slice(t,e.position),lr.test(a)&&_(e,"tag suffix cannot contain flow indicator characters")}a&&!mi.test(a)&&_(e,"tag name cannot contain such characters: "+a);try{a=decodeURIComponent(a)}catch{_(e,"tag name is malformed: "+a)}return i?e.tag=a:K.call(e.tagMap,r)?e.tag=e.tagMap[r]+a:r==="!"?e.tag="!"+a:r==="!!"?e.tag="tag:yaml.org,2002:"+a:_(e,'undeclared tag handle "'+r+'"'),!0}function xr(e){var t,i;if(i=e.input.charCodeAt(e.position),i!==38)return!1;for(e.anchor!==null&&_(e,"duplication of an anchor property"),i=e.input.charCodeAt(++e.position),t=e.position;i!==0&&!N(i)&&!se(i);)i=e.input.charCodeAt(++e.position);return e.position===t&&_(e,"name of an anchor node must contain at least one character"),e.anchor=e.input.slice(t,e.position),!0}function yr(e){var t,i,n;if(n=e.input.charCodeAt(e.position),n!==42)return!1;for(n=e.input.charCodeAt(++e.position),t=e.position;n!==0&&!N(n)&&!se(n);)n=e.input.charCodeAt(++e.position);return e.position===t&&_(e,"name of an alias node must contain at least one character"),i=e.input.slice(t,e.position),K.call(e.anchorMap,i)||_(e,'unidentified alias "'+i+'"'),e.result=e.anchorMap[i],P(e,!0,-1),!0}function de(e,t,i,n,r){var a,o,l,s=1,d=!1,p=!1,c,h,u,f,m,g;if(e.listener!==null&&e.listener("open",e),e.tag=null,e.anchor=null,e.kind=null,e.result=null,a=o=l=ke===i||ui===i,n&&P(e,!0,-1)&&(d=!0,e.lineIndent>t?s=1:e.lineIndent===t?s=0:e.lineIndent<t&&(s=-1)),s===1)for(;vr(e)||xr(e);)P(e,!0,-1)?(d=!0,l=a,e.lineIndent>t?s=1:e.lineIndent===t?s=0:e.lineIndent<t&&(s=-1)):l=!1;if(l&&(l=d||r),(s===1||ke===i)&&(Ce===i||pi===i?m=t:m=t+1,g=e.position-e.lineStart,s===1?l&&(Dt(e,g)||_r(e,g,m))||gr(e,m)?p=!0:(o&&br(e,m)||fr(e,m)||mr(e,m)?p=!0:yr(e)?(p=!0,(e.tag!==null||e.anchor!==null)&&_(e,"alias node should not have any properties")):ur(e,m,Ce===i)&&(p=!0,e.tag===null&&(e.tag="?")),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):s===0&&(p=l&&Dt(e,g))),e.tag===null)e.anchor!==null&&(e.anchorMap[e.anchor]=e.result);else if(e.tag==="?"){for(e.result!==null&&e.kind!=="scalar"&&_(e,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+e.kind+'"'),c=0,h=e.implicitTypes.length;c<h;c+=1)if(f=e.implicitTypes[c],f.resolve(e.result)){e.result=f.construct(e.result),e.tag=f.tag,e.anchor!==null&&(e.anchorMap[e.anchor]=e.result);break}}else if(e.tag!=="!"){if(K.call(e.typeMap[e.kind||"fallback"],e.tag))f=e.typeMap[e.kind||"fallback"][e.tag];else for(f=null,u=e.typeMap.multi[e.kind||"fallback"],c=0,h=u.length;c<h;c+=1)if(e.tag.slice(0,u[c].tag.length)===u[c].tag){f=u[c];break}f||_(e,"unknown tag !<"+e.tag+">"),e.result!==null&&f.kind!==e.kind&&_(e,"unacceptable node kind for !<"+e.tag+'> tag; it should be "'+f.kind+'", not "'+e.kind+'"'),f.resolve(e.result,e.tag)?(e.result=f.construct(e.result,e.tag),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):_(e,"cannot resolve a node with !<"+e.tag+"> explicit tag")}return e.listener!==null&&e.listener("close",e),e.tag!==null||e.anchor!==null||p}function wr(e){var t=e.position,i,n,r,a=!1,o;for(e.version=null,e.checkLineBreaks=e.legacy,e.tagMap=Object.create(null),e.anchorMap=Object.create(null);(o=e.input.charCodeAt(e.position))!==0&&(P(e,!0,-1),o=e.input.charCodeAt(e.position),!(e.lineIndent>0||o!==37));){for(a=!0,o=e.input.charCodeAt(++e.position),i=e.position;o!==0&&!N(o);)o=e.input.charCodeAt(++e.position);for(n=e.input.slice(i,e.position),r=[],n.length<1&&_(e,"directive name must not be less than one character in length");o!==0;){for(;ne(o);)o=e.input.charCodeAt(++e.position);if(o===35){do o=e.input.charCodeAt(++e.position);while(o!==0&&!U(o));break}if(U(o))break;for(i=e.position;o!==0&&!N(o);)o=e.input.charCodeAt(++e.position);r.push(e.input.slice(i,e.position))}o!==0&&Ke(e),K.call(Rt,n)?Rt[n](e,n,r):$e(e,'unknown document directive "'+n+'"')}if(P(e,!0,-1),e.lineIndent===0&&e.input.charCodeAt(e.position)===45&&e.input.charCodeAt(e.position+1)===45&&e.input.charCodeAt(e.position+2)===45?(e.position+=3,P(e,!0,-1)):a&&_(e,"directives end mark is expected"),de(e,e.lineIndent-1,ke,!1,!0),P(e,!0,-1),e.checkLineBreaks&&ar.test(e.input.slice(t,e.position))&&$e(e,"non-ASCII line breaks are interpreted as content"),e.documents.push(e.result),e.position===e.lineStart&&Pe(e)){e.input.charCodeAt(e.position)===46&&(e.position+=3,P(e,!0,-1));return}if(e.position<e.length-1)_(e,"end of the stream or a document separator is expected");else return}function xi(e,t){e=String(e),t=t||{},e.length!==0&&(e.charCodeAt(e.length-1)!==10&&e.charCodeAt(e.length-1)!==13&&(e+=`
`),e.charCodeAt(0)===65279&&(e=e.slice(1)));var i=new pr(e,t),n=e.indexOf("\0");for(n!==-1&&(i.position=n,_(i,"null byte is not allowed in input")),i.input+="\0";i.input.charCodeAt(i.position)===32;)i.lineIndent+=1,i.position+=1;for(;i.position<i.length-1;)wr(i);return i.documents}function Sr(e,t,i){t!==null&&typeof t=="object"&&typeof i>"u"&&(i=t,t=null);var n=xi(e,i);if(typeof t!="function")return n;for(var r=0,a=n.length;r<a;r+=1)t(n[r])}function Ar(e,t){var i=xi(e,t);if(i.length!==0){if(i.length===1)return i[0];throw new F("expected a single document in the stream, but found more")}}var Cr=Sr,kr=Ar,yi={loadAll:Cr,load:kr},wi=Object.prototype.toString,Si=Object.prototype.hasOwnProperty,Ze=65279,$r=9,be=10,Ir=13,Er=32,Pr=33,Mr=34,Ue=35,Lr=37,Tr=38,Rr=39,Br=42,Ai=44,Dr=45,Ie=58,Fr=61,Or=62,Nr=63,zr=64,Ci=91,ki=93,qr=96,$i=123,Hr=124,Ii=125,D={};D[0]="\\0";D[7]="\\a";D[8]="\\b";D[9]="\\t";D[10]="\\n";D[11]="\\v";D[12]="\\f";D[13]="\\r";D[27]="\\e";D[34]='\\"';D[92]="\\\\";D[133]="\\N";D[160]="\\_";D[8232]="\\L";D[8233]="\\P";var jr=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],Ur=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function Yr(e,t){var i,n,r,a,o,l,s;if(t===null)return{};for(i={},n=Object.keys(t),r=0,a=n.length;r<a;r+=1)o=n[r],l=String(t[o]),o.slice(0,2)==="!!"&&(o="tag:yaml.org,2002:"+o.slice(2)),s=e.compiledTypeMap.fallback[o],s&&Si.call(s.styleAliases,l)&&(l=s.styleAliases[l]),i[o]=l;return i}function Wr(e){var t,i,n;if(t=e.toString(16).toUpperCase(),e<=255)i="x",n=2;else if(e<=65535)i="u",n=4;else if(e<=4294967295)i="U",n=8;else throw new F("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+i+L.repeat("0",n-t.length)+t}var Vr=1,_e=2;function Gr(e){this.schema=e.schema||Qe,this.indent=Math.max(1,e.indent||2),this.noArrayIndent=e.noArrayIndent||!1,this.skipInvalid=e.skipInvalid||!1,this.flowLevel=L.isNothing(e.flowLevel)?-1:e.flowLevel,this.styleMap=Yr(this.schema,e.styles||null),this.sortKeys=e.sortKeys||!1,this.lineWidth=e.lineWidth||80,this.noRefs=e.noRefs||!1,this.noCompatMode=e.noCompatMode||!1,this.condenseFlow=e.condenseFlow||!1,this.quotingType=e.quotingType==='"'?_e:Vr,this.forceQuotes=e.forceQuotes||!1,this.replacer=typeof e.replacer=="function"?e.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function Ft(e,t){for(var i=L.repeat(" ",t),n=0,r=-1,a="",o,l=e.length;n<l;)r=e.indexOf(`
`,n),r===-1?(o=e.slice(n),n=l):(o=e.slice(n,r+1),n=r+1),o.length&&o!==`
`&&(a+=i),a+=o;return a}function Ye(e,t){return`
`+L.repeat(" ",e.indent*t)}function Qr(e,t){var i,n,r;for(i=0,n=e.implicitTypes.length;i<n;i+=1)if(r=e.implicitTypes[i],r.resolve(t))return!0;return!1}function Ee(e){return e===Er||e===$r}function ve(e){return 32<=e&&e<=126||161<=e&&e<=55295&&e!==8232&&e!==8233||57344<=e&&e<=65533&&e!==Ze||65536<=e&&e<=1114111}function Ot(e){return ve(e)&&e!==Ze&&e!==Ir&&e!==be}function Nt(e,t,i){var n=Ot(e),r=n&&!Ee(e);return(i?n:n&&e!==Ai&&e!==Ci&&e!==ki&&e!==$i&&e!==Ii)&&e!==Ue&&!(t===Ie&&!r)||Ot(t)&&!Ee(t)&&e===Ue||t===Ie&&r}function Kr(e){return ve(e)&&e!==Ze&&!Ee(e)&&e!==Dr&&e!==Nr&&e!==Ie&&e!==Ai&&e!==Ci&&e!==ki&&e!==$i&&e!==Ii&&e!==Ue&&e!==Tr&&e!==Br&&e!==Pr&&e!==Hr&&e!==Fr&&e!==Or&&e!==Rr&&e!==Mr&&e!==Lr&&e!==zr&&e!==qr}function Jr(e){return!Ee(e)&&e!==Ie}function me(e,t){var i=e.charCodeAt(t),n;return i>=55296&&i<=56319&&t+1<e.length&&(n=e.charCodeAt(t+1),n>=56320&&n<=57343)?(i-55296)*1024+n-56320+65536:i}function Ei(e){var t=/^\n* /;return t.test(e)}var Pi=1,We=2,Mi=3,Li=4,le=5;function Zr(e,t,i,n,r,a,o,l){var s,d=0,p=null,c=!1,h=!1,u=n!==-1,f=-1,m=Kr(me(e,0))&&Jr(me(e,e.length-1));if(t||o)for(s=0;s<e.length;d>=65536?s+=2:s++){if(d=me(e,s),!ve(d))return le;m=m&&Nt(d,p,l),p=d}else{for(s=0;s<e.length;d>=65536?s+=2:s++){if(d=me(e,s),d===be)c=!0,u&&(h=h||s-f-1>n&&e[f+1]!==" ",f=s);else if(!ve(d))return le;m=m&&Nt(d,p,l),p=d}h=h||u&&s-f-1>n&&e[f+1]!==" "}return!c&&!h?m&&!o&&!r(e)?Pi:a===_e?le:We:i>9&&Ei(e)?le:o?a===_e?le:We:h?Li:Mi}function Xr(e,t,i,n,r){e.dump=(function(){if(t.length===0)return e.quotingType===_e?'""':"''";if(!e.noCompatMode&&(jr.indexOf(t)!==-1||Ur.test(t)))return e.quotingType===_e?'"'+t+'"':"'"+t+"'";var a=e.indent*Math.max(1,i),o=e.lineWidth===-1?-1:Math.max(Math.min(e.lineWidth,40),e.lineWidth-a),l=n||e.flowLevel>-1&&i>=e.flowLevel;function s(d){return Qr(e,d)}switch(Zr(t,l,e.indent,o,s,e.quotingType,e.forceQuotes&&!n,r)){case Pi:return t;case We:return"'"+t.replace(/'/g,"''")+"'";case Mi:return"|"+zt(t,e.indent)+qt(Ft(t,a));case Li:return">"+zt(t,e.indent)+qt(Ft(eo(t,o),a));case le:return'"'+to(t)+'"';default:throw new F("impossible error: invalid scalar style")}})()}function zt(e,t){var i=Ei(e)?String(t):"",n=e[e.length-1]===`
`,r=n&&(e[e.length-2]===`
`||e===`
`),a=r?"+":n?"":"-";return i+a+`
`}function qt(e){return e[e.length-1]===`
`?e.slice(0,-1):e}function eo(e,t){for(var i=/(\n+)([^\n]*)/g,n=(function(){var d=e.indexOf(`
`);return d=d!==-1?d:e.length,i.lastIndex=d,Ht(e.slice(0,d),t)})(),r=e[0]===`
`||e[0]===" ",a,o;o=i.exec(e);){var l=o[1],s=o[2];a=s[0]===" ",n+=l+(!r&&!a&&s!==""?`
`:"")+Ht(s,t),r=a}return n}function Ht(e,t){if(e===""||e[0]===" ")return e;for(var i=/ [^ ]/g,n,r=0,a,o=0,l=0,s="";n=i.exec(e);)l=n.index,l-r>t&&(a=o>r?o:l,s+=`
`+e.slice(r,a),r=a+1),o=l;return s+=`
`,e.length-r>t&&o>r?s+=e.slice(r,o)+`
`+e.slice(o+1):s+=e.slice(r),s.slice(1)}function to(e){for(var t="",i=0,n,r=0;r<e.length;i>=65536?r+=2:r++)i=me(e,r),n=D[i],!n&&ve(i)?(t+=e[r],i>=65536&&(t+=e[r+1])):t+=n||Wr(i);return t}function io(e,t,i){var n="",r=e.tag,a,o,l;for(a=0,o=i.length;a<o;a+=1)l=i[a],e.replacer&&(l=e.replacer.call(i,String(a),l)),(Y(e,t,l,!1,!1)||typeof l>"u"&&Y(e,t,null,!1,!1))&&(n!==""&&(n+=","+(e.condenseFlow?"":" ")),n+=e.dump);e.tag=r,e.dump="["+n+"]"}function jt(e,t,i,n){var r="",a=e.tag,o,l,s;for(o=0,l=i.length;o<l;o+=1)s=i[o],e.replacer&&(s=e.replacer.call(i,String(o),s)),(Y(e,t+1,s,!0,!0,!1,!0)||typeof s>"u"&&Y(e,t+1,null,!0,!0,!1,!0))&&((!n||r!=="")&&(r+=Ye(e,t)),e.dump&&be===e.dump.charCodeAt(0)?r+="-":r+="- ",r+=e.dump);e.tag=a,e.dump=r||"[]"}function no(e,t,i){var n="",r=e.tag,a=Object.keys(i),o,l,s,d,p;for(o=0,l=a.length;o<l;o+=1)p="",n!==""&&(p+=", "),e.condenseFlow&&(p+='"'),s=a[o],d=i[s],e.replacer&&(d=e.replacer.call(i,s,d)),Y(e,t,s,!1,!1)&&(e.dump.length>1024&&(p+="? "),p+=e.dump+(e.condenseFlow?'"':"")+":"+(e.condenseFlow?"":" "),Y(e,t,d,!1,!1)&&(p+=e.dump,n+=p));e.tag=r,e.dump="{"+n+"}"}function ro(e,t,i,n){var r="",a=e.tag,o=Object.keys(i),l,s,d,p,c,h;if(e.sortKeys===!0)o.sort();else if(typeof e.sortKeys=="function")o.sort(e.sortKeys);else if(e.sortKeys)throw new F("sortKeys must be a boolean or a function");for(l=0,s=o.length;l<s;l+=1)h="",(!n||r!=="")&&(h+=Ye(e,t)),d=o[l],p=i[d],e.replacer&&(p=e.replacer.call(i,d,p)),Y(e,t+1,d,!0,!0,!0)&&(c=e.tag!==null&&e.tag!=="?"||e.dump&&e.dump.length>1024,c&&(e.dump&&be===e.dump.charCodeAt(0)?h+="?":h+="? "),h+=e.dump,c&&(h+=Ye(e,t)),Y(e,t+1,p,!0,c)&&(e.dump&&be===e.dump.charCodeAt(0)?h+=":":h+=": ",h+=e.dump,r+=h));e.tag=a,e.dump=r||"{}"}function Ut(e,t,i){var n,r,a,o,l,s;for(r=i?e.explicitTypes:e.implicitTypes,a=0,o=r.length;a<o;a+=1)if(l=r[a],(l.instanceOf||l.predicate)&&(!l.instanceOf||typeof t=="object"&&t instanceof l.instanceOf)&&(!l.predicate||l.predicate(t))){if(i?l.multi&&l.representName?e.tag=l.representName(t):e.tag=l.tag:e.tag="?",l.represent){if(s=e.styleMap[l.tag]||l.defaultStyle,wi.call(l.represent)==="[object Function]")n=l.represent(t,s);else if(Si.call(l.represent,s))n=l.represent[s](t,s);else throw new F("!<"+l.tag+'> tag resolver accepts not "'+s+'" style');e.dump=n}return!0}return!1}function Y(e,t,i,n,r,a,o){e.tag=null,e.dump=i,Ut(e,i,!1)||Ut(e,i,!0);var l=wi.call(e.dump),s=n,d;n&&(n=e.flowLevel<0||e.flowLevel>t);var p=l==="[object Object]"||l==="[object Array]",c,h;if(p&&(c=e.duplicates.indexOf(i),h=c!==-1),(e.tag!==null&&e.tag!=="?"||h||e.indent!==2&&t>0)&&(r=!1),h&&e.usedDuplicates[c])e.dump="*ref_"+c;else{if(p&&h&&!e.usedDuplicates[c]&&(e.usedDuplicates[c]=!0),l==="[object Object]")n&&Object.keys(e.dump).length!==0?(ro(e,t,e.dump,r),h&&(e.dump="&ref_"+c+e.dump)):(no(e,t,e.dump),h&&(e.dump="&ref_"+c+" "+e.dump));else if(l==="[object Array]")n&&e.dump.length!==0?(e.noArrayIndent&&!o&&t>0?jt(e,t-1,e.dump,r):jt(e,t,e.dump,r),h&&(e.dump="&ref_"+c+e.dump)):(io(e,t,e.dump),h&&(e.dump="&ref_"+c+" "+e.dump));else if(l==="[object String]")e.tag!=="?"&&Xr(e,e.dump,t,a,s);else{if(l==="[object Undefined]")return!1;if(e.skipInvalid)return!1;throw new F("unacceptable kind of an object to dump "+l)}e.tag!==null&&e.tag!=="?"&&(d=encodeURI(e.tag[0]==="!"?e.tag.slice(1):e.tag).replace(/!/g,"%21"),e.tag[0]==="!"?d="!"+d:d.slice(0,18)==="tag:yaml.org,2002:"?d="!!"+d.slice(18):d="!<"+d+">",e.dump=d+" "+e.dump)}return!0}function oo(e,t){var i=[],n=[],r,a;for(Ve(e,i,n),r=0,a=n.length;r<a;r+=1)t.duplicates.push(i[n[r]]);t.usedDuplicates=new Array(a)}function Ve(e,t,i){var n,r,a;if(e!==null&&typeof e=="object")if(r=t.indexOf(e),r!==-1)i.indexOf(r)===-1&&i.push(r);else if(t.push(e),Array.isArray(e))for(r=0,a=e.length;r<a;r+=1)Ve(e[r],t,i);else for(n=Object.keys(e),r=0,a=n.length;r<a;r+=1)Ve(e[n[r]],t,i)}function ao(e,t){t=t||{};var i=new Gr(t);i.noRefs||oo(e,i);var n=e;return i.replacer&&(n=i.replacer.call({"":n},"",n)),Y(i,0,n,!0,!0)?i.dump+`
`:""}var lo=ao,so={dump:lo};function Xe(e,t){return function(){throw new Error("Function yaml."+e+" is removed in js-yaml 4. Use yaml."+t+" instead, which is now safe by default.")}}var co=R,ho=Vt,po=Jt,uo=ii,fo=ni,mo=Qe,go=yi.load,bo=yi.loadAll,_o=so.dump,vo=F,xo={binary:si,float:ti,map:Kt,null:Zt,pairs:di,set:hi,timestamp:ai,bool:Xt,int:ei,merge:li,omap:ci,seq:Qt,str:Gt},yo=Xe("safeLoad","load"),wo=Xe("safeLoadAll","loadAll"),So=Xe("safeDump","dump"),xe={Type:co,Schema:ho,FAILSAFE_SCHEMA:po,JSON_SCHEMA:uo,CORE_SCHEMA:fo,DEFAULT_SCHEMA:mo,load:go,loadAll:bo,dump:_o,YAMLException:vo,types:xo,safeLoad:yo,safeLoadAll:wo,safeDump:So};function Ao(e,t={}){if(typeof e!="string")throw new Error("YAML input must be a string.");let i=new TextEncoder().encode(e).length,n=t.maxBytes??De.maxFileBytes;if(i>n)throw new Error(`YAML file size (${i} bytes) exceeds limit (${n} bytes).`);let r;try{r=xe.load(e,{schema:xe.JSON_SCHEMA})}catch(s){throw new Error(`Invalid YAML syntax: ${s.message}`)}if(!r||typeof r!="object"||Array.isArray(r))throw new Error("YAML document must represent a floor plan object.");let a=gt(r),o=t.migrateLegacy!==!1?ut(a):a,l=te(o);return{plan:o,validation:l}}function Me(e){return xe.dump(e,{schema:xe.JSON_SCHEMA,noRefs:!0,sortKeys:!1,lineWidth:100,indent:2})}function Co(e,t={}){if(typeof e!="string")throw new Error("Plan input must be a string.");if(e.trimStart().startsWith("{"))try{return{format:"json",...bt(e,t)}}catch(n){if(!(n instanceof SyntaxError))throw n}return{format:"yaml",...Ao(e,t)}}async function et(e,t={}){let i=t.maxBytes??De.maxFileBytes;if(e.size>i)throw new Error(`Plan file size (${e.size} bytes) exceeds limit (${i} bytes).`);return Co(await e.text(),t)}var he=800,pe=500;function ko(e){let t=document.createElement("canvas");t.width=he,t.height=pe;let i=t.getContext("2d");if(!i)throw Error("Thumbnail canvas unavailable");let n=he/4,r=pe/4;i.drawImage(e,0,0,n,r);let a=i.getImageData(0,0,n,r).data,o=n,l=0,s=r,d=0;for(let c=0;c<r;c++)for(let h=0;h<n;h++)a[4*(c*n+h)+3]<40||(o=Math.min(o,h),l=Math.max(l,h+1),s=Math.min(s,c),d=Math.max(d,c+1));if(l<=o||d<=s)throw Error("Empty floor snapshot");let p=Math.min(he*.89/(l-o),pe*.86/(d-s));return i.clearRect(0,0,he,pe),i.imageSmoothingQuality="high",i.drawImage(e,(he-(o+l)*p)/2,(pe-(s+d)*p)/2,n*p,r*p),t}async function $o(e){let t=document.createElement("canvas"),i=Math.min(window.devicePixelRatio||1,2);t.style.cssText="position:fixed;inset:0 auto auto 0;visibility:hidden;pointer-events:none;",t.style.width=he*1.2/i+"px",t.style.height=pe*1.2/i+"px",t.setAttribute("aria-hidden","true");let n={azimuth:e.camera?.azimuth??32,elevation:Math.min(56,Math.max(40,e.camera?.elevation??49)),zoom:1},r,a;document.body.appendChild(t);try{r=ae(t,{...e,camera:n},{theme:"natural",viewMode:"isometric",onProject(){}}),a=ko(t)}finally{r?.dispose(),t.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),t.remove()}let o=await new Promise(l=>a.toBlob(l,"image/webp",.92));if(!o)throw Error("Thumbnail encoding failed");return new Promise((l,s)=>{let d=new FileReader;d.onload=()=>l(d.result),d.onerror=()=>s(d.error),d.readAsDataURL(o)})}var Ti=new WeakMap,Ri=Promise.resolve();function Bi(e,t,i,n,r){let a=Ti.get(e);a||Ti.set(e,a=new Map);let o=Ri.then(async()=>{if(!n())return;if(a.has(t))return a.get(t);let l=await i();if(!n()||!l||(r(l),!l.floors?.[0]?.rooms?.length)||(await new Promise(d=>requestAnimationFrame(d)),!n()))return;let s=await $o(l);return n()&&(a.size>=12&&a.delete(a.keys().next().value),a.set(t,s)),s});return Ri=o.catch(()=>{}),o}function Le(e){let t=(e?.floors?.[0]?.rooms||[]).map(p=>p.polygon).filter(p=>Array.isArray(p)&&p.length>=3&&p.every(c=>Array.isArray(c)&&c.length===2&&c.every(Number.isFinite)));if(!t.length)return"";let i=t.flat(),n=i.map(p=>p[0]),r=i.map(p=>p[1]),a=Math.min(...n),o=Math.min(...r),l=Math.max(...n)-a,s=Math.max(...r)-o,d=t.map((p,c)=>`<polygon fill="${["#e0c8ac","#fbfaf5","#dbddd8"][c%3]}" stroke="#525650" stroke-width=".09" points="${p.map(u=>u.join(",")).join(" ")}"/>`);return`<svg aria-hidden="true" viewBox="${a-.2} ${o-.2} ${l+.4} ${s+.4}">${d.join("")}</svg>`}var Io={menu:"M3 6h18M3 12h18M3 18h18",plus:"M12 5v14M5 12h14",prev:"m15 6-6 6 6 6",next:"m9 6 6 6-6 6",arrow:"M5 12H19M13 6l6 6-6 6",cube:"M12 2 22 7 12 12 2 7Z M2 7V17L12 22 22 17V7 M12 12V22",ai:"M14 4H4v16h16V10M4 16l5-5 4 4 2-2 5 5M18 1l1.5 4L23 6.5 19.5 8 18 12 16.5 8 13 6.5 16.5 5Z",load:"M12 3v12M7 10l5 5 5-5M3 14v6h18v-6",plan:"M3 3h18v18H3ZM11 3v7m0 4v7m0-10h5m3 0h2",edit:"M15 5l4 4M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1z",bulb:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4",star:"M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z",copy:"M8 8h12v13H8zM4 16V3h12",del:"M3 6h18m-12 0V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",more:"M5 12a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0M11 12a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0M17 12a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0",rename:"M5 20h14M4 8V4h16v4M12 4v12M9 16h6",steps:"M4 12h.5M4 5h.5M4 19h.5M9 5h11M9 12h11M9 19h11",dashboard:"M3 3h8v10H3zM15 3h6v5h-6zM3 17h8v4H3zM15 12h6v9h-6z"},Eo=`<svg class="hcl-logo" viewBox="0 0 512 512" aria-hidden="true">
  <rect x="2" y="2" width="508" height="508" rx="114" fill="#f7f8f7" stroke="#d6d8d5" stroke-width="4"/>
  <path d="M178 400H136Q112 400 112 376V136Q112 112 136 112H376Q400 112 400 136V376Q400 400 376 400H268 M112 240H232V174" fill="none" stroke="#1e211f" stroke-width="42" stroke-linejoin="round"/>
  <circle cx="305" cy="305" r="48" fill="#ff571d"/></svg>`,W=e=>String(e??"").replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),B=e=>e?`<svg class="hcl-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${Io[e]}"/></svg>`:"",z=(e,t,i="",n="")=>`<button type="button" class="${i}" data-do="${e}" ${n?`aria-label="${W(n)}" title="${W(n)}"`:""}>${t}</button>`,nt=e=>typeof e=="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/.test(e)&&!e.includes(".."),tt=e=>e.draftRevision??e.publishedRevision,it=e=>`house_control.default.${e._hass.user.id}`;function ue(e){if(!e._hass?.user?.id)return null;try{let t=localStorage.getItem(it(e));return nt(t)?t:null}catch{return null}}function Di(e,t){if(!e._hass?.user?.id||t!=null&&!nt(t))return!1;try{return t==null?localStorage.removeItem(it(e)):localStorage.setItem(it(e),t),!0}catch{return!1}}function Po(e,t){let i=(n,r,a,o)=>z(n,`${B(r)}<span><b>${a}</b><small>${o}</small></span>${B("next")}`,"hcl-row");return`<section class="hcl-welcome">
    ${z("demo",`<span class="hcl-line"><span class="hcl-tag">${e("\u793A\u4F8B\u6237\u578B","Sample plan")}</span>${B("cube")}</span>
      <span class="art"></span>
      <span class="hcl-line"><span><strong>${e("\u5357\u7A97","Southlight")}</strong><small class="hc-facts"><span>${e("\u7EA6 72 m\xB2","\u2248 72 m\xB2")}</span> <span>${e("7 \u76CF\u6A21\u62DF\u706F","7 simulated lights")}</span></small></span>
      <span class="hcl-primary">${e("\u4F53\u9A8C\u793A\u4F8B","Try demo")}${B("arrow")}</span></span>`,"hcl-hero")}
    <div><h1>${t?e("\u65B0\u5EFA\u6237\u578B","New floor plan"):e("\u521B\u5EFA\u6237\u578B","Create your floor plan")}</h1>
      <p>${e("\u5148\u5EFA\u6237\u578B\uFF0C\u706F\u5149\u53EF\u4EE5\u7A0D\u540E\u518D\u7ED1\u5B9A\u3002","Choose a starting point. You can link your lights later.")}</p>
      ${i("ai","ai",e("\u7528 AI \u521B\u5EFA","Create with AI"),e("\u8BA9\u652F\u6301 MCP \u7684 AI \u52A9\u624B\u6839\u636E\u6237\u578B\u56FE\u5EFA\u6A21","Use a floor plan image with an MCP assistant"))}
      ${i("import","load",e("\u5BFC\u5165\u6237\u578B","Import a plan"),e("\u6253\u5F00\u5DF2\u6709\u7684 JSON \u6216 YAML \u6587\u4EF6","Open a JSON or YAML file"))}
      ${i("template","plan",e("\u4EE5\u5357\u7A97\u4E3A\u6A21\u677F","Start with Southlight"),e("\u590D\u5236\u793A\u4F8B\u7684\u623F\u95F4\u548C\u706F\u4F4D\uFF0C\u518D\u6309\u9700\u4FEE\u6539","Copy the rooms and light positions into a new draft"))}
    </div></section>`}function Mo(e,t,i,n,r){let a=[null,null,t("\u6838\u5BF9\u6A21\u578B","Review"),t("\u914D\u7F6E\u706F\u5149","Lights"),t("\u53D1\u5E03\u6237\u578B","Publish"),t("\u4EEA\u8868\u677F","Dashboard")],o=Date.parse(e.updatedAt),l=Number.isFinite(o)?n.format(o):"",s=e.hasDraft?e.hasPublished?t("\u6709\u672A\u53D1\u5E03\u4FEE\u6539","Unpublished changes"):t("\u8349\u7A3F","Draft"):t("\u5DF2\u53D1\u5E03","Published"),p=[Number.isFinite(e.totalAreaM2)?`${e.estimatedDimensions?t("\u7EA6 ","\u2248 "):""}${e.totalAreaM2} m\xB2`:"\u2014"];Number.isInteger(e.roomCount)&&p.push(t(`${e.roomCount} \u4E2A\u7A7A\u95F4`,`${e.roomCount} ${e.roomCount===1?"room":"rooms"}`)),e.floorCount>1&&p.push(t(`${e.floorCount} \u5C42`,`${e.floorCount} floors`));let c=e.lightCount,h=Math.min(c,Math.max(0,e.boundLightCount||0)),u=c>0?z("lights",`${B("bulb")}<span>${t("\u706F\u5149\u7ED1\u5B9A","Lights linked")}</span><b>${h}/${c}</b>${B("next")}
    <i><span style="width:${100*h/c}%"></span></i>`,"meter"):`<p class="hcl-empty">${t("\u5C1A\u672A\u8BBE\u7F6E\u706F\u4F4D","No light positions yet")}</p>`,f=W(e.name||e.id);return`<article class="tile" data-plan="${W(e.id)}">
    ${z("control",`<span class="art"></span>${i?`<span class="hcl-cap">${B("star")}${t("\u9ED8\u8BA4\u6237\u578B","Default")}</span>`:""}`,"hcl-open",t(`\u6253\u5F00 ${e.name}`,`Open ${e.name}`))}
    <div class="hcl-info">
      <div class="hcl-line"><span class="status ${e.hasDraft?e.hasPublished?"hcl-changed":"":"hcl-live"}">${s}</span>
        <small>${l?t(`${l} \u4FEE\u6539`,`Edited ${l}`):""}</small></div>
      <div class="hcl-line hcl-title"><h2 title="${f}">${f}</h2>${z("more",B("more"),"hcl-round",t(`${e.name}\u7684\u66F4\u591A\u64CD\u4F5C`,`More actions for ${e.name}`))}</div>
      <p class="hcl-props hc-facts">${p.map(m=>`<span>${W(m)}</span>`).join(" ")}</p>
      ${z("guide",`${B("steps")}<span>${t("\u914D\u7F6E\u8FDB\u5EA6","Setup progress")}</span><b>${a[r]}</b>${B("next")}`,"hcl-progress")}
      ${u}
      <div class="hcl-run">${z("control",B("cube")+t("\u6253\u5F00 3D","Open 3D"),"hcl-primary")}${z("edit",B("edit")+t("\u7F16\u8F91","Edit"),"hcl-soft")}</div>
    </div></article>`}function Lo(e,t){for(let i=1;;i++){let n=i===1?"_copy":`_copy_${i}`,r=t.slice(0,64-n.length)+n;if(!e.some(a=>a.id===r))return r}}function To(e,t){let i=t==="yaml",n=i?Me(e):Se(e),r=document.createElement("a");r.href=URL.createObjectURL(new Blob([n],{type:i?"application/yaml":"application/json"})),r.download=`${e.id}.${t}`,document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),3e3)}function Ro(e,t,i,n){let r=e._tr.bind(e),a=W(t.name||t.id),o=ue(e)===t.id,l=(c,h,u)=>z(c,B(h)+u,"hcl-option"),s={delete:r("\u5220\u9664\u6237\u578B\uFF1F","Delete plan?"),duplicate:r("\u590D\u5236\u6237\u578B","Duplicate plan"),rename:r("\u91CD\u547D\u540D","Rename"),export:r("\u5BFC\u51FA\u6237\u578B","Export plan")},d=(c,h,u="")=>e._openModal(`
      <div class="modal-head hcl-head"><h2>${c}</h2>
        <button type="button" class="btn" aria-label="${r("\u5173\u95ED","Close")}" data-modal-close>\u2715</button>
      </div>
      <div class="modal-body hcl-dialog">${h}<div class="hcl-error" role="alert"></div></div>
      ${u?`<div class="modal-foot hcl-foot"><button type="button" class="btn" data-modal-close>${r("\u53D6\u6D88","Cancel")}</button>${u}</div>`:""}`)?.querySelector(".modal-card"),p=d(a,`
    <small>${W(t.id)}</small>
    ${l("default","star",o?r("\u53D6\u6D88\u9ED8\u8BA4\u6237\u578B","Remove default"):r("\u8BBE\u4E3A\u6B64\u8BBE\u5907\u7684\u9ED8\u8BA4\u6237\u578B","Set as default on this device"))}
    ${t.hasPublished?l("dashboard","dashboard",r("\u4EEA\u8868\u677F\u5361\u7247","Dashboard card")):""}
    ${l("rename","rename",s.rename)}
    ${l("duplicate","copy",s.duplicate)}
    ${l("export","load",s.export)}
    ${l("delete","del",r("\u5220\u9664\u6237\u578B","Delete plan"))}`);p&&(p.querySelector("[data-do=default]").focus(),p.onclick=c=>{let h=c.target.closest("button")?.dataset.do;if(!h||!i())return;if(h==="default"){e._closeModal(),n(o?null:t.id);return}if(h==="dashboard"){e._closeModal(),e._flow("dashboard",t.id);return}if(h==="export"){let y=d(s.export,`
        <p>${r("\u6587\u4EF6\u4E0D\u5305\u542B\u706F\u5149\u7ED1\u5B9A\u3002","Files exclude light bindings.")}</p>
        <label class="field">${r("\u7248\u672C","Version")}<select class="ctrl">
          ${t.hasDraft?`<option value="draft">${r("\u8349\u7A3F","Draft")}</option>`:""}
          ${t.hasPublished?`<option value="published">${r("\u53D1\u5E03\u7248","Published")}</option>`:""}
        </select></label>
        ${l("json","load","JSON")}${l("yaml","load","YAML")}`);y.onclick=async T=>{let $=T.target.closest("button")?.dataset.do;if(!["json","yaml"].includes($)||!i())return;let A=y.querySelector("select").value;y.inert=!0;try{let{plan:q}=await e._hass.callWS({type:"house_control/plans/get",plan_id:t.id,target:A});if(!y.isConnected||!i())return;To(q,$),e._closeModal()}catch(q){y.querySelector("[role=alert]").textContent=q.message||r("\u5BFC\u51FA\u5931\u8D25","Export failed")}finally{y.inert=!1}};return}let u=h==="duplicate",f=h==="delete",m=u?W((t.name||t.id).slice(0,110)+r(" \u526F\u672C"," copy")):a,g=f?`<p>${r(`\u5C06\u6C38\u4E45\u5220\u9664\u300C${a}\u300D\u7684\u8349\u7A3F\u3001\u53D1\u5E03\u7248\u3001\u5386\u53F2\u7248\u672C\u548C\u7ED1\u5B9A\u8BB0\u5F55\u3002\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002`,`Permanently delete drafts, published versions, history and bindings for \u201C${a}\u201D? This cannot be undone.`)}</p>
      <p>${r("\u4F7F\u7528\u8FD9\u4E2A\u6237\u578B\u7684\u5361\u7247\u4F1A\u5931\u6548\uFF0C\u9700\u8981\u5230\u4EEA\u8868\u677F\u91CC\u624B\u52A8\u79FB\u9664\u3002","Linked dashboard cards will stop working. Remove them manually from your dashboards.")}</p>`:`
      <label class="field">${r("\u6237\u578B\u540D\u79F0","Name")}<input class="ctrl" type="text" id="libraryName" maxlength="120" value="${m}"></label>
      ${u?`<label class="field">${r("\u6237\u578B ID","Plan ID")}<input class="ctrl" type="text" id="libraryId" maxlength="64" value="${W(Lo(e._plans,t.id))}"></label>
        <p>${r("\u526F\u672C\u4F1A\u4FDD\u5B58\u4E3A\u65B0\u8349\u7A3F\uFF0C\u4E0D\u4F1A\u590D\u5236\u8BBE\u5907\u7ED1\u5B9A\u3002","Create an independent draft without copying bindings.")}</p>`:`<p>${r("\u65B0\u540D\u79F0\u4F1A\u5148\u5B58\u5165\u8349\u7A3F\u3002\u53D1\u5E03\u540E\uFF0C\u4EEA\u8868\u677F\u624D\u4F1A\u663E\u793A\u65B0\u540D\u79F0\u3002","The new name will appear on dashboards after you publish the draft.")}</p>`}`,v=d(s[h],g,z("accept",f?r("\u6C38\u4E45\u5220\u9664","Delete permanently"):u?r("\u521B\u5EFA\u526F\u672C","Duplicate"):r("\u4FDD\u5B58","Save"),f?"btn hcl-delete":"btn hcl-accept")),b=v.querySelector("#libraryName"),I=v.querySelector("[data-do=accept]"),x=v.querySelector("[role=alert]");b?(b.focus(),b.select(),v.onkeydown=y=>{y.key==="Enter"&&!y.isComposing&&y.target.tagName==="INPUT"&&I.click()}):v.querySelector("[data-modal-close]").focus(),I.onclick=async()=>{if(!i()||e._libraryWriting)return;let y=f?{confirm:!0}:{name:b.value.trim()};if(!f&&!y.name){x.textContent=r("\u8BF7\u8F93\u5165\u6237\u578B\u540D\u79F0\u3002","Enter a name.");return}if(u&&(y.new_plan_id=v.querySelector("#libraryId").value.trim(),!nt(y.new_plan_id)||e._plans.some($=>$.id===y.new_plan_id))){x.textContent=r("\u8BF7\u6362\u4E00\u4E2A\u672A\u4F7F\u7528\u7684\u6237\u578B ID\u3002\u53EA\u80FD\u7528\u82F1\u6587\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u70B9\u3001\u77ED\u6A2A\u7EBF\u548C\u4E0B\u5212\u7EBF\u3002","Choose a unique ID using letters, digits, dots, hyphens and underscores.");return}let T=tt(t);if(!Number.isInteger(T)||T<1){x.textContent=r("\u7F3A\u5C11\u7248\u672C\u4FE1\u606F\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u3002","Missing revision. Refresh before retrying.");return}I.disabled=!0,e._libraryWriting=!0;try{await e._hass.callWS({type:`house_control/plans/${h}`,plan_id:t.id,expected_revision:T,...y})}catch($){let A=$.code==="REVISION_CONFLICT"?r("\u6237\u578B\u5DF2\u66F4\u6539\uFF0C\u8BF7\u5237\u65B0\u5E76\u91CD\u65B0\u6838\u5BF9\u3002","The plan changed. Refresh and review it first."):$.message||r("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Unable to save. Try again.");v.isConnected?x.textContent=A:i()&&e._toast(A);return}finally{I.disabled=!1,e._libraryWriting=!1}i()&&(v.isConnected&&e._closeModal(),f&&ue(e)===t.id&&Di(e,null),await e._flow("changed",y.new_plan_id||t.id,{action:h,sourceId:t.id}))}})}function Fi(e,t,i){let n=e._tr.bind(e),r=e._hass.user?.id,a=e._hass.connection,o=!1,l=()=>!o&&t.isConnected&&e._hass?.user?.id===r&&e._hass?.connection===a,s=new Map(e._plans.map(m=>[m.id,m])),d=i==="home"||!s.size,p=new Intl.DateTimeFormat(e._zh()?"zh-CN":"en",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),c=typeof IntersectionObserver>"u"?null:new IntersectionObserver(m=>{for(let g of m)g.isIntersecting&&(c.unobserve(g.target),h(g.target))},{root:t,rootMargin:"180px"}),h=async m=>{let g=s.get(m.closest(".tile")?.dataset.plan),v=JSON.stringify([r,g?.id,g&&tt(g),g?.updatedAt]),b=()=>l()&&m.isConnected,I=async()=>{if(!g)return G(e._zh());let{plan:x}=await e._hass.callWS({type:"house_control/plans/get",plan_id:g.id,target:"auto"});return x.metadata?.revision!==tt(g)?null:x};try{let x=await Bi(e,v,I,b,y=>{m.innerHTML=Le(y)});if(!b())return;if(x){let y=new Image;y.alt="",y.src=x,m.replaceChildren(y)}else m.textContent=n("\u6682\u65E0\u7F29\u7565\u56FE","No preview")}catch{b()&&!m.childElementCount&&(m.textContent=n("\u6682\u65F6\u65E0\u6CD5\u9884\u89C8","Preview unavailable"))}},u=()=>{c?.disconnect();let m=ue(e),g=[...s.values()].sort((b,I)=>+(I.id===m)-+(b.id===m)||(Date.parse(I.updatedAt)||0)-(Date.parse(b.updatedAt)||0)),v=g.length;t.innerHTML=`<style>${Et}</style><div class="hc-lib">
      <header class="hcl-line"><div class="hcl-brand">${z("menu",B("menu"),"hcl-round",n("\u4E3B\u83DC\u5355","Main menu"))}${Eo}Arvol Studio</div>
      ${d&&v?z("library",B("prev")+n("\u6211\u7684\u6237\u578B","My plans"),"hcl-back"):z("boards",B("dashboard")+n("\u4EEA\u8868\u677F","Dashboards"),"hcl-back")}</header>
      ${d?Po(n,v>0):`
        <div class="hcl-intro"><h1>${n("\u6211\u7684\u6237\u578B","My plans")}</h1>
          <small>${n(`${v} \u4E2A\u6237\u578B`,`${v} ${v===1?"plan":"plans"}`)}</small>
          ${z("home",B("plus")+n("\u65B0\u5EFA\u6237\u578B","New plan"),"hcl-primary")}</div>
        <section class="hcl-grid">${g.map(b=>Mo(b,n,m===b.id,p,Ne(e,b).step)).join("")}</section>`}
    </div>`;for(let b of t.querySelectorAll(".art"))c?c.observe(b):h(b)},f=m=>{let g=m.target.closest("[data-do]");if(!g||!l()||e._libraryWriting)return;let v=g.dataset.do,b=g.closest(".tile")?.dataset.plan;if(v==="boards"){let I=s.get(ue(e)),x=I?.hasPublished?I:[...s.values()].find(y=>y.hasPublished);x?e._flow("dashboard",x.id):e._openModal(`<div class="modal-head"><h2>${n("\u4EEA\u8868\u677F","Dashboards")}</h2>
        <button class="btn" data-modal-close aria-label="Close">\u2715</button></div>
        <div class="modal-body">${n("\u53D1\u5E03\u6237\u578B\u540E\uFF0C\u5C31\u80FD\u9884\u89C8\u5361\u7247\u5E76\u628A\u5B83\u6DFB\u52A0\u5230\u4EEA\u8868\u677F\u3002","Publish your first plan to preview it here and add it to a dashboard.")}</div>
        <div class="modal-foot"><a class="btn" href="/lovelace">${n("\u6253\u5F00\u4EEA\u8868\u677F","Open dashboard")}</a>
        <button class="btn primary" data-modal-close>${n("\u8FD4\u56DE\u5DE5\u4F5C\u53F0","Back to Studio")}</button></div>`)}else v==="more"?Ro(e,s.get(b),l,I=>{if(!Di(e,I)){e._toast(n("\u6B64\u8BBE\u5907\u65E0\u6CD5\u4FDD\u5B58\u9ED8\u8BA4\u8BBE\u7F6E\u3002","Cannot save a default on this device."));return}u(),t.scrollTop=0,e._toast(I?n("\u5DF2\u8BBE\u7F6E\u6B64\u8BBE\u5907\u7684\u9ED8\u8BA4\u6237\u578B\u3002","Default set on this device."):n("\u5DF2\u53D6\u6D88\u9ED8\u8BA4\u6237\u578B\u3002","Default cleared."))}):e._flow(v,b)};return t.classList.add("hc-library"),t.addEventListener("click",f),u(),()=>{o=!0,c?.disconnect(),t.removeEventListener("click",f),t.classList.remove("hc-library")}}var ot="custom:ha-house-control",Ni=/^[a-zA-Z0-9][\w.-]{0,63}$/,Re=e=>Array.isArray(e)?e:[],Oi=(e,t)=>JSON.stringify(e)===JSON.stringify(t),Te=new WeakMap;async function at(e){let t=await e.callWS({type:"lovelace/dashboards/list"});if(!Array.isArray(t))throw Error("unavailable");let i=t.filter(r=>typeof r?.url_path=="string"&&/^[\w-]+$/.test(r.url_path)),n=e.panels?.lovelace;return n?.config?.mode==="storage"&&!i.some(r=>r.url_path==="lovelace")&&i.unshift({url_path:null,title:n.title||"Overview",mode:"storage"}),i}var Be=(e,t)=>e.callWS({type:"lovelace/config",url_path:t.url_path}),zi=async(e,t)=>{let i=await e.callWS({type:"house_control/plans/get",plan_id:t,target:"published"});if(i?.source!=="published"||i.plan?.id!==t)throw Error("unpublished");return i};function rt(e,t,i){let n=String(t?.path||i),r=n==="."||n===".."?i:encodeURIComponent(n);return`/${e.url_path||"lovelace"}/${r}`}function lt(e){return!e||typeof e!="object"||e.strategy||e.disabled||e.cards!=null&&!Array.isArray(e.cards)||e.sections!=null&&!Array.isArray(e.sections)?null:e.panel||e.type==="panel"?"panel":e.type==="sections"||!e.type&&e.sections?"sections":!e.type||["masonry","sidebar"].includes(e.type)?"cards":null}function st(e,t){let i=[];for(let[n,r]of Re(e?.views).entries()){let a=(o,l)=>{if(!(!o||typeof o!="object")){if(o.type===ot&&o.plan_id===t){let s=Re(r?.sections).find(p=>p?.cards===l),d=Array.isArray(l)&&(l===r?.cards||s&&!s.strategy&&(!s.type||s.type==="grid"));i.push({index:n,card:o,parent:d&&lt(r)&&!e.strategy?l:null});return}for(let s of Object.values(o))a(s,o)}};a(r)}return i}async function ct(e,t){if(!Ni.test(t))return[];let n=(await Promise.all((await at(e)).filter(r=>r.mode==="storage").map(async r=>{try{let a=await Be(e,r);return st(a,t).filter(o=>o.card.show_draft!==!0).map(({index:o})=>({url:rt(r,a.views[o],o),title:r.title||r.url_path}))}catch{return[]}}))).flat();return n.length&&Te.set(e.connection||e,{planId:t,url:n[0].url}),n}function qi({planId:e,viewMode:t,theme:i}){if(!e||!Ni.test(e))throw Error("unpublished");return{type:ot,plan_id:e,show_draft:!1,theme:i==="night"?"night":"natural",view_mode:t==="top"?"top":"isometric"}}function Bo(e,t){let{action:i,planId:n,index:r}=t;if(!Array.isArray(e?.views)||e.strategy)throw Error("unsupported");let a=structuredClone(e),o=st(a,n),l=qi(t);if(i==="add"){if(o.length)throw Error("duplicate");r===0&&!a.views.length&&a.views.push({title:"Arvol",type:"sections"});let s=a.views[r],d=lt(s);if(!d||d==="panel"&&s.cards?.length)throw Error("unsupported");if(d==="sections"){l.grid_options={columns:"full",rows:"auto"};let p=Number.isInteger(s.max_columns)?Math.max(1,Math.min(3,s.max_columns)):3,c=s.sections??=[],h=c.find(u=>u?.type==="grid"&&Array.isArray(u.cards)&&!u.cards.length&&(u.column_span==null||u.column_span===p)&&Object.keys(u).every(f=>["cards","type","column_span"].includes(f)));h?h.cards.push(l):c.push({type:"grid",column_span:p,cards:[l]})}else(s.cards??=[]).push(l)}else{let s=o[0];if(o.length!==1||s.index!==r||!s.parent)throw Error("ambiguous");if(i==="remove")s.parent.splice(s.parent.indexOf(s.card),1);else if(i==="update")Object.assign(s.card,l);else throw Error("unsupported")}return a}async function Do(e,t,i,n,r=()=>!0){if(!e.user?.is_admin||t.mode!=="storage")throw Error("readonly");let a=Bo(i,n);if(!(await at(e)).some(l=>l.url_path===t.url_path&&l.id===t.id&&l.mode==="storage")||(n.action!=="remove"&&await zi(e,n.planId),!Oi(await Be(e,t),i)||!r()))throw Error("changed");if(await e.callWS({type:"lovelace/config/save",url_path:t.url_path,config:a}),!Oi(await Be(e,t),a))throw Error("unverified");return a}var Fo=`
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
}`;function Hi({host:e,planId:t,onChange:i}){let n=(w,E)=>e._tr(w,E),r=e._openModal(`
    <style>${Fo}</style>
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
    </div>`);if(!r)return;let a=w=>r.querySelector("#"+w),o=a("boardTarget"),l=a("planTarget"),s=a("viewIndex"),d=a("themeTarget"),p=a("viewTarget"),c=a("dashCard"),h=a("saveCard"),u=a("removeCard"),f=a("openDashboard"),m=a("dashMessage"),g=a("reloadDashboard"),v=a("dashYaml"),b=[o,l,s,d,p],I=Re(e._plans).filter(w=>w.hasPublished&&w.id!==t);l.add(new Option(e._plans?.find(w=>w.id===t)?.name||t,t));for(let w of I)l.add(new Option(w.publishedName||w.name||w.id,w.id));let x=[],y,T,$,A,q=0,H=()=>h.isConnected&&r.contains(h),fe=w=>({action:w,index:Number(s.value),planId:l.value,theme:d.value,viewMode:p.value});function Z(){for(let w of b)w.disabled=!0;h.disabled=!0,u.hidden=f.hidden=g.hidden=!0}function S(){let w=qi(fe());if(v.value=`type: ${ot}
plan_id: ${JSON.stringify(w.plan_id)}
show_draft: false
theme: ${w.theme}
view_mode: ${w.view_mode}`,c.replaceChildren(),!$)return;let E=document.createElement("ha-house-control");if(!E.setConfig){c.textContent=n("\u8BF7\u5237\u65B0\u9875\u9762\u4EE5\u52A0\u8F7D\u5361\u7247\u3002","Refresh to load the card.");return}let M=$;try{E.hass={language:e._hass.language,states:e._hass.states,callWS:async()=>M},E.setConfig(w),E.inert=!0,c.append(E)}catch{c.textContent=n("\u65E0\u6CD5\u9884\u89C8\uFF0C\u8BF7\u68C0\u67E5\u5361\u7247\u7248\u672C\u3002","Preview unavailable. Check the card version.")}}function C(){let w=st(T,l.value);A=w[0];let E=y?.mode==="storage"&&e._hass.user?.is_admin,M=Re(T?.views);s.replaceChildren(),M.forEach((O,j)=>{let we=new Option(O?.title||O?.path||n("\u89C6\u56FE ","View ")+(j+1),j),ee=lt(O);we.disabled=!ee||ee==="panel"&&O.cards?.length>0,s.add(we)}),!M.length&&Array.isArray(T?.views)&&s.add(new Option(n("\u65B0\u5EFA\u9996\u4E2A\u89C6\u56FE","Create first view"),"0")),s.selectedIndex=A?.index??[...s.options].findIndex(O=>!O.disabled),s.disabled=!!A||!E||s.selectedIndex<0,y&&(A||!E||!M.length)&&(f.hidden=!1,f.href=rt(y,M[A?.index??0],A?.index??0)),p.value=A?.card.view_mode==="top"?"top":"isometric",d.value=(A?.card.theme||$?.plan.theme)==="night"?"night":"natural",h.textContent=A?n("\u4FDD\u5B58\u66F4\u6539","Save changes"):n("\u6DFB\u52A0\u5361\u7247","Add card"),$?E?!Array.isArray(T?.views)||T.strategy||s.selectedIndex<0?m.textContent=n("\u6CA1\u6709\u53EF\u7F16\u8F91\u7684\u89C6\u56FE\u3002\u8BF7\u5148\u65B0\u5EFA\u89C6\u56FE\uFF0C\u6216\u6362\u4E00\u4E2A\u4EEA\u8868\u677F\u3002","Choose a dashboard with editable views, or create a view in HA."):A&&(w.length>1||!A.parent)?m.textContent=n("\u5361\u7247\u5D4C\u5728\u5176\u4ED6\u5361\u7247\u91CC\uFF0C\u6216\u540C\u4E00\u6237\u578B\u6709\u591A\u5F20\u5361\u7247\u3002\u8BF7\u5230\u4EEA\u8868\u677F\u91CC\u7F16\u8F91\u3002","Nested or multiple matches. Edit them in the dashboard."):(m.textContent=A?.card.show_draft===!0?n("\u8FD9\u5F20\u5361\u7247\u4F18\u5148\u663E\u793A\u8349\u7A3F\u3002\u4FDD\u5B58\u540E\u53EA\u663E\u793A\u5DF2\u53D1\u5E03\u7684\u7248\u672C\u3002","Saving switches this card from draft preview to published only."):A?n("\u8FD9\u4E2A\u4EEA\u8868\u677F\u5DF2\u6709\u8BE5\u6237\u578B\u7684\u5361\u7247\uFF0C\u53EF\u4EE5\u8C03\u6574\u89C6\u89D2\u548C\u5916\u89C2\u3002","Already added. Adjust its display settings."):n("\u4EE5\u540E\u6BCF\u6B21\u53D1\u5E03\u6237\u578B\uFF0C\u5361\u7247\u90FD\u4F1A\u81EA\u52A8\u66F4\u65B0\u3002","The card follows future publications."),h.disabled=!1,u.hidden=!A):m.textContent=n("\u65E0\u6CD5\u76F4\u63A5\u4FEE\u6539\u8FD9\u4E2A\u4EEA\u8868\u677F\u3002\u8BF7\u6362\u4E00\u4E2A\uFF0C\u6216\u624B\u52A8\u6DFB\u52A0\u5361\u7247\u3002","Select an editable storage dashboard or use manual setup."):m.textContent=n("\u8BF7\u5148\u53D1\u5E03\u6237\u578B\uFF0C\u518D\u6DFB\u52A0\u5361\u7247\u3002","Publish the plan before adding a card."),S()}async function X(w=!1){let E=++q;Z(),$=T=null,c.replaceChildren(),m.textContent=n("\u6B63\u5728\u8BFB\u53D6\u4EEA\u8868\u677F\u2026","Loading dashboards\u2026");let M=Te.get(e._hass.connection||e._hass);if(!o.options.length&&M?.planId!==t){if(await ct(e._hass,t).catch(()=>[]),!H()||E!==q)return;M=Te.get(e._hass.connection||e._hass)}let O=o.options.length?o.value:M?.planId===t?M.url.split("/")[1]:void 0;if(w){if(x=await at(e._hass).catch(()=>[]),!H()||E!==q)return;x.sort((V,tn)=>+(tn.mode==="storage")-+(V.mode==="storage")),o.replaceChildren(...x.map(V=>new Option(V.title||V.url_path,V.url_path||"")));let ee=x.find(V=>(V.url_path??"")===O||!V.url_path&&O==="lovelace");ee&&(o.value=ee.url_path||"")}y=x[o.selectedIndex];let[j,we]=await Promise.all([y?.mode==="storage"?Be(e._hass,y).catch(()=>null):null,zi(e._hass,l.value).catch(()=>null)]);if(!(!H()||E!==q)){T=j,$=we,$&&(l.selectedOptions[0].text=$.plan.name||l.value);for(let ee of b)ee.disabled=!1;g.hidden=!!(j&&$),C()}}async function oe(w){if(!H()||h.disabled)return;let E=fe(w),M=o.selectedOptions[0].text;if(!(w==="remove"&&!window.confirm(n(`\u4ECE\u300C${M}\u300D\u79FB\u9664\u8FD9\u5F20\u5361\u7247\uFF1F\u6237\u578B\u4F1A\u4FDD\u7559\u3002`,`Remove this card from ${M}? The plan will be kept.`)))){Z(),m.textContent=n("\u6B63\u5728\u4FDD\u5B58\u2026","Saving\u2026");try{await Do(e._hass,y,T,E,H)}catch(O){if(!H())return;g.hidden=!1,m.textContent=O.message==="changed"?n("\u4EEA\u8868\u677F\u5DF2\u5728\u522B\u5904\u66F4\u65B0\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\u540E\u518D\u7F16\u8F91\u3002","Dashboard changed. Reload before editing."):n("\u65E0\u6CD5\u786E\u8BA4\u662F\u5426\u5DF2\u4FDD\u5B58\u3002\u8BF7\u5148\u67E5\u770B\u4EEA\u8868\u677F\uFF0C\u518D\u91CD\u65B0\u8F7D\u5165\u3002","Could not confirm the save. Check the dashboard and reload.");return}H()&&(m.textContent=w==="remove"?n("\u5361\u7247\u5DF2\u79FB\u9664\uFF0C\u6237\u578B\u5DF2\u4FDD\u7559\u3002","Card removed. Plan kept."):n("\u5DF2\u4FDD\u5B58\u3002\u6253\u5F00\u4EEA\u8868\u677F\u5373\u53EF\u67E5\u770B\u3002","Saved. Open the dashboard to view it."),f.href=rt(y,T.views[E.index],E.index),f.hidden=g.hidden=!1,h.hidden=!0),Te.delete(e._hass.connection||e._hass),H()&&i?.()}}return o.onchange=l.onchange=()=>X(),d.onchange=p.onchange=S,u.onclick=()=>oe("remove"),h.onclick=()=>oe(A?"update":"add"),g.onclick=()=>{h.hidden=!1,X(!0)},a("copyCard").onclick=async()=>{let w=await e._copyText(v.value,v);m.textContent=w?n("\u5DF2\u590D\u5236\u5361\u7247\u914D\u7F6E","Configuration copied"):n("\u8BF7\u624B\u52A8\u590D\u5236\u914D\u7F6E\u3002","Copy the configuration manually.")},X(!0)}var ji=`.pg-wrap{max-width:1230px;margin:auto;padding:24px 4.5% 38px;color:#232624;font:15px/1.5 -apple-system,BlinkMacSystemFont,system-ui,sans-serif}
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
`;var re=e=>String(e??"").replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`);function Ui(e,t,i){let n=e._tr.bind(e),r=e._activePlanId,a=e._serverRevision,o=e._controller.plan,{valid:l,stats:s,warnings:d,errors:p}=e._controller.validation,{step:c,reviewed:h,skipped:u,count:f,linked:m}=It(e),g=s?.rooms??0,v=s?.openings??0,b=[`${o.metadata?.estimatedDimensions?n("\u7EA6 ","\u2248 "):""}${s?.totalAreaM2??"\u2013"} m\xB2`,n(`${g} \u4E2A\u7A7A\u95F4`,`${g} ${g===1?"space":"spaces"}`)];i&&b.push(n(`\u95E8\u7A97\u53CA\u6D1E\u53E3 ${v} \u5904`,`${v} ${v===1?"opening":"openings"}`));let I=b.map(S=>`<span>${re(S)}</span>`).join(" "),x=(S,C,X="")=>`<button type="button" class="${X}" data-step="${S}">${re(C)}</button>`,y=o.floors.length>1?`<select aria-label="${n("\u697C\u5C42","Floor")}">${o.floors.map(S=>`<option value="${re(S.id)}">${re(S.name||S.id)}</option>`).join("")}</select>`:"",T=re(o.name||r);t.innerHTML=`<style>${ji}</style><div class="pg-wrap">
    <div class="pg-line pg-header"><b>Arvol Studio</b>${i?x("guide",n("\u2039 \u914D\u7F6E\u8FDB\u5EA6","\u2039 Setup")):x("library",n("\u2039 \u6211\u7684\u6237\u578B","\u2039 My plans"))}</div>
    <div class="pg-layout ${i?"pg-review":""}"><div class="pg-scene">
      <div class="pg-line">${i?`<div class="pg-tabs">${x("iso","3D")}${x("top",n("\u4FEF\u89C6","Top"))}</div><div class="pg-tabs">${x("natural",n("\u81EA\u7136","Natural"))}${x("white",n("\u767D\u6A21","White model"))}</div>`:x("control",n("\u6253\u5F00 3D","Open 3D"),"pg-pill")}</div>
      <div class="pg-canvas"><canvas aria-label="${n("3D \u6237\u578B","3D floor plan")}"></canvas></div>
      <div class="pg-line">${y||(i?`<small>${n("\u62D6\u52A8\u65CB\u8F6C\uFF0C\u53CC\u6307\u7F29\u653E","Drag to rotate. Pinch to zoom.")}</small>`:"")}
      ${i?`<div>${x("out","\u2212")}${x("in","+")}${x("reset",n("\u91CD\u7F6E","Reset"))}</div>`:""}</div>
      ${i?"":`<div class="pg-line pg-caption"><div><h2>${T}</h2><small class="hc-facts">${I}</small></div>${x("edit",n("\u7F16\u8F91","Edit"),"pg-pill")}</div>`}
    </div>
    ${i?`<div class="pg-summary"><small>${T}</small><h1>${n("\u548C\u539F\u56FE\u4E00\u81F4\u5417\uFF1F","Does the layout match?")}</h1>
      <p class="hc-facts">${I}</p>
      <h3>${n("\u5148\u770B\u5E73\u9762\u5E03\u5C40","Check the layout")}</h3><p>${n("\u5207\u5230\u4FEF\u89C6\u56FE\uFF0C\u6838\u5BF9\u623F\u95F4\u5E03\u5C40\u3001\u95E8\u7A97\u4F4D\u7F6E\u548C\u671D\u5411\u3002\u4E5F\u53EF\u4EE5\u5728\u7F16\u8F91\u5668\u91CC\u53E0\u52A0\u539F\u56FE\u3002","Check rooms, openings and orientation from above. Overlay a drawing in Edit.")}</p>
      <h3>${n("\u518D\u770B\u6BD4\u4F8B","Check proportions")}</h3><p>${n("\u8F6C\u52A8\u6A21\u578B\uFF0C\u770B\u770B\u9694\u5899\u7684\u4F4D\u7F6E\u548C\u5BB6\u5177\u4E4B\u95F4\u7684\u8DDD\u79BB\u662F\u5426\u5408\u9002\u3002\u767D\u6A21\u53EA\u7528\u4E8E\u9884\u89C8\u3002","Rotate to inspect partitions and clearances. White model only affects this preview.")}</p>
      ${p.length||d.length?`<details><summary>${p.length} ${n("\u9879\u9519\u8BEF\uFF0C",p.length===1?"error, ":"errors, ")}${d.length} ${n("\u9879\u63D0\u9192",d.length===1?"warning":"warnings")}</summary>
      ${[...p,...d].map(S=>`<p>${re(S.message)}</p>`).join("")}</details>`:""}
      <div class="pg-actions">${x("edit",n("\u7F16\u8F91\u6237\u578B","Edit"))}${l?x("confirm",n("\u6838\u5BF9\u5B8C\u6210","Finish review"),"pg-primary"):""}</div></div>`:'<div class="pg-steps"></div>'}
    </div></div>`;let $=S=>t.querySelector(S),A,q=!1,H=()=>!q&&e._controller.plan===o&&e._serverRevision===a&&e._activePlanId===r;function fe(S=[]){let C=c===5&&S.length>0,X=[[n("\u521B\u5EFA\u6237\u578B","Create a plan"),n("\u5DF2\u4FDD\u5B58\u5230 Home Assistant","Saved to Home Assistant")],[n("\u6838\u5BF9\u6A21\u578B","Review model"),h?n("\u5DF2\u6838\u5BF9","Reviewed"):n("\u5BF9\u7167\u5E73\u9762\u56FE\u68C0\u67E5\u5E03\u5C40\u3001\u95E8\u7A97\u548C\u5BB6\u5177","Compare layout, openings and furniture"),x("review",h?n("\u91CD\u65B0\u67E5\u770B","Review"):n("\u5F00\u59CB\u6838\u5BF9","Start review"),h?"pg-link":"pg-primary")],[n("\u914D\u7F6E\u706F\u5149\uFF08\u53EF\u9009\uFF09","Connect lights (optional)"),u?n("\u5DF2\u8DF3\u8FC7","Skipped"):m?n(`\u5DF2\u7ED1\u5B9A ${m}/${f} \u4E2A\u706F\u4F4D`,`${m} of ${f} linked`):n(`${f} \u4E2A\u706F\u4F4D\uFF0C\u53EF\u7A0D\u540E\u914D\u7F6E`,`${f} ${f===1?"light":"lights"} in this plan`),f&&c>=3?x("lights",c===3?n("\u7ED1\u5B9A\u706F\u5149","Link lights"):n("\u8C03\u6574","Edit"),c===3?"pg-primary":"pg-link")+(c===3?x("skip",n("\u7A0D\u540E\u518D\u8BF4","Skip for now")):""):""],[n("\u53D1\u5E03\u6237\u578B","Publish plan"),e._hasDraft?n("\u4F7F\u7528\u8FD9\u4E2A\u6237\u578B\u7684\u5361\u7247\u4E5F\u4F1A\u66F4\u65B0","Updates cards using this plan"):n("\u5DF2\u53D1\u5E03","Published"),c===4?x("publish",n("\u53D1\u5E03\u6237\u578B","Publish"),"pg-primary"):""],[n("\u6DFB\u52A0\u5230\u4EEA\u8868\u677F","Add to dashboard"),S.length?e._hasDraft?n("\u5361\u7247\u4ECD\u663E\u793A\u4E0A\u6B21\u53D1\u5E03\u7684\u7248\u672C","Cards still show the last publication"):S.map(oe=>oe.title).join(n("\u3001",", ")):c===5?n("\u9009\u62E9\u4EEA\u8868\u677F\uFF0C\u9884\u89C8\u5E76\u4FDD\u5B58\u5361\u7247","Choose a dashboard and preview the card"):n("\u53D1\u5E03\u540E\u5373\u53EF\u6DFB\u52A0","Available after publishing"),c===5||S.length?x("dashboard",S.length?n("\u7BA1\u7406\u5361\u7247","Manage cards"):n("\u6DFB\u52A0\u5230\u4EEA\u8868\u677F","Add to dashboard"),c===5?"pg-primary":"pg-link"):""]];$(".pg-steps").innerHTML=`<div class="pg-line"><h1>${n("\u914D\u7F6E\u8FDB\u5EA6","Setup")}</h1><small>${C?n("\u914D\u7F6E\u5DF2\u5B8C\u6210","Complete"):n(`\u7B2C ${c} \u6B65\uFF0C\u5171 5 \u6B65`,`Step ${c} of 5`)}</small></div>
      <ol>${X.map(([oe,w,E],M)=>{let O=M+1<c||C,j=M+1===c;return`<li class="${O?"pg-done":j?"pg-now":""}" ${j&&!C?'aria-current="step"':""}>
          <span>${M===2&&u?"\u2013":O?"\u2713":M+1}</span><div><h3>${oe}</h3><p>${re(w)}</p>${j&&E?`<div class="pg-actions">${E}</div>`:""}</div>${!j&&E?E:""}</li>`}).join("")}</ol>`}i||(fe(),e._hasPublished&&ct(e._hass,r).then(S=>{H()&&fe(S)}).catch(()=>{}));try{A=ae($("canvas"),o,{theme:"natural",viewMode:"isometric",onProject(){}}),$("select")&&($("select").onchange=S=>A.setFloor(S.target.value))}catch{$(".pg-canvas").textContent=n("\u65E0\u6CD5\u663E\u793A\u6A21\u578B\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u662F\u5426\u652F\u6301 WebGL 2\uFF0C\u6216\u5728\u7F16\u8F91\u5668\u4E2D\u68C0\u67E5\u6237\u578B\u3002","WebGL 2 unavailable. Check the model in Edit."),t.querySelectorAll(".pg-scene button:not(.pg-pill),[data-step=confirm]").forEach(S=>S.disabled=!0)}let Z=(S,C)=>{i&&($(`[data-step=${S}]`).setAttribute("aria-pressed","true"),$(`[data-step=${C}]`).setAttribute("aria-pressed","false"))};return Z("iso","top"),Z("natural","white"),t.onclick=S=>{let C=S.target.closest("[data-step]")?.dataset.step;if(C){if(!H()){e._flow("guide",r);return}if(C==="confirm"||C==="skip"){if(!l||e._pendingDraft||e._loadError)return;$t(e,C==="skip"),e._flow("guide",r)}else C==="white"||C==="natural"?(A.setTheme(C==="white"?"architectural":"natural"),Z(C,C==="white"?"natural":"white")):C==="top"||C==="iso"?(A.setViewMode(C==="top"?"top":"isometric"),Z(C,C==="top"?"iso":"top")):C==="out"||C==="in"?A.zoomBy(C==="in"?1.25:.8):C==="reset"?A.resetView():e._flow(C,r)}},()=>{q=!0,t.onclick=null,A&&(A.dispose(),$("canvas")?.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext())}}function Yi(e,t,i){return Math.max(0,t)+(e>0&&Math.abs(i-e)<=2?e:0)}function No(e,t,i,n){let r=Math.max(0,e);return n&&(!i||i>=t-1)?`calc(100dvh - ${r}px)`:Math.max(0,(i||t)-r)+"px"}function Wi(e,t,i){let n=window.visualViewport,r=window.CSS?.supports("height","100dvh"),a=t.querySelector("#haMenuBtn"),o=t.querySelector(".rail-probe"),l,s,d,p=()=>{l=0;let g=e.getBoundingClientRect(),v=document.documentElement.clientWidth;if(!v||!g.width||n&&Math.abs(n.scale-1)>.01)return;let b=window.screen.width-v,I=o.offsetHeight,x=o.offsetWidth;t.classList.toggle("has-rail",!!(I||x)),t.style.setProperty("--hc-left",Yi(I,g.left,b)+"px"),t.style.setProperty("--hc-right",Yi(x,v-g.right,b)+"px"),(n?.height||window.innerHeight)>g.top&&e.style.setProperty("--hc-height",No(g.top,window.innerHeight,n?.height,r)),a.hidden=!e.narrow&&g.left>=44&&Math.abs(g.left-I)>2},c=()=>{l||(l=requestAnimationFrame(p))},h=()=>{c(),clearTimeout(s),clearTimeout(d),s=setTimeout(u,150),d=setTimeout(()=>{u(),i()},750)};function u(){l&&cancelAnimationFrame(l),p()}let f=new ResizeObserver(h);for(let g of[e,t,o])f.observe(g);let m=[[window,"resize"],[window,"orientationchange"],[window,"pageshow"],[document,"visibilitychange"],[n,"resize"],[n,"scroll"]];for(let[g,v]of m)g?.addEventListener(v,h);return p(),h(),{settle:h,dispose(){f.disconnect();for(let[g,v]of m)g?.removeEventListener(v,h);cancelAnimationFrame(l),clearTimeout(s),clearTimeout(d)}}}var Vi=`/* Minimalist Scandinavian architectural studio styling (Natural / Architectural / Night) */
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
`;var Gi=50,ye=class{constructor(t,{onChange:i=()=>{}}={}){this.plan=structuredClone(t),this.undoStack=[],this.redoStack=[],this.selected=null,this.onChange=i,this.validation=te(this.plan)}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}setPlan(t,{resetHistory:i=!0,keepCamera:n=!1}={}){this.plan=structuredClone(t),i&&(this.undoStack=[],this.redoStack=[]),this.selected=null,this.validation=te(this.plan),this._emit("load",n)}select(t){this.selected=t?{kind:t.kind,id:t.id}:null,this._emit("select")}dispatch(t){let i=Array.isArray(t)?t:[t],n=mt(this.plan,i,{strictValidation:!1});return n.ok&&(this.undoStack.push(structuredClone(this.plan)),this.undoStack.length>Gi&&this.undoStack.shift(),this.redoStack=[],this.plan=n.plan,this.validation=n.validation,this._emit("mutate")),n}renameRoom(t,i){return this.dispatch({op:"update_room",roomId:t,name:i})}setRoomMaterial(t,i){return this.dispatch({op:"set_floor_material",roomId:t,material:i})}setAllFloorMaterial(t){return this.dispatch({op:"set_floor_material",material:t})}moveFurniture(t,i){return this.dispatch({op:"move_furniture",furnitureId:t,position:i})}resizeFurniture(t,i){return this.dispatch({op:"resize_furniture",furnitureId:t,dimensions:i})}rotateFurniture(t,{rotation:i,delta:n}){return this.dispatch({op:"rotate_furniture",furnitureId:t,...i!=null?{rotation:i}:{delta:n}})}deleteSelected(){return this.selected?this.dispatch({op:"remove_object",objectId:this.selected.id}):{ok:!1,error:{code:"NO_SELECTION",message:"Nothing selected."}}}calibrateScale({wallId:t,realLengthMeters:i,factor:n}){return this.dispatch({op:"calibrate_scale",wallId:t,realLengthMeters:i,factor:n})}repair(){let t=structuredClone(this.plan),i=ft(this.plan);return i.repairCount>0&&(this.undoStack.push(t),this.undoStack.length>Gi&&this.undoStack.shift(),this.redoStack=[],this.plan=i.plan,this.validation=i.validation,this._emit("mutate")),i}undo(){return this.undoStack.length?(this.redoStack.push(structuredClone(this.plan)),this.plan=this.undoStack.pop(),this.validation=te(this.plan),this._emit("undo"),!0):!1}redo(){return this.redoStack.length?(this.undoStack.push(structuredClone(this.plan)),this.plan=this.redoStack.pop(),this.validation=te(this.plan),this._emit("redo"),!0):!1}findSelectedObject(){if(!this.selected)return null;for(let t of this.plan.floors||[])if(this.selected.kind==="room"){let i=(t.rooms||[]).find(n=>n.id===this.selected.id);if(i)return{kind:"room",floorId:t.id,object:i}}else if(this.selected.kind==="furniture"){let i=(t.furniture||[]).find(n=>n.id===this.selected.id);if(i)return{kind:"furniture",floorId:t.id,object:i}}return null}_emit(t,i=!1){this.selected&&!this.findSelectedObject()&&(this.selected=null),this.onChange({reason:t,keepCamera:i,plan:this.plan,selected:this.selected,validation:this.validation,canUndo:this.canUndo,canRedo:this.canRedo})}};function Qi(e,t,i){let n={};for(let p of["fx","fz","fw","fd","fh","frot"]){let c=i.querySelector("#"+p),h=c.valueAsNumber;if(!Number.isFinite(h)||["fw","fd","fh"].includes(p)&&h<=0){c.focus(),c.setCustomValidity("\u8BF7\u8F93\u5165\u6709\u6548\u6570\u503C\uFF0C\u5C3A\u5BF8\u987B\u5927\u4E8E 0 / Enter a number and use positive dimensions."),c.reportValidity(),c.setCustomValidity("");return}n[p]=h}let{fx:r,fz:a,fw:o,fd:l,fh:s,frot:d}=n;return e.dispatch([{op:"move_furniture",furnitureId:t,position:[r,a]},{op:"resize_furniture",furnitureId:t,dimensions:{width:o,depth:l,height:s}},{op:"rotate_furniture",furnitureId:t,rotation:d}])}var J="template:"+Ae,Ki=[{id:Ae,zh:"\u5357\u7A97\uFF0872 m\xB2\uFF09",en:"Southlight (72 m\xB2)",create:G}];function Ji(e,t){if(e!==Ae)throw Error("Unknown sample: "+e);return G(t)}var Zi=`\u8BF7\u7528 Home Assistant \u4E2D\u7684 Arvol \u5DE5\u5177\uFF08house_control__*\uFF09\uFF0C\u6839\u636E\u6211\u4E0A\u4F20\u7684\u5E73\u9762\u56FE\u521B\u5EFA 3D \u6237\u578B\u8349\u7A3F\u3002

1. \u5148\u8C03\u7528 house_control__get_guide \u4E86\u89E3\u5750\u6807\u89C4\u5219\u548C\u53EF\u7528\u5BB6\u5177\uFF0C\u8BFB\u53D6 Home Assistant \u4E2D\u5DF2\u6709\u7684\u697C\u5C42\u3001\u533A\u57DF\u548C\u706F\u5177\u3002
2. \u786E\u8BA4\u671D\u5411\u548C\u6BD4\u4F8B\u5C3A\u3002\u5982\u679C\u56FE\u4E0A\u6CA1\u6709\u6807\u6CE8\u5C3A\u5BF8\uFF0C\u8BF7\u6309\u539F\u56FE\u6BD4\u4F8B\u4F30\u7B97\uFF0C\u5E76\u5C06 metadata.estimatedDimensions \u8BBE\u4E3A true\u3002\u4E0D\u8981\u628A\u4F30\u7B97\u503C\u5F53\u4F5C\u5B9E\u6D4B\u503C\u3002
3. \u8C03\u7528 house_control__create_plan \u521B\u5EFA\u8349\u7A3F\uFF0C\u7136\u540E\u7528 house_control__apply_operations \u6279\u91CF\u6DFB\u52A0\u623F\u95F4\u3001\u72EC\u7ACB\u9694\u65AD\u3001\u95E8\u7A97\u548C\u4E3B\u8981\u5BB6\u5177\u3002\u7528\u591A\u8FB9\u5F62\u8868\u793A\u623F\u95F4\uFF0C\u76F8\u90BB\u623F\u95F4\u7684\u516C\u5171\u8FB9\u754C\u5750\u6807\u5FC5\u987B\u4E00\u81F4\u3002\u6309\u56FE\u7EB8\u533A\u5206\u666E\u901A\u95E8\u3001\u63A8\u62C9\u95E8\u3001\u9633\u53F0\u843D\u5730\u63A8\u62C9\u95E8\u3001\u666E\u901A\u7A97\u3001\u843D\u5730\u7A97\u548C\u98D8\u7A97\u3002\u5BB6\u5177\u5C3D\u91CF\u7B80\u6D01\uFF0C\u4E0D\u8981\u6DFB\u52A0\u56FE\u4E0A\u6CA1\u6709\u7684\u623F\u95F4\u6216\u6742\u7269\u3002
4. \u8C03\u7528 house_control__validate_plan \u68C0\u67E5\u6237\u578B\u3002\u5FC5\u8981\u65F6\u7528 house_control__repair_plan \u4FEE\u590D\uFF0C\u518D\u6B21\u68C0\u67E5\uFF0C\u76F4\u5230\u6CA1\u6709\u9519\u8BEF\u3002
5. \u8C03\u7528 house_control__get_top_view \u4E0E\u539F\u56FE\u6838\u5BF9\uFF0C\u518D\u8C03\u7528 house_control__get_isometric_view \u68C0\u67E5\u4E09\u7EF4\u6BD4\u4F8B\u3002
6. \u5217\u51FA\u5404\u4E2A\u623F\u95F4\u7684\u9762\u79EF\u548C\u9700\u8981\u6211\u786E\u8BA4\u7684\u5730\u65B9\u3002\u6211\u4F1A\u5728 Arvol \u5DE5\u4F5C\u53F0\u67E5\u770B\u8349\u7A3F\u3002\u7B49\u6211\u786E\u8BA4\u540E\uFF0C\u518D\u8C03\u7528 house_control__publish_plan(confirm=true) \u53D1\u5E03\u3002`,Xi=`Analyze my uploaded residential floor plan image and build a 3D floor plan draft using Home Assistant's Arvol tools (house_control__*):

1. Call house_control__get_guide first to read the coordinate rules, furniture catalog, and my Home Assistant's real floors, areas, and entities.
2. Determine orientation and scale (if no dimension labels exist, preserve visual proportions, set metadata.estimatedDimensions = true, and ask me for one known wall length afterward to run calibrate_scale).
3. Call house_control__create_plan, then batch rooms (adjacent rooms share exact boundary coordinates), openings, and essential minimalist furniture via house_control__apply_operations (no invented clutter).
4. Call house_control__validate_plan (and house_control__repair_plan if needed) until there are 0 errors.
5. Call house_control__get_top_view and house_control__get_isometric_view to verify layout and proportions.
6. Summarize room areas and uncertain items. I will inspect the live 3D draft in Home Assistant's Arvol panel and confirm before you call house_control__publish_plan(confirm=true).`,qo=`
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

`;function k(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function en(e,t){let i=new Blob([t],{type:"text/plain;charset=utf-8"}),n=document.createElement("a");n.href=URL.createObjectURL(i),n.download=e,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3)}var dt=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._hass=null,this._route=null,this._unsubEvent=null,this._scene=null,this._controller=null,this._plans=[],this._activePlanId=null,this._publishedControl=!1,this._planSource="template",this._hasDraft=!1,this._hasPublished=!1,this._bindings={},this._bindingsPending=null,this._areaBindings={},this._suggestions=null,this._haContext={floors:[],areas:[],entities:[]},this._revisions=[],this._mode="control",this._tab="edit",this._theme="natural",this._viewMode="isometric",this._lowQuality=!1,this._focusedRoomId=null,this._lightPlan=null,this._lightStore=null,this._lights=null,this._underlayUrl=null,this._underlayOpacity=.35,this._underlayScale=1,this._saveTimer=null,this._pendingDraft=null,this._saving=null,this._serverRevision=0,this._loadSeq=0,this._listSeq=0,this._selectedPlan=J,this._saveError=!1,this._loadError=!1,this._failedTarget=null,this._subscriptionError=!1,this._formDirty=!1,this._remoteChanged=!1,this._online=!0,this._saveOnLeave=()=>{this._flushDraft()},this._toastTimer=null,this._initialized=!1,this._urlLocationHandler=null}set hass(t){let i=!this._hass,n=this._online,r=this._hass?.connection!==t?.connection;this._online=St(t),this._hass=t,i&&this.isConnected?this._boot():this._initialized&&((r||n!==this._online)&&(this._loadSeq++,this._listSeq++,this._startupRequest=null,this._loadingSeq=null,this._unsubscribeEvents(),this._invalidateBindings(),this._updateSyncNotice(),this._online&&this._retrySync({automatic:!0})),this._lights?.sync())}_invalidateBindings(){this._activePlanId&&(this._bindingsPending={},this._board?.cancelAdjustment(),this._refreshControls())}_updateSyncNotice(){let t=this.shadowRoot.getElementById("syncNotice");if(!t)return;let i=this.shadowRoot.getElementById("startupStatus");i&&(i.textContent=this._online?this._loadError?this._tr("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u6237\u578B","Unable to load plans"):this._tr("\u6B63\u5728\u8BFB\u53D6\u6237\u578B\u2026","Loading plans\u2026"):this._tr("\u7B49\u5F85 Home Assistant \u8FDE\u63A5\u2026","Waiting for Home Assistant\u2026"));let n=!!this._pendingDraft,r=!this._online,a=n&&this._saveError,o=this._remoteChanged&&this._formDirty;t.hidden=!r&&!a&&!this._loadError&&!this._subscriptionError&&!o&&!this._bindingsPending;let l=this.shadowRoot.getElementById("livePill");if(l&&(l.hidden=this._mode!=="edit"||!this._unsubEvent||!t.hidden||n),t.hidden)return;t.querySelector("span").textContent=r?n?this._tr("\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF0C\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58","Offline with unsaved changes"):this._tr("\u5DF2\u65AD\u7EBF","Offline"):a?this._tr("\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58","Unsaved changes"):o?this._tr("\u6237\u578B\u5DF2\u5728\u522B\u5904\u66F4\u65B0\uFF0C\u8FD9\u91CC\u7684\u4FEE\u6539\u8FD8\u6CA1\u5E94\u7528","Plan updated elsewhere. Local edits are still pending."):this._bindingsPending&&!this._loadError?this._tr("\u706F\u4F4D\u5F85\u540C\u6B65","Light bindings pending"):this._tr("\u540C\u6B65\u5931\u8D25","Sync failed");let s=t.querySelector("button");s.disabled=r,s.textContent=o?this._tr("\u67E5\u770B\u66F4\u65B0","Review"):this._tr("\u91CD\u8BD5","Retry"),s.onclick=()=>this._retrySync()}async _retrySync({automatic:t=!1}={}){if(!this._online||this._committing||this._loadingSeq)return;let i=this._controller,n=this._pendingDraft;if(this._screenName==="startup")return this._startStudio();if(this._formDirty&&!n&&this._activePlanId&&!t){this._openConfirmModal({title:this._tr("\u91CD\u65B0\u8F7D\u5165\u6237\u578B","Reload plan"),message:this._tr("\u91CD\u65B0\u8F7D\u5165\u540E\uFF0C\u5C1A\u672A\u5E94\u7528\u7684\u4FEE\u6539\u4F1A\u4E22\u5931\u3002","Reloading discards unapplied form changes."),confirmLabel:this._tr("\u653E\u5F03\u8F93\u5165\u5E76\u8F7D\u5165","Discard input and reload"),danger:!0,onConfirm:()=>this._loadHAPlan(this._activePlanId)});return}if(!await this._flushDraft()||i!==this._controller||!this.isConnected||(this._unsubEvent||await this._subscribeEvents(),!this.isConnected||i!==this._controller||this._pendingDraft))return;let r=this._loadSeq,a=this._screenName==="home"&&!this._plans.length;if(!(!await this._refreshPlanList()||r!==this._loadSeq||this._pendingDraft)){if(a&&this._screenName==="home"&&this._plans.length&&!this._creating){await this._openInitialPlan(),this._updateSyncNotice();return}if(!n&&this._failedTarget&&!this._formDirty&&this._plans.some(o=>o.id===this._failedTarget)){let o=this._failedTarget===this._activePlanId;await this._loadHAPlan(this._failedTarget,{keepCamera:o,bindingsOnly:o,publishedOnly:o&&this._publishedControl})}else if((!n||this._bindingsPending)&&this._activePlanId){let o=this._plans.find(l=>l.id===this._activePlanId);if(o)await this._loadHAPlan(o.id,{keepCamera:!0,bindingsOnly:!0,background:!0});else if(await this._loadHAPlan(J,{background:!0})){this._setMode("control"),this._screen(this._plans.length?"library":"home");return}}if(this._screenName){let o=this._activePlanId&&["review","guide"].includes(this._screenName),l=this._screenName==="home"||!this._plans.length;this._screen(o?"guide":l?"home":"library")}this._updateSyncNotice()}}get narrow(){return this._narrow}set narrow(t){this._narrow=t,this._viewportWatch?.settle()}set route(t){this._route=t,this._initialized&&this._applyUrlIntent()}connectedCallback(){this._hass&&!this._initialized&&this._boot()}disconnectedCallback(){this._startupRequest=null,this._disposeFlow?.(),this._disposeFlow=null,this._screenName=null,this._flowSeq=(this._flowSeq||0)+1,this._importRequest=null,this._loadSeq++,this._loadingSeq=null,this._listSeq++,window.removeEventListener("pagehide",this._saveOnLeave),this._saveOnLeave(),this._chipObserver?.disconnect(),this._viewportWatch?.dispose(),this._viewportWatch=null,this._unsubscribeEvents(),clearTimeout(this._toastTimer),this._clearUnderlay(),this._modalEscHandler&&(window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=null),this._urlLocationHandler&&(window.removeEventListener("location-changed",this._urlLocationHandler),window.removeEventListener("popstate",this._urlLocationHandler),this._urlLocationHandler=null),this._disposeLights(),this._board?.destroy(),this._board=null,this._scene?.dispose(),this._scene=null,this._initialized=!1}_zh(){return/^zh/i.test(this._hass?.language||navigator.language)}_tr(t,i){return this._zh()?t:i}_isAdmin(){return this._hass?.user?!!this._hass.user.is_admin:!0}_readUrlIntent(){try{let t=new URLSearchParams(window.location.search||"");return{planId:t.get("plan_id")||null,mode:["edit","control","guide"].includes(t.get("mode"))?t.get("mode"):null}}catch{return{planId:null,mode:null}}}async _applyUrlIntent(){if(this._screenName==="startup")return;let{planId:t,mode:i}=this._readUrlIntent();if(!t||!this._plans.some(r=>r.id===t))return;let n=this._publishedControl&&(i==="edit"||i==="guide");(t!==this._activePlanId||n)&&!await this._loadHAPlan(t)||(this._screen(null),i==="guide"&&this._isAdmin()?await this._flow("guide",t):i==="edit"&&this._isAdmin()?this._setMode("edit"):i==="control"&&this._setMode("control"))}_toast(t){let i=this.shadowRoot.getElementById("toast");i&&(i.textContent=t,i.hidden=!1,this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{i.hidden=!0},2600))}async _boot(){this._initialized=!0,this._pendingDraft||(this._viewMode="isometric");let t=this._readUrlIntent();this._mode=t.mode==="edit"&&this._isAdmin()?"edit":"control";let i=this.shadowRoot;i.innerHTML=`<style>${Vi}
${qo}</style>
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
    </div>`,this._pendingDraft||this._screen("startup"),this._controller=new ye(this._pendingDraft?.plan||G(this._zh()),{onChange:({reason:o,plan:l,selected:s,keepCamera:d})=>{o!=="select"&&(this._scene?.setPlan(l,{keepCamera:o!=="load"||d}),this._rebuildLightState()),this._scene&&this._scene.setSelected(this._mode==="edit"?s:null),(o==="mutate"||o==="undo"||o==="redo")&&this._scheduleAutoSaveDraft(),this._renderSidebar(),this._renderRoomChips(),this._updateTopbarState()}});let n=i.getElementById("stage"),r=i.getElementById("panelRoot");r.dataset.theme=this._theme;let a="house-control:safe-canvas";try{r.classList.toggle("safe-canvas",localStorage.getItem(a)==="true")}catch{}this._board=yt(i.getElementById("controlHost"),{chinese:this._zh(),canvas:n,onMenu:()=>i.getElementById("haMenuBtn").click(),onPlan:o=>this._loadHAPlan(o),onLibrary:()=>this._flow("library"),onGuide:()=>this._flow("guide"),onTemplate:()=>this._flow("template"),onEdit:()=>this._flow("edit"),onTheme:o=>this._setTheme(o),onView:o=>this._setView(o),onRoom:o=>this._focusRoom(o),onSend:(o,l)=>this._toggleLight(o,l),onFloor:o=>{this._focusedRoomId=null,this._scene?.setFloor(o),this._controller.select(null),this._refreshControls()},onZoom:o=>this._scene?.zoomBy(o),onReset:()=>i.getElementById("resetCamBtn").click(),onRail:()=>{let o=r.classList.toggle("safe-canvas");try{localStorage.setItem(a,String(o))}catch{}this._refreshControls(),this._viewportWatch?.settle()}}),this._placeCanvas();try{this._scene=ae(n,this._controller.plan,{theme:this._theme,viewMode:this._viewMode,lowQuality:this._lowQuality,editable:this._mode==="edit",onPick:o=>{if(this._mode==="control"){o?.kind==="room"?this._focusRoom(o.id):o||this._focusRoom(null);return}o?.kind==="room"||o?.kind==="furniture"?this._controller.select({kind:o.kind,id:o.id}):this._controller.select(null)},onProject:(o,l)=>this._board?.project(o,l),onLightToggle:o=>this._pickLight(o),onMoveFurniture:({id:o,position:l})=>{this._mode==="edit"&&this._controller.moveFurniture(o,l)}})}catch(o){console.warn("Arvol Studio WebGL unavailable:",o),i.getElementById("webglFallback").hidden=!1,this._board.setUnavailable(!0)}if(this._viewportWatch=Wi(this,r,()=>this._scene?.resize()),this._wireTopbar(),i.getElementById("tabBody").addEventListener("input",o=>{o.target.matches("input:not([type=file]),select,textarea")&&(this._formDirty=!0)}),this._updateTopbarState(),this._urlLocationHandler=()=>this._applyUrlIntent(),window.addEventListener("location-changed",this._urlLocationHandler),window.addEventListener("popstate",this._urlLocationHandler),window.addEventListener("pagehide",this._saveOnLeave),this._chipObserver=new ResizeObserver(()=>this._revealActiveRoom()),this._chipObserver.observe(i.getElementById("roomChips")),this._pendingDraft){this._renderRoomChips(),this._renderSidebar();let o=this._controller,l=this._activePlanId;await this._refreshPlanList()&&this.isConnected&&o===this._controller&&l&&await this._loadHAPlan(l),this.isConnected&&o===this._controller&&await this._subscribeEvents();return}await this._startStudio()}async _startStudio(){let t=this._startupRequest={},i=()=>this.isConnected&&this._online&&this._startupRequest===t;try{if(!i())return;for(await this._subscribeEvents();i();){if(t.changed=!1,!await this._refreshPlanList({confirmEmpty:!0})||!i())return;if(!t.changed&&(await this._openInitialPlan(t),!t.changed))break}}finally{this._startupRequest===t&&(this._startupRequest=null,this._updateSyncNotice())}}async _openInitialPlan(t){let{planId:i,mode:n}=this._readUrlIntent(),r=this._plans.filter(p=>p.hasPublished),a=ue(this),o=i?this._plans.find(p=>p.id===i):this._plans.find(p=>p.id===a)||(r.length===1?r[0]:null);if(!o){this._setMode("control"),this._screen(this._plans.length?"library":"home"),i&&this._toast(this._tr("\u672A\u627E\u5230\u6307\u5B9A\u6237\u578B","Requested plan not found"));return}let l=n==="edit"&&this._isAdmin(),s=n==="guide"&&this._isAdmin(),d=!l&&!s&&!!o.hasPublished;await this._loadHAPlan(o.id,{publishedOnly:d})&&(t&&(t!==this._startupRequest||t.changed)||(this._setMode(l?"edit":"control"),this._screen(s?"guide":null)))}_placeCanvas(){if(!this._board)return;let t=this.shadowRoot,i=this._board.canvas,n=t.getElementById("controlHost");this._mode==="edit"?n.after(i):n.querySelector(".hc-render").prepend(i)}_setMode(t){let i=t==="edit"&&this._isAdmin()?"edit":"control";if(i==="control"&&this._theme==="architectural"&&this._setTheme("natural"),this._mode===i&&this.shadowRoot.getElementById("appShell")?.classList.contains(`mode-${i}`)){this._updateTopbarState();return}this._mode=i;let n=this.shadowRoot.getElementById("appShell");n&&(n.classList.toggle("mode-control",i==="control"),n.classList.toggle("mode-edit",i==="edit")),this._placeCanvas(),this._scene?.setEditable(i==="edit"),i==="control"?(this._flushDraft(),this._controller?.select(null),this._scene?.setSelected(null),this._scene?.focusRoom(this._focusedRoomId)):this._renderSidebar(),this._updateTopbarState(),this._renderRoomChips(),requestAnimationFrame(()=>this._scene?.resize())}_updateTopbarState(){let t=this.shadowRoot;if(!t)return;this._refreshControls();let i=this._mode==="edit",n=this._isAdmin(),r=!!(this._activePlanId&&(this._hasDraft||this._pendingDraft)),a=t.getElementById("brandMode");a&&(a.textContent=i?this._tr("\u7F16\u8F91\u4E2D","Editing"):"");let o=t.getElementById("draftIndicator");o&&(o.hidden=i||!r||!n);let l=t.getElementById("newPlanBtn");l&&(l.hidden=!i);let s=t.getElementById("lowQBtn");s&&(s.hidden=!i);let d=t.getElementById("copyPromptBtn");d&&(d.hidden=!i),this._updateSyncNotice();let p=t.getElementById("enterEditBtn");p&&(p.hidden=i||!n);let c=t.getElementById("donePublishBtn");c&&(c.hidden=!(i&&r));let h=t.getElementById("exitEditBtn");h&&(h.hidden=!i,h.textContent=r?this._tr("\u9000\u51FA\u7F16\u8F91","Exit"):this._tr("\u2713 \u5B8C\u6210\u7F16\u8F91","\u2713 Done"),h.classList.toggle("primary",!r))}_wireTopbar(){let t=this.shadowRoot,i=t.getElementById("moreTools"),n=()=>i.setAttribute("aria-expanded","false");i.onclick=()=>i.setAttribute("aria-expanded",String(i.getAttribute("aria-expanded")!=="true")),t.getElementById("appShell").addEventListener("click",r=>{i.contains(r.target)||n()}),i.closest(".topbar").onkeydown=r=>{r.key==="Escape"&&(n(),i.focus())},t.getElementById("extraTools").prepend(t.getElementById("newPlanBtn")),t.getElementById("haMenuBtn").onclick=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))},t.getElementById("planSelect").onchange=async r=>{await this._loadHAPlan(r.target.value)},t.getElementById("draftIndicator").onclick=()=>this._flow("edit"),t.getElementById("enterEditBtn").onclick=()=>this._flow("edit"),t.getElementById("exitEditBtn").onclick=()=>this._flow(this._activePlanId?"guide":"library"),t.getElementById("donePublishBtn").onclick=()=>this._confirmPublish({exitAfterPublish:!0}),t.getElementById("newPlanBtn").onclick=()=>this._flow("home"),t.getElementById("viewIsoBtn").onclick=()=>this._setView("isometric"),t.getElementById("viewTopBtn").onclick=()=>this._setView("top"),t.getElementById("resetCamBtn").onclick=()=>{this._focusedRoomId=null,this._scene?.resetView(),this._refreshControls(),this._renderRoomChips()},t.getElementById("lowQBtn").onclick=()=>{this._lowQuality=!this._lowQuality,this._scene?.setLowQuality(this._lowQuality),t.getElementById("lowQBtn").classList.toggle("active",this._lowQuality)},t.querySelectorAll("[data-theme-btn]").forEach(r=>{r.onclick=()=>this._setTheme(r.dataset.themeBtn)}),t.getElementById("copyPromptBtn").onclick=()=>this._openAiPromptModal(),t.querySelectorAll("[data-tab]").forEach(r=>{r.onclick=()=>{this._tab=r.dataset.tab,t.querySelectorAll("[data-tab]").forEach(a=>a.classList.toggle("active",a.dataset.tab===this._tab)),this._renderSidebar()}})}_focusRoom(t){this._focusedRoomId=t||null,this._scene?.focusRoom(this._focusedRoomId),this._renderRoomChips(),this._refreshControls()}_disposeLights(){this._offLight?.(),this._lights?.dispose(),this._offLight=this._lights=this._lightStore=this._lightPlan=null}_rebuildLightState(){if(!this._controller?.plan)return;this._board?.resetBindings();for(let n of this._lightPlan?.model.lights||[])this._scene?.setLightState(n.id,vt);if(this._disposeLights(),!this._controller.validation.valid){this._refreshControls();return}try{let n=!!this._activePlanId;this._lightPlan=wt(_t(this._controller.plan),n?this._bindings:{},{saved:n,hasStaleBindings:n&&this._hasStaleBindings}),!n&&this._selectedPlan===J&&(this._lightPlan.initialBrightness=Ct())}catch(n){this._refreshControls(),this._toast(n.message);return}this._lightPlan.hasStaleBindings&&this._toast(this._tr("\u90E8\u5206\u706F\u4F4D\u5DF2\u79FB\u9664\uFF0C\u8BF7\u68C0\u67E5\u706F\u5149\u7ED1\u5B9A","Some light anchors are missing. Review bindings.")),this._lights=xt(this._lightPlan,At(()=>this._hass),()=>this._refreshControls());let t=this._lightStore=this._lights.store,i=n=>this._scene?.setLightState(n,t.state.lights[n]);this._offLight=t.on(({id:n})=>i(n));for(let n of Object.keys(t.state.lights))i(n);this._refreshControls()}async _toggleLight(t,i){let n=this._lights;if(!(this._screenName||this._loadError||!n||this._bindingsPending||this._mode!=="control"||this._lightPlan.demo&&this._activePlanId))try{await n.send(t,i)}catch(r){n===this._lights&&this._toast(r?.message||this._tr("\u706F\u5149\u63A7\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u6743\u9650","Light control failed"))}}_pickLight(t){if(!this._board||!this._lightPlan||this._mode!=="control")return;let{demo:i,links:n}=this._lightPlan;if(!i&&!n.has(t))return;let r=this._scene?.floorId,a=l=>l.find(s=>i?s.id===t:n.get(s.id)===n.get(t)),o=a(Oe(this._lightPlan,r,this._focusedRoomId));!o&&this._focusedRoomId&&(this._focusRoom(null),o=a(Oe(this._lightPlan,r,null))),o&&this._board.selectLight(o.id)}_refreshControls(){if(!this._board||this._mode!=="control"||!this._controller)return;let t=this._controller.plan,i=t.floors||[],n=i.find(d=>d.id===this._scene?.floorId)||i[0],r=this._lightPlan,a=r?.demo&&!this._activePlanId,o=this._lights?.controls(n?.id,this._focusedRoomId,!!this._bindingsPending)||[],l=o.filter(d=>d.on&&d.available).length,s=l?this._tr(`${l} \u76CF\u706F\u4EAE\u7740`,`${l} on`):this._tr("\u672A\u5F00\u706F","All off");o.length?o.every(d=>!d.available)&&(s=this._tr("\u706F\u5177\u4E0D\u53EF\u7528","Lights unavailable")):r?.hasStaleBindings?s=this._tr("\u6CA1\u6709\u6709\u6548\u7ED1\u5B9A","No valid bindings"):this._focusedRoomId?s=this._tr("\u6B64\u623F\u95F4\u6CA1\u6709\u53EF\u63A7\u706F\u5177","No lights in room"):s=this._tr("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"),this._board.update({planId:this._selectedPlan,title:t.name||t.id,status:s,lights:o,plans:Array.from(this.shadowRoot.getElementById("planSelect").options,d=>({id:d.value,name:d.text})),hint:a?this._tr("\u6F14\u793A","Demo"):this._planSource==="draft"?this._tr("\u8349\u7A3F","Draft"):"",floors:i,floorId:n?.id,rooms:n?.rooms||[],roomId:this._focusedRoomId,theme:this._theme,view:this._viewMode,saved:!!this._activePlanId,canEdit:this._isAdmin()&&!!this._activePlanId,safeCanvas:this.shadowRoot.getElementById("panelRoot").classList.contains("safe-canvas")})}_closeModal(){let t=this.shadowRoot.getElementById("modalBackdrop");t&&(t.hidden=!0,t.replaceChildren(),this._modalEscHandler&&(window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=null))}_openModal(t){let i=this.shadowRoot.getElementById("modalBackdrop");return i?(i.innerHTML=`<div class="modal-card" role="dialog" aria-modal="true">${t}</div>`,i.hidden=!1,i.onclick=n=>{n.target===i&&this._closeModal()},this._modalEscHandler&&window.removeEventListener("keydown",this._modalEscHandler),this._modalEscHandler=n=>{n.key==="Escape"&&this._closeModal()},window.addEventListener("keydown",this._modalEscHandler),i.querySelectorAll("[data-modal-close]").forEach(n=>{n.onclick=()=>this._closeModal()}),i):null}async _copyText(t,i=null){try{if(navigator.clipboard?.writeText&&window.isSecureContext)return await navigator.clipboard.writeText(t),!0}catch{}try{let n=i||document.createElement("textarea");i||(n.value=t,n.setAttribute("readonly",""),n.style.cssText="position:fixed;top:-9999px;left:-9999px;opacity:0;",this.shadowRoot.appendChild(n)),n.focus(),n.select(),n.setSelectionRange(0,n.value.length);let r=document.execCommand("copy");return i||n.remove(),!!r}catch{return!1}}_buildAiPrompt(){let t=this._zh()?Zi:Xi;if(!this._activePlanId)return t;let i=this._zh()?`

\u8BF7\u76F4\u63A5\u66F4\u65B0\u6237\u578B ${this._activePlanId} \u7684\u8349\u7A3F\uFF0C\u4E0D\u8981\u53E6\u5EFA\u6237\u578B\u3002`:`

Target plan_id: ${this._activePlanId} (update this draft directly instead of creating another ID).`;return t+i}async _openAiPromptModal(t=!1){let i=t?this._zh()?Zi:Xi:this._buildAiPrompt(),n=await this._copyText(i),r=n?`<span class="badge ok">\u2713 ${this._tr("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","Copied to clipboard")}</span>`:`<span class="badge">${this._tr("\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u590D\u5236","Click Copy below")}</span>`,a=this._openModal(`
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
        <textarea class="prompt-area" id="aiPromptArea" spellcheck="false">${k(i)}</textarea>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr("\u5173\u95ED","Close")}</button>
        <button class="btn primary" id="modalCopyBtn" type="button">${this._tr("\u4E00\u952E\u590D\u5236\u63D0\u793A\u8BCD","Copy Prompt")}</button>
      </div>
    `);if(!a)return;let o=a.querySelector("#aiPromptArea"),l=a.querySelector("#modalCopyBtn");n&&this._toast(this._tr("\u5DF2\u590D\u5236\u63D0\u793A\u8BCD","Prompt copied")),l.onclick=async()=>{await this._copyText(o.value,o)?(l.textContent=this._tr("\u2713 \u5DF2\u590D\u5236","\u2713 Copied"),this._toast(this._tr("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","Copied to clipboard")),setTimeout(()=>{l.textContent=this._tr("\u4E00\u952E\u590D\u5236\u63D0\u793A\u8BCD","Copy Prompt")},1800)):(o.focus(),o.select(),this._toast(this._tr("\u5DF2\u5168\u9009\uFF0C\u8BF7\u6309 Ctrl/Cmd+C \u590D\u5236","Selected all \u2014 press Ctrl/Cmd+C")))}}_screen(t){let i=this.shadowRoot.getElementById("flowHost");if(i){if(this._disposeFlow?.(),this._disposeFlow=null,this._screenName=t,i.hidden=!t,i.replaceChildren(),i.scrollTop=0,this.shadowRoot.getElementById("appShell").inert=!!t,t&&this._board?.cancelAdjustment(),t==="startup"){let n=document.createElement("div");n.id="startupStatus",n.setAttribute("role","status"),n.textContent=this._tr("\u6B63\u5728\u8BFB\u53D6\u6237\u578B\u2026","Loading plans\u2026"),i.append(n);return}if(!t){this._viewportWatch?.settle();return}this._disposeFlow=["guide","review"].includes(t)?Ui(this,i,t==="review"):Fi(this,i,t)}}async _flow(t,i=this._activePlanId,n={}){if(!this.isConnected||this._committing)return;let r=this._tr.bind(this);if(this._mode==="edit"&&this._formDirty&&!this._screenName){this._openConfirmModal({title:r("\u79BB\u5F00\u7F16\u8F91\u5668","Leave editor"),message:r("\u79BB\u5F00\u540E\uFF0C\u5C1A\u672A\u5E94\u7528\u7684\u4FEE\u6539\u4F1A\u4E22\u5931\u3002","Unapplied changes in the form will be lost."),confirmLabel:r("\u653E\u5F03\u4FEE\u6539\u5E76\u79BB\u5F00","Discard and leave"),danger:!0,onConfirm:()=>(this._renderSidebar(),this._flow(t,i,n))});return}let a=this._flowSeq=(this._flowSeq||0)+1,o=()=>this._flowSeq===a&&this.isConnected;try{if(t==="menu")return this.shadowRoot.getElementById("haMenuBtn").click();if(t==="ai")return this._openAiPromptModal(!0);if(t==="template")return this._openNewPlanModal(G(this._zh()));if(t==="import")return this._pickImport();if(t==="dashboard"){if(!this._plans.some(d=>d.id===i&&d.hasPublished)){this._toast(r("\u8BF7\u5148\u53D1\u5E03\u6237\u578B","Publish the plan first"));return}return await Hi({host:this,planId:i,onChange:()=>{this.isConnected&&this._screenName==="guide"&&this._screen("guide")}})}if(t==="publish"){i===this._activePlanId&&this._confirmPublish({exitAfterPublish:!0});return}if(!await this._flushDraft()||!o())return;if(["home","library","changed"].includes(t)){if(!await this._refreshPlanList()||!o()||t==="changed"&&n.action==="delete"&&i===this._activePlanId&&(!await this._loadHAPlan(J)||!o()))return;if(t==="changed"&&n.action==="duplicate")t="guide";else{this._setMode("control"),this._screen(t==="home"||!this._plans.length?"home":"library");return}}let l=t==="demo"?J:i;if(!l||(this._publishedControl&&["guide","review","edit","lights"].includes(t)||this._selectedPlan!==l||["library","home"].includes(this._screenName)||this._loadError)&&(!await this._loadHAPlan(l)||!o()))return;if(t==="guide"||t==="review"){this._setMode("control"),this._screen(t);return}this._screen(null),t==="lights"||t==="edit"?(this._tab=t==="lights"?"bindings":"edit",this._setMode("edit"),this.shadowRoot.querySelector(`[data-tab="${this._tab}"]`).click()):this._setMode("control")}catch(l){o()&&this._toast(l.message||r("\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5","Action failed. Please retry."))}}_pickImport(){let t=document.createElement("input");t.type="file",t.accept=".json,.yaml,.yml";let i=this._importRequest={};t.onchange=async()=>{let n=t.files?.[0];if(n)try{let{plan:r,validation:a}=await et(n);if(!this.isConnected||i!==this._importRequest)return;if(!a.valid)throw Error(a.errors[0]?.message||"Invalid plan");this._openNewPlanModal(r,!0)}catch(r){this._toast(r.message||this._tr("\u5BFC\u5165\u5931\u8D25","Import failed"))}},t.click()}_openNewPlanModal(t,i=!1){let n=new ye(t).validation.stats,r=t.metadata?.estimatedDimensions?"\u2248 ":"",a=t.floors.reduce((h,u)=>h+(u.deviceAnchors||[]).filter(f=>f.kind==="light").length,0),o=this._openModal(`
      <div class="modal-head">
        <h2>${i?this._tr("\u786E\u8BA4\u5BFC\u5165","Confirm import"):this._tr("\u4EE5\u5357\u7A97\u4E3A\u6A21\u677F","Start with Southlight")}</h2>
        <button class="btn" data-modal-close type="button" aria-label="Close">\u2715</button>
      </div>
      <div class="modal-body">
        <div class="hc-import">${Le(t)}
          <div><b>${k(t.name||t.id)}</b>
          <small class="hc-facts">
            <span>${r}${n?.totalAreaM2??"\u2013"} m\xB2</span>
            <span>${n?.rooms??0} ${this._tr("\u4E2A\u7A7A\u95F4","spaces")}</span>
            <span>${a} ${this._tr("\u4E2A\u706F\u4F4D","lights")}</span>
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
    `);if(!o)return;let l=o.querySelector("#newPlanName"),s=o.querySelector("#newPlanId"),d=o.querySelector("#confirmNewPlanBtn"),p=i&&t?.id?t.id.toLowerCase():"my_home",c=p;for(let h=2;this._plans.some(u=>u.id===c);h++){let u="_"+h;c=p.slice(0,64-u.length)+u}s.value=c,i&&t?.name&&(l.value=String(t.name).slice(0,120)),l.focus(),l.select(),d.onclick=async()=>{let h=s.value.trim().toLowerCase().replace(/[^a-z0-9_.-]+/g,"_"),u=l.value.trim()||h;if(!/^[a-z0-9][a-z0-9_.-]{0,63}$/.test(h)||h.includes("..")){this._toast(this._tr("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u6237\u578B ID","Enter a valid plan ID"));return}if(this._plans.some(f=>f.id===h)){s.setCustomValidity(this._tr("\u8FD9\u4E2A\u6237\u578B ID \u5DF2\u5728\u4F7F\u7528","This plan ID already exists")),s.reportValidity(),s.setCustomValidity("");return}if(!this._creating){this._creating=!0,d.disabled=!0;try{if(!await this._flushDraft()){d.disabled=!1;return}if(await this._hass.callWS({type:"house_control/plans/save_draft",plan_id:h,expected_revision:0,plan:{...t,id:h,name:u}}),!this.isConnected)return;d.isConnected&&this._closeModal(),this._toast(this._tr(`\u5DF2\u521B\u5EFA\u8349\u7A3F ${h}`,`Created draft ${h}`)),await this._refreshPlanList(),await this._flow("guide",h)}catch(f){d.disabled=!1,this._toast(f.message||"Create failed")}finally{this._creating=!1}}}}_openConfirmModal({title:t,message:i,confirmLabel:n,danger:r=!1,onConfirm:a}){let o=this._controller.plan,l=this._openModal(`
      <div class="modal-head">
        <h2>${k(t)}</h2>
        <button class="btn" data-modal-close type="button" aria-label="Close">\u2715</button>
      </div>
      <div class="modal-body">
        <p style="margin:0;font-size:13.5px;line-height:1.55;color:var(--text)">${k(i)}</p>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr("\u53D6\u6D88","Cancel")}</button>
        <button class="btn ${r?"danger subtle":"primary"}" id="modalConfirmOk" type="button">${k(n)}</button>
      </div>
    `);l&&(l.querySelector("#modalConfirmOk").onclick=async()=>{if(this._closeModal(),o!==this._controller.plan){this._toast(this._tr("\u6237\u578B\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u6838\u5BF9\u540E\u786E\u8BA4","The plan changed. Review it before confirming."));return}await a()})}_confirmPublish({exitAfterPublish:t=!1}={}){let i=this._activePlanId;!i||!this._hasDraft&&!this._pendingDraft||this._openConfirmModal({title:this._tr("\u53D1\u5E03\u6237\u578B","Publish plan"),message:this._tr(`\u53D1\u5E03\u300C${this._activePlanId}\u300D\u7684\u8349\u7A3F\uFF1F\u4F7F\u7528\u8FD9\u4E2A\u6237\u578B\u7684\u4EEA\u8868\u677F\u5361\u7247\u4E5F\u4F1A\u66F4\u65B0\u3002`,`Publish the draft for \u201C${this._activePlanId}\u201D? Dashboard cards using this plan will update automatically.`),confirmLabel:this._tr("\u786E\u8BA4\u53D1\u5E03","Publish"),onConfirm:async()=>{await this._commitPlanAction(i,"publish",{confirm:!0})&&(this._toast(this._tr("\u6237\u578B\u5DF2\u53D1\u5E03","Plan published")),t&&await this._flow("guide",i))}})}async _commitPlanAction(t,i,n={}){if(this._committing||this._loadingSeq||t!==this._activePlanId)return!1;let r=this.shadowRoot.getElementById("appShell");this._committing=!0,r.inert=!0;try{if(!await this._flushDraft()||t!==this._activePlanId||(await this._hass.callWS({type:"house_control/plans/"+i,plan_id:t,expected_revision:this._serverRevision,...n}),await this._refreshPlanList(),t!==this._activePlanId))return!1;let a=i==="discard_draft"&&!this._hasPublished,o=a?this._plans[0]?.id||J:t;return await this._loadHAPlan(o,{keepCamera:!a})}catch(a){return this._toast(a.message||this._tr("\u64CD\u4F5C\u5931\u8D25","Action failed")),!1}finally{r.inert=!!this._screenName,this._committing=!1}}_setTheme(t){!ht.includes(t)||t==="architectural"&&this._mode!=="edit"||(this._theme=t,this.shadowRoot.getElementById("panelRoot").dataset.theme=t,this._scene?.setTheme(t),this._refreshControls(),this.shadowRoot.querySelectorAll("[data-theme-btn]").forEach(i=>i.classList.toggle("active",i.dataset.themeBtn===t)))}_setView(t){this._viewMode=t,this._scene?.setViewMode(t),this._refreshControls(),this.shadowRoot.getElementById("viewIsoBtn").classList.toggle("active",t==="isometric"),this.shadowRoot.getElementById("viewTopBtn").classList.toggle("active",t==="top")}_unsubscribeEvents(){this._eventToken=null;try{this._unsubEvent?.()?.catch?.(()=>{})}catch{}this._unsubEvent=null}async _subscribeEvents(){if(!this._online||!this._hass?.connection?.subscribeEvents||this._eventToken)return;let t=this._eventToken={},i=this._controller,n=()=>this.isConnected&&this._controller===i&&this._eventToken===t;try{let r=await this._hass.connection.subscribeEvents(async a=>{let o=a?.data?.plan_id,l=a?.data?.action;if(!n()||this._committing||this._creating||this._libraryWriting)return;if(this._screenName==="startup"){this._startupRequest?this._startupRequest.changed=!0:await this._startStudio();return}!["home","library"].includes(this._screenName)&&o===this._activePlanId&&["bindings_saved","deleted"].includes(l)&&(this._invalidateBindings(),this._updateSyncNotice());let d=this._loadSeq,p=!this._plans.length&&!this._activePlanId&&!i.canUndo;if(await this._refreshPlanList()&&!(!n()||d!==this._loadSeq||this._loadingSeq||this._pendingDraft||this._committing)){if(this._screenName==="home"||this._screenName==="library"){this.shadowRoot.getElementById("modalBackdrop")?.querySelector(".hcl-dialog")&&(this._closeModal(),this._toast(this._tr("\u6237\u578B\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u64CD\u4F5C\u3002","Plans changed. Select an action again."))),p&&this._screenName==="home"&&this._plans.length?await this._openInitialPlan():this._screen(this._plans.length?"library":"home");return}if(o&&(this._activePlanId===o||p)){let c=this._plans.find(h=>h.id===o);if(l==="draft_saved"&&c?.draftRevision===this._serverRevision&&this._hasDraft)return;if(this._formDirty){this._remoteChanged=!0,this._updateSyncNotice();return}if(["draft_discarded","deleted"].includes(l)&&!c){await this._loadHAPlan(J,{background:!0})&&(this._setMode("control"),this._screen(this._plans.length?"library":"home"));return}if(!await this._loadHAPlan(o,{keepCamera:!p,bindingsOnly:l==="bindings_saved",background:!0}))return;this._screenName&&this._screen("guide"),this._toast(this._tr(`\u300C${o}\u300D\u5DF2\u540C\u6B65`,`Live update: ${o} (${l})`))}}},"house_control_plan_updated");n()?(this._unsubEvent=r,this._subscriptionError=!1):await r()}catch{n()&&(this._eventToken=null,this._subscriptionError=!0)}finally{this._controller===i&&this.isConnected&&this._updateSyncNotice()}}async _refreshPlanList({confirmEmpty:t=!1}={}){let i=++this._listSeq;try{let r=()=>this._hass.callWS({type:"house_control/plans/list"}),[a,o]=await Promise.all([r(),this._hass.callWS({type:"house_control/ha_context"}).catch(()=>this._haContext)]);if(i!==this._listSeq)return;let l=t&&Array.isArray(a?.plans)&&!a.plans.length?await r():a;if(i!==this._listSeq)return;if(!Array.isArray(l?.plans)||l.plans.some(s=>typeof s?.id!="string"||!s.id))throw Error(this._tr("\u6237\u578B\u5217\u8868\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u91CD\u8BD5","Incomplete plan list. Please retry."));this._loadError=!1,this._plans=l.plans,this._haContext=o||{floors:[],areas:[],entities:[]}}catch(r){return i!==this._listSeq?void 0:(this._toast(r.message||this._tr("\u52A0\u8F7D\u6237\u578B\u5217\u8868\u5931\u8D25","Could not load plans")),this._loadError=!0,this._updateSyncNotice(),!1)}let n=this.shadowRoot.getElementById("planSelect");n.replaceChildren();for(let r of this._plans){let a=r.hasDraft?r.hasPublished?this._tr(" [\u8349\u7A3F]"," [Draft]"):this._tr(" [\u65B0\u8349\u7A3F]"," [New draft]"):"",o=`${r.name} (${r.id})${a}`,l=new Option(this._plans.length===1?r.name||r.id:o,r.id);l.title=o,n.add(l)}for(let r of Ki)n.add(new Option(this._tr("\u793A\u4F8B\u6237\u578B "+r.zh,"Sample plan "+r.en),"template:"+r.id));return n.value=this._selectedPlan,this._refreshControls(),!0}async _loadHAPlan(t,{keepCamera:i=!1,bindingsOnly:n=!1,discardLocal:r=!1,background:a=!1,publishedOnly:o=a&&this._publishedControl&&t===this._activePlanId}={}){let l=++this._loadSeq;this._loadingSeq=l;let s=this.shadowRoot.getElementById("planSelect");s.value=this._selectedPlan;try{if(!r&&!await this._flushDraft()||l!==this._loadSeq)return!1;let d=this._controller.plan,p=t.startsWith("template:"),c,h;do if(h=this._bindingsPending,c=p?{plan:Ji(t.slice(9),this._zh()),source:"template"}:await this._hass.callWS({type:"house_control/plans/get",plan_id:t,target:o?"published":"auto"}),l!==this._loadSeq||this._controller.plan!==d)return!1;while(t===this._activePlanId&&h!==this._bindingsPending);if(!c?.plan||o&&(c.source!=="published"||c.plan.id!==t))throw new Error(this._tr("\u672A\u627E\u5230\u6237\u578B","Plan not found"));return a&&this._formDirty?(this._remoteChanged=!0,this._updateSyncNotice(),!1):(r&&(this._pendingDraft=null,this._saveError=!1),this._loadError=!1,this._failedTarget=null,this._bindingsPending=null,this._publishedControl=o,this._bindings=c.bindings||{},this._hasStaleBindings=c.hasStaleBindings===!0,this._areaBindings=c.areaBindings||{},this._suggestions=null,n&&t===this._selectedPlan&&this._serverRevision===c.plan.metadata?.revision&&this._planSource===c.source?(this._rebuildLightState(),this._tab==="bindings"&&!this._formDirty&&this._renderSidebar(),!0):(t!==this._selectedPlan&&this._clearUnderlay(),this._selectedPlan=t,this._activePlanId=p?null:t,this._serverRevision=c.plan.metadata?.revision??0,this._planSource=c.source,this._hasDraft=!!c.hasDraft,this._hasPublished=!!c.hasPublished,this._revisions=[],(!i||!c.plan.floors?.some(u=>u.rooms?.some(f=>f.id===this._focusedRoomId)))&&(this._focusedRoomId=null,this._scene?.focusRoom(null)),s.value=t,this._controller.setPlan(c.plan,{keepCamera:i}),p||this._refreshRevisions(t),!0))}catch(d){return l===this._loadSeq&&(this._toast(d.message||`Failed to load ${t}`),this._failedTarget=t,this._loadError=!0,this._updateSyncNotice()),!1}finally{this._loadingSeq===l&&(this._loadingSeq=null,this._updateSyncNotice())}}async _refreshRevisions(t){let i=this._loadSeq;try{let n=await this._hass.callWS({type:"house_control/plans/revisions",plan_id:t});if(i!==this._loadSeq||t!==this._activePlanId)return;this._revisions=n?.revisions||[],this._tab==="revisions"&&this._renderSidebar()}catch(n){i===this._loadSeq&&this._tab==="revisions"&&this._toast(n.message||"History unavailable")}}_clearUnderlay(){this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=null;let t=this.shadowRoot.getElementById("underlayLayer");t&&(t.hidden=!0),this.shadowRoot.getElementById("underlayImg")?.removeAttribute("src")}_scheduleAutoSaveDraft(){this._activePlanId&&(this._pendingDraft={plan_id:this._activePlanId,plan:this._controller.plan},clearTimeout(this._saveTimer),this._saveTimer=setTimeout(()=>this._flushDraft(),650))}_flushDraft(){return clearTimeout(this._saveTimer),this._saving?this._saving:this._pendingDraft?(this._saving=this._savePendingDrafts().finally(()=>{this._saving=null}),this._saving):Promise.resolve(!0)}async _savePendingDrafts(){try{for(;this._pendingDraft;){let t=this._pendingDraft,i=await this._hass.callWS({type:"house_control/plans/save_draft",...t,expected_revision:this._serverRevision});this._serverRevision=i.revision,i.plan?.metadata&&this._controller.plan===t.plan&&(this._controller.plan.metadata=i.plan.metadata),t===this._pendingDraft&&(this._pendingDraft=null)}return this._saveError=!1,this._hasDraft=!0,this._planSource="draft",this.isConnected&&(this._updateTopbarState(),this._refreshRevisions(this._activePlanId),this._toast(this._tr("\u8349\u7A3F\u5DF2\u4FDD\u5B58","Saved changes to draft"))),!0}catch(t){return this._saveError=!0,this._updateSyncNotice(),this.isConnected&&t.code==="REVISION_CONFLICT"?this._openConfirmModal({title:this._tr("\u8349\u7A3F\u7248\u672C\u51B2\u7A81","Draft changed elsewhere"),message:this._tr("\u4FEE\u6539\u8FD8\u6CA1\u4FDD\u5B58\u3002\u8981\u4FDD\u7559\u8FD9\u4E9B\u4FEE\u6539\uFF0C\u8BF7\u70B9\u300C\u53D6\u6D88\u300D\uFF0C\u518D\u5230\u300C\u5BF9\u7167\u6237\u578B\u56FE\u300D\u5BFC\u51FA\u526F\u672C\u3002\u91CD\u65B0\u52A0\u8F7D\u4F1A\u4E22\u5931\u672C\u5730\u4FEE\u6539\u3002","Changes were not saved. Cancel to export a copy under Tools, or discard local edits and reload."),confirmLabel:this._tr("\u653E\u5F03\u672C\u5730\u4FEE\u6539\u5E76\u91CD\u65B0\u52A0\u8F7D","Discard local edits and reload"),danger:!0,onConfirm:async()=>{await this._loadHAPlan(this._activePlanId,{discardLocal:!0})}}):this._toast(t.message||this._tr("\u8349\u7A3F\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5","Save failed. Please retry.")),!1}}_renderRoomChips(){let t=this.shadowRoot.getElementById("roomChips");if(!t||!this._controller)return;t.replaceChildren();let i=this._controller.plan.floors||[],n=i.find(o=>o.id===this._scene?.floorId)||i[0];if(i.length>1&&this._scene){let o=document.createElement("select");o.className="ctrl",o.setAttribute("aria-label",this._tr("\u697C\u5C42","Floor"));for(let l of i)o.add(new Option(l.name||l.id,l.id));o.value=n.id,o.onchange=()=>{this._focusedRoomId=null,this._scene.setFloor(o.value),this._controller.select(null),this._refreshControls()},t.append(o)}let r=this._mode==="control"?!this._focusedRoomId:!this._controller.selected,a=document.createElement("button");a.className="btn"+(r?" active":""),a.textContent=this._tr("\u5168\u90E8","All"),a.onclick=()=>{this._focusedRoomId=null,this._scene?.focusRoom(null),this._mode==="edit"?this._controller.select(null):(this._renderRoomChips(),this._refreshControls())},t.append(a);for(let o of n?.rooms||[]){let l=this._mode==="control"?this._focusedRoomId===o.id:this._controller.selected?.kind==="room"&&this._controller.selected.id===o.id,s=document.createElement("button");s.className="btn"+(l?" active":""),s.textContent=o.name,s.onclick=()=>{this._mode==="control"?this._focusRoom(o.id):(this._scene?.focusRoom(o.id),this._controller.select({kind:"room",id:o.id}))},t.append(s)}this._revealActiveRoom()}_revealActiveRoom(){let t=this.shadowRoot.getElementById("roomChips"),i=t?.querySelector(".active");if(!i||!t.clientWidth)return;let n=t.getBoundingClientRect(),r=i.getBoundingClientRect();i===t.querySelector("button")?t.scrollLeft=0:r.left<n.left?t.scrollLeft+=r.left-n.left-4:r.right>n.right&&(t.scrollLeft+=r.right-n.right+4)}_renderSidebar(){let t=this.shadowRoot.getElementById("tabBody");!t||!this._controller||(this._formDirty=!1,this._remoteChanged=!1,this._updateSyncNotice(),this._tab==="edit"?this._renderEditTab(t):this._tab==="bindings"?this._renderBindingsTab(t):this._tab==="revisions"?this._renderRevisionsTab(t):this._renderToolsTab(t))}_renderEditTab(t){let i=this._controller.validation,n=i.stats||{rooms:0,walls:0,furniture:0,totalAreaM2:0,sharedWalls:0,openings:0},r=this._controller.findSelectedObject(),a=this._controller.plan.metadata?.uncertainItems||[],o=`<div class="tab-intro">${this._tr("\u53EF\u4EE5\u4FEE\u6539\u623F\u95F4\u540D\u79F0\u548C\u5730\u677F\u6750\u8D28\uFF0C\u8C03\u6574\u5BB6\u5177\u7684\u4F4D\u7F6E\u3001\u5C3A\u5BF8\u6216\u6574\u4E2A\u6237\u578B\u7684\u6BD4\u4F8B\u3002","Edit room names, floor materials, furniture placement/size, scale, and validation.")}</div>`,l=this._activePlanId?this._hasDraft||this._pendingDraft?`<div class="draft-banner">
              <div style="font-size:12.5px;font-weight:600">${this._tr("\u6B63\u5728\u7F16\u8F91\u8349\u7A3F\u3002\u53D1\u5E03\u540E\uFF0C\u4EEA\u8868\u677F\u4E0A\u7684\u6237\u578B\u624D\u4F1A\u66F4\u65B0\u3002","Editing a draft. Publish to update your dashboards.")}</div>
              <div class="row">
                <button class="btn primary" id="publishBtn">${this._tr("\u53D1\u5E03\u6237\u578B","Publish")}</button>
                <button class="btn" id="repairBtn">${this._tr("\u81EA\u52A8\u4FEE\u590D","Repair")}</button>
                <button class="btn danger" id="discardBtn">${this._tr("\u653E\u5F03\u8349\u7A3F","Discard")}</button>
              </div>
            </div>`:`<div class="row" style="justify-content:space-between">
              <span class="badge ok">${this._tr("\u5DF2\u53D1\u5E03","Published")}</span>
              <span style="font-size:11.5px;color:var(--muted)">plan_id: <code>${k(this._activePlanId)}</code></span>
            </div>`:`<div class="draft-banner">
          <div style="font-size:12px">${this._tr("\u8FD9\u662F\u793A\u4F8B\u6237\u578B\u3002\u8981\u7F16\u8F91\u81EA\u5DF1\u7684\u5BB6\uFF0C\u8BF7\u5728\u300C\u6211\u7684\u6237\u578B\u300D\u91CC\u65B0\u5EFA\u6237\u578B\u3002","Viewing built-in sample. Click + New or ask your MCP AI client to model your home.")}</div>
        </div>`,s="";if(!r)s=`
        <h3>${this._tr("\u7F16\u8F91\u6A21\u578B","Edit Model")}</h3>
        <div style="color:var(--muted);font-size:12px">${this._tr("\u70B9\u9009\u623F\u95F4\u6216\u5BB6\u5177\u8FDB\u884C\u7F16\u8F91\u3002\u9009\u4E2D\u5BB6\u5177\u540E\uFF0C\u62D6\u52A8\u5C31\u80FD\u79FB\u52A8\u5B83\u3002","Click any room or furniture to edit; drag selected furniture on the floor.")}</div>
        <div class="field"><label>${this._tr("\u5168\u5C4B\u5730\u677F","All Floors")}</label>
          <select class="ctrl" id="allFloorMat">
            ${Object.values(Fe).map(c=>`<option value="${c.id}">${c.zh} (${c.name})</option>`).join("")}
          </select>
        </div>
        <div class="row"><button class="btn primary" id="applyAllFloorBtn">${this._tr("\u5E94\u7528\u5230\u6240\u6709\u623F\u95F4","Apply to all rooms")}</button></div>
        <div class="field"><label>${this._tr("\u6BD4\u4F8B\u6821\u51C6","Scale")}</label><input class="ctrl" id="scaleFactorIn" type="number" step="0.01" value="1.00" min="0.2" max="5"></div>
        <div class="row"><button class="btn" id="applyScaleBtn">${this._tr("\u5E94\u7528\u7F29\u653E\u6BD4\u4F8B","Calibrate scale")}</button></div>
      `;else if(r.kind==="room"){let c=r.object;s=`
        <h3>${this._tr("\u623F\u95F4","Room")} <code>${k(c.id)}</code></h3>
        <div class="field"><label>${this._tr("\u540D\u79F0","Name")}</label><input class="ctrl" id="roomNameIn" value="${k(c.name)}"></div>
        <div class="field"><label>${this._tr("\u5730\u677F","Floor")}</label>
          <select class="ctrl" id="roomMatIn">
            ${Object.values(Fe).map(h=>`<option value="${h.id}" ${h.id===c.floorMaterial?"selected":""}>${h.zh} (${h.name})</option>`).join("")}
          </select>
        </div>
        <div class="field"><label>${this._tr("\u5899\u9762","Wall")}</label>
          <select class="ctrl" id="roomWallMatIn">
            ${Object.values(pt).map(h=>`<option value="${h.id}" ${h.id===(c.wallMaterial||"warm_white")?"selected":""}>${h.zh} (${h.name})</option>`).join("")}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="saveRoomBtn">${this._tr("\u4FDD\u5B58\u4FEE\u6539","Apply")}</button>
          <button class="btn danger" id="delObjBtn">${this._tr("\u5220\u9664\u623F\u95F4","Delete")}</button>
        </div>
      `}else if(r.kind==="furniture"){let c=r.object,h=i.normalized?.floors.find(u=>u.id===r.floorId)?.furniture.find(u=>u.id===c.id)?.dimensions||c.dimensions||{};s=`
        <h3>${this._tr("\u5BB6\u5177","Furniture")} <code>${k(c.id)}</code></h3>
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
      `}let d=i.valid?`<span class="badge ok">\u2713 ${this._tr("\u6821\u9A8C\u901A\u8FC7","Valid")}</span>`:`<span class="badge err">${i.errorCount} ${this._tr("\u9879\u9519\u8BEF","errors")}</span>`,p=[...i.issues.map(c=>`<div class="issue ${c.severity}"><b>${k(c.code)}</b>: ${k(c.message)}<small>${k(c.suggestion||"")}</small></div>`),...a.map(c=>`<div class="issue"><b>${this._tr("\u5F85\u786E\u8BA4","Uncertain")}</b>: ${k(c.message)}</div>`)].join("")||`<div class="issue">${this._tr("\u672A\u53D1\u73B0\u6A21\u578B\u9519\u8BEF\u3002","No validation issues.")}</div>`;t.innerHTML=`
      ${o}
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
      <section class="card"><h3>${this._tr("\u68C0\u67E5\u7ED3\u679C","Validation")} ${d}</h3><div class="issue-list">${p}</div></section>
    `,t.querySelector("#undoBtn").onclick=()=>this._controller.undo(),t.querySelector("#redoBtn").onclick=()=>this._controller.redo(),t.querySelector("#publishBtn")&&(t.querySelector("#publishBtn").onclick=()=>this._confirmPublish({exitAfterPublish:!1})),t.querySelector("#repairBtn")&&(t.querySelector("#repairBtn").onclick=()=>{let c=this._controller.repair();this._toast(this._tr(`\u5DF2\u4FEE\u590D ${c.repairCount} \u9879\u95EE\u9898`,`Repaired ${c.repairCount} item(s)`))}),t.querySelector("#discardBtn")&&(t.querySelector("#discardBtn").onclick=()=>{this._openConfirmModal({title:this._tr("\u653E\u5F03\u672A\u53D1\u5E03\u8349\u7A3F","Discard Draft"),message:this._tr(`\u653E\u5F03\u300C${this._activePlanId}\u300D\u7684\u8349\u7A3F\uFF1F\u5DF2\u53D1\u5E03\u7684\u7248\u672C\u4E0D\u53D7\u5F71\u54CD\u3002`,`Discard the active draft for "${this._activePlanId}"? Your published plan will not be affected.`),confirmLabel:this._tr("\u786E\u8BA4\u653E\u5F03","Discard"),danger:!0,onConfirm:async()=>{await this._commitPlanAction(this._activePlanId,"discard_draft")&&this._toast(this._tr("\u8349\u7A3F\u5DF2\u653E\u5F03","Draft discarded"))}})}),t.querySelector("#applyAllFloorBtn")&&(t.querySelector("#applyAllFloorBtn").onclick=()=>this._controller.setAllFloorMaterial(t.querySelector("#allFloorMat").value),t.querySelector("#applyScaleBtn").onclick=()=>{let c=parseFloat(t.querySelector("#scaleFactorIn").value);Number.isFinite(c)&&c>0&&c!==1&&this._controller.calibrateScale({factor:c})}),t.querySelector("#saveRoomBtn")&&(t.querySelector("#saveRoomBtn").onclick=()=>{this._controller.dispatch({op:"update_room",roomId:r.object.id,name:t.querySelector("#roomNameIn").value.trim()||r.object.name,floorMaterial:t.querySelector("#roomMatIn").value,wallMaterial:t.querySelector("#roomWallMatIn").value})},t.querySelector("#delObjBtn").onclick=()=>this._controller.deleteSelected()),t.querySelector("#applyFurnBtn")&&(t.querySelector("#rotMinus").onclick=()=>this._controller.rotateFurniture(r.object.id,{delta:-90}),t.querySelector("#rotPlus").onclick=()=>this._controller.rotateFurniture(r.object.id,{delta:90}),t.querySelector("#applyFurnBtn").onclick=()=>Qi(this._controller,r.object.id,t),t.querySelector("#delObjBtn").onclick=()=>this._controller.deleteSelected())}_renderBindingsTab(t){let i=`<div class="tab-intro">${this._tr("\u4E3A\u623F\u95F4\u9009\u62E9\u5BF9\u5E94\u7684 Home Assistant \u533A\u57DF\uFF0C\u518D\u4E3A\u6BCF\u4E2A\u706F\u4F4D\u9009\u62E9\u706F\u5177\u6216\u5F00\u5173\u3002","Link rooms and light anchors in your plan to real Home Assistant areas and light entities.")}</div>`;if(!this._activePlanId){t.innerHTML=`${i}<section class="card"><h3>${this._tr("\u8BBE\u5907\u7ED1\u5B9A","HA Bindings")}</h3><p style="color:var(--muted);font-size:12.5px">${this._tr("\u8BF7\u5148\u9009\u62E9\u5DF2\u4FDD\u5B58\u7684\u6237\u578B\uFF0C\u6216\u65B0\u5EFA\u4E00\u4E2A\u6237\u578B\u3002","Select or create a saved HA plan first.")}</p></section>`;return}let n=(this._haContext.entities||[]).filter(d=>d.domain==="light"||d.domain==="switch"),r=this._haContext.areas||[],a=(this._controller.plan.floors||[]).flatMap(d=>d.rooms||[]),o=(this._controller.plan.floors||[]).flatMap(d=>(d.deviceAnchors||[]).filter(p=>p.kind==="light")),l=a.map(d=>{let p=this._areaBindings[d.id]||this._suggestions?.roomMatches?.find(c=>c.roomId===d.id)?.suggestedHaAreaId||"";return`<div class="bind-row">
        <b>${k(d.name)} <small>(${k(d.id)})</small></b>
        <select class="ctrl" data-area-room="${k(d.id)}">
          <option value="">\u2014 ${this._tr("\u672A\u7ED1\u5B9A\u533A\u57DF","Unassigned")} \u2014</option>
          ${r.map(c=>`<option value="${k(c.area_id)}" ${c.area_id===p?"selected":""}>${k(c.name)} (${k(c.area_id)})</option>`).join("")}
        </select>
      </div>`}).join(""),s=o.map(d=>{let p=this._bindings[d.id]||this._suggestions?.entitySuggestions?.find(c=>c.anchorId===d.id)?.entityId||"";return`<div class="bind-row">
        <b>${k(d.name||d.id)} <small>(${k(d.id)})</small></b>
        <select class="ctrl" data-entity-anchor="${k(d.id)}">
          <option value="">\u2014 ${this._tr("\u672A\u7ED1\u5B9A\u706F\u5177","Unbound")} \u2014</option>
          ${n.map(c=>`<option value="${k(c.entity_id)}" ${c.entity_id===p?"selected":""}>${k(c.name)} (${k(c.entity_id)})</option>`).join("")}
        </select>
      </div>`}).join("")||`<div style="color:var(--muted);font-size:12px">${this._tr("\u8FD9\u4E2A\u6237\u578B\u8FD8\u6CA1\u6709\u706F\u4F4D\u3002\u53EF\u4EE5\u8BF7 AI \u52A9\u624B\u6839\u636E\u706F\u5177\u7684\u4F4D\u7F6E\u8865\u4E0A\u3002","No light anchors yet.")}</div>`;t.innerHTML=`
      ${i}
      <section class="card">
        <h3>${this._tr("\u8BBE\u5907\u7ED1\u5B9A","Device links")}</h3>
        <div style="font-size:12px;color:var(--muted)">${this._tr("\u7ED1\u5B9A\u4F1A\u5355\u72EC\u4FDD\u5B58\uFF0C\u7ACB\u5373\u5728\u5DE5\u4F5C\u53F0\u548C\u5DF2\u53D1\u5E03\u7684\u5361\u7247\u4E2D\u751F\u6548\u3002\u8BF7\u5148\u6838\u5BF9\u6BCF\u4E2A\u706F\u4F4D\u5BF9\u5E94\u7684\u8BBE\u5907\u3002","Saving links takes effect immediately for real lights in Studio and published cards.")}</div>
        <div class="row">
          <button class="btn" id="suggestBtn">${this._tr("\u81EA\u52A8\u5339\u914D","Suggest Matches")}</button>
          <button class="btn primary" id="saveBindBtn">${this._tr("\u4FDD\u5B58\u7ED1\u5B9A","Save links")}</button>
        </div>
      </section>
      <section class="card"><h3>${this._tr("\u706F\u4F4D\u4E0E\u8BBE\u5907","Light Entity Bindings")}</h3>${s}</section>
      <section class="card"><h3>${this._tr("\u623F\u95F4\u4E0E\u533A\u57DF","Room \u2194 HA Area")}</h3>${l}</section>
    `,t.querySelector("#suggestBtn").onclick=async()=>{try{let d=this._activePlanId;if(!await this._flushDraft()||d!==this._activePlanId)return;let p=await this._hass.callWS({type:"house_control/bindings/suggest",plan_id:d});if(this._activePlanId!==d||this._tab!=="bindings")return;this._suggestions=p,this._toast(this._tr("\u8BF7\u6838\u5BF9\u5339\u914D\u7ED3\u679C\uFF0C\u518D\u70B9\u300C\u4FDD\u5B58\u7ED1\u5B9A\u300D","Review the matches, then select Save links.")),this._renderBindingsTab(t)}catch(d){this._toast(d.message||"Suggest failed")}},t.querySelector("#saveBindBtn").onclick=async()=>{let d={},p={};t.querySelectorAll("[data-area-room]").forEach(c=>{c.value&&(d[c.dataset.areaRoom]=c.value)}),t.querySelectorAll("[data-entity-anchor]").forEach(c=>{c.value&&(p[c.dataset.entityAnchor]=c.value)});try{let c=this._activePlanId;if(!await this._flushDraft()||c!==this._activePlanId)return;let h=await this._hass.callWS({type:"house_control/bindings/save",plan_id:c,area_bindings:d,entity_bindings:p});if(this._activePlanId!==c)return;this._suggestions=null,this._areaBindings=d,this._bindings=p,this._hasStaleBindings=h?.hasStaleBindings===!0,this._formDirty=!1,this._remoteChanged=!1,this._bindingsPending=null,this._rebuildLightState(),this._toast(this._tr("\u5DF2\u4FDD\u5B58\u7ED1\u5B9A","Links saved")),await this._flow("guide",c)}catch(c){this._toast(c.message||"Save bindings failed")}}}_renderRevisionsTab(t){let i=`<div class="tab-intro">${this._tr("\u6062\u590D\u65E7\u7248\u672C\u4F1A\u66FF\u6362\u5F53\u524D\u8349\u7A3F\u3002\u91CD\u65B0\u53D1\u5E03\u524D\uFF0C\u4EEA\u8868\u677F\u4E0A\u7684\u6237\u578B\u4E0D\u4F1A\u6539\u53D8\u3002","Browse saved snapshots and restore any previous revision back to draft.")}</div>`;if(!this._activePlanId){t.innerHTML=`${i}<section class="card"><h3>${this._tr("\u5386\u53F2\u7248\u672C","Revisions")}</h3><p style="color:var(--muted);font-size:12px">${this._tr("\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u5DF2\u4FDD\u5B58\u7684\u6237\u578B\u3002","Select a saved plan first.")}</p></section>`;return}let n=this._revisions.map(r=>`
      <div class="rev-row">
        <div><b>${k(r.revisionId)}</b> <span>${this._tr(`\uFF08\u7B2C ${r.planRevision} \u7248\uFF09`,`(v${r.planRevision})`)}</span><div style="font-size:11px;color:var(--muted)">${k(r.reason)} <time>${k((r.createdAt||"").slice(0,19).replace("T"," "))}</time></div></div>
        <button class="btn" data-restore="${k(r.revisionId)}">${this._tr("\u6062\u590D","Restore")}</button>
      </div>
    `).join("")||`<div style="color:var(--muted);font-size:12px">${this._tr("\u8FD8\u6CA1\u6709\u53EF\u6062\u590D\u7684\u7248\u672C\u3002","No revisions yet.")}</div>`;t.innerHTML=`${i}<section class="card"><h3>${this._tr("\u5386\u53F2\u7248\u672C","Revision History")}</h3>${n}</section>`,t.querySelectorAll("[data-restore]").forEach(r=>{r.onclick=async()=>{let a=r.dataset.restore,o=this._activePlanId;this._openConfirmModal({title:this._tr("\u6062\u590D\u5386\u53F2\u7248\u672C","Restore revision"),message:this._tr(`\u7528 ${a} \u66FF\u6362\u5F53\u524D\u8349\u7A3F\uFF1F\u5DF2\u53D1\u5E03\u7248\u672C\u4E0D\u53D7\u5F71\u54CD\u3002`,`Replace the draft with ${a}? The published version stays unchanged.`),confirmLabel:this._tr("\u6062\u590D\u4E3A\u8349\u7A3F","Restore draft"),onConfirm:async()=>{await this._commitPlanAction(o,"restore",{revision_id:a})&&this._toast(this._tr(`\u5DF2\u5C06 ${a} \u6062\u590D\u4E3A\u8349\u7A3F`,`Restored ${a} to draft`))}})}})}_renderToolsTab(t){let i=`<div class="tab-intro">${this._tr("\u5728\u4FEF\u89C6\u56FE\u4E2D\u5BF9\u7167\u539F\u56FE\u68C0\u67E5\u5C3A\u5BF8\uFF0C\u4E5F\u53EF\u4EE5\u5BFC\u5165\u6216\u5BFC\u51FA\u6237\u578B\u6587\u4EF6\u3002","Overlay your original floor plan locally to verify proportions, or import/export JSON & YAML.")}</div>`;t.innerHTML=`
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
    `;let n=()=>{let o=this.shadowRoot.getElementById("underlayLayer"),l=this.shadowRoot.getElementById("underlayImg");if(!this._underlayUrl){o.hidden=!0;return}o.hidden=!1,l.src=this._underlayUrl,l.style.opacity=String(this._underlayOpacity),l.style.transform=`scale(${this._underlayScale})`},r=t.querySelector("#underlayInput");t.querySelector("#pickUnderlayBtn").onclick=()=>r.click(),r.onchange=()=>{let o=r.files?.[0];o&&(this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=URL.createObjectURL(o),this._setView("top"),n(),this._renderToolsTab(t))},t.querySelector("#clearUnderlayBtn").onclick=()=>{this._underlayUrl&&URL.revokeObjectURL(this._underlayUrl),this._underlayUrl=null,n(),this._renderToolsTab(t)},t.querySelector("#underlayOp").oninput=o=>{this._underlayOpacity=parseFloat(o.target.value),n()},t.querySelector("#underlaySc").oninput=o=>{this._underlayScale=parseFloat(o.target.value),n()};let a=t.querySelector("#planFileInput");t.querySelector("#importBtn").onclick=()=>a.click(),a.onchange=async()=>{let o=a.files?.[0];if(!o)return;a.value="";let l=this._importRequest={},s=this._controller.plan,d=this._loadSeq;try{let{plan:p,validation:c}=await et(o);if(l!==this._importRequest||d!==this._loadSeq||s!==this._controller?.plan)return;if(!c.normalized)throw new Error(c.errors[0]?.message||"Invalid plan");let h=this._activePlanId||p.id||"imported_home",u={plan:{...p,id:h}};this._activePlanId?this._openConfirmModal({title:this._tr("\u5BFC\u5165\u6237\u578B","Import plan"),message:this._tr(`\u5C06\u6587\u4EF6\u5BFC\u5165\u300C${h}\u300D\u5E76\u66FF\u6362\u5F53\u524D\u8349\u7A3F\uFF1F`,`Import this file and replace the draft for "${h}"?`),confirmLabel:this._tr("\u5BFC\u5165\u5230\u8349\u7A3F","Import draft"),onConfirm:()=>this._commitPlanAction(h,"save_draft",u)}):(await this._hass.callWS({type:"house_control/plans/save_draft",plan_id:h,expected_revision:0,...u}),await this._refreshPlanList(),await this._loadHAPlan(h))}catch(p){l===this._importRequest&&this._toast(p.message||"Import failed")}},t.querySelector("#exportJsonBtn").onclick=()=>en(`${this._controller.plan.id}.json`,Se(this._controller.plan)),t.querySelector("#exportYamlBtn").onclick=()=>en(`${this._controller.plan.id}.yaml`,Me(this._controller.plan))}};customElements.get("house-control-panel")||customElements.define("house-control-panel",dt);
/*! Bundled license information:

js-yaml/dist/js-yaml.mjs:
  (*! js-yaml 4.1.1 https://github.com/nodeca/js-yaml @license MIT *)
*/
