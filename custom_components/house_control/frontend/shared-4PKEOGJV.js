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
var be={maxFileBytes:2097152,maxFloors:10,maxRooms:200,maxWalls:1200,maxOpenings:500,maxFurniture:1e3,maxDeviceAnchors:1e3,maxPolygonVertices:128,maxCoordinateAbs:500,minWallHeight:1.5,maxWallHeight:10,minWallThickness:.04,maxWallThickness:1.2},Cl=["natural","architectural","night"],Rl=["living_room","dining_room","kitchen","open_kitchen","bedroom","master_bedroom","kids_room","study","bathroom","balcony","hallway","entryway","storage","laundry","utility","cloakroom","other"],Il=["exterior","interior","load_bearing","partition","railing","open"],Pl=["door","window","opening"],Ll=["single","double","sliding","balcony_sliding","pocket","french"],Nl=["standard","floor_to_ceiling","bay","casement","fixed"],Dl=["archway","open_passage","pass_through"],Ul={light_oak:{id:"light_oak",name:"Light Oak",zh:"\u6D45\u6A61\u6728",category:"floor",color:"#cfb28e",roughness:.78,pattern:"planks"},oak:{id:"oak",name:"Natural Oak",zh:"\u81EA\u7136\u6A61\u6728",category:"floor",color:"#c49f76",roughness:.76,pattern:"planks"},walnut:{id:"walnut",name:"Walnut",zh:"\u80E1\u6843\u6728",category:"floor",color:"#8f6b53",roughness:.75,pattern:"planks"},pale_ash:{id:"pale_ash",name:"Pale Ash",zh:"\u6D45\u767D\u8721\u6728",category:"floor",color:"#ddd2c1",roughness:.8,pattern:"planks"},tile:{id:"tile",name:"Matte Tile",zh:"\u54D1\u5149\u74F7\u7816",category:"floor",color:"#d8d5ce",roughness:.62,pattern:"tiles"},terrazzo:{id:"terrazzo",name:"Terrazzo",zh:"\u6C34\u78E8\u77F3",category:"floor",color:"#dbd6cd",roughness:.68,pattern:"tiles"},stone:{id:"stone",name:"Warm Stone",zh:"\u6696\u7070\u77F3\u6750",category:"floor",color:"#b5b1a8",roughness:.72,pattern:"tiles"},marble:{id:"marble",name:"Soft Marble",zh:"\u6D45\u8272\u5927\u7406\u77F3",category:"floor",color:"#e9e6e0",roughness:.45,pattern:"tiles"},concrete:{id:"concrete",name:"Microcement",zh:"\u5FAE\u6C34\u6CE5",category:"floor",color:"#c7c3bc",roughness:.85,pattern:"solid"},carpet:{id:"carpet",name:"Warm Wool",zh:"\u6D45\u8272\u5730\u6BEF",category:"floor",color:"#d8d0c4",roughness:.95,pattern:"solid"},decking:{id:"decking",name:"Balcony Wood",zh:"\u9633\u53F0\u9632\u8150\u6728",category:"floor",color:"#b69574",roughness:.82,pattern:"planks"}},Zh={warm_white:{id:"warm_white",name:"Warm White",zh:"\u6696\u767D\u5899\u6F06",category:"wall",color:"#f2ede4",roughness:.94},pure_white:{id:"pure_white",name:"Pure White",zh:"\u5EFA\u7B51\u7EAF\u767D",category:"wall",color:"#f6f5f2",roughness:.94},soft_greige:{id:"soft_greige",name:"Soft Greige",zh:"\u6D45\u6696\u7070",category:"wall",color:"#e3ddd3",roughness:.94},warm_plaster:{id:"warm_plaster",name:"Warm Plaster",zh:"\u827A\u672F\u7070\u6CE5",category:"wall",color:"#e8e0d4",roughness:.92},ceramic_tile:{id:"ceramic_tile",name:"Wall Tile",zh:"\u536B\u751F\u95F4\u5899\u7816",category:"wall",color:"#ebe8e2",roughness:.65},oak_slat:{id:"oak_slat",name:"Oak Slat Panel",zh:"\u6A61\u6728\u683C\u6805",category:"wall",color:"#c8ab88",roughness:.78},charcoal:{id:"charcoal",name:"Warm Charcoal",zh:"\u6DF1\u70AD\u7070\u5899",category:"wall",color:"#3b3d42",capColor:"#52555c",roughness:.9},matte_black:{id:"matte_black",name:"Matte Black",zh:"\u54D1\u5149\u9ED1\u5899",category:"wall",color:"#27292e",capColor:"#3d4047",roughness:.88}},Jh={sofa:{type:"sofa",category:"living_room",name:"Sofa",zh:"\u6C99\u53D1",dimensions:{width:2.3,depth:.95,height:.82},subtypes:["standard","l_shaped","sectional","loveseat"],defaultColor:"#f0e7d8",mount:"floor"},armchair:{type:"armchair",category:"living_room",name:"Armchair",zh:"\u5355\u4EBA\u6C99\u53D1",dimensions:{width:.92,depth:.88,height:.8},subtypes:["standard","lounge"],defaultColor:"#d8cbb8",mount:"floor"},coffee_table:{type:"coffee_table",category:"living_room",name:"Coffee Table",zh:"\u8336\u51E0",dimensions:{width:1.15,depth:.65,height:.38},subtypes:["rectangular","round","oval"],defaultColor:"#c9a985",mount:"floor"},tv:{type:"tv",category:"living_room",name:"TV",zh:"\u7535\u89C6",dimensions:{width:1.45,depth:.08,height:.84},subtypes:["wall_mounted","stand"],defaultColor:"#2a2c30",mount:"wall_or_surface",defaultElevation:.55},tv_stand:{type:"tv_stand",category:"living_room",name:"TV Stand",zh:"\u7535\u89C6\u67DC",dimensions:{width:2,depth:.44,height:.48},subtypes:["standard","floating"],defaultColor:"#c4a27d",mount:"floor"},sideboard:{type:"sideboard",category:"living_room",name:"Sideboard",zh:"\u8FB9\u67DC",dimensions:{width:1.5,depth:.42,height:.78},subtypes:["standard","console"],defaultColor:"#c4a27d",mount:"floor"},rug:{type:"rug",category:"living_room",name:"Rug",zh:"\u5730\u6BEF",dimensions:{width:2.4,depth:1.7,height:.018},subtypes:["rectangular","round"],defaultColor:"#dfd6c8",mount:"floor",flat:!0},floor_lamp:{type:"floor_lamp",category:"living_room",name:"Floor Lamp",zh:"\u843D\u5730\u706F",dimensions:{width:.38,depth:.38,height:1.62},subtypes:["standard","arc"],defaultColor:"#f5efe4",mount:"floor"},bookshelf:{type:"bookshelf",category:"living_room",name:"Bookshelf",zh:"\u4E66\u67B6",dimensions:{width:1,depth:.34,height:1.9},subtypes:["standard","low"],defaultColor:"#c29f78",mount:"floor"},double_bed:{type:"double_bed",category:"bedroom",name:"Double Bed",zh:"\u53CC\u4EBA\u5E8A",dimensions:{width:1.8,depth:2.12,height:1.02},subtypes:["queen","king","platform"],defaultColor:"#d7cab9",mount:"floor"},single_bed:{type:"single_bed",category:"bedroom",name:"Single Bed",zh:"\u5355\u4EBA\u5E8A",dimensions:{width:1.2,depth:2.05,height:.96},subtypes:["standard","kids"],defaultColor:"#d5cbbd",mount:"floor"},nightstand:{type:"nightstand",category:"bedroom",name:"Nightstand",zh:"\u5E8A\u5934\u67DC",dimensions:{width:.48,depth:.42,height:.5},subtypes:["standard","round"],defaultColor:"#c3a27d",mount:"floor"},wardrobe:{type:"wardrobe",category:"bedroom",name:"Wardrobe",zh:"\u8863\u67DC",dimensions:{width:1.8,depth:.6,height:2.25},subtypes:["hinged","sliding","walk_in"],defaultColor:"#eee9e0",mount:"floor"},desk:{type:"desk",category:"bedroom",name:"Desk",zh:"\u4E66\u684C",dimensions:{width:1.4,depth:.68,height:.75},subtypes:["standard","l_shaped","vanity_desk"],defaultColor:"#c7a682",mount:"floor"},chair:{type:"chair",category:"bedroom",name:"Chair",zh:"\u6905\u5B50",dimensions:{width:.5,depth:.52,height:.84},subtypes:["desk","accent","stool"],defaultColor:"#b79776",mount:"floor"},dresser:{type:"dresser",category:"bedroom",name:"Dresser",zh:"\u6597\u67DC",dimensions:{width:1.2,depth:.46,height:.82},subtypes:["standard"],defaultColor:"#ede8df",mount:"floor"},dining_table:{type:"dining_table",category:"dining_kitchen",name:"Dining Table",zh:"\u9910\u684C",dimensions:{width:1.6,depth:.9,height:.75},subtypes:["rectangular","round"],defaultColor:"#c39f78",mount:"floor"},dining_chair:{type:"dining_chair",category:"dining_kitchen",name:"Dining Chair",zh:"\u9910\u6905",dimensions:{width:.46,depth:.48,height:.82},subtypes:["standard"],defaultColor:"#b59472",mount:"floor"},dining_set:{type:"dining_set",category:"dining_kitchen",name:"Dining Set",zh:"\u9910\u684C\u6905\u7EC4\u5408",dimensions:{width:1.6,depth:1.7,height:.82},subtypes:["4_seat","6_seat","round_4"],defaultColor:"#c39f78",mount:"floor"},kitchen_cabinet:{type:"kitchen_cabinet",category:"dining_kitchen",name:"Kitchen Cabinet",zh:"\u6A71\u67DC",dimensions:{width:2.2,depth:.62,height:.88},subtypes:["base","with_upper","tall","island"],defaultColor:"#eae5dc",mount:"floor"},fridge:{type:"fridge",category:"dining_kitchen",name:"Refrigerator",zh:"\u51B0\u7BB1",dimensions:{width:.72,depth:.7,height:1.92},subtypes:["standard","double_door","built_in"],defaultColor:"#d9d8d4",mount:"floor"},dishwasher:{type:"dishwasher",category:"dining_kitchen",name:"Dishwasher",zh:"\u6D17\u7897\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["built_in","freestanding"],defaultColor:"#dedcd6",mount:"floor"},stove:{type:"stove",category:"dining_kitchen",name:"Stove / Cooktop",zh:"\u7076\u53F0",dimensions:{width:.75,depth:.58,height:.88},subtypes:["cooktop_unit","range","induction"],defaultColor:"#2d2f33",mount:"floor"},sink:{type:"sink",category:"dining_kitchen",name:"Kitchen Sink",zh:"\u6C34\u69FD",dimensions:{width:.8,depth:.6,height:.88},subtypes:["single","double"],defaultColor:"#e6e3dc",mount:"floor"},toilet:{type:"toilet",category:"bathroom",name:"Toilet",zh:"\u9A6C\u6876",dimensions:{width:.4,depth:.66,height:.78},subtypes:["standard","wall_hung","smart"],defaultColor:"#f5f3ef",mount:"floor"},vanity:{type:"vanity",category:"bathroom",name:"Bathroom Vanity",zh:"\u6D17\u624B\u53F0",dimensions:{width:1,depth:.5,height:.85},subtypes:["single","double"],defaultColor:"#c4a27d",mount:"floor"},shower:{type:"shower",category:"bathroom",name:"Shower Enclosure",zh:"\u6DCB\u6D74\u623F",dimensions:{width:.95,depth:.95,height:2.05},subtypes:["corner","walk_in","alcove"],defaultColor:"#d8e3e1",mount:"floor"},bathtub:{type:"bathtub",category:"bathroom",name:"Bathtub",zh:"\u6D74\u7F38",dimensions:{width:1.68,depth:.78,height:.58},subtypes:["freestanding","built_in"],defaultColor:"#f6f4f0",mount:"floor"},washing_machine:{type:"washing_machine",category:"other",name:"Washing Machine",zh:"\u6D17\u8863\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load","stacked"],defaultColor:"#f1efea",mount:"floor"},dryer:{type:"dryer",category:"other",name:"Dryer",zh:"\u70D8\u5E72\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load"],defaultColor:"#eceae4",mount:"floor"},air_conditioner:{type:"air_conditioner",category:"other",name:"Air Conditioner",zh:"\u7A7A\u8C03",dimensions:{width:.92,depth:.24,height:.3},subtypes:["wall_split","floor_standing","ceiling_cassette"],defaultColor:"#f4f2ee",mount:"wall",defaultElevation:2.15},robot_vacuum:{type:"robot_vacuum",category:"other",name:"Robot Vacuum",zh:"\u626B\u5730\u673A\u5668\u4EBA",dimensions:{width:.4,depth:.44,height:.46},subtypes:["dock","compact"],defaultColor:"#eeece7",mount:"floor"},curtain:{type:"curtain",category:"other",name:"Curtain",zh:"\u7A97\u5E18",dimensions:{width:2,depth:.14,height:2.45},subtypes:["drapes","sheer","blinds"],defaultColor:"#ebe3d5",mount:"wall"},storage_cabinet:{type:"storage_cabinet",category:"other",name:"Storage Cabinet",zh:"\u50A8\u7269\u67DC",dimensions:{width:1,depth:.45,height:2.1},subtypes:["tall","shoe_cabinet","utility"],defaultColor:"#ece7de",mount:"floor"},stairs:{type:"stairs",category:"other",name:"Stairs",zh:"\u697C\u68AF",dimensions:{width:1,depth:2.8,height:2.8},subtypes:["straight","l_shaped"],defaultColor:"#d6cfc4",mount:"floor"}},Yh={bed:"double_bed",coffeeTable:"coffee_table",diningSet:"dining_set",kitchen:"kitchen_cabinet",island:"kitchen_cabinet",tvStand:"tv_stand",tv_cabinet:"tv_stand",floorLamp:"floor_lamp",diningTable:"dining_table",diningChair:"dining_chair",washingMachine:"washing_machine",airConditioner:"air_conditioner",robotVacuum:"robot_vacuum",storageCabinet:"storage_cabinet",refrigerator:"fridge"},Kh=new Set(["plant","vase","decor","book","artwork"]),Fl=["light","switch","climate","cover","sensor","binary_sensor","media_player","vacuum","camera","fan"];function In(i){return!i||typeof i!="string"?null:Object.hasOwn(Jh,i)?i:Object.hasOwn(Yh,i)?Yh[i]:null}function Wn(i){let t=In(i);return t?Jh[t]:null}function mt(i,t=4){let e=10**t;return Math.round(i*e)/e}function sn(i,t){return Math.hypot(t[0]-i[0],t[1]-i[1])}function Xn(i,t,e=1e-4){return Math.abs(i[0]-t[0])<=e&&Math.abs(i[1]-t[1])<=e}function Ol(i){if(!Array.isArray(i)||i.length<3)return 0;let t=0;for(let e=0;e<i.length;e++){let[n,s]=i[e],[r,o]=i[(e+1)%i.length];t+=n*o-r*s}return t/2}function ao(i){return Math.abs(Ol(i))}function lo(i){let t=er(i);return t.length<3?t:Ol(t)<0?[...t].reverse():t}function er(i,t=1e-4){if(!Array.isArray(i))return[];let e=[];for(let n of i){if(!Array.isArray(n)||n.length!==2||!Number.isFinite(n[0])||!Number.isFinite(n[1]))continue;let s=e[e.length-1];(!s||!Xn(s,n,t))&&e.push([mt(n[0]),mt(n[1])])}for(;e.length>1&&Xn(e[0],e[e.length-1],t);)e.pop();return e}function $n(i){let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let[r,o]of i)r<t&&(t=r),o<e&&(e=o),r>n&&(n=r),o>s&&(s=o);return{minX:t,minZ:e,maxX:n,maxZ:s,width:n-t,depth:s-e}}function ai(i){let t=Ol(i)*2;if(Math.abs(t)<1e-8){let s=$n(i);return[(s.minX+s.maxX)/2,(s.minZ+s.maxZ)/2]}let e=0,n=0;for(let s=0;s<i.length;s++){let[r,o]=i[s],[a,c]=i[(s+1)%i.length],l=r*c-a*o;e+=(r+a)*l,n+=(o+c)*l}return[mt(e/(3*t)),mt(n/(3*t))]}function zf(i,t,e,n,s=1e-6){let r=(f,h,u)=>(h[0]-f[0])*(u[1]-f[1])-(h[1]-f[1])*(u[0]-f[0]),o=(f,h,u)=>u[0]>=Math.min(f[0],h[0])-s&&u[0]<=Math.max(f[0],h[0])+s&&u[1]>=Math.min(f[1],h[1])-s&&u[1]<=Math.max(f[1],h[1])+s,a=r(e,n,i),c=r(e,n,t),l=r(i,t,e),d=r(i,t,n);if((a>s&&c<-s||a<-s&&c>s)&&(l>s&&d<-s||l<-s&&d>s))return!0;if(Math.abs(a)<=s&&Math.abs(c)<=s&&Math.abs(l)<=s&&Math.abs(d)<=s){let f=t[0]-i[0],h=t[1]-i[1],u=f*f+h*h;if(u<s*s)return!1;let g=((e[0]-i[0])*f+(e[1]-i[1])*h)/u,x=((n[0]-i[0])*f+(n[1]-i[1])*h)/u,p=Math.max(0,Math.min(g,x));return Math.min(1,Math.max(g,x))-p>s}return Math.abs(a)<=s&&o(e,n,i)?!Xn(i,e,s)&&!Xn(i,n,s):Math.abs(c)<=s&&o(e,n,t)?!Xn(t,e,s)&&!Xn(t,n,s):Math.abs(l)<=s&&o(i,t,e)?!Xn(e,i,s)&&!Xn(e,t,s):Math.abs(d)<=s&&o(i,t,n)?!Xn(n,i,s)&&!Xn(n,t,s):!1}function jh(i){let t=i.length;if(t<4)return!1;for(let e=0;e<t;e++){let n=i[e],s=i[(e+1)%t];for(let r=e+2;r<t;r++){if(e===0&&r===t-1)continue;let o=i[r],a=i[(r+1)%t];if(zf(n,s,o,a))return!0}}return!1}function Qh(i,t,e,n=.001){let s=bn(i,t,e);return s.distance<=n&&s.t>=-1e-4&&s.t<=1+1e-4}function He(i,t,e=!0,n=.001){if(!Array.isArray(t)||t.length<3)return!1;let[s,r]=i;if(e){for(let a=0;a<t.length;a++)if(Qh(i,t[a],t[(a+1)%t.length],n))return!0}let o=!1;for(let a=0,c=t.length-1;a<t.length;c=a++){let[l,d]=t[a],[f,h]=t[c];d>r!=h>r&&s<(f-l)*(r-d)/(h-d+1e-15)+l&&(o=!o)}return o}function td(i,t,e=.01){let n=$n(i),s=$n(t);if(n.maxX<=s.minX+e||s.maxX<=n.minX+e||n.maxZ<=s.minZ+e||s.maxZ<=n.minZ+e)return!1;for(let a of i)if(He(a,t,!1)&&!os(a,t,e))return!0;for(let a of t)if(He(a,i,!1)&&!os(a,i,e))return!0;for(let a=0;a<i.length;a++){let c=i[a],l=i[(a+1)%i.length],d=[(c[0]+l[0])/2,(c[1]+l[1])/2];if(He(d,t,!1)&&!os(d,t,e))return!0;for(let f=0;f<t.length;f++){let h=t[f],u=t[(f+1)%t.length];if(Vf(c,l,h,u,e))return!0}}for(let a=0;a<t.length;a++){let c=t[a],l=t[(a+1)%t.length],d=[(c[0]+l[0])/2,(c[1]+l[1])/2];if(He(d,i,!1)&&!os(d,i,e))return!0}let r=ai(i);if(He(r,t,!1)&&!os(r,t,e))return!0;let o=ai(t);return!!(He(o,i,!1)&&!os(o,i,e))}function os(i,t,e=.01){for(let n=0;n<t.length;n++)if(Qh(i,t[n],t[(n+1)%t.length],e))return!0;return!1}function Vf(i,t,e,n,s=1e-4){let r=(d,f,h)=>(f[0]-d[0])*(h[1]-d[1])-(f[1]-d[1])*(h[0]-d[0]),o=r(e,n,i),a=r(e,n,t),c=r(i,t,e),l=r(i,t,n);return(o>s&&a<-s||o<-s&&a>s)&&(c>s&&l<-s||c<-s&&l>s)}function bn(i,t,e){let n=e[0]-t[0],s=e[1]-t[1],r=n*n+s*s;if(r<1e-12)return{point:[t[0],t[1]],t:0,rawT:0,distance:sn(i,t),along:0,length:0};let o=Math.sqrt(r),a=((i[0]-t[0])*n+(i[1]-t[1])*s)/r,c=Math.max(0,Math.min(1,a)),l=[t[0]+n*c,t[1]+s*c];return{point:l,t:c,rawT:a,distance:sn(i,l),along:c*o,length:o}}function Bl(i,t){let e=t[0]-i[0],n=t[1]-i[1],s=Math.hypot(e,n);if(s<1e-9)return null;let r=e/s,o=n/s;(r<-1e-7||Math.abs(r)<=1e-7&&o<0)&&(r=-r,o=-o);let a=-o,c=r,l=a*i[0]+c*i[1],d=r*i[0]+o*i[1],f=r*t[0]+o*t[1];return{ux:r,uz:o,nx:a,nz:c,d:l,tMin:Math.min(d,f),tMax:Math.max(d,f),angleDeg:Math.round(Math.atan2(o,r)*180/Math.PI*10)/10}}function kl(i,t){return[mt(i.nx*i.d+i.ux*t),mt(i.nz*i.d+i.uz*t)]}function ed(i,t,e,n=0){let s=n*Math.PI/180,r=Math.cos(s),o=Math.sin(s),a=t/2,c=e/2;return[[-a,-c],[a,-c],[a,c],[-a,c]].map(([d,f])=>[mt(i[0]+d*r+f*o),mt(i[1]-d*o+f*r)])}function nd(i,t,e=.08){if(He(i,t,!1))return i;let n=ai(t),s=sn(i,n);for(let d=0;d<t.length;d++){let f=t[d],h=t[(d+1)%t.length],u=bn(i,f,h);u.distance<s&&(s=u.distance,n=u.point)}let r=ai(t),o=r[0]-n[0],a=r[1]-n[1],c=Math.hypot(o,a)||1,l=[mt(n[0]+o/c*e),mt(n[1]+a/c*e)];return He(l,t,!0)?l:r}function bi(i,t,e=[0,0]){return[mt(e[0]+(i[0]-e[0])*t),mt(e[1]+(i[1]-e[1])*t)]}function Bi([i,t,e,n]){return[[mt(i),mt(t)],[mt(i+e),mt(t)],[mt(i+e),mt(t+n)],[mt(i),mt(t+n)]]}var id=.2,Gf=.12,Wf=.1,Xf=.28,$f=2.8,sd=.6,qf=.03,Yf=.12;function Zf(i,t,e){let n=[];function s(a){for(let l of n){let d=Math.abs(l.line.angleDeg-a.angleDeg);if(d>90&&(d=Math.abs(180-d)),d<=sd&&Math.abs(l.line.d-a.d)<=qf)return l}let c={line:a,edges:[]};return n.push(c),c}for(let a of i){let c=a.polygon;if(!Array.isArray(c)||c.length<3)continue;let l=new Set(a.openSides||[]);for(let d=0;d<c.length;d++){let f=c[d],h=c[(d+1)%c.length],u=sn(f,h);if(u<.02)continue;let g=Bl(f,h);if(!g)continue;let x=s(g),p=h[0]-f[0],v=(h[1]-f[1])/u,y=-p/u;x.edges.push({roomId:a.id,roomType:a.type||"other",edgeIndex:d,tMin:g.tMin,tMax:g.tMax,outX:v,outZ:y,open:l.has(d),wallMaterial:a.wallMaterial||"warm_white",ceilingHeight:a.ceilingHeight||t})}}let r=[],o=1;for(let a of n){let c=[];for(let f of a.edges)c.push(f.tMin,f.tMax);c.sort((f,h)=>f-h);let l=[];for(let f of c)(!l.length||f-l[l.length-1]>.015)&&l.push(f);let d=[];for(let f=0;f<l.length-1;f++){let h=l[f],u=l[f+1];if(u-h<.02)continue;let g=(h+u)/2,x=a.edges.filter(S=>S.tMin<=g+1e-4&&S.tMax>=g-1e-4);if(!x.length)continue;let p=[...new Set(x.map(S=>S.roomId))].sort(),m=p.length>1,v=x.every(S=>S.open),y=!m&&x[0].roomType==="balcony",b=m?"interior":"exterior";v?b="open":y&&(b="railing");let M={t0:h,t1:u,rooms:p,kind:b,outwardNormal:m?null:[mt(x[0].outX,5),mt(x[0].outZ,5)],thickness:b==="exterior"?id:b==="railing"?.1:Gf,height:b==="railing"?1.05:m?e??t:t,material:x[0].wallMaterial||"warm_white"},w=d[d.length-1];w&&Math.abs(w.t1-M.t0)<.015&&w.kind===M.kind&&w.rooms.join(",")===M.rooms.join(",")&&w.material===M.material?w.t1=M.t1:d.push(M)}for(let f of d){let h=kl(a.line,f.t0),u=kl(a.line,f.t1),x=`wall_${f.rooms.join("_")}_${o++}`;r.push({id:x,start:h,end:u,length:mt(sn(h,u)),thickness:f.thickness,height:f.height,kind:f.kind,material:f.material,rooms:f.rooms,outwardNormal:f.outwardNormal,derived:!0,line:a.line,t0:f.t0,t1:f.t1})}}return r}function Jf(i,t,e){let n=i.map(r=>({...r})),s=new Map(n.map(r=>[r.id,r]));for(let r of t||[]){if(!r||!Array.isArray(r.start)||!Array.isArray(r.end))continue;let o=sn(r.start,r.end);if(o<.02)continue;if(r.id&&s.has(r.id)){let l=s.get(r.id);r.thickness!=null&&(l.thickness=r.thickness),r.height!=null&&(l.height=r.height),r.kind!=null&&(l.kind=r.kind),r.material!=null&&(l.material=r.material),r.confidence!=null&&(l.confidence=r.confidence),r.estimated!=null&&(l.estimated=r.estimated),r.uncertain!=null&&(l.uncertain=r.uncertain),r.notes!=null&&(l.notes=r.notes),l.overridden=!0;continue}let a=Bl(r.start,r.end),c=!1;if(a&&r.kind!=="partition")for(let l of n){let d=Math.abs(l.line.angleDeg-a.angleDeg);if(d>90&&(d=Math.abs(180-d)),d>sd||Math.abs(l.line.d-a.d)>.05)continue;let f=Math.max(l.t0,a.tMin),u=Math.min(l.t1,a.tMax)-f;u>.15&&u>=Math.min(l.length,o)*.5&&(r.id&&!s.has(r.id)&&(s.delete(l.id),l.id=r.id,s.set(l.id,l)),r.thickness!=null&&(l.thickness=r.thickness),r.height!=null&&(l.height=r.height),r.kind!=null&&(l.kind=r.kind),r.material!=null&&(l.material=r.material),r.confidence!=null&&(l.confidence=r.confidence),r.estimated!=null&&(l.estimated=r.estimated),r.uncertain!=null&&(l.uncertain=r.uncertain),r.notes!=null&&(l.notes=r.notes),l.overridden=!0,c=!0)}if(!c){let l=r.id||`wall_custom_${n.length+1}`,d=r.kind||"partition",f={id:l,start:[mt(r.start[0]),mt(r.start[1])],end:[mt(r.end[0]),mt(r.end[1])],length:mt(o),thickness:r.thickness??(d==="exterior"?id:d==="load_bearing"?.24:Wf),height:r.height??(d==="railing"?1.05:e),kind:d,material:r.material||"warm_white",rooms:Array.isArray(r.rooms)?[...r.rooms]:[],outwardNormal:null,derived:!1,line:a,t0:a?.tMin??0,t1:a?.tMax??o,...r.confidence!=null?{confidence:r.confidence}:{},...r.estimated!=null?{estimated:r.estimated}:{},...r.uncertain!=null?{uncertain:r.uncertain}:{},...r.notes!=null?{notes:r.notes}:{}};n.push(f),s.set(l,f)}}return n}function Kf(i,t,e){let n=new Map(t.map(r=>[r.id,r])),s=[];for(let r=0;r<(i||[]).length;r++){let o=i[r];if(!o)continue;let a=o.kind||(o.type==="window"?"window":o.type==="open"?"opening":"door"),c=a==="window"?o.subtype==="floor_to_ceiling"?.1:o.subtype==="bay"?.5:.85:0,l=a==="window"?o.subtype==="floor_to_ceiling"?Math.min(2.45,e-.15):1.45:a==="door"?o.subtype==="balcony_sliding"?Math.min(2.35,e-.15):2.1:Math.min(2.35,e-.1),d=o.sillHeight??o.sill??c,f=o.height??(o.head!=null?Math.max(.3,o.head-d):l),h=o.wallId?n.get(o.wallId):null,u=o.offset,g=o.width,x=o.from,p=o.to;if(Array.isArray(x)&&Array.isArray(p)){let m=sn(x,p),v=[(x[0]+p[0])/2,(x[1]+p[1])/2];if(!h){let y=null,b=1/0;for(let M of t){let w=bn(x,M.start,M.end),S=bn(p,M.start,M.end),_=bn(v,M.start,M.end),A=Math.max(w.distance,S.distance,_.distance),C=Math.abs(S.along-w.along);A<=Yf&&C>=m*.5&&A<b&&(b=A,y=M)}h=y}if(h){let y=bn(x,h.start,h.end),b=bn(p,h.start,h.end),M=Math.min(y.along,b.along),w=Math.max(y.along,b.along);u=mt(M),g=mt(Math.max(.05,w-M)),x=[mt(h.start[0]+(h.end[0]-h.start[0])/h.length*M),mt(h.start[1]+(h.end[1]-h.start[1])/h.length*M)],p=[mt(h.start[0]+(h.end[0]-h.start[0])/h.length*w),mt(h.start[1]+(h.end[1]-h.start[1])/h.length*w)]}}else if(h&&Number.isFinite(u)&&Number.isFinite(g)&&h.length>1e-4){let m=Math.max(0,Math.min(h.length,u)),v=Math.max(m,Math.min(h.length,u+g)),y=(h.end[0]-h.start[0])/h.length,b=(h.end[1]-h.start[1])/h.length;x=[mt(h.start[0]+y*m),mt(h.start[1]+b*m)],p=[mt(h.start[0]+y*v),mt(h.start[1]+b*v)]}s.push({...o,id:o.id||`${a}_${r+1}`,kind:a,subtype:o.subtype||(a==="door"?"single":a==="window"?"standard":"open_passage"),wallId:h?h.id:o.wallId||null,offset:Number.isFinite(u)?mt(u):null,width:Number.isFinite(g)?mt(g):Array.isArray(x)&&Array.isArray(p)?mt(sn(x,p)):.9,from:Array.isArray(x)?[mt(x[0]),mt(x[1])]:null,to:Array.isArray(p)?[mt(p[0]),mt(p[1])]:null,sillHeight:mt(d),height:mt(f),hostAttached:!!h})}return s}function Sn(i){if(!i||typeof i!="object"||Array.isArray(i))throw new Error("Floor plan must be a JSON object");let t=0,e=(i.floors||[]).map((r,o)=>{let a=Number.isFinite(r.height)&&r.height>0?r.height:$f,c=Number.isFinite(r.slabThickness)&&r.slabThickness>0?r.slabThickness:Xf,l=Number.isFinite(r.elevation)?r.elevation:t;t=l+a+c;let d=(r.rooms||[]).map(y=>{let b=Array.isArray(y.polygon)?y.polygon:Array.isArray(y.rect)?Bi(y.rect):[],M=lo(b),w=M.length>=3?$n(M):{minX:0,minZ:0,maxX:0,maxZ:0,width:0,depth:0},S=mt(ao(M),2),_=M.length>=3?ai(M):[0,0];return{...y,id:y.id,name:y.name||y.id,type:y.type||"other",polygon:M,floorMaterial:y.floorMaterial||"light_oak",wallMaterial:y.wallMaterial||"warm_white",ceilingHeight:y.ceilingHeight??a,bounds:w,area:S,centroid:_}}),f=Zf(d,a,r.interiorWallHeight),h=Jf(f,r.walls,a),u=Kf(r.openings,h,a),g=(r.furniture||[]).map((y,b)=>{let M=In(y.type)||y.type,w=Wn(M),S={width:y.dimensions?.width??w?.dimensions.width??.8,depth:y.dimensions?.depth??w?.dimensions.depth??.6,height:y.dimensions?.height??w?.dimensions.height??.75},_=y.roomId||null;if(!_&&Array.isArray(y.position)){let A=d.find(C=>He(y.position,C.polygon,!0,.02));A&&(_=A.id)}return{...y,id:y.id||`furn_${b+1}`,type:M,subtype:y.subtype||w?.subtypes?.[0]||"standard",name:y.name||w?.name||M,roomId:_,position:Array.isArray(y.position)?[mt(y.position[0]),mt(y.position[1])]:[0,0],elevation:y.elevation??w?.defaultElevation??0,rotation:Number.isFinite(y.rotation)?y.rotation:0,dimensions:S,color:y.color||w?.defaultColor||"#d6cab8"}}),x=(r.deviceAnchors||[]).map((y,b)=>({...y,id:y.id||`anchor_${b+1}`,name:y.name||y.id||`Device ${b+1}`,kind:y.kind||"light",subtype:y.subtype||(y.kind==="light"?"ceiling":"standard"),position:Array.isArray(y.position)?[mt(y.position[0]),mt(y.position[1])]:[0,0],elevation:y.elevation??(y.kind==="light"?Math.max(1.8,a-.15):1.2),rotation:Number.isFinite(y.rotation)?y.rotation:0,capabilities:Array.isArray(y.capabilities)?[...y.capabilities]:[]})),p=[...d.flatMap(y=>y.polygon),...h.flatMap(y=>[y.start,y.end])],m=p.length?$n(p):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5},v=mt(d.reduce((y,b)=>y+b.area,0),2);return{...r,id:r.id||`floor_${o+1}`,name:r.name||`Floor ${o+1}`,levelIndex:r.levelIndex??o,elevation:mt(l),height:mt(a),interiorWallHeight:r.interiorWallHeight??null,slabThickness:mt(c),rooms:d,walls:h,openings:u,furniture:g,deviceAnchors:x,bounds:m,totalArea:v}}),n=e.flatMap(r=>[[r.bounds.minX,r.bounds.minZ],[r.bounds.maxX,r.bounds.maxZ]]),s=n.length?$n(n):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5};return{schemaVersion:i.schemaVersion||"1.0",id:i.id||"home",name:i.name||"Home",units:i.units||"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:i.coordinateSystem?.northAngle??0,...i.coordinateSystem||{}},theme:i.theme||"natural",camera:{azimuth:i.camera?.azimuth??32,elevation:i.camera?.elevation??48,zoom:i.camera?.zoom??1,mode:i.camera?.mode??"isometric",...i.camera?.target?{target:i.camera.target}:{}},materials:Array.isArray(i.materials)?[...i.materials]:[],floors:e,metadata:{revision:0,scaleCalibrated:!1,estimatedDimensions:!1,uncertainItems:[],assumptions:[],...i.metadata||{}},bounds:s,totalArea:mt(e.reduce((r,o)=>r+o.totalArea,0),2)}}function rd(i){return!!(i&&typeof i=="object"&&i.schemaVersion==="1.0"&&Array.isArray(i.floors))}function od(i){return!!(i&&typeof i=="object"&&!i.schemaVersion&&Array.isArray(i.rooms))}var jf={oak:"light_oak",walnut:"walnut",tile:"tile",stone:"stone"};function Qf(i="",t=""){let e=`${i} ${t}`.toLowerCase();return/master|主卧|主人房/.test(e)?"master_bedroom":/kid|child|儿童/.test(e)?"kids_room":/bed|卧|sleep/.test(e)?"bedroom":/bath|toilet|wc|卫|浴/.test(e)?"bathroom":/kitchen|厨/.test(e)?"kitchen":/dining|餐/.test(e)?"dining_room":/balcony|terrace|阳/.test(e)?"balcony":/study|office|书房/.test(e)?"study":/hall|entry|foyer|玄关|走廊|过道/.test(e)?"hallway":/living|main|studio|客|起居/.test(e)?"living_room":/storage|closet|储物|衣帽/.test(e)?"storage":/laundry|utility|洗衣/.test(e)?"laundry":"other"}function tp(i,t={}){if(rd(i))return structuredClone(i);if(!od(i))throw new Error("Unsupported floor plan format for migration");let e=Number.isFinite(i.wallHeight)?i.wallHeight:2.7,n=Array.isArray(i.levels)&&i.levels.length?i.levels:[{id:"floor_1",name:t.defaultFloorName||"\u4E00\u5C42",wallHeight:e}],s=n[0].id,r=n.map((a,c)=>{let l=Number.isFinite(a.wallHeight)?a.wallHeight:e,d=(i.rooms||[]).filter(x=>(x.level??s)===a.id).map(x=>({id:x.id,name:x.name||x.id,type:Qf(x.id,x.name),polygon:Array.isArray(x.polygon)?x.polygon:Bi(x.rect),floorMaterial:jf[x.floor]||x.floor||"light_oak",wallMaterial:"warm_white"})),f=new Set(d.map(x=>x.id)),h=(i.openings||[]).filter(x=>(x.level??s)===a.id).map((x,p)=>{let m=x.type==="window"?"window":x.type==="open"?"opening":"door",v=m==="window"?x.sill??.85:0,y=x.head??2.1;return{id:x.id||`${a.id}_${m}_${p+1}`,kind:m,subtype:m==="door"?"single":m==="window"?"standard":"open_passage",from:x.from,to:x.to,sillHeight:mt(v),height:mt(Math.max(.4,y-v))}}),u=(i.furniture||[]).filter(x=>(x.level??s)===a.id&&x.type!=="plant").map((x,p)=>{let m=In(x.type)||x.type,v=Wn(m),y={width:x.width??x.size?.[0]??v?.dimensions.width??.8,depth:x.depth??x.size?.[1]??v?.dimensions.depth??.6,height:x.height??v?.dimensions.height??.75};return{id:x.id||`${a.id}_${m}_${p+1}`,type:m,subtype:x.upper?"with_upper":v?.subtypes?.[0]||"standard",position:x.pos||x.position||[0,0],elevation:x.y??0,rotation:x.rot??0,dimensions:y,...x.color?{color:x.color}:{}}}),g=(i.lights||[]).filter(x=>!x.seasonal&&f.has(x.room)).map(x=>({id:x.id,name:x.name||x.id,kind:"light",subtype:x.type||"ceiling",roomId:x.room,position:x.pos,elevation:x.y??Math.max(1.8,l-.12),rotation:x.rot??0,...x.length?{length:x.length}:{},capabilities:Array.isArray(x.capabilities)?[...x.capabilities]:["brightness"]}));return{id:a.id,name:a.name||a.id,levelIndex:c,height:l,...Number.isFinite(i.interiorWallHeight)?{interiorWallHeight:Math.min(i.interiorWallHeight,l)}:{},rooms:d,walls:[],openings:h,furniture:u,deviceAnchors:g}});if(Number.isFinite(i.interiorWallHeight)){let a=Sn({floors:r});for(let[c,l]of r.entries()){let{walls:d,openings:f}=a.floors[c],h=new Set(d.filter(u=>u.kind==="interior").map(u=>u.id));for(let u of f){if(!h.has(u.wallId))continue;let g=mt(u.sillHeight+u.height);g>l.interiorWallHeight&&(l.interiorWallHeight=Math.min(g,l.height))}}}let o=i.metadata?.scaleCalibrated===!0&&i.metadata?.estimatedDimensions!==!0;return{schemaVersion:"1.0",id:(i.id||i.name||"home").toLowerCase().replace(/[^a-z0-9_.-]+/g,"_").replace(/^[^a-z0-9]+/,"")||"home",name:i.name||"Home",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south"},theme:t.theme||"natural",camera:{azimuth:i.camera?.azimuth??30,elevation:i.camera?.elevation??48,mode:"isometric"},floors:r,metadata:{source:"migrated_legacy_v1",scaleCalibrated:o,estimatedDimensions:!o,revision:1}}}function ad(i,t={}){if(rd(i))return structuredClone(i);if(od(i))return tp(i,t);throw new Error('Unrecognized floor plan format: expected schemaVersion "1.0" with floors[] or legacy rooms[]')}var ld=/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/,ep=/^#[0-9a-fA-F]{6}$/;function cd(i,t,e,n,s,r=null){return{severity:i,code:t,path:e,...r?{objectId:r}:{},message:n,suggestion:s}}function ki(i){return Array.isArray(i)&&i.length===2&&Number.isFinite(i[0])&&Number.isFinite(i[1])&&Math.abs(i[0])<=be.maxCoordinateAbs&&Math.abs(i[1])<=be.maxCoordinateAbs}function Mi(i){let t=[],e=(h,u,g,x,p)=>t.push(cd("error",h,u,g,x,p)),n=(h,u,g,x,p)=>t.push(cd("warning",h,u,g,x,p));if(!i||typeof i!="object"||Array.isArray(i))return e("INVALID_ROOT","$","Floor plan must be a JSON object.",'Provide a valid JSON object matching schemaVersion "1.0".'),co(t,null);if(i.schemaVersion!=="1.0"&&e("INVALID_SCHEMA_VERSION","$.schemaVersion",`Expected schemaVersion "${"1.0"}", got ${JSON.stringify(i.schemaVersion)}.`,`Set "schemaVersion": "${"1.0"}".`),(typeof i.id!="string"||!ld.test(i.id))&&e("INVALID_ID","$.id",`Invalid home id "${i.id}".`,"Use 1\u201364 alphanumeric, underscore, dot, or hyphen characters starting with a letter or digit."),i.units!=="m"&&e("INVALID_UNITS","$.units",`Units must be "m" (meters), got ${JSON.stringify(i.units)}.`,'Convert all dimensions and coordinates to meters and set "units": "m".'),i.theme!=null&&!Cl.includes(i.theme)&&e("INVALID_THEME","$.theme",`Unknown theme "${i.theme}".`,`Use one of: ${Cl.join(", ")}.`),!Array.isArray(i.floors)||i.floors.length===0)return e("MISSING_FLOORS","$.floors",'Plan must include at least one floor in "floors".',"Add at least one floor with id, name, height, and rooms."),co(t,null);i.floors.length>be.maxFloors&&e("LIMIT_EXCEEDED","$.floors",`Too many floors (${i.floors.length} > ${be.maxFloors}).`,`Keep floor count <= ${be.maxFloors}.`);let s=new Map,r=(h,u,g)=>typeof h!="string"||!ld.test(h)?(e("INVALID_ID",u,`${g} has invalid id ${JSON.stringify(h)}.`,"Provide a valid unique ID matching ^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$."),!1):s.has(h)?(e("DUPLICATE_ID",u,`Duplicate id "${h}" (already used at ${s.get(h)}).`,"Rename one of the objects so every ID is unique across the plan.",h),!1):(s.set(h,u),!0),o=0,a=0,c=0,l=0,d=0;for(let h=0;h<i.floors.length;h++){let u=i.floors[h],g=`$.floors[${h}]`;if(!u||typeof u!="object"){e("INVALID_FLOOR",g,"Floor entry must be an object.","Provide an object with id, name, height, and rooms.");continue}r(u.id,`${g}.id`,"Floor"),(typeof u.name!="string"||!u.name.trim())&&e("MISSING_NAME",`${g}.name`,`Floor "${u.id}" is missing a name.`,'Set a human-readable floor name (e.g. "\u4E00\u5C42" or "Ground Floor").',u.id),(!Number.isFinite(u.height)||u.height<be.minWallHeight||u.height>be.maxWallHeight)&&e("INVALID_FLOOR_HEIGHT",`${g}.height`,`Floor "${u.id}" height (${u.height}m) is outside valid range [${be.minWallHeight}, ${be.maxWallHeight}]m.`,"Set a realistic ceiling height in meters (typically 2.6\u20133.2m).",u.id);let x=Array.isArray(u.rooms)?u.rooms:[],p=Array.isArray(u.walls)?u.walls:[],m=Array.isArray(u.openings)?u.openings:[],v=Array.isArray(u.furniture)?u.furniture:[],y=Array.isArray(u.deviceAnchors)?u.deviceAnchors:[];o+=x.length,a+=p.length,c+=m.length,l+=v.length,d+=y.length,x.length===0&&n("EMPTY_FLOOR",`${g}.rooms`,`Floor "${u.id}" has no rooms yet.`,"Add at least one room polygon to this floor.",u.id);let b=new Set,M=[];for(let w=0;w<x.length;w++){let S=x[w],_=`${g}.rooms[${w}]`;if(!S||typeof S!="object"){e("INVALID_ROOM",_,"Room entry must be an object.","Provide a room with id, name, and polygon.");continue}if(r(S.id,`${_}.id`,"Room")&&b.add(S.id),(typeof S.name!="string"||!S.name.trim())&&e("MISSING_NAME",`${_}.name`,`Room "${S.id}" is missing a name.`,'Set a room name (e.g. "\u5BA2\u5385" or "Living Room").',S.id),S.type!=null&&!Rl.includes(S.type)&&n("UNKNOWN_ROOM_TYPE",`${_}.type`,`Room "${S.id}" has unrecognized type "${S.type}".`,`Use one of: ${Rl.join(", ")}.`,S.id),!Array.isArray(S.polygon)||S.polygon.length<3){e("INVALID_POLYGON",`${_}.polygon`,`Room "${S.id}" must have a polygon with at least 3 [x, z] points.`,"Provide polygon: [[x1,z1],[x2,z2],[x3,z3],...].",S.id);continue}if(S.polygon.length>be.maxPolygonVertices){e("LIMIT_EXCEEDED",`${_}.polygon`,`Room "${S.id}" polygon has ${S.polygon.length} vertices (max ${be.maxPolygonVertices}).`,"Simplify the room polygon.",S.id);continue}let A=S.polygon.findIndex(D=>!ki(D));if(A!==-1){e("INVALID_COORDINATE",`${_}.polygon[${A}]`,`Room "${S.id}" has invalid or out-of-range coordinate at vertex ${A}.`,`Use finite [x, z] meters within \xB1${be.maxCoordinateAbs}m.`,S.id);continue}let C=er(S.polygon);if(C.length<3){e("DEGENERATE_POLYGON",`${_}.polygon`,`Room "${S.id}" has fewer than 3 distinct vertices.`,"Remove duplicate points and specify a valid closed polygon.",S.id);continue}if(C.length<S.polygon.length&&n("DUPLICATE_VERTICES",`${_}.polygon`,`Room "${S.id}" contains consecutive duplicate vertices.`,"Run repair_plan or remove repeated vertices.",S.id),jh(C)){e("SELF_INTERSECTING_POLYGON",`${_}.polygon`,`Room "${S.id}" polygon is self-intersecting.`,"Order vertices cleanly around the room perimeter without crossing edges.",S.id);continue}let N=ao(C);if(N<.25){e("DEGENERATE_AREA",`${_}.polygon`,`Room "${S.id}" area is too small (${mt(N,3)} m\xB2).`,"Verify coordinates are in meters (not millimeters or centimeters) and check polygon vertices.",S.id);continue}N>400&&n("UNUSUAL_ROOM_SIZE",`${_}.polygon`,`Room "${S.id}" area is unusually large (${mt(N,1)} m\xB2).`,"Double-check units are in meters rather than millimeters or centimeters.",S.id),M.push({room:S,poly:C,path:_})}for(let w=0;w<M.length;w++)for(let S=w+1;S<M.length;S++)td(M[w].poly,M[S].poly,.02)&&e("OVERLAPPING_ROOMS",M[S].path,`Rooms "${M[w].room.id}" and "${M[S].room.id}" overlap in floor area.`,"Adjust room polygons so adjacent rooms share boundary edges without overlapping interiors.",M[S].room.id);for(let w=0;w<p.length;w++){let S=p[w],_=`${g}.walls[${w}]`;if(!S||typeof S!="object"){e("INVALID_WALL",_,"Wall entry must be an object.","Provide id, start, and end.");continue}if(r(S.id,`${_}.id`,"Wall"),!ki(S.start)||!ki(S.end)){e("INVALID_COORDINATE",_,`Wall "${S.id}" requires valid [x, z] start and end points.`,"Provide numeric [x, z] coordinates in meters.",S.id);continue}let A=sn(S.start,S.end);A<.05&&e("DEGENERATE_WALL",_,`Wall "${S.id}" is too short (${mt(A,3)}m).`,"Remove zero-length wall or verify start/end coordinates.",S.id),S.thickness!=null&&(!Number.isFinite(S.thickness)||S.thickness<be.minWallThickness||S.thickness>be.maxWallThickness)&&e("INVALID_WALL_THICKNESS",`${_}.thickness`,`Wall "${S.id}" thickness ${S.thickness}m is outside [${be.minWallThickness}, ${be.maxWallThickness}]m.`,"Use typical thickness 0.10\u20130.24m.",S.id),S.kind!=null&&!Il.includes(S.kind)&&e("INVALID_WALL_KIND",`${_}.kind`,`Wall "${S.id}" has unknown kind "${S.kind}".`,`Use one of: ${Il.join(", ")}.`,S.id)}for(let w=0;w<m.length;w++){let S=m[w],_=`${g}.openings[${w}]`;if(!S||typeof S!="object"){e("INVALID_OPENING",_,"Opening entry must be an object.","Provide id, kind, and either (wallId, offset, width) or (from, to).");continue}r(S.id,`${_}.id`,"Opening"),Pl.includes(S.kind)||e("INVALID_OPENING_KIND",`${_}.kind`,`Opening "${S.id}" has invalid kind "${S.kind}".`,`Use one of: ${Pl.join(", ")}.`,S.id),S.kind==="door"&&S.subtype&&!Ll.includes(S.subtype)&&n("UNKNOWN_SUBTYPE",`${_}.subtype`,`Door "${S.id}" has unknown subtype "${S.subtype}".`,`Use one of: ${Ll.join(", ")}.`,S.id),S.kind==="window"&&S.subtype&&!Nl.includes(S.subtype)&&n("UNKNOWN_SUBTYPE",`${_}.subtype`,`Window "${S.id}" has unknown subtype "${S.subtype}".`,`Use one of: ${Nl.join(", ")}.`,S.id),S.kind==="opening"&&S.subtype&&!Dl.includes(S.subtype)&&n("UNKNOWN_SUBTYPE",`${_}.subtype`,`Opening "${S.id}" has unknown subtype "${S.subtype}".`,`Use one of: ${Dl.join(", ")}.`,S.id);let A=typeof S.wallId=="string"&&Number.isFinite(S.offset)&&Number.isFinite(S.width),C=ki(S.from)&&ki(S.to);!A&&!C&&e("OPENING_LOCATION_MISSING",_,`Opening "${S.id}" must specify either (wallId, offset, width) or (from, to).`,'Provide "from": [x1,z1] and "to": [x2,z2] along a wall, or wallId + offset + width.',S.id)}for(let w=0;w<v.length;w++){let S=v[w],_=`${g}.furniture[${w}]`;if(!S||typeof S!="object"){e("INVALID_FURNITURE",_,"Furniture entry must be an object.","Provide id, type, and position.");continue}if(r(S.id,`${_}.id`,"Furniture"),In(S.type)||n("UNKNOWN_FURNITURE_TYPE",`${_}.type`,`Furniture "${S.id}" uses non-catalog type "${S.type}".`,"Call get_furniture_catalog to see supported parametric furniture types.",S.id),ki(S.position)||e("INVALID_COORDINATE",`${_}.position`,`Furniture "${S.id}" needs valid [x, z] position.`,"Provide [x, z] coordinates in meters inside its room.",S.id),S.roomId&&!b.has(S.roomId)&&e("UNKNOWN_ROOM_REF",`${_}.roomId`,`Furniture "${S.id}" references unknown room "${S.roomId}" on floor "${u.id}".`,`Use an existing room ID on floor "${u.id}" or omit roomId for automatic detection.`,S.id),S.color&&!ep.test(S.color)&&e("INVALID_COLOR",`${_}.color`,`Furniture "${S.id}" color "${S.color}" must be a 6-digit hex color.`,'Use "#rrggbb" format (e.g. "#efe6d5").',S.id),S.dimensions)for(let A of["width","depth","height"]){let C=S.dimensions[A];C!=null&&(!Number.isFinite(C)||C<=0||C>20)&&e("INVALID_DIMENSIONS",`${_}.dimensions.${A}`,`Furniture "${S.id}" ${A} (${C}m) is invalid.`,"Specify positive dimensions in meters.",S.id)}}for(let w=0;w<y.length;w++){let S=y[w],_=`${g}.deviceAnchors[${w}]`;if(!S||typeof S!="object"){e("INVALID_ANCHOR",_,"Device anchor must be an object.","Provide id, name, kind, roomId, position.");continue}r(S.id,`${_}.id`,"DeviceAnchor"),Fl.includes(S.kind)||e("INVALID_ANCHOR_KIND",`${_}.kind`,`DeviceAnchor "${S.id}" has invalid kind "${S.kind}".`,`Use one of: ${Fl.join(", ")}.`,S.id),b.has(S.roomId)||e("UNKNOWN_ROOM_REF",`${_}.roomId`,`DeviceAnchor "${S.id}" references unknown room "${S.roomId}".`,"Set roomId to a valid room on this floor.",S.id),ki(S.position)||e("INVALID_COORDINATE",`${_}.position`,`DeviceAnchor "${S.id}" needs valid [x, z] position.`,"Provide [x, z] meters.",S.id)}}o>be.maxRooms&&e("LIMIT_EXCEEDED","$.floors",`Total rooms (${o}) exceeds limit ${be.maxRooms}.`,"Reduce room count."),a>be.maxWalls&&e("LIMIT_EXCEEDED","$.floors",`Total explicit walls (${a}) exceeds limit ${be.maxWalls}.`,"Reduce explicit wall count."),c>be.maxOpenings&&e("LIMIT_EXCEEDED","$.floors",`Total openings (${c}) exceeds limit ${be.maxOpenings}.`,"Reduce opening count."),l>be.maxFurniture&&e("LIMIT_EXCEEDED","$.floors",`Total furniture (${l}) exceeds limit ${be.maxFurniture}.`,"Reduce furniture count."),d>be.maxDeviceAnchors&&e("LIMIT_EXCEEDED","$.floors",`Total device anchors (${d}) exceeds limit ${be.maxDeviceAnchors}.`,"Reduce anchor count.");let f=null;try{f=Sn(i)}catch(h){return e("NORMALIZATION_FAILED","$",`Could not build geometric model: ${h.message}`,"Fix structural errors above first."),co(t,null)}for(let h=0;h<f.floors.length;h++){let u=f.floors[h],g=`$.floors[${h}]`,x=new Map(u.walls.map(v=>[v.id,v])),p=new Map(u.rooms.map(v=>[v.id,v])),m=new Map;for(let v=0;v<u.openings.length;v++){let y=u.openings[v],b=`${g}.openings[${v}]`;if(!y.hostAttached||!y.wallId||!x.has(y.wallId)){e("OPENING_ORPHANED",b,`Opening "${y.id}" does not lie on any wall on floor "${u.id}".`,'Move opening "from"/"to" coordinates onto an existing room boundary or wall, or run repair_plan to snap it.',y.id);continue}let M=x.get(y.wallId);y.width<.3&&e("OPENING_TOO_NARROW",b,`Opening "${y.id}" width (${y.width}m) is smaller than 0.3m.`,"Increase width to realistic dimensions (doors ~0.8\u20131.8m, windows ~0.6\u20133.0m).",y.id),(y.offset<-.02||y.offset+y.width>M.length+.02)&&e("OPENING_OUT_OF_WALL",b,`Opening "${y.id}" ([${y.offset}, ${mt(y.offset+y.width)}]m) extends past host wall "${M.id}" (length ${M.length}m).`,`Adjust offset and width so 0 <= offset and offset + width <= ${M.length}.`,y.id);let w=y.sillHeight+y.height;w>M.height+.05&&e("OPENING_EXCEEDS_WALL_HEIGHT",b,`Opening "${y.id}" top (${mt(w)}m = sill ${y.sillHeight}m + height ${y.height}m) exceeds wall height (${M.height}m).`,`Reduce opening height or sillHeight so sillHeight + height <= ${M.height}m.`,y.id),m.has(M.id)||m.set(M.id,[]),m.get(M.id).push({o:y,oPath:b})}for(let[v,y]of m){y.sort((b,M)=>b.o.offset-M.o.offset);for(let b=0;b<y.length-1;b++){let M=y[b],w=y[b+1];M.o.offset+M.o.width>w.o.offset+.02&&e("OVERLAPPING_OPENINGS",w.oPath,`Openings "${M.o.id}" and "${w.o.id}" overlap on wall "${v}".`,"Separate their positions or adjust their widths so they do not intersect.",w.o.id)}}for(let v=0;v<u.furniture.length;v++){let y=u.furniture[v],b=`${g}.furniture[${v}]`,M=Wn(y.type),w=y.roomId?p.get(y.roomId):u.rooms.find(C=>He(y.position,C.polygon,!0,.05));if(!w){e("FURNITURE_OUT_OF_BOUNDS",b,`Furniture "${y.id}" at [${y.position[0]}, ${y.position[1]}] is outside all rooms on floor "${u.id}".`,"Move the furniture inside its target room polygon or run repair_plan.",y.id);continue}let S=M?.mount==="wall"||M?.mount==="wall_or_surface"?.16:.08;if(!He(y.position,w.polygon,!0,S)){e("FURNITURE_OUTSIDE_ASSIGNED_ROOM",b,`Furniture "${y.id}" center [${y.position[0]}, ${y.position[1]}] lies outside assigned room "${w.id}".`,`Move "${y.id}" inside room "${w.id}" or update its roomId.`,y.id);continue}let A=ed(y.position,y.dimensions.width,y.dimensions.depth,y.rotation).filter(C=>!He(C,w.polygon,!0,.12)).length;A>0&&n("FURNITURE_PROTRUDES_WALL",b,`Furniture "${y.id}" (${y.dimensions.width}\xD7${y.dimensions.depth}m) extends slightly beyond room "${w.id}" boundary (${A}/4 corners).`,`Nudge "${y.id}" inward from the wall or reduce its dimensions.`,y.id)}for(let v=0;v<u.deviceAnchors.length;v++){let y=u.deviceAnchors[v],b=p.get(y.roomId);b&&!He(y.position,b.polygon,!0,.15)&&n("ANCHOR_OUTSIDE_ROOM",`${g}.deviceAnchors[${v}]`,`DeviceAnchor "${y.id}" at [${y.position[0]}, ${y.position[1]}] is outside room "${b.id}".`,`Move anchor inside room "${b.id}" or update roomId.`,y.id)}}return co(t,f)}function co(i,t){let e=i.filter(s=>s.severity==="error"),n=i.filter(s=>s.severity==="warning");return{valid:e.length===0,errorCount:e.length,warningCount:n.length,errors:e,warnings:n,issues:i,stats:t?{floors:t.floors.length,rooms:t.floors.reduce((s,r)=>s+r.rooms.length,0),walls:t.floors.reduce((s,r)=>s+r.walls.length,0),sharedWalls:t.floors.reduce((s,r)=>s+r.walls.filter(o=>o.rooms.length>1).length,0),openings:t.floors.reduce((s,r)=>s+r.openings.length,0),furniture:t.floors.reduce((s,r)=>s+r.furniture.length,0),deviceAnchors:t.floors.reduce((s,r)=>s+r.deviceAnchors.length,0),totalAreaM2:t.totalArea}:null,normalized:t}}var np=new Set(["__proto__","constructor","prototype"]);function nr(i,t=0){if(t>24)throw new Error("Input nesting depth exceeds maximum allowed limit (24).");if(i===null||typeof i!="object")return i;if(Array.isArray(i))return i.map(n=>nr(n,t+1));let e={};for(let[n,s]of Object.entries(i))np.has(n)||n==="link"||n==="tuya"||n==="stream"||n==="bindings"||(e[n]=nr(s,t+1));return e}function ip(i,t={}){if(typeof i!="string")throw new Error("JSON input must be a string.");let e=new TextEncoder().encode(i).length,n=t.maxBytes??be.maxFileBytes;if(e>n)throw new Error(`JSON file size (${e} bytes) exceeds limit (${n} bytes).`);let s;try{s=JSON.parse(i)}catch(c){throw new SyntaxError(`Invalid JSON syntax: ${c.message}`,{cause:c})}let r=nr(s),o=t.migrateLegacy!==!1?ad(r):r,a=Mi(o);return{plan:o,validation:a}}function sp(i,{indent:t=2}={}){return JSON.stringify(i,null,t)+`
`}function rp(i){let t=Mi(nr(i));if(!t.valid)throw Error("Invalid v1 floor plan: "+t.errors.map(o=>o.message).join("; "));let e=t.normalized,n=e.floors.map(o=>({id:o.id,name:o.name,wallHeight:o.height,elevation:o.elevation,bounds:o.bounds})),s=e.floors.flatMap(o=>o.rooms.map(a=>({id:a.id,name:a.name,level:o.id,x:a.bounds.minX,z:a.bounds.minZ,w:a.bounds.width,d:a.bounds.depth,floor:a.floorMaterial}))),r=e.floors.flatMap(o=>(o.deviceAnchors||[]).filter(a=>a.kind==="light").map(a=>({id:a.id,name:a.name||a.id,room:a.roomId,type:a.subtype||"ceiling",pos:a.position,y:a.elevation,rot:a.rotation??0,level:o.id,outlet:!1,capabilities:[...new Set([...a.capabilities||[],"brightness"])]})));return{name:e.name,levels:n,rooms:s,lights:r,furniture:e.floors.flatMap(o=>o.furniture),bounds:e.bounds,v1:e}}function zl({model:i,demo:t=!1,initialBrightness:e}){let n=new Set,s=Object.create(null);for(let o of i.lights){let a=t?e?.get(o.id):void 0;s[o.id]={available:t,on:a!==void 0,dimmable:t,color:o.color??null,brightness:a??.8,temp:3e3}}function r(o,a){if(s[o]){Object.assign(s[o],a);for(let c of n)c({type:"light",id:o})}}return{state:{lights:s,festive:!1},on(o){return n.add(o),()=>n.delete(o)},update:r,simulate(o,a){!t||!s[o]||a!==void 0&&(!Number.isInteger(a)||a<1||a>100)||r(o,a===void 0?{on:!s[o].on}:{on:!0,brightness:a/100})}}}function Vl({model:i,links:t,demo:e},n,s){let r=new Set;return i.lights.filter(o=>{if(n&&o.level&&o.level!==n||s&&o.room!==s)return!1;if(e)return!0;let a=t.get(o.id);return!a||r.has(a)?!1:(r.add(a),!0)})}var hd=Object.freeze({available:!1,on:!1,brightness:1,dimmable:!1,temp:3e3,color:null});function op(i){return i?.available!==!0||typeof i.on!="boolean"?hd:{available:!0,on:i.on,dimmable:i.dimmable===!0,brightness:Number.isFinite(i.brightness)?Math.max(0,Math.min(1,i.brightness)):1,temp:Number.isFinite(i.temp)&&i.temp>0?i.temp:3e3,color:typeof i.color=="string"&&/^#[0-9a-f]{6}$/i.test(i.color)?i.color:null}}function Hl(i,t){return i?.available!==!0||typeof i.on!="boolean"?null:t===void 0?{on:!i.on}:i.dimmable!==!0||!Number.isInteger(t)||t<1||t>100?null:{on:!0,brightness:t/100}}function ap(i,t,e=()=>{}){let{model:n,demo:s=!1}=i,r=zl(i),o=new Map,a=new Map,c=new Set,l=!1,d;if(!s)for(let{id:v}of n.lights){let y=i.links?.get(v);if(y!==void 0){if(typeof y!="string"||!y)throw Error("Invalid device key for "+v);o.set(v,y),a.has(y)||a.set(y,[]),a.get(y).push(v)}}let f={model:n,demo:s,links:o},h=v=>c.has(o.get(v));function u(v){let y=a.get(v);if(!y)return!1;let b=op(t.read(v)),M=!1;for(let w of y){let S=r.state.lights[w];Object.keys(b).some(_=>S[_]!==b[_])&&(r.update(w,b),M=!0)}return M}function g(v){if(l)return!1;let y=!1;if(v!==void 0)y=u(v);else for(let b of a.keys())y=u(b)||y;return y&&e(),y}async function x(v,y){if(l)return!1;if(s)return Hl(r.state.lights[v],y)?(r.simulate(v,y),e(),!0):!1;let b=o.get(v);if(!b||c.has(b))return!1;let M=Hl(t.read(b),y);if(!M)return!1;c.add(b);try{return e(),l?!1:await t.write(b,M)!==!1}finally{c.delete(b),l||e()}}function p(v,y,b=!1){return Vl(f,v,y).map(({id:M,name:w})=>{let S=r.state.lights[M];return{id:M,name:w||M,on:S.on,percent:S.on?Math.max(1,Math.round(S.brightness*100)):0,available:!l&&S.available,dimmable:S.dimmable,busy:b||h(M)}})}function m(){l||(l=!0,c.clear(),d?.())}if(a.size){for(let v of a.keys())u(v);d=t.subscribe?.(g)}return{store:r,sync:g,send:x,controls:p,isBusy:h,dispose:m}}function wv(i,t={}){let e=structuredClone(i),n=[],s=t.snapTolerance??.03;e.schemaVersion||(e.schemaVersion="1.0",n.push({action:"set_schema_version",detail:`Set schemaVersion to "${"1.0"}".`})),e.units||(e.units="m",n.push({action:"set_units",detail:'Set units to "m".'})),e.id||(e.id="home",n.push({action:"set_id",detail:'Assigned default home id "home".'}));let r=new Set,o=(c,l)=>{let d=typeof c.id=="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/.test(c.id)?c.id:l;if(!r.has(d)){r.add(d),c.id!==d&&(n.push({action:"fix_id",from:c.id,to:d}),c.id=d);return}let f=2;for(;r.has(`${d}_${f}`);)f++;let h=`${d}_${f}`;r.add(h),n.push({action:"deduplicate_id",from:c.id,to:h}),c.id=h};for(let c=0;c<(e.floors||[]).length;c++){let l=e.floors[c];o(l,`floor_${c+1}`),(!Number.isFinite(l.height)||l.height<1.5||l.height>10)&&(l.height=2.8,n.push({action:"fix_floor_height",objectId:l.id,detail:"Reset invalid floor height to 2.8m."})),l.rooms=Array.isArray(l.rooms)?l.rooms:[],l.walls=Array.isArray(l.walls)?l.walls:[],l.openings=Array.isArray(l.openings)?l.openings:[],l.furniture=Array.isArray(l.furniture)?l.furniture:[],l.deviceAnchors=Array.isArray(l.deviceAnchors)?l.deviceAnchors:[];let d=[],f=[],h=(x,p)=>{for(let v of p)if(Math.abs(x-v)<=s)return v;let m=mt(x,3);return p.push(m),m};for(let x=0;x<l.rooms.length;x++){let p=l.rooms[x];if(o(p,`room_${x+1}`),p.name||(p.name=p.id,n.push({action:"set_room_name",objectId:p.id})),Array.isArray(p.polygon)&&p.polygon.length>=3){let m=JSON.stringify(p.polygon),y=er(p.polygon).map(([M,w])=>[h(M,d),h(w,f)]),b=lo(y);JSON.stringify(b)!==m&&(p.polygon=b,n.push({action:"normalize_polygon",objectId:p.id,detail:"Cleaned duplicate vertices, snapped micro-gaps (<=3cm), and normalized winding."}))}}for(let x=0;x<l.walls.length;x++)o(l.walls[x],`wall_${x+1}`);let u=Sn(e).floors[c];for(let x=0;x<l.openings.length;x++){let p=l.openings[x];o(p,`${p.kind||"opening"}_${x+1}`);let m=p.wallId?u.walls.find(v=>v.id===p.wallId):null;if(!m&&Array.isArray(p.from)&&Array.isArray(p.to)){let v=[(p.from[0]+p.to[0])/2,(p.from[1]+p.to[1])/2],y=null,b=.35;for(let M of u.walls){let w=bn(v,M.start,M.end);w.distance<b&&(b=w.distance,y=M)}if(y){m=y;let M=bn(p.from,y.start,y.end),w=bn(p.to,y.start,y.end),S=Math.min(M.along,w.along),_=Math.max(M.along,w.along),A=(y.end[0]-y.start[0])/y.length,C=(y.end[1]-y.start[1])/y.length;p.wallId=y.id,p.offset=mt(Math.max(0,S)),p.width=mt(Math.max(.4,Math.min(y.length-p.offset,_-S||sn(p.from,p.to)))),p.from=[mt(y.start[0]+A*p.offset),mt(y.start[1]+C*p.offset)],p.to=[mt(y.start[0]+A*(p.offset+p.width)),mt(y.start[1]+C*(p.offset+p.width))],n.push({action:"snap_opening_to_wall",objectId:p.id,wallId:y.id})}}if(m){let v=p.sillHeight??(p.kind==="window"?.85:0),y=p.height??(p.kind==="window"?1.4:2.1);if(v+y>m.height){let b=mt(Math.max(.4,m.height-v-.05));p.height=b,n.push({action:"clamp_opening_height",objectId:p.id,height:b})}if(Number.isFinite(p.offset)&&Number.isFinite(p.width)&&p.offset+p.width>m.length){p.offset=mt(Math.max(0,Math.min(p.offset,m.length-.4))),p.width=mt(Math.max(.4,Math.min(p.width,m.length-p.offset)));let b=(m.end[0]-m.start[0])/m.length,M=(m.end[1]-m.start[1])/m.length;p.from=[mt(m.start[0]+b*p.offset),mt(m.start[1]+M*p.offset)],p.to=[mt(m.start[0]+b*(p.offset+p.width)),mt(m.start[1]+M*(p.offset+p.width))],n.push({action:"clamp_opening_width",objectId:p.id,offset:p.offset,width:p.width})}}}let g=new Map(l.rooms.map(x=>[x.id,x]));for(let x=0;x<l.furniture.length;x++){let p=l.furniture[x];if(o(p,`furn_${x+1}`),!Array.isArray(p.position))continue;let m=p.roomId?g.get(p.roomId):null;if(m||(m=l.rooms.find(v=>He(p.position,v.polygon,!0,.05)),m&&(p.roomId=m.id,n.push({action:"assign_furniture_room",objectId:p.id,roomId:m.id}))),!m&&l.rooms.length&&(m=l.rooms.reduce((v,y)=>sn(p.position,ai(y.polygon))<sn(p.position,ai(v.polygon))?y:v),p.roomId=m.id,n.push({action:"assign_nearest_room",objectId:p.id,roomId:m.id})),m&&!He(p.position,m.polygon,!0,.05)){let v=nd(p.position,m.polygon,.25);n.push({action:"nudge_furniture_inside",objectId:p.id,from:p.position,to:v}),p.position=v}}for(let x=0;x<l.deviceAnchors.length;x++)o(l.deviceAnchors[x],`anchor_${x+1}`)}let a=Mi(e);return{plan:e,repairs:n,repairCount:n.length,validation:a}}function zi(i,t){if(!i.floors?.length)throw new Error("Plan has no floors. Call add_floor first.");if(!t)return i.floors[0];let e=i.floors.find(n=>n.id===t);if(!e)throw new Error(`Unknown floorId "${t}". Available floors: ${i.floors.map(n=>n.id).join(", ")}`);return e}function rn(i,t){for(let e=0;e<i.floors.length;e++){let n=i.floors[e];if(n.id===t)return{kind:"floor",floor:n,floorIndex:e,item:n};for(let[s,r]of[["rooms","room"],["walls","wall"],["openings","opening"],["furniture","furniture"],["deviceAnchors","deviceAnchor"]]){let o=n[s]||[],a=o.findIndex(c=>c.id===t);if(a!==-1)return{kind:r,floor:n,floorIndex:e,list:o,index:a,item:o[a]}}}return null}function as(i){return i.rooms||=[],i.walls||=[],i.openings||=[],i.furniture||=[],i.deviceAnchors||=[],i}function ls(i,t){let e=new Set([i.id]);for(let s of i.floors||[]){e.add(s.id);for(let r of["rooms","walls","openings","furniture","deviceAnchors"])for(let o of s[r]||[])e.add(o.id)}if(!e.has(t))return t;let n=2;for(;e.has(`${t}_${n}`);)n++;return`${t}_${n}`}function lp(i,t){if(!t||typeof t!="object"||typeof t.op!="string")throw new Error('Each operation must be an object with an "op" string.');switch(t.op){case"add_floor":{let e=t.id||ls(i,`floor_${(i.floors?.length||0)+1}`);if(rn(i,e))throw new Error(`Floor id "${e}" already exists.`);let n={id:e,name:t.name||`Floor ${(i.floors?.length||0)+1}`,levelIndex:t.levelIndex??(i.floors?.length||0),height:t.height??2.8,...t.interiorWallHeight!=null?{interiorWallHeight:t.interiorWallHeight}:{},...t.haFloorId?{haFloorId:t.haFloorId}:{},rooms:[],walls:[],openings:[],furniture:[],deviceAnchors:[]};return i.floors.push(n),{op:t.op,objectId:e}}case"add_room":{let e=as(zi(i,t.floorId)),n=t.id||ls(i,t.type||"room");if(rn(i,n))throw new Error(`Object id "${n}" already exists.`);let s=Array.isArray(t.polygon)?t.polygon:Array.isArray(t.rect)?Bi(t.rect):null;if(!s||s.length<3)throw new Error(`add_room "${n}" requires polygon (at least 3 [x,z] points) or rect [x,z,w,d].`);let r={id:n,name:t.name||n,type:t.type||"other",polygon:s,floorMaterial:t.floorMaterial||"light_oak",wallMaterial:t.wallMaterial||"warm_white",...t.ceilingHeight!=null?{ceilingHeight:t.ceilingHeight}:{},...t.openSides?{openSides:t.openSides}:{},...t.haAreaId?{haAreaId:t.haAreaId}:{},...t.aliases?{aliases:t.aliases}:{},...t.confidence!=null?{confidence:t.confidence}:{},...t.estimated!=null?{estimated:t.estimated}:{},...t.uncertain!=null?{uncertain:t.uncertain}:{},...t.notes?{notes:t.notes}:{}};return e.rooms.push(r),{op:t.op,floorId:e.id,objectId:n}}case"update_room":{let e=rn(i,t.roomId||t.id);if(!e||e.kind!=="room")throw new Error(`Room "${t.roomId||t.id}" not found.`);let n=t.patch||t,s=e.item;for(let r of["name","type","floorMaterial","wallMaterial","ceilingHeight","openSides","haAreaId","aliases","confidence","estimated","uncertain","notes"])n[r]!==void 0&&(s[r]=n[r]);return Array.isArray(n.polygon)?s.polygon=n.polygon:Array.isArray(n.rect)&&(s.polygon=Bi(n.rect)),{op:t.op,floorId:e.floor.id,objectId:s.id}}case"expand_room":{let e=rn(i,t.roomId||t.id);if(!e||e.kind!=="room")throw new Error(`Room "${t.roomId||t.id}" not found.`);let n=e.item,s=t.direction,r=Number(t.delta??t.amount);if(!["east","west","north","south"].includes(s)||!Number.isFinite(r))throw new Error("expand_room requires direction (east|west|north|south) and numeric delta (meters).");let o=$n(n.polygon),a=.04,c=s==="east"?o.maxX:s==="west"?o.minX:s==="south"?o.maxZ:o.minZ,l=s==="east"||s==="west"?0:1,f=mt(c+(s==="east"||s==="south"?1:-1)*r),h=u=>{if(Math.abs(u[l]-c)<=a){let g=[...u];return g[l]=f,g}return u};if(n.polygon=n.polygon.map(h),t.adjustAdjacent!==!1){for(let u of e.floor.rooms){if(u.id===n.id)continue;let g=$n(u.polygon);(l===0?Math.min(o.maxZ,g.maxZ)-Math.max(o.minZ,g.minZ)>.05:Math.min(o.maxX,g.maxX)-Math.max(o.minX,g.minX)>.05)&&(u.polygon=u.polygon.map(p=>{let m=p[1-l];if((l===0?m>=o.minZ-a&&m<=o.maxZ+a:m>=o.minX-a&&m<=o.maxX+a)&&Math.abs(p[l]-c)<=a){let y=[...p];return y[l]=f,y}return p}))}for(let u of e.floor.openings||[])Array.isArray(u.from)&&Array.isArray(u.to)&&Math.abs(u.from[l]-c)<=a&&Math.abs(u.to[l]-c)<=a&&(u.from=[...u.from],u.to=[...u.to],u.from[l]=f,u.to[l]=f,delete u.wallId,delete u.offset)}return{op:t.op,floorId:e.floor.id,objectId:n.id,direction:s,delta:r,newEdge:f}}case"add_wall":{let e=as(zi(i,t.floorId)),n=t.id||ls(i,"wall");if(rn(i,n))throw new Error(`Wall id "${n}" already exists.`);if(!Array.isArray(t.start)||!Array.isArray(t.end))throw new Error(`add_wall "${n}" requires start [x,z] and end [x,z].`);let s={id:n,start:t.start,end:t.end,thickness:t.thickness??(t.kind==="exterior"?.2:t.kind==="load_bearing"?.24:.12),...t.height!=null?{height:t.height}:{},kind:t.kind||"partition",material:t.material||"warm_white",...t.rooms?{rooms:t.rooms}:{},...t.confidence!=null?{confidence:t.confidence}:{},...t.uncertain!=null?{uncertain:t.uncertain}:{},...t.notes?{notes:t.notes}:{}};return e.walls.push(s),{op:t.op,floorId:e.id,objectId:n}}case"update_wall":{let e=rn(i,t.wallId||t.id),n=t.patch||t;if(e&&e.kind==="wall"){let r=e.item;for(let o of["start","end","thickness","height","kind","material","rooms","confidence","estimated","uncertain","notes"])n[o]!==void 0&&(r[o]=n[o]);return{op:t.op,floorId:e.floor.id,objectId:r.id}}let s=Sn(i);for(let r=0;r<s.floors.length;r++){let o=s.floors[r].walls.find(a=>a.id===(t.wallId||t.id));if(o){let a=as(i.floors[r]),c={id:o.id,start:n.start||o.start,end:n.end||o.end,thickness:n.thickness??o.thickness,height:n.height??o.height,kind:n.kind??o.kind,material:n.material??o.material,rooms:o.rooms,...n.confidence!=null?{confidence:n.confidence}:{},...n.uncertain!=null?{uncertain:n.uncertain}:{},...n.notes!=null?{notes:n.notes}:{}};return a.walls.push(c),{op:t.op,floorId:a.id,objectId:c.id}}}throw new Error(`Wall "${t.wallId||t.id}" not found.`)}case"add_door":case"add_window":case"add_opening":{let e=as(zi(i,t.floorId)),n=t.op==="add_door"?"door":t.op==="add_window"?"window":t.kind||"opening",s=t.id||ls(i,n);if(rn(i,s))throw new Error(`Opening id "${s}" already exists.`);let r={id:s,kind:n,subtype:t.subtype||(n==="door"?"single":n==="window"?"standard":"open_passage"),...t.wallId?{wallId:t.wallId}:{},...t.offset!=null?{offset:t.offset}:{},...t.width!=null?{width:t.width}:{},...t.from?{from:t.from}:{},...t.to?{to:t.to}:{},...t.sillHeight!=null?{sillHeight:t.sillHeight}:{},...t.height!=null?{height:t.height}:{},...t.swing?{swing:t.swing}:{},...t.bayDepth!=null?{bayDepth:t.bayDepth}:{},...t.material?{material:t.material}:{},...t.confidence!=null?{confidence:t.confidence}:{},...t.estimated!=null?{estimated:t.estimated}:{},...t.uncertain!=null?{uncertain:t.uncertain}:{},...t.notes?{notes:t.notes}:{}};return e.openings.push(r),{op:t.op,floorId:e.id,objectId:s}}case"update_opening":{let e=rn(i,t.openingId||t.id);if(!e||e.kind!=="opening")throw new Error(`Opening "${t.openingId||t.id}" not found.`);let n=t.patch||t,s=e.item;for(let r of["kind","subtype","wallId","offset","width","from","to","sillHeight","height","swing","bayDepth","material","confidence","estimated","uncertain","notes"])n[r]!==void 0&&(s[r]=n[r]);return{op:t.op,floorId:e.floor.id,objectId:s.id}}case"add_furniture":{let e=as(zi(i,t.floorId)),n=In(t.type)||t.type,s=Wn(n),r=t.id||ls(i,n||"furniture");if(rn(i,r))throw new Error(`Furniture id "${r}" already exists.`);if(!Array.isArray(t.position)||t.position.length!==2)throw new Error(`add_furniture "${r}" requires position: [x, z].`);let o={id:r,type:n,...t.subtype?{subtype:t.subtype}:s?.subtypes?.[0]?{subtype:s.subtypes[0]}:{},...t.name?{name:t.name}:{},...t.roomId?{roomId:t.roomId}:{},position:[mt(t.position[0]),mt(t.position[1])],...t.elevation!=null?{elevation:t.elevation}:{},rotation:t.rotation??0,dimensions:{width:t.dimensions?.width??t.width??s?.dimensions.width??.8,depth:t.dimensions?.depth??t.depth??s?.dimensions.depth??.6,height:t.dimensions?.height??t.height??s?.dimensions.height??.75},...t.material?{material:t.material}:{},...t.color?{color:t.color}:{},...t.deviceAnchorId?{deviceAnchorId:t.deviceAnchorId}:{},...t.tags?{tags:t.tags}:{},...t.confidence!=null?{confidence:t.confidence}:{},...t.estimated!=null?{estimated:t.estimated}:{},...t.uncertain!=null?{uncertain:t.uncertain}:{},...t.notes?{notes:t.notes}:{}};return e.furniture.push(o),{op:t.op,floorId:e.id,objectId:r}}case"move_furniture":{let e=rn(i,t.furnitureId||t.id);if(!e||e.kind!=="furniture")throw new Error(`Furniture "${t.furnitureId||t.id}" not found.`);if(Array.isArray(t.position)&&t.position.length===2)e.item.position=[mt(t.position[0]),mt(t.position[1])];else if(Array.isArray(t.delta)&&t.delta.length===2)e.item.position=[mt(e.item.position[0]+t.delta[0]),mt(e.item.position[1]+t.delta[1])];else throw new Error("move_furniture requires position [x,z] or delta [dx,dz].");return t.elevation!=null&&(e.item.elevation=t.elevation),t.roomId!==void 0&&(e.item.roomId=t.roomId),{op:t.op,floorId:e.floor.id,objectId:e.item.id,position:e.item.position}}case"resize_furniture":{let e=rn(i,t.furnitureId||t.id);if(!e||e.kind!=="furniture")throw new Error(`Furniture "${t.furnitureId||t.id}" not found.`);e.item.dimensions||={};let n=t.dimensions||t;for(let s of["width","depth","height"])Number.isFinite(n[s])&&(e.item.dimensions[s]=mt(n[s]));return{op:t.op,floorId:e.floor.id,objectId:e.item.id,dimensions:e.item.dimensions}}case"rotate_furniture":{let e=rn(i,t.furnitureId||t.id);if(!e||e.kind!=="furniture")throw new Error(`Furniture "${t.furnitureId||t.id}" not found.`);if(Number.isFinite(t.rotation))e.item.rotation=(t.rotation%360+360)%360;else if(Number.isFinite(t.delta))e.item.rotation=(((e.item.rotation||0)+t.delta)%360+360)%360;else throw new Error("rotate_furniture requires numeric rotation or delta (degrees).");return{op:t.op,floorId:e.floor.id,objectId:e.item.id,rotation:e.item.rotation}}case"update_furniture":{let e=rn(i,t.furnitureId||t.id);if(!e||e.kind!=="furniture")throw new Error(`Furniture "${t.furnitureId||t.id}" not found.`);let n=t.patch||t;for(let s of["type","subtype","name","roomId","position","elevation","rotation","dimensions","material","color","deviceAnchorId","tags","confidence","estimated","uncertain","notes"])n[s]!==void 0&&(e.item[s]=n[s]);return{op:t.op,floorId:e.floor.id,objectId:e.item.id}}case"clear_furniture":{let e=0,n=t.floorId?[zi(i,t.floorId)]:i.floors;for(let s of n){let r=(s.furniture||[]).length;s.furniture=(s.furniture||[]).filter(o=>t.roomId&&o.roomId!==t.roomId?!0:t.decorativeOnly?!(Kh.has(o.type)||Array.isArray(o.tags)&&o.tags.includes("decorative")):!!(Array.isArray(t.types)&&t.types.length&&!t.types.includes(o.type))),e+=r-s.furniture.length}return{op:t.op,removedCount:e}}case"add_device_anchor":{let e=as(zi(i,t.floorId)),n=t.id||ls(i,`${t.roomId||"dev"}_${t.kind||"light"}`);if(rn(i,n))throw new Error(`DeviceAnchor id "${n}" already exists.`);let s={id:n,name:t.name||n,kind:t.kind||"light",subtype:t.subtype||(t.kind==="light"?"ceiling":"standard"),roomId:t.roomId,position:t.position,...t.elevation!=null?{elevation:t.elevation}:{},...t.rotation!=null?{rotation:t.rotation}:{},...t.length!=null?{length:t.length}:{},...t.capabilities?{capabilities:t.capabilities}:{},...t.suggestedHaEntityId?{suggestedHaEntityId:t.suggestedHaEntityId}:{},...t.notes?{notes:t.notes}:{}};return e.deviceAnchors.push(s),{op:t.op,floorId:e.id,objectId:n}}case"set_floor_material":{if(!t.material)throw new Error("set_floor_material requires material id.");let e=0,n=t.floorId?[zi(i,t.floorId)]:i.floors;for(let s of n)for(let r of s.rooms||[])t.roomId&&r.id!==t.roomId||Array.isArray(t.roomTypes)&&t.roomTypes.length&&!t.roomTypes.includes(r.type)||(r.floorMaterial=t.material,e++);return{op:t.op,updatedRooms:e,material:t.material}}case"set_theme":return i.theme=t.theme,{op:t.op,theme:t.theme};case"calibrate_scale":{let e=Number(t.factor),n=t.description||"Manual scale calibration";if(!Number.isFinite(e)&&t.wallId&&Number.isFinite(t.realLengthMeters)){let r=Sn(i),o=null;for(let a of r.floors)if(o=a.walls.find(c=>c.id===t.wallId),o)break;if(!o||o.length<=.01)throw new Error(`Wall "${t.wallId}" not found for calibration.`);e=t.realLengthMeters/o.length,n=`Wall ${t.wallId} calibrated to ${t.realLengthMeters}m`}else!Number.isFinite(e)&&Number.isFinite(t.currentLengthMeters)&&Number.isFinite(t.realLengthMeters)&&(e=t.realLengthMeters/t.currentLengthMeters);if(!Number.isFinite(e)||e<=.05||e>20)throw new Error(`Invalid scale calibration factor: ${e}.`);let s=[0,0];for(let r of i.floors){for(let o of r.rooms||[])o.polygon=o.polygon.map(a=>bi(a,e,s));for(let o of r.walls||[])o.start=bi(o.start,e,s),o.end=bi(o.end,e,s);for(let o of r.openings||[])Array.isArray(o.from)&&(o.from=bi(o.from,e,s)),Array.isArray(o.to)&&(o.to=bi(o.to,e,s)),Number.isFinite(o.offset)&&(o.offset=mt(o.offset*e)),Number.isFinite(o.width)&&(o.width=mt(o.width*e));for(let o of r.furniture||[])o.position=bi(o.position,e,s);for(let o of r.deviceAnchors||[])o.position=bi(o.position,e,s)}return i.metadata={...i.metadata||{},scaleCalibrated:!0,estimatedDimensions:!1,scaleReference:{description:n,...t.wallId?{wallId:t.wallId}:{},...Number.isFinite(t.realLengthMeters)?{measuredMeters:t.realLengthMeters}:{}}},{op:t.op,factor:mt(e,5)}}case"remove_object":{let e=t.objectId||t.id,n=rn(i,e);if(!n)throw new Error(`Object "${e}" not found.`);if(n.kind==="floor"){if(i.floors.length<=1)throw new Error("Cannot remove the only floor in the plan.");i.floors.splice(n.floorIndex,1)}else n.list.splice(n.index,1);return{op:t.op,removedKind:n.kind,objectId:e}}default:throw new Error(`Unsupported operation "${t.op}".`)}}function Pv(i,t,e={}){let{dryRun:n=!1,expectedRevision:s=null,strictValidation:r=!1}=e,o=i?.metadata?.revision??0;if(s!=null&&o!==s)return{ok:!1,error:{code:"REVISION_CONFLICT",message:`Expected revision ${s}, but current revision is ${o}.`,suggestion:"Fetch the latest plan with get_plan or get_plan_summary and retry with the updated revision."},currentRevision:o};if(!Array.isArray(t)||t.length===0)return{ok:!1,error:{code:"EMPTY_OPERATIONS",message:"operations must be a non-empty array.",suggestion:"Provide one or more modeling operations."}};let a=structuredClone(i),c=[];try{for(let d=0;d<t.length;d++)c.push(lp(a,t[d]))}catch(d){return{ok:!1,rolledBack:!0,failedOperationIndex:c.length,error:{code:"OPERATION_FAILED",message:d.message,suggestion:"Inspect the failing operation parameters and retry; no partial changes were applied."}}}let l=Mi(a);return r&&!l.valid?{ok:!1,rolledBack:!0,error:{code:"VALIDATION_FAILED",message:`Transaction produced ${l.errorCount} validation error(s).`,suggestion:"Fix the reported validation issues or run with strictValidation: false on a draft and call repair_plan."},validation:l}:(n||(a.metadata={...a.metadata||{},revision:o+1,updatedAt:new Date().toISOString()}),{ok:!0,dryRun:n,revision:n?o:a.metadata.revision,appliedCount:c.length,results:c,plan:a,validation:l})}var Kd=0,$c=1,jd=2;var Ji=1,Qd=2,Gs=3,ti=0,cn=1,ei=2,ni=0,Ws=1,qc=2,Yc=3,Zc=4,tu=5;var Ki=100,eu=101,nu=102,iu=103,su=104,ru=200,ou=201,au=202,lu=203,Jc=204,Kc=205,cu=206,hu=207,du=208,uu=209,fu=210,pu=211,mu=212,gu=213,xu=214,Go=0,Wo=1,Xo=2,Ts=3,$o=4,qo=5,Yo=6,Zo=7,jc=0,_u=1,yu=2,Bn=0,Qc=1,th=2,eh=3,Xr=4,nh=5,ih=6,sh=7;var rh=300,Di=301,ji=302,Ca=303,Ra=304,$r=306,Cs=1e3,Yn=1001,Jo=1002,Xe=1003,vu=1004;var qr=1005;var Ze=1006,Ia=1007;var Ui=1008;var un=1009,oh=1010,ah=1011,Xs=1012,Pa=1013,kn=1014,Tn=1015,zn=1016,La=1017,Na=1018,$s=1020,lh=35902,ch=35899,hh=1021,dh=1022,Cn=1023,Jn=1026,Fi=1027,Da=1028,Ua=1029,Oi=1030,Fa=1031;var Oa=1033,Yr=33776,Zr=33777,Jr=33778,Kr=33779,Ba=35840,ka=35841,za=35842,Va=35843,Ha=36196,Ga=37492,Wa=37496,Xa=37488,$a=37489,jr=37490,qa=37491,Ya=37808,Za=37809,Ja=37810,Ka=37811,ja=37812,Qa=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,ll=36492,cl=36494,hl=36495,dl=36283,ul=36284,Qr=36285,fl=36286;var pr=2300,Ko=2301,Vo=2302,gc=2303,xc=2400,_c=2401,yc=2402;var bu=3200;var pl=0,Mu=1,Vn="",Ye="srgb",mr="srgb-linear",gr="linear",ye="srgb";var Ho=7680;var Su=519,wu=512,Eu=513,Au=514,ml=515,Tu=516,Cu=517,gl=518,Ru=519,uh=35044,cp=35048;var fh="300 es",Un=2e3,Rs=2001;function hp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){let i=xr("canvas");return i.style.display="block",i}var dd={},Is=null;function _r(...i){let t="THREE."+i.shift();Is?Is("log",t,...i):console.log(t,...i)}function Pu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Pu(i);let t="THREE."+i.shift();if(Is)Is("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=Pu(i);let t="THREE."+i.shift();if(Is)Is("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xi(...i){let t=i.join(" ");t in dd||(dd[t]=!0,Kt(...i))}function Lu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nu={[Go]:Wo,[Xo]:Yo,[$o]:Zo,[Ts]:qo,[Wo]:Go,[Yo]:Xo,[Zo]:$o,[qo]:Ts},Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=1234567,Es=Math.PI/180,$i=180/Math.PI;function Zn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function ph(i,t){return(i%t+t)%t}function up(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function fp(i,t,e){return i!==t?(e-i)/(t-i):0}function dr(i,t,e){return(1-e)*i+e*t}function pp(i,t,e,n){return dr(i,t,1-Math.exp(-e*n))}function mp(i,t=1){return t-Math.abs(ph(i,t*2)-t)}function gp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function xp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function _p(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yp(i,t){return i+Math.random()*(t-i)}function vp(i){return i*(.5-Math.random())}function bp(i){i!==void 0&&(ud=i);let t=ud+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mp(i){return i*Es}function Sp(i){return i*$i}function wp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ep(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ap(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),d=o((t+n)/2),f=r((t-n)/2),h=o((t-n)/2),u=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*d,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*d,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*d,a*l);break;case"XZX":i.set(a*d,c*g,c*u,a*l);break;case"YXY":i.set(c*u,a*d,c*g,a*l);break;case"ZYZ":i.set(c*g,c*u,a*d,a*l);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var xi={DEG2RAD:Es,RAD2DEG:$i,generateUUID:Zn,clamp:se,euclideanModulo:ph,mapLinear:up,inverseLerp:fp,lerp:dr,damp:pp,pingpong:mp,smoothstep:gp,smootherstep:xp,randInt:_p,randFloat:yp,randFloatSpread:vp,seededRandom:bp,degToRad:Mp,radToDeg:Sp,isPowerOfTwo:wp,ceilPowerOfTwo:Ep,floorPowerOfTwo:Ap,setQuaternionFromProperEuler:Tp,normalize:Me,denormalize:Dn},yt=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],d=n[s+2],f=n[s+3],h=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(f!==x||c!==h||l!==u||d!==g){let p=c*h+l*u+d*g+f*x;p<0&&(h=-h,u=-u,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let v=Math.acos(p),y=Math.sin(v);m=Math.sin(m*v)/y,a=Math.sin(a*v)/y,c=c*m+h*a,l=l*m+u*a,d=d*m+g*a,f=f*m+x*a}else{c=c*m+h*a,l=l*m+u*a,d=d*m+g*a,f=f*m+x*a;let v=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=v,l*=v,d*=v,f*=v}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],f=r[o],h=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+d*f+c*u-l*h,t[e+1]=c*g+d*h+l*f-a*u,t[e+2]=l*g+d*u+a*h-c*f,t[e+3]=d*g-a*f-c*h-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),f=a(r/2),h=c(n/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*d*f+l*u*g,this._y=l*u*f-h*d*g,this._z=l*d*g+h*u*f,this._w=l*d*f-h*u*g;break;case"YXZ":this._x=h*d*f+l*u*g,this._y=l*u*f-h*d*g,this._z=l*d*g-h*u*f,this._w=l*d*f+h*u*g;break;case"ZXY":this._x=h*d*f-l*u*g,this._y=l*u*f+h*d*g,this._z=l*d*g+h*u*f,this._w=l*d*f-h*u*g;break;case"ZYX":this._x=h*d*f-l*u*g,this._y=l*u*f+h*d*g,this._z=l*d*g-h*u*f,this._w=l*d*f+h*u*g;break;case"YZX":this._x=h*d*f+l*u*g,this._y=l*u*f+h*d*g,this._z=l*d*g-h*u*f,this._w=l*d*f-h*u*g;break;case"XZY":this._x=h*d*f-l*u*g,this._y=l*u*f-h*d*g,this._z=l*d*g+h*u*f,this._w=l*d*f+h*u*g;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],f=e[10],h=n+a+f;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(d-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+d)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-n*l,this._z=r*d+o*l+n*c-s*a,this._w=o*d-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),d=Math.sin(l);c=Math.sin(c*l)/d,e=Math.sin(e*l)/d,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),d=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*d,this.y=n+c*d+a*l-r*f,this.z=s+c*f+r*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gl.copy(this).projectOnVector(t),this.sub(Gl)}reflect(t){return this.sub(Gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gl=new L,fd=new jn,ie=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],d=n[4],f=n[7],h=n[2],u=n[5],g=n[8],x=s[0],p=s[3],m=s[6],v=s[1],y=s[4],b=s[7],M=s[2],w=s[5],S=s[8];return r[0]=o*x+a*v+c*M,r[3]=o*p+a*y+c*w,r[6]=o*m+a*b+c*S,r[1]=l*x+d*v+f*M,r[4]=l*p+d*y+f*w,r[7]=l*m+d*b+f*S,r[2]=h*x+u*v+g*M,r[5]=h*p+u*y+g*w,r[8]=h*m+u*b+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-n*r*d+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],f=d*o-a*l,h=a*c-d*r,u=l*r-o*c,g=e*f+n*h+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*l-d*n)*x,t[2]=(a*n-s*o)*x,t[3]=h*x,t[4]=(d*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wl.makeScale(t,e)),this}rotate(t){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wl.makeRotation(-t)),this}translate(t,e){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new ie,pd=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cp(){let i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:t,whitePoint:n,transfer:gr,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var ue=Cp();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cs,jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{cs===void 0&&(cs=xr("canvas")),cs.width=t.width,cs.height=t.height;let s=cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rp=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xl(s[o].image)):r.push(Xl(s[o]))}else r=Xl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Ip=0,$l=new L,an=class i extends Kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=Ze,o=Ui,a=Cn,c=un,l=i.DEFAULT_ANISOTROPY,d=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Zn(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize($l).x}get height(){return this.source.getSize($l).y}get depth(){return this.source.getSize($l).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case Jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case Jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=rh;an.DEFAULT_ANISOTROPY=1;var Pe=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],d=c[4],f=c[8],h=c[1],u=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(d-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,b=(u+1)/2,M=(m+1)/2,w=(d+h)/4,S=(f+x)/4,_=(g+p)/4;return y>b&&y>M?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=S/n):b>M?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=_/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=S/r,s=_/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(h-d)*(h-d));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(f-x)/v,this.z=(h-d)/v,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qo=class extends Kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new an(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Qo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yr=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ta=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ve=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,d,f,h,u,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,d,f,h,u,g,x,p)}set(t,e,n,s,r,o,a,c,l,d,f,h,u,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=f,m[14]=h,m[3]=u,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),o=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*d,u=o*f,g=a*d,x=a*f;e[0]=c*d,e[4]=-c*f,e[8]=l,e[1]=u+g*l,e[5]=h-x*l,e[9]=-a*c,e[2]=x-h*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*d,u=c*f,g=l*d,x=l*f;e[0]=h+x*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*d,e[9]=-a,e[2]=u*a-g,e[6]=x+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*d,u=c*f,g=l*d,x=l*f;e[0]=h-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*d,e[9]=x-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*d,u=o*f,g=a*d,x=a*f;e[0]=c*d,e[4]=g*l-u,e[8]=h*l+x,e[1]=c*f,e[5]=x*l+h,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*d,e[4]=x-h*f,e[8]=g*f+u,e[1]=f,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=u*f+g,e[10]=h-x*f}else if(t.order==="XZY"){let h=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*d,e[4]=-f,e[8]=l*d,e[1]=h*f+x,e[5]=o*d,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*d,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pp,t,Lp)}lookAt(t,e,n){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Si.crossVectors(n,fn),Si.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Si.crossVectors(n,fn)),Si.normalize(),ho.crossVectors(fn,Si),s[0]=Si.x,s[4]=ho.x,s[8]=fn.x,s[1]=Si.y,s[5]=ho.y,s[9]=fn.y,s[2]=Si.z,s[6]=ho.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],d=n[1],f=n[5],h=n[9],u=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],y=n[7],b=n[11],M=n[15],w=s[0],S=s[4],_=s[8],A=s[12],C=s[1],N=s[5],D=s[9],I=s[13],P=s[2],k=s[6],H=s[10],F=s[14],st=s[3],Y=s[7],z=s[11],G=s[15];return r[0]=o*w+a*C+c*P+l*st,r[4]=o*S+a*N+c*k+l*Y,r[8]=o*_+a*D+c*H+l*z,r[12]=o*A+a*I+c*F+l*G,r[1]=d*w+f*C+h*P+u*st,r[5]=d*S+f*N+h*k+u*Y,r[9]=d*_+f*D+h*H+u*z,r[13]=d*A+f*I+h*F+u*G,r[2]=g*w+x*C+p*P+m*st,r[6]=g*S+x*N+p*k+m*Y,r[10]=g*_+x*D+p*H+m*z,r[14]=g*A+x*I+p*F+m*G,r[3]=v*w+y*C+b*P+M*st,r[7]=v*S+y*N+b*k+M*Y,r[11]=v*_+y*D+b*H+M*z,r[15]=v*A+y*I+b*F+M*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],f=t[6],h=t[10],u=t[14],g=t[3],x=t[7],p=t[11],m=t[15],v=c*u-l*h,y=a*u-l*f,b=a*h-c*f,M=o*u-l*d,w=o*h-c*d,S=o*f-a*d;return e*(x*v-p*y+m*b)-n*(g*v-p*M+m*w)+s*(g*y-x*M+m*S)-r*(g*b-x*w+p*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],d=t[10];return e*(o*d-a*l)-n*(r*d-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],f=t[9],h=t[10],u=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=e*a-n*o,y=e*c-s*o,b=e*l-r*o,M=n*c-s*a,w=n*l-r*a,S=s*l-r*c,_=d*x-f*g,A=d*p-h*g,C=d*m-u*g,N=f*p-h*x,D=f*m-u*x,I=h*m-u*p,P=v*I-y*D+b*N+M*C-w*A+S*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return t[0]=(a*I-c*D+l*N)*k,t[1]=(s*D-n*I-r*N)*k,t[2]=(x*S-p*w+m*M)*k,t[3]=(h*w-f*S-u*M)*k,t[4]=(c*C-o*I-l*A)*k,t[5]=(e*I-s*C+r*A)*k,t[6]=(p*b-g*S-m*y)*k,t[7]=(d*S-h*b+u*y)*k,t[8]=(o*D-a*C+l*_)*k,t[9]=(n*C-e*D-r*_)*k,t[10]=(g*w-x*b+m*v)*k,t[11]=(f*b-d*w-u*v)*k,t[12]=(a*A-o*N-c*_)*k,t[13]=(e*N-n*A+s*_)*k,t[14]=(x*y-g*M-p*v)*k,t[15]=(d*M-f*y+h*v)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,d=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,d=o+o,f=a+a,h=r*l,u=r*d,g=r*f,x=o*d,p=o*f,m=a*f,v=c*l,y=c*d,b=c*f,M=n.x,w=n.y,S=n.z;return s[0]=(1-(x+m))*M,s[1]=(u+b)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(u-b)*w,s[5]=(1-(h+m))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(g+y)*S,s[9]=(p-v)*S,s[10]=(1-(h+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=hs.set(s[0],s[1],s[2]).length(),a=hs.set(s[4],s[5],s[6]).length(),c=hs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pn.copy(this);let l=1/o,d=1/a,f=1/c;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=d,Pn.elements[5]*=d,Pn.elements[6]*=d,Pn.elements[8]*=f,Pn.elements[9]*=f,Pn.elements[10]*=f,e.setFromRotationMatrix(Pn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Un,c=!1){let l=this.elements,d=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Un)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Rs)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Un,c=!1){let l=this.elements,d=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),u=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Un)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Rs)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hs=new L,Pn=new ve,Pp=new L(0,0,0),Lp=new L(1,1,1),Si=new L,ho=new L,fn=new L,gd=new ve,xd=new jn,mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],f=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xd.setFromEuler(this),this.setFromQuaternion(xd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Np=0,_d=new L,ds=new jn,li=new ve,uo=new L,ir=new L,Dp=new L,Up=new jn,yd=new L(1,0,0),vd=new L(0,1,0),bd=new L(0,0,1),Md={type:"added"},Fp={type:"removed"},us={type:"childadded",child:null},ql={type:"childremoved",child:null},Oe=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new mi,n=new jn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ie}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(yd,t)}rotateY(t){return this.rotateOnAxis(vd,t)}rotateZ(t){return this.rotateOnAxis(bd,t)}translateOnAxis(t,e){return _d.copy(t).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yd,t)}translateY(t){return this.translateOnAxis(vd,t)}translateZ(t){return this.translateOnAxis(bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uo.copy(t):uo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(ir,uo,this.up):li.lookAt(uo,ir,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(li),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Md),us.child=t,this.dispatchEvent(us),us.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fp),ql.child=t,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Md),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,Dp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Up,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),f=o(t.shapes),h=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Oe.DEFAULT_UP=new L(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Re=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Op={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=d.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&h>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Op)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Yl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=ph(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yl(o,r,t+1/3),this.g=Yl(o,r,t),this.b=Yl(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=Du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ue.workingToColorSpace(Qe.copy(this),t),Math.round(se(Qe.r*255,0,255))*65536+Math.round(se(Qe.g*255,0,255))*256+Math.round(se(Qe.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=d<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Ye){ue.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(fo);let n=dr(wi.h,fo.h,e),s=dr(wi.s,fo.s,e),r=dr(wi.l,fo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new te;te.NAMES=Du;var vr=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ln=new L,ci=new L,Zl=new L,hi=new L,fs=new L,ps=new L,Sd=new L,Jl=new L,Kl=new L,jl=new L,Ql=new Pe,tc=new Pe,ec=new Pe,fi=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),ci.subVectors(n,e),Zl.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(ci),c=Ln.dot(Zl),l=ci.dot(ci),d=ci.dot(Zl),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,u=(l*c-a*d)*h,g=(o*d-a*c)*h;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ql.setScalar(0),tc.setScalar(0),ec.setScalar(0),Ql.fromBufferAttribute(t,e),tc.fromBufferAttribute(t,n),ec.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ql,r.x),o.addScaledVector(tc,r.y),o.addScaledVector(ec,r.z),o}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),ci.subVectors(t,e),Ln.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Ln.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;fs.subVectors(s,n),ps.subVectors(r,n),Jl.subVectors(t,n);let c=fs.dot(Jl),l=ps.dot(Jl);if(c<=0&&l<=0)return e.copy(n);Kl.subVectors(t,s);let d=fs.dot(Kl),f=ps.dot(Kl);if(d>=0&&f<=d)return e.copy(s);let h=c*f-d*l;if(h<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(fs,o);jl.subVectors(t,r);let u=fs.dot(jl),g=ps.dot(jl);if(g>=0&&u<=g)return e.copy(r);let x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ps,a);let p=d*g-u*f;if(p<=0&&f-d>=0&&u-g>=0)return Sd.subVectors(r,s),a=(f-d)/(f-d+(u-g)),e.copy(s).addScaledVector(Sd,a);let m=1/(p+x+h);return o=x*m,a=h*m,e.copy(n).addScaledVector(fs,o).addScaledVector(ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),mo.subVectors(this.max,sr),ms.subVectors(t.a,sr),gs.subVectors(t.b,sr),xs.subVectors(t.c,sr),Ei.subVectors(gs,ms),Ai.subVectors(xs,gs),Vi.subVectors(ms,xs);let e=[0,-Ei.z,Ei.y,0,-Ai.z,Ai.y,0,-Vi.z,Vi.y,Ei.z,0,-Ei.x,Ai.z,0,-Ai.x,Vi.z,0,-Vi.x,-Ei.y,Ei.x,0,-Ai.y,Ai.x,0,-Vi.y,Vi.x,0];return!nc(e,ms,gs,xs,mo)||(e=[1,0,0,0,1,0,0,0,1],!nc(e,ms,gs,xs,mo))?!1:(go.crossVectors(Ei,Ai),e=[go.x,go.y,go.z],nc(e,ms,gs,xs,mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new L,new L,new L,new L,new L,new L,new L,new L],Nn=new L,po=new gn,ms=new L,gs=new L,xs=new L,Ei=new L,Ai=new L,Vi=new L,sr=new L,mo=new L,go=new L,Hi=new L;function nc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hi.fromArray(i,r);let a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),c=t.dot(Hi),l=e.dot(Hi),d=n.dot(Hi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}var Fe=new L,xo=new yt,Bp=0,tn=class extends Kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uh,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var br=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Mr=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},kp=new gn,rr=new L,ic=new L,An=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);let e=rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(ic)),this.expandByPoint(rr.copy(t.center).sub(ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zp=0,wn=new ve,sc=new Oe,_s=new L,pn=new gn,or=new gn,Ge=new L,Ee=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hp(t)?Mr:br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return sc.lookAt(t),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];or.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(pn.min,or.min),pn.expandByPoint(Ge),Ge.addVectors(pn.max,or.max),pn.expandByPoint(Ge)):(pn.expandByPoint(or.min),pn.expandByPoint(or.max))}pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Ge.fromBufferAttribute(a,l),c&&(_s.fromBufferAttribute(t,l),Ge.add(_s)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let _=0;_<n.count;_++)a[_]=new L,c[_]=new L;let l=new L,d=new L,f=new L,h=new yt,u=new yt,g=new yt,x=new L,p=new L;function m(_,A,C){l.fromBufferAttribute(n,_),d.fromBufferAttribute(n,A),f.fromBufferAttribute(n,C),h.fromBufferAttribute(r,_),u.fromBufferAttribute(r,A),g.fromBufferAttribute(r,C),d.sub(l),f.sub(l),u.sub(h),g.sub(h);let N=1/(u.x*g.y-g.x*u.y);isFinite(N)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(N),p.copy(f).multiplyScalar(u.x).addScaledVector(d,-g.x).multiplyScalar(N),a[_].add(x),a[A].add(x),a[C].add(x),c[_].add(p),c[A].add(p),c[C].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let _=0,A=v.length;_<A;++_){let C=v[_],N=C.start,D=C.count;for(let I=N,P=N+D;I<P;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new L,b=new L,M=new L,w=new L;function S(_){M.fromBufferAttribute(s,_),w.copy(M);let A=a[_];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),b.crossVectors(w,A);let N=b.dot(c[_])<0?-1:1;o.setXYZW(_,y.x,y.y,y.z,N)}for(let _=0,A=v.length;_<A;++_){let C=v[_],N=C.start,D=C.count;for(let I=N,P=N+D;I<P;I+=3)S(t.getX(I+0)),S(t.getX(I+1)),S(t.getX(I+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,d=new L,f=new L;if(t)for(let h=0,u=t.count;h<u;h+=3){let g=t.getX(h+0),x=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){let l=a.array,d=a.itemSize,f=a.normalized,h=new l.constructor(c.length*d),u=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*d;for(let m=0;m<d;m++)h[g++]=l[u++]}return new tn(h,d,f)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let d=0,f=l.length;d<f;d++){let h=l[d],u=t(h,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let f=0,h=l.length;f<h;f++){let u=l[f];d.push(u.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],f=r[l];for(let h=0,u=f.length;h<u;h++)d.push(f[h].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,d=o.length;l<d;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ea=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uh,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},on=new L,vc=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){_r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){_r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rc=new L,Vp=new L,Hp=new ie,mn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=rc.subVectors(n,e).cross(Vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(rc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hp.getNormalMatrix(t),s=this.coplanarPoint(rc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gp=0,Qn=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=Ws,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Kc,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ho,this.stencilZFail=Ho,this.stencilZPass=Ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ui=new L,oc=new L,_o=new L,yo=new L,qi=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),_o.copy(e).sub(t).normalize(),yo.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(_o),a=yo.dot(this.direction),c=-yo.dot(_o),l=yo.lengthSq(),d=Math.abs(1-o*o),f,h,u,g;if(d>0)if(f=o*c-a,h=o*a-c,g=r*d,f>=0)if(h>=-g)if(h<=g){let x=1/d;f*=x,h*=x,u=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-r,-c),r),u=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(oc).addScaledVector(_o,h),u}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),d>=0?(r=(t.min.y-h.y)*d,o=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,o=(t.min.y-h.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,d=a.z,f=t.x-o.x,h=t.y-o.y,u=t.z-o.z,g=e.x-o.x,x=e.y-o.y,p=e.z-o.z,m=n.x-o.x,v=n.y-o.y,y=n.z-o.z,b=Math.abs(c),M=Math.abs(l),w=Math.abs(d),S,_,A,C,N,D,I,P,k,H,F,st;if(b>=M&&b>=w?(A=c,D=f,k=g,st=m,c>=0?(S=l,_=d,C=h,N=u,I=x,P=p,H=v,F=y):(S=d,_=l,C=u,N=h,I=p,P=x,H=y,F=v)):M>=w?(A=l,D=h,k=x,st=v,l>=0?(S=d,_=c,C=u,N=f,I=p,P=g,H=y,F=m):(S=c,_=d,C=f,N=u,I=g,P=p,H=m,F=y)):(A=d,D=u,k=p,st=y,d>=0?(S=c,_=l,C=f,N=h,I=g,P=x,H=m,F=v):(S=l,_=c,C=h,N=f,I=x,P=g,H=v,F=m)),A===0)return null;let Y=S/A,z=_/A,G=1/A,at=C-Y*D,rt=N-z*D,St=I-Y*k,bt=P-z*k,Bt=H-Y*st,J=F-z*st,tt=Bt*bt-J*St,pt=at*J-rt*Bt,Q=St*rt-bt*at;if(s){if(tt<0||pt<0||Q<0)return null}else if((tt<0||pt<0||Q<0)&&(tt>0||pt>0||Q>0))return null;let dt=tt+pt+Q;if(dt===0)return null;let xt=G*(tt*D+pt*k+Q*st);return(dt>0?xt<0:xt>0)?null:this.at(xt/dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wd=new ve,Gi=new qi,vo=new An,Ed=new L,bo=new L,Mo=new L,So=new L,ac=new L,wo=new L,Ad=new L,Eo=new L,me=class extends Oe{constructor(t=new Ee,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){wo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=a[c],f=r[c];d!==0&&(ac.fromBufferAttribute(f,t),o?wo.addScaledVector(ac,d):wo.addScaledVector(ac.sub(e),d))}e.add(wo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(vo.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(vo,Ed)===null||Gi.origin.distanceToSquared(Ed)>(t.far-t.near)**2))&&(wd.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(wd),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,h=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=o[p.materialIndex],v=Math.max(p.start,u.start),y=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let b=v,M=y;b<M;b+=3){let w=a.getX(b),S=a.getX(b+1),_=a.getX(b+2);s=Ao(this,m,t,n,l,d,f,w,S,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=g,m=x;p<m;p+=3){let v=a.getX(p),y=a.getX(p+1),b=a.getX(p+2);s=Ao(this,o,t,n,l,d,f,v,y,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=o[p.materialIndex],v=Math.max(p.start,u.start),y=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let b=v,M=y;b<M;b+=3){let w=b,S=b+1,_=b+2;s=Ao(this,m,t,n,l,d,f,w,S,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let p=g,m=x;p<m;p+=3){let v=p,y=p+1,b=p+2;s=Ao(this,o,t,n,l,d,f,v,y,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Wp(i,t,e,n,s,r,o,a){let c;if(t.side===cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ti,a),c===null)return null;Eo.copy(a),Eo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Eo);return l<e.near||l>e.far?null:{distance:l,point:Eo.clone(),object:i}}function Ao(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,bo),i.getVertexPosition(c,Mo),i.getVertexPosition(l,So);let d=Wp(i,t,e,n,bo,Mo,So,Ad);if(d){let f=new L;fi.getBarycoord(Ad,bo,Mo,So,f),s&&(d.uv=fi.getInterpolatedAttribute(s,a,c,l,f,new yt)),r&&(d.uv1=fi.getInterpolatedAttribute(r,a,c,l,f,new yt)),o&&(d.normal=fi.getInterpolatedAttribute(o,a,c,l,f,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new L,materialIndex:0};fi.getNormal(bo,Mo,So,h.normal),d.face=h,d.barycoord=f}return d}var Sr=class extends an{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Xe,d=Xe,f,h){super(null,o,a,c,l,d,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wr=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new ve,Td=new ve,To=[],Cd=new gn,Xp=new ve,ar=new me,lr=new An,bc=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),Cd.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(Cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),lr.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),t.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),Td.multiplyMatrices(n,ys),ar.matrixWorld=Td,ar.raycast(t,To);for(let o=0,a=To.length;o<a;o++){let c=To[o];c.instanceId=r,c.object=this,e.push(c)}To.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sr(new Float32Array(s*this.count),s,this.count,Da,Tn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wi=new An,$p=new yt(.5,.5),Co=new L,Ds=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,o=new mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],d=r[4],f=r[5],h=r[6],u=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],y=r[13],b=r[14],M=r[15];if(s[0].setComponents(l-o,u-d,m-g,M-v).normalize(),s[1].setComponents(l+o,u+d,m+g,M+v).normalize(),s[2].setComponents(l+a,u+f,m+x,M+y).normalize(),s[3].setComponents(l-a,u-f,m-x,M-y).normalize(),n)s[4].setComponents(c,h,p,b).normalize(),s[5].setComponents(l-c,u-h,m-p,M-b).normalize();else if(s[4].setComponents(l-c,u-h,m-p,M-b).normalize(),e===Un)s[5].setComponents(l+c,u+h,m+p,M+b).normalize();else if(e===Rs)s[5].setComponents(c,h,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);let e=$p.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Us=class extends Qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},na=new L,ia=new L,Rd=new ve,cr=new qi,Ro=new An,lc=new L,Id=new L,Fs=class extends Oe{constructor(t=new Ee,e=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)na.fromBufferAttribute(e,s-1),ia.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=na.distanceTo(ia);t.setAttribute("lineDistance",new ne(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;Rd.copy(s).invert(),cr.copy(t.ray).applyMatrix4(Rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){let u=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=u,p=g-1;x<p;x+=l){let m=d.getX(x),v=d.getX(x+1),y=Io(this,t,cr,c,m,v,x);y&&e.push(y)}if(this.isLineLoop){let x=d.getX(g-1),p=d.getX(u),m=Io(this,t,cr,c,x,p,g-1);m&&e.push(m)}}else{let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=u,p=g-1;x<p;x+=l){let m=Io(this,t,cr,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Io(this,t,cr,c,g-1,u,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Io(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(na.fromBufferAttribute(a,s),ia.fromBufferAttribute(a,r),e.distanceSqToSegment(na,ia,lc,Id)>n)return;lc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(lc);if(!(l<t.near||l>t.far))return{distance:l,point:Id.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Pd=new L,Ld=new L,Er=class extends Fs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Pd.fromBufferAttribute(e,s),Ld.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pd.distanceTo(Ld);t.setAttribute("lineDistance",new ne(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var sa=class extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nd=new ve,Mc=new qi,Po=new An,Lo=new L,Sc=class extends Oe{constructor(t=new Ee,e=new sa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;Nd.copy(s).invert(),Mc.copy(t.ray).applyMatrix4(Nd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=h,x=u;g<x;g++){let p=l.getX(g);Lo.fromBufferAttribute(f,p),Dd(Lo,p,c,s,t,e,this)}}else{let h=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=h,x=u;g<x;g++)Lo.fromBufferAttribute(f,g),Dd(Lo,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dd(i,t,e,n,s,r,o){let a=Mc.distanceSqToPoint(i);if(a<e){let c=new L;Mc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ar=class extends an{constructor(t=[],e=Di,n,s,r,o,a,c,l,d){super(t,e,n,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ci=class extends an{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends an{constructor(t,e,n=kn,s,r,o,a=Xe,c=Xe,l,d=Jn,f=1){if(d!==Jn&&d!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,o,a,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ra=class extends Ri{constructor(t,e=kn,n=Di,s,r,o=Xe,a=Xe,c,l=Jn){let d={width:t,height:t,depth:1},f=[d,d,d,d,d,d];super(t,t,e,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Tr=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Be=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],d=[],f=[],h=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function g(x,p,m,v,y,b,M,w,S,_,A){let C=b/S,N=M/_,D=b/2,I=M/2,P=w/2,k=S+1,H=_+1,F=0,st=0,Y=new L;for(let z=0;z<H;z++){let G=z*N-I;for(let at=0;at<k;at++){let rt=at*C-D;Y[x]=rt*v,Y[p]=G*y,Y[m]=P,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[p]=0,Y[m]=w>0?1:-1,d.push(Y.x,Y.y,Y.z),f.push(at/S),f.push(1-z/_),F+=1}}for(let z=0;z<_;z++)for(let G=0;G<S;G++){let at=h+G+k*z,rt=h+G+k*(z+1),St=h+(G+1)+k*(z+1),bt=h+(G+1)+k*z;c.push(at,rt,bt),c.push(rt,St,bt),st+=6}a.addGroup(u,st,A),u+=st,h+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wc=class i extends Ee{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],d=e/2,f=Math.PI/2*t,h=e,u=2*f+h,g=n*2+r,x=s+1,p=new L,m=new L;for(let v=0;v<=g;v++){let y=0,b=0,M=0,w=0;if(v<=n){let A=v/n,C=A*Math.PI/2;b=-d-t*Math.cos(C),M=t*Math.sin(C),w=-t*Math.cos(C),y=A*f}else if(v<=n+r){let A=(v-n)/r;b=-d+A*e,M=t,w=0,y=f+A*h}else{let A=(v-n-r)/n,C=A*Math.PI/2;b=d+t*Math.sin(C),M=t*Math.cos(C),w=t*Math.sin(C),y=f+h+A*f}let S=Math.max(0,Math.min(1,y/u)),_=0;v===0?_=.5/s:v===g&&(_=-.5/s);for(let A=0;A<=s;A++){let C=A/s,N=C*Math.PI*2,D=Math.sin(N),I=Math.cos(N);m.x=-M*I,m.y=b,m.z=M*D,a.push(m.x,m.y,m.z),p.set(-M*I,w,M*D),p.normalize(),c.push(p.x,p.y,p.z),l.push(C+_,S)}if(v>0){let A=(v-1)*x;for(let C=0;C<s;C++){let N=A+C,D=A+C+1,I=v*x+C,P=v*x+C+1;o.push(N,D,I),o.push(D,P,I)}}}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ec=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,d=new yt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let u=n+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[h]/t+1)/2,d.y=(o[h+1]/t+1)/2,c.push(d.x,d.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},On=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],f=[],h=[],u=[],g=0,x=[],p=n/2,m=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function v(){let b=new L,M=new L,w=0,S=(e-t)/n;for(let _=0;_<=r;_++){let A=[],C=_/r,N=C*(e-t)+t;for(let D=0;D<=s;D++){let I=D/s,P=I*c+a,k=Math.sin(P),H=Math.cos(P);M.x=N*k,M.y=-C*n+p,M.z=N*H,f.push(M.x,M.y,M.z),b.set(k,S,H).normalize(),h.push(b.x,b.y,b.z),u.push(I,1-C),A.push(g++)}x.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let C=x[A][_],N=x[A+1][_],D=x[A+1][_+1],I=x[A][_+1];(t>0||A!==0)&&(d.push(C,N,I),w+=3),(e>0||A!==r-1)&&(d.push(N,D,I),w+=3)}l.addGroup(m,w,0),m+=w}function y(b){let M=g,w=new yt,S=new L,_=0,A=b===!0?t:e,C=b===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,p*C,0),h.push(0,C,0),u.push(.5,.5),g++;let N=g;for(let D=0;D<=s;D++){let P=D/s*c+a,k=Math.cos(P),H=Math.sin(P);S.x=A*H,S.y=p*C,S.z=A*k,f.push(S.x,S.y,S.z),h.push(0,C,0),w.x=k*.5+.5,w.y=H*.5*C+.5,u.push(w.x,w.y),g++}for(let D=0;D<s;D++){let I=M+D,P=N+D;b===!0?d.push(P,P+1,I):d.push(P+1,P,I),_+=3}l.addGroup(m,_,b===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ac=class i extends On{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oa=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),d(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new L,b=new L,M=new L;for(let w=0;w<e.length;w+=3)u(e[w+0],y),u(e[w+1],b),u(e[w+2],M),c(y,b,M,v)}function c(v,y,b,M){let w=M+1,S=[];for(let _=0;_<=w;_++){S[_]=[];let A=v.clone().lerp(b,_/w),C=y.clone().lerp(b,_/w),N=w-_;for(let D=0;D<=N;D++)D===0&&_===w?S[_][D]=A:S[_][D]=A.clone().lerp(C,D/N)}for(let _=0;_<w;_++)for(let A=0;A<2*(w-_)-1;A++){let C=Math.floor(A/2);A%2===0?(h(S[_][C+1]),h(S[_+1][C]),h(S[_][C])):(h(S[_][C+1]),h(S[_+1][C+1]),h(S[_+1][C]))}}function l(v){let y=new L;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(v),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function d(){let v=new L;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let b=p(v)/2/Math.PI+.5,M=m(v)/Math.PI+.5;o.push(b,1-M)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){let y=o[v+0],b=o[v+2],M=o[v+4],w=Math.max(y,b,M),S=Math.min(y,b,M);w>.9&&S<.1&&(y<.2&&(o[v+0]+=1),b<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function u(v,y){let b=v*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function g(){let v=new L,y=new L,b=new L,M=new L,w=new yt,S=new yt,_=new yt;for(let A=0,C=0;A<r.length;A+=9,C+=6){v.set(r[A+0],r[A+1],r[A+2]),y.set(r[A+3],r[A+4],r[A+5]),b.set(r[A+6],r[A+7],r[A+8]),w.set(o[C+0],o[C+1]),S.set(o[C+2],o[C+3]),_.set(o[C+4],o[C+5]),M.copy(v).add(y).add(b).divideScalar(3);let N=p(M);x(w,C+0,v,N),x(S,C+2,y,N),x(_,C+4,b,N)}}function x(v,y,b,M){M<0&&v.x===1&&(o[y]=v.x-1),b.x===0&&b.z===0&&(o[y]=M/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var No=new L,Do=new L,cc=new L,Uo=new fi,Cr=class extends Ee{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Es*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],d=["a","b","c"],f=new Array(3),h={},u=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:p,c:m}=Uo;if(x.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Uo.getNormal(cc),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,f[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let v=0;v<3;v++){let y=(v+1)%3,b=f[v],M=f[y],w=Uo[d[v]],S=Uo[d[y]],_=`${b}_${M}`,A=`${M}_${b}`;A in h&&h[A]?(cc.dot(h[A].normal)<=r&&(u.push(w.x,w.y,w.z),u.push(S.x,S.y,S.z)),h[A]=null):_ in h||(h[_]={index0:l[v],index1:l[y],normal:cc.clone()})}}for(let g in h)if(h[g]){let{index0:x,index1:p}=h[g];No.fromBufferAttribute(a,x),Do.fromBufferAttribute(a,p),u.push(No.x,No.y,No.z),u.push(Do.x,Do.y,Do.z)}this.setAttribute("position",new ne(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let d=n[s],h=n[s+1]-d,u=(o-d)/h;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new yt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,c=new ve;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(se(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(se(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Os=class extends xn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,u=l-this.aY;c=h*d-u*f+this.aX,l=h*f+u*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},aa=class extends Os{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,d,f){let h=(o-r)/l-(a-r)/(l+d)+(a-o)/d,u=(a-o)/d-(c-o)/(d+f)+(c-a)/f;h*=d,u*=d,s(o,a,h,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ud=new L,Fd=new L,hc=new mh,dc=new mh,uc=new mh,la=class extends xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%r]:(Fd.subVectors(s[0],s[1]).add(s[0]),l=Fd);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Ud.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Ud),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(h),u),p=Math.pow(h.distanceToSquared(d),u);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),hc.initNonuniformCatmullRom(l.x,f.x,h.x,d.x,g,x,p),dc.initNonuniformCatmullRom(l.y,f.y,h.y,d.y,g,x,p),uc.initNonuniformCatmullRom(l.z,f.z,h.z,d.z,g,x,p)}else this.curveType==="catmullrom"&&(hc.initCatmullRom(l.x,f.x,h.x,d.x,this.tension),dc.initCatmullRom(l.y,f.y,h.y,d.y,this.tension),uc.initCatmullRom(l.z,f.z,h.z,d.z,this.tension));return n.set(hc.calc(c),dc.calc(c),uc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Od(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function qp(i,t){let e=1-i;return e*e*t}function Yp(i,t){return 2*(1-i)*i*t}function Zp(i,t){return i*i*t}function ur(i,t,e,n){return qp(i,t)+Yp(i,e)+Zp(i,n)}function Jp(i,t){let e=1-i;return e*e*e*t}function Kp(i,t){let e=1-i;return 3*e*e*i*t}function jp(i,t){return 3*(1-i)*i*i*t}function Qp(i,t){return i*i*i*t}function fr(i,t,e,n,s){return Jp(i,t)+Kp(i,e)+jp(i,n)+Qp(i,s)}var Rr=class extends xn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,s.x,r.x,o.x,a.x),fr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ca=class extends xn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(t,s.x,r.x,o.x,a.x),fr(t,s.y,r.y,o.y,a.y),fr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ir=class extends xn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends xn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends xn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ur(t,s.x,r.x,o.x),ur(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lr=class extends xn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ur(t,s.x,r.x,o.x),ur(t,s.y,r.y,o.y),ur(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nr=class extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],d=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Od(a,c.x,l.x,d.x,f.x),Od(a,c.y,l.y,d.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},da=Object.freeze({__proto__:null,ArcCurve:aa,CatmullRomCurve3:la,CubicBezierCurve:Rr,CubicBezierCurve3:ca,EllipseCurve:Os,LineCurve:Ir,LineCurve3:ha,QuadraticBezierCurve:Pr,QuadraticBezierCurve3:Lr,SplineCurve:Nr}),ua=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new da[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new da[s.type]().fromJSON(s))}return this}},Dr=class extends ua{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ir(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Pr(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Rr(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Nr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Os(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ii=class extends Dr{constructor(t){super(t),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Dr().fromJSON(s))}return this}};function tm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Uu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=rm(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let d=a,f=c;for(let h=e;h<s;h+=e){let u=i[h],g=i[h+1];u<a&&(a=u),g<c&&(c=g),u>d&&(d=u),g>f&&(f=g)}l=Math.max(d-a,f-c),l=l!==0?32767/l:0}return Ur(r,o,e,a,c,l,0),o}function Uu(i,t,e,n,s){let r;if(s===gm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Bd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Bd(o/n|0,i[o],i[o+1],r);return r&&Bs(r,r.next)&&(Or(r),r=r.next),r}function Yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Bs(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ur(i,t,e,n,s,r,o){if(!i)return;!o&&r&&hm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?nm(i,n,s,r):em(i)){t.push(c.i,i.i,l.i),Or(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=im(Yi(i),t),Ur(i,t,e,n,s,r,2)):o===2&&sm(i,t,e,n,s,r):Ur(Yi(i),t,e,n,s,r,1);break}}}function em(i){let t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,d=Math.min(s,r,o),f=Math.min(a,c,l),h=Math.max(s,r,o),u=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=h&&g.y>=f&&g.y<=u&&hr(s,a,r,c,o,l,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function nm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ne(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,d=s.y,f=r.y,h=o.y,u=Math.min(a,c,l),g=Math.min(d,f,h),x=Math.max(a,c,l),p=Math.max(d,f,h),m=Tc(u,g,t,e,n),v=Tc(x,p,t,e,n),y=i.prevZ,b=i.nextZ;for(;y&&y.z>=m&&b&&b.z<=v;){if(y.x>=u&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&hr(a,d,c,f,l,h,y.x,y.y)&&Ne(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=u&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&hr(a,d,c,f,l,h,b.x,b.y)&&Ne(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=m;){if(y.x>=u&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&hr(a,d,c,f,l,h,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=u&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&hr(a,d,c,f,l,h,b.x,b.y)&&Ne(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function im(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Bs(n,s)&&Ou(n,e,e.next,s)&&Fr(n,s)&&Fr(s,n)&&(t.push(n.i,e.i,s.i),Or(e),Or(e.next),e=i=s),e=e.next}while(e!==i);return Yi(e)}function sm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fm(o,a)){let c=Bu(o,a);o=Yi(o,o.next),c=Yi(c,c.next),Ur(o,t,e,n,s,r,0),Ur(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function rm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Uu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(um(l))}s.sort(om);for(let r=0;r<s.length;r++)e=am(s[r],e);return e}function om(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function am(i,t){let e=lm(i,t);if(!e)return t;let n=Bu(e,i);return Yi(n,n.next),Yi(e,e.next)}function lm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Bs(i,e))return e;do{if(Bs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,d=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Fu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Fr(e,i)&&(f<d||f===d&&(e.x>o.x||e.x===o.x&&cm(o,e)))&&(o=e,d=f)}e=e.next}while(e!==a);return o}function cm(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function hm(i,t,e,n){let s=i;do s.z===0&&(s.z=Tc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dm(s)}function dm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Tc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function um(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function hr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Fu(i,t,e,n,s,r,o,a)}function fm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!pm(i,t)&&(Fr(i,t)&&Fr(t,i)&&mm(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||Bs(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Bs(i,t){return i.x===t.x&&i.y===t.y}function Ou(i,t,e,n){let s=Oo(Ne(i,t,e)),r=Oo(Ne(i,t,n)),o=Oo(Ne(e,n,i)),a=Oo(Ne(e,n,t));return!!(s!==r&&o!==a||s===0&&Fo(i,e,t)||r===0&&Fo(i,n,t)||o===0&&Fo(e,i,n)||a===0&&Fo(e,t,n))}function Fo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Oo(i){return i>0?1:i<0?-1:0}function pm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ou(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fr(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function mm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bu(i,t){let e=Cc(i.i,i.x,i.y),n=Cc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bd(i,t,e,n){let s=Cc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Rc=class{static triangulate(t,e,n=2){return tm(t,e,n)}},En=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];kd(t),zd(n,t);let o=t.length;e.forEach(kd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,zd(n,e[c]);let a=Rc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function kd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Br=class i extends Ee{constructor(t=new Ii([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:xm,y,b=!1,M,w,S,_;if(m){y=m.getSpacedPoints(d),b=!0,h=!1;let Z=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(d,Z),w=new L,S=new L,_=new L}h||(p=0,u=0,g=0,x=0);let A=a.extractPoints(l),C=A.shape,N=A.holes;if(!En.isClockWise(C)){C=C.reverse();for(let Z=0,ot=N.length;Z<ot;Z++){let lt=N[Z];En.isClockWise(lt)&&(N[Z]=lt.reverse())}}function I(Z){let lt=10000000000000001e-36,ft=Z[0];for(let vt=1;vt<=Z.length;vt++){let qt=vt%Z.length,Dt=Z[qt],Jt=Dt.x-ft.x,$t=Dt.y-ft.y,U=Jt*Jt+$t*$t,jt=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(ft.x),Math.abs(ft.y)),re=lt*jt*jt;if(U<=re){Z.splice(qt,1),vt--;continue}ft=Dt}}I(C),N.forEach(I);let P=N.length,k=C;for(let Z=0;Z<P;Z++){let ot=N[Z];C=C.concat(ot)}function H(Z,ot,lt){return ot||Qt("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(ot,lt)}let F=C.length;function st(Z,ot,lt){let ft,vt,qt,Dt=Z.x-ot.x,Jt=Z.y-ot.y,$t=lt.x-Z.x,U=lt.y-Z.y,jt=Dt*Dt+Jt*Jt,re=Dt*U-Jt*$t;if(Math.abs(re)>Number.EPSILON){let R=Math.sqrt(jt),E=Math.sqrt($t*$t+U*U),V=ot.x-Jt/R,$=ot.y+Dt/R,et=lt.x-U/E,gt=lt.y+$t/E,ut=((et-V)*U-(gt-$)*$t)/(Dt*U-Jt*$t);ft=V+Dt*ut-Z.x,vt=$+Jt*ut-Z.y;let q=ft*ft+vt*vt;if(q<=2)return new yt(ft,vt);qt=Math.sqrt(q/2)}else{let R=!1;Dt>Number.EPSILON?$t>Number.EPSILON&&(R=!0):Dt<-Number.EPSILON?$t<-Number.EPSILON&&(R=!0):Math.sign(Jt)===Math.sign(U)&&(R=!0),R?(ft=-Jt,vt=Dt,qt=Math.sqrt(jt)):(ft=Dt,vt=Jt,qt=Math.sqrt(jt/2))}return new yt(ft/qt,vt/qt)}let Y=[];for(let Z=0,ot=k.length,lt=ot-1,ft=Z+1;Z<ot;Z++,lt++,ft++)lt===ot&&(lt=0),ft===ot&&(ft=0),Y[Z]=st(k[Z],k[lt],k[ft]);let z=[],G,at=Y.concat();for(let Z=0,ot=P;Z<ot;Z++){let lt=N[Z];G=[];for(let ft=0,vt=lt.length,qt=vt-1,Dt=ft+1;ft<vt;ft++,qt++,Dt++)qt===vt&&(qt=0),Dt===vt&&(Dt=0),G[ft]=st(lt[ft],lt[qt],lt[Dt]);z.push(G),at=at.concat(G)}let rt;if(p===0)rt=En.triangulateShape(k,N);else{let Z=[],ot=[];for(let lt=0;lt<p;lt++){let ft=lt/p,vt=u*Math.cos(ft*Math.PI/2),qt=g*Math.sin(ft*Math.PI/2)+x;for(let Dt=0,Jt=k.length;Dt<Jt;Dt++){let $t=H(k[Dt],Y[Dt],qt);pt($t.x,$t.y,-vt),ft===0&&Z.push($t)}for(let Dt=0,Jt=P;Dt<Jt;Dt++){let $t=N[Dt];G=z[Dt];let U=[];for(let jt=0,re=$t.length;jt<re;jt++){let R=H($t[jt],G[jt],qt);pt(R.x,R.y,-vt),ft===0&&U.push(R)}ft===0&&ot.push(U)}}rt=En.triangulateShape(Z,ot)}let St=rt.length,bt=g+x;for(let Z=0;Z<F;Z++){let ot=h?H(C[Z],at[Z],bt):C[Z];b?(S.copy(M.normals[0]).multiplyScalar(ot.x),w.copy(M.binormals[0]).multiplyScalar(ot.y),_.copy(y[0]).add(S).add(w),pt(_.x,_.y,_.z)):pt(ot.x,ot.y,0)}for(let Z=1;Z<=d;Z++)for(let ot=0;ot<F;ot++){let lt=h?H(C[ot],at[ot],bt):C[ot];b?(S.copy(M.normals[Z]).multiplyScalar(lt.x),w.copy(M.binormals[Z]).multiplyScalar(lt.y),_.copy(y[Z]).add(S).add(w),pt(_.x,_.y,_.z)):pt(lt.x,lt.y,f/d*Z)}for(let Z=p-1;Z>=0;Z--){let ot=Z/p,lt=u*Math.cos(ot*Math.PI/2),ft=g*Math.sin(ot*Math.PI/2)+x;for(let vt=0,qt=k.length;vt<qt;vt++){let Dt=H(k[vt],Y[vt],ft);pt(Dt.x,Dt.y,f+lt)}for(let vt=0,qt=N.length;vt<qt;vt++){let Dt=N[vt];G=z[vt];for(let Jt=0,$t=Dt.length;Jt<$t;Jt++){let U=H(Dt[Jt],G[Jt],ft);b?pt(U.x,U.y+y[d-1].y,y[d-1].x+lt):pt(U.x,U.y,f+lt)}}}Bt(),J();function Bt(){let Z=s.length/3;if(h){let ot=0,lt=F*ot;for(let ft=0;ft<St;ft++){let vt=rt[ft];Q(vt[2]+lt,vt[1]+lt,vt[0]+lt)}ot=d+p*2,lt=F*ot;for(let ft=0;ft<St;ft++){let vt=rt[ft];Q(vt[0]+lt,vt[1]+lt,vt[2]+lt)}}else{for(let ot=0;ot<St;ot++){let lt=rt[ot];Q(lt[2],lt[1],lt[0])}for(let ot=0;ot<St;ot++){let lt=rt[ot];Q(lt[0]+F*d,lt[1]+F*d,lt[2]+F*d)}}n.addGroup(Z,s.length/3-Z,0)}function J(){let Z=s.length/3,ot=0;tt(k,ot),ot+=k.length;for(let lt=0,ft=N.length;lt<ft;lt++){let vt=N[lt];tt(vt,ot),ot+=vt.length}n.addGroup(Z,s.length/3-Z,1)}function tt(Z,ot){let lt=Z.length;for(;--lt>=0;){let ft=lt,vt=lt-1;vt<0&&(vt=Z.length-1);for(let qt=0,Dt=d+p*2;qt<Dt;qt++){let Jt=F*qt,$t=F*(qt+1),U=ot+ft+Jt,jt=ot+vt+Jt,re=ot+vt+$t,R=ot+ft+$t;dt(U,jt,re,R)}}}function pt(Z,ot,lt){c.push(Z),c.push(ot),c.push(lt)}function Q(Z,ot,lt){xt(Z),xt(ot),xt(lt);let ft=s.length/3,vt=v.generateTopUV(n,s,ft-3,ft-2,ft-1);Zt(vt[0]),Zt(vt[1]),Zt(vt[2])}function dt(Z,ot,lt,ft){xt(Z),xt(ot),xt(ft),xt(ot),xt(lt),xt(ft);let vt=s.length/3,qt=v.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);Zt(qt[0]),Zt(qt[1]),Zt(qt[3]),Zt(qt[1]),Zt(qt[2]),Zt(qt[3])}function xt(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function Zt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _m(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new da[s.type]().fromJSON(s)),new i(n,t.options)}},xm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],d=t[s*3+1];return[new yt(r,o),new yt(a,c),new yt(l,d)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],d=t[n*3+1],f=t[n*3+2],h=t[s*3],u=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-d)<Math.abs(o-l)?[new yt(o,1-c),new yt(l,1-f),new yt(h,1-g),new yt(x,1-m)]:[new yt(a,1-c),new yt(d,1-f),new yt(u,1-g),new yt(p,1-m)]}};function _m(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ic=class i extends oa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var gi=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,f=t/a,h=e/c,u=[],g=[],x=[],p=[];for(let m=0;m<d;m++){let v=m*h-o;for(let y=0;y<l;y++){let b=y*f-r;g.push(b,-v,0),x.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let y=v+l*m,b=v+l*(m+1),M=v+1+l*(m+1),w=v+1+l*m;u.push(y,b,w),u.push(b,M,w)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pc=class i extends Ee{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],d=[],f=t,h=(e-t)/s,u=new L,g=new yt;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*o;u.x=f*Math.cos(m),u.y=f*Math.sin(m),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,d.push(g.x,g.y)}f+=h}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let v=m+p,y=v,b=v+n+1,M=v+n+2,w=v+1;a.push(y,b,w),a.push(b,M,w)}}this.setIndex(a),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},kr=class i extends Ee{constructor(t=new Ii([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let d=0;d<t.length;d++)l(t[d]),this.addGroup(a,c,d),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(o,2));function l(d){let f=s.length/3,h=d.extractPoints(e),u=h.shape,g=h.holes;En.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];En.isClockWise(v)===!0&&(g[p]=v.reverse())}let x=En.triangulateShape(u,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];u=u.concat(v)}for(let p=0,m=u.length;p<m;p++){let v=u[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=x.length;p<m;p++){let v=x[p],y=v[0]+f,b=v[1]+f,M=v[2]+f;n.push(y,b,M),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ym(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function ym(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ks=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,d=[],f=new L,h=new L,u=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let v=[],y=m/n,b=o+y*a,M=t*Math.cos(b),w=Math.sqrt(t*t-M*M),S=0;m===0&&o===0?S=.5/e:m===n&&c===Math.PI&&(S=-.5/e);for(let _=0;_<=e;_++){let A=_/e,C=s+A*r;f.x=-w*Math.cos(C),f.y=M,f.z=w*Math.sin(C),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),p.push(A+S,1-y),v.push(l++)}d.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let y=d[m][v+1],b=d[m][v],M=d[m+1][v],w=d[m+1][v+1];(m!==0||o>0)&&u.push(y,b,w),(m!==n-1||c<Math.PI)&&u.push(b,M,w)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Lc=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],d=[],f=[],h=new L,u=new L,g=new L;for(let x=0;x<=n;x++){let p=o+x/n*a;for(let m=0;m<=s;m++){let v=m/s*r;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),l.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),g.subVectors(u,h).normalize(),d.push(g.x,g.y,g.z),f.push(m/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,y=(s+1)*(x-1)+p,b=(s+1)*x+p;c.push(m,v,b),c.push(v,y,b)}this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Nc=class i extends Ee{constructor(t=new Lr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new yt,d=new L,f=[],h=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function x(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),v(),m()}function p(y){d=t.getPointAt(y/e,d);let b=o.normals[y],M=o.binormals[y];for(let w=0;w<=s;w++){let S=w/s*Math.PI*2,_=Math.sin(S),A=-Math.cos(S);c.x=A*b.x+_*M.x,c.y=A*b.y+_*M.y,c.z=A*b.z+_*M.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=d.x+n*c.x,a.y=d.y+n*c.y,a.z=d.z+n*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let b=1;b<=s;b++){let M=(s+1)*(y-1)+(b-1),w=(s+1)*y+(b-1),S=(s+1)*y+b,_=(s+1)*(y-1)+b;g.push(M,w,_),g.push(w,S,_)}}function v(){for(let y=0;y<=e;y++)for(let b=0;b<=s;b++)l.x=y/e,l.y=b/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new da[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Dc=class extends Ee{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new L,r=new L;if(t.index!==null){let o=t.attributes.position,a=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,d=c.length;l<d;++l){let f=c[l],h=f.start,u=f.count;for(let g=h,x=h+u;g<x;g+=3)for(let p=0;p<3;p++){let m=a.getX(g+p),v=a.getX(g+(p+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,v),Vd(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let d=3*a+l,f=3*a+(l+1)%3;s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,f),Vd(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ne(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Vd(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Qi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Hd(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Hd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=Qi(i[e]);for(let s in n)t[s]=n[s]}return t}function Hd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var ku={clone:Qi,merge:en},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=vm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fa=class extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pa=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ma=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ga=class extends Pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _c:r=t,a=2*e-n;break;case yc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case _c:o=t,c=2*n-e;break;case yc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,m=-h*p+2*h*x-h*g,v=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*g+1,y=(-1-u)*p+(1.5+u)*x+.5*g,b=u*p-u*x;for(let M=0;M!==a;++M)r[M]=m*o[d+M]+v*o[l+M]+y*o[c+M]+b*o[f+M];return r}},xa=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),f=1-d;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*d;return r}},_a=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ya=class extends Pi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this.inTangents,f=this.outTangents;if(!d||!f){let g=(n-e)/(s-e),x=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*x+o[c+p]*g;return r}let h=a*2,u=t-1;for(let g=0;g!==a;++g){let x=o[l+g],p=o[c+g],m=u*h+g*2,v=f[m],y=f[m+1],b=t*h+g*2,M=d[b],w=d[b+1],S=wm(n,e,v,M,s);r[g]=zu(S,x,y,w,p)}return r}};function zu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Sm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function wm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=zu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Sm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),fc(t.settings)&&(n.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pr:e=this.InterpolantFactoryMethodDiscrete;break;case Ko:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break;case gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;fc(this.settings)&&(Gd(this.settings.inTangents,t),Gd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Qt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&dp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,h=f-n,u=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[h+g]||x!==e[u+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let u=0;u!==n;++u)e[h+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,fc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Ko;var Li=class extends yn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=pr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};va.prototype.ValueTypeName="color";var ba=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};ba.prototype.ValueTypeName="number";var Ma=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let d=l+a;l!==d;l+=4)jn.slerpFlat(r,0,o,l-a,o,l,c);return r}},zr=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends yn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=pr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="vector";var wa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return l.push(d,f),this},this.removeHandler=function(d){let f=l.indexOf(d);return f!==-1&&l.splice(f,2),this},this.getHandler=function(d){for(let f=0,h=l.length;f<h;f+=2){let u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vu=new wa,Ea=class{constructor(t){this.manager=t!==void 0?t:Vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zi=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vr=class extends Zi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},pc=new ve,Wd=new L,Xd=new L,zs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wd),Xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(pc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Rs||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bo=new L,ko=new jn,qn=new L,Hr=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bo,ko,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,ko,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Bo,ko,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,ko,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ti=new L,$d=new yt,qd=new yt,We=class extends Hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$i*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $i*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,$d,qd),e.subVectors(qd,$d)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Es*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Uc=class extends zs{constructor(){super(new We(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=$i*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Fc=class extends Zi{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Uc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Oc=class extends zs{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0}},Gr=class extends Zi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Oc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Vs=class extends Hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bc=class extends zs{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Zi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Bc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var kc=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var bs=-90,Ms=1,Aa=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(bs,Ms,t,e);s.layers=this.layers,this.add(s);let r=new We(bs,Ms,t,e);r.layers=this.layers,this.add(r);let o=new We(bs,Ms,t,e);o.layers=this.layers,this.add(o);let a=new We(bs,Ms,t,e);a.layers=this.layers,this.add(a);let c=new We(bs,Ms,t,e);c.layers=this.layers,this.add(c);let l=new We(bs,Ms,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,d]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(f,h,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ta=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},zc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Em.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Em(){this._document.hidden===!1&&this.reset()}var xh="\\[\\]\\.:\\/",Am=new RegExp("["+xh+"]","g"),_h="[^"+xh+"]",Tm="[^"+xh.replace("\\.","")+"]",Cm=/((?:WC+[\/:])*)/.source.replace("WC",_h),Rm=/(WCOD+)?/.source.replace("WCOD",Tm),Im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),Lm=new RegExp("^"+Cm+Rm+Im+Pm+"$"),Nm=["material","materials","bones","map"],Vc=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Am,"")}static parseTrackName(t){let e=Lm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Vc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $v=new Float32Array(1);var Hc=class extends ea{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Yd=new ve,Wr=class{constructor(t,e,n=0,s=1/0){this.ray=new qi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yd),this}intersectObject(t,e=!0,n=[]){return Gc(t,this,n,e),n.sort(Zd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Gc(t[s],this,n,e);return n.sort(Zd),n}};function Zd(i,t){return i.distance-t.distance}function Gc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Gc(r[o],t,e,!0)}}var Wc=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Jd=new L,zo=new L,Ss=new L,ws=new L,mc=new L,Dm=new L,Um=new L,Xc=class{constructor(t=new L,e=new L){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Jd.subVectors(t,this.start),zo.subVectors(this.end,this.start);let n=zo.dot(zo);if(n===0)return 0;let r=zo.dot(Jd)/n;return e&&(r=se(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Dm,n=Um){let s=10000000000000001e-32,r,o,a=this.start,c=t.start,l=this.end,d=t.end;Ss.subVectors(l,a),ws.subVectors(d,c),mc.subVectors(a,c);let f=Ss.dot(Ss),h=ws.dot(ws),u=ws.dot(mc);if(f<=s&&h<=s)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(f<=s)r=0,o=u/h,o=se(o,0,1);else{let g=Ss.dot(mc);if(h<=s)o=0,r=se(-g/f,0,1);else{let x=Ss.dot(ws),p=f*h-x*x;p!==0?r=se((x*u-g*h)/p,0,1):r=0,o=(x*r+u)/h,o<0?(o=0,r=se(-g/f,0,1)):o>1&&(o=1,r=se((x-g)/f,0,1))}}return e.copy(a).addScaledVector(Ss,r),n.copy(c).addScaledVector(ws,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function yh(i,t,e,n){let s=Fm(n);switch(e){case hh:return i*t;case Da:return i*t/s.components*s.byteLength;case Ua:return i*t/s.components*s.byteLength;case Oi:return i*t*2/s.components*s.byteLength;case Fa:return i*t*2/s.components*s.byteLength;case dh:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case Oa:return i*t*4/s.components*s.byteLength;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jr:case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:case Va:return Math.max(i,16)*Math.max(t,8)/4;case Ba:case za:return Math.max(i,8)*Math.max(t,8)/2;case Ha:case Ga:case Xa:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:case jr:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ll:case cl:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qr:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fm(i){switch(i){case un:case oh:return{byteLength:1,components:1};case Xs:case ah:case zn:return{byteLength:2,components:1};case La:case Na:return{byteLength:2,components:4};case kn:case Pa:case Tn:return{byteLength:4,components:1};case lh:case ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function hf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bm(i){let t=new WeakMap;function e(a,c){let l=a.array,d=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,d),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let d=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,d);else{f.sort((u,g)=>u.start-g.start);let h=0;for(let u=1;u<f.length;u++){let g=f[h],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];i.bufferSubData(l,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,$m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qm=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jm=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,cg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ag=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ig=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fg=`PhysicalMaterial material;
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
#endif`,Og=`uniform sampler2D dfgLUT;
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
}`,Bg=`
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`#ifdef USE_MORPHTARGETS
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
#endif`,n0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,c0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,T0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,R0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`#include <common>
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
}`,$0=`#if DEPTH_PACKING == 3200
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
}`,q0=`#define DISTANCE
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
}`,Y0=`#define DISTANCE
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`uniform float scale;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#define LAMBERT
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define MATCAP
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
}`,sx=`#define MATCAP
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
}`,rx=`#define NORMAL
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
}`,ox=`#define NORMAL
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
}`,ax=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,cx=`#define STANDARD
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
}`,hx=`#define STANDARD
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
}`,dx=`#define TOON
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
}`,ux=`#define TOON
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
}`,fx=`uniform float size;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 color;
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
}`,xx=`uniform float rotation;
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
}`,_x=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:km,alphahash_pars_fragment:zm,alphamap_fragment:Vm,alphamap_pars_fragment:Hm,alphatest_fragment:Gm,alphatest_pars_fragment:Wm,aomap_fragment:Xm,aomap_pars_fragment:$m,batching_pars_vertex:qm,batching_vertex:Ym,begin_vertex:Zm,beginnormal_vertex:Jm,bsdfs:Km,iridescence_fragment:jm,bumpmap_pars_fragment:Qm,clipping_planes_fragment:tg,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:og,color_vertex:ag,common:lg,cube_uv_reflection_fragment:cg,defaultnormal_vertex:hg,displacementmap_pars_vertex:dg,displacementmap_vertex:ug,emissivemap_fragment:fg,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:xg,envmap_common_pars_fragment:_g,envmap_pars_fragment:yg,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Pg,envmap_vertex:bg,fog_vertex:Mg,fog_pars_vertex:Sg,fog_fragment:wg,fog_pars_fragment:Eg,gradientmap_pars_fragment:Ag,lightmap_pars_fragment:Tg,lights_lambert_fragment:Cg,lights_lambert_pars_fragment:Rg,lights_pars_begin:Ig,lights_toon_fragment:Lg,lights_toon_pars_fragment:Ng,lights_phong_fragment:Dg,lights_phong_pars_fragment:Ug,lights_physical_fragment:Fg,lights_physical_pars_fragment:Og,lights_fragment_begin:Bg,lights_fragment_maps:kg,lights_fragment_end:zg,lightprobes_pars_fragment:Vg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:Xg,map_fragment:$g,map_pars_fragment:qg,map_particle_fragment:Yg,map_particle_pars_fragment:Zg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:Kg,morphinstance_vertex:jg,morphcolor_vertex:Qg,morphnormal_vertex:t0,morphtarget_pars_vertex:e0,morphtarget_vertex:n0,normal_fragment_begin:i0,normal_fragment_maps:s0,normal_pars_fragment:r0,normal_pars_vertex:o0,normal_vertex:a0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:c0,clearcoat_normal_fragment_maps:h0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:u0,opaque_fragment:f0,packing:p0,premultiplied_alpha_fragment:m0,project_vertex:g0,dithering_fragment:x0,dithering_pars_fragment:_0,roughnessmap_fragment:y0,roughnessmap_pars_fragment:v0,shadowmap_pars_fragment:b0,shadowmap_pars_vertex:M0,shadowmap_vertex:S0,shadowmask_pars_fragment:w0,skinbase_vertex:E0,skinning_pars_vertex:A0,skinning_vertex:T0,skinnormal_vertex:C0,specularmap_fragment:R0,specularmap_pars_fragment:I0,tonemapping_fragment:P0,tonemapping_pars_fragment:L0,transmission_fragment:N0,transmission_pars_fragment:D0,uv_pars_fragment:U0,uv_pars_vertex:F0,uv_vertex:O0,worldpos_vertex:B0,background_vert:k0,background_frag:z0,backgroundCube_vert:V0,backgroundCube_frag:H0,cube_vert:G0,cube_frag:W0,depth_vert:X0,depth_frag:$0,distance_vert:q0,distance_frag:Y0,equirect_vert:Z0,equirect_frag:J0,linedashed_vert:K0,linedashed_frag:j0,meshbasic_vert:Q0,meshbasic_frag:tx,meshlambert_vert:ex,meshlambert_frag:nx,meshmatcap_vert:ix,meshmatcap_frag:sx,meshnormal_vert:rx,meshnormal_frag:ox,meshphong_vert:ax,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:hx,meshtoon_vert:dx,meshtoon_frag:ux,points_vert:fx,points_frag:px,shadow_vert:mx,shadow_frag:gx,sprite_vert:xx,sprite_frag:_x},It={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},si={basic:{uniforms:en([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:en([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:en([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:en([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:en([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new te(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:en([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:en([It.points,It.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:en([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:en([It.common,It.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:en([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:en([It.sprite,It.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:en([It.common,It.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:en([It.lights,It.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};si.physical={uniforms:en([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var xl={r:0,b:0,g:0},yx=new ve,df=new ie;df.set(-1,0,0,0,1,0,0,0,1);function vx(i,t,e,n,s,r){let o=new te(0),a=s===!0?0:1,c,l,d=null,f=0,h=null;function u(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let b=v.backgroundBlurriness>0;y=t.get(y,b)}return y}function g(v){let y=!1,b=u(v);b===null?p(o,a):b&&b.isColor&&(p(b,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){let b=u(y);b&&(b.isCubeTexture||b.mapping===$r)?(l===void 0&&(l=new me(new Be(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Qi(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yx.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(df),l.material.toneMapped=ue.getTransfer(b.colorSpace)!==ye,(d!==b||f!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=b,f=b.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new me(new gi(2,2),new _n({name:"BackgroundMaterial",uniforms:Qi(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ue.getTransfer(b.colorSpace)!==ye,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||f!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=b,f=b.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(xl,gh(i)),e.buffers.color.setClear(xl.r,xl.g,xl.b,y,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:g,addToRenderList:x,dispose:m}}function bx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(N,D,I,P,k){let H=!1,F=f(N,P,I,D);r!==F&&(r=F,l(r.object)),H=u(N,P,I,k),H&&g(N,P,I,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,b(N,D,I,P),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function d(N){return i.deleteVertexArray(N)}function f(N,D,I,P){let k=P.wireframe===!0,H=n[D.id];H===void 0&&(H={},n[D.id]=H);let F=N.isInstancedMesh===!0?N.id:0,st=H[F];st===void 0&&(st={},H[F]=st);let Y=st[I.id];Y===void 0&&(Y={},st[I.id]=Y);let z=Y[k];return z===void 0&&(z=h(c()),Y[k]=z),z}function h(N){let D=[],I=[],P=[];for(let k=0;k<e;k++)D[k]=0,I[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:P,object:N,attributes:{},index:null}}function u(N,D,I,P){let k=r.attributes,H=D.attributes,F=0,st=I.getAttributes();for(let Y in st)if(st[Y].location>=0){let G=k[Y],at=H[Y];if(at===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(at=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(at=N.instanceColor)),G===void 0||G.attribute!==at||at&&G.data!==at.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function g(N,D,I,P){let k={},H=D.attributes,F=0,st=I.getAttributes();for(let Y in st)if(st[Y].location>=0){let G=H[Y];G===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(G=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(G=N.instanceColor));let at={};at.attribute=G,G&&G.data&&(at.data=G.data),k[Y]=at,F++}r.attributes=k,r.attributesNum=F,r.index=P}function x(){let N=r.newAttributes;for(let D=0,I=N.length;D<I;D++)N[D]=0}function p(N){m(N,0)}function m(N,D){let I=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;I[N]=1,P[N]===0&&(i.enableVertexAttribArray(N),P[N]=1),k[N]!==D&&(i.vertexAttribDivisor(N,D),k[N]=D)}function v(){let N=r.newAttributes,D=r.enabledAttributes;for(let I=0,P=D.length;I<P;I++)D[I]!==N[I]&&(i.disableVertexAttribArray(I),D[I]=0)}function y(N,D,I,P,k,H,F){F===!0?i.vertexAttribIPointer(N,D,I,k,H):i.vertexAttribPointer(N,D,I,P,k,H)}function b(N,D,I,P){x();let k=P.attributes,H=I.getAttributes(),F=D.defaultAttributeValues;for(let st in H){let Y=H[st];if(Y.location>=0){let z=k[st];if(z===void 0&&(st==="instanceMatrix"&&N.instanceMatrix&&(z=N.instanceMatrix),st==="instanceColor"&&N.instanceColor&&(z=N.instanceColor)),z!==void 0){let G=z.normalized,at=z.itemSize,rt=t.get(z);if(rt===void 0)continue;let St=rt.buffer,bt=rt.type,Bt=rt.bytesPerElement,J=bt===i.INT||bt===i.UNSIGNED_INT||z.gpuType===Pa;if(z.isInterleavedBufferAttribute){let tt=z.data,pt=tt.stride,Q=z.offset;if(tt.isInstancedInterleavedBuffer){for(let dt=0;dt<Y.locationSize;dt++)m(Y.location+dt,tt.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let dt=0;dt<Y.locationSize;dt++)p(Y.location+dt);i.bindBuffer(i.ARRAY_BUFFER,St);for(let dt=0;dt<Y.locationSize;dt++)y(Y.location+dt,at/Y.locationSize,bt,G,pt*Bt,(Q+at/Y.locationSize*dt)*Bt,J)}else{if(z.isInstancedBufferAttribute){for(let tt=0;tt<Y.locationSize;tt++)m(Y.location+tt,z.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let tt=0;tt<Y.locationSize;tt++)p(Y.location+tt);i.bindBuffer(i.ARRAY_BUFFER,St);for(let tt=0;tt<Y.locationSize;tt++)y(Y.location+tt,at/Y.locationSize,bt,G,at*Bt,at/Y.locationSize*tt*Bt,J)}}else if(F!==void 0){let G=F[st];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(Y.location,G);break;case 3:i.vertexAttrib3fv(Y.location,G);break;case 4:i.vertexAttrib4fv(Y.location,G);break;default:i.vertexAttrib1fv(Y.location,G)}}}}v()}function M(){A();for(let N in n){let D=n[N];for(let I in D){let P=D[I];for(let k in P){let H=P[k];for(let F in H)d(H[F].object),delete H[F];delete P[k]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let D=n[N.id];for(let I in D){let P=D[I];for(let k in P){let H=P[k];for(let F in H)d(H[F].object),delete H[F];delete P[k]}}delete n[N.id]}function S(N){for(let D in n){let I=n[D];for(let P in I){let k=I[P];if(k[N.id]===void 0)continue;let H=k[N.id];for(let F in H)d(H[F].object),delete H[F];delete k[N.id]}}}function _(N){for(let D in n){let I=n[D],P=N.isInstancedMesh===!0?N.id:0,k=I[P];if(k!==void 0){for(let H in k){let F=k[H];for(let st in F)d(F[st].object),delete F[st];delete k[H]}delete I[P],Object.keys(I).length===0&&delete n[D]}}}function A(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Mx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),e.update(l,n,d))}function a(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let h=0;for(let u=0;u<d;u++)h+=l[u];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Sx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Cn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let _=S===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==un&&S!==Tn&&!_&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(Kt("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:M,samples:w}}function wx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new mn,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let u=f.length!==0||h||n!==0||s;return s=h,n=f.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=d(f,h,0)},this.setState=function(f,h,u){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?d(null):l();else{let v=r?0:n,y=v*4,b=m.clippingState||null;c.value=b,b=d(g,h,y,u);for(let M=0;M!==y;++M)b[M]=e[M];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,h,u,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=u+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,b=u;y!==x;++y,b+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(p,b),p[b+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Ys=4,Ex=6,Ax=20,Tx=256,to=new Vs,Hu=new te,vh=null,bh=0,Mh=0,Sh=!1,Cx=new L,ts=new L,yl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Cx}=r;vh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(vh,bh,Mh),this._renderer.xr.enabled=Sh,t.scissorTest=!1,qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Di||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:zn,format:Cn,colorSpace:mr,depthBuffer:!1},s=Gu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Rx(r)),this._blurMaterial=Px(r,t,e),this._ggxMaterial=Ix(r,t,e)}return s}_compileMaterial(t){let e=new me(new Ee,t);this._renderer.compile(e,to)}_sceneToCubeUV(t,e,n,s,r){let c=new We(90,1,e,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(Hu),f.toneMapping=Bn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new me(new Be,new Fn({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,p=x.material,m=!1,v=t.background;v?v.isColor&&(p.color.copy(v),t.background=null,m=!0):(p.color.copy(Hu),m=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[y],r.y,r.z)):b===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[y]));let M=this._cubeSize;qs(s,b*M,y>2?M:0,M,M),f.setRenderTarget(s),m&&f.render(x,c),f.render(t,c)}f.toneMapping=u,f.autoClear=h,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Di||t.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;qs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,to)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),f=Math.sqrt(l*l-d*d),h=l*1.25,u=f*h,{_lodMax:g}=this,x=this._sizeLods[n],p=3*x*(n>g-Ys?n-g+Ys:0),m=4*(this._cubeSize-x);c.envMap.value=t.texture,c.roughness.value=u,c.mipInt.value=g-e,qs(r,p,m,3*x,2*x),s.setRenderTarget(r),s.render(a,to),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,qs(t,p,m,3*x,2*x),s.setRenderTarget(t),s.render(a,to)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,o),this._blurPass(r,t,n,n,o)}_blurPass(t,e,n,s,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;let l=a.uniforms;l.envMap.value=t.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let d=this._sizeLods[s],f=3*d*(s>this._lodMax-Ys?s-this._lodMax+Ys:0),h=4*(this._cubeSize-d);qs(e,f,h,3*d,2*d),o.setRenderTarget(e),o.render(c,to)}};function Rx(i){let t=[],e=[],n=i,s=i-Ys+1+Ex;for(let r=0;r<s;r++){let o=Math.pow(2,n);t.push(o);let a=1/(o-2),c=-a,l=1+a,d=[c,c,l,c,l,l,c,c,l,l,c,l],f=6,h=6,u=3,g=new Float32Array(u*h*f),x=new Float32Array(u*h*f);for(let m=0;m<f;m++){let v=m%3*2/3-1,y=m>2?0:-1,b=[v,y,0,v+2/3,y,0,v+2/3,y+1,0,v,y,0,v+2/3,y+1,0,v,y+1,0];g.set(b,u*h*m);for(let M=0;M<h;M++){let w=d[M*2]*2-1,S=d[M*2+1]*2-1;m===0?ts.set(1,S,w):m===1?ts.set(-w,1,-S):m===2?ts.set(-w,S,1):m===3?ts.set(-1,S,-w):m===4?ts.set(-w,-1,S):ts.set(w,S,-1),ts.toArray(x,(m*h+M)*u)}}let p=new Ee;p.setAttribute("position",new tn(g,u)),p.setAttribute("outputDirection",new tn(x,u)),e.push(new me(p,null)),n>Ys&&n--}return{lodMeshes:e,sizeLods:t}}function Gu(i,t,e){let n=new dn(i,t,e);return n.texture.mapping=$r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ix(i,t,e){return new _n({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Tx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Px(i,t,e){return new _n({name:"SphericalGaussianBlur",defines:{SAMPLES:Ax,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Wu(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Xu(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Ml(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var vl=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ni});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===Ui&&(e.minFilter=Ze),new Aa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};function Lx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,u=!1){return h==null?null:u?o(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===Ca||u===Ra)if(t.has(h)){let g=t.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new vl(g.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",l),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){let u=h.mapping,g=u===Ca||u===Ra,x=u===Di||u===ji;if(g||x){let p=e.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new yl(i)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let v=h.image;return g&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new yl(i)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",d),p.texture):null}}}return h}function a(h,u){return u===Ca?h.mapping=Di:u===Ra&&(h.mapping=ji),h}function c(h){let u=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&u++;return u===g}function l(h){let u=h.target;u.removeEventListener("dispose",l);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function d(h){let u=h.target;u.removeEventListener("dispose",d);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Nx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xi("WebGLRenderer: "+n+" extension not supported."),s}}}function Dx(i,t,e,n){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];let u=r.get(h);u&&(t.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(f){let h=f.attributes;for(let u in h)t.update(h[u],i.ARRAY_BUFFER)}function l(f){let h=[],u=f.index,g=f.attributes.position,x=0;if(g===void 0)return;if(u!==null){let v=u.array;x=u.version;for(let y=0,b=v.length;y<b;y+=3){let M=v[y+0],w=v[y+1],S=v[y+2];h.push(M,w,w,S,S,M)}}else{let v=g.array;x=g.version;for(let y=0,b=v.length/3-1;y<b;y+=3){let M=y+0,w=y+1,S=y+2;h.push(M,w,w,S,S,M)}}let p=new(g.count>=65535?Mr:br)(h,1);p.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,p)}function d(f){let h=r.get(f);if(h){let u=f.index;u!==null&&h.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:d}}function Ux(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*o),e.update(h,n,1)}function l(f,h,u){u!==0&&(i.drawElementsInstanced(n,h,r,f*o,u),e.update(h,n,u))}function d(f,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,u);let x=0;for(let p=0;p<u;p++)x+=h[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function Fx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ox(i,t,e){let n=new WeakMap,s=new Pe;function r(o,a,c){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0,h=n.get(a);if(h===void 0||h.count!==f){let A=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;u===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let b=a.attributes.position.count*y,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*M*4*f),S=new yr(w,b,M,f);S.type=Tn,S.needsUpdate=!0;let _=y*4;for(let C=0;C<f;C++){let N=p[C],D=m[C],I=v[C],P=b*M*4*C;for(let k=0;k<N.count;k++){let H=k*_;u===!0&&(s.fromBufferAttribute(N,k),w[P+H+0]=s.x,w[P+H+1]=s.y,w[P+H+2]=s.z,w[P+H+3]=0),g===!0&&(s.fromBufferAttribute(D,k),w[P+H+4]=s.x,w[P+H+5]=s.y,w[P+H+6]=s.z,w[P+H+7]=0),x===!0&&(s.fromBufferAttribute(I,k),w[P+H+8]=s.x,w[P+H+9]=s.y,w[P+H+10]=s.z,w[P+H+11]=I.itemSize===4?s.w:1)}}h={count:f,texture:S,size:new yt(b,M)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let g=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Bx(i,t,e,n,s){let r=new WeakMap;function o(l){let d=s.render.frame,f=l.geometry,h=t.get(l,f);if(r.get(h)!==d&&(t.update(h),r.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return h}function a(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:a}}var kx={[Qc]:"LINEAR_TONE_MAPPING",[th]:"REINHARD_TONE_MAPPING",[eh]:"CINEON_TONE_MAPPING",[Xr]:"ACES_FILMIC_TONE_MAPPING",[ih]:"AGX_TONE_MAPPING",[sh]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function zx(i,t,e,n,s,r){let o=new dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new Ee;l.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ne([0,2,0,0,2,0],2));let d=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new me(l,d),h=new Vs(-1,1,1,-1,0,1),u=null,g=null,x=!1,p,m=null,v=[],y=!1;this.setSize=function(b,M){o.setSize(b,M),a!==null&&a.setSize(b,M),c!==null&&c.setSize(b,M);for(let w=0;w<v.length;w++){let S=v[w];S.setSize&&S.setSize(b,M)}},this.setEffects=function(b){v=b,y=v.length>0&&v[0].isRenderPass===!0;let M=o.width,w=o.height;v.length>0&&a===null&&(a=new dn(M,w,{type:zn,depthBuffer:!1,stencilBuffer:!1}),c=new dn(M,w,{type:zn,depthBuffer:!1,stencilBuffer:!1}));for(let S=0;S<v.length;S++){let _=v[S];_.setSize&&_.setSize(M,w)}},this.begin=function(b,M){if(x||b.toneMapping===Bn&&v.length===0)return!1;if(m=M,M!==null){let w=M.width,S=M.height;(o.width!==w||o.height!==S)&&this.setSize(w,S)}return y===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=Bn,!0},this.hasRenderPass=function(){return y},this.end=function(b,M){b.toneMapping=p,x=!0;let w=o,S=a;for(let _=0;_<v.length;_++){let A=v[_];A.enabled!==!1&&(A.render(b,S,w,M),A.needsSwap!==!1&&(w=S,S=S===a?c:a))}if(u!==b.outputColorSpace||g!==b.toneMapping){u=b.outputColorSpace,g=b.toneMapping,d.defines={},ue.getTransfer(u)===ye&&(d.defines.SRGB_TRANSFER="");let _=kx[g];_&&(d.defines[_]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=w.texture,b.setRenderTarget(m),b.render(f,h),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),d.dispose()}}var uf=new an,Ah=new Ri(1,1),ff=new yr,pf=new ta,mf=new Ar,$u=[],qu=[],Yu=new Float32Array(16),Zu=new Float32Array(9),Ju=new Float32Array(4);function Js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$u[s];if(r===void 0&&(r=new Float32Array(s),$u[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sl(i,t){let e=qu[t];e===void 0&&(e=new Int32Array(t),qu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function Xx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;Ju.set(n),i.uniformMatrix2fv(this.addr,!1,Ju),ze(e,n)}}function $x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;Zu.set(n),i.uniformMatrix3fv(this.addr,!1,Zu),ze(e,n)}}function qx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;Yu.set(n),i.uniformMatrix4fv(this.addr,!1,Yu),ze(e,n)}}function Yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function jx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function n_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ah.compareFunction=e.isReversedDepthBuffer()?gl:ml,r=Ah):r=uf,e.setTexture2D(t||r,s)}function i_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pf,s)}function s_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||mf,s)}function r_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ff,s)}function o_(i){switch(i){case 5126:return Vx;case 35664:return Hx;case 35665:return Gx;case 35666:return Wx;case 35674:return Xx;case 35675:return $x;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return Kx;case 5125:return jx;case 36294:return Qx;case 36295:return t_;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}function a_(i,t){i.uniform1fv(this.addr,t)}function l_(i,t){let e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function c_(i,t){let e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function h_(i,t){let e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function d_(i,t){let e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function u_(i,t){let e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function f_(i,t){let e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function p_(i,t){i.uniform1iv(this.addr,t)}function m_(i,t){i.uniform2iv(this.addr,t)}function g_(i,t){i.uniform3iv(this.addr,t)}function x_(i,t){i.uniform4iv(this.addr,t)}function __(i,t){i.uniform1uiv(this.addr,t)}function y_(i,t){i.uniform2uiv(this.addr,t)}function v_(i,t){i.uniform3uiv(this.addr,t)}function b_(i,t){i.uniform4uiv(this.addr,t)}function M_(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ah:o=uf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function S_(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pf,r[o])}function w_(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||mf,r[o])}function E_(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ff,r[o])}function A_(i){switch(i){case 5126:return a_;case 35664:return l_;case 35665:return c_;case 35666:return h_;case 35674:return d_;case 35675:return u_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return __;case 36294:return y_;case 36295:return v_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return E_}}var Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o_(e.type)}},Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A_(e.type)}},Rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},wh=/(\w+)(\])?(\[|\.)?/g;function Ku(i,t){i.seq.push(t),i.map[t.id]=t}function T_(i,t,e){let n=i.name,s=n.length;for(wh.lastIndex=0;;){let r=wh.exec(n),o=wh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ku(e,l===void 0?new Th(a,i,t):new Ch(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Rh(a),Ku(e,f)),e=f}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);T_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ju(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var C_=37297,R_=0;function I_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Qu=new ie;function P_(i){ue._getMatrix(Qu,ue.workingColorSpace,i);let t=`mat3( ${Qu.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case gr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+I_(i.getShaderSource(t),a)}else return r}function L_(i,t){let e=P_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var N_={[Qc]:"Linear",[th]:"Reinhard",[eh]:"Cineon",[Xr]:"ACESFilmic",[ih]:"AgX",[sh]:"Neutral",[nh]:"Custom"};function D_(i,t){let e=N_[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _l=new L;function U_(){ue.getLuminanceCoefficients(_l);let i=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function O_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function no(i){return i!==""}function ef(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var k_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(i){return i.replace(k_,V_)}var z_=new Map;function V_(i,t){let e=ce[t];if(e===void 0){let n=z_.get(t);if(n!==void 0)e=ce[n],Kt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Ih(e)}var H_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(i){return i.replace(H_,G_)}function G_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var W_={[Ji]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function X_(i){return W_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $_={[Di]:"ENVMAP_TYPE_CUBE",[ji]:"ENVMAP_TYPE_CUBE",[$r]:"ENVMAP_TYPE_CUBE_UV"};function q_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":$_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Y_={[ji]:"ENVMAP_MODE_REFRACTION"};function Z_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Y_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var J_={[jc]:"ENVMAP_BLENDING_MULTIPLY",[_u]:"ENVMAP_BLENDING_MIX",[yu]:"ENVMAP_BLENDING_ADD"};function K_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":J_[i.combine]||"ENVMAP_BLENDING_NONE"}function j_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Q_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=X_(e),l=q_(e),d=Z_(e),f=K_(e),h=j_(e),u=F_(e),g=O_(r),x=s.createProgram(),p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(no).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(no).join(`
`),m.length>0&&(m+=`
`)):(p=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),m=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?ce.tonemapping_pars_fragment:"",e.toneMapping!==Bn?D_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,L_("linearToOutputTexel",e.outputColorSpace),U_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),o=Ih(o),o=ef(o,e),o=nf(o,e),a=Ih(a),a=ef(a,e),a=nf(a,e),o=sf(o),a=sf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=v+p+o,b=v+m+a,M=ju(s,s.VERTEX_SHADER,y),w=ju(s,s.FRAGMENT_SHADER,b);s.attachShader(x,M),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(N){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(w)||"",k=D.trim(),H=I.trim(),F=P.trim(),st=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,w);else{let z=tf(s,M,"vertex"),G=tf(s,w,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+k+`
`+z+`
`+G)}else k!==""?Kt("WebGLProgram: Program Info Log:",k):(H===""||F==="")&&(Y=!1);Y&&(N.diagnostics={runnable:st,programLog:k,vertexShader:{log:H,prefix:p},fragmentShader:{log:F,prefix:m}})}s.deleteShader(M),s.deleteShader(w),_=new Zs(s,x),A=B_(s,x)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let A;this.getAttributes=function(){return A===void 0&&S(this),A};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,C_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var ty=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lh(t),e.set(t,n)),n}},Lh=class{constructor(t){this.id=ty++,this.code=t,this.usedTimes=0}};function ey(i){return i===Oi||i===jr||i===Qr}function ny(i,t,e,n,s,r){let o=new Ls,a=new Ph,c=new Set,l=[],d=new Map,f=n.logarithmicDepthBuffer,h=n.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,A,C,N,D,I){let P=N.fog,k=D.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,st=t.get(_.envMap||H,F),Y=st&&st.mapping===$r?st.image.height:null,z=u[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&Kt("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let G=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,at=G!==void 0?G.length:0,rt=0;k.morphAttributes.position!==void 0&&(rt=1),k.morphAttributes.normal!==void 0&&(rt=2),k.morphAttributes.color!==void 0&&(rt=3);let St,bt,Bt,J;if(z){let ge=si[z];St=ge.vertexShader,bt=ge.fragmentShader}else{St=_.vertexShader,bt=_.fragmentShader;let ge=a.getVertexShaderStage(_),fe=a.getFragmentShaderStage(_);a.update(_,ge,fe),Bt=ge.id,J=fe.id}let tt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Q=D.isInstancedMesh===!0,dt=D.isBatchedMesh===!0,xt=!!_.map,Zt=!!_.matcap,Z=!!st,ot=!!_.aoMap,lt=!!_.lightMap,ft=!!_.bumpMap&&_.wireframe===!1,vt=!!_.normalMap,qt=!!_.displacementMap,Dt=!!_.emissiveMap,Jt=!!_.metalnessMap,$t=!!_.roughnessMap,U=_.anisotropy>0,jt=_.clearcoat>0,re=_.dispersion>0,R=_.retroreflectivity>0,E=_.iridescence>0,V=_.sheen>0,$=_.transmission>0,et=U&&!!_.anisotropyMap,gt=jt&&!!_.clearcoatMap,ut=jt&&!!_.clearcoatNormalMap,q=jt&&!!_.clearcoatRoughnessMap,nt=E&&!!_.iridescenceMap,Mt=E&&!!_.iridescenceThicknessMap,Gt=V&&!!_.sheenColorMap,_t=V&&!!_.sheenRoughnessMap,Et=!!_.specularMap,Ht=!!_.specularColorMap,Yt=!!_.specularIntensityMap,ee=$&&!!_.transmissionMap,B=$&&!!_.thicknessMap,At=!!_.gradientMap,it=!!_.alphaMap,Tt=_.alphaTest>0,Rt=!!_.alphaHash,ct=!!_.extensions,Wt=Bn;_.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Wt=i.toneMapping);let kt={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:St,fragmentShader:bt,defines:_.defines,customVertexShaderID:Bt,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:dt,batchingColor:dt&&D._colorsTexture!==null,instancing:Q,instancingColor:Q&&D.instanceColor!==null,instancingMorph:Q&&D.morphTexture!==null,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:xt,matcap:Zt,envMap:Z,envMapMode:Z&&st.mapping,envMapCubeUVHeight:Y,aoMap:ot,lightMap:lt,bumpMap:ft,normalMap:vt,displacementMap:qt,emissiveMap:Dt,normalMapObjectSpace:vt&&_.normalMapType===Mu,normalMapTangentSpace:vt&&_.normalMapType===pl,packedNormalMap:vt&&_.normalMapType===pl&&ey(_.normalMap.format),metalnessMap:Jt,roughnessMap:$t,anisotropy:U,anisotropyMap:et,clearcoat:jt,clearcoatMap:gt,clearcoatNormalMap:ut,clearcoatRoughnessMap:q,dispersion:re,retroreflection:R,iridescence:E,iridescenceMap:nt,iridescenceThicknessMap:Mt,sheen:V,sheenColorMap:Gt,sheenRoughnessMap:_t,specularMap:Et,specularColorMap:Ht,specularIntensityMap:Yt,transmission:$,transmissionMap:ee,thicknessMap:B,gradientMap:At,opaque:_.transparent===!1&&_.blending===Ws&&_.alphaToCoverage===!1,alphaMap:it,alphaTest:Tt,alphaHash:Rt,combine:_.combine,mapUv:xt&&g(_.map.channel),aoMapUv:ot&&g(_.aoMap.channel),lightMapUv:lt&&g(_.lightMap.channel),bumpMapUv:ft&&g(_.bumpMap.channel),normalMapUv:vt&&g(_.normalMap.channel),displacementMapUv:qt&&g(_.displacementMap.channel),emissiveMapUv:Dt&&g(_.emissiveMap.channel),metalnessMapUv:Jt&&g(_.metalnessMap.channel),roughnessMapUv:$t&&g(_.roughnessMap.channel),anisotropyMapUv:et&&g(_.anisotropyMap.channel),clearcoatMapUv:gt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ut&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:_t&&g(_.sheenRoughnessMap.channel),specularMapUv:Et&&g(_.specularMap.channel),specularColorMapUv:Ht&&g(_.specularColorMap.channel),specularIntensityMapUv:Yt&&g(_.specularIntensityMap.channel),transmissionMapUv:ee&&g(_.transmissionMap.channel),thicknessMapUv:B&&g(_.thicknessMap.channel),alphaMapUv:it&&g(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(vt||U),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(xt||it),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&vt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:rt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:xt&&_.map.isVideoTexture===!0&&ue.getTransfer(_.map.colorSpace)===ye,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&ue.getTransfer(_.emissiveMap.colorSpace)===ye,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ei,flipSided:_.side===cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ct&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&_.extensions.multiDraw===!0||dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function p(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)A.push(C),A.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(A,_),v(A,_),A.push(i.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}function m(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapCubeUVHeight),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.morphAttributeCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function v(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let A=u[_.type],C;if(A){let N=si[A];C=ku.clone(N.uniforms)}else C=_.uniforms;return C}function b(_,A){let C=d.get(A);return C!==void 0?++C.usedTimes:(C=new Q_(i,A,_,s),l.push(C),d.set(A,C)),C}function M(_){if(--_.usedTimes===0){let A=l.indexOf(_);l[A]=l[l.length-1],l.pop(),d.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function S(){a.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:S}}function iy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function af(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function a(h,u,g,x,p,m){let v=i[t];return v===void 0?(v={id:h.id,object:h,geometry:u,material:g,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:m},i[t]=v):(v.id=h.id,v.object=h,v.geometry=u,v.material=g,v.materialVariant=o(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=p,v.group=m),t++,v}function c(h,u,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);let y=a(h,u,g,x,p,m);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):e.push(y)}function l(h,u,g,x,p,m){let v=a(h,u,g,x,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function d(h,u){e.length>1&&e.sort(h||sy),n.length>1&&n.sort(u||of),s.length>1&&s.sort(u||of)}function f(){for(let h=t,u=i.length;h<u;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:d}}function ry(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new af,i.set(n,[o])):s>=r.length?(o=new af,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function oy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new te};break;case"SpotLight":e={position:new L,direction:new L,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function ay(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ly=0;function cy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hy(i){let t=new oy,e=ay(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new ve,o=new ve;function a(l){let d=0,f=0,h=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let u=0,g=0,x=0,p=0,m=0,v=0,y=0,b=0,M=0,w=0,S=0,_=0,A=0,C=0;l.sort(cy);for(let D=0,I=l.length;D<I;D++){let P=l[D],k=P.color,H=P.intensity,F=P.distance,st=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Oi?st=P.shadow.map.texture:st=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=k.r*H,f+=k.g*H,h+=k.b*H;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(P.sh.coefficients[Y],H);C++}else if(P.isSunLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,G=e.get(P);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[g]=G,n.sunShadowMap[g]=st;let at=z.getViewportCount();for(let rt=0;rt<at;rt++)n.sunShadowMatrix[x+rt]=z.getMatrix(rt),n.sunShadowCascade[x+rt]=z._cascadeData[rt];x+=at,g++}n.sun[u]=Y,u++}else if(P.isDirectionalLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,G=e.get(P);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=st,n.directionalShadowMatrix[p]=P.shadow.matrix,M++}n.directional[p]=Y,p++}else if(P.isSpotLight){let Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(k).multiplyScalar(H),Y.distance=F,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[v]=Y;let z=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,z.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=z.matrix,P.castShadow){let G=e.get(P);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=st,S++}v++}else if(P.isRectAreaLight){let Y=t.get(P);Y.color.copy(k).multiplyScalar(H),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=Y,y++}else if(P.isPointLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let z=P.shadow,G=e.get(P);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,G.shadowCameraNear=z.camera.near,G.shadowCameraFar=z.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=st,n.pointShadowMatrix[m]=P.shadow.matrix,w++}n.point[m]=Y,m++}else if(P.isHemisphereLight){let Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(H),Y.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[b]=Y,b++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=h;let N=n.hash;(N.sunLength!==u||N.directionalLength!==p||N.pointLength!==m||N.spotLength!==v||N.rectAreaLength!==y||N.hemiLength!==b||N.numSunShadows!==g||N.numDirectionalShadows!==M||N.numPointShadows!==w||N.numSpotShadows!==S||N.numSpotMaps!==_||N.numLightProbes!==C)&&(n.sun.length=u,n.directional.length=p,n.spot.length=v,n.rectArea.length=y,n.point.length=m,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+_-A,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,N.sunLength=u,N.directionalLength=p,N.pointLength=m,N.spotLength=v,N.rectAreaLength=y,N.hemiLength=b,N.numSunShadows=g,N.numDirectionalShadows=M,N.numPointShadows=w,N.numSpotShadows=S,N.numSpotMaps=_,N.numLightProbes=C,n.version=ly++)}function c(l,d){let f=0,h=0,u=0,g=0,x=0,p=0,m=d.matrixWorldInverse;for(let v=0,y=l.length;v<y;v++){let b=l[v];if(b.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),f++}else if(b.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(b.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function lf(i){let t=new hy(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function o(h){e.push(h)}function a(h){n.push(h)}function c(h){s.push(h)}function l(){t.setup(e)}function d(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:d,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function dy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new lf(i),t.set(s,[a])):r>=o.length?(a=new lf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fy=`uniform sampler2D shadow_pass;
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
}`,py=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],my=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],cf=new ve,eo=new L,Eh=new L;function gy(i,t,e){let n=new Ds,s=new yt,r=new yt,o=new Pe,a=new pa,c=new ma,l={},d=e.maxTextureSize,f={[ti]:cn,[cn]:ti,[ei]:ei},h=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:uy,fragmentShader:fy}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ji;let m=this.type;this.render=function(w,S,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Qd&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ji);let A=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ni),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=m!==this.type;I&&S.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=w.length;P<k;P++){let H=w[P],F=H.shadow;if(F===void 0){Kt("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let st=F.getFrameExtents();s.multiply(st),r.copy(F.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/st.x),s.x=r.x*st.x,F.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/st.y),s.y=r.y*st.y,F.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=Y,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Gs){if(H.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new dn(s.x,s.y,{format:Oi,type:zn,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new Ri(s.x,s.y,Tn),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=Jn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Xe,F.map.depthTexture.magFilter=Xe}else H.isPointLight?(F.map=new vl(s.x),F.map.depthTexture=new ra(s.x,kn)):(F.map=new dn(s.x,s.y),F.map.depthTexture=new Ri(s.x,s.y,kn)),F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=Jn,this.type===Ji?(F.map.depthTexture.compareFunction=Y?gl:ml,F.map.depthTexture.minFilter=Ze,F.map.depthTexture.magFilter=Ze):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Xe,F.map.depthTexture.magFilter=Xe);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let z=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();H.isPointLight!==!0&&F.updateMatrices(H,_);for(let G=0;G<z;G++){let at=F.getCamera(G);if(H.isPointLight){let rt=F.camera,St=F.matrix,bt=H.distance||rt.far;bt!==rt.far&&(rt.far=bt,rt.updateProjectionMatrix()),eo.setFromMatrixPosition(H.matrixWorld),rt.position.copy(eo),Eh.copy(rt.position),Eh.add(py[G]),rt.up.copy(my[G]),rt.lookAt(Eh),rt.updateMatrixWorld(),St.makeTranslation(-eo.x,-eo.y,-eo.z),cf.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),F._frustum.setFromProjectionMatrix(cf,rt.coordinateSystem,rt.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,G),i.clear();else{G===0&&(i.setRenderTarget(F.map),i.clear());let rt=F.getViewport(G);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),D.viewport(o)}n=F.getFrustum(G),b(S,_,at,H,this.type)}F.isPointLightShadow!==!0&&this.type===Gs&&v(F,_),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(A,C,N)};function v(w,S){let _=t.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new dn(s.x,s.y,{format:Oi,type:zn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(S,null,_,h,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(S,null,_,u,x,null)}function y(w,S,_,A){let C=null,N=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)C=N;else if(C=_.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let D=C.uuid,I=S.uuid,P=l[D];P===void 0&&(P={},l[D]=P);let k=P[I];k===void 0&&(k=C.clone(),P[I]=k,S.addEventListener("dispose",M)),C=k}if(C.visible=S.visible,C.wireframe=S.wireframe,A===Gs?C.side=S.shadowSide!==null?S.shadowSide:S.side:C.side=S.shadowSide!==null?S.shadowSide:f[S.side],C.alphaMap=S.alphaMap,C.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,C.map=S.map,C.clipShadows=S.clipShadows,C.clippingPlanes=S.clippingPlanes,C.clipIntersection=S.clipIntersection,C.displacementMap=S.displacementMap,C.displacementScale=S.displacementScale,C.displacementBias=S.displacementBias,C.wireframeLinewidth=S.wireframeLinewidth,C.linewidth=S.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let D=i.properties.get(C);D.light=_}return C}function b(w,S,_,A,C){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Gs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let I=t.update(w),P=w.material;if(Array.isArray(P)){let k=I.groups;for(let H=0,F=k.length;H<F;H++){let st=k[H],Y=P[st.materialIndex];if(Y&&Y.visible){let z=y(w,Y,A,C);w.onBeforeShadow(i,w,S,_,I,z,st),i.renderBufferDirect(_,null,I,z,w,st),w.onAfterShadow(i,w,S,_,I,z,st)}}}else if(P.visible){let k=y(w,P,A,C);w.onBeforeShadow(i,w,S,_,I,k,null),i.renderBufferDirect(_,null,I,k,w,null),w.onAfterShadow(i,w,S,_,I,k,null)}}let D=w.children;for(let I=0,P=D.length;I<P;I++)b(D[I],S,_,A,C)}function M(w){w.target.removeEventListener("dispose",M);for(let _ in l){let A=l[_],C=w.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function xy(i,t){function e(){let B=!1,At=new Pe,it=null,Tt=new Pe(0,0,0,0);return{setMask:function(Rt){it!==Rt&&!B&&(i.colorMask(Rt,Rt,Rt,Rt),it=Rt)},setLocked:function(Rt){B=Rt},setClear:function(Rt,ct,Wt,kt,ge){ge===!0&&(Rt*=kt,ct*=kt,Wt*=kt),At.set(Rt,ct,Wt,kt),Tt.equals(At)===!1&&(i.clearColor(Rt,ct,Wt,kt),Tt.copy(At))},reset:function(){B=!1,it=null,Tt.set(-1,0,0,0)}}}function n(){let B=!1,At=!1,it=null,Tt=null,Rt=null;return{setReversed:function(ct){if(At!==ct){let Wt=t.get("EXT_clip_control");ct?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),At=ct;let kt=Rt;Rt=null,this.setClear(kt)}},getReversed:function(){return At},setTest:function(ct){ct?tt(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(ct){it!==ct&&!B&&(i.depthMask(ct),it=ct)},setFunc:function(ct){if(At&&(ct=Nu[ct]),Tt!==ct){switch(ct){case Go:i.depthFunc(i.NEVER);break;case Wo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case qo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=ct}},setLocked:function(ct){B=ct},setClear:function(ct){Rt!==ct&&(Rt=ct,At&&(ct=1-ct),i.clearDepth(ct))},reset:function(){B=!1,it=null,Tt=null,Rt=null,At=!1}}}function s(){let B=!1,At=null,it=null,Tt=null,Rt=null,ct=null,Wt=null,kt=null,ge=null;return{setTest:function(fe){B||(fe?tt(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(fe){At!==fe&&!B&&(i.stencilMask(fe),At=fe)},setFunc:function(fe,K,Ct){(it!==fe||Tt!==K||Rt!==Ct)&&(i.stencilFunc(fe,K,Ct),it=fe,Tt=K,Rt=Ct)},setOp:function(fe,K,Ct){(ct!==fe||Wt!==K||kt!==Ct)&&(i.stencilOp(fe,K,Ct),ct=fe,Wt=K,kt=Ct)},setLocked:function(fe){B=fe},setClear:function(fe){ge!==fe&&(i.clearStencil(fe),ge=fe)},reset:function(){B=!1,At=null,it=null,Tt=null,Rt=null,ct=null,Wt=null,kt=null,ge=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,d={},f={},h={},u=new WeakMap,g=[],x=null,p=!1,m=null,v=null,y=null,b=null,M=null,w=null,S=null,_=new te(0,0,0),A=0,C=!1,N=null,D=null,I=null,P=null,k=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,st=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(Y)[1]),F=st>=1):Y.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),F=st>=2);let z=null,G={},at=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),St=new Pe().fromArray(at),bt=new Pe().fromArray(rt);function Bt(B,At,it,Tt){let Rt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(B,ct),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<it;Wt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(At+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return ct}let J={};J[i.TEXTURE_2D]=Bt(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(Ts),ft(!1),vt($c),tt(i.CULL_FACE),ot(ni);function tt(B){d[B]!==!0&&(i.enable(B),d[B]=!0)}function pt(B){d[B]!==!1&&(i.disable(B),d[B]=!1)}function Q(B,At){return h[B]!==At?(i.bindFramebuffer(B,At),h[B]=At,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=At),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=At),!0):!1}function dt(B,At){let it=g,Tt=!1;if(B){it=u.get(At),it===void 0&&(it=[],u.set(At,it));let Rt=B.textures;if(it.length!==Rt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Wt=Rt.length;ct<Wt;ct++)it[ct]=i.COLOR_ATTACHMENT0+ct;it.length=Rt.length,Tt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(it)}function xt(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let Zt={[Ki]:i.FUNC_ADD,[eu]:i.FUNC_SUBTRACT,[nu]:i.FUNC_REVERSE_SUBTRACT};Zt[iu]=i.MIN,Zt[su]=i.MAX;let Z={[ru]:i.ZERO,[ou]:i.ONE,[au]:i.SRC_COLOR,[Jc]:i.SRC_ALPHA,[fu]:i.SRC_ALPHA_SATURATE,[du]:i.DST_COLOR,[cu]:i.DST_ALPHA,[lu]:i.ONE_MINUS_SRC_COLOR,[Kc]:i.ONE_MINUS_SRC_ALPHA,[uu]:i.ONE_MINUS_DST_COLOR,[hu]:i.ONE_MINUS_DST_ALPHA,[pu]:i.CONSTANT_COLOR,[mu]:i.ONE_MINUS_CONSTANT_COLOR,[gu]:i.CONSTANT_ALPHA,[xu]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(B,At,it,Tt,Rt,ct,Wt,kt,ge,fe){if(B===ni){p===!0&&(pt(i.BLEND),p=!1);return}if(p===!1&&(tt(i.BLEND),p=!0),B!==tu){if(B!==m||fe!==C){if((v!==Ki||M!==Ki)&&(i.blendEquation(i.FUNC_ADD),v=Ki,M=Ki),fe)switch(B){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",B);break}else switch(B){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yc:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",B);break}y=null,b=null,w=null,S=null,_.set(0,0,0),A=0,m=B,C=fe}return}Rt=Rt||At,ct=ct||it,Wt=Wt||Tt,(At!==v||Rt!==M)&&(i.blendEquationSeparate(Zt[At],Zt[Rt]),v=At,M=Rt),(it!==y||Tt!==b||ct!==w||Wt!==S)&&(i.blendFuncSeparate(Z[it],Z[Tt],Z[ct],Z[Wt]),y=it,b=Tt,w=ct,S=Wt),(kt.equals(_)===!1||ge!==A)&&(i.blendColor(kt.r,kt.g,kt.b,ge),_.copy(kt),A=ge),m=B,C=!1}function lt(B,At){B.side===ei?pt(i.CULL_FACE):tt(i.CULL_FACE);let it=B.side===cn;At&&(it=!it),ft(it),B.blending===Ws&&B.transparent===!1?ot(ni):ot(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Tt=B.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Dt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(B){N!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),N=B)}function vt(B){B!==Kd?(tt(i.CULL_FACE),B!==D&&(B===$c?i.cullFace(i.BACK):B===jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),D=B}function qt(B){B!==I&&(F&&i.lineWidth(B),I=B)}function Dt(B,At,it){B?(tt(i.POLYGON_OFFSET_FILL),(P!==At||k!==it)&&(P=At,k=it,o.getReversed()&&(At=-At),i.polygonOffset(At,it))):pt(i.POLYGON_OFFSET_FILL)}function Jt(B){B?tt(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function $t(B){B===void 0&&(B=i.TEXTURE0+H-1),z!==B&&(i.activeTexture(B),z=B)}function U(B,At,it){it===void 0&&(z===null?it=i.TEXTURE0+H-1:it=z);let Tt=G[it];Tt===void 0&&(Tt={type:void 0,texture:void 0},G[it]=Tt),(Tt.type!==B||Tt.texture!==At)&&(z!==it&&(i.activeTexture(it),z=it),i.bindTexture(B,At||J[B]),Tt.type=B,Tt.texture=At)}function jt(){let B=G[z];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(B){Qt("WebGLState:",B)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(B){Qt("WebGLState:",B)}}function E(){try{i.texSubImage2D(...arguments)}catch(B){Qt("WebGLState:",B)}}function V(){try{i.texSubImage3D(...arguments)}catch(B){Qt("WebGLState:",B)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Qt("WebGLState:",B)}}function et(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Qt("WebGLState:",B)}}function gt(){try{i.texStorage2D(...arguments)}catch(B){Qt("WebGLState:",B)}}function ut(){try{i.texStorage3D(...arguments)}catch(B){Qt("WebGLState:",B)}}function q(){try{i.texImage2D(...arguments)}catch(B){Qt("WebGLState:",B)}}function nt(){try{i.texImage3D(...arguments)}catch(B){Qt("WebGLState:",B)}}function Mt(B){return f[B]!==void 0?f[B]:i.getParameter(B)}function Gt(B,At){f[B]!==At&&(i.pixelStorei(B,At),f[B]=At)}function _t(B){St.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),St.copy(B))}function Et(B){bt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),bt.copy(B))}function Ht(B,At){let it=l.get(At);it===void 0&&(it=new WeakMap,l.set(At,it));let Tt=it.get(B);Tt===void 0&&(Tt=i.getUniformBlockIndex(At,B.name),it.set(B,Tt))}function Yt(B,At){let Tt=l.get(At).get(B);c.get(At)!==Tt&&(i.uniformBlockBinding(At,Tt,B.__bindingPointIndex),c.set(At,Tt))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},f={},z=null,G={},h={},u=new WeakMap,g=[],x=null,p=!1,m=null,v=null,y=null,b=null,M=null,w=null,S=null,_=new te(0,0,0),A=0,C=!1,N=null,D=null,I=null,P=null,k=null,St.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:pt,bindFramebuffer:Q,drawBuffers:dt,useProgram:xt,setBlending:ot,setMaterial:lt,setFlipSided:ft,setCullFace:vt,setLineWidth:qt,setPolygonOffset:Dt,setScissorTest:Jt,activeTexture:$t,bindTexture:U,unbindTexture:jt,compressedTexImage2D:re,compressedTexImage3D:R,texImage2D:q,texImage3D:nt,pixelStorei:Gt,getParameter:Mt,updateUBOMapping:Ht,uniformBlockBinding:Yt,texStorage2D:gt,texStorage3D:ut,texSubImage2D:E,texSubImage3D:V,compressedTexSubImage2D:$,compressedTexSubImage3D:et,scissor:_t,viewport:Et,reset:ee}}function _y(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,d=new WeakMap,f=new Set,h,u=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,E){return g?new OffscreenCanvas(R,E):xr("canvas")}function p(R,E,V){let $=1,et=re(R);if((et.width>V||et.height>V)&&($=V/Math.max(et.width,et.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let gt=Math.floor($*et.width),ut=Math.floor($*et.height);h===void 0&&(h=x(gt,ut));let q=E?x(gt,ut):h;return q.width=gt,q.height=ut,q.getContext("2d").drawImage(R,0,0,gt,ut),Kt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+gt+"x"+ut+")."),q}else return"data"in R&&Kt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function m(R){return R.generateMipmaps}function v(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,E,V,$,et,gt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ut;$&&(ut=t.get("EXT_texture_norm16"),ut||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=E;if(E===i.RED&&(V===i.FLOAT&&(q=i.R32F),V===i.HALF_FLOAT&&(q=i.R16F),V===i.UNSIGNED_BYTE&&(q=i.R8),V===i.UNSIGNED_SHORT&&ut&&(q=ut.R16_EXT),V===i.SHORT&&ut&&(q=ut.R16_SNORM_EXT)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.R8UI),V===i.UNSIGNED_SHORT&&(q=i.R16UI),V===i.UNSIGNED_INT&&(q=i.R32UI),V===i.BYTE&&(q=i.R8I),V===i.SHORT&&(q=i.R16I),V===i.INT&&(q=i.R32I)),E===i.RG&&(V===i.FLOAT&&(q=i.RG32F),V===i.HALF_FLOAT&&(q=i.RG16F),V===i.UNSIGNED_BYTE&&(q=i.RG8),V===i.UNSIGNED_SHORT&&ut&&(q=ut.RG16_EXT),V===i.SHORT&&ut&&(q=ut.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RG8UI),V===i.UNSIGNED_SHORT&&(q=i.RG16UI),V===i.UNSIGNED_INT&&(q=i.RG32UI),V===i.BYTE&&(q=i.RG8I),V===i.SHORT&&(q=i.RG16I),V===i.INT&&(q=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(q=i.RGB16UI),V===i.UNSIGNED_INT&&(q=i.RGB32UI),V===i.BYTE&&(q=i.RGB8I),V===i.SHORT&&(q=i.RGB16I),V===i.INT&&(q=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),V===i.UNSIGNED_INT&&(q=i.RGBA32UI),V===i.BYTE&&(q=i.RGBA8I),V===i.SHORT&&(q=i.RGBA16I),V===i.INT&&(q=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_SHORT&&ut&&(q=ut.RGB16_EXT),V===i.SHORT&&ut&&(q=ut.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),E===i.RGBA){let nt=gt?gr:ue.getTransfer(et);V===i.FLOAT&&(q=i.RGBA32F),V===i.HALF_FLOAT&&(q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(q=nt===ye?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ut&&(q=ut.RGBA16_EXT),V===i.SHORT&&ut&&(q=ut.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function M(R,E){let V;return R?E===null||E===kn||E===$s?V=i.DEPTH24_STENCIL8:E===Tn?V=i.DEPTH32F_STENCIL8:E===Xs&&(V=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===kn||E===$s?V=i.DEPTH_COMPONENT24:E===Tn?V=i.DEPTH_COMPONENT32F:E===Xs&&(V=i.DEPTH_COMPONENT16),V}function w(R,E){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Xe&&R.minFilter!==Ze?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function S(R){let E=R.target;E.removeEventListener("dispose",S),A(E),E.isVideoTexture&&d.delete(E),E.isHTMLTexture&&f.delete(E)}function _(R){let E=R.target;E.removeEventListener("dispose",_),N(E)}function A(R){let E=n.get(R);if(E.__webglInit===void 0)return;let V=R.source,$=u.get(V);if($){let et=$[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&C(R),Object.keys($).length===0&&u.delete(V)}n.remove(R)}function C(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let V=R.source,$=u.get(V);delete $[E.__cacheKey],o.memory.textures--}function N(R){let E=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(E.__webglFramebuffer[$]))for(let et=0;et<E.__webglFramebuffer[$].length;et++)i.deleteFramebuffer(E.__webglFramebuffer[$][et]);else i.deleteFramebuffer(E.__webglFramebuffer[$]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[$])}else{if(Array.isArray(E.__webglFramebuffer))for(let $=0;$<E.__webglFramebuffer.length;$++)i.deleteFramebuffer(E.__webglFramebuffer[$]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let $=0;$<E.__webglColorRenderbuffer.length;$++)E.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[$]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=R.textures;for(let $=0,et=V.length;$<et;$++){let gt=n.get(V[$]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(V[$])}n.remove(R)}let D=0;function I(){D=0}function P(){return D}function k(R){D=R}function H(){let R=D;return R>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function F(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function st(R,E){let V=n.get(R);if(R.isVideoTexture&&U(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let $=R.image;if($===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(V,R,E);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function Y(R,E){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){pt(V,R,E);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function z(R,E){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){pt(V,R,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function G(R,E){let V=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&V.__version!==R.version){Q(V,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let at={[Cs]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Jo]:i.MIRRORED_REPEAT},rt={[Xe]:i.NEAREST,[vu]:i.NEAREST_MIPMAP_NEAREST,[qr]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[Ia]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},St={[wu]:i.NEVER,[Ru]:i.ALWAYS,[Eu]:i.LESS,[ml]:i.LEQUAL,[Au]:i.EQUAL,[gl]:i.GEQUAL,[Tu]:i.GREATER,[Cu]:i.NOTEQUAL};function bt(R,E){if(E.type===Tn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ze||E.magFilter===Ia||E.magFilter===qr||E.magFilter===Ui||E.minFilter===Ze||E.minFilter===Ia||E.minFilter===qr||E.minFilter===Ui)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,at[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,at[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,at[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,rt[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,rt[E.minFilter]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,St[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Xe||E.minFilter!==qr&&E.minFilter!==Ui||E.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Bt(R,E){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",S));let $=E.source,et=u.get($);et===void 0&&(et={},u.set($,et));let gt=F(E);if(gt!==R.__cacheKey){et[gt]===void 0&&(et[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),et[gt].usedTimes++;let ut=et[R.__cacheKey];ut!==void 0&&(et[R.__cacheKey].usedTimes--,ut.usedTimes===0&&C(E)),R.__cacheKey=gt,R.__webglTexture=et[gt].texture}return V}function J(R,E,V){return Math.floor(Math.floor(R/V)/E)}function tt(R,E,V,$){let gt=R.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,$,E.data);else{gt.sort((Gt,_t)=>Gt.start-_t.start);let ut=0;for(let Gt=1;Gt<gt.length;Gt++){let _t=gt[ut],Et=gt[Gt],Ht=_t.start+_t.count,Yt=J(Et.start,E.width,4),ee=J(_t.start,E.width,4);Et.start<=Ht+1&&Yt===ee&&J(Et.start+Et.count-1,E.width,4)===Yt?_t.count=Math.max(_t.count,Et.start+Et.count-_t.start):(++ut,gt[ut]=Et)}gt.length=ut+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Gt=0,_t=gt.length;Gt<_t;Gt++){let Et=gt[Gt],Ht=Math.floor(Et.start/4),Yt=Math.ceil(Et.count/4),ee=Ht%E.width,B=Math.floor(Ht/E.width),At=Yt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),e.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,ee,B,At,it,V,$,E.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function pt(R,E,V){let $=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&($=i.TEXTURE_3D);let et=Bt(R,E),gt=E.source;e.bindTexture($,R.__webglTexture,i.TEXTURE0+V);let ut=n.get(gt);if(gt.version!==ut.__version||et===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let it=ue.getPrimaries(ue.workingColorSpace),Tt=E.colorSpace===Vn?null:ue.getPrimaries(E.colorSpace),Rt=E.colorSpace===Vn||it===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let nt=p(E.image,!1,s.maxTextureSize);nt=jt(E,nt);let Mt=r.convert(E.format,E.colorSpace),Gt=r.convert(E.type),_t=b(E.internalFormat,Mt,Gt,E.normalized,E.colorSpace,E.isVideoTexture);bt($,E);let Et,Ht=E.mipmaps,Yt=E.isVideoTexture!==!0,ee=ut.__version===void 0||et===!0,B=gt.dataReady,At=w(E,nt);if(E.isDepthTexture)_t=M(E.format===Fi,E.type),ee&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,_t,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,_t,nt.width,nt.height,0,Mt,Gt,null));else if(E.isDataTexture)if(Ht.length>0){Yt&&ee&&e.texStorage2D(i.TEXTURE_2D,At,_t,Ht[0].width,Ht[0].height);for(let it=0,Tt=Ht.length;it<Tt;it++)Et=Ht[it],Yt?B&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Et.width,Et.height,Mt,Gt,Et.data):e.texImage2D(i.TEXTURE_2D,it,_t,Et.width,Et.height,0,Mt,Gt,Et.data);E.generateMipmaps=!1}else Yt?(ee&&e.texStorage2D(i.TEXTURE_2D,At,_t,nt.width,nt.height),B&&tt(E,nt,Mt,Gt)):e.texImage2D(i.TEXTURE_2D,0,_t,nt.width,nt.height,0,Mt,Gt,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Yt&&ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,_t,Ht[0].width,Ht[0].height,nt.depth);for(let it=0,Tt=Ht.length;it<Tt;it++)if(Et=Ht[it],E.format!==Cn)if(Mt!==null)if(Yt){if(B)if(E.layerUpdates.size>0){let Rt=yh(Et.width,Et.height,E.format,E.type);for(let ct of E.layerUpdates){let Wt=Et.data.subarray(ct*Rt/Et.data.BYTES_PER_ELEMENT,(ct+1)*Rt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,ct,Et.width,Et.height,1,Mt,Wt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Et.width,Et.height,nt.depth,Mt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,_t,Et.width,Et.height,nt.depth,0,Et.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Et.width,Et.height,nt.depth,Mt,Gt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,_t,Et.width,Et.height,nt.depth,0,Mt,Gt,Et.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Yt&&ee&&e.texStorage2D(i.TEXTURE_2D,At,_t,Ht[0].width,Ht[0].height);for(let it=0,Tt=Ht.length;it<Tt;it++)Et=Ht[it],E.format!==Cn?Mt!==null?Yt?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Et.width,Et.height,Mt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,it,_t,Et.width,Et.height,0,Et.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?B&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Et.width,Et.height,Mt,Gt,Et.data):e.texImage2D(i.TEXTURE_2D,it,_t,Et.width,Et.height,0,Mt,Gt,Et.data)}else if(E.isDataArrayTexture)if(Yt){if(ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,_t,nt.width,nt.height,nt.depth),B)if(E.layerUpdates.size>0){let it=yh(nt.width,nt.height,E.format,E.type);for(let Tt of E.layerUpdates){let Rt=nt.data.subarray(Tt*it/nt.data.BYTES_PER_ELEMENT,(Tt+1)*it/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Tt,nt.width,nt.height,1,Mt,Gt,Rt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Mt,Gt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,nt.width,nt.height,nt.depth,0,Mt,Gt,nt.data);else if(E.isData3DTexture)Yt?(ee&&e.texStorage3D(i.TEXTURE_3D,At,_t,nt.width,nt.height,nt.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Mt,Gt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,_t,nt.width,nt.height,nt.depth,0,Mt,Gt,nt.data);else if(E.isFramebufferTexture){if(ee)if(Yt)e.texStorage2D(i.TEXTURE_2D,At,_t,nt.width,nt.height);else{let it=nt.width,Tt=nt.height;for(let Rt=0;Rt<At;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,_t,it,Tt,0,Mt,Gt,null),it>>=1,Tt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),nt.parentNode!==it){it.appendChild(nt),f.add(E),it.onpaint=Tt=>{let Rt=Tt.changedElements;for(let ct of f)Rt.includes(ct.image)&&(ct.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{let Rt=i.RGBA,ct=i.RGBA,Wt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Rt,ct,Wt,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ht.length>0){if(Yt&&ee){let it=re(Ht[0]);e.texStorage2D(i.TEXTURE_2D,At,_t,it.width,it.height)}for(let it=0,Tt=Ht.length;it<Tt;it++)Et=Ht[it],Yt?B&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Mt,Gt,Et):e.texImage2D(i.TEXTURE_2D,it,_t,Mt,Gt,Et);E.generateMipmaps=!1}else if(Yt){if(ee){let it=re(nt);e.texStorage2D(i.TEXTURE_2D,At,_t,it.width,it.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Gt,nt)}else e.texImage2D(i.TEXTURE_2D,0,_t,Mt,Gt,nt);m(E)&&v($),ut.__version=gt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Q(R,E,V){if(E.image.length!==6)return;let $=Bt(R,E),et=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let gt=n.get(et);if(et.version!==gt.__version||$===!0){e.activeTexture(i.TEXTURE0+V);let ut=ue.getPrimaries(ue.workingColorSpace),q=E.colorSpace===Vn?null:ue.getPrimaries(E.colorSpace),nt=E.colorSpace===Vn||ut===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Mt=E.isCompressedTexture||E.image[0].isCompressedTexture,Gt=E.image[0]&&E.image[0].isDataTexture,_t=[];for(let ct=0;ct<6;ct++)!Mt&&!Gt?_t[ct]=p(E.image[ct],!0,s.maxCubemapSize):_t[ct]=Gt?E.image[ct].image:E.image[ct],_t[ct]=jt(E,_t[ct]);let Et=_t[0],Ht=r.convert(E.format,E.colorSpace),Yt=r.convert(E.type),ee=b(E.internalFormat,Ht,Yt,E.normalized,E.colorSpace),B=E.isVideoTexture!==!0,At=gt.__version===void 0||$===!0,it=et.dataReady,Tt=w(E,Et);bt(i.TEXTURE_CUBE_MAP,E);let Rt;if(Mt){B&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,ee,Et.width,Et.height);for(let ct=0;ct<6;ct++){Rt=_t[ct].mipmaps;for(let Wt=0;Wt<Rt.length;Wt++){let kt=Rt[Wt];E.format!==Cn?Ht!==null?B?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Wt,0,0,kt.width,kt.height,Ht,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Wt,ee,kt.width,kt.height,0,kt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Wt,0,0,kt.width,kt.height,Ht,Yt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Wt,ee,kt.width,kt.height,0,Ht,Yt,kt.data)}}}else{if(Rt=E.mipmaps,B&&At){Rt.length>0&&Tt++;let ct=re(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,ee,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(Gt){B?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,_t[ct].width,_t[ct].height,Ht,Yt,_t[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ee,_t[ct].width,_t[ct].height,0,Ht,Yt,_t[ct].data);for(let Wt=0;Wt<Rt.length;Wt++){let ge=Rt[Wt].image[ct].image;B?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Wt+1,0,0,ge.width,ge.height,Ht,Yt,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Wt+1,ee,ge.width,ge.height,0,Ht,Yt,ge.data)}}else{B?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ht,Yt,_t[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ee,Ht,Yt,_t[ct]);for(let Wt=0;Wt<Rt.length;Wt++){let kt=Rt[Wt];B?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Wt+1,0,0,Ht,Yt,kt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Wt+1,ee,Ht,Yt,kt.image[ct])}}}m(E)&&v(i.TEXTURE_CUBE_MAP),gt.__version=et.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function dt(R,E,V,$,et,gt){let ut=r.convert(V.format,V.colorSpace),q=r.convert(V.type),nt=b(V.internalFormat,ut,q,V.normalized,V.colorSpace),Mt=n.get(E),Gt=n.get(V);if(Gt.__renderTarget=E,!Mt.__hasExternalTextures){let _t=Math.max(1,E.width>>gt),Et=Math.max(1,E.height>>gt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,gt,nt,_t,Et,E.depth,0,ut,q,null):e.texImage2D(et,gt,nt,_t,Et,0,ut,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),$t(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,et,Gt.__webglTexture,0,Jt(E)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,et,Gt.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(R,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){let $=E.depthTexture,et=$&&$.isDepthTexture?$.type:null,gt=M(E.stencilBuffer,et),ut=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;$t(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(E),gt,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(E),gt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,gt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,R)}else{let $=E.textures;for(let et=0;et<$.length;et++){let gt=$[et],ut=r.convert(gt.format,gt.colorSpace),q=r.convert(gt.type),nt=b(gt.internalFormat,ut,q,gt.normalized,gt.colorSpace);$t(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(E),nt,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(E),nt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,nt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Zt(R,E,V){let $=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(E.depthTexture);if(et.__renderTarget=E,(!et.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),$){if(et.__webglInit===void 0&&(et.__webglInit=!0,E.depthTexture.addEventListener("dispose",S)),et.__webglTexture===void 0){et.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),bt(i.TEXTURE_CUBE_MAP,E.depthTexture);let Mt=r.convert(E.depthTexture.format),Gt=r.convert(E.depthTexture.type),_t;E.depthTexture.format===Jn?_t=i.DEPTH_COMPONENT24:E.depthTexture.format===Fi&&(_t=i.DEPTH24_STENCIL8);for(let Et=0;Et<6;Et++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,_t,E.width,E.height,0,Mt,Gt,null)}}else st(E.depthTexture,0);let gt=et.__webglTexture,ut=Jt(E),q=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,nt=E.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Jn)$t(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,q,gt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,nt,q,gt,0);else if(E.depthTexture.format===Fi)$t(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,q,gt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,nt,q,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Z(R){let E=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let $=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),$){let et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,$.removeEventListener("dispose",et)};$.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=$}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let $=0;$<6;$++)Zt(E.__webglFramebuffer[$],R,$);else{let $=R.texture.mipmaps;$&&$.length>0?Zt(E.__webglFramebuffer[0],R,0):Zt(E.__webglFramebuffer,R,0)}else if(V){E.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[$]),E.__webglDepthbuffer[$]===void 0)E.__webglDepthbuffer[$]=i.createRenderbuffer(),xt(E.__webglDepthbuffer[$],R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,gt)}}else{let $=R.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),xt(E.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,gt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(R,E,V){let $=n.get(R);E!==void 0&&dt($.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Z(R)}function lt(R){let E=R.texture,V=n.get(R),$=n.get(E);R.addEventListener("dispose",_);let et=R.textures,gt=R.isWebGLCubeRenderTarget===!0,ut=et.length>1;if(ut||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=E.version,o.memory.textures++),gt){V.__webglFramebuffer=[];for(let q=0;q<6;q++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[q]=[];for(let nt=0;nt<E.mipmaps.length;nt++)V.__webglFramebuffer[q][nt]=i.createFramebuffer()}else V.__webglFramebuffer[q]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let q=0;q<E.mipmaps.length;q++)V.__webglFramebuffer[q]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ut)for(let q=0,nt=et.length;q<nt;q++){let Mt=n.get(et[q]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&$t(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let q=0;q<et.length;q++){let nt=et[q];V.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[q]);let Mt=r.convert(nt.format,nt.colorSpace),Gt=r.convert(nt.type),_t=b(nt.internalFormat,Mt,Gt,nt.normalized,nt.colorSpace,R.isXRRenderTarget===!0),Et=Jt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,_t,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,V.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),bt(i.TEXTURE_CUBE_MAP,E);for(let q=0;q<6;q++)if(E.mipmaps&&E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)dt(V.__webglFramebuffer[q][nt],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,nt);else dt(V.__webglFramebuffer[q],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);m(E)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let q=0,nt=et.length;q<nt;q++){let Mt=et[q],Gt=n.get(Mt),_t=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(_t=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,Gt.__webglTexture),bt(_t,Mt),dt(V.__webglFramebuffer,R,Mt,i.COLOR_ATTACHMENT0+q,_t,0),m(Mt)&&v(_t)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,$.__webglTexture),bt(q,E),E.mipmaps&&E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)dt(V.__webglFramebuffer[nt],R,E,i.COLOR_ATTACHMENT0,q,nt);else dt(V.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,q,0);m(E)&&v(q),e.unbindTexture()}R.depthBuffer&&Z(R)}function ft(R){let E=R.textures;for(let V=0,$=E.length;V<$;V++){let et=E[V];if(m(et)){let gt=y(R),ut=n.get(et).__webglTexture;e.bindTexture(gt,ut),v(gt),e.unbindTexture()}}}let vt=[],qt=[];function Dt(R){if(R.samples>0){if($t(R)===!1){let E=R.textures,V=R.width,$=R.height,et=i.COLOR_BUFFER_BIT,gt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(R),q=E.length>1;if(q)for(let Mt=0;Mt<E.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer);let nt=R.texture.mipmaps;nt&&nt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Mt=0;Mt<E.length;Mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[Mt]);let Gt=n.get(E[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,V,$,0,0,V,$,et,i.NEAREST),c===!0&&(vt.length=0,qt.length=0,vt.push(i.COLOR_ATTACHMENT0+Mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(vt.push(gt),qt.push(gt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,qt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let Mt=0;Mt<E.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[Mt]);let Gt=n.get(E[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Jt(R){return Math.min(s.maxSamples,R.samples)}function $t(R){let E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function U(R){let E=o.render.frame;d.get(R)!==E&&(d.set(R,E),R.update())}function jt(R,E){let V=R.colorSpace,$=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==mr&&V!==Vn&&(ue.getTransfer(V)===ye?($!==Cn||et!==un)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",V)),E}function re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=I,this.getTextureUnits=P,this.setTextureUnits=k,this.setTexture2D=st,this.setTexture2DArray=Y,this.setTexture3D=z,this.setTextureCube=G,this.rebindTextures=ot,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=$t,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function yy(i,t){function e(n,s=Vn){let r,o=ue.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===La)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Na)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oh)return i.BYTE;if(n===ah)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===Pa)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===hh)return i.ALPHA;if(n===dh)return i.RGB;if(n===Cn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===Da)return i.RED;if(n===Ua)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===Fa)return i.RG_INTEGER;if(n===Oa)return i.RGBA_INTEGER;if(n===Yr||n===Zr||n===Jr||n===Kr)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===ka||n===za||n===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Ga||n===Wa||n===Xa||n===$a||n===jr||n===qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Ga)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xa)return r.COMPRESSED_R11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jr)return r.COMPRESSED_RG11_EAC;if(n===qa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ya||n===Za||n===Ja||n===Ka||n===ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===cl||n===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ll)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===ul||n===Qr||n===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _n({vertexShader:vy,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends Kn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,f=null,h=null,u=null,g=null,x=typeof XRWebGLBinding<"u",p=new Nh,m={},v=e.getContextAttributes(),y=null,b=null,M=[],w=[],S=new yt,_=null,A=null,C=new We;C.viewport=new Pe;let N=new We;N.viewport=new Pe;let D=[C,N],I=new Ta,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let tt=M[J];return tt===void 0&&(tt=new Ns,M[J]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(J){let tt=M[J];return tt===void 0&&(tt=new Ns,M[J]=tt),tt.getGripSpace()},this.getHand=function(J){let tt=M[J];return tt===void 0&&(tt=new Ns,M[J]=tt),tt.getHandSpace()};function H(J){let tt=w.indexOf(J.inputSource);if(tt===-1)return;let pt=M[tt];pt!==void 0&&(pt.update(J.inputSource,J.frame,l||o),pt.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",st);for(let J=0;J<M.length;J++){let tt=w[J];tt!==null&&(w[J]=null,M[J].disconnect(tt))}P=null,k=null,p.reset();for(let J in m)delete m[J];if(t.setRenderTarget(y),u=null,h=null,f=null,s=null,b=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(S.width,S.height,!1),A!==null){let J=A.camera;J.fov=A.fov,J.zoom=A.zoom,J.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",st),v.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Q=null,dt=null;v.depth&&(dt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=v.stencil?Fi:Jn,Q=v.stencil?$s:kn);let xt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(xt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new dn(h.textureWidth,h.textureHeight,{format:Cn,type:un,depthTexture:new Ri(h.textureWidth,h.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let pt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new dn(u.framebufferWidth,u.framebufferHeight,{format:Cn,type:un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function st(J){for(let tt=0;tt<J.removed.length;tt++){let pt=J.removed[tt],Q=w.indexOf(pt);Q>=0&&(w[Q]=null,M[Q].disconnect(pt))}for(let tt=0;tt<J.added.length;tt++){let pt=J.added[tt],Q=w.indexOf(pt);if(Q===-1){for(let xt=0;xt<M.length;xt++)if(xt>=w.length){w.push(pt),Q=xt;break}else if(w[xt]===null){w[xt]=pt,Q=xt;break}if(Q===-1)break}let dt=M[Q];dt&&dt.connect(pt)}}let Y=new L,z=new L;function G(J,tt,pt){Y.setFromMatrixPosition(tt.matrixWorld),z.setFromMatrixPosition(pt.matrixWorld);let Q=Y.distanceTo(z),dt=tt.projectionMatrix.elements,xt=pt.projectionMatrix.elements,Zt=dt[14]/(dt[10]-1),Z=dt[14]/(dt[10]+1),ot=(dt[9]+1)/dt[5],lt=(dt[9]-1)/dt[5],ft=(dt[8]-1)/dt[0],vt=(xt[8]+1)/xt[0],qt=Zt*ft,Dt=Zt*vt,Jt=Q/(-ft+vt),$t=Jt*-ft;if(tt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX($t),J.translateZ(Jt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),dt[10]===-1)J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let U=Zt+Jt,jt=Z+Jt,re=qt-$t,R=Dt+(Q-$t),E=ot*Z/jt*U,V=lt*Z/jt*U;J.projectionMatrix.makePerspective(re,R,E,V,U,jt),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function at(J,tt){tt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(tt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let tt=J.near,pt=J.far;p.texture!==null&&(p.depthNear>0&&(tt=p.depthNear),p.depthFar>0&&(pt=p.depthFar)),I.near=N.near=C.near=tt,I.far=N.far=C.far=pt,(P!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),P=I.near,k=I.far),I.layers.mask=J.layers.mask|6,C.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let Q=J.parent,dt=I.cameras;at(I,Q);for(let xt=0;xt<dt.length;xt++)at(dt[xt],Q);dt.length===2?G(I,C,N):I.projectionMatrix.copy(C.projectionMatrix),A===null&&J.isPerspectiveCamera&&(A={camera:J,fov:J.fov,zoom:J.zoom}),rt(J,I,Q)};function rt(J,tt,pt){pt===null?J.matrix.copy(tt.matrixWorld):(J.matrix.copy(pt.matrixWorld),J.matrix.invert(),J.matrix.multiply(tt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=$i*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&u===null))return c},this.setFoveation=function(J){c=J,h!==null&&(h.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(J){return m[J]};let St=null;function bt(J,tt){if(d=tt.getViewerPose(l||o),g=tt,d!==null){let pt=d.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let Q=!1;pt.length!==I.cameras.length&&(I.cameras.length=0,Q=!0);for(let Z=0;Z<pt.length;Z++){let ot=pt[Z],lt=null;if(u!==null)lt=u.getViewport(ot);else{let vt=f.getViewSubImage(h,ot);lt=vt.viewport,Z===0&&(t.setRenderTargetTextures(b,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(b))}let ft=D[Z];ft===void 0&&(ft=new We,ft.layers.enable(Z),ft.viewport=new Pe,D[Z]=ft),ft.matrix.fromArray(ot.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(ot.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(lt.x,lt.y,lt.width,lt.height),Z===0&&(I.matrix.copy(ft.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Q===!0&&I.cameras.push(ft)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Z=f.getDepthInformation(pt[0]);Z&&Z.isValid&&Z.texture&&p.init(Z,s.renderState)}if(dt&&dt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Z=0;Z<pt.length;Z++){let ot=pt[Z].camera;if(ot){let lt=m[ot];lt||(lt=new Tr,m[ot]=lt);let ft=f.getCameraImage(ot);lt.sourceTexture=ft}}}}for(let pt=0;pt<M.length;pt++){let Q=w[pt],dt=M[pt];Q!==null&&dt!==void 0&&dt.update(Q,tt,l||o)}St&&St(J,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Bt=new hf;Bt.setAnimationLoop(bt),this.setAnimationLoop=function(J){St=J},this.dispose=function(){}}},My=new ve,gf=new ie;gf.set(-1,0,0,0,1,0,0,0,1);function Sy(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,gh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,y,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),d(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&u(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===cn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===cn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),y=v.envMap,b=v.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(My.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(gf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){let w=M.program;n.uniformBlockBinding(b,w)}function l(b,M){let w=s[b.id];w===void 0&&(p(b),w=d(b),s[b.id]=w,b.addEventListener("dispose",v));let S=M.program;n.updateUBOMapping(b,S);let _=t.render.frame;r[b.id]!==_&&(h(b),r[b.id]=_)}function d(b){let M=f();b.__bindingPointIndex=M;let w=i.createBuffer(),S=b.__size,_=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,w),w}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return Qt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let M=s[b.id],w=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let _=0,A=w.length;_<A;_++){let C=w[_];if(Array.isArray(C))for(let N=0,D=C.length;N<D;N++)u(C[N],_,N,S);else u(C,_,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,M,w,S){if(x(b,M,w,S)===!0){let _=b.__offset,A=b.value;if(Array.isArray(A)){let C=0;for(let N=0;N<A.length;N++){let D=A[N],I=m(D);g(D,b.__data,C),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(C+=I.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(A,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,b.__data)}}function g(b,M,w){typeof b=="number"||typeof b=="boolean"?M[0]=b:b.isMatrix3?(M[0]=b.elements[0],M[1]=b.elements[1],M[2]=b.elements[2],M[3]=0,M[4]=b.elements[3],M[5]=b.elements[4],M[6]=b.elements[5],M[7]=0,M[8]=b.elements[6],M[9]=b.elements[7],M[10]=b.elements[8],M[11]=0):ArrayBuffer.isView(b)?M.set(new b.constructor(b.buffer,b.byteOffset,M.length)):b.toArray(M,w)}function x(b,M,w,S){let _=b.value,A=M+"_"+w;if(S[A]===void 0)return typeof _=="number"||typeof _=="boolean"?S[A]=_:ArrayBuffer.isView(_)?S[A]=_.slice():S[A]=_.clone(),!0;{let C=S[A];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return S[A]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function p(b){let M=b.uniforms,w=0,S=16;for(let A=0,C=M.length;A<C;A++){let N=Array.isArray(M[A])?M[A]:[M[A]];for(let D=0,I=N.length;D<I;D++){let P=N[D],k=Array.isArray(P.value)?P.value:[P.value];for(let H=0,F=k.length;H<F;H++){let st=k[H],Y=m(st),z=w%S,G=z%Y.boundary,at=z+G;w+=G,at!==0&&S-at<Y.storage&&(w+=S-at),P.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=w,w+=Y.storage}}}let _=w%S;return _>0&&(w+=S-_),b.__size=w,b.__cache={},this}function m(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",b),M}function v(b){let M=b.target;M.removeEventListener("dispose",v);let w=o.indexOf(M.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function y(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:y}}var Ey=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function Ay(){return ii===null&&(ii=new Sr(Ey,16,16,Oi,zn),ii.name="DFG_LUT",ii.minFilter=Ze,ii.magFilter=Ze,ii.wrapS=Yn,ii.wrapT=Yn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var bl=class{constructor(t={}){let{canvas:e=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:u=un}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=u,p=new Set([Oa,Fa,Ua]),m=new Set([un,kn,Xs,$s,La,Na]),v=new Uint32Array(4),y=new Int32Array(4),b=new L,M=null,w=null,S=[],_=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,D=null,I=null,P=null,k=null;this._outputColorSpace=Ye;let H=0,F=0,st=null,Y=-1,z=null,G=new Pe,at=new Pe,rt=null,St=new te(0),bt=0,Bt=e.width,J=e.height,tt=1,pt=null,Q=null,dt=new Pe(0,0,Bt,J),xt=new Pe(0,0,Bt,J),Zt=!1,Z=new Ds,ot=!1,lt=!1,ft=new ve,vt=new L,qt=new Pe,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function $t(){return st===null?tt:1}let U=n;function jt(T,O){return e.getContext(T,O)}let re,R,E,V,$,et,gt,ut,q,nt,Mt,Gt,_t,Et,Ht,Yt,ee,B,At,it,Tt,Rt,ct;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",K,!1),U===null){let O="webgl2";if(U=jt(O,T),U===null)throw jt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(T){throw e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",K,!1),Qt("WebGLRenderer: "+T.message),T}function Wt(){re=new Nx(U),re.init(),Tt=new yy(U,re),R=new Sx(U,re,t,Tt),E=new xy(U,re),R.reversedDepthBuffer&&h&&E.buffers.depth.setReversed(!0),I=U.createFramebuffer(),P=U.createFramebuffer(),k=U.createFramebuffer(),V=new Fx(U),$=new iy,et=new _y(U,re,E,$,R,Tt,V),gt=new Lx(C),ut=new Bm(U),Rt=new bx(U,ut),q=new Dx(U,ut,V,Rt),nt=new Bx(U,q,ut,Rt,V),B=new Ox(U,R,et),Ht=new wx($),Mt=new ny(C,gt,re,R,Rt,Ht),Gt=new Sy(C,$),_t=new ry,Et=new dy(re),ee=new vx(C,gt,E,nt,g,c),Yt=new gy(C,nt,R),ct=new wy(U,V,R,E),At=new Mx(U,re,V),it=new Ux(U,re,V),V.programs=Mt.programs,C.capabilities=R,C.extensions=re,C.properties=$,C.renderLists=_t,C.shadowMap=Yt,C.state=E,C.info=V}x!==un&&(A=new zx(x,e.width,e.height,a,s,r));let kt=new Dh(C,U);this.xr=kt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(T){T!==void 0&&(tt=T,this.setSize(Bt,J,!1))},this.getSize=function(T){return T.set(Bt,J)},this.setSize=function(T,O,j=!0){if(kt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Bt=T,J=O,e.width=Math.floor(T*tt),e.height=Math.floor(O*tt),j===!0&&(e.style.width=T+"px",e.style.height=O+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Bt*tt,J*tt).floor()},this.setDrawingBufferSize=function(T,O,j){Bt=T,J=O,tt=j,e.width=Math.floor(T*j),e.height=Math.floor(O*j),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(x===un){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(G)},this.getViewport=function(T){return T.copy(dt)},this.setViewport=function(T,O,j,W){T.isVector4?dt.set(T.x,T.y,T.z,T.w):dt.set(T,O,j,W),E.viewport(G.copy(dt).multiplyScalar(tt).round())},this.getScissor=function(T){return T.copy(xt)},this.setScissor=function(T,O,j,W){T.isVector4?xt.set(T.x,T.y,T.z,T.w):xt.set(T,O,j,W),E.scissor(at.copy(xt).multiplyScalar(tt).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(T){E.setScissorTest(Zt=T)},this.setOpaqueSort=function(T){pt=T},this.setTransparentSort=function(T){Q=T},this.getClearColor=function(T){return T.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,j=!0){let W=0;if(T){let X=!1;if(st!==null){let Lt=st.texture.format;X=p.has(Lt)}if(X){let Lt=st.texture.type,Ot=m.has(Lt),Pt=ee.getClearColor(),zt=ee.getClearAlpha(),Xt=Pt.r,le=Pt.g,de=Pt.b;Ot?(v[0]=Xt,v[1]=le,v[2]=de,v[3]=zt,U.clearBufferuiv(U.COLOR,0,v)):(y[0]=Xt,y[1]=le,y[2]=de,y[3]=zt,U.clearBufferiv(U.COLOR,0,y))}else W|=U.COLOR_BUFFER_BIT}O&&(W|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",K,!1),ee.dispose(),_t.dispose(),Et.dispose(),$.dispose(),gt.dispose(),nt.dispose(),Rt.dispose(),ct.dispose(),Mt.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",$e),kt.removeEventListener("sessionend",hn),Ve.stop()};function ge(T){T.preventDefault(),_r("WebGLRenderer: Context Lost."),N=!0}function fe(){_r("WebGLRenderer: Context Restored."),N=!1;let T=V.autoReset,O=Yt.enabled,j=Yt.autoUpdate,W=Yt.needsUpdate,X=Yt.type;Wt(),V.autoReset=T,Yt.enabled=O,Yt.autoUpdate=j,Yt.needsUpdate=W,Yt.type=X}function K(T){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ct(T){let O=T.target;O.removeEventListener("dispose",Ct),Nt(O)}function Nt(T){Ut(T),$.remove(T)}function Ut(T){let O=$.get(T).programs;O!==void 0&&(O.forEach(function(j){Mt.releaseProgram(j)}),T.isShaderMaterial&&Mt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,j,W,X,Lt){O===null&&(O=Dt);let Ot=X.isMesh&&X.matrixWorld.determinantAffine()<0,Pt=Of(T,O,j,W,X);E.setMaterial(W,Ot);let zt=j.index,Xt=1;if(W.wireframe===!0){if(zt=q.getWireframeAttribute(j),zt===void 0)return;Xt=2}let le=j.drawRange,de=j.attributes.position,Vt=le.start*Xt,_e=(le.start+le.count)*Xt;Lt!==null&&(Vt=Math.max(Vt,Lt.start*Xt),_e=Math.min(_e,(Lt.start+Lt.count)*Xt)),zt!==null?(Vt=Math.max(Vt,0),_e=Math.min(_e,zt.count)):de!=null&&(Vt=Math.max(Vt,0),_e=Math.min(_e,de.count));let Ue=_e-Vt;if(Ue<0||Ue===1/0)return;Rt.setup(X,W,Pt,j,zt);let Te,we=At;if(zt!==null&&(Te=ut.get(zt),we=it,we.setIndex(Te)),X.isMesh)W.wireframe===!0?(E.setLineWidth(W.wireframeLinewidth*$t()),we.setMode(U.LINES)):we.setMode(U.TRIANGLES);else if(X.isLine){let Ke=W.linewidth;Ke===void 0&&(Ke=1),E.setLineWidth(Ke*$t()),X.isLineSegments?we.setMode(U.LINES):X.isLineLoop?we.setMode(U.LINE_LOOP):we.setMode(U.LINE_STRIP)}else X.isPoints?we.setMode(U.POINTS):X.isSprite&&we.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(re.get("WEBGL_multi_draw"))we.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ke=X._multiDrawStarts,Ft=X._multiDrawCounts,nn=X._multiDrawCount,pe=zt?ut.get(zt).bytesPerElement:1,vn=$.get(W).currentProgram.getUniforms();for(let Gn=0;Gn<nn;Gn++)vn.setValue(U,"_gl_DrawID",Gn),we.render(Ke[Gn]/pe,Ft[Gn])}else if(X.isInstancedMesh)we.renderInstances(Vt,Ue,X.count);else if(j.isInstancedBufferGeometry){let Ke=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ft=Math.min(j.instanceCount,Ke);we.renderInstances(Vt,Ue,Ft)}else we.render(Vt,Ue)};function oe(T,O,j,W){D!==null&&T.isNodeMaterial&&D.setObject(W,T),ot===!0&&Ht.setState(T,j,!1),T.transparent===!0&&T.side===ei&&T.forceSinglePass===!1?(T.side=cn,T.needsUpdate=!0,oo(T,O,W),T.side=ti,T.needsUpdate=!0,oo(T,O,W),T.side=ei):oo(T,O,W)}this.compile=function(T,O,j=null){j===null&&(j=T),D!==null&&D.renderStart(T,O,j),w=Et.get(j),w.init(O),_.push(w),j.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),T!==j&&T.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),lt=this.localClippingEnabled,ot=Ht.init(this.clippingPlanes,lt),ot===!0&&Ht.setGlobalState(this.clippingPlanes,O),D!==null&&Yt.render(w.state.shadowsArray,j,O);let W=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Lt=X.material;if(Lt)if(Array.isArray(Lt))for(let Ot=0;Ot<Lt.length;Ot++){let Pt=Lt[Ot];oe(Pt,j,O,X),W.add(Pt)}else oe(Lt,j,O,X),W.add(Lt)}),w=_.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(T,O,j=null){let W=this.compile(T,O,j);return new Promise(X=>{function Lt(){if(W.forEach(function(Ot){let zt=$.get(Ot).currentProgram;(zt===void 0||zt.isReady())&&W.delete(Ot)}),W.size===0){X(T);return}setTimeout(Lt,10)}re.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let xe=null;function Je(T){xe&&xe(T)}function $e(){Ve.stop()}function hn(){Ve.start()}let Ve=new hf;Ve.setAnimationLoop(Je),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(T){xe=T,kt.setAnimationLoop(T),T===null?Ve.stop():Ve.start()},kt.addEventListener("sessionstart",$e),kt.addEventListener("sessionend",hn),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(T,O);let j=kt.enabled===!0&&kt.isPresenting===!0,W=A!==null&&(st===null||j)&&A.begin(C,st);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(O),O=kt.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,O,st),w=Et.get(T,_.length),w.init(O),w.state.textureUnits=et.getTextureUnits(),_.push(w),ft.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Z.setFromProjectionMatrix(ft,Un,O.reversedDepth),lt=this.localClippingEnabled,ot=Ht.init(this.clippingPlanes,lt),M=_t.get(T,S.length),M.init(),S.push(M),kt.enabled===!0&&kt.isPresenting===!0){let Ot=C.xr.getDepthSensingMesh();Ot!==null&&qe(Ot,O,-1/0,C.sortObjects)}qe(T,O,0,C.sortObjects),M.finish(),D!==null&&D.updateLights(w.state.lightsArray),C.sortObjects===!0&&M.sort(pt,Q),Jt=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,Jt&&ee.addToRenderList(M,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ot===!0&&Ht.beginShadows();let X=w.state.shadowsArray;if(Yt.render(X,T,O),ot===!0&&Ht.endShadows(),(W&&A.hasRenderPass())===!1){let Ot=M.opaque,Pt=M.transmissive;if(w.setupLights(),O.isArrayCamera){let zt=O.cameras;if(Pt.length>0)for(let Xt=0,le=zt.length;Xt<le;Xt++){let de=zt[Xt];Hh(Ot,Pt,T,de)}Jt&&ee.render(T);for(let Xt=0,le=zt.length;Xt<le;Xt++){let de=zt[Xt];oi(M,T,de,de.viewport)}}else Pt.length>0&&Hh(Ot,Pt,T,O),Jt&&ee.render(T),oi(M,T,O)}st!==null&&F===0&&(et.updateMultisampleRenderTarget(st),et.updateRenderTargetMipmap(st)),W&&A.end(C),T.isScene===!0&&T.onAfterRender(C,T,O),Rt.resetDefaultState(),Y=-1,z=null,_.pop(),_.length>0?(w=_[_.length-1],et.setTextureUnits(w.state.textureUnits),ot===!0&&Ht.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,S.pop(),S.length>0?M=S[S.length-1]:M=null,D!==null&&D.renderEnd()};function qe(T,O,j,W){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLightProbeGrid)w.pushLightProbeGrid(T);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(Z)){W&&qt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ft);let Ot=nt.update(T),Pt=T.material;Pt.visible&&M.push(T,Ot,Pt,j,qt.z,null,O)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(Z))){let Ot=nt.update(T),Pt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),qt.copy(T.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),qt.copy(Ot.boundingSphere.center)),qt.applyMatrix4(T.matrixWorld).applyMatrix4(ft)),Array.isArray(Pt)){let zt=Ot.groups;for(let Xt=0,le=zt.length;Xt<le;Xt++){let de=zt[Xt],Vt=Pt[de.materialIndex];Vt&&Vt.visible&&M.push(T,Ot,Vt,j,qt.z,de,O)}}else Pt.visible&&M.push(T,Ot,Pt,j,qt.z,null,O)}}let Lt=T.children;for(let Ot=0,Pt=Lt.length;Ot<Pt;Ot++)qe(Lt[Ot],O,j,W)}function oi(T,O,j,W){let{opaque:X,transmissive:Lt,transparent:Ot}=T;w.setupLightsView(j),ot===!0&&Ht.setGlobalState(C.clippingPlanes,j),W&&E.viewport(G.copy(W)),X.length>0&&ro(X,O,j),Lt.length>0&&ro(Lt,O,j),Ot.length>0&&ro(Ot,O,j),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Hh(T,O,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Vt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new dn(1,1,{generateMipmaps:!0,type:Vt?zn:un,minFilter:Ui,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let Lt=w.state.transmissionRenderTarget[W.id],Ot=W.viewport||G;Lt.setSize(Ot.z*C.transmissionResolutionScale,Ot.w*C.transmissionResolutionScale);let Pt=C.getRenderTarget(),zt=C.getActiveCubeFace(),Xt=C.getActiveMipmapLevel();C.setRenderTarget(Lt),C.getClearColor(St),bt=C.getClearAlpha(),bt<1&&C.setClearColor(16777215,.5),C.clear(),Jt&&ee.render(j);let le=C.toneMapping;C.toneMapping=Bn;let de=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),ot===!0&&Ht.setGlobalState(C.clippingPlanes,W),ro(T,j,W),et.updateMultisampleRenderTarget(Lt),et.updateRenderTargetMipmap(Lt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let _e=0,Ue=O.length;_e<Ue;_e++){let Te=O[_e],{object:we,geometry:Ke,material:Ft,group:nn}=Te;if(Ft.side===ei&&we.layers.test(W.layers)){let pe=Ft.side;Ft.side=cn,Ft.needsUpdate=!0,Gh(we,j,W,Ke,Ft,nn),Ft.side=pe,Ft.needsUpdate=!0,Vt=!0}}Vt===!0&&(et.updateMultisampleRenderTarget(Lt),et.updateRenderTargetMipmap(Lt))}C.setRenderTarget(Pt,zt,Xt),C.setClearColor(St,bt),de!==void 0&&(W.viewport=de),C.toneMapping=le}function ro(T,O,j){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,Lt=T.length;X<Lt;X++){let Ot=T[X],{object:Pt,geometry:zt,group:Xt}=Ot,le=Ot.material;le.allowOverride===!0&&W!==null&&(le=W),Pt.layers.test(j.layers)&&Gh(Pt,O,j,zt,le,Xt)}}function Gh(T,O,j,W,X,Lt){D!==null&&X.isNodeMaterial&&D.setObject(T,X),T.onBeforeRender(C,O,j,W,X,Lt),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(C,O,j,W,T,Lt),X.transparent===!0&&X.side===ei&&X.forceSinglePass===!1?(X.side=cn,X.needsUpdate=!0,C.renderBufferDirect(j,O,W,X,T,Lt),X.side=ti,X.needsUpdate=!0,C.renderBufferDirect(j,O,W,X,T,Lt),X.side=ei):C.renderBufferDirect(j,O,W,X,T,Lt),T.onAfterRender(C,O,j,W,X,Lt)}function oo(T,O,j){O.isScene!==!0&&(O=Dt);let W=$.get(T),X=w.state.lights,Lt=w.state.shadowsArray,Ot=X.state.version,Pt=Mt.getParameters(T,X.state,Lt,O,j,w.state.lightProbeGridArray),zt=Mt.getProgramCacheKey(Pt),Xt=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let le=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=gt.get(T.envMap||W.environment,le),W.envMapRotation=W.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",Ct),Xt=new Map,W.programs=Xt);let de=Xt.get(zt);if(de!==void 0){if(W.currentProgram===de&&W.lightsStateVersion===Ot)return Xh(T,Pt),de}else Pt.uniforms=Mt.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,j,Pt),T.onBeforeCompile(Pt,C),de=Mt.acquireProgram(Pt,zt),Xt.set(zt,de),W.uniforms=Pt.uniforms;let Vt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Vt.clippingPlanes=Ht.uniform),Xh(T,Pt),W.needsLights=kf(T),W.lightsStateVersion=Ot,W.needsLights&&(Vt.ambientLightColor.value=X.state.ambient,Vt.lightProbe.value=X.state.probe,Vt.sunLights.value=X.state.sun,Vt.sunLightShadows.value=X.state.sunShadow,Vt.directionalLights.value=X.state.directional,Vt.directionalLightShadows.value=X.state.directionalShadow,Vt.spotLights.value=X.state.spot,Vt.spotLightShadows.value=X.state.spotShadow,Vt.rectAreaLights.value=X.state.rectArea,Vt.ltc_1.value=X.state.rectAreaLTC1,Vt.ltc_2.value=X.state.rectAreaLTC2,Vt.pointLights.value=X.state.point,Vt.pointLightShadows.value=X.state.pointShadow,Vt.hemisphereLights.value=X.state.hemi,Vt.sunShadowMatrix.value=X.state.sunShadowMatrix,Vt.sunShadowCascade.value=X.state.sunShadowCascade,Vt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Vt.spotLightMatrix.value=X.state.spotLightMatrix,Vt.spotLightMap.value=X.state.spotLightMap,Vt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=w.state.lightProbeGridArray.length>0,W.currentProgram=de,W.uniformsList=null,de}function Wh(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Zs.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Xh(T,O){let j=$.get(T);j.outputColorSpace=O.outputColorSpace,j.batching=O.batching,j.batchingColor=O.batchingColor,j.instancing=O.instancing,j.instancingColor=O.instancingColor,j.instancingMorph=O.instancingMorph,j.skinning=O.skinning,j.morphTargets=O.morphTargets,j.morphNormals=O.morphNormals,j.morphColors=O.morphColors,j.morphTargetsCount=O.morphTargetsCount,j.numClippingPlanes=O.numClippingPlanes,j.numIntersection=O.numClipIntersection,j.vertexAlphas=O.vertexAlphas,j.vertexTangents=O.vertexTangents,j.toneMapping=O.toneMapping}function Ff(T,O){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;b.setFromMatrixPosition(O.matrixWorld);for(let j=0,W=T.length;j<W;j++){let X=T[j];if(X.texture!==null&&X.boundingBox.containsPoint(b))return X}return null}function Of(T,O,j,W,X){O.isScene!==!0&&(O=Dt),et.resetTextureUnits();let Lt=O.fog,Ot=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,Pt=st===null?C.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ue.workingColorSpace,zt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Xt=gt.get(W.envMap||Ot,zt),le=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,de=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Vt=!!j.morphAttributes.position,_e=!!j.morphAttributes.normal,Ue=!!j.morphAttributes.color,Te=Bn;W.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Te=C.toneMapping);let we=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ke=we!==void 0?we.length:0,Ft=$.get(W),nn=w.state.lights;if(ot===!0&&(lt===!0||T!==z)){let Ae=T===z&&W.id===Y;Ht.setState(W,T,Ae)}let pe=!1;W.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==nn.state.version||Ft.outputColorSpace!==Pt||X.isBatchedMesh&&Ft.batching===!1||!X.isBatchedMesh&&Ft.batching===!0||X.isBatchedMesh&&Ft.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ft.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ft.instancing===!1||!X.isInstancedMesh&&Ft.instancing===!0||X.isSkinnedMesh&&Ft.skinning===!1||!X.isSkinnedMesh&&Ft.skinning===!0||X.isInstancedMesh&&Ft.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ft.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ft.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ft.instancingMorph===!1&&X.morphTexture!==null||Ft.envMap!==Xt||W.fog===!0&&Ft.fog!==Lt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==Ht.numPlanes||Ft.numIntersection!==Ht.numIntersection)||Ft.vertexAlphas!==le||Ft.vertexTangents!==de||Ft.morphTargets!==Vt||Ft.morphNormals!==_e||Ft.morphColors!==Ue||Ft.toneMapping!==Te||Ft.morphTargetsCount!==Ke||!!Ft.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(pe=!0):(pe=!0,Ft.__version=W.version);let vn=Ft.currentProgram;pe===!0&&(vn=oo(W,O,X),D&&W.isNodeMaterial&&D.onUpdateProgram(W,vn,Ft));let Gn=!1,_i=!1,ss=!1,Se=vn.getUniforms(),De=Ft.uniforms;if(E.useProgram(vn.program)&&(Gn=!0,_i=!0,ss=!0),W.id!==Y&&(Y=W.id,_i=!0),Ft.needsLights){let Ae=Ff(w.state.lightProbeGridArray,X);Ft.lightProbeGrid!==Ae&&(Ft.lightProbeGrid=Ae,_i=!0)}if(Gn||z!==T){E.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Se.setValue(U,"projectionMatrix",T.projectionMatrix),Se.setValue(U,"viewMatrix",T.matrixWorldInverse);let vi=Se.map.cameraPosition;vi!==void 0&&vi.setValue(U,vt.setFromMatrixPosition(T.matrixWorld)),R.logarithmicDepthBuffer&&Se.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Se.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),z!==T&&(z=T,_i=!0,ss=!0)}if(Ft.needsLights&&(nn.state.sunShadowMap.length>0&&Se.setValue(U,"sunShadowMap",nn.state.sunShadowMap,et),nn.state.directionalShadowMap.length>0&&Se.setValue(U,"directionalShadowMap",nn.state.directionalShadowMap,et),nn.state.spotShadowMap.length>0&&Se.setValue(U,"spotShadowMap",nn.state.spotShadowMap,et),nn.state.pointShadowMap.length>0&&Se.setValue(U,"pointShadowMap",nn.state.pointShadowMap,et)),X.isSkinnedMesh){Se.setOptional(U,X,"bindMatrix"),Se.setOptional(U,X,"bindMatrixInverse");let Ae=X.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),Se.setValue(U,"boneTexture",Ae.boneTexture,et))}X.isBatchedMesh&&(Se.setOptional(U,X,"batchingTexture"),Se.setValue(U,"batchingTexture",X._matricesTexture,et),Se.setOptional(U,X,"batchingIdTexture"),Se.setValue(U,"batchingIdTexture",X._indirectTexture,et),Se.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&Se.setValue(U,"batchingColorTexture",X._colorsTexture,et));let yi=j.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&B.update(X,j,vn),(_i||Ft.receiveShadow!==X.receiveShadow)&&(Ft.receiveShadow=X.receiveShadow,Se.setValue(U,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(De.envMapIntensity.value=O.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=Ay()),_i){if(Se.setValue(U,"toneMappingExposure",C.toneMappingExposure),Ft.needsLights&&Bf(De,ss),Lt&&W.fog===!0&&Gt.refreshFogUniforms(De,Lt),Gt.refreshMaterialUniforms(De,W,tt,J,w.state.transmissionRenderTarget[T.id]),Ft.needsLights&&Ft.lightProbeGrid){let Ae=Ft.lightProbeGrid;De.probesSH.value=Ae.texture,De.probesMin.value.copy(Ae.boundingBox.min),De.probesMax.value.copy(Ae.boundingBox.max),De.probesResolution.value.copy(Ae.resolution)}Zs.upload(U,Wh(Ft),De,et)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Zs.upload(U,Wh(Ft),De,et),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Se.setValue(U,"center",X.center),Se.setValue(U,"modelViewMatrix",X.modelViewMatrix),Se.setValue(U,"normalMatrix",X.normalMatrix),Se.setValue(U,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Ae=W.uniformsGroups;for(let vi=0,rs=Ae.length;vi<rs;vi++){let qh=Ae[vi];ct.update(qh,vn),ct.bind(qh,vn)}}return vn}function Bf(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function kf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(T,O,j){let W=$.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),$.get(T.texture).__webglTexture=O,$.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let j=$.get(T);j.__webglFramebuffer=O,j.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,j=0){st=T,H=O,F=j;let W=null,X=!1,Lt=!1;if(T){let Pt=$.get(T);if(Pt.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(U.FRAMEBUFFER,Pt.__webglFramebuffer),G.copy(T.viewport),at.copy(T.scissor),rt=T.scissorTest,E.viewport(G),E.scissor(at),E.setScissorTest(rt),Y=-1;return}else if(Pt.__webglFramebuffer===void 0)et.setupRenderTarget(T);else if(Pt.__hasExternalTextures)et.rebindTextures(T,$.get(T.texture).__webglTexture,$.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let le=T.depthTexture;if(Pt.__boundDepthTexture!==le){if(le!==null&&$.has(le)&&(T.width!==le.image.width||T.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(T)}}let zt=T.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Lt=!0);let Xt=$.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xt[O])?W=Xt[O][j]:W=Xt[O],X=!0):T.samples>0&&et.useMultisampledRTT(T)===!1?W=$.get(T).__webglMultisampledFramebuffer:Array.isArray(Xt)?W=Xt[j]:W=Xt,G.copy(T.viewport),at.copy(T.scissor),rt=T.scissorTest}else G.copy(dt).multiplyScalar(tt).floor(),at.copy(xt).multiplyScalar(tt).floor(),rt=Zt;if(j!==0&&(W=I),E.bindFramebuffer(U.FRAMEBUFFER,W)&&E.drawBuffers(T,W),E.viewport(G),E.scissor(at),E.setScissorTest(rt),X){let Pt=$.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pt.__webglTexture,j)}else if(Lt){let Pt=O;for(let zt=0;zt<T.textures.length;zt++){let Xt=$.get(T.textures[zt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+zt,Xt.__webglTexture,j,Pt)}}else if(T!==null&&j!==0){let Pt=$.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pt.__webglTexture,j)}Y=-1};function $h(T){let O=$.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=R.textureFormatReadable(T.format),O.__typeReadable=R.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,j,W,X,Lt,Ot,Pt=0){if(!(T&&T.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=$.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(zt=zt[Ot]),zt){E.bindFramebuffer(U.FRAMEBUFFER,zt);try{let Xt=T.textures[Pt],le=Xt.format,de=Xt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Pt);let Vt=$h(Xt);if(Vt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-W&&j>=0&&j<=T.height-X&&U.readPixels(O,j,W,X,Tt.convert(le),Tt.convert(de),Lt)}finally{let Xt=st!==null?$.get(st).__webglFramebuffer:null;E.bindFramebuffer(U.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(T,O,j,W,X,Lt,Ot,Pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=$.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(zt=zt[Ot]),zt)if(O>=0&&O<=T.width-W&&j>=0&&j<=T.height-X){E.bindFramebuffer(U.FRAMEBUFFER,zt);let Xt=T.textures[Pt],le=Xt.format,de=Xt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Pt);let Vt=$h(Xt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,_e),U.bufferData(U.PIXEL_PACK_BUFFER,Lt.byteLength,U.STREAM_READ),U.readPixels(O,j,W,X,Tt.convert(le),Tt.convert(de),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Ue=st!==null?$.get(st).__webglFramebuffer:null;E.bindFramebuffer(U.FRAMEBUFFER,Ue);let Te=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Lu(U,Te,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,_e),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Lt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(_e),U.deleteSync(Te),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,j=0){let W=Math.pow(2,-j),X=Math.floor(T.image.width*W),Lt=Math.floor(T.image.height*W),Ot=O!==null?O.x:0,Pt=O!==null?O.y:0;et.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,Ot,Pt,X,Lt),E.unbindTexture()},this.copyTextureToTexture=function(T,O,j=null,W=null,X=0,Lt=0){let Ot,Pt,zt,Xt,le,de,Vt,_e,Ue,Te=T.isCompressedTexture?T.mipmaps[Lt]:T.image;if(j!==null)Ot=j.max.x-j.min.x,Pt=j.max.y-j.min.y,zt=j.isBox3?j.max.z-j.min.z:1,Xt=j.min.x,le=j.min.y,de=j.isBox3?j.min.z:0;else{let De=Math.pow(2,-X);Ot=Math.floor(Te.width*De),Pt=Math.floor(Te.height*De),T.isDataArrayTexture?zt=Te.depth:T.isData3DTexture?zt=Math.floor(Te.depth*De):zt=1,Xt=0,le=0,de=0}W!==null?(Vt=W.x,_e=W.y,Ue=W.z):(Vt=0,_e=0,Ue=0);let we=Tt.convert(O.format),Ke=Tt.convert(O.type),Ft;O.isData3DTexture?(et.setTexture3D(O,0),Ft=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(et.setTexture2DArray(O,0),Ft=U.TEXTURE_2D_ARRAY):(et.setTexture2D(O,0),Ft=U.TEXTURE_2D),E.activeTexture(U.TEXTURE0),E.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),E.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),E.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let nn=E.getParameter(U.UNPACK_ROW_LENGTH),pe=E.getParameter(U.UNPACK_IMAGE_HEIGHT),vn=E.getParameter(U.UNPACK_SKIP_PIXELS),Gn=E.getParameter(U.UNPACK_SKIP_ROWS),_i=E.getParameter(U.UNPACK_SKIP_IMAGES);E.pixelStorei(U.UNPACK_ROW_LENGTH,Te.width),E.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Te.height),E.pixelStorei(U.UNPACK_SKIP_PIXELS,Xt),E.pixelStorei(U.UNPACK_SKIP_ROWS,le),E.pixelStorei(U.UNPACK_SKIP_IMAGES,de);let ss=T.isDataArrayTexture||T.isData3DTexture,Se=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let De=$.get(T),yi=$.get(O),Ae=$.get(De.__renderTarget),vi=$.get(yi.__renderTarget);E.bindFramebuffer(U.READ_FRAMEBUFFER,Ae.__webglFramebuffer),E.bindFramebuffer(U.DRAW_FRAMEBUFFER,vi.__webglFramebuffer);for(let rs=0;rs<zt;rs++)ss&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$.get(T).__webglTexture,X,de+rs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$.get(O).__webglTexture,Lt,Ue+rs)),U.blitFramebuffer(Xt,le,Ot,Pt,Vt,_e,Ot,Pt,U.DEPTH_BUFFER_BIT,U.NEAREST);E.bindFramebuffer(U.READ_FRAMEBUFFER,null),E.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||$.has(T)){let De=$.get(T),yi=$.get(O);E.bindFramebuffer(U.READ_FRAMEBUFFER,P),E.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let Ae=0;Ae<zt;Ae++)ss?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.__webglTexture,X,de+Ae):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,De.__webglTexture,X),Se?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yi.__webglTexture,Lt,Ue+Ae):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yi.__webglTexture,Lt),X!==0?U.blitFramebuffer(Xt,le,Ot,Pt,Vt,_e,Ot,Pt,U.COLOR_BUFFER_BIT,U.NEAREST):Se?U.copyTexSubImage3D(Ft,Lt,Vt,_e,Ue+Ae,Xt,le,Ot,Pt):U.copyTexSubImage2D(Ft,Lt,Vt,_e,Xt,le,Ot,Pt);E.bindFramebuffer(U.READ_FRAMEBUFFER,null),E.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Se?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Ft,Lt,Vt,_e,Ue,Ot,Pt,zt,we,Ke,Te.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Ft,Lt,Vt,_e,Ue,Ot,Pt,zt,we,Te.data):U.texSubImage3D(Ft,Lt,Vt,_e,Ue,Ot,Pt,zt,we,Ke,Te):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Lt,Vt,_e,Ot,Pt,we,Ke,Te.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Lt,Vt,_e,Te.width,Te.height,we,Te.data):U.texSubImage2D(U.TEXTURE_2D,Lt,Vt,_e,Ot,Pt,we,Ke,Te);E.pixelStorei(U.UNPACK_ROW_LENGTH,nn),E.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe),E.pixelStorei(U.UNPACK_SKIP_PIXELS,vn),E.pixelStorei(U.UNPACK_SKIP_ROWS,Gn),E.pixelStorei(U.UNPACK_SKIP_IMAGES,_i),Lt===0&&O.generateMipmaps&&U.generateMipmap(Ft),E.unbindTexture()},this.initRenderTarget=function(T){$.get(T).__webglFramebuffer===void 0&&et.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?et.setTextureCube(T,0):T.isData3DTexture?et.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?et.setTexture2DArray(T,0):et.setTexture2D(T,0),E.unbindTexture()},this.resetState=function(){H=0,F=0,st=null,E.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var ri={natural:{id:"natural",name:"Natural",zh:"\u81EA\u7136\u539F\u6728",background:"#f3f1ed",cardBackground:"#ece7df",plinthColor:"#c9c0b4",slabColor:"#d7cfc4",wallColor:"#f3eee6",wallCapColor:"#ded7cc",frameColor:"#5c554c",glassColor:"#cde0df",glassOpacity:.34,glassEmissive:"#e6f0ef",glassEmissiveIntensity:.18,doorLeafColor:"#e9e1d4",railingColor:"#6f6960",selectionColor:"#c58b52",skyColor:"#fffbf4",groundColor:"#d8c5b0",skyIntensity:1.32,keyColor:"#fff6e8",keyIntensity:1.15,fillColor:"#dfe9f5",fillIntensity:.32,exposure:1.13,bloomStrength:.08,monochromeFurniture:!1},architectural:{id:"architectural",name:"Architectural",zh:"\u7EAF\u767D\u5EFA\u7B51\u6A21\u578B",background:"#e9e8e5",cardBackground:"#e9e8e5",plinthColor:"#d6d4cf",slabColor:"#dfddd8",wallColor:"#f7f6f3",wallCapColor:"#d9d7d1",frameColor:"#9c9a94",glassColor:"#dce3e6",glassOpacity:.28,glassEmissive:"#eef2f4",glassEmissiveIntensity:.12,doorLeafColor:"#f0eee9",railingColor:"#a6a49e",selectionColor:"#4f6d8a",skyColor:"#ffffff",groundColor:"#dcdad5",skyIntensity:1.12,keyColor:"#fffdf9",keyIntensity:1.12,fillColor:"#e6ecf2",fillIntensity:.35,exposure:1,bloomStrength:.04,monochromeFurniture:!0},night:{id:"night",name:"Night",zh:"\u7B80\u7EA6\u591C\u95F4",background:"#191a1e",cardBackground:"#191a1e",plinthColor:"#2e2b29",slabColor:"#262830",wallColor:"#ded8ce",wallCapColor:"#56524d",frameColor:"#3a3d46",glassColor:"#9ec4d0",glassOpacity:.42,glassEmissive:"#6e8ea4",glassEmissiveIntensity:.38,doorLeafColor:"#cfc6b8",railingColor:"#5b5e66",selectionColor:"#e8b778",skyColor:"#cad9f5",groundColor:"#3d332c",skyIntensity:.65,keyColor:"#dbe6ff",keyIntensity:.92,fillColor:"#8ea4c9",fillIntensity:.2,exposure:1.04,bloomStrength:.18,monochromeFurniture:!1}};function Fh(i){let t=i>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Uh(i,t){let e=new te(i),n={};return e.getHSL(n),e.setHSL(n.h,n.s,Math.min(1,Math.max(0,n.l+t))),`#${e.getHexString()}`}function wl(i,t){if(typeof document>"u")return null;let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d");if(!n)return null;t(n,i);let s=new Ci(e);return s.wrapS=s.wrapT=Cs,s.colorSpace=Ye,s.anisotropy=4,s}function Ty(i){return wl(512,(t,e)=>{let n=Fh(i.charCodeAt(1)*131+i.charCodeAt(3)*17),s=14,r=e/s;t.fillStyle=i,t.fillRect(0,0,e,e);for(let o=0;o<s;o++){let a=-n()*e*.45;for(;a<e;){let c=e*(.34+n()*.38);t.fillStyle=Uh(i,(n()-.5)*.06),t.fillRect(a,o*r,c,r),t.fillStyle="rgba(70,52,36,0.14)",t.fillRect(a,o*r,1.2,r),t.strokeStyle="rgba(80,60,40,0.04)";for(let l=0;l<17;l++){let d=o*r+n()*r;t.beginPath(),t.moveTo(a,d),t.bezierCurveTo(a+c*.3,d-n()*4,a+c*.7,d+n()*4,a+c,d),t.stroke()}a+=c}t.fillStyle="rgba(70,52,36,0.16)",t.fillRect(0,o*r,e,1.2)}})}function Cy(i,t=4){return wl(512,(e,n)=>{let s=Fh(i.charCodeAt(2)*97+t*31),r=Uh(i,-.09),o=n/t;e.fillStyle=r,e.fillRect(0,0,n,n);for(let a=0;a<t;a++)for(let c=0;c<t;c++){e.fillStyle=Uh(i,(s()-.5)*.035),e.fillRect(a*o+.65,c*o+.65,o-1.3,o-1.3);for(let l=0;l<700;l++)e.fillStyle=s()>.5?"rgba(255,255,255,.12)":"rgba(53,41,32,.08)",e.fillRect(a*o+s()*o,c*o+s()*o,1.5,1)}})}var El=class{constructor(t="natural",e=[],n=!1){this.lowQuality=n,this.finishes=new Map,this.theme=ri[t]||ri.natural,this.customMap=new Map((e||[]).map(s=>[s.id,s])),this.cache=new Map,this.textures=[],this.shadowTex=null}standard(t,{roughness:e=.85,metalness:n=0,emissive:s=null,emissiveIntensity:r=1,opacity:o=1,side:a=ti}={}){let c=t;if(this.theme.monochromeFurniture&&o>=.99&&!s){let f=new te(t),h={};f.getHSL(h);let u=.82+(h.l-.5)*.16;c=`#${new te().setHSL(.1,.04,Math.min(.95,Math.max(.72,u))).getHexString()}`}let l=`std|${c}|${e}|${n}|${s}|${r}|${o}|${a}`,d=this.cache.get(l);return d||(d=new ln({color:c,roughness:e,metalness:n,side:a}),s&&(d.emissive=new te(s),d.emissiveIntensity=r),o<1&&(d.transparent=!0,d.depthWrite=!1,d.opacity=o),this.cache.set(l,d)),d}finish(t,e){let n=e==="wood"?.65:.95,s=this.standard(t,{roughness:n});if(this.lowQuality||this.theme.monochromeFurniture||typeof document>"u")return s;let r="finish|"+e+"|"+t;if(this.cache.has(r))return this.cache.get(r);if(!this.finishes.has(e)){let a=wl(256,(c,l)=>{let d=Fh(7153),f=c.createImageData(l,l);for(let h=0;h<l;h++)for(let u=0;u<l;u++){let g=u*2*Math.PI/l,x=h*2*Math.PI/l,p=g*32+2*Math.sin(x+3*Math.sin(g))+Math.sin(7*g+x*2),m=e==="wood"?125+36*Math.sin(p)+20*Math.sin(3*p)+18*d():110+34*Math.sin(64*g)*Math.cos(64*x)+d()*62,v=(h*l+u)*4;f.data[v]=f.data[v+1]=f.data[v+2]=m,f.data[v+3]=255}c.putImageData(f,0,0)});if(!a)return s;a.colorSpace=Vn,a.repeat.set(e==="wood"?1:3,e==="wood"?1:3),this.textures.push(a),this.finishes.set(e,a)}let o=s.clone();return o.bumpMap=this.finishes.get(e),o.bumpScale=e==="wood"?.002:.004,this.cache.set(r,o),o}floor(t="light_oak"){let e=`floor|${this.theme.id}|${t}`;if(this.cache.has(e))return this.cache.get(e);if(this.theme.id==="architectural"){let a=new ln({color:"#efede8",roughness:.88,metalness:0});return this.cache.set(e,a),a}let s=this.customMap.get(t)||Ul[t]||Ul.light_oak,r=null;s.pattern==="planks"?r=Ty(s.color):s.pattern==="tiles"&&(r=Cy(s.color,t==="stone"?3:4)),r&&this.textures.push(r);let o=new ln({color:r?"#ffffff":s.color,map:r,roughness:s.roughness??.78,metalness:s.metalness??0});return this.cache.set(e,o),o}wall(t="warm_white"){let e=`wall|${this.theme.id}|${t}`;if(this.cache.has(e))return this.cache.get(e);let n=this.customMap.get(t),s=n||Zh[t]||null,r=!!n||["matte_black","charcoal","oak_slat"].includes(t);if(this.theme.id==="architectural"&&!r){let f=new ln({color:this.theme.wallColor,roughness:.94}),h=new ln({color:this.theme.wallCapColor,roughness:.88}),u=[f,f,h,f,f,f];return this.cache.set(e,u),u}let o=s&&t!=="warm_white"?s.color:this.theme.wallColor,a=s?.capColor||this.theme.wallCapColor,c=new ln({color:o,roughness:s?.roughness??.94}),l=new ln({color:a,roughness:.86}),d=[c,c,l,c,c,c];return this.cache.set(e,d),d}glass(){return this.standard(this.theme.glassColor,{roughness:.12,metalness:.05,opacity:this.theme.glassOpacity,emissive:this.theme.glassEmissive,emissiveIntensity:this.theme.glassEmissiveIntensity})}frame(){return this.standard(this.theme.frameColor,{roughness:.62,metalness:.15})}doorLeaf(){return this.standard(this.theme.doorLeafColor,{roughness:.82})}contactShadowTexture(){return this.shadowTex?this.shadowTex:(this.shadowTex=wl(128,(t,e)=>{let n=t.createRadialGradient(e/2,e/2,e*.12,e/2,e/2,e*.48);n.addColorStop(0,"rgba(28,20,14,0.34)"),n.addColorStop(.65,"rgba(28,20,14,0.12)"),n.addColorStop(1,"rgba(28,20,14,0)"),t.fillStyle=n,t.fillRect(0,0,e,e)}),this.shadowTex&&this.textures.push(this.shadowTex),this.shadowTex)}dispose(){let t=new Set;for(let e of this.cache.values()){let n=Array.isArray(e)?e:[e];for(let s of n)s&&!t.has(s)&&(t.add(s),s.dispose?.())}for(let e of this.textures)e?.dispose?.();this.cache.clear(),this.finishes.clear(),this.textures.length=0,this.shadowTex=null}};function Oh(i){return i.thickness||(i.kind==="exterior"?.2:.12)}function xf(i,t){let e=i.x*t.z-i.z*t.x;if(Math.abs(e)<.25)return!1;let n=i.sign*t.half/Math.abs(e),s=i.half*(i.x*t.x+i.z*t.z)/e;return i.offsets[0]=n-s,i.offsets[1]=n,i.offsets[2]=n+s,!0}function _f(i){let t=new Map,e=[],n=new Map;for(let s of i){let r=s.end[0]-s.start[0],o=s.end[1]-s.start[1],a=Math.hypot(r,o);if(!a)continue;let c={start:[0,0,0],end:[0,0,0]};n.set(s,c);for(let l of[1,-1]){let d=l===1?"start":"end",f=s[d].join(","),h=l*r/a,u=l*o/a;t.has(f)||t.set(f,[]);let g={x:h,z:u,sign:l,angle:Math.atan2(u,h),half:Oh(s)/2,wall:s,length:a,point:s[d],offsets:c[d]};t.get(f).push(g),l===1&&e.push(g)}}for(let s of t.values()){if(s.length===1){let[r]=s;if(r.wall.kind!=="partition")continue;for(let o of e){if(o.wall===r.wall)continue;let a=r.point[0]-o.point[0],c=r.point[1]-o.point[1];if(Math.abs(a*o.z-c*o.x)>1e-4)continue;let l=a*o.x+c*o.z;if(l>0&&l<o.length&&xf(r,o))break}continue}if(s.length===2){let r=s.find(a=>a.wall.kind==="railing"),o=s.find(a=>a.wall.kind!=="railing");if(r&&o&&Math.abs(r.x*o.x+r.z*o.z)<1e-6){o.offsets.fill(-o.sign*r.half),xf(r,o);continue}}s.sort((r,o)=>r.angle-o.angle);for(let r=0;r<s.length;r++){let o=s[r],a=s[(r+1)%s.length],c=o.x*a.z-o.z*a.x;if(Math.abs(c)<1e-6)continue;let l=o.x*a.x+o.z*a.z,d=(a.half+o.half*l)/c,f=(o.half+a.half*l)/c,h=4*Math.max(o.half,a.half),u=Math.min(1,h/Math.max(Math.abs(d),Math.abs(f)));o.offsets[o.sign===1?2:0]=o.sign*d*u,a.offsets[a.sign===1?0:2]=a.sign*f*u}}return n}function yf(i,t,e,n,s){if(!n?.some(Boolean)&&!s?.some(Boolean))return new Be(i,t,e);let r=new Be(i,t,e,1,1,2),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getZ(a),l=Math.sign(c)+1,d=n?.[l]??0,f=s?.[l]??0,h=Math.max(0,d)+Math.max(0,-f),u=h>i-.001?(i-.001)/h:1,g=o.getX(a),x=g<0?d*(d>0?u:1):f*(f<0?u:1);o.setX(a,g+x)}return r.computeVertexNormals(),r}var vf=.14,bf=2.4,Ry=.18,Iy=.06,Py=.26;function Ly(i,t){let e=i.polygon;if(!Array.isArray(e)||e.length<3)return null;let n=new Ii;n.moveTo(e[0][0],-e[0][1]);for(let c=1;c<e.length;c++)n.lineTo(e[c][0],-e[c][1]);n.closePath();let s=new kr(n);s.rotateX(-Math.PI/2);let r=s.attributes.position,o=s.attributes.uv;for(let c=0;c<r.count;c++)o.setXY(c,r.getX(c)/bf,r.getZ(c)/bf);let a=new me(s,t);return a.receiveShadow=!0,a.userData={kind:"room",id:i.id,roomId:i.id,name:i.name},a}function Ny(i,t,e){let n=i.polygon;if(!Array.isArray(n)||n.length<3)return null;let s=new Ii;s.moveTo(n[0][0],-n[0][1]);for(let a=1;a<n.length;a++)s.lineTo(n[a][0],-n[a][1]);s.closePath();let r=new Br(s,{depth:t-.008,bevelEnabled:!1});r.rotateX(-Math.PI/2),r.translate(0,-t+.008,0);let o=new me(r,e);return o.position.y=-.004,o.receiveShadow=!0,o}function Le(i,t,e,n,s,r,o=0,a=!0,c,l){let d=t-i,f=n-e;if(d<=.004||f<=.004||s<=.002)return null;let h=yf(d,f,s,c,l);if(Array.isArray(r)&&r.length===6&&r.every((g,x)=>x===2||g===r[0])){let g=h.groups[2];h.clearGroups(),h.addGroup(0,g.start,0),h.addGroup(g.start,g.count,2),h.addGroup(g.start+g.count,h.index.count-g.start-g.count,0)}let u=new me(h,r);return u.position.set((i+t)/2,(e+n)/2,o),u.castShadow=a,u.receiveShadow=!0,u}function Dy(i,t,e,n,s,r,o,a=1){let c=e-t,l=i.sillHeight??0,d=Math.min(n,l+(i.height??2.1)),f=r.frame(),h=r.glass(),u=r.doorLeaf(),g=.045,x=Math.min(s+.02,.16);if(i.kind==="opening"){let p=Le(t,t+.03,l,d,s+.01,f,0,!0),m=Le(e-.03,e,l,d,s+.01,f,0,!0);p&&o.add(p),m&&o.add(m);return}if(i.kind==="door"){let p=Le(t,t+g,l,d,x,f),m=Le(e-g,e,l,d,x,f),v=Le(t+g,e-g,d-g,d,x,f);p&&o.add(p),m&&o.add(m),v&&o.add(v);let y=Math.max(.2,c-g*2),b=Math.max(.5,d-l-g);if(i.subtype==="balcony_sliding"||i.subtype==="sliding"){let C=c>=2.6?3:2,N=y/C;for(let D=0;D<C;D++){let I=t+g+D*N,P=I+N,k=D%2===0?-.022:.022,H=.036;for(let st of[Le(I,I+H,l,l+b,.04,f,k),Le(P-H,P,l,l+b,.04,f,k),Le(I+H,P-H,l,l+H,.04,f,k),Le(I+H,P-H,l+b-H,l+b,.04,f,k)])st&&o.add(st);let F=Le(I+H,P-H,l+H,l+b-H,.016,h,k,!1);F&&o.add(F)}return}if(i.subtype==="double"||i.subtype==="french"){let C=y/2-.01;for(let N of[-1,1]){let D=new Re;D.position.set(N<0?t+g:e-g,l,0),D.rotation.y=N<0?-.35:.35;let I=new me(new Be(C,b-.01,.04),u);I.position.set(N<0?C/2:-C/2,b/2,0),I.castShadow=I.receiveShadow=!0,D.add(I),o.add(D)}return}let M=i.swing==="inward_left"||i.swing==="outward_left",w=i.swing==="outward_left"||i.swing==="outward_right",S=new Re;S.position.set(M?t+g:e-g,l,0);let _=(M?-1:1)*(w?-.38:.38);S.rotation.y=_;let A=new me(new Be(y-.01,b-.01,.042),u);A.position.set(M?y/2:-y/2,b/2,0),A.castShadow=A.receiveShadow=!0,S.add(A),o.add(S);return}if(i.kind==="window"){if(i.subtype==="bay"){let y=i.bayDepth??.55,b=a,M=b*(s/2+y/2),w=Le(t,e,0,Math.max(.42,l),y,r.wall("warm_white"),M);w&&o.add(w);let S=Le(t,e,d,Math.min(n,d+.18),y,r.wall("warm_white"),M);S&&o.add(S);let _=Le(t+g,e-g,Math.max(.42,l),d,.022,h,b*(s/2+y-.03),!1);_&&o.add(_);for(let A of[t+.02,e-.02]){let C=Le(A-.012,A+.012,Math.max(.42,l),d,y-.04,h,M,!1);C&&o.add(C)}for(let A of[t+.025,e-.025]){let C=Le(A-.025,A+.025,Math.max(.42,l),d,.05,f,b*(s/2+y-.03));C&&o.add(C)}return}let m=Le(t+g,e-g,l+g,d-g,.022,h,0,!1);m&&o.add(m);let v=[[t,t+g,l,d],[e-g,e,l,d],[t+g,e-g,l,l+g],[t+g,e-g,d-g,d]];if(c>=1.2){let y=c>=2.5?3:2;for(let b=1;b<y;b++){let M=t+c/y*b;v.push([M-g/2,M+g/2,l+g,d-g])}}for(let[y,b,M,w]of v){let S=Le(y,b,M,w,.065,f);S&&o.add(S)}}}function Uy(i,t){if(t.lowQuality||typeof document>"u")return null;let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d");if(!n)return null;let{minX:s,minZ:r,maxX:o,maxZ:a}=i.bounds;n.fillStyle="#fff",n.fillRect(0,0,512,512),n.scale(512/Math.max(.01,o-s),512/Math.max(.01,a-r)),n.translate(-s,-r),n.lineCap="round";for(let l of i.walls){if(l.kind==="open"||l.kind==="railing"||l.length<.02)continue;n.save(),n.translate(...l.start),n.rotate(Math.atan2(l.end[1]-l.start[1],l.end[0]-l.start[0]));let d=(i.openings||[]).filter(h=>h.hostAttached&&h.wallId===l.id&&h.kind==="door").sort((h,u)=>h.offset-u.offset);n.beginPath();let f=0;for(let h of d){let u=h.offset;u>f&&(n.moveTo(f,0),n.lineTo(u,0)),f=Math.max(f,u+h.width)}f<l.length&&(n.moveTo(f,0),n.lineTo(l.length,0));for(let h of[.04,.08,.14,.22,.34,.5])n.lineWidth=(l.thickness||.12)+h,n.strokeStyle="rgba(0,0,0,.09)",n.stroke();n.restore()}let c=new Ci(e);return c.flipY=!1,c.channel=1,t.textures.push(c),c}function Fy(i,t,e){if(t.lowQuality||typeof document>"u")return null;let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d");if(!s)return null;let{minX:r,minZ:o,maxX:a,maxZ:c}=i.bounds,l=Math.max(1,a-r,c-o)*1.25,d=(r+a)/2,f=(o+c)/2;s.translate(256,256),s.scale(512/l,512/l),s.translate(-d,-f),s.beginPath();for(let{polygon:g}of i.rooms)(En.isClockWise(g.map(([p,m])=>new yt(p,m)))?g:[...g].reverse()).forEach(([p,m],v)=>v?s.lineTo(p,m):s.moveTo(p,m)),s.closePath();s.fillStyle="#302a26",s.shadowColor="rgba(40,32,26,.7)",s.shadowBlur=22,s.shadowOffsetY=5,s.fill(),s.shadowBlur=7,s.shadowOffsetY=1,s.fill();let h=new Ci(n);h.colorSpace=Ye,t.textures.push(h);let u=new me(new gi(l,l),new Fn({map:h,transparent:!0,opacity:.36,depthWrite:!1}));return u.rotation.x=-Math.PI/2,u.position.set(d,-e-.01,f),u.userData.isContactShadow=!0,u}function Mf(i,t,{isGroundFloor:e=!0,interiorCutHeight:n=null}={}){let s=new Re,r=[],o=[],{minX:a,minZ:c,maxX:l,maxZ:d}=i.bounds,f=t.standard(e?t.theme.plinthColor:t.theme.slabColor,{roughness:.92}),h=e?.22:Math.max(.02,i.slabThickness||.28),u=e&&Fy(i,t,h);u&&s.add(u);let g=Uy(i,t),x=new Map;for(let M of i.rooms){let w=Ny(M,h,f);w&&s.add(w);let S=t.floor(M.floorMaterial);if(g&&!x.has(S)){let A=S.clone();A.aoMap=g,x.set(S,A)}let _=Ly(M,x.get(S)||S);if(_){if(g){let A=_.geometry.attributes.position,C=new tn(new Float32Array(A.count*2),2);for(let N=0;N<A.count;N++)C.setXY(N,(A.getX(N)-a)/Math.max(.01,l-a),(A.getZ(N)-c)/Math.max(.01,d-c));_.geometry.setAttribute("uv1",C)}r.push(_),s.add(_)}}let p=new Map;for(let M of i.openings||[])!M.wallId||!M.hostAttached||(p.has(M.wallId)||p.set(M.wallId,[]),p.get(M.wallId).push(M));for(let M of p.values())M.sort((w,S)=>(w.offset??0)-(S.offset??0));let m=(i.walls||[]).filter(M=>M.kind!=="open"&&M.length>=.02),v=new Set(m.filter(M=>M.kind==="partition"&&(M.material==="glass"||t.customMap.get(M.material)?.category==="glass")&&!p.has(M.id)&&M.length>.1&&Math.min(M.height??i.height,n??1/0)>.1)),y=_f(m.filter(M=>!v.has(M)));for(let M of m){let Y=function(at,rt,St,bt){return Le(at,rt,St,bt,N,C,0,!0,at===0?st?.start:null,rt===_?st?.end:null)},G=function(at,rt,St=z){let bt=Y(at,rt,0,Math.min(St,z));bt&&H.add(bt)},w=M.end[0]-M.start[0],S=M.end[1]-M.start[1],_=Math.hypot(w,S),A=Math.atan2(-S,w),C=t.wall(M.material),N=Oh(M),D=M.kind==="exterior"||M.kind==="railing",I=M.kind==="railing"?Math.min(M.height??1.05,1.2):!D&&n!=null?Math.min(M.height??i.height,n):M.height??i.height,P=new Re;P.position.set(M.start[0],0,M.start[1]),P.rotation.y=A,s.add(P);let k=new Re,H=new Re;P.add(k,H);let F=1;if(M.outwardNormal){let at=-S/_,rt=w/_;F=at*M.outwardNormal[0]+rt*M.outwardNormal[1]>=0?1:-1}let st=y.get(M),z=D?vf:Math.min(.48,I);if(v.has(M)){let at=t.frame(),rt=.024;k.add(Le(rt,_-rt,rt,I-rt,.012,t.glass(),0,!1),Le(0,rt,0,I,.035,at),Le(_-rt,_,0,I,.035,at),Le(rt,_-rt,0,rt,.035,at),Le(rt,_-rt,I-rt,I,.035,at))}else if(M.kind==="railing"){let rt=function(Bt,J,tt,pt,Q){let dt=xt=>xt.map(Zt=>xt[1]+(Zt-xt[1])*tt/N);return Le(0,_,Bt,J,tt,pt,0,Q,dt(st.start),dt(st.end))},at=Y(0,_,0,.16),St=rt(.16,I-.05,.02,t.glass(),!1),bt=rt(I-.05,I,.06,t.standard(t.theme.railingColor,{roughness:.55,metalness:.25}),!0);at&&k.add(at),St&&k.add(St),bt&&k.add(bt),G(0,_)}else{let at=p.get(M.id)||[],rt=0;for(let St of at){let bt=Math.max(rt,Math.max(0,St.offset??0)),Bt=Math.min(_,bt+(St.width??.9));if(Bt<=bt+.02)continue;if(bt>rt+.004){let pt=Y(rt,bt,0,I);pt&&k.add(pt),G(rt,bt)}let J=St.sillHeight??0,tt=Math.min(I,J+(St.height??2.1));if(J>.02){let pt=Y(bt,Bt,0,Math.min(J,I));pt&&k.add(pt),G(bt,Bt,J)}if(tt<I-.02){let pt=Y(bt,Bt,tt,I);pt&&k.add(pt)}Dy(St,bt,Bt,I,N,t,k,F),rt=Bt}if(_>rt+.004){let St=Y(rt,_,0,I);St&&k.add(St),G(rt,_)}}H.visible=!1,!D&&H.children.length&&I>z?o.push({interior:!0,H:I,tall:k,curb:H,near:null,up:1,x:(M.start[0]+M.end[0]-a-l)/2,z:(M.start[1]+M.end[1]-c-d)/2}):D&&M.outwardNormal&&o.push({nx:M.outwardNormal[0],nz:M.outwardNormal[1],H:I,tall:k,curb:H,near:null,up:1})}function b(M){let w=M.up<=.001;M.curb.visible=w,M.tall.visible=!w;let S=Math.min(1,(M.interior?.48:vf)/Math.max(.2,M.H)),_=M.up*M.up*(3-2*M.up);M.tall.scale.y=S+(1-S)*_}return{group:s,roomMeshes:r,setViewDirection(M,w,S=!1,_=90){for(let A of o){let C=A.near===null||S,N=C?0:A.near?-1:1;A.near=A.interior?_<33-N*2&&A.x*M+A.z*w>-.5+N*.15:A.nx*M+A.nz*w>Ry+N*Iy,C&&(A.up=A.near?0:1,b(A))}},setCutawayEnabled(M){for(let w of o)M||(w.near=!1,w.up=1,b(w))},update(M){let w=!1,S=!1;for(let _ of o){let A=_.near?0:1;if(_.up===A)continue;let C=M/Py;_.up=A>_.up?Math.min(A,_.up+C):Math.max(A,_.up-C),b(_),_.up===A?S=!0:w=!0}return w?"moving":S?"stopped":null}}}var io=new L;function Rn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;io.copy(t),io[n]=0,io.normalize();let l=.5*o/(o+a),d=1-io.angleTo(i)/c;return Math.sign(io[e])===1?d*l:a/(o+a)+l+l*(1-d)}var Al=class i extends Be{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,d=new L(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,x=new L,p=.5/o;for(let m=0,v=0;m<f.length;m+=3,v+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),f[m+0]=d.x*Math.sign(c.x)+l.x*r,f[m+1]=d.y*Math.sign(c.y)+l.y*r,f[m+2]=d.z*Math.sign(c.z)+l.z*r,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/g)){case 0:x.set(1,0,0),u[v+0]=Rn(x,l,"z","y",r,n),u[v+1]=1-Rn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),u[v+0]=1-Rn(x,l,"z","y",r,n),u[v+1]=1-Rn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),u[v+0]=1-Rn(x,l,"x","z",r,t),u[v+1]=Rn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),u[v+0]=1-Rn(x,l,"x","z",r,t),u[v+1]=1-Rn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),u[v+0]=1-Rn(x,l,"x","y",r,t),u[v+1]=1-Rn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),u[v+0]=Rn(x,l,"x","y",r,t),u[v+1]=1-Rn(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var ae={ivory:"#f4ede0",linen:"#efe7d8",oat:"#d6c3aa",oak:"#c4a27d",walnut:"#7f5d47",cocoa:"#5e4434",ink:"#313337",steel:"#b7bcc2",ceramic:"#f7f5f1",brass:"#c59e62"};function wt(i,t,e,n,s=.015){let r=Math.max(.008,i),o=Math.max(.008,t),a=Math.max(.008,e),c=Math.max(0,Math.min(s,Math.min(r,o,a)/2-.001)),l=c>.003?new Al(r,o,a,2,c):new Be(r,o,a);return l.translate(0,o/2,0),new me(l,n)}function Ie(i,t,e,n,s=24){let r=new On(Math.max(.005,i),Math.max(.005,t),Math.max(.008,e),s);return r.translate(0,Math.max(.008,e)/2,0),new me(r,n)}function ht(i,t=0,e=0,n=0){return i.position.set(t,e,n),i}function he(...i){let t=new Re;for(let e of i.flat())e&&t.add(e);return t}function es(i,t,e,n,s=.06,r=.018){let o=[];for(let a of[-1,1])for(let c of[-1,1])o.push(ht(Ie(r,r*.85,e,n,10),a*(i/2-s),0,c*(t/2-s)));return o}function js(i,t,e,n,s,r){let o=[];for(let a=1;a<s;a++)o.push(ht(wt(.007,t,.008,r,0),-i/2+i/s*a,e,n));return o}function Oy(i,t,e){let n=e.contactShadowTexture();if(!n)return null;let s=new gi(i*1.28,t*1.28),r=new Fn({map:n,transparent:!0,opacity:e.theme.id==="night"?.52:.34,depthWrite:!1}),o=new me(s,r);return o.rotation.x=-Math.PI/2,o.position.y=.006,o.userData.isContactShadow=!0,o}function Ef(i,t,e,n,s){let r=wt(i,t,e,n,Math.min(.085,t*.46));if(s||i<.1||e<.1)return r;let o=r.geometry,a=o.attributes.position;for(let c=0;c<a.count;c++){let l=2*a.getX(c)/i,d=2*a.getZ(c)/e,f=a.getY(c)/t,h=(1-l*l)*(1-d*d);a.setY(c,t*f+t*.17*h*f)}return o.computeBoundingSphere(),r}function Sf({width:i,depth:t,height:e},n,s){let r=s.finish(n.color||ae.linen,"fabric"),o=s.standard(ae.cocoa,{roughness:.8}),a=Math.min(.22,i*.14),c=Math.min(.26,t*.3),l=Math.min(.42,e*.52),d=.006,f=he(ht(wt(i-.16,.09,t-.16,o,.03),0,0,0),ht(wt(i-2*d,l-.12,t-2*d,r,.08),0,.08,0),ht(wt(i-4*d,e-.16,c,r,.09),0,.16,-t/2+c/2),ht(wt(a,e*.68,t-2*d,r,.08),-i/2+a/2,.14,d),ht(wt(a,e*.68,t-2*d,r,.08),i/2-a/2,.14,d)),h=Math.max(.4,i-a*2),u=i>2.4?3:i>1.35?2:1,g=h/u;for(let x=0;x<u;x++){let p=-h/2+g*(x+.5);f.add(ht(Ef(g-.015,.16,t-c-.04,r,s.lowQuality),p,l-.14,c/2));let m=ht(wt(g-.02,e-l+.04,.18,r,.075),p,l-.02,-t/2+c+.05);m.rotation.x=-.16,f.add(m)}if(n.subtype==="l_shaped"||n.subtype==="sectional"){let x=Math.min(.95,i*.36),p=Math.min(.85,t*.85),m=i/2-x/2-2*d;f.add(ht(wt(x,.08,p,o,.03),m,0,t/2+p/2-.08),ht(wt(x,l-.06-d,p,r,.08),m,.08,t/2+p/2-.08))}return f}function wf({width:i,depth:t,height:e},n,s,r=!1){let o=s.standard(ae.oak,{roughness:.78}),a=s.standard(ae.cocoa,{roughness:.82}),c=s.standard(ae.oat,{roughness:.92}),l=s.finish(ae.ivory,"fabric"),d=s.finish(n.color||ae.oat,"fabric"),f=s.finish("#fbf7f0","fabric"),h=he(ht(wt(i-.08,.12,t-.14,a,.02),0,0,0),ht(wt(i+.08,.18,t+.02,o,.04),0,.1,.01),ht(wt(i+.1,e,.12,c,.05),0,0,-t/2+.04),ht(wt(i,.22,t-.1,l,.08),0,.24,.04),ht(wt(i+.04,.18,t*.64,d,.09),0,.34,t*.16));if(!s.lowQuality){let x=ht(wt(i+.045,.075,t*.13,l,.035),0,.485,-t*.12);x.rotation.x=-.04,h.add(x)}let u=r||i<1.35?1:2,g=u===1?Math.min(.62,i*.65):i*.42;for(let x=0;x<u;x++){let p=u===1?0:x===0?-i*.23:i*.23,m=ht(Ef(g,.16,.4,f,s.lowQuality),p,.44,-t/2+.34);m.rotation.x=.16,h.add(m)}return h}function Bh({width:i,depth:t,height:e},n,s){let r=s.finish(n.color||ae.oak,"wood"),o=e*.53,a=ht(wt(i*.92,e-o,.045,r,.02),0,o,-t/2+.04);return a.rotation.x=-.1,he(...es(i*.9,t*.9,o,r,.04,.015),ht(wt(i*.95,.045,t*.92,r,.02),0,o-.02,0),a)}var kh={sofa:(i,t,e)=>Sf(i,t,e),armchair:(i,t,e)=>Sf(i,t,e),coffee_table:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ae.oak,{roughness:.72}),o=s.standard(ae.walnut,{roughness:.76});if(n.subtype==="round"||Math.abs(i-t)<.12){let a=Math.min(i,t)/2;return he(ht(Ie(a*.34,a*.42,e-.05,o,28),0,0,0),ht(Ie(a,a,.05,r,32),0,e-.05,0))}return he(...es(i,t,e-.045,o,.07,.018),ht(wt(i,.045,t,r,.018),0,e-.045,0),ht(wt(i-.14,.02,t-.14,o,.008),0,e*.35,0))},tv:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(ae.ink,{roughness:.45}),o=s.standard("#1a1d24",{roughness:.22,emissive:s.theme.id==="night"?"#2c4166":null,emissiveIntensity:.25}),a=he(ht(wt(i,e,Math.max(.035,t),r,.01),0,.04,0),ht(wt(i-.04,e-.04,.01,o,0),0,.06,Math.max(.035,t)/2+.002));return n.subtype!=="wall_mounted"&&a.add(ht(wt(i*.36,.02,.22,r,.008),0,0,0),ht(wt(.06,.06,.04,r,.008),0,.01,-.02)),a},tv_stand:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ae.oak,{roughness:.76}),o=s.standard(ae.ivory,{roughness:.72}),a=s.standard(ae.cocoa,{roughness:.78}),c=n.subtype==="floating"?.12:.1,l=Math.max(2,Math.round(i/.55));return he(...n.subtype==="floating"?[]:es(i,t,c,a,.08,.016),ht(wt(i,e-c-.03,t,r,.015),0,c,0),ht(wt(i+.02,.03,t+.02,o,.01),0,e-.03,0),...js(i,e-c-.08,c+.02,t/2+.002,l,a))},sideboard:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ae.oak,{roughness:.76}),o=s.standard(ae.ivory,{roughness:.7}),a=s.standard(ae.cocoa,{roughness:.8}),c=Math.max(2,Math.round(i/.45));return he(...es(i,t,.14,a,.07,.016),ht(wt(i,e-.18,t,r,.015),0,.14,0),ht(wt(i+.02,.04,t+.02,o,.01),0,e-.04,0),...js(i,e-.24,.17,t/2+.002,c,a))},rug:({width:i,depth:t,height:e},n,s)=>{let r=s.finish(n.color||"#dfd6c8","fabric");return n.subtype==="round"?he(ht(Ie(Math.min(i,t)/2,Math.min(i,t)/2,Math.max(.012,e),r,36),0,0,0)):he(ht(wt(i,Math.max(.012,e),t,r,.006),0,0,0))},floor_lamp:({width:i,height:t},e,n)=>{let s=n.standard(ae.brass,{roughness:.45,metalness:.4}),r=n.standard(e.color||ae.ivory,{roughness:.88,emissive:n.theme.id==="night"?"#ffe0b3":null,emissiveIntensity:.35}),o=Math.min(.24,i/2);return he(ht(Ie(o*.75,o*.85,.025,s,24),0,0,0),ht(Ie(.014,.016,t-.34,s,12),0,.02,0),ht(Ie(o*.72,o,.34,r,24),0,t-.34,0))},bookshelf:({width:i,depth:t,height:e},n,s)=>{let r=s.finish(n.color||ae.oak,"wood"),o=.032,a=.025,c=i-2*o,l=he(ht(wt(c,e,a,r,.004),0,0,-(t-a)/2),ht(wt(o,e,t,r,.006),-(i-o)/2,0,0),ht(wt(o,e,t,r,.006),(i-o)/2,0,0)),d=Math.max(3,Math.round(e/.38));for(let f=0;f<=d;f++)l.add(ht(wt(c,.03,t-a,r,.005),0,(e-.03)*(f/d),a/2));return l},double_bed:(i,t,e)=>wf(i,t,e,!1),single_bed:(i,t,e)=>wf(i,t,e,!0),nightstand:({width:i,depth:t,height:e},n,s)=>{let r=s.finish(n.color||ae.oak,"wood"),o=s.standard(ae.cocoa,{roughness:.8});if(n.subtype==="round"){let a=Math.min(i,t)/2;return he(ht(Ie(a*.78,a*.78,e-.04,o,24),0,0,0),ht(Ie(a,a,.04,r,24),0,e-.04,0))}return he(...es(i,t,.08,o,.05,.014),ht(wt(i,e-.08,t,r,.015),0,.08,0),ht(wt(i-.04,.007,.008,o,0),0,e*.55,t/2+.002))},wardrobe:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#eee9e0",{roughness:.84}),o=s.standard("#c9c2b6",{roughness:.85}),a=Math.max(2,Math.round(i/.55));return he(ht(wt(i,e,t,r,.015),0,0,0),...js(i,e-.06,.03,t/2+.002,a,o))},desk:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ae.oak,{roughness:.75}),o=s.standard(ae.ink,{roughness:.65});return he(ht(wt(i,.045,t,r,.014),0,e-.045,0),ht(wt(.36,e-.045,t-.08,r,.012),-i/2+.22,0,0),ht(wt(.04,e-.045,t-.1,o,.008),i/2-.08,0,0))},chair:(i,t,e)=>Bh(i,t,e),dining_chair:(i,t,e)=>Bh(i,t,e),dresser:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#ede8df",{roughness:.82}),o=s.standard("#c6bfb3",{roughness:.85}),a=he(...es(i,t,.09,s.standard(ae.oak,{roughness:.78}),.06,.016),ht(wt(i,e-.09,t,r,.015),0,.09,0));for(let c=1;c<3;c++)a.add(ht(wt(i-.06,.008,.008,o,0),0,.09+(e-.09)/3*c,t/2+.002));return a},dining_table:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ae.oak,{roughness:.72}),o=s.standard(ae.walnut,{roughness:.76});if(n.subtype==="round"){let a=Math.min(i,t)/2;return he(ht(Ie(a*.2,a*.32,e-.045,o,24),0,0,0),ht(Ie(a,a,.045,r,32),0,e-.045,0))}return he(ht(wt(i,.045,t,r,.018),0,e-.045,0),...es(i,t,e-.045,o,.09,.024))},dining_set:({width:i,depth:t,height:e},n,s)=>{let r=Math.min(1,t*.56),o=kh.dining_table({width:i,depth:r,height:Math.min(.76,e)},n,s),a=he(o),c=n.subtype==="6_seat"||i>=1.75?6:4,l=Math.ceil(c/2);for(let d=0;d<c;d++){let f=d<l?1:-1,h=d<l?d:d-l,u=d<l?l:c-l,g=Bh({width:.44,depth:.44,height:.8},{color:ae.oak},s);g.position.set(-i/2+i/u*(h+.5),0,f*(r/2+.16)),g.rotation.y=f>0?Math.PI:0,a.add(g)}return a},kitchen_cabinet:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#eae5dc",{roughness:.78}),o=s.standard("#f4f0e8",{roughness:.48}),a=s.standard(ae.cocoa,{roughness:.85}),c=s.standard("#c8c1b6",{roughness:.85}),l=Math.max(2,Math.round(i/.6)),d=he(ht(wt(i-.06,.1,t-.08,a,.005),0,0,-.02),ht(wt(i,e-.14,t,r,.01),0,.1,0),ht(wt(i+.02,.04,t+.03,o,.008),0,e-.04,.005),...js(i,e-.18,.12,t/2+.002,l,c));return n.subtype==="with_upper"&&d.add(ht(wt(i,.72,.34,r,.01),0,1.48,-t/2+.17),...js(i,.68,1.5,-t/2+.342,l,c)),d},fridge:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#dcdbd7",{roughness:.42,metalness:.25}),o=s.standard("#9a9ca0",{roughness:.5}),a=he(ht(wt(i,e,t,r,.024),0,0,0));return n.subtype==="double_door"||i>=.82?a.add(ht(wt(.008,e-.06,.008,o,0),0,.03,t/2+.002)):a.add(ht(wt(i-.04,.008,.008,o,0),0,e*.62,t/2+.002)),a},dishwasher:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#e3e0da",{roughness:.48,metalness:.15}),o=s.standard("#a8a6a0",{roughness:.5});return he(ht(wt(i,e,t,r,.012),0,0,0),ht(wt(i-.06,.08,.012,o,.004),0,e-.12,t/2+.002))},stove:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#eae5dc",{roughness:.78}),o=s.standard(ae.ink,{roughness:.3}),a=s.standard("#5e6168",{roughness:.4});return he(ht(wt(i,e-.03,t,r,.01),0,0,0),ht(wt(i-.04,.028,t-.06,o,.006),0,e-.028,0),ht(Ie(.11,.11,.008,a,20),-i*.22,e,-.05),ht(Ie(.11,.11,.008,a,20),i*.22,e,.05))},sink:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#eae5dc",{roughness:.78}),o=s.standard(ae.steel,{roughness:.35,metalness:.45}),a=s.standard("#8b8e94",{roughness:.3,metalness:.6});return he(ht(wt(i,e-.03,t,r,.01),0,0,0),ht(wt(i+.02,.03,t+.02,s.standard("#f4f0e8",{roughness:.5}),.006),0,e-.03,0),ht(wt(i*.72,.02,t*.62,o,.006),0,e-.01,.03),ht(Ie(.015,.018,.24,a,12),0,e,-t*.32),ht(wt(.028,.028,.16,a,.008),0,e+.22,-t*.24))},toilet:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ae.ceramic,{roughness:.35}),o=ht(Ie(i*.46,i*.34,e*.52,r,24),0,0,t*.14);o.scale.z=1.2;let a=ht(Ie(i*.48,i*.48,.03,r,24),0,e*.52,t*.14);return a.scale.z=1.2,he(ht(wt(i*.94,e,t*.28,r,.03),0,0,-t*.34),o,a)},vanity:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ae.oak,{roughness:.76}),o=s.standard(ae.ceramic,{roughness:.38}),a=s.standard(ae.brass,{roughness:.35,metalness:.5}),c=ht(Ie(Math.min(.38,i*.36),Math.min(.38,i*.36),.02,s.standard("#c6d5d6",{roughness:.15,metalness:.5}),28),0,e+.65,-t/2+.02);return c.rotation.x=Math.PI/2,he(ht(wt(i,e*.55,t,r,.014),0,e*.4,0),ht(wt(i+.03,.04,t+.03,o,.01),0,e-.04,0),ht(Ie(.18,.14,.08,o,24),0,e,.02),ht(Ie(.014,.014,.2,a,12),0,e,-t*.32),c)},shower:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#e5e1d8",{roughness:.65}),o=s.glass(),a=s.frame(),c=s.standard(ae.brass,{roughness:.35,metalness:.55}),l=e-.01,d=l-.055,f=.01+.016/2,h=.01+.024/2;return he(ht(wt(i,.055,t,r,.012),0,0,0),ht(wt(.016,d,t-f,o,0),-i/2+.01,.055,-f/2),ht(wt(i,d,.016,o,0),0,.055,t/2-.01),ht(wt(.024,.024,t-h,a,0),-i/2+.01,l,-h/2),ht(wt(i,.024,.024,a,0),0,l,t/2-.01),ht(Ie(.014,.014,e*.62,c,12),0,e*.35,-t/2+.08),ht(Ie(.12,.12,.025,c,20),0,e*.96,-t/2+.28))},bathtub:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||ae.ceramic,{roughness:.32}),o=s.standard("#dce8ea",{roughness:.18});return he(ht(wt(i,e,t,r,.1),0,0,0),ht(wt(i-.18,.02,t-.18,o,.04),0,e-.015,0))},washing_machine:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f1efea",{roughness:.55}),o=s.standard("#4a4e56",{roughness:.3,metalness:.25}),a=ht(Ie(Math.min(i,e)*.28,Math.min(i,e)*.28,.04,o,24),0,e*.48,t/2+.005);return a.rotation.x=Math.PI/2,he(ht(wt(i,e,t,r,.02),0,0,0),a)},dryer:(i,t,e)=>kh.washing_machine(i,{...t,color:t.color||"#eae7e0"},e),air_conditioner:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f5f3ef",{roughness:.55}),o=s.standard("#62656c",{roughness:.6});return n.subtype==="floor_standing"?he(ht(wt(Math.min(.45,i),Math.max(1.65,e),Math.min(.42,t),r,.06),0,0,0),ht(wt(Math.min(.32,i*.7),.36,.015,o,.01),0,1.15,Math.min(.42,t)/2+.003)):he(ht(wt(i,e,t,r,.04),0,0,0),ht(wt(i-.1,.03,.012,o,.004),0,.05,t/2+.002))},robot_vacuum:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f0eee9",{roughness:.5}),o=s.standard(ae.ink,{roughness:.4});return he(ht(wt(i*.9,e,t*.42,r,.03),0,0,-t*.26),ht(Ie(i*.42,i*.42,.09,r,24),0,0,t*.14),ht(Ie(.05,.05,.02,o,16),0,.09,t*.14))},curtain:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(ae.walnut,{roughness:.6}),o=s.standard(n.color||"#ebe3d5",{roughness:.95}),a=s.standard("#ddd3c2",{roughness:.95}),c=he(ht(wt(i+.24,.03,.035,r,.008),0,e-.03,0)),l=5;for(let d of[-1,1])for(let f=0;f<l;f++){let h=d*(i/2-f*.055);c.add(ht(Ie(.038,.046,e-.08,f%2?o:a,14),h,.04,f%2*.022))}return c},storage_cabinet:({width:i,depth:t,height:e},n,s)=>{let r=n.color||"#ede8df",o=Math.min(e,t)<=.1||n.subtype==="panel",a=o||n.material==="wood"?s.finish(r,"wood"):s.standard(r,{roughness:.72});if(o)return he(wt(i,e,t,a,.005));let c=Math.min(16,Math.max(1,Math.round(i/.51))),l=new te(r).multiplyScalar(.38).getHexString(),d=s.standard("#"+l,{roughness:.88});if(s.lowQuality||c===1)return he(wt(i,e,t,a,.008),...js(i,e-.035,.015,t/2,c,d));let f=he(ht(wt(i,e,t-.023,d,.005),0,0,-.0115));for(let h=0;h<c;h++)f.add(ht(wt(i/c-.006,e-.008,.023,a,.004),i*((h+.5)/c-.5),.004,t/2-.0115));return f},stairs:({width:i,depth:t,height:e},n,s)=>{let r=Math.max(4,Math.round(e/.18)),o=e/r,a=t/r,c=s.standard("#ded8ce",{roughness:.9}),l=s.standard(ae.oak,{roughness:.74}),d=new Re;for(let f=0;f<r;f++){let h=t/2-a*(f+.5);d.add(ht(wt(i,o*(f+1)-.025,a,c,.002),0,0,h),ht(wt(i+.02,.028,a+.02,l,.006),0,o*(f+1)-.028,h))}return d}};function By(i,t){let e=In(i.type)||i.type,n=Wn(e),s={width:i.dimensions?.width??n?.dimensions.width??.8,depth:i.dimensions?.depth??n?.dimensions.depth??.6,height:i.dimensions?.height??n?.dimensions.height??.75},r=kh[e],o=r?r(s,i,t):he(ht(wt(s.width,s.height,s.depth,t.standard(i.color||ae.oat,{roughness:.88}),.02),0,0,0)),a=!!n?.flat;o.traverse(l=>{l.isMesh&&(l.castShadow=!a&&!l.material.transparent,l.receiveShadow=!0,l.userData={kind:"furniture",id:i.id,furnitureId:i.id,roomId:i.roomId,type:e})});let c=new Re;if(c.add(o),!a&&(i.elevation??0)<.08){let l=Oy(s.width,s.depth,t);l&&c.add(l)}return c.position.set(i.position[0],i.elevation??0,i.position[1]),c.rotation.y=xi.degToRad(i.rotation??0),c.userData={kind:"furniture",id:i.id,furnitureId:i.id,roomId:i.roomId,type:e,dimensions:s},c}function Af(i,t){let e=new Re,n=new Map;for(let s of i||[]){if(!Array.isArray(s.position))continue;let r=By(s,t);e.add(r),n.set(s.id,r)}return{group:e,byId:n}}function ky(i=3e3){let t=Math.max(2e3,Math.min(6500,i));return t<=2700?"#ffc984":t<=3500?"#ffdfad":t<=4500?"#fff1d9":"#e6f0ff"}function Tf(i,t,e,{lowQuality:n=!1}={}){let s=(e.minX+e.maxX)/2,r=(e.minZ+e.maxZ)/2,o=Math.max(6,e.maxX-e.minX,e.maxZ-e.minZ),a=new Vr(t.skyColor,t.groundColor,t.skyIntensity);i.add(a);let c=new Hs(t.keyColor,t.keyIntensity);c.position.set(s+o*.65,o*1.15,r+o*.55),c.target.position.set(s,0,r),c.castShadow=!0;let l=n?1024:2048;c.shadow.mapSize.set(l,l),c.shadow.camera.left=-o*.85,c.shadow.camera.right=o*.85,c.shadow.camera.top=o*.85,c.shadow.camera.bottom=-o*.85,c.shadow.camera.near=.5,c.shadow.camera.far=o*4,c.shadow.bias=-6e-4,c.shadow.normalBias=.035,c.shadow.radius=n?2:4,i.add(c,c.target);let d=new Hs(t.fillColor,t.fillIntensity);return d.position.set(s-o*.7,o*.75,r-o*.5),i.add(d),{sky:a,key:c,fill:d,applyTheme(f){a.color.set(f.skyColor),a.groundColor.set(f.groundColor),a.intensity=f.skyIntensity,c.color.set(f.keyColor),c.intensity=f.keyIntensity,d.color.set(f.fillColor),d.intensity=f.fillIntensity},followAzimuth(f,h=0){let u=o*.85;c.position.set(s+Math.sin(f+.55)*u,h+Math.max(9,o*1.05),r+Math.cos(f+.55)*u),c.target.position.set(s,h,r),c.target.updateMatrixWorld()}}}function zy(i,t){let e=xi.degToRad(i.rotation||0),n=Math.cos(e),s=-Math.sin(e),r=.6;for(let o=0;o<(t?.length||0);o++){let[a,c]=t[o],[l,d]=t[(o+1)%t.length],f=a-i.position[0],h=c-i.position[1],u=l-a,g=d-c,x=n*g-s*u;if(Math.abs(x)<1e-8)continue;let p=(f*s-h*n)/x;p>=0&&p<=1&&(r=Math.min(r,Math.abs((f*g-h*u)/x)-.1))}return Math.max(.1,r*2)}var Tl=class{constructor(t,e,n){this.anchor=t,this.group=new Re;let s=t.elevation??Math.max(1.85,e-.12);this.group.position.set(t.position[0],s,t.position[1]),this.group.rotation.y=xi.degToRad(t.rotation??0),this.bulbMat=new ln({color:"#f5efe2",emissive:"#ffe0a6",emissiveIntensity:0,roughness:.4});let r=t.subtype||"ceiling";if(r==="pendant"){let o=Math.max(.15,e-s),a=new me(new On(.008,.008,o,8),new ln({color:"#6b655d",roughness:.7}));a.position.y=o/2;let c=new me(new ks(.18,20,14),this.bulbMat);c.scale.set(1.15,.78,1.15),this.group.add(a,c)}else if(r==="spots"||r==="spot"){let o=new me(new On(.065,.065,.055,16),new ln({color:"#393838",roughness:.52})),a=new me(new On(.046,.046,.058,16),this.bulbMat);this.group.add(o,a)}else if(r==="strip"){let o=t.length??zy(t,n?.polygon),a=new me(new Be(o,.025,.03),this.bulbMat);this.group.add(a)}else{let o=new me(new On(.17,.17,.035,24),this.bulbMat);this.group.add(o)}this.hit=new me(new ks(.32,10,8),new Fn({visible:!1})),this.hit.userData={kind:"light",id:t.id,roomId:t.roomId,name:t.name},this.group.add(this.hit),this.pointLight=new Gr("#ffe2b0",0,5.5,1.6),this.pointLight.position.y=-.15,this.group.add(this.pointLight)}applyState(t={}){let e=!!t.on,n=Number.isFinite(t.brightness)?t.brightness:.8,s=t.color||ky(t.temp||3e3);this.bulbMat.color.set(e?"#fff7ea":"#aaa59d"),this.bulbMat.emissive.set(s),this.bulbMat.emissiveIntensity=e?.55+n*1.15:0,this.pointLight.color.set(s),this.pointLight.intensity=e?.4+n*2.1:0}};var Qs=xi.degToRad,ns=xi.clamp;function Cf(i){let t=new Set,e=new Set;i.traverse(n=>{if(n.geometry&&t.add(n.geometry),n.material){let s=Array.isArray(n.material)?n.material:[n.material];for(let r of s)e.add(r)}});for(let n of t)n.dispose?.();for(let n of e)n.dispose?.()}function Vy(i,t,e={}){let{theme:n,lowQuality:s=!1,viewMode:r,preserveDrawingBuffer:o=!1,editable:a=!1,onPick:c=()=>{},onMoveFurniture:l=()=>{},onLightToggle:d=()=>{},onFloorChange:f=()=>{},onProject:h}=e,u=typeof h=="function",g=new bl({canvas:i,antialias:!s,alpha:u,powerPreference:s?"low-power":"high-performance",preserveDrawingBuffer:o}),x=s,p=!!a;g.setPixelRatio(x?1:Math.min(window.devicePixelRatio||1,2)),g.toneMapping=Xr,g.shadowMap.enabled=!0,g.shadowMap.type=Ji,g.shadowMap.autoUpdate=!1;let m=new vr,v=new We(26,1,.2,200),y=Sn(t),b=n||y.theme||"natural",M=r||y.camera?.mode||"isometric",w=y.floors[0]?.id,S=null,_=null,A=null,C=null,N=new Re,D=new An;m.add(N);let I=new Map,P=new Map,k=new Map,H=null,F={az:0,el:0,dist:24,zoom:1,target:new L,pan:new L,goal:{az:32,el:48,dist:24,target:new L}},st=Math.max(1,i.clientWidth||800),Y=Math.max(1,i.clientHeight||500),z=!0,G=!1,at=!document.hidden,rt=0,St=0,bt=3,Bt=!0,J=null,tt=!1;function pt(){return y.floors.find(K=>K.id===w)||y.floors[0]}function Q(){let K=M==="top";F.goal.az=K?0:y.camera.azimuth,F.goal.el=K?89:y.camera.elevation,F.zoom=K?1.08:y.camera.zoom,F.pan.set(0,0,0),F.az-=Math.round((F.az-F.goal.az)/360)*360,$t()}function dt(){Cf(N),A?.dispose(),C?.key.shadow.dispose()}function xt(){let K=u&&!p,Ct=ri[b]||ri.natural;m.background=K?null:new te(Ct.background),v.fov=K?14:26,v.updateProjectionMatrix();let Nt=Ct;K&&Ct.id==="natural"?Nt={...Ct,skyColor:"#f1f6ff",skyIntensity:1.22,keyColor:"#fff4df",keyIntensity:2.04,fillIntensity:.59,exposure:1.07}:K&&Ct.id==="night"&&(Nt={...Ct,skyColor:"#b0c5df",skyIntensity:.52,keyColor:"#becfe2",keyIntensity:.62,fillIntensity:.19,exposure:.97}),g.toneMappingExposure=Nt.exposure,C.applyTheme(Nt),Bt=!0}function Zt(K,Ct){K.applyState(Ct),u&&!p&&(K.pointLight.intensity*=3)}function Z({keepCamera:K=!1}={}){_t(),K||(w=y.floors[0]?.id,S=_=null,k.clear()),dt(),N.clear(),C&&(m.remove(C.sky,C.key,C.key.target,C.fill),C=null);let Ct=ri[b]||ri.natural;A=new El(b,y.materials,x),C=Tf(m,Ct,y.bounds,{lowQuality:x}),xt(),I=new Map,P=new Map;for(let Nt=0;Nt<y.floors.length;Nt++){let Ut=y.floors[Nt],oe=new Re;oe.position.y=Ut.elevation;let xe=Mf(Ut,A,{isGroundFloor:Nt===0,interiorCutHeight:Ut.interiorWallHeight??null}),Je=Af(Ut.furniture,A);oe.add(xe.group,Je.group);let $e=[];for(let hn of Ut.deviceAnchors||[]){if(hn.kind!=="light")continue;let Ve=new Tl(hn,Ut.height,Ut.rooms.find(oi=>oi.id===hn.roomId)),qe=k.get(hn.id);qe&&Zt(Ve,qe),oe.add(Ve.group),P.set(hn.id,Ve),$e.push(Ve)}N.add(oe),I.set(Ut.id,{floor:Ut,group:oe,arch:xe,furn:Je,floorLights:$e})}I.has(w)||(w=y.floors[0]?.id),new gn().setFromObject(N).getBoundingSphere(D),H=new Re,H.visible=!1,N.add(H),lt(),ot(),K?$t():Q(),U(1,!0),Bt=!0,jt(3)}function ot(){let K=pt();if(K){for(let[Ct,Nt]of I){Nt.group.visible=Nt.floor.elevation<=K.elevation+.001;for(let Ut of Nt.floorLights)Ut.group.visible=Ct===K.id;Nt.arch.setCutawayEnabled(M!=="top")}Bt=!0}}function lt(){if(!H||(Cf(H),H.clear(),H.visible=!1,!_))return;let K=I.get(w);if(!K)return;let Ct=ri[b]||ri.natural,Nt=new Us({color:Ct.selectionColor});if(_.kind==="furniture"){let Ut=K.furn.byId.get(_.id);if(!Ut)return;let oe=Ut.userData.dimensions||{width:.8,depth:.8,height:.7},xe=.08,Je=new Cr(new Be(oe.width+xe,.04,oe.depth+xe)),$e=new Er(Je,Nt);$e.position.set(Ut.position.x,K.floor.elevation+.03,Ut.position.z),$e.rotation.y=Ut.rotation.y,H.add($e),H.visible=!0}else if(_.kind==="room"){let Ut=K.floor.rooms.find(Je=>Je.id===_.id);if(!Ut||Ut.polygon.length<3)return;let oe=Ut.polygon.map(([Je,$e])=>new L(Je,K.floor.elevation+.03,$e));oe.push(oe[0].clone());let xe=new Ee().setFromPoints(oe);H.add(new Fs(xe,Nt)),H.visible=!0}}let ft=new L,vt=new L,qt=new L,Dt=new L;function Jt(K,Ct){let Nt=Qs(K),Ut=Qs(Ct);ft.set(-Math.sin(Nt)*Math.cos(Ut),-Math.sin(Ut),-Math.cos(Nt)*Math.cos(Ut)),vt.set(Math.cos(Nt),0,-Math.sin(Nt)),qt.crossVectors(vt,ft)}function $t(){let K=pt();if(!K)return;let Ct=K.elevation,Nt=K.height,Ut=K.bounds,oe=u&&!p?.91:.76;if(S){let qe=K.rooms.find(oi=>oi.id===S);qe&&(Ut=qe.bounds,oe=.78)}let xe=new gn(new L(Ut.minX-.35,Ct-.15,Ut.minZ-.35),new L(Ut.maxX+.35,Ct+Nt*.9,Ut.maxZ+.35)),Je=xe.getCenter(new L);Jt(F.goal.az,F.goal.el);let $e=Math.tan(Qs(v.fov/2))*oe,hn=$e*v.aspect,Ve=2;for(let qe=0;qe<8;qe++){Dt.set(qe&1?xe.max.x:xe.min.x,qe&2?xe.max.y:xe.min.y,qe&4?xe.max.z:xe.min.z).sub(Je);let oi=Dt.dot(ft);Ve=Math.max(Ve,Math.abs(Dt.dot(vt))/hn-oi,Math.abs(Dt.dot(qt))/$e-oi)}F.goal.dist=Ve*F.zoom,F.goal.target.copy(Je).add(F.pan)}function U(K,Ct=!1){let Nt=Ct?1:1-Math.exp(-K*8),Ut=F.goal,oe=Math.abs(Ut.az-F.az)+Math.abs(Ut.el-F.el)+Math.abs(Ut.dist-F.dist)*2+F.target.distanceTo(Ut.target)*4;F.az+=(Ut.az-F.az)*Nt,F.el+=(Ut.el-F.el)*Nt,F.dist+=(Ut.dist-F.dist)*Nt,F.target.lerp(Ut.target,Nt),Jt(F.az,F.el);let xe=F.dist+Dt.copy(D.center).sub(F.target).dot(ft),Je=ns((xe-D.radius)*.5,.2,8),$e=Math.max(200,Math.ceil(F.dist/100)*200,xe+D.radius+1);(v.near!==Je||v.far!==$e)&&(v.near=Je,v.far=$e,v.updateProjectionMatrix()),v.position.copy(F.target).addScaledVector(ft,-F.dist),v.up.set(0,1,0),v.lookAt(F.target);let hn=Qs(F.az);if(M!=="top")for(let{arch:qe}of I.values())qe.setViewDirection(Math.sin(hn),Math.cos(hn),Ct,p?90:F.el);let Ve=pt();return C?.followAzimuth(hn,Ve?.elevation||0),(Ct||oe<=.002)&&(J===null||Math.abs(J-F.az)>.01)&&(Bt=!0),oe>.002}function jt(K=2){tt||(bt=Math.max(bt,K),at&&!rt&&(St=performance.now(),rt=requestAnimationFrame(R)))}function re(){if(!(tt||G)&&(Bt&&(g.shadowMap.needsUpdate=!0,J=F.az,Bt=!1),g.render(m,v),u)){let K=[];for(let Ct of I.get(w)?.floorLights||[])Dt.setFromMatrixPosition(Ct.group.matrixWorld).project(v),Math.abs(Dt.x)<=1&&Math.abs(Dt.y)<=1&&Math.abs(Dt.z)<=1&&K.push({id:Ct.anchor.id,x:(1+Dt.x)/2,y:(1-Dt.y)/2});h(K,F.az)}}function R(K){if(rt=0,tt||!at)return;let Ct=Math.min(.05,Math.max(.001,(K-St)/1e3));St=K;let Nt=U(Ct,!1);for(let{arch:Ut}of I.values()){let oe=Ut.update(Ct);oe&&(Nt=!0),oe==="stopped"&&(Bt=!0)}(Nt||bt>0||Bt)&&(re(),bt=Math.max(0,bt-1)),at&&(Nt||bt>0)&&(rt=requestAnimationFrame(R))}function E(){if(tt||G)return;let K=i.getBoundingClientRect(),Ct=Math.round(K.width),Nt=Math.round(K.height);(!Ct||!Nt||Ct!==st||Nt!==Y)&&_t(),!(!Ct||!Nt)&&(Bt=!0,st=Ct,Y=Nt,g.setPixelRatio(x?1:Math.min(window.devicePixelRatio||1,2)),g.setSize(Ct,Nt,!1),v.aspect=Ct/Nt,v.updateProjectionMatrix(),$t(),U(1,!0),re())}let V=new Wr,$=new yt,et=new mn(new L(0,1,0),0),gt=new L,ut=null,q=null,nt=new Map,Mt=null;function Gt(){ut=null,q&&(q.node.position.copy(q.original),q=null,lt(),Bt=!0,jt(2)),i.style.cursor="grab"}function _t(){for(let K of nt.keys())i.hasPointerCapture?.(K)&&i.releasePointerCapture(K);nt.clear(),Mt=null,Gt()}function Et(K){nt.has(K.pointerId)&&_t()}function Ht(K){let Ct=i.getBoundingClientRect();$.set((K.clientX-Ct.left)/Ct.width*2-1,-((K.clientY-Ct.top)/Ct.height)*2+1),V.setFromCamera($,v)}function Yt(K){Ht(K);let Ct=I.get(w);if(!Ct)return null;let Nt=[...p?[]:Ct.floorLights.map(oe=>oe.hit),...Ct.furn.group.children,...Ct.arch.roomMeshes],Ut=V.intersectObjects(Nt,!0);for(let oe of Ut)if(!oe.object.userData?.isContactShadow&&oe.object.userData?.kind)return oe.object.userData;return null}let ee=K=>{if(tt||G)return;if(nt.size>=2){_t();return}if(i.setPointerCapture?.(K.pointerId),nt.set(K.pointerId,{x:K.clientX,y:K.clientY}),nt.size===2){let[Nt,Ut]=[...nt.values()];Mt={dist:Math.hypot(Ut.x-Nt.x,Ut.y-Nt.y)||1,zoom:F.zoom},Gt();return}if(p&&_?.kind==="furniture"&&K.button===0&&!K.shiftKey){let Nt=Yt(K);if(Nt?.kind==="furniture"&&Nt.id===_.id){let Ut=pt();if(et.constant=-(Ut?.elevation||0),Ht(K),V.ray.intersectPlane(et,gt)){let xe=I.get(w)?.furn.byId.get(_.id);if(xe){q={id:_.id,node:xe,original:xe.position.clone(),x:K.clientX,y:K.clientY,offsetX:xe.position.x-gt.x,offsetZ:xe.position.z-gt.z,moved:!1},i.style.cursor="move";return}}}}let Ct=K.button===1||K.button===2||K.shiftKey;ut={x:K.clientX,y:K.clientY,az:F.goal.az,el:F.goal.el,panX:F.pan.x,panZ:F.pan.z,isPan:Ct,moved:!1}},B=K=>{if(!nt.has(K.pointerId))return;if(nt.set(K.pointerId,{x:K.clientX,y:K.clientY}),Mt&&nt.size>=2){let[Ut,oe]=[...nt.values()],xe=Math.hypot(oe.x-Ut.x,oe.y-Ut.y)||1;F.zoom=ns(Mt.zoom*(Mt.dist/xe),.35,2.2),$t(),jt();return}if(q){if(!q.moved&&Math.hypot(K.clientX-q.x,K.clientY-q.y)<=4)return;if(Ht(K),V.ray.intersectPlane(et,gt)){let Ut=Math.round((gt.x+q.offsetX)*20)/20,oe=Math.round((gt.z+q.offsetZ)*20)/20;q.node.position.x=Ut,q.node.position.z=oe,q.moved=!0,lt(),Bt=!0,jt()}return}if(!ut)return;let Ct=K.clientX-ut.x,Nt=K.clientY-ut.y;if(!ut.moved&&Math.hypot(Ct,Nt)>4&&(ut.moved=!0,i.style.cursor="grabbing"),!!ut.moved){if(ut.isPan||M==="top"){let Ut=F.dist*Math.tan(Qs(v.fov/2))*2/Math.max(1,Y),oe=Qs(F.az);F.pan.x=ut.panX-(Math.cos(oe)*Ct+Math.sin(oe)*Nt)*Ut,F.pan.z=ut.panZ-(-Math.sin(oe)*Ct+Math.cos(oe)*Nt)*Ut}else F.goal.az=ut.az-Ct*.38,F.goal.el=ns(ut.el+Nt*.3,10,88.5);$t(),jt()}},At=K=>{if(!nt.delete(K.pointerId))return;if(nt.size<2&&(Mt=null),q){let Ut=q;q=null,i.style.cursor="grab",Ut.moved&&!Ut.node.position.equals(Ut.original)&&l({id:Ut.id,position:[Math.round(Ut.node.position.x*100)/100,Math.round(Ut.node.position.z*100)/100]});return}if(!ut)return;let Ct=ut.moved||ut.isPan||Math.hypot(K.clientX-ut.x,K.clientY-ut.y)>4;if(ut=null,i.style.cursor="grab",Ct)return;let Nt=Yt(K);if(Nt?.kind==="light"){d(Nt.id);return}p&&(Nt?.kind==="furniture"||Nt?.kind==="room")?_={kind:Nt.kind,id:Nt.id}:_=null,lt(),c(Nt),jt()},it=K=>{K.preventDefault(),F.zoom=ns(F.zoom*Math.exp(K.deltaY*.0012),.35,2.2),$t(),jt()},Tt=K=>K.preventDefault(),Rt=()=>{at=!tt&&z&&!document.hidden&&!G,at?jt(2):_t()},ct=()=>{let K=at;Rt(),!K&&at&&E()},Wt=K=>{K.preventDefault(),G=!0,Rt(),dt()},kt=()=>{G=!1,Rt(),Z({keepCamera:!0}),E(),jt(3)};i.style.cursor="grab",i.addEventListener("pointerdown",ee),i.addEventListener("pointermove",B),i.addEventListener("pointerup",At),i.addEventListener("pointercancel",_t),i.addEventListener("lostpointercapture",Et),i.addEventListener("webglcontextlost",Wt),i.addEventListener("webglcontextrestored",kt),i.addEventListener("wheel",it,{passive:!1}),i.addEventListener("contextmenu",Tt),typeof document<"u"&&document.addEventListener("visibilitychange",ct);let ge=null,fe=null;return typeof ResizeObserver<"u"&&(ge=new ResizeObserver(()=>E()),ge.observe(i)),typeof IntersectionObserver<"u"&&(fe=new IntersectionObserver(([K])=>{z=K.isIntersecting,ct()}),fe.observe(i)),Z({keepCamera:!1}),E(),{get plan(){return y},get theme(){return b},get viewMode(){return M},get floorId(){return w},get selected(){return _},setPlan(K,{keepCamera:Ct=K.id===y.id}={}){y=Sn(K),Z({keepCamera:Ct}),E()},setTheme(K){!ri[K]||K===b||(b=K,Z({keepCamera:!0}))},setLowQuality(K){x=!!K,g.setPixelRatio(x?1:Math.min(window.devicePixelRatio||1,2)),Z({keepCamera:!0})},setViewMode(K,{instant:Ct=!1}={}){_t(),M=K==="top"?"top":"isometric",Q(),ot(),Ct?(U(1,!0),re()):jt(4)},setFloor(K){!I.has(K)||K===w||(_t(),F.pan.set(0,0,0),w=K,S=null,_=null,ot(),lt(),$t(),f(K),jt(4))},focusRoom(K){_t(),S=K||null,F.pan.set(0,0,0),$t(),jt(4)},setSelected(K){q&&(K?.kind!=="furniture"||K.id!==q.id)&&_t(),_=K,lt(),jt(2)},setEditable(K){let Ct=p!==!!K;if(Ct&&_t(),p=!!K,Ct&&u){xt();for(let[Nt,Ut]of P)k.has(Nt)&&Zt(Ut,k.get(Nt));$t(),U(1,!0)}jt(2),!p&&_?.kind==="furniture"&&(_=null,lt(),jt(2))},setLightState(K,Ct){k.set(K,Ct);let Nt=P.get(K);Nt&&(Zt(Nt,Ct),jt(2))},resetView(){_t(),S=null,Q(),jt(4)},zoomBy(K){tt||!Number.isFinite(K)||K<=0||(_t(),F.zoom=ns(F.zoom/K,.35,2.2),$t(),jt())},setCamera({azimuth:K,elevation:Ct,zoom:Nt}={},Ut=!0){Number.isFinite(K)&&(F.goal.az=K),Number.isFinite(Ct)&&(F.goal.el=ns(Ct,8,89.2)),Number.isFinite(Nt)&&(F.zoom=ns(Nt,.35,2.2)),$t(),Ut?(U(1,!0),re()):jt(4)},renderSnapshot(K="image/png"){return U(1,!0),Bt=!0,re(),i.toDataURL(K)},resize:E,dispose(){tt||(tt=!0,_t(),at=!1,rt&&cancelAnimationFrame(rt),ge?.disconnect(),fe?.disconnect(),i.removeEventListener("pointerdown",ee),i.removeEventListener("pointermove",B),i.removeEventListener("pointerup",At),i.removeEventListener("pointercancel",_t),i.removeEventListener("lostpointercapture",Et),i.removeEventListener("webglcontextlost",Wt),i.removeEventListener("webglcontextrestored",kt),i.removeEventListener("wheel",it),i.removeEventListener("contextmenu",Tt),typeof document<"u"&&document.removeEventListener("visibilitychange",ct),dt(),g.dispose())}}}var Rf=`#hc-switchboard{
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
`;var If=`#hc-switchboard .hc-control{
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
`;var so=i=>`<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${i}"/></svg>`,Pf=so("m9 5 7 7-7 7"),Wy=Array.from({length:81},(i,t)=>`<path transform="rotate(${-140+3.5*t} 125 125)" d="M125 6v${t%8?8:15}" stroke-width="${t%8?1.2:2}" stroke-linecap="round"/>`).join("");function Lf(i,t){let e=t.getBoundingClientRect(),n=i.clientX-e.left-e.width/2,s=i.clientY-e.top-e.height/2;return{angle:Math.atan2(n,-s)*180/Math.PI,radius:Math.hypot(n,s)/e.width}}var is=i=>i?.on?Math.max(1,Math.min(100,Math.round(i.percent)||1)):0,tr=i=>!!i?.available&&!i.busy;function Nf(i,{chinese:t,onSelect:e,onSend:n}){let s=(Q,dt)=>t?Q:dt,r=s("\u5168\u90E8\u706F\u5149","All lights"),o=s("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"),a=s("\u5DF2\u5173","Off"),c=s("\u4E0D\u53EF\u7528","Unavailable"),l=Q=>i.querySelector(Q);i.setAttribute("aria-label",s("\u706F\u5149\u8C03\u8282","Light controls")),i.innerHTML=`<style>${If}</style>
    <p class="hc-empty" role="status" hidden>${o}</p>
    <section class="hc-device">
      <div class="hc-choice">
        <button type="button" data-icon="prev" aria-label="${s("\u4E0A\u4E00\u76CF\u706F","Previous light")}">${so("m15 5-7 7 7 7")}</button>
        <button type="button" class="hc-name" aria-haspopup="dialog"><span></span></button>
        <button type="button" data-icon="next" aria-label="${s("\u4E0B\u4E00\u76CF\u706F","Next light")}">${Pf}</button>
      </div>
      <div class="hc-dimmer">
        <svg class="hc-scale" aria-hidden="true" viewBox="0 0 250 250">${Wy}</svg>
        <div class="hc-dial" aria-hidden="true">
          <div class="hc-grip"></div>
          <div class="hc-face">
            <div class="hc-needle"><i></i></div>
            <div class="hc-measure"><span></span><small>%</small></div>
          </div>
        </div>
        <input class="hc-range" type="range" min="1" max="100" step="1" aria-label="${s("\u4EAE\u5EA6","Brightness")}">
        <button type="button" class="hc-mainpower">${so("M12 2v9m-5-6a9 9 0 1 0 10 0")}</button>
      </div>
    </section>
    <div class="hc-channels">
      <div class="hc-list-title">
        <button type="button" class="hc-open" aria-haspopup="dialog">${r}${Pf}</button>
      </div>
      <div class="hc-list"></div>
    </div>
    <div class="hc-overlay" hidden>
      <section role="dialog" aria-label="${r}" aria-modal="true" class="hc-tray">
        <header><h2>${r}</h2><button type="button" data-icon="close" aria-label="${s("\u6536\u8D77","Close")}">${so("M6 6l12 12M6 18 18 6")}</button></header>
        <div class="hc-tray-list"></div>
      </section>
    </div>`;let d=l(".hc-device"),f=l(".hc-channels"),h=l(".hc-empty"),u=l(".hc-range"),g=l(".hc-dimmer"),x=l(".hc-scale").children,p=l(".hc-name"),m=l(".hc-mainpower"),v=l(".hc-measure"),y=l(".hc-open"),b=l("[data-icon=close]"),M=l(".hc-overlay"),w=l("[data-icon=prev]"),S=l("[data-icon=next]"),_=l(".hc-list"),A=l(".hc-tray-list"),C=new Map,N=new Set,D=[],I,P,k,H=!1;function F(Q=!0){M.hidden||(M.hidden=!0,p.setAttribute("aria-expanded","false"),y.setAttribute("aria-expanded","false"),Q&&k?.focus({preventScroll:!0}),k=null)}function st(Q){I&&(bt(),k=Q.currentTarget,M.hidden=!1,p.setAttribute("aria-expanded","true"),y.setAttribute("aria-expanded","true"),b.focus({preventScroll:!0}),A.scrollTop=0)}M.onclick=Q=>{Q.target===M&&F()},M.onkeydown=Q=>{if(Q.key==="Escape")Q.stopPropagation(),F();else if(Q.key==="Tab"){let dt=M.querySelectorAll("button:enabled"),xt=dt[dt.length-1];(Q.shiftKey&&Q.target===b||!Q.shiftKey&&Q.target===xt)&&(Q.preventDefault(),(Q.shiftKey?xt:b).focus())}},y.onclick=p.onclick=st,b.onclick=()=>F();function Y(Q){bt(),F(),e(Q)}function z(Q){D.length>1&&Y(D[(D.indexOf(I)+Q+D.length)%D.length].id)}async function G(Q,dt){if(H||N.has(Q)||!tr(D.find(Zt=>Zt.id===Q)))return;P?.id===Q&&bt();let xt=N;xt.add(Q);try{await n(Q,dt)}finally{xt.delete(Q)}}w.onclick=()=>z(-1),S.onclick=()=>z(1),m.onclick=()=>{I&&G(I.id,null)};function at(Q,dt){let xt=document.createElement("div");xt.className="hc-row",xt.dataset.id=Q,xt.innerHTML=`<button type="button" class="hc-channel">
      ${so("M8 16c0-3-3-3-3-7a7 7 0 0 1 14 0c0 4-3 4-3 7zm1 3h6m-5 3h4")}
      <span class="hc-label"></span><span class="hc-reading"></span>
    </button><button type="button" class="hc-toggle" role="switch"><i></i></button>`;let[Zt,Z]=xt.children;return Zt.onclick=()=>Y(Q),Z.onclick=()=>G(Q,null),dt.append(xt),{row:xt,choose:Zt,toggle:Z,label:xt.querySelector(".hc-label"),reading:xt.querySelector(".hc-reading")}}function rt(Q){return Q.available?Q.on?Q.dimmable?is(Q)+"%":s("\u5DF2\u5F00","On"):a:c}function St(Q){let dt=I.available&&I.dimmable,xt=dt?String(Q):rt(I);v.firstElementChild.textContent=xt,v.lastElementChild.hidden=!dt,v.classList.toggle("hc-text",!dt),u.value=String(Q||1),u.setAttribute("aria-valuetext",dt&&Q?Q+"%":rt(I)),g.style.setProperty("--sweep",-140+2.8*Q+"deg"),g.dataset.numeric=dt;for(let Zt=0;Zt<x.length;++Zt)x[Zt].setAttribute("stroke",I.available&&Q&&Zt<=.8*Q?"var(--signal)":Zt%8?"var(--stroke)":"var(--secondary-ink)")}function bt(){let Q=P;P=null,Q?.pointer!=null&&u.hasPointerCapture(Q.pointer)&&u.releasePointerCapture(Q.pointer),Q&&I&&St(is(I))}function Bt(){let Q=P;P=null,!(!Q||Q.id!==I?.id||!tr(I)||!I.dimmable)&&(Q.value>0&&Q.value!==Q.start&&G(I.id,Q.value),!H&&I&&St(is(I)))}function J(Q){if(Q.pointerId!==P?.pointer)return;let dt;if(P.linear){let xt=Q.clientX-P.x-Q.clientY+P.y;if(!P.moved&&Math.abs(xt)<3)return;P.moved=!0,dt=P.start+xt*.62}else{let{angle:xt,radius:Zt}=Lf(Q,u);if(Zt<.13)return;xt-P.angle>180&&(xt-=360),xt-P.angle<-180&&(xt+=360),P.angle=Math.max(-145,Math.min(145,xt)),dt=(P.angle+140)/2.8}P.value=Math.max(1,Math.min(100,Math.round(dt))),St(P.value)}u.onpointerdown=Q=>{if(Q.button!==0||P||u.disabled||!I)return;Q.preventDefault(),u.setPointerCapture(Q.pointerId);let{angle:dt,radius:xt}=Lf(Q,u);P={id:I.id,pointer:Q.pointerId,linear:xt<.32,angle:dt,x:Q.clientX,y:Q.clientY,value:is(I),start:is(I)},P.linear||J(Q)},u.onpointermove=J,u.onpointerup=Q=>{P?.pointer===Q.pointerId&&Bt()},u.onpointercancel=u.onlostpointercapture=Q=>{P?.pointer===Q.pointerId&&bt()},u.oninput=()=>{P?.pointer!=null||u.disabled||!I||(P={id:I.id,start:is(I),value:u.valueAsNumber},St(P.value))},u.onchange=()=>{P?.pointer==null&&Bt()},u.onblur=()=>{P?.pointer==null&&bt()};function tt(Q,dt){if(H)return;let xt=I?.id;D=Q,I=D.find(Z=>Z.id===dt)||D[0],(!tr(I)||!I.dimmable||P?.id!==I.id)&&bt(),h.hidden=!!I,d.hidden=f.hidden=!I,I||F(!1);let Zt=new Set(D.map(Z=>Z.id));for(let[Z,ot]of C)if(!Zt.has(Z)){for(let{row:lt}of ot)lt.remove();C.delete(Z)}if(I){if(D.forEach((Z,ot)=>{let{id:lt,name:ft}=Z;C.has(lt)||C.set(lt,[at(lt,_),at(lt,A)]);for(let{row:vt,choose:qt,toggle:Dt,label:Jt,reading:$t}of C.get(lt)){let U=vt.parentNode;U.children[ot]!==vt&&U.insertBefore(vt,U.children[ot]),vt.dataset.current=Z===I,Jt.textContent=ft,qt.title=ft,qt.setAttribute("aria-pressed",String(Z===I)),$t.textContent=rt(Z),Dt.setAttribute("aria-label",ft),Dt.setAttribute("aria-checked",String(!!Z.on)),Dt.disabled=!tr(Z)}}),I.id!==xt&&_.clientHeight){let Z=_.getBoundingClientRect(),ot=C.get(I.id)[0].row.getBoundingClientRect();ot.top<Z.top?_.scrollTop+=ot.top-Z.top:ot.bottom>Z.bottom&&(_.scrollTop+=ot.bottom-Z.bottom)}p.firstElementChild.textContent=p.title=I.name,p.setAttribute("aria-label",I.name+s("\uFF0C\u67E5\u770B\u5168\u90E8\u706F\u5149",", show all lights")),w.disabled=S.disabled=D.length<2,m.disabled=!tr(I),m.setAttribute("aria-pressed",String(!!I.on)),m.setAttribute("aria-label",s("\u5F00\u5173 ","Power ")+I.name),u.disabled=!tr(I)||!I.dimmable,u.setAttribute("aria-label",I.name+s("\u4EAE\u5EA6"," brightness")),P||St(is(I))}}function pt(){bt(),N=new Set}return tt([],null),{update:tt,cancel:bt,resetBindings:pt,showList:Q=>st({currentTarget:Q}),destroy(){H=!0,bt(),F(!1),i.replaceChildren(),C.clear(),D=[],I=null}}}var Xy={cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',map:'<path d="M10 3H3v18h12m3 0h3V3h-7M3 11h4m3 0h4m0 4V3m0 18v-3"/>',moon:'<path d="M20.8 14.7A9 9 0 0 1 9.35 3.2 9 9 0 1 0 20.8 14.7Z"/>',day:'<circle cx="12" cy="12" r="4.4"/><path d="M12 1.7V4m0 16v2.3M1.7 12H4m16 0h2.3M4.7 4.7l1.6 1.6m11.4 11.4 1.6 1.6M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',relax:'<path d="M5 11V8q0-4 4-4h6q4 0 4 4v3M4 19v2m16-2v2M2 12a2 2 0 0 1 4 0v2h12v-2a2 2 0 1 1 4 0v4q0 3-3 3H5q-3 0-3-3z"/>',meal:'<path d="M4 3v6q0 2 3 2t3-2V3M7 3v18M19 21V3c-2 0-4 4-4 9h4"/>',bed:'<path d="M7 4h10l2.7 10.5H4.3ZM12 14.5V21m-4.5 0h9m0-6.5V18"/>',work:'<path d="m9 3 6 0 3 7H6ZM12 10v11m-4 0h8"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',more:'<g stroke-width="3.4"><path d="M5 12h.01m7 0h.01m7 0h.01"/></g>',home:'<path d="m3 11 9-8 9 8v10h-6v-7H9v7H3z"/>',room:'<path d="M4 21V3h16v18M2 21h20M15 12h1"/>',expand:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',edit:'<path d="m4 16 13-13 4 4-13 13-5 1zM14 6l4 4"/>'};function Hn(i){return`<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${Xy[i]}</svg>`}function $y(i){if(!i)return"home";let t=[i.type,i.name].join(" ");return/living|lounge|起居|客厅/i.test(t)?"relax":/dining|kitchen|餐|厨/i.test(t)?"meal":/bed|卧/i.test(t)?"bed":/study|office|书房|工作/i.test(t)?"work":"room"}function qy(){return`<svg viewBox="0 0 48 48" aria-hidden="true">
    <g stroke="currentColor" opacity=".56" stroke-width=".9">${Array.from({length:40},(t,e)=>`<path d="M24 2v${e%10?2:4}" transform="rotate(${9*e} 24 24)"/>`).join("")}</g>
    <g class="hc-rose"><path d="M24 10L19.5 24H28.5Z" fill="var(--signal)"/>
    <path d="M24 38L19.5 24H28.5Z" fill="currentColor" opacity=".72"/></g></svg>`}function Yy(i,t){let e=(z,G)=>t.chinese?z:G,n=document.createElement("div");n.id="hc-switchboard",n.lang=e("zh-CN","en"),n.innerHTML=`<style></style>
    <div class="hc-product">
      <section class="hc-home">
        <header class="hc-head">
          <button type="button" class="hc-menu">${Hn("menu")}</button>
          <div class="hc-title"><h2></h2>
            <select class="hc-plan" hidden></select>
            <div class="hc-sub"><span class="hc-hint"></span><span class="hc-status" role="status"></span></div>
          </div>
          <div class="hc-tools">
            <button type="button" data-view="isometric">${Hn("cube")}</button>
            <button type="button" data-view="top">${Hn("map")}</button>
            <span></span>
            <button type="button" class="hc-theme"></button>
            <button type="button" class="hc-expand"></button>
            <button type="button" class="hc-more" aria-expanded="false">${Hn("more")}</button>
          </div>
          <div class="hc-options" hidden>
            <button type="button" class="hc-edit">${Hn("edit")}${e("\u7F16\u8F91\u6237\u578B","Edit floor plan")}</button>
            <button type="button" class="hc-library-btn">${Hn("home")}${e("\u6211\u7684\u6237\u578B","My plans")}</button>
            <button type="button" class="hc-progress">${e("\u914D\u7F6E\u8FDB\u5EA6","Setup")}</button>
            <button type="button" class="hc-template">${e("\u4EE5\u5357\u7A97\u4E3A\u6A21\u677F","Use Southlight")}</button>
            <button type="button" class="hc-show-lights">${e("\u5168\u90E8\u706F\u5149","All lights")}</button>
            <button type="button" class="hc-rail"></button>
          </div>
        </header>
        <section class="hc-field">
          <div class="hc-render"><div class="hc-points"></div></div>
          <div class="hc-corners">
            <button type="button" class="hc-north">${qy()}</button>
            <div class="hc-zoom">
              <button type="button" class="hc-out">${Hn("minus")}</button>
              <button type="button" class="hc-in">${Hn("plus")}</button>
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
    </div>`;let s=z=>n.querySelector(z),r=s(".hc-render"),o=t.canvas||document.createElement("canvas");r.prepend(o),s("style").textContent=Rf,i.append(n);let a=s(".hc-product"),c=s(".hc-rooms"),l=s(".hc-points"),d=s(".hc-rose"),f=s(".hc-options"),h=s(".hc-more"),u=s(".hc-plan"),g=s(".hc-floor"),x=s(".hc-expand"),p=new Map,m=(z,G)=>{z.setAttribute("aria-label",G),z.title=G};m(s(".hc-control"),e("\u706F\u5149\u8C03\u8282","Light controls")),m(s(".hc-nav"),e("\u9009\u62E9\u623F\u95F4","Select a room")),m(o,e("\u4E09\u7EF4\u6237\u578B\uFF0C\u53EF\u62D6\u52A8\u65CB\u8F6C\u6216\u53CC\u6307\u7F29\u653E","3D floor plan. Drag to rotate or pinch to zoom")),m(h,e("\u66F4\u591A\u5DE5\u5177","More tools")),m(u,e("\u5207\u6362\u6237\u578B","Switch floor plan")),m(g,e("\u697C\u5C42","Floor")),m(s(".hc-menu"),e("\u83DC\u5355","Menu")),m(s(".hc-north"),e("\u91CD\u7F6E\u89C6\u89D2","Reset view")),m(s(".hc-in"),e("\u653E\u5927","Zoom in")),m(s(".hc-out"),e("\u7F29\u5C0F","Zoom out")),m(s('[data-view="isometric"]'),e("\u7ACB\u4F53\u89C6\u56FE","3D view")),m(s('[data-view="top"]'),e("\u5E73\u9762\u89C6\u56FE","Top view"));let v={lights:[]},y=null,b=[],M=0,w=!1,S,_,A=!1,C=Nf(s(".hc-control"),{chinese:t.chinese,onSelect:I,onSend:(z,G)=>t.onSend(z,G??void 0)});function N(z){w=!!z,a.classList.toggle("hc-expanded",w),x.setAttribute("aria-pressed",String(w)),x.innerHTML=Hn(w?"collapse":"expand"),m(x,w?e("\u663E\u793A\u706F\u5149\u63A7\u5236","Show lights"):e("\u653E\u5927\u6237\u578B","Expand model"))}let D=z=>{f.hidden=!z,h.setAttribute("aria-expanded",String(z))};h.onclick=()=>D(f.hidden),n.addEventListener("pointerdown",z=>{!h.contains(z.target)&&!f.contains(z.target)&&D(!1)}),n.addEventListener("focusout",z=>{n.contains(z.relatedTarget)||D(!1)}),f.onclick=()=>D(!1),n.addEventListener("keydown",z=>{z.key!=="Escape"||z.defaultPrevented||(f.hidden?w&&t.onExpand?.(!1):(D(!1),h.focus()))}),s(".hc-menu").hidden=!t.onMenu,s(".hc-menu").onclick=()=>t.onMenu?.(),s(".hc-edit").onclick=()=>t.onEdit?.(),s(".hc-show-lights").onclick=()=>{h.focus(),C.showList(h)},s(".hc-library-btn").onclick=()=>t.onLibrary?.(),s(".hc-progress").onclick=()=>t.onGuide?.(),s(".hc-template").onclick=()=>t.onTemplate?.(),s(".hc-rail").onclick=()=>t.onRail?.(),s(".hc-north").onclick=()=>t.onReset(),s(".hc-in").onclick=()=>t.onZoom(1.2),s(".hc-out").onclick=()=>t.onZoom(1/1.2),s(".hc-theme").onclick=()=>t.onTheme(v.theme==="night"?"natural":"night");for(let z of n.querySelectorAll("[data-view]"))z.onclick=()=>t.onView(z.dataset.view);x.hidden=!t.onExpand,x.onclick=()=>t.onExpand(!w),g.onchange=()=>t.onFloor(g.value),u.onchange=()=>{let z=u.value;u.value=v.planId,t.onPlan?.(z)};function I(z){A||!v.lights.some(G=>G.id===z)||(y=z,P())}function P(){let z=v.lights;z.some(G=>G.id===y)||(y=(z.find(G=>G.available&&G.on)||z.find(G=>G.available)||z[0])?.id??null),C.update(z,y);for(let[G,at]of p)z.some(rt=>rt.id===G)||(at.remove(),p.delete(G));for(let G of z){let at=p.get(G.id);at||(at=document.createElement("button"),at.className="hc-pin",at.type="button",at.hidden=!0,at.append(document.createElement("i")),at.onclick=()=>I(G.id),l.append(at),p.set(G.id,at)),m(at,G.name),at.dataset.lit=String(G.on&&G.available),at.setAttribute("aria-pressed",String(G.id===y))}k(b,M)}function k(z,G){if(A||(b=z,M=G,d.setAttribute("transform",`rotate(${-G} 24 24)`),!p.size||!r.clientWidth))return;let at=r.clientWidth,rt=r.clientHeight,St=r.getBoundingClientRect(),bt=c.parentElement.getBoundingClientRect(),Bt=Math.max(22,bt.left-St.left),J=Math.min(at-22,bt.right-St.left),tt=new Map(z.map(dt=>[dt.id,dt])),pt=[],Q=[y,...p.keys()];for(let dt of new Set(Q)){let xt=p.get(dt);if(!xt)continue;let Zt=tt.get(dt),Z=Zt?.x*at,ot=Zt?.y*rt;xt.hidden=!(Z>=Bt&&Z<=J&&ot>=22&&ot<=rt-22)||pt.some(lt=>Math.abs(lt.x-Z)<43&&Math.abs(lt.y-ot)<43),xt.hidden||(pt.push({x:Z,y:ot}),xt.style.left=Z+"px",xt.style.top=ot+"px")}}function H(){let z=c.querySelector("[aria-pressed=true]");if(!z||!c.clientWidth)return;let G=z.getBoundingClientRect(),at=c.getBoundingClientRect();z===c.firstElementChild?c.scrollLeft=0:G.left<at.left?c.scrollLeft+=G.left-at.left:G.right>at.right&&(c.scrollLeft+=G.right-at.right)}let F=new ResizeObserver(()=>{cancelAnimationFrame(_),_=requestAnimationFrame(H)});F.observe(c);function st(z,G,at){let rt=JSON.stringify(G.map(St=>[St.id,St.name]));z.dataset.items!==rt&&(z.replaceChildren(...G.map(St=>new Option(St.name||St.id,St.id))),z.dataset.items=rt),z.value=at,z.hidden=G.length<2}function Y(z){if(A)return;v.planId!==z.planId&&C.resetBindings(),(v.planId!==z.planId||v.floorId!==z.floorId)&&(y=null,C.update([],null)),v=z,a.classList.toggle("hc-empty-plan",!v.lights.length),x.hidden=!t.onExpand||!v.lights.length,s(".hc-show-lights").hidden=!v.lights.length;let G=v.theme==="night";n.dataset.theme=v.theme,n.classList.toggle("dark",G),s(".hc-title h2").textContent=v.title,s(".hc-title h2").title=v.title,s(".hc-status").textContent=v.status||"",s(".hc-hint").textContent=v.hint||"",s(".hc-edit").hidden=!v.canEdit,s(".hc-rail").hidden=!t.onRail,s(".hc-rail").textContent=v.safeCanvas?e("\u5207\u6362\u5230\u5168\u5BBD\u753B\u5E03","Use full width"):e("\u5207\u6362\u5230\u5B89\u5168\u533A\u753B\u5E03","Use inset canvas"),s(".hc-library-btn").hidden=!t.onLibrary,s(".hc-progress").hidden=!t.onGuide||!v.saved,s(".hc-template").hidden=!t.onTemplate||v.saved,h.classList.toggle("hc-lights-only",!t.onLibrary&&!v.canEdit),h.hidden=!t.onLibrary&&!v.canEdit&&!v.lights.length,s(".hc-theme").innerHTML=Hn(G?"day":"moon"),m(s(".hc-theme"),G?e("\u6D45\u8272\u5916\u89C2","Light theme"):e("\u6DF1\u8272\u5916\u89C2","Dark theme"));for(let St of n.querySelectorAll("[data-view]"))St.setAttribute("aria-pressed",String(v.view===St.dataset.view));N(v.expanded),st(u,v.plans||[],v.planId),st(g,v.floors,v.floorId);let at=[null,...v.rooms],rt=JSON.stringify(at.map(St=>[St?.id,St?.name,St?.type]));rt!==S&&(S=rt,c.replaceChildren(...at.map(St=>{let bt=document.createElement("button");bt.type="button",bt.innerHTML=Hn($y(St));let Bt=St?St.name||St.id:e("\u5168\u90E8","All"),J=document.createElement("span");return J.textContent=Bt,bt.title=Bt,bt.append(J),bt.onclick=()=>t.onRoom(St?.id??null),bt})));for(let[St,bt]of Array.from(c.children).entries())bt.setAttribute("aria-pressed",String((at[St]?.id??null)===(v.roomId??null)));H(),P()}return{canvas:o,update:Y,project:k,selectLight:I,setExpanded:N,cancelAdjustment:C.cancel,resetBindings:C.resetBindings,setUnavailable(z){s(".hc-fallback").hidden=!z,s(".hc-corners").hidden=r.hidden=!!z},destroy(){A=!0,cancelAnimationFrame(_),F.disconnect(),C.destroy(),n.remove()}}}var zh=i=>typeof i=="string"&&/^(light|switch)\.[a-z0-9_]+$/.test(i);function fw(i,t={},{saved:e=!1,hasStaleBindings:n=!1}={}){if(!t||typeof t!="object"||Array.isArray(t))throw Error("Expected a bindings map");let s=new Map(Object.entries(t)),r=new Set(i.lights.map(o=>o.id));for(let[o,a]of s){if(!r.has(o)){if(!e)throw Error("Unknown lamp in bindings: "+o);n=!0,s.delete(o);continue}if(!zh(a))throw Error("Expected a light or switch entity for "+o)}return{model:i,links:s,hasStaleBindings:n,demo:!e&&!s.size&&!n}}async function pw(i,t){let e=await i.callWS({type:"house_control/plans/get",plan_id:t.plan_id,target:t.show_draft===!0?"auto":"published"});if(!e?.plan||e.source!=="published"&&!(t.show_draft===!0&&e.source==="draft"))throw Error("Missing published floor plan");if(!e.bindings)throw Error("Missing floor plan bindings");return e}function Zy(i){return!!i&&i.connected!==!1&&i.connection?.connected!==!1}function Df(i,t){return Zy(i)&&zh(t)?i.states?.[t]:void 0}function Uf(i,t){let e=i?.attributes??{},n=e.rgb_color,s=e.color_mode!=="color_temp"&&Array.isArray(n)&&n.length===3&&n.every(r=>Number.isInteger(r)&&r>=0&&r<=255)?"#"+n.map(r=>r.toString(16).padStart(2,"0")).join(""):null;return{available:i?.state==="on"||i?.state==="off",on:i?.state==="on",brightness:Number.isFinite(e.brightness)?Math.max(0,Math.min(1,e.brightness/255)):1,temp:Number.isFinite(e.color_temp_kelvin)?e.color_temp_kelvin:3e3,color:s,dimmable:(t===void 0||zh(t)&&t.startsWith("light."))&&Array.isArray(e.supported_color_modes)&&e.supported_color_modes.some(r=>["brightness","color_temp","hs","xy","rgb","rgbw","rgbww","white"].includes(r))}}function mw(i){return{read(t){return Uf(Df(i(),t),t)},write(t,e){let n=i(),s=Df(n,t);if(!s||typeof e?.on!="boolean")return!1;let r=Uf(s,t);if(!r.available)return!1;let o={entity_id:t};if(e.brightness!==void 0){let a=e.brightness;if(!e.on||!r.dimmable||!Number.isFinite(a)||a<=0||a>1)return!1;o.brightness_pct=Math.max(1,Math.round(a*100))}return n.callService(t.split(".")[0],e.on?"turn_on":"turn_off",o)}}}var Vh={schemaVersion:"1.0",id:"southlight",name:"\u5357\u7A97",units:"m",theme:"natural",camera:{azimuth:24,elevation:49,mode:"isometric"},metadata:{source:"Arvol | Southlight | fictional apartment",estimatedDimensions:!0},floors:[{id:"home",name:"\u4E00\u5C42",height:2.8,interiorWallHeight:2.3,rooms:[{id:"lounge",name:"\u5BA2\u5385",aliases:["Lounge"],type:"living_room",polygon:[[0,2.4],[5,2.4],[5,6.6],[0,6.6]],floorMaterial:"light_oak"},{id:"dining",name:"\u9910\u5385",aliases:["Dining"],type:"dining_room",polygon:[[2.5,0],[5,0],[5,2.4],[2.5,2.4]],floorMaterial:"light_oak"},{id:"kitchen",name:"\u53A8\u623F",aliases:["Kitchen"],type:"open_kitchen",polygon:[[0,0],[2.5,0],[2.5,2.4],[0,2.4]],floorMaterial:"terrazzo"},{id:"office",name:"\u4E66\u623F",aliases:["Study"],type:"study",polygon:[[7.1,0],[10,0],[10,2.4],[7.1,2.4]],floorMaterial:"oak"},{id:"sleep",name:"\u5367\u5BA4",aliases:["Bedroom"],type:"bedroom",polygon:[[5,3.5],[10,3.5],[10,6.6],[5,6.6]],floorMaterial:"oak",wallMaterial:"soft_greige"},{id:"bath",name:"\u536B\u6D74",aliases:["Bathroom"],type:"bathroom",polygon:[[5,0],[7.1,0],[7.1,2.4],[5,2.4]],floorMaterial:"stone",wallMaterial:"ceramic_tile"},{id:"foyer",name:"\u7384\u5173",aliases:["Entry"],type:"entryway",polygon:[[5,2.4],[10,2.4],[10,3.5],[5,3.5]],floorMaterial:"light_oak"},{id:"terrace",name:"\u9633\u53F0",aliases:["Balcony"],type:"balcony",polygon:[[0,6.6],[5,6.6],[5,7.8],[0,7.8]],floorMaterial:"decking"}],walls:[{id:"kitchen_dining",kind:"open",start:[2.5,0],end:[2.5,2.4]},{id:"kitchen_lounge",kind:"open",start:[0,2.4],end:[2.5,2.4]},{id:"dining_lounge",kind:"open",start:[2.5,2.4],end:[5,2.4]},{id:"foyer_lounge",kind:"open",start:[5,2.4],end:[5,3.5]},{id:"rail_west",kind:"railing",height:1.1,start:[0,6.6],end:[0,7.8]},{id:"rail_south",kind:"railing",height:1.1,start:[0,7.8],end:[5,7.8]},{id:"rail_east",kind:"railing",height:1.1,start:[5,7.8],end:[5,6.6]}],openings:[{id:"entry_door",kind:"door",subtype:"single",from:[10,2.5],to:[10,3.4],height:2.2},{id:"bath_door",kind:"door",subtype:"single",from:[5.62,2.4],to:[6.46,2.4],height:2.15},{id:"office_door",kind:"door",subtype:"sliding",from:[7.65,2.4],to:[9.5,2.4],height:2.2},{id:"sleep_door",kind:"door",subtype:"single",from:[6.03,3.5],to:[6.93,3.5],height:2.15},{id:"terrace_door",kind:"door",subtype:"balcony_sliding",from:[.42,6.6],to:[4.6,6.6],height:2.25},{id:"dining_window",kind:"window",subtype:"floor_to_ceiling",from:[2.73,0],to:[4.72,0],sillHeight:.12,height:2.38},{id:"kitchen_window",kind:"window",subtype:"standard",from:[0,.84],to:[0,2.13],sillHeight:1.1,height:1.25},{id:"bath_window",kind:"window",subtype:"fixed",from:[5.37,0],to:[6.18,0],sillHeight:1.52,height:.78},{id:"office_window",kind:"window",subtype:"standard",from:[7.71,0],to:[9.62,0],sillHeight:.83,height:1.62},{id:"sleep_window",kind:"window",subtype:"bay",from:[6.02,6.6],to:[8.54,6.6],sillHeight:.46,height:1.94,bayDepth:.46}],furniture:[{id:"woven",type:"rug",roomId:"lounge",position:[2.07,4.68],dimensions:{width:2.24,depth:2.82,height:.016},color:"#b8ae9e"},{id:"linen_sofa",type:"sofa",roomId:"lounge",position:[3.31,4.73],rotation:-90,color:"#ded7c8"},{id:"low_table",type:"coffee_table",subtype:"round",roomId:"lounge",position:[2.02,4.8],dimensions:{width:.85,depth:.85,height:.34},color:"#79543a"},{id:"reading_chair",type:"armchair",roomId:"lounge",position:[1.12,3.25],rotation:38,color:"#9a6244"},{id:"console",type:"tv_stand",subtype:"floating",roomId:"lounge",position:[.35,4.86],rotation:90,color:"#846247"},{id:"screen",type:"tv",roomId:"lounge",position:[.16,4.86],rotation:90,elevation:.82},{id:"table",type:"dining_set",subtype:"4_seat",roomId:"dining",position:[3.69,1.25],dimensions:{width:1.47,depth:1.68,height:.8}},{id:"cold",type:"fridge",roomId:"kitchen",position:[.49,.48],color:"#77746e"},{id:"worktop",type:"kitchen_cabinet",subtype:"with_upper",roomId:"kitchen",position:[1.69,.43],dimensions:{width:1.54,depth:.62,height:.88}},{id:"sink",type:"sink",roomId:"kitchen",position:[.43,1.36],rotation:90},{id:"hob",type:"stove",roomId:"kitchen",position:[.43,2.07],rotation:90,dimensions:{width:.59,depth:.59,height:.88}},{id:"workdesk",type:"desk",roomId:"office",position:[8.77,.5],dimensions:{width:1.87,depth:.68,height:.76}},{id:"desk_chair",type:"chair",roomId:"office",position:[8.69,1.2],rotation:180,color:"#47433d"},{id:"library",type:"bookshelf",roomId:"office",position:[7.37,1.07],rotation:90,dimensions:{width:1.81,depth:.34,height:2.13}},{id:"bed",type:"double_bed",roomId:"sleep",position:[8.82,5.05],rotation:-90,color:"#d7cfbe"},{id:"stand_left",type:"nightstand",roomId:"sleep",position:[9.63,3.86],rotation:-90},{id:"stand_right",type:"nightstand",roomId:"sleep",position:[9.63,6.24],rotation:-90},{id:"closet",type:"wardrobe",subtype:"sliding",roomId:"sleep",position:[5.39,5.06],rotation:90,dimensions:{width:2.78,depth:.6,height:2.3}},{id:"basin",type:"vanity",roomId:"bath",position:[5.34,1.42],rotation:90},{id:"wc",type:"toilet",roomId:"bath",position:[5.76,.44]},{id:"shower",type:"shower",roomId:"bath",position:[6.52,.61],rotation:180},{id:"bench",type:"sideboard",roomId:"terrace",position:[4.61,7.2],rotation:-90,dimensions:{width:.91,depth:.46,height:.47}}],deviceAnchors:[{id:"lounge.glow",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"lounge",position:[2.02,4.8],elevation:2.18},{id:"dining.glow",name:"\u9910\u684C\u540A\u706F",kind:"light",subtype:"pendant",roomId:"dining",position:[3.69,1.25],elevation:1.93},{id:"kitchen.spots",name:"\u53A8\u623F\u5C04\u706F",kind:"light",subtype:"spots",roomId:"kitchen",position:[1.34,1.39],elevation:2.68},{id:"office.glow",name:"\u4E66\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"office",position:[8.68,1.29],elevation:2.68},{id:"sleep.cove",name:"\u5E8A\u5934\u706F\u5E26",kind:"light",subtype:"strip",roomId:"sleep",position:[9.77,5.05],rotation:90,length:2.38,elevation:1.23},{id:"bath.spots",name:"\u536B\u6D74\u706F",kind:"light",subtype:"spots",roomId:"bath",position:[6.1,1.44],elevation:2.58},{id:"foyer.spots",name:"\u7384\u5173\u706F",kind:"light",subtype:"spots",roomId:"foyer",position:[8.31,2.95],elevation:2.61}]}]};var yw=Vh.id,Ky={"lounge.glow":"Lounge light","dining.glow":"Dining light","kitchen.spots":"Kitchen","office.glow":"Study light","sleep.cove":"Bedside","bath.spots":"Bathroom","foyer.spots":"Entry light"};function vw(i){let t=structuredClone(Vh);if(!i){t.name="Southlight";let[e]=t.floors;e.name="Main floor";for(let n of e.rooms){let s=n.name;n.name=n.aliases[0],n.aliases=[s]}for(let n of e.deviceAnchors)n.name=Ky[n.id]}return t}function bw(){return new Map([["lounge.glow",.68],["dining.glow",.45],["sleep.cove",.32]])}export{Ji as a,ei as b,ni as c,qc as d,Qc as e,th as f,eh as g,Xr as h,nh as i,ih as j,sh as k,Cs as l,zn as m,Ye as n,ye as o,cp as p,xi as q,yt as r,L as s,ue as t,Pe as u,dn as v,ve as w,Re as x,te as y,vr as z,gn as A,tn as B,ne as C,An as D,Ee as E,vc as F,Fn as G,me as H,bc as I,Us as J,Er as K,sa as L,Sc as M,Ci as N,Be as O,wc as P,Ec as Q,On as R,Ac as S,la as T,Ii as U,Br as V,Ic as W,gi as X,Pc as Y,ks as Z,Lc as _,Nc as $,Dc as aa,ku as ba,_n as ca,fa as da,ln as ea,Vr as fa,We as ga,Fc as ha,Gr as ia,Vs as ja,Hs as ka,kc as la,zc as ma,Hc as na,Wr as oa,Xc as pa,It as qa,si as ra,bl as sa,Al as ta,be as ua,Cl as va,Ul as wa,Zh as xa,rd as ya,ad as za,Mi as Aa,wv as Ba,Pv as Ca,nr as Da,ip as Ea,sp as Fa,rp as Ga,Vl as Ha,hd as Ia,ap as Ja,Vy as Ka,Yy as La,fw as Ma,pw as Na,Zy as Oa,mw as Pa,yw as Qa,vw as Ra,bw as Sa};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
