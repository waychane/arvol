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
*/
var Nf=0,_u=1,Uf=2;var Xi=1,Ff=2,Xr=3,Ei=0,Pn=1,En=2,ei=0,qr=1,Xn=2,bu=3,Mu=4,Of=5;var qs=100,Bf=101,zf=102,kf=103,Hf=104,Vf=200,Gf=201,Wf=202,Xf=203,wu=204,Su=205,qf=206,$f=207,Yf=208,Zf=209,Jf=210,Kf=211,jf=212,Qf=213,tp=214,gl=0,xl=1,vl=2,Pr=3,yl=4,_l=5,bl=6,Ml=7,Eu=0,ep=1,np=2,di=0,sa=1,ra=2,oa=3,qi=4,aa=5,la=6,ca=7;var Tu=300,vs=301,$s=302,Kl=303,jl=304,ha=306,os=1e3,yi=1001,wl=1002,gn=1003,ip=1004;var ua=1005;var xn=1006,Ql=1007;var ys=1008;var Nn=1009,Au=1010,Ru=1011,$r=1012,tc=1013,fi=1014,ni=1015,cn=1016,ec=1017,nc=1018,Yr=1020,Cu=35902,Iu=35899,Pu=1021,Lu=1022,ii=1023,bi=1026,_s=1027,ic=1028,sc=1029,bs=1030,rc=1031;var oc=1033,da=33776,fa=33777,pa=33778,ma=33779,ac=35840,lc=35841,cc=35842,hc=35843,uc=36196,dc=37492,fc=37496,pc=37488,mc=37489,ga=37490,gc=37491,xc=37808,vc=37809,yc=37810,_c=37811,bc=37812,Mc=37813,wc=37814,Sc=37815,Ec=37816,Tc=37817,Ac=37818,Rc=37819,Cc=37820,Ic=37821,Pc=36492,Lc=36494,Dc=36495,Nc=36283,Uc=36284,xa=36285,Fc=36286;var Ao=2300,Sl=2301,pl=2302,ou=2303,au=2400,lu=2401,cu=2402;var sp=3200;var Oc=0,rp=1,pi="",Ze="srgb",Ro="srgb-linear",Co="linear",Le="srgb";var ml=7680;var op=519,ap=512,lp=513,cp=514,Bc=515,hp=516,up=517,zc=518,dp=519,Du=35044,kc=35048;var Nu="300 es",hi=2e3,Lr=2001;function Em(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fp(){let i=Io("canvas");return i.style.display="block",i}var $d={},Dr=null;function Po(...i){let t="THREE."+i.shift();Dr?Dr("log",t,...i):console.log(t,...i)}function pp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ce(...i){i=pp(i);let t="THREE."+i.shift();if(Dr)Dr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=pp(i);let t="THREE."+i.shift();if(Dr)Dr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ns(...i){let t=i.join(" ");t in $d||($d[t]=!0,ce(...i))}function mp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gp={[gl]:xl,[vl]:bl,[yl]:Ml,[Pr]:_l,[xl]:gl,[bl]:vl,[Ml]:yl,[_l]:Pr},Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yd=1234567,Cr=Math.PI/180,Us=180/Math.PI;function _i(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function Uu(i,t){return(i%t+t)%t}function Am(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Rm(i,t,e){return i!==t?(e-i)/(t-i):0}function So(i,t,e){return(1-e)*i+e*t}function Cm(i,t,e,n){return So(i,t,1-Math.exp(-e*n))}function Im(i,t=1){return t-Math.abs(Uu(i,t*2)-t)}function Pm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Lm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Dm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Nm(i,t){return i+Math.random()*(t-i)}function Um(i){return i*(.5-Math.random())}function Fm(i){i!==void 0&&(Yd=i);let t=Yd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Om(i){return i*Cr}function Bm(i){return i*Us}function zm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function km(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ee={DEG2RAD:Cr,RAD2DEG:Us,generateUUID:_i,clamp:xe,euclideanModulo:Uu,mapLinear:Am,inverseLerp:Rm,lerp:So,damp:Cm,pingpong:Im,smoothstep:Pm,smootherstep:Lm,randInt:Dm,randFloat:Nm,randFloatSpread:Um,seededRandom:Fm,degToRad:Om,radToDeg:Bm,isPowerOfTwo:zm,ceilPowerOfTwo:km,floorPowerOfTwo:Hm,setQuaternionFromProperEuler:Vm,normalize:Oe,denormalize:ci},Et=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],m=r[o+2],M=r[o+3];if(d!==M||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*M;p<0&&(u=-u,f=-f,m=-m,M=-M,p=-p);let x=1-a;if(p<.9995){let y=Math.acos(p),b=Math.sin(y);x=Math.sin(x*y)/b,a=Math.sin(a*y)/b,l=l*x+u*a,c=c*x+f*a,h=h*x+m*a,d=d*x+M*a}else{l=l*x+u*a,c=c*x+f*a,h=h*x+m*a,d=d*x+M*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-a*f,t[e+2]=c*m+h*f+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dh.copy(this).projectOnVector(t),this.sub(Dh)}reflect(t){return this.sub(Dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dh=new I,Zd=new wi,me=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],M=s[0],p=s[3],x=s[6],y=s[1],b=s[4],_=s[7],w=s[2],S=s[5],g=s[8];return r[0]=o*M+a*y+l*w,r[3]=o*p+a*b+l*S,r[6]=o*x+a*_+l*g,r[1]=c*M+h*y+d*w,r[4]=c*p+h*b+d*S,r[7]=c*x+h*_+d*g,r[2]=u*M+f*y+m*w,r[5]=u*p+f*b+m*S,r[8]=u*x+f*_+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=d*M,t[1]=(s*c-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nh.makeScale(t,e)),this}rotate(t){return Ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nh.makeRotation(-t)),this}translate(t,e){return Ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nh=new me,Jd=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kd=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let i={enabled:!0,workingColorSpace:Ro,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?Co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ns("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ns("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ro]:{primaries:t,whitePoint:n,transfer:Co,toXYZ:Jd,fromXYZ:Kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:Jd,fromXYZ:Kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}var Te=Gm();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fr===void 0&&(fr=Io("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Io("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vi(e[n]/255)*255):e[n]=Vi(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wm=0,Nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=_i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uh(s[o].image)):r.push(Uh(s[o]))}else r=Uh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var Xm=0,Fh=new I,In=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yi,s=yi,r=xn,o=ys,a=ii,l=Nn,c=i.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=_i(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Fh).x}get height(){return this.source.getSize(Fh).y}get depth(){return this.source.getSize(Fh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Tu;In.DEFAULT_ANISOTROPY=1;var Ie=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],M=l[2],p=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(f+1)/2,w=(x+1)/2,S=(h+u)/4,g=(d+M)/4,v=(m+p)/4;return b>_&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=g/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=v/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=v/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(d-M)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new In(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends Tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Lo=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,m,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,m,M,p)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,m,M,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=m,x[11]=M,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/pr.setFromMatrixColumn(t,0).length(),r=1/pr.setFromMatrixColumn(t,1).length(),o=1/pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,M=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-M*c,e[9]=-a*l,e[2]=M-u*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,M=c*d;e[0]=u+M*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=M+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,M=c*d;e[0]=u-M*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=M-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,M=a*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+M,e[1]=l*d,e[5]=M*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,m=a*l,M=a*c;e[0]=l*h,e[4]=M-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-M*d}else if(t.order==="XZY"){let u=o*l,f=o*c,m=a*l,M=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+M,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qm,t,$m)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),es.crossVectors(n,Bn),es.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),es.crossVectors(n,Bn)),es.normalize(),Ba.crossVectors(Bn,es),s[0]=es.x,s[4]=Ba.x,s[8]=Bn.x,s[1]=es.y,s[5]=Ba.y,s[9]=Bn.y,s[2]=es.z,s[6]=Ba.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],M=n[6],p=n[10],x=n[14],y=n[3],b=n[7],_=n[11],w=n[15],S=s[0],g=s[4],v=s[8],A=s[12],R=s[1],L=s[5],D=s[9],U=s[13],N=s[2],V=s[6],F=s[10],z=s[14],j=s[3],q=s[7],k=s[11],X=s[15];return r[0]=o*S+a*R+l*N+c*j,r[4]=o*g+a*L+l*V+c*q,r[8]=o*v+a*D+l*F+c*k,r[12]=o*A+a*U+l*z+c*X,r[1]=h*S+d*R+u*N+f*j,r[5]=h*g+d*L+u*V+f*q,r[9]=h*v+d*D+u*F+f*k,r[13]=h*A+d*U+u*z+f*X,r[2]=m*S+M*R+p*N+x*j,r[6]=m*g+M*L+p*V+x*q,r[10]=m*v+M*D+p*F+x*k,r[14]=m*A+M*U+p*z+x*X,r[3]=y*S+b*R+_*N+w*j,r[7]=y*g+b*L+_*V+w*q,r[11]=y*v+b*D+_*F+w*k,r[15]=y*A+b*U+_*z+w*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],M=t[7],p=t[11],x=t[15],y=l*f-c*u,b=a*f-c*d,_=a*u-l*d,w=o*f-c*h,S=o*u-l*h,g=o*d-a*h;return e*(M*y-p*b+x*_)-n*(m*y-p*w+x*S)+s*(m*b-M*w+x*g)-r*(m*_-M*S+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],M=t[13],p=t[14],x=t[15],y=e*a-n*o,b=e*l-s*o,_=e*c-r*o,w=n*l-s*a,S=n*c-r*a,g=s*c-r*l,v=h*M-d*m,A=h*p-u*m,R=h*x-f*m,L=d*p-u*M,D=d*x-f*M,U=u*x-f*p,N=y*U-b*D+_*L+w*R-S*A+g*v;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/N;return t[0]=(a*U-l*D+c*L)*V,t[1]=(s*D-n*U-r*L)*V,t[2]=(M*g-p*S+x*w)*V,t[3]=(u*S-d*g-f*w)*V,t[4]=(l*R-o*U-c*A)*V,t[5]=(e*U-s*R+r*A)*V,t[6]=(p*_-m*g-x*b)*V,t[7]=(h*g-u*_+f*b)*V,t[8]=(o*D-a*R+c*v)*V,t[9]=(n*R-e*D-r*v)*V,t[10]=(m*S-M*_+x*y)*V,t[11]=(d*_-h*S-f*y)*V,t[12]=(a*A-o*L-l*v)*V,t[13]=(e*L-n*A+s*v)*V,t[14]=(M*b-m*w-p*y)*V,t[15]=(h*w-d*b+u*y)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,M=o*h,p=o*d,x=a*d,y=l*c,b=l*h,_=l*d,w=n.x,S=n.y,g=n.z;return s[0]=(1-(M+x))*w,s[1]=(f+_)*w,s[2]=(m-b)*w,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(u+x))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(m+b)*g,s[9]=(p-y)*g,s[10]=(1-(u+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=pr.set(s[0],s[1],s[2]).length(),a=pr.set(s[4],s[5],s[6]).length(),l=pr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),oi.copy(this);let c=1/o,h=1/a,d=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,e.setFromRotationMatrix(oi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=hi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,M;if(l)m=r/(o-r),M=o*r/(o-r);else if(a===hi)m=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Lr)m=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,M;if(l)m=1/(o-r),M=o/(o-r);else if(a===hi)m=-2/(o-r),M=-(o+r)/(o-r);else if(a===Lr)m=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},pr=new I,oi=new Se,qm=new I(0,0,0),$m=new I(1,1,1),es=new I,Ba=new I,Bn=new I,jd=new Se,Qd=new wi,Gi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qd.setFromEuler(this),this.setFromQuaternion(Qd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ym=0,tf=new I,mr=new wi,Fi=new Se,za=new I,go=new I,Zm=new I,Jm=new wi,ef=new I(1,0,0),nf=new I(0,1,0),sf=new I(0,0,1),rf={type:"added"},Km={type:"removed"},gr={type:"childadded",child:null},Oh={type:"childremoved",child:null},an=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Gi,n=new wi,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new me}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(ef,t)}rotateY(t){return this.rotateOnAxis(nf,t)}rotateZ(t){return this.rotateOnAxis(sf,t)}translateOnAxis(t,e){return tf.copy(t).applyQuaternion(this.quaternion),this.position.add(tf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ef,t)}translateY(t){return this.translateOnAxis(nf,t)}translateZ(t){return this.translateOnAxis(sf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(go,za,this.up):Fi.lookAt(za,go,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Fi),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rf),gr.child=t,this.dispatchEvent(gr),gr.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Km),Oh.child=t,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rf),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,t,Zm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,Jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new I(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zt=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},jm={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),x=this._getHandJoint(c,M);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},ka={h:0,s:0,l:0};function Bh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=Uu(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Bh(o,r,t+1/3),this.g=Bh(o,r,t),this.b=Bh(o,r,t-1/3)}return Te.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=xp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Te.workingToColorSpace(Sn.copy(this),t),Math.round(xe(Sn.r*255,0,255))*65536+Math.round(xe(Sn.g*255,0,255))*256+Math.round(xe(Sn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Ze){Te.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,s=Sn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(ka);let n=So(ns.h,ka.h,e),s=So(ns.s,ka.s,e),r=So(ns.l,ka.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Dt;Dt.NAMES=xp;var Fs=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new I,Oi=new I,zh=new I,Bi=new I,xr=new I,vr=new I,of=new I,kh=new I,Hh=new I,Vh=new I,Gh=new Ie,Wh=new Ie,Xh=new Ie,Hi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Oi.subVectors(n,e),zh.subVectors(t,e);let o=ai.dot(ai),a=ai.dot(Oi),l=ai.dot(zh),c=Oi.dot(Oi),h=Oi.dot(zh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Gh.setScalar(0),Wh.setScalar(0),Xh.setScalar(0),Gh.fromBufferAttribute(t,e),Wh.fromBufferAttribute(t,n),Xh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gh,r.x),o.addScaledVector(Wh,r.y),o.addScaledVector(Xh,r.z),o}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Oi.subVectors(t,e),ai.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ai.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;xr.subVectors(s,n),vr.subVectors(r,n),kh.subVectors(t,n);let l=xr.dot(kh),c=vr.dot(kh);if(l<=0&&c<=0)return e.copy(n);Hh.subVectors(t,s);let h=xr.dot(Hh),d=vr.dot(Hh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(xr,o);Vh.subVectors(t,r);let f=xr.dot(Vh),m=vr.dot(Vh);if(m>=0&&f<=m)return e.copy(r);let M=f*c-l*m;if(M<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(vr,a);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return of.subVectors(r,s),a=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(of,a);let x=1/(p+M+u);return o=M*x,a=u*x,e.copy(n).addScaledVector(xr,o).addScaledVector(vr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$e=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xo),Va.subVectors(this.max,xo),yr.subVectors(t.a,xo),_r.subVectors(t.b,xo),br.subVectors(t.c,xo),is.subVectors(_r,yr),ss.subVectors(br,_r),Is.subVectors(yr,br);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Is.z,Is.y,is.z,0,-is.x,ss.z,0,-ss.x,Is.z,0,-Is.x,-is.y,is.x,0,-ss.y,ss.x,0,-Is.y,Is.x,0];return!qh(e,yr,_r,br,Va)||(e=[1,0,0,0,1,0,0,0,1],!qh(e,yr,_r,br,Va))?!1:(Ga.crossVectors(is,ss),e=[Ga.x,Ga.y,Ga.z],qh(e,yr,_r,br,Va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new I,new I,new I,new I,new I,new I,new I,new I],li=new I,Ha=new $e,yr=new I,_r=new I,br=new I,is=new I,ss=new I,Is=new I,xo=new I,Va=new I,Ga=new I,Ps=new I;function qh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ps.fromArray(i,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var on=new I,Wa=new Et,Qm=0,De=class extends Mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Du,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ci(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Do=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var No=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},tg=new $e,vo=new I,$h=new I,Dn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vo.subVectors(t,this.center);let e=vo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vo.copy(t.center).add($h)),this.expandByPoint(vo.copy(t.center).sub($h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},eg=0,Jn=new Se,Yh=new an,Mr=new I,zn=new $e,yo=new $e,mn=new I,ve=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Em(t)?No:Do)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return Yh.lookAt(t),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $e);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];yo.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(zn.min,yo.min),zn.expandByPoint(mn),mn.addVectors(zn.max,yo.max),zn.expandByPoint(mn)):(zn.expandByPoint(yo.min),zn.expandByPoint(yo.max))}zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)mn.fromBufferAttribute(a,c),l&&(Mr.fromBufferAttribute(t,c),mn.add(Mr)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let v=0;v<n.count;v++)a[v]=new I,l[v]=new I;let c=new I,h=new I,d=new I,u=new Et,f=new Et,m=new Et,M=new I,p=new I;function x(v,A,R){c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,R),u.fromBufferAttribute(r,v),f.fromBufferAttribute(r,A),m.fromBufferAttribute(r,R),h.sub(c),d.sub(c),f.sub(u),m.sub(u);let L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(M.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(L),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),a[v].add(M),a[A].add(M),a[R].add(M),l[v].add(p),l[A].add(p),l[R].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let v=0,A=y.length;v<A;++v){let R=y[v],L=R.start,D=R.count;for(let U=L,N=L+D;U<N;U+=3)x(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let b=new I,_=new I,w=new I,S=new I;function g(v){w.fromBufferAttribute(s,v),S.copy(w);let A=a[v];b.copy(A),b.sub(w.multiplyScalar(w.dot(A))).normalize(),_.crossVectors(S,A);let L=_.dot(l[v])<0?-1:1;o.setXYZW(v,b.x,b.y,b.z,L)}for(let v=0,A=y.length;v<A;++v){let R=y[v],L=R.start,D=R.count;for(let U=L,N=L+D;U<N;U+=3)g(t.getX(U+0)),g(t.getX(U+1)),g(t.getX(U+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),M=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let M=0,p=l.length;M<p;M++){a.isInterleavedBufferAttribute?f=l[M]*a.data.stride+a.offset:f=l[M]*h;for(let x=0;x<h;x++)u[m++]=c[f++]}return new De(u,h,d)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Du,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Cn=new I,jn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ci(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ci(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ci(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ci(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ci(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Zh=new I,ng=new I,ig=new me,kn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zh.subVectors(n,e).cross(ng.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ig.getNormalMatrix(t),s=this.coplanarPoint(Zh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sg=0,Si=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=qr,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Su,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ki=new I,Jh=new I,Xa=new I,qa=new I,Os=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jh.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(Jh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xa),a=qa.dot(this.direction),l=-qa.dot(Xa),c=qa.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let M=1/h;d*=M,u*=M,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Jh).addScaledVector(Xa,u),f}intersectSphere(t,e){if(t.radius<0)return null;ki.subVectors(t.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,m=e.x-o.x,M=e.y-o.y,p=e.z-o.z,x=n.x-o.x,y=n.y-o.y,b=n.z-o.z,_=Math.abs(l),w=Math.abs(c),S=Math.abs(h),g,v,A,R,L,D,U,N,V,F,z,j;if(_>=w&&_>=S?(A=l,D=d,V=m,j=x,l>=0?(g=c,v=h,R=u,L=f,U=M,N=p,F=y,z=b):(g=h,v=c,R=f,L=u,U=p,N=M,F=b,z=y)):w>=S?(A=c,D=u,V=M,j=y,c>=0?(g=h,v=l,R=f,L=d,U=p,N=m,F=b,z=x):(g=l,v=h,R=d,L=f,U=m,N=p,F=x,z=b)):(A=h,D=f,V=p,j=b,h>=0?(g=l,v=c,R=d,L=u,U=m,N=M,F=x,z=y):(g=c,v=l,R=u,L=d,U=M,N=m,F=y,z=x)),A===0)return null;let q=g/A,k=v/A,X=1/A,gt=R-q*D,Pt=L-k*D,Ot=U-q*V,qt=N-k*V,ie=F-q*j,Q=z-k*j,ht=ie*qt-Q*Ot,J=gt*Q-Pt*ie,Ut=Ot*Pt-qt*gt;if(s){if(ht<0||J<0||Ut<0)return null}else if((ht<0||J<0||Ut<0)&&(ht>0||J>0||Ut>0))return null;let bt=ht+J+Ut;if(bt===0)return null;let Y=X*(ht*D+J*V+Ut*j);return(bt>0?Y<0:Y>0)?null:this.at(Y/bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},af=new Se,Ls=new Os,$a=new Dn,lf=new I,Ya=new I,Za=new I,Ja=new I,Kh=new I,Ka=new I,cf=new I,ja=new I,vt=class extends an{constructor(t=new ve,e=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Kh.fromBufferAttribute(d,t),o?Ka.addScaledVector(Kh,h):Ka.addScaledVector(Kh.sub(e),h))}e.add(Ka)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!($a.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere($a,lf)===null||Ls.origin.distanceToSquared(lf)>(t.far-t.near)**2))&&(af.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(af),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=u.length;m<M;m++){let p=u[m],x=o[p.materialIndex],y=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,w=b;_<w;_+=3){let S=a.getX(_),g=a.getX(_+1),v=a.getX(_+2);s=Qa(this,x,t,n,c,h,d,S,g,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),M=Math.min(a.count,f.start+f.count);for(let p=m,x=M;p<x;p+=3){let y=a.getX(p),b=a.getX(p+1),_=a.getX(p+2);s=Qa(this,o,t,n,c,h,d,y,b,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,M=u.length;m<M;m++){let p=u[m],x=o[p.materialIndex],y=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,w=b;_<w;_+=3){let S=_,g=_+1,v=_+2;s=Qa(this,x,t,n,c,h,d,S,g,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let p=m,x=M;p<x;p+=3){let y=p,b=p+1,_=p+2;s=Qa(this,o,t,n,c,h,d,y,b,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function rg(i,t,e,n,s,r,o,a){let l;if(t.side===Pn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ei,a),l===null)return null;ja.copy(a),ja.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ja);return c<e.near||c>e.far?null:{distance:c,point:ja.clone(),object:i}}function Qa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ya),i.getVertexPosition(l,Za),i.getVertexPosition(c,Ja);let h=rg(i,t,e,n,Ya,Za,Ja,cf);if(h){let d=new I;Hi.getBarycoord(cf,Ya,Za,Ja,d),s&&(h.uv=Hi.getInterpolatedAttribute(s,a,l,c,d,new Et)),r&&(h.uv1=Hi.getInterpolatedAttribute(r,a,l,c,d,new Et)),o&&(h.normal=Hi.getInterpolatedAttribute(o,a,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new I,materialIndex:0};Hi.getNormal(Ya,Za,Ja,u.normal),h.face=u,h.barycoord=d}return h}var Fo=class extends In{constructor(t=null,e=1,n=1,s,r,o,a,l,c=gn,h=gn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Or=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wr=new Se,hf=new Se,tl=[],uf=new $e,og=new Se,_o=new vt,bo=new Dn,as=class extends vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,og)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $e),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),uf.copy(t.boundingBox).applyMatrix4(wr),this.boundingBox.union(uf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),bo.copy(t.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),t.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wr),hf.multiplyMatrices(n,wr),_o.matrixWorld=hf,_o.raycast(t,tl);for(let o=0,a=tl.length;o<a;o++){let l=tl[o];l.instanceId=r,l.object=this,e.push(l)}tl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fo(new Float32Array(s*this.count),s,this.count,ic,ni));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ds=new Dn,ag=new Et(.5,.5),el=new I,Br=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,o=new kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],M=r[9],p=r[10],x=r[11],y=r[12],b=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,x-m,w-y).normalize(),s[1].setComponents(c+o,f+h,x+m,w+y).normalize(),s[2].setComponents(c+a,f+d,x+M,w+b).normalize(),s[3].setComponents(c-a,f-d,x-M,w-b).normalize(),n)s[4].setComponents(l,u,p,_).normalize(),s[5].setComponents(c-l,f-u,x-p,w-_).normalize();else if(s[4].setComponents(c-l,f-u,x-p,w-_).normalize(),e===hi)s[5].setComponents(c+l,f+u,x+p,w+_).normalize();else if(e===Lr)s[5].setComponents(l,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);let e=ag.distanceTo(t.center);return Ds.radius=.7071067811865476+e,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(el.x=s.normal.x>0?t.max.x:t.min.x,el.y=s.normal.y>0?t.max.y:t.min.y,el.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qn=class extends Si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Rl=new I,Cl=new I,df=new Se,Mo=new Os,nl=new Dn,jh=new I,ff=new I,zr=class extends an{constructor(t=new ve,e=new Qn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Rl.fromBufferAttribute(e,s-1),Cl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Rl.distanceTo(Cl);t.setAttribute("lineDistance",new ne(n,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,t.ray.intersectsSphere(nl)===!1)return;df.copy(s).invert(),Mo.copy(t.ray).applyMatrix4(df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let M=f,p=m-1;M<p;M+=c){let x=h.getX(M),y=h.getX(M+1),b=il(this,t,Mo,l,x,y,M);b&&e.push(b)}if(this.isLineLoop){let M=h.getX(m-1),p=h.getX(f),x=il(this,t,Mo,l,M,p,m-1);x&&e.push(x)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let M=f,p=m-1;M<p;M+=c){let x=il(this,t,Mo,l,M,M+1,M);x&&e.push(x)}if(this.isLineLoop){let M=il(this,t,Mo,l,m-1,f,m-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function il(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Rl.fromBufferAttribute(a,s),Cl.fromBufferAttribute(a,r),e.distanceSqToSegment(Rl,Cl,jh,ff)>n)return;jh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(jh);if(!(c<t.near||c>t.far))return{distance:c,point:ff.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var pf=new I,mf=new I,ui=class extends zr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)pf.fromBufferAttribute(e,s),mf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pf.distanceTo(mf);t.setAttribute("lineDistance",new ne(n,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var kr=class extends Si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gf=new Se,hu=new Os,sl=new Dn,rl=new I,ls=class extends an{constructor(t=new ve,e=new kr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,t.ray.intersectsSphere(sl)===!1)return;gf.copy(s).invert(),hu.copy(t.ray).applyMatrix4(gf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,M=f;m<M;m++){let p=c.getX(m);rl.fromBufferAttribute(d,p),xf(rl,p,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,M=f;m<M;m++)rl.fromBufferAttribute(d,m),xf(rl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xf(i,t,e,n,s,r,o){let a=hu.distanceSqToPoint(i);if(a<e){let l=new I;hu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Oo=class extends In{constructor(t=[],e=vs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ln=class extends In{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cs=class extends In{constructor(t,e,n=fi,s,r,o,a=gn,l=gn,c,h=bi,d=1){if(h!==bi&&h!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Il=class extends cs{constructor(t,e=fi,n=vs,s,r,o=gn,a=gn,l,c=bi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Bo=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ye=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function m(M,p,x,y,b,_,w,S,g,v,A){let R=_/g,L=w/v,D=_/2,U=w/2,N=S/2,V=g+1,F=v+1,z=0,j=0,q=new I;for(let k=0;k<F;k++){let X=k*L-U;for(let gt=0;gt<V;gt++){let Pt=gt*R-D;q[M]=Pt*y,q[p]=X*b,q[x]=N,c.push(q.x,q.y,q.z),q[M]=0,q[p]=0,q[x]=S>0?1:-1,h.push(q.x,q.y,q.z),d.push(gt/g),d.push(1-k/v),z+=1}}for(let k=0;k<v;k++)for(let X=0;X<g;X++){let gt=u+X+V*k,Pt=u+X+V*(k+1),Ot=u+(X+1)+V*(k+1),qt=u+(X+1)+V*k;l.push(gt,Pt,qt),l.push(Pt,Ot,qt),j+=6}a.addGroup(f,j,A),f+=j,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Bs=class i extends ve{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,m=n*2+r,M=s+1,p=new I,x=new I;for(let y=0;y<=m;y++){let b=0,_=0,w=0,S=0;if(y<=n){let A=y/n,R=A*Math.PI/2;_=-h-t*Math.cos(R),w=t*Math.sin(R),S=-t*Math.cos(R),b=A*d}else if(y<=n+r){let A=(y-n)/r;_=-h+A*e,w=t,S=0,b=d+A*u}else{let A=(y-n-r)/n,R=A*Math.PI/2;_=h+t*Math.sin(R),w=t*Math.cos(R),S=t*Math.sin(R),b=d+u+A*d}let g=Math.max(0,Math.min(1,b/f)),v=0;y===0?v=.5/s:y===m&&(v=-.5/s);for(let A=0;A<=s;A++){let R=A/s,L=R*Math.PI*2,D=Math.sin(L),U=Math.cos(L);x.x=-w*U,x.y=_,x.z=w*D,a.push(x.x,x.y,x.z),p.set(-w*U,S,w*D),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+v,g)}if(y>0){let A=(y-1)*M;for(let R=0;R<s;R++){let L=A+R,D=A+R+1,U=y*M+R,N=y*M+R+1;o.push(L,D,U),o.push(D,N,U)}}}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},zs=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new I,h=new Et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},He=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,M=[],p=n/2,x=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function y(){let _=new I,w=new I,S=0,g=(e-t)/n;for(let v=0;v<=r;v++){let A=[],R=v/r,L=R*(e-t)+t;for(let D=0;D<=s;D++){let U=D/s,N=U*l+a,V=Math.sin(N),F=Math.cos(N);w.x=L*V,w.y=-R*n+p,w.z=L*F,d.push(w.x,w.y,w.z),_.set(V,g,F).normalize(),u.push(_.x,_.y,_.z),f.push(U,1-R),A.push(m++)}M.push(A)}for(let v=0;v<s;v++)for(let A=0;A<r;A++){let R=M[A][v],L=M[A+1][v],D=M[A+1][v+1],U=M[A][v+1];(t>0||A!==0)&&(h.push(R,L,U),S+=3),(e>0||A!==r-1)&&(h.push(L,D,U),S+=3)}c.addGroup(x,S,0),x+=S}function b(_){let w=m,S=new Et,g=new I,v=0,A=_===!0?t:e,R=_===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),m++;let L=m;for(let D=0;D<=s;D++){let N=D/s*l+a,V=Math.cos(N),F=Math.sin(N);g.x=A*F,g.y=p*R,g.z=A*V,d.push(g.x,g.y,g.z),u.push(0,R,0),S.x=V*.5+.5,S.y=F*.5*R+.5,f.push(S.x,S.y),m++}for(let D=0;D<s;D++){let U=w+D,N=L+D;_===!0?h.push(N,N+1,U):h.push(N+1,N,U),v+=3}c.addGroup(x,v,_===!0?1:2),x+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hs=class i extends He{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pl=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new I,_=new I,w=new I;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],_),f(e[S+2],w),l(b,_,w,y)}function l(y,b,_,w){let S=w+1,g=[];for(let v=0;v<=S;v++){g[v]=[];let A=y.clone().lerp(_,v/S),R=b.clone().lerp(_,v/S),L=S-v;for(let D=0;D<=L;D++)D===0&&v===S?g[v][D]=A:g[v][D]=A.clone().lerp(R,D/L)}for(let v=0;v<S;v++)for(let A=0;A<2*(S-v)-1;A++){let R=Math.floor(A/2);A%2===0?(u(g[v][R+1]),u(g[v+1][R]),u(g[v][R])):(u(g[v][R+1]),u(g[v+1][R+1]),u(g[v+1][R]))}}function c(y){let b=new I;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let y=new I;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=p(y)/2/Math.PI+.5,w=x(y)/Math.PI+.5;o.push(_,1-w)}m(),d()}function d(){for(let y=0;y<o.length;y+=6){let b=o[y+0],_=o[y+2],w=o[y+4],S=Math.max(b,_,w),g=Math.min(b,_,w);S>.9&&g<.1&&(b<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,b){let _=y*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function m(){let y=new I,b=new I,_=new I,w=new I,S=new Et,g=new Et,v=new Et;for(let A=0,R=0;A<r.length;A+=9,R+=6){y.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),S.set(o[R+0],o[R+1]),g.set(o[R+2],o[R+3]),v.set(o[R+4],o[R+5]),w.copy(y).add(b).add(_).divideScalar(3);let L=p(w);M(S,R+0,y,L),M(g,R+2,b,L),M(v,R+4,_,L)}}function M(y,b,_,w){w<0&&y.x===1&&(o[b]=y.x-1),_.x===0&&_.z===0&&(o[b]=w/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ol=new I,al=new I,Qh=new I,ll=new Hi,zo=class extends ve{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Cr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:M,b:p,c:x}=ll;if(M.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),x.fromBufferAttribute(a,c[2]),ll.getNormal(Qh),d[0]=`${Math.round(M.x*s)},${Math.round(M.y*s)},${Math.round(M.z*s)}`,d[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,d[2]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){let b=(y+1)%3,_=d[y],w=d[b],S=ll[h[y]],g=ll[h[b]],v=`${_}_${w}`,A=`${w}_${_}`;A in u&&u[A]?(Qh.dot(u[A].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(g.x,g.y,g.z)),u[A]=null):v in u||(u[v]={index0:c[y],index1:c[b],normal:Qh.clone()})}}for(let m in u)if(u[m]){let{index0:M,index1:p}=u[m];ol.fromBufferAttribute(a,M),al.fromBufferAttribute(a,p),f.push(ol.x,ol.y,ol.z),f.push(al.x,al.y,al.z)}this.setAttribute("position",new ne(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],o=[],a=new I,l=new Se;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(xe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(xe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Hr=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ll=class extends Hr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var vf=new I,yf=new I,tu=new Fu,eu=new Fu,nu=new Fu,us=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(yf.subVectors(s[0],s[1]).add(s[0]),c=yf);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(vf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),M=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);M<1e-4&&(M=1),m<1e-4&&(m=M),p<1e-4&&(p=M),tu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,M,p),eu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,M,p),nu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,M,p)}else this.curveType==="catmullrom"&&(tu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),eu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),nu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(tu.calc(l),eu.calc(l),nu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _f(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function lg(i,t){let e=1-i;return e*e*t}function cg(i,t){return 2*(1-i)*i*t}function hg(i,t){return i*i*t}function Eo(i,t,e,n){return lg(i,t)+cg(i,e)+hg(i,n)}function ug(i,t){let e=1-i;return e*e*e*t}function dg(i,t){let e=1-i;return 3*e*e*i*t}function fg(i,t){return 3*(1-i)*i*i*t}function pg(i,t){return i*i*i*t}function To(i,t,e,n,s){return ug(i,t)+dg(i,e)+fg(i,n)+pg(i,s)}var ko=class extends Hn{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(t,s.x,r.x,o.x,a.x),To(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dl=class extends Hn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(t,s.x,r.x,o.x,a.x),To(t,s.y,r.y,o.y,a.y),To(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ho=class extends Hn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends Hn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends Hn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(t,s.x,r.x,o.x),Eo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends Hn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(t,s.x,r.x,o.x),Eo(t,s.y,r.y,o.y),Eo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(_f(a,l.x,c.x,h.x,d.x),_f(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},Ul=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:us,CubicBezierCurve:ko,CubicBezierCurve3:Dl,EllipseCurve:Hr,LineCurve:Ho,LineCurve3:Nl,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:Go,SplineCurve:Wo}),Fl=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ul[s.type]().fromJSON(s))}return this}},Xo=class extends Fl{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ho(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Vo(this.currentPoint.clone(),new Et(t,e),new Et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ko(this.currentPoint.clone(),new Et(t,e),new Et(n,s),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Wo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Hr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ti=class extends Xo{constructor(t){super(t),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Xo().fromJSON(s))}return this}};function mg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=vp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=_g(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=i[u],m=i[u+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return qo(r,o,e,a,l,c,0),o}function vp(i,t,e,n,s){let r;if(s===Pg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=bf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=bf(o/n|0,i[o],i[o+1],r);return r&&Vr(r,r.next)&&(Yo(r),r=r.next),r}function ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vr(e,e.next)||je(e.prev,e,e.next)===0)){if(Yo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function qo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Eg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?xg(i,n,s,r):gg(i)){t.push(l.i,i.i,c.i),Yo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=vg(ks(i),t),qo(i,t,e,n,s,r,2)):o===2&&yg(i,t,e,n,s,r):qo(ks(i),t,e,n,s,r,1);break}}}function gg(i){let t=i.prev,e=i,n=i.next;if(je(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&wo(s,a,r,l,o,c,m.x,m.y)&&je(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),m=Math.min(h,d,u),M=Math.max(a,l,c),p=Math.max(h,d,u),x=uu(f,m,t,e,n),y=uu(M,p,t,e,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=x&&_&&_.z<=y;){if(b.x>=f&&b.x<=M&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&wo(a,h,l,d,c,u,b.x,b.y)&&je(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=M&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&wo(a,h,l,d,c,u,_.x,_.y)&&je(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=x;){if(b.x>=f&&b.x<=M&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&wo(a,h,l,d,c,u,b.x,b.y)&&je(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=M&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&wo(a,h,l,d,c,u,_.x,_.y)&&je(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function vg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Vr(n,s)&&_p(n,e,e.next,s)&&$o(n,s)&&$o(s,n)&&(t.push(n.i,e.i,s.i),Yo(e),Yo(e.next),e=i=s),e=e.next}while(e!==i);return ks(e)}function yg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Rg(o,a)){let l=bp(o,a);o=ks(o,o.next),l=ks(l,l.next),qo(o,t,e,n,s,r,0),qo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function _g(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=vp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ag(c))}s.sort(bg);for(let r=0;r<s.length;r++)e=Mg(s[r],e);return e}function bg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Mg(i,t){let e=wg(i,t);if(!e)return t;let n=bp(e,i);return ks(n,n.next),ks(e,e.next)}function wg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Vr(i,e))return e;do{if(Vr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&yp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);$o(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Sg(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Sg(i,t){return je(i.prev,i,t.prev)<0&&je(t.next,i,i.next)<0}function Eg(i,t,e,n){let s=i;do s.z===0&&(s.z=uu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Tg(s)}function Tg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function uu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ag(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function yp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function wo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&yp(i,t,e,n,s,r,o,a)}function Rg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cg(i,t)&&($o(i,t)&&$o(t,i)&&Ig(i,t)&&(je(i.prev,i,t.prev)||je(i,t.prev,t))||Vr(i,t)&&je(i.prev,i,i.next)>0&&je(t.prev,t,t.next)>0)}function je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vr(i,t){return i.x===t.x&&i.y===t.y}function _p(i,t,e,n){let s=hl(je(i,t,e)),r=hl(je(i,t,n)),o=hl(je(e,n,i)),a=hl(je(e,n,t));return!!(s!==r&&o!==a||s===0&&cl(i,e,t)||r===0&&cl(i,n,t)||o===0&&cl(e,i,n)||a===0&&cl(e,t,n))}function cl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function hl(i){return i>0?1:i<0?-1:0}function Cg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_p(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $o(i,t){return je(i.prev,i,i.next)<0?je(i,t,i.next)>=0&&je(i,i.prev,t)>=0:je(i,t,i.prev)<0||je(i,i.next,t)<0}function Ig(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function bp(i,t){let e=du(i.i,i.x,i.y),n=du(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bf(i,t,e,n){let s=du(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function du(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var fu=class{static triangulate(t,e,n=2){return mg(t,e,n)}},Kn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Mf(t),wf(n,t);let o=t.length;e.forEach(Mf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,wf(n,e[l]);let a=fu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Mf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function wf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Wi=class i extends ve{constructor(t=new ti([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Lg,b,_=!1,w,S,g,v;if(x){b=x.getSpacedPoints(h),_=!0,u=!1;let lt=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(h,lt),S=new I,g=new I,v=new I}u||(p=0,f=0,m=0,M=0);let A=a.extractPoints(c),R=A.shape,L=A.holes;if(!Kn.isClockWise(R)){R=R.reverse();for(let lt=0,ut=L.length;lt<ut;lt++){let xt=L[lt];Kn.isClockWise(xt)&&(L[lt]=xt.reverse())}}function U(lt){let xt=10000000000000001e-36,Tt=lt[0];for(let Nt=1;Nt<=lt.length;Nt++){let Yt=Nt%lt.length,kt=lt[Yt],Jt=kt.x-Tt.x,Qt=kt.y-Tt.y,O=Jt*Jt+Qt*Qt,_e=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Tt.x),Math.abs(Tt.y)),le=xt*_e*_e;if(O<=le){lt.splice(Yt,1),Nt--;continue}Tt=kt}}U(R),L.forEach(U);let N=L.length,V=R;for(let lt=0;lt<N;lt++){let ut=L[lt];R=R.concat(ut)}function F(lt,ut,xt){return ut||fe("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(ut,xt)}let z=R.length;function j(lt,ut,xt){let Tt,Nt,Yt,kt=lt.x-ut.x,Jt=lt.y-ut.y,Qt=xt.x-lt.x,O=xt.y-lt.y,_e=kt*kt+Jt*Jt,le=kt*O-Jt*Qt;if(Math.abs(le)>Number.EPSILON){let P=Math.sqrt(_e),T=Math.sqrt(Qt*Qt+O*O),W=ut.x-Jt/P,Z=ut.y+kt/P,st=xt.x-O/T,yt=xt.y+Qt/T,_t=((st-W)*O-(yt-Z)*Qt)/(kt*O-Jt*Qt);Tt=W+kt*_t-lt.x,Nt=Z+Jt*_t-lt.y;let rt=Tt*Tt+Nt*Nt;if(rt<=2)return new Et(Tt,Nt);Yt=Math.sqrt(rt/2)}else{let P=!1;kt>Number.EPSILON?Qt>Number.EPSILON&&(P=!0):kt<-Number.EPSILON?Qt<-Number.EPSILON&&(P=!0):Math.sign(Jt)===Math.sign(O)&&(P=!0),P?(Tt=-Jt,Nt=kt,Yt=Math.sqrt(_e)):(Tt=kt,Nt=Jt,Yt=Math.sqrt(_e/2))}return new Et(Tt/Yt,Nt/Yt)}let q=[];for(let lt=0,ut=V.length,xt=ut-1,Tt=lt+1;lt<ut;lt++,xt++,Tt++)xt===ut&&(xt=0),Tt===ut&&(Tt=0),q[lt]=j(V[lt],V[xt],V[Tt]);let k=[],X,gt=q.concat();for(let lt=0,ut=N;lt<ut;lt++){let xt=L[lt];X=[];for(let Tt=0,Nt=xt.length,Yt=Nt-1,kt=Tt+1;Tt<Nt;Tt++,Yt++,kt++)Yt===Nt&&(Yt=0),kt===Nt&&(kt=0),X[Tt]=j(xt[Tt],xt[Yt],xt[kt]);k.push(X),gt=gt.concat(X)}let Pt;if(p===0)Pt=Kn.triangulateShape(V,L);else{let lt=[],ut=[];for(let xt=0;xt<p;xt++){let Tt=xt/p,Nt=f*Math.cos(Tt*Math.PI/2),Yt=m*Math.sin(Tt*Math.PI/2)+M;for(let kt=0,Jt=V.length;kt<Jt;kt++){let Qt=F(V[kt],q[kt],Yt);J(Qt.x,Qt.y,-Nt),Tt===0&&lt.push(Qt)}for(let kt=0,Jt=N;kt<Jt;kt++){let Qt=L[kt];X=k[kt];let O=[];for(let _e=0,le=Qt.length;_e<le;_e++){let P=F(Qt[_e],X[_e],Yt);J(P.x,P.y,-Nt),Tt===0&&O.push(P)}Tt===0&&ut.push(O)}}Pt=Kn.triangulateShape(lt,ut)}let Ot=Pt.length,qt=m+M;for(let lt=0;lt<z;lt++){let ut=u?F(R[lt],gt[lt],qt):R[lt];_?(g.copy(w.normals[0]).multiplyScalar(ut.x),S.copy(w.binormals[0]).multiplyScalar(ut.y),v.copy(b[0]).add(g).add(S),J(v.x,v.y,v.z)):J(ut.x,ut.y,0)}for(let lt=1;lt<=h;lt++)for(let ut=0;ut<z;ut++){let xt=u?F(R[ut],gt[ut],qt):R[ut];_?(g.copy(w.normals[lt]).multiplyScalar(xt.x),S.copy(w.binormals[lt]).multiplyScalar(xt.y),v.copy(b[lt]).add(g).add(S),J(v.x,v.y,v.z)):J(xt.x,xt.y,d/h*lt)}for(let lt=p-1;lt>=0;lt--){let ut=lt/p,xt=f*Math.cos(ut*Math.PI/2),Tt=m*Math.sin(ut*Math.PI/2)+M;for(let Nt=0,Yt=V.length;Nt<Yt;Nt++){let kt=F(V[Nt],q[Nt],Tt);J(kt.x,kt.y,d+xt)}for(let Nt=0,Yt=L.length;Nt<Yt;Nt++){let kt=L[Nt];X=k[Nt];for(let Jt=0,Qt=kt.length;Jt<Qt;Jt++){let O=F(kt[Jt],X[Jt],Tt);_?J(O.x,O.y+b[h-1].y,b[h-1].x+xt):J(O.x,O.y,d+xt)}}}ie(),Q();function ie(){let lt=s.length/3;if(u){let ut=0,xt=z*ut;for(let Tt=0;Tt<Ot;Tt++){let Nt=Pt[Tt];Ut(Nt[2]+xt,Nt[1]+xt,Nt[0]+xt)}ut=h+p*2,xt=z*ut;for(let Tt=0;Tt<Ot;Tt++){let Nt=Pt[Tt];Ut(Nt[0]+xt,Nt[1]+xt,Nt[2]+xt)}}else{for(let ut=0;ut<Ot;ut++){let xt=Pt[ut];Ut(xt[2],xt[1],xt[0])}for(let ut=0;ut<Ot;ut++){let xt=Pt[ut];Ut(xt[0]+z*h,xt[1]+z*h,xt[2]+z*h)}}n.addGroup(lt,s.length/3-lt,0)}function Q(){let lt=s.length/3,ut=0;ht(V,ut),ut+=V.length;for(let xt=0,Tt=L.length;xt<Tt;xt++){let Nt=L[xt];ht(Nt,ut),ut+=Nt.length}n.addGroup(lt,s.length/3-lt,1)}function ht(lt,ut){let xt=lt.length;for(;--xt>=0;){let Tt=xt,Nt=xt-1;Nt<0&&(Nt=lt.length-1);for(let Yt=0,kt=h+p*2;Yt<kt;Yt++){let Jt=z*Yt,Qt=z*(Yt+1),O=ut+Tt+Jt,_e=ut+Nt+Jt,le=ut+Nt+Qt,P=ut+Tt+Qt;bt(O,_e,le,P)}}}function J(lt,ut,xt){l.push(lt),l.push(ut),l.push(xt)}function Ut(lt,ut,xt){Y(lt),Y(ut),Y(xt);let Tt=s.length/3,Nt=y.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);$t(Nt[0]),$t(Nt[1]),$t(Nt[2])}function bt(lt,ut,xt,Tt){Y(lt),Y(ut),Y(Tt),Y(ut),Y(xt),Y(Tt);let Nt=s.length/3,Yt=y.generateSideWallUV(n,s,Nt-6,Nt-3,Nt-2,Nt-1);$t(Yt[0]),$t(Yt[1]),$t(Yt[3]),$t(Yt[1]),$t(Yt[2]),$t(Yt[3])}function Y(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function $t(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Dg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ul[s.type]().fromJSON(s)),new i(n,t.options)}},Lg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Et(r,o),new Et(a,l),new Et(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],M=t[r*3],p=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-d),new Et(u,1-m),new Et(M,1-x)]:[new Et(a,1-l),new Et(h,1-d),new Et(f,1-m),new Et(p,1-x)]}};function Dg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Zo=class i extends Pl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var vn=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],m=[],M=[],p=[];for(let x=0;x<h;x++){let y=x*u-o;for(let b=0;b<c;b++){let _=b*d-r;m.push(_,-y,0),M.push(0,0,1),p.push(b/a),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let b=y+c*x,_=y+c*(x+1),w=y+1+c*(x+1),S=y+1+c*x;f.push(b,_,S),f.push(_,w,S)}this.setIndex(f),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(M,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Hs=class i extends ve{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new I,m=new Et;for(let M=0;M<=s;M++){for(let p=0;p<=n;p++){let x=r+p/n*o;f.x=d*Math.cos(x),f.y=d*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let M=0;M<s;M++){let p=M*(n+1);for(let x=0;x<n;x++){let y=x+p,b=y,_=y+n+1,w=y+n+2,S=y+1;a.push(b,_,S),a.push(_,w,S)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Jo=class i extends ve{constructor(t=new ti([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(o,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,m=u.holes;Kn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,x=m.length;p<x;p++){let y=m[p];Kn.isClockWise(y)===!0&&(m[p]=y.reverse())}let M=Kn.triangulateShape(f,m);for(let p=0,x=m.length;p<x;p++){let y=m[p];f=f.concat(y)}for(let p=0,x=f.length;p<x;p++){let y=f[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,x=M.length;p<x;p++){let y=M[p],b=y[0]+d,_=y[1]+d,w=y[2]+d;n.push(b,_,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ng(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Ng(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Be=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new I,u=new I,f=[],m=[],M=[],p=[];for(let x=0;x<=n;x++){let y=[],b=x/n,_=o+b*a,w=t*Math.cos(_),S=Math.sqrt(t*t-w*w),g=0;x===0&&o===0?g=.5/e:x===n&&l===Math.PI&&(g=-.5/e);for(let v=0;v<=e;v++){let A=v/e,R=s+A*r;d.x=-S*Math.cos(R),d.y=w,d.z=S*Math.sin(R),m.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),p.push(A+g,1-b),y.push(c++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let b=h[x][y+1],_=h[x][y],w=h[x+1][y],S=h[x+1][y+1];(x!==0||o>0)&&f.push(b,_,S),(x!==n-1||l<Math.PI)&&f.push(_,w,S)}this.setIndex(f),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(M,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vn=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new I,f=new I,m=new I;for(let M=0;M<=n;M++){let p=o+M/n*a;for(let x=0;x<=s;x++){let y=x/s*r;f.x=(t+e*Math.cos(p))*Math.cos(y),f.y=(t+e*Math.cos(p))*Math.sin(y),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(x/s),d.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){let x=(s+1)*M+p-1,y=(s+1)*(M-1)+p-1,b=(s+1)*(M-1)+p,_=(s+1)*M+p;l.push(x,y,_),l.push(y,b,_)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Vs=class i extends ve{constructor(t=new Go(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new Et,h=new I,d=[],u=[],f=[],m=[];M(),this.setIndex(m),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function M(){for(let b=0;b<e;b++)p(b);p(r===!1?e:0),y(),x()}function p(b){h=t.getPointAt(b/e,h);let _=o.normals[b],w=o.binormals[b];for(let S=0;S<=s;S++){let g=S/s*Math.PI*2,v=Math.sin(g),A=-Math.cos(g);l.x=A*_.x+v*w.x,l.y=A*_.y+v*w.y,l.z=A*_.z+v*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function x(){for(let b=1;b<=e;b++)for(let _=1;_<=s;_++){let w=(s+1)*(b-1)+(_-1),S=(s+1)*b+(_-1),g=(s+1)*b+_,v=(s+1)*(b-1)+_;m.push(w,S,v),m.push(S,g,v)}}function y(){for(let b=0;b<=e;b++)for(let _=0;_<=s;_++)c.x=b/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ul[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ko=class extends ve{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new I,r=new I;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start,f=d.count;for(let m=u,M=u+f;m<M;m+=3)for(let p=0;p<3;p++){let x=a.getX(m+p),y=a.getX(m+(p+1)%3);s.fromBufferAttribute(o,x),r.fromBufferAttribute(o,y),Sf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,d=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,d),Sf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ne(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Sf(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ef(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ef(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=Ys(i[e]);for(let s in n)t[s]=n[s]}return t}function Ef(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ug(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ou(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var si={clone:Ys,merge:Tn},Fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fg,this.fragmentShader=Og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=Ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new me().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gr=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pe=class extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ol=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Sr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function iu(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lu:r=t,a=2*e-n;break;case cu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lu:o=t,l=2*n-e;break;case cu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),M=m*m,p=M*m,x=-u*p+2*u*M-u*m,y=(1+u)*p+(-1.5-2*u)*M+(-.5+u)*m+1,b=(-1-f)*p+(1.5+f)*M+.5*m,_=f*p-f*M;for(let w=0;w!==a;++w)r[w]=x*o[h+w]+y*o[c+w]+b*o[l+w]+_*o[d+w];return r}},kl=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Hl=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vl=class extends ds{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),M=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*M+o[l+p]*m;return r}let u=a*2,f=t-1;for(let m=0;m!==a;++m){let M=o[c+m],p=o[l+m],x=f*u+m*2,y=d[x],b=d[x+1],_=t*u+m*2,w=h[_],S=h[_+1],g=zg(n,e,y,w,s);r[m]=Mp(g,M,b,S,p)}return r}};function Mp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Bg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function zg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Mp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Bg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sr(e,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sr(t.times,Array),values:Sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),iu(t.settings)&&(n.settings={inTangents:Sr(t.settings.inTangents,Array),outTangents:Sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ao:e=this.InterpolantFactoryMethodDiscrete;break;case Sl:e=this.InterpolantFactoryMethodLinear;break;case pl:e=this.InterpolantFactoryMethodSmooth;break;case ou:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Sl;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return ou}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;iu(this.settings)&&(Tf(this.settings.inTangents,t),Tf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){fe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Tm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let M=e[d+m];if(M!==e[u+m]||M!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,iu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Sl;var fs=class extends Gn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Ao;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Gl.prototype.ValueTypeName="color";var Wl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Wl.prototype.ValueTypeName="number";var Xl=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)wi.slerpFlat(r,0,o,c-a,o,c,l);return r}},jo=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}};jo.prototype.ValueTypeName="quaternion";jo.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Gn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Ao;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="vector";var $l=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wp=new $l,Yl=class{constructor(t){this.manager=t!==void 0?t:wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=class extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ws=class extends Gs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},su=new Se,Af=new I,Rf=new I,Wr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Af.setFromMatrixPosition(t.matrixWorld),e.position.copy(Af),Rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){su.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(su,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Lr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(su)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ul=new I,dl=new wi,vi=new I,Qo=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ul,dl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,dl,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ul,dl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,dl,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new I,Cf=new Et,If=new Et,sn=class extends Qo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,Cf,If),e.subVectors(If,Cf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pu=class extends Wr{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Us*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ta=class extends Gs{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new pu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},mu=class extends Wr{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},Wn=class extends Gs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ms=class extends Qo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gu=class extends Wr{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gs=class extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new gu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ea=class extends ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Er=-90,Tr=1,Zl=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Er,Tr,t,e);s.layers=this.layers,this.add(s);let r=new sn(Er,Tr,t,e);r.layers=this.layers,this.add(r);let o=new sn(Er,Tr,t,e);o.layers=this.layers,this.add(o);let a=new sn(Er,Tr,t,e);a.layers=this.layers,this.add(a);let l=new sn(Er,Tr,t,e);l.layers=this.layers,this.add(l);let c=new sn(Er,Tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Jl=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},na=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=kg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function kg(){this._document.hidden===!1&&this.reset()}var Bu="\\[\\]\\.:\\/",Hg=new RegExp("["+Bu+"]","g"),zu="[^"+Bu+"]",Vg="[^"+Bu.replace("\\.","")+"]",Gg=/((?:WC+[\/:])*)/.source.replace("WC",zu),Wg=/(WCOD+)?/.source.replace("WCOD",Vg),Xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),$g=new RegExp("^"+Gg+Wg+Xg+qg+"$"),Yg=["material","materials","bones","map"],xu=class{constructor(t,e,n){let s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hg,"")}static parseTrackName(t){let e=$g.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=xu;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tw=new Float32Array(1);var xs=class extends Uo{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Pf=new Se,Xs=class{constructor(t,e,n=0,s=1/0){this.ray=new Os(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pf),this}intersectObject(t,e=!0,n=[]){return vu(t,this,n,e),n.sort(Lf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)vu(t[s],this,n,e);return n.sort(Lf),n}};function Lf(i,t){return i.distance-t.distance}function vu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)vu(r[o],t,e,!0)}}var yu=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Df=new I,fl=new I,Ar=new I,Rr=new I,ru=new I,Zg=new I,Jg=new I,ia=class{constructor(t=new I,e=new I){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Df.subVectors(t,this.start),fl.subVectors(this.end,this.start);let n=fl.dot(fl);if(n===0)return 0;let r=fl.dot(Df)/n;return e&&(r=xe(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Zg,n=Jg){let s=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,h=t.end;Ar.subVectors(c,a),Rr.subVectors(h,l),ru.subVectors(a,l);let d=Ar.dot(Ar),u=Rr.dot(Rr),f=Rr.dot(ru);if(d<=s&&u<=s)return e.copy(a),n.copy(l),e.sub(n),e.dot(e);if(d<=s)r=0,o=f/u,o=xe(o,0,1);else{let m=Ar.dot(ru);if(u<=s)o=0,r=xe(-m/d,0,1);else{let M=Ar.dot(Rr),p=d*u-M*M;p!==0?r=xe((M*f-m*u)/p,0,1):r=0,o=(M*r+f)/u,o<0?(o=0,r=xe(-m/d,0,1)):o>1&&(o=1,r=xe((M-m)/d,0,1))}}return e.copy(a).addScaledVector(Ar,r),n.copy(l).addScaledVector(Rr,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function ku(i,t,e,n){let s=Kg(n);switch(e){case Pu:return i*t;case ic:return i*t/s.components*s.byteLength;case sc:return i*t/s.components*s.byteLength;case bs:return i*t*2/s.components*s.byteLength;case rc:return i*t*2/s.components*s.byteLength;case Lu:return i*t*3/s.components*s.byteLength;case ii:return i*t*4/s.components*s.byteLength;case oc:return i*t*4/s.components*s.byteLength;case da:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:case hc:return Math.max(i,16)*Math.max(t,8)/4;case ac:case cc:return Math.max(i,8)*Math.max(t,8)/2;case uc:case dc:case pc:case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fc:case ga:case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pc:case Lc:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nc:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xa:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kg(i){switch(i){case Nn:case Au:return{byteLength:1,components:1};case $r:case Ru:case cn:return{byteLength:2,components:1};case ec:case nc:return{byteLength:2,components:4};case fi:case tc:case ni:return{byteLength:4,components:1};case Cu:case Iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Xp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function nx(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],M=d[f];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++u,d[u]=M)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let M=d[f];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sx=`#ifdef USE_ALPHAHASH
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
#endif`,rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cx=`#ifdef USE_AOMAP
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
#endif`,hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ux=`#ifdef USE_BATCHING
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
#endif`,dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gx=`#ifdef USE_IRIDESCENCE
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
#endif`,xx=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tx=`#define PI 3.141592653589793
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
} // validated`,Ax=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rx=`vec3 transformedNormal = objectNormal;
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
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wx=`#ifdef USE_GRADIENTMAP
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
}`,Xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tv=`PhysicalMaterial material;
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
#endif`,ev=`uniform sampler2D dfgLUT;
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
}`,nv=`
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
#endif`,iv=`#if defined( RE_IndirectDiffuse )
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
#endif`,sv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fv=`#if defined( USE_POINTS_UV )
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
#endif`,pv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yv=`#ifdef USE_MORPHTARGETS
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
#endif`,_v=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ev=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tv=`#ifdef USE_NORMALMAP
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
#endif`,Av=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ov=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vv=`float getShadowMask() {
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
}`,Gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wv=`#ifdef USE_SKINNING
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
#endif`,Xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qv=`#ifdef USE_SKINNING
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
#endif`,$v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kv=`#ifdef USE_TRANSMISSION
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
#endif`,jv=`#ifdef USE_TRANSMISSION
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sy=`uniform sampler2D t2D;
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`#include <common>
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
}`,hy=`#if DEPTH_PACKING == 3200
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
}`,uy=`#define DISTANCE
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
}`,dy=`#define DISTANCE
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`uniform float scale;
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
}`,gy=`uniform vec3 diffuse;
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
}`,xy=`#include <common>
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
}`,vy=`uniform vec3 diffuse;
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
}`,yy=`#define LAMBERT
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
}`,_y=`#define LAMBERT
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
}`,by=`#define MATCAP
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
}`,My=`#define MATCAP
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
}`,wy=`#define NORMAL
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
}`,Sy=`#define NORMAL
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
}`,Ey=`#define PHONG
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
}`,Ty=`#define PHONG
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
}`,Ay=`#define STANDARD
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
}`,Ry=`#define STANDARD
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
}`,Cy=`#define TOON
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
}`,Iy=`#define TOON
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
}`,Py=`uniform float size;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Dy=`#include <common>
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
}`,Ny=`uniform vec3 color;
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
}`,Uy=`uniform float rotation;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:ix,alphahash_pars_fragment:sx,alphamap_fragment:rx,alphamap_pars_fragment:ox,alphatest_fragment:ax,alphatest_pars_fragment:lx,aomap_fragment:cx,aomap_pars_fragment:hx,batching_pars_vertex:ux,batching_vertex:dx,begin_vertex:fx,beginnormal_vertex:px,bsdfs:mx,iridescence_fragment:gx,bumpmap_pars_fragment:xx,clipping_planes_fragment:vx,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:_x,clipping_planes_vertex:bx,color_fragment:Mx,color_pars_fragment:wx,color_pars_vertex:Sx,color_vertex:Ex,common:Tx,cube_uv_reflection_fragment:Ax,defaultnormal_vertex:Rx,displacementmap_pars_vertex:Cx,displacementmap_vertex:Ix,emissivemap_fragment:Px,emissivemap_pars_fragment:Lx,colorspace_fragment:Dx,colorspace_pars_fragment:Nx,envmap_fragment:Ux,envmap_common_pars_fragment:Fx,envmap_pars_fragment:Ox,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:Zx,envmap_vertex:zx,fog_vertex:kx,fog_pars_vertex:Hx,fog_fragment:Vx,fog_pars_fragment:Gx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:Xx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:$x,lights_pars_begin:Yx,lights_toon_fragment:Jx,lights_toon_pars_fragment:Kx,lights_phong_fragment:jx,lights_phong_pars_fragment:Qx,lights_physical_fragment:tv,lights_physical_pars_fragment:ev,lights_fragment_begin:nv,lights_fragment_maps:iv,lights_fragment_end:sv,lightprobes_pars_fragment:rv,logdepthbuf_fragment:ov,logdepthbuf_pars_fragment:av,logdepthbuf_pars_vertex:lv,logdepthbuf_vertex:cv,map_fragment:hv,map_pars_fragment:uv,map_particle_fragment:dv,map_particle_pars_fragment:fv,metalnessmap_fragment:pv,metalnessmap_pars_fragment:mv,morphinstance_vertex:gv,morphcolor_vertex:xv,morphnormal_vertex:vv,morphtarget_pars_vertex:yv,morphtarget_vertex:_v,normal_fragment_begin:bv,normal_fragment_maps:Mv,normal_pars_fragment:wv,normal_pars_vertex:Sv,normal_vertex:Ev,normalmap_pars_fragment:Tv,clearcoat_normal_fragment_begin:Av,clearcoat_normal_fragment_maps:Rv,clearcoat_pars_fragment:Cv,iridescence_pars_fragment:Iv,opaque_fragment:Pv,packing:Lv,premultiplied_alpha_fragment:Dv,project_vertex:Nv,dithering_fragment:Uv,dithering_pars_fragment:Fv,roughnessmap_fragment:Ov,roughnessmap_pars_fragment:Bv,shadowmap_pars_fragment:zv,shadowmap_pars_vertex:kv,shadowmap_vertex:Hv,shadowmask_pars_fragment:Vv,skinbase_vertex:Gv,skinning_pars_vertex:Wv,skinning_vertex:Xv,skinnormal_vertex:qv,specularmap_fragment:$v,specularmap_pars_fragment:Yv,tonemapping_fragment:Zv,tonemapping_pars_fragment:Jv,transmission_fragment:Kv,transmission_pars_fragment:jv,uv_pars_fragment:Qv,uv_pars_vertex:ty,uv_vertex:ey,worldpos_vertex:ny,background_vert:iy,background_frag:sy,backgroundCube_vert:ry,backgroundCube_frag:oy,cube_vert:ay,cube_frag:ly,depth_vert:cy,depth_frag:hy,distance_vert:uy,distance_frag:dy,equirect_vert:fy,equirect_frag:py,linedashed_vert:my,linedashed_frag:gy,meshbasic_vert:xy,meshbasic_frag:vy,meshlambert_vert:yy,meshlambert_frag:_y,meshmatcap_vert:by,meshmatcap_frag:My,meshnormal_vert:wy,meshnormal_frag:Sy,meshphong_vert:Ey,meshphong_frag:Ty,meshphysical_vert:Ay,meshphysical_frag:Ry,meshtoon_vert:Cy,meshtoon_frag:Iy,points_vert:Py,points_frag:Ly,shadow_vert:Dy,shadow_frag:Ny,sprite_vert:Uy,sprite_frag:Fy},Xt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Ln={basic:{uniforms:Tn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Tn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Tn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Tn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Tn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Tn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Tn([Xt.points,Xt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Tn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Tn([Xt.common,Xt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Tn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Tn([Xt.sprite,Xt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:Tn([Xt.common,Xt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:Tn([Xt.lights,Xt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Ln.physical={uniforms:Tn([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var Hc={r:0,b:0,g:0},Oy=new Se,qp=new me;qp.set(-1,0,0,0,1,0,0,0,1);function By(i,t,e,n,s,r){let o=new Dt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let _=y.backgroundBlurriness>0;b=t.get(b,_)}return b}function m(y){let b=!1,_=f(y);_===null?p(o,a):_&&_.isColor&&(p(_,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,b){let _=f(b);_&&(_.isCubeTexture||_.mapping===ha)?(c===void 0&&(c=new vt(new ye(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Ys(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qp),c.material.toneMapped=Te.getTransfer(_.colorSpace)!==Le,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new vt(new vn(2,2),new ze({name:"BackgroundMaterial",uniforms:Ys(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Te.getTransfer(_.colorSpace)!==Le,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,b){y.getRGB(Hc,Ou(i)),e.buffers.color.setClear(Hc.r,Hc.g,Hc.b,b,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),a=b,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:m,addToRenderList:M,dispose:x}}function zy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(L,D,U,N,V){let F=!1,z=d(L,N,U,D);r!==z&&(r=z,c(r.object)),F=f(L,N,U,V),F&&m(L,N,U,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(L,D,U,N),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,D,U,N){let V=N.wireframe===!0,F=n[D.id];F===void 0&&(F={},n[D.id]=F);let z=L.isInstancedMesh===!0?L.id:0,j=F[z];j===void 0&&(j={},F[z]=j);let q=j[U.id];q===void 0&&(q={},j[U.id]=q);let k=q[V];return k===void 0&&(k=u(l()),q[V]=k),k}function u(L){let D=[],U=[],N=[];for(let V=0;V<e;V++)D[V]=0,U[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:N,object:L,attributes:{},index:null}}function f(L,D,U,N){let V=r.attributes,F=D.attributes,z=0,j=U.getAttributes();for(let q in j)if(j[q].location>=0){let X=V[q],gt=F[q];if(gt===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(gt=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(gt=L.instanceColor)),X===void 0||X.attribute!==gt||gt&&X.data!==gt.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function m(L,D,U,N){let V={},F=D.attributes,z=0,j=U.getAttributes();for(let q in j)if(j[q].location>=0){let X=F[q];X===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(X=L.instanceColor));let gt={};gt.attribute=X,X&&X.data&&(gt.data=X.data),V[q]=gt,z++}r.attributes=V,r.attributesNum=z,r.index=N}function M(){let L=r.newAttributes;for(let D=0,U=L.length;D<U;D++)L[D]=0}function p(L){x(L,0)}function x(L,D){let U=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;U[L]=1,N[L]===0&&(i.enableVertexAttribArray(L),N[L]=1),V[L]!==D&&(i.vertexAttribDivisor(L,D),V[L]=D)}function y(){let L=r.newAttributes,D=r.enabledAttributes;for(let U=0,N=D.length;U<N;U++)D[U]!==L[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function b(L,D,U,N,V,F,z){z===!0?i.vertexAttribIPointer(L,D,U,V,F):i.vertexAttribPointer(L,D,U,N,V,F)}function _(L,D,U,N){M();let V=N.attributes,F=U.getAttributes(),z=D.defaultAttributeValues;for(let j in F){let q=F[j];if(q.location>=0){let k=V[j];if(k===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(k=L.instanceColor)),k!==void 0){let X=k.normalized,gt=k.itemSize,Pt=t.get(k);if(Pt===void 0)continue;let Ot=Pt.buffer,qt=Pt.type,ie=Pt.bytesPerElement,Q=qt===i.INT||qt===i.UNSIGNED_INT||k.gpuType===tc;if(k.isInterleavedBufferAttribute){let ht=k.data,J=ht.stride,Ut=k.offset;if(ht.isInstancedInterleavedBuffer){for(let bt=0;bt<q.locationSize;bt++)x(q.location+bt,ht.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let bt=0;bt<q.locationSize;bt++)p(q.location+bt);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let bt=0;bt<q.locationSize;bt++)b(q.location+bt,gt/q.locationSize,qt,X,J*ie,(Ut+gt/q.locationSize*bt)*ie,Q)}else{if(k.isInstancedBufferAttribute){for(let ht=0;ht<q.locationSize;ht++)x(q.location+ht,k.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ht=0;ht<q.locationSize;ht++)p(q.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let ht=0;ht<q.locationSize;ht++)b(q.location+ht,gt/q.locationSize,qt,X,gt*ie,gt/q.locationSize*ht*ie,Q)}}else if(z!==void 0){let X=z[j];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(q.location,X);break;case 3:i.vertexAttrib3fv(q.location,X);break;case 4:i.vertexAttrib4fv(q.location,X);break;default:i.vertexAttrib1fv(q.location,X)}}}}y()}function w(){A();for(let L in n){let D=n[L];for(let U in D){let N=D[U];for(let V in N){let F=N[V];for(let z in F)h(F[z].object),delete F[z];delete N[V]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let U in D){let N=D[U];for(let V in N){let F=N[V];for(let z in F)h(F[z].object),delete F[z];delete N[V]}}delete n[L.id]}function g(L){for(let D in n){let U=n[D];for(let N in U){let V=U[N];if(V[L.id]===void 0)continue;let F=V[L.id];for(let z in F)h(F[z].object),delete F[z];delete V[L.id]}}}function v(L){for(let D in n){let U=n[D],N=L.isInstancedMesh===!0?L.id:0,V=U[N];if(V!==void 0){for(let F in V){let z=V[F];for(let j in z)h(z[j].object),delete z[j];delete V[F]}delete U[N],Object.keys(U).length===0&&delete n[D]}}}function A(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:p,disableUnusedAttributes:y}}function ky(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Hy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ii&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let v=g===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Nn&&g!==ni&&!v&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,maxSamples:w,samples:S}}function Vy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new kn,a=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,M=d.clipIntersection,p=d.clipShadows,x=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,b=y*4,_=x.clippingState||null;l.value=_,_=h(m,u,b,f);for(let w=0;w!==b;++w)_[w]=e[w];x.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let M=d!==null?d.length:0,p=null;if(M!==0){if(p=l.value,m!==!0||p===null){let x=f+M*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<x)&&(p=new Float32Array(x));for(let b=0,_=f;b!==M;++b,_+=4)o.copy(d[b]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var Jr=4,Gy=6,Wy=20,Xy=256,va=new ms,Sp=new Dt,Hu=null,Vu=0,Gu=0,Wu=!1,qy=new I,Zs=new I,Gc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=qy}=r;Hu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Hu,Vu,Gu),this._renderer.xr.enabled=Wu,t.scissorTest=!1,Zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:cn,format:ii,colorSpace:Ro,depthBuffer:!1},s=Ep(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ep(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=$y(r)),this._blurMaterial=Zy(r,t,e),this._ggxMaterial=Yy(r,t,e)}return s}_compileMaterial(t){let e=new vt(new ve,t);this._renderer.compile(e,va)}_sceneToCubeUV(t,e,n,s,r){let l=new sn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Sp),d.toneMapping=di,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new vt(new ye,new Pe({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,p=M.material,x=!1,y=t.background;y?y.isColor&&(p.color.copy(y),t.background=null,x=!0):(p.color.copy(Sp),x=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let w=this._cubeSize;Zr(s,_*w,b>2?w:0,w,w),d.setRenderTarget(s),x&&d.render(M,l),d.render(t,l)}d.toneMapping=f,d.autoClear=u,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===vs||t.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ap()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Zr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,va)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:m}=this,M=this._sizeLods[n],p=3*M*(n>m-Jr?n-m+Jr:0),x=4*(this._cubeSize-M);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=m-e,Zr(r,p,x,3*M,2*M),s.setRenderTarget(r),s.render(a,va),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,Zr(t,p,x,3*M,2*M),s.setRenderTarget(t),s.render(a,va)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,o),this._blurPass(r,t,n,n,o)}_blurPass(t,e,n,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-Jr?s-this._lodMax+Jr:0),u=4*(this._cubeSize-h);Zr(e,d,u,3*h,2*h),o.setRenderTarget(e),o.render(l,va)}};function $y(i){let t=[],e=[],n=i,s=i-Jr+1+Gy;for(let r=0;r<s;r++){let o=Math.pow(2,n);t.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,m=new Float32Array(f*u*d),M=new Float32Array(f*u*d);for(let x=0;x<d;x++){let y=x%3*2/3-1,b=x>2?0:-1,_=[y,b,0,y+2/3,b,0,y+2/3,b+1,0,y,b,0,y+2/3,b+1,0,y,b+1,0];m.set(_,f*u*x);for(let w=0;w<u;w++){let S=h[w*2]*2-1,g=h[w*2+1]*2-1;x===0?Zs.set(1,g,S):x===1?Zs.set(-S,1,-g):x===2?Zs.set(-S,g,1):x===3?Zs.set(-1,g,-S):x===4?Zs.set(-S,-1,g):Zs.set(S,g,-1),Zs.toArray(M,(x*u+w)*f)}}let p=new ve;p.setAttribute("position",new De(m,f)),p.setAttribute("outputDirection",new De(M,f)),e.push(new vt(p,null)),n>Jr&&n--}return{lodMeshes:e,sizeLods:t}}function Ep(i,t,e){let n=new Je(i,t,e);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Yy(i,t,e){return new ze({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Xy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Zy(i,t,e){return new ze({name:"SphericalGaussianBlur",defines:{SAMPLES:Wy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Tp(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ap(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Xc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Wc=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Oo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ye(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:ei});r.uniforms.tEquirect.value=e;let o=new vt(s,r),a=e.minFilter;return e.minFilter===ys&&(e.minFilter=xn),new Zl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};function Jy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Kl||f===jl)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let M=new Wc(m.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u.mapping,m=f===Kl||f===jl,M=f===vs||f===$s;if(m||M){let p=e.get(u),x=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Gc(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return m&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new Gc(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===Kl?u.mapping=vs:f===jl&&(u.mapping=$s),u}function l(u){let f=0,m=6;for(let M=0;M<m;M++)u[M]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Ky(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ns("WebGLRenderer: "+n+" extension not supported."),s}}}function jy(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],i.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,m=d.attributes.position,M=0;if(m===void 0)return;if(f!==null){let y=f.array;M=f.version;for(let b=0,_=y.length;b<_;b+=3){let w=y[b+0],S=y[b+1],g=y[b+2];u.push(w,S,S,g,g,w)}}else{let y=m.array;M=m.version;for(let b=0,_=y.length/3-1;b<_;b+=3){let w=b+0,S=b+1,g=b+2;u.push(w,S,S,g,g,w)}}let p=new(m.count>=65535?No:Do)(u,1);p.version=M;let x=r.get(d);x&&t.remove(x),r.set(d,p)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Qy(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let M=0;for(let p=0;p<f;p++)M+=u[p];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function t_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:fe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function e_(i,t,e){let n=new WeakMap,s=new Ie;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let A=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),M===!0&&(b=3);let _=a.attributes.position.count*b,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*w*4*d),g=new Lo(S,_,w,d);g.type=ni,g.needsUpdate=!0;let v=b*4;for(let R=0;R<d;R++){let L=p[R],D=x[R],U=y[R],N=_*w*4*R;for(let V=0;V<L.count;V++){let F=V*v;f===!0&&(s.fromBufferAttribute(L,V),S[N+F+0]=s.x,S[N+F+1]=s.y,S[N+F+2]=s.z,S[N+F+3]=0),m===!0&&(s.fromBufferAttribute(D,V),S[N+F+4]=s.x,S[N+F+5]=s.y,S[N+F+6]=s.z,S[N+F+7]=0),M===!0&&(s.fromBufferAttribute(U,V),S[N+F+8]=s.x,S[N+F+9]=s.y,S[N+F+10]=s.z,S[N+F+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new Et(_,w)},n.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function n_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var i_={[sa]:"LINEAR_TONE_MAPPING",[ra]:"REINHARD_TONE_MAPPING",[oa]:"CINEON_TONE_MAPPING",[qi]:"ACES_FILMIC_TONE_MAPPING",[la]:"AGX_TONE_MAPPING",[ca]:"NEUTRAL_TONE_MAPPING",[aa]:"CUSTOM_TONE_MAPPING"};function s_(i,t,e,n,s,r){let o=new Je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new ve;c.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ne([0,2,0,0,2,0],2));let h=new Gr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new vt(c,h),u=new ms(-1,1,1,-1,0,1),f=null,m=null,M=!1,p,x=null,y=[],b=!1;this.setSize=function(_,w){o.setSize(_,w),a!==null&&a.setSize(_,w),l!==null&&l.setSize(_,w);for(let S=0;S<y.length;S++){let g=y[S];g.setSize&&g.setSize(_,w)}},this.setEffects=function(_){y=_,b=y.length>0&&y[0].isRenderPass===!0;let w=o.width,S=o.height;y.length>0&&a===null&&(a=new Je(w,S,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new Je(w,S,{type:cn,depthBuffer:!1,stencilBuffer:!1}));for(let g=0;g<y.length;g++){let v=y[g];v.setSize&&v.setSize(w,S)}},this.begin=function(_,w){if(M||_.toneMapping===di&&y.length===0)return!1;if(x=w,w!==null){let S=w.width,g=w.height;(o.width!==S||o.height!==g)&&this.setSize(S,g)}return b===!1&&_.setRenderTarget(o),p=_.toneMapping,_.toneMapping=di,!0},this.hasRenderPass=function(){return b},this.end=function(_,w){_.toneMapping=p,M=!0;let S=o,g=a;for(let v=0;v<y.length;v++){let A=y[v];A.enabled!==!1&&(A.render(_,g,S,w),A.needsSwap!==!1&&(S=g,g=g===a?l:a))}if(f!==_.outputColorSpace||m!==_.toneMapping){f=_.outputColorSpace,m=_.toneMapping,h.defines={},Te.getTransfer(f)===Le&&(h.defines.SRGB_TRANSFER="");let v=i_[m];v&&(h.defines[v]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,_.setRenderTarget(x),_.render(d,u),x=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var $p=new In,$u=new cs(1,1),Yp=new Lo,Zp=new Al,Jp=new Oo,Rp=[],Cp=[],Ip=new Float32Array(16),Pp=new Float32Array(9),Lp=new Float32Array(4);function Qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rp[s];if(r===void 0&&(r=new Float32Array(s),Rp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qc(i,t){let e=Cp[t];e===void 0&&(e=new Int32Array(t),Cp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function r_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;Lp.set(n),i.uniformMatrix2fv(this.addr,!1,Lp),fn(e,n)}}function h_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;Pp.set(n),i.uniformMatrix3fv(this.addr,!1,Pp),fn(e,n)}}function u_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;Ip.set(n),i.uniformMatrix4fv(this.addr,!1,Ip),fn(e,n)}}function d_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function g_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($u.compareFunction=e.isReversedDepthBuffer()?zc:Bc,r=$u):r=$p,e.setTexture2D(t||r,s)}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zp,s)}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Jp,s)}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yp,s)}function S_(i){switch(i){case 5126:return r_;case 35664:return o_;case 35665:return a_;case 35666:return l_;case 35674:return c_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return d_;case 35667:case 35671:return f_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return v_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return w_}}function E_(i,t){i.uniform1fv(this.addr,t)}function T_(i,t){let e=Qr(t,this.size,2);i.uniform2fv(this.addr,e)}function A_(i,t){let e=Qr(t,this.size,3);i.uniform3fv(this.addr,e)}function R_(i,t){let e=Qr(t,this.size,4);i.uniform4fv(this.addr,e)}function C_(i,t){let e=Qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function I_(i,t){let e=Qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function P_(i,t){let e=Qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function L_(i,t){i.uniform1iv(this.addr,t)}function D_(i,t){i.uniform2iv(this.addr,t)}function N_(i,t){i.uniform3iv(this.addr,t)}function U_(i,t){i.uniform4iv(this.addr,t)}function F_(i,t){i.uniform1uiv(this.addr,t)}function O_(i,t){i.uniform2uiv(this.addr,t)}function B_(i,t){i.uniform3uiv(this.addr,t)}function z_(i,t){i.uniform4uiv(this.addr,t)}function k_(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=$u:o=$p;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function H_(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zp,r[o])}function V_(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Jp,r[o])}function G_(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Yp,r[o])}function W_(i){switch(i){case 5126:return E_;case 35664:return T_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return I_;case 35676:return P_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return B_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return G_}}var Yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=S_(e.type)}},Zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W_(e.type)}},Ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Xu=/(\w+)(\])?(\[|\.)?/g;function Dp(i,t){i.seq.push(t),i.map[t.id]=t}function X_(i,t,e){let n=i.name,s=n.length;for(Xu.lastIndex=0;;){let r=Xu.exec(n),o=Xu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dp(e,c===void 0?new Yu(a,i,t):new Zu(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Ju(a),Dp(e,d)),e=d}}}var Kr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);X_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Np(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var q_=37297,$_=0;function Y_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Up=new me;function Z_(i){Te._getMatrix(Up,Te.workingColorSpace,i);let t=`mat3( ${Up.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case Co:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Y_(i.getShaderSource(t),a)}else return r}function J_(i,t){let e=Z_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var K_={[sa]:"Linear",[ra]:"Reinhard",[oa]:"Cineon",[qi]:"ACESFilmic",[la]:"AgX",[ca]:"Neutral",[aa]:"Custom"};function j_(i,t){let e=K_[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vc=new I;function Q_(){Te.getLuminanceCoefficients(Vc);let i=Vc.x.toFixed(4),t=Vc.y.toFixed(4),e=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function eb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function _a(i){return i!==""}function Op(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ib=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ku(i){return i.replace(ib,rb)}var sb=new Map;function rb(i,t){let e=we[t];if(e===void 0){let n=sb.get(t);if(n!==void 0)e=we[n],ce('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Ku(e)}var ob=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zp(i){return i.replace(ob,ab)}function ab(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var lb={[Xi]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function cb(i){return lb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hb={[vs]:"ENVMAP_TYPE_CUBE",[$s]:"ENVMAP_TYPE_CUBE",[ha]:"ENVMAP_TYPE_CUBE_UV"};function ub(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":hb[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var db={[$s]:"ENVMAP_MODE_REFRACTION"};function fb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":db[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pb={[Eu]:"ENVMAP_BLENDING_MULTIPLY",[ep]:"ENVMAP_BLENDING_MIX",[np]:"ENVMAP_BLENDING_ADD"};function mb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pb[i.combine]||"ENVMAP_BLENDING_NONE"}function gb(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xb(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=cb(e),c=ub(e),h=fb(e),d=mb(e),u=gb(e),f=tb(e),m=eb(r),M=s.createProgram(),p,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_a).join(`
`),p.length>0&&(p+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_a).join(`
`),x.length>0&&(x+=`
`)):(p=[kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),x=[kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?we.tonemapping_pars_fragment:"",e.toneMapping!==di?j_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,J_("linearToOutputTexel",e.outputColorSpace),Q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),o=Ku(o),o=Op(o,e),o=Bp(o,e),a=Ku(a),a=Op(a,e),a=Bp(a,e),o=zp(o),a=zp(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,x=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=y+p+o,_=y+x+a,w=Np(s,s.VERTEX_SHADER,b),S=Np(s,s.FRAGMENT_SHADER,_);s.attachShader(M,w),s.attachShader(M,S),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function g(L){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(M)||"",U=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(S)||"",V=D.trim(),F=U.trim(),z=N.trim(),j=!0,q=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,w,S);else{let k=Fp(s,w,"vertex"),X=Fp(s,S,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+V+`
`+k+`
`+X)}else V!==""?ce("WebGLProgram: Program Info Log:",V):(F===""||z==="")&&(q=!1);q&&(L.diagnostics={runnable:j,programLog:V,vertexShader:{log:F,prefix:p},fragmentShader:{log:z,prefix:x}})}s.deleteShader(w),s.deleteShader(S),v=new Kr(s,M),A=nb(s,M)}let v;this.getUniforms=function(){return v===void 0&&g(this),v};let A;this.getAttributes=function(){return A===void 0&&g(this),A};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(M,q_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$_++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=w,this.fragmentShader=S,this}var vb=0,ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qu(t),e.set(t,n)),n}},Qu=class{constructor(t){this.id=vb++,this.code=t,this.usedTimes=0}};function yb(i){return i===bs||i===ga||i===xa}function _b(i,t,e,n,s,r){let o=new Ur,a=new ju,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function M(v,A,R,L,D,U){let N=L.fog,V=D.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,j=t.get(v.envMap||F,z),q=j&&j.mapping===ha?j.image.height:null,k=f[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&ce("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let X=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,gt=X!==void 0?X.length:0,Pt=0;V.morphAttributes.position!==void 0&&(Pt=1),V.morphAttributes.normal!==void 0&&(Pt=2),V.morphAttributes.color!==void 0&&(Pt=3);let Ot,qt,ie,Q;if(k){let tt=Ln[k];Ot=tt.vertexShader,qt=tt.fragmentShader}else{Ot=v.vertexShader,qt=v.fragmentShader;let tt=a.getVertexShaderStage(v),Ct=a.getFragmentShaderStage(v);a.update(v,tt,Ct),ie=tt.id,Q=Ct.id}let ht=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),Ut=D.isInstancedMesh===!0,bt=D.isBatchedMesh===!0,Y=!!v.map,$t=!!v.matcap,lt=!!j,ut=!!v.aoMap,xt=!!v.lightMap,Tt=!!v.bumpMap&&v.wireframe===!1,Nt=!!v.normalMap,Yt=!!v.displacementMap,kt=!!v.emissiveMap,Jt=!!v.metalnessMap,Qt=!!v.roughnessMap,O=v.anisotropy>0,_e=v.clearcoat>0,le=v.dispersion>0,P=v.retroreflectivity>0,T=v.iridescence>0,W=v.sheen>0,Z=v.transmission>0,st=O&&!!v.anisotropyMap,yt=_e&&!!v.clearcoatMap,_t=_e&&!!v.clearcoatNormalMap,rt=_e&&!!v.clearcoatRoughnessMap,ft=T&&!!v.iridescenceMap,nt=T&&!!v.iridescenceThicknessMap,Mt=W&&!!v.sheenColorMap,mt=W&&!!v.sheenRoughnessMap,dt=!!v.specularMap,St=!!v.specularColorMap,Ht=!!v.specularIntensityMap,se=Z&&!!v.transmissionMap,H=Z&&!!v.thicknessMap,Ft=!!v.gradientMap,ct=!!v.alphaMap,Rt=v.alphaTest>0,Bt=!!v.alphaHash,wt=!!v.extensions,te=di;v.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(te=i.toneMapping);let Kt={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:Ot,fragmentShader:qt,defines:v.defines,customVertexShaderID:ie,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:bt,batchingColor:bt&&D._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&D.instanceColor!==null,instancingMorph:Ut&&D.morphTexture!==null,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Y,matcap:$t,envMap:lt,envMapMode:lt&&j.mapping,envMapCubeUVHeight:q,aoMap:ut,lightMap:xt,bumpMap:Tt,normalMap:Nt,displacementMap:Yt,emissiveMap:kt,normalMapObjectSpace:Nt&&v.normalMapType===rp,normalMapTangentSpace:Nt&&v.normalMapType===Oc,packedNormalMap:Nt&&v.normalMapType===Oc&&yb(v.normalMap.format),metalnessMap:Jt,roughnessMap:Qt,anisotropy:O,anisotropyMap:st,clearcoat:_e,clearcoatMap:yt,clearcoatNormalMap:_t,clearcoatRoughnessMap:rt,dispersion:le,retroreflection:P,iridescence:T,iridescenceMap:ft,iridescenceThicknessMap:nt,sheen:W,sheenColorMap:Mt,sheenRoughnessMap:mt,specularMap:dt,specularColorMap:St,specularIntensityMap:Ht,transmission:Z,transmissionMap:se,thicknessMap:H,gradientMap:Ft,opaque:v.transparent===!1&&v.blending===qr&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:Rt,alphaHash:Bt,combine:v.combine,mapUv:Y&&m(v.map.channel),aoMapUv:ut&&m(v.aoMap.channel),lightMapUv:xt&&m(v.lightMap.channel),bumpMapUv:Tt&&m(v.bumpMap.channel),normalMapUv:Nt&&m(v.normalMap.channel),displacementMapUv:Yt&&m(v.displacementMap.channel),emissiveMapUv:kt&&m(v.emissiveMap.channel),metalnessMapUv:Jt&&m(v.metalnessMap.channel),roughnessMapUv:Qt&&m(v.roughnessMap.channel),anisotropyMapUv:st&&m(v.anisotropyMap.channel),clearcoatMapUv:yt&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:_t&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:mt&&m(v.sheenRoughnessMap.channel),specularMapUv:dt&&m(v.specularMap.channel),specularColorMapUv:St&&m(v.specularColorMap.channel),specularIntensityMapUv:Ht&&m(v.specularIntensityMap.channel),transmissionMapUv:se&&m(v.transmissionMap.channel),thicknessMapUv:H&&m(v.thicknessMap.channel),alphaMapUv:ct&&m(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Nt||O),vertexNormals:!!V.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(Y||ct),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||V.attributes.normal===void 0&&Nt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Pt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Y&&v.map.isVideoTexture===!0&&Te.getTransfer(v.map.colorSpace)===Le,decodeVideoTextureEmissive:kt&&v.emissiveMap.isVideoTexture===!0&&Te.getTransfer(v.emissiveMap.colorSpace)===Le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===En,flipSided:v.side===Pn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:wt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&v.extensions.multiDraw===!0||bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function p(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)A.push(R),A.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(x(A,v),y(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function x(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapCubeUVHeight),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.morphAttributeCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function y(v,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function b(v){let A=f[v.type],R;if(A){let L=Ln[A];R=si.clone(L.uniforms)}else R=v.uniforms;return R}function _(v,A){let R=h.get(A);return R!==void 0?++R.usedTimes:(R=new xb(i,A,v,s),c.push(R),h.set(A,R)),R}function w(v){if(--v.usedTimes===0){let A=c.indexOf(v);c[A]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function g(){a.dispose()}return{getParameters:M,getProgramCacheKey:p,getUniforms:b,acquireProgram:_,releaseProgram:w,releaseShaderCache:S,programs:c,dispose:g}}function bb(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,M,p,x){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:p,group:x},i[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=m,y.materialVariant=o(u),y.groupOrder=M,y.renderOrder=u.renderOrder,y.z=p,y.group=x),t++,y}function l(u,f,m,M,p,x,y){y.reversedDepth===!0&&(p=-p);let b=a(u,f,m,M,p,x);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(u,f,m,M,p,x){let y=a(u,f,m,M,p,x);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||Mb),n.length>1&&n.sort(f||Hp),s.length>1&&s.sort(f||Hp)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function wb(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Vp,i.set(n,[o])):s>=r.length?(o=new Vp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Dt};break;case"SpotLight":e={position:new I,direction:new I,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Eb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Tb=0;function Ab(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rb(i){let t=new Sb,e=Eb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new Se,o=new Se;function a(c){let h=0,d=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,m=0,M=0,p=0,x=0,y=0,b=0,_=0,w=0,S=0,g=0,v=0,A=0,R=0;c.sort(Ab);for(let D=0,U=c.length;D<U;D++){let N=c[D],V=N.color,F=N.intensity,z=N.distance,j=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===bs?j=N.shadow.map.texture:j=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=V.r*F,d+=V.g*F,u+=V.b*F;else if(N.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(N.sh.coefficients[q],F);R++}else if(N.isSunLight){let q=t.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let k=N.shadow,X=e.get(N);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[m]=X,n.sunShadowMap[m]=j;let gt=k.getViewportCount();for(let Pt=0;Pt<gt;Pt++)n.sunShadowMatrix[M+Pt]=k.getMatrix(Pt),n.sunShadowCascade[M+Pt]=k._cascadeData[Pt];M+=gt,m++}n.sun[f]=q,f++}else if(N.isDirectionalLight){let q=t.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let k=N.shadow,X=e.get(N);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=N.shadow.matrix,w++}n.directional[p]=q,p++}else if(N.isSpotLight){let q=t.get(N);q.position.setFromMatrixPosition(N.matrixWorld),q.color.copy(V).multiplyScalar(F),q.distance=z,q.coneCos=Math.cos(N.angle),q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),q.decay=N.decay,n.spot[y]=q;let k=N.shadow;if(N.map&&(n.spotLightMap[v]=N.map,v++,k.updateMatrices(N),N.castShadow&&A++),n.spotLightMatrix[y]=k.matrix,N.castShadow){let X=e.get(N);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=j,g++}y++}else if(N.isRectAreaLight){let q=t.get(N);q.color.copy(V).multiplyScalar(F),q.halfWidth.set(N.width*.5,0,0),q.halfHeight.set(0,N.height*.5,0),n.rectArea[b]=q,b++}else if(N.isPointLight){let q=t.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),q.distance=N.distance,q.decay=N.decay,N.castShadow){let k=N.shadow,X=e.get(N);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,X.shadowCameraNear=k.camera.near,X.shadowCameraFar=k.camera.far,n.pointShadow[x]=X,n.pointShadowMap[x]=j,n.pointShadowMatrix[x]=N.shadow.matrix,S++}n.point[x]=q,x++}else if(N.isHemisphereLight){let q=t.get(N);q.skyColor.copy(N.color).multiplyScalar(F),q.groundColor.copy(N.groundColor).multiplyScalar(F),n.hemi[_]=q,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==x||L.spotLength!==y||L.rectAreaLength!==b||L.hemiLength!==_||L.numSunShadows!==m||L.numDirectionalShadows!==w||L.numPointShadows!==S||L.numSpotShadows!==g||L.numSpotMaps!==v||L.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=b,n.point.length=x,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+v-A,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.sunLength=f,L.directionalLength=p,L.pointLength=x,L.spotLength=y,L.rectAreaLength=b,L.hemiLength=_,L.numSunShadows=m,L.numDirectionalShadows=w,L.numPointShadows=S,L.numSpotShadows=g,L.numSpotMaps=v,L.numLightProbes=R,n.version=Tb++)}function l(c,h){let d=0,u=0,f=0,m=0,M=0,p=0,x=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let _=c[y];if(_.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(x),d++}else if(_.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),u++}else if(_.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),m++}else if(_.isRectAreaLight){let w=n.rectArea[M];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),M++}else if(_.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),f++}else if(_.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(x),p++}}}return{setup:a,setupView:l,state:n}}function Gp(i){let t=new Rb(i),e=[],n=[],s=[];function r(u){d.camera=u,e.length=0,n.length=0,s.length=0}function o(u){e.push(u)}function a(u){n.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function Cb(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gp(i),t.set(s,[a])):r>=o.length?(a=new Gp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ib=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pb=`uniform sampler2D shadow_pass;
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
}`,Lb=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Db=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Wp=new Se,ya=new I,qu=new I;function Nb(i,t,e){let n=new Br,s=new Et,r=new Et,o=new Ie,a=new Ol,l=new Bl,c={},h=e.maxTextureSize,d={[Ei]:Pn,[Pn]:Ei,[En]:En},u=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Ib,fragmentShader:Pb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new vt(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xi;let x=this.type;this.render=function(S,g,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Ff&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xi);let A=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ei),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=x!==this.type;U&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(V=>V.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,V=S.length;N<V;N++){let F=S[N],z=F.shadow;if(z===void 0){ce("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let j=z.getFrameExtents();s.multiply(j),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,z.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Xr){if(F.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Je(s.x,s.y,{format:bs,type:cn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new cs(s.x,s.y,ni),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=bi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=gn,z.map.depthTexture.magFilter=gn}else F.isPointLight?(z.map=new Wc(s.x),z.map.depthTexture=new Il(s.x,fi)):(z.map=new Je(s.x,s.y),z.map.depthTexture=new cs(s.x,s.y,fi)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=bi,this.type===Xi?(z.map.depthTexture.compareFunction=q?zc:Bc,z.map.depthTexture.minFilter=xn,z.map.depthTexture.magFilter=xn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=gn,z.map.depthTexture.magFilter=gn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let k=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();F.isPointLight!==!0&&z.updateMatrices(F,v);for(let X=0;X<k;X++){let gt=z.getCamera(X);if(F.isPointLight){let Pt=z.camera,Ot=z.matrix,qt=F.distance||Pt.far;qt!==Pt.far&&(Pt.far=qt,Pt.updateProjectionMatrix()),ya.setFromMatrixPosition(F.matrixWorld),Pt.position.copy(ya),qu.copy(Pt.position),qu.add(Lb[X]),Pt.up.copy(Db[X]),Pt.lookAt(qu),Pt.updateMatrixWorld(),Ot.makeTranslation(-ya.x,-ya.y,-ya.z),Wp.multiplyMatrices(Pt.projectionMatrix,Pt.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Wp,Pt.coordinateSystem,Pt.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,X),i.clear();else{X===0&&(i.setRenderTarget(z.map),i.clear());let Pt=z.getViewport(X);o.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),D.viewport(o)}n=z.getFrustum(X),_(g,v,gt,F,this.type)}z.isPointLightShadow!==!0&&this.type===Xr&&y(z,v),z.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(A,R,L)};function y(S,g){let v=t.update(M);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Je(s.x,s.y,{format:bs,type:cn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,v,u,M,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,v,f,M,null)}function b(S,g,v,A){let R=null,L=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)R=L;else if(R=v.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=R.uuid,U=g.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let V=N[U];V===void 0&&(V=R.clone(),N[U]=V,g.addEventListener("dispose",w)),R=V}if(R.visible=g.visible,R.wireframe=g.wireframe,A===Xr?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:d[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=i.properties.get(R);D.light=v}return R}function _(S,g,v,A,R){if(S.visible===!1)return;if(S.layers.test(g.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Xr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let U=t.update(S),N=S.material;if(Array.isArray(N)){let V=U.groups;for(let F=0,z=V.length;F<z;F++){let j=V[F],q=N[j.materialIndex];if(q&&q.visible){let k=b(S,q,A,R);S.onBeforeShadow(i,S,g,v,U,k,j),i.renderBufferDirect(v,null,U,k,S,j),S.onAfterShadow(i,S,g,v,U,k,j)}}}else if(N.visible){let V=b(S,N,A,R);S.onBeforeShadow(i,S,g,v,U,V,null),i.renderBufferDirect(v,null,U,V,S,null),S.onAfterShadow(i,S,g,v,U,V,null)}}let D=S.children;for(let U=0,N=D.length;U<N;U++)_(D[U],g,v,A,R)}function w(S){S.target.removeEventListener("dispose",w);for(let v in c){let A=c[v],R=S.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function Ub(i,t){function e(){let H=!1,Ft=new Ie,ct=null,Rt=new Ie(0,0,0,0);return{setMask:function(Bt){ct!==Bt&&!H&&(i.colorMask(Bt,Bt,Bt,Bt),ct=Bt)},setLocked:function(Bt){H=Bt},setClear:function(Bt,wt,te,Kt,tt){tt===!0&&(Bt*=Kt,wt*=Kt,te*=Kt),Ft.set(Bt,wt,te,Kt),Rt.equals(Ft)===!1&&(i.clearColor(Bt,wt,te,Kt),Rt.copy(Ft))},reset:function(){H=!1,ct=null,Rt.set(-1,0,0,0)}}}function n(){let H=!1,Ft=!1,ct=null,Rt=null,Bt=null;return{setReversed:function(wt){if(Ft!==wt){let te=t.get("EXT_clip_control");wt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Ft=wt;let Kt=Bt;Bt=null,this.setClear(Kt)}},getReversed:function(){return Ft},setTest:function(wt){wt?ht(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(wt){ct!==wt&&!H&&(i.depthMask(wt),ct=wt)},setFunc:function(wt){if(Ft&&(wt=gp[wt]),Rt!==wt){switch(wt){case gl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case Ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=wt}},setLocked:function(wt){H=wt},setClear:function(wt){Bt!==wt&&(Bt=wt,Ft&&(wt=1-wt),i.clearDepth(wt))},reset:function(){H=!1,ct=null,Rt=null,Bt=null,Ft=!1}}}function s(){let H=!1,Ft=null,ct=null,Rt=null,Bt=null,wt=null,te=null,Kt=null,tt=null;return{setTest:function(Ct){H||(Ct?ht(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(Ct){Ft!==Ct&&!H&&(i.stencilMask(Ct),Ft=Ct)},setFunc:function(Ct,zt,Vt){(ct!==Ct||Rt!==zt||Bt!==Vt)&&(i.stencilFunc(Ct,zt,Vt),ct=Ct,Rt=zt,Bt=Vt)},setOp:function(Ct,zt,Vt){(wt!==Ct||te!==zt||Kt!==Vt)&&(i.stencilOp(Ct,zt,Vt),wt=Ct,te=zt,Kt=Vt)},setLocked:function(Ct){H=Ct},setClear:function(Ct){tt!==Ct&&(i.clearStencil(Ct),tt=Ct)},reset:function(){H=!1,Ft=null,ct=null,Rt=null,Bt=null,wt=null,te=null,Kt=null,tt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],M=null,p=!1,x=null,y=null,b=null,_=null,w=null,S=null,g=null,v=new Dt(0,0,0),A=0,R=!1,L=null,D=null,U=null,N=null,V=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=j>=2);let k=null,X={},gt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Ot=new Ie().fromArray(gt),qt=new Ie().fromArray(Pt);function ie(H,Ft,ct,Rt){let Bt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(H,wt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<ct;te++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Ft,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(Ft+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return wt}let Q={};Q[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(Pr),Tt(!1),Nt(_u),ht(i.CULL_FACE),ut(ei);function ht(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function J(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Ut(H,Ft){return u[H]!==Ft?(i.bindFramebuffer(H,Ft),u[H]=Ft,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ft),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ft),!0):!1}function bt(H,Ft){let ct=m,Rt=!1;if(H){ct=f.get(Ft),ct===void 0&&(ct=[],f.set(Ft,ct));let Bt=H.textures;if(ct.length!==Bt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,te=Bt.length;wt<te;wt++)ct[wt]=i.COLOR_ATTACHMENT0+wt;ct.length=Bt.length,Rt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(ct)}function Y(H){return M!==H?(i.useProgram(H),M=H,!0):!1}let $t={[qs]:i.FUNC_ADD,[Bf]:i.FUNC_SUBTRACT,[zf]:i.FUNC_REVERSE_SUBTRACT};$t[kf]=i.MIN,$t[Hf]=i.MAX;let lt={[Vf]:i.ZERO,[Gf]:i.ONE,[Wf]:i.SRC_COLOR,[wu]:i.SRC_ALPHA,[Jf]:i.SRC_ALPHA_SATURATE,[Yf]:i.DST_COLOR,[qf]:i.DST_ALPHA,[Xf]:i.ONE_MINUS_SRC_COLOR,[Su]:i.ONE_MINUS_SRC_ALPHA,[Zf]:i.ONE_MINUS_DST_COLOR,[$f]:i.ONE_MINUS_DST_ALPHA,[Kf]:i.CONSTANT_COLOR,[jf]:i.ONE_MINUS_CONSTANT_COLOR,[Qf]:i.CONSTANT_ALPHA,[tp]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(H,Ft,ct,Rt,Bt,wt,te,Kt,tt,Ct){if(H===ei){p===!0&&(J(i.BLEND),p=!1);return}if(p===!1&&(ht(i.BLEND),p=!0),H!==Of){if(H!==x||Ct!==R){if((y!==qs||w!==qs)&&(i.blendEquation(i.FUNC_ADD),y=qs,w=qs),Ct)switch(H){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xn:i.blendFunc(i.ONE,i.ONE);break;case bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",H);break}else switch(H){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bu:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",H);break}b=null,_=null,S=null,g=null,v.set(0,0,0),A=0,x=H,R=Ct}return}Bt=Bt||Ft,wt=wt||ct,te=te||Rt,(Ft!==y||Bt!==w)&&(i.blendEquationSeparate($t[Ft],$t[Bt]),y=Ft,w=Bt),(ct!==b||Rt!==_||wt!==S||te!==g)&&(i.blendFuncSeparate(lt[ct],lt[Rt],lt[wt],lt[te]),b=ct,_=Rt,S=wt,g=te),(Kt.equals(v)===!1||tt!==A)&&(i.blendColor(Kt.r,Kt.g,Kt.b,tt),v.copy(Kt),A=tt),x=H,R=!1}function xt(H,Ft){H.side===En?J(i.CULL_FACE):ht(i.CULL_FACE);let ct=H.side===Pn;Ft&&(ct=!ct),Tt(ct),H.blending===qr&&H.transparent===!1?ut(ei):ut(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Rt=H.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),kt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(H){L!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),L=H)}function Nt(H){H!==Nf?(ht(i.CULL_FACE),H!==D&&(H===_u?i.cullFace(i.BACK):H===Uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),D=H}function Yt(H){H!==U&&(z&&i.lineWidth(H),U=H)}function kt(H,Ft,ct){H?(ht(i.POLYGON_OFFSET_FILL),(N!==Ft||V!==ct)&&(N=Ft,V=ct,o.getReversed()&&(Ft=-Ft),i.polygonOffset(Ft,ct))):J(i.POLYGON_OFFSET_FILL)}function Jt(H){H?ht(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Qt(H){H===void 0&&(H=i.TEXTURE0+F-1),k!==H&&(i.activeTexture(H),k=H)}function O(H,Ft,ct){ct===void 0&&(k===null?ct=i.TEXTURE0+F-1:ct=k);let Rt=X[ct];Rt===void 0&&(Rt={type:void 0,texture:void 0},X[ct]=Rt),(Rt.type!==H||Rt.texture!==Ft)&&(k!==ct&&(i.activeTexture(ct),k=ct),i.bindTexture(H,Ft||Q[H]),Rt.type=H,Rt.texture=Ft)}function _e(){let H=X[k];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(H){fe("WebGLState:",H)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(H){fe("WebGLState:",H)}}function T(){try{i.texSubImage2D(...arguments)}catch(H){fe("WebGLState:",H)}}function W(){try{i.texSubImage3D(...arguments)}catch(H){fe("WebGLState:",H)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(H){fe("WebGLState:",H)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(H){fe("WebGLState:",H)}}function yt(){try{i.texStorage2D(...arguments)}catch(H){fe("WebGLState:",H)}}function _t(){try{i.texStorage3D(...arguments)}catch(H){fe("WebGLState:",H)}}function rt(){try{i.texImage2D(...arguments)}catch(H){fe("WebGLState:",H)}}function ft(){try{i.texImage3D(...arguments)}catch(H){fe("WebGLState:",H)}}function nt(H){return d[H]!==void 0?d[H]:i.getParameter(H)}function Mt(H,Ft){d[H]!==Ft&&(i.pixelStorei(H,Ft),d[H]=Ft)}function mt(H){Ot.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Ot.copy(H))}function dt(H){qt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),qt.copy(H))}function St(H,Ft){let ct=c.get(Ft);ct===void 0&&(ct=new WeakMap,c.set(Ft,ct));let Rt=ct.get(H);Rt===void 0&&(Rt=i.getUniformBlockIndex(Ft,H.name),ct.set(H,Rt))}function Ht(H,Ft){let Rt=c.get(Ft).get(H);l.get(Ft)!==Rt&&(i.uniformBlockBinding(Ft,Rt,H.__bindingPointIndex),l.set(Ft,Rt))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},k=null,X={},u={},f=new WeakMap,m=[],M=null,p=!1,x=null,y=null,b=null,_=null,w=null,S=null,g=null,v=new Dt(0,0,0),A=0,R=!1,L=null,D=null,U=null,N=null,V=null,Ot.set(0,0,i.canvas.width,i.canvas.height),qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:J,bindFramebuffer:Ut,drawBuffers:bt,useProgram:Y,setBlending:ut,setMaterial:xt,setFlipSided:Tt,setCullFace:Nt,setLineWidth:Yt,setPolygonOffset:kt,setScissorTest:Jt,activeTexture:Qt,bindTexture:O,unbindTexture:_e,compressedTexImage2D:le,compressedTexImage3D:P,texImage2D:rt,texImage3D:ft,pixelStorei:Mt,getParameter:nt,updateUBOMapping:St,uniformBlockBinding:Ht,texStorage2D:yt,texStorage3D:_t,texSubImage2D:T,texSubImage3D:W,compressedTexSubImage2D:Z,compressedTexSubImage3D:st,scissor:mt,viewport:dt,reset:se}}function Fb(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,d=new Set,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(P,T){return m?new OffscreenCanvas(P,T):Io("canvas")}function p(P,T,W){let Z=1,st=le(P);if((st.width>W||st.height>W)&&(Z=W/Math.max(st.width,st.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let yt=Math.floor(Z*st.width),_t=Math.floor(Z*st.height);u===void 0&&(u=M(yt,_t));let rt=T?M(yt,_t):u;return rt.width=yt,rt.height=_t,rt.getContext("2d").drawImage(P,0,0,yt,_t),ce("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+yt+"x"+_t+")."),rt}else return"data"in P&&ce("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function x(P){return P.generateMipmaps}function y(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,T,W,Z,st,yt=!1){if(P!==null){if(i[P]!==void 0)return i[P];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _t;Z&&(_t=t.get("EXT_texture_norm16"),_t||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=T;if(T===i.RED&&(W===i.FLOAT&&(rt=i.R32F),W===i.HALF_FLOAT&&(rt=i.R16F),W===i.UNSIGNED_BYTE&&(rt=i.R8),W===i.UNSIGNED_SHORT&&_t&&(rt=_t.R16_EXT),W===i.SHORT&&_t&&(rt=_t.R16_SNORM_EXT)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(rt=i.R8UI),W===i.UNSIGNED_SHORT&&(rt=i.R16UI),W===i.UNSIGNED_INT&&(rt=i.R32UI),W===i.BYTE&&(rt=i.R8I),W===i.SHORT&&(rt=i.R16I),W===i.INT&&(rt=i.R32I)),T===i.RG&&(W===i.FLOAT&&(rt=i.RG32F),W===i.HALF_FLOAT&&(rt=i.RG16F),W===i.UNSIGNED_BYTE&&(rt=i.RG8),W===i.UNSIGNED_SHORT&&_t&&(rt=_t.RG16_EXT),W===i.SHORT&&_t&&(rt=_t.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(rt=i.RG8UI),W===i.UNSIGNED_SHORT&&(rt=i.RG16UI),W===i.UNSIGNED_INT&&(rt=i.RG32UI),W===i.BYTE&&(rt=i.RG8I),W===i.SHORT&&(rt=i.RG16I),W===i.INT&&(rt=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),W===i.UNSIGNED_INT&&(rt=i.RGB32UI),W===i.BYTE&&(rt=i.RGB8I),W===i.SHORT&&(rt=i.RGB16I),W===i.INT&&(rt=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),W===i.UNSIGNED_INT&&(rt=i.RGBA32UI),W===i.BYTE&&(rt=i.RGBA8I),W===i.SHORT&&(rt=i.RGBA16I),W===i.INT&&(rt=i.RGBA32I)),T===i.RGB&&(W===i.UNSIGNED_SHORT&&_t&&(rt=_t.RGB16_EXT),W===i.SHORT&&_t&&(rt=_t.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),T===i.RGBA){let ft=yt?Co:Te.getTransfer(st);W===i.FLOAT&&(rt=i.RGBA32F),W===i.HALF_FLOAT&&(rt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(rt=ft===Le?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&_t&&(rt=_t.RGBA16_EXT),W===i.SHORT&&_t&&(rt=_t.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function w(P,T){let W;return P?T===null||T===fi||T===Yr?W=i.DEPTH24_STENCIL8:T===ni?W=i.DEPTH32F_STENCIL8:T===$r&&(W=i.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fi||T===Yr?W=i.DEPTH_COMPONENT24:T===ni?W=i.DEPTH_COMPONENT32F:T===$r&&(W=i.DEPTH_COMPONENT16),W}function S(P,T){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==gn&&P.minFilter!==xn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function g(P){let T=P.target;T.removeEventListener("dispose",g),A(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function v(P){let T=P.target;T.removeEventListener("dispose",v),L(T)}function A(P){let T=n.get(P);if(T.__webglInit===void 0)return;let W=P.source,Z=f.get(W);if(Z){let st=Z[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&R(P),Object.keys(Z).length===0&&f.delete(W)}n.remove(P)}function R(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let W=P.source,Z=f.get(W);delete Z[T.__cacheKey],o.memory.textures--}function L(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let st=0;st<T.__webglFramebuffer[Z].length;st++)i.deleteFramebuffer(T.__webglFramebuffer[Z][st]);else i.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)i.deleteFramebuffer(T.__webglFramebuffer[Z]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let W=P.textures;for(let Z=0,st=W.length;Z<st;Z++){let yt=n.get(W[Z]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(W[Z])}n.remove(P)}let D=0;function U(){D=0}function N(){return D}function V(P){D=P}function F(){let P=D;return P>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function z(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function j(P,T){let W=n.get(P);if(P.isVideoTexture&&O(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let Z=P.image;if(Z===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{J(W,P,T);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function q(P,T){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){J(W,P,T);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function k(P,T){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){J(W,P,T);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function X(P,T){let W=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&W.__version!==P.version){Ut(W,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}let gt={[os]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[wl]:i.MIRRORED_REPEAT},Pt={[gn]:i.NEAREST,[ip]:i.NEAREST_MIPMAP_NEAREST,[ua]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Ql]:i.LINEAR_MIPMAP_NEAREST,[ys]:i.LINEAR_MIPMAP_LINEAR},Ot={[ap]:i.NEVER,[dp]:i.ALWAYS,[lp]:i.LESS,[Bc]:i.LEQUAL,[cp]:i.EQUAL,[zc]:i.GEQUAL,[hp]:i.GREATER,[up]:i.NOTEQUAL};function qt(P,T){if(T.type===ni&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===xn||T.magFilter===Ql||T.magFilter===ua||T.magFilter===ys||T.minFilter===xn||T.minFilter===Ql||T.minFilter===ua||T.minFilter===ys)&&ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,gt[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,gt[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,gt[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Pt[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Pt[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ot[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gn||T.minFilter!==ua&&T.minFilter!==ys||T.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ie(P,T){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",g));let Z=T.source,st=f.get(Z);st===void 0&&(st={},f.set(Z,st));let yt=z(T);if(yt!==P.__cacheKey){st[yt]===void 0&&(st[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),st[yt].usedTimes++;let _t=st[P.__cacheKey];_t!==void 0&&(st[P.__cacheKey].usedTimes--,_t.usedTimes===0&&R(T)),P.__cacheKey=yt,P.__webglTexture=st[yt].texture}return W}function Q(P,T,W){return Math.floor(Math.floor(P/W)/T)}function ht(P,T,W,Z){let yt=P.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,W,Z,T.data);else{yt.sort((Mt,mt)=>Mt.start-mt.start);let _t=0;for(let Mt=1;Mt<yt.length;Mt++){let mt=yt[_t],dt=yt[Mt],St=mt.start+mt.count,Ht=Q(dt.start,T.width,4),se=Q(mt.start,T.width,4);dt.start<=St+1&&Ht===se&&Q(dt.start+dt.count-1,T.width,4)===Ht?mt.count=Math.max(mt.count,dt.start+dt.count-mt.start):(++_t,yt[_t]=dt)}yt.length=_t+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),ft=e.getParameter(i.UNPACK_SKIP_PIXELS),nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Mt=0,mt=yt.length;Mt<mt;Mt++){let dt=yt[Mt],St=Math.floor(dt.start/4),Ht=Math.ceil(dt.count/4),se=St%T.width,H=Math.floor(St/T.width),Ft=Ht,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,se),e.pixelStorei(i.UNPACK_SKIP_ROWS,H),e.texSubImage2D(i.TEXTURE_2D,0,se,H,Ft,ct,W,Z,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,nt)}}function J(P,T,W){let Z=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=i.TEXTURE_3D);let st=ie(P,T),yt=T.source;e.bindTexture(Z,P.__webglTexture,i.TEXTURE0+W);let _t=n.get(yt);if(yt.version!==_t.__version||st===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ct=Te.getPrimaries(Te.workingColorSpace),Rt=T.colorSpace===pi?null:Te.getPrimaries(T.colorSpace),Bt=T.colorSpace===pi||ct===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ft=p(T.image,!1,s.maxTextureSize);ft=_e(T,ft);let nt=r.convert(T.format,T.colorSpace),Mt=r.convert(T.type),mt=_(T.internalFormat,nt,Mt,T.normalized,T.colorSpace,T.isVideoTexture);qt(Z,T);let dt,St=T.mipmaps,Ht=T.isVideoTexture!==!0,se=_t.__version===void 0||st===!0,H=yt.dataReady,Ft=S(T,ft);if(T.isDepthTexture)mt=w(T.format===_s,T.type),se&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,mt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,mt,ft.width,ft.height,0,nt,Mt,null));else if(T.isDataTexture)if(St.length>0){Ht&&se&&e.texStorage2D(i.TEXTURE_2D,Ft,mt,St[0].width,St[0].height);for(let ct=0,Rt=St.length;ct<Rt;ct++)dt=St[ct],Ht?H&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,dt.width,dt.height,nt,Mt,dt.data):e.texImage2D(i.TEXTURE_2D,ct,mt,dt.width,dt.height,0,nt,Mt,dt.data);T.generateMipmaps=!1}else Ht?(se&&e.texStorage2D(i.TEXTURE_2D,Ft,mt,ft.width,ft.height),H&&ht(T,ft,nt,Mt)):e.texImage2D(i.TEXTURE_2D,0,mt,ft.width,ft.height,0,nt,Mt,ft.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ht&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,mt,St[0].width,St[0].height,ft.depth);for(let ct=0,Rt=St.length;ct<Rt;ct++)if(dt=St[ct],T.format!==ii)if(nt!==null)if(Ht){if(H)if(T.layerUpdates.size>0){let Bt=ku(dt.width,dt.height,T.format,T.type);for(let wt of T.layerUpdates){let te=dt.data.subarray(wt*Bt/dt.data.BYTES_PER_ELEMENT,(wt+1)*Bt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,wt,dt.width,dt.height,1,nt,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,dt.width,dt.height,ft.depth,nt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,mt,dt.width,dt.height,ft.depth,0,dt.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,dt.width,dt.height,ft.depth,nt,Mt,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,mt,dt.width,dt.height,ft.depth,0,nt,Mt,dt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ht&&se&&e.texStorage2D(i.TEXTURE_2D,Ft,mt,St[0].width,St[0].height);for(let ct=0,Rt=St.length;ct<Rt;ct++)dt=St[ct],T.format!==ii?nt!==null?Ht?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,dt.width,dt.height,nt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,mt,dt.width,dt.height,0,dt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?H&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,dt.width,dt.height,nt,Mt,dt.data):e.texImage2D(i.TEXTURE_2D,ct,mt,dt.width,dt.height,0,nt,Mt,dt.data)}else if(T.isDataArrayTexture)if(Ht){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,mt,ft.width,ft.height,ft.depth),H)if(T.layerUpdates.size>0){let ct=ku(ft.width,ft.height,T.format,T.type);for(let Rt of T.layerUpdates){let Bt=ft.data.subarray(Rt*ct/ft.data.BYTES_PER_ELEMENT,(Rt+1)*ct/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Rt,ft.width,ft.height,1,nt,Mt,Bt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,nt,Mt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,ft.width,ft.height,ft.depth,0,nt,Mt,ft.data);else if(T.isData3DTexture)Ht?(se&&e.texStorage3D(i.TEXTURE_3D,Ft,mt,ft.width,ft.height,ft.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,nt,Mt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,mt,ft.width,ft.height,ft.depth,0,nt,Mt,ft.data);else if(T.isFramebufferTexture){if(se)if(Ht)e.texStorage2D(i.TEXTURE_2D,Ft,mt,ft.width,ft.height);else{let ct=ft.width,Rt=ft.height;for(let Bt=0;Bt<Ft;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,mt,ct,Rt,0,nt,Mt,null),ct>>=1,Rt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),ft.parentNode!==ct){ct.appendChild(ft),d.add(T),ct.onpaint=Rt=>{let Bt=Rt.changedElements;for(let wt of d)Bt.includes(wt.image)&&(wt.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ft);else{let Bt=i.RGBA,wt=i.RGBA,te=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Bt,wt,te,ft)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(Ht&&se){let ct=le(St[0]);e.texStorage2D(i.TEXTURE_2D,Ft,mt,ct.width,ct.height)}for(let ct=0,Rt=St.length;ct<Rt;ct++)dt=St[ct],Ht?H&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,nt,Mt,dt):e.texImage2D(i.TEXTURE_2D,ct,mt,nt,Mt,dt);T.generateMipmaps=!1}else if(Ht){if(se){let ct=le(ft);e.texStorage2D(i.TEXTURE_2D,Ft,mt,ct.width,ct.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt,Mt,ft)}else e.texImage2D(i.TEXTURE_2D,0,mt,nt,Mt,ft);x(T)&&y(Z),_t.__version=yt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ut(P,T,W){if(T.image.length!==6)return;let Z=ie(P,T),st=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let yt=n.get(st);if(st.version!==yt.__version||Z===!0){e.activeTexture(i.TEXTURE0+W);let _t=Te.getPrimaries(Te.workingColorSpace),rt=T.colorSpace===pi?null:Te.getPrimaries(T.colorSpace),ft=T.colorSpace===pi||_t===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let nt=T.isCompressedTexture||T.image[0].isCompressedTexture,Mt=T.image[0]&&T.image[0].isDataTexture,mt=[];for(let wt=0;wt<6;wt++)!nt&&!Mt?mt[wt]=p(T.image[wt],!0,s.maxCubemapSize):mt[wt]=Mt?T.image[wt].image:T.image[wt],mt[wt]=_e(T,mt[wt]);let dt=mt[0],St=r.convert(T.format,T.colorSpace),Ht=r.convert(T.type),se=_(T.internalFormat,St,Ht,T.normalized,T.colorSpace),H=T.isVideoTexture!==!0,Ft=yt.__version===void 0||Z===!0,ct=st.dataReady,Rt=S(T,dt);qt(i.TEXTURE_CUBE_MAP,T);let Bt;if(nt){H&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,se,dt.width,dt.height);for(let wt=0;wt<6;wt++){Bt=mt[wt].mipmaps;for(let te=0;te<Bt.length;te++){let Kt=Bt[te];T.format!==ii?St!==null?H?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,0,0,Kt.width,Kt.height,St,Kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,se,Kt.width,Kt.height,0,Kt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,0,0,Kt.width,Kt.height,St,Ht,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,se,Kt.width,Kt.height,0,St,Ht,Kt.data)}}}else{if(Bt=T.mipmaps,H&&Ft){Bt.length>0&&Rt++;let wt=le(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,se,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Mt){H?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,mt[wt].width,mt[wt].height,St,Ht,mt[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,se,mt[wt].width,mt[wt].height,0,St,Ht,mt[wt].data);for(let te=0;te<Bt.length;te++){let tt=Bt[te].image[wt].image;H?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,0,0,tt.width,tt.height,St,Ht,tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,se,tt.width,tt.height,0,St,Ht,tt.data)}}else{H?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,St,Ht,mt[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,se,St,Ht,mt[wt]);for(let te=0;te<Bt.length;te++){let Kt=Bt[te];H?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,0,0,St,Ht,Kt.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,se,St,Ht,Kt.image[wt])}}}x(T)&&y(i.TEXTURE_CUBE_MAP),yt.__version=st.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function bt(P,T,W,Z,st,yt){let _t=r.convert(W.format,W.colorSpace),rt=r.convert(W.type),ft=_(W.internalFormat,_t,rt,W.normalized,W.colorSpace),nt=n.get(T),Mt=n.get(W);if(Mt.__renderTarget=T,!nt.__hasExternalTextures){let mt=Math.max(1,T.width>>yt),dt=Math.max(1,T.height>>yt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,yt,ft,mt,dt,T.depth,0,_t,rt,null):e.texImage2D(st,yt,ft,mt,dt,0,_t,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Qt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,st,Mt.__webglTexture,0,Jt(T)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,st,Mt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(P,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let Z=T.depthTexture,st=Z&&Z.isDepthTexture?Z.type:null,yt=w(T.stencilBuffer,st),_t=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Qt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(T),yt,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(T),yt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,yt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,P)}else{let Z=T.textures;for(let st=0;st<Z.length;st++){let yt=Z[st],_t=r.convert(yt.format,yt.colorSpace),rt=r.convert(yt.type),ft=_(yt.internalFormat,_t,rt,yt.normalized,yt.colorSpace);Qt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(T),ft,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(T),ft,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ft,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $t(P,T,W){let Z=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(T.depthTexture);if(st.__renderTarget=T,(!st.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Z){if(st.__webglInit===void 0&&(st.__webglInit=!0,T.depthTexture.addEventListener("dispose",g)),st.__webglTexture===void 0){st.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),qt(i.TEXTURE_CUBE_MAP,T.depthTexture);let nt=r.convert(T.depthTexture.format),Mt=r.convert(T.depthTexture.type),mt;T.depthTexture.format===bi?mt=i.DEPTH_COMPONENT24:T.depthTexture.format===_s&&(mt=i.DEPTH24_STENCIL8);for(let dt=0;dt<6;dt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,mt,T.width,T.height,0,nt,Mt,null)}}else j(T.depthTexture,0);let yt=st.__webglTexture,_t=Jt(T),rt=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ft=T.depthTexture.format===_s?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===bi)Qt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,rt,yt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,ft,rt,yt,0);else if(T.depthTexture.format===_s)Qt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,rt,yt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,ft,rt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(P){let T=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let Z=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){let st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",st)};Z.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=Z}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let Z=0;Z<6;Z++)$t(T.__webglFramebuffer[Z],P,Z);else{let Z=P.texture.mipmaps;Z&&Z.length>0?$t(T.__webglFramebuffer[0],P,0):$t(T.__webglFramebuffer,P,0)}else if(W){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=i.createRenderbuffer(),Y(T.__webglDepthbuffer[Z],P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=T.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,yt)}}else{let Z=P.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Y(T.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,yt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(P,T,W){let Z=n.get(P);T!==void 0&&bt(Z.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&lt(P)}function xt(P){let T=P.texture,W=n.get(P),Z=n.get(T);P.addEventListener("dispose",v);let st=P.textures,yt=P.isWebGLCubeRenderTarget===!0,_t=st.length>1;if(_t||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=T.version,o.memory.textures++),yt){W.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[rt]=[];for(let ft=0;ft<T.mipmaps.length;ft++)W.__webglFramebuffer[rt][ft]=i.createFramebuffer()}else W.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let rt=0;rt<T.mipmaps.length;rt++)W.__webglFramebuffer[rt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(_t)for(let rt=0,ft=st.length;rt<ft;rt++){let nt=n.get(st[rt]);nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Qt(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let rt=0;rt<st.length;rt++){let ft=st[rt];W.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[rt]);let nt=r.convert(ft.format,ft.colorSpace),Mt=r.convert(ft.type),mt=_(ft.internalFormat,nt,Mt,ft.normalized,ft.colorSpace,P.isXRRenderTarget===!0),dt=Jt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,mt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,W.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),qt(i.TEXTURE_CUBE_MAP,T);for(let rt=0;rt<6;rt++)if(T.mipmaps&&T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)bt(W.__webglFramebuffer[rt][ft],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft);else bt(W.__webglFramebuffer[rt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);x(T)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let rt=0,ft=st.length;rt<ft;rt++){let nt=st[rt],Mt=n.get(nt),mt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Mt.__webglTexture),qt(mt,nt),bt(W.__webglFramebuffer,P,nt,i.COLOR_ATTACHMENT0+rt,mt,0),x(nt)&&y(mt)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(rt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,Z.__webglTexture),qt(rt,T),T.mipmaps&&T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)bt(W.__webglFramebuffer[ft],P,T,i.COLOR_ATTACHMENT0,rt,ft);else bt(W.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,rt,0);x(T)&&y(rt),e.unbindTexture()}P.depthBuffer&&lt(P)}function Tt(P){let T=P.textures;for(let W=0,Z=T.length;W<Z;W++){let st=T[W];if(x(st)){let yt=b(P),_t=n.get(st).__webglTexture;e.bindTexture(yt,_t),y(yt),e.unbindTexture()}}}let Nt=[],Yt=[];function kt(P){if(P.samples>0){if(Qt(P)===!1){let T=P.textures,W=P.width,Z=P.height,st=i.COLOR_BUFFER_BIT,yt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(P),rt=T.length>1;if(rt)for(let nt=0;nt<T.length;nt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);let ft=P.texture.mipmaps;ft&&ft.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let nt=0;nt<T.length;nt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[nt]);let Mt=n.get(T[nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,W,Z,0,0,W,Z,st,i.NEAREST),l===!0&&(Nt.length=0,Yt.length=0,Nt.push(i.COLOR_ATTACHMENT0+nt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(Nt.push(yt),Yt.push(yt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Yt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let nt=0;nt<T.length;nt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[nt]);let Mt=n.get(T[nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Jt(P){return Math.min(s.maxSamples,P.samples)}function Qt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function O(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function _e(P,T){let W=P.colorSpace,Z=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Ro&&W!==pi&&(Te.getTransfer(W)===Le?(Z!==ii||st!==Nn)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",W)),T}function le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.getTextureUnits=N,this.setTextureUnits=V,this.setTexture2D=j,this.setTexture2DArray=q,this.setTexture3D=k,this.setTextureCube=X,this.rebindTextures=ut,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Qt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Ob(i,t){function e(n,s=pi){let r,o=Te.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return i.BYTE;if(n===Ru)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===tc)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===Pu)return i.ALPHA;if(n===Lu)return i.RGB;if(n===ii)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===ic)return i.RED;if(n===sc)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===rc)return i.RG_INTEGER;if(n===oc)return i.RGBA_INTEGER;if(n===da||n===fa||n===pa||n===ma)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ac||n===lc||n===cc||n===hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uc||n===dc||n===fc||n===pc||n===mc||n===ga||n===gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uc||n===dc)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pc)return r.COMPRESSED_R11_EAC;if(n===mc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ga)return r.COMPRESSED_RG11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xc||n===vc||n===yc||n===_c||n===bc||n===Mc||n===wc||n===Sc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_c)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ec)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pc||n===Lc||n===Dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pc)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nc||n===Uc||n===xa||n===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Bb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zb=`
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

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Bo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:Bb,fragmentShader:zb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new vt(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,M=typeof XRWebGLBinding<"u",p=new td,x={},y=e.getContextAttributes(),b=null,_=null,w=[],S=[],g=new Et,v=null,A=null,R=new sn;R.viewport=new Ie;let L=new sn;L.viewport=new Ie;let D=[R,L],U=new Jl,N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ht=w[Q];return ht===void 0&&(ht=new Fr,w[Q]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Q){let ht=w[Q];return ht===void 0&&(ht=new Fr,w[Q]=ht),ht.getGripSpace()},this.getHand=function(Q){let ht=w[Q];return ht===void 0&&(ht=new Fr,w[Q]=ht),ht.getHandSpace()};function F(Q){let ht=S.indexOf(Q.inputSource);if(ht===-1)return;let J=w[ht];J!==void 0&&(J.update(Q.inputSource,Q.frame,c||o),J.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let Q=0;Q<w.length;Q++){let ht=S[Q];ht!==null&&(S[Q]=null,w[Q].disconnect(ht))}N=null,V=null,p.reset();for(let Q in x)delete x[Q];if(t.setRenderTarget(b),f=null,u=null,d=null,s=null,_=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(g.width,g.height,!1),A!==null){let Q=A.camera;Q.fov=A.fov,Q.zoom=A.zoom,Q.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,Ut=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=y.stencil?_s:bi,Ut=y.stencil?Yr:fi);let Y={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Y),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Je(u.textureWidth,u.textureHeight,{format:ii,type:Nn,depthTexture:new cs(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Je(f.framebufferWidth,f.framebufferHeight,{format:ii,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(Q){for(let ht=0;ht<Q.removed.length;ht++){let J=Q.removed[ht],Ut=S.indexOf(J);Ut>=0&&(S[Ut]=null,w[Ut].disconnect(J))}for(let ht=0;ht<Q.added.length;ht++){let J=Q.added[ht],Ut=S.indexOf(J);if(Ut===-1){for(let Y=0;Y<w.length;Y++)if(Y>=S.length){S.push(J),Ut=Y;break}else if(S[Y]===null){S[Y]=J,Ut=Y;break}if(Ut===-1)break}let bt=w[Ut];bt&&bt.connect(J)}}let q=new I,k=new I;function X(Q,ht,J){q.setFromMatrixPosition(ht.matrixWorld),k.setFromMatrixPosition(J.matrixWorld);let Ut=q.distanceTo(k),bt=ht.projectionMatrix.elements,Y=J.projectionMatrix.elements,$t=bt[14]/(bt[10]-1),lt=bt[14]/(bt[10]+1),ut=(bt[9]+1)/bt[5],xt=(bt[9]-1)/bt[5],Tt=(bt[8]-1)/bt[0],Nt=(Y[8]+1)/Y[0],Yt=$t*Tt,kt=$t*Nt,Jt=Ut/(-Tt+Nt),Qt=Jt*-Tt;if(ht.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Qt),Q.translateZ(Jt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),bt[10]===-1)Q.projectionMatrix.copy(ht.projectionMatrix),Q.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let O=$t+Jt,_e=lt+Jt,le=Yt-Qt,P=kt+(Ut-Qt),T=ut*lt/_e*O,W=xt*lt/_e*O;Q.projectionMatrix.makePerspective(le,P,T,W,O,_e),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function gt(Q,ht){ht===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ht.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ht=Q.near,J=Q.far;p.texture!==null&&(p.depthNear>0&&(ht=p.depthNear),p.depthFar>0&&(J=p.depthFar)),U.near=L.near=R.near=ht,U.far=L.far=R.far=J,(N!==U.near||V!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,V=U.far),U.layers.mask=Q.layers.mask|6,R.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let Ut=Q.parent,bt=U.cameras;gt(U,Ut);for(let Y=0;Y<bt.length;Y++)gt(bt[Y],Ut);bt.length===2?X(U,R,L):U.projectionMatrix.copy(R.projectionMatrix),A===null&&Q.isPerspectiveCamera&&(A={camera:Q,fov:Q.fov,zoom:Q.zoom}),Pt(Q,U,Ut)};function Pt(Q,ht,J){J===null?Q.matrix.copy(ht.matrixWorld):(Q.matrix.copy(J.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ht.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ht.projectionMatrix),Q.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Us*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(Q){return x[Q]};let Ot=null;function qt(Q,ht){if(h=ht.getViewerPose(c||o),m=ht,h!==null){let J=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Ut=!1;J.length!==U.cameras.length&&(U.cameras.length=0,Ut=!0);for(let lt=0;lt<J.length;lt++){let ut=J[lt],xt=null;if(f!==null)xt=f.getViewport(ut);else{let Nt=d.getViewSubImage(u,ut);xt=Nt.viewport,lt===0&&(t.setRenderTargetTextures(_,Nt.colorTexture,Nt.depthStencilTexture),t.setRenderTarget(_))}let Tt=D[lt];Tt===void 0&&(Tt=new sn,Tt.layers.enable(lt),Tt.viewport=new Ie,D[lt]=Tt),Tt.matrix.fromArray(ut.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(ut.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(xt.x,xt.y,xt.width,xt.height),lt===0&&(U.matrix.copy(Tt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ut===!0&&U.cameras.push(Tt)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let lt=d.getDepthInformation(J[0]);lt&&lt.isValid&&lt.texture&&p.init(lt,s.renderState)}if(bt&&bt.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let lt=0;lt<J.length;lt++){let ut=J[lt].camera;if(ut){let xt=x[ut];xt||(xt=new Bo,x[ut]=xt);let Tt=d.getCameraImage(ut);xt.sourceTexture=Tt}}}}for(let J=0;J<w.length;J++){let Ut=S[J],bt=w[J];Ut!==null&&bt!==void 0&&bt.update(Ut,ht,c||o)}Ot&&Ot(Q,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}let ie=new Xp;ie.setAnimationLoop(qt),this.setAnimationLoop=function(Q){Ot=Q},this.dispose=function(){}}},kb=new Se,Kp=new me;Kp.set(-1,0,0,0,1,0,0,0,1);function Hb(i,t){function e(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,Ou(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,y,b,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),d(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),u(p,x),x.isMeshPhysicalMaterial&&f(p,x,_)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),M(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(o(p,x),x.isLineDashedMaterial&&a(p,x)):x.isPointsMaterial?l(p,x,y,b):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,e(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===Pn&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,e(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===Pn&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,e(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,e(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let y=t.get(x),b=y.envMap,_=y.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(kb.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Kp),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,p.aoMapTransform))}function o(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform))}function a(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,y,b){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*y,p.scale.value=b*.5,x.map&&(p.map.value=x.map,e(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function d(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function u(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function f(p,x,y){p.ior.value=x.ior,x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Pn&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function M(p,x){let y=t.get(x).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vb(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){let S=w.program;n.uniformBlockBinding(_,S)}function c(_,w){let S=s[_.id];S===void 0&&(p(_),S=h(_),s[_.id]=S,_.addEventListener("dispose",y));let g=w.program;n.updateUBOMapping(_,g);let v=t.render.frame;r[_.id]!==v&&(u(_),r[_.id]=v)}function h(_){let w=d();_.__bindingPointIndex=w;let S=i.createBuffer(),g=_.__size,v=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,g,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,S),S}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return fe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let w=s[_.id],S=_.uniforms,g=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let v=0,A=S.length;v<A;v++){let R=S[v];if(Array.isArray(R))for(let L=0,D=R.length;L<D;L++)f(R[L],v,L,g);else f(R,v,0,g)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,w,S,g){if(M(_,w,S,g)===!0){let v=_.__offset,A=_.value;if(Array.isArray(A)){let R=0;for(let L=0;L<A.length;L++){let D=A[L],U=x(D);m(D,_.__data,R),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(R+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(A,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,_.__data)}}function m(_,w,S){typeof _=="number"||typeof _=="boolean"?w[0]=_:_.isMatrix3?(w[0]=_.elements[0],w[1]=_.elements[1],w[2]=_.elements[2],w[3]=0,w[4]=_.elements[3],w[5]=_.elements[4],w[6]=_.elements[5],w[7]=0,w[8]=_.elements[6],w[9]=_.elements[7],w[10]=_.elements[8],w[11]=0):ArrayBuffer.isView(_)?w.set(new _.constructor(_.buffer,_.byteOffset,w.length)):_.toArray(w,S)}function M(_,w,S,g){let v=_.value,A=w+"_"+S;if(g[A]===void 0)return typeof v=="number"||typeof v=="boolean"?g[A]=v:ArrayBuffer.isView(v)?g[A]=v.slice():g[A]=v.clone(),!0;{let R=g[A];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return g[A]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(_){let w=_.uniforms,S=0,g=16;for(let A=0,R=w.length;A<R;A++){let L=Array.isArray(w[A])?w[A]:[w[A]];for(let D=0,U=L.length;D<U;D++){let N=L[D],V=Array.isArray(N.value)?N.value:[N.value];for(let F=0,z=V.length;F<z;F++){let j=V[F],q=x(j),k=S%g,X=k%q.boundary,gt=k+X;S+=X,gt!==0&&g-gt<q.storage&&(S+=g-gt),N.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=S,S+=q.storage}}}let v=S%g;return v>0&&(S+=g-v),_.__size=S,_.__cache={},this}function x(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",_),w}function y(_){let w=_.target;w.removeEventListener("dispose",y);let S=o.indexOf(w.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function b(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:b}}var Gb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function Wb(){return Ti===null&&(Ti=new Fo(Gb,16,16,bs,cn),Ti.name="DFG_LUT",Ti.minFilter=xn,Ti.magFilter=xn,Ti.wrapS=yi,Ti.wrapT=yi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var jr=class{constructor(t={}){let{canvas:e=fp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Nn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let M=f,p=new Set([oc,rc,sc]),x=new Set([Nn,fi,$r,Yr,ec,nc]),y=new Uint32Array(4),b=new Int32Array(4),_=new I,w=null,S=null,g=[],v=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,D=null,U=null,N=null,V=null;this._outputColorSpace=Ze;let F=0,z=0,j=null,q=-1,k=null,X=new Ie,gt=new Ie,Pt=null,Ot=new Dt(0),qt=0,ie=e.width,Q=e.height,ht=1,J=null,Ut=null,bt=new Ie(0,0,ie,Q),Y=new Ie(0,0,ie,Q),$t=!1,lt=new Br,ut=!1,xt=!1,Tt=new Se,Nt=new I,Yt=new Ie,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function Qt(){return j===null?ht:1}let O=n;function _e(C,G){return e.getContext(C,G)}let le,P,T,W,Z,st,yt,_t,rt,ft,nt,Mt,mt,dt,St,Ht,se,H,Ft,ct,Rt,Bt,wt;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",zt,!1),O===null){let G="webgl2";if(O=_e(G,C),O===null)throw _e(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(C){throw e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),fe("WebGLRenderer: "+C.message),C}function te(){le=new Ky(O),le.init(),Rt=new Ob(O,le),P=new Hy(O,le,t,Rt),T=new Ub(O,le),P.reversedDepthBuffer&&u&&T.buffers.depth.setReversed(!0),U=O.createFramebuffer(),N=O.createFramebuffer(),V=O.createFramebuffer(),W=new t_(O),Z=new bb,st=new Fb(O,le,T,Z,P,Rt,W),yt=new Jy(R),_t=new nx(O),Bt=new zy(O,_t),rt=new jy(O,_t,W,Bt),ft=new n_(O,rt,_t,Bt,W),H=new e_(O,P,st),St=new Vy(Z),nt=new _b(R,yt,le,P,Bt,St),Mt=new Hb(R,Z),mt=new wb,dt=new Cb(le),se=new By(R,yt,T,ft,m,l),Ht=new Nb(R,ft,P),wt=new Vb(O,W,P,T),Ft=new ky(O,le,W),ct=new Qy(O,le,W),W.programs=nt.programs,R.capabilities=P,R.extensions=le,R.properties=Z,R.renderLists=mt,R.shadowMap=Ht,R.state=T,R.info=W}M!==Nn&&(A=new s_(M,e.width,e.height,a,s,r));let Kt=new ed(R,O);this.xr=Kt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=le.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=le.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(C){C!==void 0&&(ht=C,this.setSize(ie,Q,!1))},this.getSize=function(C){return C.set(ie,Q)},this.setSize=function(C,G,at=!0){if(Kt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=C,Q=G,e.width=Math.floor(C*ht),e.height=Math.floor(G*ht),at===!0&&(e.style.width=C+"px",e.style.height=G+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(ie*ht,Q*ht).floor()},this.setDrawingBufferSize=function(C,G,at){ie=C,Q=G,ht=at,e.width=Math.floor(C*at),e.height=Math.floor(G*at),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(M===Nn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(X)},this.getViewport=function(C){return C.copy(bt)},this.setViewport=function(C,G,at,et){C.isVector4?bt.set(C.x,C.y,C.z,C.w):bt.set(C,G,at,et),T.viewport(X.copy(bt).multiplyScalar(ht).round())},this.getScissor=function(C){return C.copy(Y)},this.setScissor=function(C,G,at,et){C.isVector4?Y.set(C.x,C.y,C.z,C.w):Y.set(C,G,at,et),T.scissor(gt.copy(Y).multiplyScalar(ht).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(C){T.setScissorTest($t=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){Ut=C},this.getClearColor=function(C){return C.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,at=!0){let et=0;if(C){let E=!1;if(j!==null){let B=j.texture.format;E=p.has(B)}if(E){let B=j.texture.type,$=x.has(B),K=se.getClearColor(),pt=se.getClearAlpha(),Gt=K.r,ae=K.g,de=K.b;$?(y[0]=Gt,y[1]=ae,y[2]=de,y[3]=pt,O.clearBufferuiv(O.COLOR,0,y)):(b[0]=Gt,b[1]=ae,b[2]=de,b[3]=pt,O.clearBufferiv(O.COLOR,0,b))}else et|=O.COLOR_BUFFER_BIT}G&&(et|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(et|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&O.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),se.dispose(),mt.dispose(),dt.dispose(),Z.dispose(),yt.dispose(),ft.dispose(),Bt.dispose(),wt.dispose(),nt.dispose(),Kt.dispose(),Kt.removeEventListener("sessionstart",On),Kt.removeEventListener("sessionend",Ve),Xe.stop()};function tt(C){C.preventDefault(),Po("WebGLRenderer: Context Lost."),L=!0}function Ct(){Po("WebGLRenderer: Context Restored."),L=!1;let C=W.autoReset,G=Ht.enabled,at=Ht.autoUpdate,et=Ht.needsUpdate,E=Ht.type;te(),W.autoReset=C,Ht.enabled=G,Ht.autoUpdate=at,Ht.needsUpdate=et,Ht.type=E}function zt(C){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Vt(C){let G=C.target;G.removeEventListener("dispose",Vt),ge(G)}function ge(C){Ue(C),Z.remove(C)}function Ue(C){let G=Z.get(C).programs;G!==void 0&&(G.forEach(function(at){nt.releaseProgram(at)}),C.isShaderMaterial&&nt.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,at,et,E,B){G===null&&(G=kt);let $=E.isMesh&&E.matrixWorld.determinantAffine()<0,K=hn(C,G,at,et,E);T.setMaterial(et,$);let pt=at.index,Gt=1;if(et.wireframe===!0){if(pt=rt.getWireframeAttribute(at),pt===void 0)return;Gt=2}let ae=at.drawRange,de=at.attributes.position,It=ae.start*Gt,oe=(ae.start+ae.count)*Gt;B!==null&&(It=Math.max(It,B.start*Gt),oe=Math.min(oe,(B.start+B.count)*Gt)),pt!==null?(It=Math.max(It,0),oe=Math.min(oe,pt.count)):de!=null&&(It=Math.max(It,0),oe=Math.min(oe,de.count));let ee=oe-It;if(ee<0||ee===1/0)return;Bt.setup(E,et,K,at,pt);let Me,Fe=Ft;if(pt!==null&&(Me=_t.get(pt),Fe=ct,Fe.setIndex(Me)),E.isMesh)et.wireframe===!0?(T.setLineWidth(et.wireframeLinewidth*Qt()),Fe.setMode(O.LINES)):Fe.setMode(O.TRIANGLES);else if(E.isLine){let un=et.linewidth;un===void 0&&(un=1),T.setLineWidth(un*Qt()),E.isLineSegments?Fe.setMode(O.LINES):E.isLineLoop?Fe.setMode(O.LINE_LOOP):Fe.setMode(O.LINE_STRIP)}else E.isPoints?Fe.setMode(O.POINTS):E.isSprite&&Fe.setMode(O.TRIANGLES);if(E.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Fe.renderMultiDraw(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount);else{let un=E._multiDrawStarts,jt=E._multiDrawCounts,Rn=E._multiDrawCount,Ce=pt?_t.get(pt).bytesPerElement:1,Zn=Z.get(et).currentProgram.getUniforms();for(let xi=0;xi<Rn;xi++)Zn.setValue(O,"_gl_DrawID",xi),Fe.render(un[xi]/Ce,jt[xi])}else if(E.isInstancedMesh)Fe.renderInstances(It,ee,E.count);else if(at.isInstancedBufferGeometry){let un=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,jt=Math.min(at.instanceCount,un);Fe.renderInstances(It,ee,jt)}else Fe.render(It,ee)};function Qe(C,G,at,et){D!==null&&C.isNodeMaterial&&D.setObject(et,C),ut===!0&&St.setState(C,at,!1),C.transparent===!0&&C.side===En&&C.forceSinglePass===!1?(C.side=Pn,C.needsUpdate=!0,Ji(C,G,et),C.side=Ei,C.needsUpdate=!0,Ji(C,G,et),C.side=En):Ji(C,G,et)}this.compile=function(C,G,at=null){at===null&&(at=C),D!==null&&D.renderStart(C,G,at),S=dt.get(at),S.init(G),v.push(S),at.traverseVisible(function(E){E.isLight&&E.layers.test(G.layers)&&(S.pushLight(E),E.castShadow&&S.pushShadow(E))}),C!==at&&C.traverseVisible(function(E){E.isLight&&E.layers.test(G.layers)&&(S.pushLight(E),E.castShadow&&S.pushShadow(E))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),xt=this.localClippingEnabled,ut=St.init(this.clippingPlanes,xt),ut===!0&&St.setGlobalState(this.clippingPlanes,G),D!==null&&Ht.render(S.state.shadowsArray,at,G);let et=new Set;return C.traverse(function(E){if(!(E.isMesh||E.isPoints||E.isLine||E.isSprite))return;let B=E.material;if(B)if(Array.isArray(B))for(let $=0;$<B.length;$++){let K=B[$];Qe(K,at,G,E),et.add(K)}else Qe(B,at,G,E),et.add(B)}),S=v.pop(),D!==null&&D.renderEnd(),et},this.compileAsync=function(C,G,at=null){let et=this.compile(C,G,at);return new Promise(E=>{function B(){if(et.forEach(function($){let pt=Z.get($).currentProgram;(pt===void 0||pt.isReady())&&et.delete($)}),et.size===0){E(C);return}setTimeout(B,10)}le.get("KHR_parallel_shader_compile")!==null?B():setTimeout(B,10)})};let en=null;function Fn(C){en&&en(C)}function On(){Xe.stop()}function Ve(){Xe.start()}let Xe=new Xp;Xe.setAnimationLoop(Fn),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(C){en=C,Kt.setAnimationLoop(C),C===null?Xe.stop():Xe.start()},Kt.addEventListener("sessionstart",On),Kt.addEventListener("sessionend",Ve),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(C,G);let at=Kt.enabled===!0&&Kt.isPresenting===!0,et=A!==null&&(j===null||at)&&A.begin(R,j);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Kt.enabled===!0&&Kt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Kt.cameraAutoUpdate===!0&&Kt.updateCamera(G),G=Kt.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,G,j),S=dt.get(C,v.length),S.init(G),S.state.textureUnits=st.getTextureUnits(),v.push(S),Tt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),lt.setFromProjectionMatrix(Tt,hi,G.reversedDepth),xt=this.localClippingEnabled,ut=St.init(this.clippingPlanes,xt),w=mt.get(C,g.length),w.init(),g.push(w),Kt.enabled===!0&&Kt.isPresenting===!0){let $=R.xr.getDepthSensingMesh();$!==null&&Rs($,G,-1/0,R.sortObjects)}Rs(C,G,0,R.sortObjects),w.finish(),D!==null&&D.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(J,Ut),Jt=Kt.enabled===!1||Kt.isPresenting===!1||Kt.hasDepthSensing()===!1,Jt&&se.addToRenderList(w,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ut===!0&&St.beginShadows();let E=S.state.shadowsArray;if(Ht.render(E,C,G),ut===!0&&St.endShadows(),(et&&A.hasRenderPass())===!1){let $=w.opaque,K=w.transmissive;if(S.setupLights(),G.isArrayCamera){let pt=G.cameras;if(K.length>0)for(let Gt=0,ae=pt.length;Gt<ae;Gt++){let de=pt[Gt];Ui($,K,C,de)}Jt&&se.render(C);for(let Gt=0,ae=pt.length;Gt<ae;Gt++){let de=pt[Gt];Ni(w,C,de,de.viewport)}}else K.length>0&&Ui($,K,C,G),Jt&&se.render(C),Ni(w,C,G)}j!==null&&z===0&&(st.updateMultisampleRenderTarget(j),st.updateRenderTargetMipmap(j)),et&&A.end(R),C.isScene===!0&&C.onAfterRender(R,C,G),Bt.resetDefaultState(),q=-1,k=null,v.pop(),v.length>0?(S=v[v.length-1],st.setTextureUnits(S.state.textureUnits),ut===!0&&St.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,D!==null&&D.renderEnd()};function Rs(C,G,at,et){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)at=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLightProbeGrid)S.pushLightProbeGrid(C);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(lt)){et&&Yt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Tt);let $=ft.update(C),K=C.material;K.visible&&w.push(C,$,K,at,Yt.z,null,G)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(lt))){let $=ft.update(C),K=C.material;if(et&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Yt.copy(C.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),Yt.copy($.boundingSphere.center)),Yt.applyMatrix4(C.matrixWorld).applyMatrix4(Tt)),Array.isArray(K)){let pt=$.groups;for(let Gt=0,ae=pt.length;Gt<ae;Gt++){let de=pt[Gt],It=K[de.materialIndex];It&&It.visible&&w.push(C,$,It,at,Yt.z,de,G)}}else K.visible&&w.push(C,$,K,at,Yt.z,null,G)}}let B=C.children;for(let $=0,K=B.length;$<K;$++)Rs(B[$],G,at,et)}function Ni(C,G,at,et){let{opaque:E,transmissive:B,transparent:$}=C;S.setupLightsView(at),ut===!0&&St.setGlobalState(R.clippingPlanes,at),et&&T.viewport(X.copy(et)),E.length>0&&Cs(E,G,at),B.length>0&&Cs(B,G,at),$.length>0&&Cs($,G,at),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Ui(C,G,at,et){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[et.id]===void 0){let It=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[et.id]=new Je(1,1,{generateMipmaps:!0,type:It?cn:Nn,minFilter:ys,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let B=S.state.transmissionRenderTarget[et.id],$=et.viewport||X;B.setSize($.z*R.transmissionResolutionScale,$.w*R.transmissionResolutionScale);let K=R.getRenderTarget(),pt=R.getActiveCubeFace(),Gt=R.getActiveMipmapLevel();R.setRenderTarget(B),R.getClearColor(Ot),qt=R.getClearAlpha(),qt<1&&R.setClearColor(16777215,.5),R.clear(),Jt&&se.render(at);let ae=R.toneMapping;R.toneMapping=di;let de=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),S.setupLightsView(et),ut===!0&&St.setGlobalState(R.clippingPlanes,et),Cs(C,at,et),st.updateMultisampleRenderTarget(B),st.updateRenderTargetMipmap(B),le.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let oe=0,ee=G.length;oe<ee;oe++){let Me=G[oe],{object:Fe,geometry:un,material:jt,group:Rn}=Me;if(jt.side===En&&Fe.layers.test(et.layers)){let Ce=jt.side;jt.side=Pn,jt.needsUpdate=!0,pn(Fe,at,et,un,jt,Rn),jt.side=Ce,jt.needsUpdate=!0,It=!0}}It===!0&&(st.updateMultisampleRenderTarget(B),st.updateRenderTargetMipmap(B))}R.setRenderTarget(K,pt,Gt),R.setClearColor(Ot,qt),de!==void 0&&(et.viewport=de),R.toneMapping=ae}function Cs(C,G,at){let et=G.isScene===!0?G.overrideMaterial:null;for(let E=0,B=C.length;E<B;E++){let $=C[E],{object:K,geometry:pt,group:Gt}=$,ae=$.material;ae.allowOverride===!0&&et!==null&&(ae=et),K.layers.test(at.layers)&&pn(K,G,at,pt,ae,Gt)}}function pn(C,G,at,et,E,B){D!==null&&E.isNodeMaterial&&D.setObject(C,E),C.onBeforeRender(R,G,at,et,E,B),C.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),E.onBeforeRender(R,G,at,et,C,B),E.transparent===!0&&E.side===En&&E.forceSinglePass===!1?(E.side=Pn,E.needsUpdate=!0,R.renderBufferDirect(at,G,et,E,C,B),E.side=Ei,E.needsUpdate=!0,R.renderBufferDirect(at,G,et,E,C,B),E.side=En):R.renderBufferDirect(at,G,et,E,C,B),C.onAfterRender(R,G,at,et,E,B)}function Ji(C,G,at){G.isScene!==!0&&(G=kt);let et=Z.get(C),E=S.state.lights,B=S.state.shadowsArray,$=E.state.version,K=nt.getParameters(C,E.state,B,G,at,S.state.lightProbeGridArray),pt=nt.getProgramCacheKey(K),Gt=et.programs;et.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,et.fog=G.fog;let ae=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;et.envMap=yt.get(C.envMap||et.environment,ae),et.envMapRotation=et.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Gt===void 0&&(C.addEventListener("dispose",Vt),Gt=new Map,et.programs=Gt);let de=Gt.get(pt);if(de!==void 0){if(et.currentProgram===de&&et.lightsStateVersion===$)return Ki(C,K),de}else K.uniforms=nt.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,at,K),C.onBeforeCompile(K,R),de=nt.acquireProgram(K,pt),Gt.set(pt,de),et.uniforms=K.uniforms;let It=et.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(It.clippingPlanes=St.uniform),Ki(C,K),et.needsLights=Lh(C),et.lightsStateVersion=$,et.needsLights&&(It.ambientLightColor.value=E.state.ambient,It.lightProbe.value=E.state.probe,It.sunLights.value=E.state.sun,It.sunLightShadows.value=E.state.sunShadow,It.directionalLights.value=E.state.directional,It.directionalLightShadows.value=E.state.directionalShadow,It.spotLights.value=E.state.spot,It.spotLightShadows.value=E.state.spotShadow,It.rectAreaLights.value=E.state.rectArea,It.ltc_1.value=E.state.rectAreaLTC1,It.ltc_2.value=E.state.rectAreaLTC2,It.pointLights.value=E.state.point,It.pointLightShadows.value=E.state.pointShadow,It.hemisphereLights.value=E.state.hemi,It.sunShadowMatrix.value=E.state.sunShadowMatrix,It.sunShadowCascade.value=E.state.sunShadowCascade,It.directionalShadowMatrix.value=E.state.directionalShadowMatrix,It.spotLightMatrix.value=E.state.spotLightMatrix,It.spotLightMap.value=E.state.spotLightMap,It.pointShadowMatrix.value=E.state.pointShadowMatrix),et.lightProbeGrid=S.state.lightProbeGridArray.length>0,et.currentProgram=de,et.uniformsList=null,de}function hr(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Kr.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Ki(C,G){let at=Z.get(C);at.outputColorSpace=G.outputColorSpace,at.batching=G.batching,at.batchingColor=G.batchingColor,at.instancing=G.instancing,at.instancingColor=G.instancingColor,at.instancingMorph=G.instancingMorph,at.skinning=G.skinning,at.morphTargets=G.morphTargets,at.morphNormals=G.morphNormals,at.morphColors=G.morphColors,at.morphTargetsCount=G.morphTargetsCount,at.numClippingPlanes=G.numClippingPlanes,at.numIntersection=G.numClipIntersection,at.vertexAlphas=G.vertexAlphas,at.vertexTangents=G.vertexTangents,at.toneMapping=G.toneMapping}function po(C,G){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;_.setFromMatrixPosition(G.matrixWorld);for(let at=0,et=C.length;at<et;at++){let E=C[at];if(E.texture!==null&&E.boundingBox.containsPoint(_))return E}return null}function hn(C,G,at,et,E){G.isScene!==!0&&(G=kt),st.resetTextureUnits();let B=G.fog,$=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?G.environment:null,K=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Te.workingColorSpace,pt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Gt=yt.get(et.envMap||$,pt),ae=et.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,de=!!at.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),It=!!at.morphAttributes.position,oe=!!at.morphAttributes.normal,ee=!!at.morphAttributes.color,Me=di;et.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Me=R.toneMapping);let Fe=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,un=Fe!==void 0?Fe.length:0,jt=Z.get(et),Rn=S.state.lights;if(ut===!0&&(xt===!0||C!==k)){let We=C===k&&et.id===q;St.setState(et,C,We)}let Ce=!1;et.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Rn.state.version||jt.outputColorSpace!==K||E.isBatchedMesh&&jt.batching===!1||!E.isBatchedMesh&&jt.batching===!0||E.isBatchedMesh&&jt.batchingColor===!0&&E._colorsTexture===null||E.isBatchedMesh&&jt.batchingColor===!1&&E._colorsTexture!==null||E.isInstancedMesh&&jt.instancing===!1||!E.isInstancedMesh&&jt.instancing===!0||E.isSkinnedMesh&&jt.skinning===!1||!E.isSkinnedMesh&&jt.skinning===!0||E.isInstancedMesh&&jt.instancingColor===!0&&E.instanceColor===null||E.isInstancedMesh&&jt.instancingColor===!1&&E.instanceColor!==null||E.isInstancedMesh&&jt.instancingMorph===!0&&E.morphTexture===null||E.isInstancedMesh&&jt.instancingMorph===!1&&E.morphTexture!==null||jt.envMap!==Gt||et.fog===!0&&jt.fog!==B||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==St.numPlanes||jt.numIntersection!==St.numIntersection)||jt.vertexAlphas!==ae||jt.vertexTangents!==de||jt.morphTargets!==It||jt.morphNormals!==oe||jt.morphColors!==ee||jt.toneMapping!==Me||jt.morphTargetsCount!==un||!!jt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Ce=!0):(Ce=!0,jt.__version=et.version);let Zn=jt.currentProgram;Ce===!0&&(Zn=Ji(et,G,E),D&&et.isNodeMaterial&&D.onUpdateProgram(et,Zn,jt));let xi=!1,ji=!1,ur=!1,ke=Zn.getUniforms(),nn=jt.uniforms;if(T.useProgram(Zn.program)&&(xi=!0,ji=!0,ur=!0),et.id!==q&&(q=et.id,ji=!0),jt.needsLights){let We=po(S.state.lightProbeGridArray,E);jt.lightProbeGrid!==We&&(jt.lightProbeGrid=We,ji=!0)}if(xi||k!==C){T.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ke.setValue(O,"projectionMatrix",C.projectionMatrix),ke.setValue(O,"viewMatrix",C.matrixWorldInverse);let ts=ke.map.cameraPosition;ts!==void 0&&ts.setValue(O,Nt.setFromMatrixPosition(C.matrixWorld)),P.logarithmicDepthBuffer&&ke.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&ke.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),k!==C&&(k=C,ji=!0,ur=!0)}if(jt.needsLights&&(Rn.state.sunShadowMap.length>0&&ke.setValue(O,"sunShadowMap",Rn.state.sunShadowMap,st),Rn.state.directionalShadowMap.length>0&&ke.setValue(O,"directionalShadowMap",Rn.state.directionalShadowMap,st),Rn.state.spotShadowMap.length>0&&ke.setValue(O,"spotShadowMap",Rn.state.spotShadowMap,st),Rn.state.pointShadowMap.length>0&&ke.setValue(O,"pointShadowMap",Rn.state.pointShadowMap,st)),E.isSkinnedMesh){ke.setOptional(O,E,"bindMatrix"),ke.setOptional(O,E,"bindMatrixInverse");let We=E.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),ke.setValue(O,"boneTexture",We.boneTexture,st))}E.isBatchedMesh&&(ke.setOptional(O,E,"batchingTexture"),ke.setValue(O,"batchingTexture",E._matricesTexture,st),ke.setOptional(O,E,"batchingIdTexture"),ke.setValue(O,"batchingIdTexture",E._indirectTexture,st),ke.setOptional(O,E,"batchingColorTexture"),E._colorsTexture!==null&&ke.setValue(O,"batchingColorTexture",E._colorsTexture,st));let Qi=at.morphAttributes;if((Qi.position!==void 0||Qi.normal!==void 0||Qi.color!==void 0)&&H.update(E,at,Zn),(ji||jt.receiveShadow!==E.receiveShadow)&&(jt.receiveShadow=E.receiveShadow,ke.setValue(O,"receiveShadow",E.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&G.environment!==null&&(nn.envMapIntensity.value=G.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Wb()),ji){if(ke.setValue(O,"toneMappingExposure",R.toneMappingExposure),jt.needsLights&&Ph(nn,ur),B&&et.fog===!0&&Mt.refreshFogUniforms(nn,B),Mt.refreshMaterialUniforms(nn,et,ht,Q,S.state.transmissionRenderTarget[C.id]),jt.needsLights&&jt.lightProbeGrid){let We=jt.lightProbeGrid;nn.probesSH.value=We.texture,nn.probesMin.value.copy(We.boundingBox.min),nn.probesMax.value.copy(We.boundingBox.max),nn.probesResolution.value.copy(We.resolution)}Kr.upload(O,hr(jt),nn,st)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Kr.upload(O,hr(jt),nn,st),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&ke.setValue(O,"center",E.center),ke.setValue(O,"modelViewMatrix",E.modelViewMatrix),ke.setValue(O,"normalMatrix",E.normalMatrix),ke.setValue(O,"modelMatrix",E.matrixWorld),et.uniformsGroups!==void 0){let We=et.uniformsGroups;for(let ts=0,dr=We.length;ts<dr;ts++){let qd=We[ts];wt.update(qd,Zn),wt.bind(qd,Zn)}}return Zn}function Ph(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.sunLights.needsUpdate=G,C.sunLightShadows.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Lh(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(C,G,at){let et=Z.get(C);et.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Z.get(C.texture).__webglTexture=G,Z.get(C.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:at,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let at=Z.get(C);at.__webglFramebuffer=G,at.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,at=0){j=C,F=G,z=at;let et=null,E=!1,B=!1;if(C){let K=Z.get(C);if(K.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(O.FRAMEBUFFER,K.__webglFramebuffer),X.copy(C.viewport),gt.copy(C.scissor),Pt=C.scissorTest,T.viewport(X),T.scissor(gt),T.setScissorTest(Pt),q=-1;return}else if(K.__webglFramebuffer===void 0)st.setupRenderTarget(C);else if(K.__hasExternalTextures)st.rebindTextures(C,Z.get(C.texture).__webglTexture,Z.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ae=C.depthTexture;if(K.__boundDepthTexture!==ae){if(ae!==null&&Z.has(ae)&&(C.width!==ae.image.width||C.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(C)}}let pt=C.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(B=!0);let Gt=Z.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Gt[G])?et=Gt[G][at]:et=Gt[G],E=!0):C.samples>0&&st.useMultisampledRTT(C)===!1?et=Z.get(C).__webglMultisampledFramebuffer:Array.isArray(Gt)?et=Gt[at]:et=Gt,X.copy(C.viewport),gt.copy(C.scissor),Pt=C.scissorTest}else X.copy(bt).multiplyScalar(ht).floor(),gt.copy(Y).multiplyScalar(ht).floor(),Pt=$t;if(at!==0&&(et=U),T.bindFramebuffer(O.FRAMEBUFFER,et)&&T.drawBuffers(C,et),T.viewport(X),T.scissor(gt),T.setScissorTest(Pt),E){let K=Z.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,K.__webglTexture,at)}else if(B){let K=G;for(let pt=0;pt<C.textures.length;pt++){let Gt=Z.get(C.textures[pt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+pt,Gt.__webglTexture,at,K)}}else if(C!==null&&at!==0){let K=Z.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,K.__webglTexture,at)}q=-1};function mo(C){let G=Z.get(C);return(G.__readFormat!==C.format||G.__readType!==C.type)&&(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=P.textureFormatReadable(C.format),G.__typeReadable=P.textureTypeReadable(C.type)),G}this.readRenderTargetPixels=function(C,G,at,et,E,B,$,K=0){if(!(C&&C.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Z.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&$!==void 0&&(pt=pt[$]),pt){T.bindFramebuffer(O.FRAMEBUFFER,pt);try{let Gt=C.textures[K],ae=Gt.format,de=Gt.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+K);let It=mo(Gt);if(It.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-et&&at>=0&&at<=C.height-E&&O.readPixels(G,at,et,E,Rt.convert(ae),Rt.convert(de),B)}finally{let Gt=j!==null?Z.get(j).__webglFramebuffer:null;T.bindFramebuffer(O.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(C,G,at,et,E,B,$,K=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Z.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&$!==void 0&&(pt=pt[$]),pt)if(G>=0&&G<=C.width-et&&at>=0&&at<=C.height-E){T.bindFramebuffer(O.FRAMEBUFFER,pt);let Gt=C.textures[K],ae=Gt.format,de=Gt.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+K);let It=mo(Gt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.bufferData(O.PIXEL_PACK_BUFFER,B.byteLength,O.STREAM_READ),O.readPixels(G,at,et,E,Rt.convert(ae),Rt.convert(de),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let ee=j!==null?Z.get(j).__webglFramebuffer:null;T.bindFramebuffer(O.FRAMEBUFFER,ee);let Me=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await mp(O,Me,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,B),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(oe),O.deleteSync(Me),B}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,at=0){let et=Math.pow(2,-at),E=Math.floor(C.image.width*et),B=Math.floor(C.image.height*et),$=G!==null?G.x:0,K=G!==null?G.y:0;st.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,at,0,0,$,K,E,B),T.unbindTexture()},this.copyTextureToTexture=function(C,G,at=null,et=null,E=0,B=0){let $,K,pt,Gt,ae,de,It,oe,ee,Me=C.isCompressedTexture?C.mipmaps[B]:C.image;if(at!==null)$=at.max.x-at.min.x,K=at.max.y-at.min.y,pt=at.isBox3?at.max.z-at.min.z:1,Gt=at.min.x,ae=at.min.y,de=at.isBox3?at.min.z:0;else{let nn=Math.pow(2,-E);$=Math.floor(Me.width*nn),K=Math.floor(Me.height*nn),C.isDataArrayTexture?pt=Me.depth:C.isData3DTexture?pt=Math.floor(Me.depth*nn):pt=1,Gt=0,ae=0,de=0}et!==null?(It=et.x,oe=et.y,ee=et.z):(It=0,oe=0,ee=0);let Fe=Rt.convert(G.format),un=Rt.convert(G.type),jt;G.isData3DTexture?(st.setTexture3D(G,0),jt=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(st.setTexture2DArray(G,0),jt=O.TEXTURE_2D_ARRAY):(st.setTexture2D(G,0),jt=O.TEXTURE_2D),T.activeTexture(O.TEXTURE0),T.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),T.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),T.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let Rn=T.getParameter(O.UNPACK_ROW_LENGTH),Ce=T.getParameter(O.UNPACK_IMAGE_HEIGHT),Zn=T.getParameter(O.UNPACK_SKIP_PIXELS),xi=T.getParameter(O.UNPACK_SKIP_ROWS),ji=T.getParameter(O.UNPACK_SKIP_IMAGES);T.pixelStorei(O.UNPACK_ROW_LENGTH,Me.width),T.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Me.height),T.pixelStorei(O.UNPACK_SKIP_PIXELS,Gt),T.pixelStorei(O.UNPACK_SKIP_ROWS,ae),T.pixelStorei(O.UNPACK_SKIP_IMAGES,de);let ur=C.isDataArrayTexture||C.isData3DTexture,ke=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let nn=Z.get(C),Qi=Z.get(G),We=Z.get(nn.__renderTarget),ts=Z.get(Qi.__renderTarget);T.bindFramebuffer(O.READ_FRAMEBUFFER,We.__webglFramebuffer),T.bindFramebuffer(O.DRAW_FRAMEBUFFER,ts.__webglFramebuffer);for(let dr=0;dr<pt;dr++)ur&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Z.get(C).__webglTexture,E,de+dr),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Z.get(G).__webglTexture,B,ee+dr)),O.blitFramebuffer(Gt,ae,$,K,It,oe,$,K,O.DEPTH_BUFFER_BIT,O.NEAREST);T.bindFramebuffer(O.READ_FRAMEBUFFER,null),T.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(E!==0||C.isRenderTargetTexture||Z.has(C)){let nn=Z.get(C),Qi=Z.get(G);T.bindFramebuffer(O.READ_FRAMEBUFFER,N),T.bindFramebuffer(O.DRAW_FRAMEBUFFER,V);for(let We=0;We<pt;We++)ur?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nn.__webglTexture,E,de+We):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,nn.__webglTexture,E),ke?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qi.__webglTexture,B,ee+We):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Qi.__webglTexture,B),E!==0?O.blitFramebuffer(Gt,ae,$,K,It,oe,$,K,O.COLOR_BUFFER_BIT,O.NEAREST):ke?O.copyTexSubImage3D(jt,B,It,oe,ee+We,Gt,ae,$,K):O.copyTexSubImage2D(jt,B,It,oe,Gt,ae,$,K);T.bindFramebuffer(O.READ_FRAMEBUFFER,null),T.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ke?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(jt,B,It,oe,ee,$,K,pt,Fe,un,Me.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(jt,B,It,oe,ee,$,K,pt,Fe,Me.data):O.texSubImage3D(jt,B,It,oe,ee,$,K,pt,Fe,un,Me):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,B,It,oe,$,K,Fe,un,Me.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,B,It,oe,Me.width,Me.height,Fe,Me.data):O.texSubImage2D(O.TEXTURE_2D,B,It,oe,$,K,Fe,un,Me);T.pixelStorei(O.UNPACK_ROW_LENGTH,Rn),T.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ce),T.pixelStorei(O.UNPACK_SKIP_PIXELS,Zn),T.pixelStorei(O.UNPACK_SKIP_ROWS,xi),T.pixelStorei(O.UNPACK_SKIP_IMAGES,ji),B===0&&G.generateMipmaps&&O.generateMipmap(jt),T.unbindTexture()},this.initRenderTarget=function(C){Z.get(C).__webglFramebuffer===void 0&&st.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?st.setTextureCube(C,0):C.isData3DTexture?st.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?st.setTexture2DArray(C,0):st.setTexture2D(C,0),T.unbindTexture()},this.resetState=function(){F=0,z=0,j=null,T.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var to={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var qn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Xb=new ms(-1,1,1,-1,0,1),nd=class extends ve{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}},qb=new nd,Ms=class{constructor(t){this._mesh=new vt(qb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Xb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var $c=class extends qn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=si.clone(t.uniforms),this.material=new ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ms(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ba=class extends qn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Yc=class extends qn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Zc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Et);this._width=n.width,this._height=n.height,e=new Je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:cn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $c(to),this.copyPass.material.blending=ei,this.timer=new na}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ba!==void 0&&(o instanceof ba?n=!0:o instanceof Yc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jc=class extends qn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Dt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var jp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Dt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var eo=class i extends qn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Et(t.x,t.y):new Et(256,256),this.clearColor=new Dt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Je(r,o,{type:cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Je(r,o,{type:cn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Je(r,o,{type:cn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=jp;this.highPassUniforms=si.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ze({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Et(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=si.clone(to.uniforms),this.blendMaterial=new ze({uniforms:this.copyUniforms,vertexShader:to.vertexShader,fragmentShader:to.fragmentShader,premultipliedAlpha:!0,blending:Xn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Dt,this._oldClearAlpha=1,this._basic=new Pe,this._fsQuad=new Ms(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Et(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new ze({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Et(.5,.5)},direction:{value:new Et(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ze({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};eo.BlurDirectionX=new Et(1,0);eo.BlurDirectionY=new Et(0,1);var Ma={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var wa=class extends qn{constructor(){super(),this.isOutputPass=!0,this.uniforms=si.clone(Ma.uniforms),this.material=new Gr({name:Ma.name,uniforms:this.uniforms,vertexShader:Ma.vertexShader,fragmentShader:Ma.fragmentShader}),this._fsQuad=new Ms(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Te.getTransfer(this._outputColorSpace)===Le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ra?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===oa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===qi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===la?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ca?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===aa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Sa=new I;function ri(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Sa.copy(t),Sa[n]=0,Sa.normalize();let c=.5*o/(o+a),h=1-Sa.angleTo(i)/l;return Math.sign(Sa[e])===1?h*c:a/(o+a)+c+c*(1-h)}var no=class i extends ye{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new I,c=new I,h=new I(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,M=new I,p=.5/o;for(let x=0,y=0;x<d.length;x+=3,y+=2)switch(l.fromArray(d,x),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[x+0]=h.x*Math.sign(l.x)+c.x*r,d[x+1]=h.y*Math.sign(l.y)+c.y*r,d[x+2]=h.z*Math.sign(l.z)+c.z*r,u[x+0]=c.x,u[x+1]=c.y,u[x+2]=c.z,Math.floor(x/m)){case 0:M.set(1,0,0),f[y+0]=ri(M,c,"z","y",r,n),f[y+1]=1-ri(M,c,"y","z",r,e);break;case 1:M.set(-1,0,0),f[y+0]=1-ri(M,c,"z","y",r,n),f[y+1]=1-ri(M,c,"y","z",r,e);break;case 2:M.set(0,1,0),f[y+0]=1-ri(M,c,"x","z",r,t),f[y+1]=ri(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),f[y+0]=1-ri(M,c,"x","z",r,t),f[y+1]=1-ri(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),f[y+0]=1-ri(M,c,"x","y",r,t),f[y+1]=1-ri(M,c,"y","x",r,e);break;case 5:M.set(0,0,-1),f[y+0]=ri(M,c,"x","y",r,t),f[y+1]=1-ri(M,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Qp=new Map;function it(i,{rough:t=.85,metal:e=0,emissive:n=null,emissiveIntensity:s=1,opacity:r=1}={}){let o=[i,t,e,n,s,r].join("|"),a=Qp.get(o);return a||(a=new pe({color:i,roughness:t,metalness:e}),n&&(a.emissive=new Dt(n),a.emissiveIntensity=s),r<1&&(a.transparent=!0,a.opacity=r),Qp.set(o,a)),a}function Lt(i,t,e,n,{r:s=.02}={}){let r=Math.max(0,Math.min(s,Math.min(i,t,e)/2-.001)),o=r>.002?new no(i,t,e,2,r):new ye(i,t,e);return o.translate(0,t/2,0),new vt(o,n)}function ue(i,t,e,n,s=28){let r=new He(i,t,e,s);return r.translate(0,e/2,0),new vt(r,n)}function ot(i,t=0,e=0,n=0){return i.position.set(t,e,n),i}function $i(i){let t=i>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var t0=2.4;function s0(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new ln(e);return n.wrapS=n.wrapT=os,n.colorSpace=Ze,n.anisotropy=8,n}function r0(i,t){let e=new Dt(i),n={};return e.getHSL(n),e.setHSL(n.h,n.s,Math.min(1,Math.max(0,n.l+t))),`#${e.getHexString()}`}function e0(i){return s0(1024,(t,e)=>{let n=$i(i.length*97+i.charCodeAt(3)),s=16,r=e/s;for(let o=0;o<s;o++){let a=-n()*e*.5;for(;a<e;){let l=e*(.35+n()*.35);t.fillStyle=r0(i,(n()-.5)*.09),t.fillRect(a,o*r,l,r),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,o*r,1.5,r),t.strokeStyle="rgba(0,0,0,0.05)";for(let c=0;c<3;c++){let h=o*r+n()*r;t.beginPath(),t.moveTo(a,h),t.lineTo(a+l,h+(n()-.5)*3),t.stroke()}a+=l}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,o*r,e,1.5)}})}function n0(i,t,e){return s0(512,(n,s)=>{let r=$i(t*31+i.charCodeAt(2)),o=s/t;n.fillStyle=e,n.fillRect(0,0,s,s);for(let a=0;a<t;a++)for(let l=0;l<t;l++)n.fillStyle=r0(i,(r()-.5)*.05),n.fillRect(a*o+2,l*o+2,o-4,o-4)})}var i0={oak:()=>e0("#c7a47c"),walnut:()=>e0("#94705a"),tile:()=>n0("#d5dade",4,"#aab0b8"),stone:()=>n0("#a2a7ae",3,"#7c828b")},id=new Map;function $b(i){let t=i0[i]?i:"oak";return id.has(t)||id.set(t,new pe({map:i0[t](),roughness:t==="tile"||t==="stone"?.55:.75})),id.get(t)}function o0(i,t){let e=new vn(i.w,i.d);e.rotateX(-Math.PI/2),e.translate(i.x+i.w/2,0,i.z+i.d/2);let n=e.attributes.position,s=e.attributes.uv;for(let o=0;o<n.count;o++)s.setXY(o,n.getX(o)/t0,n.getZ(o)/t0);let r=new vt(e,$b(t));return r.receiveShadow=!0,r}function Re(i,t={}){return i.replace(/\{(\w+)\}/g,(e,n)=>t[n]??e)}var a0=["ceiling","pendant","spots","floor","table","strip"],Kc=["north","south","east","west"],sd=class extends Error{};var ST={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homebridge:{name:"Homebridge",short:"Homebridge"},homekit:{name:"Apple Home",short:"Apple Home"},roborock:{name:"Roborock",short:"Roborock"},tv:{name:Re("TVs"),short:Re("TV")}};var Yb=["classic","slim","full","spiral"],Zb=["green","blue","frosted","white","silver","gold"],Jb=["classic","silver","candy","rainbow","none"],Kb=["star","snowflake","none"],jb=["swag","straight","curtain"],l0=["multi","warm","cool","blue","icy","red","green","purple"],c0=["steady","twinkle","chase","fade"],Qb={classic:.6,slim:.36,full:.78,spiral:.5},Yi=(i,t,e)=>t.includes(i)?i:e;function t1(i=new Date){let t=i.getMonth(),e=i.getDate();return t===10&&e>=15||t===11||t===0&&e<=20}function e1(i,t){if(i.tree&&typeof i.tree=="object"){let e=i.tree,n=Yi(e.style,Yb,"classic"),s=ws(e.height,.4,Math.max(.6,t-.1),Math.min(1.8,t-.3));return{kind:"tree",style:n,height:s,width:ws(e.width,.25,3,Math.round(s*Qb[n]*100)/100),color:Yi(e.color,Zb,"green"),ornaments:Yi(e.ornaments,Jb,n==="spiral"?"none":"classic"),topper:Yi(e.topper,Kb,"star"),gifts:e.gifts!==!1,lights:Yi(e.lights,l0,"multi"),effect:Yi(e.effect,c0,"twinkle")}}if(i.garland&&typeof i.garland=="object"){let e=i.garland;return{kind:"garland",style:Yi(e.style,jb,"swag"),length:ws(i.length,.4,20,2.4),drop:ws(e.drop,.2,Math.max(.3,t-.4),Math.min(1.1,t*.45)),lights:Yi(e.lights,l0,"warm"),effect:Yi(e.effect,c0,"steady")}}return null}function h0(i,t,[e,n]){let r=[{d:n-i.z,pos:[e,i.z],rot:0,n:[0,1]},{d:i.z+i.d-n,pos:[e,i.z+i.d],rot:180,n:[0,-1]},{d:e-i.x,pos:[i.x,n],rot:90,n:[1,0]},{d:i.x+i.w-e,pos:[i.x+i.w,n],rot:-90,n:[-1,0]}].reduce((f,m)=>m.d<f.d?m:f),o=r.n[0]?1:0,a=o?i.z:i.x,l=o?i.z+i.d:i.x+i.w,c=[...r.pos];c[o]=Math.min(l-.15,Math.max(a+.15,c[o]));let h=[c[0]-r.n[0]*.1,c[1]-r.n[1]*.1],d=t.some(f=>f!==i&&f.level===i.level&&h[0]>f.x&&h[0]<f.x+f.w&&h[1]>f.z&&h[1]<f.z+f.d),u=(d?.05:.1)+.002;return{pos:[c[0]+r.n[0]*u,c[1]+r.n[1]*u],rot:r.rot,interior:d,out:[-r.n[0],-r.n[1]]}}var Ea=.3;function n1(i){let t=Array.isArray(i?.levels)?i.levels.filter(e=>e&&typeof e.id=="string"&&e.id):[];return t.length?t:[{id:"main",name:Re("Ground floor")}]}function Ke(i,t){if(!i)throw new sd(t)}var ws=(i,t,e,n)=>Number.isFinite(i)?Math.min(e,Math.max(t,i)):n,Js=i=>Array.isArray(i)&&i.length===2&&i.every(Number.isFinite);function u0(i){Ke(i&&typeof i=="object",Re("Plan must be a JSON object")),Ke(Array.isArray(i.rooms)&&i.rooms.length>0,Re('Plan needs at least one room in "rooms"'));let t=new Set,e=(g,v)=>{Ke(typeof g=="string"&&g,v),Ke(!t.has(g),Re('Duplicate id "{id}"',{id:g})),t.add(g)},n=i.wallHeight??2.6,s=new Set,r=0,o=n1(i).map(g=>{Ke(!s.has(g.id),Re('Duplicate floor id "{id}"',{id:g.id})),s.add(g.id);let v=Number.isFinite(g.wallHeight)&&g.wallHeight>0?g.wallHeight:n,A={id:g.id,name:g.name||g.id,wallHeight:v,elevation:r};return r+=v+Ea,A}),a=o[0].id,l=(g,v)=>g.level==null?a:(Ke(s.has(g.level),v(g.level)),g.level),c=i.rooms.map(g=>{e(g.id,Re('A room is missing an "id"')),Ke(Array.isArray(g.rect)&&g.rect.length===4&&g.rect.every(Number.isFinite),Re('Room "{id}" needs "rect": [x, z, width, depth]',{id:g.id}));let[v,A,R,L]=g.rect;Ke(R>0&&L>0,Re('Room "{id}" has an empty rect',{id:g.id}));let D=l(g,U=>Re('Room "{id}" is on unknown floor "{floor}"',{id:g.id,floor:U}));return{id:g.id,name:g.name||g.id,x:v,z:A,w:R,d:L,floor:g.floor||"oak",level:D}}),h=new Set(c.map(g=>g.id)),d=new Map(c.map(g=>[g.id,g.level])),u=(i.openings||[]).map((g,v)=>{Ke(Js(g.from)&&Js(g.to),Re('Opening #{n} needs "from" and "to" points',{n:v+1})),Ke(g.from[0]===g.to[0]||g.from[1]===g.to[1],Re("Opening #{n} must be axis-aligned",{n:v+1}));let A=l(g,R=>Re('Opening #{n} is on unknown floor "{floor}"',{n:v+1,floor:R}));return{type:g.type||"door",from:g.from,to:g.to,sill:g.sill??.85,head:g.head??2.1,level:A}}),f=(i.lights||[]).filter(g=>g.seasonal!==!0||t1()).map(g=>{e(g.id,Re('A light is missing an "id"')),Ke(h.has(g.room),Re('Light "{id}" refers to unknown room "{room}"',{id:g.id,room:g.room})),Ke(a0.includes(g.type),Re('Light "{id}" has unknown type "{type}" (use {types})',{id:g.id,type:g.type,types:a0.join(", ")})),Ke(Js(g.pos),Re('Light "{id}" needs "pos": [x, z]',{id:g.id}));let v=c.find(D=>D.id===g.room),A=e1(g,o.find(D=>D.id===v.level).wallHeight),R=g.outlet===!0&&!A,L=R||A?.kind==="garland";return{...g,name:g.name||g.id,rot:g.rot||0,outlet:R,festive:A,capabilities:R?[]:g.capabilities||[],level:d.get(g.room),...L?{mount:h0(v,c,g.pos)}:{}}}),m=(i.acs||[]).map(g=>(e(g.id,Re('An AC is missing an "id"')),Ke(h.has(g.room),Re('AC "{id}" refers to unknown room "{room}"',{id:g.id,room:g.room})),Ke(Js(g.pos),Re('AC "{id}" needs "pos": [x, z]',{id:g.id})),Ke(Kc.includes(g.wall),Re('AC "{id}" needs "wall": one of {walls}',{id:g.id,walls:Kc.join(", ")})),{...g,name:g.name||g.id,y:g.y??2.2,min:g.min??16,max:g.max??30,level:d.get(g.room)})),M=(i.cameras||[]).map(g=>{e(g.id,Re('A camera is missing an "id"')),Ke(h.has(g.room),Re('Camera "{id}" refers to unknown room "{room}"',{id:g.id,room:g.room})),Ke(Js(g.pos),Re('Camera "{id}" needs "pos": [x, z]',{id:g.id})),Ke(Kc.includes(g.wall),Re('Camera "{id}" needs "wall": one of {walls}',{id:g.id,walls:Kc.join(", ")}));let v=d.get(g.room),A=o.find(R=>R.id===v).wallHeight;return{...g,name:g.name||g.id,y:Math.min(g.y??A-.25,A-.08),aim:ws(g.aim,-80,80,0),tilt:ws(g.tilt,5,75,28),fov:ws(g.fov,40,110,78),level:v}}),p=(i.vacuums||[]).map(g=>{e(g.id,Re('A vacuum is missing an "id"')),Ke(h.has(g.room),Re('Vacuum "{id}" refers to unknown room "{room}"',{id:g.id,room:g.room})),Ke(Js(g.pos),Re('Vacuum "{id}" needs "pos": [x, z]',{id:g.id}));let v=c.find(A=>A.id===g.room);return{...g,name:g.name||g.id,level:v.level,mount:h0(v,c,g.pos)}}),x=(i.tvs||[]).map(g=>(e(g.id,Re('A TV is missing an "id"')),Ke(h.has(g.room),Re('TV "{id}" refers to unknown room "{room}"',{id:g.id,room:g.room})),Ke(Js(g.pos),Re('TV "{id}" needs "pos": [x, z]',{id:g.id})),{...g,name:g.name||g.id,rot:Number(g.rot)||0,width:ws(g.width,.5,3,1.22),wall:g.wall===!0,level:d.get(g.room)})),y=(i.scenes||[]).map(g=>(Ke(typeof g.id=="string"&&g.id,Re('A scene is missing an "id"')),{id:g.id,name:g.name||g.id,icon:g.icon||"sun",lights:g.lights||{},acs:g.acs||{},tvs:g.tvs||{},toggle:g.toggle===!0})),b=new Set(x.map(g=>g.id)),_=(i.furniture||[]).filter(g=>!(g.type==="tv"&&b.has(g.device))).map((g,v)=>{let A=l(g,L=>Re('Furniture #{n} is on unknown floor "{floor}"',{n:v+1,floor:L})),R=o.find(L=>L.id===A).wallHeight;return g.type==="stairs"&&g.height==null?{...g,level:A,height:R+Ea}:{...g,level:A}}),w=g=>({minX:Math.min(...g.map(v=>v.x)),minZ:Math.min(...g.map(v=>v.z)),maxX:Math.max(...g.map(v=>v.x+v.w)),maxZ:Math.max(...g.map(v=>v.z+v.d))}),S=w(c);for(let g of o){let v=c.filter(A=>A.level===g.id);g.bounds=v.length?w(v):S}return{name:i.name||Re("Home"),wallHeight:n,interiorWallHeight:i.interiorWallHeight??1.25,camera:{azimuth:i.camera?.azimuth??34,elevation:i.camera?.elevation??47},outdoorTemp:i.outdoorTemp??27,levels:o,rooms:c,openings:u,furniture:_,lights:f,acs:m,cameras:M,vacuums:p,tvs:x,scenes:y,bounds:S}}var Ta=.2,i1=.1,d0=.14,rd=1e-4,f0=.15,p0=.05,s1=.28,Aa=i=>Math.round(i*1e3);function r1(i){let t=new Map,e=(s,r)=>{let o=`${s}:${Aa(r)}`;return t.has(o)||t.set(o,{axis:s,c:r,edges:[],openings:[]}),t.get(o)};for(let s of i.rooms)e("x",s.z).edges.push({a:s.x,b:s.x+s.w,inside:1}),e("x",s.z+s.d).edges.push({a:s.x,b:s.x+s.w,inside:-1}),e("z",s.x).edges.push({a:s.z,b:s.z+s.d,inside:1}),e("z",s.x+s.w).edges.push({a:s.z,b:s.z+s.d,inside:-1});for(let s of i.openings){let r=s.from[1]===s.to[1],o=r?`x:${Aa(s.from[1])}`:`z:${Aa(s.from[0])}`,a=t.get(o);if(!a)continue;let l=r?[s.from[0],s.to[0]]:[s.from[1],s.to[1]];a.openings.push({...s,a:Math.min(...l),b:Math.max(...l)})}let n=[];for(let s of t.values()){let r=[...new Set([...s.edges,...s.openings].flatMap(a=>[Aa(a.a),Aa(a.b)]))].sort((a,l)=>a-l).map(a=>a/1e3),o=[];for(let a=0;a<r.length-1;a++){let l=(r[a]+r[a+1])/2,c=s.edges.filter(u=>u.a<l&&l<u.b);if(!c.length)continue;let h={axis:s.axis,c:s.c,a:r[a],b:r[a+1],kind:c.length>1?"interior":"exterior",inside:c[0].inside,opening:s.openings.find(u=>u.a<l&&l<u.b)||null},d=o[o.length-1];d&&Math.abs(d.b-h.a)<rd&&d.kind===h.kind&&d.inside===h.inside&&d.opening===h.opening?d.b=h.b:o.push(h)}o.forEach((a,l)=>{a.freeA=!(o[l-1]&&Math.abs(o[l-1].b-a.a)<rd),a.freeB=!(o[l+1]&&Math.abs(o[l+1].a-a.b)<rd)}),n.push(...o)}return n}function m0(i,t=i.levels[0]){let e=new Zt,n=[],s=t.wallHeight,r=Math.min(i.interiorWallHeight,s),o=i.rooms.filter(g=>g.level===t.id),a=i.openings.filter(g=>g.level===t.id),{minX:l,minZ:c,maxX:h,maxZ:d}=t.bounds;if(t.elevation===0){let g=Lt(h-l+.7,.3,d-c+.7,it("#141927",{rough:.9}),{r:.12});ot(g,(l+h)/2,-.305,(c+d)/2),g.receiveShadow=!0,e.add(g)}else{let g=it("#1d2232",{rough:.9});for(let v of o){let A=Lt(v.w+Ta,Ea-.01,v.d+Ta,g,{r:0});ot(A,v.x+v.w/2,-Ea,v.z+v.d/2),A.receiveShadow=!0,e.add(A)}}for(let g of o){let v=o0(g,g.floor);v.userData={kind:"room",id:g.id},n.push(v),e.add(v)}let u=it("#e7e3db",{rough:.95}),f=it("#262b3a",{rough:.8}),m=[u,u,f,u,u,u],M=new Pe({colorWrite:!1,depthWrite:!1}),p=new pe({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),x=it("#2c3142",{rough:.6}),y=(g,v,A,R,L,D,U=m,N=e)=>{let V=A-v,F=g.axis==="x"?new ye(V,L-R,D):new ye(D,L-R,V),z=new vt(F,U),j=(v+A)/2;return z.position.set(g.axis==="x"?j:g.c,(R+L)/2,g.axis==="x"?g.c:j),z.castShadow=z.receiveShadow=!0,N.add(z),z},b=new Map,_=(g,v)=>{let A=`${g},${v}`;if(!b.has(A)){let R={nx:g,nz:v,tall:new Zt,curb:new Zt,near:null,up:1,decor:[],snow:[]};e.add(R.tall,R.curb),b.set(A,R)}return b.get(A)};for(let g of r1({rooms:o,openings:a})){let v=g.kind==="exterior",A=v?Ta:i1,R=g.a-(g.freeA?Ta/2:0),L=g.b+(g.freeB?Ta/2:0),D=g.opening?.type,U=e,N=null;if(v&&(N=_(g.axis==="z"?-g.inside:0,g.axis==="x"?-g.inside:0),D!=="door"&&y(g,R,L,0,d0,A,m,N.curb),U=N.tall),D==="door"||D==="open")continue;if(N){let F=(z,j,q=0)=>g.axis==="x"?N.decor.push(z,j,g.c+q):N.decor.push(g.c+q,j,z);for(let z=R+.08;z<L-.04;z+=.16)F(z,s+.06);if(N.snow.push({axis:g.axis,c:g.c,a:R,b:L,y:s}),D==="window"){let{sill:z,head:j}=g.opening,q=g.inside*(A/2+.02),k=Math.min(j,s)-.05;for(let X=g.a+.06;X<g.b-.03;X+=.11)F(X,k,q),F(X,z+.05,q);for(let X=z+.16;X<k-.05;X+=.11)F(g.a+.06,X,q),F(g.b-.06,X,q)}}let V=v?s:r;if(D==="window"&&v){let{sill:F,head:z}=g.opening;y(g,R,L,0,F,A,m,U),y(g,R,L,Math.min(z,s),s,A,m,U);let j=y(g,R,L,F,z,.03,p,U);j.castShadow=!1;let q=.05,k=[[R,R+q,F,z],[L-q,L,F,z],[R,L,F,F+q],[R,L,z-q,z]];L-R>1.2&&k.push([(R+L)/2-q/2,(R+L)/2+q/2,F,z]);for(let[X,gt,Pt,Ot]of k)y(g,X,gt,Pt,Ot,.07,x,U);continue}D!=="window"&&(y(g,R,L,0,V,A,m,U),!v&&r<s&&(y(g,R,L,r,s,.04,M).receiveShadow=!1))}let w=d0/s,S=g=>{let v=g.up===0;g.curb.visible=v,g.tall.visible=!v,g.tall.scale.y=w+(1-w)*g.up*g.up*(3-2*g.up)};return{group:e,floors:n,decor:[...b.values()].map(g=>({nx:g.nx,nz:g.nz,parent:g.tall,points:g.decor,snow:g.snow})),standing(g,v){let A=b.get(`${g},${v}`);return!A||A.up>.5},view(g,v){for(let A of b.values()){let R=A.nx*g+A.nz*v;A.near===null?(A.near=R>f0,A.up=A.near?0:1,S(A)):A.near=R>f0+(A.near?-p0:p0)}},update(g){let v=!1,A=!1;for(let R of b.values()){let L=R.near?0:1;if(R.up===L)continue;let D=g/s1;R.up=L>R.up?Math.min(L,R.up+D):Math.max(L,R.up-D),S(R),R.up===L?A=!0:v=!0}return v?"moving":A?"stopped":null}}}var Ks="#a98459",Ra="#5a4334",Ss="#eceae5",An="#1b1c21",Ca="#9a9fa8",rn=(...i)=>{let t=new Zt;return t.add(...i.flat().filter(Boolean)),t};function jc(i,t=.75){return`#${new Dt(i).multiplyScalar(t).getHexString()}`}function Zi(i,t,e,n,s=.06,r=.022){let o=[];for(let a of[-1,1])for(let l of[-1,1])o.push(ot(ue(r,r*.8,e,n,10),a*(i/2-s),0,l*(t/2-s)));return o}function g0(i,t,e,n){let s=it(e,{rough:1}),r=it(jc(e,.82),{rough:1}),o=.2,a=i-o*2,l=[...Zi(i,t,.1,it(An,{rough:.5}),.08),ot(Lt(i,.2,t,r,{r:.05}),0,.1,0),ot(Lt(a,.52,.24,r,{r:.09}),0,.3,-t/2+.12)];for(let h of[-1,1])l.push(ot(Lt(o,.36,t,r,{r:.08}),h*(i/2-o/2),.3,0));let c=a/n;for(let h=0;h<n;h++){let d=-a/2+c*(h+.5);l.push(ot(Lt(c-.02,.17,t-.3,s,{r:.06}),d,.3,.1));let u=ot(Lt(c-.04,.36,.16,s,{r:.07}),d,.46,-t/2+.3);u.rotation.x=-.14,l.push(u)}return rn(l)}function x0(i=An){let t=it(i,{rough:.7}),e=ot(Lt(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,rn(...Zi(.42,.42,.44,t,.04,.015),ot(Lt(.44,.05,.44,t,{r:.02}),0,.42,0),e)}function io(i,t,e,n,s,r){let o=[];for(let a=1;a<s;a++)o.push(ot(Lt(.008,t,.006,r,{r:0}),-i/2+i/s*a,e,n));return o}var v0={rug({size:i=[2,1.4],color:t="#3b4a66"}){let e=rn(ot(Lt(i[0],.016,i[1],it(t,{rough:1}),{r:.006}),0,0,0),ot(Lt(i[0]-.24,.018,i[1]-.24,it(jc(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:i=2.2,color:t="#8b93a7"}){let e=g0(i,.95,t,i>2?3:2),n=ot(Lt(.36,.36,.12,it("#d9b98a",{rough:1}),{r:.05}),-i/2+.42,.46,-.1);return n.rotation.set(-.25,.3,.1),e.add(n),e},armchair({color:i="#c28a5a"}){return g0(.92,.88,i,1)},coffeeTable({width:i=1.1}){let t=it(Ks,{rough:.6});return rn(ot(Lt(i,.04,.58,t,{r:.015}),0,.36,0),ot(Lt(i-.16,.02,.44,it(An,{rough:.5}),{r:.008}),0,.14,0),...Zi(i,.58,.36,it(An,{rough:.5}),.07,.015),ot(Lt(.24,.035,.17,it("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),ot(ue(.05,.04,.09,it(Ss,{rough:.4})),-.3,.4,-.08))},tv({width:i=1.7}){let t=i*.84,e=t*.5625,n=new pe({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return rn(ot(Lt(i,.36,.4,it(Ra,{rough:.6}),{r:.015}),0,.1,0),...Zi(i,.4,.1,it(An),.08,.015),...io(i,.3,.13,.2,3,it(An)),ot(Lt(t+.03,e+.03,.035,it(An,{rough:.4}),{r:.008}),0,.72,-.15),ot(Lt(t-.02,e-.02,.01,n,{r:0}),0,.745,-.129),ot(Lt(.5,.07,.09,it("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},sideboard({width:i=1.6}){return rn(...Zi(i,.42,.16,it(An),.07,.015),ot(Lt(i,.6,.42,it(Ks,{rough:.6}),{r:.015}),0,.16,0),...io(i,.54,.19,.21,4,it(Ra)),ot(ue(.07,.05,.26,it("#3d6b8c",{rough:.35})),-i/2+.3,.76,0),ot(Lt(.3,.05,.2,it("#d8c9a8",{rough:.9}),{r:.006}),i/2-.35,.76,0))},diningSet({width:i=1.8,chairs:t=6}){let n=it("#b48d63",{rough:.55}),s=rn(ot(Lt(i,.05,.95,n,{r:.02}),0,.71,0),...Zi(i,.95,.71,it(An,{rough:.5}),.1,.028),ot(ue(.16,.1,.07,it(Ss,{rough:.4})),0,.76,0)),r=Math.ceil(t/2);for(let o=0;o<t;o++){let a=o<r?1:-1,l=o<r?o:o-r,c=o<r?r:t-r,h=x0("#2b2e37");h.position.set(-i/2+i/c*(l+.5),0,a*(.95/2+.12)),h.rotation.y=a>0?Math.PI:0,s.add(h)}return s},island({width:i=2,stools:t=3}){let e=rn(ot(Lt(i-.12,.88,.62,it("#39424f",{rough:.7}),{r:.015}),0,0,-.04),ot(Lt(i,.05,.86,it("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let n=0;n<t;n++){let s=-i/2+i/t*(n+.5);e.add(rn(ot(ue(.16,.16,.012,it(An,{rough:.4})),s,0,.62),ot(ue(.015,.015,.64,it(Ca,{rough:.3,metal:.8}),10),s,0,.62),ot(ue(.17,.15,.05,it("#c28a5a",{rough:.9})),s,.64,.62)))}return e},kitchen({width:i=3,upper:t=!0}){let e=it("#e4e1da",{rough:.6}),n=it("#b9b6ae"),s=Math.max(2,Math.round(i/.6)),r=rn(ot(Lt(i,.86,.6,e,{r:.008}),0,0,0),...io(i,.78,.06,.3,s,n),ot(Lt(i+.02,.04,.63,it("#33363d",{rough:.35}),{r:.008}),0,.86,.005),ot(Lt(.58,.012,.5,it("#0c0d10",{rough:.15}),{r:0}),-i/4,.9,0),ot(Lt(.5,.012,.38,it(Ca,{rough:.3,metal:.9}),{r:0}),i/4,.9,.02),ot(ue(.015,.015,.24,it(Ca,{rough:.25,metal:.9}),10),i/4,.9,-.22));return t&&r.add(ot(Lt(i,.72,.35,e,{r:.008}),0,1.48,-.125),...io(i,.66,1.51,.05,s,n),ot(Lt(.7,.1,.42,it("#2f3239",{rough:.4,metal:.4}),{r:.008}),-i/4,1.42,-.09)),r},fridge(){let i=it("#c5c9d0",{rough:.35,metal:.5});return rn(ot(Lt(.7,1.92,.68,i,{r:.025}),0,0,0),ot(Lt(.66,.008,.005,it("#7c8088"),{r:0}),0,1.25,.34),ot(Lt(.02,.5,.03,it("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),ot(Lt(.02,.4,.03,it("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:i=1.6,color:t="#7f8fb5"}){let n=it("#f1efea",{rough:1}),s=rn(ot(Lt(i+.1,.26,2.1+.04,it(Ra,{rough:.7}),{r:.03}),0,.04,0),ot(Lt(i+.16,1.02,.1,it(jc(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),ot(Lt(i,.2,2.1-.06,n,{r:.07}),0,.28,.02),ot(Lt(i+.05,.13,2.1*.63,it(t,{rough:1}),{r:.06}),0,.4,2.1*.17),ot(Lt(i+.06,.05,.3,it(jc(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(let r of[-1,1]){let o=ot(Lt(i/2-.14,.13,.42,n,{r:.06}),r*i/4,.46,-.6900000000000001);o.rotation.x=-.18,s.add(o)}return s},nightstand(){return rn(ot(Lt(.46,.44,.4,it(Ks,{rough:.6}),{r:.015}),0,.06,0),...Zi(.46,.4,.06,it(An),.06,.014),ot(Lt(.4,.006,.005,it(Ra),{r:0}),0,.28,.2))},dresser({width:i=1.3}){let t=rn(...Zi(i,.45,.1,it(An),.06,.015),ot(Lt(i,.74,.45,it(Ss,{rough:.6}),{r:.015}),0,.1,0),ot(ue(.09,.07,.18,it("#c9a15e",{rough:.4})),i/2-.3,.84,0));for(let e=1;e<3;e++)t.add(ot(Lt(i-.06,.006,.005,it("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:i=1.2}){let t=$i(Math.round(i*1e3)),e=[it("#3f7d52",{rough:.9}),it("#4f9462",{rough:.9}),it("#35694a",{rough:.9})],n=rn(ot(ue(.17,.12,.3,it("#d7d0c4",{rough:.8})),0,0,0),ot(ue(.15,.15,.02,it("#3a2c22",{rough:1})),0,.285,0),ot(ue(.015,.02,i*.55,it("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+i*5);for(let r=0;r<s;r++){let o=r/(s-1),a=.5+o*(i-.62),l=.28*Math.sin(Math.PI*(.25+o*.7)),c=t()*Math.PI*2,h=new vt(new Zo(.13+t()*.1,1),e[r%3]);h.position.set(Math.cos(c)*l*t(),a,Math.sin(c)*l*t()),h.scale.y=.75+t()*.3,n.add(h)}return n},vanity({width:i=1}){let t=new pe({color:"#b9c7dc",roughness:.12,metalness:.9});return rn(ot(Lt(i,.62,.48,it(Ks,{rough:.6}),{r:.012}),0,.2,0),...io(i,.56,.23,.24,2,it(Ra)),ot(Lt(i+.03,.04,.5,it(Ss,{rough:.25}),{r:.012}),0,.82,0),ot(ue(.19,.15,.1,it(Ss,{rough:.2})),0,.86,.02),ot(ue(.012,.012,.2,it(Ca,{rough:.2,metal:.9}),10),0,.86,-.18),ot(Lt(i*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return rn(ot(Lt(1.7,.56,.78,it(Ss,{rough:.25}),{r:.1}),0,0,0),ot(Lt(1.5,.02,.58,it("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),ot(ue(.014,.014,.2,it(Ca,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){let i=it(Ss,{rough:.25}),t=ot(ue(.19,.13,.4,i),0,0,.1);t.scale.z=1.25;let e=ot(ue(.2,.2,.03,i),0,.4,.1);return e.scale.z=1.25,rn(ot(Lt(.38,.78,.17,i,{r:.03}),0,0,-.24),t,e)},desk({width:i=1.4}){let t=x0("#2b2e37");return t.position.z=.5,t.rotation.y=Math.PI,rn(ot(Lt(i,.04,.65,it(Ks,{rough:.55}),{r:.012}),0,.72,0),...Zi(i,.65,.72,it(An),.06,.02),ot(Lt(.56,.34,.025,it(An,{rough:.3}),{r:.008}),0,.86,-.18),ot(Lt(.2,.1,.12,it(An),{r:.008}),0,.76,-.18),t)},wardrobe({width:i=1.6,height:t=2.1}){return rn(ot(Lt(i,t,.6,it(Ss,{rough:.6}),{r:.015}),0,0,0),...io(i,t-.08,.04,.3,Math.max(2,Math.round(i/.55)),it("#b9b6ae")))},bookshelf({width:i=1,height:t=1.8}){let e=$i(Math.round(i*100+t*7)),n=it(Ks,{rough:.6}),s=rn(ot(Lt(i,t,.04,n,{r:0}),0,0,-.14));for(let a of[-1,1])s.add(ot(Lt(.03,t,.32,n,{r:0}),a*(i/2-.015),0,0));let r=Math.round(t/.38),o=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=r;a++){let l=(t-.03)*(a/r);if(s.add(ot(Lt(i,.03,.32,n,{r:0}),0,l,0)),a===r)break;let c=-i/2+.06;for(;c<i/2-.12;){let h=.03+e()*.04,d=.2+e()*.1;s.add(ot(Lt(h,d,.2,it(o[Math.floor(e()*o.length)],{rough:.9}),{r:0}),c+h/2,l+.03,0)),c+=h+.004,e()<.12&&(c+=.12)}}return s},stairs({width:i=1,depth:t=2.8,height:e=2.9}){let n=Math.max(3,Math.round(e/.18)),s=e/n,r=t/n,o=it("#d9d4cb",{rough:.9}),a=it(Ks,{rough:.6}),l=new Zt;for(let f=0;f<n;f++){let m=t/2-r*(f+.5);l.add(ot(Lt(i,s*f+s-.03,r,o,{r:0}),0,0,m)),l.add(ot(Lt(i+.02,.03,r+.02,a,{r:.008}),0,s*(f+1)-.03,m))}let c=it(An,{rough:.5}),h=Math.atan2(e,t),d=Math.hypot(e,t),u=ot(Lt(.04,.04,d,c,{r:.015}),i/2-.03,e/2+.9,0);u.rotation.x=h,l.add(u);for(let f of[.1,.5,.9])l.add(ot(Lt(.025,.9,.025,c,{r:0}),i/2-.03,e*f,t/2-t*f));return l}},IT=Object.keys(v0);function y0(i){let t=i.width;switch(i.type){case"rug":return i.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,i.depth||2.8];default:return[.6,.6]}}function od(i){let t=new Zt;for(let e of i){let n=v0[e.type];if(!n||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}let s=n(e);s.position.set(e.pos[0],e.y||0,e.pos[1]),s.rotation.y=Ee.degToRad(e.rot||0);let r=s.userData.flat;s.traverse(o=>{o.isMesh&&(o.castShadow=!r,o.receiveShadow=!0)}),t.add(s)}return t}var Ia=[[2200,new Dt("#ff9438")],[3e3,new Dt("#ffbd7a")],[4200,new Dt("#ffe2c2")],[6500,new Dt("#dfe9ff")]];function o1(i,t=new Dt){let e=Math.min(6500,Math.max(2200,i));for(let n=0;n<Ia.length-1;n++){let[s,r]=Ia[n],[o,a]=Ia[n+1];if(e<=o)return t.copy(r).lerp(a,(e-s)/(o-s))}return t.copy(Ia[Ia.length-1][1])}function a1(i,t=new Dt){return i.color?t.set(i.color):o1(i.temp,t)}var Es="#23262e";function js(){return new pe({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function ad(i,t){let e=new ta(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=i,e.userData.canShadow=!0,e}function Qc(i,t,{shadow:e=!0,distance:n=0,x:s=0,z:r=0}={}){let o=new Wn(16777215,0,n,2);return o.position.set(s,t,r),e&&(o.castShadow=!0,o.shadow.mapSize.set(512,512),o.shadow.camera.near=.08,o.shadow.camera.far=9,o.shadow.bias=-.003,o.shadow.normalBias=.03,o.shadow.radius=4),o.userData.max=i,o.userData.canShadow=o.castShadow,o}var l1={ceiling(i,t){let e=i.y??t-.14;return{parts:[ot(ue(.012,.012,t-e-.05,it(Es),8),0,e+.05,0)],glow:[ot(ue(.27,.27,.055,js(),40),0,e,0)],lights:[ad(i.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(i,t){let e=i.y??1.8,n=new vt(new Be(.17,32,20),js());return n.position.set(0,e,0),{parts:[ot(ue(.006,.006,t-e-.15,it(Es),6),0,e+.15,0),ot(ue(.04,.05,.05,it(Es,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[n],lights:[ad(i.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(i,t){let e=i.y??t-.16,n=[-.32,0,.32].map(s=>ot(ue(.055,.045,.1,js(),20),s,e-.06,0));return{parts:[ot(Lt(.95,.03,.05,it(Es,{rough:.5}),{r:.01}),0,e+.05,0)],glow:n,lights:[ad(i.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(i){let t=ue(.14,.19,.3,js(),32);return{parts:[ot(ue(.15,.16,.025,it(Es,{rough:.4,metal:.5})),0,0,0),ot(ue(.011,.011,1.3,it(Es,{rough:.4,metal:.5}),8),0,.02,0)],glow:[ot(t,0,1.28,0)],lights:[Qc(i.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(i){let t=i.y??.5;return{parts:[ot(ue(.065,.075,.02,it(Es,{rough:.4,metal:.5})),0,t,0),ot(ue(.01,.01,.18,it(Es,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[ot(ue(.085,.125,.17,js(),28),0,t+.18,0)],lights:[Qc(i.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},outlet(i){let t=i.y??.13,e=it("#d8dbe2",{rough:.45}),n=ue(.062,.066,.06,it("#eceef2",{rough:.35}),32);n.rotation.x=Math.PI/2;let s=ue(.045,.045,.01,js(),32);return s.rotation.x=Math.PI/2,{parts:[ot(Lt(.16,.16,.016,e,{r:.02}),0,t-.08,.008),ot(n,0,t,.046)],glow:[ot(s,0,t,.078)],lights:[Qc(i.intensity??.08,t,{shadow:!1,distance:.9,z:.16})],hit:[.45,.45,.4,t]}},strip(i){let t=i.y??1,e=i.length??1,n=Math.max(1,Math.round(e/1)),s=[];for(let r=0;r<n;r++){let o=-e/2+e/n*(r+.5);s.push(Qc((i.intensity??1.6)/n,t,{shadow:!1,distance:3.2,x:o,z:.05}))}return{parts:[],glow:[ot(Lt(e,.022,.022,js(),{r:.008}),0,t-.011,0)],lights:s,hit:[e+.2,.4,.4,t]}}},_0=new Dt,th=class{constructor(t,e){this.cfg=t,this.id=t.id;let n=l1[t.outlet?"outlet":t.type](t,e),[s,r]=t.mount?.pos??t.pos;this.group=new Zt,this.group.position.set(s,0,r),this.group.rotation.y=Ee.degToRad(t.mount?.rot??t.rot??0),this.model=new Zt,this.pivotY=n.hit[3],this.model.position.y=this.pivotY;for(let h of[...n.parts,...n.glow])h.position.y-=this.pivotY,h.castShadow=!1,h.receiveShadow=!1,this.model.add(h);this.group.add(this.model),this.glow=n.glow.map(h=>h.material),this.lights=n.lights;for(let h of this.lights)this.group.add(h),h.target&&this.group.add(h.target);let[o,a,l,c]=n.hit;this.hit=new vt(new ye(o,a,l),new Pe),this.hit.position.y=c,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Dt("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:n=0}={}){let s=this.cfg.capabilities.includes("brightness");this.goal=t.on?s?t.brightness:1:0,this.cfg.outlet?this.goalColor.set("#62f0a2"):a1(t,this.goalColor),this.delay=n,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}update(t){if(this.delay>0)return this.delay-=t,!0;let e=1-Math.exp(-t*(this.goal>this.level?7:5)),n=this.goal-this.level,s=this.hoverGoal-this.hover,r=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(n)>.002||Math.abs(s)>.004||r>.004||this.pulse>.004?(this.level+=n*e,this.hover+=s*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){let t=Math.pow(this.level,1.5);for(let s of this.lights)s.intensity=s.userData.max*t,s.color.copy(this.color);let e=this.level>.001?.8+1.7*Math.pow(this.level,.7):0;for(let s of this.glow)s.emissive.copy(this.color),s.emissiveIntensity=e+this.hover*.5,this.level<.001&&s.emissive.copy(_0.set("#5b6b93")),s.color.copy(_0.set("#8d8f96")).lerp(this.color,Math.min(1,this.level*2));let n=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(n)}};var b0=new $e,eh=new I,so=class extends ea{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new ne(t,3)),this.setAttribute("uv",new ne(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new xs(e,6,1);return this.setAttribute("instanceStart",new jn(n,3,0)),this.setAttribute("instanceEnd",new jn(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new xs(e,6,1);return this.setAttribute("instanceColorStart",new jn(n,3,0)),this.setAttribute("instanceColorEnd",new jn(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Ko(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $e);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),b0.setFromBufferAttribute(e),this.boundingBox.union(b0))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)eh.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(eh)),eh.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(eh));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Xt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Et},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Ln.line={uniforms:si.merge([Xt.common,Xt.fog,Xt.line]),vertexShader:`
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
		`};var ro=class extends ze{constructor(t){super({type:"LineMaterial",uniforms:si.clone(Ln.line.uniforms),vertexShader:Ln.line.vertexShader,fragmentShader:Ln.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var ld=new Ie,M0=new I,w0=new I,_n=new Ie,bn=new Ie,Ai=new Ie,cd=new I,hd=new Se,Mn=new ia,S0=new I,nh=new $e,ih=new Dn,Ri=new Ie,Ci,Qs;function E0(i,t,e){return Ri.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Ri.multiplyScalar(1/Ri.w),Ri.x=Qs/e.width,Ri.y=Qs/e.height,Ri.applyMatrix4(i.projectionMatrixInverse),Ri.multiplyScalar(1/Ri.w),Math.abs(Math.max(Ri.x,Ri.y))}function c1(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,l=o;a<l;a++){Mn.start.fromBufferAttribute(s,a),Mn.end.fromBufferAttribute(r,a),Mn.applyMatrix4(e);let c=new I,h=new I;Ci.distanceSqToSegment(Mn.start,Mn.end,h,c),h.distanceTo(c)<Qs*.5&&t.push({point:h,pointOnLine:c,distance:Ci.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function h1(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),d=-t.near;Ci.at(1,Ai),Ai.w=1,Ai.applyMatrix4(t.matrixWorldInverse),Ai.applyMatrix4(n),Ai.multiplyScalar(1/Ai.w),Ai.x*=r.x/2,Ai.y*=r.y/2,Ai.z=0,cd.copy(Ai),hd.multiplyMatrices(t.matrixWorldInverse,o);for(let u=0,f=h;u<f;u++){if(_n.fromBufferAttribute(l,u),bn.fromBufferAttribute(c,u),_n.w=1,bn.w=1,_n.applyMatrix4(hd),bn.applyMatrix4(hd),_n.z>d&&bn.z>d)continue;if(_n.z>d){let b=_n.z-bn.z,_=(_n.z-d)/b;_n.lerp(bn,_)}else if(bn.z>d){let b=bn.z-_n.z,_=(bn.z-d)/b;bn.lerp(_n,_)}_n.applyMatrix4(n),bn.applyMatrix4(n),_n.multiplyScalar(1/_n.w),bn.multiplyScalar(1/bn.w),_n.x*=r.x/2,_n.y*=r.y/2,bn.x*=r.x/2,bn.y*=r.y/2,Mn.start.copy(_n),Mn.start.z=0,Mn.end.copy(bn),Mn.end.z=0;let M=Mn.closestPointToPointParameter(cd,!0);Mn.at(M,S0);let p=Ee.lerp(_n.z,bn.z,M),x=p>=-1&&p<=1,y=cd.distanceTo(S0)<Qs*.5;if(x&&y){Mn.start.fromBufferAttribute(l,u),Mn.end.fromBufferAttribute(c,u),Mn.start.applyMatrix4(o),Mn.end.applyMatrix4(o);let b=new I,_=new I;Ci.distanceSqToSegment(Mn.start,Mn.end,_,b),e.push({point:_,pointOnLine:b,distance:Ci.origin.distanceTo(_),object:i,face:null,faceIndex:u,uv:null,uv1:null})}}}var sh=class extends vt{constructor(t=new so,e=new ro({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)M0.fromBufferAttribute(e,o),w0.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+M0.distanceTo(w0);let r=new xs(s,2,1);return t.setAttribute("instanceDistanceStart",new jn(r,1,0)),t.setAttribute("instanceDistanceEnd",new jn(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Ci=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;Qs=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),ih.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=Qs*.5;else{let d=Math.max(s.near,ih.distanceToPoint(Ci.origin));c=E0(s,d,l.resolution)}if(ih.radius+=c,Ci.intersectsSphere(ih)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),nh.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=Qs*.5;else{let d=Math.max(s.near,nh.distanceToPoint(Ci.origin));h=E0(s,d,l.resolution)}nh.expandByScalar(h),Ci.intersectsBox(nh)!==!1&&(n?c1(this,e):h1(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(ld),this.material.uniforms.resolution.value.set(ld.z,ld.w))}};var ud={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},dd={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},u1={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},d1={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},rh=72,f1=2.5,p1=.02,oh=class{constructor(t){this.cfg=t,this.id=t.id,this.group=new Zt,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=d1[t.wall];let e=new Zt;e.position.z=.1+.105;let n=it("#f3f4f6",{rough:.35});this.led=new pe({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=Lt(.8,.012,.075,it("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Zt,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),e.add(ot(Lt(.94,.29,.21,n,{r:.05}),0,-.145,0),ot(Lt(.82,.03,.09,it("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),ot(Lt(.9,.004,.006,it("#c9ccd2"),{r:0}),0,.02,.105),ot(Lt(.085,.022,.006,this.led,{r:.003}),.34,-.06,.105),this.flapPivot),e.traverse(r=>{r.isMesh&&(r.castShadow=!0,r.receiveShadow=!0)}),this.group.add(e),this.body=e,this.wash=new Wn(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);let s=new so;s.setPositions(new Float32Array(rh*6)),s.setColors(new Float32Array(rh*6)),this.flowPos=s.attributes.instanceStart.data,this.flowCol=s.attributes.instanceColorStart.data,this.flowPos.setUsage(kc),this.flowCol.setUsage(kc),this.flow=new sh(s,new ro({linewidth:2.4,vertexColors:!0,blending:Xn,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=p1-(t.y+this.flow.position.y),this.flow.visible=!1,this.group.add(this.flow),this.seeds=Array.from({length:rh},(r,o)=>({phase:o*.618034%1,u:o*.381966%1*2-1,speed:.8+o*.7548%1*.5,wobble:o*2.399%(Math.PI*2)})),this.hit=new vt(new ye(1.2,.6,.6),new Pe),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Dt(ud.cool),this.goalColor=this.color.clone(),this.speed=dd.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.goalColor.set(ud[t.mode]||ud.cool),this.speed=dd[t.fan]??dd.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;let e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:u1[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=Ee.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);let n=this.power>.004;return this.flow.visible=n,n&&this.writeFlow(),n||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){let t=this.flowPos,e=this.flowCol,n=Ee.degToRad(this.angle),s=Math.sin(n),r=Math.cos(n),{r:o,g:a,b:l}=this.color,c=(h,d,u,f)=>{let m=f1*d,M=.36+.5*d,p=Math.sin(this.clock*1.6+h.wobble+d*5)*.035*d,x=-s*m-.35*d*d,y=Math.max(0,this.floorY-x);u[f]=h.u*(M+y*.5)+p,u[f+1]=x+y,u[f+2]=r*m+y*.6};for(let h=0;h<rh;h++){let d=this.seeds[h],u=(d.phase+this.clock*this.speed*d.speed)%1,f=Math.max(0,u-.085);c(d,u,t.array,h*6),c(d,f,t.array,h*6+3);let m=Math.pow(Math.sin(Math.PI*u),.7)*this.power*1.25;e.array[h*6]=o*m,e.array[h*6+1]=a*m,e.array[h*6+2]=l*m,e.array[h*6+3]=o*m*.1,e.array[h*6+4]=a*m*.1,e.array[h*6+5]=l*m*.1}t.needsUpdate=!0,e.needsUpdate=!0}};var m1={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},La=Ee.degToRad,Pa={rec:new Dt("#ff4157"),live:new Dt("#4fa8ff"),off:new Dt("#000000")},T0=3.2,ah=class{constructor(t){this.cfg=t,this.id=t.id,this.group=new Zt,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=m1[t.wall];let e=it("#eef0f3",{rough:.32}),n=it("#14161b",{rough:.5}),s=new Zt;s.position.z=.1,s.add(ot(Lt(.09,.12,.016,e,{r:.006}),0,-.06,.008),ot(Lt(.03,.03,.1,e,{r:.008}),0,-.015,.06)),this.group.add(s),this.yaw=new Zt,this.yaw.position.set(0,0,.1+.11),this.pitch=new Zt,this.yaw.add(this.pitch);let r=Lt(.1,.085,.15,e,{r:.03});r.position.set(0,-.0425,0);let o=Lt(.11,.014,.07,e,{r:.006});o.position.set(0,.035,.045);let a=ue(.033,.033,.012,n,32);a.rotation.x=Math.PI/2,a.position.set(0,0,.075),this.glass=new pe({color:"#0b1020",roughness:.08,metalness:.6,emissive:"#0d2a5c",emissiveIntensity:.4});let l=ue(.019,.019,.006,this.glass,28);l.rotation.x=Math.PI/2,l.position.set(0,0,.082),this.led=new pe({color:"#202228",emissive:"#000000",roughness:.4});let c=new vt(new Be(.006,12,8),this.led);c.position.set(.034,.024,.076),this.pitch.add(r,o,a,l,c),this.yaw.add(ot(Lt(.034,.03,.034,e,{r:.01}),0,.02,-.06)),this.group.add(this.yaw),this.group.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),this.cone=g1(t.fov,16/9),this.cone.visible=!1,this.pitch.add(this.cone),this.hit=new vt(new ye(.42,.36,.5),new Pe),this.hit.position.set(0,-.04,.3),this.hit.visible=!1,this.hit.userData={kind:"camera",id:t.id},this.group.add(this.hit),this.aim={yaw:0,pitch:0},this.goal={yaw:0,pitch:0},this.ledColor=Pa.off.clone(),this.ledGoal=Pa.off.clone(),this.blink=0,this.hover=0,this.hoverGoal=0,this.coneLevel=0,this.coneGoal=0,this.recording=!1}anchor(t){return t.set(0,.08,.25).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1}={}){let n=this.cfg;this.goal.yaw=t.on?La(n.aim+(t.pan||0)):0,this.goal.pitch=t.on?La(n.tilt+(t.tiltBy||0)):La(82),this.recording=t.on&&t.record,this.ledGoal.copy(!t.on||!t.led||t.online===!1?Pa.off:t.record?Pa.rec:Pa.live),e&&(this.aim.yaw=this.goal.yaw,this.aim.pitch=this.goal.pitch,this.ledColor.copy(this.ledGoal))}showCone(t){this.coneGoal=t?1:0}update(t){let e=1-Math.exp(-t*5);this.aim.yaw+=(this.goal.yaw-this.aim.yaw)*e,this.aim.pitch+=(this.goal.pitch-this.aim.pitch)*e,this.yaw.rotation.y=this.aim.yaw,this.pitch.rotation.x=this.aim.pitch,this.ledColor.lerp(this.ledGoal,1-Math.exp(-t*8)),this.blink+=t;let n=this.recording?.55+.45*Math.sin(this.blink*3.2):1;return this.led.emissive.copy(this.ledColor),this.led.emissiveIntensity=3*n,this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.yaw.scale.setScalar(1+this.hover*.12),this.coneLevel+=(this.coneGoal-this.coneLevel)*(1-Math.exp(-t*6)),this.cone.visible=this.coneLevel>.01,this.cone.visible&&(this.cone.userData.fill.opacity=.09*this.coneLevel,this.cone.userData.edges.opacity=.5*this.coneLevel),Math.abs(this.goal.yaw-this.aim.yaw)+Math.abs(this.goal.pitch-this.aim.pitch)>.001||Math.abs(this.hoverGoal-this.hover)>.004||Math.abs(this.coneGoal-this.coneLevel)>.004||this.recording&&this.coneLevel>.5}lens(t){this.group.updateWorldMatrix(!0,!0),t.position.set(0,0,.09).applyMatrix4(this.pitch.matrixWorld);let e=new I(0,0,1).applyMatrix4(this.pitch.matrixWorld);return t.up.set(0,1,0),t.lookAt(e),t}};function g1(i,t){let e=Math.tan(La(i/2))*T0,n=e/t,s=[0,0,.08],r=[[-e,n],[e,n],[e,-n],[-e,-n]].map(([f,m])=>[f,m,T0]),o=[];for(let f=0;f<4;f++)o.push(...s,...r[f],...r[(f+1)%4]);let a=new ve;a.setAttribute("position",new ne(o,3));let l=new Pe({color:"#7cc4ff",transparent:!0,opacity:0,depthWrite:!1,side:En,toneMapped:!1}),c=[];for(let f=0;f<4;f++)c.push(...s,...r[f],...r[f],...r[(f+1)%4]);let h=new ve;h.setAttribute("position",new ne(c,3));let d=new Qn({color:"#9fd4ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),u=new Zt;return u.add(new vt(a,l),new ui(h,d)),u.userData={fill:l,edges:d},u.traverse(f=>{f.castShadow=!1,f.receiveShadow=!1,f.raycast=()=>{}}),u}var A0=(i,t)=>Ee.radToDeg(2*Math.atan(Math.tan(La(i/2))/t));var lh={multi:["#ff3045","#ffb21f","#2fd85c","#2f7bff","#ff4fd2"],warm:["#ffb056","#ffc078","#ffa645"],cool:["#eef3ff","#dfe8ff"],blue:["#2f6dff","#4f86ff"],icy:["#eaf4ff","#5aa8ff"],red:["#ff2b3a","#ff4250"],green:["#22df5e","#3ce872"],purple:["#9d4dff","#b56bff"]};function R0(i,t){let e=t.map(n=>i.rooms.find(s=>s.id===n)).filter(Boolean).reduce((n,s)=>n+s.w*s.d,0);return Math.max(20,e*4.2)}var tr=Math.PI*2,Da=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,x1=i=>[...String(i)].reduce((t,e)=>Math.imul(t^e.charCodeAt(0),16777619),2166136261),v1={green:{base:"#1d5a34",tip:"#2f7f47",rough:.85,metal:0},blue:{base:"#2e5a63",tip:"#6f9ea2",rough:.8,metal:0},frosted:{base:"#25603b",tip:"#eef4f6",rough:.9,metal:0},white:{base:"#c9d3da",tip:"#f4f7fa",rough:.75,metal:0},silver:{base:"#8c97a3",tip:"#d6dde4",rough:.35,metal:.55},gold:{base:"#8a6a2a",tip:"#e0bd62",rough:.35,metal:.55}},y1={classic:["#c8102e","#d9a520","#b0101f"],silver:["#c6ccd4","#3466d6","#eef1f5"],candy:["#e0202f","#f5f5f5"],rainbow:["#e53935","#fdd835","#43a047","#1e88e5","#8e24aa"],none:[]},_1={classic:{tiers:5,flare:1.06,droop:.05},slim:{tiers:7,flare:1.02,droop:.035},full:{tiers:4,flare:1.14,droop:.07}},b1=new Be(1,10,8),C0=new Dt("#3a3f4c"),ch=new Dt;function M1(i,t,e,n,s,r){switch(i){case"twinkle":{let o=.5+.5*Math.sin(n*(1.3+s*2.2)+s*40);return .28+.72*o*o*o}case"chase":return .18+.82*(.5+.5*Math.cos(tr*(t/Math.max(1,e)*6-n*.55)))**4;case"fade":return .18+.82*(.5+.5*Math.sin(n*1.25-r*2.1));default:return 1}}var hh=class{constructor(t){this.cfg=t,this.id=t.id,this.rand=$i(x1(t.id)),this.group=new Zt,this.model=new Zt,this.group.add(this.model),this.lights=[],this.glows=[],this.level=0,this.goal=0,this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.time=this.rand()*100,this.palette=t.festive.lights,this.effect=t.festive.effect,this.brightness=1}bulbs(t,e){let n=t.length/3,s=new as(b1,new Pe({color:"#ffffff"}),n),r=new Se;for(let o=0;o<n;o++)r.makeScale(e,e,e).setPosition(t[o*3],t[o*3+1],t[o*3+2]),s.setMatrixAt(o,r),s.setColorAt(o,C0);s.frustumCulled=!1,s.castShadow=s.receiveShadow=!1,this.bulbMesh=s,this.phases=Float32Array.from({length:n},()=>this.rand()),this.model.add(s),this.paint()}hitBox(t,e,n,s){this.pivotY=s,this.hit=new vt(new ye(t,e,n),new Pe),this.hit.position.y=s,this.hit.visible=!1,this.hit.userData={kind:"light",id:this.cfg.id},this.group.add(this.hit)}room(t,e,n,s,r){let o=new Wn(16777215,0,e,2);o.position.set(n,s,r),o.userData.max=t,o.userData.canShadow=!1,this.lights.push(o),this.group.add(o)}anchor(t){return t.set(0,(this.pivotY??1)+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:n=0}={}){let s=this.cfg.capabilities.includes("brightness");this.goal=t.on?1:0,this.brightness=s?t.brightness:1;let r=lh[t.palette]?t.palette:this.cfg.festive.lights,o=t.effect||this.cfg.festive.effect,a=r!==this.palette||o!==this.effect;this.palette=r,this.effect=o,this.delay=n,e?(this.level=this.goal,this.write()):a&&this.paint()}bump(){this.pulse=1}get animating(){return this.level>.01&&this.effect!=="steady"&&!Da()}update(t){if(this.time+=t,this.delay>0)return this.delay-=t,!0;let e=this.goal-this.level,n=this.hoverGoal-this.hover;return Math.abs(e)>.002||Math.abs(n)>.004||this.pulse>.004?(this.level+=e*(1-Math.exp(-t*(this.goal>this.level?6:4.5))),this.hover+=n*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.write(),!0):(this.animating&&this.paint(),!1)}write(){this.paint();let t=1+this.hover*.05+Math.sin(this.pulse*Math.PI)*.06;this.model.scale.setScalar(t)}paint(){let t=this.bulbMesh;if(!t)return;let e=lh[this.palette]||lh.warm,n=t.count,s=Math.pow(this.level,1.3)*(.35+.65*this.brightness),r=Da()?"steady":this.effect,o=0;for(let c=0;c<n;c++){let h=c%e.length;ch.set(e[h]);let d=s>.001?M1(r,c,n,this.time,this.phases[c],h):0;o+=d;let u=s*d*3.2;t.setColorAt(c,ch.multiplyScalar(u+.16).add(C0.clone().multiplyScalar(.55*(1-Math.min(1,u)))))}t.instanceColor.needsUpdate=!0;let a=e.reduce((c,h)=>c.add(ch.set(h)),new Dt(0,0,0)).multiplyScalar(1/e.length),l=n?.55+.45*(o/n):1;for(let c of this.lights)c.color.copy(a),c.intensity=c.userData.max*s*l;for(let c of this.glows)c.emissiveIntensity=.15+2.4*s}};function md(i,t,e,n,s,r){let a=new He(t,i,e,36,2,!0),l=a.attributes.position,c=[],h=new Dt(s.base),d=new Dt(s.tip),u=new Dt;for(let f=0;f<l.count;f++){let m=l.getX(f),M=l.getY(f),p=l.getZ(f),x=Math.atan2(p,m),y=M<-e/2+1e-4,b=Math.abs(M)<1e-4,_=Math.hypot(m,p),w=M;if(y){let g=Math.round((x+Math.PI)/tr*18*2)%2;_*=g?1+r()*.06:.8,w=M-(g?n*(.7+r()*.6):-n*.4)}else b&&(_*=1.04+r()*.05);l.setXYZ(f,Math.cos(x)*_,w,Math.sin(x)*_);let S=y?1:b?.45:.1;u.copy(h).lerp(d,S*(.75+r()*.25)),c.push(u.r,u.g,u.b)}return a.setAttribute("color",new ne(c,3)),a.computeVertexNormals(),a}function w1(i){let t=new ti;for(let n=0;n<10;n++){let s=Math.PI/2+n*Math.PI/5,r=n%2?i*.45:i;n?t.lineTo(Math.cos(s)*r,Math.sin(s)*r):t.moveTo(Math.cos(s)*r,Math.sin(s)*r)}let e=new Wi(t,{depth:i*.22,bevelEnabled:!0,bevelSize:i*.06,bevelThickness:i*.06,bevelSegments:1});return e.translate(0,0,-i*.11),e}var fd=class extends hh{constructor(t){super(t);let e=t.festive,n=e.height,s=e.width/2,r=this.rand;this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=Ee.degToRad(t.rot||0);let o=e.style==="spiral"?0:Math.max(.08,n*.1),a=o*.75,l=n*(e.topper==="none"?.99:.93),c=l-a,h=[],d=u=>s*Math.max(0,1-(u-a)/c);if(e.style==="spiral"){let u=it("#1d2a22",{rough:.5,metal:.4});this.model.add(ot(ue(.012,.016,l,u,8),0,0,0)),this.model.add(ot(ue(s*.35,s*.4,.025,it("#22262e",{rough:.5,metal:.5})),0,0,0));let f=Math.round(n*3.2)+3,m=[];for(let p=0;p<=240;p++){let x=p/240,y=x*f*tr,b=s*(1-x)+.01;m.push(new I(Math.cos(y)*b,.04+x*(l-.04),Math.sin(y)*b))}this.model.add(new vt(new Vs(new us(m),360,.006,5),u));let M=Math.round(Math.min(220,Math.max(60,n*95)));for(let p=0;p<M;p++){let x=(p+.5)/M,y=x*f*tr,b=s*(1-x)+.018;h.push(Math.cos(y)*b,.04+x*(l-.04),Math.sin(y)*b)}d=()=>0}else{let u=_1[e.style],f=v1[e.color],m=new pe({vertexColors:!0,flatShading:!0,roughness:f.rough,metalness:f.metal,side:En});this.model.add(ot(ue(.03+s*.05,.04+s*.06,o+.05,it("#5a3a22",{rough:.9}),10),0,0,0));let M=[],p=c/u.tiers*1.7;for(let S=0;S<u.tiers;S++){let g=a+(c-p*.55)*(S/Math.max(1,u.tiers-1))*(S===u.tiers-1?1:.98),v=Math.min(l,g+p),A=d(g)*u.flare,R=Math.max(.012,d(v)*.35);M.push({yb:g,yt:v,rb:A,rt:R});let L=new vt(md(A,R,v-g,u.droop*n*.35,f,r),m);L.position.y=(g+v)/2,L.rotation.y=r()*tr,L.castShadow=!0,L.receiveShadow=!0,this.model.add(L)}d=S=>M.reduce((g,v)=>S<v.yb||S>v.yt?g:Math.max(g,v.rb+(v.rt-v.rb)*((S-v.yb)/(v.yt-v.yb))),0);let x=Math.round(n*2.6)+3,y=Math.round(Math.min(200,Math.max(45,n*70)));for(let S=0;S<y;S++){let g=(S+.5)/y,v=a+.03+g*(c*.94),A=g*x*tr+(r()-.5)*.35,R=d(v)*(.86+r()*.12)+.01;h.push(Math.cos(A)*R,v,Math.sin(A)*R)}let b=y1[e.ornaments];if(b.length){let S=Math.round(Math.min(70,Math.max(10,n*17))),g=new as(new Be(1,14,10),new pe({roughness:.22,metalness:.65}),S),v=new Se;for(let A=0;A<S;A++){let R=M[Math.floor(r()*M.length*.999)],L=R.yb+(R.yt-R.yb)*(.04+r()*.32),D=r()*tr,U=d(L)*.93,N=(.022+r()*.016)*Math.min(1.4,Math.max(.8,n/1.8));v.makeScale(N,N,N).setPosition(Math.cos(D)*U,L-N,Math.sin(D)*U),g.setMatrixAt(A,v),g.setColorAt(A,ch.set(b[A%b.length]))}g.castShadow=!0,this.model.add(g)}let _=new vt(new zs(s*.62+.1,32),it("#7d1820",{rough:.95}));_.rotation.x=-Math.PI/2,_.position.y=.006;let w=new vt(new Hs(s*.62+.08,s*.62+.13,40),it("#eef0f2",{rough:.95}));w.rotation.x=-Math.PI/2,w.position.y=.008,_.receiveShadow=w.receiveShadow=!0,this.model.add(_,w)}if(e.gifts&&this.model.add(S1(s,n,r)),e.topper!=="none"){let u=.06+n*.025,f=e.topper==="star",m=new pe({color:f?"#e8b93c":"#e9f3ff",roughness:.3,metalness:f?.6:.2,emissive:f?"#ffb92e":"#9fd0ff",emissiveIntensity:.15});this.glows.push(m);let M=new Zt;if(f)M.add(new vt(w1(u),m));else for(let p=0;p<3;p++){let x=new vt(new ye(u*2,u*.16,u*.08),m);x.rotation.z=p*Math.PI/3,M.add(x);for(let y of[-1,1])for(let b of[-1,1]){let _=new vt(new ye(u*.5,u*.1,u*.06),m),w=p*Math.PI/3,S=y*u*.62;_.position.set(Math.cos(w)*S,Math.sin(w)*S,0),_.rotation.z=w+b*Math.PI/4,M.add(_)}}M.position.y=l+u*.95,this.model.add(M)}this.bulbs(h,e.style==="spiral"?.015:.017+n*.002),this.room(2.6,3.6,0,n*.5,.25+s*.4),this.hitBox(Math.max(.5,e.width),n+.1,Math.max(.5,e.width),n/2)}};function S1(i,t,e){let n=new Zt,s=[["#b3202c","#e8c05a"],["#1f6b45","#d32f3a"],["#2e4fa8","#e6e9ee"],["#e8e1d0","#b3202c"],["#6c2a8a","#e8c05a"]],r=3+Math.floor(e()*3);for(let o=0;o<r;o++){let[a,l]=s[(o+Math.floor(e()*5))%s.length],c=.14+e()*.14,h=.1+e()*.12,d=.14+e()*.12,u=new Zt,f=it(a,{rough:.6}),m=it(l,{rough:.35,metal:.2});u.add(Lt(c,h,d,f,{r:.008})),u.add(Lt(c+.004,h+.004,.025,m,{r:0}),Lt(.025,h+.004,d+.004,m,{r:0}));let M=new vt(new Vn(.022,.008,6,12),m);M.position.y=h+.01,M.rotation.y=e()*Math.PI,u.add(M);let p=Math.PI/2+(o-(r-1)/2)*.85+(e()-.5)*.3,x=i*.75+.08+e()*.08;u.position.set(Math.cos(p)*x,.008,Math.sin(p)*x),u.rotation.y=e()*Math.PI,u.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)}),n.add(u)}return t<.9&&n.scale.setScalar(.7),n}var pd=class extends hh{constructor(t,e){super(t);let n=t.festive,s=n.length,[r,o]=t.mount?.pos??t.pos;this.group.position.set(r,0,o),this.group.rotation.y=Ee.degToRad(t.mount?.rot??t.rot??0);let a=t.y??e-.12,l=.03,c=[],h=[];if(n.style==="curtain"){let m=Math.max(3,Math.round(s/.14));for(let M=0;M<m;M++){let p=-s/2+s*(M+.5)/m,x=n.drop*(.72+.28*(M*7%5)/4);h.push(p,a,l,p,a-x,l);for(let y=a-.06;y>a-x;y-=.1)c.push(p+(this.rand()-.5)*.01,y,l+.005)}h.push(-s/2,a,l,s/2,a,l),this.hitBox(s+.2,n.drop+.15,.3,a-n.drop/2)}else{let m=Math.max(1,Math.round(s/.7)),M=n.style==="swag"?Math.min(.22,s/m*.28):.015,p=b=>{let _=b*m%1;return a-M*4*_*(1-_)},x=n.style==="swag"?.075:.085,y=Math.max(6,Math.round(s*(n.style==="swag"?1.15:1)/x));for(let b=0;b<=80;b++){let _=b/80;h.push(-s/2+s*_,p(_),l),b&&b<80&&h.push(-s/2+s*_,p(_),l)}for(let b=0;b<y;b++){let _=(b+.5)/y;c.push(-s/2+s*_,p(_)-.02,l+.008)}this.hitBox(s+.2,.45,.3,a-.15)}let d=new ui(new ve().setAttribute("position",new ne(h,3)),new Qn({color:"#1e3324"}));this.model.add(d),this.bulbs(c,.016);let u=n.style==="curtain"?a-n.drop/2:a-.25,f=Math.max(1,Math.round(s/2.4));for(let m=0;m<f;m++)this.room(1.4/Math.sqrt(f),2.4,-s/2+s*(m+.5)/f,u,.3)}};function I0(i,t){return i.festive.kind==="tree"?new fd(i):new pd(i,t)}function uh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ve,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=P0(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let M=0;M<o[h].length;++M)f.push(o[h][M][u]);let m=P0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function P0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new De(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){let M=h.getComponent(u,m);a.setComponent(u+d,m,M)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var er=Math.PI*2,gd=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)},E1=i=>{let t=Math.min(1,Math.max(0,i))-1;return 1+t*t*(2.6*t+1.6)},Na=null;function fh(){if(Na)return Na;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Na=new ln(i),Na.colorSpace=Ze,Na}var dh=new Et;function F0(i,t){return i.getDrawingBufferSize(dh),dh.y/(2*Math.tan(Ee.degToRad(t.fov)/2))}var T1=`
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
`,A1=`
  uniform sampler2D map;
  varying float vAlpha;
  void main() {
    float a = texture2D(map, gl_PointCoord).a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(0.93, 0.96, 1.0, a);
  }
`;function R1(i,t){let e=i.x1-i.x0,n=i.z1-i.z0,s=i.y1-i.y0,r=Math.round(Math.min(4200,Math.max(1500,e*n*s*1.25))),o=new Float32Array(r*3),a=new Float32Array(r),l=new Float32Array(r),c=new Float32Array(r);for(let f=0;f<r;f++){o[f*3]=i.x0+t()*e,o[f*3+1]=i.y0+t()*s,o[f*3+2]=i.z0+t()*n;let m=t();l[f]=m<.72?.028+t()*.018:m<.95?.05+t()*.02:.08+t()*.04,a[f]=(.35+t()*.35)*(l[f]>.07?.7:1),c[f]=t()}let h=new ve().setAttribute("position",new De(o,3)).setAttribute("speed",new De(a,1)).setAttribute("size",new De(l,1)).setAttribute("phase",new De(c,1)),d={map:{value:fh()},time:{value:0},scale:{value:800},opacity:{value:0},wind:{value:.12},sway:{value:1},roofY:{value:3},area:{value:new Ie(i.x0,i.z0,e,n)},column:{value:new Et(i.y0,s)},roof:{value:new Ie}},u=new ls(h,new ze({uniforms:d,vertexShader:T1,fragmentShader:A1,transparent:!0,depthWrite:!1}));return u.frustumCulled=!1,u.onBeforeRender=(f,m,M)=>{d.scale.value=F0(f,M)},{points:u,uniforms:d}}var C1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,I1=`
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
`;function P1(i,t,e){let s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d");r.fillStyle="#ffffff",r.fillRect(0,0,512,512);for(let M=0;M<70;M++){let p=e()*512,x=e()*512,y=20+e()*70,b=r.createRadialGradient(p,x,0,p,x,y);b.addColorStop(0,`rgba(170,190,220,${.1+e()*.12})`),b.addColorStop(1,"rgba(170,190,220,0)"),r.fillStyle=b,r.fillRect(p-y,x-y,y*2,y*2)}let o=512/(2*i);for(let[M,p,x]of t){let y=256+M*o,b=512/2+p*o,_=x*o,w=r.createRadialGradient(y,b,0,y,b,_);w.addColorStop(0,"rgba(80,100,140,0.45)"),w.addColorStop(.55,"rgba(90,110,150,0.25)"),w.addColorStop(1,"rgba(90,110,150,0)"),r.fillStyle=w,r.fillRect(y-_,b-_,_*2,_*2)}let a=new ln(s);a.colorSpace=Ze;let l=document.createElement("canvas");l.width=l.height=256;let c=l.getContext("2d"),h=c.createRadialGradient(128,128,20,128,128,128);h.addColorStop(0,"#ffffff"),h.addColorStop(.6,"#ffffff"),h.addColorStop(1,"#000000"),c.fillStyle=h,c.fillRect(0,0,256,256);let d=new ln(l),u={map:{value:a},alphaMap:{value:d},opacity:{value:0},light:{value:new I(1,1,1)},glow:{value:L1("#2a3a5c",.9)}},f=new ze({uniforms:u,vertexShader:C1,fragmentShader:I1,transparent:!0,depthWrite:!1}),m=new vt(new zs(i,64),f);return m.rotation.x=-Math.PI/2,{mesh:m,uniforms:u,albedo:new Dt("#e3eaf5")}}function L1(i,t=1){let e=new Dt(i).multiplyScalar(t);return new I(e.r,e.g,e.b)}var D1=`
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
`,N1=`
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
`;function L0(i){return new ze({uniforms:{...i,growth:{value:1},rising:{value:1},still:{value:1}},vertexShader:D1,fragmentShader:N1,side:En})}function vd(i,{foot:t=i.position,delay:e=0,flat:n=!1,local:s=!1,skip:r=[]}={}){i.updateMatrixWorld(!0);let o=s?i.matrixWorld.clone().invert():i.parent?i.parent.matrixWorld.clone().invert():new Se,a=[t.x,t.y,t.z,e],l=(d,u)=>{let f=new Float32Array(d*u.length);for(let m=0;m<f.length;m++)f[m]=u[m%u.length];return f},c=[],h=d=>{if(!r.includes(d)){if(d.isMesh){let u=d.geometry.index?d.geometry.toNonIndexed():d.geometry.clone();for(let p of Object.keys(u.attributes))["position","normal","color"].includes(p)||u.deleteAttribute(p);u.applyMatrix4(new Se().multiplyMatrices(o,d.matrixWorld)),(n||!u.attributes.normal)&&u.computeVertexNormals();let f=u.attributes.position.count,m=d.material;u.attributes.color||u.setAttribute("color",new De(l(f,m.color.clone().multiplyScalar(1-(m.metalness||0)*.55).toArray()),3));let M=m.emissive?m.emissive.clone().multiplyScalar(m.emissiveIntensity??1):new Dt(0);u.setAttribute("glow",new De(l(f,M.toArray()),3)),u.setAttribute("grow",new De(l(f,a),4)),c.push(u)}for(let u of d.children)h(u)}};return h(i),c}function xd(i,t,e=[]){let n=vd(i,{local:!0,skip:e}),s=[],r=o=>{if(!e.includes(o)){o.isMesh&&s.push(o);for(let a of o.children)r(a)}};r(i);for(let o of s)o.parent.remove(o);n.length&&i.add(new vt(uh(n),t))}var U1=`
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
`,F1=`
  uniform sampler2D map;
  varying float vAlpha;
  void main() {
    float a = texture2D(map, gl_PointCoord).a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vec3(1.7, 1.85, 2.2) * a, 1.0);
  }
`;function O1(i,t){let e=i.length/3,n=new ve().setAttribute("position",new ne(i,3)).setAttribute("phase",new De(Float32Array.from({length:e},()=>t()),1)),s={map:{value:fh()},time:{value:0},scale:{value:800},opacity:{value:0}},r=new ls(n,new ze({uniforms:s,vertexShader:U1,fragmentShader:F1,transparent:!0,depthWrite:!1,blending:Xn}));return r.frustumCulled=!1,r.onBeforeRender=(o,a,l)=>{s.scale.value=F0(o,l)},{mesh:r,uniforms:s}}var B1={base:"#143524",tip:"#f2f6fb"},z1=new pe({roughness:.95});function D0(i,t){let e=new Dt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new De(s,3)),i}function k1(i,t,e){let n=i*(.27+e()*.07),s=i*.12,r=s*.8,o=i-r,a=Math.min(5,3+Math.round(i)),l=[D0(ue(n*.08,n*.11,s+.05,null,7).geometry,"#3b2a1d")],c=new Be(1,12,5,0,er,0,Math.PI/2);c.scale(n*.95,.09,n*.95),l.push(D0(c,"#eef3fa"));let h=M=>n*Math.max(0,1-(M-r)/o),d=o/a*1.7,u=[];for(let M=0;M<a;M++){let p=r+(o-d*.55)*(M/Math.max(1,a-1)),x=Math.min(i,p+d),y=h(p)*1.1,b=Math.max(.01,h(x)*.3);u.push({yb:p,yt:x,rb:y,rt:b});let _=md(y,b,x-p,.06*i*.35,B1,e);_.rotateY(e()*er),_.translate(0,(p+x)/2,0),l.push(_)}return{mesh:new vt(uh(l),t),outer:M=>u.reduce((p,x)=>M<x.yb||M>x.yt?p:Math.max(p,x.rb+(x.rt-x.rb)*((M-x.yb)/(x.yt-x.yb))),0),y0:r,span:o}}function H1(){let i=new Zt,t=new pe({color:"#f4f7fc",roughness:.9,emissive:"#22304c",emissiveIntensity:.35}),e=it("#15161a",{rough:.6}),n=[[.3,.26],[.22,.68],[.155,.99]];for(let[h,d]of n){let u=new vt(new Be(h,20,14),t);u.position.y=d,u.scale.y=.94,i.add(u)}for(let h of[-.05,.05])i.add(ot(new vt(new Be(.018,8,6),e),h,1.03,.14));for(let h of[.6,.7,.8])i.add(ot(new vt(new Be(.02,8,6),e),0,h,.215-Math.abs(h-.68)*.25));let s=new vt(new hs(.025,.14,10),it("#ec7a1c",{rough:.5}));s.rotation.x=Math.PI/2,s.position.set(0,.99,.2),i.add(s);let r=it("#4a3322",{rough:.9});for(let h of[-1,1]){let d=new vt(new He(.012,.016,.42,6),r);d.position.set(h*.34,.78,0),d.rotation.z=h*-1.05,i.add(d);let u=new vt(new He(.008,.01,.12,5),r);u.position.set(h*.5,.92,0),u.rotation.z=h*-.3,i.add(u)}let o=it("#1b1d24",{rough:.7});i.add(ot(ue(.13,.13,.015,o,20),0,1.11,0)),i.add(ot(ue(.085,.09,.16,o,20),0,1.12,0)),i.add(ot(ue(.091,.091,.03,it("#b3202c",{rough:.6}),20),0,1.13,0));let a=it("#c8102e",{rough:.95}),l=new vt(new Vn(.15,.035,8,20),a);l.rotation.x=Math.PI/2,l.position.y=.86,i.add(l);let c=new vt(new ye(.07,.24,.025),a);return c.position.set(.09,.74,.17),c.rotation.z=.25,i.add(c),i}function V1(i){let t=new Zt,e=it("#7a5534",{rough:.9}),n=it("#c9a77d",{rough:.9}),s=it("#2b1d14",{rough:.8}),r=new vt(new Bs(.13,.36,4,10),e);r.rotation.x=Math.PI/2,r.position.y=.5,t.add(r);let o=new vt(new He(.06,.08,.3,8),e);o.position.set(0,.68,.27),o.rotation.x=.6,t.add(o);let a=new vt(new Bs(.065,.12,4,8),e);a.rotation.x=Math.PI/2-.25,a.position.set(0,.82,.38),t.add(a);let l=new vt(new Be(.05,8,6),n);l.position.set(0,.79,.47),t.add(l);let c=i?new pe({color:"#ff2a2a",emissive:"#ff1a1a",emissiveIntensity:3.2,roughness:.3}):s;t.add(ot(new vt(new Be(i?.034:.022,10,8),c),0,.8,.52));let h=it("#d8c19a",{rough:.7});for(let f of[-1,1]){let m=new vt(new He(.008,.012,.2,5),h);m.position.set(f*.06,.95,.33),m.rotation.z=f*-.5,m.rotation.x=-.3,t.add(m);let M=new vt(new He(.006,.009,.09,5),h);M.position.set(f*.1,.99,.37),M.rotation.z=f*.2,M.rotation.x=.5,t.add(M);let p=new vt(new hs(.025,.07,6),e);p.position.set(f*.07,.88,.32),p.rotation.z=f*-1.2,t.add(p)}t.add(ot(new vt(new Be(.04,8,6),n),0,.55,-.31));let d=new vt(new Vn(.135,.018,6,16),it("#b3202c",{rough:.5}));d.position.set(0,.5,.12),t.add(d),t.add(ot(new vt(new Be(.03,8,6),it("#e0b64a",{rough:.3,metal:.8})),0,.36,.14));let u=[];for(let[f,m,M]of[[-.07,.2,1],[.07,.2,1],[-.07,-.2,0],[.07,-.2,0]]){let p=new Zt;p.position.set(f,.45,m);let x=new vt(new He(.022,.018,.36,6),e);x.position.y=-.18;let y=new vt(new He(.022,.024,.04,6),s);y.position.y=-.37,p.add(x,y),p.userData.front=M,u.push(p),t.add(p)}return t.userData.legs=u,t}function G1(i){let t=new Zt,e=new Zt;t.add(e);let n=new pe({color:"#b5121b",roughness:.4,metalness:.15}),s=new pe({color:"#e2b552",roughness:.25,metalness:.85,emissive:"#5a3a00",emissiveIntensity:.4}),r=.62,o=new ti;o.moveTo(-.6,0),o.lineTo(-.62,.6),o.quadraticCurveTo(-.6,.66,-.5,.62),o.lineTo(-.34,.34),o.lineTo(.3,.32),o.quadraticCurveTo(.6,.36,.62,.52),o.quadraticCurveTo(.7,.36,.5,.12),o.quadraticCurveTo(.42,0,.3,0),o.lineTo(-.6,0);let a=new Wi(o,{depth:r,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:10});a.rotateY(-Math.PI/2),a.translate(r/2,.12,0),e.add(new vt(a,n));for(let b of[-1,1]){let _=new vt(new ye(.02,.035,.86),s);_.position.set(b*(r/2+.02),.3,0),e.add(_)}for(let b of[-1,1]){let _=b*(r/2-.04),w=new us([new I(_,.02,-.72),new I(_,-.04,-.5),new I(_,-.04,.45),new I(_,.02,.72),new I(_,.18,.82),new I(_,.26,.72)]);e.add(new vt(new Vs(w,40,.018,6),s));for(let S of[-.4,.3])e.add(ot(new vt(new He(.012,.012,.16,6),s),_,.04,S))}let l=new Zt;l.position.set(0,.34,-.3);let c=it("#c8141e",{rough:.7}),h=it("#f3f1ec",{rough:.95}),d=it("#f0bfa0",{rough:.8}),u=new vt(new Be(.2,16,12),c);u.scale.set(1,1.15,.95),u.position.y=.2,l.add(u),l.add(ot(ue(.2,.2,.05,it("#17181c",{rough:.5}),16),0,.14,0)),l.add(ot(new vt(new ye(.06,.045,.02),s),0,.165,.2)),l.add(ot(new vt(new Be(.1,14,10),d),0,.5,.02));let f=new vt(new hs(.1,.2,12),h);f.rotation.x=Math.PI,f.position.set(0,.4,.07),l.add(f),l.add(ot(new vt(new Be(.022,8,6),it("#e7928a",{rough:.6})),0,.5,.115));let m=new vt(new Vn(.095,.03,8,18),h);m.rotation.x=Math.PI/2,m.position.y=.58,l.add(m);let M=new vt(new hs(.095,.24,14),c);M.position.set(0,.68,-.03),M.rotation.x=-.45,l.add(M),l.add(ot(new vt(new Be(.035,10,8),h),0,.76,-.12));for(let b of[-1,1]){let _=new vt(new Bs(.05,.2,4,8),c);_.position.set(b*.17,.26,.12),_.rotation.x=1.1,l.add(_),l.add(ot(new vt(new Be(.045,8,6),it("#202227",{rough:.7})),b*.15,.2,.25))}e.add(l);let p=new vt(new Be(.22,14,10),it("#7a4f2c",{rough:.95}));p.scale.set(1,1.1,.9),p.position.set(0,.52,-.52),e.add(p);for(let[b,_]of[[-.1,"#2e7d4f"],[.1,"#2e4fa8"]]){let w=new vt(new ye(.12,.12,.12),it(_,{rough:.6}));w.position.set(b,.74,-.5),w.rotation.y=b*4,e.add(w)}let x=[];for(let b=0;b<2;b++)for(let _ of[-1,1]){let w=V1(b===1&&_===-1);w.position.set(_*.24,-.08,1.35+b*.95),w.userData.phase=b*1.3+(_>0?.5:0),x.push(w),t.add(w)}let y=[];for(let b of[-1,1])y.push(b*.15,.55,-.05,b*.24,.43,1.45),y.push(b*.24,.43,1.45,b*.24,.43,2.4);t.add(new ui(new ve().setAttribute("position",new ne(y,3)),new Qn({color:"#d8b04a"}))),xd(e,i);for(let b of x){for(let _ of b.userData.legs)xd(_,i);xd(b,i,b.userData.legs)}return{team:t,deer:x}}var N0=["#ff3b3b","#ffb21f","#2fd85c","#3b82ff","#ff4fd2","#fff1c9"],W1=["#ffd47a","#ffe7b3","#ffc35a"],X1=`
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
`,q1=`
  uniform sampler2D map;
  varying vec3 vColor;
  void main() {
    float a = texture2D(map, gl_PointCoord).a;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a);
  }
`,$1=()=>({map:{value:fh()},time:{value:0},level:{value:0},still:{value:0},scale:{value:400}});function U0(i,t,e,n,s){let r=i.length/3,o=new Float32Array(r*3),a=new Dt;for(let h=0;h<r;h++)a.set(t[h%t.length]).toArray(o,h*3);let l=new ve().setAttribute("position",new ne(i,3)).setAttribute("color",new De(o,3)).setAttribute("phase",new De(Float32Array.from({length:r},()=>s()),1)),c=new ls(l,new ze({uniforms:{...n,size:{value:e}},vertexShader:X1,fragmentShader:q1,transparent:!0,depthWrite:!1,blending:Xn}));return c.visible=!1,c.frustumCulled=!1,c.onBeforeRender=h=>{h.getDrawingBufferSize(dh),n.scale.value=dh.y/2},{pts:c}}var Y1=new Be(1,9,6);function Z1(i,t,e){let n=[];for(let o of i)for(let a=o.a+.03;a<o.b-.02;a+=.075){let l=.075+e()*.03,c=.12+e()*.025,h=.028+e()*.022,d=(e()-.5)*.02;n.push(o.axis==="x"?[a,o.c+d,l,h,c,o.y]:[o.c+d,a,c,h,l,o.y])}if(!n.length)return null;let s=new as(Y1,t,n.length),r=new Se;return n.forEach(([o,a,l,c,h],d)=>s.setMatrixAt(d,r.makeScale(l,c,h).setPosition(o,0,a))),s.position.y=n[0][5]+.005,s.castShadow=!1,s.receiveShadow=!0,s.visible=!1,s}function O0(i,t,e,{azimuth:n=()=>t.camera.azimuth}={}){let s=new Zt;s.visible=!1,i.add(s);let r=$i(1225),{minX:o,minZ:a,maxX:l,maxZ:c}=t.bounds,h=(o+l)/2,d=(a+c)/2,u=Math.max(l-o,c-a),f=u*.75+3.5,m=-.3,M=null,p=null;i.traverse(nt=>{nt.isDirectionalLight&&!M&&(M=nt),nt.isHemisphereLight&&!p&&(p=nt)});let x={moonDir:{value:new I(0,1,0)},moonColor:{value:new I},sky:{value:new I},earth:{value:new I}},y=L0(x),b=L0(x),_=(l-o)/2+.35,w=(c-a)/2+.35,S=nt=>Math.min(_/Math.max(.001,Math.abs(Math.cos(nt))),w/Math.max(.001,Math.abs(Math.sin(nt)))),g=Ee.degToRad(t.camera.azimuth),v=nt=>Math.cos(nt)*Math.sin(g)+Math.sin(nt)*Math.cos(g),A=[],R=[],L=[],D=H1();{let nt=Math.atan2(Math.cos(g),Math.sin(g))+.62,Mt=S(nt)+.9;D.position.set(h+Math.cos(nt)*Mt,m,d+Math.sin(nt)*Mt),D.rotation.y=g-.35,A.push(...vd(D,{delay:.25})),L.push([D.position.x-h,D.position.z-d,.55])}let U=[],N=$1(),V=[],F=Math.round(Math.min(22,Math.max(12,u*1.5)));for(let nt=0;nt<F;nt++){let Mt=nt/F*er+(r()-.5)*(er/F)*.8,mt=v(Mt),dt=1.1+r()*1.3,St=.7+r()*1.9;mt>.55&&(dt*=.55,St+=1.2);let Ht=S(Mt)+St+dt*.25,se=h+Math.cos(Mt)*Ht,H=d+Math.sin(Mt)*Ht;if(Ht>f*.86||Math.hypot(se-D.position.x,H-D.position.z)<.9||V.some(Rt=>Math.hypot(Rt.x-se,Rt.z-H)<.75))continue;let Ft=k1(dt,z1,r),ct=.1+r()*.8;Ft.mesh.position.set(se,m,H),A.push(...vd(Ft.mesh,{delay:ct,flat:!0})),L.push([se-h,H-d,dt*.42]),V.push({x:se,z:H,tree:Ft,h:dt,facing:mt,delay:ct})}let z=new Zt;s.add(z);let j=P1(f,L,r);j.mesh.position.set(h,m,d),z.add(j.mesh),z.add(new vt(uh(A),y));for(let nt of A)nt.dispose();let q=V.filter(nt=>nt.h>1.4&&nt.facing<.3),k=Math.min(4,q.length);for(let nt=0;nt<k;nt++){let{x:Mt,z:mt,tree:dt,h:St,delay:Ht}=q[Math.floor((nt+.5)*q.length/k)],se=[],H=3+Math.round(St*1.5),Ft=Math.round(30+St*22);for(let Bt=0;Bt<Ft;Bt++){let wt=(Bt+.5)/Ft,te=dt.y0+.05+wt*dt.span*.9,Kt=wt*H*er,tt=dt.outer(te)*1.02+.03;se.push(Math.cos(Kt)*tt,te,Math.sin(Kt)*tt)}let ct=U0(se,nt%2?N0:W1,.17,N,r),Rt=new Zt;Rt.position.set(Mt,m,mt),Rt.add(ct.pts),z.add(Rt),R.push({obj:Rt,delay:Ht}),U.push(ct)}let X=[];for(let nt=0;nt<520;nt++){let Mt=r()*er,mt=S(Mt)+.15+Math.sqrt(r())*(f*.78-S(Mt));X.push(h+Math.cos(Mt)*mt,m+.02,d+Math.sin(Mt)*mt)}let gt=O1(X,r);z.add(gt.mesh);let Pt=3.5,Ot=R1({x0:o-Pt,x1:l+Pt,z0:a-Pt,z1:c+Pt,y0:m,y1:7},r);s.add(Ot.points);let qt=new pe({color:"#f2f6fc",roughness:.92,emissive:"#26344f",emissiveIntensity:.45}),ie=[];for(let{house:nt}of e)for(let{parent:Mt,points:mt,snow:dt}of nt.decor||[]){let St=Z1(dt||[],qt,r);if(St&&(Mt.add(St),ie.push(St)),!mt.length)continue;let Ht=U0(mt,N0,.2,N,r);Mt.add(Ht.pts),U.push(Ht)}let Q=new Zt;s.add(Q);let{team:ht,deer:J}=G1(b);ht.visible=!1,ht.scale.setScalar(1.1),Q.add(ht);let Ut=220,bt=new Float32Array(Ut*3),Y=new Float32Array(Ut*3),$t=new Float32Array(Ut*3),lt=new Float32Array(Ut),ut=new ve().setAttribute("position",new De(bt,3)).setAttribute("color",new De(Y,3)),xt=new ls(ut,new kr({size:.18,map:fh(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Xn}));xt.frustumCulled=!1,xt.visible=!1,Q.add(xt);let Tt=["#ffd66b","#fff2c4","#ffb84a","#d9ecff"].map(nt=>new Dt(nt)),Nt=0,Yt=!1,kt=null,Jt=6,Qt=new I,O=new I;function _e(){let nt=Ee.degToRad(n()),Mt=new I(Math.cos(nt),0,-Math.sin(nt)),mt=new I(-Math.sin(nt),0,-Math.cos(nt)),dt=r()<.5?1:-1,St=u*.7+5,Ht=new I(h,0,d).addScaledVector(mt,.6+r()*1.2);kt={from:Ht.clone().addScaledVector(Mt,-St*dt),to:Ht.clone().addScaledVector(Mt,St*dt),height:yt.wallHeight+1.2+r()*.6,t:0,duration:(Da()?13:9)+u*.25},ht.visible=!0,xt.visible=!0}function le(nt,Mt){return Mt.lerpVectors(kt.from,kt.to,nt),Mt.y=kt.height+1.1*(1-Math.sin(Math.PI*nt))+.12*Math.sin(nt*er*3),Mt}function P(nt){if(kt||(T&&(Jt-=nt),Jt<=0&&T&&_e()),kt){kt.t+=nt;let mt=kt.t/kt.duration;if(mt>=1)kt=null,ht.visible=!1,Jt=50+r()*70;else{le(mt,ht.position),le(Math.min(1,mt+.01),O),ht.lookAt(O.add(Q.position));for(let dt of J){let St=kt.t*9+dt.userData.phase;dt.position.y=-.08+Math.sin(St)*.04;for(let Ht of dt.userData.legs)Ht.rotation.x=(Ht.userData.front?1:-1)*(.25+.55*Math.sin(St))}for(Nt-=nt;Nt<=0;){Nt+=1/45;let dt=-1;for(let St=0;St<Ut;St++)if(lt[St]<=0){dt=St;break}if(dt<0)break;ht.updateMatrix(),Qt.set((r()-.5)*.5,-.02,-.5-r()*.2).applyMatrix4(ht.matrix),bt[dt*3]=Qt.x,bt[dt*3+1]=Qt.y,bt[dt*3+2]=Qt.z,$t[dt*3]=(r()-.5)*.25,$t[dt*3+1]=-.15-r()*.25,$t[dt*3+2]=(r()-.5)*.25,lt[dt]=1,Yt=!0}}}if(!Yt)return;let Mt=!1;for(let mt=0;mt<Ut;mt++){if(lt[mt]<=0){Y[mt*3]=Y[mt*3+1]=Y[mt*3+2]=0;continue}Mt=!0,lt[mt]-=nt/1.8;for(let Ht=0;Ht<3;Ht++)bt[mt*3+Ht]+=$t[mt*3+Ht]*nt;let dt=Tt[mt%Tt.length],St=Math.max(0,lt[mt])**1.5*(.7+.6*Math.sin(st*20+mt))*1.8;Y[mt*3]=dt.r*St,Y[mt*3+1]=dt.g*St,Y[mt*3+2]=dt.b*St}Yt=Mt,xt.visible=Mt||!!kt,ut.attributes.position.needsUpdate=!0,ut.attributes.color.needsUpdate=!0}let T=!1,W=0,Z=0,st=0,yt=t.levels[0],_t=new Dt;function rt(){M&&(x.moonDir.value.subVectors(M.position,M.target.position).normalize(),_t.copy(M.color).multiplyScalar(M.intensity),x.moonColor.value.set(_t.r,_t.g,_t.b)),p&&(_t.copy(p.color).multiplyScalar(p.intensity),x.sky.value.set(_t.r,_t.g,_t.b),_t.copy(p.groundColor).multiplyScalar(p.intensity),x.earth.value.set(_t.r,_t.g,_t.b));let nt=Math.max(0,x.moonDir.value.y),Mt=x.moonColor.value,mt=x.sky.value,{r:dt,g:St,b:Ht}=j.albedo;j.uniforms.light.value.set(dt*(Mt.x*nt+mt.x)/Math.PI,St*(Mt.y*nt+mt.y)/Math.PI,Ht*(Mt.z*nt+mt.z)/Math.PI)}function ft(){kt||(Q.position.y=yt.elevation),Ot.uniforms.column.value.set(m,yt.elevation+7-m);let nt=t.bounds;Ot.uniforms.roof.value.set(nt.minX-.1,nt.minZ-.1,nt.maxX+.1,nt.maxZ+.1),Ot.uniforms.roofY.value=yt.elevation+yt.wallHeight}return{get on(){return T},get animating(){return T||W>.001||Z>.001||!!kt},set(nt){T=!!nt,T&&(s.visible=!0,Jt=Math.min(Jt,6))},setLevel(nt){yt=nt,ft()},santa(){T&&!kt&&_e()},update(nt){let Mt=T?1:0;if(W===Mt&&Z===Mt&&!T&&!kt)return;W+=(Mt-W)*(1-Math.exp(-nt*3)),Math.abs(Mt-W)<.002&&(W=Mt),Z=T?Math.min(1,Z+nt/2.2):Math.max(0,Z-nt/1.2),st+=nt,s.visible=W>.001||Z>.001;let mt=Da();rt(),j.uniforms.opacity.value=W,Ot.uniforms.time.value=st,Ot.uniforms.opacity.value=.9*W,Ot.uniforms.wind.value=mt?0:.12,Ot.uniforms.sway.value=mt?0:1,mt&&(Ot.uniforms.time.value=st*.6),gt.uniforms.time.value=mt?st*.3:st,gt.uniforms.opacity.value=W;let dt=y.uniforms;dt.growth.value=Z,dt.rising.value=T?1:0,dt.still.value=mt?1:0;for(let{obj:St,delay:Ht}of R){let se=(Z*1.8-Ht)/.8,H=T?mt?gd(se):E1(se):gd(Z*1.8-Ht*.3);St.visible=H>.001,St.scale.setScalar(Math.max(.001,H))}for(let St of ie)St.visible=Z>.001,St.scale.y=Math.max(.001,gd(Z*1.5));N.time.value=st,N.level.value=3*W,N.still.value=mt?1:0;for(let St of U)St.pts.visible=W>.01;Q.position.y+=(yt.elevation-Q.position.y)*(1-Math.exp(-nt*2.5)),P(nt),!T&&W===0&&kt&&(kt=null,ht.visible=!1)},dispose(){i.remove(s);for(let nt of U)nt.pts.parent?.remove(nt.pts);for(let nt of ie)nt.parent?.remove(nt)}}}var Ts=.17,J1=.38,ph=.24,B0=.55,K1=.32,yd={cleaning:"#4fa8ff",returning:"#4fa8ff",paused:"#ffb21f",idle:"#9aa3b5",docked:"#3ce872",charging:"#3ce872",error:"#ff3b4a",offline:"#5b6170"},mh=class{constructor(t){this.points=t.length?t:[[0,0]],this.cum=[0];for(let e=1;e<this.points.length;e++){let[n,s]=this.points[e-1],[r,o]=this.points[e];this.cum.push(this.cum[e-1]+Math.hypot(r-n,o-s))}this.length=this.cum[this.cum.length-1]}along(t){let e=this.points;if(e.length<2)return{x:e[0][0],z:e[0][1],heading:0};let n=Math.min(Math.max(0,t),this.length),s=1;for(;s<e.length-1&&this.cum[s]<n;)s++;let r=this.cum[s]-this.cum[s-1]||1,o=(n-this.cum[s-1])/r,[a,l]=e[s-1],[c,h]=e[s];return{x:a+(c-a)*o,z:l+(h-l)*o,heading:Math.atan2(c-a,h-l)}}},_d=(i,[t,e])=>t>i.x-.001&&t<i.x+i.w+.001&&e>i.z-.001&&e<i.z+i.d+.001;function j1(i,t){let e=i.rooms.filter(s=>s.level===t),n=[];for(let s of i.openings){if(s.level!==t||s.type==="window")continue;let r=[(s.from[0]+s.to[0])/2,(s.from[1]+s.to[1])/2],a=s.from[1]===s.to[1]?[0,.32]:[.32,0],l=[r[0]-a[0],r[1]-a[1]],c=[r[0]+a[0],r[1]+a[1]],h=e.find(u=>_d(u,l)),d=e.find(u=>_d(u,c));h&&d&&h!==d&&n.push({a:h.id,b:d.id,pa:l,pb:c})}return n}function z0(i,t,e){if(t===e)return[];let n=new Map([[t,null]]),s=[t];for(;s.length;){let o=s.shift();if(o===e)break;for(let a of i)for(let[l,c,h,d]of[[a.a,a.b,a.pa,a.pb],[a.b,a.a,a.pb,a.pa]])l===o&&!n.has(c)&&(n.set(c,{room:o,through:[h,d]}),s.push(c))}if(!n.has(e))return[];let r=[];for(let o=e;n.get(o);o=n.get(o).room)r.unshift(...n.get(o).through);return r}function Q1(i,t){let e=i.x+ph,n=i.x+i.w-ph,s=i.z+ph,r=i.z+i.d-ph;if(n<=e||r<=s)return[[(i.x+i.x+i.w)/2,(i.z+i.z+i.d)/2]];let o=i.w>=i.d,a=o?[s,r]:[e,n],l=o?[e,n]:[s,r],c=Math.max(1,Math.round((a[1]-a[0])/J1)),h=Math.abs((o?t[1]:t[0])-a[1])<Math.abs((o?t[1]:t[0])-a[0]),d=Math.abs((o?t[0]:t[1])-l[1])<Math.abs((o?t[0]:t[1])-l[0]),u=[];for(let f=0;f<=c;f++){let m=a[0]+(a[1]-a[0])*(h?c-f:f)/c,M=f%2===0!==d,[p,x]=M?[l[0],l[1]]:[l[1],l[0]];o?u.push([p,m],[x,m]):u.push([m,p],[m,x])}return u}var gh=class{constructor(t,e,{onReturnTime:n}={}){this.cfg=t,this.id=t.id,this.config=e,this.onReturnTime=n,this.ways=j1(e,t.level),this.roomOf=y=>e.rooms.find(b=>b.level===t.level&&_d(b,y))?.id,this.group=new Zt;let[s,r]=t.mount.pos,o=Ee.degToRad(t.mount.rot),a=[Math.sin(o),Math.cos(o)];this.dockAt=[s+a[0]*.3,r+a[1]*.3],this.dockHeading=o,this.dock=new Zt,this.dock.position.set(s,0,r),this.dock.rotation.y=o;let l=it("#eef0f3",{rough:.35}),c=it("#1a1d24",{rough:.5});this.dock.add(ot(Lt(.34,.012,.34,c,{r:.01}),0,0,.17)),this.dock.add(ot(Lt(.32,.3,.13,l,{r:.03}),0,0,.065)),this.dockLed=new pe({color:"#202228",emissive:"#000000",roughness:.4}),this.dock.add(ot(new vt(new ye(.09,.012,.004),this.dockLed),0,.24,.132)),this.group.add(this.dock),this.robot=new Zt;let h=ue(Ts,Ts,.085,it("#f2f3f5",{rough:.3}),40);h.position.y=.012;let d=ue(Ts*.94,Ts*.94,.006,it("#d9dce2",{rough:.25,metal:.1}),40);d.position.y=.097;let u=ue(.045,.048,.03,it("#e9ebef",{rough:.3}),24);u.position.set(0,.1,.06);let f=new vt(new He(Ts+.004,Ts+.004,.05,32,1,!0,-Math.PI/2.6,Math.PI/1.3),c);f.position.y=.045,this.ledMat=new pe({color:"#202228",emissive:"#000000",roughness:.4});let m=new vt(new Vn(.03,.004,6,24),this.ledMat);m.rotation.x=Math.PI/2,m.position.set(0,.104,-.05),this.mop=new vt(new He(Ts*.8,Ts*.8,.008,28),it("#5aa8ff",{rough:.9})),this.mop.position.set(0,.006,-.06),this.brush=new Zt,this.brush.position.set(.11,.008,.1);for(let y=0;y<3;y++){let b=ot(Lt(.08,.003,.006,c,{r:0}),.04,0,0),_=new Zt;_.rotation.y=y*Math.PI*2/3,_.add(b),this.brush.add(_)}this.robot.add(h,d,u,f,m,this.mop,this.brush),this.robot.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)}),this.ping=new vt(new Hs(.2,.23,40),new Pe({color:"#7fc4ff",transparent:!0,opacity:0,depthWrite:!1})),this.ping.rotation.x=-Math.PI/2,this.ping.position.y=.02,this.robot.add(this.ping);let M=document.createElement("canvas");M.width=M.height=64;let p=M.getContext("2d"),x=p.createRadialGradient(32,32,8,32,32,32);x.addColorStop(0,"rgba(255,255,255,0.9)"),x.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=x,p.fillRect(0,0,64,64),this.glow=new vt(new vn(.75,.75),new Pe({map:new ln(M),color:"#4fa8ff",transparent:!0,opacity:0,depthWrite:!1,blending:Xn})),this.glow.rotation.x=-Math.PI/2,this.glow.position.y=.004,this.robot.add(this.glow),this.robot.scale.setScalar(1.35),this.group.add(this.robot),this.hit=new vt(new He(.32,.32,.3,12),new Pe),this.hit.position.y=.15,this.hit.visible=!1,this.hit.userData={kind:"vacuum",id:t.id},this.robot.add(this.hit),this.state={status:"docked",job:null,mop:"off"},this.pose={x:this.dockAt[0],z:this.dockAt[1],heading:this.dockHeading},this.shown={...this.pose},this.cleanPath=null,this.cleanKey="",this.homePath=null,this.homeKey="",this.pingT=0,this.time=0,this.hoverGoal=0,this.place(!0)}anchor(t){return t.set(0,.35,0).applyMatrix4(this.robot.matrixWorld)}get where(){return[this.shown.x,this.shown.z]}planClean(t){let e=t.join(",");if(this.cleanPath&&this.cleanKey===e)return this.cleanPath;let n=[this.dockAt],s=this.dockAt,r=this.roomOf(s)||this.cfg.room;for(let o of t){let a=this.config.rooms.find(c=>c.id===o);if(!a)continue;n.push(...z0(this.ways,r,o));let l=Q1(a,n[n.length-1]);n.push(...l),s=l[l.length-1],r=o}return this.cleanPath=new mh(n),this.cleanKey=e,this.cleanPath}planHome(t){let e=`${t[0].toFixed(2)},${t[1].toFixed(2)}`;if(this.homePath&&this.homeKey===e)return this.homePath;let n=this.roomOf(t)||this.cfg.room,s=this.roomOf(this.dockAt)||this.cfg.room;return this.homePath=new mh([t,...z0(this.ways,n,s),this.dockAt]),this.homeKey=e,this.onReturnTime?.(this.homePath.length/B0),this.homePath}apply(t,{instant:e=!1}={}){this.state=t,this.demo=t.demo,this.mop.visible=t.mop&&t.mop!=="off";let n=t.online===!1?"offline":t.status,s=new Dt(yd[n]||yd.idle);this.ledMat.emissive.copy(s),this.ledMat.emissiveIntensity=n==="offline"?0:1.6,this.glow.material.color.copy(s),this.glow.material.opacity=n==="offline"?0:["cleaning","returning","error"].includes(n)?.55:.25,this.dockLed.emissive.set(t.status==="charging"?yd.charging:t.status==="docked"?"#3a8f5a":"#000000"),this.dockLed.emissiveIntensity=t.status==="charging"?2:1,this.place(e)}locate(){this.pingT=2.4}target(){let{status:t,job:e}=this.state;if(!e||t==="docked"||t==="charging")return{x:this.dockAt[0],z:this.dockAt[1],heading:this.dockHeading};let n=e.rooms?.length?e.rooms:[this.cfg.room],s=this.planClean(n),r=this.state.real?K1:s.length/R0(this.config,n),o=e.since?(Date.now()-e.since)/1e3:0;if(e.phase==="return"&&t==="returning"){let c=this.state.real?e.from*r%Math.max(1,s.length):e.from*r,h=s.along(c);return this.planHome([h.x,h.z]).along(o*B0)}let l=((e.done||0)+(t==="cleaning"?o:0))*r;return s.along(this.state.real?l%Math.max(1,s.length):l)}place(t){this.pose=this.target(),t&&(this.shown={...this.pose}),this.write()}get moving(){return this.state.status==="cleaning"||this.state.status==="returning"}get animating(){return this.state.status==="charging"||this.pingT>0}update(t){this.time+=t;let e=!1;this.moving&&(this.pose=this.target(),e=!0);let n=this.pose.x-this.shown.x,s=this.pose.z-this.shown.z;if(Math.abs(n)+Math.abs(s)>.001){let o=1-Math.exp(-t*6);this.shown.x+=n*o,this.shown.z+=s*o,e=!0}let r=this.pose.heading-this.shown.heading;return r=Math.atan2(Math.sin(r),Math.cos(r)),Math.abs(r)>.002&&(this.shown.heading+=r*(1-Math.exp(-t*8)),e=!0),this.pingT>0&&(this.pingT=Math.max(0,this.pingT-t),e=!0),this.write(),e}write(){this.robot.position.set(this.shown.x,0,this.shown.z),this.robot.rotation.y=this.shown.heading,this.brush.rotation.y=this.moving?this.time*14:this.brush.rotation.y,this.state.status==="charging"&&(this.dockLed.emissiveIntensity=1+Math.sin(this.time*2.4)*.9);let t=this.pingT>0?this.pingT%.8/.8:0;this.ping.material.opacity=this.pingT>0?(1-(1-t))*.8:0,this.ping.scale.setScalar(1+(1-t)*2.2)}};var xh="#121317",tM="#5a4636",k0={youtube:["#0f0f0f","#ff0033","#ffffff"],netflix:["#000000","#e50914","#b20710"],"prime video":["#0f171e","#00a8e1","#1a98ff"],"disney+":["#040714","#113ccf","#0bc5ea"],"apple tv":["#000000","#f5f5f7","#8a8a8f"],max:["#000824","#002be7","#8f6bff"],spotify:["#121212","#1db954","#1ed760"],"youtube music":["#030303","#ff0000","#ffffff"],twitch:["#0e0e10","#9146ff","#bf94ff"],plex:["#1f2326","#e5a00d","#ebaf00"],kodi:["#0f2537","#17b2e7","#ffffff"],kinopoisk:["#000000","#ff6600","#ffb300"],okko:["#0b0b1c","#5f2eea","#ff2d6f"],"vk video":["#0b0b0b","#0077ff","#ffffff"],"live tv":["#071224","#2f6dff","#ffb21f"]},eM=["#ff0033","#e50914","#00a8e1","#1db954","#113ccf","#ffb21f"];function nM(i){if(!i)return null;let t=i.trim().toLowerCase();if(k0[t])return k0[t];if(/hdmi|antenna|input|tv\b/.test(t))return["#05070c","#3a4c6e","#8aa4d6"];let e=0;for(let s of t)e=e*31+s.charCodeAt(0)>>>0;return["#0c0d12",`#${new Dt().setHSL(e%360/360,.65,.5).getHexString()}`,"#ffffff"]}var vh=class{constructor(t){this.cfg=t,this.id=t.id;let e=t.width,n=e*.5625;this.group=new Zt,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=Ee.degToRad(t.rot||0);let s=new Zt,r;if(t.wall)r=1.25,s.add(ot(Lt(e+.03,n+.03,.04,it(xh,{rough:.4}),{r:.008}),0,r-n/2-.015,-.16));else{let a=e/.84;r=.72+n/2,s.add(ot(Lt(a,.36,.4,it(tM,{rough:.6}),{r:.015}),0,.1,0),ot(Lt(a-.06,.012,.01,it(xh),{r:0}),0,.28,.2),ot(Lt(e+.03,n+.03,.035,it(xh,{rough:.4}),{r:.008}),0,.72-.015,-.15),ot(Lt(.5,.07,.09,it("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05),ot(Lt(.06,.26,.05,it(xh),{r:.01}),0,.46,-.15))}s.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)}),this.group.add(s),this.canvas=document.createElement("canvas"),this.canvas.width=320,this.canvas.height=180,this.ctx=this.canvas.getContext("2d"),this.texture=new ln(this.canvas),this.texture.colorSpace=Ze,this.screen=new pe({color:"#05070c",roughness:.18,metalness:.1,emissive:"#ffffff",emissiveMap:this.texture,emissiveIntensity:0});let o=t.wall?-.138:-.13;this.panel=new vt(new vn(e-.02,n-.02),this.screen),this.panel.position.set(0,r,o),this.group.add(this.panel),this.glow=new Wn(16777215,0,3.2,2),this.glow.position.set(0,r,o+.55),this.group.add(this.glow),this.hit=new vt(new ye(e+.1,n+.1,.4),new Pe),this.hit.position.set(0,r,o+.1),this.hit.visible=!1,this.hit.userData={kind:"tv",id:t.id},this.group.add(this.hit),this.screenY=r,this.screenZ=o,this.power=0,this.goal=0,this.look=null,this.state={},this.clock=0,this.drawn=-1,this.flash=0,this.glowColor=new Dt("#8aa4d6"),this.hover=0,this.hoverGoal=0}anchor(t){return t.set(0,this.screenY+this.cfg.width*.3,this.screenZ).applyMatrix4(this.group.matrixWorld)}focusPoint(t){return t.set(0,this.screenY,this.screenZ).applyMatrix4(this.group.matrixWorld)}get animating(){return this.goal>0&&this.state.playing==="playing"}apply(t,{instant:e=!1}={}){this.state={...t},this.goal=t.on&&t.online!==!1?1:0,this.look=nM(t.app),this.glowColor.set(this.look?this.look[1]:"#8aa4d6"),this.drawn=-1,e&&(this.power=this.goal)}pulse(){this.goal&&(this.flash=1)}draw(){let{ctx:t,canvas:e}=this,n=e.width,s=e.height,r=this.clock,o=this.look;if(!o){let h=t.createLinearGradient(0,0,n,s);h.addColorStop(0,"#16233f"),h.addColorStop(1,"#0a0f1c"),t.fillStyle=h,t.fillRect(0,0,n,s),t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(20,26,150,34),eM.forEach((d,u)=>{t.fillStyle=d,t.globalAlpha=u===1?1:.85,t.fillRect(20+u*48,92,42,30)}),t.globalAlpha=1,t.strokeStyle="#ffffff",t.lineWidth=2,t.strokeRect(67,91,44,32);return}let[a,l,c]=o;if(t.fillStyle=a,t.fillRect(0,0,n,s),this.state.playing&&this.state.playing!=="idle"){let h=[[l,.31,.7],[c,.53,.5],["#ffffff",.17,.35],[l,.71,.45]];for(let[d,[u,f,m]]of h.entries()){let M=n*(.5+.38*Math.sin(r*f+d*1.9)),p=s*(.5+.32*Math.cos(r*f*1.3+d)),x=s*m,y=t.createRadialGradient(M,p,0,M,p,x);y.addColorStop(0,u),y.addColorStop(1,"rgba(0,0,0,0)"),t.globalAlpha=d===2?.35:.55,t.fillStyle=y,t.fillRect(0,0,n,s)}t.globalAlpha=1,this.state.playing==="paused"&&(t.fillStyle="rgba(0,0,0,0.45)",t.fillRect(0,0,n,s),t.fillStyle="#ffffff",t.fillRect(n/2-14,s/2-18,10,36),t.fillRect(n/2+4,s/2-18,10,36)),t.fillStyle="rgba(255,255,255,0.25)",t.fillRect(16,s-12,n-32,3),t.fillStyle=l,t.fillRect(16,s-12,(n-32)*(r*.01%1),3)}else{t.fillStyle=l,t.font='bold 26px -apple-system, "Segoe UI", Roboto, sans-serif',t.fillText(this.state.app||"",18,42);for(let h=0;h<2;h++)for(let d=0;d<4;d++)t.fillStyle=d===0&&h===0?l:c,t.globalAlpha=d===0&&h===0?.9:.22,t.fillRect(18+d*74,62+h*56,66,44);t.globalAlpha=1}}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*6)),Math.abs(this.goal-this.power)<.003&&(this.power=this.goal),this.flash=Math.max(0,this.flash-t*4),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14));let e=this.power!==this.goal||this.flash>0;if(this.power>.01){this.clock+=t;let s=this.animating?Math.floor(this.clock*10):0;s!==this.drawn&&(this.draw(),this.texture.needsUpdate=!0,this.drawn=s),e=e||this.animating}let n=this.animating?.85+.15*Math.sin(this.clock*2.3)*Math.sin(this.clock*.7):1;return this.screen.emissiveIntensity=this.power*(1.15+this.flash*.6),this.glow.color.copy(this.glowColor),this.glow.intensity=this.power*1.1*n*(this.state.playing==="paused"?.6:1),e}};var iM="#0a0e1a",Ii=Ee.degToRad,yh=Ee.clamp,sM=6,rM=89,oM=.3,aM=1.2,_h=1,lM=.35;function H0(i,t,e,{onHover:n,onPick:s,onLevel:r=()=>{},onView:o=()=>{},level:a,background:l=iM,style:c}){let h=new jr({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});h.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),h.toneMapping=qi,h.toneMappingExposure=1.05,h.shadowMap.enabled=!0,h.shadowMap.type=Xi,h.shadowMap.autoUpdate=!1;let d=new Fs;d.background=new Dt(l);let u=new sn(24,1,.5,120),{minX:f,minZ:m,maxX:M,maxZ:p}=t.bounds,x=new I((f+M)/2,0,(m+p)/2),y=Math.max(M-f,p-m),b=new Map(t.levels.map(E=>[E.id,E])),_=b.get(a)||t.levels[0],w=t.camera.azimuth,S=t.camera.elevation,g=3,v=!1,A=new Map;for(let E of t.levels){let B=new Zt;B.position.y=E.elevation;let $=m0(t,E),K=t.furniture.filter(pt=>pt.level===E.id);B.add($.group,c?.furnish?.(K,od)??od(K)),c?.finish?.($,t,E),d.add(B),A.set(E.id,{group:B,house:$})}let R=new Map,L=[];for(let E of t.lights){let B=b.get(E.level).wallHeight,$=E.festive?I0(E,B):new th(E,B);c?.fixture?.($),R.set(E.id,$),A.get(E.level).group.add($.group);for(let K of $.lights)K.userData.canShadow&&(K.shadow.autoUpdate=!1,L.push(K.shadow))}let D={ceiling:0,pendant:1,floor:2,spots:3,table:4,strip:9},U=E=>E.lights.some(B=>B.userData.canShadow),N=Math.max(1,Math.min(8,h.capabilities.maxTextures-6));function V(){let E=[...R.values()].filter(K=>K.cfg.level===_.id).sort((K,pt)=>(D[K.cfg.type]??9)-(D[pt.cfg.type]??9)),B=[],$=new Set;for(let K of E){if(B.length>=N)break;U(K)&&!$.has(K.cfg.room)&&(B.push(K),$.add(K.cfg.room))}for(let K of E){if(B.length>=N)break;U(K)&&!B.includes(K)&&B.push(K)}for(let K of R.values()){let pt=B.includes(K);for(let Gt of K.lights)Gt.userData.canShadow&&(Gt.castShadow=pt)}}let F=new Map;for(let E of t.acs){let B=new oh(E);F.set(E.id,B),A.get(E.level).group.add(B.group)}let z=new Map;for(let E of t.cameras||[]){let B=new ah(E);z.set(E.id,B),A.get(E.level).group.add(B.group)}let j=new Map;for(let E of t.vacuums||[]){let B=new gh(E,t,{onReturnTime:$=>e.setReturnTime?.(E.id,$)});j.set(E.id,B),A.get(E.level).group.add(B.group)}let q=new Map;for(let E of t.tvs||[]){let B=new vh(E);q.set(E.id,B),A.get(E.level).group.add(B.group)}let k=E=>({...e.state.vacuums[E],real:!e.isDemoVacuum(E)}),X=[],gt=null;function Pt(E){E&&!gt&&(gt=O0(d,t,[...A.values()],{azimuth:()=>Y.az})),gt&&(gt.set(E),gt.setLevel(_),pn(4))}function Ot(){for(let[E,{group:B}]of A)B.visible=b.get(E).elevation<=_.elevation;for(let E of[...R.values(),...F.values(),...z.values(),...j.values(),...q.values()])E.group.visible=E.cfg.level===_.id;X=[...[...q.values()].filter(E=>E.group.visible).map(E=>E.hit),...[...j.values()].filter(E=>E.group.visible).map(E=>E.hit),...[...R.values()].filter(E=>E.group.visible).map(E=>E.hit),...[...F.values()].filter(E=>E.group.visible).map(E=>E.hit),...[...z.values()].filter(E=>E.group.visible).map(E=>E.hit),...A.get(_.id).house.floors],V(),Q.target.position.set(x.x,_.elevation,x.z),gt?.setLevel(_),g=3}function qt(E){let B=Ii(w),$=Math.sin(B)*3.2+1.5,K=Math.cos(B)*3.2-1.5,pt=Ii(E-w),Gt=Math.cos(pt),ae=Math.sin(pt);Q.position.set(x.x+$*Gt+K*ae,_.elevation+10,x.z+K*Gt-$*ae)}let ie=new Ws(9348863,724503,.42);d.add(ie);let Q=new gs(11124991,.6);Q.castShadow=!0,Q.shadow.mapSize.set(2048,2048);let ht=Q.shadow.camera;ht.left=ht.bottom=-y*.85,ht.right=ht.top=y*.85,ht.near=1,ht.far=30,Ot(),Q.shadow.bias=-8e-4,Q.shadow.normalBias=.04,Q.shadow.radius=4,d.add(Q,Q.target);let J=new Je(4,4,{type:cn,samples:4}),Ut=new Zc(h,J);Ut.addPass(new Jc(d,u));let bt=new eo(new Et(4,4),.34,.5,1);c?.lighting?.({sky:ie,moon:Q,bloom:bt}),Ut.addPass(bt),Ut.addPass(new wa);let Y={az:w,el:S,dist:30,target:x.clone(),goal:{az:w,el:S,dist:30,target:x.clone()},zoom:1,focus:null,pan:new I,framed:x.clone()},$t={az:w,el:S,zoom:1,pan:new I},lt=(E,B)=>B+((E-B)%360+540)%360-180,ut=1,xt=1,Tt=0,Nt=0,Yt=new I,kt=new I,Jt=new I,Qt=new I;function O(E,B){let $=Ii(E),K=Ii(B);Qt.set(-Math.sin($)*Math.cos(K),-Math.sin(K),-Math.cos($)*Math.cos(K)),kt.set(Math.cos($),0,-Math.sin($)),Jt.crossVectors(kt,Qt)}function _e(E,B,$,K){O(B,$);let pt=E.getCenter(new I),Gt=Math.max(.3,(xt-Tt-Nt)/xt),ae=Math.tan(Ii(u.fov/2))*K*Gt,de=Math.tan(Ii(u.fov/2))*u.aspect*K,It=0;for(let oe=0;oe<8;oe++){Yt.set(oe&1?E.max.x:E.min.x,oe&2?E.max.y:E.min.y,oe&4?E.max.z:E.min.z).sub(pt);let ee=Yt.dot(Qt);It=Math.max(It,Math.abs(Yt.dot(kt))/de-ee,Math.abs(Yt.dot(Jt))/ae-ee)}return{dist:It,center:pt}}function le(){let E=Y.focus,B,$=.96,K=_.elevation,pt=_.wallHeight;if(E?.kind==="room"){let It=t.rooms.find(oe=>oe.id===E.id);B=new $e(new I(It.x,K,It.z),new I(It.x+It.w,K+pt*.75,It.z+It.d)),$=.84}else if(E?.kind==="camera"){let It=z.get(E.id),oe=It.group.getWorldPosition(new I),ee=new I(0,0,1).applyQuaternion(It.group.quaternion);B=new $e().setFromCenterAndSize(new I(oe.x+ee.x*1.5,K+1.1,oe.z+ee.z*1.5),new I(3.8,2.6,3.8)),$=.9}else if(E?.kind==="tv"){let It=q.get(E.id),oe=It.focusPoint(new I),ee=new I(0,0,1).applyQuaternion(It.group.quaternion),Me=It.cfg.width;B=new $e().setFromCenterAndSize(new I(oe.x+ee.x*.9,oe.y-.2,oe.z+ee.z*.9),new I(Me+1.6,Me*.8+.6,Me+1.6)),$=.9}else if(E?.kind==="vacuum"){let It=j.get(E.id),oe=It.roomOf(It.where)||It.cfg.room,ee=t.rooms.find(Me=>Me.id===oe);B=new $e(new I(ee.x,K,ee.z),new I(ee.x+ee.w,K+pt*.5,ee.z+ee.d)),$=.84}else if(E?.kind==="light"){let It=R.get(E.id),oe=It.group.getWorldPosition(new I),ee=It.cfg.festive?.kind==="tree",Me=ee?Math.max(1.6,It.cfg.festive.width+1):Math.max(2.2,(It.cfg.festive?.length??1)+.8),Fe=new I(0,0,1).applyQuaternion(It.group.quaternion),un=ee?oe.clone():oe.clone().addScaledVector(Fe,.9),jt=ee?It.cfg.festive.height+.2:pt;B=new $e().setFromCenterAndSize(new I(un.x,K+jt/2,un.z),new I(Me,jt,Me)),$=.86}else if(E?.kind==="ac"){let It=F.get(E.id),oe=It.group.getWorldPosition(new I),ee=new I(0,0,1).applyQuaternion(It.group.quaternion);B=new $e().setFromCenterAndSize(new I(oe.x+ee.x*1.3,K+1.25,oe.z+ee.z*1.3),new I(3.6,2.6,3.6)),$=.92}else{let It=_.bounds;B=new $e(new I(It.minX-.26,K-.32,It.minZ-.26),new I(It.maxX+.26,K+pt*.92,It.maxZ+.26))}let{dist:Gt,center:ae}=_e(B,Y.goal.az,Y.goal.el,$);Y.goal.dist=Gt*Y.zoom,Y.framed.copy(ae);let de=_.bounds;Y.goal.target.copy(ae).add(Y.pan),Y.goal.target.x=yh(Y.goal.target.x,de.minX-_h,de.maxX+_h),Y.goal.target.z=yh(Y.goal.target.z,de.minZ-_h,de.maxZ+_h),Y.pan.subVectors(Y.goal.target,ae)}function P(E,B,$){let K=Ii(Y.goal.az),pt=2*$*Math.tan(Ii(u.fov/2))/xt,Gt=-B*pt/Math.max(lM,Math.sin(Ii(Y.goal.el)));return{x:Math.cos(K)*E*pt-Math.sin(K)*Gt,z:-Math.sin(K)*E*pt-Math.cos(K)*Gt}}let T=!1;function W(){let E=Math.abs(lt(Y.goal.az,w)-w)>1||Math.abs(Y.goal.el-S)>1||Math.abs(Y.zoom-1)>.01||Y.pan.lengthSq()>.01;E!==T&&(T=E,o(E))}function Z(){["ac","camera","light","tv"].includes(Y.focus?.kind)||($t.az=Y.goal.az,$t.el=Y.goal.el),Y.focus||($t.zoom=Y.zoom,$t.pan.copy(Y.pan)),W()}function st(E,B=!1){let $=Rt||Bt||performance.now()<Kt,K=B?1:1-Math.exp(-E*($?28:5.5)),pt=Y.goal,Gt=Math.abs(pt.az-Y.az)+Math.abs(pt.el-Y.el)+Math.abs(pt.dist-Y.dist)*2+Y.target.distanceTo(pt.target)*4;Y.az+=(pt.az-Y.az)*K,Y.el+=(pt.el-Y.el)*K,Y.dist+=(pt.dist-Y.dist)*K,Y.target.lerp(pt.target,K),O(Y.az,Y.el),u.position.copy(Y.target).addScaledVector(Qt,-Y.dist),u.up.set(0,1,0),u.lookAt(Y.target);let ae=Ii(Y.az);for(let{house:de}of A.values())de.view(Math.sin(ae),Math.cos(ae));return B&&rt(),qt(Y.az),Gt>.002}function yt(E){let B=!1;for(let{house:$}of A.values()){let K=$.update(E);K&&(B=!0),K==="stopped"&&(v=!0)}return B&&rt(),B}let _t=[...R.values()].filter(E=>E.cfg.festive?.kind==="garland"&&E.cfg.mount&&!E.cfg.mount.interior);function rt(){for(let E of _t){let[B,$]=E.cfg.mount.out,K=A.get(E.cfg.level).house.standing(B,$);E.model.visible=K;for(let pt of E.lights)pt.visible=K}}function ft(E={}){let B=0;for(let[$,K]of R)K.apply(e.state.lights[$],{...E,delay:E.stagger?.25+B++*.06:0});for(let[$,K]of F)K.apply(e.state.acs[$],E);for(let[$,K]of z)K.apply(e.state.cameras[$],E);for(let[$,K]of j)K.apply(k($),E);for(let[$,K]of q)K.apply(e.state.tvs[$],E);Pt(e.state.festive),pn()}let nt=e.on(E=>{if(!(E.type==="tick"||E.type==="event")){if(E.type==="camera")z.get(E.id)?.apply(e.state.cameras[E.id]);else if(E.type==="tv"){let B=q.get(E.id);B?.apply(e.state.tvs[E.id]),E.key&&B?.pulse()}else if(E.type==="vacuum"){let B=j.get(E.id);E.locate?B?.locate():B?.apply(k(E.id))}else E.type==="light"?R.get(E.id).apply(e.state.lights[E.id]):E.type==="ac"?F.get(E.id).apply(e.state.acs[E.id]):ft();pn()}}),Mt=new Xs,mt=new Et,dt=null,St=null;function Ht(E){let B=i.getBoundingClientRect();mt.set((E.clientX-B.left)/B.width*2-1,-((E.clientY-B.top)/B.height)*2+1),Mt.setFromCamera(mt,u);let $=Mt.intersectObjects(X,!1);return $.length?($.find(pt=>pt.object.userData.kind!=="room")||$[0]).object.userData:null}function se(E){return E?.kind==="light"?R.get(E.id):E?.kind==="ac"?F.get(E.id):E?.kind==="camera"?z.get(E.id):E?.kind==="vacuum"?j.get(E.id):E?.kind==="tv"?q.get(E.id):null}function H(E){let B=se(E);return B?(B.anchor(Yt).project(u),{x:(Yt.x*.5+.5)*ut,y:(-Yt.y*.5+.5)*xt}):null}function Ft(E){if(dt?.kind===E?.kind&&dt?.id===E?.id)return;let $=se(dt);$&&($.hoverGoal=0),dt=E&&E.kind!=="room"?E:null;let K=se(dt);K&&(K.hoverGoal=1),i.style.cursor=dt?"pointer":St?.moved?"grabbing":"grab",n(dt?{...dt,...H(dt)}:null),pn()}let ct=new Map,Rt=null,Bt=null,wt=null,te=0,Kt=0,tt=()=>{let[E,B=E]=ct.values();return[E,B]},Ct=()=>{let[E,B]=tt();return Math.max(1,Math.hypot(E.x-B.x,E.y-B.y))},zt=(E,B)=>{let $=i.getBoundingClientRect();return{x:E-$.left-ut/2,y:B-$.top-xt/2-(Tt-Nt)/2}},Vt=()=>{let[E,B]=tt();return zt((E.x+B.x)/2,(E.y+B.y)/2)},ge=E=>{let B=P(E.x,E.y,Y.goal.dist);return{x:Y.goal.target.x+B.x,z:Y.goal.target.z+B.z}};function Ue(E,B){let $=P(B.x,B.y,Y.goal.dist);Y.pan.set(E.x-$.x-Y.framed.x,0,E.z-$.z-Y.framed.z),le(),Z(),pn()}function Qe(E,B,$){Y.zoom=yh(E,oM,aM),le(),Ue(B,$)}function en(){Rt={fingers:Math.min(2,ct.size),spread:Ct(),zoom:Y.zoom,spot:ge(Vt())}}let Fn=()=>Qe(Rt.zoom*Rt.spread/Ct(),Rt.spot,Vt());i.addEventListener("pointerdown",E=>{i.setPointerCapture(E.pointerId),ct.set(E.pointerId,{x:E.clientX,y:E.clientY});let B=E.pointerType==="mouse"&&(E.button===1||E.button===2||E.shiftKey);if(ct.size===2||B){en(),St=null,Ft(null),B&&(i.style.cursor="grabbing");return}ct.size>2||(St={x:E.clientX,y:E.clientY,az:Y.goal.az,el:Y.goal.el,moved:!1})}),i.addEventListener("pointermove",E=>{if(ct.has(E.pointerId)&&ct.set(E.pointerId,{x:E.clientX,y:E.clientY}),Rt){ct.size>=Rt.fingers&&Fn();return}if(St){let B=E.clientX-St.x,$=E.clientY-St.y;!St.moved&&Math.hypot(B,$)>5&&(St.moved=!0,Ft(null),i.style.cursor="grabbing"),St.moved&&(Y.goal.az=St.az-B*.35,Y.goal.el=yh(St.el+$*.3,sM,rM),le(),Z(),pn());return}Ft(Ht(E))});let On=E=>{if(ct.delete(E.pointerId),Rt){ct.size?ct.size>=2&&en():(Rt=null,i.style.cursor="grab");return}if(!St)return;let B=St.moved;if(St=null,i.style.cursor="grab",B)return;let $=Ht(E);if(!$){s(null);return}$.kind==="light"&&R.get($.id).bump(),s($),pn()};i.addEventListener("pointerup",On),i.addEventListener("pointercancel",E=>{ct.delete(E.pointerId),ct.size?Rt&&ct.size>=2&&en():(Rt=null,i.style.cursor="grab"),St=null}),i.addEventListener("contextmenu",E=>E.preventDefault()),i.addEventListener("pointerleave",()=>{St||Ft(null)}),i.addEventListener("wheel",E=>{E.preventDefault();let B=E.ctrlKey||E.metaKey,$=E.deltaMode===1||E.deltaX===0&&E.wheelDeltaY!==0&&E.wheelDeltaY%120===0;E.timeStamp-te>160&&(wt=$?"zoom":"pan"),te=E.timeStamp,Kt=performance.now()+200;let K=E.deltaMode===1?16:1;if(B||wt==="zoom"){let Gt=zt(E.clientX,E.clientY);Qe(Y.zoom*Math.exp(E.deltaY*K*(B?.0075:.0015)),ge(Gt),Gt);return}let pt=P(E.deltaX*K,E.deltaY*K,Y.goal.dist);Y.pan.x+=pt.x,Y.pan.z+=pt.z,le(),Z(),pn()},{passive:!1}),i.addEventListener("gesturestart",E=>{if(ct.size)return;E.preventDefault();let B=zt(E.clientX,E.clientY);Bt={zoom:Y.zoom,spot:ge(B),m:B}}),i.addEventListener("gesturechange",E=>{Bt&&(E.preventDefault(),Qe(Bt.zoom/E.scale,Bt.spot,Bt.m))}),i.addEventListener("gestureend",()=>{Bt=null}),i.style.cursor="grab";let Ve=0,Xe=0,Rs=0,Ni=0,Ui=!1,Cs=w;function pn(E=2){Ni=Math.max(Ni,E),Xe&&(clearTimeout(Xe),Xe=0),Ui&&!Ve&&(Rs=performance.now(),Ve=requestAnimationFrame(Ji))}function Ji(E){Ve=0;let B=Math.min(.05,(E-Rs)/1e3);Rs=E;let $=st(B);$=yt(B)||$;for(let pt of R.values())$=pt.update(B)||$;for(let pt of F.values())$=pt.update(B)||$;for(let pt of z.values())$=pt.update(B)||$;for(let pt of j.values())pt.group.visible&&($=pt.update(B)||$);for(let pt of q.values())pt.group.visible&&($=pt.update(B)&&!pt.animating||$);let K=!1;for(let pt of R.values())pt.animating&&pt.group.visible&&(K=!0);gt?.animating&&(gt.update(B),K=!0);for(let pt of j.values())pt.animating&&pt.group.visible&&(K=!0);for(let pt of q.values())pt.animating&&pt.group.visible&&(K=!0);if(g>0||!$&&(v||Math.abs(Y.az-Cs)>1)){if(g>0||v)for(let pt of L)pt.needsUpdate=!0;h.shadowMap.needsUpdate=!0,g=Math.max(0,g-1),v=!1,Cs=Y.az,$=!0}($||Ni>0||K)&&(Ut.render(B),Ni=Math.max(0,Ni-1),dt&&$&&n({...dt,...H(dt)})),Ui&&($||Ni>0)?Ve=requestAnimationFrame(Ji):Ui&&K&&(Xe=setTimeout(()=>{Xe=0,Ui&&!Ve&&(Ve=requestAnimationFrame(Ji))},1e3/30-16))}function hr(){let E=i.getBoundingClientRect();if(!E.width||!E.height)return;ut=E.width,xt=E.height;let B=Math.min(window.devicePixelRatio||1,2);h.setPixelRatio(B),h.setSize(ut,xt,!1),Ut.setPixelRatio(B),Ut.setSize(ut,xt),u.aspect=ut/xt,u.setViewOffset(ut,xt,0,-(Tt-Nt)/2,ut,xt),u.updateProjectionMatrix(),le(),pn(3)}let Ki=new sn(50,16/9,.05,40),po=new wa,hn={w:0,h:0,hdr:null,ldr:null,pixels:null};function Ph(E,B){hn.w===E&&hn.h===B||(hn.hdr?.dispose(),hn.ldr?.dispose(),hn.w=E,hn.h=B,hn.hdr=new Je(E,B,{type:cn}),hn.ldr=new Je(E,B),hn.pixels=new Uint8Array(E*B*4))}function Lh(E,B,$,K){let pt=z.get(E);if(!pt)return!1;Ph($,K),pt.lens(Ki),Ki.aspect=$/K,Ki.fov=A0(pt.cfg.fov,$/K),Ki.updateProjectionMatrix();let Gt=b.get(pt.cfg.level),ae=new Map,de=(ee,Me)=>{ae.set(ee,ee.visible),ee.visible=Me};if(Gt!==_){for(let[ee,{group:Me}]of A)de(Me,b.get(ee).elevation<=Gt.elevation);for(let ee of[...R.values(),...F.values(),...z.values(),...j.values(),...q.values()])de(ee.group,ee.cfg.level===Gt.id)}for(let ee of z.values())de(ee.cone,!1);let It=h.getRenderTarget();h.setRenderTarget(hn.hdr),h.clear(),h.render(d,Ki),po.renderToScreen=!1,po.render(h,hn.ldr,hn.hdr),h.readRenderTargetPixels(hn.ldr,0,0,$,K,hn.pixels),h.setRenderTarget(It);for(let[ee,Me]of ae)ee.visible=Me;let oe=$*4;for(let ee=0;ee<K;ee++)B.set(hn.pixels.subarray((K-1-ee)*oe,(K-ee)*oe),ee*oe);return!0}let mo={lights:R,acs:F,cameras:z,vacuums:j,tvs:q,renderFeed:Lh,get debug(){return null},setInsets(E,B){Tt=E,Nt=B,hr()},resize:hr,get level(){return _.id},setLevel(E){let B=b.get(E);!B||B===_||(_=B,Ot(),Y.focus&&et(Y.focus)!==_.id&&(Y.focus=null),qt(Y.az),le(),Z(),pn(4),r(_.id))},focus(E){let B=E&&et(E);B&&B!==_.id&&mo.setLevel(B),Y.focus=E,Y.zoom=E?1:$t.zoom,E?Y.pan.set(0,0,0):Y.pan.copy($t.pan),Y.goal.az=lt(E?.kind==="ac"?C(F.get(E.id).cfg):E?.kind==="camera"?C(z.get(E.id).cfg):E?.kind==="light"?G(R.get(E.id)):E?.kind==="tv"?at(q.get(E.id)):$t.az,Y.goal.az),Y.goal.el=E?.kind==="ac"?30:E?.kind==="camera"?36:E?.kind==="light"?24:E?.kind==="tv"?22:$t.el;for(let[$,K]of z)K.showCone(E?.kind==="camera"&&E.id===$);le(),W(),pn()},resetView(){$t.az=w,$t.el=S,$t.zoom=1,$t.pan.set(0,0,0),Y.zoom=1,Y.pan.set(0,0,0);let E=Y.focus?.kind==="ac"?F.get(Y.focus.id):Y.focus?.kind==="camera"?z.get(Y.focus.id):null;Y.goal.az=lt(E?C(E.cfg):w,Y.goal.az),Y.goal.el=Y.focus?.kind==="ac"?30:Y.focus?.kind==="camera"?36:S,le(),W(),pn()},intro(){ft({instant:!0});for(let E of R.values())E.level=0,E.write();for(let E of F.values())E.power=0;ft({stagger:!0});for(let[E,B]of z)B.apply(e.state.cameras[E],{instant:!0});le(),Y.az=Y.goal.az-16,Y.el=Y.goal.el+9,Y.dist=Y.goal.dist*1.28,Y.target.copy(Y.goal.target),pn(4)},setRunning(E){Ui=E,E?pn(4):(Ve&&(cancelAnimationFrame(Ve),Ve=0),Xe&&(clearTimeout(Xe),Xe=0))},dispose(){nt(),Ui=!1,Xe&&clearTimeout(Xe),gt?.dispose(),Ve&&cancelAnimationFrame(Ve),Ve=0,Ut.dispose(),J.dispose(),hn.hdr?.dispose(),hn.ldr?.dispose(),po.dispose(),h.dispose(),h.forceContextLoss()},santa(){gt?.santa(),pn()},settle(E=6){for(let B=0;B<E;B+=.05){st(.05),yt(.05);for(let $ of R.values())$.update(.05);for(let $ of F.values())$.update(.05);for(let $ of z.values())$.update(.05);for(let $ of j.values())$.update(.05);for(let $ of q.values())$.update(.05);gt?.update(.05)}for(let B of L)B.needsUpdate=!0;h.shadowMap.needsUpdate=!0,Ut.render(0)}},C=E=>w+(cM[E.wall]??0),G=E=>E.cfg.festive?.kind!=="garland"?$t.az:Ee.radToDeg(E.group.rotation.y),at=E=>Ee.radToDeg(E.group.rotation.y)+18;function et(E){return E.kind==="room"?t.rooms.find(B=>B.id===E.id)?.level:(E.kind==="ac"?F:E.kind==="camera"?z:E.kind==="vacuum"?j:E.kind==="tv"?q:R).get(E.id)?.cfg.level}return ft({instant:!0}),hr(),st(0,!0),mo}var cM={north:-14,west:14,south:0,east:0};var Ge={maxFileBytes:2097152,maxFloors:10,maxRooms:200,maxWalls:1200,maxOpenings:500,maxFurniture:1e3,maxDeviceAnchors:1e3,maxPolygonVertices:128,maxCoordinateAbs:500,minWallHeight:1.5,maxWallHeight:10,minWallThickness:.04,maxWallThickness:1.2},bd=["natural","architectural","night"],Md=["living_room","dining_room","kitchen","open_kitchen","bedroom","master_bedroom","kids_room","study","bathroom","balcony","hallway","entryway","storage","laundry","utility","cloakroom","other"],wd=["exterior","interior","load_bearing","partition","railing","open"],Sd=["door","window","opening"],Ed=["single","double","sliding","balcony_sliding","pocket","french"],Td=["standard","floor_to_ceiling","bay","casement","fixed"],Ad=["archway","open_passage","pass_through"],Rd={light_oak:{id:"light_oak",name:"Light Oak",zh:"\u6D45\u6A61\u6728",category:"floor",color:"#cfb28e",roughness:.78,pattern:"planks"},oak:{id:"oak",name:"Natural Oak",zh:"\u81EA\u7136\u6A61\u6728",category:"floor",color:"#c49f76",roughness:.76,pattern:"planks"},walnut:{id:"walnut",name:"Walnut",zh:"\u80E1\u6843\u6728",category:"floor",color:"#8f6b53",roughness:.75,pattern:"planks"},pale_ash:{id:"pale_ash",name:"Pale Ash",zh:"\u6D45\u767D\u8721\u6728",category:"floor",color:"#ddd2c1",roughness:.8,pattern:"planks"},tile:{id:"tile",name:"Matte Tile",zh:"\u54D1\u5149\u74F7\u7816",category:"floor",color:"#d8d5ce",roughness:.62,pattern:"tiles"},terrazzo:{id:"terrazzo",name:"Terrazzo",zh:"\u6C34\u78E8\u77F3",category:"floor",color:"#dbd6cd",roughness:.68,pattern:"tiles"},stone:{id:"stone",name:"Warm Stone",zh:"\u6696\u7070\u77F3\u6750",category:"floor",color:"#b5b1a8",roughness:.72,pattern:"tiles"},marble:{id:"marble",name:"Soft Marble",zh:"\u6D45\u8272\u5927\u7406\u77F3",category:"floor",color:"#e9e6e0",roughness:.45,pattern:"tiles"},concrete:{id:"concrete",name:"Microcement",zh:"\u5FAE\u6C34\u6CE5",category:"floor",color:"#c7c3bc",roughness:.85,pattern:"solid"},carpet:{id:"carpet",name:"Warm Wool",zh:"\u6D45\u8272\u5730\u6BEF",category:"floor",color:"#d8d0c4",roughness:.95,pattern:"solid"},decking:{id:"decking",name:"Balcony Wood",zh:"\u9633\u53F0\u9632\u8150\u6728",category:"floor",color:"#b69574",roughness:.82,pattern:"planks"}},G0={warm_white:{id:"warm_white",name:"Warm White",zh:"\u6696\u767D\u5899\u6F06",category:"wall",color:"#f2ede4",roughness:.94},pure_white:{id:"pure_white",name:"Pure White",zh:"\u5EFA\u7B51\u7EAF\u767D",category:"wall",color:"#f6f5f2",roughness:.94},soft_greige:{id:"soft_greige",name:"Soft Greige",zh:"\u6D45\u6696\u7070",category:"wall",color:"#e3ddd3",roughness:.94},warm_plaster:{id:"warm_plaster",name:"Warm Plaster",zh:"\u827A\u672F\u7070\u6CE5",category:"wall",color:"#e8e0d4",roughness:.92},ceramic_tile:{id:"ceramic_tile",name:"Wall Tile",zh:"\u536B\u751F\u95F4\u5899\u7816",category:"wall",color:"#ebe8e2",roughness:.65},oak_slat:{id:"oak_slat",name:"Oak Slat Panel",zh:"\u6A61\u6728\u683C\u6805",category:"wall",color:"#c8ab88",roughness:.78},charcoal:{id:"charcoal",name:"Warm Charcoal",zh:"\u6DF1\u70AD\u7070\u5899",category:"wall",color:"#3b3d42",capColor:"#52555c",roughness:.9},matte_black:{id:"matte_black",name:"Matte Black",zh:"\u54D1\u5149\u9ED1\u5899",category:"wall",color:"#27292e",capColor:"#3d4047",roughness:.88}},W0={sofa:{type:"sofa",category:"living_room",name:"Sofa",zh:"\u6C99\u53D1",dimensions:{width:2.3,depth:.95,height:.82},subtypes:["standard","l_shaped","sectional","loveseat"],defaultColor:"#f0e7d8",mount:"floor"},armchair:{type:"armchair",category:"living_room",name:"Armchair",zh:"\u5355\u4EBA\u6C99\u53D1",dimensions:{width:.92,depth:.88,height:.8},subtypes:["standard","lounge"],defaultColor:"#d8cbb8",mount:"floor"},coffee_table:{type:"coffee_table",category:"living_room",name:"Coffee Table",zh:"\u8336\u51E0",dimensions:{width:1.15,depth:.65,height:.38},subtypes:["rectangular","round","oval"],defaultColor:"#c9a985",mount:"floor"},tv:{type:"tv",category:"living_room",name:"TV",zh:"\u7535\u89C6",dimensions:{width:1.45,depth:.08,height:.84},subtypes:["wall_mounted","stand"],defaultColor:"#2a2c30",mount:"wall_or_surface",defaultElevation:.55},tv_stand:{type:"tv_stand",category:"living_room",name:"TV Stand",zh:"\u7535\u89C6\u67DC",dimensions:{width:2,depth:.44,height:.48},subtypes:["standard","floating"],defaultColor:"#c4a27d",mount:"floor"},sideboard:{type:"sideboard",category:"living_room",name:"Sideboard",zh:"\u8FB9\u67DC",dimensions:{width:1.5,depth:.42,height:.78},subtypes:["standard","console"],defaultColor:"#c4a27d",mount:"floor"},rug:{type:"rug",category:"living_room",name:"Rug",zh:"\u5730\u6BEF",dimensions:{width:2.4,depth:1.7,height:.018},subtypes:["rectangular","round"],defaultColor:"#dfd6c8",mount:"floor",flat:!0},floor_lamp:{type:"floor_lamp",category:"living_room",name:"Floor Lamp",zh:"\u843D\u5730\u706F",dimensions:{width:.38,depth:.38,height:1.62},subtypes:["standard","arc"],defaultColor:"#f5efe4",mount:"floor"},bookshelf:{type:"bookshelf",category:"living_room",name:"Bookshelf",zh:"\u4E66\u67B6",dimensions:{width:1,depth:.34,height:1.9},subtypes:["standard","low"],defaultColor:"#c29f78",mount:"floor"},double_bed:{type:"double_bed",category:"bedroom",name:"Double Bed",zh:"\u53CC\u4EBA\u5E8A",dimensions:{width:1.8,depth:2.12,height:1.02},subtypes:["queen","king","platform"],defaultColor:"#d7cab9",mount:"floor"},single_bed:{type:"single_bed",category:"bedroom",name:"Single Bed",zh:"\u5355\u4EBA\u5E8A",dimensions:{width:1.2,depth:2.05,height:.96},subtypes:["standard","kids"],defaultColor:"#d5cbbd",mount:"floor"},nightstand:{type:"nightstand",category:"bedroom",name:"Nightstand",zh:"\u5E8A\u5934\u67DC",dimensions:{width:.48,depth:.42,height:.5},subtypes:["standard","round"],defaultColor:"#c3a27d",mount:"floor"},wardrobe:{type:"wardrobe",category:"bedroom",name:"Wardrobe",zh:"\u8863\u67DC",dimensions:{width:1.8,depth:.6,height:2.25},subtypes:["hinged","sliding","walk_in"],defaultColor:"#eee9e0",mount:"floor"},desk:{type:"desk",category:"bedroom",name:"Desk",zh:"\u4E66\u684C",dimensions:{width:1.4,depth:.68,height:.75},subtypes:["standard","l_shaped","vanity_desk"],defaultColor:"#c7a682",mount:"floor"},chair:{type:"chair",category:"bedroom",name:"Chair",zh:"\u6905\u5B50",dimensions:{width:.5,depth:.52,height:.84},subtypes:["desk","accent","stool"],defaultColor:"#b79776",mount:"floor"},dresser:{type:"dresser",category:"bedroom",name:"Dresser",zh:"\u6597\u67DC",dimensions:{width:1.2,depth:.46,height:.82},subtypes:["standard"],defaultColor:"#ede8df",mount:"floor"},dining_table:{type:"dining_table",category:"dining_kitchen",name:"Dining Table",zh:"\u9910\u684C",dimensions:{width:1.6,depth:.9,height:.75},subtypes:["rectangular","round"],defaultColor:"#c39f78",mount:"floor"},dining_chair:{type:"dining_chair",category:"dining_kitchen",name:"Dining Chair",zh:"\u9910\u6905",dimensions:{width:.46,depth:.48,height:.82},subtypes:["standard"],defaultColor:"#b59472",mount:"floor"},dining_set:{type:"dining_set",category:"dining_kitchen",name:"Dining Set",zh:"\u9910\u684C\u6905\u7EC4\u5408",dimensions:{width:1.6,depth:1.7,height:.82},subtypes:["4_seat","6_seat","round_4"],defaultColor:"#c39f78",mount:"floor"},kitchen_cabinet:{type:"kitchen_cabinet",category:"dining_kitchen",name:"Kitchen Cabinet",zh:"\u6A71\u67DC",dimensions:{width:2.2,depth:.62,height:.88},subtypes:["base","with_upper","tall","island"],defaultColor:"#eae5dc",mount:"floor"},fridge:{type:"fridge",category:"dining_kitchen",name:"Refrigerator",zh:"\u51B0\u7BB1",dimensions:{width:.72,depth:.7,height:1.92},subtypes:["standard","double_door","built_in"],defaultColor:"#d9d8d4",mount:"floor"},dishwasher:{type:"dishwasher",category:"dining_kitchen",name:"Dishwasher",zh:"\u6D17\u7897\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["built_in","freestanding"],defaultColor:"#dedcd6",mount:"floor"},stove:{type:"stove",category:"dining_kitchen",name:"Stove / Cooktop",zh:"\u7076\u53F0",dimensions:{width:.75,depth:.58,height:.88},subtypes:["cooktop_unit","range","induction"],defaultColor:"#2d2f33",mount:"floor"},sink:{type:"sink",category:"dining_kitchen",name:"Kitchen Sink",zh:"\u6C34\u69FD",dimensions:{width:.8,depth:.6,height:.88},subtypes:["single","double"],defaultColor:"#e6e3dc",mount:"floor"},toilet:{type:"toilet",category:"bathroom",name:"Toilet",zh:"\u9A6C\u6876",dimensions:{width:.4,depth:.66,height:.78},subtypes:["standard","wall_hung","smart"],defaultColor:"#f5f3ef",mount:"floor"},vanity:{type:"vanity",category:"bathroom",name:"Bathroom Vanity",zh:"\u6D17\u624B\u53F0",dimensions:{width:1,depth:.5,height:.85},subtypes:["single","double"],defaultColor:"#c4a27d",mount:"floor"},shower:{type:"shower",category:"bathroom",name:"Shower Enclosure",zh:"\u6DCB\u6D74\u623F",dimensions:{width:.95,depth:.95,height:2.05},subtypes:["corner","walk_in","alcove"],defaultColor:"#d8e3e1",mount:"floor"},bathtub:{type:"bathtub",category:"bathroom",name:"Bathtub",zh:"\u6D74\u7F38",dimensions:{width:1.68,depth:.78,height:.58},subtypes:["freestanding","built_in"],defaultColor:"#f6f4f0",mount:"floor"},washing_machine:{type:"washing_machine",category:"other",name:"Washing Machine",zh:"\u6D17\u8863\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load","stacked"],defaultColor:"#f1efea",mount:"floor"},dryer:{type:"dryer",category:"other",name:"Dryer",zh:"\u70D8\u5E72\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load"],defaultColor:"#eceae4",mount:"floor"},air_conditioner:{type:"air_conditioner",category:"other",name:"Air Conditioner",zh:"\u7A7A\u8C03",dimensions:{width:.92,depth:.24,height:.3},subtypes:["wall_split","floor_standing","ceiling_cassette"],defaultColor:"#f4f2ee",mount:"wall",defaultElevation:2.15},robot_vacuum:{type:"robot_vacuum",category:"other",name:"Robot Vacuum",zh:"\u626B\u5730\u673A\u5668\u4EBA",dimensions:{width:.4,depth:.44,height:.46},subtypes:["dock","compact"],defaultColor:"#eeece7",mount:"floor"},curtain:{type:"curtain",category:"other",name:"Curtain",zh:"\u7A97\u5E18",dimensions:{width:2,depth:.14,height:2.45},subtypes:["drapes","sheer","blinds"],defaultColor:"#ebe3d5",mount:"wall"},storage_cabinet:{type:"storage_cabinet",category:"other",name:"Storage Cabinet",zh:"\u50A8\u7269\u67DC",dimensions:{width:1,depth:.45,height:2.1},subtypes:["tall","shoe_cabinet","utility"],defaultColor:"#ece7de",mount:"floor"},stairs:{type:"stairs",category:"other",name:"Stairs",zh:"\u697C\u68AF",dimensions:{width:1,depth:2.8,height:2.8},subtypes:["straight","l_shaped"],defaultColor:"#d6cfc4",mount:"floor"}},V0={bed:"double_bed",coffeeTable:"coffee_table",diningSet:"dining_set",kitchen:"kitchen_cabinet",island:"kitchen_cabinet",tvStand:"tv_stand",tv_cabinet:"tv_stand",floorLamp:"floor_lamp",diningTable:"dining_table",diningChair:"dining_chair",washingMachine:"washing_machine",airConditioner:"air_conditioner",robotVacuum:"robot_vacuum",storageCabinet:"storage_cabinet",refrigerator:"fridge"};var Cd=["light","switch","climate","cover","sensor","binary_sensor","media_player","vacuum","camera","fan"];function As(i){return!i||typeof i!="string"?null:Object.hasOwn(W0,i)?i:Object.hasOwn(V0,i)?V0[i]:null}function nr(i){let t=As(i);return t?W0[t]:null}function re(i,t=4){let e=10**t;return Math.round(i*e)/e}function Li(i,t){return Math.hypot(t[0]-i[0],t[1]-i[1])}function Pi(i,t,e=1e-4){return Math.abs(i[0]-t[0])<=e&&Math.abs(i[1]-t[1])<=e}function Id(i){if(!Array.isArray(i)||i.length<3)return 0;let t=0;for(let e=0;e<i.length;e++){let[n,s]=i[e],[r,o]=i[(e+1)%i.length];t+=n*o-r*s}return t/2}function Mh(i){return Math.abs(Id(i))}function X0(i){let t=Pd(i);return t.length<3?t:Id(t)<0?[...t].reverse():t}function Pd(i,t=1e-4){if(!Array.isArray(i))return[];let e=[];for(let n of i){if(!Array.isArray(n)||n.length!==2||!Number.isFinite(n[0])||!Number.isFinite(n[1]))continue;let s=e[e.length-1];(!s||!Pi(s,n,t))&&e.push([re(n[0]),re(n[1])])}for(;e.length>1&&Pi(e[0],e[e.length-1],t);)e.pop();return e}function ir(i){let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let[r,o]of i)r<t&&(t=r),o<e&&(e=o),r>n&&(n=r),o>s&&(s=o);return{minX:t,minZ:e,maxX:n,maxZ:s,width:n-t,depth:s-e}}function bh(i){let t=Id(i)*2;if(Math.abs(t)<1e-8){let s=ir(i);return[(s.minX+s.maxX)/2,(s.minZ+s.maxZ)/2]}let e=0,n=0;for(let s=0;s<i.length;s++){let[r,o]=i[s],[a,l]=i[(s+1)%i.length],c=r*l-a*o;e+=(r+a)*c,n+=(o+l)*c}return[re(e/(3*t)),re(n/(3*t))]}function hM(i,t,e,n,s=1e-6){let r=(d,u,f)=>(u[0]-d[0])*(f[1]-d[1])-(u[1]-d[1])*(f[0]-d[0]),o=(d,u,f)=>f[0]>=Math.min(d[0],u[0])-s&&f[0]<=Math.max(d[0],u[0])+s&&f[1]>=Math.min(d[1],u[1])-s&&f[1]<=Math.max(d[1],u[1])+s,a=r(e,n,i),l=r(e,n,t),c=r(i,t,e),h=r(i,t,n);if((a>s&&l<-s||a<-s&&l>s)&&(c>s&&h<-s||c<-s&&h>s))return!0;if(Math.abs(a)<=s&&Math.abs(l)<=s&&Math.abs(c)<=s&&Math.abs(h)<=s){let d=t[0]-i[0],u=t[1]-i[1],f=d*d+u*u;if(f<s*s)return!1;let m=((e[0]-i[0])*d+(e[1]-i[1])*u)/f,M=((n[0]-i[0])*d+(n[1]-i[1])*u)/f,p=Math.max(0,Math.min(m,M));return Math.min(1,Math.max(m,M))-p>s}return Math.abs(a)<=s&&o(e,n,i)?!Pi(i,e,s)&&!Pi(i,n,s):Math.abs(l)<=s&&o(e,n,t)?!Pi(t,e,s)&&!Pi(t,n,s):Math.abs(c)<=s&&o(i,t,e)?!Pi(e,i,s)&&!Pi(e,t,s):Math.abs(h)<=s&&o(i,t,n)?!Pi(n,i,s)&&!Pi(n,t,s):!1}function q0(i){let t=i.length;if(t<4)return!1;for(let e=0;e<t;e++){let n=i[e],s=i[(e+1)%t];for(let r=e+2;r<t;r++){if(e===0&&r===t-1)continue;let o=i[r],a=i[(r+1)%t];if(hM(n,s,o,a))return!0}}return!1}function $0(i,t,e,n=.001){let s=sr(i,t,e);return s.distance<=n&&s.t>=-1e-4&&s.t<=1+1e-4}function $n(i,t,e=!0,n=.001){if(!Array.isArray(t)||t.length<3)return!1;let[s,r]=i;if(e){for(let a=0;a<t.length;a++)if($0(i,t[a],t[(a+1)%t.length],n))return!0}let o=!1;for(let a=0,l=t.length-1;a<t.length;l=a++){let[c,h]=t[a],[d,u]=t[l];h>r!=u>r&&s<(d-c)*(r-h)/(u-h+1e-15)+c&&(o=!o)}return o}function Y0(i,t,e=.01){let n=ir(i),s=ir(t);if(n.maxX<=s.minX+e||s.maxX<=n.minX+e||n.maxZ<=s.minZ+e||s.maxZ<=n.minZ+e)return!1;for(let a of i)if($n(a,t,!1)&&!oo(a,t,e))return!0;for(let a of t)if($n(a,i,!1)&&!oo(a,i,e))return!0;for(let a=0;a<i.length;a++){let l=i[a],c=i[(a+1)%i.length],h=[(l[0]+c[0])/2,(l[1]+c[1])/2];if($n(h,t,!1)&&!oo(h,t,e))return!0;for(let d=0;d<t.length;d++){let u=t[d],f=t[(d+1)%t.length];if(uM(l,c,u,f,e))return!0}}for(let a=0;a<t.length;a++){let l=t[a],c=t[(a+1)%t.length],h=[(l[0]+c[0])/2,(l[1]+c[1])/2];if($n(h,i,!1)&&!oo(h,i,e))return!0}let r=bh(i);if($n(r,t,!1)&&!oo(r,t,e))return!0;let o=bh(t);return!!($n(o,i,!1)&&!oo(o,i,e))}function oo(i,t,e=.01){for(let n=0;n<t.length;n++)if($0(i,t[n],t[(n+1)%t.length],e))return!0;return!1}function uM(i,t,e,n,s=1e-4){let r=(h,d,u)=>(d[0]-h[0])*(u[1]-h[1])-(d[1]-h[1])*(u[0]-h[0]),o=r(e,n,i),a=r(e,n,t),l=r(i,t,e),c=r(i,t,n);return(o>s&&a<-s||o<-s&&a>s)&&(l>s&&c<-s||l<-s&&c>s)}function sr(i,t,e){let n=e[0]-t[0],s=e[1]-t[1],r=n*n+s*s;if(r<1e-12)return{point:[t[0],t[1]],t:0,rawT:0,distance:Li(i,t),along:0,length:0};let o=Math.sqrt(r),a=((i[0]-t[0])*n+(i[1]-t[1])*s)/r,l=Math.max(0,Math.min(1,a)),c=[t[0]+n*l,t[1]+s*l];return{point:c,t:l,rawT:a,distance:Li(i,c),along:l*o,length:o}}function Ld(i,t){let e=t[0]-i[0],n=t[1]-i[1],s=Math.hypot(e,n);if(s<1e-9)return null;let r=e/s,o=n/s;(r<-1e-7||Math.abs(r)<=1e-7&&o<0)&&(r=-r,o=-o);let a=-o,l=r,c=a*i[0]+l*i[1],h=r*i[0]+o*i[1],d=r*t[0]+o*t[1];return{ux:r,uz:o,nx:a,nz:l,d:c,tMin:Math.min(h,d),tMax:Math.max(h,d),angleDeg:Math.round(Math.atan2(o,r)*180/Math.PI*10)/10}}function Dd(i,t){return[re(i.nx*i.d+i.ux*t),re(i.nz*i.d+i.uz*t)]}function Z0(i,t,e,n=0){let s=n*Math.PI/180,r=Math.cos(s),o=Math.sin(s),a=t/2,l=e/2;return[[-a,-l],[a,-l],[a,l],[-a,l]].map(([h,d])=>[re(i[0]+h*r+d*o),re(i[1]-h*o+d*r)])}function Nd([i,t,e,n]){return[[re(i),re(t)],[re(i+e),re(t)],[re(i+e),re(t+n)],[re(i),re(t+n)]]}var J0=.2,fM=.12,pM=.1,mM=.28,gM=2.8,K0=.6,xM=.03,vM=.12;function yM(i,t,e){let n=[];function s(a){for(let c of n){let h=Math.abs(c.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h<=K0&&Math.abs(c.line.d-a.d)<=xM)return c}let l={line:a,edges:[]};return n.push(l),l}for(let a of i){let l=a.polygon;if(!Array.isArray(l)||l.length<3)continue;let c=new Set(a.openSides||[]);for(let h=0;h<l.length;h++){let d=l[h],u=l[(h+1)%l.length],f=Li(d,u);if(f<.02)continue;let m=Ld(d,u);if(!m)continue;let M=s(m),p=u[0]-d[0],y=(u[1]-d[1])/f,b=-p/f;M.edges.push({roomId:a.id,roomType:a.type||"other",edgeIndex:h,tMin:m.tMin,tMax:m.tMax,outX:y,outZ:b,open:c.has(h),wallMaterial:a.wallMaterial||"warm_white",ceilingHeight:a.ceilingHeight||t})}}let r=[],o=1;for(let a of n){let l=[];for(let d of a.edges)l.push(d.tMin,d.tMax);l.sort((d,u)=>d-u);let c=[];for(let d of l)(!c.length||d-c[c.length-1]>.015)&&c.push(d);let h=[];for(let d=0;d<c.length-1;d++){let u=c[d],f=c[d+1];if(f-u<.02)continue;let m=(u+f)/2,M=a.edges.filter(g=>g.tMin<=m+1e-4&&g.tMax>=m-1e-4);if(!M.length)continue;let p=[...new Set(M.map(g=>g.roomId))].sort(),x=p.length>1,y=M.every(g=>g.open),b=!x&&M[0].roomType==="balcony",_=x?"interior":"exterior";y?_="open":b&&(_="railing");let w={t0:u,t1:f,rooms:p,kind:_,outwardNormal:x?null:[re(M[0].outX,5),re(M[0].outZ,5)],thickness:_==="exterior"?J0:_==="railing"?.1:fM,height:_==="railing"?1.05:x?e??t:t,material:M[0].wallMaterial||"warm_white"},S=h[h.length-1];S&&Math.abs(S.t1-w.t0)<.015&&S.kind===w.kind&&S.rooms.join(",")===w.rooms.join(",")&&S.material===w.material?S.t1=w.t1:h.push(w)}for(let d of h){let u=Dd(a.line,d.t0),f=Dd(a.line,d.t1),M=`wall_${d.rooms.join("_")}_${o++}`;r.push({id:M,start:u,end:f,length:re(Li(u,f)),thickness:d.thickness,height:d.height,kind:d.kind,material:d.material,rooms:d.rooms,outwardNormal:d.outwardNormal,derived:!0,line:a.line,t0:d.t0,t1:d.t1})}}return r}function _M(i,t,e){let n=i.map(r=>({...r})),s=new Map(n.map(r=>[r.id,r]));for(let r of t||[]){if(!r||!Array.isArray(r.start)||!Array.isArray(r.end))continue;let o=Li(r.start,r.end);if(o<.02)continue;if(r.id&&s.has(r.id)){let c=s.get(r.id);r.thickness!=null&&(c.thickness=r.thickness),r.height!=null&&(c.height=r.height),r.kind!=null&&(c.kind=r.kind),r.material!=null&&(c.material=r.material),r.confidence!=null&&(c.confidence=r.confidence),r.estimated!=null&&(c.estimated=r.estimated),r.uncertain!=null&&(c.uncertain=r.uncertain),r.notes!=null&&(c.notes=r.notes),c.overridden=!0;continue}let a=Ld(r.start,r.end),l=!1;if(a&&r.kind!=="partition")for(let c of n){let h=Math.abs(c.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h>K0||Math.abs(c.line.d-a.d)>.05)continue;let d=Math.max(c.t0,a.tMin),f=Math.min(c.t1,a.tMax)-d;f>.15&&f>=Math.min(c.length,o)*.5&&(r.id&&!s.has(r.id)&&(s.delete(c.id),c.id=r.id,s.set(c.id,c)),r.thickness!=null&&(c.thickness=r.thickness),r.height!=null&&(c.height=r.height),r.kind!=null&&(c.kind=r.kind),r.material!=null&&(c.material=r.material),r.confidence!=null&&(c.confidence=r.confidence),r.estimated!=null&&(c.estimated=r.estimated),r.uncertain!=null&&(c.uncertain=r.uncertain),r.notes!=null&&(c.notes=r.notes),c.overridden=!0,l=!0)}if(!l){let c=r.id||`wall_custom_${n.length+1}`,h=r.kind||"partition",d={id:c,start:[re(r.start[0]),re(r.start[1])],end:[re(r.end[0]),re(r.end[1])],length:re(o),thickness:r.thickness??(h==="exterior"?J0:h==="load_bearing"?.24:pM),height:r.height??(h==="railing"?1.05:e),kind:h,material:r.material||"warm_white",rooms:Array.isArray(r.rooms)?[...r.rooms]:[],outwardNormal:null,derived:!1,line:a,t0:a?.tMin??0,t1:a?.tMax??o,...r.confidence!=null?{confidence:r.confidence}:{},...r.estimated!=null?{estimated:r.estimated}:{},...r.uncertain!=null?{uncertain:r.uncertain}:{},...r.notes!=null?{notes:r.notes}:{}};n.push(d),s.set(c,d)}}return n}function bM(i,t,e){let n=new Map(t.map(r=>[r.id,r])),s=[];for(let r=0;r<(i||[]).length;r++){let o=i[r];if(!o)continue;let a=o.kind||(o.type==="window"?"window":o.type==="open"?"opening":"door"),l=a==="window"?o.subtype==="floor_to_ceiling"?.1:o.subtype==="bay"?.5:.85:0,c=a==="window"?o.subtype==="floor_to_ceiling"?Math.min(2.45,e-.15):1.45:a==="door"?o.subtype==="balcony_sliding"?Math.min(2.35,e-.15):2.1:Math.min(2.35,e-.1),h=o.sillHeight??o.sill??l,d=o.height??(o.head!=null?Math.max(.3,o.head-h):c),u=o.wallId?n.get(o.wallId):null,f=o.offset,m=o.width,M=o.from,p=o.to;if(Array.isArray(M)&&Array.isArray(p)){let x=Li(M,p),y=[(M[0]+p[0])/2,(M[1]+p[1])/2];if(!u){let b=null,_=1/0;for(let w of t){let S=sr(M,w.start,w.end),g=sr(p,w.start,w.end),v=sr(y,w.start,w.end),A=Math.max(S.distance,g.distance,v.distance),R=Math.abs(g.along-S.along);A<=vM&&R>=x*.5&&A<_&&(_=A,b=w)}u=b}if(u){let b=sr(M,u.start,u.end),_=sr(p,u.start,u.end),w=Math.min(b.along,_.along),S=Math.max(b.along,_.along);f=re(w),m=re(Math.max(.05,S-w)),M=[re(u.start[0]+(u.end[0]-u.start[0])/u.length*w),re(u.start[1]+(u.end[1]-u.start[1])/u.length*w)],p=[re(u.start[0]+(u.end[0]-u.start[0])/u.length*S),re(u.start[1]+(u.end[1]-u.start[1])/u.length*S)]}}else if(u&&Number.isFinite(f)&&Number.isFinite(m)&&u.length>1e-4){let x=Math.max(0,Math.min(u.length,f)),y=Math.max(x,Math.min(u.length,f+m)),b=(u.end[0]-u.start[0])/u.length,_=(u.end[1]-u.start[1])/u.length;M=[re(u.start[0]+b*x),re(u.start[1]+_*x)],p=[re(u.start[0]+b*y),re(u.start[1]+_*y)]}s.push({...o,id:o.id||`${a}_${r+1}`,kind:a,subtype:o.subtype||(a==="door"?"single":a==="window"?"standard":"open_passage"),wallId:u?u.id:o.wallId||null,offset:Number.isFinite(f)?re(f):null,width:Number.isFinite(m)?re(m):Array.isArray(M)&&Array.isArray(p)?re(Li(M,p)):.9,from:Array.isArray(M)?[re(M[0]),re(M[1])]:null,to:Array.isArray(p)?[re(p[0]),re(p[1])]:null,sillHeight:re(h),height:re(d),hostAttached:!!u})}return s}function or(i){if(!i||typeof i!="object"||Array.isArray(i))throw new Error("Floor plan must be a JSON object");let t=0,e=(i.floors||[]).map((r,o)=>{let a=Number.isFinite(r.height)&&r.height>0?r.height:gM,l=Number.isFinite(r.slabThickness)&&r.slabThickness>0?r.slabThickness:mM,c=Number.isFinite(r.elevation)?r.elevation:t;t=c+a+l;let h=(r.rooms||[]).map(b=>{let _=Array.isArray(b.polygon)?b.polygon:Array.isArray(b.rect)?Nd(b.rect):[],w=X0(_),S=w.length>=3?ir(w):{minX:0,minZ:0,maxX:0,maxZ:0,width:0,depth:0},g=re(Mh(w),2),v=w.length>=3?bh(w):[0,0];return{...b,id:b.id,name:b.name||b.id,type:b.type||"other",polygon:w,floorMaterial:b.floorMaterial||"light_oak",wallMaterial:b.wallMaterial||"warm_white",ceilingHeight:b.ceilingHeight??a,bounds:S,area:g,centroid:v}}),d=yM(h,a,r.interiorWallHeight),u=_M(d,r.walls,a),f=bM(r.openings,u,a),m=(r.furniture||[]).map((b,_)=>{let w=As(b.type)||b.type,S=nr(w),g={width:b.dimensions?.width??S?.dimensions.width??.8,depth:b.dimensions?.depth??S?.dimensions.depth??.6,height:b.dimensions?.height??S?.dimensions.height??.75},v=b.roomId||null;if(!v&&Array.isArray(b.position)){let A=h.find(R=>$n(b.position,R.polygon,!0,.02));A&&(v=A.id)}return{...b,id:b.id||`furn_${_+1}`,type:w,subtype:b.subtype||S?.subtypes?.[0]||"standard",name:b.name||S?.name||w,roomId:v,position:Array.isArray(b.position)?[re(b.position[0]),re(b.position[1])]:[0,0],elevation:b.elevation??S?.defaultElevation??0,rotation:Number.isFinite(b.rotation)?b.rotation:0,dimensions:g,color:b.color||S?.defaultColor||"#d6cab8"}}),M=(r.deviceAnchors||[]).map((b,_)=>({...b,id:b.id||`anchor_${_+1}`,name:b.name||b.id||`Device ${_+1}`,kind:b.kind||"light",subtype:b.subtype||(b.kind==="light"?"ceiling":"standard"),position:Array.isArray(b.position)?[re(b.position[0]),re(b.position[1])]:[0,0],elevation:b.elevation??(b.kind==="light"?Math.max(1.8,a-.15):1.2),rotation:Number.isFinite(b.rotation)?b.rotation:0,capabilities:Array.isArray(b.capabilities)?[...b.capabilities]:[]})),p=[...h.flatMap(b=>b.polygon),...u.flatMap(b=>[b.start,b.end])],x=p.length?ir(p):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5},y=re(h.reduce((b,_)=>b+_.area,0),2);return{...r,id:r.id||`floor_${o+1}`,name:r.name||`Floor ${o+1}`,levelIndex:r.levelIndex??o,elevation:re(c),height:re(a),interiorWallHeight:r.interiorWallHeight??null,slabThickness:re(l),rooms:h,walls:u,openings:f,furniture:m,deviceAnchors:M,bounds:x,totalArea:y}}),n=e.flatMap(r=>[[r.bounds.minX,r.bounds.minZ],[r.bounds.maxX,r.bounds.maxZ]]),s=n.length?ir(n):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5};return{schemaVersion:i.schemaVersion||"1.0",id:i.id||"home",name:i.name||"Home",units:i.units||"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:i.coordinateSystem?.northAngle??0,...i.coordinateSystem||{}},theme:i.theme||"natural",camera:{azimuth:i.camera?.azimuth??32,elevation:i.camera?.elevation??48,zoom:i.camera?.zoom??1,mode:i.camera?.mode??"isometric",...i.camera?.target?{target:i.camera.target}:{}},materials:Array.isArray(i.materials)?[...i.materials]:[],floors:e,metadata:{revision:0,scaleCalibrated:!1,estimatedDimensions:!1,uncertainItems:[],assumptions:[],...i.metadata||{}},bounds:s,totalArea:re(e.reduce((r,o)=>r+o.totalArea,0),2)}}var Di={natural:{id:"natural",name:"Natural",zh:"\u81EA\u7136\u539F\u6728",background:"#f3f1ed",cardBackground:"#ece7df",plinthColor:"#c9c0b4",slabColor:"#d7cfc4",wallColor:"#f3eee6",wallCapColor:"#ded7cc",frameColor:"#5c554c",glassColor:"#cde0df",glassOpacity:.34,glassEmissive:"#e6f0ef",glassEmissiveIntensity:.18,doorLeafColor:"#e9e1d4",railingColor:"#6f6960",selectionColor:"#c58b52",skyColor:"#fffbf4",groundColor:"#d8c5b0",skyIntensity:1.32,keyColor:"#fff6e8",keyIntensity:1.15,fillColor:"#dfe9f5",fillIntensity:.32,exposure:1.13,bloomStrength:.08,monochromeFurniture:!1},architectural:{id:"architectural",name:"Architectural",zh:"\u7EAF\u767D\u5EFA\u7B51\u6A21\u578B",background:"#e9e8e5",cardBackground:"#e9e8e5",plinthColor:"#d6d4cf",slabColor:"#dfddd8",wallColor:"#f7f6f3",wallCapColor:"#d9d7d1",frameColor:"#9c9a94",glassColor:"#dce3e6",glassOpacity:.28,glassEmissive:"#eef2f4",glassEmissiveIntensity:.12,doorLeafColor:"#f0eee9",railingColor:"#a6a49e",selectionColor:"#4f6d8a",skyColor:"#ffffff",groundColor:"#dcdad5",skyIntensity:1.12,keyColor:"#fffdf9",keyIntensity:1.12,fillColor:"#e6ecf2",fillIntensity:.35,exposure:1,bloomStrength:.04,monochromeFurniture:!0},night:{id:"night",name:"Night",zh:"\u7B80\u7EA6\u591C\u95F4",background:"#191a1e",cardBackground:"#191a1e",plinthColor:"#2e2b29",slabColor:"#262830",wallColor:"#ded8ce",wallCapColor:"#56524d",frameColor:"#3a3d46",glassColor:"#9ec4d0",glassOpacity:.42,glassEmissive:"#6e8ea4",glassEmissiveIntensity:.38,doorLeafColor:"#cfc6b8",railingColor:"#5b5e66",selectionColor:"#e8b778",skyColor:"#cad9f5",groundColor:"#3d332c",skyIntensity:.65,keyColor:"#dbe6ff",keyIntensity:.92,fillColor:"#8ea4c9",fillIntensity:.2,exposure:1.04,bloomStrength:.18,monochromeFurniture:!1}};function Fd(i){let t=i>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ud(i,t){let e=new Dt(i),n={};return e.getHSL(n),e.setHSL(n.h,n.s,Math.min(1,Math.max(0,n.l+t))),`#${e.getHexString()}`}function wh(i,t){if(typeof document>"u")return null;let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d");if(!n)return null;t(n,i);let s=new ln(e);return s.wrapS=s.wrapT=os,s.colorSpace=Ze,s.anisotropy=4,s}function MM(i){return wh(512,(t,e)=>{let n=Fd(i.charCodeAt(1)*131+i.charCodeAt(3)*17),s=14,r=e/s;t.fillStyle=i,t.fillRect(0,0,e,e);for(let o=0;o<s;o++){let a=-n()*e*.45;for(;a<e;){let l=e*(.34+n()*.38);t.fillStyle=Ud(i,(n()-.5)*.06),t.fillRect(a,o*r,l,r),t.fillStyle="rgba(70,52,36,0.14)",t.fillRect(a,o*r,1.2,r),t.strokeStyle="rgba(80,60,40,0.04)";for(let c=0;c<17;c++){let h=o*r+n()*r;t.beginPath(),t.moveTo(a,h),t.bezierCurveTo(a+l*.3,h-n()*4,a+l*.7,h+n()*4,a+l,h),t.stroke()}a+=l}t.fillStyle="rgba(70,52,36,0.16)",t.fillRect(0,o*r,e,1.2)}})}function wM(i,t=4){return wh(512,(e,n)=>{let s=Fd(i.charCodeAt(2)*97+t*31),r=Ud(i,-.09),o=n/t;e.fillStyle=r,e.fillRect(0,0,n,n);for(let a=0;a<t;a++)for(let l=0;l<t;l++){e.fillStyle=Ud(i,(s()-.5)*.035),e.fillRect(a*o+.65,l*o+.65,o-1.3,o-1.3);for(let c=0;c<700;c++)e.fillStyle=s()>.5?"rgba(255,255,255,.12)":"rgba(53,41,32,.08)",e.fillRect(a*o+s()*o,l*o+s()*o,1.5,1)}})}var Sh=class{constructor(t="natural",e=[],n=!1){this.lowQuality=n,this.finishes=new Map,this.theme=Di[t]||Di.natural,this.customMap=new Map((e||[]).map(s=>[s.id,s])),this.cache=new Map,this.textures=[],this.shadowTex=null}standard(t,{roughness:e=.85,metalness:n=0,emissive:s=null,emissiveIntensity:r=1,opacity:o=1,side:a=Ei}={}){let l=t;if(this.theme.monochromeFurniture&&o>=.99&&!s){let d=new Dt(t),u={};d.getHSL(u);let f=.82+(u.l-.5)*.16;l=`#${new Dt().setHSL(.1,.04,Math.min(.95,Math.max(.72,f))).getHexString()}`}let c=`std|${l}|${e}|${n}|${s}|${r}|${o}|${a}`,h=this.cache.get(c);return h||(h=new pe({color:l,roughness:e,metalness:n,side:a}),s&&(h.emissive=new Dt(s),h.emissiveIntensity=r),o<1&&(h.transparent=!0,h.depthWrite=!1,h.opacity=o),this.cache.set(c,h)),h}finish(t,e){let n=e==="wood"?.65:.95,s=this.standard(t,{roughness:n});if(this.lowQuality||this.theme.monochromeFurniture||typeof document>"u")return s;let r="finish|"+e+"|"+t;if(this.cache.has(r))return this.cache.get(r);if(!this.finishes.has(e)){let a=wh(256,(l,c)=>{let h=Fd(7153),d=l.createImageData(c,c);for(let u=0;u<c;u++)for(let f=0;f<c;f++){let m=f*2*Math.PI/c,M=u*2*Math.PI/c,p=m*32+2*Math.sin(M+3*Math.sin(m))+Math.sin(7*m+M*2),x=e==="wood"?125+36*Math.sin(p)+20*Math.sin(3*p)+18*h():110+34*Math.sin(64*m)*Math.cos(64*M)+h()*62,y=(u*c+f)*4;d.data[y]=d.data[y+1]=d.data[y+2]=x,d.data[y+3]=255}l.putImageData(d,0,0)});if(!a)return s;a.colorSpace=pi,a.repeat.set(e==="wood"?1:3,e==="wood"?1:3),this.textures.push(a),this.finishes.set(e,a)}let o=s.clone();return o.bumpMap=this.finishes.get(e),o.bumpScale=e==="wood"?.002:.004,this.cache.set(r,o),o}floor(t="light_oak"){let e=`floor|${this.theme.id}|${t}`;if(this.cache.has(e))return this.cache.get(e);if(this.theme.id==="architectural"){let a=new pe({color:"#efede8",roughness:.88,metalness:0});return this.cache.set(e,a),a}let s=this.customMap.get(t)||Rd[t]||Rd.light_oak,r=null;s.pattern==="planks"?r=MM(s.color):s.pattern==="tiles"&&(r=wM(s.color,t==="stone"?3:4)),r&&this.textures.push(r);let o=new pe({color:r?"#ffffff":s.color,map:r,roughness:s.roughness??.78,metalness:s.metalness??0});return this.cache.set(e,o),o}wall(t="warm_white"){let e=`wall|${this.theme.id}|${t}`;if(this.cache.has(e))return this.cache.get(e);let n=this.customMap.get(t),s=n||G0[t]||null,r=!!n||["matte_black","charcoal","oak_slat"].includes(t);if(this.theme.id==="architectural"&&!r){let d=new pe({color:this.theme.wallColor,roughness:.94}),u=new pe({color:this.theme.wallCapColor,roughness:.88}),f=[d,d,u,d,d,d];return this.cache.set(e,f),f}let o=s&&t!=="warm_white"?s.color:this.theme.wallColor,a=s?.capColor||this.theme.wallCapColor,l=new pe({color:o,roughness:s?.roughness??.94}),c=new pe({color:a,roughness:.86}),h=[l,l,c,l,l,l];return this.cache.set(e,h),h}glass(){return this.standard(this.theme.glassColor,{roughness:.12,metalness:.05,opacity:this.theme.glassOpacity,emissive:this.theme.glassEmissive,emissiveIntensity:this.theme.glassEmissiveIntensity})}frame(){return this.standard(this.theme.frameColor,{roughness:.62,metalness:.15})}doorLeaf(){return this.standard(this.theme.doorLeafColor,{roughness:.82})}contactShadowTexture(){return this.shadowTex?this.shadowTex:(this.shadowTex=wh(128,(t,e)=>{let n=t.createRadialGradient(e/2,e/2,e*.12,e/2,e/2,e*.48);n.addColorStop(0,"rgba(28,20,14,0.34)"),n.addColorStop(.65,"rgba(28,20,14,0.12)"),n.addColorStop(1,"rgba(28,20,14,0)"),t.fillStyle=n,t.fillRect(0,0,e,e)}),this.shadowTex&&this.textures.push(this.shadowTex),this.shadowTex)}dispose(){let t=new Set;for(let e of this.cache.values()){let n=Array.isArray(e)?e:[e];for(let s of n)s&&!t.has(s)&&(t.add(s),s.dispose?.())}for(let e of this.textures)e?.dispose?.();this.cache.clear(),this.finishes.clear(),this.textures.length=0,this.shadowTex=null}};var Od=.14,j0=2.4,SM=.18,EM=.06,TM=.26;function AM(i,t){let e=i.polygon;if(!Array.isArray(e)||e.length<3)return null;let n=new ti;n.moveTo(e[0][0],-e[0][1]);for(let l=1;l<e.length;l++)n.lineTo(e[l][0],-e[l][1]);n.closePath();let s=new Jo(n);s.rotateX(-Math.PI/2);let r=s.attributes.position,o=s.attributes.uv;for(let l=0;l<r.count;l++)o.setXY(l,r.getX(l)/j0,r.getZ(l)/j0);let a=new vt(s,t);return a.receiveShadow=!0,a.userData={kind:"room",id:i.id,roomId:i.id,name:i.name},a}function RM(i,t,e){let n=i.polygon;if(!Array.isArray(n)||n.length<3)return null;let s=new ti;s.moveTo(n[0][0],-n[0][1]);for(let a=1;a<n.length;a++)s.lineTo(n[a][0],-n[a][1]);s.closePath();let r=new Wi(s,{depth:t-.008,bevelEnabled:!1});r.rotateX(-Math.PI/2),r.translate(0,-t+.008,0);let o=new vt(r,e);return o.position.y=-.004,o.receiveShadow=!0,o}function Ne(i,t,e,n,s,r,o=0,a=!0){let l=t-i,c=n-e;if(l<=.004||c<=.004||s<=.002)return null;let h=new ye(l,c,s);Array.isArray(r)&&r.length===6&&r.every((u,f)=>f===2||u===r[0])&&(h.clearGroups(),h.addGroup(0,12,0),h.addGroup(12,6,2),h.addGroup(18,18,0));let d=new vt(h,r);return d.position.set((i+t)/2,(e+n)/2,o),d.castShadow=a,d.receiveShadow=!0,d}function CM(i,t,e,n,s,r,o,a=1){let l=e-t,c=i.sillHeight??0,h=Math.min(n,c+(i.height??2.1)),d=r.frame(),u=r.glass(),f=r.doorLeaf(),m=.045,M=Math.min(s+.02,.16);if(i.kind==="opening"){let p=Ne(t,t+.03,c,h,s+.01,d,0,!0),x=Ne(e-.03,e,c,h,s+.01,d,0,!0);p&&o.add(p),x&&o.add(x);return}if(i.kind==="door"){let p=Ne(t,t+m,c,h,M,d),x=Ne(e-m,e,c,h,M,d),y=Ne(t,e,h-m,h,M,d);p&&o.add(p),x&&o.add(x),y&&o.add(y);let b=Math.max(.2,l-m*2),_=Math.max(.5,h-c-m);if(i.subtype==="balcony_sliding"||i.subtype==="sliding"){let R=l>=2.6?3:2,L=b/R;for(let D=0;D<R;D++){let U=t+m+D*L,N=U+L,V=D%2===0?-.022:.022,F=.036;for(let j of[Ne(U,U+F,c,c+_,.04,d,V),Ne(N-F,N,c,c+_,.04,d,V),Ne(U,N,c,c+F,.04,d,V),Ne(U,N,c+_-F,c+_,.04,d,V)])j&&o.add(j);let z=Ne(U+F,N-F,c+F,c+_-F,.016,u,V,!1);z&&o.add(z)}return}if(i.subtype==="double"||i.subtype==="french"){let R=b/2-.01;for(let L of[-1,1]){let D=new Zt;D.position.set(L<0?t+m:e-m,c,0),D.rotation.y=L<0?-.35:.35;let U=new vt(new ye(R,_-.01,.04),f);U.position.set(L<0?R/2:-R/2,_/2,0),U.castShadow=U.receiveShadow=!0,D.add(U),o.add(D)}return}let w=i.swing==="inward_left"||i.swing==="outward_left",S=i.swing==="outward_left"||i.swing==="outward_right",g=new Zt;g.position.set(w?t+m:e-m,c,0);let v=(w?-1:1)*(S?-.38:.38);g.rotation.y=v;let A=new vt(new ye(b-.01,_-.01,.042),f);A.position.set(w?b/2:-b/2,_/2,0),A.castShadow=A.receiveShadow=!0,g.add(A),o.add(g);return}if(i.kind==="window"){if(i.subtype==="bay"){let b=i.bayDepth??.55,_=a,w=_*(s/2+b/2),S=Ne(t-.02,e+.02,0,Math.max(.42,c),b+s,r.wall("warm_white"),_*(b/2));S&&o.add(S);let g=Ne(t-.02,e+.02,h,Math.min(n,h+.18),b+s,r.wall("warm_white"),_*(b/2));g&&o.add(g);let v=Ne(t+m,e-m,Math.max(.42,c),h,.022,u,_*(s/2+b-.03),!1);v&&o.add(v);for(let A of[t+.02,e-.02]){let R=Ne(A-.012,A+.012,Math.max(.42,c),h,b-.04,u,w,!1);R&&o.add(R)}for(let A of[t+.025,e-.025]){let R=Ne(A-.025,A+.025,Math.max(.42,c),h,.05,d,_*(s/2+b-.03));R&&o.add(R)}return}let x=Ne(t+m,e-m,c+m,h-m,.022,u,0,!1);x&&o.add(x);let y=[[t,t+m,c,h],[e-m,e,c,h],[t,e,c,c+m],[t,e,h-m,h]];if(l>=1.2){let b=l>=2.5?3:2;for(let _=1;_<b;_++){let w=t+l/b*_;y.push([w-m/2,w+m/2,c,h])}}for(let[b,_,w,S]of y){let g=Ne(b,_,w,S,.065,d);g&&o.add(g)}}}function IM(i,t){if(t.lowQuality||typeof document>"u")return null;let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d");if(!n)return null;let{minX:s,minZ:r,maxX:o,maxZ:a}=i.bounds;n.fillStyle="#fff",n.fillRect(0,0,512,512),n.scale(512/Math.max(.01,o-s),512/Math.max(.01,a-r)),n.translate(-s,-r),n.lineCap="round";for(let c of i.walls){if(c.kind==="open"||c.kind==="railing"||c.length<.02)continue;n.save(),n.translate(...c.start),n.rotate(Math.atan2(c.end[1]-c.start[1],c.end[0]-c.start[0]));let h=(i.openings||[]).filter(u=>u.hostAttached&&u.wallId===c.id&&u.kind==="door").sort((u,f)=>u.offset-f.offset);n.beginPath();let d=0;for(let u of h){let f=u.offset;f>d&&(n.moveTo(d,0),n.lineTo(f,0)),d=Math.max(d,f+u.width)}d<c.length&&(n.moveTo(d,0),n.lineTo(c.length,0));for(let u of[.04,.08,.14,.22,.34,.5])n.lineWidth=(c.thickness||.12)+u,n.strokeStyle="rgba(0,0,0,.09)",n.stroke();n.restore()}let l=new ln(e);return l.flipY=!1,l.channel=1,t.textures.push(l),l}function PM(i,t,e){if(t.lowQuality||typeof document>"u")return null;let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d");if(!s)return null;let{minX:r,minZ:o,maxX:a,maxZ:l}=i.bounds,c=Math.max(1,a-r,l-o)*1.25,h=(r+a)/2,d=(o+l)/2;s.translate(256,256),s.scale(512/c,512/c),s.translate(-h,-d),s.beginPath();for(let{polygon:m}of i.rooms)(Kn.isClockWise(m.map(([p,x])=>new Et(p,x)))?m:[...m].reverse()).forEach(([p,x],y)=>y?s.lineTo(p,x):s.moveTo(p,x)),s.closePath();s.fillStyle="#302a26",s.shadowColor="rgba(40,32,26,.7)",s.shadowBlur=22,s.shadowOffsetY=5,s.fill(),s.shadowBlur=7,s.shadowOffsetY=1,s.fill();let u=new ln(n);u.colorSpace=Ze,t.textures.push(u);let f=new vt(new vn(c,c),new Pe({map:u,transparent:!0,opacity:.36,depthWrite:!1}));return f.rotation.x=-Math.PI/2,f.position.set(h,-e-.01,d),f.userData.isContactShadow=!0,f}function Q0(i,t,{isGroundFloor:e=!0,interiorCutHeight:n=null}={}){let s=new Zt,r=[],o=[],{minX:a,minZ:l,maxX:c,maxZ:h}=i.bounds,d=t.standard(e?t.theme.plinthColor:t.theme.slabColor,{roughness:.92}),u=e?.22:Math.max(.02,i.slabThickness||.28),f=e&&PM(i,t,u);f&&s.add(f);let m=IM(i,t),M=new Map;for(let y of i.rooms){let b=RM(y,u,d);b&&s.add(b);let _=t.floor(y.floorMaterial);if(m&&!M.has(_)){let S=_.clone();S.aoMap=m,M.set(_,S)}let w=AM(y,M.get(_)||_);if(w){if(m){let S=w.geometry.attributes.position,g=new De(new Float32Array(S.count*2),2);for(let v=0;v<S.count;v++)g.setXY(v,(S.getX(v)-a)/Math.max(.01,c-a),(S.getZ(v)-l)/Math.max(.01,h-l));w.geometry.setAttribute("uv1",g)}r.push(w),s.add(w)}}let p=new Map;for(let y of i.openings||[])!y.wallId||!y.hostAttached||(p.has(y.wallId)||p.set(y.wallId,[]),p.get(y.wallId).push(y));for(let y of p.values())y.sort((b,_)=>(b.offset??0)-(_.offset??0));for(let y of i.walls||[]){let F=function(z,j,q=V){let k=Ne(z,j,0,Math.min(q,V),v,g);k&&U.add(k)};if(y.kind==="open"||y.length<.02)continue;let b=y.end[0]-y.start[0],_=y.end[1]-y.start[1],w=y.length,S=Math.atan2(-_,b),g=t.wall(y.material),v=y.thickness||(y.kind==="exterior"?.2:.12),A=y.kind==="exterior"||y.kind==="railing",R=y.kind==="railing"?Math.min(y.height??1.05,1.2):!A&&n!=null?Math.min(y.height??i.height,n):y.height??i.height,L=new Zt;L.position.set(y.start[0],0,y.start[1]),L.rotation.y=S,s.add(L);let D=new Zt,U=new Zt;L.add(D,U);let N=1;if(y.outwardNormal){let z=-_/w,j=b/w;N=z*y.outwardNormal[0]+j*y.outwardNormal[1]>=0?1:-1}let V=A?Od:Math.min(.48,R);if(y.kind==="partition"&&(y.material==="glass"||t.customMap.get(y.material)?.category==="glass")&&!p.has(y.id)&&w>.1&&R>.1){let z=t.frame(),j=.024;D.add(Ne(j,w-j,j,R-j,.012,t.glass(),0,!1),Ne(0,j,0,R,.035,z),Ne(w-j,w,0,R,.035,z),Ne(j,w-j,0,j,.035,z),Ne(j,w-j,R-j,R,.035,z))}else if(y.kind==="railing"){let z=Ne(-v/2,w+v/2,0,.16,v,g),j=Ne(0,w,.16,R-.05,.02,t.glass(),0,!1),q=Ne(-v/2,w+v/2,R-.05,R,.06,t.standard(t.theme.railingColor,{roughness:.55,metalness:.25}));z&&D.add(z),j&&D.add(j),q&&D.add(q);let k=Ne(-v/2,w+v/2,0,Od,v,g);k&&U.add(k)}else{let z=p.get(y.id)||[],j=-v/2,q=w+v/2,k=j;for(let X of z){let gt=Math.max(k,Math.max(0,X.offset??0)),Pt=Math.min(w,gt+(X.width??.9));if(Pt<=gt+.02)continue;if(gt>k+.004){let ie=Ne(k,gt,0,R,v,g);ie&&D.add(ie),F(k,gt)}let Ot=X.sillHeight??0,qt=Math.min(R,Ot+(X.height??2.1));if(Ot>.02){let ie=Ne(gt,Pt,0,Math.min(Ot,R),v,g);ie&&D.add(ie),F(gt,Pt,Ot)}if(qt<R-.02){let ie=Ne(gt,Pt,qt,R,v,g);ie&&D.add(ie)}CM(X,gt,Pt,R,v,t,D,N),k=Pt}if(q>k+.004){let X=Ne(k,q,0,R,v,g);X&&D.add(X),F(k,q)}}U.visible=!1,!A&&U.children.length&&R>V?o.push({interior:!0,H:R,tall:D,curb:U,near:null,up:1,x:(y.start[0]+y.end[0]-a-c)/2,z:(y.start[1]+y.end[1]-l-h)/2}):A&&y.outwardNormal&&o.push({nx:y.outwardNormal[0],nz:y.outwardNormal[1],H:R,tall:D,curb:U,near:null,up:1})}function x(y){let b=y.up<=.001;y.curb.visible=b,y.tall.visible=!b;let _=Math.min(1,(y.interior?.48:Od)/Math.max(.2,y.H)),w=y.up*y.up*(3-2*y.up);y.tall.scale.y=_+(1-_)*w}return{group:s,roomMeshes:r,setViewDirection(y,b,_=!1,w=90){for(let S of o){let g=S.near===null||_,v=g?0:S.near?-1:1;S.near=S.interior?w<33-v*2&&S.x*y+S.z*b>-.5+v*.15:S.nx*y+S.nz*b>SM+v*EM,g&&(S.up=S.near?0:1,x(S))}},setCutawayEnabled(y){for(let b of o)y||(b.near=!1,b.up=1,x(b))},update(y){let b=!1,_=!1;for(let w of o){let S=w.near?0:1;if(w.up===S)continue;let g=y/TM;w.up=S>w.up?Math.min(S,w.up+g):Math.max(S,w.up-g),x(w),w.up===S?_=!0:b=!0}return b?"moving":_?"stopped":null}}}var be={ivory:"#f4ede0",linen:"#efe7d8",oat:"#d6c3aa",oak:"#c4a27d",walnut:"#7f5d47",cocoa:"#5e4434",ink:"#313337",steel:"#b7bcc2",ceramic:"#f7f5f1",brass:"#c59e62"};function Wt(i,t,e,n,s=.015){let r=Math.max(.008,i),o=Math.max(.008,t),a=Math.max(.008,e),l=Math.max(0,Math.min(s,Math.min(r,o,a)/2-.001)),c=l>.003?new no(r,o,a,2,l):new ye(r,o,a);return c.translate(0,o/2,0),new vt(c,n)}function Ye(i,t,e,n,s=24){let r=new He(Math.max(.005,i),Math.max(.005,t),Math.max(.008,e),s);return r.translate(0,Math.max(.008,e)/2,0),new vt(r,n)}function At(i,t=0,e=0,n=0){return i.position.set(t,e,n),i}function Ae(...i){let t=new Zt;for(let e of i.flat())e&&t.add(e);return t}function ar(i,t,e,n,s=.06,r=.018){let o=[];for(let a of[-1,1])for(let l of[-1,1])o.push(At(Ye(r,r*.85,e,n,10),a*(i/2-s),0,l*(t/2-s)));return o}function ao(i,t,e,n,s,r){let o=[];for(let a=1;a<s;a++)o.push(At(Wt(.007,t,.008,r,0),-i/2+i/s*a,e,n));return o}function LM(i,t,e){let n=e.contactShadowTexture();if(!n)return null;let s=new vn(i*1.28,t*1.28),r=new Pe({map:n,transparent:!0,opacity:e.theme.id==="night"?.52:.34,depthWrite:!1}),o=new vt(s,r);return o.rotation.x=-Math.PI/2,o.position.y=.006,o.userData.isContactShadow=!0,o}function nm(i,t,e,n,s){let r=Wt(i,t,e,n,Math.min(.085,t*.46));if(s||i<.1||e<.1)return r;let o=r.geometry,a=o.attributes.position;for(let l=0;l<a.count;l++){let c=2*a.getX(l)/i,h=2*a.getZ(l)/e,d=a.getY(l)/t,u=(1-c*c)*(1-h*h);a.setY(l,t*d+t*.17*u*d)}return o.computeBoundingSphere(),r}function tm({width:i,depth:t,height:e},n,s){let r=s.finish(n.color||be.linen,"fabric"),o=s.standard(be.cocoa,{roughness:.8}),a=Math.min(.22,i*.14),l=Math.min(.26,t*.3),c=Math.min(.42,e*.52),h=Ae(At(Wt(i-.16,.09,t-.16,o,.03),0,0,0),At(Wt(i,c-.12,t,r,.08),0,.08,0),At(Wt(i,e-.16,l,r,.09),0,.16,-t/2+l/2),At(Wt(a,e*.68,t,r,.08),-i/2+a/2,.14,0),At(Wt(a,e*.68,t,r,.08),i/2-a/2,.14,0)),d=Math.max(.4,i-a*2),u=i>2.4?3:i>1.35?2:1,f=d/u;for(let m=0;m<u;m++){let M=-d/2+f*(m+.5);h.add(At(nm(f-.015,.16,t-l-.04,r,s.lowQuality),M,c-.14,l/2));let p=At(Wt(f-.02,e-c+.04,.18,r,.075),M,c-.02,-t/2+l+.05);p.rotation.x=-.16,h.add(p)}if(n.subtype==="l_shaped"||n.subtype==="sectional"){let m=Math.min(.95,i*.36),M=Math.min(.85,t*.85);h.add(At(Wt(m,.09,M,o,.03),i/2-m/2,0,t/2+M/2-.08),At(Wt(m,c-.06,M,r,.08),i/2-m/2,.08,t/2+M/2-.08))}return h}function em({width:i,depth:t,height:e},n,s,r=!1){let o=s.standard(be.oak,{roughness:.78}),a=s.standard(be.cocoa,{roughness:.82}),l=s.standard(be.oat,{roughness:.92}),c=s.finish(be.ivory,"fabric"),h=s.finish(n.color||be.oat,"fabric"),d=s.finish("#fbf7f0","fabric"),u=Ae(At(Wt(i-.08,.12,t-.14,a,.02),0,0,0),At(Wt(i+.08,.18,t+.04,o,.04),0,.1,0),At(Wt(i+.1,e,.12,l,.05),0,0,-t/2+.04),At(Wt(i,.22,t-.1,c,.08),0,.24,.04),At(Wt(i+.04,.18,t*.64,h,.09),0,.34,t*.16));if(!s.lowQuality){let M=At(Wt(i+.045,.075,t*.13,c,.035),0,.485,-t*.12);M.rotation.x=-.04,u.add(M)}let f=r||i<1.35?1:2,m=f===1?Math.min(.62,i*.65):i*.42;for(let M=0;M<f;M++){let p=f===1?0:M===0?-i*.23:i*.23,x=At(nm(m,.16,.4,d,s.lowQuality),p,.44,-t/2+.34);x.rotation.x=.16,u.add(x)}return u}function Bd({width:i,depth:t,height:e},n,s){let r=s.finish(n.color||be.oak,"wood"),o=e*.53,a=At(Wt(i*.92,e-o,.045,r,.02),0,o,-t/2+.04);return a.rotation.x=-.1,Ae(...ar(i*.9,t*.9,o,r,.04,.015),At(Wt(i*.95,.045,t*.92,r,.02),0,o-.02,0),a)}var zd={sofa:(i,t,e)=>tm(i,t,e),armchair:(i,t,e)=>tm(i,t,e),coffee_table:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||be.oak,{roughness:.72}),o=s.standard(be.walnut,{roughness:.76});if(n.subtype==="round"||Math.abs(i-t)<.12){let a=Math.min(i,t)/2;return Ae(At(Ye(a*.34,a*.42,e-.05,o,28),0,0,0),At(Ye(a,a,.05,r,32),0,e-.05,0))}return Ae(...ar(i,t,e-.045,o,.07,.018),At(Wt(i,.045,t,r,.018),0,e-.045,0),At(Wt(i-.14,.02,t-.14,o,.008),0,e*.35,0))},tv:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(be.ink,{roughness:.45}),o=s.standard("#1a1d24",{roughness:.22,emissive:s.theme.id==="night"?"#2c4166":null,emissiveIntensity:.25}),a=Ae(At(Wt(i,e,Math.max(.035,t),r,.01),0,.04,0),At(Wt(i-.04,e-.04,.01,o,0),0,.06,Math.max(.035,t)/2+.002));return n.subtype!=="wall_mounted"&&a.add(At(Wt(i*.36,.02,.22,r,.008),0,0,0),At(Wt(.06,.06,.04,r,.008),0,.01,-.02)),a},tv_stand:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||be.oak,{roughness:.76}),o=s.standard(be.ivory,{roughness:.72}),a=s.standard(be.cocoa,{roughness:.78}),l=n.subtype==="floating"?.12:.1,c=Math.max(2,Math.round(i/.55));return Ae(...n.subtype==="floating"?[]:ar(i,t,l,a,.08,.016),At(Wt(i,e-l-.03,t,r,.015),0,l,0),At(Wt(i+.02,.03,t+.02,o,.01),0,e-.03,0),...ao(i,e-l-.08,l+.02,t/2+.002,c,a))},sideboard:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||be.oak,{roughness:.76}),o=s.standard(be.ivory,{roughness:.7}),a=s.standard(be.cocoa,{roughness:.8}),l=Math.max(2,Math.round(i/.45));return Ae(...ar(i,t,.14,a,.07,.016),At(Wt(i,e-.18,t,r,.015),0,.14,0),At(Wt(i+.02,.04,t+.02,o,.01),0,e-.04,0),...ao(i,e-.24,.17,t/2+.002,l,a))},rug:({width:i,depth:t,height:e},n,s)=>{let r=s.finish(n.color||"#dfd6c8","fabric");return n.subtype==="round"?Ae(At(Ye(Math.min(i,t)/2,Math.min(i,t)/2,Math.max(.012,e),r,36),0,0,0)):Ae(At(Wt(i,Math.max(.012,e),t,r,.006),0,0,0))},floor_lamp:({width:i,height:t},e,n)=>{let s=n.standard(be.brass,{roughness:.45,metalness:.4}),r=n.standard(e.color||be.ivory,{roughness:.88,emissive:n.theme.id==="night"?"#ffe0b3":null,emissiveIntensity:.35}),o=Math.min(.24,i/2);return Ae(At(Ye(o*.75,o*.85,.025,s,24),0,0,0),At(Ye(.014,.016,t-.34,s,12),0,.02,0),At(Ye(o*.72,o,.34,r,24),0,t-.34,0))},bookshelf:({width:i,depth:t,height:e},n,s)=>{let r=s.finish(n.color||be.oak,"wood"),o=Ae(At(Wt(i,e,.025,r,.004),0,0,-t/2+.015),At(Wt(.032,e,t,r,.006),-i/2+.016,0,0),At(Wt(.032,e,t,r,.006),i/2-.016,0,0)),a=Math.max(3,Math.round(e/.38));for(let l=0;l<=a;l++)o.add(At(Wt(i,.03,t,r,.005),0,(e-.03)*(l/a),0));return o},double_bed:(i,t,e)=>em(i,t,e,!1),single_bed:(i,t,e)=>em(i,t,e,!0),nightstand:({width:i,depth:t,height:e},n,s)=>{let r=s.finish(n.color||be.oak,"wood"),o=s.standard(be.cocoa,{roughness:.8});if(n.subtype==="round"){let a=Math.min(i,t)/2;return Ae(At(Ye(a*.78,a*.78,e-.04,o,24),0,0,0),At(Ye(a,a,.04,r,24),0,e-.04,0))}return Ae(...ar(i,t,.08,o,.05,.014),At(Wt(i,e-.08,t,r,.015),0,.08,0),At(Wt(i-.04,.007,.008,o,0),0,e*.55,t/2+.002))},wardrobe:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#eee9e0",{roughness:.84}),o=s.standard("#c9c2b6",{roughness:.85}),a=Math.max(2,Math.round(i/.55));return Ae(At(Wt(i,e,t,r,.015),0,0,0),...ao(i,e-.06,.03,t/2+.002,a,o))},desk:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||be.oak,{roughness:.75}),o=s.standard(be.ink,{roughness:.65});return Ae(At(Wt(i,.045,t,r,.014),0,e-.045,0),At(Wt(.36,e-.045,t-.08,r,.012),-i/2+.22,0,0),At(Wt(.04,e-.045,t-.1,o,.008),i/2-.08,0,0))},chair:(i,t,e)=>Bd(i,t,e),dining_chair:(i,t,e)=>Bd(i,t,e),dresser:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#ede8df",{roughness:.82}),o=s.standard("#c6bfb3",{roughness:.85}),a=Ae(...ar(i,t,.09,s.standard(be.oak,{roughness:.78}),.06,.016),At(Wt(i,e-.09,t,r,.015),0,.09,0));for(let l=1;l<3;l++)a.add(At(Wt(i-.06,.008,.008,o,0),0,.09+(e-.09)/3*l,t/2+.002));return a},dining_table:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||be.oak,{roughness:.72}),o=s.standard(be.walnut,{roughness:.76});if(n.subtype==="round"){let a=Math.min(i,t)/2;return Ae(At(Ye(a*.2,a*.32,e-.045,o,24),0,0,0),At(Ye(a,a,.045,r,32),0,e-.045,0))}return Ae(At(Wt(i,.045,t,r,.018),0,e-.045,0),...ar(i,t,e-.045,o,.09,.024))},dining_set:({width:i,depth:t,height:e},n,s)=>{let r=Math.min(1,t*.56),o=zd.dining_table({width:i,depth:r,height:Math.min(.76,e)},n,s),a=Ae(o),l=n.subtype==="6_seat"||i>=1.75?6:4,c=Math.ceil(l/2);for(let h=0;h<l;h++){let d=h<c?1:-1,u=h<c?h:h-c,f=h<c?c:l-c,m=Bd({width:.44,depth:.44,height:.8},{color:be.oak},s);m.position.set(-i/2+i/f*(u+.5),0,d*(r/2+.16)),m.rotation.y=d>0?Math.PI:0,a.add(m)}return a},kitchen_cabinet:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#eae5dc",{roughness:.78}),o=s.standard("#f4f0e8",{roughness:.48}),a=s.standard(be.cocoa,{roughness:.85}),l=s.standard("#c8c1b6",{roughness:.85}),c=Math.max(2,Math.round(i/.6)),h=Ae(At(Wt(i-.06,.1,t-.08,a,.005),0,0,-.02),At(Wt(i,e-.14,t,r,.01),0,.1,0),At(Wt(i+.02,.04,t+.03,o,.008),0,e-.04,.005),...ao(i,e-.18,.12,t/2+.002,c,l));return n.subtype==="with_upper"&&h.add(At(Wt(i,.72,.34,r,.01),0,1.48,-t/2+.17),...ao(i,.68,1.5,-t/2+.342,c,l)),h},fridge:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#dcdbd7",{roughness:.42,metalness:.25}),o=s.standard("#9a9ca0",{roughness:.5}),a=Ae(At(Wt(i,e,t,r,.024),0,0,0));return n.subtype==="double_door"||i>=.82?a.add(At(Wt(.008,e-.06,.008,o,0),0,.03,t/2+.002)):a.add(At(Wt(i-.04,.008,.008,o,0),0,e*.62,t/2+.002)),a},dishwasher:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#e3e0da",{roughness:.48,metalness:.15}),o=s.standard("#a8a6a0",{roughness:.5});return Ae(At(Wt(i,e,t,r,.012),0,0,0),At(Wt(i-.06,.08,.012,o,.004),0,e-.12,t/2+.002))},stove:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#eae5dc",{roughness:.78}),o=s.standard(be.ink,{roughness:.3}),a=s.standard("#5e6168",{roughness:.4});return Ae(At(Wt(i,e-.03,t,r,.01),0,0,0),At(Wt(i-.04,.028,t-.06,o,.006),0,e-.028,0),At(Ye(.11,.11,.008,a,20),-i*.22,e,-.05),At(Ye(.11,.11,.008,a,20),i*.22,e,.05))},sink:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#eae5dc",{roughness:.78}),o=s.standard(be.steel,{roughness:.35,metalness:.45}),a=s.standard("#8b8e94",{roughness:.3,metalness:.6});return Ae(At(Wt(i,e-.03,t,r,.01),0,0,0),At(Wt(i+.02,.03,t+.02,s.standard("#f4f0e8",{roughness:.5}),.006),0,e-.03,0),At(Wt(i*.72,.02,t*.62,o,.006),0,e-.01,.03),At(Ye(.015,.018,.24,a,12),0,e,-t*.32),At(Wt(.028,.028,.16,a,.008),0,e+.22,-t*.24))},toilet:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||be.ceramic,{roughness:.35}),o=At(Ye(i*.46,i*.34,e*.52,r,24),0,0,t*.14);o.scale.z=1.2;let a=At(Ye(i*.48,i*.48,.03,r,24),0,e*.52,t*.14);return a.scale.z=1.2,Ae(At(Wt(i*.94,e,t*.28,r,.03),0,0,-t*.34),o,a)},vanity:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||be.oak,{roughness:.76}),o=s.standard(be.ceramic,{roughness:.38}),a=s.standard(be.brass,{roughness:.35,metalness:.5}),l=At(Ye(Math.min(.38,i*.36),Math.min(.38,i*.36),.02,s.standard("#c6d5d6",{roughness:.15,metalness:.5}),28),0,e+.65,-t/2+.02);return l.rotation.x=Math.PI/2,Ae(At(Wt(i,e*.55,t,r,.014),0,e*.4,0),At(Wt(i+.03,.04,t+.03,o,.01),0,e-.04,0),At(Ye(.18,.14,.08,o,24),0,e,.02),At(Ye(.014,.014,.2,a,12),0,e,-t*.32),l)},shower:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#e5e1d8",{roughness:.65}),o=s.glass(),a=s.frame(),l=s.standard(be.brass,{roughness:.35,metalness:.55});return Ae(At(Wt(i,.055,t,r,.012),0,0,0),At(Wt(.016,e-.06,t,o,0),-i/2+.01,.055,0),At(Wt(i,e-.06,.016,o,0),0,.055,t/2-.01),At(Wt(.024,.024,t,a,0),-i/2+.01,e-.01,0),At(Wt(i,.024,.024,a,0),0,e-.01,t/2-.01),At(Ye(.014,.014,e*.62,l,12),0,e*.35,-t/2+.08),At(Ye(.12,.12,.025,l,20),0,e*.96,-t/2+.28))},bathtub:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||be.ceramic,{roughness:.32}),o=s.standard("#dce8ea",{roughness:.18});return Ae(At(Wt(i,e,t,r,.1),0,0,0),At(Wt(i-.18,.02,t-.18,o,.04),0,e-.015,0))},washing_machine:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f1efea",{roughness:.55}),o=s.standard("#4a4e56",{roughness:.3,metalness:.25}),a=At(Ye(Math.min(i,e)*.28,Math.min(i,e)*.28,.04,o,24),0,e*.48,t/2+.005);return a.rotation.x=Math.PI/2,Ae(At(Wt(i,e,t,r,.02),0,0,0),a)},dryer:(i,t,e)=>zd.washing_machine(i,{...t,color:t.color||"#eae7e0"},e),air_conditioner:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f5f3ef",{roughness:.55}),o=s.standard("#62656c",{roughness:.6});return n.subtype==="floor_standing"?Ae(At(Wt(Math.min(.45,i),Math.max(1.65,e),Math.min(.42,t),r,.06),0,0,0),At(Wt(Math.min(.32,i*.7),.36,.015,o,.01),0,1.15,Math.min(.42,t)/2+.003)):Ae(At(Wt(i,e,t,r,.04),0,0,0),At(Wt(i-.1,.03,.012,o,.004),0,.05,t/2+.002))},robot_vacuum:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f0eee9",{roughness:.5}),o=s.standard(be.ink,{roughness:.4});return Ae(At(Wt(i*.9,e,t*.42,r,.03),0,0,-t*.26),At(Ye(i*.42,i*.42,.09,r,24),0,0,t*.14),At(Ye(.05,.05,.02,o,16),0,.09,t*.14))},curtain:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(be.walnut,{roughness:.6}),o=s.standard(n.color||"#ebe3d5",{roughness:.95}),a=s.standard("#ddd3c2",{roughness:.95}),l=Ae(At(Wt(i+.24,.03,.035,r,.008),0,e-.03,0)),c=5;for(let h of[-1,1])for(let d=0;d<c;d++){let u=h*(i/2-d*.055);l.add(At(Ye(.038,.046,e-.08,d%2?o:a,14),u,.04,d%2*.022))}return l},storage_cabinet:({width:i,depth:t,height:e},n,s)=>{let r=n.color||"#ede8df",o=Math.min(e,t)<=.1||n.subtype==="panel",a=o||n.material==="wood"?s.finish(r,"wood"):s.standard(r,{roughness:.72});if(o)return Ae(Wt(i,e,t,a,.005));let l=Math.min(16,Math.max(1,Math.round(i/.51))),c=new Dt(r).multiplyScalar(.38).getHexString(),h=s.standard("#"+c,{roughness:.88});if(s.lowQuality||l===1)return Ae(Wt(i,e,t,a,.008),...ao(i,e-.035,.015,t/2,l,h));let d=Ae(At(Wt(i,e,t-.023,h,.005),0,0,-.0115));for(let u=0;u<l;u++)d.add(At(Wt(i/l-.006,e-.008,.023,a,.004),i*((u+.5)/l-.5),.004,t/2-.0115));return d},stairs:({width:i,depth:t,height:e},n,s)=>{let r=Math.max(4,Math.round(e/.18)),o=e/r,a=t/r,l=s.standard("#ded8ce",{roughness:.9}),c=s.standard(be.oak,{roughness:.74}),h=new Zt;for(let d=0;d<r;d++){let u=t/2-a*(d+.5);h.add(At(Wt(i,o*(d+1)-.025,a,l,.002),0,0,u),At(Wt(i+.02,.028,a+.02,c,.006),0,o*(d+1)-.028,u))}return h}};function DM(i,t){let e=As(i.type)||i.type,n=nr(e),s={width:i.dimensions?.width??n?.dimensions.width??.8,depth:i.dimensions?.depth??n?.dimensions.depth??.6,height:i.dimensions?.height??n?.dimensions.height??.75},r=zd[e],o=r?r(s,i,t):Ae(At(Wt(s.width,s.height,s.depth,t.standard(i.color||be.oat,{roughness:.88}),.02),0,0,0)),a=!!n?.flat;o.traverse(c=>{c.isMesh&&(c.castShadow=!a&&!c.material.transparent,c.receiveShadow=!0,c.userData={kind:"furniture",id:i.id,furnitureId:i.id,roomId:i.roomId,type:e})});let l=new Zt;if(l.add(o),!a&&(i.elevation??0)<.08){let c=LM(s.width,s.depth,t);c&&l.add(c)}return l.position.set(i.position[0],i.elevation??0,i.position[1]),l.rotation.y=Ee.degToRad(i.rotation??0),l.userData={kind:"furniture",id:i.id,furnitureId:i.id,roomId:i.roomId,type:e,dimensions:s},l}function im(i,t){let e=new Zt,n=new Map;for(let s of i||[]){if(!Array.isArray(s.position))continue;let r=DM(s,t);e.add(r),n.set(s.id,r)}return{group:e,byId:n}}function NM(i=3e3){let t=Math.max(2e3,Math.min(6500,i));return t<=2700?"#ffc984":t<=3500?"#ffdfad":t<=4500?"#fff1d9":"#e6f0ff"}function sm(i,t,e,{lowQuality:n=!1}={}){let s=(e.minX+e.maxX)/2,r=(e.minZ+e.maxZ)/2,o=Math.max(6,e.maxX-e.minX,e.maxZ-e.minZ),a=new Ws(t.skyColor,t.groundColor,t.skyIntensity);i.add(a);let l=new gs(t.keyColor,t.keyIntensity);l.position.set(s+o*.65,o*1.15,r+o*.55),l.target.position.set(s,0,r),l.castShadow=!0;let c=n?1024:2048;l.shadow.mapSize.set(c,c),l.shadow.camera.left=-o*.85,l.shadow.camera.right=o*.85,l.shadow.camera.top=o*.85,l.shadow.camera.bottom=-o*.85,l.shadow.camera.near=.5,l.shadow.camera.far=o*4,l.shadow.bias=-6e-4,l.shadow.normalBias=.035,l.shadow.radius=n?2:4,i.add(l,l.target);let h=new gs(t.fillColor,t.fillIntensity);return h.position.set(s-o*.7,o*.75,r-o*.5),i.add(h),{sky:a,key:l,fill:h,applyTheme(d){a.color.set(d.skyColor),a.groundColor.set(d.groundColor),a.intensity=d.skyIntensity,l.color.set(d.keyColor),l.intensity=d.keyIntensity,h.color.set(d.fillColor),h.intensity=d.fillIntensity},followAzimuth(d,u=0){let f=o*.85;l.position.set(s+Math.sin(d+.55)*f,u+Math.max(9,o*1.05),r+Math.cos(d+.55)*f),l.target.position.set(s,u,r),l.target.updateMatrixWorld()}}}function UM(i,t){let e=Ee.degToRad(i.rotation||0),n=Math.cos(e),s=-Math.sin(e),r=.6;for(let o=0;o<(t?.length||0);o++){let[a,l]=t[o],[c,h]=t[(o+1)%t.length],d=a-i.position[0],u=l-i.position[1],f=c-a,m=h-l,M=n*m-s*f;if(Math.abs(M)<1e-8)continue;let p=(d*s-u*n)/M;p>=0&&p<=1&&(r=Math.min(r,Math.abs((d*m-u*f)/M)-.1))}return Math.max(.1,r*2)}var Eh=class{constructor(t,e,n){this.anchor=t,this.group=new Zt;let s=t.elevation??Math.max(1.85,e-.12);this.group.position.set(t.position[0],s,t.position[1]),this.group.rotation.y=Ee.degToRad(t.rotation??0),this.bulbMat=new pe({color:"#f5efe2",emissive:"#ffe0a6",emissiveIntensity:0,roughness:.4});let r=t.subtype||"ceiling";if(r==="pendant"){let o=Math.max(.15,e-s),a=new vt(new He(.008,.008,o,8),new pe({color:"#6b655d",roughness:.7}));a.position.y=o/2;let l=new vt(new Be(.18,20,14),this.bulbMat);l.scale.set(1.15,.78,1.15),this.group.add(a,l)}else if(r==="spots"||r==="spot"){let o=new vt(new He(.065,.065,.055,16),new pe({color:"#393838",roughness:.52})),a=new vt(new He(.046,.046,.058,16),this.bulbMat);this.group.add(o,a)}else if(r==="strip"){let o=t.length??UM(t,n?.polygon),a=new vt(new ye(o,.025,.03),this.bulbMat);this.group.add(a)}else{let o=new vt(new He(.17,.17,.035,24),this.bulbMat);this.group.add(o)}this.hit=new vt(new Be(.32,10,8),new Pe({visible:!1})),this.hit.userData={kind:"light",id:t.id,roomId:t.roomId,name:t.name},this.group.add(this.hit),this.pointLight=new Wn("#ffe2b0",0,5.5,1.6),this.pointLight.position.y=-.15,this.group.add(this.pointLight)}applyState(t={}){let e=!!t.on,n=Number.isFinite(t.brightness)?t.brightness:.8,s=t.color||NM(t.temp||3e3);this.bulbMat.color.set(e?"#fff7ea":"#aaa59d"),this.bulbMat.emissive.set(s),this.bulbMat.emissiveIntensity=e?.55+n*1.15:0,this.pointLight.color.set(s),this.pointLight.intensity=e?.4+n*2.1:0}};var lo=Ee.degToRad,co=Ee.clamp;function rm(i){let t=new Set,e=new Set;i.traverse(n=>{if(n.geometry&&t.add(n.geometry),n.material){let s=Array.isArray(n.material)?n.material:[n.material];for(let r of s)e.add(r)}});for(let n of t)n.dispose?.();for(let n of e)n.dispose?.()}function om(i,t,e={}){let{theme:n,lowQuality:s=!1,viewMode:r,preserveDrawingBuffer:o=!1,editable:a=!1,onPick:l=()=>{},onMoveFurniture:c=()=>{},onLightToggle:h=()=>{},onFloorChange:d=()=>{},onProject:u}=e,f=typeof u=="function",m=new jr({canvas:i,antialias:!s,alpha:f,powerPreference:s?"low-power":"high-performance",preserveDrawingBuffer:o}),M=s,p=!!a;m.setPixelRatio(M?1:Math.min(window.devicePixelRatio||1,2)),m.toneMapping=qi,m.shadowMap.enabled=!0,m.shadowMap.type=Xi,m.shadowMap.autoUpdate=!1;let x=new Fs,y=new sn(26,1,.2,200),b=or(t),_=n||b.theme||"natural",w=r||b.camera?.mode||"isometric",S=b.floors[0]?.id,g=null,v=null,A=null,R=null,L=new Zt;x.add(L);let D=new Map,U=new Map,N=new Map,V=null,F={az:0,el:0,dist:24,zoom:1,target:new I,pan:new I,goal:{az:32,el:48,dist:24,target:new I}},z=Math.max(1,i.clientWidth||800),j=Math.max(1,i.clientHeight||500),q=!0,k=!1,X=!document.hidden,gt=0,Pt=0,Ot=3,qt=!0,ie=null,Q=!1;function ht(){return b.floors.find(tt=>tt.id===S)||b.floors[0]}function J(){let tt=w==="top";F.goal.az=tt?0:b.camera.azimuth,F.goal.el=tt?89:b.camera.elevation,F.zoom=tt?1.08:b.camera.zoom,F.pan.set(0,0,0),F.az-=Math.round((F.az-F.goal.az)/360)*360,Jt()}function Ut(){rm(L),A?.dispose(),R?.key.shadow.dispose()}function bt(){let tt=f&&!p,Ct=Di[_]||Di.natural;x.background=tt?null:new Dt(Ct.background),y.fov=tt?14:26,y.updateProjectionMatrix();let zt=Ct;tt&&Ct.id==="natural"?zt={...Ct,skyColor:"#f1f6ff",skyIntensity:1.22,keyColor:"#fff4df",keyIntensity:2.04,fillIntensity:.59,exposure:1.07}:tt&&Ct.id==="night"&&(zt={...Ct,skyColor:"#b0c5df",skyIntensity:.52,keyColor:"#becfe2",keyIntensity:.62,fillIntensity:.19,exposure:.97}),m.toneMappingExposure=zt.exposure,R.applyTheme(zt),qt=!0}function Y(tt,Ct){tt.applyState(Ct),f&&!p&&(tt.pointLight.intensity*=3)}function $t({keepCamera:tt=!1}={}){Mt(),tt||(S=b.floors[0]?.id,g=v=null,N.clear()),Ut(),L.clear(),R&&(x.remove(R.sky,R.key,R.key.target,R.fill),R=null);let Ct=Di[_]||Di.natural;A=new Sh(_,b.materials,M),R=sm(x,Ct,b.bounds,{lowQuality:M}),bt(),D=new Map,U=new Map;for(let zt=0;zt<b.floors.length;zt++){let Vt=b.floors[zt],ge=new Zt;ge.position.y=Vt.elevation;let Ue=Q0(Vt,A,{isGroundFloor:zt===0,interiorCutHeight:Vt.interiorWallHeight??null}),Qe=im(Vt.furniture,A);ge.add(Ue.group,Qe.group);let en=[];for(let Fn of Vt.deviceAnchors||[]){if(Fn.kind!=="light")continue;let On=new Eh(Fn,Vt.height,Vt.rooms.find(Xe=>Xe.id===Fn.roomId)),Ve=N.get(Fn.id);Ve&&Y(On,Ve),ge.add(On.group),U.set(Fn.id,On),en.push(On)}L.add(ge),D.set(Vt.id,{floor:Vt,group:ge,arch:Ue,furn:Qe,floorLights:en})}D.has(S)||(S=b.floors[0]?.id),V=new Zt,V.visible=!1,L.add(V),ut(),lt(),tt?Jt():J(),Qt(1,!0),qt=!0,O(3)}function lt(){let tt=ht();if(tt){for(let[Ct,zt]of D){zt.group.visible=zt.floor.elevation<=tt.elevation+.001;for(let Vt of zt.floorLights)Vt.group.visible=Ct===tt.id;zt.arch.setCutawayEnabled(w!=="top")}qt=!0}}function ut(){if(!V||(rm(V),V.clear(),V.visible=!1,!v))return;let tt=D.get(S);if(!tt)return;let Ct=Di[_]||Di.natural,zt=new Qn({color:Ct.selectionColor});if(v.kind==="furniture"){let Vt=tt.furn.byId.get(v.id);if(!Vt)return;let ge=Vt.userData.dimensions||{width:.8,depth:.8,height:.7},Ue=.08,Qe=new zo(new ye(ge.width+Ue,.04,ge.depth+Ue)),en=new ui(Qe,zt);en.position.set(Vt.position.x,tt.floor.elevation+.03,Vt.position.z),en.rotation.y=Vt.rotation.y,V.add(en),V.visible=!0}else if(v.kind==="room"){let Vt=tt.floor.rooms.find(Qe=>Qe.id===v.id);if(!Vt||Vt.polygon.length<3)return;let ge=Vt.polygon.map(([Qe,en])=>new I(Qe,tt.floor.elevation+.03,en));ge.push(ge[0].clone());let Ue=new ve().setFromPoints(ge);V.add(new zr(Ue,zt)),V.visible=!0}}let xt=new I,Tt=new I,Nt=new I,Yt=new I;function kt(tt,Ct){let zt=lo(tt),Vt=lo(Ct);xt.set(-Math.sin(zt)*Math.cos(Vt),-Math.sin(Vt),-Math.cos(zt)*Math.cos(Vt)),Tt.set(Math.cos(zt),0,-Math.sin(zt)),Nt.crossVectors(Tt,xt)}function Jt(){let tt=ht();if(!tt)return;let Ct=tt.elevation,zt=tt.height,Vt=tt.bounds,ge=f&&!p?.91:.76;if(g){let Ve=tt.rooms.find(Xe=>Xe.id===g);Ve&&(Vt=Ve.bounds,ge=.78)}let Ue=new $e(new I(Vt.minX-.35,Ct-.15,Vt.minZ-.35),new I(Vt.maxX+.35,Ct+zt*.9,Vt.maxZ+.35)),Qe=Ue.getCenter(new I);kt(F.goal.az,F.goal.el);let en=Math.tan(lo(y.fov/2))*ge,Fn=en*y.aspect,On=2;for(let Ve=0;Ve<8;Ve++){Yt.set(Ve&1?Ue.max.x:Ue.min.x,Ve&2?Ue.max.y:Ue.min.y,Ve&4?Ue.max.z:Ue.min.z).sub(Qe);let Xe=Yt.dot(xt);On=Math.max(On,Math.abs(Yt.dot(Tt))/Fn-Xe,Math.abs(Yt.dot(Nt))/en-Xe)}F.goal.dist=On*F.zoom,F.goal.target.copy(Qe).add(F.pan)}function Qt(tt,Ct=!1){let zt=Ct?1:1-Math.exp(-tt*8),Vt=F.goal,ge=Math.abs(Vt.az-F.az)+Math.abs(Vt.el-F.el)+Math.abs(Vt.dist-F.dist)*2+F.target.distanceTo(Vt.target)*4;F.az+=(Vt.az-F.az)*zt,F.el+=(Vt.el-F.el)*zt,F.dist+=(Vt.dist-F.dist)*zt,F.target.lerp(Vt.target,zt),kt(F.az,F.el);let Ue=Math.max(200,Math.ceil(F.dist/100)*200);y.far!==Ue&&(y.far=Ue,y.updateProjectionMatrix()),y.position.copy(F.target).addScaledVector(xt,-F.dist),y.up.set(0,1,0),y.lookAt(F.target);let Qe=lo(F.az);if(w!=="top")for(let{arch:Fn}of D.values())Fn.setViewDirection(Math.sin(Qe),Math.cos(Qe),Ct,p?90:F.el);let en=ht();return R?.followAzimuth(Qe,en?.elevation||0),(Ct||ge<=.002)&&(ie===null||Math.abs(ie-F.az)>.01)&&(qt=!0),ge>.002}function O(tt=2){Q||(Ot=Math.max(Ot,tt),X&&!gt&&(Pt=performance.now(),gt=requestAnimationFrame(le)))}function _e(){if(!(Q||k)&&(qt&&(m.shadowMap.needsUpdate=!0,ie=F.az,qt=!1),m.render(x,y),f)){let tt=[];for(let Ct of D.get(S)?.floorLights||[])Yt.setFromMatrixPosition(Ct.group.matrixWorld).project(y),Math.abs(Yt.x)<=1&&Math.abs(Yt.y)<=1&&Math.abs(Yt.z)<=1&&tt.push({id:Ct.anchor.id,x:(1+Yt.x)/2,y:(1-Yt.y)/2});u(tt,F.az)}}function le(tt){if(gt=0,Q||!X)return;let Ct=Math.min(.05,Math.max(.001,(tt-Pt)/1e3));Pt=tt;let zt=Qt(Ct,!1);for(let{arch:Vt}of D.values()){let ge=Vt.update(Ct);ge&&(zt=!0),ge==="stopped"&&(qt=!0)}(zt||Ot>0||qt)&&(_e(),Ot=Math.max(0,Ot-1)),X&&(zt||Ot>0)&&(gt=requestAnimationFrame(le))}function P(){if(Q||k)return;let tt=i.getBoundingClientRect(),Ct=Math.round(tt.width),zt=Math.round(tt.height);(!Ct||!zt||Ct!==z||zt!==j)&&Mt(),!(!Ct||!zt)&&(qt=!0,z=Ct,j=zt,m.setPixelRatio(M?1:Math.min(window.devicePixelRatio||1,2)),m.setSize(Ct,zt,!1),y.aspect=Ct/zt,y.updateProjectionMatrix(),Jt(),Qt(1,!0),_e())}let T=new Xs,W=new Et,Z=new kn(new I(0,1,0),0),st=new I,yt=null,_t=null,rt=new Map,ft=null;function nt(){yt=null,_t&&(_t.node.position.copy(_t.original),_t=null,ut(),qt=!0,O(2)),i.style.cursor="grab"}function Mt(){for(let tt of rt.keys())i.hasPointerCapture?.(tt)&&i.releasePointerCapture(tt);rt.clear(),ft=null,nt()}function mt(tt){rt.has(tt.pointerId)&&Mt()}function dt(tt){let Ct=i.getBoundingClientRect();W.set((tt.clientX-Ct.left)/Ct.width*2-1,-((tt.clientY-Ct.top)/Ct.height)*2+1),T.setFromCamera(W,y)}function St(tt){dt(tt);let Ct=D.get(S);if(!Ct)return null;let zt=[...p?[]:Ct.floorLights.map(ge=>ge.hit),...Ct.furn.group.children,...Ct.arch.roomMeshes],Vt=T.intersectObjects(zt,!0);for(let ge of Vt)if(!ge.object.userData?.isContactShadow&&ge.object.userData?.kind)return ge.object.userData;return null}let Ht=tt=>{if(Q||k)return;if(rt.size>=2){Mt();return}if(i.setPointerCapture?.(tt.pointerId),rt.set(tt.pointerId,{x:tt.clientX,y:tt.clientY}),rt.size===2){let[zt,Vt]=[...rt.values()];ft={dist:Math.hypot(Vt.x-zt.x,Vt.y-zt.y)||1,zoom:F.zoom},nt();return}if(p&&v?.kind==="furniture"&&tt.button===0&&!tt.shiftKey){let zt=St(tt);if(zt?.kind==="furniture"&&zt.id===v.id){let Vt=ht();if(Z.constant=-(Vt?.elevation||0),dt(tt),T.ray.intersectPlane(Z,st)){let Ue=D.get(S)?.furn.byId.get(v.id);if(Ue){_t={id:v.id,node:Ue,original:Ue.position.clone(),x:tt.clientX,y:tt.clientY,offsetX:Ue.position.x-st.x,offsetZ:Ue.position.z-st.z,moved:!1},i.style.cursor="move";return}}}}let Ct=tt.button===1||tt.button===2||tt.shiftKey;yt={x:tt.clientX,y:tt.clientY,az:F.goal.az,el:F.goal.el,panX:F.pan.x,panZ:F.pan.z,isPan:Ct,moved:!1}},se=tt=>{if(!rt.has(tt.pointerId))return;if(rt.set(tt.pointerId,{x:tt.clientX,y:tt.clientY}),ft&&rt.size>=2){let[Vt,ge]=[...rt.values()],Ue=Math.hypot(ge.x-Vt.x,ge.y-Vt.y)||1;F.zoom=co(ft.zoom*(ft.dist/Ue),.35,2.2),Jt(),O();return}if(_t){if(!_t.moved&&Math.hypot(tt.clientX-_t.x,tt.clientY-_t.y)<=4)return;if(dt(tt),T.ray.intersectPlane(Z,st)){let Vt=Math.round((st.x+_t.offsetX)*20)/20,ge=Math.round((st.z+_t.offsetZ)*20)/20;_t.node.position.x=Vt,_t.node.position.z=ge,_t.moved=!0,ut(),qt=!0,O()}return}if(!yt)return;let Ct=tt.clientX-yt.x,zt=tt.clientY-yt.y;if(!yt.moved&&Math.hypot(Ct,zt)>4&&(yt.moved=!0,i.style.cursor="grabbing"),!!yt.moved){if(yt.isPan||w==="top"){let Vt=F.dist*Math.tan(lo(y.fov/2))*2/Math.max(1,j),ge=lo(F.az);F.pan.x=yt.panX-(Math.cos(ge)*Ct+Math.sin(ge)*zt)*Vt,F.pan.z=yt.panZ-(-Math.sin(ge)*Ct+Math.cos(ge)*zt)*Vt}else F.goal.az=yt.az-Ct*.38,F.goal.el=co(yt.el+zt*.3,10,88.5);Jt(),O()}},H=tt=>{if(!rt.delete(tt.pointerId))return;if(rt.size<2&&(ft=null),_t){let Vt=_t;_t=null,i.style.cursor="grab",Vt.moved&&!Vt.node.position.equals(Vt.original)&&c({id:Vt.id,position:[Math.round(Vt.node.position.x*100)/100,Math.round(Vt.node.position.z*100)/100]});return}if(!yt)return;let Ct=yt.moved||yt.isPan||Math.hypot(tt.clientX-yt.x,tt.clientY-yt.y)>4;if(yt=null,i.style.cursor="grab",Ct)return;let zt=St(tt);if(zt?.kind==="light"){h(zt.id);return}p&&(zt?.kind==="furniture"||zt?.kind==="room")?v={kind:zt.kind,id:zt.id}:v=null,ut(),l(zt),O()},Ft=tt=>{tt.preventDefault(),F.zoom=co(F.zoom*Math.exp(tt.deltaY*.0012),.35,2.2),Jt(),O()},ct=tt=>tt.preventDefault(),Rt=()=>{X=!Q&&q&&!document.hidden&&!k,X?O(2):Mt()},Bt=tt=>{tt.preventDefault(),k=!0,Rt(),Ut()},wt=()=>{k=!1,Rt(),$t({keepCamera:!0}),P(),O(3)};i.style.cursor="grab",i.addEventListener("pointerdown",Ht),i.addEventListener("pointermove",se),i.addEventListener("pointerup",H),i.addEventListener("pointercancel",Mt),i.addEventListener("lostpointercapture",mt),i.addEventListener("webglcontextlost",Bt),i.addEventListener("webglcontextrestored",wt),i.addEventListener("wheel",Ft,{passive:!1}),i.addEventListener("contextmenu",ct),typeof document<"u"&&document.addEventListener("visibilitychange",Rt);let te=null,Kt=null;return typeof ResizeObserver<"u"&&(te=new ResizeObserver(()=>P()),te.observe(i)),typeof IntersectionObserver<"u"&&(Kt=new IntersectionObserver(([tt])=>{q=tt.isIntersecting,Rt()}),Kt.observe(i)),$t({keepCamera:!1}),P(),{get plan(){return b},get theme(){return _},get viewMode(){return w},get floorId(){return S},get selected(){return v},setPlan(tt,{keepCamera:Ct=tt.id===b.id}={}){b=or(tt),$t({keepCamera:Ct}),P()},setTheme(tt){!Di[tt]||tt===_||(_=tt,$t({keepCamera:!0}))},setLowQuality(tt){M=!!tt,m.setPixelRatio(M?1:Math.min(window.devicePixelRatio||1,2)),$t({keepCamera:!0})},setViewMode(tt,{instant:Ct=!1}={}){Mt(),w=tt==="top"?"top":"isometric",J(),lt(),Ct?(Qt(1,!0),_e()):O(4)},setFloor(tt){!D.has(tt)||tt===S||(Mt(),F.pan.set(0,0,0),S=tt,g=null,v=null,lt(),ut(),Jt(),d(tt),O(4))},focusRoom(tt){Mt(),g=tt||null,F.pan.set(0,0,0),Jt(),O(4)},setSelected(tt){_t&&(tt?.kind!=="furniture"||tt.id!==_t.id)&&Mt(),v=tt,ut(),O(2)},setEditable(tt){let Ct=p!==!!tt;if(Ct&&Mt(),p=!!tt,Ct&&f){bt();for(let[zt,Vt]of U)N.has(zt)&&Y(Vt,N.get(zt));Jt(),Qt(1,!0)}O(2),!p&&v?.kind==="furniture"&&(v=null,ut(),O(2))},setLightState(tt,Ct){N.set(tt,Ct);let zt=U.get(tt);zt&&(Y(zt,Ct),O(2))},resetView(){Mt(),g=null,J(),O(4)},zoomBy(tt){Q||!Number.isFinite(tt)||tt<=0||(Mt(),F.zoom=co(F.zoom/tt,.35,2.2),Jt(),O())},setCamera({azimuth:tt,elevation:Ct,zoom:zt}={},Vt=!0){Number.isFinite(tt)&&(F.goal.az=tt),Number.isFinite(Ct)&&(F.goal.el=co(Ct,8,89.2)),Number.isFinite(zt)&&(F.zoom=co(zt,.35,2.2)),Jt(),Vt?(Qt(1,!0),_e()):O(4)},renderSnapshot(tt="image/png"){return Qt(1,!0),qt=!0,_e(),i.toDataURL(tt)},resize:P,dispose(){Q||(Q=!0,Mt(),X=!1,gt&&cancelAnimationFrame(gt),te?.disconnect(),Kt?.disconnect(),i.removeEventListener("pointerdown",Ht),i.removeEventListener("pointermove",se),i.removeEventListener("pointerup",H),i.removeEventListener("pointercancel",Mt),i.removeEventListener("lostpointercapture",mt),i.removeEventListener("webglcontextlost",Bt),i.removeEventListener("webglcontextrestored",wt),i.removeEventListener("wheel",Ft),i.removeEventListener("contextmenu",ct),typeof document<"u"&&document.removeEventListener("visibilitychange",Rt),Ut(),m.dispose())}}}var Ua={version:1,name:"Studio",wallHeight:2.7,interiorWallHeight:1.25,camera:{azimuth:30,elevation:50},outdoorTemp:31,rooms:[{id:"main",name:"Studio",rect:[0,0,6.2,4.8],floor:"walnut"},{id:"bath",name:"Bathroom",rect:[6.2,0,2.2,2.6],floor:"tile"},{id:"hall",name:"Hall",rect:[6.2,2.6,2.2,2.2],floor:"stone"}],openings:[{type:"door",from:[6.2,3.2],to:[6.2,4.1]},{type:"door",from:[6.9,2.6],to:[7.7,2.6]},{type:"window",from:[0,1.2],to:[0,3.6]},{type:"window",from:[2.6,0],to:[4.2,0]}],furniture:[{type:"rug",pos:[2.2,3.2],size:[2.6,1.9],color:"#5b4a6e"},{type:"bed",pos:[1.2,1.25],width:1.6,color:"#b98a7a"},{type:"nightstand",pos:[2.45,.4]},{type:"sofa",pos:[2.2,4.25],rot:180,width:2.1,color:"#6f8f86"},{type:"coffeeTable",pos:[2.2,3.1]},{type:"desk",pos:[4.9,.5],width:1.4},{type:"bookshelf",pos:[.28,4.2],rot:90,width:.9,height:1.9},{type:"kitchen",pos:[4.6,4.38],rot:180,width:2.4,upper:!1},{type:"plant",pos:[5.75,2.4],height:1.3},{type:"vanity",pos:[7.3,.38],width:.9},{type:"toilet",pos:[6.6,1.7],rot:90},{type:"sideboard",pos:[8.1,3.7],rot:-90,width:1.1}],lights:[{id:"main.ceiling",name:"Ceiling",room:"main",type:"pendant",pos:[3.1,2.6],y:2,capabilities:["brightness","temp"]},{id:"main.bed",name:"Bedside",room:"main",type:"table",pos:[2.45,.4],y:.5},{id:"main.desk",name:"Desk lamp",room:"main",type:"table",pos:[5.4,.35],y:.76},{id:"main.shelf",name:"Shelf glow",room:"main",type:"strip",pos:[.14,4.2],y:1.95,rot:90,length:.9,capabilities:["brightness","color"],color:"#ff5fc4"},{id:"bath.ceiling",name:"Ceiling",room:"bath",type:"ceiling",pos:[7.3,1.4],capabilities:["brightness"]},{id:"hall.ceiling",name:"Ceiling",room:"hall",type:"spots",pos:[7.3,3.7],rot:90},{id:"main.tree",name:"Christmas tree",room:"main",type:"floor",pos:[5.75,1.6],seasonal:!0,tree:{style:"slim",height:1.6,color:"frosted",ornaments:"silver",topper:"snowflake",lights:"icy",effect:"twinkle"}}],acs:[{id:"main.ac",name:"Studio AC",room:"main",wall:"north",pos:[1.2,0],y:2.3}],cameras:[{id:"main.camera",name:"Studio camera",room:"main",wall:"north",pos:[5.85,0],aim:-38,tilt:30}],tvs:[{id:"main.screen",name:"TV",room:"main",pos:[6.1,3.1],rot:-90,width:1.1,wall:!0}],vacuums:[{id:"hall.vacuum",name:"Robot vacuum",room:"hall",pos:[7.9,4.7]}],scenes:[{id:"bright",name:"Bright",icon:"sun",lights:{"*":{on:!0,brightness:1,temp:4200}}},{id:"work",name:"Work",icon:"table",lights:{"*":{on:!1},"main.desk":{on:!0},"main.ceiling":{on:!0,brightness:.6,temp:4500}}},{id:"chill",name:"Chill",icon:"sofa",lights:{"*":{on:!1},"main.shelf":{on:!0,brightness:.8,color:"#ff5fc4"},"main.bed":{on:!0}}},{id:"off",name:"All off",icon:"moon",lights:{"*":{on:!1}},acs:{"*":{on:!1}},tvs:{"*":{on:!1}}}]};function am(i){return!!(i&&typeof i=="object"&&i.schemaVersion==="1.0"&&Array.isArray(i.floors))}var lm=/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/,OM=/^#[0-9a-fA-F]{6}$/;function cm(i,t,e,n,s,r=null){return{severity:i,code:t,path:e,...r?{objectId:r}:{},message:n,suggestion:s}}function lr(i){return Array.isArray(i)&&i.length===2&&Number.isFinite(i[0])&&Number.isFinite(i[1])&&Math.abs(i[0])<=Ge.maxCoordinateAbs&&Math.abs(i[1])<=Ge.maxCoordinateAbs}function hm(i){let t=[],e=(u,f,m,M,p)=>t.push(cm("error",u,f,m,M,p)),n=(u,f,m,M,p)=>t.push(cm("warning",u,f,m,M,p));if(!i||typeof i!="object"||Array.isArray(i))return e("INVALID_ROOT","$","Floor plan must be a JSON object.",'Provide a valid JSON object matching schemaVersion "1.0".'),Th(t,null);if(i.schemaVersion!=="1.0"&&e("INVALID_SCHEMA_VERSION","$.schemaVersion",`Expected schemaVersion "${"1.0"}", got ${JSON.stringify(i.schemaVersion)}.`,`Set "schemaVersion": "${"1.0"}".`),(typeof i.id!="string"||!lm.test(i.id))&&e("INVALID_ID","$.id",`Invalid home id "${i.id}".`,"Use 1\u201364 alphanumeric, underscore, dot, or hyphen characters starting with a letter or digit."),i.units!=="m"&&e("INVALID_UNITS","$.units",`Units must be "m" (meters), got ${JSON.stringify(i.units)}.`,'Convert all dimensions and coordinates to meters and set "units": "m".'),i.theme!=null&&!bd.includes(i.theme)&&e("INVALID_THEME","$.theme",`Unknown theme "${i.theme}".`,`Use one of: ${bd.join(", ")}.`),!Array.isArray(i.floors)||i.floors.length===0)return e("MISSING_FLOORS","$.floors",'Plan must include at least one floor in "floors".',"Add at least one floor with id, name, height, and rooms."),Th(t,null);i.floors.length>Ge.maxFloors&&e("LIMIT_EXCEEDED","$.floors",`Too many floors (${i.floors.length} > ${Ge.maxFloors}).`,`Keep floor count <= ${Ge.maxFloors}.`);let s=new Map,r=(u,f,m)=>typeof u!="string"||!lm.test(u)?(e("INVALID_ID",f,`${m} has invalid id ${JSON.stringify(u)}.`,"Provide a valid unique ID matching ^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$."),!1):s.has(u)?(e("DUPLICATE_ID",f,`Duplicate id "${u}" (already used at ${s.get(u)}).`,"Rename one of the objects so every ID is unique across the plan.",u),!1):(s.set(u,f),!0),o=0,a=0,l=0,c=0,h=0;for(let u=0;u<i.floors.length;u++){let f=i.floors[u],m=`$.floors[${u}]`;if(!f||typeof f!="object"){e("INVALID_FLOOR",m,"Floor entry must be an object.","Provide an object with id, name, height, and rooms.");continue}r(f.id,`${m}.id`,"Floor"),(typeof f.name!="string"||!f.name.trim())&&e("MISSING_NAME",`${m}.name`,`Floor "${f.id}" is missing a name.`,'Set a human-readable floor name (e.g. "\u4E00\u5C42" or "Ground Floor").',f.id),(!Number.isFinite(f.height)||f.height<Ge.minWallHeight||f.height>Ge.maxWallHeight)&&e("INVALID_FLOOR_HEIGHT",`${m}.height`,`Floor "${f.id}" height (${f.height}m) is outside valid range [${Ge.minWallHeight}, ${Ge.maxWallHeight}]m.`,"Set a realistic ceiling height in meters (typically 2.6\u20133.2m).",f.id);let M=Array.isArray(f.rooms)?f.rooms:[],p=Array.isArray(f.walls)?f.walls:[],x=Array.isArray(f.openings)?f.openings:[],y=Array.isArray(f.furniture)?f.furniture:[],b=Array.isArray(f.deviceAnchors)?f.deviceAnchors:[];o+=M.length,a+=p.length,l+=x.length,c+=y.length,h+=b.length,M.length===0&&n("EMPTY_FLOOR",`${m}.rooms`,`Floor "${f.id}" has no rooms yet.`,"Add at least one room polygon to this floor.",f.id);let _=new Set,w=[];for(let S=0;S<M.length;S++){let g=M[S],v=`${m}.rooms[${S}]`;if(!g||typeof g!="object"){e("INVALID_ROOM",v,"Room entry must be an object.","Provide a room with id, name, and polygon.");continue}if(r(g.id,`${v}.id`,"Room")&&_.add(g.id),(typeof g.name!="string"||!g.name.trim())&&e("MISSING_NAME",`${v}.name`,`Room "${g.id}" is missing a name.`,'Set a room name (e.g. "\u5BA2\u5385" or "Living Room").',g.id),g.type!=null&&!Md.includes(g.type)&&n("UNKNOWN_ROOM_TYPE",`${v}.type`,`Room "${g.id}" has unrecognized type "${g.type}".`,`Use one of: ${Md.join(", ")}.`,g.id),!Array.isArray(g.polygon)||g.polygon.length<3){e("INVALID_POLYGON",`${v}.polygon`,`Room "${g.id}" must have a polygon with at least 3 [x, z] points.`,"Provide polygon: [[x1,z1],[x2,z2],[x3,z3],...].",g.id);continue}if(g.polygon.length>Ge.maxPolygonVertices){e("LIMIT_EXCEEDED",`${v}.polygon`,`Room "${g.id}" polygon has ${g.polygon.length} vertices (max ${Ge.maxPolygonVertices}).`,"Simplify the room polygon.",g.id);continue}let A=g.polygon.findIndex(D=>!lr(D));if(A!==-1){e("INVALID_COORDINATE",`${v}.polygon[${A}]`,`Room "${g.id}" has invalid or out-of-range coordinate at vertex ${A}.`,`Use finite [x, z] meters within \xB1${Ge.maxCoordinateAbs}m.`,g.id);continue}let R=Pd(g.polygon);if(R.length<3){e("DEGENERATE_POLYGON",`${v}.polygon`,`Room "${g.id}" has fewer than 3 distinct vertices.`,"Remove duplicate points and specify a valid closed polygon.",g.id);continue}if(R.length<g.polygon.length&&n("DUPLICATE_VERTICES",`${v}.polygon`,`Room "${g.id}" contains consecutive duplicate vertices.`,"Run repair_plan or remove repeated vertices.",g.id),q0(R)){e("SELF_INTERSECTING_POLYGON",`${v}.polygon`,`Room "${g.id}" polygon is self-intersecting.`,"Order vertices cleanly around the room perimeter without crossing edges.",g.id);continue}let L=Mh(R);if(L<.25){e("DEGENERATE_AREA",`${v}.polygon`,`Room "${g.id}" area is too small (${re(L,3)} m\xB2).`,"Verify coordinates are in meters (not millimeters or centimeters) and check polygon vertices.",g.id);continue}L>400&&n("UNUSUAL_ROOM_SIZE",`${v}.polygon`,`Room "${g.id}" area is unusually large (${re(L,1)} m\xB2).`,"Double-check units are in meters rather than millimeters or centimeters.",g.id),w.push({room:g,poly:R,path:v})}for(let S=0;S<w.length;S++)for(let g=S+1;g<w.length;g++)Y0(w[S].poly,w[g].poly,.02)&&e("OVERLAPPING_ROOMS",w[g].path,`Rooms "${w[S].room.id}" and "${w[g].room.id}" overlap in floor area.`,"Adjust room polygons so adjacent rooms share boundary edges without overlapping interiors.",w[g].room.id);for(let S=0;S<p.length;S++){let g=p[S],v=`${m}.walls[${S}]`;if(!g||typeof g!="object"){e("INVALID_WALL",v,"Wall entry must be an object.","Provide id, start, and end.");continue}if(r(g.id,`${v}.id`,"Wall"),!lr(g.start)||!lr(g.end)){e("INVALID_COORDINATE",v,`Wall "${g.id}" requires valid [x, z] start and end points.`,"Provide numeric [x, z] coordinates in meters.",g.id);continue}let A=Li(g.start,g.end);A<.05&&e("DEGENERATE_WALL",v,`Wall "${g.id}" is too short (${re(A,3)}m).`,"Remove zero-length wall or verify start/end coordinates.",g.id),g.thickness!=null&&(!Number.isFinite(g.thickness)||g.thickness<Ge.minWallThickness||g.thickness>Ge.maxWallThickness)&&e("INVALID_WALL_THICKNESS",`${v}.thickness`,`Wall "${g.id}" thickness ${g.thickness}m is outside [${Ge.minWallThickness}, ${Ge.maxWallThickness}]m.`,"Use typical thickness 0.10\u20130.24m.",g.id),g.kind!=null&&!wd.includes(g.kind)&&e("INVALID_WALL_KIND",`${v}.kind`,`Wall "${g.id}" has unknown kind "${g.kind}".`,`Use one of: ${wd.join(", ")}.`,g.id)}for(let S=0;S<x.length;S++){let g=x[S],v=`${m}.openings[${S}]`;if(!g||typeof g!="object"){e("INVALID_OPENING",v,"Opening entry must be an object.","Provide id, kind, and either (wallId, offset, width) or (from, to).");continue}r(g.id,`${v}.id`,"Opening"),Sd.includes(g.kind)||e("INVALID_OPENING_KIND",`${v}.kind`,`Opening "${g.id}" has invalid kind "${g.kind}".`,`Use one of: ${Sd.join(", ")}.`,g.id),g.kind==="door"&&g.subtype&&!Ed.includes(g.subtype)&&n("UNKNOWN_SUBTYPE",`${v}.subtype`,`Door "${g.id}" has unknown subtype "${g.subtype}".`,`Use one of: ${Ed.join(", ")}.`,g.id),g.kind==="window"&&g.subtype&&!Td.includes(g.subtype)&&n("UNKNOWN_SUBTYPE",`${v}.subtype`,`Window "${g.id}" has unknown subtype "${g.subtype}".`,`Use one of: ${Td.join(", ")}.`,g.id),g.kind==="opening"&&g.subtype&&!Ad.includes(g.subtype)&&n("UNKNOWN_SUBTYPE",`${v}.subtype`,`Opening "${g.id}" has unknown subtype "${g.subtype}".`,`Use one of: ${Ad.join(", ")}.`,g.id);let A=typeof g.wallId=="string"&&Number.isFinite(g.offset)&&Number.isFinite(g.width),R=lr(g.from)&&lr(g.to);!A&&!R&&e("OPENING_LOCATION_MISSING",v,`Opening "${g.id}" must specify either (wallId, offset, width) or (from, to).`,'Provide "from": [x1,z1] and "to": [x2,z2] along a wall, or wallId + offset + width.',g.id)}for(let S=0;S<y.length;S++){let g=y[S],v=`${m}.furniture[${S}]`;if(!g||typeof g!="object"){e("INVALID_FURNITURE",v,"Furniture entry must be an object.","Provide id, type, and position.");continue}if(r(g.id,`${v}.id`,"Furniture"),As(g.type)||n("UNKNOWN_FURNITURE_TYPE",`${v}.type`,`Furniture "${g.id}" uses non-catalog type "${g.type}".`,"Call get_furniture_catalog to see supported parametric furniture types.",g.id),lr(g.position)||e("INVALID_COORDINATE",`${v}.position`,`Furniture "${g.id}" needs valid [x, z] position.`,"Provide [x, z] coordinates in meters inside its room.",g.id),g.roomId&&!_.has(g.roomId)&&e("UNKNOWN_ROOM_REF",`${v}.roomId`,`Furniture "${g.id}" references unknown room "${g.roomId}" on floor "${f.id}".`,`Use an existing room ID on floor "${f.id}" or omit roomId for automatic detection.`,g.id),g.color&&!OM.test(g.color)&&e("INVALID_COLOR",`${v}.color`,`Furniture "${g.id}" color "${g.color}" must be a 6-digit hex color.`,'Use "#rrggbb" format (e.g. "#efe6d5").',g.id),g.dimensions)for(let A of["width","depth","height"]){let R=g.dimensions[A];R!=null&&(!Number.isFinite(R)||R<=0||R>20)&&e("INVALID_DIMENSIONS",`${v}.dimensions.${A}`,`Furniture "${g.id}" ${A} (${R}m) is invalid.`,"Specify positive dimensions in meters.",g.id)}}for(let S=0;S<b.length;S++){let g=b[S],v=`${m}.deviceAnchors[${S}]`;if(!g||typeof g!="object"){e("INVALID_ANCHOR",v,"Device anchor must be an object.","Provide id, name, kind, roomId, position.");continue}r(g.id,`${v}.id`,"DeviceAnchor"),Cd.includes(g.kind)||e("INVALID_ANCHOR_KIND",`${v}.kind`,`DeviceAnchor "${g.id}" has invalid kind "${g.kind}".`,`Use one of: ${Cd.join(", ")}.`,g.id),_.has(g.roomId)||e("UNKNOWN_ROOM_REF",`${v}.roomId`,`DeviceAnchor "${g.id}" references unknown room "${g.roomId}".`,"Set roomId to a valid room on this floor.",g.id),lr(g.position)||e("INVALID_COORDINATE",`${v}.position`,`DeviceAnchor "${g.id}" needs valid [x, z] position.`,"Provide [x, z] meters.",g.id)}}o>Ge.maxRooms&&e("LIMIT_EXCEEDED","$.floors",`Total rooms (${o}) exceeds limit ${Ge.maxRooms}.`,"Reduce room count."),a>Ge.maxWalls&&e("LIMIT_EXCEEDED","$.floors",`Total explicit walls (${a}) exceeds limit ${Ge.maxWalls}.`,"Reduce explicit wall count."),l>Ge.maxOpenings&&e("LIMIT_EXCEEDED","$.floors",`Total openings (${l}) exceeds limit ${Ge.maxOpenings}.`,"Reduce opening count."),c>Ge.maxFurniture&&e("LIMIT_EXCEEDED","$.floors",`Total furniture (${c}) exceeds limit ${Ge.maxFurniture}.`,"Reduce furniture count."),h>Ge.maxDeviceAnchors&&e("LIMIT_EXCEEDED","$.floors",`Total device anchors (${h}) exceeds limit ${Ge.maxDeviceAnchors}.`,"Reduce anchor count.");let d=null;try{d=or(i)}catch(u){return e("NORMALIZATION_FAILED","$",`Could not build geometric model: ${u.message}`,"Fix structural errors above first."),Th(t,null)}for(let u=0;u<d.floors.length;u++){let f=d.floors[u],m=`$.floors[${u}]`,M=new Map(f.walls.map(y=>[y.id,y])),p=new Map(f.rooms.map(y=>[y.id,y])),x=new Map;for(let y=0;y<f.openings.length;y++){let b=f.openings[y],_=`${m}.openings[${y}]`;if(!b.hostAttached||!b.wallId||!M.has(b.wallId)){e("OPENING_ORPHANED",_,`Opening "${b.id}" does not lie on any wall on floor "${f.id}".`,'Move opening "from"/"to" coordinates onto an existing room boundary or wall, or run repair_plan to snap it.',b.id);continue}let w=M.get(b.wallId);b.width<.3&&e("OPENING_TOO_NARROW",_,`Opening "${b.id}" width (${b.width}m) is smaller than 0.3m.`,"Increase width to realistic dimensions (doors ~0.8\u20131.8m, windows ~0.6\u20133.0m).",b.id),(b.offset<-.02||b.offset+b.width>w.length+.02)&&e("OPENING_OUT_OF_WALL",_,`Opening "${b.id}" ([${b.offset}, ${re(b.offset+b.width)}]m) extends past host wall "${w.id}" (length ${w.length}m).`,`Adjust offset and width so 0 <= offset and offset + width <= ${w.length}.`,b.id);let S=b.sillHeight+b.height;S>w.height+.05&&e("OPENING_EXCEEDS_WALL_HEIGHT",_,`Opening "${b.id}" top (${re(S)}m = sill ${b.sillHeight}m + height ${b.height}m) exceeds wall height (${w.height}m).`,`Reduce opening height or sillHeight so sillHeight + height <= ${w.height}m.`,b.id),x.has(w.id)||x.set(w.id,[]),x.get(w.id).push({o:b,oPath:_})}for(let[y,b]of x){b.sort((_,w)=>_.o.offset-w.o.offset);for(let _=0;_<b.length-1;_++){let w=b[_],S=b[_+1];w.o.offset+w.o.width>S.o.offset+.02&&e("OVERLAPPING_OPENINGS",S.oPath,`Openings "${w.o.id}" and "${S.o.id}" overlap on wall "${y}".`,"Separate their positions or adjust their widths so they do not intersect.",S.o.id)}}for(let y=0;y<f.furniture.length;y++){let b=f.furniture[y],_=`${m}.furniture[${y}]`,w=nr(b.type),S=b.roomId?p.get(b.roomId):f.rooms.find(R=>$n(b.position,R.polygon,!0,.05));if(!S){e("FURNITURE_OUT_OF_BOUNDS",_,`Furniture "${b.id}" at [${b.position[0]}, ${b.position[1]}] is outside all rooms on floor "${f.id}".`,"Move the furniture inside its target room polygon or run repair_plan.",b.id);continue}let g=w?.mount==="wall"||w?.mount==="wall_or_surface"?.16:.08;if(!$n(b.position,S.polygon,!0,g)){e("FURNITURE_OUTSIDE_ASSIGNED_ROOM",_,`Furniture "${b.id}" center [${b.position[0]}, ${b.position[1]}] lies outside assigned room "${S.id}".`,`Move "${b.id}" inside room "${S.id}" or update its roomId.`,b.id);continue}let A=Z0(b.position,b.dimensions.width,b.dimensions.depth,b.rotation).filter(R=>!$n(R,S.polygon,!0,.12)).length;A>0&&n("FURNITURE_PROTRUDES_WALL",_,`Furniture "${b.id}" (${b.dimensions.width}\xD7${b.dimensions.depth}m) extends slightly beyond room "${S.id}" boundary (${A}/4 corners).`,`Nudge "${b.id}" inward from the wall or reduce its dimensions.`,b.id)}for(let y=0;y<f.deviceAnchors.length;y++){let b=f.deviceAnchors[y],_=p.get(b.roomId);_&&!$n(b.position,_.polygon,!0,.15)&&n("ANCHOR_OUTSIDE_ROOM",`${m}.deviceAnchors[${y}]`,`DeviceAnchor "${b.id}" at [${b.position[0]}, ${b.position[1]}] is outside room "${_.id}".`,`Move anchor inside room "${_.id}" or update roomId.`,b.id)}}return Th(t,d)}function Th(i,t){let e=i.filter(s=>s.severity==="error"),n=i.filter(s=>s.severity==="warning");return{valid:e.length===0,errorCount:e.length,warningCount:n.length,errors:e,warnings:n,issues:i,stats:t?{floors:t.floors.length,rooms:t.floors.reduce((s,r)=>s+r.rooms.length,0),walls:t.floors.reduce((s,r)=>s+r.walls.length,0),sharedWalls:t.floors.reduce((s,r)=>s+r.walls.filter(o=>o.rooms.length>1).length,0),openings:t.floors.reduce((s,r)=>s+r.openings.length,0),furniture:t.floors.reduce((s,r)=>s+r.furniture.length,0),deviceAnchors:t.floors.reduce((s,r)=>s+r.deviceAnchors.length,0),totalAreaM2:t.totalArea}:null,normalized:t}}var BM={...Ua,camera:{azimuth:27,elevation:49},rooms:Ua.rooms.map(i=>i.id==="main"?{...i,floor:"oak"}:i),openings:Ua.openings.map(i=>i.type==="window"?{...i,sill:.38,head:2.43}:i),furniture:[{type:"bed",pos:[1.22,1.27],width:1.66},{type:"nightstand",pos:[2.45,.41]},{type:"desk",pos:[4.9,.5],width:1.68},{type:"rug",pos:[2.04,3.52],size:[2.8,1.92]},{type:"sofa",pos:[2.04,4.16],rot:180,width:2.35},{type:"coffeeTable",pos:[2.04,3.1],width:.86},{type:"bookshelf",pos:[.28,4.11],rot:90},{type:"kitchen",pos:[4.73,4.38],rot:180,width:2.49,upper:!1},{type:"vanity",pos:[6.95,.41],width:1.14,wallMirror:!1},{type:"shower",pos:[7.91,.7]},{type:"toilet",pos:[6.67,1.92],rot:90},{type:"sideboard",pos:[8.08,3.73],rot:-90,width:1.62}],lights:Ua.lights.filter(i=>!i.seasonal).map(i=>i.id==="main.shelf"?{...i,color:"#ffad70",intensity:.52}:{...i,capabilities:["brightness"]})};function zM(i){let t=hm(i);if(!t.valid)throw Error("Invalid v1 floor plan: "+t.errors.map(o=>o.message).join("; "));let e=t.normalized||or(i),n=e.floors.map(o=>({id:o.id,name:o.name,wallHeight:o.height,elevation:o.elevation,bounds:o.bounds})),s=e.floors.flatMap(o=>o.rooms.map(a=>({id:a.id,name:a.name,level:o.id,x:a.bounds.minX,z:a.bounds.minZ,w:a.bounds.width,d:a.bounds.depth,floor:a.floorMaterial}))),r=e.floors.flatMap(o=>(o.deviceAnchors||[]).filter(a=>a.kind==="light").map(a=>({id:a.id,name:a.name||a.id,room:a.roomId,type:a.subtype||"ceiling",pos:a.position,y:a.elevation,rot:a.rotation??0,level:o.id,outlet:!1,capabilities:a.capabilities?.length?[...a.capabilities]:["brightness"]})));return{name:e.name,levels:n,rooms:s,lights:r,furniture:e.floors.flatMap(o=>o.furniture),bounds:e.bounds,v1:e}}function kd(i,{saved:t=!1,hasStaleBindings:e=!1}={}){let{plan:n=BM,bindings:s={}}=i;if(!n||typeof n!="object"||Array.isArray(n))throw Error("Expected a floor plan object");if(!s||typeof s!="object"||Array.isArray(s))throw Error("Expected a bindings map");let r=am(n),o=r?zM(structuredClone(n)):u0(structuredClone({...n,acs:[],tvs:[],cameras:[],vacuums:[],scenes:[]}));for(let c of o.lights)!c.outlet&&!c.capabilities.includes("brightness")&&(c.capabilities=[...c.capabilities,"brightness"]);let a=new Map(Object.entries(s)),l=new Set(o.lights.map(c=>c.id));for(let[c,h]of a){if(!l.has(c)){if(!t)throw Error("Unknown lamp in bindings: "+c);e=!0,a.delete(c);continue}if(typeof h!="string"||!/^(light|switch)\.[a-z0-9_]+$/.test(h))throw Error("Expected a light or switch entity for "+c)}return{model:o,links:a,hasStaleBindings:e,demo:!a.size&&!e,builtin:!i.plan,isV1:r}}async function um(i,t){let e=await i.callWS({type:"house_control/plans/get",plan_id:t.plan_id,target:t.show_draft===!0?"auto":"published"});if(!e?.plan||e.source!=="published"&&!(t.show_draft===!0&&e.source==="draft"))throw Error("Missing published floor plan");if(!e.bindings)throw Error("Missing floor plan bindings");return{plan:kd({plan:e.plan,bindings:e.bindings},{saved:!0,hasStaleBindings:e.hasStaleBindings===!0}),source:e.source}}function Ah(i){let t=i?.attributes??{},e=t.rgb_color,n=t.color_mode!=="color_temp"&&Array.isArray(e)&&e.length===3&&e.every(s=>Number.isInteger(s)&&s>=0&&s<=255)?"#"+e.map(s=>s.toString(16).padStart(2,"0")).join(""):null;return{available:i?.state==="on"||i?.state==="off",on:i?.state==="on",brightness:Number.isFinite(t.brightness)?Math.max(0,Math.min(1,t.brightness/255)):1,temp:Number.isFinite(t.color_temp_kelvin)?t.color_temp_kelvin:3e3,color:n,dimmable:Array.isArray(t.supported_color_modes)&&t.supported_color_modes.some(s=>["brightness","color_temp","hs","xy","rgb","rgbw","rgbww","white"].includes(s))}}async function dm(i,t,e,n){let s=t.get(e),r=Ah(i?.states?.[s]);if(!s||!r.available||i.connected===!1||i.connection?.connected===!1)return;let o=s.split(".")[0];return n!==void 0?o!=="light"||!r.dimmable||!Number.isInteger(n)||n<1||n>100?void 0:i.callService("light","turn_on",{entity_id:s,brightness_pct:n}):i.callService(o,r.on?"turn_off":"turn_on",{entity_id:s})}function Hd({model:i,demo:t}){let e=new Set,n=Object.create(null);for(let s of i.lights)n[s.id]={...Ah(null),available:t,on:t&&["main.ceiling","main.shelf","main.bed","hall.ceiling"].includes(s.id),color:s.color??null,brightness:t?{"main.ceiling":.85,"main.bed":.48,"main.shelf":.65,"hall.ceiling":.72}[s.id]??.8:.8,dimmable:t};return{state:{lights:n,festive:!1},on(s){return e.add(s),()=>e.delete(s)},update(s,r){Object.assign(n[s],r);for(let o of e)o({type:"light",id:s})}}}function Rh({model:i,links:t,demo:e},n,s){let r=new Set;return i.lights.filter(o=>{if(n&&o.level&&o.level!==n||s&&o.room!==s)return!1;if(e)return!0;let a=t.get(o.id);return!a||r.has(a)?!1:(r.add(a),!0)})}var Fa="#f4ead6",kM="#d3b99a",mi="#b78960",ho="#614231",Yn="#343430",uo="#c59a5c",HM=Ee.degToRad,Un=(...i)=>{let t=new Zt;return i.length&&t.add(...i),t},gm=i=>typeof i=="string"?it(i):i,he=(i,t,e,n,s,r,o,a=.012)=>ot(Lt(t,e,n,gm(i),{r:a}),s,r,o),tn=(i,t,e,n,s,r,o=t)=>ot(ue(t,o,e,gm(i),32),n,s,r),Vd;function VM(i,t,e=.009){if(!Vd){let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d");r.filter="blur(10px)",r.fillStyle="#fff",r.fillRect(20,20,88,88),Vd=new ln(s)}let n=new vt(new vn(i*1.43,t*1.43),new Pe({map:Vd,color:2824462,transparent:!0,opacity:.42,depthWrite:!1}));return n.rotation.x=-Math.PI/2,ot(n,0,e,0)}function GM(i,t,e,n,s,r,o,a=0){let l=he(i,t,e,n,s,r,o,Math.min(e,n)*.46);return l.rotation.set(.17,a,-a*.46),l}function fm({width:i=2.35,color:t=Fa},e=!1){let n=e?.81:.95,s=Un(he(ho,i-.2,.12,n-.23,0,0,0,.04),he(t,i,.26,n,0,.08,0,.12),he(t,i,.58,.28,0,.19,-n/2+.13,.136));for(let a of[-1,1])s.add(he(t,.235,.45,n,a*(i/2-.117),.18,0,.115));let r=e?1:2,o=(i-.39)/r;for(let a=0;a<r;a++){let l=(a-(r-1)/2)*o;s.add(he(t,o-.008,.22,n-.25,l,.245,.116,.104));let c=he(t,o,.43,.245,l,.392,-n/2+.276,.118);c.rotation.x=-.19,s.add(c)}return s}var pm={sofa:fm,armchair:({color:i="#cabaa4"})=>fm({width:.94,color:i},!0),bed({width:i=1.6,color:t="#c4b098"}){let e=Un(he(ho,i,.16,2.05,0,0,0),he(mi,i+.14,.17,2.17,0,.12,0,.05),he(kM,i+.15,.93,.145,0,0,-1.04,.068),he(Fa,i,.25,2,0,.25,.029,.108),he("#f3e5cc",i+.08,.27,1.49,0,.35,.307,.13),he("#fff7ec",i+.07,.132,.28,0,.547,-.299,.065),he(t,i+.12,.085,.55,0,.59,.645,.04));for(let n of[-1,1])e.add(he(t,.065,.32,.55,n*(i/2+.033),.312,.645,.031)),e.add(GM("#fff9ee",i*.44,.22,.435,n*i*.236,.502,-.702,n*.05));return e},nightstand:()=>Un(tn(ho,.18,.46,0,0,0),tn(mi,.231,.04,0,.46,0)),coffeeTable({width:i=.86}){return Un(tn("#987659",i*.255,.302,0,0,0,i*.295),tn("#ede1cd",i/2,.057,0,.302,0))},rug({size:[i,t]=[2,1.4],color:e="#d2c4af"}){return Un(he(e,i,.018,t,0,0,0,.008))},desk({width:i=1.4}){return Un(he(mi,i,.055,.68,0,.705,0),he(mi,.34,.68,.58,-i/2+.22,.022,-.014),he(Yn,.05,.708,.58,i/2-.09,0,0),he(Yn,.38,.02,.24,-.09,.76,.11),he("#abaaa5",.74,.425,.048,-.09,.846,-.15),he(Yn,.709,.385,.01,-.09,.87,-.123),tn(Yn,.025,.125,-.09,.76,-.15),tn(Yn,.11,.018,-.09,.76,-.15),tn(mi,.25,.055,-.05,.412,.65),tn(Yn,.04,.42,-.05,.015,.65),tn(Yn,.212,.04,-.05,.009,.65),he(mi,.47,.37,.079,-.05,.427,.857,.038))},sideboard({width:i=1.5}){let t=Un(he(ho,i-.11,.14,.32,0,0,0),he(mi,i,.641,.391,0,.114,0),he(Fa,i+.02,.04,.417,0,.755,0));for(let e=0;e<4;e++)t.add(he("#bea080",i/4-.012,.584,.04,i*((e+.5)/4-.5),.15,.205));return t},bookshelf({width:i=1}){let t=Un(he(mi,i,1.89,.036,0,0,-.127),he("#c3a581",i,.715,.305,0,.06,0),he(ho,i-.08,.06,.25,0,0,0));for(let e of[-1,1])t.add(he(mi,.035,1.157,.305,e*(i-.035)/2,.775,0));for(let e of[.775,1.326,1.895])t.add(he(mi,i,.038,.305,0,e,0));return t},kitchen({width:i=2.5,upper:t=!1}){let e=Un(he(ho,i-.1,.12,.51,0,0,0),he("#b28a63",i,.74,.61,0,.1,0),he("#f1e9d9",i+.036,.062,.656,0,.84,0),he(Yn,.506,.018,.42,-i*.28,.904,0),he("#d1c9bb",.48,.02,.35,i*.235,.902,0),he("#827e75",.408,.016,.29,i*.235,.92,0),tn(Yn,.018,.25,i*.235,.902,-.208),he(Yn,.038,.038,.21,i*.235,1.142,-.128));for(let n of[-1,1])e.add(tn("#5e5a54",.09,.005,-i*.28+.113*n,.922,0));for(let n=0;n<5;n++)e.add(he("#bda489",i/5-.015,.705,.027,i*((n+.5)/5-.5),.11,.31));return t&&e.add(he(Fa,i,.745,.32,0,1.46,-.117)),e},shower(){let i=it("#c0e2db",{opacity:.22,rough:.1});return Un(he("#d4cec0",.84,.05,1.1,0,0,0),he(i,.015,1.94,1.1,-.408,.05,0),he(i,.82,1.94,.015,0,.05,.54),he(Yn,.022,.022,1.1,-.41,1.98,0),he(Yn,.82,.022,.022,0,1.98,.54),tn(Yn,.014,1.99,-.409,0,.54),tn(uo,.016,1.24,0,.83,-.43),he(uo,.04,.035,.382,0,2.06,-.252),tn(uo,.15,.034,0,2.04,-.06))},vanity({width:i=1.14,wallMirror:t=!0}){let e=tn("#aac1c1",.397,.024,0,1.633,-.242);e.rotation.x=Math.PI/2;let n=tn(uo,.425,.026,0,1.633,-.268);return n.rotation.x=Math.PI/2,Un(he(mi,i,.454,.485,0,.359,0),he(Fa,i+.04,.05,.525,0,.817,0),tn("#fff9f1",.192,.099,0,.868,.042,.134),tn("#d1c8b9",.157,.01,0,.965,.042),tn(uo,.018,.252,0,.86,-.182),...t?[n,e]:[])}};function mm(i){let t=Un(he("#795e4b",i+.54,.033,.044,0,2.492,0));for(let e of[-1,1])for(let n=0;n<6;n++)t.add(tn(n%2?"#eee1c8":"#dbccb5",.045,2.39,(i/2+.18-n*.063)*e,.1,n%2*.034,.054));return t}function WM(i){let t=i.decor.find(a=>a.nx===0&&a.nz===-1).parent,e=i.decor.find(a=>a.nx===0&&a.nz===1).parent,n=tn("#b9cfcc",.41,.018,6.95,1.646,.145),s=tn(uo,.439,.021,6.95,1.646,.119);n.rotation.x=s.rotation.x=Math.PI/2,t.add(n,s);for(let a=0;a<4;a++)e.add(he("#ddc7a7",.607,.724,.324,3.8+a*.622,1.51,4.519));let r=i.decor.find(a=>a.nx===-1&&a.nz===0).parent;t.add(ot(mm(1.6),3.4,0,.178));let o=ot(mm(1.88),.184,0,2.4);o.rotation.y=Math.PI/2,r.add(o);for(let a of[4.76,5.63])t.add(he("#c8aa85",.862,2.68,.044,a,0,.126,.004))}function XM(i,t){let e=Un();for(let n of i){if(!Array.isArray(n.pos))continue;let s=Object.hasOwn(pm,n.type)&&pm[n.type],[r,o]=n.pos,a=s?s(n):t([{...n,pos:[0,0],rot:0,y:0}]),l=n.type==="rug";a.traverse(u=>{u.isMesh&&(u.castShadow=!l&&!u.material.transparent,u.receiveShadow=!0)});let[c,h]=y0(n),d=ot(Un(a),r,n.y??0,o);l||d.add(VM(c,h,.025)),d.rotation.y=HM(n.rot??0),e.add(d)}return e}function xm(i){return{furnish:XM,finish(t){t.group.traverse(e=>{if(e.isMesh)if(Array.isArray(e.material)){let n=e.material.slice();n[2]=it("#fff5df"),e.material=n}else e.material.color.getHexString()==="141927"?e.material=it("#b2a495"):e.material.color.getHexString()==="9cc0ff"&&(e.material=it("#bedadc",{emissive:"#d9e5e5",emissiveIntensity:.83,opacity:.79}))}),i&&WM(t)},lighting({sky:t,moon:e,bloom:n}){t.color.set("#fffaf4"),t.groundColor.set("#d7bca7"),t.intensity=.91,e.color.set("#e1eaff"),e.intensity=1.1,n.strength=.197},fixture(t){if(t.cfg.type!=="pendant"||t.cfg.festive||t.cfg.outlet)return;let e=t.model.children.find(n=>t.glow.includes(n.material));if(e){e.scale.set(1.66,1.12,1.66);for(let n=-4;n<=4;n++){let s=new vt(new Vn(.282*Math.sqrt(1-(n/5)**2),.003,5,36),it("#bb946b"));s.rotation.x=Math.PI/2,t.model.add(ot(s,0,n*.038,0))}}}}}var Gd={pendant:'<path d="M12 2v5m-2 0h4v2h-4z"/><path class="shade" d="M4 16a8 7 0 0 1 16 0Z"/><path d="M10 18a2 2 0 0 0 4 0M5 19l-1 1m15-1 1 1"/>',table:'<path class="shade" d="M8 3h8l3 10H5Z"/><path d="M12 13v7m-4 1h8m0-7v3"/>',desk:'<path d="M4 21h12M9 21l-5-9 8-7 2 2"/><circle cx="4" cy="12" r="1.3" fill="currentColor"/><path class="shade" d="M10 13a6 6 0 0 1 9-7l2 1z"/><path d="m16 14 1 2m2-4 2 1"/>',strip:'<path class="shade" d="M3 9h18v6H3z"/><path d="M6 6V4m6 2V4m6 2V4M6 18v2m6-2v2m6-2v2M7 12h.1m4.9 0h.1m4.9 0h.1"/>',ceiling:'<path d="M3 5h18"/><path class="shade" d="M5 8h14v1a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5Z"/><path d="m6 16-2 2m8-1v3m6-4 2 2"/>',spots:'<path d="M3 4h18M7 4v4m10-4v4"/><path class="shade" d="m3 13 2-6 6 2-2 6zm12 2-2-6 6-2 2 6z"/><path d="m5 17-1 3m15-3 1 3"/>',floor:'<path class="shade" d="M8 3h8l2 8H6z"/><path d="M12 11v10m-4 0h8"/>',bulb:'<path class="shade" d="M9 16c0-3-3-3-3-8a6 6 0 0 1 12 0c0 5-3 5-3 8Z"/><path d="M10 19h4m-3 3h2"/>',reset:'<path d="M4.5 9A8 8 0 1 1 4 14M4 4v5h5"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/>',expand:'<path d="M9 4H4v5m11-5h5v5m-5 11h5v-5m-11 5H4v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"/>',home:'<path d="m3 10 9-7 9 7v10H3Z"/><path d="M10 20v-6h4v6"/>',main:'<path d="M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M5 18v2m14-2v2"/><path d="M6 14v-2a2 2 0 0 0-4 0v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-4 0v2Z"/>',bath:'<path d="M2 12h20M4 12v2a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5v-2M5 12V6a3 3 0 0 1 6 0M7 19l-1 2m11-2 1 2"/>',hall:'<path d="M3 21h18M6 21V3h12v18m-4-9h.3"/>',room:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v8h8"/>'};function Ch(i){return`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${Object.hasOwn(Gd,i)?Gd[i]:Gd.bulb}</svg>`}var vm=`#hc-switchboard{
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
#hc-switchboard .hc-hint:not(:empty):after{content:" \xB7 ";white-space:pre}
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
@container hc (max-height:460px) {
  #hc-switchboard .hc-rooms button{height:40px}
  #hc-switchboard .hc-rooms button svg{display:none}
  #hc-switchboard .hc-zoom button,#hc-switchboard .hc-north{width:34px;height:34px}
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
`;var ym=`#hc-switchboard .hc-control{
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
`;var Oa=i=>`<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${i}"/></svg>`,_m=Oa("m9 5 7 7-7 7"),YM=Array.from({length:81},(i,t)=>`<path transform="rotate(${-140+3.5*t} 125 125)" d="M125 6v${t%8?8:15}" stroke-width="${t%8?1.2:2}" stroke-linecap="round"/>`).join("");function bm(i,t){let e=t.getBoundingClientRect(),n=i.clientX-e.left-e.width/2,s=i.clientY-e.top-e.height/2;return{angle:Math.atan2(n,-s)*180/Math.PI,radius:Math.hypot(n,s)/e.width}}var cr=i=>i?.on?Math.max(1,Math.min(100,Math.round(i.percent)||1)):0,fo=i=>!!i?.available&&!i.busy;function Mm(i,{chinese:t,onSelect:e,onSend:n}){let s=(J,Ut)=>t?J:Ut,r=s("\u5168\u90E8\u706F\u5149","All lights"),o=s("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"),a=s("\u5DF2\u5173","Off"),l=s("\u4E0D\u53EF\u7528","Unavailable"),c=J=>i.querySelector(J);i.setAttribute("aria-label",s("\u706F\u5149\u8C03\u8282","Light controls")),i.innerHTML=`<style>${ym}</style>
    <p class="hc-empty" role="status" hidden>${o}</p>
    <section class="hc-device">
      <div class="hc-choice">
        <button type="button" data-icon="prev" aria-label="${s("\u4E0A\u4E00\u76CF\u706F","Previous light")}">${Oa("m15 5-7 7 7 7")}</button>
        <button type="button" class="hc-name" aria-haspopup="dialog"><span></span></button>
        <button type="button" data-icon="next" aria-label="${s("\u4E0B\u4E00\u76CF\u706F","Next light")}">${_m}</button>
      </div>
      <div class="hc-dimmer">
        <svg class="hc-scale" aria-hidden="true" viewBox="0 0 250 250">${YM}</svg>
        <div class="hc-dial" aria-hidden="true">
          <div class="hc-grip"></div>
          <div class="hc-face">
            <div class="hc-needle"><i></i></div>
            <div class="hc-measure"><span></span><small>%</small></div>
          </div>
        </div>
        <input class="hc-range" type="range" min="1" max="100" step="1" aria-label="${s("\u4EAE\u5EA6","Brightness")}">
        <button type="button" class="hc-mainpower">${Oa("M12 2v9m-5-6a9 9 0 1 0 10 0")}</button>
      </div>
    </section>
    <div class="hc-channels">
      <div class="hc-list-title">
        <button type="button" class="hc-open" aria-haspopup="dialog">${r}${_m}</button>
      </div>
      <div class="hc-list"></div>
    </div>
    <div class="hc-overlay" hidden>
      <section role="dialog" aria-label="${r}" aria-modal="true" class="hc-tray">
        <header><h2>${r}</h2><button type="button" data-icon="close" aria-label="${s("\u6536\u8D77","Close")}">${Oa("M6 6l12 12M6 18 18 6")}</button></header>
        <div class="hc-tray-list"></div>
      </section>
    </div>`;let h=c(".hc-device"),d=c(".hc-channels"),u=c(".hc-empty"),f=c(".hc-range"),m=c(".hc-dimmer"),M=c(".hc-scale").children,p=c(".hc-name"),x=c(".hc-mainpower"),y=c(".hc-measure"),b=c(".hc-open"),_=c("[data-icon=close]"),w=c(".hc-overlay"),S=c("[data-icon=prev]"),g=c("[data-icon=next]"),v=c(".hc-list"),A=c(".hc-tray-list"),R=new Map,L=new Set,D=[],U,N,V,F=!1;function z(J=!0){w.hidden||(w.hidden=!0,p.setAttribute("aria-expanded","false"),b.setAttribute("aria-expanded","false"),J&&V?.focus({preventScroll:!0}),V=null)}function j(J){U&&(qt(),V=J.currentTarget,w.hidden=!1,p.setAttribute("aria-expanded","true"),b.setAttribute("aria-expanded","true"),_.focus({preventScroll:!0}),A.scrollTop=0)}w.onclick=J=>{J.target===w&&z()},w.onkeydown=J=>{if(J.key==="Escape")J.stopPropagation(),z();else if(J.key==="Tab"){let Ut=w.querySelectorAll("button:enabled"),bt=Ut[Ut.length-1];(J.shiftKey&&J.target===_||!J.shiftKey&&J.target===bt)&&(J.preventDefault(),(J.shiftKey?bt:_).focus())}},b.onclick=p.onclick=j,_.onclick=()=>z();function q(J){qt(),z(),e(J)}function k(J){D.length>1&&q(D[(D.indexOf(U)+J+D.length)%D.length].id)}async function X(J,Ut){if(!(F||L.has(J)||!fo(D.find(bt=>bt.id===J)))){N?.id===J&&qt(),L.add(J);try{await n(J,Ut)}finally{L.delete(J)}}}S.onclick=()=>k(-1),g.onclick=()=>k(1),x.onclick=()=>{U&&X(U.id,null)};function gt(J,Ut){let bt=document.createElement("div");bt.className="hc-row",bt.dataset.id=J,bt.innerHTML=`<button type="button" class="hc-channel">
      ${Oa("M8 16c0-3-3-3-3-7a7 7 0 0 1 14 0c0 4-3 4-3 7zm1 3h6m-5 3h4")}
      <span class="hc-label"></span><span class="hc-reading"></span>
    </button><button type="button" class="hc-toggle" role="switch"><i></i></button>`;let[Y,$t]=bt.children;return Y.onclick=()=>q(J),$t.onclick=()=>X(J,null),Ut.append(bt),{row:bt,choose:Y,toggle:$t,label:bt.querySelector(".hc-label"),reading:bt.querySelector(".hc-reading")}}function Pt(J){return J.available?J.on?J.dimmable?cr(J)+"%":s("\u5DF2\u5F00","On"):a:l}function Ot(J){let Ut=U.available&&U.dimmable,bt=Ut?String(J):Pt(U);y.firstElementChild.textContent=bt,y.lastElementChild.hidden=!Ut,y.classList.toggle("hc-text",!Ut),f.value=String(J||1),f.setAttribute("aria-valuetext",Ut&&J?J+"%":Pt(U)),m.style.setProperty("--sweep",-140+2.8*J+"deg"),m.dataset.numeric=Ut;for(let Y=0;Y<M.length;++Y)M[Y].setAttribute("stroke",U.available&&J&&Y<=.8*J?"var(--signal)":Y%8?"var(--stroke)":"var(--secondary-ink)")}function qt(){let J=N;N=null,J?.pointer!=null&&f.hasPointerCapture(J.pointer)&&f.releasePointerCapture(J.pointer),J&&U&&Ot(cr(U))}function ie(){let J=N;N=null,!(!J||J.id!==U?.id||!fo(U)||!U.dimmable)&&(J.value>0&&J.value!==J.start&&X(U.id,J.value),!F&&U&&Ot(cr(U)))}function Q(J){if(J.pointerId!==N?.pointer)return;let Ut;if(N.linear){let bt=J.clientX-N.x-J.clientY+N.y;if(!N.moved&&Math.abs(bt)<3)return;N.moved=!0,Ut=N.start+bt*.62}else{let{angle:bt,radius:Y}=bm(J,f);if(Y<.13)return;bt-N.angle>180&&(bt-=360),bt-N.angle<-180&&(bt+=360),N.angle=Math.max(-145,Math.min(145,bt)),Ut=(N.angle+140)/2.8}N.value=Math.max(1,Math.min(100,Math.round(Ut))),Ot(N.value)}f.onpointerdown=J=>{if(J.button!==0||N||f.disabled||!U)return;J.preventDefault(),f.setPointerCapture(J.pointerId);let{angle:Ut,radius:bt}=bm(J,f);N={id:U.id,pointer:J.pointerId,linear:bt<.32,angle:Ut,x:J.clientX,y:J.clientY,value:cr(U),start:cr(U)},N.linear||Q(J)},f.onpointermove=Q,f.onpointerup=J=>{N?.pointer===J.pointerId&&ie()},f.onpointercancel=f.onlostpointercapture=J=>{N?.pointer===J.pointerId&&qt()},f.oninput=()=>{N?.pointer!=null||f.disabled||!U||(N={id:U.id,start:cr(U),value:f.valueAsNumber},Ot(N.value))},f.onchange=()=>{N?.pointer==null&&ie()},f.onblur=()=>{N?.pointer==null&&qt()};function ht(J,Ut){if(F)return;let bt=U?.id;D=J,U=D.find($t=>$t.id===Ut)||D[0],(!fo(U)||!U.dimmable||N?.id!==U.id)&&qt(),u.hidden=!!U,h.hidden=d.hidden=!U,U||z(!1);let Y=new Set(D.map($t=>$t.id));for(let[$t,lt]of R)if(!Y.has($t)){for(let{row:ut}of lt)ut.remove();R.delete($t)}if(U){if(D.forEach(($t,lt)=>{let{id:ut,name:xt}=$t;R.has(ut)||R.set(ut,[gt(ut,v),gt(ut,A)]);for(let{row:Tt,choose:Nt,toggle:Yt,label:kt,reading:Jt}of R.get(ut)){let Qt=Tt.parentNode;Qt.children[lt]!==Tt&&Qt.insertBefore(Tt,Qt.children[lt]),Tt.dataset.current=$t===U,kt.textContent=xt,Nt.title=xt,Nt.setAttribute("aria-pressed",String($t===U)),Jt.textContent=Pt($t),Yt.setAttribute("aria-label",xt),Yt.setAttribute("aria-checked",String(!!$t.on)),Yt.disabled=!fo($t)}}),U.id!==bt&&v.clientHeight){let $t=v.getBoundingClientRect(),lt=R.get(U.id)[0].row.getBoundingClientRect();lt.top<$t.top?v.scrollTop+=lt.top-$t.top:lt.bottom>$t.bottom&&(v.scrollTop+=lt.bottom-$t.bottom)}p.firstElementChild.textContent=p.title=U.name,p.setAttribute("aria-label",U.name+" \xB7 "+r),S.disabled=g.disabled=D.length<2,x.disabled=!fo(U),x.setAttribute("aria-pressed",String(!!U.on)),x.setAttribute("aria-label",s("\u5F00\u5173 ","Power ")+U.name),f.disabled=!fo(U)||!U.dimmable,f.setAttribute("aria-label",U.name+s("\u4EAE\u5EA6"," brightness")),N||Ot(cr(U))}}return ht([],null),{update:ht,cancel:qt,showList:J=>j({currentTarget:J}),destroy(){F=!0,qt(),z(!1),i.replaceChildren(),R.clear(),D=[],U=null}}}var ZM={cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',map:'<path d="M10 3H3v18h12m3 0h3V3h-7M3 11h4m3 0h4m0 4V3m0 18v-3"/>',moon:'<path d="M20.8 14.7A9 9 0 0 1 9.35 3.2 9 9 0 1 0 20.8 14.7Z"/>',day:'<circle cx="12" cy="12" r="4.4"/><path d="M12 1.7V4m0 16v2.3M1.7 12H4m16 0h2.3M4.7 4.7l1.6 1.6m11.4 11.4 1.6 1.6M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',relax:'<path d="M5 11V8q0-4 4-4h6q4 0 4 4v3M4 19v2m16-2v2M2 12a2 2 0 0 1 4 0v2h12v-2a2 2 0 1 1 4 0v4q0 3-3 3H5q-3 0-3-3z"/>',meal:'<path d="M4 3v6q0 2 3 2t3-2V3M7 3v18M19 21V3c-2 0-4 4-4 9h4"/>',bed:'<path d="M7 4h10l2.7 10.5H4.3ZM12 14.5V21m-4.5 0h9m0-6.5V18"/>',work:'<path d="m9 3 6 0 3 7H6ZM12 10v11m-4 0h8"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',more:'<g stroke-width="3.4"><path d="M5 12h.01m7 0h.01m7 0h.01"/></g>',home:'<path d="m3 11 9-8 9 8v10h-6v-7H9v7H3z"/>',room:'<path d="M4 21V3h16v18M2 21h20M15 12h1"/>',expand:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',edit:'<path d="m4 16 13-13 4 4-13 13-5 1zM14 6l4 4"/>'};function gi(i){return`<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${ZM[i]}</svg>`}function JM(i){if(!i)return"home";let t=[i.type,i.name].join(" ");return/living|lounge|起居|客厅/i.test(t)?"relax":/dining|kitchen|餐|厨/i.test(t)?"meal":/bed|卧/i.test(t)?"bed":/study|office|书房|工作/i.test(t)?"work":"room"}function KM(){return`<svg viewBox="0 0 48 48" aria-hidden="true">
    <g stroke="currentColor" opacity=".56" stroke-width=".9">${Array.from({length:40},(t,e)=>`<path d="M24 2v${e%10?2:4}" transform="rotate(${9*e} 24 24)"/>`).join("")}</g>
    <g class="hc-rose"><path d="M24 10L19.5 24H28.5Z" fill="var(--signal)"/>
    <path d="M24 38L19.5 24H28.5Z" fill="currentColor" opacity=".72"/></g></svg>`}function wm(i,t){let e=(k,X)=>t.chinese?k:X,n=document.createElement("div");n.id="hc-switchboard",n.lang=e("zh-CN","en"),n.innerHTML=`<style></style>
    <div class="hc-product">
      <section class="hc-home">
        <header class="hc-head">
          <button type="button" class="hc-menu">${gi("menu")}</button>
          <div class="hc-title"><h2></h2>
            <select class="hc-plan" hidden></select>
            <div class="hc-sub"><span class="hc-hint"></span><span class="hc-status" role="status"></span></div>
          </div>
          <div class="hc-tools">
            <button type="button" data-view="isometric">${gi("cube")}</button>
            <button type="button" data-view="top">${gi("map")}</button>
            <span></span>
            <button type="button" class="hc-theme"></button>
            <button type="button" class="hc-expand"></button>
            <button type="button" class="hc-more" aria-expanded="false">${gi("more")}</button>
          </div>
          <div class="hc-options" hidden>
            <button type="button" class="hc-edit">${gi("edit")}${e("\u7F16\u8F91\u6237\u578B","Edit floor plan")}</button>
            <button type="button" class="hc-white">${gi("cube")}${e("\u7EAF\u767D\u5916\u89C2","White theme")}</button>
            <button type="button" class="hc-show-lights">${e("\u5168\u90E8\u706F\u5149","All lights")}</button>
            <button type="button" class="hc-rail"></button>
          </div>
        </header>
        <section class="hc-field">
          <div class="hc-render"><div class="hc-points"></div></div>
          <div class="hc-corners">
            <button type="button" class="hc-north">${KM()}</button>
            <div class="hc-zoom">
              <button type="button" class="hc-out">${gi("minus")}</button>
              <button type="button" class="hc-in">${gi("plus")}</button>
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
    </div>`;let s=k=>n.querySelector(k),r=s(".hc-render"),o=t.canvas||document.createElement("canvas");r.prepend(o),s("style").textContent=vm,i.append(n);let a=s(".hc-product"),l=s(".hc-rooms"),c=s(".hc-points"),h=s(".hc-rose"),d=s(".hc-options"),u=s(".hc-more"),f=s(".hc-plan"),m=s(".hc-floor"),M=s(".hc-expand"),p=new Map,x=(k,X)=>{k.setAttribute("aria-label",X),k.title=X};x(s(".hc-control"),e("\u706F\u5149\u8C03\u8282","Light controls")),x(s(".hc-nav"),e("\u9009\u62E9\u623F\u95F4","Select a room")),x(o,e("\u4E09\u7EF4\u6237\u578B\uFF0C\u53EF\u62D6\u52A8\u65CB\u8F6C\u6216\u53CC\u6307\u7F29\u653E","3D floor plan. Drag to rotate or pinch to zoom")),x(u,e("\u66F4\u591A\u5DE5\u5177","More tools")),x(f,e("\u5207\u6362\u6237\u578B","Switch floor plan")),x(m,e("\u697C\u5C42","Floor")),x(s(".hc-menu"),e("\u83DC\u5355","Menu")),x(s(".hc-north"),e("\u91CD\u7F6E\u89C6\u89D2","Reset view")),x(s(".hc-in"),e("\u653E\u5927","Zoom in")),x(s(".hc-out"),e("\u7F29\u5C0F","Zoom out")),x(s('[data-view="isometric"]'),e("\u7ACB\u4F53\u89C6\u56FE","3D view")),x(s('[data-view="top"]'),e("\u5E73\u9762\u89C6\u56FE","Top view"));let y={lights:[]},b=null,_=[],w=0,S=!1,g,v,A=!1,R=Mm(s(".hc-control"),{chinese:t.chinese,onSelect:U,onSend:(k,X)=>t.onSend(k,X??void 0)});function L(k){S=!!k,a.classList.toggle("hc-expanded",S),M.setAttribute("aria-pressed",String(S)),M.innerHTML=gi(S?"collapse":"expand"),x(M,S?e("\u663E\u793A\u706F\u5149\u63A7\u5236","Show lights"):e("\u653E\u5927\u6237\u578B","Expand model"))}let D=k=>{d.hidden=!k,u.setAttribute("aria-expanded",String(k))};u.onclick=()=>D(d.hidden),n.addEventListener("pointerdown",k=>{!u.contains(k.target)&&!d.contains(k.target)&&D(!1)}),n.addEventListener("focusout",k=>{n.contains(k.relatedTarget)||D(!1)}),d.onclick=()=>D(!1),n.addEventListener("keydown",k=>{k.key!=="Escape"||k.defaultPrevented||(d.hidden?S&&t.onExpand?.(!1):(D(!1),u.focus()))}),s(".hc-menu").hidden=!t.onMenu,s(".hc-menu").onclick=()=>t.onMenu?.(),s(".hc-edit").onclick=()=>t.onEdit?.(),s(".hc-show-lights").onclick=()=>{u.focus(),R.showList(u)},s(".hc-white").onclick=()=>t.onTheme(y.theme==="architectural"?"natural":"architectural"),s(".hc-rail").onclick=()=>t.onRail?.(),s(".hc-north").onclick=()=>t.onReset(),s(".hc-in").onclick=()=>t.onZoom(1.2),s(".hc-out").onclick=()=>t.onZoom(1/1.2),s(".hc-theme").onclick=()=>t.onTheme(y.theme==="night"?"natural":"night");for(let k of n.querySelectorAll("[data-view]"))k.onclick=()=>t.onView(k.dataset.view);M.hidden=!t.onExpand,M.onclick=()=>t.onExpand(!S),m.onchange=()=>t.onFloor(m.value),f.onchange=()=>{let k=f.value;f.value=y.planId,t.onPlan?.(k)};function U(k){A||!y.lights.some(X=>X.id===k)||(b=k,N())}function N(){let k=y.lights;k.some(X=>X.id===b)||(b=(k.find(X=>X.available&&X.on)||k.find(X=>X.available)||k[0])?.id??null),R.update(k,b);for(let[X,gt]of p)k.some(Pt=>Pt.id===X)||(gt.remove(),p.delete(X));for(let X of k){let gt=p.get(X.id);gt||(gt=document.createElement("button"),gt.className="hc-pin",gt.type="button",gt.hidden=!0,gt.append(document.createElement("i")),gt.onclick=()=>U(X.id),c.append(gt),p.set(X.id,gt)),x(gt,X.name),gt.dataset.lit=String(X.on&&X.available),gt.setAttribute("aria-pressed",String(X.id===b))}V(_,w)}function V(k,X){if(A||(_=k,w=X,h.setAttribute("transform",`rotate(${-X} 24 24)`),!p.size||!r.clientWidth))return;let gt=r.clientWidth,Pt=r.clientHeight,Ot=r.getBoundingClientRect(),qt=l.parentElement.getBoundingClientRect(),ie=Math.max(22,qt.left-Ot.left),Q=Math.min(gt-22,qt.right-Ot.left),ht=new Map(k.map(bt=>[bt.id,bt])),J=[],Ut=[b,...p.keys()];for(let bt of new Set(Ut)){let Y=p.get(bt);if(!Y)continue;let $t=ht.get(bt),lt=$t?.x*gt,ut=$t?.y*Pt;Y.hidden=!(lt>=ie&&lt<=Q&&ut>=22&&ut<=Pt-22)||J.some(xt=>Math.abs(xt.x-lt)<43&&Math.abs(xt.y-ut)<43),Y.hidden||(J.push({x:lt,y:ut}),Y.style.left=lt+"px",Y.style.top=ut+"px")}}function F(){let k=l.querySelector("[aria-pressed=true]");if(!k||!l.clientWidth)return;let X=k.getBoundingClientRect(),gt=l.getBoundingClientRect();k===l.firstElementChild?l.scrollLeft=0:X.left<gt.left?l.scrollLeft+=X.left-gt.left:X.right>gt.right&&(l.scrollLeft+=X.right-gt.right)}let z=new ResizeObserver(()=>{cancelAnimationFrame(v),v=requestAnimationFrame(F)});z.observe(l);function j(k,X,gt){let Pt=JSON.stringify(X.map(Ot=>[Ot.id,Ot.name]));k.dataset.items!==Pt&&(k.replaceChildren(...X.map(Ot=>new Option(Ot.name||Ot.id,Ot.id))),k.dataset.items=Pt),k.value=gt,k.hidden=X.length<2}function q(k){if(A)return;(y.planId!==k.planId||y.floorId!==k.floorId)&&(b=null,R.update([],null)),y=k,a.classList.toggle("hc-empty-plan",!y.lights.length),M.hidden=!t.onExpand||!y.lights.length,s(".hc-show-lights").hidden=!y.lights.length;let X=y.theme==="night";n.dataset.theme=y.theme,n.classList.toggle("dark",X),s(".hc-title h2").textContent=y.title,s(".hc-title h2").title=y.title,s(".hc-status").textContent=y.status||"",s(".hc-hint").textContent=y.hint||"",s(".hc-edit").hidden=!y.canEdit,s(".hc-rail").hidden=!t.onRail,s(".hc-rail").textContent=y.safeCanvas?e("\u5207\u6362\u5230\u5168\u5BBD\u753B\u5E03","Use full width"):e("\u5207\u6362\u5230\u5B89\u5168\u533A\u753B\u5E03","Use inset canvas"),s(".hc-white").setAttribute("aria-pressed",String(y.theme==="architectural")),s(".hc-theme").innerHTML=gi(X?"day":"moon"),x(s(".hc-theme"),X?e("\u6D45\u8272\u5916\u89C2","Light theme"):e("\u6DF1\u8272\u5916\u89C2","Dark theme"));for(let Ot of n.querySelectorAll("[data-view]"))Ot.setAttribute("aria-pressed",String(y.view===Ot.dataset.view));L(y.expanded),j(f,y.plans||[],y.planId),j(m,y.floors,y.floorId);let gt=[null,...y.rooms],Pt=JSON.stringify(gt.map(Ot=>[Ot?.id,Ot?.name,Ot?.type]));Pt!==g&&(g=Pt,l.replaceChildren(...gt.map(Ot=>{let qt=document.createElement("button");qt.type="button",qt.innerHTML=gi(JM(Ot));let ie=Ot?Ot.name||Ot.id:e("\u5168\u90E8","All"),Q=document.createElement("span");return Q.textContent=ie,qt.title=ie,qt.append(Q),qt.onclick=()=>t.onRoom(Ot?.id??null),qt})));for(let[Ot,qt]of Array.from(l.children).entries())qt.setAttribute("aria-pressed",String((gt[Ot]?.id??null)===(y.roomId??null)));F(),N()}return{canvas:o,update:q,project:V,selectLight:U,setExpanded:L,cancelAdjustment:R.cancel,setUnavailable(k){s(".hc-fallback").hidden=!k,s(".hc-corners").hidden=r.hidden=!!k},destroy(){A=!0,cancelAnimationFrame(v),z.disconnect(),R.destroy(),n.remove()}}}var jM=`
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
`,Wd=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._config={},this._hass=null,this._plans=null,this._loadingPlans=!1,this._planError=null}setConfig(t){this._config={...t||{}},this._render()}set hass(t){let e=this._hass?.language,n=this._hass?.connection!==t?.connection||!this._online;this._hass=t,this._online=!!t?.callWS&&t.connected!==!1&&t.connection?.connected!==!1,this._online?n&&this._fetchPlans():(this._request=null,this._loadingPlans=!1,this._planError=!0,this.shadowRoot.childElementCount&&this._renderPlans()),(!this.shadowRoot.childElementCount||e!==t?.language)&&this._render()}_zh(){return/^zh/i.test(this._config?.language||this._hass?.language||navigator.language)}_tr(t,e){return this._zh()?t:e}async _fetchPlans(){if(!this._online)return;let t=this._request={};this._loadingPlans=!0,this._planError=null,this.shadowRoot.childElementCount&&this._renderPlans();try{let e=await this._hass.callWS({type:"house_control/plans/list"});t===this._request&&(this._plans=Array.isArray(e?.plans)?e.plans:[])}catch{t===this._request&&(this._planError=!0)}finally{t===this._request&&(this._loadingPlans=!1,this._renderPlans())}}_emit(t){let e={...this._config,...t};for(let n of["plan_id","title","theme","language"])e[n]||delete e[n];e.view_mode==="isometric"&&delete e.view_mode,e.low_quality||delete e.low_quality,e.show_draft||delete e.show_draft,this._config=e,("plan_id"in t||"show_draft"in t)&&this._renderPlans(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}_render(){let t=this._config||{},e=this.shadowRoot;e.innerHTML=`<style>${jM}</style>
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
      </div>`,this._renderPlans();let n=e.querySelector("#hc-plan"),s=e.querySelector("#hc-title"),r=e.querySelector("#hc-theme"),o=e.querySelector("#hc-view"),a=e.querySelector("#hc-lang"),l=e.querySelector("#hc-lowq"),c=e.querySelector("#hc-draft");s.value=t.title||"",r.value=t.theme||"",o.value=t.view_mode||"isometric",a.value=t.language||"",l.checked=!!t.low_quality,c.checked=t.show_draft===!0,n.onchange=()=>this._emit({plan_id:n.value}),s.onchange=()=>this._emit({title:s.value.trim()}),r.onchange=()=>this._emit({theme:r.value}),o.onchange=()=>this._emit({view_mode:o.value}),a.onchange=()=>this._emit({language:a.value}),l.onchange=()=>this._emit({low_quality:l.checked}),c.onchange=()=>this._emit({show_draft:c.checked}),e.querySelector("#hc-refresh").onclick=()=>this._fetchPlans()}_renderPlans(){let t=this.shadowRoot,e=this._plans||[],n=this._config.plan_id||"",s=e.find(l=>l.id===n);t.querySelector("#hc-refresh").disabled=this._loadingPlans||!this._online;let r=t.querySelector("#hc-plan");r.replaceChildren();let o=this._config.plan?this._tr("YAML \u5185\u8054\u6237\u578B","Inline YAML plan"):this._tr("\u5185\u7F6E\u6F14\u793A\u516C\u5BD3\uFF08\u96F6\u914D\u7F6E\uFF09","Built-in Studio Demo");r.add(new Option(o,""));for(let l of e){let c=l.hasPublished?l.hasDraft?this._tr("\uFF08\u5DF2\u53D1\u5E03 + \u8349\u7A3F\uFF09"," (published + draft)"):this._tr("\uFF08\u5DF2\u53D1\u5E03\uFF09"," (published)"):this._tr("\uFF08\u4EC5\u8349\u7A3F\uFF09"," (draft only)");r.add(new Option(`${l.name||l.id} \u2014 ${l.id}${c}`,l.id))}if(n&&!s){let l=this._loadingPlans||this._planError||!this._plans?"":this._tr("\uFF08\u672A\u627E\u5230\uFF09"," (not found)");r.add(new Option(n+l,n))}r.value=n;let a=t.querySelector("#hc-plan-hint");this._loadingPlans||!this._plans&&!this._planError?a.textContent=this._tr("\u6B63\u5728\u52A0\u8F7D\u5DF2\u4FDD\u5B58\u7684\u6237\u578B\u2026","Loading saved plans\u2026"):this._planError?a.textContent=this._tr("\u65E0\u6CD5\u5237\u65B0\u6237\u578B\u5217\u8868\uFF0C\u8BF7\u68C0\u67E5\u8FDE\u63A5\u548C House Control \u96C6\u6210\u540E\u91CD\u8BD5\u3002","Could not refresh plans. Check the connection and House Control integration, then retry."):s?.hasDraft&&!s.hasPublished&&this._config.show_draft!==!0?a.textContent=this._tr("\u8BE5\u6237\u578B\u4EC5\u6709\u8349\u7A3F\u3002\u8BF7\u5148\u53D1\u5E03\uFF0C\u6216\u52FE\u9009\u4E0B\u65B9\u7684\u8349\u7A3F\u9884\u89C8\u3002","This plan has only a draft. Publish it or enable draft preview below."):e.length?a.textContent=this._tr(`\u5DF2\u627E\u5230 ${e.length} \u4E2A\u4FDD\u5B58\u7684\u6237\u578B\uFF0C\u53D1\u5E03\u6216\u7ED1\u5B9A\u66F4\u65B0\u540E\u5361\u7247\u4F1A\u81EA\u52A8\u5B9E\u65F6\u5237\u65B0\u3002`,`${e.length} saved plan(s) found. Cards auto-refresh live on publish or binding updates.`):a.textContent=this._tr("\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u6237\u578B\u3002\u6253\u5F00\u5DE6\u4FA7\u300CHouse Control\u300D\u5DE5\u4F5C\u53F0\uFF0C\u901A\u8FC7 AI \u6216\u5BFC\u5165\u521B\u5EFA\u60A8\u7684\u7B2C\u4E00\u4E2A\u6237\u578B\u3002",'No saved plans yet. Open the sidebar "House Control" Studio to create one via AI or import.')}};customElements.get("ha-house-control-editor")||customElements.define("ha-house-control-editor",Wd);var Ih=`:host {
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
`;var Sm={"main.ceiling":["\u4E3B\u706F","Pendant"],"main.bed":["\u5E8A\u5934\u706F","Bedside"],"main.desk":["\u4E66\u684C\u706F","Desk"],"main.shelf":["\u4E66\u67B6\u706F\u5E26","Shelf"],"bath.ceiling":["\u6D74\u5BA4\u706F","Bathroom"],"hall.ceiling":["\u7384\u5173\u706F","Hall"]},Xd=class extends HTMLElement{static getStubConfig(){return{bindings:{}}}static getConfigElement(){return document.createElement("ha-house-control-editor")}constructor(){super(),this.attachShadow({mode:"open"})}getCardSize(){return 12}setConfig(t){let e=t.plan_id?null:kd(t);this._disconnectPlan(),this.stop(),this.rawConfig=t,this.plan=e,this.titleText=t.title,this.configLanguage=t.language,this.themeName=t.theme||e?.model.v1?.theme||"night",this.lowQuality=!!t.low_quality,this.viewMode=t.view_mode||"isometric",this.showDraft=t.show_draft===!0,this.planId=t.plan_id||null,this.loadedPlanSource=null,this.store=e&&Hd(e),this.planError=null,this.isConnected&&this._mount()}set hass(t){let e=this.home?.connection!==t?.connection;this.home=t,this.isConnected&&(this.planId&&((e||!this._online())&&this._disconnectPlan(),this._connectPlan()),this.tiles&&(this.chinese!==this.useChinese()?(this.stop(),this.start()):this.sync()))}_online(){return!!this.home&&this.home.connected!==!1&&this.home.connection?.connected!==!1}_mount(){this.plan&&this.start(),this.planId&&this._connectPlan()}_connectPlan(){this._online()&&this.home?.callWS&&(this._planSubToken||this._subscribePlanEvents(),this._planRequest||this._loadPlanFromHA()),this.plan||this._renderPlanStatus()}_disconnectPlan(){this._planRequest=null,this._refreshing=!1,this._unsubscribePlanEvents()}_renderPlanStatus(){let t=[this._online(),this.planError,this.useChinese()].join("/");if(this._statusKey===t)return;this._statusKey=t;let e=(o,a)=>this.useChinese()?o:a,n=this.shadowRoot;n.innerHTML=`<style></style><ha-card><div class="plan-status">
      <span role="status"></span><button type="button" hidden></button>
    </div></ha-card>`,n.querySelector("style").textContent=Ih;let s=n.querySelector("button");s.textContent=e("\u91CD\u8BD5","Retry"),s.hidden=!this.planError||!this._online(),s.onclick=()=>this._loadPlanFromHA();let r=this._online()?this.planError?this.planError==="not_found"&&!this.showDraft?e("\u672A\u627E\u5230\u5DF2\u53D1\u5E03\u6237\u578B\u3002\u8BF7\u6838\u5BF9\u6237\u578B ID\u3001\u53D1\u5E03\u8349\u7A3F\uFF0C\u6216\u5728\u5361\u7247\u914D\u7F6E\u4E2D\u5F00\u542F\u8349\u7A3F\u9884\u89C8\u3002","No published plan found. Check the plan ID, publish the draft, or enable draft preview in the card settings."):e("\u6237\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u96C6\u6210\u548C\u6237\u578B\u914D\u7F6E\u3002","Could not load the floor plan. Check the integration and card settings."):e("\u6B63\u5728\u52A0\u8F7D\u6237\u578B\u2026","Loading floor plan\u2026"):e("\u7B49\u5F85\u8FDE\u63A5 Home Assistant\u2026","Waiting for Home Assistant\u2026");n.querySelector("span").textContent=r}async _loadPlanFromHA(){if(!this.isConnected||!this.planId||!this.home?.callWS||!this._online())return;let t=this._planRequest={};this.plan?(this._refreshing=!0,this._refreshControls()):(this.planError=null,this._renderPlanStatus());try{let{plan:e,source:n}=await um(this.home,this.rawConfig);if(this._planRequest!==t)return;this.stop(),this._refreshing=!1,e.isV1&&(e.demo=!1),this.plan=e,this.planError=null,this.loadedPlanSource=n,this.themeName=this.rawConfig.theme||e.model.v1?.theme||"natural",this.store=Hd(e),this.start()}catch(e){if(this._planRequest!==t)return;this._refreshing=!1,this.planError=e?.code||"error",!this.plan||this.planError==="not_found"?(this.stop(),this.plan=null,this._renderPlanStatus()):this._showRefreshError()}}_showRefreshError(){this.notice(this.tr("\u6237\u578B\u66F4\u65B0\u5931\u8D25\uFF0C\u663E\u793A\u4E0A\u6B21\u52A0\u8F7D\u7684\u7248\u672C\u3002","Refresh failed. Showing the previous version."));let t=document.createElement("button");t.type="button",t.textContent=this.tr("\u91CD\u8BD5","Retry"),t.onclick=()=>this._loadPlanFromHA(),this.message.append(t),this._refreshControls()}_subscribePlanEvents(){if(!this.planId||!this.home?.connection?.subscribeEvents)return;let t={};this._planSubToken=t,this.home.connection.subscribeEvents(e=>{if(this._planSubToken!==t)return;let n=e?.data||{};if(n.plan_id&&n.plan_id!==this.planId)return;let s=n.action||"updated";(this.showDraft||this.loadedPlanSource==="draft"||["published","bindings_saved","updated"].includes(s))&&this._loadPlanFromHA()},"house_control_plan_updated").then(e=>{if(this._planSubToken===t)this._planEventUnsub=e;else return e?.()}).catch(()=>{this._planSubToken===t&&(this._subRetry=setTimeout(()=>{this._planSubToken!==t||!this.isConnected||!this._online()||(this._subscribePlanEvents(),this._loadPlanFromHA())},3e4))})}_unsubscribePlanEvents(){clearTimeout(this._subRetry),this._planSubToken=null;try{this._planEventUnsub?.()?.catch?.(()=>{})}catch{}this._planEventUnsub=null}connectedCallback(){this.rawConfig&&this._mount()}disconnectedCallback(){this._disconnectPlan(),this.stop()}stop(){this._statusKey=null,this.roomObserver?.disconnect(),this.observer?.disconnect(),this.visibility?.disconnect(),this.world?.dispose(),this.v1Unsub?.(),this.board?.destroy(),this.board=this.world=this.v1Unsub=this.tiles=null,this.online=void 0,this.shadowRoot.replaceChildren()}useChinese(){return/^zh/i.test(this.configLanguage||this.home?.language||navigator.language)}start(){let{model:t,links:e,builtin:n,demo:s,isV1:r}=this.plan,o=this.shadowRoot;this.chinese=this.useChinese();let a=this.tr=(p,x)=>this.chinese?p:x;if(r)return this._startBoard();o.innerHTML=`<style></style><ha-card>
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
    </ha-card>`;let l=p=>o.querySelector(p);l("style").textContent=Ih,l("h2").textContent=this.titleText||(n?a("\u6211\u7684\u516C\u5BD3","Studio"):t.name),this.hint=l(".status"),this.message=l(".message"),this.plan.hasStaleBindings&&this.notice(a("\u5F53\u524D\u7248\u672C\u7F3A\u5C11\u5DF2\u7ED1\u5B9A\u7684\u706F\u4F4D\uFF0C\u8BF7\u5728\u5DE5\u4F5C\u53F0\u68C0\u67E5\u7ED1\u5B9A\u3002","Some light anchors are missing from this version. Check bindings in Studio."));let c=this.editBtn=l(".edit"),h=l(".reset"),d=l(".expand"),u=(p,x,y)=>{p.innerHTML=Ch(x),p.setAttribute("aria-label",y),p.title=y};u(c,"edit",a("\u7F16\u8F91\u6B64\u6237\u578B","Edit floor plan")),c.onclick=()=>this._openEditor(),this._syncEditButton(),u(h,"reset",a("\u91CD\u7F6E\u89C6\u89D2","Reset view")),h.onclick=()=>{this.selectRoom(null),this.world?.resetView()};let f=p=>{l(".layout").classList.toggle("expanded",p),d.setAttribute("aria-pressed",String(p)),p?u(d,"collapse",a("\u663E\u793A\u706F\u5149\u63A7\u5236","Show controls")):u(d,"expand",a("\u653E\u5927\u6237\u578B","Expand model"))};f(!1),d.onclick=()=>f(d.getAttribute("aria-pressed")!=="true"),l(".layout").onkeydown=p=>{p.key==="Escape"&&f(!1)};let m=l("select");m.hidden=t.levels.length<2,m.setAttribute("aria-label",a("\u697C\u5C42","Floor"));for(let p of t.levels)m.add(new Option(p.name||p.id,p.id));m.onchange=()=>{this.selectRoom(null),this.world?.setLevel(m.value),this.updateRooms(m.value)},this.tiles=new Map,this.roomButtons=new Map,this.level=t.levels[0].id,this.showHover=p=>{this.tiles.get(this.hovered)?.tile.classList.remove("hovered"),this.hovered=p,this.tiles.get(p)?.tile.classList.add("hovered")};for(let p of t.lights){if(!s&&!e.has(p.id))continue;let x=n&&Sm[p.id]?a(...Sm[p.id]):p.name,y=document.createElement("div");y.className="tile";let b=n&&p.id==="main.desk"?"desk":p.type;y.innerHTML=`<button type="button">
        <span class="top"><span class="icon">${Ch(b)}</span><span class="switch" aria-hidden="true"></span></span>
        <span class="label"><b></b><small></small></span>
      </button><input type="range" min="1" max="100" hidden>`;let _=y.querySelector("button"),w=y.querySelector("input");y.querySelector("b").textContent=x,_.title=x,w.setAttribute("aria-label",x+a("\u4EAE\u5EA6"," brightness"));let S=y.querySelector("small");w.oninput=()=>{S.textContent=w.value+"%",w.style.setProperty("--value",w.value+"%")},w.onchange=()=>this.send(p.id,w.valueAsNumber),_.onclick=()=>this.send(p.id),y.onpointerenter=g=>{g.pointerType!=="touch"&&this.highlight(p.id,1)},y.onpointerleave=()=>this.highlight(p.id,0),this.tiles.set(p.id,{tile:y,button:_,input:w,info:S,name:x,lamp:p}),l(".controls").append(y)}this.updateRooms(this.level),this.roomObserver=new ResizeObserver(()=>this._revealRoom()),this.roomObserver.observe(l(".rooms")),this.sync(),this.planError&&this._showRefreshError();let M=l("canvas");M.setAttribute("aria-label",a("\u4E09\u7EF4\u6237\u578B","3D floor plan"));try{this.world=H0(M,t,this.store,{background:"#000000",style:xm(n),onPick:p=>{p?.kind==="light"?this.send(p.id):this.selectRoom(p?.id??null)},onHover:p=>{this.showHover(p?.id),M.title=this.tiles.get(p?.id)?.name??""},onLevel:p=>{m.value=p}}),this.world.setInsets(3,8),this.observer=new ResizeObserver(()=>this.world?.resize()),this.observer.observe(M),this.visibility=new IntersectionObserver(([p])=>this.world?.setRunning(p.isIntersecting)),this.visibility.observe(M),matchMedia("(prefers-reduced-motion: reduce)").matches||this.world.intro()}catch(p){console.warn("House Control: renderer unavailable",p),l(".stage").hidden=h.hidden=d.hidden=!0,l(".layout").classList.add("flat"),this.notice(a("\u65E0\u6CD5\u663E\u793A\u4E09\u7EF4\u6237\u578B\uFF0C\u8BF7\u68C0\u67E5 WebGL 2 \u652F\u6301\u3002","3D view unavailable. Check WebGL 2 support."))}}_openEditor(){if(!this.planId||!this.home?.user?.is_admin)return;let t=`/house-control?plan_id=${encodeURIComponent(this.planId)}&mode=edit`;window.history.pushState(null,"",t),window.dispatchEvent(new Event("location-changed"))}_startBoard(){let{model:t,demo:e,links:n,hasStaleBindings:s}=this.plan,r=this.shadowRoot;r.innerHTML=`<style></style><ha-card class="board-card">
      <div class="layout"></div><div class="message" role="status" hidden></div>
    </ha-card>`,r.querySelector("style").textContent=Ih,this.message=r.querySelector(".message");let o=r.querySelector(".layout");this.level=t.levels[0].id,this.selectedRoom=null,this.expanded=!1,this.tiles=new Map(t.lights.filter(l=>e||n.has(l.id)).map(l=>[l.id,{lamp:l,busy:!1}]));let a=l=>{this.expanded=l,o.classList.toggle("expanded",l),this.board.setExpanded(l)};this.board=wm(o,{chinese:this.chinese,onSend:(l,c)=>this.send(l,c),onRoom:l=>this.selectRoom(l),onExpand:a,onEdit:()=>this._openEditor(),onReset:()=>{this.selectRoom(null),this.world?.resetView()},onZoom:l=>this.world?.zoomBy(l),onTheme:l=>{this.themeName=l,this.world?.setTheme(l),this._updateBoard()},onView:l=>{this.viewMode=l,this.world?.setViewMode(l),this._updateBoard()},onFloor:l=>{t.levels.some(c=>c.id===l)&&(this.level=l,this.world?.setFloor(l),this.selectRoom(null))}}),this.sync(),s&&this.notice(this.tr("\u5F53\u524D\u7248\u672C\u7F3A\u5C11\u5DF2\u7ED1\u5B9A\u7684\u706F\u4F4D\uFF0C\u8BF7\u5728\u5DE5\u4F5C\u53F0\u68C0\u67E5\u7ED1\u5B9A\u3002","Some light anchors are missing from this version. Check bindings in Studio."));try{let l=this.world=om(this.board.canvas,t.v1,{theme:this.themeName,lowQuality:this.lowQuality,viewMode:this.viewMode,onProject:(c,h)=>this.board?.project(c,h),onPick:c=>{c?.kind==="room"?this.selectRoom(c.id):c||this.selectRoom(null)},onLightToggle:c=>this._pickLight(c)});for(let[c,h]of Object.entries(this.store.state.lights))l.setLightState(c,h);this.v1Unsub=this.store.on(({id:c})=>l.setLightState(c,this.store.state.lights[c]))}catch(l){console.warn("House Control: renderer unavailable",l),this.board.setUnavailable(!0)}this.planError&&this._showRefreshError()}_pickLight(t){let e=this.tiles.get(t)?.lamp;if(!e||e.level!==this.level)return;this.selectedRoom&&e.room!==this.selectedRoom&&this.selectRoom(null);let n=this.plan.links.get(t),r=Rh(this.plan,this.level,this.selectedRoom).find(o=>o.id===t||n&&this.plan.links.get(o.id)===n);r&&this.board.selectLight(r.id)}_updateBoard(){let{model:t,links:e,demo:n}=this.plan,s=Rh(this.plan,this.level,this.selectedRoom).map(({id:a,name:l})=>{let c=this.store.state.lights[a];return{id:a,name:l,on:c.on,percent:c.on?Math.max(1,Math.round(c.brightness*100)):0,available:c.available,dimmable:c.dimmable&&(n||e.get(a)?.startsWith("light.")),busy:this.tiles.get(a).busy||!!this.planError||!!this._refreshing}}),o=[!n&&!this._online()&&this.tr("\u5DF2\u65AD\u5F00","Offline"),this.loadedPlanSource==="draft"&&this.tr("\u8349\u7A3F","Draft"),n&&this.tr("\u6F14\u793A","Demo")].filter(Boolean).join(" \xB7 ");this.canEdit=!!(this.planId&&this.home?.user?.is_admin),this.board.update({planId:this.planId||t.v1.id,title:this.titleText||t.name,status:!e.size&&!n&&!this.plan.hasStaleBindings?this.tr("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"):this._lightStatus(s),hint:o,theme:this.themeName,view:this.viewMode,canEdit:this.canEdit,expanded:this.expanded,floors:t.levels,floorId:this.level,rooms:t.rooms.filter(a=>a.level===this.level),roomId:this.selectedRoom,lights:s})}highlight(t,e){let n=this.world?.lights?.get(t);!n||n.hoverGoal===e||(n.hoverGoal=e,this.store.update(t,{}))}updateRooms(t){this.level=t;let e=this.shadowRoot.querySelector(".rooms");e.replaceChildren(),e.setAttribute("aria-label",this.tr("\u9009\u62E9\u623F\u95F4","Select a room")),this.roomButtons.clear();let n={main:["\u8D77\u5C45\u5BA4","Studio"],bath:["\u6D74\u5BA4","Bath"],hall:["\u7384\u5173","Hall"]},s=this.plan.model.rooms.filter(o=>o.level===t),r=(o,a,l)=>{let c=document.createElement("button");c.type="button",c.innerHTML=Ch(a),c.append(document.createTextNode(l)),c.onclick=()=>this.selectRoom(o),this.roomButtons.set(o,c),e.append(c)};r(null,"home",this.tr("\u5168\u90E8","All"));for(let o of s){let a=this.plan.builtin;r(o.id,a?o.id:"room",a?this.tr(...n[o.id]):o.name)}e.hidden=s.length<2,this.selectRoom(null)}selectRoom(t){if(this.board){let n=this.plan.model.rooms.some(s=>s.level===this.level&&s.id===t);this.selectedRoom=n?t:null,this.world?.focusRoom(this.selectedRoom),this._updateBoard();return}this.roomButtons.has(t)||(t=null),this.selectedRoom=t,this.world?.focus(t?{kind:"room",id:t}:null);for(let[n,s]of this.roomButtons)s.setAttribute("aria-pressed",String(n===t));this._revealRoom();let e=new Set(Rh(this.plan,this.level,t).map(n=>n.id));for(let{lamp:n,tile:s}of this.tiles.values())s.hidden=!e.has(n.id);this.summary()}_revealRoom(){let t=this.shadowRoot.querySelector(".rooms"),e=t?.querySelector("[aria-pressed=true]");if(!e||!t.clientWidth)return;let n=t.getBoundingClientRect(),s=e.getBoundingClientRect();s.left<n.left?t.scrollLeft+=s.left-n.left-4:s.right>n.right&&(t.scrollLeft+=s.right-n.right+4)}summary(){let t=[...this.tiles].filter(([,n])=>!n.tile.hidden),e=t.map(([n])=>this.store.state.lights[n]);this.shadowRoot.querySelector(".controls").classList.toggle("single",t.length===1),this.shadowRoot.querySelector(".summary").textContent=this._lightStatus(e)}_lightStatus(t){if(!this.plan.links.size&&this.plan.hasStaleBindings)return this.tr("\u6CA1\u6709\u6709\u6548\u7ED1\u5B9A","No valid bindings");if(!t.length)return this.selectedRoom?this.tr("\u6B64\u623F\u95F4\u6CA1\u6709\u53EF\u63A7\u706F\u5177","No controllable lights in this room"):this.tr("\u6B64\u697C\u5C42\u6CA1\u6709\u53EF\u63A7\u706F\u5177","No controllable lights on this floor");if(t.every(n=>!n.available))return this.tr("\u706F\u5177\u4E0D\u53EF\u7528","Lights unavailable");let e=t.filter(n=>n.on).length;return e?this.tr(e+" \u76CF\u706F\u4EAE\u7740",e+(e===1?" light on":" lights on")):this.tr("\u672A\u5F00\u706F","No lights on")}_refreshControls(){if(this.board)this._updateBoard();else for(let t of this.tiles.keys())this.paint(t)}notice(t){this.message.textContent=t,this.message.hidden=!t}_syncEditButton(){if(!this.editBtn)return;let t=!!this.home?.user?.is_admin;this.editBtn.hidden=!this.planId||!t}sync(){this.board||this._syncEditButton();let{links:t,demo:e}=this.plan,n=this._online(),s=!1;for(let[a,l]of this.tiles){let c=n?this.home.states?.[t.get(a)]:void 0;!e&&(!l.loaded||c!==l.last)?(s=!0,l.loaded=!0,l.last=c,this.store.update(a,Ah(c)),this.board||this.paint(a)):e&&!this.board&&this.paint(a)}let r=this.board&&this.canEdit!==!!(this.planId&&this.home?.user?.is_admin);if((!e||this.board)&&!s&&!r&&this.online===n)return;if(this.online=n,this.board)return this._updateBoard();this.summary();let o=this.loadedPlanSource==="draft";this.hint.hidden=!e&&n&&!o,this.hint.textContent=!n&&!e?this.tr("\u5DF2\u65AD\u5F00","Offline"):o&&e?this.tr("\u8349\u7A3F \xB7 \u6F14\u793A","Draft \xB7 Demo"):o?this.tr("\u8349\u7A3F","Draft"):this.tr("\u6F14\u793A","Demo")}paint(t){let{tile:e,input:n,button:s,info:r,busy:o}=this.tiles.get(t),a=this.store.state.lights[t],l=a.dimmable&&(this.plan.demo||this.plan.links.get(t)?.startsWith("light.")),c=Math.max(1,Math.round(a.brightness*100));e.classList.toggle("on",a.on),e.classList.toggle("unavailable",!a.available);let h=/^#[a-f0-9]{6}$/i.test(a.color)?a.color:a.temp>4700?"#bcddff":a.temp>3600?"#ffe4ae":"#ffc06e";e.style.setProperty("--hue",h),e.classList.toggle("adjustable",l&&a.on),s.setAttribute("aria-pressed",String(a.on)),s.disabled=n.disabled=!!o||!a.available||!!this.planError||!!this._refreshing,n.hidden=!l||!a.on,n.disabled||=!a.on,n.style.visibility=a.on?"visible":"hidden",n.matches(":active")||(n.value=c,n.style.setProperty("--value",c+"%")),r.textContent=a.available?a.on?l?c+"%":this.tr("\u5DF2\u6253\u5F00","On"):this.tr("\u5DF2\u5173\u95ED","Off"):this.tr("\u4E0D\u53EF\u7528","Unavailable")}async send(t,e){let n=this.tiles?.get(t);if(!n||n.busy||n.button?.disabled||this.planError||this._refreshing)return;if(this.plan.demo){let a=this.store.state.lights[t];this.store.update(t,e===void 0?{on:!a.on}:{on:!0,brightness:e/100}),this.board?this._updateBoard():this.sync();return}let s=this.plan.links.get(t),r=[...this.tiles].filter(([a])=>this.plan.links.get(a)===s),o=a=>{for(let[l,c]of r)c.busy=a,this.board||this.paint(l);this.board&&this._updateBoard()};o(!0),this.notice("");try{await dm(this.home,this.plan.links,t,e)}catch{this.tiles?.get(t)===n&&!this.planError&&this.notice(this.tr("\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u548C\u63A7\u5236\u6743\u9650\u3002","Command failed. Check device access."))}finally{this.tiles?.get(t)===n&&o(!1)}}};customElements.get("ha-house-control")||(customElements.define("ha-house-control",Xd),(window.customCards??=[]).push({type:"ha-house-control",name:"House Control",preview:!0,description:"Interactive 3D lighting \xB7 3D \u6237\u578B\u706F\u5149\u63A7\u5236"}));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
