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
*/
var ip=0,Ld=1,sp=2;var Yi=1,rp=2,Jr=3,Ii=0,On=1,Pn=2,oi=0,Kr=1,Jn=2,Dd=3,Nd=4,op=5;var tr=100,ap=101,lp=102,cp=103,hp=104,dp=200,up=201,fp=202,pp=203,Ud=204,Fd=205,mp=206,gp=207,xp=208,vp=209,yp=210,bp=211,_p=212,wp=213,Mp=214,Sl=0,El=1,Tl=2,Fr=3,Al=4,Rl=5,Cl=6,Il=7,Od=0,Sp=1,Ep=2,xi=0,ha=1,da=2,ua=3,Zi=4,fa=5,pa=6,ma=7;var kd=300,Ms=301,er=302,rc=303,oc=304,ga=306,ds=1e3,Si=1001,Pl=1002,yn=1003,Tp=1004;var xa=1005;var wn=1006,ac=1007;var Ss=1008;var Bn=1009,Bd=1010,zd=1011,jr=1012,lc=1013,vi=1014,ai=1015,hn=1016,cc=1017,hc=1018,Qr=1020,Hd=35902,Vd=35899,Gd=1021,Wd=1022,li=1023,Ti=1026,Es=1027,dc=1028,uc=1029,Ts=1030,fc=1031;var pc=1033,va=33776,ya=33777,ba=33778,_a=33779,mc=35840,gc=35841,xc=35842,vc=35843,yc=36196,bc=37492,_c=37496,wc=37488,Mc=37489,wa=37490,Sc=37491,Ec=37808,Tc=37809,Ac=37810,Rc=37811,Cc=37812,Ic=37813,Pc=37814,Lc=37815,Dc=37816,Nc=37817,Uc=37818,Fc=37819,Oc=37820,kc=37821,Bc=36492,zc=36494,Hc=36495,Vc=36283,Gc=36284,Ma=36285,Wc=36286;var Do=2300,Ll=2301,wl=2302,vd=2303,yd=2400,bd=2401,_d=2402;var Ap=3200;var Xc=0,Rp=1,yi="",Je="srgb",No="srgb-linear",Uo="linear",Fe="srgb";var Ml=7680;var Cp=519,Ip=512,Pp=513,Lp=514,qc=515,Dp=516,Np=517,$c=518,Up=519,Xd=35044,Yc=35048;var qd="300 es",mi=2e3,Or=2001;function ag(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function lg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fp(){let i=Fo("canvas");return i.style.display="block",i}var xf={},kr=null;function Oo(...i){let t="THREE."+i.shift();kr?kr("log",t,...i):console.log(t,...i)}function Op(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function de(...i){i=Op(i);let t="THREE."+i.shift();if(kr)kr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function me(...i){i=Op(i);let t="THREE."+i.shift();if(kr)kr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Vs(...i){let t=i.join(" ");t in xf||(xf[t]=!0,de(...i))}function kp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Bp={[Sl]:El,[Tl]:Cl,[Al]:Il,[Fr]:Rl,[El]:Sl,[Cl]:Tl,[Il]:Al,[Rl]:Fr},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vf=1234567,Nr=Math.PI/180,Gs=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function $d(i,t){return(i%t+t)%t}function cg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function hg(i,t,e){return i!==t?(e-i)/(t-i):0}function Io(i,t,e){return(1-e)*i+e*t}function dg(i,t,e,n){return Io(i,t,1-Math.exp(-e*n))}function ug(i,t=1){return t-Math.abs($d(i,t*2)-t)}function fg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function pg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function mg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function gg(i,t){return i+Math.random()*(t-i)}function xg(i){return i*(.5-Math.random())}function vg(i){i!==void 0&&(vf=i);let t=vf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yg(i){return i*Nr}function bg(i){return i*Gs}function _g(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function wg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*f,a*h,a*c);break;default:de("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Te={DEG2RAD:Nr,RAD2DEG:Gs,generateUUID:Ei,clamp:ye,euclideanModulo:$d,mapLinear:cg,inverseLerp:hg,lerp:Io,damp:dg,pingpong:ug,smoothstep:fg,smootherstep:pg,randInt:mg,randFloat:gg,randFloatSpread:xg,seededRandom:vg,degToRad:yg,radToDeg:bg,isPowerOfTwo:_g,ceilPowerOfTwo:wg,floorPowerOfTwo:Mg,setQuaternionFromProperEuler:Sg,normalize:Be,denormalize:pi},Ct=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ri=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],x=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==x){let p=l*d+c*f+h*x+u*_;p<0&&(d=-d,f=-f,x=-x,_=-_,p=-p);let g=1-a;if(p<.9995){let w=Math.acos(p),y=Math.sin(w);g=Math.sin(g*w)/y,a=Math.sin(a*w)/y,l=l*g+d*a,c=c*g+f*a,h=h*g+x*a,u=u*g+_*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+x*a,u=u*g+_*a;let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return t[e]=a*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-a*f,t[e+2]=c*x+h*f+a*d-l*u,t[e+3]=h*x-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xh=new L,yf=new Ri,ve=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],_=s[0],p=s[3],g=s[6],w=s[1],y=s[4],b=s[7],S=s[2],M=s[5],m=s[8];return r[0]=o*_+a*w+l*S,r[3]=o*p+a*y+l*M,r[6]=o*g+a*b+l*m,r[1]=c*_+h*w+u*S,r[4]=c*p+h*y+u*M,r[7]=c*g+h*b+u*m,r[2]=d*_+f*w+x*S,r[5]=d*p+f*y+x*M,r[8]=d*g+f*b+x*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,x=e*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qh.makeScale(t,e)),this}rotate(t){return Vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qh.makeRotation(-t)),this}translate(t,e){return Vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qh=new ve,bf=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eg(){let i={enabled:!0,workingColorSpace:No,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Fe&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Fe&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[No]:{primaries:t,whitePoint:n,transfer:Uo,toXYZ:bf,fromXYZ:_f,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:bf,fromXYZ:_f,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var Ae=Eg();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vr,Dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vr===void 0&&(vr=Fo("canvas")),vr.width=t.width,vr.height=t.height;let s=vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tg=0,Br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($h(s[o].image)):r.push($h(s[o]))}else r=$h(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $h(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}var Ag=0,Yh=new L,Fn=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Si,s=Si,r=wn,o=Ss,a=li,l=Bn,c=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Ei(),this.name="",this.source=new Br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Yh).x}get height(){return this.source.getSize(Yh).y}get depth(){return this.source.getSize(Yh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ds:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ds:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=kd;Fn.DEFAULT_ANISOTROPY=1;var Ne=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,b=(f+1)/2,S=(g+1)/2,M=(h+d)/4,m=(u+_)/4,v=(x+p)/4;return y>b&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=m/n):b>S?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=M/s,r=v/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=m/r,s=v/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-x)*(p-x)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(p-x)/w,this.y=(u-_)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nl=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new Fn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Br(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ko=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ul=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ee=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,x,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,x,_,p)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,x,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=x,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/yr.setFromMatrixColumn(t,0).length(),r=1/yr.setFromMatrixColumn(t,1).length(),o=1/yr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,x=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=x+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,_=c*u;e[0]=d+_*a,e[4]=x*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-x,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,x=a*h,_=a*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,x=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=x*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,x=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rg,t,Cg)}lookAt(t,e,n){let s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),os.crossVectors(n,Gn),os.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),os.crossVectors(n,Gn)),os.normalize(),qa.crossVectors(Gn,os),s[0]=os.x,s[4]=qa.x,s[8]=Gn.x,s[1]=os.y,s[5]=qa.y,s[9]=Gn.y,s[2]=os.z,s[6]=qa.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],_=n[6],p=n[10],g=n[14],w=n[3],y=n[7],b=n[11],S=n[15],M=s[0],m=s[4],v=s[8],E=s[12],R=s[1],I=s[5],D=s[9],O=s[13],U=s[2],z=s[6],B=s[10],N=s[14],Q=s[3],W=s[7],ct=s[11],q=s[15];return r[0]=o*M+a*R+l*U+c*Q,r[4]=o*m+a*I+l*z+c*W,r[8]=o*v+a*D+l*B+c*ct,r[12]=o*E+a*O+l*N+c*q,r[1]=h*M+u*R+d*U+f*Q,r[5]=h*m+u*I+d*z+f*W,r[9]=h*v+u*D+d*B+f*ct,r[13]=h*E+u*O+d*N+f*q,r[2]=x*M+_*R+p*U+g*Q,r[6]=x*m+_*I+p*z+g*W,r[10]=x*v+_*D+p*B+g*ct,r[14]=x*E+_*O+p*N+g*q,r[3]=w*M+y*R+b*U+S*Q,r[7]=w*m+y*I+b*z+S*W,r[11]=w*v+y*D+b*B+S*ct,r[15]=w*E+y*O+b*N+S*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],_=t[7],p=t[11],g=t[15],w=l*f-c*d,y=a*f-c*u,b=a*d-l*u,S=o*f-c*h,M=o*d-l*h,m=o*u-a*h;return e*(_*w-p*y+g*b)-n*(x*w-p*S+g*M)+s*(x*y-_*S+g*m)-r*(x*b-_*M+p*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],_=t[13],p=t[14],g=t[15],w=e*a-n*o,y=e*l-s*o,b=e*c-r*o,S=n*l-s*a,M=n*c-r*a,m=s*c-r*l,v=h*_-u*x,E=h*p-d*x,R=h*g-f*x,I=u*p-d*_,D=u*g-f*_,O=d*g-f*p,U=w*O-y*D+b*I+S*R-M*E+m*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return t[0]=(a*O-l*D+c*I)*z,t[1]=(s*D-n*O-r*I)*z,t[2]=(_*m-p*M+g*S)*z,t[3]=(d*M-u*m-f*S)*z,t[4]=(l*R-o*O-c*E)*z,t[5]=(e*O-s*R+r*E)*z,t[6]=(p*b-x*m-g*y)*z,t[7]=(h*m-d*b+f*y)*z,t[8]=(o*D-a*R+c*v)*z,t[9]=(n*R-e*D-r*v)*z,t[10]=(x*M-_*b+g*w)*z,t[11]=(u*b-h*M-f*w)*z,t[12]=(a*E-o*I-l*v)*z,t[13]=(e*I-n*E+s*v)*z,t[14]=(_*y-x*S-p*w)*z,t[15]=(h*S-u*y+d*w)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,x=r*u,_=o*h,p=o*u,g=a*u,w=l*c,y=l*h,b=l*u,S=n.x,M=n.y,m=n.z;return s[0]=(1-(_+g))*S,s[1]=(f+b)*S,s[2]=(x-y)*S,s[3]=0,s[4]=(f-b)*M,s[5]=(1-(d+g))*M,s[6]=(p+w)*M,s[7]=0,s[8]=(x+y)*m,s[9]=(p-w)*m,s[10]=(1-(d+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=yr.set(s[0],s[1],s[2]).length(),a=yr.set(s[4],s[5],s[6]).length(),l=yr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),di.copy(this);let c=1/o,h=1/a,u=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,e.setFromRotationMatrix(di),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=mi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),x,_;if(l)x=r/(o-r),_=o*r/(o-r);else if(a===mi)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Or)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=mi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),x,_;if(l)x=1/(o-r),_=o/(o-r);else if(a===mi)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===Or)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},yr=new L,di=new Ee,Rg=new L(0,0,0),Cg=new L(1,1,1),os=new L,qa=new L,Gn=new L,wf=new Ee,Mf=new Ri,qi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ig=0,Sf=new L,br=new Ri,Bi=new Ee,$a=new L,wo=new L,Pg=new L,Lg=new Ri,Ef=new L(1,0,0),Tf=new L(0,1,0),Af=new L(0,0,1),Rf={type:"added"},Dg={type:"removed"},_r={type:"childadded",child:null},Zh={type:"childremoved",child:null},ln=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new qi,n=new Ri,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ve}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(Ef,t)}rotateY(t){return this.rotateOnAxis(Tf,t)}rotateZ(t){return this.rotateOnAxis(Af,t)}translateOnAxis(t,e){return Sf.copy(t).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ef,t)}translateY(t){return this.translateOnAxis(Tf,t)}translateZ(t){return this.translateOnAxis(Af,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$a.copy(t):$a.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(wo,$a,this.up):Bi.lookAt($a,wo,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Bi),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rf),_r.child=t,this.dispatchEvent(_r),_r.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dg),Zh.child=t,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rf),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,Pg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,Lg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new L(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kt=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Ya={h:0,s:0,l:0};function Jh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=$d(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Jh(o,r,t+1/3),this.g=Jh(o,r,t),this.b=Jh(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=zp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Ae.workingToColorSpace(Cn.copy(this),t),Math.round(ye(Cn.r*255,0,255))*65536+Math.round(ye(Cn.g*255,0,255))*256+Math.round(ye(Cn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Je){Ae.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(Ya);let n=Io(as.h,Ya.h,e),s=Io(as.s,Ya.s,e),r=Io(as.l,Ya.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Bt;Bt.NAMES=zp;var Ws=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new L,zi=new L,Kh=new L,Hi=new L,wr=new L,Mr=new L,Cf=new L,jh=new L,Qh=new L,td=new L,ed=new Ne,nd=new Ne,id=new Ne,Wi=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ui.subVectors(s,e),zi.subVectors(n,e),Kh.subVectors(t,e);let o=ui.dot(ui),a=ui.dot(zi),l=ui.dot(Kh),c=zi.dot(zi),h=zi.dot(Kh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,x=(o*h-a*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ed.setScalar(0),nd.setScalar(0),id.setScalar(0),ed.fromBufferAttribute(t,e),nd.fromBufferAttribute(t,n),id.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ed,r.x),o.addScaledVector(nd,r.y),o.addScaledVector(id,r.z),o}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),zi.subVectors(t,e),ui.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ui.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,n),Mr.subVectors(r,n),jh.subVectors(t,n);let l=wr.dot(jh),c=Mr.dot(jh);if(l<=0&&c<=0)return e.copy(n);Qh.subVectors(t,s);let h=wr.dot(Qh),u=Mr.dot(Qh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(wr,o);td.subVectors(t,r);let f=wr.dot(td),x=Mr.dot(td);if(x>=0&&f<=x)return e.copy(r);let _=f*c-l*x;if(_<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(Mr,a);let p=h*x-f*u;if(p<=0&&u-h>=0&&f-x>=0)return Cf.subVectors(r,s),a=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(Cf,a);let g=1/(p+_+d);return o=_*g,a=d*g,e.copy(n).addScaledVector(wr,o).addScaledVector(Mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qe=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Za.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Za.copy(n.boundingBox)),Za.applyMatrix4(t.matrixWorld),this.union(Za)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mo),Ja.subVectors(this.max,Mo),Sr.subVectors(t.a,Mo),Er.subVectors(t.b,Mo),Tr.subVectors(t.c,Mo),ls.subVectors(Er,Sr),cs.subVectors(Tr,Er),ks.subVectors(Sr,Tr);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-ks.z,ks.y,ls.z,0,-ls.x,cs.z,0,-cs.x,ks.z,0,-ks.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-ks.y,ks.x,0];return!sd(e,Sr,Er,Tr,Ja)||(e=[1,0,0,0,1,0,0,0,1],!sd(e,Sr,Er,Tr,Ja))?!1:(Ka.crossVectors(ls,cs),e=[Ka.x,Ka.y,Ka.z],sd(e,Sr,Er,Tr,Ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new L,new L,new L,new L,new L,new L,new L,new L],fi=new L,Za=new qe,Sr=new L,Er=new L,Tr=new L,ls=new L,cs=new L,ks=new L,Mo=new L,Ja=new L,Ka=new L,Bs=new L;function sd(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bs.fromArray(i,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var an=new L,ja=new Ct,Ug=0,Oe=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ug++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xd,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ja.fromBufferAttribute(this,e),ja.applyMatrix3(t),this.setXY(e,ja.x,ja.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Bo=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zo=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fg=new qe,So=new L,rd=new L,In=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;So.subVectors(t,this.center);let e=So.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(So,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(So.copy(t.center).add(rd)),this.expandByPoint(So.copy(t.center).sub(rd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Og=0,ei=new Ee,od=new ln,Ar=new L,Wn=new qe,Eo=new qe,vn=new L,_e=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ag(t)?zo:Bo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ve().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return od.lookAt(t),od.updateMatrix(),this.applyMatrix4(od.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(Wn.min,Eo.min),Wn.expandByPoint(vn),vn.addVectors(Wn.max,Eo.max),Wn.expandByPoint(vn)):(Wn.expandByPoint(Eo.min),Wn.expandByPoint(Eo.max))}Wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vn.fromBufferAttribute(a,c),l&&(Ar.fromBufferAttribute(t,c),vn.add(Ar)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let v=0;v<n.count;v++)a[v]=new L,l[v]=new L;let c=new L,h=new L,u=new L,d=new Ct,f=new Ct,x=new Ct,_=new L,p=new L;function g(v,E,R){c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,R),d.fromBufferAttribute(r,v),f.fromBufferAttribute(r,E),x.fromBufferAttribute(r,R),h.sub(c),u.sub(c),f.sub(d),x.sub(d);let I=1/(f.x*x.y-x.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(I),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(I),a[v].add(_),a[E].add(_),a[R].add(_),l[v].add(p),l[E].add(p),l[R].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let v=0,E=w.length;v<E;++v){let R=w[v],I=R.start,D=R.count;for(let O=I,U=I+D;O<U;O+=3)g(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new L,b=new L,S=new L,M=new L;function m(v){S.fromBufferAttribute(s,v),M.copy(S);let E=a[v];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),b.crossVectors(M,E);let I=b.dot(l[v])<0?-1:1;o.setXYZW(v,y.x,y.y,y.z,I)}for(let v=0,E=w.length;v<E;++v){let R=w[v],I=R.start,D=R.count;for(let O=I,U=I+D;O<U;O+=3)m(t.getX(O+0)),m(t.getX(O+1)),m(t.getX(O+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let g=0;g<h;g++)d[x++]=c[f++]}return new Oe(d,h,u)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ho=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xd,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Un=new L,ii=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ad=new L,kg=new L,Bg=new ve,Xn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ad.subVectors(n,e).cross(kg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ad),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bg.getNormalMatrix(t),s=this.coplanarPoint(ad).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zg=0,Ci=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=Kr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ud,this.blendDst=Fd,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ml,this.stencilZFail=Ml,this.stencilZPass=Ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gi=new L,ld=new L,Qa=new L,tl=new L,Xs=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ld.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),tl.copy(this.origin).sub(ld);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qa),a=tl.dot(this.direction),l=-tl.dot(Qa),c=tl.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*l-a,d=o*a-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ld).addScaledVector(Qa,d),f}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,x=e.x-o.x,_=e.y-o.y,p=e.z-o.z,g=n.x-o.x,w=n.y-o.y,y=n.z-o.z,b=Math.abs(l),S=Math.abs(c),M=Math.abs(h),m,v,E,R,I,D,O,U,z,B,N,Q;if(b>=S&&b>=M?(E=l,D=u,z=x,Q=g,l>=0?(m=c,v=h,R=d,I=f,O=_,U=p,B=w,N=y):(m=h,v=c,R=f,I=d,O=p,U=_,B=y,N=w)):S>=M?(E=c,D=d,z=_,Q=w,c>=0?(m=h,v=l,R=f,I=u,O=p,U=x,B=y,N=g):(m=l,v=h,R=u,I=f,O=x,U=p,B=g,N=y)):(E=h,D=f,z=p,Q=y,h>=0?(m=l,v=c,R=u,I=d,O=x,U=_,B=g,N=w):(m=c,v=l,R=d,I=u,O=_,U=x,B=w,N=g)),E===0)return null;let W=m/E,ct=v/E,q=1/E,lt=R-W*D,rt=I-ct*D,kt=O-W*z,Pt=U-ct*z,Wt=B-W*Q,J=N-ct*Q,it=Wt*Pt-J*kt,Rt=lt*J-rt*Wt,Zt=kt*rt-Pt*lt;if(s){if(it<0||Rt<0||Zt<0)return null}else if((it<0||Rt<0||Zt<0)&&(it>0||Rt>0||Zt>0))return null;let Ft=it+Rt+Zt;if(Ft===0)return null;let tt=q*(it*D+Rt*z+Zt*Q);return(Ft>0?tt<0:tt>0)?null:this.at(tt/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=Od,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},If=new Ee,zs=new Xs,el=new In,Pf=new L,nl=new L,il=new L,sl=new L,cd=new L,rl=new L,Lf=new L,ol=new L,St=class extends ln{constructor(t=new _e,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(cd.fromBufferAttribute(u,t),o?rl.addScaledVector(cd,h):rl.addScaledVector(cd.sub(e),h))}e.add(rl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(el.containsPoint(zs.origin)===!1&&(zs.intersectSphere(el,Pf)===null||zs.origin.distanceToSquared(Pf)>(t.far-t.near)**2))&&(If.copy(r).invert(),zs.copy(t.ray).applyMatrix4(If),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let p=d[x],g=o[p.materialIndex],w=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=w,S=y;b<S;b+=3){let M=a.getX(b),m=a.getX(b+1),v=a.getX(b+2);s=al(this,g,t,n,c,h,u,M,m,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=x,g=_;p<g;p+=3){let w=a.getX(p),y=a.getX(p+1),b=a.getX(p+2);s=al(this,o,t,n,c,h,u,w,y,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let p=d[x],g=o[p.materialIndex],w=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=w,S=y;b<S;b+=3){let M=b,m=b+1,v=b+2;s=al(this,g,t,n,c,h,u,M,m,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=x,g=_;p<g;p+=3){let w=p,y=p+1,b=p+2;s=al(this,o,t,n,c,h,u,w,y,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Hg(i,t,e,n,s,r,o,a){let l;if(t.side===On?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ii,a),l===null)return null;ol.copy(a),ol.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ol);return c<e.near||c>e.far?null:{distance:c,point:ol.clone(),object:i}}function al(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,nl),i.getVertexPosition(l,il),i.getVertexPosition(c,sl);let h=Hg(i,t,e,n,nl,il,sl,Lf);if(h){let u=new L;Wi.getBarycoord(Lf,nl,il,sl,u),s&&(h.uv=Wi.getInterpolatedAttribute(s,a,l,c,u,new Ct)),r&&(h.uv1=Wi.getInterpolatedAttribute(r,a,l,c,u,new Ct)),o&&(h.normal=Wi.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Wi.getNormal(nl,il,sl,d.normal),h.face=d,h.barycoord=u}return h}var Vo=class extends Fn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=yn,h=yn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vr=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rr=new Ee,Df=new Ee,ll=[],Nf=new qe,Vg=new Ee,To=new St,Ao=new In,us=class extends St{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),Nf.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Nf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),Ao.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(n),t.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),Df.multiplyMatrices(n,Rr),To.matrixWorld=Df,To.raycast(t,ll);for(let o=0,a=ll.length;o<a;o++){let l=ll[o];l.instanceId=r,l.object=this,e.push(l)}ll.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vo(new Float32Array(s*this.count),s,this.count,dc,ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hs=new In,Gg=new Ct(.5,.5),cl=new L,Gr=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],_=r[9],p=r[10],g=r[11],w=r[12],y=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-o,f-h,g-x,S-w).normalize(),s[1].setComponents(c+o,f+h,g+x,S+w).normalize(),s[2].setComponents(c+a,f+u,g+_,S+y).normalize(),s[3].setComponents(c-a,f-u,g-_,S-y).normalize(),n)s[4].setComponents(l,d,p,b).normalize(),s[5].setComponents(c-l,f-d,g-p,S-b).normalize();else if(s[4].setComponents(c-l,f-d,g-p,S-b).normalize(),e===mi)s[5].setComponents(c+l,f+d,g+p,S+b).normalize();else if(e===Or)s[5].setComponents(l,d,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=Gg.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(cl.x=s.normal.x>0?t.max.x:t.min.x,cl.y=s.normal.y>0?t.max.y:t.min.y,cl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var si=class extends Ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fl=new L,Ol=new L,Uf=new Ee,Ro=new Xs,hl=new In,hd=new L,Ff=new L,Wr=class extends ln{constructor(t=new _e,e=new si){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fl.fromBufferAttribute(e,s-1),Ol.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fl.distanceTo(Ol);t.setAttribute("lineDistance",new ae(n,1))}else de("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,t.ray.intersectsSphere(hl)===!1)return;Uf.copy(s).invert(),Ro.copy(t.ray).applyMatrix4(Uf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let _=f,p=x-1;_<p;_+=c){let g=h.getX(_),w=h.getX(_+1),y=dl(this,t,Ro,l,g,w,_);y&&e.push(y)}if(this.isLineLoop){let _=h.getX(x-1),p=h.getX(f),g=dl(this,t,Ro,l,_,p,x-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let _=f,p=x-1;_<p;_+=c){let g=dl(this,t,Ro,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=dl(this,t,Ro,l,x-1,f,x-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Fl.fromBufferAttribute(a,s),Ol.fromBufferAttribute(a,r),e.distanceSqToSegment(Fl,Ol,hd,Ff)>n)return;hd.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(hd);if(!(c<t.near||c>t.far))return{distance:c,point:Ff.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Of=new L,kf=new L,gi=class extends Wr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Of.fromBufferAttribute(e,s),kf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Of.distanceTo(kf);t.setAttribute("lineDistance",new ae(n,1))}else de("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xr=class extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bf=new Ee,wd=new Xs,ul=new In,fl=new L,fs=class extends ln{constructor(t=new _e,e=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(s),ul.radius+=r,t.ray.intersectsSphere(ul)===!1)return;Bf.copy(s).invert(),wd.copy(t.ray).applyMatrix4(Bf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let x=d,_=f;x<_;x++){let p=c.getX(x);fl.fromBufferAttribute(u,p),zf(fl,p,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let x=d,_=f;x<_;x++)fl.fromBufferAttribute(u,x),zf(fl,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zf(i,t,e,n,s,r,o){let a=wd.distanceSqToPoint(i);if(a<e){let l=new L;wd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Go=class extends Fn{constructor(t=[],e=Ms,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cn=class extends Fn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ps=class extends Fn{constructor(t,e,n=vi,s,r,o,a=yn,l=yn,c,h=Ti,u=1){if(h!==Ti&&h!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},kl=class extends ps{constructor(t,e=vi,n=Ms,s,r,o=yn,a=yn,l,c=Ti){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wo=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},be=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function x(_,p,g,w,y,b,S,M,m,v,E){let R=b/m,I=S/v,D=b/2,O=S/2,U=M/2,z=m+1,B=v+1,N=0,Q=0,W=new L;for(let ct=0;ct<B;ct++){let q=ct*I-O;for(let lt=0;lt<z;lt++){let rt=lt*R-D;W[_]=rt*w,W[p]=q*y,W[g]=U,c.push(W.x,W.y,W.z),W[_]=0,W[p]=0,W[g]=M>0?1:-1,h.push(W.x,W.y,W.z),u.push(lt/m),u.push(1-ct/v),N+=1}}for(let ct=0;ct<v;ct++)for(let q=0;q<m;q++){let lt=d+q+z*ct,rt=d+q+z*(ct+1),kt=d+(q+1)+z*(ct+1),Pt=d+(q+1)+z*ct;l.push(lt,rt,Pt),l.push(rt,kt,Pt),Q+=6}a.addGroup(f,Q,E),f+=Q,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},qs=class i extends _e{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,x=n*2+r,_=s+1,p=new L,g=new L;for(let w=0;w<=x;w++){let y=0,b=0,S=0,M=0;if(w<=n){let E=w/n,R=E*Math.PI/2;b=-h-t*Math.cos(R),S=t*Math.sin(R),M=-t*Math.cos(R),y=E*u}else if(w<=n+r){let E=(w-n)/r;b=-h+E*e,S=t,M=0,y=u+E*d}else{let E=(w-n-r)/n,R=E*Math.PI/2;b=h+t*Math.sin(R),S=t*Math.cos(R),M=t*Math.sin(R),y=u+d+E*u}let m=Math.max(0,Math.min(1,y/f)),v=0;w===0?v=.5/s:w===x&&(v=-.5/s);for(let E=0;E<=s;E++){let R=E/s,I=R*Math.PI*2,D=Math.sin(I),O=Math.cos(I);g.x=-S*O,g.y=b,g.z=S*D,a.push(g.x,g.y,g.z),p.set(-S*O,M,S*D),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+v,m)}if(w>0){let E=(w-1)*_;for(let R=0;R<s;R++){let I=E+R,D=E+R+1,O=w*_+R,U=w*_+R+1;o.push(I,D,O),o.push(D,U,O)}}}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},$s=class i extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,h=new Ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ge=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,_=[],p=n/2,g=0;w(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(f,2));function w(){let b=new L,S=new L,M=0,m=(e-t)/n;for(let v=0;v<=r;v++){let E=[],R=v/r,I=R*(e-t)+t;for(let D=0;D<=s;D++){let O=D/s,U=O*l+a,z=Math.sin(U),B=Math.cos(U);S.x=I*z,S.y=-R*n+p,S.z=I*B,u.push(S.x,S.y,S.z),b.set(z,m,B).normalize(),d.push(b.x,b.y,b.z),f.push(O,1-R),E.push(x++)}_.push(E)}for(let v=0;v<s;v++)for(let E=0;E<r;E++){let R=_[E][v],I=_[E+1][v],D=_[E+1][v+1],O=_[E][v+1];(t>0||E!==0)&&(h.push(R,I,O),M+=3),(e>0||E!==r-1)&&(h.push(I,D,O),M+=3)}c.addGroup(g,M,0),g+=M}function y(b){let S=x,M=new Ct,m=new L,v=0,E=b===!0?t:e,R=b===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),x++;let I=x;for(let D=0;D<=s;D++){let U=D/s*l+a,z=Math.cos(U),B=Math.sin(U);m.x=E*B,m.y=p*R,m.z=E*z,u.push(m.x,m.y,m.z),d.push(0,R,0),M.x=z*.5+.5,M.y=B*.5*R+.5,f.push(M.x,M.y),x++}for(let D=0;D<s;D++){let O=S+D,U=I+D;b===!0?h.push(U,U+1,O):h.push(U+1,U,O),v+=3}c.addGroup(g,v,b===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ms=class i extends Ge{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bl=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let y=new L,b=new L,S=new L;for(let M=0;M<e.length;M+=3)f(e[M+0],y),f(e[M+1],b),f(e[M+2],S),l(y,b,S,w)}function l(w,y,b,S){let M=S+1,m=[];for(let v=0;v<=M;v++){m[v]=[];let E=w.clone().lerp(b,v/M),R=y.clone().lerp(b,v/M),I=M-v;for(let D=0;D<=I;D++)D===0&&v===M?m[v][D]=E:m[v][D]=E.clone().lerp(R,D/I)}for(let v=0;v<M;v++)for(let E=0;E<2*(M-v)-1;E++){let R=Math.floor(E/2);E%2===0?(d(m[v][R+1]),d(m[v+1][R]),d(m[v][R])):(d(m[v][R+1]),d(m[v+1][R+1]),d(m[v+1][R]))}}function c(w){let y=new L;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(w),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let w=new L;for(let y=0;y<r.length;y+=3){w.x=r[y+0],w.y=r[y+1],w.z=r[y+2];let b=p(w)/2/Math.PI+.5,S=g(w)/Math.PI+.5;o.push(b,1-S)}x(),u()}function u(){for(let w=0;w<o.length;w+=6){let y=o[w+0],b=o[w+2],S=o[w+4],M=Math.max(y,b,S),m=Math.min(y,b,S);M>.9&&m<.1&&(y<.2&&(o[w+0]+=1),b<.2&&(o[w+2]+=1),S<.2&&(o[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function f(w,y){let b=w*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function x(){let w=new L,y=new L,b=new L,S=new L,M=new Ct,m=new Ct,v=new Ct;for(let E=0,R=0;E<r.length;E+=9,R+=6){w.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),b.set(r[E+6],r[E+7],r[E+8]),M.set(o[R+0],o[R+1]),m.set(o[R+2],o[R+3]),v.set(o[R+4],o[R+5]),S.copy(w).add(y).add(b).divideScalar(3);let I=p(S);_(M,R+0,w,I),_(m,R+2,y,I),_(v,R+4,b,I)}}function _(w,y,b,S){S<0&&w.x===1&&(o[y]=w.x-1),b.x===0&&b.z===0&&(o[y]=S/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var pl=new L,ml=new L,dd=new L,gl=new Wi,Xo=class extends _e{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Nr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let x=0;x<l;x+=3){o?(c[0]=o.getX(x),c[1]=o.getX(x+1),c[2]=o.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:_,b:p,c:g}=gl;if(_.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),gl.getNormal(dd),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let w=0;w<3;w++){let y=(w+1)%3,b=u[w],S=u[y],M=gl[h[w]],m=gl[h[y]],v=`${b}_${S}`,E=`${S}_${b}`;E in d&&d[E]?(dd.dot(d[E].normal)<=r&&(f.push(M.x,M.y,M.z),f.push(m.x,m.y,m.z)),d[E]=null):v in d||(d[v]={index0:c[w],index1:c[y],normal:dd.clone()})}}for(let x in d)if(d[x]){let{index0:_,index1:p}=d[x];pl.fromBufferAttribute(a,_),ml.fromBufferAttribute(a,p),f.push(pl.x,pl.y,pl.z),f.push(ml.x,ml.y,ml.z)}this.setAttribute("position",new ae(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ct:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new Ee;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ye(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qr=class extends qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zl=class extends qr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yd(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Hf=new L,Vf=new L,ud=new Yd,fd=new Yd,pd=new Yd,gs=class extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Vf.subVectors(s[0],s[1]).add(s[0]),c=Vf);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),x<1e-4&&(x=_),p<1e-4&&(p=_),ud.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,_,p),fd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,_,p),pd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,_,p)}else this.curveType==="catmullrom"&&(ud.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),fd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),pd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ud.calc(l),fd.calc(l),pd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Wg(i,t){let e=1-i;return e*e*t}function Xg(i,t){return 2*(1-i)*i*t}function qg(i,t){return i*i*t}function Po(i,t,e,n){return Wg(i,t)+Xg(i,e)+qg(i,n)}function $g(i,t){let e=1-i;return e*e*e*t}function Yg(i,t){let e=1-i;return 3*e*e*i*t}function Zg(i,t){return 3*(1-i)*i*i*t}function Jg(i,t){return i*i*i*t}function Lo(i,t,e,n,s){return $g(i,t)+Yg(i,e)+Zg(i,n)+Jg(i,s)}var qo=class extends qn{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lo(t,s.x,r.x,o.x,a.x),Lo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hl=class extends qn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lo(t,s.x,r.x,o.x,a.x),Lo(t,s.y,r.y,o.y,a.y),Lo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$o=class extends qn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vl=class extends qn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends qn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Po(t,s.x,r.x,o.x),Po(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends qn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Po(t,s.x,r.x,o.x),Po(t,s.y,r.y,o.y),Po(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Gf(a,l.x,c.x,h.x,u.x),Gf(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},Gl=Object.freeze({__proto__:null,ArcCurve:zl,CatmullRomCurve3:gs,CubicBezierCurve:qo,CubicBezierCurve3:Hl,EllipseCurve:qr,LineCurve:$o,LineCurve3:Vl,QuadraticBezierCurve:Yo,QuadraticBezierCurve3:Zo,SplineCurve:Jo}),Wl=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Gl[s.type]().fromJSON(s))}return this}},Ko=class extends Wl{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $o(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Yo(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new qo(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s),new Ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Jo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new qr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ri=class extends Ko{constructor(t){super(t),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ko().fromJSON(s))}return this}};function Kg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Hp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=nx(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=i[d],x=i[d+1];f<a&&(a=f),x<l&&(l=x),f>h&&(h=f),x>u&&(u=x)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return jo(r,o,e,a,l,c,0),o}function Hp(i,t,e,n,s){let r;if(s===fx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Wf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Wf(o/n|0,i[o],i[o+1],r);return r&&$r(r,r.next)&&(ta(r),r=r.next),r}function Ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($r(e,e.next)||tn(e.prev,e,e.next)===0)){if(ta(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function jo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&ax(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Qg(i,n,s,r):jg(i)){t.push(l.i,i.i,c.i),ta(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=tx(Ys(i),t),jo(i,t,e,n,s,r,2)):o===2&&ex(i,t,e,n,s,r):jo(Ys(i),t,e,n,s,r,1);break}}}function jg(i){let t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&Co(s,a,r,l,o,c,x.x,x.y)&&tn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Qg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(tn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),x=Math.min(h,u,d),_=Math.max(a,l,c),p=Math.max(h,u,d),g=Md(f,x,t,e,n),w=Md(_,p,t,e,n),y=i.prevZ,b=i.nextZ;for(;y&&y.z>=g&&b&&b.z<=w;){if(y.x>=f&&y.x<=_&&y.y>=x&&y.y<=p&&y!==s&&y!==o&&Co(a,h,l,u,c,d,y.x,y.y)&&tn(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=f&&b.x<=_&&b.y>=x&&b.y<=p&&b!==s&&b!==o&&Co(a,h,l,u,c,d,b.x,b.y)&&tn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=_&&y.y>=x&&y.y<=p&&y!==s&&y!==o&&Co(a,h,l,u,c,d,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=w;){if(b.x>=f&&b.x<=_&&b.y>=x&&b.y<=p&&b!==s&&b!==o&&Co(a,h,l,u,c,d,b.x,b.y)&&tn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function tx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!$r(n,s)&&Gp(n,e,e.next,s)&&Qo(n,s)&&Qo(s,n)&&(t.push(n.i,e.i,s.i),ta(e),ta(e.next),e=i=s),e=e.next}while(e!==i);return Ys(e)}function ex(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hx(o,a)){let l=Wp(o,a);o=Ys(o,o.next),l=Ys(l,l.next),jo(o,t,e,n,s,r,0),jo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function nx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Hp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(cx(c))}s.sort(ix);for(let r=0;r<s.length;r++)e=sx(s[r],e);return e}function ix(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function sx(i,t){let e=rx(i,t);if(!e)return t;let n=Wp(e,i);return Ys(n,n.next),Ys(e,e.next)}function rx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if($r(i,e))return e;do{if($r(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Vp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Qo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&ox(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function ox(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function ax(i,t,e,n){let s=i;do s.z===0&&(s.z=Md(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lx(s)}function lx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Md(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Co(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Vp(i,t,e,n,s,r,o,a)}function hx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dx(i,t)&&(Qo(i,t)&&Qo(t,i)&&ux(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||$r(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $r(i,t){return i.x===t.x&&i.y===t.y}function Gp(i,t,e,n){let s=vl(tn(i,t,e)),r=vl(tn(i,t,n)),o=vl(tn(e,n,i)),a=vl(tn(e,n,t));return!!(s!==r&&o!==a||s===0&&xl(i,e,t)||r===0&&xl(i,n,t)||o===0&&xl(e,i,n)||a===0&&xl(e,t,n))}function xl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vl(i){return i>0?1:i<0?-1:0}function dx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Gp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qo(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function ux(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Wp(i,t){let e=Sd(i.i,i.x,i.y),n=Sd(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wf(i,t,e,n){let s=Sd(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ed=class{static triangulate(t,e,n=2){return Kg(t,e,n)}},ni=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Xf(t),qf(n,t);let o=t.length;e.forEach(Xf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,qf(n,e[l]);let a=Ed.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Xf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function qf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var $i=class i extends _e{constructor(t=new ri([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:px,y,b=!1,S,M,m,v;if(g){y=g.getSpacedPoints(h),b=!0,d=!1;let gt=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,gt),M=new L,m=new L,v=new L}d||(p=0,f=0,x=0,_=0);let E=a.extractPoints(c),R=E.shape,I=E.holes;if(!ni.isClockWise(R)){R=R.reverse();for(let gt=0,Mt=I.length;gt<Mt;gt++){let bt=I[gt];ni.isClockWise(bt)&&(I[gt]=bt.reverse())}}function O(gt){let bt=10000000000000001e-36,It=gt[0];for(let K=1;K<=gt.length;K++){let Tt=K%gt.length,xt=gt[Tt],Vt=xt.x-It.x,Gt=xt.y-It.y,k=Vt*Vt+Gt*Gt,se=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(It.x),Math.abs(It.y)),Z=bt*se*se;if(k<=Z){gt.splice(Tt,1),K--;continue}It=xt}}O(R),I.forEach(O);let U=I.length,z=R;for(let gt=0;gt<U;gt++){let Mt=I[gt];R=R.concat(Mt)}function B(gt,Mt,bt){return Mt||me("ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(Mt,bt)}let N=R.length;function Q(gt,Mt,bt){let It,K,Tt,xt=gt.x-Mt.x,Vt=gt.y-Mt.y,Gt=bt.x-gt.x,k=bt.y-gt.y,se=xt*xt+Vt*Vt,Z=xt*k-Vt*Gt;if(Math.abs(Z)>Number.EPSILON){let P=Math.sqrt(se),T=Math.sqrt(Gt*Gt+k*k),F=Mt.x-Vt/P,G=Mt.y+xt/P,Y=bt.x-k/T,wt=bt.y+Gt/T,vt=((Y-F)*k-(wt-G)*Gt)/(xt*k-Vt*Gt);It=F+xt*vt-gt.x,K=G+Vt*vt-gt.y;let nt=It*It+K*K;if(nt<=2)return new Ct(It,K);Tt=Math.sqrt(nt/2)}else{let P=!1;xt>Number.EPSILON?Gt>Number.EPSILON&&(P=!0):xt<-Number.EPSILON?Gt<-Number.EPSILON&&(P=!0):Math.sign(Vt)===Math.sign(k)&&(P=!0),P?(It=-Vt,K=xt,Tt=Math.sqrt(se)):(It=xt,K=Vt,Tt=Math.sqrt(se/2))}return new Ct(It/Tt,K/Tt)}let W=[];for(let gt=0,Mt=z.length,bt=Mt-1,It=gt+1;gt<Mt;gt++,bt++,It++)bt===Mt&&(bt=0),It===Mt&&(It=0),W[gt]=Q(z[gt],z[bt],z[It]);let ct=[],q,lt=W.concat();for(let gt=0,Mt=U;gt<Mt;gt++){let bt=I[gt];q=[];for(let It=0,K=bt.length,Tt=K-1,xt=It+1;It<K;It++,Tt++,xt++)Tt===K&&(Tt=0),xt===K&&(xt=0),q[It]=Q(bt[It],bt[Tt],bt[xt]);ct.push(q),lt=lt.concat(q)}let rt;if(p===0)rt=ni.triangulateShape(z,I);else{let gt=[],Mt=[];for(let bt=0;bt<p;bt++){let It=bt/p,K=f*Math.cos(It*Math.PI/2),Tt=x*Math.sin(It*Math.PI/2)+_;for(let xt=0,Vt=z.length;xt<Vt;xt++){let Gt=B(z[xt],W[xt],Tt);Rt(Gt.x,Gt.y,-K),It===0&&gt.push(Gt)}for(let xt=0,Vt=U;xt<Vt;xt++){let Gt=I[xt];q=ct[xt];let k=[];for(let se=0,Z=Gt.length;se<Z;se++){let P=B(Gt[se],q[se],Tt);Rt(P.x,P.y,-K),It===0&&k.push(P)}It===0&&Mt.push(k)}}rt=ni.triangulateShape(gt,Mt)}let kt=rt.length,Pt=x+_;for(let gt=0;gt<N;gt++){let Mt=d?B(R[gt],lt[gt],Pt):R[gt];b?(m.copy(S.normals[0]).multiplyScalar(Mt.x),M.copy(S.binormals[0]).multiplyScalar(Mt.y),v.copy(y[0]).add(m).add(M),Rt(v.x,v.y,v.z)):Rt(Mt.x,Mt.y,0)}for(let gt=1;gt<=h;gt++)for(let Mt=0;Mt<N;Mt++){let bt=d?B(R[Mt],lt[Mt],Pt):R[Mt];b?(m.copy(S.normals[gt]).multiplyScalar(bt.x),M.copy(S.binormals[gt]).multiplyScalar(bt.y),v.copy(y[gt]).add(m).add(M),Rt(v.x,v.y,v.z)):Rt(bt.x,bt.y,u/h*gt)}for(let gt=p-1;gt>=0;gt--){let Mt=gt/p,bt=f*Math.cos(Mt*Math.PI/2),It=x*Math.sin(Mt*Math.PI/2)+_;for(let K=0,Tt=z.length;K<Tt;K++){let xt=B(z[K],W[K],It);Rt(xt.x,xt.y,u+bt)}for(let K=0,Tt=I.length;K<Tt;K++){let xt=I[K];q=ct[K];for(let Vt=0,Gt=xt.length;Vt<Gt;Vt++){let k=B(xt[Vt],q[Vt],It);b?Rt(k.x,k.y+y[h-1].y,y[h-1].x+bt):Rt(k.x,k.y,u+bt)}}}Wt(),J();function Wt(){let gt=s.length/3;if(d){let Mt=0,bt=N*Mt;for(let It=0;It<kt;It++){let K=rt[It];Zt(K[2]+bt,K[1]+bt,K[0]+bt)}Mt=h+p*2,bt=N*Mt;for(let It=0;It<kt;It++){let K=rt[It];Zt(K[0]+bt,K[1]+bt,K[2]+bt)}}else{for(let Mt=0;Mt<kt;Mt++){let bt=rt[Mt];Zt(bt[2],bt[1],bt[0])}for(let Mt=0;Mt<kt;Mt++){let bt=rt[Mt];Zt(bt[0]+N*h,bt[1]+N*h,bt[2]+N*h)}}n.addGroup(gt,s.length/3-gt,0)}function J(){let gt=s.length/3,Mt=0;it(z,Mt),Mt+=z.length;for(let bt=0,It=I.length;bt<It;bt++){let K=I[bt];it(K,Mt),Mt+=K.length}n.addGroup(gt,s.length/3-gt,1)}function it(gt,Mt){let bt=gt.length;for(;--bt>=0;){let It=bt,K=bt-1;K<0&&(K=gt.length-1);for(let Tt=0,xt=h+p*2;Tt<xt;Tt++){let Vt=N*Tt,Gt=N*(Tt+1),k=Mt+It+Vt,se=Mt+K+Vt,Z=Mt+K+Gt,P=Mt+It+Gt;Ft(k,se,Z,P)}}}function Rt(gt,Mt,bt){l.push(gt),l.push(Mt),l.push(bt)}function Zt(gt,Mt,bt){tt(gt),tt(Mt),tt(bt);let It=s.length/3,K=w.generateTopUV(n,s,It-3,It-2,It-1);ne(K[0]),ne(K[1]),ne(K[2])}function Ft(gt,Mt,bt,It){tt(gt),tt(Mt),tt(It),tt(Mt),tt(bt),tt(It);let K=s.length/3,Tt=w.generateSideWallUV(n,s,K-6,K-3,K-2,K-1);ne(Tt[0]),ne(Tt[1]),ne(Tt[3]),ne(Tt[1]),ne(Tt[2]),ne(Tt[3])}function tt(gt){s.push(l[gt*3+0]),s.push(l[gt*3+1]),s.push(l[gt*3+2])}function ne(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return mx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Gl[s.type]().fromJSON(s)),new i(n,t.options)}},px={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Ct(r,o),new Ct(a,l),new Ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],x=t[s*3+2],_=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ct(o,1-l),new Ct(c,1-u),new Ct(d,1-x),new Ct(_,1-g)]:[new Ct(a,1-l),new Ct(h,1-u),new Ct(f,1-x),new Ct(p,1-g)]}};function mx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ea=class i extends Bl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Mn=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],x=[],_=[],p=[];for(let g=0;g<h;g++){let w=g*d-o;for(let y=0;y<c;y++){let b=y*u-r;x.push(b,-w,0),_.push(0,0,1),p.push(y/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<a;w++){let y=w+c*g,b=w+c*(g+1),S=w+1+c*(g+1),M=w+1+c*g;f.push(y,b,M),f.push(b,S,M)}this.setIndex(f),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zs=class i extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new L,x=new Ct;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let g=r+p/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let _=0;_<s;_++){let p=_*(n+1);for(let g=0;g<n;g++){let w=g+p,y=w,b=w+n+1,S=w+n+2,M=w+1;a.push(y,b,M),a.push(b,S,M)}}this.setIndex(a),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},na=class i extends _e{constructor(t=new ri([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ae(s,3)),this.setAttribute("normal",new ae(r,3)),this.setAttribute("uv",new ae(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,x=d.holes;ni.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=x.length;p<g;p++){let w=x[p];ni.isClockWise(w)===!0&&(x[p]=w.reverse())}let _=ni.triangulateShape(f,x);for(let p=0,g=x.length;p<g;p++){let w=x[p];f=f.concat(w)}for(let p=0,g=f.length;p<g;p++){let w=f[p];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let p=0,g=_.length;p<g;p++){let w=_[p],y=w[0]+u,b=w[1]+u,S=w[2]+u;n.push(y,b,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return gx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function gx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ze=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,d=new L,f=[],x=[],_=[],p=[];for(let g=0;g<=n;g++){let w=[],y=g/n,b=o+y*a,S=t*Math.cos(b),M=Math.sqrt(t*t-S*S),m=0;g===0&&o===0?m=.5/e:g===n&&l===Math.PI&&(m=-.5/e);for(let v=0;v<=e;v++){let E=v/e,R=s+E*r;u.x=-M*Math.cos(R),u.y=S,u.z=M*Math.sin(R),x.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(E+m,1-y),w.push(c++)}h.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){let y=h[g][w+1],b=h[g][w],S=h[g+1][w],M=h[g+1][w+1];(g!==0||o>0)&&f.push(y,b,M),(g!==n-1||l<Math.PI)&&f.push(b,S,M)}this.setIndex(f),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $n=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new L,f=new L,x=new L;for(let _=0;_<=n;_++){let p=o+_/n*a;for(let g=0;g<=s;g++){let w=g/s*r;f.x=(t+e*Math.cos(p))*Math.cos(w),f.y=(t+e*Math.cos(p))*Math.sin(w),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(w),d.y=t*Math.sin(w),x.subVectors(f,d).normalize(),h.push(x.x,x.y,x.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,w=(s+1)*(_-1)+p-1,y=(s+1)*(_-1)+p,b=(s+1)*_+p;l.push(g,w,b),l.push(w,y,b)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Js=class i extends _e{constructor(t=new Zo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new Ct,h=new L,u=[],d=[],f=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(f,2));function _(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),w(),g()}function p(y){h=t.getPointAt(y/e,h);let b=o.normals[y],S=o.binormals[y];for(let M=0;M<=s;M++){let m=M/s*Math.PI*2,v=Math.sin(m),E=-Math.cos(m);l.x=E*b.x+v*S.x,l.y=E*b.y+v*S.y,l.z=E*b.z+v*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=e;y++)for(let b=1;b<=s;b++){let S=(s+1)*(y-1)+(b-1),M=(s+1)*y+(b-1),m=(s+1)*y+b,v=(s+1)*(y-1)+b;x.push(S,M,v),x.push(M,m,v)}}function w(){for(let y=0;y<=e;y++)for(let b=0;b<=s;b++)c.x=y/e,c.y=b/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Gl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ia=class extends _e{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new L,r=new L;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let x=d,_=d+f;x<_;x+=3)for(let p=0;p<3;p++){let g=a.getX(x+p),w=a.getX(x+(p+1)%3);s.fromBufferAttribute(o,g),r.fromBufferAttribute(o,w),$f(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),$f(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ae(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function $f(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function nr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Yf(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Yf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ln(i){let t={};for(let e=0;e<i.length;e++){let n=nr(i[e]);for(let s in n)t[s]=n[s]}return t}function Yf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var ci={clone:nr,merge:Ln},vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vx,this.fragmentShader=yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=xx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yr=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xe=class extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xl=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ql=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function md(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$l=class extends xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yd,endingEnd:yd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bd:r=t,a=2*e-n;break;case _d:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bd:o=t,l=2*n-e;break;case _d:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),_=x*x,p=_*x,g=-d*p+2*d*_-d*x,w=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*x+1,y=(-1-f)*p+(1.5+f)*_+.5*x,b=f*p-f*_;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+w*o[c+S]+y*o[l+S]+b*o[u+S];return r}},Yl=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Zl=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jl=class extends xs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(s-e),_=1-x;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*x;return r}let d=a*2,f=t-1;for(let x=0;x!==a;++x){let _=o[c+x],p=o[l+x],g=f*d+x*2,w=u[g],y=u[g+1],b=t*d+x*2,S=h[b],M=h[b+1],m=_x(n,e,w,S,s);r[x]=Xp(m,_,y,M,p)}return r}};function Xp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function bx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _x(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Xp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=bx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cr(e,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cr(t.times,Array),values:Cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),md(t.settings)&&(n.settings={inTangents:Cr(t.settings.inTangents,Array),outTangents:Cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Do:e=this.InterpolantFactoryMethodDiscrete;break;case Ll:e=this.InterpolantFactoryMethodLinear;break;case wl:e=this.InterpolantFactoryMethodSmooth;break;case vd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return de("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return Ll;case this.InterpolantFactoryMethodSmooth:return wl;case this.InterpolantFactoryMethodBezier:return vd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;md(this.settings)&&(Zf(this.settings.inTangents,t),Zf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(me("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){me("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){me("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&lg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){me("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let _=e[u+x];if(_!==e[d+x]||_!==e[f+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,md(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Ll;var vs=class extends Yn{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Do;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="color";var jl=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};jl.prototype.ValueTypeName="number";var Ql=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ri.slerpFlat(r,0,o,c-a,o,c,l);return r}},sa=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Yn{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Do;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="vector";var ec=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qp=new ec,nc=class{constructor(t){this.manager=t!==void 0?t:qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},js=class extends Ks{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},gd=new Ee,Jf=new L,Kf=new L,Zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Jf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jf),Kf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){gd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(gd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Or||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(gd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yl=new L,bl=new Ri,Mi=new L,ra=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yl,bl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,bl,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(yl,bl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,bl,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new L,jf=new Ct,Qf=new Ct,rn=class extends ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,jf,Qf),e.subVectors(Qf,jf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Td=class extends Zr{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Gs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},oa=class extends Ks{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Td}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Ad=class extends Zr{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},Zn=class extends Ks{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ad}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},bs=class extends ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rd=class extends Zr{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_s=class extends Ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Rd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var aa=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ir=-90,Pr=1,ic=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Ir,Pr,t,e);s.layers=this.layers,this.add(s);let r=new rn(Ir,Pr,t,e);r.layers=this.layers,this.add(r);let o=new rn(Ir,Pr,t,e);o.layers=this.layers,this.add(o);let a=new rn(Ir,Pr,t,e);a.layers=this.layers,this.add(a);let l=new rn(Ir,Pr,t,e);l.layers=this.layers,this.add(l);let c=new rn(Ir,Pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},sc=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},la=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=wx.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function wx(){this._document.hidden===!1&&this.reset()}var Jd="\\[\\]\\.:\\/",Mx=new RegExp("["+Jd+"]","g"),Kd="[^"+Jd+"]",Sx="[^"+Jd.replace("\\.","")+"]",Ex=/((?:WC+[\/:])*)/.source.replace("WC",Kd),Tx=/(WCOD+)?/.source.replace("WCOD",Sx),Ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kd),Rx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kd),Cx=new RegExp("^"+Ex+Tx+Ax+Rx+"$"),Ix=["material","materials","bones","map"],Cd=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mx,"")}static parseTrackName(t){let e=Cx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;me("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Cd;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qM=new Float32Array(1);var ws=class extends Ho{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var tp=new Ee,Qs=class{constructor(t,e,n=0,s=1/0){this.ray=new Xs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return tp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tp),this}intersectObject(t,e=!0,n=[]){return Id(t,this,n,e),n.sort(ep),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Id(t[s],this,n,e);return n.sort(ep),n}};function ep(i,t){return i.distance-t.distance}function Id(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Id(r[o],t,e,!0)}}var Pd=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var np=new L,_l=new L,Lr=new L,Dr=new L,xd=new L,Px=new L,Lx=new L,ca=class{constructor(t=new L,e=new L){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){np.subVectors(t,this.start),_l.subVectors(this.end,this.start);let n=_l.dot(_l);if(n===0)return 0;let r=_l.dot(np)/n;return e&&(r=ye(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Px,n=Lx){let s=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,h=t.end;Lr.subVectors(c,a),Dr.subVectors(h,l),xd.subVectors(a,l);let u=Lr.dot(Lr),d=Dr.dot(Dr),f=Dr.dot(xd);if(u<=s&&d<=s)return e.copy(a),n.copy(l),e.sub(n),e.dot(e);if(u<=s)r=0,o=f/d,o=ye(o,0,1);else{let x=Lr.dot(xd);if(d<=s)o=0,r=ye(-x/u,0,1);else{let _=Lr.dot(Dr),p=u*d-_*_;p!==0?r=ye((_*f-x*d)/p,0,1):r=0,o=(_*r+f)/d,o<0?(o=0,r=ye(-x/u,0,1)):o>1&&(o=1,r=ye((_-x)/u,0,1))}}return e.copy(a).addScaledVector(Lr,r),n.copy(l).addScaledVector(Dr,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function jd(i,t,e,n){let s=Dx(n);switch(e){case Gd:return i*t;case dc:return i*t/s.components*s.byteLength;case uc:return i*t/s.components*s.byteLength;case Ts:return i*t*2/s.components*s.byteLength;case fc:return i*t*2/s.components*s.byteLength;case Wd:return i*t*3/s.components*s.byteLength;case li:return i*t*4/s.components*s.byteLength;case pc:return i*t*4/s.components*s.byteLength;case va:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:case vc:return Math.max(i,16)*Math.max(t,8)/4;case mc:case xc:return Math.max(i,8)*Math.max(t,8)/2;case yc:case bc:case wc:case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _c:case wa:case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bc:case zc:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ma:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dx(i){switch(i){case Bn:case Bd:return{byteLength:1,components:1};case jr:case zd:case hn:return{byteLength:2,components:1};case cc:case hc:return{byteLength:2,components:4};case vi:case lc:case ai:return{byteLength:4,components:1};case Hd:case Vd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function pm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kx(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],_=u[f];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Bx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$x=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,jx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Qx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,lv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,hv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,dv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mv="gl_FragColor = linearToOutputTexel( gl_FragColor );",gv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_v=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ev=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Av=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Pv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Lv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ov=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,kv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hv=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Vv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$v=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Zv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ty=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ny=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ay=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ly=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,py=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,my=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,by=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,My=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ty=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ay=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ry=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ly=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ny=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ky=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,By=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,$y=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Yy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ky=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ib=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,sb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ob=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ab=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,db=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ub=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,pb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Se={alphahash_fragment:Bx,alphahash_pars_fragment:zx,alphamap_fragment:Hx,alphamap_pars_fragment:Vx,alphatest_fragment:Gx,alphatest_pars_fragment:Wx,aomap_fragment:Xx,aomap_pars_fragment:qx,batching_pars_vertex:$x,batching_vertex:Yx,begin_vertex:Zx,beginnormal_vertex:Jx,bsdfs:Kx,iridescence_fragment:jx,bumpmap_pars_fragment:Qx,clipping_planes_fragment:tv,clipping_planes_pars_fragment:ev,clipping_planes_pars_vertex:nv,clipping_planes_vertex:iv,color_fragment:sv,color_pars_fragment:rv,color_pars_vertex:ov,color_vertex:av,common:lv,cube_uv_reflection_fragment:cv,defaultnormal_vertex:hv,displacementmap_pars_vertex:dv,displacementmap_vertex:uv,emissivemap_fragment:fv,emissivemap_pars_fragment:pv,colorspace_fragment:mv,colorspace_pars_fragment:gv,envmap_fragment:xv,envmap_common_pars_fragment:vv,envmap_pars_fragment:yv,envmap_pars_vertex:bv,envmap_physical_pars_fragment:Pv,envmap_vertex:_v,fog_vertex:wv,fog_pars_vertex:Mv,fog_fragment:Sv,fog_pars_fragment:Ev,gradientmap_pars_fragment:Tv,lightmap_pars_fragment:Av,lights_lambert_fragment:Rv,lights_lambert_pars_fragment:Cv,lights_pars_begin:Iv,lights_toon_fragment:Lv,lights_toon_pars_fragment:Dv,lights_phong_fragment:Nv,lights_phong_pars_fragment:Uv,lights_physical_fragment:Fv,lights_physical_pars_fragment:Ov,lights_fragment_begin:kv,lights_fragment_maps:Bv,lights_fragment_end:zv,lightprobes_pars_fragment:Hv,logdepthbuf_fragment:Vv,logdepthbuf_pars_fragment:Gv,logdepthbuf_pars_vertex:Wv,logdepthbuf_vertex:Xv,map_fragment:qv,map_pars_fragment:$v,map_particle_fragment:Yv,map_particle_pars_fragment:Zv,metalnessmap_fragment:Jv,metalnessmap_pars_fragment:Kv,morphinstance_vertex:jv,morphcolor_vertex:Qv,morphnormal_vertex:ty,morphtarget_pars_vertex:ey,morphtarget_vertex:ny,normal_fragment_begin:iy,normal_fragment_maps:sy,normal_pars_fragment:ry,normal_pars_vertex:oy,normal_vertex:ay,normalmap_pars_fragment:ly,clearcoat_normal_fragment_begin:cy,clearcoat_normal_fragment_maps:hy,clearcoat_pars_fragment:dy,iridescence_pars_fragment:uy,opaque_fragment:fy,packing:py,premultiplied_alpha_fragment:my,project_vertex:gy,dithering_fragment:xy,dithering_pars_fragment:vy,roughnessmap_fragment:yy,roughnessmap_pars_fragment:by,shadowmap_pars_fragment:_y,shadowmap_pars_vertex:wy,shadowmap_vertex:My,shadowmask_pars_fragment:Sy,skinbase_vertex:Ey,skinning_pars_vertex:Ty,skinning_vertex:Ay,skinnormal_vertex:Ry,specularmap_fragment:Cy,specularmap_pars_fragment:Iy,tonemapping_fragment:Py,tonemapping_pars_fragment:Ly,transmission_fragment:Dy,transmission_pars_fragment:Ny,uv_pars_fragment:Uy,uv_pars_vertex:Fy,uv_vertex:Oy,worldpos_vertex:ky,background_vert:By,background_frag:zy,backgroundCube_vert:Hy,backgroundCube_frag:Vy,cube_vert:Gy,cube_frag:Wy,depth_vert:Xy,depth_frag:qy,distance_vert:$y,distance_frag:Yy,equirect_vert:Zy,equirect_frag:Jy,linedashed_vert:Ky,linedashed_frag:jy,meshbasic_vert:Qy,meshbasic_frag:tb,meshlambert_vert:eb,meshlambert_frag:nb,meshmatcap_vert:ib,meshmatcap_frag:sb,meshnormal_vert:rb,meshnormal_frag:ob,meshphong_vert:ab,meshphong_frag:lb,meshphysical_vert:cb,meshphysical_frag:hb,meshtoon_vert:db,meshtoon_frag:ub,points_vert:fb,points_frag:pb,shadow_vert:mb,shadow_frag:gb,sprite_vert:xb,sprite_frag:vb},Yt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},kn={basic:{uniforms:Ln([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Ln([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Ln([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Ln([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Ln([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Ln([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Ln([Yt.points,Yt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Ln([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Ln([Yt.common,Yt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Ln([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Ln([Yt.sprite,Yt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:Ln([Yt.common,Yt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:Ln([Yt.lights,Yt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};kn.physical={uniforms:Ln([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var Zc={r:0,b:0,g:0},yb=new Ee,mm=new ve;mm.set(-1,0,0,0,1,0,0,0,1);function bb(i,t,e,n,s,r){let o=new Bt(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let b=w.backgroundBlurriness>0;y=t.get(y,b)}return y}function x(w){let y=!1,b=f(w);b===null?p(o,a):b&&b.isColor&&(p(b,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,y){let b=f(y);b&&(b.isCubeTexture||b.mapping===ga)?(c===void 0&&(c=new St(new be(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:nr(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yb.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mm),c.material.toneMapped=Ae.getTransfer(b.colorSpace)!==Fe,(h!==b||u!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new St(new Mn(2,2),new He({name:"BackgroundMaterial",uniforms:nr(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(b.colorSpace)!==Fe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,y){w.getRGB(Zc,Zd(i)),e.buffers.color.setClear(Zc.r,Zc.g,Zc.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,p(o,a)},render:x,addToRenderList:_,dispose:g}}function _b(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(I,D,O,U,z){let B=!1,N=u(I,U,O,D);r!==N&&(r=N,c(r.object)),B=f(I,U,O,z),B&&x(I,U,O,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,b(I,D,O,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,D,O,U){let z=U.wireframe===!0,B=n[D.id];B===void 0&&(B={},n[D.id]=B);let N=I.isInstancedMesh===!0?I.id:0,Q=B[N];Q===void 0&&(Q={},B[N]=Q);let W=Q[O.id];W===void 0&&(W={},Q[O.id]=W);let ct=W[z];return ct===void 0&&(ct=d(l()),W[z]=ct),ct}function d(I){let D=[],O=[],U=[];for(let z=0;z<e;z++)D[z]=0,O[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:U,object:I,attributes:{},index:null}}function f(I,D,O,U){let z=r.attributes,B=D.attributes,N=0,Q=O.getAttributes();for(let W in Q)if(Q[W].location>=0){let q=z[W],lt=B[W];if(lt===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(lt=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(lt=I.instanceColor)),q===void 0||q.attribute!==lt||lt&&q.data!==lt.data)return!0;N++}return r.attributesNum!==N||r.index!==U}function x(I,D,O,U){let z={},B=D.attributes,N=0,Q=O.getAttributes();for(let W in Q)if(Q[W].location>=0){let q=B[W];q===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(q=I.instanceColor));let lt={};lt.attribute=q,q&&q.data&&(lt.data=q.data),z[W]=lt,N++}r.attributes=z,r.attributesNum=N,r.index=U}function _(){let I=r.newAttributes;for(let D=0,O=I.length;D<O;D++)I[D]=0}function p(I){g(I,0)}function g(I,D){let O=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;O[I]=1,U[I]===0&&(i.enableVertexAttribArray(I),U[I]=1),z[I]!==D&&(i.vertexAttribDivisor(I,D),z[I]=D)}function w(){let I=r.newAttributes,D=r.enabledAttributes;for(let O=0,U=D.length;O<U;O++)D[O]!==I[O]&&(i.disableVertexAttribArray(O),D[O]=0)}function y(I,D,O,U,z,B,N){N===!0?i.vertexAttribIPointer(I,D,O,z,B):i.vertexAttribPointer(I,D,O,U,z,B)}function b(I,D,O,U){_();let z=U.attributes,B=O.getAttributes(),N=D.defaultAttributeValues;for(let Q in B){let W=B[Q];if(W.location>=0){let ct=z[Q];if(ct===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(ct=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(ct=I.instanceColor)),ct!==void 0){let q=ct.normalized,lt=ct.itemSize,rt=t.get(ct);if(rt===void 0)continue;let kt=rt.buffer,Pt=rt.type,Wt=rt.bytesPerElement,J=Pt===i.INT||Pt===i.UNSIGNED_INT||ct.gpuType===lc;if(ct.isInterleavedBufferAttribute){let it=ct.data,Rt=it.stride,Zt=ct.offset;if(it.isInstancedInterleavedBuffer){for(let Ft=0;Ft<W.locationSize;Ft++)g(W.location+Ft,it.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ft=0;Ft<W.locationSize;Ft++)p(W.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let Ft=0;Ft<W.locationSize;Ft++)y(W.location+Ft,lt/W.locationSize,Pt,q,Rt*Wt,(Zt+lt/W.locationSize*Ft)*Wt,J)}else{if(ct.isInstancedBufferAttribute){for(let it=0;it<W.locationSize;it++)g(W.location+it,ct.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let it=0;it<W.locationSize;it++)p(W.location+it);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let it=0;it<W.locationSize;it++)y(W.location+it,lt/W.locationSize,Pt,q,lt*Wt,lt/W.locationSize*it*Wt,J)}}else if(N!==void 0){let q=N[Q];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(W.location,q);break;case 3:i.vertexAttrib3fv(W.location,q);break;case 4:i.vertexAttrib4fv(W.location,q);break;default:i.vertexAttrib1fv(W.location,q)}}}}w()}function S(){E();for(let I in n){let D=n[I];for(let O in D){let U=D[O];for(let z in U){let B=U[z];for(let N in B)h(B[N].object),delete B[N];delete U[z]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let O in D){let U=D[O];for(let z in U){let B=U[z];for(let N in B)h(B[N].object),delete B[N];delete U[z]}}delete n[I.id]}function m(I){for(let D in n){let O=n[D];for(let U in O){let z=O[U];if(z[I.id]===void 0)continue;let B=z[I.id];for(let N in B)h(B[N].object),delete B[N];delete z[I.id]}}}function v(I){for(let D in n){let O=n[D],U=I.isInstancedMesh===!0?I.id:0,z=O[U];if(z!==void 0){for(let B in z){let N=z[B];for(let Q in N)h(N[Q].object),delete N[Q];delete z[B]}delete O[U],Object.keys(O).length===0&&delete n[D]}}}function E(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:p,disableUnusedAttributes:w}}function wb(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Mb(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==li&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let v=m===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Bn&&m!==ai&&!v&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(de("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:b,maxSamples:S,samples:M}}function Sb(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Xn,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let w=r?0:n,y=w*4,b=g.clippingState||null;l.value=b,b=h(x,d,y,f);for(let S=0;S!==y;++S)b[S]=e[S];g.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,x!==!0||p===null){let g=f+_*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,b=f;y!==_;++y,b+=4)o.copy(u[y]).applyMatrix4(w,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var eo=4,Eb=6,Tb=20,Ab=256,Sa=new bs,$p=new Bt,Qd=null,tu=0,eu=0,nu=!1,Rb=new L,ir=new L,Kc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Rb}=r;Qd=this._renderer.getRenderTarget(),tu=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Qd,tu,eu),this._renderer.xr.enabled=nu,t.scissorTest=!1,to(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qd=this._renderer.getRenderTarget(),tu=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:hn,format:li,colorSpace:No,depthBuffer:!1},s=Yp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yp(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Cb(r)),this._blurMaterial=Pb(r,t,e),this._ggxMaterial=Ib(r,t,e)}return s}_compileMaterial(t){let e=new St(new _e,t);this._renderer.compile(e,Sa)}_sceneToCubeUV(t,e,n,s,r){let l=new rn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor($p),u.toneMapping=xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new St(new be,new Ue({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,p=_.material,g=!1,w=t.background;w?w.isColor&&(p.color.copy(w),t.background=null,g=!0):(p.color.copy($p),g=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):b===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let S=this._cubeSize;to(s,b*S,y>2?S:0,S,S),u.setRenderTarget(s),g&&u.render(_,l),u.render(t,l)}u.toneMapping=f,u.autoClear=d,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ms||t.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;to(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Sa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=c*1.25,f=u*d,{_lodMax:x}=this,_=this._sizeLods[n],p=3*_*(n>x-eo?n-x+eo:0),g=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=x-e,to(r,p,g,3*_,2*_),s.setRenderTarget(r),s.render(a,Sa),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,to(t,p,g,3*_,2*_),s.setRenderTarget(t),s.render(a,Sa)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,o),this._blurPass(r,t,n,n,o)}_blurPass(t,e,n,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],u=3*h*(s>this._lodMax-eo?s-this._lodMax+eo:0),d=4*(this._cubeSize-h);to(e,u,d,3*h,2*h),o.setRenderTarget(e),o.render(l,Sa)}};function Cb(i){let t=[],e=[],n=i,s=i-eo+1+Eb;for(let r=0;r<s;r++){let o=Math.pow(2,n);t.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,f=3,x=new Float32Array(f*d*u),_=new Float32Array(f*d*u);for(let g=0;g<u;g++){let w=g%3*2/3-1,y=g>2?0:-1,b=[w,y,0,w+2/3,y,0,w+2/3,y+1,0,w,y,0,w+2/3,y+1,0,w,y+1,0];x.set(b,f*d*g);for(let S=0;S<d;S++){let M=h[S*2]*2-1,m=h[S*2+1]*2-1;g===0?ir.set(1,m,M):g===1?ir.set(-M,1,-m):g===2?ir.set(-M,m,1):g===3?ir.set(-1,m,-M):g===4?ir.set(-M,-1,m):ir.set(M,m,-1),ir.toArray(_,(g*d+S)*f)}}let p=new _e;p.setAttribute("position",new Oe(x,f)),p.setAttribute("outputDirection",new Oe(_,f)),e.push(new St(p,null)),n>eo&&n--}return{lodMeshes:e,sizeLods:t}}function Yp(i,t,e){let n=new Ke(i,t,e);return n.texture.mapping=ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function to(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ib(i,t,e){return new He({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ab,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Qc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Pb(i,t,e){return new He({name:"SphericalGaussianBlur",defines:{SAMPLES:Tb,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Qc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Zp(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Jp(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Qc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var jc=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Go(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new be(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:oi});r.uniforms.tEquirect.value=e;let o=new St(s,r),a=e.minFilter;return e.minFilter===Ss&&(e.minFilter=wn),new ic(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};function Lb(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===rc||f===oc)if(t.has(d)){let x=t.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let _=new jc(x.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let f=d.mapping,x=f===rc||f===oc,_=f===Ms||f===er;if(x||_){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Kc(i)),p=x?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let w=d.image;return x&&w&&w.height>0||_&&w&&l(w)?(n===null&&(n=new Kc(i)),p=x?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===rc?d.mapping=Ms:f===oc&&(d.mapping=er),d}function l(d){let f=0,x=6;for(let _=0;_<x;_++)d[_]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Db(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vs("WebGLRenderer: "+n+" extension not supported."),s}}}function Nb(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,x=u.attributes.position,_=0;if(x===void 0)return;if(f!==null){let w=f.array;_=f.version;for(let y=0,b=w.length;y<b;y+=3){let S=w[y+0],M=w[y+1],m=w[y+2];d.push(S,M,M,m,m,S)}}else{let w=x.array;_=x.version;for(let y=0,b=w.length/3-1;y<b;y+=3){let S=y+0,M=y+1,m=y+2;d.push(S,M,M,m,m,S)}}let p=new(x.count>=65535?zo:Bo)(d,1);p.version=_;let g=r.get(u);g&&t.remove(g),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ub(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:me("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ob(i,t,e){let n=new WeakMap,s=new Ne;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],y=0;f===!0&&(y=1),x===!0&&(y=2),_===!0&&(y=3);let b=a.attributes.position.count*y,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*S*4*u),m=new ko(M,b,S,u);m.type=ai,m.needsUpdate=!0;let v=y*4;for(let R=0;R<u;R++){let I=p[R],D=g[R],O=w[R],U=b*S*4*R;for(let z=0;z<I.count;z++){let B=z*v;f===!0&&(s.fromBufferAttribute(I,z),M[U+B+0]=s.x,M[U+B+1]=s.y,M[U+B+2]=s.z,M[U+B+3]=0),x===!0&&(s.fromBufferAttribute(D,z),M[U+B+4]=s.x,M[U+B+5]=s.y,M[U+B+6]=s.z,M[U+B+7]=0),_===!0&&(s.fromBufferAttribute(O,z),M[U+B+8]=s.x,M[U+B+9]=s.y,M[U+B+10]=s.z,M[U+B+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:m,size:new Ct(b,S)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function kb(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Bb={[ha]:"LINEAR_TONE_MAPPING",[da]:"REINHARD_TONE_MAPPING",[ua]:"CINEON_TONE_MAPPING",[Zi]:"ACES_FILMIC_TONE_MAPPING",[pa]:"AGX_TONE_MAPPING",[ma]:"NEUTRAL_TONE_MAPPING",[fa]:"CUSTOM_TONE_MAPPING"};function zb(i,t,e,n,s,r){let o=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new _e;c.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ae([0,2,0,0,2,0],2));let h=new Yr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new St(c,h),d=new bs(-1,1,1,-1,0,1),f=null,x=null,_=!1,p,g=null,w=[],y=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let M=0;M<w.length;M++){let m=w[M];m.setSize&&m.setSize(b,S)}},this.setEffects=function(b){w=b,y=w.length>0&&w[0].isRenderPass===!0;let S=o.width,M=o.height;w.length>0&&a===null&&(a=new Ke(S,M,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(S,M,{type:hn,depthBuffer:!1,stencilBuffer:!1}));for(let m=0;m<w.length;m++){let v=w[m];v.setSize&&v.setSize(S,M)}},this.begin=function(b,S){if(_||b.toneMapping===xi&&w.length===0)return!1;if(g=S,S!==null){let M=S.width,m=S.height;(o.width!==M||o.height!==m)&&this.setSize(M,m)}return y===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=xi,!0},this.hasRenderPass=function(){return y},this.end=function(b,S){b.toneMapping=p,_=!0;let M=o,m=a;for(let v=0;v<w.length;v++){let E=w[v];E.enabled!==!1&&(E.render(b,m,M,S),E.needsSwap!==!1&&(M=m,m=m===a?l:a))}if(f!==b.outputColorSpace||x!==b.toneMapping){f=b.outputColorSpace,x=b.toneMapping,h.defines={},Ae.getTransfer(f)===Fe&&(h.defines.SRGB_TRANSFER="");let v=Bb[x];v&&(h.defines[v]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(g),b.render(u,d),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var gm=new Fn,ru=new ps(1,1),xm=new ko,vm=new Ul,ym=new Go,Kp=[],jp=[],Qp=new Float32Array(16),tm=new Float32Array(9),em=new Float32Array(4);function so(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kp[s];if(r===void 0&&(r=new Float32Array(s),Kp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function th(i,t){let e=jp[t];e===void 0&&(e=new Int32Array(t),jp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Hb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function Gb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function Wb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function Xb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;em.set(n),i.uniformMatrix2fv(this.addr,!1,em),mn(e,n)}}function qb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;tm.set(n),i.uniformMatrix3fv(this.addr,!1,tm),mn(e,n)}}function $b(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Qp.set(n),i.uniformMatrix4fv(this.addr,!1,Qp),mn(e,n)}}function Yb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function Jb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function Kb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function jb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Qb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function n_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ru.compareFunction=e.isReversedDepthBuffer()?$c:qc,r=ru):r=gm,e.setTexture2D(t||r,s)}function i_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vm,s)}function s_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ym,s)}function r_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xm,s)}function o_(i){switch(i){case 5126:return Hb;case 35664:return Vb;case 35665:return Gb;case 35666:return Wb;case 35674:return Xb;case 35675:return qb;case 35676:return $b;case 5124:case 35670:return Yb;case 35667:case 35671:return Zb;case 35668:case 35672:return Jb;case 35669:case 35673:return Kb;case 5125:return jb;case 36294:return Qb;case 36295:return t_;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}function a_(i,t){i.uniform1fv(this.addr,t)}function l_(i,t){let e=so(t,this.size,2);i.uniform2fv(this.addr,e)}function c_(i,t){let e=so(t,this.size,3);i.uniform3fv(this.addr,e)}function h_(i,t){let e=so(t,this.size,4);i.uniform4fv(this.addr,e)}function d_(i,t){let e=so(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function u_(i,t){let e=so(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function f_(i,t){let e=so(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function p_(i,t){i.uniform1iv(this.addr,t)}function m_(i,t){i.uniform2iv(this.addr,t)}function g_(i,t){i.uniform3iv(this.addr,t)}function x_(i,t){i.uniform4iv(this.addr,t)}function v_(i,t){i.uniform1uiv(this.addr,t)}function y_(i,t){i.uniform2uiv(this.addr,t)}function b_(i,t){i.uniform3uiv(this.addr,t)}function __(i,t){i.uniform4uiv(this.addr,t)}function w_(i,t,e){let n=this.cache,s=t.length,r=th(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ru:o=gm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function M_(i,t,e){let n=this.cache,s=t.length,r=th(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vm,r[o])}function S_(i,t,e){let n=this.cache,s=t.length,r=th(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ym,r[o])}function E_(i,t,e){let n=this.cache,s=t.length,r=th(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xm,r[o])}function T_(i){switch(i){case 5126:return a_;case 35664:return l_;case 35665:return c_;case 35666:return h_;case 35674:return d_;case 35675:return u_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return v_;case 36294:return y_;case 36295:return b_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return E_}}var ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o_(e.type)}},au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T_(e.type)}},lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;function nm(i,t){i.seq.push(t),i.map[t.id]=t}function A_(i,t,e){let n=i.name,s=n.length;for(iu.lastIndex=0;;){let r=iu.exec(n),o=iu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nm(e,c===void 0?new ou(a,i,t):new au(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new lu(a),nm(e,u)),e=u}}}var no=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);A_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function im(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var R_=37297,C_=0;function I_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var sm=new ve;function P_(i){Ae._getMatrix(sm,Ae.workingColorSpace,i);let t=`mat3( ${sm.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Uo:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+I_(i.getShaderSource(t),a)}else return r}function L_(i,t){let e=P_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var D_={[ha]:"Linear",[da]:"Reinhard",[ua]:"Cineon",[Zi]:"ACESFilmic",[pa]:"AgX",[ma]:"Neutral",[fa]:"Custom"};function N_(i,t){let e=D_[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jc=new L;function U_(){Ae.getLuminanceCoefficients(Jc);let i=Jc.x.toFixed(4),t=Jc.y.toFixed(4),e=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function O_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function k_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ta(i){return i!==""}function om(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function am(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var B_=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(i){return i.replace(B_,H_)}var z_=new Map;function H_(i,t){let e=Se[t];if(e===void 0){let n=z_.get(t);if(n!==void 0)e=Se[n],de('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return cu(e)}var V_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lm(i){return i.replace(V_,G_)}function G_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cm(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var W_={[Yi]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function X_(i){return W_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var q_={[Ms]:"ENVMAP_TYPE_CUBE",[er]:"ENVMAP_TYPE_CUBE",[ga]:"ENVMAP_TYPE_CUBE_UV"};function $_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":q_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Y_={[er]:"ENVMAP_MODE_REFRACTION"};function Z_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Y_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var J_={[Od]:"ENVMAP_BLENDING_MULTIPLY",[Sp]:"ENVMAP_BLENDING_MIX",[Ep]:"ENVMAP_BLENDING_ADD"};function K_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":J_[i.combine]||"ENVMAP_BLENDING_NONE"}function j_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Q_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=X_(e),c=$_(e),h=Z_(e),u=K_(e),d=j_(e),f=F_(e),x=O_(r),_=s.createProgram(),p,g,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ta).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ta).join(`
`),g.length>0&&(g+=`
`)):(p=[cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),g=[cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Se.tonemapping_pars_fragment:"",e.toneMapping!==xi?N_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,L_("linearToOutputTexel",e.outputColorSpace),U_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),o=cu(o),o=om(o,e),o=am(o,e),a=cu(a),a=om(a,e),a=am(a,e),o=lm(o),a=lm(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=w+p+o,b=w+g+a,S=im(s,s.VERTEX_SHADER,y),M=im(s,s.FRAGMENT_SHADER,b);s.attachShader(_,S),s.attachShader(_,M),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function m(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(M)||"",z=D.trim(),B=O.trim(),N=U.trim(),Q=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,M);else{let ct=rm(s,S,"vertex"),q=rm(s,M,"fragment");me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+ct+`
`+q)}else z!==""?de("WebGLProgram: Program Info Log:",z):(B===""||N==="")&&(W=!1);W&&(I.diagnostics={runnable:Q,programLog:z,vertexShader:{log:B,prefix:p},fragmentShader:{log:N,prefix:g}})}s.deleteShader(S),s.deleteShader(M),v=new no(s,_),E=k_(s,_)}let v;this.getUniforms=function(){return v===void 0&&m(this),v};let E;this.getAttributes=function(){return E===void 0&&m(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,R_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=M,this}var tw=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new du(t),e.set(t,n)),n}},du=class{constructor(t){this.id=tw++,this.code=t,this.usedTimes=0}};function ew(i){return i===Ts||i===wa||i===Ma}function nw(i,t,e,n,s,r){let o=new zr,a=new hu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,E,R,I,D,O){let U=I.fog,z=D.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Q=t.get(v.envMap||B,N),W=Q&&Q.mapping===ga?Q.image.height:null,ct=f[v.type];v.precision!==null&&(d=n.getMaxPrecision(v.precision),d!==v.precision&&de("WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,lt=q!==void 0?q.length:0,rt=0;z.morphAttributes.position!==void 0&&(rt=1),z.morphAttributes.normal!==void 0&&(rt=2),z.morphAttributes.color!==void 0&&(rt=3);let kt,Pt,Wt,J;if(ct){let Ce=kn[ct];kt=Ce.vertexShader,Pt=Ce.fragmentShader}else{kt=v.vertexShader,Pt=v.fragmentShader;let Ce=a.getVertexShaderStage(v),Ie=a.getFragmentShaderStage(v);a.update(v,Ce,Ie),Wt=Ce.id,J=Ie.id}let it=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),Zt=D.isInstancedMesh===!0,Ft=D.isBatchedMesh===!0,tt=!!v.map,ne=!!v.matcap,gt=!!Q,Mt=!!v.aoMap,bt=!!v.lightMap,It=!!v.bumpMap&&v.wireframe===!1,K=!!v.normalMap,Tt=!!v.displacementMap,xt=!!v.emissiveMap,Vt=!!v.metalnessMap,Gt=!!v.roughnessMap,k=v.anisotropy>0,se=v.clearcoat>0,Z=v.dispersion>0,P=v.retroreflectivity>0,T=v.iridescence>0,F=v.sheen>0,G=v.transmission>0,Y=k&&!!v.anisotropyMap,wt=se&&!!v.clearcoatMap,vt=se&&!!v.clearcoatNormalMap,nt=se&&!!v.clearcoatRoughnessMap,dt=T&&!!v.iridescenceMap,X=T&&!!v.iridescenceThicknessMap,yt=F&&!!v.sheenColorMap,ft=F&&!!v.sheenRoughnessMap,at=!!v.specularMap,Et=!!v.specularColorMap,Dt=!!v.specularIntensityMap,ie=G&&!!v.transmissionMap,V=G&&!!v.thicknessMap,zt=!!v.gradientMap,pt=!!v.alphaMap,Lt=v.alphaTest>0,Ht=!!v.alphaHash,At=!!v.extensions,jt=xi;v.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(jt=i.toneMapping);let Qt={shaderID:ct,shaderType:v.type,shaderName:v.name,vertexShader:kt,fragmentShader:Pt,defines:v.defines,customVertexShaderID:Wt,customFragmentShaderID:J,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ft,batchingColor:Ft&&D._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&D.instanceColor!==null,instancingMorph:Zt&&D.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:tt,matcap:ne,envMap:gt,envMapMode:gt&&Q.mapping,envMapCubeUVHeight:W,aoMap:Mt,lightMap:bt,bumpMap:It,normalMap:K,displacementMap:Tt,emissiveMap:xt,normalMapObjectSpace:K&&v.normalMapType===Rp,normalMapTangentSpace:K&&v.normalMapType===Xc,packedNormalMap:K&&v.normalMapType===Xc&&ew(v.normalMap.format),metalnessMap:Vt,roughnessMap:Gt,anisotropy:k,anisotropyMap:Y,clearcoat:se,clearcoatMap:wt,clearcoatNormalMap:vt,clearcoatRoughnessMap:nt,dispersion:Z,retroreflection:P,iridescence:T,iridescenceMap:dt,iridescenceThicknessMap:X,sheen:F,sheenColorMap:yt,sheenRoughnessMap:ft,specularMap:at,specularColorMap:Et,specularIntensityMap:Dt,transmission:G,transmissionMap:ie,thicknessMap:V,gradientMap:zt,opaque:v.transparent===!1&&v.blending===Kr&&v.alphaToCoverage===!1,alphaMap:pt,alphaTest:Lt,alphaHash:Ht,combine:v.combine,mapUv:tt&&x(v.map.channel),aoMapUv:Mt&&x(v.aoMap.channel),lightMapUv:bt&&x(v.lightMap.channel),bumpMapUv:It&&x(v.bumpMap.channel),normalMapUv:K&&x(v.normalMap.channel),displacementMapUv:Tt&&x(v.displacementMap.channel),emissiveMapUv:xt&&x(v.emissiveMap.channel),metalnessMapUv:Vt&&x(v.metalnessMap.channel),roughnessMapUv:Gt&&x(v.roughnessMap.channel),anisotropyMapUv:Y&&x(v.anisotropyMap.channel),clearcoatMapUv:wt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:vt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:X&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:ft&&x(v.sheenRoughnessMap.channel),specularMapUv:at&&x(v.specularMap.channel),specularColorMapUv:Et&&x(v.specularColorMap.channel),specularIntensityMapUv:Dt&&x(v.specularIntensityMap.channel),transmissionMapUv:ie&&x(v.transmissionMap.channel),thicknessMapUv:V&&x(v.thicknessMap.channel),alphaMapUv:pt&&x(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(K||k),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(tt||pt),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&K===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Rt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:rt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:jt,decodeVideoTexture:tt&&v.map.isVideoTexture===!0&&Ae.getTransfer(v.map.colorSpace)===Fe,decodeVideoTextureEmissive:xt&&v.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(v.emissiveMap.colorSpace)===Fe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Pn,flipSided:v.side===On,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:At&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&v.extensions.multiDraw===!0||Ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function p(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)E.push(R),E.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(g(E,v),w(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function g(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function w(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let E=f[v.type],R;if(E){let I=kn[E];R=ci.clone(I.uniforms)}else R=v.uniforms;return R}function b(v,E){let R=h.get(E);return R!==void 0?++R.usedTimes:(R=new Q_(i,E,v,s),c.push(R),h.set(E,R)),R}function S(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function M(v){a.remove(v)}function m(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:M,programs:c,dispose:m}}function iw(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function hm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,x,_,p,g){let w=i[t];return w===void 0?(w={id:d.id,object:d,geometry:f,material:x,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},i[t]=w):(w.id=d.id,w.object=d,w.geometry=f,w.material=x,w.materialVariant=o(d),w.groupOrder=_,w.renderOrder=d.renderOrder,w.z=p,w.group=g),t++,w}function l(d,f,x,_,p,g,w){w.reversedDepth===!0&&(p=-p);let y=a(d,f,x,_,p,g);x.transmission>0?n.push(y):x.transparent===!0?s.push(y):e.push(y)}function c(d,f,x,_,p,g){let w=a(d,f,x,_,p,g);x.transmission>0?n.unshift(w):x.transparent===!0?s.unshift(w):e.unshift(w)}function h(d,f){e.length>1&&e.sort(d||sw),n.length>1&&n.sort(f||hm),s.length>1&&s.sort(f||hm)}function u(){for(let d=t,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function rw(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new dm,i.set(n,[o])):s>=r.length?(o=new dm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ow(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Bt};break;case"SpotLight":e={position:new L,direction:new L,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function aw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var lw=0;function cw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hw(i){let t=new ow,e=aw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Ee,o=new Ee;function a(c){let h=0,u=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,x=0,_=0,p=0,g=0,w=0,y=0,b=0,S=0,M=0,m=0,v=0,E=0,R=0;c.sort(cw);for(let D=0,O=c.length;D<O;D++){let U=c[D],z=U.color,B=U.intensity,N=U.distance,Q=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ts?Q=U.shadow.map.texture:Q=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=z.r*B,u+=z.g*B,d+=z.b*B;else if(U.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(U.sh.coefficients[W],B);R++}else if(U.isSunLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ct=U.shadow,q=e.get(U);q.shadowIntensity=ct.intensity,q.shadowBias=ct.bias,q.shadowNormalBias=ct.normalBias,q.shadowRadius=ct.radius,q.shadowMapSize.copy(ct.mapSize).multiply(ct.getFrameExtents()),n.sunShadow[x]=q,n.sunShadowMap[x]=Q;let lt=ct.getViewportCount();for(let rt=0;rt<lt;rt++)n.sunShadowMatrix[_+rt]=ct.getMatrix(rt),n.sunShadowCascade[_+rt]=ct._cascadeData[rt];_+=lt,x++}n.sun[f]=W,f++}else if(U.isDirectionalLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ct=U.shadow,q=e.get(U);q.shadowIntensity=ct.intensity,q.shadowBias=ct.bias,q.shadowNormalBias=ct.normalBias,q.shadowRadius=ct.radius,q.shadowMapSize=ct.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=Q,n.directionalShadowMatrix[p]=U.shadow.matrix,S++}n.directional[p]=W,p++}else if(U.isSpotLight){let W=t.get(U);W.position.setFromMatrixPosition(U.matrixWorld),W.color.copy(z).multiplyScalar(B),W.distance=N,W.coneCos=Math.cos(U.angle),W.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),W.decay=U.decay,n.spot[w]=W;let ct=U.shadow;if(U.map&&(n.spotLightMap[v]=U.map,v++,ct.updateMatrices(U),U.castShadow&&E++),n.spotLightMatrix[w]=ct.matrix,U.castShadow){let q=e.get(U);q.shadowIntensity=ct.intensity,q.shadowBias=ct.bias,q.shadowNormalBias=ct.normalBias,q.shadowRadius=ct.radius,q.shadowMapSize=ct.mapSize,n.spotShadow[w]=q,n.spotShadowMap[w]=Q,m++}w++}else if(U.isRectAreaLight){let W=t.get(U);W.color.copy(z).multiplyScalar(B),W.halfWidth.set(U.width*.5,0,0),W.halfHeight.set(0,U.height*.5,0),n.rectArea[y]=W,y++}else if(U.isPointLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),W.distance=U.distance,W.decay=U.decay,U.castShadow){let ct=U.shadow,q=e.get(U);q.shadowIntensity=ct.intensity,q.shadowBias=ct.bias,q.shadowNormalBias=ct.normalBias,q.shadowRadius=ct.radius,q.shadowMapSize=ct.mapSize,q.shadowCameraNear=ct.camera.near,q.shadowCameraFar=ct.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=U.shadow.matrix,M++}n.point[g]=W,g++}else if(U.isHemisphereLight){let W=t.get(U);W.skyColor.copy(U.color).multiplyScalar(B),W.groundColor.copy(U.groundColor).multiplyScalar(B),n.hemi[b]=W,b++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==w||I.rectAreaLength!==y||I.hemiLength!==b||I.numSunShadows!==x||I.numDirectionalShadows!==S||I.numPointShadows!==M||I.numSpotShadows!==m||I.numSpotMaps!==v||I.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=w,n.rectArea.length=y,n.point.length=g,n.hemi.length=b,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+v-E,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,I.sunLength=f,I.directionalLength=p,I.pointLength=g,I.spotLength=w,I.rectAreaLength=y,I.hemiLength=b,I.numSunShadows=x,I.numDirectionalShadows=S,I.numPointShadows=M,I.numSpotShadows=m,I.numSpotMaps=v,I.numLightProbes=R,n.version=lw++)}function l(c,h){let u=0,d=0,f=0,x=0,_=0,p=0,g=h.matrixWorldInverse;for(let w=0,y=c.length;w<y;w++){let b=c[w];if(b.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(b.isSpotLight){let S=n.spot[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),x++}else if(b.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function um(i){let t=new hw(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function o(d){e.push(d)}function a(d){n.push(d)}function l(d){s.push(d)}function c(){t.setup(e)}function h(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function dw(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new um(i),t.set(s,[a])):r>=o.length?(a=new um(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var uw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,pw=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],mw=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],fm=new Ee,Ea=new L,su=new L;function gw(i,t,e){let n=new Gr,s=new Ct,r=new Ct,o=new Ne,a=new Xl,l=new ql,c={},h=e.maxTextureSize,u={[Ii]:On,[On]:Ii,[Pn]:Pn},d=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:uw,fragmentShader:fw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new _e;x.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new St(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yi;let g=this.type;this.render=function(M,m,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===rp&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yi);let E=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(oi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=g!==this.type;O&&m.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=M.length;U<z;U++){let B=M[U],N=B.shadow;if(N===void 0){de("WebGLShadowMap:",B,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let Q=N.getFrameExtents();s.multiply(Q),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,N.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=W,N.map===null||O===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Jr){if(B.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Ke(s.x,s.y,{format:Ts,type:hn,minFilter:wn,magFilter:wn,generateMipmaps:!1}),N.map.texture.name=B.name+".shadowMap",N.map.depthTexture=new ps(s.x,s.y,ai),N.map.depthTexture.name=B.name+".shadowMapDepth",N.map.depthTexture.format=Ti,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=yn,N.map.depthTexture.magFilter=yn}else B.isPointLight?(N.map=new jc(s.x),N.map.depthTexture=new kl(s.x,vi)):(N.map=new Ke(s.x,s.y),N.map.depthTexture=new ps(s.x,s.y,vi)),N.map.depthTexture.name=B.name+".shadowMap",N.map.depthTexture.format=Ti,this.type===Yi?(N.map.depthTexture.compareFunction=W?$c:qc,N.map.depthTexture.minFilter=wn,N.map.depthTexture.magFilter=wn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=yn,N.map.depthTexture.magFilter=yn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let ct=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();B.isPointLight!==!0&&N.updateMatrices(B,v);for(let q=0;q<ct;q++){let lt=N.getCamera(q);if(B.isPointLight){let rt=N.camera,kt=N.matrix,Pt=B.distance||rt.far;Pt!==rt.far&&(rt.far=Pt,rt.updateProjectionMatrix()),Ea.setFromMatrixPosition(B.matrixWorld),rt.position.copy(Ea),su.copy(rt.position),su.add(pw[q]),rt.up.copy(mw[q]),rt.lookAt(su),rt.updateMatrixWorld(),kt.makeTranslation(-Ea.x,-Ea.y,-Ea.z),fm.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),N._frustum.setFromProjectionMatrix(fm,rt.coordinateSystem,rt.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,q),i.clear();else{q===0&&(i.setRenderTarget(N.map),i.clear());let rt=N.getViewport(q);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),D.viewport(o)}n=N.getFrustum(q),b(m,v,lt,B,this.type)}N.isPointLightShadow!==!0&&this.type===Jr&&w(N,v),N.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(E,R,I)};function w(M,m){let v=t.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ke(s.x,s.y,{format:Ts,type:hn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(m,null,v,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(m,null,v,f,_,null)}function y(M,m,v,E){let R=null,I=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)R=I;else if(R=v.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let D=R.uuid,O=m.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let z=U[O];z===void 0&&(z=R.clone(),U[O]=z,m.addEventListener("dispose",S)),R=z}if(R.visible=m.visible,R.wireframe=m.wireframe,E===Jr?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:u[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=i.properties.get(R);D.light=v}return R}function b(M,m,v,E,R){if(M.visible===!1)return;if(M.layers.test(m.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===Jr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let O=t.update(M),U=M.material;if(Array.isArray(U)){let z=O.groups;for(let B=0,N=z.length;B<N;B++){let Q=z[B],W=U[Q.materialIndex];if(W&&W.visible){let ct=y(M,W,E,R);M.onBeforeShadow(i,M,m,v,O,ct,Q),i.renderBufferDirect(v,null,O,ct,M,Q),M.onAfterShadow(i,M,m,v,O,ct,Q)}}}else if(U.visible){let z=y(M,U,E,R);M.onBeforeShadow(i,M,m,v,O,z,null),i.renderBufferDirect(v,null,O,z,M,null),M.onAfterShadow(i,M,m,v,O,z,null)}}let D=M.children;for(let O=0,U=D.length;O<U;O++)b(D[O],m,v,E,R)}function S(M){M.target.removeEventListener("dispose",S);for(let v in c){let E=c[v],R=M.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function xw(i,t){function e(){let V=!1,zt=new Ne,pt=null,Lt=new Ne(0,0,0,0);return{setMask:function(Ht){pt!==Ht&&!V&&(i.colorMask(Ht,Ht,Ht,Ht),pt=Ht)},setLocked:function(Ht){V=Ht},setClear:function(Ht,At,jt,Qt,Ce){Ce===!0&&(Ht*=Qt,At*=Qt,jt*=Qt),zt.set(Ht,At,jt,Qt),Lt.equals(zt)===!1&&(i.clearColor(Ht,At,jt,Qt),Lt.copy(zt))},reset:function(){V=!1,pt=null,Lt.set(-1,0,0,0)}}}function n(){let V=!1,zt=!1,pt=null,Lt=null,Ht=null;return{setReversed:function(At){if(zt!==At){let jt=t.get("EXT_clip_control");At?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),zt=At;let Qt=Ht;Ht=null,this.setClear(Qt)}},getReversed:function(){return zt},setTest:function(At){At?it(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(At){pt!==At&&!V&&(i.depthMask(At),pt=At)},setFunc:function(At){if(zt&&(At=Bp[At]),Lt!==At){switch(At){case Sl:i.depthFunc(i.NEVER);break;case El:i.depthFunc(i.ALWAYS);break;case Tl:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case Al:i.depthFunc(i.EQUAL);break;case Rl:i.depthFunc(i.GEQUAL);break;case Cl:i.depthFunc(i.GREATER);break;case Il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=At}},setLocked:function(At){V=At},setClear:function(At){Ht!==At&&(Ht=At,zt&&(At=1-At),i.clearDepth(At))},reset:function(){V=!1,pt=null,Lt=null,Ht=null,zt=!1}}}function s(){let V=!1,zt=null,pt=null,Lt=null,Ht=null,At=null,jt=null,Qt=null,Ce=null;return{setTest:function(Ie){V||(Ie?it(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(Ie){zt!==Ie&&!V&&(i.stencilMask(Ie),zt=Ie)},setFunc:function(Ie,gn,_n){(pt!==Ie||Lt!==gn||Ht!==_n)&&(i.stencilFunc(Ie,gn,_n),pt=Ie,Lt=gn,Ht=_n)},setOp:function(Ie,gn,_n){(At!==Ie||jt!==gn||Qt!==_n)&&(i.stencilOp(Ie,gn,_n),At=Ie,jt=gn,Qt=_n)},setLocked:function(Ie){V=Ie},setClear:function(Ie){Ce!==Ie&&(i.clearStencil(Ie),Ce=Ie)},reset:function(){V=!1,zt=null,pt=null,Lt=null,Ht=null,At=null,jt=null,Qt=null,Ce=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],_=null,p=!1,g=null,w=null,y=null,b=null,S=null,M=null,m=null,v=new Bt(0,0,0),E=0,R=!1,I=null,D=null,O=null,U=null,z=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=Q>=2);let ct=null,q={},lt=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),kt=new Ne().fromArray(lt),Pt=new Ne().fromArray(rt);function Wt(V,zt,pt,Lt){let Ht=new Uint8Array(4),At=i.createTexture();i.bindTexture(V,At),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<pt;jt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(zt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,Ht):i.texImage2D(zt+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ht);return At}let J={};J[i.TEXTURE_2D]=Wt(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(i.DEPTH_TEST),o.setFunc(Fr),It(!1),K(Ld),it(i.CULL_FACE),Mt(oi);function it(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Rt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Zt(V,zt){return d[V]!==zt?(i.bindFramebuffer(V,zt),d[V]=zt,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=zt),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=zt),!0):!1}function Ft(V,zt){let pt=x,Lt=!1;if(V){pt=f.get(zt),pt===void 0&&(pt=[],f.set(zt,pt));let Ht=V.textures;if(pt.length!==Ht.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let At=0,jt=Ht.length;At<jt;At++)pt[At]=i.COLOR_ATTACHMENT0+At;pt.length=Ht.length,Lt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(pt)}function tt(V){return _!==V?(i.useProgram(V),_=V,!0):!1}let ne={[tr]:i.FUNC_ADD,[ap]:i.FUNC_SUBTRACT,[lp]:i.FUNC_REVERSE_SUBTRACT};ne[cp]=i.MIN,ne[hp]=i.MAX;let gt={[dp]:i.ZERO,[up]:i.ONE,[fp]:i.SRC_COLOR,[Ud]:i.SRC_ALPHA,[yp]:i.SRC_ALPHA_SATURATE,[xp]:i.DST_COLOR,[mp]:i.DST_ALPHA,[pp]:i.ONE_MINUS_SRC_COLOR,[Fd]:i.ONE_MINUS_SRC_ALPHA,[vp]:i.ONE_MINUS_DST_COLOR,[gp]:i.ONE_MINUS_DST_ALPHA,[bp]:i.CONSTANT_COLOR,[_p]:i.ONE_MINUS_CONSTANT_COLOR,[wp]:i.CONSTANT_ALPHA,[Mp]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(V,zt,pt,Lt,Ht,At,jt,Qt,Ce,Ie){if(V===oi){p===!0&&(Rt(i.BLEND),p=!1);return}if(p===!1&&(it(i.BLEND),p=!0),V!==op){if(V!==g||Ie!==R){if((w!==tr||S!==tr)&&(i.blendEquation(i.FUNC_ADD),w=tr,S=tr),Ie)switch(V){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.ONE,i.ONE);break;case Dd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:me("WebGLState: Invalid blending: ",V);break}else switch(V){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dd:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nd:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",V);break}y=null,b=null,M=null,m=null,v.set(0,0,0),E=0,g=V,R=Ie}return}Ht=Ht||zt,At=At||pt,jt=jt||Lt,(zt!==w||Ht!==S)&&(i.blendEquationSeparate(ne[zt],ne[Ht]),w=zt,S=Ht),(pt!==y||Lt!==b||At!==M||jt!==m)&&(i.blendFuncSeparate(gt[pt],gt[Lt],gt[At],gt[jt]),y=pt,b=Lt,M=At,m=jt),(Qt.equals(v)===!1||Ce!==E)&&(i.blendColor(Qt.r,Qt.g,Qt.b,Ce),v.copy(Qt),E=Ce),g=V,R=!1}function bt(V,zt){V.side===Pn?Rt(i.CULL_FACE):it(i.CULL_FACE);let pt=V.side===On;zt&&(pt=!pt),It(pt),V.blending===Kr&&V.transparent===!1?Mt(oi):Mt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Lt=V.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),xt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(V){I!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),I=V)}function K(V){V!==ip?(it(i.CULL_FACE),V!==D&&(V===Ld?i.cullFace(i.BACK):V===sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),D=V}function Tt(V){V!==O&&(N&&i.lineWidth(V),O=V)}function xt(V,zt,pt){V?(it(i.POLYGON_OFFSET_FILL),(U!==zt||z!==pt)&&(U=zt,z=pt,o.getReversed()&&(zt=-zt),i.polygonOffset(zt,pt))):Rt(i.POLYGON_OFFSET_FILL)}function Vt(V){V?it(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function Gt(V){V===void 0&&(V=i.TEXTURE0+B-1),ct!==V&&(i.activeTexture(V),ct=V)}function k(V,zt,pt){pt===void 0&&(ct===null?pt=i.TEXTURE0+B-1:pt=ct);let Lt=q[pt];Lt===void 0&&(Lt={type:void 0,texture:void 0},q[pt]=Lt),(Lt.type!==V||Lt.texture!==zt)&&(ct!==pt&&(i.activeTexture(pt),ct=pt),i.bindTexture(V,zt||J[V]),Lt.type=V,Lt.texture=zt)}function se(){let V=q[ct];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Z(){try{i.compressedTexImage2D(...arguments)}catch(V){me("WebGLState:",V)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(V){me("WebGLState:",V)}}function T(){try{i.texSubImage2D(...arguments)}catch(V){me("WebGLState:",V)}}function F(){try{i.texSubImage3D(...arguments)}catch(V){me("WebGLState:",V)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(V){me("WebGLState:",V)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(V){me("WebGLState:",V)}}function wt(){try{i.texStorage2D(...arguments)}catch(V){me("WebGLState:",V)}}function vt(){try{i.texStorage3D(...arguments)}catch(V){me("WebGLState:",V)}}function nt(){try{i.texImage2D(...arguments)}catch(V){me("WebGLState:",V)}}function dt(){try{i.texImage3D(...arguments)}catch(V){me("WebGLState:",V)}}function X(V){return u[V]!==void 0?u[V]:i.getParameter(V)}function yt(V,zt){u[V]!==zt&&(i.pixelStorei(V,zt),u[V]=zt)}function ft(V){kt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),kt.copy(V))}function at(V){Pt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Pt.copy(V))}function Et(V,zt){let pt=c.get(zt);pt===void 0&&(pt=new WeakMap,c.set(zt,pt));let Lt=pt.get(V);Lt===void 0&&(Lt=i.getUniformBlockIndex(zt,V.name),pt.set(V,Lt))}function Dt(V,zt){let Lt=c.get(zt).get(V);l.get(zt)!==Lt&&(i.uniformBlockBinding(zt,Lt,V.__bindingPointIndex),l.set(zt,Lt))}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ct=null,q={},d={},f=new WeakMap,x=[],_=null,p=!1,g=null,w=null,y=null,b=null,S=null,M=null,m=null,v=new Bt(0,0,0),E=0,R=!1,I=null,D=null,O=null,U=null,z=null,kt.set(0,0,i.canvas.width,i.canvas.height),Pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:Rt,bindFramebuffer:Zt,drawBuffers:Ft,useProgram:tt,setBlending:Mt,setMaterial:bt,setFlipSided:It,setCullFace:K,setLineWidth:Tt,setPolygonOffset:xt,setScissorTest:Vt,activeTexture:Gt,bindTexture:k,unbindTexture:se,compressedTexImage2D:Z,compressedTexImage3D:P,texImage2D:nt,texImage3D:dt,pixelStorei:yt,getParameter:X,updateUBOMapping:Et,uniformBlockBinding:Dt,texStorage2D:wt,texStorage3D:vt,texSubImage2D:T,texSubImage3D:F,compressedTexSubImage2D:G,compressedTexSubImage3D:Y,scissor:ft,viewport:at,reset:ie}}function vw(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u=new Set,d,f=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,T){return x?new OffscreenCanvas(P,T):Fo("canvas")}function p(P,T,F){let G=1,Y=Z(P);if((Y.width>F||Y.height>F)&&(G=F/Math.max(Y.width,Y.height)),G<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let wt=Math.floor(G*Y.width),vt=Math.floor(G*Y.height);d===void 0&&(d=_(wt,vt));let nt=T?_(wt,vt):d;return nt.width=wt,nt.height=vt,nt.getContext("2d").drawImage(P,0,0,wt,vt),de("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+wt+"x"+vt+")."),nt}else return"data"in P&&de("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),P;return P}function g(P){return P.generateMipmaps}function w(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,T,F,G,Y,wt=!1){if(P!==null){if(i[P]!==void 0)return i[P];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let vt;G&&(vt=t.get("EXT_texture_norm16"),vt||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=T;if(T===i.RED&&(F===i.FLOAT&&(nt=i.R32F),F===i.HALF_FLOAT&&(nt=i.R16F),F===i.UNSIGNED_BYTE&&(nt=i.R8),F===i.UNSIGNED_SHORT&&vt&&(nt=vt.R16_EXT),F===i.SHORT&&vt&&(nt=vt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(nt=i.R8UI),F===i.UNSIGNED_SHORT&&(nt=i.R16UI),F===i.UNSIGNED_INT&&(nt=i.R32UI),F===i.BYTE&&(nt=i.R8I),F===i.SHORT&&(nt=i.R16I),F===i.INT&&(nt=i.R32I)),T===i.RG&&(F===i.FLOAT&&(nt=i.RG32F),F===i.HALF_FLOAT&&(nt=i.RG16F),F===i.UNSIGNED_BYTE&&(nt=i.RG8),F===i.UNSIGNED_SHORT&&vt&&(nt=vt.RG16_EXT),F===i.SHORT&&vt&&(nt=vt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(nt=i.RG8UI),F===i.UNSIGNED_SHORT&&(nt=i.RG16UI),F===i.UNSIGNED_INT&&(nt=i.RG32UI),F===i.BYTE&&(nt=i.RG8I),F===i.SHORT&&(nt=i.RG16I),F===i.INT&&(nt=i.RG32I)),T===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),F===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),F===i.UNSIGNED_INT&&(nt=i.RGB32UI),F===i.BYTE&&(nt=i.RGB8I),F===i.SHORT&&(nt=i.RGB16I),F===i.INT&&(nt=i.RGB32I)),T===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),F===i.UNSIGNED_INT&&(nt=i.RGBA32UI),F===i.BYTE&&(nt=i.RGBA8I),F===i.SHORT&&(nt=i.RGBA16I),F===i.INT&&(nt=i.RGBA32I)),T===i.RGB&&(F===i.UNSIGNED_SHORT&&vt&&(nt=vt.RGB16_EXT),F===i.SHORT&&vt&&(nt=vt.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),T===i.RGBA){let dt=wt?Uo:Ae.getTransfer(Y);F===i.FLOAT&&(nt=i.RGBA32F),F===i.HALF_FLOAT&&(nt=i.RGBA16F),F===i.UNSIGNED_BYTE&&(nt=dt===Fe?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&vt&&(nt=vt.RGBA16_EXT),F===i.SHORT&&vt&&(nt=vt.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function S(P,T){let F;return P?T===null||T===vi||T===Qr?F=i.DEPTH24_STENCIL8:T===ai?F=i.DEPTH32F_STENCIL8:T===jr&&(F=i.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===vi||T===Qr?F=i.DEPTH_COMPONENT24:T===ai?F=i.DEPTH_COMPONENT32F:T===jr&&(F=i.DEPTH_COMPONENT16),F}function M(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==yn&&P.minFilter!==wn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function m(P){let T=P.target;T.removeEventListener("dispose",m),E(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function v(P){let T=P.target;T.removeEventListener("dispose",v),I(T)}function E(P){let T=n.get(P);if(T.__webglInit===void 0)return;let F=P.source,G=f.get(F);if(G){let Y=G[T.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&R(P),Object.keys(G).length===0&&f.delete(F)}n.remove(P)}function R(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let F=P.source,G=f.get(F);delete G[T.__cacheKey],o.memory.textures--}function I(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(T.__webglFramebuffer[G]))for(let Y=0;Y<T.__webglFramebuffer[G].length;Y++)i.deleteFramebuffer(T.__webglFramebuffer[G][Y]);else i.deleteFramebuffer(T.__webglFramebuffer[G]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[G])}else{if(Array.isArray(T.__webglFramebuffer))for(let G=0;G<T.__webglFramebuffer.length;G++)i.deleteFramebuffer(T.__webglFramebuffer[G]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let G=0;G<T.__webglColorRenderbuffer.length;G++)T.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[G]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let F=P.textures;for(let G=0,Y=F.length;G<Y;G++){let wt=n.get(F[G]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(F[G])}n.remove(P)}let D=0;function O(){D=0}function U(){return D}function z(P){D=P}function B(){let P=D;return P>=s.maxTextures&&de("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function N(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Q(P,T){let F=n.get(P);if(P.isVideoTexture&&k(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&F.__version!==P.version){let G=P.image;if(G===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(F,P,T);return}}else P.isExternalTexture&&(F.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+T)}function W(P,T){let F=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&F.__version!==P.version){Rt(F,P,T);return}else P.isExternalTexture&&(F.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+T)}function ct(P,T){let F=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&F.__version!==P.version){Rt(F,P,T);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+T)}function q(P,T){let F=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&F.__version!==P.version){Zt(F,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+T)}let lt={[ds]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[Pl]:i.MIRRORED_REPEAT},rt={[yn]:i.NEAREST,[Tp]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[ac]:i.LINEAR_MIPMAP_NEAREST,[Ss]:i.LINEAR_MIPMAP_LINEAR},kt={[Ip]:i.NEVER,[Up]:i.ALWAYS,[Pp]:i.LESS,[qc]:i.LEQUAL,[Lp]:i.EQUAL,[$c]:i.GEQUAL,[Dp]:i.GREATER,[Np]:i.NOTEQUAL};function Pt(P,T){if(T.type===ai&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===wn||T.magFilter===ac||T.magFilter===xa||T.magFilter===Ss||T.minFilter===wn||T.minFilter===ac||T.minFilter===xa||T.minFilter===Ss)&&de("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,lt[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,lt[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,lt[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,rt[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,rt[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,kt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yn||T.minFilter!==xa&&T.minFilter!==Ss||T.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Wt(P,T){let F=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",m));let G=T.source,Y=f.get(G);Y===void 0&&(Y={},f.set(G,Y));let wt=N(T);if(wt!==P.__cacheKey){Y[wt]===void 0&&(Y[wt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),Y[wt].usedTimes++;let vt=Y[P.__cacheKey];vt!==void 0&&(Y[P.__cacheKey].usedTimes--,vt.usedTimes===0&&R(T)),P.__cacheKey=wt,P.__webglTexture=Y[wt].texture}return F}function J(P,T,F){return Math.floor(Math.floor(P/F)/T)}function it(P,T,F,G){let wt=P.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,F,G,T.data);else{wt.sort((yt,ft)=>yt.start-ft.start);let vt=0;for(let yt=1;yt<wt.length;yt++){let ft=wt[vt],at=wt[yt],Et=ft.start+ft.count,Dt=J(at.start,T.width,4),ie=J(ft.start,T.width,4);at.start<=Et+1&&Dt===ie&&J(at.start+at.count-1,T.width,4)===Dt?ft.count=Math.max(ft.count,at.start+at.count-ft.start):(++vt,wt[vt]=at)}wt.length=vt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),X=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let yt=0,ft=wt.length;yt<ft;yt++){let at=wt[yt],Et=Math.floor(at.start/4),Dt=Math.ceil(at.count/4),ie=Et%T.width,V=Math.floor(Et/T.width),zt=Dt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),e.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,ie,V,zt,pt,F,G,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,X)}}function Rt(P,T,F){let G=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(G=i.TEXTURE_3D);let Y=Wt(P,T),wt=T.source;e.bindTexture(G,P.__webglTexture,i.TEXTURE0+F);let vt=n.get(wt);if(wt.version!==vt.__version||Y===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let pt=Ae.getPrimaries(Ae.workingColorSpace),Lt=T.colorSpace===yi?null:Ae.getPrimaries(T.colorSpace),Ht=T.colorSpace===yi||pt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let dt=p(T.image,!1,s.maxTextureSize);dt=se(T,dt);let X=r.convert(T.format,T.colorSpace),yt=r.convert(T.type),ft=b(T.internalFormat,X,yt,T.normalized,T.colorSpace,T.isVideoTexture);Pt(G,T);let at,Et=T.mipmaps,Dt=T.isVideoTexture!==!0,ie=vt.__version===void 0||Y===!0,V=wt.dataReady,zt=M(T,dt);if(T.isDepthTexture)ft=S(T.format===Es,T.type),ie&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,ft,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,ft,dt.width,dt.height,0,X,yt,null));else if(T.isDataTexture)if(Et.length>0){Dt&&ie&&e.texStorage2D(i.TEXTURE_2D,zt,ft,Et[0].width,Et[0].height);for(let pt=0,Lt=Et.length;pt<Lt;pt++)at=Et[pt],Dt?V&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,at.width,at.height,X,yt,at.data):e.texImage2D(i.TEXTURE_2D,pt,ft,at.width,at.height,0,X,yt,at.data);T.generateMipmaps=!1}else Dt?(ie&&e.texStorage2D(i.TEXTURE_2D,zt,ft,dt.width,dt.height),V&&it(T,dt,X,yt)):e.texImage2D(i.TEXTURE_2D,0,ft,dt.width,dt.height,0,X,yt,dt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Dt&&ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,ft,Et[0].width,Et[0].height,dt.depth);for(let pt=0,Lt=Et.length;pt<Lt;pt++)if(at=Et[pt],T.format!==li)if(X!==null)if(Dt){if(V)if(T.layerUpdates.size>0){let Ht=jd(at.width,at.height,T.format,T.type);for(let At of T.layerUpdates){let jt=at.data.subarray(At*Ht/at.data.BYTES_PER_ELEMENT,(At+1)*Ht/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,At,at.width,at.height,1,X,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,at.width,at.height,dt.depth,X,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,ft,at.width,at.height,dt.depth,0,at.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,at.width,at.height,dt.depth,X,yt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,ft,at.width,at.height,dt.depth,0,X,yt,at.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Dt&&ie&&e.texStorage2D(i.TEXTURE_2D,zt,ft,Et[0].width,Et[0].height);for(let pt=0,Lt=Et.length;pt<Lt;pt++)at=Et[pt],T.format!==li?X!==null?Dt?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,at.width,at.height,X,at.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,ft,at.width,at.height,0,at.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?V&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,at.width,at.height,X,yt,at.data):e.texImage2D(i.TEXTURE_2D,pt,ft,at.width,at.height,0,X,yt,at.data)}else if(T.isDataArrayTexture)if(Dt){if(ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,ft,dt.width,dt.height,dt.depth),V)if(T.layerUpdates.size>0){let pt=jd(dt.width,dt.height,T.format,T.type);for(let Lt of T.layerUpdates){let Ht=dt.data.subarray(Lt*pt/dt.data.BYTES_PER_ELEMENT,(Lt+1)*pt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Lt,dt.width,dt.height,1,X,yt,Ht)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,X,yt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ft,dt.width,dt.height,dt.depth,0,X,yt,dt.data);else if(T.isData3DTexture)Dt?(ie&&e.texStorage3D(i.TEXTURE_3D,zt,ft,dt.width,dt.height,dt.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,X,yt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,ft,dt.width,dt.height,dt.depth,0,X,yt,dt.data);else if(T.isFramebufferTexture){if(ie)if(Dt)e.texStorage2D(i.TEXTURE_2D,zt,ft,dt.width,dt.height);else{let pt=dt.width,Lt=dt.height;for(let Ht=0;Ht<zt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,ft,pt,Lt,0,X,yt,null),pt>>=1,Lt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let pt=i.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),dt.parentNode!==pt){pt.appendChild(dt),u.add(T),pt.onpaint=Lt=>{let Ht=Lt.changedElements;for(let At of u)Ht.includes(At.image)&&(At.needsUpdate=!0)},pt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,dt);else{let Ht=i.RGBA,At=i.RGBA,jt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ht,At,jt,dt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Et.length>0){if(Dt&&ie){let pt=Z(Et[0]);e.texStorage2D(i.TEXTURE_2D,zt,ft,pt.width,pt.height)}for(let pt=0,Lt=Et.length;pt<Lt;pt++)at=Et[pt],Dt?V&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,X,yt,at):e.texImage2D(i.TEXTURE_2D,pt,ft,X,yt,at);T.generateMipmaps=!1}else if(Dt){if(ie){let pt=Z(dt);e.texStorage2D(i.TEXTURE_2D,zt,ft,pt.width,pt.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,X,yt,dt)}else e.texImage2D(i.TEXTURE_2D,0,ft,X,yt,dt);g(T)&&w(G),vt.__version=wt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Zt(P,T,F){if(T.image.length!==6)return;let G=Wt(P,T),Y=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+F);let wt=n.get(Y);if(Y.version!==wt.__version||G===!0){e.activeTexture(i.TEXTURE0+F);let vt=Ae.getPrimaries(Ae.workingColorSpace),nt=T.colorSpace===yi?null:Ae.getPrimaries(T.colorSpace),dt=T.colorSpace===yi||vt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let X=T.isCompressedTexture||T.image[0].isCompressedTexture,yt=T.image[0]&&T.image[0].isDataTexture,ft=[];for(let At=0;At<6;At++)!X&&!yt?ft[At]=p(T.image[At],!0,s.maxCubemapSize):ft[At]=yt?T.image[At].image:T.image[At],ft[At]=se(T,ft[At]);let at=ft[0],Et=r.convert(T.format,T.colorSpace),Dt=r.convert(T.type),ie=b(T.internalFormat,Et,Dt,T.normalized,T.colorSpace),V=T.isVideoTexture!==!0,zt=wt.__version===void 0||G===!0,pt=Y.dataReady,Lt=M(T,at);Pt(i.TEXTURE_CUBE_MAP,T);let Ht;if(X){V&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,ie,at.width,at.height);for(let At=0;At<6;At++){Ht=ft[At].mipmaps;for(let jt=0;jt<Ht.length;jt++){let Qt=Ht[jt];T.format!==li?Et!==null?V?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,jt,0,0,Qt.width,Qt.height,Et,Qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,jt,ie,Qt.width,Qt.height,0,Qt.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,jt,0,0,Qt.width,Qt.height,Et,Dt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,jt,ie,Qt.width,Qt.height,0,Et,Dt,Qt.data)}}}else{if(Ht=T.mipmaps,V&&zt){Ht.length>0&&Lt++;let At=Z(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,ie,At.width,At.height)}for(let At=0;At<6;At++)if(yt){V?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ft[At].width,ft[At].height,Et,Dt,ft[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,ie,ft[At].width,ft[At].height,0,Et,Dt,ft[At].data);for(let jt=0;jt<Ht.length;jt++){let Ce=Ht[jt].image[At].image;V?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,jt+1,0,0,Ce.width,Ce.height,Et,Dt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,jt+1,ie,Ce.width,Ce.height,0,Et,Dt,Ce.data)}}else{V?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Et,Dt,ft[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,ie,Et,Dt,ft[At]);for(let jt=0;jt<Ht.length;jt++){let Qt=Ht[jt];V?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,jt+1,0,0,Et,Dt,Qt.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,jt+1,ie,Et,Dt,Qt.image[At])}}}g(T)&&w(i.TEXTURE_CUBE_MAP),wt.__version=Y.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ft(P,T,F,G,Y,wt){let vt=r.convert(F.format,F.colorSpace),nt=r.convert(F.type),dt=b(F.internalFormat,vt,nt,F.normalized,F.colorSpace),X=n.get(T),yt=n.get(F);if(yt.__renderTarget=T,!X.__hasExternalTextures){let ft=Math.max(1,T.width>>wt),at=Math.max(1,T.height>>wt);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,wt,dt,ft,at,T.depth,0,vt,nt,null):e.texImage2D(Y,wt,dt,ft,at,0,vt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,Y,yt.__webglTexture,0,Vt(T)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,Y,yt.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(P,T,F){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let G=T.depthTexture,Y=G&&G.isDepthTexture?G.type:null,wt=S(T.stencilBuffer,Y),vt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Gt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(T),wt,T.width,T.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(T),wt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,wt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,P)}else{let G=T.textures;for(let Y=0;Y<G.length;Y++){let wt=G[Y],vt=r.convert(wt.format,wt.colorSpace),nt=r.convert(wt.type),dt=b(wt.internalFormat,vt,nt,wt.normalized,wt.colorSpace);Gt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(T),dt,T.width,T.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(T),dt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,dt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(P,T,F){let G=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(T.depthTexture);if(Y.__renderTarget=T,(!Y.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,T.depthTexture.addEventListener("dispose",m)),Y.__webglTexture===void 0){Y.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,T.depthTexture);let X=r.convert(T.depthTexture.format),yt=r.convert(T.depthTexture.type),ft;T.depthTexture.format===Ti?ft=i.DEPTH_COMPONENT24:T.depthTexture.format===Es&&(ft=i.DEPTH24_STENCIL8);for(let at=0;at<6;at++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ft,T.width,T.height,0,X,yt,null)}}else Q(T.depthTexture,0);let wt=Y.__webglTexture,vt=Vt(T),nt=G?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,dt=T.depthTexture.format===Es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ti)Gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,nt,wt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,dt,nt,wt,0);else if(T.depthTexture.format===Es)Gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,nt,wt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,dt,nt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(P){let T=n.get(P),F=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let G=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),G){let Y=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,G.removeEventListener("dispose",Y)};G.addEventListener("dispose",Y),T.__depthDisposeCallback=Y}T.__boundDepthTexture=G}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(F)for(let G=0;G<6;G++)ne(T.__webglFramebuffer[G],P,G);else{let G=P.texture.mipmaps;G&&G.length>0?ne(T.__webglFramebuffer[0],P,0):ne(T.__webglFramebuffer,P,0)}else if(F){T.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[G]),T.__webglDepthbuffer[G]===void 0)T.__webglDepthbuffer[G]=i.createRenderbuffer(),tt(T.__webglDepthbuffer[G],P,!1);else{let Y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,wt)}}else{let G=P.texture.mipmaps;if(G&&G.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),tt(T.__webglDepthbuffer,P,!1);else{let Y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,wt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(P,T,F){let G=n.get(P);T!==void 0&&Ft(G.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&gt(P)}function bt(P){let T=P.texture,F=n.get(P),G=n.get(T);P.addEventListener("dispose",v);let Y=P.textures,wt=P.isWebGLCubeRenderTarget===!0,vt=Y.length>1;if(vt||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=T.version,o.memory.textures++),wt){F.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(T.mipmaps&&T.mipmaps.length>0){F.__webglFramebuffer[nt]=[];for(let dt=0;dt<T.mipmaps.length;dt++)F.__webglFramebuffer[nt][dt]=i.createFramebuffer()}else F.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){F.__webglFramebuffer=[];for(let nt=0;nt<T.mipmaps.length;nt++)F.__webglFramebuffer[nt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(vt)for(let nt=0,dt=Y.length;nt<dt;nt++){let X=n.get(Y[nt]);X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Gt(P)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let nt=0;nt<Y.length;nt++){let dt=Y[nt];F.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[nt]);let X=r.convert(dt.format,dt.colorSpace),yt=r.convert(dt.type),ft=b(dt.internalFormat,X,yt,dt.normalized,dt.colorSpace,P.isXRRenderTarget===!0),at=Vt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,ft,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,F.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(F.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,T);for(let nt=0;nt<6;nt++)if(T.mipmaps&&T.mipmaps.length>0)for(let dt=0;dt<T.mipmaps.length;dt++)Ft(F.__webglFramebuffer[nt][dt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,dt);else Ft(F.__webglFramebuffer[nt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);g(T)&&w(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let nt=0,dt=Y.length;nt<dt;nt++){let X=Y[nt],yt=n.get(X),ft=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,yt.__webglTexture),Pt(ft,X),Ft(F.__webglFramebuffer,P,X,i.COLOR_ATTACHMENT0+nt,ft,0),g(X)&&w(ft)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(nt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,G.__webglTexture),Pt(nt,T),T.mipmaps&&T.mipmaps.length>0)for(let dt=0;dt<T.mipmaps.length;dt++)Ft(F.__webglFramebuffer[dt],P,T,i.COLOR_ATTACHMENT0,nt,dt);else Ft(F.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,nt,0);g(T)&&w(nt),e.unbindTexture()}P.depthBuffer&&gt(P)}function It(P){let T=P.textures;for(let F=0,G=T.length;F<G;F++){let Y=T[F];if(g(Y)){let wt=y(P),vt=n.get(Y).__webglTexture;e.bindTexture(wt,vt),w(wt),e.unbindTexture()}}}let K=[],Tt=[];function xt(P){if(P.samples>0){if(Gt(P)===!1){let T=P.textures,F=P.width,G=P.height,Y=i.COLOR_BUFFER_BIT,wt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(P),nt=T.length>1;if(nt)for(let X=0;X<T.length;X++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);let dt=P.texture.mipmaps;dt&&dt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let X=0;X<T.length;X++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[X]);let yt=n.get(T[X]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,F,G,0,0,F,G,Y,i.NEAREST),l===!0&&(K.length=0,Tt.length=0,K.push(i.COLOR_ATTACHMENT0+X),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(K.push(wt),Tt.push(wt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let X=0;X<T.length;X++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,vt.__webglColorRenderbuffer[X]);let yt=n.get(T[X]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Vt(P){return Math.min(s.maxSamples,P.samples)}function Gt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function k(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function se(P,T){let F=P.colorSpace,G=P.format,Y=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||F!==No&&F!==yi&&(Ae.getTransfer(F)===Fe?(G!==li||Y!==Bn)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",F)),T}function Z(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.getTextureUnits=U,this.setTextureUnits=z,this.setTexture2D=Q,this.setTexture2DArray=W,this.setTexture3D=ct,this.setTextureCube=q,this.rebindTextures=Mt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Gt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function yw(i,t){function e(n,s=yi){let r,o=Ae.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bd)return i.BYTE;if(n===zd)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===lc)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===Gd)return i.ALPHA;if(n===Wd)return i.RGB;if(n===li)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===dc)return i.RED;if(n===uc)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===fc)return i.RG_INTEGER;if(n===pc)return i.RGBA_INTEGER;if(n===va||n===ya||n===ba||n===_a)if(o===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mc||n===gc||n===xc||n===vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===bc||n===_c||n===wc||n===Mc||n===wa||n===Sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yc||n===bc)return o===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_c)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wc)return r.COMPRESSED_R11_EAC;if(n===Mc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wa)return r.COMPRESSED_RG11_EAC;if(n===Sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ec)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ic)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bc||n===zc||n===Hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bc)return o===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vc||n===Gc||n===Ma||n===Wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var bw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_w=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:bw,fragmentShader:_w,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,_=typeof XRWebGLBinding<"u",p=new uu,g={},w=e.getContextAttributes(),y=null,b=null,S=[],M=[],m=new Ct,v=null,E=null,R=new rn;R.viewport=new Ne;let I=new rn;I.viewport=new Ne;let D=[R,I],O=new sc,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let it=S[J];return it===void 0&&(it=new Hr,S[J]=it),it.getTargetRaySpace()},this.getControllerGrip=function(J){let it=S[J];return it===void 0&&(it=new Hr,S[J]=it),it.getGripSpace()},this.getHand=function(J){let it=S[J];return it===void 0&&(it=new Hr,S[J]=it),it.getHandSpace()};function B(J){let it=M.indexOf(J.inputSource);if(it===-1)return;let Rt=S[it];Rt!==void 0&&(Rt.update(J.inputSource,J.frame,c||o),Rt.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<S.length;J++){let it=M[J];it!==null&&(M[J]=null,S[J].disconnect(it))}U=null,z=null,p.reset();for(let J in g)delete g[J];if(t.setRenderTarget(y),f=null,d=null,u=null,s=null,b=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(m.width,m.height,!1),E!==null){let J=E.camera;J.fov=E.fov,J.zoom=E.zoom,J.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Q),w.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Zt=null,Ft=null;w.depth&&(Ft=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=w.stencil?Es:Ti,Zt=w.stencil?Qr:vi);let tt={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Ke(d.textureWidth,d.textureHeight,{format:li,type:Bn,depthTexture:new ps(d.textureWidth,d.textureHeight,Zt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Rt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ke(f.framebufferWidth,f.framebufferHeight,{format:li,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(J){for(let it=0;it<J.removed.length;it++){let Rt=J.removed[it],Zt=M.indexOf(Rt);Zt>=0&&(M[Zt]=null,S[Zt].disconnect(Rt))}for(let it=0;it<J.added.length;it++){let Rt=J.added[it],Zt=M.indexOf(Rt);if(Zt===-1){for(let tt=0;tt<S.length;tt++)if(tt>=M.length){M.push(Rt),Zt=tt;break}else if(M[tt]===null){M[tt]=Rt,Zt=tt;break}if(Zt===-1)break}let Ft=S[Zt];Ft&&Ft.connect(Rt)}}let W=new L,ct=new L;function q(J,it,Rt){W.setFromMatrixPosition(it.matrixWorld),ct.setFromMatrixPosition(Rt.matrixWorld);let Zt=W.distanceTo(ct),Ft=it.projectionMatrix.elements,tt=Rt.projectionMatrix.elements,ne=Ft[14]/(Ft[10]-1),gt=Ft[14]/(Ft[10]+1),Mt=(Ft[9]+1)/Ft[5],bt=(Ft[9]-1)/Ft[5],It=(Ft[8]-1)/Ft[0],K=(tt[8]+1)/tt[0],Tt=ne*It,xt=ne*K,Vt=Zt/(-It+K),Gt=Vt*-It;if(it.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Gt),J.translateZ(Vt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ft[10]===-1)J.projectionMatrix.copy(it.projectionMatrix),J.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let k=ne+Vt,se=gt+Vt,Z=Tt-Gt,P=xt+(Zt-Gt),T=Mt*gt/se*k,F=bt*gt/se*k;J.projectionMatrix.makePerspective(Z,P,T,F,k,se),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function lt(J,it){it===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(it.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let it=J.near,Rt=J.far;p.texture!==null&&(p.depthNear>0&&(it=p.depthNear),p.depthFar>0&&(Rt=p.depthFar)),O.near=I.near=R.near=it,O.far=I.far=R.far=Rt,(U!==O.near||z!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),U=O.near,z=O.far),O.layers.mask=J.layers.mask|6,R.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let Zt=J.parent,Ft=O.cameras;lt(O,Zt);for(let tt=0;tt<Ft.length;tt++)lt(Ft[tt],Zt);Ft.length===2?q(O,R,I):O.projectionMatrix.copy(R.projectionMatrix),E===null&&J.isPerspectiveCamera&&(E={camera:J,fov:J.fov,zoom:J.zoom}),rt(J,O,Zt)};function rt(J,it,Rt){Rt===null?J.matrix.copy(it.matrixWorld):(J.matrix.copy(Rt.matrixWorld),J.matrix.invert(),J.matrix.multiply(it.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(it.projectionMatrix),J.projectionMatrixInverse.copy(it.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Gs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(J){return g[J]};let kt=null;function Pt(J,it){if(h=it.getViewerPose(c||o),x=it,h!==null){let Rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Zt=!1;Rt.length!==O.cameras.length&&(O.cameras.length=0,Zt=!0);for(let gt=0;gt<Rt.length;gt++){let Mt=Rt[gt],bt=null;if(f!==null)bt=f.getViewport(Mt);else{let K=u.getViewSubImage(d,Mt);bt=K.viewport,gt===0&&(t.setRenderTargetTextures(b,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(b))}let It=D[gt];It===void 0&&(It=new rn,It.layers.enable(gt),It.viewport=new Ne,D[gt]=It),It.matrix.fromArray(Mt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Mt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(bt.x,bt.y,bt.width,bt.height),gt===0&&(O.matrix.copy(It.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Zt===!0&&O.cameras.push(It)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let gt=u.getDepthInformation(Rt[0]);gt&&gt.isValid&&gt.texture&&p.init(gt,s.renderState)}if(Ft&&Ft.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let gt=0;gt<Rt.length;gt++){let Mt=Rt[gt].camera;if(Mt){let bt=g[Mt];bt||(bt=new Wo,g[Mt]=bt);let It=u.getCameraImage(Mt);bt.sourceTexture=It}}}}for(let Rt=0;Rt<S.length;Rt++){let Zt=M[Rt],Ft=S[Rt];Zt!==null&&Ft!==void 0&&Ft.update(Zt,it,c||o)}kt&&kt(J,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),x=null}let Wt=new pm;Wt.setAnimationLoop(Pt),this.setAnimationLoop=function(J){kt=J},this.dispose=function(){}}},ww=new Ee,bm=new ve;bm.set(-1,0,0,0,1,0,0,0,1);function Mw(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Zd(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,w,y,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),x(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,w,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===On&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===On&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let w=t.get(g),y=w.envMap,b=w.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(ww.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,w,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*w,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,w){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===On&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let w=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sw(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){let M=S.program;n.uniformBlockBinding(b,M)}function c(b,S){let M=s[b.id];M===void 0&&(p(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",w));let m=S.program;n.updateUBOMapping(b,m);let v=t.render.frame;r[b.id]!==v&&(d(b),r[b.id]=v)}function h(b){let S=u();b.__bindingPointIndex=S;let M=i.createBuffer(),m=b.__size,v=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,m,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return me("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let S=s[b.id],M=b.uniforms,m=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let v=0,E=M.length;v<E;v++){let R=M[v];if(Array.isArray(R))for(let I=0,D=R.length;I<D;I++)f(R[I],v,I,m);else f(R,v,0,m)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,S,M,m){if(_(b,S,M,m)===!0){let v=b.__offset,E=b.value;if(Array.isArray(E)){let R=0;for(let I=0;I<E.length;I++){let D=E[I],O=g(D);x(D,b.__data,R),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(R+=O.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(E,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,b.__data)}}function x(b,S,M){typeof b=="number"||typeof b=="boolean"?S[0]=b:b.isMatrix3?(S[0]=b.elements[0],S[1]=b.elements[1],S[2]=b.elements[2],S[3]=0,S[4]=b.elements[3],S[5]=b.elements[4],S[6]=b.elements[5],S[7]=0,S[8]=b.elements[6],S[9]=b.elements[7],S[10]=b.elements[8],S[11]=0):ArrayBuffer.isView(b)?S.set(new b.constructor(b.buffer,b.byteOffset,S.length)):b.toArray(S,M)}function _(b,S,M,m){let v=b.value,E=S+"_"+M;if(m[E]===void 0)return typeof v=="number"||typeof v=="boolean"?m[E]=v:ArrayBuffer.isView(v)?m[E]=v.slice():m[E]=v.clone(),!0;{let R=m[E];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return m[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(b){let S=b.uniforms,M=0,m=16;for(let E=0,R=S.length;E<R;E++){let I=Array.isArray(S[E])?S[E]:[S[E]];for(let D=0,O=I.length;D<O;D++){let U=I[D],z=Array.isArray(U.value)?U.value:[U.value];for(let B=0,N=z.length;B<N;B++){let Q=z[B],W=g(Q),ct=M%m,q=ct%W.boundary,lt=ct+q;M+=q,lt!==0&&m-lt<W.storage&&(M+=m-lt),U.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=W.storage}}}let v=M%m;return v>0&&(M+=m-v),b.__size=M,b.__cache={},this}function g(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):de("WebGLRenderer: Unsupported uniform value type.",b),S}function w(b){let S=b.target;S.removeEventListener("dispose",w);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function y(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:y}}var Ew=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function Tw(){return Pi===null&&(Pi=new Vo(Ew,16,16,Ts,hn),Pi.name="DFG_LUT",Pi.minFilter=wn,Pi.magFilter=wn,Pi.wrapS=Si,Pi.wrapT=Si,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var io=class{constructor(t={}){let{canvas:e=Fp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Bn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let _=f,p=new Set([pc,fc,uc]),g=new Set([Bn,vi,jr,Qr,cc,hc]),w=new Uint32Array(4),y=new Int32Array(4),b=new L,S=null,M=null,m=[],v=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,D=null,O=null,U=null,z=null;this._outputColorSpace=Je;let B=0,N=0,Q=null,W=-1,ct=null,q=new Ne,lt=new Ne,rt=null,kt=new Bt(0),Pt=0,Wt=e.width,J=e.height,it=1,Rt=null,Zt=null,Ft=new Ne(0,0,Wt,J),tt=new Ne(0,0,Wt,J),ne=!1,gt=new Gr,Mt=!1,bt=!1,It=new Ee,K=new L,Tt=new Ne,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function Gt(){return Q===null?it:1}let k=n;function se(C,$){return e.getContext(C,$)}let Z,P,T,F,G,Y,wt,vt,nt,dt,X,yt,ft,at,Et,Dt,ie,V,zt,pt,Lt,Ht,At;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Ce,!1),e.addEventListener("webglcontextrestored",Ie,!1),e.addEventListener("webglcontextcreationerror",gn,!1),k===null){let $="webgl2";if(k=se($,C),k===null)throw se($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(C){throw e.removeEventListener("webglcontextlost",Ce,!1),e.removeEventListener("webglcontextrestored",Ie,!1),e.removeEventListener("webglcontextcreationerror",gn,!1),me("WebGLRenderer: "+C.message),C}function jt(){Z=new Db(k),Z.init(),Lt=new yw(k,Z),P=new Mb(k,Z,t,Lt),T=new xw(k,Z),P.reversedDepthBuffer&&d&&T.buffers.depth.setReversed(!0),O=k.createFramebuffer(),U=k.createFramebuffer(),z=k.createFramebuffer(),F=new Fb(k),G=new iw,Y=new vw(k,Z,T,G,P,Lt,F),wt=new Lb(R),vt=new kx(k),Ht=new _b(k,vt),nt=new Nb(k,vt,F,Ht),dt=new kb(k,nt,vt,Ht,F),V=new Ob(k,P,Y),Et=new Sb(G),X=new nw(R,wt,Z,P,Ht,Et),yt=new Mw(R,G),ft=new rw,at=new dw(Z),ie=new bb(R,wt,T,dt,x,l),Dt=new gw(R,dt,P),At=new Sw(k,F,P,T),zt=new wb(k,Z,F),pt=new Ub(k,Z,F),F.programs=X.programs,R.capabilities=P,R.extensions=Z,R.properties=G,R.renderLists=ft,R.shadowMap=Dt,R.state=T,R.info=F}_!==Bn&&(E=new zb(_,e.width,e.height,a,s,r));let Qt=new fu(R,k);this.xr=Qt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=Z.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Z.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(C){C!==void 0&&(it=C,this.setSize(Wt,J,!1))},this.getSize=function(C){return C.set(Wt,J)},this.setSize=function(C,$,mt=!0){if(Qt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}Wt=C,J=$,e.width=Math.floor(C*it),e.height=Math.floor($*it),mt===!0&&(e.style.width=C+"px",e.style.height=$+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(Wt*it,J*it).floor()},this.setDrawingBufferSize=function(C,$,mt){Wt=C,J=$,it=mt,e.width=Math.floor(C*mt),e.height=Math.floor($*mt),this.setViewport(0,0,C,$)},this.setEffects=function(C){if(_===Bn){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let $=0;$<C.length;$++)if(C[$].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(q)},this.getViewport=function(C){return C.copy(Ft)},this.setViewport=function(C,$,mt,st){C.isVector4?Ft.set(C.x,C.y,C.z,C.w):Ft.set(C,$,mt,st),T.viewport(q.copy(Ft).multiplyScalar(it).round())},this.getScissor=function(C){return C.copy(tt)},this.setScissor=function(C,$,mt,st){C.isVector4?tt.set(C.x,C.y,C.z,C.w):tt.set(C,$,mt,st),T.scissor(lt.copy(tt).multiplyScalar(it).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(C){T.setScissorTest(ne=C)},this.setOpaqueSort=function(C){Rt=C},this.setTransparentSort=function(C){Zt=C},this.getClearColor=function(C){return C.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(C=!0,$=!0,mt=!0){let st=0;if(C){let A=!1;if(Q!==null){let H=Q.texture.format;A=p.has(H)}if(A){let H=Q.texture.type,j=g.has(H),et=ie.getClearColor(),_t=ie.getClearAlpha(),Xt=et.r,he=et.g,pe=et.b;j?(w[0]=Xt,w[1]=he,w[2]=pe,w[3]=_t,k.clearBufferuiv(k.COLOR,0,w)):(y[0]=Xt,y[1]=he,y[2]=pe,y[3]=_t,k.clearBufferiv(k.COLOR,0,y))}else st|=k.COLOR_BUFFER_BIT}$&&(st|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(st|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&k.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Ce,!1),e.removeEventListener("webglcontextrestored",Ie,!1),e.removeEventListener("webglcontextcreationerror",gn,!1),ie.dispose(),ft.dispose(),at.dispose(),G.dispose(),wt.dispose(),dt.dispose(),Ht.dispose(),At.dispose(),X.dispose(),Qt.dispose(),Qt.removeEventListener("sessionstart",te),Qt.removeEventListener("sessionend",le),ge.stop()};function Ce(C){C.preventDefault(),Oo("WebGLRenderer: Context Lost."),I=!0}function Ie(){Oo("WebGLRenderer: Context Restored."),I=!1;let C=F.autoReset,$=Dt.enabled,mt=Dt.autoUpdate,st=Dt.needsUpdate,A=Dt.type;jt(),F.autoReset=C,Dt.enabled=$,Dt.autoUpdate=mt,Dt.needsUpdate=st,Dt.type=A}function gn(C){me("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function _n(C){let $=C.target;$.removeEventListener("dispose",_n),ki($)}function ki(C){mr(C),G.remove(C)}function mr(C){let $=G.get(C).programs;$!==void 0&&($.forEach(function(mt){X.releaseProgram(mt)}),C.isShaderMaterial&&X.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,mt,st,A,H){$===null&&($=xt);let j=A.isMesh&&A.matrixWorld.determinantAffine()<0,et=un(C,$,mt,st,A);T.setMaterial(st,j);let _t=mt.index,Xt=1;if(st.wireframe===!0){if(_t=nt.getWireframeAttribute(mt),_t===void 0)return;Xt=2}let he=mt.drawRange,pe=mt.attributes.position,Ut=he.start*Xt,ce=(he.start+he.count)*Xt;H!==null&&(Ut=Math.max(Ut,H.start*Xt),ce=Math.min(ce,(H.start+H.count)*Xt)),_t!==null?(Ut=Math.max(Ut,0),ce=Math.min(ce,_t.count)):pe!=null&&(Ut=Math.max(Ut,0),ce=Math.min(ce,pe.count));let oe=ce-Ut;if(oe<0||oe===1/0)return;Ht.setup(A,st,et,mt,_t);let Me,ke=zt;if(_t!==null&&(Me=vt.get(_t),ke=pt,ke.setIndex(Me)),A.isMesh)st.wireframe===!0?(T.setLineWidth(st.wireframeLinewidth*Gt()),ke.setMode(k.LINES)):ke.setMode(k.TRIANGLES);else if(A.isLine){let fn=st.linewidth;fn===void 0&&(fn=1),T.setLineWidth(fn*Gt()),A.isLineSegments?ke.setMode(k.LINES):A.isLineLoop?ke.setMode(k.LINE_LOOP):ke.setMode(k.LINE_STRIP)}else A.isPoints?ke.setMode(k.POINTS):A.isSprite&&ke.setMode(k.TRIANGLES);if(A.isBatchedMesh)if(Z.get("WEBGL_multi_draw"))ke.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{let fn=A._multiDrawStarts,ee=A._multiDrawCounts,Nn=A._multiDrawCount,De=_t?vt.get(_t).bytesPerElement:1,ti=G.get(st).currentProgram.getUniforms();for(let wi=0;wi<Nn;wi++)ti.setValue(k,"_gl_DrawID",wi),ke.render(fn[wi]/De,ee[wi])}else if(A.isInstancedMesh)ke.renderInstances(Ut,oe,A.count);else if(mt.isInstancedBufferGeometry){let fn=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,ee=Math.min(mt.instanceCount,fn);ke.renderInstances(Ut,oe,ee)}else ke.render(Ut,oe)};function ht(C,$,mt,st){D!==null&&C.isNodeMaterial&&D.setObject(st,C),Mt===!0&&Et.setState(C,mt,!1),C.transparent===!0&&C.side===Pn&&C.forceSinglePass===!1?(C.side=On,C.needsUpdate=!0,An(C,$,st),C.side=Ii,C.needsUpdate=!0,An(C,$,st),C.side=Pn):An(C,$,st)}this.compile=function(C,$,mt=null){mt===null&&(mt=C),D!==null&&D.renderStart(C,$,mt),M=at.get(mt),M.init($),v.push(M),mt.traverseVisible(function(A){A.isLight&&A.layers.test($.layers)&&(M.pushLight(A),A.castShadow&&M.pushShadow(A))}),C!==mt&&C.traverseVisible(function(A){A.isLight&&A.layers.test($.layers)&&(M.pushLight(A),A.castShadow&&M.pushShadow(A))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),bt=this.localClippingEnabled,Mt=Et.init(this.clippingPlanes,bt),Mt===!0&&Et.setGlobalState(this.clippingPlanes,$),D!==null&&Dt.render(M.state.shadowsArray,mt,$);let st=new Set;return C.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;let H=A.material;if(H)if(Array.isArray(H))for(let j=0;j<H.length;j++){let et=H[j];ht(et,mt,$,A),st.add(et)}else ht(H,mt,$,A),st.add(H)}),M=v.pop(),D!==null&&D.renderEnd(),st},this.compileAsync=function(C,$,mt=null){let st=this.compile(C,$,mt);return new Promise(A=>{function H(){if(st.forEach(function(j){let _t=G.get(j).currentProgram;(_t===void 0||_t.isReady())&&st.delete(j)}),st.size===0){A(C);return}setTimeout(H,10)}Z.get("KHR_parallel_shader_compile")!==null?H():setTimeout(H,10)})};let Jt=null;function $t(C){Jt&&Jt(C)}function te(){ge.stop()}function le(){ge.start()}let ge=new pm;ge.setAnimationLoop($t),typeof self<"u"&&ge.setContext(self),this.setAnimationLoop=function(C){Jt=C,Qt.setAnimationLoop(C),C===null?ge.stop():ge.start()},Qt.addEventListener("sessionstart",te),Qt.addEventListener("sessionend",le),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(C,$);let mt=Qt.enabled===!0&&Qt.isPresenting===!0,st=E!==null&&(Q===null||mt)&&E.begin(R,Q);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Qt.enabled===!0&&Qt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Qt.cameraAutoUpdate===!0&&Qt.updateCamera($),$=Qt.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,$,Q),M=at.get(C,v.length),M.init($),M.state.textureUnits=Y.getTextureUnits(),v.push(M),It.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),gt.setFromProjectionMatrix(It,mi,$.reversedDepth),bt=this.localClippingEnabled,Mt=Et.init(this.clippingPlanes,bt),S=ft.get(C,m.length),S.init(),m.push(S),Qt.enabled===!0&&Qt.isPresenting===!0){let j=R.xr.getDepthSensingMesh();j!==null&&en(j,$,-1/0,R.sortObjects)}en(C,$,0,R.sortObjects),S.finish(),D!==null&&D.updateLights(M.state.lightsArray),R.sortObjects===!0&&S.sort(Rt,Zt),Vt=Qt.enabled===!1||Qt.isPresenting===!1||Qt.hasDepthSensing()===!1,Vt&&ie.addToRenderList(S,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Mt===!0&&Et.beginShadows();let A=M.state.shadowsArray;if(Dt.render(A,C,$),Mt===!0&&Et.endShadows(),(st&&E.hasRenderPass())===!1){let j=S.opaque,et=S.transmissive;if(M.setupLights(),$.isArrayCamera){let _t=$.cameras;if(et.length>0)for(let Xt=0,he=_t.length;Xt<he;Xt++){let pe=_t[Xt];xn(j,et,C,pe)}Vt&&ie.render(C);for(let Xt=0,he=_t.length;Xt<he;Xt++){let pe=_t[Xt];Ze(S,C,pe,pe.viewport)}}else et.length>0&&xn(j,et,C,$),Vt&&ie.render(C),Ze(S,C,$)}Q!==null&&N===0&&(Y.updateMultisampleRenderTarget(Q),Y.updateRenderTargetMipmap(Q)),st&&E.end(R),C.isScene===!0&&C.onAfterRender(R,C,$),Ht.resetDefaultState(),W=-1,ct=null,v.pop(),v.length>0?(M=v[v.length-1],Y.setTextureUnits(M.state.textureUnits),Mt===!0&&Et.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?S=m[m.length-1]:S=null,D!==null&&D.renderEnd()};function en(C,$,mt,st){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)mt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLightProbeGrid)M.pushLightProbeGrid(C);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(gt)){st&&Tt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(It);let j=dt.update(C),et=C.material;et.visible&&S.push(C,j,et,mt,Tt.z,null,$)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(gt))){let j=dt.update(C),et=C.material;if(st&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Tt.copy(C.boundingSphere.center)):(j.boundingSphere===null&&j.computeBoundingSphere(),Tt.copy(j.boundingSphere.center)),Tt.applyMatrix4(C.matrixWorld).applyMatrix4(It)),Array.isArray(et)){let _t=j.groups;for(let Xt=0,he=_t.length;Xt<he;Xt++){let pe=_t[Xt],Ut=et[pe.materialIndex];Ut&&Ut.visible&&S.push(C,j,Ut,mt,Tt.z,pe,$)}}else et.visible&&S.push(C,j,et,mt,Tt.z,null,$)}}let H=C.children;for(let j=0,et=H.length;j<et;j++)en(H[j],$,mt,st)}function Ze(C,$,mt,st){let{opaque:A,transmissive:H,transparent:j}=C;M.setupLightsView(mt),Mt===!0&&Et.setGlobalState(R.clippingPlanes,mt),st&&T.viewport(q.copy(st)),A.length>0&&dn(A,$,mt),H.length>0&&dn(H,$,mt),j.length>0&&dn(j,$,mt),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function xn(C,$,mt,st){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[st.id]===void 0){let Ut=Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[st.id]=new Ke(1,1,{generateMipmaps:!0,type:Ut?hn:Bn,minFilter:Ss,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let H=M.state.transmissionRenderTarget[st.id],j=st.viewport||q;H.setSize(j.z*R.transmissionResolutionScale,j.w*R.transmissionResolutionScale);let et=R.getRenderTarget(),_t=R.getActiveCubeFace(),Xt=R.getActiveMipmapLevel();R.setRenderTarget(H),R.getClearColor(kt),Pt=R.getClearAlpha(),Pt<1&&R.setClearColor(16777215,.5),R.clear(),Vt&&ie.render(mt);let he=R.toneMapping;R.toneMapping=xi;let pe=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),M.setupLightsView(st),Mt===!0&&Et.setGlobalState(R.clippingPlanes,st),dn(C,mt,st),Y.updateMultisampleRenderTarget(H),Y.updateRenderTargetMipmap(H),Z.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ce=0,oe=$.length;ce<oe;ce++){let Me=$[ce],{object:ke,geometry:fn,material:ee,group:Nn}=Me;if(ee.side===Pn&&ke.layers.test(st.layers)){let De=ee.side;ee.side=On,ee.needsUpdate=!0,Le(ke,mt,st,fn,ee,Nn),ee.side=De,ee.needsUpdate=!0,Ut=!0}}Ut===!0&&(Y.updateMultisampleRenderTarget(H),Y.updateRenderTargetMipmap(H))}R.setRenderTarget(et,_t,Xt),R.setClearColor(kt,Pt),pe!==void 0&&(st.viewport=pe),R.toneMapping=he}function dn(C,$,mt){let st=$.isScene===!0?$.overrideMaterial:null;for(let A=0,H=C.length;A<H;A++){let j=C[A],{object:et,geometry:_t,group:Xt}=j,he=j.material;he.allowOverride===!0&&st!==null&&(he=st),et.layers.test(mt.layers)&&Le(et,$,mt,_t,he,Xt)}}function Le(C,$,mt,st,A,H){D!==null&&A.isNodeMaterial&&D.setObject(C,A),C.onBeforeRender(R,$,mt,st,A,H),C.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),A.onBeforeRender(R,$,mt,st,C,H),A.transparent===!0&&A.side===Pn&&A.forceSinglePass===!1?(A.side=On,A.needsUpdate=!0,R.renderBufferDirect(mt,$,st,A,C,H),A.side=Ii,A.needsUpdate=!0,R.renderBufferDirect(mt,$,st,A,C,H),A.side=Pn):R.renderBufferDirect(mt,$,st,A,C,H),C.onAfterRender(R,$,mt,st,A,H)}function An(C,$,mt){$.isScene!==!0&&($=xt);let st=G.get(C),A=M.state.lights,H=M.state.shadowsArray,j=A.state.version,et=X.getParameters(C,A.state,H,$,mt,M.state.lightProbeGridArray),_t=X.getProgramCacheKey(et),Xt=st.programs;st.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?$.environment:null,st.fog=$.fog;let he=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;st.envMap=wt.get(C.envMap||st.environment,he),st.envMapRotation=st.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,Xt===void 0&&(C.addEventListener("dispose",_n),Xt=new Map,st.programs=Xt);let pe=Xt.get(_t);if(pe!==void 0){if(st.currentProgram===pe&&st.lightsStateVersion===j)return ns(C,et),pe}else et.uniforms=X.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,mt,et),C.onBeforeCompile(et,R),pe=X.acquireProgram(et,_t),Xt.set(_t,pe),st.uniforms=et.uniforms;let Ut=st.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ut.clippingPlanes=Et.uniform),ns(C,et),st.needsLights=Wh(C),st.lightsStateVersion=j,st.needsLights&&(Ut.ambientLightColor.value=A.state.ambient,Ut.lightProbe.value=A.state.probe,Ut.sunLights.value=A.state.sun,Ut.sunLightShadows.value=A.state.sunShadow,Ut.directionalLights.value=A.state.directional,Ut.directionalLightShadows.value=A.state.directionalShadow,Ut.spotLights.value=A.state.spot,Ut.spotLightShadows.value=A.state.spotShadow,Ut.rectAreaLights.value=A.state.rectArea,Ut.ltc_1.value=A.state.rectAreaLTC1,Ut.ltc_2.value=A.state.rectAreaLTC2,Ut.pointLights.value=A.state.point,Ut.pointLightShadows.value=A.state.pointShadow,Ut.hemisphereLights.value=A.state.hemi,Ut.sunShadowMatrix.value=A.state.sunShadowMatrix,Ut.sunShadowCascade.value=A.state.sunShadowCascade,Ut.directionalShadowMatrix.value=A.state.directionalShadowMatrix,Ut.spotLightMatrix.value=A.state.spotLightMatrix,Ut.spotLightMap.value=A.state.spotLightMap,Ut.pointShadowMatrix.value=A.state.pointShadowMatrix),st.lightProbeGrid=M.state.lightProbeGridArray.length>0,st.currentProgram=pe,st.uniformsList=null,pe}function es(C){if(C.uniformsList===null){let $=C.currentProgram.getUniforms();C.uniformsList=no.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function ns(C,$){let mt=G.get(C);mt.outputColorSpace=$.outputColorSpace,mt.batching=$.batching,mt.batchingColor=$.batchingColor,mt.instancing=$.instancing,mt.instancingColor=$.instancingColor,mt.instancingMorph=$.instancingMorph,mt.skinning=$.skinning,mt.morphTargets=$.morphTargets,mt.morphNormals=$.morphNormals,mt.morphColors=$.morphColors,mt.morphTargetsCount=$.morphTargetsCount,mt.numClippingPlanes=$.numClippingPlanes,mt.numIntersection=$.numClipIntersection,mt.vertexAlphas=$.vertexAlphas,mt.vertexTangents=$.vertexTangents,mt.toneMapping=$.toneMapping}function bo(C,$){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;b.setFromMatrixPosition($.matrixWorld);for(let mt=0,st=C.length;mt<st;mt++){let A=C[mt];if(A.texture!==null&&A.boundingBox.containsPoint(b))return A}return null}function un(C,$,mt,st,A){$.isScene!==!0&&($=xt),Y.resetTextureUnits();let H=$.fog,j=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?$.environment:null,et=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ae.workingColorSpace,_t=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,Xt=wt.get(st.envMap||j,_t),he=st.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,pe=!!mt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Ut=!!mt.morphAttributes.position,ce=!!mt.morphAttributes.normal,oe=!!mt.morphAttributes.color,Me=xi;st.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Me=R.toneMapping);let ke=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,fn=ke!==void 0?ke.length:0,ee=G.get(st),Nn=M.state.lights;if(Mt===!0&&(bt===!0||C!==ct)){let Xe=C===ct&&st.id===W;Et.setState(st,C,Xe)}let De=!1;st.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Nn.state.version||ee.outputColorSpace!==et||A.isBatchedMesh&&ee.batching===!1||!A.isBatchedMesh&&ee.batching===!0||A.isBatchedMesh&&ee.batchingColor===!0&&A._colorsTexture===null||A.isBatchedMesh&&ee.batchingColor===!1&&A._colorsTexture!==null||A.isInstancedMesh&&ee.instancing===!1||!A.isInstancedMesh&&ee.instancing===!0||A.isSkinnedMesh&&ee.skinning===!1||!A.isSkinnedMesh&&ee.skinning===!0||A.isInstancedMesh&&ee.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&ee.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&ee.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&ee.instancingMorph===!1&&A.morphTexture!==null||ee.envMap!==Xt||st.fog===!0&&ee.fog!==H||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Et.numPlanes||ee.numIntersection!==Et.numIntersection)||ee.vertexAlphas!==he||ee.vertexTangents!==pe||ee.morphTargets!==Ut||ee.morphNormals!==ce||ee.morphColors!==oe||ee.toneMapping!==Me||ee.morphTargetsCount!==fn||!!ee.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(De=!0):(De=!0,ee.__version=st.version);let ti=ee.currentProgram;De===!0&&(ti=An(st,$,A),D&&st.isNodeMaterial&&D.onUpdateProgram(st,ti,ee));let wi=!1,is=!1,gr=!1,Ve=ti.getUniforms(),sn=ee.uniforms;if(T.useProgram(ti.program)&&(wi=!0,is=!0,gr=!0),st.id!==W&&(W=st.id,is=!0),ee.needsLights){let Xe=bo(M.state.lightProbeGridArray,A);ee.lightProbeGrid!==Xe&&(ee.lightProbeGrid=Xe,is=!0)}if(wi||ct!==C){T.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ve.setValue(k,"projectionMatrix",C.projectionMatrix),Ve.setValue(k,"viewMatrix",C.matrixWorldInverse);let rs=Ve.map.cameraPosition;rs!==void 0&&rs.setValue(k,K.setFromMatrixPosition(C.matrixWorld)),P.logarithmicDepthBuffer&&Ve.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Ve.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),ct!==C&&(ct=C,is=!0,gr=!0)}if(ee.needsLights&&(Nn.state.sunShadowMap.length>0&&Ve.setValue(k,"sunShadowMap",Nn.state.sunShadowMap,Y),Nn.state.directionalShadowMap.length>0&&Ve.setValue(k,"directionalShadowMap",Nn.state.directionalShadowMap,Y),Nn.state.spotShadowMap.length>0&&Ve.setValue(k,"spotShadowMap",Nn.state.spotShadowMap,Y),Nn.state.pointShadowMap.length>0&&Ve.setValue(k,"pointShadowMap",Nn.state.pointShadowMap,Y)),A.isSkinnedMesh){Ve.setOptional(k,A,"bindMatrix"),Ve.setOptional(k,A,"bindMatrixInverse");let Xe=A.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Ve.setValue(k,"boneTexture",Xe.boneTexture,Y))}A.isBatchedMesh&&(Ve.setOptional(k,A,"batchingTexture"),Ve.setValue(k,"batchingTexture",A._matricesTexture,Y),Ve.setOptional(k,A,"batchingIdTexture"),Ve.setValue(k,"batchingIdTexture",A._indirectTexture,Y),Ve.setOptional(k,A,"batchingColorTexture"),A._colorsTexture!==null&&Ve.setValue(k,"batchingColorTexture",A._colorsTexture,Y));let ss=mt.morphAttributes;if((ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0)&&V.update(A,mt,ti),(is||ee.receiveShadow!==A.receiveShadow)&&(ee.receiveShadow=A.receiveShadow,Ve.setValue(k,"receiveShadow",A.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&$.environment!==null&&(sn.envMapIntensity.value=$.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=Tw()),is){if(Ve.setValue(k,"toneMappingExposure",R.toneMappingExposure),ee.needsLights&&Gh(sn,gr),H&&st.fog===!0&&yt.refreshFogUniforms(sn,H),yt.refreshMaterialUniforms(sn,st,it,J,M.state.transmissionRenderTarget[C.id]),ee.needsLights&&ee.lightProbeGrid){let Xe=ee.lightProbeGrid;sn.probesSH.value=Xe.texture,sn.probesMin.value.copy(Xe.boundingBox.min),sn.probesMax.value.copy(Xe.boundingBox.max),sn.probesResolution.value.copy(Xe.resolution)}no.upload(k,es(ee),sn,Y)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(no.upload(k,es(ee),sn,Y),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Ve.setValue(k,"center",A.center),Ve.setValue(k,"modelViewMatrix",A.modelViewMatrix),Ve.setValue(k,"normalMatrix",A.normalMatrix),Ve.setValue(k,"modelMatrix",A.matrixWorld),st.uniformsGroups!==void 0){let Xe=st.uniformsGroups;for(let rs=0,xr=Xe.length;rs<xr;rs++){let gf=Xe[rs];At.update(gf,ti),At.bind(gf,ti)}}return ti}function Gh(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.sunLights.needsUpdate=$,C.sunLightShadows.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function Wh(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(C,$,mt){let st=G.get(C);st.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),G.get(C.texture).__webglTexture=$,G.get(C.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:mt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,$){let mt=G.get(C);mt.__webglFramebuffer=$,mt.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,mt=0){Q=C,B=$,N=mt;let st=null,A=!1,H=!1;if(C){let et=G.get(C);if(et.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(k.FRAMEBUFFER,et.__webglFramebuffer),q.copy(C.viewport),lt.copy(C.scissor),rt=C.scissorTest,T.viewport(q),T.scissor(lt),T.setScissorTest(rt),W=-1;return}else if(et.__webglFramebuffer===void 0)Y.setupRenderTarget(C);else if(et.__hasExternalTextures)Y.rebindTextures(C,G.get(C.texture).__webglTexture,G.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let he=C.depthTexture;if(et.__boundDepthTexture!==he){if(he!==null&&G.has(he)&&(C.width!==he.image.width||C.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(C)}}let _t=C.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(H=!0);let Xt=G.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xt[$])?st=Xt[$][mt]:st=Xt[$],A=!0):C.samples>0&&Y.useMultisampledRTT(C)===!1?st=G.get(C).__webglMultisampledFramebuffer:Array.isArray(Xt)?st=Xt[mt]:st=Xt,q.copy(C.viewport),lt.copy(C.scissor),rt=C.scissorTest}else q.copy(Ft).multiplyScalar(it).floor(),lt.copy(tt).multiplyScalar(it).floor(),rt=ne;if(mt!==0&&(st=O),T.bindFramebuffer(k.FRAMEBUFFER,st)&&T.drawBuffers(C,st),T.viewport(q),T.scissor(lt),T.setScissorTest(rt),A){let et=G.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+$,et.__webglTexture,mt)}else if(H){let et=$;for(let _t=0;_t<C.textures.length;_t++){let Xt=G.get(C.textures[_t]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+_t,Xt.__webglTexture,mt,et)}}else if(C!==null&&mt!==0){let et=G.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,et.__webglTexture,mt)}W=-1};function _o(C){let $=G.get(C);return($.__readFormat!==C.format||$.__readType!==C.type)&&($.__readFormat=C.format,$.__readType=C.type,$.__formatReadable=P.textureFormatReadable(C.format),$.__typeReadable=P.textureTypeReadable(C.type)),$}this.readRenderTargetPixels=function(C,$,mt,st,A,H,j,et=0){if(!(C&&C.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=G.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&j!==void 0&&(_t=_t[j]),_t){T.bindFramebuffer(k.FRAMEBUFFER,_t);try{let Xt=C.textures[et],he=Xt.format,pe=Xt.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+et);let Ut=_o(Xt);if(Ut.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-st&&mt>=0&&mt<=C.height-A&&k.readPixels($,mt,st,A,Lt.convert(he),Lt.convert(pe),H)}finally{let Xt=Q!==null?G.get(Q).__webglFramebuffer:null;T.bindFramebuffer(k.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(C,$,mt,st,A,H,j,et=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=G.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&j!==void 0&&(_t=_t[j]),_t)if($>=0&&$<=C.width-st&&mt>=0&&mt<=C.height-A){T.bindFramebuffer(k.FRAMEBUFFER,_t);let Xt=C.textures[et],he=Xt.format,pe=Xt.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+et);let Ut=_o(Xt);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ce),k.bufferData(k.PIXEL_PACK_BUFFER,H.byteLength,k.STREAM_READ),k.readPixels($,mt,st,A,Lt.convert(he),Lt.convert(pe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let oe=Q!==null?G.get(Q).__webglFramebuffer:null;T.bindFramebuffer(k.FRAMEBUFFER,oe);let Me=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await kp(k,Me,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ce),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,H),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ce),k.deleteSync(Me),H}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,$=null,mt=0){let st=Math.pow(2,-mt),A=Math.floor(C.image.width*st),H=Math.floor(C.image.height*st),j=$!==null?$.x:0,et=$!==null?$.y:0;Y.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,mt,0,0,j,et,A,H),T.unbindTexture()},this.copyTextureToTexture=function(C,$,mt=null,st=null,A=0,H=0){let j,et,_t,Xt,he,pe,Ut,ce,oe,Me=C.isCompressedTexture?C.mipmaps[H]:C.image;if(mt!==null)j=mt.max.x-mt.min.x,et=mt.max.y-mt.min.y,_t=mt.isBox3?mt.max.z-mt.min.z:1,Xt=mt.min.x,he=mt.min.y,pe=mt.isBox3?mt.min.z:0;else{let sn=Math.pow(2,-A);j=Math.floor(Me.width*sn),et=Math.floor(Me.height*sn),C.isDataArrayTexture?_t=Me.depth:C.isData3DTexture?_t=Math.floor(Me.depth*sn):_t=1,Xt=0,he=0,pe=0}st!==null?(Ut=st.x,ce=st.y,oe=st.z):(Ut=0,ce=0,oe=0);let ke=Lt.convert($.format),fn=Lt.convert($.type),ee;$.isData3DTexture?(Y.setTexture3D($,0),ee=k.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Y.setTexture2DArray($,0),ee=k.TEXTURE_2D_ARRAY):(Y.setTexture2D($,0),ee=k.TEXTURE_2D),T.activeTexture(k.TEXTURE0),T.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,$.flipY),T.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),T.pixelStorei(k.UNPACK_ALIGNMENT,$.unpackAlignment);let Nn=T.getParameter(k.UNPACK_ROW_LENGTH),De=T.getParameter(k.UNPACK_IMAGE_HEIGHT),ti=T.getParameter(k.UNPACK_SKIP_PIXELS),wi=T.getParameter(k.UNPACK_SKIP_ROWS),is=T.getParameter(k.UNPACK_SKIP_IMAGES);T.pixelStorei(k.UNPACK_ROW_LENGTH,Me.width),T.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Me.height),T.pixelStorei(k.UNPACK_SKIP_PIXELS,Xt),T.pixelStorei(k.UNPACK_SKIP_ROWS,he),T.pixelStorei(k.UNPACK_SKIP_IMAGES,pe);let gr=C.isDataArrayTexture||C.isData3DTexture,Ve=$.isDataArrayTexture||$.isData3DTexture;if(C.isDepthTexture){let sn=G.get(C),ss=G.get($),Xe=G.get(sn.__renderTarget),rs=G.get(ss.__renderTarget);T.bindFramebuffer(k.READ_FRAMEBUFFER,Xe.__webglFramebuffer),T.bindFramebuffer(k.DRAW_FRAMEBUFFER,rs.__webglFramebuffer);for(let xr=0;xr<_t;xr++)gr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,G.get(C).__webglTexture,A,pe+xr),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,G.get($).__webglTexture,H,oe+xr)),k.blitFramebuffer(Xt,he,j,et,Ut,ce,j,et,k.DEPTH_BUFFER_BIT,k.NEAREST);T.bindFramebuffer(k.READ_FRAMEBUFFER,null),T.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(A!==0||C.isRenderTargetTexture||G.has(C)){let sn=G.get(C),ss=G.get($);T.bindFramebuffer(k.READ_FRAMEBUFFER,U),T.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let Xe=0;Xe<_t;Xe++)gr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,sn.__webglTexture,A,pe+Xe):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,sn.__webglTexture,A),Ve?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ss.__webglTexture,H,oe+Xe):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ss.__webglTexture,H),A!==0?k.blitFramebuffer(Xt,he,j,et,Ut,ce,j,et,k.COLOR_BUFFER_BIT,k.NEAREST):Ve?k.copyTexSubImage3D(ee,H,Ut,ce,oe+Xe,Xt,he,j,et):k.copyTexSubImage2D(ee,H,Ut,ce,Xt,he,j,et);T.bindFramebuffer(k.READ_FRAMEBUFFER,null),T.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ve?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(ee,H,Ut,ce,oe,j,et,_t,ke,fn,Me.data):$.isCompressedArrayTexture?k.compressedTexSubImage3D(ee,H,Ut,ce,oe,j,et,_t,ke,Me.data):k.texSubImage3D(ee,H,Ut,ce,oe,j,et,_t,ke,fn,Me):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,H,Ut,ce,j,et,ke,fn,Me.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,H,Ut,ce,Me.width,Me.height,ke,Me.data):k.texSubImage2D(k.TEXTURE_2D,H,Ut,ce,j,et,ke,fn,Me);T.pixelStorei(k.UNPACK_ROW_LENGTH,Nn),T.pixelStorei(k.UNPACK_IMAGE_HEIGHT,De),T.pixelStorei(k.UNPACK_SKIP_PIXELS,ti),T.pixelStorei(k.UNPACK_SKIP_ROWS,wi),T.pixelStorei(k.UNPACK_SKIP_IMAGES,is),H===0&&$.generateMipmaps&&k.generateMipmap(ee),T.unbindTexture()},this.initRenderTarget=function(C){G.get(C).__webglFramebuffer===void 0&&Y.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Y.setTextureCube(C,0):C.isData3DTexture?Y.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Y.setTexture2DArray(C,0):Y.setTexture2D(C,0),T.unbindTexture()},this.resetState=function(){B=0,N=0,Q=null,T.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var ro={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Aw=new bs(-1,1,1,-1,0,1),pu=class extends _e{constructor(){super(),this.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ae([0,2,0,0,2,0],2))}},Rw=new pu,As=class{constructor(t){this._mesh=new St(Rw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Aw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var eh=class extends Kn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof He?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ci.clone(t.uniforms),this.material=new He({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new As(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Aa=class extends Kn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},nh=class extends Kn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ih=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Ct);this._width=n.width,this._height=n.height,e=new Ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new eh(ro),this.copyPass.material.blending=oi,this.timer=new la}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Aa!==void 0&&(o instanceof Aa?n=!0:o instanceof nh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var sh=class extends Kn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Bt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var _m={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var oo=class i extends Kn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Ct(t.x,t.y):new Ct(256,256),this.clearColor=new Bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ke(r,o,{type:hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ke(r,o,{type:hn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Ke(r,o,{type:hn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=_m;this.highPassUniforms=ci.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new He({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ct(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ci.clone(ro.uniforms),this.blendMaterial=new He({uniforms:this.copyUniforms,vertexShader:ro.vertexShader,fragmentShader:ro.fragmentShader,premultipliedAlpha:!0,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Bt,this._oldClearAlpha=1,this._basic=new Ue,this._fsQuad=new As(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ct(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new He({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ct(.5,.5)},direction:{value:new Ct(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new He({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};oo.BlurDirectionX=new Ct(1,0);oo.BlurDirectionY=new Ct(0,1);var Ra={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ca=class extends Kn{constructor(){super(),this.isOutputPass=!0,this.uniforms=ci.clone(Ra.uniforms),this.material=new Yr({name:Ra.name,uniforms:this.uniforms,vertexShader:Ra.vertexShader,fragmentShader:Ra.fragmentShader}),this._fsQuad=new As(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ae.getTransfer(this._outputColorSpace)===Fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ha?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===da?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===fa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ia=new L;function hi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ia.copy(t),Ia[n]=0,Ia.normalize();let c=.5*o/(o+a),h=1-Ia.angleTo(i)/l;return Math.sign(Ia[e])===1?h*c:a/(o+a)+c+c*(1-h)}var ao=class i extends be{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,x=u.length/6,_=new L,p=.5/o;for(let g=0,w=0;g<u.length;g+=3,w+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/x)){case 0:_.set(1,0,0),f[w+0]=hi(_,c,"z","y",r,n),f[w+1]=1-hi(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[w+0]=1-hi(_,c,"z","y",r,n),f[w+1]=1-hi(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[w+0]=1-hi(_,c,"x","z",r,t),f[w+1]=hi(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[w+0]=1-hi(_,c,"x","z",r,t),f[w+1]=1-hi(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[w+0]=1-hi(_,c,"x","y",r,t),f[w+1]=1-hi(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[w+0]=hi(_,c,"x","y",r,t),f[w+1]=1-hi(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var wm=new Map;function ot(i,{rough:t=.85,metal:e=0,emissive:n=null,emissiveIntensity:s=1,opacity:r=1}={}){let o=[i,t,e,n,s,r].join("|"),a=wm.get(o);return a||(a=new xe({color:i,roughness:t,metalness:e}),n&&(a.emissive=new Bt(n),a.emissiveIntensity=s),r<1&&(a.transparent=!0,a.opacity=r),wm.set(o,a)),a}function Ot(i,t,e,n,{r:s=.02}={}){let r=Math.max(0,Math.min(s,Math.min(i,t,e)/2-.001)),o=r>.002?new ao(i,t,e,2,r):new be(i,t,e);return o.translate(0,t/2,0),new St(o,n)}function fe(i,t,e,n,s=28){let r=new Ge(i,t,e,s);return r.translate(0,e/2,0),new St(r,n)}function ut(i,t=0,e=0,n=0){return i.position.set(t,e,n),i}function Ji(i){let t=i>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Mm=2.4;function Am(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new cn(e);return n.wrapS=n.wrapT=ds,n.colorSpace=Je,n.anisotropy=8,n}function Rm(i,t){let e=new Bt(i),n={};return e.getHSL(n),e.setHSL(n.h,n.s,Math.min(1,Math.max(0,n.l+t))),`#${e.getHexString()}`}function Sm(i){return Am(1024,(t,e)=>{let n=Ji(i.length*97+i.charCodeAt(3)),s=16,r=e/s;for(let o=0;o<s;o++){let a=-n()*e*.5;for(;a<e;){let l=e*(.35+n()*.35);t.fillStyle=Rm(i,(n()-.5)*.09),t.fillRect(a,o*r,l,r),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,o*r,1.5,r),t.strokeStyle="rgba(0,0,0,0.05)";for(let c=0;c<3;c++){let h=o*r+n()*r;t.beginPath(),t.moveTo(a,h),t.lineTo(a+l,h+(n()-.5)*3),t.stroke()}a+=l}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,o*r,e,1.5)}})}function Em(i,t,e){return Am(512,(n,s)=>{let r=Ji(t*31+i.charCodeAt(2)),o=s/t;n.fillStyle=e,n.fillRect(0,0,s,s);for(let a=0;a<t;a++)for(let l=0;l<t;l++)n.fillStyle=Rm(i,(r()-.5)*.05),n.fillRect(a*o+2,l*o+2,o-4,o-4)})}var Tm={oak:()=>Sm("#c7a47c"),walnut:()=>Sm("#94705a"),tile:()=>Em("#d5dade",4,"#aab0b8"),stone:()=>Em("#a2a7ae",3,"#7c828b")},mu=new Map;function Cw(i){let t=Tm[i]?i:"oak";return mu.has(t)||mu.set(t,new xe({map:Tm[t](),roughness:t==="tile"||t==="stone"?.55:.75})),mu.get(t)}function Cm(i,t){let e=new Mn(i.w,i.d);e.rotateX(-Math.PI/2),e.translate(i.x+i.w/2,0,i.z+i.d/2);let n=e.attributes.position,s=e.attributes.uv;for(let o=0;o<n.count;o++)s.setXY(o,n.getX(o)/Mm,n.getZ(o)/Mm);let r=new St(e,Cw(t));return r.receiveShadow=!0,r}function Pe(i,t={}){return i.replace(/\{(\w+)\}/g,(e,n)=>t[n]??e)}var Im=["ceiling","pendant","spots","floor","table","strip"],rh=["north","south","east","west"],gu=class extends Error{};var gT={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homebridge:{name:"Homebridge",short:"Homebridge"},homekit:{name:"Apple Home",short:"Apple Home"},roborock:{name:"Roborock",short:"Roborock"},tv:{name:Pe("TVs"),short:Pe("TV")}};var Iw=["classic","slim","full","spiral"],Pw=["green","blue","frosted","white","silver","gold"],Lw=["classic","silver","candy","rainbow","none"],Dw=["star","snowflake","none"],Nw=["swag","straight","curtain"],Pm=["multi","warm","cool","blue","icy","red","green","purple"],Lm=["steady","twinkle","chase","fade"],Uw={classic:.6,slim:.36,full:.78,spiral:.5},Ki=(i,t,e)=>t.includes(i)?i:e;function Fw(i=new Date){let t=i.getMonth(),e=i.getDate();return t===10&&e>=15||t===11||t===0&&e<=20}function Ow(i,t){if(i.tree&&typeof i.tree=="object"){let e=i.tree,n=Ki(e.style,Iw,"classic"),s=Rs(e.height,.4,Math.max(.6,t-.1),Math.min(1.8,t-.3));return{kind:"tree",style:n,height:s,width:Rs(e.width,.25,3,Math.round(s*Uw[n]*100)/100),color:Ki(e.color,Pw,"green"),ornaments:Ki(e.ornaments,Lw,n==="spiral"?"none":"classic"),topper:Ki(e.topper,Dw,"star"),gifts:e.gifts!==!1,lights:Ki(e.lights,Pm,"multi"),effect:Ki(e.effect,Lm,"twinkle")}}if(i.garland&&typeof i.garland=="object"){let e=i.garland;return{kind:"garland",style:Ki(e.style,Nw,"swag"),length:Rs(i.length,.4,20,2.4),drop:Rs(e.drop,.2,Math.max(.3,t-.4),Math.min(1.1,t*.45)),lights:Ki(e.lights,Pm,"warm"),effect:Ki(e.effect,Lm,"steady")}}return null}function Dm(i,t,[e,n]){let r=[{d:n-i.z,pos:[e,i.z],rot:0,n:[0,1]},{d:i.z+i.d-n,pos:[e,i.z+i.d],rot:180,n:[0,-1]},{d:e-i.x,pos:[i.x,n],rot:90,n:[1,0]},{d:i.x+i.w-e,pos:[i.x+i.w,n],rot:-90,n:[-1,0]}].reduce((f,x)=>x.d<f.d?x:f),o=r.n[0]?1:0,a=o?i.z:i.x,l=o?i.z+i.d:i.x+i.w,c=[...r.pos];c[o]=Math.min(l-.15,Math.max(a+.15,c[o]));let h=[c[0]-r.n[0]*.1,c[1]-r.n[1]*.1],u=t.some(f=>f!==i&&f.level===i.level&&h[0]>f.x&&h[0]<f.x+f.w&&h[1]>f.z&&h[1]<f.z+f.d),d=(u?.05:.1)+.002;return{pos:[c[0]+r.n[0]*d,c[1]+r.n[1]*d],rot:r.rot,interior:u,out:[-r.n[0],-r.n[1]]}}var Pa=.3;function kw(i){let t=Array.isArray(i?.levels)?i.levels.filter(e=>e&&typeof e.id=="string"&&e.id):[];return t.length?t:[{id:"main",name:Pe("Ground floor")}]}function je(i,t){if(!i)throw new gu(t)}var Rs=(i,t,e,n)=>Number.isFinite(i)?Math.min(e,Math.max(t,i)):n,sr=i=>Array.isArray(i)&&i.length===2&&i.every(Number.isFinite);function Nm(i){je(i&&typeof i=="object",Pe("Plan must be a JSON object")),je(Array.isArray(i.rooms)&&i.rooms.length>0,Pe('Plan needs at least one room in "rooms"'));let t=new Set,e=(m,v)=>{je(typeof m=="string"&&m,v),je(!t.has(m),Pe('Duplicate id "{id}"',{id:m})),t.add(m)},n=i.wallHeight??2.6,s=new Set,r=0,o=kw(i).map(m=>{je(!s.has(m.id),Pe('Duplicate floor id "{id}"',{id:m.id})),s.add(m.id);let v=Number.isFinite(m.wallHeight)&&m.wallHeight>0?m.wallHeight:n,E={id:m.id,name:m.name||m.id,wallHeight:v,elevation:r};return r+=v+Pa,E}),a=o[0].id,l=(m,v)=>m.level==null?a:(je(s.has(m.level),v(m.level)),m.level),c=i.rooms.map(m=>{e(m.id,Pe('A room is missing an "id"')),je(Array.isArray(m.rect)&&m.rect.length===4&&m.rect.every(Number.isFinite),Pe('Room "{id}" needs "rect": [x, z, width, depth]',{id:m.id}));let[v,E,R,I]=m.rect;je(R>0&&I>0,Pe('Room "{id}" has an empty rect',{id:m.id}));let D=l(m,O=>Pe('Room "{id}" is on unknown floor "{floor}"',{id:m.id,floor:O}));return{id:m.id,name:m.name||m.id,x:v,z:E,w:R,d:I,floor:m.floor||"oak",level:D}}),h=new Set(c.map(m=>m.id)),u=new Map(c.map(m=>[m.id,m.level])),d=(i.openings||[]).map((m,v)=>{je(sr(m.from)&&sr(m.to),Pe('Opening #{n} needs "from" and "to" points',{n:v+1})),je(m.from[0]===m.to[0]||m.from[1]===m.to[1],Pe("Opening #{n} must be axis-aligned",{n:v+1}));let E=l(m,R=>Pe('Opening #{n} is on unknown floor "{floor}"',{n:v+1,floor:R}));return{type:m.type||"door",from:m.from,to:m.to,sill:m.sill??.85,head:m.head??2.1,level:E}}),f=(i.lights||[]).filter(m=>m.seasonal!==!0||Fw()).map(m=>{e(m.id,Pe('A light is missing an "id"')),je(h.has(m.room),Pe('Light "{id}" refers to unknown room "{room}"',{id:m.id,room:m.room})),je(Im.includes(m.type),Pe('Light "{id}" has unknown type "{type}" (use {types})',{id:m.id,type:m.type,types:Im.join(", ")})),je(sr(m.pos),Pe('Light "{id}" needs "pos": [x, z]',{id:m.id}));let v=c.find(D=>D.id===m.room),E=Ow(m,o.find(D=>D.id===v.level).wallHeight),R=m.outlet===!0&&!E,I=R||E?.kind==="garland";return{...m,name:m.name||m.id,rot:m.rot||0,outlet:R,festive:E,capabilities:R?[]:m.capabilities||[],level:u.get(m.room),...I?{mount:Dm(v,c,m.pos)}:{}}}),x=(i.acs||[]).map(m=>(e(m.id,Pe('An AC is missing an "id"')),je(h.has(m.room),Pe('AC "{id}" refers to unknown room "{room}"',{id:m.id,room:m.room})),je(sr(m.pos),Pe('AC "{id}" needs "pos": [x, z]',{id:m.id})),je(rh.includes(m.wall),Pe('AC "{id}" needs "wall": one of {walls}',{id:m.id,walls:rh.join(", ")})),{...m,name:m.name||m.id,y:m.y??2.2,min:m.min??16,max:m.max??30,level:u.get(m.room)})),_=(i.cameras||[]).map(m=>{e(m.id,Pe('A camera is missing an "id"')),je(h.has(m.room),Pe('Camera "{id}" refers to unknown room "{room}"',{id:m.id,room:m.room})),je(sr(m.pos),Pe('Camera "{id}" needs "pos": [x, z]',{id:m.id})),je(rh.includes(m.wall),Pe('Camera "{id}" needs "wall": one of {walls}',{id:m.id,walls:rh.join(", ")}));let v=u.get(m.room),E=o.find(R=>R.id===v).wallHeight;return{...m,name:m.name||m.id,y:Math.min(m.y??E-.25,E-.08),aim:Rs(m.aim,-80,80,0),tilt:Rs(m.tilt,5,75,28),fov:Rs(m.fov,40,110,78),level:v}}),p=(i.vacuums||[]).map(m=>{e(m.id,Pe('A vacuum is missing an "id"')),je(h.has(m.room),Pe('Vacuum "{id}" refers to unknown room "{room}"',{id:m.id,room:m.room})),je(sr(m.pos),Pe('Vacuum "{id}" needs "pos": [x, z]',{id:m.id}));let v=c.find(E=>E.id===m.room);return{...m,name:m.name||m.id,level:v.level,mount:Dm(v,c,m.pos)}}),g=(i.tvs||[]).map(m=>(e(m.id,Pe('A TV is missing an "id"')),je(h.has(m.room),Pe('TV "{id}" refers to unknown room "{room}"',{id:m.id,room:m.room})),je(sr(m.pos),Pe('TV "{id}" needs "pos": [x, z]',{id:m.id})),{...m,name:m.name||m.id,rot:Number(m.rot)||0,width:Rs(m.width,.5,3,1.22),wall:m.wall===!0,level:u.get(m.room)})),w=(i.scenes||[]).map(m=>(je(typeof m.id=="string"&&m.id,Pe('A scene is missing an "id"')),{id:m.id,name:m.name||m.id,icon:m.icon||"sun",lights:m.lights||{},acs:m.acs||{},tvs:m.tvs||{},toggle:m.toggle===!0})),y=new Set(g.map(m=>m.id)),b=(i.furniture||[]).filter(m=>!(m.type==="tv"&&y.has(m.device))).map((m,v)=>{let E=l(m,I=>Pe('Furniture #{n} is on unknown floor "{floor}"',{n:v+1,floor:I})),R=o.find(I=>I.id===E).wallHeight;return m.type==="stairs"&&m.height==null?{...m,level:E,height:R+Pa}:{...m,level:E}}),S=m=>({minX:Math.min(...m.map(v=>v.x)),minZ:Math.min(...m.map(v=>v.z)),maxX:Math.max(...m.map(v=>v.x+v.w)),maxZ:Math.max(...m.map(v=>v.z+v.d))}),M=S(c);for(let m of o){let v=c.filter(E=>E.level===m.id);m.bounds=v.length?S(v):M}return{name:i.name||Pe("Home"),wallHeight:n,interiorWallHeight:i.interiorWallHeight??1.25,camera:{azimuth:i.camera?.azimuth??34,elevation:i.camera?.elevation??47},outdoorTemp:i.outdoorTemp??27,levels:o,rooms:c,openings:d,furniture:b,lights:f,acs:x,cameras:_,vacuums:p,tvs:g,scenes:w,bounds:M}}var La=.2,Bw=.1,Um=.14,xu=1e-4,Fm=.15,Om=.05,zw=.28,Da=i=>Math.round(i*1e3);function Hw(i){let t=new Map,e=(s,r)=>{let o=`${s}:${Da(r)}`;return t.has(o)||t.set(o,{axis:s,c:r,edges:[],openings:[]}),t.get(o)};for(let s of i.rooms)e("x",s.z).edges.push({a:s.x,b:s.x+s.w,inside:1}),e("x",s.z+s.d).edges.push({a:s.x,b:s.x+s.w,inside:-1}),e("z",s.x).edges.push({a:s.z,b:s.z+s.d,inside:1}),e("z",s.x+s.w).edges.push({a:s.z,b:s.z+s.d,inside:-1});for(let s of i.openings){let r=s.from[1]===s.to[1],o=r?`x:${Da(s.from[1])}`:`z:${Da(s.from[0])}`,a=t.get(o);if(!a)continue;let l=r?[s.from[0],s.to[0]]:[s.from[1],s.to[1]];a.openings.push({...s,a:Math.min(...l),b:Math.max(...l)})}let n=[];for(let s of t.values()){let r=[...new Set([...s.edges,...s.openings].flatMap(a=>[Da(a.a),Da(a.b)]))].sort((a,l)=>a-l).map(a=>a/1e3),o=[];for(let a=0;a<r.length-1;a++){let l=(r[a]+r[a+1])/2,c=s.edges.filter(d=>d.a<l&&l<d.b);if(!c.length)continue;let h={axis:s.axis,c:s.c,a:r[a],b:r[a+1],kind:c.length>1?"interior":"exterior",inside:c[0].inside,opening:s.openings.find(d=>d.a<l&&l<d.b)||null},u=o[o.length-1];u&&Math.abs(u.b-h.a)<xu&&u.kind===h.kind&&u.inside===h.inside&&u.opening===h.opening?u.b=h.b:o.push(h)}o.forEach((a,l)=>{a.freeA=!(o[l-1]&&Math.abs(o[l-1].b-a.a)<xu),a.freeB=!(o[l+1]&&Math.abs(o[l+1].a-a.b)<xu)}),n.push(...o)}return n}function km(i,t=i.levels[0]){let e=new Kt,n=[],s=t.wallHeight,r=Math.min(i.interiorWallHeight,s),o=i.rooms.filter(m=>m.level===t.id),a=i.openings.filter(m=>m.level===t.id),{minX:l,minZ:c,maxX:h,maxZ:u}=t.bounds;if(t.elevation===0){let m=Ot(h-l+.7,.3,u-c+.7,ot("#141927",{rough:.9}),{r:.12});ut(m,(l+h)/2,-.305,(c+u)/2),m.receiveShadow=!0,e.add(m)}else{let m=ot("#1d2232",{rough:.9});for(let v of o){let E=Ot(v.w+La,Pa-.01,v.d+La,m,{r:0});ut(E,v.x+v.w/2,-Pa,v.z+v.d/2),E.receiveShadow=!0,e.add(E)}}for(let m of o){let v=Cm(m,m.floor);v.userData={kind:"room",id:m.id},n.push(v),e.add(v)}let d=ot("#e7e3db",{rough:.95}),f=ot("#262b3a",{rough:.8}),x=[d,d,f,d,d,d],_=new Ue({colorWrite:!1,depthWrite:!1}),p=new xe({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),g=ot("#2c3142",{rough:.6}),w=(m,v,E,R,I,D,O=x,U=e)=>{let z=E-v,B=m.axis==="x"?new be(z,I-R,D):new be(D,I-R,z),N=new St(B,O),Q=(v+E)/2;return N.position.set(m.axis==="x"?Q:m.c,(R+I)/2,m.axis==="x"?m.c:Q),N.castShadow=N.receiveShadow=!0,U.add(N),N},y=new Map,b=(m,v)=>{let E=`${m},${v}`;if(!y.has(E)){let R={nx:m,nz:v,tall:new Kt,curb:new Kt,near:null,up:1,decor:[],snow:[]};e.add(R.tall,R.curb),y.set(E,R)}return y.get(E)};for(let m of Hw({rooms:o,openings:a})){let v=m.kind==="exterior",E=v?La:Bw,R=m.a-(m.freeA?La/2:0),I=m.b+(m.freeB?La/2:0),D=m.opening?.type,O=e,U=null;if(v&&(U=b(m.axis==="z"?-m.inside:0,m.axis==="x"?-m.inside:0),D!=="door"&&w(m,R,I,0,Um,E,x,U.curb),O=U.tall),D==="door"||D==="open")continue;if(U){let B=(N,Q,W=0)=>m.axis==="x"?U.decor.push(N,Q,m.c+W):U.decor.push(m.c+W,Q,N);for(let N=R+.08;N<I-.04;N+=.16)B(N,s+.06);if(U.snow.push({axis:m.axis,c:m.c,a:R,b:I,y:s}),D==="window"){let{sill:N,head:Q}=m.opening,W=m.inside*(E/2+.02),ct=Math.min(Q,s)-.05;for(let q=m.a+.06;q<m.b-.03;q+=.11)B(q,ct,W),B(q,N+.05,W);for(let q=N+.16;q<ct-.05;q+=.11)B(m.a+.06,q,W),B(m.b-.06,q,W)}}let z=v?s:r;if(D==="window"&&v){let{sill:B,head:N}=m.opening;w(m,R,I,0,B,E,x,O),w(m,R,I,Math.min(N,s),s,E,x,O);let Q=w(m,R,I,B,N,.03,p,O);Q.castShadow=!1;let W=.05,ct=[[R,R+W,B,N],[I-W,I,B,N],[R,I,B,B+W],[R,I,N-W,N]];I-R>1.2&&ct.push([(R+I)/2-W/2,(R+I)/2+W/2,B,N]);for(let[q,lt,rt,kt]of ct)w(m,q,lt,rt,kt,.07,g,O);continue}D!=="window"&&(w(m,R,I,0,z,E,x,O),!v&&r<s&&(w(m,R,I,r,s,.04,_).receiveShadow=!1))}let S=Um/s,M=m=>{let v=m.up===0;m.curb.visible=v,m.tall.visible=!v,m.tall.scale.y=S+(1-S)*m.up*m.up*(3-2*m.up)};return{group:e,floors:n,decor:[...y.values()].map(m=>({nx:m.nx,nz:m.nz,parent:m.tall,points:m.decor,snow:m.snow})),standing(m,v){let E=y.get(`${m},${v}`);return!E||E.up>.5},view(m,v){for(let E of y.values()){let R=E.nx*m+E.nz*v;E.near===null?(E.near=R>Fm,E.up=E.near?0:1,M(E)):E.near=R>Fm+(E.near?-Om:Om)}},update(m){let v=!1,E=!1;for(let R of y.values()){let I=R.near?0:1;if(R.up===I)continue;let D=m/zw;R.up=I>R.up?Math.min(I,R.up+D):Math.max(I,R.up-D),M(R),R.up===I?E=!0:v=!0}return v?"moving":E?"stopped":null}}}var rr="#a98459",Na="#5a4334",Cs="#eceae5",Dn="#1b1c21",Ua="#9a9fa8",on=(...i)=>{let t=new Kt;return t.add(...i.flat().filter(Boolean)),t};function oh(i,t=.75){return`#${new Bt(i).multiplyScalar(t).getHexString()}`}function ji(i,t,e,n,s=.06,r=.022){let o=[];for(let a of[-1,1])for(let l of[-1,1])o.push(ut(fe(r,r*.8,e,n,10),a*(i/2-s),0,l*(t/2-s)));return o}function Bm(i,t,e,n){let s=ot(e,{rough:1}),r=ot(oh(e,.82),{rough:1}),o=.2,a=i-o*2,l=[...ji(i,t,.1,ot(Dn,{rough:.5}),.08),ut(Ot(i,.2,t,r,{r:.05}),0,.1,0),ut(Ot(a,.52,.24,r,{r:.09}),0,.3,-t/2+.12)];for(let h of[-1,1])l.push(ut(Ot(o,.36,t,r,{r:.08}),h*(i/2-o/2),.3,0));let c=a/n;for(let h=0;h<n;h++){let u=-a/2+c*(h+.5);l.push(ut(Ot(c-.02,.17,t-.3,s,{r:.06}),u,.3,.1));let d=ut(Ot(c-.04,.36,.16,s,{r:.07}),u,.46,-t/2+.3);d.rotation.x=-.14,l.push(d)}return on(l)}function zm(i=Dn){let t=ot(i,{rough:.7}),e=ut(Ot(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,on(...ji(.42,.42,.44,t,.04,.015),ut(Ot(.44,.05,.44,t,{r:.02}),0,.42,0),e)}function lo(i,t,e,n,s,r){let o=[];for(let a=1;a<s;a++)o.push(ut(Ot(.008,t,.006,r,{r:0}),-i/2+i/s*a,e,n));return o}var Hm={rug({size:i=[2,1.4],color:t="#3b4a66"}){let e=on(ut(Ot(i[0],.016,i[1],ot(t,{rough:1}),{r:.006}),0,0,0),ut(Ot(i[0]-.24,.018,i[1]-.24,ot(oh(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:i=2.2,color:t="#8b93a7"}){let e=Bm(i,.95,t,i>2?3:2),n=ut(Ot(.36,.36,.12,ot("#d9b98a",{rough:1}),{r:.05}),-i/2+.42,.46,-.1);return n.rotation.set(-.25,.3,.1),e.add(n),e},armchair({color:i="#c28a5a"}){return Bm(.92,.88,i,1)},coffeeTable({width:i=1.1}){let t=ot(rr,{rough:.6});return on(ut(Ot(i,.04,.58,t,{r:.015}),0,.36,0),ut(Ot(i-.16,.02,.44,ot(Dn,{rough:.5}),{r:.008}),0,.14,0),...ji(i,.58,.36,ot(Dn,{rough:.5}),.07,.015),ut(Ot(.24,.035,.17,ot("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),ut(fe(.05,.04,.09,ot(Cs,{rough:.4})),-.3,.4,-.08))},tv({width:i=1.7}){let t=i*.84,e=t*.5625,n=new xe({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return on(ut(Ot(i,.36,.4,ot(Na,{rough:.6}),{r:.015}),0,.1,0),...ji(i,.4,.1,ot(Dn),.08,.015),...lo(i,.3,.13,.2,3,ot(Dn)),ut(Ot(t+.03,e+.03,.035,ot(Dn,{rough:.4}),{r:.008}),0,.72,-.15),ut(Ot(t-.02,e-.02,.01,n,{r:0}),0,.745,-.129),ut(Ot(.5,.07,.09,ot("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},sideboard({width:i=1.6}){return on(...ji(i,.42,.16,ot(Dn),.07,.015),ut(Ot(i,.6,.42,ot(rr,{rough:.6}),{r:.015}),0,.16,0),...lo(i,.54,.19,.21,4,ot(Na)),ut(fe(.07,.05,.26,ot("#3d6b8c",{rough:.35})),-i/2+.3,.76,0),ut(Ot(.3,.05,.2,ot("#d8c9a8",{rough:.9}),{r:.006}),i/2-.35,.76,0))},diningSet({width:i=1.8,chairs:t=6}){let n=ot("#b48d63",{rough:.55}),s=on(ut(Ot(i,.05,.95,n,{r:.02}),0,.71,0),...ji(i,.95,.71,ot(Dn,{rough:.5}),.1,.028),ut(fe(.16,.1,.07,ot(Cs,{rough:.4})),0,.76,0)),r=Math.ceil(t/2);for(let o=0;o<t;o++){let a=o<r?1:-1,l=o<r?o:o-r,c=o<r?r:t-r,h=zm("#2b2e37");h.position.set(-i/2+i/c*(l+.5),0,a*(.95/2+.12)),h.rotation.y=a>0?Math.PI:0,s.add(h)}return s},island({width:i=2,stools:t=3}){let e=on(ut(Ot(i-.12,.88,.62,ot("#39424f",{rough:.7}),{r:.015}),0,0,-.04),ut(Ot(i,.05,.86,ot("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let n=0;n<t;n++){let s=-i/2+i/t*(n+.5);e.add(on(ut(fe(.16,.16,.012,ot(Dn,{rough:.4})),s,0,.62),ut(fe(.015,.015,.64,ot(Ua,{rough:.3,metal:.8}),10),s,0,.62),ut(fe(.17,.15,.05,ot("#c28a5a",{rough:.9})),s,.64,.62)))}return e},kitchen({width:i=3,upper:t=!0}){let e=ot("#e4e1da",{rough:.6}),n=ot("#b9b6ae"),s=Math.max(2,Math.round(i/.6)),r=on(ut(Ot(i,.86,.6,e,{r:.008}),0,0,0),...lo(i,.78,.06,.3,s,n),ut(Ot(i+.02,.04,.63,ot("#33363d",{rough:.35}),{r:.008}),0,.86,.005),ut(Ot(.58,.012,.5,ot("#0c0d10",{rough:.15}),{r:0}),-i/4,.9,0),ut(Ot(.5,.012,.38,ot(Ua,{rough:.3,metal:.9}),{r:0}),i/4,.9,.02),ut(fe(.015,.015,.24,ot(Ua,{rough:.25,metal:.9}),10),i/4,.9,-.22));return t&&r.add(ut(Ot(i,.72,.35,e,{r:.008}),0,1.48,-.125),...lo(i,.66,1.51,.05,s,n),ut(Ot(.7,.1,.42,ot("#2f3239",{rough:.4,metal:.4}),{r:.008}),-i/4,1.42,-.09)),r},fridge(){let i=ot("#c5c9d0",{rough:.35,metal:.5});return on(ut(Ot(.7,1.92,.68,i,{r:.025}),0,0,0),ut(Ot(.66,.008,.005,ot("#7c8088"),{r:0}),0,1.25,.34),ut(Ot(.02,.5,.03,ot("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),ut(Ot(.02,.4,.03,ot("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:i=1.6,color:t="#7f8fb5"}){let n=ot("#f1efea",{rough:1}),s=on(ut(Ot(i+.1,.26,2.1+.04,ot(Na,{rough:.7}),{r:.03}),0,.04,0),ut(Ot(i+.16,1.02,.1,ot(oh(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),ut(Ot(i,.2,2.1-.06,n,{r:.07}),0,.28,.02),ut(Ot(i+.05,.13,2.1*.63,ot(t,{rough:1}),{r:.06}),0,.4,2.1*.17),ut(Ot(i+.06,.05,.3,ot(oh(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(let r of[-1,1]){let o=ut(Ot(i/2-.14,.13,.42,n,{r:.06}),r*i/4,.46,-.6900000000000001);o.rotation.x=-.18,s.add(o)}return s},nightstand(){return on(ut(Ot(.46,.44,.4,ot(rr,{rough:.6}),{r:.015}),0,.06,0),...ji(.46,.4,.06,ot(Dn),.06,.014),ut(Ot(.4,.006,.005,ot(Na),{r:0}),0,.28,.2))},dresser({width:i=1.3}){let t=on(...ji(i,.45,.1,ot(Dn),.06,.015),ut(Ot(i,.74,.45,ot(Cs,{rough:.6}),{r:.015}),0,.1,0),ut(fe(.09,.07,.18,ot("#c9a15e",{rough:.4})),i/2-.3,.84,0));for(let e=1;e<3;e++)t.add(ut(Ot(i-.06,.006,.005,ot("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:i=1.2}){let t=Ji(Math.round(i*1e3)),e=[ot("#3f7d52",{rough:.9}),ot("#4f9462",{rough:.9}),ot("#35694a",{rough:.9})],n=on(ut(fe(.17,.12,.3,ot("#d7d0c4",{rough:.8})),0,0,0),ut(fe(.15,.15,.02,ot("#3a2c22",{rough:1})),0,.285,0),ut(fe(.015,.02,i*.55,ot("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+i*5);for(let r=0;r<s;r++){let o=r/(s-1),a=.5+o*(i-.62),l=.28*Math.sin(Math.PI*(.25+o*.7)),c=t()*Math.PI*2,h=new St(new ea(.13+t()*.1,1),e[r%3]);h.position.set(Math.cos(c)*l*t(),a,Math.sin(c)*l*t()),h.scale.y=.75+t()*.3,n.add(h)}return n},vanity({width:i=1}){let t=new xe({color:"#b9c7dc",roughness:.12,metalness:.9});return on(ut(Ot(i,.62,.48,ot(rr,{rough:.6}),{r:.012}),0,.2,0),...lo(i,.56,.23,.24,2,ot(Na)),ut(Ot(i+.03,.04,.5,ot(Cs,{rough:.25}),{r:.012}),0,.82,0),ut(fe(.19,.15,.1,ot(Cs,{rough:.2})),0,.86,.02),ut(fe(.012,.012,.2,ot(Ua,{rough:.2,metal:.9}),10),0,.86,-.18),ut(Ot(i*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return on(ut(Ot(1.7,.56,.78,ot(Cs,{rough:.25}),{r:.1}),0,0,0),ut(Ot(1.5,.02,.58,ot("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),ut(fe(.014,.014,.2,ot(Ua,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){let i=ot(Cs,{rough:.25}),t=ut(fe(.19,.13,.4,i),0,0,.1);t.scale.z=1.25;let e=ut(fe(.2,.2,.03,i),0,.4,.1);return e.scale.z=1.25,on(ut(Ot(.38,.78,.17,i,{r:.03}),0,0,-.24),t,e)},desk({width:i=1.4}){let t=zm("#2b2e37");return t.position.z=.5,t.rotation.y=Math.PI,on(ut(Ot(i,.04,.65,ot(rr,{rough:.55}),{r:.012}),0,.72,0),...ji(i,.65,.72,ot(Dn),.06,.02),ut(Ot(.56,.34,.025,ot(Dn,{rough:.3}),{r:.008}),0,.86,-.18),ut(Ot(.2,.1,.12,ot(Dn),{r:.008}),0,.76,-.18),t)},wardrobe({width:i=1.6,height:t=2.1}){return on(ut(Ot(i,t,.6,ot(Cs,{rough:.6}),{r:.015}),0,0,0),...lo(i,t-.08,.04,.3,Math.max(2,Math.round(i/.55)),ot("#b9b6ae")))},bookshelf({width:i=1,height:t=1.8}){let e=Ji(Math.round(i*100+t*7)),n=ot(rr,{rough:.6}),s=on(ut(Ot(i,t,.04,n,{r:0}),0,0,-.14));for(let a of[-1,1])s.add(ut(Ot(.03,t,.32,n,{r:0}),a*(i/2-.015),0,0));let r=Math.round(t/.38),o=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=r;a++){let l=(t-.03)*(a/r);if(s.add(ut(Ot(i,.03,.32,n,{r:0}),0,l,0)),a===r)break;let c=-i/2+.06;for(;c<i/2-.12;){let h=.03+e()*.04,u=.2+e()*.1;s.add(ut(Ot(h,u,.2,ot(o[Math.floor(e()*o.length)],{rough:.9}),{r:0}),c+h/2,l+.03,0)),c+=h+.004,e()<.12&&(c+=.12)}}return s},stairs({width:i=1,depth:t=2.8,height:e=2.9}){let n=Math.max(3,Math.round(e/.18)),s=e/n,r=t/n,o=ot("#d9d4cb",{rough:.9}),a=ot(rr,{rough:.6}),l=new Kt;for(let f=0;f<n;f++){let x=t/2-r*(f+.5);l.add(ut(Ot(i,s*f+s-.03,r,o,{r:0}),0,0,x)),l.add(ut(Ot(i+.02,.03,r+.02,a,{r:.008}),0,s*(f+1)-.03,x))}let c=ot(Dn,{rough:.5}),h=Math.atan2(e,t),u=Math.hypot(e,t),d=ut(Ot(.04,.04,u,c,{r:.015}),i/2-.03,e/2+.9,0);d.rotation.x=h,l.add(d);for(let f of[.1,.5,.9])l.add(ut(Ot(.025,.9,.025,c,{r:0}),i/2-.03,e*f,t/2-t*f));return l}},wT=Object.keys(Hm);function Vm(i){let t=i.width;switch(i.type){case"rug":return i.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,i.depth||2.8];default:return[.6,.6]}}function vu(i){let t=new Kt;for(let e of i){let n=Hm[e.type];if(!n||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}let s=n(e);s.position.set(e.pos[0],e.y||0,e.pos[1]),s.rotation.y=Te.degToRad(e.rot||0);let r=s.userData.flat;s.traverse(o=>{o.isMesh&&(o.castShadow=!r,o.receiveShadow=!0)}),t.add(s)}return t}var Fa=[[2200,new Bt("#ff9438")],[3e3,new Bt("#ffbd7a")],[4200,new Bt("#ffe2c2")],[6500,new Bt("#dfe9ff")]];function Vw(i,t=new Bt){let e=Math.min(6500,Math.max(2200,i));for(let n=0;n<Fa.length-1;n++){let[s,r]=Fa[n],[o,a]=Fa[n+1];if(e<=o)return t.copy(r).lerp(a,(e-s)/(o-s))}return t.copy(Fa[Fa.length-1][1])}function Gw(i,t=new Bt){return i.color?t.set(i.color):Vw(i.temp,t)}var Is="#23262e";function or(){return new xe({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function yu(i,t){let e=new oa(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=i,e.userData.canShadow=!0,e}function ah(i,t,{shadow:e=!0,distance:n=0,x:s=0,z:r=0}={}){let o=new Zn(16777215,0,n,2);return o.position.set(s,t,r),e&&(o.castShadow=!0,o.shadow.mapSize.set(512,512),o.shadow.camera.near=.08,o.shadow.camera.far=9,o.shadow.bias=-.003,o.shadow.normalBias=.03,o.shadow.radius=4),o.userData.max=i,o.userData.canShadow=o.castShadow,o}var Ww={ceiling(i,t){let e=i.y??t-.14;return{parts:[ut(fe(.012,.012,t-e-.05,ot(Is),8),0,e+.05,0)],glow:[ut(fe(.27,.27,.055,or(),40),0,e,0)],lights:[yu(i.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(i,t){let e=i.y??1.8,n=new St(new ze(.17,32,20),or());return n.position.set(0,e,0),{parts:[ut(fe(.006,.006,t-e-.15,ot(Is),6),0,e+.15,0),ut(fe(.04,.05,.05,ot(Is,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[n],lights:[yu(i.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(i,t){let e=i.y??t-.16,n=[-.32,0,.32].map(s=>ut(fe(.055,.045,.1,or(),20),s,e-.06,0));return{parts:[ut(Ot(.95,.03,.05,ot(Is,{rough:.5}),{r:.01}),0,e+.05,0)],glow:n,lights:[yu(i.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(i){let t=fe(.14,.19,.3,or(),32);return{parts:[ut(fe(.15,.16,.025,ot(Is,{rough:.4,metal:.5})),0,0,0),ut(fe(.011,.011,1.3,ot(Is,{rough:.4,metal:.5}),8),0,.02,0)],glow:[ut(t,0,1.28,0)],lights:[ah(i.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(i){let t=i.y??.5;return{parts:[ut(fe(.065,.075,.02,ot(Is,{rough:.4,metal:.5})),0,t,0),ut(fe(.01,.01,.18,ot(Is,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[ut(fe(.085,.125,.17,or(),28),0,t+.18,0)],lights:[ah(i.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},outlet(i){let t=i.y??.13,e=ot("#d8dbe2",{rough:.45}),n=fe(.062,.066,.06,ot("#eceef2",{rough:.35}),32);n.rotation.x=Math.PI/2;let s=fe(.045,.045,.01,or(),32);return s.rotation.x=Math.PI/2,{parts:[ut(Ot(.16,.16,.016,e,{r:.02}),0,t-.08,.008),ut(n,0,t,.046)],glow:[ut(s,0,t,.078)],lights:[ah(i.intensity??.08,t,{shadow:!1,distance:.9,z:.16})],hit:[.45,.45,.4,t]}},strip(i){let t=i.y??1,e=i.length??1,n=Math.max(1,Math.round(e/1)),s=[];for(let r=0;r<n;r++){let o=-e/2+e/n*(r+.5);s.push(ah((i.intensity??1.6)/n,t,{shadow:!1,distance:3.2,x:o,z:.05}))}return{parts:[],glow:[ut(Ot(e,.022,.022,or(),{r:.008}),0,t-.011,0)],lights:s,hit:[e+.2,.4,.4,t]}}},Gm=new Bt,lh=class{constructor(t,e){this.cfg=t,this.id=t.id;let n=Ww[t.outlet?"outlet":t.type](t,e),[s,r]=t.mount?.pos??t.pos;this.group=new Kt,this.group.position.set(s,0,r),this.group.rotation.y=Te.degToRad(t.mount?.rot??t.rot??0),this.model=new Kt,this.pivotY=n.hit[3],this.model.position.y=this.pivotY;for(let h of[...n.parts,...n.glow])h.position.y-=this.pivotY,h.castShadow=!1,h.receiveShadow=!1,this.model.add(h);this.group.add(this.model),this.glow=n.glow.map(h=>h.material),this.lights=n.lights;for(let h of this.lights)this.group.add(h),h.target&&this.group.add(h.target);let[o,a,l,c]=n.hit;this.hit=new St(new be(o,a,l),new Ue),this.hit.position.y=c,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Bt("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:n=0}={}){let s=this.cfg.capabilities.includes("brightness");this.goal=t.on?s?t.brightness:1:0,this.cfg.outlet?this.goalColor.set("#62f0a2"):Gw(t,this.goalColor),this.delay=n,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}update(t){if(this.delay>0)return this.delay-=t,!0;let e=1-Math.exp(-t*(this.goal>this.level?7:5)),n=this.goal-this.level,s=this.hoverGoal-this.hover,r=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(n)>.002||Math.abs(s)>.004||r>.004||this.pulse>.004?(this.level+=n*e,this.hover+=s*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){let t=Math.pow(this.level,1.5);for(let s of this.lights)s.intensity=s.userData.max*t,s.color.copy(this.color);let e=this.level>.001?.8+1.7*Math.pow(this.level,.7):0;for(let s of this.glow)s.emissive.copy(this.color),s.emissiveIntensity=e+this.hover*.5,this.level<.001&&s.emissive.copy(Gm.set("#5b6b93")),s.color.copy(Gm.set("#8d8f96")).lerp(this.color,Math.min(1,this.level*2));let n=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(n)}};var Wm=new qe,ch=new L,co=class extends aa{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new ae(t,3)),this.setAttribute("uv",new ae(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new ws(e,6,1);return this.setAttribute("instanceStart",new ii(n,3,0)),this.setAttribute("instanceEnd",new ii(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new ws(e,6,1);return this.setAttribute("instanceColorStart",new ii(n,3,0)),this.setAttribute("instanceColorEnd",new ii(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new ia(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qe);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Wm.setFromBufferAttribute(e),this.boundingBox.union(Wm))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ch.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ch)),ch.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ch));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Yt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ct},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};kn.line={uniforms:ci.merge([Yt.common,Yt.fog,Yt.line]),vertexShader:`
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
		`};var ho=class extends He{constructor(t){super({type:"LineMaterial",uniforms:ci.clone(kn.line.uniforms),vertexShader:kn.line.vertexShader,fragmentShader:kn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var bu=new Ne,Xm=new L,qm=new L,Sn=new Ne,En=new Ne,Li=new Ne,_u=new L,wu=new Ee,Tn=new ca,$m=new L,hh=new qe,dh=new In,Di=new Ne,Ni,ar;function Ym(i,t,e){return Di.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Di.multiplyScalar(1/Di.w),Di.x=ar/e.width,Di.y=ar/e.height,Di.applyMatrix4(i.projectionMatrixInverse),Di.multiplyScalar(1/Di.w),Math.abs(Math.max(Di.x,Di.y))}function Xw(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,l=o;a<l;a++){Tn.start.fromBufferAttribute(s,a),Tn.end.fromBufferAttribute(r,a),Tn.applyMatrix4(e);let c=new L,h=new L;Ni.distanceSqToSegment(Tn.start,Tn.end,h,c),h.distanceTo(c)<ar*.5&&t.push({point:h,pointOnLine:c,distance:Ni.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function qw(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),u=-t.near;Ni.at(1,Li),Li.w=1,Li.applyMatrix4(t.matrixWorldInverse),Li.applyMatrix4(n),Li.multiplyScalar(1/Li.w),Li.x*=r.x/2,Li.y*=r.y/2,Li.z=0,_u.copy(Li),wu.multiplyMatrices(t.matrixWorldInverse,o);for(let d=0,f=h;d<f;d++){if(Sn.fromBufferAttribute(l,d),En.fromBufferAttribute(c,d),Sn.w=1,En.w=1,Sn.applyMatrix4(wu),En.applyMatrix4(wu),Sn.z>u&&En.z>u)continue;if(Sn.z>u){let y=Sn.z-En.z,b=(Sn.z-u)/y;Sn.lerp(En,b)}else if(En.z>u){let y=En.z-Sn.z,b=(En.z-u)/y;En.lerp(Sn,b)}Sn.applyMatrix4(n),En.applyMatrix4(n),Sn.multiplyScalar(1/Sn.w),En.multiplyScalar(1/En.w),Sn.x*=r.x/2,Sn.y*=r.y/2,En.x*=r.x/2,En.y*=r.y/2,Tn.start.copy(Sn),Tn.start.z=0,Tn.end.copy(En),Tn.end.z=0;let _=Tn.closestPointToPointParameter(_u,!0);Tn.at(_,$m);let p=Te.lerp(Sn.z,En.z,_),g=p>=-1&&p<=1,w=_u.distanceTo($m)<ar*.5;if(g&&w){Tn.start.fromBufferAttribute(l,d),Tn.end.fromBufferAttribute(c,d),Tn.start.applyMatrix4(o),Tn.end.applyMatrix4(o);let y=new L,b=new L;Ni.distanceSqToSegment(Tn.start,Tn.end,b,y),e.push({point:b,pointOnLine:y,distance:Ni.origin.distanceTo(b),object:i,face:null,faceIndex:d,uv:null,uv1:null})}}}var uh=class extends St{constructor(t=new co,e=new ho({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)Xm.fromBufferAttribute(e,o),qm.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Xm.distanceTo(qm);let r=new ws(s,2,1);return t.setAttribute("instanceDistanceStart",new ii(r,1,0)),t.setAttribute("instanceDistanceEnd",new ii(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Ni=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;ar=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),dh.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=ar*.5;else{let u=Math.max(s.near,dh.distanceToPoint(Ni.origin));c=Ym(s,u,l.resolution)}if(dh.radius+=c,Ni.intersectsSphere(dh)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),hh.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=ar*.5;else{let u=Math.max(s.near,hh.distanceToPoint(Ni.origin));h=Ym(s,u,l.resolution)}hh.expandByScalar(h),Ni.intersectsBox(hh)!==!1&&(n?Xw(this,e):qw(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(bu),this.material.uniforms.resolution.value.set(bu.z,bu.w))}};var Mu={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},Su={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},$w={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},Yw={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},fh=72,Zw=2.5,Jw=.02,ph=class{constructor(t){this.cfg=t,this.id=t.id,this.group=new Kt,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=Yw[t.wall];let e=new Kt;e.position.z=.1+.105;let n=ot("#f3f4f6",{rough:.35});this.led=new xe({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=Ot(.8,.012,.075,ot("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Kt,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),e.add(ut(Ot(.94,.29,.21,n,{r:.05}),0,-.145,0),ut(Ot(.82,.03,.09,ot("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),ut(Ot(.9,.004,.006,ot("#c9ccd2"),{r:0}),0,.02,.105),ut(Ot(.085,.022,.006,this.led,{r:.003}),.34,-.06,.105),this.flapPivot),e.traverse(r=>{r.isMesh&&(r.castShadow=!0,r.receiveShadow=!0)}),this.group.add(e),this.body=e,this.wash=new Zn(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);let s=new co;s.setPositions(new Float32Array(fh*6)),s.setColors(new Float32Array(fh*6)),this.flowPos=s.attributes.instanceStart.data,this.flowCol=s.attributes.instanceColorStart.data,this.flowPos.setUsage(Yc),this.flowCol.setUsage(Yc),this.flow=new uh(s,new ho({linewidth:2.4,vertexColors:!0,blending:Jn,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=Jw-(t.y+this.flow.position.y),this.flow.visible=!1,this.group.add(this.flow),this.seeds=Array.from({length:fh},(r,o)=>({phase:o*.618034%1,u:o*.381966%1*2-1,speed:.8+o*.7548%1*.5,wobble:o*2.399%(Math.PI*2)})),this.hit=new St(new be(1.2,.6,.6),new Ue),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Bt(Mu.cool),this.goalColor=this.color.clone(),this.speed=Su.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.goalColor.set(Mu[t.mode]||Mu.cool),this.speed=Su[t.fan]??Su.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;let e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:$w[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=Te.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);let n=this.power>.004;return this.flow.visible=n,n&&this.writeFlow(),n||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){let t=this.flowPos,e=this.flowCol,n=Te.degToRad(this.angle),s=Math.sin(n),r=Math.cos(n),{r:o,g:a,b:l}=this.color,c=(h,u,d,f)=>{let x=Zw*u,_=.36+.5*u,p=Math.sin(this.clock*1.6+h.wobble+u*5)*.035*u,g=-s*x-.35*u*u,w=Math.max(0,this.floorY-g);d[f]=h.u*(_+w*.5)+p,d[f+1]=g+w,d[f+2]=r*x+w*.6};for(let h=0;h<fh;h++){let u=this.seeds[h],d=(u.phase+this.clock*this.speed*u.speed)%1,f=Math.max(0,d-.085);c(u,d,t.array,h*6),c(u,f,t.array,h*6+3);let x=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;e.array[h*6]=o*x,e.array[h*6+1]=a*x,e.array[h*6+2]=l*x,e.array[h*6+3]=o*x*.1,e.array[h*6+4]=a*x*.1,e.array[h*6+5]=l*x*.1}t.needsUpdate=!0,e.needsUpdate=!0}};var Kw={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},ka=Te.degToRad,Oa={rec:new Bt("#ff4157"),live:new Bt("#4fa8ff"),off:new Bt("#000000")},Zm=3.2,mh=class{constructor(t){this.cfg=t,this.id=t.id,this.group=new Kt,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=Kw[t.wall];let e=ot("#eef0f3",{rough:.32}),n=ot("#14161b",{rough:.5}),s=new Kt;s.position.z=.1,s.add(ut(Ot(.09,.12,.016,e,{r:.006}),0,-.06,.008),ut(Ot(.03,.03,.1,e,{r:.008}),0,-.015,.06)),this.group.add(s),this.yaw=new Kt,this.yaw.position.set(0,0,.1+.11),this.pitch=new Kt,this.yaw.add(this.pitch);let r=Ot(.1,.085,.15,e,{r:.03});r.position.set(0,-.0425,0);let o=Ot(.11,.014,.07,e,{r:.006});o.position.set(0,.035,.045);let a=fe(.033,.033,.012,n,32);a.rotation.x=Math.PI/2,a.position.set(0,0,.075),this.glass=new xe({color:"#0b1020",roughness:.08,metalness:.6,emissive:"#0d2a5c",emissiveIntensity:.4});let l=fe(.019,.019,.006,this.glass,28);l.rotation.x=Math.PI/2,l.position.set(0,0,.082),this.led=new xe({color:"#202228",emissive:"#000000",roughness:.4});let c=new St(new ze(.006,12,8),this.led);c.position.set(.034,.024,.076),this.pitch.add(r,o,a,l,c),this.yaw.add(ut(Ot(.034,.03,.034,e,{r:.01}),0,.02,-.06)),this.group.add(this.yaw),this.group.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),this.cone=jw(t.fov,16/9),this.cone.visible=!1,this.pitch.add(this.cone),this.hit=new St(new be(.42,.36,.5),new Ue),this.hit.position.set(0,-.04,.3),this.hit.visible=!1,this.hit.userData={kind:"camera",id:t.id},this.group.add(this.hit),this.aim={yaw:0,pitch:0},this.goal={yaw:0,pitch:0},this.ledColor=Oa.off.clone(),this.ledGoal=Oa.off.clone(),this.blink=0,this.hover=0,this.hoverGoal=0,this.coneLevel=0,this.coneGoal=0,this.recording=!1}anchor(t){return t.set(0,.08,.25).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1}={}){let n=this.cfg;this.goal.yaw=t.on?ka(n.aim+(t.pan||0)):0,this.goal.pitch=t.on?ka(n.tilt+(t.tiltBy||0)):ka(82),this.recording=t.on&&t.record,this.ledGoal.copy(!t.on||!t.led||t.online===!1?Oa.off:t.record?Oa.rec:Oa.live),e&&(this.aim.yaw=this.goal.yaw,this.aim.pitch=this.goal.pitch,this.ledColor.copy(this.ledGoal))}showCone(t){this.coneGoal=t?1:0}update(t){let e=1-Math.exp(-t*5);this.aim.yaw+=(this.goal.yaw-this.aim.yaw)*e,this.aim.pitch+=(this.goal.pitch-this.aim.pitch)*e,this.yaw.rotation.y=this.aim.yaw,this.pitch.rotation.x=this.aim.pitch,this.ledColor.lerp(this.ledGoal,1-Math.exp(-t*8)),this.blink+=t;let n=this.recording?.55+.45*Math.sin(this.blink*3.2):1;return this.led.emissive.copy(this.ledColor),this.led.emissiveIntensity=3*n,this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.yaw.scale.setScalar(1+this.hover*.12),this.coneLevel+=(this.coneGoal-this.coneLevel)*(1-Math.exp(-t*6)),this.cone.visible=this.coneLevel>.01,this.cone.visible&&(this.cone.userData.fill.opacity=.09*this.coneLevel,this.cone.userData.edges.opacity=.5*this.coneLevel),Math.abs(this.goal.yaw-this.aim.yaw)+Math.abs(this.goal.pitch-this.aim.pitch)>.001||Math.abs(this.hoverGoal-this.hover)>.004||Math.abs(this.coneGoal-this.coneLevel)>.004||this.recording&&this.coneLevel>.5}lens(t){this.group.updateWorldMatrix(!0,!0),t.position.set(0,0,.09).applyMatrix4(this.pitch.matrixWorld);let e=new L(0,0,1).applyMatrix4(this.pitch.matrixWorld);return t.up.set(0,1,0),t.lookAt(e),t}};function jw(i,t){let e=Math.tan(ka(i/2))*Zm,n=e/t,s=[0,0,.08],r=[[-e,n],[e,n],[e,-n],[-e,-n]].map(([f,x])=>[f,x,Zm]),o=[];for(let f=0;f<4;f++)o.push(...s,...r[f],...r[(f+1)%4]);let a=new _e;a.setAttribute("position",new ae(o,3));let l=new Ue({color:"#7cc4ff",transparent:!0,opacity:0,depthWrite:!1,side:Pn,toneMapped:!1}),c=[];for(let f=0;f<4;f++)c.push(...s,...r[f],...r[f],...r[(f+1)%4]);let h=new _e;h.setAttribute("position",new ae(c,3));let u=new si({color:"#9fd4ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),d=new Kt;return d.add(new St(a,l),new gi(h,u)),d.userData={fill:l,edges:u},d.traverse(f=>{f.castShadow=!1,f.receiveShadow=!1,f.raycast=()=>{}}),d}var Jm=(i,t)=>Te.radToDeg(2*Math.atan(Math.tan(ka(i/2))/t));var gh={multi:["#ff3045","#ffb21f","#2fd85c","#2f7bff","#ff4fd2"],warm:["#ffb056","#ffc078","#ffa645"],cool:["#eef3ff","#dfe8ff"],blue:["#2f6dff","#4f86ff"],icy:["#eaf4ff","#5aa8ff"],red:["#ff2b3a","#ff4250"],green:["#22df5e","#3ce872"],purple:["#9d4dff","#b56bff"]};function Km(i,t){let e=t.map(n=>i.rooms.find(s=>s.id===n)).filter(Boolean).reduce((n,s)=>n+s.w*s.d,0);return Math.max(20,e*4.2)}var lr=Math.PI*2,Ba=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Qw=i=>[...String(i)].reduce((t,e)=>Math.imul(t^e.charCodeAt(0),16777619),2166136261),t1={green:{base:"#1d5a34",tip:"#2f7f47",rough:.85,metal:0},blue:{base:"#2e5a63",tip:"#6f9ea2",rough:.8,metal:0},frosted:{base:"#25603b",tip:"#eef4f6",rough:.9,metal:0},white:{base:"#c9d3da",tip:"#f4f7fa",rough:.75,metal:0},silver:{base:"#8c97a3",tip:"#d6dde4",rough:.35,metal:.55},gold:{base:"#8a6a2a",tip:"#e0bd62",rough:.35,metal:.55}},e1={classic:["#c8102e","#d9a520","#b0101f"],silver:["#c6ccd4","#3466d6","#eef1f5"],candy:["#e0202f","#f5f5f5"],rainbow:["#e53935","#fdd835","#43a047","#1e88e5","#8e24aa"],none:[]},n1={classic:{tiers:5,flare:1.06,droop:.05},slim:{tiers:7,flare:1.02,droop:.035},full:{tiers:4,flare:1.14,droop:.07}},i1=new ze(1,10,8),jm=new Bt("#3a3f4c"),xh=new Bt;function s1(i,t,e,n,s,r){switch(i){case"twinkle":{let o=.5+.5*Math.sin(n*(1.3+s*2.2)+s*40);return .28+.72*o*o*o}case"chase":return .18+.82*(.5+.5*Math.cos(lr*(t/Math.max(1,e)*6-n*.55)))**4;case"fade":return .18+.82*(.5+.5*Math.sin(n*1.25-r*2.1));default:return 1}}var vh=class{constructor(t){this.cfg=t,this.id=t.id,this.rand=Ji(Qw(t.id)),this.group=new Kt,this.model=new Kt,this.group.add(this.model),this.lights=[],this.glows=[],this.level=0,this.goal=0,this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.time=this.rand()*100,this.palette=t.festive.lights,this.effect=t.festive.effect,this.brightness=1}bulbs(t,e){let n=t.length/3,s=new us(i1,new Ue({color:"#ffffff"}),n),r=new Ee;for(let o=0;o<n;o++)r.makeScale(e,e,e).setPosition(t[o*3],t[o*3+1],t[o*3+2]),s.setMatrixAt(o,r),s.setColorAt(o,jm);s.frustumCulled=!1,s.castShadow=s.receiveShadow=!1,this.bulbMesh=s,this.phases=Float32Array.from({length:n},()=>this.rand()),this.model.add(s),this.paint()}hitBox(t,e,n,s){this.pivotY=s,this.hit=new St(new be(t,e,n),new Ue),this.hit.position.y=s,this.hit.visible=!1,this.hit.userData={kind:"light",id:this.cfg.id},this.group.add(this.hit)}room(t,e,n,s,r){let o=new Zn(16777215,0,e,2);o.position.set(n,s,r),o.userData.max=t,o.userData.canShadow=!1,this.lights.push(o),this.group.add(o)}anchor(t){return t.set(0,(this.pivotY??1)+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:n=0}={}){let s=this.cfg.capabilities.includes("brightness");this.goal=t.on?1:0,this.brightness=s?t.brightness:1;let r=gh[t.palette]?t.palette:this.cfg.festive.lights,o=t.effect||this.cfg.festive.effect,a=r!==this.palette||o!==this.effect;this.palette=r,this.effect=o,this.delay=n,e?(this.level=this.goal,this.write()):a&&this.paint()}bump(){this.pulse=1}get animating(){return this.level>.01&&this.effect!=="steady"&&!Ba()}update(t){if(this.time+=t,this.delay>0)return this.delay-=t,!0;let e=this.goal-this.level,n=this.hoverGoal-this.hover;return Math.abs(e)>.002||Math.abs(n)>.004||this.pulse>.004?(this.level+=e*(1-Math.exp(-t*(this.goal>this.level?6:4.5))),this.hover+=n*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.write(),!0):(this.animating&&this.paint(),!1)}write(){this.paint();let t=1+this.hover*.05+Math.sin(this.pulse*Math.PI)*.06;this.model.scale.setScalar(t)}paint(){let t=this.bulbMesh;if(!t)return;let e=gh[this.palette]||gh.warm,n=t.count,s=Math.pow(this.level,1.3)*(.35+.65*this.brightness),r=Ba()?"steady":this.effect,o=0;for(let c=0;c<n;c++){let h=c%e.length;xh.set(e[h]);let u=s>.001?s1(r,c,n,this.time,this.phases[c],h):0;o+=u;let d=s*u*3.2;t.setColorAt(c,xh.multiplyScalar(d+.16).add(jm.clone().multiplyScalar(.55*(1-Math.min(1,d)))))}t.instanceColor.needsUpdate=!0;let a=e.reduce((c,h)=>c.add(xh.set(h)),new Bt(0,0,0)).multiplyScalar(1/e.length),l=n?.55+.45*(o/n):1;for(let c of this.lights)c.color.copy(a),c.intensity=c.userData.max*s*l;for(let c of this.glows)c.emissiveIntensity=.15+2.4*s}};function Au(i,t,e,n,s,r){let a=new Ge(t,i,e,36,2,!0),l=a.attributes.position,c=[],h=new Bt(s.base),u=new Bt(s.tip),d=new Bt;for(let f=0;f<l.count;f++){let x=l.getX(f),_=l.getY(f),p=l.getZ(f),g=Math.atan2(p,x),w=_<-e/2+1e-4,y=Math.abs(_)<1e-4,b=Math.hypot(x,p),S=_;if(w){let m=Math.round((g+Math.PI)/lr*18*2)%2;b*=m?1+r()*.06:.8,S=_-(m?n*(.7+r()*.6):-n*.4)}else y&&(b*=1.04+r()*.05);l.setXYZ(f,Math.cos(g)*b,S,Math.sin(g)*b);let M=w?1:y?.45:.1;d.copy(h).lerp(u,M*(.75+r()*.25)),c.push(d.r,d.g,d.b)}return a.setAttribute("color",new ae(c,3)),a.computeVertexNormals(),a}function r1(i){let t=new ri;for(let n=0;n<10;n++){let s=Math.PI/2+n*Math.PI/5,r=n%2?i*.45:i;n?t.lineTo(Math.cos(s)*r,Math.sin(s)*r):t.moveTo(Math.cos(s)*r,Math.sin(s)*r)}let e=new $i(t,{depth:i*.22,bevelEnabled:!0,bevelSize:i*.06,bevelThickness:i*.06,bevelSegments:1});return e.translate(0,0,-i*.11),e}var Eu=class extends vh{constructor(t){super(t);let e=t.festive,n=e.height,s=e.width/2,r=this.rand;this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=Te.degToRad(t.rot||0);let o=e.style==="spiral"?0:Math.max(.08,n*.1),a=o*.75,l=n*(e.topper==="none"?.99:.93),c=l-a,h=[],u=d=>s*Math.max(0,1-(d-a)/c);if(e.style==="spiral"){let d=ot("#1d2a22",{rough:.5,metal:.4});this.model.add(ut(fe(.012,.016,l,d,8),0,0,0)),this.model.add(ut(fe(s*.35,s*.4,.025,ot("#22262e",{rough:.5,metal:.5})),0,0,0));let f=Math.round(n*3.2)+3,x=[];for(let p=0;p<=240;p++){let g=p/240,w=g*f*lr,y=s*(1-g)+.01;x.push(new L(Math.cos(w)*y,.04+g*(l-.04),Math.sin(w)*y))}this.model.add(new St(new Js(new gs(x),360,.006,5),d));let _=Math.round(Math.min(220,Math.max(60,n*95)));for(let p=0;p<_;p++){let g=(p+.5)/_,w=g*f*lr,y=s*(1-g)+.018;h.push(Math.cos(w)*y,.04+g*(l-.04),Math.sin(w)*y)}u=()=>0}else{let d=n1[e.style],f=t1[e.color],x=new xe({vertexColors:!0,flatShading:!0,roughness:f.rough,metalness:f.metal,side:Pn});this.model.add(ut(fe(.03+s*.05,.04+s*.06,o+.05,ot("#5a3a22",{rough:.9}),10),0,0,0));let _=[],p=c/d.tiers*1.7;for(let M=0;M<d.tiers;M++){let m=a+(c-p*.55)*(M/Math.max(1,d.tiers-1))*(M===d.tiers-1?1:.98),v=Math.min(l,m+p),E=u(m)*d.flare,R=Math.max(.012,u(v)*.35);_.push({yb:m,yt:v,rb:E,rt:R});let I=new St(Au(E,R,v-m,d.droop*n*.35,f,r),x);I.position.y=(m+v)/2,I.rotation.y=r()*lr,I.castShadow=!0,I.receiveShadow=!0,this.model.add(I)}u=M=>_.reduce((m,v)=>M<v.yb||M>v.yt?m:Math.max(m,v.rb+(v.rt-v.rb)*((M-v.yb)/(v.yt-v.yb))),0);let g=Math.round(n*2.6)+3,w=Math.round(Math.min(200,Math.max(45,n*70)));for(let M=0;M<w;M++){let m=(M+.5)/w,v=a+.03+m*(c*.94),E=m*g*lr+(r()-.5)*.35,R=u(v)*(.86+r()*.12)+.01;h.push(Math.cos(E)*R,v,Math.sin(E)*R)}let y=e1[e.ornaments];if(y.length){let M=Math.round(Math.min(70,Math.max(10,n*17))),m=new us(new ze(1,14,10),new xe({roughness:.22,metalness:.65}),M),v=new Ee;for(let E=0;E<M;E++){let R=_[Math.floor(r()*_.length*.999)],I=R.yb+(R.yt-R.yb)*(.04+r()*.32),D=r()*lr,O=u(I)*.93,U=(.022+r()*.016)*Math.min(1.4,Math.max(.8,n/1.8));v.makeScale(U,U,U).setPosition(Math.cos(D)*O,I-U,Math.sin(D)*O),m.setMatrixAt(E,v),m.setColorAt(E,xh.set(y[E%y.length]))}m.castShadow=!0,this.model.add(m)}let b=new St(new $s(s*.62+.1,32),ot("#7d1820",{rough:.95}));b.rotation.x=-Math.PI/2,b.position.y=.006;let S=new St(new Zs(s*.62+.08,s*.62+.13,40),ot("#eef0f2",{rough:.95}));S.rotation.x=-Math.PI/2,S.position.y=.008,b.receiveShadow=S.receiveShadow=!0,this.model.add(b,S)}if(e.gifts&&this.model.add(o1(s,n,r)),e.topper!=="none"){let d=.06+n*.025,f=e.topper==="star",x=new xe({color:f?"#e8b93c":"#e9f3ff",roughness:.3,metalness:f?.6:.2,emissive:f?"#ffb92e":"#9fd0ff",emissiveIntensity:.15});this.glows.push(x);let _=new Kt;if(f)_.add(new St(r1(d),x));else for(let p=0;p<3;p++){let g=new St(new be(d*2,d*.16,d*.08),x);g.rotation.z=p*Math.PI/3,_.add(g);for(let w of[-1,1])for(let y of[-1,1]){let b=new St(new be(d*.5,d*.1,d*.06),x),S=p*Math.PI/3,M=w*d*.62;b.position.set(Math.cos(S)*M,Math.sin(S)*M,0),b.rotation.z=S+y*Math.PI/4,_.add(b)}}_.position.y=l+d*.95,this.model.add(_)}this.bulbs(h,e.style==="spiral"?.015:.017+n*.002),this.room(2.6,3.6,0,n*.5,.25+s*.4),this.hitBox(Math.max(.5,e.width),n+.1,Math.max(.5,e.width),n/2)}};function o1(i,t,e){let n=new Kt,s=[["#b3202c","#e8c05a"],["#1f6b45","#d32f3a"],["#2e4fa8","#e6e9ee"],["#e8e1d0","#b3202c"],["#6c2a8a","#e8c05a"]],r=3+Math.floor(e()*3);for(let o=0;o<r;o++){let[a,l]=s[(o+Math.floor(e()*5))%s.length],c=.14+e()*.14,h=.1+e()*.12,u=.14+e()*.12,d=new Kt,f=ot(a,{rough:.6}),x=ot(l,{rough:.35,metal:.2});d.add(Ot(c,h,u,f,{r:.008})),d.add(Ot(c+.004,h+.004,.025,x,{r:0}),Ot(.025,h+.004,u+.004,x,{r:0}));let _=new St(new $n(.022,.008,6,12),x);_.position.y=h+.01,_.rotation.y=e()*Math.PI,d.add(_);let p=Math.PI/2+(o-(r-1)/2)*.85+(e()-.5)*.3,g=i*.75+.08+e()*.08;d.position.set(Math.cos(p)*g,.008,Math.sin(p)*g),d.rotation.y=e()*Math.PI,d.traverse(w=>{w.isMesh&&(w.castShadow=!0,w.receiveShadow=!0)}),n.add(d)}return t<.9&&n.scale.setScalar(.7),n}var Tu=class extends vh{constructor(t,e){super(t);let n=t.festive,s=n.length,[r,o]=t.mount?.pos??t.pos;this.group.position.set(r,0,o),this.group.rotation.y=Te.degToRad(t.mount?.rot??t.rot??0);let a=t.y??e-.12,l=.03,c=[],h=[];if(n.style==="curtain"){let x=Math.max(3,Math.round(s/.14));for(let _=0;_<x;_++){let p=-s/2+s*(_+.5)/x,g=n.drop*(.72+.28*(_*7%5)/4);h.push(p,a,l,p,a-g,l);for(let w=a-.06;w>a-g;w-=.1)c.push(p+(this.rand()-.5)*.01,w,l+.005)}h.push(-s/2,a,l,s/2,a,l),this.hitBox(s+.2,n.drop+.15,.3,a-n.drop/2)}else{let x=Math.max(1,Math.round(s/.7)),_=n.style==="swag"?Math.min(.22,s/x*.28):.015,p=y=>{let b=y*x%1;return a-_*4*b*(1-b)},g=n.style==="swag"?.075:.085,w=Math.max(6,Math.round(s*(n.style==="swag"?1.15:1)/g));for(let y=0;y<=80;y++){let b=y/80;h.push(-s/2+s*b,p(b),l),y&&y<80&&h.push(-s/2+s*b,p(b),l)}for(let y=0;y<w;y++){let b=(y+.5)/w;c.push(-s/2+s*b,p(b)-.02,l+.008)}this.hitBox(s+.2,.45,.3,a-.15)}let u=new gi(new _e().setAttribute("position",new ae(h,3)),new si({color:"#1e3324"}));this.model.add(u),this.bulbs(c,.016);let d=n.style==="curtain"?a-n.drop/2:a-.25,f=Math.max(1,Math.round(s/2.4));for(let x=0;x<f;x++)this.room(1.4/Math.sqrt(f),2.4,-s/2+s*(x+.5)/f,d,.3)}};function Qm(i,t){return i.festive.kind==="tree"?new Eu(i):new Tu(i,t)}function yh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new _e,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=t0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let x=t0(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}}return l}function t0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Oe(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<e;x++){let _=h.getComponent(d,x);a.setComponent(d+u,x,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var cr=Math.PI*2,Ru=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)},a1=i=>{let t=Math.min(1,Math.max(0,i))-1;return 1+t*t*(2.6*t+1.6)},za=null;function _h(){if(za)return za;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),za=new cn(i),za.colorSpace=Je,za}var bh=new Ct;function r0(i,t){return i.getDrawingBufferSize(bh),bh.y/(2*Math.tan(Te.degToRad(t.fov)/2))}var l1=`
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
`,c1=`
  uniform sampler2D map;
  varying float vAlpha;
  void main() {
    float a = texture2D(map, gl_PointCoord).a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(0.93, 0.96, 1.0, a);
  }
`;function h1(i,t){let e=i.x1-i.x0,n=i.z1-i.z0,s=i.y1-i.y0,r=Math.round(Math.min(4200,Math.max(1500,e*n*s*1.25))),o=new Float32Array(r*3),a=new Float32Array(r),l=new Float32Array(r),c=new Float32Array(r);for(let f=0;f<r;f++){o[f*3]=i.x0+t()*e,o[f*3+1]=i.y0+t()*s,o[f*3+2]=i.z0+t()*n;let x=t();l[f]=x<.72?.028+t()*.018:x<.95?.05+t()*.02:.08+t()*.04,a[f]=(.35+t()*.35)*(l[f]>.07?.7:1),c[f]=t()}let h=new _e().setAttribute("position",new Oe(o,3)).setAttribute("speed",new Oe(a,1)).setAttribute("size",new Oe(l,1)).setAttribute("phase",new Oe(c,1)),u={map:{value:_h()},time:{value:0},scale:{value:800},opacity:{value:0},wind:{value:.12},sway:{value:1},roofY:{value:3},area:{value:new Ne(i.x0,i.z0,e,n)},column:{value:new Ct(i.y0,s)},roof:{value:new Ne}},d=new fs(h,new He({uniforms:u,vertexShader:l1,fragmentShader:c1,transparent:!0,depthWrite:!1}));return d.frustumCulled=!1,d.onBeforeRender=(f,x,_)=>{u.scale.value=r0(f,_)},{points:d,uniforms:u}}var d1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,u1=`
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
`;function f1(i,t,e){let s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d");r.fillStyle="#ffffff",r.fillRect(0,0,512,512);for(let _=0;_<70;_++){let p=e()*512,g=e()*512,w=20+e()*70,y=r.createRadialGradient(p,g,0,p,g,w);y.addColorStop(0,`rgba(170,190,220,${.1+e()*.12})`),y.addColorStop(1,"rgba(170,190,220,0)"),r.fillStyle=y,r.fillRect(p-w,g-w,w*2,w*2)}let o=512/(2*i);for(let[_,p,g]of t){let w=256+_*o,y=512/2+p*o,b=g*o,S=r.createRadialGradient(w,y,0,w,y,b);S.addColorStop(0,"rgba(80,100,140,0.45)"),S.addColorStop(.55,"rgba(90,110,150,0.25)"),S.addColorStop(1,"rgba(90,110,150,0)"),r.fillStyle=S,r.fillRect(w-b,y-b,b*2,b*2)}let a=new cn(s);a.colorSpace=Je;let l=document.createElement("canvas");l.width=l.height=256;let c=l.getContext("2d"),h=c.createRadialGradient(128,128,20,128,128,128);h.addColorStop(0,"#ffffff"),h.addColorStop(.6,"#ffffff"),h.addColorStop(1,"#000000"),c.fillStyle=h,c.fillRect(0,0,256,256);let u=new cn(l),d={map:{value:a},alphaMap:{value:u},opacity:{value:0},light:{value:new L(1,1,1)},glow:{value:p1("#2a3a5c",.9)}},f=new He({uniforms:d,vertexShader:d1,fragmentShader:u1,transparent:!0,depthWrite:!1}),x=new St(new $s(i,64),f);return x.rotation.x=-Math.PI/2,{mesh:x,uniforms:d,albedo:new Bt("#e3eaf5")}}function p1(i,t=1){let e=new Bt(i).multiplyScalar(t);return new L(e.r,e.g,e.b)}var m1=`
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
`,g1=`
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
`;function e0(i){return new He({uniforms:{...i,growth:{value:1},rising:{value:1},still:{value:1}},vertexShader:m1,fragmentShader:g1,side:Pn})}function Iu(i,{foot:t=i.position,delay:e=0,flat:n=!1,local:s=!1,skip:r=[]}={}){i.updateMatrixWorld(!0);let o=s?i.matrixWorld.clone().invert():i.parent?i.parent.matrixWorld.clone().invert():new Ee,a=[t.x,t.y,t.z,e],l=(u,d)=>{let f=new Float32Array(u*d.length);for(let x=0;x<f.length;x++)f[x]=d[x%d.length];return f},c=[],h=u=>{if(!r.includes(u)){if(u.isMesh){let d=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();for(let p of Object.keys(d.attributes))["position","normal","color"].includes(p)||d.deleteAttribute(p);d.applyMatrix4(new Ee().multiplyMatrices(o,u.matrixWorld)),(n||!d.attributes.normal)&&d.computeVertexNormals();let f=d.attributes.position.count,x=u.material;d.attributes.color||d.setAttribute("color",new Oe(l(f,x.color.clone().multiplyScalar(1-(x.metalness||0)*.55).toArray()),3));let _=x.emissive?x.emissive.clone().multiplyScalar(x.emissiveIntensity??1):new Bt(0);d.setAttribute("glow",new Oe(l(f,_.toArray()),3)),d.setAttribute("grow",new Oe(l(f,a),4)),c.push(d)}for(let d of u.children)h(d)}};return h(i),c}function Cu(i,t,e=[]){let n=Iu(i,{local:!0,skip:e}),s=[],r=o=>{if(!e.includes(o)){o.isMesh&&s.push(o);for(let a of o.children)r(a)}};r(i);for(let o of s)o.parent.remove(o);n.length&&i.add(new St(yh(n),t))}var x1=`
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
`,v1=`
  uniform sampler2D map;
  varying float vAlpha;
  void main() {
    float a = texture2D(map, gl_PointCoord).a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vec3(1.7, 1.85, 2.2) * a, 1.0);
  }
`;function y1(i,t){let e=i.length/3,n=new _e().setAttribute("position",new ae(i,3)).setAttribute("phase",new Oe(Float32Array.from({length:e},()=>t()),1)),s={map:{value:_h()},time:{value:0},scale:{value:800},opacity:{value:0}},r=new fs(n,new He({uniforms:s,vertexShader:x1,fragmentShader:v1,transparent:!0,depthWrite:!1,blending:Jn}));return r.frustumCulled=!1,r.onBeforeRender=(o,a,l)=>{s.scale.value=r0(o,l)},{mesh:r,uniforms:s}}var b1={base:"#143524",tip:"#f2f6fb"},_1=new xe({roughness:.95});function n0(i,t){let e=new Bt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new Oe(s,3)),i}function w1(i,t,e){let n=i*(.27+e()*.07),s=i*.12,r=s*.8,o=i-r,a=Math.min(5,3+Math.round(i)),l=[n0(fe(n*.08,n*.11,s+.05,null,7).geometry,"#3b2a1d")],c=new ze(1,12,5,0,cr,0,Math.PI/2);c.scale(n*.95,.09,n*.95),l.push(n0(c,"#eef3fa"));let h=_=>n*Math.max(0,1-(_-r)/o),u=o/a*1.7,d=[];for(let _=0;_<a;_++){let p=r+(o-u*.55)*(_/Math.max(1,a-1)),g=Math.min(i,p+u),w=h(p)*1.1,y=Math.max(.01,h(g)*.3);d.push({yb:p,yt:g,rb:w,rt:y});let b=Au(w,y,g-p,.06*i*.35,b1,e);b.rotateY(e()*cr),b.translate(0,(p+g)/2,0),l.push(b)}return{mesh:new St(yh(l),t),outer:_=>d.reduce((p,g)=>_<g.yb||_>g.yt?p:Math.max(p,g.rb+(g.rt-g.rb)*((_-g.yb)/(g.yt-g.yb))),0),y0:r,span:o}}function M1(){let i=new Kt,t=new xe({color:"#f4f7fc",roughness:.9,emissive:"#22304c",emissiveIntensity:.35}),e=ot("#15161a",{rough:.6}),n=[[.3,.26],[.22,.68],[.155,.99]];for(let[h,u]of n){let d=new St(new ze(h,20,14),t);d.position.y=u,d.scale.y=.94,i.add(d)}for(let h of[-.05,.05])i.add(ut(new St(new ze(.018,8,6),e),h,1.03,.14));for(let h of[.6,.7,.8])i.add(ut(new St(new ze(.02,8,6),e),0,h,.215-Math.abs(h-.68)*.25));let s=new St(new ms(.025,.14,10),ot("#ec7a1c",{rough:.5}));s.rotation.x=Math.PI/2,s.position.set(0,.99,.2),i.add(s);let r=ot("#4a3322",{rough:.9});for(let h of[-1,1]){let u=new St(new Ge(.012,.016,.42,6),r);u.position.set(h*.34,.78,0),u.rotation.z=h*-1.05,i.add(u);let d=new St(new Ge(.008,.01,.12,5),r);d.position.set(h*.5,.92,0),d.rotation.z=h*-.3,i.add(d)}let o=ot("#1b1d24",{rough:.7});i.add(ut(fe(.13,.13,.015,o,20),0,1.11,0)),i.add(ut(fe(.085,.09,.16,o,20),0,1.12,0)),i.add(ut(fe(.091,.091,.03,ot("#b3202c",{rough:.6}),20),0,1.13,0));let a=ot("#c8102e",{rough:.95}),l=new St(new $n(.15,.035,8,20),a);l.rotation.x=Math.PI/2,l.position.y=.86,i.add(l);let c=new St(new be(.07,.24,.025),a);return c.position.set(.09,.74,.17),c.rotation.z=.25,i.add(c),i}function S1(i){let t=new Kt,e=ot("#7a5534",{rough:.9}),n=ot("#c9a77d",{rough:.9}),s=ot("#2b1d14",{rough:.8}),r=new St(new qs(.13,.36,4,10),e);r.rotation.x=Math.PI/2,r.position.y=.5,t.add(r);let o=new St(new Ge(.06,.08,.3,8),e);o.position.set(0,.68,.27),o.rotation.x=.6,t.add(o);let a=new St(new qs(.065,.12,4,8),e);a.rotation.x=Math.PI/2-.25,a.position.set(0,.82,.38),t.add(a);let l=new St(new ze(.05,8,6),n);l.position.set(0,.79,.47),t.add(l);let c=i?new xe({color:"#ff2a2a",emissive:"#ff1a1a",emissiveIntensity:3.2,roughness:.3}):s;t.add(ut(new St(new ze(i?.034:.022,10,8),c),0,.8,.52));let h=ot("#d8c19a",{rough:.7});for(let f of[-1,1]){let x=new St(new Ge(.008,.012,.2,5),h);x.position.set(f*.06,.95,.33),x.rotation.z=f*-.5,x.rotation.x=-.3,t.add(x);let _=new St(new Ge(.006,.009,.09,5),h);_.position.set(f*.1,.99,.37),_.rotation.z=f*.2,_.rotation.x=.5,t.add(_);let p=new St(new ms(.025,.07,6),e);p.position.set(f*.07,.88,.32),p.rotation.z=f*-1.2,t.add(p)}t.add(ut(new St(new ze(.04,8,6),n),0,.55,-.31));let u=new St(new $n(.135,.018,6,16),ot("#b3202c",{rough:.5}));u.position.set(0,.5,.12),t.add(u),t.add(ut(new St(new ze(.03,8,6),ot("#e0b64a",{rough:.3,metal:.8})),0,.36,.14));let d=[];for(let[f,x,_]of[[-.07,.2,1],[.07,.2,1],[-.07,-.2,0],[.07,-.2,0]]){let p=new Kt;p.position.set(f,.45,x);let g=new St(new Ge(.022,.018,.36,6),e);g.position.y=-.18;let w=new St(new Ge(.022,.024,.04,6),s);w.position.y=-.37,p.add(g,w),p.userData.front=_,d.push(p),t.add(p)}return t.userData.legs=d,t}function E1(i){let t=new Kt,e=new Kt;t.add(e);let n=new xe({color:"#b5121b",roughness:.4,metalness:.15}),s=new xe({color:"#e2b552",roughness:.25,metalness:.85,emissive:"#5a3a00",emissiveIntensity:.4}),r=.62,o=new ri;o.moveTo(-.6,0),o.lineTo(-.62,.6),o.quadraticCurveTo(-.6,.66,-.5,.62),o.lineTo(-.34,.34),o.lineTo(.3,.32),o.quadraticCurveTo(.6,.36,.62,.52),o.quadraticCurveTo(.7,.36,.5,.12),o.quadraticCurveTo(.42,0,.3,0),o.lineTo(-.6,0);let a=new $i(o,{depth:r,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:10});a.rotateY(-Math.PI/2),a.translate(r/2,.12,0),e.add(new St(a,n));for(let y of[-1,1]){let b=new St(new be(.02,.035,.86),s);b.position.set(y*(r/2+.02),.3,0),e.add(b)}for(let y of[-1,1]){let b=y*(r/2-.04),S=new gs([new L(b,.02,-.72),new L(b,-.04,-.5),new L(b,-.04,.45),new L(b,.02,.72),new L(b,.18,.82),new L(b,.26,.72)]);e.add(new St(new Js(S,40,.018,6),s));for(let M of[-.4,.3])e.add(ut(new St(new Ge(.012,.012,.16,6),s),b,.04,M))}let l=new Kt;l.position.set(0,.34,-.3);let c=ot("#c8141e",{rough:.7}),h=ot("#f3f1ec",{rough:.95}),u=ot("#f0bfa0",{rough:.8}),d=new St(new ze(.2,16,12),c);d.scale.set(1,1.15,.95),d.position.y=.2,l.add(d),l.add(ut(fe(.2,.2,.05,ot("#17181c",{rough:.5}),16),0,.14,0)),l.add(ut(new St(new be(.06,.045,.02),s),0,.165,.2)),l.add(ut(new St(new ze(.1,14,10),u),0,.5,.02));let f=new St(new ms(.1,.2,12),h);f.rotation.x=Math.PI,f.position.set(0,.4,.07),l.add(f),l.add(ut(new St(new ze(.022,8,6),ot("#e7928a",{rough:.6})),0,.5,.115));let x=new St(new $n(.095,.03,8,18),h);x.rotation.x=Math.PI/2,x.position.y=.58,l.add(x);let _=new St(new ms(.095,.24,14),c);_.position.set(0,.68,-.03),_.rotation.x=-.45,l.add(_),l.add(ut(new St(new ze(.035,10,8),h),0,.76,-.12));for(let y of[-1,1]){let b=new St(new qs(.05,.2,4,8),c);b.position.set(y*.17,.26,.12),b.rotation.x=1.1,l.add(b),l.add(ut(new St(new ze(.045,8,6),ot("#202227",{rough:.7})),y*.15,.2,.25))}e.add(l);let p=new St(new ze(.22,14,10),ot("#7a4f2c",{rough:.95}));p.scale.set(1,1.1,.9),p.position.set(0,.52,-.52),e.add(p);for(let[y,b]of[[-.1,"#2e7d4f"],[.1,"#2e4fa8"]]){let S=new St(new be(.12,.12,.12),ot(b,{rough:.6}));S.position.set(y,.74,-.5),S.rotation.y=y*4,e.add(S)}let g=[];for(let y=0;y<2;y++)for(let b of[-1,1]){let S=S1(y===1&&b===-1);S.position.set(b*.24,-.08,1.35+y*.95),S.userData.phase=y*1.3+(b>0?.5:0),g.push(S),t.add(S)}let w=[];for(let y of[-1,1])w.push(y*.15,.55,-.05,y*.24,.43,1.45),w.push(y*.24,.43,1.45,y*.24,.43,2.4);t.add(new gi(new _e().setAttribute("position",new ae(w,3)),new si({color:"#d8b04a"}))),Cu(e,i);for(let y of g){for(let b of y.userData.legs)Cu(b,i);Cu(y,i,y.userData.legs)}return{team:t,deer:g}}var i0=["#ff3b3b","#ffb21f","#2fd85c","#3b82ff","#ff4fd2","#fff1c9"],T1=["#ffd47a","#ffe7b3","#ffc35a"],A1=`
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
`,R1=`
  uniform sampler2D map;
  varying vec3 vColor;
  void main() {
    float a = texture2D(map, gl_PointCoord).a;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a);
  }
`,C1=()=>({map:{value:_h()},time:{value:0},level:{value:0},still:{value:0},scale:{value:400}});function s0(i,t,e,n,s){let r=i.length/3,o=new Float32Array(r*3),a=new Bt;for(let h=0;h<r;h++)a.set(t[h%t.length]).toArray(o,h*3);let l=new _e().setAttribute("position",new ae(i,3)).setAttribute("color",new Oe(o,3)).setAttribute("phase",new Oe(Float32Array.from({length:r},()=>s()),1)),c=new fs(l,new He({uniforms:{...n,size:{value:e}},vertexShader:A1,fragmentShader:R1,transparent:!0,depthWrite:!1,blending:Jn}));return c.visible=!1,c.frustumCulled=!1,c.onBeforeRender=h=>{h.getDrawingBufferSize(bh),n.scale.value=bh.y/2},{pts:c}}var I1=new ze(1,9,6);function P1(i,t,e){let n=[];for(let o of i)for(let a=o.a+.03;a<o.b-.02;a+=.075){let l=.075+e()*.03,c=.12+e()*.025,h=.028+e()*.022,u=(e()-.5)*.02;n.push(o.axis==="x"?[a,o.c+u,l,h,c,o.y]:[o.c+u,a,c,h,l,o.y])}if(!n.length)return null;let s=new us(I1,t,n.length),r=new Ee;return n.forEach(([o,a,l,c,h],u)=>s.setMatrixAt(u,r.makeScale(l,c,h).setPosition(o,0,a))),s.position.y=n[0][5]+.005,s.castShadow=!1,s.receiveShadow=!0,s.visible=!1,s}function o0(i,t,e,{azimuth:n=()=>t.camera.azimuth}={}){let s=new Kt;s.visible=!1,i.add(s);let r=Ji(1225),{minX:o,minZ:a,maxX:l,maxZ:c}=t.bounds,h=(o+l)/2,u=(a+c)/2,d=Math.max(l-o,c-a),f=d*.75+3.5,x=-.3,_=null,p=null;i.traverse(X=>{X.isDirectionalLight&&!_&&(_=X),X.isHemisphereLight&&!p&&(p=X)});let g={moonDir:{value:new L(0,1,0)},moonColor:{value:new L},sky:{value:new L},earth:{value:new L}},w=e0(g),y=e0(g),b=(l-o)/2+.35,S=(c-a)/2+.35,M=X=>Math.min(b/Math.max(.001,Math.abs(Math.cos(X))),S/Math.max(.001,Math.abs(Math.sin(X)))),m=Te.degToRad(t.camera.azimuth),v=X=>Math.cos(X)*Math.sin(m)+Math.sin(X)*Math.cos(m),E=[],R=[],I=[],D=M1();{let X=Math.atan2(Math.cos(m),Math.sin(m))+.62,yt=M(X)+.9;D.position.set(h+Math.cos(X)*yt,x,u+Math.sin(X)*yt),D.rotation.y=m-.35,E.push(...Iu(D,{delay:.25})),I.push([D.position.x-h,D.position.z-u,.55])}let O=[],U=C1(),z=[],B=Math.round(Math.min(22,Math.max(12,d*1.5)));for(let X=0;X<B;X++){let yt=X/B*cr+(r()-.5)*(cr/B)*.8,ft=v(yt),at=1.1+r()*1.3,Et=.7+r()*1.9;ft>.55&&(at*=.55,Et+=1.2);let Dt=M(yt)+Et+at*.25,ie=h+Math.cos(yt)*Dt,V=u+Math.sin(yt)*Dt;if(Dt>f*.86||Math.hypot(ie-D.position.x,V-D.position.z)<.9||z.some(Lt=>Math.hypot(Lt.x-ie,Lt.z-V)<.75))continue;let zt=w1(at,_1,r),pt=.1+r()*.8;zt.mesh.position.set(ie,x,V),E.push(...Iu(zt.mesh,{delay:pt,flat:!0})),I.push([ie-h,V-u,at*.42]),z.push({x:ie,z:V,tree:zt,h:at,facing:ft,delay:pt})}let N=new Kt;s.add(N);let Q=f1(f,I,r);Q.mesh.position.set(h,x,u),N.add(Q.mesh),N.add(new St(yh(E),w));for(let X of E)X.dispose();let W=z.filter(X=>X.h>1.4&&X.facing<.3),ct=Math.min(4,W.length);for(let X=0;X<ct;X++){let{x:yt,z:ft,tree:at,h:Et,delay:Dt}=W[Math.floor((X+.5)*W.length/ct)],ie=[],V=3+Math.round(Et*1.5),zt=Math.round(30+Et*22);for(let Ht=0;Ht<zt;Ht++){let At=(Ht+.5)/zt,jt=at.y0+.05+At*at.span*.9,Qt=At*V*cr,Ce=at.outer(jt)*1.02+.03;ie.push(Math.cos(Qt)*Ce,jt,Math.sin(Qt)*Ce)}let pt=s0(ie,X%2?i0:T1,.17,U,r),Lt=new Kt;Lt.position.set(yt,x,ft),Lt.add(pt.pts),N.add(Lt),R.push({obj:Lt,delay:Dt}),O.push(pt)}let q=[];for(let X=0;X<520;X++){let yt=r()*cr,ft=M(yt)+.15+Math.sqrt(r())*(f*.78-M(yt));q.push(h+Math.cos(yt)*ft,x+.02,u+Math.sin(yt)*ft)}let lt=y1(q,r);N.add(lt.mesh);let rt=3.5,kt=h1({x0:o-rt,x1:l+rt,z0:a-rt,z1:c+rt,y0:x,y1:7},r);s.add(kt.points);let Pt=new xe({color:"#f2f6fc",roughness:.92,emissive:"#26344f",emissiveIntensity:.45}),Wt=[];for(let{house:X}of e)for(let{parent:yt,points:ft,snow:at}of X.decor||[]){let Et=P1(at||[],Pt,r);if(Et&&(yt.add(Et),Wt.push(Et)),!ft.length)continue;let Dt=s0(ft,i0,.2,U,r);yt.add(Dt.pts),O.push(Dt)}let J=new Kt;s.add(J);let{team:it,deer:Rt}=E1(y);it.visible=!1,it.scale.setScalar(1.1),J.add(it);let Zt=220,Ft=new Float32Array(Zt*3),tt=new Float32Array(Zt*3),ne=new Float32Array(Zt*3),gt=new Float32Array(Zt),Mt=new _e().setAttribute("position",new Oe(Ft,3)).setAttribute("color",new Oe(tt,3)),bt=new fs(Mt,new Xr({size:.18,map:_h(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Jn}));bt.frustumCulled=!1,bt.visible=!1,J.add(bt);let It=["#ffd66b","#fff2c4","#ffb84a","#d9ecff"].map(X=>new Bt(X)),K=0,Tt=!1,xt=null,Vt=6,Gt=new L,k=new L;function se(){let X=Te.degToRad(n()),yt=new L(Math.cos(X),0,-Math.sin(X)),ft=new L(-Math.sin(X),0,-Math.cos(X)),at=r()<.5?1:-1,Et=d*.7+5,Dt=new L(h,0,u).addScaledVector(ft,.6+r()*1.2);xt={from:Dt.clone().addScaledVector(yt,-Et*at),to:Dt.clone().addScaledVector(yt,Et*at),height:wt.wallHeight+1.2+r()*.6,t:0,duration:(Ba()?13:9)+d*.25},it.visible=!0,bt.visible=!0}function Z(X,yt){return yt.lerpVectors(xt.from,xt.to,X),yt.y=xt.height+1.1*(1-Math.sin(Math.PI*X))+.12*Math.sin(X*cr*3),yt}function P(X){if(xt||(T&&(Vt-=X),Vt<=0&&T&&se()),xt){xt.t+=X;let ft=xt.t/xt.duration;if(ft>=1)xt=null,it.visible=!1,Vt=50+r()*70;else{Z(ft,it.position),Z(Math.min(1,ft+.01),k),it.lookAt(k.add(J.position));for(let at of Rt){let Et=xt.t*9+at.userData.phase;at.position.y=-.08+Math.sin(Et)*.04;for(let Dt of at.userData.legs)Dt.rotation.x=(Dt.userData.front?1:-1)*(.25+.55*Math.sin(Et))}for(K-=X;K<=0;){K+=1/45;let at=-1;for(let Et=0;Et<Zt;Et++)if(gt[Et]<=0){at=Et;break}if(at<0)break;it.updateMatrix(),Gt.set((r()-.5)*.5,-.02,-.5-r()*.2).applyMatrix4(it.matrix),Ft[at*3]=Gt.x,Ft[at*3+1]=Gt.y,Ft[at*3+2]=Gt.z,ne[at*3]=(r()-.5)*.25,ne[at*3+1]=-.15-r()*.25,ne[at*3+2]=(r()-.5)*.25,gt[at]=1,Tt=!0}}}if(!Tt)return;let yt=!1;for(let ft=0;ft<Zt;ft++){if(gt[ft]<=0){tt[ft*3]=tt[ft*3+1]=tt[ft*3+2]=0;continue}yt=!0,gt[ft]-=X/1.8;for(let Dt=0;Dt<3;Dt++)Ft[ft*3+Dt]+=ne[ft*3+Dt]*X;let at=It[ft%It.length],Et=Math.max(0,gt[ft])**1.5*(.7+.6*Math.sin(Y*20+ft))*1.8;tt[ft*3]=at.r*Et,tt[ft*3+1]=at.g*Et,tt[ft*3+2]=at.b*Et}Tt=yt,bt.visible=yt||!!xt,Mt.attributes.position.needsUpdate=!0,Mt.attributes.color.needsUpdate=!0}let T=!1,F=0,G=0,Y=0,wt=t.levels[0],vt=new Bt;function nt(){_&&(g.moonDir.value.subVectors(_.position,_.target.position).normalize(),vt.copy(_.color).multiplyScalar(_.intensity),g.moonColor.value.set(vt.r,vt.g,vt.b)),p&&(vt.copy(p.color).multiplyScalar(p.intensity),g.sky.value.set(vt.r,vt.g,vt.b),vt.copy(p.groundColor).multiplyScalar(p.intensity),g.earth.value.set(vt.r,vt.g,vt.b));let X=Math.max(0,g.moonDir.value.y),yt=g.moonColor.value,ft=g.sky.value,{r:at,g:Et,b:Dt}=Q.albedo;Q.uniforms.light.value.set(at*(yt.x*X+ft.x)/Math.PI,Et*(yt.y*X+ft.y)/Math.PI,Dt*(yt.z*X+ft.z)/Math.PI)}function dt(){xt||(J.position.y=wt.elevation),kt.uniforms.column.value.set(x,wt.elevation+7-x);let X=t.bounds;kt.uniforms.roof.value.set(X.minX-.1,X.minZ-.1,X.maxX+.1,X.maxZ+.1),kt.uniforms.roofY.value=wt.elevation+wt.wallHeight}return{get on(){return T},get animating(){return T||F>.001||G>.001||!!xt},set(X){T=!!X,T&&(s.visible=!0,Vt=Math.min(Vt,6))},setLevel(X){wt=X,dt()},santa(){T&&!xt&&se()},update(X){let yt=T?1:0;if(F===yt&&G===yt&&!T&&!xt)return;F+=(yt-F)*(1-Math.exp(-X*3)),Math.abs(yt-F)<.002&&(F=yt),G=T?Math.min(1,G+X/2.2):Math.max(0,G-X/1.2),Y+=X,s.visible=F>.001||G>.001;let ft=Ba();nt(),Q.uniforms.opacity.value=F,kt.uniforms.time.value=Y,kt.uniforms.opacity.value=.9*F,kt.uniforms.wind.value=ft?0:.12,kt.uniforms.sway.value=ft?0:1,ft&&(kt.uniforms.time.value=Y*.6),lt.uniforms.time.value=ft?Y*.3:Y,lt.uniforms.opacity.value=F;let at=w.uniforms;at.growth.value=G,at.rising.value=T?1:0,at.still.value=ft?1:0;for(let{obj:Et,delay:Dt}of R){let ie=(G*1.8-Dt)/.8,V=T?ft?Ru(ie):a1(ie):Ru(G*1.8-Dt*.3);Et.visible=V>.001,Et.scale.setScalar(Math.max(.001,V))}for(let Et of Wt)Et.visible=G>.001,Et.scale.y=Math.max(.001,Ru(G*1.5));U.time.value=Y,U.level.value=3*F,U.still.value=ft?1:0;for(let Et of O)Et.pts.visible=F>.01;J.position.y+=(wt.elevation-J.position.y)*(1-Math.exp(-X*2.5)),P(X),!T&&F===0&&xt&&(xt=null,it.visible=!1)},dispose(){i.remove(s);for(let X of O)X.pts.parent?.remove(X.pts);for(let X of Wt)X.parent?.remove(X)}}}var Ps=.17,L1=.38,wh=.24,a0=.55,D1=.32,Pu={cleaning:"#4fa8ff",returning:"#4fa8ff",paused:"#ffb21f",idle:"#9aa3b5",docked:"#3ce872",charging:"#3ce872",error:"#ff3b4a",offline:"#5b6170"},Mh=class{constructor(t){this.points=t.length?t:[[0,0]],this.cum=[0];for(let e=1;e<this.points.length;e++){let[n,s]=this.points[e-1],[r,o]=this.points[e];this.cum.push(this.cum[e-1]+Math.hypot(r-n,o-s))}this.length=this.cum[this.cum.length-1]}along(t){let e=this.points;if(e.length<2)return{x:e[0][0],z:e[0][1],heading:0};let n=Math.min(Math.max(0,t),this.length),s=1;for(;s<e.length-1&&this.cum[s]<n;)s++;let r=this.cum[s]-this.cum[s-1]||1,o=(n-this.cum[s-1])/r,[a,l]=e[s-1],[c,h]=e[s];return{x:a+(c-a)*o,z:l+(h-l)*o,heading:Math.atan2(c-a,h-l)}}},Lu=(i,[t,e])=>t>i.x-.001&&t<i.x+i.w+.001&&e>i.z-.001&&e<i.z+i.d+.001;function N1(i,t){let e=i.rooms.filter(s=>s.level===t),n=[];for(let s of i.openings){if(s.level!==t||s.type==="window")continue;let r=[(s.from[0]+s.to[0])/2,(s.from[1]+s.to[1])/2],a=s.from[1]===s.to[1]?[0,.32]:[.32,0],l=[r[0]-a[0],r[1]-a[1]],c=[r[0]+a[0],r[1]+a[1]],h=e.find(d=>Lu(d,l)),u=e.find(d=>Lu(d,c));h&&u&&h!==u&&n.push({a:h.id,b:u.id,pa:l,pb:c})}return n}function l0(i,t,e){if(t===e)return[];let n=new Map([[t,null]]),s=[t];for(;s.length;){let o=s.shift();if(o===e)break;for(let a of i)for(let[l,c,h,u]of[[a.a,a.b,a.pa,a.pb],[a.b,a.a,a.pb,a.pa]])l===o&&!n.has(c)&&(n.set(c,{room:o,through:[h,u]}),s.push(c))}if(!n.has(e))return[];let r=[];for(let o=e;n.get(o);o=n.get(o).room)r.unshift(...n.get(o).through);return r}function U1(i,t){let e=i.x+wh,n=i.x+i.w-wh,s=i.z+wh,r=i.z+i.d-wh;if(n<=e||r<=s)return[[(i.x+i.x+i.w)/2,(i.z+i.z+i.d)/2]];let o=i.w>=i.d,a=o?[s,r]:[e,n],l=o?[e,n]:[s,r],c=Math.max(1,Math.round((a[1]-a[0])/L1)),h=Math.abs((o?t[1]:t[0])-a[1])<Math.abs((o?t[1]:t[0])-a[0]),u=Math.abs((o?t[0]:t[1])-l[1])<Math.abs((o?t[0]:t[1])-l[0]),d=[];for(let f=0;f<=c;f++){let x=a[0]+(a[1]-a[0])*(h?c-f:f)/c,_=f%2===0!==u,[p,g]=_?[l[0],l[1]]:[l[1],l[0]];o?d.push([p,x],[g,x]):d.push([x,p],[x,g])}return d}var Sh=class{constructor(t,e,{onReturnTime:n}={}){this.cfg=t,this.id=t.id,this.config=e,this.onReturnTime=n,this.ways=N1(e,t.level),this.roomOf=w=>e.rooms.find(y=>y.level===t.level&&Lu(y,w))?.id,this.group=new Kt;let[s,r]=t.mount.pos,o=Te.degToRad(t.mount.rot),a=[Math.sin(o),Math.cos(o)];this.dockAt=[s+a[0]*.3,r+a[1]*.3],this.dockHeading=o,this.dock=new Kt,this.dock.position.set(s,0,r),this.dock.rotation.y=o;let l=ot("#eef0f3",{rough:.35}),c=ot("#1a1d24",{rough:.5});this.dock.add(ut(Ot(.34,.012,.34,c,{r:.01}),0,0,.17)),this.dock.add(ut(Ot(.32,.3,.13,l,{r:.03}),0,0,.065)),this.dockLed=new xe({color:"#202228",emissive:"#000000",roughness:.4}),this.dock.add(ut(new St(new be(.09,.012,.004),this.dockLed),0,.24,.132)),this.group.add(this.dock),this.robot=new Kt;let h=fe(Ps,Ps,.085,ot("#f2f3f5",{rough:.3}),40);h.position.y=.012;let u=fe(Ps*.94,Ps*.94,.006,ot("#d9dce2",{rough:.25,metal:.1}),40);u.position.y=.097;let d=fe(.045,.048,.03,ot("#e9ebef",{rough:.3}),24);d.position.set(0,.1,.06);let f=new St(new Ge(Ps+.004,Ps+.004,.05,32,1,!0,-Math.PI/2.6,Math.PI/1.3),c);f.position.y=.045,this.ledMat=new xe({color:"#202228",emissive:"#000000",roughness:.4});let x=new St(new $n(.03,.004,6,24),this.ledMat);x.rotation.x=Math.PI/2,x.position.set(0,.104,-.05),this.mop=new St(new Ge(Ps*.8,Ps*.8,.008,28),ot("#5aa8ff",{rough:.9})),this.mop.position.set(0,.006,-.06),this.brush=new Kt,this.brush.position.set(.11,.008,.1);for(let w=0;w<3;w++){let y=ut(Ot(.08,.003,.006,c,{r:0}),.04,0,0),b=new Kt;b.rotation.y=w*Math.PI*2/3,b.add(y),this.brush.add(b)}this.robot.add(h,u,d,f,x,this.mop,this.brush),this.robot.traverse(w=>{w.isMesh&&(w.castShadow=!0,w.receiveShadow=!0)}),this.ping=new St(new Zs(.2,.23,40),new Ue({color:"#7fc4ff",transparent:!0,opacity:0,depthWrite:!1})),this.ping.rotation.x=-Math.PI/2,this.ping.position.y=.02,this.robot.add(this.ping);let _=document.createElement("canvas");_.width=_.height=64;let p=_.getContext("2d"),g=p.createRadialGradient(32,32,8,32,32,32);g.addColorStop(0,"rgba(255,255,255,0.9)"),g.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=g,p.fillRect(0,0,64,64),this.glow=new St(new Mn(.75,.75),new Ue({map:new cn(_),color:"#4fa8ff",transparent:!0,opacity:0,depthWrite:!1,blending:Jn})),this.glow.rotation.x=-Math.PI/2,this.glow.position.y=.004,this.robot.add(this.glow),this.robot.scale.setScalar(1.35),this.group.add(this.robot),this.hit=new St(new Ge(.32,.32,.3,12),new Ue),this.hit.position.y=.15,this.hit.visible=!1,this.hit.userData={kind:"vacuum",id:t.id},this.robot.add(this.hit),this.state={status:"docked",job:null,mop:"off"},this.pose={x:this.dockAt[0],z:this.dockAt[1],heading:this.dockHeading},this.shown={...this.pose},this.cleanPath=null,this.cleanKey="",this.homePath=null,this.homeKey="",this.pingT=0,this.time=0,this.hoverGoal=0,this.place(!0)}anchor(t){return t.set(0,.35,0).applyMatrix4(this.robot.matrixWorld)}get where(){return[this.shown.x,this.shown.z]}planClean(t){let e=t.join(",");if(this.cleanPath&&this.cleanKey===e)return this.cleanPath;let n=[this.dockAt],s=this.dockAt,r=this.roomOf(s)||this.cfg.room;for(let o of t){let a=this.config.rooms.find(c=>c.id===o);if(!a)continue;n.push(...l0(this.ways,r,o));let l=U1(a,n[n.length-1]);n.push(...l),s=l[l.length-1],r=o}return this.cleanPath=new Mh(n),this.cleanKey=e,this.cleanPath}planHome(t){let e=`${t[0].toFixed(2)},${t[1].toFixed(2)}`;if(this.homePath&&this.homeKey===e)return this.homePath;let n=this.roomOf(t)||this.cfg.room,s=this.roomOf(this.dockAt)||this.cfg.room;return this.homePath=new Mh([t,...l0(this.ways,n,s),this.dockAt]),this.homeKey=e,this.onReturnTime?.(this.homePath.length/a0),this.homePath}apply(t,{instant:e=!1}={}){this.state=t,this.demo=t.demo,this.mop.visible=t.mop&&t.mop!=="off";let n=t.online===!1?"offline":t.status,s=new Bt(Pu[n]||Pu.idle);this.ledMat.emissive.copy(s),this.ledMat.emissiveIntensity=n==="offline"?0:1.6,this.glow.material.color.copy(s),this.glow.material.opacity=n==="offline"?0:["cleaning","returning","error"].includes(n)?.55:.25,this.dockLed.emissive.set(t.status==="charging"?Pu.charging:t.status==="docked"?"#3a8f5a":"#000000"),this.dockLed.emissiveIntensity=t.status==="charging"?2:1,this.place(e)}locate(){this.pingT=2.4}target(){let{status:t,job:e}=this.state;if(!e||t==="docked"||t==="charging")return{x:this.dockAt[0],z:this.dockAt[1],heading:this.dockHeading};let n=e.rooms?.length?e.rooms:[this.cfg.room],s=this.planClean(n),r=this.state.real?D1:s.length/Km(this.config,n),o=e.since?(Date.now()-e.since)/1e3:0;if(e.phase==="return"&&t==="returning"){let c=this.state.real?e.from*r%Math.max(1,s.length):e.from*r,h=s.along(c);return this.planHome([h.x,h.z]).along(o*a0)}let l=((e.done||0)+(t==="cleaning"?o:0))*r;return s.along(this.state.real?l%Math.max(1,s.length):l)}place(t){this.pose=this.target(),t&&(this.shown={...this.pose}),this.write()}get moving(){return this.state.status==="cleaning"||this.state.status==="returning"}get animating(){return this.state.status==="charging"||this.pingT>0}update(t){this.time+=t;let e=!1;this.moving&&(this.pose=this.target(),e=!0);let n=this.pose.x-this.shown.x,s=this.pose.z-this.shown.z;if(Math.abs(n)+Math.abs(s)>.001){let o=1-Math.exp(-t*6);this.shown.x+=n*o,this.shown.z+=s*o,e=!0}let r=this.pose.heading-this.shown.heading;return r=Math.atan2(Math.sin(r),Math.cos(r)),Math.abs(r)>.002&&(this.shown.heading+=r*(1-Math.exp(-t*8)),e=!0),this.pingT>0&&(this.pingT=Math.max(0,this.pingT-t),e=!0),this.write(),e}write(){this.robot.position.set(this.shown.x,0,this.shown.z),this.robot.rotation.y=this.shown.heading,this.brush.rotation.y=this.moving?this.time*14:this.brush.rotation.y,this.state.status==="charging"&&(this.dockLed.emissiveIntensity=1+Math.sin(this.time*2.4)*.9);let t=this.pingT>0?this.pingT%.8/.8:0;this.ping.material.opacity=this.pingT>0?(1-(1-t))*.8:0,this.ping.scale.setScalar(1+(1-t)*2.2)}};var Eh="#121317",F1="#5a4636",c0={youtube:["#0f0f0f","#ff0033","#ffffff"],netflix:["#000000","#e50914","#b20710"],"prime video":["#0f171e","#00a8e1","#1a98ff"],"disney+":["#040714","#113ccf","#0bc5ea"],"apple tv":["#000000","#f5f5f7","#8a8a8f"],max:["#000824","#002be7","#8f6bff"],spotify:["#121212","#1db954","#1ed760"],"youtube music":["#030303","#ff0000","#ffffff"],twitch:["#0e0e10","#9146ff","#bf94ff"],plex:["#1f2326","#e5a00d","#ebaf00"],kodi:["#0f2537","#17b2e7","#ffffff"],kinopoisk:["#000000","#ff6600","#ffb300"],okko:["#0b0b1c","#5f2eea","#ff2d6f"],"vk video":["#0b0b0b","#0077ff","#ffffff"],"live tv":["#071224","#2f6dff","#ffb21f"]},O1=["#ff0033","#e50914","#00a8e1","#1db954","#113ccf","#ffb21f"];function k1(i){if(!i)return null;let t=i.trim().toLowerCase();if(c0[t])return c0[t];if(/hdmi|antenna|input|tv\b/.test(t))return["#05070c","#3a4c6e","#8aa4d6"];let e=0;for(let s of t)e=e*31+s.charCodeAt(0)>>>0;return["#0c0d12",`#${new Bt().setHSL(e%360/360,.65,.5).getHexString()}`,"#ffffff"]}var Th=class{constructor(t){this.cfg=t,this.id=t.id;let e=t.width,n=e*.5625;this.group=new Kt,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=Te.degToRad(t.rot||0);let s=new Kt,r;if(t.wall)r=1.25,s.add(ut(Ot(e+.03,n+.03,.04,ot(Eh,{rough:.4}),{r:.008}),0,r-n/2-.015,-.16));else{let a=e/.84;r=.72+n/2,s.add(ut(Ot(a,.36,.4,ot(F1,{rough:.6}),{r:.015}),0,.1,0),ut(Ot(a-.06,.012,.01,ot(Eh),{r:0}),0,.28,.2),ut(Ot(e+.03,n+.03,.035,ot(Eh,{rough:.4}),{r:.008}),0,.72-.015,-.15),ut(Ot(.5,.07,.09,ot("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05),ut(Ot(.06,.26,.05,ot(Eh),{r:.01}),0,.46,-.15))}s.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)}),this.group.add(s),this.canvas=document.createElement("canvas"),this.canvas.width=320,this.canvas.height=180,this.ctx=this.canvas.getContext("2d"),this.texture=new cn(this.canvas),this.texture.colorSpace=Je,this.screen=new xe({color:"#05070c",roughness:.18,metalness:.1,emissive:"#ffffff",emissiveMap:this.texture,emissiveIntensity:0});let o=t.wall?-.138:-.13;this.panel=new St(new Mn(e-.02,n-.02),this.screen),this.panel.position.set(0,r,o),this.group.add(this.panel),this.glow=new Zn(16777215,0,3.2,2),this.glow.position.set(0,r,o+.55),this.group.add(this.glow),this.hit=new St(new be(e+.1,n+.1,.4),new Ue),this.hit.position.set(0,r,o+.1),this.hit.visible=!1,this.hit.userData={kind:"tv",id:t.id},this.group.add(this.hit),this.screenY=r,this.screenZ=o,this.power=0,this.goal=0,this.look=null,this.state={},this.clock=0,this.drawn=-1,this.flash=0,this.glowColor=new Bt("#8aa4d6"),this.hover=0,this.hoverGoal=0}anchor(t){return t.set(0,this.screenY+this.cfg.width*.3,this.screenZ).applyMatrix4(this.group.matrixWorld)}focusPoint(t){return t.set(0,this.screenY,this.screenZ).applyMatrix4(this.group.matrixWorld)}get animating(){return this.goal>0&&this.state.playing==="playing"}apply(t,{instant:e=!1}={}){this.state={...t},this.goal=t.on&&t.online!==!1?1:0,this.look=k1(t.app),this.glowColor.set(this.look?this.look[1]:"#8aa4d6"),this.drawn=-1,e&&(this.power=this.goal)}pulse(){this.goal&&(this.flash=1)}draw(){let{ctx:t,canvas:e}=this,n=e.width,s=e.height,r=this.clock,o=this.look;if(!o){let h=t.createLinearGradient(0,0,n,s);h.addColorStop(0,"#16233f"),h.addColorStop(1,"#0a0f1c"),t.fillStyle=h,t.fillRect(0,0,n,s),t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(20,26,150,34),O1.forEach((u,d)=>{t.fillStyle=u,t.globalAlpha=d===1?1:.85,t.fillRect(20+d*48,92,42,30)}),t.globalAlpha=1,t.strokeStyle="#ffffff",t.lineWidth=2,t.strokeRect(67,91,44,32);return}let[a,l,c]=o;if(t.fillStyle=a,t.fillRect(0,0,n,s),this.state.playing&&this.state.playing!=="idle"){let h=[[l,.31,.7],[c,.53,.5],["#ffffff",.17,.35],[l,.71,.45]];for(let[u,[d,f,x]]of h.entries()){let _=n*(.5+.38*Math.sin(r*f+u*1.9)),p=s*(.5+.32*Math.cos(r*f*1.3+u)),g=s*x,w=t.createRadialGradient(_,p,0,_,p,g);w.addColorStop(0,d),w.addColorStop(1,"rgba(0,0,0,0)"),t.globalAlpha=u===2?.35:.55,t.fillStyle=w,t.fillRect(0,0,n,s)}t.globalAlpha=1,this.state.playing==="paused"&&(t.fillStyle="rgba(0,0,0,0.45)",t.fillRect(0,0,n,s),t.fillStyle="#ffffff",t.fillRect(n/2-14,s/2-18,10,36),t.fillRect(n/2+4,s/2-18,10,36)),t.fillStyle="rgba(255,255,255,0.25)",t.fillRect(16,s-12,n-32,3),t.fillStyle=l,t.fillRect(16,s-12,(n-32)*(r*.01%1),3)}else{t.fillStyle=l,t.font='bold 26px -apple-system, "Segoe UI", Roboto, sans-serif',t.fillText(this.state.app||"",18,42);for(let h=0;h<2;h++)for(let u=0;u<4;u++)t.fillStyle=u===0&&h===0?l:c,t.globalAlpha=u===0&&h===0?.9:.22,t.fillRect(18+u*74,62+h*56,66,44);t.globalAlpha=1}}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*6)),Math.abs(this.goal-this.power)<.003&&(this.power=this.goal),this.flash=Math.max(0,this.flash-t*4),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14));let e=this.power!==this.goal||this.flash>0;if(this.power>.01){this.clock+=t;let s=this.animating?Math.floor(this.clock*10):0;s!==this.drawn&&(this.draw(),this.texture.needsUpdate=!0,this.drawn=s),e=e||this.animating}let n=this.animating?.85+.15*Math.sin(this.clock*2.3)*Math.sin(this.clock*.7):1;return this.screen.emissiveIntensity=this.power*(1.15+this.flash*.6),this.glow.color.copy(this.glowColor),this.glow.intensity=this.power*1.1*n*(this.state.playing==="paused"?.6:1),e}};var B1="#0a0e1a",Ui=Te.degToRad,Ah=Te.clamp,z1=6,H1=89,V1=.3,G1=1.2,Rh=1,W1=.35;function h0(i,t,e,{onHover:n,onPick:s,onLevel:r=()=>{},onView:o=()=>{},level:a,background:l=B1,style:c}){let h=new io({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});h.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),h.toneMapping=Zi,h.toneMappingExposure=1.05,h.shadowMap.enabled=!0,h.shadowMap.type=Yi,h.shadowMap.autoUpdate=!1;let u=new Ws;u.background=new Bt(l);let d=new rn(24,1,.5,120),{minX:f,minZ:x,maxX:_,maxZ:p}=t.bounds,g=new L((f+_)/2,0,(x+p)/2),w=Math.max(_-f,p-x),y=new Map(t.levels.map(A=>[A.id,A])),b=y.get(a)||t.levels[0],S=t.camera.azimuth,M=t.camera.elevation,m=3,v=!1,E=new Map;for(let A of t.levels){let H=new Kt;H.position.y=A.elevation;let j=km(t,A),et=t.furniture.filter(_t=>_t.level===A.id);H.add(j.group,c?.furnish?.(et,vu)??vu(et)),c?.finish?.(j,t,A),u.add(H),E.set(A.id,{group:H,house:j})}let R=new Map,I=[];for(let A of t.lights){let H=y.get(A.level).wallHeight,j=A.festive?Qm(A,H):new lh(A,H);c?.fixture?.(j),R.set(A.id,j),E.get(A.level).group.add(j.group);for(let et of j.lights)et.userData.canShadow&&(et.shadow.autoUpdate=!1,I.push(et.shadow))}let D={ceiling:0,pendant:1,floor:2,spots:3,table:4,strip:9},O=A=>A.lights.some(H=>H.userData.canShadow),U=Math.max(1,Math.min(8,h.capabilities.maxTextures-6));function z(){let A=[...R.values()].filter(et=>et.cfg.level===b.id).sort((et,_t)=>(D[et.cfg.type]??9)-(D[_t.cfg.type]??9)),H=[],j=new Set;for(let et of A){if(H.length>=U)break;O(et)&&!j.has(et.cfg.room)&&(H.push(et),j.add(et.cfg.room))}for(let et of A){if(H.length>=U)break;O(et)&&!H.includes(et)&&H.push(et)}for(let et of R.values()){let _t=H.includes(et);for(let Xt of et.lights)Xt.userData.canShadow&&(Xt.castShadow=_t)}}let B=new Map;for(let A of t.acs){let H=new ph(A);B.set(A.id,H),E.get(A.level).group.add(H.group)}let N=new Map;for(let A of t.cameras||[]){let H=new mh(A);N.set(A.id,H),E.get(A.level).group.add(H.group)}let Q=new Map;for(let A of t.vacuums||[]){let H=new Sh(A,t,{onReturnTime:j=>e.setReturnTime?.(A.id,j)});Q.set(A.id,H),E.get(A.level).group.add(H.group)}let W=new Map;for(let A of t.tvs||[]){let H=new Th(A);W.set(A.id,H),E.get(A.level).group.add(H.group)}let ct=A=>({...e.state.vacuums[A],real:!e.isDemoVacuum(A)}),q=[],lt=null;function rt(A){A&&!lt&&(lt=o0(u,t,[...E.values()],{azimuth:()=>tt.az})),lt&&(lt.set(A),lt.setLevel(b),Le(4))}function kt(){for(let[A,{group:H}]of E)H.visible=y.get(A).elevation<=b.elevation;for(let A of[...R.values(),...B.values(),...N.values(),...Q.values(),...W.values()])A.group.visible=A.cfg.level===b.id;q=[...[...W.values()].filter(A=>A.group.visible).map(A=>A.hit),...[...Q.values()].filter(A=>A.group.visible).map(A=>A.hit),...[...R.values()].filter(A=>A.group.visible).map(A=>A.hit),...[...B.values()].filter(A=>A.group.visible).map(A=>A.hit),...[...N.values()].filter(A=>A.group.visible).map(A=>A.hit),...E.get(b.id).house.floors],z(),J.target.position.set(g.x,b.elevation,g.z),lt?.setLevel(b),m=3}function Pt(A){let H=Ui(S),j=Math.sin(H)*3.2+1.5,et=Math.cos(H)*3.2-1.5,_t=Ui(A-S),Xt=Math.cos(_t),he=Math.sin(_t);J.position.set(g.x+j*Xt+et*he,b.elevation+10,g.z+et*Xt-j*he)}let Wt=new js(9348863,724503,.42);u.add(Wt);let J=new _s(11124991,.6);J.castShadow=!0,J.shadow.mapSize.set(2048,2048);let it=J.shadow.camera;it.left=it.bottom=-w*.85,it.right=it.top=w*.85,it.near=1,it.far=30,kt(),J.shadow.bias=-8e-4,J.shadow.normalBias=.04,J.shadow.radius=4,u.add(J,J.target);let Rt=new Ke(4,4,{type:hn,samples:4}),Zt=new ih(h,Rt);Zt.addPass(new sh(u,d));let Ft=new oo(new Ct(4,4),.34,.5,1);c?.lighting?.({sky:Wt,moon:J,bloom:Ft}),Zt.addPass(Ft),Zt.addPass(new Ca);let tt={az:S,el:M,dist:30,target:g.clone(),goal:{az:S,el:M,dist:30,target:g.clone()},zoom:1,focus:null,pan:new L,framed:g.clone()},ne={az:S,el:M,zoom:1,pan:new L},gt=(A,H)=>H+((A-H)%360+540)%360-180,Mt=1,bt=1,It=0,K=0,Tt=new L,xt=new L,Vt=new L,Gt=new L;function k(A,H){let j=Ui(A),et=Ui(H);Gt.set(-Math.sin(j)*Math.cos(et),-Math.sin(et),-Math.cos(j)*Math.cos(et)),xt.set(Math.cos(j),0,-Math.sin(j)),Vt.crossVectors(xt,Gt)}function se(A,H,j,et){k(H,j);let _t=A.getCenter(new L),Xt=Math.max(.3,(bt-It-K)/bt),he=Math.tan(Ui(d.fov/2))*et*Xt,pe=Math.tan(Ui(d.fov/2))*d.aspect*et,Ut=0;for(let ce=0;ce<8;ce++){Tt.set(ce&1?A.max.x:A.min.x,ce&2?A.max.y:A.min.y,ce&4?A.max.z:A.min.z).sub(_t);let oe=Tt.dot(Gt);Ut=Math.max(Ut,Math.abs(Tt.dot(xt))/pe-oe,Math.abs(Tt.dot(Vt))/he-oe)}return{dist:Ut,center:_t}}function Z(){let A=tt.focus,H,j=.96,et=b.elevation,_t=b.wallHeight;if(A?.kind==="room"){let Ut=t.rooms.find(ce=>ce.id===A.id);H=new qe(new L(Ut.x,et,Ut.z),new L(Ut.x+Ut.w,et+_t*.75,Ut.z+Ut.d)),j=.84}else if(A?.kind==="camera"){let Ut=N.get(A.id),ce=Ut.group.getWorldPosition(new L),oe=new L(0,0,1).applyQuaternion(Ut.group.quaternion);H=new qe().setFromCenterAndSize(new L(ce.x+oe.x*1.5,et+1.1,ce.z+oe.z*1.5),new L(3.8,2.6,3.8)),j=.9}else if(A?.kind==="tv"){let Ut=W.get(A.id),ce=Ut.focusPoint(new L),oe=new L(0,0,1).applyQuaternion(Ut.group.quaternion),Me=Ut.cfg.width;H=new qe().setFromCenterAndSize(new L(ce.x+oe.x*.9,ce.y-.2,ce.z+oe.z*.9),new L(Me+1.6,Me*.8+.6,Me+1.6)),j=.9}else if(A?.kind==="vacuum"){let Ut=Q.get(A.id),ce=Ut.roomOf(Ut.where)||Ut.cfg.room,oe=t.rooms.find(Me=>Me.id===ce);H=new qe(new L(oe.x,et,oe.z),new L(oe.x+oe.w,et+_t*.5,oe.z+oe.d)),j=.84}else if(A?.kind==="light"){let Ut=R.get(A.id),ce=Ut.group.getWorldPosition(new L),oe=Ut.cfg.festive?.kind==="tree",Me=oe?Math.max(1.6,Ut.cfg.festive.width+1):Math.max(2.2,(Ut.cfg.festive?.length??1)+.8),ke=new L(0,0,1).applyQuaternion(Ut.group.quaternion),fn=oe?ce.clone():ce.clone().addScaledVector(ke,.9),ee=oe?Ut.cfg.festive.height+.2:_t;H=new qe().setFromCenterAndSize(new L(fn.x,et+ee/2,fn.z),new L(Me,ee,Me)),j=.86}else if(A?.kind==="ac"){let Ut=B.get(A.id),ce=Ut.group.getWorldPosition(new L),oe=new L(0,0,1).applyQuaternion(Ut.group.quaternion);H=new qe().setFromCenterAndSize(new L(ce.x+oe.x*1.3,et+1.25,ce.z+oe.z*1.3),new L(3.6,2.6,3.6)),j=.92}else{let Ut=b.bounds;H=new qe(new L(Ut.minX-.26,et-.32,Ut.minZ-.26),new L(Ut.maxX+.26,et+_t*.92,Ut.maxZ+.26))}let{dist:Xt,center:he}=se(H,tt.goal.az,tt.goal.el,j);tt.goal.dist=Xt*tt.zoom,tt.framed.copy(he);let pe=b.bounds;tt.goal.target.copy(he).add(tt.pan),tt.goal.target.x=Ah(tt.goal.target.x,pe.minX-Rh,pe.maxX+Rh),tt.goal.target.z=Ah(tt.goal.target.z,pe.minZ-Rh,pe.maxZ+Rh),tt.pan.subVectors(tt.goal.target,he)}function P(A,H,j){let et=Ui(tt.goal.az),_t=2*j*Math.tan(Ui(d.fov/2))/bt,Xt=-H*_t/Math.max(W1,Math.sin(Ui(tt.goal.el)));return{x:Math.cos(et)*A*_t-Math.sin(et)*Xt,z:-Math.sin(et)*A*_t-Math.cos(et)*Xt}}let T=!1;function F(){let A=Math.abs(gt(tt.goal.az,S)-S)>1||Math.abs(tt.goal.el-M)>1||Math.abs(tt.zoom-1)>.01||tt.pan.lengthSq()>.01;A!==T&&(T=A,o(A))}function G(){["ac","camera","light","tv"].includes(tt.focus?.kind)||(ne.az=tt.goal.az,ne.el=tt.goal.el),tt.focus||(ne.zoom=tt.zoom,ne.pan.copy(tt.pan)),F()}function Y(A,H=!1){let j=Lt||Ht||performance.now()<Qt,et=H?1:1-Math.exp(-A*(j?28:5.5)),_t=tt.goal,Xt=Math.abs(_t.az-tt.az)+Math.abs(_t.el-tt.el)+Math.abs(_t.dist-tt.dist)*2+tt.target.distanceTo(_t.target)*4;tt.az+=(_t.az-tt.az)*et,tt.el+=(_t.el-tt.el)*et,tt.dist+=(_t.dist-tt.dist)*et,tt.target.lerp(_t.target,et),k(tt.az,tt.el),d.position.copy(tt.target).addScaledVector(Gt,-tt.dist),d.up.set(0,1,0),d.lookAt(tt.target);let he=Ui(tt.az);for(let{house:pe}of E.values())pe.view(Math.sin(he),Math.cos(he));return H&&nt(),Pt(tt.az),Xt>.002}function wt(A){let H=!1;for(let{house:j}of E.values()){let et=j.update(A);et&&(H=!0),et==="stopped"&&(v=!0)}return H&&nt(),H}let vt=[...R.values()].filter(A=>A.cfg.festive?.kind==="garland"&&A.cfg.mount&&!A.cfg.mount.interior);function nt(){for(let A of vt){let[H,j]=A.cfg.mount.out,et=E.get(A.cfg.level).house.standing(H,j);A.model.visible=et;for(let _t of A.lights)_t.visible=et}}function dt(A={}){let H=0;for(let[j,et]of R)et.apply(e.state.lights[j],{...A,delay:A.stagger?.25+H++*.06:0});for(let[j,et]of B)et.apply(e.state.acs[j],A);for(let[j,et]of N)et.apply(e.state.cameras[j],A);for(let[j,et]of Q)et.apply(ct(j),A);for(let[j,et]of W)et.apply(e.state.tvs[j],A);rt(e.state.festive),Le()}let X=e.on(A=>{if(!(A.type==="tick"||A.type==="event")){if(A.type==="camera")N.get(A.id)?.apply(e.state.cameras[A.id]);else if(A.type==="tv"){let H=W.get(A.id);H?.apply(e.state.tvs[A.id]),A.key&&H?.pulse()}else if(A.type==="vacuum"){let H=Q.get(A.id);A.locate?H?.locate():H?.apply(ct(A.id))}else A.type==="light"?R.get(A.id).apply(e.state.lights[A.id]):A.type==="ac"?B.get(A.id).apply(e.state.acs[A.id]):dt();Le()}}),yt=new Qs,ft=new Ct,at=null,Et=null;function Dt(A){let H=i.getBoundingClientRect();ft.set((A.clientX-H.left)/H.width*2-1,-((A.clientY-H.top)/H.height)*2+1),yt.setFromCamera(ft,d);let j=yt.intersectObjects(q,!1);return j.length?(j.find(_t=>_t.object.userData.kind!=="room")||j[0]).object.userData:null}function ie(A){return A?.kind==="light"?R.get(A.id):A?.kind==="ac"?B.get(A.id):A?.kind==="camera"?N.get(A.id):A?.kind==="vacuum"?Q.get(A.id):A?.kind==="tv"?W.get(A.id):null}function V(A){let H=ie(A);return H?(H.anchor(Tt).project(d),{x:(Tt.x*.5+.5)*Mt,y:(-Tt.y*.5+.5)*bt}):null}function zt(A){if(at?.kind===A?.kind&&at?.id===A?.id)return;let j=ie(at);j&&(j.hoverGoal=0),at=A&&A.kind!=="room"?A:null;let et=ie(at);et&&(et.hoverGoal=1),i.style.cursor=at?"pointer":Et?.moved?"grabbing":"grab",n(at?{...at,...V(at)}:null),Le()}let pt=new Map,Lt=null,Ht=null,At=null,jt=0,Qt=0,Ce=()=>{let[A,H=A]=pt.values();return[A,H]},Ie=()=>{let[A,H]=Ce();return Math.max(1,Math.hypot(A.x-H.x,A.y-H.y))},gn=(A,H)=>{let j=i.getBoundingClientRect();return{x:A-j.left-Mt/2,y:H-j.top-bt/2-(It-K)/2}},_n=()=>{let[A,H]=Ce();return gn((A.x+H.x)/2,(A.y+H.y)/2)},ki=A=>{let H=P(A.x,A.y,tt.goal.dist);return{x:tt.goal.target.x+H.x,z:tt.goal.target.z+H.z}};function mr(A,H){let j=P(H.x,H.y,tt.goal.dist);tt.pan.set(A.x-j.x-tt.framed.x,0,A.z-j.z-tt.framed.z),Z(),G(),Le()}function ht(A,H,j){tt.zoom=Ah(A,V1,G1),Z(),mr(H,j)}function Jt(){Lt={fingers:Math.min(2,pt.size),spread:Ie(),zoom:tt.zoom,spot:ki(_n())}}let $t=()=>ht(Lt.zoom*Lt.spread/Ie(),Lt.spot,_n());i.addEventListener("pointerdown",A=>{i.setPointerCapture(A.pointerId),pt.set(A.pointerId,{x:A.clientX,y:A.clientY});let H=A.pointerType==="mouse"&&(A.button===1||A.button===2||A.shiftKey);if(pt.size===2||H){Jt(),Et=null,zt(null),H&&(i.style.cursor="grabbing");return}pt.size>2||(Et={x:A.clientX,y:A.clientY,az:tt.goal.az,el:tt.goal.el,moved:!1})}),i.addEventListener("pointermove",A=>{if(pt.has(A.pointerId)&&pt.set(A.pointerId,{x:A.clientX,y:A.clientY}),Lt){pt.size>=Lt.fingers&&$t();return}if(Et){let H=A.clientX-Et.x,j=A.clientY-Et.y;!Et.moved&&Math.hypot(H,j)>5&&(Et.moved=!0,zt(null),i.style.cursor="grabbing"),Et.moved&&(tt.goal.az=Et.az-H*.35,tt.goal.el=Ah(Et.el+j*.3,z1,H1),Z(),G(),Le());return}zt(Dt(A))});let te=A=>{if(pt.delete(A.pointerId),Lt){pt.size?pt.size>=2&&Jt():(Lt=null,i.style.cursor="grab");return}if(!Et)return;let H=Et.moved;if(Et=null,i.style.cursor="grab",H)return;let j=Dt(A);if(!j){s(null);return}j.kind==="light"&&R.get(j.id).bump(),s(j),Le()};i.addEventListener("pointerup",te),i.addEventListener("pointercancel",A=>{pt.delete(A.pointerId),pt.size?Lt&&pt.size>=2&&Jt():(Lt=null,i.style.cursor="grab"),Et=null}),i.addEventListener("contextmenu",A=>A.preventDefault()),i.addEventListener("pointerleave",()=>{Et||zt(null)}),i.addEventListener("wheel",A=>{A.preventDefault();let H=A.ctrlKey||A.metaKey,j=A.deltaMode===1||A.deltaX===0&&A.wheelDeltaY!==0&&A.wheelDeltaY%120===0;A.timeStamp-jt>160&&(At=j?"zoom":"pan"),jt=A.timeStamp,Qt=performance.now()+200;let et=A.deltaMode===1?16:1;if(H||At==="zoom"){let Xt=gn(A.clientX,A.clientY);ht(tt.zoom*Math.exp(A.deltaY*et*(H?.0075:.0015)),ki(Xt),Xt);return}let _t=P(A.deltaX*et,A.deltaY*et,tt.goal.dist);tt.pan.x+=_t.x,tt.pan.z+=_t.z,Z(),G(),Le()},{passive:!1}),i.addEventListener("gesturestart",A=>{if(pt.size)return;A.preventDefault();let H=gn(A.clientX,A.clientY);Ht={zoom:tt.zoom,spot:ki(H),m:H}}),i.addEventListener("gesturechange",A=>{Ht&&(A.preventDefault(),ht(Ht.zoom/A.scale,Ht.spot,Ht.m))}),i.addEventListener("gestureend",()=>{Ht=null}),i.style.cursor="grab";let le=0,ge=0,en=0,Ze=0,xn=!1,dn=S;function Le(A=2){Ze=Math.max(Ze,A),ge&&(clearTimeout(ge),ge=0),xn&&!le&&(en=performance.now(),le=requestAnimationFrame(An))}function An(A){le=0;let H=Math.min(.05,(A-en)/1e3);en=A;let j=Y(H);j=wt(H)||j;for(let _t of R.values())j=_t.update(H)||j;for(let _t of B.values())j=_t.update(H)||j;for(let _t of N.values())j=_t.update(H)||j;for(let _t of Q.values())_t.group.visible&&(j=_t.update(H)||j);for(let _t of W.values())_t.group.visible&&(j=_t.update(H)&&!_t.animating||j);let et=!1;for(let _t of R.values())_t.animating&&_t.group.visible&&(et=!0);lt?.animating&&(lt.update(H),et=!0);for(let _t of Q.values())_t.animating&&_t.group.visible&&(et=!0);for(let _t of W.values())_t.animating&&_t.group.visible&&(et=!0);if(m>0||!j&&(v||Math.abs(tt.az-dn)>1)){if(m>0||v)for(let _t of I)_t.needsUpdate=!0;h.shadowMap.needsUpdate=!0,m=Math.max(0,m-1),v=!1,dn=tt.az,j=!0}(j||Ze>0||et)&&(Zt.render(H),Ze=Math.max(0,Ze-1),at&&j&&n({...at,...V(at)})),xn&&(j||Ze>0)?le=requestAnimationFrame(An):xn&&et&&(ge=setTimeout(()=>{ge=0,xn&&!le&&(le=requestAnimationFrame(An))},1e3/30-16))}function es(){let A=i.getBoundingClientRect();if(!A.width||!A.height)return;Mt=A.width,bt=A.height;let H=Math.min(window.devicePixelRatio||1,2);h.setPixelRatio(H),h.setSize(Mt,bt,!1),Zt.setPixelRatio(H),Zt.setSize(Mt,bt),d.aspect=Mt/bt,d.setViewOffset(Mt,bt,0,-(It-K)/2,Mt,bt),d.updateProjectionMatrix(),Z(),Le(3)}let ns=new rn(50,16/9,.05,40),bo=new Ca,un={w:0,h:0,hdr:null,ldr:null,pixels:null};function Gh(A,H){un.w===A&&un.h===H||(un.hdr?.dispose(),un.ldr?.dispose(),un.w=A,un.h=H,un.hdr=new Ke(A,H,{type:hn}),un.ldr=new Ke(A,H),un.pixels=new Uint8Array(A*H*4))}function Wh(A,H,j,et){let _t=N.get(A);if(!_t)return!1;Gh(j,et),_t.lens(ns),ns.aspect=j/et,ns.fov=Jm(_t.cfg.fov,j/et),ns.updateProjectionMatrix();let Xt=y.get(_t.cfg.level),he=new Map,pe=(oe,Me)=>{he.set(oe,oe.visible),oe.visible=Me};if(Xt!==b){for(let[oe,{group:Me}]of E)pe(Me,y.get(oe).elevation<=Xt.elevation);for(let oe of[...R.values(),...B.values(),...N.values(),...Q.values(),...W.values()])pe(oe.group,oe.cfg.level===Xt.id)}for(let oe of N.values())pe(oe.cone,!1);let Ut=h.getRenderTarget();h.setRenderTarget(un.hdr),h.clear(),h.render(u,ns),bo.renderToScreen=!1,bo.render(h,un.ldr,un.hdr),h.readRenderTargetPixels(un.ldr,0,0,j,et,un.pixels),h.setRenderTarget(Ut);for(let[oe,Me]of he)oe.visible=Me;let ce=j*4;for(let oe=0;oe<et;oe++)H.set(un.pixels.subarray((et-1-oe)*ce,(et-oe)*ce),oe*ce);return!0}let _o={lights:R,acs:B,cameras:N,vacuums:Q,tvs:W,renderFeed:Wh,get debug(){return null},setInsets(A,H){It=A,K=H,es()},resize:es,get level(){return b.id},setLevel(A){let H=y.get(A);!H||H===b||(b=H,kt(),tt.focus&&st(tt.focus)!==b.id&&(tt.focus=null),Pt(tt.az),Z(),G(),Le(4),r(b.id))},focus(A){let H=A&&st(A);H&&H!==b.id&&_o.setLevel(H),tt.focus=A,tt.zoom=A?1:ne.zoom,A?tt.pan.set(0,0,0):tt.pan.copy(ne.pan),tt.goal.az=gt(A?.kind==="ac"?C(B.get(A.id).cfg):A?.kind==="camera"?C(N.get(A.id).cfg):A?.kind==="light"?$(R.get(A.id)):A?.kind==="tv"?mt(W.get(A.id)):ne.az,tt.goal.az),tt.goal.el=A?.kind==="ac"?30:A?.kind==="camera"?36:A?.kind==="light"?24:A?.kind==="tv"?22:ne.el;for(let[j,et]of N)et.showCone(A?.kind==="camera"&&A.id===j);Z(),F(),Le()},resetView(){ne.az=S,ne.el=M,ne.zoom=1,ne.pan.set(0,0,0),tt.zoom=1,tt.pan.set(0,0,0);let A=tt.focus?.kind==="ac"?B.get(tt.focus.id):tt.focus?.kind==="camera"?N.get(tt.focus.id):null;tt.goal.az=gt(A?C(A.cfg):S,tt.goal.az),tt.goal.el=tt.focus?.kind==="ac"?30:tt.focus?.kind==="camera"?36:M,Z(),F(),Le()},intro(){dt({instant:!0});for(let A of R.values())A.level=0,A.write();for(let A of B.values())A.power=0;dt({stagger:!0});for(let[A,H]of N)H.apply(e.state.cameras[A],{instant:!0});Z(),tt.az=tt.goal.az-16,tt.el=tt.goal.el+9,tt.dist=tt.goal.dist*1.28,tt.target.copy(tt.goal.target),Le(4)},setRunning(A){xn=A,A?Le(4):(le&&(cancelAnimationFrame(le),le=0),ge&&(clearTimeout(ge),ge=0))},dispose(){X(),xn=!1,ge&&clearTimeout(ge),lt?.dispose(),le&&cancelAnimationFrame(le),le=0,Zt.dispose(),Rt.dispose(),un.hdr?.dispose(),un.ldr?.dispose(),bo.dispose(),h.dispose(),h.forceContextLoss()},santa(){lt?.santa(),Le()},settle(A=6){for(let H=0;H<A;H+=.05){Y(.05),wt(.05);for(let j of R.values())j.update(.05);for(let j of B.values())j.update(.05);for(let j of N.values())j.update(.05);for(let j of Q.values())j.update(.05);for(let j of W.values())j.update(.05);lt?.update(.05)}for(let H of I)H.needsUpdate=!0;h.shadowMap.needsUpdate=!0,Zt.render(0)}},C=A=>S+(X1[A.wall]??0),$=A=>A.cfg.festive?.kind!=="garland"?ne.az:Te.radToDeg(A.group.rotation.y),mt=A=>Te.radToDeg(A.group.rotation.y)+18;function st(A){return A.kind==="room"?t.rooms.find(H=>H.id===A.id)?.level:(A.kind==="ac"?B:A.kind==="camera"?N:A.kind==="vacuum"?Q:A.kind==="tv"?W:R).get(A.id)?.cfg.level}return dt({instant:!0}),es(),Y(0,!0),_o}var X1={north:-14,west:14,south:0,east:0};var Ha="#f4ead6",q1="#d3b99a",bi="#b78960",uo="#614231",jn="#343430",fo="#c59a5c",$1=Te.degToRad,zn=(...i)=>{let t=new Kt;return i.length&&t.add(...i),t},p0=i=>typeof i=="string"?ot(i):i,ue=(i,t,e,n,s,r,o,a=.012)=>ut(Ot(t,e,n,p0(i),{r:a}),s,r,o),nn=(i,t,e,n,s,r,o=t)=>ut(fe(t,o,e,p0(i),32),n,s,r),Du;function Y1(i,t,e=.009){if(!Du){let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d");r.filter="blur(10px)",r.fillStyle="#fff",r.fillRect(20,20,88,88),Du=new cn(s)}let n=new St(new Mn(i*1.43,t*1.43),new Ue({map:Du,color:2824462,transparent:!0,opacity:.42,depthWrite:!1}));return n.rotation.x=-Math.PI/2,ut(n,0,e,0)}function Z1(i,t,e,n,s,r,o,a=0){let l=ue(i,t,e,n,s,r,o,Math.min(e,n)*.46);return l.rotation.set(.17,a,-a*.46),l}function d0({width:i=2.35,color:t=Ha},e=!1){let n=e?.81:.95,s=zn(ue(uo,i-.2,.12,n-.23,0,0,0,.04),ue(t,i,.26,n,0,.08,0,.12),ue(t,i,.58,.28,0,.19,-n/2+.13,.136));for(let a of[-1,1])s.add(ue(t,.235,.45,n,a*(i/2-.117),.18,0,.115));let r=e?1:2,o=(i-.39)/r;for(let a=0;a<r;a++){let l=(a-(r-1)/2)*o;s.add(ue(t,o-.008,.22,n-.25,l,.245,.116,.104));let c=ue(t,o,.43,.245,l,.392,-n/2+.276,.118);c.rotation.x=-.19,s.add(c)}return s}var u0={sofa:d0,armchair:({color:i="#cabaa4"})=>d0({width:.94,color:i},!0),bed({width:i=1.6,color:t="#c4b098"}){let e=zn(ue(uo,i,.16,2.05,0,0,0),ue(bi,i+.14,.17,2.17,0,.12,0,.05),ue(q1,i+.15,.93,.145,0,0,-1.04,.068),ue(Ha,i,.25,2,0,.25,.029,.108),ue("#f3e5cc",i+.08,.27,1.49,0,.35,.307,.13),ue("#fff7ec",i+.07,.132,.28,0,.547,-.299,.065),ue(t,i+.12,.085,.55,0,.59,.645,.04));for(let n of[-1,1])e.add(ue(t,.065,.32,.55,n*(i/2+.033),.312,.645,.031)),e.add(Z1("#fff9ee",i*.44,.22,.435,n*i*.236,.502,-.702,n*.05));return e},nightstand:()=>zn(nn(uo,.18,.46,0,0,0),nn(bi,.231,.04,0,.46,0)),coffeeTable({width:i=.86}){return zn(nn("#987659",i*.255,.302,0,0,0,i*.295),nn("#ede1cd",i/2,.057,0,.302,0))},rug({size:[i,t]=[2,1.4],color:e="#d2c4af"}){return zn(ue(e,i,.018,t,0,0,0,.008))},desk({width:i=1.4}){return zn(ue(bi,i,.055,.68,0,.705,0),ue(bi,.34,.68,.58,-i/2+.22,.022,-.014),ue(jn,.05,.708,.58,i/2-.09,0,0),ue(jn,.38,.02,.24,-.09,.76,.11),ue("#abaaa5",.74,.425,.048,-.09,.846,-.15),ue(jn,.709,.385,.01,-.09,.87,-.123),nn(jn,.025,.125,-.09,.76,-.15),nn(jn,.11,.018,-.09,.76,-.15),nn(bi,.25,.055,-.05,.412,.65),nn(jn,.04,.42,-.05,.015,.65),nn(jn,.212,.04,-.05,.009,.65),ue(bi,.47,.37,.079,-.05,.427,.857,.038))},sideboard({width:i=1.5}){let t=zn(ue(uo,i-.11,.14,.32,0,0,0),ue(bi,i,.641,.391,0,.114,0),ue(Ha,i+.02,.04,.417,0,.755,0));for(let e=0;e<4;e++)t.add(ue("#bea080",i/4-.012,.584,.04,i*((e+.5)/4-.5),.15,.205));return t},bookshelf({width:i=1}){let t=zn(ue(bi,i,1.89,.036,0,0,-.127),ue("#c3a581",i,.715,.305,0,.06,0),ue(uo,i-.08,.06,.25,0,0,0));for(let e of[-1,1])t.add(ue(bi,.035,1.157,.305,e*(i-.035)/2,.775,0));for(let e of[.775,1.326,1.895])t.add(ue(bi,i,.038,.305,0,e,0));return t},kitchen({width:i=2.5,upper:t=!1}){let e=zn(ue(uo,i-.1,.12,.51,0,0,0),ue("#b28a63",i,.74,.61,0,.1,0),ue("#f1e9d9",i+.036,.062,.656,0,.84,0),ue(jn,.506,.018,.42,-i*.28,.904,0),ue("#d1c9bb",.48,.02,.35,i*.235,.902,0),ue("#827e75",.408,.016,.29,i*.235,.92,0),nn(jn,.018,.25,i*.235,.902,-.208),ue(jn,.038,.038,.21,i*.235,1.142,-.128));for(let n of[-1,1])e.add(nn("#5e5a54",.09,.005,-i*.28+.113*n,.922,0));for(let n=0;n<5;n++)e.add(ue("#bda489",i/5-.015,.705,.027,i*((n+.5)/5-.5),.11,.31));return t&&e.add(ue(Ha,i,.745,.32,0,1.46,-.117)),e},shower(){let i=ot("#c0e2db",{opacity:.22,rough:.1});return zn(ue("#d4cec0",.84,.05,1.1,0,0,0),ue(i,.015,1.94,1.1,-.408,.05,0),ue(i,.82,1.94,.015,0,.05,.54),ue(jn,.022,.022,1.1,-.41,1.98,0),ue(jn,.82,.022,.022,0,1.98,.54),nn(jn,.014,1.99,-.409,0,.54),nn(fo,.016,1.24,0,.83,-.43),ue(fo,.04,.035,.382,0,2.06,-.252),nn(fo,.15,.034,0,2.04,-.06))},vanity({width:i=1.14,wallMirror:t=!0}){let e=nn("#aac1c1",.397,.024,0,1.633,-.242);e.rotation.x=Math.PI/2;let n=nn(fo,.425,.026,0,1.633,-.268);return n.rotation.x=Math.PI/2,zn(ue(bi,i,.454,.485,0,.359,0),ue(Ha,i+.04,.05,.525,0,.817,0),nn("#fff9f1",.192,.099,0,.868,.042,.134),nn("#d1c8b9",.157,.01,0,.965,.042),nn(fo,.018,.252,0,.86,-.182),...t?[n,e]:[])}};function f0(i){let t=zn(ue("#795e4b",i+.54,.033,.044,0,2.492,0));for(let e of[-1,1])for(let n=0;n<6;n++)t.add(nn(n%2?"#eee1c8":"#dbccb5",.045,2.39,(i/2+.18-n*.063)*e,.1,n%2*.034,.054));return t}function J1(i){let t=i.decor.find(a=>a.nx===0&&a.nz===-1).parent,e=i.decor.find(a=>a.nx===0&&a.nz===1).parent,n=nn("#b9cfcc",.41,.018,6.95,1.646,.145),s=nn(fo,.439,.021,6.95,1.646,.119);n.rotation.x=s.rotation.x=Math.PI/2,t.add(n,s);for(let a=0;a<4;a++)e.add(ue("#ddc7a7",.607,.724,.324,3.8+a*.622,1.51,4.519));let r=i.decor.find(a=>a.nx===-1&&a.nz===0).parent;t.add(ut(f0(1.6),3.4,0,.178));let o=ut(f0(1.88),.184,0,2.4);o.rotation.y=Math.PI/2,r.add(o);for(let a of[4.76,5.63])t.add(ue("#c8aa85",.862,2.68,.044,a,0,.126,.004))}function K1(i,t){let e=zn();for(let n of i){if(!Array.isArray(n.pos))continue;let s=Object.hasOwn(u0,n.type)&&u0[n.type],[r,o]=n.pos,a=s?s(n):t([{...n,pos:[0,0],rot:0,y:0}]),l=n.type==="rug";a.traverse(d=>{d.isMesh&&(d.castShadow=!l&&!d.material.transparent,d.receiveShadow=!0)});let[c,h]=Vm(n),u=ut(zn(a),r,n.y??0,o);l||u.add(Y1(c,h,.025)),u.rotation.y=$1(n.rot??0),e.add(u)}return e}function j1(i){return{furnish:K1,finish(t){t.group.traverse(e=>{if(e.isMesh)if(Array.isArray(e.material)){let n=e.material.slice();n[2]=ot("#fff5df"),e.material=n}else e.material.color.getHexString()==="141927"?e.material=ot("#b2a495"):e.material.color.getHexString()==="9cc0ff"&&(e.material=ot("#bedadc",{emissive:"#d9e5e5",emissiveIntensity:.83,opacity:.79}))}),i&&J1(t)},lighting({sky:t,moon:e,bloom:n}){t.color.set("#fffaf4"),t.groundColor.set("#d7bca7"),t.intensity=.91,e.color.set("#e1eaff"),e.intensity=1.1,n.strength=.197},fixture(t){if(t.cfg.type!=="pendant"||t.cfg.festive||t.cfg.outlet)return;let e=t.model.children.find(n=>t.glow.includes(n.material));if(e){e.scale.set(1.66,1.12,1.66);for(let n=-4;n<=4;n++){let s=new St(new $n(.282*Math.sqrt(1-(n/5)**2),.003,5,36),ot("#bb946b"));s.rotation.x=Math.PI/2,t.model.add(ut(s,0,n*.038,0))}}}}}function m0(i,{model:t,builtin:e},n,s){return h0(i,t,n,{background:"#000000",style:j1(e),...s})}var We={maxFileBytes:2097152,maxFloors:10,maxRooms:200,maxWalls:1200,maxOpenings:500,maxFurniture:1e3,maxDeviceAnchors:1e3,maxPolygonVertices:128,maxCoordinateAbs:500,minWallHeight:1.5,maxWallHeight:10,minWallThickness:.04,maxWallThickness:1.2},Nu=["natural","architectural","night"],Uu=["living_room","dining_room","kitchen","open_kitchen","bedroom","master_bedroom","kids_room","study","bathroom","balcony","hallway","entryway","storage","laundry","utility","cloakroom","other"],Fu=["exterior","interior","load_bearing","partition","railing","open"],Ou=["door","window","opening"],ku=["single","double","sliding","balcony_sliding","pocket","french"],Bu=["standard","floor_to_ceiling","bay","casement","fixed"],zu=["archway","open_passage","pass_through"],Hu={light_oak:{id:"light_oak",name:"Light Oak",zh:"\u6D45\u6A61\u6728",category:"floor",color:"#cfb28e",roughness:.78,pattern:"planks"},oak:{id:"oak",name:"Natural Oak",zh:"\u81EA\u7136\u6A61\u6728",category:"floor",color:"#c49f76",roughness:.76,pattern:"planks"},walnut:{id:"walnut",name:"Walnut",zh:"\u80E1\u6843\u6728",category:"floor",color:"#8f6b53",roughness:.75,pattern:"planks"},pale_ash:{id:"pale_ash",name:"Pale Ash",zh:"\u6D45\u767D\u8721\u6728",category:"floor",color:"#ddd2c1",roughness:.8,pattern:"planks"},tile:{id:"tile",name:"Matte Tile",zh:"\u54D1\u5149\u74F7\u7816",category:"floor",color:"#d8d5ce",roughness:.62,pattern:"tiles"},terrazzo:{id:"terrazzo",name:"Terrazzo",zh:"\u6C34\u78E8\u77F3",category:"floor",color:"#dbd6cd",roughness:.68,pattern:"tiles"},stone:{id:"stone",name:"Warm Stone",zh:"\u6696\u7070\u77F3\u6750",category:"floor",color:"#b5b1a8",roughness:.72,pattern:"tiles"},marble:{id:"marble",name:"Soft Marble",zh:"\u6D45\u8272\u5927\u7406\u77F3",category:"floor",color:"#e9e6e0",roughness:.45,pattern:"tiles"},concrete:{id:"concrete",name:"Microcement",zh:"\u5FAE\u6C34\u6CE5",category:"floor",color:"#c7c3bc",roughness:.85,pattern:"solid"},carpet:{id:"carpet",name:"Warm Wool",zh:"\u6D45\u8272\u5730\u6BEF",category:"floor",color:"#d8d0c4",roughness:.95,pattern:"solid"},decking:{id:"decking",name:"Balcony Wood",zh:"\u9633\u53F0\u9632\u8150\u6728",category:"floor",color:"#b69574",roughness:.82,pattern:"planks"}},x0={warm_white:{id:"warm_white",name:"Warm White",zh:"\u6696\u767D\u5899\u6F06",category:"wall",color:"#f2ede4",roughness:.94},pure_white:{id:"pure_white",name:"Pure White",zh:"\u5EFA\u7B51\u7EAF\u767D",category:"wall",color:"#f6f5f2",roughness:.94},soft_greige:{id:"soft_greige",name:"Soft Greige",zh:"\u6D45\u6696\u7070",category:"wall",color:"#e3ddd3",roughness:.94},warm_plaster:{id:"warm_plaster",name:"Warm Plaster",zh:"\u827A\u672F\u7070\u6CE5",category:"wall",color:"#e8e0d4",roughness:.92},ceramic_tile:{id:"ceramic_tile",name:"Wall Tile",zh:"\u536B\u751F\u95F4\u5899\u7816",category:"wall",color:"#ebe8e2",roughness:.65},oak_slat:{id:"oak_slat",name:"Oak Slat Panel",zh:"\u6A61\u6728\u683C\u6805",category:"wall",color:"#c8ab88",roughness:.78},charcoal:{id:"charcoal",name:"Warm Charcoal",zh:"\u6DF1\u70AD\u7070\u5899",category:"wall",color:"#3b3d42",capColor:"#52555c",roughness:.9},matte_black:{id:"matte_black",name:"Matte Black",zh:"\u54D1\u5149\u9ED1\u5899",category:"wall",color:"#27292e",capColor:"#3d4047",roughness:.88}},v0={sofa:{type:"sofa",category:"living_room",name:"Sofa",zh:"\u6C99\u53D1",dimensions:{width:2.3,depth:.95,height:.82},subtypes:["standard","l_shaped","sectional","loveseat"],defaultColor:"#f0e7d8",mount:"floor"},armchair:{type:"armchair",category:"living_room",name:"Armchair",zh:"\u5355\u4EBA\u6C99\u53D1",dimensions:{width:.92,depth:.88,height:.8},subtypes:["standard","lounge"],defaultColor:"#d8cbb8",mount:"floor"},coffee_table:{type:"coffee_table",category:"living_room",name:"Coffee Table",zh:"\u8336\u51E0",dimensions:{width:1.15,depth:.65,height:.38},subtypes:["rectangular","round","oval"],defaultColor:"#c9a985",mount:"floor"},tv:{type:"tv",category:"living_room",name:"TV",zh:"\u7535\u89C6",dimensions:{width:1.45,depth:.08,height:.84},subtypes:["wall_mounted","stand"],defaultColor:"#2a2c30",mount:"wall_or_surface",defaultElevation:.55},tv_stand:{type:"tv_stand",category:"living_room",name:"TV Stand",zh:"\u7535\u89C6\u67DC",dimensions:{width:2,depth:.44,height:.48},subtypes:["standard","floating"],defaultColor:"#c4a27d",mount:"floor"},sideboard:{type:"sideboard",category:"living_room",name:"Sideboard",zh:"\u8FB9\u67DC",dimensions:{width:1.5,depth:.42,height:.78},subtypes:["standard","console"],defaultColor:"#c4a27d",mount:"floor"},rug:{type:"rug",category:"living_room",name:"Rug",zh:"\u5730\u6BEF",dimensions:{width:2.4,depth:1.7,height:.018},subtypes:["rectangular","round"],defaultColor:"#dfd6c8",mount:"floor",flat:!0},floor_lamp:{type:"floor_lamp",category:"living_room",name:"Floor Lamp",zh:"\u843D\u5730\u706F",dimensions:{width:.38,depth:.38,height:1.62},subtypes:["standard","arc"],defaultColor:"#f5efe4",mount:"floor"},bookshelf:{type:"bookshelf",category:"living_room",name:"Bookshelf",zh:"\u4E66\u67B6",dimensions:{width:1,depth:.34,height:1.9},subtypes:["standard","low"],defaultColor:"#c29f78",mount:"floor"},double_bed:{type:"double_bed",category:"bedroom",name:"Double Bed",zh:"\u53CC\u4EBA\u5E8A",dimensions:{width:1.8,depth:2.12,height:1.02},subtypes:["queen","king","platform"],defaultColor:"#d7cab9",mount:"floor"},single_bed:{type:"single_bed",category:"bedroom",name:"Single Bed",zh:"\u5355\u4EBA\u5E8A",dimensions:{width:1.2,depth:2.05,height:.96},subtypes:["standard","kids"],defaultColor:"#d5cbbd",mount:"floor"},nightstand:{type:"nightstand",category:"bedroom",name:"Nightstand",zh:"\u5E8A\u5934\u67DC",dimensions:{width:.48,depth:.42,height:.5},subtypes:["standard","round"],defaultColor:"#c3a27d",mount:"floor"},wardrobe:{type:"wardrobe",category:"bedroom",name:"Wardrobe",zh:"\u8863\u67DC",dimensions:{width:1.8,depth:.6,height:2.25},subtypes:["hinged","sliding","walk_in"],defaultColor:"#eee9e0",mount:"floor"},desk:{type:"desk",category:"bedroom",name:"Desk",zh:"\u4E66\u684C",dimensions:{width:1.4,depth:.68,height:.75},subtypes:["standard","l_shaped","vanity_desk"],defaultColor:"#c7a682",mount:"floor"},chair:{type:"chair",category:"bedroom",name:"Chair",zh:"\u6905\u5B50",dimensions:{width:.5,depth:.52,height:.84},subtypes:["desk","accent","stool"],defaultColor:"#b79776",mount:"floor"},dresser:{type:"dresser",category:"bedroom",name:"Dresser",zh:"\u6597\u67DC",dimensions:{width:1.2,depth:.46,height:.82},subtypes:["standard"],defaultColor:"#ede8df",mount:"floor"},dining_table:{type:"dining_table",category:"dining_kitchen",name:"Dining Table",zh:"\u9910\u684C",dimensions:{width:1.6,depth:.9,height:.75},subtypes:["rectangular","round"],defaultColor:"#c39f78",mount:"floor"},dining_chair:{type:"dining_chair",category:"dining_kitchen",name:"Dining Chair",zh:"\u9910\u6905",dimensions:{width:.46,depth:.48,height:.82},subtypes:["standard"],defaultColor:"#b59472",mount:"floor"},dining_set:{type:"dining_set",category:"dining_kitchen",name:"Dining Set",zh:"\u9910\u684C\u6905\u7EC4\u5408",dimensions:{width:1.6,depth:1.7,height:.82},subtypes:["4_seat","6_seat","round_4"],defaultColor:"#c39f78",mount:"floor"},kitchen_cabinet:{type:"kitchen_cabinet",category:"dining_kitchen",name:"Kitchen Cabinet",zh:"\u6A71\u67DC",dimensions:{width:2.2,depth:.62,height:.88},subtypes:["base","with_upper","tall","island"],defaultColor:"#eae5dc",mount:"floor"},fridge:{type:"fridge",category:"dining_kitchen",name:"Refrigerator",zh:"\u51B0\u7BB1",dimensions:{width:.72,depth:.7,height:1.92},subtypes:["standard","double_door","built_in"],defaultColor:"#d9d8d4",mount:"floor"},dishwasher:{type:"dishwasher",category:"dining_kitchen",name:"Dishwasher",zh:"\u6D17\u7897\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["built_in","freestanding"],defaultColor:"#dedcd6",mount:"floor"},stove:{type:"stove",category:"dining_kitchen",name:"Stove / Cooktop",zh:"\u7076\u53F0",dimensions:{width:.75,depth:.58,height:.88},subtypes:["cooktop_unit","range","induction"],defaultColor:"#2d2f33",mount:"floor"},sink:{type:"sink",category:"dining_kitchen",name:"Kitchen Sink",zh:"\u6C34\u69FD",dimensions:{width:.8,depth:.6,height:.88},subtypes:["single","double"],defaultColor:"#e6e3dc",mount:"floor"},toilet:{type:"toilet",category:"bathroom",name:"Toilet",zh:"\u9A6C\u6876",dimensions:{width:.4,depth:.66,height:.78},subtypes:["standard","wall_hung","smart"],defaultColor:"#f5f3ef",mount:"floor"},vanity:{type:"vanity",category:"bathroom",name:"Bathroom Vanity",zh:"\u6D17\u624B\u53F0",dimensions:{width:1,depth:.5,height:.85},subtypes:["single","double"],defaultColor:"#c4a27d",mount:"floor"},shower:{type:"shower",category:"bathroom",name:"Shower Enclosure",zh:"\u6DCB\u6D74\u623F",dimensions:{width:.95,depth:.95,height:2.05},subtypes:["corner","walk_in","alcove"],defaultColor:"#d8e3e1",mount:"floor"},bathtub:{type:"bathtub",category:"bathroom",name:"Bathtub",zh:"\u6D74\u7F38",dimensions:{width:1.68,depth:.78,height:.58},subtypes:["freestanding","built_in"],defaultColor:"#f6f4f0",mount:"floor"},washing_machine:{type:"washing_machine",category:"other",name:"Washing Machine",zh:"\u6D17\u8863\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load","stacked"],defaultColor:"#f1efea",mount:"floor"},dryer:{type:"dryer",category:"other",name:"Dryer",zh:"\u70D8\u5E72\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load"],defaultColor:"#eceae4",mount:"floor"},air_conditioner:{type:"air_conditioner",category:"other",name:"Air Conditioner",zh:"\u7A7A\u8C03",dimensions:{width:.92,depth:.24,height:.3},subtypes:["wall_split","floor_standing","ceiling_cassette"],defaultColor:"#f4f2ee",mount:"wall",defaultElevation:2.15},robot_vacuum:{type:"robot_vacuum",category:"other",name:"Robot Vacuum",zh:"\u626B\u5730\u673A\u5668\u4EBA",dimensions:{width:.4,depth:.44,height:.46},subtypes:["dock","compact"],defaultColor:"#eeece7",mount:"floor"},curtain:{type:"curtain",category:"other",name:"Curtain",zh:"\u7A97\u5E18",dimensions:{width:2,depth:.14,height:2.45},subtypes:["drapes","sheer","blinds"],defaultColor:"#ebe3d5",mount:"wall"},storage_cabinet:{type:"storage_cabinet",category:"other",name:"Storage Cabinet",zh:"\u50A8\u7269\u67DC",dimensions:{width:1,depth:.45,height:2.1},subtypes:["tall","shoe_cabinet","utility"],defaultColor:"#ece7de",mount:"floor"},stairs:{type:"stairs",category:"other",name:"Stairs",zh:"\u697C\u68AF",dimensions:{width:1,depth:2.8,height:2.8},subtypes:["straight","l_shaped"],defaultColor:"#d6cfc4",mount:"floor"}},g0={bed:"double_bed",coffeeTable:"coffee_table",diningSet:"dining_set",kitchen:"kitchen_cabinet",island:"kitchen_cabinet",tvStand:"tv_stand",tv_cabinet:"tv_stand",floorLamp:"floor_lamp",diningTable:"dining_table",diningChair:"dining_chair",washingMachine:"washing_machine",airConditioner:"air_conditioner",robotVacuum:"robot_vacuum",storageCabinet:"storage_cabinet",refrigerator:"fridge"};var Vu=["light","switch","climate","cover","sensor","binary_sensor","media_player","vacuum","camera","fan"];function Qi(i){return!i||typeof i!="string"?null:Object.hasOwn(v0,i)?i:Object.hasOwn(g0,i)?g0[i]:null}function Ls(i){let t=Qi(i);return t?v0[t]:null}function re(i,t=4){let e=10**t;return Math.round(i*e)/e}function _i(i,t){return Math.hypot(t[0]-i[0],t[1]-i[1])}function Fi(i,t,e=1e-4){return Math.abs(i[0]-t[0])<=e&&Math.abs(i[1]-t[1])<=e}function Gu(i){if(!Array.isArray(i)||i.length<3)return 0;let t=0;for(let e=0;e<i.length;e++){let[n,s]=i[e],[r,o]=i[(e+1)%i.length];t+=n*o-r*s}return t/2}function Ch(i){return Math.abs(Gu(i))}function Wu(i){let t=Ih(i);return t.length<3?t:Gu(t)<0?[...t].reverse():t}function Ih(i,t=1e-4){if(!Array.isArray(i))return[];let e=[];for(let n of i){if(!Array.isArray(n)||n.length!==2||!Number.isFinite(n[0])||!Number.isFinite(n[1]))continue;let s=e[e.length-1];(!s||!Fi(s,n,t))&&e.push([re(n[0]),re(n[1])])}for(;e.length>1&&Fi(e[0],e[e.length-1],t);)e.pop();return e}function Ds(i){let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let[r,o]of i)r<t&&(t=r),o<e&&(e=o),r>n&&(n=r),o>s&&(s=o);return{minX:t,minZ:e,maxX:n,maxZ:s,width:n-t,depth:s-e}}function Va(i){let t=Gu(i)*2;if(Math.abs(t)<1e-8){let s=Ds(i);return[(s.minX+s.maxX)/2,(s.minZ+s.maxZ)/2]}let e=0,n=0;for(let s=0;s<i.length;s++){let[r,o]=i[s],[a,l]=i[(s+1)%i.length],c=r*l-a*o;e+=(r+a)*c,n+=(o+l)*c}return[re(e/(3*t)),re(n/(3*t))]}function Q1(i,t,e,n,s=1e-6){let r=(u,d,f)=>(d[0]-u[0])*(f[1]-u[1])-(d[1]-u[1])*(f[0]-u[0]),o=(u,d,f)=>f[0]>=Math.min(u[0],d[0])-s&&f[0]<=Math.max(u[0],d[0])+s&&f[1]>=Math.min(u[1],d[1])-s&&f[1]<=Math.max(u[1],d[1])+s,a=r(e,n,i),l=r(e,n,t),c=r(i,t,e),h=r(i,t,n);if((a>s&&l<-s||a<-s&&l>s)&&(c>s&&h<-s||c<-s&&h>s))return!0;if(Math.abs(a)<=s&&Math.abs(l)<=s&&Math.abs(c)<=s&&Math.abs(h)<=s){let u=t[0]-i[0],d=t[1]-i[1],f=u*u+d*d;if(f<s*s)return!1;let x=((e[0]-i[0])*u+(e[1]-i[1])*d)/f,_=((n[0]-i[0])*u+(n[1]-i[1])*d)/f,p=Math.max(0,Math.min(x,_));return Math.min(1,Math.max(x,_))-p>s}return Math.abs(a)<=s&&o(e,n,i)?!Fi(i,e,s)&&!Fi(i,n,s):Math.abs(l)<=s&&o(e,n,t)?!Fi(t,e,s)&&!Fi(t,n,s):Math.abs(c)<=s&&o(i,t,e)?!Fi(e,i,s)&&!Fi(e,t,s):Math.abs(h)<=s&&o(i,t,n)?!Fi(n,i,s)&&!Fi(n,t,s):!1}function y0(i){let t=i.length;if(t<4)return!1;for(let e=0;e<t;e++){let n=i[e],s=i[(e+1)%t];for(let r=e+2;r<t;r++){if(e===0&&r===t-1)continue;let o=i[r],a=i[(r+1)%t];if(Q1(n,s,o,a))return!0}}return!1}function b0(i,t,e,n=.001){let s=Ns(i,t,e);return s.distance<=n&&s.t>=-1e-4&&s.t<=1+1e-4}function Hn(i,t,e=!0,n=.001){if(!Array.isArray(t)||t.length<3)return!1;let[s,r]=i;if(e){for(let a=0;a<t.length;a++)if(b0(i,t[a],t[(a+1)%t.length],n))return!0}let o=!1;for(let a=0,l=t.length-1;a<t.length;l=a++){let[c,h]=t[a],[u,d]=t[l];h>r!=d>r&&s<(u-c)*(r-h)/(d-h+1e-15)+c&&(o=!o)}return o}function _0(i,t,e=.01){let n=Ds(i),s=Ds(t);if(n.maxX<=s.minX+e||s.maxX<=n.minX+e||n.maxZ<=s.minZ+e||s.maxZ<=n.minZ+e)return!1;for(let a of i)if(Hn(a,t,!1)&&!po(a,t,e))return!0;for(let a of t)if(Hn(a,i,!1)&&!po(a,i,e))return!0;for(let a=0;a<i.length;a++){let l=i[a],c=i[(a+1)%i.length],h=[(l[0]+c[0])/2,(l[1]+c[1])/2];if(Hn(h,t,!1)&&!po(h,t,e))return!0;for(let u=0;u<t.length;u++){let d=t[u],f=t[(u+1)%t.length];if(tM(l,c,d,f,e))return!0}}for(let a=0;a<t.length;a++){let l=t[a],c=t[(a+1)%t.length],h=[(l[0]+c[0])/2,(l[1]+c[1])/2];if(Hn(h,i,!1)&&!po(h,i,e))return!0}let r=Va(i);if(Hn(r,t,!1)&&!po(r,t,e))return!0;let o=Va(t);return!!(Hn(o,i,!1)&&!po(o,i,e))}function po(i,t,e=.01){for(let n=0;n<t.length;n++)if(b0(i,t[n],t[(n+1)%t.length],e))return!0;return!1}function tM(i,t,e,n,s=1e-4){let r=(h,u,d)=>(u[0]-h[0])*(d[1]-h[1])-(u[1]-h[1])*(d[0]-h[0]),o=r(e,n,i),a=r(e,n,t),l=r(i,t,e),c=r(i,t,n);return(o>s&&a<-s||o<-s&&a>s)&&(l>s&&c<-s||l<-s&&c>s)}function Ns(i,t,e){let n=e[0]-t[0],s=e[1]-t[1],r=n*n+s*s;if(r<1e-12)return{point:[t[0],t[1]],t:0,rawT:0,distance:_i(i,t),along:0,length:0};let o=Math.sqrt(r),a=((i[0]-t[0])*n+(i[1]-t[1])*s)/r,l=Math.max(0,Math.min(1,a)),c=[t[0]+n*l,t[1]+s*l];return{point:c,t:l,rawT:a,distance:_i(i,c),along:l*o,length:o}}function Xu(i,t){let e=t[0]-i[0],n=t[1]-i[1],s=Math.hypot(e,n);if(s<1e-9)return null;let r=e/s,o=n/s;(r<-1e-7||Math.abs(r)<=1e-7&&o<0)&&(r=-r,o=-o);let a=-o,l=r,c=a*i[0]+l*i[1],h=r*i[0]+o*i[1],u=r*t[0]+o*t[1];return{ux:r,uz:o,nx:a,nz:l,d:c,tMin:Math.min(h,u),tMax:Math.max(h,u),angleDeg:Math.round(Math.atan2(o,r)*180/Math.PI*10)/10}}function qu(i,t){return[re(i.nx*i.d+i.ux*t),re(i.nz*i.d+i.uz*t)]}function w0(i,t,e,n=0){let s=n*Math.PI/180,r=Math.cos(s),o=Math.sin(s),a=t/2,l=e/2;return[[-a,-l],[a,-l],[a,l],[-a,l]].map(([h,u])=>[re(i[0]+h*r+u*o),re(i[1]-h*o+u*r)])}function Ph([i,t,e,n]){return[[re(i),re(t)],[re(i+e),re(t)],[re(i+e),re(t+n)],[re(i),re(t+n)]]}var M0=.2,nM=.12,iM=.1,sM=.28,rM=2.8,S0=.6,oM=.03,aM=.12;function lM(i,t,e){let n=[];function s(a){for(let c of n){let h=Math.abs(c.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h<=S0&&Math.abs(c.line.d-a.d)<=oM)return c}let l={line:a,edges:[]};return n.push(l),l}for(let a of i){let l=a.polygon;if(!Array.isArray(l)||l.length<3)continue;let c=new Set(a.openSides||[]);for(let h=0;h<l.length;h++){let u=l[h],d=l[(h+1)%l.length],f=_i(u,d);if(f<.02)continue;let x=Xu(u,d);if(!x)continue;let _=s(x),p=d[0]-u[0],w=(d[1]-u[1])/f,y=-p/f;_.edges.push({roomId:a.id,roomType:a.type||"other",edgeIndex:h,tMin:x.tMin,tMax:x.tMax,outX:w,outZ:y,open:c.has(h),wallMaterial:a.wallMaterial||"warm_white",ceilingHeight:a.ceilingHeight||t})}}let r=[],o=1;for(let a of n){let l=[];for(let u of a.edges)l.push(u.tMin,u.tMax);l.sort((u,d)=>u-d);let c=[];for(let u of l)(!c.length||u-c[c.length-1]>.015)&&c.push(u);let h=[];for(let u=0;u<c.length-1;u++){let d=c[u],f=c[u+1];if(f-d<.02)continue;let x=(d+f)/2,_=a.edges.filter(m=>m.tMin<=x+1e-4&&m.tMax>=x-1e-4);if(!_.length)continue;let p=[...new Set(_.map(m=>m.roomId))].sort(),g=p.length>1,w=_.every(m=>m.open),y=!g&&_[0].roomType==="balcony",b=g?"interior":"exterior";w?b="open":y&&(b="railing");let S={t0:d,t1:f,rooms:p,kind:b,outwardNormal:g?null:[re(_[0].outX,5),re(_[0].outZ,5)],thickness:b==="exterior"?M0:b==="railing"?.1:nM,height:b==="railing"?1.05:g?e??t:t,material:_[0].wallMaterial||"warm_white"},M=h[h.length-1];M&&Math.abs(M.t1-S.t0)<.015&&M.kind===S.kind&&M.rooms.join(",")===S.rooms.join(",")&&M.material===S.material?M.t1=S.t1:h.push(S)}for(let u of h){let d=qu(a.line,u.t0),f=qu(a.line,u.t1),_=`wall_${u.rooms.join("_")}_${o++}`;r.push({id:_,start:d,end:f,length:re(_i(d,f)),thickness:u.thickness,height:u.height,kind:u.kind,material:u.material,rooms:u.rooms,outwardNormal:u.outwardNormal,derived:!0,line:a.line,t0:u.t0,t1:u.t1})}}return r}function cM(i,t,e){let n=i.map(r=>({...r})),s=new Map(n.map(r=>[r.id,r]));for(let r of t||[]){if(!r||!Array.isArray(r.start)||!Array.isArray(r.end))continue;let o=_i(r.start,r.end);if(o<.02)continue;if(r.id&&s.has(r.id)){let c=s.get(r.id);r.thickness!=null&&(c.thickness=r.thickness),r.height!=null&&(c.height=r.height),r.kind!=null&&(c.kind=r.kind),r.material!=null&&(c.material=r.material),r.confidence!=null&&(c.confidence=r.confidence),r.estimated!=null&&(c.estimated=r.estimated),r.uncertain!=null&&(c.uncertain=r.uncertain),r.notes!=null&&(c.notes=r.notes),c.overridden=!0;continue}let a=Xu(r.start,r.end),l=!1;if(a&&r.kind!=="partition")for(let c of n){let h=Math.abs(c.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h>S0||Math.abs(c.line.d-a.d)>.05)continue;let u=Math.max(c.t0,a.tMin),f=Math.min(c.t1,a.tMax)-u;f>.15&&f>=Math.min(c.length,o)*.5&&(r.id&&!s.has(r.id)&&(s.delete(c.id),c.id=r.id,s.set(c.id,c)),r.thickness!=null&&(c.thickness=r.thickness),r.height!=null&&(c.height=r.height),r.kind!=null&&(c.kind=r.kind),r.material!=null&&(c.material=r.material),r.confidence!=null&&(c.confidence=r.confidence),r.estimated!=null&&(c.estimated=r.estimated),r.uncertain!=null&&(c.uncertain=r.uncertain),r.notes!=null&&(c.notes=r.notes),c.overridden=!0,l=!0)}if(!l){let c=r.id||`wall_custom_${n.length+1}`,h=r.kind||"partition",u={id:c,start:[re(r.start[0]),re(r.start[1])],end:[re(r.end[0]),re(r.end[1])],length:re(o),thickness:r.thickness??(h==="exterior"?M0:h==="load_bearing"?.24:iM),height:r.height??(h==="railing"?1.05:e),kind:h,material:r.material||"warm_white",rooms:Array.isArray(r.rooms)?[...r.rooms]:[],outwardNormal:null,derived:!1,line:a,t0:a?.tMin??0,t1:a?.tMax??o,...r.confidence!=null?{confidence:r.confidence}:{},...r.estimated!=null?{estimated:r.estimated}:{},...r.uncertain!=null?{uncertain:r.uncertain}:{},...r.notes!=null?{notes:r.notes}:{}};n.push(u),s.set(c,u)}}return n}function hM(i,t,e){let n=new Map(t.map(r=>[r.id,r])),s=[];for(let r=0;r<(i||[]).length;r++){let o=i[r];if(!o)continue;let a=o.kind||(o.type==="window"?"window":o.type==="open"?"opening":"door"),l=a==="window"?o.subtype==="floor_to_ceiling"?.1:o.subtype==="bay"?.5:.85:0,c=a==="window"?o.subtype==="floor_to_ceiling"?Math.min(2.45,e-.15):1.45:a==="door"?o.subtype==="balcony_sliding"?Math.min(2.35,e-.15):2.1:Math.min(2.35,e-.1),h=o.sillHeight??o.sill??l,u=o.height??(o.head!=null?Math.max(.3,o.head-h):c),d=o.wallId?n.get(o.wallId):null,f=o.offset,x=o.width,_=o.from,p=o.to;if(Array.isArray(_)&&Array.isArray(p)){let g=_i(_,p),w=[(_[0]+p[0])/2,(_[1]+p[1])/2];if(!d){let y=null,b=1/0;for(let S of t){let M=Ns(_,S.start,S.end),m=Ns(p,S.start,S.end),v=Ns(w,S.start,S.end),E=Math.max(M.distance,m.distance,v.distance),R=Math.abs(m.along-M.along);E<=aM&&R>=g*.5&&E<b&&(b=E,y=S)}d=y}if(d){let y=Ns(_,d.start,d.end),b=Ns(p,d.start,d.end),S=Math.min(y.along,b.along),M=Math.max(y.along,b.along);f=re(S),x=re(Math.max(.05,M-S)),_=[re(d.start[0]+(d.end[0]-d.start[0])/d.length*S),re(d.start[1]+(d.end[1]-d.start[1])/d.length*S)],p=[re(d.start[0]+(d.end[0]-d.start[0])/d.length*M),re(d.start[1]+(d.end[1]-d.start[1])/d.length*M)]}}else if(d&&Number.isFinite(f)&&Number.isFinite(x)&&d.length>1e-4){let g=Math.max(0,Math.min(d.length,f)),w=Math.max(g,Math.min(d.length,f+x)),y=(d.end[0]-d.start[0])/d.length,b=(d.end[1]-d.start[1])/d.length;_=[re(d.start[0]+y*g),re(d.start[1]+b*g)],p=[re(d.start[0]+y*w),re(d.start[1]+b*w)]}s.push({...o,id:o.id||`${a}_${r+1}`,kind:a,subtype:o.subtype||(a==="door"?"single":a==="window"?"standard":"open_passage"),wallId:d?d.id:o.wallId||null,offset:Number.isFinite(f)?re(f):null,width:Number.isFinite(x)?re(x):Array.isArray(_)&&Array.isArray(p)?re(_i(_,p)):.9,from:Array.isArray(_)?[re(_[0]),re(_[1])]:null,to:Array.isArray(p)?[re(p[0]),re(p[1])]:null,sillHeight:re(h),height:re(u),hostAttached:!!d})}return s}function Us(i){if(!i||typeof i!="object"||Array.isArray(i))throw new Error("Floor plan must be a JSON object");let t=0,e=(i.floors||[]).map((r,o)=>{let a=Number.isFinite(r.height)&&r.height>0?r.height:rM,l=Number.isFinite(r.slabThickness)&&r.slabThickness>0?r.slabThickness:sM,c=Number.isFinite(r.elevation)?r.elevation:t;t=c+a+l;let h=(r.rooms||[]).map(y=>{let b=Array.isArray(y.polygon)?y.polygon:Array.isArray(y.rect)?Ph(y.rect):[],S=Wu(b),M=S.length>=3?Ds(S):{minX:0,minZ:0,maxX:0,maxZ:0,width:0,depth:0},m=re(Ch(S),2),v=S.length>=3?Va(S):[0,0];return{...y,id:y.id,name:y.name||y.id,type:y.type||"other",polygon:S,floorMaterial:y.floorMaterial||"light_oak",wallMaterial:y.wallMaterial||"warm_white",ceilingHeight:y.ceilingHeight??a,bounds:M,area:m,centroid:v}}),u=lM(h,a,r.interiorWallHeight),d=cM(u,r.walls,a),f=hM(r.openings,d,a),x=(r.furniture||[]).map((y,b)=>{let S=Qi(y.type)||y.type,M=Ls(S),m={width:y.dimensions?.width??M?.dimensions.width??.8,depth:y.dimensions?.depth??M?.dimensions.depth??.6,height:y.dimensions?.height??M?.dimensions.height??.75},v=y.roomId||null;if(!v&&Array.isArray(y.position)){let E=h.find(R=>Hn(y.position,R.polygon,!0,.02));E&&(v=E.id)}return{...y,id:y.id||`furn_${b+1}`,type:S,subtype:y.subtype||M?.subtypes?.[0]||"standard",name:y.name||M?.name||S,roomId:v,position:Array.isArray(y.position)?[re(y.position[0]),re(y.position[1])]:[0,0],elevation:y.elevation??M?.defaultElevation??0,rotation:Number.isFinite(y.rotation)?y.rotation:0,dimensions:m,color:y.color||M?.defaultColor||"#d6cab8"}}),_=(r.deviceAnchors||[]).map((y,b)=>({...y,id:y.id||`anchor_${b+1}`,name:y.name||y.id||`Device ${b+1}`,kind:y.kind||"light",subtype:y.subtype||(y.kind==="light"?"ceiling":"standard"),position:Array.isArray(y.position)?[re(y.position[0]),re(y.position[1])]:[0,0],elevation:y.elevation??(y.kind==="light"?Math.max(1.8,a-.15):1.2),rotation:Number.isFinite(y.rotation)?y.rotation:0,capabilities:Array.isArray(y.capabilities)?[...y.capabilities]:[]})),p=[...h.flatMap(y=>y.polygon),...d.flatMap(y=>[y.start,y.end])],g=p.length?Ds(p):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5},w=re(h.reduce((y,b)=>y+b.area,0),2);return{...r,id:r.id||`floor_${o+1}`,name:r.name||`Floor ${o+1}`,levelIndex:r.levelIndex??o,elevation:re(c),height:re(a),interiorWallHeight:r.interiorWallHeight??null,slabThickness:re(l),rooms:h,walls:d,openings:f,furniture:x,deviceAnchors:_,bounds:g,totalArea:w}}),n=e.flatMap(r=>[[r.bounds.minX,r.bounds.minZ],[r.bounds.maxX,r.bounds.maxZ]]),s=n.length?Ds(n):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5};return{schemaVersion:i.schemaVersion||"1.0",id:i.id||"home",name:i.name||"Home",units:i.units||"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:i.coordinateSystem?.northAngle??0,...i.coordinateSystem||{}},theme:i.theme||"natural",camera:{azimuth:i.camera?.azimuth??32,elevation:i.camera?.elevation??48,zoom:i.camera?.zoom??1,mode:i.camera?.mode??"isometric",...i.camera?.target?{target:i.camera.target}:{}},materials:Array.isArray(i.materials)?[...i.materials]:[],floors:e,metadata:{revision:0,scaleCalibrated:!1,estimatedDimensions:!1,uncertainItems:[],assumptions:[],...i.metadata||{}},bounds:s,totalArea:re(e.reduce((r,o)=>r+o.totalArea,0),2)}}function E0(i){return!!(i&&typeof i=="object"&&i.schemaVersion==="1.0"&&Array.isArray(i.floors))}var T0=/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/,dM=/^#[0-9a-fA-F]{6}$/;function A0(i,t,e,n,s,r=null){return{severity:i,code:t,path:e,...r?{objectId:r}:{},message:n,suggestion:s}}function hr(i){return Array.isArray(i)&&i.length===2&&Number.isFinite(i[0])&&Number.isFinite(i[1])&&Math.abs(i[0])<=We.maxCoordinateAbs&&Math.abs(i[1])<=We.maxCoordinateAbs}function Ga(i){let t=[],e=(d,f,x,_,p)=>t.push(A0("error",d,f,x,_,p)),n=(d,f,x,_,p)=>t.push(A0("warning",d,f,x,_,p));if(!i||typeof i!="object"||Array.isArray(i))return e("INVALID_ROOT","$","Floor plan must be a JSON object.",'Provide a valid JSON object matching schemaVersion "1.0".'),Lh(t,null);if(i.schemaVersion!=="1.0"&&e("INVALID_SCHEMA_VERSION","$.schemaVersion",`Expected schemaVersion "${"1.0"}", got ${JSON.stringify(i.schemaVersion)}.`,`Set "schemaVersion": "${"1.0"}".`),(typeof i.id!="string"||!T0.test(i.id))&&e("INVALID_ID","$.id",`Invalid home id "${i.id}".`,"Use 1\u201364 alphanumeric, underscore, dot, or hyphen characters starting with a letter or digit."),i.units!=="m"&&e("INVALID_UNITS","$.units",`Units must be "m" (meters), got ${JSON.stringify(i.units)}.`,'Convert all dimensions and coordinates to meters and set "units": "m".'),i.theme!=null&&!Nu.includes(i.theme)&&e("INVALID_THEME","$.theme",`Unknown theme "${i.theme}".`,`Use one of: ${Nu.join(", ")}.`),!Array.isArray(i.floors)||i.floors.length===0)return e("MISSING_FLOORS","$.floors",'Plan must include at least one floor in "floors".',"Add at least one floor with id, name, height, and rooms."),Lh(t,null);i.floors.length>We.maxFloors&&e("LIMIT_EXCEEDED","$.floors",`Too many floors (${i.floors.length} > ${We.maxFloors}).`,`Keep floor count <= ${We.maxFloors}.`);let s=new Map,r=(d,f,x)=>typeof d!="string"||!T0.test(d)?(e("INVALID_ID",f,`${x} has invalid id ${JSON.stringify(d)}.`,"Provide a valid unique ID matching ^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$."),!1):s.has(d)?(e("DUPLICATE_ID",f,`Duplicate id "${d}" (already used at ${s.get(d)}).`,"Rename one of the objects so every ID is unique across the plan.",d),!1):(s.set(d,f),!0),o=0,a=0,l=0,c=0,h=0;for(let d=0;d<i.floors.length;d++){let f=i.floors[d],x=`$.floors[${d}]`;if(!f||typeof f!="object"){e("INVALID_FLOOR",x,"Floor entry must be an object.","Provide an object with id, name, height, and rooms.");continue}r(f.id,`${x}.id`,"Floor"),(typeof f.name!="string"||!f.name.trim())&&e("MISSING_NAME",`${x}.name`,`Floor "${f.id}" is missing a name.`,'Enter a floor name, such as "Ground floor".',f.id),(!Number.isFinite(f.height)||f.height<We.minWallHeight||f.height>We.maxWallHeight)&&e("INVALID_FLOOR_HEIGHT",`${x}.height`,`Floor "${f.id}" height (${f.height}m) is outside valid range [${We.minWallHeight}, ${We.maxWallHeight}]m.`,"Set a realistic ceiling height in meters (typically 2.6\u20133.2m).",f.id);let _=Array.isArray(f.rooms)?f.rooms:[],p=Array.isArray(f.walls)?f.walls:[],g=Array.isArray(f.openings)?f.openings:[],w=Array.isArray(f.furniture)?f.furniture:[],y=Array.isArray(f.deviceAnchors)?f.deviceAnchors:[];o+=_.length,a+=p.length,l+=g.length,c+=w.length,h+=y.length,_.length===0&&n("EMPTY_FLOOR",`${x}.rooms`,`Floor "${f.id}" has no rooms yet.`,"Add at least one room polygon to this floor.",f.id);let b=new Set,S=[];for(let M=0;M<_.length;M++){let m=_[M],v=`${x}.rooms[${M}]`;if(!m||typeof m!="object"){e("INVALID_ROOM",v,"Room entry must be an object.","Provide a room with id, name, and polygon.");continue}if(r(m.id,`${v}.id`,"Room")&&b.add(m.id),(typeof m.name!="string"||!m.name.trim())&&e("MISSING_NAME",`${v}.name`,`Room "${m.id}" is missing a name.`,'Enter a room name, such as "Living room".',m.id),m.type!=null&&!Uu.includes(m.type)&&n("UNKNOWN_ROOM_TYPE",`${v}.type`,`Room "${m.id}" has unrecognized type "${m.type}".`,`Use one of: ${Uu.join(", ")}.`,m.id),!Array.isArray(m.polygon)||m.polygon.length<3){e("INVALID_POLYGON",`${v}.polygon`,`Room "${m.id}" must have a polygon with at least 3 [x, z] points.`,"Provide polygon: [[x1,z1],[x2,z2],[x3,z3],...].",m.id);continue}if(m.polygon.length>We.maxPolygonVertices){e("LIMIT_EXCEEDED",`${v}.polygon`,`Room "${m.id}" polygon has ${m.polygon.length} vertices (max ${We.maxPolygonVertices}).`,"Simplify the room polygon.",m.id);continue}let E=m.polygon.findIndex(D=>!hr(D));if(E!==-1){e("INVALID_COORDINATE",`${v}.polygon[${E}]`,`Room "${m.id}" has invalid or out-of-range coordinate at vertex ${E}.`,`Use finite [x, z] meters within \xB1${We.maxCoordinateAbs}m.`,m.id);continue}let R=Ih(m.polygon);if(R.length<3){e("DEGENERATE_POLYGON",`${v}.polygon`,`Room "${m.id}" has fewer than 3 distinct vertices.`,"Remove duplicate points and specify a valid closed polygon.",m.id);continue}if(R.length<m.polygon.length&&n("DUPLICATE_VERTICES",`${v}.polygon`,`Room "${m.id}" contains consecutive duplicate vertices.`,"Run repair_plan or remove repeated vertices.",m.id),y0(R)){e("SELF_INTERSECTING_POLYGON",`${v}.polygon`,`Room "${m.id}" polygon is self-intersecting.`,"Order vertices cleanly around the room perimeter without crossing edges.",m.id);continue}let I=Ch(R);if(I<.25){e("DEGENERATE_AREA",`${v}.polygon`,`Room "${m.id}" area is too small (${re(I,3)} m\xB2).`,"Verify coordinates are in meters (not millimeters or centimeters) and check polygon vertices.",m.id);continue}I>400&&n("UNUSUAL_ROOM_SIZE",`${v}.polygon`,`Room "${m.id}" area is unusually large (${re(I,1)} m\xB2).`,"Double-check units are in meters rather than millimeters or centimeters.",m.id),S.push({room:m,poly:R,path:v})}for(let M=0;M<S.length;M++)for(let m=M+1;m<S.length;m++)_0(S[M].poly,S[m].poly,.02)&&e("OVERLAPPING_ROOMS",S[m].path,`Rooms "${S[M].room.id}" and "${S[m].room.id}" overlap in floor area.`,"Adjust room polygons so adjacent rooms share boundary edges without overlapping interiors.",S[m].room.id);for(let M=0;M<p.length;M++){let m=p[M],v=`${x}.walls[${M}]`;if(!m||typeof m!="object"){e("INVALID_WALL",v,"Wall entry must be an object.","Provide id, start, and end.");continue}if(r(m.id,`${v}.id`,"Wall"),!hr(m.start)||!hr(m.end)){e("INVALID_COORDINATE",v,`Wall "${m.id}" requires valid [x, z] start and end points.`,"Provide numeric [x, z] coordinates in meters.",m.id);continue}let E=_i(m.start,m.end);E<.05&&e("DEGENERATE_WALL",v,`Wall "${m.id}" is too short (${re(E,3)}m).`,"Remove zero-length wall or verify start/end coordinates.",m.id),m.thickness!=null&&(!Number.isFinite(m.thickness)||m.thickness<We.minWallThickness||m.thickness>We.maxWallThickness)&&e("INVALID_WALL_THICKNESS",`${v}.thickness`,`Wall "${m.id}" thickness ${m.thickness}m is outside [${We.minWallThickness}, ${We.maxWallThickness}]m.`,"Use typical thickness 0.10\u20130.24m.",m.id),m.kind!=null&&!Fu.includes(m.kind)&&e("INVALID_WALL_KIND",`${v}.kind`,`Wall "${m.id}" has unknown kind "${m.kind}".`,`Use one of: ${Fu.join(", ")}.`,m.id)}for(let M=0;M<g.length;M++){let m=g[M],v=`${x}.openings[${M}]`;if(!m||typeof m!="object"){e("INVALID_OPENING",v,"Opening entry must be an object.","Provide id, kind, and either (wallId, offset, width) or (from, to).");continue}r(m.id,`${v}.id`,"Opening"),Ou.includes(m.kind)||e("INVALID_OPENING_KIND",`${v}.kind`,`Opening "${m.id}" has invalid kind "${m.kind}".`,`Use one of: ${Ou.join(", ")}.`,m.id),m.kind==="door"&&m.subtype&&!ku.includes(m.subtype)&&n("UNKNOWN_SUBTYPE",`${v}.subtype`,`Door "${m.id}" has unknown subtype "${m.subtype}".`,`Use one of: ${ku.join(", ")}.`,m.id),m.kind==="window"&&m.subtype&&!Bu.includes(m.subtype)&&n("UNKNOWN_SUBTYPE",`${v}.subtype`,`Window "${m.id}" has unknown subtype "${m.subtype}".`,`Use one of: ${Bu.join(", ")}.`,m.id),m.kind==="opening"&&m.subtype&&!zu.includes(m.subtype)&&n("UNKNOWN_SUBTYPE",`${v}.subtype`,`Opening "${m.id}" has unknown subtype "${m.subtype}".`,`Use one of: ${zu.join(", ")}.`,m.id);let E=typeof m.wallId=="string"&&Number.isFinite(m.offset)&&Number.isFinite(m.width),R=hr(m.from)&&hr(m.to);!E&&!R&&e("OPENING_LOCATION_MISSING",v,`Opening "${m.id}" must specify either (wallId, offset, width) or (from, to).`,'Provide "from": [x1,z1] and "to": [x2,z2] along a wall, or wallId + offset + width.',m.id)}for(let M=0;M<w.length;M++){let m=w[M],v=`${x}.furniture[${M}]`;if(!m||typeof m!="object"){e("INVALID_FURNITURE",v,"Furniture entry must be an object.","Provide id, type, and position.");continue}if(r(m.id,`${v}.id`,"Furniture"),Qi(m.type)||n("UNKNOWN_FURNITURE_TYPE",`${v}.type`,`Furniture "${m.id}" uses non-catalog type "${m.type}".`,"Call get_furniture_catalog to see supported parametric furniture types.",m.id),hr(m.position)||e("INVALID_COORDINATE",`${v}.position`,`Furniture "${m.id}" needs valid [x, z] position.`,"Provide [x, z] coordinates in meters inside its room.",m.id),m.roomId&&!b.has(m.roomId)&&e("UNKNOWN_ROOM_REF",`${v}.roomId`,`Furniture "${m.id}" references unknown room "${m.roomId}" on floor "${f.id}".`,`Use an existing room ID on floor "${f.id}" or omit roomId for automatic detection.`,m.id),m.color&&!dM.test(m.color)&&e("INVALID_COLOR",`${v}.color`,`Furniture "${m.id}" color "${m.color}" must be a 6-digit hex color.`,'Use "#rrggbb" format (e.g. "#efe6d5").',m.id),m.dimensions)for(let E of["width","depth","height"]){let R=m.dimensions[E];R!=null&&(!Number.isFinite(R)||R<=0||R>20)&&e("INVALID_DIMENSIONS",`${v}.dimensions.${E}`,`Furniture "${m.id}" ${E} (${R}m) is invalid.`,"Specify positive dimensions in meters.",m.id)}}for(let M=0;M<y.length;M++){let m=y[M],v=`${x}.deviceAnchors[${M}]`;if(!m||typeof m!="object"){e("INVALID_ANCHOR",v,"Device anchor must be an object.","Provide id, name, kind, roomId, position.");continue}r(m.id,`${v}.id`,"DeviceAnchor"),Vu.includes(m.kind)||e("INVALID_ANCHOR_KIND",`${v}.kind`,`DeviceAnchor "${m.id}" has invalid kind "${m.kind}".`,`Use one of: ${Vu.join(", ")}.`,m.id),b.has(m.roomId)||e("UNKNOWN_ROOM_REF",`${v}.roomId`,`DeviceAnchor "${m.id}" references unknown room "${m.roomId}".`,"Set roomId to a valid room on this floor.",m.id),hr(m.position)||e("INVALID_COORDINATE",`${v}.position`,`DeviceAnchor "${m.id}" needs valid [x, z] position.`,"Provide [x, z] meters.",m.id)}}o>We.maxRooms&&e("LIMIT_EXCEEDED","$.floors",`Total rooms (${o}) exceeds limit ${We.maxRooms}.`,"Reduce room count."),a>We.maxWalls&&e("LIMIT_EXCEEDED","$.floors",`Total explicit walls (${a}) exceeds limit ${We.maxWalls}.`,"Reduce explicit wall count."),l>We.maxOpenings&&e("LIMIT_EXCEEDED","$.floors",`Total openings (${l}) exceeds limit ${We.maxOpenings}.`,"Reduce opening count."),c>We.maxFurniture&&e("LIMIT_EXCEEDED","$.floors",`Total furniture (${c}) exceeds limit ${We.maxFurniture}.`,"Reduce furniture count."),h>We.maxDeviceAnchors&&e("LIMIT_EXCEEDED","$.floors",`Total device anchors (${h}) exceeds limit ${We.maxDeviceAnchors}.`,"Reduce anchor count.");let u=null;try{u=Us(i)}catch(d){return e("NORMALIZATION_FAILED","$",`Could not build geometric model: ${d.message}`,"Fix structural errors above first."),Lh(t,null)}for(let d=0;d<u.floors.length;d++){let f=u.floors[d],x=`$.floors[${d}]`,_=new Map(f.walls.map(w=>[w.id,w])),p=new Map(f.rooms.map(w=>[w.id,w])),g=new Map;for(let w=0;w<f.openings.length;w++){let y=f.openings[w],b=`${x}.openings[${w}]`;if(!y.hostAttached||!y.wallId||!_.has(y.wallId)){e("OPENING_ORPHANED",b,`Opening "${y.id}" does not lie on any wall on floor "${f.id}".`,'Move opening "from"/"to" coordinates onto an existing room boundary or wall, or run repair_plan to snap it.',y.id);continue}let S=_.get(y.wallId);y.width<.3&&e("OPENING_TOO_NARROW",b,`Opening "${y.id}" width (${y.width}m) is smaller than 0.3m.`,"Increase width to realistic dimensions (doors ~0.8\u20131.8m, windows ~0.6\u20133.0m).",y.id),(y.offset<-.02||y.offset+y.width>S.length+.02)&&e("OPENING_OUT_OF_WALL",b,`Opening "${y.id}" ([${y.offset}, ${re(y.offset+y.width)}]m) extends past host wall "${S.id}" (length ${S.length}m).`,`Adjust offset and width so 0 <= offset and offset + width <= ${S.length}.`,y.id);let M=y.sillHeight+y.height;M>S.height+.05&&e("OPENING_EXCEEDS_WALL_HEIGHT",b,`Opening "${y.id}" top (${re(M)}m = sill ${y.sillHeight}m + height ${y.height}m) exceeds wall height (${S.height}m).`,`Reduce opening height or sillHeight so sillHeight + height <= ${S.height}m.`,y.id),g.has(S.id)||g.set(S.id,[]),g.get(S.id).push({o:y,oPath:b})}for(let[w,y]of g){y.sort((b,S)=>b.o.offset-S.o.offset);for(let b=0;b<y.length-1;b++){let S=y[b],M=y[b+1];S.o.offset+S.o.width>M.o.offset+.02&&e("OVERLAPPING_OPENINGS",M.oPath,`Openings "${S.o.id}" and "${M.o.id}" overlap on wall "${w}".`,"Separate their positions or adjust their widths so they do not intersect.",M.o.id)}}for(let w=0;w<f.furniture.length;w++){let y=f.furniture[w],b=`${x}.furniture[${w}]`,S=Ls(y.type),M=y.roomId?p.get(y.roomId):f.rooms.find(R=>Hn(y.position,R.polygon,!0,.05));if(!M){e("FURNITURE_OUT_OF_BOUNDS",b,`Furniture "${y.id}" at [${y.position[0]}, ${y.position[1]}] is outside all rooms on floor "${f.id}".`,"Move the furniture inside its target room polygon or run repair_plan.",y.id);continue}let m=S?.mount==="wall"||S?.mount==="wall_or_surface"?.16:.08;if(!Hn(y.position,M.polygon,!0,m)){e("FURNITURE_OUTSIDE_ASSIGNED_ROOM",b,`Furniture "${y.id}" center [${y.position[0]}, ${y.position[1]}] lies outside assigned room "${M.id}".`,`Move "${y.id}" inside room "${M.id}" or update its roomId.`,y.id);continue}let E=w0(y.position,y.dimensions.width,y.dimensions.depth,y.rotation).filter(R=>!Hn(R,M.polygon,!0,.12)).length;E>0&&n("FURNITURE_PROTRUDES_WALL",b,`Furniture "${y.id}" (${y.dimensions.width}\xD7${y.dimensions.depth}m) extends slightly beyond room "${M.id}" boundary (${E}/4 corners).`,`Nudge "${y.id}" inward from the wall or reduce its dimensions.`,y.id)}for(let w=0;w<f.deviceAnchors.length;w++){let y=f.deviceAnchors[w],b=p.get(y.roomId);b&&!Hn(y.position,b.polygon,!0,.15)&&n("ANCHOR_OUTSIDE_ROOM",`${x}.deviceAnchors[${w}]`,`DeviceAnchor "${y.id}" at [${y.position[0]}, ${y.position[1]}] is outside room "${b.id}".`,`Move anchor inside room "${b.id}" or update roomId.`,y.id)}}return Lh(t,u)}function Lh(i,t){let e=i.filter(s=>s.severity==="error"),n=i.filter(s=>s.severity==="warning");return{valid:e.length===0,errorCount:e.length,warningCount:n.length,errors:e,warnings:n,issues:i,stats:t?{floors:t.floors.length,rooms:t.floors.reduce((s,r)=>s+r.rooms.length,0),walls:t.floors.reduce((s,r)=>s+r.walls.length,0),sharedWalls:t.floors.reduce((s,r)=>s+r.walls.filter(o=>o.rooms.length>1).length,0),openings:t.floors.reduce((s,r)=>s+r.openings.length,0),furniture:t.floors.reduce((s,r)=>s+r.furniture.length,0),deviceAnchors:t.floors.reduce((s,r)=>s+r.deviceAnchors.length,0),totalAreaM2:t.totalArea}:null,normalized:t}}var uM=new Set(["__proto__","constructor","prototype"]);function mo(i,t=0){if(t>24)throw new Error("Input nesting depth exceeds maximum allowed limit (24).");if(i===null||typeof i!="object")return i;if(Array.isArray(i))return i.map(n=>mo(n,t+1));let e={};for(let[n,s]of Object.entries(i))uM.has(n)||n==="link"||n==="tuya"||n==="stream"||n==="bindings"||(e[n]=mo(s,t+1));return e}function Dh(i){let t=Ga(mo(i));if(!t.valid)throw Error("Invalid v1 floor plan: "+t.errors.map(o=>o.message).join("; "));let e=t.normalized,n=e.floors.map(o=>({id:o.id,name:o.name,wallHeight:o.height,elevation:o.elevation,bounds:o.bounds})),s=e.floors.flatMap(o=>o.rooms.map(a=>({id:a.id,name:a.name,level:o.id,x:a.bounds.minX,z:a.bounds.minZ,w:a.bounds.width,d:a.bounds.depth,floor:a.floorMaterial}))),r=e.floors.flatMap(o=>(o.deviceAnchors||[]).filter(a=>a.kind==="light").map(a=>({id:a.id,name:a.name||a.id,room:a.roomId,type:a.subtype||"ceiling",pos:a.position,y:a.elevation,rot:a.rotation??0,level:o.id,outlet:!1,capabilities:[...new Set([...a.capabilities||[],"brightness"])]})));return{name:e.name,levels:n,rooms:s,lights:r,furniture:e.floors.flatMap(o=>o.furniture),bounds:e.bounds,v1:e}}function Nh({model:i,demo:t=!1,initialBrightness:e}){let n=new Set,s=Object.create(null);for(let o of i.lights){let a=t?e?.get(o.id):void 0;s[o.id]={available:t,on:a!==void 0,dimmable:t,color:o.color??null,brightness:a??.8,temp:3e3}}function r(o,a){if(s[o]){Object.assign(s[o],a);for(let l of n)l({type:"light",id:o})}}return{state:{lights:s,festive:!1},on(o){return n.add(o),()=>n.delete(o)},update:r,simulate(o,a){!t||!s[o]||a!==void 0&&(!Number.isInteger(a)||a<1||a>100)||r(o,a===void 0?{on:!s[o].on}:{on:!0,brightness:a/100})}}}function dr({model:i,links:t,demo:e},n,s){let r=new Set;return i.lights.filter(o=>{if(n&&o.level&&o.level!==n||s&&o.room!==s)return!1;if(e)return!0;let a=t.get(o.id);return!a||r.has(a)?!1:(r.add(a),!0)})}var $u=(i,t)=>i.available&&t.available&&i.on===t.on&&i.dimmable===t.dimmable&&(!i.on||i.brightness===t.brightness&&i.brightnessKnown===t.brightnessKnown),Yu=i=>Math.max(1,Math.round(i.brightness*100));function fM(i,t,e){if(t==="level")return!i.on||!i.dimmable||i.brightnessKnown!==!1&&Yu(i)===e?void 0:{on:!0,brightness:e/100};let n=t==="on";if(i.on!==n)return{on:n}}function pM({on:i,dimmable:t,brightness:e,brightnessKnown:n}){return i&&t&&n!==!1&&e>0?{on:i,brightness:e}:{on:i}}function R0({model:i,demo:t,links:e,pending:n,control:s,disposed:r,read:o,write:a,onChange:l}){let c=new Map,h=new Map,u=new Map,d=new Map((i.rooms||[]).map(M=>[M.id,new Map]));for(let M of i.lights){let m=t?M.id:e.get(M.id);if(!m)continue;h.set(M.id,M),c.has(m)||c.set(m,M);let v=d.get(M.room);v&&!v.has(m)&&v.set(m,M),u.has(m)||u.set(m,new Set),u.get(m).add(M.room)}function f(M,m,v){return[...u.get(M)].filter(E=>E!==m).map(E=>v.get(E)||E)}function x(){return new Map((i.rooms||[]).map(M=>[M.id,M.name]))}let _=!1,p,g=new Map;function w(){p=void 0,g.clear()}function y(M,m){let v=g.get(M);if(!v||v.stale)return;let{action:E,after:R}=v;R?$u(R,m)||(v.stale=!0):!m.available||Date.now()>v.deadline?v.stale=!0:E.on===m.on&&(E.brightness===void 0||m.brightnessKnown!==!1&&Yu(m)===Yu(E))&&(v.after={...m})}function b(M,m=!1){let v=m||r()||_||n.size>0,E=new Map(i.lights.map(D=>[D.id,D])),R=x(),I=D=>Array.from(D,([O,U])=>({...s(E.get(U.id)||U,v),roomId:U.room,sharedRooms:f(O,U.room,R)}));return{lights:I(c),rooms:(i.rooms||[]).filter(D=>!M||D.level===M).map(D=>({id:D.id,name:D.name||D.id,lights:I(d.get(D.id)||[])})),canUndo:!v&&[...g.values()].some(D=>D.after&&!D.stale),busy:v}}async function S(M={}){let{action:m,roomId:v,id:E,percent:R,confirmed:I}=M,D={changed:0,failed:0,skipped:0,sharedRooms:[]};if(r()||_||n.size||!["on","off","level","undo"].includes(m)||m==="level"&&(!Number.isInteger(R)||R<1||R>100)||v!=null&&typeof v!="string"||E!=null&&typeof E!="string")return D;let O=m==="undo",U=h.get(E);if(E&&(!U||v&&U.room!==v)||v&&!d.has(v))return D;let z=[],B=new Set;if(O){if(E||v)return D;for(let[lt,rt]of g){let kt=o(rt.id,lt);if(!rt.after||rt.stale||!$u(rt.after,kt)){D.skipped++;continue}z.push({key:lt,id:rt.id,before:kt,action:pM(rt.before)})}}else{let lt=E?[[t?E:e.get(E),U]]:v?d.get(v):c,rt=x();for(let[kt,Pt]of lt){let Wt=o(Pt.id,kt);if(!Wt.available){D.skipped++;continue}let J=fM(Wt,m,R);if(J&&(z.push({key:kt,id:Pt.id,before:Wt,action:J}),v||E))for(let it of f(kt,Pt.room,rt))B.add(it)}}let N=B.size&&JSON.stringify([m,v,E,R,z.map(lt=>lt.id)]),Q=I===!0&&N&&N===p;if(p=void 0,B.size&&!Q)return p=N,D.sharedRooms=[...B],D;if(I===!0&&!Q||!z.length||r())return D;let W=g;g=new Map,_=!0;for(let lt of z)n.add(lt.key);let ct=0;async function q(){for(;ct<z.length;){let lt=z[ct++],{key:rt,id:kt,before:Pt,action:Wt}=lt;try{if(r()||!$u(Pt,o(kt,rt))){D.skipped++;continue}if(!O&&(Wt.brightness===void 0||Pt.brightnessKnown!==!1)&&g.set(rt,{...lt,deadline:Date.now()+3e4}),!(await a(rt,Wt)!==!1)){g.delete(rt),D.failed++;continue}r()||y(rt,o(kt,rt)),D.changed++}catch{g.delete(rt),D.failed++}}}try{return l(),await Promise.all(Array.from({length:Math.min(4,z.length)},q)),D}finally{_=!1;for(let lt of z)n.delete(lt.key);r()||(D.changed||(g=W),l())}}return{groups:b,groupAction:S,clear:w,observe:y,get busy(){return _}}}var C0=Object.freeze({available:!1,on:!1,brightness:1,brightnessKnown:!1,dimmable:!1,temp:3e3,color:null});function mM(i){return i?.available!==!0||typeof i.on!="boolean"?C0:{available:!0,on:i.on,dimmable:i.dimmable===!0,brightnessKnown:i.brightnessKnown!==!1&&Number.isFinite(i.brightness)&&i.brightness>0,brightness:Number.isFinite(i.brightness)?Math.max(0,Math.min(1,i.brightness)):1,temp:Number.isFinite(i.temp)&&i.temp>0?i.temp:3e3,color:typeof i.color=="string"&&/^#[0-9a-f]{6}$/i.test(i.color)?i.color:null}}function Zu(i,t){return i?.available!==!0||typeof i.on!="boolean"?null:t===void 0?{on:!i.on}:i.dimmable!==!0||!Number.isInteger(t)||t<1||t>100?null:{on:!0,brightness:t/100}}function Ju(i,t,e=()=>{}){let{model:n,demo:s=!1}=i,r=Nh(i),o=new Map,a=new Map,l=new Set,c=!1,h;if(!s)for(let{id:M}of n.lights){let m=i.links?.get(M);if(m!==void 0){if(typeof m!="string"||!m)throw Error("Invalid device key for "+M);o.set(M,m),a.has(m)||a.set(m,[]),a.get(m).push(M)}}let u={model:n,demo:s,links:o},d=M=>l.has(s?M:o.get(M)),f=R0({model:n,demo:s,links:o,pending:l,control:g,onChange:e,disposed:()=>c,read(M,m){return!s&&x(m)&&!f.busy&&!c&&e(),{...r.state.lights[M]}},write(M,m){if(s)r.update(M,m);else return t.write(M,m)}});function x(M){let m=a.get(M);if(!m)return!1;let v=mM(t.read(M));f.observe(M,v);let E=!1;for(let R of m){let I=r.state.lights[R];Object.keys(v).some(D=>I[D]!==v[D])&&(r.update(R,v),E=!0)}return E}function _(M){if(c)return!1;let m=!1;if(M!==void 0)m=x(M);else for(let v of a.keys())m=x(v)||m;return m&&e(),m}async function p(M,m){if(c||f.busy)return!1;if(s)return Zu(r.state.lights[M],m)?(f.clear(),r.simulate(M,m),e(),!0):!1;let v=o.get(M);if(!v||l.has(v))return!1;let E=Zu(t.read(v),m);if(!E)return!1;f.clear(),l.add(v);try{return e(),c?!1:await t.write(v,E)!==!1}finally{l.delete(v),c||e()}}function g({id:M,name:m},v){let E=r.state.lights[M];return{id:M,name:m||M,on:E.on,percent:E.on?Math.max(1,Math.round(E.brightness*100)):0,available:!c&&E.available,dimmable:E.dimmable,busy:v||d(M)}}function w(M,m,v=!1){return dr(u,M,m).map(E=>g(E,v))}function y(){c||(c=!0,f.clear(),l.clear(),h?.())}if(a.size){for(let M of a.keys())x(M);h=t.subscribe?.(_)}let{groups:b,groupAction:S}=f;return{store:r,sync:_,send:p,controls:w,groups:b,groupAction:S,isBusy:d,dispose:y}}var Oi={natural:{id:"natural",name:"Natural",zh:"\u81EA\u7136\u539F\u6728",background:"#f3f1ed",cardBackground:"#ece7df",plinthColor:"#c9c0b4",slabColor:"#d7cfc4",wallColor:"#f3eee6",wallCapColor:"#ded7cc",frameColor:"#5c554c",glassColor:"#cde0df",glassOpacity:.34,glassEmissive:"#e6f0ef",glassEmissiveIntensity:.18,doorLeafColor:"#e9e1d4",railingColor:"#6f6960",selectionColor:"#c58b52",skyColor:"#fffbf4",groundColor:"#d8c5b0",skyIntensity:1.32,keyColor:"#fff6e8",keyIntensity:1.15,fillColor:"#dfe9f5",fillIntensity:.32,exposure:1.13,bloomStrength:.08,monochromeFurniture:!1},architectural:{id:"architectural",name:"Architectural",zh:"\u7EAF\u767D\u5EFA\u7B51\u6A21\u578B",background:"#e9e8e5",cardBackground:"#e9e8e5",plinthColor:"#d6d4cf",slabColor:"#dfddd8",wallColor:"#f7f6f3",wallCapColor:"#d9d7d1",frameColor:"#9c9a94",glassColor:"#dce3e6",glassOpacity:.28,glassEmissive:"#eef2f4",glassEmissiveIntensity:.12,doorLeafColor:"#f0eee9",railingColor:"#a6a49e",selectionColor:"#4f6d8a",skyColor:"#ffffff",groundColor:"#dcdad5",skyIntensity:1.12,keyColor:"#fffdf9",keyIntensity:1.12,fillColor:"#e6ecf2",fillIntensity:.35,exposure:1,bloomStrength:.04,monochromeFurniture:!0},night:{id:"night",name:"Night",zh:"\u7B80\u7EA6\u591C\u95F4",background:"#191a1e",cardBackground:"#191a1e",plinthColor:"#2e2b29",slabColor:"#262830",wallColor:"#ded8ce",wallCapColor:"#56524d",frameColor:"#3a3d46",glassColor:"#9ec4d0",glassOpacity:.42,glassEmissive:"#6e8ea4",glassEmissiveIntensity:.38,doorLeafColor:"#cfc6b8",railingColor:"#5b5e66",selectionColor:"#e8b778",skyColor:"#cad9f5",groundColor:"#3d332c",skyIntensity:.65,keyColor:"#dbe6ff",keyIntensity:.92,fillColor:"#8ea4c9",fillIntensity:.2,exposure:1.04,bloomStrength:.18,monochromeFurniture:!1}};function ju(i){let t=i>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ku(i,t){let e=new Bt(i),n={};return e.getHSL(n),e.setHSL(n.h,n.s,Math.min(1,Math.max(0,n.l+t))),`#${e.getHexString()}`}function Uh(i,t){if(typeof document>"u")return null;let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d");if(!n)return null;t(n,i);let s=new cn(e);return s.wrapS=s.wrapT=ds,s.colorSpace=Je,s.anisotropy=4,s}function gM(i){return Uh(512,(t,e)=>{let n=ju(i.charCodeAt(1)*131+i.charCodeAt(3)*17),s=14,r=e/s;t.fillStyle=i,t.fillRect(0,0,e,e);for(let o=0;o<s;o++){let a=-n()*e*.45;for(;a<e;){let l=e*(.34+n()*.38);t.fillStyle=Ku(i,(n()-.5)*.06),t.fillRect(a,o*r,l,r),t.fillStyle="rgba(70,52,36,0.14)",t.fillRect(a,o*r,1.2,r),t.strokeStyle="rgba(80,60,40,0.04)";for(let c=0;c<17;c++){let h=o*r+n()*r;t.beginPath(),t.moveTo(a,h),t.bezierCurveTo(a+l*.3,h-n()*4,a+l*.7,h+n()*4,a+l,h),t.stroke()}a+=l}t.fillStyle="rgba(70,52,36,0.16)",t.fillRect(0,o*r,e,1.2)}})}function xM(i,t=4){return Uh(512,(e,n)=>{let s=ju(i.charCodeAt(2)*97+t*31),r=Ku(i,-.09),o=n/t;e.fillStyle=r,e.fillRect(0,0,n,n);for(let a=0;a<t;a++)for(let l=0;l<t;l++){e.fillStyle=Ku(i,(s()-.5)*.035),e.fillRect(a*o+.65,l*o+.65,o-1.3,o-1.3);for(let c=0;c<700;c++)e.fillStyle=s()>.5?"rgba(255,255,255,.12)":"rgba(53,41,32,.08)",e.fillRect(a*o+s()*o,l*o+s()*o,1.5,1)}})}var Fh=class{constructor(t="natural",e=[],n=!1){this.lowQuality=n,this.finishes=new Map,this.theme=Oi[t]||Oi.natural,this.customMap=new Map((e||[]).map(s=>[s.id,s])),this.cache=new Map,this.textures=[],this.shadowTex=null}standard(t,{roughness:e=.85,metalness:n=0,emissive:s=null,emissiveIntensity:r=1,opacity:o=1,side:a=Ii}={}){let l=t;if(this.theme.monochromeFurniture&&o>=.99&&!s){let u=new Bt(t),d={};u.getHSL(d);let f=.82+(d.l-.5)*.16;l=`#${new Bt().setHSL(.1,.04,Math.min(.95,Math.max(.72,f))).getHexString()}`}let c=`std|${l}|${e}|${n}|${s}|${r}|${o}|${a}`,h=this.cache.get(c);return h||(h=new xe({color:l,roughness:e,metalness:n,side:a}),s&&(h.emissive=new Bt(s),h.emissiveIntensity=r),o<1&&(h.transparent=!0,h.depthWrite=!1,h.opacity=o),this.cache.set(c,h)),h}finish(t,e){let n=e==="wood"?.65:.95,s=this.standard(t,{roughness:n});if(this.lowQuality||this.theme.monochromeFurniture||typeof document>"u")return s;let r="finish|"+e+"|"+t;if(this.cache.has(r))return this.cache.get(r);if(!this.finishes.has(e)){let a=Uh(256,(l,c)=>{let h=ju(7153),u=l.createImageData(c,c);for(let d=0;d<c;d++)for(let f=0;f<c;f++){let x=f*2*Math.PI/c,_=d*2*Math.PI/c,p=x*32+2*Math.sin(_+3*Math.sin(x))+Math.sin(7*x+_*2),g=e==="wood"?125+36*Math.sin(p)+20*Math.sin(3*p)+18*h():110+34*Math.sin(64*x)*Math.cos(64*_)+h()*62,w=(d*c+f)*4;u.data[w]=u.data[w+1]=u.data[w+2]=g,u.data[w+3]=255}l.putImageData(u,0,0)});if(!a)return s;a.colorSpace=yi,a.repeat.set(e==="wood"?1:3,e==="wood"?1:3),this.textures.push(a),this.finishes.set(e,a)}let o=s.clone();return o.bumpMap=this.finishes.get(e),o.bumpScale=e==="wood"?.002:.004,this.cache.set(r,o),o}floor(t="light_oak"){let e=`floor|${this.theme.id}|${t}`;if(this.cache.has(e))return this.cache.get(e);if(this.theme.id==="architectural"){let a=new xe({color:"#efede8",roughness:.88,metalness:0});return this.cache.set(e,a),a}let s=this.customMap.get(t)||Hu[t]||Hu.light_oak,r=null;s.pattern==="planks"?r=gM(s.color):s.pattern==="tiles"&&(r=xM(s.color,t==="stone"?3:4)),r&&this.textures.push(r);let o=new xe({color:r?"#ffffff":s.color,map:r,roughness:s.roughness??.78,metalness:s.metalness??0});return this.cache.set(e,o),o}wall(t="warm_white"){let e=`wall|${this.theme.id}|${t}`;if(this.cache.has(e))return this.cache.get(e);let n=this.customMap.get(t),s=n||x0[t]||null,r=!!n||["matte_black","charcoal","oak_slat"].includes(t);if(this.theme.id==="architectural"&&!r){let u=new xe({color:this.theme.wallColor,roughness:.94}),d=new xe({color:this.theme.wallCapColor,roughness:.88}),f=[u,u,d,u,u,u];return this.cache.set(e,f),f}let o=s&&t!=="warm_white"?s.color:this.theme.wallColor,a=s?.capColor||this.theme.wallCapColor,l=new xe({color:o,roughness:s?.roughness??.94}),c=new xe({color:a,roughness:.86}),h=[l,l,c,l,l,l];return this.cache.set(e,h),h}glass(){return this.standard(this.theme.glassColor,{roughness:.12,metalness:.05,opacity:this.theme.glassOpacity,emissive:this.theme.glassEmissive,emissiveIntensity:this.theme.glassEmissiveIntensity})}frame(){return this.standard(this.theme.frameColor,{roughness:.62,metalness:.15})}doorLeaf(){return this.standard(this.theme.doorLeafColor,{roughness:.82})}contactShadowTexture(){return this.shadowTex?this.shadowTex:(this.shadowTex=Uh(128,(t,e)=>{let n=t.createRadialGradient(e/2,e/2,e*.12,e/2,e/2,e*.48);n.addColorStop(0,"rgba(28,20,14,0.34)"),n.addColorStop(.65,"rgba(28,20,14,0.12)"),n.addColorStop(1,"rgba(28,20,14,0)"),t.fillStyle=n,t.fillRect(0,0,e,e)}),this.shadowTex&&this.textures.push(this.shadowTex),this.shadowTex)}dispose(){let t=new Set;for(let e of this.cache.values()){let n=Array.isArray(e)?e:[e];for(let s of n)s&&!t.has(s)&&(t.add(s),s.dispose?.())}for(let e of this.textures)e?.dispose?.();this.cache.clear(),this.finishes.clear(),this.textures.length=0,this.shadowTex=null}};function Qu(i){return i.thickness||(i.kind==="exterior"?.2:.12)}function I0(i,t){let e=i.x*t.z-i.z*t.x;if(Math.abs(e)<.25)return!1;let n=i.sign*t.half/Math.abs(e),s=i.half*(i.x*t.x+i.z*t.z)/e;return i.offsets[0]=n-s,i.offsets[1]=n,i.offsets[2]=n+s,!0}function P0(i){let t=new Map,e=[],n=new Map;for(let s of i){let r=s.end[0]-s.start[0],o=s.end[1]-s.start[1],a=Math.hypot(r,o);if(!a)continue;let l={start:[0,0,0],end:[0,0,0]};n.set(s,l);for(let c of[1,-1]){let h=c===1?"start":"end",u=s[h].join(","),d=c*r/a,f=c*o/a;t.has(u)||t.set(u,[]);let x={x:d,z:f,sign:c,angle:Math.atan2(f,d),half:Qu(s)/2,wall:s,length:a,point:s[h],offsets:l[h]};t.get(u).push(x),c===1&&e.push(x)}}for(let s of t.values()){if(s.length===1){let[r]=s;if(r.wall.kind!=="partition")continue;for(let o of e){if(o.wall===r.wall)continue;let a=r.point[0]-o.point[0],l=r.point[1]-o.point[1];if(Math.abs(a*o.z-l*o.x)>1e-4)continue;let c=a*o.x+l*o.z;if(c>0&&c<o.length&&I0(r,o))break}continue}if(s.length===2){let r=s.find(a=>a.wall.kind==="railing"),o=s.find(a=>a.wall.kind!=="railing");if(r&&o&&Math.abs(r.x*o.x+r.z*o.z)<1e-6){o.offsets.fill(-o.sign*r.half),I0(r,o);continue}}s.sort((r,o)=>r.angle-o.angle);for(let r=0;r<s.length;r++){let o=s[r],a=s[(r+1)%s.length],l=o.x*a.z-o.z*a.x;if(Math.abs(l)<1e-6)continue;let c=o.x*a.x+o.z*a.z,h=(a.half+o.half*c)/l,u=(o.half+a.half*c)/l,d=4*Math.max(o.half,a.half),f=Math.min(1,d/Math.max(Math.abs(h),Math.abs(u)));o.offsets[o.sign===1?2:0]=o.sign*h*f,a.offsets[a.sign===1?0:2]=a.sign*u*f}}return n}function L0(i,t,e,n,s){if(!n?.some(Boolean)&&!s?.some(Boolean))return new be(i,t,e);let r=new be(i,t,e,1,1,2),o=r.attributes.position;for(let a=0;a<o.count;a++){let l=o.getZ(a),c=Math.sign(l)+1,h=n?.[c]??0,u=s?.[c]??0,d=Math.max(0,h)+Math.max(0,-u),f=d>i-.001?(i-.001)/d:1,x=o.getX(a),_=x<0?h*(h>0?f:1):u*(u<0?f:1);o.setX(a,x+_)}return r.computeVertexNormals(),r}var D0=.14,N0=2.4,vM=.18,yM=.06,bM=.26;function _M(i,t){let e=i.polygon;if(!Array.isArray(e)||e.length<3)return null;let n=new ri;n.moveTo(e[0][0],-e[0][1]);for(let l=1;l<e.length;l++)n.lineTo(e[l][0],-e[l][1]);n.closePath();let s=new na(n);s.rotateX(-Math.PI/2);let r=s.attributes.position,o=s.attributes.uv;for(let l=0;l<r.count;l++)o.setXY(l,r.getX(l)/N0,r.getZ(l)/N0);let a=new St(s,t);return a.receiveShadow=!0,a.userData={kind:"room",id:i.id,roomId:i.id,name:i.name},a}function wM(i,t,e){let n=i.polygon;if(!Array.isArray(n)||n.length<3)return null;let s=new ri;s.moveTo(n[0][0],-n[0][1]);for(let a=1;a<n.length;a++)s.lineTo(n[a][0],-n[a][1]);s.closePath();let r=new $i(s,{depth:t-.008,bevelEnabled:!1});r.rotateX(-Math.PI/2),r.translate(0,-t+.008,0);let o=new St(r,e);return o.position.y=-.004,o.receiveShadow=!0,o}function Qe(i,t,e,n,s,r,o=0,a=!0,l,c){let h=t-i,u=n-e;if(h<=.004||u<=.004||s<=.002)return null;let d=L0(h,u,s,l,c);if(Array.isArray(r)&&r.length===6&&r.every((x,_)=>_===2||x===r[0])){let x=d.groups[2];d.clearGroups(),d.addGroup(0,x.start,0),d.addGroup(x.start,x.count,2),d.addGroup(x.start+x.count,d.index.count-x.start-x.count,0)}let f=new St(d,r);return f.position.set((i+t)/2,(e+n)/2,o),f.castShadow=a,f.receiveShadow=!0,f}function MM(i,t,e,n,s,r,o,a=1){let l=e-t,c=i.sillHeight??0,h=Math.min(n,c+(i.height??2.1)),u=r.frame(),d=r.glass(),f=r.doorLeaf(),x=.045,_=Math.min(s+.02,.16);if(i.kind==="opening"){let p=Qe(t,t+.03,c,h,s+.01,u,0,!0),g=Qe(e-.03,e,c,h,s+.01,u,0,!0);p&&o.add(p),g&&o.add(g);return}if(i.kind==="door"){let p=Qe(t,t+x,c,h,_,u),g=Qe(e-x,e,c,h,_,u),w=Qe(t+x,e-x,h-x,h,_,u);p&&o.add(p),g&&o.add(g),w&&o.add(w);let y=Math.max(.2,l-x*2),b=Math.max(.5,h-c-x);if(i.subtype==="balcony_sliding"||i.subtype==="sliding"){let R=l>=2.6?3:2,I=y/R;for(let D=0;D<R;D++){let O=t+x+D*I,U=O+I,z=D%2===0?-.022:.022,B=.036;for(let Q of[Qe(O,O+B,c,c+b,.04,u,z),Qe(U-B,U,c,c+b,.04,u,z),Qe(O+B,U-B,c,c+B,.04,u,z),Qe(O+B,U-B,c+b-B,c+b,.04,u,z)])Q&&o.add(Q);let N=Qe(O+B,U-B,c+B,c+b-B,.016,d,z,!1);N&&o.add(N)}return}if(i.subtype==="double"||i.subtype==="french"){let R=y/2-.01;for(let I of[-1,1]){let D=new Kt;D.position.set(I<0?t+x:e-x,c,0),D.rotation.y=I<0?-.35:.35;let O=new St(new be(R,b-.01,.04),f);O.position.set(I<0?R/2:-R/2,b/2,0),O.castShadow=O.receiveShadow=!0,D.add(O),o.add(D)}return}let S=i.swing==="inward_left"||i.swing==="outward_left",M=i.swing==="outward_left"||i.swing==="outward_right",m=new Kt;m.position.set(S?t+x:e-x,c,0);let v=(S?-1:1)*(M?-.38:.38);m.rotation.y=v;let E=new St(new be(y-.01,b-.01,.042),f);E.position.set(S?y/2:-y/2,b/2,0),E.castShadow=E.receiveShadow=!0,m.add(E),o.add(m);return}if(i.kind==="window"){if(i.subtype==="bay"){let y=i.bayDepth??.55,b=a,S=b*(s/2+y/2),M=Qe(t,e,0,Math.max(.42,c),y,r.wall("warm_white"),S);M&&o.add(M);let m=Qe(t,e,h,Math.min(n,h+.18),y,r.wall("warm_white"),S);m&&o.add(m);let v=Qe(t+x,e-x,Math.max(.42,c),h,.022,d,b*(s/2+y-.03),!1);v&&o.add(v);for(let E of[t+.02,e-.02]){let R=Qe(E-.012,E+.012,Math.max(.42,c),h,y-.04,d,S,!1);R&&o.add(R)}for(let E of[t+.025,e-.025]){let R=Qe(E-.025,E+.025,Math.max(.42,c),h,.05,u,b*(s/2+y-.03));R&&o.add(R)}return}let g=Qe(t+x,e-x,c+x,h-x,.022,d,0,!1);g&&o.add(g);let w=[[t,t+x,c,h],[e-x,e,c,h],[t+x,e-x,c,c+x],[t+x,e-x,h-x,h]];if(l>=1.2){let y=l>=2.5?3:2;for(let b=1;b<y;b++){let S=t+l/y*b;w.push([S-x/2,S+x/2,c+x,h-x])}}for(let[y,b,S,M]of w){let m=Qe(y,b,S,M,.065,u);m&&o.add(m)}}}function SM(i,t){if(t.lowQuality||typeof document>"u")return null;let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d");if(!n)return null;let{minX:s,minZ:r,maxX:o,maxZ:a}=i.bounds;n.fillStyle="#fff",n.fillRect(0,0,512,512),n.scale(512/Math.max(.01,o-s),512/Math.max(.01,a-r)),n.translate(-s,-r),n.lineCap="round";for(let c of i.walls){if(c.kind==="open"||c.kind==="railing"||c.length<.02)continue;n.save(),n.translate(...c.start),n.rotate(Math.atan2(c.end[1]-c.start[1],c.end[0]-c.start[0]));let h=(i.openings||[]).filter(d=>d.hostAttached&&d.wallId===c.id&&d.kind==="door").sort((d,f)=>d.offset-f.offset);n.beginPath();let u=0;for(let d of h){let f=d.offset;f>u&&(n.moveTo(u,0),n.lineTo(f,0)),u=Math.max(u,f+d.width)}u<c.length&&(n.moveTo(u,0),n.lineTo(c.length,0));for(let d of[.04,.08,.14,.22,.34,.5])n.lineWidth=(c.thickness||.12)+d,n.strokeStyle="rgba(0,0,0,.09)",n.stroke();n.restore()}let l=new cn(e);return l.flipY=!1,l.channel=1,t.textures.push(l),l}function EM(i,t,e){if(t.lowQuality||typeof document>"u")return null;let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d");if(!s)return null;let{minX:r,minZ:o,maxX:a,maxZ:l}=i.bounds,c=Math.max(1,a-r,l-o)*1.25,h=(r+a)/2,u=(o+l)/2;s.translate(256,256),s.scale(512/c,512/c),s.translate(-h,-u),s.beginPath();for(let{polygon:x}of i.rooms)(ni.isClockWise(x.map(([p,g])=>new Ct(p,g)))?x:[...x].reverse()).forEach(([p,g],w)=>w?s.lineTo(p,g):s.moveTo(p,g)),s.closePath();s.fillStyle="#302a26",s.shadowColor="rgba(40,32,26,.7)",s.shadowBlur=22,s.shadowOffsetY=5,s.fill(),s.shadowBlur=7,s.shadowOffsetY=1,s.fill();let d=new cn(n);d.colorSpace=Je,t.textures.push(d);let f=new St(new Mn(c,c),new Ue({map:d,transparent:!0,opacity:.36,depthWrite:!1}));return f.rotation.x=-Math.PI/2,f.position.set(h,-e-.01,u),f.userData.isContactShadow=!0,f}function U0(i,t,{isGroundFloor:e=!0,interiorCutHeight:n=null}={}){let s=new Kt,r=[],o=[],{minX:a,minZ:l,maxX:c,maxZ:h}=i.bounds,u=t.standard(e?t.theme.plinthColor:t.theme.slabColor,{roughness:.92}),d=e?.22:Math.max(.02,i.slabThickness||.28),f=e&&EM(i,t,d);f&&s.add(f);let x=SM(i,t),_=new Map;for(let S of i.rooms){let M=wM(S,d,u);M&&s.add(M);let m=t.floor(S.floorMaterial);if(x&&!_.has(m)){let E=m.clone();E.aoMap=x,_.set(m,E)}let v=_M(S,_.get(m)||m);if(v){if(x){let E=v.geometry.attributes.position,R=new Oe(new Float32Array(E.count*2),2);for(let I=0;I<E.count;I++)R.setXY(I,(E.getX(I)-a)/Math.max(.01,c-a),(E.getZ(I)-l)/Math.max(.01,h-l));v.geometry.setAttribute("uv1",R)}r.push(v),s.add(v)}}let p=new Map;for(let S of i.openings||[])!S.wallId||!S.hostAttached||(p.has(S.wallId)||p.set(S.wallId,[]),p.get(S.wallId).push(S));for(let S of p.values())S.sort((M,m)=>(M.offset??0)-(m.offset??0));let g=(i.walls||[]).filter(S=>S.kind!=="open"&&S.length>=.02),w=new Set(g.filter(S=>S.kind==="partition"&&(S.material==="glass"||t.customMap.get(S.material)?.category==="glass")&&!p.has(S.id)&&S.length>.1&&Math.min(S.height??i.height,n??1/0)>.1)),y=P0(g.filter(S=>!w.has(S)));for(let S of g){let W=function(lt,rt,kt,Pt){return Qe(lt,rt,kt,Pt,I,R,0,!0,lt===0?Q?.start:null,rt===v?Q?.end:null)},q=function(lt,rt,kt=ct){let Pt=W(lt,rt,0,Math.min(kt,ct));Pt&&B.add(Pt)},M=S.end[0]-S.start[0],m=S.end[1]-S.start[1],v=Math.hypot(M,m),E=Math.atan2(-m,M),R=t.wall(S.material),I=Qu(S),D=S.kind==="exterior"||S.kind==="railing",O=S.kind==="railing"?Math.min(S.height??1.05,1.2):!D&&n!=null?Math.min(S.height??i.height,n):S.height??i.height,U=new Kt;U.position.set(S.start[0],0,S.start[1]),U.rotation.y=E,s.add(U);let z=new Kt,B=new Kt;U.add(z,B);let N=1;if(S.outwardNormal){let lt=-m/v,rt=M/v;N=lt*S.outwardNormal[0]+rt*S.outwardNormal[1]>=0?1:-1}let Q=y.get(S),ct=D?D0:Math.min(.48,O);if(w.has(S)){let lt=t.frame(),rt=.024;z.add(Qe(rt,v-rt,rt,O-rt,.012,t.glass(),0,!1),Qe(0,rt,0,O,.035,lt),Qe(v-rt,v,0,O,.035,lt),Qe(rt,v-rt,0,rt,.035,lt),Qe(rt,v-rt,O-rt,O,.035,lt))}else if(S.kind==="railing"){let rt=function(Wt,J,it,Rt,Zt){let Ft=tt=>tt.map(ne=>tt[1]+(ne-tt[1])*it/I);return Qe(0,v,Wt,J,it,Rt,0,Zt,Ft(Q.start),Ft(Q.end))},lt=W(0,v,0,.16),kt=rt(.16,O-.05,.02,t.glass(),!1),Pt=rt(O-.05,O,.06,t.standard(t.theme.railingColor,{roughness:.55,metalness:.25}),!0);lt&&z.add(lt),kt&&z.add(kt),Pt&&z.add(Pt),q(0,v)}else{let lt=p.get(S.id)||[],rt=0;for(let kt of lt){let Pt=Math.max(rt,Math.max(0,kt.offset??0)),Wt=Math.min(v,Pt+(kt.width??.9));if(Wt<=Pt+.02)continue;if(Pt>rt+.004){let Rt=W(rt,Pt,0,O);Rt&&z.add(Rt),q(rt,Pt)}let J=kt.sillHeight??0,it=Math.min(O,J+(kt.height??2.1));if(J>.02){let Rt=W(Pt,Wt,0,Math.min(J,O));Rt&&z.add(Rt),q(Pt,Wt,J)}if(it<O-.02){let Rt=W(Pt,Wt,it,O);Rt&&z.add(Rt)}MM(kt,Pt,Wt,O,I,t,z,N),rt=Wt}if(v>rt+.004){let kt=W(rt,v,0,O);kt&&z.add(kt),q(rt,v)}}B.visible=!1,!D&&B.children.length&&O>ct?o.push({interior:!0,H:O,tall:z,curb:B,near:null,up:1,x:(S.start[0]+S.end[0]-a-c)/2,z:(S.start[1]+S.end[1]-l-h)/2}):D&&S.outwardNormal&&o.push({nx:S.outwardNormal[0],nz:S.outwardNormal[1],H:O,tall:z,curb:B,near:null,up:1})}function b(S){let M=S.up<=.001;S.curb.visible=M,S.tall.visible=!M;let m=Math.min(1,(S.interior?.48:D0)/Math.max(.2,S.H)),v=S.up*S.up*(3-2*S.up);S.tall.scale.y=m+(1-m)*v}return{group:s,roomMeshes:r,setViewDirection(S,M,m=!1,v=90){for(let E of o){let R=E.near===null||m,I=R?0:E.near?-1:1;E.near=E.interior?v<33-I*2&&E.x*S+E.z*M>-.5+I*.15:E.nx*S+E.nz*M>vM+I*yM,R&&(E.up=E.near?0:1,b(E))}},setCutawayEnabled(S){for(let M of o)S||(M.near=!1,M.up=1,b(M))},update(S){let M=!1,m=!1;for(let v of o){let E=v.near?0:1;if(v.up===E)continue;let R=S/bM;v.up=E>v.up?Math.min(E,v.up+R):Math.max(E,v.up-R),b(v),v.up===E?m=!0:M=!0}return M?"moving":m?"stopped":null}}}var we={ivory:"#f4ede0",linen:"#efe7d8",oat:"#d6c3aa",oak:"#c4a27d",walnut:"#7f5d47",cocoa:"#5e4434",ink:"#313337",steel:"#b7bcc2",ceramic:"#f7f5f1",brass:"#c59e62"};function qt(i,t,e,n,s=.015){let r=Math.max(.008,i),o=Math.max(.008,t),a=Math.max(.008,e),l=Math.max(0,Math.min(s,Math.min(r,o,a)/2-.001)),c=l>.003?new ao(r,o,a,2,l):new be(r,o,a);return c.translate(0,o/2,0),new St(c,n)}function Ye(i,t,e,n,s=24){let r=new Ge(Math.max(.005,i),Math.max(.005,t),Math.max(.008,e),s);return r.translate(0,Math.max(.008,e)/2,0),new St(r,n)}function Nt(i,t=0,e=0,n=0){return i.position.set(t,e,n),i}function Re(...i){let t=new Kt;for(let e of i.flat())e&&t.add(e);return t}function ur(i,t,e,n,s=.06,r=.018){let o=[];for(let a of[-1,1])for(let l of[-1,1])o.push(Nt(Ye(r,r*.85,e,n,10),a*(i/2-s),0,l*(t/2-s)));return o}function go(i,t,e,n,s,r){let o=[];for(let a=1;a<s;a++)o.push(Nt(qt(.007,t,.008,r,0),-i/2+i/s*a,e,n));return o}function TM(i,t,e){let n=e.contactShadowTexture();if(!n)return null;let s=new Mn(i*1.28,t*1.28),r=new Ue({map:n,transparent:!0,opacity:e.theme.id==="night"?.52:.34,depthWrite:!1}),o=new St(s,r);return o.rotation.x=-Math.PI/2,o.position.y=.006,o.userData.isContactShadow=!0,o}function k0(i,t,e,n,s){let r=qt(i,t,e,n,Math.min(.085,t*.46));if(s||i<.1||e<.1)return r;let o=r.geometry,a=o.attributes.position;for(let l=0;l<a.count;l++){let c=2*a.getX(l)/i,h=2*a.getZ(l)/e,u=a.getY(l)/t,d=(1-c*c)*(1-h*h);a.setY(l,t*u+t*.17*d*u)}return o.computeBoundingSphere(),r}function F0({width:i,depth:t,height:e},n,s){let r=s.finish(n.color||we.linen,"fabric"),o=s.standard(we.cocoa,{roughness:.8}),a=Math.min(.22,i*.14),l=Math.min(.26,t*.3),c=Math.min(.42,e*.52),h=.006,u=Re(Nt(qt(i-.16,.09,t-.16,o,.03),0,0,0),Nt(qt(i-2*h,c-.12,t-2*h,r,.08),0,.08,0),Nt(qt(i-4*h,e-.16,l,r,.09),0,.16,-t/2+l/2),Nt(qt(a,e*.68,t-2*h,r,.08),-i/2+a/2,.14,h),Nt(qt(a,e*.68,t-2*h,r,.08),i/2-a/2,.14,h)),d=Math.max(.4,i-a*2),f=i>2.4?3:i>1.35?2:1,x=d/f;for(let _=0;_<f;_++){let p=-d/2+x*(_+.5);u.add(Nt(k0(x-.015,.16,t-l-.04,r,s.lowQuality),p,c-.14,l/2));let g=Nt(qt(x-.02,e-c+.04,.18,r,.075),p,c-.02,-t/2+l+.05);g.rotation.x=-.16,u.add(g)}if(n.subtype==="l_shaped"||n.subtype==="sectional"){let _=Math.min(.95,i*.36),p=Math.min(.85,t*.85),g=i/2-_/2-2*h;u.add(Nt(qt(_,.08,p,o,.03),g,0,t/2+p/2-.08),Nt(qt(_,c-.06-h,p,r,.08),g,.08,t/2+p/2-.08))}return u}function O0({width:i,depth:t,height:e},n,s,r=!1){let o=s.standard(we.oak,{roughness:.78}),a=s.standard(we.cocoa,{roughness:.82}),l=s.standard(we.oat,{roughness:.92}),c=s.finish(we.ivory,"fabric"),h=s.finish(n.color||we.oat,"fabric"),u=s.finish("#fbf7f0","fabric"),d=Re(Nt(qt(i-.08,.12,t-.14,a,.02),0,0,0),Nt(qt(i+.08,.18,t+.02,o,.04),0,.1,.01),Nt(qt(i+.1,e,.12,l,.05),0,0,-t/2+.04),Nt(qt(i,.22,t-.1,c,.08),0,.24,.04),Nt(qt(i+.04,.18,t*.64,h,.09),0,.34,t*.16));if(!s.lowQuality){let _=Nt(qt(i+.045,.075,t*.13,c,.035),0,.485,-t*.12);_.rotation.x=-.04,d.add(_)}let f=r||i<1.35?1:2,x=f===1?Math.min(.62,i*.65):i*.42;for(let _=0;_<f;_++){let p=f===1?0:_===0?-i*.23:i*.23,g=Nt(k0(x,.16,.4,u,s.lowQuality),p,.44,-t/2+.34);g.rotation.x=.16,d.add(g)}return d}function tf({width:i,depth:t,height:e},n,s){let r=s.finish(n.color||we.oak,"wood"),o=e*.53,a=Nt(qt(i*.92,e-o,.045,r,.02),0,o,-t/2+.04);return a.rotation.x=-.1,Re(...ur(i*.9,t*.9,o,r,.04,.015),Nt(qt(i*.95,.045,t*.92,r,.02),0,o-.02,0),a)}var ef={sofa:(i,t,e)=>F0(i,t,e),armchair:(i,t,e)=>F0(i,t,e),coffee_table:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||we.oak,{roughness:.72}),o=s.standard(we.walnut,{roughness:.76});if(n.subtype==="round"||Math.abs(i-t)<.12){let a=Math.min(i,t)/2;return Re(Nt(Ye(a*.34,a*.42,e-.05,o,28),0,0,0),Nt(Ye(a,a,.05,r,32),0,e-.05,0))}return Re(...ur(i,t,e-.045,o,.07,.018),Nt(qt(i,.045,t,r,.018),0,e-.045,0),Nt(qt(i-.14,.02,t-.14,o,.008),0,e*.35,0))},tv:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(we.ink,{roughness:.45}),o=s.standard("#1a1d24",{roughness:.22,emissive:s.theme.id==="night"?"#2c4166":null,emissiveIntensity:.25}),a=Re(Nt(qt(i,e,Math.max(.035,t),r,.01),0,.04,0),Nt(qt(i-.04,e-.04,.01,o,0),0,.06,Math.max(.035,t)/2+.002));return n.subtype!=="wall_mounted"&&a.add(Nt(qt(i*.36,.02,.22,r,.008),0,0,0),Nt(qt(.06,.06,.04,r,.008),0,.01,-.02)),a},tv_stand:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||we.oak,{roughness:.76}),o=s.standard(we.ivory,{roughness:.72}),a=s.standard(we.cocoa,{roughness:.78}),l=n.subtype==="floating"?.12:.1,c=Math.max(2,Math.round(i/.55));return Re(...n.subtype==="floating"?[]:ur(i,t,l,a,.08,.016),Nt(qt(i,e-l-.03,t,r,.015),0,l,0),Nt(qt(i+.02,.03,t+.02,o,.01),0,e-.03,0),...go(i,e-l-.08,l+.02,t/2+.002,c,a))},sideboard:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||we.oak,{roughness:.76}),o=s.standard(we.ivory,{roughness:.7}),a=s.standard(we.cocoa,{roughness:.8}),l=Math.max(2,Math.round(i/.45));return Re(...ur(i,t,.14,a,.07,.016),Nt(qt(i,e-.18,t,r,.015),0,.14,0),Nt(qt(i+.02,.04,t+.02,o,.01),0,e-.04,0),...go(i,e-.24,.17,t/2+.002,l,a))},rug:({width:i,depth:t,height:e},n,s)=>{let r=s.finish(n.color||"#dfd6c8","fabric");return n.subtype==="round"?Re(Nt(Ye(Math.min(i,t)/2,Math.min(i,t)/2,Math.max(.012,e),r,36),0,0,0)):Re(Nt(qt(i,Math.max(.012,e),t,r,.006),0,0,0))},floor_lamp:({width:i,height:t},e,n)=>{let s=n.standard(we.brass,{roughness:.45,metalness:.4}),r=n.standard(e.color||we.ivory,{roughness:.88,emissive:n.theme.id==="night"?"#ffe0b3":null,emissiveIntensity:.35}),o=Math.min(.24,i/2);return Re(Nt(Ye(o*.75,o*.85,.025,s,24),0,0,0),Nt(Ye(.014,.016,t-.34,s,12),0,.02,0),Nt(Ye(o*.72,o,.34,r,24),0,t-.34,0))},bookshelf:({width:i,depth:t,height:e},n,s)=>{let r=s.finish(n.color||we.oak,"wood"),o=.032,a=.025,l=i-2*o,c=Re(Nt(qt(l,e,a,r,.004),0,0,-(t-a)/2),Nt(qt(o,e,t,r,.006),-(i-o)/2,0,0),Nt(qt(o,e,t,r,.006),(i-o)/2,0,0)),h=Math.max(3,Math.round(e/.38));for(let u=0;u<=h;u++)c.add(Nt(qt(l,.03,t-a,r,.005),0,(e-.03)*(u/h),a/2));return c},double_bed:(i,t,e)=>O0(i,t,e,!1),single_bed:(i,t,e)=>O0(i,t,e,!0),nightstand:({width:i,depth:t,height:e},n,s)=>{let r=s.finish(n.color||we.oak,"wood"),o=s.standard(we.cocoa,{roughness:.8});if(n.subtype==="round"){let a=Math.min(i,t)/2;return Re(Nt(Ye(a*.78,a*.78,e-.04,o,24),0,0,0),Nt(Ye(a,a,.04,r,24),0,e-.04,0))}return Re(...ur(i,t,.08,o,.05,.014),Nt(qt(i,e-.08,t,r,.015),0,.08,0),Nt(qt(i-.04,.007,.008,o,0),0,e*.55,t/2+.002))},wardrobe:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#eee9e0",{roughness:.84}),o=s.standard("#c9c2b6",{roughness:.85}),a=Math.max(2,Math.round(i/.55));return Re(Nt(qt(i,e,t,r,.015),0,0,0),...go(i,e-.06,.03,t/2+.002,a,o))},desk:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||we.oak,{roughness:.75}),o=s.standard(we.ink,{roughness:.65});return Re(Nt(qt(i,.045,t,r,.014),0,e-.045,0),Nt(qt(.36,e-.045,t-.08,r,.012),-i/2+.22,0,0),Nt(qt(.04,e-.045,t-.1,o,.008),i/2-.08,0,0))},chair:(i,t,e)=>tf(i,t,e),dining_chair:(i,t,e)=>tf(i,t,e),dresser:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#ede8df",{roughness:.82}),o=s.standard("#c6bfb3",{roughness:.85}),a=Re(...ur(i,t,.09,s.standard(we.oak,{roughness:.78}),.06,.016),Nt(qt(i,e-.09,t,r,.015),0,.09,0));for(let l=1;l<3;l++)a.add(Nt(qt(i-.06,.008,.008,o,0),0,.09+(e-.09)/3*l,t/2+.002));return a},dining_table:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||we.oak,{roughness:.72}),o=s.standard(we.walnut,{roughness:.76});if(n.subtype==="round"){let a=Math.min(i,t)/2;return Re(Nt(Ye(a*.2,a*.32,e-.045,o,24),0,0,0),Nt(Ye(a,a,.045,r,32),0,e-.045,0))}return Re(Nt(qt(i,.045,t,r,.018),0,e-.045,0),...ur(i,t,e-.045,o,.09,.024))},dining_set:({width:i,depth:t,height:e},n,s)=>{let r=Math.min(1,t*.56),o=ef.dining_table({width:i,depth:r,height:Math.min(.76,e)},n,s),a=Re(o),l=n.subtype==="6_seat"||i>=1.75?6:4,c=Math.ceil(l/2);for(let h=0;h<l;h++){let u=h<c?1:-1,d=h<c?h:h-c,f=h<c?c:l-c,x=tf({width:.44,depth:.44,height:.8},{color:we.oak},s);x.position.set(-i/2+i/f*(d+.5),0,u*(r/2+.16)),x.rotation.y=u>0?Math.PI:0,a.add(x)}return a},kitchen_cabinet:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#eae5dc",{roughness:.78}),o=s.standard("#f4f0e8",{roughness:.48}),a=s.standard(we.cocoa,{roughness:.85}),l=s.standard("#c8c1b6",{roughness:.85}),c=Math.max(2,Math.round(i/.6)),h=Re(Nt(qt(i-.06,.1,t-.08,a,.005),0,0,-.02),Nt(qt(i,e-.14,t,r,.01),0,.1,0),Nt(qt(i+.02,.04,t+.03,o,.008),0,e-.04,.005),...go(i,e-.18,.12,t/2+.002,c,l));return n.subtype==="with_upper"&&h.add(Nt(qt(i,.72,.34,r,.01),0,1.48,-t/2+.17),...go(i,.68,1.5,-t/2+.342,c,l)),h},fridge:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#dcdbd7",{roughness:.42,metalness:.25}),o=s.standard("#9a9ca0",{roughness:.5}),a=Re(Nt(qt(i,e,t,r,.024),0,0,0));return n.subtype==="double_door"||i>=.82?a.add(Nt(qt(.008,e-.06,.008,o,0),0,.03,t/2+.002)):a.add(Nt(qt(i-.04,.008,.008,o,0),0,e*.62,t/2+.002)),a},dishwasher:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#e3e0da",{roughness:.48,metalness:.15}),o=s.standard("#a8a6a0",{roughness:.5});return Re(Nt(qt(i,e,t,r,.012),0,0,0),Nt(qt(i-.06,.08,.012,o,.004),0,e-.12,t/2+.002))},stove:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#eae5dc",{roughness:.78}),o=s.standard(we.ink,{roughness:.3}),a=s.standard("#5e6168",{roughness:.4});return Re(Nt(qt(i,e-.03,t,r,.01),0,0,0),Nt(qt(i-.04,.028,t-.06,o,.006),0,e-.028,0),Nt(Ye(.11,.11,.008,a,20),-i*.22,e,-.05),Nt(Ye(.11,.11,.008,a,20),i*.22,e,.05))},sink:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#eae5dc",{roughness:.78}),o=s.standard(we.steel,{roughness:.35,metalness:.45}),a=s.standard("#8b8e94",{roughness:.3,metalness:.6});return Re(Nt(qt(i,e-.03,t,r,.01),0,0,0),Nt(qt(i+.02,.03,t+.02,s.standard("#f4f0e8",{roughness:.5}),.006),0,e-.03,0),Nt(qt(i*.72,.02,t*.62,o,.006),0,e-.01,.03),Nt(Ye(.015,.018,.24,a,12),0,e,-t*.32),Nt(qt(.028,.028,.16,a,.008),0,e+.22,-t*.24))},toilet:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||we.ceramic,{roughness:.35}),o=Nt(Ye(i*.46,i*.34,e*.52,r,24),0,0,t*.14);o.scale.z=1.2;let a=Nt(Ye(i*.48,i*.48,.03,r,24),0,e*.52,t*.14);return a.scale.z=1.2,Re(Nt(qt(i*.94,e,t*.28,r,.03),0,0,-t*.34),o,a)},vanity:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||we.oak,{roughness:.76}),o=s.standard(we.ceramic,{roughness:.38}),a=s.standard(we.brass,{roughness:.35,metalness:.5}),l=Nt(Ye(Math.min(.38,i*.36),Math.min(.38,i*.36),.02,s.standard("#c6d5d6",{roughness:.15,metalness:.5}),28),0,e+.65,-t/2+.02);return l.rotation.x=Math.PI/2,Re(Nt(qt(i,e*.55,t,r,.014),0,e*.4,0),Nt(qt(i+.03,.04,t+.03,o,.01),0,e-.04,0),Nt(Ye(.18,.14,.08,o,24),0,e,.02),Nt(Ye(.014,.014,.2,a,12),0,e,-t*.32),l)},shower:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#e5e1d8",{roughness:.65}),o=s.glass(),a=s.frame(),l=s.standard(we.brass,{roughness:.35,metalness:.55}),c=e-.01,h=c-.055,u=.01+.016/2,d=.01+.024/2;return Re(Nt(qt(i,.055,t,r,.012),0,0,0),Nt(qt(.016,h,t-u,o,0),-i/2+.01,.055,-u/2),Nt(qt(i,h,.016,o,0),0,.055,t/2-.01),Nt(qt(.024,.024,t-d,a,0),-i/2+.01,c,-d/2),Nt(qt(i,.024,.024,a,0),0,c,t/2-.01),Nt(Ye(.014,.014,e*.62,l,12),0,e*.35,-t/2+.08),Nt(Ye(.12,.12,.025,l,20),0,e*.96,-t/2+.28))},bathtub:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||we.ceramic,{roughness:.32}),o=s.standard("#dce8ea",{roughness:.18});return Re(Nt(qt(i,e,t,r,.1),0,0,0),Nt(qt(i-.18,.02,t-.18,o,.04),0,e-.015,0))},washing_machine:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f1efea",{roughness:.55}),o=s.standard("#4a4e56",{roughness:.3,metalness:.25}),a=Nt(Ye(Math.min(i,e)*.28,Math.min(i,e)*.28,.04,o,24),0,e*.48,t/2+.005);return a.rotation.x=Math.PI/2,Re(Nt(qt(i,e,t,r,.02),0,0,0),a)},dryer:(i,t,e)=>ef.washing_machine(i,{...t,color:t.color||"#eae7e0"},e),air_conditioner:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f5f3ef",{roughness:.55}),o=s.standard("#62656c",{roughness:.6});return n.subtype==="floor_standing"?Re(Nt(qt(Math.min(.45,i),Math.max(1.65,e),Math.min(.42,t),r,.06),0,0,0),Nt(qt(Math.min(.32,i*.7),.36,.015,o,.01),0,1.15,Math.min(.42,t)/2+.003)):Re(Nt(qt(i,e,t,r,.04),0,0,0),Nt(qt(i-.1,.03,.012,o,.004),0,.05,t/2+.002))},robot_vacuum:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f0eee9",{roughness:.5}),o=s.standard(we.ink,{roughness:.4});return Re(Nt(qt(i*.9,e,t*.42,r,.03),0,0,-t*.26),Nt(Ye(i*.42,i*.42,.09,r,24),0,0,t*.14),Nt(Ye(.05,.05,.02,o,16),0,.09,t*.14))},curtain:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(we.walnut,{roughness:.6}),o=s.standard(n.color||"#ebe3d5",{roughness:.95}),a=s.standard("#ddd3c2",{roughness:.95}),l=Re(Nt(qt(i+.24,.03,.035,r,.008),0,e-.03,0)),c=5;for(let h of[-1,1])for(let u=0;u<c;u++){let d=h*(i/2-u*.055);l.add(Nt(Ye(.038,.046,e-.08,u%2?o:a,14),d,.04,u%2*.022))}return l},storage_cabinet:({width:i,depth:t,height:e},n,s)=>{let r=n.color||"#ede8df",o=Math.min(e,t)<=.1||n.subtype==="panel",a=o||n.material==="wood"?s.finish(r,"wood"):s.standard(r,{roughness:.72});if(o)return Re(qt(i,e,t,a,.005));let l=Math.min(16,Math.max(1,Math.round(i/.51))),c=new Bt(r).multiplyScalar(.38).getHexString(),h=s.standard("#"+c,{roughness:.88});if(s.lowQuality||l===1)return Re(qt(i,e,t,a,.008),...go(i,e-.035,.015,t/2,l,h));let u=Re(Nt(qt(i,e,t-.023,h,.005),0,0,-.0115));for(let d=0;d<l;d++)u.add(Nt(qt(i/l-.006,e-.008,.023,a,.004),i*((d+.5)/l-.5),.004,t/2-.0115));return u},stairs:({width:i,depth:t,height:e},n,s)=>{let r=Math.max(4,Math.round(e/.18)),o=e/r,a=t/r,l=s.standard("#ded8ce",{roughness:.9}),c=s.standard(we.oak,{roughness:.74}),h=new Kt;for(let u=0;u<r;u++){let d=t/2-a*(u+.5);h.add(Nt(qt(i,o*(u+1)-.025,a,l,.002),0,0,d),Nt(qt(i+.02,.028,a+.02,c,.006),0,o*(u+1)-.028,d))}return h}};function AM(i,t){let e=Qi(i.type)||i.type,n=Ls(e),s={width:i.dimensions?.width??n?.dimensions.width??.8,depth:i.dimensions?.depth??n?.dimensions.depth??.6,height:i.dimensions?.height??n?.dimensions.height??.75},r=ef[e],o=r?r(s,i,t):Re(Nt(qt(s.width,s.height,s.depth,t.standard(i.color||we.oat,{roughness:.88}),.02),0,0,0)),a=!!n?.flat;o.traverse(c=>{c.isMesh&&(c.castShadow=!a&&!c.material.transparent,c.receiveShadow=!0,c.userData={kind:"furniture",id:i.id,furnitureId:i.id,roomId:i.roomId,type:e})});let l=new Kt;if(l.add(o),!a&&(i.elevation??0)<.08){let c=TM(s.width,s.depth,t);c&&l.add(c)}return l.position.set(i.position[0],i.elevation??0,i.position[1]),l.rotation.y=Te.degToRad(i.rotation??0),l.userData={kind:"furniture",id:i.id,furnitureId:i.id,roomId:i.roomId,type:e,dimensions:s},l}function B0(i,t){let e=new Kt,n=new Map;for(let s of i||[]){if(!Array.isArray(s.position))continue;let r=AM(s,t);e.add(r),n.set(s.id,r)}return{group:e,byId:n}}function RM(i=3e3){let t=Math.max(2e3,Math.min(6500,i));return t<=2700?"#ffc984":t<=3500?"#ffdfad":t<=4500?"#fff1d9":"#e6f0ff"}function z0(i,t,e,{lowQuality:n=!1}={}){let s=(e.minX+e.maxX)/2,r=(e.minZ+e.maxZ)/2,o=Math.max(6,e.maxX-e.minX,e.maxZ-e.minZ),a=new js(t.skyColor,t.groundColor,t.skyIntensity);i.add(a);let l=new _s(t.keyColor,t.keyIntensity);l.position.set(s+o*.65,o*1.15,r+o*.55),l.target.position.set(s,0,r),l.castShadow=!0;let c=n?1024:2048;l.shadow.mapSize.set(c,c),l.shadow.camera.left=-o*.85,l.shadow.camera.right=o*.85,l.shadow.camera.top=o*.85,l.shadow.camera.bottom=-o*.85,l.shadow.camera.near=.5,l.shadow.camera.far=o*4,l.shadow.bias=-6e-4,l.shadow.normalBias=.035,l.shadow.radius=n?2:4,i.add(l,l.target);let h=new _s(t.fillColor,t.fillIntensity);return h.position.set(s-o*.7,o*.75,r-o*.5),i.add(h),{sky:a,key:l,fill:h,applyTheme(u){a.color.set(u.skyColor),a.groundColor.set(u.groundColor),a.intensity=u.skyIntensity,l.color.set(u.keyColor),l.intensity=u.keyIntensity,h.color.set(u.fillColor),h.intensity=u.fillIntensity},followAzimuth(u,d=0){let f=o*.85;l.position.set(s+Math.sin(u+.55)*f,d+Math.max(9,o*1.05),r+Math.cos(u+.55)*f),l.target.position.set(s,d,r),l.target.updateMatrixWorld()}}}function CM(i,t){let e=Te.degToRad(i.rotation||0),n=Math.cos(e),s=-Math.sin(e),r=.6;for(let o=0;o<(t?.length||0);o++){let[a,l]=t[o],[c,h]=t[(o+1)%t.length],u=a-i.position[0],d=l-i.position[1],f=c-a,x=h-l,_=n*x-s*f;if(Math.abs(_)<1e-8)continue;let p=(u*s-d*n)/_;p>=0&&p<=1&&(r=Math.min(r,Math.abs((u*x-d*f)/_)-.1))}return Math.max(.1,r*2)}var Oh=class{constructor(t,e,n){this.anchor=t,this.group=new Kt;let s=t.elevation??Math.max(1.85,e-.12);this.group.position.set(t.position[0],s,t.position[1]),this.group.rotation.y=Te.degToRad(t.rotation??0),this.bulbMat=new xe({color:"#f5efe2",emissive:"#ffe0a6",emissiveIntensity:0,roughness:.4});let r=t.subtype||"ceiling";if(r==="pendant"){let o=Math.max(.15,e-s),a=new St(new Ge(.008,.008,o,8),new xe({color:"#6b655d",roughness:.7}));a.position.y=o/2;let l=new St(new ze(.18,20,14),this.bulbMat);l.scale.set(1.15,.78,1.15),this.group.add(a,l)}else if(r==="spots"||r==="spot"){let o=new St(new Ge(.065,.065,.055,16),new xe({color:"#393838",roughness:.52})),a=new St(new Ge(.046,.046,.058,16),this.bulbMat);this.group.add(o,a)}else if(r==="strip"){let o=t.length??CM(t,n?.polygon),a=new St(new be(o,.025,.03),this.bulbMat);this.group.add(a)}else{let o=new St(new Ge(.17,.17,.035,24),this.bulbMat);this.group.add(o)}this.hit=new St(new ze(.32,10,8),new Ue({visible:!1})),this.hit.userData={kind:"light",id:t.id,roomId:t.roomId,name:t.name},this.group.add(this.hit),this.pointLight=new Zn("#ffe2b0",0,5.5,1.6),this.pointLight.position.y=-.15,this.group.add(this.pointLight)}applyState(t={}){let e=!!t.on,n=Number.isFinite(t.brightness)?t.brightness:.8,s=t.color||RM(t.temp||3e3);this.bulbMat.color.set(e?"#fff7ea":"#aaa59d"),this.bulbMat.emissive.set(s),this.bulbMat.emissiveIntensity=e?.55+n*1.15:0,this.pointLight.color.set(s),this.pointLight.intensity=e?.4+n*2.1:0}};var xo=Te.degToRad,fr=Te.clamp;function H0(i){let t=new Set,e=new Set;i.traverse(n=>{if(n.geometry&&t.add(n.geometry),n.material){let s=Array.isArray(n.material)?n.material:[n.material];for(let r of s)e.add(r)}});for(let n of t)n.dispose?.();for(let n of e)n.dispose?.()}function nf(i,t,e={}){let{theme:n,lowQuality:s=!1,viewMode:r,preserveDrawingBuffer:o=!1,editable:a=!1,onPick:l=()=>{},onMoveFurniture:c=()=>{},onLightToggle:h=()=>{},onFloorChange:u=()=>{},onProject:d}=e,f=Us(t),x=typeof d=="function",_=new io({canvas:i,antialias:!s,alpha:x,powerPreference:s?"low-power":"high-performance",preserveDrawingBuffer:o}),p=s,g=!!a;_.setPixelRatio(p?1:Math.min(window.devicePixelRatio||1,2)),_.toneMapping=Zi,_.shadowMap.enabled=!0,_.shadowMap.type=Yi,_.shadowMap.autoUpdate=!1;let w=new Ws,y=new rn(26,1,.2,200),b=n||f.theme||"natural",S=r||f.camera?.mode||"isometric",M=f.floors[0]?.id,m=null,v=null,E=null,R=null,I=new Kt,D=new In;w.add(I);let O=new Map,U=new Map,z=new Map,B=null,N={az:0,el:0,dist:24,zoom:1,target:new L,pan:new L,goal:{az:32,el:48,dist:24,target:new L}},Q=Math.max(1,i.clientWidth||800),W=Math.max(1,i.clientHeight||500),ct=!0,q=!1,lt=!document.hidden,rt=0,kt=0,Pt=3,Wt=!0,J=null,it=!1;function Rt(){return f.floors.find(ht=>ht.id===M)||f.floors[0]}function Zt(){let ht=S==="top";N.goal.az=ht?0:f.camera.azimuth,N.goal.el=ht?89:f.camera.elevation,N.zoom=ht?1.08:f.camera.zoom,N.pan.set(0,0,0),N.az-=Math.round((N.az-N.goal.az)/360)*360,Gt()}function Ft(){H0(I),E?.dispose(),R?.key.shadow.dispose()}function tt(){let ht=x&&!g,Jt=Oi[b]||Oi.natural;w.background=ht?null:new Bt(Jt.background),y.fov=ht?14:26,y.updateProjectionMatrix();let $t=Jt;ht&&Jt.id==="natural"?$t={...Jt,skyColor:"#f1f6ff",skyIntensity:1.22,keyColor:"#fff4df",keyIntensity:2.04,fillIntensity:.59,exposure:1.07}:ht&&Jt.id==="night"&&($t={...Jt,skyColor:"#b0c5df",skyIntensity:.52,keyColor:"#becfe2",keyIntensity:.62,fillIntensity:.19,exposure:.97}),_.toneMappingExposure=$t.exposure,R.applyTheme($t),Wt=!0}function ne(ht,Jt){ht.applyState(Jt),x&&!g&&(ht.pointLight.intensity*=3)}function gt({keepCamera:ht=!1,floorId:Jt=f.floors[0]?.id}={}){Dt(),ht||(M=Jt,m=v=null,z.clear()),Ft(),I.clear(),R&&(w.remove(R.sky,R.key,R.key.target,R.fill),R=null);let $t=Oi[b]||Oi.natural;E=new Fh(b,f.materials,p),R=z0(w,$t,f.bounds,{lowQuality:p}),tt(),O=new Map,U=new Map;for(let te=0;te<f.floors.length;te++){let le=f.floors[te],ge=new Kt;ge.position.y=le.elevation;let en=U0(le,E,{isGroundFloor:te===0,interiorCutHeight:le.interiorWallHeight??null}),Ze=B0(le.furniture,E);ge.add(en.group,Ze.group);let xn=[];for(let dn of le.deviceAnchors||[]){if(dn.kind!=="light")continue;let Le=new Oh(dn,le.height,le.rooms.find(es=>es.id===dn.roomId)),An=z.get(dn.id);An&&ne(Le,An),ge.add(Le.group),U.set(dn.id,Le),xn.push(Le)}I.add(ge),O.set(le.id,{floor:le,group:ge,arch:en,furn:Ze,floorLights:xn})}O.has(M)||(M=f.floors[0]?.id),new qe().setFromObject(I).getBoundingSphere(D),B=new Kt,B.visible=!1,I.add(B),bt(),Mt(),ht?Gt():Zt(),k(1,!0),Wt=!0,se(3)}function Mt(){let ht=Rt();if(ht){for(let[Jt,$t]of O){$t.group.visible=$t.floor.elevation<=ht.elevation+.001;for(let te of $t.floorLights)te.group.visible=Jt===ht.id;$t.arch.setCutawayEnabled(S!=="top")}Wt=!0}}function bt(){if(!B||(H0(B),B.clear(),B.visible=!1,!v))return;let ht=O.get(M);if(!ht)return;let Jt=Oi[b]||Oi.natural,$t=new si({color:Jt.selectionColor});if(v.kind==="furniture"){let te=ht.furn.byId.get(v.id);if(!te)return;let le=te.userData.dimensions||{width:.8,depth:.8,height:.7},ge=.08,en=new Xo(new be(le.width+ge,.04,le.depth+ge)),Ze=new gi(en,$t);Ze.position.set(te.position.x,ht.floor.elevation+.03,te.position.z),Ze.rotation.y=te.rotation.y,B.add(Ze),B.visible=!0}else if(v.kind==="room"){let te=ht.floor.rooms.find(en=>en.id===v.id);if(!te||te.polygon.length<3)return;let le=te.polygon.map(([en,Ze])=>new L(en,ht.floor.elevation+.03,Ze));le.push(le[0].clone());let ge=new _e().setFromPoints(le);B.add(new Wr(ge,$t)),B.visible=!0}}let It=new L,K=new L,Tt=new L,xt=new L;function Vt(ht,Jt){let $t=xo(ht),te=xo(Jt);It.set(-Math.sin($t)*Math.cos(te),-Math.sin(te),-Math.cos($t)*Math.cos(te)),K.set(Math.cos($t),0,-Math.sin($t)),Tt.crossVectors(K,It)}function Gt(){let ht=Rt();if(!ht)return;let Jt=ht.elevation,$t=ht.height,te=ht.bounds,le=x&&!g?.91:.76;if(m){let Le=ht.rooms.find(An=>An.id===m);Le&&(te=Le.bounds,le=.78)}let ge=new qe(new L(te.minX-.35,Jt-.15,te.minZ-.35),new L(te.maxX+.35,Jt+$t*.9,te.maxZ+.35)),en=ge.getCenter(new L);Vt(N.goal.az,N.goal.el);let Ze=Math.tan(xo(y.fov/2))*le,xn=Ze*y.aspect,dn=2;for(let Le=0;Le<8;Le++){xt.set(Le&1?ge.max.x:ge.min.x,Le&2?ge.max.y:ge.min.y,Le&4?ge.max.z:ge.min.z).sub(en);let An=xt.dot(It);dn=Math.max(dn,Math.abs(xt.dot(K))/xn-An,Math.abs(xt.dot(Tt))/Ze-An)}N.goal.dist=dn*N.zoom,N.goal.target.copy(en).add(N.pan)}function k(ht,Jt=!1){let $t=Jt?1:1-Math.exp(-ht*8),te=N.goal,le=Math.abs(te.az-N.az)+Math.abs(te.el-N.el)+Math.abs(te.dist-N.dist)*2+N.target.distanceTo(te.target)*4;N.az+=(te.az-N.az)*$t,N.el+=(te.el-N.el)*$t,N.dist+=(te.dist-N.dist)*$t,N.target.lerp(te.target,$t),Vt(N.az,N.el);let ge=N.dist+xt.copy(D.center).sub(N.target).dot(It),en=fr((ge-D.radius)*.5,.2,8),Ze=Math.max(200,Math.ceil(N.dist/100)*200,ge+D.radius+1);(y.near!==en||y.far!==Ze)&&(y.near=en,y.far=Ze,y.updateProjectionMatrix()),y.position.copy(N.target).addScaledVector(It,-N.dist),y.up.set(0,1,0),y.lookAt(N.target);let xn=xo(N.az);if(S!=="top")for(let{arch:Le}of O.values())Le.setViewDirection(Math.sin(xn),Math.cos(xn),Jt,g?90:N.el);let dn=Rt();return R?.followAzimuth(xn,dn?.elevation||0),(Jt||le<=.002)&&(J===null||Math.abs(J-N.az)>.01)&&(Wt=!0),le>.002}function se(ht=2){it||(Pt=Math.max(Pt,ht),lt&&!rt&&(kt=performance.now(),rt=requestAnimationFrame(P)))}function Z(){if(!(it||q)&&(Wt&&(_.shadowMap.needsUpdate=!0,J=N.az,Wt=!1),_.render(w,y),x)){let ht=[];for(let $t of O.get(M)?.floorLights||[])xt.setFromMatrixPosition($t.group.matrixWorld).project(y),Math.abs(xt.x)<=1&&Math.abs(xt.y)<=1&&Math.abs(xt.z)<=1&&ht.push({id:$t.anchor.id,x:(1+xt.x)/2,y:(1-xt.y)/2});let Jt=(Rt()?.rooms||[]).map(({id:$t,centroid:[te,le]})=>({id:$t,...nt(te,1.24,le)}));d(ht,N.az,Jt)}}function P(ht){if(rt=0,it||!lt)return;let Jt=Math.min(.05,Math.max(.001,(ht-kt)/1e3));kt=ht;let $t=k(Jt,!1);for(let{arch:te}of O.values()){let le=te.update(Jt);le&&($t=!0),le==="stopped"&&(Wt=!0)}($t||Pt>0||Wt)&&(Z(),Pt=Math.max(0,Pt-1)),lt&&($t||Pt>0)&&(rt=requestAnimationFrame(P))}function T(){if(it||q)return;let ht=i.getBoundingClientRect(),Jt=Math.round(ht.width),$t=Math.round(ht.height);(!Jt||!$t||Jt!==Q||$t!==W)&&Dt(),!(!Jt||!$t)&&(Wt=!0,Q=Jt,W=$t,_.setPixelRatio(p?1:Math.min(window.devicePixelRatio||1,2)),_.setSize(Jt,$t,!1),y.aspect=Jt/$t,y.updateProjectionMatrix(),Gt(),k(1,!0),Z())}let F=new Qs,G=new Ct,Y=new Xn(new L(0,1,0),0),wt=new L,vt=Y.clone();function nt(ht,Jt,$t){return xt.set(ht,(Rt()?.elevation??0)+(Jt??0),$t).project(y),{x:(1+xt.x)/2,y:(1-xt.y)/2}}function dt(ht,Jt,$t=0){return G.set(2*ht-1,1-2*Jt),F.setFromCamera(G,y),vt.constant=-((Rt()?.elevation??0)+$t),F.ray.intersectPlane(vt,xt)?[xt.x,xt.z]:[NaN,NaN]}let X=null,yt=null,ft=new Map,at=null;function Et(){X=null,yt&&(yt.node.position.copy(yt.original),yt=null,bt(),Wt=!0,se(2)),i.style.cursor="grab"}function Dt(){for(let ht of ft.keys())i.hasPointerCapture?.(ht)&&i.releasePointerCapture(ht);ft.clear(),at=null,Et()}function ie(ht){ft.has(ht.pointerId)&&Dt()}function V(ht){let Jt=i.getBoundingClientRect();G.set((ht.clientX-Jt.left)/Jt.width*2-1,-((ht.clientY-Jt.top)/Jt.height)*2+1),F.setFromCamera(G,y)}function zt(ht){V(ht);let Jt=O.get(M);if(!Jt)return null;let $t=[...g?[]:Jt.floorLights.map(le=>le.hit),...Jt.furn.group.children,...Jt.arch.roomMeshes],te=F.intersectObjects($t,!0);for(let le of te)if(!le.object.userData?.isContactShadow&&le.object.userData?.kind)return le.object.userData;return null}let pt=ht=>{if(it||q)return;if(ft.size>=2){Dt();return}if(i.setPointerCapture?.(ht.pointerId),ft.set(ht.pointerId,{x:ht.clientX,y:ht.clientY}),ft.size===2){let[$t,te]=[...ft.values()];at={dist:Math.hypot(te.x-$t.x,te.y-$t.y)||1,zoom:N.zoom},Et();return}if(g&&v?.kind==="furniture"&&ht.button===0&&!ht.shiftKey){let $t=zt(ht);if($t?.kind==="furniture"&&$t.id===v.id){let te=Rt();if(Y.constant=-(te?.elevation||0),V(ht),F.ray.intersectPlane(Y,wt)){let ge=O.get(M)?.furn.byId.get(v.id);if(ge){yt={id:v.id,node:ge,original:ge.position.clone(),x:ht.clientX,y:ht.clientY,offsetX:ge.position.x-wt.x,offsetZ:ge.position.z-wt.z,moved:!1},i.style.cursor="move";return}}}}let Jt=ht.button===1||ht.button===2||ht.shiftKey;X={x:ht.clientX,y:ht.clientY,az:N.goal.az,el:N.goal.el,panX:N.pan.x,panZ:N.pan.z,isPan:Jt,moved:!1}},Lt=ht=>{if(!ft.has(ht.pointerId))return;if(ft.set(ht.pointerId,{x:ht.clientX,y:ht.clientY}),at&&ft.size>=2){let[te,le]=[...ft.values()],ge=Math.hypot(le.x-te.x,le.y-te.y)||1;N.zoom=fr(at.zoom*(at.dist/ge),.35,2.2),Gt(),se();return}if(yt){if(!yt.moved&&Math.hypot(ht.clientX-yt.x,ht.clientY-yt.y)<=4)return;if(V(ht),F.ray.intersectPlane(Y,wt)){let te=Math.round((wt.x+yt.offsetX)*20)/20,le=Math.round((wt.z+yt.offsetZ)*20)/20;yt.node.position.x=te,yt.node.position.z=le,yt.moved=!0,bt(),Wt=!0,se()}return}if(!X)return;let Jt=ht.clientX-X.x,$t=ht.clientY-X.y;if(!X.moved&&Math.hypot(Jt,$t)>4&&(X.moved=!0,i.style.cursor="grabbing"),!!X.moved){if(X.isPan||S==="top"){let te=N.dist*Math.tan(xo(y.fov/2))*2/Math.max(1,W),le=xo(N.az);N.pan.x=X.panX-(Math.cos(le)*Jt+Math.sin(le)*$t)*te,N.pan.z=X.panZ-(-Math.sin(le)*Jt+Math.cos(le)*$t)*te}else N.goal.az=X.az-Jt*.38,N.goal.el=fr(X.el+$t*.3,10,88.5);Gt(),se()}},Ht=ht=>{if(!ft.delete(ht.pointerId))return;if(ft.size<2&&(at=null),yt){let te=yt;yt=null,i.style.cursor="grab",te.moved&&!te.node.position.equals(te.original)&&c({id:te.id,position:[Math.round(te.node.position.x*100)/100,Math.round(te.node.position.z*100)/100]});return}if(!X)return;let Jt=X.moved||X.isPan||Math.hypot(ht.clientX-X.x,ht.clientY-X.y)>4;if(X=null,i.style.cursor="grab",Jt)return;let $t=zt(ht);if($t?.kind==="light"){h($t.id);return}g&&($t?.kind==="furniture"||$t?.kind==="room")?v={kind:$t.kind,id:$t.id}:v=null,bt(),l($t),se()},At=ht=>{ht.preventDefault(),N.zoom=fr(N.zoom*Math.exp(ht.deltaY*.0012),.35,2.2),Gt(),se()},jt=ht=>ht.preventDefault(),Qt=()=>{lt=!it&&ct&&!document.hidden&&!q,lt?se(2):Dt()},Ce=()=>{let ht=lt;Qt(),!ht&&lt&&T()},Ie=ht=>{ht.preventDefault(),q=!0,Qt(),Ft()},gn=()=>{q=!1,Qt(),gt({keepCamera:!0}),T(),se(3)};i.style.cursor="grab",i.addEventListener("pointerdown",pt),i.addEventListener("pointermove",Lt),i.addEventListener("pointerup",Ht),i.addEventListener("pointercancel",Dt),i.addEventListener("lostpointercapture",ie),i.addEventListener("webglcontextlost",Ie),i.addEventListener("webglcontextrestored",gn),i.addEventListener("wheel",At,{passive:!1}),i.addEventListener("contextmenu",jt),typeof document<"u"&&document.addEventListener("visibilitychange",Ce);let _n=null,ki=null;typeof ResizeObserver<"u"&&(_n=new ResizeObserver(()=>T()),_n.observe(i)),typeof IntersectionObserver<"u"&&(ki=new IntersectionObserver(([ht])=>{ct=ht.isIntersecting,Ce()}),ki.observe(i));try{gt({floorId:e.floorId}),T()}catch(ht){throw mr(),ht}return{project:nt,unproject:dt,get plan(){return f},get theme(){return b},get viewMode(){return S},get floorId(){return M},get selected(){return v},setPlan(ht,{keepCamera:Jt=ht.id===f.id}={}){f=Us(ht),gt({keepCamera:Jt}),T()},setTheme(ht){!Oi[ht]||ht===b||(b=ht,gt({keepCamera:!0}))},setLowQuality(ht){p=!!ht,_.setPixelRatio(p?1:Math.min(window.devicePixelRatio||1,2)),gt({keepCamera:!0})},setViewMode(ht,{instant:Jt=!1}={}){Dt(),S=ht==="top"?"top":"isometric",Zt(),Mt(),Jt?(k(1,!0),Z()):se(4)},setFloor(ht){!O.has(ht)||ht===M||(Dt(),N.pan.set(0,0,0),M=ht,m=null,v=null,Mt(),bt(),Gt(),u(ht),se(4))},focusRoom(ht){Dt(),m=ht||null,N.pan.set(0,0,0),Gt(),se(4)},setSelected(ht){yt&&(ht?.kind!=="furniture"||ht.id!==yt.id)&&Dt(),v=ht,bt(),se(2)},setEditable(ht){let Jt=g!==!!ht;if(Jt&&Dt(),g=!!ht,Jt&&x){tt();for(let[$t,te]of U)z.has($t)&&ne(te,z.get($t));Gt(),k(1,!0)}se(2),!g&&v?.kind==="furniture"&&(v=null,bt(),se(2))},setLightState(ht,Jt){z.set(ht,Jt);let $t=U.get(ht);$t&&(ne($t,Jt),se(2))},resetView(){Dt(),m=null,Zt(),se(4)},zoomBy(ht){it||!Number.isFinite(ht)||ht<=0||(Dt(),N.zoom=fr(N.zoom/ht,.35,2.2),Gt(),se())},setCamera({azimuth:ht,elevation:Jt,zoom:$t}={},te=!0){Number.isFinite(ht)&&(N.goal.az=ht),Number.isFinite(Jt)&&(N.goal.el=fr(Jt,8,89.2)),Number.isFinite($t)&&(N.zoom=fr($t,.35,2.2)),Gt(),te?(k(1,!0),Z()):se(4)},renderSnapshot(ht="image/png"){return k(1,!0),Wt=!0,Z(),i.toDataURL(ht)},resize:T,dispose:mr};function mr(){it||(it=!0,Dt(),lt=!1,rt&&cancelAnimationFrame(rt),_n?.disconnect(),ki?.disconnect(),i.removeEventListener("pointerdown",pt),i.removeEventListener("pointermove",Lt),i.removeEventListener("pointerup",Ht),i.removeEventListener("pointercancel",Dt),i.removeEventListener("lostpointercapture",ie),i.removeEventListener("webglcontextlost",Ie),i.removeEventListener("webglcontextrestored",gn),i.removeEventListener("wheel",At),i.removeEventListener("contextmenu",jt),typeof document<"u"&&document.removeEventListener("visibilitychange",Ce),Ft(),_.dispose())}}var V0=`#hc-switchboard{
  container:hc / size;position:relative;width:100%;height:100%;min-width:0;min-height:0;
  font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue","PingFang SC","Microsoft YaHei",sans-serif;
  line-height:1.25;font-size:14px;font-weight:400;text-align:left;

  color-scheme:light;
  --signal:#ff571d;
  --paper:#eeefed;--desk:#e2e4e3;--porcelain:#fafaf9;--surface:#f7f8f7;
  --ink:#1e211f;--secondary-ink:#5d625d;--stroke:#d6d8d5;--line:#e3e4e2;
  --side:0px;--left:0px;--safe-top:0px;--safe-bottom:0px;
  --sides:calc(var(--side) + var(--left));
  color:var(--ink);isolation:isolate;
}
#hc-switchboard.dark{
  color-scheme:dark;
  --paper:#212429;--desk:#191c21;--porcelain:#2c3035;--surface:#272b30;
  --ink:#f4f4f3;--secondary-ink:#afb4b8;--stroke:#41454b;--line:#3d4147;
}
#hc-switchboard[data-theme=architectural]{--paper:#fff;--desk:#eeefef;--surface:#fafafa}
#hc-switchboard *{box-sizing:border-box}
#hc-switchboard [hidden]{display:none!important}
#hc-switchboard :is(h1,h2,aside,main,section,header,nav){margin:0;padding:0;color:inherit;font-family:inherit;line-height:inherit;min-width:0}
#hc-switchboard button{cursor:pointer;margin:0;padding:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;border:0;appearance:none;display:inline-flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:opacity .16s,transform .16s;flex-shrink:0;box-shadow:none;user-select:none}
#hc-switchboard button:active{opacity:.69}
#hc-switchboard svg{display:block;flex:none}
#hc-switchboard .hc-product{display:grid;position:relative;isolation:isolate;overflow:hidden;grid-template-columns:minmax(0,1fr) calc(clamp(290px,32cqw,360px) + var(--side));height:100%;grid-template-rows:minmax(0,1fr);background:var(--paper);font-variant-numeric:tabular-nums}
#hc-switchboard .hc-home{display:grid;position:relative;grid-template-rows:auto minmax(0,1fr) auto;min-height:0;--pad:clamp(23px,3.7cqw,52px);background:radial-gradient(ellipse 84% 78% at 47% 35%,var(--paper) 11%,var(--desk) 100%)}
#hc-switchboard .hc-head{display:flex;align-items:center;gap:6px;padding:calc(var(--safe-top) + var(--pad) * .88) calc(var(--pad) - 10px) 0 calc(var(--pad) + var(--left));z-index:2}
#hc-switchboard .hc-title h2{font-size:clamp(25px,3.2cqw,38px);font-weight:620;letter-spacing:.02em;line-height:1.18}
#hc-switchboard .hc-status{letter-spacing:.01em}
#hc-switchboard .hc-tools{display:flex;align-items:center;margin-top:-3px}
#hc-switchboard .hc-tools button,#hc-switchboard .hc-zoom button,#hc-switchboard .hc-tray header button{width:44px;height:44px;border-radius:50%}
#hc-switchboard .hc-tools [data-view]{color:var(--secondary-ink)}
#hc-switchboard .hc-tools [data-view][aria-pressed=true]{color:var(--ink);background:var(--porcelain);box-shadow:0 1px 3px #1113,0 3px 9px #12161a0b}
#hc-switchboard .hc-tools [aria-pressed=true] svg{stroke-width:1.75}
#hc-switchboard .hc-tools>span{height:17px;width:1px;background:color-mix(in srgb,var(--ink) 18%,transparent);margin:0 8px}
#hc-switchboard .hc-field{position:relative;min-height:0}
#hc-switchboard .hc-render{position:absolute;inset:0;user-select:none;touch-action:none}
#hc-switchboard .hc-render canvas,#hc-switchboard .hc-surface,#hc-switchboard .hc-points{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
#hc-switchboard .hc-render canvas{display:block;cursor:grab;filter:drop-shadow(0 14px 12px #20252924)}
#hc-switchboard .hc-points{pointer-events:none}
#hc-switchboard .hc-pin{position:absolute;transform:translate(-50%,-50%);width:44px;height:44px;border-radius:50%;pointer-events:auto}
#hc-switchboard .hc-pin i{display:block;position:relative;width:calc(14px * var(--size,1));height:calc(14px * var(--size,1));border-radius:50%;background:#454947aa;box-shadow:inset 0 0 0 1.5px #fff,0 1px 5px #0006;transition:background .15s,transform .24s,box-shadow .2s}
#hc-switchboard .hc-pin[data-lit=true] i{background:var(--signal);box-shadow:inset 0 0 0 2px #fff,0 2px 6px #0003,0 0 16px #ffc471}
#hc-switchboard .hc-pin[aria-pressed=true]{z-index:2}
#hc-switchboard .hc-pin[aria-pressed=true] i{transform:scale(1.22)}
#hc-switchboard .hc-pin[aria-pressed=true] i:before{content:"";position:absolute;inset:-5px;border:1.5px solid #fff;border-radius:50%;box-shadow:0 2px 6px #32201129}
#hc-switchboard .hc-corners{position:absolute;left:calc(var(--left) + var(--pad) - 5px);right:calc(var(--pad) - 8px);bottom:20px;display:flex;justify-content:space-between;align-items:center;pointer-events:none}
#hc-switchboard .hc-corners button{pointer-events:auto}
#hc-switchboard .hc-north{width:46px;height:46px}
#hc-switchboard .hc-north svg{width:100%;height:100%}
#hc-switchboard .hc-zoom{display:flex;align-items:center}
#hc-switchboard .hc-title{min-width:0;flex:1;position:relative;overflow:hidden}
#hc-switchboard .hc-title h2,#hc-switchboard .hc-status{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#hc-switchboard .hc-title:has(.hc-plan:not([hidden])) h2:after{content:"";display:inline-block;width:7px;height:7px;border:solid currentColor;border-width:0 1.6px 1.6px 0;transform:translateY(-5px) rotate(45deg);margin-left:10px}
#hc-switchboard .hc-plan{opacity:0;position:absolute;inset:0;width:100%;height:100%;cursor:pointer}
#hc-switchboard .hc-title:focus-within{outline:2px solid var(--signal);outline-offset:-2px}
#hc-switchboard .hc-sub{margin-top:5px;font-size:13px;display:flex;align-items:center;white-space:nowrap;color:var(--secondary-ink);min-width:0}
#hc-switchboard .hc-hint:not(:empty){margin-inline-end:.7em}
#hc-switchboard .hc-menu{width:38px;height:44px;margin-left:-10px}
#hc-switchboard .hc-options{position:absolute;top:100%;right:calc(var(--pad) + var(--home-right));padding:5px;background:var(--porcelain);border-radius:12px;box-shadow:0 8px 36px #0002;max-height:65cqh;overflow:auto}
#hc-switchboard .hc-options button{display:flex;width:100%;padding:0 15px;min-height:44px;gap:8px;border-radius:8px;justify-content:start}
#hc-switchboard .hc-options button:is(:hover,[aria-pressed=true]){background:var(--stroke)}
#hc-switchboard .hc-home{--home-right:0px;--pad:clamp(18px,3.2cqw,46px)}
#hc-switchboard .hc-head{position:relative;padding-right:calc(var(--home-right) + var(--pad) - 10px);z-index:5}
#hc-switchboard .hc-corners{right:calc(var(--home-right) + var(--pad) - 8px);bottom:6px}
#hc-switchboard .hc-fallback{display:grid;place-items:center;height:100%;padding:16px;color:var(--secondary-ink);text-align:center}
#hc-switchboard .hc-nav{display:flex;align-items:center;gap:4px;min-width:0;margin:0 calc(var(--home-right) + var(--pad)) 0 calc(var(--left) + var(--pad));border-top:1px solid var(--stroke);padding-bottom:var(--safe-bottom)}
#hc-switchboard .hc-floor{font:inherit;color:inherit;background:var(--porcelain);border:1px solid var(--stroke);border-radius:7px;max-width:32%;height:38px}
#hc-switchboard .hc-rooms{display:flex;flex:1;min-width:0;overflow-x:auto;scrollbar-width:none;overscroll-behavior-x:contain}
#hc-switchboard .hc-rooms::-webkit-scrollbar{display:none}
#hc-switchboard .hc-rooms button{height:clamp(62px,10cqh,94px);gap:9px;position:relative;font-weight:500;flex:1 0 auto;padding:0 17px}
#hc-switchboard .hc-rooms button span{max-width:140px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#hc-switchboard .hc-rooms button+button:before{content:"";position:absolute;left:0;width:1px;height:20px;background:var(--stroke)}
#hc-switchboard .hc-rooms button[aria-pressed=true] svg{color:var(--signal);stroke-width:1.9}
#hc-switchboard .hc-rooms button[aria-pressed=true]:after{content:"";position:absolute;width:32px;height:2px;top:0;background:var(--signal)}
#hc-switchboard :is(button,select,input):focus-visible{outline:2px solid var(--signal);outline-offset:-2px}
#hc-switchboard :is(.hc-expanded,.hc-empty-plan){grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr)}
#hc-switchboard :is(.hc-expanded,.hc-empty-plan) .hc-control{display:none}
#hc-switchboard :is(.hc-expanded,.hc-empty-plan) .hc-home{--home-right:var(--side)}
#hc-switchboard .hc-options .hc-show-lights{display:none}
/* Leave room for full room labels before falling back to horizontal scrolling. */
@container hc (min-width:961px) and (min-height:591px) {
  #hc-switchboard .hc-product:not(.hc-groups) .hc-rooms:has(button:nth-child(8)) button{gap:6px;padding-inline:clamp(6px,.75cqw,12px)}
  #hc-switchboard:lang(en) .hc-product:not(.hc-groups) .hc-rooms:has(button:nth-child(8)) button{flex-direction:column;gap:4px;padding-inline:6px;font-size:13px}
}
@container hc (max-width:687px) and ((min-height:421px) or (max-width:559px)) {
  #hc-switchboard .hc-product:where(:not(.hc-groups)){grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto}
  #hc-switchboard .hc-product:where(:not(.hc-groups)) .hc-home{--home-right:var(--side)}
  #hc-switchboard .hc-product:where(:not(.hc-groups)) .hc-nav{padding-bottom:0}
}
@container hc (max-width:960px) or (max-height:590px) {
  #hc-switchboard .hc-home{--pad:16px}
  #hc-switchboard .hc-title h2{font-size:23px}
  #hc-switchboard .hc-sub{font-size:12px;margin-top:4px}
  #hc-switchboard .hc-tools>span{margin:0 4px}
  #hc-switchboard .hc-rooms button{flex-direction:column;gap:4px;height:59px;font-size:12px;min-width:61px;padding:0 11px}
  #hc-switchboard .hc-rooms button span{max-width:100px}
  #hc-switchboard .hc-corners{bottom:0}
  #hc-switchboard .hc-north{width:40px;height:40px}
}
@container hc (max-width:520px) or (max-height:420px) or ((min-width:688px) and (max-width:804px)) {
  #hc-switchboard .hc-head{gap:1px}
  #hc-switchboard .hc-tools button,#hc-switchboard .hc-menu{width:36px;height:42px}
  #hc-switchboard .hc-tools>span{margin:0 2px}
  #hc-switchboard .hc-tools button svg{width:19px}
  #hc-switchboard .hc-menu{margin-right:3px}
}
@container hc (max-width:359px) or (max-height:420px) {
  #hc-switchboard .hc-home{--pad:10px}
  #hc-switchboard .hc-tools button,#hc-switchboard .hc-menu{width:31px;height:36px}
  #hc-switchboard .hc-head{padding-right:var(--home-right)}
  #hc-switchboard .hc-title h2{font-size:19px}
  #hc-switchboard .hc-sub{font-size:11px}
  #hc-switchboard .hc-title:has(.hc-plan:not([hidden])) h2:after{margin-left:6px;width:5px;height:5px}
  #hc-switchboard .hc-menu{margin-left:-6px}
  #hc-switchboard .hc-rooms button{min-width:53px}
}
@container hc (max-width:520px) and (min-height:461px) {
  #hc-switchboard .hc-rooms button{flex-basis:20%;min-width:48px;padding-inline:4px}
  #hc-switchboard .hc-rooms button span{max-width:100%}
}
@container hc (max-height:460px) {
  #hc-switchboard .hc-rooms button{height:40px}
  #hc-switchboard .hc-rooms button svg{display:none}
  #hc-switchboard .hc-zoom button,#hc-switchboard .hc-north{width:34px;height:34px}
}
/* Keep short labels on screen beside the dial. Long names can still scroll. */
@container hc (min-width:688px) and (max-width:960px) {
  #hc-switchboard .hc-product:not(.hc-groups) .hc-rooms:has(button:nth-child(8)) button{min-width:48px;padding-inline:7px}
}
@container hc (height > 285px) {
  #hc-switchboard .hc-lights-only{display:none}
}
@container hc (max-height:285px) {
  #hc-switchboard .hc-product{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr)}
  #hc-switchboard .hc-product .hc-control{display:contents}
  #hc-switchboard .hc-product .hc-control :is(.hc-device,.hc-channels,.hc-empty),#hc-switchboard .hc-tools .hc-expand{display:none}
  #hc-switchboard .hc-options .hc-show-lights{display:flex}
  #hc-switchboard .hc-product .hc-home{--home-right:var(--side)}
}
@media (prefers-reduced-motion: reduce) {
  #hc-switchboard *{transition:none!important}
}

/* Room controls share the scene, theme, safe areas and camera tools with the
   single-light board. The side panel becomes a shelf on narrow displays. */
#hc-switchboard .hc-groups{
  --tag-bg:#ffffffed;--lit-ink:#c74413;--segment:#e4e7e4;
  --panel-width:clamp(338px,29cqw,406px);
  grid-template-columns:minmax(0,1fr) calc(var(--panel-width) + var(--side));
}
#hc-switchboard.dark .hc-groups{--tag-bg:#2c3035f0;--lit-ink:#ff8451;--segment:#303539}
#hc-switchboard .hc-groups .hc-home{--home-right:0px}
#hc-switchboard .hc-groups .hc-head{padding-top:calc(var(--safe-top) + clamp(17px,3.6cqh,46px));padding-right:calc(var(--pad) + var(--home-right))}
#hc-switchboard .hc-groups .hc-title h2{font-size:clamp(26px,2.65cqw,39px);font-weight:650}
#hc-switchboard .hc-groups .hc-picker,#hc-switchboard .hc-groups .hc-overview{
  max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;text-align:left;
}
#hc-switchboard .hc-groups .hc-picker:enabled{padding-right:20px;position:relative}
#hc-switchboard .hc-groups .hc-picker:enabled:after{
  position:absolute;right:3px;top:39%;content:"";width:7px;height:7px;border:solid currentColor;
  border-width:0 1.7px 1.7px 0;transform:rotate(45deg)
}
#hc-switchboard .hc-groups .hc-overview{flex-shrink:1;min-width:0;line-height:1.45}
#hc-switchboard .hc-groups :is(.hc-picker,.hc-overview):disabled{cursor:default;opacity:1}
#hc-switchboard .hc-groups .hc-sub{margin-top:3px}
#hc-switchboard .hc-groups .hc-options{max-width:calc(100% - var(--pad) * 2 - var(--left) - var(--home-right));width:max-content}
#hc-switchboard .hc-groups .hc-plan{opacity:1;position:static;height:42px;max-width:min(225px,100%);font:inherit;color:inherit;background:var(--surface);border:1px solid var(--stroke);border-radius:9px;padding:0 9px}
#hc-switchboard .hc-groups .hc-tools{margin-top:0;--size:42px;gap:8px}
#hc-switchboard .hc-groups .hc-tools>span{display:none}
#hc-switchboard .hc-groups .hc-tools button{background:var(--tag-bg);height:var(--size);width:var(--size);box-shadow:0 1px 3px #171e1914,0 0 0 .6px #1111}
#hc-switchboard .hc-groups .hc-tools svg{width:18px;height:18px}
#hc-switchboard .hc-groups .hc-tools [data-view]{
  height:var(--size);width:calc(var(--size) + 15px);font-size:14px;font-weight:560;color:var(--secondary-ink);
  border-radius:12px 0 0 12px;box-shadow:none;background:var(--segment);border:4px solid var(--segment);
}
#hc-switchboard .hc-groups .hc-tools [data-view=top]{margin-left:-8px;border-radius:0 12px 12px 0}
#hc-switchboard .hc-groups .hc-tools [data-view][aria-pressed=true]{
  color:var(--ink);background:var(--porcelain);border-radius:13px;font-weight:680;
  box-shadow:inset 0 0 0 1px #171e1910,inset 0 -1px 1px #171e190a;
}
#hc-switchboard .hc-groups .hc-tools [data-view]:first-of-type[aria-pressed=true]{box-shadow:inset 0 0 0 1px #171e1910,6px 0 0 var(--segment)}
#hc-switchboard .hc-groups .hc-tools [data-view=top][aria-pressed=true]{box-shadow:inset 0 0 0 1px #171e1910,-6px 0 0 var(--segment)}
#hc-switchboard .hc-groups .hc-rooms{gap:clamp(9px,1.65cqw,28px)}
@container hc (min-width:1131px){
  #hc-switchboard .hc-groups .hc-rooms:has(button:nth-child(8)){gap:clamp(8px,.85cqw,14px)}
}
#hc-switchboard .hc-groups .hc-rooms button{
  flex:0 0 auto;flex-direction:row;gap:7px;min-width:40px;height:76px;font-size:14px;
  border-top:2px solid transparent;padding:0 3px;
}
#hc-switchboard .hc-groups .hc-rooms button:before,#hc-switchboard .hc-groups .hc-rooms button:after{display:none}
#hc-switchboard .hc-groups .hc-rooms button[aria-pressed=true]{color:var(--lit-ink);border-color:var(--signal);font-weight:630}
#hc-switchboard .hc-groups .hc-rooms button span{max-width:132px}
#hc-switchboard .hc-groups .hc-rooms sup{font-size:11px;color:var(--lit-ink);font-weight:650;align-self:center;margin:-11px 0 0 -4px}
#hc-switchboard .hc-groups .hc-rooms sup:empty{display:none}
#hc-switchboard .hc-guides{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;stroke:var(--tag-bg);stroke-width:1.5;fill:none;stroke-linecap:round;filter:drop-shadow(0 1px 2px #0005)}
#hc-switchboard .hc-layer{
  position:absolute;left:50%;transform:translateX(-50%);padding:0 12px;min-height:34px;gap:7px;border-radius:17px;
  background:var(--tag-bg);box-shadow:0 1px 3px #171e1914;font-size:13px;color:var(--secondary-ink);font-weight:520;white-space:nowrap
}
#hc-switchboard .hc-layer svg{height:16px;width:16px}
#hc-switchboard .hc-tag{
  position:absolute;pointer-events:auto;transform:translate(-50%,-50%);border-radius:17px;min-height:32px;font-size:13px;
  font-weight:570;padding:0 11px;gap:6px;background:var(--tag-bg);color:var(--secondary-ink);box-shadow:0 2px 8px #251a0926,0 0 0 .6px #17171516;
}
#hc-switchboard .hc-tag i{border-radius:50%;background:#898d8c;display:block;width:7px;height:7px}
#hc-switchboard .hc-tag span,#hc-switchboard .hc-pin span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:clamp(90px,15cqw,166px)}
#hc-switchboard .hc-tag[data-lit=true]{color:var(--ink)}
#hc-switchboard .hc-tag[data-lit=true] i{background:var(--signal)}
#hc-switchboard .hc-tag small{font-size:12px;font-weight:620;color:var(--lit-ink)}
#hc-switchboard .hc-tag small:empty{display:none}
#hc-switchboard .hc-pin[data-offline=true] i{background:repeating-linear-gradient(45deg,#555,#555 3px,#ddd 3px,#ddd 5px)}
#hc-switchboard .hc-pin span{position:absolute;pointer-events:none;top:calc(50% + 15px);font-size:12px;padding:4px 8px;line-height:1.3;border-radius:7px;color:var(--ink);background:var(--tag-bg);box-shadow:0 1px 6px #0002}
@media (hover:hover) {
  #hc-switchboard .hc-tag:hover{box-shadow:0 0 0 1.6px var(--signal),0 4px 9px #151c1b2e}
  #hc-switchboard .hc-groups :is(.hc-rooms button,.hc-overview,.hc-picker,.hc-layer):enabled:hover{color:var(--lit-ink)}
}
@container hc (max-width:1130px){
  #hc-switchboard .hc-groups{--panel-width:clamp(262px,32cqw,337px)}
  #hc-switchboard .hc-groups .hc-home{--pad:23px}
  #hc-switchboard .hc-groups .hc-tools{--size:39px}
  #hc-switchboard .hc-groups .hc-tools [data-view]{font-size:13px;width:calc(var(--size) + 10px)}
  #hc-switchboard .hc-groups .hc-rooms{gap:16px}
  #hc-switchboard .hc-groups .hc-rooms button{flex-direction:column;gap:4px;height:65px;font-size:12px}
  #hc-switchboard .hc-groups .hc-rooms svg{width:19px;height:19px}
  #hc-switchboard .hc-groups .hc-rooms sup{position:absolute;top:10px;left:calc(50% + 12px);margin:0}
  #hc-switchboard .hc-tag{font-size:12px;min-height:29px;padding:0 9px;gap:4px}
  #hc-switchboard .hc-tag i{width:6px;height:6px}
}
@container hc (max-width:850px) or (max-height:540px){
  #hc-switchboard .hc-groups .hc-home{--pad:16px}
  #hc-switchboard .hc-groups .hc-head{padding-top:calc(var(--safe-top) + 14px)}
  #hc-switchboard .hc-groups .hc-title h2{font-size:23px}
  #hc-switchboard .hc-groups .hc-tools{--size:36px;gap:5px}
  #hc-switchboard .hc-groups .hc-tools [data-view]{width:calc(var(--size) + 6px);border-width:3px}
  #hc-switchboard .hc-groups .hc-tools [data-view=top]{margin-left:-5px}
  #hc-switchboard .hc-groups .hc-rooms{gap:12px}
  #hc-switchboard .hc-groups .hc-rooms button{height:58px}
  #hc-switchboard .hc-groups .hc-rooms sup{top:6px}
}
@container hc (max-height:540px) and (min-width:601px){
  #hc-switchboard .hc-groups{--panel-width:234px}
}
@container hc ((max-width:710px) and (orientation:portrait)) or (max-width:600px){
  /* Fit a divider, heading and four rows. Count the bottom margin toward
     gesture clearance so the inset doesn't shrink the floor plan twice. */
  #hc-switchboard .hc-groups{
    --shelf-bottom:max(9px,var(--safe-bottom));
    grid-template-columns:minmax(0,1fr);
    grid-template-rows:minmax(0,1fr) calc(clamp(196px,30.4cqh - 9px,269px) + var(--shelf-bottom));
  }
  #hc-switchboard .hc-groups .hc-home{--home-right:var(--side)}
  #hc-switchboard .hc-groups .hc-nav{padding-bottom:0}
  #hc-switchboard .hc-groups .hc-corners{bottom:1px}
  #hc-switchboard .hc-groups .hc-zoom button,#hc-switchboard .hc-groups .hc-north{width:34px;height:35px}
  #hc-switchboard .hc-groups .hc-rooms{gap:10px}
  #hc-switchboard .hc-groups .hc-rooms button{padding:0 1px;gap:3px}
  #hc-switchboard .hc-groups .hc-rooms button span{max-width:100px}
  #hc-switchboard .hc-layer{font-size:12px;min-height:30px}
  #hc-switchboard .hc-tag{font-size:11px;min-height:26px;gap:4px;padding:0 7px}
  #hc-switchboard .hc-tag small{font-size:11px}
}
@container hc (max-width:371px) or (max-height:540px){
  #hc-switchboard .hc-groups .hc-home{--pad:11px}
  #hc-switchboard .hc-groups .hc-head{padding-top:calc(var(--safe-top) + 8px)}
  #hc-switchboard .hc-groups .hc-title h2{font-size:20px}
  #hc-switchboard .hc-groups .hc-picker:enabled{padding-right:14px}
  #hc-switchboard .hc-groups .hc-tools{--size:32px}
  #hc-switchboard .hc-groups .hc-tools [data-view]{width:37px;font-size:12px}
  #hc-switchboard .hc-groups .hc-rooms{gap:9px}
  #hc-switchboard .hc-groups .hc-rooms button{font-size:11px;height:51px;gap:2px}
  #hc-switchboard .hc-groups .hc-rooms svg{width:17px;height:17px}
  #hc-switchboard .hc-layer{font-size:11px;padding:0 8px;min-height:28px}
  #hc-switchboard .hc-layer svg{display:none}
}
@container hc (max-height:525px) and (max-width:600px){
  #hc-switchboard .hc-groups{--shelf-bottom:max(3px,var(--safe-bottom));grid-template-rows:minmax(0,1fr) calc(139px + var(--shelf-bottom))}
}
@container hc (max-height:460px){
  #hc-switchboard .hc-groups .hc-rooms button{height:39px;flex-direction:row}
  #hc-switchboard .hc-groups .hc-rooms sup{position:static;margin:0}
}
#hc-switchboard .hc-groups:is(.hc-expanded,.hc-empty-plan){grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr)}
#hc-switchboard .hc-groups:is(.hc-expanded,.hc-empty-plan) .hc-home{--home-right:var(--side)}
#hc-switchboard .hc-groups:is(.hc-expanded,.hc-empty-plan) .hc-nav{padding-bottom:var(--safe-bottom)}
#hc-switchboard .hc-groups.hc-expanded .hc-control{display:contents}
#hc-switchboard .hc-groups.hc-expanded .hc-control :is(.hc-device,.hc-channels,.hc-empty){display:none}
@container hc (max-height:285px){
  #hc-switchboard .hc-groups{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr)}
  #hc-switchboard .hc-groups .hc-home{--home-right:var(--side)}
  #hc-switchboard .hc-groups .hc-nav{padding-bottom:var(--safe-bottom)}
}
`;var sf=`#hc-switchboard .hc-control{
  --hc-metal-1:#929594;
  --hc-metal-2:#fafbfb;
  --hc-metal-3:#fff;
  --hc-metal-4:#20212439;
  --hc-metal-5:#fff;
  --hc-metal-6:#d5d7d6;
  --hc-metal-7:#fff;
  --hc-metal-8:#232628;
  --hc-metal-9:#cdd0d0;
}
#hc-switchboard:is(.dark,[data-theme="night"]) .hc-control{
  --hc-metal-1:#131619;
  --hc-metal-2:#626568;
  --hc-metal-3:#ffffff18;
  --hc-metal-4:#0007;
  --hc-metal-5:#51575b;
  --hc-metal-6:#282c30;
  --hc-metal-7:#ffffff48;
  --hc-metal-8:#f7f7f5;
  --hc-metal-9:#575d61;
}
#hc-switchboard .hc-control{--inset:clamp(20px,2.8cqw,36px);padding:calc(19px + var(--safe-top,0px)) calc(var(--inset) + var(--side)) calc(11px + var(--safe-bottom,0px)) var(--inset);background:var(--surface);display:flex;flex-direction:column;min-height:0;min-width:0;position:static;box-shadow:-1px 0 #20252e0b}
#hc-switchboard .hc-control .hc-device{display:flex;flex-direction:column;align-items:center;padding-bottom:10px}
#hc-switchboard .hc-control .hc-choice{display:flex;justify-content:space-between;align-items:center;width:calc(100% + 20px);margin:0 -10px 3px;min-width:0}
#hc-switchboard .hc-control .hc-choice button{height:44px;min-width:44px}
#hc-switchboard .hc-control .hc-choice [data-icon]{color:var(--secondary-ink)}
#hc-switchboard .hc-control .hc-name{font-size:18px;font-weight:570;letter-spacing:.02em;gap:6px}
#hc-switchboard .hc-control .hc-dimmer{width:min(clamp(218px,24.6cqw,273px),40cqh);max-width:100%;aspect-ratio:1;position:relative;isolation:isolate;user-select:none;touch-action:none}

#hc-switchboard .hc-control .hc-scale{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#hc-switchboard .hc-control .hc-dial{position:absolute;inset:14.4%;border-radius:50%;display:grid;place-items:center;
background:linear-gradient(159deg,var(--hc-metal-1),var(--hc-metal-2) 70%);
box-shadow:0 1px 1px var(--hc-metal-3),inset 0 1px 3px #1013156b}
#hc-switchboard .hc-control .hc-grip,#hc-switchboard .hc-control .hc-face,#hc-switchboard .hc-control .hc-needle{position:absolute;border-radius:50%}
#hc-switchboard .hc-control .hc-grip{inset:1.3%;background:repeating-conic-gradient(from 0deg,#0002 0 .36deg,#fff3 .69deg 1deg,transparent 1.2deg 1.6deg),linear-gradient(100deg,#757777,#e5e6e3 27%,#858789 65%,#535456 98%);
box-shadow:0 9px 12px var(--hc-metal-4),0 3px 5px #14131347,0 14px 25px #1417171e}
#hc-switchboard .hc-control .hc-face{inset:1.6% 2% 3.3%;display:flex;align-items:center;justify-content:center;background:
repeating-radial-gradient(circle at center,#ffffff09 0 .4px,#00000007 .65px .96px,transparent 1.1px 1.4px),
conic-gradient(from 22deg,#ffffff26,#11151a09,#ffffff40,#18182008,#ffffff07,#fff3,#22271b0b,#ffffff26),
linear-gradient(137deg,var(--hc-metal-5),var(--hc-metal-6));
box-shadow:inset 1px 2px 2px var(--hc-metal-7),inset -1px -2px 2px #161a1d27,inset 0 0 0 1px #fff5,0 1px 3px #12141947}
#hc-switchboard .hc-control .hc-range{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;touch-action:none;cursor:grab}
#hc-switchboard .hc-control .hc-range:active{cursor:grabbing}
#hc-switchboard .hc-control .hc-range:focus-visible{opacity:.001}
#hc-switchboard .hc-control .hc-dimmer:has(input:focus-visible) .hc-dial{outline:2px solid var(--signal);outline-offset:3px}
#hc-switchboard .hc-control .hc-needle{inset:0;transform:rotate(var(--sweep));pointer-events:none}
#hc-switchboard .hc-control .hc-needle i{position:absolute;top:4%;left:calc(50% - 1.6px);height:10.5%;background:var(--signal);width:3.2px;border-radius:3px;box-shadow:0 1px #fff8,inset 0 .75px 1.5px #7a270d5e}
#hc-switchboard .hc-control .hc-measure{font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif;display:flex;align-items:baseline;font-size:min(clamp(42px,5.1cqw,56px),8cqh);font-weight:350;letter-spacing:-.062em;line-height:1;padding-right:3%;pointer-events:none;color:var(--hc-metal-8);white-space:nowrap}
#hc-switchboard .hc-control .hc-measure small{font-size:.405em;font-weight:430;letter-spacing:-.02em;margin-left:.13em}
#hc-switchboard .hc-control .hc-mainpower{position:absolute;bottom:-2%;left:50%;margin-left:-22px;width:44px;height:44px;z-index:1}
#hc-switchboard .hc-control .hc-mainpower[aria-pressed=true]{color:var(--signal)}
#hc-switchboard .hc-control .hc-channels{display:flex;flex-direction:column;flex:1;min-height:0}
#hc-switchboard .hc-control .hc-list-title{display:flex;justify-content:space-between;align-items:center;height:43px;border-bottom:1px solid var(--stroke)}
#hc-switchboard .hc-control .hc-open{font-weight:590;font-size:15px;gap:6px;height:43px}
#hc-switchboard .hc-control .hc-open svg{display:block}
#hc-switchboard .hc-control .hc-list{overflow:auto;min-height:0;flex:1}
#hc-switchboard .hc-control .hc-row{display:flex;align-items:center;gap:5px;position:relative;height:clamp(46px,7.6cqh,59px)}
#hc-switchboard .hc-control .hc-row+.hc-row{border-top:1px solid var(--line)}
#hc-switchboard .hc-control .hc-channel{height:100%;flex:1 1 auto;min-width:0;gap:13px;justify-content:flex-start;font-size:14px;white-space:nowrap}
#hc-switchboard .hc-control .hc-channel svg{color:var(--secondary-ink)}
#hc-switchboard .hc-control .hc-channel .hc-reading{font-size:13px;color:var(--secondary-ink);margin-left:auto;font-variant-numeric:tabular-nums}
#hc-switchboard .hc-control .hc-row[data-current=true] .hc-channel{font-weight:600}
#hc-switchboard .hc-control .hc-row[data-current=true] .hc-channel svg{color:var(--signal)}
#hc-switchboard .hc-control .hc-toggle{width:46px;height:44px;justify-content:flex-end}
#hc-switchboard .hc-control .hc-toggle i{display:block;height:21px;width:35px;border-radius:13px;position:relative;background:var(--hc-metal-9);box-shadow:inset 0 1px 2px #0000000e;transition:background .16s}
#hc-switchboard .hc-control .hc-toggle i:after{content:"";position:absolute;background:#fff;border-radius:50%;width:17px;height:17px;left:2px;top:2px;box-shadow:0 1px 3px #0003;transition:transform .18s ease}
#hc-switchboard .hc-control .hc-toggle[aria-checked=true] i{background:var(--signal)}
#hc-switchboard .hc-control .hc-toggle[aria-checked=true] i:after{transform:translateX(14px)}
#hc-switchboard .hc-control .hc-overlay{position:absolute;z-index:40;background:#11151936;inset:0;display:grid;align-items:center;justify-items:center;backdrop-filter:blur(5px);padding:var(--safe-top,0px) var(--side) var(--safe-bottom,0px) var(--left);grid-template-rows:minmax(0,1fr);grid-template-columns:minmax(0,1fr)}
#hc-switchboard .hc-control .hc-tray{width:min(360px,calc(100% - 24px));max-height:calc(100% - 24px);display:flex;flex-direction:column;background:var(--porcelain);border-radius:22px;padding:12px 22px 8px;box-shadow:0 20px 60px #16181c2e}
#hc-switchboard .hc-control .hc-tray header{display:flex;justify-content:space-between;align-items:center;margin-right:-10px}
#hc-switchboard .hc-control .hc-tray h2{font-size:18px;font-weight:600}
#hc-switchboard .hc-control .hc-tray .hc-row{height:55px}
#hc-switchboard .hc-control .hc-empty{margin:auto;padding:10px 0;line-height:1.5;text-align:center;color:var(--secondary-ink)}
#hc-switchboard .hc-control .hc-name,#hc-switchboard .hc-control .hc-label{min-width:0;flex-shrink:1}
#hc-switchboard .hc-control .hc-name span,#hc-switchboard .hc-control .hc-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#hc-switchboard .hc-control .hc-open svg{width:13px}
#hc-switchboard .hc-control .hc-tray header{flex:none}
#hc-switchboard .hc-control .hc-tray header button{width:44px;height:44px}
#hc-switchboard .hc-control .hc-list,#hc-switchboard .hc-control .hc-tray-list{overflow:auto;min-height:0;overscroll-behavior:contain;scrollbar-width:thin}
#hc-switchboard .hc-control .hc-list-title{flex:none}
#hc-switchboard .hc-control button:disabled{opacity:.44;cursor:default}
#hc-switchboard .hc-control .hc-range:disabled{cursor:default}
#hc-switchboard .hc-control .hc-measure.hc-text{font-size:clamp(12px,1.8cqw,19px);letter-spacing:0}
#hc-switchboard .hc-control .hc-dimmer[data-numeric=false] .hc-needle{display:none}
#hc-switchboard .hc-control :focus-visible{outline:2px solid var(--signal);outline-offset:-2px}

/* Fit more rows without shrinking the switches below a 44px tap target.
   Keep the dial stable when a room filter changes the number of lights. */
@container hc (min-width:688px) and (min-height:590px) {
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-dimmer{max-width:min(100%,clamp(35cqh,100cqh - 440px,40cqh))}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-list{display:flex;flex-direction:column}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-list .hc-row{min-height:44px}
}
@container hc (max-width:687px) and ((min-height:421px) or (max-width:559px)) {
 #hc-switchboard .hc-control:where(:not(.hc-group-control)){flex-direction:row;align-items:center;justify-content:space-between;gap:3.1cqw;--inset:clamp(12px,4.6cqw,24px);padding:14px calc(var(--side) + var(--inset)) calc(14px + var(--safe-bottom,0px)) calc(var(--left) + var(--inset));box-shadow:0 -1px #2127270a}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-device{width:45%;padding:0;align-self:center;display:flex;flex-direction:column;align-items:center;min-width:0}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-choice{order:2;width:calc(100% + 20px);margin:8px -10px -6px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-choice button{min-width:36px;height:41px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-name{font-size:14px;white-space:nowrap}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-dimmer{width:min(100%,195px,26cqh)}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-measure{font-size:min(clamp(27px,8cqw,41px),5.3cqh)}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-mainpower{bottom:-8%;height:40px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-mainpower svg{width:18px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-needle i{width:2.5px;left:calc(50% - 1.25px)}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-channels{align-self:stretch;margin-left:1.1cqw;min-width:0;contain:size}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-list-title{height:41px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-open{font-size:14px;font-weight:580}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-open svg{display:block}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-channel{font-size:13px;gap:4px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-measure.hc-text{font-size:12px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-list .hc-channel svg{display:none}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-list .hc-channel .hc-reading{font-size:12px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-list .hc-toggle{width:40px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-list .hc-toggle i{width:32px;height:20px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-list .hc-toggle i:after{width:16px;height:16px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-list .hc-toggle[aria-checked=true] i:after{transform:translateX(12px)}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-row{height:clamp(44px,7.8cqh,55px);gap:1px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-tray .hc-channel{gap:12px}
}
@container hc (max-width:355px){
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-device{width:43%}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-mainpower{bottom:-10%;height:36px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-name{font-size:13px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-choice button{min-width:32px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-list .hc-channel{letter-spacing:-.02em;font-size:12.5px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-open{gap:3px;font-size:13px}
}

@container hc (max-height:525px) {
 #hc-switchboard .hc-control:where(:not(.hc-group-control)){padding-top:calc(4px + var(--safe-top,0px));padding-bottom:calc(5px + var(--safe-bottom,0px))}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-choice{margin-top:0;margin-bottom:0}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-device{padding-bottom:0}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-mainpower{bottom:-8%;height:39px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-mainpower svg{width:17px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-list-title{height:42px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-row{height:44px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-measure.hc-text{font-size:12px}
}
@container hc (max-height:420px) and (min-width:560px) {
 #hc-switchboard .hc-control:where(:not(.hc-group-control)){--inset:14px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-name{font-size:14px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-device{flex:1;justify-content:center;min-height:0}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-dimmer{width:min(43cqh,calc(100cqh - var(--safe-top,0px) - var(--safe-bottom,0px) - 113px))}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-channels{flex:none}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-list{display:none}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-list-title{justify-content:center;border-top:1px solid var(--stroke);border-bottom:none}
}
@container hc (max-height:420px) and (max-width:559px) {
 #hc-switchboard .hc-control:where(:not(.hc-group-control)){padding-top:4px;padding-bottom:calc(12px + var(--safe-bottom,0px))}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-device{width:100%;flex-direction:row;justify-content:space-between}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-choice{order:0;width:auto;flex:1;margin:0 6px 0 -6px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-dimmer{width:90px;flex:none}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-name{font-size:13px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-choice button{min-width:32px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-measure{font-size:18px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-measure.hc-text{font-size:10px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-mainpower{bottom:-12%;height:36px}
 #hc-switchboard .hc-control:where(:not(.hc-group-control)) .hc-channels{display:none}
}
`;var Vn=i=>`<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${i}"/></svg>`,Wa=Vn("m9 5 7 7-7 7"),LM=Array.from({length:81},(i,t)=>`<path transform="rotate(${-140+3.5*t} 125 125)" d="M125 6v${t%8?8:15}" stroke-width="${t%8?1.2:2}" stroke-linecap="round"/>`).join("");function G0(i,t){let e=t.getBoundingClientRect(),n=i.clientX-e.left-e.width/2,s=i.clientY-e.top-e.height/2;return{angle:Math.atan2(n,-s)*180/Math.PI,radius:Math.hypot(n,s)/e.width}}var Fs=i=>i?.on?Math.max(1,Math.min(100,Math.round(i.percent)||1)):0,pr=i=>!!i?.available&&!i.busy;function kh(i){return`<div class="hc-dimmer">
        <svg class="hc-scale" aria-hidden="true" viewBox="0 0 250 250">${LM}</svg>
        <div class="hc-dial" aria-hidden="true">
          <div class="hc-grip"></div>
          <div class="hc-face">
            <div class="hc-needle"><i></i></div>
            <div class="hc-measure"><span></span><small>%</small></div>
            <span class="hc-caption"></span>
          </div>
        </div>
        <input class="hc-range" type="range" min="1" max="100" step="1">
        ${i}
      </div>`}function Bh(i,t,e){let n=p=>i.querySelector(p),s=n(".hc-range"),r=n(".hc-dimmer"),o=n(".hc-scale").children,a=n(".hc-measure"),l=n(".hc-caption"),c,h;function u(p){let g=c.available&&c.dimmable,w=g?String(p):e(c);a.firstElementChild.textContent=w,a.lastElementChild.hidden=!g,a.classList.toggle("hc-text",!g),l.textContent=h?c.adjusting||"":c.caption||"",s.value=String(p||1),s.setAttribute("aria-valuetext",g&&p?p+"%":e(c)),r.style.setProperty("--sweep",-140+2.8*p+"deg"),r.dataset.numeric=g;for(let y=0;y<o.length;++y)o[y].setAttribute("stroke",c.available&&p&&y<=.8*p?"var(--signal)":y%8?"var(--stroke)":"var(--secondary-ink)")}function d(){let p=h;h=null,p?.pointer!=null&&s.hasPointerCapture(p.pointer)&&s.releasePointerCapture(p.pointer),p&&c&&u(Fs(c))}function f(){let p=h;h=null,!(!p||p.id!==c?.id||!pr(c)||!c.dimmable)&&(p.value>0&&(p.value!==p.start||p.moved&&c.mixed)&&t(c.id,p.value),c&&u(Fs(c)))}function x(p){if(p.pointerId!==h?.pointer)return;let g;if(h.linear){let w=p.clientX-h.x-p.clientY+h.y;if(!h.moved&&Math.abs(w)<3)return;g=h.start+w*.62}else{let{angle:w,radius:y}=G0(p,s);if(y<.13)return;w-h.angle>180&&(w-=360),w-h.angle<-180&&(w+=360),h.angle=Math.max(-145,Math.min(145,w)),g=(h.angle+140)/2.8}h.moved=!0,h.value=Math.max(1,Math.min(100,Math.round(g))),u(h.value)}s.onpointerdown=p=>{if(p.button!==0||h||s.disabled||!c)return;p.preventDefault(),s.setPointerCapture(p.pointerId);let{angle:g,radius:w}=G0(p,s);h={id:c.id,pointer:p.pointerId,linear:w<.32,angle:g,x:p.clientX,y:p.clientY,value:Fs(c),start:Fs(c)},h.linear||x(p)},s.onpointermove=x,s.onpointerup=p=>{h?.pointer===p.pointerId&&f()},s.onpointercancel=s.onlostpointercapture=p=>{h?.pointer===p.pointerId&&d()},s.oninput=()=>{h?.pointer!=null||s.disabled||!c||(h={id:c.id,start:Fs(c),value:s.valueAsNumber},u(h.value))},s.onchange=()=>{h?.pointer==null&&f()},s.onblur=()=>{h?.pointer==null&&d()};function _(p,g){c=p,(!pr(c)||!c.dimmable||h?.id!==c.id)&&d(),s.disabled=!pr(c)||!c.dimmable,s.setAttribute("aria-label",g),!h&&c&&u(Fs(c))}return{update:_,cancel:d}}var W0=`#hc-switchboard .hc-control.hc-group-control {
  --inset:clamp(23px,2.2cqw,35px);
  --control-fill:color-mix(in srgb,var(--ink) 6%,var(--surface));
  --active-ink:#c6410e;
  padding-top:calc(var(--safe-top) + clamp(16px,3.4cqh,35px));
  padding-bottom:max(12px,var(--safe-bottom));
}
#hc-switchboard.dark .hc-group-control {--active-ink:#ff895b}
#hc-switchboard .hc-group-control .hc-device {flex:none;padding-bottom:0}
#hc-switchboard .hc-group-control .hc-choice {
  display:grid;grid-template-columns:40px minmax(0,1fr) 40px;
  width:calc(100% + 14px);margin:0;
}
#hc-switchboard .hc-group-control .hc-choice button {height:42px;min-width:0}
#hc-switchboard .hc-group-control .hc-choice button:not(.hc-name) {color:var(--secondary-ink)}
#hc-switchboard .hc-group-control .hc-name {
  flex-direction:column;gap:4px;width:100%;font-size:22px;line-height:1.24;height:auto;letter-spacing:.01em;
}
#hc-switchboard .hc-group-control .hc-name :is(span,small),
#hc-switchboard .hc-group-control .hc-label :is(span,small) {
  display:block;max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;
}
#hc-switchboard .hc-group-control .hc-name small {font-size:13px;color:var(--secondary-ink);font-weight:400}
#hc-switchboard .hc-group-control .hc-dimmer {width:min(28cqw,34cqh,291px,100%);margin:clamp(8px,2.3cqh,26px) 0 -12px}
#hc-switchboard .hc-group-control .hc-measure {transform:translateY(-10%);font-weight:380}
#hc-switchboard .hc-group-control .hc-measure.hc-text {font-size:clamp(15px,2cqw,24px);transform:none}
#hc-switchboard .hc-group-control .hc-caption {position:absolute;top:67%;font-size:12px;letter-spacing:.04em;color:var(--secondary-ink)}
#hc-switchboard .hc-group-control .hc-dimmer>span {position:absolute;bottom:4.7%;color:var(--secondary-ink);pointer-events:none}
#hc-switchboard .hc-group-control .hc-sm-sun {left:20%}
#hc-switchboard .hc-group-control .hc-lg-sun {right:19%}
#hc-switchboard .hc-group-control .hc-sm-sun svg {width:13px;height:13px}
#hc-switchboard .hc-group-control .hc-lg-sun svg {width:19px;height:19px}
#hc-switchboard .hc-group-control :is(.hc-power,.hc-actions) {display:flex;width:100%;gap:10px;margin-top:12px}
#hc-switchboard .hc-group-control :is(.hc-power,.hc-actions) button {
  flex:1;background:var(--control-fill);height:43px;border-radius:12px;font-weight:550;gap:8px;
}
#hc-switchboard .hc-group-control .hc-power svg {width:18px;height:18px}
#hc-switchboard .hc-group-control .hc-power-on:enabled svg,
#hc-switchboard .hc-group-control .hc-row[data-lit=true] .hc-channel svg,
#hc-switchboard .hc-group-control .hc-row[data-current=true] .hc-label,
#hc-switchboard .hc-group-control .hc-only[aria-pressed=true] {color:var(--active-ink)}
#hc-switchboard .hc-group-control .hc-channels {margin-top:clamp(14px,2.7cqh,30px);min-width:0}
#hc-switchboard .hc-group-control .hc-list-title button {height:100%;gap:3px}
#hc-switchboard .hc-group-control .hc-only {font-size:12px;color:var(--secondary-ink)}
#hc-switchboard .hc-group-control .hc-list {container:lights / size;overflow-x:hidden;display:flex;flex-direction:column}
/* Give short room lists more generous touch targets. Keep long lists scrollable. */
#hc-switchboard .hc-group-control .hc-list .hc-row {flex:1 0 auto;height:clamp(42px,16.666cqh,64px);max-height:64px;gap:8px}
#hc-switchboard .hc-group-control .hc-list .hc-row:has(.hc-label small:not(:empty)) {min-height:46px}
#hc-switchboard .hc-group-control .hc-list .hc-toggle {height:100%;width:44px}
#hc-switchboard .hc-group-control .hc-channel {text-align:left}
#hc-switchboard .hc-group-control .hc-label {font-size:15px;font-weight:520}
#hc-switchboard .hc-group-control .hc-label small {font-size:11px;font-weight:400;color:var(--secondary-ink);margin-top:2px}
#hc-switchboard .hc-group-control .hc-label small:empty {display:none}
#hc-switchboard .hc-group-control .hc-row[data-lit=true] .hc-reading {color:var(--ink);font-weight:550}
#hc-switchboard .hc-group-control .hc-tray {width:min(414px,calc(100% - 24px));padding-bottom:16px;overflow:auto}
#hc-switchboard .hc-group-control .hc-tray h2 {overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#hc-switchboard .hc-group-control .hc-tray-list {overflow-wrap:anywhere;line-height:1.5}
#hc-switchboard .hc-group-control .hc-summary {
  display:flex;align-items:center;justify-content:space-between;gap:10px;
  font-size:13px;line-height:1.45;color:var(--secondary-ink);flex:none;
}
#hc-switchboard .hc-group-control .hc-summary button {min-height:38px;color:var(--active-ink);font-weight:550}
#hc-switchboard .hc-group-control .hc-actions {flex:none}
#hc-switchboard .hc-group-control .hc-actions :is(.hc-confirm,.hc-overview-off) {background:var(--ink);color:var(--porcelain)}
#hc-switchboard .hc-group-control .hc-toast {
  position:absolute;z-index:16;left:calc((100% + var(--left) - var(--side))/2);transform:translateX(-50%);
  bottom:calc(16px + var(--safe-bottom));background:#212622f5;color:white;box-shadow:0 3px 20px #0002;
  width:max-content;max-width:calc(100% - 32px - var(--sides));padding:5px 14px;min-height:44px;
  display:flex;align-items:center;gap:14px;border-radius:14px;font-size:13px;pointer-events:none;
}
#hc-switchboard .hc-group-control .hc-toast button {height:34px;font-weight:560;color:#ffa17d;pointer-events:auto}

@container hc (max-width:1130px) {
  #hc-switchboard .hc-control.hc-group-control {--inset:21px;padding-top:calc(18px + var(--safe-top))}
  #hc-switchboard .hc-group-control .hc-name {font-size:19px}
  #hc-switchboard .hc-group-control .hc-dimmer {width:min(27cqw,32cqh,100%);margin:10px 0 -10px}
  #hc-switchboard .hc-group-control .hc-measure {font-size:min(5.3cqw,6.55cqh)}
  #hc-switchboard .hc-group-control .hc-caption {font-size:11px}
  #hc-switchboard .hc-group-control .hc-channels {margin-top:13px}
  #hc-switchboard .hc-group-control .hc-list-title {height:40px}
  #hc-switchboard .hc-group-control .hc-power button {height:39px}
  #hc-switchboard .hc-group-control .hc-label {font-size:14px}
  #hc-switchboard .hc-group-control .hc-channel {gap:9px}
  #hc-switchboard .hc-group-control .hc-channel .hc-reading {font-size:12px}
}
@container hc (max-height:540px) and (min-width:601px) {
  #hc-switchboard .hc-control.hc-group-control {--inset:13px;padding-top:calc(6px + var(--safe-top));padding-bottom:var(--safe-bottom)}
  #hc-switchboard .hc-group-control .hc-name {font-size:16px;gap:1px}
  #hc-switchboard .hc-group-control .hc-name small {font-size:11px}
  #hc-switchboard .hc-group-control .hc-dimmer {width:min(35cqh,calc(158px - var(--safe-bottom) / 2));margin:1px 0 -7px}
  #hc-switchboard .hc-group-control :is(.hc-dimmer>span,.hc-caption) {display:none}
  #hc-switchboard .hc-group-control .hc-measure {font-size:min(7cqh,33px);transform:none}
  #hc-switchboard .hc-group-control .hc-power {margin-top:6px;gap:6px}
  #hc-switchboard .hc-group-control .hc-power button {height:32px;border-radius:9px;font-size:13px}
  #hc-switchboard .hc-group-control .hc-channels {margin-top:4px}
  #hc-switchboard .hc-group-control .hc-list-title {height:32px}
  #hc-switchboard .hc-group-control :is(.hc-open,.hc-label) {font-size:13px}
}
@container hc ((max-width:710px) and (orientation:portrait)) or (max-width:600px) {
  #hc-switchboard .hc-group-control {
    display:grid;grid-template-columns:minmax(0,44fr) minmax(0,56fr);grid-template-rows:minmax(0,1fr);
    gap:16px;padding-inline:calc(var(--left) + 14px) calc(var(--side) + 14px);
    border-top:1px solid var(--line);
  }
  #hc-switchboard .hc-control.hc-group-control {padding-top:9px;padding-bottom:var(--shelf-bottom)}
  #hc-switchboard .hc-group-control .hc-device {justify-content:space-between}
  #hc-switchboard .hc-group-control .hc-choice {display:flex;width:100%;justify-content:center;gap:1px}
  #hc-switchboard .hc-group-control .hc-choice .hc-name {height:auto;font-size:15px;gap:1px;flex:1}
  #hc-switchboard .hc-group-control .hc-name small {font-size:11px}
  #hc-switchboard .hc-group-control .hc-choice .hc-back {height:34px;width:26px}
  #hc-switchboard .hc-group-control :is(.hc-back[data-home=true],.hc-undo,.hc-caption,.hc-dimmer>span) {display:none}
  #hc-switchboard .hc-group-control .hc-dimmer {width:min(100%,clamp(92px,30.4cqh - 90px,187px));margin:2px 0 -2px}
  #hc-switchboard .hc-group-control .hc-measure {font-size:min(5cqh,8cqw,39px);transform:none}
  #hc-switchboard .hc-group-control .hc-measure.hc-text {font-size:14px}
  #hc-switchboard .hc-group-control .hc-power {margin:0;gap:6px}
  #hc-switchboard .hc-group-control .hc-power button {height:33px;border-radius:9px;font-size:12px;gap:4px}
  #hc-switchboard .hc-group-control .hc-power button svg {width:14px;height:14px}
  #hc-switchboard .hc-group-control .hc-channels {margin:0}
  #hc-switchboard .hc-group-control .hc-list-title {height:34px}
  #hc-switchboard .hc-group-control .hc-open {font-size:14px}
  #hc-switchboard .hc-group-control .hc-only {font-size:11px}
  #hc-switchboard .hc-group-control .hc-list .hc-row {height:clamp(38px,25cqh,55px);max-height:55px;gap:3px}
  #hc-switchboard .hc-group-control .hc-list .hc-channel {gap:6px}
  #hc-switchboard .hc-group-control .hc-list .hc-channel svg {width:16px;height:16px}
  #hc-switchboard .hc-group-control .hc-list .hc-label {font-size:13px}
  #hc-switchboard .hc-group-control .hc-list .hc-reading {font-size:11px}
  #hc-switchboard .hc-group-control .hc-list .hc-toggle {width:36px}
  #hc-switchboard .hc-group-control .hc-list .hc-toggle i {width:31px;height:19px}
  #hc-switchboard .hc-group-control .hc-list .hc-toggle i:after {height:15px;width:15px}
  #hc-switchboard .hc-group-control .hc-list .hc-toggle[aria-checked=true] i:after {transform:translateX(12px)}
  #hc-switchboard .hc-group-control .hc-toast {bottom:auto;top:calc(var(--safe-top) + 62px);font-size:12px}
  #hc-switchboard .hc-group-control .hc-tray {padding-inline:16px}
}
@container hc (max-width:375px) {
  #hc-switchboard .hc-control.hc-group-control {gap:10px;padding-left:calc(var(--left) + 11px);padding-right:calc(var(--side) + 11px)}
  #hc-switchboard .hc-group-control :is(.hc-power button svg,.hc-list .hc-channel svg) {display:none}
  #hc-switchboard .hc-group-control .hc-list .hc-label {font-size:12px}
  #hc-switchboard .hc-group-control .hc-choice .hc-name {font-size:14px}
  #hc-switchboard .hc-group-control .hc-open {font-size:13px}
}
@container hc (max-height:525px) and (max-width:600px) {
  #hc-switchboard .hc-control.hc-group-control {padding-top:3px}
  #hc-switchboard .hc-group-control .hc-name small {display:none}
  #hc-switchboard .hc-group-control .hc-choice button {height:24px}
  #hc-switchboard .hc-group-control .hc-choice .hc-back {height:24px}
  #hc-switchboard .hc-group-control .hc-dimmer {width:79px;margin:0}
  #hc-switchboard .hc-group-control .hc-measure {font-size:18px}
  #hc-switchboard .hc-group-control .hc-list .hc-row {height:34px}
}
`;var X0=Vn("M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0"),q0=Vn("M12 2v10m-5-7a9 9 0 1 0 10 0"),NM=Vn("M8 16c0-3-3-3-3-7a7 7 0 0 1 14 0c0 4-3 4-3 7zm1 3h6m-5 3h4"),UM=Vn("M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"),FM=Vn("m15 5-7 7 7 7");function rf(i){let t=i.filter(s=>s.available),e=t.filter(s=>s.on),n=e.filter(s=>s.dimmable);return{total:i.length,on:e.length,off:t.length-e.length,offline:i.length-t.length,dim:n,percent:n.length?Math.round(n.reduce((s,r)=>s+r.percent,0)/n.length):0}}function $0(i,{chinese:t,onSelect:e,onRoom:n,onGroup:s,roomIcon:r},o){let a=(Z,P)=>t?Z:P,l=()=>a("\u5168\u5C4B\u706F\u5149","All lights"),c=Z=>i.querySelector(Z);i.classList.add("hc-group-control"),i.innerHTML=`<style>${o}${W0}</style>
    <section class="hc-device">
      <div class="hc-choice">
        <button type="button" class="hc-back"></button>
        <button type="button" class="hc-name" aria-haspopup="dialog"><span></span><small></small></button>
        <button type="button" class="hc-undo">${Vn("M3 4v6h6M3 10a9 9 0 1 1 2 8")}</button>
      </div>
      ${kh(`<span class="hc-sm-sun">${X0}</span><span class="hc-lg-sun">${X0}</span>`)}
      <div class="hc-power">
        <button type="button" class="hc-power-on">${q0}<span></span></button>
        <button type="button" class="hc-power-off">${q0}<span></span></button>
      </div>
    </section>
    <section class="hc-channels">
      <div class="hc-list-title">
        <button type="button" class="hc-open" aria-haspopup="dialog"><span></span>${Wa}</button>
        <button type="button" class="hc-only" aria-pressed="false"></button>
      </div>
      <div class="hc-list"></div>
    </section>
    <div class="hc-overlay" hidden>
      <section role="dialog" aria-modal="true" class="hc-tray">
        <header><h2></h2><button type="button" data-icon="close">${Vn("M6 6l12 12M6 18 18 6")}</button></header>
        <div class="hc-summary"><span></span><button type="button"></button></div>
        <div class="hc-tray-list"></div>
        <div class="hc-actions">
          <button type="button" class="hc-cancel"></button>
          <button type="button" class="hc-confirm"></button>
          <button type="button" class="hc-view-home"></button>
          <button type="button" class="hc-overview-off"></button>
        </div>
      </section>
    </div>
    <div class="hc-toast" hidden><span role="status"></span><button type="button"></button></div>`;let h=c(".hc-name"),u=c(".hc-back"),d=c(".hc-undo"),f=c(".hc-power-on"),x=c(".hc-power-off"),_=c(".hc-open"),p=c(".hc-only"),g=c(".hc-list"),w=c(".hc-overlay"),y=c(".hc-tray-list"),b=c("[data-icon=close]"),S=c(".hc-confirm"),M=c(".hc-overview-off"),m=c(".hc-summary"),v=c(".hc-summary button"),E=c(".hc-toast"),R=c(".hc-toast button"),I=[i.parentElement.querySelector(".hc-home"),c(".hc-device"),c(".hc-channels")],D=Bh(i,(Z,P)=>bt({...U(),action:"level",percent:P},h),Z=>Z.status),O=()=>N.rooms.filter(Z=>Z.lights.length),U=()=>W?{id:W.id}:Q?{roomId:Q}:{},z=()=>Pt||N.busy,B=(Z,P)=>{Z.title=P,Z.setAttribute("aria-label",P)},N,Q,W,ct,q,lt=[],rt=!1,kt=!1,Pt=!1,Wt=0,J,it,Rt,Zt;function Ft(){clearTimeout(Zt),E.hidden=!0}function tt(Z,P){Ft(),E.firstElementChild.textContent=Z,R.hidden=!P,E.hidden=!1,Zt=setTimeout(Ft,4400)}function ne(Z=!0){if(J){J=Rt=null,w.hidden=!0;for(let P of I)P&&(P.inert=!1);Z&&it?.focus({preventScroll:!0}),it=null}}function gt(Z,P){if(!(!N||kt)){D.cancel(),Ft(),J||(it=P),J=Z,w.hidden=!1;for(let T of I)T&&(T.inert=!0);xt(),y.scrollTop=0,b.focus({preventScroll:!0})}}b.onclick=c(".hc-cancel").onclick=()=>ne(),w.onclick=Z=>{Z.target===w&&ne()},w.onkeydown=Z=>{if(Z.key==="Escape")Z.stopPropagation(),ne();else if(Z.key==="Tab"){let P=[...w.querySelectorAll("button:enabled")].filter(T=>T.getClientRects().length);(Z.shiftKey&&Z.target===b||!Z.shiftKey&&Z.target===P.at(-1))&&(Z.preventDefault(),(Z.shiftKey?P.at(-1):b)?.focus())}};function Mt(Z){ne(),D.cancel(),n(Z)}u.onclick=()=>{W?e(null):Q?Mt(null):gt("rooms",u)},h.onclick=()=>gt("overview",h),_.onclick=()=>gt("list",_),p.onclick=()=>{rt=!rt,g.scrollTop=0,Vt()},f.onclick=()=>bt({...U(),action:"on"},f),x.onclick=()=>bt({...U(),action:"off"},x),d.onclick=R.onclick=v.onclick=()=>bt({action:"undo"},d),M.onclick=()=>bt({action:"off"},M),c(".hc-view-home").onclick=()=>Mt(null),S.onclick=()=>{Rt&&bt({...Rt.intent,confirmed:!0},it)};async function bt(Z,P){if(!N||z()||kt)return;let T=Wt,F=J?it:P,G=Z.id?lt.find(X=>X.id===Z.id)?.name:N.rooms.find(X=>X.id===Z.roomId)?.name;D.cancel(),Ft(),Pt=!0,Vt();let Y;try{Y=await s(Z)}catch{Y={failed:1}}finally{T===Wt&&(Pt=!1,Vt())}if(T!==Wt)return;if(Y?.sharedRooms?.length){Rt={intent:Z,name:G||l(),others:Y.sharedRooms},gt("confirm",F);return}(J==="confirm"||P===M||Z.action==="undo"||Y?.failed)&&ne();let{changed:wt=0,failed:vt=0,skipped:nt=0}=Y||{},dt=[];wt&&dt.push(Z.action==="undo"?a("\u5DF2\u53D1\u9001\u64A4\u9500\u6307\u4EE4","Undo requested"):a("\u5DF2\u5411 "+wt+" \u76CF\u706F\u53D1\u9001\u6307\u4EE4","Sent to "+wt+(wt===1?" light":" lights"))),vt&&dt.push(a(vt+" \u76CF\u64CD\u4F5C\u5931\u8D25",vt+" failed")),nt&&dt.push(a("\u8DF3\u8FC7 "+nt+" \u76CF",nt+" skipped")),J||tt(dt.join(a("\uFF0C",", "))||a("\u6CA1\u6709\u53EF\u8C03\u6574\u7684\u706F","No changes to make"),wt&&Z.action!=="undo")}let It=Z=>Z.available?Z.on?Z.dimmable?Z.percent+"%":a("\u5DF2\u5F00","On"):a("\u5DF2\u5173","Off"):a("\u79BB\u7EBF","Offline"),K=Z=>(Z.total?a(Z.on+" / "+Z.total+" \u76CF\u5DF2\u5F00",Z.on+" of "+Z.total+" on"):a("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"))+(Z.offline?a("\uFF0C"+Z.offline+" \u76CF\u79BB\u7EBF",", "+Z.offline+" offline"):"");function Tt(Z,P,T,F=!1,G=!1){let Y=new Map([...Z.children].map(vt=>[vt.dataset.key,vt])),wt=0;for(let vt of P){let{id:nt,name:dt}=vt,X=T?rf(vt.lights):null,yt=T?X.on>0:vt.available&&vt.on;if(F&&!yt)continue;let ft=(T?"room/":"light/")+nt,at=Y.get(ft);at||(at=document.createElement("div"),at.className="hc-row",at.dataset.key=ft,at.dataset.id=nt,at.innerHTML=`<button type="button" class="hc-channel">
          ${T?r(vt):NM}
          <span class="hc-label"><span></span><small></small></span><span class="hc-reading"></span>
          </button><button type="button" class="hc-toggle" role="switch"><i></i></button>`);let[Et,Dt]=at.children,ie=T?nt===Q:nt===W?.id;at.dataset.current=ie,at.dataset.lit=yt,at.querySelector(".hc-label span").textContent=Et.title=dt;let V=T?X.offline?a(X.offline+" \u76CF\u79BB\u7EBF",X.offline+" offline"):"":vt.sharedRooms?.length?a("\u4E0E"+vt.sharedRooms.join("\u3001")+"\u5171\u7528","Shared with "+vt.sharedRooms.join(", ")):vt.available&&!vt.dimmable?a("\u4EC5\u5F00\u5173","On/off only"):"";at.querySelector(".hc-label small").textContent=V,at.querySelector(".hc-reading").textContent=T?X.total?X.on+" / "+X.total:a("\u672A\u7ED1\u5B9A","No lights"):It(vt),Et.setAttribute("aria-pressed",String(ie)),Et.onclick=()=>{T?Mt(nt||null):(ne(),e(nt))},Dt.hidden=G,Dt.disabled=z()||(T?X.total===X.offline:!vt.available||vt.busy),Dt.setAttribute("aria-label",dt+(T?a("\u706F\u5149"," lights"):"")),Dt.setAttribute("aria-checked",String(yt)),Dt.onclick=()=>bt({...T?{roomId:nt}:{id:nt},action:yt?"off":"on"},Dt),Z.children[wt]!==at&&Z.insertBefore(at,Z.children[wt]||null),Y.delete(ft),wt++}for(let vt of Y.values())vt.remove();if(!wt){let vt=document.createElement("p");vt.className="hc-empty",vt.textContent=F?a("\u6CA1\u6709\u4EAE\u7740\u7684\u706F","No lights are on"):a("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"),Z.append(vt)}}function xt(){let Z=J==="rooms",P=J==="overview",T=J==="confirm",F=T?a("\u8FD9\u6761\u56DE\u8DEF\u8FD8\u8FDE\u7740\u5176\u4ED6\u623F\u95F4","Shared circuit"):Z?a("\u9009\u62E9\u623F\u95F4","Choose a room"):P?l():ct?.name||l();if(c(".hc-tray h2").textContent=F,c(".hc-tray").setAttribute("aria-label",F),c(".hc-cancel").hidden=S.hidden=!T,c(".hc-view-home").hidden=M.hidden=!P,c(".hc-actions").hidden=!T&&!P,m.hidden=Z||T,!m.hidden){let G=rf(P?N.lights:lt),Y=q&&(P||!Q)?a("\u3002\u5168\u5C4B\u64CD\u4F5C\u6DB5\u76D6\u6240\u6709\u697C\u5C42\u3002\u4E0B\u65B9\u4EC5\u5217\u51FA\u672C\u5C42\u623F\u95F4\u3002",". Controls apply to all floors. Rooms shown are on this floor."):"";m.firstElementChild.textContent=K(G)+Y,M.disabled=z()||!G.on}if(S.disabled=z(),T){let{name:G,others:Y,intent:{action:wt,percent:vt}}=Rt,nt=wt==="level"?a("\u8C03\u5230 ","Set to ")+vt+"%":wt==="on"?a("\u5F00\u706F","Turn on"):a("\u5173\u706F","Turn off");S.textContent=nt,y.textContent=a("\u8C03\u6574"+G+"\u65F6\uFF0C"+Y.join("\u3001")+"\u7684\u706F\u4E5F\u4F1A\u4E00\u8D77\u53D8\u5316\u3002","Changing "+G+" will also affect the lights in "+Y.join(", ")+".")}else{y.children.length||(y.textContent="");let G=Z||P||!Q,Y=Z?[{id:"",name:a("\u5168\u5C4B","Home"),lights:N.lights},...N.rooms]:G?O():lt;Tt(y,Y,G,!1,Z)}}function Vt(){if(!N||kt)return;let Z=rf(W?[W]:lt),P=W?.name||ct?.name||l(),T=W?.sharedRooms?.length?a(" / \u5171\u7528\u56DE\u8DEF"," / Shared"):"";h.firstElementChild.textContent=P,h.lastElementChild.textContent=W?(ct?.name||l())+T:K(Z),B(h,P+a("\uFF0C\u67E5\u770B\u5168\u5C4B\u706F\u5149",", show all lights"));let F=!!(W||Q);u.innerHTML=F?FM:UM,u.dataset.home=!F,B(u,F?a("\u8FD4\u56DE\u4E0A\u7EA7","Back"):a("\u9009\u62E9\u623F\u95F4","Choose a room")),d.disabled=R.disabled=v.disabled=z()||!N.canUndo,f.disabled=z()||!Z.off,x.disabled=z()||!Z.on,f.lastElementChild.textContent=W?a("\u5F00\u706F","On"):a("\u5168\u5F00","All on"),x.lastElementChild.textContent=W?a("\u5173\u706F","Off"):a("\u5168\u5173","All off"),p.setAttribute("aria-pressed",String(rt)),p.textContent=rt?a("\u663E\u793A\u5168\u90E8","Show all"):a("\u53EA\u770B\u4EAE\u706F","Lit only"),_.firstElementChild.textContent=Q?a("\u623F\u95F4\u706F\u5149","Lights"):a("\u623F\u95F4","Rooms");let G=a("\u4EAE\u5EA6","Brightness");D.update({id:JSON.stringify([Q,W?.id,Z.dim.map(Y=>Y.id)]),available:Z.total>Z.offline,on:!!Z.on,dimmable:!!Z.dim.length,busy:z(),percent:Z.percent,mixed:Z.dim.some(Y=>Y.percent!==Z.percent),status:Z.total?Z.total===Z.offline?a("\u79BB\u7EBF","Offline"):Z.on?a("\u5DF2\u5F00","On"):a("\u5DF2\u5173","Off"):a("\u7A7A","None"),caption:Z.dim.length?W?G:a("\u5E73\u5747\u4EAE\u5EA6","Average"):"",adjusting:W?G:a("\u7EDF\u4E00\u4EAE\u5EA6","Set level")},P+a("\u4EAE\u5EA6"," brightness")),c(".hc-dimmer").title=Z.dim.length?W?G:a("\u8C03\u8282\u5DF2\u4EAE\u7684 "+Z.dim.length+" \u76CF\u53EF\u8C03\u5149\u706F\u5177","Adjust dimmable lights that are on"):a("\u8BF7\u5148\u6253\u5F00\u53EF\u8C03\u5149\u706F\u5177","Turn on a dimmable light first"),Tt(g,Q?lt:O(),!Q,rt),J&&xt()}function Gt(){Wt++,Pt=rt=!1,D.cancel(),ne(!1),Ft()}function k(Z,P,T,F,G=!1){kt||((!T||Q!==F||W?.id!==(P||void 0))&&(Gt(),g.scrollTop=0),N=T,q=G,Q=F,ct=N?.rooms.find(Y=>Y.id===Q),lt=Z,W=Z.find(Y=>Y.id===P),N&&Vt())}function se(Z){t=Z,Ft(),i.setAttribute("aria-label",a("\u706F\u5149\u8C03\u8282","Light controls")),B(d,a("\u64A4\u9500\u4E0A\u4E00\u6B21\u8C03\u8282","Undo the last change")),B(b,a("\u5173\u95ED","Close")),c(".hc-view-home").textContent=a("\u67E5\u770B\u5168\u5C4B","View home"),c(".hc-cancel").textContent=a("\u53D6\u6D88","Cancel"),M.textContent=a("\u5168\u5C4B\u5173\u706F","Turn all off"),R.textContent=v.textContent=a("\u64A4\u9500","Undo"),Vt()}return se(t),{update:k,setLanguage:se,resetBindings:Gt,cancel:D.cancel,showList:Z=>gt("overview",Z),showRooms:Z=>gt("rooms",Z),destroy(){kt=!0,Gt(),i.classList.remove("hc-group-control"),i.replaceChildren()}}}function Y0(i,t){if(t.onGroup)return $0(i,t,sf);let{chinese:e,onSelect:n,onSend:s}=t,r=(q,lt)=>e?q:lt,o=q=>i.querySelector(q);i.innerHTML=`<style>${sf}</style>
    <p class="hc-empty" role="status" hidden></p>
    <section class="hc-device">
      <div class="hc-choice">
        <button type="button" data-icon="prev">${Vn("m15 5-7 7 7 7")}</button>
        <button type="button" class="hc-name" aria-haspopup="dialog"><span></span></button>
        <button type="button" data-icon="next">${Wa}</button>
      </div>
      ${kh(`<button type="button" class="hc-mainpower">${Vn("M12 2v9m-5-6a9 9 0 1 0 10 0")}</button>`)}
    </section>
    <div class="hc-channels">
      <div class="hc-list-title">
        <button type="button" class="hc-open" aria-haspopup="dialog"><span></span>${Wa}</button>
      </div>
      <div class="hc-list"></div>
    </div>
    <div class="hc-overlay" hidden>
      <section role="dialog" aria-modal="true" class="hc-tray">
        <header><h2></h2><button type="button" data-icon="close">${Vn("M6 6l12 12M6 18 18 6")}</button></header>
        <div class="hc-tray-list"></div>
      </section>
    </div>`;let a=o(".hc-device"),l=o(".hc-channels"),c=o(".hc-empty"),{update:h,cancel:u}=Bh(i,z,N),d=o(".hc-name"),f=o(".hc-mainpower"),x=o(".hc-open"),_=o("[data-icon=close]"),p=o(".hc-overlay"),g=o("[data-icon=prev]"),w=o("[data-icon=next]"),y=o(".hc-list"),b=o(".hc-tray-list"),S=new Map,M=new Set,m=[],v,E,R=!1;function I(q=!0){p.hidden||(p.hidden=!0,d.setAttribute("aria-expanded","false"),x.setAttribute("aria-expanded","false"),q&&E?.focus({preventScroll:!0}),E=null)}function D(q){v&&(u(),E=q.currentTarget,p.hidden=!1,d.setAttribute("aria-expanded","true"),x.setAttribute("aria-expanded","true"),_.focus({preventScroll:!0}),b.scrollTop=0)}p.onclick=q=>{q.target===p&&I()},p.onkeydown=q=>{if(q.key==="Escape")q.stopPropagation(),I();else if(q.key==="Tab"){let lt=p.querySelectorAll("button:enabled"),rt=lt[lt.length-1];(q.shiftKey&&q.target===_||!q.shiftKey&&q.target===rt)&&(q.preventDefault(),(q.shiftKey?rt:_).focus())}},x.onclick=d.onclick=D,_.onclick=()=>I();function O(q){u(),I(),n(q)}function U(q){m.length>1&&O(m[(m.indexOf(v)+q+m.length)%m.length].id)}async function z(q,lt){if(R||M.has(q)||!pr(m.find(kt=>kt.id===q)))return;v?.id===q&&u();let rt=M;rt.add(q);try{await s(q,lt)}finally{rt.delete(q)}}g.onclick=()=>U(-1),w.onclick=()=>U(1),f.onclick=()=>{v&&z(v.id,null)};function B(q,lt){let rt=document.createElement("div");rt.className="hc-row",rt.dataset.id=q,rt.innerHTML=`<button type="button" class="hc-channel">
      ${Vn("M8 16c0-3-3-3-3-7a7 7 0 0 1 14 0c0 4-3 4-3 7zm1 3h6m-5 3h4")}
      <span class="hc-label"></span><span class="hc-reading"></span>
    </button><button type="button" class="hc-toggle" role="switch"><i></i></button>`;let[kt,Pt]=rt.children;return kt.onclick=()=>O(q),Pt.onclick=()=>z(q,null),lt.append(rt),{row:rt,choose:kt,toggle:Pt,label:rt.querySelector(".hc-label"),reading:rt.querySelector(".hc-reading")}}function N(q){return q.available?q.on?q.dimmable?Fs(q)+"%":r("\u5DF2\u5F00","On"):r("\u5DF2\u5173","Off"):r("\u4E0D\u53EF\u7528","Unavailable")}function Q(q,lt){if(R)return;let rt=v?.id;m=q,v=m.find(Pt=>Pt.id===lt)||m[0],h(v,v?v.name+r("\u4EAE\u5EA6"," brightness"):r("\u4EAE\u5EA6","Brightness")),c.hidden=!!v,a.hidden=l.hidden=!v,v||I(!1);let kt=new Set(m.map(Pt=>Pt.id));for(let[Pt,Wt]of S)if(!kt.has(Pt)){for(let{row:J}of Wt)J.remove();S.delete(Pt)}if(v){if(m.forEach((Pt,Wt)=>{let{id:J,name:it}=Pt;S.has(J)||S.set(J,[B(J,y),B(J,b)]);for(let{row:Rt,choose:Zt,toggle:Ft,label:tt,reading:ne}of S.get(J)){let gt=Rt.parentNode;gt.children[Wt]!==Rt&&gt.insertBefore(Rt,gt.children[Wt]),Rt.dataset.current=Pt===v,tt.textContent=it,Zt.title=it,Zt.setAttribute("aria-pressed",String(Pt===v)),ne.textContent=N(Pt),Ft.setAttribute("aria-label",it),Ft.setAttribute("aria-checked",String(!!Pt.on)),Ft.disabled=!pr(Pt)}}),v.id!==rt&&y.clientHeight){let Pt=y.getBoundingClientRect(),Wt=S.get(v.id)[0].row.getBoundingClientRect();Wt.top<Pt.top?y.scrollTop+=Wt.top-Pt.top:Wt.bottom>Pt.bottom&&(y.scrollTop+=Wt.bottom-Pt.bottom)}d.firstElementChild.textContent=d.title=v.name,d.setAttribute("aria-label",v.name+r("\uFF0C\u67E5\u770B\u5168\u90E8\u706F\u5149",", show all lights")),g.disabled=w.disabled=m.length<2,f.disabled=!pr(v),f.setAttribute("aria-pressed",String(!!v.on)),f.setAttribute("aria-label",r("\u5F00\u5173 ","Power ")+v.name)}}function W(){u(),M=new Set}function ct(q){e=q;let lt=r("\u5168\u90E8\u706F\u5149","All lights");i.setAttribute("aria-label",r("\u706F\u5149\u8C03\u8282","Light controls")),c.textContent=r("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"),g.setAttribute("aria-label",r("\u4E0A\u4E00\u76CF\u706F","Previous light")),w.setAttribute("aria-label",r("\u4E0B\u4E00\u76CF\u706F","Next light")),_.setAttribute("aria-label",r("\u6536\u8D77","Close")),x.querySelector("span").textContent=lt,o(".hc-tray h2").textContent=lt,o(".hc-tray").setAttribute("aria-label",lt),Q(m,v?.id)}return ct(e),{update:Q,setLanguage:ct,cancel:u,resetBindings:W,showList:q=>D({currentTarget:q}),destroy(){R=!0,u(),I(!1),i.replaceChildren(),S.clear(),m=[],v=null}}}var OM={cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',map:'<path d="M10 3H3v18h12m3 0h3V3h-7M3 11h4m3 0h4m0 4V3m0 18v-3"/>',moon:'<path d="M20.8 14.7A9 9 0 0 1 9.35 3.2 9 9 0 1 0 20.8 14.7Z"/>',day:'<circle cx="12" cy="12" r="4.4"/><path d="M12 1.7V4m0 16v2.3M1.7 12H4m16 0h2.3M4.7 4.7l1.6 1.6m11.4 11.4 1.6 1.6M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',relax:'<path d="M5 11V8q0-4 4-4h6q4 0 4 4v3M4 19v2m16-2v2M2 12a2 2 0 0 1 4 0v2h12v-2a2 2 0 1 1 4 0v4q0 3-3 3H5q-3 0-3-3z"/>',meal:'<path d="M4 3v6q0 2 3 2t3-2V3M7 3v18M19 21V3c-2 0-4 4-4 9h4"/>',bed:'<path d="M2 20v-7q0-2 2-2h16q2 0 2 2v7M2 17h20M4 11V6q0-2 2-2h12q2 0 2 2v5M6 11V8h5v3m2 0V8h5v3"/>',wardrobe:'<path d="M4 21V3h16v18H4Zm8-18v18m-3-10v2m6-2v2"/>',study:'<path d="M3 4q5-1.5 9 1.4Q16 2.5 21 4v15q-5-1.5-9 1-4-2.5-9-1Zm9 1.4V20"/>',desk:'<path d="M3 4h18v13H3zM8 21h8m-4-4v4"/>',grid:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',pins:'<path d="M4 6a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M15 8a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M8 18a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0"/>',back:'<path d="m15 5-7 7 7 7"/>',work:'<path d="m9 3 6 0 3 7H6ZM12 10v11m-4 0h8"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',more:'<g stroke-width="3.4"><path d="M5 12h.01m7 0h.01m7 0h.01"/></g>',home:'<path d="m3 11 9-8 9 8v10h-6v-7H9v7H3z"/>',room:'<path d="M4 21V3h16v18M2 21h20M15 12h1"/>',expand:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',edit:'<path d="m4 16 13-13 4 4-13 13-5 1zM14 6l4 4"/>'};function Qn(i){return`<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${OM[i]}</svg>`}function Z0(i){if(!i)return"home";let t=[i.type,i.name].join(" ");return/living|lounge|起居|客厅/i.test(t)?"relax":/dining|kitchen|餐|厨/i.test(t)?"meal":/bed|卧/i.test(t)?"bed":/study|书房/i.test(t)?"study":/office|studio|工作/i.test(t)?"desk":/wardrobe|closet|cloakroom|衣帽/i.test(t)?"wardrobe":"room"}function kM(){return`<svg viewBox="0 0 48 48" aria-hidden="true">
    <g stroke="currentColor" opacity=".56" stroke-width=".9">${Array.from({length:40},(t,e)=>`<path d="M24 2v${e%10?2:4}" transform="rotate(${9*e} 24 24)"/>`).join("")}</g>
    <g class="hc-rose"><path d="M24 10L19.5 24H28.5Z" fill="var(--signal)"/>
    <path d="M24 38L19.5 24H28.5Z" fill="currentColor" opacity=".72"/></g></svg>`}function of(i,t){let e=t.chinese,n=!!t.onGroup,s=(K,Tt)=>e?K:Tt,r=document.createElement("div");r.id="hc-switchboard",r.innerHTML=`<style></style>
    <div class="hc-product">
      <section class="hc-home">
        <header class="hc-head">
          <button type="button" class="hc-menu">${Qn("menu")}</button>
          <div class="hc-title"><h2></h2>
            <select class="hc-plan" hidden></select>
            <div class="hc-sub"><span class="hc-hint"></span><span class="hc-status" role="status"></span></div>
          </div>
          <div class="hc-tools">
            <button type="button" data-view="isometric">${Qn("cube")}</button>
            <button type="button" data-view="top">${Qn("map")}</button>
            <span></span>
            <button type="button" class="hc-theme"></button>
            <button type="button" class="hc-expand"></button>
            <button type="button" class="hc-more" aria-expanded="false">${Qn("more")}</button>
          </div>
          <div class="hc-options" hidden>
            <button type="button" class="hc-edit">${Qn("edit")}<span></span></button>
            <button type="button" class="hc-library-btn">${Qn("home")}<span></span></button>
            <button type="button" class="hc-progress"></button>
            <button type="button" class="hc-template"></button>
            <button type="button" class="hc-show-lights"></button>
            <button type="button" class="hc-rail"></button>
          </div>
        </header>
        <section class="hc-field">
          <div class="hc-render">
            <svg class="hc-guides" aria-hidden="true"><path/></svg>
            <div class="hc-points"></div>
          </div>
          <div class="hc-corners">
            <button type="button" class="hc-north">${kM()}</button>
            <button type="button" class="hc-layer" hidden><span></span></button>
            <div class="hc-zoom">
              <button type="button" class="hc-out">${Qn("minus")}</button>
              <button type="button" class="hc-in">${Qn("plus")}</button>
            </div>
          </div>
          <span class="hc-fallback" hidden></span>
        </section>
        <nav class="hc-nav">
          <select class="hc-floor" hidden></select>
          <div class="hc-rooms"></div>
        </nav>
      </section>
      <aside class="hc-control"></aside>
    </div>`;let o=K=>r.querySelector(K),a=o(".hc-render"),l=t.canvas||document.createElement("canvas");a.prepend(l),o("style").textContent=V0,i.append(r);let c=o(".hc-product"),h=o(".hc-rooms"),u=o(".hc-points"),d=o(".hc-rose"),f=o(".hc-options"),x=o(".hc-more"),_=o(".hc-plan"),p=o(".hc-floor"),g=o(".hc-expand"),w=new Map,y=o(".hc-layer"),b=o(".hc-guides path"),S=o(".hc-title h2"),M=o(".hc-status"),m=document.createElement("button"),v=document.createElement("button");n&&(c.classList.add("hc-groups"),f.prepend(_),m.type=v.type="button",m.className="hc-picker",v.className="hc-overview",S.append(m),M.before(v),v.append(M),m.onclick=()=>lt.showRooms(m),v.onclick=()=>lt.showList(v));let E=(K,Tt)=>{K.setAttribute("aria-label",Tt),K.title=Tt};function R(){r.lang=s("zh-CN","en"),o(".hc-edit span").textContent=s("\u7F16\u8F91\u6237\u578B","Edit floor plan"),o(".hc-library-btn span").textContent=s("\u6211\u7684\u6237\u578B","My plans"),o(".hc-progress").textContent=s("\u914D\u7F6E\u8FDB\u5EA6","Setup"),o(".hc-template").textContent=s("\u4EE5\u5357\u7A97\u4E3A\u6A21\u677F","Use Southlight"),o(".hc-show-lights").textContent=s("\u5168\u90E8\u706F\u5149","All lights"),o(".hc-fallback").textContent=s("\u65E0\u6CD5\u663E\u793A\u4E09\u7EF4\u6237\u578B\uFF0C\u8BF7\u68C0\u67E5 WebGL 2 \u652F\u6301\u3002","3D view unavailable. Check WebGL 2 support."),E(o(".hc-nav"),s("\u9009\u62E9\u623F\u95F4","Select a room")),E(l,s("\u4E09\u7EF4\u6237\u578B\uFF0C\u53EF\u62D6\u52A8\u65CB\u8F6C\u6216\u53CC\u6307\u7F29\u653E","3D floor plan. Drag to rotate or pinch to zoom")),E(x,s("\u66F4\u591A\u5DE5\u5177","More tools")),E(_,s("\u5207\u6362\u6237\u578B","Switch floor plan")),E(p,s("\u697C\u5C42","Floor")),E(o(".hc-menu"),s("\u83DC\u5355","Menu")),E(o(".hc-north"),s("\u91CD\u7F6E\u89C6\u89D2","Reset view")),E(o(".hc-in"),s("\u653E\u5927","Zoom in")),E(o(".hc-out"),s("\u7F29\u5C0F","Zoom out")),E(o('[data-view="isometric"]'),s("\u7ACB\u4F53\u89C6\u56FE","3D view")),E(o('[data-view="top"]'),s("\u5E73\u9762\u89C6\u56FE","Top view")),n&&(o('[data-view="isometric"]').textContent="3D",o('[data-view="top"]').textContent=s("\u4FEF\u89C6","Top"))}R();let I={lights:[]},D=null,O=[],U=[],z=!0,B=!1,N=0,Q=!1,W,ct,q=!1,lt=Y0(o(".hc-control"),{chinese:t.chinese,onSelect:Wt,onRoom:Pt,roomIcon:K=>Qn(Z0(K)),onGroup:t.onGroup,onSend:(K,Tt)=>t.onSend(K,Tt??void 0)});function rt(K){!!K!==Q&&lt.cancel(),Q=!!K,c.classList.toggle("hc-expanded",Q),g.setAttribute("aria-pressed",String(Q)),g.innerHTML=Qn(Q?"collapse":"expand"),E(g,Q?s("\u663E\u793A\u706F\u5149\u63A7\u5236","Show lights"):s("\u653E\u5927\u6237\u578B","Expand model"))}let kt=K=>{f.hidden=!K,x.setAttribute("aria-expanded",String(K))};x.onclick=()=>kt(f.hidden),r.addEventListener("pointerdown",K=>{!x.contains(K.target)&&!f.contains(K.target)&&kt(!1)}),r.addEventListener("focusout",K=>{r.contains(K.relatedTarget)||kt(!1)}),f.onclick=K=>{K.target!==_&&kt(!1)},r.addEventListener("keydown",K=>{K.key!=="Escape"||K.defaultPrevented||(f.hidden?Q&&t.onExpand?.(!1):(kt(!1),x.focus()))}),o(".hc-menu").hidden=!t.onMenu,o(".hc-menu").onclick=()=>t.onMenu?.(),o(".hc-edit").onclick=()=>t.onEdit?.(),o(".hc-show-lights").onclick=()=>{x.focus(),lt.showList(x)},o(".hc-library-btn").onclick=()=>t.onLibrary?.(),o(".hc-progress").onclick=()=>t.onGuide?.(),o(".hc-template").onclick=()=>t.onTemplate?.(),o(".hc-rail").onclick=()=>t.onRail?.(),o(".hc-north").onclick=()=>t.onReset(),o(".hc-in").onclick=()=>t.onZoom(1.2),o(".hc-out").onclick=()=>t.onZoom(1/1.2),o(".hc-theme").onclick=()=>t.onTheme(I.theme==="night"?"natural":"night");for(let K of r.querySelectorAll("[data-view]"))K.onclick=()=>t.onView(K.dataset.view);g.hidden=!t.onExpand,g.onclick=()=>t.onExpand(!Q),p.onchange=()=>t.onFloor(p.value),_.onchange=()=>{kt(!1);let K=_.value;_.value=I.planId,t.onPlan?.(K)};function Pt(K){lt.cancel(),D=null,t.onRoom(K||null)}function Wt(K){if(!q){if(n&&!K){D=null,Ft();return}if(I.groups){let Tt=I.groups.rooms.find(xt=>xt.lights.some(Vt=>Vt.id===K));if(!Tt)return;Tt.id!==I.roomId&&Pt(Tt.id)}I.lights.some(Tt=>Tt.id===K)&&(D=K,Ft())}}y.onclick=()=>{D?Wt(null):I.roomId?Pt(null):(z=!z,Ft())};let J=K=>K.reduce((Tt,xt)=>Tt+Number(xt.on&&xt.available),0),it=K=>s(K+" \u76CF\u706F\u4EAE\u7740",K===1?"1 light on":K+" lights on");function Rt(K){let Tt=J(K.lights),xt=K.lights.filter(Gt=>!Gt.available).length,Vt=Tt?it(Tt):K.lights.length===xt?s("\u706F\u5177\u79BB\u7EBF","Offline"):s("\u5DF2\u5173\u706F","Off");return xt&&xt<K.lights.length?Vt+s("\uFF0C"+xt+" \u76CF\u79BB\u7EBF",", "+xt+" offline"):Vt}function Zt(K){let Tt=J(K.lights),xt=K.lights.filter(Vt=>!Vt.available).length;if(Tt){if(I.roomId||I.floors.length>1)return s("\u5168\u5C4B "+it(Tt),Tt+" on in total");let Vt=K.rooms.filter(Gt=>J(Gt.lights)).length;return s(Vt+" \u4E2A\u623F\u95F4\u4EAE\u7740\u706F",Vt===1?"1 room lit":Vt+" rooms lit")}return xt===K.lights.length?s("\u706F\u5177\u79BB\u7EBF","Lights offline"):xt?s("\u5DF2\u5173\u706F\uFF0C\u53E6\u6709 "+xt+" \u76CF\u79BB\u7EBF","Off, "+xt+" offline"):s("\u5168\u5C4B\u706F\u5149\u5DF2\u5173","All lights off")}function Ft(){let{groups:K,lights:Tt,roomId:xt}=I;Tt.some(Z=>Z.id===D)||(D=n?null:(Tt.find(Z=>Z.available&&Z.on)||Tt.find(Z=>Z.available)||Tt[0])?.id??null);let Vt=xt?K?.rooms.find(Z=>Z.id===xt):K;lt.update(Vt?.lights||Tt,D,K,xt,I.floors.length>1);let Gt=!!(K&&!xt&&z);if(Gt!==B&&(u.replaceChildren(),w.clear(),B=Gt),y.hidden=!K||!xt&&!Tt.length,!y.hidden){let Z=D?"back":xt?"home":B?"pins":"grid";y.dataset.icon!==Z&&(y.dataset.icon=Z,y.innerHTML=Qn(Z)+"<span></span>"),y.lastElementChild.textContent=D?s("\u623F\u95F4\u603B\u63A7","Room controls"):xt?s("\u5168\u5C4B","Home"):B?s("\u663E\u793A\u706F\u4F4D","Show lights"):s("\u663E\u793A\u623F\u95F4","Show rooms")}let k=!K||xt?Tt:B?K.rooms.filter(Z=>Z.lights.length):K.rooms.flatMap(Z=>Z.lights),se=new Set(k.map(Z=>Z.id));for(let[Z,P]of w)se.has(Z)||(P.remove(),w.delete(Z));for(let Z of k){let{id:P,name:T}=Z,F=w.get(P);F||(F=document.createElement("button"),F.className=B?"hc-tag":"hc-pin",F.type="button",F.hidden=!0,F.innerHTML=B?"<i></i><span></span><small></small>":"<i></i><span hidden></span>",F.onclick=B?()=>Pt(P):()=>Wt(P),u.append(F),w.set(P,F));let G=F.querySelector("span");if(G.textContent!==T&&(G.textContent=T),B){let Y=J(Z.lights);F.dataset.lit=String(Y>0),F.lastElementChild.textContent=Y||"",E(F,T+s("\uFF0C",", ")+Rt(Z))}else{G.hidden=!K||!xt,F.dataset.lit=String(Z.on&&Z.available),F.dataset.offline=String(!Z.available),F.setAttribute("aria-pressed",String(P===D));let Y=Z.available?Z.on?Z.dimmable?Z.percent+"%":s("\u5DF2\u5F00","On"):s("\u5DF2\u5173","Off"):s("\u79BB\u7EBF","Offline");E(F,K?T+" / "+Y:T)}}tt(O,N,U)}function tt(K,Tt,xt=[]){if(q)return;if(O=K,U=xt,N=Tt,d.setAttribute("transform",`rotate(${-Tt} 24 24)`),!w.size){b.removeAttribute("d");return}let Vt=a.clientWidth,Gt=a.clientHeight;if(!Vt||!Gt)return;let k=a.getBoundingClientRect(),se=h.parentElement.getBoundingClientRect(),Z=Math.max(0,se.left-k.left),P=Math.min(Vt,se.right-k.left),T=y.hidden?Gt:Math.max(0,y.getBoundingClientRect().top-k.top-3),F=new Map((B?xt:K).map(nt=>[nt.id,nt])),G=[];for(let[nt,dt]of w){let X=F.get(nt);if(!X||!(X.x>=0&&X.x<=1&&X.y>=0&&X.y<=1)){dt.hidden=!0;continue}dt.hidden&&(dt.hidden=!1);let yt={pin:dt,x:X.x*Vt,y:X.y*Gt};nt===D?G.unshift(yt):G.push(yt)}let Y=!B&&n&&I.roomId;for(let nt of G){let{pin:dt}=nt;nt.w=Y?Math.max(dt.offsetWidth,dt.lastElementChild.offsetWidth):dt.offsetWidth,nt.h=dt.offsetHeight}let wt=[],vt="";for(let{pin:nt,x:dt,y:X,w:yt,h:ft}of G){let at=Z+yt/2,Et=P-yt/2,Dt=ft/2,ie=T-ft/2-(Y?20:0),V=B||Y?[0,-1,1,-2,2]:[0],zt=!1;if(at<=Et&&Dt<=ie)for(let pt of V){let Lt=Math.min(Et,Math.max(at,dt)),Ht=Math.min(ie,Math.max(Dt,X+pt*(ft+(Y?22:4)))),At=Math.hypot(Lt-dt,Ht-X);if(!(At>(B||Y?90:1))&&!wt.some(jt=>Math.abs(Lt-jt.x)<(yt+jt.w)/2+3&&Math.abs(Ht-jt.y)<(ft+jt.h)/2+(Y?22:3))){wt.push({x:Lt,y:Ht,w:yt,h:ft}),At>9&&(vt+=`M${dt} ${X}L${Lt} ${Ht}`),nt.style.left=Lt+"px",nt.style.top=Ht+"px",zt=!0;break}}zt||(nt.hidden=!0)}b.getAttribute("d")!==vt&&b.setAttribute("d",vt)}function ne(){let K=h.querySelector("[aria-pressed=true]");if(!K||!h.clientWidth)return;let Tt=K.getBoundingClientRect(),xt=h.getBoundingClientRect();K===h.firstElementChild?h.scrollLeft=0:Tt.left<xt.left?h.scrollLeft+=Tt.left-xt.left:Tt.right>xt.right&&(h.scrollLeft+=Tt.right-xt.right)}let gt=new ResizeObserver(()=>{cancelAnimationFrame(ct),ct=requestAnimationFrame(()=>{ne(),tt(O,N,U)})});gt.observe(h),gt.observe(a);function Mt(K,Tt,xt){let Vt=JSON.stringify(Tt.map(Gt=>[Gt.id,Gt.name]));K.dataset.items!==Vt&&(K.replaceChildren(...Tt.map(Gt=>new Option(Gt.name||Gt.id,Gt.id))),K.dataset.items=Vt),K.value=xt,K.hidden=Tt.length<2}function bt(K){if(q)return;I.planId!==K.planId||I.floorId!==K.floorId?(It(),z=!0,n||lt.update([],null)):n&&I.roomId!==K.roomId&&(lt.cancel(),D=null),I=K;let Tt=I.groups,xt=!!(Tt?.lights||I.lights).length;c.classList.toggle("hc-empty-plan",!xt),g.hidden=!t.onExpand||!xt,o(".hc-show-lights").hidden=!xt;let Vt=I.theme==="night";r.dataset.theme=I.theme,r.classList.toggle("dark",Vt);let Gt=Tt?.rooms.find(T=>T.id===I.roomId);n?(m.textContent=Gt?.name||I.title,m.disabled=!xt,v.disabled=!xt,E(m,m.textContent+s("\uFF0C\u9009\u62E9\u623F\u95F4",", choose a room"))):(S.textContent=I.title,S.title=I.title),M.textContent=Tt&&xt?Zt(Tt):I.status||"",n&&E(v,M.textContent+s("\uFF0C\u67E5\u770B\u5168\u5C4B\u706F\u5149",", see all lights")),o(".hc-hint").textContent=I.hint||"",o(".hc-edit").hidden=!I.canEdit,o(".hc-rail").hidden=!t.onRail,o(".hc-rail").textContent=I.safeCanvas?s("\u5207\u6362\u5230\u5168\u5BBD\u753B\u5E03","Use full width"):s("\u5207\u6362\u5230\u5B89\u5168\u533A\u753B\u5E03","Use inset canvas"),o(".hc-library-btn").hidden=!t.onLibrary,o(".hc-progress").hidden=!t.onGuide||!I.saved,o(".hc-template").hidden=!t.onTemplate||I.saved;let k=t.onLibrary||I.canEdit||n&&I.plans?.length>1;x.classList.toggle("hc-lights-only",!k),x.hidden=!k&&!xt,o(".hc-theme").innerHTML=Qn(Vt?"day":"moon"),E(o(".hc-theme"),Vt?s("\u6D45\u8272\u5916\u89C2","Light theme"):s("\u6DF1\u8272\u5916\u89C2","Dark theme"));for(let T of r.querySelectorAll("[data-view]"))T.setAttribute("aria-pressed",String(I.view===T.dataset.view));rt(I.expanded),Mt(_,I.plans||[],I.planId),Mt(p,I.floors,I.floorId);let se=new Map(Tt?.rooms.map(T=>[T.id,T])),Z=[null,...I.rooms.filter(T=>!Tt||!xt||T.id===I.roomId||se.get(T.id)?.lights.length)],P=JSON.stringify(Z.map(T=>[T?.id,T?.name,T?.type]));P!==W&&(W=P,h.replaceChildren(...Z.map(T=>{let F=document.createElement("button");F.type="button",F.innerHTML=Qn(Z0(T));let G=T?T.name||T.id:n?s("\u5168\u5C4B","Home"):s("\u5168\u90E8","All"),Y=document.createElement("span");return Y.textContent=G,F.title=G,F.append(Y),n&&F.append(document.createElement("sup")),F.onclick=()=>Pt(T?.id??null),F})));for(let[T,F]of Array.from(h.children).entries())if(F.setAttribute("aria-pressed",String((Z[T]?.id??null)===(I.roomId??null))),n){let G=se.get(Z[T]?.id),Y=G&&J(G.lights);F.lastElementChild.textContent=Y||"";let wt=G?.lights.length?Rt(G):T?s("\u672A\u7ED1\u5B9A\u706F\u5177","No lights linked"):M.textContent;F.setAttribute("aria-label",F.title+s("\uFF0C",", ")+wt)}ne(),Ft()}function It(){lt.resetBindings(),D=null}return{canvas:l,update:bt,project:tt,selectLight:Wt,setExpanded:rt,setLanguage(K){e===K||q||(e=K,R(),lt.setLanguage(e),W=void 0,I.rooms&&bt(I))},cancelAdjustment:lt.cancel,resetBindings:It,setUnavailable(K){o(".hc-fallback").hidden=!K,o(".hc-corners").hidden=a.hidden=!!K},destroy(){q=!0,cancelAnimationFrame(ct),gt.disconnect(),lt.destroy(),r.remove()}}}var lf=i=>typeof i=="string"&&/^(light|switch)\.[a-z0-9_]+$/.test(i);function cf(i,t={},{saved:e=!1,hasStaleBindings:n=!1}={}){if(!t||typeof t!="object"||Array.isArray(t))throw Error("Expected a bindings map");let s=new Map(Object.entries(t)),r=new Set(i.lights.map(o=>o.id));for(let[o,a]of s){if(!r.has(o)){if(!e)throw Error("Unknown lamp in bindings: "+o);n=!0,s.delete(o);continue}if(!lf(a))throw Error("Expected a light or switch entity for "+o)}return{model:i,links:s,hasStaleBindings:n,demo:!e&&!s.size&&!n}}async function K0(i,t){let e=await i.callWS({type:"house_control/plans/get",plan_id:t.plan_id,target:t.show_draft===!0?"auto":"published"});if(!e?.plan||e.source!=="published"&&!(t.show_draft===!0&&e.source==="draft"))throw Error("Missing published floor plan");if(!e.bindings)throw Error("Missing floor plan bindings");return e}function hf(i){return!!i&&i.connected!==!1&&i.connection?.connected!==!1}function J0(i,t){return hf(i)&&lf(t)?i.states?.[t]:void 0}function af(i,t){let e=i?.attributes??{},n=e.rgb_color,s=e.color_mode!=="color_temp"&&Array.isArray(n)&&n.length===3&&n.every(r=>Number.isInteger(r)&&r>=0&&r<=255)?"#"+n.map(r=>r.toString(16).padStart(2,"0")).join(""):null;return{available:i?.state==="on"||i?.state==="off",on:i?.state==="on",brightnessKnown:Number.isFinite(e.brightness)&&e.brightness>0,brightness:Number.isFinite(e.brightness)?Math.max(0,Math.min(1,e.brightness/255)):1,temp:Number.isFinite(e.color_temp_kelvin)?e.color_temp_kelvin:3e3,color:s,dimmable:(t===void 0||lf(t)&&t.startsWith("light."))&&Array.isArray(e.supported_color_modes)&&e.supported_color_modes.some(r=>["brightness","color_temp","hs","xy","rgb","rgbw","rgbww","white"].includes(r))}}function j0(i,t=()=>!0){return{read(e){return af(J0(i(),e),e)},write(e,n){if(!t())return!1;let s=i(),r=J0(s,e);if(!r||typeof n?.on!="boolean")return!1;let o=af(r,e);if(!o.available)return!1;let a={entity_id:e};if(n.brightness!==void 0){let l=n.brightness;if(!n.on||!o.dimmable||!Number.isFinite(l)||l<=0||l>1)return!1;a.brightness_pct=Math.max(1,Math.round(l*100))}return s.callService(e.split(".")[0],n.on?"turn_on":"turn_off",a)}}}var df={schemaVersion:"1.0",id:"southlight",name:"\u5357\u7A97",units:"m",theme:"natural",camera:{azimuth:24,elevation:49,mode:"isometric"},metadata:{source:"Arvol | Southlight | fictional apartment",estimatedDimensions:!0},floors:[{id:"home",name:"\u4E00\u5C42",height:2.8,interiorWallHeight:2.3,rooms:[{id:"lounge",name:"\u5BA2\u5385",aliases:["Lounge"],type:"living_room",polygon:[[0,2.4],[5,2.4],[5,6.6],[0,6.6]],floorMaterial:"light_oak"},{id:"dining",name:"\u9910\u5385",aliases:["Dining"],type:"dining_room",polygon:[[2.5,0],[5,0],[5,2.4],[2.5,2.4]],floorMaterial:"light_oak"},{id:"kitchen",name:"\u53A8\u623F",aliases:["Kitchen"],type:"open_kitchen",polygon:[[0,0],[2.5,0],[2.5,2.4],[0,2.4]],floorMaterial:"terrazzo"},{id:"office",name:"\u4E66\u623F",aliases:["Study"],type:"study",polygon:[[7.1,0],[10,0],[10,2.4],[7.1,2.4]],floorMaterial:"oak"},{id:"sleep",name:"\u5367\u5BA4",aliases:["Bedroom"],type:"bedroom",polygon:[[5,3.5],[10,3.5],[10,6.6],[5,6.6]],floorMaterial:"oak",wallMaterial:"soft_greige"},{id:"bath",name:"\u536B\u6D74",aliases:["Bathroom"],type:"bathroom",polygon:[[5,0],[7.1,0],[7.1,2.4],[5,2.4]],floorMaterial:"stone",wallMaterial:"ceramic_tile"},{id:"foyer",name:"\u7384\u5173",aliases:["Entry"],type:"entryway",polygon:[[5,2.4],[10,2.4],[10,3.5],[5,3.5]],floorMaterial:"light_oak"},{id:"terrace",name:"\u9633\u53F0",aliases:["Balcony"],type:"balcony",polygon:[[0,6.6],[5,6.6],[5,7.8],[0,7.8]],floorMaterial:"decking"}],walls:[{id:"kitchen_dining",kind:"open",start:[2.5,0],end:[2.5,2.4]},{id:"kitchen_lounge",kind:"open",start:[0,2.4],end:[2.5,2.4]},{id:"dining_lounge",kind:"open",start:[2.5,2.4],end:[5,2.4]},{id:"foyer_lounge",kind:"open",start:[5,2.4],end:[5,3.5]},{id:"rail_west",kind:"railing",height:1.1,start:[0,6.6],end:[0,7.8]},{id:"rail_south",kind:"railing",height:1.1,start:[0,7.8],end:[5,7.8]},{id:"rail_east",kind:"railing",height:1.1,start:[5,7.8],end:[5,6.6]}],openings:[{id:"entry_door",kind:"door",subtype:"single",from:[10,2.5],to:[10,3.4],height:2.2},{id:"bath_door",kind:"door",subtype:"single",from:[5.62,2.4],to:[6.46,2.4],height:2.15},{id:"office_door",kind:"door",subtype:"sliding",from:[7.65,2.4],to:[9.5,2.4],height:2.2},{id:"sleep_door",kind:"door",subtype:"single",from:[6.03,3.5],to:[6.93,3.5],height:2.15},{id:"terrace_door",kind:"door",subtype:"balcony_sliding",from:[.42,6.6],to:[4.6,6.6],height:2.25},{id:"dining_window",kind:"window",subtype:"floor_to_ceiling",from:[2.73,0],to:[4.72,0],sillHeight:.12,height:2.38},{id:"kitchen_window",kind:"window",subtype:"standard",from:[0,.84],to:[0,2.13],sillHeight:1.1,height:1.25},{id:"bath_window",kind:"window",subtype:"fixed",from:[5.37,0],to:[6.18,0],sillHeight:1.52,height:.78},{id:"office_window",kind:"window",subtype:"standard",from:[7.71,0],to:[9.62,0],sillHeight:.83,height:1.62},{id:"sleep_window",kind:"window",subtype:"bay",from:[6.02,6.6],to:[8.54,6.6],sillHeight:.46,height:1.94,bayDepth:.46}],furniture:[{id:"woven",type:"rug",roomId:"lounge",position:[2.07,4.68],dimensions:{width:2.24,depth:2.82,height:.016},color:"#b8ae9e"},{id:"linen_sofa",type:"sofa",roomId:"lounge",position:[3.31,4.73],rotation:-90,color:"#ded7c8"},{id:"low_table",type:"coffee_table",subtype:"round",roomId:"lounge",position:[2.02,4.8],dimensions:{width:.85,depth:.85,height:.34},color:"#79543a"},{id:"reading_chair",type:"armchair",roomId:"lounge",position:[1.12,3.25],rotation:38,color:"#9a6244"},{id:"console",type:"tv_stand",subtype:"floating",roomId:"lounge",position:[.35,4.86],rotation:90,color:"#846247"},{id:"screen",type:"tv",roomId:"lounge",position:[.16,4.86],rotation:90,elevation:.82},{id:"table",type:"dining_set",subtype:"4_seat",roomId:"dining",position:[3.69,1.25],dimensions:{width:1.47,depth:1.68,height:.8}},{id:"cold",type:"fridge",roomId:"kitchen",position:[.49,.48],color:"#77746e"},{id:"worktop",type:"kitchen_cabinet",subtype:"with_upper",roomId:"kitchen",position:[1.69,.43],dimensions:{width:1.54,depth:.62,height:.88}},{id:"sink",type:"sink",roomId:"kitchen",position:[.43,1.36],rotation:90},{id:"hob",type:"stove",roomId:"kitchen",position:[.43,2.07],rotation:90,dimensions:{width:.59,depth:.59,height:.88}},{id:"workdesk",type:"desk",roomId:"office",position:[8.77,.5],dimensions:{width:1.87,depth:.68,height:.76}},{id:"desk_chair",type:"chair",roomId:"office",position:[8.69,1.2],rotation:180,color:"#47433d"},{id:"library",type:"bookshelf",roomId:"office",position:[7.37,1.07],rotation:90,dimensions:{width:1.81,depth:.34,height:2.13}},{id:"bed",type:"double_bed",roomId:"sleep",position:[8.82,5.05],rotation:-90,color:"#d7cfbe"},{id:"stand_left",type:"nightstand",roomId:"sleep",position:[9.63,3.86],rotation:-90},{id:"stand_right",type:"nightstand",roomId:"sleep",position:[9.63,6.24],rotation:-90},{id:"closet",type:"wardrobe",subtype:"sliding",roomId:"sleep",position:[5.39,5.06],rotation:90,dimensions:{width:2.78,depth:.6,height:2.3}},{id:"basin",type:"vanity",roomId:"bath",position:[5.34,1.42],rotation:90},{id:"wc",type:"toilet",roomId:"bath",position:[5.76,.44]},{id:"shower",type:"shower",roomId:"bath",position:[6.52,.61],rotation:180},{id:"bench",type:"sideboard",roomId:"terrace",position:[4.61,7.2],rotation:-90,dimensions:{width:.91,depth:.46,height:.47}}],deviceAnchors:[{id:"lounge.glow",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"lounge",position:[2.02,4.8],elevation:2.18},{id:"dining.glow",name:"\u9910\u684C\u540A\u706F",kind:"light",subtype:"pendant",roomId:"dining",position:[3.69,1.25],elevation:1.93},{id:"kitchen.spots",name:"\u53A8\u623F\u5C04\u706F",kind:"light",subtype:"spots",roomId:"kitchen",position:[1.34,1.39],elevation:2.68},{id:"office.glow",name:"\u4E66\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"office",position:[8.68,1.29],elevation:2.68},{id:"sleep.cove",name:"\u5E8A\u5934\u706F\u5E26",kind:"light",subtype:"strip",roomId:"sleep",position:[9.77,5.05],rotation:90,length:2.38,elevation:1.23},{id:"bath.spots",name:"\u536B\u6D74\u706F",kind:"light",subtype:"spots",roomId:"bath",position:[6.1,1.44],elevation:2.58},{id:"foyer.spots",name:"\u7384\u5173\u706F",kind:"light",subtype:"spots",roomId:"foyer",position:[8.31,2.95],elevation:2.61}]}]};var Os=df.id,zM={"lounge.glow":"Lounge light","dining.glow":"Dining light","kitchen.spots":"Kitchen","office.glow":"Study light","sleep.cove":"Bedside","bath.spots":"Bathroom","foyer.spots":"Entry light"};function Q0(i){let t=structuredClone(df);if(!i){t.name="Southlight";let[e]=t.floors;e.name="Main floor";for(let n of e.rooms){let s=n.name;n.name=n.aliases[0],n.aliases=[s]}for(let n of e.deviceAnchors)n.name=zM[n.id]}return t}function tg(){return new Map([["lounge.glow",.68],["dining.glow",.45],["sleep.cove",.32]])}var Xa={version:1,name:"Studio",wallHeight:2.7,interiorWallHeight:1.25,camera:{azimuth:30,elevation:50},outdoorTemp:31,rooms:[{id:"main",name:"Studio",rect:[0,0,6.2,4.8],floor:"walnut"},{id:"bath",name:"Bathroom",rect:[6.2,0,2.2,2.6],floor:"tile"},{id:"hall",name:"Hall",rect:[6.2,2.6,2.2,2.2],floor:"stone"}],openings:[{type:"door",from:[6.2,3.2],to:[6.2,4.1]},{type:"door",from:[6.9,2.6],to:[7.7,2.6]},{type:"window",from:[0,1.2],to:[0,3.6]},{type:"window",from:[2.6,0],to:[4.2,0]}],furniture:[{type:"rug",pos:[2.2,3.2],size:[2.6,1.9],color:"#5b4a6e"},{type:"bed",pos:[1.2,1.25],width:1.6,color:"#b98a7a"},{type:"nightstand",pos:[2.45,.4]},{type:"sofa",pos:[2.2,4.25],rot:180,width:2.1,color:"#6f8f86"},{type:"coffeeTable",pos:[2.2,3.1]},{type:"desk",pos:[4.9,.5],width:1.4},{type:"bookshelf",pos:[.28,4.2],rot:90,width:.9,height:1.9},{type:"kitchen",pos:[4.6,4.38],rot:180,width:2.4,upper:!1},{type:"plant",pos:[5.75,2.4],height:1.3},{type:"vanity",pos:[7.3,.38],width:.9},{type:"toilet",pos:[6.6,1.7],rot:90},{type:"sideboard",pos:[8.1,3.7],rot:-90,width:1.1}],lights:[{id:"main.ceiling",name:"Ceiling",room:"main",type:"pendant",pos:[3.1,2.6],y:2,capabilities:["brightness","temp"]},{id:"main.bed",name:"Bedside",room:"main",type:"table",pos:[2.45,.4],y:.5},{id:"main.desk",name:"Desk lamp",room:"main",type:"table",pos:[5.4,.35],y:.76},{id:"main.shelf",name:"Shelf glow",room:"main",type:"strip",pos:[.14,4.2],y:1.95,rot:90,length:.9,capabilities:["brightness","color"],color:"#ff5fc4"},{id:"bath.ceiling",name:"Ceiling",room:"bath",type:"ceiling",pos:[7.3,1.4],capabilities:["brightness"]},{id:"hall.ceiling",name:"Ceiling",room:"hall",type:"spots",pos:[7.3,3.7],rot:90},{id:"main.tree",name:"Christmas tree",room:"main",type:"floor",pos:[5.75,1.6],seasonal:!0,tree:{style:"slim",height:1.6,color:"frosted",ornaments:"silver",topper:"snowflake",lights:"icy",effect:"twinkle"}}],acs:[{id:"main.ac",name:"Studio AC",room:"main",wall:"north",pos:[1.2,0],y:2.3}],cameras:[{id:"main.camera",name:"Studio camera",room:"main",wall:"north",pos:[5.85,0],aim:-38,tilt:30}],tvs:[{id:"main.screen",name:"TV",room:"main",pos:[6.1,3.1],rot:-90,width:1.1,wall:!0}],vacuums:[{id:"hall.vacuum",name:"Robot vacuum",room:"hall",pos:[7.9,4.7]}],scenes:[{id:"bright",name:"Bright",icon:"sun",lights:{"*":{on:!0,brightness:1,temp:4200}}},{id:"work",name:"Work",icon:"table",lights:{"*":{on:!1},"main.desk":{on:!0},"main.ceiling":{on:!0,brightness:.6,temp:4500}}},{id:"chill",name:"Chill",icon:"sofa",lights:{"*":{on:!1},"main.shelf":{on:!0,brightness:.8,color:"#ff5fc4"},"main.bed":{on:!0}}},{id:"off",name:"All off",icon:"moon",lights:{"*":{on:!1}},acs:{"*":{on:!1}},tvs:{"*":{on:!1}}}]};var VM={...Xa,camera:{azimuth:27,elevation:49},rooms:Xa.rooms.map(i=>i.id==="main"?{...i,floor:"oak"}:i),openings:Xa.openings.map(i=>i.type==="window"?{...i,sill:.38,head:2.43}:i),furniture:[{type:"bed",pos:[1.22,1.27],width:1.66},{type:"nightstand",pos:[2.45,.41]},{type:"desk",pos:[4.9,.5],width:1.68},{type:"rug",pos:[2.04,3.52],size:[2.8,1.92]},{type:"sofa",pos:[2.04,4.16],rot:180,width:2.35},{type:"coffeeTable",pos:[2.04,3.1],width:.86},{type:"bookshelf",pos:[.28,4.11],rot:90},{type:"kitchen",pos:[4.73,4.38],rot:180,width:2.49,upper:!1},{type:"vanity",pos:[6.95,.41],width:1.14,wallMirror:!1},{type:"shower",pos:[7.91,.7]},{type:"toilet",pos:[6.67,1.92],rot:90},{type:"sideboard",pos:[8.08,3.73],rot:-90,width:1.62}],lights:Xa.lights.filter(i=>!i.seasonal).map(i=>i.id==="main.shelf"?{...i,color:"#ffad70",intensity:.52}:{...i,capabilities:["brightness"]})};function eg(i){let t=i===void 0,e=mo(t?VM:i),n=Nm({...e,acs:[],tvs:[],cameras:[],vacuums:[],scenes:[]});for(let r of n.lights)!r.outlet&&!r.capabilities.includes("brightness")&&(r.capabilities=[...r.capabilities,"brightness"]);return{model:n,builtin:t,initialBrightness:t?new Map([["main.ceiling",.85],["main.bed",.48],["main.shelf",.65],["hall.ceiling",.72]]):void 0}}function zh({plan:i,bindings:t,sample:e},n){if(i===void 0&&e!==void 0){if(e!==Os||n?.saved)throw Error("Unknown or unavailable sample");let a=!!n?.chinese;return{model:Dh(Q0(a)),links:new Map,isV1:!0,builtin:!1,sample:e,chinese:a,demo:!0,initialBrightness:tg()}}if(i!==void 0&&(!i||typeof i!="object"||Array.isArray(i)))throw Error("Expected a floor plan object");if(E0(i))return{...cf(Dh(i),t,n),isV1:!0,builtin:!1};let{model:s,builtin:r,initialBrightness:o}=eg(i);return{...cf(s,t,n),isV1:!1,builtin:r,initialBrightness:o}}async function ng(i,t){let e=await K0(i,t);return{plan:zh({plan:e.plan,bindings:e.bindings},{saved:!0,hasStaleBindings:e.hasStaleBindings===!0}),source:e.source}}function vo(i,t){return t||i?.language||i?.locale?.language||globalThis.navigator?.language||"en"}function yo(i){return/^zh(?:[-_]|$)/i.test(vo(null,i))}var uf={pendant:'<path d="M12 2v5m-2 0h4v2h-4z"/><path class="shade" d="M4 16a8 7 0 0 1 16 0Z"/><path d="M10 18a2 2 0 0 0 4 0M5 19l-1 1m15-1 1 1"/>',table:'<path class="shade" d="M8 3h8l3 10H5Z"/><path d="M12 13v7m-4 1h8m0-7v3"/>',desk:'<path d="M4 21h12M9 21l-5-9 8-7 2 2"/><circle cx="4" cy="12" r="1.3" fill="currentColor"/><path class="shade" d="M10 13a6 6 0 0 1 9-7l2 1z"/><path d="m16 14 1 2m2-4 2 1"/>',strip:'<path class="shade" d="M3 9h18v6H3z"/><path d="M6 6V4m6 2V4m6 2V4M6 18v2m6-2v2m6-2v2M7 12h.1m4.9 0h.1m4.9 0h.1"/>',ceiling:'<path d="M3 5h18"/><path class="shade" d="M5 8h14v1a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5Z"/><path d="m6 16-2 2m8-1v3m6-4 2 2"/>',spots:'<path d="M3 4h18M7 4v4m10-4v4"/><path class="shade" d="m3 13 2-6 6 2-2 6zm12 2-2-6 6-2 2 6z"/><path d="m5 17-1 3m15-3 1 3"/>',floor:'<path class="shade" d="M8 3h8l2 8H6z"/><path d="M12 11v10m-4 0h8"/>',bulb:'<path class="shade" d="M9 16c0-3-3-3-3-8a6 6 0 0 1 12 0c0 5-3 5-3 8Z"/><path d="M10 19h4m-3 3h2"/>',reset:'<path d="M4.5 9A8 8 0 1 1 4 14M4 4v5h5"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/>',expand:'<path d="M9 4H4v5m11-5h5v5m-5 11h5v-5m-11 5H4v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"/>',home:'<path d="m3 10 9-7 9 7v10H3Z"/><path d="M10 20v-6h4v6"/>',main:'<path d="M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M5 18v2m14-2v2"/><path d="M6 14v-2a2 2 0 0 0-4 0v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-4 0v2Z"/>',bath:'<path d="M2 12h20M4 12v2a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5v-2M5 12V6a3 3 0 0 1 6 0M7 19l-1 2m11-2 1 2"/>',hall:'<path d="M3 21h18M6 21V3h12v18m-4-9h.3"/>',room:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v8h8"/>'};function Hh(i){return`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${Object.hasOwn(uf,i)?uf[i]:uf.bulb}</svg>`}var ff="sample:"+Os,GM=`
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
`,pf=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._config={},this._hass=null,this._plans=null,this._loadingPlans=!1,this._planError=null}setConfig(t){this._config={...t||{}},this._render()}set hass(t){let e=this._hass?.connection!==t?.connection||!this._online;this._hass=t,this._online=!!t?.callWS&&t.connected!==!1&&t.connection?.connected!==!1,this._online?e&&this._fetchPlans():(this._request=null,this._loadingPlans=!1,this._planError=!0,this.shadowRoot.childElementCount&&this._renderPlans()),(!this.shadowRoot.childElementCount||this._renderedChinese!==this._zh())&&this._render(!0)}_zh(){return yo(vo(this._hass,this._config.language))}_tr(t,e){return this._zh()?t:e}async _fetchPlans(){if(!this._online)return;let t=this._request={};this._loadingPlans=!0,this._planError=null,this.shadowRoot.childElementCount&&this._renderPlans();try{let e=await this._hass.callWS({type:"house_control/plans/list"});t===this._request&&(this._plans=Array.isArray(e?.plans)?e.plans:[])}catch{t===this._request&&(this._planError=!0)}finally{t===this._request&&(this._loadingPlans=!1,this._renderPlans())}}_emit(t){let e={...this._config,...t};for(let n of["plan_id","sample","title","theme","language"])e[n]||delete e[n];e.view_mode==="isometric"&&delete e.view_mode,e.low_quality||delete e.low_quality,e.show_draft||delete e.show_draft,this._config=e,"language"in t&&this._renderedChinese!==this._zh()&&this._render(!0),("plan_id"in t||"show_draft"in t)&&this._renderPlans(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}_render(t=!1){let e=this._config||{},n=this.shadowRoot,s=t&&n.querySelector("#hc-title"),r=s&&n.activeElement===s;this._renderedChinese=this._zh(),this.lang=this._renderedChinese?"zh-Hans":"en",n.innerHTML=`<style>${GM}</style>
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
      </div>`,this._renderPlans();let o=n.querySelector("#hc-plan"),a=n.querySelector("#hc-title"),l=n.querySelector("#hc-theme"),c=n.querySelector("#hc-view"),h=n.querySelector("#hc-lang"),u=n.querySelector("#hc-lowq"),d=n.querySelector("#hc-draft");a.value=s?s.value:e.title||"",r&&(a.focus({preventScroll:!0}),a.setSelectionRange(s.selectionStart,s.selectionEnd)),l.value=e.theme==="architectural"?"natural":e.theme||"",c.value=e.view_mode||"isometric",h.value=e.language?this._tr("zh-Hans","en"):"",u.checked=!!e.low_quality,d.checked=e.show_draft===!0,o.onchange=()=>{let f=o.value===ff;this._emit({plan_id:f?void 0:o.value,sample:f?Os:void 0,show_draft:!1})},a.onchange=()=>this._emit({title:a.value.trim()}),l.onchange=()=>this._emit({theme:l.value}),c.onchange=()=>this._emit({view_mode:c.value}),h.onchange=()=>this._emit({language:h.value}),u.onchange=()=>this._emit({low_quality:u.checked}),d.onchange=()=>this._emit({show_draft:d.checked}),n.querySelector("#hc-refresh").onclick=()=>this._fetchPlans()}_renderPlans(){let t=this.shadowRoot,e=this._plans||[],n=this._config.plan_id||"",s=e.find(u=>u.id===n);t.querySelector("#hc-refresh").disabled=this._loadingPlans||!this._online;let r=t.querySelector("#hc-plan");r.replaceChildren();let o=!n&&!this._config.plan&&this._config.sample===Os,a=Object.keys(this._config.bindings||{}).length>0;(o||!this._config.plan&&!a)&&r.add(new Option(this._tr("\u5357\u7A97\uFF0872 m\xB2 \u793A\u4F8B\uFF09","Southlight (72 m\xB2 sample)"),ff));let l=this._config.plan?this._tr("YAML \u5185\u8054\u6237\u578B","Inline YAML plan"):a?this._tr("\u7ECF\u5178\u516C\u5BD3\uFF08\u5DF2\u6709\u7ED1\u5B9A\uFF09","Classic Studio (linked)"):this._tr("\u7ECF\u5178\u516C\u5BD3\uFF086 \u4E2A\u706F\u4F4D\uFF09","Classic Studio (6 lights)");(this._config.plan||a||!o&&!n)&&r.add(new Option(l,""));for(let u of e){let d=u.hasPublished?u.hasDraft?this._tr("\uFF08\u6709\u672A\u53D1\u5E03\u7684\u4FEE\u6539\uFF09"," (unpublished changes)"):this._tr("\uFF08\u5DF2\u53D1\u5E03\uFF09"," (published)"):this._tr("\uFF08\u4EC5\u8349\u7A3F\uFF09"," (draft only)");r.add(new Option(`${u.name||u.id} \u2014 ${u.id}${d}`,u.id))}if(n&&!s){let u=this._loadingPlans||this._planError||!this._plans?"":this._tr("\uFF08\u672A\u627E\u5230\uFF09"," (not found)");r.add(new Option(n+u,n))}r.value=o?ff:n;let c=t.querySelector("#hc-draft");c.disabled=!n,c.checked=this._config.show_draft===!0;let h=t.querySelector("#hc-plan-hint");this._loadingPlans||!this._plans&&!this._planError?h.textContent=this._tr("\u6B63\u5728\u52A0\u8F7D\u5DF2\u4FDD\u5B58\u7684\u6237\u578B\u2026","Loading saved plans\u2026"):this._planError?h.textContent=this._tr("\u65E0\u6CD5\u5237\u65B0\u6237\u578B\u5217\u8868\uFF0C\u8BF7\u68C0\u67E5\u8FDE\u63A5\u548C Arvol \u96C6\u6210\u540E\u91CD\u8BD5\u3002","Could not refresh plans. Check the connection and Arvol integration, then retry."):o?h.textContent=this._tr("\u793A\u4F8B\u91CC\u7684\u706F\u53EA\u7528\u4E8E\u6F14\u793A\u3002\u8981\u63A7\u5236\u5BB6\u91CC\u7684\u706F\uFF0C\u8BF7\u9009\u62E9\u5DF2\u7ED1\u5B9A\u706F\u5149\u7684\u6237\u578B\u3002","Sample lights are simulated locally. Select a saved plan to control linked devices."):s?.hasDraft&&!s.hasPublished&&this._config.show_draft!==!0?h.textContent=this._tr("\u8FD9\u4E2A\u6237\u578B\u8FD8\u6CA1\u53D1\u5E03\u3002\u8BF7\u5148\u53D1\u5E03\uFF0C\u6216\u52FE\u9009\u300C\u4F18\u5148\u663E\u793A\u672A\u53D1\u5E03\u8349\u7A3F\u300D\u3002","This floor plan is still a draft. Publish it or select \u201CShow unpublished draft\u201D below."):e.length?h.textContent=this._tr(`\u5171 ${e.length} \u4E2A\u6237\u578B\u3002\u53D1\u5E03\u6237\u578B\u6216\u66F4\u6539\u706F\u5149\u7ED1\u5B9A\u540E\uFF0C\u5361\u7247\u4F1A\u81EA\u52A8\u66F4\u65B0\u3002`,`${e.length} saved ${e.length===1?"plan":"plans"}. The card updates when you publish a plan or change its linked lights.`):h.textContent=this._tr("\u8FD8\u6CA1\u6709\u6237\u578B\u3002\u6253\u5F00\u4FA7\u8FB9\u680F\u7684 Arvol \u5DE5\u4F5C\u53F0\uFF0C\u7528 AI \u521B\u5EFA\u6216\u4ECE\u6587\u4EF6\u5BFC\u5165\u3002","No saved plans yet. Open Arvol in the sidebar to create one with AI or import a plan.")}};customElements.get("ha-house-control-editor")||customElements.define("ha-house-control-editor",pf);function ig(i,t,e){return Math.max(0,t)+(i>0&&Math.abs(e-i)<=2?i:0)}function WM(i,t,e,n){let s=Math.max(0,i);return n&&(!e||e>=t-1)?`calc(100dvh - ${s}px)`:Math.max(0,(e||t)-s)+"px"}function sg(i,t,e){let n=window.visualViewport,s=window.CSS?.supports("height","100dvh"),r=t.querySelector("#haMenuBtn"),o=t.querySelector(".rail-probe"),a,l,c,h=()=>{a=0;let p=i.getBoundingClientRect(),g=document.documentElement.clientWidth;if(!g||!p.width||n&&Math.abs(n.scale-1)>.01)return;let w=window.screen.width-g,y=o.offsetHeight,b=o.offsetWidth;t.classList.toggle("has-rail",!!(y||b)),t.style.setProperty("--hc-left",ig(y,p.left,w)+"px"),t.style.setProperty("--hc-right",ig(b,g-p.right,w)+"px"),r&&((n?.height||window.innerHeight)>p.top&&i.style.setProperty("--hc-height",WM(p.top,window.innerHeight,n?.height,s)),r.hidden=!i.narrow&&p.left>=44&&Math.abs(p.left-y)>2)},u=()=>{a||(a=requestAnimationFrame(h))},d=()=>{u(),clearTimeout(l),clearTimeout(c),l=setTimeout(f,150),c=setTimeout(()=>{f(),e()},750)};function f(){a&&cancelAnimationFrame(a),h()}let x=new ResizeObserver(d);for(let p of[i,t,o])x.observe(p);let _=[[window,"resize"],[window,"orientationchange"],[window,"pageshow"],[document,"visibilitychange"],[n,"resize"],[n,"scroll"]];for(let[p,g]of _)p?.addEventListener(g,d);return h(),d(),{settle:d,dispose(){x.disconnect();for(let[p,g]of _)p?.removeEventListener(g,d);cancelAnimationFrame(a),clearTimeout(l),clearTimeout(c)}}}var Vh=`:host {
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
`;var rg=i=>i==="architectural"?"natural":i,og={"main.ceiling":["\u4E3B\u706F","Pendant"],"main.bed":["\u5E8A\u5934\u706F","Bedside"],"main.desk":["\u4E66\u684C\u706F","Desk"],"main.shelf":["\u4E66\u67B6\u706F\u5E26","Shelf"],"bath.ceiling":["\u6D74\u5BA4\u706F","Bathroom"],"hall.ceiling":["\u7384\u5173\u706F","Hall"]},mf=class extends HTMLElement{static getStubConfig(){return{sample:Os}}static getConfigElement(){return document.createElement("ha-house-control-editor")}constructor(){super(),this.attachShadow({mode:"open"})}getCardSize(){return 12}setConfig(t){if(this.rawConfig&&this.configLanguage!==t.language&&[...Object.keys(this.rawConfig),...Object.keys(t)].every(n=>n==="language"||this.rawConfig[n]===t[n])){this.rawConfig=t,this.configLanguage=t.language,this.isConnected?this.tiles?this._syncLanguage():this.planId&&this._renderPlanStatus():this._localizeSample();return}let e=t.plan_id?null:zh(t,{chinese:yo(vo(this.home,t.language))});this._disconnectPlan(),this.stop(),this.rawConfig=t,this.plan=e,this.titleText=t.title,this.configLanguage=t.language,this.themeName=rg(t.theme||e?.model.v1?.theme||"night"),this.lowQuality=!!t.low_quality,this.viewMode=t.view_mode||"isometric",this.showDraft=t.show_draft===!0,this.planId=t.plan_id||null,this.loadedPlanSource=null,this._bindLights(),this.planError=null,this.isConnected&&this._mount()}set hass(t){let e=this.home?.connection!==t?.connection;this.home=t,this.isConnected&&(this.planId&&((e||!this._online())&&this._disconnectPlan(),this._connectPlan()),this.tiles&&(this.chinese!==this.useChinese()?this._syncLanguage():this.sync()))}_online(){return hf(this.home)}_bindLights(){this._lights?.dispose(),this._lights=this.plan&&Ju(this.plan,j0(()=>this.home,()=>!this.planError&&!this._refreshing),()=>{this.tiles&&this._renderLights()}),this.store=this._lights?.store}_mount(){this.plan&&!this._lights&&this._bindLights(),this.plan&&this.start(),this.planId&&this._connectPlan()}_connectPlan(){this._online()&&this.home?.callWS&&(this._planSubToken||this._subscribePlanEvents(),this._planRequest||this._loadPlanFromHA()),this.plan||this._renderPlanStatus()}_disconnectPlan(){this._planRequest=null,this._refreshing=!1,this._unsubscribePlanEvents()}_renderPlanStatus(){let t=[this._online(),this.planError,this.useChinese()].join("/");if(this._statusKey===t)return;this._statusKey=t,this.lang=this.useChinese()?"zh-Hans":"en";let e=(o,a)=>this.useChinese()?o:a,n=this.shadowRoot;n.innerHTML=`<style></style><ha-card><div class="plan-status">
      <span role="status"></span><button type="button" hidden></button>
    </div></ha-card>`,n.querySelector("style").textContent=Vh;let s=n.querySelector("button");s.textContent=e("\u91CD\u8BD5","Retry"),s.hidden=!this.planError||!this._online(),s.onclick=()=>this._loadPlanFromHA();let r=this._online()?this.planError?this.planError==="not_found"&&!this.showDraft?e("\u627E\u4E0D\u5230\u5DF2\u53D1\u5E03\u7684\u6237\u578B\u3002\u8BF7\u68C0\u67E5\u6237\u578B ID\u3002\u5982\u679C\u53EA\u6709\u8349\u7A3F\uFF0C\u8BF7\u5148\u53D1\u5E03\uFF0C\u6216\u5728\u5361\u7247\u8BBE\u7F6E\u91CC\u52FE\u9009\u300C\u4F18\u5148\u663E\u793A\u672A\u53D1\u5E03\u8349\u7A3F\u300D\u3002","No published floor plan found. Check the plan ID, publish the draft or select \u201CShow unpublished draft\u201D in the card settings."):e("\u6237\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u96C6\u6210\u548C\u6237\u578B\u914D\u7F6E\u3002","Could not load the floor plan. Check the integration and card settings."):e("\u6B63\u5728\u52A0\u8F7D\u6237\u578B\u2026","Loading floor plan\u2026"):e("\u7B49\u5F85\u8FDE\u63A5 Home Assistant\u2026","Waiting for Home Assistant\u2026");n.querySelector("span").textContent=r}async _loadPlanFromHA(){if(!this.isConnected||!this.planId||!this.home?.callWS||!this._online())return;let t=this._planRequest={};this.plan?(this.board?.resetBindings?.(),this._refreshing=!0,this._refreshControls()):(this.planError=null,this._renderPlanStatus());try{let{plan:e,source:n}=await ng(this.home,this.rawConfig);if(this._planRequest!==t)return;this.stop(),this._refreshing=!1,this.plan=e,this.planError=null,this.loadedPlanSource=n,this.themeName=rg(this.rawConfig.theme||e.model.v1?.theme||"natural"),this._bindLights(),this.start()}catch(e){if(this._planRequest!==t)return;this._refreshing=!1,this.planError=e?.code||"error",!this.plan||this.planError==="not_found"?(this.stop(),this.plan=null,this._bindLights(),this._renderPlanStatus()):this._showRefreshError()}}_showRefreshError(){this.notice("\u6237\u578B\u66F4\u65B0\u5931\u8D25\uFF0C\u663E\u793A\u4E0A\u6B21\u52A0\u8F7D\u7684\u7248\u672C\u3002","Could not refresh the floor plan. Showing the previous version.");let t=document.createElement("button");t.type="button",t.textContent=this.tr("\u91CD\u8BD5","Retry"),t.onclick=()=>this._loadPlanFromHA(),this.message.append(t),this._refreshControls()}_subscribePlanEvents(){if(!this.planId||!this.home?.connection?.subscribeEvents)return;let t={};this._planSubToken=t,this.home.connection.subscribeEvents(e=>{if(this._planSubToken!==t)return;let n=e?.data||{};if(n.plan_id&&n.plan_id!==this.planId)return;let s=n.action||"updated";if(s==="deleted"&&n.plan_id===this.planId){this._planRequest=null,this.stop(),this._lights?.dispose(),this.plan=this.store=this._lights=this.loadedPlanSource=null,this.planError="not_found",this._renderPlanStatus();return}(this.showDraft||this.loadedPlanSource==="draft"||["published","bindings_saved","updated"].includes(s))&&this._loadPlanFromHA()},"house_control_plan_updated").then(e=>{if(this._planSubToken===t)this._planEventUnsub=e;else return e?.()}).catch(()=>{this._planSubToken===t&&(this._subRetry=setTimeout(()=>{this._planSubToken!==t||!this.isConnected||!this._online()||(this._subscribePlanEvents(),this._loadPlanFromHA())},3e4))})}_unsubscribePlanEvents(){clearTimeout(this._subRetry),this._planSubToken=null;try{this._planEventUnsub?.()?.catch?.(()=>{})}catch{}this._planEventUnsub=null}connectedCallback(){this.rawConfig&&this._mount()}disconnectedCallback(){this._disconnectPlan(),this.stop(),this._lights?.dispose(),this._lights=this.store=null}stop(){this._statusKey=null,this._viewportWatch?.dispose(),this._viewportWatch=null,this.roomObserver?.disconnect(),this.observer?.disconnect(),this.visibility?.disconnect(),this.world?.dispose(),this.v1Unsub?.(),this.board?.destroy(),this.board=this.world=this.v1Unsub=this.tiles=null,this._legacyLabels=this._notice=null,this.online=void 0,this.shadowRoot.replaceChildren()}useChinese(){return yo(vo(this.home,this.configLanguage))}_localizeSample(){let t=this.useChinese();if(!this.plan?.sample||this.plan.chinese===t)return;let e=zh(this.rawConfig,{chinese:t});Object.assign(this.plan.model,e.model),this.plan.chinese=t}_syncLanguage(){this.chinese=this.useChinese(),this.lang=this.chinese?"zh-Hans":"en",this._localizeSample(),this.board?.setLanguage(this.chinese),this._legacyLabels?.(),this.board||this._syncEditButton(),this._lights.sync()||this._renderLights(),this.planError?this._showRefreshError():this._notice&&this.notice(...this._notice)}start(){this.chinese=this.useChinese(),this.lang=this.chinese?"zh-Hans":"en",this._localizeSample();let{model:t,links:e,builtin:n,demo:s,isV1:r}=this.plan,o=this.shadowRoot,a=this.tr=(p,g)=>this.chinese?p:g;if(r)return this._startBoard();o.innerHTML=`<style></style><ha-card>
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
    </ha-card>`;let l=p=>o.querySelector(p);l("style").textContent=Vh,this.hint=l(".status"),this.message=l(".message"),this.plan.hasStaleBindings&&this.notice("\u90E8\u5206\u5DF2\u7ED1\u5B9A\u7684\u706F\u4F4D\u4E0D\u5728\u8FD9\u4E2A\u7248\u672C\u91CC\uFF0C\u8BF7\u5230\u5DE5\u4F5C\u53F0\u68C0\u67E5\u706F\u5149\u7ED1\u5B9A\u3002","Some linked lights are missing from this version. Check the links in Studio.");let c=this.editBtn=l(".edit"),h=l(".reset"),u=l(".expand"),d=(p,g,w)=>{p.innerHTML=Hh(g),p.setAttribute("aria-label",w),p.title=w};c.onclick=()=>this._openEditor(),this._syncEditButton(),h.onclick=()=>{this.selectRoom(null),this.world?.resetView()};let f=p=>{l(".layout").classList.toggle("expanded",p),u.setAttribute("aria-pressed",String(p)),p?d(u,"collapse",a("\u663E\u793A\u706F\u5149\u63A7\u5236","Show controls")):d(u,"expand",a("\u653E\u5927\u6237\u578B","Expand model"))};u.onclick=()=>f(u.getAttribute("aria-pressed")!=="true"),l(".layout").onkeydown=p=>{p.key==="Escape"&&f(!1)};let x=l("select");x.hidden=t.levels.length<2;for(let p of t.levels)x.add(new Option(p.name||p.id,p.id));x.onchange=()=>{this.selectRoom(null),this.world?.setLevel(x.value),this.updateRooms(x.value)},this.tiles=new Map,this.roomButtons=new Map,this.level=t.levels[0].id,this.showHover=p=>{this.tiles.get(this.hovered)?.tile.classList.remove("hovered"),this.hovered=p,this.tiles.get(p)?.tile.classList.add("hovered")};for(let p of t.lights){if(!s&&!e.has(p.id))continue;let g=document.createElement("div");g.className="tile";let w=n&&p.id==="main.desk"?"desk":p.type;g.innerHTML=`<button type="button">
        <span class="top"><span class="icon">${Hh(w)}</span><span class="switch" aria-hidden="true"></span></span>
        <span class="label"><b></b><small></small></span>
      </button><input type="range" min="1" max="100" hidden>`;let y=g.querySelector("button"),b=g.querySelector("input"),S=g.querySelector("small");b.oninput=()=>{S.textContent=b.value+"%",b.style.setProperty("--value",b.value+"%")},b.onchange=()=>this.send(p.id,b.valueAsNumber),y.onclick=()=>this.send(p.id),g.onpointerenter=M=>{M.pointerType!=="touch"&&this.highlight(p.id,1)},g.onpointerleave=()=>this.highlight(p.id,0),this.tiles.set(p.id,{tile:g,button:y,input:b,info:S,lamp:p}),l(".controls").append(g)}let _=l("canvas");this._legacyLabels=()=>{l("h2").textContent=this.titleText||(n?a("\u6211\u7684\u516C\u5BD3","Studio"):t.name),d(c,"edit",a("\u7F16\u8F91\u6B64\u6237\u578B","Edit floor plan")),d(h,"reset",a("\u91CD\u7F6E\u89C6\u89D2","Reset view")),f(u.getAttribute("aria-pressed")==="true"),x.setAttribute("aria-label",a("\u697C\u5C42","Floor")),_.setAttribute("aria-label",a("\u4E09\u7EF4\u6237\u578B","3D floor plan"));for(let p of this.tiles.values()){let{lamp:g,tile:w,button:y,input:b}=p;p.name=n&&og[g.id]?a(...og[g.id]):g.name,w.querySelector("b").textContent=y.title=p.name,b.setAttribute("aria-label",p.name+a("\u4EAE\u5EA6"," brightness"))}this.updateRooms(this.level,this.selectedRoom)},this.selectedRoom=null,this._legacyLabels(),this.roomObserver=new ResizeObserver(()=>this._revealRoom()),this.roomObserver.observe(l(".rooms")),this.sync(),this.planError&&this._showRefreshError();try{this.world=m0(_,this.plan,this.store,{onPick:p=>{p?.kind==="light"?this.send(p.id):this.selectRoom(p?.id??null)},onHover:p=>{this.showHover(p?.id),_.title=this.tiles.get(p?.id)?.name??""},onLevel:p=>{x.value=p}}),this.world.setInsets(3,8),this.observer=new ResizeObserver(()=>this.world?.resize()),this.observer.observe(_),this.visibility=new IntersectionObserver(([p])=>this.world?.setRunning(p.isIntersecting)),this.visibility.observe(_),matchMedia("(prefers-reduced-motion: reduce)").matches||this.world.intro()}catch(p){console.warn("Arvol: renderer unavailable",p),l(".stage").hidden=h.hidden=u.hidden=!0,l(".layout").classList.add("flat"),this.notice("\u65E0\u6CD5\u663E\u793A\u4E09\u7EF4\u6237\u578B\uFF0C\u8BF7\u68C0\u67E5 WebGL 2 \u652F\u6301\u3002","3D view unavailable. Check WebGL 2 support.")}}_openEditor(t="edit"){if(!this.planId||!this.home?.user?.is_admin)return;let e=`/house-control?plan_id=${encodeURIComponent(this.planId)}&mode=${t}`;window.history.pushState(null,"",e),window.dispatchEvent(new Event("location-changed"))}_startBoard(){let{model:t,demo:e,links:n,hasStaleBindings:s}=this.plan,r=this.shadowRoot;r.innerHTML=`<style></style><ha-card class="board-card">
      <div class="rail-probe" aria-hidden="true"></div>
      <div class="layout"></div><div class="message" role="status" hidden></div>
    </ha-card>`,r.querySelector("style").textContent=Vh,this.message=r.querySelector(".message");let o=r.querySelector(".layout");this._viewportWatch=sg(this,r.querySelector(".board-card"),()=>this.world?.resize()),this.level=t.levels[0].id,this.selectedRoom=null,this.expanded=!1,this.tiles=new Map(t.lights.filter(l=>e||n.has(l.id)).map(l=>[l.id,{lamp:l}]));let a=l=>{this.expanded=l,o.classList.toggle("expanded",l),this.board.setExpanded(l)};this.board=of(o,{chinese:this.chinese,onSend:(l,c)=>this.send(l,c),onGroup:l=>this._groupAction(l),onRoom:l=>this.selectRoom(l),onExpand:a,onEdit:()=>this._openEditor(),onGuide:()=>this._openEditor("guide"),onReset:()=>{this.selectRoom(null),this.world?.resetView()},onZoom:l=>this.world?.zoomBy(l),onTheme:l=>{this.themeName=l,this.world?.setTheme(l),this._updateBoard()},onView:l=>{this.viewMode=l,this.world?.setViewMode(l),this._updateBoard()},onFloor:l=>{t.levels.some(c=>c.id===l)&&(this.level=l,this.world?.setFloor(l),this.selectRoom(null))}}),this.sync(),s&&this.notice("\u90E8\u5206\u5DF2\u7ED1\u5B9A\u7684\u706F\u4F4D\u4E0D\u5728\u8FD9\u4E2A\u7248\u672C\u91CC\uFF0C\u8BF7\u5230\u5DE5\u4F5C\u53F0\u68C0\u67E5\u706F\u5149\u7ED1\u5B9A\u3002","Some linked lights are missing from this version. Check the links in Studio.");try{let l=this.world=nf(this.board.canvas,t.v1,{theme:this.themeName,lowQuality:this.lowQuality,viewMode:this.viewMode,onProject:(c,h,u)=>this.board?.project(c,h,u),onPick:c=>{c?.kind==="room"?this.selectRoom(c.id):c||this.selectRoom(null)},onLightToggle:c=>this._pickLight(c)});for(let[c,h]of Object.entries(this.store.state.lights))l.setLightState(c,h);this.v1Unsub=this.store.on(({id:c})=>l.setLightState(c,this.store.state.lights[c]))}catch(l){console.warn("Arvol: renderer unavailable",l),this.board.setUnavailable(!0)}this.planError&&this._showRefreshError()}_pickLight(t){let e=this.tiles.get(t)?.lamp;if(!e||e.level!==this.level)return;e.room!==this.selectedRoom&&this.selectRoom(e.room);let n=this.plan.links.get(t),r=dr(this.plan,this.level,this.selectedRoom).find(o=>o.id===t||n&&this.plan.links.get(o.id)===n);r&&this.board.selectLight(r.id)}_groupAction(t){if(!(!this.board||!this._lights||this.planError||this._refreshing||!this.plan.demo&&!this._online()))return this._lights.groupAction(t)}_updateBoard(){let{model:t,links:e,demo:n}=this.plan,s=!!this.planError||!!this._refreshing,r=this._lights.controls(this.level,this.selectedRoom,s),o=this._lights.groups(this.level,s),l=[!n&&!this._online()&&this.tr("\u5DF2\u65AD\u5F00","Offline"),this.loadedPlanSource==="draft"&&this.tr("\u8349\u7A3F","Draft"),n&&this.tr("\u6F14\u793A","Demo")].filter(Boolean).join(this.tr("\uFF0C",", "));this.canEdit=!!(this.planId&&this.home?.user?.is_admin),this.board.update({planId:this.planId||t.v1.id,title:this.titleText||t.name,status:!e.size&&!n&&!this.plan.hasStaleBindings?this.tr("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"):this._lightStatus(r),hint:l,theme:this.themeName,view:this.viewMode,canEdit:this.canEdit,saved:this.canEdit,expanded:this.expanded,floors:t.levels,floorId:this.level,rooms:t.rooms.filter(c=>c.level===this.level),roomId:this.selectedRoom,lights:r,groups:o})}highlight(t,e){let n=this.world?.lights?.get(t);!n||n.hoverGoal===e||(n.hoverGoal=e,this.store.update(t,{}))}updateRooms(t,e=null){this.level=t;let n=this.shadowRoot.querySelector(".rooms");n.replaceChildren(),n.setAttribute("aria-label",this.tr("\u9009\u62E9\u623F\u95F4","Select a room")),this.roomButtons.clear();let s={main:["\u8D77\u5C45\u5BA4","Studio"],bath:["\u6D74\u5BA4","Bath"],hall:["\u7384\u5173","Hall"]},r=this.plan.model.rooms.filter(a=>a.level===t),o=(a,l,c)=>{let h=document.createElement("button");h.type="button",h.innerHTML=Hh(l),h.append(document.createTextNode(c)),h.onclick=()=>this.selectRoom(a),this.roomButtons.set(a,h),n.append(h)};o(null,"home",this.tr("\u5168\u90E8","All"));for(let a of r){let l=this.plan.builtin;o(a.id,l?a.id:"room",l?this.tr(...s[a.id]):a.name)}n.hidden=r.length<2,this.selectRoom(e)}selectRoom(t){if(this.board){let n=this.plan.model.rooms.some(s=>s.level===this.level&&s.id===t);this.selectedRoom=n?t:null,this.world?.focusRoom(this.selectedRoom),this._updateBoard();return}this.roomButtons.has(t)||(t=null),this.selectedRoom=t,this.world?.focus(t?{kind:"room",id:t}:null);for(let[n,s]of this.roomButtons)s.setAttribute("aria-pressed",String(n===t));this._revealRoom();let e=new Set(dr(this.plan,this.level,t).map(n=>n.id));for(let{lamp:n,tile:s}of this.tiles.values())s.hidden=!e.has(n.id);this.summary()}_revealRoom(){let t=this.shadowRoot.querySelector(".rooms"),e=t?.querySelector("[aria-pressed=true]");if(!e||!t.clientWidth)return;let n=t.getBoundingClientRect(),s=e.getBoundingClientRect();s.left<n.left?t.scrollLeft+=s.left-n.left-4:s.right>n.right&&(t.scrollLeft+=s.right-n.right+4)}summary(){let t=[...this.tiles].filter(([,n])=>!n.tile.hidden),e=t.map(([n])=>this.store.state.lights[n]);this.shadowRoot.querySelector(".controls").classList.toggle("single",t.length===1),this.shadowRoot.querySelector(".summary").textContent=this._lightStatus(e)}_lightStatus(t){if(!this.plan.links.size&&this.plan.hasStaleBindings)return this.tr("\u6CA1\u6709\u6709\u6548\u7ED1\u5B9A","No valid bindings");if(!t.length)return this.selectedRoom?this.tr("\u6B64\u623F\u95F4\u6CA1\u6709\u53EF\u63A7\u706F\u5177","No controllable lights in this room"):this.tr("\u6B64\u697C\u5C42\u6CA1\u6709\u53EF\u63A7\u706F\u5177","No controllable lights on this floor");if(t.every(n=>!n.available))return this.tr("\u706F\u5177\u4E0D\u53EF\u7528","Lights unavailable");let e=t.filter(n=>n.on).length;return e?this.tr(e+" \u76CF\u706F\u4EAE\u7740",e+(e===1?" light on":" lights on")):this.tr("\u672A\u5F00\u706F","No lights on")}_refreshControls(){if(this.board)this._updateBoard();else for(let t of this.tiles.keys())this.paint(t)}notice(t,e){this._notice=t?[t,e]:null,this.message.textContent=this._notice?this.tr(t,e):"",this.message.hidden=!this._notice}_syncEditButton(){if(!this.editBtn)return;let t=!!this.home?.user?.is_admin;this.editBtn.hidden=!this.planId||!t}sync(){this.board||this._syncEditButton();let t=this.board&&this.canEdit!==!!(this.planId&&this.home?.user?.is_admin);!this._lights.sync()&&(t||this.online!==this._online())&&this._renderLights()}_renderLights(){let{demo:t}=this.plan,e=this.online=this._online();if(this._refreshControls(),this.board)return;this.summary();let n=this.loadedPlanSource==="draft";this.hint.hidden=!t&&e&&!n,this.hint.textContent=!e&&!t?this.tr("\u5DF2\u65AD\u5F00","Offline"):n&&t?this.tr("\u8349\u7A3F\u6F14\u793A","Draft demo"):n?this.tr("\u8349\u7A3F","Draft"):this.tr("\u6F14\u793A","Demo")}paint(t){let{tile:e,input:n,button:s,info:r}=this.tiles.get(t),o=this._lights.isBusy(t),a=this.store.state.lights[t],l=a.dimmable,c=Math.max(1,Math.round(a.brightness*100));e.classList.toggle("on",a.on),e.classList.toggle("unavailable",!a.available);let h=/^#[a-f0-9]{6}$/i.test(a.color)?a.color:a.temp>4700?"#bcddff":a.temp>3600?"#ffe4ae":"#ffc06e";e.style.setProperty("--hue",h),e.classList.toggle("adjustable",l&&a.on),s.setAttribute("aria-pressed",String(a.on)),s.disabled=n.disabled=!!o||!a.available||!!this.planError||!!this._refreshing,n.hidden=!l||!a.on,n.disabled||=!a.on,n.style.visibility=a.on?"visible":"hidden",n.matches(":active")||(n.value=c,n.style.setProperty("--value",c+"%")),r.textContent=a.available?a.on?l?c+"%":this.tr("\u5DF2\u6253\u5F00","On"):this.tr("\u5DF2\u5173\u95ED","Off"):this.tr("\u4E0D\u53EF\u7528","Unavailable")}async send(t,e){let n=this.tiles?.get(t),s=this._lights;if(!(!n||!s||s.isBusy(t)||n.button?.disabled||this.planError||this._refreshing)){this.plan.demo||this.notice("");try{await s.send(t,e)}catch{s===this._lights&&this.tiles?.get(t)===n&&!this.planError&&this.notice("\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u548C\u63A7\u5236\u6743\u9650\u3002","Could not control this light. Check the device and your permissions.")}}}};customElements.get("ha-house-control")||(customElements.define("ha-house-control",mf),(window.customCards??=[]).push({type:"ha-house-control",name:"Arvol",preview:!0,get description(){return yo(globalThis.document?.documentElement?.lang||void 0)?"\u5728 3D \u6237\u578B\u56FE\u4E0A\u63A7\u5236\u706F\u5149":"Control your lights on a 3D floor plan."}}));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
