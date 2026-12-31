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
var Yf=0,Ad=1,Zf=2;var qi=1,Jf=2,Yr=3,Ri=0,Fn=1,In=2,ii=0,Zr=1,Yn=2,Rd=3,Cd=4,Kf=5;var js=100,jf=101,Qf=102,tp=103,ep=104,np=200,ip=201,sp=202,rp=203,Id=204,Pd=205,op=206,ap=207,lp=208,cp=209,hp=210,dp=211,up=212,fp=213,pp=214,bl=0,wl=1,Ml=2,Nr=3,Sl=4,El=5,Tl=6,Al=7,Ld=0,mp=1,gp=2,pi=0,aa=1,la=2,ca=3,$i=4,ha=5,da=6,ua=7;var Dd=300,bs=301,Qs=302,nc=303,ic=304,fa=306,cs=1e3,wi=1001,Rl=1002,vn=1003,xp=1004;var pa=1005;var bn=1006,sc=1007;var ws=1008;var Bn=1009,Nd=1010,Ud=1011,Jr=1012,rc=1013,mi=1014,si=1015,hn=1016,oc=1017,ac=1018,Kr=1020,Fd=35902,Od=35899,Bd=1021,kd=1022,ri=1023,Si=1026,Ms=1027,lc=1028,cc=1029,Ss=1030,hc=1031;var dc=1033,ma=33776,ga=33777,xa=33778,ya=33779,uc=35840,fc=35841,pc=35842,mc=35843,gc=36196,xc=37492,yc=37496,vc=37488,_c=37489,va=37490,bc=37491,wc=37808,Mc=37809,Sc=37810,Ec=37811,Tc=37812,Ac=37813,Rc=37814,Cc=37815,Ic=37816,Pc=37817,Lc=37818,Dc=37819,Nc=37820,Uc=37821,Fc=36492,Oc=36494,Bc=36495,kc=36283,zc=36284,_a=36285,Hc=36286;var Io=2300,Cl=2301,vl=2302,fd=2303,pd=2400,md=2401,gd=2402;var yp=3200;var Vc=0,vp=1,gi="",Je="srgb",Po="srgb-linear",Lo="linear",Ue="srgb";var _l=7680;var _p=519,bp=512,wp=513,Mp=514,Gc=515,Sp=516,Ep=517,Wc=518,Tp=519,zd=35044,Xc=35048;var Hd="300 es",ui=2e3,Ur=2001;function q0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Do(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ap(){let i=Do("canvas");return i.style.display="block",i}var lf={},Fr=null;function No(...i){let t="THREE."+i.shift();Fr?Fr("log",t,...i):console.log(t,...i)}function Rp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function he(...i){i=Rp(i);let t="THREE."+i.shift();if(Fr)Fr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function pe(...i){i=Rp(i);let t="THREE."+i.shift();if(Fr)Fr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zs(...i){let t=i.join(" ");t in lf||(lf[t]=!0,he(...i))}function Cp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ip={[bl]:wl,[Ml]:Tl,[Sl]:Al,[Nr]:El,[wl]:bl,[Tl]:Ml,[Al]:Sl,[El]:Nr},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cf=1234567,Lr=Math.PI/180,Hs=180/Math.PI;function Mi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function Vd(i,t){return(i%t+t)%t}function Y0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Z0(i,t,e){return i!==t?(e-i)/(t-i):0}function Ao(i,t,e){return(1-e)*i+e*t}function J0(i,t,e,n){return Ao(i,t,1-Math.exp(-e*n))}function K0(i,t=1){return t-Math.abs(Vd(i,t*2)-t)}function j0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Q0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function tg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function eg(i,t){return i+Math.random()*(t-i)}function ng(i){return i*(.5-Math.random())}function ig(i){i!==void 0&&(cf=i);let t=cf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sg(i){return i*Lr}function rg(i){return i*Hs}function og(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ag(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:he("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ee={DEG2RAD:Lr,RAD2DEG:Hs,generateUUID:Mi,clamp:ye,euclideanModulo:Vd,mapLinear:Y0,inverseLerp:Z0,lerp:Ao,damp:J0,pingpong:K0,smoothstep:j0,smootherstep:Q0,randInt:tg,randFloat:eg,randFloatSpread:ng,seededRandom:ig,degToRad:sg,radToDeg:rg,isPowerOfTwo:og,ceilPowerOfTwo:ag,floorPowerOfTwo:lg,setQuaternionFromProperEuler:cg,normalize:ke,denormalize:di},St=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ti=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],w=r[o+3];if(u!==w||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*w;p<0&&(d=-d,f=-f,m=-m,w=-w,p=-p);let x=1-a;if(p<.9995){let b=Math.acos(p),v=Math.sin(b);x=Math.sin(x*b)/v,a=Math.sin(a*b)/v,l=l*x+d*a,c=c*x+f*a,h=h*x+m*a,u=u*x+w*a}else{l=l*x+d*a,c=c*x+f*a,h=h*x+m*a,u=u*x+w*a;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zh.copy(this).projectOnVector(t),this.sub(zh)}reflect(t){return this.sub(zh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zh=new I,hf=new Ti,xe=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],w=s[0],p=s[3],x=s[6],b=s[1],v=s[4],_=s[7],M=s[2],S=s[5],g=s[8];return r[0]=o*w+a*b+l*M,r[3]=o*p+a*v+l*S,r[6]=o*x+a*_+l*g,r[1]=c*w+h*b+u*M,r[4]=c*p+h*v+u*S,r[7]=c*x+h*_+u*g,r[2]=d*w+f*b+m*M,r[5]=d*p+f*v+m*S,r[8]=d*x+f*_+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/m;return t[0]=u*w,t[1]=(s*c-h*n)*w,t[2]=(a*n-s*o)*w,t[3]=d*w,t[4]=(h*e-s*l)*w,t[5]=(s*r-a*e)*w,t[6]=f*w,t[7]=(n*l-c*e)*w,t[8]=(o*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hh.makeScale(t,e)),this}rotate(t){return zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hh.makeRotation(-t)),this}translate(t,e){return zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hh=new xe,df=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hg(){let i={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ue&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Po]:{primaries:t,whitePoint:n,transfer:Lo,toXYZ:df,fromXYZ:uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:df,fromXYZ:uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var Te=hg();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,Il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gr===void 0&&(gr=Do("canvas")),gr.width=t.width,gr.height=t.height;let s=gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Do("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dg=0,Or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vh(s[o].image)):r.push(Vh(s[o]))}else r=Vh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Il.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var ug=0,Gh=new I,Un=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wi,s=wi,r=bn,o=ws,a=ri,l=Bn,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Mi(),this.name="",this.source=new Or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Gh).x}get height(){return this.source.getSize(Gh).y}get depth(){return this.source.getSize(Gh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cs:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cs:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Dd;Un.DEFAULT_ANISOTROPY=1;var De=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],w=l[2],p=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-w)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+w)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(f+1)/2,M=(x+1)/2,S=(h+d)/4,g=(u+w)/4,y=(m+p)/4;return v>_&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=g/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=y/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=g/r,s=y/r),this.set(n,s,r,e),this}let b=Math.sqrt((p-m)*(p-m)+(u-w)*(u-w)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(p-m)/b,this.y=(u-w)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pl=class extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new Un(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Pl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Uo=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ll=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,m,w,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,w,p)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,w,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=m,x[11]=w,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,w=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-w*c,e[9]=-a*l,e[2]=w-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,w=c*u;e[0]=d+w*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=w+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,w=c*u;e[0]=d-w*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=w-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,w=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+w,e[1]=l*u,e[5]=w*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,w=a*c;e[0]=l*h,e[4]=w-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-w*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,w=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+w,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=w*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fg,t,pg)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ss.crossVectors(n,Hn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ss.crossVectors(n,Hn)),ss.normalize(),Ga.crossVectors(Hn,ss),s[0]=ss.x,s[4]=Ga.x,s[8]=Hn.x,s[1]=ss.y,s[5]=Ga.y,s[9]=Hn.y,s[2]=ss.z,s[6]=Ga.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],w=n[6],p=n[10],x=n[14],b=n[3],v=n[7],_=n[11],M=n[15],S=s[0],g=s[4],y=s[8],E=s[12],R=s[1],P=s[5],F=s[9],D=s[13],N=s[2],H=s[6],z=s[10],U=s[14],ot=s[3],$=s[7],W=s[11],q=s[15];return r[0]=o*S+a*R+l*N+c*ot,r[4]=o*g+a*P+l*H+c*$,r[8]=o*y+a*F+l*z+c*W,r[12]=o*E+a*D+l*U+c*q,r[1]=h*S+u*R+d*N+f*ot,r[5]=h*g+u*P+d*H+f*$,r[9]=h*y+u*F+d*z+f*W,r[13]=h*E+u*D+d*U+f*q,r[2]=m*S+w*R+p*N+x*ot,r[6]=m*g+w*P+p*H+x*$,r[10]=m*y+w*F+p*z+x*W,r[14]=m*E+w*D+p*U+x*q,r[3]=b*S+v*R+_*N+M*ot,r[7]=b*g+v*P+_*H+M*$,r[11]=b*y+v*F+_*z+M*W,r[15]=b*E+v*D+_*U+M*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],w=t[7],p=t[11],x=t[15],b=l*f-c*d,v=a*f-c*u,_=a*d-l*u,M=o*f-c*h,S=o*d-l*h,g=o*u-a*h;return e*(w*b-p*v+x*_)-n*(m*b-p*M+x*S)+s*(m*v-w*M+x*g)-r*(m*_-w*S+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],w=t[13],p=t[14],x=t[15],b=e*a-n*o,v=e*l-s*o,_=e*c-r*o,M=n*l-s*a,S=n*c-r*a,g=s*c-r*l,y=h*w-u*m,E=h*p-d*m,R=h*x-f*m,P=u*p-d*w,F=u*x-f*w,D=d*x-f*p,N=b*D-v*F+_*P+M*R-S*E+g*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/N;return t[0]=(a*D-l*F+c*P)*H,t[1]=(s*F-n*D-r*P)*H,t[2]=(w*g-p*S+x*M)*H,t[3]=(d*S-u*g-f*M)*H,t[4]=(l*R-o*D-c*E)*H,t[5]=(e*D-s*R+r*E)*H,t[6]=(p*_-m*g-x*v)*H,t[7]=(h*g-d*_+f*v)*H,t[8]=(o*F-a*R+c*y)*H,t[9]=(n*R-e*F-r*y)*H,t[10]=(m*S-w*_+x*b)*H,t[11]=(u*_-h*S-f*b)*H,t[12]=(a*E-o*P-l*y)*H,t[13]=(e*P-n*E+s*y)*H,t[14]=(w*v-m*M-p*b)*H,t[15]=(h*M-u*v+d*b)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,w=o*h,p=o*u,x=a*u,b=l*c,v=l*h,_=l*u,M=n.x,S=n.y,g=n.z;return s[0]=(1-(w+x))*M,s[1]=(f+_)*M,s[2]=(m-v)*M,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+x))*S,s[6]=(p+b)*S,s[7]=0,s[8]=(m+v)*g,s[9]=(p-b)*g,s[10]=(1-(d+w))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=xr.set(s[0],s[1],s[2]).length(),a=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),li.copy(this);let c=1/o,h=1/a,u=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ui,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,w;if(l)m=r/(o-r),w=o*r/(o-r);else if(a===ui)m=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(a===Ur)m=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ui,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,w;if(l)m=1/(o-r),w=o/(o-r);else if(a===ui)m=-2/(o-r),w=-(o+r)/(o-r);else if(a===Ur)m=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xr=new I,li=new Se,fg=new I(0,0,0),pg=new I(1,1,1),ss=new I,Ga=new I,Hn=new I,ff=new Se,pf=new Ti,Wi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ff,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pf.setFromEuler(this),this.setFromQuaternion(pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mg=0,mf=new I,yr=new Ti,Oi=new Se,Wa=new I,vo=new I,gg=new I,xg=new Ti,gf=new I(1,0,0),xf=new I(0,1,0),yf=new I(0,0,1),vf={type:"added"},yg={type:"removed"},vr={type:"childadded",child:null},Wh={type:"childremoved",child:null},ln=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Wi,n=new Ti,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new xe}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(gf,t)}rotateY(t){return this.rotateOnAxis(xf,t)}rotateZ(t){return this.rotateOnAxis(yf,t)}translateOnAxis(t,e){return mf.copy(t).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gf,t)}translateY(t){return this.translateOnAxis(xf,t)}translateZ(t){return this.translateOnAxis(yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wa.copy(t):Wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(vo,Wa,this.up):Oi.lookAt(Wa,vo,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Oi),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vf),vr.child=t,this.dispatchEvent(vr),vr.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yg),Wh.child=t,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vf),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,gg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,xg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new I(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},vg={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let w of t.hand.values()){let p=e.getJointPose(w,n),x=this._getHandJoint(c,w);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function Xh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=Vd(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xh(o,r,t+1/3),this.g=Xh(o,r,t),this.b=Xh(o,r,t-1/3)}return Te.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Pp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Te.workingToColorSpace(Rn.copy(this),t),Math.round(ye(Rn.r*255,0,255))*65536+Math.round(ye(Rn.g*255,0,255))*256+Math.round(ye(Rn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(Rn.copy(this),e);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=Je){Te.workingToColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,s=Rn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(rs),this.setHSL(rs.h+t,rs.s+e,rs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rs),t.getHSL(Xa);let n=Ao(rs.h,Xa.h,e),s=Ao(rs.s,Xa.s,e),r=Ao(rs.l,Xa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Ut;Ut.NAMES=Pp;var Vs=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new I,Bi=new I,qh=new I,ki=new I,_r=new I,br=new I,_f=new I,$h=new I,Yh=new I,Zh=new I,Jh=new De,Kh=new De,jh=new De,Vi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),Bi.subVectors(n,e),qh.subVectors(t,e);let o=ci.dot(ci),a=ci.dot(Bi),l=ci.dot(qh),c=Bi.dot(Bi),h=Bi.dot(qh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Jh.setScalar(0),Kh.setScalar(0),jh.setScalar(0),Jh.fromBufferAttribute(t,e),Kh.fromBufferAttribute(t,n),jh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Jh,r.x),o.addScaledVector(Kh,r.y),o.addScaledVector(jh,r.z),o}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),Bi.subVectors(t,e),ci.cross(Bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ci.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,n),br.subVectors(r,n),$h.subVectors(t,n);let l=_r.dot($h),c=br.dot($h);if(l<=0&&c<=0)return e.copy(n);Yh.subVectors(t,s);let h=_r.dot(Yh),u=br.dot(Yh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(_r,o);Zh.subVectors(t,r);let f=_r.dot(Zh),m=br.dot(Zh);if(m>=0&&f<=m)return e.copy(r);let w=f*c-l*m;if(w<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(br,a);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return _f.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(_f,a);let x=1/(p+w+d);return o=w*x,a=d*x,e.copy(n).addScaledVector(_r,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$e=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_o),$a.subVectors(this.max,_o),wr.subVectors(t.a,_o),Mr.subVectors(t.b,_o),Sr.subVectors(t.c,_o),os.subVectors(Mr,wr),as.subVectors(Sr,Mr),Fs.subVectors(wr,Sr);let e=[0,-os.z,os.y,0,-as.z,as.y,0,-Fs.z,Fs.y,os.z,0,-os.x,as.z,0,-as.x,Fs.z,0,-Fs.x,-os.y,os.x,0,-as.y,as.x,0,-Fs.y,Fs.x,0];return!Qh(e,wr,Mr,Sr,$a)||(e=[1,0,0,0,1,0,0,0,1],!Qh(e,wr,Mr,Sr,$a))?!1:(Ya.crossVectors(os,as),e=[Ya.x,Ya.y,Ya.z],Qh(e,wr,Mr,Sr,$a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new I,new I,new I,new I,new I,new I,new I,new I],hi=new I,qa=new $e,wr=new I,Mr=new I,Sr=new I,os=new I,as=new I,Fs=new I,_o=new I,$a=new I,Ya=new I,Os=new I;function Qh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Os.fromArray(i,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),l=t.dot(Os),c=e.dot(Os),h=n.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var an=new I,Za=new St,_g=0,Fe=class extends Ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zd,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Za.fromBufferAttribute(this,e),Za.applyMatrix3(t),this.setXY(e,Za.x,Za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=di(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=di(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=di(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array),r=ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Fo=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Oo=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},bg=new $e,bo=new I,td=new I,Cn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bo.subVectors(t,this.center);let e=bo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(td.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bo.copy(t.center).add(td)),this.expandByPoint(bo.copy(t.center).sub(td))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wg=0,jn=new Se,ed=new ln,Er=new I,Vn=new $e,wo=new $e,yn=new I,_e=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(q0(t)?Oo:Fo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return ed.lookAt(t),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $e);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(Vn.min,wo.min),Vn.expandByPoint(yn),yn.addVectors(Vn.max,wo.max),Vn.expandByPoint(yn)):(Vn.expandByPoint(wo.min),Vn.expandByPoint(wo.max))}Vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)yn.fromBufferAttribute(a,c),l&&(Er.fromBufferAttribute(t,c),yn.add(Er)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let y=0;y<n.count;y++)a[y]=new I,l[y]=new I;let c=new I,h=new I,u=new I,d=new St,f=new St,m=new St,w=new I,p=new I;function x(y,E,R){c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,R),d.fromBufferAttribute(r,y),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,R),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(w.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),a[y].add(w),a[E].add(w),a[R].add(w),l[y].add(p),l[E].add(p),l[R].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let y=0,E=b.length;y<E;++y){let R=b[y],P=R.start,F=R.count;for(let D=P,N=P+F;D<N;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new I,_=new I,M=new I,S=new I;function g(y){M.fromBufferAttribute(s,y),S.copy(M);let E=a[y];v.copy(E),v.sub(M.multiplyScalar(M.dot(E))).normalize(),_.crossVectors(S,E);let P=_.dot(l[y])<0?-1:1;o.setXYZW(y,v.x,v.y,v.z,P)}for(let y=0,E=b.length;y<E;++y){let R=b[y],P=R.start,F=R.count;for(let D=P,N=P+F;D<N;D+=3)g(t.getX(D+0)),g(t.getX(D+1)),g(t.getX(D+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),w=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,w),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let w=0,p=l.length;w<p;w++){a.isInterleavedBufferAttribute?f=l[w]*a.data.stride+a.offset:f=l[w]*h;for(let x=0;x<h;x++)d[m++]=c[f++]}return new Fe(d,h,u)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zd,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Nn=new I,ti=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=di(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array),r=ke(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){No("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){No("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},nd=new I,Mg=new I,Sg=new xe,Gn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nd.subVectors(n,e).cross(Mg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(nd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sg.getNormalMatrix(t),s=this.coplanarPoint(nd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Eg=0,Ai=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=Zr,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Pd,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_p,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_l,this.stencilZFail=_l,this.stencilZPass=_l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new St().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hi=new I,id=new I,Ja=new I,Ka=new I,Gs=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){id.copy(t).add(e).multiplyScalar(.5),Ja.copy(e).sub(t).normalize(),Ka.copy(this.origin).sub(id);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ja),a=Ka.dot(this.direction),l=-Ka.dot(Ja),c=Ka.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let w=1/h;u*=w,d*=w,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(id).addScaledVector(Ja,d),f}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,m=e.x-o.x,w=e.y-o.y,p=e.z-o.z,x=n.x-o.x,b=n.y-o.y,v=n.z-o.z,_=Math.abs(l),M=Math.abs(c),S=Math.abs(h),g,y,E,R,P,F,D,N,H,z,U,ot;if(_>=M&&_>=S?(E=l,F=u,H=m,ot=x,l>=0?(g=c,y=h,R=d,P=f,D=w,N=p,z=b,U=v):(g=h,y=c,R=f,P=d,D=p,N=w,z=v,U=b)):M>=S?(E=c,F=d,H=w,ot=b,c>=0?(g=h,y=l,R=f,P=u,D=p,N=m,z=v,U=x):(g=l,y=h,R=u,P=f,D=m,N=p,z=x,U=v)):(E=h,F=f,H=p,ot=v,h>=0?(g=l,y=c,R=u,P=d,D=m,N=w,z=x,U=b):(g=c,y=l,R=d,P=u,D=w,N=m,z=b,U=x)),E===0)return null;let $=g/E,W=y/E,q=1/E,ft=R-$*F,yt=P-W*F,Lt=D-$*H,Bt=N-W*H,Zt=z-$*ot,J=U-W*ot,st=Zt*Bt-J*Lt,It=ft*J-yt*Zt,et=Lt*yt-Bt*ft;if(s){if(st<0||It<0||et<0)return null}else if((st<0||It<0||et<0)&&(st>0||It>0||et>0))return null;let wt=st+It+et;if(wt===0)return null;let X=q*(st*F+It*H+et*ot);return(wt>0?X<0:X>0)?null:this.at(X/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bf=new Se,Bs=new Gs,ja=new Cn,wf=new I,Qa=new I,tl=new I,el=new I,sd=new I,nl=new I,Mf=new I,il=new I,vt=class extends ln{constructor(t=new _e,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){nl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(sd.fromBufferAttribute(u,t),o?nl.addScaledVector(sd,h):nl.addScaledVector(sd.sub(e),h))}e.add(nl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(ja.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(ja,wf)===null||Bs.origin.distanceToSquared(wf)>(t.far-t.near)**2))&&(bf.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(bf),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,w=d.length;m<w;m++){let p=d[m],x=o[p.materialIndex],b=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=b,M=v;_<M;_+=3){let S=a.getX(_),g=a.getX(_+1),y=a.getX(_+2);s=sl(this,x,t,n,c,h,u,S,g,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),w=Math.min(a.count,f.start+f.count);for(let p=m,x=w;p<x;p+=3){let b=a.getX(p),v=a.getX(p+1),_=a.getX(p+2);s=sl(this,o,t,n,c,h,u,b,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,w=d.length;m<w;m++){let p=d[m],x=o[p.materialIndex],b=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=b,M=v;_<M;_+=3){let S=_,g=_+1,y=_+2;s=sl(this,x,t,n,c,h,u,S,g,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),w=Math.min(l.count,f.start+f.count);for(let p=m,x=w;p<x;p+=3){let b=p,v=p+1,_=p+2;s=sl(this,o,t,n,c,h,u,b,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Tg(i,t,e,n,s,r,o,a){let l;if(t.side===Fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ri,a),l===null)return null;il.copy(a),il.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(il);return c<e.near||c>e.far?null:{distance:c,point:il.clone(),object:i}}function sl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Qa),i.getVertexPosition(l,tl),i.getVertexPosition(c,el);let h=Tg(i,t,e,n,Qa,tl,el,Mf);if(h){let u=new I;Vi.getBarycoord(Mf,Qa,tl,el,u),s&&(h.uv=Vi.getInterpolatedAttribute(s,a,l,c,u,new St)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,a,l,c,u,new St)),o&&(h.normal=Vi.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};Vi.getNormal(Qa,tl,el,d.normal),h.face=d,h.barycoord=u}return h}var ko=class extends Un{constructor(t=null,e=1,n=1,s,r,o,a,l,c=vn,h=vn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zr=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new Se,Sf=new Se,rl=[],Ef=new $e,Ag=new Se,Mo=new vt,So=new Cn,hs=class extends vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ag)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $e),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),Ef.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Ef)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),So.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(So)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(n),t.ray.intersectsSphere(So)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Sf.multiplyMatrices(n,Tr),Mo.matrixWorld=Sf,Mo.raycast(t,rl);for(let o=0,a=rl.length;o<a;o++){let l=rl[o];l.instanceId=r,l.object=this,e.push(l)}rl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ko(new Float32Array(s*this.count),s,this.count,lc,si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ks=new Cn,Rg=new St(.5,.5),ol=new I,Hr=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],w=r[9],p=r[10],x=r[11],b=r[12],v=r[13],_=r[14],M=r[15];if(s[0].setComponents(c-o,f-h,x-m,M-b).normalize(),s[1].setComponents(c+o,f+h,x+m,M+b).normalize(),s[2].setComponents(c+a,f+u,x+w,M+v).normalize(),s[3].setComponents(c-a,f-u,x-w,M-v).normalize(),n)s[4].setComponents(l,d,p,_).normalize(),s[5].setComponents(c-l,f-d,x-p,M-_).normalize();else if(s[4].setComponents(c-l,f-d,x-p,M-_).normalize(),e===ui)s[5].setComponents(c+l,f+d,x+p,M+_).normalize();else if(e===Ur)s[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=Rg.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ol.x=s.normal.x>0?t.max.x:t.min.x,ol.y=s.normal.y>0?t.max.y:t.min.y,ol.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ei=class extends Ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Dl=new I,Nl=new I,Tf=new Se,Eo=new Gs,al=new Cn,rd=new I,Af=new I,Vr=class extends ln{constructor(t=new _e,e=new ei){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Dl.fromBufferAttribute(e,s-1),Nl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Dl.distanceTo(Nl);t.setAttribute("lineDistance",new se(n,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(s),al.radius+=r,t.ray.intersectsSphere(al)===!1)return;Tf.copy(s).invert(),Eo.copy(t.ray).applyMatrix4(Tf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let w=f,p=m-1;w<p;w+=c){let x=h.getX(w),b=h.getX(w+1),v=ll(this,t,Eo,l,x,b,w);v&&e.push(v)}if(this.isLineLoop){let w=h.getX(m-1),p=h.getX(f),x=ll(this,t,Eo,l,w,p,m-1);x&&e.push(x)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let w=f,p=m-1;w<p;w+=c){let x=ll(this,t,Eo,l,w,w+1,w);x&&e.push(x)}if(this.isLineLoop){let w=ll(this,t,Eo,l,m-1,f,m-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ll(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Dl.fromBufferAttribute(a,s),Nl.fromBufferAttribute(a,r),e.distanceSqToSegment(Dl,Nl,rd,Af)>n)return;rd.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(rd);if(!(c<t.near||c>t.far))return{distance:c,point:Af.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Rf=new I,Cf=new I,fi=class extends Vr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Rf.fromBufferAttribute(e,s),Cf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rf.distanceTo(Cf);t.setAttribute("lineDistance",new se(n,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gr=class extends Ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},If=new Se,xd=new Gs,cl=new Cn,hl=new I,ds=class extends ln{constructor(t=new _e,e=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,t.ray.intersectsSphere(cl)===!1)return;If.copy(s).invert(),xd.copy(t.ray).applyMatrix4(If);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,w=f;m<w;m++){let p=c.getX(m);hl.fromBufferAttribute(u,p),Pf(hl,p,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,w=f;m<w;m++)hl.fromBufferAttribute(u,m),Pf(hl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pf(i,t,e,n,s,r,o){let a=xd.distanceSqToPoint(i);if(a<e){let l=new I;xd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var zo=class extends Un{constructor(t=[],e=bs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cn=class extends Un{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends Un{constructor(t,e,n=mi,s,r,o,a=vn,l=vn,c,h=Si,u=1){if(h!==Si&&h!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ul=class extends us{constructor(t,e=mi,n=bs,s,r,o=vn,a=vn,l,c=Si){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ho=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ve=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function m(w,p,x,b,v,_,M,S,g,y,E){let R=_/g,P=M/y,F=_/2,D=M/2,N=S/2,H=g+1,z=y+1,U=0,ot=0,$=new I;for(let W=0;W<z;W++){let q=W*P-D;for(let ft=0;ft<H;ft++){let yt=ft*R-F;$[w]=yt*b,$[p]=q*v,$[x]=N,c.push($.x,$.y,$.z),$[w]=0,$[p]=0,$[x]=S>0?1:-1,h.push($.x,$.y,$.z),u.push(ft/g),u.push(1-W/y),U+=1}}for(let W=0;W<y;W++)for(let q=0;q<g;q++){let ft=d+q+H*W,yt=d+q+H*(W+1),Lt=d+(q+1)+H*(W+1),Bt=d+(q+1)+H*W;l.push(ft,yt,Bt),l.push(yt,Lt,Bt),ot+=6}a.addGroup(f,ot,E),f+=ot,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ws=class i extends _e{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,m=n*2+r,w=s+1,p=new I,x=new I;for(let b=0;b<=m;b++){let v=0,_=0,M=0,S=0;if(b<=n){let E=b/n,R=E*Math.PI/2;_=-h-t*Math.cos(R),M=t*Math.sin(R),S=-t*Math.cos(R),v=E*u}else if(b<=n+r){let E=(b-n)/r;_=-h+E*e,M=t,S=0,v=u+E*d}else{let E=(b-n-r)/n,R=E*Math.PI/2;_=h+t*Math.sin(R),M=t*Math.cos(R),S=t*Math.sin(R),v=u+d+E*u}let g=Math.max(0,Math.min(1,v/f)),y=0;b===0?y=.5/s:b===m&&(y=-.5/s);for(let E=0;E<=s;E++){let R=E/s,P=R*Math.PI*2,F=Math.sin(P),D=Math.cos(P);x.x=-M*D,x.y=_,x.z=M*F,a.push(x.x,x.y,x.z),p.set(-M*D,S,M*F),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+y,g)}if(b>0){let E=(b-1)*w;for(let R=0;R<s;R++){let P=E+R,F=E+R+1,D=b*w+R,N=b*w+R+1;o.push(P,F,D),o.push(F,N,D)}}}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Xs=class i extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new I,h=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ge=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,w=[],p=n/2,x=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function b(){let _=new I,M=new I,S=0,g=(e-t)/n;for(let y=0;y<=r;y++){let E=[],R=y/r,P=R*(e-t)+t;for(let F=0;F<=s;F++){let D=F/s,N=D*l+a,H=Math.sin(N),z=Math.cos(N);M.x=P*H,M.y=-R*n+p,M.z=P*z,u.push(M.x,M.y,M.z),_.set(H,g,z).normalize(),d.push(_.x,_.y,_.z),f.push(D,1-R),E.push(m++)}w.push(E)}for(let y=0;y<s;y++)for(let E=0;E<r;E++){let R=w[E][y],P=w[E+1][y],F=w[E+1][y+1],D=w[E][y+1];(t>0||E!==0)&&(h.push(R,P,D),S+=3),(e>0||E!==r-1)&&(h.push(P,F,D),S+=3)}c.addGroup(x,S,0),x+=S}function v(_){let M=m,S=new St,g=new I,y=0,E=_===!0?t:e,R=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),m++;let P=m;for(let F=0;F<=s;F++){let N=F/s*l+a,H=Math.cos(N),z=Math.sin(N);g.x=E*z,g.y=p*R,g.z=E*H,u.push(g.x,g.y,g.z),d.push(0,R,0),S.x=H*.5+.5,S.y=z*.5*R+.5,f.push(S.x,S.y),m++}for(let F=0;F<s;F++){let D=M+F,N=P+F;_===!0?h.push(N,N+1,D):h.push(N+1,N,D),y+=3}c.addGroup(x,y,_===!0?1:2),x+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fs=class i extends Ge{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fl=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let v=new I,_=new I,M=new I;for(let S=0;S<e.length;S+=3)f(e[S+0],v),f(e[S+1],_),f(e[S+2],M),l(v,_,M,b)}function l(b,v,_,M){let S=M+1,g=[];for(let y=0;y<=S;y++){g[y]=[];let E=b.clone().lerp(_,y/S),R=v.clone().lerp(_,y/S),P=S-y;for(let F=0;F<=P;F++)F===0&&y===S?g[y][F]=E:g[y][F]=E.clone().lerp(R,F/P)}for(let y=0;y<S;y++)for(let E=0;E<2*(S-y)-1;E++){let R=Math.floor(E/2);E%2===0?(d(g[y][R+1]),d(g[y+1][R]),d(g[y][R])):(d(g[y][R+1]),d(g[y+1][R+1]),d(g[y+1][R]))}}function c(b){let v=new I;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(b),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let b=new I;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let _=p(b)/2/Math.PI+.5,M=x(b)/Math.PI+.5;o.push(_,1-M)}m(),u()}function u(){for(let b=0;b<o.length;b+=6){let v=o[b+0],_=o[b+2],M=o[b+4],S=Math.max(v,_,M),g=Math.min(v,_,M);S>.9&&g<.1&&(v<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),M<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,v){let _=b*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){let b=new I,v=new I,_=new I,M=new I,S=new St,g=new St,y=new St;for(let E=0,R=0;E<r.length;E+=9,R+=6){b.set(r[E+0],r[E+1],r[E+2]),v.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),S.set(o[R+0],o[R+1]),g.set(o[R+2],o[R+3]),y.set(o[R+4],o[R+5]),M.copy(b).add(v).add(_).divideScalar(3);let P=p(M);w(S,R+0,b,P),w(g,R+2,v,P),w(y,R+4,_,P)}}function w(b,v,_,M){M<0&&b.x===1&&(o[v]=b.x-1),_.x===0&&_.z===0&&(o[v]=M/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function x(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var dl=new I,ul=new I,od=new I,fl=new Vi,Vo=class extends _e{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Lr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:w,b:p,c:x}=fl;if(w.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),x.fromBufferAttribute(a,c[2]),fl.getNormal(od),u[0]=`${Math.round(w.x*s)},${Math.round(w.y*s)},${Math.round(w.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let v=(b+1)%3,_=u[b],M=u[v],S=fl[h[b]],g=fl[h[v]],y=`${_}_${M}`,E=`${M}_${_}`;E in d&&d[E]?(od.dot(d[E].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(g.x,g.y,g.z)),d[E]=null):y in d||(d[y]={index0:c[b],index1:c[v],normal:od.clone()})}}for(let m in d)if(d[m]){let{index0:w,index1:p}=d[m];dl.fromBufferAttribute(a,w),ul.fromBufferAttribute(a,p),f.push(dl.x,dl.y,dl.z),f.push(ul.x,ul.y,ul.z)}this.setAttribute("position",new se(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],o=[],a=new I,l=new Se;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ye(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Wr=class extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ol=class extends Wr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gd(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Lf=new I,Df=new I,ad=new Gd,ld=new Gd,cd=new Gd,ps=class extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Df.subVectors(s[0],s[1]).add(s[0]),c=Df);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Lf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),w=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);w<1e-4&&(w=1),m<1e-4&&(m=w),p<1e-4&&(p=w),ad.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,w,p),ld.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,w,p),cd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,w,p)}else this.curveType==="catmullrom"&&(ad.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ld.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),cd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ad.calc(l),ld.calc(l),cd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Cg(i,t){let e=1-i;return e*e*t}function Ig(i,t){return 2*(1-i)*i*t}function Pg(i,t){return i*i*t}function Ro(i,t,e,n){return Cg(i,t)+Ig(i,e)+Pg(i,n)}function Lg(i,t){let e=1-i;return e*e*e*t}function Dg(i,t){let e=1-i;return 3*e*e*i*t}function Ng(i,t){return 3*(1-i)*i*i*t}function Ug(i,t){return i*i*i*t}function Co(i,t,e,n,s){return Lg(i,t)+Dg(i,e)+Ng(i,n)+Ug(i,s)}var Go=class extends Wn{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bl=class extends Wn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y),Co(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends Wn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends Wn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends Wn{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Wn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y),Ro(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Nf(a,l.x,c.x,h.x,u.x),Nf(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},zl=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:ps,CubicBezierCurve:Go,CubicBezierCurve3:Bl,EllipseCurve:Wr,LineCurve:Wo,LineCurve3:kl,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:qo,SplineCurve:$o}),Hl=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new zl[s.type]().fromJSON(s))}return this}},Yo=class extends Hl{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wo(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xo(this.currentPoint.clone(),new St(t,e),new St(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Go(this.currentPoint.clone(),new St(t,e),new St(n,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $o(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Wr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ni=class extends Yo{constructor(t){super(t),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Yo().fromJSON(s))}return this}};function Fg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Lp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Hg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Zo(r,o,e,a,l,c,0),o}function Lp(i,t,e,n,s){let r;if(s===jg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Uf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Uf(o/n|0,i[o],i[o+1],r);return r&&Xr(r,r.next)&&(Ko(r),r=r.next),r}function qs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xr(e,e.next)||tn(e.prev,e,e.next)===0)){if(Ko(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&qg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Bg(i,n,s,r):Og(i)){t.push(l.i,i.i,c.i),Ko(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=kg(qs(i),t),Zo(i,t,e,n,s,r,2)):o===2&&zg(i,t,e,n,s,r):Zo(qs(i),t,e,n,s,r,1);break}}}function Og(i){let t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&To(s,a,r,l,o,c,m.x,m.y)&&tn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Bg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(tn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),w=Math.max(a,l,c),p=Math.max(h,u,d),x=yd(f,m,t,e,n),b=yd(w,p,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=x&&_&&_.z<=b;){if(v.x>=f&&v.x<=w&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&To(a,h,l,u,c,d,v.x,v.y)&&tn(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=w&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&To(a,h,l,u,c,d,_.x,_.y)&&tn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=x;){if(v.x>=f&&v.x<=w&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&To(a,h,l,u,c,d,v.x,v.y)&&tn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=w&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&To(a,h,l,u,c,d,_.x,_.y)&&tn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function kg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Xr(n,s)&&Np(n,e,e.next,s)&&Jo(n,s)&&Jo(s,n)&&(t.push(n.i,e.i,s.i),Ko(e),Ko(e.next),e=i=s),e=e.next}while(e!==i);return qs(e)}function zg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zg(o,a)){let l=Up(o,a);o=qs(o,o.next),l=qs(l,l.next),Zo(o,t,e,n,s,r,0),Zo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Hg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Lp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Yg(c))}s.sort(Vg);for(let r=0;r<s.length;r++)e=Gg(s[r],e);return e}function Vg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Gg(i,t){let e=Wg(i,t);if(!e)return t;let n=Up(e,i);return qs(n,n.next),qs(e,e.next)}function Wg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Xr(i,e))return e;do{if(Xr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Dp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Jo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Xg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Xg(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function qg(i,t,e,n){let s=i;do s.z===0&&(s.z=yd(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$g(s)}function $g(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function yd(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Yg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Dp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function To(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Dp(i,t,e,n,s,r,o,a)}function Zg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jg(i,t)&&(Jo(i,t)&&Jo(t,i)&&Kg(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||Xr(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xr(i,t){return i.x===t.x&&i.y===t.y}function Np(i,t,e,n){let s=ml(tn(i,t,e)),r=ml(tn(i,t,n)),o=ml(tn(e,n,i)),a=ml(tn(e,n,t));return!!(s!==r&&o!==a||s===0&&pl(i,e,t)||r===0&&pl(i,n,t)||o===0&&pl(e,i,n)||a===0&&pl(e,t,n))}function pl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ml(i){return i>0?1:i<0?-1:0}function Jg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Np(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jo(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function Kg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Up(i,t){let e=vd(i.i,i.x,i.y),n=vd(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Uf(i,t,e,n){let s=vd(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var _d=class{static triangulate(t,e,n=2){return Fg(t,e,n)}},Qn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ff(t),Of(n,t);let o=t.length;e.forEach(Ff);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Of(n,e[l]);let a=_d.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ff(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Of(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xi=class i extends _e{constructor(t=new ni([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,w=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Qg,v,_=!1,M,S,g,y;if(x){v=x.getSpacedPoints(h),_=!0,d=!1;let tt=x.isCatmullRomCurve3?x.closed:!1;M=x.computeFrenetFrames(h,tt),S=new I,g=new I,y=new I}d||(p=0,f=0,m=0,w=0);let E=a.extractPoints(c),R=E.shape,P=E.holes;if(!Qn.isClockWise(R)){R=R.reverse();for(let tt=0,mt=P.length;tt<mt;tt++){let gt=P[tt];Qn.isClockWise(gt)&&(P[tt]=gt.reverse())}}function D(tt){let gt=10000000000000001e-36,Et=tt[0];for(let Dt=1;Dt<=tt.length;Dt++){let Kt=Dt%tt.length,Ft=tt[Kt],ne=Ft.x-Et.x,Qt=Ft.y-Et.y,O=ne*ne+Qt*Qt,le=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Et.x),Math.abs(Et.y)),ae=gt*le*le;if(O<=ae){tt.splice(Kt,1),Dt--;continue}Et=Ft}}D(R),P.forEach(D);let N=P.length,H=R;for(let tt=0;tt<N;tt++){let mt=P[tt];R=R.concat(mt)}function z(tt,mt,gt){return mt||pe("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(mt,gt)}let U=R.length;function ot(tt,mt,gt){let Et,Dt,Kt,Ft=tt.x-mt.x,ne=tt.y-mt.y,Qt=gt.x-tt.x,O=gt.y-tt.y,le=Ft*Ft+ne*ne,ae=Ft*O-ne*Qt;if(Math.abs(ae)>Number.EPSILON){let L=Math.sqrt(le),A=Math.sqrt(Qt*Qt+O*O),G=mt.x-ne/L,Z=mt.y+Ft/L,at=gt.x-O/A,Tt=gt.y+Qt/A,_t=((at-G)*O-(Tt-Z)*Qt)/(Ft*O-ne*Qt);Et=G+Ft*_t-tt.x,Dt=Z+ne*_t-tt.y;let nt=Et*Et+Dt*Dt;if(nt<=2)return new St(Et,Dt);Kt=Math.sqrt(nt/2)}else{let L=!1;Ft>Number.EPSILON?Qt>Number.EPSILON&&(L=!0):Ft<-Number.EPSILON?Qt<-Number.EPSILON&&(L=!0):Math.sign(ne)===Math.sign(O)&&(L=!0),L?(Et=-ne,Dt=Ft,Kt=Math.sqrt(le)):(Et=Ft,Dt=ne,Kt=Math.sqrt(le/2))}return new St(Et/Kt,Dt/Kt)}let $=[];for(let tt=0,mt=H.length,gt=mt-1,Et=tt+1;tt<mt;tt++,gt++,Et++)gt===mt&&(gt=0),Et===mt&&(Et=0),$[tt]=ot(H[tt],H[gt],H[Et]);let W=[],q,ft=$.concat();for(let tt=0,mt=N;tt<mt;tt++){let gt=P[tt];q=[];for(let Et=0,Dt=gt.length,Kt=Dt-1,Ft=Et+1;Et<Dt;Et++,Kt++,Ft++)Kt===Dt&&(Kt=0),Ft===Dt&&(Ft=0),q[Et]=ot(gt[Et],gt[Kt],gt[Ft]);W.push(q),ft=ft.concat(q)}let yt;if(p===0)yt=Qn.triangulateShape(H,P);else{let tt=[],mt=[];for(let gt=0;gt<p;gt++){let Et=gt/p,Dt=f*Math.cos(Et*Math.PI/2),Kt=m*Math.sin(Et*Math.PI/2)+w;for(let Ft=0,ne=H.length;Ft<ne;Ft++){let Qt=z(H[Ft],$[Ft],Kt);It(Qt.x,Qt.y,-Dt),Et===0&&tt.push(Qt)}for(let Ft=0,ne=N;Ft<ne;Ft++){let Qt=P[Ft];q=W[Ft];let O=[];for(let le=0,ae=Qt.length;le<ae;le++){let L=z(Qt[le],q[le],Kt);It(L.x,L.y,-Dt),Et===0&&O.push(L)}Et===0&&mt.push(O)}}yt=Qn.triangulateShape(tt,mt)}let Lt=yt.length,Bt=m+w;for(let tt=0;tt<U;tt++){let mt=d?z(R[tt],ft[tt],Bt):R[tt];_?(g.copy(M.normals[0]).multiplyScalar(mt.x),S.copy(M.binormals[0]).multiplyScalar(mt.y),y.copy(v[0]).add(g).add(S),It(y.x,y.y,y.z)):It(mt.x,mt.y,0)}for(let tt=1;tt<=h;tt++)for(let mt=0;mt<U;mt++){let gt=d?z(R[mt],ft[mt],Bt):R[mt];_?(g.copy(M.normals[tt]).multiplyScalar(gt.x),S.copy(M.binormals[tt]).multiplyScalar(gt.y),y.copy(v[tt]).add(g).add(S),It(y.x,y.y,y.z)):It(gt.x,gt.y,u/h*tt)}for(let tt=p-1;tt>=0;tt--){let mt=tt/p,gt=f*Math.cos(mt*Math.PI/2),Et=m*Math.sin(mt*Math.PI/2)+w;for(let Dt=0,Kt=H.length;Dt<Kt;Dt++){let Ft=z(H[Dt],$[Dt],Et);It(Ft.x,Ft.y,u+gt)}for(let Dt=0,Kt=P.length;Dt<Kt;Dt++){let Ft=P[Dt];q=W[Dt];for(let ne=0,Qt=Ft.length;ne<Qt;ne++){let O=z(Ft[ne],q[ne],Et);_?It(O.x,O.y+v[h-1].y,v[h-1].x+gt):It(O.x,O.y,u+gt)}}}Zt(),J();function Zt(){let tt=s.length/3;if(d){let mt=0,gt=U*mt;for(let Et=0;Et<Lt;Et++){let Dt=yt[Et];et(Dt[2]+gt,Dt[1]+gt,Dt[0]+gt)}mt=h+p*2,gt=U*mt;for(let Et=0;Et<Lt;Et++){let Dt=yt[Et];et(Dt[0]+gt,Dt[1]+gt,Dt[2]+gt)}}else{for(let mt=0;mt<Lt;mt++){let gt=yt[mt];et(gt[2],gt[1],gt[0])}for(let mt=0;mt<Lt;mt++){let gt=yt[mt];et(gt[0]+U*h,gt[1]+U*h,gt[2]+U*h)}}n.addGroup(tt,s.length/3-tt,0)}function J(){let tt=s.length/3,mt=0;st(H,mt),mt+=H.length;for(let gt=0,Et=P.length;gt<Et;gt++){let Dt=P[gt];st(Dt,mt),mt+=Dt.length}n.addGroup(tt,s.length/3-tt,1)}function st(tt,mt){let gt=tt.length;for(;--gt>=0;){let Et=gt,Dt=gt-1;Dt<0&&(Dt=tt.length-1);for(let Kt=0,Ft=h+p*2;Kt<Ft;Kt++){let ne=U*Kt,Qt=U*(Kt+1),O=mt+Et+ne,le=mt+Dt+ne,ae=mt+Dt+Qt,L=mt+Et+Qt;wt(O,le,ae,L)}}}function It(tt,mt,gt){l.push(tt),l.push(mt),l.push(gt)}function et(tt,mt,gt){X(tt),X(mt),X(gt);let Et=s.length/3,Dt=b.generateTopUV(n,s,Et-3,Et-2,Et-1);$t(Dt[0]),$t(Dt[1]),$t(Dt[2])}function wt(tt,mt,gt,Et){X(tt),X(mt),X(Et),X(mt),X(gt),X(Et);let Dt=s.length/3,Kt=b.generateSideWallUV(n,s,Dt-6,Dt-3,Dt-2,Dt-1);$t(Kt[0]),$t(Kt[1]),$t(Kt[3]),$t(Kt[1]),$t(Kt[2]),$t(Kt[3])}function X(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function $t(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new zl[s.type]().fromJSON(s)),new i(n,t.options)}},Qg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new St(r,o),new St(a,l),new St(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],w=t[r*3],p=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new St(o,1-l),new St(c,1-u),new St(d,1-m),new St(w,1-x)]:[new St(a,1-l),new St(h,1-u),new St(f,1-m),new St(p,1-x)]}};function tx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var jo=class i extends Fl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var wn=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],w=[],p=[];for(let x=0;x<h;x++){let b=x*d-o;for(let v=0;v<c;v++){let _=v*u-r;m.push(_,-b,0),w.push(0,0,1),p.push(v/a),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let b=0;b<a;b++){let v=b+c*x,_=b+c*(x+1),M=b+1+c*(x+1),S=b+1+c*x;f.push(v,_,S),f.push(_,M,S)}this.setIndex(f),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(w,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},$s=class i extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new I,m=new St;for(let w=0;w<=s;w++){for(let p=0;p<=n;p++){let x=r+p/n*o;f.x=u*Math.cos(x),f.y=u*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let w=0;w<s;w++){let p=w*(n+1);for(let x=0;x<n;x++){let b=x+p,v=b,_=b+n+1,M=b+n+2,S=b+1;a.push(v,_,S),a.push(_,M,S)}}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Qo=class i extends _e{constructor(t=new ni([new St(0,.5),new St(-.5,-.5),new St(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,m=d.holes;Qn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,x=m.length;p<x;p++){let b=m[p];Qn.isClockWise(b)===!0&&(m[p]=b.reverse())}let w=Qn.triangulateShape(f,m);for(let p=0,x=m.length;p<x;p++){let b=m[p];f=f.concat(b)}for(let p=0,x=f.length;p<x;p++){let b=f[p];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let p=0,x=w.length;p<x;p++){let b=w[p],v=b[0]+u,_=b[1]+u,M=b[2]+u;n.push(v,_,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ex(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function ex(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ze=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,f=[],m=[],w=[],p=[];for(let x=0;x<=n;x++){let b=[],v=x/n,_=o+v*a,M=t*Math.cos(_),S=Math.sqrt(t*t-M*M),g=0;x===0&&o===0?g=.5/e:x===n&&l===Math.PI&&(g=-.5/e);for(let y=0;y<=e;y++){let E=y/e,R=s+E*r;u.x=-S*Math.cos(R),u.y=M,u.z=S*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),w.push(d.x,d.y,d.z),p.push(E+g,1-v),b.push(c++)}h.push(b)}for(let x=0;x<n;x++)for(let b=0;b<e;b++){let v=h[x][b+1],_=h[x][b],M=h[x+1][b],S=h[x+1][b+1];(x!==0||o>0)&&f.push(v,_,S),(x!==n-1||l<Math.PI)&&f.push(_,M,S)}this.setIndex(f),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(w,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xn=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new I,f=new I,m=new I;for(let w=0;w<=n;w++){let p=o+w/n*a;for(let x=0;x<=s;x++){let b=x/s*r;f.x=(t+e*Math.cos(p))*Math.cos(b),f.y=(t+e*Math.cos(p))*Math.sin(b),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(b),d.y=t*Math.sin(b),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(x/s),u.push(w/n)}}for(let w=1;w<=n;w++)for(let p=1;p<=s;p++){let x=(s+1)*w+p-1,b=(s+1)*(w-1)+p-1,v=(s+1)*(w-1)+p,_=(s+1)*w+p;l.push(x,b,_),l.push(b,v,_)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ys=class i extends _e{constructor(t=new qo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new St,h=new I,u=[],d=[],f=[],m=[];w(),this.setIndex(m),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function w(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),b(),x()}function p(v){h=t.getPointAt(v/e,h);let _=o.normals[v],M=o.binormals[v];for(let S=0;S<=s;S++){let g=S/s*Math.PI*2,y=Math.sin(g),E=-Math.cos(g);l.x=E*_.x+y*M.x,l.y=E*_.y+y*M.y,l.z=E*_.z+y*M.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function x(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let M=(s+1)*(v-1)+(_-1),S=(s+1)*v+(_-1),g=(s+1)*v+_,y=(s+1)*(v-1)+_;m.push(M,S,y),m.push(S,g,y)}}function b(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)c.x=v/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new zl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ta=class extends _e{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new I,r=new I;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let m=d,w=d+f;m<w;m+=3)for(let p=0;p<3;p++){let x=a.getX(m+p),b=a.getX(m+(p+1)%3);s.fromBufferAttribute(o,x),r.fromBufferAttribute(o,b),Bf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),Bf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new se(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Bf(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(kf(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(kf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=tr(i[e]);for(let s in n)t[s]=n[s]}return t}function kf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function nx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var oi={clone:tr,merge:Pn},ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ix,this.fragmentShader=sx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=nx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new St().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qr=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},me=class extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Vl=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gl=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ar(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function hd(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wl=class extends ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pd,endingEnd:pd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case md:r=t,a=2*e-n;break;case gd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case md:o=t,l=2*n-e;break;case gd:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),w=m*m,p=w*m,x=-d*p+2*d*w-d*m,b=(1+d)*p+(-1.5-2*d)*w+(-.5+d)*m+1,v=(-1-f)*p+(1.5+f)*w+.5*m,_=f*p-f*w;for(let M=0;M!==a;++M)r[M]=x*o[h+M]+b*o[c+M]+v*o[l+M]+_*o[u+M];return r}},Xl=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ql=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$l=class extends ms{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),w=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*w+o[l+p]*m;return r}let d=a*2,f=t-1;for(let m=0;m!==a;++m){let w=o[c+m],p=o[l+m],x=f*d+m*2,b=u[x],v=u[x+1],_=t*d+m*2,M=h[_],S=h[_+1],g=ox(n,e,b,M,s);r[m]=Fp(g,w,v,S,p)}return r}};function Fp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function rx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ox(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Fp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=rx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),hd(t.settings)&&(n.settings={inTangents:Ar(t.settings.inTangents,Array),outTangents:Ar(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $l(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Io:e=this.InterpolantFactoryMethodDiscrete;break;case Cl:e=this.InterpolantFactoryMethodLinear;break;case vl:e=this.InterpolantFactoryMethodSmooth;break;case fd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return fd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;hd(this.settings)&&(zf(this.settings.inTangents,t),zf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(pe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){pe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){pe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&$0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){pe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let w=e[u+m];if(w!==e[d+m]||w!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,hd(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Cl;var gs=class extends qn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Io;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="color";var Zl=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="number";var Jl=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ti.slerpFlat(r,0,o,c-a,o,c,l);return r}},ea=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends qn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Io;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="vector";var jl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Op=new jl,Ql=class{constructor(t){this.manager=t!==void 0?t:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Js=class extends Zs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},dd=new Se,Hf=new I,Vf=new I,$r=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hf),Vf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){dd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(dd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ur||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(dd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gl=new I,xl=new Ti,bi=new I,na=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gl,xl,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(gl,xl,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new I,Gf=new St,Wf=new St,rn=class extends na{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,Gf,Wf),e.subVectors(Wf,Gf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},bd=class extends $r{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Hs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ia=class extends Zs{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new bd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},wd=class extends $r{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},$n=class extends Zs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ys=class extends na{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Md=class extends $r{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends Zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Md}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var sa=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Rr=-90,Cr=1,tc=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Rr,Cr,t,e);s.layers=this.layers,this.add(s);let r=new rn(Rr,Cr,t,e);r.layers=this.layers,this.add(r);let o=new rn(Rr,Cr,t,e);o.layers=this.layers,this.add(o);let a=new rn(Rr,Cr,t,e);a.layers=this.layers,this.add(a);let l=new rn(Rr,Cr,t,e);l.layers=this.layers,this.add(l);let c=new rn(Rr,Cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=w,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ec=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},ra=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=ax.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ax(){this._document.hidden===!1&&this.reset()}var Xd="\\[\\]\\.:\\/",lx=new RegExp("["+Xd+"]","g"),qd="[^"+Xd+"]",cx="[^"+Xd.replace("\\.","")+"]",hx=/((?:WC+[\/:])*)/.source.replace("WC",qd),dx=/(WCOD+)?/.source.replace("WCOD",cx),ux=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qd),fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qd),px=new RegExp("^"+hx+dx+ux+fx+"$"),mx=["material","materials","bones","map"],Sd=class{constructor(t,e,n){let s=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lx,"")}static parseTrackName(t){let e=px.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;pe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Sd;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EM=new Float32Array(1);var _s=class extends Bo{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Xf=new Se,Ks=class{constructor(t,e,n=0,s=1/0){this.ray=new Gs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):pe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xf),this}intersectObject(t,e=!0,n=[]){return Ed(t,this,n,e),n.sort(qf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ed(t[s],this,n,e);return n.sort(qf),n}};function qf(i,t){return i.distance-t.distance}function Ed(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ed(r[o],t,e,!0)}}var Td=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var $f=new I,yl=new I,Ir=new I,Pr=new I,ud=new I,gx=new I,xx=new I,oa=class{constructor(t=new I,e=new I){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){$f.subVectors(t,this.start),yl.subVectors(this.end,this.start);let n=yl.dot(yl);if(n===0)return 0;let r=yl.dot($f)/n;return e&&(r=ye(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=gx,n=xx){let s=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,h=t.end;Ir.subVectors(c,a),Pr.subVectors(h,l),ud.subVectors(a,l);let u=Ir.dot(Ir),d=Pr.dot(Pr),f=Pr.dot(ud);if(u<=s&&d<=s)return e.copy(a),n.copy(l),e.sub(n),e.dot(e);if(u<=s)r=0,o=f/d,o=ye(o,0,1);else{let m=Ir.dot(ud);if(d<=s)o=0,r=ye(-m/u,0,1);else{let w=Ir.dot(Pr),p=u*d-w*w;p!==0?r=ye((w*f-m*d)/p,0,1):r=0,o=(w*r+f)/d,o<0?(o=0,r=ye(-m/u,0,1)):o>1&&(o=1,r=ye((w-m)/u,0,1))}}return e.copy(a).addScaledVector(Ir,r),n.copy(l).addScaledVector(Pr,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function $d(i,t,e,n){let s=yx(n);switch(e){case Bd:return i*t;case lc:return i*t/s.components*s.byteLength;case cc:return i*t/s.components*s.byteLength;case Ss:return i*t*2/s.components*s.byteLength;case hc:return i*t*2/s.components*s.byteLength;case kd:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case dc:return i*t*4/s.components*s.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xa:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:case mc:return Math.max(i,16)*Math.max(t,8)/4;case uc:case pc:return Math.max(i,8)*Math.max(t,8)/2;case gc:case xc:case vc:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yc:case va:case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fc:case Oc:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _a:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yx(i){switch(i){case Bn:case Nd:return{byteLength:1,components:1};case Jr:case Ud:case hn:return{byteLength:2,components:1};case oc:case ac:return{byteLength:2,components:4};case mi:case rc:case si:return{byteLength:4,components:1};case Fd:case Od:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function rm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mx(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],w=u[f];w.start<=m.start+m.count+1?m.count=Math.max(m.count,w.start+w.count-m.start):(++d,u[d]=w)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let w=u[f];i.bufferSubData(c,w.start*h.BYTES_PER_ELEMENT,h,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ex=`#ifdef USE_ALPHAHASH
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
#endif`,Tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ix=`#ifdef USE_AOMAP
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
#endif`,Px=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lx=`#ifdef USE_BATCHING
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
#endif`,Dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ox=`#ifdef USE_IRIDESCENCE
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
#endif`,Bx=`#ifdef USE_BUMPMAP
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
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$x=`#define PI 3.141592653589793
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
} // validated`,Yx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zx=`vec3 transformedNormal = objectNormal;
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
#endif`,Jx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ty="gl_FragColor = linearToOutputTexel( gl_FragColor );",ey=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,oy=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ly=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dy=`#ifdef USE_GRADIENTMAP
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
}`,uy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,my=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gy=`#ifdef USE_ENVMAP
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
#endif`,xy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,by=`PhysicalMaterial material;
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
#endif`,wy=`uniform sampler2D dfgLUT;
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
}`,My=`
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
#endif`,Sy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ey=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ty=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Ay=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Py=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ly=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ny=`#if defined( USE_POINTS_UV )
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
#endif`,Uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Oy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,By=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ky=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zy=`#ifdef USE_MORPHTARGETS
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
#endif`,Hy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$y=`#ifdef USE_NORMALMAP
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
#endif`,Yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ky=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ev=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cv=`float getShadowMask() {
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
}`,hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dv=`#ifdef USE_SKINNING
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
#endif`,uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,pv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yv=`#ifdef USE_TRANSMISSION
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
#endif`,vv=`#ifdef USE_TRANSMISSION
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ev=`uniform sampler2D t2D;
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`#include <common>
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
}`,Pv=`#if DEPTH_PACKING == 3200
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
}`,Lv=`#define DISTANCE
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
}`,Dv=`#define DISTANCE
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`uniform float scale;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Bv=`#include <common>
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
}`,kv=`uniform vec3 diffuse;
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
}`,zv=`#define LAMBERT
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
}`,Hv=`#define LAMBERT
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
}`,Vv=`#define MATCAP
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
}`,Gv=`#define MATCAP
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
}`,Wv=`#define NORMAL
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
}`,Xv=`#define NORMAL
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
}`,qv=`#define PHONG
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
}`,$v=`#define PHONG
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
}`,Yv=`#define STANDARD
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
}`,Zv=`#define STANDARD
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
}`,Jv=`#define TOON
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
}`,Kv=`#define TOON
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
}`,jv=`uniform float size;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,t_=`#include <common>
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
}`,e_=`uniform vec3 color;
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
}`,n_=`uniform float rotation;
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
}`,i_=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:Sx,alphahash_pars_fragment:Ex,alphamap_fragment:Tx,alphamap_pars_fragment:Ax,alphatest_fragment:Rx,alphatest_pars_fragment:Cx,aomap_fragment:Ix,aomap_pars_fragment:Px,batching_pars_vertex:Lx,batching_vertex:Dx,begin_vertex:Nx,beginnormal_vertex:Ux,bsdfs:Fx,iridescence_fragment:Ox,bumpmap_pars_fragment:Bx,clipping_planes_fragment:kx,clipping_planes_pars_fragment:zx,clipping_planes_pars_vertex:Hx,clipping_planes_vertex:Vx,color_fragment:Gx,color_pars_fragment:Wx,color_pars_vertex:Xx,color_vertex:qx,common:$x,cube_uv_reflection_fragment:Yx,defaultnormal_vertex:Zx,displacementmap_pars_vertex:Jx,displacementmap_vertex:Kx,emissivemap_fragment:jx,emissivemap_pars_fragment:Qx,colorspace_fragment:ty,colorspace_pars_fragment:ey,envmap_fragment:ny,envmap_common_pars_fragment:iy,envmap_pars_fragment:sy,envmap_pars_vertex:ry,envmap_physical_pars_fragment:gy,envmap_vertex:oy,fog_vertex:ay,fog_pars_vertex:ly,fog_fragment:cy,fog_pars_fragment:hy,gradientmap_pars_fragment:dy,lightmap_pars_fragment:uy,lights_lambert_fragment:fy,lights_lambert_pars_fragment:py,lights_pars_begin:my,lights_toon_fragment:xy,lights_toon_pars_fragment:yy,lights_phong_fragment:vy,lights_phong_pars_fragment:_y,lights_physical_fragment:by,lights_physical_pars_fragment:wy,lights_fragment_begin:My,lights_fragment_maps:Sy,lights_fragment_end:Ey,lightprobes_pars_fragment:Ty,logdepthbuf_fragment:Ay,logdepthbuf_pars_fragment:Ry,logdepthbuf_pars_vertex:Cy,logdepthbuf_vertex:Iy,map_fragment:Py,map_pars_fragment:Ly,map_particle_fragment:Dy,map_particle_pars_fragment:Ny,metalnessmap_fragment:Uy,metalnessmap_pars_fragment:Fy,morphinstance_vertex:Oy,morphcolor_vertex:By,morphnormal_vertex:ky,morphtarget_pars_vertex:zy,morphtarget_vertex:Hy,normal_fragment_begin:Vy,normal_fragment_maps:Gy,normal_pars_fragment:Wy,normal_pars_vertex:Xy,normal_vertex:qy,normalmap_pars_fragment:$y,clearcoat_normal_fragment_begin:Yy,clearcoat_normal_fragment_maps:Zy,clearcoat_pars_fragment:Jy,iridescence_pars_fragment:Ky,opaque_fragment:jy,packing:Qy,premultiplied_alpha_fragment:tv,project_vertex:ev,dithering_fragment:nv,dithering_pars_fragment:iv,roughnessmap_fragment:sv,roughnessmap_pars_fragment:rv,shadowmap_pars_fragment:ov,shadowmap_pars_vertex:av,shadowmap_vertex:lv,shadowmask_pars_fragment:cv,skinbase_vertex:hv,skinning_pars_vertex:dv,skinning_vertex:uv,skinnormal_vertex:fv,specularmap_fragment:pv,specularmap_pars_fragment:mv,tonemapping_fragment:gv,tonemapping_pars_fragment:xv,transmission_fragment:yv,transmission_pars_fragment:vv,uv_pars_fragment:_v,uv_pars_vertex:bv,uv_vertex:wv,worldpos_vertex:Mv,background_vert:Sv,background_frag:Ev,backgroundCube_vert:Tv,backgroundCube_frag:Av,cube_vert:Rv,cube_frag:Cv,depth_vert:Iv,depth_frag:Pv,distance_vert:Lv,distance_frag:Dv,equirect_vert:Nv,equirect_frag:Uv,linedashed_vert:Fv,linedashed_frag:Ov,meshbasic_vert:Bv,meshbasic_frag:kv,meshlambert_vert:zv,meshlambert_frag:Hv,meshmatcap_vert:Vv,meshmatcap_frag:Gv,meshnormal_vert:Wv,meshnormal_frag:Xv,meshphong_vert:qv,meshphong_frag:$v,meshphysical_vert:Yv,meshphysical_frag:Zv,meshtoon_vert:Jv,meshtoon_frag:Kv,points_vert:jv,points_frag:Qv,shadow_vert:t_,shadow_frag:e_,sprite_vert:n_,sprite_frag:i_},Wt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},On={basic:{uniforms:Pn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Pn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Pn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Pn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Pn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Pn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Pn([Wt.points,Wt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Pn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Pn([Wt.common,Wt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Pn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Pn([Wt.sprite,Wt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:Pn([Wt.common,Wt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:Pn([Wt.lights,Wt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};On.physical={uniforms:Pn([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var qc={r:0,b:0,g:0},s_=new Se,om=new xe;om.set(-1,0,0,0,1,0,0,0,1);function r_(i,t,e,n,s,r){let o=new Ut(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(b){let v=b.isScene===!0?b.background:null;if(v&&v.isTexture){let _=b.backgroundBlurriness>0;v=t.get(v,_)}return v}function m(b){let v=!1,_=f(b);_===null?p(o,a):_&&_.isColor&&(p(_,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(b,v){let _=f(v);_&&(_.isCubeTexture||_.mapping===fa)?(c===void 0&&(c=new vt(new ve(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:tr(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(s_.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(om),c.material.toneMapped=Te.getTransfer(_.colorSpace)!==Ue,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new vt(new wn(2,2),new He({name:"BackgroundMaterial",uniforms:tr(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Te.getTransfer(_.colorSpace)!==Ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,v){b.getRGB(qc,Wd(i)),e.buffers.color.setClear(qc.r,qc.g,qc.b,v,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),a=v,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,p(o,a)},render:m,addToRenderList:w,dispose:x}}function o_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(P,F,D,N,H){let z=!1,U=u(P,N,D,F);r!==U&&(r=U,c(r.object)),z=f(P,N,D,H),z&&m(P,N,D,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(P,F,D,N),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,F,D,N){let H=N.wireframe===!0,z=n[F.id];z===void 0&&(z={},n[F.id]=z);let U=P.isInstancedMesh===!0?P.id:0,ot=z[U];ot===void 0&&(ot={},z[U]=ot);let $=ot[D.id];$===void 0&&($={},ot[D.id]=$);let W=$[H];return W===void 0&&(W=d(l()),$[H]=W),W}function d(P){let F=[],D=[],N=[];for(let H=0;H<e;H++)F[H]=0,D[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:N,object:P,attributes:{},index:null}}function f(P,F,D,N){let H=r.attributes,z=F.attributes,U=0,ot=D.getAttributes();for(let $ in ot)if(ot[$].location>=0){let q=H[$],ft=z[$];if(ft===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(ft=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(ft=P.instanceColor)),q===void 0||q.attribute!==ft||ft&&q.data!==ft.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function m(P,F,D,N){let H={},z=F.attributes,U=0,ot=D.getAttributes();for(let $ in ot)if(ot[$].location>=0){let q=z[$];q===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(q=P.instanceColor));let ft={};ft.attribute=q,q&&q.data&&(ft.data=q.data),H[$]=ft,U++}r.attributes=H,r.attributesNum=U,r.index=N}function w(){let P=r.newAttributes;for(let F=0,D=P.length;F<D;F++)P[F]=0}function p(P){x(P,0)}function x(P,F){let D=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;D[P]=1,N[P]===0&&(i.enableVertexAttribArray(P),N[P]=1),H[P]!==F&&(i.vertexAttribDivisor(P,F),H[P]=F)}function b(){let P=r.newAttributes,F=r.enabledAttributes;for(let D=0,N=F.length;D<N;D++)F[D]!==P[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function v(P,F,D,N,H,z,U){U===!0?i.vertexAttribIPointer(P,F,D,H,z):i.vertexAttribPointer(P,F,D,N,H,z)}function _(P,F,D,N){w();let H=N.attributes,z=D.getAttributes(),U=F.defaultAttributeValues;for(let ot in z){let $=z[ot];if($.location>=0){let W=H[ot];if(W===void 0&&(ot==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),ot==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),W!==void 0){let q=W.normalized,ft=W.itemSize,yt=t.get(W);if(yt===void 0)continue;let Lt=yt.buffer,Bt=yt.type,Zt=yt.bytesPerElement,J=Bt===i.INT||Bt===i.UNSIGNED_INT||W.gpuType===rc;if(W.isInterleavedBufferAttribute){let st=W.data,It=st.stride,et=W.offset;if(st.isInstancedInterleavedBuffer){for(let wt=0;wt<$.locationSize;wt++)x($.location+wt,st.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let wt=0;wt<$.locationSize;wt++)p($.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let wt=0;wt<$.locationSize;wt++)v($.location+wt,ft/$.locationSize,Bt,q,It*Zt,(et+ft/$.locationSize*wt)*Zt,J)}else{if(W.isInstancedBufferAttribute){for(let st=0;st<$.locationSize;st++)x($.location+st,W.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let st=0;st<$.locationSize;st++)p($.location+st);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let st=0;st<$.locationSize;st++)v($.location+st,ft/$.locationSize,Bt,q,ft*Zt,ft/$.locationSize*st*Zt,J)}}else if(U!==void 0){let q=U[ot];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv($.location,q);break;case 3:i.vertexAttrib3fv($.location,q);break;case 4:i.vertexAttrib4fv($.location,q);break;default:i.vertexAttrib1fv($.location,q)}}}}b()}function M(){E();for(let P in n){let F=n[P];for(let D in F){let N=F[D];for(let H in N){let z=N[H];for(let U in z)h(z[U].object),delete z[U];delete N[H]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let F=n[P.id];for(let D in F){let N=F[D];for(let H in N){let z=N[H];for(let U in z)h(z[U].object),delete z[U];delete N[H]}}delete n[P.id]}function g(P){for(let F in n){let D=n[F];for(let N in D){let H=D[N];if(H[P.id]===void 0)continue;let z=H[P.id];for(let U in z)h(z[U].object),delete z[U];delete H[P.id]}}}function y(P){for(let F in n){let D=n[F],N=P.isInstancedMesh===!0?P.id:0,H=D[N];if(H!==void 0){for(let z in H){let U=H[z];for(let ot in U)h(U[ot].object),delete U[ot];delete H[z]}delete D[N],Object.keys(D).length===0&&delete n[F]}}}function E(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:w,enableAttribute:p,disableUnusedAttributes:b}}function a_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function l_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ri&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let y=g===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Bn&&g!==si&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(he("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:w,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,maxSamples:M,samples:S}}function c_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gn,a=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,w=u.clipIntersection,p=u.clipShadows,x=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let b=r?0:n,v=b*4,_=x.clippingState||null;l.value=_,_=h(m,d,v,f);for(let M=0;M!==v;++M)_[M]=e[M];x.clippingState=_,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let w=u!==null?u.length:0,p=null;if(w!==0){if(p=l.value,m!==!0||p===null){let x=f+w*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<x)&&(p=new Float32Array(x));for(let v=0,_=f;v!==w;++v,_+=4)o.copy(u[v]).applyMatrix4(b,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,p}}var Qr=4,h_=6,d_=20,u_=256,ba=new ys,Bp=new Ut,Yd=null,Zd=0,Jd=0,Kd=!1,f_=new I,er=new I,Yc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=f_}=r;Yd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),Kd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Yd,Zd,Jd),this._renderer.xr.enabled=Kd,t.scissorTest=!1,jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bs||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),Kd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:hn,format:ri,colorSpace:Po,depthBuffer:!1},s=kp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kp(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=p_(r)),this._blurMaterial=g_(r,t,e),this._ggxMaterial=m_(r,t,e)}return s}_compileMaterial(t){let e=new vt(new _e,t);this._renderer.compile(e,ba)}_sceneToCubeUV(t,e,n,s,r){let l=new rn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Bp),u.toneMapping=pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new vt(new ve,new Ne({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1})));let w=this._backgroundBox,p=w.material,x=!1,b=t.background;b?b.isColor&&(p.color.copy(b),t.background=null,x=!0):(p.color.copy(Bp),x=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let M=this._cubeSize;jr(s,_*M,v>2?M:0,M,M),u.setRenderTarget(s),x&&u.render(w,l),u.render(t,l)}u.toneMapping=f,u.autoClear=d,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===bs||t.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;jr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ba)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=c*1.25,f=u*d,{_lodMax:m}=this,w=this._sizeLods[n],p=3*w*(n>m-Qr?n-m+Qr:0),x=4*(this._cubeSize-w);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=m-e,jr(r,p,x,3*w,2*w),s.setRenderTarget(r),s.render(a,ba),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,jr(t,p,x,3*w,2*w),s.setRenderTarget(t),s.render(a,ba)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,o),this._blurPass(r,t,n,n,o)}_blurPass(t,e,n,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],u=3*h*(s>this._lodMax-Qr?s-this._lodMax+Qr:0),d=4*(this._cubeSize-h);jr(e,u,d,3*h,2*h),o.setRenderTarget(e),o.render(l,ba)}};function p_(i){let t=[],e=[],n=i,s=i-Qr+1+h_;for(let r=0;r<s;r++){let o=Math.pow(2,n);t.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,f=3,m=new Float32Array(f*d*u),w=new Float32Array(f*d*u);for(let x=0;x<u;x++){let b=x%3*2/3-1,v=x>2?0:-1,_=[b,v,0,b+2/3,v,0,b+2/3,v+1,0,b,v,0,b+2/3,v+1,0,b,v+1,0];m.set(_,f*d*x);for(let M=0;M<d;M++){let S=h[M*2]*2-1,g=h[M*2+1]*2-1;x===0?er.set(1,g,S):x===1?er.set(-S,1,-g):x===2?er.set(-S,g,1):x===3?er.set(-1,g,-S):x===4?er.set(-S,-1,g):er.set(S,g,-1),er.toArray(w,(x*d+M)*f)}}let p=new _e;p.setAttribute("position",new Fe(m,f)),p.setAttribute("outputDirection",new Fe(w,f)),e.push(new vt(p,null)),n>Qr&&n--}return{lodMeshes:e,sizeLods:t}}function kp(i,t,e){let n=new Ke(i,t,e);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function m_(i,t,e){return new He({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:u_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function g_(i,t,e){return new He({name:"SphericalGaussianBlur",defines:{SAMPLES:d_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function zp(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Hp(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Jc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Zc=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ve(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:ii});r.uniforms.tEquirect.value=e;let o=new vt(s,r),a=e.minFilter;return e.minFilter===ws&&(e.minFilter=bn),new tc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};function x_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===nc||f===ic)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let w=new Zc(m.height);return w.fromEquirectangularTexture(i,d),t.set(d,w),d.addEventListener("dispose",c),a(w.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let f=d.mapping,m=f===nc||f===ic,w=f===bs||f===Qs;if(m||w){let p=e.get(d),x=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Yc(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let b=d.image;return m&&b&&b.height>0||w&&b&&l(b)?(n===null&&(n=new Yc(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===nc?d.mapping=bs:f===ic&&(d.mapping=Qs),d}function l(d){let f=0,m=6;for(let w=0;w<m;w++)d[w]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function y_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zs("WebGLRenderer: "+n+" extension not supported."),s}}}function v_(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,w=0;if(m===void 0)return;if(f!==null){let b=f.array;w=f.version;for(let v=0,_=b.length;v<_;v+=3){let M=b[v+0],S=b[v+1],g=b[v+2];d.push(M,S,S,g,g,M)}}else{let b=m.array;w=m.version;for(let v=0,_=b.length/3-1;v<_;v+=3){let M=v+0,S=v+1,g=v+2;d.push(M,S,S,g,g,M)}}let p=new(m.count>=65535?Oo:Fo)(d,1);p.version=w;let x=r.get(u);x&&t.remove(x),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function __(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let w=0;for(let p=0;p<f;p++)w+=d[p];e.update(w,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function b_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:pe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function w_(i,t,e){let n=new WeakMap,s=new De;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),w===!0&&(v=3);let _=a.attributes.position.count*v,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*M*4*u),g=new Uo(S,_,M,u);g.type=si,g.needsUpdate=!0;let y=v*4;for(let R=0;R<u;R++){let P=p[R],F=x[R],D=b[R],N=_*M*4*R;for(let H=0;H<P.count;H++){let z=H*y;f===!0&&(s.fromBufferAttribute(P,H),S[N+z+0]=s.x,S[N+z+1]=s.y,S[N+z+2]=s.z,S[N+z+3]=0),m===!0&&(s.fromBufferAttribute(F,H),S[N+z+4]=s.x,S[N+z+5]=s.y,S[N+z+6]=s.z,S[N+z+7]=0),w===!0&&(s.fromBufferAttribute(D,H),S[N+z+8]=s.x,S[N+z+9]=s.y,S[N+z+10]=s.z,S[N+z+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new St(_,M)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let w=0;w<c.length;w++)f+=c[w];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function M_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var S_={[aa]:"LINEAR_TONE_MAPPING",[la]:"REINHARD_TONE_MAPPING",[ca]:"CINEON_TONE_MAPPING",[$i]:"ACES_FILMIC_TONE_MAPPING",[da]:"AGX_TONE_MAPPING",[ua]:"NEUTRAL_TONE_MAPPING",[ha]:"CUSTOM_TONE_MAPPING"};function E_(i,t,e,n,s,r){let o=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new _e;c.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new se([0,2,0,0,2,0],2));let h=new qr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new vt(c,h),d=new ys(-1,1,1,-1,0,1),f=null,m=null,w=!1,p,x=null,b=[],v=!1;this.setSize=function(_,M){o.setSize(_,M),a!==null&&a.setSize(_,M),l!==null&&l.setSize(_,M);for(let S=0;S<b.length;S++){let g=b[S];g.setSize&&g.setSize(_,M)}},this.setEffects=function(_){b=_,v=b.length>0&&b[0].isRenderPass===!0;let M=o.width,S=o.height;b.length>0&&a===null&&(a=new Ke(M,S,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(M,S,{type:hn,depthBuffer:!1,stencilBuffer:!1}));for(let g=0;g<b.length;g++){let y=b[g];y.setSize&&y.setSize(M,S)}},this.begin=function(_,M){if(w||_.toneMapping===pi&&b.length===0)return!1;if(x=M,M!==null){let S=M.width,g=M.height;(o.width!==S||o.height!==g)&&this.setSize(S,g)}return v===!1&&_.setRenderTarget(o),p=_.toneMapping,_.toneMapping=pi,!0},this.hasRenderPass=function(){return v},this.end=function(_,M){_.toneMapping=p,w=!0;let S=o,g=a;for(let y=0;y<b.length;y++){let E=b[y];E.enabled!==!1&&(E.render(_,g,S,M),E.needsSwap!==!1&&(S=g,g=g===a?l:a))}if(f!==_.outputColorSpace||m!==_.toneMapping){f=_.outputColorSpace,m=_.toneMapping,h.defines={},Te.getTransfer(f)===Ue&&(h.defines.SRGB_TRANSFER="");let y=S_[m];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,_.setRenderTarget(x),_.render(u,d),x=null,w=!1},this.isCompositing=function(){return w},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var am=new Un,tu=new us(1,1),lm=new Uo,cm=new Ll,hm=new zo,Vp=[],Gp=[],Wp=new Float32Array(16),Xp=new Float32Array(9),qp=new Float32Array(4);function no(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kc(i,t){let e=Gp[t];e===void 0&&(e=new Int32Array(t),Gp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function T_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function I_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;qp.set(n),i.uniformMatrix2fv(this.addr,!1,qp),mn(e,n)}}function P_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Xp.set(n),i.uniformMatrix3fv(this.addr,!1,Xp),mn(e,n)}}function L_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Wp.set(n),i.uniformMatrix4fv(this.addr,!1,Wp),mn(e,n)}}function D_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function O_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function H_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(tu.compareFunction=e.isReversedDepthBuffer()?Wc:Gc,r=tu):r=am,e.setTexture2D(t||r,s)}function V_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cm,s)}function G_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||hm,s)}function W_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lm,s)}function X_(i){switch(i){case 5126:return T_;case 35664:return A_;case 35665:return R_;case 35666:return C_;case 35674:return I_;case 35675:return P_;case 35676:return L_;case 5124:case 35670:return D_;case 35667:case 35671:return N_;case 35668:case 35672:return U_;case 35669:case 35673:return F_;case 5125:return O_;case 36294:return B_;case 36295:return k_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return W_}}function q_(i,t){i.uniform1fv(this.addr,t)}function $_(i,t){let e=no(t,this.size,2);i.uniform2fv(this.addr,e)}function Y_(i,t){let e=no(t,this.size,3);i.uniform3fv(this.addr,e)}function Z_(i,t){let e=no(t,this.size,4);i.uniform4fv(this.addr,e)}function J_(i,t){let e=no(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function K_(i,t){let e=no(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function j_(i,t){let e=no(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Q_(i,t){i.uniform1iv(this.addr,t)}function tb(i,t){i.uniform2iv(this.addr,t)}function eb(i,t){i.uniform3iv(this.addr,t)}function nb(i,t){i.uniform4iv(this.addr,t)}function ib(i,t){i.uniform1uiv(this.addr,t)}function sb(i,t){i.uniform2uiv(this.addr,t)}function rb(i,t){i.uniform3uiv(this.addr,t)}function ob(i,t){i.uniform4uiv(this.addr,t)}function ab(i,t,e){let n=this.cache,s=t.length,r=Kc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=tu:o=am;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function lb(i,t,e){let n=this.cache,s=t.length,r=Kc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cm,r[o])}function cb(i,t,e){let n=this.cache,s=t.length,r=Kc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||hm,r[o])}function hb(i,t,e){let n=this.cache,s=t.length,r=Kc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||lm,r[o])}function db(i){switch(i){case 5126:return q_;case 35664:return $_;case 35665:return Y_;case 35666:return Z_;case 35674:return J_;case 35675:return K_;case 35676:return j_;case 5124:case 35670:return Q_;case 35667:case 35671:return tb;case 35668:case 35672:return eb;case 35669:case 35673:return nb;case 5125:return ib;case 36294:return sb;case 36295:return rb;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return lb;case 35680:case 36300:case 36308:case 36293:return cb;case 36289:case 36303:case 36311:case 36292:return hb}}var eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=X_(e.type)}},nu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=db(e.type)}},iu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},jd=/(\w+)(\])?(\[|\.)?/g;function $p(i,t){i.seq.push(t),i.map[t.id]=t}function ub(i,t,e){let n=i.name,s=n.length;for(jd.lastIndex=0;;){let r=jd.exec(n),o=jd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$p(e,c===void 0?new eu(a,i,t):new nu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new iu(a),$p(e,u)),e=u}}}var to=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ub(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Yp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fb=37297,pb=0;function mb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Zp=new xe;function gb(i){Te._getMatrix(Zp,Te.workingColorSpace,i);let t=`mat3( ${Zp.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case Lo:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+mb(i.getShaderSource(t),a)}else return r}function xb(i,t){let e=gb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var yb={[aa]:"Linear",[la]:"Reinhard",[ca]:"Cineon",[$i]:"ACESFilmic",[da]:"AgX",[ua]:"Neutral",[ha]:"Custom"};function vb(i,t){let e=yb[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $c=new I;function _b(){Te.getLuminanceCoefficients($c);let i=$c.x.toFixed(4),t=$c.y.toFixed(4),e=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function wb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Mb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ma(i){return i!==""}function Kp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(i){return i.replace(Sb,Tb)}var Eb=new Map;function Tb(i,t){let e=Me[t];if(e===void 0){let n=Eb.get(t);if(n!==void 0)e=Me[n],he('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return su(e)}var Ab=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qp(i){return i.replace(Ab,Rb)}function Rb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Cb={[qi]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function Ib(i){return Cb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Pb={[bs]:"ENVMAP_TYPE_CUBE",[Qs]:"ENVMAP_TYPE_CUBE",[fa]:"ENVMAP_TYPE_CUBE_UV"};function Lb(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Pb[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Db={[Qs]:"ENVMAP_MODE_REFRACTION"};function Nb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Db[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ub={[Ld]:"ENVMAP_BLENDING_MULTIPLY",[mp]:"ENVMAP_BLENDING_MIX",[gp]:"ENVMAP_BLENDING_ADD"};function Fb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ub[i.combine]||"ENVMAP_BLENDING_NONE"}function Ob(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Bb(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ib(e),c=Lb(e),h=Nb(e),u=Fb(e),d=Ob(e),f=bb(e),m=wb(r),w=s.createProgram(),p,x,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ma).join(`
`),p.length>0&&(p+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ma).join(`
`),x.length>0&&(x+=`
`)):(p=[tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),x=[tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?Me.tonemapping_pars_fragment:"",e.toneMapping!==pi?vb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,xb("linearToOutputTexel",e.outputColorSpace),_b(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),o=su(o),o=Kp(o,e),o=jp(o,e),a=su(a),a=Kp(a,e),a=jp(a,e),o=Qp(o),a=Qp(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,x=["#define varying in",e.glslVersion===Hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=b+p+o,_=b+x+a,M=Yp(s,s.VERTEX_SHADER,v),S=Yp(s,s.FRAGMENT_SHADER,_);s.attachShader(w,M),s.attachShader(w,S),e.index0AttributeName!==void 0?s.bindAttribLocation(w,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function g(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(w)||"",D=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(S)||"",H=F.trim(),z=D.trim(),U=N.trim(),ot=!0,$=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(ot=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,M,S);else{let W=Jp(s,M,"vertex"),q=Jp(s,S,"fragment");pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+W+`
`+q)}else H!==""?he("WebGLProgram: Program Info Log:",H):(z===""||U==="")&&($=!1);$&&(P.diagnostics={runnable:ot,programLog:H,vertexShader:{log:z,prefix:p},fragmentShader:{log:U,prefix:x}})}s.deleteShader(M),s.deleteShader(S),y=new to(s,w),E=Mb(s,w)}let y;this.getUniforms=function(){return y===void 0&&g(this),y};let E;this.getAttributes=function(){return E===void 0&&g(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(w,fb)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pb++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=M,this.fragmentShader=S,this}var kb=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ou(t),e.set(t,n)),n}},ou=class{constructor(t){this.id=kb++,this.code=t,this.usedTimes=0}};function zb(i){return i===Ss||i===va||i===_a}function Hb(i,t,e,n,s,r){let o=new Br,a=new ru,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function w(y,E,R,P,F,D){let N=P.fog,H=F.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,ot=t.get(y.envMap||z,U),$=ot&&ot.mapping===fa?ot.image.height:null,W=f[y.type];y.precision!==null&&(d=n.getMaxPrecision(y.precision),d!==y.precision&&he("WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ft=q!==void 0?q.length:0,yt=0;H.morphAttributes.position!==void 0&&(yt=1),H.morphAttributes.normal!==void 0&&(yt=2),H.morphAttributes.color!==void 0&&(yt=3);let Lt,Bt,Zt,J;if(W){let Ce=On[W];Lt=Ce.vertexShader,Bt=Ce.fragmentShader}else{Lt=y.vertexShader,Bt=y.fragmentShader;let Ce=a.getVertexShaderStage(y),Re=a.getFragmentShaderStage(y);a.update(y,Ce,Re),Zt=Ce.id,J=Re.id}let st=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),et=F.isInstancedMesh===!0,wt=F.isBatchedMesh===!0,X=!!y.map,$t=!!y.matcap,tt=!!ot,mt=!!y.aoMap,gt=!!y.lightMap,Et=!!y.bumpMap&&y.wireframe===!1,Dt=!!y.normalMap,Kt=!!y.displacementMap,Ft=!!y.emissiveMap,ne=!!y.metalnessMap,Qt=!!y.roughnessMap,O=y.anisotropy>0,le=y.clearcoat>0,ae=y.dispersion>0,L=y.retroreflectivity>0,A=y.iridescence>0,G=y.sheen>0,Z=y.transmission>0,at=O&&!!y.anisotropyMap,Tt=le&&!!y.clearcoatMap,_t=le&&!!y.clearcoatNormalMap,nt=le&&!!y.clearcoatRoughnessMap,ut=A&&!!y.iridescenceMap,j=A&&!!y.iridescenceThicknessMap,Rt=G&&!!y.sheenColorMap,dt=G&&!!y.sheenRoughnessMap,pt=!!y.specularMap,Mt=!!y.specularColorMap,zt=!!y.specularIntensityMap,re=Z&&!!y.transmissionMap,k=Z&&!!y.thicknessMap,Ot=!!y.gradientMap,ht=!!y.alphaMap,Pt=y.alphaTest>0,kt=!!y.alphaHash,bt=!!y.extensions,te=pi;y.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(te=i.toneMapping);let jt={shaderID:W,shaderType:y.type,shaderName:y.name,vertexShader:Lt,fragmentShader:Bt,defines:y.defines,customVertexShaderID:Zt,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:wt,batchingColor:wt&&F._colorsTexture!==null,instancing:et,instancingColor:et&&F.instanceColor!==null,instancingMorph:et&&F.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:X,matcap:$t,envMap:tt,envMapMode:tt&&ot.mapping,envMapCubeUVHeight:$,aoMap:mt,lightMap:gt,bumpMap:Et,normalMap:Dt,displacementMap:Kt,emissiveMap:Ft,normalMapObjectSpace:Dt&&y.normalMapType===vp,normalMapTangentSpace:Dt&&y.normalMapType===Vc,packedNormalMap:Dt&&y.normalMapType===Vc&&zb(y.normalMap.format),metalnessMap:ne,roughnessMap:Qt,anisotropy:O,anisotropyMap:at,clearcoat:le,clearcoatMap:Tt,clearcoatNormalMap:_t,clearcoatRoughnessMap:nt,dispersion:ae,retroreflection:L,iridescence:A,iridescenceMap:ut,iridescenceThicknessMap:j,sheen:G,sheenColorMap:Rt,sheenRoughnessMap:dt,specularMap:pt,specularColorMap:Mt,specularIntensityMap:zt,transmission:Z,transmissionMap:re,thicknessMap:k,gradientMap:Ot,opaque:y.transparent===!1&&y.blending===Zr&&y.alphaToCoverage===!1,alphaMap:ht,alphaTest:Pt,alphaHash:kt,combine:y.combine,mapUv:X&&m(y.map.channel),aoMapUv:mt&&m(y.aoMap.channel),lightMapUv:gt&&m(y.lightMap.channel),bumpMapUv:Et&&m(y.bumpMap.channel),normalMapUv:Dt&&m(y.normalMap.channel),displacementMapUv:Kt&&m(y.displacementMap.channel),emissiveMapUv:Ft&&m(y.emissiveMap.channel),metalnessMapUv:ne&&m(y.metalnessMap.channel),roughnessMapUv:Qt&&m(y.roughnessMap.channel),anisotropyMapUv:at&&m(y.anisotropyMap.channel),clearcoatMapUv:Tt&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:_t&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:j&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:dt&&m(y.sheenRoughnessMap.channel),specularMapUv:pt&&m(y.specularMap.channel),specularColorMapUv:Mt&&m(y.specularColorMap.channel),specularIntensityMapUv:zt&&m(y.specularIntensityMap.channel),transmissionMapUv:re&&m(y.transmissionMap.channel),thicknessMapUv:k&&m(y.thicknessMap.channel),alphaMapUv:ht&&m(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Dt||O),vertexNormals:!!H.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(X||ht),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||H.attributes.normal===void 0&&Dt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:It,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:yt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:X&&y.map.isVideoTexture===!0&&Te.getTransfer(y.map.colorSpace)===Ue,decodeVideoTextureEmissive:Ft&&y.emissiveMap.isVideoTexture===!0&&Te.getTransfer(y.emissiveMap.colorSpace)===Ue,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===In,flipSided:y.side===Fn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:bt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&y.extensions.multiDraw===!0||wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function p(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)E.push(R),E.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(x(E,y),b(E,y),E.push(i.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function x(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function b(y,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let E=f[y.type],R;if(E){let P=On[E];R=oi.clone(P.uniforms)}else R=y.uniforms;return R}function _(y,E){let R=h.get(E);return R!==void 0?++R.usedTimes:(R=new Bb(i,E,y,s),c.push(R),h.set(E,R)),R}function M(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){a.remove(y)}function g(){a.dispose()}return{getParameters:w,getProgramCacheKey:p,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:g}}function Vb(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function em(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,w,p,x){let b=i[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:w,renderOrder:d.renderOrder,z:p,group:x},i[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=m,b.materialVariant=o(d),b.groupOrder=w,b.renderOrder=d.renderOrder,b.z=p,b.group=x),t++,b}function l(d,f,m,w,p,x,b){b.reversedDepth===!0&&(p=-p);let v=a(d,f,m,w,p,x);m.transmission>0?n.push(v):m.transparent===!0?s.push(v):e.push(v)}function c(d,f,m,w,p,x){let b=a(d,f,m,w,p,x);m.transmission>0?n.unshift(b):m.transparent===!0?s.unshift(b):e.unshift(b)}function h(d,f){e.length>1&&e.sort(d||Gb),n.length>1&&n.sort(f||em),s.length>1&&s.sort(f||em)}function u(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Wb(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new nm,i.set(n,[o])):s>=r.length?(o=new nm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Ut};break;case"SpotLight":e={position:new I,direction:new I,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function qb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $b=0;function Yb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zb(i){let t=new Xb,e=qb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new Se,o=new Se;function a(c){let h=0,u=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,m=0,w=0,p=0,x=0,b=0,v=0,_=0,M=0,S=0,g=0,y=0,E=0,R=0;c.sort(Yb);for(let F=0,D=c.length;F<D;F++){let N=c[F],H=N.color,z=N.intensity,U=N.distance,ot=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ss?ot=N.shadow.map.texture:ot=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=H.r*z,u+=H.g*z,d+=H.b*z;else if(N.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(N.sh.coefficients[$],z);R++}else if(N.isSunLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,q=e.get(N);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=q,n.sunShadowMap[m]=ot;let ft=W.getViewportCount();for(let yt=0;yt<ft;yt++)n.sunShadowMatrix[w+yt]=W.getMatrix(yt),n.sunShadowCascade[w+yt]=W._cascadeData[yt];w+=ft,m++}n.sun[f]=$,f++}else if(N.isDirectionalLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,q=e.get(N);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=ot,n.directionalShadowMatrix[p]=N.shadow.matrix,M++}n.directional[p]=$,p++}else if(N.isSpotLight){let $=t.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(H).multiplyScalar(z),$.distance=U,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[b]=$;let W=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,W.updateMatrices(N),N.castShadow&&E++),n.spotLightMatrix[b]=W.matrix,N.castShadow){let q=e.get(N);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.spotShadow[b]=q,n.spotShadowMap[b]=ot,g++}b++}else if(N.isRectAreaLight){let $=t.get(N);$.color.copy(H).multiplyScalar(z),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[v]=$,v++}else if(N.isPointLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){let W=N.shadow,q=e.get(N);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,q.shadowCameraNear=W.camera.near,q.shadowCameraFar=W.camera.far,n.pointShadow[x]=q,n.pointShadowMap[x]=ot,n.pointShadowMatrix[x]=N.shadow.matrix,S++}n.point[x]=$,x++}else if(N.isHemisphereLight){let $=t.get(N);$.skyColor.copy(N.color).multiplyScalar(z),$.groundColor.copy(N.groundColor).multiplyScalar(z),n.hemi[_]=$,_++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==p||P.pointLength!==x||P.spotLength!==b||P.rectAreaLength!==v||P.hemiLength!==_||P.numSunShadows!==m||P.numDirectionalShadows!==M||P.numPointShadows!==S||P.numSpotShadows!==g||P.numSpotMaps!==y||P.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=b,n.rectArea.length=v,n.point.length=x,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-E,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,P.sunLength=f,P.directionalLength=p,P.pointLength=x,P.spotLength=b,P.rectAreaLength=v,P.hemiLength=_,P.numSunShadows=m,P.numDirectionalShadows=M,P.numPointShadows=S,P.numSpotShadows=g,P.numSpotMaps=y,P.numLightProbes=R,n.version=$b++)}function l(c,h){let u=0,d=0,f=0,m=0,w=0,p=0,x=h.matrixWorldInverse;for(let b=0,v=c.length;b<v;b++){let _=c[b];if(_.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(x),u++}else if(_.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),d++}else if(_.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),m++}else if(_.isRectAreaLight){let M=n.rectArea[w];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),w++}else if(_.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(x),f++}else if(_.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(x),p++}}}return{setup:a,setupView:l,state:n}}function im(i){let t=new Zb(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function o(d){e.push(d)}function a(d){n.push(d)}function l(d){s.push(d)}function c(){t.setup(e)}function h(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function Jb(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new im(i),t.set(s,[a])):r>=o.length?(a=new im(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jb=`uniform sampler2D shadow_pass;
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
}`,Qb=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],t1=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],sm=new Se,wa=new I,Qd=new I;function e1(i,t,e){let n=new Hr,s=new St,r=new St,o=new De,a=new Vl,l=new Gl,c={},h=e.maxTextureSize,u={[Ri]:Fn,[Fn]:Ri,[In]:In},d=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Kb,fragmentShader:jb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new _e;m.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new vt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qi;let x=this.type;this.render=function(S,g,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Jf&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qi);let E=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ii),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=x!==this.type;D&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=S.length;N<H;N++){let z=S[N],U=z.shadow;if(U===void 0){he("WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let ot=U.getFrameExtents();s.multiply(ot),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,U.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=$,U.map===null||D===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Yr){if(z.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ke(s.x,s.y,{format:Ss,type:hn,minFilter:bn,magFilter:bn,generateMipmaps:!1}),U.map.texture.name=z.name+".shadowMap",U.map.depthTexture=new us(s.x,s.y,si),U.map.depthTexture.name=z.name+".shadowMapDepth",U.map.depthTexture.format=Si,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=vn,U.map.depthTexture.magFilter=vn}else z.isPointLight?(U.map=new Zc(s.x),U.map.depthTexture=new Ul(s.x,mi)):(U.map=new Ke(s.x,s.y),U.map.depthTexture=new us(s.x,s.y,mi)),U.map.depthTexture.name=z.name+".shadowMap",U.map.depthTexture.format=Si,this.type===qi?(U.map.depthTexture.compareFunction=$?Wc:Gc,U.map.depthTexture.minFilter=bn,U.map.depthTexture.magFilter=bn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=vn,U.map.depthTexture.magFilter=vn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let W=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();z.isPointLight!==!0&&U.updateMatrices(z,y);for(let q=0;q<W;q++){let ft=U.getCamera(q);if(z.isPointLight){let yt=U.camera,Lt=U.matrix,Bt=z.distance||yt.far;Bt!==yt.far&&(yt.far=Bt,yt.updateProjectionMatrix()),wa.setFromMatrixPosition(z.matrixWorld),yt.position.copy(wa),Qd.copy(yt.position),Qd.add(Qb[q]),yt.up.copy(t1[q]),yt.lookAt(Qd),yt.updateMatrixWorld(),Lt.makeTranslation(-wa.x,-wa.y,-wa.z),sm.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),U._frustum.setFromProjectionMatrix(sm,yt.coordinateSystem,yt.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,q),i.clear();else{q===0&&(i.setRenderTarget(U.map),i.clear());let yt=U.getViewport(q);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),F.viewport(o)}n=U.getFrustum(q),_(g,y,ft,z,this.type)}U.isPointLightShadow!==!0&&this.type===Yr&&b(U,y),U.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(E,R,P)};function b(S,g){let y=t.update(w);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ke(s.x,s.y,{format:Ss,type:hn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,y,d,w,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,y,f,w,null)}function v(S,g,y,E){let R=null,P=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)R=P;else if(R=y.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=R.uuid,D=g.uuid,N=c[F];N===void 0&&(N={},c[F]=N);let H=N[D];H===void 0&&(H=R.clone(),N[D]=H,g.addEventListener("dispose",M)),R=H}if(R.visible=g.visible,R.wireframe=g.wireframe,E===Yr?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:u[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=y}return R}function _(S,g,y,E,R){if(S.visible===!1)return;if(S.layers.test(g.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Yr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let D=t.update(S),N=S.material;if(Array.isArray(N)){let H=D.groups;for(let z=0,U=H.length;z<U;z++){let ot=H[z],$=N[ot.materialIndex];if($&&$.visible){let W=v(S,$,E,R);S.onBeforeShadow(i,S,g,y,D,W,ot),i.renderBufferDirect(y,null,D,W,S,ot),S.onAfterShadow(i,S,g,y,D,W,ot)}}}else if(N.visible){let H=v(S,N,E,R);S.onBeforeShadow(i,S,g,y,D,H,null),i.renderBufferDirect(y,null,D,H,S,null),S.onAfterShadow(i,S,g,y,D,H,null)}}let F=S.children;for(let D=0,N=F.length;D<N;D++)_(F[D],g,y,E,R)}function M(S){S.target.removeEventListener("dispose",M);for(let y in c){let E=c[y],R=S.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function n1(i,t){function e(){let k=!1,Ot=new De,ht=null,Pt=new De(0,0,0,0);return{setMask:function(kt){ht!==kt&&!k&&(i.colorMask(kt,kt,kt,kt),ht=kt)},setLocked:function(kt){k=kt},setClear:function(kt,bt,te,jt,Ce){Ce===!0&&(kt*=jt,bt*=jt,te*=jt),Ot.set(kt,bt,te,jt),Pt.equals(Ot)===!1&&(i.clearColor(kt,bt,te,jt),Pt.copy(Ot))},reset:function(){k=!1,ht=null,Pt.set(-1,0,0,0)}}}function n(){let k=!1,Ot=!1,ht=null,Pt=null,kt=null;return{setReversed:function(bt){if(Ot!==bt){let te=t.get("EXT_clip_control");bt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Ot=bt;let jt=kt;kt=null,this.setClear(jt)}},getReversed:function(){return Ot},setTest:function(bt){bt?st(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(bt){ht!==bt&&!k&&(i.depthMask(bt),ht=bt)},setFunc:function(bt){if(Ot&&(bt=Ip[bt]),Pt!==bt){switch(bt){case bl:i.depthFunc(i.NEVER);break;case wl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case Sl:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case Tl:i.depthFunc(i.GREATER);break;case Al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=bt}},setLocked:function(bt){k=bt},setClear:function(bt){kt!==bt&&(kt=bt,Ot&&(bt=1-bt),i.clearDepth(bt))},reset:function(){k=!1,ht=null,Pt=null,kt=null,Ot=!1}}}function s(){let k=!1,Ot=null,ht=null,Pt=null,kt=null,bt=null,te=null,jt=null,Ce=null;return{setTest:function(Re){k||(Re?st(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(Re){Ot!==Re&&!k&&(i.stencilMask(Re),Ot=Re)},setFunc:function(Re,rt,Ht){(ht!==Re||Pt!==rt||kt!==Ht)&&(i.stencilFunc(Re,rt,Ht),ht=Re,Pt=rt,kt=Ht)},setOp:function(Re,rt,Ht){(bt!==Re||te!==rt||jt!==Ht)&&(i.stencilOp(Re,rt,Ht),bt=Re,te=rt,jt=Ht)},setLocked:function(Re){k=Re},setClear:function(Re){Ce!==Re&&(i.clearStencil(Re),Ce=Re)},reset:function(){k=!1,Ot=null,ht=null,Pt=null,kt=null,bt=null,te=null,jt=null,Ce=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],w=null,p=!1,x=null,b=null,v=null,_=null,M=null,S=null,g=null,y=new Ut(0,0,0),E=0,R=!1,P=null,F=null,D=null,N=null,H=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,ot=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec($)[1]),U=ot>=1):$.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),U=ot>=2);let W=null,q={},ft=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),Lt=new De().fromArray(ft),Bt=new De().fromArray(yt);function Zt(k,Ot,ht,Pt){let kt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(k,bt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<ht;te++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Ot,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(Ot+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return bt}let J={};J[i.TEXTURE_2D]=Zt(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(Nr),Et(!1),Dt(Ad),st(i.CULL_FACE),mt(ii);function st(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function It(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function et(k,Ot){return d[k]!==Ot?(i.bindFramebuffer(k,Ot),d[k]=Ot,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ot),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ot),!0):!1}function wt(k,Ot){let ht=m,Pt=!1;if(k){ht=f.get(Ot),ht===void 0&&(ht=[],f.set(Ot,ht));let kt=k.textures;if(ht.length!==kt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,te=kt.length;bt<te;bt++)ht[bt]=i.COLOR_ATTACHMENT0+bt;ht.length=kt.length,Pt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(ht)}function X(k){return w!==k?(i.useProgram(k),w=k,!0):!1}let $t={[js]:i.FUNC_ADD,[jf]:i.FUNC_SUBTRACT,[Qf]:i.FUNC_REVERSE_SUBTRACT};$t[tp]=i.MIN,$t[ep]=i.MAX;let tt={[np]:i.ZERO,[ip]:i.ONE,[sp]:i.SRC_COLOR,[Id]:i.SRC_ALPHA,[hp]:i.SRC_ALPHA_SATURATE,[lp]:i.DST_COLOR,[op]:i.DST_ALPHA,[rp]:i.ONE_MINUS_SRC_COLOR,[Pd]:i.ONE_MINUS_SRC_ALPHA,[cp]:i.ONE_MINUS_DST_COLOR,[ap]:i.ONE_MINUS_DST_ALPHA,[dp]:i.CONSTANT_COLOR,[up]:i.ONE_MINUS_CONSTANT_COLOR,[fp]:i.CONSTANT_ALPHA,[pp]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(k,Ot,ht,Pt,kt,bt,te,jt,Ce,Re){if(k===ii){p===!0&&(It(i.BLEND),p=!1);return}if(p===!1&&(st(i.BLEND),p=!0),k!==Kf){if(k!==x||Re!==R){if((b!==js||M!==js)&&(i.blendEquation(i.FUNC_ADD),b=js,M=js),Re)switch(k){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yn:i.blendFunc(i.ONE,i.ONE);break;case Rd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pe("WebGLState: Invalid blending: ",k);break}else switch(k){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rd:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cd:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",k);break}v=null,_=null,S=null,g=null,y.set(0,0,0),E=0,x=k,R=Re}return}kt=kt||Ot,bt=bt||ht,te=te||Pt,(Ot!==b||kt!==M)&&(i.blendEquationSeparate($t[Ot],$t[kt]),b=Ot,M=kt),(ht!==v||Pt!==_||bt!==S||te!==g)&&(i.blendFuncSeparate(tt[ht],tt[Pt],tt[bt],tt[te]),v=ht,_=Pt,S=bt,g=te),(jt.equals(y)===!1||Ce!==E)&&(i.blendColor(jt.r,jt.g,jt.b,Ce),y.copy(jt),E=Ce),x=k,R=!1}function gt(k,Ot){k.side===In?It(i.CULL_FACE):st(i.CULL_FACE);let ht=k.side===Fn;Ot&&(ht=!ht),Et(ht),k.blending===Zr&&k.transparent===!1?mt(ii):mt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Pt=k.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ft(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(k){P!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),P=k)}function Dt(k){k!==Yf?(st(i.CULL_FACE),k!==F&&(k===Ad?i.cullFace(i.BACK):k===Zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),F=k}function Kt(k){k!==D&&(U&&i.lineWidth(k),D=k)}function Ft(k,Ot,ht){k?(st(i.POLYGON_OFFSET_FILL),(N!==Ot||H!==ht)&&(N=Ot,H=ht,o.getReversed()&&(Ot=-Ot),i.polygonOffset(Ot,ht))):It(i.POLYGON_OFFSET_FILL)}function ne(k){k?st(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function Qt(k){k===void 0&&(k=i.TEXTURE0+z-1),W!==k&&(i.activeTexture(k),W=k)}function O(k,Ot,ht){ht===void 0&&(W===null?ht=i.TEXTURE0+z-1:ht=W);let Pt=q[ht];Pt===void 0&&(Pt={type:void 0,texture:void 0},q[ht]=Pt),(Pt.type!==k||Pt.texture!==Ot)&&(W!==ht&&(i.activeTexture(ht),W=ht),i.bindTexture(k,Ot||J[k]),Pt.type=k,Pt.texture=Ot)}function le(){let k=q[W];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(k){pe("WebGLState:",k)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(k){pe("WebGLState:",k)}}function A(){try{i.texSubImage2D(...arguments)}catch(k){pe("WebGLState:",k)}}function G(){try{i.texSubImage3D(...arguments)}catch(k){pe("WebGLState:",k)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(k){pe("WebGLState:",k)}}function at(){try{i.compressedTexSubImage3D(...arguments)}catch(k){pe("WebGLState:",k)}}function Tt(){try{i.texStorage2D(...arguments)}catch(k){pe("WebGLState:",k)}}function _t(){try{i.texStorage3D(...arguments)}catch(k){pe("WebGLState:",k)}}function nt(){try{i.texImage2D(...arguments)}catch(k){pe("WebGLState:",k)}}function ut(){try{i.texImage3D(...arguments)}catch(k){pe("WebGLState:",k)}}function j(k){return u[k]!==void 0?u[k]:i.getParameter(k)}function Rt(k,Ot){u[k]!==Ot&&(i.pixelStorei(k,Ot),u[k]=Ot)}function dt(k){Lt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Lt.copy(k))}function pt(k){Bt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Bt.copy(k))}function Mt(k,Ot){let ht=c.get(Ot);ht===void 0&&(ht=new WeakMap,c.set(Ot,ht));let Pt=ht.get(k);Pt===void 0&&(Pt=i.getUniformBlockIndex(Ot,k.name),ht.set(k,Pt))}function zt(k,Ot){let Pt=c.get(Ot).get(k);l.get(Ot)!==Pt&&(i.uniformBlockBinding(Ot,Pt,k.__bindingPointIndex),l.set(Ot,Pt))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,q={},d={},f=new WeakMap,m=[],w=null,p=!1,x=null,b=null,v=null,_=null,M=null,S=null,g=null,y=new Ut(0,0,0),E=0,R=!1,P=null,F=null,D=null,N=null,H=null,Lt.set(0,0,i.canvas.width,i.canvas.height),Bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:It,bindFramebuffer:et,drawBuffers:wt,useProgram:X,setBlending:mt,setMaterial:gt,setFlipSided:Et,setCullFace:Dt,setLineWidth:Kt,setPolygonOffset:Ft,setScissorTest:ne,activeTexture:Qt,bindTexture:O,unbindTexture:le,compressedTexImage2D:ae,compressedTexImage3D:L,texImage2D:nt,texImage3D:ut,pixelStorei:Rt,getParameter:j,updateUBOMapping:Mt,uniformBlockBinding:zt,texStorage2D:Tt,texStorage3D:_t,texSubImage2D:A,texSubImage3D:G,compressedTexSubImage2D:Z,compressedTexSubImage3D:at,scissor:dt,viewport:pt,reset:re}}function i1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,u=new Set,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(L,A){return m?new OffscreenCanvas(L,A):Do("canvas")}function p(L,A,G){let Z=1,at=ae(L);if((at.width>G||at.height>G)&&(Z=G/Math.max(at.width,at.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Tt=Math.floor(Z*at.width),_t=Math.floor(Z*at.height);d===void 0&&(d=w(Tt,_t));let nt=A?w(Tt,_t):d;return nt.width=Tt,nt.height=_t,nt.getContext("2d").drawImage(L,0,0,Tt,_t),he("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Tt+"x"+_t+")."),nt}else return"data"in L&&he("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),L;return L}function x(L){return L.generateMipmaps}function b(L){i.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,A,G,Z,at,Tt=!1){if(L!==null){if(i[L]!==void 0)return i[L];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let _t;Z&&(_t=t.get("EXT_texture_norm16"),_t||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=A;if(A===i.RED&&(G===i.FLOAT&&(nt=i.R32F),G===i.HALF_FLOAT&&(nt=i.R16F),G===i.UNSIGNED_BYTE&&(nt=i.R8),G===i.UNSIGNED_SHORT&&_t&&(nt=_t.R16_EXT),G===i.SHORT&&_t&&(nt=_t.R16_SNORM_EXT)),A===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(nt=i.R8UI),G===i.UNSIGNED_SHORT&&(nt=i.R16UI),G===i.UNSIGNED_INT&&(nt=i.R32UI),G===i.BYTE&&(nt=i.R8I),G===i.SHORT&&(nt=i.R16I),G===i.INT&&(nt=i.R32I)),A===i.RG&&(G===i.FLOAT&&(nt=i.RG32F),G===i.HALF_FLOAT&&(nt=i.RG16F),G===i.UNSIGNED_BYTE&&(nt=i.RG8),G===i.UNSIGNED_SHORT&&_t&&(nt=_t.RG16_EXT),G===i.SHORT&&_t&&(nt=_t.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(nt=i.RG8UI),G===i.UNSIGNED_SHORT&&(nt=i.RG16UI),G===i.UNSIGNED_INT&&(nt=i.RG32UI),G===i.BYTE&&(nt=i.RG8I),G===i.SHORT&&(nt=i.RG16I),G===i.INT&&(nt=i.RG32I)),A===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),G===i.UNSIGNED_INT&&(nt=i.RGB32UI),G===i.BYTE&&(nt=i.RGB8I),G===i.SHORT&&(nt=i.RGB16I),G===i.INT&&(nt=i.RGB32I)),A===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),G===i.UNSIGNED_INT&&(nt=i.RGBA32UI),G===i.BYTE&&(nt=i.RGBA8I),G===i.SHORT&&(nt=i.RGBA16I),G===i.INT&&(nt=i.RGBA32I)),A===i.RGB&&(G===i.UNSIGNED_SHORT&&_t&&(nt=_t.RGB16_EXT),G===i.SHORT&&_t&&(nt=_t.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),A===i.RGBA){let ut=Tt?Lo:Te.getTransfer(at);G===i.FLOAT&&(nt=i.RGBA32F),G===i.HALF_FLOAT&&(nt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(nt=ut===Ue?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&_t&&(nt=_t.RGBA16_EXT),G===i.SHORT&&_t&&(nt=_t.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function M(L,A){let G;return L?A===null||A===mi||A===Kr?G=i.DEPTH24_STENCIL8:A===si?G=i.DEPTH32F_STENCIL8:A===Jr&&(G=i.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===mi||A===Kr?G=i.DEPTH_COMPONENT24:A===si?G=i.DEPTH_COMPONENT32F:A===Jr&&(G=i.DEPTH_COMPONENT16),G}function S(L,A){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==vn&&L.minFilter!==bn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function g(L){let A=L.target;A.removeEventListener("dispose",g),E(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function y(L){let A=L.target;A.removeEventListener("dispose",y),P(A)}function E(L){let A=n.get(L);if(A.__webglInit===void 0)return;let G=L.source,Z=f.get(G);if(Z){let at=Z[A.__cacheKey];at.usedTimes--,at.usedTimes===0&&R(L),Object.keys(Z).length===0&&f.delete(G)}n.remove(L)}function R(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let G=L.source,Z=f.get(G);delete Z[A.__cacheKey],o.memory.textures--}function P(L){let A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(A.__webglFramebuffer[Z]))for(let at=0;at<A.__webglFramebuffer[Z].length;at++)i.deleteFramebuffer(A.__webglFramebuffer[Z][at]);else i.deleteFramebuffer(A.__webglFramebuffer[Z]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Z])}else{if(Array.isArray(A.__webglFramebuffer))for(let Z=0;Z<A.__webglFramebuffer.length;Z++)i.deleteFramebuffer(A.__webglFramebuffer[Z]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Z=0;Z<A.__webglColorRenderbuffer.length;Z++)A.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Z]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=L.textures;for(let Z=0,at=G.length;Z<at;Z++){let Tt=n.get(G[Z]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),o.memory.textures--),n.remove(G[Z])}n.remove(L)}let F=0;function D(){F=0}function N(){return F}function H(L){F=L}function z(){let L=F;return L>=s.maxTextures&&he("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,L}function U(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ot(L,A){let G=n.get(L);if(L.isVideoTexture&&O(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){let Z=L.image;if(Z===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{It(G,L,A);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+A)}function $(L,A){let G=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){It(G,L,A);return}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+A)}function W(L,A){let G=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){It(G,L,A);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+A)}function q(L,A){let G=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&G.__version!==L.version){et(G,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+A)}let ft={[cs]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Rl]:i.MIRRORED_REPEAT},yt={[vn]:i.NEAREST,[xp]:i.NEAREST_MIPMAP_NEAREST,[pa]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[sc]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},Lt={[bp]:i.NEVER,[Tp]:i.ALWAYS,[wp]:i.LESS,[Gc]:i.LEQUAL,[Mp]:i.EQUAL,[Wc]:i.GEQUAL,[Sp]:i.GREATER,[Ep]:i.NOTEQUAL};function Bt(L,A){if(A.type===si&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===bn||A.magFilter===sc||A.magFilter===pa||A.magFilter===ws||A.minFilter===bn||A.minFilter===sc||A.minFilter===pa||A.minFilter===ws)&&he("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ft[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ft[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ft[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,yt[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,yt[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Lt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===vn||A.minFilter!==pa&&A.minFilter!==ws||A.type===si&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Zt(L,A){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",g));let Z=A.source,at=f.get(Z);at===void 0&&(at={},f.set(Z,at));let Tt=U(A);if(Tt!==L.__cacheKey){at[Tt]===void 0&&(at[Tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),at[Tt].usedTimes++;let _t=at[L.__cacheKey];_t!==void 0&&(at[L.__cacheKey].usedTimes--,_t.usedTimes===0&&R(A)),L.__cacheKey=Tt,L.__webglTexture=at[Tt].texture}return G}function J(L,A,G){return Math.floor(Math.floor(L/G)/A)}function st(L,A,G,Z){let Tt=L.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,G,Z,A.data);else{Tt.sort((Rt,dt)=>Rt.start-dt.start);let _t=0;for(let Rt=1;Rt<Tt.length;Rt++){let dt=Tt[_t],pt=Tt[Rt],Mt=dt.start+dt.count,zt=J(pt.start,A.width,4),re=J(dt.start,A.width,4);pt.start<=Mt+1&&zt===re&&J(pt.start+pt.count-1,A.width,4)===zt?dt.count=Math.max(dt.count,pt.start+pt.count-dt.start):(++_t,Tt[_t]=pt)}Tt.length=_t+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),j=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Rt=0,dt=Tt.length;Rt<dt;Rt++){let pt=Tt[Rt],Mt=Math.floor(pt.start/4),zt=Math.ceil(pt.count/4),re=Mt%A.width,k=Math.floor(Mt/A.width),Ot=zt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,re),e.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,re,k,Ot,ht,G,Z,A.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,j)}}function It(L,A,G){let Z=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Z=i.TEXTURE_3D);let at=Zt(L,A),Tt=A.source;e.bindTexture(Z,L.__webglTexture,i.TEXTURE0+G);let _t=n.get(Tt);if(Tt.version!==_t.__version||at===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ht=Te.getPrimaries(Te.workingColorSpace),Pt=A.colorSpace===gi?null:Te.getPrimaries(A.colorSpace),kt=A.colorSpace===gi||ht===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ut=p(A.image,!1,s.maxTextureSize);ut=le(A,ut);let j=r.convert(A.format,A.colorSpace),Rt=r.convert(A.type),dt=_(A.internalFormat,j,Rt,A.normalized,A.colorSpace,A.isVideoTexture);Bt(Z,A);let pt,Mt=A.mipmaps,zt=A.isVideoTexture!==!0,re=_t.__version===void 0||at===!0,k=Tt.dataReady,Ot=S(A,ut);if(A.isDepthTexture)dt=M(A.format===Ms,A.type),re&&(zt?e.texStorage2D(i.TEXTURE_2D,1,dt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,dt,ut.width,ut.height,0,j,Rt,null));else if(A.isDataTexture)if(Mt.length>0){zt&&re&&e.texStorage2D(i.TEXTURE_2D,Ot,dt,Mt[0].width,Mt[0].height);for(let ht=0,Pt=Mt.length;ht<Pt;ht++)pt=Mt[ht],zt?k&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,pt.width,pt.height,j,Rt,pt.data):e.texImage2D(i.TEXTURE_2D,ht,dt,pt.width,pt.height,0,j,Rt,pt.data);A.generateMipmaps=!1}else zt?(re&&e.texStorage2D(i.TEXTURE_2D,Ot,dt,ut.width,ut.height),k&&st(A,ut,j,Rt)):e.texImage2D(i.TEXTURE_2D,0,dt,ut.width,ut.height,0,j,Rt,ut.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){zt&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,dt,Mt[0].width,Mt[0].height,ut.depth);for(let ht=0,Pt=Mt.length;ht<Pt;ht++)if(pt=Mt[ht],A.format!==ri)if(j!==null)if(zt){if(k)if(A.layerUpdates.size>0){let kt=$d(pt.width,pt.height,A.format,A.type);for(let bt of A.layerUpdates){let te=pt.data.subarray(bt*kt/pt.data.BYTES_PER_ELEMENT,(bt+1)*kt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,bt,pt.width,pt.height,1,j,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,pt.width,pt.height,ut.depth,j,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,dt,pt.width,pt.height,ut.depth,0,pt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,pt.width,pt.height,ut.depth,j,Rt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,dt,pt.width,pt.height,ut.depth,0,j,Rt,pt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{zt&&re&&e.texStorage2D(i.TEXTURE_2D,Ot,dt,Mt[0].width,Mt[0].height);for(let ht=0,Pt=Mt.length;ht<Pt;ht++)pt=Mt[ht],A.format!==ri?j!==null?zt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,pt.width,pt.height,j,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,dt,pt.width,pt.height,0,pt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?k&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,pt.width,pt.height,j,Rt,pt.data):e.texImage2D(i.TEXTURE_2D,ht,dt,pt.width,pt.height,0,j,Rt,pt.data)}else if(A.isDataArrayTexture)if(zt){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,dt,ut.width,ut.height,ut.depth),k)if(A.layerUpdates.size>0){let ht=$d(ut.width,ut.height,A.format,A.type);for(let Pt of A.layerUpdates){let kt=ut.data.subarray(Pt*ht/ut.data.BYTES_PER_ELEMENT,(Pt+1)*ht/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,ut.width,ut.height,1,j,Rt,kt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,j,Rt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,dt,ut.width,ut.height,ut.depth,0,j,Rt,ut.data);else if(A.isData3DTexture)zt?(re&&e.texStorage3D(i.TEXTURE_3D,Ot,dt,ut.width,ut.height,ut.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,j,Rt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,dt,ut.width,ut.height,ut.depth,0,j,Rt,ut.data);else if(A.isFramebufferTexture){if(re)if(zt)e.texStorage2D(i.TEXTURE_2D,Ot,dt,ut.width,ut.height);else{let ht=ut.width,Pt=ut.height;for(let kt=0;kt<Ot;kt++)e.texImage2D(i.TEXTURE_2D,kt,dt,ht,Pt,0,j,Rt,null),ht>>=1,Pt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let ht=i.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),ut.parentNode!==ht){ht.appendChild(ut),u.add(A),ht.onpaint=Pt=>{let kt=Pt.changedElements;for(let bt of u)kt.includes(bt.image)&&(bt.needsUpdate=!0)},ht.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ut);else{let kt=i.RGBA,bt=i.RGBA,te=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,kt,bt,te,ut)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(zt&&re){let ht=ae(Mt[0]);e.texStorage2D(i.TEXTURE_2D,Ot,dt,ht.width,ht.height)}for(let ht=0,Pt=Mt.length;ht<Pt;ht++)pt=Mt[ht],zt?k&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,j,Rt,pt):e.texImage2D(i.TEXTURE_2D,ht,dt,j,Rt,pt);A.generateMipmaps=!1}else if(zt){if(re){let ht=ae(ut);e.texStorage2D(i.TEXTURE_2D,Ot,dt,ht.width,ht.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,j,Rt,ut)}else e.texImage2D(i.TEXTURE_2D,0,dt,j,Rt,ut);x(A)&&b(Z),_t.__version=Tt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function et(L,A,G){if(A.image.length!==6)return;let Z=Zt(L,A),at=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+G);let Tt=n.get(at);if(at.version!==Tt.__version||Z===!0){e.activeTexture(i.TEXTURE0+G);let _t=Te.getPrimaries(Te.workingColorSpace),nt=A.colorSpace===gi?null:Te.getPrimaries(A.colorSpace),ut=A.colorSpace===gi||_t===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let j=A.isCompressedTexture||A.image[0].isCompressedTexture,Rt=A.image[0]&&A.image[0].isDataTexture,dt=[];for(let bt=0;bt<6;bt++)!j&&!Rt?dt[bt]=p(A.image[bt],!0,s.maxCubemapSize):dt[bt]=Rt?A.image[bt].image:A.image[bt],dt[bt]=le(A,dt[bt]);let pt=dt[0],Mt=r.convert(A.format,A.colorSpace),zt=r.convert(A.type),re=_(A.internalFormat,Mt,zt,A.normalized,A.colorSpace),k=A.isVideoTexture!==!0,Ot=Tt.__version===void 0||Z===!0,ht=at.dataReady,Pt=S(A,pt);Bt(i.TEXTURE_CUBE_MAP,A);let kt;if(j){k&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,re,pt.width,pt.height);for(let bt=0;bt<6;bt++){kt=dt[bt].mipmaps;for(let te=0;te<kt.length;te++){let jt=kt[te];A.format!==ri?Mt!==null?k?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te,0,0,jt.width,jt.height,Mt,jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te,re,jt.width,jt.height,0,jt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te,0,0,jt.width,jt.height,Mt,zt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te,re,jt.width,jt.height,0,Mt,zt,jt.data)}}}else{if(kt=A.mipmaps,k&&Ot){kt.length>0&&Pt++;let bt=ae(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,re,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Rt){k?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,dt[bt].width,dt[bt].height,Mt,zt,dt[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,re,dt[bt].width,dt[bt].height,0,Mt,zt,dt[bt].data);for(let te=0;te<kt.length;te++){let Ce=kt[te].image[bt].image;k?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te+1,0,0,Ce.width,Ce.height,Mt,zt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te+1,re,Ce.width,Ce.height,0,Mt,zt,Ce.data)}}else{k?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Mt,zt,dt[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,re,Mt,zt,dt[bt]);for(let te=0;te<kt.length;te++){let jt=kt[te];k?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te+1,0,0,Mt,zt,jt.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te+1,re,Mt,zt,jt.image[bt])}}}x(A)&&b(i.TEXTURE_CUBE_MAP),Tt.__version=at.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function wt(L,A,G,Z,at,Tt){let _t=r.convert(G.format,G.colorSpace),nt=r.convert(G.type),ut=_(G.internalFormat,_t,nt,G.normalized,G.colorSpace),j=n.get(A),Rt=n.get(G);if(Rt.__renderTarget=A,!j.__hasExternalTextures){let dt=Math.max(1,A.width>>Tt),pt=Math.max(1,A.height>>Tt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,Tt,ut,dt,pt,A.depth,0,_t,nt,null):e.texImage2D(at,Tt,ut,dt,pt,0,_t,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Qt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,at,Rt.__webglTexture,0,ne(A)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,at,Rt.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function X(L,A,G){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let Z=A.depthTexture,at=Z&&Z.isDepthTexture?Z.type:null,Tt=M(A.stencilBuffer,at),_t=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Qt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(A),Tt,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(A),Tt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,L)}else{let Z=A.textures;for(let at=0;at<Z.length;at++){let Tt=Z[at],_t=r.convert(Tt.format,Tt.colorSpace),nt=r.convert(Tt.type),ut=_(Tt.internalFormat,_t,nt,Tt.normalized,Tt.colorSpace);Qt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(A),ut,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(A),ut,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ut,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $t(L,A,G){let Z=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(A.depthTexture);if(at.__renderTarget=A,(!at.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Z){if(at.__webglInit===void 0&&(at.__webglInit=!0,A.depthTexture.addEventListener("dispose",g)),at.__webglTexture===void 0){at.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,A.depthTexture);let j=r.convert(A.depthTexture.format),Rt=r.convert(A.depthTexture.type),dt;A.depthTexture.format===Si?dt=i.DEPTH_COMPONENT24:A.depthTexture.format===Ms&&(dt=i.DEPTH24_STENCIL8);for(let pt=0;pt<6;pt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,A.width,A.height,0,j,Rt,null)}}else ot(A.depthTexture,0);let Tt=at.__webglTexture,_t=ne(A),nt=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ut=A.depthTexture.format===Ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Si)Qt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,nt,Tt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,ut,nt,Tt,0);else if(A.depthTexture.format===Ms)Qt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,nt,Tt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,ut,nt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(L){let A=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let Z=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Z){let at=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Z.removeEventListener("dispose",at)};Z.addEventListener("dispose",at),A.__depthDisposeCallback=at}A.__boundDepthTexture=Z}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let Z=0;Z<6;Z++)$t(A.__webglFramebuffer[Z],L,Z);else{let Z=L.texture.mipmaps;Z&&Z.length>0?$t(A.__webglFramebuffer[0],L,0):$t(A.__webglFramebuffer,L,0)}else if(G){A.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Z]),A.__webglDepthbuffer[Z]===void 0)A.__webglDepthbuffer[Z]=i.createRenderbuffer(),X(A.__webglDepthbuffer[Z],L,!1);else{let at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=A.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Tt)}}else{let Z=L.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),X(A.__webglDepthbuffer,L,!1);else{let at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(L,A,G){let Z=n.get(L);A!==void 0&&wt(Z.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&tt(L)}function gt(L){let A=L.texture,G=n.get(L),Z=n.get(A);L.addEventListener("dispose",y);let at=L.textures,Tt=L.isWebGLCubeRenderTarget===!0,_t=at.length>1;if(_t||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=A.version,o.memory.textures++),Tt){G.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[nt]=[];for(let ut=0;ut<A.mipmaps.length;ut++)G.__webglFramebuffer[nt][ut]=i.createFramebuffer()}else G.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let nt=0;nt<A.mipmaps.length;nt++)G.__webglFramebuffer[nt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(_t)for(let nt=0,ut=at.length;nt<ut;nt++){let j=n.get(at[nt]);j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Qt(L)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let nt=0;nt<at.length;nt++){let ut=at[nt];G.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[nt]);let j=r.convert(ut.format,ut.colorSpace),Rt=r.convert(ut.type),dt=_(ut.internalFormat,j,Rt,ut.normalized,ut.colorSpace,L.isXRRenderTarget===!0),pt=ne(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,dt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,G.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),X(G.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,A);for(let nt=0;nt<6;nt++)if(A.mipmaps&&A.mipmaps.length>0)for(let ut=0;ut<A.mipmaps.length;ut++)wt(G.__webglFramebuffer[nt][ut],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut);else wt(G.__webglFramebuffer[nt],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);x(A)&&b(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let nt=0,ut=at.length;nt<ut;nt++){let j=at[nt],Rt=n.get(j),dt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(dt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,Rt.__webglTexture),Bt(dt,j),wt(G.__webglFramebuffer,L,j,i.COLOR_ATTACHMENT0+nt,dt,0),x(j)&&b(dt)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(nt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,Z.__webglTexture),Bt(nt,A),A.mipmaps&&A.mipmaps.length>0)for(let ut=0;ut<A.mipmaps.length;ut++)wt(G.__webglFramebuffer[ut],L,A,i.COLOR_ATTACHMENT0,nt,ut);else wt(G.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,nt,0);x(A)&&b(nt),e.unbindTexture()}L.depthBuffer&&tt(L)}function Et(L){let A=L.textures;for(let G=0,Z=A.length;G<Z;G++){let at=A[G];if(x(at)){let Tt=v(L),_t=n.get(at).__webglTexture;e.bindTexture(Tt,_t),b(Tt),e.unbindTexture()}}}let Dt=[],Kt=[];function Ft(L){if(L.samples>0){if(Qt(L)===!1){let A=L.textures,G=L.width,Z=L.height,at=i.COLOR_BUFFER_BIT,Tt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(L),nt=A.length>1;if(nt)for(let j=0;j<A.length;j++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);let ut=L.texture.mipmaps;ut&&ut.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let j=0;j<A.length;j++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[j]);let Rt=n.get(A[j]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,G,Z,0,0,G,Z,at,i.NEAREST),l===!0&&(Dt.length=0,Kt.length=0,Dt.push(i.COLOR_ATTACHMENT0+j),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(Dt.push(Tt),Kt.push(Tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Kt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let j=0;j<A.length;j++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,_t.__webglColorRenderbuffer[j]);let Rt=n.get(A[j]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ne(L){return Math.min(s.maxSamples,L.samples)}function Qt(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function O(L){let A=o.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function le(L,A){let G=L.colorSpace,Z=L.format,at=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==Po&&G!==gi&&(Te.getTransfer(G)===Ue?(Z!==ri||at!==Bn)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",G)),A}function ae(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.getTextureUnits=N,this.setTextureUnits=H,this.setTexture2D=ot,this.setTexture2DArray=$,this.setTexture3D=W,this.setTextureCube=q,this.rebindTextures=mt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Qt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function s1(i,t){function e(n,s=gi){let r,o=Te.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Od)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nd)return i.BYTE;if(n===Ud)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===Bd)return i.ALPHA;if(n===kd)return i.RGB;if(n===ri)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===dc)return i.RGBA_INTEGER;if(n===ma||n===ga||n===xa||n===ya)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===fc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===yc||n===vc||n===_c||n===va||n===bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gc||n===xc)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vc)return r.COMPRESSED_R11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_R11_EAC;if(n===va)return r.COMPRESSED_RG11_EAC;if(n===bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wc||n===Mc||n===Sc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===Oc||n===Bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fc)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kc||n===zc||n===_a||n===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var r1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o1=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:r1,fragmentShader:o1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new vt(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends Ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,w=typeof XRWebGLBinding<"u",p=new au,x={},b=e.getContextAttributes(),v=null,_=null,M=[],S=[],g=new St,y=null,E=null,R=new rn;R.viewport=new De;let P=new rn;P.viewport=new De;let F=[R,P],D=new ec,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let st=M[J];return st===void 0&&(st=new kr,M[J]=st),st.getTargetRaySpace()},this.getControllerGrip=function(J){let st=M[J];return st===void 0&&(st=new kr,M[J]=st),st.getGripSpace()},this.getHand=function(J){let st=M[J];return st===void 0&&(st=new kr,M[J]=st),st.getHandSpace()};function z(J){let st=S.indexOf(J.inputSource);if(st===-1)return;let It=M[st];It!==void 0&&(It.update(J.inputSource,J.frame,c||o),It.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",ot);for(let J=0;J<M.length;J++){let st=S[J];st!==null&&(S[J]=null,M[J].disconnect(st))}N=null,H=null,p.reset();for(let J in x)delete x[J];if(t.setRenderTarget(v),f=null,d=null,u=null,s=null,_=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(g.width,g.height,!1),E!==null){let J=E.camera;J.fov=E.fov,J.zoom=E.zoom,J.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&w&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",U),s.addEventListener("inputsourceschange",ot),b.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(g),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,et=null,wt=null;b.depth&&(wt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=b.stencil?Ms:Si,et=b.stencil?Kr:mi);let X={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(X),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ke(d.textureWidth,d.textureHeight,{format:ri,type:Bn,depthTexture:new us(d.textureWidth,d.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let It={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ke(f.framebufferWidth,f.framebufferHeight,{format:ri,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ot(J){for(let st=0;st<J.removed.length;st++){let It=J.removed[st],et=S.indexOf(It);et>=0&&(S[et]=null,M[et].disconnect(It))}for(let st=0;st<J.added.length;st++){let It=J.added[st],et=S.indexOf(It);if(et===-1){for(let X=0;X<M.length;X++)if(X>=S.length){S.push(It),et=X;break}else if(S[X]===null){S[X]=It,et=X;break}if(et===-1)break}let wt=M[et];wt&&wt.connect(It)}}let $=new I,W=new I;function q(J,st,It){$.setFromMatrixPosition(st.matrixWorld),W.setFromMatrixPosition(It.matrixWorld);let et=$.distanceTo(W),wt=st.projectionMatrix.elements,X=It.projectionMatrix.elements,$t=wt[14]/(wt[10]-1),tt=wt[14]/(wt[10]+1),mt=(wt[9]+1)/wt[5],gt=(wt[9]-1)/wt[5],Et=(wt[8]-1)/wt[0],Dt=(X[8]+1)/X[0],Kt=$t*Et,Ft=$t*Dt,ne=et/(-Et+Dt),Qt=ne*-Et;if(st.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Qt),J.translateZ(ne),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),wt[10]===-1)J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let O=$t+ne,le=tt+ne,ae=Kt-Qt,L=Ft+(et-Qt),A=mt*tt/le*O,G=gt*tt/le*O;J.projectionMatrix.makePerspective(ae,L,A,G,O,le),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ft(J,st){st===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(st.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let st=J.near,It=J.far;p.texture!==null&&(p.depthNear>0&&(st=p.depthNear),p.depthFar>0&&(It=p.depthFar)),D.near=P.near=R.near=st,D.far=P.far=R.far=It,(N!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,H=D.far),D.layers.mask=J.layers.mask|6,R.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let et=J.parent,wt=D.cameras;ft(D,et);for(let X=0;X<wt.length;X++)ft(wt[X],et);wt.length===2?q(D,R,P):D.projectionMatrix.copy(R.projectionMatrix),E===null&&J.isPerspectiveCamera&&(E={camera:J,fov:J.fov,zoom:J.zoom}),yt(J,D,et)};function yt(J,st,It){It===null?J.matrix.copy(st.matrixWorld):(J.matrix.copy(It.matrixWorld),J.matrix.invert(),J.matrix.multiply(st.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Hs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(J){return x[J]};let Lt=null;function Bt(J,st){if(h=st.getViewerPose(c||o),m=st,h!==null){let It=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let et=!1;It.length!==D.cameras.length&&(D.cameras.length=0,et=!0);for(let tt=0;tt<It.length;tt++){let mt=It[tt],gt=null;if(f!==null)gt=f.getViewport(mt);else{let Dt=u.getViewSubImage(d,mt);gt=Dt.viewport,tt===0&&(t.setRenderTargetTextures(_,Dt.colorTexture,Dt.depthStencilTexture),t.setRenderTarget(_))}let Et=F[tt];Et===void 0&&(Et=new rn,Et.layers.enable(tt),Et.viewport=new De,F[tt]=Et),Et.matrix.fromArray(mt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(mt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(gt.x,gt.y,gt.width,gt.height),tt===0&&(D.matrix.copy(Et.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),et===!0&&D.cameras.push(Et)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){u=n.getBinding();let tt=u.getDepthInformation(It[0]);tt&&tt.isValid&&tt.texture&&p.init(tt,s.renderState)}if(wt&&wt.includes("camera-access")&&w){t.state.unbindTexture(),u=n.getBinding();for(let tt=0;tt<It.length;tt++){let mt=It[tt].camera;if(mt){let gt=x[mt];gt||(gt=new Ho,x[mt]=gt);let Et=u.getCameraImage(mt);gt.sourceTexture=Et}}}}for(let It=0;It<M.length;It++){let et=S[It],wt=M[It];et!==null&&wt!==void 0&&wt.update(et,st,c||o)}Lt&&Lt(J,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}let Zt=new rm;Zt.setAnimationLoop(Bt),this.setAnimationLoop=function(J){Lt=J},this.dispose=function(){}}},a1=new Se,dm=new xe;dm.set(-1,0,0,0,1,0,0,0,1);function l1(i,t){function e(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,Wd(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,b,v,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),u(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),d(p,x),x.isMeshPhysicalMaterial&&f(p,x,_)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),w(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(o(p,x),x.isLineDashedMaterial&&a(p,x)):x.isPointsMaterial?l(p,x,b,v):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,e(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===Fn&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,e(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===Fn&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,e(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,e(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let b=t.get(x),v=b.envMap,_=b.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(a1.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(dm),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,p.aoMapTransform))}function o(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform))}function a(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,b,v){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*b,p.scale.value=v*.5,x.map&&(p.map.value=x.map,e(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function u(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function d(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function f(p,x,b){p.ior.value=x.ior,x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Fn&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function w(p,x){let b=t.get(x).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let S=M.program;n.uniformBlockBinding(_,S)}function c(_,M){let S=s[_.id];S===void 0&&(p(_),S=h(_),s[_.id]=S,_.addEventListener("dispose",b));let g=M.program;n.updateUBOMapping(_,g);let y=t.render.frame;r[_.id]!==y&&(d(_),r[_.id]=y)}function h(_){let M=u();_.__bindingPointIndex=M;let S=i.createBuffer(),g=_.__size,y=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,g,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,S),S}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return pe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let M=s[_.id],S=_.uniforms,g=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,E=S.length;y<E;y++){let R=S[y];if(Array.isArray(R))for(let P=0,F=R.length;P<F;P++)f(R[P],y,P,g);else f(R,y,0,g)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,M,S,g){if(w(_,M,S,g)===!0){let y=_.__offset,E=_.value;if(Array.isArray(E)){let R=0;for(let P=0;P<E.length;P++){let F=E[P],D=x(F);m(F,_.__data,R),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(R+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(E,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function m(_,M,S){typeof _=="number"||typeof _=="boolean"?M[0]=_:_.isMatrix3?(M[0]=_.elements[0],M[1]=_.elements[1],M[2]=_.elements[2],M[3]=0,M[4]=_.elements[3],M[5]=_.elements[4],M[6]=_.elements[5],M[7]=0,M[8]=_.elements[6],M[9]=_.elements[7],M[10]=_.elements[8],M[11]=0):ArrayBuffer.isView(_)?M.set(new _.constructor(_.buffer,_.byteOffset,M.length)):_.toArray(M,S)}function w(_,M,S,g){let y=_.value,E=M+"_"+S;if(g[E]===void 0)return typeof y=="number"||typeof y=="boolean"?g[E]=y:ArrayBuffer.isView(y)?g[E]=y.slice():g[E]=y.clone(),!0;{let R=g[E];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return g[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function p(_){let M=_.uniforms,S=0,g=16;for(let E=0,R=M.length;E<R;E++){let P=Array.isArray(M[E])?M[E]:[M[E]];for(let F=0,D=P.length;F<D;F++){let N=P[F],H=Array.isArray(N.value)?N.value:[N.value];for(let z=0,U=H.length;z<U;z++){let ot=H[z],$=x(ot),W=S%g,q=W%$.boundary,ft=W+q;S+=q,ft!==0&&g-ft<$.storage&&(S+=g-ft),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=S,S+=$.storage}}}let y=S%g;return y>0&&(S+=g-y),_.__size=S,_.__cache={},this}function x(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):he("WebGLRenderer: Unsupported uniform value type.",_),M}function b(_){let M=_.target;M.removeEventListener("dispose",b);let S=o.indexOf(M.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function v(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:v}}var h1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function d1(){return Ci===null&&(Ci=new ko(h1,16,16,Ss,hn),Ci.name="DFG_LUT",Ci.minFilter=bn,Ci.magFilter=bn,Ci.wrapS=wi,Ci.wrapT=wi,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var eo=class{constructor(t={}){let{canvas:e=Ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Bn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let w=f,p=new Set([dc,hc,cc]),x=new Set([Bn,mi,Jr,Kr,oc,ac]),b=new Uint32Array(4),v=new Int32Array(4),_=new I,M=null,S=null,g=[],y=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,F=null,D=null,N=null,H=null;this._outputColorSpace=Je;let z=0,U=0,ot=null,$=-1,W=null,q=new De,ft=new De,yt=null,Lt=new Ut(0),Bt=0,Zt=e.width,J=e.height,st=1,It=null,et=null,wt=new De(0,0,Zt,J),X=new De(0,0,Zt,J),$t=!1,tt=new Hr,mt=!1,gt=!1,Et=new Se,Dt=new I,Kt=new De,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function Qt(){return ot===null?st:1}let O=n;function le(C,V){return e.getContext(C,V)}let ae,L,A,G,Z,at,Tt,_t,nt,ut,j,Rt,dt,pt,Mt,zt,re,k,Ot,ht,Pt,kt,bt;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Ce,!1),e.addEventListener("webglcontextrestored",Re,!1),e.addEventListener("webglcontextcreationerror",rt,!1),O===null){let V="webgl2";if(O=le(V,C),O===null)throw le(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(C){throw e.removeEventListener("webglcontextlost",Ce,!1),e.removeEventListener("webglcontextrestored",Re,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),pe("WebGLRenderer: "+C.message),C}function te(){ae=new y_(O),ae.init(),Pt=new s1(O,ae),L=new l_(O,ae,t,Pt),A=new n1(O,ae),L.reversedDepthBuffer&&d&&A.buffers.depth.setReversed(!0),D=O.createFramebuffer(),N=O.createFramebuffer(),H=O.createFramebuffer(),G=new b_(O),Z=new Vb,at=new i1(O,ae,A,Z,L,Pt,G),Tt=new x_(R),_t=new Mx(O),kt=new o_(O,_t),nt=new v_(O,_t,G,kt),ut=new M_(O,nt,_t,kt,G),k=new w_(O,L,at),Mt=new c_(Z),j=new Hb(R,Tt,ae,L,kt,Mt),Rt=new l1(R,Z),dt=new Wb,pt=new Jb(ae),re=new r_(R,Tt,A,ut,m,l),zt=new e1(R,ut,L),bt=new c1(O,G,L,A),Ot=new a_(O,ae,G),ht=new __(O,ae,G),G.programs=j.programs,R.capabilities=L,R.extensions=ae,R.properties=Z,R.renderLists=dt,R.shadowMap=zt,R.state=A,R.info=G}w!==Bn&&(E=new E_(w,e.width,e.height,a,s,r));let jt=new lu(R,O);this.xr=jt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(C){C!==void 0&&(st=C,this.setSize(Zt,J,!1))},this.getSize=function(C){return C.set(Zt,J)},this.setSize=function(C,V,ct=!0){if(jt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}Zt=C,J=V,e.width=Math.floor(C*st),e.height=Math.floor(V*st),ct===!0&&(e.style.width=C+"px",e.style.height=V+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(Zt*st,J*st).floor()},this.setDrawingBufferSize=function(C,V,ct){Zt=C,J=V,st=ct,e.width=Math.floor(C*ct),e.height=Math.floor(V*ct),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(w===Bn){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(q)},this.getViewport=function(C){return C.copy(wt)},this.setViewport=function(C,V,ct,Q){C.isVector4?wt.set(C.x,C.y,C.z,C.w):wt.set(C,V,ct,Q),A.viewport(q.copy(wt).multiplyScalar(st).round())},this.getScissor=function(C){return C.copy(X)},this.setScissor=function(C,V,ct,Q){C.isVector4?X.set(C.x,C.y,C.z,C.w):X.set(C,V,ct,Q),A.scissor(ft.copy(X).multiplyScalar(st).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(C){A.setScissorTest($t=C)},this.setOpaqueSort=function(C){It=C},this.setTransparentSort=function(C){et=C},this.getClearColor=function(C){return C.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor(...arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,ct=!0){let Q=0;if(C){let T=!1;if(ot!==null){let B=ot.texture.format;T=p.has(B)}if(T){let B=ot.texture.type,Y=x.has(B),K=re.getClearColor(),xt=re.getClearAlpha(),Vt=K.r,ce=K.g,fe=K.b;Y?(b[0]=Vt,b[1]=ce,b[2]=fe,b[3]=xt,O.clearBufferuiv(O.COLOR,0,b)):(v[0]=Vt,v[1]=ce,v[2]=fe,v[3]=xt,O.clearBufferiv(O.COLOR,0,v))}else Q|=O.COLOR_BUFFER_BIT}V&&(Q|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(Q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&O.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),F=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Ce,!1),e.removeEventListener("webglcontextrestored",Re,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),re.dispose(),dt.dispose(),pt.dispose(),Z.dispose(),Tt.dispose(),ut.dispose(),kt.dispose(),bt.dispose(),j.dispose(),jt.dispose(),jt.removeEventListener("sessionstart",dn),jt.removeEventListener("sessionend",Xe),Oe.stop()};function Ce(C){C.preventDefault(),No("WebGLRenderer: Context Lost."),P=!0}function Re(){No("WebGLRenderer: Context Restored."),P=!1;let C=G.autoReset,V=zt.enabled,ct=zt.autoUpdate,Q=zt.needsUpdate,T=zt.type;te(),G.autoReset=C,zt.enabled=V,zt.autoUpdate=ct,zt.needsUpdate=Q,zt.type=T}function rt(C){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ht(C){let V=C.target;V.removeEventListener("dispose",Ht),Xt(V)}function Xt(C){Yt(C),Z.remove(C)}function Yt(C){let V=Z.get(C).programs;V!==void 0&&(V.forEach(function(ct){j.releaseProgram(ct)}),C.isShaderMaterial&&j.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,ct,Q,T,B){V===null&&(V=Ft);let Y=T.isMesh&&T.matrixWorld.determinantAffine()<0,K=un(C,V,ct,Q,T);A.setMaterial(Q,Y);let xt=ct.index,Vt=1;if(Q.wireframe===!0){if(xt=nt.getWireframeAttribute(ct),xt===void 0)return;Vt=2}let ce=ct.drawRange,fe=ct.attributes.position,Ct=ce.start*Vt,oe=(ce.start+ce.count)*Vt;B!==null&&(Ct=Math.max(Ct,B.start*Vt),oe=Math.min(oe,(B.start+B.count)*Vt)),xt!==null?(Ct=Math.max(Ct,0),oe=Math.min(oe,xt.count)):fe!=null&&(Ct=Math.max(Ct,0),oe=Math.min(oe,fe.count));let ie=oe-Ct;if(ie<0||ie===1/0)return;kt.setup(T,Q,K,ct,xt);let we,Be=Ot;if(xt!==null&&(we=_t.get(xt),Be=ht,Be.setIndex(we)),T.isMesh)Q.wireframe===!0?(A.setLineWidth(Q.wireframeLinewidth*Qt()),Be.setMode(O.LINES)):Be.setMode(O.TRIANGLES);else if(T.isLine){let fn=Q.linewidth;fn===void 0&&(fn=1),A.setLineWidth(fn*Qt()),T.isLineSegments?Be.setMode(O.LINES):T.isLineLoop?Be.setMode(O.LINE_LOOP):Be.setMode(O.LINE_STRIP)}else T.isPoints?Be.setMode(O.POINTS):T.isSprite&&Be.setMode(O.TRIANGLES);if(T.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Be.renderMultiDraw(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount);else{let fn=T._multiDrawStarts,Jt=T._multiDrawCounts,Dn=T._multiDrawCount,Le=xt?_t.get(xt).bytesPerElement:1,Kn=Z.get(Q).currentProgram.getUniforms();for(let _i=0;_i<Dn;_i++)Kn.setValue(O,"_gl_DrawID",_i),Be.render(fn[_i]/Le,Jt[_i])}else if(T.isInstancedMesh)Be.renderInstances(Ct,ie,T.count);else if(ct.isInstancedBufferGeometry){let fn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Jt=Math.min(ct.instanceCount,fn);Be.renderInstances(Ct,ie,Jt)}else Be.render(Ct,ie)};function ge(C,V,ct,Q){F!==null&&C.isNodeMaterial&&F.setObject(Q,C),mt===!0&&Mt.setState(C,ct,!1),C.transparent===!0&&C.side===In&&C.forceSinglePass===!1?(C.side=Fn,C.needsUpdate=!0,Qi(C,V,Q),C.side=Ri,C.needsUpdate=!0,Qi(C,V,Q),C.side=In):Qi(C,V,Q)}this.compile=function(C,V,ct=null){ct===null&&(ct=C),F!==null&&F.renderStart(C,V,ct),S=pt.get(ct),S.init(V),y.push(S),ct.traverseVisible(function(T){T.isLight&&T.layers.test(V.layers)&&(S.pushLight(T),T.castShadow&&S.pushShadow(T))}),C!==ct&&C.traverseVisible(function(T){T.isLight&&T.layers.test(V.layers)&&(S.pushLight(T),T.castShadow&&S.pushShadow(T))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),gt=this.localClippingEnabled,mt=Mt.init(this.clippingPlanes,gt),mt===!0&&Mt.setGlobalState(this.clippingPlanes,V),F!==null&&zt.render(S.state.shadowsArray,ct,V);let Q=new Set;return C.traverse(function(T){if(!(T.isMesh||T.isPoints||T.isLine||T.isSprite))return;let B=T.material;if(B)if(Array.isArray(B))for(let Y=0;Y<B.length;Y++){let K=B[Y];ge(K,ct,V,T),Q.add(K)}else ge(B,ct,V,T),Q.add(B)}),S=y.pop(),F!==null&&F.renderEnd(),Q},this.compileAsync=function(C,V,ct=null){let Q=this.compile(C,V,ct);return new Promise(T=>{function B(){if(Q.forEach(function(Y){let xt=Z.get(Y).currentProgram;(xt===void 0||xt.isReady())&&Q.delete(Y)}),Q.size===0){T(C);return}setTimeout(B,10)}ae.get("KHR_parallel_shader_compile")!==null?B():setTimeout(B,10)})};let Pe=null;function gn(C){Pe&&Pe(C)}function dn(){Oe.stop()}function Xe(){Oe.start()}let Oe=new rm;Oe.setAnimationLoop(gn),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(C){Pe=C,jt.setAnimationLoop(C),C===null?Oe.stop():Oe.start()},jt.addEventListener("sessionstart",dn),jt.addEventListener("sessionend",Xe),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(C,V);let ct=jt.enabled===!0&&jt.isPresenting===!0,Q=E!==null&&(ot===null||ct)&&E.begin(R,ot);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),jt.enabled===!0&&jt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(jt.cameraAutoUpdate===!0&&jt.updateCamera(V),V=jt.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,V,ot),S=pt.get(C,y.length),S.init(V),S.state.textureUnits=at.getTextureUnits(),y.push(S),Et.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),tt.setFromProjectionMatrix(Et,ui,V.reversedDepth),gt=this.localClippingEnabled,mt=Mt.init(this.clippingPlanes,gt),M=dt.get(C,g.length),M.init(),g.push(M),jt.enabled===!0&&jt.isPresenting===!0){let Y=R.xr.getDepthSensingMesh();Y!==null&&nn(Y,V,-1/0,R.sortObjects)}nn(C,V,0,R.sortObjects),M.finish(),F!==null&&F.updateLights(S.state.lightsArray),R.sortObjects===!0&&M.sort(It,et),ne=jt.enabled===!1||jt.isPresenting===!1||jt.hasDepthSensing()===!1,ne&&re.addToRenderList(M,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),mt===!0&&Mt.beginShadows();let T=S.state.shadowsArray;if(zt.render(T,C,V),mt===!0&&Mt.endShadows(),(Q&&E.hasRenderPass())===!1){let Y=M.opaque,K=M.transmissive;if(S.setupLights(),V.isArrayCamera){let xt=V.cameras;if(K.length>0)for(let Vt=0,ce=xt.length;Vt<ce;Vt++){let fe=xt[Vt];Fi(Y,K,C,fe)}ne&&re.render(C);for(let Vt=0,ce=xt.length;Vt<ce;Vt++){let fe=xt[Vt];Tn(M,C,fe,fe.viewport)}}else K.length>0&&Fi(Y,K,C,V),ne&&re.render(C),Tn(M,C,V)}ot!==null&&U===0&&(at.updateMultisampleRenderTarget(ot),at.updateRenderTargetMipmap(ot)),Q&&E.end(R),C.isScene===!0&&C.onAfterRender(R,C,V),kt.resetDefaultState(),$=-1,W=null,y.pop(),y.length>0?(S=y[y.length-1],at.setTextureUnits(S.state.textureUnits),mt===!0&&Mt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?M=g[g.length-1]:M=null,F!==null&&F.renderEnd()};function nn(C,V,ct,Q){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)ct=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLightProbeGrid)S.pushLightProbeGrid(C);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(tt)){Q&&Kt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Et);let Y=ut.update(C),K=C.material;K.visible&&M.push(C,Y,K,ct,Kt.z,null,V)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(tt))){let Y=ut.update(C),K=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Kt.copy(C.boundingSphere.center)):(Y.boundingSphere===null&&Y.computeBoundingSphere(),Kt.copy(Y.boundingSphere.center)),Kt.applyMatrix4(C.matrixWorld).applyMatrix4(Et)),Array.isArray(K)){let xt=Y.groups;for(let Vt=0,ce=xt.length;Vt<ce;Vt++){let fe=xt[Vt],Ct=K[fe.materialIndex];Ct&&Ct.visible&&M.push(C,Y,Ct,ct,Kt.z,fe,V)}}else K.visible&&M.push(C,Y,K,ct,Kt.z,null,V)}}let B=C.children;for(let Y=0,K=B.length;Y<K;Y++)nn(B[Y],V,ct,Q)}function Tn(C,V,ct,Q){let{opaque:T,transmissive:B,transparent:Y}=C;S.setupLightsView(ct),mt===!0&&Mt.setGlobalState(R.clippingPlanes,ct),Q&&A.viewport(q.copy(Q)),T.length>0&&Us(T,V,ct),B.length>0&&Us(B,V,ct),Y.length>0&&Us(Y,V,ct),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Fi(C,V,ct,Q){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Q.id]===void 0){let Ct=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Q.id]=new Ke(1,1,{generateMipmaps:!0,type:Ct?hn:Bn,minFilter:ws,samples:Math.max(4,L.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let B=S.state.transmissionRenderTarget[Q.id],Y=Q.viewport||q;B.setSize(Y.z*R.transmissionResolutionScale,Y.w*R.transmissionResolutionScale);let K=R.getRenderTarget(),xt=R.getActiveCubeFace(),Vt=R.getActiveMipmapLevel();R.setRenderTarget(B),R.getClearColor(Lt),Bt=R.getClearAlpha(),Bt<1&&R.setClearColor(16777215,.5),R.clear(),ne&&re.render(ct);let ce=R.toneMapping;R.toneMapping=pi;let fe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),S.setupLightsView(Q),mt===!0&&Mt.setGlobalState(R.clippingPlanes,Q),Us(C,ct,Q),at.updateMultisampleRenderTarget(B),at.updateRenderTargetMipmap(B),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let oe=0,ie=V.length;oe<ie;oe++){let we=V[oe],{object:Be,geometry:fn,material:Jt,group:Dn}=we;if(Jt.side===In&&Be.layers.test(Q.layers)){let Le=Jt.side;Jt.side=Fn,Jt.needsUpdate=!0,xn(Be,ct,Q,fn,Jt,Dn),Jt.side=Le,Jt.needsUpdate=!0,Ct=!0}}Ct===!0&&(at.updateMultisampleRenderTarget(B),at.updateRenderTargetMipmap(B))}R.setRenderTarget(K,xt,Vt),R.setClearColor(Lt,Bt),fe!==void 0&&(Q.viewport=fe),R.toneMapping=ce}function Us(C,V,ct){let Q=V.isScene===!0?V.overrideMaterial:null;for(let T=0,B=C.length;T<B;T++){let Y=C[T],{object:K,geometry:xt,group:Vt}=Y,ce=Y.material;ce.allowOverride===!0&&Q!==null&&(ce=Q),K.layers.test(ct.layers)&&xn(K,V,ct,xt,ce,Vt)}}function xn(C,V,ct,Q,T,B){F!==null&&T.isNodeMaterial&&F.setObject(C,T),C.onBeforeRender(R,V,ct,Q,T,B),C.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),T.onBeforeRender(R,V,ct,Q,C,B),T.transparent===!0&&T.side===In&&T.forceSinglePass===!1?(T.side=Fn,T.needsUpdate=!0,R.renderBufferDirect(ct,V,Q,T,C,B),T.side=Ri,T.needsUpdate=!0,R.renderBufferDirect(ct,V,Q,T,C,B),T.side=In):R.renderBufferDirect(ct,V,Q,T,C,B),C.onAfterRender(R,V,ct,Q,T,B)}function Qi(C,V,ct){V.isScene!==!0&&(V=Ft);let Q=Z.get(C),T=S.state.lights,B=S.state.shadowsArray,Y=T.state.version,K=j.getParameters(C,T.state,B,V,ct,S.state.lightProbeGridArray),xt=j.getProgramCacheKey(K),Vt=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;let ce=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=Tt.get(C.envMap||Q.environment,ce),Q.envMapRotation=Q.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Vt===void 0&&(C.addEventListener("dispose",Ht),Vt=new Map,Q.programs=Vt);let fe=Vt.get(xt);if(fe!==void 0){if(Q.currentProgram===fe&&Q.lightsStateVersion===Y)return ts(C,K),fe}else K.uniforms=j.getUniforms(C),F!==null&&C.isNodeMaterial&&F.build(C,ct,K),C.onBeforeCompile(K,R),fe=j.acquireProgram(K,xt),Vt.set(xt,fe),Q.uniforms=K.uniforms;let Ct=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ct.clippingPlanes=Mt.uniform),ts(C,K),Q.needsLights=kh(C),Q.lightsStateVersion=Y,Q.needsLights&&(Ct.ambientLightColor.value=T.state.ambient,Ct.lightProbe.value=T.state.probe,Ct.sunLights.value=T.state.sun,Ct.sunLightShadows.value=T.state.sunShadow,Ct.directionalLights.value=T.state.directional,Ct.directionalLightShadows.value=T.state.directionalShadow,Ct.spotLights.value=T.state.spot,Ct.spotLightShadows.value=T.state.spotShadow,Ct.rectAreaLights.value=T.state.rectArea,Ct.ltc_1.value=T.state.rectAreaLTC1,Ct.ltc_2.value=T.state.rectAreaLTC2,Ct.pointLights.value=T.state.point,Ct.pointLightShadows.value=T.state.pointShadow,Ct.hemisphereLights.value=T.state.hemi,Ct.sunShadowMatrix.value=T.state.sunShadowMatrix,Ct.sunShadowCascade.value=T.state.sunShadowCascade,Ct.directionalShadowMatrix.value=T.state.directionalShadowMatrix,Ct.spotLightMatrix.value=T.state.spotLightMatrix,Ct.spotLightMap.value=T.state.spotLightMap,Ct.pointShadowMatrix.value=T.state.pointShadowMatrix),Q.lightProbeGrid=S.state.lightProbeGridArray.length>0,Q.currentProgram=fe,Q.uniformsList=null,fe}function fr(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=to.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function ts(C,V){let ct=Z.get(C);ct.outputColorSpace=V.outputColorSpace,ct.batching=V.batching,ct.batchingColor=V.batchingColor,ct.instancing=V.instancing,ct.instancingColor=V.instancingColor,ct.instancingMorph=V.instancingMorph,ct.skinning=V.skinning,ct.morphTargets=V.morphTargets,ct.morphNormals=V.morphNormals,ct.morphColors=V.morphColors,ct.morphTargetsCount=V.morphTargetsCount,ct.numClippingPlanes=V.numClippingPlanes,ct.numIntersection=V.numClipIntersection,ct.vertexAlphas=V.vertexAlphas,ct.vertexTangents=V.vertexTangents,ct.toneMapping=V.toneMapping}function xo(C,V){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;_.setFromMatrixPosition(V.matrixWorld);for(let ct=0,Q=C.length;ct<Q;ct++){let T=C[ct];if(T.texture!==null&&T.boundingBox.containsPoint(_))return T}return null}function un(C,V,ct,Q,T){V.isScene!==!0&&(V=Ft),at.resetTextureUnits();let B=V.fog,Y=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,K=ot===null?R.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Te.workingColorSpace,xt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Vt=Tt.get(Q.envMap||Y,xt),ce=Q.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,fe=!!ct.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ct=!!ct.morphAttributes.position,oe=!!ct.morphAttributes.normal,ie=!!ct.morphAttributes.color,we=pi;Q.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(we=R.toneMapping);let Be=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,fn=Be!==void 0?Be.length:0,Jt=Z.get(Q),Dn=S.state.lights;if(mt===!0&&(gt===!0||C!==W)){let qe=C===W&&Q.id===$;Mt.setState(Q,C,qe)}let Le=!1;Q.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Dn.state.version||Jt.outputColorSpace!==K||T.isBatchedMesh&&Jt.batching===!1||!T.isBatchedMesh&&Jt.batching===!0||T.isBatchedMesh&&Jt.batchingColor===!0&&T._colorsTexture===null||T.isBatchedMesh&&Jt.batchingColor===!1&&T._colorsTexture!==null||T.isInstancedMesh&&Jt.instancing===!1||!T.isInstancedMesh&&Jt.instancing===!0||T.isSkinnedMesh&&Jt.skinning===!1||!T.isSkinnedMesh&&Jt.skinning===!0||T.isInstancedMesh&&Jt.instancingColor===!0&&T.instanceColor===null||T.isInstancedMesh&&Jt.instancingColor===!1&&T.instanceColor!==null||T.isInstancedMesh&&Jt.instancingMorph===!0&&T.morphTexture===null||T.isInstancedMesh&&Jt.instancingMorph===!1&&T.morphTexture!==null||Jt.envMap!==Vt||Q.fog===!0&&Jt.fog!==B||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==Mt.numPlanes||Jt.numIntersection!==Mt.numIntersection)||Jt.vertexAlphas!==ce||Jt.vertexTangents!==fe||Jt.morphTargets!==Ct||Jt.morphNormals!==oe||Jt.morphColors!==ie||Jt.toneMapping!==we||Jt.morphTargetsCount!==fn||!!Jt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Le=!0):(Le=!0,Jt.__version=Q.version);let Kn=Jt.currentProgram;Le===!0&&(Kn=Qi(Q,V,T),F&&Q.isNodeMaterial&&F.onUpdateProgram(Q,Kn,Jt));let _i=!1,es=!1,pr=!1,Ve=Kn.getUniforms(),sn=Jt.uniforms;if(A.useProgram(Kn.program)&&(_i=!0,es=!0,pr=!0),Q.id!==$&&($=Q.id,es=!0),Jt.needsLights){let qe=xo(S.state.lightProbeGridArray,T);Jt.lightProbeGrid!==qe&&(Jt.lightProbeGrid=qe,es=!0)}if(_i||W!==C){A.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ve.setValue(O,"projectionMatrix",C.projectionMatrix),Ve.setValue(O,"viewMatrix",C.matrixWorldInverse);let is=Ve.map.cameraPosition;is!==void 0&&is.setValue(O,Dt.setFromMatrixPosition(C.matrixWorld)),L.logarithmicDepthBuffer&&Ve.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ve.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),W!==C&&(W=C,es=!0,pr=!0)}if(Jt.needsLights&&(Dn.state.sunShadowMap.length>0&&Ve.setValue(O,"sunShadowMap",Dn.state.sunShadowMap,at),Dn.state.directionalShadowMap.length>0&&Ve.setValue(O,"directionalShadowMap",Dn.state.directionalShadowMap,at),Dn.state.spotShadowMap.length>0&&Ve.setValue(O,"spotShadowMap",Dn.state.spotShadowMap,at),Dn.state.pointShadowMap.length>0&&Ve.setValue(O,"pointShadowMap",Dn.state.pointShadowMap,at)),T.isSkinnedMesh){Ve.setOptional(O,T,"bindMatrix"),Ve.setOptional(O,T,"bindMatrixInverse");let qe=T.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Ve.setValue(O,"boneTexture",qe.boneTexture,at))}T.isBatchedMesh&&(Ve.setOptional(O,T,"batchingTexture"),Ve.setValue(O,"batchingTexture",T._matricesTexture,at),Ve.setOptional(O,T,"batchingIdTexture"),Ve.setValue(O,"batchingIdTexture",T._indirectTexture,at),Ve.setOptional(O,T,"batchingColorTexture"),T._colorsTexture!==null&&Ve.setValue(O,"batchingColorTexture",T._colorsTexture,at));let ns=ct.morphAttributes;if((ns.position!==void 0||ns.normal!==void 0||ns.color!==void 0)&&k.update(T,ct,Kn),(es||Jt.receiveShadow!==T.receiveShadow)&&(Jt.receiveShadow=T.receiveShadow,Ve.setValue(O,"receiveShadow",T.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(sn.envMapIntensity.value=V.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=d1()),es){if(Ve.setValue(O,"toneMappingExposure",R.toneMappingExposure),Jt.needsLights&&Bh(sn,pr),B&&Q.fog===!0&&Rt.refreshFogUniforms(sn,B),Rt.refreshMaterialUniforms(sn,Q,st,J,S.state.transmissionRenderTarget[C.id]),Jt.needsLights&&Jt.lightProbeGrid){let qe=Jt.lightProbeGrid;sn.probesSH.value=qe.texture,sn.probesMin.value.copy(qe.boundingBox.min),sn.probesMax.value.copy(qe.boundingBox.max),sn.probesResolution.value.copy(qe.resolution)}to.upload(O,fr(Jt),sn,at)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(to.upload(O,fr(Jt),sn,at),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ve.setValue(O,"center",T.center),Ve.setValue(O,"modelViewMatrix",T.modelViewMatrix),Ve.setValue(O,"normalMatrix",T.normalMatrix),Ve.setValue(O,"modelMatrix",T.matrixWorld),Q.uniformsGroups!==void 0){let qe=Q.uniformsGroups;for(let is=0,mr=qe.length;is<mr;is++){let af=qe[is];bt.update(af,Kn),bt.bind(af,Kn)}}return Kn}function Bh(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.sunLights.needsUpdate=V,C.sunLightShadows.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function kh(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(C,V,ct){let Q=Z.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Z.get(C.texture).__webglTexture=V,Z.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ct,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let ct=Z.get(C);ct.__webglFramebuffer=V,ct.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,ct=0){ot=C,z=V,U=ct;let Q=null,T=!1,B=!1;if(C){let K=Z.get(C);if(K.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(O.FRAMEBUFFER,K.__webglFramebuffer),q.copy(C.viewport),ft.copy(C.scissor),yt=C.scissorTest,A.viewport(q),A.scissor(ft),A.setScissorTest(yt),$=-1;return}else if(K.__webglFramebuffer===void 0)at.setupRenderTarget(C);else if(K.__hasExternalTextures)at.rebindTextures(C,Z.get(C.texture).__webglTexture,Z.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ce=C.depthTexture;if(K.__boundDepthTexture!==ce){if(ce!==null&&Z.has(ce)&&(C.width!==ce.image.width||C.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(C)}}let xt=C.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(B=!0);let Vt=Z.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Vt[V])?Q=Vt[V][ct]:Q=Vt[V],T=!0):C.samples>0&&at.useMultisampledRTT(C)===!1?Q=Z.get(C).__webglMultisampledFramebuffer:Array.isArray(Vt)?Q=Vt[ct]:Q=Vt,q.copy(C.viewport),ft.copy(C.scissor),yt=C.scissorTest}else q.copy(wt).multiplyScalar(st).floor(),ft.copy(X).multiplyScalar(st).floor(),yt=$t;if(ct!==0&&(Q=D),A.bindFramebuffer(O.FRAMEBUFFER,Q)&&A.drawBuffers(C,Q),A.viewport(q),A.scissor(ft),A.setScissorTest(yt),T){let K=Z.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+V,K.__webglTexture,ct)}else if(B){let K=V;for(let xt=0;xt<C.textures.length;xt++){let Vt=Z.get(C.textures[xt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+xt,Vt.__webglTexture,ct,K)}}else if(C!==null&&ct!==0){let K=Z.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,K.__webglTexture,ct)}$=-1};function yo(C){let V=Z.get(C);return(V.__readFormat!==C.format||V.__readType!==C.type)&&(V.__readFormat=C.format,V.__readType=C.type,V.__formatReadable=L.textureFormatReadable(C.format),V.__typeReadable=L.textureTypeReadable(C.type)),V}this.readRenderTargetPixels=function(C,V,ct,Q,T,B,Y,K=0){if(!(C&&C.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Z.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Y!==void 0&&(xt=xt[Y]),xt){A.bindFramebuffer(O.FRAMEBUFFER,xt);try{let Vt=C.textures[K],ce=Vt.format,fe=Vt.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+K);let Ct=yo(Vt);if(Ct.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Q&&ct>=0&&ct<=C.height-T&&O.readPixels(V,ct,Q,T,Pt.convert(ce),Pt.convert(fe),B)}finally{let Vt=ot!==null?Z.get(ot).__webglFramebuffer:null;A.bindFramebuffer(O.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(C,V,ct,Q,T,B,Y,K=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Z.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Y!==void 0&&(xt=xt[Y]),xt)if(V>=0&&V<=C.width-Q&&ct>=0&&ct<=C.height-T){A.bindFramebuffer(O.FRAMEBUFFER,xt);let Vt=C.textures[K],ce=Vt.format,fe=Vt.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+K);let Ct=yo(Vt);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.bufferData(O.PIXEL_PACK_BUFFER,B.byteLength,O.STREAM_READ),O.readPixels(V,ct,Q,T,Pt.convert(ce),Pt.convert(fe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let ie=ot!==null?Z.get(ot).__webglFramebuffer:null;A.bindFramebuffer(O.FRAMEBUFFER,ie);let we=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Cp(O,we,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,B),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(oe),O.deleteSync(we),B}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,ct=0){let Q=Math.pow(2,-ct),T=Math.floor(C.image.width*Q),B=Math.floor(C.image.height*Q),Y=V!==null?V.x:0,K=V!==null?V.y:0;at.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,ct,0,0,Y,K,T,B),A.unbindTexture()},this.copyTextureToTexture=function(C,V,ct=null,Q=null,T=0,B=0){let Y,K,xt,Vt,ce,fe,Ct,oe,ie,we=C.isCompressedTexture?C.mipmaps[B]:C.image;if(ct!==null)Y=ct.max.x-ct.min.x,K=ct.max.y-ct.min.y,xt=ct.isBox3?ct.max.z-ct.min.z:1,Vt=ct.min.x,ce=ct.min.y,fe=ct.isBox3?ct.min.z:0;else{let sn=Math.pow(2,-T);Y=Math.floor(we.width*sn),K=Math.floor(we.height*sn),C.isDataArrayTexture?xt=we.depth:C.isData3DTexture?xt=Math.floor(we.depth*sn):xt=1,Vt=0,ce=0,fe=0}Q!==null?(Ct=Q.x,oe=Q.y,ie=Q.z):(Ct=0,oe=0,ie=0);let Be=Pt.convert(V.format),fn=Pt.convert(V.type),Jt;V.isData3DTexture?(at.setTexture3D(V,0),Jt=O.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(at.setTexture2DArray(V,0),Jt=O.TEXTURE_2D_ARRAY):(at.setTexture2D(V,0),Jt=O.TEXTURE_2D),A.activeTexture(O.TEXTURE0),A.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,V.flipY),A.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),A.pixelStorei(O.UNPACK_ALIGNMENT,V.unpackAlignment);let Dn=A.getParameter(O.UNPACK_ROW_LENGTH),Le=A.getParameter(O.UNPACK_IMAGE_HEIGHT),Kn=A.getParameter(O.UNPACK_SKIP_PIXELS),_i=A.getParameter(O.UNPACK_SKIP_ROWS),es=A.getParameter(O.UNPACK_SKIP_IMAGES);A.pixelStorei(O.UNPACK_ROW_LENGTH,we.width),A.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we.height),A.pixelStorei(O.UNPACK_SKIP_PIXELS,Vt),A.pixelStorei(O.UNPACK_SKIP_ROWS,ce),A.pixelStorei(O.UNPACK_SKIP_IMAGES,fe);let pr=C.isDataArrayTexture||C.isData3DTexture,Ve=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let sn=Z.get(C),ns=Z.get(V),qe=Z.get(sn.__renderTarget),is=Z.get(ns.__renderTarget);A.bindFramebuffer(O.READ_FRAMEBUFFER,qe.__webglFramebuffer),A.bindFramebuffer(O.DRAW_FRAMEBUFFER,is.__webglFramebuffer);for(let mr=0;mr<xt;mr++)pr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Z.get(C).__webglTexture,T,fe+mr),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Z.get(V).__webglTexture,B,ie+mr)),O.blitFramebuffer(Vt,ce,Y,K,Ct,oe,Y,K,O.DEPTH_BUFFER_BIT,O.NEAREST);A.bindFramebuffer(O.READ_FRAMEBUFFER,null),A.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(T!==0||C.isRenderTargetTexture||Z.has(C)){let sn=Z.get(C),ns=Z.get(V);A.bindFramebuffer(O.READ_FRAMEBUFFER,N),A.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let qe=0;qe<xt;qe++)pr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,sn.__webglTexture,T,fe+qe):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,sn.__webglTexture,T),Ve?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ns.__webglTexture,B,ie+qe):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ns.__webglTexture,B),T!==0?O.blitFramebuffer(Vt,ce,Y,K,Ct,oe,Y,K,O.COLOR_BUFFER_BIT,O.NEAREST):Ve?O.copyTexSubImage3D(Jt,B,Ct,oe,ie+qe,Vt,ce,Y,K):O.copyTexSubImage2D(Jt,B,Ct,oe,Vt,ce,Y,K);A.bindFramebuffer(O.READ_FRAMEBUFFER,null),A.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ve?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Jt,B,Ct,oe,ie,Y,K,xt,Be,fn,we.data):V.isCompressedArrayTexture?O.compressedTexSubImage3D(Jt,B,Ct,oe,ie,Y,K,xt,Be,we.data):O.texSubImage3D(Jt,B,Ct,oe,ie,Y,K,xt,Be,fn,we):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,B,Ct,oe,Y,K,Be,fn,we.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,B,Ct,oe,we.width,we.height,Be,we.data):O.texSubImage2D(O.TEXTURE_2D,B,Ct,oe,Y,K,Be,fn,we);A.pixelStorei(O.UNPACK_ROW_LENGTH,Dn),A.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Le),A.pixelStorei(O.UNPACK_SKIP_PIXELS,Kn),A.pixelStorei(O.UNPACK_SKIP_ROWS,_i),A.pixelStorei(O.UNPACK_SKIP_IMAGES,es),B===0&&V.generateMipmaps&&O.generateMipmap(Jt),A.unbindTexture()},this.initRenderTarget=function(C){Z.get(C).__webglFramebuffer===void 0&&at.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?at.setTextureCube(C,0):C.isData3DTexture?at.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?at.setTexture2DArray(C,0):at.setTexture2D(C,0),A.unbindTexture()},this.resetState=function(){z=0,U=0,ot=null,A.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var io={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Zn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},u1=new ys(-1,1,1,-1,0,1),cu=class extends _e{constructor(){super(),this.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new se([0,2,0,0,2,0],2))}},f1=new cu,Es=class{constructor(t){this._mesh=new vt(f1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,u1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var jc=class extends Zn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof He?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=oi.clone(t.uniforms),this.material=new He({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Es(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Sa=class extends Zn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Qc=class extends Zn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var th=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new St);this._width=n.width,this._height=n.height,e=new Ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jc(io),this.copyPass.material.blending=ii,this.timer=new ra}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sa!==void 0&&(o instanceof Sa?n=!0:o instanceof Qc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new St);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var eh=class extends Zn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ut}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var um={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var so=class i extends Zn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new St(t.x,t.y):new St(256,256),this.clearColor=new Ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ke(r,o,{type:hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ke(r,o,{type:hn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Ke(r,o,{type:hn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=um;this.highPassUniforms=oi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new He({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new St(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=oi.clone(io.uniforms),this.blendMaterial=new He({uniforms:this.copyUniforms,vertexShader:io.vertexShader,fragmentShader:io.fragmentShader,premultipliedAlpha:!0,blending:Yn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ut,this._oldClearAlpha=1,this._basic=new Ne,this._fsQuad=new Es(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new St(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new He({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new St(.5,.5)},direction:{value:new St(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};so.BlurDirectionX=new St(1,0);so.BlurDirectionY=new St(0,1);var Ea={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ta=class extends Zn{constructor(){super(),this.isOutputPass=!0,this.uniforms=oi.clone(Ea.uniforms),this.material=new qr({name:Ea.name,uniforms:this.uniforms,vertexShader:Ea.vertexShader,fragmentShader:Ea.fragmentShader}),this._fsQuad=new Es(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Te.getTransfer(this._outputColorSpace)===Ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===aa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===la?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ca?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$i?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===da?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ha&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Aa=new I;function ai(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Aa.copy(t),Aa[n]=0,Aa.normalize();let c=.5*o/(o+a),h=1-Aa.angleTo(i)/l;return Math.sign(Aa[e])===1?h*c:a/(o+a)+c+c*(1-h)}var ro=class i extends ve{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new I,c=new I,h=new I(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,w=new I,p=.5/o;for(let x=0,b=0;x<u.length;x+=3,b+=2)switch(l.fromArray(u,x),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[x+0]=h.x*Math.sign(l.x)+c.x*r,u[x+1]=h.y*Math.sign(l.y)+c.y*r,u[x+2]=h.z*Math.sign(l.z)+c.z*r,d[x+0]=c.x,d[x+1]=c.y,d[x+2]=c.z,Math.floor(x/m)){case 0:w.set(1,0,0),f[b+0]=ai(w,c,"z","y",r,n),f[b+1]=1-ai(w,c,"y","z",r,e);break;case 1:w.set(-1,0,0),f[b+0]=1-ai(w,c,"z","y",r,n),f[b+1]=1-ai(w,c,"y","z",r,e);break;case 2:w.set(0,1,0),f[b+0]=1-ai(w,c,"x","z",r,t),f[b+1]=ai(w,c,"z","x",r,n);break;case 3:w.set(0,-1,0),f[b+0]=1-ai(w,c,"x","z",r,t),f[b+1]=1-ai(w,c,"z","x",r,n);break;case 4:w.set(0,0,1),f[b+0]=1-ai(w,c,"x","y",r,t),f[b+1]=1-ai(w,c,"y","x",r,e);break;case 5:w.set(0,0,-1),f[b+0]=ai(w,c,"x","y",r,t),f[b+1]=1-ai(w,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var fm=new Map;function it(i,{rough:t=.85,metal:e=0,emissive:n=null,emissiveIntensity:s=1,opacity:r=1}={}){let o=[i,t,e,n,s,r].join("|"),a=fm.get(o);return a||(a=new me({color:i,roughness:t,metalness:e}),n&&(a.emissive=new Ut(n),a.emissiveIntensity=s),r<1&&(a.transparent=!0,a.opacity=r),fm.set(o,a)),a}function Nt(i,t,e,n,{r:s=.02}={}){let r=Math.max(0,Math.min(s,Math.min(i,t,e)/2-.001)),o=r>.002?new ro(i,t,e,2,r):new ve(i,t,e);return o.translate(0,t/2,0),new vt(o,n)}function ue(i,t,e,n,s=28){let r=new Ge(i,t,e,s);return r.translate(0,e/2,0),new vt(r,n)}function lt(i,t=0,e=0,n=0){return i.position.set(t,e,n),i}function Yi(i){let t=i>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var pm=2.4;function ym(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new cn(e);return n.wrapS=n.wrapT=cs,n.colorSpace=Je,n.anisotropy=8,n}function vm(i,t){let e=new Ut(i),n={};return e.getHSL(n),e.setHSL(n.h,n.s,Math.min(1,Math.max(0,n.l+t))),`#${e.getHexString()}`}function mm(i){return ym(1024,(t,e)=>{let n=Yi(i.length*97+i.charCodeAt(3)),s=16,r=e/s;for(let o=0;o<s;o++){let a=-n()*e*.5;for(;a<e;){let l=e*(.35+n()*.35);t.fillStyle=vm(i,(n()-.5)*.09),t.fillRect(a,o*r,l,r),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,o*r,1.5,r),t.strokeStyle="rgba(0,0,0,0.05)";for(let c=0;c<3;c++){let h=o*r+n()*r;t.beginPath(),t.moveTo(a,h),t.lineTo(a+l,h+(n()-.5)*3),t.stroke()}a+=l}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,o*r,e,1.5)}})}function gm(i,t,e){return ym(512,(n,s)=>{let r=Yi(t*31+i.charCodeAt(2)),o=s/t;n.fillStyle=e,n.fillRect(0,0,s,s);for(let a=0;a<t;a++)for(let l=0;l<t;l++)n.fillStyle=vm(i,(r()-.5)*.05),n.fillRect(a*o+2,l*o+2,o-4,o-4)})}var xm={oak:()=>mm("#c7a47c"),walnut:()=>mm("#94705a"),tile:()=>gm("#d5dade",4,"#aab0b8"),stone:()=>gm("#a2a7ae",3,"#7c828b")},hu=new Map;function p1(i){let t=xm[i]?i:"oak";return hu.has(t)||hu.set(t,new me({map:xm[t](),roughness:t==="tile"||t==="stone"?.55:.75})),hu.get(t)}function _m(i,t){let e=new wn(i.w,i.d);e.rotateX(-Math.PI/2),e.translate(i.x+i.w/2,0,i.z+i.d/2);let n=e.attributes.position,s=e.attributes.uv;for(let o=0;o<n.count;o++)s.setXY(o,n.getX(o)/pm,n.getZ(o)/pm);let r=new vt(e,p1(t));return r.receiveShadow=!0,r}function Ie(i,t={}){return i.replace(/\{(\w+)\}/g,(e,n)=>t[n]??e)}var bm=["ceiling","pendant","spots","floor","table","strip"],nh=["north","south","east","west"],du=class extends Error{};var Z2={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homebridge:{name:"Homebridge",short:"Homebridge"},homekit:{name:"Apple Home",short:"Apple Home"},roborock:{name:"Roborock",short:"Roborock"},tv:{name:Ie("TVs"),short:Ie("TV")}};var m1=["classic","slim","full","spiral"],g1=["green","blue","frosted","white","silver","gold"],x1=["classic","silver","candy","rainbow","none"],y1=["star","snowflake","none"],v1=["swag","straight","curtain"],wm=["multi","warm","cool","blue","icy","red","green","purple"],Mm=["steady","twinkle","chase","fade"],_1={classic:.6,slim:.36,full:.78,spiral:.5},Zi=(i,t,e)=>t.includes(i)?i:e;function b1(i=new Date){let t=i.getMonth(),e=i.getDate();return t===10&&e>=15||t===11||t===0&&e<=20}function w1(i,t){if(i.tree&&typeof i.tree=="object"){let e=i.tree,n=Zi(e.style,m1,"classic"),s=Ts(e.height,.4,Math.max(.6,t-.1),Math.min(1.8,t-.3));return{kind:"tree",style:n,height:s,width:Ts(e.width,.25,3,Math.round(s*_1[n]*100)/100),color:Zi(e.color,g1,"green"),ornaments:Zi(e.ornaments,x1,n==="spiral"?"none":"classic"),topper:Zi(e.topper,y1,"star"),gifts:e.gifts!==!1,lights:Zi(e.lights,wm,"multi"),effect:Zi(e.effect,Mm,"twinkle")}}if(i.garland&&typeof i.garland=="object"){let e=i.garland;return{kind:"garland",style:Zi(e.style,v1,"swag"),length:Ts(i.length,.4,20,2.4),drop:Ts(e.drop,.2,Math.max(.3,t-.4),Math.min(1.1,t*.45)),lights:Zi(e.lights,wm,"warm"),effect:Zi(e.effect,Mm,"steady")}}return null}function Sm(i,t,[e,n]){let r=[{d:n-i.z,pos:[e,i.z],rot:0,n:[0,1]},{d:i.z+i.d-n,pos:[e,i.z+i.d],rot:180,n:[0,-1]},{d:e-i.x,pos:[i.x,n],rot:90,n:[1,0]},{d:i.x+i.w-e,pos:[i.x+i.w,n],rot:-90,n:[-1,0]}].reduce((f,m)=>m.d<f.d?m:f),o=r.n[0]?1:0,a=o?i.z:i.x,l=o?i.z+i.d:i.x+i.w,c=[...r.pos];c[o]=Math.min(l-.15,Math.max(a+.15,c[o]));let h=[c[0]-r.n[0]*.1,c[1]-r.n[1]*.1],u=t.some(f=>f!==i&&f.level===i.level&&h[0]>f.x&&h[0]<f.x+f.w&&h[1]>f.z&&h[1]<f.z+f.d),d=(u?.05:.1)+.002;return{pos:[c[0]+r.n[0]*d,c[1]+r.n[1]*d],rot:r.rot,interior:u,out:[-r.n[0],-r.n[1]]}}var Ra=.3;function M1(i){let t=Array.isArray(i?.levels)?i.levels.filter(e=>e&&typeof e.id=="string"&&e.id):[];return t.length?t:[{id:"main",name:Ie("Ground floor")}]}function je(i,t){if(!i)throw new du(t)}var Ts=(i,t,e,n)=>Number.isFinite(i)?Math.min(e,Math.max(t,i)):n,nr=i=>Array.isArray(i)&&i.length===2&&i.every(Number.isFinite);function Em(i){je(i&&typeof i=="object",Ie("Plan must be a JSON object")),je(Array.isArray(i.rooms)&&i.rooms.length>0,Ie('Plan needs at least one room in "rooms"'));let t=new Set,e=(g,y)=>{je(typeof g=="string"&&g,y),je(!t.has(g),Ie('Duplicate id "{id}"',{id:g})),t.add(g)},n=i.wallHeight??2.6,s=new Set,r=0,o=M1(i).map(g=>{je(!s.has(g.id),Ie('Duplicate floor id "{id}"',{id:g.id})),s.add(g.id);let y=Number.isFinite(g.wallHeight)&&g.wallHeight>0?g.wallHeight:n,E={id:g.id,name:g.name||g.id,wallHeight:y,elevation:r};return r+=y+Ra,E}),a=o[0].id,l=(g,y)=>g.level==null?a:(je(s.has(g.level),y(g.level)),g.level),c=i.rooms.map(g=>{e(g.id,Ie('A room is missing an "id"')),je(Array.isArray(g.rect)&&g.rect.length===4&&g.rect.every(Number.isFinite),Ie('Room "{id}" needs "rect": [x, z, width, depth]',{id:g.id}));let[y,E,R,P]=g.rect;je(R>0&&P>0,Ie('Room "{id}" has an empty rect',{id:g.id}));let F=l(g,D=>Ie('Room "{id}" is on unknown floor "{floor}"',{id:g.id,floor:D}));return{id:g.id,name:g.name||g.id,x:y,z:E,w:R,d:P,floor:g.floor||"oak",level:F}}),h=new Set(c.map(g=>g.id)),u=new Map(c.map(g=>[g.id,g.level])),d=(i.openings||[]).map((g,y)=>{je(nr(g.from)&&nr(g.to),Ie('Opening #{n} needs "from" and "to" points',{n:y+1})),je(g.from[0]===g.to[0]||g.from[1]===g.to[1],Ie("Opening #{n} must be axis-aligned",{n:y+1}));let E=l(g,R=>Ie('Opening #{n} is on unknown floor "{floor}"',{n:y+1,floor:R}));return{type:g.type||"door",from:g.from,to:g.to,sill:g.sill??.85,head:g.head??2.1,level:E}}),f=(i.lights||[]).filter(g=>g.seasonal!==!0||b1()).map(g=>{e(g.id,Ie('A light is missing an "id"')),je(h.has(g.room),Ie('Light "{id}" refers to unknown room "{room}"',{id:g.id,room:g.room})),je(bm.includes(g.type),Ie('Light "{id}" has unknown type "{type}" (use {types})',{id:g.id,type:g.type,types:bm.join(", ")})),je(nr(g.pos),Ie('Light "{id}" needs "pos": [x, z]',{id:g.id}));let y=c.find(F=>F.id===g.room),E=w1(g,o.find(F=>F.id===y.level).wallHeight),R=g.outlet===!0&&!E,P=R||E?.kind==="garland";return{...g,name:g.name||g.id,rot:g.rot||0,outlet:R,festive:E,capabilities:R?[]:g.capabilities||[],level:u.get(g.room),...P?{mount:Sm(y,c,g.pos)}:{}}}),m=(i.acs||[]).map(g=>(e(g.id,Ie('An AC is missing an "id"')),je(h.has(g.room),Ie('AC "{id}" refers to unknown room "{room}"',{id:g.id,room:g.room})),je(nr(g.pos),Ie('AC "{id}" needs "pos": [x, z]',{id:g.id})),je(nh.includes(g.wall),Ie('AC "{id}" needs "wall": one of {walls}',{id:g.id,walls:nh.join(", ")})),{...g,name:g.name||g.id,y:g.y??2.2,min:g.min??16,max:g.max??30,level:u.get(g.room)})),w=(i.cameras||[]).map(g=>{e(g.id,Ie('A camera is missing an "id"')),je(h.has(g.room),Ie('Camera "{id}" refers to unknown room "{room}"',{id:g.id,room:g.room})),je(nr(g.pos),Ie('Camera "{id}" needs "pos": [x, z]',{id:g.id})),je(nh.includes(g.wall),Ie('Camera "{id}" needs "wall": one of {walls}',{id:g.id,walls:nh.join(", ")}));let y=u.get(g.room),E=o.find(R=>R.id===y).wallHeight;return{...g,name:g.name||g.id,y:Math.min(g.y??E-.25,E-.08),aim:Ts(g.aim,-80,80,0),tilt:Ts(g.tilt,5,75,28),fov:Ts(g.fov,40,110,78),level:y}}),p=(i.vacuums||[]).map(g=>{e(g.id,Ie('A vacuum is missing an "id"')),je(h.has(g.room),Ie('Vacuum "{id}" refers to unknown room "{room}"',{id:g.id,room:g.room})),je(nr(g.pos),Ie('Vacuum "{id}" needs "pos": [x, z]',{id:g.id}));let y=c.find(E=>E.id===g.room);return{...g,name:g.name||g.id,level:y.level,mount:Sm(y,c,g.pos)}}),x=(i.tvs||[]).map(g=>(e(g.id,Ie('A TV is missing an "id"')),je(h.has(g.room),Ie('TV "{id}" refers to unknown room "{room}"',{id:g.id,room:g.room})),je(nr(g.pos),Ie('TV "{id}" needs "pos": [x, z]',{id:g.id})),{...g,name:g.name||g.id,rot:Number(g.rot)||0,width:Ts(g.width,.5,3,1.22),wall:g.wall===!0,level:u.get(g.room)})),b=(i.scenes||[]).map(g=>(je(typeof g.id=="string"&&g.id,Ie('A scene is missing an "id"')),{id:g.id,name:g.name||g.id,icon:g.icon||"sun",lights:g.lights||{},acs:g.acs||{},tvs:g.tvs||{},toggle:g.toggle===!0})),v=new Set(x.map(g=>g.id)),_=(i.furniture||[]).filter(g=>!(g.type==="tv"&&v.has(g.device))).map((g,y)=>{let E=l(g,P=>Ie('Furniture #{n} is on unknown floor "{floor}"',{n:y+1,floor:P})),R=o.find(P=>P.id===E).wallHeight;return g.type==="stairs"&&g.height==null?{...g,level:E,height:R+Ra}:{...g,level:E}}),M=g=>({minX:Math.min(...g.map(y=>y.x)),minZ:Math.min(...g.map(y=>y.z)),maxX:Math.max(...g.map(y=>y.x+y.w)),maxZ:Math.max(...g.map(y=>y.z+y.d))}),S=M(c);for(let g of o){let y=c.filter(E=>E.level===g.id);g.bounds=y.length?M(y):S}return{name:i.name||Ie("Home"),wallHeight:n,interiorWallHeight:i.interiorWallHeight??1.25,camera:{azimuth:i.camera?.azimuth??34,elevation:i.camera?.elevation??47},outdoorTemp:i.outdoorTemp??27,levels:o,rooms:c,openings:d,furniture:_,lights:f,acs:m,cameras:w,vacuums:p,tvs:x,scenes:b,bounds:S}}var Ca=.2,S1=.1,Tm=.14,uu=1e-4,Am=.15,Rm=.05,E1=.28,Ia=i=>Math.round(i*1e3);function T1(i){let t=new Map,e=(s,r)=>{let o=`${s}:${Ia(r)}`;return t.has(o)||t.set(o,{axis:s,c:r,edges:[],openings:[]}),t.get(o)};for(let s of i.rooms)e("x",s.z).edges.push({a:s.x,b:s.x+s.w,inside:1}),e("x",s.z+s.d).edges.push({a:s.x,b:s.x+s.w,inside:-1}),e("z",s.x).edges.push({a:s.z,b:s.z+s.d,inside:1}),e("z",s.x+s.w).edges.push({a:s.z,b:s.z+s.d,inside:-1});for(let s of i.openings){let r=s.from[1]===s.to[1],o=r?`x:${Ia(s.from[1])}`:`z:${Ia(s.from[0])}`,a=t.get(o);if(!a)continue;let l=r?[s.from[0],s.to[0]]:[s.from[1],s.to[1]];a.openings.push({...s,a:Math.min(...l),b:Math.max(...l)})}let n=[];for(let s of t.values()){let r=[...new Set([...s.edges,...s.openings].flatMap(a=>[Ia(a.a),Ia(a.b)]))].sort((a,l)=>a-l).map(a=>a/1e3),o=[];for(let a=0;a<r.length-1;a++){let l=(r[a]+r[a+1])/2,c=s.edges.filter(d=>d.a<l&&l<d.b);if(!c.length)continue;let h={axis:s.axis,c:s.c,a:r[a],b:r[a+1],kind:c.length>1?"interior":"exterior",inside:c[0].inside,opening:s.openings.find(d=>d.a<l&&l<d.b)||null},u=o[o.length-1];u&&Math.abs(u.b-h.a)<uu&&u.kind===h.kind&&u.inside===h.inside&&u.opening===h.opening?u.b=h.b:o.push(h)}o.forEach((a,l)=>{a.freeA=!(o[l-1]&&Math.abs(o[l-1].b-a.a)<uu),a.freeB=!(o[l+1]&&Math.abs(o[l+1].a-a.b)<uu)}),n.push(...o)}return n}function Cm(i,t=i.levels[0]){let e=new qt,n=[],s=t.wallHeight,r=Math.min(i.interiorWallHeight,s),o=i.rooms.filter(g=>g.level===t.id),a=i.openings.filter(g=>g.level===t.id),{minX:l,minZ:c,maxX:h,maxZ:u}=t.bounds;if(t.elevation===0){let g=Nt(h-l+.7,.3,u-c+.7,it("#141927",{rough:.9}),{r:.12});lt(g,(l+h)/2,-.305,(c+u)/2),g.receiveShadow=!0,e.add(g)}else{let g=it("#1d2232",{rough:.9});for(let y of o){let E=Nt(y.w+Ca,Ra-.01,y.d+Ca,g,{r:0});lt(E,y.x+y.w/2,-Ra,y.z+y.d/2),E.receiveShadow=!0,e.add(E)}}for(let g of o){let y=_m(g,g.floor);y.userData={kind:"room",id:g.id},n.push(y),e.add(y)}let d=it("#e7e3db",{rough:.95}),f=it("#262b3a",{rough:.8}),m=[d,d,f,d,d,d],w=new Ne({colorWrite:!1,depthWrite:!1}),p=new me({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),x=it("#2c3142",{rough:.6}),b=(g,y,E,R,P,F,D=m,N=e)=>{let H=E-y,z=g.axis==="x"?new ve(H,P-R,F):new ve(F,P-R,H),U=new vt(z,D),ot=(y+E)/2;return U.position.set(g.axis==="x"?ot:g.c,(R+P)/2,g.axis==="x"?g.c:ot),U.castShadow=U.receiveShadow=!0,N.add(U),U},v=new Map,_=(g,y)=>{let E=`${g},${y}`;if(!v.has(E)){let R={nx:g,nz:y,tall:new qt,curb:new qt,near:null,up:1,decor:[],snow:[]};e.add(R.tall,R.curb),v.set(E,R)}return v.get(E)};for(let g of T1({rooms:o,openings:a})){let y=g.kind==="exterior",E=y?Ca:S1,R=g.a-(g.freeA?Ca/2:0),P=g.b+(g.freeB?Ca/2:0),F=g.opening?.type,D=e,N=null;if(y&&(N=_(g.axis==="z"?-g.inside:0,g.axis==="x"?-g.inside:0),F!=="door"&&b(g,R,P,0,Tm,E,m,N.curb),D=N.tall),F==="door"||F==="open")continue;if(N){let z=(U,ot,$=0)=>g.axis==="x"?N.decor.push(U,ot,g.c+$):N.decor.push(g.c+$,ot,U);for(let U=R+.08;U<P-.04;U+=.16)z(U,s+.06);if(N.snow.push({axis:g.axis,c:g.c,a:R,b:P,y:s}),F==="window"){let{sill:U,head:ot}=g.opening,$=g.inside*(E/2+.02),W=Math.min(ot,s)-.05;for(let q=g.a+.06;q<g.b-.03;q+=.11)z(q,W,$),z(q,U+.05,$);for(let q=U+.16;q<W-.05;q+=.11)z(g.a+.06,q,$),z(g.b-.06,q,$)}}let H=y?s:r;if(F==="window"&&y){let{sill:z,head:U}=g.opening;b(g,R,P,0,z,E,m,D),b(g,R,P,Math.min(U,s),s,E,m,D);let ot=b(g,R,P,z,U,.03,p,D);ot.castShadow=!1;let $=.05,W=[[R,R+$,z,U],[P-$,P,z,U],[R,P,z,z+$],[R,P,U-$,U]];P-R>1.2&&W.push([(R+P)/2-$/2,(R+P)/2+$/2,z,U]);for(let[q,ft,yt,Lt]of W)b(g,q,ft,yt,Lt,.07,x,D);continue}F!=="window"&&(b(g,R,P,0,H,E,m,D),!y&&r<s&&(b(g,R,P,r,s,.04,w).receiveShadow=!1))}let M=Tm/s,S=g=>{let y=g.up===0;g.curb.visible=y,g.tall.visible=!y,g.tall.scale.y=M+(1-M)*g.up*g.up*(3-2*g.up)};return{group:e,floors:n,decor:[...v.values()].map(g=>({nx:g.nx,nz:g.nz,parent:g.tall,points:g.decor,snow:g.snow})),standing(g,y){let E=v.get(`${g},${y}`);return!E||E.up>.5},view(g,y){for(let E of v.values()){let R=E.nx*g+E.nz*y;E.near===null?(E.near=R>Am,E.up=E.near?0:1,S(E)):E.near=R>Am+(E.near?-Rm:Rm)}},update(g){let y=!1,E=!1;for(let R of v.values()){let P=R.near?0:1;if(R.up===P)continue;let F=g/E1;R.up=P>R.up?Math.min(P,R.up+F):Math.max(P,R.up-F),S(R),R.up===P?E=!0:y=!0}return y?"moving":E?"stopped":null}}}var ir="#a98459",Pa="#5a4334",As="#eceae5",Ln="#1b1c21",La="#9a9fa8",on=(...i)=>{let t=new qt;return t.add(...i.flat().filter(Boolean)),t};function ih(i,t=.75){return`#${new Ut(i).multiplyScalar(t).getHexString()}`}function Ji(i,t,e,n,s=.06,r=.022){let o=[];for(let a of[-1,1])for(let l of[-1,1])o.push(lt(ue(r,r*.8,e,n,10),a*(i/2-s),0,l*(t/2-s)));return o}function Im(i,t,e,n){let s=it(e,{rough:1}),r=it(ih(e,.82),{rough:1}),o=.2,a=i-o*2,l=[...Ji(i,t,.1,it(Ln,{rough:.5}),.08),lt(Nt(i,.2,t,r,{r:.05}),0,.1,0),lt(Nt(a,.52,.24,r,{r:.09}),0,.3,-t/2+.12)];for(let h of[-1,1])l.push(lt(Nt(o,.36,t,r,{r:.08}),h*(i/2-o/2),.3,0));let c=a/n;for(let h=0;h<n;h++){let u=-a/2+c*(h+.5);l.push(lt(Nt(c-.02,.17,t-.3,s,{r:.06}),u,.3,.1));let d=lt(Nt(c-.04,.36,.16,s,{r:.07}),u,.46,-t/2+.3);d.rotation.x=-.14,l.push(d)}return on(l)}function Pm(i=Ln){let t=it(i,{rough:.7}),e=lt(Nt(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,on(...Ji(.42,.42,.44,t,.04,.015),lt(Nt(.44,.05,.44,t,{r:.02}),0,.42,0),e)}function oo(i,t,e,n,s,r){let o=[];for(let a=1;a<s;a++)o.push(lt(Nt(.008,t,.006,r,{r:0}),-i/2+i/s*a,e,n));return o}var Lm={rug({size:i=[2,1.4],color:t="#3b4a66"}){let e=on(lt(Nt(i[0],.016,i[1],it(t,{rough:1}),{r:.006}),0,0,0),lt(Nt(i[0]-.24,.018,i[1]-.24,it(ih(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:i=2.2,color:t="#8b93a7"}){let e=Im(i,.95,t,i>2?3:2),n=lt(Nt(.36,.36,.12,it("#d9b98a",{rough:1}),{r:.05}),-i/2+.42,.46,-.1);return n.rotation.set(-.25,.3,.1),e.add(n),e},armchair({color:i="#c28a5a"}){return Im(.92,.88,i,1)},coffeeTable({width:i=1.1}){let t=it(ir,{rough:.6});return on(lt(Nt(i,.04,.58,t,{r:.015}),0,.36,0),lt(Nt(i-.16,.02,.44,it(Ln,{rough:.5}),{r:.008}),0,.14,0),...Ji(i,.58,.36,it(Ln,{rough:.5}),.07,.015),lt(Nt(.24,.035,.17,it("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),lt(ue(.05,.04,.09,it(As,{rough:.4})),-.3,.4,-.08))},tv({width:i=1.7}){let t=i*.84,e=t*.5625,n=new me({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return on(lt(Nt(i,.36,.4,it(Pa,{rough:.6}),{r:.015}),0,.1,0),...Ji(i,.4,.1,it(Ln),.08,.015),...oo(i,.3,.13,.2,3,it(Ln)),lt(Nt(t+.03,e+.03,.035,it(Ln,{rough:.4}),{r:.008}),0,.72,-.15),lt(Nt(t-.02,e-.02,.01,n,{r:0}),0,.745,-.129),lt(Nt(.5,.07,.09,it("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},sideboard({width:i=1.6}){return on(...Ji(i,.42,.16,it(Ln),.07,.015),lt(Nt(i,.6,.42,it(ir,{rough:.6}),{r:.015}),0,.16,0),...oo(i,.54,.19,.21,4,it(Pa)),lt(ue(.07,.05,.26,it("#3d6b8c",{rough:.35})),-i/2+.3,.76,0),lt(Nt(.3,.05,.2,it("#d8c9a8",{rough:.9}),{r:.006}),i/2-.35,.76,0))},diningSet({width:i=1.8,chairs:t=6}){let n=it("#b48d63",{rough:.55}),s=on(lt(Nt(i,.05,.95,n,{r:.02}),0,.71,0),...Ji(i,.95,.71,it(Ln,{rough:.5}),.1,.028),lt(ue(.16,.1,.07,it(As,{rough:.4})),0,.76,0)),r=Math.ceil(t/2);for(let o=0;o<t;o++){let a=o<r?1:-1,l=o<r?o:o-r,c=o<r?r:t-r,h=Pm("#2b2e37");h.position.set(-i/2+i/c*(l+.5),0,a*(.95/2+.12)),h.rotation.y=a>0?Math.PI:0,s.add(h)}return s},island({width:i=2,stools:t=3}){let e=on(lt(Nt(i-.12,.88,.62,it("#39424f",{rough:.7}),{r:.015}),0,0,-.04),lt(Nt(i,.05,.86,it("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let n=0;n<t;n++){let s=-i/2+i/t*(n+.5);e.add(on(lt(ue(.16,.16,.012,it(Ln,{rough:.4})),s,0,.62),lt(ue(.015,.015,.64,it(La,{rough:.3,metal:.8}),10),s,0,.62),lt(ue(.17,.15,.05,it("#c28a5a",{rough:.9})),s,.64,.62)))}return e},kitchen({width:i=3,upper:t=!0}){let e=it("#e4e1da",{rough:.6}),n=it("#b9b6ae"),s=Math.max(2,Math.round(i/.6)),r=on(lt(Nt(i,.86,.6,e,{r:.008}),0,0,0),...oo(i,.78,.06,.3,s,n),lt(Nt(i+.02,.04,.63,it("#33363d",{rough:.35}),{r:.008}),0,.86,.005),lt(Nt(.58,.012,.5,it("#0c0d10",{rough:.15}),{r:0}),-i/4,.9,0),lt(Nt(.5,.012,.38,it(La,{rough:.3,metal:.9}),{r:0}),i/4,.9,.02),lt(ue(.015,.015,.24,it(La,{rough:.25,metal:.9}),10),i/4,.9,-.22));return t&&r.add(lt(Nt(i,.72,.35,e,{r:.008}),0,1.48,-.125),...oo(i,.66,1.51,.05,s,n),lt(Nt(.7,.1,.42,it("#2f3239",{rough:.4,metal:.4}),{r:.008}),-i/4,1.42,-.09)),r},fridge(){let i=it("#c5c9d0",{rough:.35,metal:.5});return on(lt(Nt(.7,1.92,.68,i,{r:.025}),0,0,0),lt(Nt(.66,.008,.005,it("#7c8088"),{r:0}),0,1.25,.34),lt(Nt(.02,.5,.03,it("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),lt(Nt(.02,.4,.03,it("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:i=1.6,color:t="#7f8fb5"}){let n=it("#f1efea",{rough:1}),s=on(lt(Nt(i+.1,.26,2.1+.04,it(Pa,{rough:.7}),{r:.03}),0,.04,0),lt(Nt(i+.16,1.02,.1,it(ih(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),lt(Nt(i,.2,2.1-.06,n,{r:.07}),0,.28,.02),lt(Nt(i+.05,.13,2.1*.63,it(t,{rough:1}),{r:.06}),0,.4,2.1*.17),lt(Nt(i+.06,.05,.3,it(ih(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(let r of[-1,1]){let o=lt(Nt(i/2-.14,.13,.42,n,{r:.06}),r*i/4,.46,-.6900000000000001);o.rotation.x=-.18,s.add(o)}return s},nightstand(){return on(lt(Nt(.46,.44,.4,it(ir,{rough:.6}),{r:.015}),0,.06,0),...Ji(.46,.4,.06,it(Ln),.06,.014),lt(Nt(.4,.006,.005,it(Pa),{r:0}),0,.28,.2))},dresser({width:i=1.3}){let t=on(...Ji(i,.45,.1,it(Ln),.06,.015),lt(Nt(i,.74,.45,it(As,{rough:.6}),{r:.015}),0,.1,0),lt(ue(.09,.07,.18,it("#c9a15e",{rough:.4})),i/2-.3,.84,0));for(let e=1;e<3;e++)t.add(lt(Nt(i-.06,.006,.005,it("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:i=1.2}){let t=Yi(Math.round(i*1e3)),e=[it("#3f7d52",{rough:.9}),it("#4f9462",{rough:.9}),it("#35694a",{rough:.9})],n=on(lt(ue(.17,.12,.3,it("#d7d0c4",{rough:.8})),0,0,0),lt(ue(.15,.15,.02,it("#3a2c22",{rough:1})),0,.285,0),lt(ue(.015,.02,i*.55,it("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+i*5);for(let r=0;r<s;r++){let o=r/(s-1),a=.5+o*(i-.62),l=.28*Math.sin(Math.PI*(.25+o*.7)),c=t()*Math.PI*2,h=new vt(new jo(.13+t()*.1,1),e[r%3]);h.position.set(Math.cos(c)*l*t(),a,Math.sin(c)*l*t()),h.scale.y=.75+t()*.3,n.add(h)}return n},vanity({width:i=1}){let t=new me({color:"#b9c7dc",roughness:.12,metalness:.9});return on(lt(Nt(i,.62,.48,it(ir,{rough:.6}),{r:.012}),0,.2,0),...oo(i,.56,.23,.24,2,it(Pa)),lt(Nt(i+.03,.04,.5,it(As,{rough:.25}),{r:.012}),0,.82,0),lt(ue(.19,.15,.1,it(As,{rough:.2})),0,.86,.02),lt(ue(.012,.012,.2,it(La,{rough:.2,metal:.9}),10),0,.86,-.18),lt(Nt(i*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return on(lt(Nt(1.7,.56,.78,it(As,{rough:.25}),{r:.1}),0,0,0),lt(Nt(1.5,.02,.58,it("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),lt(ue(.014,.014,.2,it(La,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){let i=it(As,{rough:.25}),t=lt(ue(.19,.13,.4,i),0,0,.1);t.scale.z=1.25;let e=lt(ue(.2,.2,.03,i),0,.4,.1);return e.scale.z=1.25,on(lt(Nt(.38,.78,.17,i,{r:.03}),0,0,-.24),t,e)},desk({width:i=1.4}){let t=Pm("#2b2e37");return t.position.z=.5,t.rotation.y=Math.PI,on(lt(Nt(i,.04,.65,it(ir,{rough:.55}),{r:.012}),0,.72,0),...Ji(i,.65,.72,it(Ln),.06,.02),lt(Nt(.56,.34,.025,it(Ln,{rough:.3}),{r:.008}),0,.86,-.18),lt(Nt(.2,.1,.12,it(Ln),{r:.008}),0,.76,-.18),t)},wardrobe({width:i=1.6,height:t=2.1}){return on(lt(Nt(i,t,.6,it(As,{rough:.6}),{r:.015}),0,0,0),...oo(i,t-.08,.04,.3,Math.max(2,Math.round(i/.55)),it("#b9b6ae")))},bookshelf({width:i=1,height:t=1.8}){let e=Yi(Math.round(i*100+t*7)),n=it(ir,{rough:.6}),s=on(lt(Nt(i,t,.04,n,{r:0}),0,0,-.14));for(let a of[-1,1])s.add(lt(Nt(.03,t,.32,n,{r:0}),a*(i/2-.015),0,0));let r=Math.round(t/.38),o=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=r;a++){let l=(t-.03)*(a/r);if(s.add(lt(Nt(i,.03,.32,n,{r:0}),0,l,0)),a===r)break;let c=-i/2+.06;for(;c<i/2-.12;){let h=.03+e()*.04,u=.2+e()*.1;s.add(lt(Nt(h,u,.2,it(o[Math.floor(e()*o.length)],{rough:.9}),{r:0}),c+h/2,l+.03,0)),c+=h+.004,e()<.12&&(c+=.12)}}return s},stairs({width:i=1,depth:t=2.8,height:e=2.9}){let n=Math.max(3,Math.round(e/.18)),s=e/n,r=t/n,o=it("#d9d4cb",{rough:.9}),a=it(ir,{rough:.6}),l=new qt;for(let f=0;f<n;f++){let m=t/2-r*(f+.5);l.add(lt(Nt(i,s*f+s-.03,r,o,{r:0}),0,0,m)),l.add(lt(Nt(i+.02,.03,r+.02,a,{r:.008}),0,s*(f+1)-.03,m))}let c=it(Ln,{rough:.5}),h=Math.atan2(e,t),u=Math.hypot(e,t),d=lt(Nt(.04,.04,u,c,{r:.015}),i/2-.03,e/2+.9,0);d.rotation.x=h,l.add(d);for(let f of[.1,.5,.9])l.add(lt(Nt(.025,.9,.025,c,{r:0}),i/2-.03,e*f,t/2-t*f));return l}},eT=Object.keys(Lm);function Dm(i){let t=i.width;switch(i.type){case"rug":return i.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,i.depth||2.8];default:return[.6,.6]}}function fu(i){let t=new qt;for(let e of i){let n=Lm[e.type];if(!n||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}let s=n(e);s.position.set(e.pos[0],e.y||0,e.pos[1]),s.rotation.y=Ee.degToRad(e.rot||0);let r=s.userData.flat;s.traverse(o=>{o.isMesh&&(o.castShadow=!r,o.receiveShadow=!0)}),t.add(s)}return t}var Da=[[2200,new Ut("#ff9438")],[3e3,new Ut("#ffbd7a")],[4200,new Ut("#ffe2c2")],[6500,new Ut("#dfe9ff")]];function A1(i,t=new Ut){let e=Math.min(6500,Math.max(2200,i));for(let n=0;n<Da.length-1;n++){let[s,r]=Da[n],[o,a]=Da[n+1];if(e<=o)return t.copy(r).lerp(a,(e-s)/(o-s))}return t.copy(Da[Da.length-1][1])}function R1(i,t=new Ut){return i.color?t.set(i.color):A1(i.temp,t)}var Rs="#23262e";function sr(){return new me({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function pu(i,t){let e=new ia(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=i,e.userData.canShadow=!0,e}function sh(i,t,{shadow:e=!0,distance:n=0,x:s=0,z:r=0}={}){let o=new $n(16777215,0,n,2);return o.position.set(s,t,r),e&&(o.castShadow=!0,o.shadow.mapSize.set(512,512),o.shadow.camera.near=.08,o.shadow.camera.far=9,o.shadow.bias=-.003,o.shadow.normalBias=.03,o.shadow.radius=4),o.userData.max=i,o.userData.canShadow=o.castShadow,o}var C1={ceiling(i,t){let e=i.y??t-.14;return{parts:[lt(ue(.012,.012,t-e-.05,it(Rs),8),0,e+.05,0)],glow:[lt(ue(.27,.27,.055,sr(),40),0,e,0)],lights:[pu(i.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(i,t){let e=i.y??1.8,n=new vt(new ze(.17,32,20),sr());return n.position.set(0,e,0),{parts:[lt(ue(.006,.006,t-e-.15,it(Rs),6),0,e+.15,0),lt(ue(.04,.05,.05,it(Rs,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[n],lights:[pu(i.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(i,t){let e=i.y??t-.16,n=[-.32,0,.32].map(s=>lt(ue(.055,.045,.1,sr(),20),s,e-.06,0));return{parts:[lt(Nt(.95,.03,.05,it(Rs,{rough:.5}),{r:.01}),0,e+.05,0)],glow:n,lights:[pu(i.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(i){let t=ue(.14,.19,.3,sr(),32);return{parts:[lt(ue(.15,.16,.025,it(Rs,{rough:.4,metal:.5})),0,0,0),lt(ue(.011,.011,1.3,it(Rs,{rough:.4,metal:.5}),8),0,.02,0)],glow:[lt(t,0,1.28,0)],lights:[sh(i.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(i){let t=i.y??.5;return{parts:[lt(ue(.065,.075,.02,it(Rs,{rough:.4,metal:.5})),0,t,0),lt(ue(.01,.01,.18,it(Rs,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[lt(ue(.085,.125,.17,sr(),28),0,t+.18,0)],lights:[sh(i.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},outlet(i){let t=i.y??.13,e=it("#d8dbe2",{rough:.45}),n=ue(.062,.066,.06,it("#eceef2",{rough:.35}),32);n.rotation.x=Math.PI/2;let s=ue(.045,.045,.01,sr(),32);return s.rotation.x=Math.PI/2,{parts:[lt(Nt(.16,.16,.016,e,{r:.02}),0,t-.08,.008),lt(n,0,t,.046)],glow:[lt(s,0,t,.078)],lights:[sh(i.intensity??.08,t,{shadow:!1,distance:.9,z:.16})],hit:[.45,.45,.4,t]}},strip(i){let t=i.y??1,e=i.length??1,n=Math.max(1,Math.round(e/1)),s=[];for(let r=0;r<n;r++){let o=-e/2+e/n*(r+.5);s.push(sh((i.intensity??1.6)/n,t,{shadow:!1,distance:3.2,x:o,z:.05}))}return{parts:[],glow:[lt(Nt(e,.022,.022,sr(),{r:.008}),0,t-.011,0)],lights:s,hit:[e+.2,.4,.4,t]}}},Nm=new Ut,rh=class{constructor(t,e){this.cfg=t,this.id=t.id;let n=C1[t.outlet?"outlet":t.type](t,e),[s,r]=t.mount?.pos??t.pos;this.group=new qt,this.group.position.set(s,0,r),this.group.rotation.y=Ee.degToRad(t.mount?.rot??t.rot??0),this.model=new qt,this.pivotY=n.hit[3],this.model.position.y=this.pivotY;for(let h of[...n.parts,...n.glow])h.position.y-=this.pivotY,h.castShadow=!1,h.receiveShadow=!1,this.model.add(h);this.group.add(this.model),this.glow=n.glow.map(h=>h.material),this.lights=n.lights;for(let h of this.lights)this.group.add(h),h.target&&this.group.add(h.target);let[o,a,l,c]=n.hit;this.hit=new vt(new ve(o,a,l),new Ne),this.hit.position.y=c,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Ut("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:n=0}={}){let s=this.cfg.capabilities.includes("brightness");this.goal=t.on?s?t.brightness:1:0,this.cfg.outlet?this.goalColor.set("#62f0a2"):R1(t,this.goalColor),this.delay=n,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}update(t){if(this.delay>0)return this.delay-=t,!0;let e=1-Math.exp(-t*(this.goal>this.level?7:5)),n=this.goal-this.level,s=this.hoverGoal-this.hover,r=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(n)>.002||Math.abs(s)>.004||r>.004||this.pulse>.004?(this.level+=n*e,this.hover+=s*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){let t=Math.pow(this.level,1.5);for(let s of this.lights)s.intensity=s.userData.max*t,s.color.copy(this.color);let e=this.level>.001?.8+1.7*Math.pow(this.level,.7):0;for(let s of this.glow)s.emissive.copy(this.color),s.emissiveIntensity=e+this.hover*.5,this.level<.001&&s.emissive.copy(Nm.set("#5b6b93")),s.color.copy(Nm.set("#8d8f96")).lerp(this.color,Math.min(1,this.level*2));let n=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(n)}};var Um=new $e,oh=new I,ao=class extends sa{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new se(t,3)),this.setAttribute("uv",new se(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new _s(e,6,1);return this.setAttribute("instanceStart",new ti(n,3,0)),this.setAttribute("instanceEnd",new ti(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new _s(e,6,1);return this.setAttribute("instanceColorStart",new ti(n,3,0)),this.setAttribute("instanceColorEnd",new ti(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new ta(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $e);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Um.setFromBufferAttribute(e),this.boundingBox.union(Um))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)oh.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(oh)),oh.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(oh));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Wt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new St},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};On.line={uniforms:oi.merge([Wt.common,Wt.fog,Wt.line]),vertexShader:`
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
		`};var lo=class extends He{constructor(t){super({type:"LineMaterial",uniforms:oi.clone(On.line.uniforms),vertexShader:On.line.vertexShader,fragmentShader:On.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var mu=new De,Fm=new I,Om=new I,Mn=new De,Sn=new De,Ii=new De,gu=new I,xu=new Se,En=new oa,Bm=new I,ah=new $e,lh=new Cn,Pi=new De,Li,rr;function km(i,t,e){return Pi.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Pi.multiplyScalar(1/Pi.w),Pi.x=rr/e.width,Pi.y=rr/e.height,Pi.applyMatrix4(i.projectionMatrixInverse),Pi.multiplyScalar(1/Pi.w),Math.abs(Math.max(Pi.x,Pi.y))}function I1(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,l=o;a<l;a++){En.start.fromBufferAttribute(s,a),En.end.fromBufferAttribute(r,a),En.applyMatrix4(e);let c=new I,h=new I;Li.distanceSqToSegment(En.start,En.end,h,c),h.distanceTo(c)<rr*.5&&t.push({point:h,pointOnLine:c,distance:Li.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function P1(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),u=-t.near;Li.at(1,Ii),Ii.w=1,Ii.applyMatrix4(t.matrixWorldInverse),Ii.applyMatrix4(n),Ii.multiplyScalar(1/Ii.w),Ii.x*=r.x/2,Ii.y*=r.y/2,Ii.z=0,gu.copy(Ii),xu.multiplyMatrices(t.matrixWorldInverse,o);for(let d=0,f=h;d<f;d++){if(Mn.fromBufferAttribute(l,d),Sn.fromBufferAttribute(c,d),Mn.w=1,Sn.w=1,Mn.applyMatrix4(xu),Sn.applyMatrix4(xu),Mn.z>u&&Sn.z>u)continue;if(Mn.z>u){let v=Mn.z-Sn.z,_=(Mn.z-u)/v;Mn.lerp(Sn,_)}else if(Sn.z>u){let v=Sn.z-Mn.z,_=(Sn.z-u)/v;Sn.lerp(Mn,_)}Mn.applyMatrix4(n),Sn.applyMatrix4(n),Mn.multiplyScalar(1/Mn.w),Sn.multiplyScalar(1/Sn.w),Mn.x*=r.x/2,Mn.y*=r.y/2,Sn.x*=r.x/2,Sn.y*=r.y/2,En.start.copy(Mn),En.start.z=0,En.end.copy(Sn),En.end.z=0;let w=En.closestPointToPointParameter(gu,!0);En.at(w,Bm);let p=Ee.lerp(Mn.z,Sn.z,w),x=p>=-1&&p<=1,b=gu.distanceTo(Bm)<rr*.5;if(x&&b){En.start.fromBufferAttribute(l,d),En.end.fromBufferAttribute(c,d),En.start.applyMatrix4(o),En.end.applyMatrix4(o);let v=new I,_=new I;Li.distanceSqToSegment(En.start,En.end,_,v),e.push({point:_,pointOnLine:v,distance:Li.origin.distanceTo(_),object:i,face:null,faceIndex:d,uv:null,uv1:null})}}}var ch=class extends vt{constructor(t=new ao,e=new lo({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)Fm.fromBufferAttribute(e,o),Om.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Fm.distanceTo(Om);let r=new _s(s,2,1);return t.setAttribute("instanceDistanceStart",new ti(r,1,0)),t.setAttribute("instanceDistanceEnd",new ti(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Li=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;rr=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),lh.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=rr*.5;else{let u=Math.max(s.near,lh.distanceToPoint(Li.origin));c=km(s,u,l.resolution)}if(lh.radius+=c,Li.intersectsSphere(lh)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),ah.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=rr*.5;else{let u=Math.max(s.near,ah.distanceToPoint(Li.origin));h=km(s,u,l.resolution)}ah.expandByScalar(h),Li.intersectsBox(ah)!==!1&&(n?I1(this,e):P1(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(mu),this.material.uniforms.resolution.value.set(mu.z,mu.w))}};var yu={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},vu={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},L1={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},D1={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},hh=72,N1=2.5,U1=.02,dh=class{constructor(t){this.cfg=t,this.id=t.id,this.group=new qt,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=D1[t.wall];let e=new qt;e.position.z=.1+.105;let n=it("#f3f4f6",{rough:.35});this.led=new me({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=Nt(.8,.012,.075,it("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new qt,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),e.add(lt(Nt(.94,.29,.21,n,{r:.05}),0,-.145,0),lt(Nt(.82,.03,.09,it("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),lt(Nt(.9,.004,.006,it("#c9ccd2"),{r:0}),0,.02,.105),lt(Nt(.085,.022,.006,this.led,{r:.003}),.34,-.06,.105),this.flapPivot),e.traverse(r=>{r.isMesh&&(r.castShadow=!0,r.receiveShadow=!0)}),this.group.add(e),this.body=e,this.wash=new $n(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);let s=new ao;s.setPositions(new Float32Array(hh*6)),s.setColors(new Float32Array(hh*6)),this.flowPos=s.attributes.instanceStart.data,this.flowCol=s.attributes.instanceColorStart.data,this.flowPos.setUsage(Xc),this.flowCol.setUsage(Xc),this.flow=new ch(s,new lo({linewidth:2.4,vertexColors:!0,blending:Yn,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=U1-(t.y+this.flow.position.y),this.flow.visible=!1,this.group.add(this.flow),this.seeds=Array.from({length:hh},(r,o)=>({phase:o*.618034%1,u:o*.381966%1*2-1,speed:.8+o*.7548%1*.5,wobble:o*2.399%(Math.PI*2)})),this.hit=new vt(new ve(1.2,.6,.6),new Ne),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Ut(yu.cool),this.goalColor=this.color.clone(),this.speed=vu.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.goalColor.set(yu[t.mode]||yu.cool),this.speed=vu[t.fan]??vu.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;let e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:L1[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=Ee.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);let n=this.power>.004;return this.flow.visible=n,n&&this.writeFlow(),n||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){let t=this.flowPos,e=this.flowCol,n=Ee.degToRad(this.angle),s=Math.sin(n),r=Math.cos(n),{r:o,g:a,b:l}=this.color,c=(h,u,d,f)=>{let m=N1*u,w=.36+.5*u,p=Math.sin(this.clock*1.6+h.wobble+u*5)*.035*u,x=-s*m-.35*u*u,b=Math.max(0,this.floorY-x);d[f]=h.u*(w+b*.5)+p,d[f+1]=x+b,d[f+2]=r*m+b*.6};for(let h=0;h<hh;h++){let u=this.seeds[h],d=(u.phase+this.clock*this.speed*u.speed)%1,f=Math.max(0,d-.085);c(u,d,t.array,h*6),c(u,f,t.array,h*6+3);let m=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;e.array[h*6]=o*m,e.array[h*6+1]=a*m,e.array[h*6+2]=l*m,e.array[h*6+3]=o*m*.1,e.array[h*6+4]=a*m*.1,e.array[h*6+5]=l*m*.1}t.needsUpdate=!0,e.needsUpdate=!0}};var F1={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Ua=Ee.degToRad,Na={rec:new Ut("#ff4157"),live:new Ut("#4fa8ff"),off:new Ut("#000000")},zm=3.2,uh=class{constructor(t){this.cfg=t,this.id=t.id,this.group=new qt,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=F1[t.wall];let e=it("#eef0f3",{rough:.32}),n=it("#14161b",{rough:.5}),s=new qt;s.position.z=.1,s.add(lt(Nt(.09,.12,.016,e,{r:.006}),0,-.06,.008),lt(Nt(.03,.03,.1,e,{r:.008}),0,-.015,.06)),this.group.add(s),this.yaw=new qt,this.yaw.position.set(0,0,.1+.11),this.pitch=new qt,this.yaw.add(this.pitch);let r=Nt(.1,.085,.15,e,{r:.03});r.position.set(0,-.0425,0);let o=Nt(.11,.014,.07,e,{r:.006});o.position.set(0,.035,.045);let a=ue(.033,.033,.012,n,32);a.rotation.x=Math.PI/2,a.position.set(0,0,.075),this.glass=new me({color:"#0b1020",roughness:.08,metalness:.6,emissive:"#0d2a5c",emissiveIntensity:.4});let l=ue(.019,.019,.006,this.glass,28);l.rotation.x=Math.PI/2,l.position.set(0,0,.082),this.led=new me({color:"#202228",emissive:"#000000",roughness:.4});let c=new vt(new ze(.006,12,8),this.led);c.position.set(.034,.024,.076),this.pitch.add(r,o,a,l,c),this.yaw.add(lt(Nt(.034,.03,.034,e,{r:.01}),0,.02,-.06)),this.group.add(this.yaw),this.group.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),this.cone=O1(t.fov,16/9),this.cone.visible=!1,this.pitch.add(this.cone),this.hit=new vt(new ve(.42,.36,.5),new Ne),this.hit.position.set(0,-.04,.3),this.hit.visible=!1,this.hit.userData={kind:"camera",id:t.id},this.group.add(this.hit),this.aim={yaw:0,pitch:0},this.goal={yaw:0,pitch:0},this.ledColor=Na.off.clone(),this.ledGoal=Na.off.clone(),this.blink=0,this.hover=0,this.hoverGoal=0,this.coneLevel=0,this.coneGoal=0,this.recording=!1}anchor(t){return t.set(0,.08,.25).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1}={}){let n=this.cfg;this.goal.yaw=t.on?Ua(n.aim+(t.pan||0)):0,this.goal.pitch=t.on?Ua(n.tilt+(t.tiltBy||0)):Ua(82),this.recording=t.on&&t.record,this.ledGoal.copy(!t.on||!t.led||t.online===!1?Na.off:t.record?Na.rec:Na.live),e&&(this.aim.yaw=this.goal.yaw,this.aim.pitch=this.goal.pitch,this.ledColor.copy(this.ledGoal))}showCone(t){this.coneGoal=t?1:0}update(t){let e=1-Math.exp(-t*5);this.aim.yaw+=(this.goal.yaw-this.aim.yaw)*e,this.aim.pitch+=(this.goal.pitch-this.aim.pitch)*e,this.yaw.rotation.y=this.aim.yaw,this.pitch.rotation.x=this.aim.pitch,this.ledColor.lerp(this.ledGoal,1-Math.exp(-t*8)),this.blink+=t;let n=this.recording?.55+.45*Math.sin(this.blink*3.2):1;return this.led.emissive.copy(this.ledColor),this.led.emissiveIntensity=3*n,this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.yaw.scale.setScalar(1+this.hover*.12),this.coneLevel+=(this.coneGoal-this.coneLevel)*(1-Math.exp(-t*6)),this.cone.visible=this.coneLevel>.01,this.cone.visible&&(this.cone.userData.fill.opacity=.09*this.coneLevel,this.cone.userData.edges.opacity=.5*this.coneLevel),Math.abs(this.goal.yaw-this.aim.yaw)+Math.abs(this.goal.pitch-this.aim.pitch)>.001||Math.abs(this.hoverGoal-this.hover)>.004||Math.abs(this.coneGoal-this.coneLevel)>.004||this.recording&&this.coneLevel>.5}lens(t){this.group.updateWorldMatrix(!0,!0),t.position.set(0,0,.09).applyMatrix4(this.pitch.matrixWorld);let e=new I(0,0,1).applyMatrix4(this.pitch.matrixWorld);return t.up.set(0,1,0),t.lookAt(e),t}};function O1(i,t){let e=Math.tan(Ua(i/2))*zm,n=e/t,s=[0,0,.08],r=[[-e,n],[e,n],[e,-n],[-e,-n]].map(([f,m])=>[f,m,zm]),o=[];for(let f=0;f<4;f++)o.push(...s,...r[f],...r[(f+1)%4]);let a=new _e;a.setAttribute("position",new se(o,3));let l=new Ne({color:"#7cc4ff",transparent:!0,opacity:0,depthWrite:!1,side:In,toneMapped:!1}),c=[];for(let f=0;f<4;f++)c.push(...s,...r[f],...r[f],...r[(f+1)%4]);let h=new _e;h.setAttribute("position",new se(c,3));let u=new ei({color:"#9fd4ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),d=new qt;return d.add(new vt(a,l),new fi(h,u)),d.userData={fill:l,edges:u},d.traverse(f=>{f.castShadow=!1,f.receiveShadow=!1,f.raycast=()=>{}}),d}var Hm=(i,t)=>Ee.radToDeg(2*Math.atan(Math.tan(Ua(i/2))/t));var fh={multi:["#ff3045","#ffb21f","#2fd85c","#2f7bff","#ff4fd2"],warm:["#ffb056","#ffc078","#ffa645"],cool:["#eef3ff","#dfe8ff"],blue:["#2f6dff","#4f86ff"],icy:["#eaf4ff","#5aa8ff"],red:["#ff2b3a","#ff4250"],green:["#22df5e","#3ce872"],purple:["#9d4dff","#b56bff"]};function Vm(i,t){let e=t.map(n=>i.rooms.find(s=>s.id===n)).filter(Boolean).reduce((n,s)=>n+s.w*s.d,0);return Math.max(20,e*4.2)}var or=Math.PI*2,Fa=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,B1=i=>[...String(i)].reduce((t,e)=>Math.imul(t^e.charCodeAt(0),16777619),2166136261),k1={green:{base:"#1d5a34",tip:"#2f7f47",rough:.85,metal:0},blue:{base:"#2e5a63",tip:"#6f9ea2",rough:.8,metal:0},frosted:{base:"#25603b",tip:"#eef4f6",rough:.9,metal:0},white:{base:"#c9d3da",tip:"#f4f7fa",rough:.75,metal:0},silver:{base:"#8c97a3",tip:"#d6dde4",rough:.35,metal:.55},gold:{base:"#8a6a2a",tip:"#e0bd62",rough:.35,metal:.55}},z1={classic:["#c8102e","#d9a520","#b0101f"],silver:["#c6ccd4","#3466d6","#eef1f5"],candy:["#e0202f","#f5f5f5"],rainbow:["#e53935","#fdd835","#43a047","#1e88e5","#8e24aa"],none:[]},H1={classic:{tiers:5,flare:1.06,droop:.05},slim:{tiers:7,flare:1.02,droop:.035},full:{tiers:4,flare:1.14,droop:.07}},V1=new ze(1,10,8),Gm=new Ut("#3a3f4c"),ph=new Ut;function G1(i,t,e,n,s,r){switch(i){case"twinkle":{let o=.5+.5*Math.sin(n*(1.3+s*2.2)+s*40);return .28+.72*o*o*o}case"chase":return .18+.82*(.5+.5*Math.cos(or*(t/Math.max(1,e)*6-n*.55)))**4;case"fade":return .18+.82*(.5+.5*Math.sin(n*1.25-r*2.1));default:return 1}}var mh=class{constructor(t){this.cfg=t,this.id=t.id,this.rand=Yi(B1(t.id)),this.group=new qt,this.model=new qt,this.group.add(this.model),this.lights=[],this.glows=[],this.level=0,this.goal=0,this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.time=this.rand()*100,this.palette=t.festive.lights,this.effect=t.festive.effect,this.brightness=1}bulbs(t,e){let n=t.length/3,s=new hs(V1,new Ne({color:"#ffffff"}),n),r=new Se;for(let o=0;o<n;o++)r.makeScale(e,e,e).setPosition(t[o*3],t[o*3+1],t[o*3+2]),s.setMatrixAt(o,r),s.setColorAt(o,Gm);s.frustumCulled=!1,s.castShadow=s.receiveShadow=!1,this.bulbMesh=s,this.phases=Float32Array.from({length:n},()=>this.rand()),this.model.add(s),this.paint()}hitBox(t,e,n,s){this.pivotY=s,this.hit=new vt(new ve(t,e,n),new Ne),this.hit.position.y=s,this.hit.visible=!1,this.hit.userData={kind:"light",id:this.cfg.id},this.group.add(this.hit)}room(t,e,n,s,r){let o=new $n(16777215,0,e,2);o.position.set(n,s,r),o.userData.max=t,o.userData.canShadow=!1,this.lights.push(o),this.group.add(o)}anchor(t){return t.set(0,(this.pivotY??1)+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:n=0}={}){let s=this.cfg.capabilities.includes("brightness");this.goal=t.on?1:0,this.brightness=s?t.brightness:1;let r=fh[t.palette]?t.palette:this.cfg.festive.lights,o=t.effect||this.cfg.festive.effect,a=r!==this.palette||o!==this.effect;this.palette=r,this.effect=o,this.delay=n,e?(this.level=this.goal,this.write()):a&&this.paint()}bump(){this.pulse=1}get animating(){return this.level>.01&&this.effect!=="steady"&&!Fa()}update(t){if(this.time+=t,this.delay>0)return this.delay-=t,!0;let e=this.goal-this.level,n=this.hoverGoal-this.hover;return Math.abs(e)>.002||Math.abs(n)>.004||this.pulse>.004?(this.level+=e*(1-Math.exp(-t*(this.goal>this.level?6:4.5))),this.hover+=n*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.write(),!0):(this.animating&&this.paint(),!1)}write(){this.paint();let t=1+this.hover*.05+Math.sin(this.pulse*Math.PI)*.06;this.model.scale.setScalar(t)}paint(){let t=this.bulbMesh;if(!t)return;let e=fh[this.palette]||fh.warm,n=t.count,s=Math.pow(this.level,1.3)*(.35+.65*this.brightness),r=Fa()?"steady":this.effect,o=0;for(let c=0;c<n;c++){let h=c%e.length;ph.set(e[h]);let u=s>.001?G1(r,c,n,this.time,this.phases[c],h):0;o+=u;let d=s*u*3.2;t.setColorAt(c,ph.multiplyScalar(d+.16).add(Gm.clone().multiplyScalar(.55*(1-Math.min(1,d)))))}t.instanceColor.needsUpdate=!0;let a=e.reduce((c,h)=>c.add(ph.set(h)),new Ut(0,0,0)).multiplyScalar(1/e.length),l=n?.55+.45*(o/n):1;for(let c of this.lights)c.color.copy(a),c.intensity=c.userData.max*s*l;for(let c of this.glows)c.emissiveIntensity=.15+2.4*s}};function wu(i,t,e,n,s,r){let a=new Ge(t,i,e,36,2,!0),l=a.attributes.position,c=[],h=new Ut(s.base),u=new Ut(s.tip),d=new Ut;for(let f=0;f<l.count;f++){let m=l.getX(f),w=l.getY(f),p=l.getZ(f),x=Math.atan2(p,m),b=w<-e/2+1e-4,v=Math.abs(w)<1e-4,_=Math.hypot(m,p),M=w;if(b){let g=Math.round((x+Math.PI)/or*18*2)%2;_*=g?1+r()*.06:.8,M=w-(g?n*(.7+r()*.6):-n*.4)}else v&&(_*=1.04+r()*.05);l.setXYZ(f,Math.cos(x)*_,M,Math.sin(x)*_);let S=b?1:v?.45:.1;d.copy(h).lerp(u,S*(.75+r()*.25)),c.push(d.r,d.g,d.b)}return a.setAttribute("color",new se(c,3)),a.computeVertexNormals(),a}function W1(i){let t=new ni;for(let n=0;n<10;n++){let s=Math.PI/2+n*Math.PI/5,r=n%2?i*.45:i;n?t.lineTo(Math.cos(s)*r,Math.sin(s)*r):t.moveTo(Math.cos(s)*r,Math.sin(s)*r)}let e=new Xi(t,{depth:i*.22,bevelEnabled:!0,bevelSize:i*.06,bevelThickness:i*.06,bevelSegments:1});return e.translate(0,0,-i*.11),e}var _u=class extends mh{constructor(t){super(t);let e=t.festive,n=e.height,s=e.width/2,r=this.rand;this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=Ee.degToRad(t.rot||0);let o=e.style==="spiral"?0:Math.max(.08,n*.1),a=o*.75,l=n*(e.topper==="none"?.99:.93),c=l-a,h=[],u=d=>s*Math.max(0,1-(d-a)/c);if(e.style==="spiral"){let d=it("#1d2a22",{rough:.5,metal:.4});this.model.add(lt(ue(.012,.016,l,d,8),0,0,0)),this.model.add(lt(ue(s*.35,s*.4,.025,it("#22262e",{rough:.5,metal:.5})),0,0,0));let f=Math.round(n*3.2)+3,m=[];for(let p=0;p<=240;p++){let x=p/240,b=x*f*or,v=s*(1-x)+.01;m.push(new I(Math.cos(b)*v,.04+x*(l-.04),Math.sin(b)*v))}this.model.add(new vt(new Ys(new ps(m),360,.006,5),d));let w=Math.round(Math.min(220,Math.max(60,n*95)));for(let p=0;p<w;p++){let x=(p+.5)/w,b=x*f*or,v=s*(1-x)+.018;h.push(Math.cos(b)*v,.04+x*(l-.04),Math.sin(b)*v)}u=()=>0}else{let d=H1[e.style],f=k1[e.color],m=new me({vertexColors:!0,flatShading:!0,roughness:f.rough,metalness:f.metal,side:In});this.model.add(lt(ue(.03+s*.05,.04+s*.06,o+.05,it("#5a3a22",{rough:.9}),10),0,0,0));let w=[],p=c/d.tiers*1.7;for(let S=0;S<d.tiers;S++){let g=a+(c-p*.55)*(S/Math.max(1,d.tiers-1))*(S===d.tiers-1?1:.98),y=Math.min(l,g+p),E=u(g)*d.flare,R=Math.max(.012,u(y)*.35);w.push({yb:g,yt:y,rb:E,rt:R});let P=new vt(wu(E,R,y-g,d.droop*n*.35,f,r),m);P.position.y=(g+y)/2,P.rotation.y=r()*or,P.castShadow=!0,P.receiveShadow=!0,this.model.add(P)}u=S=>w.reduce((g,y)=>S<y.yb||S>y.yt?g:Math.max(g,y.rb+(y.rt-y.rb)*((S-y.yb)/(y.yt-y.yb))),0);let x=Math.round(n*2.6)+3,b=Math.round(Math.min(200,Math.max(45,n*70)));for(let S=0;S<b;S++){let g=(S+.5)/b,y=a+.03+g*(c*.94),E=g*x*or+(r()-.5)*.35,R=u(y)*(.86+r()*.12)+.01;h.push(Math.cos(E)*R,y,Math.sin(E)*R)}let v=z1[e.ornaments];if(v.length){let S=Math.round(Math.min(70,Math.max(10,n*17))),g=new hs(new ze(1,14,10),new me({roughness:.22,metalness:.65}),S),y=new Se;for(let E=0;E<S;E++){let R=w[Math.floor(r()*w.length*.999)],P=R.yb+(R.yt-R.yb)*(.04+r()*.32),F=r()*or,D=u(P)*.93,N=(.022+r()*.016)*Math.min(1.4,Math.max(.8,n/1.8));y.makeScale(N,N,N).setPosition(Math.cos(F)*D,P-N,Math.sin(F)*D),g.setMatrixAt(E,y),g.setColorAt(E,ph.set(v[E%v.length]))}g.castShadow=!0,this.model.add(g)}let _=new vt(new Xs(s*.62+.1,32),it("#7d1820",{rough:.95}));_.rotation.x=-Math.PI/2,_.position.y=.006;let M=new vt(new $s(s*.62+.08,s*.62+.13,40),it("#eef0f2",{rough:.95}));M.rotation.x=-Math.PI/2,M.position.y=.008,_.receiveShadow=M.receiveShadow=!0,this.model.add(_,M)}if(e.gifts&&this.model.add(X1(s,n,r)),e.topper!=="none"){let d=.06+n*.025,f=e.topper==="star",m=new me({color:f?"#e8b93c":"#e9f3ff",roughness:.3,metalness:f?.6:.2,emissive:f?"#ffb92e":"#9fd0ff",emissiveIntensity:.15});this.glows.push(m);let w=new qt;if(f)w.add(new vt(W1(d),m));else for(let p=0;p<3;p++){let x=new vt(new ve(d*2,d*.16,d*.08),m);x.rotation.z=p*Math.PI/3,w.add(x);for(let b of[-1,1])for(let v of[-1,1]){let _=new vt(new ve(d*.5,d*.1,d*.06),m),M=p*Math.PI/3,S=b*d*.62;_.position.set(Math.cos(M)*S,Math.sin(M)*S,0),_.rotation.z=M+v*Math.PI/4,w.add(_)}}w.position.y=l+d*.95,this.model.add(w)}this.bulbs(h,e.style==="spiral"?.015:.017+n*.002),this.room(2.6,3.6,0,n*.5,.25+s*.4),this.hitBox(Math.max(.5,e.width),n+.1,Math.max(.5,e.width),n/2)}};function X1(i,t,e){let n=new qt,s=[["#b3202c","#e8c05a"],["#1f6b45","#d32f3a"],["#2e4fa8","#e6e9ee"],["#e8e1d0","#b3202c"],["#6c2a8a","#e8c05a"]],r=3+Math.floor(e()*3);for(let o=0;o<r;o++){let[a,l]=s[(o+Math.floor(e()*5))%s.length],c=.14+e()*.14,h=.1+e()*.12,u=.14+e()*.12,d=new qt,f=it(a,{rough:.6}),m=it(l,{rough:.35,metal:.2});d.add(Nt(c,h,u,f,{r:.008})),d.add(Nt(c+.004,h+.004,.025,m,{r:0}),Nt(.025,h+.004,u+.004,m,{r:0}));let w=new vt(new Xn(.022,.008,6,12),m);w.position.y=h+.01,w.rotation.y=e()*Math.PI,d.add(w);let p=Math.PI/2+(o-(r-1)/2)*.85+(e()-.5)*.3,x=i*.75+.08+e()*.08;d.position.set(Math.cos(p)*x,.008,Math.sin(p)*x),d.rotation.y=e()*Math.PI,d.traverse(b=>{b.isMesh&&(b.castShadow=!0,b.receiveShadow=!0)}),n.add(d)}return t<.9&&n.scale.setScalar(.7),n}var bu=class extends mh{constructor(t,e){super(t);let n=t.festive,s=n.length,[r,o]=t.mount?.pos??t.pos;this.group.position.set(r,0,o),this.group.rotation.y=Ee.degToRad(t.mount?.rot??t.rot??0);let a=t.y??e-.12,l=.03,c=[],h=[];if(n.style==="curtain"){let m=Math.max(3,Math.round(s/.14));for(let w=0;w<m;w++){let p=-s/2+s*(w+.5)/m,x=n.drop*(.72+.28*(w*7%5)/4);h.push(p,a,l,p,a-x,l);for(let b=a-.06;b>a-x;b-=.1)c.push(p+(this.rand()-.5)*.01,b,l+.005)}h.push(-s/2,a,l,s/2,a,l),this.hitBox(s+.2,n.drop+.15,.3,a-n.drop/2)}else{let m=Math.max(1,Math.round(s/.7)),w=n.style==="swag"?Math.min(.22,s/m*.28):.015,p=v=>{let _=v*m%1;return a-w*4*_*(1-_)},x=n.style==="swag"?.075:.085,b=Math.max(6,Math.round(s*(n.style==="swag"?1.15:1)/x));for(let v=0;v<=80;v++){let _=v/80;h.push(-s/2+s*_,p(_),l),v&&v<80&&h.push(-s/2+s*_,p(_),l)}for(let v=0;v<b;v++){let _=(v+.5)/b;c.push(-s/2+s*_,p(_)-.02,l+.008)}this.hitBox(s+.2,.45,.3,a-.15)}let u=new fi(new _e().setAttribute("position",new se(h,3)),new ei({color:"#1e3324"}));this.model.add(u),this.bulbs(c,.016);let d=n.style==="curtain"?a-n.drop/2:a-.25,f=Math.max(1,Math.round(s/2.4));for(let m=0;m<f;m++)this.room(1.4/Math.sqrt(f),2.4,-s/2+s*(m+.5)/f,d,.3)}};function Wm(i,t){return i.festive.kind==="tree"?new _u(i):new bu(i,t)}function gh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new _e,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Xm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let w=0;w<o[h].length;++w)f.push(o[h][w][d]);let m=Xm(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Xm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Fe(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let w=h.getComponent(d,m);a.setComponent(d+u,m,w)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ar=Math.PI*2,Mu=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)},q1=i=>{let t=Math.min(1,Math.max(0,i))-1;return 1+t*t*(2.6*t+1.6)},Oa=null;function yh(){if(Oa)return Oa;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Oa=new cn(i),Oa.colorSpace=Je,Oa}var xh=new St;function Jm(i,t){return i.getDrawingBufferSize(xh),xh.y/(2*Math.tan(Ee.degToRad(t.fov)/2))}var $1=`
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
`,Y1=`
  uniform sampler2D map;
  varying float vAlpha;
  void main() {
    float a = texture2D(map, gl_PointCoord).a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(0.93, 0.96, 1.0, a);
  }
`;function Z1(i,t){let e=i.x1-i.x0,n=i.z1-i.z0,s=i.y1-i.y0,r=Math.round(Math.min(4200,Math.max(1500,e*n*s*1.25))),o=new Float32Array(r*3),a=new Float32Array(r),l=new Float32Array(r),c=new Float32Array(r);for(let f=0;f<r;f++){o[f*3]=i.x0+t()*e,o[f*3+1]=i.y0+t()*s,o[f*3+2]=i.z0+t()*n;let m=t();l[f]=m<.72?.028+t()*.018:m<.95?.05+t()*.02:.08+t()*.04,a[f]=(.35+t()*.35)*(l[f]>.07?.7:1),c[f]=t()}let h=new _e().setAttribute("position",new Fe(o,3)).setAttribute("speed",new Fe(a,1)).setAttribute("size",new Fe(l,1)).setAttribute("phase",new Fe(c,1)),u={map:{value:yh()},time:{value:0},scale:{value:800},opacity:{value:0},wind:{value:.12},sway:{value:1},roofY:{value:3},area:{value:new De(i.x0,i.z0,e,n)},column:{value:new St(i.y0,s)},roof:{value:new De}},d=new ds(h,new He({uniforms:u,vertexShader:$1,fragmentShader:Y1,transparent:!0,depthWrite:!1}));return d.frustumCulled=!1,d.onBeforeRender=(f,m,w)=>{u.scale.value=Jm(f,w)},{points:d,uniforms:u}}var J1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,K1=`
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
`;function j1(i,t,e){let s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d");r.fillStyle="#ffffff",r.fillRect(0,0,512,512);for(let w=0;w<70;w++){let p=e()*512,x=e()*512,b=20+e()*70,v=r.createRadialGradient(p,x,0,p,x,b);v.addColorStop(0,`rgba(170,190,220,${.1+e()*.12})`),v.addColorStop(1,"rgba(170,190,220,0)"),r.fillStyle=v,r.fillRect(p-b,x-b,b*2,b*2)}let o=512/(2*i);for(let[w,p,x]of t){let b=256+w*o,v=512/2+p*o,_=x*o,M=r.createRadialGradient(b,v,0,b,v,_);M.addColorStop(0,"rgba(80,100,140,0.45)"),M.addColorStop(.55,"rgba(90,110,150,0.25)"),M.addColorStop(1,"rgba(90,110,150,0)"),r.fillStyle=M,r.fillRect(b-_,v-_,_*2,_*2)}let a=new cn(s);a.colorSpace=Je;let l=document.createElement("canvas");l.width=l.height=256;let c=l.getContext("2d"),h=c.createRadialGradient(128,128,20,128,128,128);h.addColorStop(0,"#ffffff"),h.addColorStop(.6,"#ffffff"),h.addColorStop(1,"#000000"),c.fillStyle=h,c.fillRect(0,0,256,256);let u=new cn(l),d={map:{value:a},alphaMap:{value:u},opacity:{value:0},light:{value:new I(1,1,1)},glow:{value:Q1("#2a3a5c",.9)}},f=new He({uniforms:d,vertexShader:J1,fragmentShader:K1,transparent:!0,depthWrite:!1}),m=new vt(new Xs(i,64),f);return m.rotation.x=-Math.PI/2,{mesh:m,uniforms:d,albedo:new Ut("#e3eaf5")}}function Q1(i,t=1){let e=new Ut(i).multiplyScalar(t);return new I(e.r,e.g,e.b)}var tw=`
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
`,ew=`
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
`;function qm(i){return new He({uniforms:{...i,growth:{value:1},rising:{value:1},still:{value:1}},vertexShader:tw,fragmentShader:ew,side:In})}function Eu(i,{foot:t=i.position,delay:e=0,flat:n=!1,local:s=!1,skip:r=[]}={}){i.updateMatrixWorld(!0);let o=s?i.matrixWorld.clone().invert():i.parent?i.parent.matrixWorld.clone().invert():new Se,a=[t.x,t.y,t.z,e],l=(u,d)=>{let f=new Float32Array(u*d.length);for(let m=0;m<f.length;m++)f[m]=d[m%d.length];return f},c=[],h=u=>{if(!r.includes(u)){if(u.isMesh){let d=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();for(let p of Object.keys(d.attributes))["position","normal","color"].includes(p)||d.deleteAttribute(p);d.applyMatrix4(new Se().multiplyMatrices(o,u.matrixWorld)),(n||!d.attributes.normal)&&d.computeVertexNormals();let f=d.attributes.position.count,m=u.material;d.attributes.color||d.setAttribute("color",new Fe(l(f,m.color.clone().multiplyScalar(1-(m.metalness||0)*.55).toArray()),3));let w=m.emissive?m.emissive.clone().multiplyScalar(m.emissiveIntensity??1):new Ut(0);d.setAttribute("glow",new Fe(l(f,w.toArray()),3)),d.setAttribute("grow",new Fe(l(f,a),4)),c.push(d)}for(let d of u.children)h(d)}};return h(i),c}function Su(i,t,e=[]){let n=Eu(i,{local:!0,skip:e}),s=[],r=o=>{if(!e.includes(o)){o.isMesh&&s.push(o);for(let a of o.children)r(a)}};r(i);for(let o of s)o.parent.remove(o);n.length&&i.add(new vt(gh(n),t))}var nw=`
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
`,iw=`
  uniform sampler2D map;
  varying float vAlpha;
  void main() {
    float a = texture2D(map, gl_PointCoord).a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vec3(1.7, 1.85, 2.2) * a, 1.0);
  }
`;function sw(i,t){let e=i.length/3,n=new _e().setAttribute("position",new se(i,3)).setAttribute("phase",new Fe(Float32Array.from({length:e},()=>t()),1)),s={map:{value:yh()},time:{value:0},scale:{value:800},opacity:{value:0}},r=new ds(n,new He({uniforms:s,vertexShader:nw,fragmentShader:iw,transparent:!0,depthWrite:!1,blending:Yn}));return r.frustumCulled=!1,r.onBeforeRender=(o,a,l)=>{s.scale.value=Jm(o,l)},{mesh:r,uniforms:s}}var rw={base:"#143524",tip:"#f2f6fb"},ow=new me({roughness:.95});function $m(i,t){let e=new Ut(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new Fe(s,3)),i}function aw(i,t,e){let n=i*(.27+e()*.07),s=i*.12,r=s*.8,o=i-r,a=Math.min(5,3+Math.round(i)),l=[$m(ue(n*.08,n*.11,s+.05,null,7).geometry,"#3b2a1d")],c=new ze(1,12,5,0,ar,0,Math.PI/2);c.scale(n*.95,.09,n*.95),l.push($m(c,"#eef3fa"));let h=w=>n*Math.max(0,1-(w-r)/o),u=o/a*1.7,d=[];for(let w=0;w<a;w++){let p=r+(o-u*.55)*(w/Math.max(1,a-1)),x=Math.min(i,p+u),b=h(p)*1.1,v=Math.max(.01,h(x)*.3);d.push({yb:p,yt:x,rb:b,rt:v});let _=wu(b,v,x-p,.06*i*.35,rw,e);_.rotateY(e()*ar),_.translate(0,(p+x)/2,0),l.push(_)}return{mesh:new vt(gh(l),t),outer:w=>d.reduce((p,x)=>w<x.yb||w>x.yt?p:Math.max(p,x.rb+(x.rt-x.rb)*((w-x.yb)/(x.yt-x.yb))),0),y0:r,span:o}}function lw(){let i=new qt,t=new me({color:"#f4f7fc",roughness:.9,emissive:"#22304c",emissiveIntensity:.35}),e=it("#15161a",{rough:.6}),n=[[.3,.26],[.22,.68],[.155,.99]];for(let[h,u]of n){let d=new vt(new ze(h,20,14),t);d.position.y=u,d.scale.y=.94,i.add(d)}for(let h of[-.05,.05])i.add(lt(new vt(new ze(.018,8,6),e),h,1.03,.14));for(let h of[.6,.7,.8])i.add(lt(new vt(new ze(.02,8,6),e),0,h,.215-Math.abs(h-.68)*.25));let s=new vt(new fs(.025,.14,10),it("#ec7a1c",{rough:.5}));s.rotation.x=Math.PI/2,s.position.set(0,.99,.2),i.add(s);let r=it("#4a3322",{rough:.9});for(let h of[-1,1]){let u=new vt(new Ge(.012,.016,.42,6),r);u.position.set(h*.34,.78,0),u.rotation.z=h*-1.05,i.add(u);let d=new vt(new Ge(.008,.01,.12,5),r);d.position.set(h*.5,.92,0),d.rotation.z=h*-.3,i.add(d)}let o=it("#1b1d24",{rough:.7});i.add(lt(ue(.13,.13,.015,o,20),0,1.11,0)),i.add(lt(ue(.085,.09,.16,o,20),0,1.12,0)),i.add(lt(ue(.091,.091,.03,it("#b3202c",{rough:.6}),20),0,1.13,0));let a=it("#c8102e",{rough:.95}),l=new vt(new Xn(.15,.035,8,20),a);l.rotation.x=Math.PI/2,l.position.y=.86,i.add(l);let c=new vt(new ve(.07,.24,.025),a);return c.position.set(.09,.74,.17),c.rotation.z=.25,i.add(c),i}function cw(i){let t=new qt,e=it("#7a5534",{rough:.9}),n=it("#c9a77d",{rough:.9}),s=it("#2b1d14",{rough:.8}),r=new vt(new Ws(.13,.36,4,10),e);r.rotation.x=Math.PI/2,r.position.y=.5,t.add(r);let o=new vt(new Ge(.06,.08,.3,8),e);o.position.set(0,.68,.27),o.rotation.x=.6,t.add(o);let a=new vt(new Ws(.065,.12,4,8),e);a.rotation.x=Math.PI/2-.25,a.position.set(0,.82,.38),t.add(a);let l=new vt(new ze(.05,8,6),n);l.position.set(0,.79,.47),t.add(l);let c=i?new me({color:"#ff2a2a",emissive:"#ff1a1a",emissiveIntensity:3.2,roughness:.3}):s;t.add(lt(new vt(new ze(i?.034:.022,10,8),c),0,.8,.52));let h=it("#d8c19a",{rough:.7});for(let f of[-1,1]){let m=new vt(new Ge(.008,.012,.2,5),h);m.position.set(f*.06,.95,.33),m.rotation.z=f*-.5,m.rotation.x=-.3,t.add(m);let w=new vt(new Ge(.006,.009,.09,5),h);w.position.set(f*.1,.99,.37),w.rotation.z=f*.2,w.rotation.x=.5,t.add(w);let p=new vt(new fs(.025,.07,6),e);p.position.set(f*.07,.88,.32),p.rotation.z=f*-1.2,t.add(p)}t.add(lt(new vt(new ze(.04,8,6),n),0,.55,-.31));let u=new vt(new Xn(.135,.018,6,16),it("#b3202c",{rough:.5}));u.position.set(0,.5,.12),t.add(u),t.add(lt(new vt(new ze(.03,8,6),it("#e0b64a",{rough:.3,metal:.8})),0,.36,.14));let d=[];for(let[f,m,w]of[[-.07,.2,1],[.07,.2,1],[-.07,-.2,0],[.07,-.2,0]]){let p=new qt;p.position.set(f,.45,m);let x=new vt(new Ge(.022,.018,.36,6),e);x.position.y=-.18;let b=new vt(new Ge(.022,.024,.04,6),s);b.position.y=-.37,p.add(x,b),p.userData.front=w,d.push(p),t.add(p)}return t.userData.legs=d,t}function hw(i){let t=new qt,e=new qt;t.add(e);let n=new me({color:"#b5121b",roughness:.4,metalness:.15}),s=new me({color:"#e2b552",roughness:.25,metalness:.85,emissive:"#5a3a00",emissiveIntensity:.4}),r=.62,o=new ni;o.moveTo(-.6,0),o.lineTo(-.62,.6),o.quadraticCurveTo(-.6,.66,-.5,.62),o.lineTo(-.34,.34),o.lineTo(.3,.32),o.quadraticCurveTo(.6,.36,.62,.52),o.quadraticCurveTo(.7,.36,.5,.12),o.quadraticCurveTo(.42,0,.3,0),o.lineTo(-.6,0);let a=new Xi(o,{depth:r,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:10});a.rotateY(-Math.PI/2),a.translate(r/2,.12,0),e.add(new vt(a,n));for(let v of[-1,1]){let _=new vt(new ve(.02,.035,.86),s);_.position.set(v*(r/2+.02),.3,0),e.add(_)}for(let v of[-1,1]){let _=v*(r/2-.04),M=new ps([new I(_,.02,-.72),new I(_,-.04,-.5),new I(_,-.04,.45),new I(_,.02,.72),new I(_,.18,.82),new I(_,.26,.72)]);e.add(new vt(new Ys(M,40,.018,6),s));for(let S of[-.4,.3])e.add(lt(new vt(new Ge(.012,.012,.16,6),s),_,.04,S))}let l=new qt;l.position.set(0,.34,-.3);let c=it("#c8141e",{rough:.7}),h=it("#f3f1ec",{rough:.95}),u=it("#f0bfa0",{rough:.8}),d=new vt(new ze(.2,16,12),c);d.scale.set(1,1.15,.95),d.position.y=.2,l.add(d),l.add(lt(ue(.2,.2,.05,it("#17181c",{rough:.5}),16),0,.14,0)),l.add(lt(new vt(new ve(.06,.045,.02),s),0,.165,.2)),l.add(lt(new vt(new ze(.1,14,10),u),0,.5,.02));let f=new vt(new fs(.1,.2,12),h);f.rotation.x=Math.PI,f.position.set(0,.4,.07),l.add(f),l.add(lt(new vt(new ze(.022,8,6),it("#e7928a",{rough:.6})),0,.5,.115));let m=new vt(new Xn(.095,.03,8,18),h);m.rotation.x=Math.PI/2,m.position.y=.58,l.add(m);let w=new vt(new fs(.095,.24,14),c);w.position.set(0,.68,-.03),w.rotation.x=-.45,l.add(w),l.add(lt(new vt(new ze(.035,10,8),h),0,.76,-.12));for(let v of[-1,1]){let _=new vt(new Ws(.05,.2,4,8),c);_.position.set(v*.17,.26,.12),_.rotation.x=1.1,l.add(_),l.add(lt(new vt(new ze(.045,8,6),it("#202227",{rough:.7})),v*.15,.2,.25))}e.add(l);let p=new vt(new ze(.22,14,10),it("#7a4f2c",{rough:.95}));p.scale.set(1,1.1,.9),p.position.set(0,.52,-.52),e.add(p);for(let[v,_]of[[-.1,"#2e7d4f"],[.1,"#2e4fa8"]]){let M=new vt(new ve(.12,.12,.12),it(_,{rough:.6}));M.position.set(v,.74,-.5),M.rotation.y=v*4,e.add(M)}let x=[];for(let v=0;v<2;v++)for(let _ of[-1,1]){let M=cw(v===1&&_===-1);M.position.set(_*.24,-.08,1.35+v*.95),M.userData.phase=v*1.3+(_>0?.5:0),x.push(M),t.add(M)}let b=[];for(let v of[-1,1])b.push(v*.15,.55,-.05,v*.24,.43,1.45),b.push(v*.24,.43,1.45,v*.24,.43,2.4);t.add(new fi(new _e().setAttribute("position",new se(b,3)),new ei({color:"#d8b04a"}))),Su(e,i);for(let v of x){for(let _ of v.userData.legs)Su(_,i);Su(v,i,v.userData.legs)}return{team:t,deer:x}}var Ym=["#ff3b3b","#ffb21f","#2fd85c","#3b82ff","#ff4fd2","#fff1c9"],dw=["#ffd47a","#ffe7b3","#ffc35a"],uw=`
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
`,fw=`
  uniform sampler2D map;
  varying vec3 vColor;
  void main() {
    float a = texture2D(map, gl_PointCoord).a;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a);
  }
`,pw=()=>({map:{value:yh()},time:{value:0},level:{value:0},still:{value:0},scale:{value:400}});function Zm(i,t,e,n,s){let r=i.length/3,o=new Float32Array(r*3),a=new Ut;for(let h=0;h<r;h++)a.set(t[h%t.length]).toArray(o,h*3);let l=new _e().setAttribute("position",new se(i,3)).setAttribute("color",new Fe(o,3)).setAttribute("phase",new Fe(Float32Array.from({length:r},()=>s()),1)),c=new ds(l,new He({uniforms:{...n,size:{value:e}},vertexShader:uw,fragmentShader:fw,transparent:!0,depthWrite:!1,blending:Yn}));return c.visible=!1,c.frustumCulled=!1,c.onBeforeRender=h=>{h.getDrawingBufferSize(xh),n.scale.value=xh.y/2},{pts:c}}var mw=new ze(1,9,6);function gw(i,t,e){let n=[];for(let o of i)for(let a=o.a+.03;a<o.b-.02;a+=.075){let l=.075+e()*.03,c=.12+e()*.025,h=.028+e()*.022,u=(e()-.5)*.02;n.push(o.axis==="x"?[a,o.c+u,l,h,c,o.y]:[o.c+u,a,c,h,l,o.y])}if(!n.length)return null;let s=new hs(mw,t,n.length),r=new Se;return n.forEach(([o,a,l,c,h],u)=>s.setMatrixAt(u,r.makeScale(l,c,h).setPosition(o,0,a))),s.position.y=n[0][5]+.005,s.castShadow=!1,s.receiveShadow=!0,s.visible=!1,s}function Km(i,t,e,{azimuth:n=()=>t.camera.azimuth}={}){let s=new qt;s.visible=!1,i.add(s);let r=Yi(1225),{minX:o,minZ:a,maxX:l,maxZ:c}=t.bounds,h=(o+l)/2,u=(a+c)/2,d=Math.max(l-o,c-a),f=d*.75+3.5,m=-.3,w=null,p=null;i.traverse(j=>{j.isDirectionalLight&&!w&&(w=j),j.isHemisphereLight&&!p&&(p=j)});let x={moonDir:{value:new I(0,1,0)},moonColor:{value:new I},sky:{value:new I},earth:{value:new I}},b=qm(x),v=qm(x),_=(l-o)/2+.35,M=(c-a)/2+.35,S=j=>Math.min(_/Math.max(.001,Math.abs(Math.cos(j))),M/Math.max(.001,Math.abs(Math.sin(j)))),g=Ee.degToRad(t.camera.azimuth),y=j=>Math.cos(j)*Math.sin(g)+Math.sin(j)*Math.cos(g),E=[],R=[],P=[],F=lw();{let j=Math.atan2(Math.cos(g),Math.sin(g))+.62,Rt=S(j)+.9;F.position.set(h+Math.cos(j)*Rt,m,u+Math.sin(j)*Rt),F.rotation.y=g-.35,E.push(...Eu(F,{delay:.25})),P.push([F.position.x-h,F.position.z-u,.55])}let D=[],N=pw(),H=[],z=Math.round(Math.min(22,Math.max(12,d*1.5)));for(let j=0;j<z;j++){let Rt=j/z*ar+(r()-.5)*(ar/z)*.8,dt=y(Rt),pt=1.1+r()*1.3,Mt=.7+r()*1.9;dt>.55&&(pt*=.55,Mt+=1.2);let zt=S(Rt)+Mt+pt*.25,re=h+Math.cos(Rt)*zt,k=u+Math.sin(Rt)*zt;if(zt>f*.86||Math.hypot(re-F.position.x,k-F.position.z)<.9||H.some(Pt=>Math.hypot(Pt.x-re,Pt.z-k)<.75))continue;let Ot=aw(pt,ow,r),ht=.1+r()*.8;Ot.mesh.position.set(re,m,k),E.push(...Eu(Ot.mesh,{delay:ht,flat:!0})),P.push([re-h,k-u,pt*.42]),H.push({x:re,z:k,tree:Ot,h:pt,facing:dt,delay:ht})}let U=new qt;s.add(U);let ot=j1(f,P,r);ot.mesh.position.set(h,m,u),U.add(ot.mesh),U.add(new vt(gh(E),b));for(let j of E)j.dispose();let $=H.filter(j=>j.h>1.4&&j.facing<.3),W=Math.min(4,$.length);for(let j=0;j<W;j++){let{x:Rt,z:dt,tree:pt,h:Mt,delay:zt}=$[Math.floor((j+.5)*$.length/W)],re=[],k=3+Math.round(Mt*1.5),Ot=Math.round(30+Mt*22);for(let kt=0;kt<Ot;kt++){let bt=(kt+.5)/Ot,te=pt.y0+.05+bt*pt.span*.9,jt=bt*k*ar,Ce=pt.outer(te)*1.02+.03;re.push(Math.cos(jt)*Ce,te,Math.sin(jt)*Ce)}let ht=Zm(re,j%2?Ym:dw,.17,N,r),Pt=new qt;Pt.position.set(Rt,m,dt),Pt.add(ht.pts),U.add(Pt),R.push({obj:Pt,delay:zt}),D.push(ht)}let q=[];for(let j=0;j<520;j++){let Rt=r()*ar,dt=S(Rt)+.15+Math.sqrt(r())*(f*.78-S(Rt));q.push(h+Math.cos(Rt)*dt,m+.02,u+Math.sin(Rt)*dt)}let ft=sw(q,r);U.add(ft.mesh);let yt=3.5,Lt=Z1({x0:o-yt,x1:l+yt,z0:a-yt,z1:c+yt,y0:m,y1:7},r);s.add(Lt.points);let Bt=new me({color:"#f2f6fc",roughness:.92,emissive:"#26344f",emissiveIntensity:.45}),Zt=[];for(let{house:j}of e)for(let{parent:Rt,points:dt,snow:pt}of j.decor||[]){let Mt=gw(pt||[],Bt,r);if(Mt&&(Rt.add(Mt),Zt.push(Mt)),!dt.length)continue;let zt=Zm(dt,Ym,.2,N,r);Rt.add(zt.pts),D.push(zt)}let J=new qt;s.add(J);let{team:st,deer:It}=hw(v);st.visible=!1,st.scale.setScalar(1.1),J.add(st);let et=220,wt=new Float32Array(et*3),X=new Float32Array(et*3),$t=new Float32Array(et*3),tt=new Float32Array(et),mt=new _e().setAttribute("position",new Fe(wt,3)).setAttribute("color",new Fe(X,3)),gt=new ds(mt,new Gr({size:.18,map:yh(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Yn}));gt.frustumCulled=!1,gt.visible=!1,J.add(gt);let Et=["#ffd66b","#fff2c4","#ffb84a","#d9ecff"].map(j=>new Ut(j)),Dt=0,Kt=!1,Ft=null,ne=6,Qt=new I,O=new I;function le(){let j=Ee.degToRad(n()),Rt=new I(Math.cos(j),0,-Math.sin(j)),dt=new I(-Math.sin(j),0,-Math.cos(j)),pt=r()<.5?1:-1,Mt=d*.7+5,zt=new I(h,0,u).addScaledVector(dt,.6+r()*1.2);Ft={from:zt.clone().addScaledVector(Rt,-Mt*pt),to:zt.clone().addScaledVector(Rt,Mt*pt),height:Tt.wallHeight+1.2+r()*.6,t:0,duration:(Fa()?13:9)+d*.25},st.visible=!0,gt.visible=!0}function ae(j,Rt){return Rt.lerpVectors(Ft.from,Ft.to,j),Rt.y=Ft.height+1.1*(1-Math.sin(Math.PI*j))+.12*Math.sin(j*ar*3),Rt}function L(j){if(Ft||(A&&(ne-=j),ne<=0&&A&&le()),Ft){Ft.t+=j;let dt=Ft.t/Ft.duration;if(dt>=1)Ft=null,st.visible=!1,ne=50+r()*70;else{ae(dt,st.position),ae(Math.min(1,dt+.01),O),st.lookAt(O.add(J.position));for(let pt of It){let Mt=Ft.t*9+pt.userData.phase;pt.position.y=-.08+Math.sin(Mt)*.04;for(let zt of pt.userData.legs)zt.rotation.x=(zt.userData.front?1:-1)*(.25+.55*Math.sin(Mt))}for(Dt-=j;Dt<=0;){Dt+=1/45;let pt=-1;for(let Mt=0;Mt<et;Mt++)if(tt[Mt]<=0){pt=Mt;break}if(pt<0)break;st.updateMatrix(),Qt.set((r()-.5)*.5,-.02,-.5-r()*.2).applyMatrix4(st.matrix),wt[pt*3]=Qt.x,wt[pt*3+1]=Qt.y,wt[pt*3+2]=Qt.z,$t[pt*3]=(r()-.5)*.25,$t[pt*3+1]=-.15-r()*.25,$t[pt*3+2]=(r()-.5)*.25,tt[pt]=1,Kt=!0}}}if(!Kt)return;let Rt=!1;for(let dt=0;dt<et;dt++){if(tt[dt]<=0){X[dt*3]=X[dt*3+1]=X[dt*3+2]=0;continue}Rt=!0,tt[dt]-=j/1.8;for(let zt=0;zt<3;zt++)wt[dt*3+zt]+=$t[dt*3+zt]*j;let pt=Et[dt%Et.length],Mt=Math.max(0,tt[dt])**1.5*(.7+.6*Math.sin(at*20+dt))*1.8;X[dt*3]=pt.r*Mt,X[dt*3+1]=pt.g*Mt,X[dt*3+2]=pt.b*Mt}Kt=Rt,gt.visible=Rt||!!Ft,mt.attributes.position.needsUpdate=!0,mt.attributes.color.needsUpdate=!0}let A=!1,G=0,Z=0,at=0,Tt=t.levels[0],_t=new Ut;function nt(){w&&(x.moonDir.value.subVectors(w.position,w.target.position).normalize(),_t.copy(w.color).multiplyScalar(w.intensity),x.moonColor.value.set(_t.r,_t.g,_t.b)),p&&(_t.copy(p.color).multiplyScalar(p.intensity),x.sky.value.set(_t.r,_t.g,_t.b),_t.copy(p.groundColor).multiplyScalar(p.intensity),x.earth.value.set(_t.r,_t.g,_t.b));let j=Math.max(0,x.moonDir.value.y),Rt=x.moonColor.value,dt=x.sky.value,{r:pt,g:Mt,b:zt}=ot.albedo;ot.uniforms.light.value.set(pt*(Rt.x*j+dt.x)/Math.PI,Mt*(Rt.y*j+dt.y)/Math.PI,zt*(Rt.z*j+dt.z)/Math.PI)}function ut(){Ft||(J.position.y=Tt.elevation),Lt.uniforms.column.value.set(m,Tt.elevation+7-m);let j=t.bounds;Lt.uniforms.roof.value.set(j.minX-.1,j.minZ-.1,j.maxX+.1,j.maxZ+.1),Lt.uniforms.roofY.value=Tt.elevation+Tt.wallHeight}return{get on(){return A},get animating(){return A||G>.001||Z>.001||!!Ft},set(j){A=!!j,A&&(s.visible=!0,ne=Math.min(ne,6))},setLevel(j){Tt=j,ut()},santa(){A&&!Ft&&le()},update(j){let Rt=A?1:0;if(G===Rt&&Z===Rt&&!A&&!Ft)return;G+=(Rt-G)*(1-Math.exp(-j*3)),Math.abs(Rt-G)<.002&&(G=Rt),Z=A?Math.min(1,Z+j/2.2):Math.max(0,Z-j/1.2),at+=j,s.visible=G>.001||Z>.001;let dt=Fa();nt(),ot.uniforms.opacity.value=G,Lt.uniforms.time.value=at,Lt.uniforms.opacity.value=.9*G,Lt.uniforms.wind.value=dt?0:.12,Lt.uniforms.sway.value=dt?0:1,dt&&(Lt.uniforms.time.value=at*.6),ft.uniforms.time.value=dt?at*.3:at,ft.uniforms.opacity.value=G;let pt=b.uniforms;pt.growth.value=Z,pt.rising.value=A?1:0,pt.still.value=dt?1:0;for(let{obj:Mt,delay:zt}of R){let re=(Z*1.8-zt)/.8,k=A?dt?Mu(re):q1(re):Mu(Z*1.8-zt*.3);Mt.visible=k>.001,Mt.scale.setScalar(Math.max(.001,k))}for(let Mt of Zt)Mt.visible=Z>.001,Mt.scale.y=Math.max(.001,Mu(Z*1.5));N.time.value=at,N.level.value=3*G,N.still.value=dt?1:0;for(let Mt of D)Mt.pts.visible=G>.01;J.position.y+=(Tt.elevation-J.position.y)*(1-Math.exp(-j*2.5)),L(j),!A&&G===0&&Ft&&(Ft=null,st.visible=!1)},dispose(){i.remove(s);for(let j of D)j.pts.parent?.remove(j.pts);for(let j of Zt)j.parent?.remove(j)}}}var Cs=.17,xw=.38,vh=.24,jm=.55,yw=.32,Tu={cleaning:"#4fa8ff",returning:"#4fa8ff",paused:"#ffb21f",idle:"#9aa3b5",docked:"#3ce872",charging:"#3ce872",error:"#ff3b4a",offline:"#5b6170"},_h=class{constructor(t){this.points=t.length?t:[[0,0]],this.cum=[0];for(let e=1;e<this.points.length;e++){let[n,s]=this.points[e-1],[r,o]=this.points[e];this.cum.push(this.cum[e-1]+Math.hypot(r-n,o-s))}this.length=this.cum[this.cum.length-1]}along(t){let e=this.points;if(e.length<2)return{x:e[0][0],z:e[0][1],heading:0};let n=Math.min(Math.max(0,t),this.length),s=1;for(;s<e.length-1&&this.cum[s]<n;)s++;let r=this.cum[s]-this.cum[s-1]||1,o=(n-this.cum[s-1])/r,[a,l]=e[s-1],[c,h]=e[s];return{x:a+(c-a)*o,z:l+(h-l)*o,heading:Math.atan2(c-a,h-l)}}},Au=(i,[t,e])=>t>i.x-.001&&t<i.x+i.w+.001&&e>i.z-.001&&e<i.z+i.d+.001;function vw(i,t){let e=i.rooms.filter(s=>s.level===t),n=[];for(let s of i.openings){if(s.level!==t||s.type==="window")continue;let r=[(s.from[0]+s.to[0])/2,(s.from[1]+s.to[1])/2],a=s.from[1]===s.to[1]?[0,.32]:[.32,0],l=[r[0]-a[0],r[1]-a[1]],c=[r[0]+a[0],r[1]+a[1]],h=e.find(d=>Au(d,l)),u=e.find(d=>Au(d,c));h&&u&&h!==u&&n.push({a:h.id,b:u.id,pa:l,pb:c})}return n}function Qm(i,t,e){if(t===e)return[];let n=new Map([[t,null]]),s=[t];for(;s.length;){let o=s.shift();if(o===e)break;for(let a of i)for(let[l,c,h,u]of[[a.a,a.b,a.pa,a.pb],[a.b,a.a,a.pb,a.pa]])l===o&&!n.has(c)&&(n.set(c,{room:o,through:[h,u]}),s.push(c))}if(!n.has(e))return[];let r=[];for(let o=e;n.get(o);o=n.get(o).room)r.unshift(...n.get(o).through);return r}function _w(i,t){let e=i.x+vh,n=i.x+i.w-vh,s=i.z+vh,r=i.z+i.d-vh;if(n<=e||r<=s)return[[(i.x+i.x+i.w)/2,(i.z+i.z+i.d)/2]];let o=i.w>=i.d,a=o?[s,r]:[e,n],l=o?[e,n]:[s,r],c=Math.max(1,Math.round((a[1]-a[0])/xw)),h=Math.abs((o?t[1]:t[0])-a[1])<Math.abs((o?t[1]:t[0])-a[0]),u=Math.abs((o?t[0]:t[1])-l[1])<Math.abs((o?t[0]:t[1])-l[0]),d=[];for(let f=0;f<=c;f++){let m=a[0]+(a[1]-a[0])*(h?c-f:f)/c,w=f%2===0!==u,[p,x]=w?[l[0],l[1]]:[l[1],l[0]];o?d.push([p,m],[x,m]):d.push([m,p],[m,x])}return d}var bh=class{constructor(t,e,{onReturnTime:n}={}){this.cfg=t,this.id=t.id,this.config=e,this.onReturnTime=n,this.ways=vw(e,t.level),this.roomOf=b=>e.rooms.find(v=>v.level===t.level&&Au(v,b))?.id,this.group=new qt;let[s,r]=t.mount.pos,o=Ee.degToRad(t.mount.rot),a=[Math.sin(o),Math.cos(o)];this.dockAt=[s+a[0]*.3,r+a[1]*.3],this.dockHeading=o,this.dock=new qt,this.dock.position.set(s,0,r),this.dock.rotation.y=o;let l=it("#eef0f3",{rough:.35}),c=it("#1a1d24",{rough:.5});this.dock.add(lt(Nt(.34,.012,.34,c,{r:.01}),0,0,.17)),this.dock.add(lt(Nt(.32,.3,.13,l,{r:.03}),0,0,.065)),this.dockLed=new me({color:"#202228",emissive:"#000000",roughness:.4}),this.dock.add(lt(new vt(new ve(.09,.012,.004),this.dockLed),0,.24,.132)),this.group.add(this.dock),this.robot=new qt;let h=ue(Cs,Cs,.085,it("#f2f3f5",{rough:.3}),40);h.position.y=.012;let u=ue(Cs*.94,Cs*.94,.006,it("#d9dce2",{rough:.25,metal:.1}),40);u.position.y=.097;let d=ue(.045,.048,.03,it("#e9ebef",{rough:.3}),24);d.position.set(0,.1,.06);let f=new vt(new Ge(Cs+.004,Cs+.004,.05,32,1,!0,-Math.PI/2.6,Math.PI/1.3),c);f.position.y=.045,this.ledMat=new me({color:"#202228",emissive:"#000000",roughness:.4});let m=new vt(new Xn(.03,.004,6,24),this.ledMat);m.rotation.x=Math.PI/2,m.position.set(0,.104,-.05),this.mop=new vt(new Ge(Cs*.8,Cs*.8,.008,28),it("#5aa8ff",{rough:.9})),this.mop.position.set(0,.006,-.06),this.brush=new qt,this.brush.position.set(.11,.008,.1);for(let b=0;b<3;b++){let v=lt(Nt(.08,.003,.006,c,{r:0}),.04,0,0),_=new qt;_.rotation.y=b*Math.PI*2/3,_.add(v),this.brush.add(_)}this.robot.add(h,u,d,f,m,this.mop,this.brush),this.robot.traverse(b=>{b.isMesh&&(b.castShadow=!0,b.receiveShadow=!0)}),this.ping=new vt(new $s(.2,.23,40),new Ne({color:"#7fc4ff",transparent:!0,opacity:0,depthWrite:!1})),this.ping.rotation.x=-Math.PI/2,this.ping.position.y=.02,this.robot.add(this.ping);let w=document.createElement("canvas");w.width=w.height=64;let p=w.getContext("2d"),x=p.createRadialGradient(32,32,8,32,32,32);x.addColorStop(0,"rgba(255,255,255,0.9)"),x.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=x,p.fillRect(0,0,64,64),this.glow=new vt(new wn(.75,.75),new Ne({map:new cn(w),color:"#4fa8ff",transparent:!0,opacity:0,depthWrite:!1,blending:Yn})),this.glow.rotation.x=-Math.PI/2,this.glow.position.y=.004,this.robot.add(this.glow),this.robot.scale.setScalar(1.35),this.group.add(this.robot),this.hit=new vt(new Ge(.32,.32,.3,12),new Ne),this.hit.position.y=.15,this.hit.visible=!1,this.hit.userData={kind:"vacuum",id:t.id},this.robot.add(this.hit),this.state={status:"docked",job:null,mop:"off"},this.pose={x:this.dockAt[0],z:this.dockAt[1],heading:this.dockHeading},this.shown={...this.pose},this.cleanPath=null,this.cleanKey="",this.homePath=null,this.homeKey="",this.pingT=0,this.time=0,this.hoverGoal=0,this.place(!0)}anchor(t){return t.set(0,.35,0).applyMatrix4(this.robot.matrixWorld)}get where(){return[this.shown.x,this.shown.z]}planClean(t){let e=t.join(",");if(this.cleanPath&&this.cleanKey===e)return this.cleanPath;let n=[this.dockAt],s=this.dockAt,r=this.roomOf(s)||this.cfg.room;for(let o of t){let a=this.config.rooms.find(c=>c.id===o);if(!a)continue;n.push(...Qm(this.ways,r,o));let l=_w(a,n[n.length-1]);n.push(...l),s=l[l.length-1],r=o}return this.cleanPath=new _h(n),this.cleanKey=e,this.cleanPath}planHome(t){let e=`${t[0].toFixed(2)},${t[1].toFixed(2)}`;if(this.homePath&&this.homeKey===e)return this.homePath;let n=this.roomOf(t)||this.cfg.room,s=this.roomOf(this.dockAt)||this.cfg.room;return this.homePath=new _h([t,...Qm(this.ways,n,s),this.dockAt]),this.homeKey=e,this.onReturnTime?.(this.homePath.length/jm),this.homePath}apply(t,{instant:e=!1}={}){this.state=t,this.demo=t.demo,this.mop.visible=t.mop&&t.mop!=="off";let n=t.online===!1?"offline":t.status,s=new Ut(Tu[n]||Tu.idle);this.ledMat.emissive.copy(s),this.ledMat.emissiveIntensity=n==="offline"?0:1.6,this.glow.material.color.copy(s),this.glow.material.opacity=n==="offline"?0:["cleaning","returning","error"].includes(n)?.55:.25,this.dockLed.emissive.set(t.status==="charging"?Tu.charging:t.status==="docked"?"#3a8f5a":"#000000"),this.dockLed.emissiveIntensity=t.status==="charging"?2:1,this.place(e)}locate(){this.pingT=2.4}target(){let{status:t,job:e}=this.state;if(!e||t==="docked"||t==="charging")return{x:this.dockAt[0],z:this.dockAt[1],heading:this.dockHeading};let n=e.rooms?.length?e.rooms:[this.cfg.room],s=this.planClean(n),r=this.state.real?yw:s.length/Vm(this.config,n),o=e.since?(Date.now()-e.since)/1e3:0;if(e.phase==="return"&&t==="returning"){let c=this.state.real?e.from*r%Math.max(1,s.length):e.from*r,h=s.along(c);return this.planHome([h.x,h.z]).along(o*jm)}let l=((e.done||0)+(t==="cleaning"?o:0))*r;return s.along(this.state.real?l%Math.max(1,s.length):l)}place(t){this.pose=this.target(),t&&(this.shown={...this.pose}),this.write()}get moving(){return this.state.status==="cleaning"||this.state.status==="returning"}get animating(){return this.state.status==="charging"||this.pingT>0}update(t){this.time+=t;let e=!1;this.moving&&(this.pose=this.target(),e=!0);let n=this.pose.x-this.shown.x,s=this.pose.z-this.shown.z;if(Math.abs(n)+Math.abs(s)>.001){let o=1-Math.exp(-t*6);this.shown.x+=n*o,this.shown.z+=s*o,e=!0}let r=this.pose.heading-this.shown.heading;return r=Math.atan2(Math.sin(r),Math.cos(r)),Math.abs(r)>.002&&(this.shown.heading+=r*(1-Math.exp(-t*8)),e=!0),this.pingT>0&&(this.pingT=Math.max(0,this.pingT-t),e=!0),this.write(),e}write(){this.robot.position.set(this.shown.x,0,this.shown.z),this.robot.rotation.y=this.shown.heading,this.brush.rotation.y=this.moving?this.time*14:this.brush.rotation.y,this.state.status==="charging"&&(this.dockLed.emissiveIntensity=1+Math.sin(this.time*2.4)*.9);let t=this.pingT>0?this.pingT%.8/.8:0;this.ping.material.opacity=this.pingT>0?(1-(1-t))*.8:0,this.ping.scale.setScalar(1+(1-t)*2.2)}};var wh="#121317",bw="#5a4636",t0={youtube:["#0f0f0f","#ff0033","#ffffff"],netflix:["#000000","#e50914","#b20710"],"prime video":["#0f171e","#00a8e1","#1a98ff"],"disney+":["#040714","#113ccf","#0bc5ea"],"apple tv":["#000000","#f5f5f7","#8a8a8f"],max:["#000824","#002be7","#8f6bff"],spotify:["#121212","#1db954","#1ed760"],"youtube music":["#030303","#ff0000","#ffffff"],twitch:["#0e0e10","#9146ff","#bf94ff"],plex:["#1f2326","#e5a00d","#ebaf00"],kodi:["#0f2537","#17b2e7","#ffffff"],kinopoisk:["#000000","#ff6600","#ffb300"],okko:["#0b0b1c","#5f2eea","#ff2d6f"],"vk video":["#0b0b0b","#0077ff","#ffffff"],"live tv":["#071224","#2f6dff","#ffb21f"]},ww=["#ff0033","#e50914","#00a8e1","#1db954","#113ccf","#ffb21f"];function Mw(i){if(!i)return null;let t=i.trim().toLowerCase();if(t0[t])return t0[t];if(/hdmi|antenna|input|tv\b/.test(t))return["#05070c","#3a4c6e","#8aa4d6"];let e=0;for(let s of t)e=e*31+s.charCodeAt(0)>>>0;return["#0c0d12",`#${new Ut().setHSL(e%360/360,.65,.5).getHexString()}`,"#ffffff"]}var Mh=class{constructor(t){this.cfg=t,this.id=t.id;let e=t.width,n=e*.5625;this.group=new qt,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=Ee.degToRad(t.rot||0);let s=new qt,r;if(t.wall)r=1.25,s.add(lt(Nt(e+.03,n+.03,.04,it(wh,{rough:.4}),{r:.008}),0,r-n/2-.015,-.16));else{let a=e/.84;r=.72+n/2,s.add(lt(Nt(a,.36,.4,it(bw,{rough:.6}),{r:.015}),0,.1,0),lt(Nt(a-.06,.012,.01,it(wh),{r:0}),0,.28,.2),lt(Nt(e+.03,n+.03,.035,it(wh,{rough:.4}),{r:.008}),0,.72-.015,-.15),lt(Nt(.5,.07,.09,it("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05),lt(Nt(.06,.26,.05,it(wh),{r:.01}),0,.46,-.15))}s.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)}),this.group.add(s),this.canvas=document.createElement("canvas"),this.canvas.width=320,this.canvas.height=180,this.ctx=this.canvas.getContext("2d"),this.texture=new cn(this.canvas),this.texture.colorSpace=Je,this.screen=new me({color:"#05070c",roughness:.18,metalness:.1,emissive:"#ffffff",emissiveMap:this.texture,emissiveIntensity:0});let o=t.wall?-.138:-.13;this.panel=new vt(new wn(e-.02,n-.02),this.screen),this.panel.position.set(0,r,o),this.group.add(this.panel),this.glow=new $n(16777215,0,3.2,2),this.glow.position.set(0,r,o+.55),this.group.add(this.glow),this.hit=new vt(new ve(e+.1,n+.1,.4),new Ne),this.hit.position.set(0,r,o+.1),this.hit.visible=!1,this.hit.userData={kind:"tv",id:t.id},this.group.add(this.hit),this.screenY=r,this.screenZ=o,this.power=0,this.goal=0,this.look=null,this.state={},this.clock=0,this.drawn=-1,this.flash=0,this.glowColor=new Ut("#8aa4d6"),this.hover=0,this.hoverGoal=0}anchor(t){return t.set(0,this.screenY+this.cfg.width*.3,this.screenZ).applyMatrix4(this.group.matrixWorld)}focusPoint(t){return t.set(0,this.screenY,this.screenZ).applyMatrix4(this.group.matrixWorld)}get animating(){return this.goal>0&&this.state.playing==="playing"}apply(t,{instant:e=!1}={}){this.state={...t},this.goal=t.on&&t.online!==!1?1:0,this.look=Mw(t.app),this.glowColor.set(this.look?this.look[1]:"#8aa4d6"),this.drawn=-1,e&&(this.power=this.goal)}pulse(){this.goal&&(this.flash=1)}draw(){let{ctx:t,canvas:e}=this,n=e.width,s=e.height,r=this.clock,o=this.look;if(!o){let h=t.createLinearGradient(0,0,n,s);h.addColorStop(0,"#16233f"),h.addColorStop(1,"#0a0f1c"),t.fillStyle=h,t.fillRect(0,0,n,s),t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(20,26,150,34),ww.forEach((u,d)=>{t.fillStyle=u,t.globalAlpha=d===1?1:.85,t.fillRect(20+d*48,92,42,30)}),t.globalAlpha=1,t.strokeStyle="#ffffff",t.lineWidth=2,t.strokeRect(67,91,44,32);return}let[a,l,c]=o;if(t.fillStyle=a,t.fillRect(0,0,n,s),this.state.playing&&this.state.playing!=="idle"){let h=[[l,.31,.7],[c,.53,.5],["#ffffff",.17,.35],[l,.71,.45]];for(let[u,[d,f,m]]of h.entries()){let w=n*(.5+.38*Math.sin(r*f+u*1.9)),p=s*(.5+.32*Math.cos(r*f*1.3+u)),x=s*m,b=t.createRadialGradient(w,p,0,w,p,x);b.addColorStop(0,d),b.addColorStop(1,"rgba(0,0,0,0)"),t.globalAlpha=u===2?.35:.55,t.fillStyle=b,t.fillRect(0,0,n,s)}t.globalAlpha=1,this.state.playing==="paused"&&(t.fillStyle="rgba(0,0,0,0.45)",t.fillRect(0,0,n,s),t.fillStyle="#ffffff",t.fillRect(n/2-14,s/2-18,10,36),t.fillRect(n/2+4,s/2-18,10,36)),t.fillStyle="rgba(255,255,255,0.25)",t.fillRect(16,s-12,n-32,3),t.fillStyle=l,t.fillRect(16,s-12,(n-32)*(r*.01%1),3)}else{t.fillStyle=l,t.font='bold 26px -apple-system, "Segoe UI", Roboto, sans-serif',t.fillText(this.state.app||"",18,42);for(let h=0;h<2;h++)for(let u=0;u<4;u++)t.fillStyle=u===0&&h===0?l:c,t.globalAlpha=u===0&&h===0?.9:.22,t.fillRect(18+u*74,62+h*56,66,44);t.globalAlpha=1}}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*6)),Math.abs(this.goal-this.power)<.003&&(this.power=this.goal),this.flash=Math.max(0,this.flash-t*4),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14));let e=this.power!==this.goal||this.flash>0;if(this.power>.01){this.clock+=t;let s=this.animating?Math.floor(this.clock*10):0;s!==this.drawn&&(this.draw(),this.texture.needsUpdate=!0,this.drawn=s),e=e||this.animating}let n=this.animating?.85+.15*Math.sin(this.clock*2.3)*Math.sin(this.clock*.7):1;return this.screen.emissiveIntensity=this.power*(1.15+this.flash*.6),this.glow.color.copy(this.glowColor),this.glow.intensity=this.power*1.1*n*(this.state.playing==="paused"?.6:1),e}};var Sw="#0a0e1a",Di=Ee.degToRad,Sh=Ee.clamp,Ew=6,Tw=89,Aw=.3,Rw=1.2,Eh=1,Cw=.35;function e0(i,t,e,{onHover:n,onPick:s,onLevel:r=()=>{},onView:o=()=>{},level:a,background:l=Sw,style:c}){let h=new eo({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});h.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),h.toneMapping=$i,h.toneMappingExposure=1.05,h.shadowMap.enabled=!0,h.shadowMap.type=qi,h.shadowMap.autoUpdate=!1;let u=new Vs;u.background=new Ut(l);let d=new rn(24,1,.5,120),{minX:f,minZ:m,maxX:w,maxZ:p}=t.bounds,x=new I((f+w)/2,0,(m+p)/2),b=Math.max(w-f,p-m),v=new Map(t.levels.map(T=>[T.id,T])),_=v.get(a)||t.levels[0],M=t.camera.azimuth,S=t.camera.elevation,g=3,y=!1,E=new Map;for(let T of t.levels){let B=new qt;B.position.y=T.elevation;let Y=Cm(t,T),K=t.furniture.filter(xt=>xt.level===T.id);B.add(Y.group,c?.furnish?.(K,fu)??fu(K)),c?.finish?.(Y,t,T),u.add(B),E.set(T.id,{group:B,house:Y})}let R=new Map,P=[];for(let T of t.lights){let B=v.get(T.level).wallHeight,Y=T.festive?Wm(T,B):new rh(T,B);c?.fixture?.(Y),R.set(T.id,Y),E.get(T.level).group.add(Y.group);for(let K of Y.lights)K.userData.canShadow&&(K.shadow.autoUpdate=!1,P.push(K.shadow))}let F={ceiling:0,pendant:1,floor:2,spots:3,table:4,strip:9},D=T=>T.lights.some(B=>B.userData.canShadow),N=Math.max(1,Math.min(8,h.capabilities.maxTextures-6));function H(){let T=[...R.values()].filter(K=>K.cfg.level===_.id).sort((K,xt)=>(F[K.cfg.type]??9)-(F[xt.cfg.type]??9)),B=[],Y=new Set;for(let K of T){if(B.length>=N)break;D(K)&&!Y.has(K.cfg.room)&&(B.push(K),Y.add(K.cfg.room))}for(let K of T){if(B.length>=N)break;D(K)&&!B.includes(K)&&B.push(K)}for(let K of R.values()){let xt=B.includes(K);for(let Vt of K.lights)Vt.userData.canShadow&&(Vt.castShadow=xt)}}let z=new Map;for(let T of t.acs){let B=new dh(T);z.set(T.id,B),E.get(T.level).group.add(B.group)}let U=new Map;for(let T of t.cameras||[]){let B=new uh(T);U.set(T.id,B),E.get(T.level).group.add(B.group)}let ot=new Map;for(let T of t.vacuums||[]){let B=new bh(T,t,{onReturnTime:Y=>e.setReturnTime?.(T.id,Y)});ot.set(T.id,B),E.get(T.level).group.add(B.group)}let $=new Map;for(let T of t.tvs||[]){let B=new Mh(T);$.set(T.id,B),E.get(T.level).group.add(B.group)}let W=T=>({...e.state.vacuums[T],real:!e.isDemoVacuum(T)}),q=[],ft=null;function yt(T){T&&!ft&&(ft=Km(u,t,[...E.values()],{azimuth:()=>X.az})),ft&&(ft.set(T),ft.setLevel(_),xn(4))}function Lt(){for(let[T,{group:B}]of E)B.visible=v.get(T).elevation<=_.elevation;for(let T of[...R.values(),...z.values(),...U.values(),...ot.values(),...$.values()])T.group.visible=T.cfg.level===_.id;q=[...[...$.values()].filter(T=>T.group.visible).map(T=>T.hit),...[...ot.values()].filter(T=>T.group.visible).map(T=>T.hit),...[...R.values()].filter(T=>T.group.visible).map(T=>T.hit),...[...z.values()].filter(T=>T.group.visible).map(T=>T.hit),...[...U.values()].filter(T=>T.group.visible).map(T=>T.hit),...E.get(_.id).house.floors],H(),J.target.position.set(x.x,_.elevation,x.z),ft?.setLevel(_),g=3}function Bt(T){let B=Di(M),Y=Math.sin(B)*3.2+1.5,K=Math.cos(B)*3.2-1.5,xt=Di(T-M),Vt=Math.cos(xt),ce=Math.sin(xt);J.position.set(x.x+Y*Vt+K*ce,_.elevation+10,x.z+K*Vt-Y*ce)}let Zt=new Js(9348863,724503,.42);u.add(Zt);let J=new vs(11124991,.6);J.castShadow=!0,J.shadow.mapSize.set(2048,2048);let st=J.shadow.camera;st.left=st.bottom=-b*.85,st.right=st.top=b*.85,st.near=1,st.far=30,Lt(),J.shadow.bias=-8e-4,J.shadow.normalBias=.04,J.shadow.radius=4,u.add(J,J.target);let It=new Ke(4,4,{type:hn,samples:4}),et=new th(h,It);et.addPass(new eh(u,d));let wt=new so(new St(4,4),.34,.5,1);c?.lighting?.({sky:Zt,moon:J,bloom:wt}),et.addPass(wt),et.addPass(new Ta);let X={az:M,el:S,dist:30,target:x.clone(),goal:{az:M,el:S,dist:30,target:x.clone()},zoom:1,focus:null,pan:new I,framed:x.clone()},$t={az:M,el:S,zoom:1,pan:new I},tt=(T,B)=>B+((T-B)%360+540)%360-180,mt=1,gt=1,Et=0,Dt=0,Kt=new I,Ft=new I,ne=new I,Qt=new I;function O(T,B){let Y=Di(T),K=Di(B);Qt.set(-Math.sin(Y)*Math.cos(K),-Math.sin(K),-Math.cos(Y)*Math.cos(K)),Ft.set(Math.cos(Y),0,-Math.sin(Y)),ne.crossVectors(Ft,Qt)}function le(T,B,Y,K){O(B,Y);let xt=T.getCenter(new I),Vt=Math.max(.3,(gt-Et-Dt)/gt),ce=Math.tan(Di(d.fov/2))*K*Vt,fe=Math.tan(Di(d.fov/2))*d.aspect*K,Ct=0;for(let oe=0;oe<8;oe++){Kt.set(oe&1?T.max.x:T.min.x,oe&2?T.max.y:T.min.y,oe&4?T.max.z:T.min.z).sub(xt);let ie=Kt.dot(Qt);Ct=Math.max(Ct,Math.abs(Kt.dot(Ft))/fe-ie,Math.abs(Kt.dot(ne))/ce-ie)}return{dist:Ct,center:xt}}function ae(){let T=X.focus,B,Y=.96,K=_.elevation,xt=_.wallHeight;if(T?.kind==="room"){let Ct=t.rooms.find(oe=>oe.id===T.id);B=new $e(new I(Ct.x,K,Ct.z),new I(Ct.x+Ct.w,K+xt*.75,Ct.z+Ct.d)),Y=.84}else if(T?.kind==="camera"){let Ct=U.get(T.id),oe=Ct.group.getWorldPosition(new I),ie=new I(0,0,1).applyQuaternion(Ct.group.quaternion);B=new $e().setFromCenterAndSize(new I(oe.x+ie.x*1.5,K+1.1,oe.z+ie.z*1.5),new I(3.8,2.6,3.8)),Y=.9}else if(T?.kind==="tv"){let Ct=$.get(T.id),oe=Ct.focusPoint(new I),ie=new I(0,0,1).applyQuaternion(Ct.group.quaternion),we=Ct.cfg.width;B=new $e().setFromCenterAndSize(new I(oe.x+ie.x*.9,oe.y-.2,oe.z+ie.z*.9),new I(we+1.6,we*.8+.6,we+1.6)),Y=.9}else if(T?.kind==="vacuum"){let Ct=ot.get(T.id),oe=Ct.roomOf(Ct.where)||Ct.cfg.room,ie=t.rooms.find(we=>we.id===oe);B=new $e(new I(ie.x,K,ie.z),new I(ie.x+ie.w,K+xt*.5,ie.z+ie.d)),Y=.84}else if(T?.kind==="light"){let Ct=R.get(T.id),oe=Ct.group.getWorldPosition(new I),ie=Ct.cfg.festive?.kind==="tree",we=ie?Math.max(1.6,Ct.cfg.festive.width+1):Math.max(2.2,(Ct.cfg.festive?.length??1)+.8),Be=new I(0,0,1).applyQuaternion(Ct.group.quaternion),fn=ie?oe.clone():oe.clone().addScaledVector(Be,.9),Jt=ie?Ct.cfg.festive.height+.2:xt;B=new $e().setFromCenterAndSize(new I(fn.x,K+Jt/2,fn.z),new I(we,Jt,we)),Y=.86}else if(T?.kind==="ac"){let Ct=z.get(T.id),oe=Ct.group.getWorldPosition(new I),ie=new I(0,0,1).applyQuaternion(Ct.group.quaternion);B=new $e().setFromCenterAndSize(new I(oe.x+ie.x*1.3,K+1.25,oe.z+ie.z*1.3),new I(3.6,2.6,3.6)),Y=.92}else{let Ct=_.bounds;B=new $e(new I(Ct.minX-.26,K-.32,Ct.minZ-.26),new I(Ct.maxX+.26,K+xt*.92,Ct.maxZ+.26))}let{dist:Vt,center:ce}=le(B,X.goal.az,X.goal.el,Y);X.goal.dist=Vt*X.zoom,X.framed.copy(ce);let fe=_.bounds;X.goal.target.copy(ce).add(X.pan),X.goal.target.x=Sh(X.goal.target.x,fe.minX-Eh,fe.maxX+Eh),X.goal.target.z=Sh(X.goal.target.z,fe.minZ-Eh,fe.maxZ+Eh),X.pan.subVectors(X.goal.target,ce)}function L(T,B,Y){let K=Di(X.goal.az),xt=2*Y*Math.tan(Di(d.fov/2))/gt,Vt=-B*xt/Math.max(Cw,Math.sin(Di(X.goal.el)));return{x:Math.cos(K)*T*xt-Math.sin(K)*Vt,z:-Math.sin(K)*T*xt-Math.cos(K)*Vt}}let A=!1;function G(){let T=Math.abs(tt(X.goal.az,M)-M)>1||Math.abs(X.goal.el-S)>1||Math.abs(X.zoom-1)>.01||X.pan.lengthSq()>.01;T!==A&&(A=T,o(T))}function Z(){["ac","camera","light","tv"].includes(X.focus?.kind)||($t.az=X.goal.az,$t.el=X.goal.el),X.focus||($t.zoom=X.zoom,$t.pan.copy(X.pan)),G()}function at(T,B=!1){let Y=Pt||kt||performance.now()<jt,K=B?1:1-Math.exp(-T*(Y?28:5.5)),xt=X.goal,Vt=Math.abs(xt.az-X.az)+Math.abs(xt.el-X.el)+Math.abs(xt.dist-X.dist)*2+X.target.distanceTo(xt.target)*4;X.az+=(xt.az-X.az)*K,X.el+=(xt.el-X.el)*K,X.dist+=(xt.dist-X.dist)*K,X.target.lerp(xt.target,K),O(X.az,X.el),d.position.copy(X.target).addScaledVector(Qt,-X.dist),d.up.set(0,1,0),d.lookAt(X.target);let ce=Di(X.az);for(let{house:fe}of E.values())fe.view(Math.sin(ce),Math.cos(ce));return B&&nt(),Bt(X.az),Vt>.002}function Tt(T){let B=!1;for(let{house:Y}of E.values()){let K=Y.update(T);K&&(B=!0),K==="stopped"&&(y=!0)}return B&&nt(),B}let _t=[...R.values()].filter(T=>T.cfg.festive?.kind==="garland"&&T.cfg.mount&&!T.cfg.mount.interior);function nt(){for(let T of _t){let[B,Y]=T.cfg.mount.out,K=E.get(T.cfg.level).house.standing(B,Y);T.model.visible=K;for(let xt of T.lights)xt.visible=K}}function ut(T={}){let B=0;for(let[Y,K]of R)K.apply(e.state.lights[Y],{...T,delay:T.stagger?.25+B++*.06:0});for(let[Y,K]of z)K.apply(e.state.acs[Y],T);for(let[Y,K]of U)K.apply(e.state.cameras[Y],T);for(let[Y,K]of ot)K.apply(W(Y),T);for(let[Y,K]of $)K.apply(e.state.tvs[Y],T);yt(e.state.festive),xn()}let j=e.on(T=>{if(!(T.type==="tick"||T.type==="event")){if(T.type==="camera")U.get(T.id)?.apply(e.state.cameras[T.id]);else if(T.type==="tv"){let B=$.get(T.id);B?.apply(e.state.tvs[T.id]),T.key&&B?.pulse()}else if(T.type==="vacuum"){let B=ot.get(T.id);T.locate?B?.locate():B?.apply(W(T.id))}else T.type==="light"?R.get(T.id).apply(e.state.lights[T.id]):T.type==="ac"?z.get(T.id).apply(e.state.acs[T.id]):ut();xn()}}),Rt=new Ks,dt=new St,pt=null,Mt=null;function zt(T){let B=i.getBoundingClientRect();dt.set((T.clientX-B.left)/B.width*2-1,-((T.clientY-B.top)/B.height)*2+1),Rt.setFromCamera(dt,d);let Y=Rt.intersectObjects(q,!1);return Y.length?(Y.find(xt=>xt.object.userData.kind!=="room")||Y[0]).object.userData:null}function re(T){return T?.kind==="light"?R.get(T.id):T?.kind==="ac"?z.get(T.id):T?.kind==="camera"?U.get(T.id):T?.kind==="vacuum"?ot.get(T.id):T?.kind==="tv"?$.get(T.id):null}function k(T){let B=re(T);return B?(B.anchor(Kt).project(d),{x:(Kt.x*.5+.5)*mt,y:(-Kt.y*.5+.5)*gt}):null}function Ot(T){if(pt?.kind===T?.kind&&pt?.id===T?.id)return;let Y=re(pt);Y&&(Y.hoverGoal=0),pt=T&&T.kind!=="room"?T:null;let K=re(pt);K&&(K.hoverGoal=1),i.style.cursor=pt?"pointer":Mt?.moved?"grabbing":"grab",n(pt?{...pt,...k(pt)}:null),xn()}let ht=new Map,Pt=null,kt=null,bt=null,te=0,jt=0,Ce=()=>{let[T,B=T]=ht.values();return[T,B]},Re=()=>{let[T,B]=Ce();return Math.max(1,Math.hypot(T.x-B.x,T.y-B.y))},rt=(T,B)=>{let Y=i.getBoundingClientRect();return{x:T-Y.left-mt/2,y:B-Y.top-gt/2-(Et-Dt)/2}},Ht=()=>{let[T,B]=Ce();return rt((T.x+B.x)/2,(T.y+B.y)/2)},Xt=T=>{let B=L(T.x,T.y,X.goal.dist);return{x:X.goal.target.x+B.x,z:X.goal.target.z+B.z}};function Yt(T,B){let Y=L(B.x,B.y,X.goal.dist);X.pan.set(T.x-Y.x-X.framed.x,0,T.z-Y.z-X.framed.z),ae(),Z(),xn()}function ge(T,B,Y){X.zoom=Sh(T,Aw,Rw),ae(),Yt(B,Y)}function Pe(){Pt={fingers:Math.min(2,ht.size),spread:Re(),zoom:X.zoom,spot:Xt(Ht())}}let gn=()=>ge(Pt.zoom*Pt.spread/Re(),Pt.spot,Ht());i.addEventListener("pointerdown",T=>{i.setPointerCapture(T.pointerId),ht.set(T.pointerId,{x:T.clientX,y:T.clientY});let B=T.pointerType==="mouse"&&(T.button===1||T.button===2||T.shiftKey);if(ht.size===2||B){Pe(),Mt=null,Ot(null),B&&(i.style.cursor="grabbing");return}ht.size>2||(Mt={x:T.clientX,y:T.clientY,az:X.goal.az,el:X.goal.el,moved:!1})}),i.addEventListener("pointermove",T=>{if(ht.has(T.pointerId)&&ht.set(T.pointerId,{x:T.clientX,y:T.clientY}),Pt){ht.size>=Pt.fingers&&gn();return}if(Mt){let B=T.clientX-Mt.x,Y=T.clientY-Mt.y;!Mt.moved&&Math.hypot(B,Y)>5&&(Mt.moved=!0,Ot(null),i.style.cursor="grabbing"),Mt.moved&&(X.goal.az=Mt.az-B*.35,X.goal.el=Sh(Mt.el+Y*.3,Ew,Tw),ae(),Z(),xn());return}Ot(zt(T))});let dn=T=>{if(ht.delete(T.pointerId),Pt){ht.size?ht.size>=2&&Pe():(Pt=null,i.style.cursor="grab");return}if(!Mt)return;let B=Mt.moved;if(Mt=null,i.style.cursor="grab",B)return;let Y=zt(T);if(!Y){s(null);return}Y.kind==="light"&&R.get(Y.id).bump(),s(Y),xn()};i.addEventListener("pointerup",dn),i.addEventListener("pointercancel",T=>{ht.delete(T.pointerId),ht.size?Pt&&ht.size>=2&&Pe():(Pt=null,i.style.cursor="grab"),Mt=null}),i.addEventListener("contextmenu",T=>T.preventDefault()),i.addEventListener("pointerleave",()=>{Mt||Ot(null)}),i.addEventListener("wheel",T=>{T.preventDefault();let B=T.ctrlKey||T.metaKey,Y=T.deltaMode===1||T.deltaX===0&&T.wheelDeltaY!==0&&T.wheelDeltaY%120===0;T.timeStamp-te>160&&(bt=Y?"zoom":"pan"),te=T.timeStamp,jt=performance.now()+200;let K=T.deltaMode===1?16:1;if(B||bt==="zoom"){let Vt=rt(T.clientX,T.clientY);ge(X.zoom*Math.exp(T.deltaY*K*(B?.0075:.0015)),Xt(Vt),Vt);return}let xt=L(T.deltaX*K,T.deltaY*K,X.goal.dist);X.pan.x+=xt.x,X.pan.z+=xt.z,ae(),Z(),xn()},{passive:!1}),i.addEventListener("gesturestart",T=>{if(ht.size)return;T.preventDefault();let B=rt(T.clientX,T.clientY);kt={zoom:X.zoom,spot:Xt(B),m:B}}),i.addEventListener("gesturechange",T=>{kt&&(T.preventDefault(),ge(kt.zoom/T.scale,kt.spot,kt.m))}),i.addEventListener("gestureend",()=>{kt=null}),i.style.cursor="grab";let Xe=0,Oe=0,nn=0,Tn=0,Fi=!1,Us=M;function xn(T=2){Tn=Math.max(Tn,T),Oe&&(clearTimeout(Oe),Oe=0),Fi&&!Xe&&(nn=performance.now(),Xe=requestAnimationFrame(Qi))}function Qi(T){Xe=0;let B=Math.min(.05,(T-nn)/1e3);nn=T;let Y=at(B);Y=Tt(B)||Y;for(let xt of R.values())Y=xt.update(B)||Y;for(let xt of z.values())Y=xt.update(B)||Y;for(let xt of U.values())Y=xt.update(B)||Y;for(let xt of ot.values())xt.group.visible&&(Y=xt.update(B)||Y);for(let xt of $.values())xt.group.visible&&(Y=xt.update(B)&&!xt.animating||Y);let K=!1;for(let xt of R.values())xt.animating&&xt.group.visible&&(K=!0);ft?.animating&&(ft.update(B),K=!0);for(let xt of ot.values())xt.animating&&xt.group.visible&&(K=!0);for(let xt of $.values())xt.animating&&xt.group.visible&&(K=!0);if(g>0||!Y&&(y||Math.abs(X.az-Us)>1)){if(g>0||y)for(let xt of P)xt.needsUpdate=!0;h.shadowMap.needsUpdate=!0,g=Math.max(0,g-1),y=!1,Us=X.az,Y=!0}(Y||Tn>0||K)&&(et.render(B),Tn=Math.max(0,Tn-1),pt&&Y&&n({...pt,...k(pt)})),Fi&&(Y||Tn>0)?Xe=requestAnimationFrame(Qi):Fi&&K&&(Oe=setTimeout(()=>{Oe=0,Fi&&!Xe&&(Xe=requestAnimationFrame(Qi))},1e3/30-16))}function fr(){let T=i.getBoundingClientRect();if(!T.width||!T.height)return;mt=T.width,gt=T.height;let B=Math.min(window.devicePixelRatio||1,2);h.setPixelRatio(B),h.setSize(mt,gt,!1),et.setPixelRatio(B),et.setSize(mt,gt),d.aspect=mt/gt,d.setViewOffset(mt,gt,0,-(Et-Dt)/2,mt,gt),d.updateProjectionMatrix(),ae(),xn(3)}let ts=new rn(50,16/9,.05,40),xo=new Ta,un={w:0,h:0,hdr:null,ldr:null,pixels:null};function Bh(T,B){un.w===T&&un.h===B||(un.hdr?.dispose(),un.ldr?.dispose(),un.w=T,un.h=B,un.hdr=new Ke(T,B,{type:hn}),un.ldr=new Ke(T,B),un.pixels=new Uint8Array(T*B*4))}function kh(T,B,Y,K){let xt=U.get(T);if(!xt)return!1;Bh(Y,K),xt.lens(ts),ts.aspect=Y/K,ts.fov=Hm(xt.cfg.fov,Y/K),ts.updateProjectionMatrix();let Vt=v.get(xt.cfg.level),ce=new Map,fe=(ie,we)=>{ce.set(ie,ie.visible),ie.visible=we};if(Vt!==_){for(let[ie,{group:we}]of E)fe(we,v.get(ie).elevation<=Vt.elevation);for(let ie of[...R.values(),...z.values(),...U.values(),...ot.values(),...$.values()])fe(ie.group,ie.cfg.level===Vt.id)}for(let ie of U.values())fe(ie.cone,!1);let Ct=h.getRenderTarget();h.setRenderTarget(un.hdr),h.clear(),h.render(u,ts),xo.renderToScreen=!1,xo.render(h,un.ldr,un.hdr),h.readRenderTargetPixels(un.ldr,0,0,Y,K,un.pixels),h.setRenderTarget(Ct);for(let[ie,we]of ce)ie.visible=we;let oe=Y*4;for(let ie=0;ie<K;ie++)B.set(un.pixels.subarray((K-1-ie)*oe,(K-ie)*oe),ie*oe);return!0}let yo={lights:R,acs:z,cameras:U,vacuums:ot,tvs:$,renderFeed:kh,get debug(){return null},setInsets(T,B){Et=T,Dt=B,fr()},resize:fr,get level(){return _.id},setLevel(T){let B=v.get(T);!B||B===_||(_=B,Lt(),X.focus&&Q(X.focus)!==_.id&&(X.focus=null),Bt(X.az),ae(),Z(),xn(4),r(_.id))},focus(T){let B=T&&Q(T);B&&B!==_.id&&yo.setLevel(B),X.focus=T,X.zoom=T?1:$t.zoom,T?X.pan.set(0,0,0):X.pan.copy($t.pan),X.goal.az=tt(T?.kind==="ac"?C(z.get(T.id).cfg):T?.kind==="camera"?C(U.get(T.id).cfg):T?.kind==="light"?V(R.get(T.id)):T?.kind==="tv"?ct($.get(T.id)):$t.az,X.goal.az),X.goal.el=T?.kind==="ac"?30:T?.kind==="camera"?36:T?.kind==="light"?24:T?.kind==="tv"?22:$t.el;for(let[Y,K]of U)K.showCone(T?.kind==="camera"&&T.id===Y);ae(),G(),xn()},resetView(){$t.az=M,$t.el=S,$t.zoom=1,$t.pan.set(0,0,0),X.zoom=1,X.pan.set(0,0,0);let T=X.focus?.kind==="ac"?z.get(X.focus.id):X.focus?.kind==="camera"?U.get(X.focus.id):null;X.goal.az=tt(T?C(T.cfg):M,X.goal.az),X.goal.el=X.focus?.kind==="ac"?30:X.focus?.kind==="camera"?36:S,ae(),G(),xn()},intro(){ut({instant:!0});for(let T of R.values())T.level=0,T.write();for(let T of z.values())T.power=0;ut({stagger:!0});for(let[T,B]of U)B.apply(e.state.cameras[T],{instant:!0});ae(),X.az=X.goal.az-16,X.el=X.goal.el+9,X.dist=X.goal.dist*1.28,X.target.copy(X.goal.target),xn(4)},setRunning(T){Fi=T,T?xn(4):(Xe&&(cancelAnimationFrame(Xe),Xe=0),Oe&&(clearTimeout(Oe),Oe=0))},dispose(){j(),Fi=!1,Oe&&clearTimeout(Oe),ft?.dispose(),Xe&&cancelAnimationFrame(Xe),Xe=0,et.dispose(),It.dispose(),un.hdr?.dispose(),un.ldr?.dispose(),xo.dispose(),h.dispose(),h.forceContextLoss()},santa(){ft?.santa(),xn()},settle(T=6){for(let B=0;B<T;B+=.05){at(.05),Tt(.05);for(let Y of R.values())Y.update(.05);for(let Y of z.values())Y.update(.05);for(let Y of U.values())Y.update(.05);for(let Y of ot.values())Y.update(.05);for(let Y of $.values())Y.update(.05);ft?.update(.05)}for(let B of P)B.needsUpdate=!0;h.shadowMap.needsUpdate=!0,et.render(0)}},C=T=>M+(Iw[T.wall]??0),V=T=>T.cfg.festive?.kind!=="garland"?$t.az:Ee.radToDeg(T.group.rotation.y),ct=T=>Ee.radToDeg(T.group.rotation.y)+18;function Q(T){return T.kind==="room"?t.rooms.find(B=>B.id===T.id)?.level:(T.kind==="ac"?z:T.kind==="camera"?U:T.kind==="vacuum"?ot:T.kind==="tv"?$:R).get(T.id)?.cfg.level}return ut({instant:!0}),fr(),at(0,!0),yo}var Iw={north:-14,west:14,south:0,east:0};var Ba="#f4ead6",Pw="#d3b99a",xi="#b78960",co="#614231",Jn="#343430",ho="#c59a5c",Lw=Ee.degToRad,kn=(...i)=>{let t=new qt;return i.length&&t.add(...i),t},r0=i=>typeof i=="string"?it(i):i,de=(i,t,e,n,s,r,o,a=.012)=>lt(Nt(t,e,n,r0(i),{r:a}),s,r,o),en=(i,t,e,n,s,r,o=t)=>lt(ue(t,o,e,r0(i),32),n,s,r),Ru;function Dw(i,t,e=.009){if(!Ru){let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d");r.filter="blur(10px)",r.fillStyle="#fff",r.fillRect(20,20,88,88),Ru=new cn(s)}let n=new vt(new wn(i*1.43,t*1.43),new Ne({map:Ru,color:2824462,transparent:!0,opacity:.42,depthWrite:!1}));return n.rotation.x=-Math.PI/2,lt(n,0,e,0)}function Nw(i,t,e,n,s,r,o,a=0){let l=de(i,t,e,n,s,r,o,Math.min(e,n)*.46);return l.rotation.set(.17,a,-a*.46),l}function n0({width:i=2.35,color:t=Ba},e=!1){let n=e?.81:.95,s=kn(de(co,i-.2,.12,n-.23,0,0,0,.04),de(t,i,.26,n,0,.08,0,.12),de(t,i,.58,.28,0,.19,-n/2+.13,.136));for(let a of[-1,1])s.add(de(t,.235,.45,n,a*(i/2-.117),.18,0,.115));let r=e?1:2,o=(i-.39)/r;for(let a=0;a<r;a++){let l=(a-(r-1)/2)*o;s.add(de(t,o-.008,.22,n-.25,l,.245,.116,.104));let c=de(t,o,.43,.245,l,.392,-n/2+.276,.118);c.rotation.x=-.19,s.add(c)}return s}var i0={sofa:n0,armchair:({color:i="#cabaa4"})=>n0({width:.94,color:i},!0),bed({width:i=1.6,color:t="#c4b098"}){let e=kn(de(co,i,.16,2.05,0,0,0),de(xi,i+.14,.17,2.17,0,.12,0,.05),de(Pw,i+.15,.93,.145,0,0,-1.04,.068),de(Ba,i,.25,2,0,.25,.029,.108),de("#f3e5cc",i+.08,.27,1.49,0,.35,.307,.13),de("#fff7ec",i+.07,.132,.28,0,.547,-.299,.065),de(t,i+.12,.085,.55,0,.59,.645,.04));for(let n of[-1,1])e.add(de(t,.065,.32,.55,n*(i/2+.033),.312,.645,.031)),e.add(Nw("#fff9ee",i*.44,.22,.435,n*i*.236,.502,-.702,n*.05));return e},nightstand:()=>kn(en(co,.18,.46,0,0,0),en(xi,.231,.04,0,.46,0)),coffeeTable({width:i=.86}){return kn(en("#987659",i*.255,.302,0,0,0,i*.295),en("#ede1cd",i/2,.057,0,.302,0))},rug({size:[i,t]=[2,1.4],color:e="#d2c4af"}){return kn(de(e,i,.018,t,0,0,0,.008))},desk({width:i=1.4}){return kn(de(xi,i,.055,.68,0,.705,0),de(xi,.34,.68,.58,-i/2+.22,.022,-.014),de(Jn,.05,.708,.58,i/2-.09,0,0),de(Jn,.38,.02,.24,-.09,.76,.11),de("#abaaa5",.74,.425,.048,-.09,.846,-.15),de(Jn,.709,.385,.01,-.09,.87,-.123),en(Jn,.025,.125,-.09,.76,-.15),en(Jn,.11,.018,-.09,.76,-.15),en(xi,.25,.055,-.05,.412,.65),en(Jn,.04,.42,-.05,.015,.65),en(Jn,.212,.04,-.05,.009,.65),de(xi,.47,.37,.079,-.05,.427,.857,.038))},sideboard({width:i=1.5}){let t=kn(de(co,i-.11,.14,.32,0,0,0),de(xi,i,.641,.391,0,.114,0),de(Ba,i+.02,.04,.417,0,.755,0));for(let e=0;e<4;e++)t.add(de("#bea080",i/4-.012,.584,.04,i*((e+.5)/4-.5),.15,.205));return t},bookshelf({width:i=1}){let t=kn(de(xi,i,1.89,.036,0,0,-.127),de("#c3a581",i,.715,.305,0,.06,0),de(co,i-.08,.06,.25,0,0,0));for(let e of[-1,1])t.add(de(xi,.035,1.157,.305,e*(i-.035)/2,.775,0));for(let e of[.775,1.326,1.895])t.add(de(xi,i,.038,.305,0,e,0));return t},kitchen({width:i=2.5,upper:t=!1}){let e=kn(de(co,i-.1,.12,.51,0,0,0),de("#b28a63",i,.74,.61,0,.1,0),de("#f1e9d9",i+.036,.062,.656,0,.84,0),de(Jn,.506,.018,.42,-i*.28,.904,0),de("#d1c9bb",.48,.02,.35,i*.235,.902,0),de("#827e75",.408,.016,.29,i*.235,.92,0),en(Jn,.018,.25,i*.235,.902,-.208),de(Jn,.038,.038,.21,i*.235,1.142,-.128));for(let n of[-1,1])e.add(en("#5e5a54",.09,.005,-i*.28+.113*n,.922,0));for(let n=0;n<5;n++)e.add(de("#bda489",i/5-.015,.705,.027,i*((n+.5)/5-.5),.11,.31));return t&&e.add(de(Ba,i,.745,.32,0,1.46,-.117)),e},shower(){let i=it("#c0e2db",{opacity:.22,rough:.1});return kn(de("#d4cec0",.84,.05,1.1,0,0,0),de(i,.015,1.94,1.1,-.408,.05,0),de(i,.82,1.94,.015,0,.05,.54),de(Jn,.022,.022,1.1,-.41,1.98,0),de(Jn,.82,.022,.022,0,1.98,.54),en(Jn,.014,1.99,-.409,0,.54),en(ho,.016,1.24,0,.83,-.43),de(ho,.04,.035,.382,0,2.06,-.252),en(ho,.15,.034,0,2.04,-.06))},vanity({width:i=1.14,wallMirror:t=!0}){let e=en("#aac1c1",.397,.024,0,1.633,-.242);e.rotation.x=Math.PI/2;let n=en(ho,.425,.026,0,1.633,-.268);return n.rotation.x=Math.PI/2,kn(de(xi,i,.454,.485,0,.359,0),de(Ba,i+.04,.05,.525,0,.817,0),en("#fff9f1",.192,.099,0,.868,.042,.134),en("#d1c8b9",.157,.01,0,.965,.042),en(ho,.018,.252,0,.86,-.182),...t?[n,e]:[])}};function s0(i){let t=kn(de("#795e4b",i+.54,.033,.044,0,2.492,0));for(let e of[-1,1])for(let n=0;n<6;n++)t.add(en(n%2?"#eee1c8":"#dbccb5",.045,2.39,(i/2+.18-n*.063)*e,.1,n%2*.034,.054));return t}function Uw(i){let t=i.decor.find(a=>a.nx===0&&a.nz===-1).parent,e=i.decor.find(a=>a.nx===0&&a.nz===1).parent,n=en("#b9cfcc",.41,.018,6.95,1.646,.145),s=en(ho,.439,.021,6.95,1.646,.119);n.rotation.x=s.rotation.x=Math.PI/2,t.add(n,s);for(let a=0;a<4;a++)e.add(de("#ddc7a7",.607,.724,.324,3.8+a*.622,1.51,4.519));let r=i.decor.find(a=>a.nx===-1&&a.nz===0).parent;t.add(lt(s0(1.6),3.4,0,.178));let o=lt(s0(1.88),.184,0,2.4);o.rotation.y=Math.PI/2,r.add(o);for(let a of[4.76,5.63])t.add(de("#c8aa85",.862,2.68,.044,a,0,.126,.004))}function Fw(i,t){let e=kn();for(let n of i){if(!Array.isArray(n.pos))continue;let s=Object.hasOwn(i0,n.type)&&i0[n.type],[r,o]=n.pos,a=s?s(n):t([{...n,pos:[0,0],rot:0,y:0}]),l=n.type==="rug";a.traverse(d=>{d.isMesh&&(d.castShadow=!l&&!d.material.transparent,d.receiveShadow=!0)});let[c,h]=Dm(n),u=lt(kn(a),r,n.y??0,o);l||u.add(Dw(c,h,.025)),u.rotation.y=Lw(n.rot??0),e.add(u)}return e}function Ow(i){return{furnish:Fw,finish(t){t.group.traverse(e=>{if(e.isMesh)if(Array.isArray(e.material)){let n=e.material.slice();n[2]=it("#fff5df"),e.material=n}else e.material.color.getHexString()==="141927"?e.material=it("#b2a495"):e.material.color.getHexString()==="9cc0ff"&&(e.material=it("#bedadc",{emissive:"#d9e5e5",emissiveIntensity:.83,opacity:.79}))}),i&&Uw(t)},lighting({sky:t,moon:e,bloom:n}){t.color.set("#fffaf4"),t.groundColor.set("#d7bca7"),t.intensity=.91,e.color.set("#e1eaff"),e.intensity=1.1,n.strength=.197},fixture(t){if(t.cfg.type!=="pendant"||t.cfg.festive||t.cfg.outlet)return;let e=t.model.children.find(n=>t.glow.includes(n.material));if(e){e.scale.set(1.66,1.12,1.66);for(let n=-4;n<=4;n++){let s=new vt(new Xn(.282*Math.sqrt(1-(n/5)**2),.003,5,36),it("#bb946b"));s.rotation.x=Math.PI/2,t.model.add(lt(s,0,n*.038,0))}}}}}function o0(i,{model:t,builtin:e},n,s){return e0(i,t,n,{background:"#000000",style:Ow(e),...s})}var We={maxFileBytes:2097152,maxFloors:10,maxRooms:200,maxWalls:1200,maxOpenings:500,maxFurniture:1e3,maxDeviceAnchors:1e3,maxPolygonVertices:128,maxCoordinateAbs:500,minWallHeight:1.5,maxWallHeight:10,minWallThickness:.04,maxWallThickness:1.2},Cu=["natural","architectural","night"],Iu=["living_room","dining_room","kitchen","open_kitchen","bedroom","master_bedroom","kids_room","study","bathroom","balcony","hallway","entryway","storage","laundry","utility","cloakroom","other"],Pu=["exterior","interior","load_bearing","partition","railing","open"],Lu=["door","window","opening"],Du=["single","double","sliding","balcony_sliding","pocket","french"],Nu=["standard","floor_to_ceiling","bay","casement","fixed"],Uu=["archway","open_passage","pass_through"],Fu={light_oak:{id:"light_oak",name:"Light Oak",zh:"\u6D45\u6A61\u6728",category:"floor",color:"#cfb28e",roughness:.78,pattern:"planks"},oak:{id:"oak",name:"Natural Oak",zh:"\u81EA\u7136\u6A61\u6728",category:"floor",color:"#c49f76",roughness:.76,pattern:"planks"},walnut:{id:"walnut",name:"Walnut",zh:"\u80E1\u6843\u6728",category:"floor",color:"#8f6b53",roughness:.75,pattern:"planks"},pale_ash:{id:"pale_ash",name:"Pale Ash",zh:"\u6D45\u767D\u8721\u6728",category:"floor",color:"#ddd2c1",roughness:.8,pattern:"planks"},tile:{id:"tile",name:"Matte Tile",zh:"\u54D1\u5149\u74F7\u7816",category:"floor",color:"#d8d5ce",roughness:.62,pattern:"tiles"},terrazzo:{id:"terrazzo",name:"Terrazzo",zh:"\u6C34\u78E8\u77F3",category:"floor",color:"#dbd6cd",roughness:.68,pattern:"tiles"},stone:{id:"stone",name:"Warm Stone",zh:"\u6696\u7070\u77F3\u6750",category:"floor",color:"#b5b1a8",roughness:.72,pattern:"tiles"},marble:{id:"marble",name:"Soft Marble",zh:"\u6D45\u8272\u5927\u7406\u77F3",category:"floor",color:"#e9e6e0",roughness:.45,pattern:"tiles"},concrete:{id:"concrete",name:"Microcement",zh:"\u5FAE\u6C34\u6CE5",category:"floor",color:"#c7c3bc",roughness:.85,pattern:"solid"},carpet:{id:"carpet",name:"Warm Wool",zh:"\u6D45\u8272\u5730\u6BEF",category:"floor",color:"#d8d0c4",roughness:.95,pattern:"solid"},decking:{id:"decking",name:"Balcony Wood",zh:"\u9633\u53F0\u9632\u8150\u6728",category:"floor",color:"#b69574",roughness:.82,pattern:"planks"}},l0={warm_white:{id:"warm_white",name:"Warm White",zh:"\u6696\u767D\u5899\u6F06",category:"wall",color:"#f2ede4",roughness:.94},pure_white:{id:"pure_white",name:"Pure White",zh:"\u5EFA\u7B51\u7EAF\u767D",category:"wall",color:"#f6f5f2",roughness:.94},soft_greige:{id:"soft_greige",name:"Soft Greige",zh:"\u6D45\u6696\u7070",category:"wall",color:"#e3ddd3",roughness:.94},warm_plaster:{id:"warm_plaster",name:"Warm Plaster",zh:"\u827A\u672F\u7070\u6CE5",category:"wall",color:"#e8e0d4",roughness:.92},ceramic_tile:{id:"ceramic_tile",name:"Wall Tile",zh:"\u536B\u751F\u95F4\u5899\u7816",category:"wall",color:"#ebe8e2",roughness:.65},oak_slat:{id:"oak_slat",name:"Oak Slat Panel",zh:"\u6A61\u6728\u683C\u6805",category:"wall",color:"#c8ab88",roughness:.78},charcoal:{id:"charcoal",name:"Warm Charcoal",zh:"\u6DF1\u70AD\u7070\u5899",category:"wall",color:"#3b3d42",capColor:"#52555c",roughness:.9},matte_black:{id:"matte_black",name:"Matte Black",zh:"\u54D1\u5149\u9ED1\u5899",category:"wall",color:"#27292e",capColor:"#3d4047",roughness:.88}},c0={sofa:{type:"sofa",category:"living_room",name:"Sofa",zh:"\u6C99\u53D1",dimensions:{width:2.3,depth:.95,height:.82},subtypes:["standard","l_shaped","sectional","loveseat"],defaultColor:"#f0e7d8",mount:"floor"},armchair:{type:"armchair",category:"living_room",name:"Armchair",zh:"\u5355\u4EBA\u6C99\u53D1",dimensions:{width:.92,depth:.88,height:.8},subtypes:["standard","lounge"],defaultColor:"#d8cbb8",mount:"floor"},coffee_table:{type:"coffee_table",category:"living_room",name:"Coffee Table",zh:"\u8336\u51E0",dimensions:{width:1.15,depth:.65,height:.38},subtypes:["rectangular","round","oval"],defaultColor:"#c9a985",mount:"floor"},tv:{type:"tv",category:"living_room",name:"TV",zh:"\u7535\u89C6",dimensions:{width:1.45,depth:.08,height:.84},subtypes:["wall_mounted","stand"],defaultColor:"#2a2c30",mount:"wall_or_surface",defaultElevation:.55},tv_stand:{type:"tv_stand",category:"living_room",name:"TV Stand",zh:"\u7535\u89C6\u67DC",dimensions:{width:2,depth:.44,height:.48},subtypes:["standard","floating"],defaultColor:"#c4a27d",mount:"floor"},sideboard:{type:"sideboard",category:"living_room",name:"Sideboard",zh:"\u8FB9\u67DC",dimensions:{width:1.5,depth:.42,height:.78},subtypes:["standard","console"],defaultColor:"#c4a27d",mount:"floor"},rug:{type:"rug",category:"living_room",name:"Rug",zh:"\u5730\u6BEF",dimensions:{width:2.4,depth:1.7,height:.018},subtypes:["rectangular","round"],defaultColor:"#dfd6c8",mount:"floor",flat:!0},floor_lamp:{type:"floor_lamp",category:"living_room",name:"Floor Lamp",zh:"\u843D\u5730\u706F",dimensions:{width:.38,depth:.38,height:1.62},subtypes:["standard","arc"],defaultColor:"#f5efe4",mount:"floor"},bookshelf:{type:"bookshelf",category:"living_room",name:"Bookshelf",zh:"\u4E66\u67B6",dimensions:{width:1,depth:.34,height:1.9},subtypes:["standard","low"],defaultColor:"#c29f78",mount:"floor"},double_bed:{type:"double_bed",category:"bedroom",name:"Double Bed",zh:"\u53CC\u4EBA\u5E8A",dimensions:{width:1.8,depth:2.12,height:1.02},subtypes:["queen","king","platform"],defaultColor:"#d7cab9",mount:"floor"},single_bed:{type:"single_bed",category:"bedroom",name:"Single Bed",zh:"\u5355\u4EBA\u5E8A",dimensions:{width:1.2,depth:2.05,height:.96},subtypes:["standard","kids"],defaultColor:"#d5cbbd",mount:"floor"},nightstand:{type:"nightstand",category:"bedroom",name:"Nightstand",zh:"\u5E8A\u5934\u67DC",dimensions:{width:.48,depth:.42,height:.5},subtypes:["standard","round"],defaultColor:"#c3a27d",mount:"floor"},wardrobe:{type:"wardrobe",category:"bedroom",name:"Wardrobe",zh:"\u8863\u67DC",dimensions:{width:1.8,depth:.6,height:2.25},subtypes:["hinged","sliding","walk_in"],defaultColor:"#eee9e0",mount:"floor"},desk:{type:"desk",category:"bedroom",name:"Desk",zh:"\u4E66\u684C",dimensions:{width:1.4,depth:.68,height:.75},subtypes:["standard","l_shaped","vanity_desk"],defaultColor:"#c7a682",mount:"floor"},chair:{type:"chair",category:"bedroom",name:"Chair",zh:"\u6905\u5B50",dimensions:{width:.5,depth:.52,height:.84},subtypes:["desk","accent","stool"],defaultColor:"#b79776",mount:"floor"},dresser:{type:"dresser",category:"bedroom",name:"Dresser",zh:"\u6597\u67DC",dimensions:{width:1.2,depth:.46,height:.82},subtypes:["standard"],defaultColor:"#ede8df",mount:"floor"},dining_table:{type:"dining_table",category:"dining_kitchen",name:"Dining Table",zh:"\u9910\u684C",dimensions:{width:1.6,depth:.9,height:.75},subtypes:["rectangular","round"],defaultColor:"#c39f78",mount:"floor"},dining_chair:{type:"dining_chair",category:"dining_kitchen",name:"Dining Chair",zh:"\u9910\u6905",dimensions:{width:.46,depth:.48,height:.82},subtypes:["standard"],defaultColor:"#b59472",mount:"floor"},dining_set:{type:"dining_set",category:"dining_kitchen",name:"Dining Set",zh:"\u9910\u684C\u6905\u7EC4\u5408",dimensions:{width:1.6,depth:1.7,height:.82},subtypes:["4_seat","6_seat","round_4"],defaultColor:"#c39f78",mount:"floor"},kitchen_cabinet:{type:"kitchen_cabinet",category:"dining_kitchen",name:"Kitchen Cabinet",zh:"\u6A71\u67DC",dimensions:{width:2.2,depth:.62,height:.88},subtypes:["base","with_upper","tall","island"],defaultColor:"#eae5dc",mount:"floor"},fridge:{type:"fridge",category:"dining_kitchen",name:"Refrigerator",zh:"\u51B0\u7BB1",dimensions:{width:.72,depth:.7,height:1.92},subtypes:["standard","double_door","built_in"],defaultColor:"#d9d8d4",mount:"floor"},dishwasher:{type:"dishwasher",category:"dining_kitchen",name:"Dishwasher",zh:"\u6D17\u7897\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["built_in","freestanding"],defaultColor:"#dedcd6",mount:"floor"},stove:{type:"stove",category:"dining_kitchen",name:"Stove / Cooktop",zh:"\u7076\u53F0",dimensions:{width:.75,depth:.58,height:.88},subtypes:["cooktop_unit","range","induction"],defaultColor:"#2d2f33",mount:"floor"},sink:{type:"sink",category:"dining_kitchen",name:"Kitchen Sink",zh:"\u6C34\u69FD",dimensions:{width:.8,depth:.6,height:.88},subtypes:["single","double"],defaultColor:"#e6e3dc",mount:"floor"},toilet:{type:"toilet",category:"bathroom",name:"Toilet",zh:"\u9A6C\u6876",dimensions:{width:.4,depth:.66,height:.78},subtypes:["standard","wall_hung","smart"],defaultColor:"#f5f3ef",mount:"floor"},vanity:{type:"vanity",category:"bathroom",name:"Bathroom Vanity",zh:"\u6D17\u624B\u53F0",dimensions:{width:1,depth:.5,height:.85},subtypes:["single","double"],defaultColor:"#c4a27d",mount:"floor"},shower:{type:"shower",category:"bathroom",name:"Shower Enclosure",zh:"\u6DCB\u6D74\u623F",dimensions:{width:.95,depth:.95,height:2.05},subtypes:["corner","walk_in","alcove"],defaultColor:"#d8e3e1",mount:"floor"},bathtub:{type:"bathtub",category:"bathroom",name:"Bathtub",zh:"\u6D74\u7F38",dimensions:{width:1.68,depth:.78,height:.58},subtypes:["freestanding","built_in"],defaultColor:"#f6f4f0",mount:"floor"},washing_machine:{type:"washing_machine",category:"other",name:"Washing Machine",zh:"\u6D17\u8863\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load","stacked"],defaultColor:"#f1efea",mount:"floor"},dryer:{type:"dryer",category:"other",name:"Dryer",zh:"\u70D8\u5E72\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load"],defaultColor:"#eceae4",mount:"floor"},air_conditioner:{type:"air_conditioner",category:"other",name:"Air Conditioner",zh:"\u7A7A\u8C03",dimensions:{width:.92,depth:.24,height:.3},subtypes:["wall_split","floor_standing","ceiling_cassette"],defaultColor:"#f4f2ee",mount:"wall",defaultElevation:2.15},robot_vacuum:{type:"robot_vacuum",category:"other",name:"Robot Vacuum",zh:"\u626B\u5730\u673A\u5668\u4EBA",dimensions:{width:.4,depth:.44,height:.46},subtypes:["dock","compact"],defaultColor:"#eeece7",mount:"floor"},curtain:{type:"curtain",category:"other",name:"Curtain",zh:"\u7A97\u5E18",dimensions:{width:2,depth:.14,height:2.45},subtypes:["drapes","sheer","blinds"],defaultColor:"#ebe3d5",mount:"wall"},storage_cabinet:{type:"storage_cabinet",category:"other",name:"Storage Cabinet",zh:"\u50A8\u7269\u67DC",dimensions:{width:1,depth:.45,height:2.1},subtypes:["tall","shoe_cabinet","utility"],defaultColor:"#ece7de",mount:"floor"},stairs:{type:"stairs",category:"other",name:"Stairs",zh:"\u697C\u68AF",dimensions:{width:1,depth:2.8,height:2.8},subtypes:["straight","l_shaped"],defaultColor:"#d6cfc4",mount:"floor"}},a0={bed:"double_bed",coffeeTable:"coffee_table",diningSet:"dining_set",kitchen:"kitchen_cabinet",island:"kitchen_cabinet",tvStand:"tv_stand",tv_cabinet:"tv_stand",floorLamp:"floor_lamp",diningTable:"dining_table",diningChair:"dining_chair",washingMachine:"washing_machine",airConditioner:"air_conditioner",robotVacuum:"robot_vacuum",storageCabinet:"storage_cabinet",refrigerator:"fridge"};var Ou=["light","switch","climate","cover","sensor","binary_sensor","media_player","vacuum","camera","fan"];function Ki(i){return!i||typeof i!="string"?null:Object.hasOwn(c0,i)?i:Object.hasOwn(a0,i)?a0[i]:null}function Is(i){let t=Ki(i);return t?c0[t]:null}function ee(i,t=4){let e=10**t;return Math.round(i*e)/e}function yi(i,t){return Math.hypot(t[0]-i[0],t[1]-i[1])}function Ni(i,t,e=1e-4){return Math.abs(i[0]-t[0])<=e&&Math.abs(i[1]-t[1])<=e}function Bu(i){if(!Array.isArray(i)||i.length<3)return 0;let t=0;for(let e=0;e<i.length;e++){let[n,s]=i[e],[r,o]=i[(e+1)%i.length];t+=n*o-r*s}return t/2}function Th(i){return Math.abs(Bu(i))}function ku(i){let t=Ah(i);return t.length<3?t:Bu(t)<0?[...t].reverse():t}function Ah(i,t=1e-4){if(!Array.isArray(i))return[];let e=[];for(let n of i){if(!Array.isArray(n)||n.length!==2||!Number.isFinite(n[0])||!Number.isFinite(n[1]))continue;let s=e[e.length-1];(!s||!Ni(s,n,t))&&e.push([ee(n[0]),ee(n[1])])}for(;e.length>1&&Ni(e[0],e[e.length-1],t);)e.pop();return e}function Ps(i){let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let[r,o]of i)r<t&&(t=r),o<e&&(e=o),r>n&&(n=r),o>s&&(s=o);return{minX:t,minZ:e,maxX:n,maxZ:s,width:n-t,depth:s-e}}function ka(i){let t=Bu(i)*2;if(Math.abs(t)<1e-8){let s=Ps(i);return[(s.minX+s.maxX)/2,(s.minZ+s.maxZ)/2]}let e=0,n=0;for(let s=0;s<i.length;s++){let[r,o]=i[s],[a,l]=i[(s+1)%i.length],c=r*l-a*o;e+=(r+a)*c,n+=(o+l)*c}return[ee(e/(3*t)),ee(n/(3*t))]}function Bw(i,t,e,n,s=1e-6){let r=(u,d,f)=>(d[0]-u[0])*(f[1]-u[1])-(d[1]-u[1])*(f[0]-u[0]),o=(u,d,f)=>f[0]>=Math.min(u[0],d[0])-s&&f[0]<=Math.max(u[0],d[0])+s&&f[1]>=Math.min(u[1],d[1])-s&&f[1]<=Math.max(u[1],d[1])+s,a=r(e,n,i),l=r(e,n,t),c=r(i,t,e),h=r(i,t,n);if((a>s&&l<-s||a<-s&&l>s)&&(c>s&&h<-s||c<-s&&h>s))return!0;if(Math.abs(a)<=s&&Math.abs(l)<=s&&Math.abs(c)<=s&&Math.abs(h)<=s){let u=t[0]-i[0],d=t[1]-i[1],f=u*u+d*d;if(f<s*s)return!1;let m=((e[0]-i[0])*u+(e[1]-i[1])*d)/f,w=((n[0]-i[0])*u+(n[1]-i[1])*d)/f,p=Math.max(0,Math.min(m,w));return Math.min(1,Math.max(m,w))-p>s}return Math.abs(a)<=s&&o(e,n,i)?!Ni(i,e,s)&&!Ni(i,n,s):Math.abs(l)<=s&&o(e,n,t)?!Ni(t,e,s)&&!Ni(t,n,s):Math.abs(c)<=s&&o(i,t,e)?!Ni(e,i,s)&&!Ni(e,t,s):Math.abs(h)<=s&&o(i,t,n)?!Ni(n,i,s)&&!Ni(n,t,s):!1}function h0(i){let t=i.length;if(t<4)return!1;for(let e=0;e<t;e++){let n=i[e],s=i[(e+1)%t];for(let r=e+2;r<t;r++){if(e===0&&r===t-1)continue;let o=i[r],a=i[(r+1)%t];if(Bw(n,s,o,a))return!0}}return!1}function d0(i,t,e,n=.001){let s=Ls(i,t,e);return s.distance<=n&&s.t>=-1e-4&&s.t<=1+1e-4}function zn(i,t,e=!0,n=.001){if(!Array.isArray(t)||t.length<3)return!1;let[s,r]=i;if(e){for(let a=0;a<t.length;a++)if(d0(i,t[a],t[(a+1)%t.length],n))return!0}let o=!1;for(let a=0,l=t.length-1;a<t.length;l=a++){let[c,h]=t[a],[u,d]=t[l];h>r!=d>r&&s<(u-c)*(r-h)/(d-h+1e-15)+c&&(o=!o)}return o}function u0(i,t,e=.01){let n=Ps(i),s=Ps(t);if(n.maxX<=s.minX+e||s.maxX<=n.minX+e||n.maxZ<=s.minZ+e||s.maxZ<=n.minZ+e)return!1;for(let a of i)if(zn(a,t,!1)&&!uo(a,t,e))return!0;for(let a of t)if(zn(a,i,!1)&&!uo(a,i,e))return!0;for(let a=0;a<i.length;a++){let l=i[a],c=i[(a+1)%i.length],h=[(l[0]+c[0])/2,(l[1]+c[1])/2];if(zn(h,t,!1)&&!uo(h,t,e))return!0;for(let u=0;u<t.length;u++){let d=t[u],f=t[(u+1)%t.length];if(kw(l,c,d,f,e))return!0}}for(let a=0;a<t.length;a++){let l=t[a],c=t[(a+1)%t.length],h=[(l[0]+c[0])/2,(l[1]+c[1])/2];if(zn(h,i,!1)&&!uo(h,i,e))return!0}let r=ka(i);if(zn(r,t,!1)&&!uo(r,t,e))return!0;let o=ka(t);return!!(zn(o,i,!1)&&!uo(o,i,e))}function uo(i,t,e=.01){for(let n=0;n<t.length;n++)if(d0(i,t[n],t[(n+1)%t.length],e))return!0;return!1}function kw(i,t,e,n,s=1e-4){let r=(h,u,d)=>(u[0]-h[0])*(d[1]-h[1])-(u[1]-h[1])*(d[0]-h[0]),o=r(e,n,i),a=r(e,n,t),l=r(i,t,e),c=r(i,t,n);return(o>s&&a<-s||o<-s&&a>s)&&(l>s&&c<-s||l<-s&&c>s)}function Ls(i,t,e){let n=e[0]-t[0],s=e[1]-t[1],r=n*n+s*s;if(r<1e-12)return{point:[t[0],t[1]],t:0,rawT:0,distance:yi(i,t),along:0,length:0};let o=Math.sqrt(r),a=((i[0]-t[0])*n+(i[1]-t[1])*s)/r,l=Math.max(0,Math.min(1,a)),c=[t[0]+n*l,t[1]+s*l];return{point:c,t:l,rawT:a,distance:yi(i,c),along:l*o,length:o}}function zu(i,t){let e=t[0]-i[0],n=t[1]-i[1],s=Math.hypot(e,n);if(s<1e-9)return null;let r=e/s,o=n/s;(r<-1e-7||Math.abs(r)<=1e-7&&o<0)&&(r=-r,o=-o);let a=-o,l=r,c=a*i[0]+l*i[1],h=r*i[0]+o*i[1],u=r*t[0]+o*t[1];return{ux:r,uz:o,nx:a,nz:l,d:c,tMin:Math.min(h,u),tMax:Math.max(h,u),angleDeg:Math.round(Math.atan2(o,r)*180/Math.PI*10)/10}}function Hu(i,t){return[ee(i.nx*i.d+i.ux*t),ee(i.nz*i.d+i.uz*t)]}function f0(i,t,e,n=0){let s=n*Math.PI/180,r=Math.cos(s),o=Math.sin(s),a=t/2,l=e/2;return[[-a,-l],[a,-l],[a,l],[-a,l]].map(([h,u])=>[ee(i[0]+h*r+u*o),ee(i[1]-h*o+u*r)])}function Rh([i,t,e,n]){return[[ee(i),ee(t)],[ee(i+e),ee(t)],[ee(i+e),ee(t+n)],[ee(i),ee(t+n)]]}var p0=.2,Hw=.12,Vw=.1,Gw=.28,Ww=2.8,m0=.6,Xw=.03,qw=.12;function $w(i,t,e){let n=[];function s(a){for(let c of n){let h=Math.abs(c.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h<=m0&&Math.abs(c.line.d-a.d)<=Xw)return c}let l={line:a,edges:[]};return n.push(l),l}for(let a of i){let l=a.polygon;if(!Array.isArray(l)||l.length<3)continue;let c=new Set(a.openSides||[]);for(let h=0;h<l.length;h++){let u=l[h],d=l[(h+1)%l.length],f=yi(u,d);if(f<.02)continue;let m=zu(u,d);if(!m)continue;let w=s(m),p=d[0]-u[0],b=(d[1]-u[1])/f,v=-p/f;w.edges.push({roomId:a.id,roomType:a.type||"other",edgeIndex:h,tMin:m.tMin,tMax:m.tMax,outX:b,outZ:v,open:c.has(h),wallMaterial:a.wallMaterial||"warm_white",ceilingHeight:a.ceilingHeight||t})}}let r=[],o=1;for(let a of n){let l=[];for(let u of a.edges)l.push(u.tMin,u.tMax);l.sort((u,d)=>u-d);let c=[];for(let u of l)(!c.length||u-c[c.length-1]>.015)&&c.push(u);let h=[];for(let u=0;u<c.length-1;u++){let d=c[u],f=c[u+1];if(f-d<.02)continue;let m=(d+f)/2,w=a.edges.filter(g=>g.tMin<=m+1e-4&&g.tMax>=m-1e-4);if(!w.length)continue;let p=[...new Set(w.map(g=>g.roomId))].sort(),x=p.length>1,b=w.every(g=>g.open),v=!x&&w[0].roomType==="balcony",_=x?"interior":"exterior";b?_="open":v&&(_="railing");let M={t0:d,t1:f,rooms:p,kind:_,outwardNormal:x?null:[ee(w[0].outX,5),ee(w[0].outZ,5)],thickness:_==="exterior"?p0:_==="railing"?.1:Hw,height:_==="railing"?1.05:x?e??t:t,material:w[0].wallMaterial||"warm_white"},S=h[h.length-1];S&&Math.abs(S.t1-M.t0)<.015&&S.kind===M.kind&&S.rooms.join(",")===M.rooms.join(",")&&S.material===M.material?S.t1=M.t1:h.push(M)}for(let u of h){let d=Hu(a.line,u.t0),f=Hu(a.line,u.t1),w=`wall_${u.rooms.join("_")}_${o++}`;r.push({id:w,start:d,end:f,length:ee(yi(d,f)),thickness:u.thickness,height:u.height,kind:u.kind,material:u.material,rooms:u.rooms,outwardNormal:u.outwardNormal,derived:!0,line:a.line,t0:u.t0,t1:u.t1})}}return r}function Yw(i,t,e){let n=i.map(r=>({...r})),s=new Map(n.map(r=>[r.id,r]));for(let r of t||[]){if(!r||!Array.isArray(r.start)||!Array.isArray(r.end))continue;let o=yi(r.start,r.end);if(o<.02)continue;if(r.id&&s.has(r.id)){let c=s.get(r.id);r.thickness!=null&&(c.thickness=r.thickness),r.height!=null&&(c.height=r.height),r.kind!=null&&(c.kind=r.kind),r.material!=null&&(c.material=r.material),r.confidence!=null&&(c.confidence=r.confidence),r.estimated!=null&&(c.estimated=r.estimated),r.uncertain!=null&&(c.uncertain=r.uncertain),r.notes!=null&&(c.notes=r.notes),c.overridden=!0;continue}let a=zu(r.start,r.end),l=!1;if(a&&r.kind!=="partition")for(let c of n){let h=Math.abs(c.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h>m0||Math.abs(c.line.d-a.d)>.05)continue;let u=Math.max(c.t0,a.tMin),f=Math.min(c.t1,a.tMax)-u;f>.15&&f>=Math.min(c.length,o)*.5&&(r.id&&!s.has(r.id)&&(s.delete(c.id),c.id=r.id,s.set(c.id,c)),r.thickness!=null&&(c.thickness=r.thickness),r.height!=null&&(c.height=r.height),r.kind!=null&&(c.kind=r.kind),r.material!=null&&(c.material=r.material),r.confidence!=null&&(c.confidence=r.confidence),r.estimated!=null&&(c.estimated=r.estimated),r.uncertain!=null&&(c.uncertain=r.uncertain),r.notes!=null&&(c.notes=r.notes),c.overridden=!0,l=!0)}if(!l){let c=r.id||`wall_custom_${n.length+1}`,h=r.kind||"partition",u={id:c,start:[ee(r.start[0]),ee(r.start[1])],end:[ee(r.end[0]),ee(r.end[1])],length:ee(o),thickness:r.thickness??(h==="exterior"?p0:h==="load_bearing"?.24:Vw),height:r.height??(h==="railing"?1.05:e),kind:h,material:r.material||"warm_white",rooms:Array.isArray(r.rooms)?[...r.rooms]:[],outwardNormal:null,derived:!1,line:a,t0:a?.tMin??0,t1:a?.tMax??o,...r.confidence!=null?{confidence:r.confidence}:{},...r.estimated!=null?{estimated:r.estimated}:{},...r.uncertain!=null?{uncertain:r.uncertain}:{},...r.notes!=null?{notes:r.notes}:{}};n.push(u),s.set(c,u)}}return n}function Zw(i,t,e){let n=new Map(t.map(r=>[r.id,r])),s=[];for(let r=0;r<(i||[]).length;r++){let o=i[r];if(!o)continue;let a=o.kind||(o.type==="window"?"window":o.type==="open"?"opening":"door"),l=a==="window"?o.subtype==="floor_to_ceiling"?.1:o.subtype==="bay"?.5:.85:0,c=a==="window"?o.subtype==="floor_to_ceiling"?Math.min(2.45,e-.15):1.45:a==="door"?o.subtype==="balcony_sliding"?Math.min(2.35,e-.15):2.1:Math.min(2.35,e-.1),h=o.sillHeight??o.sill??l,u=o.height??(o.head!=null?Math.max(.3,o.head-h):c),d=o.wallId?n.get(o.wallId):null,f=o.offset,m=o.width,w=o.from,p=o.to;if(Array.isArray(w)&&Array.isArray(p)){let x=yi(w,p),b=[(w[0]+p[0])/2,(w[1]+p[1])/2];if(!d){let v=null,_=1/0;for(let M of t){let S=Ls(w,M.start,M.end),g=Ls(p,M.start,M.end),y=Ls(b,M.start,M.end),E=Math.max(S.distance,g.distance,y.distance),R=Math.abs(g.along-S.along);E<=qw&&R>=x*.5&&E<_&&(_=E,v=M)}d=v}if(d){let v=Ls(w,d.start,d.end),_=Ls(p,d.start,d.end),M=Math.min(v.along,_.along),S=Math.max(v.along,_.along);f=ee(M),m=ee(Math.max(.05,S-M)),w=[ee(d.start[0]+(d.end[0]-d.start[0])/d.length*M),ee(d.start[1]+(d.end[1]-d.start[1])/d.length*M)],p=[ee(d.start[0]+(d.end[0]-d.start[0])/d.length*S),ee(d.start[1]+(d.end[1]-d.start[1])/d.length*S)]}}else if(d&&Number.isFinite(f)&&Number.isFinite(m)&&d.length>1e-4){let x=Math.max(0,Math.min(d.length,f)),b=Math.max(x,Math.min(d.length,f+m)),v=(d.end[0]-d.start[0])/d.length,_=(d.end[1]-d.start[1])/d.length;w=[ee(d.start[0]+v*x),ee(d.start[1]+_*x)],p=[ee(d.start[0]+v*b),ee(d.start[1]+_*b)]}s.push({...o,id:o.id||`${a}_${r+1}`,kind:a,subtype:o.subtype||(a==="door"?"single":a==="window"?"standard":"open_passage"),wallId:d?d.id:o.wallId||null,offset:Number.isFinite(f)?ee(f):null,width:Number.isFinite(m)?ee(m):Array.isArray(w)&&Array.isArray(p)?ee(yi(w,p)):.9,from:Array.isArray(w)?[ee(w[0]),ee(w[1])]:null,to:Array.isArray(p)?[ee(p[0]),ee(p[1])]:null,sillHeight:ee(h),height:ee(u),hostAttached:!!d})}return s}function Ds(i){if(!i||typeof i!="object"||Array.isArray(i))throw new Error("Floor plan must be a JSON object");let t=0,e=(i.floors||[]).map((r,o)=>{let a=Number.isFinite(r.height)&&r.height>0?r.height:Ww,l=Number.isFinite(r.slabThickness)&&r.slabThickness>0?r.slabThickness:Gw,c=Number.isFinite(r.elevation)?r.elevation:t;t=c+a+l;let h=(r.rooms||[]).map(v=>{let _=Array.isArray(v.polygon)?v.polygon:Array.isArray(v.rect)?Rh(v.rect):[],M=ku(_),S=M.length>=3?Ps(M):{minX:0,minZ:0,maxX:0,maxZ:0,width:0,depth:0},g=ee(Th(M),2),y=M.length>=3?ka(M):[0,0];return{...v,id:v.id,name:v.name||v.id,type:v.type||"other",polygon:M,floorMaterial:v.floorMaterial||"light_oak",wallMaterial:v.wallMaterial||"warm_white",ceilingHeight:v.ceilingHeight??a,bounds:S,area:g,centroid:y}}),u=$w(h,a,r.interiorWallHeight),d=Yw(u,r.walls,a),f=Zw(r.openings,d,a),m=(r.furniture||[]).map((v,_)=>{let M=Ki(v.type)||v.type,S=Is(M),g={width:v.dimensions?.width??S?.dimensions.width??.8,depth:v.dimensions?.depth??S?.dimensions.depth??.6,height:v.dimensions?.height??S?.dimensions.height??.75},y=v.roomId||null;if(!y&&Array.isArray(v.position)){let E=h.find(R=>zn(v.position,R.polygon,!0,.02));E&&(y=E.id)}return{...v,id:v.id||`furn_${_+1}`,type:M,subtype:v.subtype||S?.subtypes?.[0]||"standard",name:v.name||S?.name||M,roomId:y,position:Array.isArray(v.position)?[ee(v.position[0]),ee(v.position[1])]:[0,0],elevation:v.elevation??S?.defaultElevation??0,rotation:Number.isFinite(v.rotation)?v.rotation:0,dimensions:g,color:v.color||S?.defaultColor||"#d6cab8"}}),w=(r.deviceAnchors||[]).map((v,_)=>({...v,id:v.id||`anchor_${_+1}`,name:v.name||v.id||`Device ${_+1}`,kind:v.kind||"light",subtype:v.subtype||(v.kind==="light"?"ceiling":"standard"),position:Array.isArray(v.position)?[ee(v.position[0]),ee(v.position[1])]:[0,0],elevation:v.elevation??(v.kind==="light"?Math.max(1.8,a-.15):1.2),rotation:Number.isFinite(v.rotation)?v.rotation:0,capabilities:Array.isArray(v.capabilities)?[...v.capabilities]:[]})),p=[...h.flatMap(v=>v.polygon),...d.flatMap(v=>[v.start,v.end])],x=p.length?Ps(p):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5},b=ee(h.reduce((v,_)=>v+_.area,0),2);return{...r,id:r.id||`floor_${o+1}`,name:r.name||`Floor ${o+1}`,levelIndex:r.levelIndex??o,elevation:ee(c),height:ee(a),interiorWallHeight:r.interiorWallHeight??null,slabThickness:ee(l),rooms:h,walls:d,openings:f,furniture:m,deviceAnchors:w,bounds:x,totalArea:b}}),n=e.flatMap(r=>[[r.bounds.minX,r.bounds.minZ],[r.bounds.maxX,r.bounds.maxZ]]),s=n.length?Ps(n):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5};return{schemaVersion:i.schemaVersion||"1.0",id:i.id||"home",name:i.name||"Home",units:i.units||"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:i.coordinateSystem?.northAngle??0,...i.coordinateSystem||{}},theme:i.theme||"natural",camera:{azimuth:i.camera?.azimuth??32,elevation:i.camera?.elevation??48,zoom:i.camera?.zoom??1,mode:i.camera?.mode??"isometric",...i.camera?.target?{target:i.camera.target}:{}},materials:Array.isArray(i.materials)?[...i.materials]:[],floors:e,metadata:{revision:0,scaleCalibrated:!1,estimatedDimensions:!1,uncertainItems:[],assumptions:[],...i.metadata||{}},bounds:s,totalArea:ee(e.reduce((r,o)=>r+o.totalArea,0),2)}}function g0(i){return!!(i&&typeof i=="object"&&i.schemaVersion==="1.0"&&Array.isArray(i.floors))}var x0=/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/,Jw=/^#[0-9a-fA-F]{6}$/;function y0(i,t,e,n,s,r=null){return{severity:i,code:t,path:e,...r?{objectId:r}:{},message:n,suggestion:s}}function lr(i){return Array.isArray(i)&&i.length===2&&Number.isFinite(i[0])&&Number.isFinite(i[1])&&Math.abs(i[0])<=We.maxCoordinateAbs&&Math.abs(i[1])<=We.maxCoordinateAbs}function za(i){let t=[],e=(d,f,m,w,p)=>t.push(y0("error",d,f,m,w,p)),n=(d,f,m,w,p)=>t.push(y0("warning",d,f,m,w,p));if(!i||typeof i!="object"||Array.isArray(i))return e("INVALID_ROOT","$","Floor plan must be a JSON object.",'Provide a valid JSON object matching schemaVersion "1.0".'),Ch(t,null);if(i.schemaVersion!=="1.0"&&e("INVALID_SCHEMA_VERSION","$.schemaVersion",`Expected schemaVersion "${"1.0"}", got ${JSON.stringify(i.schemaVersion)}.`,`Set "schemaVersion": "${"1.0"}".`),(typeof i.id!="string"||!x0.test(i.id))&&e("INVALID_ID","$.id",`Invalid home id "${i.id}".`,"Use 1\u201364 alphanumeric, underscore, dot, or hyphen characters starting with a letter or digit."),i.units!=="m"&&e("INVALID_UNITS","$.units",`Units must be "m" (meters), got ${JSON.stringify(i.units)}.`,'Convert all dimensions and coordinates to meters and set "units": "m".'),i.theme!=null&&!Cu.includes(i.theme)&&e("INVALID_THEME","$.theme",`Unknown theme "${i.theme}".`,`Use one of: ${Cu.join(", ")}.`),!Array.isArray(i.floors)||i.floors.length===0)return e("MISSING_FLOORS","$.floors",'Plan must include at least one floor in "floors".',"Add at least one floor with id, name, height, and rooms."),Ch(t,null);i.floors.length>We.maxFloors&&e("LIMIT_EXCEEDED","$.floors",`Too many floors (${i.floors.length} > ${We.maxFloors}).`,`Keep floor count <= ${We.maxFloors}.`);let s=new Map,r=(d,f,m)=>typeof d!="string"||!x0.test(d)?(e("INVALID_ID",f,`${m} has invalid id ${JSON.stringify(d)}.`,"Provide a valid unique ID matching ^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$."),!1):s.has(d)?(e("DUPLICATE_ID",f,`Duplicate id "${d}" (already used at ${s.get(d)}).`,"Rename one of the objects so every ID is unique across the plan.",d),!1):(s.set(d,f),!0),o=0,a=0,l=0,c=0,h=0;for(let d=0;d<i.floors.length;d++){let f=i.floors[d],m=`$.floors[${d}]`;if(!f||typeof f!="object"){e("INVALID_FLOOR",m,"Floor entry must be an object.","Provide an object with id, name, height, and rooms.");continue}r(f.id,`${m}.id`,"Floor"),(typeof f.name!="string"||!f.name.trim())&&e("MISSING_NAME",`${m}.name`,`Floor "${f.id}" is missing a name.`,'Set a human-readable floor name (e.g. "\u4E00\u5C42" or "Ground Floor").',f.id),(!Number.isFinite(f.height)||f.height<We.minWallHeight||f.height>We.maxWallHeight)&&e("INVALID_FLOOR_HEIGHT",`${m}.height`,`Floor "${f.id}" height (${f.height}m) is outside valid range [${We.minWallHeight}, ${We.maxWallHeight}]m.`,"Set a realistic ceiling height in meters (typically 2.6\u20133.2m).",f.id);let w=Array.isArray(f.rooms)?f.rooms:[],p=Array.isArray(f.walls)?f.walls:[],x=Array.isArray(f.openings)?f.openings:[],b=Array.isArray(f.furniture)?f.furniture:[],v=Array.isArray(f.deviceAnchors)?f.deviceAnchors:[];o+=w.length,a+=p.length,l+=x.length,c+=b.length,h+=v.length,w.length===0&&n("EMPTY_FLOOR",`${m}.rooms`,`Floor "${f.id}" has no rooms yet.`,"Add at least one room polygon to this floor.",f.id);let _=new Set,M=[];for(let S=0;S<w.length;S++){let g=w[S],y=`${m}.rooms[${S}]`;if(!g||typeof g!="object"){e("INVALID_ROOM",y,"Room entry must be an object.","Provide a room with id, name, and polygon.");continue}if(r(g.id,`${y}.id`,"Room")&&_.add(g.id),(typeof g.name!="string"||!g.name.trim())&&e("MISSING_NAME",`${y}.name`,`Room "${g.id}" is missing a name.`,'Set a room name (e.g. "\u5BA2\u5385" or "Living Room").',g.id),g.type!=null&&!Iu.includes(g.type)&&n("UNKNOWN_ROOM_TYPE",`${y}.type`,`Room "${g.id}" has unrecognized type "${g.type}".`,`Use one of: ${Iu.join(", ")}.`,g.id),!Array.isArray(g.polygon)||g.polygon.length<3){e("INVALID_POLYGON",`${y}.polygon`,`Room "${g.id}" must have a polygon with at least 3 [x, z] points.`,"Provide polygon: [[x1,z1],[x2,z2],[x3,z3],...].",g.id);continue}if(g.polygon.length>We.maxPolygonVertices){e("LIMIT_EXCEEDED",`${y}.polygon`,`Room "${g.id}" polygon has ${g.polygon.length} vertices (max ${We.maxPolygonVertices}).`,"Simplify the room polygon.",g.id);continue}let E=g.polygon.findIndex(F=>!lr(F));if(E!==-1){e("INVALID_COORDINATE",`${y}.polygon[${E}]`,`Room "${g.id}" has invalid or out-of-range coordinate at vertex ${E}.`,`Use finite [x, z] meters within \xB1${We.maxCoordinateAbs}m.`,g.id);continue}let R=Ah(g.polygon);if(R.length<3){e("DEGENERATE_POLYGON",`${y}.polygon`,`Room "${g.id}" has fewer than 3 distinct vertices.`,"Remove duplicate points and specify a valid closed polygon.",g.id);continue}if(R.length<g.polygon.length&&n("DUPLICATE_VERTICES",`${y}.polygon`,`Room "${g.id}" contains consecutive duplicate vertices.`,"Run repair_plan or remove repeated vertices.",g.id),h0(R)){e("SELF_INTERSECTING_POLYGON",`${y}.polygon`,`Room "${g.id}" polygon is self-intersecting.`,"Order vertices cleanly around the room perimeter without crossing edges.",g.id);continue}let P=Th(R);if(P<.25){e("DEGENERATE_AREA",`${y}.polygon`,`Room "${g.id}" area is too small (${ee(P,3)} m\xB2).`,"Verify coordinates are in meters (not millimeters or centimeters) and check polygon vertices.",g.id);continue}P>400&&n("UNUSUAL_ROOM_SIZE",`${y}.polygon`,`Room "${g.id}" area is unusually large (${ee(P,1)} m\xB2).`,"Double-check units are in meters rather than millimeters or centimeters.",g.id),M.push({room:g,poly:R,path:y})}for(let S=0;S<M.length;S++)for(let g=S+1;g<M.length;g++)u0(M[S].poly,M[g].poly,.02)&&e("OVERLAPPING_ROOMS",M[g].path,`Rooms "${M[S].room.id}" and "${M[g].room.id}" overlap in floor area.`,"Adjust room polygons so adjacent rooms share boundary edges without overlapping interiors.",M[g].room.id);for(let S=0;S<p.length;S++){let g=p[S],y=`${m}.walls[${S}]`;if(!g||typeof g!="object"){e("INVALID_WALL",y,"Wall entry must be an object.","Provide id, start, and end.");continue}if(r(g.id,`${y}.id`,"Wall"),!lr(g.start)||!lr(g.end)){e("INVALID_COORDINATE",y,`Wall "${g.id}" requires valid [x, z] start and end points.`,"Provide numeric [x, z] coordinates in meters.",g.id);continue}let E=yi(g.start,g.end);E<.05&&e("DEGENERATE_WALL",y,`Wall "${g.id}" is too short (${ee(E,3)}m).`,"Remove zero-length wall or verify start/end coordinates.",g.id),g.thickness!=null&&(!Number.isFinite(g.thickness)||g.thickness<We.minWallThickness||g.thickness>We.maxWallThickness)&&e("INVALID_WALL_THICKNESS",`${y}.thickness`,`Wall "${g.id}" thickness ${g.thickness}m is outside [${We.minWallThickness}, ${We.maxWallThickness}]m.`,"Use typical thickness 0.10\u20130.24m.",g.id),g.kind!=null&&!Pu.includes(g.kind)&&e("INVALID_WALL_KIND",`${y}.kind`,`Wall "${g.id}" has unknown kind "${g.kind}".`,`Use one of: ${Pu.join(", ")}.`,g.id)}for(let S=0;S<x.length;S++){let g=x[S],y=`${m}.openings[${S}]`;if(!g||typeof g!="object"){e("INVALID_OPENING",y,"Opening entry must be an object.","Provide id, kind, and either (wallId, offset, width) or (from, to).");continue}r(g.id,`${y}.id`,"Opening"),Lu.includes(g.kind)||e("INVALID_OPENING_KIND",`${y}.kind`,`Opening "${g.id}" has invalid kind "${g.kind}".`,`Use one of: ${Lu.join(", ")}.`,g.id),g.kind==="door"&&g.subtype&&!Du.includes(g.subtype)&&n("UNKNOWN_SUBTYPE",`${y}.subtype`,`Door "${g.id}" has unknown subtype "${g.subtype}".`,`Use one of: ${Du.join(", ")}.`,g.id),g.kind==="window"&&g.subtype&&!Nu.includes(g.subtype)&&n("UNKNOWN_SUBTYPE",`${y}.subtype`,`Window "${g.id}" has unknown subtype "${g.subtype}".`,`Use one of: ${Nu.join(", ")}.`,g.id),g.kind==="opening"&&g.subtype&&!Uu.includes(g.subtype)&&n("UNKNOWN_SUBTYPE",`${y}.subtype`,`Opening "${g.id}" has unknown subtype "${g.subtype}".`,`Use one of: ${Uu.join(", ")}.`,g.id);let E=typeof g.wallId=="string"&&Number.isFinite(g.offset)&&Number.isFinite(g.width),R=lr(g.from)&&lr(g.to);!E&&!R&&e("OPENING_LOCATION_MISSING",y,`Opening "${g.id}" must specify either (wallId, offset, width) or (from, to).`,'Provide "from": [x1,z1] and "to": [x2,z2] along a wall, or wallId + offset + width.',g.id)}for(let S=0;S<b.length;S++){let g=b[S],y=`${m}.furniture[${S}]`;if(!g||typeof g!="object"){e("INVALID_FURNITURE",y,"Furniture entry must be an object.","Provide id, type, and position.");continue}if(r(g.id,`${y}.id`,"Furniture"),Ki(g.type)||n("UNKNOWN_FURNITURE_TYPE",`${y}.type`,`Furniture "${g.id}" uses non-catalog type "${g.type}".`,"Call get_furniture_catalog to see supported parametric furniture types.",g.id),lr(g.position)||e("INVALID_COORDINATE",`${y}.position`,`Furniture "${g.id}" needs valid [x, z] position.`,"Provide [x, z] coordinates in meters inside its room.",g.id),g.roomId&&!_.has(g.roomId)&&e("UNKNOWN_ROOM_REF",`${y}.roomId`,`Furniture "${g.id}" references unknown room "${g.roomId}" on floor "${f.id}".`,`Use an existing room ID on floor "${f.id}" or omit roomId for automatic detection.`,g.id),g.color&&!Jw.test(g.color)&&e("INVALID_COLOR",`${y}.color`,`Furniture "${g.id}" color "${g.color}" must be a 6-digit hex color.`,'Use "#rrggbb" format (e.g. "#efe6d5").',g.id),g.dimensions)for(let E of["width","depth","height"]){let R=g.dimensions[E];R!=null&&(!Number.isFinite(R)||R<=0||R>20)&&e("INVALID_DIMENSIONS",`${y}.dimensions.${E}`,`Furniture "${g.id}" ${E} (${R}m) is invalid.`,"Specify positive dimensions in meters.",g.id)}}for(let S=0;S<v.length;S++){let g=v[S],y=`${m}.deviceAnchors[${S}]`;if(!g||typeof g!="object"){e("INVALID_ANCHOR",y,"Device anchor must be an object.","Provide id, name, kind, roomId, position.");continue}r(g.id,`${y}.id`,"DeviceAnchor"),Ou.includes(g.kind)||e("INVALID_ANCHOR_KIND",`${y}.kind`,`DeviceAnchor "${g.id}" has invalid kind "${g.kind}".`,`Use one of: ${Ou.join(", ")}.`,g.id),_.has(g.roomId)||e("UNKNOWN_ROOM_REF",`${y}.roomId`,`DeviceAnchor "${g.id}" references unknown room "${g.roomId}".`,"Set roomId to a valid room on this floor.",g.id),lr(g.position)||e("INVALID_COORDINATE",`${y}.position`,`DeviceAnchor "${g.id}" needs valid [x, z] position.`,"Provide [x, z] meters.",g.id)}}o>We.maxRooms&&e("LIMIT_EXCEEDED","$.floors",`Total rooms (${o}) exceeds limit ${We.maxRooms}.`,"Reduce room count."),a>We.maxWalls&&e("LIMIT_EXCEEDED","$.floors",`Total explicit walls (${a}) exceeds limit ${We.maxWalls}.`,"Reduce explicit wall count."),l>We.maxOpenings&&e("LIMIT_EXCEEDED","$.floors",`Total openings (${l}) exceeds limit ${We.maxOpenings}.`,"Reduce opening count."),c>We.maxFurniture&&e("LIMIT_EXCEEDED","$.floors",`Total furniture (${c}) exceeds limit ${We.maxFurniture}.`,"Reduce furniture count."),h>We.maxDeviceAnchors&&e("LIMIT_EXCEEDED","$.floors",`Total device anchors (${h}) exceeds limit ${We.maxDeviceAnchors}.`,"Reduce anchor count.");let u=null;try{u=Ds(i)}catch(d){return e("NORMALIZATION_FAILED","$",`Could not build geometric model: ${d.message}`,"Fix structural errors above first."),Ch(t,null)}for(let d=0;d<u.floors.length;d++){let f=u.floors[d],m=`$.floors[${d}]`,w=new Map(f.walls.map(b=>[b.id,b])),p=new Map(f.rooms.map(b=>[b.id,b])),x=new Map;for(let b=0;b<f.openings.length;b++){let v=f.openings[b],_=`${m}.openings[${b}]`;if(!v.hostAttached||!v.wallId||!w.has(v.wallId)){e("OPENING_ORPHANED",_,`Opening "${v.id}" does not lie on any wall on floor "${f.id}".`,'Move opening "from"/"to" coordinates onto an existing room boundary or wall, or run repair_plan to snap it.',v.id);continue}let M=w.get(v.wallId);v.width<.3&&e("OPENING_TOO_NARROW",_,`Opening "${v.id}" width (${v.width}m) is smaller than 0.3m.`,"Increase width to realistic dimensions (doors ~0.8\u20131.8m, windows ~0.6\u20133.0m).",v.id),(v.offset<-.02||v.offset+v.width>M.length+.02)&&e("OPENING_OUT_OF_WALL",_,`Opening "${v.id}" ([${v.offset}, ${ee(v.offset+v.width)}]m) extends past host wall "${M.id}" (length ${M.length}m).`,`Adjust offset and width so 0 <= offset and offset + width <= ${M.length}.`,v.id);let S=v.sillHeight+v.height;S>M.height+.05&&e("OPENING_EXCEEDS_WALL_HEIGHT",_,`Opening "${v.id}" top (${ee(S)}m = sill ${v.sillHeight}m + height ${v.height}m) exceeds wall height (${M.height}m).`,`Reduce opening height or sillHeight so sillHeight + height <= ${M.height}m.`,v.id),x.has(M.id)||x.set(M.id,[]),x.get(M.id).push({o:v,oPath:_})}for(let[b,v]of x){v.sort((_,M)=>_.o.offset-M.o.offset);for(let _=0;_<v.length-1;_++){let M=v[_],S=v[_+1];M.o.offset+M.o.width>S.o.offset+.02&&e("OVERLAPPING_OPENINGS",S.oPath,`Openings "${M.o.id}" and "${S.o.id}" overlap on wall "${b}".`,"Separate their positions or adjust their widths so they do not intersect.",S.o.id)}}for(let b=0;b<f.furniture.length;b++){let v=f.furniture[b],_=`${m}.furniture[${b}]`,M=Is(v.type),S=v.roomId?p.get(v.roomId):f.rooms.find(R=>zn(v.position,R.polygon,!0,.05));if(!S){e("FURNITURE_OUT_OF_BOUNDS",_,`Furniture "${v.id}" at [${v.position[0]}, ${v.position[1]}] is outside all rooms on floor "${f.id}".`,"Move the furniture inside its target room polygon or run repair_plan.",v.id);continue}let g=M?.mount==="wall"||M?.mount==="wall_or_surface"?.16:.08;if(!zn(v.position,S.polygon,!0,g)){e("FURNITURE_OUTSIDE_ASSIGNED_ROOM",_,`Furniture "${v.id}" center [${v.position[0]}, ${v.position[1]}] lies outside assigned room "${S.id}".`,`Move "${v.id}" inside room "${S.id}" or update its roomId.`,v.id);continue}let E=f0(v.position,v.dimensions.width,v.dimensions.depth,v.rotation).filter(R=>!zn(R,S.polygon,!0,.12)).length;E>0&&n("FURNITURE_PROTRUDES_WALL",_,`Furniture "${v.id}" (${v.dimensions.width}\xD7${v.dimensions.depth}m) extends slightly beyond room "${S.id}" boundary (${E}/4 corners).`,`Nudge "${v.id}" inward from the wall or reduce its dimensions.`,v.id)}for(let b=0;b<f.deviceAnchors.length;b++){let v=f.deviceAnchors[b],_=p.get(v.roomId);_&&!zn(v.position,_.polygon,!0,.15)&&n("ANCHOR_OUTSIDE_ROOM",`${m}.deviceAnchors[${b}]`,`DeviceAnchor "${v.id}" at [${v.position[0]}, ${v.position[1]}] is outside room "${_.id}".`,`Move anchor inside room "${_.id}" or update roomId.`,v.id)}}return Ch(t,u)}function Ch(i,t){let e=i.filter(s=>s.severity==="error"),n=i.filter(s=>s.severity==="warning");return{valid:e.length===0,errorCount:e.length,warningCount:n.length,errors:e,warnings:n,issues:i,stats:t?{floors:t.floors.length,rooms:t.floors.reduce((s,r)=>s+r.rooms.length,0),walls:t.floors.reduce((s,r)=>s+r.walls.length,0),sharedWalls:t.floors.reduce((s,r)=>s+r.walls.filter(o=>o.rooms.length>1).length,0),openings:t.floors.reduce((s,r)=>s+r.openings.length,0),furniture:t.floors.reduce((s,r)=>s+r.furniture.length,0),deviceAnchors:t.floors.reduce((s,r)=>s+r.deviceAnchors.length,0),totalAreaM2:t.totalArea}:null,normalized:t}}var Kw=new Set(["__proto__","constructor","prototype"]);function fo(i,t=0){if(t>24)throw new Error("Input nesting depth exceeds maximum allowed limit (24).");if(i===null||typeof i!="object")return i;if(Array.isArray(i))return i.map(n=>fo(n,t+1));let e={};for(let[n,s]of Object.entries(i))Kw.has(n)||n==="link"||n==="tuya"||n==="stream"||n==="bindings"||(e[n]=fo(s,t+1));return e}function Ih(i){let t=za(fo(i));if(!t.valid)throw Error("Invalid v1 floor plan: "+t.errors.map(o=>o.message).join("; "));let e=t.normalized,n=e.floors.map(o=>({id:o.id,name:o.name,wallHeight:o.height,elevation:o.elevation,bounds:o.bounds})),s=e.floors.flatMap(o=>o.rooms.map(a=>({id:a.id,name:a.name,level:o.id,x:a.bounds.minX,z:a.bounds.minZ,w:a.bounds.width,d:a.bounds.depth,floor:a.floorMaterial}))),r=e.floors.flatMap(o=>(o.deviceAnchors||[]).filter(a=>a.kind==="light").map(a=>({id:a.id,name:a.name||a.id,room:a.roomId,type:a.subtype||"ceiling",pos:a.position,y:a.elevation,rot:a.rotation??0,level:o.id,outlet:!1,capabilities:[...new Set([...a.capabilities||[],"brightness"])]})));return{name:e.name,levels:n,rooms:s,lights:r,furniture:e.floors.flatMap(o=>o.furniture),bounds:e.bounds,v1:e}}function Ph({model:i,demo:t=!1,initialBrightness:e}){let n=new Set,s=Object.create(null);for(let o of i.lights){let a=t?e?.get(o.id):void 0;s[o.id]={available:t,on:a!==void 0,dimmable:t,color:o.color??null,brightness:a??.8,temp:3e3}}function r(o,a){if(s[o]){Object.assign(s[o],a);for(let l of n)l({type:"light",id:o})}}return{state:{lights:s,festive:!1},on(o){return n.add(o),()=>n.delete(o)},update:r,simulate(o,a){!t||!s[o]||a!==void 0&&(!Number.isInteger(a)||a<1||a>100)||r(o,a===void 0?{on:!s[o].on}:{on:!0,brightness:a/100})}}}function cr({model:i,links:t,demo:e},n,s){let r=new Set;return i.lights.filter(o=>{if(n&&o.level&&o.level!==n||s&&o.room!==s)return!1;if(e)return!0;let a=t.get(o.id);return!a||r.has(a)?!1:(r.add(a),!0)})}var v0=Object.freeze({available:!1,on:!1,brightness:1,dimmable:!1,temp:3e3,color:null});function jw(i){return i?.available!==!0||typeof i.on!="boolean"?v0:{available:!0,on:i.on,dimmable:i.dimmable===!0,brightness:Number.isFinite(i.brightness)?Math.max(0,Math.min(1,i.brightness)):1,temp:Number.isFinite(i.temp)&&i.temp>0?i.temp:3e3,color:typeof i.color=="string"&&/^#[0-9a-f]{6}$/i.test(i.color)?i.color:null}}function Vu(i,t){return i?.available!==!0||typeof i.on!="boolean"?null:t===void 0?{on:!i.on}:i.dimmable!==!0||!Number.isInteger(t)||t<1||t>100?null:{on:!0,brightness:t/100}}function Gu(i,t,e=()=>{}){let{model:n,demo:s=!1}=i,r=Ph(i),o=new Map,a=new Map,l=new Set,c=!1,h;if(!s)for(let{id:b}of n.lights){let v=i.links?.get(b);if(v!==void 0){if(typeof v!="string"||!v)throw Error("Invalid device key for "+b);o.set(b,v),a.has(v)||a.set(v,[]),a.get(v).push(b)}}let u={model:n,demo:s,links:o},d=b=>l.has(o.get(b));function f(b){let v=a.get(b);if(!v)return!1;let _=jw(t.read(b)),M=!1;for(let S of v){let g=r.state.lights[S];Object.keys(_).some(y=>g[y]!==_[y])&&(r.update(S,_),M=!0)}return M}function m(b){if(c)return!1;let v=!1;if(b!==void 0)v=f(b);else for(let _ of a.keys())v=f(_)||v;return v&&e(),v}async function w(b,v){if(c)return!1;if(s)return Vu(r.state.lights[b],v)?(r.simulate(b,v),e(),!0):!1;let _=o.get(b);if(!_||l.has(_))return!1;let M=Vu(t.read(_),v);if(!M)return!1;l.add(_);try{return e(),c?!1:await t.write(_,M)!==!1}finally{l.delete(_),c||e()}}function p(b,v,_=!1){return cr(u,b,v).map(({id:M,name:S})=>{let g=r.state.lights[M];return{id:M,name:S||M,on:g.on,percent:g.on?Math.max(1,Math.round(g.brightness*100)):0,available:!c&&g.available,dimmable:g.dimmable,busy:_||d(M)}})}function x(){c||(c=!0,l.clear(),h?.())}if(a.size){for(let b of a.keys())f(b);h=t.subscribe?.(m)}return{store:r,sync:m,send:w,controls:p,isBusy:d,dispose:x}}var Ui={natural:{id:"natural",name:"Natural",zh:"\u81EA\u7136\u539F\u6728",background:"#f3f1ed",cardBackground:"#ece7df",plinthColor:"#c9c0b4",slabColor:"#d7cfc4",wallColor:"#f3eee6",wallCapColor:"#ded7cc",frameColor:"#5c554c",glassColor:"#cde0df",glassOpacity:.34,glassEmissive:"#e6f0ef",glassEmissiveIntensity:.18,doorLeafColor:"#e9e1d4",railingColor:"#6f6960",selectionColor:"#c58b52",skyColor:"#fffbf4",groundColor:"#d8c5b0",skyIntensity:1.32,keyColor:"#fff6e8",keyIntensity:1.15,fillColor:"#dfe9f5",fillIntensity:.32,exposure:1.13,bloomStrength:.08,monochromeFurniture:!1},architectural:{id:"architectural",name:"Architectural",zh:"\u7EAF\u767D\u5EFA\u7B51\u6A21\u578B",background:"#e9e8e5",cardBackground:"#e9e8e5",plinthColor:"#d6d4cf",slabColor:"#dfddd8",wallColor:"#f7f6f3",wallCapColor:"#d9d7d1",frameColor:"#9c9a94",glassColor:"#dce3e6",glassOpacity:.28,glassEmissive:"#eef2f4",glassEmissiveIntensity:.12,doorLeafColor:"#f0eee9",railingColor:"#a6a49e",selectionColor:"#4f6d8a",skyColor:"#ffffff",groundColor:"#dcdad5",skyIntensity:1.12,keyColor:"#fffdf9",keyIntensity:1.12,fillColor:"#e6ecf2",fillIntensity:.35,exposure:1,bloomStrength:.04,monochromeFurniture:!0},night:{id:"night",name:"Night",zh:"\u7B80\u7EA6\u591C\u95F4",background:"#191a1e",cardBackground:"#191a1e",plinthColor:"#2e2b29",slabColor:"#262830",wallColor:"#ded8ce",wallCapColor:"#56524d",frameColor:"#3a3d46",glassColor:"#9ec4d0",glassOpacity:.42,glassEmissive:"#6e8ea4",glassEmissiveIntensity:.38,doorLeafColor:"#cfc6b8",railingColor:"#5b5e66",selectionColor:"#e8b778",skyColor:"#cad9f5",groundColor:"#3d332c",skyIntensity:.65,keyColor:"#dbe6ff",keyIntensity:.92,fillColor:"#8ea4c9",fillIntensity:.2,exposure:1.04,bloomStrength:.18,monochromeFurniture:!1}};function Xu(i){let t=i>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Wu(i,t){let e=new Ut(i),n={};return e.getHSL(n),e.setHSL(n.h,n.s,Math.min(1,Math.max(0,n.l+t))),`#${e.getHexString()}`}function Lh(i,t){if(typeof document>"u")return null;let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d");if(!n)return null;t(n,i);let s=new cn(e);return s.wrapS=s.wrapT=cs,s.colorSpace=Je,s.anisotropy=4,s}function Qw(i){return Lh(512,(t,e)=>{let n=Xu(i.charCodeAt(1)*131+i.charCodeAt(3)*17),s=14,r=e/s;t.fillStyle=i,t.fillRect(0,0,e,e);for(let o=0;o<s;o++){let a=-n()*e*.45;for(;a<e;){let l=e*(.34+n()*.38);t.fillStyle=Wu(i,(n()-.5)*.06),t.fillRect(a,o*r,l,r),t.fillStyle="rgba(70,52,36,0.14)",t.fillRect(a,o*r,1.2,r),t.strokeStyle="rgba(80,60,40,0.04)";for(let c=0;c<17;c++){let h=o*r+n()*r;t.beginPath(),t.moveTo(a,h),t.bezierCurveTo(a+l*.3,h-n()*4,a+l*.7,h+n()*4,a+l,h),t.stroke()}a+=l}t.fillStyle="rgba(70,52,36,0.16)",t.fillRect(0,o*r,e,1.2)}})}function tM(i,t=4){return Lh(512,(e,n)=>{let s=Xu(i.charCodeAt(2)*97+t*31),r=Wu(i,-.09),o=n/t;e.fillStyle=r,e.fillRect(0,0,n,n);for(let a=0;a<t;a++)for(let l=0;l<t;l++){e.fillStyle=Wu(i,(s()-.5)*.035),e.fillRect(a*o+.65,l*o+.65,o-1.3,o-1.3);for(let c=0;c<700;c++)e.fillStyle=s()>.5?"rgba(255,255,255,.12)":"rgba(53,41,32,.08)",e.fillRect(a*o+s()*o,l*o+s()*o,1.5,1)}})}var Dh=class{constructor(t="natural",e=[],n=!1){this.lowQuality=n,this.finishes=new Map,this.theme=Ui[t]||Ui.natural,this.customMap=new Map((e||[]).map(s=>[s.id,s])),this.cache=new Map,this.textures=[],this.shadowTex=null}standard(t,{roughness:e=.85,metalness:n=0,emissive:s=null,emissiveIntensity:r=1,opacity:o=1,side:a=Ri}={}){let l=t;if(this.theme.monochromeFurniture&&o>=.99&&!s){let u=new Ut(t),d={};u.getHSL(d);let f=.82+(d.l-.5)*.16;l=`#${new Ut().setHSL(.1,.04,Math.min(.95,Math.max(.72,f))).getHexString()}`}let c=`std|${l}|${e}|${n}|${s}|${r}|${o}|${a}`,h=this.cache.get(c);return h||(h=new me({color:l,roughness:e,metalness:n,side:a}),s&&(h.emissive=new Ut(s),h.emissiveIntensity=r),o<1&&(h.transparent=!0,h.depthWrite=!1,h.opacity=o),this.cache.set(c,h)),h}finish(t,e){let n=e==="wood"?.65:.95,s=this.standard(t,{roughness:n});if(this.lowQuality||this.theme.monochromeFurniture||typeof document>"u")return s;let r="finish|"+e+"|"+t;if(this.cache.has(r))return this.cache.get(r);if(!this.finishes.has(e)){let a=Lh(256,(l,c)=>{let h=Xu(7153),u=l.createImageData(c,c);for(let d=0;d<c;d++)for(let f=0;f<c;f++){let m=f*2*Math.PI/c,w=d*2*Math.PI/c,p=m*32+2*Math.sin(w+3*Math.sin(m))+Math.sin(7*m+w*2),x=e==="wood"?125+36*Math.sin(p)+20*Math.sin(3*p)+18*h():110+34*Math.sin(64*m)*Math.cos(64*w)+h()*62,b=(d*c+f)*4;u.data[b]=u.data[b+1]=u.data[b+2]=x,u.data[b+3]=255}l.putImageData(u,0,0)});if(!a)return s;a.colorSpace=gi,a.repeat.set(e==="wood"?1:3,e==="wood"?1:3),this.textures.push(a),this.finishes.set(e,a)}let o=s.clone();return o.bumpMap=this.finishes.get(e),o.bumpScale=e==="wood"?.002:.004,this.cache.set(r,o),o}floor(t="light_oak"){let e=`floor|${this.theme.id}|${t}`;if(this.cache.has(e))return this.cache.get(e);if(this.theme.id==="architectural"){let a=new me({color:"#efede8",roughness:.88,metalness:0});return this.cache.set(e,a),a}let s=this.customMap.get(t)||Fu[t]||Fu.light_oak,r=null;s.pattern==="planks"?r=Qw(s.color):s.pattern==="tiles"&&(r=tM(s.color,t==="stone"?3:4)),r&&this.textures.push(r);let o=new me({color:r?"#ffffff":s.color,map:r,roughness:s.roughness??.78,metalness:s.metalness??0});return this.cache.set(e,o),o}wall(t="warm_white"){let e=`wall|${this.theme.id}|${t}`;if(this.cache.has(e))return this.cache.get(e);let n=this.customMap.get(t),s=n||l0[t]||null,r=!!n||["matte_black","charcoal","oak_slat"].includes(t);if(this.theme.id==="architectural"&&!r){let u=new me({color:this.theme.wallColor,roughness:.94}),d=new me({color:this.theme.wallCapColor,roughness:.88}),f=[u,u,d,u,u,u];return this.cache.set(e,f),f}let o=s&&t!=="warm_white"?s.color:this.theme.wallColor,a=s?.capColor||this.theme.wallCapColor,l=new me({color:o,roughness:s?.roughness??.94}),c=new me({color:a,roughness:.86}),h=[l,l,c,l,l,l];return this.cache.set(e,h),h}glass(){return this.standard(this.theme.glassColor,{roughness:.12,metalness:.05,opacity:this.theme.glassOpacity,emissive:this.theme.glassEmissive,emissiveIntensity:this.theme.glassEmissiveIntensity})}frame(){return this.standard(this.theme.frameColor,{roughness:.62,metalness:.15})}doorLeaf(){return this.standard(this.theme.doorLeafColor,{roughness:.82})}contactShadowTexture(){return this.shadowTex?this.shadowTex:(this.shadowTex=Lh(128,(t,e)=>{let n=t.createRadialGradient(e/2,e/2,e*.12,e/2,e/2,e*.48);n.addColorStop(0,"rgba(28,20,14,0.34)"),n.addColorStop(.65,"rgba(28,20,14,0.12)"),n.addColorStop(1,"rgba(28,20,14,0)"),t.fillStyle=n,t.fillRect(0,0,e,e)}),this.shadowTex&&this.textures.push(this.shadowTex),this.shadowTex)}dispose(){let t=new Set;for(let e of this.cache.values()){let n=Array.isArray(e)?e:[e];for(let s of n)s&&!t.has(s)&&(t.add(s),s.dispose?.())}for(let e of this.textures)e?.dispose?.();this.cache.clear(),this.finishes.clear(),this.textures.length=0,this.shadowTex=null}};function qu(i){return i.thickness||(i.kind==="exterior"?.2:.12)}function _0(i,t){let e=i.x*t.z-i.z*t.x;if(Math.abs(e)<.25)return!1;let n=i.sign*t.half/Math.abs(e),s=i.half*(i.x*t.x+i.z*t.z)/e;return i.offsets[0]=n-s,i.offsets[1]=n,i.offsets[2]=n+s,!0}function b0(i){let t=new Map,e=[],n=new Map;for(let s of i){let r=s.end[0]-s.start[0],o=s.end[1]-s.start[1],a=Math.hypot(r,o);if(!a)continue;let l={start:[0,0,0],end:[0,0,0]};n.set(s,l);for(let c of[1,-1]){let h=c===1?"start":"end",u=s[h].join(","),d=c*r/a,f=c*o/a;t.has(u)||t.set(u,[]);let m={x:d,z:f,sign:c,angle:Math.atan2(f,d),half:qu(s)/2,wall:s,length:a,point:s[h],offsets:l[h]};t.get(u).push(m),c===1&&e.push(m)}}for(let s of t.values()){if(s.length===1){let[r]=s;if(r.wall.kind!=="partition")continue;for(let o of e){if(o.wall===r.wall)continue;let a=r.point[0]-o.point[0],l=r.point[1]-o.point[1];if(Math.abs(a*o.z-l*o.x)>1e-4)continue;let c=a*o.x+l*o.z;if(c>0&&c<o.length&&_0(r,o))break}continue}if(s.length===2){let r=s.find(a=>a.wall.kind==="railing"),o=s.find(a=>a.wall.kind!=="railing");if(r&&o&&Math.abs(r.x*o.x+r.z*o.z)<1e-6){o.offsets.fill(-o.sign*r.half),_0(r,o);continue}}s.sort((r,o)=>r.angle-o.angle);for(let r=0;r<s.length;r++){let o=s[r],a=s[(r+1)%s.length],l=o.x*a.z-o.z*a.x;if(Math.abs(l)<1e-6)continue;let c=o.x*a.x+o.z*a.z,h=(a.half+o.half*c)/l,u=(o.half+a.half*c)/l,d=4*Math.max(o.half,a.half),f=Math.min(1,d/Math.max(Math.abs(h),Math.abs(u)));o.offsets[o.sign===1?2:0]=o.sign*h*f,a.offsets[a.sign===1?0:2]=a.sign*u*f}}return n}function w0(i,t,e,n,s){if(!n?.some(Boolean)&&!s?.some(Boolean))return new ve(i,t,e);let r=new ve(i,t,e,1,1,2),o=r.attributes.position;for(let a=0;a<o.count;a++){let l=o.getZ(a),c=Math.sign(l)+1,h=n?.[c]??0,u=s?.[c]??0,d=Math.max(0,h)+Math.max(0,-u),f=d>i-.001?(i-.001)/d:1,m=o.getX(a),w=m<0?h*(h>0?f:1):u*(u<0?f:1);o.setX(a,m+w)}return r.computeVertexNormals(),r}var M0=.14,S0=2.4,eM=.18,nM=.06,iM=.26;function sM(i,t){let e=i.polygon;if(!Array.isArray(e)||e.length<3)return null;let n=new ni;n.moveTo(e[0][0],-e[0][1]);for(let l=1;l<e.length;l++)n.lineTo(e[l][0],-e[l][1]);n.closePath();let s=new Qo(n);s.rotateX(-Math.PI/2);let r=s.attributes.position,o=s.attributes.uv;for(let l=0;l<r.count;l++)o.setXY(l,r.getX(l)/S0,r.getZ(l)/S0);let a=new vt(s,t);return a.receiveShadow=!0,a.userData={kind:"room",id:i.id,roomId:i.id,name:i.name},a}function rM(i,t,e){let n=i.polygon;if(!Array.isArray(n)||n.length<3)return null;let s=new ni;s.moveTo(n[0][0],-n[0][1]);for(let a=1;a<n.length;a++)s.lineTo(n[a][0],-n[a][1]);s.closePath();let r=new Xi(s,{depth:t-.008,bevelEnabled:!1});r.rotateX(-Math.PI/2),r.translate(0,-t+.008,0);let o=new vt(r,e);return o.position.y=-.004,o.receiveShadow=!0,o}function Qe(i,t,e,n,s,r,o=0,a=!0,l,c){let h=t-i,u=n-e;if(h<=.004||u<=.004||s<=.002)return null;let d=w0(h,u,s,l,c);if(Array.isArray(r)&&r.length===6&&r.every((m,w)=>w===2||m===r[0])){let m=d.groups[2];d.clearGroups(),d.addGroup(0,m.start,0),d.addGroup(m.start,m.count,2),d.addGroup(m.start+m.count,d.index.count-m.start-m.count,0)}let f=new vt(d,r);return f.position.set((i+t)/2,(e+n)/2,o),f.castShadow=a,f.receiveShadow=!0,f}function oM(i,t,e,n,s,r,o,a=1){let l=e-t,c=i.sillHeight??0,h=Math.min(n,c+(i.height??2.1)),u=r.frame(),d=r.glass(),f=r.doorLeaf(),m=.045,w=Math.min(s+.02,.16);if(i.kind==="opening"){let p=Qe(t,t+.03,c,h,s+.01,u,0,!0),x=Qe(e-.03,e,c,h,s+.01,u,0,!0);p&&o.add(p),x&&o.add(x);return}if(i.kind==="door"){let p=Qe(t,t+m,c,h,w,u),x=Qe(e-m,e,c,h,w,u),b=Qe(t+m,e-m,h-m,h,w,u);p&&o.add(p),x&&o.add(x),b&&o.add(b);let v=Math.max(.2,l-m*2),_=Math.max(.5,h-c-m);if(i.subtype==="balcony_sliding"||i.subtype==="sliding"){let R=l>=2.6?3:2,P=v/R;for(let F=0;F<R;F++){let D=t+m+F*P,N=D+P,H=F%2===0?-.022:.022,z=.036;for(let ot of[Qe(D,D+z,c,c+_,.04,u,H),Qe(N-z,N,c,c+_,.04,u,H),Qe(D+z,N-z,c,c+z,.04,u,H),Qe(D+z,N-z,c+_-z,c+_,.04,u,H)])ot&&o.add(ot);let U=Qe(D+z,N-z,c+z,c+_-z,.016,d,H,!1);U&&o.add(U)}return}if(i.subtype==="double"||i.subtype==="french"){let R=v/2-.01;for(let P of[-1,1]){let F=new qt;F.position.set(P<0?t+m:e-m,c,0),F.rotation.y=P<0?-.35:.35;let D=new vt(new ve(R,_-.01,.04),f);D.position.set(P<0?R/2:-R/2,_/2,0),D.castShadow=D.receiveShadow=!0,F.add(D),o.add(F)}return}let M=i.swing==="inward_left"||i.swing==="outward_left",S=i.swing==="outward_left"||i.swing==="outward_right",g=new qt;g.position.set(M?t+m:e-m,c,0);let y=(M?-1:1)*(S?-.38:.38);g.rotation.y=y;let E=new vt(new ve(v-.01,_-.01,.042),f);E.position.set(M?v/2:-v/2,_/2,0),E.castShadow=E.receiveShadow=!0,g.add(E),o.add(g);return}if(i.kind==="window"){if(i.subtype==="bay"){let v=i.bayDepth??.55,_=a,M=_*(s/2+v/2),S=Qe(t,e,0,Math.max(.42,c),v,r.wall("warm_white"),M);S&&o.add(S);let g=Qe(t,e,h,Math.min(n,h+.18),v,r.wall("warm_white"),M);g&&o.add(g);let y=Qe(t+m,e-m,Math.max(.42,c),h,.022,d,_*(s/2+v-.03),!1);y&&o.add(y);for(let E of[t+.02,e-.02]){let R=Qe(E-.012,E+.012,Math.max(.42,c),h,v-.04,d,M,!1);R&&o.add(R)}for(let E of[t+.025,e-.025]){let R=Qe(E-.025,E+.025,Math.max(.42,c),h,.05,u,_*(s/2+v-.03));R&&o.add(R)}return}let x=Qe(t+m,e-m,c+m,h-m,.022,d,0,!1);x&&o.add(x);let b=[[t,t+m,c,h],[e-m,e,c,h],[t+m,e-m,c,c+m],[t+m,e-m,h-m,h]];if(l>=1.2){let v=l>=2.5?3:2;for(let _=1;_<v;_++){let M=t+l/v*_;b.push([M-m/2,M+m/2,c+m,h-m])}}for(let[v,_,M,S]of b){let g=Qe(v,_,M,S,.065,u);g&&o.add(g)}}}function aM(i,t){if(t.lowQuality||typeof document>"u")return null;let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d");if(!n)return null;let{minX:s,minZ:r,maxX:o,maxZ:a}=i.bounds;n.fillStyle="#fff",n.fillRect(0,0,512,512),n.scale(512/Math.max(.01,o-s),512/Math.max(.01,a-r)),n.translate(-s,-r),n.lineCap="round";for(let c of i.walls){if(c.kind==="open"||c.kind==="railing"||c.length<.02)continue;n.save(),n.translate(...c.start),n.rotate(Math.atan2(c.end[1]-c.start[1],c.end[0]-c.start[0]));let h=(i.openings||[]).filter(d=>d.hostAttached&&d.wallId===c.id&&d.kind==="door").sort((d,f)=>d.offset-f.offset);n.beginPath();let u=0;for(let d of h){let f=d.offset;f>u&&(n.moveTo(u,0),n.lineTo(f,0)),u=Math.max(u,f+d.width)}u<c.length&&(n.moveTo(u,0),n.lineTo(c.length,0));for(let d of[.04,.08,.14,.22,.34,.5])n.lineWidth=(c.thickness||.12)+d,n.strokeStyle="rgba(0,0,0,.09)",n.stroke();n.restore()}let l=new cn(e);return l.flipY=!1,l.channel=1,t.textures.push(l),l}function lM(i,t,e){if(t.lowQuality||typeof document>"u")return null;let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d");if(!s)return null;let{minX:r,minZ:o,maxX:a,maxZ:l}=i.bounds,c=Math.max(1,a-r,l-o)*1.25,h=(r+a)/2,u=(o+l)/2;s.translate(256,256),s.scale(512/c,512/c),s.translate(-h,-u),s.beginPath();for(let{polygon:m}of i.rooms)(Qn.isClockWise(m.map(([p,x])=>new St(p,x)))?m:[...m].reverse()).forEach(([p,x],b)=>b?s.lineTo(p,x):s.moveTo(p,x)),s.closePath();s.fillStyle="#302a26",s.shadowColor="rgba(40,32,26,.7)",s.shadowBlur=22,s.shadowOffsetY=5,s.fill(),s.shadowBlur=7,s.shadowOffsetY=1,s.fill();let d=new cn(n);d.colorSpace=Je,t.textures.push(d);let f=new vt(new wn(c,c),new Ne({map:d,transparent:!0,opacity:.36,depthWrite:!1}));return f.rotation.x=-Math.PI/2,f.position.set(h,-e-.01,u),f.userData.isContactShadow=!0,f}function E0(i,t,{isGroundFloor:e=!0,interiorCutHeight:n=null}={}){let s=new qt,r=[],o=[],{minX:a,minZ:l,maxX:c,maxZ:h}=i.bounds,u=t.standard(e?t.theme.plinthColor:t.theme.slabColor,{roughness:.92}),d=e?.22:Math.max(.02,i.slabThickness||.28),f=e&&lM(i,t,d);f&&s.add(f);let m=aM(i,t),w=new Map;for(let M of i.rooms){let S=rM(M,d,u);S&&s.add(S);let g=t.floor(M.floorMaterial);if(m&&!w.has(g)){let E=g.clone();E.aoMap=m,w.set(g,E)}let y=sM(M,w.get(g)||g);if(y){if(m){let E=y.geometry.attributes.position,R=new Fe(new Float32Array(E.count*2),2);for(let P=0;P<E.count;P++)R.setXY(P,(E.getX(P)-a)/Math.max(.01,c-a),(E.getZ(P)-l)/Math.max(.01,h-l));y.geometry.setAttribute("uv1",R)}r.push(y),s.add(y)}}let p=new Map;for(let M of i.openings||[])!M.wallId||!M.hostAttached||(p.has(M.wallId)||p.set(M.wallId,[]),p.get(M.wallId).push(M));for(let M of p.values())M.sort((S,g)=>(S.offset??0)-(g.offset??0));let x=(i.walls||[]).filter(M=>M.kind!=="open"&&M.length>=.02),b=new Set(x.filter(M=>M.kind==="partition"&&(M.material==="glass"||t.customMap.get(M.material)?.category==="glass")&&!p.has(M.id)&&M.length>.1&&Math.min(M.height??i.height,n??1/0)>.1)),v=b0(x.filter(M=>!b.has(M)));for(let M of x){let $=function(ft,yt,Lt,Bt){return Qe(ft,yt,Lt,Bt,P,R,0,!0,ft===0?ot?.start:null,yt===y?ot?.end:null)},q=function(ft,yt,Lt=W){let Bt=$(ft,yt,0,Math.min(Lt,W));Bt&&z.add(Bt)},S=M.end[0]-M.start[0],g=M.end[1]-M.start[1],y=Math.hypot(S,g),E=Math.atan2(-g,S),R=t.wall(M.material),P=qu(M),F=M.kind==="exterior"||M.kind==="railing",D=M.kind==="railing"?Math.min(M.height??1.05,1.2):!F&&n!=null?Math.min(M.height??i.height,n):M.height??i.height,N=new qt;N.position.set(M.start[0],0,M.start[1]),N.rotation.y=E,s.add(N);let H=new qt,z=new qt;N.add(H,z);let U=1;if(M.outwardNormal){let ft=-g/y,yt=S/y;U=ft*M.outwardNormal[0]+yt*M.outwardNormal[1]>=0?1:-1}let ot=v.get(M),W=F?M0:Math.min(.48,D);if(b.has(M)){let ft=t.frame(),yt=.024;H.add(Qe(yt,y-yt,yt,D-yt,.012,t.glass(),0,!1),Qe(0,yt,0,D,.035,ft),Qe(y-yt,y,0,D,.035,ft),Qe(yt,y-yt,0,yt,.035,ft),Qe(yt,y-yt,D-yt,D,.035,ft))}else if(M.kind==="railing"){let yt=function(Zt,J,st,It,et){let wt=X=>X.map($t=>X[1]+($t-X[1])*st/P);return Qe(0,y,Zt,J,st,It,0,et,wt(ot.start),wt(ot.end))},ft=$(0,y,0,.16),Lt=yt(.16,D-.05,.02,t.glass(),!1),Bt=yt(D-.05,D,.06,t.standard(t.theme.railingColor,{roughness:.55,metalness:.25}),!0);ft&&H.add(ft),Lt&&H.add(Lt),Bt&&H.add(Bt),q(0,y)}else{let ft=p.get(M.id)||[],yt=0;for(let Lt of ft){let Bt=Math.max(yt,Math.max(0,Lt.offset??0)),Zt=Math.min(y,Bt+(Lt.width??.9));if(Zt<=Bt+.02)continue;if(Bt>yt+.004){let It=$(yt,Bt,0,D);It&&H.add(It),q(yt,Bt)}let J=Lt.sillHeight??0,st=Math.min(D,J+(Lt.height??2.1));if(J>.02){let It=$(Bt,Zt,0,Math.min(J,D));It&&H.add(It),q(Bt,Zt,J)}if(st<D-.02){let It=$(Bt,Zt,st,D);It&&H.add(It)}oM(Lt,Bt,Zt,D,P,t,H,U),yt=Zt}if(y>yt+.004){let Lt=$(yt,y,0,D);Lt&&H.add(Lt),q(yt,y)}}z.visible=!1,!F&&z.children.length&&D>W?o.push({interior:!0,H:D,tall:H,curb:z,near:null,up:1,x:(M.start[0]+M.end[0]-a-c)/2,z:(M.start[1]+M.end[1]-l-h)/2}):F&&M.outwardNormal&&o.push({nx:M.outwardNormal[0],nz:M.outwardNormal[1],H:D,tall:H,curb:z,near:null,up:1})}function _(M){let S=M.up<=.001;M.curb.visible=S,M.tall.visible=!S;let g=Math.min(1,(M.interior?.48:M0)/Math.max(.2,M.H)),y=M.up*M.up*(3-2*M.up);M.tall.scale.y=g+(1-g)*y}return{group:s,roomMeshes:r,setViewDirection(M,S,g=!1,y=90){for(let E of o){let R=E.near===null||g,P=R?0:E.near?-1:1;E.near=E.interior?y<33-P*2&&E.x*M+E.z*S>-.5+P*.15:E.nx*M+E.nz*S>eM+P*nM,R&&(E.up=E.near?0:1,_(E))}},setCutawayEnabled(M){for(let S of o)M||(S.near=!1,S.up=1,_(S))},update(M){let S=!1,g=!1;for(let y of o){let E=y.near?0:1;if(y.up===E)continue;let R=M/iM;y.up=E>y.up?Math.min(E,y.up+R):Math.max(E,y.up-R),_(y),y.up===E?g=!0:S=!0}return S?"moving":g?"stopped":null}}}var be={ivory:"#f4ede0",linen:"#efe7d8",oat:"#d6c3aa",oak:"#c4a27d",walnut:"#7f5d47",cocoa:"#5e4434",ink:"#313337",steel:"#b7bcc2",ceramic:"#f7f5f1",brass:"#c59e62"};function Gt(i,t,e,n,s=.015){let r=Math.max(.008,i),o=Math.max(.008,t),a=Math.max(.008,e),l=Math.max(0,Math.min(s,Math.min(r,o,a)/2-.001)),c=l>.003?new ro(r,o,a,2,l):new ve(r,o,a);return c.translate(0,o/2,0),new vt(c,n)}function Ze(i,t,e,n,s=24){let r=new Ge(Math.max(.005,i),Math.max(.005,t),Math.max(.008,e),s);return r.translate(0,Math.max(.008,e)/2,0),new vt(r,n)}function At(i,t=0,e=0,n=0){return i.position.set(t,e,n),i}function Ae(...i){let t=new qt;for(let e of i.flat())e&&t.add(e);return t}function hr(i,t,e,n,s=.06,r=.018){let o=[];for(let a of[-1,1])for(let l of[-1,1])o.push(At(Ze(r,r*.85,e,n,10),a*(i/2-s),0,l*(t/2-s)));return o}function po(i,t,e,n,s,r){let o=[];for(let a=1;a<s;a++)o.push(At(Gt(.007,t,.008,r,0),-i/2+i/s*a,e,n));return o}function cM(i,t,e){let n=e.contactShadowTexture();if(!n)return null;let s=new wn(i*1.28,t*1.28),r=new Ne({map:n,transparent:!0,opacity:e.theme.id==="night"?.52:.34,depthWrite:!1}),o=new vt(s,r);return o.rotation.x=-Math.PI/2,o.position.y=.006,o.userData.isContactShadow=!0,o}function R0(i,t,e,n,s){let r=Gt(i,t,e,n,Math.min(.085,t*.46));if(s||i<.1||e<.1)return r;let o=r.geometry,a=o.attributes.position;for(let l=0;l<a.count;l++){let c=2*a.getX(l)/i,h=2*a.getZ(l)/e,u=a.getY(l)/t,d=(1-c*c)*(1-h*h);a.setY(l,t*u+t*.17*d*u)}return o.computeBoundingSphere(),r}function T0({width:i,depth:t,height:e},n,s){let r=s.finish(n.color||be.linen,"fabric"),o=s.standard(be.cocoa,{roughness:.8}),a=Math.min(.22,i*.14),l=Math.min(.26,t*.3),c=Math.min(.42,e*.52),h=.006,u=Ae(At(Gt(i-.16,.09,t-.16,o,.03),0,0,0),At(Gt(i-2*h,c-.12,t-2*h,r,.08),0,.08,0),At(Gt(i-4*h,e-.16,l,r,.09),0,.16,-t/2+l/2),At(Gt(a,e*.68,t-2*h,r,.08),-i/2+a/2,.14,h),At(Gt(a,e*.68,t-2*h,r,.08),i/2-a/2,.14,h)),d=Math.max(.4,i-a*2),f=i>2.4?3:i>1.35?2:1,m=d/f;for(let w=0;w<f;w++){let p=-d/2+m*(w+.5);u.add(At(R0(m-.015,.16,t-l-.04,r,s.lowQuality),p,c-.14,l/2));let x=At(Gt(m-.02,e-c+.04,.18,r,.075),p,c-.02,-t/2+l+.05);x.rotation.x=-.16,u.add(x)}if(n.subtype==="l_shaped"||n.subtype==="sectional"){let w=Math.min(.95,i*.36),p=Math.min(.85,t*.85),x=i/2-w/2-2*h;u.add(At(Gt(w,.08,p,o,.03),x,0,t/2+p/2-.08),At(Gt(w,c-.06-h,p,r,.08),x,.08,t/2+p/2-.08))}return u}function A0({width:i,depth:t,height:e},n,s,r=!1){let o=s.standard(be.oak,{roughness:.78}),a=s.standard(be.cocoa,{roughness:.82}),l=s.standard(be.oat,{roughness:.92}),c=s.finish(be.ivory,"fabric"),h=s.finish(n.color||be.oat,"fabric"),u=s.finish("#fbf7f0","fabric"),d=Ae(At(Gt(i-.08,.12,t-.14,a,.02),0,0,0),At(Gt(i+.08,.18,t+.02,o,.04),0,.1,.01),At(Gt(i+.1,e,.12,l,.05),0,0,-t/2+.04),At(Gt(i,.22,t-.1,c,.08),0,.24,.04),At(Gt(i+.04,.18,t*.64,h,.09),0,.34,t*.16));if(!s.lowQuality){let w=At(Gt(i+.045,.075,t*.13,c,.035),0,.485,-t*.12);w.rotation.x=-.04,d.add(w)}let f=r||i<1.35?1:2,m=f===1?Math.min(.62,i*.65):i*.42;for(let w=0;w<f;w++){let p=f===1?0:w===0?-i*.23:i*.23,x=At(R0(m,.16,.4,u,s.lowQuality),p,.44,-t/2+.34);x.rotation.x=.16,d.add(x)}return d}function $u({width:i,depth:t,height:e},n,s){let r=s.finish(n.color||be.oak,"wood"),o=e*.53,a=At(Gt(i*.92,e-o,.045,r,.02),0,o,-t/2+.04);return a.rotation.x=-.1,Ae(...hr(i*.9,t*.9,o,r,.04,.015),At(Gt(i*.95,.045,t*.92,r,.02),0,o-.02,0),a)}var Yu={sofa:(i,t,e)=>T0(i,t,e),armchair:(i,t,e)=>T0(i,t,e),coffee_table:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||be.oak,{roughness:.72}),o=s.standard(be.walnut,{roughness:.76});if(n.subtype==="round"||Math.abs(i-t)<.12){let a=Math.min(i,t)/2;return Ae(At(Ze(a*.34,a*.42,e-.05,o,28),0,0,0),At(Ze(a,a,.05,r,32),0,e-.05,0))}return Ae(...hr(i,t,e-.045,o,.07,.018),At(Gt(i,.045,t,r,.018),0,e-.045,0),At(Gt(i-.14,.02,t-.14,o,.008),0,e*.35,0))},tv:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(be.ink,{roughness:.45}),o=s.standard("#1a1d24",{roughness:.22,emissive:s.theme.id==="night"?"#2c4166":null,emissiveIntensity:.25}),a=Ae(At(Gt(i,e,Math.max(.035,t),r,.01),0,.04,0),At(Gt(i-.04,e-.04,.01,o,0),0,.06,Math.max(.035,t)/2+.002));return n.subtype!=="wall_mounted"&&a.add(At(Gt(i*.36,.02,.22,r,.008),0,0,0),At(Gt(.06,.06,.04,r,.008),0,.01,-.02)),a},tv_stand:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||be.oak,{roughness:.76}),o=s.standard(be.ivory,{roughness:.72}),a=s.standard(be.cocoa,{roughness:.78}),l=n.subtype==="floating"?.12:.1,c=Math.max(2,Math.round(i/.55));return Ae(...n.subtype==="floating"?[]:hr(i,t,l,a,.08,.016),At(Gt(i,e-l-.03,t,r,.015),0,l,0),At(Gt(i+.02,.03,t+.02,o,.01),0,e-.03,0),...po(i,e-l-.08,l+.02,t/2+.002,c,a))},sideboard:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||be.oak,{roughness:.76}),o=s.standard(be.ivory,{roughness:.7}),a=s.standard(be.cocoa,{roughness:.8}),l=Math.max(2,Math.round(i/.45));return Ae(...hr(i,t,.14,a,.07,.016),At(Gt(i,e-.18,t,r,.015),0,.14,0),At(Gt(i+.02,.04,t+.02,o,.01),0,e-.04,0),...po(i,e-.24,.17,t/2+.002,l,a))},rug:({width:i,depth:t,height:e},n,s)=>{let r=s.finish(n.color||"#dfd6c8","fabric");return n.subtype==="round"?Ae(At(Ze(Math.min(i,t)/2,Math.min(i,t)/2,Math.max(.012,e),r,36),0,0,0)):Ae(At(Gt(i,Math.max(.012,e),t,r,.006),0,0,0))},floor_lamp:({width:i,height:t},e,n)=>{let s=n.standard(be.brass,{roughness:.45,metalness:.4}),r=n.standard(e.color||be.ivory,{roughness:.88,emissive:n.theme.id==="night"?"#ffe0b3":null,emissiveIntensity:.35}),o=Math.min(.24,i/2);return Ae(At(Ze(o*.75,o*.85,.025,s,24),0,0,0),At(Ze(.014,.016,t-.34,s,12),0,.02,0),At(Ze(o*.72,o,.34,r,24),0,t-.34,0))},bookshelf:({width:i,depth:t,height:e},n,s)=>{let r=s.finish(n.color||be.oak,"wood"),o=.032,a=.025,l=i-2*o,c=Ae(At(Gt(l,e,a,r,.004),0,0,-(t-a)/2),At(Gt(o,e,t,r,.006),-(i-o)/2,0,0),At(Gt(o,e,t,r,.006),(i-o)/2,0,0)),h=Math.max(3,Math.round(e/.38));for(let u=0;u<=h;u++)c.add(At(Gt(l,.03,t-a,r,.005),0,(e-.03)*(u/h),a/2));return c},double_bed:(i,t,e)=>A0(i,t,e,!1),single_bed:(i,t,e)=>A0(i,t,e,!0),nightstand:({width:i,depth:t,height:e},n,s)=>{let r=s.finish(n.color||be.oak,"wood"),o=s.standard(be.cocoa,{roughness:.8});if(n.subtype==="round"){let a=Math.min(i,t)/2;return Ae(At(Ze(a*.78,a*.78,e-.04,o,24),0,0,0),At(Ze(a,a,.04,r,24),0,e-.04,0))}return Ae(...hr(i,t,.08,o,.05,.014),At(Gt(i,e-.08,t,r,.015),0,.08,0),At(Gt(i-.04,.007,.008,o,0),0,e*.55,t/2+.002))},wardrobe:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#eee9e0",{roughness:.84}),o=s.standard("#c9c2b6",{roughness:.85}),a=Math.max(2,Math.round(i/.55));return Ae(At(Gt(i,e,t,r,.015),0,0,0),...po(i,e-.06,.03,t/2+.002,a,o))},desk:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||be.oak,{roughness:.75}),o=s.standard(be.ink,{roughness:.65});return Ae(At(Gt(i,.045,t,r,.014),0,e-.045,0),At(Gt(.36,e-.045,t-.08,r,.012),-i/2+.22,0,0),At(Gt(.04,e-.045,t-.1,o,.008),i/2-.08,0,0))},chair:(i,t,e)=>$u(i,t,e),dining_chair:(i,t,e)=>$u(i,t,e),dresser:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#ede8df",{roughness:.82}),o=s.standard("#c6bfb3",{roughness:.85}),a=Ae(...hr(i,t,.09,s.standard(be.oak,{roughness:.78}),.06,.016),At(Gt(i,e-.09,t,r,.015),0,.09,0));for(let l=1;l<3;l++)a.add(At(Gt(i-.06,.008,.008,o,0),0,.09+(e-.09)/3*l,t/2+.002));return a},dining_table:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||be.oak,{roughness:.72}),o=s.standard(be.walnut,{roughness:.76});if(n.subtype==="round"){let a=Math.min(i,t)/2;return Ae(At(Ze(a*.2,a*.32,e-.045,o,24),0,0,0),At(Ze(a,a,.045,r,32),0,e-.045,0))}return Ae(At(Gt(i,.045,t,r,.018),0,e-.045,0),...hr(i,t,e-.045,o,.09,.024))},dining_set:({width:i,depth:t,height:e},n,s)=>{let r=Math.min(1,t*.56),o=Yu.dining_table({width:i,depth:r,height:Math.min(.76,e)},n,s),a=Ae(o),l=n.subtype==="6_seat"||i>=1.75?6:4,c=Math.ceil(l/2);for(let h=0;h<l;h++){let u=h<c?1:-1,d=h<c?h:h-c,f=h<c?c:l-c,m=$u({width:.44,depth:.44,height:.8},{color:be.oak},s);m.position.set(-i/2+i/f*(d+.5),0,u*(r/2+.16)),m.rotation.y=u>0?Math.PI:0,a.add(m)}return a},kitchen_cabinet:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#eae5dc",{roughness:.78}),o=s.standard("#f4f0e8",{roughness:.48}),a=s.standard(be.cocoa,{roughness:.85}),l=s.standard("#c8c1b6",{roughness:.85}),c=Math.max(2,Math.round(i/.6)),h=Ae(At(Gt(i-.06,.1,t-.08,a,.005),0,0,-.02),At(Gt(i,e-.14,t,r,.01),0,.1,0),At(Gt(i+.02,.04,t+.03,o,.008),0,e-.04,.005),...po(i,e-.18,.12,t/2+.002,c,l));return n.subtype==="with_upper"&&h.add(At(Gt(i,.72,.34,r,.01),0,1.48,-t/2+.17),...po(i,.68,1.5,-t/2+.342,c,l)),h},fridge:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#dcdbd7",{roughness:.42,metalness:.25}),o=s.standard("#9a9ca0",{roughness:.5}),a=Ae(At(Gt(i,e,t,r,.024),0,0,0));return n.subtype==="double_door"||i>=.82?a.add(At(Gt(.008,e-.06,.008,o,0),0,.03,t/2+.002)):a.add(At(Gt(i-.04,.008,.008,o,0),0,e*.62,t/2+.002)),a},dishwasher:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#e3e0da",{roughness:.48,metalness:.15}),o=s.standard("#a8a6a0",{roughness:.5});return Ae(At(Gt(i,e,t,r,.012),0,0,0),At(Gt(i-.06,.08,.012,o,.004),0,e-.12,t/2+.002))},stove:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#eae5dc",{roughness:.78}),o=s.standard(be.ink,{roughness:.3}),a=s.standard("#5e6168",{roughness:.4});return Ae(At(Gt(i,e-.03,t,r,.01),0,0,0),At(Gt(i-.04,.028,t-.06,o,.006),0,e-.028,0),At(Ze(.11,.11,.008,a,20),-i*.22,e,-.05),At(Ze(.11,.11,.008,a,20),i*.22,e,.05))},sink:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#eae5dc",{roughness:.78}),o=s.standard(be.steel,{roughness:.35,metalness:.45}),a=s.standard("#8b8e94",{roughness:.3,metalness:.6});return Ae(At(Gt(i,e-.03,t,r,.01),0,0,0),At(Gt(i+.02,.03,t+.02,s.standard("#f4f0e8",{roughness:.5}),.006),0,e-.03,0),At(Gt(i*.72,.02,t*.62,o,.006),0,e-.01,.03),At(Ze(.015,.018,.24,a,12),0,e,-t*.32),At(Gt(.028,.028,.16,a,.008),0,e+.22,-t*.24))},toilet:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||be.ceramic,{roughness:.35}),o=At(Ze(i*.46,i*.34,e*.52,r,24),0,0,t*.14);o.scale.z=1.2;let a=At(Ze(i*.48,i*.48,.03,r,24),0,e*.52,t*.14);return a.scale.z=1.2,Ae(At(Gt(i*.94,e,t*.28,r,.03),0,0,-t*.34),o,a)},vanity:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||be.oak,{roughness:.76}),o=s.standard(be.ceramic,{roughness:.38}),a=s.standard(be.brass,{roughness:.35,metalness:.5}),l=At(Ze(Math.min(.38,i*.36),Math.min(.38,i*.36),.02,s.standard("#c6d5d6",{roughness:.15,metalness:.5}),28),0,e+.65,-t/2+.02);return l.rotation.x=Math.PI/2,Ae(At(Gt(i,e*.55,t,r,.014),0,e*.4,0),At(Gt(i+.03,.04,t+.03,o,.01),0,e-.04,0),At(Ze(.18,.14,.08,o,24),0,e,.02),At(Ze(.014,.014,.2,a,12),0,e,-t*.32),l)},shower:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#e5e1d8",{roughness:.65}),o=s.glass(),a=s.frame(),l=s.standard(be.brass,{roughness:.35,metalness:.55}),c=e-.01,h=c-.055,u=.01+.016/2,d=.01+.024/2;return Ae(At(Gt(i,.055,t,r,.012),0,0,0),At(Gt(.016,h,t-u,o,0),-i/2+.01,.055,-u/2),At(Gt(i,h,.016,o,0),0,.055,t/2-.01),At(Gt(.024,.024,t-d,a,0),-i/2+.01,c,-d/2),At(Gt(i,.024,.024,a,0),0,c,t/2-.01),At(Ze(.014,.014,e*.62,l,12),0,e*.35,-t/2+.08),At(Ze(.12,.12,.025,l,20),0,e*.96,-t/2+.28))},bathtub:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||be.ceramic,{roughness:.32}),o=s.standard("#dce8ea",{roughness:.18});return Ae(At(Gt(i,e,t,r,.1),0,0,0),At(Gt(i-.18,.02,t-.18,o,.04),0,e-.015,0))},washing_machine:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f1efea",{roughness:.55}),o=s.standard("#4a4e56",{roughness:.3,metalness:.25}),a=At(Ze(Math.min(i,e)*.28,Math.min(i,e)*.28,.04,o,24),0,e*.48,t/2+.005);return a.rotation.x=Math.PI/2,Ae(At(Gt(i,e,t,r,.02),0,0,0),a)},dryer:(i,t,e)=>Yu.washing_machine(i,{...t,color:t.color||"#eae7e0"},e),air_conditioner:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f5f3ef",{roughness:.55}),o=s.standard("#62656c",{roughness:.6});return n.subtype==="floor_standing"?Ae(At(Gt(Math.min(.45,i),Math.max(1.65,e),Math.min(.42,t),r,.06),0,0,0),At(Gt(Math.min(.32,i*.7),.36,.015,o,.01),0,1.15,Math.min(.42,t)/2+.003)):Ae(At(Gt(i,e,t,r,.04),0,0,0),At(Gt(i-.1,.03,.012,o,.004),0,.05,t/2+.002))},robot_vacuum:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f0eee9",{roughness:.5}),o=s.standard(be.ink,{roughness:.4});return Ae(At(Gt(i*.9,e,t*.42,r,.03),0,0,-t*.26),At(Ze(i*.42,i*.42,.09,r,24),0,0,t*.14),At(Ze(.05,.05,.02,o,16),0,.09,t*.14))},curtain:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(be.walnut,{roughness:.6}),o=s.standard(n.color||"#ebe3d5",{roughness:.95}),a=s.standard("#ddd3c2",{roughness:.95}),l=Ae(At(Gt(i+.24,.03,.035,r,.008),0,e-.03,0)),c=5;for(let h of[-1,1])for(let u=0;u<c;u++){let d=h*(i/2-u*.055);l.add(At(Ze(.038,.046,e-.08,u%2?o:a,14),d,.04,u%2*.022))}return l},storage_cabinet:({width:i,depth:t,height:e},n,s)=>{let r=n.color||"#ede8df",o=Math.min(e,t)<=.1||n.subtype==="panel",a=o||n.material==="wood"?s.finish(r,"wood"):s.standard(r,{roughness:.72});if(o)return Ae(Gt(i,e,t,a,.005));let l=Math.min(16,Math.max(1,Math.round(i/.51))),c=new Ut(r).multiplyScalar(.38).getHexString(),h=s.standard("#"+c,{roughness:.88});if(s.lowQuality||l===1)return Ae(Gt(i,e,t,a,.008),...po(i,e-.035,.015,t/2,l,h));let u=Ae(At(Gt(i,e,t-.023,h,.005),0,0,-.0115));for(let d=0;d<l;d++)u.add(At(Gt(i/l-.006,e-.008,.023,a,.004),i*((d+.5)/l-.5),.004,t/2-.0115));return u},stairs:({width:i,depth:t,height:e},n,s)=>{let r=Math.max(4,Math.round(e/.18)),o=e/r,a=t/r,l=s.standard("#ded8ce",{roughness:.9}),c=s.standard(be.oak,{roughness:.74}),h=new qt;for(let u=0;u<r;u++){let d=t/2-a*(u+.5);h.add(At(Gt(i,o*(u+1)-.025,a,l,.002),0,0,d),At(Gt(i+.02,.028,a+.02,c,.006),0,o*(u+1)-.028,d))}return h}};function hM(i,t){let e=Ki(i.type)||i.type,n=Is(e),s={width:i.dimensions?.width??n?.dimensions.width??.8,depth:i.dimensions?.depth??n?.dimensions.depth??.6,height:i.dimensions?.height??n?.dimensions.height??.75},r=Yu[e],o=r?r(s,i,t):Ae(At(Gt(s.width,s.height,s.depth,t.standard(i.color||be.oat,{roughness:.88}),.02),0,0,0)),a=!!n?.flat;o.traverse(c=>{c.isMesh&&(c.castShadow=!a&&!c.material.transparent,c.receiveShadow=!0,c.userData={kind:"furniture",id:i.id,furnitureId:i.id,roomId:i.roomId,type:e})});let l=new qt;if(l.add(o),!a&&(i.elevation??0)<.08){let c=cM(s.width,s.depth,t);c&&l.add(c)}return l.position.set(i.position[0],i.elevation??0,i.position[1]),l.rotation.y=Ee.degToRad(i.rotation??0),l.userData={kind:"furniture",id:i.id,furnitureId:i.id,roomId:i.roomId,type:e,dimensions:s},l}function C0(i,t){let e=new qt,n=new Map;for(let s of i||[]){if(!Array.isArray(s.position))continue;let r=hM(s,t);e.add(r),n.set(s.id,r)}return{group:e,byId:n}}function dM(i=3e3){let t=Math.max(2e3,Math.min(6500,i));return t<=2700?"#ffc984":t<=3500?"#ffdfad":t<=4500?"#fff1d9":"#e6f0ff"}function I0(i,t,e,{lowQuality:n=!1}={}){let s=(e.minX+e.maxX)/2,r=(e.minZ+e.maxZ)/2,o=Math.max(6,e.maxX-e.minX,e.maxZ-e.minZ),a=new Js(t.skyColor,t.groundColor,t.skyIntensity);i.add(a);let l=new vs(t.keyColor,t.keyIntensity);l.position.set(s+o*.65,o*1.15,r+o*.55),l.target.position.set(s,0,r),l.castShadow=!0;let c=n?1024:2048;l.shadow.mapSize.set(c,c),l.shadow.camera.left=-o*.85,l.shadow.camera.right=o*.85,l.shadow.camera.top=o*.85,l.shadow.camera.bottom=-o*.85,l.shadow.camera.near=.5,l.shadow.camera.far=o*4,l.shadow.bias=-6e-4,l.shadow.normalBias=.035,l.shadow.radius=n?2:4,i.add(l,l.target);let h=new vs(t.fillColor,t.fillIntensity);return h.position.set(s-o*.7,o*.75,r-o*.5),i.add(h),{sky:a,key:l,fill:h,applyTheme(u){a.color.set(u.skyColor),a.groundColor.set(u.groundColor),a.intensity=u.skyIntensity,l.color.set(u.keyColor),l.intensity=u.keyIntensity,h.color.set(u.fillColor),h.intensity=u.fillIntensity},followAzimuth(u,d=0){let f=o*.85;l.position.set(s+Math.sin(u+.55)*f,d+Math.max(9,o*1.05),r+Math.cos(u+.55)*f),l.target.position.set(s,d,r),l.target.updateMatrixWorld()}}}function uM(i,t){let e=Ee.degToRad(i.rotation||0),n=Math.cos(e),s=-Math.sin(e),r=.6;for(let o=0;o<(t?.length||0);o++){let[a,l]=t[o],[c,h]=t[(o+1)%t.length],u=a-i.position[0],d=l-i.position[1],f=c-a,m=h-l,w=n*m-s*f;if(Math.abs(w)<1e-8)continue;let p=(u*s-d*n)/w;p>=0&&p<=1&&(r=Math.min(r,Math.abs((u*m-d*f)/w)-.1))}return Math.max(.1,r*2)}var Nh=class{constructor(t,e,n){this.anchor=t,this.group=new qt;let s=t.elevation??Math.max(1.85,e-.12);this.group.position.set(t.position[0],s,t.position[1]),this.group.rotation.y=Ee.degToRad(t.rotation??0),this.bulbMat=new me({color:"#f5efe2",emissive:"#ffe0a6",emissiveIntensity:0,roughness:.4});let r=t.subtype||"ceiling";if(r==="pendant"){let o=Math.max(.15,e-s),a=new vt(new Ge(.008,.008,o,8),new me({color:"#6b655d",roughness:.7}));a.position.y=o/2;let l=new vt(new ze(.18,20,14),this.bulbMat);l.scale.set(1.15,.78,1.15),this.group.add(a,l)}else if(r==="spots"||r==="spot"){let o=new vt(new Ge(.065,.065,.055,16),new me({color:"#393838",roughness:.52})),a=new vt(new Ge(.046,.046,.058,16),this.bulbMat);this.group.add(o,a)}else if(r==="strip"){let o=t.length??uM(t,n?.polygon),a=new vt(new ve(o,.025,.03),this.bulbMat);this.group.add(a)}else{let o=new vt(new Ge(.17,.17,.035,24),this.bulbMat);this.group.add(o)}this.hit=new vt(new ze(.32,10,8),new Ne({visible:!1})),this.hit.userData={kind:"light",id:t.id,roomId:t.roomId,name:t.name},this.group.add(this.hit),this.pointLight=new $n("#ffe2b0",0,5.5,1.6),this.pointLight.position.y=-.15,this.group.add(this.pointLight)}applyState(t={}){let e=!!t.on,n=Number.isFinite(t.brightness)?t.brightness:.8,s=t.color||dM(t.temp||3e3);this.bulbMat.color.set(e?"#fff7ea":"#aaa59d"),this.bulbMat.emissive.set(s),this.bulbMat.emissiveIntensity=e?.55+n*1.15:0,this.pointLight.color.set(s),this.pointLight.intensity=e?.4+n*2.1:0}};var mo=Ee.degToRad,dr=Ee.clamp;function P0(i){let t=new Set,e=new Set;i.traverse(n=>{if(n.geometry&&t.add(n.geometry),n.material){let s=Array.isArray(n.material)?n.material:[n.material];for(let r of s)e.add(r)}});for(let n of t)n.dispose?.();for(let n of e)n.dispose?.()}function Zu(i,t,e={}){let{theme:n,lowQuality:s=!1,viewMode:r,preserveDrawingBuffer:o=!1,editable:a=!1,onPick:l=()=>{},onMoveFurniture:c=()=>{},onLightToggle:h=()=>{},onFloorChange:u=()=>{},onProject:d}=e,f=typeof d=="function",m=new eo({canvas:i,antialias:!s,alpha:f,powerPreference:s?"low-power":"high-performance",preserveDrawingBuffer:o}),w=s,p=!!a;m.setPixelRatio(w?1:Math.min(window.devicePixelRatio||1,2)),m.toneMapping=$i,m.shadowMap.enabled=!0,m.shadowMap.type=qi,m.shadowMap.autoUpdate=!1;let x=new Vs,b=new rn(26,1,.2,200),v=Ds(t),_=n||v.theme||"natural",M=r||v.camera?.mode||"isometric",S=v.floors[0]?.id,g=null,y=null,E=null,R=null,P=new qt,F=new Cn;x.add(P);let D=new Map,N=new Map,H=new Map,z=null,U={az:0,el:0,dist:24,zoom:1,target:new I,pan:new I,goal:{az:32,el:48,dist:24,target:new I}},ot=Math.max(1,i.clientWidth||800),$=Math.max(1,i.clientHeight||500),W=!0,q=!1,ft=!document.hidden,yt=0,Lt=0,Bt=3,Zt=!0,J=null,st=!1;function It(){return v.floors.find(rt=>rt.id===S)||v.floors[0]}function et(){let rt=M==="top";U.goal.az=rt?0:v.camera.azimuth,U.goal.el=rt?89:v.camera.elevation,U.zoom=rt?1.08:v.camera.zoom,U.pan.set(0,0,0),U.az-=Math.round((U.az-U.goal.az)/360)*360,Qt()}function wt(){P0(P),E?.dispose(),R?.key.shadow.dispose()}function X(){let rt=f&&!p,Ht=Ui[_]||Ui.natural;x.background=rt?null:new Ut(Ht.background),b.fov=rt?14:26,b.updateProjectionMatrix();let Xt=Ht;rt&&Ht.id==="natural"?Xt={...Ht,skyColor:"#f1f6ff",skyIntensity:1.22,keyColor:"#fff4df",keyIntensity:2.04,fillIntensity:.59,exposure:1.07}:rt&&Ht.id==="night"&&(Xt={...Ht,skyColor:"#b0c5df",skyIntensity:.52,keyColor:"#becfe2",keyIntensity:.62,fillIntensity:.19,exposure:.97}),m.toneMappingExposure=Xt.exposure,R.applyTheme(Xt),Zt=!0}function $t(rt,Ht){rt.applyState(Ht),f&&!p&&(rt.pointLight.intensity*=3)}function tt({keepCamera:rt=!1}={}){dt(),rt||(S=v.floors[0]?.id,g=y=null,H.clear()),wt(),P.clear(),R&&(x.remove(R.sky,R.key,R.key.target,R.fill),R=null);let Ht=Ui[_]||Ui.natural;E=new Dh(_,v.materials,w),R=I0(x,Ht,v.bounds,{lowQuality:w}),X(),D=new Map,N=new Map;for(let Xt=0;Xt<v.floors.length;Xt++){let Yt=v.floors[Xt],ge=new qt;ge.position.y=Yt.elevation;let Pe=E0(Yt,E,{isGroundFloor:Xt===0,interiorCutHeight:Yt.interiorWallHeight??null}),gn=C0(Yt.furniture,E);ge.add(Pe.group,gn.group);let dn=[];for(let Xe of Yt.deviceAnchors||[]){if(Xe.kind!=="light")continue;let Oe=new Nh(Xe,Yt.height,Yt.rooms.find(Tn=>Tn.id===Xe.roomId)),nn=H.get(Xe.id);nn&&$t(Oe,nn),ge.add(Oe.group),N.set(Xe.id,Oe),dn.push(Oe)}P.add(ge),D.set(Yt.id,{floor:Yt,group:ge,arch:Pe,furn:gn,floorLights:dn})}D.has(S)||(S=v.floors[0]?.id),new $e().setFromObject(P).getBoundingSphere(F),z=new qt,z.visible=!1,P.add(z),gt(),mt(),rt?Qt():et(),O(1,!0),Zt=!0,le(3)}function mt(){let rt=It();if(rt){for(let[Ht,Xt]of D){Xt.group.visible=Xt.floor.elevation<=rt.elevation+.001;for(let Yt of Xt.floorLights)Yt.group.visible=Ht===rt.id;Xt.arch.setCutawayEnabled(M!=="top")}Zt=!0}}function gt(){if(!z||(P0(z),z.clear(),z.visible=!1,!y))return;let rt=D.get(S);if(!rt)return;let Ht=Ui[_]||Ui.natural,Xt=new ei({color:Ht.selectionColor});if(y.kind==="furniture"){let Yt=rt.furn.byId.get(y.id);if(!Yt)return;let ge=Yt.userData.dimensions||{width:.8,depth:.8,height:.7},Pe=.08,gn=new Vo(new ve(ge.width+Pe,.04,ge.depth+Pe)),dn=new fi(gn,Xt);dn.position.set(Yt.position.x,rt.floor.elevation+.03,Yt.position.z),dn.rotation.y=Yt.rotation.y,z.add(dn),z.visible=!0}else if(y.kind==="room"){let Yt=rt.floor.rooms.find(gn=>gn.id===y.id);if(!Yt||Yt.polygon.length<3)return;let ge=Yt.polygon.map(([gn,dn])=>new I(gn,rt.floor.elevation+.03,dn));ge.push(ge[0].clone());let Pe=new _e().setFromPoints(ge);z.add(new Vr(Pe,Xt)),z.visible=!0}}let Et=new I,Dt=new I,Kt=new I,Ft=new I;function ne(rt,Ht){let Xt=mo(rt),Yt=mo(Ht);Et.set(-Math.sin(Xt)*Math.cos(Yt),-Math.sin(Yt),-Math.cos(Xt)*Math.cos(Yt)),Dt.set(Math.cos(Xt),0,-Math.sin(Xt)),Kt.crossVectors(Dt,Et)}function Qt(){let rt=It();if(!rt)return;let Ht=rt.elevation,Xt=rt.height,Yt=rt.bounds,ge=f&&!p?.91:.76;if(g){let nn=rt.rooms.find(Tn=>Tn.id===g);nn&&(Yt=nn.bounds,ge=.78)}let Pe=new $e(new I(Yt.minX-.35,Ht-.15,Yt.minZ-.35),new I(Yt.maxX+.35,Ht+Xt*.9,Yt.maxZ+.35)),gn=Pe.getCenter(new I);ne(U.goal.az,U.goal.el);let dn=Math.tan(mo(b.fov/2))*ge,Xe=dn*b.aspect,Oe=2;for(let nn=0;nn<8;nn++){Ft.set(nn&1?Pe.max.x:Pe.min.x,nn&2?Pe.max.y:Pe.min.y,nn&4?Pe.max.z:Pe.min.z).sub(gn);let Tn=Ft.dot(Et);Oe=Math.max(Oe,Math.abs(Ft.dot(Dt))/Xe-Tn,Math.abs(Ft.dot(Kt))/dn-Tn)}U.goal.dist=Oe*U.zoom,U.goal.target.copy(gn).add(U.pan)}function O(rt,Ht=!1){let Xt=Ht?1:1-Math.exp(-rt*8),Yt=U.goal,ge=Math.abs(Yt.az-U.az)+Math.abs(Yt.el-U.el)+Math.abs(Yt.dist-U.dist)*2+U.target.distanceTo(Yt.target)*4;U.az+=(Yt.az-U.az)*Xt,U.el+=(Yt.el-U.el)*Xt,U.dist+=(Yt.dist-U.dist)*Xt,U.target.lerp(Yt.target,Xt),ne(U.az,U.el);let Pe=U.dist+Ft.copy(F.center).sub(U.target).dot(Et),gn=dr((Pe-F.radius)*.5,.2,8),dn=Math.max(200,Math.ceil(U.dist/100)*200,Pe+F.radius+1);(b.near!==gn||b.far!==dn)&&(b.near=gn,b.far=dn,b.updateProjectionMatrix()),b.position.copy(U.target).addScaledVector(Et,-U.dist),b.up.set(0,1,0),b.lookAt(U.target);let Xe=mo(U.az);if(M!=="top")for(let{arch:nn}of D.values())nn.setViewDirection(Math.sin(Xe),Math.cos(Xe),Ht,p?90:U.el);let Oe=It();return R?.followAzimuth(Xe,Oe?.elevation||0),(Ht||ge<=.002)&&(J===null||Math.abs(J-U.az)>.01)&&(Zt=!0),ge>.002}function le(rt=2){st||(Bt=Math.max(Bt,rt),ft&&!yt&&(Lt=performance.now(),yt=requestAnimationFrame(L)))}function ae(){if(!(st||q)&&(Zt&&(m.shadowMap.needsUpdate=!0,J=U.az,Zt=!1),m.render(x,b),f)){let rt=[];for(let Ht of D.get(S)?.floorLights||[])Ft.setFromMatrixPosition(Ht.group.matrixWorld).project(b),Math.abs(Ft.x)<=1&&Math.abs(Ft.y)<=1&&Math.abs(Ft.z)<=1&&rt.push({id:Ht.anchor.id,x:(1+Ft.x)/2,y:(1-Ft.y)/2});d(rt,U.az)}}function L(rt){if(yt=0,st||!ft)return;let Ht=Math.min(.05,Math.max(.001,(rt-Lt)/1e3));Lt=rt;let Xt=O(Ht,!1);for(let{arch:Yt}of D.values()){let ge=Yt.update(Ht);ge&&(Xt=!0),ge==="stopped"&&(Zt=!0)}(Xt||Bt>0||Zt)&&(ae(),Bt=Math.max(0,Bt-1)),ft&&(Xt||Bt>0)&&(yt=requestAnimationFrame(L))}function A(){if(st||q)return;let rt=i.getBoundingClientRect(),Ht=Math.round(rt.width),Xt=Math.round(rt.height);(!Ht||!Xt||Ht!==ot||Xt!==$)&&dt(),!(!Ht||!Xt)&&(Zt=!0,ot=Ht,$=Xt,m.setPixelRatio(w?1:Math.min(window.devicePixelRatio||1,2)),m.setSize(Ht,Xt,!1),b.aspect=Ht/Xt,b.updateProjectionMatrix(),Qt(),O(1,!0),ae())}let G=new Ks,Z=new St,at=new Gn(new I(0,1,0),0),Tt=new I,_t=null,nt=null,ut=new Map,j=null;function Rt(){_t=null,nt&&(nt.node.position.copy(nt.original),nt=null,gt(),Zt=!0,le(2)),i.style.cursor="grab"}function dt(){for(let rt of ut.keys())i.hasPointerCapture?.(rt)&&i.releasePointerCapture(rt);ut.clear(),j=null,Rt()}function pt(rt){ut.has(rt.pointerId)&&dt()}function Mt(rt){let Ht=i.getBoundingClientRect();Z.set((rt.clientX-Ht.left)/Ht.width*2-1,-((rt.clientY-Ht.top)/Ht.height)*2+1),G.setFromCamera(Z,b)}function zt(rt){Mt(rt);let Ht=D.get(S);if(!Ht)return null;let Xt=[...p?[]:Ht.floorLights.map(ge=>ge.hit),...Ht.furn.group.children,...Ht.arch.roomMeshes],Yt=G.intersectObjects(Xt,!0);for(let ge of Yt)if(!ge.object.userData?.isContactShadow&&ge.object.userData?.kind)return ge.object.userData;return null}let re=rt=>{if(st||q)return;if(ut.size>=2){dt();return}if(i.setPointerCapture?.(rt.pointerId),ut.set(rt.pointerId,{x:rt.clientX,y:rt.clientY}),ut.size===2){let[Xt,Yt]=[...ut.values()];j={dist:Math.hypot(Yt.x-Xt.x,Yt.y-Xt.y)||1,zoom:U.zoom},Rt();return}if(p&&y?.kind==="furniture"&&rt.button===0&&!rt.shiftKey){let Xt=zt(rt);if(Xt?.kind==="furniture"&&Xt.id===y.id){let Yt=It();if(at.constant=-(Yt?.elevation||0),Mt(rt),G.ray.intersectPlane(at,Tt)){let Pe=D.get(S)?.furn.byId.get(y.id);if(Pe){nt={id:y.id,node:Pe,original:Pe.position.clone(),x:rt.clientX,y:rt.clientY,offsetX:Pe.position.x-Tt.x,offsetZ:Pe.position.z-Tt.z,moved:!1},i.style.cursor="move";return}}}}let Ht=rt.button===1||rt.button===2||rt.shiftKey;_t={x:rt.clientX,y:rt.clientY,az:U.goal.az,el:U.goal.el,panX:U.pan.x,panZ:U.pan.z,isPan:Ht,moved:!1}},k=rt=>{if(!ut.has(rt.pointerId))return;if(ut.set(rt.pointerId,{x:rt.clientX,y:rt.clientY}),j&&ut.size>=2){let[Yt,ge]=[...ut.values()],Pe=Math.hypot(ge.x-Yt.x,ge.y-Yt.y)||1;U.zoom=dr(j.zoom*(j.dist/Pe),.35,2.2),Qt(),le();return}if(nt){if(!nt.moved&&Math.hypot(rt.clientX-nt.x,rt.clientY-nt.y)<=4)return;if(Mt(rt),G.ray.intersectPlane(at,Tt)){let Yt=Math.round((Tt.x+nt.offsetX)*20)/20,ge=Math.round((Tt.z+nt.offsetZ)*20)/20;nt.node.position.x=Yt,nt.node.position.z=ge,nt.moved=!0,gt(),Zt=!0,le()}return}if(!_t)return;let Ht=rt.clientX-_t.x,Xt=rt.clientY-_t.y;if(!_t.moved&&Math.hypot(Ht,Xt)>4&&(_t.moved=!0,i.style.cursor="grabbing"),!!_t.moved){if(_t.isPan||M==="top"){let Yt=U.dist*Math.tan(mo(b.fov/2))*2/Math.max(1,$),ge=mo(U.az);U.pan.x=_t.panX-(Math.cos(ge)*Ht+Math.sin(ge)*Xt)*Yt,U.pan.z=_t.panZ-(-Math.sin(ge)*Ht+Math.cos(ge)*Xt)*Yt}else U.goal.az=_t.az-Ht*.38,U.goal.el=dr(_t.el+Xt*.3,10,88.5);Qt(),le()}},Ot=rt=>{if(!ut.delete(rt.pointerId))return;if(ut.size<2&&(j=null),nt){let Yt=nt;nt=null,i.style.cursor="grab",Yt.moved&&!Yt.node.position.equals(Yt.original)&&c({id:Yt.id,position:[Math.round(Yt.node.position.x*100)/100,Math.round(Yt.node.position.z*100)/100]});return}if(!_t)return;let Ht=_t.moved||_t.isPan||Math.hypot(rt.clientX-_t.x,rt.clientY-_t.y)>4;if(_t=null,i.style.cursor="grab",Ht)return;let Xt=zt(rt);if(Xt?.kind==="light"){h(Xt.id);return}p&&(Xt?.kind==="furniture"||Xt?.kind==="room")?y={kind:Xt.kind,id:Xt.id}:y=null,gt(),l(Xt),le()},ht=rt=>{rt.preventDefault(),U.zoom=dr(U.zoom*Math.exp(rt.deltaY*.0012),.35,2.2),Qt(),le()},Pt=rt=>rt.preventDefault(),kt=()=>{ft=!st&&W&&!document.hidden&&!q,ft?le(2):dt()},bt=()=>{let rt=ft;kt(),!rt&&ft&&A()},te=rt=>{rt.preventDefault(),q=!0,kt(),wt()},jt=()=>{q=!1,kt(),tt({keepCamera:!0}),A(),le(3)};i.style.cursor="grab",i.addEventListener("pointerdown",re),i.addEventListener("pointermove",k),i.addEventListener("pointerup",Ot),i.addEventListener("pointercancel",dt),i.addEventListener("lostpointercapture",pt),i.addEventListener("webglcontextlost",te),i.addEventListener("webglcontextrestored",jt),i.addEventListener("wheel",ht,{passive:!1}),i.addEventListener("contextmenu",Pt),typeof document<"u"&&document.addEventListener("visibilitychange",bt);let Ce=null,Re=null;return typeof ResizeObserver<"u"&&(Ce=new ResizeObserver(()=>A()),Ce.observe(i)),typeof IntersectionObserver<"u"&&(Re=new IntersectionObserver(([rt])=>{W=rt.isIntersecting,bt()}),Re.observe(i)),tt({keepCamera:!1}),A(),{get plan(){return v},get theme(){return _},get viewMode(){return M},get floorId(){return S},get selected(){return y},setPlan(rt,{keepCamera:Ht=rt.id===v.id}={}){v=Ds(rt),tt({keepCamera:Ht}),A()},setTheme(rt){!Ui[rt]||rt===_||(_=rt,tt({keepCamera:!0}))},setLowQuality(rt){w=!!rt,m.setPixelRatio(w?1:Math.min(window.devicePixelRatio||1,2)),tt({keepCamera:!0})},setViewMode(rt,{instant:Ht=!1}={}){dt(),M=rt==="top"?"top":"isometric",et(),mt(),Ht?(O(1,!0),ae()):le(4)},setFloor(rt){!D.has(rt)||rt===S||(dt(),U.pan.set(0,0,0),S=rt,g=null,y=null,mt(),gt(),Qt(),u(rt),le(4))},focusRoom(rt){dt(),g=rt||null,U.pan.set(0,0,0),Qt(),le(4)},setSelected(rt){nt&&(rt?.kind!=="furniture"||rt.id!==nt.id)&&dt(),y=rt,gt(),le(2)},setEditable(rt){let Ht=p!==!!rt;if(Ht&&dt(),p=!!rt,Ht&&f){X();for(let[Xt,Yt]of N)H.has(Xt)&&$t(Yt,H.get(Xt));Qt(),O(1,!0)}le(2),!p&&y?.kind==="furniture"&&(y=null,gt(),le(2))},setLightState(rt,Ht){H.set(rt,Ht);let Xt=N.get(rt);Xt&&($t(Xt,Ht),le(2))},resetView(){dt(),g=null,et(),le(4)},zoomBy(rt){st||!Number.isFinite(rt)||rt<=0||(dt(),U.zoom=dr(U.zoom/rt,.35,2.2),Qt(),le())},setCamera({azimuth:rt,elevation:Ht,zoom:Xt}={},Yt=!0){Number.isFinite(rt)&&(U.goal.az=rt),Number.isFinite(Ht)&&(U.goal.el=dr(Ht,8,89.2)),Number.isFinite(Xt)&&(U.zoom=dr(Xt,.35,2.2)),Qt(),Yt?(O(1,!0),ae()):le(4)},renderSnapshot(rt="image/png"){return O(1,!0),Zt=!0,ae(),i.toDataURL(rt)},resize:A,dispose(){st||(st=!0,dt(),ft=!1,yt&&cancelAnimationFrame(yt),Ce?.disconnect(),Re?.disconnect(),i.removeEventListener("pointerdown",re),i.removeEventListener("pointermove",k),i.removeEventListener("pointerup",Ot),i.removeEventListener("pointercancel",dt),i.removeEventListener("lostpointercapture",pt),i.removeEventListener("webglcontextlost",te),i.removeEventListener("webglcontextrestored",jt),i.removeEventListener("wheel",ht),i.removeEventListener("contextmenu",Pt),typeof document<"u"&&document.removeEventListener("visibilitychange",bt),wt(),m.dispose())}}}var L0=`#hc-switchboard{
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
  #hc-switchboard .hc-rooms:has(button:nth-child(8)) button{gap:6px;padding-inline:clamp(6px,.75cqw,12px)}
  #hc-switchboard:lang(en) .hc-rooms:has(button:nth-child(8)) button{flex-direction:column;gap:4px;padding-inline:6px;font-size:13px}
}
@container hc (max-width:687px) and ((min-height:421px) or (max-width:559px)) {
  #hc-switchboard .hc-product{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto}
  #hc-switchboard .hc-home{--home-right:var(--side)}
  #hc-switchboard .hc-nav{padding-bottom:0}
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
  #hc-switchboard .hc-rooms:has(button:nth-child(8)) button{min-width:48px;padding-inline:7px}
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
`;var D0=`#hc-switchboard .hc-control{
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
 #hc-switchboard .hc-control .hc-dimmer{max-width:min(100%,clamp(35cqh,100cqh - 440px,40cqh))}
 #hc-switchboard .hc-control .hc-list{display:flex;flex-direction:column}
 #hc-switchboard .hc-control .hc-list .hc-row{min-height:44px}
}
@container hc (max-width:687px) and ((min-height:421px) or (max-width:559px)) {
 #hc-switchboard .hc-control{flex-direction:row;align-items:center;justify-content:space-between;gap:3.1cqw;--inset:clamp(12px,4.6cqw,24px);padding:14px calc(var(--side) + var(--inset)) calc(14px + var(--safe-bottom,0px)) calc(var(--left) + var(--inset));box-shadow:0 -1px #2127270a}
 #hc-switchboard .hc-control .hc-device{width:45%;padding:0;align-self:center;display:flex;flex-direction:column;align-items:center;min-width:0}
 #hc-switchboard .hc-control .hc-choice{order:2;width:calc(100% + 20px);margin:8px -10px -6px}
 #hc-switchboard .hc-control .hc-choice button{min-width:36px;height:41px}
 #hc-switchboard .hc-control .hc-name{font-size:14px;white-space:nowrap}
 #hc-switchboard .hc-control .hc-dimmer{width:min(100%,195px,26cqh)}
 #hc-switchboard .hc-control .hc-measure{font-size:min(clamp(27px,8cqw,41px),5.3cqh)}
 #hc-switchboard .hc-control .hc-mainpower{bottom:-8%;height:40px}
 #hc-switchboard .hc-control .hc-mainpower svg{width:18px}
 #hc-switchboard .hc-control .hc-needle i{width:2.5px;left:calc(50% - 1.25px)}
 #hc-switchboard .hc-control .hc-channels{align-self:stretch;margin-left:1.1cqw;min-width:0;contain:size}
 #hc-switchboard .hc-control .hc-list-title{height:41px}
 #hc-switchboard .hc-control .hc-open{font-size:14px;font-weight:580}
 #hc-switchboard .hc-control .hc-open svg{display:block}
 #hc-switchboard .hc-control .hc-channel{font-size:13px;gap:4px}
 #hc-switchboard .hc-control .hc-measure.hc-text{font-size:12px}
 #hc-switchboard .hc-control .hc-list .hc-channel svg{display:none}
 #hc-switchboard .hc-control .hc-list .hc-channel .hc-reading{font-size:12px}
 #hc-switchboard .hc-control .hc-list .hc-toggle{width:40px}
 #hc-switchboard .hc-control .hc-list .hc-toggle i{width:32px;height:20px}
 #hc-switchboard .hc-control .hc-list .hc-toggle i:after{width:16px;height:16px}
 #hc-switchboard .hc-control .hc-list .hc-toggle[aria-checked=true] i:after{transform:translateX(12px)}
 #hc-switchboard .hc-control .hc-row{height:clamp(44px,7.8cqh,55px);gap:1px}
 #hc-switchboard .hc-control .hc-tray .hc-channel{gap:12px}
}
@container hc (max-width:355px){
 #hc-switchboard .hc-control .hc-device{width:43%}
 #hc-switchboard .hc-control .hc-mainpower{bottom:-10%;height:36px}
 #hc-switchboard .hc-control .hc-name{font-size:13px}
 #hc-switchboard .hc-control .hc-choice button{min-width:32px}
 #hc-switchboard .hc-control .hc-list .hc-channel{letter-spacing:-.02em;font-size:12.5px}
 #hc-switchboard .hc-control .hc-open{gap:3px;font-size:13px}
}

@container hc (max-height:525px) {
 #hc-switchboard .hc-control{padding-top:calc(4px + var(--safe-top,0px));padding-bottom:calc(5px + var(--safe-bottom,0px))}
 #hc-switchboard .hc-control .hc-choice{margin-top:0;margin-bottom:0}
 #hc-switchboard .hc-control .hc-device{padding-bottom:0}
 #hc-switchboard .hc-control .hc-mainpower{bottom:-8%;height:39px}
 #hc-switchboard .hc-control .hc-mainpower svg{width:17px}
 #hc-switchboard .hc-control .hc-list-title{height:42px}
 #hc-switchboard .hc-control .hc-row{height:44px}
 #hc-switchboard .hc-control .hc-measure.hc-text{font-size:12px}
}
@container hc (max-height:420px) and (min-width:560px) {
 #hc-switchboard .hc-control{--inset:14px}
 #hc-switchboard .hc-control .hc-name{font-size:14px}
 #hc-switchboard .hc-control .hc-device{flex:1;justify-content:center;min-height:0}
 #hc-switchboard .hc-control .hc-dimmer{width:min(43cqh,calc(100cqh - var(--safe-top,0px) - var(--safe-bottom,0px) - 113px))}
 #hc-switchboard .hc-control .hc-channels{flex:none}
 #hc-switchboard .hc-control .hc-list{display:none}
 #hc-switchboard .hc-control .hc-list-title{justify-content:center;border-top:1px solid var(--stroke);border-bottom:none}
}
@container hc (max-height:420px) and (max-width:559px) {
 #hc-switchboard .hc-control{padding-top:4px;padding-bottom:calc(12px + var(--safe-bottom,0px))}
 #hc-switchboard .hc-control .hc-device{width:100%;flex-direction:row;justify-content:space-between}
 #hc-switchboard .hc-control .hc-choice{order:0;width:auto;flex:1;margin:0 6px 0 -6px}
 #hc-switchboard .hc-control .hc-dimmer{width:90px;flex:none}
 #hc-switchboard .hc-control .hc-name{font-size:13px}
 #hc-switchboard .hc-control .hc-choice button{min-width:32px}
 #hc-switchboard .hc-control .hc-measure{font-size:18px}
 #hc-switchboard .hc-control .hc-measure.hc-text{font-size:10px}
 #hc-switchboard .hc-control .hc-mainpower{bottom:-12%;height:36px}
 #hc-switchboard .hc-control .hc-channels{display:none}
}
`;var Ha=i=>`<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${i}"/></svg>`,N0=Ha("m9 5 7 7-7 7"),mM=Array.from({length:81},(i,t)=>`<path transform="rotate(${-140+3.5*t} 125 125)" d="M125 6v${t%8?8:15}" stroke-width="${t%8?1.2:2}" stroke-linecap="round"/>`).join("");function U0(i,t){let e=t.getBoundingClientRect(),n=i.clientX-e.left-e.width/2,s=i.clientY-e.top-e.height/2;return{angle:Math.atan2(n,-s)*180/Math.PI,radius:Math.hypot(n,s)/e.width}}var ur=i=>i?.on?Math.max(1,Math.min(100,Math.round(i.percent)||1)):0,go=i=>!!i?.available&&!i.busy;function F0(i,{chinese:t,onSelect:e,onSend:n}){let s=(et,wt)=>t?et:wt,r=s("\u5168\u90E8\u706F\u5149","All lights"),o=s("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"),a=s("\u5DF2\u5173","Off"),l=s("\u4E0D\u53EF\u7528","Unavailable"),c=et=>i.querySelector(et);i.setAttribute("aria-label",s("\u706F\u5149\u8C03\u8282","Light controls")),i.innerHTML=`<style>${D0}</style>
    <p class="hc-empty" role="status" hidden>${o}</p>
    <section class="hc-device">
      <div class="hc-choice">
        <button type="button" data-icon="prev" aria-label="${s("\u4E0A\u4E00\u76CF\u706F","Previous light")}">${Ha("m15 5-7 7 7 7")}</button>
        <button type="button" class="hc-name" aria-haspopup="dialog"><span></span></button>
        <button type="button" data-icon="next" aria-label="${s("\u4E0B\u4E00\u76CF\u706F","Next light")}">${N0}</button>
      </div>
      <div class="hc-dimmer">
        <svg class="hc-scale" aria-hidden="true" viewBox="0 0 250 250">${mM}</svg>
        <div class="hc-dial" aria-hidden="true">
          <div class="hc-grip"></div>
          <div class="hc-face">
            <div class="hc-needle"><i></i></div>
            <div class="hc-measure"><span></span><small>%</small></div>
          </div>
        </div>
        <input class="hc-range" type="range" min="1" max="100" step="1" aria-label="${s("\u4EAE\u5EA6","Brightness")}">
        <button type="button" class="hc-mainpower">${Ha("M12 2v9m-5-6a9 9 0 1 0 10 0")}</button>
      </div>
    </section>
    <div class="hc-channels">
      <div class="hc-list-title">
        <button type="button" class="hc-open" aria-haspopup="dialog">${r}${N0}</button>
      </div>
      <div class="hc-list"></div>
    </div>
    <div class="hc-overlay" hidden>
      <section role="dialog" aria-label="${r}" aria-modal="true" class="hc-tray">
        <header><h2>${r}</h2><button type="button" data-icon="close" aria-label="${s("\u6536\u8D77","Close")}">${Ha("M6 6l12 12M6 18 18 6")}</button></header>
        <div class="hc-tray-list"></div>
      </section>
    </div>`;let h=c(".hc-device"),u=c(".hc-channels"),d=c(".hc-empty"),f=c(".hc-range"),m=c(".hc-dimmer"),w=c(".hc-scale").children,p=c(".hc-name"),x=c(".hc-mainpower"),b=c(".hc-measure"),v=c(".hc-open"),_=c("[data-icon=close]"),M=c(".hc-overlay"),S=c("[data-icon=prev]"),g=c("[data-icon=next]"),y=c(".hc-list"),E=c(".hc-tray-list"),R=new Map,P=new Set,F=[],D,N,H,z=!1;function U(et=!0){M.hidden||(M.hidden=!0,p.setAttribute("aria-expanded","false"),v.setAttribute("aria-expanded","false"),et&&H?.focus({preventScroll:!0}),H=null)}function ot(et){D&&(Bt(),H=et.currentTarget,M.hidden=!1,p.setAttribute("aria-expanded","true"),v.setAttribute("aria-expanded","true"),_.focus({preventScroll:!0}),E.scrollTop=0)}M.onclick=et=>{et.target===M&&U()},M.onkeydown=et=>{if(et.key==="Escape")et.stopPropagation(),U();else if(et.key==="Tab"){let wt=M.querySelectorAll("button:enabled"),X=wt[wt.length-1];(et.shiftKey&&et.target===_||!et.shiftKey&&et.target===X)&&(et.preventDefault(),(et.shiftKey?X:_).focus())}},v.onclick=p.onclick=ot,_.onclick=()=>U();function $(et){Bt(),U(),e(et)}function W(et){F.length>1&&$(F[(F.indexOf(D)+et+F.length)%F.length].id)}async function q(et,wt){if(z||P.has(et)||!go(F.find($t=>$t.id===et)))return;N?.id===et&&Bt();let X=P;X.add(et);try{await n(et,wt)}finally{X.delete(et)}}S.onclick=()=>W(-1),g.onclick=()=>W(1),x.onclick=()=>{D&&q(D.id,null)};function ft(et,wt){let X=document.createElement("div");X.className="hc-row",X.dataset.id=et,X.innerHTML=`<button type="button" class="hc-channel">
      ${Ha("M8 16c0-3-3-3-3-7a7 7 0 0 1 14 0c0 4-3 4-3 7zm1 3h6m-5 3h4")}
      <span class="hc-label"></span><span class="hc-reading"></span>
    </button><button type="button" class="hc-toggle" role="switch"><i></i></button>`;let[$t,tt]=X.children;return $t.onclick=()=>$(et),tt.onclick=()=>q(et,null),wt.append(X),{row:X,choose:$t,toggle:tt,label:X.querySelector(".hc-label"),reading:X.querySelector(".hc-reading")}}function yt(et){return et.available?et.on?et.dimmable?ur(et)+"%":s("\u5DF2\u5F00","On"):a:l}function Lt(et){let wt=D.available&&D.dimmable,X=wt?String(et):yt(D);b.firstElementChild.textContent=X,b.lastElementChild.hidden=!wt,b.classList.toggle("hc-text",!wt),f.value=String(et||1),f.setAttribute("aria-valuetext",wt&&et?et+"%":yt(D)),m.style.setProperty("--sweep",-140+2.8*et+"deg"),m.dataset.numeric=wt;for(let $t=0;$t<w.length;++$t)w[$t].setAttribute("stroke",D.available&&et&&$t<=.8*et?"var(--signal)":$t%8?"var(--stroke)":"var(--secondary-ink)")}function Bt(){let et=N;N=null,et?.pointer!=null&&f.hasPointerCapture(et.pointer)&&f.releasePointerCapture(et.pointer),et&&D&&Lt(ur(D))}function Zt(){let et=N;N=null,!(!et||et.id!==D?.id||!go(D)||!D.dimmable)&&(et.value>0&&et.value!==et.start&&q(D.id,et.value),!z&&D&&Lt(ur(D)))}function J(et){if(et.pointerId!==N?.pointer)return;let wt;if(N.linear){let X=et.clientX-N.x-et.clientY+N.y;if(!N.moved&&Math.abs(X)<3)return;N.moved=!0,wt=N.start+X*.62}else{let{angle:X,radius:$t}=U0(et,f);if($t<.13)return;X-N.angle>180&&(X-=360),X-N.angle<-180&&(X+=360),N.angle=Math.max(-145,Math.min(145,X)),wt=(N.angle+140)/2.8}N.value=Math.max(1,Math.min(100,Math.round(wt))),Lt(N.value)}f.onpointerdown=et=>{if(et.button!==0||N||f.disabled||!D)return;et.preventDefault(),f.setPointerCapture(et.pointerId);let{angle:wt,radius:X}=U0(et,f);N={id:D.id,pointer:et.pointerId,linear:X<.32,angle:wt,x:et.clientX,y:et.clientY,value:ur(D),start:ur(D)},N.linear||J(et)},f.onpointermove=J,f.onpointerup=et=>{N?.pointer===et.pointerId&&Zt()},f.onpointercancel=f.onlostpointercapture=et=>{N?.pointer===et.pointerId&&Bt()},f.oninput=()=>{N?.pointer!=null||f.disabled||!D||(N={id:D.id,start:ur(D),value:f.valueAsNumber},Lt(N.value))},f.onchange=()=>{N?.pointer==null&&Zt()},f.onblur=()=>{N?.pointer==null&&Bt()};function st(et,wt){if(z)return;let X=D?.id;F=et,D=F.find(tt=>tt.id===wt)||F[0],(!go(D)||!D.dimmable||N?.id!==D.id)&&Bt(),d.hidden=!!D,h.hidden=u.hidden=!D,D||U(!1);let $t=new Set(F.map(tt=>tt.id));for(let[tt,mt]of R)if(!$t.has(tt)){for(let{row:gt}of mt)gt.remove();R.delete(tt)}if(D){if(F.forEach((tt,mt)=>{let{id:gt,name:Et}=tt;R.has(gt)||R.set(gt,[ft(gt,y),ft(gt,E)]);for(let{row:Dt,choose:Kt,toggle:Ft,label:ne,reading:Qt}of R.get(gt)){let O=Dt.parentNode;O.children[mt]!==Dt&&O.insertBefore(Dt,O.children[mt]),Dt.dataset.current=tt===D,ne.textContent=Et,Kt.title=Et,Kt.setAttribute("aria-pressed",String(tt===D)),Qt.textContent=yt(tt),Ft.setAttribute("aria-label",Et),Ft.setAttribute("aria-checked",String(!!tt.on)),Ft.disabled=!go(tt)}}),D.id!==X&&y.clientHeight){let tt=y.getBoundingClientRect(),mt=R.get(D.id)[0].row.getBoundingClientRect();mt.top<tt.top?y.scrollTop+=mt.top-tt.top:mt.bottom>tt.bottom&&(y.scrollTop+=mt.bottom-tt.bottom)}p.firstElementChild.textContent=p.title=D.name,p.setAttribute("aria-label",D.name+s("\uFF0C\u67E5\u770B\u5168\u90E8\u706F\u5149",", show all lights")),S.disabled=g.disabled=F.length<2,x.disabled=!go(D),x.setAttribute("aria-pressed",String(!!D.on)),x.setAttribute("aria-label",s("\u5F00\u5173 ","Power ")+D.name),f.disabled=!go(D)||!D.dimmable,f.setAttribute("aria-label",D.name+s("\u4EAE\u5EA6"," brightness")),N||Lt(ur(D))}}function It(){Bt(),P=new Set}return st([],null),{update:st,cancel:Bt,resetBindings:It,showList:et=>ot({currentTarget:et}),destroy(){z=!0,Bt(),U(!1),i.replaceChildren(),R.clear(),F=[],D=null}}}var gM={cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',map:'<path d="M10 3H3v18h12m3 0h3V3h-7M3 11h4m3 0h4m0 4V3m0 18v-3"/>',moon:'<path d="M20.8 14.7A9 9 0 0 1 9.35 3.2 9 9 0 1 0 20.8 14.7Z"/>',day:'<circle cx="12" cy="12" r="4.4"/><path d="M12 1.7V4m0 16v2.3M1.7 12H4m16 0h2.3M4.7 4.7l1.6 1.6m11.4 11.4 1.6 1.6M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',relax:'<path d="M5 11V8q0-4 4-4h6q4 0 4 4v3M4 19v2m16-2v2M2 12a2 2 0 0 1 4 0v2h12v-2a2 2 0 1 1 4 0v4q0 3-3 3H5q-3 0-3-3z"/>',meal:'<path d="M4 3v6q0 2 3 2t3-2V3M7 3v18M19 21V3c-2 0-4 4-4 9h4"/>',bed:'<path d="M7 4h10l2.7 10.5H4.3ZM12 14.5V21m-4.5 0h9m0-6.5V18"/>',work:'<path d="m9 3 6 0 3 7H6ZM12 10v11m-4 0h8"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',more:'<g stroke-width="3.4"><path d="M5 12h.01m7 0h.01m7 0h.01"/></g>',home:'<path d="m3 11 9-8 9 8v10h-6v-7H9v7H3z"/>',room:'<path d="M4 21V3h16v18M2 21h20M15 12h1"/>',expand:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',edit:'<path d="m4 16 13-13 4 4-13 13-5 1zM14 6l4 4"/>'};function vi(i){return`<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${gM[i]}</svg>`}function xM(i){if(!i)return"home";let t=[i.type,i.name].join(" ");return/living|lounge|起居|客厅/i.test(t)?"relax":/dining|kitchen|餐|厨/i.test(t)?"meal":/bed|卧/i.test(t)?"bed":/study|office|书房|工作/i.test(t)?"work":"room"}function yM(){return`<svg viewBox="0 0 48 48" aria-hidden="true">
    <g stroke="currentColor" opacity=".56" stroke-width=".9">${Array.from({length:40},(t,e)=>`<path d="M24 2v${e%10?2:4}" transform="rotate(${9*e} 24 24)"/>`).join("")}</g>
    <g class="hc-rose"><path d="M24 10L19.5 24H28.5Z" fill="var(--signal)"/>
    <path d="M24 38L19.5 24H28.5Z" fill="currentColor" opacity=".72"/></g></svg>`}function Ju(i,t){let e=(W,q)=>t.chinese?W:q,n=document.createElement("div");n.id="hc-switchboard",n.lang=e("zh-CN","en"),n.innerHTML=`<style></style>
    <div class="hc-product">
      <section class="hc-home">
        <header class="hc-head">
          <button type="button" class="hc-menu">${vi("menu")}</button>
          <div class="hc-title"><h2></h2>
            <select class="hc-plan" hidden></select>
            <div class="hc-sub"><span class="hc-hint"></span><span class="hc-status" role="status"></span></div>
          </div>
          <div class="hc-tools">
            <button type="button" data-view="isometric">${vi("cube")}</button>
            <button type="button" data-view="top">${vi("map")}</button>
            <span></span>
            <button type="button" class="hc-theme"></button>
            <button type="button" class="hc-expand"></button>
            <button type="button" class="hc-more" aria-expanded="false">${vi("more")}</button>
          </div>
          <div class="hc-options" hidden>
            <button type="button" class="hc-edit">${vi("edit")}${e("\u7F16\u8F91\u6237\u578B","Edit floor plan")}</button>
            <button type="button" class="hc-library-btn">${vi("home")}${e("\u6211\u7684\u6237\u578B","My plans")}</button>
            <button type="button" class="hc-progress">${e("\u914D\u7F6E\u8FDB\u5EA6","Setup")}</button>
            <button type="button" class="hc-template">${e("\u4EE5\u5357\u7A97\u4E3A\u6A21\u677F","Use Southlight")}</button>
            <button type="button" class="hc-show-lights">${e("\u5168\u90E8\u706F\u5149","All lights")}</button>
            <button type="button" class="hc-rail"></button>
          </div>
        </header>
        <section class="hc-field">
          <div class="hc-render"><div class="hc-points"></div></div>
          <div class="hc-corners">
            <button type="button" class="hc-north">${yM()}</button>
            <div class="hc-zoom">
              <button type="button" class="hc-out">${vi("minus")}</button>
              <button type="button" class="hc-in">${vi("plus")}</button>
            </div>
          </div>
          <span class="hc-fallback" hidden>${e("\u65E0\u6CD5\u663E\u793A\u4E09\u7EF4\u6237\u578B\uFF0C\u8BF7\u68C0\u67E5 WebGL 2 \u652F\u6301\u3002","3D view unavailable. Check WebGL 2 support.")}</span>
        </section>
        <nav class="hc-nav">
          <select class="hc-floor" hidden></select>
          <div class="hc-rooms"></div>
        </nav>
      </section>
      <aside class="hc-control"></aside>
    </div>`;let s=W=>n.querySelector(W),r=s(".hc-render"),o=t.canvas||document.createElement("canvas");r.prepend(o),s("style").textContent=L0,i.append(n);let a=s(".hc-product"),l=s(".hc-rooms"),c=s(".hc-points"),h=s(".hc-rose"),u=s(".hc-options"),d=s(".hc-more"),f=s(".hc-plan"),m=s(".hc-floor"),w=s(".hc-expand"),p=new Map,x=(W,q)=>{W.setAttribute("aria-label",q),W.title=q};x(s(".hc-control"),e("\u706F\u5149\u8C03\u8282","Light controls")),x(s(".hc-nav"),e("\u9009\u62E9\u623F\u95F4","Select a room")),x(o,e("\u4E09\u7EF4\u6237\u578B\uFF0C\u53EF\u62D6\u52A8\u65CB\u8F6C\u6216\u53CC\u6307\u7F29\u653E","3D floor plan. Drag to rotate or pinch to zoom")),x(d,e("\u66F4\u591A\u5DE5\u5177","More tools")),x(f,e("\u5207\u6362\u6237\u578B","Switch floor plan")),x(m,e("\u697C\u5C42","Floor")),x(s(".hc-menu"),e("\u83DC\u5355","Menu")),x(s(".hc-north"),e("\u91CD\u7F6E\u89C6\u89D2","Reset view")),x(s(".hc-in"),e("\u653E\u5927","Zoom in")),x(s(".hc-out"),e("\u7F29\u5C0F","Zoom out")),x(s('[data-view="isometric"]'),e("\u7ACB\u4F53\u89C6\u56FE","3D view")),x(s('[data-view="top"]'),e("\u5E73\u9762\u89C6\u56FE","Top view"));let b={lights:[]},v=null,_=[],M=0,S=!1,g,y,E=!1,R=F0(s(".hc-control"),{chinese:t.chinese,onSelect:D,onSend:(W,q)=>t.onSend(W,q??void 0)});function P(W){S=!!W,a.classList.toggle("hc-expanded",S),w.setAttribute("aria-pressed",String(S)),w.innerHTML=vi(S?"collapse":"expand"),x(w,S?e("\u663E\u793A\u706F\u5149\u63A7\u5236","Show lights"):e("\u653E\u5927\u6237\u578B","Expand model"))}let F=W=>{u.hidden=!W,d.setAttribute("aria-expanded",String(W))};d.onclick=()=>F(u.hidden),n.addEventListener("pointerdown",W=>{!d.contains(W.target)&&!u.contains(W.target)&&F(!1)}),n.addEventListener("focusout",W=>{n.contains(W.relatedTarget)||F(!1)}),u.onclick=()=>F(!1),n.addEventListener("keydown",W=>{W.key!=="Escape"||W.defaultPrevented||(u.hidden?S&&t.onExpand?.(!1):(F(!1),d.focus()))}),s(".hc-menu").hidden=!t.onMenu,s(".hc-menu").onclick=()=>t.onMenu?.(),s(".hc-edit").onclick=()=>t.onEdit?.(),s(".hc-show-lights").onclick=()=>{d.focus(),R.showList(d)},s(".hc-library-btn").onclick=()=>t.onLibrary?.(),s(".hc-progress").onclick=()=>t.onGuide?.(),s(".hc-template").onclick=()=>t.onTemplate?.(),s(".hc-rail").onclick=()=>t.onRail?.(),s(".hc-north").onclick=()=>t.onReset(),s(".hc-in").onclick=()=>t.onZoom(1.2),s(".hc-out").onclick=()=>t.onZoom(1/1.2),s(".hc-theme").onclick=()=>t.onTheme(b.theme==="night"?"natural":"night");for(let W of n.querySelectorAll("[data-view]"))W.onclick=()=>t.onView(W.dataset.view);w.hidden=!t.onExpand,w.onclick=()=>t.onExpand(!S),m.onchange=()=>t.onFloor(m.value),f.onchange=()=>{let W=f.value;f.value=b.planId,t.onPlan?.(W)};function D(W){E||!b.lights.some(q=>q.id===W)||(v=W,N())}function N(){let W=b.lights;W.some(q=>q.id===v)||(v=(W.find(q=>q.available&&q.on)||W.find(q=>q.available)||W[0])?.id??null),R.update(W,v);for(let[q,ft]of p)W.some(yt=>yt.id===q)||(ft.remove(),p.delete(q));for(let q of W){let ft=p.get(q.id);ft||(ft=document.createElement("button"),ft.className="hc-pin",ft.type="button",ft.hidden=!0,ft.append(document.createElement("i")),ft.onclick=()=>D(q.id),c.append(ft),p.set(q.id,ft)),x(ft,q.name),ft.dataset.lit=String(q.on&&q.available),ft.setAttribute("aria-pressed",String(q.id===v))}H(_,M)}function H(W,q){if(E||(_=W,M=q,h.setAttribute("transform",`rotate(${-q} 24 24)`),!p.size||!r.clientWidth))return;let ft=r.clientWidth,yt=r.clientHeight,Lt=r.getBoundingClientRect(),Bt=l.parentElement.getBoundingClientRect(),Zt=Math.max(22,Bt.left-Lt.left),J=Math.min(ft-22,Bt.right-Lt.left),st=new Map(W.map(wt=>[wt.id,wt])),It=[],et=[v,...p.keys()];for(let wt of new Set(et)){let X=p.get(wt);if(!X)continue;let $t=st.get(wt),tt=$t?.x*ft,mt=$t?.y*yt;X.hidden=!(tt>=Zt&&tt<=J&&mt>=22&&mt<=yt-22)||It.some(gt=>Math.abs(gt.x-tt)<43&&Math.abs(gt.y-mt)<43),X.hidden||(It.push({x:tt,y:mt}),X.style.left=tt+"px",X.style.top=mt+"px")}}function z(){let W=l.querySelector("[aria-pressed=true]");if(!W||!l.clientWidth)return;let q=W.getBoundingClientRect(),ft=l.getBoundingClientRect();W===l.firstElementChild?l.scrollLeft=0:q.left<ft.left?l.scrollLeft+=q.left-ft.left:q.right>ft.right&&(l.scrollLeft+=q.right-ft.right)}let U=new ResizeObserver(()=>{cancelAnimationFrame(y),y=requestAnimationFrame(z)});U.observe(l);function ot(W,q,ft){let yt=JSON.stringify(q.map(Lt=>[Lt.id,Lt.name]));W.dataset.items!==yt&&(W.replaceChildren(...q.map(Lt=>new Option(Lt.name||Lt.id,Lt.id))),W.dataset.items=yt),W.value=ft,W.hidden=q.length<2}function $(W){if(E)return;b.planId!==W.planId&&R.resetBindings(),(b.planId!==W.planId||b.floorId!==W.floorId)&&(v=null,R.update([],null)),b=W,a.classList.toggle("hc-empty-plan",!b.lights.length),w.hidden=!t.onExpand||!b.lights.length,s(".hc-show-lights").hidden=!b.lights.length;let q=b.theme==="night";n.dataset.theme=b.theme,n.classList.toggle("dark",q),s(".hc-title h2").textContent=b.title,s(".hc-title h2").title=b.title,s(".hc-status").textContent=b.status||"",s(".hc-hint").textContent=b.hint||"",s(".hc-edit").hidden=!b.canEdit,s(".hc-rail").hidden=!t.onRail,s(".hc-rail").textContent=b.safeCanvas?e("\u5207\u6362\u5230\u5168\u5BBD\u753B\u5E03","Use full width"):e("\u5207\u6362\u5230\u5B89\u5168\u533A\u753B\u5E03","Use inset canvas"),s(".hc-library-btn").hidden=!t.onLibrary,s(".hc-progress").hidden=!t.onGuide||!b.saved,s(".hc-template").hidden=!t.onTemplate||b.saved,d.classList.toggle("hc-lights-only",!t.onLibrary&&!b.canEdit),d.hidden=!t.onLibrary&&!b.canEdit&&!b.lights.length,s(".hc-theme").innerHTML=vi(q?"day":"moon"),x(s(".hc-theme"),q?e("\u6D45\u8272\u5916\u89C2","Light theme"):e("\u6DF1\u8272\u5916\u89C2","Dark theme"));for(let Lt of n.querySelectorAll("[data-view]"))Lt.setAttribute("aria-pressed",String(b.view===Lt.dataset.view));P(b.expanded),ot(f,b.plans||[],b.planId),ot(m,b.floors,b.floorId);let ft=[null,...b.rooms],yt=JSON.stringify(ft.map(Lt=>[Lt?.id,Lt?.name,Lt?.type]));yt!==g&&(g=yt,l.replaceChildren(...ft.map(Lt=>{let Bt=document.createElement("button");Bt.type="button",Bt.innerHTML=vi(xM(Lt));let Zt=Lt?Lt.name||Lt.id:e("\u5168\u90E8","All"),J=document.createElement("span");return J.textContent=Zt,Bt.title=Zt,Bt.append(J),Bt.onclick=()=>t.onRoom(Lt?.id??null),Bt})));for(let[Lt,Bt]of Array.from(l.children).entries())Bt.setAttribute("aria-pressed",String((ft[Lt]?.id??null)===(b.roomId??null)));z(),N()}return{canvas:o,update:$,project:H,selectLight:D,setExpanded:P,cancelAdjustment:R.cancel,resetBindings:R.resetBindings,setUnavailable(W){s(".hc-fallback").hidden=!W,s(".hc-corners").hidden=r.hidden=!!W},destroy(){E=!0,cancelAnimationFrame(y),U.disconnect(),R.destroy(),n.remove()}}}var ju=i=>typeof i=="string"&&/^(light|switch)\.[a-z0-9_]+$/.test(i);function Qu(i,t={},{saved:e=!1,hasStaleBindings:n=!1}={}){if(!t||typeof t!="object"||Array.isArray(t))throw Error("Expected a bindings map");let s=new Map(Object.entries(t)),r=new Set(i.lights.map(o=>o.id));for(let[o,a]of s){if(!r.has(o)){if(!e)throw Error("Unknown lamp in bindings: "+o);n=!0,s.delete(o);continue}if(!ju(a))throw Error("Expected a light or switch entity for "+o)}return{model:i,links:s,hasStaleBindings:n,demo:!e&&!s.size&&!n}}async function B0(i,t){let e=await i.callWS({type:"house_control/plans/get",plan_id:t.plan_id,target:t.show_draft===!0?"auto":"published"});if(!e?.plan||e.source!=="published"&&!(t.show_draft===!0&&e.source==="draft"))throw Error("Missing published floor plan");if(!e.bindings)throw Error("Missing floor plan bindings");return e}function tf(i){return!!i&&i.connected!==!1&&i.connection?.connected!==!1}function O0(i,t){return tf(i)&&ju(t)?i.states?.[t]:void 0}function Ku(i,t){let e=i?.attributes??{},n=e.rgb_color,s=e.color_mode!=="color_temp"&&Array.isArray(n)&&n.length===3&&n.every(r=>Number.isInteger(r)&&r>=0&&r<=255)?"#"+n.map(r=>r.toString(16).padStart(2,"0")).join(""):null;return{available:i?.state==="on"||i?.state==="off",on:i?.state==="on",brightness:Number.isFinite(e.brightness)?Math.max(0,Math.min(1,e.brightness/255)):1,temp:Number.isFinite(e.color_temp_kelvin)?e.color_temp_kelvin:3e3,color:s,dimmable:(t===void 0||ju(t)&&t.startsWith("light."))&&Array.isArray(e.supported_color_modes)&&e.supported_color_modes.some(r=>["brightness","color_temp","hs","xy","rgb","rgbw","rgbww","white"].includes(r))}}function k0(i){return{read(t){return Ku(O0(i(),t),t)},write(t,e){let n=i(),s=O0(n,t);if(!s||typeof e?.on!="boolean")return!1;let r=Ku(s,t);if(!r.available)return!1;let o={entity_id:t};if(e.brightness!==void 0){let a=e.brightness;if(!e.on||!r.dimmable||!Number.isFinite(a)||a<=0||a>1)return!1;o.brightness_pct=Math.max(1,Math.round(a*100))}return n.callService(t.split(".")[0],e.on?"turn_on":"turn_off",o)}}}var ef={schemaVersion:"1.0",id:"southlight",name:"\u5357\u7A97",units:"m",theme:"natural",camera:{azimuth:24,elevation:49,mode:"isometric"},metadata:{source:"Arvol | Southlight | fictional apartment",estimatedDimensions:!0},floors:[{id:"home",name:"\u4E00\u5C42",height:2.8,interiorWallHeight:2.3,rooms:[{id:"lounge",name:"\u5BA2\u5385",aliases:["Lounge"],type:"living_room",polygon:[[0,2.4],[5,2.4],[5,6.6],[0,6.6]],floorMaterial:"light_oak"},{id:"dining",name:"\u9910\u5385",aliases:["Dining"],type:"dining_room",polygon:[[2.5,0],[5,0],[5,2.4],[2.5,2.4]],floorMaterial:"light_oak"},{id:"kitchen",name:"\u53A8\u623F",aliases:["Kitchen"],type:"open_kitchen",polygon:[[0,0],[2.5,0],[2.5,2.4],[0,2.4]],floorMaterial:"terrazzo"},{id:"office",name:"\u4E66\u623F",aliases:["Study"],type:"study",polygon:[[7.1,0],[10,0],[10,2.4],[7.1,2.4]],floorMaterial:"oak"},{id:"sleep",name:"\u5367\u5BA4",aliases:["Bedroom"],type:"bedroom",polygon:[[5,3.5],[10,3.5],[10,6.6],[5,6.6]],floorMaterial:"oak",wallMaterial:"soft_greige"},{id:"bath",name:"\u536B\u6D74",aliases:["Bathroom"],type:"bathroom",polygon:[[5,0],[7.1,0],[7.1,2.4],[5,2.4]],floorMaterial:"stone",wallMaterial:"ceramic_tile"},{id:"foyer",name:"\u7384\u5173",aliases:["Entry"],type:"entryway",polygon:[[5,2.4],[10,2.4],[10,3.5],[5,3.5]],floorMaterial:"light_oak"},{id:"terrace",name:"\u9633\u53F0",aliases:["Balcony"],type:"balcony",polygon:[[0,6.6],[5,6.6],[5,7.8],[0,7.8]],floorMaterial:"decking"}],walls:[{id:"kitchen_dining",kind:"open",start:[2.5,0],end:[2.5,2.4]},{id:"kitchen_lounge",kind:"open",start:[0,2.4],end:[2.5,2.4]},{id:"dining_lounge",kind:"open",start:[2.5,2.4],end:[5,2.4]},{id:"foyer_lounge",kind:"open",start:[5,2.4],end:[5,3.5]},{id:"rail_west",kind:"railing",height:1.1,start:[0,6.6],end:[0,7.8]},{id:"rail_south",kind:"railing",height:1.1,start:[0,7.8],end:[5,7.8]},{id:"rail_east",kind:"railing",height:1.1,start:[5,7.8],end:[5,6.6]}],openings:[{id:"entry_door",kind:"door",subtype:"single",from:[10,2.5],to:[10,3.4],height:2.2},{id:"bath_door",kind:"door",subtype:"single",from:[5.62,2.4],to:[6.46,2.4],height:2.15},{id:"office_door",kind:"door",subtype:"sliding",from:[7.65,2.4],to:[9.5,2.4],height:2.2},{id:"sleep_door",kind:"door",subtype:"single",from:[6.03,3.5],to:[6.93,3.5],height:2.15},{id:"terrace_door",kind:"door",subtype:"balcony_sliding",from:[.42,6.6],to:[4.6,6.6],height:2.25},{id:"dining_window",kind:"window",subtype:"floor_to_ceiling",from:[2.73,0],to:[4.72,0],sillHeight:.12,height:2.38},{id:"kitchen_window",kind:"window",subtype:"standard",from:[0,.84],to:[0,2.13],sillHeight:1.1,height:1.25},{id:"bath_window",kind:"window",subtype:"fixed",from:[5.37,0],to:[6.18,0],sillHeight:1.52,height:.78},{id:"office_window",kind:"window",subtype:"standard",from:[7.71,0],to:[9.62,0],sillHeight:.83,height:1.62},{id:"sleep_window",kind:"window",subtype:"bay",from:[6.02,6.6],to:[8.54,6.6],sillHeight:.46,height:1.94,bayDepth:.46}],furniture:[{id:"woven",type:"rug",roomId:"lounge",position:[2.07,4.68],dimensions:{width:2.24,depth:2.82,height:.016},color:"#b8ae9e"},{id:"linen_sofa",type:"sofa",roomId:"lounge",position:[3.31,4.73],rotation:-90,color:"#ded7c8"},{id:"low_table",type:"coffee_table",subtype:"round",roomId:"lounge",position:[2.02,4.8],dimensions:{width:.85,depth:.85,height:.34},color:"#79543a"},{id:"reading_chair",type:"armchair",roomId:"lounge",position:[1.12,3.25],rotation:38,color:"#9a6244"},{id:"console",type:"tv_stand",subtype:"floating",roomId:"lounge",position:[.35,4.86],rotation:90,color:"#846247"},{id:"screen",type:"tv",roomId:"lounge",position:[.16,4.86],rotation:90,elevation:.82},{id:"table",type:"dining_set",subtype:"4_seat",roomId:"dining",position:[3.69,1.25],dimensions:{width:1.47,depth:1.68,height:.8}},{id:"cold",type:"fridge",roomId:"kitchen",position:[.49,.48],color:"#77746e"},{id:"worktop",type:"kitchen_cabinet",subtype:"with_upper",roomId:"kitchen",position:[1.69,.43],dimensions:{width:1.54,depth:.62,height:.88}},{id:"sink",type:"sink",roomId:"kitchen",position:[.43,1.36],rotation:90},{id:"hob",type:"stove",roomId:"kitchen",position:[.43,2.07],rotation:90,dimensions:{width:.59,depth:.59,height:.88}},{id:"workdesk",type:"desk",roomId:"office",position:[8.77,.5],dimensions:{width:1.87,depth:.68,height:.76}},{id:"desk_chair",type:"chair",roomId:"office",position:[8.69,1.2],rotation:180,color:"#47433d"},{id:"library",type:"bookshelf",roomId:"office",position:[7.37,1.07],rotation:90,dimensions:{width:1.81,depth:.34,height:2.13}},{id:"bed",type:"double_bed",roomId:"sleep",position:[8.82,5.05],rotation:-90,color:"#d7cfbe"},{id:"stand_left",type:"nightstand",roomId:"sleep",position:[9.63,3.86],rotation:-90},{id:"stand_right",type:"nightstand",roomId:"sleep",position:[9.63,6.24],rotation:-90},{id:"closet",type:"wardrobe",subtype:"sliding",roomId:"sleep",position:[5.39,5.06],rotation:90,dimensions:{width:2.78,depth:.6,height:2.3}},{id:"basin",type:"vanity",roomId:"bath",position:[5.34,1.42],rotation:90},{id:"wc",type:"toilet",roomId:"bath",position:[5.76,.44]},{id:"shower",type:"shower",roomId:"bath",position:[6.52,.61],rotation:180},{id:"bench",type:"sideboard",roomId:"terrace",position:[4.61,7.2],rotation:-90,dimensions:{width:.91,depth:.46,height:.47}}],deviceAnchors:[{id:"lounge.glow",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"lounge",position:[2.02,4.8],elevation:2.18},{id:"dining.glow",name:"\u9910\u684C\u540A\u706F",kind:"light",subtype:"pendant",roomId:"dining",position:[3.69,1.25],elevation:1.93},{id:"kitchen.spots",name:"\u53A8\u623F\u5C04\u706F",kind:"light",subtype:"spots",roomId:"kitchen",position:[1.34,1.39],elevation:2.68},{id:"office.glow",name:"\u4E66\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"office",position:[8.68,1.29],elevation:2.68},{id:"sleep.cove",name:"\u5E8A\u5934\u706F\u5E26",kind:"light",subtype:"strip",roomId:"sleep",position:[9.77,5.05],rotation:90,length:2.38,elevation:1.23},{id:"bath.spots",name:"\u536B\u6D74\u706F",kind:"light",subtype:"spots",roomId:"bath",position:[6.1,1.44],elevation:2.58},{id:"foyer.spots",name:"\u7384\u5173\u706F",kind:"light",subtype:"spots",roomId:"foyer",position:[8.31,2.95],elevation:2.61}]}]};var Ns=ef.id,_M={"lounge.glow":"Lounge light","dining.glow":"Dining light","kitchen.spots":"Kitchen","office.glow":"Study light","sleep.cove":"Bedside","bath.spots":"Bathroom","foyer.spots":"Entry light"};function z0(i){let t=structuredClone(ef);if(!i){t.name="Southlight";let[e]=t.floors;e.name="Main floor";for(let n of e.rooms){let s=n.name;n.name=n.aliases[0],n.aliases=[s]}for(let n of e.deviceAnchors)n.name=_M[n.id]}return t}function H0(){return new Map([["lounge.glow",.68],["dining.glow",.45],["sleep.cove",.32]])}var Va={version:1,name:"Studio",wallHeight:2.7,interiorWallHeight:1.25,camera:{azimuth:30,elevation:50},outdoorTemp:31,rooms:[{id:"main",name:"Studio",rect:[0,0,6.2,4.8],floor:"walnut"},{id:"bath",name:"Bathroom",rect:[6.2,0,2.2,2.6],floor:"tile"},{id:"hall",name:"Hall",rect:[6.2,2.6,2.2,2.2],floor:"stone"}],openings:[{type:"door",from:[6.2,3.2],to:[6.2,4.1]},{type:"door",from:[6.9,2.6],to:[7.7,2.6]},{type:"window",from:[0,1.2],to:[0,3.6]},{type:"window",from:[2.6,0],to:[4.2,0]}],furniture:[{type:"rug",pos:[2.2,3.2],size:[2.6,1.9],color:"#5b4a6e"},{type:"bed",pos:[1.2,1.25],width:1.6,color:"#b98a7a"},{type:"nightstand",pos:[2.45,.4]},{type:"sofa",pos:[2.2,4.25],rot:180,width:2.1,color:"#6f8f86"},{type:"coffeeTable",pos:[2.2,3.1]},{type:"desk",pos:[4.9,.5],width:1.4},{type:"bookshelf",pos:[.28,4.2],rot:90,width:.9,height:1.9},{type:"kitchen",pos:[4.6,4.38],rot:180,width:2.4,upper:!1},{type:"plant",pos:[5.75,2.4],height:1.3},{type:"vanity",pos:[7.3,.38],width:.9},{type:"toilet",pos:[6.6,1.7],rot:90},{type:"sideboard",pos:[8.1,3.7],rot:-90,width:1.1}],lights:[{id:"main.ceiling",name:"Ceiling",room:"main",type:"pendant",pos:[3.1,2.6],y:2,capabilities:["brightness","temp"]},{id:"main.bed",name:"Bedside",room:"main",type:"table",pos:[2.45,.4],y:.5},{id:"main.desk",name:"Desk lamp",room:"main",type:"table",pos:[5.4,.35],y:.76},{id:"main.shelf",name:"Shelf glow",room:"main",type:"strip",pos:[.14,4.2],y:1.95,rot:90,length:.9,capabilities:["brightness","color"],color:"#ff5fc4"},{id:"bath.ceiling",name:"Ceiling",room:"bath",type:"ceiling",pos:[7.3,1.4],capabilities:["brightness"]},{id:"hall.ceiling",name:"Ceiling",room:"hall",type:"spots",pos:[7.3,3.7],rot:90},{id:"main.tree",name:"Christmas tree",room:"main",type:"floor",pos:[5.75,1.6],seasonal:!0,tree:{style:"slim",height:1.6,color:"frosted",ornaments:"silver",topper:"snowflake",lights:"icy",effect:"twinkle"}}],acs:[{id:"main.ac",name:"Studio AC",room:"main",wall:"north",pos:[1.2,0],y:2.3}],cameras:[{id:"main.camera",name:"Studio camera",room:"main",wall:"north",pos:[5.85,0],aim:-38,tilt:30}],tvs:[{id:"main.screen",name:"TV",room:"main",pos:[6.1,3.1],rot:-90,width:1.1,wall:!0}],vacuums:[{id:"hall.vacuum",name:"Robot vacuum",room:"hall",pos:[7.9,4.7]}],scenes:[{id:"bright",name:"Bright",icon:"sun",lights:{"*":{on:!0,brightness:1,temp:4200}}},{id:"work",name:"Work",icon:"table",lights:{"*":{on:!1},"main.desk":{on:!0},"main.ceiling":{on:!0,brightness:.6,temp:4500}}},{id:"chill",name:"Chill",icon:"sofa",lights:{"*":{on:!1},"main.shelf":{on:!0,brightness:.8,color:"#ff5fc4"},"main.bed":{on:!0}}},{id:"off",name:"All off",icon:"moon",lights:{"*":{on:!1}},acs:{"*":{on:!1}},tvs:{"*":{on:!1}}}]};var wM={...Va,camera:{azimuth:27,elevation:49},rooms:Va.rooms.map(i=>i.id==="main"?{...i,floor:"oak"}:i),openings:Va.openings.map(i=>i.type==="window"?{...i,sill:.38,head:2.43}:i),furniture:[{type:"bed",pos:[1.22,1.27],width:1.66},{type:"nightstand",pos:[2.45,.41]},{type:"desk",pos:[4.9,.5],width:1.68},{type:"rug",pos:[2.04,3.52],size:[2.8,1.92]},{type:"sofa",pos:[2.04,4.16],rot:180,width:2.35},{type:"coffeeTable",pos:[2.04,3.1],width:.86},{type:"bookshelf",pos:[.28,4.11],rot:90},{type:"kitchen",pos:[4.73,4.38],rot:180,width:2.49,upper:!1},{type:"vanity",pos:[6.95,.41],width:1.14,wallMirror:!1},{type:"shower",pos:[7.91,.7]},{type:"toilet",pos:[6.67,1.92],rot:90},{type:"sideboard",pos:[8.08,3.73],rot:-90,width:1.62}],lights:Va.lights.filter(i=>!i.seasonal).map(i=>i.id==="main.shelf"?{...i,color:"#ffad70",intensity:.52}:{...i,capabilities:["brightness"]})};function V0(i){let t=i===void 0,e=fo(t?wM:i),n=Em({...e,acs:[],tvs:[],cameras:[],vacuums:[],scenes:[]});for(let r of n.lights)!r.outlet&&!r.capabilities.includes("brightness")&&(r.capabilities=[...r.capabilities,"brightness"]);return{model:n,builtin:t,initialBrightness:t?new Map([["main.ceiling",.85],["main.bed",.48],["main.shelf",.65],["hall.ceiling",.72]]):void 0}}function Uh({plan:i,bindings:t,sample:e},n){if(i===void 0&&e!==void 0){if(e!==Ns||n?.saved)throw Error("Unknown or unavailable sample");let a=!!n?.chinese;return{model:Ih(z0(a)),links:new Map,isV1:!0,builtin:!1,sample:e,chinese:a,demo:!0,initialBrightness:H0()}}if(i!==void 0&&(!i||typeof i!="object"||Array.isArray(i)))throw Error("Expected a floor plan object");if(g0(i))return{...Qu(Ih(i),t,n),isV1:!0,builtin:!1};let{model:s,builtin:r,initialBrightness:o}=V0(i);return{...Qu(s,t,n),isV1:!1,builtin:r,initialBrightness:o}}async function G0(i,t){let e=await B0(i,t);return{plan:Uh({plan:e.plan,bindings:e.bindings},{saved:!0,hasStaleBindings:e.hasStaleBindings===!0}),source:e.source}}var nf={pendant:'<path d="M12 2v5m-2 0h4v2h-4z"/><path class="shade" d="M4 16a8 7 0 0 1 16 0Z"/><path d="M10 18a2 2 0 0 0 4 0M5 19l-1 1m15-1 1 1"/>',table:'<path class="shade" d="M8 3h8l3 10H5Z"/><path d="M12 13v7m-4 1h8m0-7v3"/>',desk:'<path d="M4 21h12M9 21l-5-9 8-7 2 2"/><circle cx="4" cy="12" r="1.3" fill="currentColor"/><path class="shade" d="M10 13a6 6 0 0 1 9-7l2 1z"/><path d="m16 14 1 2m2-4 2 1"/>',strip:'<path class="shade" d="M3 9h18v6H3z"/><path d="M6 6V4m6 2V4m6 2V4M6 18v2m6-2v2m6-2v2M7 12h.1m4.9 0h.1m4.9 0h.1"/>',ceiling:'<path d="M3 5h18"/><path class="shade" d="M5 8h14v1a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5Z"/><path d="m6 16-2 2m8-1v3m6-4 2 2"/>',spots:'<path d="M3 4h18M7 4v4m10-4v4"/><path class="shade" d="m3 13 2-6 6 2-2 6zm12 2-2-6 6-2 2 6z"/><path d="m5 17-1 3m15-3 1 3"/>',floor:'<path class="shade" d="M8 3h8l2 8H6z"/><path d="M12 11v10m-4 0h8"/>',bulb:'<path class="shade" d="M9 16c0-3-3-3-3-8a6 6 0 0 1 12 0c0 5-3 5-3 8Z"/><path d="M10 19h4m-3 3h2"/>',reset:'<path d="M4.5 9A8 8 0 1 1 4 14M4 4v5h5"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/>',expand:'<path d="M9 4H4v5m11-5h5v5m-5 11h5v-5m-11 5H4v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"/>',home:'<path d="m3 10 9-7 9 7v10H3Z"/><path d="M10 20v-6h4v6"/>',main:'<path d="M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M5 18v2m14-2v2"/><path d="M6 14v-2a2 2 0 0 0-4 0v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-4 0v2Z"/>',bath:'<path d="M2 12h20M4 12v2a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5v-2M5 12V6a3 3 0 0 1 6 0M7 19l-1 2m11-2 1 2"/>',hall:'<path d="M3 21h18M6 21V3h12v18m-4-9h.3"/>',room:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v8h8"/>'};function Fh(i){return`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${Object.hasOwn(nf,i)?nf[i]:nf.bulb}</svg>`}var sf="sample:"+Ns,MM=`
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
`,rf=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._config={},this._hass=null,this._plans=null,this._loadingPlans=!1,this._planError=null}setConfig(t){this._config={...t||{}},this._render()}set hass(t){let e=this._hass?.language,n=this._hass?.connection!==t?.connection||!this._online;this._hass=t,this._online=!!t?.callWS&&t.connected!==!1&&t.connection?.connected!==!1,this._online?n&&this._fetchPlans():(this._request=null,this._loadingPlans=!1,this._planError=!0,this.shadowRoot.childElementCount&&this._renderPlans()),(!this.shadowRoot.childElementCount||e!==t?.language)&&this._render()}_zh(){return/^zh/i.test(this._config?.language||this._hass?.language||navigator.language)}_tr(t,e){return this._zh()?t:e}async _fetchPlans(){if(!this._online)return;let t=this._request={};this._loadingPlans=!0,this._planError=null,this.shadowRoot.childElementCount&&this._renderPlans();try{let e=await this._hass.callWS({type:"house_control/plans/list"});t===this._request&&(this._plans=Array.isArray(e?.plans)?e.plans:[])}catch{t===this._request&&(this._planError=!0)}finally{t===this._request&&(this._loadingPlans=!1,this._renderPlans())}}_emit(t){let e={...this._config,...t};for(let n of["plan_id","sample","title","theme","language"])e[n]||delete e[n];e.view_mode==="isometric"&&delete e.view_mode,e.low_quality||delete e.low_quality,e.show_draft||delete e.show_draft,this._config=e,("plan_id"in t||"show_draft"in t)&&this._renderPlans(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}_render(){let t=this._config||{},e=this.shadowRoot;e.innerHTML=`<style>${MM}</style>
      <div class="form">
        <div class="row">
          <label for="hc-plan">${this._tr("3D \u6237\u578B","3D Floor Plan")}</label>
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
            <label for="hc-theme">${this._tr("\u5916\u89C2","Visual Theme")}</label>
            <select id="hc-theme">
              <option value="">${this._tr("\u8DDF\u968F\u6237\u578B\u8BBE\u7F6E","Follow plan default")}</option>
              <option value="natural">${this._tr("\u81EA\u7136","Natural")}</option>
              <option value="night">${this._tr("\u591C\u95F4","Night")}</option>
            </select>
          </div>

          <div class="row">
            <label for="hc-view">${this._tr("\u9ED8\u8BA4\u89C6\u89D2","Default View")}</label>
            <select id="hc-view">
              <option value="isometric">${this._tr("3D","3D Isometric")}</option>
              <option value="top">${this._tr("\u4FEF\u89C6","2D Top View")}</option>
            </select>
          </div>

          <div class="row">
            <label for="hc-lang">${this._tr("\u754C\u9762\u8BED\u8A00","Language")}</label>
            <select id="hc-lang">
              <option value="">${this._tr("\u8DDF\u968F Home Assistant","Auto (follow HA)")}</option>
              <option value="zh-Hans">\u7B80\u4F53\u4E2D\u6587</option>
              <option value="en">English</option>
            </select>
          </div>

          <div class="row" style="justify-content: flex-end;">
            <label class="check">
              <input id="hc-lowq" type="checkbox">
              <span>${this._tr("\u964D\u4F4E\u753B\u8D28\u4EE5\u8282\u7701\u7535\u91CF","Low-quality power saver")}</span>
            </label>
            <label class="check">
              <input id="hc-draft" type="checkbox">
              <span>${this._tr("\u4F18\u5148\u663E\u793A\u672A\u53D1\u5E03\u8349\u7A3F","Show unpublished draft")}</span>
            </label>
          </div>
        </div>

        <div class="studio-banner">
          <span>${this._tr("\u5728\u5DE5\u4F5C\u53F0\u91CC\u53EF\u4EE5\u521B\u5EFA\u6237\u578B\u3001\u8C03\u6574\u5BB6\u5177\u4F4D\u7F6E\u548C\u7ED1\u5B9A\u706F\u5149\u3002","Create plans, model with AI, tweak furniture, or bind lights in the sidebar Studio.")}</span>
          <a href="/house-control">${this._tr("\u6253\u5F00 3D \u5DE5\u4F5C\u53F0 \u2192","Open 3D Studio \u2192")}</a>
        </div>
      </div>`,this._renderPlans();let n=e.querySelector("#hc-plan"),s=e.querySelector("#hc-title"),r=e.querySelector("#hc-theme"),o=e.querySelector("#hc-view"),a=e.querySelector("#hc-lang"),l=e.querySelector("#hc-lowq"),c=e.querySelector("#hc-draft");s.value=t.title||"",r.value=t.theme==="architectural"?"natural":t.theme||"",o.value=t.view_mode||"isometric",a.value=t.language||"",l.checked=!!t.low_quality,c.checked=t.show_draft===!0,n.onchange=()=>{let h=n.value===sf;this._emit({plan_id:h?void 0:n.value,sample:h?Ns:void 0,show_draft:!1})},s.onchange=()=>this._emit({title:s.value.trim()}),r.onchange=()=>this._emit({theme:r.value}),o.onchange=()=>this._emit({view_mode:o.value}),a.onchange=()=>this._emit({language:a.value}),l.onchange=()=>this._emit({low_quality:l.checked}),c.onchange=()=>this._emit({show_draft:c.checked}),e.querySelector("#hc-refresh").onclick=()=>this._fetchPlans()}_renderPlans(){let t=this.shadowRoot,e=this._plans||[],n=this._config.plan_id||"",s=e.find(u=>u.id===n);t.querySelector("#hc-refresh").disabled=this._loadingPlans||!this._online;let r=t.querySelector("#hc-plan");r.replaceChildren();let o=!n&&!this._config.plan&&this._config.sample===Ns,a=Object.keys(this._config.bindings||{}).length>0;(o||!this._config.plan&&!a)&&r.add(new Option(this._tr("\u5357\u7A97\uFF0872 m\xB2 \u793A\u4F8B\uFF09","Southlight (72 m\xB2 sample)"),sf));let l=this._config.plan?this._tr("YAML \u5185\u8054\u6237\u578B","Inline YAML plan"):a?this._tr("\u7ECF\u5178\u516C\u5BD3\uFF08\u5DF2\u6709\u7ED1\u5B9A\uFF09","Classic Studio (linked)"):this._tr("\u7ECF\u5178\u516C\u5BD3\uFF086 \u4E2A\u706F\u4F4D\uFF09","Classic Studio (6 lights)");(this._config.plan||a||!o&&!n)&&r.add(new Option(l,""));for(let u of e){let d=u.hasPublished?u.hasDraft?this._tr("\uFF08\u6709\u672A\u53D1\u5E03\u7684\u4FEE\u6539\uFF09"," (published + draft)"):this._tr("\uFF08\u5DF2\u53D1\u5E03\uFF09"," (published)"):this._tr("\uFF08\u4EC5\u8349\u7A3F\uFF09"," (draft only)");r.add(new Option(`${u.name||u.id} \u2014 ${u.id}${d}`,u.id))}if(n&&!s){let u=this._loadingPlans||this._planError||!this._plans?"":this._tr("\uFF08\u672A\u627E\u5230\uFF09"," (not found)");r.add(new Option(n+u,n))}r.value=o?sf:n;let c=t.querySelector("#hc-draft");c.disabled=!n,c.checked=this._config.show_draft===!0;let h=t.querySelector("#hc-plan-hint");this._loadingPlans||!this._plans&&!this._planError?h.textContent=this._tr("\u6B63\u5728\u52A0\u8F7D\u5DF2\u4FDD\u5B58\u7684\u6237\u578B\u2026","Loading saved plans\u2026"):this._planError?h.textContent=this._tr("\u65E0\u6CD5\u5237\u65B0\u6237\u578B\u5217\u8868\uFF0C\u8BF7\u68C0\u67E5\u8FDE\u63A5\u548C Arvol \u96C6\u6210\u540E\u91CD\u8BD5\u3002","Could not refresh plans. Check the connection and Arvol integration, then retry."):o?h.textContent=this._tr("\u793A\u4F8B\u91CC\u7684\u706F\u53EA\u7528\u4E8E\u6F14\u793A\u3002\u8981\u63A7\u5236\u5BB6\u91CC\u7684\u706F\uFF0C\u8BF7\u9009\u62E9\u5DF2\u7ED1\u5B9A\u706F\u5149\u7684\u6237\u578B\u3002","Sample lights are simulated locally. Select a saved plan to control linked devices."):s?.hasDraft&&!s.hasPublished&&this._config.show_draft!==!0?h.textContent=this._tr("\u8FD9\u4E2A\u6237\u578B\u8FD8\u6CA1\u53D1\u5E03\u3002\u8BF7\u5148\u53D1\u5E03\uFF0C\u6216\u52FE\u9009\u300C\u4F18\u5148\u663E\u793A\u672A\u53D1\u5E03\u8349\u7A3F\u300D\u3002","This plan has only a draft. Publish it or enable draft preview below."):e.length?h.textContent=this._tr(`\u5171 ${e.length} \u4E2A\u6237\u578B\u3002\u53D1\u5E03\u6237\u578B\u6216\u66F4\u6539\u706F\u5149\u7ED1\u5B9A\u540E\uFF0C\u5361\u7247\u4F1A\u81EA\u52A8\u66F4\u65B0\u3002`,`${e.length} saved plan(s) found. Cards auto-refresh live on publish or binding updates.`):h.textContent=this._tr("\u8FD8\u6CA1\u6709\u6237\u578B\u3002\u6253\u5F00\u4FA7\u8FB9\u680F\u7684 Arvol \u5DE5\u4F5C\u53F0\uFF0C\u7528 AI \u521B\u5EFA\u6216\u4ECE\u6587\u4EF6\u5BFC\u5165\u3002","No saved plans yet. Open Arvol in the sidebar to create one with AI or import a plan.")}};customElements.get("ha-house-control-editor")||customElements.define("ha-house-control-editor",rf);var Oh=`:host {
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
`;var W0=i=>i==="architectural"?"natural":i,X0={"main.ceiling":["\u4E3B\u706F","Pendant"],"main.bed":["\u5E8A\u5934\u706F","Bedside"],"main.desk":["\u4E66\u684C\u706F","Desk"],"main.shelf":["\u4E66\u67B6\u706F\u5E26","Shelf"],"bath.ceiling":["\u6D74\u5BA4\u706F","Bathroom"],"hall.ceiling":["\u7384\u5173\u706F","Hall"]},of=class extends HTMLElement{static getStubConfig(){return{sample:Ns}}static getConfigElement(){return document.createElement("ha-house-control-editor")}constructor(){super(),this.attachShadow({mode:"open"})}getCardSize(){return 12}setConfig(t){let e=t.plan_id?null:Uh(t,{chinese:this.useChinese(t.language)});this._disconnectPlan(),this.stop(),this.rawConfig=t,this.plan=e,this.titleText=t.title,this.configLanguage=t.language,this.themeName=W0(t.theme||e?.model.v1?.theme||"night"),this.lowQuality=!!t.low_quality,this.viewMode=t.view_mode||"isometric",this.showDraft=t.show_draft===!0,this.planId=t.plan_id||null,this.loadedPlanSource=null,this._bindLights(),this.planError=null,this.isConnected&&this._mount()}set hass(t){let e=this.home?.connection!==t?.connection;this.home=t,this.isConnected&&(this.planId&&((e||!this._online())&&this._disconnectPlan(),this._connectPlan()),this.tiles&&(this.chinese!==this.useChinese()?(this.stop(),this.start()):this.sync()))}_online(){return tf(this.home)}_bindLights(){this._lights?.dispose(),this._lights=this.plan&&Gu(this.plan,k0(()=>this.home),()=>{this.tiles&&this._renderLights()}),this.store=this._lights?.store}_mount(){this.plan&&!this._lights&&this._bindLights(),this.plan&&this.start(),this.planId&&this._connectPlan()}_connectPlan(){this._online()&&this.home?.callWS&&(this._planSubToken||this._subscribePlanEvents(),this._planRequest||this._loadPlanFromHA()),this.plan||this._renderPlanStatus()}_disconnectPlan(){this._planRequest=null,this._refreshing=!1,this._unsubscribePlanEvents()}_renderPlanStatus(){let t=[this._online(),this.planError,this.useChinese()].join("/");if(this._statusKey===t)return;this._statusKey=t;let e=(o,a)=>this.useChinese()?o:a,n=this.shadowRoot;n.innerHTML=`<style></style><ha-card><div class="plan-status">
      <span role="status"></span><button type="button" hidden></button>
    </div></ha-card>`,n.querySelector("style").textContent=Oh;let s=n.querySelector("button");s.textContent=e("\u91CD\u8BD5","Retry"),s.hidden=!this.planError||!this._online(),s.onclick=()=>this._loadPlanFromHA();let r=this._online()?this.planError?this.planError==="not_found"&&!this.showDraft?e("\u627E\u4E0D\u5230\u5DF2\u53D1\u5E03\u7684\u6237\u578B\u3002\u8BF7\u68C0\u67E5\u6237\u578B ID\u3002\u5982\u679C\u53EA\u6709\u8349\u7A3F\uFF0C\u8BF7\u5148\u53D1\u5E03\uFF0C\u6216\u5728\u5361\u7247\u8BBE\u7F6E\u91CC\u52FE\u9009\u300C\u4F18\u5148\u663E\u793A\u672A\u53D1\u5E03\u8349\u7A3F\u300D\u3002","No published plan found. Check the plan ID, publish the draft, or enable draft preview in the card settings."):e("\u6237\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u96C6\u6210\u548C\u6237\u578B\u914D\u7F6E\u3002","Could not load the floor plan. Check the integration and card settings."):e("\u6B63\u5728\u52A0\u8F7D\u6237\u578B\u2026","Loading floor plan\u2026"):e("\u7B49\u5F85\u8FDE\u63A5 Home Assistant\u2026","Waiting for Home Assistant\u2026");n.querySelector("span").textContent=r}async _loadPlanFromHA(){if(!this.isConnected||!this.planId||!this.home?.callWS||!this._online())return;let t=this._planRequest={};this.plan?(this._refreshing=!0,this._refreshControls()):(this.planError=null,this._renderPlanStatus());try{let{plan:e,source:n}=await G0(this.home,this.rawConfig);if(this._planRequest!==t)return;this.stop(),this._refreshing=!1,this.plan=e,this.planError=null,this.loadedPlanSource=n,this.themeName=W0(this.rawConfig.theme||e.model.v1?.theme||"natural"),this._bindLights(),this.start()}catch(e){if(this._planRequest!==t)return;this._refreshing=!1,this.planError=e?.code||"error",!this.plan||this.planError==="not_found"?(this.stop(),this.plan=null,this._bindLights(),this._renderPlanStatus()):this._showRefreshError()}}_showRefreshError(){this.notice(this.tr("\u6237\u578B\u66F4\u65B0\u5931\u8D25\uFF0C\u663E\u793A\u4E0A\u6B21\u52A0\u8F7D\u7684\u7248\u672C\u3002","Refresh failed. Showing the previous version."));let t=document.createElement("button");t.type="button",t.textContent=this.tr("\u91CD\u8BD5","Retry"),t.onclick=()=>this._loadPlanFromHA(),this.message.append(t),this._refreshControls()}_subscribePlanEvents(){if(!this.planId||!this.home?.connection?.subscribeEvents)return;let t={};this._planSubToken=t,this.home.connection.subscribeEvents(e=>{if(this._planSubToken!==t)return;let n=e?.data||{};if(n.plan_id&&n.plan_id!==this.planId)return;let s=n.action||"updated";if(s==="deleted"&&n.plan_id===this.planId){this._planRequest=null,this.stop(),this._lights?.dispose(),this.plan=this.store=this._lights=this.loadedPlanSource=null,this.planError="not_found",this._renderPlanStatus();return}(this.showDraft||this.loadedPlanSource==="draft"||["published","bindings_saved","updated"].includes(s))&&this._loadPlanFromHA()},"house_control_plan_updated").then(e=>{if(this._planSubToken===t)this._planEventUnsub=e;else return e?.()}).catch(()=>{this._planSubToken===t&&(this._subRetry=setTimeout(()=>{this._planSubToken!==t||!this.isConnected||!this._online()||(this._subscribePlanEvents(),this._loadPlanFromHA())},3e4))})}_unsubscribePlanEvents(){clearTimeout(this._subRetry),this._planSubToken=null;try{this._planEventUnsub?.()?.catch?.(()=>{})}catch{}this._planEventUnsub=null}connectedCallback(){this.rawConfig&&this._mount()}disconnectedCallback(){this._disconnectPlan(),this.stop(),this._lights?.dispose(),this._lights=this.store=null}stop(){this._statusKey=null,this.roomObserver?.disconnect(),this.observer?.disconnect(),this.visibility?.disconnect(),this.world?.dispose(),this.v1Unsub?.(),this.board?.destroy(),this.board=this.world=this.v1Unsub=this.tiles=null,this.online=void 0,this.shadowRoot.replaceChildren()}useChinese(t=this.configLanguage){return/^zh/i.test(t||this.home?.language||globalThis.navigator?.language)}start(){this.chinese=this.useChinese(),this.plan.sample&&this.plan.chinese!==this.chinese&&(this.plan=Uh(this.rawConfig,{chinese:this.chinese}),this._bindLights());let{model:t,links:e,builtin:n,demo:s,isV1:r}=this.plan,o=this.shadowRoot,a=this.tr=(p,x)=>this.chinese?p:x;if(r)return this._startBoard();o.innerHTML=`<style></style><ha-card>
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
    </ha-card>`;let l=p=>o.querySelector(p);l("style").textContent=Oh,l("h2").textContent=this.titleText||(n?a("\u6211\u7684\u516C\u5BD3","Studio"):t.name),this.hint=l(".status"),this.message=l(".message"),this.plan.hasStaleBindings&&this.notice(a("\u90E8\u5206\u5DF2\u7ED1\u5B9A\u7684\u706F\u4F4D\u4E0D\u5728\u8FD9\u4E2A\u7248\u672C\u91CC\uFF0C\u8BF7\u5230\u5DE5\u4F5C\u53F0\u68C0\u67E5\u706F\u5149\u7ED1\u5B9A\u3002","Some light anchors are missing from this version. Check bindings in Studio."));let c=this.editBtn=l(".edit"),h=l(".reset"),u=l(".expand"),d=(p,x,b)=>{p.innerHTML=Fh(x),p.setAttribute("aria-label",b),p.title=b};d(c,"edit",a("\u7F16\u8F91\u6B64\u6237\u578B","Edit floor plan")),c.onclick=()=>this._openEditor(),this._syncEditButton(),d(h,"reset",a("\u91CD\u7F6E\u89C6\u89D2","Reset view")),h.onclick=()=>{this.selectRoom(null),this.world?.resetView()};let f=p=>{l(".layout").classList.toggle("expanded",p),u.setAttribute("aria-pressed",String(p)),p?d(u,"collapse",a("\u663E\u793A\u706F\u5149\u63A7\u5236","Show controls")):d(u,"expand",a("\u653E\u5927\u6237\u578B","Expand model"))};f(!1),u.onclick=()=>f(u.getAttribute("aria-pressed")!=="true"),l(".layout").onkeydown=p=>{p.key==="Escape"&&f(!1)};let m=l("select");m.hidden=t.levels.length<2,m.setAttribute("aria-label",a("\u697C\u5C42","Floor"));for(let p of t.levels)m.add(new Option(p.name||p.id,p.id));m.onchange=()=>{this.selectRoom(null),this.world?.setLevel(m.value),this.updateRooms(m.value)},this.tiles=new Map,this.roomButtons=new Map,this.level=t.levels[0].id,this.showHover=p=>{this.tiles.get(this.hovered)?.tile.classList.remove("hovered"),this.hovered=p,this.tiles.get(p)?.tile.classList.add("hovered")};for(let p of t.lights){if(!s&&!e.has(p.id))continue;let x=n&&X0[p.id]?a(...X0[p.id]):p.name,b=document.createElement("div");b.className="tile";let v=n&&p.id==="main.desk"?"desk":p.type;b.innerHTML=`<button type="button">
        <span class="top"><span class="icon">${Fh(v)}</span><span class="switch" aria-hidden="true"></span></span>
        <span class="label"><b></b><small></small></span>
      </button><input type="range" min="1" max="100" hidden>`;let _=b.querySelector("button"),M=b.querySelector("input");b.querySelector("b").textContent=x,_.title=x,M.setAttribute("aria-label",x+a("\u4EAE\u5EA6"," brightness"));let S=b.querySelector("small");M.oninput=()=>{S.textContent=M.value+"%",M.style.setProperty("--value",M.value+"%")},M.onchange=()=>this.send(p.id,M.valueAsNumber),_.onclick=()=>this.send(p.id),b.onpointerenter=g=>{g.pointerType!=="touch"&&this.highlight(p.id,1)},b.onpointerleave=()=>this.highlight(p.id,0),this.tiles.set(p.id,{tile:b,button:_,input:M,info:S,name:x,lamp:p}),l(".controls").append(b)}this.updateRooms(this.level),this.roomObserver=new ResizeObserver(()=>this._revealRoom()),this.roomObserver.observe(l(".rooms")),this.sync(),this.planError&&this._showRefreshError();let w=l("canvas");w.setAttribute("aria-label",a("\u4E09\u7EF4\u6237\u578B","3D floor plan"));try{this.world=o0(w,this.plan,this.store,{onPick:p=>{p?.kind==="light"?this.send(p.id):this.selectRoom(p?.id??null)},onHover:p=>{this.showHover(p?.id),w.title=this.tiles.get(p?.id)?.name??""},onLevel:p=>{m.value=p}}),this.world.setInsets(3,8),this.observer=new ResizeObserver(()=>this.world?.resize()),this.observer.observe(w),this.visibility=new IntersectionObserver(([p])=>this.world?.setRunning(p.isIntersecting)),this.visibility.observe(w),matchMedia("(prefers-reduced-motion: reduce)").matches||this.world.intro()}catch(p){console.warn("Arvol: renderer unavailable",p),l(".stage").hidden=h.hidden=u.hidden=!0,l(".layout").classList.add("flat"),this.notice(a("\u65E0\u6CD5\u663E\u793A\u4E09\u7EF4\u6237\u578B\uFF0C\u8BF7\u68C0\u67E5 WebGL 2 \u652F\u6301\u3002","3D view unavailable. Check WebGL 2 support."))}}_openEditor(t="edit"){if(!this.planId||!this.home?.user?.is_admin)return;let e=`/house-control?plan_id=${encodeURIComponent(this.planId)}&mode=${t}`;window.history.pushState(null,"",e),window.dispatchEvent(new Event("location-changed"))}_startBoard(){let{model:t,demo:e,links:n,hasStaleBindings:s}=this.plan,r=this.shadowRoot;r.innerHTML=`<style></style><ha-card class="board-card">
      <div class="layout"></div><div class="message" role="status" hidden></div>
    </ha-card>`,r.querySelector("style").textContent=Oh,this.message=r.querySelector(".message");let o=r.querySelector(".layout");this.level=t.levels[0].id,this.selectedRoom=null,this.expanded=!1,this.tiles=new Map(t.lights.filter(l=>e||n.has(l.id)).map(l=>[l.id,{lamp:l}]));let a=l=>{this.expanded=l,o.classList.toggle("expanded",l),this.board.setExpanded(l)};this.board=Ju(o,{chinese:this.chinese,onSend:(l,c)=>this.send(l,c),onRoom:l=>this.selectRoom(l),onExpand:a,onEdit:()=>this._openEditor(),onGuide:()=>this._openEditor("guide"),onReset:()=>{this.selectRoom(null),this.world?.resetView()},onZoom:l=>this.world?.zoomBy(l),onTheme:l=>{this.themeName=l,this.world?.setTheme(l),this._updateBoard()},onView:l=>{this.viewMode=l,this.world?.setViewMode(l),this._updateBoard()},onFloor:l=>{t.levels.some(c=>c.id===l)&&(this.level=l,this.world?.setFloor(l),this.selectRoom(null))}}),this.sync(),s&&this.notice(this.tr("\u90E8\u5206\u5DF2\u7ED1\u5B9A\u7684\u706F\u4F4D\u4E0D\u5728\u8FD9\u4E2A\u7248\u672C\u91CC\uFF0C\u8BF7\u5230\u5DE5\u4F5C\u53F0\u68C0\u67E5\u706F\u5149\u7ED1\u5B9A\u3002","Some light anchors are missing from this version. Check bindings in Studio."));try{let l=this.world=Zu(this.board.canvas,t.v1,{theme:this.themeName,lowQuality:this.lowQuality,viewMode:this.viewMode,onProject:(c,h)=>this.board?.project(c,h),onPick:c=>{c?.kind==="room"?this.selectRoom(c.id):c||this.selectRoom(null)},onLightToggle:c=>this._pickLight(c)});for(let[c,h]of Object.entries(this.store.state.lights))l.setLightState(c,h);this.v1Unsub=this.store.on(({id:c})=>l.setLightState(c,this.store.state.lights[c]))}catch(l){console.warn("Arvol: renderer unavailable",l),this.board.setUnavailable(!0)}this.planError&&this._showRefreshError()}_pickLight(t){let e=this.tiles.get(t)?.lamp;if(!e||e.level!==this.level)return;this.selectedRoom&&e.room!==this.selectedRoom&&this.selectRoom(null);let n=this.plan.links.get(t),r=cr(this.plan,this.level,this.selectedRoom).find(o=>o.id===t||n&&this.plan.links.get(o.id)===n);r&&this.board.selectLight(r.id)}_updateBoard(){let{model:t,links:e,demo:n}=this.plan,s=this._lights.controls(this.level,this.selectedRoom,!!this.planError||!!this._refreshing),o=[!n&&!this._online()&&this.tr("\u5DF2\u65AD\u5F00","Offline"),this.loadedPlanSource==="draft"&&this.tr("\u8349\u7A3F","Draft"),n&&this.tr("\u6F14\u793A","Demo")].filter(Boolean).join(this.tr("\uFF0C",", "));this.canEdit=!!(this.planId&&this.home?.user?.is_admin),this.board.update({planId:this.planId||t.v1.id,title:this.titleText||t.name,status:!e.size&&!n&&!this.plan.hasStaleBindings?this.tr("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"):this._lightStatus(s),hint:o,theme:this.themeName,view:this.viewMode,canEdit:this.canEdit,saved:this.canEdit,expanded:this.expanded,floors:t.levels,floorId:this.level,rooms:t.rooms.filter(a=>a.level===this.level),roomId:this.selectedRoom,lights:s})}highlight(t,e){let n=this.world?.lights?.get(t);!n||n.hoverGoal===e||(n.hoverGoal=e,this.store.update(t,{}))}updateRooms(t){this.level=t;let e=this.shadowRoot.querySelector(".rooms");e.replaceChildren(),e.setAttribute("aria-label",this.tr("\u9009\u62E9\u623F\u95F4","Select a room")),this.roomButtons.clear();let n={main:["\u8D77\u5C45\u5BA4","Studio"],bath:["\u6D74\u5BA4","Bath"],hall:["\u7384\u5173","Hall"]},s=this.plan.model.rooms.filter(o=>o.level===t),r=(o,a,l)=>{let c=document.createElement("button");c.type="button",c.innerHTML=Fh(a),c.append(document.createTextNode(l)),c.onclick=()=>this.selectRoom(o),this.roomButtons.set(o,c),e.append(c)};r(null,"home",this.tr("\u5168\u90E8","All"));for(let o of s){let a=this.plan.builtin;r(o.id,a?o.id:"room",a?this.tr(...n[o.id]):o.name)}e.hidden=s.length<2,this.selectRoom(null)}selectRoom(t){if(this.board){let n=this.plan.model.rooms.some(s=>s.level===this.level&&s.id===t);this.selectedRoom=n?t:null,this.world?.focusRoom(this.selectedRoom),this._updateBoard();return}this.roomButtons.has(t)||(t=null),this.selectedRoom=t,this.world?.focus(t?{kind:"room",id:t}:null);for(let[n,s]of this.roomButtons)s.setAttribute("aria-pressed",String(n===t));this._revealRoom();let e=new Set(cr(this.plan,this.level,t).map(n=>n.id));for(let{lamp:n,tile:s}of this.tiles.values())s.hidden=!e.has(n.id);this.summary()}_revealRoom(){let t=this.shadowRoot.querySelector(".rooms"),e=t?.querySelector("[aria-pressed=true]");if(!e||!t.clientWidth)return;let n=t.getBoundingClientRect(),s=e.getBoundingClientRect();s.left<n.left?t.scrollLeft+=s.left-n.left-4:s.right>n.right&&(t.scrollLeft+=s.right-n.right+4)}summary(){let t=[...this.tiles].filter(([,n])=>!n.tile.hidden),e=t.map(([n])=>this.store.state.lights[n]);this.shadowRoot.querySelector(".controls").classList.toggle("single",t.length===1),this.shadowRoot.querySelector(".summary").textContent=this._lightStatus(e)}_lightStatus(t){if(!this.plan.links.size&&this.plan.hasStaleBindings)return this.tr("\u6CA1\u6709\u6709\u6548\u7ED1\u5B9A","No valid bindings");if(!t.length)return this.selectedRoom?this.tr("\u6B64\u623F\u95F4\u6CA1\u6709\u53EF\u63A7\u706F\u5177","No controllable lights in this room"):this.tr("\u6B64\u697C\u5C42\u6CA1\u6709\u53EF\u63A7\u706F\u5177","No controllable lights on this floor");if(t.every(n=>!n.available))return this.tr("\u706F\u5177\u4E0D\u53EF\u7528","Lights unavailable");let e=t.filter(n=>n.on).length;return e?this.tr(e+" \u76CF\u706F\u4EAE\u7740",e+(e===1?" light on":" lights on")):this.tr("\u672A\u5F00\u706F","No lights on")}_refreshControls(){if(this.board)this._updateBoard();else for(let t of this.tiles.keys())this.paint(t)}notice(t){this.message.textContent=t,this.message.hidden=!t}_syncEditButton(){if(!this.editBtn)return;let t=!!this.home?.user?.is_admin;this.editBtn.hidden=!this.planId||!t}sync(){this.board||this._syncEditButton();let t=this.board&&this.canEdit!==!!(this.planId&&this.home?.user?.is_admin);!this._lights.sync()&&(t||this.online!==this._online())&&this._renderLights()}_renderLights(){let{demo:t}=this.plan,e=this.online=this._online();if(this._refreshControls(),this.board)return;this.summary();let n=this.loadedPlanSource==="draft";this.hint.hidden=!t&&e&&!n,this.hint.textContent=!e&&!t?this.tr("\u5DF2\u65AD\u5F00","Offline"):n&&t?this.tr("\u8349\u7A3F\u6F14\u793A","Draft demo"):n?this.tr("\u8349\u7A3F","Draft"):this.tr("\u6F14\u793A","Demo")}paint(t){let{tile:e,input:n,button:s,info:r}=this.tiles.get(t),o=this._lights.isBusy(t),a=this.store.state.lights[t],l=a.dimmable,c=Math.max(1,Math.round(a.brightness*100));e.classList.toggle("on",a.on),e.classList.toggle("unavailable",!a.available);let h=/^#[a-f0-9]{6}$/i.test(a.color)?a.color:a.temp>4700?"#bcddff":a.temp>3600?"#ffe4ae":"#ffc06e";e.style.setProperty("--hue",h),e.classList.toggle("adjustable",l&&a.on),s.setAttribute("aria-pressed",String(a.on)),s.disabled=n.disabled=!!o||!a.available||!!this.planError||!!this._refreshing,n.hidden=!l||!a.on,n.disabled||=!a.on,n.style.visibility=a.on?"visible":"hidden",n.matches(":active")||(n.value=c,n.style.setProperty("--value",c+"%")),r.textContent=a.available?a.on?l?c+"%":this.tr("\u5DF2\u6253\u5F00","On"):this.tr("\u5DF2\u5173\u95ED","Off"):this.tr("\u4E0D\u53EF\u7528","Unavailable")}async send(t,e){let n=this.tiles?.get(t),s=this._lights;if(!(!n||!s||s.isBusy(t)||n.button?.disabled||this.planError||this._refreshing)){this.plan.demo||this.notice("");try{await s.send(t,e)}catch{s===this._lights&&this.tiles?.get(t)===n&&!this.planError&&this.notice(this.tr("\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u548C\u63A7\u5236\u6743\u9650\u3002","Command failed. Check device access."))}}}};customElements.get("ha-house-control")||(customElements.define("ha-house-control",of),(window.customCards??=[]).push({type:"ha-house-control",name:"Arvol",preview:!0,description:"Interactive 3D lighting / 3D \u6237\u578B\u706F\u5149\u63A7\u5236"}));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
