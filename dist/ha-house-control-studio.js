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
var gt={maxFileBytes:2097152,maxFloors:10,maxRooms:200,maxWalls:1200,maxOpenings:500,maxFurniture:1e3,maxDeviceAnchors:1e3,maxPolygonVertices:128,maxCoordinateAbs:500,minWallHeight:1.5,maxWallHeight:10,minWallThickness:.04,maxWallThickness:1.2},gs=["natural","architectural","night"],$l=["living_room","dining_room","kitchen","open_kitchen","bedroom","master_bedroom","kids_room","study","bathroom","balcony","hallway","entryway","storage","laundry","utility","cloakroom","other"],Yl=["exterior","interior","load_bearing","partition","railing","open"],ql=["door","window","opening"],Zl=["single","double","sliding","balcony_sliding","pocket","french"],Jl=["standard","floor_to_ceiling","bay","casement","fixed"],Kl=["archway","open_passage","pass_through"],mr={light_oak:{id:"light_oak",name:"Light Oak",zh:"\u6D45\u6A61\u6728",category:"floor",color:"#cfb28e",roughness:.78,pattern:"planks"},oak:{id:"oak",name:"Natural Oak",zh:"\u81EA\u7136\u6A61\u6728",category:"floor",color:"#c49f76",roughness:.76,pattern:"planks"},walnut:{id:"walnut",name:"Walnut",zh:"\u80E1\u6843\u6728",category:"floor",color:"#8f6b53",roughness:.75,pattern:"planks"},pale_ash:{id:"pale_ash",name:"Pale Ash",zh:"\u6D45\u767D\u8721\u6728",category:"floor",color:"#ddd2c1",roughness:.8,pattern:"planks"},tile:{id:"tile",name:"Matte Tile",zh:"\u54D1\u5149\u74F7\u7816",category:"floor",color:"#d8d5ce",roughness:.62,pattern:"tiles"},terrazzo:{id:"terrazzo",name:"Terrazzo",zh:"\u6C34\u78E8\u77F3",category:"floor",color:"#dbd6cd",roughness:.68,pattern:"tiles"},stone:{id:"stone",name:"Warm Stone",zh:"\u6696\u7070\u77F3\u6750",category:"floor",color:"#b5b1a8",roughness:.72,pattern:"tiles"},marble:{id:"marble",name:"Soft Marble",zh:"\u6D45\u8272\u5927\u7406\u77F3",category:"floor",color:"#e9e6e0",roughness:.45,pattern:"tiles"},concrete:{id:"concrete",name:"Microcement",zh:"\u5FAE\u6C34\u6CE5",category:"floor",color:"#c7c3bc",roughness:.85,pattern:"solid"},carpet:{id:"carpet",name:"Warm Wool",zh:"\u6D45\u8272\u5730\u6BEF",category:"floor",color:"#d8d0c4",roughness:.95,pattern:"solid"},decking:{id:"decking",name:"Balcony Wood",zh:"\u9633\u53F0\u9632\u8150\u6728",category:"floor",color:"#b69574",roughness:.82,pattern:"planks"}},iu={warm_white:{id:"warm_white",name:"Warm White",zh:"\u6696\u767D\u5899\u6F06",category:"wall",color:"#f2ede4",roughness:.94},pure_white:{id:"pure_white",name:"Pure White",zh:"\u5EFA\u7B51\u7EAF\u767D",category:"wall",color:"#f6f5f2",roughness:.94},soft_greige:{id:"soft_greige",name:"Soft Greige",zh:"\u6D45\u6696\u7070",category:"wall",color:"#e3ddd3",roughness:.94},warm_plaster:{id:"warm_plaster",name:"Warm Plaster",zh:"\u827A\u672F\u7070\u6CE5",category:"wall",color:"#e8e0d4",roughness:.92},ceramic_tile:{id:"ceramic_tile",name:"Wall Tile",zh:"\u536B\u751F\u95F4\u5899\u7816",category:"wall",color:"#ebe8e2",roughness:.65},oak_slat:{id:"oak_slat",name:"Oak Slat Panel",zh:"\u6A61\u6728\u683C\u6805",category:"wall",color:"#c8ab88",roughness:.78},charcoal:{id:"charcoal",name:"Warm Charcoal",zh:"\u6DF1\u70AD\u7070\u5899",category:"wall",color:"#3b3d42",capColor:"#52555c",roughness:.9},matte_black:{id:"matte_black",name:"Matte Black",zh:"\u54D1\u5149\u9ED1\u5899",category:"wall",color:"#27292e",capColor:"#3d4047",roughness:.88}},ru={sofa:{type:"sofa",category:"living_room",name:"Sofa",zh:"\u6C99\u53D1",dimensions:{width:2.3,depth:.95,height:.82},subtypes:["standard","l_shaped","sectional","loveseat"],defaultColor:"#f0e7d8",mount:"floor"},armchair:{type:"armchair",category:"living_room",name:"Armchair",zh:"\u5355\u4EBA\u6C99\u53D1",dimensions:{width:.92,depth:.88,height:.8},subtypes:["standard","lounge"],defaultColor:"#d8cbb8",mount:"floor"},coffee_table:{type:"coffee_table",category:"living_room",name:"Coffee Table",zh:"\u8336\u51E0",dimensions:{width:1.15,depth:.65,height:.38},subtypes:["rectangular","round","oval"],defaultColor:"#c9a985",mount:"floor"},tv:{type:"tv",category:"living_room",name:"TV",zh:"\u7535\u89C6",dimensions:{width:1.45,depth:.08,height:.84},subtypes:["wall_mounted","stand"],defaultColor:"#2a2c30",mount:"wall_or_surface",defaultElevation:.55},tv_stand:{type:"tv_stand",category:"living_room",name:"TV Stand",zh:"\u7535\u89C6\u67DC",dimensions:{width:2,depth:.44,height:.48},subtypes:["standard","floating"],defaultColor:"#c4a27d",mount:"floor"},sideboard:{type:"sideboard",category:"living_room",name:"Sideboard",zh:"\u8FB9\u67DC",dimensions:{width:1.5,depth:.42,height:.78},subtypes:["standard","console"],defaultColor:"#c4a27d",mount:"floor"},rug:{type:"rug",category:"living_room",name:"Rug",zh:"\u5730\u6BEF",dimensions:{width:2.4,depth:1.7,height:.018},subtypes:["rectangular","round"],defaultColor:"#dfd6c8",mount:"floor",flat:!0},floor_lamp:{type:"floor_lamp",category:"living_room",name:"Floor Lamp",zh:"\u843D\u5730\u706F",dimensions:{width:.38,depth:.38,height:1.62},subtypes:["standard","arc"],defaultColor:"#f5efe4",mount:"floor"},bookshelf:{type:"bookshelf",category:"living_room",name:"Bookshelf",zh:"\u4E66\u67B6",dimensions:{width:1,depth:.34,height:1.9},subtypes:["standard","low"],defaultColor:"#c29f78",mount:"floor"},double_bed:{type:"double_bed",category:"bedroom",name:"Double Bed",zh:"\u53CC\u4EBA\u5E8A",dimensions:{width:1.8,depth:2.12,height:1.02},subtypes:["queen","king","platform"],defaultColor:"#d7cab9",mount:"floor"},single_bed:{type:"single_bed",category:"bedroom",name:"Single Bed",zh:"\u5355\u4EBA\u5E8A",dimensions:{width:1.2,depth:2.05,height:.96},subtypes:["standard","kids"],defaultColor:"#d5cbbd",mount:"floor"},nightstand:{type:"nightstand",category:"bedroom",name:"Nightstand",zh:"\u5E8A\u5934\u67DC",dimensions:{width:.48,depth:.42,height:.5},subtypes:["standard","round"],defaultColor:"#c3a27d",mount:"floor"},wardrobe:{type:"wardrobe",category:"bedroom",name:"Wardrobe",zh:"\u8863\u67DC",dimensions:{width:1.8,depth:.6,height:2.25},subtypes:["hinged","sliding","walk_in"],defaultColor:"#eee9e0",mount:"floor"},desk:{type:"desk",category:"bedroom",name:"Desk",zh:"\u4E66\u684C",dimensions:{width:1.4,depth:.68,height:.75},subtypes:["standard","l_shaped","vanity_desk"],defaultColor:"#c7a682",mount:"floor"},chair:{type:"chair",category:"bedroom",name:"Chair",zh:"\u6905\u5B50",dimensions:{width:.5,depth:.52,height:.84},subtypes:["desk","accent","stool"],defaultColor:"#b79776",mount:"floor"},dresser:{type:"dresser",category:"bedroom",name:"Dresser",zh:"\u6597\u67DC",dimensions:{width:1.2,depth:.46,height:.82},subtypes:["standard"],defaultColor:"#ede8df",mount:"floor"},dining_table:{type:"dining_table",category:"dining_kitchen",name:"Dining Table",zh:"\u9910\u684C",dimensions:{width:1.6,depth:.9,height:.75},subtypes:["rectangular","round"],defaultColor:"#c39f78",mount:"floor"},dining_chair:{type:"dining_chair",category:"dining_kitchen",name:"Dining Chair",zh:"\u9910\u6905",dimensions:{width:.46,depth:.48,height:.82},subtypes:["standard"],defaultColor:"#b59472",mount:"floor"},dining_set:{type:"dining_set",category:"dining_kitchen",name:"Dining Set",zh:"\u9910\u684C\u6905\u7EC4\u5408",dimensions:{width:1.6,depth:1.7,height:.82},subtypes:["4_seat","6_seat","round_4"],defaultColor:"#c39f78",mount:"floor"},kitchen_cabinet:{type:"kitchen_cabinet",category:"dining_kitchen",name:"Kitchen Cabinet",zh:"\u6A71\u67DC",dimensions:{width:2.2,depth:.62,height:.88},subtypes:["base","with_upper","tall","island"],defaultColor:"#eae5dc",mount:"floor"},fridge:{type:"fridge",category:"dining_kitchen",name:"Refrigerator",zh:"\u51B0\u7BB1",dimensions:{width:.72,depth:.7,height:1.92},subtypes:["standard","double_door","built_in"],defaultColor:"#d9d8d4",mount:"floor"},dishwasher:{type:"dishwasher",category:"dining_kitchen",name:"Dishwasher",zh:"\u6D17\u7897\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["built_in","freestanding"],defaultColor:"#dedcd6",mount:"floor"},stove:{type:"stove",category:"dining_kitchen",name:"Stove / Cooktop",zh:"\u7076\u53F0",dimensions:{width:.75,depth:.58,height:.88},subtypes:["cooktop_unit","range","induction"],defaultColor:"#2d2f33",mount:"floor"},sink:{type:"sink",category:"dining_kitchen",name:"Kitchen Sink",zh:"\u6C34\u69FD",dimensions:{width:.8,depth:.6,height:.88},subtypes:["single","double"],defaultColor:"#e6e3dc",mount:"floor"},toilet:{type:"toilet",category:"bathroom",name:"Toilet",zh:"\u9A6C\u6876",dimensions:{width:.4,depth:.66,height:.78},subtypes:["standard","wall_hung","smart"],defaultColor:"#f5f3ef",mount:"floor"},vanity:{type:"vanity",category:"bathroom",name:"Bathroom Vanity",zh:"\u6D17\u624B\u53F0",dimensions:{width:1,depth:.5,height:.85},subtypes:["single","double"],defaultColor:"#c4a27d",mount:"floor"},shower:{type:"shower",category:"bathroom",name:"Shower Enclosure",zh:"\u6DCB\u6D74\u623F",dimensions:{width:.95,depth:.95,height:2.05},subtypes:["corner","walk_in","alcove"],defaultColor:"#d8e3e1",mount:"floor"},bathtub:{type:"bathtub",category:"bathroom",name:"Bathtub",zh:"\u6D74\u7F38",dimensions:{width:1.68,depth:.78,height:.58},subtypes:["freestanding","built_in"],defaultColor:"#f6f4f0",mount:"floor"},washing_machine:{type:"washing_machine",category:"other",name:"Washing Machine",zh:"\u6D17\u8863\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load","stacked"],defaultColor:"#f1efea",mount:"floor"},dryer:{type:"dryer",category:"other",name:"Dryer",zh:"\u70D8\u5E72\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load"],defaultColor:"#eceae4",mount:"floor"},air_conditioner:{type:"air_conditioner",category:"other",name:"Air Conditioner",zh:"\u7A7A\u8C03",dimensions:{width:.92,depth:.24,height:.3},subtypes:["wall_split","floor_standing","ceiling_cassette"],defaultColor:"#f4f2ee",mount:"wall",defaultElevation:2.15},robot_vacuum:{type:"robot_vacuum",category:"other",name:"Robot Vacuum",zh:"\u626B\u5730\u673A\u5668\u4EBA",dimensions:{width:.4,depth:.44,height:.46},subtypes:["dock","compact"],defaultColor:"#eeece7",mount:"floor"},curtain:{type:"curtain",category:"other",name:"Curtain",zh:"\u7A97\u5E18",dimensions:{width:2,depth:.14,height:2.45},subtypes:["drapes","sheer","blinds"],defaultColor:"#ebe3d5",mount:"wall"},storage_cabinet:{type:"storage_cabinet",category:"other",name:"Storage Cabinet",zh:"\u50A8\u7269\u67DC",dimensions:{width:1,depth:.45,height:2.1},subtypes:["tall","shoe_cabinet","utility"],defaultColor:"#ece7de",mount:"floor"},stairs:{type:"stairs",category:"other",name:"Stairs",zh:"\u697C\u68AF",dimensions:{width:1,depth:2.8,height:2.8},subtypes:["straight","l_shaped"],defaultColor:"#d6cfc4",mount:"floor"}},nu={bed:"double_bed",coffeeTable:"coffee_table",diningSet:"dining_set",kitchen:"kitchen_cabinet",island:"kitchen_cabinet",tvStand:"tv_stand",tv_cabinet:"tv_stand",floorLamp:"floor_lamp",diningTable:"dining_table",diningChair:"dining_chair",washingMachine:"washing_machine",airConditioner:"air_conditioner",robotVacuum:"robot_vacuum",storageCabinet:"storage_cabinet",refrigerator:"fridge"},su=new Set(["plant","vase","decor","book","artwork"]),jl=["light","switch","climate","cover","sensor","binary_sensor","media_player","vacuum","camera","fan"];function On(n){return!n||typeof n!="string"?null:Object.hasOwn(ru,n)?n:Object.hasOwn(nu,n)?nu[n]:null}function Jn(n){let e=On(n);return e?ru[e]:null}function de(n,e=4){let t=10**e;return Math.round(n*t)/t}function an(n,e){return Math.hypot(e[0]-n[0],e[1]-n[1])}function Kn(n,e,t=1e-4){return Math.abs(n[0]-e[0])<=t&&Math.abs(n[1]-e[1])<=t}function Ql(n){if(!Array.isArray(n)||n.length<3)return 0;let e=0;for(let t=0;t<n.length;t++){let[i,r]=n[t],[s,o]=n[(t+1)%n.length];e+=i*o-s*r}return e/2}function wo(n){return Math.abs(Ql(n))}function Eo(n){let e=_s(n);return e.length<3?e:Ql(e)<0?[...e].reverse():e}function _s(n,e=1e-4){if(!Array.isArray(n))return[];let t=[];for(let i of n){if(!Array.isArray(i)||i.length!==2||!Number.isFinite(i[0])||!Number.isFinite(i[1]))continue;let r=t[t.length-1];(!r||!Kn(r,i,e))&&t.push([de(i[0]),de(i[1])])}for(;t.length>1&&Kn(t[0],t[t.length-1],e);)t.pop();return t}function jn(n){let e=1/0,t=1/0,i=-1/0,r=-1/0;for(let[s,o]of n)s<e&&(e=s),o<t&&(t=o),s>i&&(i=s),o>r&&(r=o);return{minX:e,minZ:t,maxX:i,maxZ:r,width:i-e,depth:r-t}}function di(n){let e=Ql(n)*2;if(Math.abs(e)<1e-8){let r=jn(n);return[(r.minX+r.maxX)/2,(r.minZ+r.maxZ)/2]}let t=0,i=0;for(let r=0;r<n.length;r++){let[s,o]=n[r],[a,c]=n[(r+1)%n.length],l=s*c-a*o;t+=(s+a)*l,i+=(o+c)*l}return[de(t/(3*e)),de(i/(3*e))]}function qp(n,e,t,i,r=1e-6){let s=(d,u,f)=>(u[0]-d[0])*(f[1]-d[1])-(u[1]-d[1])*(f[0]-d[0]),o=(d,u,f)=>f[0]>=Math.min(d[0],u[0])-r&&f[0]<=Math.max(d[0],u[0])+r&&f[1]>=Math.min(d[1],u[1])-r&&f[1]<=Math.max(d[1],u[1])+r,a=s(t,i,n),c=s(t,i,e),l=s(n,e,t),h=s(n,e,i);if((a>r&&c<-r||a<-r&&c>r)&&(l>r&&h<-r||l<-r&&h>r))return!0;if(Math.abs(a)<=r&&Math.abs(c)<=r&&Math.abs(l)<=r&&Math.abs(h)<=r){let d=e[0]-n[0],u=e[1]-n[1],f=d*d+u*u;if(f<r*r)return!1;let g=((t[0]-n[0])*d+(t[1]-n[1])*u)/f,_=((i[0]-n[0])*d+(i[1]-n[1])*u)/f,p=Math.max(0,Math.min(g,_));return Math.min(1,Math.max(g,_))-p>r}return Math.abs(a)<=r&&o(t,i,n)?!Kn(n,t,r)&&!Kn(n,i,r):Math.abs(c)<=r&&o(t,i,e)?!Kn(e,t,r)&&!Kn(e,i,r):Math.abs(l)<=r&&o(n,e,t)?!Kn(t,n,r)&&!Kn(t,e,r):Math.abs(h)<=r&&o(n,e,i)?!Kn(i,n,r)&&!Kn(i,e,r):!1}function ou(n){let e=n.length;if(e<4)return!1;for(let t=0;t<e;t++){let i=n[t],r=n[(t+1)%e];for(let s=t+2;s<e;s++){if(t===0&&s===e-1)continue;let o=n[s],a=n[(s+1)%e];if(qp(i,r,o,a))return!0}}return!1}function au(n,e,t,i=.001){let r=Rn(n,e,t);return r.distance<=i&&r.t>=-1e-4&&r.t<=1+1e-4}function Gt(n,e,t=!0,i=.001){if(!Array.isArray(e)||e.length<3)return!1;let[r,s]=n;if(t){for(let a=0;a<e.length;a++)if(au(n,e[a],e[(a+1)%e.length],i))return!0}let o=!1;for(let a=0,c=e.length-1;a<e.length;c=a++){let[l,h]=e[a],[d,u]=e[c];h>s!=u>s&&r<(d-l)*(s-h)/(u-h+1e-15)+l&&(o=!o)}return o}function lu(n,e,t=.01){let i=jn(n),r=jn(e);if(i.maxX<=r.minX+t||r.maxX<=i.minX+t||i.maxZ<=r.minZ+t||r.maxZ<=i.minZ+t)return!1;for(let a of n)if(Gt(a,e,!1)&&!gr(a,e,t))return!0;for(let a of e)if(Gt(a,n,!1)&&!gr(a,n,t))return!0;for(let a=0;a<n.length;a++){let c=n[a],l=n[(a+1)%n.length],h=[(c[0]+l[0])/2,(c[1]+l[1])/2];if(Gt(h,e,!1)&&!gr(h,e,t))return!0;for(let d=0;d<e.length;d++){let u=e[d],f=e[(d+1)%e.length];if(Zp(c,l,u,f,t))return!0}}for(let a=0;a<e.length;a++){let c=e[a],l=e[(a+1)%e.length],h=[(c[0]+l[0])/2,(c[1]+l[1])/2];if(Gt(h,n,!1)&&!gr(h,n,t))return!0}let s=di(n);if(Gt(s,e,!1)&&!gr(s,e,t))return!0;let o=di(e);return!!(Gt(o,n,!1)&&!gr(o,n,t))}function gr(n,e,t=.01){for(let i=0;i<e.length;i++)if(au(n,e[i],e[(i+1)%e.length],t))return!0;return!1}function Zp(n,e,t,i,r=1e-4){let s=(h,d,u)=>(d[0]-h[0])*(u[1]-h[1])-(d[1]-h[1])*(u[0]-h[0]),o=s(t,i,n),a=s(t,i,e),c=s(n,e,t),l=s(n,e,i);return(o>r&&a<-r||o<-r&&a>r)&&(c>r&&l<-r||c<-r&&l>r)}function Rn(n,e,t){let i=t[0]-e[0],r=t[1]-e[1],s=i*i+r*r;if(s<1e-12)return{point:[e[0],e[1]],t:0,rawT:0,distance:an(n,e),along:0,length:0};let o=Math.sqrt(s),a=((n[0]-e[0])*i+(n[1]-e[1])*r)/s,c=Math.max(0,Math.min(1,a)),l=[e[0]+i*c,e[1]+r*c];return{point:l,t:c,rawT:a,distance:an(n,l),along:c*o,length:o}}function ec(n,e){let t=e[0]-n[0],i=e[1]-n[1],r=Math.hypot(t,i);if(r<1e-9)return null;let s=t/r,o=i/r;(s<-1e-7||Math.abs(s)<=1e-7&&o<0)&&(s=-s,o=-o);let a=-o,c=s,l=a*n[0]+c*n[1],h=s*n[0]+o*n[1],d=s*e[0]+o*e[1];return{ux:s,uz:o,nx:a,nz:c,d:l,tMin:Math.min(h,d),tMax:Math.max(h,d),angleDeg:Math.round(Math.atan2(o,s)*180/Math.PI*10)/10}}function tc(n,e){return[de(n.nx*n.d+n.ux*e),de(n.nz*n.d+n.uz*e)]}function cu(n,e,t,i=0){let r=i*Math.PI/180,s=Math.cos(r),o=Math.sin(r),a=e/2,c=t/2;return[[-a,-c],[a,-c],[a,c],[-a,c]].map(([h,d])=>[de(n[0]+h*s+d*o),de(n[1]-h*o+d*s)])}function hu(n,e,t=.08){if(Gt(n,e,!1))return n;let i=di(e),r=an(n,i);for(let h=0;h<e.length;h++){let d=e[h],u=e[(h+1)%e.length],f=Rn(n,d,u);f.distance<r&&(r=f.distance,i=f.point)}let s=di(e),o=s[0]-i[0],a=s[1]-i[1],c=Math.hypot(o,a)||1,l=[de(i[0]+o/c*t),de(i[1]+a/c*t)];return Gt(l,e,!0)?l:s}function Ri(n,e,t=[0,0]){return[de(t[0]+(n[0]-t[0])*e),de(t[1]+(n[1]-t[1])*e)]}function Yi([n,e,t,i]){return[[de(n),de(e)],[de(n+t),de(e)],[de(n+t),de(e+i)],[de(n),de(e+i)]]}var uu=.2,Kp=.12,jp=.1,Qp=.28,em=2.8,du=.6,tm=.03,nm=.12;function im(n,e,t){let i=[];function r(a){for(let l of i){let h=Math.abs(l.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h<=du&&Math.abs(l.line.d-a.d)<=tm)return l}let c={line:a,edges:[]};return i.push(c),c}for(let a of n){let c=a.polygon;if(!Array.isArray(c)||c.length<3)continue;let l=new Set(a.openSides||[]);for(let h=0;h<c.length;h++){let d=c[h],u=c[(h+1)%c.length],f=an(d,u);if(f<.02)continue;let g=ec(d,u);if(!g)continue;let _=r(g),p=u[0]-d[0],E=(u[1]-d[1])/f,y=-p/f;_.edges.push({roomId:a.id,roomType:a.type||"other",edgeIndex:h,tMin:g.tMin,tMax:g.tMax,outX:E,outZ:y,open:l.has(h),wallMaterial:a.wallMaterial||"warm_white",ceilingHeight:a.ceilingHeight||e})}}let s=[],o=1;for(let a of i){let c=[];for(let d of a.edges)c.push(d.tMin,d.tMax);c.sort((d,u)=>d-u);let l=[];for(let d of c)(!l.length||d-l[l.length-1]>.015)&&l.push(d);let h=[];for(let d=0;d<l.length-1;d++){let u=l[d],f=l[d+1];if(f-u<.02)continue;let g=(u+f)/2,_=a.edges.filter(b=>b.tMin<=g+1e-4&&b.tMax>=g-1e-4);if(!_.length)continue;let p=[...new Set(_.map(b=>b.roomId))].sort(),m=p.length>1,E=_.every(b=>b.open),y=!m&&_[0].roomType==="balcony",M=m?"interior":"exterior";E?M="open":y&&(M="railing");let v={t0:u,t1:f,rooms:p,kind:M,outwardNormal:m?null:[de(_[0].outX,5),de(_[0].outZ,5)],thickness:M==="exterior"?uu:M==="railing"?.1:Kp,height:M==="railing"?1.05:m?t??e:e,material:_[0].wallMaterial||"warm_white"},w=h[h.length-1];w&&Math.abs(w.t1-v.t0)<.015&&w.kind===v.kind&&w.rooms.join(",")===v.rooms.join(",")&&w.material===v.material?w.t1=v.t1:h.push(v)}for(let d of h){let u=tc(a.line,d.t0),f=tc(a.line,d.t1),_=`wall_${d.rooms.join("_")}_${o++}`;s.push({id:_,start:u,end:f,length:de(an(u,f)),thickness:d.thickness,height:d.height,kind:d.kind,material:d.material,rooms:d.rooms,outwardNormal:d.outwardNormal,derived:!0,line:a.line,t0:d.t0,t1:d.t1})}}return s}function rm(n,e,t){let i=n.map(s=>({...s})),r=new Map(i.map(s=>[s.id,s]));for(let s of e||[]){if(!s||!Array.isArray(s.start)||!Array.isArray(s.end))continue;let o=an(s.start,s.end);if(o<.02)continue;if(s.id&&r.has(s.id)){let l=r.get(s.id);s.thickness!=null&&(l.thickness=s.thickness),s.height!=null&&(l.height=s.height),s.kind!=null&&(l.kind=s.kind),s.material!=null&&(l.material=s.material),s.confidence!=null&&(l.confidence=s.confidence),s.estimated!=null&&(l.estimated=s.estimated),s.uncertain!=null&&(l.uncertain=s.uncertain),s.notes!=null&&(l.notes=s.notes),l.overridden=!0;continue}let a=ec(s.start,s.end),c=!1;if(a&&s.kind!=="partition")for(let l of i){let h=Math.abs(l.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h>du||Math.abs(l.line.d-a.d)>.05)continue;let d=Math.max(l.t0,a.tMin),f=Math.min(l.t1,a.tMax)-d;f>.15&&f>=Math.min(l.length,o)*.5&&(s.id&&!r.has(s.id)&&(r.delete(l.id),l.id=s.id,r.set(l.id,l)),s.thickness!=null&&(l.thickness=s.thickness),s.height!=null&&(l.height=s.height),s.kind!=null&&(l.kind=s.kind),s.material!=null&&(l.material=s.material),s.confidence!=null&&(l.confidence=s.confidence),s.estimated!=null&&(l.estimated=s.estimated),s.uncertain!=null&&(l.uncertain=s.uncertain),s.notes!=null&&(l.notes=s.notes),l.overridden=!0,c=!0)}if(!c){let l=s.id||`wall_custom_${i.length+1}`,h=s.kind||"partition",d={id:l,start:[de(s.start[0]),de(s.start[1])],end:[de(s.end[0]),de(s.end[1])],length:de(o),thickness:s.thickness??(h==="exterior"?uu:h==="load_bearing"?.24:jp),height:s.height??(h==="railing"?1.05:t),kind:h,material:s.material||"warm_white",rooms:Array.isArray(s.rooms)?[...s.rooms]:[],outwardNormal:null,derived:!1,line:a,t0:a?.tMin??0,t1:a?.tMax??o,...s.confidence!=null?{confidence:s.confidence}:{},...s.estimated!=null?{estimated:s.estimated}:{},...s.uncertain!=null?{uncertain:s.uncertain}:{},...s.notes!=null?{notes:s.notes}:{}};i.push(d),r.set(l,d)}}return i}function sm(n,e,t){let i=new Map(e.map(s=>[s.id,s])),r=[];for(let s=0;s<(n||[]).length;s++){let o=n[s];if(!o)continue;let a=o.kind||(o.type==="window"?"window":o.type==="open"?"opening":"door"),c=a==="window"?o.subtype==="floor_to_ceiling"?.1:o.subtype==="bay"?.5:.85:0,l=a==="window"?o.subtype==="floor_to_ceiling"?Math.min(2.45,t-.15):1.45:a==="door"?o.subtype==="balcony_sliding"?Math.min(2.35,t-.15):2.1:Math.min(2.35,t-.1),h=o.sillHeight??o.sill??c,d=o.height??(o.head!=null?Math.max(.3,o.head-h):l),u=o.wallId?i.get(o.wallId):null,f=o.offset,g=o.width,_=o.from,p=o.to;if(Array.isArray(_)&&Array.isArray(p)){let m=an(_,p),E=[(_[0]+p[0])/2,(_[1]+p[1])/2];if(!u){let y=null,M=1/0;for(let v of e){let w=Rn(_,v.start,v.end),b=Rn(p,v.start,v.end),x=Rn(E,v.start,v.end),T=Math.max(w.distance,b.distance,x.distance),C=Math.abs(b.along-w.along);T<=nm&&C>=m*.5&&T<M&&(M=T,y=v)}u=y}if(u){let y=Rn(_,u.start,u.end),M=Rn(p,u.start,u.end),v=Math.min(y.along,M.along),w=Math.max(y.along,M.along);f=de(v),g=de(Math.max(.05,w-v)),_=[de(u.start[0]+(u.end[0]-u.start[0])/u.length*v),de(u.start[1]+(u.end[1]-u.start[1])/u.length*v)],p=[de(u.start[0]+(u.end[0]-u.start[0])/u.length*w),de(u.start[1]+(u.end[1]-u.start[1])/u.length*w)]}}else if(u&&Number.isFinite(f)&&Number.isFinite(g)&&u.length>1e-4){let m=Math.max(0,Math.min(u.length,f)),E=Math.max(m,Math.min(u.length,f+g)),y=(u.end[0]-u.start[0])/u.length,M=(u.end[1]-u.start[1])/u.length;_=[de(u.start[0]+y*m),de(u.start[1]+M*m)],p=[de(u.start[0]+y*E),de(u.start[1]+M*E)]}r.push({...o,id:o.id||`${a}_${s+1}`,kind:a,subtype:o.subtype||(a==="door"?"single":a==="window"?"standard":"open_passage"),wallId:u?u.id:o.wallId||null,offset:Number.isFinite(f)?de(f):null,width:Number.isFinite(g)?de(g):Array.isArray(_)&&Array.isArray(p)?de(an(_,p)):.9,from:Array.isArray(_)?[de(_[0]),de(_[1])]:null,to:Array.isArray(p)?[de(p[0]),de(p[1])]:null,sillHeight:de(h),height:de(d),hostAttached:!!u})}return r}function Pn(n){if(!n||typeof n!="object"||Array.isArray(n))throw new Error("Floor plan must be a JSON object");let e=0,t=(n.floors||[]).map((s,o)=>{let a=Number.isFinite(s.height)&&s.height>0?s.height:em,c=Number.isFinite(s.slabThickness)&&s.slabThickness>0?s.slabThickness:Qp,l=Number.isFinite(s.elevation)?s.elevation:e;e=l+a+c;let h=(s.rooms||[]).map(y=>{let M=Array.isArray(y.polygon)?y.polygon:Array.isArray(y.rect)?Yi(y.rect):[],v=Eo(M),w=v.length>=3?jn(v):{minX:0,minZ:0,maxX:0,maxZ:0,width:0,depth:0},b=de(wo(v),2),x=v.length>=3?di(v):[0,0];return{...y,id:y.id,name:y.name||y.id,type:y.type||"other",polygon:v,floorMaterial:y.floorMaterial||"light_oak",wallMaterial:y.wallMaterial||"warm_white",ceilingHeight:y.ceilingHeight??a,bounds:w,area:b,centroid:x}}),d=im(h,a,s.interiorWallHeight),u=rm(d,s.walls,a),f=sm(s.openings,u,a),g=(s.furniture||[]).map((y,M)=>{let v=On(y.type)||y.type,w=Jn(v),b={width:y.dimensions?.width??w?.dimensions.width??.8,depth:y.dimensions?.depth??w?.dimensions.depth??.6,height:y.dimensions?.height??w?.dimensions.height??.75},x=y.roomId||null;if(!x&&Array.isArray(y.position)){let T=h.find(C=>Gt(y.position,C.polygon,!0,.02));T&&(x=T.id)}return{...y,id:y.id||`furn_${M+1}`,type:v,subtype:y.subtype||w?.subtypes?.[0]||"standard",name:y.name||w?.name||v,roomId:x,position:Array.isArray(y.position)?[de(y.position[0]),de(y.position[1])]:[0,0],elevation:y.elevation??w?.defaultElevation??0,rotation:Number.isFinite(y.rotation)?y.rotation:0,dimensions:b,color:y.color||w?.defaultColor||"#d6cab8"}}),_=(s.deviceAnchors||[]).map((y,M)=>({...y,id:y.id||`anchor_${M+1}`,name:y.name||y.id||`Device ${M+1}`,kind:y.kind||"light",subtype:y.subtype||(y.kind==="light"?"ceiling":"standard"),position:Array.isArray(y.position)?[de(y.position[0]),de(y.position[1])]:[0,0],elevation:y.elevation??(y.kind==="light"?Math.max(1.8,a-.15):1.2),rotation:Number.isFinite(y.rotation)?y.rotation:0,capabilities:Array.isArray(y.capabilities)?[...y.capabilities]:[]})),p=[...h.flatMap(y=>y.polygon),...u.flatMap(y=>[y.start,y.end])],m=p.length?jn(p):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5},E=de(h.reduce((y,M)=>y+M.area,0),2);return{...s,id:s.id||`floor_${o+1}`,name:s.name||`Floor ${o+1}`,levelIndex:s.levelIndex??o,elevation:de(l),height:de(a),interiorWallHeight:s.interiorWallHeight??null,slabThickness:de(c),rooms:h,walls:u,openings:f,furniture:g,deviceAnchors:_,bounds:m,totalArea:E}}),i=t.flatMap(s=>[[s.bounds.minX,s.bounds.minZ],[s.bounds.maxX,s.bounds.maxZ]]),r=i.length?jn(i):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5};return{schemaVersion:n.schemaVersion||"1.0",id:n.id||"home",name:n.name||"Home",units:n.units||"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:n.coordinateSystem?.northAngle??0,...n.coordinateSystem||{}},theme:n.theme||"natural",camera:{azimuth:n.camera?.azimuth??32,elevation:n.camera?.elevation??48,zoom:n.camera?.zoom??1,mode:n.camera?.mode??"isometric",...n.camera?.target?{target:n.camera.target}:{}},materials:Array.isArray(n.materials)?[...n.materials]:[],floors:t,metadata:{revision:0,scaleCalibrated:!1,estimatedDimensions:!1,uncertainItems:[],assumptions:[],...n.metadata||{}},bounds:r,totalArea:de(t.reduce((s,o)=>s+o.totalArea,0),2)}}function fu(n){return!!(n&&typeof n=="object"&&n.schemaVersion==="1.0"&&Array.isArray(n.floors))}function pu(n){return!!(n&&typeof n=="object"&&!n.schemaVersion&&Array.isArray(n.rooms))}var om={oak:"light_oak",walnut:"walnut",tile:"tile",stone:"stone"};function am(n="",e=""){let t=`${n} ${e}`.toLowerCase();return/master|主卧|主人房/.test(t)?"master_bedroom":/kid|child|儿童/.test(t)?"kids_room":/bed|卧|sleep/.test(t)?"bedroom":/bath|toilet|wc|卫|浴/.test(t)?"bathroom":/kitchen|厨/.test(t)?"kitchen":/dining|餐/.test(t)?"dining_room":/balcony|terrace|阳/.test(t)?"balcony":/study|office|书房/.test(t)?"study":/hall|entry|foyer|玄关|走廊|过道/.test(t)?"hallway":/living|main|studio|客|起居/.test(t)?"living_room":/storage|closet|储物|衣帽/.test(t)?"storage":/laundry|utility|洗衣/.test(t)?"laundry":"other"}function lm(n,e={}){if(fu(n))return structuredClone(n);if(!pu(n))throw new Error("Unsupported floor plan format for migration");let t=Number.isFinite(n.wallHeight)?n.wallHeight:2.7,i=Array.isArray(n.levels)&&n.levels.length?n.levels:[{id:"floor_1",name:e.defaultFloorName||"\u4E00\u5C42",wallHeight:t}],r=i[0].id,s=i.map((a,c)=>{let l=Number.isFinite(a.wallHeight)?a.wallHeight:t,h=(n.rooms||[]).filter(_=>(_.level??r)===a.id).map(_=>({id:_.id,name:_.name||_.id,type:am(_.id,_.name),polygon:Array.isArray(_.polygon)?_.polygon:Yi(_.rect),floorMaterial:om[_.floor]||_.floor||"light_oak",wallMaterial:"warm_white"})),d=new Set(h.map(_=>_.id)),u=(n.openings||[]).filter(_=>(_.level??r)===a.id).map((_,p)=>{let m=_.type==="window"?"window":_.type==="open"?"opening":"door",E=m==="window"?_.sill??.85:0,y=_.head??2.1;return{id:_.id||`${a.id}_${m}_${p+1}`,kind:m,subtype:m==="door"?"single":m==="window"?"standard":"open_passage",from:_.from,to:_.to,sillHeight:de(E),height:de(Math.max(.4,y-E))}}),f=(n.furniture||[]).filter(_=>(_.level??r)===a.id&&_.type!=="plant").map((_,p)=>{let m=On(_.type)||_.type,E=Jn(m),y={width:_.width??_.size?.[0]??E?.dimensions.width??.8,depth:_.depth??_.size?.[1]??E?.dimensions.depth??.6,height:_.height??E?.dimensions.height??.75};return{id:_.id||`${a.id}_${m}_${p+1}`,type:m,subtype:_.upper?"with_upper":E?.subtypes?.[0]||"standard",position:_.pos||_.position||[0,0],elevation:_.y??0,rotation:_.rot??0,dimensions:y,..._.color?{color:_.color}:{}}}),g=(n.lights||[]).filter(_=>!_.seasonal&&d.has(_.room)).map(_=>({id:_.id,name:_.name||_.id,kind:"light",subtype:_.type||"ceiling",roomId:_.room,position:_.pos,elevation:_.y??Math.max(1.8,l-.12),rotation:_.rot??0,..._.length?{length:_.length}:{},capabilities:Array.isArray(_.capabilities)?[..._.capabilities]:["brightness"]}));return{id:a.id,name:a.name||a.id,levelIndex:c,height:l,...Number.isFinite(n.interiorWallHeight)?{interiorWallHeight:Math.min(n.interiorWallHeight,l)}:{},rooms:h,walls:[],openings:u,furniture:f,deviceAnchors:g}});if(Number.isFinite(n.interiorWallHeight)){let a=Pn({floors:s});for(let[c,l]of s.entries()){let{walls:h,openings:d}=a.floors[c],u=new Set(h.filter(f=>f.kind==="interior").map(f=>f.id));for(let f of d){if(!u.has(f.wallId))continue;let g=de(f.sillHeight+f.height);g>l.interiorWallHeight&&(l.interiorWallHeight=Math.min(g,l.height))}}}let o=n.metadata?.scaleCalibrated===!0&&n.metadata?.estimatedDimensions!==!0;return{schemaVersion:"1.0",id:(n.id||n.name||"home").toLowerCase().replace(/[^a-z0-9_.-]+/g,"_").replace(/^[^a-z0-9]+/,"")||"home",name:n.name||"Home",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south"},theme:e.theme||"natural",camera:{azimuth:n.camera?.azimuth??30,elevation:n.camera?.elevation??48,mode:"isometric"},floors:s,metadata:{source:"migrated_legacy_v1",scaleCalibrated:o,estimatedDimensions:!o,revision:1}}}function Ao(n,e={}){if(fu(n))return structuredClone(n);if(pu(n))return lm(n,e);throw new Error('Unrecognized floor plan format: expected schemaVersion "1.0" with floors[] or legacy rooms[]')}var mu=/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/,cm=/^#[0-9a-fA-F]{6}$/;function gu(n,e,t,i,r,s=null){return{severity:n,code:e,path:t,...s?{objectId:s}:{},message:i,suggestion:r}}function qi(n){return Array.isArray(n)&&n.length===2&&Number.isFinite(n[0])&&Number.isFinite(n[1])&&Math.abs(n[0])<=gt.maxCoordinateAbs&&Math.abs(n[1])<=gt.maxCoordinateAbs}function vn(n){let e=[],t=(u,f,g,_,p)=>e.push(gu("error",u,f,g,_,p)),i=(u,f,g,_,p)=>e.push(gu("warning",u,f,g,_,p));if(!n||typeof n!="object"||Array.isArray(n))return t("INVALID_ROOT","$","Floor plan must be a JSON object.",'Provide a valid JSON object matching schemaVersion "1.0".'),To(e,null);if(n.schemaVersion!=="1.0"&&t("INVALID_SCHEMA_VERSION","$.schemaVersion",`Expected schemaVersion "${"1.0"}", got ${JSON.stringify(n.schemaVersion)}.`,`Set "schemaVersion": "${"1.0"}".`),(typeof n.id!="string"||!mu.test(n.id))&&t("INVALID_ID","$.id",`Invalid home id "${n.id}".`,"Use 1\u201364 alphanumeric, underscore, dot, or hyphen characters starting with a letter or digit."),n.units!=="m"&&t("INVALID_UNITS","$.units",`Units must be "m" (meters), got ${JSON.stringify(n.units)}.`,'Convert all dimensions and coordinates to meters and set "units": "m".'),n.theme!=null&&!gs.includes(n.theme)&&t("INVALID_THEME","$.theme",`Unknown theme "${n.theme}".`,`Use one of: ${gs.join(", ")}.`),!Array.isArray(n.floors)||n.floors.length===0)return t("MISSING_FLOORS","$.floors",'Plan must include at least one floor in "floors".',"Add at least one floor with id, name, height, and rooms."),To(e,null);n.floors.length>gt.maxFloors&&t("LIMIT_EXCEEDED","$.floors",`Too many floors (${n.floors.length} > ${gt.maxFloors}).`,`Keep floor count <= ${gt.maxFloors}.`);let r=new Map,s=(u,f,g)=>typeof u!="string"||!mu.test(u)?(t("INVALID_ID",f,`${g} has invalid id ${JSON.stringify(u)}.`,"Provide a valid unique ID matching ^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$."),!1):r.has(u)?(t("DUPLICATE_ID",f,`Duplicate id "${u}" (already used at ${r.get(u)}).`,"Rename one of the objects so every ID is unique across the plan.",u),!1):(r.set(u,f),!0),o=0,a=0,c=0,l=0,h=0;for(let u=0;u<n.floors.length;u++){let f=n.floors[u],g=`$.floors[${u}]`;if(!f||typeof f!="object"){t("INVALID_FLOOR",g,"Floor entry must be an object.","Provide an object with id, name, height, and rooms.");continue}s(f.id,`${g}.id`,"Floor"),(typeof f.name!="string"||!f.name.trim())&&t("MISSING_NAME",`${g}.name`,`Floor "${f.id}" is missing a name.`,'Set a human-readable floor name (e.g. "\u4E00\u5C42" or "Ground Floor").',f.id),(!Number.isFinite(f.height)||f.height<gt.minWallHeight||f.height>gt.maxWallHeight)&&t("INVALID_FLOOR_HEIGHT",`${g}.height`,`Floor "${f.id}" height (${f.height}m) is outside valid range [${gt.minWallHeight}, ${gt.maxWallHeight}]m.`,"Set a realistic ceiling height in meters (typically 2.6\u20133.2m).",f.id);let _=Array.isArray(f.rooms)?f.rooms:[],p=Array.isArray(f.walls)?f.walls:[],m=Array.isArray(f.openings)?f.openings:[],E=Array.isArray(f.furniture)?f.furniture:[],y=Array.isArray(f.deviceAnchors)?f.deviceAnchors:[];o+=_.length,a+=p.length,c+=m.length,l+=E.length,h+=y.length,_.length===0&&i("EMPTY_FLOOR",`${g}.rooms`,`Floor "${f.id}" has no rooms yet.`,"Add at least one room polygon to this floor.",f.id);let M=new Set,v=[];for(let w=0;w<_.length;w++){let b=_[w],x=`${g}.rooms[${w}]`;if(!b||typeof b!="object"){t("INVALID_ROOM",x,"Room entry must be an object.","Provide a room with id, name, and polygon.");continue}if(s(b.id,`${x}.id`,"Room")&&M.add(b.id),(typeof b.name!="string"||!b.name.trim())&&t("MISSING_NAME",`${x}.name`,`Room "${b.id}" is missing a name.`,'Set a room name (e.g. "\u5BA2\u5385" or "Living Room").',b.id),b.type!=null&&!$l.includes(b.type)&&i("UNKNOWN_ROOM_TYPE",`${x}.type`,`Room "${b.id}" has unrecognized type "${b.type}".`,`Use one of: ${$l.join(", ")}.`,b.id),!Array.isArray(b.polygon)||b.polygon.length<3){t("INVALID_POLYGON",`${x}.polygon`,`Room "${b.id}" must have a polygon with at least 3 [x, z] points.`,"Provide polygon: [[x1,z1],[x2,z2],[x3,z3],...].",b.id);continue}if(b.polygon.length>gt.maxPolygonVertices){t("LIMIT_EXCEEDED",`${x}.polygon`,`Room "${b.id}" polygon has ${b.polygon.length} vertices (max ${gt.maxPolygonVertices}).`,"Simplify the room polygon.",b.id);continue}let T=b.polygon.findIndex(B=>!qi(B));if(T!==-1){t("INVALID_COORDINATE",`${x}.polygon[${T}]`,`Room "${b.id}" has invalid or out-of-range coordinate at vertex ${T}.`,`Use finite [x, z] meters within \xB1${gt.maxCoordinateAbs}m.`,b.id);continue}let C=_s(b.polygon);if(C.length<3){t("DEGENERATE_POLYGON",`${x}.polygon`,`Room "${b.id}" has fewer than 3 distinct vertices.`,"Remove duplicate points and specify a valid closed polygon.",b.id);continue}if(C.length<b.polygon.length&&i("DUPLICATE_VERTICES",`${x}.polygon`,`Room "${b.id}" contains consecutive duplicate vertices.`,"Run repair_plan or remove repeated vertices.",b.id),ou(C)){t("SELF_INTERSECTING_POLYGON",`${x}.polygon`,`Room "${b.id}" polygon is self-intersecting.`,"Order vertices cleanly around the room perimeter without crossing edges.",b.id);continue}let P=wo(C);if(P<.25){t("DEGENERATE_AREA",`${x}.polygon`,`Room "${b.id}" area is too small (${de(P,3)} m\xB2).`,"Verify coordinates are in meters (not millimeters or centimeters) and check polygon vertices.",b.id);continue}P>400&&i("UNUSUAL_ROOM_SIZE",`${x}.polygon`,`Room "${b.id}" area is unusually large (${de(P,1)} m\xB2).`,"Double-check units are in meters rather than millimeters or centimeters.",b.id),v.push({room:b,poly:C,path:x})}for(let w=0;w<v.length;w++)for(let b=w+1;b<v.length;b++)lu(v[w].poly,v[b].poly,.02)&&t("OVERLAPPING_ROOMS",v[b].path,`Rooms "${v[w].room.id}" and "${v[b].room.id}" overlap in floor area.`,"Adjust room polygons so adjacent rooms share boundary edges without overlapping interiors.",v[b].room.id);for(let w=0;w<p.length;w++){let b=p[w],x=`${g}.walls[${w}]`;if(!b||typeof b!="object"){t("INVALID_WALL",x,"Wall entry must be an object.","Provide id, start, and end.");continue}if(s(b.id,`${x}.id`,"Wall"),!qi(b.start)||!qi(b.end)){t("INVALID_COORDINATE",x,`Wall "${b.id}" requires valid [x, z] start and end points.`,"Provide numeric [x, z] coordinates in meters.",b.id);continue}let T=an(b.start,b.end);T<.05&&t("DEGENERATE_WALL",x,`Wall "${b.id}" is too short (${de(T,3)}m).`,"Remove zero-length wall or verify start/end coordinates.",b.id),b.thickness!=null&&(!Number.isFinite(b.thickness)||b.thickness<gt.minWallThickness||b.thickness>gt.maxWallThickness)&&t("INVALID_WALL_THICKNESS",`${x}.thickness`,`Wall "${b.id}" thickness ${b.thickness}m is outside [${gt.minWallThickness}, ${gt.maxWallThickness}]m.`,"Use typical thickness 0.10\u20130.24m.",b.id),b.kind!=null&&!Yl.includes(b.kind)&&t("INVALID_WALL_KIND",`${x}.kind`,`Wall "${b.id}" has unknown kind "${b.kind}".`,`Use one of: ${Yl.join(", ")}.`,b.id)}for(let w=0;w<m.length;w++){let b=m[w],x=`${g}.openings[${w}]`;if(!b||typeof b!="object"){t("INVALID_OPENING",x,"Opening entry must be an object.","Provide id, kind, and either (wallId, offset, width) or (from, to).");continue}s(b.id,`${x}.id`,"Opening"),ql.includes(b.kind)||t("INVALID_OPENING_KIND",`${x}.kind`,`Opening "${b.id}" has invalid kind "${b.kind}".`,`Use one of: ${ql.join(", ")}.`,b.id),b.kind==="door"&&b.subtype&&!Zl.includes(b.subtype)&&i("UNKNOWN_SUBTYPE",`${x}.subtype`,`Door "${b.id}" has unknown subtype "${b.subtype}".`,`Use one of: ${Zl.join(", ")}.`,b.id),b.kind==="window"&&b.subtype&&!Jl.includes(b.subtype)&&i("UNKNOWN_SUBTYPE",`${x}.subtype`,`Window "${b.id}" has unknown subtype "${b.subtype}".`,`Use one of: ${Jl.join(", ")}.`,b.id),b.kind==="opening"&&b.subtype&&!Kl.includes(b.subtype)&&i("UNKNOWN_SUBTYPE",`${x}.subtype`,`Opening "${b.id}" has unknown subtype "${b.subtype}".`,`Use one of: ${Kl.join(", ")}.`,b.id);let T=typeof b.wallId=="string"&&Number.isFinite(b.offset)&&Number.isFinite(b.width),C=qi(b.from)&&qi(b.to);!T&&!C&&t("OPENING_LOCATION_MISSING",x,`Opening "${b.id}" must specify either (wallId, offset, width) or (from, to).`,'Provide "from": [x1,z1] and "to": [x2,z2] along a wall, or wallId + offset + width.',b.id)}for(let w=0;w<E.length;w++){let b=E[w],x=`${g}.furniture[${w}]`;if(!b||typeof b!="object"){t("INVALID_FURNITURE",x,"Furniture entry must be an object.","Provide id, type, and position.");continue}if(s(b.id,`${x}.id`,"Furniture"),On(b.type)||i("UNKNOWN_FURNITURE_TYPE",`${x}.type`,`Furniture "${b.id}" uses non-catalog type "${b.type}".`,"Call get_furniture_catalog to see supported parametric furniture types.",b.id),qi(b.position)||t("INVALID_COORDINATE",`${x}.position`,`Furniture "${b.id}" needs valid [x, z] position.`,"Provide [x, z] coordinates in meters inside its room.",b.id),b.roomId&&!M.has(b.roomId)&&t("UNKNOWN_ROOM_REF",`${x}.roomId`,`Furniture "${b.id}" references unknown room "${b.roomId}" on floor "${f.id}".`,`Use an existing room ID on floor "${f.id}" or omit roomId for automatic detection.`,b.id),b.color&&!cm.test(b.color)&&t("INVALID_COLOR",`${x}.color`,`Furniture "${b.id}" color "${b.color}" must be a 6-digit hex color.`,'Use "#rrggbb" format (e.g. "#efe6d5").',b.id),b.dimensions)for(let T of["width","depth","height"]){let C=b.dimensions[T];C!=null&&(!Number.isFinite(C)||C<=0||C>20)&&t("INVALID_DIMENSIONS",`${x}.dimensions.${T}`,`Furniture "${b.id}" ${T} (${C}m) is invalid.`,"Specify positive dimensions in meters.",b.id)}}for(let w=0;w<y.length;w++){let b=y[w],x=`${g}.deviceAnchors[${w}]`;if(!b||typeof b!="object"){t("INVALID_ANCHOR",x,"Device anchor must be an object.","Provide id, name, kind, roomId, position.");continue}s(b.id,`${x}.id`,"DeviceAnchor"),jl.includes(b.kind)||t("INVALID_ANCHOR_KIND",`${x}.kind`,`DeviceAnchor "${b.id}" has invalid kind "${b.kind}".`,`Use one of: ${jl.join(", ")}.`,b.id),M.has(b.roomId)||t("UNKNOWN_ROOM_REF",`${x}.roomId`,`DeviceAnchor "${b.id}" references unknown room "${b.roomId}".`,"Set roomId to a valid room on this floor.",b.id),qi(b.position)||t("INVALID_COORDINATE",`${x}.position`,`DeviceAnchor "${b.id}" needs valid [x, z] position.`,"Provide [x, z] meters.",b.id)}}o>gt.maxRooms&&t("LIMIT_EXCEEDED","$.floors",`Total rooms (${o}) exceeds limit ${gt.maxRooms}.`,"Reduce room count."),a>gt.maxWalls&&t("LIMIT_EXCEEDED","$.floors",`Total explicit walls (${a}) exceeds limit ${gt.maxWalls}.`,"Reduce explicit wall count."),c>gt.maxOpenings&&t("LIMIT_EXCEEDED","$.floors",`Total openings (${c}) exceeds limit ${gt.maxOpenings}.`,"Reduce opening count."),l>gt.maxFurniture&&t("LIMIT_EXCEEDED","$.floors",`Total furniture (${l}) exceeds limit ${gt.maxFurniture}.`,"Reduce furniture count."),h>gt.maxDeviceAnchors&&t("LIMIT_EXCEEDED","$.floors",`Total device anchors (${h}) exceeds limit ${gt.maxDeviceAnchors}.`,"Reduce anchor count.");let d=null;try{d=Pn(n)}catch(u){return t("NORMALIZATION_FAILED","$",`Could not build geometric model: ${u.message}`,"Fix structural errors above first."),To(e,null)}for(let u=0;u<d.floors.length;u++){let f=d.floors[u],g=`$.floors[${u}]`,_=new Map(f.walls.map(E=>[E.id,E])),p=new Map(f.rooms.map(E=>[E.id,E])),m=new Map;for(let E=0;E<f.openings.length;E++){let y=f.openings[E],M=`${g}.openings[${E}]`;if(!y.hostAttached||!y.wallId||!_.has(y.wallId)){t("OPENING_ORPHANED",M,`Opening "${y.id}" does not lie on any wall on floor "${f.id}".`,'Move opening "from"/"to" coordinates onto an existing room boundary or wall, or run repair_plan to snap it.',y.id);continue}let v=_.get(y.wallId);y.width<.3&&t("OPENING_TOO_NARROW",M,`Opening "${y.id}" width (${y.width}m) is smaller than 0.3m.`,"Increase width to realistic dimensions (doors ~0.8\u20131.8m, windows ~0.6\u20133.0m).",y.id),(y.offset<-.02||y.offset+y.width>v.length+.02)&&t("OPENING_OUT_OF_WALL",M,`Opening "${y.id}" ([${y.offset}, ${de(y.offset+y.width)}]m) extends past host wall "${v.id}" (length ${v.length}m).`,`Adjust offset and width so 0 <= offset and offset + width <= ${v.length}.`,y.id);let w=y.sillHeight+y.height;w>v.height+.05&&t("OPENING_EXCEEDS_WALL_HEIGHT",M,`Opening "${y.id}" top (${de(w)}m = sill ${y.sillHeight}m + height ${y.height}m) exceeds wall height (${v.height}m).`,`Reduce opening height or sillHeight so sillHeight + height <= ${v.height}m.`,y.id),m.has(v.id)||m.set(v.id,[]),m.get(v.id).push({o:y,oPath:M})}for(let[E,y]of m){y.sort((M,v)=>M.o.offset-v.o.offset);for(let M=0;M<y.length-1;M++){let v=y[M],w=y[M+1];v.o.offset+v.o.width>w.o.offset+.02&&t("OVERLAPPING_OPENINGS",w.oPath,`Openings "${v.o.id}" and "${w.o.id}" overlap on wall "${E}".`,"Separate their positions or adjust their widths so they do not intersect.",w.o.id)}}for(let E=0;E<f.furniture.length;E++){let y=f.furniture[E],M=`${g}.furniture[${E}]`,v=Jn(y.type),w=y.roomId?p.get(y.roomId):f.rooms.find(C=>Gt(y.position,C.polygon,!0,.05));if(!w){t("FURNITURE_OUT_OF_BOUNDS",M,`Furniture "${y.id}" at [${y.position[0]}, ${y.position[1]}] is outside all rooms on floor "${f.id}".`,"Move the furniture inside its target room polygon or run repair_plan.",y.id);continue}let b=v?.mount==="wall"||v?.mount==="wall_or_surface"?.16:.08;if(!Gt(y.position,w.polygon,!0,b)){t("FURNITURE_OUTSIDE_ASSIGNED_ROOM",M,`Furniture "${y.id}" center [${y.position[0]}, ${y.position[1]}] lies outside assigned room "${w.id}".`,`Move "${y.id}" inside room "${w.id}" or update its roomId.`,y.id);continue}let T=cu(y.position,y.dimensions.width,y.dimensions.depth,y.rotation).filter(C=>!Gt(C,w.polygon,!0,.12)).length;T>0&&i("FURNITURE_PROTRUDES_WALL",M,`Furniture "${y.id}" (${y.dimensions.width}\xD7${y.dimensions.depth}m) extends slightly beyond room "${w.id}" boundary (${T}/4 corners).`,`Nudge "${y.id}" inward from the wall or reduce its dimensions.`,y.id)}for(let E=0;E<f.deviceAnchors.length;E++){let y=f.deviceAnchors[E],M=p.get(y.roomId);M&&!Gt(y.position,M.polygon,!0,.15)&&i("ANCHOR_OUTSIDE_ROOM",`${g}.deviceAnchors[${E}]`,`DeviceAnchor "${y.id}" at [${y.position[0]}, ${y.position[1]}] is outside room "${M.id}".`,`Move anchor inside room "${M.id}" or update roomId.`,y.id)}}return To(e,d)}function To(n,e){let t=n.filter(r=>r.severity==="error"),i=n.filter(r=>r.severity==="warning");return{valid:t.length===0,errorCount:t.length,warningCount:i.length,errors:t,warnings:i,issues:n,stats:e?{floors:e.floors.length,rooms:e.floors.reduce((r,s)=>r+s.rooms.length,0),walls:e.floors.reduce((r,s)=>r+s.walls.length,0),sharedWalls:e.floors.reduce((r,s)=>r+s.walls.filter(o=>o.rooms.length>1).length,0),openings:e.floors.reduce((r,s)=>r+s.openings.length,0),furniture:e.floors.reduce((r,s)=>r+s.furniture.length,0),deviceAnchors:e.floors.reduce((r,s)=>r+s.deviceAnchors.length,0),totalAreaM2:e.totalArea}:null,normalized:e}}var hm=new Set(["__proto__","constructor","prototype"]);function xs(n,e=0){if(e>24)throw new Error("Input nesting depth exceeds maximum allowed limit (24).");if(n===null||typeof n!="object")return n;if(Array.isArray(n))return n.map(i=>xs(i,e+1));let t={};for(let[i,r]of Object.entries(n))hm.has(i)||i==="link"||i==="tuya"||i==="stream"||i==="bindings"||(t[i]=xs(r,e+1));return t}function _u(n,e={}){if(typeof n!="string")throw new Error("JSON input must be a string.");let t=new TextEncoder().encode(n).length,i=e.maxBytes??gt.maxFileBytes;if(t>i)throw new Error(`JSON file size (${t} bytes) exceeds limit (${i} bytes).`);let r;try{r=JSON.parse(n)}catch(c){throw new SyntaxError(`Invalid JSON syntax: ${c.message}`,{cause:c})}let s=xs(r),o=e.migrateLegacy!==!1?Ao(s):s,a=vn(o);return{plan:o,validation:a}}function xu(n,{indent:e=2}={}){return JSON.stringify(n,null,e)+`
`}function Du(n){return typeof n>"u"||n===null}function um(n){return typeof n=="object"&&n!==null}function dm(n){return Array.isArray(n)?n:Du(n)?[]:[n]}function fm(n,e){var t,i,r,s;if(e)for(s=Object.keys(e),t=0,i=s.length;t<i;t+=1)r=s[t],n[r]=e[r];return n}function pm(n,e){var t="",i;for(i=0;i<e;i+=1)t+=n;return t}function mm(n){return n===0&&Number.NEGATIVE_INFINITY===1/n}var gm=Du,_m=um,xm=dm,ym=pm,vm=mm,Mm=fm,Bt={isNothing:gm,isObject:_m,toArray:xm,repeat:ym,isNegativeZero:vm,extend:Mm};function Fu(n,e){var t="",i=n.reason||"(unknown reason)";return n.mark?(n.mark.name&&(t+='in "'+n.mark.name+'" '),t+="("+(n.mark.line+1)+":"+(n.mark.column+1)+")",!e&&n.mark.snippet&&(t+=`

`+n.mark.snippet),i+" "+t):i}function vs(n,e){Error.call(this),this.name="YAMLException",this.reason=n,this.mark=e,this.message=Fu(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}vs.prototype=Object.create(Error.prototype);vs.prototype.constructor=vs;vs.prototype.toString=function(e){return this.name+": "+Fu(this,e)};var ln=vs;function nc(n,e,t,i,r){var s="",o="",a=Math.floor(r/2)-1;return i-e>a&&(s=" ... ",e=i-a+s.length),t-i>a&&(o=" ...",t=i+a-o.length),{str:s+n.slice(e,t).replace(/\t/g,"\u2192")+o,pos:i-e+s.length}}function ic(n,e){return Bt.repeat(" ",e-n.length)+n}function Sm(n,e){if(e=Object.create(e||null),!n.buffer)return null;e.maxLength||(e.maxLength=79),typeof e.indent!="number"&&(e.indent=1),typeof e.linesBefore!="number"&&(e.linesBefore=3),typeof e.linesAfter!="number"&&(e.linesAfter=2);for(var t=/\r?\n|\r|\0/g,i=[0],r=[],s,o=-1;s=t.exec(n.buffer);)r.push(s.index),i.push(s.index+s[0].length),n.position<=s.index&&o<0&&(o=i.length-2);o<0&&(o=i.length-1);var a="",c,l,h=Math.min(n.line+e.linesAfter,r.length).toString().length,d=e.maxLength-(e.indent+h+3);for(c=1;c<=e.linesBefore&&!(o-c<0);c++)l=nc(n.buffer,i[o-c],r[o-c],n.position-(i[o]-i[o-c]),d),a=Bt.repeat(" ",e.indent)+ic((n.line-c+1).toString(),h)+" | "+l.str+`
`+a;for(l=nc(n.buffer,i[o],r[o],n.position,d),a+=Bt.repeat(" ",e.indent)+ic((n.line+1).toString(),h)+" | "+l.str+`
`,a+=Bt.repeat("-",e.indent+h+3+l.pos)+`^
`,c=1;c<=e.linesAfter&&!(o+c>=r.length);c++)l=nc(n.buffer,i[o+c],r[o+c],n.position-(i[o]-i[o+c]),d),a+=Bt.repeat(" ",e.indent)+ic((n.line+c+1).toString(),h)+" | "+l.str+`
`;return a.replace(/\n$/,"")}var bm=Sm,wm=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],Em=["scalar","sequence","mapping"];function Am(n){var e={};return n!==null&&Object.keys(n).forEach(function(t){n[t].forEach(function(i){e[String(i)]=t})}),e}function Tm(n,e){if(e=e||{},Object.keys(e).forEach(function(t){if(wm.indexOf(t)===-1)throw new ln('Unknown option "'+t+'" is met in definition of "'+n+'" YAML type.')}),this.options=e,this.tag=n,this.kind=e.kind||null,this.resolve=e.resolve||function(){return!0},this.construct=e.construct||function(t){return t},this.instanceOf=e.instanceOf||null,this.predicate=e.predicate||null,this.represent=e.represent||null,this.representName=e.representName||null,this.defaultStyle=e.defaultStyle||null,this.multi=e.multi||!1,this.styleAliases=Am(e.styleAliases||null),Em.indexOf(this.kind)===-1)throw new ln('Unknown kind "'+this.kind+'" is specified for "'+n+'" YAML type.')}var qt=Tm;function yu(n,e){var t=[];return n[e].forEach(function(i){var r=t.length;t.forEach(function(s,o){s.tag===i.tag&&s.kind===i.kind&&s.multi===i.multi&&(r=o)}),t[r]=i}),t}function Cm(){var n={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}},e,t;function i(r){r.multi?(n.multi[r.kind].push(r),n.multi.fallback.push(r)):n[r.kind][r.tag]=n.fallback[r.tag]=r}for(e=0,t=arguments.length;e<t;e+=1)arguments[e].forEach(i);return n}function sc(n){return this.extend(n)}sc.prototype.extend=function(e){var t=[],i=[];if(e instanceof qt)i.push(e);else if(Array.isArray(e))i=i.concat(e);else if(e&&(Array.isArray(e.implicit)||Array.isArray(e.explicit)))e.implicit&&(t=t.concat(e.implicit)),e.explicit&&(i=i.concat(e.explicit));else throw new ln("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");t.forEach(function(s){if(!(s instanceof qt))throw new ln("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(s.loadKind&&s.loadKind!=="scalar")throw new ln("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(s.multi)throw new ln("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),i.forEach(function(s){if(!(s instanceof qt))throw new ln("Specified list of YAML types (or a single Type object) contains a non-Type object.")});var r=Object.create(sc.prototype);return r.implicit=(this.implicit||[]).concat(t),r.explicit=(this.explicit||[]).concat(i),r.compiledImplicit=yu(r,"implicit"),r.compiledExplicit=yu(r,"explicit"),r.compiledTypeMap=Cm(r.compiledImplicit,r.compiledExplicit),r};var Uu=sc,Ou=new qt("tag:yaml.org,2002:str",{kind:"scalar",construct:function(n){return n!==null?n:""}}),Bu=new qt("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(n){return n!==null?n:[]}}),ku=new qt("tag:yaml.org,2002:map",{kind:"mapping",construct:function(n){return n!==null?n:{}}}),zu=new Uu({explicit:[Ou,Bu,ku]});function Rm(n){if(n===null)return!0;var e=n.length;return e===1&&n==="~"||e===4&&(n==="null"||n==="Null"||n==="NULL")}function Im(){return null}function Pm(n){return n===null}var Vu=new qt("tag:yaml.org,2002:null",{kind:"scalar",resolve:Rm,construct:Im,predicate:Pm,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"});function Lm(n){if(n===null)return!1;var e=n.length;return e===4&&(n==="true"||n==="True"||n==="TRUE")||e===5&&(n==="false"||n==="False"||n==="FALSE")}function Nm(n){return n==="true"||n==="True"||n==="TRUE"}function Dm(n){return Object.prototype.toString.call(n)==="[object Boolean]"}var Hu=new qt("tag:yaml.org,2002:bool",{kind:"scalar",resolve:Lm,construct:Nm,predicate:Dm,represent:{lowercase:function(n){return n?"true":"false"},uppercase:function(n){return n?"TRUE":"FALSE"},camelcase:function(n){return n?"True":"False"}},defaultStyle:"lowercase"});function Fm(n){return 48<=n&&n<=57||65<=n&&n<=70||97<=n&&n<=102}function Um(n){return 48<=n&&n<=55}function Om(n){return 48<=n&&n<=57}function Bm(n){if(n===null)return!1;var e=n.length,t=0,i=!1,r;if(!e)return!1;if(r=n[t],(r==="-"||r==="+")&&(r=n[++t]),r==="0"){if(t+1===e)return!0;if(r=n[++t],r==="b"){for(t++;t<e;t++)if(r=n[t],r!=="_"){if(r!=="0"&&r!=="1")return!1;i=!0}return i&&r!=="_"}if(r==="x"){for(t++;t<e;t++)if(r=n[t],r!=="_"){if(!Fm(n.charCodeAt(t)))return!1;i=!0}return i&&r!=="_"}if(r==="o"){for(t++;t<e;t++)if(r=n[t],r!=="_"){if(!Um(n.charCodeAt(t)))return!1;i=!0}return i&&r!=="_"}}if(r==="_")return!1;for(;t<e;t++)if(r=n[t],r!=="_"){if(!Om(n.charCodeAt(t)))return!1;i=!0}return!(!i||r==="_")}function km(n){var e=n,t=1,i;if(e.indexOf("_")!==-1&&(e=e.replace(/_/g,"")),i=e[0],(i==="-"||i==="+")&&(i==="-"&&(t=-1),e=e.slice(1),i=e[0]),e==="0")return 0;if(i==="0"){if(e[1]==="b")return t*parseInt(e.slice(2),2);if(e[1]==="x")return t*parseInt(e.slice(2),16);if(e[1]==="o")return t*parseInt(e.slice(2),8)}return t*parseInt(e,10)}function zm(n){return Object.prototype.toString.call(n)==="[object Number]"&&n%1===0&&!Bt.isNegativeZero(n)}var Gu=new qt("tag:yaml.org,2002:int",{kind:"scalar",resolve:Bm,construct:km,predicate:zm,represent:{binary:function(n){return n>=0?"0b"+n.toString(2):"-0b"+n.toString(2).slice(1)},octal:function(n){return n>=0?"0o"+n.toString(8):"-0o"+n.toString(8).slice(1)},decimal:function(n){return n.toString(10)},hexadecimal:function(n){return n>=0?"0x"+n.toString(16).toUpperCase():"-0x"+n.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),Vm=new RegExp("^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function Hm(n){return!(n===null||!Vm.test(n)||n[n.length-1]==="_")}function Gm(n){var e,t;return e=n.replace(/_/g,"").toLowerCase(),t=e[0]==="-"?-1:1,"+-".indexOf(e[0])>=0&&(e=e.slice(1)),e===".inf"?t===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:e===".nan"?NaN:t*parseFloat(e,10)}var Wm=/^[-+]?[0-9]+e/;function Xm(n,e){var t;if(isNaN(n))switch(e){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===n)switch(e){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===n)switch(e){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(Bt.isNegativeZero(n))return"-0.0";return t=n.toString(10),Wm.test(t)?t.replace("e",".e"):t}function $m(n){return Object.prototype.toString.call(n)==="[object Number]"&&(n%1!==0||Bt.isNegativeZero(n))}var Wu=new qt("tag:yaml.org,2002:float",{kind:"scalar",resolve:Hm,construct:Gm,predicate:$m,represent:Xm,defaultStyle:"lowercase"}),Xu=zu.extend({implicit:[Vu,Hu,Gu,Wu]}),$u=Xu,Yu=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),qu=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function Ym(n){return n===null?!1:Yu.exec(n)!==null||qu.exec(n)!==null}function qm(n){var e,t,i,r,s,o,a,c=0,l=null,h,d,u;if(e=Yu.exec(n),e===null&&(e=qu.exec(n)),e===null)throw new Error("Date resolve error");if(t=+e[1],i=+e[2]-1,r=+e[3],!e[4])return new Date(Date.UTC(t,i,r));if(s=+e[4],o=+e[5],a=+e[6],e[7]){for(c=e[7].slice(0,3);c.length<3;)c+="0";c=+c}return e[9]&&(h=+e[10],d=+(e[11]||0),l=(h*60+d)*6e4,e[9]==="-"&&(l=-l)),u=new Date(Date.UTC(t,i,r,s,o,a,c)),l&&u.setTime(u.getTime()-l),u}function Zm(n){return n.toISOString()}var Zu=new qt("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:Ym,construct:qm,instanceOf:Date,represent:Zm});function Jm(n){return n==="<<"||n===null}var Ju=new qt("tag:yaml.org,2002:merge",{kind:"scalar",resolve:Jm}),hc=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function Km(n){if(n===null)return!1;var e,t,i=0,r=n.length,s=hc;for(t=0;t<r;t++)if(e=s.indexOf(n.charAt(t)),!(e>64)){if(e<0)return!1;i+=6}return i%8===0}function jm(n){var e,t,i=n.replace(/[\r\n=]/g,""),r=i.length,s=hc,o=0,a=[];for(e=0;e<r;e++)e%4===0&&e&&(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)),o=o<<6|s.indexOf(i.charAt(e));return t=r%4*6,t===0?(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)):t===18?(a.push(o>>10&255),a.push(o>>2&255)):t===12&&a.push(o>>4&255),new Uint8Array(a)}function Qm(n){var e="",t=0,i,r,s=n.length,o=hc;for(i=0;i<s;i++)i%3===0&&i&&(e+=o[t>>18&63],e+=o[t>>12&63],e+=o[t>>6&63],e+=o[t&63]),t=(t<<8)+n[i];return r=s%3,r===0?(e+=o[t>>18&63],e+=o[t>>12&63],e+=o[t>>6&63],e+=o[t&63]):r===2?(e+=o[t>>10&63],e+=o[t>>4&63],e+=o[t<<2&63],e+=o[64]):r===1&&(e+=o[t>>2&63],e+=o[t<<4&63],e+=o[64],e+=o[64]),e}function e0(n){return Object.prototype.toString.call(n)==="[object Uint8Array]"}var Ku=new qt("tag:yaml.org,2002:binary",{kind:"scalar",resolve:Km,construct:jm,predicate:e0,represent:Qm}),t0=Object.prototype.hasOwnProperty,n0=Object.prototype.toString;function i0(n){if(n===null)return!0;var e=[],t,i,r,s,o,a=n;for(t=0,i=a.length;t<i;t+=1){if(r=a[t],o=!1,n0.call(r)!=="[object Object]")return!1;for(s in r)if(t0.call(r,s))if(!o)o=!0;else return!1;if(!o)return!1;if(e.indexOf(s)===-1)e.push(s);else return!1}return!0}function r0(n){return n!==null?n:[]}var ju=new qt("tag:yaml.org,2002:omap",{kind:"sequence",resolve:i0,construct:r0}),s0=Object.prototype.toString;function o0(n){if(n===null)return!0;var e,t,i,r,s,o=n;for(s=new Array(o.length),e=0,t=o.length;e<t;e+=1){if(i=o[e],s0.call(i)!=="[object Object]"||(r=Object.keys(i),r.length!==1))return!1;s[e]=[r[0],i[r[0]]]}return!0}function a0(n){if(n===null)return[];var e,t,i,r,s,o=n;for(s=new Array(o.length),e=0,t=o.length;e<t;e+=1)i=o[e],r=Object.keys(i),s[e]=[r[0],i[r[0]]];return s}var Qu=new qt("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:o0,construct:a0}),l0=Object.prototype.hasOwnProperty;function c0(n){if(n===null)return!0;var e,t=n;for(e in t)if(l0.call(t,e)&&t[e]!==null)return!1;return!0}function h0(n){return n!==null?n:{}}var ed=new qt("tag:yaml.org,2002:set",{kind:"mapping",resolve:c0,construct:h0}),uc=$u.extend({implicit:[Zu,Ju],explicit:[Ku,ju,Qu,ed]}),Pi=Object.prototype.hasOwnProperty,Co=1,td=2,nd=3,Ro=4,rc=1,u0=2,vu=3,d0=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,f0=/[\x85\u2028\u2029]/,p0=/[,\[\]\{\}]/,id=/^(?:!|!!|![a-z\-]+!)$/i,rd=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function Mu(n){return Object.prototype.toString.call(n)}function Qn(n){return n===10||n===13}function Ji(n){return n===9||n===32}function gn(n){return n===9||n===32||n===10||n===13}function xr(n){return n===44||n===91||n===93||n===123||n===125}function m0(n){var e;return 48<=n&&n<=57?n-48:(e=n|32,97<=e&&e<=102?e-97+10:-1)}function g0(n){return n===120?2:n===117?4:n===85?8:0}function _0(n){return 48<=n&&n<=57?n-48:-1}function Su(n){return n===48?"\0":n===97?"\x07":n===98?"\b":n===116||n===9?"	":n===110?`
`:n===118?"\v":n===102?"\f":n===114?"\r":n===101?"\x1B":n===32?" ":n===34?'"':n===47?"/":n===92?"\\":n===78?"\x85":n===95?"\xA0":n===76?"\u2028":n===80?"\u2029":""}function x0(n){return n<=65535?String.fromCharCode(n):String.fromCharCode((n-65536>>10)+55296,(n-65536&1023)+56320)}function sd(n,e,t){e==="__proto__"?Object.defineProperty(n,e,{configurable:!0,enumerable:!0,writable:!0,value:t}):n[e]=t}var od=new Array(256),ad=new Array(256);for(Zi=0;Zi<256;Zi++)od[Zi]=Su(Zi)?1:0,ad[Zi]=Su(Zi);var Zi;function y0(n,e){this.input=n,this.filename=e.filename||null,this.schema=e.schema||uc,this.onWarning=e.onWarning||null,this.legacy=e.legacy||!1,this.json=e.json||!1,this.listener=e.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=n.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.firstTabInLine=-1,this.documents=[]}function ld(n,e){var t={name:n.filename,buffer:n.input.slice(0,-1),position:n.position,line:n.line,column:n.position-n.lineStart};return t.snippet=bm(t),new ln(e,t)}function Xe(n,e){throw ld(n,e)}function Io(n,e){n.onWarning&&n.onWarning.call(null,ld(n,e))}var bu={YAML:function(e,t,i){var r,s,o;e.version!==null&&Xe(e,"duplication of %YAML directive"),i.length!==1&&Xe(e,"YAML directive accepts exactly one argument"),r=/^([0-9]+)\.([0-9]+)$/.exec(i[0]),r===null&&Xe(e,"ill-formed argument of the YAML directive"),s=parseInt(r[1],10),o=parseInt(r[2],10),s!==1&&Xe(e,"unacceptable YAML version of the document"),e.version=i[0],e.checkLineBreaks=o<2,o!==1&&o!==2&&Io(e,"unsupported YAML version of the document")},TAG:function(e,t,i){var r,s;i.length!==2&&Xe(e,"TAG directive accepts exactly two arguments"),r=i[0],s=i[1],id.test(r)||Xe(e,"ill-formed tag handle (first argument) of the TAG directive"),Pi.call(e.tagMap,r)&&Xe(e,'there is a previously declared suffix for "'+r+'" tag handle'),rd.test(s)||Xe(e,"ill-formed tag prefix (second argument) of the TAG directive");try{s=decodeURIComponent(s)}catch{Xe(e,"tag prefix is malformed: "+s)}e.tagMap[r]=s}};function Ii(n,e,t,i){var r,s,o,a;if(e<t){if(a=n.input.slice(e,t),i)for(r=0,s=a.length;r<s;r+=1)o=a.charCodeAt(r),o===9||32<=o&&o<=1114111||Xe(n,"expected valid JSON character");else d0.test(a)&&Xe(n,"the stream contains non-printable characters");n.result+=a}}function wu(n,e,t,i){var r,s,o,a;for(Bt.isObject(t)||Xe(n,"cannot merge mappings; the provided source object is unacceptable"),r=Object.keys(t),o=0,a=r.length;o<a;o+=1)s=r[o],Pi.call(e,s)||(sd(e,s,t[s]),i[s]=!0)}function yr(n,e,t,i,r,s,o,a,c){var l,h;if(Array.isArray(r))for(r=Array.prototype.slice.call(r),l=0,h=r.length;l<h;l+=1)Array.isArray(r[l])&&Xe(n,"nested arrays are not supported inside keys"),typeof r=="object"&&Mu(r[l])==="[object Object]"&&(r[l]="[object Object]");if(typeof r=="object"&&Mu(r)==="[object Object]"&&(r="[object Object]"),r=String(r),e===null&&(e={}),i==="tag:yaml.org,2002:merge")if(Array.isArray(s))for(l=0,h=s.length;l<h;l+=1)wu(n,e,s[l],t);else wu(n,e,s,t);else!n.json&&!Pi.call(t,r)&&Pi.call(e,r)&&(n.line=o||n.line,n.lineStart=a||n.lineStart,n.position=c||n.position,Xe(n,"duplicated mapping key")),sd(e,r,s),delete t[r];return e}function dc(n){var e;e=n.input.charCodeAt(n.position),e===10?n.position++:e===13?(n.position++,n.input.charCodeAt(n.position)===10&&n.position++):Xe(n,"a line break is expected"),n.line+=1,n.lineStart=n.position,n.firstTabInLine=-1}function Ft(n,e,t){for(var i=0,r=n.input.charCodeAt(n.position);r!==0;){for(;Ji(r);)r===9&&n.firstTabInLine===-1&&(n.firstTabInLine=n.position),r=n.input.charCodeAt(++n.position);if(e&&r===35)do r=n.input.charCodeAt(++n.position);while(r!==10&&r!==13&&r!==0);if(Qn(r))for(dc(n),r=n.input.charCodeAt(n.position),i++,n.lineIndent=0;r===32;)n.lineIndent++,r=n.input.charCodeAt(++n.position);else break}return t!==-1&&i!==0&&n.lineIndent<t&&Io(n,"deficient indentation"),i}function No(n){var e=n.position,t;return t=n.input.charCodeAt(e),!!((t===45||t===46)&&t===n.input.charCodeAt(e+1)&&t===n.input.charCodeAt(e+2)&&(e+=3,t=n.input.charCodeAt(e),t===0||gn(t)))}function fc(n,e){e===1?n.result+=" ":e>1&&(n.result+=Bt.repeat(`
`,e-1))}function v0(n,e,t){var i,r,s,o,a,c,l,h,d=n.kind,u=n.result,f;if(f=n.input.charCodeAt(n.position),gn(f)||xr(f)||f===35||f===38||f===42||f===33||f===124||f===62||f===39||f===34||f===37||f===64||f===96||(f===63||f===45)&&(r=n.input.charCodeAt(n.position+1),gn(r)||t&&xr(r)))return!1;for(n.kind="scalar",n.result="",s=o=n.position,a=!1;f!==0;){if(f===58){if(r=n.input.charCodeAt(n.position+1),gn(r)||t&&xr(r))break}else if(f===35){if(i=n.input.charCodeAt(n.position-1),gn(i))break}else{if(n.position===n.lineStart&&No(n)||t&&xr(f))break;if(Qn(f))if(c=n.line,l=n.lineStart,h=n.lineIndent,Ft(n,!1,-1),n.lineIndent>=e){a=!0,f=n.input.charCodeAt(n.position);continue}else{n.position=o,n.line=c,n.lineStart=l,n.lineIndent=h;break}}a&&(Ii(n,s,o,!1),fc(n,n.line-c),s=o=n.position,a=!1),Ji(f)||(o=n.position+1),f=n.input.charCodeAt(++n.position)}return Ii(n,s,o,!1),n.result?!0:(n.kind=d,n.result=u,!1)}function M0(n,e){var t,i,r;if(t=n.input.charCodeAt(n.position),t!==39)return!1;for(n.kind="scalar",n.result="",n.position++,i=r=n.position;(t=n.input.charCodeAt(n.position))!==0;)if(t===39)if(Ii(n,i,n.position,!0),t=n.input.charCodeAt(++n.position),t===39)i=n.position,n.position++,r=n.position;else return!0;else Qn(t)?(Ii(n,i,r,!0),fc(n,Ft(n,!1,e)),i=r=n.position):n.position===n.lineStart&&No(n)?Xe(n,"unexpected end of the document within a single quoted scalar"):(n.position++,r=n.position);Xe(n,"unexpected end of the stream within a single quoted scalar")}function S0(n,e){var t,i,r,s,o,a;if(a=n.input.charCodeAt(n.position),a!==34)return!1;for(n.kind="scalar",n.result="",n.position++,t=i=n.position;(a=n.input.charCodeAt(n.position))!==0;){if(a===34)return Ii(n,t,n.position,!0),n.position++,!0;if(a===92){if(Ii(n,t,n.position,!0),a=n.input.charCodeAt(++n.position),Qn(a))Ft(n,!1,e);else if(a<256&&od[a])n.result+=ad[a],n.position++;else if((o=g0(a))>0){for(r=o,s=0;r>0;r--)a=n.input.charCodeAt(++n.position),(o=m0(a))>=0?s=(s<<4)+o:Xe(n,"expected hexadecimal character");n.result+=x0(s),n.position++}else Xe(n,"unknown escape sequence");t=i=n.position}else Qn(a)?(Ii(n,t,i,!0),fc(n,Ft(n,!1,e)),t=i=n.position):n.position===n.lineStart&&No(n)?Xe(n,"unexpected end of the document within a double quoted scalar"):(n.position++,i=n.position)}Xe(n,"unexpected end of the stream within a double quoted scalar")}function b0(n,e){var t=!0,i,r,s,o=n.tag,a,c=n.anchor,l,h,d,u,f,g=Object.create(null),_,p,m,E;if(E=n.input.charCodeAt(n.position),E===91)h=93,f=!1,a=[];else if(E===123)h=125,f=!0,a={};else return!1;for(n.anchor!==null&&(n.anchorMap[n.anchor]=a),E=n.input.charCodeAt(++n.position);E!==0;){if(Ft(n,!0,e),E=n.input.charCodeAt(n.position),E===h)return n.position++,n.tag=o,n.anchor=c,n.kind=f?"mapping":"sequence",n.result=a,!0;t?E===44&&Xe(n,"expected the node content, but found ','"):Xe(n,"missed comma between flow collection entries"),p=_=m=null,d=u=!1,E===63&&(l=n.input.charCodeAt(n.position+1),gn(l)&&(d=u=!0,n.position++,Ft(n,!0,e))),i=n.line,r=n.lineStart,s=n.position,vr(n,e,Co,!1,!0),p=n.tag,_=n.result,Ft(n,!0,e),E=n.input.charCodeAt(n.position),(u||n.line===i)&&E===58&&(d=!0,E=n.input.charCodeAt(++n.position),Ft(n,!0,e),vr(n,e,Co,!1,!0),m=n.result),f?yr(n,a,g,p,_,m,i,r,s):d?a.push(yr(n,null,g,p,_,m,i,r,s)):a.push(_),Ft(n,!0,e),E=n.input.charCodeAt(n.position),E===44?(t=!0,E=n.input.charCodeAt(++n.position)):t=!1}Xe(n,"unexpected end of the stream within a flow collection")}function w0(n,e){var t,i,r=rc,s=!1,o=!1,a=e,c=0,l=!1,h,d;if(d=n.input.charCodeAt(n.position),d===124)i=!1;else if(d===62)i=!0;else return!1;for(n.kind="scalar",n.result="";d!==0;)if(d=n.input.charCodeAt(++n.position),d===43||d===45)rc===r?r=d===43?vu:u0:Xe(n,"repeat of a chomping mode identifier");else if((h=_0(d))>=0)h===0?Xe(n,"bad explicit indentation width of a block scalar; it cannot be less than one"):o?Xe(n,"repeat of an indentation width identifier"):(a=e+h-1,o=!0);else break;if(Ji(d)){do d=n.input.charCodeAt(++n.position);while(Ji(d));if(d===35)do d=n.input.charCodeAt(++n.position);while(!Qn(d)&&d!==0)}for(;d!==0;){for(dc(n),n.lineIndent=0,d=n.input.charCodeAt(n.position);(!o||n.lineIndent<a)&&d===32;)n.lineIndent++,d=n.input.charCodeAt(++n.position);if(!o&&n.lineIndent>a&&(a=n.lineIndent),Qn(d)){c++;continue}if(n.lineIndent<a){r===vu?n.result+=Bt.repeat(`
`,s?1+c:c):r===rc&&s&&(n.result+=`
`);break}for(i?Ji(d)?(l=!0,n.result+=Bt.repeat(`
`,s?1+c:c)):l?(l=!1,n.result+=Bt.repeat(`
`,c+1)):c===0?s&&(n.result+=" "):n.result+=Bt.repeat(`
`,c):n.result+=Bt.repeat(`
`,s?1+c:c),s=!0,o=!0,c=0,t=n.position;!Qn(d)&&d!==0;)d=n.input.charCodeAt(++n.position);Ii(n,t,n.position,!1)}return!0}function Eu(n,e){var t,i=n.tag,r=n.anchor,s=[],o,a=!1,c;if(n.firstTabInLine!==-1)return!1;for(n.anchor!==null&&(n.anchorMap[n.anchor]=s),c=n.input.charCodeAt(n.position);c!==0&&(n.firstTabInLine!==-1&&(n.position=n.firstTabInLine,Xe(n,"tab characters must not be used in indentation")),!(c!==45||(o=n.input.charCodeAt(n.position+1),!gn(o))));){if(a=!0,n.position++,Ft(n,!0,-1)&&n.lineIndent<=e){s.push(null),c=n.input.charCodeAt(n.position);continue}if(t=n.line,vr(n,e,nd,!1,!0),s.push(n.result),Ft(n,!0,-1),c=n.input.charCodeAt(n.position),(n.line===t||n.lineIndent>e)&&c!==0)Xe(n,"bad indentation of a sequence entry");else if(n.lineIndent<e)break}return a?(n.tag=i,n.anchor=r,n.kind="sequence",n.result=s,!0):!1}function E0(n,e,t){var i,r,s,o,a,c,l=n.tag,h=n.anchor,d={},u=Object.create(null),f=null,g=null,_=null,p=!1,m=!1,E;if(n.firstTabInLine!==-1)return!1;for(n.anchor!==null&&(n.anchorMap[n.anchor]=d),E=n.input.charCodeAt(n.position);E!==0;){if(!p&&n.firstTabInLine!==-1&&(n.position=n.firstTabInLine,Xe(n,"tab characters must not be used in indentation")),i=n.input.charCodeAt(n.position+1),s=n.line,(E===63||E===58)&&gn(i))E===63?(p&&(yr(n,d,u,f,g,null,o,a,c),f=g=_=null),m=!0,p=!0,r=!0):p?(p=!1,r=!0):Xe(n,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),n.position+=1,E=i;else{if(o=n.line,a=n.lineStart,c=n.position,!vr(n,t,td,!1,!0))break;if(n.line===s){for(E=n.input.charCodeAt(n.position);Ji(E);)E=n.input.charCodeAt(++n.position);if(E===58)E=n.input.charCodeAt(++n.position),gn(E)||Xe(n,"a whitespace character is expected after the key-value separator within a block mapping"),p&&(yr(n,d,u,f,g,null,o,a,c),f=g=_=null),m=!0,p=!1,r=!1,f=n.tag,g=n.result;else if(m)Xe(n,"can not read an implicit mapping pair; a colon is missed");else return n.tag=l,n.anchor=h,!0}else if(m)Xe(n,"can not read a block mapping entry; a multiline key may not be an implicit key");else return n.tag=l,n.anchor=h,!0}if((n.line===s||n.lineIndent>e)&&(p&&(o=n.line,a=n.lineStart,c=n.position),vr(n,e,Ro,!0,r)&&(p?g=n.result:_=n.result),p||(yr(n,d,u,f,g,_,o,a,c),f=g=_=null),Ft(n,!0,-1),E=n.input.charCodeAt(n.position)),(n.line===s||n.lineIndent>e)&&E!==0)Xe(n,"bad indentation of a mapping entry");else if(n.lineIndent<e)break}return p&&yr(n,d,u,f,g,null,o,a,c),m&&(n.tag=l,n.anchor=h,n.kind="mapping",n.result=d),m}function A0(n){var e,t=!1,i=!1,r,s,o;if(o=n.input.charCodeAt(n.position),o!==33)return!1;if(n.tag!==null&&Xe(n,"duplication of a tag property"),o=n.input.charCodeAt(++n.position),o===60?(t=!0,o=n.input.charCodeAt(++n.position)):o===33?(i=!0,r="!!",o=n.input.charCodeAt(++n.position)):r="!",e=n.position,t){do o=n.input.charCodeAt(++n.position);while(o!==0&&o!==62);n.position<n.length?(s=n.input.slice(e,n.position),o=n.input.charCodeAt(++n.position)):Xe(n,"unexpected end of the stream within a verbatim tag")}else{for(;o!==0&&!gn(o);)o===33&&(i?Xe(n,"tag suffix cannot contain exclamation marks"):(r=n.input.slice(e-1,n.position+1),id.test(r)||Xe(n,"named tag handle cannot contain such characters"),i=!0,e=n.position+1)),o=n.input.charCodeAt(++n.position);s=n.input.slice(e,n.position),p0.test(s)&&Xe(n,"tag suffix cannot contain flow indicator characters")}s&&!rd.test(s)&&Xe(n,"tag name cannot contain such characters: "+s);try{s=decodeURIComponent(s)}catch{Xe(n,"tag name is malformed: "+s)}return t?n.tag=s:Pi.call(n.tagMap,r)?n.tag=n.tagMap[r]+s:r==="!"?n.tag="!"+s:r==="!!"?n.tag="tag:yaml.org,2002:"+s:Xe(n,'undeclared tag handle "'+r+'"'),!0}function T0(n){var e,t;if(t=n.input.charCodeAt(n.position),t!==38)return!1;for(n.anchor!==null&&Xe(n,"duplication of an anchor property"),t=n.input.charCodeAt(++n.position),e=n.position;t!==0&&!gn(t)&&!xr(t);)t=n.input.charCodeAt(++n.position);return n.position===e&&Xe(n,"name of an anchor node must contain at least one character"),n.anchor=n.input.slice(e,n.position),!0}function C0(n){var e,t,i;if(i=n.input.charCodeAt(n.position),i!==42)return!1;for(i=n.input.charCodeAt(++n.position),e=n.position;i!==0&&!gn(i)&&!xr(i);)i=n.input.charCodeAt(++n.position);return n.position===e&&Xe(n,"name of an alias node must contain at least one character"),t=n.input.slice(e,n.position),Pi.call(n.anchorMap,t)||Xe(n,'unidentified alias "'+t+'"'),n.result=n.anchorMap[t],Ft(n,!0,-1),!0}function vr(n,e,t,i,r){var s,o,a,c=1,l=!1,h=!1,d,u,f,g,_,p;if(n.listener!==null&&n.listener("open",n),n.tag=null,n.anchor=null,n.kind=null,n.result=null,s=o=a=Ro===t||nd===t,i&&Ft(n,!0,-1)&&(l=!0,n.lineIndent>e?c=1:n.lineIndent===e?c=0:n.lineIndent<e&&(c=-1)),c===1)for(;A0(n)||T0(n);)Ft(n,!0,-1)?(l=!0,a=s,n.lineIndent>e?c=1:n.lineIndent===e?c=0:n.lineIndent<e&&(c=-1)):a=!1;if(a&&(a=l||r),(c===1||Ro===t)&&(Co===t||td===t?_=e:_=e+1,p=n.position-n.lineStart,c===1?a&&(Eu(n,p)||E0(n,p,_))||b0(n,_)?h=!0:(o&&w0(n,_)||M0(n,_)||S0(n,_)?h=!0:C0(n)?(h=!0,(n.tag!==null||n.anchor!==null)&&Xe(n,"alias node should not have any properties")):v0(n,_,Co===t)&&(h=!0,n.tag===null&&(n.tag="?")),n.anchor!==null&&(n.anchorMap[n.anchor]=n.result)):c===0&&(h=a&&Eu(n,p))),n.tag===null)n.anchor!==null&&(n.anchorMap[n.anchor]=n.result);else if(n.tag==="?"){for(n.result!==null&&n.kind!=="scalar"&&Xe(n,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+n.kind+'"'),d=0,u=n.implicitTypes.length;d<u;d+=1)if(g=n.implicitTypes[d],g.resolve(n.result)){n.result=g.construct(n.result),n.tag=g.tag,n.anchor!==null&&(n.anchorMap[n.anchor]=n.result);break}}else if(n.tag!=="!"){if(Pi.call(n.typeMap[n.kind||"fallback"],n.tag))g=n.typeMap[n.kind||"fallback"][n.tag];else for(g=null,f=n.typeMap.multi[n.kind||"fallback"],d=0,u=f.length;d<u;d+=1)if(n.tag.slice(0,f[d].tag.length)===f[d].tag){g=f[d];break}g||Xe(n,"unknown tag !<"+n.tag+">"),n.result!==null&&g.kind!==n.kind&&Xe(n,"unacceptable node kind for !<"+n.tag+'> tag; it should be "'+g.kind+'", not "'+n.kind+'"'),g.resolve(n.result,n.tag)?(n.result=g.construct(n.result,n.tag),n.anchor!==null&&(n.anchorMap[n.anchor]=n.result)):Xe(n,"cannot resolve a node with !<"+n.tag+"> explicit tag")}return n.listener!==null&&n.listener("close",n),n.tag!==null||n.anchor!==null||h}function R0(n){var e=n.position,t,i,r,s=!1,o;for(n.version=null,n.checkLineBreaks=n.legacy,n.tagMap=Object.create(null),n.anchorMap=Object.create(null);(o=n.input.charCodeAt(n.position))!==0&&(Ft(n,!0,-1),o=n.input.charCodeAt(n.position),!(n.lineIndent>0||o!==37));){for(s=!0,o=n.input.charCodeAt(++n.position),t=n.position;o!==0&&!gn(o);)o=n.input.charCodeAt(++n.position);for(i=n.input.slice(t,n.position),r=[],i.length<1&&Xe(n,"directive name must not be less than one character in length");o!==0;){for(;Ji(o);)o=n.input.charCodeAt(++n.position);if(o===35){do o=n.input.charCodeAt(++n.position);while(o!==0&&!Qn(o));break}if(Qn(o))break;for(t=n.position;o!==0&&!gn(o);)o=n.input.charCodeAt(++n.position);r.push(n.input.slice(t,n.position))}o!==0&&dc(n),Pi.call(bu,i)?bu[i](n,i,r):Io(n,'unknown document directive "'+i+'"')}if(Ft(n,!0,-1),n.lineIndent===0&&n.input.charCodeAt(n.position)===45&&n.input.charCodeAt(n.position+1)===45&&n.input.charCodeAt(n.position+2)===45?(n.position+=3,Ft(n,!0,-1)):s&&Xe(n,"directives end mark is expected"),vr(n,n.lineIndent-1,Ro,!1,!0),Ft(n,!0,-1),n.checkLineBreaks&&f0.test(n.input.slice(e,n.position))&&Io(n,"non-ASCII line breaks are interpreted as content"),n.documents.push(n.result),n.position===n.lineStart&&No(n)){n.input.charCodeAt(n.position)===46&&(n.position+=3,Ft(n,!0,-1));return}if(n.position<n.length-1)Xe(n,"end of the stream or a document separator is expected");else return}function cd(n,e){n=String(n),e=e||{},n.length!==0&&(n.charCodeAt(n.length-1)!==10&&n.charCodeAt(n.length-1)!==13&&(n+=`
`),n.charCodeAt(0)===65279&&(n=n.slice(1)));var t=new y0(n,e),i=n.indexOf("\0");for(i!==-1&&(t.position=i,Xe(t,"null byte is not allowed in input")),t.input+="\0";t.input.charCodeAt(t.position)===32;)t.lineIndent+=1,t.position+=1;for(;t.position<t.length-1;)R0(t);return t.documents}function I0(n,e,t){e!==null&&typeof e=="object"&&typeof t>"u"&&(t=e,e=null);var i=cd(n,t);if(typeof e!="function")return i;for(var r=0,s=i.length;r<s;r+=1)e(i[r])}function P0(n,e){var t=cd(n,e);if(t.length!==0){if(t.length===1)return t[0];throw new ln("expected a single document in the stream, but found more")}}var L0=I0,N0=P0,hd={loadAll:L0,load:N0},ud=Object.prototype.toString,dd=Object.prototype.hasOwnProperty,pc=65279,D0=9,Ms=10,F0=13,U0=32,O0=33,B0=34,oc=35,k0=37,z0=38,V0=39,H0=42,fd=44,G0=45,Po=58,W0=61,X0=62,$0=63,Y0=64,pd=91,md=93,q0=96,gd=123,Z0=124,_d=125,tn={};tn[0]="\\0";tn[7]="\\a";tn[8]="\\b";tn[9]="\\t";tn[10]="\\n";tn[11]="\\v";tn[12]="\\f";tn[13]="\\r";tn[27]="\\e";tn[34]='\\"';tn[92]="\\\\";tn[133]="\\N";tn[160]="\\_";tn[8232]="\\L";tn[8233]="\\P";var J0=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],K0=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function j0(n,e){var t,i,r,s,o,a,c;if(e===null)return{};for(t={},i=Object.keys(e),r=0,s=i.length;r<s;r+=1)o=i[r],a=String(e[o]),o.slice(0,2)==="!!"&&(o="tag:yaml.org,2002:"+o.slice(2)),c=n.compiledTypeMap.fallback[o],c&&dd.call(c.styleAliases,a)&&(a=c.styleAliases[a]),t[o]=a;return t}function Q0(n){var e,t,i;if(e=n.toString(16).toUpperCase(),n<=255)t="x",i=2;else if(n<=65535)t="u",i=4;else if(n<=4294967295)t="U",i=8;else throw new ln("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+t+Bt.repeat("0",i-e.length)+e}var eg=1,Ss=2;function tg(n){this.schema=n.schema||uc,this.indent=Math.max(1,n.indent||2),this.noArrayIndent=n.noArrayIndent||!1,this.skipInvalid=n.skipInvalid||!1,this.flowLevel=Bt.isNothing(n.flowLevel)?-1:n.flowLevel,this.styleMap=j0(this.schema,n.styles||null),this.sortKeys=n.sortKeys||!1,this.lineWidth=n.lineWidth||80,this.noRefs=n.noRefs||!1,this.noCompatMode=n.noCompatMode||!1,this.condenseFlow=n.condenseFlow||!1,this.quotingType=n.quotingType==='"'?Ss:eg,this.forceQuotes=n.forceQuotes||!1,this.replacer=typeof n.replacer=="function"?n.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function Au(n,e){for(var t=Bt.repeat(" ",e),i=0,r=-1,s="",o,a=n.length;i<a;)r=n.indexOf(`
`,i),r===-1?(o=n.slice(i),i=a):(o=n.slice(i,r+1),i=r+1),o.length&&o!==`
`&&(s+=t),s+=o;return s}function ac(n,e){return`
`+Bt.repeat(" ",n.indent*e)}function ng(n,e){var t,i,r;for(t=0,i=n.implicitTypes.length;t<i;t+=1)if(r=n.implicitTypes[t],r.resolve(e))return!0;return!1}function Lo(n){return n===U0||n===D0}function bs(n){return 32<=n&&n<=126||161<=n&&n<=55295&&n!==8232&&n!==8233||57344<=n&&n<=65533&&n!==pc||65536<=n&&n<=1114111}function Tu(n){return bs(n)&&n!==pc&&n!==F0&&n!==Ms}function Cu(n,e,t){var i=Tu(n),r=i&&!Lo(n);return(t?i:i&&n!==fd&&n!==pd&&n!==md&&n!==gd&&n!==_d)&&n!==oc&&!(e===Po&&!r)||Tu(e)&&!Lo(e)&&n===oc||e===Po&&r}function ig(n){return bs(n)&&n!==pc&&!Lo(n)&&n!==G0&&n!==$0&&n!==Po&&n!==fd&&n!==pd&&n!==md&&n!==gd&&n!==_d&&n!==oc&&n!==z0&&n!==H0&&n!==O0&&n!==Z0&&n!==W0&&n!==X0&&n!==V0&&n!==B0&&n!==k0&&n!==Y0&&n!==q0}function rg(n){return!Lo(n)&&n!==Po}function ys(n,e){var t=n.charCodeAt(e),i;return t>=55296&&t<=56319&&e+1<n.length&&(i=n.charCodeAt(e+1),i>=56320&&i<=57343)?(t-55296)*1024+i-56320+65536:t}function xd(n){var e=/^\n* /;return e.test(n)}var yd=1,lc=2,vd=3,Md=4,_r=5;function sg(n,e,t,i,r,s,o,a){var c,l=0,h=null,d=!1,u=!1,f=i!==-1,g=-1,_=ig(ys(n,0))&&rg(ys(n,n.length-1));if(e||o)for(c=0;c<n.length;l>=65536?c+=2:c++){if(l=ys(n,c),!bs(l))return _r;_=_&&Cu(l,h,a),h=l}else{for(c=0;c<n.length;l>=65536?c+=2:c++){if(l=ys(n,c),l===Ms)d=!0,f&&(u=u||c-g-1>i&&n[g+1]!==" ",g=c);else if(!bs(l))return _r;_=_&&Cu(l,h,a),h=l}u=u||f&&c-g-1>i&&n[g+1]!==" "}return!d&&!u?_&&!o&&!r(n)?yd:s===Ss?_r:lc:t>9&&xd(n)?_r:o?s===Ss?_r:lc:u?Md:vd}function og(n,e,t,i,r){n.dump=(function(){if(e.length===0)return n.quotingType===Ss?'""':"''";if(!n.noCompatMode&&(J0.indexOf(e)!==-1||K0.test(e)))return n.quotingType===Ss?'"'+e+'"':"'"+e+"'";var s=n.indent*Math.max(1,t),o=n.lineWidth===-1?-1:Math.max(Math.min(n.lineWidth,40),n.lineWidth-s),a=i||n.flowLevel>-1&&t>=n.flowLevel;function c(l){return ng(n,l)}switch(sg(e,a,n.indent,o,c,n.quotingType,n.forceQuotes&&!i,r)){case yd:return e;case lc:return"'"+e.replace(/'/g,"''")+"'";case vd:return"|"+Ru(e,n.indent)+Iu(Au(e,s));case Md:return">"+Ru(e,n.indent)+Iu(Au(ag(e,o),s));case _r:return'"'+lg(e)+'"';default:throw new ln("impossible error: invalid scalar style")}})()}function Ru(n,e){var t=xd(n)?String(e):"",i=n[n.length-1]===`
`,r=i&&(n[n.length-2]===`
`||n===`
`),s=r?"+":i?"":"-";return t+s+`
`}function Iu(n){return n[n.length-1]===`
`?n.slice(0,-1):n}function ag(n,e){for(var t=/(\n+)([^\n]*)/g,i=(function(){var l=n.indexOf(`
`);return l=l!==-1?l:n.length,t.lastIndex=l,Pu(n.slice(0,l),e)})(),r=n[0]===`
`||n[0]===" ",s,o;o=t.exec(n);){var a=o[1],c=o[2];s=c[0]===" ",i+=a+(!r&&!s&&c!==""?`
`:"")+Pu(c,e),r=s}return i}function Pu(n,e){if(n===""||n[0]===" ")return n;for(var t=/ [^ ]/g,i,r=0,s,o=0,a=0,c="";i=t.exec(n);)a=i.index,a-r>e&&(s=o>r?o:a,c+=`
`+n.slice(r,s),r=s+1),o=a;return c+=`
`,n.length-r>e&&o>r?c+=n.slice(r,o)+`
`+n.slice(o+1):c+=n.slice(r),c.slice(1)}function lg(n){for(var e="",t=0,i,r=0;r<n.length;t>=65536?r+=2:r++)t=ys(n,r),i=tn[t],!i&&bs(t)?(e+=n[r],t>=65536&&(e+=n[r+1])):e+=i||Q0(t);return e}function cg(n,e,t){var i="",r=n.tag,s,o,a;for(s=0,o=t.length;s<o;s+=1)a=t[s],n.replacer&&(a=n.replacer.call(t,String(s),a)),(fi(n,e,a,!1,!1)||typeof a>"u"&&fi(n,e,null,!1,!1))&&(i!==""&&(i+=","+(n.condenseFlow?"":" ")),i+=n.dump);n.tag=r,n.dump="["+i+"]"}function Lu(n,e,t,i){var r="",s=n.tag,o,a,c;for(o=0,a=t.length;o<a;o+=1)c=t[o],n.replacer&&(c=n.replacer.call(t,String(o),c)),(fi(n,e+1,c,!0,!0,!1,!0)||typeof c>"u"&&fi(n,e+1,null,!0,!0,!1,!0))&&((!i||r!=="")&&(r+=ac(n,e)),n.dump&&Ms===n.dump.charCodeAt(0)?r+="-":r+="- ",r+=n.dump);n.tag=s,n.dump=r||"[]"}function hg(n,e,t){var i="",r=n.tag,s=Object.keys(t),o,a,c,l,h;for(o=0,a=s.length;o<a;o+=1)h="",i!==""&&(h+=", "),n.condenseFlow&&(h+='"'),c=s[o],l=t[c],n.replacer&&(l=n.replacer.call(t,c,l)),fi(n,e,c,!1,!1)&&(n.dump.length>1024&&(h+="? "),h+=n.dump+(n.condenseFlow?'"':"")+":"+(n.condenseFlow?"":" "),fi(n,e,l,!1,!1)&&(h+=n.dump,i+=h));n.tag=r,n.dump="{"+i+"}"}function ug(n,e,t,i){var r="",s=n.tag,o=Object.keys(t),a,c,l,h,d,u;if(n.sortKeys===!0)o.sort();else if(typeof n.sortKeys=="function")o.sort(n.sortKeys);else if(n.sortKeys)throw new ln("sortKeys must be a boolean or a function");for(a=0,c=o.length;a<c;a+=1)u="",(!i||r!=="")&&(u+=ac(n,e)),l=o[a],h=t[l],n.replacer&&(h=n.replacer.call(t,l,h)),fi(n,e+1,l,!0,!0,!0)&&(d=n.tag!==null&&n.tag!=="?"||n.dump&&n.dump.length>1024,d&&(n.dump&&Ms===n.dump.charCodeAt(0)?u+="?":u+="? "),u+=n.dump,d&&(u+=ac(n,e)),fi(n,e+1,h,!0,d)&&(n.dump&&Ms===n.dump.charCodeAt(0)?u+=":":u+=": ",u+=n.dump,r+=u));n.tag=s,n.dump=r||"{}"}function Nu(n,e,t){var i,r,s,o,a,c;for(r=t?n.explicitTypes:n.implicitTypes,s=0,o=r.length;s<o;s+=1)if(a=r[s],(a.instanceOf||a.predicate)&&(!a.instanceOf||typeof e=="object"&&e instanceof a.instanceOf)&&(!a.predicate||a.predicate(e))){if(t?a.multi&&a.representName?n.tag=a.representName(e):n.tag=a.tag:n.tag="?",a.represent){if(c=n.styleMap[a.tag]||a.defaultStyle,ud.call(a.represent)==="[object Function]")i=a.represent(e,c);else if(dd.call(a.represent,c))i=a.represent[c](e,c);else throw new ln("!<"+a.tag+'> tag resolver accepts not "'+c+'" style');n.dump=i}return!0}return!1}function fi(n,e,t,i,r,s,o){n.tag=null,n.dump=t,Nu(n,t,!1)||Nu(n,t,!0);var a=ud.call(n.dump),c=i,l;i&&(i=n.flowLevel<0||n.flowLevel>e);var h=a==="[object Object]"||a==="[object Array]",d,u;if(h&&(d=n.duplicates.indexOf(t),u=d!==-1),(n.tag!==null&&n.tag!=="?"||u||n.indent!==2&&e>0)&&(r=!1),u&&n.usedDuplicates[d])n.dump="*ref_"+d;else{if(h&&u&&!n.usedDuplicates[d]&&(n.usedDuplicates[d]=!0),a==="[object Object]")i&&Object.keys(n.dump).length!==0?(ug(n,e,n.dump,r),u&&(n.dump="&ref_"+d+n.dump)):(hg(n,e,n.dump),u&&(n.dump="&ref_"+d+" "+n.dump));else if(a==="[object Array]")i&&n.dump.length!==0?(n.noArrayIndent&&!o&&e>0?Lu(n,e-1,n.dump,r):Lu(n,e,n.dump,r),u&&(n.dump="&ref_"+d+n.dump)):(cg(n,e,n.dump),u&&(n.dump="&ref_"+d+" "+n.dump));else if(a==="[object String]")n.tag!=="?"&&og(n,n.dump,e,s,c);else{if(a==="[object Undefined]")return!1;if(n.skipInvalid)return!1;throw new ln("unacceptable kind of an object to dump "+a)}n.tag!==null&&n.tag!=="?"&&(l=encodeURI(n.tag[0]==="!"?n.tag.slice(1):n.tag).replace(/!/g,"%21"),n.tag[0]==="!"?l="!"+l:l.slice(0,18)==="tag:yaml.org,2002:"?l="!!"+l.slice(18):l="!<"+l+">",n.dump=l+" "+n.dump)}return!0}function dg(n,e){var t=[],i=[],r,s;for(cc(n,t,i),r=0,s=i.length;r<s;r+=1)e.duplicates.push(t[i[r]]);e.usedDuplicates=new Array(s)}function cc(n,e,t){var i,r,s;if(n!==null&&typeof n=="object")if(r=e.indexOf(n),r!==-1)t.indexOf(r)===-1&&t.push(r);else if(e.push(n),Array.isArray(n))for(r=0,s=n.length;r<s;r+=1)cc(n[r],e,t);else for(i=Object.keys(n),r=0,s=i.length;r<s;r+=1)cc(n[i[r]],e,t)}function fg(n,e){e=e||{};var t=new tg(e);t.noRefs||dg(n,t);var i=n;return t.replacer&&(i=t.replacer.call({"":i},"",i)),fi(t,0,i,!0,!0)?t.dump+`
`:""}var pg=fg,mg={dump:pg};function mc(n,e){return function(){throw new Error("Function yaml."+n+" is removed in js-yaml 4. Use yaml."+e+" instead, which is now safe by default.")}}var gg=qt,_g=Uu,xg=zu,yg=Xu,vg=$u,Mg=uc,Sg=hd.load,bg=hd.loadAll,wg=mg.dump,Eg=ln,Ag={binary:Ku,float:Wu,map:ku,null:Vu,pairs:Qu,set:ed,timestamp:Zu,bool:Hu,int:Gu,merge:Ju,omap:ju,seq:Bu,str:Ou},Tg=mc("safeLoad","load"),Cg=mc("safeLoadAll","loadAll"),Rg=mc("safeDump","dump"),ws={Type:gg,Schema:_g,FAILSAFE_SCHEMA:xg,JSON_SCHEMA:yg,CORE_SCHEMA:vg,DEFAULT_SCHEMA:Mg,load:Sg,loadAll:bg,dump:wg,YAMLException:Eg,types:Ag,safeLoad:Tg,safeLoadAll:Cg,safeDump:Rg};function Ig(n,e={}){if(typeof n!="string")throw new Error("YAML input must be a string.");let t=new TextEncoder().encode(n).length,i=e.maxBytes??gt.maxFileBytes;if(t>i)throw new Error(`YAML file size (${t} bytes) exceeds limit (${i} bytes).`);let r;try{r=ws.load(n,{schema:ws.JSON_SCHEMA})}catch(c){throw new Error(`Invalid YAML syntax: ${c.message}`)}if(!r||typeof r!="object"||Array.isArray(r))throw new Error("YAML document must represent a floor plan object.");let s=xs(r),o=e.migrateLegacy!==!1?Ao(s):s,a=vn(o);return{plan:o,validation:a}}function Sd(n){return ws.dump(n,{schema:ws.JSON_SCHEMA,noRefs:!0,sortKeys:!1,lineWidth:100,indent:2})}function Pg(n,e={}){if(typeof n!="string")throw new Error("Plan input must be a string.");if(n.trimStart().startsWith("{"))try{return{format:"json",..._u(n,e)}}catch(i){if(!(i instanceof SyntaxError))throw i}return{format:"yaml",...Ig(n,e)}}async function bd(n,e={}){let t=e.maxBytes??gt.maxFileBytes;if(n.size>t)throw new Error(`Plan file size (${n.size} bytes) exceeds limit (${t} bytes).`);return Pg(await n.text(),e)}var sf=0,th=1,of=2;var ir=1,af=2,ts=3,oi=0,dn=1,ai=2,li=0,ns=1,nh=2,ih=3,rh=4,lf=5;var rr=100,cf=101,hf=102,uf=103,df=104,ff=200,pf=201,mf=202,gf=203,sh=204,oh=205,_f=206,xf=207,yf=208,vf=209,Mf=210,Sf=211,bf=212,wf=213,Ef=214,la=0,ca=1,ha=2,Or=3,ua=4,da=5,fa=6,pa=7,ah=0,Af=1,Tf=2,Wn=0,lh=1,ch=2,hh=3,lo=4,uh=5,dh=6,fh=7;var ph=300,Gi=301,sr=302,Xa=303,$a=304,co=306,Br=1e3,ti=1001,ma=1002,Xt=1003,Cf=1004;var ho=1005;var Kt=1006,Ya=1007;var Wi=1008;var yn=1009,mh=1010,gh=1011,is=1012,qa=1013,Xn=1014,$n=1015,Yn=1016,Za=1017,Ja=1018,rs=1020,_h=35902,xh=35899,yh=1021,vh=1022,Dn=1023,ni=1026,Xi=1027,Mh=1028,Ka=1029,$i=1030,ja=1031;var Qa=1033,uo=33776,fo=33777,po=33778,mo=33779,el=35840,tl=35841,nl=35842,il=35843,rl=36196,sl=37492,ol=37496,al=37488,ll=37489,go=37490,cl=37491,hl=37808,ul=37809,dl=37810,fl=37811,pl=37812,ml=37813,gl=37814,_l=37815,xl=37816,yl=37817,vl=37818,Ml=37819,Sl=37820,bl=37821,wl=36492,El=36494,Al=36495,Tl=36283,Cl=36284,_o=36285,Rl=36286;var Ds=2300,ga=2301,oa=2302,Hc=2303,Gc=2400,Wc=2401,Xc=2402;var Rf=3200;var Il=0,If=1,qn="",Zt="srgb",Fs="srgb-linear",Us="linear",vt="srgb";var aa=7680;var Pf=519,Lf=512,Nf=513,Df=514,Pl=515,Ff=516,Uf=517,Ll=518,Of=519,Bf=35044;var Sh="300 es",Vn=2e3,kr=2001;function Lg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ng(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Os(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kf(){let n=Os("canvas");return n.style.display="block",n}var wd={},zr=null;function bh(...n){let e="THREE."+n.shift();zr?zr("log",e,...n):console.log(e,...n)}function zf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=zf(n);let e="THREE."+n.shift();if(zr)zr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=zf(n);let e="THREE."+n.shift();if(zr)zr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function tr(...n){let e=n.join(" ");e in wd||(wd[e]=!0,Je(...n))}function Vf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Hf={[la]:ca,[ha]:fa,[ua]:pa,[Or]:da,[ca]:la,[fa]:ha,[pa]:ua,[da]:Or},ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ed=1234567,Fr=Math.PI/180,Vr=180/Math.PI;function or(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function wh(n,e){return(n%e+e)%e}function Dg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Fg(n,e,t){return n!==e?(t-n)/(e-n):0}function Ps(n,e,t){return(1-t)*n+t*e}function Ug(n,e,t,i){return Ps(n,e,1-Math.exp(-t*i))}function Og(n,e=1){return e-Math.abs(wh(n,e*2)-e)}function Bg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function kg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function zg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Vg(n,e){return n+Math.random()*(e-n)}function Hg(n){return n*(.5-Math.random())}function Gg(n){n!==void 0&&(Ed=n);let e=Ed+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wg(n){return n*Fr}function Xg(n){return n*Vr}function $g(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Yg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function qg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zg(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),d=s((e-i)/2),u=o((e-i)/2),f=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*d,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Dr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ei={DEG2RAD:Fr,RAD2DEG:Vr,generateUUID:or,clamp:lt,euclideanModulo:wh,mapLinear:Dg,inverseLerp:Fg,lerp:Ps,damp:Ug,pingpong:Og,smoothstep:Bg,smootherstep:kg,randInt:zg,randFloat:Vg,randFloatSpread:Hg,seededRandom:Gg,degToRad:Wg,radToDeg:Xg,isPowerOfTwo:$g,ceilPowerOfTwo:Yg,floorPowerOfTwo:qg,setQuaternionFromProperEuler:Zg,normalize:cn,denormalize:Dr},ye=class n{static{n.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ri=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],d=i[r+3],u=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(d!==_||c!==u||l!==f||h!==g){let p=c*u+l*f+h*g+d*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-a;if(p<.9995){let E=Math.acos(p),y=Math.sin(E);m=Math.sin(m*E)/y,a=Math.sin(a*E)/y,c=c*m+u*a,l=l*m+f*a,h=h*m+g*a,d=d*m+_*a}else{c=c*m+u*a,l=l*m+f*a,h=h*m+g*a,d=d*m+_*a;let E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-a*f,e[t+2]=l*g+h*f+a*u-c*d,e[t+3]=h*g-a*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),d=a(s/2),u=c(i/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{static{n.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ad.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ad.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*h,this.y=i+c*h+a*l-s*d,this.z=r+c*d+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gc.copy(this).projectOnVector(e),this.sub(gc)}reflect(e){return this.sub(gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new D,Ad=new ri,it=class n{static{n.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=r[0],p=r[3],m=r[6],E=r[1],y=r[4],M=r[7],v=r[2],w=r[5],b=r[8];return s[0]=o*_+a*E+c*v,s[3]=o*p+a*y+c*w,s[6]=o*m+a*M+c*b,s[1]=l*_+h*E+d*v,s[4]=l*p+h*y+d*w,s[7]=l*m+h*M+d*b,s[2]=u*_+f*E+g*v,s[5]=u*p+f*y+g*w,s[8]=u*m+f*M+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*s,f=l*s-o*c,g=t*d+i*u+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(r*l-h*i)*_,e[2]=(a*i-r*o)*_,e[3]=u*_,e[4]=(h*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_c.makeScale(e,t)),this}rotate(e){return tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_c=new it,Td=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jg(){let n={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=vi(r.r),r.g=vi(r.g),r.b=vi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=Ur(r.r),r.g=Ur(r.g),r.b=Ur(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===qn?Us:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return tr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return tr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fs]:{primaries:e,whitePoint:i,transfer:Us,toXYZ:Td,fromXYZ:Cd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:Td,fromXYZ:Cd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}var dt=Jg();function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Mr,_a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Mr===void 0&&(Mr=Os("canvas")),Mr.width=e.width,Mr.height=e.height;let r=Mr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Mr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Os("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=vi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vi(t[i]/255)*255):t[i]=vi(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kg=0,Hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(xc(r[o].image)):s.push(xc(r[o]))}else s=xc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function xc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_a.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var jg=0,yc=new D,hn=class n extends ii{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ti,r=ti,s=Kt,o=Wi,a=Dn,c=yn,l=n.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=or(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Br:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Br:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=ph;hn.DEFAULT_ANISOTROPY=1;var It=class n{static{n.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,M=(f+1)/2,v=(m+1)/2,w=(h+u)/4,b=(d+_)/4,x=(g+p)/4;return y>M&&y>v?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=w/i,s=b/i):M>v?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=x/r):v<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),i=b/s,r=x/s),this.set(i,r,s,t),this}let E=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(p-g)/E,this.y=(d-_)/E,this.z=(u-h)/E,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:i.depth},s=new hn(r),o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends xa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Bs=class extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wt=class n{static{n.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,c,l,h,d,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,d,u,f,g,_,p)}set(e,t,i,r,s,o,a,c,l,h,d,u,f,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Sr.setFromMatrixColumn(e,0).length(),s=1/Sr.setFromMatrixColumn(e,1).length(),o=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,_=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-_*l,t[9]=-a*c,t[2]=_-u*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,g=l*h,_=l*d;t[0]=u+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,g=l*h,_=l*d;t[0]=u-_*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,_=a*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+_,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qg,e,e_)}lookAt(e,t,i){let r=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Li.crossVectors(i,Mn),Li.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Li.crossVectors(i,Mn)),Li.normalize(),Do.crossVectors(Mn,Li),r[0]=Li.x,r[4]=Do.x,r[8]=Mn.x,r[1]=Li.y,r[5]=Do.y,r[9]=Mn.y,r[2]=Li.z,r[6]=Do.z,r[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],E=i[3],y=i[7],M=i[11],v=i[15],w=r[0],b=r[4],x=r[8],T=r[12],C=r[1],P=r[5],B=r[9],F=r[13],L=r[2],k=r[6],H=r[10],I=r[14],K=r[3],$=r[7],ee=r[11],Q=r[15];return s[0]=o*w+a*C+c*L+l*K,s[4]=o*b+a*P+c*k+l*$,s[8]=o*x+a*B+c*H+l*ee,s[12]=o*T+a*F+c*I+l*Q,s[1]=h*w+d*C+u*L+f*K,s[5]=h*b+d*P+u*k+f*$,s[9]=h*x+d*B+u*H+f*ee,s[13]=h*T+d*F+u*I+f*Q,s[2]=g*w+_*C+p*L+m*K,s[6]=g*b+_*P+p*k+m*$,s[10]=g*x+_*B+p*H+m*ee,s[14]=g*T+_*F+p*I+m*Q,s[3]=E*w+y*C+M*L+v*K,s[7]=E*b+y*P+M*k+v*$,s[11]=E*x+y*B+M*H+v*ee,s[15]=E*T+y*F+M*I+v*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15],E=c*f-l*u,y=a*f-l*d,M=a*u-c*d,v=o*f-l*h,w=o*u-c*h,b=o*d-a*h;return t*(_*E-p*y+m*M)-i*(g*E-p*v+m*w)+r*(g*y-_*v+m*b)-s*(g*M-_*w+p*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-i*(s*h-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],E=t*a-i*o,y=t*c-r*o,M=t*l-s*o,v=i*c-r*a,w=i*l-s*a,b=r*l-s*c,x=h*_-d*g,T=h*p-u*g,C=h*m-f*g,P=d*p-u*_,B=d*m-f*_,F=u*m-f*p,L=E*F-y*B+M*P+v*C-w*T+b*x;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/L;return e[0]=(a*F-c*B+l*P)*k,e[1]=(r*B-i*F-s*P)*k,e[2]=(_*b-p*w+m*v)*k,e[3]=(u*w-d*b-f*v)*k,e[4]=(c*C-o*F-l*T)*k,e[5]=(t*F-r*C+s*T)*k,e[6]=(p*M-g*b-m*y)*k,e[7]=(h*b-u*M+f*y)*k,e[8]=(o*B-a*C+l*x)*k,e[9]=(i*C-t*B-s*x)*k,e[10]=(g*w-_*M+m*E)*k,e[11]=(d*M-h*w-f*E)*k,e[12]=(a*T-o*P-c*x)*k,e[13]=(t*P-i*T+r*x)*k,e[14]=(_*y-g*v-p*E)*k,e[15]=(h*v-d*y+u*E)*k,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,d=a+a,u=s*l,f=s*h,g=s*d,_=o*h,p=o*d,m=a*d,E=c*l,y=c*h,M=c*d,v=i.x,w=i.y,b=i.z;return r[0]=(1-(_+m))*v,r[1]=(f+M)*v,r[2]=(g-y)*v,r[3]=0,r[4]=(f-M)*w,r[5]=(1-(u+m))*w,r[6]=(p+E)*w,r[7]=0,r[8]=(g+y)*b,r[9]=(p-E)*b,r[10]=(1-(u+_))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Sr.set(r[0],r[1],r[2]).length(),a=Sr.set(r[4],r[5],r[6]).length(),c=Sr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Bn.copy(this);let l=1/o,h=1/a,d=1/c;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,t.setFromRotationMatrix(Bn),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=Vn,c=!1){let l=this.elements,h=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r),g,_;if(c)g=s/(o-s),_=o*s/(o-s);else if(a===Vn)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===kr)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Vn,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),f=-(i+r)/(i-r),g,_;if(c)g=1/(o-s),_=o/(o-s);else if(a===Vn)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===kr)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Sr=new D,Bn=new wt,Qg=new D(0,0,0),e_=new D(1,1,1),Li=new D,Do=new D,Mn=new D,Rd=new wt,Id=new ri,Mi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Id.setFromEuler(this),this.setFromQuaternion(Id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},t_=0,Pd=new D,br=new ri,pi=new wt,Fo=new D,Es=new D,n_=new D,i_=new ri,Ld=new D(1,0,0),Nd=new D(0,1,0),Dd=new D(0,0,1),Fd={type:"added"},r_={type:"removed"},wr={type:"childadded",child:null},vc={type:"childremoved",child:null},jt=class n extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Mi,i=new ri,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new it}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Ld,e)}rotateY(e){return this.rotateOnAxis(Nd,e)}rotateZ(e){return this.rotateOnAxis(Dd,e)}translateOnAxis(e,t){return Pd.copy(e).applyQuaternion(this.quaternion),this.position.add(Pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ld,e)}translateY(e){return this.translateOnAxis(Nd,e)}translateZ(e){return this.translateOnAxis(Dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fo.copy(e):Fo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Es,Fo,this.up):pi.lookAt(Fo,Es,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),br.setFromRotationMatrix(pi),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fd),wr.child=e,this.dispatchEvent(wr),wr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(r_),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fd),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,n_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,i_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};jt.DEFAULT_UP=new D(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ct=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},s_={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(s_)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Mc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var et=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=wh(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Mc(o,s,e+1/3),this.g=Mc(o,s,e),this.b=Mc(o,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Zt){function i(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let i=Gf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return dt.workingToColorSpace(rn.copy(this),e),Math.round(lt(rn.r*255,0,255))*65536+Math.round(lt(rn.g*255,0,255))*256+Math.round(lt(rn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(rn.copy(this),t);let i=rn.r,r=rn.g,s=rn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Zt){dt.workingToColorSpace(rn.copy(this),e);let t=rn.r,i=rn.g,r=rn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(Uo);let i=Ps(Ni.h,Uo.h,t),r=Ps(Ni.s,Uo.s,t),s=Ps(Ni.l,Uo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new et;et.NAMES=Gf;var ks=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},kn=new D,mi=new D,Sc=new D,gi=new D,Er=new D,Ar=new D,Ud=new D,bc=new D,wc=new D,Ec=new D,Ac=new It,Tc=new It,Cc=new It,yi=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),kn.subVectors(e,t),r.cross(kn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){kn.subVectors(r,t),mi.subVectors(i,t),Sc.subVectors(e,t);let o=kn.dot(kn),a=kn.dot(mi),c=kn.dot(Sc),l=mi.dot(mi),h=mi.dot(Sc),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Ac.setScalar(0),Tc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(e,t),Tc.fromBufferAttribute(e,i),Cc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ac,s.x),o.addScaledVector(Tc,s.y),o.addScaledVector(Cc,s.z),o}static isFrontFacing(e,t,i,r){return kn.subVectors(i,t),mi.subVectors(e,t),kn.cross(mi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),kn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Er.subVectors(r,i),Ar.subVectors(s,i),bc.subVectors(e,i);let c=Er.dot(bc),l=Ar.dot(bc);if(c<=0&&l<=0)return t.copy(i);wc.subVectors(e,r);let h=Er.dot(wc),d=Ar.dot(wc);if(h>=0&&d<=h)return t.copy(r);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Er,o);Ec.subVectors(e,s);let f=Er.dot(Ec),g=Ar.dot(Ec);if(g>=0&&f<=g)return t.copy(s);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Ar,a);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Ud.subVectors(s,r),a=(d-h)/(d-h+(f-g)),t.copy(r).addScaledVector(Ud,a);let m=1/(p+_+u);return o=_*m,a=u*m,t.copy(i).addScaledVector(Er,o).addScaledVector(Ar,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(s,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oo.copy(i.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),Bo.subVectors(this.max,As),Tr.subVectors(e.a,As),Cr.subVectors(e.b,As),Rr.subVectors(e.c,As),Di.subVectors(Cr,Tr),Fi.subVectors(Rr,Cr),Ki.subVectors(Tr,Rr);let t=[0,-Di.z,Di.y,0,-Fi.z,Fi.y,0,-Ki.z,Ki.y,Di.z,0,-Di.x,Fi.z,0,-Fi.x,Ki.z,0,-Ki.x,-Di.y,Di.x,0,-Fi.y,Fi.x,0,-Ki.y,Ki.x,0];return!Rc(t,Tr,Cr,Rr,Bo)||(t=[1,0,0,0,1,0,0,0,1],!Rc(t,Tr,Cr,Rr,Bo))?!1:(ko.crossVectors(Di,Fi),t=[ko.x,ko.y,ko.z],Rc(t,Tr,Cr,Rr,Bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new D,new D,new D,new D,new D,new D,new D,new D],zn=new D,Oo=new Hn,Tr=new D,Cr=new D,Rr=new D,Di=new D,Fi=new D,Ki=new D,As=new D,Bo=new D,ko=new D,ji=new D;function Rc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ji.fromArray(n,s);let a=r.x*Math.abs(ji.x)+r.y*Math.abs(ji.y)+r.z*Math.abs(ji.z),c=e.dot(ji),l=t.dot(ji),h=i.dot(ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ut=new D,zo=new ye,o_=0,_n=class extends ii{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bf,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Dr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=cn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dr(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dr(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dr(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),r=cn(r,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var zs=class extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Vs=class extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Et=class extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}},a_=new Hn,Ts=new D,Ic=new D,Si=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):a_.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);let t=Ts.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ts,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(Ic)),this.expandByPoint(Ts.copy(e.center).sub(Ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},l_=0,Ln=new wt,Pc=new jt,Ir=new D,Sn=new Hn,Cs=new Hn,Wt=new D,$t=class n extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lg(e)?Vs:zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new it().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,i){return Ln.makeTranslation(e,t,i),this.applyMatrix4(Ln),this}scale(e,t,i){return Ln.makeScale(e,t,i),this.applyMatrix4(Ln),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(Sn.min,Cs.min),Sn.expandByPoint(Wt),Wt.addVectors(Sn.max,Cs.max),Sn.expandByPoint(Wt)):(Sn.expandByPoint(Cs.min),Sn.expandByPoint(Cs.max))}Sn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Wt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Wt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Wt.fromBufferAttribute(a,l),c&&(Ir.fromBufferAttribute(e,l),Wt.add(Ir)),r=Math.max(r,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new _n(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let x=0;x<i.count;x++)a[x]=new D,c[x]=new D;let l=new D,h=new D,d=new D,u=new ye,f=new ye,g=new ye,_=new D,p=new D;function m(x,T,C){l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,C),u.fromBufferAttribute(s,x),f.fromBufferAttribute(s,T),g.fromBufferAttribute(s,C),h.sub(l),d.sub(l),f.sub(u),g.sub(u);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[x].add(_),a[T].add(_),a[C].add(_),c[x].add(p),c[T].add(p),c[C].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let x=0,T=E.length;x<T;++x){let C=E[x],P=C.start,B=C.count;for(let F=P,L=P+B;F<L;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new D,M=new D,v=new D,w=new D;function b(x){v.fromBufferAttribute(r,x),w.copy(v);let T=a[x];y.copy(T),y.sub(v.multiplyScalar(v.dot(T))).normalize(),M.crossVectors(w,T);let P=M.dot(c[x])<0?-1:1;o.setXYZW(x,y.x,y.y,y.z,P)}for(let x=0,T=E.length;x<T;++x){let C=E[x],P=C.start,B=C.count;for(let F=P,L=P+B;F<L;F+=3)b(e.getX(F+0)),b(e.getX(F+1)),b(e.getX(F+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new D,s=new D,o=new D,a=new D,c=new D,l=new D,h=new D,d=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),_=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)u[g++]=l[f++]}return new _n(u,h,d)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lc=new D,c_=new D,h_=new it,bn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Lc.subVectors(i,t).cross(c_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Lc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||h_.getNormalMatrix(e),r=this.coplanarPoint(Lc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},u_=0,bi=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=or(),this.name="",this.type="Material",this.blending=ns,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=oh,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new bn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xi=new D,Nc=new D,Vo=new D,Ho=new D,Xr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Nc.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),Ho.copy(this.origin).sub(Nc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Vo),a=Ho.dot(this.direction),c=-Ho.dot(Vo),l=Ho.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=s*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Nc).addScaledVector(Vo,u),f}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let i=xi.dot(this.direction),r=xi.dot(xi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,_=t.y-o.y,p=t.z-o.z,m=i.x-o.x,E=i.y-o.y,y=i.z-o.z,M=Math.abs(c),v=Math.abs(l),w=Math.abs(h),b,x,T,C,P,B,F,L,k,H,I,K;if(M>=v&&M>=w?(T=c,B=d,k=g,K=m,c>=0?(b=l,x=h,C=u,P=f,F=_,L=p,H=E,I=y):(b=h,x=l,C=f,P=u,F=p,L=_,H=y,I=E)):v>=w?(T=l,B=u,k=_,K=E,l>=0?(b=h,x=c,C=f,P=d,F=p,L=g,H=y,I=m):(b=c,x=h,C=d,P=f,F=g,L=p,H=m,I=y)):(T=h,B=f,k=p,K=y,h>=0?(b=c,x=l,C=d,P=u,F=g,L=_,H=m,I=E):(b=l,x=c,C=u,P=d,F=_,L=g,H=E,I=m)),T===0)return null;let $=b/T,ee=x/T,Q=1/T,pe=C-$*B,se=P-ee*B,qe=F-$*k,Ue=L-ee*k,Be=H-$*K,z=I-ee*K,Y=Be*Ue-z*qe,ce=pe*z-se*Be,$e=qe*se-Ue*pe;if(r){if(Y<0||ce<0||$e<0)return null}else if((Y<0||ce<0||$e<0)&&(Y>0||ce>0||$e>0))return null;let Ee=Y+ce+$e;if(Ee===0)return null;let Ye=Q*(Y*B+ce*k+$e*K);return(Ee>0?Ye<0:Ye>0)?null:this.at(Ye/Ee,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gn=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Od=new wt,Qi=new Xr,Go=new Si,Bd=new D,Wo=new D,Xo=new D,$o=new D,Dc=new D,Yo=new D,kd=new D,qo=new D,_t=class extends jt{constructor(e=new $t,t=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Yo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],d=s[c];h!==0&&(Dc.fromBufferAttribute(d,e),o?Yo.addScaledVector(Dc,h):Yo.addScaledVector(Dc.sub(t),h))}t.add(Yo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(s),Qi.copy(e.ray).recast(e.near),!(Go.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Go,Bd)===null||Qi.origin.distanceToSquared(Bd)>(e.far-e.near)**2))&&(Od.copy(s).invert(),Qi.copy(e.ray).applyMatrix4(Od),!(i.boundingBox!==null&&Qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=o[p.materialIndex],E=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=E,v=y;M<v;M+=3){let w=a.getX(M),b=a.getX(M+1),x=a.getX(M+2);r=Zo(this,m,e,i,l,h,d,w,b,x),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let E=a.getX(p),y=a.getX(p+1),M=a.getX(p+2);r=Zo(this,o,e,i,l,h,d,E,y,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=o[p.materialIndex],E=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let M=E,v=y;M<v;M+=3){let w=M,b=M+1,x=M+2;r=Zo(this,m,e,i,l,h,d,w,b,x),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let E=p,y=p+1,M=p+2;r=Zo(this,o,e,i,l,h,d,E,y,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function d_(n,e,t,i,r,s,o,a){let c;if(e.side===dn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===oi,a),c===null)return null;qo.copy(a),qo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(qo);return l<t.near||l>t.far?null:{distance:l,point:qo.clone(),object:n}}function Zo(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Wo),n.getVertexPosition(c,Xo),n.getVertexPosition(l,$o);let h=d_(n,e,t,i,Wo,Xo,$o,kd);if(h){let d=new D;yi.getBarycoord(kd,Wo,Xo,$o,d),r&&(h.uv=yi.getInterpolatedAttribute(r,a,c,l,d,new ye)),s&&(h.uv1=yi.getInterpolatedAttribute(s,a,c,l,d,new ye)),o&&(h.normal=yi.getInterpolatedAttribute(o,a,c,l,d,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new D,materialIndex:0};yi.getNormal(Wo,Xo,$o,u.normal),h.face=u,h.barycoord=d}return h}var va=class extends hn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Xt,h=Xt,d,u){super(null,o,a,c,l,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=new Si,f_=new ye(.5,.5),Jo=new D,$r=class{constructor(e=new bn,t=new bn,i=new bn,r=new bn,s=new bn,o=new bn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],d=s[5],u=s[6],f=s[7],g=s[8],_=s[9],p=s[10],m=s[11],E=s[12],y=s[13],M=s[14],v=s[15];if(r[0].setComponents(l-o,f-h,m-g,v-E).normalize(),r[1].setComponents(l+o,f+h,m+g,v+E).normalize(),r[2].setComponents(l+a,f+d,m+_,v+y).normalize(),r[3].setComponents(l-a,f-d,m-_,v-y).normalize(),i)r[4].setComponents(c,u,p,M).normalize(),r[5].setComponents(l-c,f-u,m-p,v-M).normalize();else if(r[4].setComponents(l-c,f-u,m-p,v-M).normalize(),t===Vn)r[5].setComponents(l+c,f+u,m+p,v+M).normalize();else if(t===kr)r[5].setComponents(c,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=f_.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Jo.x=r.normal.x>0?e.max.x:e.min.x,Jo.y=r.normal.y>0?e.max.y:e.min.y,Jo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Yr=class extends bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ma=new D,Sa=new D,zd=new wt,Rs=new Xr,Ko=new Si,Fc=new D,Vd=new D,qr=class extends jt{constructor(e=new $t,t=new Yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ma.fromBufferAttribute(t,r-1),Sa.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ma.distanceTo(Sa);e.setAttribute("lineDistance",new Et(i,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ko.copy(i.boundingSphere),Ko.applyMatrix4(r),Ko.radius+=s,e.ray.intersectsSphere(Ko)===!1)return;zd.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(zd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=l){let m=h.getX(_),E=h.getX(_+1),y=jo(this,e,Rs,c,m,E,_);y&&t.push(y)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(f),m=jo(this,e,Rs,c,_,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=l){let m=jo(this,e,Rs,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=jo(this,e,Rs,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function jo(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(Ma.fromBufferAttribute(a,r),Sa.fromBufferAttribute(a,s),t.distanceSqToSegment(Ma,Sa,Fc,Vd)>i)return;Fc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Fc);if(!(l<e.near||l>e.far))return{distance:l,point:Vd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Hd=new D,Gd=new D,Hs=class extends qr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Hd.fromBufferAttribute(t,r),Gd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Hd.distanceTo(Gd);e.setAttribute("lineDistance",new Et(i,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gs=class extends hn{constructor(e=[],t=Gi,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oi=class extends hn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends hn{constructor(e,t,i=Xn,r,s,o,a=Xt,c=Xt,l,h=ni,d=1){if(h!==ni&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ba=class extends Bi{constructor(e,t=Xn,i=Gi,r,s,o=Xt,a=Xt,c,l=ni){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,r,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ws=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ot=class n extends $t{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(d,2));function g(_,p,m,E,y,M,v,w,b,x,T){let C=M/b,P=v/x,B=M/2,F=v/2,L=w/2,k=b+1,H=x+1,I=0,K=0,$=new D;for(let ee=0;ee<H;ee++){let Q=ee*P-F;for(let pe=0;pe<k;pe++){let se=pe*C-B;$[_]=se*E,$[p]=Q*y,$[m]=L,l.push($.x,$.y,$.z),$[_]=0,$[p]=0,$[m]=w>0?1:-1,h.push($.x,$.y,$.z),d.push(pe/b),d.push(1-ee/x),I+=1}}for(let ee=0;ee<x;ee++)for(let Q=0;Q<b;Q++){let pe=u+Q+k*ee,se=u+Q+k*(ee+1),qe=u+(Q+1)+k*(ee+1),Ue=u+(Q+1)+k*ee;c.push(pe,se,Ue),c.push(se,qe,Ue),K+=6}a.addGroup(f,K,T),f+=K,u+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var si=class n extends $t{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],f=[],g=0,_=[],p=i/2,m=0;E(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Et(d,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(f,2));function E(){let M=new D,v=new D,w=0,b=(t-e)/i;for(let x=0;x<=s;x++){let T=[],C=x/s,P=C*(t-e)+e;for(let B=0;B<=r;B++){let F=B/r,L=F*c+a,k=Math.sin(L),H=Math.cos(L);v.x=P*k,v.y=-C*i+p,v.z=P*H,d.push(v.x,v.y,v.z),M.set(k,b,H).normalize(),u.push(M.x,M.y,M.z),f.push(F,1-C),T.push(g++)}_.push(T)}for(let x=0;x<r;x++)for(let T=0;T<s;T++){let C=_[T][x],P=_[T+1][x],B=_[T+1][x+1],F=_[T][x+1];(e>0||T!==0)&&(h.push(C,P,F),w+=3),(t>0||T!==s-1)&&(h.push(P,B,F),w+=3)}l.addGroup(m,w,0),m+=w}function y(M){let v=g,w=new ye,b=new D,x=0,T=M===!0?e:t,C=M===!0?1:-1;for(let B=1;B<=r;B++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),g++;let P=g;for(let B=0;B<=r;B++){let L=B/r*c+a,k=Math.cos(L),H=Math.sin(L);b.x=T*H,b.y=p*C,b.z=T*k,d.push(b.x,b.y,b.z),u.push(0,C,0),w.x=k*.5+.5,w.y=H*.5*C+.5,f.push(w.x,w.y),g++}for(let B=0;B<r;B++){let F=v+B,L=P+B;M===!0?h.push(L,L+1,F):h.push(L+1,L,F),x+=3}l.addGroup(m,x,M===!0?1:2),m+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qo=new D,ea=new D,Uc=new D,ta=new yi,Xs=class extends $t{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Fr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:_,b:p,c:m}=ta;if(_.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),ta.getNormal(Uc),d[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,d[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,d[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let E=0;E<3;E++){let y=(E+1)%3,M=d[E],v=d[y],w=ta[h[E]],b=ta[h[y]],x=`${M}_${v}`,T=`${v}_${M}`;T in u&&u[T]?(Uc.dot(u[T].normal)<=s&&(f.push(w.x,w.y,w.z),f.push(b.x,b.y,b.z)),u[T]=null):x in u||(u[x]={index0:l[E],index1:l[y],normal:Uc.clone()})}}for(let g in u)if(u[g]){let{index0:_,index1:p}=u[g];Qo.fromBufferAttribute(a,_),ea.fromBufferAttribute(a,p),f.push(Qo.x,Qo.y,Qo.z),f.push(ea.x,ea.y,ea.z)}this.setAttribute("position",new Et(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],u=i[r+1]-h,f=(o-h)/u;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ye:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,r=[],s=[],o=[],a=new D,c=new wt;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(lt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(lt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zr=class extends wn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ye){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wa=class extends Zr{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,d){let u=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,r(o,a,u,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Wd=new D,Xd=new D,Oc=new Eh,Bc=new Eh,kc=new Eh,Ea=class extends wn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Xd.subVectors(r[0],r[1]).add(r[0]),l=Xd);let d=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Wd.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Wd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Oc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,_,p),Bc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,_,p),kc.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Bc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),kc.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(Oc.calc(c),Bc.calc(c),kc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $d(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function p_(n,e){let t=1-n;return t*t*e}function m_(n,e){return 2*(1-n)*n*e}function g_(n,e){return n*n*e}function Ls(n,e,t,i){return p_(n,e)+m_(n,t)+g_(n,i)}function __(n,e){let t=1-n;return t*t*t*e}function x_(n,e){let t=1-n;return 3*t*t*n*e}function y_(n,e){return 3*(1-n)*n*n*e}function v_(n,e){return n*n*n*e}function Ns(n,e,t,i,r){return __(n,e)+x_(n,t)+y_(n,i)+v_(n,r)}var $s=class extends wn{constructor(e=new ye,t=new ye,i=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ye){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ns(e,r.x,s.x,o.x,a.x),Ns(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Aa=class extends wn{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ns(e,r.x,s.x,o.x,a.x),Ns(e,r.y,s.y,o.y,a.y),Ns(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ys=class extends wn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends wn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qs=class extends wn{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ls(e,r.x,s.x,o.x),Ls(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends wn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ls(e,r.x,s.x,o.x),Ls(e,r.y,s.y,o.y),Ls(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zs=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set($d(a,c.x,l.x,h.x,d.x),$d(a,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ye().fromArray(r))}return this}},$c=Object.freeze({__proto__:null,ArcCurve:wa,CatmullRomCurve3:Ea,CubicBezierCurve:$s,CubicBezierCurve3:Aa,EllipseCurve:Zr,LineCurve:Ys,LineCurve3:Ta,QuadraticBezierCurve:qs,QuadraticBezierCurve3:Ca,SplineCurve:Zs}),Ra=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $c[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new $c[r.type]().fromJSON(r))}return this}},Js=class extends Ra{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ys(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new qs(this.currentPoint.clone(),new ye(e,t),new ye(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new $s(this.currentPoint.clone(),new ye(e,t),new ye(i,r),new ye(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Zs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new Zr(e,t,i,r,s,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ki=class extends Js{constructor(e){super(e),this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Js().fromJSON(r))}return this}};function M_(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Wf(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=A_(n,e,s,t)),n.length>80*t){a=n[0],c=n[1];let h=a,d=c;for(let u=t;u<r;u+=t){let f=n[u],g=n[u+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>d&&(d=g)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return Ks(s,o,t,a,c,l,0),o}function Wf(n,e,t,i,r){let s;if(r===O_(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Yd(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Yd(o/i|0,n[o],n[o+1],s);return s&&Jr(s,s.next)&&(Qs(s),s=s.next),s}function nr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Jr(t,t.next)||Lt(t.prev,t,t.next)===0)){if(Qs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ks(n,e,t,i,r,s,o){if(!n)return;!o&&s&&P_(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?b_(n,i,r,s):S_(n)){e.push(c.i,n.i,l.i),Qs(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=w_(nr(n),e),Ks(n,e,t,i,r,s,2)):o===2&&E_(n,e,t,i,r,s):Ks(nr(n),e,t,i,r,s,1);break}}}function S_(n){let e=n.prev,t=n,i=n.next;if(Lt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(r,s,o),d=Math.min(a,c,l),u=Math.max(r,s,o),f=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Is(r,a,s,c,o,l,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function b_(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Lt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,d=s.y,u=o.y,f=Math.min(a,c,l),g=Math.min(h,d,u),_=Math.max(a,c,l),p=Math.max(h,d,u),m=Yc(f,g,e,t,i),E=Yc(_,p,e,t,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=m&&M&&M.z<=E;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==r&&y!==o&&Is(a,h,c,d,l,u,y.x,y.y)&&Lt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=_&&M.y>=g&&M.y<=p&&M!==r&&M!==o&&Is(a,h,c,d,l,u,M.x,M.y)&&Lt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==r&&y!==o&&Is(a,h,c,d,l,u,y.x,y.y)&&Lt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=E;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=p&&M!==r&&M!==o&&Is(a,h,c,d,l,u,M.x,M.y)&&Lt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function w_(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Jr(i,r)&&$f(i,t,t.next,r)&&js(i,r)&&js(r,i)&&(e.push(i.i,t.i,r.i),Qs(t),Qs(t.next),t=n=r),t=t.next}while(t!==n);return nr(t)}function E_(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&D_(o,a)){let c=Yf(o,a);o=nr(o,o.next),c=nr(c,c.next),Ks(o,e,t,i,r,s,0),Ks(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function A_(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=Wf(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(N_(l))}r.sort(T_);for(let s=0;s<r.length;s++)t=C_(r[s],t);return t}function T_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function C_(n,e){let t=R_(n,e);if(!t)return e;let i=Yf(t,n);return nr(i,i.next),nr(t,t.next)}function R_(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Jr(n,t))return t;do{if(Jr(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Xf(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let d=Math.abs(r-t.y)/(i-t.x);js(t,n)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&I_(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function I_(n,e){return Lt(n.prev,n,e.prev)<0&&Lt(e.next,n,n.next)<0}function P_(n,e,t,i){let r=n;do r.z===0&&(r.z=Yc(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,L_(r)}function L_(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Yc(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function N_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Xf(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Is(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Xf(n,e,t,i,r,s,o,a)}function D_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!F_(n,e)&&(js(n,e)&&js(e,n)&&U_(n,e)&&(Lt(n.prev,n,e.prev)||Lt(n,e.prev,e))||Jr(n,e)&&Lt(n.prev,n,n.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Jr(n,e){return n.x===e.x&&n.y===e.y}function $f(n,e,t,i){let r=ia(Lt(n,e,t)),s=ia(Lt(n,e,i)),o=ia(Lt(t,i,n)),a=ia(Lt(t,i,e));return!!(r!==s&&o!==a||r===0&&na(n,t,e)||s===0&&na(n,i,e)||o===0&&na(t,n,i)||a===0&&na(t,e,i))}function na(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ia(n){return n>0?1:n<0?-1:0}function F_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&$f(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function js(n,e){return Lt(n.prev,n,n.next)<0?Lt(n,e,n.next)>=0&&Lt(n,n.prev,e)>=0:Lt(n,e,n.prev)<0||Lt(n,n.next,e)<0}function U_(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Yf(n,e){let t=qc(n.i,n.x,n.y),i=qc(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Yd(n,e,t,i){let r=qc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Qs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function O_(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Zc=class{static triangulate(e,t,i=2){return M_(e,t,i)}},Nn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];qd(e),Zd(i,e);let o=e.length;t.forEach(qd);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Zd(i,t[c]);let a=Zc.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function qd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Zd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var eo=class n extends $t{constructor(e=new ki([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Et(r,3)),this.setAttribute("uv",new Et(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:B_,y,M=!1,v,w,b,x;if(m){y=m.getSpacedPoints(h),M=!0,u=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(h,ne),w=new D,b=new D,x=new D}u||(p=0,f=0,g=0,_=0);let T=a.extractPoints(l),C=T.shape,P=T.holes;if(!Nn.isClockWise(C)){C=C.reverse();for(let ne=0,ae=P.length;ne<ae;ne++){let le=P[ne];Nn.isClockWise(le)&&(P[ne]=le.reverse())}}function F(ne){let le=10000000000000001e-36,ue=ne[0];for(let ge=1;ge<=ne.length;ge++){let Ze=ge%ne.length,Pe=ne[Ze],Ke=Pe.x-ue.x,We=Pe.y-ue.y,N=Ke*Ke+We*We,je=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(ue.x),Math.abs(ue.y)),rt=le*je*je;if(N<=rt){ne.splice(Ze,1),ge--;continue}ue=Pe}}F(C),P.forEach(F);let L=P.length,k=C;for(let ne=0;ne<L;ne++){let ae=P[ne];C=C.concat(ae)}function H(ne,ae,le){return ae||Qe("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ae,le)}let I=C.length;function K(ne,ae,le){let ue,ge,Ze,Pe=ne.x-ae.x,Ke=ne.y-ae.y,We=le.x-ne.x,N=le.y-ne.y,je=Pe*Pe+Ke*Ke,rt=Pe*N-Ke*We;if(Math.abs(rt)>Number.EPSILON){let R=Math.sqrt(je),S=Math.sqrt(We*We+N*N),V=ae.x-Ke/R,G=ae.y+Pe/R,J=le.x-N/S,fe=le.y+We/S,_e=((J-V)*N-(fe-G)*We)/(Pe*N-Ke*We);ue=V+Pe*_e-ne.x,ge=G+Ke*_e-ne.y;let j=ue*ue+ge*ge;if(j<=2)return new ye(ue,ge);Ze=Math.sqrt(j/2)}else{let R=!1;Pe>Number.EPSILON?We>Number.EPSILON&&(R=!0):Pe<-Number.EPSILON?We<-Number.EPSILON&&(R=!0):Math.sign(Ke)===Math.sign(N)&&(R=!0),R?(ue=-Ke,ge=Pe,Ze=Math.sqrt(je)):(ue=Pe,ge=Ke,Ze=Math.sqrt(je/2))}return new ye(ue/Ze,ge/Ze)}let $=[];for(let ne=0,ae=k.length,le=ae-1,ue=ne+1;ne<ae;ne++,le++,ue++)le===ae&&(le=0),ue===ae&&(ue=0),$[ne]=K(k[ne],k[le],k[ue]);let ee=[],Q,pe=$.concat();for(let ne=0,ae=L;ne<ae;ne++){let le=P[ne];Q=[];for(let ue=0,ge=le.length,Ze=ge-1,Pe=ue+1;ue<ge;ue++,Ze++,Pe++)Ze===ge&&(Ze=0),Pe===ge&&(Pe=0),Q[ue]=K(le[ue],le[Ze],le[Pe]);ee.push(Q),pe=pe.concat(Q)}let se;if(p===0)se=Nn.triangulateShape(k,P);else{let ne=[],ae=[];for(let le=0;le<p;le++){let ue=le/p,ge=f*Math.cos(ue*Math.PI/2),Ze=g*Math.sin(ue*Math.PI/2)+_;for(let Pe=0,Ke=k.length;Pe<Ke;Pe++){let We=H(k[Pe],$[Pe],Ze);ce(We.x,We.y,-ge),ue===0&&ne.push(We)}for(let Pe=0,Ke=L;Pe<Ke;Pe++){let We=P[Pe];Q=ee[Pe];let N=[];for(let je=0,rt=We.length;je<rt;je++){let R=H(We[je],Q[je],Ze);ce(R.x,R.y,-ge),ue===0&&N.push(R)}ue===0&&ae.push(N)}}se=Nn.triangulateShape(ne,ae)}let qe=se.length,Ue=g+_;for(let ne=0;ne<I;ne++){let ae=u?H(C[ne],pe[ne],Ue):C[ne];M?(b.copy(v.normals[0]).multiplyScalar(ae.x),w.copy(v.binormals[0]).multiplyScalar(ae.y),x.copy(y[0]).add(b).add(w),ce(x.x,x.y,x.z)):ce(ae.x,ae.y,0)}for(let ne=1;ne<=h;ne++)for(let ae=0;ae<I;ae++){let le=u?H(C[ae],pe[ae],Ue):C[ae];M?(b.copy(v.normals[ne]).multiplyScalar(le.x),w.copy(v.binormals[ne]).multiplyScalar(le.y),x.copy(y[ne]).add(b).add(w),ce(x.x,x.y,x.z)):ce(le.x,le.y,d/h*ne)}for(let ne=p-1;ne>=0;ne--){let ae=ne/p,le=f*Math.cos(ae*Math.PI/2),ue=g*Math.sin(ae*Math.PI/2)+_;for(let ge=0,Ze=k.length;ge<Ze;ge++){let Pe=H(k[ge],$[ge],ue);ce(Pe.x,Pe.y,d+le)}for(let ge=0,Ze=P.length;ge<Ze;ge++){let Pe=P[ge];Q=ee[ge];for(let Ke=0,We=Pe.length;Ke<We;Ke++){let N=H(Pe[Ke],Q[Ke],ue);M?ce(N.x,N.y+y[h-1].y,y[h-1].x+le):ce(N.x,N.y,d+le)}}}Be(),z();function Be(){let ne=r.length/3;if(u){let ae=0,le=I*ae;for(let ue=0;ue<qe;ue++){let ge=se[ue];$e(ge[2]+le,ge[1]+le,ge[0]+le)}ae=h+p*2,le=I*ae;for(let ue=0;ue<qe;ue++){let ge=se[ue];$e(ge[0]+le,ge[1]+le,ge[2]+le)}}else{for(let ae=0;ae<qe;ae++){let le=se[ae];$e(le[2],le[1],le[0])}for(let ae=0;ae<qe;ae++){let le=se[ae];$e(le[0]+I*h,le[1]+I*h,le[2]+I*h)}}i.addGroup(ne,r.length/3-ne,0)}function z(){let ne=r.length/3,ae=0;Y(k,ae),ae+=k.length;for(let le=0,ue=P.length;le<ue;le++){let ge=P[le];Y(ge,ae),ae+=ge.length}i.addGroup(ne,r.length/3-ne,1)}function Y(ne,ae){let le=ne.length;for(;--le>=0;){let ue=le,ge=le-1;ge<0&&(ge=ne.length-1);for(let Ze=0,Pe=h+p*2;Ze<Pe;Ze++){let Ke=I*Ze,We=I*(Ze+1),N=ae+ue+Ke,je=ae+ge+Ke,rt=ae+ge+We,R=ae+ue+We;Ee(N,je,rt,R)}}}function ce(ne,ae,le){c.push(ne),c.push(ae),c.push(le)}function $e(ne,ae,le){Ye(ne),Ye(ae),Ye(le);let ue=r.length/3,ge=E.generateTopUV(i,r,ue-3,ue-2,ue-1);ft(ge[0]),ft(ge[1]),ft(ge[2])}function Ee(ne,ae,le,ue){Ye(ne),Ye(ae),Ye(ue),Ye(ae),Ye(le),Ye(ue);let ge=r.length/3,Ze=E.generateSideWallUV(i,r,ge-6,ge-3,ge-2,ge-1);ft(Ze[0]),ft(Ze[1]),ft(Ze[3]),ft(Ze[1]),ft(Ze[2]),ft(Ze[3])}function Ye(ne){r.push(c[ne*3+0]),r.push(c[ne*3+1]),r.push(c[ne*3+2])}function ft(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return k_(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new $c[r.type]().fromJSON(r)),new n(i,e.options)}},B_={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],h=e[r*3+1];return[new ye(s,o),new ye(a,c),new ye(l,h)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[r*3],f=e[r*3+1],g=e[r*3+2],_=e[s*3],p=e[s*3+1],m=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ye(o,1-c),new ye(l,1-d),new ye(u,1-g),new ye(_,1-m)]:[new ye(a,1-c),new ye(h,1-d),new ye(f,1-g),new ye(p,1-m)]}};function k_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wi=class n extends $t{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,d=e/a,u=t/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let E=m*u-o;for(let y=0;y<l;y++){let M=y*d-s;g.push(M,-E,0),_.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let E=0;E<a;E++){let y=E+l*m,M=E+l*(m+1),v=E+1+l*(m+1),w=E+1+l*m;f.push(y,M,w),f.push(M,v,w)}this.setIndex(f),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var to=class n extends $t{constructor(e=new ki([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(s,3)),this.setAttribute("uv",new Et(o,2));function l(h){let d=r.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;Nn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let E=g[p];Nn.isClockWise(E)===!0&&(g[p]=E.reverse())}let _=Nn.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let E=g[p];f=f.concat(E)}for(let p=0,m=f.length;p<m;p++){let E=f[p];r.push(E.x,E.y,0),s.push(0,0,1),o.push(E.x,E.y)}for(let p=0,m=_.length;p<m;p++){let E=_[p],y=E[0]+d,M=E[1]+d,v=E[2]+d;i.push(y,M,v),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return z_(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function z_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var Kr=class n extends $t{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new D,u=new D,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){let E=[],y=m/i,M=o+y*a,v=e*Math.cos(M),w=Math.sqrt(e*e-v*v),b=0;m===0&&o===0?b=.5/t:m===i&&c===Math.PI&&(b=-.5/t);for(let x=0;x<=t;x++){let T=x/t,C=r+T*s;d.x=-w*Math.cos(C),d.y=v,d.z=w*Math.sin(C),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(T+b,1-y),E.push(l++)}h.push(E)}for(let m=0;m<i;m++)for(let E=0;E<t;E++){let y=h[m][E+1],M=h[m][E],v=h[m+1][E],w=h[m+1][E+1];(m!==0||o>0)&&f.push(y,M,w),(m!==i-1||c<Math.PI)&&f.push(M,v,w)}this.setIndex(f),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ar(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Jd(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Jd(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function sn(n){let e={};for(let t=0;t<n.length;t++){let i=ar(n[t]);for(let r in i)e[r]=i[r]}return e}function Jd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function V_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ah(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var qf={clone:ar,merge:sn},H_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H_,this.fragmentShader=G_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=V_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(r.value);break;case"v2":this.uniforms[i].value=new ye().fromArray(r.value);break;case"v3":this.uniforms[i].value=new D().fromArray(r.value);break;case"v4":this.uniforms[i].value=new It().fromArray(r.value);break;case"m3":this.uniforms[i].value=new it().fromArray(r.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ia=class extends En{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},un=class extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Pa=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},La=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function zc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var zi=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends zi{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wc:s=e,a=2*t-i;break;case Xc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Wc:o=e,c=2*i-t;break;case Xc:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),_=g*g,p=_*g,m=-u*p+2*u*_-u*g,E=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,y=(-1-f)*p+(1.5+f)*_+.5*g,M=f*p-f*_;for(let v=0;v!==a;++v)s[v]=m*o[h+v]+E*o[l+v]+y*o[c+v]+M*o[d+v];return s}},Da=class extends zi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*d+o[c+u]*h;return s}},Fa=class extends zi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ua=class extends zi{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-t)/(r-t),_=1-g;for(let p=0;p!==a;++p)s[p]=o[l+p]*_+o[c+p]*g;return s}let u=a*2,f=e-1;for(let g=0;g!==a;++g){let _=o[l+g],p=o[c+g],m=f*u+g*2,E=d[m],y=d[m+1],M=e*u+g*2,v=h[M],w=h[M+1],b=X_(i,t,E,v,r);s[g]=Zf(b,_,y,w,p)}return s}};function Zf(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function W_(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function X_(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=Zf(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let c=W_(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var An=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pr(t,this.TimeBufferType),this.values=Pr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Pr(e.times,Array),values:Pr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),zc(e.settings)&&(i.settings={inTangents:Pr(e.settings.inTangents,Array),outTangents:Pr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ua(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ds:t=this.InterpolantFactoryMethodDiscrete;break;case ga:t=this.InterpolantFactoryMethodLinear;break;case oa:t=this.InterpolantFactoryMethodSmooth;break;case Hc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return oa;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;zc(this.settings)&&(Kd(this.settings.inTangents,e),Kd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Qe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Qe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Ng(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===oa,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[u+g]||_!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,zc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Kd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=ga;var Vi=class extends An{constructor(e,t,i){super(e,t,i)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ds;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends An{constructor(e,t,i,r){super(e,t,i,r)}};Oa.prototype.ValueTypeName="color";var Ba=class extends An{constructor(e,t,i,r){super(e,t,i,r)}};Ba.prototype.ValueTypeName="number";var ka=class extends zi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)ri.slerpFlat(s,0,o,l-a,o,l,c);return s}},no=class extends An{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends An{constructor(e,t,i){super(e,t,i)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Ds;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends An{constructor(e,t,i,r){super(e,t,i,r)}};za.prototype.ValueTypeName="vector";var Va=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jf=new Va,Ha=class{constructor(e){this.manager=e!==void 0?e:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},io=class extends jr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vc=new wt,jd=new D,Qd=new D,ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(jd),Qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Vc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===kr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ra=new D,sa=new ri,ei=new D,so=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ra,sa,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,sa,ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ra,sa,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,sa,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ui=new D,ef=new ye,tf=new ye,Jt=class extends so{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,ef,tf),t.subVectors(tf,ef)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Jc=class extends ro{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},oo=class extends jr{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Qr=class extends so{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kc=class extends ro{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Lr=-90,Nr=1,Ga=class extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Jt(Lr,Nr,e,t);r.layers=this.layers,this.add(r);let s=new Jt(Lr,Nr,e,t);s.layers=this.layers,this.add(s);let o=new Jt(Lr,Nr,e,t);o.layers=this.layers,this.add(o);let a=new Jt(Lr,Nr,e,t);a.layers=this.layers,this.add(a);let c=new Jt(Lr,Nr,e,t);c.layers=this.layers,this.add(c);let l=new Jt(Lr,Nr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Wa=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Th="\\[\\]\\.:\\/",$_=new RegExp("["+Th+"]","g"),Ch="[^"+Th+"]",Y_="[^"+Th.replace("\\.","")+"]",q_=/((?:WC+[\/:])*)/.source.replace("WC",Ch),Z_=/(WCOD+)?/.source.replace("WCOD",Y_),J_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),K_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),j_=new RegExp("^"+q_+Z_+J_+K_+"$"),Q_=["material","materials","bones","map"],jc=class{constructor(e,t,i){let r=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($_,"")}static parseTrackName(e){let t=j_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Q_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=jc;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lb=new Float32Array(1);var nf=new wt,ao=class{constructor(e,t,i=0,r=1/0){this.ray=new Xr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nf),this}intersectObject(e,t=!0,i=[]){return Qc(e,this,i,t),i.sort(rf),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Qc(e[r],this,i,t);return i.sort(rf),i}};function rf(n,e){return n.distance-e.distance}function Qc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Qc(s[o],e,t,!0)}}var eh=class n{static{n.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};function Rh(n,e,t,i){let r=ex(i);switch(t){case yh:return n*e;case Mh:return n*e/r.components*r.byteLength;case Ka:return n*e/r.components*r.byteLength;case $i:return n*e*2/r.components*r.byteLength;case ja:return n*e*2/r.components*r.byteLength;case vh:return n*e*3/r.components*r.byteLength;case Dn:return n*e*4/r.components*r.byteLength;case Qa:return n*e*4/r.components*r.byteLength;case uo:case fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(n,16)*Math.max(e,8)/4;case el:case nl:return Math.max(n,8)*Math.max(e,8)/2;case rl:case sl:case al:case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ol:case go:case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wl:case El:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Tl:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _o:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ex(n){switch(n){case yn:case mh:return{byteLength:1,components:1};case is:case gh:case Yn:return{byteLength:2,components:1};case Za:case Ja:return{byteLength:2,components:4};case Xn:case qa:case $n:return{byteLength:4,components:1};case _h:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function xp(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function nx(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rx=`#ifdef USE_ALPHAHASH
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
#endif`,sx=`#ifdef USE_ALPHAMAP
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
#endif`,_x=`#ifdef USE_BUMPMAP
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ax=`#define PI 3.141592653589793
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
} // validated`,Tx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cx=`vec3 transformedNormal = objectNormal;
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
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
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
#endif`,Nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hx=`#ifdef USE_FOG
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
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qx=`uniform bool receiveShadow;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ey=`PhysicalMaterial material;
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
#endif`,ty=`uniform sampler2D dfgLUT;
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
}`,ny=`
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
#endif`,iy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ry=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sy=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ay=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fy=`#if defined( USE_POINTS_UV )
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
#endif`,py=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,my=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_y=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yy=`#ifdef USE_MORPHTARGETS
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
#endif`,vy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,My=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ay=`#ifdef USE_NORMALMAP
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
#endif`,Ty=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ry=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Py=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ly=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ny=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Oy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,By=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hy=`float getShadowMask() {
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
}`,Gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wy=`#ifdef USE_SKINNING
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
#endif`,Xy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$y=`#ifdef USE_SKINNING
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
#endif`,Yy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ky=`#ifdef USE_TRANSMISSION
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
#endif`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rv=`uniform sampler2D t2D;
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`#ifdef ENVMAP_TYPE_CUBE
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`#include <common>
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
}`,hv=`#if DEPTH_PACKING == 3200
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
}`,uv=`#define DISTANCE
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
}`,dv=`#define DISTANCE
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`uniform float scale;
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
}`,gv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,xv=`uniform vec3 diffuse;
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
}`,yv=`#define LAMBERT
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
}`,vv=`#define LAMBERT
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
}`,Mv=`#define MATCAP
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
}`,Sv=`#define MATCAP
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
}`,bv=`#define NORMAL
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
}`,wv=`#define NORMAL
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
}`,Ev=`#define PHONG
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
}`,Av=`#define PHONG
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
}`,Tv=`#define STANDARD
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
}`,Cv=`#define STANDARD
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
}`,Rv=`#define TOON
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
}`,Iv=`#define TOON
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
}`,Pv=`uniform float size;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,Dv=`uniform vec3 color;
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
}`,Fv=`uniform float rotation;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:ix,alphahash_pars_fragment:rx,alphamap_fragment:sx,alphamap_pars_fragment:ox,alphatest_fragment:ax,alphatest_pars_fragment:lx,aomap_fragment:cx,aomap_pars_fragment:hx,batching_pars_vertex:ux,batching_vertex:dx,begin_vertex:fx,beginnormal_vertex:px,bsdfs:mx,iridescence_fragment:gx,bumpmap_pars_fragment:_x,clipping_planes_fragment:xx,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:vx,clipping_planes_vertex:Mx,color_fragment:Sx,color_pars_fragment:bx,color_pars_vertex:wx,color_vertex:Ex,common:Ax,cube_uv_reflection_fragment:Tx,defaultnormal_vertex:Cx,displacementmap_pars_vertex:Rx,displacementmap_vertex:Ix,emissivemap_fragment:Px,emissivemap_pars_fragment:Lx,colorspace_fragment:Nx,colorspace_pars_fragment:Dx,envmap_fragment:Fx,envmap_common_pars_fragment:Ux,envmap_pars_fragment:Ox,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:Zx,envmap_vertex:kx,fog_vertex:zx,fog_pars_vertex:Vx,fog_fragment:Hx,fog_pars_fragment:Gx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:Xx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:Yx,lights_pars_begin:qx,lights_toon_fragment:Jx,lights_toon_pars_fragment:Kx,lights_phong_fragment:jx,lights_phong_pars_fragment:Qx,lights_physical_fragment:ey,lights_physical_pars_fragment:ty,lights_fragment_begin:ny,lights_fragment_maps:iy,lights_fragment_end:ry,lightprobes_pars_fragment:sy,logdepthbuf_fragment:oy,logdepthbuf_pars_fragment:ay,logdepthbuf_pars_vertex:ly,logdepthbuf_vertex:cy,map_fragment:hy,map_pars_fragment:uy,map_particle_fragment:dy,map_particle_pars_fragment:fy,metalnessmap_fragment:py,metalnessmap_pars_fragment:my,morphinstance_vertex:gy,morphcolor_vertex:_y,morphnormal_vertex:xy,morphtarget_pars_vertex:yy,morphtarget_vertex:vy,normal_fragment_begin:My,normal_fragment_maps:Sy,normal_pars_fragment:by,normal_pars_vertex:wy,normal_vertex:Ey,normalmap_pars_fragment:Ay,clearcoat_normal_fragment_begin:Ty,clearcoat_normal_fragment_maps:Cy,clearcoat_pars_fragment:Ry,iridescence_pars_fragment:Iy,opaque_fragment:Py,packing:Ly,premultiplied_alpha_fragment:Ny,project_vertex:Dy,dithering_fragment:Fy,dithering_pars_fragment:Uy,roughnessmap_fragment:Oy,roughnessmap_pars_fragment:By,shadowmap_pars_fragment:ky,shadowmap_pars_vertex:zy,shadowmap_vertex:Vy,shadowmask_pars_fragment:Hy,skinbase_vertex:Gy,skinning_pars_vertex:Wy,skinning_vertex:Xy,skinnormal_vertex:$y,specularmap_fragment:Yy,specularmap_pars_fragment:qy,tonemapping_fragment:Zy,tonemapping_pars_fragment:Jy,transmission_fragment:Ky,transmission_pars_fragment:jy,uv_pars_fragment:Qy,uv_pars_vertex:ev,uv_vertex:tv,worldpos_vertex:nv,background_vert:iv,background_frag:rv,backgroundCube_vert:sv,backgroundCube_frag:ov,cube_vert:av,cube_frag:lv,depth_vert:cv,depth_frag:hv,distance_vert:uv,distance_frag:dv,equirect_vert:fv,equirect_frag:pv,linedashed_vert:mv,linedashed_frag:gv,meshbasic_vert:_v,meshbasic_frag:xv,meshlambert_vert:yv,meshlambert_frag:vv,meshmatcap_vert:Mv,meshmatcap_frag:Sv,meshnormal_vert:bv,meshnormal_frag:wv,meshphong_vert:Ev,meshphong_frag:Av,meshphysical_vert:Tv,meshphysical_frag:Cv,meshtoon_vert:Rv,meshtoon_frag:Iv,points_vert:Pv,points_frag:Lv,shadow_vert:Nv,shadow_frag:Dv,sprite_vert:Fv,sprite_frag:Uv},Ae={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},hi={basic:{uniforms:sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:sn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:sn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new et(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:sn([Ae.points,Ae.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:sn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:sn([Ae.common,Ae.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:sn([Ae.sprite,Ae.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:sn([Ae.common,Ae.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:sn([Ae.lights,Ae.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};hi.physical={uniforms:sn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Nl={r:0,b:0,g:0},Ov=new wt,yp=new it;yp.set(-1,0,0,0,1,0,0,0,1);function Bv(n,e,t,i,r,s){let o=new et(0),a=r===!0?0:1,c,l,h=null,d=0,u=null;function f(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){let M=E.backgroundBlurriness>0;y=e.get(y,M)}return y}function g(E){let y=!1,M=f(E);M===null?p(o,a):M&&M.isColor&&(p(M,1),y=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,y){let M=f(y);M&&(M.isCubeTexture||M.mapping===co)?(l===void 0&&(l=new _t(new Ot(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:ar(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yp),l.material.toneMapped=dt.getTransfer(M.colorSpace)!==vt,(h!==M||d!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new _t(new wi(2,2),new En({name:"BackgroundMaterial",uniforms:ar(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=dt.getTransfer(M.colorSpace)!==vt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,y){E.getRGB(Nl,Ah(n)),t.buffers.color.setClear(Nl.r,Nl.g,Nl.b,y,s)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,p(o,a)},render:g,addToRenderList:_,dispose:m}}function kv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,o=!1;function a(P,B,F,L,k){let H=!1,I=d(P,L,F,B);s!==I&&(s=I,l(s.object)),H=f(P,L,F,k),H&&g(P,L,F,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(P,B,F,L),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function d(P,B,F,L){let k=L.wireframe===!0,H=i[B.id];H===void 0&&(H={},i[B.id]=H);let I=P.isInstancedMesh===!0?P.id:0,K=H[I];K===void 0&&(K={},H[I]=K);let $=K[F.id];$===void 0&&($={},K[F.id]=$);let ee=$[k];return ee===void 0&&(ee=u(c()),$[k]=ee),ee}function u(P){let B=[],F=[],L=[];for(let k=0;k<t;k++)B[k]=0,F[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:F,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,B,F,L){let k=s.attributes,H=B.attributes,I=0,K=F.getAttributes();for(let $ in K)if(K[$].location>=0){let Q=k[$],pe=H[$];if(pe===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(pe=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(pe=P.instanceColor)),Q===void 0||Q.attribute!==pe||pe&&Q.data!==pe.data)return!0;I++}return s.attributesNum!==I||s.index!==L}function g(P,B,F,L){let k={},H=B.attributes,I=0,K=F.getAttributes();for(let $ in K)if(K[$].location>=0){let Q=H[$];Q===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor));let pe={};pe.attribute=Q,Q&&Q.data&&(pe.data=Q.data),k[$]=pe,I++}s.attributes=k,s.attributesNum=I,s.index=L}function _(){let P=s.newAttributes;for(let B=0,F=P.length;B<F;B++)P[B]=0}function p(P){m(P,0)}function m(P,B){let F=s.newAttributes,L=s.enabledAttributes,k=s.attributeDivisors;F[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),k[P]!==B&&(n.vertexAttribDivisor(P,B),k[P]=B)}function E(){let P=s.newAttributes,B=s.enabledAttributes;for(let F=0,L=B.length;F<L;F++)B[F]!==P[F]&&(n.disableVertexAttribArray(F),B[F]=0)}function y(P,B,F,L,k,H,I){I===!0?n.vertexAttribIPointer(P,B,F,k,H):n.vertexAttribPointer(P,B,F,L,k,H)}function M(P,B,F,L){_();let k=L.attributes,H=F.getAttributes(),I=B.defaultAttributeValues;for(let K in H){let $=H[K];if($.location>=0){let ee=k[K];if(ee===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor)),ee!==void 0){let Q=ee.normalized,pe=ee.itemSize,se=e.get(ee);if(se===void 0)continue;let qe=se.buffer,Ue=se.type,Be=se.bytesPerElement,z=Ue===n.INT||Ue===n.UNSIGNED_INT||ee.gpuType===qa;if(ee.isInterleavedBufferAttribute){let Y=ee.data,ce=Y.stride,$e=ee.offset;if(Y.isInstancedInterleavedBuffer){for(let Ee=0;Ee<$.locationSize;Ee++)m($.location+Ee,Y.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Ee=0;Ee<$.locationSize;Ee++)p($.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,qe);for(let Ee=0;Ee<$.locationSize;Ee++)y($.location+Ee,pe/$.locationSize,Ue,Q,ce*Be,($e+pe/$.locationSize*Ee)*Be,z)}else{if(ee.isInstancedBufferAttribute){for(let Y=0;Y<$.locationSize;Y++)m($.location+Y,ee.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Y=0;Y<$.locationSize;Y++)p($.location+Y);n.bindBuffer(n.ARRAY_BUFFER,qe);for(let Y=0;Y<$.locationSize;Y++)y($.location+Y,pe/$.locationSize,Ue,Q,pe*Be,pe/$.locationSize*Y*Be,z)}}else if(I!==void 0){let Q=I[K];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv($.location,Q);break;case 3:n.vertexAttrib3fv($.location,Q);break;case 4:n.vertexAttrib4fv($.location,Q);break;default:n.vertexAttrib1fv($.location,Q)}}}}E()}function v(){T();for(let P in i){let B=i[P];for(let F in B){let L=B[F];for(let k in L){let H=L[k];for(let I in H)h(H[I].object),delete H[I];delete L[k]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;let B=i[P.id];for(let F in B){let L=B[F];for(let k in L){let H=L[k];for(let I in H)h(H[I].object),delete H[I];delete L[k]}}delete i[P.id]}function b(P){for(let B in i){let F=i[B];for(let L in F){let k=F[L];if(k[P.id]===void 0)continue;let H=k[P.id];for(let I in H)h(H[I].object),delete H[I];delete k[P.id]}}}function x(P){for(let B in i){let F=i[B],L=P.isInstancedMesh===!0?P.id:0,k=F[L];if(k!==void 0){for(let H in k){let I=k[H];for(let K in I)h(I[K].object),delete I[K];delete k[H]}delete F[L],Object.keys(F).length===0&&delete i[B]}}}function T(){C(),o=!0,s!==r&&(s=r,l(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:C,dispose:v,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:p,disableUnusedAttributes:E}}function zv(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Vv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==Dn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let x=b===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==yn&&b!==$n&&!x&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Je("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:M,maxSamples:v,samples:w}}function Hv(n){let e=this,t=null,i=0,r=!1,s=!1,o=new bn,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||r;return r=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!r||g===null||g.length===0||s&&!p)s?h(null):l();else{let E=s?0:i,y=E*4,M=m.clippingState||null;c.value=M,M=h(g,u,y,f);for(let v=0;v!==y;++v)M[v]=t[v];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let m=f+_*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,M=f;y!==_;++y,M+=4)o.copy(d[y]).applyMatrix4(E,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var os=4,Gv=6,Wv=20,Xv=256,xo=new Qr,Kf=new et,Ih=null,Ph=0,Lh=0,Nh=!1,$v=new D,lr=new D,Fl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=$v}=s;Ih=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ep(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ih,Ph,Lh),this._renderer.xr.enabled=Nh,e.scissorTest=!1,ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gi||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ih=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Yn,format:Dn,colorSpace:Fs,depthBuffer:!1},r=jf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jf(e,t,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Yv(s)),this._blurMaterial=Zv(s,e,t),this._ggxMaterial=qv(s,e,t)}return r}_compileMaterial(e){let t=new _t(new $t,e);this._renderer.compile(t,xo)}_sceneToCubeUV(e,t,i,r,s){let c=new Jt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Kf),d.toneMapping=Wn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new _t(new Ot,new Gn({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,p=_.material,m=!1,E=e.background;E?E.isColor&&(p.color.copy(E),e.background=null,m=!0):(p.color.copy(Kf),m=!0);for(let y=0;y<6;y++){let M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));let v=this._cubeSize;ss(r,M*v,y>2?v:0,v,v),d.setRenderTarget(r),m&&d.render(_,c),d.render(e,c)}d.toneMapping=f,d.autoClear=u,e.background=E}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Gi||e.mapping===sr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ep()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;ss(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,xo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,l=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-h*h),u=l*1.25,f=d*u,{_lodMax:g}=this,_=this._sizeLods[i],p=3*_*(i>g-os?i-g+os:0),m=4*(this._cubeSize-_);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,ss(s,p,m,3*_,2*_),r.setRenderTarget(s),r.render(a,xo),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=g-i,ss(e,p,m,3*_,2*_),r.setRenderTarget(e),r.render(a,xo)}_blur(e,t,i,r){let s=this._pingPongRenderTarget,o=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,i,o),this._blurPass(s,e,i,i,o)}_blurPass(e,t,i,r,s){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[r];c.material=a;let l=a.uniforms;l.envMap.value=e.texture,l.sigma.value=s,l.mipInt.value=this._lodMax-i;let h=this._sizeLods[r],d=3*h*(r>this._lodMax-os?r-this._lodMax+os:0),u=4*(this._cubeSize-h);ss(t,d,u,3*h,2*h),o.setRenderTarget(t),o.render(c,xo)}};function Yv(n){let e=[],t=[],i=n,r=n-os+1+Gv;for(let s=0;s<r;s++){let o=Math.pow(2,i);e.push(o);let a=1/(o-2),c=-a,l=1+a,h=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,f=3,g=new Float32Array(f*u*d),_=new Float32Array(f*u*d);for(let m=0;m<d;m++){let E=m%3*2/3-1,y=m>2?0:-1,M=[E,y,0,E+2/3,y,0,E+2/3,y+1,0,E,y,0,E+2/3,y+1,0,E,y+1,0];g.set(M,f*u*m);for(let v=0;v<u;v++){let w=h[v*2]*2-1,b=h[v*2+1]*2-1;m===0?lr.set(1,b,w):m===1?lr.set(-w,1,-b):m===2?lr.set(-w,b,1):m===3?lr.set(-1,b,-w):m===4?lr.set(-w,-1,b):lr.set(w,b,-1),lr.toArray(_,(m*u+v)*f)}}let p=new $t;p.setAttribute("position",new _n(g,f)),p.setAttribute("outputDirection",new _n(_,f)),t.push(new _t(p,null)),i>os&&i--}return{lodMeshes:t,sizeLods:e}}function jf(n,e,t){let i=new xn(n,e,t);return i.texture.mapping=co,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ss(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function qv(n,e,t){return new En({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Xv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Zv(n,e,t){return new En({name:"SphericalGaussianBlur",defines:{SAMPLES:Wv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Qf(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function ep(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Bl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ul=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Gs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ot(5,5,5),s=new En({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:li});s.uniforms.tEquirect.value=t;let o=new _t(r,s),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=Kt),new Ga(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}};function Jv(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?o(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===Xa||f===$a)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Ul(g.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",l),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u.mapping,g=f===Xa||f===$a,_=f===Gi||f===sr;if(g||_){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Fl(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let E=u.image;return g&&E&&E.height>0||_&&E&&c(E)?(i===null&&(i=new Fl(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===Xa?u.mapping=Gi:f===$a&&(u.mapping=sr),u}function c(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function Kv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&tr("WebGLRenderer: "+i+" extension not supported."),r}}}function jv(n,e,t,i){let r={},s=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete r[u.id];let f=s.get(u);f&&(e.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let f in u)e.update(u[f],n.ARRAY_BUFFER)}function l(d){let u=[],f=d.index,g=d.attributes.position,_=0;if(g===void 0)return;if(f!==null){let E=f.array;_=f.version;for(let y=0,M=E.length;y<M;y+=3){let v=E[y+0],w=E[y+1],b=E[y+2];u.push(v,w,w,b,b,v)}}else{let E=g.array;_=g.version;for(let y=0,M=E.length/3-1;y<M;y+=3){let v=y+0,w=y+1,b=y+2;u.push(v,w,w,b,b,v)}}let p=new(g.count>=65535?Vs:zs)(u,1);p.version=_;let m=s.get(d);m&&e.remove(m),s.set(d,p)}function h(d){let u=s.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Qv(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,s,d*o),t.update(u,i,1)}function l(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,s,d*o,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function eM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function tM(n,e,t){let i=new WeakMap,r=new It;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let T=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let M=a.attributes.position.count*y,v=1;M>e.maxTextureSize&&(v=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*v*4*d),b=new Bs(w,M,v,d);b.type=$n,b.needsUpdate=!0;let x=y*4;for(let C=0;C<d;C++){let P=p[C],B=m[C],F=E[C],L=M*v*4*C;for(let k=0;k<P.count;k++){let H=k*x;f===!0&&(r.fromBufferAttribute(P,k),w[L+H+0]=r.x,w[L+H+1]=r.y,w[L+H+2]=r.z,w[L+H+3]=0),g===!0&&(r.fromBufferAttribute(B,k),w[L+H+4]=r.x,w[L+H+5]=r.y,w[L+H+6]=r.z,w[L+H+7]=0),_===!0&&(r.fromBufferAttribute(F,k),w[L+H+8]=r.x,w[L+H+9]=r.y,w[L+H+10]=r.z,w[L+H+11]=F.itemSize===4?r.w:1)}}u={count:d,texture:b,size:new ye(M,v)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function nM(n,e,t,i,r){let s=new WeakMap;function o(l){let h=r.render.frame,d=l.geometry,u=e.get(l,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var iM={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[lo]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function rM(n,e,t,i,r,s){let o=new xn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new $t;l.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Et([0,2,0,0,2,0],2));let h=new Ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new _t(l,h),u=new Qr(-1,1,1,-1,0,1),f=null,g=null,_=!1,p,m=null,E=[],y=!1;this.setSize=function(M,v){o.setSize(M,v),a!==null&&a.setSize(M,v),c!==null&&c.setSize(M,v);for(let w=0;w<E.length;w++){let b=E[w];b.setSize&&b.setSize(M,v)}},this.setEffects=function(M){E=M,y=E.length>0&&E[0].isRenderPass===!0;let v=o.width,w=o.height;E.length>0&&a===null&&(a=new xn(v,w,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),c=new xn(v,w,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));for(let b=0;b<E.length;b++){let x=E[b];x.setSize&&x.setSize(v,w)}},this.begin=function(M,v){if(_||M.toneMapping===Wn&&E.length===0)return!1;if(m=v,v!==null){let w=v.width,b=v.height;(o.width!==w||o.height!==b)&&this.setSize(w,b)}return y===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=Wn,!0},this.hasRenderPass=function(){return y},this.end=function(M,v){M.toneMapping=p,_=!0;let w=o,b=a;for(let x=0;x<E.length;x++){let T=E[x];T.enabled!==!1&&(T.render(M,b,w,v),T.needsSwap!==!1&&(w=b,b=b===a?c:a))}if(f!==M.outputColorSpace||g!==M.toneMapping){f=M.outputColorSpace,g=M.toneMapping,h.defines={},dt.getTransfer(f)===vt&&(h.defines.SRGB_TRANSFER="");let x=iM[g];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(m),M.render(d,u),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var vp=new hn,Uh=new Bi(1,1),Mp=new Bs,Sp=new ya,bp=new Gs,tp=[],np=[],ip=new Float32Array(16),rp=new Float32Array(9),sp=new Float32Array(4);function ls(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=tp[r];if(s===void 0&&(s=new Float32Array(r),tp[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function kl(n,e){let t=np[e];t===void 0&&(t=new Int32Array(e),np[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function sM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function oM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function aM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function lM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function cM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;sp.set(i),n.uniformMatrix2fv(this.addr,!1,sp),zt(t,i)}}function hM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;rp.set(i),n.uniformMatrix3fv(this.addr,!1,rp),zt(t,i)}}function uM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;ip.set(i),n.uniformMatrix4fv(this.addr,!1,ip),zt(t,i)}}function dM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function pM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function mM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function gM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function xM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function yM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function vM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Uh.compareFunction=t.isReversedDepthBuffer()?Ll:Pl,s=Uh):s=vp,t.setTexture2D(e||s,r)}function MM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Sp,r)}function SM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||bp,r)}function bM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Mp,r)}function wM(n){switch(n){case 5126:return sM;case 35664:return oM;case 35665:return aM;case 35666:return lM;case 35674:return cM;case 35675:return hM;case 35676:return uM;case 5124:case 35670:return dM;case 35667:case 35671:return fM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return _M;case 36295:return xM;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return SM;case 36289:case 36303:case 36311:case 36292:return bM}}function EM(n,e){n.uniform1fv(this.addr,e)}function AM(n,e){let t=ls(e,this.size,2);n.uniform2fv(this.addr,t)}function TM(n,e){let t=ls(e,this.size,3);n.uniform3fv(this.addr,t)}function CM(n,e){let t=ls(e,this.size,4);n.uniform4fv(this.addr,t)}function RM(n,e){let t=ls(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function IM(n,e){let t=ls(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function PM(n,e){let t=ls(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function LM(n,e){n.uniform1iv(this.addr,e)}function NM(n,e){n.uniform2iv(this.addr,e)}function DM(n,e){n.uniform3iv(this.addr,e)}function FM(n,e){n.uniform4iv(this.addr,e)}function UM(n,e){n.uniform1uiv(this.addr,e)}function OM(n,e){n.uniform2uiv(this.addr,e)}function BM(n,e){n.uniform3uiv(this.addr,e)}function kM(n,e){n.uniform4uiv(this.addr,e)}function zM(n,e,t){let i=this.cache,r=e.length,s=kl(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Uh:o=vp;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function VM(n,e,t){let i=this.cache,r=e.length,s=kl(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Sp,s[o])}function HM(n,e,t){let i=this.cache,r=e.length,s=kl(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||bp,s[o])}function GM(n,e,t){let i=this.cache,r=e.length,s=kl(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Mp,s[o])}function WM(n){switch(n){case 5126:return EM;case 35664:return AM;case 35665:return TM;case 35666:return CM;case 35674:return RM;case 35675:return IM;case 35676:return PM;case 5124:case 35670:return LM;case 35667:case 35671:return NM;case 35668:case 35672:return DM;case 35669:case 35673:return FM;case 5125:return UM;case 36294:return OM;case 36295:return BM;case 36296:return kM;case 35678:case 36198:case 36298:case 36306:case 35682:return zM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return HM;case 36289:case 36303:case 36311:case 36292:return GM}}var Oh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wM(t.type)}},Bh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=WM(t.type)}},kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function op(n,e){n.seq.push(e),n.map[e.id]=e}function XM(n,e,t){let i=n.name,r=i.length;for(Dh.lastIndex=0;;){let s=Dh.exec(i),o=Dh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){op(t,l===void 0?new Oh(a,n,e):new Bh(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new kh(a),op(t,d)),t=d}}}var as=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);XM(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function ap(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var $M=37297,YM=0;function qM(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var lp=new it;function ZM(n){dt._getMatrix(lp,dt.workingColorSpace,n);let e=`mat3( ${lp.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Us:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+qM(n.getShaderSource(e),a)}else return s}function JM(n,e){let t=ZM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var KM={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[lo]:"ACESFilmic",[dh]:"AgX",[fh]:"Neutral",[uh]:"Custom"};function jM(n,e){let t=KM[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dl=new D;function QM(){dt.getLuminanceCoefficients(Dl);let n=Dl.x.toFixed(4),e=Dl.y.toFixed(4),t=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function tS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function nS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function vo(n){return n!==""}function hp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function up(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iS=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(n){return n.replace(iS,sS)}var rS=new Map;function sS(n,e){let t=at[e];if(t===void 0){let i=rS.get(e);if(i!==void 0)t=at[i],Je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return zh(t)}var oS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dp(n){return n.replace(oS,aS)}function aS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var lS={[ir]:"SHADOWMAP_TYPE_PCF",[ts]:"SHADOWMAP_TYPE_VSM"};function cS(n){return lS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hS={[Gi]:"ENVMAP_TYPE_CUBE",[sr]:"ENVMAP_TYPE_CUBE",[co]:"ENVMAP_TYPE_CUBE_UV"};function uS(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":hS[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var dS={[sr]:"ENVMAP_MODE_REFRACTION"};function fS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":dS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pS={[ah]:"ENVMAP_BLENDING_MULTIPLY",[Af]:"ENVMAP_BLENDING_MIX",[Tf]:"ENVMAP_BLENDING_ADD"};function mS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":pS[n.combine]||"ENVMAP_BLENDING_NONE"}function gS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function _S(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=cS(t),l=uS(t),h=fS(t),d=mS(t),u=gS(t),f=eS(t),g=tS(s),_=r.createProgram(),p,m,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vo).join(`
`),m.length>0&&(m+=`
`)):(p=[fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),m=[fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?at.tonemapping_pars_fragment:"",t.toneMapping!==Wn?jM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,JM("linearToOutputTexel",t.outputColorSpace),QM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vo).join(`
`)),o=zh(o),o=hp(o,t),o=up(o,t),a=zh(a),a=hp(a,t),a=up(a,t),o=dp(o),a=dp(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=E+p+o,M=E+m+a,v=ap(r,r.VERTEX_SHADER,y),w=ap(r,r.FRAGMENT_SHADER,M);r.attachShader(_,v),r.attachShader(_,w),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function b(P){if(n.debug.checkShaderErrors){let B=r.getProgramInfoLog(_)||"",F=r.getShaderInfoLog(v)||"",L=r.getShaderInfoLog(w)||"",k=B.trim(),H=F.trim(),I=L.trim(),K=!0,$=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,v,w);else{let ee=cp(r,v,"vertex"),Q=cp(r,w,"fragment");Qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+ee+`
`+Q)}else k!==""?Je("WebGLProgram: Program Info Log:",k):(H===""||I==="")&&($=!1);$&&(P.diagnostics={runnable:K,programLog:k,vertexShader:{log:H,prefix:p},fragmentShader:{log:I,prefix:m}})}r.deleteShader(v),r.deleteShader(w),x=new as(r,_),T=nS(r,_)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(_,$M)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=YM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=w,this}var xS=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Hh(e),t.set(e,i)),i}},Hh=class{constructor(e){this.id=xS++,this.code=e,this.usedTimes=0}};function yS(n){return n===$i||n===go||n===_o}function vS(n,e,t,i,r,s){let o=new Gr,a=new Vh,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return c.add(x),x===0?"uv":`uv${x}`}function _(x,T,C,P,B,F){let L=P.fog,k=B.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,K=e.get(x.envMap||H,I),$=K&&K.mapping===co?K.image.height:null,ee=f[x.type];x.precision!==null&&(u=i.getMaxPrecision(x.precision),u!==x.precision&&Je("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,pe=Q!==void 0?Q.length:0,se=0;k.morphAttributes.position!==void 0&&(se=1),k.morphAttributes.normal!==void 0&&(se=2),k.morphAttributes.color!==void 0&&(se=3);let qe,Ue,Be,z;if(ee){let xt=hi[ee];qe=xt.vertexShader,Ue=xt.fragmentShader}else{qe=x.vertexShader,Ue=x.fragmentShader;let xt=a.getVertexShaderStage(x),pt=a.getFragmentShaderStage(x);a.update(x,xt,pt),Be=xt.id,z=pt.id}let Y=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),$e=B.isInstancedMesh===!0,Ee=B.isBatchedMesh===!0,Ye=!!x.map,ft=!!x.matcap,ne=!!K,ae=!!x.aoMap,le=!!x.lightMap,ue=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,Ze=!!x.displacementMap,Pe=!!x.emissiveMap,Ke=!!x.metalnessMap,We=!!x.roughnessMap,N=x.anisotropy>0,je=x.clearcoat>0,rt=x.dispersion>0,R=x.retroreflectivity>0,S=x.iridescence>0,V=x.sheen>0,G=x.transmission>0,J=N&&!!x.anisotropyMap,fe=je&&!!x.clearcoatMap,_e=je&&!!x.clearcoatNormalMap,j=je&&!!x.clearcoatRoughnessMap,ie=S&&!!x.iridescenceMap,he=S&&!!x.iridescenceThicknessMap,be=V&&!!x.sheenColorMap,me=V&&!!x.sheenRoughnessMap,xe=!!x.specularMap,Ve=!!x.specularColorMap,Le=!!x.specularIntensityMap,tt=G&&!!x.transmissionMap,O=G&&!!x.thicknessMap,Me=!!x.gradientMap,te=!!x.alphaMap,Se=x.alphaTest>0,Te=!!x.alphaHash,re=!!x.extensions,He=Wn;x.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(He=n.toneMapping);let Oe={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:qe,fragmentShader:Ue,defines:x.defines,customVertexShaderID:Be,customFragmentShaderID:z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:Ee,batchingColor:Ee&&B._colorsTexture!==null,instancing:$e,instancingColor:$e&&B.instanceColor!==null,instancingMorph:$e&&B.morphTexture!==null,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ye,matcap:ft,envMap:ne,envMapMode:ne&&K.mapping,envMapCubeUVHeight:$,aoMap:ae,lightMap:le,bumpMap:ue,normalMap:ge,displacementMap:Ze,emissiveMap:Pe,normalMapObjectSpace:ge&&x.normalMapType===If,normalMapTangentSpace:ge&&x.normalMapType===Il,packedNormalMap:ge&&x.normalMapType===Il&&yS(x.normalMap.format),metalnessMap:Ke,roughnessMap:We,anisotropy:N,anisotropyMap:J,clearcoat:je,clearcoatMap:fe,clearcoatNormalMap:_e,clearcoatRoughnessMap:j,dispersion:rt,retroreflection:R,iridescence:S,iridescenceMap:ie,iridescenceThicknessMap:he,sheen:V,sheenColorMap:be,sheenRoughnessMap:me,specularMap:xe,specularColorMap:Ve,specularIntensityMap:Le,transmission:G,transmissionMap:tt,thicknessMap:O,gradientMap:Me,opaque:x.transparent===!1&&x.blending===ns&&x.alphaToCoverage===!1,alphaMap:te,alphaTest:Se,alphaHash:Te,combine:x.combine,mapUv:Ye&&g(x.map.channel),aoMapUv:ae&&g(x.aoMap.channel),lightMapUv:le&&g(x.lightMap.channel),bumpMapUv:ue&&g(x.bumpMap.channel),normalMapUv:ge&&g(x.normalMap.channel),displacementMapUv:Ze&&g(x.displacementMap.channel),emissiveMapUv:Pe&&g(x.emissiveMap.channel),metalnessMapUv:Ke&&g(x.metalnessMap.channel),roughnessMapUv:We&&g(x.roughnessMap.channel),anisotropyMapUv:J&&g(x.anisotropyMap.channel),clearcoatMapUv:fe&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:_e&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:be&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:me&&g(x.sheenRoughnessMap.channel),specularMapUv:xe&&g(x.specularMap.channel),specularColorMapUv:Ve&&g(x.specularColorMap.channel),specularIntensityMapUv:Le&&g(x.specularIntensityMap.channel),transmissionMapUv:tt&&g(x.transmissionMap.channel),thicknessMapUv:O&&g(x.thicknessMap.channel),alphaMapUv:te&&g(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ge||N),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(Ye||te),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:se,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:Ye&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===vt,decodeVideoTextureEmissive:Pe&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===vt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ai,flipSided:x.side===dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:re&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&x.extensions.multiDraw===!0||Ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function p(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)T.push(C),T.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(T,x),E(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function E(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let T=f[x.type],C;if(T){let P=hi[T];C=qf.clone(P.uniforms)}else C=x.uniforms;return C}function M(x,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new _S(n,T,x,r),l.push(C),h.set(T,C)),C}function v(x){if(--x.usedTimes===0){let T=l.indexOf(x);l[T]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function b(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:w,programs:l,dispose:b}}function MS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function SS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function pp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mp(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,_,p,m){let E=n[e];return E===void 0?(E={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},n[e]=E):(E.id=u.id,E.object=u,E.geometry=f,E.material=g,E.materialVariant=o(u),E.groupOrder=_,E.renderOrder=u.renderOrder,E.z=p,E.group=m),e++,E}function c(u,f,g,_,p,m,E){E.reversedDepth===!0&&(p=-p);let y=a(u,f,g,_,p,m);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):t.push(y)}function l(u,f,g,_,p,m){let E=a(u,f,g,_,p,m);g.transmission>0?i.unshift(E):g.transparent===!0?r.unshift(E):t.unshift(E)}function h(u,f){t.length>1&&t.sort(u||SS),i.length>1&&i.sort(f||pp),r.length>1&&r.sort(f||pp)}function d(){for(let u=e,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:d,sort:h}}function bS(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new mp,n.set(i,[o])):r>=s.length?(o=new mp,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function wS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new et};break;case"SpotLight":t={position:new D,direction:new D,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function ES(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var AS=0;function TS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function CS(n){let e=new wS,t=ES(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let r=new D,s=new wt,o=new wt;function a(l){let h=0,d=0,u=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,E=0,y=0,M=0,v=0,w=0,b=0,x=0,T=0,C=0;l.sort(TS);for(let B=0,F=l.length;B<F;B++){let L=l[B],k=L.color,H=L.intensity,I=L.distance,K=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===$i?K=L.shadow.map.texture:K=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=k.r*H,d+=k.g*H,u+=k.b*H;else if(L.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(L.sh.coefficients[$],H);C++}else if(L.isSunLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ee=L.shadow,Q=t.get(L);Q.shadowIntensity=ee.intensity,Q.shadowBias=ee.bias,Q.shadowNormalBias=ee.normalBias,Q.shadowRadius=ee.radius,Q.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[g]=Q,i.sunShadowMap[g]=K;let pe=ee.getViewportCount();for(let se=0;se<pe;se++)i.sunShadowMatrix[_+se]=ee.getMatrix(se),i.sunShadowCascade[_+se]=ee._cascadeData[se];_+=pe,g++}i.sun[f]=$,f++}else if(L.isDirectionalLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ee=L.shadow,Q=t.get(L);Q.shadowIntensity=ee.intensity,Q.shadowBias=ee.bias,Q.shadowNormalBias=ee.normalBias,Q.shadowRadius=ee.radius,Q.shadowMapSize=ee.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=K,i.directionalShadowMatrix[p]=L.shadow.matrix,v++}i.directional[p]=$,p++}else if(L.isSpotLight){let $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(k).multiplyScalar(H),$.distance=I,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,i.spot[E]=$;let ee=L.shadow;if(L.map&&(i.spotLightMap[x]=L.map,x++,ee.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[E]=ee.matrix,L.castShadow){let Q=t.get(L);Q.shadowIntensity=ee.intensity,Q.shadowBias=ee.bias,Q.shadowNormalBias=ee.normalBias,Q.shadowRadius=ee.radius,Q.shadowMapSize=ee.mapSize,i.spotShadow[E]=Q,i.spotShadowMap[E]=K,b++}E++}else if(L.isRectAreaLight){let $=e.get(L);$.color.copy(k).multiplyScalar(H),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=$,y++}else if(L.isPointLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let ee=L.shadow,Q=t.get(L);Q.shadowIntensity=ee.intensity,Q.shadowBias=ee.bias,Q.shadowNormalBias=ee.normalBias,Q.shadowRadius=ee.radius,Q.shadowMapSize=ee.mapSize,Q.shadowCameraNear=ee.camera.near,Q.shadowCameraFar=ee.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=K,i.pointShadowMatrix[m]=L.shadow.matrix,w++}i.point[m]=$,m++}else if(L.isHemisphereLight){let $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(H),$.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[M]=$,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let P=i.hash;(P.sunLength!==f||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==E||P.rectAreaLength!==y||P.hemiLength!==M||P.numSunShadows!==g||P.numDirectionalShadows!==v||P.numPointShadows!==w||P.numSpotShadows!==b||P.numSpotMaps!==x||P.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=p,i.spot.length=E,i.rectArea.length=y,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+x-T,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,P.sunLength=f,P.directionalLength=p,P.pointLength=m,P.spotLength=E,P.rectAreaLength=y,P.hemiLength=M,P.numSunShadows=g,P.numDirectionalShadows=v,P.numPointShadows=w,P.numSpotShadows=b,P.numSpotMaps=x,P.numLightProbes=C,i.version=AS++)}function c(l,h){let d=0,u=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let E=0,y=l.length;E<y;E++){let M=l[E];if(M.isSunLight){let v=i.sun[d];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=i.spot[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let v=i.rectArea[_];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let v=i.hemi[p];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:i}}function gp(n){let e=new CS(n),t=[],i=[],r=[];function s(u){d.camera=u,t.length=0,i.length=0,r.length=0}function o(u){t.push(u)}function a(u){i.push(u)}function c(u){r.push(u)}function l(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function RS(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new gp(n),e.set(r,[a])):s>=o.length?(a=new gp(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var IS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PS=`uniform sampler2D shadow_pass;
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
}`,LS=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],NS=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],_p=new wt,yo=new D,Fh=new D;function DS(n,e,t){let i=new $r,r=new ye,s=new ye,o=new It,a=new Pa,c=new La,l={},h=t.maxTextureSize,d={[oi]:dn,[dn]:oi,[ai]:ai},u=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:IS,fragmentShader:PS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new $t;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _t(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let m=this.type;this.render=function(w,b,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===af&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let T=n.getRenderTarget(),C=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),B=n.state;B.setBlending(li),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let F=m!==this.type;F&&b.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=w.length;L<k;L++){let H=w[L],I=H.shadow;if(I===void 0){Je("WebGLShadowMap:",H,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);let K=I.getFrameExtents();r.multiply(K),s.copy(I.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/K.x),r.x=s.x*K.x,I.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/K.y),r.y=s.y*K.y,I.mapSize.y=s.y));let $=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=$,I.map===null||F===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===ts){if(H.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new xn(r.x,r.y,{format:$i,type:Yn,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),I.map.texture.name=H.name+".shadowMap",I.map.depthTexture=new Bi(r.x,r.y,$n),I.map.depthTexture.name=H.name+".shadowMapDepth",I.map.depthTexture.format=ni,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Xt,I.map.depthTexture.magFilter=Xt}else H.isPointLight?(I.map=new Ul(r.x),I.map.depthTexture=new ba(r.x,Xn)):(I.map=new xn(r.x,r.y),I.map.depthTexture=new Bi(r.x,r.y,Xn)),I.map.depthTexture.name=H.name+".shadowMap",I.map.depthTexture.format=ni,this.type===ir?(I.map.depthTexture.compareFunction=$?Ll:Pl,I.map.depthTexture.minFilter=Kt,I.map.depthTexture.magFilter=Kt):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Xt,I.map.depthTexture.magFilter=Xt);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==r.x||I.map.height!==r.y)&&I.map.setSize(r.x,r.y);let ee=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();H.isPointLight!==!0&&I.updateMatrices(H,x);for(let Q=0;Q<ee;Q++){let pe=I.getCamera(Q);if(H.isPointLight){let se=I.camera,qe=I.matrix,Ue=H.distance||se.far;Ue!==se.far&&(se.far=Ue,se.updateProjectionMatrix()),yo.setFromMatrixPosition(H.matrixWorld),se.position.copy(yo),Fh.copy(se.position),Fh.add(LS[Q]),se.up.copy(NS[Q]),se.lookAt(Fh),se.updateMatrixWorld(),qe.makeTranslation(-yo.x,-yo.y,-yo.z),_p.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),I._frustum.setFromProjectionMatrix(_p,se.coordinateSystem,se.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,Q),n.clear();else{Q===0&&(n.setRenderTarget(I.map),n.clear());let se=I.getViewport(Q);o.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),B.viewport(o)}i=I.getFrustum(Q),M(b,x,pe,H,this.type)}I.isPointLightShadow!==!0&&this.type===ts&&E(I,x),I.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(T,C,P)};function E(w,b){let x=e.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new xn(r.x,r.y,{format:$i,type:Yn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(b,null,x,u,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(b,null,x,f,_,null)}function y(w,b,x,T){let C=null,P=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)C=P;else if(C=x.isPointLight===!0?c:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let B=C.uuid,F=b.uuid,L=l[B];L===void 0&&(L={},l[B]=L);let k=L[F];k===void 0&&(k=C.clone(),L[F]=k,b.addEventListener("dispose",v)),C=k}if(C.visible=b.visible,C.wireframe=b.wireframe,T===ts?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:d[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=n.properties.get(C);B.light=x}return C}function M(w,b,x,T,C){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===ts)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);let F=e.update(w),L=w.material;if(Array.isArray(L)){let k=F.groups;for(let H=0,I=k.length;H<I;H++){let K=k[H],$=L[K.materialIndex];if($&&$.visible){let ee=y(w,$,T,C);w.onBeforeShadow(n,w,b,x,F,ee,K),n.renderBufferDirect(x,null,F,ee,w,K),w.onAfterShadow(n,w,b,x,F,ee,K)}}}else if(L.visible){let k=y(w,L,T,C);w.onBeforeShadow(n,w,b,x,F,k,null),n.renderBufferDirect(x,null,F,k,w,null),w.onAfterShadow(n,w,b,x,F,k,null)}}let B=w.children;for(let F=0,L=B.length;F<L;F++)M(B[F],b,x,T,C)}function v(w){w.target.removeEventListener("dispose",v);for(let x in l){let T=l[x],C=w.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function FS(n,e){function t(){let O=!1,Me=new It,te=null,Se=new It(0,0,0,0);return{setMask:function(Te){te!==Te&&!O&&(n.colorMask(Te,Te,Te,Te),te=Te)},setLocked:function(Te){O=Te},setClear:function(Te,re,He,Oe,xt){xt===!0&&(Te*=Oe,re*=Oe,He*=Oe),Me.set(Te,re,He,Oe),Se.equals(Me)===!1&&(n.clearColor(Te,re,He,Oe),Se.copy(Me))},reset:function(){O=!1,te=null,Se.set(-1,0,0,0)}}}function i(){let O=!1,Me=!1,te=null,Se=null,Te=null;return{setReversed:function(re){if(Me!==re){let He=e.get("EXT_clip_control");re?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Me=re;let Oe=Te;Te=null,this.setClear(Oe)}},getReversed:function(){return Me},setTest:function(re){re?Y(n.DEPTH_TEST):ce(n.DEPTH_TEST)},setMask:function(re){te!==re&&!O&&(n.depthMask(re),te=re)},setFunc:function(re){if(Me&&(re=Hf[re]),Se!==re){switch(re){case la:n.depthFunc(n.NEVER);break;case ca:n.depthFunc(n.ALWAYS);break;case ha:n.depthFunc(n.LESS);break;case Or:n.depthFunc(n.LEQUAL);break;case ua:n.depthFunc(n.EQUAL);break;case da:n.depthFunc(n.GEQUAL);break;case fa:n.depthFunc(n.GREATER);break;case pa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=re}},setLocked:function(re){O=re},setClear:function(re){Te!==re&&(Te=re,Me&&(re=1-re),n.clearDepth(re))},reset:function(){O=!1,te=null,Se=null,Te=null,Me=!1}}}function r(){let O=!1,Me=null,te=null,Se=null,Te=null,re=null,He=null,Oe=null,xt=null;return{setTest:function(pt){O||(pt?Y(n.STENCIL_TEST):ce(n.STENCIL_TEST))},setMask:function(pt){Me!==pt&&!O&&(n.stencilMask(pt),Me=pt)},setFunc:function(pt,pn,mn){(te!==pt||Se!==pn||Te!==mn)&&(n.stencilFunc(pt,pn,mn),te=pt,Se=pn,Te=mn)},setOp:function(pt,pn,mn){(re!==pt||He!==pn||Oe!==mn)&&(n.stencilOp(pt,pn,mn),re=pt,He=pn,Oe=mn)},setLocked:function(pt){O=pt},setClear:function(pt){xt!==pt&&(n.clearStencil(pt),xt=pt)},reset:function(){O=!1,Me=null,te=null,Se=null,Te=null,re=null,He=null,Oe=null,xt=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,E=null,y=null,M=null,v=null,w=null,b=null,x=new et(0,0,0),T=0,C=!1,P=null,B=null,F=null,L=null,k=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,K=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec($)[1]),I=K>=1):$.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),I=K>=2);let ee=null,Q={},pe=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),qe=new It().fromArray(pe),Ue=new It().fromArray(se);function Be(O,Me,te,Se){let Te=new Uint8Array(4),re=n.createTexture();n.bindTexture(O,re),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<te;He++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(Me+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return re}let z={};z[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(n.DEPTH_TEST),o.setFunc(Or),ue(!1),ge(th),Y(n.CULL_FACE),ae(li);function Y(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function ce(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function $e(O,Me){return u[O]!==Me?(n.bindFramebuffer(O,Me),u[O]=Me,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Me),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function Ee(O,Me){let te=g,Se=!1;if(O){te=f.get(Me),te===void 0&&(te=[],f.set(Me,te));let Te=O.textures;if(te.length!==Te.length||te[0]!==n.COLOR_ATTACHMENT0){for(let re=0,He=Te.length;re<He;re++)te[re]=n.COLOR_ATTACHMENT0+re;te.length=Te.length,Se=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,Se=!0);Se&&n.drawBuffers(te)}function Ye(O){return _!==O?(n.useProgram(O),_=O,!0):!1}let ft={[rr]:n.FUNC_ADD,[cf]:n.FUNC_SUBTRACT,[hf]:n.FUNC_REVERSE_SUBTRACT};ft[uf]=n.MIN,ft[df]=n.MAX;let ne={[ff]:n.ZERO,[pf]:n.ONE,[mf]:n.SRC_COLOR,[sh]:n.SRC_ALPHA,[Mf]:n.SRC_ALPHA_SATURATE,[yf]:n.DST_COLOR,[_f]:n.DST_ALPHA,[gf]:n.ONE_MINUS_SRC_COLOR,[oh]:n.ONE_MINUS_SRC_ALPHA,[vf]:n.ONE_MINUS_DST_COLOR,[xf]:n.ONE_MINUS_DST_ALPHA,[Sf]:n.CONSTANT_COLOR,[bf]:n.ONE_MINUS_CONSTANT_COLOR,[wf]:n.CONSTANT_ALPHA,[Ef]:n.ONE_MINUS_CONSTANT_ALPHA};function ae(O,Me,te,Se,Te,re,He,Oe,xt,pt){if(O===li){p===!0&&(ce(n.BLEND),p=!1);return}if(p===!1&&(Y(n.BLEND),p=!0),O!==lf){if(O!==m||pt!==C){if((E!==rr||v!==rr)&&(n.blendEquation(n.FUNC_ADD),E=rr,v=rr),pt)switch(O){case ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nh:n.blendFunc(n.ONE,n.ONE);break;case ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",O);break}else switch(O){case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ih:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",O);break}y=null,M=null,w=null,b=null,x.set(0,0,0),T=0,m=O,C=pt}return}Te=Te||Me,re=re||te,He=He||Se,(Me!==E||Te!==v)&&(n.blendEquationSeparate(ft[Me],ft[Te]),E=Me,v=Te),(te!==y||Se!==M||re!==w||He!==b)&&(n.blendFuncSeparate(ne[te],ne[Se],ne[re],ne[He]),y=te,M=Se,w=re,b=He),(Oe.equals(x)===!1||xt!==T)&&(n.blendColor(Oe.r,Oe.g,Oe.b,xt),x.copy(Oe),T=xt),m=O,C=!1}function le(O,Me){O.side===ai?ce(n.CULL_FACE):Y(n.CULL_FACE);let te=O.side===dn;Me&&(te=!te),ue(te),O.blending===ns&&O.transparent===!1?ae(li):ae(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let Se=O.stencilWrite;a.setTest(Se),Se&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Pe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(O){P!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),P=O)}function ge(O){O!==sf?(Y(n.CULL_FACE),O!==B&&(O===th?n.cullFace(n.BACK):O===of?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ce(n.CULL_FACE),B=O}function Ze(O){O!==F&&(I&&n.lineWidth(O),F=O)}function Pe(O,Me,te){O?(Y(n.POLYGON_OFFSET_FILL),(L!==Me||k!==te)&&(L=Me,k=te,o.getReversed()&&(Me=-Me),n.polygonOffset(Me,te))):ce(n.POLYGON_OFFSET_FILL)}function Ke(O){O?Y(n.SCISSOR_TEST):ce(n.SCISSOR_TEST)}function We(O){O===void 0&&(O=n.TEXTURE0+H-1),ee!==O&&(n.activeTexture(O),ee=O)}function N(O,Me,te){te===void 0&&(ee===null?te=n.TEXTURE0+H-1:te=ee);let Se=Q[te];Se===void 0&&(Se={type:void 0,texture:void 0},Q[te]=Se),(Se.type!==O||Se.texture!==Me)&&(ee!==te&&(n.activeTexture(te),ee=te),n.bindTexture(O,Me||z[O]),Se.type=O,Se.texture=Me)}function je(){let O=Q[ee];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function rt(){try{n.compressedTexImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function R(){try{n.compressedTexImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function S(){try{n.texSubImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function V(){try{n.texSubImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function G(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function J(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function fe(){try{n.texStorage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function _e(){try{n.texStorage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function j(){try{n.texImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function ie(){try{n.texImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function he(O){return d[O]!==void 0?d[O]:n.getParameter(O)}function be(O,Me){d[O]!==Me&&(n.pixelStorei(O,Me),d[O]=Me)}function me(O){qe.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),qe.copy(O))}function xe(O){Ue.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Ue.copy(O))}function Ve(O,Me){let te=l.get(Me);te===void 0&&(te=new WeakMap,l.set(Me,te));let Se=te.get(O);Se===void 0&&(Se=n.getUniformBlockIndex(Me,O.name),te.set(O,Se))}function Le(O,Me){let Se=l.get(Me).get(O);c.get(Me)!==Se&&(n.uniformBlockBinding(Me,Se,O.__bindingPointIndex),c.set(Me,Se))}function tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},ee=null,Q={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,E=null,y=null,M=null,v=null,w=null,b=null,x=new et(0,0,0),T=0,C=!1,P=null,B=null,F=null,L=null,k=null,qe.set(0,0,n.canvas.width,n.canvas.height),Ue.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Y,disable:ce,bindFramebuffer:$e,drawBuffers:Ee,useProgram:Ye,setBlending:ae,setMaterial:le,setFlipSided:ue,setCullFace:ge,setLineWidth:Ze,setPolygonOffset:Pe,setScissorTest:Ke,activeTexture:We,bindTexture:N,unbindTexture:je,compressedTexImage2D:rt,compressedTexImage3D:R,texImage2D:j,texImage3D:ie,pixelStorei:be,getParameter:he,updateUBOMapping:Ve,uniformBlockBinding:Le,texStorage2D:fe,texStorage3D:_e,texSubImage2D:S,texSubImage3D:V,compressedTexSubImage2D:G,compressedTexSubImage3D:J,scissor:me,viewport:xe,reset:tt}}function US(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,S){return g?new OffscreenCanvas(R,S):Os("canvas")}function p(R,S,V){let G=1,J=rt(R);if((J.width>V||J.height>V)&&(G=V/Math.max(J.width,J.height)),G<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let fe=Math.floor(G*J.width),_e=Math.floor(G*J.height);u===void 0&&(u=_(fe,_e));let j=S?_(fe,_e):u;return j.width=fe,j.height=_e,j.getContext("2d").drawImage(R,0,0,fe,_e),Je("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+fe+"x"+_e+")."),j}else return"data"in R&&Je("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function m(R){return R.generateMipmaps}function E(R){n.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,S,V,G,J,fe=!1){if(R!==null){if(n[R]!==void 0)return n[R];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _e;G&&(_e=e.get("EXT_texture_norm16"),_e||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===n.RED&&(V===n.FLOAT&&(j=n.R32F),V===n.HALF_FLOAT&&(j=n.R16F),V===n.UNSIGNED_BYTE&&(j=n.R8),V===n.UNSIGNED_SHORT&&_e&&(j=_e.R16_EXT),V===n.SHORT&&_e&&(j=_e.R16_SNORM_EXT)),S===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.R8UI),V===n.UNSIGNED_SHORT&&(j=n.R16UI),V===n.UNSIGNED_INT&&(j=n.R32UI),V===n.BYTE&&(j=n.R8I),V===n.SHORT&&(j=n.R16I),V===n.INT&&(j=n.R32I)),S===n.RG&&(V===n.FLOAT&&(j=n.RG32F),V===n.HALF_FLOAT&&(j=n.RG16F),V===n.UNSIGNED_BYTE&&(j=n.RG8),V===n.UNSIGNED_SHORT&&_e&&(j=_e.RG16_EXT),V===n.SHORT&&_e&&(j=_e.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RG8UI),V===n.UNSIGNED_SHORT&&(j=n.RG16UI),V===n.UNSIGNED_INT&&(j=n.RG32UI),V===n.BYTE&&(j=n.RG8I),V===n.SHORT&&(j=n.RG16I),V===n.INT&&(j=n.RG32I)),S===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGB8UI),V===n.UNSIGNED_SHORT&&(j=n.RGB16UI),V===n.UNSIGNED_INT&&(j=n.RGB32UI),V===n.BYTE&&(j=n.RGB8I),V===n.SHORT&&(j=n.RGB16I),V===n.INT&&(j=n.RGB32I)),S===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),V===n.UNSIGNED_INT&&(j=n.RGBA32UI),V===n.BYTE&&(j=n.RGBA8I),V===n.SHORT&&(j=n.RGBA16I),V===n.INT&&(j=n.RGBA32I)),S===n.RGB&&(V===n.UNSIGNED_SHORT&&_e&&(j=_e.RGB16_EXT),V===n.SHORT&&_e&&(j=_e.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),S===n.RGBA){let ie=fe?Us:dt.getTransfer(J);V===n.FLOAT&&(j=n.RGBA32F),V===n.HALF_FLOAT&&(j=n.RGBA16F),V===n.UNSIGNED_BYTE&&(j=ie===vt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&_e&&(j=_e.RGBA16_EXT),V===n.SHORT&&_e&&(j=_e.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(R,S){let V;return R?S===null||S===Xn||S===rs?V=n.DEPTH24_STENCIL8:S===$n?V=n.DEPTH32F_STENCIL8:S===is&&(V=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xn||S===rs?V=n.DEPTH_COMPONENT24:S===$n?V=n.DEPTH_COMPONENT32F:S===is&&(V=n.DEPTH_COMPONENT16),V}function w(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Xt&&R.minFilter!==Kt?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function b(R){let S=R.target;S.removeEventListener("dispose",b),T(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&d.delete(S)}function x(R){let S=R.target;S.removeEventListener("dispose",x),P(S)}function T(R){let S=i.get(R);if(S.__webglInit===void 0)return;let V=R.source,G=f.get(V);if(G){let J=G[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&C(R),Object.keys(G).length===0&&f.delete(V)}i.remove(R)}function C(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let V=R.source,G=f.get(V);delete G[S.__cacheKey],o.memory.textures--}function P(R){let S=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(S.__webglFramebuffer[G]))for(let J=0;J<S.__webglFramebuffer[G].length;J++)n.deleteFramebuffer(S.__webglFramebuffer[G][J]);else n.deleteFramebuffer(S.__webglFramebuffer[G]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[G])}else{if(Array.isArray(S.__webglFramebuffer))for(let G=0;G<S.__webglFramebuffer.length;G++)n.deleteFramebuffer(S.__webglFramebuffer[G]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let G=0;G<S.__webglColorRenderbuffer.length;G++)S.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[G]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let V=R.textures;for(let G=0,J=V.length;G<J;G++){let fe=i.get(V[G]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),o.memory.textures--),i.remove(V[G])}i.remove(R)}let B=0;function F(){B=0}function L(){return B}function k(R){B=R}function H(){let R=B;return R>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,R}function I(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function K(R,S){let V=i.get(R);if(R.isVideoTexture&&N(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let G=R.image;if(G===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(V,R,S);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+S)}function $(R,S){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ce(V,R,S);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+S)}function ee(R,S){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ce(V,R,S);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+S)}function Q(R,S){let V=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&V.__version!==R.version){$e(V,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+S)}let pe={[Br]:n.REPEAT,[ti]:n.CLAMP_TO_EDGE,[ma]:n.MIRRORED_REPEAT},se={[Xt]:n.NEAREST,[Cf]:n.NEAREST_MIPMAP_NEAREST,[ho]:n.NEAREST_MIPMAP_LINEAR,[Kt]:n.LINEAR,[Ya]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},qe={[Lf]:n.NEVER,[Of]:n.ALWAYS,[Nf]:n.LESS,[Pl]:n.LEQUAL,[Df]:n.EQUAL,[Ll]:n.GEQUAL,[Ff]:n.GREATER,[Uf]:n.NOTEQUAL};function Ue(R,S){if(S.type===$n&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Kt||S.magFilter===Ya||S.magFilter===ho||S.magFilter===Wi||S.minFilter===Kt||S.minFilter===Ya||S.minFilter===ho||S.minFilter===Wi)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,pe[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,pe[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,pe[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,se[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,se[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,qe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Xt||S.minFilter!==ho&&S.minFilter!==Wi||S.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Be(R,S){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",b));let G=S.source,J=f.get(G);J===void 0&&(J={},f.set(G,J));let fe=I(S);if(fe!==R.__cacheKey){J[fe]===void 0&&(J[fe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),J[fe].usedTimes++;let _e=J[R.__cacheKey];_e!==void 0&&(J[R.__cacheKey].usedTimes--,_e.usedTimes===0&&C(S)),R.__cacheKey=fe,R.__webglTexture=J[fe].texture}return V}function z(R,S,V){return Math.floor(Math.floor(R/V)/S)}function Y(R,S,V,G){let fe=R.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,V,G,S.data);else{fe.sort((be,me)=>be.start-me.start);let _e=0;for(let be=1;be<fe.length;be++){let me=fe[_e],xe=fe[be],Ve=me.start+me.count,Le=z(xe.start,S.width,4),tt=z(me.start,S.width,4);xe.start<=Ve+1&&Le===tt&&z(xe.start+xe.count-1,S.width,4)===Le?me.count=Math.max(me.count,xe.start+xe.count-me.start):(++_e,fe[_e]=xe)}fe.length=_e+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let be=0,me=fe.length;be<me;be++){let xe=fe[be],Ve=Math.floor(xe.start/4),Le=Math.ceil(xe.count/4),tt=Ve%S.width,O=Math.floor(Ve/S.width),Me=Le,te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),t.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,tt,O,Me,te,V,G,S.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function ce(R,S,V){let G=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(G=n.TEXTURE_3D);let J=Be(R,S),fe=S.source;t.bindTexture(G,R.__webglTexture,n.TEXTURE0+V);let _e=i.get(fe);if(fe.version!==_e.__version||J===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let te=dt.getPrimaries(dt.workingColorSpace),Se=S.colorSpace===qn?null:dt.getPrimaries(S.colorSpace),Te=S.colorSpace===qn||te===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let ie=p(S.image,!1,r.maxTextureSize);ie=je(S,ie);let he=s.convert(S.format,S.colorSpace),be=s.convert(S.type),me=M(S.internalFormat,he,be,S.normalized,S.colorSpace,S.isVideoTexture);Ue(G,S);let xe,Ve=S.mipmaps,Le=S.isVideoTexture!==!0,tt=_e.__version===void 0||J===!0,O=fe.dataReady,Me=w(S,ie);if(S.isDepthTexture)me=v(S.format===Xi,S.type),tt&&(Le?t.texStorage2D(n.TEXTURE_2D,1,me,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,me,ie.width,ie.height,0,he,be,null));else if(S.isDataTexture)if(Ve.length>0){Le&&tt&&t.texStorage2D(n.TEXTURE_2D,Me,me,Ve[0].width,Ve[0].height);for(let te=0,Se=Ve.length;te<Se;te++)xe=Ve[te],Le?O&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,xe.width,xe.height,he,be,xe.data):t.texImage2D(n.TEXTURE_2D,te,me,xe.width,xe.height,0,he,be,xe.data);S.generateMipmaps=!1}else Le?(tt&&t.texStorage2D(n.TEXTURE_2D,Me,me,ie.width,ie.height),O&&Y(S,ie,he,be)):t.texImage2D(n.TEXTURE_2D,0,me,ie.width,ie.height,0,he,be,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Le&&tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,me,Ve[0].width,Ve[0].height,ie.depth);for(let te=0,Se=Ve.length;te<Se;te++)if(xe=Ve[te],S.format!==Dn)if(he!==null)if(Le){if(O)if(S.layerUpdates.size>0){let Te=Rh(xe.width,xe.height,S.format,S.type);for(let re of S.layerUpdates){let He=xe.data.subarray(re*Te/xe.data.BYTES_PER_ELEMENT,(re+1)*Te/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,re,xe.width,xe.height,1,he,He)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,xe.width,xe.height,ie.depth,he,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,me,xe.width,xe.height,ie.depth,0,xe.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,xe.width,xe.height,ie.depth,he,be,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,me,xe.width,xe.height,ie.depth,0,he,be,xe.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Le&&tt&&t.texStorage2D(n.TEXTURE_2D,Me,me,Ve[0].width,Ve[0].height);for(let te=0,Se=Ve.length;te<Se;te++)xe=Ve[te],S.format!==Dn?he!==null?Le?O&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,xe.width,xe.height,he,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,te,me,xe.width,xe.height,0,xe.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?O&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,xe.width,xe.height,he,be,xe.data):t.texImage2D(n.TEXTURE_2D,te,me,xe.width,xe.height,0,he,be,xe.data)}else if(S.isDataArrayTexture)if(Le){if(tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,me,ie.width,ie.height,ie.depth),O)if(S.layerUpdates.size>0){let te=Rh(ie.width,ie.height,S.format,S.type);for(let Se of S.layerUpdates){let Te=ie.data.subarray(Se*te/ie.data.BYTES_PER_ELEMENT,(Se+1)*te/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,ie.width,ie.height,1,he,be,Te)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,he,be,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,me,ie.width,ie.height,ie.depth,0,he,be,ie.data);else if(S.isData3DTexture)Le?(tt&&t.texStorage3D(n.TEXTURE_3D,Me,me,ie.width,ie.height,ie.depth),O&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,he,be,ie.data)):t.texImage3D(n.TEXTURE_3D,0,me,ie.width,ie.height,ie.depth,0,he,be,ie.data);else if(S.isFramebufferTexture){if(tt)if(Le)t.texStorage2D(n.TEXTURE_2D,Me,me,ie.width,ie.height);else{let te=ie.width,Se=ie.height;for(let Te=0;Te<Me;Te++)t.texImage2D(n.TEXTURE_2D,Te,me,te,Se,0,he,be,null),te>>=1,Se>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let te=n.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),ie.parentNode!==te){te.appendChild(ie),d.add(S),te.onpaint=Se=>{let Te=Se.changedElements;for(let re of d)Te.includes(re.image)&&(re.needsUpdate=!0)},te.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{let Te=n.RGBA,re=n.RGBA,He=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Te,re,He,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ve.length>0){if(Le&&tt){let te=rt(Ve[0]);t.texStorage2D(n.TEXTURE_2D,Me,me,te.width,te.height)}for(let te=0,Se=Ve.length;te<Se;te++)xe=Ve[te],Le?O&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,he,be,xe):t.texImage2D(n.TEXTURE_2D,te,me,he,be,xe);S.generateMipmaps=!1}else if(Le){if(tt){let te=rt(ie);t.texStorage2D(n.TEXTURE_2D,Me,me,te.width,te.height)}O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,be,ie)}else t.texImage2D(n.TEXTURE_2D,0,me,he,be,ie);m(S)&&E(G),_e.__version=fe.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function $e(R,S,V){if(S.image.length!==6)return;let G=Be(R,S),J=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let fe=i.get(J);if(J.version!==fe.__version||G===!0){t.activeTexture(n.TEXTURE0+V);let _e=dt.getPrimaries(dt.workingColorSpace),j=S.colorSpace===qn?null:dt.getPrimaries(S.colorSpace),ie=S.colorSpace===qn||_e===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let he=S.isCompressedTexture||S.image[0].isCompressedTexture,be=S.image[0]&&S.image[0].isDataTexture,me=[];for(let re=0;re<6;re++)!he&&!be?me[re]=p(S.image[re],!0,r.maxCubemapSize):me[re]=be?S.image[re].image:S.image[re],me[re]=je(S,me[re]);let xe=me[0],Ve=s.convert(S.format,S.colorSpace),Le=s.convert(S.type),tt=M(S.internalFormat,Ve,Le,S.normalized,S.colorSpace),O=S.isVideoTexture!==!0,Me=fe.__version===void 0||G===!0,te=J.dataReady,Se=w(S,xe);Ue(n.TEXTURE_CUBE_MAP,S);let Te;if(he){O&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,tt,xe.width,xe.height);for(let re=0;re<6;re++){Te=me[re].mipmaps;for(let He=0;He<Te.length;He++){let Oe=Te[He];S.format!==Dn?Ve!==null?O?te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,He,0,0,Oe.width,Oe.height,Ve,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,He,tt,Oe.width,Oe.height,0,Oe.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,He,0,0,Oe.width,Oe.height,Ve,Le,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,He,tt,Oe.width,Oe.height,0,Ve,Le,Oe.data)}}}else{if(Te=S.mipmaps,O&&Me){Te.length>0&&Se++;let re=rt(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,tt,re.width,re.height)}for(let re=0;re<6;re++)if(be){O?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,me[re].width,me[re].height,Ve,Le,me[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,tt,me[re].width,me[re].height,0,Ve,Le,me[re].data);for(let He=0;He<Te.length;He++){let xt=Te[He].image[re].image;O?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,He+1,0,0,xt.width,xt.height,Ve,Le,xt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,He+1,tt,xt.width,xt.height,0,Ve,Le,xt.data)}}else{O?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ve,Le,me[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,tt,Ve,Le,me[re]);for(let He=0;He<Te.length;He++){let Oe=Te[He];O?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,He+1,0,0,Ve,Le,Oe.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,He+1,tt,Ve,Le,Oe.image[re])}}}m(S)&&E(n.TEXTURE_CUBE_MAP),fe.__version=J.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ee(R,S,V,G,J,fe){let _e=s.convert(V.format,V.colorSpace),j=s.convert(V.type),ie=M(V.internalFormat,_e,j,V.normalized,V.colorSpace),he=i.get(S),be=i.get(V);if(be.__renderTarget=S,!he.__hasExternalTextures){let me=Math.max(1,S.width>>fe),xe=Math.max(1,S.height>>fe);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,fe,ie,me,xe,S.depth,0,_e,j,null):t.texImage2D(J,fe,ie,me,xe,0,_e,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),We(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,J,be.__webglTexture,0,Ke(S)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,J,be.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(R,S,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let G=S.depthTexture,J=G&&G.isDepthTexture?G.type:null,fe=v(S.stencilBuffer,J),_e=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;We(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke(S),fe,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke(S),fe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,fe,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,R)}else{let G=S.textures;for(let J=0;J<G.length;J++){let fe=G[J],_e=s.convert(fe.format,fe.colorSpace),j=s.convert(fe.type),ie=M(fe.internalFormat,_e,j,fe.normalized,fe.colorSpace);We(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke(S),ie,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke(S),ie,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ie,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ft(R,S,V){let G=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(S.depthTexture);if(J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G){if(J.__webglInit===void 0&&(J.__webglInit=!0,S.depthTexture.addEventListener("dispose",b)),J.__webglTexture===void 0){J.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,S.depthTexture);let he=s.convert(S.depthTexture.format),be=s.convert(S.depthTexture.type),me;S.depthTexture.format===ni?me=n.DEPTH_COMPONENT24:S.depthTexture.format===Xi&&(me=n.DEPTH24_STENCIL8);for(let xe=0;xe<6;xe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,S.width,S.height,0,he,be,null)}}else K(S.depthTexture,0);let fe=J.__webglTexture,_e=Ke(S),j=G?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ie=S.depthTexture.format===Xi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===ni)We(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,j,fe,0,_e):n.framebufferTexture2D(n.FRAMEBUFFER,ie,j,fe,0);else if(S.depthTexture.format===Xi)We(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,j,fe,0,_e):n.framebufferTexture2D(n.FRAMEBUFFER,ie,j,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(R){let S=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let G=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),G){let J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,G.removeEventListener("dispose",J)};G.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=G}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let G=0;G<6;G++)ft(S.__webglFramebuffer[G],R,G);else{let G=R.texture.mipmaps;G&&G.length>0?ft(S.__webglFramebuffer[0],R,0):ft(S.__webglFramebuffer,R,0)}else if(V){S.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[G]),S.__webglDepthbuffer[G]===void 0)S.__webglDepthbuffer[G]=n.createRenderbuffer(),Ye(S.__webglDepthbuffer[G],R,!1);else{let J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,fe)}}else{let G=R.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ye(S.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,fe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(R,S,V){let G=i.get(R);S!==void 0&&Ee(G.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ne(R)}function le(R){let S=R.texture,V=i.get(R),G=i.get(S);R.addEventListener("dispose",x);let J=R.textures,fe=R.isWebGLCubeRenderTarget===!0,_e=J.length>1;if(_e||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=S.version,o.memory.textures++),fe){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let ie=0;ie<S.mipmaps.length;ie++)V.__webglFramebuffer[j][ie]=n.createFramebuffer()}else V.__webglFramebuffer[j]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)V.__webglFramebuffer[j]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(_e)for(let j=0,ie=J.length;j<ie;j++){let he=i.get(J[j]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&We(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<J.length;j++){let ie=J[j];V.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let he=s.convert(ie.format,ie.colorSpace),be=s.convert(ie.type),me=M(ie.internalFormat,he,be,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),xe=Ke(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,me,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,V.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Ye(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps&&S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)Ee(V.__webglFramebuffer[j][ie],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie);else Ee(V.__webglFramebuffer[j],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);m(S)&&E(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let j=0,ie=J.length;j<ie;j++){let he=J[j],be=i.get(he),me=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,be.__webglTexture),Ue(me,he),Ee(V.__webglFramebuffer,R,he,n.COLOR_ATTACHMENT0+j,me,0),m(he)&&E(me)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,G.__webglTexture),Ue(j,S),S.mipmaps&&S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)Ee(V.__webglFramebuffer[ie],R,S,n.COLOR_ATTACHMENT0,j,ie);else Ee(V.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,j,0);m(S)&&E(j),t.unbindTexture()}R.depthBuffer&&ne(R)}function ue(R){let S=R.textures;for(let V=0,G=S.length;V<G;V++){let J=S[V];if(m(J)){let fe=y(R),_e=i.get(J).__webglTexture;t.bindTexture(fe,_e),E(fe),t.unbindTexture()}}}let ge=[],Ze=[];function Pe(R){if(R.samples>0){if(We(R)===!1){let S=R.textures,V=R.width,G=R.height,J=n.COLOR_BUFFER_BIT,fe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(R),j=S.length>1;if(j)for(let he=0;he<S.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let ie=R.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let he=0;he<S.length;he++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[he]);let be=i.get(S[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,be,0)}n.blitFramebuffer(0,0,V,G,0,0,V,G,J,n.NEAREST),c===!0&&(ge.length=0,Ze.length=0,ge.push(n.COLOR_ATTACHMENT0+he),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(ge.push(fe),Ze.push(fe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ze)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let he=0;he<S.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,_e.__webglColorRenderbuffer[he]);let be=i.get(S[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ke(R){return Math.min(r.maxSamples,R.samples)}function We(R){let S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function N(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function je(R,S){let V=R.colorSpace,G=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Fs&&V!==qn&&(dt.getTransfer(V)===vt?(G!==Dn||J!==yn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",V)),S}function rt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=F,this.getTextureUnits=L,this.setTextureUnits=k,this.setTexture2D=K,this.setTexture2DArray=$,this.setTexture3D=ee,this.setTextureCube=Q,this.rebindTextures=ae,this.setupRenderTarget=le,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=We,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function OS(n,e){function t(i,r=qn){let s,o=dt.getTransfer(r);if(i===yn)return n.UNSIGNED_BYTE;if(i===Za)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ja)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mh)return n.BYTE;if(i===gh)return n.SHORT;if(i===is)return n.UNSIGNED_SHORT;if(i===qa)return n.INT;if(i===Xn)return n.UNSIGNED_INT;if(i===$n)return n.FLOAT;if(i===Yn)return n.HALF_FLOAT;if(i===yh)return n.ALPHA;if(i===vh)return n.RGB;if(i===Dn)return n.RGBA;if(i===ni)return n.DEPTH_COMPONENT;if(i===Xi)return n.DEPTH_STENCIL;if(i===Mh)return n.RED;if(i===Ka)return n.RED_INTEGER;if(i===$i)return n.RG;if(i===ja)return n.RG_INTEGER;if(i===Qa)return n.RGBA_INTEGER;if(i===uo||i===fo||i===po||i===mo)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===uo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===uo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===po)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===tl||i===nl||i===il)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===el)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rl||i===sl||i===ol||i===al||i===ll||i===go||i===cl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===rl||i===sl)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ol)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===al)return s.COMPRESSED_R11_EAC;if(i===ll)return s.COMPRESSED_SIGNED_R11_EAC;if(i===go)return s.COMPRESSED_RG11_EAC;if(i===cl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===_l||i===xl||i===yl||i===vl||i===Ml||i===Sl||i===bl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===hl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ul)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ml)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_l)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ml)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wl||i===El||i===Al)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===wl)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===El)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Al)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tl||i===Cl||i===_o||i===Rl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Tl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Cl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_o)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var BS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kS=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ws(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new En({vertexShader:BS,fragmentShader:kS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends ii{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new Gh,m={},E=t.getContextAttributes(),y=null,M=null,v=[],w=[],b=new ye,x=null,T=null,C=new Jt;C.viewport=new It;let P=new Jt;P.viewport=new It;let B=[C,P],F=new Wa,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Y=v[z];return Y===void 0&&(Y=new Wr,v[z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(z){let Y=v[z];return Y===void 0&&(Y=new Wr,v[z]=Y),Y.getGripSpace()},this.getHand=function(z){let Y=v[z];return Y===void 0&&(Y=new Wr,v[z]=Y),Y.getHandSpace()};function H(z){let Y=w.indexOf(z.inputSource);if(Y===-1)return;let ce=v[Y];ce!==void 0&&(ce.update(z.inputSource,z.frame,l||o),ce.dispatchEvent({type:z.type,data:z.inputSource}))}function I(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",K);for(let z=0;z<v.length;z++){let Y=w[z];Y!==null&&(w[z]=null,v[z].disconnect(Y))}L=null,k=null,p.reset();for(let z in m)delete m[z];if(e.setRenderTarget(y),f=null,u=null,d=null,r=null,M=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(b.width,b.height,!1),T!==null){let z=T.camera;z.fov=T.fov,z.zoom=T.zoom,z.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",I),r.addEventListener("inputsourceschange",K),E.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,$e=null,Ee=null;E.depth&&(Ee=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=E.stencil?Xi:ni,$e=E.stencil?rs:Xn);let Ye={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Ye),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new xn(u.textureWidth,u.textureHeight,{format:Dn,type:yn,depthTexture:new Bi(u.textureWidth,u.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ce={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new xn(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Be.setContext(r),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(z){for(let Y=0;Y<z.removed.length;Y++){let ce=z.removed[Y],$e=w.indexOf(ce);$e>=0&&(w[$e]=null,v[$e].disconnect(ce))}for(let Y=0;Y<z.added.length;Y++){let ce=z.added[Y],$e=w.indexOf(ce);if($e===-1){for(let Ye=0;Ye<v.length;Ye++)if(Ye>=w.length){w.push(ce),$e=Ye;break}else if(w[Ye]===null){w[Ye]=ce,$e=Ye;break}if($e===-1)break}let Ee=v[$e];Ee&&Ee.connect(ce)}}let $=new D,ee=new D;function Q(z,Y,ce){$.setFromMatrixPosition(Y.matrixWorld),ee.setFromMatrixPosition(ce.matrixWorld);let $e=$.distanceTo(ee),Ee=Y.projectionMatrix.elements,Ye=ce.projectionMatrix.elements,ft=Ee[14]/(Ee[10]-1),ne=Ee[14]/(Ee[10]+1),ae=(Ee[9]+1)/Ee[5],le=(Ee[9]-1)/Ee[5],ue=(Ee[8]-1)/Ee[0],ge=(Ye[8]+1)/Ye[0],Ze=ft*ue,Pe=ft*ge,Ke=$e/(-ue+ge),We=Ke*-ue;if(Y.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(We),z.translateZ(Ke),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),Ee[10]===-1)z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let N=ft+Ke,je=ne+Ke,rt=Ze-We,R=Pe+($e-We),S=ae*ne/je*N,V=le*ne/je*N;z.projectionMatrix.makePerspective(rt,R,S,V,N,je),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function pe(z,Y){Y===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Y.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let Y=z.near,ce=z.far;p.texture!==null&&(p.depthNear>0&&(Y=p.depthNear),p.depthFar>0&&(ce=p.depthFar)),F.near=P.near=C.near=Y,F.far=P.far=C.far=ce,(L!==F.near||k!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,k=F.far),F.layers.mask=z.layers.mask|6,C.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let $e=z.parent,Ee=F.cameras;pe(F,$e);for(let Ye=0;Ye<Ee.length;Ye++)pe(Ee[Ye],$e);Ee.length===2?Q(F,C,P):F.projectionMatrix.copy(C.projectionMatrix),T===null&&z.isPerspectiveCamera&&(T={camera:z,fov:z.fov,zoom:z.zoom}),se(z,F,$e)};function se(z,Y,ce){ce===null?z.matrix.copy(Y.matrixWorld):(z.matrix.copy(ce.matrixWorld),z.matrix.invert(),z.matrix.multiply(Y.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Vr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(z){return m[z]};let qe=null;function Ue(z,Y){if(h=Y.getViewerPose(l||o),g=Y,h!==null){let ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let $e=!1;ce.length!==F.cameras.length&&(F.cameras.length=0,$e=!0);for(let ne=0;ne<ce.length;ne++){let ae=ce[ne],le=null;if(f!==null)le=f.getViewport(ae);else{let ge=d.getViewSubImage(u,ae);le=ge.viewport,ne===0&&(e.setRenderTargetTextures(M,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(M))}let ue=B[ne];ue===void 0&&(ue=new Jt,ue.layers.enable(ne),ue.viewport=new It,B[ne]=ue),ue.matrix.fromArray(ae.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(ae.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(le.x,le.y,le.width,le.height),ne===0&&(F.matrix.copy(ue.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),$e===!0&&F.cameras.push(ue)}let Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let ne=d.getDepthInformation(ce[0]);ne&&ne.isValid&&ne.texture&&p.init(ne,r.renderState)}if(Ee&&Ee.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let ne=0;ne<ce.length;ne++){let ae=ce[ne].camera;if(ae){let le=m[ae];le||(le=new Ws,m[ae]=le);let ue=d.getCameraImage(ae);le.sourceTexture=ue}}}}for(let ce=0;ce<v.length;ce++){let $e=w[ce],Ee=v[ce];$e!==null&&Ee!==void 0&&Ee.update($e,Y,l||o)}qe&&qe(z,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}let Be=new xp;Be.setAnimationLoop(Ue),this.setAnimationLoop=function(z){qe=z},this.dispose=function(){}}},zS=new wt,wp=new it;wp.set(-1,0,0,0,1,0,0,0,1);function VS(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Ah(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,E,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,E,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===dn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===dn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let E=e.get(m),y=E.envMap,M=E.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(zS.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(wp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,E,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*E,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,E){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let E=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function HS(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){let w=v.program;i.uniformBlockBinding(M,w)}function l(M,v){let w=r[M.id];w===void 0&&(p(M),w=h(M),r[M.id]=w,M.addEventListener("dispose",E));let b=v.program;i.updateUBOMapping(M,b);let x=e.render.frame;s[M.id]!==x&&(u(M),s[M.id]=x)}function h(M){let v=d();M.__bindingPointIndex=v;let w=n.createBuffer(),b=M.__size,x=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,b,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,w),w}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let v=r[M.id],w=M.uniforms,b=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let x=0,T=w.length;x<T;x++){let C=w[x];if(Array.isArray(C))for(let P=0,B=C.length;P<B;P++)f(C[P],x,P,b);else f(C,x,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,v,w,b){if(_(M,v,w,b)===!0){let x=M.__offset,T=M.value;if(Array.isArray(T)){let C=0;for(let P=0;P<T.length;P++){let B=T[P],F=m(B);g(B,M.__data,C),typeof B!="number"&&typeof B!="boolean"&&!B.isMatrix3&&!ArrayBuffer.isView(B)&&(C+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,M.__data)}}function g(M,v,w){typeof M=="number"||typeof M=="boolean"?v[0]=M:M.isMatrix3?(v[0]=M.elements[0],v[1]=M.elements[1],v[2]=M.elements[2],v[3]=0,v[4]=M.elements[3],v[5]=M.elements[4],v[6]=M.elements[5],v[7]=0,v[8]=M.elements[6],v[9]=M.elements[7],v[10]=M.elements[8],v[11]=0):ArrayBuffer.isView(M)?v.set(new M.constructor(M.buffer,M.byteOffset,v.length)):M.toArray(v,w)}function _(M,v,w,b){let x=M.value,T=v+"_"+w;if(b[T]===void 0)return typeof x=="number"||typeof x=="boolean"?b[T]=x:ArrayBuffer.isView(x)?b[T]=x.slice():b[T]=x.clone(),!0;{let C=b[T];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return b[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function p(M){let v=M.uniforms,w=0,b=16;for(let T=0,C=v.length;T<C;T++){let P=Array.isArray(v[T])?v[T]:[v[T]];for(let B=0,F=P.length;B<F;B++){let L=P[B],k=Array.isArray(L.value)?L.value:[L.value];for(let H=0,I=k.length;H<I;H++){let K=k[H],$=m(K),ee=w%b,Q=ee%$.boundary,pe=ee+Q;w+=Q,pe!==0&&b-pe<$.storage&&(w+=b-pe),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=w,w+=$.storage}}}let x=w%b;return x>0&&(w+=b-x),M.__size=w,M.__cache={},this}function m(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",M),v}function E(M){let v=M.target;v.removeEventListener("dispose",E);let w=o.indexOf(v.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function y(){for(let M in r)n.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:c,update:l,dispose:y}}var GS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function WS(){return ci===null&&(ci=new va(GS,16,16,$i,Yn),ci.name="DFG_LUT",ci.minFilter=Kt,ci.magFilter=Kt,ci.wrapS=ti,ci.wrapT=ti,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var Ol=class{constructor(e={}){let{canvas:t=kf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=yn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=f,p=new Set([Qa,ja,Ka]),m=new Set([yn,Xn,is,rs,Za,Ja]),E=new Uint32Array(4),y=new Int32Array(4),M=new D,v=null,w=null,b=[],x=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,B=null,F=null,L=null,k=null;this._outputColorSpace=Zt;let H=0,I=0,K=null,$=-1,ee=null,Q=new It,pe=new It,se=null,qe=new et(0),Ue=0,Be=t.width,z=t.height,Y=1,ce=null,$e=null,Ee=new It(0,0,Be,z),Ye=new It(0,0,Be,z),ft=!1,ne=new $r,ae=!1,le=!1,ue=new wt,ge=new D,Ze=new It,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function We(){return K===null?Y:1}let N=i;function je(A,U){return t.getContext(A,U)}let rt,R,S,V,G,J,fe,_e,j,ie,he,be,me,xe,Ve,Le,tt,O,Me,te,Se,Te,re;try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",xt,!1),t.addEventListener("webglcontextrestored",pt,!1),t.addEventListener("webglcontextcreationerror",pn,!1),N===null){let U="webgl2";if(N=je(U,A),N===null)throw je(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(A){throw t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",pn,!1),Qe("WebGLRenderer: "+A.message),A}function He(){rt=new Kv(N),rt.init(),Se=new OS(N,rt),R=new Vv(N,rt,e,Se),S=new FS(N,rt),R.reversedDepthBuffer&&u&&S.buffers.depth.setReversed(!0),F=N.createFramebuffer(),L=N.createFramebuffer(),k=N.createFramebuffer(),V=new eM(N),G=new MS,J=new US(N,rt,S,G,R,Se,V),fe=new Jv(C),_e=new nx(N),Te=new kv(N,_e),j=new jv(N,_e,V,Te),ie=new nM(N,j,_e,Te,V),O=new tM(N,R,J),Ve=new Hv(G),he=new vS(C,fe,rt,R,Te,Ve),be=new VS(C,G),me=new bS,xe=new RS(rt),tt=new Bv(C,fe,S,ie,g,c),Le=new DS(C,ie,R),re=new HS(N,V,R,S),Me=new zv(N,rt,V),te=new Qv(N,rt,V),V.programs=he.programs,C.capabilities=R,C.extensions=rt,C.properties=G,C.renderLists=me,C.shadowMap=Le,C.state=S,C.info=V}_!==yn&&(T=new rM(_,t.width,t.height,a,r,s));let Oe=new Wh(C,N);this.xr=Oe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(A){A!==void 0&&(Y=A,this.setSize(Be,z,!1))},this.getSize=function(A){return A.set(Be,z)},this.setSize=function(A,U,Z=!0){if(Oe.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=A,z=U,t.width=Math.floor(A*Y),t.height=Math.floor(U*Y),Z===!0&&(t.style.width=A+"px",t.style.height=U+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(Be*Y,z*Y).floor()},this.setDrawingBufferSize=function(A,U,Z){Be=A,z=U,Y=Z,t.width=Math.floor(A*Z),t.height=Math.floor(U*Z),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(_===yn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(Ee)},this.setViewport=function(A,U,Z,W){A.isVector4?Ee.set(A.x,A.y,A.z,A.w):Ee.set(A,U,Z,W),S.viewport(Q.copy(Ee).multiplyScalar(Y).round())},this.getScissor=function(A){return A.copy(Ye)},this.setScissor=function(A,U,Z,W){A.isVector4?Ye.set(A.x,A.y,A.z,A.w):Ye.set(A,U,Z,W),S.scissor(pe.copy(Ye).multiplyScalar(Y).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(A){S.setScissorTest(ft=A)},this.setOpaqueSort=function(A){ce=A},this.setTransparentSort=function(A){$e=A},this.getClearColor=function(A){return A.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,Z=!0){let W=0;if(A){let X=!1;if(K!==null){let Ie=K.texture.format;X=p.has(Ie)}if(X){let Ie=K.texture.type,Fe=m.has(Ie),Ce=tt.getClearColor(),ke=tt.getClearAlpha(),Ge=Ce.r,ot=Ce.g,ut=Ce.b;Fe?(E[0]=Ge,E[1]=ot,E[2]=ut,E[3]=ke,N.clearBufferuiv(N.COLOR,0,E)):(y[0]=Ge,y[1]=ot,y[2]=ut,y[3]=ke,N.clearBufferiv(N.COLOR,0,y))}else W|=N.COLOR_BUFFER_BIT}U&&(W|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",pn,!1),tt.dispose(),me.dispose(),xe.dispose(),G.dispose(),fe.dispose(),ie.dispose(),Te.dispose(),re.dispose(),he.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",De),Oe.removeEventListener("sessionend",nt),ht.stop()};function xt(A){A.preventDefault(),bh("WebGLRenderer: Context Lost."),P=!0}function pt(){bh("WebGLRenderer: Context Restored."),P=!1;let A=V.autoReset,U=Le.enabled,Z=Le.autoUpdate,W=Le.needsUpdate,X=Le.type;He(),V.autoReset=A,Le.enabled=U,Le.autoUpdate=Z,Le.needsUpdate=W,Le.type=X}function pn(A){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function mn(A){let U=A.target;U.removeEventListener("dispose",mn),ms(U)}function ms(A){So(A),G.remove(A)}function So(A){let U=G.get(A).programs;U!==void 0&&(U.forEach(function(Z){he.releaseProgram(Z)}),A.isShaderMaterial&&he.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,Z,W,X,Ie){U===null&&(U=Pe);let Fe=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ce=Xp(A,U,Z,W,X);S.setMaterial(W,Fe);let ke=Z.index,Ge=1;if(W.wireframe===!0){if(ke=j.getWireframeAttribute(Z),ke===void 0)return;Ge=2}let ot=Z.drawRange,ut=Z.attributes.position,ze=ot.start*Ge,yt=(ot.start+ot.count)*Ge;Ie!==null&&(ze=Math.max(ze,Ie.start*Ge),yt=Math.min(yt,(Ie.start+Ie.count)*Ge)),ke!==null?(ze=Math.max(ze,0),yt=Math.min(yt,ke.count)):ut!=null&&(ze=Math.max(ze,0),yt=Math.min(yt,ut.count));let Dt=yt-ze;if(Dt<0||Dt===1/0)return;Te.setup(X,W,Ce,Z,ke);let At,St=Me;if(ke!==null&&(At=_e.get(ke),St=te,St.setIndex(At)),X.isMesh)W.wireframe===!0?(S.setLineWidth(W.wireframeLinewidth*We()),St.setMode(N.LINES)):St.setMode(N.TRIANGLES);else if(X.isLine){let en=W.linewidth;en===void 0&&(en=1),S.setLineWidth(en*We()),X.isLineSegments?St.setMode(N.LINES):X.isLineLoop?St.setMode(N.LINE_LOOP):St.setMode(N.LINE_STRIP)}else X.isPoints?St.setMode(N.POINTS):X.isSprite&&St.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))St.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let en=X._multiDrawStarts,Ne=X._multiDrawCounts,on=X._multiDrawCount,mt=ke?_e.get(ke).bytesPerElement:1,Cn=G.get(W).currentProgram.getUniforms();for(let Zn=0;Zn<on;Zn++)Cn.setValue(N,"_gl_DrawID",Zn),St.render(en[Zn]/mt,Ne[Zn])}else if(X.isInstancedMesh)St.renderInstances(ze,Dt,X.count);else if(Z.isInstancedBufferGeometry){let en=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ne=Math.min(Z.instanceCount,en);St.renderInstances(ze,Dt,Ne)}else St.render(ze,Dt)};function q(A,U,Z,W){B!==null&&A.isNodeMaterial&&B.setObject(W,A),ae===!0&&Ve.setState(A,Z,!1),A.transparent===!0&&A.side===ai&&A.forceSinglePass===!1?(A.side=dn,A.needsUpdate=!0,Tn(A,U,W),A.side=oi,A.needsUpdate=!0,Tn(A,U,W),A.side=ai):Tn(A,U,W)}this.compile=function(A,U,Z=null){Z===null&&(Z=A),B!==null&&B.renderStart(A,U,Z),w=xe.get(Z),w.init(U),x.push(w),Z.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),A!==Z&&A.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),le=this.localClippingEnabled,ae=Ve.init(this.clippingPlanes,le),ae===!0&&Ve.setGlobalState(this.clippingPlanes,U),B!==null&&Le.render(w.state.shadowsArray,Z,U);let W=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ie=X.material;if(Ie)if(Array.isArray(Ie))for(let Fe=0;Fe<Ie.length;Fe++){let Ce=Ie[Fe];q(Ce,Z,U,X),W.add(Ce)}else q(Ie,Z,U,X),W.add(Ie)}),w=x.pop(),B!==null&&B.renderEnd(),W},this.compileAsync=function(A,U,Z=null){let W=this.compile(A,U,Z);return new Promise(X=>{function Ie(){if(W.forEach(function(Fe){let ke=G.get(Fe).currentProgram;(ke===void 0||ke.isReady())&&W.delete(Fe)}),W.size===0){X(A);return}setTimeout(Ie,10)}rt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let we=null;function Re(A){we&&we(A)}function De(){ht.stop()}function nt(){ht.start()}let ht=new xp;ht.setAnimationLoop(Re),typeof self<"u"&&ht.setContext(self),this.setAnimationLoop=function(A){we=A,Oe.setAnimationLoop(A),A===null?ht.stop():ht.start()},Oe.addEventListener("sessionstart",De),Oe.addEventListener("sessionend",nt),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;B!==null&&B.renderStart(A,U);let Z=Oe.enabled===!0&&Oe.isPresenting===!0,W=T!==null&&(K===null||Z)&&T.begin(C,K);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(U),U=Oe.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,U,K),w=xe.get(A,x.length),w.init(U),w.state.textureUnits=J.getTextureUnits(),x.push(w),ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ne.setFromProjectionMatrix(ue,Vn,U.reversedDepth),le=this.localClippingEnabled,ae=Ve.init(this.clippingPlanes,le),v=me.get(A,b.length),v.init(),b.push(v),Oe.enabled===!0&&Oe.isPresenting===!0){let Fe=C.xr.getDepthSensingMesh();Fe!==null&&Vt(Fe,U,-1/0,C.sortObjects)}Vt(A,U,0,C.sortObjects),v.finish(),B!==null&&B.updateLights(w.state.lightsArray),C.sortObjects===!0&&v.sort(ce,$e),Ke=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,Ke&&tt.addToRenderList(v,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ae===!0&&Ve.beginShadows();let X=w.state.shadowsArray;if(Le.render(X,A,U),ae===!0&&Ve.endShadows(),(W&&T.hasRenderPass())===!1){let Fe=v.opaque,Ce=v.transmissive;if(w.setupLights(),U.isArrayCamera){let ke=U.cameras;if(Ce.length>0)for(let Ge=0,ot=ke.length;Ge<ot;Ge++){let ut=ke[Ge];Un(Fe,Ce,A,ut)}Ke&&tt.render(A);for(let Ge=0,ot=ke.length;Ge<ot;Ge++){let ut=ke[Ge];Yt(v,A,ut,ut.viewport)}}else Ce.length>0&&Un(Fe,Ce,A,U),Ke&&tt.render(A),Yt(v,A,U)}K!==null&&I===0&&(J.updateMultisampleRenderTarget(K),J.updateRenderTargetMipmap(K)),W&&T.end(C),A.isScene===!0&&A.onAfterRender(C,A,U),Te.resetDefaultState(),$=-1,ee=null,x.pop(),x.length>0?(w=x[x.length-1],J.setTextureUnits(w.state.textureUnits),ae===!0&&Ve.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,b.pop(),b.length>0?v=b[b.length-1]:v=null,B!==null&&B.renderEnd()};function Vt(A,U,Z,W){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLightProbeGrid)w.pushLightProbeGrid(A);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(ne)){W&&Ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ue);let Fe=ie.update(A),Ce=A.material;Ce.visible&&v.push(A,Fe,Ce,Z,Ze.z,null,U)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(ne))){let Fe=ie.update(A),Ce=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ze.copy(A.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ze.copy(Fe.boundingSphere.center)),Ze.applyMatrix4(A.matrixWorld).applyMatrix4(ue)),Array.isArray(Ce)){let ke=Fe.groups;for(let Ge=0,ot=ke.length;Ge<ot;Ge++){let ut=ke[Ge],ze=Ce[ut.materialIndex];ze&&ze.visible&&v.push(A,Fe,ze,Z,Ze.z,ut,U)}}else Ce.visible&&v.push(A,Fe,Ce,Z,Ze.z,null,U)}}let Ie=A.children;for(let Fe=0,Ce=Ie.length;Fe<Ce;Fe++)Vt(Ie[Fe],U,Z,W)}function Yt(A,U,Z,W){let{opaque:X,transmissive:Ie,transparent:Fe}=A;w.setupLightsView(Z),ae===!0&&Ve.setGlobalState(C.clippingPlanes,Z),W&&S.viewport(Q.copy(W)),X.length>0&&Qt(X,U,Z),Ie.length>0&&Qt(Ie,U,Z),Fe.length>0&&Qt(Fe,U,Z),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Un(A,U,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let ze=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new xn(1,1,{generateMipmaps:!0,type:ze?Yn:yn,minFilter:Wi,samples:Math.max(4,R.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Ie=w.state.transmissionRenderTarget[W.id],Fe=W.viewport||Q;Ie.setSize(Fe.z*C.transmissionResolutionScale,Fe.w*C.transmissionResolutionScale);let Ce=C.getRenderTarget(),ke=C.getActiveCubeFace(),Ge=C.getActiveMipmapLevel();C.setRenderTarget(Ie),C.getClearColor(qe),Ue=C.getClearAlpha(),Ue<1&&C.setClearColor(16777215,.5),C.clear(),Ke&&tt.render(Z);let ot=C.toneMapping;C.toneMapping=Wn;let ut=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),ae===!0&&Ve.setGlobalState(C.clippingPlanes,W),Qt(A,Z,W),J.updateMultisampleRenderTarget(Ie),J.updateRenderTargetMipmap(Ie),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let yt=0,Dt=U.length;yt<Dt;yt++){let At=U[yt],{object:St,geometry:en,material:Ne,group:on}=At;if(Ne.side===ai&&St.layers.test(W.layers)){let mt=Ne.side;Ne.side=dn,Ne.needsUpdate=!0,Ht(St,Z,W,en,Ne,on),Ne.side=mt,Ne.needsUpdate=!0,ze=!0}}ze===!0&&(J.updateMultisampleRenderTarget(Ie),J.updateRenderTargetMipmap(Ie))}C.setRenderTarget(Ce,ke,Ge),C.setClearColor(qe,Ue),ut!==void 0&&(W.viewport=ut),C.toneMapping=ot}function Qt(A,U,Z){let W=U.isScene===!0?U.overrideMaterial:null;for(let X=0,Ie=A.length;X<Ie;X++){let Fe=A[X],{object:Ce,geometry:ke,group:Ge}=Fe,ot=Fe.material;ot.allowOverride===!0&&W!==null&&(ot=W),Ce.layers.test(Z.layers)&&Ht(Ce,U,Z,ke,ot,Ge)}}function Ht(A,U,Z,W,X,Ie){B!==null&&X.isNodeMaterial&&B.setObject(A,X),A.onBeforeRender(C,U,Z,W,X,Ie),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(C,U,Z,W,A,Ie),X.transparent===!0&&X.side===ai&&X.forceSinglePass===!1?(X.side=dn,X.needsUpdate=!0,C.renderBufferDirect(Z,U,W,X,A,Ie),X.side=oi,X.needsUpdate=!0,C.renderBufferDirect(Z,U,W,X,A,Ie),X.side=ai):C.renderBufferDirect(Z,U,W,X,A,Ie),A.onAfterRender(C,U,Z,W,X,Ie)}function Tn(A,U,Z){U.isScene!==!0&&(U=Pe);let W=G.get(A),X=w.state.lights,Ie=w.state.shadowsArray,Fe=X.state.version,Ce=he.getParameters(A,X.state,Ie,U,Z,w.state.lightProbeGridArray),ke=he.getProgramCacheKey(Ce),Ge=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=fe.get(A.envMap||W.environment,ot),W.envMapRotation=W.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",mn),Ge=new Map,W.programs=Ge);let ut=Ge.get(ke);if(ut!==void 0){if(W.currentProgram===ut&&W.lightsStateVersion===Fe)return Qh(A,Ce),ut}else Ce.uniforms=he.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,Z,Ce),A.onBeforeCompile(Ce,C),ut=he.acquireProgram(Ce,ke),Ge.set(ke,ut),W.uniforms=Ce.uniforms;let ze=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=Ve.uniform),Qh(A,Ce),W.needsLights=Yp(A),W.lightsStateVersion=Fe,W.needsLights&&(ze.ambientLightColor.value=X.state.ambient,ze.lightProbe.value=X.state.probe,ze.sunLights.value=X.state.sun,ze.sunLightShadows.value=X.state.sunShadow,ze.directionalLights.value=X.state.directional,ze.directionalLightShadows.value=X.state.directionalShadow,ze.spotLights.value=X.state.spot,ze.spotLightShadows.value=X.state.spotShadow,ze.rectAreaLights.value=X.state.rectArea,ze.ltc_1.value=X.state.rectAreaLTC1,ze.ltc_2.value=X.state.rectAreaLTC2,ze.pointLights.value=X.state.point,ze.pointLightShadows.value=X.state.pointShadow,ze.hemisphereLights.value=X.state.hemi,ze.sunShadowMatrix.value=X.state.sunShadowMatrix,ze.sunShadowCascade.value=X.state.sunShadowCascade,ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ze.spotLightMatrix.value=X.state.spotLightMatrix,ze.spotLightMap.value=X.state.spotLightMap,ze.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=w.state.lightProbeGridArray.length>0,W.currentProgram=ut,W.uniformsList=null,ut}function bo(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=as.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Qh(A,U){let Z=G.get(A);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function Wp(A,U){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;M.setFromMatrixPosition(U.matrixWorld);for(let Z=0,W=A.length;Z<W;Z++){let X=A[Z];if(X.texture!==null&&X.boundingBox.containsPoint(M))return X}return null}function Xp(A,U,Z,W,X){U.isScene!==!0&&(U=Pe),J.resetTextureUnits();let Ie=U.fog,Fe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,Ce=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:dt.workingColorSpace,ke=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ge=fe.get(W.envMap||Fe,ke),ot=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ut=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ze=!!Z.morphAttributes.position,yt=!!Z.morphAttributes.normal,Dt=!!Z.morphAttributes.color,At=Wn;W.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(At=C.toneMapping);let St=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,en=St!==void 0?St.length:0,Ne=G.get(W),on=w.state.lights;if(ae===!0&&(le===!0||A!==ee)){let bt=A===ee&&W.id===$;Ve.setState(W,A,bt)}let mt=!1;W.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==on.state.version||Ne.outputColorSpace!==Ce||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==Ge||W.fog===!0&&Ne.fog!==Ie||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Ve.numPlanes||Ne.numIntersection!==Ve.numIntersection)||Ne.vertexAlphas!==ot||Ne.vertexTangents!==ut||Ne.morphTargets!==ze||Ne.morphNormals!==yt||Ne.morphColors!==Dt||Ne.toneMapping!==At||Ne.morphTargetsCount!==en||!!Ne.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(mt=!0):(mt=!0,Ne.__version=W.version);let Cn=Ne.currentProgram;mt===!0&&(Cn=Tn(W,U,X),B&&W.isNodeMaterial&&B.onUpdateProgram(W,Cn,Ne));let Zn=!1,Ai=!1,fr=!1,Mt=Cn.getUniforms(),Nt=Ne.uniforms;if(S.useProgram(Cn.program)&&(Zn=!0,Ai=!0,fr=!0),W.id!==$&&($=W.id,Ai=!0),Ne.needsLights){let bt=Wp(w.state.lightProbeGridArray,X);Ne.lightProbeGrid!==bt&&(Ne.lightProbeGrid=bt,Ai=!0)}if(Zn||ee!==A){S.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Mt.setValue(N,"projectionMatrix",A.projectionMatrix),Mt.setValue(N,"viewMatrix",A.matrixWorldInverse);let Ci=Mt.map.cameraPosition;Ci!==void 0&&Ci.setValue(N,ge.setFromMatrixPosition(A.matrixWorld)),R.logarithmicDepthBuffer&&Mt.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Mt.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),ee!==A&&(ee=A,Ai=!0,fr=!0)}if(Ne.needsLights&&(on.state.sunShadowMap.length>0&&Mt.setValue(N,"sunShadowMap",on.state.sunShadowMap,J),on.state.directionalShadowMap.length>0&&Mt.setValue(N,"directionalShadowMap",on.state.directionalShadowMap,J),on.state.spotShadowMap.length>0&&Mt.setValue(N,"spotShadowMap",on.state.spotShadowMap,J),on.state.pointShadowMap.length>0&&Mt.setValue(N,"pointShadowMap",on.state.pointShadowMap,J)),X.isSkinnedMesh){Mt.setOptional(N,X,"bindMatrix"),Mt.setOptional(N,X,"bindMatrixInverse");let bt=X.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),Mt.setValue(N,"boneTexture",bt.boneTexture,J))}X.isBatchedMesh&&(Mt.setOptional(N,X,"batchingTexture"),Mt.setValue(N,"batchingTexture",X._matricesTexture,J),Mt.setOptional(N,X,"batchingIdTexture"),Mt.setValue(N,"batchingIdTexture",X._indirectTexture,J),Mt.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&Mt.setValue(N,"batchingColorTexture",X._colorsTexture,J));let Ti=Z.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&O.update(X,Z,Cn),(Ai||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,Mt.setValue(N,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(Nt.envMapIntensity.value=U.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=WS()),Ai){if(Mt.setValue(N,"toneMappingExposure",C.toneMappingExposure),Ne.needsLights&&$p(Nt,fr),Ie&&W.fog===!0&&be.refreshFogUniforms(Nt,Ie),be.refreshMaterialUniforms(Nt,W,Y,z,w.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.lightProbeGrid){let bt=Ne.lightProbeGrid;Nt.probesSH.value=bt.texture,Nt.probesMin.value.copy(bt.boundingBox.min),Nt.probesMax.value.copy(bt.boundingBox.max),Nt.probesResolution.value.copy(bt.resolution)}as.upload(N,bo(Ne),Nt,J)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(as.upload(N,bo(Ne),Nt,J),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Mt.setValue(N,"center",X.center),Mt.setValue(N,"modelViewMatrix",X.modelViewMatrix),Mt.setValue(N,"normalMatrix",X.normalMatrix),Mt.setValue(N,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let bt=W.uniformsGroups;for(let Ci=0,pr=bt.length;Ci<pr;Ci++){let tu=bt[Ci];re.update(tu,Cn),re.bind(tu,Cn)}}return Cn}function $p(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function Yp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(A,U,Z){let W=G.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),G.get(A.texture).__webglTexture=U,G.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let Z=G.get(A);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,Z=0){K=A,H=U,I=Z;let W=null,X=!1,Ie=!1;if(A){let Ce=G.get(A);if(Ce.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(N.FRAMEBUFFER,Ce.__webglFramebuffer),Q.copy(A.viewport),pe.copy(A.scissor),se=A.scissorTest,S.viewport(Q),S.scissor(pe),S.setScissorTest(se),$=-1;return}else if(Ce.__webglFramebuffer===void 0)J.setupRenderTarget(A);else if(Ce.__hasExternalTextures)J.rebindTextures(A,G.get(A.texture).__webglTexture,G.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ot=A.depthTexture;if(Ce.__boundDepthTexture!==ot){if(ot!==null&&G.has(ot)&&(A.width!==ot.image.width||A.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(A)}}let ke=A.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ie=!0);let Ge=G.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[U])?W=Ge[U][Z]:W=Ge[U],X=!0):A.samples>0&&J.useMultisampledRTT(A)===!1?W=G.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?W=Ge[Z]:W=Ge,Q.copy(A.viewport),pe.copy(A.scissor),se=A.scissorTest}else Q.copy(Ee).multiplyScalar(Y).floor(),pe.copy(Ye).multiplyScalar(Y).floor(),se=ft;if(Z!==0&&(W=F),S.bindFramebuffer(N.FRAMEBUFFER,W)&&S.drawBuffers(A,W),S.viewport(Q),S.scissor(pe),S.setScissorTest(se),X){let Ce=G.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ce.__webglTexture,Z)}else if(Ie){let Ce=U;for(let ke=0;ke<A.textures.length;ke++){let Ge=G.get(A.textures[ke]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ke,Ge.__webglTexture,Z,Ce)}}else if(A!==null&&Z!==0){let Ce=G.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ce.__webglTexture,Z)}$=-1};function eu(A){let U=G.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=R.textureFormatReadable(A.format),U.__typeReadable=R.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,Z,W,X,Ie,Fe,Ce=0){if(!(A&&A.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=G.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(ke=ke[Fe]),ke){S.bindFramebuffer(N.FRAMEBUFFER,ke);try{let Ge=A.textures[Ce],ot=Ge.format,ut=Ge.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ce);let ze=eu(Ge);if(ze.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-W&&Z>=0&&Z<=A.height-X&&N.readPixels(U,Z,W,X,Se.convert(ot),Se.convert(ut),Ie)}finally{let Ge=K!==null?G.get(K).__webglFramebuffer:null;S.bindFramebuffer(N.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,U,Z,W,X,Ie,Fe,Ce=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=G.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(ke=ke[Fe]),ke)if(U>=0&&U<=A.width-W&&Z>=0&&Z<=A.height-X){S.bindFramebuffer(N.FRAMEBUFFER,ke);let Ge=A.textures[Ce],ot=Ge.format,ut=Ge.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ce);let ze=eu(Ge);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,yt),N.bufferData(N.PIXEL_PACK_BUFFER,Ie.byteLength,N.STREAM_READ),N.readPixels(U,Z,W,X,Se.convert(ot),Se.convert(ut),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Dt=K!==null?G.get(K).__webglFramebuffer:null;S.bindFramebuffer(N.FRAMEBUFFER,Dt);let At=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Vf(N,At,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,yt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ie),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(yt),N.deleteSync(At),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,Z=0){let W=Math.pow(2,-Z),X=Math.floor(A.image.width*W),Ie=Math.floor(A.image.height*W),Fe=U!==null?U.x:0,Ce=U!==null?U.y:0;J.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,Fe,Ce,X,Ie),S.unbindTexture()},this.copyTextureToTexture=function(A,U,Z=null,W=null,X=0,Ie=0){let Fe,Ce,ke,Ge,ot,ut,ze,yt,Dt,At=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(Z!==null)Fe=Z.max.x-Z.min.x,Ce=Z.max.y-Z.min.y,ke=Z.isBox3?Z.max.z-Z.min.z:1,Ge=Z.min.x,ot=Z.min.y,ut=Z.isBox3?Z.min.z:0;else{let Nt=Math.pow(2,-X);Fe=Math.floor(At.width*Nt),Ce=Math.floor(At.height*Nt),A.isDataArrayTexture?ke=At.depth:A.isData3DTexture?ke=Math.floor(At.depth*Nt):ke=1,Ge=0,ot=0,ut=0}W!==null?(ze=W.x,yt=W.y,Dt=W.z):(ze=0,yt=0,Dt=0);let St=Se.convert(U.format),en=Se.convert(U.type),Ne;U.isData3DTexture?(J.setTexture3D(U,0),Ne=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(J.setTexture2DArray(U,0),Ne=N.TEXTURE_2D_ARRAY):(J.setTexture2D(U,0),Ne=N.TEXTURE_2D),S.activeTexture(N.TEXTURE0),S.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),S.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),S.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let on=S.getParameter(N.UNPACK_ROW_LENGTH),mt=S.getParameter(N.UNPACK_IMAGE_HEIGHT),Cn=S.getParameter(N.UNPACK_SKIP_PIXELS),Zn=S.getParameter(N.UNPACK_SKIP_ROWS),Ai=S.getParameter(N.UNPACK_SKIP_IMAGES);S.pixelStorei(N.UNPACK_ROW_LENGTH,At.width),S.pixelStorei(N.UNPACK_IMAGE_HEIGHT,At.height),S.pixelStorei(N.UNPACK_SKIP_PIXELS,Ge),S.pixelStorei(N.UNPACK_SKIP_ROWS,ot),S.pixelStorei(N.UNPACK_SKIP_IMAGES,ut);let fr=A.isDataArrayTexture||A.isData3DTexture,Mt=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let Nt=G.get(A),Ti=G.get(U),bt=G.get(Nt.__renderTarget),Ci=G.get(Ti.__renderTarget);S.bindFramebuffer(N.READ_FRAMEBUFFER,bt.__webglFramebuffer),S.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ci.__webglFramebuffer);for(let pr=0;pr<ke;pr++)fr&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,G.get(A).__webglTexture,X,ut+pr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,G.get(U).__webglTexture,Ie,Dt+pr)),N.blitFramebuffer(Ge,ot,Fe,Ce,ze,yt,Fe,Ce,N.DEPTH_BUFFER_BIT,N.NEAREST);S.bindFramebuffer(N.READ_FRAMEBUFFER,null),S.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||G.has(A)){let Nt=G.get(A),Ti=G.get(U);S.bindFramebuffer(N.READ_FRAMEBUFFER,L),S.bindFramebuffer(N.DRAW_FRAMEBUFFER,k);for(let bt=0;bt<ke;bt++)fr?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Nt.__webglTexture,X,ut+bt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Nt.__webglTexture,X),Mt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ti.__webglTexture,Ie,Dt+bt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ti.__webglTexture,Ie),X!==0?N.blitFramebuffer(Ge,ot,Fe,Ce,ze,yt,Fe,Ce,N.COLOR_BUFFER_BIT,N.NEAREST):Mt?N.copyTexSubImage3D(Ne,Ie,ze,yt,Dt+bt,Ge,ot,Fe,Ce):N.copyTexSubImage2D(Ne,Ie,ze,yt,Ge,ot,Fe,Ce);S.bindFramebuffer(N.READ_FRAMEBUFFER,null),S.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Mt?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Ne,Ie,ze,yt,Dt,Fe,Ce,ke,St,en,At.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Ne,Ie,ze,yt,Dt,Fe,Ce,ke,St,At.data):N.texSubImage3D(Ne,Ie,ze,yt,Dt,Fe,Ce,ke,St,en,At):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ie,ze,yt,Fe,Ce,St,en,At.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ie,ze,yt,At.width,At.height,St,At.data):N.texSubImage2D(N.TEXTURE_2D,Ie,ze,yt,Fe,Ce,St,en,At);S.pixelStorei(N.UNPACK_ROW_LENGTH,on),S.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mt),S.pixelStorei(N.UNPACK_SKIP_PIXELS,Cn),S.pixelStorei(N.UNPACK_SKIP_ROWS,Zn),S.pixelStorei(N.UNPACK_SKIP_IMAGES,Ai),Ie===0&&U.generateMipmaps&&N.generateMipmap(Ne),S.unbindTexture()},this.initRenderTarget=function(A){G.get(A).__webglFramebuffer===void 0&&J.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?J.setTextureCube(A,0):A.isData3DTexture?J.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?J.setTexture2DArray(A,0):J.setTexture2D(A,0),S.unbindTexture()},this.resetState=function(){H=0,I=0,K=null,S.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var ui={natural:{id:"natural",name:"Natural",zh:"\u81EA\u7136\u539F\u6728",background:"#f3f1ed",cardBackground:"#ece7df",plinthColor:"#c9c0b4",slabColor:"#d7cfc4",wallColor:"#f3eee6",wallCapColor:"#ded7cc",frameColor:"#5c554c",glassColor:"#cde0df",glassOpacity:.34,glassEmissive:"#e6f0ef",glassEmissiveIntensity:.18,doorLeafColor:"#e9e1d4",railingColor:"#6f6960",selectionColor:"#c58b52",skyColor:"#fffbf4",groundColor:"#d8c5b0",skyIntensity:1.32,keyColor:"#fff6e8",keyIntensity:1.15,fillColor:"#dfe9f5",fillIntensity:.32,exposure:1.13,bloomStrength:.08,monochromeFurniture:!1},architectural:{id:"architectural",name:"Architectural",zh:"\u7EAF\u767D\u5EFA\u7B51\u6A21\u578B",background:"#e9e8e5",cardBackground:"#e9e8e5",plinthColor:"#d6d4cf",slabColor:"#dfddd8",wallColor:"#f7f6f3",wallCapColor:"#d9d7d1",frameColor:"#9c9a94",glassColor:"#dce3e6",glassOpacity:.28,glassEmissive:"#eef2f4",glassEmissiveIntensity:.12,doorLeafColor:"#f0eee9",railingColor:"#a6a49e",selectionColor:"#4f6d8a",skyColor:"#ffffff",groundColor:"#dcdad5",skyIntensity:1.12,keyColor:"#fffdf9",keyIntensity:1.12,fillColor:"#e6ecf2",fillIntensity:.35,exposure:1,bloomStrength:.04,monochromeFurniture:!0},night:{id:"night",name:"Night",zh:"\u7B80\u7EA6\u591C\u95F4",background:"#191a1e",cardBackground:"#191a1e",plinthColor:"#2e2b29",slabColor:"#262830",wallColor:"#ded8ce",wallCapColor:"#56524d",frameColor:"#3a3d46",glassColor:"#9ec4d0",glassOpacity:.42,glassEmissive:"#6e8ea4",glassEmissiveIntensity:.38,doorLeafColor:"#cfc6b8",railingColor:"#5b5e66",selectionColor:"#e8b778",skyColor:"#cad9f5",groundColor:"#3d332c",skyIntensity:.65,keyColor:"#dbe6ff",keyIntensity:.92,fillColor:"#8ea4c9",fillIntensity:.2,exposure:1.04,bloomStrength:.18,monochromeFurniture:!1}};function $h(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Xh(n,e){let t=new et(n),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+e))),`#${t.getHexString()}`}function zl(n,e){if(typeof document>"u")return null;let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)return null;e(i,n);let r=new Oi(t);return r.wrapS=r.wrapT=Br,r.colorSpace=Zt,r.anisotropy=4,r}function XS(n){return zl(512,(e,t)=>{let i=$h(n.charCodeAt(1)*131+n.charCodeAt(3)*17),r=14,s=t/r;e.fillStyle=n,e.fillRect(0,0,t,t);for(let o=0;o<r;o++){let a=-i()*t*.45;for(;a<t;){let c=t*(.34+i()*.38);e.fillStyle=Xh(n,(i()-.5)*.06),e.fillRect(a,o*s,c,s),e.fillStyle="rgba(70,52,36,0.14)",e.fillRect(a,o*s,1.2,s),e.strokeStyle="rgba(80,60,40,0.04)";for(let l=0;l<17;l++){let h=o*s+i()*s;e.beginPath(),e.moveTo(a,h),e.bezierCurveTo(a+c*.3,h-i()*4,a+c*.7,h+i()*4,a+c,h),e.stroke()}a+=c}e.fillStyle="rgba(70,52,36,0.16)",e.fillRect(0,o*s,t,1.2)}})}function $S(n,e=4){return zl(512,(t,i)=>{let r=$h(n.charCodeAt(2)*97+e*31),s=Xh(n,-.09),o=i/e;t.fillStyle=s,t.fillRect(0,0,i,i);for(let a=0;a<e;a++)for(let c=0;c<e;c++){t.fillStyle=Xh(n,(r()-.5)*.035),t.fillRect(a*o+.65,c*o+.65,o-1.3,o-1.3);for(let l=0;l<700;l++)t.fillStyle=r()>.5?"rgba(255,255,255,.12)":"rgba(53,41,32,.08)",t.fillRect(a*o+r()*o,c*o+r()*o,1.5,1)}})}var Vl=class{constructor(e="natural",t=[],i=!1){this.lowQuality=i,this.finishes=new Map,this.theme=ui[e]||ui.natural,this.customMap=new Map((t||[]).map(r=>[r.id,r])),this.cache=new Map,this.textures=[],this.shadowTex=null}standard(e,{roughness:t=.85,metalness:i=0,emissive:r=null,emissiveIntensity:s=1,opacity:o=1,side:a=oi}={}){let c=e;if(this.theme.monochromeFurniture&&o>=.99&&!r){let d=new et(e),u={};d.getHSL(u);let f=.82+(u.l-.5)*.16;c=`#${new et().setHSL(.1,.04,Math.min(.95,Math.max(.72,f))).getHexString()}`}let l=`std|${c}|${t}|${i}|${r}|${s}|${o}|${a}`,h=this.cache.get(l);return h||(h=new un({color:c,roughness:t,metalness:i,side:a}),r&&(h.emissive=new et(r),h.emissiveIntensity=s),o<1&&(h.transparent=!0,h.depthWrite=!1,h.opacity=o),this.cache.set(l,h)),h}finish(e,t){let i=t==="wood"?.65:.95,r=this.standard(e,{roughness:i});if(this.lowQuality||this.theme.monochromeFurniture||typeof document>"u")return r;let s="finish|"+t+"|"+e;if(this.cache.has(s))return this.cache.get(s);if(!this.finishes.has(t)){let a=zl(256,(c,l)=>{let h=$h(7153),d=c.createImageData(l,l);for(let u=0;u<l;u++)for(let f=0;f<l;f++){let g=f*2*Math.PI/l,_=u*2*Math.PI/l,p=g*32+2*Math.sin(_+3*Math.sin(g))+Math.sin(7*g+_*2),m=t==="wood"?125+36*Math.sin(p)+20*Math.sin(3*p)+18*h():110+34*Math.sin(64*g)*Math.cos(64*_)+h()*62,E=(u*l+f)*4;d.data[E]=d.data[E+1]=d.data[E+2]=m,d.data[E+3]=255}c.putImageData(d,0,0)});if(!a)return r;a.colorSpace=qn,a.repeat.set(t==="wood"?1:3,t==="wood"?1:3),this.textures.push(a),this.finishes.set(t,a)}let o=r.clone();return o.bumpMap=this.finishes.get(t),o.bumpScale=t==="wood"?.002:.004,this.cache.set(s,o),o}floor(e="light_oak"){let t=`floor|${this.theme.id}|${e}`;if(this.cache.has(t))return this.cache.get(t);if(this.theme.id==="architectural"){let a=new un({color:"#efede8",roughness:.88,metalness:0});return this.cache.set(t,a),a}let r=this.customMap.get(e)||mr[e]||mr.light_oak,s=null;r.pattern==="planks"?s=XS(r.color):r.pattern==="tiles"&&(s=$S(r.color,e==="stone"?3:4)),s&&this.textures.push(s);let o=new un({color:s?"#ffffff":r.color,map:s,roughness:r.roughness??.78,metalness:r.metalness??0});return this.cache.set(t,o),o}wall(e="warm_white"){let t=`wall|${this.theme.id}|${e}`;if(this.cache.has(t))return this.cache.get(t);let i=this.customMap.get(e),r=i||iu[e]||null,s=!!i||["matte_black","charcoal","oak_slat"].includes(e);if(this.theme.id==="architectural"&&!s){let d=new un({color:this.theme.wallColor,roughness:.94}),u=new un({color:this.theme.wallCapColor,roughness:.88}),f=[d,d,u,d,d,d];return this.cache.set(t,f),f}let o=r&&e!=="warm_white"?r.color:this.theme.wallColor,a=r?.capColor||this.theme.wallCapColor,c=new un({color:o,roughness:r?.roughness??.94}),l=new un({color:a,roughness:.86}),h=[c,c,l,c,c,c];return this.cache.set(t,h),h}glass(){return this.standard(this.theme.glassColor,{roughness:.12,metalness:.05,opacity:this.theme.glassOpacity,emissive:this.theme.glassEmissive,emissiveIntensity:this.theme.glassEmissiveIntensity})}frame(){return this.standard(this.theme.frameColor,{roughness:.62,metalness:.15})}doorLeaf(){return this.standard(this.theme.doorLeafColor,{roughness:.82})}contactShadowTexture(){return this.shadowTex?this.shadowTex:(this.shadowTex=zl(128,(e,t)=>{let i=e.createRadialGradient(t/2,t/2,t*.12,t/2,t/2,t*.48);i.addColorStop(0,"rgba(28,20,14,0.34)"),i.addColorStop(.65,"rgba(28,20,14,0.12)"),i.addColorStop(1,"rgba(28,20,14,0)"),e.fillStyle=i,e.fillRect(0,0,t,t)}),this.shadowTex&&this.textures.push(this.shadowTex),this.shadowTex)}dispose(){let e=new Set;for(let t of this.cache.values()){let i=Array.isArray(t)?t:[t];for(let r of i)r&&!e.has(r)&&(e.add(r),r.dispose?.())}for(let t of this.textures)t?.dispose?.();this.cache.clear(),this.finishes.clear(),this.textures.length=0,this.shadowTex=null}};function Yh(n){return n.thickness||(n.kind==="exterior"?.2:.12)}function Ep(n,e){let t=n.x*e.z-n.z*e.x;if(Math.abs(t)<.25)return!1;let i=n.sign*e.half/Math.abs(t),r=n.half*(n.x*e.x+n.z*e.z)/t;return n.offsets[0]=i-r,n.offsets[1]=i,n.offsets[2]=i+r,!0}function Ap(n){let e=new Map,t=[],i=new Map;for(let r of n){let s=r.end[0]-r.start[0],o=r.end[1]-r.start[1],a=Math.hypot(s,o);if(!a)continue;let c={start:[0,0,0],end:[0,0,0]};i.set(r,c);for(let l of[1,-1]){let h=l===1?"start":"end",d=r[h].join(","),u=l*s/a,f=l*o/a;e.has(d)||e.set(d,[]);let g={x:u,z:f,sign:l,angle:Math.atan2(f,u),half:Yh(r)/2,wall:r,length:a,point:r[h],offsets:c[h]};e.get(d).push(g),l===1&&t.push(g)}}for(let r of e.values()){if(r.length===1){let[s]=r;if(s.wall.kind!=="partition")continue;for(let o of t){if(o.wall===s.wall)continue;let a=s.point[0]-o.point[0],c=s.point[1]-o.point[1];if(Math.abs(a*o.z-c*o.x)>1e-4)continue;let l=a*o.x+c*o.z;if(l>0&&l<o.length&&Ep(s,o))break}continue}if(r.length===2){let s=r.find(a=>a.wall.kind==="railing"),o=r.find(a=>a.wall.kind!=="railing");if(s&&o&&Math.abs(s.x*o.x+s.z*o.z)<1e-6){o.offsets.fill(-o.sign*s.half),Ep(s,o);continue}}r.sort((s,o)=>s.angle-o.angle);for(let s=0;s<r.length;s++){let o=r[s],a=r[(s+1)%r.length],c=o.x*a.z-o.z*a.x;if(Math.abs(c)<1e-6)continue;let l=o.x*a.x+o.z*a.z,h=(a.half+o.half*l)/c,d=(o.half+a.half*l)/c,u=4*Math.max(o.half,a.half),f=Math.min(1,u/Math.max(Math.abs(h),Math.abs(d)));o.offsets[o.sign===1?2:0]=o.sign*h*f,a.offsets[a.sign===1?0:2]=a.sign*d*f}}return i}function Tp(n,e,t,i,r){if(!i?.some(Boolean)&&!r?.some(Boolean))return new Ot(n,e,t);let s=new Ot(n,e,t,1,1,2),o=s.attributes.position;for(let a=0;a<o.count;a++){let c=o.getZ(a),l=Math.sign(c)+1,h=i?.[l]??0,d=r?.[l]??0,u=Math.max(0,h)+Math.max(0,-d),f=u>n-.001?(n-.001)/u:1,g=o.getX(a),_=g<0?h*(h>0?f:1):d*(d<0?f:1);o.setX(a,g+_)}return s.computeVertexNormals(),s}var Cp=.14,Rp=2.4,YS=.18,qS=.06,ZS=.26;function JS(n,e){let t=n.polygon;if(!Array.isArray(t)||t.length<3)return null;let i=new ki;i.moveTo(t[0][0],-t[0][1]);for(let c=1;c<t.length;c++)i.lineTo(t[c][0],-t[c][1]);i.closePath();let r=new to(i);r.rotateX(-Math.PI/2);let s=r.attributes.position,o=r.attributes.uv;for(let c=0;c<s.count;c++)o.setXY(c,s.getX(c)/Rp,s.getZ(c)/Rp);let a=new _t(r,e);return a.receiveShadow=!0,a.userData={kind:"room",id:n.id,roomId:n.id,name:n.name},a}function KS(n,e,t){let i=n.polygon;if(!Array.isArray(i)||i.length<3)return null;let r=new ki;r.moveTo(i[0][0],-i[0][1]);for(let a=1;a<i.length;a++)r.lineTo(i[a][0],-i[a][1]);r.closePath();let s=new eo(r,{depth:e-.008,bevelEnabled:!1});s.rotateX(-Math.PI/2),s.translate(0,-e+.008,0);let o=new _t(s,t);return o.position.y=-.004,o.receiveShadow=!0,o}function Pt(n,e,t,i,r,s,o=0,a=!0,c,l){let h=e-n,d=i-t;if(h<=.004||d<=.004||r<=.002)return null;let u=Tp(h,d,r,c,l);if(Array.isArray(s)&&s.length===6&&s.every((g,_)=>_===2||g===s[0])){let g=u.groups[2];u.clearGroups(),u.addGroup(0,g.start,0),u.addGroup(g.start,g.count,2),u.addGroup(g.start+g.count,u.index.count-g.start-g.count,0)}let f=new _t(u,s);return f.position.set((n+e)/2,(t+i)/2,o),f.castShadow=a,f.receiveShadow=!0,f}function jS(n,e,t,i,r,s,o,a=1){let c=t-e,l=n.sillHeight??0,h=Math.min(i,l+(n.height??2.1)),d=s.frame(),u=s.glass(),f=s.doorLeaf(),g=.045,_=Math.min(r+.02,.16);if(n.kind==="opening"){let p=Pt(e,e+.03,l,h,r+.01,d,0,!0),m=Pt(t-.03,t,l,h,r+.01,d,0,!0);p&&o.add(p),m&&o.add(m);return}if(n.kind==="door"){let p=Pt(e,e+g,l,h,_,d),m=Pt(t-g,t,l,h,_,d),E=Pt(e+g,t-g,h-g,h,_,d);p&&o.add(p),m&&o.add(m),E&&o.add(E);let y=Math.max(.2,c-g*2),M=Math.max(.5,h-l-g);if(n.subtype==="balcony_sliding"||n.subtype==="sliding"){let C=c>=2.6?3:2,P=y/C;for(let B=0;B<C;B++){let F=e+g+B*P,L=F+P,k=B%2===0?-.022:.022,H=.036;for(let K of[Pt(F,F+H,l,l+M,.04,d,k),Pt(L-H,L,l,l+M,.04,d,k),Pt(F+H,L-H,l,l+H,.04,d,k),Pt(F+H,L-H,l+M-H,l+M,.04,d,k)])K&&o.add(K);let I=Pt(F+H,L-H,l+H,l+M-H,.016,u,k,!1);I&&o.add(I)}return}if(n.subtype==="double"||n.subtype==="french"){let C=y/2-.01;for(let P of[-1,1]){let B=new Ct;B.position.set(P<0?e+g:t-g,l,0),B.rotation.y=P<0?-.35:.35;let F=new _t(new Ot(C,M-.01,.04),f);F.position.set(P<0?C/2:-C/2,M/2,0),F.castShadow=F.receiveShadow=!0,B.add(F),o.add(B)}return}let v=n.swing==="inward_left"||n.swing==="outward_left",w=n.swing==="outward_left"||n.swing==="outward_right",b=new Ct;b.position.set(v?e+g:t-g,l,0);let x=(v?-1:1)*(w?-.38:.38);b.rotation.y=x;let T=new _t(new Ot(y-.01,M-.01,.042),f);T.position.set(v?y/2:-y/2,M/2,0),T.castShadow=T.receiveShadow=!0,b.add(T),o.add(b);return}if(n.kind==="window"){if(n.subtype==="bay"){let y=n.bayDepth??.55,M=a,v=M*(r/2+y/2),w=Pt(e,t,0,Math.max(.42,l),y,s.wall("warm_white"),v);w&&o.add(w);let b=Pt(e,t,h,Math.min(i,h+.18),y,s.wall("warm_white"),v);b&&o.add(b);let x=Pt(e+g,t-g,Math.max(.42,l),h,.022,u,M*(r/2+y-.03),!1);x&&o.add(x);for(let T of[e+.02,t-.02]){let C=Pt(T-.012,T+.012,Math.max(.42,l),h,y-.04,u,v,!1);C&&o.add(C)}for(let T of[e+.025,t-.025]){let C=Pt(T-.025,T+.025,Math.max(.42,l),h,.05,d,M*(r/2+y-.03));C&&o.add(C)}return}let m=Pt(e+g,t-g,l+g,h-g,.022,u,0,!1);m&&o.add(m);let E=[[e,e+g,l,h],[t-g,t,l,h],[e+g,t-g,l,l+g],[e+g,t-g,h-g,h]];if(c>=1.2){let y=c>=2.5?3:2;for(let M=1;M<y;M++){let v=e+c/y*M;E.push([v-g/2,v+g/2,l+g,h-g])}}for(let[y,M,v,w]of E){let b=Pt(y,M,v,w,.065,d);b&&o.add(b)}}}function QS(n,e){if(e.lowQuality||typeof document>"u")return null;let t=document.createElement("canvas");t.width=t.height=512;let i=t.getContext("2d");if(!i)return null;let{minX:r,minZ:s,maxX:o,maxZ:a}=n.bounds;i.fillStyle="#fff",i.fillRect(0,0,512,512),i.scale(512/Math.max(.01,o-r),512/Math.max(.01,a-s)),i.translate(-r,-s),i.lineCap="round";for(let l of n.walls){if(l.kind==="open"||l.kind==="railing"||l.length<.02)continue;i.save(),i.translate(...l.start),i.rotate(Math.atan2(l.end[1]-l.start[1],l.end[0]-l.start[0]));let h=(n.openings||[]).filter(u=>u.hostAttached&&u.wallId===l.id&&u.kind==="door").sort((u,f)=>u.offset-f.offset);i.beginPath();let d=0;for(let u of h){let f=u.offset;f>d&&(i.moveTo(d,0),i.lineTo(f,0)),d=Math.max(d,f+u.width)}d<l.length&&(i.moveTo(d,0),i.lineTo(l.length,0));for(let u of[.04,.08,.14,.22,.34,.5])i.lineWidth=(l.thickness||.12)+u,i.strokeStyle="rgba(0,0,0,.09)",i.stroke();i.restore()}let c=new Oi(t);return c.flipY=!1,c.channel=1,e.textures.push(c),c}function eb(n,e,t){if(e.lowQuality||typeof document>"u")return null;let i=document.createElement("canvas");i.width=i.height=512;let r=i.getContext("2d");if(!r)return null;let{minX:s,minZ:o,maxX:a,maxZ:c}=n.bounds,l=Math.max(1,a-s,c-o)*1.25,h=(s+a)/2,d=(o+c)/2;r.translate(256,256),r.scale(512/l,512/l),r.translate(-h,-d),r.beginPath();for(let{polygon:g}of n.rooms)(Nn.isClockWise(g.map(([p,m])=>new ye(p,m)))?g:[...g].reverse()).forEach(([p,m],E)=>E?r.lineTo(p,m):r.moveTo(p,m)),r.closePath();r.fillStyle="#302a26",r.shadowColor="rgba(40,32,26,.7)",r.shadowBlur=22,r.shadowOffsetY=5,r.fill(),r.shadowBlur=7,r.shadowOffsetY=1,r.fill();let u=new Oi(i);u.colorSpace=Zt,e.textures.push(u);let f=new _t(new wi(l,l),new Gn({map:u,transparent:!0,opacity:.36,depthWrite:!1}));return f.rotation.x=-Math.PI/2,f.position.set(h,-t-.01,d),f.userData.isContactShadow=!0,f}function Ip(n,e,{isGroundFloor:t=!0,interiorCutHeight:i=null}={}){let r=new Ct,s=[],o=[],{minX:a,minZ:c,maxX:l,maxZ:h}=n.bounds,d=e.standard(t?e.theme.plinthColor:e.theme.slabColor,{roughness:.92}),u=t?.22:Math.max(.02,n.slabThickness||.28),f=t&&eb(n,e,u);f&&r.add(f);let g=QS(n,e),_=new Map;for(let v of n.rooms){let w=KS(v,u,d);w&&r.add(w);let b=e.floor(v.floorMaterial);if(g&&!_.has(b)){let T=b.clone();T.aoMap=g,_.set(b,T)}let x=JS(v,_.get(b)||b);if(x){if(g){let T=x.geometry.attributes.position,C=new _n(new Float32Array(T.count*2),2);for(let P=0;P<T.count;P++)C.setXY(P,(T.getX(P)-a)/Math.max(.01,l-a),(T.getZ(P)-c)/Math.max(.01,h-c));x.geometry.setAttribute("uv1",C)}s.push(x),r.add(x)}}let p=new Map;for(let v of n.openings||[])!v.wallId||!v.hostAttached||(p.has(v.wallId)||p.set(v.wallId,[]),p.get(v.wallId).push(v));for(let v of p.values())v.sort((w,b)=>(w.offset??0)-(b.offset??0));let m=(n.walls||[]).filter(v=>v.kind!=="open"&&v.length>=.02),E=new Set(m.filter(v=>v.kind==="partition"&&(v.material==="glass"||e.customMap.get(v.material)?.category==="glass")&&!p.has(v.id)&&v.length>.1&&Math.min(v.height??n.height,i??1/0)>.1)),y=Ap(m.filter(v=>!E.has(v)));for(let v of m){let $=function(pe,se,qe,Ue){return Pt(pe,se,qe,Ue,P,C,0,!0,pe===0?K?.start:null,se===x?K?.end:null)},Q=function(pe,se,qe=ee){let Ue=$(pe,se,0,Math.min(qe,ee));Ue&&H.add(Ue)},w=v.end[0]-v.start[0],b=v.end[1]-v.start[1],x=Math.hypot(w,b),T=Math.atan2(-b,w),C=e.wall(v.material),P=Yh(v),B=v.kind==="exterior"||v.kind==="railing",F=v.kind==="railing"?Math.min(v.height??1.05,1.2):!B&&i!=null?Math.min(v.height??n.height,i):v.height??n.height,L=new Ct;L.position.set(v.start[0],0,v.start[1]),L.rotation.y=T,r.add(L);let k=new Ct,H=new Ct;L.add(k,H);let I=1;if(v.outwardNormal){let pe=-b/x,se=w/x;I=pe*v.outwardNormal[0]+se*v.outwardNormal[1]>=0?1:-1}let K=y.get(v),ee=B?Cp:Math.min(.48,F);if(E.has(v)){let pe=e.frame(),se=.024;k.add(Pt(se,x-se,se,F-se,.012,e.glass(),0,!1),Pt(0,se,0,F,.035,pe),Pt(x-se,x,0,F,.035,pe),Pt(se,x-se,0,se,.035,pe),Pt(se,x-se,F-se,F,.035,pe))}else if(v.kind==="railing"){let se=function(Be,z,Y,ce,$e){let Ee=Ye=>Ye.map(ft=>Ye[1]+(ft-Ye[1])*Y/P);return Pt(0,x,Be,z,Y,ce,0,$e,Ee(K.start),Ee(K.end))},pe=$(0,x,0,.16),qe=se(.16,F-.05,.02,e.glass(),!1),Ue=se(F-.05,F,.06,e.standard(e.theme.railingColor,{roughness:.55,metalness:.25}),!0);pe&&k.add(pe),qe&&k.add(qe),Ue&&k.add(Ue),Q(0,x)}else{let pe=p.get(v.id)||[],se=0;for(let qe of pe){let Ue=Math.max(se,Math.max(0,qe.offset??0)),Be=Math.min(x,Ue+(qe.width??.9));if(Be<=Ue+.02)continue;if(Ue>se+.004){let ce=$(se,Ue,0,F);ce&&k.add(ce),Q(se,Ue)}let z=qe.sillHeight??0,Y=Math.min(F,z+(qe.height??2.1));if(z>.02){let ce=$(Ue,Be,0,Math.min(z,F));ce&&k.add(ce),Q(Ue,Be,z)}if(Y<F-.02){let ce=$(Ue,Be,Y,F);ce&&k.add(ce)}jS(qe,Ue,Be,F,P,e,k,I),se=Be}if(x>se+.004){let qe=$(se,x,0,F);qe&&k.add(qe),Q(se,x)}}H.visible=!1,!B&&H.children.length&&F>ee?o.push({interior:!0,H:F,tall:k,curb:H,near:null,up:1,x:(v.start[0]+v.end[0]-a-l)/2,z:(v.start[1]+v.end[1]-c-h)/2}):B&&v.outwardNormal&&o.push({nx:v.outwardNormal[0],nz:v.outwardNormal[1],H:F,tall:k,curb:H,near:null,up:1})}function M(v){let w=v.up<=.001;v.curb.visible=w,v.tall.visible=!w;let b=Math.min(1,(v.interior?.48:Cp)/Math.max(.2,v.H)),x=v.up*v.up*(3-2*v.up);v.tall.scale.y=b+(1-b)*x}return{group:r,roomMeshes:s,setViewDirection(v,w,b=!1,x=90){for(let T of o){let C=T.near===null||b,P=C?0:T.near?-1:1;T.near=T.interior?x<33-P*2&&T.x*v+T.z*w>-.5+P*.15:T.nx*v+T.nz*w>YS+P*qS,C&&(T.up=T.near?0:1,M(T))}},setCutawayEnabled(v){for(let w of o)v||(w.near=!1,w.up=1,M(w))},update(v){let w=!1,b=!1;for(let x of o){let T=x.near?0:1;if(x.up===T)continue;let C=v/ZS;x.up=T>x.up?Math.min(T,x.up+C):Math.max(T,x.up-C),M(x),x.up===T?b=!0:w=!0}return w?"moving":b?"stopped":null}}}var Mo=new D;function Fn(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Mo.copy(e),Mo[i]=0,Mo.normalize();let l=.5*o/(o+a),h=1-Mo.angleTo(n)/c;return Math.sign(Mo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Hl=class n extends Ot{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new D,l=new D,h=new D(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,_=new D,p=.5/o;for(let m=0,E=0;m<d.length;m+=3,E+=2)switch(c.fromArray(d,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),d[m+0]=h.x*Math.sign(c.x)+l.x*s,d[m+1]=h.y*Math.sign(c.y)+l.y*s,d[m+2]=h.z*Math.sign(c.z)+l.z*s,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[E+0]=Fn(_,l,"z","y",s,i),f[E+1]=1-Fn(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),f[E+0]=1-Fn(_,l,"z","y",s,i),f[E+1]=1-Fn(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),f[E+0]=1-Fn(_,l,"x","z",s,e),f[E+1]=Fn(_,l,"z","x",s,i);break;case 3:_.set(0,-1,0),f[E+0]=1-Fn(_,l,"x","z",s,e),f[E+1]=1-Fn(_,l,"z","x",s,i);break;case 4:_.set(0,0,1),f[E+0]=1-Fn(_,l,"x","y",s,e),f[E+1]=1-Fn(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),f[E+0]=Fn(_,l,"x","y",s,e),f[E+1]=1-Fn(_,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var st={ivory:"#f4ede0",linen:"#efe7d8",oat:"#d6c3aa",oak:"#c4a27d",walnut:"#7f5d47",cocoa:"#5e4434",ink:"#313337",steel:"#b7bcc2",ceramic:"#f7f5f1",brass:"#c59e62"};function ve(n,e,t,i,r=.015){let s=Math.max(.008,n),o=Math.max(.008,e),a=Math.max(.008,t),c=Math.max(0,Math.min(r,Math.min(s,o,a)/2-.001)),l=c>.003?new Hl(s,o,a,2,c):new Ot(s,o,a);return l.translate(0,o/2,0),new _t(l,i)}function Rt(n,e,t,i,r=24){let s=new si(Math.max(.005,n),Math.max(.005,e),Math.max(.008,t),r);return s.translate(0,Math.max(.008,t)/2,0),new _t(s,i)}function oe(n,e=0,t=0,i=0){return n.position.set(e,t,i),n}function ct(...n){let e=new Ct;for(let t of n.flat())t&&e.add(t);return e}function cr(n,e,t,i,r=.06,s=.018){let o=[];for(let a of[-1,1])for(let c of[-1,1])o.push(oe(Rt(s,s*.85,t,i,10),a*(n/2-r),0,c*(e/2-r)));return o}function hs(n,e,t,i,r,s){let o=[];for(let a=1;a<r;a++)o.push(oe(ve(.007,e,.008,s,0),-n/2+n/r*a,t,i));return o}function tb(n,e,t){let i=t.contactShadowTexture();if(!i)return null;let r=new wi(n*1.28,e*1.28),s=new Gn({map:i,transparent:!0,opacity:t.theme.id==="night"?.52:.34,depthWrite:!1}),o=new _t(r,s);return o.rotation.x=-Math.PI/2,o.position.y=.006,o.userData.isContactShadow=!0,o}function Np(n,e,t,i,r){let s=ve(n,e,t,i,Math.min(.085,e*.46));if(r||n<.1||t<.1)return s;let o=s.geometry,a=o.attributes.position;for(let c=0;c<a.count;c++){let l=2*a.getX(c)/n,h=2*a.getZ(c)/t,d=a.getY(c)/e,u=(1-l*l)*(1-h*h);a.setY(c,e*d+e*.17*u*d)}return o.computeBoundingSphere(),s}function Pp({width:n,depth:e,height:t},i,r){let s=r.finish(i.color||st.linen,"fabric"),o=r.standard(st.cocoa,{roughness:.8}),a=Math.min(.22,n*.14),c=Math.min(.26,e*.3),l=Math.min(.42,t*.52),h=.006,d=ct(oe(ve(n-.16,.09,e-.16,o,.03),0,0,0),oe(ve(n-2*h,l-.12,e-2*h,s,.08),0,.08,0),oe(ve(n-4*h,t-.16,c,s,.09),0,.16,-e/2+c/2),oe(ve(a,t*.68,e-2*h,s,.08),-n/2+a/2,.14,h),oe(ve(a,t*.68,e-2*h,s,.08),n/2-a/2,.14,h)),u=Math.max(.4,n-a*2),f=n>2.4?3:n>1.35?2:1,g=u/f;for(let _=0;_<f;_++){let p=-u/2+g*(_+.5);d.add(oe(Np(g-.015,.16,e-c-.04,s,r.lowQuality),p,l-.14,c/2));let m=oe(ve(g-.02,t-l+.04,.18,s,.075),p,l-.02,-e/2+c+.05);m.rotation.x=-.16,d.add(m)}if(i.subtype==="l_shaped"||i.subtype==="sectional"){let _=Math.min(.95,n*.36),p=Math.min(.85,e*.85),m=n/2-_/2-2*h;d.add(oe(ve(_,.08,p,o,.03),m,0,e/2+p/2-.08),oe(ve(_,l-.06-h,p,s,.08),m,.08,e/2+p/2-.08))}return d}function Lp({width:n,depth:e,height:t},i,r,s=!1){let o=r.standard(st.oak,{roughness:.78}),a=r.standard(st.cocoa,{roughness:.82}),c=r.standard(st.oat,{roughness:.92}),l=r.finish(st.ivory,"fabric"),h=r.finish(i.color||st.oat,"fabric"),d=r.finish("#fbf7f0","fabric"),u=ct(oe(ve(n-.08,.12,e-.14,a,.02),0,0,0),oe(ve(n+.08,.18,e+.02,o,.04),0,.1,.01),oe(ve(n+.1,t,.12,c,.05),0,0,-e/2+.04),oe(ve(n,.22,e-.1,l,.08),0,.24,.04),oe(ve(n+.04,.18,e*.64,h,.09),0,.34,e*.16));if(!r.lowQuality){let _=oe(ve(n+.045,.075,e*.13,l,.035),0,.485,-e*.12);_.rotation.x=-.04,u.add(_)}let f=s||n<1.35?1:2,g=f===1?Math.min(.62,n*.65):n*.42;for(let _=0;_<f;_++){let p=f===1?0:_===0?-n*.23:n*.23,m=oe(Np(g,.16,.4,d,r.lowQuality),p,.44,-e/2+.34);m.rotation.x=.16,u.add(m)}return u}function qh({width:n,depth:e,height:t},i,r){let s=r.finish(i.color||st.oak,"wood"),o=t*.53,a=oe(ve(n*.92,t-o,.045,s,.02),0,o,-e/2+.04);return a.rotation.x=-.1,ct(...cr(n*.9,e*.9,o,s,.04,.015),oe(ve(n*.95,.045,e*.92,s,.02),0,o-.02,0),a)}var Zh={sofa:(n,e,t)=>Pp(n,e,t),armchair:(n,e,t)=>Pp(n,e,t),coffee_table:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||st.oak,{roughness:.72}),o=r.standard(st.walnut,{roughness:.76});if(i.subtype==="round"||Math.abs(n-e)<.12){let a=Math.min(n,e)/2;return ct(oe(Rt(a*.34,a*.42,t-.05,o,28),0,0,0),oe(Rt(a,a,.05,s,32),0,t-.05,0))}return ct(...cr(n,e,t-.045,o,.07,.018),oe(ve(n,.045,e,s,.018),0,t-.045,0),oe(ve(n-.14,.02,e-.14,o,.008),0,t*.35,0))},tv:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(st.ink,{roughness:.45}),o=r.standard("#1a1d24",{roughness:.22,emissive:r.theme.id==="night"?"#2c4166":null,emissiveIntensity:.25}),a=ct(oe(ve(n,t,Math.max(.035,e),s,.01),0,.04,0),oe(ve(n-.04,t-.04,.01,o,0),0,.06,Math.max(.035,e)/2+.002));return i.subtype!=="wall_mounted"&&a.add(oe(ve(n*.36,.02,.22,s,.008),0,0,0),oe(ve(.06,.06,.04,s,.008),0,.01,-.02)),a},tv_stand:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||st.oak,{roughness:.76}),o=r.standard(st.ivory,{roughness:.72}),a=r.standard(st.cocoa,{roughness:.78}),c=i.subtype==="floating"?.12:.1,l=Math.max(2,Math.round(n/.55));return ct(...i.subtype==="floating"?[]:cr(n,e,c,a,.08,.016),oe(ve(n,t-c-.03,e,s,.015),0,c,0),oe(ve(n+.02,.03,e+.02,o,.01),0,t-.03,0),...hs(n,t-c-.08,c+.02,e/2+.002,l,a))},sideboard:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||st.oak,{roughness:.76}),o=r.standard(st.ivory,{roughness:.7}),a=r.standard(st.cocoa,{roughness:.8}),c=Math.max(2,Math.round(n/.45));return ct(...cr(n,e,.14,a,.07,.016),oe(ve(n,t-.18,e,s,.015),0,.14,0),oe(ve(n+.02,.04,e+.02,o,.01),0,t-.04,0),...hs(n,t-.24,.17,e/2+.002,c,a))},rug:({width:n,depth:e,height:t},i,r)=>{let s=r.finish(i.color||"#dfd6c8","fabric");return i.subtype==="round"?ct(oe(Rt(Math.min(n,e)/2,Math.min(n,e)/2,Math.max(.012,t),s,36),0,0,0)):ct(oe(ve(n,Math.max(.012,t),e,s,.006),0,0,0))},floor_lamp:({width:n,height:e},t,i)=>{let r=i.standard(st.brass,{roughness:.45,metalness:.4}),s=i.standard(t.color||st.ivory,{roughness:.88,emissive:i.theme.id==="night"?"#ffe0b3":null,emissiveIntensity:.35}),o=Math.min(.24,n/2);return ct(oe(Rt(o*.75,o*.85,.025,r,24),0,0,0),oe(Rt(.014,.016,e-.34,r,12),0,.02,0),oe(Rt(o*.72,o,.34,s,24),0,e-.34,0))},bookshelf:({width:n,depth:e,height:t},i,r)=>{let s=r.finish(i.color||st.oak,"wood"),o=.032,a=.025,c=n-2*o,l=ct(oe(ve(c,t,a,s,.004),0,0,-(e-a)/2),oe(ve(o,t,e,s,.006),-(n-o)/2,0,0),oe(ve(o,t,e,s,.006),(n-o)/2,0,0)),h=Math.max(3,Math.round(t/.38));for(let d=0;d<=h;d++)l.add(oe(ve(c,.03,e-a,s,.005),0,(t-.03)*(d/h),a/2));return l},double_bed:(n,e,t)=>Lp(n,e,t,!1),single_bed:(n,e,t)=>Lp(n,e,t,!0),nightstand:({width:n,depth:e,height:t},i,r)=>{let s=r.finish(i.color||st.oak,"wood"),o=r.standard(st.cocoa,{roughness:.8});if(i.subtype==="round"){let a=Math.min(n,e)/2;return ct(oe(Rt(a*.78,a*.78,t-.04,o,24),0,0,0),oe(Rt(a,a,.04,s,24),0,t-.04,0))}return ct(...cr(n,e,.08,o,.05,.014),oe(ve(n,t-.08,e,s,.015),0,.08,0),oe(ve(n-.04,.007,.008,o,0),0,t*.55,e/2+.002))},wardrobe:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#eee9e0",{roughness:.84}),o=r.standard("#c9c2b6",{roughness:.85}),a=Math.max(2,Math.round(n/.55));return ct(oe(ve(n,t,e,s,.015),0,0,0),...hs(n,t-.06,.03,e/2+.002,a,o))},desk:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||st.oak,{roughness:.75}),o=r.standard(st.ink,{roughness:.65});return ct(oe(ve(n,.045,e,s,.014),0,t-.045,0),oe(ve(.36,t-.045,e-.08,s,.012),-n/2+.22,0,0),oe(ve(.04,t-.045,e-.1,o,.008),n/2-.08,0,0))},chair:(n,e,t)=>qh(n,e,t),dining_chair:(n,e,t)=>qh(n,e,t),dresser:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#ede8df",{roughness:.82}),o=r.standard("#c6bfb3",{roughness:.85}),a=ct(...cr(n,e,.09,r.standard(st.oak,{roughness:.78}),.06,.016),oe(ve(n,t-.09,e,s,.015),0,.09,0));for(let c=1;c<3;c++)a.add(oe(ve(n-.06,.008,.008,o,0),0,.09+(t-.09)/3*c,e/2+.002));return a},dining_table:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||st.oak,{roughness:.72}),o=r.standard(st.walnut,{roughness:.76});if(i.subtype==="round"){let a=Math.min(n,e)/2;return ct(oe(Rt(a*.2,a*.32,t-.045,o,24),0,0,0),oe(Rt(a,a,.045,s,32),0,t-.045,0))}return ct(oe(ve(n,.045,e,s,.018),0,t-.045,0),...cr(n,e,t-.045,o,.09,.024))},dining_set:({width:n,depth:e,height:t},i,r)=>{let s=Math.min(1,e*.56),o=Zh.dining_table({width:n,depth:s,height:Math.min(.76,t)},i,r),a=ct(o),c=i.subtype==="6_seat"||n>=1.75?6:4,l=Math.ceil(c/2);for(let h=0;h<c;h++){let d=h<l?1:-1,u=h<l?h:h-l,f=h<l?l:c-l,g=qh({width:.44,depth:.44,height:.8},{color:st.oak},r);g.position.set(-n/2+n/f*(u+.5),0,d*(s/2+.16)),g.rotation.y=d>0?Math.PI:0,a.add(g)}return a},kitchen_cabinet:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#eae5dc",{roughness:.78}),o=r.standard("#f4f0e8",{roughness:.48}),a=r.standard(st.cocoa,{roughness:.85}),c=r.standard("#c8c1b6",{roughness:.85}),l=Math.max(2,Math.round(n/.6)),h=ct(oe(ve(n-.06,.1,e-.08,a,.005),0,0,-.02),oe(ve(n,t-.14,e,s,.01),0,.1,0),oe(ve(n+.02,.04,e+.03,o,.008),0,t-.04,.005),...hs(n,t-.18,.12,e/2+.002,l,c));return i.subtype==="with_upper"&&h.add(oe(ve(n,.72,.34,s,.01),0,1.48,-e/2+.17),...hs(n,.68,1.5,-e/2+.342,l,c)),h},fridge:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#dcdbd7",{roughness:.42,metalness:.25}),o=r.standard("#9a9ca0",{roughness:.5}),a=ct(oe(ve(n,t,e,s,.024),0,0,0));return i.subtype==="double_door"||n>=.82?a.add(oe(ve(.008,t-.06,.008,o,0),0,.03,e/2+.002)):a.add(oe(ve(n-.04,.008,.008,o,0),0,t*.62,e/2+.002)),a},dishwasher:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#e3e0da",{roughness:.48,metalness:.15}),o=r.standard("#a8a6a0",{roughness:.5});return ct(oe(ve(n,t,e,s,.012),0,0,0),oe(ve(n-.06,.08,.012,o,.004),0,t-.12,e/2+.002))},stove:({width:n,depth:e,height:t},i,r)=>{let s=r.standard("#eae5dc",{roughness:.78}),o=r.standard(st.ink,{roughness:.3}),a=r.standard("#5e6168",{roughness:.4});return ct(oe(ve(n,t-.03,e,s,.01),0,0,0),oe(ve(n-.04,.028,e-.06,o,.006),0,t-.028,0),oe(Rt(.11,.11,.008,a,20),-n*.22,t,-.05),oe(Rt(.11,.11,.008,a,20),n*.22,t,.05))},sink:({width:n,depth:e,height:t},i,r)=>{let s=r.standard("#eae5dc",{roughness:.78}),o=r.standard(st.steel,{roughness:.35,metalness:.45}),a=r.standard("#8b8e94",{roughness:.3,metalness:.6});return ct(oe(ve(n,t-.03,e,s,.01),0,0,0),oe(ve(n+.02,.03,e+.02,r.standard("#f4f0e8",{roughness:.5}),.006),0,t-.03,0),oe(ve(n*.72,.02,e*.62,o,.006),0,t-.01,.03),oe(Rt(.015,.018,.24,a,12),0,t,-e*.32),oe(ve(.028,.028,.16,a,.008),0,t+.22,-e*.24))},toilet:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||st.ceramic,{roughness:.35}),o=oe(Rt(n*.46,n*.34,t*.52,s,24),0,0,e*.14);o.scale.z=1.2;let a=oe(Rt(n*.48,n*.48,.03,s,24),0,t*.52,e*.14);return a.scale.z=1.2,ct(oe(ve(n*.94,t,e*.28,s,.03),0,0,-e*.34),o,a)},vanity:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||st.oak,{roughness:.76}),o=r.standard(st.ceramic,{roughness:.38}),a=r.standard(st.brass,{roughness:.35,metalness:.5}),c=oe(Rt(Math.min(.38,n*.36),Math.min(.38,n*.36),.02,r.standard("#c6d5d6",{roughness:.15,metalness:.5}),28),0,t+.65,-e/2+.02);return c.rotation.x=Math.PI/2,ct(oe(ve(n,t*.55,e,s,.014),0,t*.4,0),oe(ve(n+.03,.04,e+.03,o,.01),0,t-.04,0),oe(Rt(.18,.14,.08,o,24),0,t,.02),oe(Rt(.014,.014,.2,a,12),0,t,-e*.32),c)},shower:({width:n,depth:e,height:t},i,r)=>{let s=r.standard("#e5e1d8",{roughness:.65}),o=r.glass(),a=r.frame(),c=r.standard(st.brass,{roughness:.35,metalness:.55}),l=t-.01,h=l-.055,d=.01+.016/2,u=.01+.024/2;return ct(oe(ve(n,.055,e,s,.012),0,0,0),oe(ve(.016,h,e-d,o,0),-n/2+.01,.055,-d/2),oe(ve(n,h,.016,o,0),0,.055,e/2-.01),oe(ve(.024,.024,e-u,a,0),-n/2+.01,l,-u/2),oe(ve(n,.024,.024,a,0),0,l,e/2-.01),oe(Rt(.014,.014,t*.62,c,12),0,t*.35,-e/2+.08),oe(Rt(.12,.12,.025,c,20),0,t*.96,-e/2+.28))},bathtub:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||st.ceramic,{roughness:.32}),o=r.standard("#dce8ea",{roughness:.18});return ct(oe(ve(n,t,e,s,.1),0,0,0),oe(ve(n-.18,.02,e-.18,o,.04),0,t-.015,0))},washing_machine:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#f1efea",{roughness:.55}),o=r.standard("#4a4e56",{roughness:.3,metalness:.25}),a=oe(Rt(Math.min(n,t)*.28,Math.min(n,t)*.28,.04,o,24),0,t*.48,e/2+.005);return a.rotation.x=Math.PI/2,ct(oe(ve(n,t,e,s,.02),0,0,0),a)},dryer:(n,e,t)=>Zh.washing_machine(n,{...e,color:e.color||"#eae7e0"},t),air_conditioner:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#f5f3ef",{roughness:.55}),o=r.standard("#62656c",{roughness:.6});return i.subtype==="floor_standing"?ct(oe(ve(Math.min(.45,n),Math.max(1.65,t),Math.min(.42,e),s,.06),0,0,0),oe(ve(Math.min(.32,n*.7),.36,.015,o,.01),0,1.15,Math.min(.42,e)/2+.003)):ct(oe(ve(n,t,e,s,.04),0,0,0),oe(ve(n-.1,.03,.012,o,.004),0,.05,e/2+.002))},robot_vacuum:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#f0eee9",{roughness:.5}),o=r.standard(st.ink,{roughness:.4});return ct(oe(ve(n*.9,t,e*.42,s,.03),0,0,-e*.26),oe(Rt(n*.42,n*.42,.09,s,24),0,0,e*.14),oe(Rt(.05,.05,.02,o,16),0,.09,e*.14))},curtain:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(st.walnut,{roughness:.6}),o=r.standard(i.color||"#ebe3d5",{roughness:.95}),a=r.standard("#ddd3c2",{roughness:.95}),c=ct(oe(ve(n+.24,.03,.035,s,.008),0,t-.03,0)),l=5;for(let h of[-1,1])for(let d=0;d<l;d++){let u=h*(n/2-d*.055);c.add(oe(Rt(.038,.046,t-.08,d%2?o:a,14),u,.04,d%2*.022))}return c},storage_cabinet:({width:n,depth:e,height:t},i,r)=>{let s=i.color||"#ede8df",o=Math.min(t,e)<=.1||i.subtype==="panel",a=o||i.material==="wood"?r.finish(s,"wood"):r.standard(s,{roughness:.72});if(o)return ct(ve(n,t,e,a,.005));let c=Math.min(16,Math.max(1,Math.round(n/.51))),l=new et(s).multiplyScalar(.38).getHexString(),h=r.standard("#"+l,{roughness:.88});if(r.lowQuality||c===1)return ct(ve(n,t,e,a,.008),...hs(n,t-.035,.015,e/2,c,h));let d=ct(oe(ve(n,t,e-.023,h,.005),0,0,-.0115));for(let u=0;u<c;u++)d.add(oe(ve(n/c-.006,t-.008,.023,a,.004),n*((u+.5)/c-.5),.004,e/2-.0115));return d},stairs:({width:n,depth:e,height:t},i,r)=>{let s=Math.max(4,Math.round(t/.18)),o=t/s,a=e/s,c=r.standard("#ded8ce",{roughness:.9}),l=r.standard(st.oak,{roughness:.74}),h=new Ct;for(let d=0;d<s;d++){let u=e/2-a*(d+.5);h.add(oe(ve(n,o*(d+1)-.025,a,c,.002),0,0,u),oe(ve(n+.02,.028,a+.02,l,.006),0,o*(d+1)-.028,u))}return h}};function nb(n,e){let t=On(n.type)||n.type,i=Jn(t),r={width:n.dimensions?.width??i?.dimensions.width??.8,depth:n.dimensions?.depth??i?.dimensions.depth??.6,height:n.dimensions?.height??i?.dimensions.height??.75},s=Zh[t],o=s?s(r,n,e):ct(oe(ve(r.width,r.height,r.depth,e.standard(n.color||st.oat,{roughness:.88}),.02),0,0,0)),a=!!i?.flat;o.traverse(l=>{l.isMesh&&(l.castShadow=!a&&!l.material.transparent,l.receiveShadow=!0,l.userData={kind:"furniture",id:n.id,furnitureId:n.id,roomId:n.roomId,type:t})});let c=new Ct;if(c.add(o),!a&&(n.elevation??0)<.08){let l=tb(r.width,r.depth,e);l&&c.add(l)}return c.position.set(n.position[0],n.elevation??0,n.position[1]),c.rotation.y=Ei.degToRad(n.rotation??0),c.userData={kind:"furniture",id:n.id,furnitureId:n.id,roomId:n.roomId,type:t,dimensions:r},c}function Dp(n,e){let t=new Ct,i=new Map;for(let r of n||[]){if(!Array.isArray(r.position))continue;let s=nb(r,e);t.add(s),i.set(r.id,s)}return{group:t,byId:i}}function ib(n=3e3){let e=Math.max(2e3,Math.min(6500,n));return e<=2700?"#ffc984":e<=3500?"#ffdfad":e<=4500?"#fff1d9":"#e6f0ff"}function Fp(n,e,t,{lowQuality:i=!1}={}){let r=(t.minX+t.maxX)/2,s=(t.minZ+t.maxZ)/2,o=Math.max(6,t.maxX-t.minX,t.maxZ-t.minZ),a=new io(e.skyColor,e.groundColor,e.skyIntensity);n.add(a);let c=new es(e.keyColor,e.keyIntensity);c.position.set(r+o*.65,o*1.15,s+o*.55),c.target.position.set(r,0,s),c.castShadow=!0;let l=i?1024:2048;c.shadow.mapSize.set(l,l),c.shadow.camera.left=-o*.85,c.shadow.camera.right=o*.85,c.shadow.camera.top=o*.85,c.shadow.camera.bottom=-o*.85,c.shadow.camera.near=.5,c.shadow.camera.far=o*4,c.shadow.bias=-6e-4,c.shadow.normalBias=.035,c.shadow.radius=i?2:4,n.add(c,c.target);let h=new es(e.fillColor,e.fillIntensity);return h.position.set(r-o*.7,o*.75,s-o*.5),n.add(h),{sky:a,key:c,fill:h,applyTheme(d){a.color.set(d.skyColor),a.groundColor.set(d.groundColor),a.intensity=d.skyIntensity,c.color.set(d.keyColor),c.intensity=d.keyIntensity,h.color.set(d.fillColor),h.intensity=d.fillIntensity},followAzimuth(d,u=0){let f=o*.85;c.position.set(r+Math.sin(d+.55)*f,u+Math.max(9,o*1.05),s+Math.cos(d+.55)*f),c.target.position.set(r,u,s),c.target.updateMatrixWorld()}}}function rb(n,e){let t=Ei.degToRad(n.rotation||0),i=Math.cos(t),r=-Math.sin(t),s=.6;for(let o=0;o<(e?.length||0);o++){let[a,c]=e[o],[l,h]=e[(o+1)%e.length],d=a-n.position[0],u=c-n.position[1],f=l-a,g=h-c,_=i*g-r*f;if(Math.abs(_)<1e-8)continue;let p=(d*r-u*i)/_;p>=0&&p<=1&&(s=Math.min(s,Math.abs((d*g-u*f)/_)-.1))}return Math.max(.1,s*2)}var Gl=class{constructor(e,t,i){this.anchor=e,this.group=new Ct;let r=e.elevation??Math.max(1.85,t-.12);this.group.position.set(e.position[0],r,e.position[1]),this.group.rotation.y=Ei.degToRad(e.rotation??0),this.bulbMat=new un({color:"#f5efe2",emissive:"#ffe0a6",emissiveIntensity:0,roughness:.4});let s=e.subtype||"ceiling";if(s==="pendant"){let o=Math.max(.15,t-r),a=new _t(new si(.008,.008,o,8),new un({color:"#6b655d",roughness:.7}));a.position.y=o/2;let c=new _t(new Kr(.18,20,14),this.bulbMat);c.scale.set(1.15,.78,1.15),this.group.add(a,c)}else if(s==="spots"||s==="spot"){let o=new _t(new si(.065,.065,.055,16),new un({color:"#393838",roughness:.52})),a=new _t(new si(.046,.046,.058,16),this.bulbMat);this.group.add(o,a)}else if(s==="strip"){let o=e.length??rb(e,i?.polygon),a=new _t(new Ot(o,.025,.03),this.bulbMat);this.group.add(a)}else{let o=new _t(new si(.17,.17,.035,24),this.bulbMat);this.group.add(o)}this.hit=new _t(new Kr(.32,10,8),new Gn({visible:!1})),this.hit.userData={kind:"light",id:e.id,roomId:e.roomId,name:e.name},this.group.add(this.hit),this.pointLight=new oo("#ffe2b0",0,5.5,1.6),this.pointLight.position.y=-.15,this.group.add(this.pointLight)}applyState(e={}){let t=!!e.on,i=Number.isFinite(e.brightness)?e.brightness:.8,r=e.color||ib(e.temp||3e3);this.bulbMat.color.set(t?"#fff7ea":"#aaa59d"),this.bulbMat.emissive.set(r),this.bulbMat.emissiveIntensity=t?.55+i*1.15:0,this.pointLight.color.set(r),this.pointLight.intensity=t?.4+i*2.1:0}};var us=Ei.degToRad,hr=Ei.clamp;function Up(n){let e=new Set,t=new Set;n.traverse(i=>{if(i.geometry&&e.add(i.geometry),i.material){let r=Array.isArray(i.material)?i.material:[i.material];for(let s of r)t.add(s)}});for(let i of e)i.dispose?.();for(let i of t)i.dispose?.()}function Op(n,e,t={}){let{theme:i,lowQuality:r=!1,viewMode:s,preserveDrawingBuffer:o=!1,editable:a=!1,onPick:c=()=>{},onMoveFurniture:l=()=>{},onLightToggle:h=()=>{},onFloorChange:d=()=>{},onProject:u}=t,f=Pn(e),g=typeof u=="function",_=new Ol({canvas:n,antialias:!r,alpha:g,powerPreference:r?"low-power":"high-performance",preserveDrawingBuffer:o}),p=r,m=!!a;_.setPixelRatio(p?1:Math.min(window.devicePixelRatio||1,2)),_.toneMapping=lo,_.shadowMap.enabled=!0,_.shadowMap.type=ir,_.shadowMap.autoUpdate=!1;let E=new ks,y=new Jt(26,1,.2,200),M=i||f.theme||"natural",v=s||f.camera?.mode||"isometric",w=f.floors[0]?.id,b=null,x=null,T=null,C=null,P=new Ct,B=new Si;E.add(P);let F=new Map,L=new Map,k=new Map,H=null,I={az:0,el:0,dist:24,zoom:1,target:new D,pan:new D,goal:{az:32,el:48,dist:24,target:new D}},K=Math.max(1,n.clientWidth||800),$=Math.max(1,n.clientHeight||500),ee=!0,Q=!1,pe=!document.hidden,se=0,qe=0,Ue=3,Be=!0,z=null,Y=!1;function ce(){return f.floors.find(q=>q.id===w)||f.floors[0]}function $e(){let q=v==="top";I.goal.az=q?0:f.camera.azimuth,I.goal.el=q?89:f.camera.elevation,I.zoom=q?1.08:f.camera.zoom,I.pan.set(0,0,0),I.az-=Math.round((I.az-I.goal.az)/360)*360,We()}function Ee(){Up(P),T?.dispose(),C?.key.shadow.dispose()}function Ye(){let q=g&&!m,we=ui[M]||ui.natural;E.background=q?null:new et(we.background),y.fov=q?14:26,y.updateProjectionMatrix();let Re=we;q&&we.id==="natural"?Re={...we,skyColor:"#f1f6ff",skyIntensity:1.22,keyColor:"#fff4df",keyIntensity:2.04,fillIntensity:.59,exposure:1.07}:q&&we.id==="night"&&(Re={...we,skyColor:"#b0c5df",skyIntensity:.52,keyColor:"#becfe2",keyIntensity:.62,fillIntensity:.19,exposure:.97}),_.toneMappingExposure=Re.exposure,C.applyTheme(Re),Be=!0}function ft(q,we){q.applyState(we),g&&!m&&(q.pointLight.intensity*=3)}function ne({keepCamera:q=!1,floorId:we=f.floors[0]?.id}={}){Le(),q||(w=we,b=x=null,k.clear()),Ee(),P.clear(),C&&(E.remove(C.sky,C.key,C.key.target,C.fill),C=null);let Re=ui[M]||ui.natural;T=new Vl(M,f.materials,p),C=Fp(E,Re,f.bounds,{lowQuality:p}),Ye(),F=new Map,L=new Map;for(let De=0;De<f.floors.length;De++){let nt=f.floors[De],ht=new Ct;ht.position.y=nt.elevation;let Vt=Ip(nt,T,{isGroundFloor:De===0,interiorCutHeight:nt.interiorWallHeight??null}),Yt=Dp(nt.furniture,T);ht.add(Vt.group,Yt.group);let Un=[];for(let Qt of nt.deviceAnchors||[]){if(Qt.kind!=="light")continue;let Ht=new Gl(Qt,nt.height,nt.rooms.find(bo=>bo.id===Qt.roomId)),Tn=k.get(Qt.id);Tn&&ft(Ht,Tn),ht.add(Ht.group),L.set(Qt.id,Ht),Un.push(Ht)}P.add(ht),F.set(nt.id,{floor:nt,group:ht,arch:Vt,furn:Yt,floorLights:Un})}F.has(w)||(w=f.floors[0]?.id),new Hn().setFromObject(P).getBoundingSphere(B),H=new Ct,H.visible=!1,P.add(H),le(),ae(),q?We():$e(),N(1,!0),Be=!0,je(3)}function ae(){let q=ce();if(q){for(let[we,Re]of F){Re.group.visible=Re.floor.elevation<=q.elevation+.001;for(let De of Re.floorLights)De.group.visible=we===q.id;Re.arch.setCutawayEnabled(v!=="top")}Be=!0}}function le(){if(!H||(Up(H),H.clear(),H.visible=!1,!x))return;let q=F.get(w);if(!q)return;let we=ui[M]||ui.natural,Re=new Yr({color:we.selectionColor});if(x.kind==="furniture"){let De=q.furn.byId.get(x.id);if(!De)return;let nt=De.userData.dimensions||{width:.8,depth:.8,height:.7},ht=.08,Vt=new Xs(new Ot(nt.width+ht,.04,nt.depth+ht)),Yt=new Hs(Vt,Re);Yt.position.set(De.position.x,q.floor.elevation+.03,De.position.z),Yt.rotation.y=De.rotation.y,H.add(Yt),H.visible=!0}else if(x.kind==="room"){let De=q.floor.rooms.find(Vt=>Vt.id===x.id);if(!De||De.polygon.length<3)return;let nt=De.polygon.map(([Vt,Yt])=>new D(Vt,q.floor.elevation+.03,Yt));nt.push(nt[0].clone());let ht=new $t().setFromPoints(nt);H.add(new qr(ht,Re)),H.visible=!0}}let ue=new D,ge=new D,Ze=new D,Pe=new D;function Ke(q,we){let Re=us(q),De=us(we);ue.set(-Math.sin(Re)*Math.cos(De),-Math.sin(De),-Math.cos(Re)*Math.cos(De)),ge.set(Math.cos(Re),0,-Math.sin(Re)),Ze.crossVectors(ge,ue)}function We(){let q=ce();if(!q)return;let we=q.elevation,Re=q.height,De=q.bounds,nt=g&&!m?.91:.76;if(b){let Ht=q.rooms.find(Tn=>Tn.id===b);Ht&&(De=Ht.bounds,nt=.78)}let ht=new Hn(new D(De.minX-.35,we-.15,De.minZ-.35),new D(De.maxX+.35,we+Re*.9,De.maxZ+.35)),Vt=ht.getCenter(new D);Ke(I.goal.az,I.goal.el);let Yt=Math.tan(us(y.fov/2))*nt,Un=Yt*y.aspect,Qt=2;for(let Ht=0;Ht<8;Ht++){Pe.set(Ht&1?ht.max.x:ht.min.x,Ht&2?ht.max.y:ht.min.y,Ht&4?ht.max.z:ht.min.z).sub(Vt);let Tn=Pe.dot(ue);Qt=Math.max(Qt,Math.abs(Pe.dot(ge))/Un-Tn,Math.abs(Pe.dot(Ze))/Yt-Tn)}I.goal.dist=Qt*I.zoom,I.goal.target.copy(Vt).add(I.pan)}function N(q,we=!1){let Re=we?1:1-Math.exp(-q*8),De=I.goal,nt=Math.abs(De.az-I.az)+Math.abs(De.el-I.el)+Math.abs(De.dist-I.dist)*2+I.target.distanceTo(De.target)*4;I.az+=(De.az-I.az)*Re,I.el+=(De.el-I.el)*Re,I.dist+=(De.dist-I.dist)*Re,I.target.lerp(De.target,Re),Ke(I.az,I.el);let ht=I.dist+Pe.copy(B.center).sub(I.target).dot(ue),Vt=hr((ht-B.radius)*.5,.2,8),Yt=Math.max(200,Math.ceil(I.dist/100)*200,ht+B.radius+1);(y.near!==Vt||y.far!==Yt)&&(y.near=Vt,y.far=Yt,y.updateProjectionMatrix()),y.position.copy(I.target).addScaledVector(ue,-I.dist),y.up.set(0,1,0),y.lookAt(I.target);let Un=us(I.az);if(v!=="top")for(let{arch:Ht}of F.values())Ht.setViewDirection(Math.sin(Un),Math.cos(Un),we,m?90:I.el);let Qt=ce();return C?.followAzimuth(Un,Qt?.elevation||0),(we||nt<=.002)&&(z===null||Math.abs(z-I.az)>.01)&&(Be=!0),nt>.002}function je(q=2){Y||(Ue=Math.max(Ue,q),pe&&!se&&(qe=performance.now(),se=requestAnimationFrame(R)))}function rt(){if(!(Y||Q)&&(Be&&(_.shadowMap.needsUpdate=!0,z=I.az,Be=!1),_.render(E,y),g)){let q=[];for(let we of F.get(w)?.floorLights||[])Pe.setFromMatrixPosition(we.group.matrixWorld).project(y),Math.abs(Pe.x)<=1&&Math.abs(Pe.y)<=1&&Math.abs(Pe.z)<=1&&q.push({id:we.anchor.id,x:(1+Pe.x)/2,y:(1-Pe.y)/2});u(q,I.az)}}function R(q){if(se=0,Y||!pe)return;let we=Math.min(.05,Math.max(.001,(q-qe)/1e3));qe=q;let Re=N(we,!1);for(let{arch:De}of F.values()){let nt=De.update(we);nt&&(Re=!0),nt==="stopped"&&(Be=!0)}(Re||Ue>0||Be)&&(rt(),Ue=Math.max(0,Ue-1)),pe&&(Re||Ue>0)&&(se=requestAnimationFrame(R))}function S(){if(Y||Q)return;let q=n.getBoundingClientRect(),we=Math.round(q.width),Re=Math.round(q.height);(!we||!Re||we!==K||Re!==$)&&Le(),!(!we||!Re)&&(Be=!0,K=we,$=Re,_.setPixelRatio(p?1:Math.min(window.devicePixelRatio||1,2)),_.setSize(we,Re,!1),y.aspect=we/Re,y.updateProjectionMatrix(),We(),N(1,!0),rt())}let V=new ao,G=new ye,J=new bn(new D(0,1,0),0),fe=new D,_e=J.clone();function j(q,we,Re){return Pe.set(q,(ce()?.elevation??0)+(we??0),Re).project(y),{x:(1+Pe.x)/2,y:(1-Pe.y)/2}}function ie(q,we,Re=0){return G.set(2*q-1,1-2*we),V.setFromCamera(G,y),_e.constant=-((ce()?.elevation??0)+Re),V.ray.intersectPlane(_e,Pe)?[Pe.x,Pe.z]:[NaN,NaN]}let he=null,be=null,me=new Map,xe=null;function Ve(){he=null,be&&(be.node.position.copy(be.original),be=null,le(),Be=!0,je(2)),n.style.cursor="grab"}function Le(){for(let q of me.keys())n.hasPointerCapture?.(q)&&n.releasePointerCapture(q);me.clear(),xe=null,Ve()}function tt(q){me.has(q.pointerId)&&Le()}function O(q){let we=n.getBoundingClientRect();G.set((q.clientX-we.left)/we.width*2-1,-((q.clientY-we.top)/we.height)*2+1),V.setFromCamera(G,y)}function Me(q){O(q);let we=F.get(w);if(!we)return null;let Re=[...m?[]:we.floorLights.map(nt=>nt.hit),...we.furn.group.children,...we.arch.roomMeshes],De=V.intersectObjects(Re,!0);for(let nt of De)if(!nt.object.userData?.isContactShadow&&nt.object.userData?.kind)return nt.object.userData;return null}let te=q=>{if(Y||Q)return;if(me.size>=2){Le();return}if(n.setPointerCapture?.(q.pointerId),me.set(q.pointerId,{x:q.clientX,y:q.clientY}),me.size===2){let[Re,De]=[...me.values()];xe={dist:Math.hypot(De.x-Re.x,De.y-Re.y)||1,zoom:I.zoom},Ve();return}if(m&&x?.kind==="furniture"&&q.button===0&&!q.shiftKey){let Re=Me(q);if(Re?.kind==="furniture"&&Re.id===x.id){let De=ce();if(J.constant=-(De?.elevation||0),O(q),V.ray.intersectPlane(J,fe)){let ht=F.get(w)?.furn.byId.get(x.id);if(ht){be={id:x.id,node:ht,original:ht.position.clone(),x:q.clientX,y:q.clientY,offsetX:ht.position.x-fe.x,offsetZ:ht.position.z-fe.z,moved:!1},n.style.cursor="move";return}}}}let we=q.button===1||q.button===2||q.shiftKey;he={x:q.clientX,y:q.clientY,az:I.goal.az,el:I.goal.el,panX:I.pan.x,panZ:I.pan.z,isPan:we,moved:!1}},Se=q=>{if(!me.has(q.pointerId))return;if(me.set(q.pointerId,{x:q.clientX,y:q.clientY}),xe&&me.size>=2){let[De,nt]=[...me.values()],ht=Math.hypot(nt.x-De.x,nt.y-De.y)||1;I.zoom=hr(xe.zoom*(xe.dist/ht),.35,2.2),We(),je();return}if(be){if(!be.moved&&Math.hypot(q.clientX-be.x,q.clientY-be.y)<=4)return;if(O(q),V.ray.intersectPlane(J,fe)){let De=Math.round((fe.x+be.offsetX)*20)/20,nt=Math.round((fe.z+be.offsetZ)*20)/20;be.node.position.x=De,be.node.position.z=nt,be.moved=!0,le(),Be=!0,je()}return}if(!he)return;let we=q.clientX-he.x,Re=q.clientY-he.y;if(!he.moved&&Math.hypot(we,Re)>4&&(he.moved=!0,n.style.cursor="grabbing"),!!he.moved){if(he.isPan||v==="top"){let De=I.dist*Math.tan(us(y.fov/2))*2/Math.max(1,$),nt=us(I.az);I.pan.x=he.panX-(Math.cos(nt)*we+Math.sin(nt)*Re)*De,I.pan.z=he.panZ-(-Math.sin(nt)*we+Math.cos(nt)*Re)*De}else I.goal.az=he.az-we*.38,I.goal.el=hr(he.el+Re*.3,10,88.5);We(),je()}},Te=q=>{if(!me.delete(q.pointerId))return;if(me.size<2&&(xe=null),be){let De=be;be=null,n.style.cursor="grab",De.moved&&!De.node.position.equals(De.original)&&l({id:De.id,position:[Math.round(De.node.position.x*100)/100,Math.round(De.node.position.z*100)/100]});return}if(!he)return;let we=he.moved||he.isPan||Math.hypot(q.clientX-he.x,q.clientY-he.y)>4;if(he=null,n.style.cursor="grab",we)return;let Re=Me(q);if(Re?.kind==="light"){h(Re.id);return}m&&(Re?.kind==="furniture"||Re?.kind==="room")?x={kind:Re.kind,id:Re.id}:x=null,le(),c(Re),je()},re=q=>{q.preventDefault(),I.zoom=hr(I.zoom*Math.exp(q.deltaY*.0012),.35,2.2),We(),je()},He=q=>q.preventDefault(),Oe=()=>{pe=!Y&&ee&&!document.hidden&&!Q,pe?je(2):Le()},xt=()=>{let q=pe;Oe(),!q&&pe&&S()},pt=q=>{q.preventDefault(),Q=!0,Oe(),Ee()},pn=()=>{Q=!1,Oe(),ne({keepCamera:!0}),S(),je(3)};n.style.cursor="grab",n.addEventListener("pointerdown",te),n.addEventListener("pointermove",Se),n.addEventListener("pointerup",Te),n.addEventListener("pointercancel",Le),n.addEventListener("lostpointercapture",tt),n.addEventListener("webglcontextlost",pt),n.addEventListener("webglcontextrestored",pn),n.addEventListener("wheel",re,{passive:!1}),n.addEventListener("contextmenu",He),typeof document<"u"&&document.addEventListener("visibilitychange",xt);let mn=null,ms=null;typeof ResizeObserver<"u"&&(mn=new ResizeObserver(()=>S()),mn.observe(n)),typeof IntersectionObserver<"u"&&(ms=new IntersectionObserver(([q])=>{ee=q.isIntersecting,xt()}),ms.observe(n));try{ne({floorId:t.floorId}),S()}catch(q){throw So(),q}return{project:j,unproject:ie,get plan(){return f},get theme(){return M},get viewMode(){return v},get floorId(){return w},get selected(){return x},setPlan(q,{keepCamera:we=q.id===f.id}={}){f=Pn(q),ne({keepCamera:we}),S()},setTheme(q){!ui[q]||q===M||(M=q,ne({keepCamera:!0}))},setLowQuality(q){p=!!q,_.setPixelRatio(p?1:Math.min(window.devicePixelRatio||1,2)),ne({keepCamera:!0})},setViewMode(q,{instant:we=!1}={}){Le(),v=q==="top"?"top":"isometric",$e(),ae(),we?(N(1,!0),rt()):je(4)},setFloor(q){!F.has(q)||q===w||(Le(),I.pan.set(0,0,0),w=q,b=null,x=null,ae(),le(),We(),d(q),je(4))},focusRoom(q){Le(),b=q||null,I.pan.set(0,0,0),We(),je(4)},setSelected(q){be&&(q?.kind!=="furniture"||q.id!==be.id)&&Le(),x=q,le(),je(2)},setEditable(q){let we=m!==!!q;if(we&&Le(),m=!!q,we&&g){Ye();for(let[Re,De]of L)k.has(Re)&&ft(De,k.get(Re));We(),N(1,!0)}je(2),!m&&x?.kind==="furniture"&&(x=null,le(),je(2))},setLightState(q,we){k.set(q,we);let Re=L.get(q);Re&&(ft(Re,we),je(2))},resetView(){Le(),b=null,$e(),je(4)},zoomBy(q){Y||!Number.isFinite(q)||q<=0||(Le(),I.zoom=hr(I.zoom/q,.35,2.2),We(),je())},setCamera({azimuth:q,elevation:we,zoom:Re}={},De=!0){Number.isFinite(q)&&(I.goal.az=q),Number.isFinite(we)&&(I.goal.el=hr(we,8,89.2)),Number.isFinite(Re)&&(I.zoom=hr(Re,.35,2.2)),We(),De?(N(1,!0),rt()):je(4)},renderSnapshot(q="image/png"){return N(1,!0),Be=!0,rt(),n.toDataURL(q)},resize:S,dispose:So};function So(){Y||(Y=!0,Le(),pe=!1,se&&cancelAnimationFrame(se),mn?.disconnect(),ms?.disconnect(),n.removeEventListener("pointerdown",te),n.removeEventListener("pointermove",Se),n.removeEventListener("pointerup",Te),n.removeEventListener("pointercancel",Le),n.removeEventListener("lostpointercapture",tt),n.removeEventListener("webglcontextlost",pt),n.removeEventListener("webglcontextrestored",pn),n.removeEventListener("wheel",re),n.removeEventListener("contextmenu",He),typeof document<"u"&&document.removeEventListener("visibilitychange",xt),Ee(),_.dispose())}}function ur(n,e){if(!n.floors?.length)throw new Error("Plan has no floors. Call add_floor first.");if(!e)return n.floors[0];let t=n.floors.find(i=>i.id===e);if(!t)throw new Error(`Unknown floorId "${e}". Available floors: ${n.floors.map(i=>i.id).join(", ")}`);return t}function fn(n,e){for(let t=0;t<n.floors.length;t++){let i=n.floors[t];if(i.id===e)return{kind:"floor",floor:i,floorIndex:t,item:i};for(let[r,s]of[["rooms","room"],["walls","wall"],["openings","opening"],["furniture","furniture"],["deviceAnchors","deviceAnchor"]]){let o=i[r]||[],a=o.findIndex(c=>c.id===e);if(a!==-1)return{kind:s,floor:i,floorIndex:t,list:o,index:a,item:o[a]}}}return null}function ds(n){return n.rooms||=[],n.walls||=[],n.openings||=[],n.furniture||=[],n.deviceAnchors||=[],n}function fs(n,e){let t=new Set([n.id]);for(let r of n.floors||[]){t.add(r.id);for(let s of["rooms","walls","openings","furniture","deviceAnchors"])for(let o of r[s]||[])t.add(o.id)}if(!t.has(e))return e;let i=2;for(;t.has(`${e}_${i}`);)i++;return`${e}_${i}`}function sb(n,e){if(!e||typeof e!="object"||typeof e.op!="string")throw new Error('Each operation must be an object with an "op" string.');switch(e.op){case"add_floor":{let t=e.id||fs(n,`floor_${(n.floors?.length||0)+1}`);if(fn(n,t))throw new Error(`Floor id "${t}" already exists.`);let i={id:t,name:e.name||`Floor ${(n.floors?.length||0)+1}`,levelIndex:e.levelIndex??(n.floors?.length||0),height:e.height??2.8,...e.interiorWallHeight!=null?{interiorWallHeight:e.interiorWallHeight}:{},...e.haFloorId?{haFloorId:e.haFloorId}:{},rooms:[],walls:[],openings:[],furniture:[],deviceAnchors:[]};return n.floors.push(i),{op:e.op,objectId:t}}case"add_room":{let t=ds(ur(n,e.floorId)),i=e.id||fs(n,e.type||"room");if(fn(n,i))throw new Error(`Object id "${i}" already exists.`);let r=Array.isArray(e.polygon)?e.polygon:Array.isArray(e.rect)?Yi(e.rect):null;if(!r||r.length<3)throw new Error(`add_room "${i}" requires polygon (at least 3 [x,z] points) or rect [x,z,w,d].`);let s={id:i,name:e.name||i,type:e.type||"other",polygon:r,floorMaterial:e.floorMaterial||"light_oak",wallMaterial:e.wallMaterial||"warm_white",...e.ceilingHeight!=null?{ceilingHeight:e.ceilingHeight}:{},...e.openSides?{openSides:e.openSides}:{},...e.haAreaId?{haAreaId:e.haAreaId}:{},...e.aliases?{aliases:e.aliases}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.estimated!=null?{estimated:e.estimated}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.rooms.push(s),{op:e.op,floorId:t.id,objectId:i}}case"update_room":{let t=fn(n,e.roomId||e.id);if(!t||t.kind!=="room")throw new Error(`Room "${e.roomId||e.id}" not found.`);let i=e.patch||e,r=t.item;for(let s of["name","type","floorMaterial","wallMaterial","ceilingHeight","openSides","haAreaId","aliases","confidence","estimated","uncertain","notes"])i[s]!==void 0&&(r[s]=i[s]);return Array.isArray(i.polygon)?r.polygon=i.polygon:Array.isArray(i.rect)&&(r.polygon=Yi(i.rect)),{op:e.op,floorId:t.floor.id,objectId:r.id}}case"expand_room":{let t=fn(n,e.roomId||e.id);if(!t||t.kind!=="room")throw new Error(`Room "${e.roomId||e.id}" not found.`);let i=t.item,r=e.direction,s=Number(e.delta??e.amount);if(!["east","west","north","south"].includes(r)||!Number.isFinite(s))throw new Error("expand_room requires direction (east|west|north|south) and numeric delta (meters).");let o=jn(i.polygon),a=.04,c=r==="east"?o.maxX:r==="west"?o.minX:r==="south"?o.maxZ:o.minZ,l=r==="east"||r==="west"?0:1,d=de(c+(r==="east"||r==="south"?1:-1)*s),u=f=>{if(Math.abs(f[l]-c)<=a){let g=[...f];return g[l]=d,g}return f};if(i.polygon=i.polygon.map(u),e.adjustAdjacent!==!1){for(let f of t.floor.rooms){if(f.id===i.id)continue;let g=jn(f.polygon);(l===0?Math.min(o.maxZ,g.maxZ)-Math.max(o.minZ,g.minZ)>.05:Math.min(o.maxX,g.maxX)-Math.max(o.minX,g.minX)>.05)&&(f.polygon=f.polygon.map(p=>{let m=p[1-l];if((l===0?m>=o.minZ-a&&m<=o.maxZ+a:m>=o.minX-a&&m<=o.maxX+a)&&Math.abs(p[l]-c)<=a){let y=[...p];return y[l]=d,y}return p}))}for(let f of t.floor.openings||[])Array.isArray(f.from)&&Array.isArray(f.to)&&Math.abs(f.from[l]-c)<=a&&Math.abs(f.to[l]-c)<=a&&(f.from=[...f.from],f.to=[...f.to],f.from[l]=d,f.to[l]=d,delete f.wallId,delete f.offset)}return{op:e.op,floorId:t.floor.id,objectId:i.id,direction:r,delta:s,newEdge:d}}case"add_wall":{let t=ds(ur(n,e.floorId)),i=e.id||fs(n,"wall");if(fn(n,i))throw new Error(`Wall id "${i}" already exists.`);if(!Array.isArray(e.start)||!Array.isArray(e.end))throw new Error(`add_wall "${i}" requires start [x,z] and end [x,z].`);let r={id:i,start:e.start,end:e.end,thickness:e.thickness??(e.kind==="exterior"?.2:e.kind==="load_bearing"?.24:.12),...e.height!=null?{height:e.height}:{},kind:e.kind||"partition",material:e.material||"warm_white",...e.rooms?{rooms:e.rooms}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.walls.push(r),{op:e.op,floorId:t.id,objectId:i}}case"update_wall":{let t=fn(n,e.wallId||e.id),i=e.patch||e;if(t&&t.kind==="wall"){let s=t.item;for(let o of["start","end","thickness","height","kind","material","rooms","confidence","estimated","uncertain","notes"])i[o]!==void 0&&(s[o]=i[o]);return{op:e.op,floorId:t.floor.id,objectId:s.id}}let r=Pn(n);for(let s=0;s<r.floors.length;s++){let o=r.floors[s].walls.find(a=>a.id===(e.wallId||e.id));if(o){let a=ds(n.floors[s]),c={id:o.id,start:i.start||o.start,end:i.end||o.end,thickness:i.thickness??o.thickness,height:i.height??o.height,kind:i.kind??o.kind,material:i.material??o.material,rooms:o.rooms,...i.confidence!=null?{confidence:i.confidence}:{},...i.uncertain!=null?{uncertain:i.uncertain}:{},...i.notes!=null?{notes:i.notes}:{}};return a.walls.push(c),{op:e.op,floorId:a.id,objectId:c.id}}}throw new Error(`Wall "${e.wallId||e.id}" not found.`)}case"add_door":case"add_window":case"add_opening":{let t=ds(ur(n,e.floorId)),i=e.op==="add_door"?"door":e.op==="add_window"?"window":e.kind||"opening",r=e.id||fs(n,i);if(fn(n,r))throw new Error(`Opening id "${r}" already exists.`);let s={id:r,kind:i,subtype:e.subtype||(i==="door"?"single":i==="window"?"standard":"open_passage"),...e.wallId?{wallId:e.wallId}:{},...e.offset!=null?{offset:e.offset}:{},...e.width!=null?{width:e.width}:{},...e.from?{from:e.from}:{},...e.to?{to:e.to}:{},...e.sillHeight!=null?{sillHeight:e.sillHeight}:{},...e.height!=null?{height:e.height}:{},...e.swing?{swing:e.swing}:{},...e.bayDepth!=null?{bayDepth:e.bayDepth}:{},...e.material?{material:e.material}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.estimated!=null?{estimated:e.estimated}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.openings.push(s),{op:e.op,floorId:t.id,objectId:r}}case"update_opening":{let t=fn(n,e.openingId||e.id);if(!t||t.kind!=="opening")throw new Error(`Opening "${e.openingId||e.id}" not found.`);let i=e.patch||e,r=t.item;for(let s of["kind","subtype","wallId","offset","width","from","to","sillHeight","height","swing","bayDepth","material","confidence","estimated","uncertain","notes"])i[s]!==void 0&&(r[s]=i[s]);return{op:e.op,floorId:t.floor.id,objectId:r.id}}case"add_furniture":{let t=ds(ur(n,e.floorId)),i=On(e.type)||e.type,r=Jn(i),s=e.id||fs(n,i||"furniture");if(fn(n,s))throw new Error(`Furniture id "${s}" already exists.`);if(!Array.isArray(e.position)||e.position.length!==2)throw new Error(`add_furniture "${s}" requires position: [x, z].`);let o={id:s,type:i,...e.subtype?{subtype:e.subtype}:r?.subtypes?.[0]?{subtype:r.subtypes[0]}:{},...e.name?{name:e.name}:{},...e.roomId?{roomId:e.roomId}:{},position:[de(e.position[0]),de(e.position[1])],...e.elevation!=null?{elevation:e.elevation}:{},rotation:e.rotation??0,dimensions:{width:e.dimensions?.width??e.width??r?.dimensions.width??.8,depth:e.dimensions?.depth??e.depth??r?.dimensions.depth??.6,height:e.dimensions?.height??e.height??r?.dimensions.height??.75},...e.material?{material:e.material}:{},...e.color?{color:e.color}:{},...e.deviceAnchorId?{deviceAnchorId:e.deviceAnchorId}:{},...e.tags?{tags:e.tags}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.estimated!=null?{estimated:e.estimated}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.furniture.push(o),{op:e.op,floorId:t.id,objectId:s}}case"move_furniture":{let t=fn(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);if(Array.isArray(e.position)&&e.position.length===2)t.item.position=[de(e.position[0]),de(e.position[1])];else if(Array.isArray(e.delta)&&e.delta.length===2)t.item.position=[de(t.item.position[0]+e.delta[0]),de(t.item.position[1]+e.delta[1])];else throw new Error("move_furniture requires position [x,z] or delta [dx,dz].");return e.elevation!=null&&(t.item.elevation=e.elevation),e.roomId!==void 0&&(t.item.roomId=e.roomId),{op:e.op,floorId:t.floor.id,objectId:t.item.id,position:t.item.position}}case"resize_furniture":{let t=fn(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);t.item.dimensions||={};let i=e.dimensions||e;for(let r of["width","depth","height"])Number.isFinite(i[r])&&(t.item.dimensions[r]=de(i[r]));return{op:e.op,floorId:t.floor.id,objectId:t.item.id,dimensions:t.item.dimensions}}case"rotate_furniture":{let t=fn(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);if(Number.isFinite(e.rotation))t.item.rotation=(e.rotation%360+360)%360;else if(Number.isFinite(e.delta))t.item.rotation=(((t.item.rotation||0)+e.delta)%360+360)%360;else throw new Error("rotate_furniture requires numeric rotation or delta (degrees).");return{op:e.op,floorId:t.floor.id,objectId:t.item.id,rotation:t.item.rotation}}case"update_furniture":{let t=fn(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);let i=e.patch||e;for(let r of["type","subtype","name","roomId","position","elevation","rotation","dimensions","material","color","deviceAnchorId","tags","confidence","estimated","uncertain","notes"])i[r]!==void 0&&(t.item[r]=i[r]);return{op:e.op,floorId:t.floor.id,objectId:t.item.id}}case"clear_furniture":{let t=0,i=e.floorId?[ur(n,e.floorId)]:n.floors;for(let r of i){let s=(r.furniture||[]).length;r.furniture=(r.furniture||[]).filter(o=>e.roomId&&o.roomId!==e.roomId?!0:e.decorativeOnly?!(su.has(o.type)||Array.isArray(o.tags)&&o.tags.includes("decorative")):!!(Array.isArray(e.types)&&e.types.length&&!e.types.includes(o.type))),t+=s-r.furniture.length}return{op:e.op,removedCount:t}}case"add_device_anchor":{let t=ds(ur(n,e.floorId)),i=e.id||fs(n,`${e.roomId||"dev"}_${e.kind||"light"}`);if(fn(n,i))throw new Error(`DeviceAnchor id "${i}" already exists.`);let r={id:i,name:e.name||i,kind:e.kind||"light",subtype:e.subtype||(e.kind==="light"?"ceiling":"standard"),roomId:e.roomId,position:e.position,...e.elevation!=null?{elevation:e.elevation}:{},...e.rotation!=null?{rotation:e.rotation}:{},...e.length!=null?{length:e.length}:{},...e.capabilities?{capabilities:e.capabilities}:{},...e.suggestedHaEntityId?{suggestedHaEntityId:e.suggestedHaEntityId}:{},...e.notes?{notes:e.notes}:{}};return t.deviceAnchors.push(r),{op:e.op,floorId:t.id,objectId:i}}case"set_floor_material":{if(!e.material)throw new Error("set_floor_material requires material id.");let t=0,i=e.floorId?[ur(n,e.floorId)]:n.floors;for(let r of i)for(let s of r.rooms||[])e.roomId&&s.id!==e.roomId||Array.isArray(e.roomTypes)&&e.roomTypes.length&&!e.roomTypes.includes(s.type)||(s.floorMaterial=e.material,t++);return{op:e.op,updatedRooms:t,material:e.material}}case"set_theme":return n.theme=e.theme,{op:e.op,theme:e.theme};case"calibrate_scale":{let t=Number(e.factor),i=e.description||"Manual scale calibration";if(!Number.isFinite(t)&&e.wallId&&Number.isFinite(e.realLengthMeters)){let s=Pn(n),o=null;for(let a of s.floors)if(o=a.walls.find(c=>c.id===e.wallId),o)break;if(!o||o.length<=.01)throw new Error(`Wall "${e.wallId}" not found for calibration.`);t=e.realLengthMeters/o.length,i=`Wall ${e.wallId} calibrated to ${e.realLengthMeters}m`}else!Number.isFinite(t)&&Number.isFinite(e.currentLengthMeters)&&Number.isFinite(e.realLengthMeters)&&(t=e.realLengthMeters/e.currentLengthMeters);if(!Number.isFinite(t)||t<=.05||t>20)throw new Error(`Invalid scale calibration factor: ${t}.`);let r=[0,0];for(let s of n.floors){for(let o of s.rooms||[])o.polygon=o.polygon.map(a=>Ri(a,t,r));for(let o of s.walls||[])o.start=Ri(o.start,t,r),o.end=Ri(o.end,t,r);for(let o of s.openings||[])Array.isArray(o.from)&&(o.from=Ri(o.from,t,r)),Array.isArray(o.to)&&(o.to=Ri(o.to,t,r)),Number.isFinite(o.offset)&&(o.offset=de(o.offset*t)),Number.isFinite(o.width)&&(o.width=de(o.width*t));for(let o of s.furniture||[])o.position=Ri(o.position,t,r);for(let o of s.deviceAnchors||[])o.position=Ri(o.position,t,r)}return n.metadata={...n.metadata||{},scaleCalibrated:!0,estimatedDimensions:!1,scaleReference:{description:i,...e.wallId?{wallId:e.wallId}:{},...Number.isFinite(e.realLengthMeters)?{measuredMeters:e.realLengthMeters}:{}}},{op:e.op,factor:de(t,5)}}case"remove_object":{let t=e.objectId||e.id,i=fn(n,t);if(!i)throw new Error(`Object "${t}" not found.`);if(i.kind==="floor"){if(n.floors.length<=1)throw new Error("Cannot remove the only floor in the plan.");n.floors.splice(i.floorIndex,1)}else i.list.splice(i.index,1);return{op:e.op,removedKind:i.kind,objectId:t}}default:throw new Error(`Unsupported operation "${e.op}".`)}}function Bp(n,e,t={}){let{dryRun:i=!1,expectedRevision:r=null,strictValidation:s=!1}=t,o=n?.metadata?.revision??0;if(r!=null&&o!==r)return{ok:!1,error:{code:"REVISION_CONFLICT",message:`Expected revision ${r}, but current revision is ${o}.`,suggestion:"Fetch the latest plan with get_plan or get_plan_summary and retry with the updated revision."},currentRevision:o};if(!Array.isArray(e)||e.length===0)return{ok:!1,error:{code:"EMPTY_OPERATIONS",message:"operations must be a non-empty array.",suggestion:"Provide one or more modeling operations."}};let a=structuredClone(n),c=[];try{for(let h=0;h<e.length;h++)c.push(sb(a,e[h]))}catch(h){return{ok:!1,rolledBack:!0,failedOperationIndex:c.length,error:{code:"OPERATION_FAILED",message:h.message,suggestion:"Inspect the failing operation parameters and retry; no partial changes were applied."}}}let l=vn(a);return s&&!l.valid?{ok:!1,rolledBack:!0,error:{code:"VALIDATION_FAILED",message:`Transaction produced ${l.errorCount} validation error(s).`,suggestion:"Fix the reported validation issues or run with strictValidation: false on a draft and call repair_plan."},validation:l}:(i||(a.metadata={...a.metadata||{},revision:o+1,updatedAt:new Date().toISOString()}),{ok:!0,dryRun:i,revision:i?o:a.metadata.revision,appliedCount:c.length,results:c,plan:a,validation:l})}function kp(n,e={}){let t=structuredClone(n),i=[],r=e.snapTolerance??.03;t.schemaVersion||(t.schemaVersion="1.0",i.push({action:"set_schema_version",detail:`Set schemaVersion to "${"1.0"}".`})),t.units||(t.units="m",i.push({action:"set_units",detail:'Set units to "m".'})),t.id||(t.id="home",i.push({action:"set_id",detail:'Assigned default home id "home".'}));let s=new Set,o=(c,l)=>{let h=typeof c.id=="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/.test(c.id)?c.id:l;if(!s.has(h)){s.add(h),c.id!==h&&(i.push({action:"fix_id",from:c.id,to:h}),c.id=h);return}let d=2;for(;s.has(`${h}_${d}`);)d++;let u=`${h}_${d}`;s.add(u),i.push({action:"deduplicate_id",from:c.id,to:u}),c.id=u};for(let c=0;c<(t.floors||[]).length;c++){let l=t.floors[c];o(l,`floor_${c+1}`),(!Number.isFinite(l.height)||l.height<1.5||l.height>10)&&(l.height=2.8,i.push({action:"fix_floor_height",objectId:l.id,detail:"Reset invalid floor height to 2.8m."})),l.rooms=Array.isArray(l.rooms)?l.rooms:[],l.walls=Array.isArray(l.walls)?l.walls:[],l.openings=Array.isArray(l.openings)?l.openings:[],l.furniture=Array.isArray(l.furniture)?l.furniture:[],l.deviceAnchors=Array.isArray(l.deviceAnchors)?l.deviceAnchors:[];let h=[],d=[],u=(_,p)=>{for(let E of p)if(Math.abs(_-E)<=r)return E;let m=de(_,3);return p.push(m),m};for(let _=0;_<l.rooms.length;_++){let p=l.rooms[_];if(o(p,`room_${_+1}`),p.name||(p.name=p.id,i.push({action:"set_room_name",objectId:p.id})),Array.isArray(p.polygon)&&p.polygon.length>=3){let m=JSON.stringify(p.polygon),y=_s(p.polygon).map(([v,w])=>[u(v,h),u(w,d)]),M=Eo(y);JSON.stringify(M)!==m&&(p.polygon=M,i.push({action:"normalize_polygon",objectId:p.id,detail:"Cleaned duplicate vertices, snapped micro-gaps (<=3cm), and normalized winding."}))}}for(let _=0;_<l.walls.length;_++)o(l.walls[_],`wall_${_+1}`);let f=Pn(t).floors[c];for(let _=0;_<l.openings.length;_++){let p=l.openings[_];o(p,`${p.kind||"opening"}_${_+1}`);let m=p.wallId?f.walls.find(E=>E.id===p.wallId):null;if(!m&&Array.isArray(p.from)&&Array.isArray(p.to)){let E=[(p.from[0]+p.to[0])/2,(p.from[1]+p.to[1])/2],y=null,M=.35;for(let v of f.walls){let w=Rn(E,v.start,v.end);w.distance<M&&(M=w.distance,y=v)}if(y){m=y;let v=Rn(p.from,y.start,y.end),w=Rn(p.to,y.start,y.end),b=Math.min(v.along,w.along),x=Math.max(v.along,w.along),T=(y.end[0]-y.start[0])/y.length,C=(y.end[1]-y.start[1])/y.length;p.wallId=y.id,p.offset=de(Math.max(0,b)),p.width=de(Math.max(.4,Math.min(y.length-p.offset,x-b||an(p.from,p.to)))),p.from=[de(y.start[0]+T*p.offset),de(y.start[1]+C*p.offset)],p.to=[de(y.start[0]+T*(p.offset+p.width)),de(y.start[1]+C*(p.offset+p.width))],i.push({action:"snap_opening_to_wall",objectId:p.id,wallId:y.id})}}if(m){let E=p.sillHeight??(p.kind==="window"?.85:0),y=p.height??(p.kind==="window"?1.4:2.1);if(E+y>m.height){let M=de(Math.max(.4,m.height-E-.05));p.height=M,i.push({action:"clamp_opening_height",objectId:p.id,height:M})}if(Number.isFinite(p.offset)&&Number.isFinite(p.width)&&p.offset+p.width>m.length){p.offset=de(Math.max(0,Math.min(p.offset,m.length-.4))),p.width=de(Math.max(.4,Math.min(p.width,m.length-p.offset)));let M=(m.end[0]-m.start[0])/m.length,v=(m.end[1]-m.start[1])/m.length;p.from=[de(m.start[0]+M*p.offset),de(m.start[1]+v*p.offset)],p.to=[de(m.start[0]+M*(p.offset+p.width)),de(m.start[1]+v*(p.offset+p.width))],i.push({action:"clamp_opening_width",objectId:p.id,offset:p.offset,width:p.width})}}}let g=new Map(l.rooms.map(_=>[_.id,_]));for(let _=0;_<l.furniture.length;_++){let p=l.furniture[_];if(o(p,`furn_${_+1}`),!Array.isArray(p.position))continue;let m=p.roomId?g.get(p.roomId):null;if(m||(m=l.rooms.find(E=>Gt(p.position,E.polygon,!0,.05)),m&&(p.roomId=m.id,i.push({action:"assign_furniture_room",objectId:p.id,roomId:m.id}))),!m&&l.rooms.length&&(m=l.rooms.reduce((E,y)=>an(p.position,di(y.polygon))<an(p.position,di(E.polygon))?y:E),p.roomId=m.id,i.push({action:"assign_nearest_room",objectId:p.id,roomId:m.id})),m&&!Gt(p.position,m.polygon,!0,.05)){let E=hu(p.position,m.polygon,.25);i.push({action:"nudge_furniture_inside",objectId:p.id,from:p.position,to:E}),p.position=E}}for(let _=0;_<l.deviceAnchors.length;_++)o(l.deviceAnchors[_],`anchor_${_+1}`)}let a=vn(t);return{plan:t,repairs:i,repairCount:i.length,validation:a}}var zp=50,Wl=class{constructor(e,{onChange:t=()=>{}}={}){this.plan=structuredClone(e),this.undoStack=[],this.redoStack=[],this.selected=null,this.onChange=t,this.validation=vn(this.plan)}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}setPlan(e,{resetHistory:t=!0,keepCamera:i=!1}={}){this.plan=structuredClone(e),t&&(this.undoStack=[],this.redoStack=[]),this.selected=null,this.validation=vn(this.plan),this._emit("load",i)}select(e){this.selected=e?{kind:e.kind,id:e.id}:null,this._emit("select")}dispatch(e){let t=Array.isArray(e)?e:[e],i=Bp(this.plan,t,{strictValidation:!1});return i.ok&&(this.undoStack.push(structuredClone(this.plan)),this.undoStack.length>zp&&this.undoStack.shift(),this.redoStack=[],this.plan=i.plan,this.validation=i.validation,this._emit("mutate")),i}renameRoom(e,t){return this.dispatch({op:"update_room",roomId:e,name:t})}setRoomMaterial(e,t){return this.dispatch({op:"set_floor_material",roomId:e,material:t})}setAllFloorMaterial(e){return this.dispatch({op:"set_floor_material",material:e})}moveFurniture(e,t){return this.dispatch({op:"move_furniture",furnitureId:e,position:t})}resizeFurniture(e,t){return this.dispatch({op:"resize_furniture",furnitureId:e,dimensions:t})}rotateFurniture(e,{rotation:t,delta:i}){return this.dispatch({op:"rotate_furniture",furnitureId:e,...t!=null?{rotation:t}:{delta:i}})}deleteSelected(){return this.selected?this.dispatch({op:"remove_object",objectId:this.selected.id}):{ok:!1,error:{code:"NO_SELECTION",message:"Nothing selected."}}}calibrateScale({wallId:e,realLengthMeters:t,factor:i}){return this.dispatch({op:"calibrate_scale",wallId:e,realLengthMeters:t,factor:i})}repair(){let e=structuredClone(this.plan),t=kp(this.plan);return t.repairCount>0&&(this.undoStack.push(e),this.undoStack.length>zp&&this.undoStack.shift(),this.redoStack=[],this.plan=t.plan,this.validation=t.validation,this._emit("mutate")),t}undo(){return this.undoStack.length?(this.redoStack.push(structuredClone(this.plan)),this.plan=this.undoStack.pop(),this.validation=vn(this.plan),this._emit("undo"),!0):!1}redo(){return this.redoStack.length?(this.undoStack.push(structuredClone(this.plan)),this.plan=this.redoStack.pop(),this.validation=vn(this.plan),this._emit("redo"),!0):!1}findSelectedObject(){if(!this.selected)return null;for(let e of this.plan.floors||[])if(this.selected.kind==="room"){let t=(e.rooms||[]).find(i=>i.id===this.selected.id);if(t)return{kind:"room",floorId:e.id,object:t}}else if(this.selected.kind==="furniture"){let t=(e.furniture||[]).find(i=>i.id===this.selected.id);if(t)return{kind:"furniture",floorId:e.id,object:t}}return null}_emit(e,t=!1){this.selected&&!this.findSelectedObject()&&(this.selected=null),this.onChange({reason:e,keepCamera:t,plan:this.plan,selected:this.selected,validation:this.validation,canUndo:this.canUndo,canRedo:this.canRedo})}};function Vp(n,e,t){let i={};for(let h of["fx","fz","fw","fd","fh","frot"]){let d=t.querySelector("#"+h),u=d.valueAsNumber;if(!Number.isFinite(u)||["fw","fd","fh"].includes(h)&&u<=0){d.focus(),d.setCustomValidity("\u8BF7\u8F93\u5165\u6709\u6548\u6570\u503C\uFF0C\u5C3A\u5BF8\u987B\u5927\u4E8E 0 / Enter a number and use positive dimensions."),d.reportValidity(),d.setCustomValidity("");return}i[h]=u}let{fx:r,fz:s,fw:o,fd:a,fh:c,frot:l}=i;return n.dispatch([{op:"move_furniture",furnitureId:e,position:[r,s]},{op:"resize_furniture",furnitureId:e,dimensions:{width:o,depth:a,height:c}},{op:"rotate_furniture",furnitureId:e,rotation:l}])}var Jh={schemaVersion:"1.0",id:"southlight",name:"\u5357\u7A97",units:"m",theme:"natural",camera:{azimuth:24,elevation:49,mode:"isometric"},metadata:{source:"Arvol | Southlight | fictional apartment",estimatedDimensions:!0},floors:[{id:"home",name:"\u4E00\u5C42",height:2.8,interiorWallHeight:2.3,rooms:[{id:"lounge",name:"\u5BA2\u5385",aliases:["Lounge"],type:"living_room",polygon:[[0,2.4],[5,2.4],[5,6.6],[0,6.6]],floorMaterial:"light_oak"},{id:"dining",name:"\u9910\u5385",aliases:["Dining"],type:"dining_room",polygon:[[2.5,0],[5,0],[5,2.4],[2.5,2.4]],floorMaterial:"light_oak"},{id:"kitchen",name:"\u53A8\u623F",aliases:["Kitchen"],type:"open_kitchen",polygon:[[0,0],[2.5,0],[2.5,2.4],[0,2.4]],floorMaterial:"terrazzo"},{id:"office",name:"\u4E66\u623F",aliases:["Study"],type:"study",polygon:[[7.1,0],[10,0],[10,2.4],[7.1,2.4]],floorMaterial:"oak"},{id:"sleep",name:"\u5367\u5BA4",aliases:["Bedroom"],type:"bedroom",polygon:[[5,3.5],[10,3.5],[10,6.6],[5,6.6]],floorMaterial:"oak",wallMaterial:"soft_greige"},{id:"bath",name:"\u536B\u6D74",aliases:["Bathroom"],type:"bathroom",polygon:[[5,0],[7.1,0],[7.1,2.4],[5,2.4]],floorMaterial:"stone",wallMaterial:"ceramic_tile"},{id:"foyer",name:"\u7384\u5173",aliases:["Entry"],type:"entryway",polygon:[[5,2.4],[10,2.4],[10,3.5],[5,3.5]],floorMaterial:"light_oak"},{id:"terrace",name:"\u9633\u53F0",aliases:["Balcony"],type:"balcony",polygon:[[0,6.6],[5,6.6],[5,7.8],[0,7.8]],floorMaterial:"decking"}],walls:[{id:"kitchen_dining",kind:"open",start:[2.5,0],end:[2.5,2.4]},{id:"kitchen_lounge",kind:"open",start:[0,2.4],end:[2.5,2.4]},{id:"dining_lounge",kind:"open",start:[2.5,2.4],end:[5,2.4]},{id:"foyer_lounge",kind:"open",start:[5,2.4],end:[5,3.5]},{id:"rail_west",kind:"railing",height:1.1,start:[0,6.6],end:[0,7.8]},{id:"rail_south",kind:"railing",height:1.1,start:[0,7.8],end:[5,7.8]},{id:"rail_east",kind:"railing",height:1.1,start:[5,7.8],end:[5,6.6]}],openings:[{id:"entry_door",kind:"door",subtype:"single",from:[10,2.5],to:[10,3.4],height:2.2},{id:"bath_door",kind:"door",subtype:"single",from:[5.62,2.4],to:[6.46,2.4],height:2.15},{id:"office_door",kind:"door",subtype:"sliding",from:[7.65,2.4],to:[9.5,2.4],height:2.2},{id:"sleep_door",kind:"door",subtype:"single",from:[6.03,3.5],to:[6.93,3.5],height:2.15},{id:"terrace_door",kind:"door",subtype:"balcony_sliding",from:[.42,6.6],to:[4.6,6.6],height:2.25},{id:"dining_window",kind:"window",subtype:"floor_to_ceiling",from:[2.73,0],to:[4.72,0],sillHeight:.12,height:2.38},{id:"kitchen_window",kind:"window",subtype:"standard",from:[0,.84],to:[0,2.13],sillHeight:1.1,height:1.25},{id:"bath_window",kind:"window",subtype:"fixed",from:[5.37,0],to:[6.18,0],sillHeight:1.52,height:.78},{id:"office_window",kind:"window",subtype:"standard",from:[7.71,0],to:[9.62,0],sillHeight:.83,height:1.62},{id:"sleep_window",kind:"window",subtype:"bay",from:[6.02,6.6],to:[8.54,6.6],sillHeight:.46,height:1.94,bayDepth:.46}],furniture:[{id:"woven",type:"rug",roomId:"lounge",position:[2.07,4.68],dimensions:{width:2.24,depth:2.82,height:.016},color:"#b8ae9e"},{id:"linen_sofa",type:"sofa",roomId:"lounge",position:[3.31,4.73],rotation:-90,color:"#ded7c8"},{id:"low_table",type:"coffee_table",subtype:"round",roomId:"lounge",position:[2.02,4.8],dimensions:{width:.85,depth:.85,height:.34},color:"#79543a"},{id:"reading_chair",type:"armchair",roomId:"lounge",position:[1.12,3.25],rotation:38,color:"#9a6244"},{id:"console",type:"tv_stand",subtype:"floating",roomId:"lounge",position:[.35,4.86],rotation:90,color:"#846247"},{id:"screen",type:"tv",roomId:"lounge",position:[.16,4.86],rotation:90,elevation:.82},{id:"table",type:"dining_set",subtype:"4_seat",roomId:"dining",position:[3.69,1.25],dimensions:{width:1.47,depth:1.68,height:.8}},{id:"cold",type:"fridge",roomId:"kitchen",position:[.49,.48],color:"#77746e"},{id:"worktop",type:"kitchen_cabinet",subtype:"with_upper",roomId:"kitchen",position:[1.69,.43],dimensions:{width:1.54,depth:.62,height:.88}},{id:"sink",type:"sink",roomId:"kitchen",position:[.43,1.36],rotation:90},{id:"hob",type:"stove",roomId:"kitchen",position:[.43,2.07],rotation:90,dimensions:{width:.59,depth:.59,height:.88}},{id:"workdesk",type:"desk",roomId:"office",position:[8.77,.5],dimensions:{width:1.87,depth:.68,height:.76}},{id:"desk_chair",type:"chair",roomId:"office",position:[8.69,1.2],rotation:180,color:"#47433d"},{id:"library",type:"bookshelf",roomId:"office",position:[7.37,1.07],rotation:90,dimensions:{width:1.81,depth:.34,height:2.13}},{id:"bed",type:"double_bed",roomId:"sleep",position:[8.82,5.05],rotation:-90,color:"#d7cfbe"},{id:"stand_left",type:"nightstand",roomId:"sleep",position:[9.63,3.86],rotation:-90},{id:"stand_right",type:"nightstand",roomId:"sleep",position:[9.63,6.24],rotation:-90},{id:"closet",type:"wardrobe",subtype:"sliding",roomId:"sleep",position:[5.39,5.06],rotation:90,dimensions:{width:2.78,depth:.6,height:2.3}},{id:"basin",type:"vanity",roomId:"bath",position:[5.34,1.42],rotation:90},{id:"wc",type:"toilet",roomId:"bath",position:[5.76,.44]},{id:"shower",type:"shower",roomId:"bath",position:[6.52,.61],rotation:180},{id:"bench",type:"sideboard",roomId:"terrace",position:[4.61,7.2],rotation:-90,dimensions:{width:.91,depth:.46,height:.47}}],deviceAnchors:[{id:"lounge.glow",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"lounge",position:[2.02,4.8],elevation:2.18},{id:"dining.glow",name:"\u9910\u684C\u540A\u706F",kind:"light",subtype:"pendant",roomId:"dining",position:[3.69,1.25],elevation:1.93},{id:"kitchen.spots",name:"\u53A8\u623F\u5C04\u706F",kind:"light",subtype:"spots",roomId:"kitchen",position:[1.34,1.39],elevation:2.68},{id:"office.glow",name:"\u4E66\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"office",position:[8.68,1.29],elevation:2.68},{id:"sleep.cove",name:"\u5E8A\u5934\u706F\u5E26",kind:"light",subtype:"strip",roomId:"sleep",position:[9.77,5.05],rotation:90,length:2.38,elevation:1.23},{id:"bath.spots",name:"\u536B\u6D74\u706F",kind:"light",subtype:"spots",roomId:"bath",position:[6.1,1.44],elevation:2.58},{id:"foyer.spots",name:"\u7384\u5173\u706F",kind:"light",subtype:"spots",roomId:"foyer",position:[8.31,2.95],elevation:2.61}]}]};var dr=Jh.id,ab={"lounge.glow":"Lounge light","dining.glow":"Dining light","kitchen.spots":"Kitchen","office.glow":"Study light","sleep.cove":"Bedside","bath.spots":"Bathroom","foyer.spots":"Entry light"};function Kh(n){let e=structuredClone(Jh);if(!n){e.name="Southlight";let[t]=e.floors;t.name="Main floor";for(let i of t.rooms){let r=i.name;i.name=i.aliases[0],i.aliases=[r]}for(let i of t.deviceAnchors)i.name=ab[i.id]}return e}var TA="template:"+dr,Xl=[{id:dr,zh:"\u5357\u7A97\uFF0872 m\xB2\uFF09",en:"Southlight (72 m\xB2)",create:Kh}];function jh(n,e){if(n!==dr)throw Error("Unknown sample: "+n);return Kh(e)}async function Hp(){let n=new URLSearchParams(location.search),e=n.get("plan")||dr,t=gs.includes(n.get("theme"))?n.get("theme"):"natural",i=n.get("view")==="top"?"top":"isometric",r=n.get("lowQuality")==="1",s=document.getElementById("stage"),o=document.getElementById("sampleSelect"),a=document.getElementById("floorSelect"),c=document.getElementById("roomChips"),l=document.getElementById("inspector"),h=document.getElementById("validationPanel"),d=document.getElementById("statsPanel"),u=document.getElementById("fileInput"),f=document.getElementById("undoBtn"),g=document.getElementById("redoBtn"),_=document.getElementById("repairBtn"),p=document.getElementById("viewIsoBtn"),m=document.getElementById("viewTopBtn"),E=document.getElementById("lowQBtn"),y=document.getElementById("webglFallback"),M=/^zh/i.test(navigator.language);for(let I of Xl)o.add(new Option(M?I.zh:I.en,I.id));o.value=Xl.some(I=>I.id===e)?e:dr;let v=jh(o.value,M),w=null,b=t,x=i,T=r;document.body.dataset.theme=b;let C=new Wl(v,{onChange:({reason:I,plan:K,selected:$})=>{w&&(I==="mutate"||I==="undo"||I==="redo"||I==="load")&&w.setPlan(K,{keepCamera:I!=="load"}),w&&w.setSelected($),F()}});try{w=Op(s,C.plan,{theme:b,viewMode:x,lowQuality:T,preserveDrawingBuffer:!0,editable:!0,onPick:I=>{I?.kind==="room"||I?.kind==="furniture"?C.select({kind:I.kind,id:I.id}):C.select(null)},onMoveFurniture:({id:I,position:K})=>{C.moveFurniture(I,K)},onFloorChange:()=>C.select(null)})}catch(I){console.warn("WebGL unavailable:",I),y&&(y.hidden=!1)}function P(I){b=I,document.body.dataset.theme=I,w?.setTheme(I),document.querySelectorAll("[data-theme-btn]").forEach(K=>{K.classList.toggle("active",K.dataset.themeBtn===I)})}function B(I,K=!1){x=I,w?.setViewMode(I,{instant:K}),p.classList.toggle("active",I==="isometric"),m.classList.toggle("active",I==="top")}function F(){let I=C.plan,K=C.validation,$=K.normalized;f.disabled=!C.canUndo,g.disabled=!C.canRedo,E.classList.toggle("active",T),a.replaceChildren();for(let z of I.floors||[])a.add(new Option(z.name||z.id,z.id));a.hidden=(I.floors||[]).length<2,w?.floorId&&(a.value=w.floorId);let ee=($?.floors||I.floors||[]).find(z=>z.id===(w?.floorId||I.floors[0]?.id))||I.floors[0];c.replaceChildren();let Q=document.createElement("button");Q.className="btn",Q.textContent="\u5168\u90E8 All",Q.onclick=()=>{w?.focusRoom(null),C.select(null)},c.append(Q);for(let z of ee?.rooms||[]){let Y=document.createElement("button");Y.className="btn"+(C.selected?.kind==="room"&&C.selected.id===z.id?" active":""),Y.textContent=z.name,Y.onclick=()=>{w?.focusRoom(z.id),C.select({kind:"room",id:z.id})},c.append(Y)}let pe=K.stats||{rooms:0,walls:0,furniture:0,totalAreaM2:0,sharedWalls:0,openings:0};d.innerHTML=`
      <div class="stat"><b>${pe.totalAreaM2}\u33A1</b><span>\u603B\u9762\u79EF Area</span></div>
      <div class="stat"><b>${pe.rooms}</b><span>\u623F\u95F4 Rooms</span></div>
      <div class="stat"><b>${pe.furniture}</b><span>\u5BB6\u5177 Items</span></div>
      <div class="stat"><b>${pe.walls}</b><span>\u5899\u4F53 Walls</span></div>
      <div class="stat"><b>${pe.sharedWalls}</b><span>\u5171\u4EAB\u5899 Shared</span></div>
      <div class="stat"><b>${pe.openings}</b><span>\u95E8\u7A97 Openings</span></div>
    `;let se=I.metadata?.uncertainItems||[],qe=K.valid?'<span class="badge ok">\u2713 \u6821\u9A8C\u901A\u8FC7 Valid</span>':`<span class="badge err">${K.errorCount} Errors</span>`,Ue=[...K.issues.map(z=>`<div class="issue ${z.severity}"><b>${z.code}</b>: ${ps(z.message)}<small>${ps(z.suggestion||"")}</small></div>`),...se.map(z=>`<div class="issue"><b>\u5F85\u786E\u8BA4 Uncertain</b>: ${ps(z.message)}</div>`)].join("")||`<div class="issue">${M?"\u672A\u53D1\u73B0\u51E0\u4F55\u6216\u7ED3\u6784\u9519\u8BEF\u3002":"No issues detected."}</div>`;h.innerHTML=`<h3>\u6821\u9A8C\u4E0E\u5F85\u786E\u8BA4 Validation ${qe}</h3><div class="issue-list">${Ue}</div>`;let Be=C.findSelectedObject();if(!Be)l.innerHTML=`
        <h3>\u8F7B\u91CF\u6821\u6B63 Correction</h3>
        <div style="color:var(--muted);font-size:12.5px">\u70B9\u51FB\u6A21\u578B\u4E2D\u7684\u623F\u95F4\u6216\u5BB6\u5177\u5373\u53EF\u7F16\u8F91\u540D\u79F0\u3001\u4F4D\u7F6E\u3001\u5C3A\u5BF8\u3001\u65CB\u8F6C\u6216\u5220\u9664\uFF1B\u62D6\u52A8\u5DF2\u9009\u4E2D\u7684\u5BB6\u5177\u53EF\u5728\u5730\u9762\u5E73\u79FB\u3002</div>
        <div class="field">
          <label>\u5168\u5C4B\u5730\u677F</label>
          <select class="ctrl" id="allFloorMat">
            ${Object.values(mr).map(z=>`<option value="${z.id}">${z.zh} (${z.name})</option>`).join("")}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="applyAllFloorBtn">\u5E94\u7528\u5230\u6240\u6709\u623F\u95F4</button>
        </div>
        <div class="field">
          <label>\u6BD4\u4F8B\u6821\u51C6</label>
          <input class="ctrl" id="scaleFactorInput" type="number" step="0.01" value="1.00" min="0.2" max="5">
        </div>
        <div class="row">
          <button class="btn" id="applyScaleBtn">\u6309\u500D\u7387\u6821\u51C6\u6BD4\u4F8B</button>
        </div>
      `,l.querySelector("#applyAllFloorBtn").onclick=()=>{let z=l.querySelector("#allFloorMat").value;C.setAllFloorMaterial(z)},l.querySelector("#applyScaleBtn").onclick=()=>{let z=parseFloat(l.querySelector("#scaleFactorInput").value);Number.isFinite(z)&&z>0&&z!==1&&C.calibrateScale({factor:z})};else if(Be.kind==="room"){let z=Be.object;l.innerHTML=`
        <h3>${M?"\u623F\u95F4":"Room"} <code>${ps(z.id)}</code></h3>
        <div class="field"><label>\u540D\u79F0 Name</label><input class="ctrl" id="roomNameIn" value="${ps(z.name)}"></div>
        <div class="field"><label>\u5730\u677F\u6750\u8D28</label>
          <select class="ctrl" id="roomMatIn">
            ${Object.values(mr).map(Y=>`<option value="${Y.id}" ${Y.id===z.floorMaterial?"selected":""}>${Y.zh} (${Y.name})</option>`).join("")}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="saveRoomBtn">\u4FDD\u5B58\u4FEE\u6539</button>
          <button class="btn danger" id="delObjBtn">\u5220\u9664\u623F\u95F4</button>
        </div>
      `,l.querySelector("#saveRoomBtn").onclick=()=>{let Y=l.querySelector("#roomNameIn").value.trim(),ce=l.querySelector("#roomMatIn").value;C.dispatch([{op:"update_room",roomId:z.id,name:Y||z.name,floorMaterial:ce}])},l.querySelector("#delObjBtn").onclick=()=>C.deleteSelected()}else if(Be.kind==="furniture"){let z=Be.object,Y=$?.floors.find(ce=>ce.id===Be.floorId)?.furniture.find(ce=>ce.id===z.id)?.dimensions||z.dimensions||{};l.innerHTML=`
        <h3>${M?"\u5BB6\u5177":"Furniture"} <code>${ps(z.id)}</code></h3>
        <div class="grid-2">
          <label style="font-size:11.5px;color:var(--muted)">X (m)<input class="ctrl" id="fx" type="number" step="0.05" value="${z.position[0]}"></label>
          <label style="font-size:11.5px;color:var(--muted)">Z (m)<input class="ctrl" id="fz" type="number" step="0.05" value="${z.position[1]}"></label>
        </div>
        <div class="grid-3">
          <label style="font-size:11.5px;color:var(--muted)">\u5BBD W<input class="ctrl" id="fw" type="number" step="0.05" value="${Y.width}"></label>
          <label style="font-size:11.5px;color:var(--muted)">\u6DF1 D<input class="ctrl" id="fd" type="number" step="0.05" value="${Y.depth}"></label>
          <label style="font-size:11.5px;color:var(--muted)">\u9AD8 H<input class="ctrl" id="fh" type="number" step="0.05" value="${Y.height}"></label>
        </div>
        <div class="field"><label>\u65CB\u8F6C Rotation</label><input class="ctrl" id="frot" type="number" step="15" value="${z.rotation??0}"></div>
        <div class="row">
          <button class="btn" id="rotMinus">-90\xB0</button>
          <button class="btn" id="rotPlus">+90\xB0</button>
          <button class="btn primary" id="applyFurnBtn">\u5E94\u7528</button>
          <button class="btn danger" id="delObjBtn">\u5220\u9664</button>
        </div>
      `,l.querySelector("#rotMinus").onclick=()=>C.rotateFurniture(z.id,{delta:-90}),l.querySelector("#rotPlus").onclick=()=>C.rotateFurniture(z.id,{delta:90}),l.querySelector("#applyFurnBtn").onclick=()=>Vp(C,z.id,l),l.querySelector("#delObjBtn").onclick=()=>C.deleteSelected()}}let L=0,k=new Option("","");k.hidden=k.disabled=!0;function H(I){C.setPlan(I),k.text=I.name||I.id,k.parentNode||o.add(k),k.selected=!0}o.onchange=()=>{++L,k.remove(),C.setPlan(jh(o.value,M))},a.onchange=()=>w?.setFloor(a.value),f.onclick=()=>C.undo(),g.onclick=()=>C.redo(),_.onclick=()=>C.repair(),p.onclick=()=>B("isometric"),m.onclick=()=>B("top"),E.onclick=()=>{T=!T,w?.setLowQuality(T),F()},document.getElementById("resetCamBtn").onclick=()=>w?.resetView(),document.querySelectorAll("[data-theme-btn]").forEach(I=>{I.onclick=()=>P(I.dataset.themeBtn)}),document.getElementById("exportJsonBtn").onclick=()=>Gp(`${C.plan.id}.json`,xu(C.plan)),document.getElementById("exportYamlBtn").onclick=()=>Gp(`${C.plan.id}.yaml`,Sd(C.plan)),document.getElementById("importBtn").onclick=()=>u.click(),u.onchange=async()=>{let I=u.files?.[0];if(!I)return;u.value="";let K=++L;try{let{plan:$,validation:ee}=await bd(I);if(K!==L)return;if(!ee.normalized)throw new Error(ee.errors[0]?.message||"Invalid plan");H($)}catch($){K===L&&alert(`\u5BFC\u5165\u5931\u8D25 Import failed: ${$.message}`)}},P(b),B(x,!0),F(),window.__HOUSE_STUDIO__={loadPlan(I){++L,H(I)},async loadSample(I){if(!Xl.some(K=>K.id===I))throw Error("Unknown sample: "+I);o.value=I,o.onchange()},setTheme(I){P(I)},setView(I){B(I,!0)},setCamera(I){w?.setCamera(I,!0)},snapshot(){return w?.renderSnapshot("image/png")||null},getValidation(){return C.validation}}}function ps(n){return String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Gp(n,e){let t=new Blob([e],{type:"text/plain;charset=utf-8"}),i=document.createElement("a");i.href=URL.createObjectURL(t),i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),1e3)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Hp):Hp());export{Hp as bootStudio};
/*! Bundled license information:

js-yaml/dist/js-yaml.mjs:
  (*! js-yaml 4.1.1 https://github.com/nodeca/js-yaml @license MIT *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
