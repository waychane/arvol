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
var pt={maxFileBytes:2097152,maxFloors:10,maxRooms:200,maxWalls:1200,maxOpenings:500,maxFurniture:1e3,maxDeviceAnchors:1e3,maxPolygonVertices:128,maxCoordinateAbs:500,minWallHeight:1.5,maxWallHeight:10,minWallThickness:.04,maxWallThickness:1.2},us=["natural","architectural","night"],Vl=["living_room","dining_room","kitchen","open_kitchen","bedroom","master_bedroom","kids_room","study","bathroom","balcony","hallway","entryway","storage","laundry","utility","cloakroom","other"],Gl=["exterior","interior","load_bearing","partition","railing","open"],Wl=["door","window","opening"],Xl=["single","double","sliding","balcony_sliding","pocket","french"],$l=["standard","floor_to_ceiling","bay","casement","fixed"],ql=["archway","open_passage","pass_through"],hr={light_oak:{id:"light_oak",name:"Light Oak",zh:"\u6D45\u6A61\u6728",category:"floor",color:"#cfb28e",roughness:.78,pattern:"planks"},oak:{id:"oak",name:"Natural Oak",zh:"\u81EA\u7136\u6A61\u6728",category:"floor",color:"#c49f76",roughness:.76,pattern:"planks"},walnut:{id:"walnut",name:"Walnut",zh:"\u80E1\u6843\u6728",category:"floor",color:"#8f6b53",roughness:.75,pattern:"planks"},pale_ash:{id:"pale_ash",name:"Pale Ash",zh:"\u6D45\u767D\u8721\u6728",category:"floor",color:"#ddd2c1",roughness:.8,pattern:"planks"},tile:{id:"tile",name:"Matte Tile",zh:"\u54D1\u5149\u74F7\u7816",category:"floor",color:"#d8d5ce",roughness:.62,pattern:"tiles"},terrazzo:{id:"terrazzo",name:"Terrazzo",zh:"\u6C34\u78E8\u77F3",category:"floor",color:"#dbd6cd",roughness:.68,pattern:"tiles"},stone:{id:"stone",name:"Warm Stone",zh:"\u6696\u7070\u77F3\u6750",category:"floor",color:"#b5b1a8",roughness:.72,pattern:"tiles"},marble:{id:"marble",name:"Soft Marble",zh:"\u6D45\u8272\u5927\u7406\u77F3",category:"floor",color:"#e9e6e0",roughness:.45,pattern:"tiles"},concrete:{id:"concrete",name:"Microcement",zh:"\u5FAE\u6C34\u6CE5",category:"floor",color:"#c7c3bc",roughness:.85,pattern:"solid"},carpet:{id:"carpet",name:"Warm Wool",zh:"\u6D45\u8272\u5730\u6BEF",category:"floor",color:"#d8d0c4",roughness:.95,pattern:"solid"},decking:{id:"decking",name:"Balcony Wood",zh:"\u9633\u53F0\u9632\u8150\u6728",category:"floor",color:"#b69574",roughness:.82,pattern:"planks"}},su={warm_white:{id:"warm_white",name:"Warm White",zh:"\u6696\u767D\u5899\u6F06",category:"wall",color:"#f2ede4",roughness:.94},pure_white:{id:"pure_white",name:"Pure White",zh:"\u5EFA\u7B51\u7EAF\u767D",category:"wall",color:"#f6f5f2",roughness:.94},soft_greige:{id:"soft_greige",name:"Soft Greige",zh:"\u6D45\u6696\u7070",category:"wall",color:"#e3ddd3",roughness:.94},warm_plaster:{id:"warm_plaster",name:"Warm Plaster",zh:"\u827A\u672F\u7070\u6CE5",category:"wall",color:"#e8e0d4",roughness:.92},ceramic_tile:{id:"ceramic_tile",name:"Wall Tile",zh:"\u536B\u751F\u95F4\u5899\u7816",category:"wall",color:"#ebe8e2",roughness:.65},oak_slat:{id:"oak_slat",name:"Oak Slat Panel",zh:"\u6A61\u6728\u683C\u6805",category:"wall",color:"#c8ab88",roughness:.78},charcoal:{id:"charcoal",name:"Warm Charcoal",zh:"\u6DF1\u70AD\u7070\u5899",category:"wall",color:"#3b3d42",capColor:"#52555c",roughness:.9},matte_black:{id:"matte_black",name:"Matte Black",zh:"\u54D1\u5149\u9ED1\u5899",category:"wall",color:"#27292e",capColor:"#3d4047",roughness:.88}},ou={sofa:{type:"sofa",category:"living_room",name:"Sofa",zh:"\u6C99\u53D1",dimensions:{width:2.3,depth:.95,height:.82},subtypes:["standard","l_shaped","sectional","loveseat"],defaultColor:"#f0e7d8",mount:"floor"},armchair:{type:"armchair",category:"living_room",name:"Armchair",zh:"\u5355\u4EBA\u6C99\u53D1",dimensions:{width:.92,depth:.88,height:.8},subtypes:["standard","lounge"],defaultColor:"#d8cbb8",mount:"floor"},coffee_table:{type:"coffee_table",category:"living_room",name:"Coffee Table",zh:"\u8336\u51E0",dimensions:{width:1.15,depth:.65,height:.38},subtypes:["rectangular","round","oval"],defaultColor:"#c9a985",mount:"floor"},tv:{type:"tv",category:"living_room",name:"TV",zh:"\u7535\u89C6",dimensions:{width:1.45,depth:.08,height:.84},subtypes:["wall_mounted","stand"],defaultColor:"#2a2c30",mount:"wall_or_surface",defaultElevation:.55},tv_stand:{type:"tv_stand",category:"living_room",name:"TV Stand",zh:"\u7535\u89C6\u67DC",dimensions:{width:2,depth:.44,height:.48},subtypes:["standard","floating"],defaultColor:"#c4a27d",mount:"floor"},sideboard:{type:"sideboard",category:"living_room",name:"Sideboard",zh:"\u8FB9\u67DC",dimensions:{width:1.5,depth:.42,height:.78},subtypes:["standard","console"],defaultColor:"#c4a27d",mount:"floor"},rug:{type:"rug",category:"living_room",name:"Rug",zh:"\u5730\u6BEF",dimensions:{width:2.4,depth:1.7,height:.018},subtypes:["rectangular","round"],defaultColor:"#dfd6c8",mount:"floor",flat:!0},floor_lamp:{type:"floor_lamp",category:"living_room",name:"Floor Lamp",zh:"\u843D\u5730\u706F",dimensions:{width:.38,depth:.38,height:1.62},subtypes:["standard","arc"],defaultColor:"#f5efe4",mount:"floor"},bookshelf:{type:"bookshelf",category:"living_room",name:"Bookshelf",zh:"\u4E66\u67B6",dimensions:{width:1,depth:.34,height:1.9},subtypes:["standard","low"],defaultColor:"#c29f78",mount:"floor"},double_bed:{type:"double_bed",category:"bedroom",name:"Double Bed",zh:"\u53CC\u4EBA\u5E8A",dimensions:{width:1.8,depth:2.12,height:1.02},subtypes:["queen","king","platform"],defaultColor:"#d7cab9",mount:"floor"},single_bed:{type:"single_bed",category:"bedroom",name:"Single Bed",zh:"\u5355\u4EBA\u5E8A",dimensions:{width:1.2,depth:2.05,height:.96},subtypes:["standard","kids"],defaultColor:"#d5cbbd",mount:"floor"},nightstand:{type:"nightstand",category:"bedroom",name:"Nightstand",zh:"\u5E8A\u5934\u67DC",dimensions:{width:.48,depth:.42,height:.5},subtypes:["standard","round"],defaultColor:"#c3a27d",mount:"floor"},wardrobe:{type:"wardrobe",category:"bedroom",name:"Wardrobe",zh:"\u8863\u67DC",dimensions:{width:1.8,depth:.6,height:2.25},subtypes:["hinged","sliding","walk_in"],defaultColor:"#eee9e0",mount:"floor"},desk:{type:"desk",category:"bedroom",name:"Desk",zh:"\u4E66\u684C",dimensions:{width:1.4,depth:.68,height:.75},subtypes:["standard","l_shaped","vanity_desk"],defaultColor:"#c7a682",mount:"floor"},chair:{type:"chair",category:"bedroom",name:"Chair",zh:"\u6905\u5B50",dimensions:{width:.5,depth:.52,height:.84},subtypes:["desk","accent","stool"],defaultColor:"#b79776",mount:"floor"},dresser:{type:"dresser",category:"bedroom",name:"Dresser",zh:"\u6597\u67DC",dimensions:{width:1.2,depth:.46,height:.82},subtypes:["standard"],defaultColor:"#ede8df",mount:"floor"},dining_table:{type:"dining_table",category:"dining_kitchen",name:"Dining Table",zh:"\u9910\u684C",dimensions:{width:1.6,depth:.9,height:.75},subtypes:["rectangular","round"],defaultColor:"#c39f78",mount:"floor"},dining_chair:{type:"dining_chair",category:"dining_kitchen",name:"Dining Chair",zh:"\u9910\u6905",dimensions:{width:.46,depth:.48,height:.82},subtypes:["standard"],defaultColor:"#b59472",mount:"floor"},dining_set:{type:"dining_set",category:"dining_kitchen",name:"Dining Set",zh:"\u9910\u684C\u6905\u7EC4\u5408",dimensions:{width:1.6,depth:1.7,height:.82},subtypes:["4_seat","6_seat","round_4"],defaultColor:"#c39f78",mount:"floor"},kitchen_cabinet:{type:"kitchen_cabinet",category:"dining_kitchen",name:"Kitchen Cabinet",zh:"\u6A71\u67DC",dimensions:{width:2.2,depth:.62,height:.88},subtypes:["base","with_upper","tall","island"],defaultColor:"#eae5dc",mount:"floor"},fridge:{type:"fridge",category:"dining_kitchen",name:"Refrigerator",zh:"\u51B0\u7BB1",dimensions:{width:.72,depth:.7,height:1.92},subtypes:["standard","double_door","built_in"],defaultColor:"#d9d8d4",mount:"floor"},dishwasher:{type:"dishwasher",category:"dining_kitchen",name:"Dishwasher",zh:"\u6D17\u7897\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["built_in","freestanding"],defaultColor:"#dedcd6",mount:"floor"},stove:{type:"stove",category:"dining_kitchen",name:"Stove / Cooktop",zh:"\u7076\u53F0",dimensions:{width:.75,depth:.58,height:.88},subtypes:["cooktop_unit","range","induction"],defaultColor:"#2d2f33",mount:"floor"},sink:{type:"sink",category:"dining_kitchen",name:"Kitchen Sink",zh:"\u6C34\u69FD",dimensions:{width:.8,depth:.6,height:.88},subtypes:["single","double"],defaultColor:"#e6e3dc",mount:"floor"},toilet:{type:"toilet",category:"bathroom",name:"Toilet",zh:"\u9A6C\u6876",dimensions:{width:.4,depth:.66,height:.78},subtypes:["standard","wall_hung","smart"],defaultColor:"#f5f3ef",mount:"floor"},vanity:{type:"vanity",category:"bathroom",name:"Bathroom Vanity",zh:"\u6D17\u624B\u53F0",dimensions:{width:1,depth:.5,height:.85},subtypes:["single","double"],defaultColor:"#c4a27d",mount:"floor"},shower:{type:"shower",category:"bathroom",name:"Shower Enclosure",zh:"\u6DCB\u6D74\u623F",dimensions:{width:.95,depth:.95,height:2.05},subtypes:["corner","walk_in","alcove"],defaultColor:"#d8e3e1",mount:"floor"},bathtub:{type:"bathtub",category:"bathroom",name:"Bathtub",zh:"\u6D74\u7F38",dimensions:{width:1.68,depth:.78,height:.58},subtypes:["freestanding","built_in"],defaultColor:"#f6f4f0",mount:"floor"},washing_machine:{type:"washing_machine",category:"other",name:"Washing Machine",zh:"\u6D17\u8863\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load","stacked"],defaultColor:"#f1efea",mount:"floor"},dryer:{type:"dryer",category:"other",name:"Dryer",zh:"\u70D8\u5E72\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load"],defaultColor:"#eceae4",mount:"floor"},air_conditioner:{type:"air_conditioner",category:"other",name:"Air Conditioner",zh:"\u7A7A\u8C03",dimensions:{width:.92,depth:.24,height:.3},subtypes:["wall_split","floor_standing","ceiling_cassette"],defaultColor:"#f4f2ee",mount:"wall",defaultElevation:2.15},robot_vacuum:{type:"robot_vacuum",category:"other",name:"Robot Vacuum",zh:"\u626B\u5730\u673A\u5668\u4EBA",dimensions:{width:.4,depth:.44,height:.46},subtypes:["dock","compact"],defaultColor:"#eeece7",mount:"floor"},curtain:{type:"curtain",category:"other",name:"Curtain",zh:"\u7A97\u5E18",dimensions:{width:2,depth:.14,height:2.45},subtypes:["drapes","sheer","blinds"],defaultColor:"#ebe3d5",mount:"wall"},storage_cabinet:{type:"storage_cabinet",category:"other",name:"Storage Cabinet",zh:"\u50A8\u7269\u67DC",dimensions:{width:1,depth:.45,height:2.1},subtypes:["tall","shoe_cabinet","utility"],defaultColor:"#ece7de",mount:"floor"},stairs:{type:"stairs",category:"other",name:"Stairs",zh:"\u697C\u68AF",dimensions:{width:1,depth:2.8,height:2.8},subtypes:["straight","l_shaped"],defaultColor:"#d6cfc4",mount:"floor"}},ru={bed:"double_bed",coffeeTable:"coffee_table",diningSet:"dining_set",kitchen:"kitchen_cabinet",island:"kitchen_cabinet",tvStand:"tv_stand",tv_cabinet:"tv_stand",floorLamp:"floor_lamp",diningTable:"dining_table",diningChair:"dining_chair",washingMachine:"washing_machine",airConditioner:"air_conditioner",robotVacuum:"robot_vacuum",storageCabinet:"storage_cabinet",refrigerator:"fridge"},au=new Set(["plant","vase","decor","book","artwork"]),Yl=["light","switch","climate","cover","sensor","binary_sensor","media_player","vacuum","camera","fan"];function Nn(n){return!n||typeof n!="string"?null:Object.hasOwn(ou,n)?n:Object.hasOwn(ru,n)?ru[n]:null}function $n(n){let e=Nn(n);return e?ou[e]:null}function ue(n,e=4){let t=10**e;return Math.round(n*t)/t}function sn(n,e){return Math.hypot(e[0]-n[0],e[1]-n[1])}function qn(n,e,t=1e-4){return Math.abs(n[0]-e[0])<=t&&Math.abs(n[1]-e[1])<=t}function Zl(n){if(!Array.isArray(n)||n.length<3)return 0;let e=0;for(let t=0;t<n.length;t++){let[i,r]=n[t],[s,o]=n[(t+1)%n.length];e+=i*o-s*r}return e/2}function bo(n){return Math.abs(Zl(n))}function Mo(n){let e=ds(n);return e.length<3?e:Zl(e)<0?[...e].reverse():e}function ds(n,e=1e-4){if(!Array.isArray(n))return[];let t=[];for(let i of n){if(!Array.isArray(i)||i.length!==2||!Number.isFinite(i[0])||!Number.isFinite(i[1]))continue;let r=t[t.length-1];(!r||!qn(r,i,e))&&t.push([ue(i[0]),ue(i[1])])}for(;t.length>1&&qn(t[0],t[t.length-1],e);)t.pop();return t}function Yn(n){let e=1/0,t=1/0,i=-1/0,r=-1/0;for(let[s,o]of n)s<e&&(e=s),o<t&&(t=o),s>i&&(i=s),o>r&&(r=o);return{minX:e,minZ:t,maxX:i,maxZ:r,width:i-e,depth:r-t}}function ci(n){let e=Zl(n)*2;if(Math.abs(e)<1e-8){let r=Yn(n);return[(r.minX+r.maxX)/2,(r.minZ+r.maxZ)/2]}let t=0,i=0;for(let r=0;r<n.length;r++){let[s,o]=n[r],[a,l]=n[(r+1)%n.length],c=s*l-a*o;t+=(s+a)*c,i+=(o+l)*c}return[ue(t/(3*e)),ue(i/(3*e))]}function qp(n,e,t,i,r=1e-6){let s=(d,u,f)=>(u[0]-d[0])*(f[1]-d[1])-(u[1]-d[1])*(f[0]-d[0]),o=(d,u,f)=>f[0]>=Math.min(d[0],u[0])-r&&f[0]<=Math.max(d[0],u[0])+r&&f[1]>=Math.min(d[1],u[1])-r&&f[1]<=Math.max(d[1],u[1])+r,a=s(t,i,n),l=s(t,i,e),c=s(n,e,t),h=s(n,e,i);if((a>r&&l<-r||a<-r&&l>r)&&(c>r&&h<-r||c<-r&&h>r))return!0;if(Math.abs(a)<=r&&Math.abs(l)<=r&&Math.abs(c)<=r&&Math.abs(h)<=r){let d=e[0]-n[0],u=e[1]-n[1],f=d*d+u*u;if(f<r*r)return!1;let g=((t[0]-n[0])*d+(t[1]-n[1])*u)/f,_=((i[0]-n[0])*d+(i[1]-n[1])*u)/f,p=Math.max(0,Math.min(g,_));return Math.min(1,Math.max(g,_))-p>r}return Math.abs(a)<=r&&o(t,i,n)?!qn(n,t,r)&&!qn(n,i,r):Math.abs(l)<=r&&o(t,i,e)?!qn(e,t,r)&&!qn(e,i,r):Math.abs(c)<=r&&o(n,e,t)?!qn(t,n,r)&&!qn(t,e,r):Math.abs(h)<=r&&o(n,e,i)?!qn(i,n,r)&&!qn(i,e,r):!1}function lu(n){let e=n.length;if(e<4)return!1;for(let t=0;t<e;t++){let i=n[t],r=n[(t+1)%e];for(let s=t+2;s<e;s++){if(t===0&&s===e-1)continue;let o=n[s],a=n[(s+1)%e];if(qp(i,r,o,a))return!0}}return!1}function cu(n,e,t,i=.001){let r=En(n,e,t);return r.distance<=i&&r.t>=-1e-4&&r.t<=1+1e-4}function Ht(n,e,t=!0,i=.001){if(!Array.isArray(e)||e.length<3)return!1;let[r,s]=n;if(t){for(let a=0;a<e.length;a++)if(cu(n,e[a],e[(a+1)%e.length],i))return!0}let o=!1;for(let a=0,l=e.length-1;a<e.length;l=a++){let[c,h]=e[a],[d,u]=e[l];h>s!=u>s&&r<(d-c)*(s-h)/(u-h+1e-15)+c&&(o=!o)}return o}function hu(n,e,t=.01){let i=Yn(n),r=Yn(e);if(i.maxX<=r.minX+t||r.maxX<=i.minX+t||i.maxZ<=r.minZ+t||r.maxZ<=i.minZ+t)return!1;for(let a of n)if(Ht(a,e,!1)&&!ur(a,e,t))return!0;for(let a of e)if(Ht(a,n,!1)&&!ur(a,n,t))return!0;for(let a=0;a<n.length;a++){let l=n[a],c=n[(a+1)%n.length],h=[(l[0]+c[0])/2,(l[1]+c[1])/2];if(Ht(h,e,!1)&&!ur(h,e,t))return!0;for(let d=0;d<e.length;d++){let u=e[d],f=e[(d+1)%e.length];if(Yp(l,c,u,f,t))return!0}}for(let a=0;a<e.length;a++){let l=e[a],c=e[(a+1)%e.length],h=[(l[0]+c[0])/2,(l[1]+c[1])/2];if(Ht(h,n,!1)&&!ur(h,n,t))return!0}let s=ci(n);if(Ht(s,e,!1)&&!ur(s,e,t))return!0;let o=ci(e);return!!(Ht(o,n,!1)&&!ur(o,n,t))}function ur(n,e,t=.01){for(let i=0;i<e.length;i++)if(cu(n,e[i],e[(i+1)%e.length],t))return!0;return!1}function Yp(n,e,t,i,r=1e-4){let s=(h,d,u)=>(d[0]-h[0])*(u[1]-h[1])-(d[1]-h[1])*(u[0]-h[0]),o=s(t,i,n),a=s(t,i,e),l=s(n,e,t),c=s(n,e,i);return(o>r&&a<-r||o<-r&&a>r)&&(l>r&&c<-r||l<-r&&c>r)}function En(n,e,t){let i=t[0]-e[0],r=t[1]-e[1],s=i*i+r*r;if(s<1e-12)return{point:[e[0],e[1]],t:0,rawT:0,distance:sn(n,e),along:0,length:0};let o=Math.sqrt(s),a=((n[0]-e[0])*i+(n[1]-e[1])*r)/s,l=Math.max(0,Math.min(1,a)),c=[e[0]+i*l,e[1]+r*l];return{point:c,t:l,rawT:a,distance:sn(n,c),along:l*o,length:o}}function Jl(n,e){let t=e[0]-n[0],i=e[1]-n[1],r=Math.hypot(t,i);if(r<1e-9)return null;let s=t/r,o=i/r;(s<-1e-7||Math.abs(s)<=1e-7&&o<0)&&(s=-s,o=-o);let a=-o,l=s,c=a*n[0]+l*n[1],h=s*n[0]+o*n[1],d=s*e[0]+o*e[1];return{ux:s,uz:o,nx:a,nz:l,d:c,tMin:Math.min(h,d),tMax:Math.max(h,d),angleDeg:Math.round(Math.atan2(o,s)*180/Math.PI*10)/10}}function Kl(n,e){return[ue(n.nx*n.d+n.ux*e),ue(n.nz*n.d+n.uz*e)]}function uu(n,e,t,i=0){let r=i*Math.PI/180,s=Math.cos(r),o=Math.sin(r),a=e/2,l=t/2;return[[-a,-l],[a,-l],[a,l],[-a,l]].map(([h,d])=>[ue(n[0]+h*s+d*o),ue(n[1]-h*o+d*s)])}function du(n,e,t=.08){if(Ht(n,e,!1))return n;let i=ci(e),r=sn(n,i);for(let h=0;h<e.length;h++){let d=e[h],u=e[(h+1)%e.length],f=En(n,d,u);f.distance<r&&(r=f.distance,i=f.point)}let s=ci(e),o=s[0]-i[0],a=s[1]-i[1],l=Math.hypot(o,a)||1,c=[ue(i[0]+o/l*t),ue(i[1]+a/l*t)];return Ht(c,e,!0)?c:s}function Ei(n,e,t=[0,0]){return[ue(t[0]+(n[0]-t[0])*e),ue(t[1]+(n[1]-t[1])*e)]}function Gi([n,e,t,i]){return[[ue(n),ue(e)],[ue(n+t),ue(e)],[ue(n+t),ue(e+i)],[ue(n),ue(e+i)]]}var fu=.2,Jp=.12,Kp=.1,jp=.28,Qp=2.8,pu=.6,em=.03,tm=.12;function nm(n,e,t){let i=[];function r(a){for(let c of i){let h=Math.abs(c.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h<=pu&&Math.abs(c.line.d-a.d)<=em)return c}let l={line:a,edges:[]};return i.push(l),l}for(let a of n){let l=a.polygon;if(!Array.isArray(l)||l.length<3)continue;let c=new Set(a.openSides||[]);for(let h=0;h<l.length;h++){let d=l[h],u=l[(h+1)%l.length],f=sn(d,u);if(f<.02)continue;let g=Jl(d,u);if(!g)continue;let _=r(g),p=u[0]-d[0],x=(u[1]-d[1])/f,v=-p/f;_.edges.push({roomId:a.id,roomType:a.type||"other",edgeIndex:h,tMin:g.tMin,tMax:g.tMax,outX:x,outZ:v,open:c.has(h),wallMaterial:a.wallMaterial||"warm_white",ceilingHeight:a.ceilingHeight||e})}}let s=[],o=1;for(let a of i){let l=[];for(let d of a.edges)l.push(d.tMin,d.tMax);l.sort((d,u)=>d-u);let c=[];for(let d of l)(!c.length||d-c[c.length-1]>.015)&&c.push(d);let h=[];for(let d=0;d<c.length-1;d++){let u=c[d],f=c[d+1];if(f-u<.02)continue;let g=(u+f)/2,_=a.edges.filter(w=>w.tMin<=g+1e-4&&w.tMax>=g-1e-4);if(!_.length)continue;let p=[...new Set(_.map(w=>w.roomId))].sort(),m=p.length>1,x=_.every(w=>w.open),v=!m&&_[0].roomType==="balcony",b=m?"interior":"exterior";x?b="open":v&&(b="railing");let E={t0:u,t1:f,rooms:p,kind:b,outwardNormal:m?null:[ue(_[0].outX,5),ue(_[0].outZ,5)],thickness:b==="exterior"?fu:b==="railing"?.1:Jp,height:b==="railing"?1.05:m?t??e:e,material:_[0].wallMaterial||"warm_white"},S=h[h.length-1];S&&Math.abs(S.t1-E.t0)<.015&&S.kind===E.kind&&S.rooms.join(",")===E.rooms.join(",")&&S.material===E.material?S.t1=E.t1:h.push(E)}for(let d of h){let u=Kl(a.line,d.t0),f=Kl(a.line,d.t1),_=`wall_${d.rooms.join("_")}_${o++}`;s.push({id:_,start:u,end:f,length:ue(sn(u,f)),thickness:d.thickness,height:d.height,kind:d.kind,material:d.material,rooms:d.rooms,outwardNormal:d.outwardNormal,derived:!0,line:a.line,t0:d.t0,t1:d.t1})}}return s}function im(n,e,t){let i=n.map(s=>({...s})),r=new Map(i.map(s=>[s.id,s]));for(let s of e||[]){if(!s||!Array.isArray(s.start)||!Array.isArray(s.end))continue;let o=sn(s.start,s.end);if(o<.02)continue;if(s.id&&r.has(s.id)){let c=r.get(s.id);s.thickness!=null&&(c.thickness=s.thickness),s.height!=null&&(c.height=s.height),s.kind!=null&&(c.kind=s.kind),s.material!=null&&(c.material=s.material),s.confidence!=null&&(c.confidence=s.confidence),s.estimated!=null&&(c.estimated=s.estimated),s.uncertain!=null&&(c.uncertain=s.uncertain),s.notes!=null&&(c.notes=s.notes),c.overridden=!0;continue}let a=Jl(s.start,s.end),l=!1;if(a&&s.kind!=="partition")for(let c of i){let h=Math.abs(c.line.angleDeg-a.angleDeg);if(h>90&&(h=Math.abs(180-h)),h>pu||Math.abs(c.line.d-a.d)>.05)continue;let d=Math.max(c.t0,a.tMin),f=Math.min(c.t1,a.tMax)-d;f>.15&&f>=Math.min(c.length,o)*.5&&(s.id&&!r.has(s.id)&&(r.delete(c.id),c.id=s.id,r.set(c.id,c)),s.thickness!=null&&(c.thickness=s.thickness),s.height!=null&&(c.height=s.height),s.kind!=null&&(c.kind=s.kind),s.material!=null&&(c.material=s.material),s.confidence!=null&&(c.confidence=s.confidence),s.estimated!=null&&(c.estimated=s.estimated),s.uncertain!=null&&(c.uncertain=s.uncertain),s.notes!=null&&(c.notes=s.notes),c.overridden=!0,l=!0)}if(!l){let c=s.id||`wall_custom_${i.length+1}`,h=s.kind||"partition",d={id:c,start:[ue(s.start[0]),ue(s.start[1])],end:[ue(s.end[0]),ue(s.end[1])],length:ue(o),thickness:s.thickness??(h==="exterior"?fu:h==="load_bearing"?.24:Kp),height:s.height??(h==="railing"?1.05:t),kind:h,material:s.material||"warm_white",rooms:Array.isArray(s.rooms)?[...s.rooms]:[],outwardNormal:null,derived:!1,line:a,t0:a?.tMin??0,t1:a?.tMax??o,...s.confidence!=null?{confidence:s.confidence}:{},...s.estimated!=null?{estimated:s.estimated}:{},...s.uncertain!=null?{uncertain:s.uncertain}:{},...s.notes!=null?{notes:s.notes}:{}};i.push(d),r.set(c,d)}}return i}function rm(n,e,t){let i=new Map(e.map(s=>[s.id,s])),r=[];for(let s=0;s<(n||[]).length;s++){let o=n[s];if(!o)continue;let a=o.kind||(o.type==="window"?"window":o.type==="open"?"opening":"door"),l=a==="window"?o.subtype==="floor_to_ceiling"?.1:o.subtype==="bay"?.5:.85:0,c=a==="window"?o.subtype==="floor_to_ceiling"?Math.min(2.45,t-.15):1.45:a==="door"?o.subtype==="balcony_sliding"?Math.min(2.35,t-.15):2.1:Math.min(2.35,t-.1),h=o.sillHeight??o.sill??l,d=o.height??(o.head!=null?Math.max(.3,o.head-h):c),u=o.wallId?i.get(o.wallId):null,f=o.offset,g=o.width,_=o.from,p=o.to;if(Array.isArray(_)&&Array.isArray(p)){let m=sn(_,p),x=[(_[0]+p[0])/2,(_[1]+p[1])/2];if(!u){let v=null,b=1/0;for(let E of e){let S=En(_,E.start,E.end),w=En(p,E.start,E.end),y=En(x,E.start,E.end),T=Math.max(S.distance,w.distance,y.distance),C=Math.abs(w.along-S.along);T<=tm&&C>=m*.5&&T<b&&(b=T,v=E)}u=v}if(u){let v=En(_,u.start,u.end),b=En(p,u.start,u.end),E=Math.min(v.along,b.along),S=Math.max(v.along,b.along);f=ue(E),g=ue(Math.max(.05,S-E)),_=[ue(u.start[0]+(u.end[0]-u.start[0])/u.length*E),ue(u.start[1]+(u.end[1]-u.start[1])/u.length*E)],p=[ue(u.start[0]+(u.end[0]-u.start[0])/u.length*S),ue(u.start[1]+(u.end[1]-u.start[1])/u.length*S)]}}else if(u&&Number.isFinite(f)&&Number.isFinite(g)&&u.length>1e-4){let m=Math.max(0,Math.min(u.length,f)),x=Math.max(m,Math.min(u.length,f+g)),v=(u.end[0]-u.start[0])/u.length,b=(u.end[1]-u.start[1])/u.length;_=[ue(u.start[0]+v*m),ue(u.start[1]+b*m)],p=[ue(u.start[0]+v*x),ue(u.start[1]+b*x)]}r.push({...o,id:o.id||`${a}_${s+1}`,kind:a,subtype:o.subtype||(a==="door"?"single":a==="window"?"standard":"open_passage"),wallId:u?u.id:o.wallId||null,offset:Number.isFinite(f)?ue(f):null,width:Number.isFinite(g)?ue(g):Array.isArray(_)&&Array.isArray(p)?ue(sn(_,p)):.9,from:Array.isArray(_)?[ue(_[0]),ue(_[1])]:null,to:Array.isArray(p)?[ue(p[0]),ue(p[1])]:null,sillHeight:ue(h),height:ue(d),hostAttached:!!u})}return r}function Tn(n){if(!n||typeof n!="object"||Array.isArray(n))throw new Error("Floor plan must be a JSON object");let e=0,t=(n.floors||[]).map((s,o)=>{let a=Number.isFinite(s.height)&&s.height>0?s.height:Qp,l=Number.isFinite(s.slabThickness)&&s.slabThickness>0?s.slabThickness:jp,c=Number.isFinite(s.elevation)?s.elevation:e;e=c+a+l;let h=(s.rooms||[]).map(v=>{let b=Array.isArray(v.polygon)?v.polygon:Array.isArray(v.rect)?Gi(v.rect):[],E=Mo(b),S=E.length>=3?Yn(E):{minX:0,minZ:0,maxX:0,maxZ:0,width:0,depth:0},w=ue(bo(E),2),y=E.length>=3?ci(E):[0,0];return{...v,id:v.id,name:v.name||v.id,type:v.type||"other",polygon:E,floorMaterial:v.floorMaterial||"light_oak",wallMaterial:v.wallMaterial||"warm_white",ceilingHeight:v.ceilingHeight??a,bounds:S,area:w,centroid:y}}),d=nm(h,a,s.interiorWallHeight),u=im(d,s.walls,a),f=rm(s.openings,u,a),g=(s.furniture||[]).map((v,b)=>{let E=Nn(v.type)||v.type,S=$n(E),w={width:v.dimensions?.width??S?.dimensions.width??.8,depth:v.dimensions?.depth??S?.dimensions.depth??.6,height:v.dimensions?.height??S?.dimensions.height??.75},y=v.roomId||null;if(!y&&Array.isArray(v.position)){let T=h.find(C=>Ht(v.position,C.polygon,!0,.02));T&&(y=T.id)}return{...v,id:v.id||`furn_${b+1}`,type:E,subtype:v.subtype||S?.subtypes?.[0]||"standard",name:v.name||S?.name||E,roomId:y,position:Array.isArray(v.position)?[ue(v.position[0]),ue(v.position[1])]:[0,0],elevation:v.elevation??S?.defaultElevation??0,rotation:Number.isFinite(v.rotation)?v.rotation:0,dimensions:w,color:v.color||S?.defaultColor||"#d6cab8"}}),_=(s.deviceAnchors||[]).map((v,b)=>({...v,id:v.id||`anchor_${b+1}`,name:v.name||v.id||`Device ${b+1}`,kind:v.kind||"light",subtype:v.subtype||(v.kind==="light"?"ceiling":"standard"),position:Array.isArray(v.position)?[ue(v.position[0]),ue(v.position[1])]:[0,0],elevation:v.elevation??(v.kind==="light"?Math.max(1.8,a-.15):1.2),rotation:Number.isFinite(v.rotation)?v.rotation:0,capabilities:Array.isArray(v.capabilities)?[...v.capabilities]:[]})),p=[...h.flatMap(v=>v.polygon),...u.flatMap(v=>[v.start,v.end])],m=p.length?Yn(p):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5},x=ue(h.reduce((v,b)=>v+b.area,0),2);return{...s,id:s.id||`floor_${o+1}`,name:s.name||`Floor ${o+1}`,levelIndex:s.levelIndex??o,elevation:ue(c),height:ue(a),interiorWallHeight:s.interiorWallHeight??null,slabThickness:ue(l),rooms:h,walls:u,openings:f,furniture:g,deviceAnchors:_,bounds:m,totalArea:x}}),i=t.flatMap(s=>[[s.bounds.minX,s.bounds.minZ],[s.bounds.maxX,s.bounds.maxZ]]),r=i.length?Yn(i):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5};return{schemaVersion:n.schemaVersion||"1.0",id:n.id||"home",name:n.name||"Home",units:n.units||"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:n.coordinateSystem?.northAngle??0,...n.coordinateSystem||{}},theme:n.theme||"natural",camera:{azimuth:n.camera?.azimuth??32,elevation:n.camera?.elevation??48,zoom:n.camera?.zoom??1,mode:n.camera?.mode??"isometric",...n.camera?.target?{target:n.camera.target}:{}},materials:Array.isArray(n.materials)?[...n.materials]:[],floors:t,metadata:{revision:0,scaleCalibrated:!1,estimatedDimensions:!1,uncertainItems:[],assumptions:[],...n.metadata||{}},bounds:r,totalArea:ue(t.reduce((s,o)=>s+o.totalArea,0),2)}}function mu(n){return!!(n&&typeof n=="object"&&n.schemaVersion==="1.0"&&Array.isArray(n.floors))}function gu(n){return!!(n&&typeof n=="object"&&!n.schemaVersion&&Array.isArray(n.rooms))}var sm={oak:"light_oak",walnut:"walnut",tile:"tile",stone:"stone"};function om(n="",e=""){let t=`${n} ${e}`.toLowerCase();return/master|主卧|主人房/.test(t)?"master_bedroom":/kid|child|儿童/.test(t)?"kids_room":/bed|卧|sleep/.test(t)?"bedroom":/bath|toilet|wc|卫|浴/.test(t)?"bathroom":/kitchen|厨/.test(t)?"kitchen":/dining|餐/.test(t)?"dining_room":/balcony|terrace|阳/.test(t)?"balcony":/study|office|书房/.test(t)?"study":/hall|entry|foyer|玄关|走廊|过道/.test(t)?"hallway":/living|main|studio|客|起居/.test(t)?"living_room":/storage|closet|储物|衣帽/.test(t)?"storage":/laundry|utility|洗衣/.test(t)?"laundry":"other"}function am(n,e={}){if(mu(n))return structuredClone(n);if(!gu(n))throw new Error("Unsupported floor plan format for migration");let t=Number.isFinite(n.wallHeight)?n.wallHeight:2.7,i=Array.isArray(n.levels)&&n.levels.length?n.levels:[{id:"floor_1",name:e.defaultFloorName||"\u4E00\u5C42",wallHeight:t}],r=i[0].id,s=i.map((a,l)=>{let c=Number.isFinite(a.wallHeight)?a.wallHeight:t,h=(n.rooms||[]).filter(_=>(_.level??r)===a.id).map(_=>({id:_.id,name:_.name||_.id,type:om(_.id,_.name),polygon:Array.isArray(_.polygon)?_.polygon:Gi(_.rect),floorMaterial:sm[_.floor]||_.floor||"light_oak",wallMaterial:"warm_white"})),d=new Set(h.map(_=>_.id)),u=(n.openings||[]).filter(_=>(_.level??r)===a.id).map((_,p)=>{let m=_.type==="window"?"window":_.type==="open"?"opening":"door",x=m==="window"?_.sill??.85:0,v=_.head??2.1;return{id:_.id||`${a.id}_${m}_${p+1}`,kind:m,subtype:m==="door"?"single":m==="window"?"standard":"open_passage",from:_.from,to:_.to,sillHeight:ue(x),height:ue(Math.max(.4,v-x))}}),f=(n.furniture||[]).filter(_=>(_.level??r)===a.id&&_.type!=="plant").map((_,p)=>{let m=Nn(_.type)||_.type,x=$n(m),v={width:_.width??_.size?.[0]??x?.dimensions.width??.8,depth:_.depth??_.size?.[1]??x?.dimensions.depth??.6,height:_.height??x?.dimensions.height??.75};return{id:_.id||`${a.id}_${m}_${p+1}`,type:m,subtype:_.upper?"with_upper":x?.subtypes?.[0]||"standard",position:_.pos||_.position||[0,0],elevation:_.y??0,rotation:_.rot??0,dimensions:v,..._.color?{color:_.color}:{}}}),g=(n.lights||[]).filter(_=>!_.seasonal&&d.has(_.room)).map(_=>({id:_.id,name:_.name||_.id,kind:"light",subtype:_.type||"ceiling",roomId:_.room,position:_.pos,elevation:_.y??Math.max(1.8,c-.12),rotation:_.rot??0,..._.length?{length:_.length}:{},capabilities:Array.isArray(_.capabilities)?[..._.capabilities]:["brightness"]}));return{id:a.id,name:a.name||a.id,levelIndex:l,height:c,...Number.isFinite(n.interiorWallHeight)?{interiorWallHeight:Math.min(n.interiorWallHeight,c)}:{},rooms:h,walls:[],openings:u,furniture:f,deviceAnchors:g}});if(Number.isFinite(n.interiorWallHeight)){let a=Tn({floors:s});for(let[l,c]of s.entries()){let{walls:h,openings:d}=a.floors[l],u=new Set(h.filter(f=>f.kind==="interior").map(f=>f.id));for(let f of d){if(!u.has(f.wallId))continue;let g=ue(f.sillHeight+f.height);g>c.interiorWallHeight&&(c.interiorWallHeight=Math.min(g,c.height))}}}let o=n.metadata?.scaleCalibrated===!0&&n.metadata?.estimatedDimensions!==!0;return{schemaVersion:"1.0",id:(n.id||n.name||"home").toLowerCase().replace(/[^a-z0-9_.-]+/g,"_").replace(/^[^a-z0-9]+/,"")||"home",name:n.name||"Home",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south"},theme:e.theme||"natural",camera:{azimuth:n.camera?.azimuth??30,elevation:n.camera?.elevation??48,mode:"isometric"},floors:s,metadata:{source:"migrated_legacy_v1",scaleCalibrated:o,estimatedDimensions:!o,revision:1}}}function So(n,e={}){if(mu(n))return structuredClone(n);if(gu(n))return am(n,e);throw new Error('Unrecognized floor plan format: expected schemaVersion "1.0" with floors[] or legacy rooms[]')}var _u=/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/,lm=/^#[0-9a-fA-F]{6}$/;function yu(n,e,t,i,r,s=null){return{severity:n,code:e,path:t,...s?{objectId:s}:{},message:i,suggestion:r}}function Wi(n){return Array.isArray(n)&&n.length===2&&Number.isFinite(n[0])&&Number.isFinite(n[1])&&Math.abs(n[0])<=pt.maxCoordinateAbs&&Math.abs(n[1])<=pt.maxCoordinateAbs}function gn(n){let e=[],t=(u,f,g,_,p)=>e.push(yu("error",u,f,g,_,p)),i=(u,f,g,_,p)=>e.push(yu("warning",u,f,g,_,p));if(!n||typeof n!="object"||Array.isArray(n))return t("INVALID_ROOT","$","Floor plan must be a JSON object.",'Provide a valid JSON object matching schemaVersion "1.0".'),wo(e,null);if(n.schemaVersion!=="1.0"&&t("INVALID_SCHEMA_VERSION","$.schemaVersion",`Expected schemaVersion "${"1.0"}", got ${JSON.stringify(n.schemaVersion)}.`,`Set "schemaVersion": "${"1.0"}".`),(typeof n.id!="string"||!_u.test(n.id))&&t("INVALID_ID","$.id",`Invalid home id "${n.id}".`,"Use 1\u201364 alphanumeric, underscore, dot, or hyphen characters starting with a letter or digit."),n.units!=="m"&&t("INVALID_UNITS","$.units",`Units must be "m" (meters), got ${JSON.stringify(n.units)}.`,'Convert all dimensions and coordinates to meters and set "units": "m".'),n.theme!=null&&!us.includes(n.theme)&&t("INVALID_THEME","$.theme",`Unknown theme "${n.theme}".`,`Use one of: ${us.join(", ")}.`),!Array.isArray(n.floors)||n.floors.length===0)return t("MISSING_FLOORS","$.floors",'Plan must include at least one floor in "floors".',"Add at least one floor with id, name, height, and rooms."),wo(e,null);n.floors.length>pt.maxFloors&&t("LIMIT_EXCEEDED","$.floors",`Too many floors (${n.floors.length} > ${pt.maxFloors}).`,`Keep floor count <= ${pt.maxFloors}.`);let r=new Map,s=(u,f,g)=>typeof u!="string"||!_u.test(u)?(t("INVALID_ID",f,`${g} has invalid id ${JSON.stringify(u)}.`,"Provide a valid unique ID matching ^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$."),!1):r.has(u)?(t("DUPLICATE_ID",f,`Duplicate id "${u}" (already used at ${r.get(u)}).`,"Rename one of the objects so every ID is unique across the plan.",u),!1):(r.set(u,f),!0),o=0,a=0,l=0,c=0,h=0;for(let u=0;u<n.floors.length;u++){let f=n.floors[u],g=`$.floors[${u}]`;if(!f||typeof f!="object"){t("INVALID_FLOOR",g,"Floor entry must be an object.","Provide an object with id, name, height, and rooms.");continue}s(f.id,`${g}.id`,"Floor"),(typeof f.name!="string"||!f.name.trim())&&t("MISSING_NAME",`${g}.name`,`Floor "${f.id}" is missing a name.`,'Set a human-readable floor name (e.g. "\u4E00\u5C42" or "Ground Floor").',f.id),(!Number.isFinite(f.height)||f.height<pt.minWallHeight||f.height>pt.maxWallHeight)&&t("INVALID_FLOOR_HEIGHT",`${g}.height`,`Floor "${f.id}" height (${f.height}m) is outside valid range [${pt.minWallHeight}, ${pt.maxWallHeight}]m.`,"Set a realistic ceiling height in meters (typically 2.6\u20133.2m).",f.id);let _=Array.isArray(f.rooms)?f.rooms:[],p=Array.isArray(f.walls)?f.walls:[],m=Array.isArray(f.openings)?f.openings:[],x=Array.isArray(f.furniture)?f.furniture:[],v=Array.isArray(f.deviceAnchors)?f.deviceAnchors:[];o+=_.length,a+=p.length,l+=m.length,c+=x.length,h+=v.length,_.length===0&&i("EMPTY_FLOOR",`${g}.rooms`,`Floor "${f.id}" has no rooms yet.`,"Add at least one room polygon to this floor.",f.id);let b=new Set,E=[];for(let S=0;S<_.length;S++){let w=_[S],y=`${g}.rooms[${S}]`;if(!w||typeof w!="object"){t("INVALID_ROOM",y,"Room entry must be an object.","Provide a room with id, name, and polygon.");continue}if(s(w.id,`${y}.id`,"Room")&&b.add(w.id),(typeof w.name!="string"||!w.name.trim())&&t("MISSING_NAME",`${y}.name`,`Room "${w.id}" is missing a name.`,'Set a room name (e.g. "\u5BA2\u5385" or "Living Room").',w.id),w.type!=null&&!Vl.includes(w.type)&&i("UNKNOWN_ROOM_TYPE",`${y}.type`,`Room "${w.id}" has unrecognized type "${w.type}".`,`Use one of: ${Vl.join(", ")}.`,w.id),!Array.isArray(w.polygon)||w.polygon.length<3){t("INVALID_POLYGON",`${y}.polygon`,`Room "${w.id}" must have a polygon with at least 3 [x, z] points.`,"Provide polygon: [[x1,z1],[x2,z2],[x3,z3],...].",w.id);continue}if(w.polygon.length>pt.maxPolygonVertices){t("LIMIT_EXCEEDED",`${y}.polygon`,`Room "${w.id}" polygon has ${w.polygon.length} vertices (max ${pt.maxPolygonVertices}).`,"Simplify the room polygon.",w.id);continue}let T=w.polygon.findIndex(F=>!Wi(F));if(T!==-1){t("INVALID_COORDINATE",`${y}.polygon[${T}]`,`Room "${w.id}" has invalid or out-of-range coordinate at vertex ${T}.`,`Use finite [x, z] meters within \xB1${pt.maxCoordinateAbs}m.`,w.id);continue}let C=ds(w.polygon);if(C.length<3){t("DEGENERATE_POLYGON",`${y}.polygon`,`Room "${w.id}" has fewer than 3 distinct vertices.`,"Remove duplicate points and specify a valid closed polygon.",w.id);continue}if(C.length<w.polygon.length&&i("DUPLICATE_VERTICES",`${y}.polygon`,`Room "${w.id}" contains consecutive duplicate vertices.`,"Run repair_plan or remove repeated vertices.",w.id),lu(C)){t("SELF_INTERSECTING_POLYGON",`${y}.polygon`,`Room "${w.id}" polygon is self-intersecting.`,"Order vertices cleanly around the room perimeter without crossing edges.",w.id);continue}let N=bo(C);if(N<.25){t("DEGENERATE_AREA",`${y}.polygon`,`Room "${w.id}" area is too small (${ue(N,3)} m\xB2).`,"Verify coordinates are in meters (not millimeters or centimeters) and check polygon vertices.",w.id);continue}N>400&&i("UNUSUAL_ROOM_SIZE",`${y}.polygon`,`Room "${w.id}" area is unusually large (${ue(N,1)} m\xB2).`,"Double-check units are in meters rather than millimeters or centimeters.",w.id),E.push({room:w,poly:C,path:y})}for(let S=0;S<E.length;S++)for(let w=S+1;w<E.length;w++)hu(E[S].poly,E[w].poly,.02)&&t("OVERLAPPING_ROOMS",E[w].path,`Rooms "${E[S].room.id}" and "${E[w].room.id}" overlap in floor area.`,"Adjust room polygons so adjacent rooms share boundary edges without overlapping interiors.",E[w].room.id);for(let S=0;S<p.length;S++){let w=p[S],y=`${g}.walls[${S}]`;if(!w||typeof w!="object"){t("INVALID_WALL",y,"Wall entry must be an object.","Provide id, start, and end.");continue}if(s(w.id,`${y}.id`,"Wall"),!Wi(w.start)||!Wi(w.end)){t("INVALID_COORDINATE",y,`Wall "${w.id}" requires valid [x, z] start and end points.`,"Provide numeric [x, z] coordinates in meters.",w.id);continue}let T=sn(w.start,w.end);T<.05&&t("DEGENERATE_WALL",y,`Wall "${w.id}" is too short (${ue(T,3)}m).`,"Remove zero-length wall or verify start/end coordinates.",w.id),w.thickness!=null&&(!Number.isFinite(w.thickness)||w.thickness<pt.minWallThickness||w.thickness>pt.maxWallThickness)&&t("INVALID_WALL_THICKNESS",`${y}.thickness`,`Wall "${w.id}" thickness ${w.thickness}m is outside [${pt.minWallThickness}, ${pt.maxWallThickness}]m.`,"Use typical thickness 0.10\u20130.24m.",w.id),w.kind!=null&&!Gl.includes(w.kind)&&t("INVALID_WALL_KIND",`${y}.kind`,`Wall "${w.id}" has unknown kind "${w.kind}".`,`Use one of: ${Gl.join(", ")}.`,w.id)}for(let S=0;S<m.length;S++){let w=m[S],y=`${g}.openings[${S}]`;if(!w||typeof w!="object"){t("INVALID_OPENING",y,"Opening entry must be an object.","Provide id, kind, and either (wallId, offset, width) or (from, to).");continue}s(w.id,`${y}.id`,"Opening"),Wl.includes(w.kind)||t("INVALID_OPENING_KIND",`${y}.kind`,`Opening "${w.id}" has invalid kind "${w.kind}".`,`Use one of: ${Wl.join(", ")}.`,w.id),w.kind==="door"&&w.subtype&&!Xl.includes(w.subtype)&&i("UNKNOWN_SUBTYPE",`${y}.subtype`,`Door "${w.id}" has unknown subtype "${w.subtype}".`,`Use one of: ${Xl.join(", ")}.`,w.id),w.kind==="window"&&w.subtype&&!$l.includes(w.subtype)&&i("UNKNOWN_SUBTYPE",`${y}.subtype`,`Window "${w.id}" has unknown subtype "${w.subtype}".`,`Use one of: ${$l.join(", ")}.`,w.id),w.kind==="opening"&&w.subtype&&!ql.includes(w.subtype)&&i("UNKNOWN_SUBTYPE",`${y}.subtype`,`Opening "${w.id}" has unknown subtype "${w.subtype}".`,`Use one of: ${ql.join(", ")}.`,w.id);let T=typeof w.wallId=="string"&&Number.isFinite(w.offset)&&Number.isFinite(w.width),C=Wi(w.from)&&Wi(w.to);!T&&!C&&t("OPENING_LOCATION_MISSING",y,`Opening "${w.id}" must specify either (wallId, offset, width) or (from, to).`,'Provide "from": [x1,z1] and "to": [x2,z2] along a wall, or wallId + offset + width.',w.id)}for(let S=0;S<x.length;S++){let w=x[S],y=`${g}.furniture[${S}]`;if(!w||typeof w!="object"){t("INVALID_FURNITURE",y,"Furniture entry must be an object.","Provide id, type, and position.");continue}if(s(w.id,`${y}.id`,"Furniture"),Nn(w.type)||i("UNKNOWN_FURNITURE_TYPE",`${y}.type`,`Furniture "${w.id}" uses non-catalog type "${w.type}".`,"Call get_furniture_catalog to see supported parametric furniture types.",w.id),Wi(w.position)||t("INVALID_COORDINATE",`${y}.position`,`Furniture "${w.id}" needs valid [x, z] position.`,"Provide [x, z] coordinates in meters inside its room.",w.id),w.roomId&&!b.has(w.roomId)&&t("UNKNOWN_ROOM_REF",`${y}.roomId`,`Furniture "${w.id}" references unknown room "${w.roomId}" on floor "${f.id}".`,`Use an existing room ID on floor "${f.id}" or omit roomId for automatic detection.`,w.id),w.color&&!lm.test(w.color)&&t("INVALID_COLOR",`${y}.color`,`Furniture "${w.id}" color "${w.color}" must be a 6-digit hex color.`,'Use "#rrggbb" format (e.g. "#efe6d5").',w.id),w.dimensions)for(let T of["width","depth","height"]){let C=w.dimensions[T];C!=null&&(!Number.isFinite(C)||C<=0||C>20)&&t("INVALID_DIMENSIONS",`${y}.dimensions.${T}`,`Furniture "${w.id}" ${T} (${C}m) is invalid.`,"Specify positive dimensions in meters.",w.id)}}for(let S=0;S<v.length;S++){let w=v[S],y=`${g}.deviceAnchors[${S}]`;if(!w||typeof w!="object"){t("INVALID_ANCHOR",y,"Device anchor must be an object.","Provide id, name, kind, roomId, position.");continue}s(w.id,`${y}.id`,"DeviceAnchor"),Yl.includes(w.kind)||t("INVALID_ANCHOR_KIND",`${y}.kind`,`DeviceAnchor "${w.id}" has invalid kind "${w.kind}".`,`Use one of: ${Yl.join(", ")}.`,w.id),b.has(w.roomId)||t("UNKNOWN_ROOM_REF",`${y}.roomId`,`DeviceAnchor "${w.id}" references unknown room "${w.roomId}".`,"Set roomId to a valid room on this floor.",w.id),Wi(w.position)||t("INVALID_COORDINATE",`${y}.position`,`DeviceAnchor "${w.id}" needs valid [x, z] position.`,"Provide [x, z] meters.",w.id)}}o>pt.maxRooms&&t("LIMIT_EXCEEDED","$.floors",`Total rooms (${o}) exceeds limit ${pt.maxRooms}.`,"Reduce room count."),a>pt.maxWalls&&t("LIMIT_EXCEEDED","$.floors",`Total explicit walls (${a}) exceeds limit ${pt.maxWalls}.`,"Reduce explicit wall count."),l>pt.maxOpenings&&t("LIMIT_EXCEEDED","$.floors",`Total openings (${l}) exceeds limit ${pt.maxOpenings}.`,"Reduce opening count."),c>pt.maxFurniture&&t("LIMIT_EXCEEDED","$.floors",`Total furniture (${c}) exceeds limit ${pt.maxFurniture}.`,"Reduce furniture count."),h>pt.maxDeviceAnchors&&t("LIMIT_EXCEEDED","$.floors",`Total device anchors (${h}) exceeds limit ${pt.maxDeviceAnchors}.`,"Reduce anchor count.");let d=null;try{d=Tn(n)}catch(u){return t("NORMALIZATION_FAILED","$",`Could not build geometric model: ${u.message}`,"Fix structural errors above first."),wo(e,null)}for(let u=0;u<d.floors.length;u++){let f=d.floors[u],g=`$.floors[${u}]`,_=new Map(f.walls.map(x=>[x.id,x])),p=new Map(f.rooms.map(x=>[x.id,x])),m=new Map;for(let x=0;x<f.openings.length;x++){let v=f.openings[x],b=`${g}.openings[${x}]`;if(!v.hostAttached||!v.wallId||!_.has(v.wallId)){t("OPENING_ORPHANED",b,`Opening "${v.id}" does not lie on any wall on floor "${f.id}".`,'Move opening "from"/"to" coordinates onto an existing room boundary or wall, or run repair_plan to snap it.',v.id);continue}let E=_.get(v.wallId);v.width<.3&&t("OPENING_TOO_NARROW",b,`Opening "${v.id}" width (${v.width}m) is smaller than 0.3m.`,"Increase width to realistic dimensions (doors ~0.8\u20131.8m, windows ~0.6\u20133.0m).",v.id),(v.offset<-.02||v.offset+v.width>E.length+.02)&&t("OPENING_OUT_OF_WALL",b,`Opening "${v.id}" ([${v.offset}, ${ue(v.offset+v.width)}]m) extends past host wall "${E.id}" (length ${E.length}m).`,`Adjust offset and width so 0 <= offset and offset + width <= ${E.length}.`,v.id);let S=v.sillHeight+v.height;S>E.height+.05&&t("OPENING_EXCEEDS_WALL_HEIGHT",b,`Opening "${v.id}" top (${ue(S)}m = sill ${v.sillHeight}m + height ${v.height}m) exceeds wall height (${E.height}m).`,`Reduce opening height or sillHeight so sillHeight + height <= ${E.height}m.`,v.id),m.has(E.id)||m.set(E.id,[]),m.get(E.id).push({o:v,oPath:b})}for(let[x,v]of m){v.sort((b,E)=>b.o.offset-E.o.offset);for(let b=0;b<v.length-1;b++){let E=v[b],S=v[b+1];E.o.offset+E.o.width>S.o.offset+.02&&t("OVERLAPPING_OPENINGS",S.oPath,`Openings "${E.o.id}" and "${S.o.id}" overlap on wall "${x}".`,"Separate their positions or adjust their widths so they do not intersect.",S.o.id)}}for(let x=0;x<f.furniture.length;x++){let v=f.furniture[x],b=`${g}.furniture[${x}]`,E=$n(v.type),S=v.roomId?p.get(v.roomId):f.rooms.find(C=>Ht(v.position,C.polygon,!0,.05));if(!S){t("FURNITURE_OUT_OF_BOUNDS",b,`Furniture "${v.id}" at [${v.position[0]}, ${v.position[1]}] is outside all rooms on floor "${f.id}".`,"Move the furniture inside its target room polygon or run repair_plan.",v.id);continue}let w=E?.mount==="wall"||E?.mount==="wall_or_surface"?.16:.08;if(!Ht(v.position,S.polygon,!0,w)){t("FURNITURE_OUTSIDE_ASSIGNED_ROOM",b,`Furniture "${v.id}" center [${v.position[0]}, ${v.position[1]}] lies outside assigned room "${S.id}".`,`Move "${v.id}" inside room "${S.id}" or update its roomId.`,v.id);continue}let T=uu(v.position,v.dimensions.width,v.dimensions.depth,v.rotation).filter(C=>!Ht(C,S.polygon,!0,.12)).length;T>0&&i("FURNITURE_PROTRUDES_WALL",b,`Furniture "${v.id}" (${v.dimensions.width}\xD7${v.dimensions.depth}m) extends slightly beyond room "${S.id}" boundary (${T}/4 corners).`,`Nudge "${v.id}" inward from the wall or reduce its dimensions.`,v.id)}for(let x=0;x<f.deviceAnchors.length;x++){let v=f.deviceAnchors[x],b=p.get(v.roomId);b&&!Ht(v.position,b.polygon,!0,.15)&&i("ANCHOR_OUTSIDE_ROOM",`${g}.deviceAnchors[${x}]`,`DeviceAnchor "${v.id}" at [${v.position[0]}, ${v.position[1]}] is outside room "${b.id}".`,`Move anchor inside room "${b.id}" or update roomId.`,v.id)}}return wo(e,d)}function wo(n,e){let t=n.filter(r=>r.severity==="error"),i=n.filter(r=>r.severity==="warning");return{valid:t.length===0,errorCount:t.length,warningCount:i.length,errors:t,warnings:i,issues:n,stats:e?{floors:e.floors.length,rooms:e.floors.reduce((r,s)=>r+s.rooms.length,0),walls:e.floors.reduce((r,s)=>r+s.walls.length,0),sharedWalls:e.floors.reduce((r,s)=>r+s.walls.filter(o=>o.rooms.length>1).length,0),openings:e.floors.reduce((r,s)=>r+s.openings.length,0),furniture:e.floors.reduce((r,s)=>r+s.furniture.length,0),deviceAnchors:e.floors.reduce((r,s)=>r+s.deviceAnchors.length,0),totalAreaM2:e.totalArea}:null,normalized:e}}var cm=new Set(["__proto__","constructor","prototype"]);function fs(n,e=0){if(e>24)throw new Error("Input nesting depth exceeds maximum allowed limit (24).");if(n===null||typeof n!="object")return n;if(Array.isArray(n))return n.map(i=>fs(i,e+1));let t={};for(let[i,r]of Object.entries(n))cm.has(i)||i==="link"||i==="tuya"||i==="stream"||i==="bindings"||(t[i]=fs(r,e+1));return t}function xu(n,e={}){if(typeof n!="string")throw new Error("JSON input must be a string.");let t=new TextEncoder().encode(n).length,i=e.maxBytes??pt.maxFileBytes;if(t>i)throw new Error(`JSON file size (${t} bytes) exceeds limit (${i} bytes).`);let r;try{r=JSON.parse(n)}catch(l){throw new SyntaxError(`Invalid JSON syntax: ${l.message}`,{cause:l})}let s=fs(r),o=e.migrateLegacy!==!1?So(s):s,a=gn(o);return{plan:o,validation:a}}function vu(n,{indent:e=2}={}){return JSON.stringify(n,null,e)+`
`}function Uu(n){return typeof n>"u"||n===null}function hm(n){return typeof n=="object"&&n!==null}function um(n){return Array.isArray(n)?n:Uu(n)?[]:[n]}function dm(n,e){var t,i,r,s;if(e)for(s=Object.keys(e),t=0,i=s.length;t<i;t+=1)r=s[t],n[r]=e[r];return n}function fm(n,e){var t="",i;for(i=0;i<e;i+=1)t+=n;return t}function pm(n){return n===0&&Number.NEGATIVE_INFINITY===1/n}var mm=Uu,gm=hm,_m=um,ym=fm,xm=pm,vm=dm,Bt={isNothing:mm,isObject:gm,toArray:_m,repeat:ym,isNegativeZero:xm,extend:vm};function Ou(n,e){var t="",i=n.reason||"(unknown reason)";return n.mark?(n.mark.name&&(t+='in "'+n.mark.name+'" '),t+="("+(n.mark.line+1)+":"+(n.mark.column+1)+")",!e&&n.mark.snippet&&(t+=`

`+n.mark.snippet),i+" "+t):i}function ms(n,e){Error.call(this),this.name="YAMLException",this.reason=n,this.mark=e,this.message=Ou(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}ms.prototype=Object.create(Error.prototype);ms.prototype.constructor=ms;ms.prototype.toString=function(e){return this.name+": "+Ou(this,e)};var on=ms;function jl(n,e,t,i,r){var s="",o="",a=Math.floor(r/2)-1;return i-e>a&&(s=" ... ",e=i-a+s.length),t-i>a&&(o=" ...",t=i+a-o.length),{str:s+n.slice(e,t).replace(/\t/g,"\u2192")+o,pos:i-e+s.length}}function Ql(n,e){return Bt.repeat(" ",e-n.length)+n}function bm(n,e){if(e=Object.create(e||null),!n.buffer)return null;e.maxLength||(e.maxLength=79),typeof e.indent!="number"&&(e.indent=1),typeof e.linesBefore!="number"&&(e.linesBefore=3),typeof e.linesAfter!="number"&&(e.linesAfter=2);for(var t=/\r?\n|\r|\0/g,i=[0],r=[],s,o=-1;s=t.exec(n.buffer);)r.push(s.index),i.push(s.index+s[0].length),n.position<=s.index&&o<0&&(o=i.length-2);o<0&&(o=i.length-1);var a="",l,c,h=Math.min(n.line+e.linesAfter,r.length).toString().length,d=e.maxLength-(e.indent+h+3);for(l=1;l<=e.linesBefore&&!(o-l<0);l++)c=jl(n.buffer,i[o-l],r[o-l],n.position-(i[o]-i[o-l]),d),a=Bt.repeat(" ",e.indent)+Ql((n.line-l+1).toString(),h)+" | "+c.str+`
`+a;for(c=jl(n.buffer,i[o],r[o],n.position,d),a+=Bt.repeat(" ",e.indent)+Ql((n.line+1).toString(),h)+" | "+c.str+`
`,a+=Bt.repeat("-",e.indent+h+3+c.pos)+`^
`,l=1;l<=e.linesAfter&&!(o+l>=r.length);l++)c=jl(n.buffer,i[o+l],r[o+l],n.position-(i[o]-i[o+l]),d),a+=Bt.repeat(" ",e.indent)+Ql((n.line+l+1).toString(),h)+" | "+c.str+`
`;return a.replace(/\n$/,"")}var Mm=bm,Sm=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],wm=["scalar","sequence","mapping"];function Em(n){var e={};return n!==null&&Object.keys(n).forEach(function(t){n[t].forEach(function(i){e[String(i)]=t})}),e}function Am(n,e){if(e=e||{},Object.keys(e).forEach(function(t){if(Sm.indexOf(t)===-1)throw new on('Unknown option "'+t+'" is met in definition of "'+n+'" YAML type.')}),this.options=e,this.tag=n,this.kind=e.kind||null,this.resolve=e.resolve||function(){return!0},this.construct=e.construct||function(t){return t},this.instanceOf=e.instanceOf||null,this.predicate=e.predicate||null,this.represent=e.represent||null,this.representName=e.representName||null,this.defaultStyle=e.defaultStyle||null,this.multi=e.multi||!1,this.styleAliases=Em(e.styleAliases||null),wm.indexOf(this.kind)===-1)throw new on('Unknown kind "'+this.kind+'" is specified for "'+n+'" YAML type.')}var $t=Am;function bu(n,e){var t=[];return n[e].forEach(function(i){var r=t.length;t.forEach(function(s,o){s.tag===i.tag&&s.kind===i.kind&&s.multi===i.multi&&(r=o)}),t[r]=i}),t}function Tm(){var n={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}},e,t;function i(r){r.multi?(n.multi[r.kind].push(r),n.multi.fallback.push(r)):n[r.kind][r.tag]=n.fallback[r.tag]=r}for(e=0,t=arguments.length;e<t;e+=1)arguments[e].forEach(i);return n}function tc(n){return this.extend(n)}tc.prototype.extend=function(e){var t=[],i=[];if(e instanceof $t)i.push(e);else if(Array.isArray(e))i=i.concat(e);else if(e&&(Array.isArray(e.implicit)||Array.isArray(e.explicit)))e.implicit&&(t=t.concat(e.implicit)),e.explicit&&(i=i.concat(e.explicit));else throw new on("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");t.forEach(function(s){if(!(s instanceof $t))throw new on("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(s.loadKind&&s.loadKind!=="scalar")throw new on("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(s.multi)throw new on("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),i.forEach(function(s){if(!(s instanceof $t))throw new on("Specified list of YAML types (or a single Type object) contains a non-Type object.")});var r=Object.create(tc.prototype);return r.implicit=(this.implicit||[]).concat(t),r.explicit=(this.explicit||[]).concat(i),r.compiledImplicit=bu(r,"implicit"),r.compiledExplicit=bu(r,"explicit"),r.compiledTypeMap=Tm(r.compiledImplicit,r.compiledExplicit),r};var Bu=tc,ku=new $t("tag:yaml.org,2002:str",{kind:"scalar",construct:function(n){return n!==null?n:""}}),zu=new $t("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(n){return n!==null?n:[]}}),Hu=new $t("tag:yaml.org,2002:map",{kind:"mapping",construct:function(n){return n!==null?n:{}}}),Vu=new Bu({explicit:[ku,zu,Hu]});function Cm(n){if(n===null)return!0;var e=n.length;return e===1&&n==="~"||e===4&&(n==="null"||n==="Null"||n==="NULL")}function Im(){return null}function Rm(n){return n===null}var Gu=new $t("tag:yaml.org,2002:null",{kind:"scalar",resolve:Cm,construct:Im,predicate:Rm,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"});function Pm(n){if(n===null)return!1;var e=n.length;return e===4&&(n==="true"||n==="True"||n==="TRUE")||e===5&&(n==="false"||n==="False"||n==="FALSE")}function Lm(n){return n==="true"||n==="True"||n==="TRUE"}function Nm(n){return Object.prototype.toString.call(n)==="[object Boolean]"}var Wu=new $t("tag:yaml.org,2002:bool",{kind:"scalar",resolve:Pm,construct:Lm,predicate:Nm,represent:{lowercase:function(n){return n?"true":"false"},uppercase:function(n){return n?"TRUE":"FALSE"},camelcase:function(n){return n?"True":"False"}},defaultStyle:"lowercase"});function Dm(n){return 48<=n&&n<=57||65<=n&&n<=70||97<=n&&n<=102}function Fm(n){return 48<=n&&n<=55}function Um(n){return 48<=n&&n<=57}function Om(n){if(n===null)return!1;var e=n.length,t=0,i=!1,r;if(!e)return!1;if(r=n[t],(r==="-"||r==="+")&&(r=n[++t]),r==="0"){if(t+1===e)return!0;if(r=n[++t],r==="b"){for(t++;t<e;t++)if(r=n[t],r!=="_"){if(r!=="0"&&r!=="1")return!1;i=!0}return i&&r!=="_"}if(r==="x"){for(t++;t<e;t++)if(r=n[t],r!=="_"){if(!Dm(n.charCodeAt(t)))return!1;i=!0}return i&&r!=="_"}if(r==="o"){for(t++;t<e;t++)if(r=n[t],r!=="_"){if(!Fm(n.charCodeAt(t)))return!1;i=!0}return i&&r!=="_"}}if(r==="_")return!1;for(;t<e;t++)if(r=n[t],r!=="_"){if(!Um(n.charCodeAt(t)))return!1;i=!0}return!(!i||r==="_")}function Bm(n){var e=n,t=1,i;if(e.indexOf("_")!==-1&&(e=e.replace(/_/g,"")),i=e[0],(i==="-"||i==="+")&&(i==="-"&&(t=-1),e=e.slice(1),i=e[0]),e==="0")return 0;if(i==="0"){if(e[1]==="b")return t*parseInt(e.slice(2),2);if(e[1]==="x")return t*parseInt(e.slice(2),16);if(e[1]==="o")return t*parseInt(e.slice(2),8)}return t*parseInt(e,10)}function km(n){return Object.prototype.toString.call(n)==="[object Number]"&&n%1===0&&!Bt.isNegativeZero(n)}var Xu=new $t("tag:yaml.org,2002:int",{kind:"scalar",resolve:Om,construct:Bm,predicate:km,represent:{binary:function(n){return n>=0?"0b"+n.toString(2):"-0b"+n.toString(2).slice(1)},octal:function(n){return n>=0?"0o"+n.toString(8):"-0o"+n.toString(8).slice(1)},decimal:function(n){return n.toString(10)},hexadecimal:function(n){return n>=0?"0x"+n.toString(16).toUpperCase():"-0x"+n.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),zm=new RegExp("^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function Hm(n){return!(n===null||!zm.test(n)||n[n.length-1]==="_")}function Vm(n){var e,t;return e=n.replace(/_/g,"").toLowerCase(),t=e[0]==="-"?-1:1,"+-".indexOf(e[0])>=0&&(e=e.slice(1)),e===".inf"?t===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:e===".nan"?NaN:t*parseFloat(e,10)}var Gm=/^[-+]?[0-9]+e/;function Wm(n,e){var t;if(isNaN(n))switch(e){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===n)switch(e){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===n)switch(e){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(Bt.isNegativeZero(n))return"-0.0";return t=n.toString(10),Gm.test(t)?t.replace("e",".e"):t}function Xm(n){return Object.prototype.toString.call(n)==="[object Number]"&&(n%1!==0||Bt.isNegativeZero(n))}var $u=new $t("tag:yaml.org,2002:float",{kind:"scalar",resolve:Hm,construct:Vm,predicate:Xm,represent:Wm,defaultStyle:"lowercase"}),qu=Vu.extend({implicit:[Gu,Wu,Xu,$u]}),Yu=qu,Zu=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),Ju=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function $m(n){return n===null?!1:Zu.exec(n)!==null||Ju.exec(n)!==null}function qm(n){var e,t,i,r,s,o,a,l=0,c=null,h,d,u;if(e=Zu.exec(n),e===null&&(e=Ju.exec(n)),e===null)throw new Error("Date resolve error");if(t=+e[1],i=+e[2]-1,r=+e[3],!e[4])return new Date(Date.UTC(t,i,r));if(s=+e[4],o=+e[5],a=+e[6],e[7]){for(l=e[7].slice(0,3);l.length<3;)l+="0";l=+l}return e[9]&&(h=+e[10],d=+(e[11]||0),c=(h*60+d)*6e4,e[9]==="-"&&(c=-c)),u=new Date(Date.UTC(t,i,r,s,o,a,l)),c&&u.setTime(u.getTime()-c),u}function Ym(n){return n.toISOString()}var Ku=new $t("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:$m,construct:qm,instanceOf:Date,represent:Ym});function Zm(n){return n==="<<"||n===null}var ju=new $t("tag:yaml.org,2002:merge",{kind:"scalar",resolve:Zm}),oc=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function Jm(n){if(n===null)return!1;var e,t,i=0,r=n.length,s=oc;for(t=0;t<r;t++)if(e=s.indexOf(n.charAt(t)),!(e>64)){if(e<0)return!1;i+=6}return i%8===0}function Km(n){var e,t,i=n.replace(/[\r\n=]/g,""),r=i.length,s=oc,o=0,a=[];for(e=0;e<r;e++)e%4===0&&e&&(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)),o=o<<6|s.indexOf(i.charAt(e));return t=r%4*6,t===0?(a.push(o>>16&255),a.push(o>>8&255),a.push(o&255)):t===18?(a.push(o>>10&255),a.push(o>>2&255)):t===12&&a.push(o>>4&255),new Uint8Array(a)}function jm(n){var e="",t=0,i,r,s=n.length,o=oc;for(i=0;i<s;i++)i%3===0&&i&&(e+=o[t>>18&63],e+=o[t>>12&63],e+=o[t>>6&63],e+=o[t&63]),t=(t<<8)+n[i];return r=s%3,r===0?(e+=o[t>>18&63],e+=o[t>>12&63],e+=o[t>>6&63],e+=o[t&63]):r===2?(e+=o[t>>10&63],e+=o[t>>4&63],e+=o[t<<2&63],e+=o[64]):r===1&&(e+=o[t>>2&63],e+=o[t<<4&63],e+=o[64],e+=o[64]),e}function Qm(n){return Object.prototype.toString.call(n)==="[object Uint8Array]"}var Qu=new $t("tag:yaml.org,2002:binary",{kind:"scalar",resolve:Jm,construct:Km,predicate:Qm,represent:jm}),e0=Object.prototype.hasOwnProperty,t0=Object.prototype.toString;function n0(n){if(n===null)return!0;var e=[],t,i,r,s,o,a=n;for(t=0,i=a.length;t<i;t+=1){if(r=a[t],o=!1,t0.call(r)!=="[object Object]")return!1;for(s in r)if(e0.call(r,s))if(!o)o=!0;else return!1;if(!o)return!1;if(e.indexOf(s)===-1)e.push(s);else return!1}return!0}function i0(n){return n!==null?n:[]}var ed=new $t("tag:yaml.org,2002:omap",{kind:"sequence",resolve:n0,construct:i0}),r0=Object.prototype.toString;function s0(n){if(n===null)return!0;var e,t,i,r,s,o=n;for(s=new Array(o.length),e=0,t=o.length;e<t;e+=1){if(i=o[e],r0.call(i)!=="[object Object]"||(r=Object.keys(i),r.length!==1))return!1;s[e]=[r[0],i[r[0]]]}return!0}function o0(n){if(n===null)return[];var e,t,i,r,s,o=n;for(s=new Array(o.length),e=0,t=o.length;e<t;e+=1)i=o[e],r=Object.keys(i),s[e]=[r[0],i[r[0]]];return s}var td=new $t("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:s0,construct:o0}),a0=Object.prototype.hasOwnProperty;function l0(n){if(n===null)return!0;var e,t=n;for(e in t)if(a0.call(t,e)&&t[e]!==null)return!1;return!0}function c0(n){return n!==null?n:{}}var nd=new $t("tag:yaml.org,2002:set",{kind:"mapping",resolve:l0,construct:c0}),ac=Yu.extend({implicit:[Ku,ju],explicit:[Qu,ed,td,nd]}),Ti=Object.prototype.hasOwnProperty,Eo=1,id=2,rd=3,Ao=4,ec=1,h0=2,Mu=3,u0=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,d0=/[\x85\u2028\u2029]/,f0=/[,\[\]\{\}]/,sd=/^(?:!|!!|![a-z\-]+!)$/i,od=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function Su(n){return Object.prototype.toString.call(n)}function Zn(n){return n===10||n===13}function $i(n){return n===9||n===32}function dn(n){return n===9||n===32||n===10||n===13}function fr(n){return n===44||n===91||n===93||n===123||n===125}function p0(n){var e;return 48<=n&&n<=57?n-48:(e=n|32,97<=e&&e<=102?e-97+10:-1)}function m0(n){return n===120?2:n===117?4:n===85?8:0}function g0(n){return 48<=n&&n<=57?n-48:-1}function wu(n){return n===48?"\0":n===97?"\x07":n===98?"\b":n===116||n===9?"	":n===110?`
`:n===118?"\v":n===102?"\f":n===114?"\r":n===101?"\x1B":n===32?" ":n===34?'"':n===47?"/":n===92?"\\":n===78?"\x85":n===95?"\xA0":n===76?"\u2028":n===80?"\u2029":""}function _0(n){return n<=65535?String.fromCharCode(n):String.fromCharCode((n-65536>>10)+55296,(n-65536&1023)+56320)}function ad(n,e,t){e==="__proto__"?Object.defineProperty(n,e,{configurable:!0,enumerable:!0,writable:!0,value:t}):n[e]=t}var ld=new Array(256),cd=new Array(256);for(Xi=0;Xi<256;Xi++)ld[Xi]=wu(Xi)?1:0,cd[Xi]=wu(Xi);var Xi;function y0(n,e){this.input=n,this.filename=e.filename||null,this.schema=e.schema||ac,this.onWarning=e.onWarning||null,this.legacy=e.legacy||!1,this.json=e.json||!1,this.listener=e.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=n.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.firstTabInLine=-1,this.documents=[]}function hd(n,e){var t={name:n.filename,buffer:n.input.slice(0,-1),position:n.position,line:n.line,column:n.position-n.lineStart};return t.snippet=Mm(t),new on(e,t)}function Xe(n,e){throw hd(n,e)}function To(n,e){n.onWarning&&n.onWarning.call(null,hd(n,e))}var Eu={YAML:function(e,t,i){var r,s,o;e.version!==null&&Xe(e,"duplication of %YAML directive"),i.length!==1&&Xe(e,"YAML directive accepts exactly one argument"),r=/^([0-9]+)\.([0-9]+)$/.exec(i[0]),r===null&&Xe(e,"ill-formed argument of the YAML directive"),s=parseInt(r[1],10),o=parseInt(r[2],10),s!==1&&Xe(e,"unacceptable YAML version of the document"),e.version=i[0],e.checkLineBreaks=o<2,o!==1&&o!==2&&To(e,"unsupported YAML version of the document")},TAG:function(e,t,i){var r,s;i.length!==2&&Xe(e,"TAG directive accepts exactly two arguments"),r=i[0],s=i[1],sd.test(r)||Xe(e,"ill-formed tag handle (first argument) of the TAG directive"),Ti.call(e.tagMap,r)&&Xe(e,'there is a previously declared suffix for "'+r+'" tag handle'),od.test(s)||Xe(e,"ill-formed tag prefix (second argument) of the TAG directive");try{s=decodeURIComponent(s)}catch{Xe(e,"tag prefix is malformed: "+s)}e.tagMap[r]=s}};function Ai(n,e,t,i){var r,s,o,a;if(e<t){if(a=n.input.slice(e,t),i)for(r=0,s=a.length;r<s;r+=1)o=a.charCodeAt(r),o===9||32<=o&&o<=1114111||Xe(n,"expected valid JSON character");else u0.test(a)&&Xe(n,"the stream contains non-printable characters");n.result+=a}}function Au(n,e,t,i){var r,s,o,a;for(Bt.isObject(t)||Xe(n,"cannot merge mappings; the provided source object is unacceptable"),r=Object.keys(t),o=0,a=r.length;o<a;o+=1)s=r[o],Ti.call(e,s)||(ad(e,s,t[s]),i[s]=!0)}function pr(n,e,t,i,r,s,o,a,l){var c,h;if(Array.isArray(r))for(r=Array.prototype.slice.call(r),c=0,h=r.length;c<h;c+=1)Array.isArray(r[c])&&Xe(n,"nested arrays are not supported inside keys"),typeof r=="object"&&Su(r[c])==="[object Object]"&&(r[c]="[object Object]");if(typeof r=="object"&&Su(r)==="[object Object]"&&(r="[object Object]"),r=String(r),e===null&&(e={}),i==="tag:yaml.org,2002:merge")if(Array.isArray(s))for(c=0,h=s.length;c<h;c+=1)Au(n,e,s[c],t);else Au(n,e,s,t);else!n.json&&!Ti.call(t,r)&&Ti.call(e,r)&&(n.line=o||n.line,n.lineStart=a||n.lineStart,n.position=l||n.position,Xe(n,"duplicated mapping key")),ad(e,r,s),delete t[r];return e}function lc(n){var e;e=n.input.charCodeAt(n.position),e===10?n.position++:e===13?(n.position++,n.input.charCodeAt(n.position)===10&&n.position++):Xe(n,"a line break is expected"),n.line+=1,n.lineStart=n.position,n.firstTabInLine=-1}function Dt(n,e,t){for(var i=0,r=n.input.charCodeAt(n.position);r!==0;){for(;$i(r);)r===9&&n.firstTabInLine===-1&&(n.firstTabInLine=n.position),r=n.input.charCodeAt(++n.position);if(e&&r===35)do r=n.input.charCodeAt(++n.position);while(r!==10&&r!==13&&r!==0);if(Zn(r))for(lc(n),r=n.input.charCodeAt(n.position),i++,n.lineIndent=0;r===32;)n.lineIndent++,r=n.input.charCodeAt(++n.position);else break}return t!==-1&&i!==0&&n.lineIndent<t&&To(n,"deficient indentation"),i}function Ro(n){var e=n.position,t;return t=n.input.charCodeAt(e),!!((t===45||t===46)&&t===n.input.charCodeAt(e+1)&&t===n.input.charCodeAt(e+2)&&(e+=3,t=n.input.charCodeAt(e),t===0||dn(t)))}function cc(n,e){e===1?n.result+=" ":e>1&&(n.result+=Bt.repeat(`
`,e-1))}function x0(n,e,t){var i,r,s,o,a,l,c,h,d=n.kind,u=n.result,f;if(f=n.input.charCodeAt(n.position),dn(f)||fr(f)||f===35||f===38||f===42||f===33||f===124||f===62||f===39||f===34||f===37||f===64||f===96||(f===63||f===45)&&(r=n.input.charCodeAt(n.position+1),dn(r)||t&&fr(r)))return!1;for(n.kind="scalar",n.result="",s=o=n.position,a=!1;f!==0;){if(f===58){if(r=n.input.charCodeAt(n.position+1),dn(r)||t&&fr(r))break}else if(f===35){if(i=n.input.charCodeAt(n.position-1),dn(i))break}else{if(n.position===n.lineStart&&Ro(n)||t&&fr(f))break;if(Zn(f))if(l=n.line,c=n.lineStart,h=n.lineIndent,Dt(n,!1,-1),n.lineIndent>=e){a=!0,f=n.input.charCodeAt(n.position);continue}else{n.position=o,n.line=l,n.lineStart=c,n.lineIndent=h;break}}a&&(Ai(n,s,o,!1),cc(n,n.line-l),s=o=n.position,a=!1),$i(f)||(o=n.position+1),f=n.input.charCodeAt(++n.position)}return Ai(n,s,o,!1),n.result?!0:(n.kind=d,n.result=u,!1)}function v0(n,e){var t,i,r;if(t=n.input.charCodeAt(n.position),t!==39)return!1;for(n.kind="scalar",n.result="",n.position++,i=r=n.position;(t=n.input.charCodeAt(n.position))!==0;)if(t===39)if(Ai(n,i,n.position,!0),t=n.input.charCodeAt(++n.position),t===39)i=n.position,n.position++,r=n.position;else return!0;else Zn(t)?(Ai(n,i,r,!0),cc(n,Dt(n,!1,e)),i=r=n.position):n.position===n.lineStart&&Ro(n)?Xe(n,"unexpected end of the document within a single quoted scalar"):(n.position++,r=n.position);Xe(n,"unexpected end of the stream within a single quoted scalar")}function b0(n,e){var t,i,r,s,o,a;if(a=n.input.charCodeAt(n.position),a!==34)return!1;for(n.kind="scalar",n.result="",n.position++,t=i=n.position;(a=n.input.charCodeAt(n.position))!==0;){if(a===34)return Ai(n,t,n.position,!0),n.position++,!0;if(a===92){if(Ai(n,t,n.position,!0),a=n.input.charCodeAt(++n.position),Zn(a))Dt(n,!1,e);else if(a<256&&ld[a])n.result+=cd[a],n.position++;else if((o=m0(a))>0){for(r=o,s=0;r>0;r--)a=n.input.charCodeAt(++n.position),(o=p0(a))>=0?s=(s<<4)+o:Xe(n,"expected hexadecimal character");n.result+=_0(s),n.position++}else Xe(n,"unknown escape sequence");t=i=n.position}else Zn(a)?(Ai(n,t,i,!0),cc(n,Dt(n,!1,e)),t=i=n.position):n.position===n.lineStart&&Ro(n)?Xe(n,"unexpected end of the document within a double quoted scalar"):(n.position++,i=n.position)}Xe(n,"unexpected end of the stream within a double quoted scalar")}function M0(n,e){var t=!0,i,r,s,o=n.tag,a,l=n.anchor,c,h,d,u,f,g=Object.create(null),_,p,m,x;if(x=n.input.charCodeAt(n.position),x===91)h=93,f=!1,a=[];else if(x===123)h=125,f=!0,a={};else return!1;for(n.anchor!==null&&(n.anchorMap[n.anchor]=a),x=n.input.charCodeAt(++n.position);x!==0;){if(Dt(n,!0,e),x=n.input.charCodeAt(n.position),x===h)return n.position++,n.tag=o,n.anchor=l,n.kind=f?"mapping":"sequence",n.result=a,!0;t?x===44&&Xe(n,"expected the node content, but found ','"):Xe(n,"missed comma between flow collection entries"),p=_=m=null,d=u=!1,x===63&&(c=n.input.charCodeAt(n.position+1),dn(c)&&(d=u=!0,n.position++,Dt(n,!0,e))),i=n.line,r=n.lineStart,s=n.position,mr(n,e,Eo,!1,!0),p=n.tag,_=n.result,Dt(n,!0,e),x=n.input.charCodeAt(n.position),(u||n.line===i)&&x===58&&(d=!0,x=n.input.charCodeAt(++n.position),Dt(n,!0,e),mr(n,e,Eo,!1,!0),m=n.result),f?pr(n,a,g,p,_,m,i,r,s):d?a.push(pr(n,null,g,p,_,m,i,r,s)):a.push(_),Dt(n,!0,e),x=n.input.charCodeAt(n.position),x===44?(t=!0,x=n.input.charCodeAt(++n.position)):t=!1}Xe(n,"unexpected end of the stream within a flow collection")}function S0(n,e){var t,i,r=ec,s=!1,o=!1,a=e,l=0,c=!1,h,d;if(d=n.input.charCodeAt(n.position),d===124)i=!1;else if(d===62)i=!0;else return!1;for(n.kind="scalar",n.result="";d!==0;)if(d=n.input.charCodeAt(++n.position),d===43||d===45)ec===r?r=d===43?Mu:h0:Xe(n,"repeat of a chomping mode identifier");else if((h=g0(d))>=0)h===0?Xe(n,"bad explicit indentation width of a block scalar; it cannot be less than one"):o?Xe(n,"repeat of an indentation width identifier"):(a=e+h-1,o=!0);else break;if($i(d)){do d=n.input.charCodeAt(++n.position);while($i(d));if(d===35)do d=n.input.charCodeAt(++n.position);while(!Zn(d)&&d!==0)}for(;d!==0;){for(lc(n),n.lineIndent=0,d=n.input.charCodeAt(n.position);(!o||n.lineIndent<a)&&d===32;)n.lineIndent++,d=n.input.charCodeAt(++n.position);if(!o&&n.lineIndent>a&&(a=n.lineIndent),Zn(d)){l++;continue}if(n.lineIndent<a){r===Mu?n.result+=Bt.repeat(`
`,s?1+l:l):r===ec&&s&&(n.result+=`
`);break}for(i?$i(d)?(c=!0,n.result+=Bt.repeat(`
`,s?1+l:l)):c?(c=!1,n.result+=Bt.repeat(`
`,l+1)):l===0?s&&(n.result+=" "):n.result+=Bt.repeat(`
`,l):n.result+=Bt.repeat(`
`,s?1+l:l),s=!0,o=!0,l=0,t=n.position;!Zn(d)&&d!==0;)d=n.input.charCodeAt(++n.position);Ai(n,t,n.position,!1)}return!0}function Tu(n,e){var t,i=n.tag,r=n.anchor,s=[],o,a=!1,l;if(n.firstTabInLine!==-1)return!1;for(n.anchor!==null&&(n.anchorMap[n.anchor]=s),l=n.input.charCodeAt(n.position);l!==0&&(n.firstTabInLine!==-1&&(n.position=n.firstTabInLine,Xe(n,"tab characters must not be used in indentation")),!(l!==45||(o=n.input.charCodeAt(n.position+1),!dn(o))));){if(a=!0,n.position++,Dt(n,!0,-1)&&n.lineIndent<=e){s.push(null),l=n.input.charCodeAt(n.position);continue}if(t=n.line,mr(n,e,rd,!1,!0),s.push(n.result),Dt(n,!0,-1),l=n.input.charCodeAt(n.position),(n.line===t||n.lineIndent>e)&&l!==0)Xe(n,"bad indentation of a sequence entry");else if(n.lineIndent<e)break}return a?(n.tag=i,n.anchor=r,n.kind="sequence",n.result=s,!0):!1}function w0(n,e,t){var i,r,s,o,a,l,c=n.tag,h=n.anchor,d={},u=Object.create(null),f=null,g=null,_=null,p=!1,m=!1,x;if(n.firstTabInLine!==-1)return!1;for(n.anchor!==null&&(n.anchorMap[n.anchor]=d),x=n.input.charCodeAt(n.position);x!==0;){if(!p&&n.firstTabInLine!==-1&&(n.position=n.firstTabInLine,Xe(n,"tab characters must not be used in indentation")),i=n.input.charCodeAt(n.position+1),s=n.line,(x===63||x===58)&&dn(i))x===63?(p&&(pr(n,d,u,f,g,null,o,a,l),f=g=_=null),m=!0,p=!0,r=!0):p?(p=!1,r=!0):Xe(n,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),n.position+=1,x=i;else{if(o=n.line,a=n.lineStart,l=n.position,!mr(n,t,id,!1,!0))break;if(n.line===s){for(x=n.input.charCodeAt(n.position);$i(x);)x=n.input.charCodeAt(++n.position);if(x===58)x=n.input.charCodeAt(++n.position),dn(x)||Xe(n,"a whitespace character is expected after the key-value separator within a block mapping"),p&&(pr(n,d,u,f,g,null,o,a,l),f=g=_=null),m=!0,p=!1,r=!1,f=n.tag,g=n.result;else if(m)Xe(n,"can not read an implicit mapping pair; a colon is missed");else return n.tag=c,n.anchor=h,!0}else if(m)Xe(n,"can not read a block mapping entry; a multiline key may not be an implicit key");else return n.tag=c,n.anchor=h,!0}if((n.line===s||n.lineIndent>e)&&(p&&(o=n.line,a=n.lineStart,l=n.position),mr(n,e,Ao,!0,r)&&(p?g=n.result:_=n.result),p||(pr(n,d,u,f,g,_,o,a,l),f=g=_=null),Dt(n,!0,-1),x=n.input.charCodeAt(n.position)),(n.line===s||n.lineIndent>e)&&x!==0)Xe(n,"bad indentation of a mapping entry");else if(n.lineIndent<e)break}return p&&pr(n,d,u,f,g,null,o,a,l),m&&(n.tag=c,n.anchor=h,n.kind="mapping",n.result=d),m}function E0(n){var e,t=!1,i=!1,r,s,o;if(o=n.input.charCodeAt(n.position),o!==33)return!1;if(n.tag!==null&&Xe(n,"duplication of a tag property"),o=n.input.charCodeAt(++n.position),o===60?(t=!0,o=n.input.charCodeAt(++n.position)):o===33?(i=!0,r="!!",o=n.input.charCodeAt(++n.position)):r="!",e=n.position,t){do o=n.input.charCodeAt(++n.position);while(o!==0&&o!==62);n.position<n.length?(s=n.input.slice(e,n.position),o=n.input.charCodeAt(++n.position)):Xe(n,"unexpected end of the stream within a verbatim tag")}else{for(;o!==0&&!dn(o);)o===33&&(i?Xe(n,"tag suffix cannot contain exclamation marks"):(r=n.input.slice(e-1,n.position+1),sd.test(r)||Xe(n,"named tag handle cannot contain such characters"),i=!0,e=n.position+1)),o=n.input.charCodeAt(++n.position);s=n.input.slice(e,n.position),f0.test(s)&&Xe(n,"tag suffix cannot contain flow indicator characters")}s&&!od.test(s)&&Xe(n,"tag name cannot contain such characters: "+s);try{s=decodeURIComponent(s)}catch{Xe(n,"tag name is malformed: "+s)}return t?n.tag=s:Ti.call(n.tagMap,r)?n.tag=n.tagMap[r]+s:r==="!"?n.tag="!"+s:r==="!!"?n.tag="tag:yaml.org,2002:"+s:Xe(n,'undeclared tag handle "'+r+'"'),!0}function A0(n){var e,t;if(t=n.input.charCodeAt(n.position),t!==38)return!1;for(n.anchor!==null&&Xe(n,"duplication of an anchor property"),t=n.input.charCodeAt(++n.position),e=n.position;t!==0&&!dn(t)&&!fr(t);)t=n.input.charCodeAt(++n.position);return n.position===e&&Xe(n,"name of an anchor node must contain at least one character"),n.anchor=n.input.slice(e,n.position),!0}function T0(n){var e,t,i;if(i=n.input.charCodeAt(n.position),i!==42)return!1;for(i=n.input.charCodeAt(++n.position),e=n.position;i!==0&&!dn(i)&&!fr(i);)i=n.input.charCodeAt(++n.position);return n.position===e&&Xe(n,"name of an alias node must contain at least one character"),t=n.input.slice(e,n.position),Ti.call(n.anchorMap,t)||Xe(n,'unidentified alias "'+t+'"'),n.result=n.anchorMap[t],Dt(n,!0,-1),!0}function mr(n,e,t,i,r){var s,o,a,l=1,c=!1,h=!1,d,u,f,g,_,p;if(n.listener!==null&&n.listener("open",n),n.tag=null,n.anchor=null,n.kind=null,n.result=null,s=o=a=Ao===t||rd===t,i&&Dt(n,!0,-1)&&(c=!0,n.lineIndent>e?l=1:n.lineIndent===e?l=0:n.lineIndent<e&&(l=-1)),l===1)for(;E0(n)||A0(n);)Dt(n,!0,-1)?(c=!0,a=s,n.lineIndent>e?l=1:n.lineIndent===e?l=0:n.lineIndent<e&&(l=-1)):a=!1;if(a&&(a=c||r),(l===1||Ao===t)&&(Eo===t||id===t?_=e:_=e+1,p=n.position-n.lineStart,l===1?a&&(Tu(n,p)||w0(n,p,_))||M0(n,_)?h=!0:(o&&S0(n,_)||v0(n,_)||b0(n,_)?h=!0:T0(n)?(h=!0,(n.tag!==null||n.anchor!==null)&&Xe(n,"alias node should not have any properties")):x0(n,_,Eo===t)&&(h=!0,n.tag===null&&(n.tag="?")),n.anchor!==null&&(n.anchorMap[n.anchor]=n.result)):l===0&&(h=a&&Tu(n,p))),n.tag===null)n.anchor!==null&&(n.anchorMap[n.anchor]=n.result);else if(n.tag==="?"){for(n.result!==null&&n.kind!=="scalar"&&Xe(n,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+n.kind+'"'),d=0,u=n.implicitTypes.length;d<u;d+=1)if(g=n.implicitTypes[d],g.resolve(n.result)){n.result=g.construct(n.result),n.tag=g.tag,n.anchor!==null&&(n.anchorMap[n.anchor]=n.result);break}}else if(n.tag!=="!"){if(Ti.call(n.typeMap[n.kind||"fallback"],n.tag))g=n.typeMap[n.kind||"fallback"][n.tag];else for(g=null,f=n.typeMap.multi[n.kind||"fallback"],d=0,u=f.length;d<u;d+=1)if(n.tag.slice(0,f[d].tag.length)===f[d].tag){g=f[d];break}g||Xe(n,"unknown tag !<"+n.tag+">"),n.result!==null&&g.kind!==n.kind&&Xe(n,"unacceptable node kind for !<"+n.tag+'> tag; it should be "'+g.kind+'", not "'+n.kind+'"'),g.resolve(n.result,n.tag)?(n.result=g.construct(n.result,n.tag),n.anchor!==null&&(n.anchorMap[n.anchor]=n.result)):Xe(n,"cannot resolve a node with !<"+n.tag+"> explicit tag")}return n.listener!==null&&n.listener("close",n),n.tag!==null||n.anchor!==null||h}function C0(n){var e=n.position,t,i,r,s=!1,o;for(n.version=null,n.checkLineBreaks=n.legacy,n.tagMap=Object.create(null),n.anchorMap=Object.create(null);(o=n.input.charCodeAt(n.position))!==0&&(Dt(n,!0,-1),o=n.input.charCodeAt(n.position),!(n.lineIndent>0||o!==37));){for(s=!0,o=n.input.charCodeAt(++n.position),t=n.position;o!==0&&!dn(o);)o=n.input.charCodeAt(++n.position);for(i=n.input.slice(t,n.position),r=[],i.length<1&&Xe(n,"directive name must not be less than one character in length");o!==0;){for(;$i(o);)o=n.input.charCodeAt(++n.position);if(o===35){do o=n.input.charCodeAt(++n.position);while(o!==0&&!Zn(o));break}if(Zn(o))break;for(t=n.position;o!==0&&!dn(o);)o=n.input.charCodeAt(++n.position);r.push(n.input.slice(t,n.position))}o!==0&&lc(n),Ti.call(Eu,i)?Eu[i](n,i,r):To(n,'unknown document directive "'+i+'"')}if(Dt(n,!0,-1),n.lineIndent===0&&n.input.charCodeAt(n.position)===45&&n.input.charCodeAt(n.position+1)===45&&n.input.charCodeAt(n.position+2)===45?(n.position+=3,Dt(n,!0,-1)):s&&Xe(n,"directives end mark is expected"),mr(n,n.lineIndent-1,Ao,!1,!0),Dt(n,!0,-1),n.checkLineBreaks&&d0.test(n.input.slice(e,n.position))&&To(n,"non-ASCII line breaks are interpreted as content"),n.documents.push(n.result),n.position===n.lineStart&&Ro(n)){n.input.charCodeAt(n.position)===46&&(n.position+=3,Dt(n,!0,-1));return}if(n.position<n.length-1)Xe(n,"end of the stream or a document separator is expected");else return}function ud(n,e){n=String(n),e=e||{},n.length!==0&&(n.charCodeAt(n.length-1)!==10&&n.charCodeAt(n.length-1)!==13&&(n+=`
`),n.charCodeAt(0)===65279&&(n=n.slice(1)));var t=new y0(n,e),i=n.indexOf("\0");for(i!==-1&&(t.position=i,Xe(t,"null byte is not allowed in input")),t.input+="\0";t.input.charCodeAt(t.position)===32;)t.lineIndent+=1,t.position+=1;for(;t.position<t.length-1;)C0(t);return t.documents}function I0(n,e,t){e!==null&&typeof e=="object"&&typeof t>"u"&&(t=e,e=null);var i=ud(n,t);if(typeof e!="function")return i;for(var r=0,s=i.length;r<s;r+=1)e(i[r])}function R0(n,e){var t=ud(n,e);if(t.length!==0){if(t.length===1)return t[0];throw new on("expected a single document in the stream, but found more")}}var P0=I0,L0=R0,dd={loadAll:P0,load:L0},fd=Object.prototype.toString,pd=Object.prototype.hasOwnProperty,hc=65279,N0=9,gs=10,D0=13,F0=32,U0=33,O0=34,nc=35,B0=37,k0=38,z0=39,H0=42,md=44,V0=45,Co=58,G0=61,W0=62,X0=63,$0=64,gd=91,_d=93,q0=96,yd=123,Y0=124,xd=125,jt={};jt[0]="\\0";jt[7]="\\a";jt[8]="\\b";jt[9]="\\t";jt[10]="\\n";jt[11]="\\v";jt[12]="\\f";jt[13]="\\r";jt[27]="\\e";jt[34]='\\"';jt[92]="\\\\";jt[133]="\\N";jt[160]="\\_";jt[8232]="\\L";jt[8233]="\\P";var Z0=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],J0=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function K0(n,e){var t,i,r,s,o,a,l;if(e===null)return{};for(t={},i=Object.keys(e),r=0,s=i.length;r<s;r+=1)o=i[r],a=String(e[o]),o.slice(0,2)==="!!"&&(o="tag:yaml.org,2002:"+o.slice(2)),l=n.compiledTypeMap.fallback[o],l&&pd.call(l.styleAliases,a)&&(a=l.styleAliases[a]),t[o]=a;return t}function j0(n){var e,t,i;if(e=n.toString(16).toUpperCase(),n<=255)t="x",i=2;else if(n<=65535)t="u",i=4;else if(n<=4294967295)t="U",i=8;else throw new on("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+t+Bt.repeat("0",i-e.length)+e}var Q0=1,_s=2;function eg(n){this.schema=n.schema||ac,this.indent=Math.max(1,n.indent||2),this.noArrayIndent=n.noArrayIndent||!1,this.skipInvalid=n.skipInvalid||!1,this.flowLevel=Bt.isNothing(n.flowLevel)?-1:n.flowLevel,this.styleMap=K0(this.schema,n.styles||null),this.sortKeys=n.sortKeys||!1,this.lineWidth=n.lineWidth||80,this.noRefs=n.noRefs||!1,this.noCompatMode=n.noCompatMode||!1,this.condenseFlow=n.condenseFlow||!1,this.quotingType=n.quotingType==='"'?_s:Q0,this.forceQuotes=n.forceQuotes||!1,this.replacer=typeof n.replacer=="function"?n.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function Cu(n,e){for(var t=Bt.repeat(" ",e),i=0,r=-1,s="",o,a=n.length;i<a;)r=n.indexOf(`
`,i),r===-1?(o=n.slice(i),i=a):(o=n.slice(i,r+1),i=r+1),o.length&&o!==`
`&&(s+=t),s+=o;return s}function ic(n,e){return`
`+Bt.repeat(" ",n.indent*e)}function tg(n,e){var t,i,r;for(t=0,i=n.implicitTypes.length;t<i;t+=1)if(r=n.implicitTypes[t],r.resolve(e))return!0;return!1}function Io(n){return n===F0||n===N0}function ys(n){return 32<=n&&n<=126||161<=n&&n<=55295&&n!==8232&&n!==8233||57344<=n&&n<=65533&&n!==hc||65536<=n&&n<=1114111}function Iu(n){return ys(n)&&n!==hc&&n!==D0&&n!==gs}function Ru(n,e,t){var i=Iu(n),r=i&&!Io(n);return(t?i:i&&n!==md&&n!==gd&&n!==_d&&n!==yd&&n!==xd)&&n!==nc&&!(e===Co&&!r)||Iu(e)&&!Io(e)&&n===nc||e===Co&&r}function ng(n){return ys(n)&&n!==hc&&!Io(n)&&n!==V0&&n!==X0&&n!==Co&&n!==md&&n!==gd&&n!==_d&&n!==yd&&n!==xd&&n!==nc&&n!==k0&&n!==H0&&n!==U0&&n!==Y0&&n!==G0&&n!==W0&&n!==z0&&n!==O0&&n!==B0&&n!==$0&&n!==q0}function ig(n){return!Io(n)&&n!==Co}function ps(n,e){var t=n.charCodeAt(e),i;return t>=55296&&t<=56319&&e+1<n.length&&(i=n.charCodeAt(e+1),i>=56320&&i<=57343)?(t-55296)*1024+i-56320+65536:t}function vd(n){var e=/^\n* /;return e.test(n)}var bd=1,rc=2,Md=3,Sd=4,dr=5;function rg(n,e,t,i,r,s,o,a){var l,c=0,h=null,d=!1,u=!1,f=i!==-1,g=-1,_=ng(ps(n,0))&&ig(ps(n,n.length-1));if(e||o)for(l=0;l<n.length;c>=65536?l+=2:l++){if(c=ps(n,l),!ys(c))return dr;_=_&&Ru(c,h,a),h=c}else{for(l=0;l<n.length;c>=65536?l+=2:l++){if(c=ps(n,l),c===gs)d=!0,f&&(u=u||l-g-1>i&&n[g+1]!==" ",g=l);else if(!ys(c))return dr;_=_&&Ru(c,h,a),h=c}u=u||f&&l-g-1>i&&n[g+1]!==" "}return!d&&!u?_&&!o&&!r(n)?bd:s===_s?dr:rc:t>9&&vd(n)?dr:o?s===_s?dr:rc:u?Sd:Md}function sg(n,e,t,i,r){n.dump=(function(){if(e.length===0)return n.quotingType===_s?'""':"''";if(!n.noCompatMode&&(Z0.indexOf(e)!==-1||J0.test(e)))return n.quotingType===_s?'"'+e+'"':"'"+e+"'";var s=n.indent*Math.max(1,t),o=n.lineWidth===-1?-1:Math.max(Math.min(n.lineWidth,40),n.lineWidth-s),a=i||n.flowLevel>-1&&t>=n.flowLevel;function l(c){return tg(n,c)}switch(rg(e,a,n.indent,o,l,n.quotingType,n.forceQuotes&&!i,r)){case bd:return e;case rc:return"'"+e.replace(/'/g,"''")+"'";case Md:return"|"+Pu(e,n.indent)+Lu(Cu(e,s));case Sd:return">"+Pu(e,n.indent)+Lu(Cu(og(e,o),s));case dr:return'"'+ag(e)+'"';default:throw new on("impossible error: invalid scalar style")}})()}function Pu(n,e){var t=vd(n)?String(e):"",i=n[n.length-1]===`
`,r=i&&(n[n.length-2]===`
`||n===`
`),s=r?"+":i?"":"-";return t+s+`
`}function Lu(n){return n[n.length-1]===`
`?n.slice(0,-1):n}function og(n,e){for(var t=/(\n+)([^\n]*)/g,i=(function(){var c=n.indexOf(`
`);return c=c!==-1?c:n.length,t.lastIndex=c,Nu(n.slice(0,c),e)})(),r=n[0]===`
`||n[0]===" ",s,o;o=t.exec(n);){var a=o[1],l=o[2];s=l[0]===" ",i+=a+(!r&&!s&&l!==""?`
`:"")+Nu(l,e),r=s}return i}function Nu(n,e){if(n===""||n[0]===" ")return n;for(var t=/ [^ ]/g,i,r=0,s,o=0,a=0,l="";i=t.exec(n);)a=i.index,a-r>e&&(s=o>r?o:a,l+=`
`+n.slice(r,s),r=s+1),o=a;return l+=`
`,n.length-r>e&&o>r?l+=n.slice(r,o)+`
`+n.slice(o+1):l+=n.slice(r),l.slice(1)}function ag(n){for(var e="",t=0,i,r=0;r<n.length;t>=65536?r+=2:r++)t=ps(n,r),i=jt[t],!i&&ys(t)?(e+=n[r],t>=65536&&(e+=n[r+1])):e+=i||j0(t);return e}function lg(n,e,t){var i="",r=n.tag,s,o,a;for(s=0,o=t.length;s<o;s+=1)a=t[s],n.replacer&&(a=n.replacer.call(t,String(s),a)),(hi(n,e,a,!1,!1)||typeof a>"u"&&hi(n,e,null,!1,!1))&&(i!==""&&(i+=","+(n.condenseFlow?"":" ")),i+=n.dump);n.tag=r,n.dump="["+i+"]"}function Du(n,e,t,i){var r="",s=n.tag,o,a,l;for(o=0,a=t.length;o<a;o+=1)l=t[o],n.replacer&&(l=n.replacer.call(t,String(o),l)),(hi(n,e+1,l,!0,!0,!1,!0)||typeof l>"u"&&hi(n,e+1,null,!0,!0,!1,!0))&&((!i||r!=="")&&(r+=ic(n,e)),n.dump&&gs===n.dump.charCodeAt(0)?r+="-":r+="- ",r+=n.dump);n.tag=s,n.dump=r||"[]"}function cg(n,e,t){var i="",r=n.tag,s=Object.keys(t),o,a,l,c,h;for(o=0,a=s.length;o<a;o+=1)h="",i!==""&&(h+=", "),n.condenseFlow&&(h+='"'),l=s[o],c=t[l],n.replacer&&(c=n.replacer.call(t,l,c)),hi(n,e,l,!1,!1)&&(n.dump.length>1024&&(h+="? "),h+=n.dump+(n.condenseFlow?'"':"")+":"+(n.condenseFlow?"":" "),hi(n,e,c,!1,!1)&&(h+=n.dump,i+=h));n.tag=r,n.dump="{"+i+"}"}function hg(n,e,t,i){var r="",s=n.tag,o=Object.keys(t),a,l,c,h,d,u;if(n.sortKeys===!0)o.sort();else if(typeof n.sortKeys=="function")o.sort(n.sortKeys);else if(n.sortKeys)throw new on("sortKeys must be a boolean or a function");for(a=0,l=o.length;a<l;a+=1)u="",(!i||r!=="")&&(u+=ic(n,e)),c=o[a],h=t[c],n.replacer&&(h=n.replacer.call(t,c,h)),hi(n,e+1,c,!0,!0,!0)&&(d=n.tag!==null&&n.tag!=="?"||n.dump&&n.dump.length>1024,d&&(n.dump&&gs===n.dump.charCodeAt(0)?u+="?":u+="? "),u+=n.dump,d&&(u+=ic(n,e)),hi(n,e+1,h,!0,d)&&(n.dump&&gs===n.dump.charCodeAt(0)?u+=":":u+=": ",u+=n.dump,r+=u));n.tag=s,n.dump=r||"{}"}function Fu(n,e,t){var i,r,s,o,a,l;for(r=t?n.explicitTypes:n.implicitTypes,s=0,o=r.length;s<o;s+=1)if(a=r[s],(a.instanceOf||a.predicate)&&(!a.instanceOf||typeof e=="object"&&e instanceof a.instanceOf)&&(!a.predicate||a.predicate(e))){if(t?a.multi&&a.representName?n.tag=a.representName(e):n.tag=a.tag:n.tag="?",a.represent){if(l=n.styleMap[a.tag]||a.defaultStyle,fd.call(a.represent)==="[object Function]")i=a.represent(e,l);else if(pd.call(a.represent,l))i=a.represent[l](e,l);else throw new on("!<"+a.tag+'> tag resolver accepts not "'+l+'" style');n.dump=i}return!0}return!1}function hi(n,e,t,i,r,s,o){n.tag=null,n.dump=t,Fu(n,t,!1)||Fu(n,t,!0);var a=fd.call(n.dump),l=i,c;i&&(i=n.flowLevel<0||n.flowLevel>e);var h=a==="[object Object]"||a==="[object Array]",d,u;if(h&&(d=n.duplicates.indexOf(t),u=d!==-1),(n.tag!==null&&n.tag!=="?"||u||n.indent!==2&&e>0)&&(r=!1),u&&n.usedDuplicates[d])n.dump="*ref_"+d;else{if(h&&u&&!n.usedDuplicates[d]&&(n.usedDuplicates[d]=!0),a==="[object Object]")i&&Object.keys(n.dump).length!==0?(hg(n,e,n.dump,r),u&&(n.dump="&ref_"+d+n.dump)):(cg(n,e,n.dump),u&&(n.dump="&ref_"+d+" "+n.dump));else if(a==="[object Array]")i&&n.dump.length!==0?(n.noArrayIndent&&!o&&e>0?Du(n,e-1,n.dump,r):Du(n,e,n.dump,r),u&&(n.dump="&ref_"+d+n.dump)):(lg(n,e,n.dump),u&&(n.dump="&ref_"+d+" "+n.dump));else if(a==="[object String]")n.tag!=="?"&&sg(n,n.dump,e,s,l);else{if(a==="[object Undefined]")return!1;if(n.skipInvalid)return!1;throw new on("unacceptable kind of an object to dump "+a)}n.tag!==null&&n.tag!=="?"&&(c=encodeURI(n.tag[0]==="!"?n.tag.slice(1):n.tag).replace(/!/g,"%21"),n.tag[0]==="!"?c="!"+c:c.slice(0,18)==="tag:yaml.org,2002:"?c="!!"+c.slice(18):c="!<"+c+">",n.dump=c+" "+n.dump)}return!0}function ug(n,e){var t=[],i=[],r,s;for(sc(n,t,i),r=0,s=i.length;r<s;r+=1)e.duplicates.push(t[i[r]]);e.usedDuplicates=new Array(s)}function sc(n,e,t){var i,r,s;if(n!==null&&typeof n=="object")if(r=e.indexOf(n),r!==-1)t.indexOf(r)===-1&&t.push(r);else if(e.push(n),Array.isArray(n))for(r=0,s=n.length;r<s;r+=1)sc(n[r],e,t);else for(i=Object.keys(n),r=0,s=i.length;r<s;r+=1)sc(n[i[r]],e,t)}function dg(n,e){e=e||{};var t=new eg(e);t.noRefs||ug(n,t);var i=n;return t.replacer&&(i=t.replacer.call({"":i},"",i)),hi(t,0,i,!0,!0)?t.dump+`
`:""}var fg=dg,pg={dump:fg};function uc(n,e){return function(){throw new Error("Function yaml."+n+" is removed in js-yaml 4. Use yaml."+e+" instead, which is now safe by default.")}}var mg=$t,gg=Bu,_g=Vu,yg=qu,xg=Yu,vg=ac,bg=dd.load,Mg=dd.loadAll,Sg=pg.dump,wg=on,Eg={binary:Qu,float:$u,map:Hu,null:Gu,pairs:td,set:nd,timestamp:Ku,bool:Wu,int:Xu,merge:ju,omap:ed,seq:zu,str:ku},Ag=uc("safeLoad","load"),Tg=uc("safeLoadAll","loadAll"),Cg=uc("safeDump","dump"),xs={Type:mg,Schema:gg,FAILSAFE_SCHEMA:_g,JSON_SCHEMA:yg,CORE_SCHEMA:xg,DEFAULT_SCHEMA:vg,load:bg,loadAll:Mg,dump:Sg,YAMLException:wg,types:Eg,safeLoad:Ag,safeLoadAll:Tg,safeDump:Cg};function Ig(n,e={}){if(typeof n!="string")throw new Error("YAML input must be a string.");let t=new TextEncoder().encode(n).length,i=e.maxBytes??pt.maxFileBytes;if(t>i)throw new Error(`YAML file size (${t} bytes) exceeds limit (${i} bytes).`);let r;try{r=xs.load(n,{schema:xs.JSON_SCHEMA})}catch(l){throw new Error(`Invalid YAML syntax: ${l.message}`)}if(!r||typeof r!="object"||Array.isArray(r))throw new Error("YAML document must represent a floor plan object.");let s=fs(r),o=e.migrateLegacy!==!1?So(s):s,a=gn(o);return{plan:o,validation:a}}function wd(n){return xs.dump(n,{schema:xs.JSON_SCHEMA,noRefs:!0,sortKeys:!1,lineWidth:100,indent:2})}function Rg(n,e={}){if(typeof n!="string")throw new Error("Plan input must be a string.");if(n.trimStart().startsWith("{"))try{return{format:"json",...xu(n,e)}}catch(i){if(!(i instanceof SyntaxError))throw i}return{format:"yaml",...Ig(n,e)}}async function Ed(n,e={}){let t=e.maxBytes??pt.maxFileBytes;if(n.size>t)throw new Error(`Plan file size (${n.size} bytes) exceeds limit (${t} bytes).`);return Rg(await n.text(),e)}var af=0,Kc=1,lf=2;var er=1,cf=2,Jr=3,ii=0,hn=1,ri=2,si=0,Kr=1,jc=2,Qc=3,eh=4,hf=5;var tr=100,uf=101,df=102,ff=103,pf=104,mf=200,gf=201,_f=202,yf=203,th=204,nh=205,xf=206,vf=207,bf=208,Mf=209,Sf=210,wf=211,Ef=212,Af=213,Tf=214,sa=0,oa=1,aa=2,Lr=3,la=4,ca=5,ha=6,ua=7,ih=0,Cf=1,If=2,kn=0,rh=1,sh=2,oh=3,io=4,ah=5,lh=6,ch=7;var hh=300,ki=301,nr=302,Va=303,Ga=304,ro=306,Nr=1e3,Kn=1001,da=1002,Gt=1003,Rf=1004;var so=1005;var Zt=1006,Wa=1007;var zi=1008;var mn=1009,uh=1010,dh=1011,jr=1012,Xa=1013,zn=1014,Hn=1015,Vn=1016,$a=1017,qa=1018,Qr=1020,fh=35902,ph=35899,mh=1021,gh=1022,Rn=1023,jn=1026,Hi=1027,_h=1028,Ya=1029,Vi=1030,Za=1031;var Ja=1033,oo=33776,ao=33777,lo=33778,co=33779,Ka=35840,ja=35841,Qa=35842,el=35843,tl=36196,nl=37492,il=37496,rl=37488,sl=37489,ho=37490,ol=37491,al=37808,ll=37809,cl=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,_l=37818,yl=37819,xl=37820,vl=37821,bl=36492,Ml=36494,Sl=36495,wl=36283,El=36284,uo=36285,Al=36286;var Is=2300,fa=2301,ia=2302,Bc=2303,kc=2400,zc=2401,Hc=2402;var Pf=3200;var Tl=0,Lf=1,Gn="",qt="srgb",Rs="srgb-linear",Ps="linear",xt="srgb";var ra=7680;var Nf=519,Df=512,Ff=513,Uf=514,Cl=515,Of=516,Bf=517,Il=518,kf=519,zf=35044;var yh="300 es",On=2e3,Dr=2001;function Pg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Lg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ls(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hf(){let n=Ls("canvas");return n.style.display="block",n}var Ad={},Fr=null;function xh(...n){let e="THREE."+n.shift();Fr?Fr("log",e,...n):console.log(e,...n)}function Vf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ye(...n){n=Vf(n);let e="THREE."+n.shift();if(Fr)Fr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function je(...n){n=Vf(n);let e="THREE."+n.shift();if(Fr)Fr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ki(...n){let e=n.join(" ");e in Ad||(Ad[e]=!0,Ye(...n))}function Gf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Wf={[sa]:oa,[aa]:ha,[la]:ua,[Lr]:ca,[oa]:sa,[ha]:aa,[ua]:la,[ca]:Lr},Qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=1234567,Rr=Math.PI/180,Ur=180/Math.PI;function ir(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function vh(n,e){return(n%e+e)%e}function Ng(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Dg(n,e,t){return n!==e?(t-n)/(e-n):0}function As(n,e,t){return(1-t)*n+t*e}function Fg(n,e,t,i){return As(n,e,1-Math.exp(-t*i))}function Ug(n,e=1){return e-Math.abs(vh(n,e*2)-e)}function Og(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Bg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function kg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function zg(n,e){return n+Math.random()*(e-n)}function Hg(n){return n*(.5-Math.random())}function Vg(n){n!==void 0&&(Td=n);let e=Td+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gg(n){return n*Rr}function Wg(n){return n*Ur}function Xg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function $g(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function qg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Yg(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),h=o((e+i)/2),d=s((e-i)/2),u=o((e-i)/2),f=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ir(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function an(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var bi={DEG2RAD:Rr,RAD2DEG:Ur,generateUUID:ir,clamp:at,euclideanModulo:vh,mapLinear:Ng,inverseLerp:Dg,lerp:As,damp:Fg,pingpong:Ug,smoothstep:Og,smootherstep:Bg,randInt:kg,randFloat:zg,randFloatSpread:Hg,seededRandom:Vg,degToRad:Gg,radToDeg:Wg,isPowerOfTwo:Xg,ceilPowerOfTwo:$g,floorPowerOfTwo:qg,setQuaternionFromProperEuler:Yg,normalize:an,denormalize:Ir},fe=class n{static{n.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],u=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(d!==_||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-a;if(p<.9995){let x=Math.acos(p),v=Math.sin(x);m=Math.sin(m*x)/v,a=Math.sin(a*x)/v,l=l*m+u*a,c=c*m+f*a,h=h*m+g*a,d=d*m+_*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+g*a,d=d*m+_*a;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),d=a(s/2),u=l(i/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{static{n.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-s*d,this.z=r+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dc.copy(this).projectOnVector(e),this.sub(dc)}reflect(e){return this.sub(dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dc=new U,Cd=new ei,tt=class n{static{n.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=r[0],p=r[3],m=r[6],x=r[1],v=r[4],b=r[7],E=r[2],S=r[5],w=r[8];return s[0]=o*_+a*x+l*E,s[3]=o*p+a*v+l*S,s[6]=o*m+a*b+l*w,s[1]=c*_+h*x+d*E,s[4]=c*p+h*v+d*S,s[7]=c*m+h*b+d*w,s[2]=u*_+f*x+g*E,s[5]=u*p+f*v+g*S,s[8]=u*m+f*b+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*s,f=c*s-o*l,g=t*d+i*u+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(r*c-h*i)*_,e[2]=(a*i-r*o)*_,e[3]=u*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(e,t)),this}rotate(e){return Ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return Ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fc=new tt,Id=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rd=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zg(){let n={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===xt&&(r.r=_i(r.r),r.g=_i(r.g),r.b=_i(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(r.r=Pr(r.r),r.g=Pr(r.g),r.b=Pr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gn?Ps:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ki("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ki("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rs]:{primaries:e,whitePoint:i,transfer:Ps,toXYZ:Id,fromXYZ:Rd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Id,fromXYZ:Rd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),n}var ut=Zg();function _i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gr,pa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gr===void 0&&(gr=Ls("canvas")),gr.width=e.width,gr.height=e.height;let r=gr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=gr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ls("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=_i(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_i(t[i]/255)*255):t[i]=_i(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jg=0,Or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(pc(r[o].image)):s.push(pc(r[o]))}else s=pc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function pc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Kg=0,mc=new U,ln=class n extends Qn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Kn,r=Kn,s=Zt,o=zi,a=Rn,l=mn,c=n.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=ir(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nr:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nr:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=hh;ln.DEFAULT_ANISOTROPY=1;var Rt=class n{static{n.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(f+1)/2,E=(m+1)/2,S=(h+u)/4,w=(d+_)/4,y=(g+p)/4;return v>b&&v>E?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=S/i,s=w/i):b>E?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=S/r,s=y/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=w/s,r=y/s),this.set(i,r,s,t),this}let x=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends Qn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:i.depth},s=new ln(r),o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Or(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends ma{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ns=class extends ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wt=class n{static{n.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,h,d,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,d,u,f,g,_,p)}set(e,t,i,r,s,o,a,l,c,h,d,u,f,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/_r.setFromMatrixColumn(e,0).length(),s=1/_r.setFromMatrixColumn(e,1).length(),o=1/_r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u-_*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jg,e,Qg)}lookAt(e,t,i){let r=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ci.crossVectors(i,_n),Ci.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ci.crossVectors(i,_n)),Ci.normalize(),Po.crossVectors(_n,Ci),r[0]=Ci.x,r[4]=Po.x,r[8]=_n.x,r[1]=Ci.y,r[5]=Po.y,r[9]=_n.y,r[2]=Ci.z,r[6]=Po.z,r[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],x=i[3],v=i[7],b=i[11],E=i[15],S=r[0],w=r[4],y=r[8],T=r[12],C=r[1],N=r[5],F=r[9],k=r[13],D=r[2],R=r[6],L=r[10],V=r[14],j=r[3],$=r[7],Z=r[11],Q=r[15];return s[0]=o*S+a*C+l*D+c*j,s[4]=o*w+a*N+l*R+c*$,s[8]=o*y+a*F+l*L+c*Z,s[12]=o*T+a*k+l*V+c*Q,s[1]=h*S+d*C+u*D+f*j,s[5]=h*w+d*N+u*R+f*$,s[9]=h*y+d*F+u*L+f*Z,s[13]=h*T+d*k+u*V+f*Q,s[2]=g*S+_*C+p*D+m*j,s[6]=g*w+_*N+p*R+m*$,s[10]=g*y+_*F+p*L+m*Z,s[14]=g*T+_*k+p*V+m*Q,s[3]=x*S+v*C+b*D+E*j,s[7]=x*w+v*N+b*R+E*$,s[11]=x*y+v*F+b*L+E*Z,s[15]=x*T+v*k+b*V+E*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15],x=l*f-c*u,v=a*f-c*d,b=a*u-l*d,E=o*f-c*h,S=o*u-l*h,w=o*d-a*h;return t*(_*x-p*v+m*b)-i*(g*x-p*E+m*S)+r*(g*v-_*E+m*w)-s*(g*b-_*S+p*w)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(s*h-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],x=t*a-i*o,v=t*l-r*o,b=t*c-s*o,E=i*l-r*a,S=i*c-s*a,w=r*c-s*l,y=h*_-d*g,T=h*p-u*g,C=h*m-f*g,N=d*p-u*_,F=d*m-f*_,k=u*m-f*p,D=x*k-v*F+b*N+E*C-S*T+w*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/D;return e[0]=(a*k-l*F+c*N)*R,e[1]=(r*F-i*k-s*N)*R,e[2]=(_*w-p*S+m*E)*R,e[3]=(u*S-d*w-f*E)*R,e[4]=(l*C-o*k-c*T)*R,e[5]=(t*k-r*C+s*T)*R,e[6]=(p*b-g*w-m*v)*R,e[7]=(h*w-u*b+f*v)*R,e[8]=(o*F-a*C+c*y)*R,e[9]=(i*C-t*F-s*y)*R,e[10]=(g*S-_*b+m*x)*R,e[11]=(d*b-h*S-f*x)*R,e[12]=(a*T-o*N-l*y)*R,e[13]=(t*N-i*T+r*y)*R,e[14]=(_*v-g*E-p*x)*R,e[15]=(h*E-d*v+u*x)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,u=s*c,f=s*h,g=s*d,_=o*h,p=o*d,m=a*d,x=l*c,v=l*h,b=l*d,E=i.x,S=i.y,w=i.z;return r[0]=(1-(_+m))*E,r[1]=(f+b)*E,r[2]=(g-v)*E,r[3]=0,r[4]=(f-b)*S,r[5]=(1-(u+m))*S,r[6]=(p+x)*S,r[7]=0,r[8]=(g+v)*w,r[9]=(p-x)*w,r[10]=(1-(u+_))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=_r.set(r[0],r[1],r[2]).length(),a=_r.set(r[4],r[5],r[6]).length(),l=_r.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Dn.copy(this);let c=1/o,h=1/a,d=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,t.setFromRotationMatrix(Dn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=On,l=!1){let c=this.elements,h=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r),g,_;if(l)g=s/(o-s),_=o*s/(o-s);else if(a===On)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Dr)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=On,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),f=-(i+r)/(i-r),g,_;if(l)g=1/(o-s),_=o/(o-s);else if(a===On)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===Dr)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},_r=new U,Dn=new wt,jg=new U(0,0,0),Qg=new U(1,1,1),Ci=new U,Po=new U,_n=new U,Pd=new wt,Ld=new ei,yi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ld.setFromEuler(this),this.setFromQuaternion(Ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},e_=0,Nd=new U,yr=new ei,ui=new wt,Lo=new U,vs=new U,t_=new U,n_=new ei,Dd=new U(1,0,0),Fd=new U(0,1,0),Ud=new U(0,0,1),Od={type:"added"},i_={type:"removed"},xr={type:"childadded",child:null},gc={type:"childremoved",child:null},Jt=class n extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new yi,i=new ei,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new tt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Dd,e)}rotateY(e){return this.rotateOnAxis(Fd,e)}rotateZ(e){return this.rotateOnAxis(Ud,e)}translateOnAxis(e,t){return Nd.copy(e).applyQuaternion(this.quaternion),this.position.add(Nd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dd,e)}translateY(e){return this.translateOnAxis(Fd,e)}translateZ(e){return this.translateOnAxis(Ud,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Lo.copy(e):Lo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(vs,Lo,this.up):ui.lookAt(Lo,vs,this.up),this.quaternion.setFromRotationMatrix(ui),r&&(ui.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(ui),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Od),xr.child=e,this.dispatchEvent(xr),xr.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(i_),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Od),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,t_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,n_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Jt.DEFAULT_UP=new U(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ct=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},r_={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(r_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},No={h:0,s:0,l:0};function _c(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ut.workingColorSpace){if(e=vh(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=_c(o,s,e+1/3),this.g=_c(o,s,e),this.b=_c(o,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=qt){function i(s){s!==void 0&&parseFloat(s)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=Xf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return ut.workingToColorSpace(en.copy(this),e),Math.round(at(en.r*255,0,255))*65536+Math.round(at(en.g*255,0,255))*256+Math.round(at(en.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(en.copy(this),t);let i=en.r,r=en.g,s=en.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=qt){ut.workingToColorSpace(en.copy(this),e);let t=en.r,i=en.g,r=en.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(No);let i=As(Ii.h,No.h,t),r=As(Ii.s,No.s,t),s=As(Ii.l,No.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Qe;Qe.NAMES=Xf;var Ds=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new U,di=new U,yc=new U,fi=new U,vr=new U,br=new U,Bd=new U,xc=new U,vc=new U,bc=new U,Mc=new Rt,Sc=new Rt,wc=new Rt,gi=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Fn.subVectors(e,t),r.cross(Fn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Fn.subVectors(r,t),di.subVectors(i,t),yc.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(di),l=Fn.dot(yc),c=di.dot(di),h=di.dot(yc),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Mc.setScalar(0),Sc.setScalar(0),wc.setScalar(0),Mc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,i),wc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Mc,s.x),o.addScaledVector(Sc,s.y),o.addScaledVector(wc,s.z),o}static isFrontFacing(e,t,i,r){return Fn.subVectors(i,t),di.subVectors(e,t),Fn.cross(di).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Fn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;vr.subVectors(r,i),br.subVectors(s,i),xc.subVectors(e,i);let l=vr.dot(xc),c=br.dot(xc);if(l<=0&&c<=0)return t.copy(i);vc.subVectors(e,r);let h=vr.dot(vc),d=br.dot(vc);if(h>=0&&d<=h)return t.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(vr,o);bc.subVectors(e,s);let f=vr.dot(bc),g=br.dot(bc);if(g>=0&&f<=g)return t.copy(s);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(br,a);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Bd.subVectors(s,r),a=(d-h)/(d-h+(f-g)),t.copy(r).addScaledVector(Bd,a);let m=1/(p+_+u);return o=_*m,a=u*m,t.copy(i).addScaledVector(vr,o).addScaledVector(br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ti=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(s,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Do.copy(i.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),Fo.subVectors(this.max,bs),Mr.subVectors(e.a,bs),Sr.subVectors(e.b,bs),wr.subVectors(e.c,bs),Ri.subVectors(Sr,Mr),Pi.subVectors(wr,Sr),qi.subVectors(Mr,wr);let t=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-qi.z,qi.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,qi.z,0,-qi.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-qi.y,qi.x,0];return!Ec(t,Mr,Sr,wr,Fo)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,Mr,Sr,wr,Fo))?!1:(Uo.crossVectors(Ri,Pi),t=[Uo.x,Uo.y,Uo.z],Ec(t,Mr,Sr,wr,Fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pi=[new U,new U,new U,new U,new U,new U,new U,new U],Un=new U,Do=new ti,Mr=new U,Sr=new U,wr=new U,Ri=new U,Pi=new U,qi=new U,bs=new U,Fo=new U,Uo=new U,Yi=new U;function Ec(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Yi.fromArray(n,s);let a=r.x*Math.abs(Yi.x)+r.y*Math.abs(Yi.y)+r.z*Math.abs(Yi.z),l=e.dot(Yi),c=t.dot(Yi),h=i.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ft=new U,Oo=new fe,s_=0,fn=class extends Qn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:s_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zf,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ir(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ir(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ir(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ir(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ir(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),r=an(r,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Fs=class extends fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Us=class extends fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Et=class extends fn{constructor(e,t,i){super(new Float32Array(e),t,i)}},o_=new ti,Ms=new U,Ac=new U,ji=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):o_.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ms.subVectors(e,this.center);let t=Ms.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ms,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ms.copy(e.center).add(Ac)),this.expandByPoint(Ms.copy(e.center).sub(Ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},a_=0,Cn=new wt,Tc=new Jt,Er=new U,yn=new ti,Ss=new ti,Vt=new U,Wt=class n extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pg(e)?Us:Fs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,i){return Cn.makeTranslation(e,t,i),this.applyMatrix4(Cn),this}scale(e,t,i){return Cn.makeScale(e,t,i),this.applyMatrix4(Cn),this}lookAt(e){return Tc.lookAt(e),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];yn.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(yn.min,Ss.min),yn.expandByPoint(Vt),Vt.addVectors(yn.max,Ss.max),yn.expandByPoint(Vt)):(yn.expandByPoint(Ss.min),yn.expandByPoint(Ss.max))}yn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Vt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Vt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Vt.fromBufferAttribute(a,c),l&&(Er.fromBufferAttribute(e,c),Vt.add(Er)),r=Math.max(r,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let y=0;y<i.count;y++)a[y]=new U,l[y]=new U;let c=new U,h=new U,d=new U,u=new fe,f=new fe,g=new fe,_=new U,p=new U;function m(y,T,C){c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,C),u.fromBufferAttribute(s,y),f.fromBufferAttribute(s,T),g.fromBufferAttribute(s,C),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let N=1/(f.x*g.y-g.x*f.y);isFinite(N)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(N),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(N),a[y].add(_),a[T].add(_),a[C].add(_),l[y].add(p),l[T].add(p),l[C].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let y=0,T=x.length;y<T;++y){let C=x[y],N=C.start,F=C.count;for(let k=N,D=N+F;k<D;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let v=new U,b=new U,E=new U,S=new U;function w(y){E.fromBufferAttribute(r,y),S.copy(E);let T=a[y];v.copy(T),v.sub(E.multiplyScalar(E.dot(T))).normalize(),b.crossVectors(S,T);let N=b.dot(l[y])<0?-1:1;o.setXYZW(y,v.x,v.y,v.z,N)}for(let y=0,T=x.length;y<T;++y){let C=x[y],N=C.start,F=C.count;for(let k=N,D=N+F;k<D;k+=3)w(e.getX(k+0)),w(e.getX(k+1)),w(e.getX(k+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new U,s=new U,o=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),_=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new fn(u,h,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Cc=new U,l_=new U,c_=new tt,xn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Cc.subVectors(i,t).cross(l_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Cc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||c_.getNormalMatrix(e),r=this.coplanarPoint(Cc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},h_=0,xi=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=Kr,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=nh,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new xn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var mi=new U,Ic=new U,Bo=new U,ko=new U,zr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ic.copy(e).add(t).multiplyScalar(.5),Bo.copy(t).sub(e).normalize(),ko.copy(this.origin).sub(Ic);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Bo),a=ko.dot(this.direction),l=-ko.dot(Bo),c=ko.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=s*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ic).addScaledVector(Bo,u),f}intersectSphere(e,t){if(e.radius<0)return null;mi.subVectors(e.center,this.origin);let i=mi.dot(this.direction),r=mi.dot(mi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,_=t.y-o.y,p=t.z-o.z,m=i.x-o.x,x=i.y-o.y,v=i.z-o.z,b=Math.abs(l),E=Math.abs(c),S=Math.abs(h),w,y,T,C,N,F,k,D,R,L,V,j;if(b>=E&&b>=S?(T=l,F=d,R=g,j=m,l>=0?(w=c,y=h,C=u,N=f,k=_,D=p,L=x,V=v):(w=h,y=c,C=f,N=u,k=p,D=_,L=v,V=x)):E>=S?(T=c,F=u,R=_,j=x,c>=0?(w=h,y=l,C=f,N=d,k=p,D=g,L=v,V=m):(w=l,y=h,C=d,N=f,k=g,D=p,L=m,V=v)):(T=h,F=f,R=p,j=v,h>=0?(w=l,y=c,C=d,N=u,k=g,D=_,L=m,V=x):(w=c,y=l,C=u,N=d,k=_,D=g,L=x,V=m)),T===0)return null;let $=w/T,Z=y/T,Q=1/T,we=C-$*F,Ee=N-Z*F,Ke=k-$*R,ce=D-Z*R,Ue=L-$*j,q=V-Z*j,ne=Ue*ce-q*Ke,Me=we*q-Ee*Ue,qe=Ke*Ee-ce*we;if(r){if(ne<0||Me<0||qe<0)return null}else if((ne<0||Me<0||qe<0)&&(ne>0||Me>0||qe>0))return null;let Pe=ne+Me+qe;if(Pe===0)return null;let Ze=Q*(ne*F+Me*R+qe*j);return(Pe>0?Ze<0:Ze>0)?null:this.at(Ze/Pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kd=new wt,Zi=new zr,zo=new ji,zd=new U,Ho=new U,Vo=new U,Go=new U,Rc=new U,Wo=new U,Hd=new U,Xo=new U,mt=class extends Jt{constructor(e=new Wt,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Wo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(Rc.fromBufferAttribute(d,e),o?Wo.addScaledVector(Rc,h):Wo.addScaledVector(Rc.sub(t),h))}t.add(Wo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(s),Zi.copy(e.ray).recast(e.near),!(zo.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(zo,zd)===null||Zi.origin.distanceToSquared(zd)>(e.far-e.near)**2))&&(kd.copy(s).invert(),Zi.copy(e.ray).applyMatrix4(kd),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=x,E=v;b<E;b+=3){let S=a.getX(b),w=a.getX(b+1),y=a.getX(b+2);r=$o(this,m,e,i,c,h,d,S,w,y),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let x=a.getX(p),v=a.getX(p+1),b=a.getX(p+2);r=$o(this,o,e,i,c,h,d,x,v,b),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=x,E=v;b<E;b+=3){let S=b,w=b+1,y=b+2;r=$o(this,m,e,i,c,h,d,S,w,y),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let x=p,v=p+1,b=p+2;r=$o(this,o,e,i,c,h,d,x,v,b),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function u_(n,e,t,i,r,s,o,a){let l;if(e.side===hn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ii,a),l===null)return null;Xo.copy(a),Xo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Xo);return c<t.near||c>t.far?null:{distance:c,point:Xo.clone(),object:n}}function $o(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Ho),n.getVertexPosition(l,Vo),n.getVertexPosition(c,Go);let h=u_(n,e,t,i,Ho,Vo,Go,Hd);if(h){let d=new U;gi.getBarycoord(Hd,Ho,Vo,Go,d),r&&(h.uv=gi.getInterpolatedAttribute(r,a,l,c,d,new fe)),s&&(h.uv1=gi.getInterpolatedAttribute(s,a,l,c,d,new fe)),o&&(h.normal=gi.getInterpolatedAttribute(o,a,l,c,d,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new U,materialIndex:0};gi.getNormal(Ho,Vo,Go,u.normal),h.face=u,h.barycoord=d}return h}var _a=class extends ln{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Gt,h=Gt,d,u){super(null,o,a,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ji=new ji,d_=new fe(.5,.5),qo=new U,Hr=class{constructor(e=new xn,t=new xn,i=new xn,r=new xn,s=new xn,o=new xn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=On,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],g=s[8],_=s[9],p=s[10],m=s[11],x=s[12],v=s[13],b=s[14],E=s[15];if(r[0].setComponents(c-o,f-h,m-g,E-x).normalize(),r[1].setComponents(c+o,f+h,m+g,E+x).normalize(),r[2].setComponents(c+a,f+d,m+_,E+v).normalize(),r[3].setComponents(c-a,f-d,m-_,E-v).normalize(),i)r[4].setComponents(l,u,p,b).normalize(),r[5].setComponents(c-l,f-u,m-p,E-b).normalize();else if(r[4].setComponents(c-l,f-u,m-p,E-b).normalize(),t===On)r[5].setComponents(c+l,f+u,m+p,E+b).normalize();else if(t===Dr)r[5].setComponents(l,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);let t=d_.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(qo.x=r.normal.x>0?e.max.x:e.min.x,qo.y=r.normal.y>0?e.max.y:e.min.y,qo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vr=class extends xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ya=new U,xa=new U,Vd=new wt,ws=new zr,Yo=new ji,Pc=new U,Gd=new U,Gr=class extends Jt{constructor(e=new Wt,t=new Vr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ya.fromBufferAttribute(t,r-1),xa.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ya.distanceTo(xa);e.setAttribute("lineDistance",new Et(i,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(r),Yo.radius+=s,e.ray.intersectsSphere(Yo)===!1)return;Vd.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Vd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){let m=h.getX(_),x=h.getX(_+1),v=Zo(this,e,ws,l,m,x,_);v&&t.push(v)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(f),m=Zo(this,e,ws,l,_,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){let m=Zo(this,e,ws,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Zo(this,e,ws,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Zo(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(ya.fromBufferAttribute(a,r),xa.fromBufferAttribute(a,s),t.distanceSqToSegment(ya,xa,Pc,Gd)>i)return;Pc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Pc);if(!(c<e.near||c>e.far))return{distance:c,point:Gd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Wd=new U,Xd=new U,Os=class extends Gr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Wd.fromBufferAttribute(t,r),Xd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Wd.distanceTo(Xd);e.setAttribute("lineDistance",new Et(i,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Bs=class extends ln{constructor(e=[],t=ki,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ni=class extends ln{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends ln{constructor(e,t,i=zn,r,s,o,a=Gt,l=Gt,c,h=jn,d=1){if(h!==jn&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},va=class extends Di{constructor(e,t=zn,i=ki,r,s,o=Gt,a=Gt,l,c=jn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ks=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xt=class n extends Wt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(d,2));function g(_,p,m,x,v,b,E,S,w,y,T){let C=b/w,N=E/y,F=b/2,k=E/2,D=S/2,R=w+1,L=y+1,V=0,j=0,$=new U;for(let Z=0;Z<L;Z++){let Q=Z*N-k;for(let we=0;we<R;we++){let Ee=we*C-F;$[_]=Ee*x,$[p]=Q*v,$[m]=D,c.push($.x,$.y,$.z),$[_]=0,$[p]=0,$[m]=S>0?1:-1,h.push($.x,$.y,$.z),d.push(we/w),d.push(1-Z/y),V+=1}}for(let Z=0;Z<y;Z++)for(let Q=0;Q<w;Q++){let we=u+Q+R*Z,Ee=u+Q+R*(Z+1),Ke=u+(Q+1)+R*(Z+1),ce=u+(Q+1)+R*Z;l.push(we,Ee,ce),l.push(Ee,Ke,ce),j+=6}a.addGroup(f,j,T),f+=j,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ni=class n extends Wt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],f=[],g=0,_=[],p=i/2,m=0;x(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Et(d,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(f,2));function x(){let b=new U,E=new U,S=0,w=(t-e)/i;for(let y=0;y<=s;y++){let T=[],C=y/s,N=C*(t-e)+e;for(let F=0;F<=r;F++){let k=F/r,D=k*l+a,R=Math.sin(D),L=Math.cos(D);E.x=N*R,E.y=-C*i+p,E.z=N*L,d.push(E.x,E.y,E.z),b.set(R,w,L).normalize(),u.push(b.x,b.y,b.z),f.push(k,1-C),T.push(g++)}_.push(T)}for(let y=0;y<r;y++)for(let T=0;T<s;T++){let C=_[T][y],N=_[T+1][y],F=_[T+1][y+1],k=_[T][y+1];(e>0||T!==0)&&(h.push(C,N,k),S+=3),(t>0||T!==s-1)&&(h.push(N,F,k),S+=3)}c.addGroup(m,S,0),m+=S}function v(b){let E=g,S=new fe,w=new U,y=0,T=b===!0?e:t,C=b===!0?1:-1;for(let F=1;F<=r;F++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),g++;let N=g;for(let F=0;F<=r;F++){let D=F/r*l+a,R=Math.cos(D),L=Math.sin(D);w.x=T*L,w.y=p*C,w.z=T*R,d.push(w.x,w.y,w.z),u.push(0,C,0),S.x=R*.5+.5,S.y=L*.5*C+.5,f.push(S.x,S.y),g++}for(let F=0;F<r;F++){let k=E+F,D=N+F;b===!0?h.push(D,D+1,k):h.push(D+1,D,k),y+=3}c.addGroup(m,y,b===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jo=new U,Ko=new U,Lc=new U,jo=new gi,zs=class extends Wt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Rr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:p,c:m}=jo;if(_.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),jo.getNormal(Lc),d[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,d[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,d[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let x=0;x<3;x++){let v=(x+1)%3,b=d[x],E=d[v],S=jo[h[x]],w=jo[h[v]],y=`${b}_${E}`,T=`${E}_${b}`;T in u&&u[T]?(Lc.dot(u[T].normal)<=s&&(f.push(S.x,S.y,S.z),f.push(w.x,w.y,w.z)),u[T]=null):y in u||(u[y]={index0:c[x],index1:c[v],normal:Lc.clone()})}}for(let g in u)if(u[g]){let{index0:_,index1:p}=u[g];Jo.fromBufferAttribute(a,_),Ko.fromBufferAttribute(a,p),f.push(Jo.x,Jo.y,Jo.z),f.push(Ko.x,Ko.y,Ko.z)}this.setAttribute("position",new Et(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let h=i[r],u=i[r+1]-h,f=(o-h)/u;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new fe:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,r=[],s=[],o=[],a=new U,l=new wt;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(at(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(at(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Wr=class extends vn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ba=class extends Wr{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bh(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,r(o,a,u,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var $d=new U,qd=new U,Nc=new bh,Dc=new bh,Fc=new bh,Ma=class extends vn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(qd.subVectors(r[0],r[1]).add(r[0]),c=qd);let d=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:($d.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=$d),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Nc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,_,p),Dc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,_,p),Fc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Dc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Fc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Nc.calc(l),Dc.calc(l),Fc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yd(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function f_(n,e){let t=1-n;return t*t*e}function p_(n,e){return 2*(1-n)*n*e}function m_(n,e){return n*n*e}function Ts(n,e,t,i){return f_(n,e)+p_(n,t)+m_(n,i)}function g_(n,e){let t=1-n;return t*t*t*e}function __(n,e){let t=1-n;return 3*t*t*n*e}function y_(n,e){return 3*(1-n)*n*n*e}function x_(n,e){return n*n*n*e}function Cs(n,e,t,i,r){return g_(n,e)+__(n,t)+y_(n,i)+x_(n,r)}var Hs=class extends vn{constructor(e=new fe,t=new fe,i=new fe,r=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new fe){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Cs(e,r.x,s.x,o.x,a.x),Cs(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sa=class extends vn{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Cs(e,r.x,s.x,o.x,a.x),Cs(e,r.y,s.y,o.y,a.y),Cs(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vs=class extends vn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends vn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends vn{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ts(e,r.x,s.x,o.x),Ts(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends vn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ts(e,r.x,s.x,o.x),Ts(e,r.y,s.y,o.y),Ts(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(Yd(a,l.x,c.x,h.x,d.x),Yd(a,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new fe().fromArray(r))}return this}},Vc=Object.freeze({__proto__:null,ArcCurve:ba,CatmullRomCurve3:Ma,CubicBezierCurve:Hs,CubicBezierCurve3:Sa,EllipseCurve:Wr,LineCurve:Vs,LineCurve3:wa,QuadraticBezierCurve:Gs,QuadraticBezierCurve3:Ea,SplineCurve:Ws}),Aa=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Vc[r.type]().fromJSON(r))}return this}},Xs=class extends Aa{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Vs(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Gs(this.currentPoint.clone(),new fe(e,t),new fe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Hs(this.currentPoint.clone(),new fe(e,t),new fe(i,r),new fe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ws(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new Wr(e,t,i,r,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fi=class extends Xs{constructor(e){super(e),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Xs().fromJSON(r))}return this}};function v_(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=$f(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=E_(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let h=a,d=l;for(let u=t;u<r;u+=t){let f=n[u],g=n[u+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return $s(s,o,t,a,l,c,0),o}function $f(n,e,t,i,r){let s;if(r===U_(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Zd(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Zd(o/i|0,n[o],n[o+1],s);return s&&Xr(s,s.next)&&(Ys(s),s=s.next),s}function Qi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Xr(t,t.next)||Pt(t.prev,t,t.next)===0)){if(Ys(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function $s(n,e,t,i,r,s,o){if(!n)return;!o&&s&&R_(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?M_(n,i,r,s):b_(n)){e.push(l.i,n.i,c.i),Ys(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=S_(Qi(n),e),$s(n,e,t,i,r,s,2)):o===2&&w_(n,e,t,i,r,s):$s(Qi(n),e,t,i,r,s,1);break}}}function b_(n){let e=n.prev,t=n,i=n.next;if(Pt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(r,s,o),d=Math.min(a,l,c),u=Math.max(r,s,o),f=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Es(r,a,s,l,o,c,g.x,g.y)&&Pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function M_(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Pt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,d=s.y,u=o.y,f=Math.min(a,l,c),g=Math.min(h,d,u),_=Math.max(a,l,c),p=Math.max(h,d,u),m=Gc(f,g,e,t,i),x=Gc(_,p,e,t,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=m&&b&&b.z<=x;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==r&&v!==o&&Es(a,h,l,d,c,u,v.x,v.y)&&Pt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=f&&b.x<=_&&b.y>=g&&b.y<=p&&b!==r&&b!==o&&Es(a,h,l,d,c,u,b.x,b.y)&&Pt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==r&&v!==o&&Es(a,h,l,d,c,u,v.x,v.y)&&Pt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=x;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=p&&b!==r&&b!==o&&Es(a,h,l,d,c,u,b.x,b.y)&&Pt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function S_(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Xr(i,r)&&Yf(i,t,t.next,r)&&qs(i,r)&&qs(r,i)&&(e.push(i.i,t.i,r.i),Ys(t),Ys(t.next),t=n=r),t=t.next}while(t!==n);return Qi(t)}function w_(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&N_(o,a)){let l=Zf(o,a);o=Qi(o,o.next),l=Qi(l,l.next),$s(o,e,t,i,r,s,0),$s(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function E_(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=$f(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(L_(c))}r.sort(A_);for(let s=0;s<r.length;s++)t=T_(r[s],t);return t}function A_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function T_(n,e){let t=C_(n,e);if(!t)return e;let i=Zf(t,n);return Qi(i,i.next),Qi(t,t.next)}function C_(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Xr(n,t))return t;do{if(Xr(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&qf(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let d=Math.abs(r-t.y)/(i-t.x);qs(t,n)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&I_(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function I_(n,e){return Pt(n.prev,n,e.prev)<0&&Pt(e.next,n,n.next)<0}function R_(n,e,t,i){let r=n;do r.z===0&&(r.z=Gc(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,P_(r)}function P_(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Gc(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function L_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function qf(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Es(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&qf(n,e,t,i,r,s,o,a)}function N_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!D_(n,e)&&(qs(n,e)&&qs(e,n)&&F_(n,e)&&(Pt(n.prev,n,e.prev)||Pt(n,e.prev,e))||Xr(n,e)&&Pt(n.prev,n,n.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Xr(n,e){return n.x===e.x&&n.y===e.y}function Yf(n,e,t,i){let r=ea(Pt(n,e,t)),s=ea(Pt(n,e,i)),o=ea(Pt(t,i,n)),a=ea(Pt(t,i,e));return!!(r!==s&&o!==a||r===0&&Qo(n,t,e)||s===0&&Qo(n,i,e)||o===0&&Qo(t,n,i)||a===0&&Qo(t,e,i))}function Qo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ea(n){return n>0?1:n<0?-1:0}function D_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Yf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function qs(n,e){return Pt(n.prev,n,n.next)<0?Pt(n,e,n.next)>=0&&Pt(n,n.prev,e)>=0:Pt(n,e,n.prev)<0||Pt(n,n.next,e)<0}function F_(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Zf(n,e){let t=Wc(n.i,n.x,n.y),i=Wc(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Zd(n,e,t,i){let r=Wc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ys(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function U_(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Xc=class{static triangulate(e,t,i=2){return v_(e,t,i)}},In=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Jd(e),Kd(i,e);let o=e.length;t.forEach(Jd);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Kd(i,t[l]);let a=Xc.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Jd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Kd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Zs=class n extends Wt{constructor(e=new Fi([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Et(r,3)),this.setAttribute("uv",new Et(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:O_,v,b=!1,E,S,w,y;if(m){v=m.getSpacedPoints(h),b=!0,u=!1;let ie=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,ie),S=new U,w=new U,y=new U}u||(p=0,f=0,g=0,_=0);let T=a.extractPoints(c),C=T.shape,N=T.holes;if(!In.isClockWise(C)){C=C.reverse();for(let ie=0,oe=N.length;ie<oe;ie++){let he=N[ie];In.isClockWise(he)&&(N[ie]=he.reverse())}}function k(ie){let he=10000000000000001e-36,de=ie[0];for(let pe=1;pe<=ie.length;pe++){let Oe=pe%ie.length,We=ie[Oe],ze=We.x-de.x,Je=We.y-de.y,P=ze*ze+Je*Je,ht=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(de.x),Math.abs(de.y)),it=he*ht*ht;if(P<=it){ie.splice(Oe,1),pe--;continue}de=We}}k(C),N.forEach(k);let D=N.length,R=C;for(let ie=0;ie<D;ie++){let oe=N[ie];C=C.concat(oe)}function L(ie,oe,he){return oe||je("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(oe,he)}let V=C.length;function j(ie,oe,he){let de,pe,Oe,We=ie.x-oe.x,ze=ie.y-oe.y,Je=he.x-ie.x,P=he.y-ie.y,ht=We*We+ze*ze,it=We*P-ze*Je;if(Math.abs(it)>Number.EPSILON){let I=Math.sqrt(ht),M=Math.sqrt(Je*Je+P*P),z=oe.x-ze/I,X=oe.y+We/I,K=he.x-P/M,se=he.y+Je/M,le=((K-z)*P-(se-X)*Je)/(We*P-ze*Je);de=z+We*le-ie.x,pe=X+ze*le-ie.y;let J=de*de+pe*pe;if(J<=2)return new fe(de,pe);Oe=Math.sqrt(J/2)}else{let I=!1;We>Number.EPSILON?Je>Number.EPSILON&&(I=!0):We<-Number.EPSILON?Je<-Number.EPSILON&&(I=!0):Math.sign(ze)===Math.sign(P)&&(I=!0),I?(de=-ze,pe=We,Oe=Math.sqrt(ht)):(de=We,pe=ze,Oe=Math.sqrt(ht/2))}return new fe(de/Oe,pe/Oe)}let $=[];for(let ie=0,oe=R.length,he=oe-1,de=ie+1;ie<oe;ie++,he++,de++)he===oe&&(he=0),de===oe&&(de=0),$[ie]=j(R[ie],R[he],R[de]);let Z=[],Q,we=$.concat();for(let ie=0,oe=D;ie<oe;ie++){let he=N[ie];Q=[];for(let de=0,pe=he.length,Oe=pe-1,We=de+1;de<pe;de++,Oe++,We++)Oe===pe&&(Oe=0),We===pe&&(We=0),Q[de]=j(he[de],he[Oe],he[We]);Z.push(Q),we=we.concat(Q)}let Ee;if(p===0)Ee=In.triangulateShape(R,N);else{let ie=[],oe=[];for(let he=0;he<p;he++){let de=he/p,pe=f*Math.cos(de*Math.PI/2),Oe=g*Math.sin(de*Math.PI/2)+_;for(let We=0,ze=R.length;We<ze;We++){let Je=L(R[We],$[We],Oe);Me(Je.x,Je.y,-pe),de===0&&ie.push(Je)}for(let We=0,ze=D;We<ze;We++){let Je=N[We];Q=Z[We];let P=[];for(let ht=0,it=Je.length;ht<it;ht++){let I=L(Je[ht],Q[ht],Oe);Me(I.x,I.y,-pe),de===0&&P.push(I)}de===0&&oe.push(P)}}Ee=In.triangulateShape(ie,oe)}let Ke=Ee.length,ce=g+_;for(let ie=0;ie<V;ie++){let oe=u?L(C[ie],we[ie],ce):C[ie];b?(w.copy(E.normals[0]).multiplyScalar(oe.x),S.copy(E.binormals[0]).multiplyScalar(oe.y),y.copy(v[0]).add(w).add(S),Me(y.x,y.y,y.z)):Me(oe.x,oe.y,0)}for(let ie=1;ie<=h;ie++)for(let oe=0;oe<V;oe++){let he=u?L(C[oe],we[oe],ce):C[oe];b?(w.copy(E.normals[ie]).multiplyScalar(he.x),S.copy(E.binormals[ie]).multiplyScalar(he.y),y.copy(v[ie]).add(w).add(S),Me(y.x,y.y,y.z)):Me(he.x,he.y,d/h*ie)}for(let ie=p-1;ie>=0;ie--){let oe=ie/p,he=f*Math.cos(oe*Math.PI/2),de=g*Math.sin(oe*Math.PI/2)+_;for(let pe=0,Oe=R.length;pe<Oe;pe++){let We=L(R[pe],$[pe],de);Me(We.x,We.y,d+he)}for(let pe=0,Oe=N.length;pe<Oe;pe++){let We=N[pe];Q=Z[pe];for(let ze=0,Je=We.length;ze<Je;ze++){let P=L(We[ze],Q[ze],de);b?Me(P.x,P.y+v[h-1].y,v[h-1].x+he):Me(P.x,P.y,d+he)}}}Ue(),q();function Ue(){let ie=r.length/3;if(u){let oe=0,he=V*oe;for(let de=0;de<Ke;de++){let pe=Ee[de];qe(pe[2]+he,pe[1]+he,pe[0]+he)}oe=h+p*2,he=V*oe;for(let de=0;de<Ke;de++){let pe=Ee[de];qe(pe[0]+he,pe[1]+he,pe[2]+he)}}else{for(let oe=0;oe<Ke;oe++){let he=Ee[oe];qe(he[2],he[1],he[0])}for(let oe=0;oe<Ke;oe++){let he=Ee[oe];qe(he[0]+V*h,he[1]+V*h,he[2]+V*h)}}i.addGroup(ie,r.length/3-ie,0)}function q(){let ie=r.length/3,oe=0;ne(R,oe),oe+=R.length;for(let he=0,de=N.length;he<de;he++){let pe=N[he];ne(pe,oe),oe+=pe.length}i.addGroup(ie,r.length/3-ie,1)}function ne(ie,oe){let he=ie.length;for(;--he>=0;){let de=he,pe=he-1;pe<0&&(pe=ie.length-1);for(let Oe=0,We=h+p*2;Oe<We;Oe++){let ze=V*Oe,Je=V*(Oe+1),P=oe+de+ze,ht=oe+pe+ze,it=oe+pe+Je,I=oe+de+Je;Pe(P,ht,it,I)}}}function Me(ie,oe,he){l.push(ie),l.push(oe),l.push(he)}function qe(ie,oe,he){Ze(ie),Ze(oe),Ze(he);let de=r.length/3,pe=x.generateTopUV(i,r,de-3,de-2,de-1);dt(pe[0]),dt(pe[1]),dt(pe[2])}function Pe(ie,oe,he,de){Ze(ie),Ze(oe),Ze(de),Ze(oe),Ze(he),Ze(de);let pe=r.length/3,Oe=x.generateSideWallUV(i,r,pe-6,pe-3,pe-2,pe-1);dt(Oe[0]),dt(Oe[1]),dt(Oe[3]),dt(Oe[1]),dt(Oe[2]),dt(Oe[3])}function Ze(ie){r.push(l[ie*3+0]),r.push(l[ie*3+1]),r.push(l[ie*3+2])}function dt(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return B_(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Vc[r.type]().fromJSON(r)),new n(i,e.options)}},O_={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],h=e[r*3+1];return[new fe(s,o),new fe(a,l),new fe(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[r*3],f=e[r*3+1],g=e[r*3+2],_=e[s*3],p=e[s*3+1],m=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-d),new fe(u,1-g),new fe(_,1-m)]:[new fe(a,1-l),new fe(h,1-d),new fe(f,1-g),new fe(p,1-m)]}};function B_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vi=class n extends Wt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let x=m*u-o;for(let v=0;v<c;v++){let b=v*d-s;g.push(b,-x,0),_.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let v=x+c*m,b=x+c*(m+1),E=x+1+c*(m+1),S=x+1+c*m;f.push(v,b,S),f.push(b,E,S)}this.setIndex(f),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Js=class n extends Wt{constructor(e=new Fi([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(s,3)),this.setAttribute("uv",new Et(o,2));function c(h){let d=r.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;In.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let x=g[p];In.isClockWise(x)===!0&&(g[p]=x.reverse())}let _=In.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){let x=f[p];r.push(x.x,x.y,0),s.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=_.length;p<m;p++){let x=_[p],v=x[0]+d,b=x[1]+d,E=x[2]+d;i.push(v,b,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return k_(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function k_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var $r=class n extends Wt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new U,u=new U,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){let x=[],v=m/i,b=o+v*a,E=e*Math.cos(b),S=Math.sqrt(e*e-E*E),w=0;m===0&&o===0?w=.5/t:m===i&&l===Math.PI&&(w=-.5/t);for(let y=0;y<=t;y++){let T=y/t,C=r+T*s;d.x=-S*Math.cos(C),d.y=E,d.z=S*Math.sin(C),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(T+w,1-v),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<t;x++){let v=h[m][x+1],b=h[m][x],E=h[m+1][x],S=h[m+1][x+1];(m!==0||o>0)&&f.push(v,b,S),(m!==i-1||l<Math.PI)&&f.push(b,E,S)}this.setIndex(f),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function rr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(jd(r))r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(jd(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function tn(n){let e={};for(let t=0;t<n.length;t++){let i=rr(n[t]);for(let r in i)e[r]=i[r]}return e}function jd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function z_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Mh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Jf={clone:rr,merge:tn},H_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H_,this.fragmentShader=V_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=z_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new fe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new U().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Rt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ta=class extends bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cn=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ca=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ia=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ar(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Uc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ui=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ra=class extends Ui{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case zc:s=e,a=2*t-i;break;case Hc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zc:o=e,l=2*i-t;break;case Hc:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),_=g*g,p=_*g,m=-u*p+2*u*_-u*g,x=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,v=(-1-f)*p+(1.5+f)*_+.5*g,b=f*p-f*_;for(let E=0;E!==a;++E)s[E]=m*o[h+E]+x*o[c+E]+v*o[l+E]+b*o[d+E];return s}},Pa=class extends Ui{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}},La=class extends Ui{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Na=class extends Ui{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-t)/(r-t),_=1-g;for(let p=0;p!==a;++p)s[p]=o[c+p]*_+o[l+p]*g;return s}let u=a*2,f=e-1;for(let g=0;g!==a;++g){let _=o[c+g],p=o[l+g],m=f*u+g*2,x=d[m],v=d[m+1],b=e*u+g*2,E=h[b],S=h[b+1],w=W_(i,t,x,E,r);s[g]=Kf(w,_,v,S,p)}return s}};function Kf(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function G_(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function W_(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=Kf(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=G_(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Mn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Uc(e.settings)&&(i.settings={inTangents:Ar(e.settings.inTangents,Array),outTangents:Ar(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Na(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case ia:t=this.InterpolantFactoryMethodSmooth;break;case Bc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return ia;case this.InterpolantFactoryMethodBezier:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Uc(this.settings)&&(Qd(this.settings.inTangents,e),Qd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Lg(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ia,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[u+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Uc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Qd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=fa;var Oi=class extends Mn{constructor(e,t,i){super(e,t,i)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Is;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Mn{constructor(e,t,i,r){super(e,t,i,r)}};Da.prototype.ValueTypeName="color";var Fa=class extends Mn{constructor(e,t,i,r){super(e,t,i,r)}};Fa.prototype.ValueTypeName="number";var Ua=class extends Ui{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)ei.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ks=class extends Mn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}};Ks.prototype.ValueTypeName="quaternion";Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Mn{constructor(e,t,i){super(e,t,i)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Is;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Mn{constructor(e,t,i,r){super(e,t,i,r)}};Oa.prototype.ValueTypeName="vector";var Ba=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jf=new Ba,ka=class{constructor(e){this.manager=e!==void 0?e:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},js=class extends qr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Oc=new wt,ef=new U,tf=new U,Qs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(ef),tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Oc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ta=new U,na=new ei,Jn=new U,eo=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ta,na,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new U,nf=new fe,rf=new fe,Yt=class extends eo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,nf,rf),t.subVectors(rf,nf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var $c=class extends Qs{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0}},to=class extends qr{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new $c}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Yr=class extends eo{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qc=class extends Qs{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new qc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Tr=-90,Cr=1,za=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yt(Tr,Cr,e,t);r.layers=this.layers,this.add(r);let s=new Yt(Tr,Cr,e,t);s.layers=this.layers,this.add(s);let o=new Yt(Tr,Cr,e,t);o.layers=this.layers,this.add(o);let a=new Yt(Tr,Cr,e,t);a.layers=this.layers,this.add(a);let l=new Yt(Tr,Cr,e,t);l.layers=this.layers,this.add(l);let c=new Yt(Tr,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===On)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ha=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Sh="\\[\\]\\.:\\/",X_=new RegExp("["+Sh+"]","g"),wh="[^"+Sh+"]",$_="[^"+Sh.replace("\\.","")+"]",q_=/((?:WC+[\/:])*)/.source.replace("WC",wh),Y_=/(WCOD+)?/.source.replace("WCOD",$_),Z_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),J_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),K_=new RegExp("^"+q_+Y_+Z_+J_+"$"),j_=["material","materials","bones","map"],Yc=class{constructor(e,t,i){let r=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(X_,"")}static parseTrackName(e){let t=K_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);j_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Yc;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DS=new Float32Array(1);var sf=new wt,no=class{constructor(e,t,i=0,r=1/0){this.ray=new zr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sf),this}intersectObject(e,t=!0,i=[]){return Zc(e,this,i,t),i.sort(of),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Zc(e[r],this,i,t);return i.sort(of),i}};function of(n,e){return n.distance-e.distance}function Zc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Zc(s[o],e,t,!0)}}var Jc=class n{static{n.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};function Eh(n,e,t,i){let r=Q_(i);switch(t){case mh:return n*e;case _h:return n*e/r.components*r.byteLength;case Ya:return n*e/r.components*r.byteLength;case Vi:return n*e*2/r.components*r.byteLength;case Za:return n*e*2/r.components*r.byteLength;case gh:return n*e*3/r.components*r.byteLength;case Rn:return n*e*4/r.components*r.byteLength;case Ja:return n*e*4/r.components*r.byteLength;case oo:case ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lo:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ja:case el:return Math.max(n,16)*Math.max(e,8)/4;case Ka:case Qa:return Math.max(n,8)*Math.max(e,8)/2;case tl:case nl:case rl:case sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case il:case ho:case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case xl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bl:case Ml:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wl:case El:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uo:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Q_(n){switch(n){case mn:case uh:return{byteLength:1,components:1};case jr:case dh:case Vn:return{byteLength:2,components:1};case $a:case qa:return{byteLength:2,components:4};case zn:case Xa:case Hn:return{byteLength:4,components:1};case fh:case ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function vp(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function ty(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var ny=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iy=`#ifdef USE_ALPHAHASH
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
#endif`,ry=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ay=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ly=`#ifdef USE_AOMAP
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
#endif`,cy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hy=`#ifdef USE_BATCHING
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
#endif`,uy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,py=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,my=`#ifdef USE_IRIDESCENCE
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
#endif`,gy=`#ifdef USE_BUMPMAP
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
#endif`,_y=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,by=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,My=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ey=`#define PI 3.141592653589793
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
} // validated`,Ay=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ty=`vec3 transformedNormal = objectNormal;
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
#endif`,Cy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Iy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ry=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Py=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ly="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ny=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dy=`#ifdef USE_ENVMAP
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
#endif`,Fy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Uy=`#ifdef USE_ENVMAP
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
#endif`,Oy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,By=`#ifdef USE_ENVMAP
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
#endif`,ky=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gy=`#ifdef USE_GRADIENTMAP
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
}`,Wy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yy=`#ifdef USE_ENVMAP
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
#endif`,Zy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ky=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qy=`PhysicalMaterial material;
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
#endif`,ex=`uniform sampler2D dfgLUT;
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
}`,tx=`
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
#endif`,nx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ix=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rx=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dx=`#if defined( USE_POINTS_UV )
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
#endif`,fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`#ifdef USE_MORPHTARGETS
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
#endif`,xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ex=`#ifdef USE_NORMALMAP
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
#endif`,Ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hx=`float getShadowMask() {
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
}`,Vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xx=`#ifdef USE_SKINNING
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
#endif`,$x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jx=`#ifdef USE_TRANSMISSION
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
#endif`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iv=`uniform sampler2D t2D;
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`#include <common>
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
}`,cv=`#if DEPTH_PACKING == 3200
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
}`,hv=`#define DISTANCE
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
}`,uv=`#define DISTANCE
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`uniform float scale;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,xv=`#define LAMBERT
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
}`,vv=`#define MATCAP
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
}`,bv=`#define MATCAP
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
}`,Mv=`#define NORMAL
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
}`,Sv=`#define NORMAL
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
}`,wv=`#define PHONG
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
}`,Ev=`#define PHONG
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
}`,Av=`#define STANDARD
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
}`,Tv=`#define STANDARD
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
}`,Cv=`#define TOON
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
}`,Rv=`uniform float size;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Lv=`#include <common>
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
}`,Nv=`uniform vec3 color;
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
}`,Dv=`uniform float rotation;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:ny,alphahash_pars_fragment:iy,alphamap_fragment:ry,alphamap_pars_fragment:sy,alphatest_fragment:oy,alphatest_pars_fragment:ay,aomap_fragment:ly,aomap_pars_fragment:cy,batching_pars_vertex:hy,batching_vertex:uy,begin_vertex:dy,beginnormal_vertex:fy,bsdfs:py,iridescence_fragment:my,bumpmap_pars_fragment:gy,clipping_planes_fragment:_y,clipping_planes_pars_fragment:yy,clipping_planes_pars_vertex:xy,clipping_planes_vertex:vy,color_fragment:by,color_pars_fragment:My,color_pars_vertex:Sy,color_vertex:wy,common:Ey,cube_uv_reflection_fragment:Ay,defaultnormal_vertex:Ty,displacementmap_pars_vertex:Cy,displacementmap_vertex:Iy,emissivemap_fragment:Ry,emissivemap_pars_fragment:Py,colorspace_fragment:Ly,colorspace_pars_fragment:Ny,envmap_fragment:Dy,envmap_common_pars_fragment:Fy,envmap_pars_fragment:Uy,envmap_pars_vertex:Oy,envmap_physical_pars_fragment:Yy,envmap_vertex:By,fog_vertex:ky,fog_pars_vertex:zy,fog_fragment:Hy,fog_pars_fragment:Vy,gradientmap_pars_fragment:Gy,lightmap_pars_fragment:Wy,lights_lambert_fragment:Xy,lights_lambert_pars_fragment:$y,lights_pars_begin:qy,lights_toon_fragment:Zy,lights_toon_pars_fragment:Jy,lights_phong_fragment:Ky,lights_phong_pars_fragment:jy,lights_physical_fragment:Qy,lights_physical_pars_fragment:ex,lights_fragment_begin:tx,lights_fragment_maps:nx,lights_fragment_end:ix,lightprobes_pars_fragment:rx,logdepthbuf_fragment:sx,logdepthbuf_pars_fragment:ox,logdepthbuf_pars_vertex:ax,logdepthbuf_vertex:lx,map_fragment:cx,map_pars_fragment:hx,map_particle_fragment:ux,map_particle_pars_fragment:dx,metalnessmap_fragment:fx,metalnessmap_pars_fragment:px,morphinstance_vertex:mx,morphcolor_vertex:gx,morphnormal_vertex:_x,morphtarget_pars_vertex:yx,morphtarget_vertex:xx,normal_fragment_begin:vx,normal_fragment_maps:bx,normal_pars_fragment:Mx,normal_pars_vertex:Sx,normal_vertex:wx,normalmap_pars_fragment:Ex,clearcoat_normal_fragment_begin:Ax,clearcoat_normal_fragment_maps:Tx,clearcoat_pars_fragment:Cx,iridescence_pars_fragment:Ix,opaque_fragment:Rx,packing:Px,premultiplied_alpha_fragment:Lx,project_vertex:Nx,dithering_fragment:Dx,dithering_pars_fragment:Fx,roughnessmap_fragment:Ux,roughnessmap_pars_fragment:Ox,shadowmap_pars_fragment:Bx,shadowmap_pars_vertex:kx,shadowmap_vertex:zx,shadowmask_pars_fragment:Hx,skinbase_vertex:Vx,skinning_pars_vertex:Gx,skinning_vertex:Wx,skinnormal_vertex:Xx,specularmap_fragment:$x,specularmap_pars_fragment:qx,tonemapping_fragment:Yx,tonemapping_pars_fragment:Zx,transmission_fragment:Jx,transmission_pars_fragment:Kx,uv_pars_fragment:jx,uv_pars_vertex:Qx,uv_vertex:ev,worldpos_vertex:tv,background_vert:nv,background_frag:iv,backgroundCube_vert:rv,backgroundCube_frag:sv,cube_vert:ov,cube_frag:av,depth_vert:lv,depth_frag:cv,distance_vert:hv,distance_frag:uv,equirect_vert:dv,equirect_frag:fv,linedashed_vert:pv,linedashed_frag:mv,meshbasic_vert:gv,meshbasic_frag:_v,meshlambert_vert:yv,meshlambert_frag:xv,meshmatcap_vert:vv,meshmatcap_frag:bv,meshnormal_vert:Mv,meshnormal_frag:Sv,meshphong_vert:wv,meshphong_frag:Ev,meshphysical_vert:Av,meshphysical_frag:Tv,meshtoon_vert:Cv,meshtoon_frag:Iv,points_vert:Rv,points_frag:Pv,shadow_vert:Lv,shadow_frag:Nv,sprite_vert:Dv,sprite_frag:Fv},Te={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ai={basic:{uniforms:tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:tn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:tn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Qe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:tn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:tn([Te.points,Te.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:tn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:tn([Te.common,Te.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:tn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:tn([Te.sprite,Te.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:tn([Te.common,Te.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:tn([Te.lights,Te.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ai.physical={uniforms:tn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Rl={r:0,b:0,g:0},Uv=new wt,bp=new tt;bp.set(-1,0,0,0,1,0,0,0,1);function Ov(n,e,t,i,r,s){let o=new Qe(0),a=r===!0?0:1,l,c,h=null,d=0,u=null;function f(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let b=x.backgroundBlurriness>0;v=e.get(v,b)}return v}function g(x){let v=!1,b=f(x);b===null?p(o,a):b&&b.isColor&&(p(b,1),v=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,v){let b=f(v);b&&(b.isCubeTexture||b.mapping===ro)?(c===void 0&&(c=new mt(new Xt(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:rr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(v.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bp),c.material.toneMapped=ut.getTransfer(b.colorSpace)!==xt,(h!==b||d!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new mt(new vi(2,2),new bn({name:"BackgroundMaterial",uniforms:rr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ut.getTransfer(b.colorSpace)!==xt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(Rl,Mh(n)),t.buffers.color.setClear(Rl.r,Rl.g,Rl.b,v,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),a=v,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:g,addToRenderList:_,dispose:m}}function Bv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,o=!1;function a(N,F,k,D,R){let L=!1,V=d(N,D,k,F);s!==V&&(s=V,c(s.object)),L=f(N,D,k,R),L&&g(N,D,k,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,b(N,F,k,D),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function d(N,F,k,D){let R=D.wireframe===!0,L=i[F.id];L===void 0&&(L={},i[F.id]=L);let V=N.isInstancedMesh===!0?N.id:0,j=L[V];j===void 0&&(j={},L[V]=j);let $=j[k.id];$===void 0&&($={},j[k.id]=$);let Z=$[R];return Z===void 0&&(Z=u(l()),$[R]=Z),Z}function u(N){let F=[],k=[],D=[];for(let R=0;R<t;R++)F[R]=0,k[R]=0,D[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:D,object:N,attributes:{},index:null}}function f(N,F,k,D){let R=s.attributes,L=F.attributes,V=0,j=k.getAttributes();for(let $ in j)if(j[$].location>=0){let Q=R[$],we=L[$];if(we===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(we=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(we=N.instanceColor)),Q===void 0||Q.attribute!==we||we&&Q.data!==we.data)return!0;V++}return s.attributesNum!==V||s.index!==D}function g(N,F,k,D){let R={},L=F.attributes,V=0,j=k.getAttributes();for(let $ in j)if(j[$].location>=0){let Q=L[$];Q===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor));let we={};we.attribute=Q,Q&&Q.data&&(we.data=Q.data),R[$]=we,V++}s.attributes=R,s.attributesNum=V,s.index=D}function _(){let N=s.newAttributes;for(let F=0,k=N.length;F<k;F++)N[F]=0}function p(N){m(N,0)}function m(N,F){let k=s.newAttributes,D=s.enabledAttributes,R=s.attributeDivisors;k[N]=1,D[N]===0&&(n.enableVertexAttribArray(N),D[N]=1),R[N]!==F&&(n.vertexAttribDivisor(N,F),R[N]=F)}function x(){let N=s.newAttributes,F=s.enabledAttributes;for(let k=0,D=F.length;k<D;k++)F[k]!==N[k]&&(n.disableVertexAttribArray(k),F[k]=0)}function v(N,F,k,D,R,L,V){V===!0?n.vertexAttribIPointer(N,F,k,R,L):n.vertexAttribPointer(N,F,k,D,R,L)}function b(N,F,k,D){_();let R=D.attributes,L=k.getAttributes(),V=F.defaultAttributeValues;for(let j in L){let $=L[j];if($.location>=0){let Z=R[j];if(Z===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),Z!==void 0){let Q=Z.normalized,we=Z.itemSize,Ee=e.get(Z);if(Ee===void 0)continue;let Ke=Ee.buffer,ce=Ee.type,Ue=Ee.bytesPerElement,q=ce===n.INT||ce===n.UNSIGNED_INT||Z.gpuType===Xa;if(Z.isInterleavedBufferAttribute){let ne=Z.data,Me=ne.stride,qe=Z.offset;if(ne.isInstancedInterleavedBuffer){for(let Pe=0;Pe<$.locationSize;Pe++)m($.location+Pe,ne.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Pe=0;Pe<$.locationSize;Pe++)p($.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,Ke);for(let Pe=0;Pe<$.locationSize;Pe++)v($.location+Pe,we/$.locationSize,ce,Q,Me*Ue,(qe+we/$.locationSize*Pe)*Ue,q)}else{if(Z.isInstancedBufferAttribute){for(let ne=0;ne<$.locationSize;ne++)m($.location+ne,Z.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ne=0;ne<$.locationSize;ne++)p($.location+ne);n.bindBuffer(n.ARRAY_BUFFER,Ke);for(let ne=0;ne<$.locationSize;ne++)v($.location+ne,we/$.locationSize,ce,Q,we*Ue,we/$.locationSize*ne*Ue,q)}}else if(V!==void 0){let Q=V[j];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv($.location,Q);break;case 3:n.vertexAttrib3fv($.location,Q);break;case 4:n.vertexAttrib4fv($.location,Q);break;default:n.vertexAttrib1fv($.location,Q)}}}}x()}function E(){T();for(let N in i){let F=i[N];for(let k in F){let D=F[k];for(let R in D){let L=D[R];for(let V in L)h(L[V].object),delete L[V];delete D[R]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let F=i[N.id];for(let k in F){let D=F[k];for(let R in D){let L=D[R];for(let V in L)h(L[V].object),delete L[V];delete D[R]}}delete i[N.id]}function w(N){for(let F in i){let k=i[F];for(let D in k){let R=k[D];if(R[N.id]===void 0)continue;let L=R[N.id];for(let V in L)h(L[V].object),delete L[V];delete R[N.id]}}}function y(N){for(let F in i){let k=i[F],D=N.isInstancedMesh===!0?N.id:0,R=k[D];if(R!==void 0){for(let L in R){let V=R[L];for(let j in V)h(V[j].object),delete V[j];delete R[L]}delete k[D],Object.keys(k).length===0&&delete i[F]}}}function T(){C(),o=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function kv(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function zv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Rn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let y=w===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==mn&&w!==Hn&&!y&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:b,maxSamples:E,samples:S}}function Hv(n){let e=this,t=null,i=0,r=!1,s=!1,o=new xn,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||r;return r=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!r||g===null||g.length===0||s&&!p)s?h(null):c();else{let x=s?0:i,v=x*4,b=m.clippingState||null;l.value=b,b=h(g,u,v,f);for(let E=0;E!==v;++E)b[E]=t[E];m.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,b=f;v!==_;++v,b+=4)o.copy(d[v]).applyMatrix4(x,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var ts=4,Vv=6,Gv=20,Wv=256,fo=new Yr,Qf=new Qe,Ah=null,Th=0,Ch=0,Ih=!1,Xv=new U,sr=new U,Ll=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Xv}=s;Ah=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ah,Th,Ch),this._renderer.xr.enabled=Ih,e.scissorTest=!1,es(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ki||e.mapping===nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ah=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Vn,format:Rn,colorSpace:Rs,depthBuffer:!1},r=ep(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ep(e,t,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=$v(s)),this._blurMaterial=Yv(s,e,t),this._ggxMaterial=qv(s,e,t)}return r}_compileMaterial(e){let t=new mt(new Wt,e);this._renderer.compile(t,fo)}_sceneToCubeUV(e,t,i,r,s){let l=new Yt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Qf),d.toneMapping=kn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new mt(new Xt,new Bn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,p=_.material,m=!1,x=e.background;x?x.isColor&&(p.color.copy(x),e.background=null,m=!0):(p.color.copy(Qf),m=!0);for(let v=0;v<6;v++){let b=v%3;b===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[v],s.y,s.z)):b===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[v]));let E=this._cubeSize;es(r,b*E,v>2?E:0,E,E),d.setRenderTarget(r),m&&d.render(_,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ki||e.mapping===nr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;es(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,fo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:g}=this,_=this._sizeLods[i],p=3*_*(i>g-ts?i-g+ts:0),m=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,es(s,p,m,3*_,2*_),r.setRenderTarget(s),r.render(a,fo),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-i,es(e,p,m,3*_,2*_),r.setRenderTarget(e),r.render(a,fo)}_blur(e,t,i,r){let s=this._pingPongRenderTarget,o=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,i,o),this._blurPass(s,e,i,i,o)}_blurPass(e,t,i,r,s){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[r];l.material=a;let c=a.uniforms;c.envMap.value=e.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[r],d=3*h*(r>this._lodMax-ts?r-this._lodMax+ts:0),u=4*(this._cubeSize-h);es(t,d,u,3*h,2*h),o.setRenderTarget(t),o.render(l,fo)}};function $v(n){let e=[],t=[],i=n,r=n-ts+1+Vv;for(let s=0;s<r;s++){let o=Math.pow(2,i);e.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,g=new Float32Array(f*u*d),_=new Float32Array(f*u*d);for(let m=0;m<d;m++){let x=m%3*2/3-1,v=m>2?0:-1,b=[x,v,0,x+2/3,v,0,x+2/3,v+1,0,x,v,0,x+2/3,v+1,0,x,v+1,0];g.set(b,f*u*m);for(let E=0;E<u;E++){let S=h[E*2]*2-1,w=h[E*2+1]*2-1;m===0?sr.set(1,w,S):m===1?sr.set(-S,1,-w):m===2?sr.set(-S,w,1):m===3?sr.set(-1,w,-S):m===4?sr.set(-S,-1,w):sr.set(S,w,-1),sr.toArray(_,(m*u+E)*f)}}let p=new Wt;p.setAttribute("position",new fn(g,f)),p.setAttribute("outputDirection",new fn(_,f)),t.push(new mt(p,null)),i>ts&&i--}return{lodMeshes:t,sizeLods:e}}function ep(n,e,t){let i=new pn(n,e,t);return i.texture.mapping=ro,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function es(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function qv(n,e,t){return new bn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Wv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Yv(n,e,t){return new bn({name:"SphericalGaussianBlur",defines:{SAMPLES:Gv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function tp(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function np(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Fl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Nl=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Bs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xt(5,5,5),s=new bn({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:si});s.uniforms.tEquirect.value=t;let o=new mt(r,s),a=t.minFilter;return t.minFilter===zi&&(t.minFilter=Zt),new za(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}};function Zv(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?o(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===Va||f===Ga)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Nl(g.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u.mapping,g=f===Va||f===Ga,_=f===ki||f===nr;if(g||_){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Ll(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let x=u.image;return g&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new Ll(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===Va?u.mapping=ki:f===Ga&&(u.mapping=nr),u}function l(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function Jv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ki("WebGLRenderer: "+i+" extension not supported."),r}}}function Kv(n,e,t,i){let r={},s=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete r[u.id];let f=s.get(u);f&&(e.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],n.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,_=0;if(g===void 0)return;if(f!==null){let x=f.array;_=f.version;for(let v=0,b=x.length;v<b;v+=3){let E=x[v+0],S=x[v+1],w=x[v+2];u.push(E,S,S,w,w,E)}}else{let x=g.array;_=g.version;for(let v=0,b=x.length/3-1;v<b;v+=3){let E=v+0,S=v+1,w=v+2;u.push(E,S,S,w,w,E)}}let p=new(g.count>=65535?Us:Fs)(u,1);p.version=_;let m=s.get(d);m&&e.remove(m),s.set(d,p)}function h(d){let u=s.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function jv(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,s,d*o),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,s,d*o,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function eb(n,e,t){let i=new WeakMap,r=new Rt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let T=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let b=a.attributes.position.count*v,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*E*4*d),w=new Ns(S,b,E,d);w.type=Hn,w.needsUpdate=!0;let y=v*4;for(let C=0;C<d;C++){let N=p[C],F=m[C],k=x[C],D=b*E*4*C;for(let R=0;R<N.count;R++){let L=R*y;f===!0&&(r.fromBufferAttribute(N,R),S[D+L+0]=r.x,S[D+L+1]=r.y,S[D+L+2]=r.z,S[D+L+3]=0),g===!0&&(r.fromBufferAttribute(F,R),S[D+L+4]=r.x,S[D+L+5]=r.y,S[D+L+6]=r.z,S[D+L+7]=0),_===!0&&(r.fromBufferAttribute(k,R),S[D+L+8]=r.x,S[D+L+9]=r.y,S[D+L+10]=r.z,S[D+L+11]=k.itemSize===4?r.w:1)}}u={count:d,texture:w,size:new fe(b,E)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function tb(n,e,t,i,r){let s=new WeakMap;function o(c){let h=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var nb={[rh]:"LINEAR_TONE_MAPPING",[sh]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[io]:"ACES_FILMIC_TONE_MAPPING",[lh]:"AGX_TONE_MAPPING",[ch]:"NEUTRAL_TONE_MAPPING",[ah]:"CUSTOM_TONE_MAPPING"};function ib(n,e,t,i,r,s){let o=new pn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new Wt;c.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Et([0,2,0,0,2,0],2));let h=new Ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new mt(c,h),u=new Yr(-1,1,1,-1,0,1),f=null,g=null,_=!1,p,m=null,x=[],v=!1;this.setSize=function(b,E){o.setSize(b,E),a!==null&&a.setSize(b,E),l!==null&&l.setSize(b,E);for(let S=0;S<x.length;S++){let w=x[S];w.setSize&&w.setSize(b,E)}},this.setEffects=function(b){x=b,v=x.length>0&&x[0].isRenderPass===!0;let E=o.width,S=o.height;x.length>0&&a===null&&(a=new pn(E,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(E,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<x.length;w++){let y=x[w];y.setSize&&y.setSize(E,S)}},this.begin=function(b,E){if(_||b.toneMapping===kn&&x.length===0)return!1;if(m=E,E!==null){let S=E.width,w=E.height;(o.width!==S||o.height!==w)&&this.setSize(S,w)}return v===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=kn,!0},this.hasRenderPass=function(){return v},this.end=function(b,E){b.toneMapping=p,_=!0;let S=o,w=a;for(let y=0;y<x.length;y++){let T=x[y];T.enabled!==!1&&(T.render(b,w,S,E),T.needsSwap!==!1&&(S=w,w=w===a?l:a))}if(f!==b.outputColorSpace||g!==b.toneMapping){f=b.outputColorSpace,g=b.toneMapping,h.defines={},ut.getTransfer(f)===xt&&(h.defines.SRGB_TRANSFER="");let y=nb[g];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,b.setRenderTarget(m),b.render(d,u),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Mp=new ln,Lh=new Di(1,1),Sp=new Ns,wp=new ga,Ep=new Bs,ip=[],rp=[],sp=new Float32Array(16),op=new Float32Array(9),ap=new Float32Array(4);function is(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=ip[r];if(s===void 0&&(s=new Float32Array(r),ip[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ul(n,e){let t=rp[e];t===void 0&&(t=new Int32Array(e),rp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function rb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function ob(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function ab(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function lb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;ap.set(i),n.uniformMatrix2fv(this.addr,!1,ap),zt(t,i)}}function cb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;op.set(i),n.uniformMatrix3fv(this.addr,!1,op),zt(t,i)}}function hb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,i))return;sp.set(i),n.uniformMatrix4fv(this.addr,!1,sp),zt(t,i)}}function ub(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function mb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function _b(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function xb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Lh.compareFunction=t.isReversedDepthBuffer()?Il:Cl,s=Lh):s=Mp,t.setTexture2D(e||s,r)}function vb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||wp,r)}function bb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Ep,r)}function Mb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Sp,r)}function Sb(n){switch(n){case 5126:return rb;case 35664:return sb;case 35665:return ob;case 35666:return ab;case 35674:return lb;case 35675:return cb;case 35676:return hb;case 5124:case 35670:return ub;case 35667:case 35671:return db;case 35668:case 35672:return fb;case 35669:case 35673:return pb;case 5125:return mb;case 36294:return gb;case 36295:return _b;case 36296:return yb;case 35678:case 36198:case 36298:case 36306:case 35682:return xb;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return bb;case 36289:case 36303:case 36311:case 36292:return Mb}}function wb(n,e){n.uniform1fv(this.addr,e)}function Eb(n,e){let t=is(e,this.size,2);n.uniform2fv(this.addr,t)}function Ab(n,e){let t=is(e,this.size,3);n.uniform3fv(this.addr,t)}function Tb(n,e){let t=is(e,this.size,4);n.uniform4fv(this.addr,t)}function Cb(n,e){let t=is(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ib(n,e){let t=is(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Rb(n,e){let t=is(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Pb(n,e){n.uniform1iv(this.addr,e)}function Lb(n,e){n.uniform2iv(this.addr,e)}function Nb(n,e){n.uniform3iv(this.addr,e)}function Db(n,e){n.uniform4iv(this.addr,e)}function Fb(n,e){n.uniform1uiv(this.addr,e)}function Ub(n,e){n.uniform2uiv(this.addr,e)}function Ob(n,e){n.uniform3uiv(this.addr,e)}function Bb(n,e){n.uniform4uiv(this.addr,e)}function kb(n,e,t){let i=this.cache,r=e.length,s=Ul(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Lh:o=Mp;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function zb(n,e,t){let i=this.cache,r=e.length,s=Ul(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||wp,s[o])}function Hb(n,e,t){let i=this.cache,r=e.length,s=Ul(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Ep,s[o])}function Vb(n,e,t){let i=this.cache,r=e.length,s=Ul(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Sp,s[o])}function Gb(n){switch(n){case 5126:return wb;case 35664:return Eb;case 35665:return Ab;case 35666:return Tb;case 35674:return Cb;case 35675:return Ib;case 35676:return Rb;case 5124:case 35670:return Pb;case 35667:case 35671:return Lb;case 35668:case 35672:return Nb;case 35669:case 35673:return Db;case 5125:return Fb;case 36294:return Ub;case 36295:return Ob;case 36296:return Bb;case 35678:case 36198:case 36298:case 36306:case 35682:return kb;case 35679:case 36299:case 36307:return zb;case 35680:case 36300:case 36308:case 36293:return Hb;case 36289:case 36303:case 36311:case 36292:return Vb}}var Nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Sb(t.type)}},Dh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gb(t.type)}},Fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function lp(n,e){n.seq.push(e),n.map[e.id]=e}function Wb(n,e,t){let i=n.name,r=i.length;for(Rh.lastIndex=0;;){let s=Rh.exec(i),o=Rh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){lp(t,c===void 0?new Nh(a,n,e):new Dh(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Fh(a),lp(t,d)),t=d}}}var ns=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Wb(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function cp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Xb=37297,$b=0;function qb(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var hp=new tt;function Yb(n){ut._getMatrix(hp,ut.workingColorSpace,n);let e=`mat3( ${hp.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Ps:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function up(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+qb(n.getShaderSource(e),a)}else return s}function Zb(n,e){let t=Yb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Jb={[rh]:"Linear",[sh]:"Reinhard",[oh]:"Cineon",[io]:"ACESFilmic",[lh]:"AgX",[ch]:"Neutral",[ah]:"Custom"};function Kb(n,e){let t=Jb[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pl=new U;function jb(){ut.getLuminanceCoefficients(Pl);let n=Pl.x.toFixed(4),e=Pl.y.toFixed(4),t=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function eM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function mo(n){return n!==""}function dp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(n){return n.replace(nM,rM)}var iM=new Map;function rM(n,e){let t=ot[e];if(t===void 0){let i=iM.get(e);if(i!==void 0)t=ot[i],Ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Uh(t)}var sM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pp(n){return n.replace(sM,oM)}function oM(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function mp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var aM={[er]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function lM(n){return aM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cM={[ki]:"ENVMAP_TYPE_CUBE",[nr]:"ENVMAP_TYPE_CUBE",[ro]:"ENVMAP_TYPE_CUBE_UV"};function hM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":cM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var uM={[nr]:"ENVMAP_MODE_REFRACTION"};function dM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":uM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fM={[ih]:"ENVMAP_BLENDING_MULTIPLY",[Cf]:"ENVMAP_BLENDING_MIX",[If]:"ENVMAP_BLENDING_ADD"};function pM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":fM[n.combine]||"ENVMAP_BLENDING_NONE"}function mM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function gM(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=lM(t),c=hM(t),h=dM(t),d=pM(t),u=mM(t),f=Qb(t),g=eM(s),_=r.createProgram(),p,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mo).join(`
`),m.length>0&&(m+=`
`)):(p=[mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),m=[mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?ot.tonemapping_pars_fragment:"",t.toneMapping!==kn?Kb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Zb("linearToOutputTexel",t.outputColorSpace),jb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),o=Uh(o),o=dp(o,t),o=fp(o,t),a=Uh(a),a=dp(a,t),a=fp(a,t),o=pp(o),a=pp(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+p+o,b=x+m+a,E=cp(r,r.VERTEX_SHADER,v),S=cp(r,r.FRAGMENT_SHADER,b);r.attachShader(_,E),r.attachShader(_,S),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function w(N){if(n.debug.checkShaderErrors){let F=r.getProgramInfoLog(_)||"",k=r.getShaderInfoLog(E)||"",D=r.getShaderInfoLog(S)||"",R=F.trim(),L=k.trim(),V=D.trim(),j=!0,$=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,E,S);else{let Z=up(r,E,"vertex"),Q=up(r,S,"fragment");je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+R+`
`+Z+`
`+Q)}else R!==""?Ye("WebGLProgram: Program Info Log:",R):(L===""||V==="")&&($=!1);$&&(N.diagnostics={runnable:j,programLog:R,vertexShader:{log:L,prefix:p},fragmentShader:{log:V,prefix:m}})}r.deleteShader(E),r.deleteShader(S),y=new ns(r,_),T=tM(r,_)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(_,Xb)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$b++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=S,this}var _M=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bh(e),t.set(e,i)),i}},Bh=class{constructor(e){this.id=_M++,this.code=e,this.usedTimes=0}};function yM(n){return n===Vi||n===ho||n===uo}function xM(n,e,t,i,r,s){let o=new Br,a=new Oh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,T,C,N,F,k){let D=N.fog,R=F.geometry,L=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,j=e.get(y.envMap||L,V),$=j&&j.mapping===ro?j.image.height:null,Z=f[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&Ye("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let Q=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,we=Q!==void 0?Q.length:0,Ee=0;R.morphAttributes.position!==void 0&&(Ee=1),R.morphAttributes.normal!==void 0&&(Ee=2),R.morphAttributes.color!==void 0&&(Ee=3);let Ke,ce,Ue,q;if(Z){let _t=ai[Z];Ke=_t.vertexShader,ce=_t.fragmentShader}else{Ke=y.vertexShader,ce=y.fragmentShader;let _t=a.getVertexShaderStage(y),H=a.getFragmentShaderStage(y);a.update(y,_t,H),Ue=_t.id,q=H.id}let ne=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),qe=F.isInstancedMesh===!0,Pe=F.isBatchedMesh===!0,Ze=!!y.map,dt=!!y.matcap,ie=!!j,oe=!!y.aoMap,he=!!y.lightMap,de=!!y.bumpMap&&y.wireframe===!1,pe=!!y.normalMap,Oe=!!y.displacementMap,We=!!y.emissiveMap,ze=!!y.metalnessMap,Je=!!y.roughnessMap,P=y.anisotropy>0,ht=y.clearcoat>0,it=y.dispersion>0,I=y.retroreflectivity>0,M=y.iridescence>0,z=y.sheen>0,X=y.transmission>0,K=P&&!!y.anisotropyMap,se=ht&&!!y.clearcoatMap,le=ht&&!!y.clearcoatNormalMap,J=ht&&!!y.clearcoatRoughnessMap,ee=M&&!!y.iridescenceMap,xe=M&&!!y.iridescenceThicknessMap,Ie=z&&!!y.sheenColorMap,Se=z&&!!y.sheenRoughnessMap,me=!!y.specularMap,He=!!y.specularColorMap,$e=!!y.specularIntensityMap,et=X&&!!y.transmissionMap,B=X&&!!y.thicknessMap,ve=!!y.gradientMap,te=!!y.alphaMap,ge=y.alphaTest>0,Ae=!!y.alphaHash,re=!!y.extensions,Ve=kn;y.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ve=n.toneMapping);let Fe={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:Ke,fragmentShader:ce,defines:y.defines,customVertexShaderID:Ue,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:Pe,batchingColor:Pe&&F._colorsTexture!==null,instancing:qe,instancingColor:qe&&F.instanceColor!==null,instancingMorph:qe&&F.morphTexture!==null,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ze,matcap:dt,envMap:ie,envMapMode:ie&&j.mapping,envMapCubeUVHeight:$,aoMap:oe,lightMap:he,bumpMap:de,normalMap:pe,displacementMap:Oe,emissiveMap:We,normalMapObjectSpace:pe&&y.normalMapType===Lf,normalMapTangentSpace:pe&&y.normalMapType===Tl,packedNormalMap:pe&&y.normalMapType===Tl&&yM(y.normalMap.format),metalnessMap:ze,roughnessMap:Je,anisotropy:P,anisotropyMap:K,clearcoat:ht,clearcoatMap:se,clearcoatNormalMap:le,clearcoatRoughnessMap:J,dispersion:it,retroreflection:I,iridescence:M,iridescenceMap:ee,iridescenceThicknessMap:xe,sheen:z,sheenColorMap:Ie,sheenRoughnessMap:Se,specularMap:me,specularColorMap:He,specularIntensityMap:$e,transmission:X,transmissionMap:et,thicknessMap:B,gradientMap:ve,opaque:y.transparent===!1&&y.blending===Kr&&y.alphaToCoverage===!1,alphaMap:te,alphaTest:ge,alphaHash:Ae,combine:y.combine,mapUv:Ze&&g(y.map.channel),aoMapUv:oe&&g(y.aoMap.channel),lightMapUv:he&&g(y.lightMap.channel),bumpMapUv:de&&g(y.bumpMap.channel),normalMapUv:pe&&g(y.normalMap.channel),displacementMapUv:Oe&&g(y.displacementMap.channel),emissiveMapUv:We&&g(y.emissiveMap.channel),metalnessMapUv:ze&&g(y.metalnessMap.channel),roughnessMapUv:Je&&g(y.roughnessMap.channel),anisotropyMapUv:K&&g(y.anisotropyMap.channel),clearcoatMapUv:se&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:le&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Se&&g(y.sheenRoughnessMap.channel),specularMapUv:me&&g(y.specularMap.channel),specularColorMapUv:He&&g(y.specularColorMap.channel),specularIntensityMapUv:$e&&g(y.specularIntensityMap.channel),transmissionMapUv:et&&g(y.transmissionMap.channel),thicknessMapUv:B&&g(y.thicknessMap.channel),alphaMapUv:te&&g(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(pe||P),vertexNormals:!!R.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!R.attributes.uv&&(Ze||te),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||R.attributes.normal===void 0&&pe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ee,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:k.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Ze&&y.map.isVideoTexture===!0&&ut.getTransfer(y.map.colorSpace)===xt,decodeVideoTextureEmissive:We&&y.emissiveMap.isVideoTexture===!0&&ut.getTransfer(y.emissiveMap.colorSpace)===xt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ri,flipSided:y.side===hn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:re&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&y.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function p(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)T.push(C),T.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(m(T,y),x(T,y),T.push(n.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function m(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function x(y,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let T=f[y.type],C;if(T){let N=ai[T];C=Jf.clone(N.uniforms)}else C=y.uniforms;return C}function b(y,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new gM(n,T,y,r),c.push(C),h.set(T,C)),C}function E(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){a.remove(y)}function w(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:E,releaseShaderCache:S,programs:c,dispose:w}}function vM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function bM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function gp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _p(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,_,p,m){let x=n[e];return x===void 0?(x={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},n[e]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=g,x.materialVariant=o(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=p,x.group=m),e++,x}function l(u,f,g,_,p,m,x){x.reversedDepth===!0&&(p=-p);let v=a(u,f,g,_,p,m);g.transmission>0?i.push(v):g.transparent===!0?r.push(v):t.push(v)}function c(u,f,g,_,p,m){let x=a(u,f,g,_,p,m);g.transmission>0?i.unshift(x):g.transparent===!0?r.unshift(x):t.unshift(x)}function h(u,f){t.length>1&&t.sort(u||bM),i.length>1&&i.sort(f||gp),r.length>1&&r.sort(f||gp)}function d(){for(let u=e,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function MM(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new _p,n.set(i,[o])):r>=s.length?(o=new _p,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function SM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Qe};break;case"SpotLight":t={position:new U,direction:new U,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function wM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var EM=0;function AM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function TM(n){let e=new SM,t=wM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let r=new U,s=new wt,o=new wt;function a(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,x=0,v=0,b=0,E=0,S=0,w=0,y=0,T=0,C=0;c.sort(AM);for(let F=0,k=c.length;F<k;F++){let D=c[F],R=D.color,L=D.intensity,V=D.distance,j=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Vi?j=D.shadow.map.texture:j=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=R.r*L,d+=R.g*L,u+=R.b*L;else if(D.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(D.sh.coefficients[$],L);C++}else if(D.isSunLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[g]=Q,i.sunShadowMap[g]=j;let we=Z.getViewportCount();for(let Ee=0;Ee<we;Ee++)i.sunShadowMatrix[_+Ee]=Z.getMatrix(Ee),i.sunShadowCascade[_+Ee]=Z._cascadeData[Ee];_+=we,g++}i.sun[f]=$,f++}else if(D.isDirectionalLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=D.shadow.matrix,E++}i.directional[p]=$,p++}else if(D.isSpotLight){let $=e.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(R).multiplyScalar(L),$.distance=V,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,i.spot[x]=$;let Z=D.shadow;if(D.map&&(i.spotLightMap[y]=D.map,y++,Z.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[x]=Z.matrix,D.castShadow){let Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,i.spotShadow[x]=Q,i.spotShadowMap[x]=j,w++}x++}else if(D.isRectAreaLight){let $=e.get(D);$.color.copy(R).multiplyScalar(L),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),i.rectArea[v]=$,v++}else if(D.isPointLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){let Z=D.shadow,Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=j,i.pointShadowMatrix[m]=D.shadow.matrix,S++}i.point[m]=$,m++}else if(D.isHemisphereLight){let $=e.get(D);$.skyColor.copy(D.color).multiplyScalar(L),$.groundColor.copy(D.groundColor).multiplyScalar(L),i.hemi[b]=$,b++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let N=i.hash;(N.sunLength!==f||N.directionalLength!==p||N.pointLength!==m||N.spotLength!==x||N.rectAreaLength!==v||N.hemiLength!==b||N.numSunShadows!==g||N.numDirectionalShadows!==E||N.numPointShadows!==S||N.numSpotShadows!==w||N.numSpotMaps!==y||N.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=p,i.spot.length=x,i.rectArea.length=v,i.point.length=m,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=w,i.spotShadowMap.length=w,i.spotLightMatrix.length=w+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,N.sunLength=f,N.directionalLength=p,N.pointLength=m,N.spotLength=x,N.rectAreaLength=v,N.hemiLength=b,N.numSunShadows=g,N.numDirectionalShadows=E,N.numPointShadows=S,N.numSpotShadows=w,N.numSpotMaps=y,N.numLightProbes=C,i.version=EM++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let b=c[x];if(b.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),u++}else if(b.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function yp(n){let e=new TM(n),t=[],i=[],r=[];function s(u){d.camera=u,t.length=0,i.length=0,r.length=0}function o(u){t.push(u)}function a(u){i.push(u)}function l(u){r.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function CM(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new yp(n),e.set(r,[a])):s>=o.length?(a=new yp(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var IM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RM=`uniform sampler2D shadow_pass;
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
}`,PM=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],LM=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],xp=new wt,po=new U,Ph=new U;function NM(n,e,t){let i=new Hr,r=new fe,s=new fe,o=new Rt,a=new Ca,l=new Ia,c={},h=t.maxTextureSize,d={[ii]:hn,[hn]:ii,[ri]:ri},u=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:IM,fragmentShader:RM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new mt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let m=this.type;this.render=function(S,w,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===cf&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let T=n.getRenderTarget(),C=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),F=n.state;F.setBlending(si),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=m!==this.type;k&&w.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(R=>R.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,R=S.length;D<R;D++){let L=S[D],V=L.shadow;if(V===void 0){Ye("WebGLShadowMap:",L,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let j=V.getFrameExtents();r.multiply(j),s.copy(V.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/j.x),r.x=s.x*j.x,V.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/j.y),r.y=s.y*j.y,V.mapSize.y=s.y));let $=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=$,V.map===null||k===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Jr){if(L.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new pn(r.x,r.y,{format:Vi,type:Vn,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),V.map.texture.name=L.name+".shadowMap",V.map.depthTexture=new Di(r.x,r.y,Hn),V.map.depthTexture.name=L.name+".shadowMapDepth",V.map.depthTexture.format=jn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Gt,V.map.depthTexture.magFilter=Gt}else L.isPointLight?(V.map=new Nl(r.x),V.map.depthTexture=new va(r.x,zn)):(V.map=new pn(r.x,r.y),V.map.depthTexture=new Di(r.x,r.y,zn)),V.map.depthTexture.name=L.name+".shadowMap",V.map.depthTexture.format=jn,this.type===er?(V.map.depthTexture.compareFunction=$?Il:Cl,V.map.depthTexture.minFilter=Zt,V.map.depthTexture.magFilter=Zt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Gt,V.map.depthTexture.magFilter=Gt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==r.x||V.map.height!==r.y)&&V.map.setSize(r.x,r.y);let Z=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();L.isPointLight!==!0&&V.updateMatrices(L,y);for(let Q=0;Q<Z;Q++){let we=V.getCamera(Q);if(L.isPointLight){let Ee=V.camera,Ke=V.matrix,ce=L.distance||Ee.far;ce!==Ee.far&&(Ee.far=ce,Ee.updateProjectionMatrix()),po.setFromMatrixPosition(L.matrixWorld),Ee.position.copy(po),Ph.copy(Ee.position),Ph.add(PM[Q]),Ee.up.copy(LM[Q]),Ee.lookAt(Ph),Ee.updateMatrixWorld(),Ke.makeTranslation(-po.x,-po.y,-po.z),xp.multiplyMatrices(Ee.projectionMatrix,Ee.matrixWorldInverse),V._frustum.setFromProjectionMatrix(xp,Ee.coordinateSystem,Ee.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Q),n.clear();else{Q===0&&(n.setRenderTarget(V.map),n.clear());let Ee=V.getViewport(Q);o.set(s.x*Ee.x,s.y*Ee.y,s.x*Ee.z,s.y*Ee.w),F.viewport(o)}i=V.getFrustum(Q),b(w,y,we,L,this.type)}V.isPointLightShadow!==!0&&this.type===Jr&&x(V,y),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(T,C,N)};function x(S,w){let y=e.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new pn(r.x,r.y,{format:Vi,type:Vn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,y,u,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,y,f,_,null)}function v(S,w,y,T){let C=null,N=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)C=N;else if(C=y.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let F=C.uuid,k=w.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let R=D[k];R===void 0&&(R=C.clone(),D[k]=R,w.addEventListener("dispose",E)),C=R}if(C.visible=w.visible,C.wireframe=w.wireframe,T===Jr?C.side=w.shadowSide!==null?w.shadowSide:w.side:C.side=w.shadowSide!==null?w.shadowSide:d[w.side],C.alphaMap=w.alphaMap,C.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,C.map=w.map,C.clipShadows=w.clipShadows,C.clippingPlanes=w.clippingPlanes,C.clipIntersection=w.clipIntersection,C.displacementMap=w.displacementMap,C.displacementScale=w.displacementScale,C.displacementBias=w.displacementBias,C.wireframeLinewidth=w.wireframeLinewidth,C.linewidth=w.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=n.properties.get(C);F.light=y}return C}function b(S,w,y,T,C){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Jr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let k=e.update(S),D=S.material;if(Array.isArray(D)){let R=k.groups;for(let L=0,V=R.length;L<V;L++){let j=R[L],$=D[j.materialIndex];if($&&$.visible){let Z=v(S,$,T,C);S.onBeforeShadow(n,S,w,y,k,Z,j),n.renderBufferDirect(y,null,k,Z,S,j),S.onAfterShadow(n,S,w,y,k,Z,j)}}}else if(D.visible){let R=v(S,D,T,C);S.onBeforeShadow(n,S,w,y,k,R,null),n.renderBufferDirect(y,null,k,R,S,null),S.onAfterShadow(n,S,w,y,k,R,null)}}let F=S.children;for(let k=0,D=F.length;k<D;k++)b(F[k],w,y,T,C)}function E(S){S.target.removeEventListener("dispose",E);for(let y in c){let T=c[y],C=S.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function DM(n,e){function t(){let B=!1,ve=new Rt,te=null,ge=new Rt(0,0,0,0);return{setMask:function(Ae){te!==Ae&&!B&&(n.colorMask(Ae,Ae,Ae,Ae),te=Ae)},setLocked:function(Ae){B=Ae},setClear:function(Ae,re,Ve,Fe,_t){_t===!0&&(Ae*=Fe,re*=Fe,Ve*=Fe),ve.set(Ae,re,Ve,Fe),ge.equals(ve)===!1&&(n.clearColor(Ae,re,Ve,Fe),ge.copy(ve))},reset:function(){B=!1,te=null,ge.set(-1,0,0,0)}}}function i(){let B=!1,ve=!1,te=null,ge=null,Ae=null;return{setReversed:function(re){if(ve!==re){let Ve=e.get("EXT_clip_control");re?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),ve=re;let Fe=Ae;Ae=null,this.setClear(Fe)}},getReversed:function(){return ve},setTest:function(re){re?ne(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(re){te!==re&&!B&&(n.depthMask(re),te=re)},setFunc:function(re){if(ve&&(re=Wf[re]),ge!==re){switch(re){case sa:n.depthFunc(n.NEVER);break;case oa:n.depthFunc(n.ALWAYS);break;case aa:n.depthFunc(n.LESS);break;case Lr:n.depthFunc(n.LEQUAL);break;case la:n.depthFunc(n.EQUAL);break;case ca:n.depthFunc(n.GEQUAL);break;case ha:n.depthFunc(n.GREATER);break;case ua:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=re}},setLocked:function(re){B=re},setClear:function(re){Ae!==re&&(Ae=re,ve&&(re=1-re),n.clearDepth(re))},reset:function(){B=!1,te=null,ge=null,Ae=null,ve=!1}}}function r(){let B=!1,ve=null,te=null,ge=null,Ae=null,re=null,Ve=null,Fe=null,_t=null;return{setTest:function(H){B||(H?ne(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(H){ve!==H&&!B&&(n.stencilMask(H),ve=H)},setFunc:function(H,be,_e){(te!==H||ge!==be||Ae!==_e)&&(n.stencilFunc(H,be,_e),te=H,ge=be,Ae=_e)},setOp:function(H,be,_e){(re!==H||Ve!==be||Fe!==_e)&&(n.stencilOp(H,be,_e),re=H,Ve=be,Fe=_e)},setLocked:function(H){B=H},setClear:function(H){_t!==H&&(n.clearStencil(H),_t=H)},reset:function(){B=!1,ve=null,te=null,ge=null,Ae=null,re=null,Ve=null,Fe=null,_t=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,x=null,v=null,b=null,E=null,S=null,w=null,y=new Qe(0,0,0),T=0,C=!1,N=null,F=null,k=null,D=null,R=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec($)[1]),V=j>=1):$.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),V=j>=2);let Z=null,Q={},we=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),Ke=new Rt().fromArray(we),ce=new Rt().fromArray(Ee);function Ue(B,ve,te,ge){let Ae=new Uint8Array(4),re=n.createTexture();n.bindTexture(B,re),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<te;Ve++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ve,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(ve+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return re}let q={};q[n.TEXTURE_2D]=Ue(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=Ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=Ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=Ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(Lr),de(!1),pe(Kc),ne(n.CULL_FACE),oe(si);function ne(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function Me(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function qe(B,ve){return u[B]!==ve?(n.bindFramebuffer(B,ve),u[B]=ve,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ve),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ve),!0):!1}function Pe(B,ve){let te=g,ge=!1;if(B){te=f.get(ve),te===void 0&&(te=[],f.set(ve,te));let Ae=B.textures;if(te.length!==Ae.length||te[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Ve=Ae.length;re<Ve;re++)te[re]=n.COLOR_ATTACHMENT0+re;te.length=Ae.length,ge=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ge=!0);ge&&n.drawBuffers(te)}function Ze(B){return _!==B?(n.useProgram(B),_=B,!0):!1}let dt={[tr]:n.FUNC_ADD,[uf]:n.FUNC_SUBTRACT,[df]:n.FUNC_REVERSE_SUBTRACT};dt[ff]=n.MIN,dt[pf]=n.MAX;let ie={[mf]:n.ZERO,[gf]:n.ONE,[_f]:n.SRC_COLOR,[th]:n.SRC_ALPHA,[Sf]:n.SRC_ALPHA_SATURATE,[bf]:n.DST_COLOR,[xf]:n.DST_ALPHA,[yf]:n.ONE_MINUS_SRC_COLOR,[nh]:n.ONE_MINUS_SRC_ALPHA,[Mf]:n.ONE_MINUS_DST_COLOR,[vf]:n.ONE_MINUS_DST_ALPHA,[wf]:n.CONSTANT_COLOR,[Ef]:n.ONE_MINUS_CONSTANT_COLOR,[Af]:n.CONSTANT_ALPHA,[Tf]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(B,ve,te,ge,Ae,re,Ve,Fe,_t,H){if(B===si){p===!0&&(Me(n.BLEND),p=!1);return}if(p===!1&&(ne(n.BLEND),p=!0),B!==hf){if(B!==m||H!==C){if((x!==tr||E!==tr)&&(n.blendEquation(n.FUNC_ADD),x=tr,E=tr),H)switch(B){case Kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jc:n.blendFunc(n.ONE,n.ONE);break;case Qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",B);break}else switch(B){case Kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qc:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",B);break}v=null,b=null,S=null,w=null,y.set(0,0,0),T=0,m=B,C=H}return}Ae=Ae||ve,re=re||te,Ve=Ve||ge,(ve!==x||Ae!==E)&&(n.blendEquationSeparate(dt[ve],dt[Ae]),x=ve,E=Ae),(te!==v||ge!==b||re!==S||Ve!==w)&&(n.blendFuncSeparate(ie[te],ie[ge],ie[re],ie[Ve]),v=te,b=ge,S=re,w=Ve),(Fe.equals(y)===!1||_t!==T)&&(n.blendColor(Fe.r,Fe.g,Fe.b,_t),y.copy(Fe),T=_t),m=B,C=!1}function he(B,ve){B.side===ri?Me(n.CULL_FACE):ne(n.CULL_FACE);let te=B.side===hn;ve&&(te=!te),de(te),B.blending===Kr&&B.transparent===!1?oe(si):oe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);let ge=B.stencilWrite;a.setTest(ge),ge&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),We(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(B){N!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),N=B)}function pe(B){B!==af?(ne(n.CULL_FACE),B!==F&&(B===Kc?n.cullFace(n.BACK):B===lf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),F=B}function Oe(B){B!==k&&(V&&n.lineWidth(B),k=B)}function We(B,ve,te){B?(ne(n.POLYGON_OFFSET_FILL),(D!==ve||R!==te)&&(D=ve,R=te,o.getReversed()&&(ve=-ve),n.polygonOffset(ve,te))):Me(n.POLYGON_OFFSET_FILL)}function ze(B){B?ne(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function Je(B){B===void 0&&(B=n.TEXTURE0+L-1),Z!==B&&(n.activeTexture(B),Z=B)}function P(B,ve,te){te===void 0&&(Z===null?te=n.TEXTURE0+L-1:te=Z);let ge=Q[te];ge===void 0&&(ge={type:void 0,texture:void 0},Q[te]=ge),(ge.type!==B||ge.texture!==ve)&&(Z!==te&&(n.activeTexture(te),Z=te),n.bindTexture(B,ve||q[B]),ge.type=B,ge.texture=ve)}function ht(){let B=Q[Z];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function it(){try{n.compressedTexImage2D(...arguments)}catch(B){je("WebGLState:",B)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(B){je("WebGLState:",B)}}function M(){try{n.texSubImage2D(...arguments)}catch(B){je("WebGLState:",B)}}function z(){try{n.texSubImage3D(...arguments)}catch(B){je("WebGLState:",B)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(B){je("WebGLState:",B)}}function K(){try{n.compressedTexSubImage3D(...arguments)}catch(B){je("WebGLState:",B)}}function se(){try{n.texStorage2D(...arguments)}catch(B){je("WebGLState:",B)}}function le(){try{n.texStorage3D(...arguments)}catch(B){je("WebGLState:",B)}}function J(){try{n.texImage2D(...arguments)}catch(B){je("WebGLState:",B)}}function ee(){try{n.texImage3D(...arguments)}catch(B){je("WebGLState:",B)}}function xe(B){return d[B]!==void 0?d[B]:n.getParameter(B)}function Ie(B,ve){d[B]!==ve&&(n.pixelStorei(B,ve),d[B]=ve)}function Se(B){Ke.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Ke.copy(B))}function me(B){ce.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),ce.copy(B))}function He(B,ve){let te=c.get(ve);te===void 0&&(te=new WeakMap,c.set(ve,te));let ge=te.get(B);ge===void 0&&(ge=n.getUniformBlockIndex(ve,B.name),te.set(B,ge))}function $e(B,ve){let ge=c.get(ve).get(B);l.get(ve)!==ge&&(n.uniformBlockBinding(ve,ge,B.__bindingPointIndex),l.set(ve,ge))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,Q={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,x=null,v=null,b=null,E=null,S=null,w=null,y=new Qe(0,0,0),T=0,C=!1,N=null,F=null,k=null,D=null,R=null,Ke.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ne,disable:Me,bindFramebuffer:qe,drawBuffers:Pe,useProgram:Ze,setBlending:oe,setMaterial:he,setFlipSided:de,setCullFace:pe,setLineWidth:Oe,setPolygonOffset:We,setScissorTest:ze,activeTexture:Je,bindTexture:P,unbindTexture:ht,compressedTexImage2D:it,compressedTexImage3D:I,texImage2D:J,texImage3D:ee,pixelStorei:Ie,getParameter:xe,updateUBOMapping:He,uniformBlockBinding:$e,texStorage2D:se,texStorage3D:le,texSubImage2D:M,texSubImage3D:z,compressedTexSubImage2D:X,compressedTexSubImage3D:K,scissor:Se,viewport:me,reset:et}}function FM(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,M){return g?new OffscreenCanvas(I,M):Ls("canvas")}function p(I,M,z){let X=1,K=it(I);if((K.width>z||K.height>z)&&(X=z/Math.max(K.width,K.height)),X<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let se=Math.floor(X*K.width),le=Math.floor(X*K.height);u===void 0&&(u=_(se,le));let J=M?_(se,le):u;return J.width=se,J.height=le,J.getContext("2d").drawImage(I,0,0,se,le),Ye("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+se+"x"+le+")."),J}else return"data"in I&&Ye("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),I;return I}function m(I){return I.generateMipmaps}function x(I){n.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,M,z,X,K,se=!1){if(I!==null){if(n[I]!==void 0)return n[I];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let le;X&&(le=e.get("EXT_texture_norm16"),le||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===n.RED&&(z===n.FLOAT&&(J=n.R32F),z===n.HALF_FLOAT&&(J=n.R16F),z===n.UNSIGNED_BYTE&&(J=n.R8),z===n.UNSIGNED_SHORT&&le&&(J=le.R16_EXT),z===n.SHORT&&le&&(J=le.R16_SNORM_EXT)),M===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.R8UI),z===n.UNSIGNED_SHORT&&(J=n.R16UI),z===n.UNSIGNED_INT&&(J=n.R32UI),z===n.BYTE&&(J=n.R8I),z===n.SHORT&&(J=n.R16I),z===n.INT&&(J=n.R32I)),M===n.RG&&(z===n.FLOAT&&(J=n.RG32F),z===n.HALF_FLOAT&&(J=n.RG16F),z===n.UNSIGNED_BYTE&&(J=n.RG8),z===n.UNSIGNED_SHORT&&le&&(J=le.RG16_EXT),z===n.SHORT&&le&&(J=le.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RG8UI),z===n.UNSIGNED_SHORT&&(J=n.RG16UI),z===n.UNSIGNED_INT&&(J=n.RG32UI),z===n.BYTE&&(J=n.RG8I),z===n.SHORT&&(J=n.RG16I),z===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RGB8UI),z===n.UNSIGNED_SHORT&&(J=n.RGB16UI),z===n.UNSIGNED_INT&&(J=n.RGB32UI),z===n.BYTE&&(J=n.RGB8I),z===n.SHORT&&(J=n.RGB16I),z===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),z===n.UNSIGNED_INT&&(J=n.RGBA32UI),z===n.BYTE&&(J=n.RGBA8I),z===n.SHORT&&(J=n.RGBA16I),z===n.INT&&(J=n.RGBA32I)),M===n.RGB&&(z===n.UNSIGNED_SHORT&&le&&(J=le.RGB16_EXT),z===n.SHORT&&le&&(J=le.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),M===n.RGBA){let ee=se?Ps:ut.getTransfer(K);z===n.FLOAT&&(J=n.RGBA32F),z===n.HALF_FLOAT&&(J=n.RGBA16F),z===n.UNSIGNED_BYTE&&(J=ee===xt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&le&&(J=le.RGBA16_EXT),z===n.SHORT&&le&&(J=le.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function E(I,M){let z;return I?M===null||M===zn||M===Qr?z=n.DEPTH24_STENCIL8:M===Hn?z=n.DEPTH32F_STENCIL8:M===jr&&(z=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===zn||M===Qr?z=n.DEPTH_COMPONENT24:M===Hn?z=n.DEPTH_COMPONENT32F:M===jr&&(z=n.DEPTH_COMPONENT16),z}function S(I,M){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Gt&&I.minFilter!==Zt?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function w(I){let M=I.target;M.removeEventListener("dispose",w),T(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&d.delete(M)}function y(I){let M=I.target;M.removeEventListener("dispose",y),N(M)}function T(I){let M=i.get(I);if(M.__webglInit===void 0)return;let z=I.source,X=f.get(z);if(X){let K=X[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&C(I),Object.keys(X).length===0&&f.delete(z)}i.remove(I)}function C(I){let M=i.get(I);n.deleteTexture(M.__webglTexture);let z=I.source,X=f.get(z);delete X[M.__cacheKey],o.memory.textures--}function N(I){let M=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let K=0;K<M.__webglFramebuffer[X].length;K++)n.deleteFramebuffer(M.__webglFramebuffer[X][K]);else n.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)n.deleteFramebuffer(M.__webglFramebuffer[X]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let z=I.textures;for(let X=0,K=z.length;X<K;X++){let se=i.get(z[X]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),o.memory.textures--),i.remove(z[X])}i.remove(I)}let F=0;function k(){F=0}function D(){return F}function R(I){F=I}function L(){let I=F;return I>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),F+=1,I}function V(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function j(I,M){let z=i.get(I);if(I.isVideoTexture&&P(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let X=I.image;if(X===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(z,I,M);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+M)}function $(I,M){let z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){Me(z,I,M);return}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+M)}function Z(I,M){let z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){Me(z,I,M);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+M)}function Q(I,M){let z=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&z.__version!==I.version){qe(z,I,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+M)}let we={[Nr]:n.REPEAT,[Kn]:n.CLAMP_TO_EDGE,[da]:n.MIRRORED_REPEAT},Ee={[Gt]:n.NEAREST,[Rf]:n.NEAREST_MIPMAP_NEAREST,[so]:n.NEAREST_MIPMAP_LINEAR,[Zt]:n.LINEAR,[Wa]:n.LINEAR_MIPMAP_NEAREST,[zi]:n.LINEAR_MIPMAP_LINEAR},Ke={[Df]:n.NEVER,[kf]:n.ALWAYS,[Ff]:n.LESS,[Cl]:n.LEQUAL,[Uf]:n.EQUAL,[Il]:n.GEQUAL,[Of]:n.GREATER,[Bf]:n.NOTEQUAL};function ce(I,M){if(M.type===Hn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Zt||M.magFilter===Wa||M.magFilter===so||M.magFilter===zi||M.minFilter===Zt||M.minFilter===Wa||M.minFilter===so||M.minFilter===zi)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,we[M.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,we[M.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,we[M.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Ee[M.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Ee[M.minFilter]),M.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ke[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Gt||M.minFilter!==so&&M.minFilter!==zi||M.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ue(I,M){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",w));let X=M.source,K=f.get(X);K===void 0&&(K={},f.set(X,K));let se=V(M);if(se!==I.__cacheKey){K[se]===void 0&&(K[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),K[se].usedTimes++;let le=K[I.__cacheKey];le!==void 0&&(K[I.__cacheKey].usedTimes--,le.usedTimes===0&&C(M)),I.__cacheKey=se,I.__webglTexture=K[se].texture}return z}function q(I,M,z){return Math.floor(Math.floor(I/z)/M)}function ne(I,M,z,X){let se=I.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,z,X,M.data);else{se.sort((Ie,Se)=>Ie.start-Se.start);let le=0;for(let Ie=1;Ie<se.length;Ie++){let Se=se[le],me=se[Ie],He=Se.start+Se.count,$e=q(me.start,M.width,4),et=q(Se.start,M.width,4);me.start<=He+1&&$e===et&&q(me.start+me.count-1,M.width,4)===$e?Se.count=Math.max(Se.count,me.start+me.count-Se.start):(++le,se[le]=me)}se.length=le+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Ie=0,Se=se.length;Ie<Se;Ie++){let me=se[Ie],He=Math.floor(me.start/4),$e=Math.ceil(me.count/4),et=He%M.width,B=Math.floor(He/M.width),ve=$e,te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,et),t.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,et,B,ve,te,z,X,M.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function Me(I,M,z){let X=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=n.TEXTURE_3D);let K=Ue(I,M),se=M.source;t.bindTexture(X,I.__webglTexture,n.TEXTURE0+z);let le=i.get(se);if(se.version!==le.__version||K===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let te=ut.getPrimaries(ut.workingColorSpace),ge=M.colorSpace===Gn?null:ut.getPrimaries(M.colorSpace),Ae=M.colorSpace===Gn||te===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let ee=p(M.image,!1,r.maxTextureSize);ee=ht(M,ee);let xe=s.convert(M.format,M.colorSpace),Ie=s.convert(M.type),Se=b(M.internalFormat,xe,Ie,M.normalized,M.colorSpace,M.isVideoTexture);ce(X,M);let me,He=M.mipmaps,$e=M.isVideoTexture!==!0,et=le.__version===void 0||K===!0,B=se.dataReady,ve=S(M,ee);if(M.isDepthTexture)Se=E(M.format===Hi,M.type),et&&($e?t.texStorage2D(n.TEXTURE_2D,1,Se,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,Se,ee.width,ee.height,0,xe,Ie,null));else if(M.isDataTexture)if(He.length>0){$e&&et&&t.texStorage2D(n.TEXTURE_2D,ve,Se,He[0].width,He[0].height);for(let te=0,ge=He.length;te<ge;te++)me=He[te],$e?B&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,me.width,me.height,xe,Ie,me.data):t.texImage2D(n.TEXTURE_2D,te,Se,me.width,me.height,0,xe,Ie,me.data);M.generateMipmaps=!1}else $e?(et&&t.texStorage2D(n.TEXTURE_2D,ve,Se,ee.width,ee.height),B&&ne(M,ee,xe,Ie)):t.texImage2D(n.TEXTURE_2D,0,Se,ee.width,ee.height,0,xe,Ie,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){$e&&et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Se,He[0].width,He[0].height,ee.depth);for(let te=0,ge=He.length;te<ge;te++)if(me=He[te],M.format!==Rn)if(xe!==null)if($e){if(B)if(M.layerUpdates.size>0){let Ae=Eh(me.width,me.height,M.format,M.type);for(let re of M.layerUpdates){let Ve=me.data.subarray(re*Ae/me.data.BYTES_PER_ELEMENT,(re+1)*Ae/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,re,me.width,me.height,1,xe,Ve)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,me.width,me.height,ee.depth,xe,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Se,me.width,me.height,ee.depth,0,me.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?B&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,me.width,me.height,ee.depth,xe,Ie,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Se,me.width,me.height,ee.depth,0,xe,Ie,me.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{$e&&et&&t.texStorage2D(n.TEXTURE_2D,ve,Se,He[0].width,He[0].height);for(let te=0,ge=He.length;te<ge;te++)me=He[te],M.format!==Rn?xe!==null?$e?B&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,me.width,me.height,xe,me.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Se,me.width,me.height,0,me.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?B&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,me.width,me.height,xe,Ie,me.data):t.texImage2D(n.TEXTURE_2D,te,Se,me.width,me.height,0,xe,Ie,me.data)}else if(M.isDataArrayTexture)if($e){if(et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Se,ee.width,ee.height,ee.depth),B)if(M.layerUpdates.size>0){let te=Eh(ee.width,ee.height,M.format,M.type);for(let ge of M.layerUpdates){let Ae=ee.data.subarray(ge*te/ee.data.BYTES_PER_ELEMENT,(ge+1)*te/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,ee.width,ee.height,1,xe,Ie,Ae)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,xe,Ie,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Se,ee.width,ee.height,ee.depth,0,xe,Ie,ee.data);else if(M.isData3DTexture)$e?(et&&t.texStorage3D(n.TEXTURE_3D,ve,Se,ee.width,ee.height,ee.depth),B&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,xe,Ie,ee.data)):t.texImage3D(n.TEXTURE_3D,0,Se,ee.width,ee.height,ee.depth,0,xe,Ie,ee.data);else if(M.isFramebufferTexture){if(et)if($e)t.texStorage2D(n.TEXTURE_2D,ve,Se,ee.width,ee.height);else{let te=ee.width,ge=ee.height;for(let Ae=0;Ae<ve;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,Se,te,ge,0,xe,Ie,null),te>>=1,ge>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let te=n.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),ee.parentNode!==te){te.appendChild(ee),d.add(M),te.onpaint=ge=>{let Ae=ge.changedElements;for(let re of d)Ae.includes(re.image)&&(re.needsUpdate=!0)},te.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let Ae=n.RGBA,re=n.RGBA,Ve=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ae,re,Ve,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(He.length>0){if($e&&et){let te=it(He[0]);t.texStorage2D(n.TEXTURE_2D,ve,Se,te.width,te.height)}for(let te=0,ge=He.length;te<ge;te++)me=He[te],$e?B&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,xe,Ie,me):t.texImage2D(n.TEXTURE_2D,te,Se,xe,Ie,me);M.generateMipmaps=!1}else if($e){if(et){let te=it(ee);t.texStorage2D(n.TEXTURE_2D,ve,Se,te.width,te.height)}B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Ie,ee)}else t.texImage2D(n.TEXTURE_2D,0,Se,xe,Ie,ee);m(M)&&x(X),le.__version=se.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function qe(I,M,z){if(M.image.length!==6)return;let X=Ue(I,M),K=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+z);let se=i.get(K);if(K.version!==se.__version||X===!0){t.activeTexture(n.TEXTURE0+z);let le=ut.getPrimaries(ut.workingColorSpace),J=M.colorSpace===Gn?null:ut.getPrimaries(M.colorSpace),ee=M.colorSpace===Gn||le===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let xe=M.isCompressedTexture||M.image[0].isCompressedTexture,Ie=M.image[0]&&M.image[0].isDataTexture,Se=[];for(let re=0;re<6;re++)!xe&&!Ie?Se[re]=p(M.image[re],!0,r.maxCubemapSize):Se[re]=Ie?M.image[re].image:M.image[re],Se[re]=ht(M,Se[re]);let me=Se[0],He=s.convert(M.format,M.colorSpace),$e=s.convert(M.type),et=b(M.internalFormat,He,$e,M.normalized,M.colorSpace),B=M.isVideoTexture!==!0,ve=se.__version===void 0||X===!0,te=K.dataReady,ge=S(M,me);ce(n.TEXTURE_CUBE_MAP,M);let Ae;if(xe){B&&ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,et,me.width,me.height);for(let re=0;re<6;re++){Ae=Se[re].mipmaps;for(let Ve=0;Ve<Ae.length;Ve++){let Fe=Ae[Ve];M.format!==Rn?He!==null?B?te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ve,0,0,Fe.width,Fe.height,He,Fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ve,et,Fe.width,Fe.height,0,Fe.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ve,0,0,Fe.width,Fe.height,He,$e,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ve,et,Fe.width,Fe.height,0,He,$e,Fe.data)}}}else{if(Ae=M.mipmaps,B&&ve){Ae.length>0&&ge++;let re=it(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,et,re.width,re.height)}for(let re=0;re<6;re++)if(Ie){B?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Se[re].width,Se[re].height,He,$e,Se[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,et,Se[re].width,Se[re].height,0,He,$e,Se[re].data);for(let Ve=0;Ve<Ae.length;Ve++){let _t=Ae[Ve].image[re].image;B?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ve+1,0,0,_t.width,_t.height,He,$e,_t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ve+1,et,_t.width,_t.height,0,He,$e,_t.data)}}else{B?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,He,$e,Se[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,et,He,$e,Se[re]);for(let Ve=0;Ve<Ae.length;Ve++){let Fe=Ae[Ve];B?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ve+1,0,0,He,$e,Fe.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ve+1,et,He,$e,Fe.image[re])}}}m(M)&&x(n.TEXTURE_CUBE_MAP),se.__version=K.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Pe(I,M,z,X,K,se){let le=s.convert(z.format,z.colorSpace),J=s.convert(z.type),ee=b(z.internalFormat,le,J,z.normalized,z.colorSpace),xe=i.get(M),Ie=i.get(z);if(Ie.__renderTarget=M,!xe.__hasExternalTextures){let Se=Math.max(1,M.width>>se),me=Math.max(1,M.height>>se);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?t.texImage3D(K,se,ee,Se,me,M.depth,0,le,J,null):t.texImage2D(K,se,ee,Se,me,0,le,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Je(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,K,Ie.__webglTexture,0,ze(M)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,K,Ie.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(I,M,z){if(n.bindRenderbuffer(n.RENDERBUFFER,I),M.depthBuffer){let X=M.depthTexture,K=X&&X.isDepthTexture?X.type:null,se=E(M.stencilBuffer,K),le=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Je(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze(M),se,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze(M),se,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,se,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,I)}else{let X=M.textures;for(let K=0;K<X.length;K++){let se=X[K],le=s.convert(se.format,se.colorSpace),J=s.convert(se.type),ee=b(se.internalFormat,le,J,se.normalized,se.colorSpace);Je(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze(M),ee,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze(M),ee,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ee,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dt(I,M,z){let X=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(M.depthTexture);if(K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X){if(K.__webglInit===void 0&&(K.__webglInit=!0,M.depthTexture.addEventListener("dispose",w)),K.__webglTexture===void 0){K.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),ce(n.TEXTURE_CUBE_MAP,M.depthTexture);let xe=s.convert(M.depthTexture.format),Ie=s.convert(M.depthTexture.type),Se;M.depthTexture.format===jn?Se=n.DEPTH_COMPONENT24:M.depthTexture.format===Hi&&(Se=n.DEPTH24_STENCIL8);for(let me=0;me<6;me++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Se,M.width,M.height,0,xe,Ie,null)}}else j(M.depthTexture,0);let se=K.__webglTexture,le=ze(M),J=X?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ee=M.depthTexture.format===Hi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===jn)Je(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,J,se,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,ee,J,se,0);else if(M.depthTexture.format===Hi)Je(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,J,se,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,ee,J,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(I){let M=i.get(I),z=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let X=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",K)};X.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=X}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let X=0;X<6;X++)dt(M.__webglFramebuffer[X],I,X);else{let X=I.texture.mipmaps;X&&X.length>0?dt(M.__webglFramebuffer[0],I,0):dt(M.__webglFramebuffer,I,0)}else if(z){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=n.createRenderbuffer(),Ze(M.__webglDepthbuffer[X],I,!1);else{let K=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,se)}}else{let X=I.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Ze(M.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,se)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(I,M,z){let X=i.get(I);M!==void 0&&Pe(X.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&ie(I)}function he(I){let M=I.texture,z=i.get(I),X=i.get(M);I.addEventListener("dispose",y);let K=I.textures,se=I.isWebGLCubeRenderTarget===!0,le=K.length>1;if(le||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=M.version,o.memory.textures++),se){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let ee=0;ee<M.mipmaps.length;ee++)z.__webglFramebuffer[J][ee]=n.createFramebuffer()}else z.__webglFramebuffer[J]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)z.__webglFramebuffer[J]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(le)for(let J=0,ee=K.length;J<ee;J++){let xe=i.get(K[J]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Je(I)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<K.length;J++){let ee=K[J];z.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let xe=s.convert(ee.format,ee.colorSpace),Ie=s.convert(ee.type),Se=b(ee.internalFormat,xe,Ie,ee.normalized,ee.colorSpace,I.isXRRenderTarget===!0),me=ze(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,me,Se,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,z.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ze(z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),ce(n.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps&&M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)Pe(z.__webglFramebuffer[J][ee],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else Pe(z.__webglFramebuffer[J],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);m(M)&&x(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let J=0,ee=K.length;J<ee;J++){let xe=K[J],Ie=i.get(xe),Se=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Se=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,Ie.__webglTexture),ce(Se,xe),Pe(z.__webglFramebuffer,I,xe,n.COLOR_ATTACHMENT0+J,Se,0),m(xe)&&x(Se)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,X.__webglTexture),ce(J,M),M.mipmaps&&M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)Pe(z.__webglFramebuffer[ee],I,M,n.COLOR_ATTACHMENT0,J,ee);else Pe(z.__webglFramebuffer,I,M,n.COLOR_ATTACHMENT0,J,0);m(M)&&x(J),t.unbindTexture()}I.depthBuffer&&ie(I)}function de(I){let M=I.textures;for(let z=0,X=M.length;z<X;z++){let K=M[z];if(m(K)){let se=v(I),le=i.get(K).__webglTexture;t.bindTexture(se,le),x(se),t.unbindTexture()}}}let pe=[],Oe=[];function We(I){if(I.samples>0){if(Je(I)===!1){let M=I.textures,z=I.width,X=I.height,K=n.COLOR_BUFFER_BIT,se=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=i.get(I),J=M.length>1;if(J)for(let xe=0;xe<M.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);let ee=I.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let xe=0;xe<M.length;xe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,le.__webglColorRenderbuffer[xe]);let Ie=i.get(M[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ie,0)}n.blitFramebuffer(0,0,z,X,0,0,z,X,K,n.NEAREST),l===!0&&(pe.length=0,Oe.length=0,pe.push(n.COLOR_ATTACHMENT0+xe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(pe.push(se),Oe.push(se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let xe=0;xe<M.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,le.__webglColorRenderbuffer[xe]);let Ie=i.get(M[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,Ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let M=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ze(I){return Math.min(r.maxSamples,I.samples)}function Je(I){let M=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function P(I){let M=o.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function ht(I,M){let z=I.colorSpace,X=I.format,K=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==Rs&&z!==Gn&&(ut.getTransfer(z)===xt?(X!==Rn||K!==mn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",z)),M}function it(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=k,this.getTextureUnits=D,this.setTextureUnits=R,this.setTexture2D=j,this.setTexture2DArray=$,this.setTexture3D=Z,this.setTextureCube=Q,this.rebindTextures=oe,this.setupRenderTarget=he,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Je,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function UM(n,e){function t(i,r=Gn){let s,o=ut.getTransfer(r);if(i===mn)return n.UNSIGNED_BYTE;if(i===$a)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ph)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===uh)return n.BYTE;if(i===dh)return n.SHORT;if(i===jr)return n.UNSIGNED_SHORT;if(i===Xa)return n.INT;if(i===zn)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===mh)return n.ALPHA;if(i===gh)return n.RGB;if(i===Rn)return n.RGBA;if(i===jn)return n.DEPTH_COMPONENT;if(i===Hi)return n.DEPTH_STENCIL;if(i===_h)return n.RED;if(i===Ya)return n.RED_INTEGER;if(i===Vi)return n.RG;if(i===Za)return n.RG_INTEGER;if(i===Ja)return n.RGBA_INTEGER;if(i===oo||i===ao||i===lo||i===co)if(o===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===oo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===oo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ao)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===co)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ka||i===ja||i===Qa||i===el)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ka)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ja)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===el)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tl||i===nl||i===il||i===rl||i===sl||i===ho||i===ol)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===tl||i===nl)return o===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===il)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===rl)return s.COMPRESSED_R11_EAC;if(i===sl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ho)return s.COMPRESSED_RG11_EAC;if(i===ol)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===al||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===_l||i===yl||i===xl||i===vl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===al)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ll)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ul)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ml)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_l)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===Ml||i===Sl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===bl)return o===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ml)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===El||i===uo||i===Al)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===wl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===El)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Al)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var OM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BM=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ks(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bn({vertexShader:OM,fragmentShader:BM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends Qn{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new kh,m={},x=t.getContextAttributes(),v=null,b=null,E=[],S=[],w=new fe,y=null,T=null,C=new Yt;C.viewport=new Rt;let N=new Yt;N.viewport=new Rt;let F=[C,N],k=new Ha,D=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ne=E[q];return ne===void 0&&(ne=new kr,E[q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(q){let ne=E[q];return ne===void 0&&(ne=new kr,E[q]=ne),ne.getGripSpace()},this.getHand=function(q){let ne=E[q];return ne===void 0&&(ne=new kr,E[q]=ne),ne.getHandSpace()};function L(q){let ne=S.indexOf(q.inputSource);if(ne===-1)return;let Me=E[ne];Me!==void 0&&(Me.update(q.inputSource,q.frame,c||o),Me.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",j);for(let q=0;q<E.length;q++){let ne=S[q];ne!==null&&(S[q]=null,E[q].disconnect(ne))}D=null,R=null,p.reset();for(let q in m)delete m[q];if(e.setRenderTarget(v),f=null,u=null,d=null,r=null,b=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(w.width,w.height,!1),T!==null){let q=T.camera;q.fov=T.fov,q.zoom=T.zoom,q.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",V),r.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,qe=null,Pe=null;x.depth&&(Pe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=x.stencil?Hi:jn,qe=x.stencil?Qr:zn);let Ze={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Ze),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new pn(u.textureWidth,u.textureHeight,{format:Rn,type:mn,depthTexture:new Di(u.textureWidth,u.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Me={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new pn(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ue.setContext(r),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(q){for(let ne=0;ne<q.removed.length;ne++){let Me=q.removed[ne],qe=S.indexOf(Me);qe>=0&&(S[qe]=null,E[qe].disconnect(Me))}for(let ne=0;ne<q.added.length;ne++){let Me=q.added[ne],qe=S.indexOf(Me);if(qe===-1){for(let Ze=0;Ze<E.length;Ze++)if(Ze>=S.length){S.push(Me),qe=Ze;break}else if(S[Ze]===null){S[Ze]=Me,qe=Ze;break}if(qe===-1)break}let Pe=E[qe];Pe&&Pe.connect(Me)}}let $=new U,Z=new U;function Q(q,ne,Me){$.setFromMatrixPosition(ne.matrixWorld),Z.setFromMatrixPosition(Me.matrixWorld);let qe=$.distanceTo(Z),Pe=ne.projectionMatrix.elements,Ze=Me.projectionMatrix.elements,dt=Pe[14]/(Pe[10]-1),ie=Pe[14]/(Pe[10]+1),oe=(Pe[9]+1)/Pe[5],he=(Pe[9]-1)/Pe[5],de=(Pe[8]-1)/Pe[0],pe=(Ze[8]+1)/Ze[0],Oe=dt*de,We=dt*pe,ze=qe/(-de+pe),Je=ze*-de;if(ne.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Je),q.translateZ(ze),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Pe[10]===-1)q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let P=dt+ze,ht=ie+ze,it=Oe-Je,I=We+(qe-Je),M=oe*ie/ht*P,z=he*ie/ht*P;q.projectionMatrix.makePerspective(it,I,M,z,P,ht),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function we(q,ne){ne===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ne.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ne=q.near,Me=q.far;p.texture!==null&&(p.depthNear>0&&(ne=p.depthNear),p.depthFar>0&&(Me=p.depthFar)),k.near=N.near=C.near=ne,k.far=N.far=C.far=Me,(D!==k.near||R!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),D=k.near,R=k.far),k.layers.mask=q.layers.mask|6,C.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let qe=q.parent,Pe=k.cameras;we(k,qe);for(let Ze=0;Ze<Pe.length;Ze++)we(Pe[Ze],qe);Pe.length===2?Q(k,C,N):k.projectionMatrix.copy(C.projectionMatrix),T===null&&q.isPerspectiveCamera&&(T={camera:q,fov:q.fov,zoom:q.zoom}),Ee(q,k,qe)};function Ee(q,ne,Me){Me===null?q.matrix.copy(ne.matrixWorld):(q.matrix.copy(Me.matrixWorld),q.matrix.invert(),q.matrix.multiply(ne.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ur*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(q){return m[q]};let Ke=null;function ce(q,ne){if(h=ne.getViewerPose(c||o),g=ne,h!==null){let Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let qe=!1;Me.length!==k.cameras.length&&(k.cameras.length=0,qe=!0);for(let ie=0;ie<Me.length;ie++){let oe=Me[ie],he=null;if(f!==null)he=f.getViewport(oe);else{let pe=d.getViewSubImage(u,oe);he=pe.viewport,ie===0&&(e.setRenderTargetTextures(b,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(b))}let de=F[ie];de===void 0&&(de=new Yt,de.layers.enable(ie),de.viewport=new Rt,F[ie]=de),de.matrix.fromArray(oe.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(oe.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(he.x,he.y,he.width,he.height),ie===0&&(k.matrix.copy(de.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),qe===!0&&k.cameras.push(de)}let Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let ie=d.getDepthInformation(Me[0]);ie&&ie.isValid&&ie.texture&&p.init(ie,r.renderState)}if(Pe&&Pe.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let ie=0;ie<Me.length;ie++){let oe=Me[ie].camera;if(oe){let he=m[oe];he||(he=new ks,m[oe]=he);let de=d.getCameraImage(oe);he.sourceTexture=de}}}}for(let Me=0;Me<E.length;Me++){let qe=S[Me],Pe=E[Me];qe!==null&&Pe!==void 0&&Pe.update(qe,ne,c||o)}Ke&&Ke(q,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Ue=new vp;Ue.setAnimationLoop(ce),this.setAnimationLoop=function(q){Ke=q},this.dispose=function(){}}},kM=new wt,Ap=new tt;Ap.set(-1,0,0,0,1,0,0,0,1);function zM(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Mh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,x,v,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===hn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===hn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),v=x.envMap,b=x.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(kM.makeRotationFromEuler(b)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ap),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function HM(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,E){let S=E.program;i.uniformBlockBinding(b,S)}function c(b,E){let S=r[b.id];S===void 0&&(p(b),S=h(b),r[b.id]=S,b.addEventListener("dispose",x));let w=E.program;i.updateUBOMapping(b,w);let y=e.render.frame;s[b.id]!==y&&(u(b),s[b.id]=y)}function h(b){let E=d();b.__bindingPointIndex=E;let S=n.createBuffer(),w=b.__size,y=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,w,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,S),S}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let E=r[b.id],S=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let y=0,T=S.length;y<T;y++){let C=S[y];if(Array.isArray(C))for(let N=0,F=C.length;N<F;N++)f(C[N],y,N,w);else f(C,y,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,E,S,w){if(_(b,E,S,w)===!0){let y=b.__offset,T=b.value;if(Array.isArray(T)){let C=0;for(let N=0;N<T.length;N++){let F=T[N],k=m(F);g(F,b.__data,C),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(C+=k.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,b.__data)}}function g(b,E,S){typeof b=="number"||typeof b=="boolean"?E[0]=b:b.isMatrix3?(E[0]=b.elements[0],E[1]=b.elements[1],E[2]=b.elements[2],E[3]=0,E[4]=b.elements[3],E[5]=b.elements[4],E[6]=b.elements[5],E[7]=0,E[8]=b.elements[6],E[9]=b.elements[7],E[10]=b.elements[8],E[11]=0):ArrayBuffer.isView(b)?E.set(new b.constructor(b.buffer,b.byteOffset,E.length)):b.toArray(E,S)}function _(b,E,S,w){let y=b.value,T=E+"_"+S;if(w[T]===void 0)return typeof y=="number"||typeof y=="boolean"?w[T]=y:ArrayBuffer.isView(y)?w[T]=y.slice():w[T]=y.clone(),!0;{let C=w[T];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return w[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function p(b){let E=b.uniforms,S=0,w=16;for(let T=0,C=E.length;T<C;T++){let N=Array.isArray(E[T])?E[T]:[E[T]];for(let F=0,k=N.length;F<k;F++){let D=N[F],R=Array.isArray(D.value)?D.value:[D.value];for(let L=0,V=R.length;L<V;L++){let j=R[L],$=m(j),Z=S%w,Q=Z%$.boundary,we=Z+Q;S+=Q,we!==0&&w-we<$.storage&&(S+=w-we),D.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=S,S+=$.storage}}}let y=S%w;return y>0&&(S+=w-y),b.__size=S,b.__cache={},this}function m(b){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=48,E.storage=48):b.isMatrix4?(E.boundary=64,E.storage=64):b.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(E.boundary=16,E.storage=b.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",b),E}function x(b){let E=b.target;E.removeEventListener("dispose",x);let S=o.indexOf(E.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function v(){for(let b in r)n.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:v}}var VM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function GM(){return oi===null&&(oi=new _a(VM,16,16,Vi,Vn),oi.name="DFG_LUT",oi.minFilter=Zt,oi.magFilter=Zt,oi.wrapS=Kn,oi.wrapT=Kn,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var Dl=class{constructor(e={}){let{canvas:t=Hf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=mn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=f,p=new Set([Ja,Za,Ya]),m=new Set([mn,zn,jr,Qr,$a,qa]),x=new Uint32Array(4),v=new Int32Array(4),b=new U,E=null,S=null,w=[],y=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,F=null,k=null,D=null,R=null;this._outputColorSpace=qt;let L=0,V=0,j=null,$=-1,Z=null,Q=new Rt,we=new Rt,Ee=null,Ke=new Qe(0),ce=0,Ue=t.width,q=t.height,ne=1,Me=null,qe=null,Pe=new Rt(0,0,Ue,q),Ze=new Rt(0,0,Ue,q),dt=!1,ie=new Hr,oe=!1,he=!1,de=new wt,pe=new U,Oe=new Rt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Je(){return j===null?ne:1}let P=i;function ht(A,O){return t.getContext(A,O)}let it,I,M,z,X,K,se,le,J,ee,xe,Ie,Se,me,He,$e,et,B,ve,te,ge,Ae,re;try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",_t,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",be,!1),P===null){let O="webgl2";if(P=ht(O,A),P===null)throw ht(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(A){throw t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",be,!1),je("WebGLRenderer: "+A.message),A}function Ve(){it=new Jv(P),it.init(),ge=new UM(P,it),I=new zv(P,it,e,ge),M=new DM(P,it),I.reversedDepthBuffer&&u&&M.buffers.depth.setReversed(!0),k=P.createFramebuffer(),D=P.createFramebuffer(),R=P.createFramebuffer(),z=new Qv(P),X=new vM,K=new FM(P,it,M,X,I,ge,z),se=new Zv(C),le=new ty(P),Ae=new Bv(P,le),J=new Kv(P,le,z,Ae),ee=new tb(P,J,le,Ae,z),B=new eb(P,I,K),He=new Hv(X),xe=new xM(C,se,it,I,Ae,He),Ie=new zM(C,X),Se=new MM,me=new CM(it),et=new Ov(C,se,M,ee,g,l),$e=new NM(C,ee,I),re=new HM(P,z,I,M),ve=new kv(P,it,z),te=new jv(P,it,z),z.programs=xe.programs,C.capabilities=I,C.extensions=it,C.properties=X,C.renderLists=Se,C.shadowMap=$e,C.state=M,C.info=z}_!==mn&&(T=new ib(_,t.width,t.height,a,r,s));let Fe=new zh(C,P);this.xr=Fe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=it.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=it.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(A){A!==void 0&&(ne=A,this.setSize(Ue,q,!1))},this.getSize=function(A){return A.set(Ue,q)},this.setSize=function(A,O,Y=!0){if(Fe.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=A,q=O,t.width=Math.floor(A*ne),t.height=Math.floor(O*ne),Y===!0&&(t.style.width=A+"px",t.style.height=O+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(Ue*ne,q*ne).floor()},this.setDrawingBufferSize=function(A,O,Y){Ue=A,q=O,ne=Y,t.width=Math.floor(A*Y),t.height=Math.floor(O*Y),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(_===mn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(Pe)},this.setViewport=function(A,O,Y,G){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,O,Y,G),M.viewport(Q.copy(Pe).multiplyScalar(ne).round())},this.getScissor=function(A){return A.copy(Ze)},this.setScissor=function(A,O,Y,G){A.isVector4?Ze.set(A.x,A.y,A.z,A.w):Ze.set(A,O,Y,G),M.scissor(we.copy(Ze).multiplyScalar(ne).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(A){M.setScissorTest(dt=A)},this.setOpaqueSort=function(A){Me=A},this.setTransparentSort=function(A){qe=A},this.getClearColor=function(A){return A.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,Y=!0){let G=0;if(A){let W=!1;if(j!==null){let Re=j.texture.format;W=p.has(Re)}if(W){let Re=j.texture.type,De=m.has(Re),Ce=et.getClearColor(),Be=et.getClearAlpha(),Ge=Ce.r,st=Ce.g,ct=Ce.b;De?(x[0]=Ge,x[1]=st,x[2]=ct,x[3]=Be,P.clearBufferuiv(P.COLOR,0,x)):(v[0]=Ge,v[1]=st,v[2]=ct,v[3]=Be,P.clearBufferiv(P.COLOR,0,v))}else G|=P.COLOR_BUFFER_BIT}O&&(G|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",be,!1),et.dispose(),Se.dispose(),me.dispose(),X.dispose(),se.dispose(),ee.dispose(),Ae.dispose(),re.dispose(),xe.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",Sn),Fe.removeEventListener("sessionend",Ln),Ot.stop()};function _t(A){A.preventDefault(),xh("WebGLRenderer: Context Lost."),N=!0}function H(){xh("WebGLRenderer: Context Restored."),N=!1;let A=z.autoReset,O=$e.enabled,Y=$e.autoUpdate,G=$e.needsUpdate,W=$e.type;Ve(),z.autoReset=A,$e.enabled=O,$e.autoUpdate=Y,$e.needsUpdate=G,$e.type=W}function be(A){je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function _e(A){let O=A.target;O.removeEventListener("dispose",_e),Le(O)}function Le(A){rt(A),X.remove(A)}function rt(A){let O=X.get(A).programs;O!==void 0&&(O.forEach(function(Y){xe.releaseProgram(Y)}),A.isShaderMaterial&&xe.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Y,G,W,Re){O===null&&(O=We);let De=W.isMesh&&W.matrixWorld.determinantAffine()<0,Ce=Wp(A,O,Y,G,W);M.setMaterial(G,De);let Be=Y.index,Ge=1;if(G.wireframe===!0){if(Be=J.getWireframeAttribute(Y),Be===void 0)return;Ge=2}let st=Y.drawRange,ct=Y.attributes.position,ke=st.start*Ge,yt=(st.start+st.count)*Ge;Re!==null&&(ke=Math.max(ke,Re.start*Ge),yt=Math.min(yt,(Re.start+Re.count)*Ge)),Be!==null?(ke=Math.max(ke,0),yt=Math.min(yt,Be.count)):ct!=null&&(ke=Math.max(ke,0),yt=Math.min(yt,ct.count));let Nt=yt-ke;if(Nt<0||Nt===1/0)return;Ae.setup(W,G,Ce,Y,Be);let At,Mt=ve;if(Be!==null&&(At=le.get(Be),Mt=te,Mt.setIndex(At)),W.isMesh)G.wireframe===!0?(M.setLineWidth(G.wireframeLinewidth*Je()),Mt.setMode(P.LINES)):Mt.setMode(P.TRIANGLES);else if(W.isLine){let Kt=G.linewidth;Kt===void 0&&(Kt=1),M.setLineWidth(Kt*Je()),W.isLineSegments?Mt.setMode(P.LINES):W.isLineLoop?Mt.setMode(P.LINE_LOOP):Mt.setMode(P.LINE_STRIP)}else W.isPoints?Mt.setMode(P.POINTS):W.isSprite&&Mt.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(it.get("WEBGL_multi_draw"))Mt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Kt=W._multiDrawStarts,Ne=W._multiDrawCounts,rn=W._multiDrawCount,ft=Be?le.get(Be).bytesPerElement:1,wn=X.get(G).currentProgram.getUniforms();for(let Xn=0;Xn<rn;Xn++)wn.setValue(P,"_gl_DrawID",Xn),Mt.render(Kt[Xn]/ft,Ne[Xn])}else if(W.isInstancedMesh)Mt.renderInstances(ke,Nt,W.count);else if(Y.isInstancedBufferGeometry){let Kt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ne=Math.min(Y.instanceCount,Kt);Mt.renderInstances(ke,Nt,Ne)}else Mt.render(ke,Nt)};function vt(A,O,Y,G){F!==null&&A.isNodeMaterial&&F.setObject(G,A),oe===!0&&He.setState(A,Y,!1),A.transparent===!0&&A.side===ri&&A.forceSinglePass===!1?(A.side=hn,A.needsUpdate=!0,vo(A,O,G),A.side=ii,A.needsUpdate=!0,vo(A,O,G),A.side=ri):vo(A,O,G)}this.compile=function(A,O,Y=null){Y===null&&(Y=A),F!==null&&F.renderStart(A,O,Y),S=me.get(Y),S.init(O),y.push(S),Y.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),A!==Y&&A.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),he=this.localClippingEnabled,oe=He.init(this.clippingPlanes,he),oe===!0&&He.setGlobalState(this.clippingPlanes,O),F!==null&&$e.render(S.state.shadowsArray,Y,O);let G=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Re=W.material;if(Re)if(Array.isArray(Re))for(let De=0;De<Re.length;De++){let Ce=Re[De];vt(Ce,Y,O,W),G.add(Ce)}else vt(Re,Y,O,W),G.add(Re)}),S=y.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(A,O,Y=null){let G=this.compile(A,O,Y);return new Promise(W=>{function Re(){if(G.forEach(function(De){let Be=X.get(De).currentProgram;(Be===void 0||Be.isReady())&&G.delete(De)}),G.size===0){W(A);return}setTimeout(Re,10)}it.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Ut=null;function nn(A){Ut&&Ut(A)}function Sn(){Ot.stop()}function Ln(){Ot.start()}let Ot=new vp;Ot.setAnimationLoop(nn),typeof self<"u"&&Ot.setContext(self),this.setAnimationLoop=function(A){Ut=A,Fe.setAnimationLoop(A),A===null?Ot.stop():Ot.start()},Fe.addEventListener("sessionstart",Sn),Fe.addEventListener("sessionend",Ln),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(A,O);let Y=Fe.enabled===!0&&Fe.isPresenting===!0,G=T!==null&&(j===null||Y)&&T.begin(C,j);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(O),O=Fe.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,O,j),S=me.get(A,y.length),S.init(O),S.state.textureUnits=K.getTextureUnits(),y.push(S),de.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ie.setFromProjectionMatrix(de,On,O.reversedDepth),he=this.localClippingEnabled,oe=He.init(this.clippingPlanes,he),E=Se.get(A,w.length),E.init(),w.push(E),Fe.enabled===!0&&Fe.isPresenting===!0){let De=C.xr.getDepthSensingMesh();De!==null&&Wn(De,O,-1/0,C.sortObjects)}Wn(A,O,0,C.sortObjects),E.finish(),F!==null&&F.updateLights(S.state.lightsArray),C.sortObjects===!0&&E.sort(Me,qe),ze=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,ze&&et.addToRenderList(E,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),oe===!0&&He.beginShadows();let W=S.state.shadowsArray;if($e.render(W,A,O),oe===!0&&He.endShadows(),(G&&T.hasRenderPass())===!1){let De=E.opaque,Ce=E.transmissive;if(S.setupLights(),O.isArrayCamera){let Be=O.cameras;if(Ce.length>0)for(let Ge=0,st=Be.length;Ge<st;Ge++){let ct=Be[Ge];jh(De,Ce,A,ct)}ze&&et.render(A);for(let Ge=0,st=Be.length;Ge<st;Ge++){let ct=Be[Ge];Kh(E,A,ct,ct.viewport)}}else Ce.length>0&&jh(De,Ce,A,O),ze&&et.render(A),Kh(E,A,O)}j!==null&&V===0&&(K.updateMultisampleRenderTarget(j),K.updateRenderTargetMipmap(j)),G&&T.end(C),A.isScene===!0&&A.onAfterRender(C,A,O),Ae.resetDefaultState(),$=-1,Z=null,y.pop(),y.length>0?(S=y[y.length-1],K.setTextureUnits(S.state.textureUnits),oe===!0&&He.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?E=w[w.length-1]:E=null,F!==null&&F.renderEnd()};function Wn(A,O,Y,G){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLightProbeGrid)S.pushLightProbeGrid(A);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(ie)){G&&Oe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);let De=ee.update(A),Ce=A.material;Ce.visible&&E.push(A,De,Ce,Y,Oe.z,null,O)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(ie))){let De=ee.update(A),Ce=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Oe.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Oe.copy(De.boundingSphere.center)),Oe.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(Ce)){let Be=De.groups;for(let Ge=0,st=Be.length;Ge<st;Ge++){let ct=Be[Ge],ke=Ce[ct.materialIndex];ke&&ke.visible&&E.push(A,De,ke,Y,Oe.z,ct,O)}}else Ce.visible&&E.push(A,De,Ce,Y,Oe.z,null,O)}}let Re=A.children;for(let De=0,Ce=Re.length;De<Ce;De++)Wn(Re[De],O,Y,G)}function Kh(A,O,Y,G){let{opaque:W,transmissive:Re,transparent:De}=A;S.setupLightsView(Y),oe===!0&&He.setGlobalState(C.clippingPlanes,Y),G&&M.viewport(Q.copy(G)),W.length>0&&xo(W,O,Y),Re.length>0&&xo(Re,O,Y),De.length>0&&xo(De,O,Y),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function jh(A,O,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let ke=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new pn(1,1,{generateMipmaps:!0,type:ke?Vn:mn,minFilter:zi,samples:Math.max(4,I.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Re=S.state.transmissionRenderTarget[G.id],De=G.viewport||Q;Re.setSize(De.z*C.transmissionResolutionScale,De.w*C.transmissionResolutionScale);let Ce=C.getRenderTarget(),Be=C.getActiveCubeFace(),Ge=C.getActiveMipmapLevel();C.setRenderTarget(Re),C.getClearColor(Ke),ce=C.getClearAlpha(),ce<1&&C.setClearColor(16777215,.5),C.clear(),ze&&et.render(Y);let st=C.toneMapping;C.toneMapping=kn;let ct=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),oe===!0&&He.setGlobalState(C.clippingPlanes,G),xo(A,Y,G),K.updateMultisampleRenderTarget(Re),K.updateRenderTargetMipmap(Re),it.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let yt=0,Nt=O.length;yt<Nt;yt++){let At=O[yt],{object:Mt,geometry:Kt,material:Ne,group:rn}=At;if(Ne.side===ri&&Mt.layers.test(G.layers)){let ft=Ne.side;Ne.side=hn,Ne.needsUpdate=!0,Qh(Mt,Y,G,Kt,Ne,rn),Ne.side=ft,Ne.needsUpdate=!0,ke=!0}}ke===!0&&(K.updateMultisampleRenderTarget(Re),K.updateRenderTargetMipmap(Re))}C.setRenderTarget(Ce,Be,Ge),C.setClearColor(Ke,ce),ct!==void 0&&(G.viewport=ct),C.toneMapping=st}function xo(A,O,Y){let G=O.isScene===!0?O.overrideMaterial:null;for(let W=0,Re=A.length;W<Re;W++){let De=A[W],{object:Ce,geometry:Be,group:Ge}=De,st=De.material;st.allowOverride===!0&&G!==null&&(st=G),Ce.layers.test(Y.layers)&&Qh(Ce,O,Y,Be,st,Ge)}}function Qh(A,O,Y,G,W,Re){F!==null&&W.isNodeMaterial&&F.setObject(A,W),A.onBeforeRender(C,O,Y,G,W,Re),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(C,O,Y,G,A,Re),W.transparent===!0&&W.side===ri&&W.forceSinglePass===!1?(W.side=hn,W.needsUpdate=!0,C.renderBufferDirect(Y,O,G,W,A,Re),W.side=ii,W.needsUpdate=!0,C.renderBufferDirect(Y,O,G,W,A,Re),W.side=ri):C.renderBufferDirect(Y,O,G,W,A,Re),A.onAfterRender(C,O,Y,G,W,Re)}function vo(A,O,Y){O.isScene!==!0&&(O=We);let G=X.get(A),W=S.state.lights,Re=S.state.shadowsArray,De=W.state.version,Ce=xe.getParameters(A,W.state,Re,O,Y,S.state.lightProbeGridArray),Be=xe.getProgramCacheKey(Ce),Ge=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;let st=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=se.get(A.envMap||G.environment,st),G.envMapRotation=G.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",_e),Ge=new Map,G.programs=Ge);let ct=Ge.get(Be);if(ct!==void 0){if(G.currentProgram===ct&&G.lightsStateVersion===De)return tu(A,Ce),ct}else Ce.uniforms=xe.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,Y,Ce),A.onBeforeCompile(Ce,C),ct=xe.acquireProgram(Ce,Be),Ge.set(Be,ct),G.uniforms=Ce.uniforms;let ke=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=He.uniform),tu(A,Ce),G.needsLights=$p(A),G.lightsStateVersion=De,G.needsLights&&(ke.ambientLightColor.value=W.state.ambient,ke.lightProbe.value=W.state.probe,ke.sunLights.value=W.state.sun,ke.sunLightShadows.value=W.state.sunShadow,ke.directionalLights.value=W.state.directional,ke.directionalLightShadows.value=W.state.directionalShadow,ke.spotLights.value=W.state.spot,ke.spotLightShadows.value=W.state.spotShadow,ke.rectAreaLights.value=W.state.rectArea,ke.ltc_1.value=W.state.rectAreaLTC1,ke.ltc_2.value=W.state.rectAreaLTC2,ke.pointLights.value=W.state.point,ke.pointLightShadows.value=W.state.pointShadow,ke.hemisphereLights.value=W.state.hemi,ke.sunShadowMatrix.value=W.state.sunShadowMatrix,ke.sunShadowCascade.value=W.state.sunShadowCascade,ke.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ke.spotLightMatrix.value=W.state.spotLightMatrix,ke.spotLightMap.value=W.state.spotLightMap,ke.pointShadowMatrix.value=W.state.pointShadowMatrix),G.lightProbeGrid=S.state.lightProbeGridArray.length>0,G.currentProgram=ct,G.uniformsList=null,ct}function eu(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=ns.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function tu(A,O){let Y=X.get(A);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Gp(A,O){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;b.setFromMatrixPosition(O.matrixWorld);for(let Y=0,G=A.length;Y<G;Y++){let W=A[Y];if(W.texture!==null&&W.boundingBox.containsPoint(b))return W}return null}function Wp(A,O,Y,G,W){O.isScene!==!0&&(O=We),K.resetTextureUnits();let Re=O.fog,De=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,Ce=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ut.workingColorSpace,Be=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ge=se.get(G.envMap||De,Be),st=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ct=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ke=!!Y.morphAttributes.position,yt=!!Y.morphAttributes.normal,Nt=!!Y.morphAttributes.color,At=kn;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(At=C.toneMapping);let Mt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Kt=Mt!==void 0?Mt.length:0,Ne=X.get(G),rn=S.state.lights;if(oe===!0&&(he===!0||A!==Z)){let St=A===Z&&G.id===$;He.setState(G,A,St)}let ft=!1;G.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==rn.state.version||Ne.outputColorSpace!==Ce||W.isBatchedMesh&&Ne.batching===!1||!W.isBatchedMesh&&Ne.batching===!0||W.isBatchedMesh&&Ne.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ne.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ne.instancing===!1||!W.isInstancedMesh&&Ne.instancing===!0||W.isSkinnedMesh&&Ne.skinning===!1||!W.isSkinnedMesh&&Ne.skinning===!0||W.isInstancedMesh&&Ne.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ne.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ne.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ne.instancingMorph===!1&&W.morphTexture!==null||Ne.envMap!==Ge||G.fog===!0&&Ne.fog!==Re||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==He.numPlanes||Ne.numIntersection!==He.numIntersection)||Ne.vertexAlphas!==st||Ne.vertexTangents!==ct||Ne.morphTargets!==ke||Ne.morphNormals!==yt||Ne.morphColors!==Nt||Ne.toneMapping!==At||Ne.morphTargetsCount!==Kt||!!Ne.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(ft=!0):(ft=!0,Ne.__version=G.version);let wn=Ne.currentProgram;ft===!0&&(wn=vo(G,O,W),F&&G.isNodeMaterial&&F.onUpdateProgram(G,wn,Ne));let Xn=!1,Mi=!1,lr=!1,bt=wn.getUniforms(),Lt=Ne.uniforms;if(M.useProgram(wn.program)&&(Xn=!0,Mi=!0,lr=!0),G.id!==$&&($=G.id,Mi=!0),Ne.needsLights){let St=Gp(S.state.lightProbeGridArray,W);Ne.lightProbeGrid!==St&&(Ne.lightProbeGrid=St,Mi=!0)}if(Xn||Z!==A){M.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),bt.setValue(P,"projectionMatrix",A.projectionMatrix),bt.setValue(P,"viewMatrix",A.matrixWorldInverse);let wi=bt.map.cameraPosition;wi!==void 0&&wi.setValue(P,pe.setFromMatrixPosition(A.matrixWorld)),I.logarithmicDepthBuffer&&bt.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&bt.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,Mi=!0,lr=!0)}if(Ne.needsLights&&(rn.state.sunShadowMap.length>0&&bt.setValue(P,"sunShadowMap",rn.state.sunShadowMap,K),rn.state.directionalShadowMap.length>0&&bt.setValue(P,"directionalShadowMap",rn.state.directionalShadowMap,K),rn.state.spotShadowMap.length>0&&bt.setValue(P,"spotShadowMap",rn.state.spotShadowMap,K),rn.state.pointShadowMap.length>0&&bt.setValue(P,"pointShadowMap",rn.state.pointShadowMap,K)),W.isSkinnedMesh){bt.setOptional(P,W,"bindMatrix"),bt.setOptional(P,W,"bindMatrixInverse");let St=W.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),bt.setValue(P,"boneTexture",St.boneTexture,K))}W.isBatchedMesh&&(bt.setOptional(P,W,"batchingTexture"),bt.setValue(P,"batchingTexture",W._matricesTexture,K),bt.setOptional(P,W,"batchingIdTexture"),bt.setValue(P,"batchingIdTexture",W._indirectTexture,K),bt.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&bt.setValue(P,"batchingColorTexture",W._colorsTexture,K));let Si=Y.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&B.update(W,Y,wn),(Mi||Ne.receiveShadow!==W.receiveShadow)&&(Ne.receiveShadow=W.receiveShadow,bt.setValue(P,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(Lt.envMapIntensity.value=O.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=GM()),Mi){if(bt.setValue(P,"toneMappingExposure",C.toneMappingExposure),Ne.needsLights&&Xp(Lt,lr),Re&&G.fog===!0&&Ie.refreshFogUniforms(Lt,Re),Ie.refreshMaterialUniforms(Lt,G,ne,q,S.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.lightProbeGrid){let St=Ne.lightProbeGrid;Lt.probesSH.value=St.texture,Lt.probesMin.value.copy(St.boundingBox.min),Lt.probesMax.value.copy(St.boundingBox.max),Lt.probesResolution.value.copy(St.resolution)}ns.upload(P,eu(Ne),Lt,K)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ns.upload(P,eu(Ne),Lt,K),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&bt.setValue(P,"center",W.center),bt.setValue(P,"modelViewMatrix",W.modelViewMatrix),bt.setValue(P,"normalMatrix",W.normalMatrix),bt.setValue(P,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let St=G.uniformsGroups;for(let wi=0,cr=St.length;wi<cr;wi++){let iu=St[wi];re.update(iu,wn),re.bind(iu,wn)}}return wn}function Xp(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function $p(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(A,O,Y){let G=X.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),X.get(A.texture).__webglTexture=O,X.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let Y=X.get(A);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,Y=0){j=A,L=O,V=Y;let G=null,W=!1,Re=!1;if(A){let Ce=X.get(A);if(Ce.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(P.FRAMEBUFFER,Ce.__webglFramebuffer),Q.copy(A.viewport),we.copy(A.scissor),Ee=A.scissorTest,M.viewport(Q),M.scissor(we),M.setScissorTest(Ee),$=-1;return}else if(Ce.__webglFramebuffer===void 0)K.setupRenderTarget(A);else if(Ce.__hasExternalTextures)K.rebindTextures(A,X.get(A.texture).__webglTexture,X.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let st=A.depthTexture;if(Ce.__boundDepthTexture!==st){if(st!==null&&X.has(st)&&(A.width!==st.image.width||A.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(A)}}let Be=A.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Re=!0);let Ge=X.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[O])?G=Ge[O][Y]:G=Ge[O],W=!0):A.samples>0&&K.useMultisampledRTT(A)===!1?G=X.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?G=Ge[Y]:G=Ge,Q.copy(A.viewport),we.copy(A.scissor),Ee=A.scissorTest}else Q.copy(Pe).multiplyScalar(ne).floor(),we.copy(Ze).multiplyScalar(ne).floor(),Ee=dt;if(Y!==0&&(G=k),M.bindFramebuffer(P.FRAMEBUFFER,G)&&M.drawBuffers(A,G),M.viewport(Q),M.scissor(we),M.setScissorTest(Ee),W){let Ce=X.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ce.__webglTexture,Y)}else if(Re){let Ce=O;for(let Be=0;Be<A.textures.length;Be++){let Ge=X.get(A.textures[Be]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Be,Ge.__webglTexture,Y,Ce)}}else if(A!==null&&Y!==0){let Ce=X.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ce.__webglTexture,Y)}$=-1};function nu(A){let O=X.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=I.textureFormatReadable(A.format),O.__typeReadable=I.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,Y,G,W,Re,De,Ce=0){if(!(A&&A.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be){M.bindFramebuffer(P.FRAMEBUFFER,Be);try{let Ge=A.textures[Ce],st=Ge.format,ct=Ge.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ce);let ke=nu(Ge);if(ke.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-G&&Y>=0&&Y<=A.height-W&&P.readPixels(O,Y,G,W,ge.convert(st),ge.convert(ct),Re)}finally{let Ge=j!==null?X.get(j).__webglFramebuffer:null;M.bindFramebuffer(P.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,O,Y,G,W,Re,De,Ce=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be)if(O>=0&&O<=A.width-G&&Y>=0&&Y<=A.height-W){M.bindFramebuffer(P.FRAMEBUFFER,Be);let Ge=A.textures[Ce],st=Ge.format,ct=Ge.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ce);let ke=nu(Ge);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,yt),P.bufferData(P.PIXEL_PACK_BUFFER,Re.byteLength,P.STREAM_READ),P.readPixels(O,Y,G,W,ge.convert(st),ge.convert(ct),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let Nt=j!==null?X.get(j).__webglFramebuffer:null;M.bindFramebuffer(P.FRAMEBUFFER,Nt);let At=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Gf(P,At,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,yt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Re),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(yt),P.deleteSync(At),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,Y=0){let G=Math.pow(2,-Y),W=Math.floor(A.image.width*G),Re=Math.floor(A.image.height*G),De=O!==null?O.x:0,Ce=O!==null?O.y:0;K.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,De,Ce,W,Re),M.unbindTexture()},this.copyTextureToTexture=function(A,O,Y=null,G=null,W=0,Re=0){let De,Ce,Be,Ge,st,ct,ke,yt,Nt,At=A.isCompressedTexture?A.mipmaps[Re]:A.image;if(Y!==null)De=Y.max.x-Y.min.x,Ce=Y.max.y-Y.min.y,Be=Y.isBox3?Y.max.z-Y.min.z:1,Ge=Y.min.x,st=Y.min.y,ct=Y.isBox3?Y.min.z:0;else{let Lt=Math.pow(2,-W);De=Math.floor(At.width*Lt),Ce=Math.floor(At.height*Lt),A.isDataArrayTexture?Be=At.depth:A.isData3DTexture?Be=Math.floor(At.depth*Lt):Be=1,Ge=0,st=0,ct=0}G!==null?(ke=G.x,yt=G.y,Nt=G.z):(ke=0,yt=0,Nt=0);let Mt=ge.convert(O.format),Kt=ge.convert(O.type),Ne;O.isData3DTexture?(K.setTexture3D(O,0),Ne=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(K.setTexture2DArray(O,0),Ne=P.TEXTURE_2D_ARRAY):(K.setTexture2D(O,0),Ne=P.TEXTURE_2D),M.activeTexture(P.TEXTURE0),M.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),M.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),M.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let rn=M.getParameter(P.UNPACK_ROW_LENGTH),ft=M.getParameter(P.UNPACK_IMAGE_HEIGHT),wn=M.getParameter(P.UNPACK_SKIP_PIXELS),Xn=M.getParameter(P.UNPACK_SKIP_ROWS),Mi=M.getParameter(P.UNPACK_SKIP_IMAGES);M.pixelStorei(P.UNPACK_ROW_LENGTH,At.width),M.pixelStorei(P.UNPACK_IMAGE_HEIGHT,At.height),M.pixelStorei(P.UNPACK_SKIP_PIXELS,Ge),M.pixelStorei(P.UNPACK_SKIP_ROWS,st),M.pixelStorei(P.UNPACK_SKIP_IMAGES,ct);let lr=A.isDataArrayTexture||A.isData3DTexture,bt=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let Lt=X.get(A),Si=X.get(O),St=X.get(Lt.__renderTarget),wi=X.get(Si.__renderTarget);M.bindFramebuffer(P.READ_FRAMEBUFFER,St.__webglFramebuffer),M.bindFramebuffer(P.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let cr=0;cr<Be;cr++)lr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,X.get(A).__webglTexture,W,ct+cr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,X.get(O).__webglTexture,Re,Nt+cr)),P.blitFramebuffer(Ge,st,De,Ce,ke,yt,De,Ce,P.DEPTH_BUFFER_BIT,P.NEAREST);M.bindFramebuffer(P.READ_FRAMEBUFFER,null),M.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||X.has(A)){let Lt=X.get(A),Si=X.get(O);M.bindFramebuffer(P.READ_FRAMEBUFFER,D),M.bindFramebuffer(P.DRAW_FRAMEBUFFER,R);for(let St=0;St<Be;St++)lr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Lt.__webglTexture,W,ct+St):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Lt.__webglTexture,W),bt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Si.__webglTexture,Re,Nt+St):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Si.__webglTexture,Re),W!==0?P.blitFramebuffer(Ge,st,De,Ce,ke,yt,De,Ce,P.COLOR_BUFFER_BIT,P.NEAREST):bt?P.copyTexSubImage3D(Ne,Re,ke,yt,Nt+St,Ge,st,De,Ce):P.copyTexSubImage2D(Ne,Re,ke,yt,Ge,st,De,Ce);M.bindFramebuffer(P.READ_FRAMEBUFFER,null),M.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else bt?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Ne,Re,ke,yt,Nt,De,Ce,Be,Mt,Kt,At.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Ne,Re,ke,yt,Nt,De,Ce,Be,Mt,At.data):P.texSubImage3D(Ne,Re,ke,yt,Nt,De,Ce,Be,Mt,Kt,At):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Re,ke,yt,De,Ce,Mt,Kt,At.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Re,ke,yt,At.width,At.height,Mt,At.data):P.texSubImage2D(P.TEXTURE_2D,Re,ke,yt,De,Ce,Mt,Kt,At);M.pixelStorei(P.UNPACK_ROW_LENGTH,rn),M.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ft),M.pixelStorei(P.UNPACK_SKIP_PIXELS,wn),M.pixelStorei(P.UNPACK_SKIP_ROWS,Xn),M.pixelStorei(P.UNPACK_SKIP_IMAGES,Mi),Re===0&&O.generateMipmaps&&P.generateMipmap(Ne),M.unbindTexture()},this.initRenderTarget=function(A){X.get(A).__webglFramebuffer===void 0&&K.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?K.setTextureCube(A,0):A.isData3DTexture?K.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?K.setTexture2DArray(A,0):K.setTexture2D(A,0),M.unbindTexture()},this.resetState=function(){L=0,V=0,j=null,M.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var li={natural:{id:"natural",name:"Natural",zh:"\u81EA\u7136\u539F\u6728",background:"#f3f1ed",cardBackground:"#ece7df",plinthColor:"#c9c0b4",slabColor:"#d7cfc4",wallColor:"#f3eee6",wallCapColor:"#ded7cc",frameColor:"#5c554c",glassColor:"#cde0df",glassOpacity:.34,glassEmissive:"#e6f0ef",glassEmissiveIntensity:.18,doorLeafColor:"#e9e1d4",railingColor:"#6f6960",selectionColor:"#c58b52",skyColor:"#fffbf4",groundColor:"#d8c5b0",skyIntensity:1.32,keyColor:"#fff6e8",keyIntensity:1.15,fillColor:"#dfe9f5",fillIntensity:.32,exposure:1.13,bloomStrength:.08,monochromeFurniture:!1},architectural:{id:"architectural",name:"Architectural",zh:"\u7EAF\u767D\u5EFA\u7B51\u6A21\u578B",background:"#e9e8e5",cardBackground:"#e9e8e5",plinthColor:"#d6d4cf",slabColor:"#dfddd8",wallColor:"#f7f6f3",wallCapColor:"#d9d7d1",frameColor:"#9c9a94",glassColor:"#dce3e6",glassOpacity:.28,glassEmissive:"#eef2f4",glassEmissiveIntensity:.12,doorLeafColor:"#f0eee9",railingColor:"#a6a49e",selectionColor:"#4f6d8a",skyColor:"#ffffff",groundColor:"#dcdad5",skyIntensity:1.12,keyColor:"#fffdf9",keyIntensity:1.12,fillColor:"#e6ecf2",fillIntensity:.35,exposure:1,bloomStrength:.04,monochromeFurniture:!0},night:{id:"night",name:"Night",zh:"\u7B80\u7EA6\u591C\u95F4",background:"#191a1e",cardBackground:"#191a1e",plinthColor:"#2e2b29",slabColor:"#262830",wallColor:"#ded8ce",wallCapColor:"#56524d",frameColor:"#3a3d46",glassColor:"#9ec4d0",glassOpacity:.42,glassEmissive:"#6e8ea4",glassEmissiveIntensity:.38,doorLeafColor:"#cfc6b8",railingColor:"#5b5e66",selectionColor:"#e8b778",skyColor:"#cad9f5",groundColor:"#3d332c",skyIntensity:.65,keyColor:"#dbe6ff",keyIntensity:.92,fillColor:"#8ea4c9",fillIntensity:.2,exposure:1.04,bloomStrength:.18,monochromeFurniture:!1}};function Vh(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Hh(n,e){let t=new Qe(n),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+e))),`#${t.getHexString()}`}function Ol(n,e){if(typeof document>"u")return null;let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)return null;e(i,n);let r=new Ni(t);return r.wrapS=r.wrapT=Nr,r.colorSpace=qt,r.anisotropy=4,r}function WM(n){return Ol(512,(e,t)=>{let i=Vh(n.charCodeAt(1)*131+n.charCodeAt(3)*17),r=14,s=t/r;e.fillStyle=n,e.fillRect(0,0,t,t);for(let o=0;o<r;o++){let a=-i()*t*.45;for(;a<t;){let l=t*(.34+i()*.38);e.fillStyle=Hh(n,(i()-.5)*.06),e.fillRect(a,o*s,l,s),e.fillStyle="rgba(70,52,36,0.14)",e.fillRect(a,o*s,1.2,s),e.strokeStyle="rgba(80,60,40,0.04)";for(let c=0;c<17;c++){let h=o*s+i()*s;e.beginPath(),e.moveTo(a,h),e.bezierCurveTo(a+l*.3,h-i()*4,a+l*.7,h+i()*4,a+l,h),e.stroke()}a+=l}e.fillStyle="rgba(70,52,36,0.16)",e.fillRect(0,o*s,t,1.2)}})}function XM(n,e=4){return Ol(512,(t,i)=>{let r=Vh(n.charCodeAt(2)*97+e*31),s=Hh(n,-.09),o=i/e;t.fillStyle=s,t.fillRect(0,0,i,i);for(let a=0;a<e;a++)for(let l=0;l<e;l++){t.fillStyle=Hh(n,(r()-.5)*.035),t.fillRect(a*o+.65,l*o+.65,o-1.3,o-1.3);for(let c=0;c<700;c++)t.fillStyle=r()>.5?"rgba(255,255,255,.12)":"rgba(53,41,32,.08)",t.fillRect(a*o+r()*o,l*o+r()*o,1.5,1)}})}var Bl=class{constructor(e="natural",t=[],i=!1){this.lowQuality=i,this.finishes=new Map,this.theme=li[e]||li.natural,this.customMap=new Map((t||[]).map(r=>[r.id,r])),this.cache=new Map,this.textures=[],this.shadowTex=null}standard(e,{roughness:t=.85,metalness:i=0,emissive:r=null,emissiveIntensity:s=1,opacity:o=1,side:a=ii}={}){let l=e;if(this.theme.monochromeFurniture&&o>=.99&&!r){let d=new Qe(e),u={};d.getHSL(u);let f=.82+(u.l-.5)*.16;l=`#${new Qe().setHSL(.1,.04,Math.min(.95,Math.max(.72,f))).getHexString()}`}let c=`std|${l}|${t}|${i}|${r}|${s}|${o}|${a}`,h=this.cache.get(c);return h||(h=new cn({color:l,roughness:t,metalness:i,side:a}),r&&(h.emissive=new Qe(r),h.emissiveIntensity=s),o<1&&(h.transparent=!0,h.depthWrite=!1,h.opacity=o),this.cache.set(c,h)),h}finish(e,t){let i=t==="wood"?.65:.95,r=this.standard(e,{roughness:i});if(this.lowQuality||this.theme.monochromeFurniture||typeof document>"u")return r;let s="finish|"+t+"|"+e;if(this.cache.has(s))return this.cache.get(s);if(!this.finishes.has(t)){let a=Ol(256,(l,c)=>{let h=Vh(7153),d=l.createImageData(c,c);for(let u=0;u<c;u++)for(let f=0;f<c;f++){let g=f*2*Math.PI/c,_=u*2*Math.PI/c,p=g*32+2*Math.sin(_+3*Math.sin(g))+Math.sin(7*g+_*2),m=t==="wood"?125+36*Math.sin(p)+20*Math.sin(3*p)+18*h():110+34*Math.sin(64*g)*Math.cos(64*_)+h()*62,x=(u*c+f)*4;d.data[x]=d.data[x+1]=d.data[x+2]=m,d.data[x+3]=255}l.putImageData(d,0,0)});if(!a)return r;a.colorSpace=Gn,a.repeat.set(t==="wood"?1:3,t==="wood"?1:3),this.textures.push(a),this.finishes.set(t,a)}let o=r.clone();return o.bumpMap=this.finishes.get(t),o.bumpScale=t==="wood"?.002:.004,this.cache.set(s,o),o}floor(e="light_oak"){let t=`floor|${this.theme.id}|${e}`;if(this.cache.has(t))return this.cache.get(t);if(this.theme.id==="architectural"){let a=new cn({color:"#efede8",roughness:.88,metalness:0});return this.cache.set(t,a),a}let r=this.customMap.get(e)||hr[e]||hr.light_oak,s=null;r.pattern==="planks"?s=WM(r.color):r.pattern==="tiles"&&(s=XM(r.color,e==="stone"?3:4)),s&&this.textures.push(s);let o=new cn({color:s?"#ffffff":r.color,map:s,roughness:r.roughness??.78,metalness:r.metalness??0});return this.cache.set(t,o),o}wall(e="warm_white"){let t=`wall|${this.theme.id}|${e}`;if(this.cache.has(t))return this.cache.get(t);let i=this.customMap.get(e),r=i||su[e]||null,s=!!i||["matte_black","charcoal","oak_slat"].includes(e);if(this.theme.id==="architectural"&&!s){let d=new cn({color:this.theme.wallColor,roughness:.94}),u=new cn({color:this.theme.wallCapColor,roughness:.88}),f=[d,d,u,d,d,d];return this.cache.set(t,f),f}let o=r&&e!=="warm_white"?r.color:this.theme.wallColor,a=r?.capColor||this.theme.wallCapColor,l=new cn({color:o,roughness:r?.roughness??.94}),c=new cn({color:a,roughness:.86}),h=[l,l,c,l,l,l];return this.cache.set(t,h),h}glass(){return this.standard(this.theme.glassColor,{roughness:.12,metalness:.05,opacity:this.theme.glassOpacity,emissive:this.theme.glassEmissive,emissiveIntensity:this.theme.glassEmissiveIntensity})}frame(){return this.standard(this.theme.frameColor,{roughness:.62,metalness:.15})}doorLeaf(){return this.standard(this.theme.doorLeafColor,{roughness:.82})}contactShadowTexture(){return this.shadowTex?this.shadowTex:(this.shadowTex=Ol(128,(e,t)=>{let i=e.createRadialGradient(t/2,t/2,t*.12,t/2,t/2,t*.48);i.addColorStop(0,"rgba(28,20,14,0.34)"),i.addColorStop(.65,"rgba(28,20,14,0.12)"),i.addColorStop(1,"rgba(28,20,14,0)"),e.fillStyle=i,e.fillRect(0,0,t,t)}),this.shadowTex&&this.textures.push(this.shadowTex),this.shadowTex)}dispose(){let e=new Set;for(let t of this.cache.values()){let i=Array.isArray(t)?t:[t];for(let r of i)r&&!e.has(r)&&(e.add(r),r.dispose?.())}for(let t of this.textures)t?.dispose?.();this.cache.clear(),this.finishes.clear(),this.textures.length=0,this.shadowTex=null}};var Gh=.14,Tp=2.4,$M=.18,qM=.06,YM=.26;function ZM(n,e){let t=n.polygon;if(!Array.isArray(t)||t.length<3)return null;let i=new Fi;i.moveTo(t[0][0],-t[0][1]);for(let l=1;l<t.length;l++)i.lineTo(t[l][0],-t[l][1]);i.closePath();let r=new Js(i);r.rotateX(-Math.PI/2);let s=r.attributes.position,o=r.attributes.uv;for(let l=0;l<s.count;l++)o.setXY(l,s.getX(l)/Tp,s.getZ(l)/Tp);let a=new mt(r,e);return a.receiveShadow=!0,a.userData={kind:"room",id:n.id,roomId:n.id,name:n.name},a}function JM(n,e,t){let i=n.polygon;if(!Array.isArray(i)||i.length<3)return null;let r=new Fi;r.moveTo(i[0][0],-i[0][1]);for(let a=1;a<i.length;a++)r.lineTo(i[a][0],-i[a][1]);r.closePath();let s=new Zs(r,{depth:e-.008,bevelEnabled:!1});s.rotateX(-Math.PI/2),s.translate(0,-e+.008,0);let o=new mt(s,t);return o.position.y=-.004,o.receiveShadow=!0,o}function gt(n,e,t,i,r,s,o=0,a=!0){let l=e-n,c=i-t;if(l<=.004||c<=.004||r<=.002)return null;let h=new Xt(l,c,r);Array.isArray(s)&&s.length===6&&s.every((u,f)=>f===2||u===s[0])&&(h.clearGroups(),h.addGroup(0,12,0),h.addGroup(12,6,2),h.addGroup(18,18,0));let d=new mt(h,s);return d.position.set((n+e)/2,(t+i)/2,o),d.castShadow=a,d.receiveShadow=!0,d}function KM(n,e,t,i,r,s,o,a=1){let l=t-e,c=n.sillHeight??0,h=Math.min(i,c+(n.height??2.1)),d=s.frame(),u=s.glass(),f=s.doorLeaf(),g=.045,_=Math.min(r+.02,.16);if(n.kind==="opening"){let p=gt(e,e+.03,c,h,r+.01,d,0,!0),m=gt(t-.03,t,c,h,r+.01,d,0,!0);p&&o.add(p),m&&o.add(m);return}if(n.kind==="door"){let p=gt(e,e+g,c,h,_,d),m=gt(t-g,t,c,h,_,d),x=gt(e,t,h-g,h,_,d);p&&o.add(p),m&&o.add(m),x&&o.add(x);let v=Math.max(.2,l-g*2),b=Math.max(.5,h-c-g);if(n.subtype==="balcony_sliding"||n.subtype==="sliding"){let C=l>=2.6?3:2,N=v/C;for(let F=0;F<C;F++){let k=e+g+F*N,D=k+N,R=F%2===0?-.022:.022,L=.036;for(let j of[gt(k,k+L,c,c+b,.04,d,R),gt(D-L,D,c,c+b,.04,d,R),gt(k,D,c,c+L,.04,d,R),gt(k,D,c+b-L,c+b,.04,d,R)])j&&o.add(j);let V=gt(k+L,D-L,c+L,c+b-L,.016,u,R,!1);V&&o.add(V)}return}if(n.subtype==="double"||n.subtype==="french"){let C=v/2-.01;for(let N of[-1,1]){let F=new Ct;F.position.set(N<0?e+g:t-g,c,0),F.rotation.y=N<0?-.35:.35;let k=new mt(new Xt(C,b-.01,.04),f);k.position.set(N<0?C/2:-C/2,b/2,0),k.castShadow=k.receiveShadow=!0,F.add(k),o.add(F)}return}let E=n.swing==="inward_left"||n.swing==="outward_left",S=n.swing==="outward_left"||n.swing==="outward_right",w=new Ct;w.position.set(E?e+g:t-g,c,0);let y=(E?-1:1)*(S?-.38:.38);w.rotation.y=y;let T=new mt(new Xt(v-.01,b-.01,.042),f);T.position.set(E?v/2:-v/2,b/2,0),T.castShadow=T.receiveShadow=!0,w.add(T),o.add(w);return}if(n.kind==="window"){if(n.subtype==="bay"){let v=n.bayDepth??.55,b=a,E=b*(r/2+v/2),S=gt(e-.02,t+.02,0,Math.max(.42,c),v+r,s.wall("warm_white"),b*(v/2));S&&o.add(S);let w=gt(e-.02,t+.02,h,Math.min(i,h+.18),v+r,s.wall("warm_white"),b*(v/2));w&&o.add(w);let y=gt(e+g,t-g,Math.max(.42,c),h,.022,u,b*(r/2+v-.03),!1);y&&o.add(y);for(let T of[e+.02,t-.02]){let C=gt(T-.012,T+.012,Math.max(.42,c),h,v-.04,u,E,!1);C&&o.add(C)}for(let T of[e+.025,t-.025]){let C=gt(T-.025,T+.025,Math.max(.42,c),h,.05,d,b*(r/2+v-.03));C&&o.add(C)}return}let m=gt(e+g,t-g,c+g,h-g,.022,u,0,!1);m&&o.add(m);let x=[[e,e+g,c,h],[t-g,t,c,h],[e,t,c,c+g],[e,t,h-g,h]];if(l>=1.2){let v=l>=2.5?3:2;for(let b=1;b<v;b++){let E=e+l/v*b;x.push([E-g/2,E+g/2,c,h])}}for(let[v,b,E,S]of x){let w=gt(v,b,E,S,.065,d);w&&o.add(w)}}}function jM(n,e){if(e.lowQuality||typeof document>"u")return null;let t=document.createElement("canvas");t.width=t.height=512;let i=t.getContext("2d");if(!i)return null;let{minX:r,minZ:s,maxX:o,maxZ:a}=n.bounds;i.fillStyle="#fff",i.fillRect(0,0,512,512),i.scale(512/Math.max(.01,o-r),512/Math.max(.01,a-s)),i.translate(-r,-s),i.lineCap="round";for(let c of n.walls){if(c.kind==="open"||c.kind==="railing"||c.length<.02)continue;i.save(),i.translate(...c.start),i.rotate(Math.atan2(c.end[1]-c.start[1],c.end[0]-c.start[0]));let h=(n.openings||[]).filter(u=>u.hostAttached&&u.wallId===c.id&&u.kind==="door").sort((u,f)=>u.offset-f.offset);i.beginPath();let d=0;for(let u of h){let f=u.offset;f>d&&(i.moveTo(d,0),i.lineTo(f,0)),d=Math.max(d,f+u.width)}d<c.length&&(i.moveTo(d,0),i.lineTo(c.length,0));for(let u of[.04,.08,.14,.22,.34,.5])i.lineWidth=(c.thickness||.12)+u,i.strokeStyle="rgba(0,0,0,.09)",i.stroke();i.restore()}let l=new Ni(t);return l.flipY=!1,l.channel=1,e.textures.push(l),l}function QM(n,e,t){if(e.lowQuality||typeof document>"u")return null;let i=document.createElement("canvas");i.width=i.height=512;let r=i.getContext("2d");if(!r)return null;let{minX:s,minZ:o,maxX:a,maxZ:l}=n.bounds,c=Math.max(1,a-s,l-o)*1.25,h=(s+a)/2,d=(o+l)/2;r.translate(256,256),r.scale(512/c,512/c),r.translate(-h,-d),r.beginPath();for(let{polygon:g}of n.rooms)(In.isClockWise(g.map(([p,m])=>new fe(p,m)))?g:[...g].reverse()).forEach(([p,m],x)=>x?r.lineTo(p,m):r.moveTo(p,m)),r.closePath();r.fillStyle="#302a26",r.shadowColor="rgba(40,32,26,.7)",r.shadowBlur=22,r.shadowOffsetY=5,r.fill(),r.shadowBlur=7,r.shadowOffsetY=1,r.fill();let u=new Ni(i);u.colorSpace=qt,e.textures.push(u);let f=new mt(new vi(c,c),new Bn({map:u,transparent:!0,opacity:.36,depthWrite:!1}));return f.rotation.x=-Math.PI/2,f.position.set(h,-t-.01,d),f.userData.isContactShadow=!0,f}function Cp(n,e,{isGroundFloor:t=!0,interiorCutHeight:i=null}={}){let r=new Ct,s=[],o=[],{minX:a,minZ:l,maxX:c,maxZ:h}=n.bounds,d=e.standard(t?e.theme.plinthColor:e.theme.slabColor,{roughness:.92}),u=t?.22:Math.max(.02,n.slabThickness||.28),f=t&&QM(n,e,u);f&&r.add(f);let g=jM(n,e),_=new Map;for(let x of n.rooms){let v=JM(x,u,d);v&&r.add(v);let b=e.floor(x.floorMaterial);if(g&&!_.has(b)){let S=b.clone();S.aoMap=g,_.set(b,S)}let E=ZM(x,_.get(b)||b);if(E){if(g){let S=E.geometry.attributes.position,w=new fn(new Float32Array(S.count*2),2);for(let y=0;y<S.count;y++)w.setXY(y,(S.getX(y)-a)/Math.max(.01,c-a),(S.getZ(y)-l)/Math.max(.01,h-l));E.geometry.setAttribute("uv1",w)}s.push(E),r.add(E)}}let p=new Map;for(let x of n.openings||[])!x.wallId||!x.hostAttached||(p.has(x.wallId)||p.set(x.wallId,[]),p.get(x.wallId).push(x));for(let x of p.values())x.sort((v,b)=>(v.offset??0)-(b.offset??0));for(let x of n.walls||[]){let L=function(V,j,$=R){let Z=gt(V,j,0,Math.min($,R),y,w);Z&&k.add(Z)};if(x.kind==="open"||x.length<.02)continue;let v=x.end[0]-x.start[0],b=x.end[1]-x.start[1],E=x.length,S=Math.atan2(-b,v),w=e.wall(x.material),y=x.thickness||(x.kind==="exterior"?.2:.12),T=x.kind==="exterior"||x.kind==="railing",C=x.kind==="railing"?Math.min(x.height??1.05,1.2):!T&&i!=null?Math.min(x.height??n.height,i):x.height??n.height,N=new Ct;N.position.set(x.start[0],0,x.start[1]),N.rotation.y=S,r.add(N);let F=new Ct,k=new Ct;N.add(F,k);let D=1;if(x.outwardNormal){let V=-b/E,j=v/E;D=V*x.outwardNormal[0]+j*x.outwardNormal[1]>=0?1:-1}let R=T?Gh:Math.min(.48,C);if(x.kind==="partition"&&(x.material==="glass"||e.customMap.get(x.material)?.category==="glass")&&!p.has(x.id)&&E>.1&&C>.1){let V=e.frame(),j=.024;F.add(gt(j,E-j,j,C-j,.012,e.glass(),0,!1),gt(0,j,0,C,.035,V),gt(E-j,E,0,C,.035,V),gt(j,E-j,0,j,.035,V),gt(j,E-j,C-j,C,.035,V))}else if(x.kind==="railing"){let V=gt(-y/2,E+y/2,0,.16,y,w),j=gt(0,E,.16,C-.05,.02,e.glass(),0,!1),$=gt(-y/2,E+y/2,C-.05,C,.06,e.standard(e.theme.railingColor,{roughness:.55,metalness:.25}));V&&F.add(V),j&&F.add(j),$&&F.add($);let Z=gt(-y/2,E+y/2,0,Gh,y,w);Z&&k.add(Z)}else{let V=p.get(x.id)||[],j=-y/2,$=E+y/2,Z=j;for(let Q of V){let we=Math.max(Z,Math.max(0,Q.offset??0)),Ee=Math.min(E,we+(Q.width??.9));if(Ee<=we+.02)continue;if(we>Z+.004){let Ue=gt(Z,we,0,C,y,w);Ue&&F.add(Ue),L(Z,we)}let Ke=Q.sillHeight??0,ce=Math.min(C,Ke+(Q.height??2.1));if(Ke>.02){let Ue=gt(we,Ee,0,Math.min(Ke,C),y,w);Ue&&F.add(Ue),L(we,Ee,Ke)}if(ce<C-.02){let Ue=gt(we,Ee,ce,C,y,w);Ue&&F.add(Ue)}KM(Q,we,Ee,C,y,e,F,D),Z=Ee}if($>Z+.004){let Q=gt(Z,$,0,C,y,w);Q&&F.add(Q),L(Z,$)}}k.visible=!1,!T&&k.children.length&&C>R?o.push({interior:!0,H:C,tall:F,curb:k,near:null,up:1,x:(x.start[0]+x.end[0]-a-c)/2,z:(x.start[1]+x.end[1]-l-h)/2}):T&&x.outwardNormal&&o.push({nx:x.outwardNormal[0],nz:x.outwardNormal[1],H:C,tall:F,curb:k,near:null,up:1})}function m(x){let v=x.up<=.001;x.curb.visible=v,x.tall.visible=!v;let b=Math.min(1,(x.interior?.48:Gh)/Math.max(.2,x.H)),E=x.up*x.up*(3-2*x.up);x.tall.scale.y=b+(1-b)*E}return{group:r,roomMeshes:s,setViewDirection(x,v,b=!1,E=90){for(let S of o){let w=S.near===null||b,y=w?0:S.near?-1:1;S.near=S.interior?E<33-y*2&&S.x*x+S.z*v>-.5+y*.15:S.nx*x+S.nz*v>$M+y*qM,w&&(S.up=S.near?0:1,m(S))}},setCutawayEnabled(x){for(let v of o)x||(v.near=!1,v.up=1,m(v))},update(x){let v=!1,b=!1;for(let E of o){let S=E.near?0:1;if(E.up===S)continue;let w=x/YM;E.up=S>E.up?Math.min(S,E.up+w):Math.max(S,E.up-w),m(E),E.up===S?b=!0:v=!0}return v?"moving":b?"stopped":null}}}var _o=new U;function Pn(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;_o.copy(e),_o[i]=0,_o.normalize();let c=.5*o/(o+a),h=1-_o.angleTo(n)/l;return Math.sign(_o[t])===1?h*c:a/(o+a)+c+c*(1-h)}var kl=class n extends Xt{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,_=new U,p=.5/o;for(let m=0,x=0;m<d.length;m+=3,x+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*s,d[m+1]=h.y*Math.sign(l.y)+c.y*s,d[m+2]=h.z*Math.sign(l.z)+c.z*s,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[x+0]=Pn(_,c,"z","y",s,i),f[x+1]=1-Pn(_,c,"y","z",s,t);break;case 1:_.set(-1,0,0),f[x+0]=1-Pn(_,c,"z","y",s,i),f[x+1]=1-Pn(_,c,"y","z",s,t);break;case 2:_.set(0,1,0),f[x+0]=1-Pn(_,c,"x","z",s,e),f[x+1]=Pn(_,c,"z","x",s,i);break;case 3:_.set(0,-1,0),f[x+0]=1-Pn(_,c,"x","z",s,e),f[x+1]=1-Pn(_,c,"z","x",s,i);break;case 4:_.set(0,0,1),f[x+0]=1-Pn(_,c,"x","y",s,e),f[x+1]=1-Pn(_,c,"y","x",s,t);break;case 5:_.set(0,0,-1),f[x+0]=Pn(_,c,"x","y",s,e),f[x+1]=1-Pn(_,c,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var nt={ivory:"#f4ede0",linen:"#efe7d8",oat:"#d6c3aa",oak:"#c4a27d",walnut:"#7f5d47",cocoa:"#5e4434",ink:"#313337",steel:"#b7bcc2",ceramic:"#f7f5f1",brass:"#c59e62"};function ye(n,e,t,i,r=.015){let s=Math.max(.008,n),o=Math.max(.008,e),a=Math.max(.008,t),l=Math.max(0,Math.min(r,Math.min(s,o,a)/2-.001)),c=l>.003?new kl(s,o,a,2,l):new Xt(s,o,a);return c.translate(0,o/2,0),new mt(c,i)}function It(n,e,t,i,r=24){let s=new ni(Math.max(.005,n),Math.max(.005,e),Math.max(.008,t),r);return s.translate(0,Math.max(.008,t)/2,0),new mt(s,i)}function ae(n,e=0,t=0,i=0){return n.position.set(e,t,i),n}function lt(...n){let e=new Ct;for(let t of n.flat())t&&e.add(t);return e}function or(n,e,t,i,r=.06,s=.018){let o=[];for(let a of[-1,1])for(let l of[-1,1])o.push(ae(It(s,s*.85,t,i,10),a*(n/2-r),0,l*(e/2-r)));return o}function rs(n,e,t,i,r,s){let o=[];for(let a=1;a<r;a++)o.push(ae(ye(.007,e,.008,s,0),-n/2+n/r*a,t,i));return o}function eS(n,e,t){let i=t.contactShadowTexture();if(!i)return null;let r=new vi(n*1.28,e*1.28),s=new Bn({map:i,transparent:!0,opacity:t.theme.id==="night"?.52:.34,depthWrite:!1}),o=new mt(r,s);return o.rotation.x=-Math.PI/2,o.position.y=.006,o.userData.isContactShadow=!0,o}function Pp(n,e,t,i,r){let s=ye(n,e,t,i,Math.min(.085,e*.46));if(r||n<.1||t<.1)return s;let o=s.geometry,a=o.attributes.position;for(let l=0;l<a.count;l++){let c=2*a.getX(l)/n,h=2*a.getZ(l)/t,d=a.getY(l)/e,u=(1-c*c)*(1-h*h);a.setY(l,e*d+e*.17*u*d)}return o.computeBoundingSphere(),s}function Ip({width:n,depth:e,height:t},i,r){let s=r.finish(i.color||nt.linen,"fabric"),o=r.standard(nt.cocoa,{roughness:.8}),a=Math.min(.22,n*.14),l=Math.min(.26,e*.3),c=Math.min(.42,t*.52),h=lt(ae(ye(n-.16,.09,e-.16,o,.03),0,0,0),ae(ye(n,c-.12,e,s,.08),0,.08,0),ae(ye(n,t-.16,l,s,.09),0,.16,-e/2+l/2),ae(ye(a,t*.68,e,s,.08),-n/2+a/2,.14,0),ae(ye(a,t*.68,e,s,.08),n/2-a/2,.14,0)),d=Math.max(.4,n-a*2),u=n>2.4?3:n>1.35?2:1,f=d/u;for(let g=0;g<u;g++){let _=-d/2+f*(g+.5);h.add(ae(Pp(f-.015,.16,e-l-.04,s,r.lowQuality),_,c-.14,l/2));let p=ae(ye(f-.02,t-c+.04,.18,s,.075),_,c-.02,-e/2+l+.05);p.rotation.x=-.16,h.add(p)}if(i.subtype==="l_shaped"||i.subtype==="sectional"){let g=Math.min(.95,n*.36),_=Math.min(.85,e*.85);h.add(ae(ye(g,.09,_,o,.03),n/2-g/2,0,e/2+_/2-.08),ae(ye(g,c-.06,_,s,.08),n/2-g/2,.08,e/2+_/2-.08))}return h}function Rp({width:n,depth:e,height:t},i,r,s=!1){let o=r.standard(nt.oak,{roughness:.78}),a=r.standard(nt.cocoa,{roughness:.82}),l=r.standard(nt.oat,{roughness:.92}),c=r.finish(nt.ivory,"fabric"),h=r.finish(i.color||nt.oat,"fabric"),d=r.finish("#fbf7f0","fabric"),u=lt(ae(ye(n-.08,.12,e-.14,a,.02),0,0,0),ae(ye(n+.08,.18,e+.04,o,.04),0,.1,0),ae(ye(n+.1,t,.12,l,.05),0,0,-e/2+.04),ae(ye(n,.22,e-.1,c,.08),0,.24,.04),ae(ye(n+.04,.18,e*.64,h,.09),0,.34,e*.16));if(!r.lowQuality){let _=ae(ye(n+.045,.075,e*.13,c,.035),0,.485,-e*.12);_.rotation.x=-.04,u.add(_)}let f=s||n<1.35?1:2,g=f===1?Math.min(.62,n*.65):n*.42;for(let _=0;_<f;_++){let p=f===1?0:_===0?-n*.23:n*.23,m=ae(Pp(g,.16,.4,d,r.lowQuality),p,.44,-e/2+.34);m.rotation.x=.16,u.add(m)}return u}function Wh({width:n,depth:e,height:t},i,r){let s=r.finish(i.color||nt.oak,"wood"),o=t*.53,a=ae(ye(n*.92,t-o,.045,s,.02),0,o,-e/2+.04);return a.rotation.x=-.1,lt(...or(n*.9,e*.9,o,s,.04,.015),ae(ye(n*.95,.045,e*.92,s,.02),0,o-.02,0),a)}var Xh={sofa:(n,e,t)=>Ip(n,e,t),armchair:(n,e,t)=>Ip(n,e,t),coffee_table:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||nt.oak,{roughness:.72}),o=r.standard(nt.walnut,{roughness:.76});if(i.subtype==="round"||Math.abs(n-e)<.12){let a=Math.min(n,e)/2;return lt(ae(It(a*.34,a*.42,t-.05,o,28),0,0,0),ae(It(a,a,.05,s,32),0,t-.05,0))}return lt(...or(n,e,t-.045,o,.07,.018),ae(ye(n,.045,e,s,.018),0,t-.045,0),ae(ye(n-.14,.02,e-.14,o,.008),0,t*.35,0))},tv:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(nt.ink,{roughness:.45}),o=r.standard("#1a1d24",{roughness:.22,emissive:r.theme.id==="night"?"#2c4166":null,emissiveIntensity:.25}),a=lt(ae(ye(n,t,Math.max(.035,e),s,.01),0,.04,0),ae(ye(n-.04,t-.04,.01,o,0),0,.06,Math.max(.035,e)/2+.002));return i.subtype!=="wall_mounted"&&a.add(ae(ye(n*.36,.02,.22,s,.008),0,0,0),ae(ye(.06,.06,.04,s,.008),0,.01,-.02)),a},tv_stand:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||nt.oak,{roughness:.76}),o=r.standard(nt.ivory,{roughness:.72}),a=r.standard(nt.cocoa,{roughness:.78}),l=i.subtype==="floating"?.12:.1,c=Math.max(2,Math.round(n/.55));return lt(...i.subtype==="floating"?[]:or(n,e,l,a,.08,.016),ae(ye(n,t-l-.03,e,s,.015),0,l,0),ae(ye(n+.02,.03,e+.02,o,.01),0,t-.03,0),...rs(n,t-l-.08,l+.02,e/2+.002,c,a))},sideboard:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||nt.oak,{roughness:.76}),o=r.standard(nt.ivory,{roughness:.7}),a=r.standard(nt.cocoa,{roughness:.8}),l=Math.max(2,Math.round(n/.45));return lt(...or(n,e,.14,a,.07,.016),ae(ye(n,t-.18,e,s,.015),0,.14,0),ae(ye(n+.02,.04,e+.02,o,.01),0,t-.04,0),...rs(n,t-.24,.17,e/2+.002,l,a))},rug:({width:n,depth:e,height:t},i,r)=>{let s=r.finish(i.color||"#dfd6c8","fabric");return i.subtype==="round"?lt(ae(It(Math.min(n,e)/2,Math.min(n,e)/2,Math.max(.012,t),s,36),0,0,0)):lt(ae(ye(n,Math.max(.012,t),e,s,.006),0,0,0))},floor_lamp:({width:n,height:e},t,i)=>{let r=i.standard(nt.brass,{roughness:.45,metalness:.4}),s=i.standard(t.color||nt.ivory,{roughness:.88,emissive:i.theme.id==="night"?"#ffe0b3":null,emissiveIntensity:.35}),o=Math.min(.24,n/2);return lt(ae(It(o*.75,o*.85,.025,r,24),0,0,0),ae(It(.014,.016,e-.34,r,12),0,.02,0),ae(It(o*.72,o,.34,s,24),0,e-.34,0))},bookshelf:({width:n,depth:e,height:t},i,r)=>{let s=r.finish(i.color||nt.oak,"wood"),o=lt(ae(ye(n,t,.025,s,.004),0,0,-e/2+.015),ae(ye(.032,t,e,s,.006),-n/2+.016,0,0),ae(ye(.032,t,e,s,.006),n/2-.016,0,0)),a=Math.max(3,Math.round(t/.38));for(let l=0;l<=a;l++)o.add(ae(ye(n,.03,e,s,.005),0,(t-.03)*(l/a),0));return o},double_bed:(n,e,t)=>Rp(n,e,t,!1),single_bed:(n,e,t)=>Rp(n,e,t,!0),nightstand:({width:n,depth:e,height:t},i,r)=>{let s=r.finish(i.color||nt.oak,"wood"),o=r.standard(nt.cocoa,{roughness:.8});if(i.subtype==="round"){let a=Math.min(n,e)/2;return lt(ae(It(a*.78,a*.78,t-.04,o,24),0,0,0),ae(It(a,a,.04,s,24),0,t-.04,0))}return lt(...or(n,e,.08,o,.05,.014),ae(ye(n,t-.08,e,s,.015),0,.08,0),ae(ye(n-.04,.007,.008,o,0),0,t*.55,e/2+.002))},wardrobe:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#eee9e0",{roughness:.84}),o=r.standard("#c9c2b6",{roughness:.85}),a=Math.max(2,Math.round(n/.55));return lt(ae(ye(n,t,e,s,.015),0,0,0),...rs(n,t-.06,.03,e/2+.002,a,o))},desk:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||nt.oak,{roughness:.75}),o=r.standard(nt.ink,{roughness:.65});return lt(ae(ye(n,.045,e,s,.014),0,t-.045,0),ae(ye(.36,t-.045,e-.08,s,.012),-n/2+.22,0,0),ae(ye(.04,t-.045,e-.1,o,.008),n/2-.08,0,0))},chair:(n,e,t)=>Wh(n,e,t),dining_chair:(n,e,t)=>Wh(n,e,t),dresser:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#ede8df",{roughness:.82}),o=r.standard("#c6bfb3",{roughness:.85}),a=lt(...or(n,e,.09,r.standard(nt.oak,{roughness:.78}),.06,.016),ae(ye(n,t-.09,e,s,.015),0,.09,0));for(let l=1;l<3;l++)a.add(ae(ye(n-.06,.008,.008,o,0),0,.09+(t-.09)/3*l,e/2+.002));return a},dining_table:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||nt.oak,{roughness:.72}),o=r.standard(nt.walnut,{roughness:.76});if(i.subtype==="round"){let a=Math.min(n,e)/2;return lt(ae(It(a*.2,a*.32,t-.045,o,24),0,0,0),ae(It(a,a,.045,s,32),0,t-.045,0))}return lt(ae(ye(n,.045,e,s,.018),0,t-.045,0),...or(n,e,t-.045,o,.09,.024))},dining_set:({width:n,depth:e,height:t},i,r)=>{let s=Math.min(1,e*.56),o=Xh.dining_table({width:n,depth:s,height:Math.min(.76,t)},i,r),a=lt(o),l=i.subtype==="6_seat"||n>=1.75?6:4,c=Math.ceil(l/2);for(let h=0;h<l;h++){let d=h<c?1:-1,u=h<c?h:h-c,f=h<c?c:l-c,g=Wh({width:.44,depth:.44,height:.8},{color:nt.oak},r);g.position.set(-n/2+n/f*(u+.5),0,d*(s/2+.16)),g.rotation.y=d>0?Math.PI:0,a.add(g)}return a},kitchen_cabinet:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#eae5dc",{roughness:.78}),o=r.standard("#f4f0e8",{roughness:.48}),a=r.standard(nt.cocoa,{roughness:.85}),l=r.standard("#c8c1b6",{roughness:.85}),c=Math.max(2,Math.round(n/.6)),h=lt(ae(ye(n-.06,.1,e-.08,a,.005),0,0,-.02),ae(ye(n,t-.14,e,s,.01),0,.1,0),ae(ye(n+.02,.04,e+.03,o,.008),0,t-.04,.005),...rs(n,t-.18,.12,e/2+.002,c,l));return i.subtype==="with_upper"&&h.add(ae(ye(n,.72,.34,s,.01),0,1.48,-e/2+.17),...rs(n,.68,1.5,-e/2+.342,c,l)),h},fridge:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#dcdbd7",{roughness:.42,metalness:.25}),o=r.standard("#9a9ca0",{roughness:.5}),a=lt(ae(ye(n,t,e,s,.024),0,0,0));return i.subtype==="double_door"||n>=.82?a.add(ae(ye(.008,t-.06,.008,o,0),0,.03,e/2+.002)):a.add(ae(ye(n-.04,.008,.008,o,0),0,t*.62,e/2+.002)),a},dishwasher:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#e3e0da",{roughness:.48,metalness:.15}),o=r.standard("#a8a6a0",{roughness:.5});return lt(ae(ye(n,t,e,s,.012),0,0,0),ae(ye(n-.06,.08,.012,o,.004),0,t-.12,e/2+.002))},stove:({width:n,depth:e,height:t},i,r)=>{let s=r.standard("#eae5dc",{roughness:.78}),o=r.standard(nt.ink,{roughness:.3}),a=r.standard("#5e6168",{roughness:.4});return lt(ae(ye(n,t-.03,e,s,.01),0,0,0),ae(ye(n-.04,.028,e-.06,o,.006),0,t-.028,0),ae(It(.11,.11,.008,a,20),-n*.22,t,-.05),ae(It(.11,.11,.008,a,20),n*.22,t,.05))},sink:({width:n,depth:e,height:t},i,r)=>{let s=r.standard("#eae5dc",{roughness:.78}),o=r.standard(nt.steel,{roughness:.35,metalness:.45}),a=r.standard("#8b8e94",{roughness:.3,metalness:.6});return lt(ae(ye(n,t-.03,e,s,.01),0,0,0),ae(ye(n+.02,.03,e+.02,r.standard("#f4f0e8",{roughness:.5}),.006),0,t-.03,0),ae(ye(n*.72,.02,e*.62,o,.006),0,t-.01,.03),ae(It(.015,.018,.24,a,12),0,t,-e*.32),ae(ye(.028,.028,.16,a,.008),0,t+.22,-e*.24))},toilet:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||nt.ceramic,{roughness:.35}),o=ae(It(n*.46,n*.34,t*.52,s,24),0,0,e*.14);o.scale.z=1.2;let a=ae(It(n*.48,n*.48,.03,s,24),0,t*.52,e*.14);return a.scale.z=1.2,lt(ae(ye(n*.94,t,e*.28,s,.03),0,0,-e*.34),o,a)},vanity:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||nt.oak,{roughness:.76}),o=r.standard(nt.ceramic,{roughness:.38}),a=r.standard(nt.brass,{roughness:.35,metalness:.5}),l=ae(It(Math.min(.38,n*.36),Math.min(.38,n*.36),.02,r.standard("#c6d5d6",{roughness:.15,metalness:.5}),28),0,t+.65,-e/2+.02);return l.rotation.x=Math.PI/2,lt(ae(ye(n,t*.55,e,s,.014),0,t*.4,0),ae(ye(n+.03,.04,e+.03,o,.01),0,t-.04,0),ae(It(.18,.14,.08,o,24),0,t,.02),ae(It(.014,.014,.2,a,12),0,t,-e*.32),l)},shower:({width:n,depth:e,height:t},i,r)=>{let s=r.standard("#e5e1d8",{roughness:.65}),o=r.glass(),a=r.frame(),l=r.standard(nt.brass,{roughness:.35,metalness:.55});return lt(ae(ye(n,.055,e,s,.012),0,0,0),ae(ye(.016,t-.06,e,o,0),-n/2+.01,.055,0),ae(ye(n,t-.06,.016,o,0),0,.055,e/2-.01),ae(ye(.024,.024,e,a,0),-n/2+.01,t-.01,0),ae(ye(n,.024,.024,a,0),0,t-.01,e/2-.01),ae(It(.014,.014,t*.62,l,12),0,t*.35,-e/2+.08),ae(It(.12,.12,.025,l,20),0,t*.96,-e/2+.28))},bathtub:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||nt.ceramic,{roughness:.32}),o=r.standard("#dce8ea",{roughness:.18});return lt(ae(ye(n,t,e,s,.1),0,0,0),ae(ye(n-.18,.02,e-.18,o,.04),0,t-.015,0))},washing_machine:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#f1efea",{roughness:.55}),o=r.standard("#4a4e56",{roughness:.3,metalness:.25}),a=ae(It(Math.min(n,t)*.28,Math.min(n,t)*.28,.04,o,24),0,t*.48,e/2+.005);return a.rotation.x=Math.PI/2,lt(ae(ye(n,t,e,s,.02),0,0,0),a)},dryer:(n,e,t)=>Xh.washing_machine(n,{...e,color:e.color||"#eae7e0"},t),air_conditioner:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#f5f3ef",{roughness:.55}),o=r.standard("#62656c",{roughness:.6});return i.subtype==="floor_standing"?lt(ae(ye(Math.min(.45,n),Math.max(1.65,t),Math.min(.42,e),s,.06),0,0,0),ae(ye(Math.min(.32,n*.7),.36,.015,o,.01),0,1.15,Math.min(.42,e)/2+.003)):lt(ae(ye(n,t,e,s,.04),0,0,0),ae(ye(n-.1,.03,.012,o,.004),0,.05,e/2+.002))},robot_vacuum:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(i.color||"#f0eee9",{roughness:.5}),o=r.standard(nt.ink,{roughness:.4});return lt(ae(ye(n*.9,t,e*.42,s,.03),0,0,-e*.26),ae(It(n*.42,n*.42,.09,s,24),0,0,e*.14),ae(It(.05,.05,.02,o,16),0,.09,e*.14))},curtain:({width:n,depth:e,height:t},i,r)=>{let s=r.standard(nt.walnut,{roughness:.6}),o=r.standard(i.color||"#ebe3d5",{roughness:.95}),a=r.standard("#ddd3c2",{roughness:.95}),l=lt(ae(ye(n+.24,.03,.035,s,.008),0,t-.03,0)),c=5;for(let h of[-1,1])for(let d=0;d<c;d++){let u=h*(n/2-d*.055);l.add(ae(It(.038,.046,t-.08,d%2?o:a,14),u,.04,d%2*.022))}return l},storage_cabinet:({width:n,depth:e,height:t},i,r)=>{let s=i.color||"#ede8df",o=Math.min(t,e)<=.1||i.subtype==="panel",a=o||i.material==="wood"?r.finish(s,"wood"):r.standard(s,{roughness:.72});if(o)return lt(ye(n,t,e,a,.005));let l=Math.min(16,Math.max(1,Math.round(n/.51))),c=new Qe(s).multiplyScalar(.38).getHexString(),h=r.standard("#"+c,{roughness:.88});if(r.lowQuality||l===1)return lt(ye(n,t,e,a,.008),...rs(n,t-.035,.015,e/2,l,h));let d=lt(ae(ye(n,t,e-.023,h,.005),0,0,-.0115));for(let u=0;u<l;u++)d.add(ae(ye(n/l-.006,t-.008,.023,a,.004),n*((u+.5)/l-.5),.004,e/2-.0115));return d},stairs:({width:n,depth:e,height:t},i,r)=>{let s=Math.max(4,Math.round(t/.18)),o=t/s,a=e/s,l=r.standard("#ded8ce",{roughness:.9}),c=r.standard(nt.oak,{roughness:.74}),h=new Ct;for(let d=0;d<s;d++){let u=e/2-a*(d+.5);h.add(ae(ye(n,o*(d+1)-.025,a,l,.002),0,0,u),ae(ye(n+.02,.028,a+.02,c,.006),0,o*(d+1)-.028,u))}return h}};function tS(n,e){let t=Nn(n.type)||n.type,i=$n(t),r={width:n.dimensions?.width??i?.dimensions.width??.8,depth:n.dimensions?.depth??i?.dimensions.depth??.6,height:n.dimensions?.height??i?.dimensions.height??.75},s=Xh[t],o=s?s(r,n,e):lt(ae(ye(r.width,r.height,r.depth,e.standard(n.color||nt.oat,{roughness:.88}),.02),0,0,0)),a=!!i?.flat;o.traverse(c=>{c.isMesh&&(c.castShadow=!a&&!c.material.transparent,c.receiveShadow=!0,c.userData={kind:"furniture",id:n.id,furnitureId:n.id,roomId:n.roomId,type:t})});let l=new Ct;if(l.add(o),!a&&(n.elevation??0)<.08){let c=eS(r.width,r.depth,e);c&&l.add(c)}return l.position.set(n.position[0],n.elevation??0,n.position[1]),l.rotation.y=bi.degToRad(n.rotation??0),l.userData={kind:"furniture",id:n.id,furnitureId:n.id,roomId:n.roomId,type:t,dimensions:r},l}function Lp(n,e){let t=new Ct,i=new Map;for(let r of n||[]){if(!Array.isArray(r.position))continue;let s=tS(r,e);t.add(s),i.set(r.id,s)}return{group:t,byId:i}}function nS(n=3e3){let e=Math.max(2e3,Math.min(6500,n));return e<=2700?"#ffc984":e<=3500?"#ffdfad":e<=4500?"#fff1d9":"#e6f0ff"}function Np(n,e,t,{lowQuality:i=!1}={}){let r=(t.minX+t.maxX)/2,s=(t.minZ+t.maxZ)/2,o=Math.max(6,t.maxX-t.minX,t.maxZ-t.minZ),a=new js(e.skyColor,e.groundColor,e.skyIntensity);n.add(a);let l=new Zr(e.keyColor,e.keyIntensity);l.position.set(r+o*.65,o*1.15,s+o*.55),l.target.position.set(r,0,s),l.castShadow=!0;let c=i?1024:2048;l.shadow.mapSize.set(c,c),l.shadow.camera.left=-o*.85,l.shadow.camera.right=o*.85,l.shadow.camera.top=o*.85,l.shadow.camera.bottom=-o*.85,l.shadow.camera.near=.5,l.shadow.camera.far=o*4,l.shadow.bias=-6e-4,l.shadow.normalBias=.035,l.shadow.radius=i?2:4,n.add(l,l.target);let h=new Zr(e.fillColor,e.fillIntensity);return h.position.set(r-o*.7,o*.75,s-o*.5),n.add(h),{sky:a,key:l,fill:h,applyTheme(d){a.color.set(d.skyColor),a.groundColor.set(d.groundColor),a.intensity=d.skyIntensity,l.color.set(d.keyColor),l.intensity=d.keyIntensity,h.color.set(d.fillColor),h.intensity=d.fillIntensity},followAzimuth(d,u=0){let f=o*.85;l.position.set(r+Math.sin(d+.55)*f,u+Math.max(9,o*1.05),s+Math.cos(d+.55)*f),l.target.position.set(r,u,s),l.target.updateMatrixWorld()}}}function iS(n,e){let t=bi.degToRad(n.rotation||0),i=Math.cos(t),r=-Math.sin(t),s=.6;for(let o=0;o<(e?.length||0);o++){let[a,l]=e[o],[c,h]=e[(o+1)%e.length],d=a-n.position[0],u=l-n.position[1],f=c-a,g=h-l,_=i*g-r*f;if(Math.abs(_)<1e-8)continue;let p=(d*r-u*i)/_;p>=0&&p<=1&&(s=Math.min(s,Math.abs((d*g-u*f)/_)-.1))}return Math.max(.1,s*2)}var zl=class{constructor(e,t,i){this.anchor=e,this.group=new Ct;let r=e.elevation??Math.max(1.85,t-.12);this.group.position.set(e.position[0],r,e.position[1]),this.group.rotation.y=bi.degToRad(e.rotation??0),this.bulbMat=new cn({color:"#f5efe2",emissive:"#ffe0a6",emissiveIntensity:0,roughness:.4});let s=e.subtype||"ceiling";if(s==="pendant"){let o=Math.max(.15,t-r),a=new mt(new ni(.008,.008,o,8),new cn({color:"#6b655d",roughness:.7}));a.position.y=o/2;let l=new mt(new $r(.18,20,14),this.bulbMat);l.scale.set(1.15,.78,1.15),this.group.add(a,l)}else if(s==="spots"||s==="spot"){let o=new mt(new ni(.065,.065,.055,16),new cn({color:"#393838",roughness:.52})),a=new mt(new ni(.046,.046,.058,16),this.bulbMat);this.group.add(o,a)}else if(s==="strip"){let o=e.length??iS(e,i?.polygon),a=new mt(new Xt(o,.025,.03),this.bulbMat);this.group.add(a)}else{let o=new mt(new ni(.17,.17,.035,24),this.bulbMat);this.group.add(o)}this.hit=new mt(new $r(.32,10,8),new Bn({visible:!1})),this.hit.userData={kind:"light",id:e.id,roomId:e.roomId,name:e.name},this.group.add(this.hit),this.pointLight=new to("#ffe2b0",0,5.5,1.6),this.pointLight.position.y=-.15,this.group.add(this.pointLight)}applyState(e={}){let t=!!e.on,i=Number.isFinite(e.brightness)?e.brightness:.8,r=e.color||nS(e.temp||3e3);this.bulbMat.color.set(t?"#fff7ea":"#aaa59d"),this.bulbMat.emissive.set(r),this.bulbMat.emissiveIntensity=t?.55+i*1.15:0,this.pointLight.color.set(r),this.pointLight.intensity=t?.4+i*2.1:0}};var ss=bi.degToRad,os=bi.clamp;function Dp(n){let e=new Set,t=new Set;n.traverse(i=>{if(i.geometry&&e.add(i.geometry),i.material){let r=Array.isArray(i.material)?i.material:[i.material];for(let s of r)t.add(s)}});for(let i of e)i.dispose?.();for(let i of t)i.dispose?.()}function Fp(n,e,t={}){let{theme:i,lowQuality:r=!1,viewMode:s,preserveDrawingBuffer:o=!1,editable:a=!1,onPick:l=()=>{},onMoveFurniture:c=()=>{},onLightToggle:h=()=>{},onFloorChange:d=()=>{},onProject:u}=t,f=typeof u=="function",g=new Dl({canvas:n,antialias:!r,alpha:f,powerPreference:r?"low-power":"high-performance",preserveDrawingBuffer:o}),_=r,p=!!a;g.setPixelRatio(_?1:Math.min(window.devicePixelRatio||1,2)),g.toneMapping=io,g.shadowMap.enabled=!0,g.shadowMap.type=er,g.shadowMap.autoUpdate=!1;let m=new Ds,x=new Yt(26,1,.2,200),v=Tn(e),b=i||v.theme||"natural",E=s||v.camera?.mode||"isometric",S=v.floors[0]?.id,w=null,y=null,T=null,C=null,N=new Ct;m.add(N);let F=new Map,k=new Map,D=new Map,R=null,L={az:0,el:0,dist:24,zoom:1,target:new U,pan:new U,goal:{az:32,el:48,dist:24,target:new U}},V=Math.max(1,n.clientWidth||800),j=Math.max(1,n.clientHeight||500),$=!0,Z=!1,Q=!document.hidden,we=0,Ee=0,Ke=3,ce=!0,Ue=null,q=!1;function ne(){return v.floors.find(H=>H.id===S)||v.floors[0]}function Me(){let H=E==="top";L.goal.az=H?0:v.camera.azimuth,L.goal.el=H?89:v.camera.elevation,L.zoom=H?1.08:v.camera.zoom,L.pan.set(0,0,0),L.az-=Math.round((L.az-L.goal.az)/360)*360,ze()}function qe(){Dp(N),T?.dispose(),C?.key.shadow.dispose()}function Pe(){let H=f&&!p,be=li[b]||li.natural;m.background=H?null:new Qe(be.background),x.fov=H?14:26,x.updateProjectionMatrix();let _e=be;H&&be.id==="natural"?_e={...be,skyColor:"#f1f6ff",skyIntensity:1.22,keyColor:"#fff4df",keyIntensity:2.04,fillIntensity:.59,exposure:1.07}:H&&be.id==="night"&&(_e={...be,skyColor:"#b0c5df",skyIntensity:.52,keyColor:"#becfe2",keyIntensity:.62,fillIntensity:.19,exposure:.97}),g.toneMappingExposure=_e.exposure,C.applyTheme(_e),ce=!0}function Ze(H,be){H.applyState(be),f&&!p&&(H.pointLight.intensity*=3)}function dt({keepCamera:H=!1}={}){Ie(),H||(S=v.floors[0]?.id,w=y=null,D.clear()),qe(),N.clear(),C&&(m.remove(C.sky,C.key,C.key.target,C.fill),C=null);let be=li[b]||li.natural;T=new Bl(b,v.materials,_),C=Np(m,be,v.bounds,{lowQuality:_}),Pe(),F=new Map,k=new Map;for(let _e=0;_e<v.floors.length;_e++){let Le=v.floors[_e],rt=new Ct;rt.position.y=Le.elevation;let vt=Cp(Le,T,{isGroundFloor:_e===0,interiorCutHeight:Le.interiorWallHeight??null}),Ut=Lp(Le.furniture,T);rt.add(vt.group,Ut.group);let nn=[];for(let Sn of Le.deviceAnchors||[]){if(Sn.kind!=="light")continue;let Ln=new zl(Sn,Le.height,Le.rooms.find(Wn=>Wn.id===Sn.roomId)),Ot=D.get(Sn.id);Ot&&Ze(Ln,Ot),rt.add(Ln.group),k.set(Sn.id,Ln),nn.push(Ln)}N.add(rt),F.set(Le.id,{floor:Le,group:rt,arch:vt,furn:Ut,floorLights:nn})}F.has(S)||(S=v.floors[0]?.id),R=new Ct,R.visible=!1,N.add(R),oe(),ie(),H?ze():Me(),Je(1,!0),ce=!0,P(3)}function ie(){let H=ne();if(H){for(let[be,_e]of F){_e.group.visible=_e.floor.elevation<=H.elevation+.001;for(let Le of _e.floorLights)Le.group.visible=be===H.id;_e.arch.setCutawayEnabled(E!=="top")}ce=!0}}function oe(){if(!R||(Dp(R),R.clear(),R.visible=!1,!y))return;let H=F.get(S);if(!H)return;let be=li[b]||li.natural,_e=new Vr({color:be.selectionColor});if(y.kind==="furniture"){let Le=H.furn.byId.get(y.id);if(!Le)return;let rt=Le.userData.dimensions||{width:.8,depth:.8,height:.7},vt=.08,Ut=new zs(new Xt(rt.width+vt,.04,rt.depth+vt)),nn=new Os(Ut,_e);nn.position.set(Le.position.x,H.floor.elevation+.03,Le.position.z),nn.rotation.y=Le.rotation.y,R.add(nn),R.visible=!0}else if(y.kind==="room"){let Le=H.floor.rooms.find(Ut=>Ut.id===y.id);if(!Le||Le.polygon.length<3)return;let rt=Le.polygon.map(([Ut,nn])=>new U(Ut,H.floor.elevation+.03,nn));rt.push(rt[0].clone());let vt=new Wt().setFromPoints(rt);R.add(new Gr(vt,_e)),R.visible=!0}}let he=new U,de=new U,pe=new U,Oe=new U;function We(H,be){let _e=ss(H),Le=ss(be);he.set(-Math.sin(_e)*Math.cos(Le),-Math.sin(Le),-Math.cos(_e)*Math.cos(Le)),de.set(Math.cos(_e),0,-Math.sin(_e)),pe.crossVectors(de,he)}function ze(){let H=ne();if(!H)return;let be=H.elevation,_e=H.height,Le=H.bounds,rt=f&&!p?.91:.76;if(w){let Ot=H.rooms.find(Wn=>Wn.id===w);Ot&&(Le=Ot.bounds,rt=.78)}let vt=new ti(new U(Le.minX-.35,be-.15,Le.minZ-.35),new U(Le.maxX+.35,be+_e*.9,Le.maxZ+.35)),Ut=vt.getCenter(new U);We(L.goal.az,L.goal.el);let nn=Math.tan(ss(x.fov/2))*rt,Sn=nn*x.aspect,Ln=2;for(let Ot=0;Ot<8;Ot++){Oe.set(Ot&1?vt.max.x:vt.min.x,Ot&2?vt.max.y:vt.min.y,Ot&4?vt.max.z:vt.min.z).sub(Ut);let Wn=Oe.dot(he);Ln=Math.max(Ln,Math.abs(Oe.dot(de))/Sn-Wn,Math.abs(Oe.dot(pe))/nn-Wn)}L.goal.dist=Ln*L.zoom,L.goal.target.copy(Ut).add(L.pan)}function Je(H,be=!1){let _e=be?1:1-Math.exp(-H*8),Le=L.goal,rt=Math.abs(Le.az-L.az)+Math.abs(Le.el-L.el)+Math.abs(Le.dist-L.dist)*2+L.target.distanceTo(Le.target)*4;L.az+=(Le.az-L.az)*_e,L.el+=(Le.el-L.el)*_e,L.dist+=(Le.dist-L.dist)*_e,L.target.lerp(Le.target,_e),We(L.az,L.el);let vt=Math.max(200,Math.ceil(L.dist/100)*200);x.far!==vt&&(x.far=vt,x.updateProjectionMatrix()),x.position.copy(L.target).addScaledVector(he,-L.dist),x.up.set(0,1,0),x.lookAt(L.target);let Ut=ss(L.az);if(E!=="top")for(let{arch:Sn}of F.values())Sn.setViewDirection(Math.sin(Ut),Math.cos(Ut),be,p?90:L.el);let nn=ne();return C?.followAzimuth(Ut,nn?.elevation||0),(be||rt<=.002)&&(Ue===null||Math.abs(Ue-L.az)>.01)&&(ce=!0),rt>.002}function P(H=2){q||(Ke=Math.max(Ke,H),Q&&!we&&(Ee=performance.now(),we=requestAnimationFrame(it)))}function ht(){if(!(q||Z)&&(ce&&(g.shadowMap.needsUpdate=!0,Ue=L.az,ce=!1),g.render(m,x),f)){let H=[];for(let be of F.get(S)?.floorLights||[])Oe.setFromMatrixPosition(be.group.matrixWorld).project(x),Math.abs(Oe.x)<=1&&Math.abs(Oe.y)<=1&&Math.abs(Oe.z)<=1&&H.push({id:be.anchor.id,x:(1+Oe.x)/2,y:(1-Oe.y)/2});u(H,L.az)}}function it(H){if(we=0,q||!Q)return;let be=Math.min(.05,Math.max(.001,(H-Ee)/1e3));Ee=H;let _e=Je(be,!1);for(let{arch:Le}of F.values()){let rt=Le.update(be);rt&&(_e=!0),rt==="stopped"&&(ce=!0)}(_e||Ke>0||ce)&&(ht(),Ke=Math.max(0,Ke-1)),Q&&(_e||Ke>0)&&(we=requestAnimationFrame(it))}function I(){if(q||Z)return;let H=n.getBoundingClientRect(),be=Math.round(H.width),_e=Math.round(H.height);(!be||!_e||be!==V||_e!==j)&&Ie(),!(!be||!_e)&&(ce=!0,V=be,j=_e,g.setPixelRatio(_?1:Math.min(window.devicePixelRatio||1,2)),g.setSize(be,_e,!1),x.aspect=be/_e,x.updateProjectionMatrix(),ze(),Je(1,!0),ht())}let M=new no,z=new fe,X=new xn(new U(0,1,0),0),K=new U,se=null,le=null,J=new Map,ee=null;function xe(){se=null,le&&(le.node.position.copy(le.original),le=null,oe(),ce=!0,P(2)),n.style.cursor="grab"}function Ie(){for(let H of J.keys())n.hasPointerCapture?.(H)&&n.releasePointerCapture(H);J.clear(),ee=null,xe()}function Se(H){J.has(H.pointerId)&&Ie()}function me(H){let be=n.getBoundingClientRect();z.set((H.clientX-be.left)/be.width*2-1,-((H.clientY-be.top)/be.height)*2+1),M.setFromCamera(z,x)}function He(H){me(H);let be=F.get(S);if(!be)return null;let _e=[...p?[]:be.floorLights.map(rt=>rt.hit),...be.furn.group.children,...be.arch.roomMeshes],Le=M.intersectObjects(_e,!0);for(let rt of Le)if(!rt.object.userData?.isContactShadow&&rt.object.userData?.kind)return rt.object.userData;return null}let $e=H=>{if(q||Z)return;if(J.size>=2){Ie();return}if(n.setPointerCapture?.(H.pointerId),J.set(H.pointerId,{x:H.clientX,y:H.clientY}),J.size===2){let[_e,Le]=[...J.values()];ee={dist:Math.hypot(Le.x-_e.x,Le.y-_e.y)||1,zoom:L.zoom},xe();return}if(p&&y?.kind==="furniture"&&H.button===0&&!H.shiftKey){let _e=He(H);if(_e?.kind==="furniture"&&_e.id===y.id){let Le=ne();if(X.constant=-(Le?.elevation||0),me(H),M.ray.intersectPlane(X,K)){let vt=F.get(S)?.furn.byId.get(y.id);if(vt){le={id:y.id,node:vt,original:vt.position.clone(),x:H.clientX,y:H.clientY,offsetX:vt.position.x-K.x,offsetZ:vt.position.z-K.z,moved:!1},n.style.cursor="move";return}}}}let be=H.button===1||H.button===2||H.shiftKey;se={x:H.clientX,y:H.clientY,az:L.goal.az,el:L.goal.el,panX:L.pan.x,panZ:L.pan.z,isPan:be,moved:!1}},et=H=>{if(!J.has(H.pointerId))return;if(J.set(H.pointerId,{x:H.clientX,y:H.clientY}),ee&&J.size>=2){let[Le,rt]=[...J.values()],vt=Math.hypot(rt.x-Le.x,rt.y-Le.y)||1;L.zoom=os(ee.zoom*(ee.dist/vt),.35,2.2),ze(),P();return}if(le){if(!le.moved&&Math.hypot(H.clientX-le.x,H.clientY-le.y)<=4)return;if(me(H),M.ray.intersectPlane(X,K)){let Le=Math.round((K.x+le.offsetX)*20)/20,rt=Math.round((K.z+le.offsetZ)*20)/20;le.node.position.x=Le,le.node.position.z=rt,le.moved=!0,oe(),ce=!0,P()}return}if(!se)return;let be=H.clientX-se.x,_e=H.clientY-se.y;if(!se.moved&&Math.hypot(be,_e)>4&&(se.moved=!0,n.style.cursor="grabbing"),!!se.moved){if(se.isPan||E==="top"){let Le=L.dist*Math.tan(ss(x.fov/2))*2/Math.max(1,j),rt=ss(L.az);L.pan.x=se.panX-(Math.cos(rt)*be+Math.sin(rt)*_e)*Le,L.pan.z=se.panZ-(-Math.sin(rt)*be+Math.cos(rt)*_e)*Le}else L.goal.az=se.az-be*.38,L.goal.el=os(se.el+_e*.3,10,88.5);ze(),P()}},B=H=>{if(!J.delete(H.pointerId))return;if(J.size<2&&(ee=null),le){let Le=le;le=null,n.style.cursor="grab",Le.moved&&!Le.node.position.equals(Le.original)&&c({id:Le.id,position:[Math.round(Le.node.position.x*100)/100,Math.round(Le.node.position.z*100)/100]});return}if(!se)return;let be=se.moved||se.isPan||Math.hypot(H.clientX-se.x,H.clientY-se.y)>4;if(se=null,n.style.cursor="grab",be)return;let _e=He(H);if(_e?.kind==="light"){h(_e.id);return}p&&(_e?.kind==="furniture"||_e?.kind==="room")?y={kind:_e.kind,id:_e.id}:y=null,oe(),l(_e),P()},ve=H=>{H.preventDefault(),L.zoom=os(L.zoom*Math.exp(H.deltaY*.0012),.35,2.2),ze(),P()},te=H=>H.preventDefault(),ge=()=>{Q=!q&&$&&!document.hidden&&!Z,Q?P(2):Ie()},Ae=()=>{let H=Q;ge(),!H&&Q&&I()},re=H=>{H.preventDefault(),Z=!0,ge(),qe()},Ve=()=>{Z=!1,ge(),dt({keepCamera:!0}),I(),P(3)};n.style.cursor="grab",n.addEventListener("pointerdown",$e),n.addEventListener("pointermove",et),n.addEventListener("pointerup",B),n.addEventListener("pointercancel",Ie),n.addEventListener("lostpointercapture",Se),n.addEventListener("webglcontextlost",re),n.addEventListener("webglcontextrestored",Ve),n.addEventListener("wheel",ve,{passive:!1}),n.addEventListener("contextmenu",te),typeof document<"u"&&document.addEventListener("visibilitychange",Ae);let Fe=null,_t=null;return typeof ResizeObserver<"u"&&(Fe=new ResizeObserver(()=>I()),Fe.observe(n)),typeof IntersectionObserver<"u"&&(_t=new IntersectionObserver(([H])=>{$=H.isIntersecting,Ae()}),_t.observe(n)),dt({keepCamera:!1}),I(),{get plan(){return v},get theme(){return b},get viewMode(){return E},get floorId(){return S},get selected(){return y},setPlan(H,{keepCamera:be=H.id===v.id}={}){v=Tn(H),dt({keepCamera:be}),I()},setTheme(H){!li[H]||H===b||(b=H,dt({keepCamera:!0}))},setLowQuality(H){_=!!H,g.setPixelRatio(_?1:Math.min(window.devicePixelRatio||1,2)),dt({keepCamera:!0})},setViewMode(H,{instant:be=!1}={}){Ie(),E=H==="top"?"top":"isometric",Me(),ie(),be?(Je(1,!0),ht()):P(4)},setFloor(H){!F.has(H)||H===S||(Ie(),L.pan.set(0,0,0),S=H,w=null,y=null,ie(),oe(),ze(),d(H),P(4))},focusRoom(H){Ie(),w=H||null,L.pan.set(0,0,0),ze(),P(4)},setSelected(H){le&&(H?.kind!=="furniture"||H.id!==le.id)&&Ie(),y=H,oe(),P(2)},setEditable(H){let be=p!==!!H;if(be&&Ie(),p=!!H,be&&f){Pe();for(let[_e,Le]of k)D.has(_e)&&Ze(Le,D.get(_e));ze(),Je(1,!0)}P(2),!p&&y?.kind==="furniture"&&(y=null,oe(),P(2))},setLightState(H,be){D.set(H,be);let _e=k.get(H);_e&&(Ze(_e,be),P(2))},resetView(){Ie(),w=null,Me(),P(4)},zoomBy(H){q||!Number.isFinite(H)||H<=0||(Ie(),L.zoom=os(L.zoom/H,.35,2.2),ze(),P())},setCamera({azimuth:H,elevation:be,zoom:_e}={},Le=!0){Number.isFinite(H)&&(L.goal.az=H),Number.isFinite(be)&&(L.goal.el=os(be,8,89.2)),Number.isFinite(_e)&&(L.zoom=os(_e,.35,2.2)),ze(),Le?(Je(1,!0),ht()):P(4)},renderSnapshot(H="image/png"){return Je(1,!0),ce=!0,ht(),n.toDataURL(H)},resize:I,dispose(){q||(q=!0,Ie(),Q=!1,we&&cancelAnimationFrame(we),Fe?.disconnect(),_t?.disconnect(),n.removeEventListener("pointerdown",$e),n.removeEventListener("pointermove",et),n.removeEventListener("pointerup",B),n.removeEventListener("pointercancel",Ie),n.removeEventListener("lostpointercapture",Se),n.removeEventListener("webglcontextlost",re),n.removeEventListener("webglcontextrestored",Ve),n.removeEventListener("wheel",ve),n.removeEventListener("contextmenu",te),typeof document<"u"&&document.removeEventListener("visibilitychange",Ae),qe(),g.dispose())}}}function ar(n,e){if(!n.floors?.length)throw new Error("Plan has no floors. Call add_floor first.");if(!e)return n.floors[0];let t=n.floors.find(i=>i.id===e);if(!t)throw new Error(`Unknown floorId "${e}". Available floors: ${n.floors.map(i=>i.id).join(", ")}`);return t}function un(n,e){for(let t=0;t<n.floors.length;t++){let i=n.floors[t];if(i.id===e)return{kind:"floor",floor:i,floorIndex:t,item:i};for(let[r,s]of[["rooms","room"],["walls","wall"],["openings","opening"],["furniture","furniture"],["deviceAnchors","deviceAnchor"]]){let o=i[r]||[],a=o.findIndex(l=>l.id===e);if(a!==-1)return{kind:s,floor:i,floorIndex:t,list:o,index:a,item:o[a]}}}return null}function as(n){return n.rooms||=[],n.walls||=[],n.openings||=[],n.furniture||=[],n.deviceAnchors||=[],n}function ls(n,e){let t=new Set([n.id]);for(let r of n.floors||[]){t.add(r.id);for(let s of["rooms","walls","openings","furniture","deviceAnchors"])for(let o of r[s]||[])t.add(o.id)}if(!t.has(e))return e;let i=2;for(;t.has(`${e}_${i}`);)i++;return`${e}_${i}`}function rS(n,e){if(!e||typeof e!="object"||typeof e.op!="string")throw new Error('Each operation must be an object with an "op" string.');switch(e.op){case"add_floor":{let t=e.id||ls(n,`floor_${(n.floors?.length||0)+1}`);if(un(n,t))throw new Error(`Floor id "${t}" already exists.`);let i={id:t,name:e.name||`Floor ${(n.floors?.length||0)+1}`,levelIndex:e.levelIndex??(n.floors?.length||0),height:e.height??2.8,...e.interiorWallHeight!=null?{interiorWallHeight:e.interiorWallHeight}:{},...e.haFloorId?{haFloorId:e.haFloorId}:{},rooms:[],walls:[],openings:[],furniture:[],deviceAnchors:[]};return n.floors.push(i),{op:e.op,objectId:t}}case"add_room":{let t=as(ar(n,e.floorId)),i=e.id||ls(n,e.type||"room");if(un(n,i))throw new Error(`Object id "${i}" already exists.`);let r=Array.isArray(e.polygon)?e.polygon:Array.isArray(e.rect)?Gi(e.rect):null;if(!r||r.length<3)throw new Error(`add_room "${i}" requires polygon (at least 3 [x,z] points) or rect [x,z,w,d].`);let s={id:i,name:e.name||i,type:e.type||"other",polygon:r,floorMaterial:e.floorMaterial||"light_oak",wallMaterial:e.wallMaterial||"warm_white",...e.ceilingHeight!=null?{ceilingHeight:e.ceilingHeight}:{},...e.openSides?{openSides:e.openSides}:{},...e.haAreaId?{haAreaId:e.haAreaId}:{},...e.aliases?{aliases:e.aliases}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.estimated!=null?{estimated:e.estimated}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.rooms.push(s),{op:e.op,floorId:t.id,objectId:i}}case"update_room":{let t=un(n,e.roomId||e.id);if(!t||t.kind!=="room")throw new Error(`Room "${e.roomId||e.id}" not found.`);let i=e.patch||e,r=t.item;for(let s of["name","type","floorMaterial","wallMaterial","ceilingHeight","openSides","haAreaId","aliases","confidence","estimated","uncertain","notes"])i[s]!==void 0&&(r[s]=i[s]);return Array.isArray(i.polygon)?r.polygon=i.polygon:Array.isArray(i.rect)&&(r.polygon=Gi(i.rect)),{op:e.op,floorId:t.floor.id,objectId:r.id}}case"expand_room":{let t=un(n,e.roomId||e.id);if(!t||t.kind!=="room")throw new Error(`Room "${e.roomId||e.id}" not found.`);let i=t.item,r=e.direction,s=Number(e.delta??e.amount);if(!["east","west","north","south"].includes(r)||!Number.isFinite(s))throw new Error("expand_room requires direction (east|west|north|south) and numeric delta (meters).");let o=Yn(i.polygon),a=.04,l=r==="east"?o.maxX:r==="west"?o.minX:r==="south"?o.maxZ:o.minZ,c=r==="east"||r==="west"?0:1,d=ue(l+(r==="east"||r==="south"?1:-1)*s),u=f=>{if(Math.abs(f[c]-l)<=a){let g=[...f];return g[c]=d,g}return f};if(i.polygon=i.polygon.map(u),e.adjustAdjacent!==!1){for(let f of t.floor.rooms){if(f.id===i.id)continue;let g=Yn(f.polygon);(c===0?Math.min(o.maxZ,g.maxZ)-Math.max(o.minZ,g.minZ)>.05:Math.min(o.maxX,g.maxX)-Math.max(o.minX,g.minX)>.05)&&(f.polygon=f.polygon.map(p=>{let m=p[1-c];if((c===0?m>=o.minZ-a&&m<=o.maxZ+a:m>=o.minX-a&&m<=o.maxX+a)&&Math.abs(p[c]-l)<=a){let v=[...p];return v[c]=d,v}return p}))}for(let f of t.floor.openings||[])Array.isArray(f.from)&&Array.isArray(f.to)&&Math.abs(f.from[c]-l)<=a&&Math.abs(f.to[c]-l)<=a&&(f.from=[...f.from],f.to=[...f.to],f.from[c]=d,f.to[c]=d,delete f.wallId,delete f.offset)}return{op:e.op,floorId:t.floor.id,objectId:i.id,direction:r,delta:s,newEdge:d}}case"add_wall":{let t=as(ar(n,e.floorId)),i=e.id||ls(n,"wall");if(un(n,i))throw new Error(`Wall id "${i}" already exists.`);if(!Array.isArray(e.start)||!Array.isArray(e.end))throw new Error(`add_wall "${i}" requires start [x,z] and end [x,z].`);let r={id:i,start:e.start,end:e.end,thickness:e.thickness??(e.kind==="exterior"?.2:e.kind==="load_bearing"?.24:.12),...e.height!=null?{height:e.height}:{},kind:e.kind||"partition",material:e.material||"warm_white",...e.rooms?{rooms:e.rooms}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.walls.push(r),{op:e.op,floorId:t.id,objectId:i}}case"update_wall":{let t=un(n,e.wallId||e.id),i=e.patch||e;if(t&&t.kind==="wall"){let s=t.item;for(let o of["start","end","thickness","height","kind","material","rooms","confidence","estimated","uncertain","notes"])i[o]!==void 0&&(s[o]=i[o]);return{op:e.op,floorId:t.floor.id,objectId:s.id}}let r=Tn(n);for(let s=0;s<r.floors.length;s++){let o=r.floors[s].walls.find(a=>a.id===(e.wallId||e.id));if(o){let a=as(n.floors[s]),l={id:o.id,start:i.start||o.start,end:i.end||o.end,thickness:i.thickness??o.thickness,height:i.height??o.height,kind:i.kind??o.kind,material:i.material??o.material,rooms:o.rooms,...i.confidence!=null?{confidence:i.confidence}:{},...i.uncertain!=null?{uncertain:i.uncertain}:{},...i.notes!=null?{notes:i.notes}:{}};return a.walls.push(l),{op:e.op,floorId:a.id,objectId:l.id}}}throw new Error(`Wall "${e.wallId||e.id}" not found.`)}case"add_door":case"add_window":case"add_opening":{let t=as(ar(n,e.floorId)),i=e.op==="add_door"?"door":e.op==="add_window"?"window":e.kind||"opening",r=e.id||ls(n,i);if(un(n,r))throw new Error(`Opening id "${r}" already exists.`);let s={id:r,kind:i,subtype:e.subtype||(i==="door"?"single":i==="window"?"standard":"open_passage"),...e.wallId?{wallId:e.wallId}:{},...e.offset!=null?{offset:e.offset}:{},...e.width!=null?{width:e.width}:{},...e.from?{from:e.from}:{},...e.to?{to:e.to}:{},...e.sillHeight!=null?{sillHeight:e.sillHeight}:{},...e.height!=null?{height:e.height}:{},...e.swing?{swing:e.swing}:{},...e.bayDepth!=null?{bayDepth:e.bayDepth}:{},...e.material?{material:e.material}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.estimated!=null?{estimated:e.estimated}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.openings.push(s),{op:e.op,floorId:t.id,objectId:r}}case"update_opening":{let t=un(n,e.openingId||e.id);if(!t||t.kind!=="opening")throw new Error(`Opening "${e.openingId||e.id}" not found.`);let i=e.patch||e,r=t.item;for(let s of["kind","subtype","wallId","offset","width","from","to","sillHeight","height","swing","bayDepth","material","confidence","estimated","uncertain","notes"])i[s]!==void 0&&(r[s]=i[s]);return{op:e.op,floorId:t.floor.id,objectId:r.id}}case"add_furniture":{let t=as(ar(n,e.floorId)),i=Nn(e.type)||e.type,r=$n(i),s=e.id||ls(n,i||"furniture");if(un(n,s))throw new Error(`Furniture id "${s}" already exists.`);if(!Array.isArray(e.position)||e.position.length!==2)throw new Error(`add_furniture "${s}" requires position: [x, z].`);let o={id:s,type:i,...e.subtype?{subtype:e.subtype}:r?.subtypes?.[0]?{subtype:r.subtypes[0]}:{},...e.name?{name:e.name}:{},...e.roomId?{roomId:e.roomId}:{},position:[ue(e.position[0]),ue(e.position[1])],...e.elevation!=null?{elevation:e.elevation}:{},rotation:e.rotation??0,dimensions:{width:e.dimensions?.width??e.width??r?.dimensions.width??.8,depth:e.dimensions?.depth??e.depth??r?.dimensions.depth??.6,height:e.dimensions?.height??e.height??r?.dimensions.height??.75},...e.material?{material:e.material}:{},...e.color?{color:e.color}:{},...e.deviceAnchorId?{deviceAnchorId:e.deviceAnchorId}:{},...e.tags?{tags:e.tags}:{},...e.confidence!=null?{confidence:e.confidence}:{},...e.estimated!=null?{estimated:e.estimated}:{},...e.uncertain!=null?{uncertain:e.uncertain}:{},...e.notes?{notes:e.notes}:{}};return t.furniture.push(o),{op:e.op,floorId:t.id,objectId:s}}case"move_furniture":{let t=un(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);if(Array.isArray(e.position)&&e.position.length===2)t.item.position=[ue(e.position[0]),ue(e.position[1])];else if(Array.isArray(e.delta)&&e.delta.length===2)t.item.position=[ue(t.item.position[0]+e.delta[0]),ue(t.item.position[1]+e.delta[1])];else throw new Error("move_furniture requires position [x,z] or delta [dx,dz].");return e.elevation!=null&&(t.item.elevation=e.elevation),e.roomId!==void 0&&(t.item.roomId=e.roomId),{op:e.op,floorId:t.floor.id,objectId:t.item.id,position:t.item.position}}case"resize_furniture":{let t=un(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);t.item.dimensions||={};let i=e.dimensions||e;for(let r of["width","depth","height"])Number.isFinite(i[r])&&(t.item.dimensions[r]=ue(i[r]));return{op:e.op,floorId:t.floor.id,objectId:t.item.id,dimensions:t.item.dimensions}}case"rotate_furniture":{let t=un(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);if(Number.isFinite(e.rotation))t.item.rotation=(e.rotation%360+360)%360;else if(Number.isFinite(e.delta))t.item.rotation=(((t.item.rotation||0)+e.delta)%360+360)%360;else throw new Error("rotate_furniture requires numeric rotation or delta (degrees).");return{op:e.op,floorId:t.floor.id,objectId:t.item.id,rotation:t.item.rotation}}case"update_furniture":{let t=un(n,e.furnitureId||e.id);if(!t||t.kind!=="furniture")throw new Error(`Furniture "${e.furnitureId||e.id}" not found.`);let i=e.patch||e;for(let r of["type","subtype","name","roomId","position","elevation","rotation","dimensions","material","color","deviceAnchorId","tags","confidence","estimated","uncertain","notes"])i[r]!==void 0&&(t.item[r]=i[r]);return{op:e.op,floorId:t.floor.id,objectId:t.item.id}}case"clear_furniture":{let t=0,i=e.floorId?[ar(n,e.floorId)]:n.floors;for(let r of i){let s=(r.furniture||[]).length;r.furniture=(r.furniture||[]).filter(o=>e.roomId&&o.roomId!==e.roomId?!0:e.decorativeOnly?!(au.has(o.type)||Array.isArray(o.tags)&&o.tags.includes("decorative")):!!(Array.isArray(e.types)&&e.types.length&&!e.types.includes(o.type))),t+=s-r.furniture.length}return{op:e.op,removedCount:t}}case"add_device_anchor":{let t=as(ar(n,e.floorId)),i=e.id||ls(n,`${e.roomId||"dev"}_${e.kind||"light"}`);if(un(n,i))throw new Error(`DeviceAnchor id "${i}" already exists.`);let r={id:i,name:e.name||i,kind:e.kind||"light",subtype:e.subtype||(e.kind==="light"?"ceiling":"standard"),roomId:e.roomId,position:e.position,...e.elevation!=null?{elevation:e.elevation}:{},...e.rotation!=null?{rotation:e.rotation}:{},...e.length!=null?{length:e.length}:{},...e.capabilities?{capabilities:e.capabilities}:{},...e.suggestedHaEntityId?{suggestedHaEntityId:e.suggestedHaEntityId}:{},...e.notes?{notes:e.notes}:{}};return t.deviceAnchors.push(r),{op:e.op,floorId:t.id,objectId:i}}case"set_floor_material":{if(!e.material)throw new Error("set_floor_material requires material id.");let t=0,i=e.floorId?[ar(n,e.floorId)]:n.floors;for(let r of i)for(let s of r.rooms||[])e.roomId&&s.id!==e.roomId||Array.isArray(e.roomTypes)&&e.roomTypes.length&&!e.roomTypes.includes(s.type)||(s.floorMaterial=e.material,t++);return{op:e.op,updatedRooms:t,material:e.material}}case"set_theme":return n.theme=e.theme,{op:e.op,theme:e.theme};case"calibrate_scale":{let t=Number(e.factor),i=e.description||"Manual scale calibration";if(!Number.isFinite(t)&&e.wallId&&Number.isFinite(e.realLengthMeters)){let s=Tn(n),o=null;for(let a of s.floors)if(o=a.walls.find(l=>l.id===e.wallId),o)break;if(!o||o.length<=.01)throw new Error(`Wall "${e.wallId}" not found for calibration.`);t=e.realLengthMeters/o.length,i=`Wall ${e.wallId} calibrated to ${e.realLengthMeters}m`}else!Number.isFinite(t)&&Number.isFinite(e.currentLengthMeters)&&Number.isFinite(e.realLengthMeters)&&(t=e.realLengthMeters/e.currentLengthMeters);if(!Number.isFinite(t)||t<=.05||t>20)throw new Error(`Invalid scale calibration factor: ${t}.`);let r=[0,0];for(let s of n.floors){for(let o of s.rooms||[])o.polygon=o.polygon.map(a=>Ei(a,t,r));for(let o of s.walls||[])o.start=Ei(o.start,t,r),o.end=Ei(o.end,t,r);for(let o of s.openings||[])Array.isArray(o.from)&&(o.from=Ei(o.from,t,r)),Array.isArray(o.to)&&(o.to=Ei(o.to,t,r)),Number.isFinite(o.offset)&&(o.offset=ue(o.offset*t)),Number.isFinite(o.width)&&(o.width=ue(o.width*t));for(let o of s.furniture||[])o.position=Ei(o.position,t,r);for(let o of s.deviceAnchors||[])o.position=Ei(o.position,t,r)}return n.metadata={...n.metadata||{},scaleCalibrated:!0,estimatedDimensions:!1,scaleReference:{description:i,...e.wallId?{wallId:e.wallId}:{},...Number.isFinite(e.realLengthMeters)?{measuredMeters:e.realLengthMeters}:{}}},{op:e.op,factor:ue(t,5)}}case"remove_object":{let t=e.objectId||e.id,i=un(n,t);if(!i)throw new Error(`Object "${t}" not found.`);if(i.kind==="floor"){if(n.floors.length<=1)throw new Error("Cannot remove the only floor in the plan.");n.floors.splice(i.floorIndex,1)}else i.list.splice(i.index,1);return{op:e.op,removedKind:i.kind,objectId:t}}default:throw new Error(`Unsupported operation "${e.op}".`)}}function Up(n,e,t={}){let{dryRun:i=!1,expectedRevision:r=null,strictValidation:s=!1}=t,o=n?.metadata?.revision??0;if(r!=null&&o!==r)return{ok:!1,error:{code:"REVISION_CONFLICT",message:`Expected revision ${r}, but current revision is ${o}.`,suggestion:"Fetch the latest plan with get_plan or get_plan_summary and retry with the updated revision."},currentRevision:o};if(!Array.isArray(e)||e.length===0)return{ok:!1,error:{code:"EMPTY_OPERATIONS",message:"operations must be a non-empty array.",suggestion:"Provide one or more modeling operations."}};let a=structuredClone(n),l=[];try{for(let h=0;h<e.length;h++)l.push(rS(a,e[h]))}catch(h){return{ok:!1,rolledBack:!0,failedOperationIndex:l.length,error:{code:"OPERATION_FAILED",message:h.message,suggestion:"Inspect the failing operation parameters and retry; no partial changes were applied."}}}let c=gn(a);return s&&!c.valid?{ok:!1,rolledBack:!0,error:{code:"VALIDATION_FAILED",message:`Transaction produced ${c.errorCount} validation error(s).`,suggestion:"Fix the reported validation issues or run with strictValidation: false on a draft and call repair_plan."},validation:c}:(i||(a.metadata={...a.metadata||{},revision:o+1,updatedAt:new Date().toISOString()}),{ok:!0,dryRun:i,revision:i?o:a.metadata.revision,appliedCount:l.length,results:l,plan:a,validation:c})}function Op(n,e={}){let t=structuredClone(n),i=[],r=e.snapTolerance??.03;t.schemaVersion||(t.schemaVersion="1.0",i.push({action:"set_schema_version",detail:`Set schemaVersion to "${"1.0"}".`})),t.units||(t.units="m",i.push({action:"set_units",detail:'Set units to "m".'})),t.id||(t.id="home",i.push({action:"set_id",detail:'Assigned default home id "home".'}));let s=new Set,o=(l,c)=>{let h=typeof l.id=="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/.test(l.id)?l.id:c;if(!s.has(h)){s.add(h),l.id!==h&&(i.push({action:"fix_id",from:l.id,to:h}),l.id=h);return}let d=2;for(;s.has(`${h}_${d}`);)d++;let u=`${h}_${d}`;s.add(u),i.push({action:"deduplicate_id",from:l.id,to:u}),l.id=u};for(let l=0;l<(t.floors||[]).length;l++){let c=t.floors[l];o(c,`floor_${l+1}`),(!Number.isFinite(c.height)||c.height<1.5||c.height>10)&&(c.height=2.8,i.push({action:"fix_floor_height",objectId:c.id,detail:"Reset invalid floor height to 2.8m."})),c.rooms=Array.isArray(c.rooms)?c.rooms:[],c.walls=Array.isArray(c.walls)?c.walls:[],c.openings=Array.isArray(c.openings)?c.openings:[],c.furniture=Array.isArray(c.furniture)?c.furniture:[],c.deviceAnchors=Array.isArray(c.deviceAnchors)?c.deviceAnchors:[];let h=[],d=[],u=(_,p)=>{for(let x of p)if(Math.abs(_-x)<=r)return x;let m=ue(_,3);return p.push(m),m};for(let _=0;_<c.rooms.length;_++){let p=c.rooms[_];if(o(p,`room_${_+1}`),p.name||(p.name=p.id,i.push({action:"set_room_name",objectId:p.id})),Array.isArray(p.polygon)&&p.polygon.length>=3){let m=JSON.stringify(p.polygon),v=ds(p.polygon).map(([E,S])=>[u(E,h),u(S,d)]),b=Mo(v);JSON.stringify(b)!==m&&(p.polygon=b,i.push({action:"normalize_polygon",objectId:p.id,detail:"Cleaned duplicate vertices, snapped micro-gaps (<=3cm), and normalized winding."}))}}for(let _=0;_<c.walls.length;_++)o(c.walls[_],`wall_${_+1}`);let f=Tn(t).floors[l];for(let _=0;_<c.openings.length;_++){let p=c.openings[_];o(p,`${p.kind||"opening"}_${_+1}`);let m=p.wallId?f.walls.find(x=>x.id===p.wallId):null;if(!m&&Array.isArray(p.from)&&Array.isArray(p.to)){let x=[(p.from[0]+p.to[0])/2,(p.from[1]+p.to[1])/2],v=null,b=.35;for(let E of f.walls){let S=En(x,E.start,E.end);S.distance<b&&(b=S.distance,v=E)}if(v){m=v;let E=En(p.from,v.start,v.end),S=En(p.to,v.start,v.end),w=Math.min(E.along,S.along),y=Math.max(E.along,S.along),T=(v.end[0]-v.start[0])/v.length,C=(v.end[1]-v.start[1])/v.length;p.wallId=v.id,p.offset=ue(Math.max(0,w)),p.width=ue(Math.max(.4,Math.min(v.length-p.offset,y-w||sn(p.from,p.to)))),p.from=[ue(v.start[0]+T*p.offset),ue(v.start[1]+C*p.offset)],p.to=[ue(v.start[0]+T*(p.offset+p.width)),ue(v.start[1]+C*(p.offset+p.width))],i.push({action:"snap_opening_to_wall",objectId:p.id,wallId:v.id})}}if(m){let x=p.sillHeight??(p.kind==="window"?.85:0),v=p.height??(p.kind==="window"?1.4:2.1);if(x+v>m.height){let b=ue(Math.max(.4,m.height-x-.05));p.height=b,i.push({action:"clamp_opening_height",objectId:p.id,height:b})}if(Number.isFinite(p.offset)&&Number.isFinite(p.width)&&p.offset+p.width>m.length){p.offset=ue(Math.max(0,Math.min(p.offset,m.length-.4))),p.width=ue(Math.max(.4,Math.min(p.width,m.length-p.offset)));let b=(m.end[0]-m.start[0])/m.length,E=(m.end[1]-m.start[1])/m.length;p.from=[ue(m.start[0]+b*p.offset),ue(m.start[1]+E*p.offset)],p.to=[ue(m.start[0]+b*(p.offset+p.width)),ue(m.start[1]+E*(p.offset+p.width))],i.push({action:"clamp_opening_width",objectId:p.id,offset:p.offset,width:p.width})}}}let g=new Map(c.rooms.map(_=>[_.id,_]));for(let _=0;_<c.furniture.length;_++){let p=c.furniture[_];if(o(p,`furn_${_+1}`),!Array.isArray(p.position))continue;let m=p.roomId?g.get(p.roomId):null;if(m||(m=c.rooms.find(x=>Ht(p.position,x.polygon,!0,.05)),m&&(p.roomId=m.id,i.push({action:"assign_furniture_room",objectId:p.id,roomId:m.id}))),!m&&c.rooms.length&&(m=c.rooms.reduce((x,v)=>sn(p.position,ci(v.polygon))<sn(p.position,ci(x.polygon))?v:x),p.roomId=m.id,i.push({action:"assign_nearest_room",objectId:p.id,roomId:m.id})),m&&!Ht(p.position,m.polygon,!0,.05)){let x=du(p.position,m.polygon,.25);i.push({action:"nudge_furniture_inside",objectId:p.id,from:p.position,to:x}),p.position=x}}for(let _=0;_<c.deviceAnchors.length;_++)o(c.deviceAnchors[_],`anchor_${_+1}`)}let a=gn(t);return{plan:t,repairs:i,repairCount:i.length,validation:a}}var Bp=50,Hl=class{constructor(e,{onChange:t=()=>{}}={}){this.plan=structuredClone(e),this.undoStack=[],this.redoStack=[],this.selected=null,this.onChange=t,this.validation=gn(this.plan)}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}setPlan(e,{resetHistory:t=!0,keepCamera:i=!1}={}){this.plan=structuredClone(e),t&&(this.undoStack=[],this.redoStack=[]),this.selected=null,this.validation=gn(this.plan),this._emit("load",i)}select(e){this.selected=e?{kind:e.kind,id:e.id}:null,this._emit("select")}dispatch(e){let t=Array.isArray(e)?e:[e],i=Up(this.plan,t,{strictValidation:!1});return i.ok&&(this.undoStack.push(structuredClone(this.plan)),this.undoStack.length>Bp&&this.undoStack.shift(),this.redoStack=[],this.plan=i.plan,this.validation=i.validation,this._emit("mutate")),i}renameRoom(e,t){return this.dispatch({op:"update_room",roomId:e,name:t})}setRoomMaterial(e,t){return this.dispatch({op:"set_floor_material",roomId:e,material:t})}setAllFloorMaterial(e){return this.dispatch({op:"set_floor_material",material:e})}moveFurniture(e,t){return this.dispatch({op:"move_furniture",furnitureId:e,position:t})}resizeFurniture(e,t){return this.dispatch({op:"resize_furniture",furnitureId:e,dimensions:t})}rotateFurniture(e,{rotation:t,delta:i}){return this.dispatch({op:"rotate_furniture",furnitureId:e,...t!=null?{rotation:t}:{delta:i}})}deleteSelected(){return this.selected?this.dispatch({op:"remove_object",objectId:this.selected.id}):{ok:!1,error:{code:"NO_SELECTION",message:"Nothing selected."}}}calibrateScale({wallId:e,realLengthMeters:t,factor:i}){return this.dispatch({op:"calibrate_scale",wallId:e,realLengthMeters:t,factor:i})}repair(){let e=structuredClone(this.plan),t=Op(this.plan);return t.repairCount>0&&(this.undoStack.push(e),this.undoStack.length>Bp&&this.undoStack.shift(),this.redoStack=[],this.plan=t.plan,this.validation=t.validation,this._emit("mutate")),t}undo(){return this.undoStack.length?(this.redoStack.push(structuredClone(this.plan)),this.plan=this.undoStack.pop(),this.validation=gn(this.plan),this._emit("undo"),!0):!1}redo(){return this.redoStack.length?(this.undoStack.push(structuredClone(this.plan)),this.plan=this.redoStack.pop(),this.validation=gn(this.plan),this._emit("redo"),!0):!1}findSelectedObject(){if(!this.selected)return null;for(let e of this.plan.floors||[])if(this.selected.kind==="room"){let t=(e.rooms||[]).find(i=>i.id===this.selected.id);if(t)return{kind:"room",floorId:e.id,object:t}}else if(this.selected.kind==="furniture"){let t=(e.furniture||[]).find(i=>i.id===this.selected.id);if(t)return{kind:"furniture",floorId:e.id,object:t}}return null}_emit(e,t=!1){this.selected&&!this.findSelectedObject()&&(this.selected=null),this.onChange({reason:e,keepCamera:t,plan:this.plan,selected:this.selected,validation:this.validation,canUndo:this.canUndo,canRedo:this.canRedo})}};function kp(n,e,t){let i={};for(let h of["fx","fz","fw","fd","fh","frot"]){let d=t.querySelector("#"+h),u=d.valueAsNumber;if(!Number.isFinite(u)||["fw","fd","fh"].includes(h)&&u<=0){d.focus(),d.setCustomValidity("\u8BF7\u8F93\u5165\u6709\u6548\u6570\u503C\uFF0C\u5C3A\u5BF8\u987B\u5927\u4E8E 0 / Enter a number and use positive dimensions."),d.reportValidity(),d.setCustomValidity("");return}i[h]=u}let{fx:r,fz:s,fw:o,fd:a,fh:l,frot:c}=i;return n.dispatch([{op:"move_furniture",furnitureId:e,position:[r,s]},{op:"resize_furniture",furnitureId:e,dimensions:{width:o,depth:a,height:l}},{op:"rotate_furniture",furnitureId:e,rotation:c}])}var $h={schemaVersion:"1.0",id:"southlight",name:"\u5357\u7A97",units:"m",theme:"natural",camera:{azimuth:24,elevation:49,mode:"isometric"},metadata:{source:"House Control | Southlight | fictional apartment",estimatedDimensions:!0},floors:[{id:"home",name:"\u4E00\u5C42",height:2.8,interiorWallHeight:2.3,rooms:[{id:"lounge",name:"\u5BA2\u5385",aliases:["Lounge"],type:"living_room",polygon:[[0,2.4],[5,2.4],[5,6.6],[0,6.6]],floorMaterial:"light_oak"},{id:"dining",name:"\u9910\u5385",aliases:["Dining"],type:"dining_room",polygon:[[2.5,0],[5,0],[5,2.4],[2.5,2.4]],floorMaterial:"light_oak"},{id:"kitchen",name:"\u53A8\u623F",aliases:["Kitchen"],type:"open_kitchen",polygon:[[0,0],[2.5,0],[2.5,2.4],[0,2.4]],floorMaterial:"terrazzo"},{id:"office",name:"\u4E66\u623F",aliases:["Study"],type:"study",polygon:[[7.1,0],[10,0],[10,2.4],[7.1,2.4]],floorMaterial:"oak"},{id:"sleep",name:"\u5367\u5BA4",aliases:["Bedroom"],type:"bedroom",polygon:[[5,3.5],[10,3.5],[10,6.6],[5,6.6]],floorMaterial:"oak",wallMaterial:"soft_greige"},{id:"bath",name:"\u536B\u6D74",aliases:["Bathroom"],type:"bathroom",polygon:[[5,0],[7.1,0],[7.1,2.4],[5,2.4]],floorMaterial:"stone",wallMaterial:"ceramic_tile"},{id:"foyer",name:"\u7384\u5173",aliases:["Entry"],type:"entryway",polygon:[[5,2.4],[10,2.4],[10,3.5],[5,3.5]],floorMaterial:"light_oak"},{id:"terrace",name:"\u9633\u53F0",aliases:["Balcony"],type:"balcony",polygon:[[0,6.6],[5,6.6],[5,7.8],[0,7.8]],floorMaterial:"decking"}],walls:[{id:"kitchen_dining",kind:"open",start:[2.5,0],end:[2.5,2.4]},{id:"kitchen_lounge",kind:"open",start:[0,2.4],end:[2.5,2.4]},{id:"dining_lounge",kind:"open",start:[2.5,2.4],end:[5,2.4]},{id:"foyer_lounge",kind:"open",start:[5,2.4],end:[5,3.5]},{id:"rail_west",kind:"railing",height:1.1,start:[0,6.6],end:[0,7.8]},{id:"rail_south",kind:"railing",height:1.1,start:[0,7.8],end:[5,7.8]},{id:"rail_east",kind:"railing",height:1.1,start:[5,7.8],end:[5,6.6]}],openings:[{id:"entry_door",kind:"door",subtype:"single",from:[10,2.5],to:[10,3.4],height:2.2},{id:"bath_door",kind:"door",subtype:"single",from:[5.62,2.4],to:[6.46,2.4],height:2.15},{id:"office_door",kind:"door",subtype:"sliding",from:[7.65,2.4],to:[9.5,2.4],height:2.2},{id:"sleep_door",kind:"door",subtype:"single",from:[6.03,3.5],to:[6.93,3.5],height:2.15},{id:"terrace_door",kind:"door",subtype:"balcony_sliding",from:[.42,6.6],to:[4.6,6.6],height:2.25},{id:"dining_window",kind:"window",subtype:"floor_to_ceiling",from:[2.73,0],to:[4.72,0],sillHeight:.12,height:2.38},{id:"kitchen_window",kind:"window",subtype:"standard",from:[0,.84],to:[0,2.13],sillHeight:1.1,height:1.25},{id:"bath_window",kind:"window",subtype:"fixed",from:[5.37,0],to:[6.18,0],sillHeight:1.52,height:.78},{id:"office_window",kind:"window",subtype:"standard",from:[7.71,0],to:[9.62,0],sillHeight:.83,height:1.62},{id:"sleep_window",kind:"window",subtype:"bay",from:[6.02,6.6],to:[8.54,6.6],sillHeight:.46,height:1.94,bayDepth:.46}],furniture:[{id:"woven",type:"rug",roomId:"lounge",position:[2.07,4.68],dimensions:{width:2.24,depth:2.82,height:.016},color:"#b8ae9e"},{id:"linen_sofa",type:"sofa",roomId:"lounge",position:[3.31,4.73],rotation:-90,color:"#ded7c8"},{id:"low_table",type:"coffee_table",subtype:"round",roomId:"lounge",position:[2.02,4.8],dimensions:{width:.85,depth:.85,height:.34},color:"#79543a"},{id:"reading_chair",type:"armchair",roomId:"lounge",position:[1.12,3.25],rotation:38,color:"#9a6244"},{id:"console",type:"tv_stand",subtype:"floating",roomId:"lounge",position:[.35,4.86],rotation:90,color:"#846247"},{id:"screen",type:"tv",roomId:"lounge",position:[.16,4.86],rotation:90,elevation:.82},{id:"table",type:"dining_set",subtype:"4_seat",roomId:"dining",position:[3.69,1.25],dimensions:{width:1.47,depth:1.68,height:.8}},{id:"cold",type:"fridge",roomId:"kitchen",position:[.49,.48],color:"#77746e"},{id:"worktop",type:"kitchen_cabinet",subtype:"with_upper",roomId:"kitchen",position:[1.69,.43],dimensions:{width:1.54,depth:.62,height:.88}},{id:"sink",type:"sink",roomId:"kitchen",position:[.43,1.36],rotation:90},{id:"hob",type:"stove",roomId:"kitchen",position:[.43,2.07],rotation:90,dimensions:{width:.59,depth:.59,height:.88}},{id:"workdesk",type:"desk",roomId:"office",position:[8.77,.5],dimensions:{width:1.87,depth:.68,height:.76}},{id:"desk_chair",type:"chair",roomId:"office",position:[8.69,1.2],rotation:180,color:"#47433d"},{id:"library",type:"bookshelf",roomId:"office",position:[7.37,1.07],rotation:90,dimensions:{width:1.81,depth:.34,height:2.13}},{id:"bed",type:"double_bed",roomId:"sleep",position:[8.82,5.05],rotation:-90,color:"#d7cfbe"},{id:"stand_left",type:"nightstand",roomId:"sleep",position:[9.63,3.86],rotation:-90},{id:"stand_right",type:"nightstand",roomId:"sleep",position:[9.63,6.24],rotation:-90},{id:"closet",type:"wardrobe",subtype:"sliding",roomId:"sleep",position:[5.39,5.06],rotation:90,dimensions:{width:2.78,depth:.6,height:2.3}},{id:"basin",type:"vanity",roomId:"bath",position:[5.34,1.42],rotation:90},{id:"wc",type:"toilet",roomId:"bath",position:[5.76,.44]},{id:"shower",type:"shower",roomId:"bath",position:[6.52,.61],rotation:180},{id:"bench",type:"sideboard",roomId:"terrace",position:[4.61,7.2],rotation:-90,dimensions:{width:.91,depth:.46,height:.47}}],deviceAnchors:[{id:"lounge.glow",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"lounge",position:[2.02,4.8],elevation:2.18},{id:"dining.glow",name:"\u9910\u684C\u540A\u706F",kind:"light",subtype:"pendant",roomId:"dining",position:[3.69,1.25],elevation:1.93},{id:"kitchen.spots",name:"\u53A8\u623F\u5C04\u706F",kind:"light",subtype:"spots",roomId:"kitchen",position:[1.34,1.39],elevation:2.68},{id:"office.glow",name:"\u4E66\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"office",position:[8.68,1.29],elevation:2.68},{id:"sleep.cove",name:"\u5E8A\u5934\u706F\u5E26",kind:"light",subtype:"strip",roomId:"sleep",position:[9.77,5.05],rotation:90,length:2.38,elevation:1.23},{id:"bath.spots",name:"\u536B\u6D74\u706F",kind:"light",subtype:"spots",roomId:"bath",position:[6.1,1.44],elevation:2.58},{id:"foyer.spots",name:"\u7384\u5173\u706F",kind:"light",subtype:"spots",roomId:"foyer",position:[8.31,2.95],elevation:2.61}]}]};var cs=$h.id,oS={"lounge.glow":"Lounge light","dining.glow":"Dining light","kitchen.spots":"Kitchen","office.glow":"Study light","sleep.cove":"Bedside","bath.spots":"Bathroom","foyer.spots":"Entry light"};function zp(n){let e=structuredClone($h);if(!n){e.name="Southlight";let[t]=e.floors;t.name="Main floor";for(let i of t.rooms){let r=i.name;i.name=i.aliases[0],i.aliases=[r]}for(let i of t.deviceAnchors)i.name=oS[i.id]}return e}var qh={schemaVersion:"1.0",id:"apt_50m2",name:"50\u33A1 \u4E00\u5BA4\u4E00\u5385 \xB7 Nordic 1BR Apartment",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:0},theme:"natural",camera:{azimuth:32,elevation:48,mode:"isometric"},floors:[{id:"floor_1",name:"\u4E00\u5C42",levelIndex:0,height:2.8,interiorWallHeight:2.4,rooms:[{id:"living_room",name:"\u5BA2\u5385",type:"living_room",polygon:[[0,0],[4.6,0],[4.6,4.8],[0,4.8]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Living Room","\u8D77\u5C45\u5BA4"]},{id:"balcony",name:"\u5357\u9633\u53F0",type:"balcony",polygon:[[0,4.8],[4.6,4.8],[4.6,6],[0,6]],floorMaterial:"decking",wallMaterial:"warm_white",aliases:["Balcony"]},{id:"master_bedroom",name:"\u4E3B\u5367",type:"master_bedroom",polygon:[[4.6,0],[8.4,0],[8.4,3.4],[4.6,3.4]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Master Bedroom","\u5367\u5BA4"]},{id:"kitchen",name:"\u53A8\u623F",type:"kitchen",polygon:[[4.6,3.4],[6.6,3.4],[6.6,6],[4.6,6]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Kitchen"]},{id:"bathroom",name:"\u536B\u751F\u95F4",type:"bathroom",polygon:[[6.6,3.4],[8.4,3.4],[8.4,6],[6.6,6]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Bathroom"]}],walls:[],openings:[{id:"door_entry",kind:"door",subtype:"single",from:[.7,0],to:[1.65,0],height:2.15,swing:"inward_right"},{id:"door_bedroom",kind:"door",subtype:"single",from:[4.6,2.2],to:[4.6,3.05],height:2.1,swing:"inward_left"},{id:"door_kitchen",kind:"door",subtype:"sliding",from:[4.6,3.65],to:[4.6,4.65],height:2.15},{id:"door_bathroom",kind:"door",subtype:"single",from:[6.6,3.7],to:[6.6,4.45],height:2.1,swing:"inward_right"},{id:"door_balcony",kind:"door",subtype:"balcony_sliding",from:[.8,4.8],to:[3.8,4.8],sillHeight:0,height:2.35},{id:"win_living_west",kind:"window",subtype:"standard",from:[0,1.4],to:[0,3.4],sillHeight:.85,height:1.45},{id:"win_bedroom_bay",kind:"window",subtype:"bay",from:[5.5,0],to:[7.5,0],sillHeight:.5,height:1.75,bayDepth:.5},{id:"win_bath_east",kind:"window",subtype:"fixed",from:[8.4,4.3],to:[8.4,5.1],sillHeight:1.35,height:.85}],furniture:[{id:"living_rug",type:"rug",roomId:"living_room",position:[2.2,3],rotation:0,dimensions:{width:2.5,depth:1.7,height:.018}},{id:"living_sofa",type:"sofa",roomId:"living_room",position:[.95,3],rotation:90,dimensions:{width:2.2,depth:.92,height:.82}},{id:"living_coffee_table",type:"coffee_table",subtype:"round",roomId:"living_room",position:[2.25,3],rotation:0,dimensions:{width:.88,depth:.88,height:.36}},{id:"living_tv_stand",type:"tv_stand",roomId:"living_room",position:[4.22,3],rotation:-90,dimensions:{width:1.85,depth:.42,height:.46}},{id:"living_tv",type:"tv",subtype:"wall_mounted",roomId:"living_room",position:[4.46,3],elevation:.95,rotation:-90,dimensions:{width:1.35,depth:.06,height:.78}},{id:"living_lamp",type:"floor_lamp",roomId:"living_room",position:[.55,1.55],rotation:0},{id:"living_dining",type:"dining_table",roomId:"living_room",position:[2.9,1],rotation:0,dimensions:{width:1.3,depth:.8,height:.75}},{id:"living_chair_1",type:"dining_chair",roomId:"living_room",position:[2.6,.45],rotation:0},{id:"living_chair_2",type:"dining_chair",roomId:"living_room",position:[3.2,1.55],rotation:180},{id:"living_ac",type:"air_conditioner",subtype:"wall_split",roomId:"living_room",position:[2.5,.16],elevation:2.2,rotation:0},{id:"balcony_washer",type:"washing_machine",roomId:"balcony",position:[4.15,5.4],rotation:-90},{id:"balcony_vacuum",type:"robot_vacuum",roomId:"balcony",position:[.48,5.4],rotation:90},{id:"bed_main",type:"double_bed",roomId:"master_bedroom",position:[6.5,1.65],rotation:0,dimensions:{width:1.65,depth:2.08,height:1}},{id:"bed_ns_l",type:"nightstand",roomId:"master_bedroom",position:[5.32,.85],rotation:0},{id:"bed_ns_r",type:"nightstand",roomId:"master_bedroom",position:[7.68,.85],rotation:0},{id:"bed_wardrobe",type:"wardrobe",roomId:"master_bedroom",position:[7.95,2.3],rotation:-90,dimensions:{width:1.8,depth:.58,height:2.25}},{id:"kitchen_cab",type:"kitchen_cabinet",subtype:"with_upper",roomId:"kitchen",position:[6.18,4.7],rotation:-90,dimensions:{width:2,depth:.6,height:.88}},{id:"kitchen_fridge",type:"fridge",roomId:"kitchen",position:[5.1,5.52],rotation:180,dimensions:{width:.68,depth:.66,height:1.88}},{id:"bath_vanity",type:"vanity",roomId:"bathroom",position:[7.45,3.72],rotation:0,dimensions:{width:.92,depth:.48,height:.84}},{id:"bath_toilet",type:"toilet",roomId:"bathroom",position:[7.96,4.65],rotation:-90},{id:"bath_shower",type:"shower",roomId:"bathroom",position:[7.82,5.42],rotation:180,dimensions:{width:.92,depth:.92,height:2.02}}],deviceAnchors:[{id:"living.ceiling",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[2.3,2.5],elevation:2.25,capabilities:["brightness","temp"]},{id:"bedroom.ceiling",name:"\u4E3B\u5367\u5438\u9876\u706F",kind:"light",subtype:"ceiling",roomId:"master_bedroom",position:[6.5,1.7],elevation:2.65,capabilities:["brightness","temp"]},{id:"kitchen.ceiling",name:"\u53A8\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"kitchen",position:[5.6,4.7],elevation:2.65,capabilities:["brightness"]},{id:"bath.ceiling",name:"\u536B\u751F\u95F4\u706F",kind:"light",subtype:"ceiling",roomId:"bathroom",position:[7.5,4.7],elevation:2.65,capabilities:["brightness"]}]}],metadata:{source:"fictional_benchmark_50m2",scaleCalibrated:!0,estimatedDimensions:!1,confidence:.98,uncertainItems:[],assumptions:["Fictional 50.4 m\xB2 Nordic minimalist 1-bedroom benchmark apartment."],revision:1}};var Yh={schemaVersion:"1.0",id:"apt_100m2",name:"100\u33A1 \u4E09\u5BA4\u4E24\u5385 \xB7 Minimalist 3BR Residence",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:0},theme:"natural",camera:{azimuth:30,elevation:48,mode:"isometric"},floors:[{id:"floor_1",name:"\u4E00\u5C42",levelIndex:0,height:2.8,interiorWallHeight:2.45,rooms:[{id:"entryway",name:"\u7384\u5173",type:"entryway",polygon:[[0,0],[2,0],[2,2.2],[0,2.2]],floorMaterial:"stone",wallMaterial:"warm_white",aliases:["Entryway","\u5165\u6237"]},{id:"kitchen",name:"\u53A8\u623F",type:"kitchen",polygon:[[2,0],[4.8,0],[4.8,2.2],[2,2.2]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Kitchen"]},{id:"dining_room",name:"\u9910\u5385",type:"dining_room",polygon:[[4.8,0],[8.2,0],[8.2,3],[4.8,3]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Dining Room"]},{id:"study",name:"\u4E66\u623F",type:"study",polygon:[[8.2,0],[11,0],[11,3],[8.2,3]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Study","Office"]},{id:"guest_bath",name:"\u5BA2\u536B",type:"bathroom",polygon:[[11,0],[12.5,0],[12.5,3],[11,3]],floorMaterial:"tile",wallMaterial:"ceramic_tile",aliases:["Guest Bathroom"]},{id:"living_room",name:"\u5BA2\u5385",type:"living_room",polygon:[[0,2.2],[4.8,2.2],[4.8,6.6],[0,6.6]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Living Room"]},{id:"hallway",name:"\u8FC7\u9053",type:"hallway",polygon:[[4.8,3],[8.2,3],[8.2,4.2],[4.8,4.2]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Hallway"]},{id:"second_bedroom",name:"\u6B21\u5367",type:"bedroom",polygon:[[4.8,4.2],[8.2,4.2],[8.2,8],[4.8,8]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Second Bedroom","Guest Bedroom"]},{id:"master_bedroom",name:"\u4E3B\u5367",type:"master_bedroom",polygon:[[8.2,3],[12.5,3],[12.5,6.4],[8.2,6.4]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Master Bedroom","\u4E3B\u4EBA\u623F"]},{id:"master_bath",name:"\u4E3B\u536B",type:"bathroom",polygon:[[8.2,6.4],[12.5,6.4],[12.5,8],[8.2,8]],floorMaterial:"marble",wallMaterial:"ceramic_tile",aliases:["Master Bathroom"]},{id:"balcony",name:"\u5357\u9633\u53F0",type:"balcony",polygon:[[0,6.6],[4.8,6.6],[4.8,8],[0,8]],floorMaterial:"decking",wallMaterial:"warm_white",aliases:["Balcony"]}],walls:[],openings:[{id:"door_entry",kind:"door",subtype:"single",from:[.55,0],to:[1.5,0],height:2.15,swing:"inward_right"},{id:"open_entry_living",kind:"opening",subtype:"open_passage",from:[.35,2.2],to:[1.75,2.2],height:2.35},{id:"door_kitchen",kind:"door",subtype:"sliding",from:[4.8,.5],to:[4.8,1.8],height:2.15},{id:"open_living_dining",kind:"opening",subtype:"open_passage",from:[4.8,2.25],to:[4.8,2.95],height:2.35},{id:"open_living_hall",kind:"opening",subtype:"open_passage",from:[4.8,3.1],to:[4.8,4.1],height:2.35},{id:"open_dining_hall",kind:"opening",subtype:"open_passage",from:[5.4,3],to:[7.6,3],height:2.35},{id:"door_study",kind:"door",subtype:"single",from:[8.2,1.9],to:[8.2,2.75],height:2.1,swing:"inward_left"},{id:"door_guest_bath",kind:"door",subtype:"single",from:[11,2],to:[11,2.75],height:2.1,swing:"inward_right"},{id:"door_second_bed",kind:"door",subtype:"single",from:[6,4.2],to:[6.85,4.2],height:2.1,swing:"inward_left"},{id:"door_master_bed",kind:"door",subtype:"single",from:[8.2,3.15],to:[8.2,4.05],height:2.1,swing:"inward_right"},{id:"door_master_bath",kind:"door",subtype:"single",from:[9,6.4],to:[9.8,6.4],height:2.1,swing:"inward_left"},{id:"door_balcony",kind:"door",subtype:"balcony_sliding",from:[.7,6.6],to:[4.1,6.6],sillHeight:0,height:2.35},{id:"win_kitchen",kind:"window",subtype:"standard",from:[2.7,0],to:[4.1,0],sillHeight:.95,height:1.25},{id:"win_study",kind:"window",subtype:"standard",from:[8.9,0],to:[10.4,0],sillHeight:.85,height:1.45},{id:"win_second_bed",kind:"window",subtype:"standard",from:[5.6,8],to:[7.5,8],sillHeight:.8,height:1.5},{id:"win_master_bay",kind:"window",subtype:"bay",from:[12.5,3.8],to:[12.5,5.7],sillHeight:.5,height:1.75,bayDepth:.52},{id:"win_living_west",kind:"window",subtype:"floor_to_ceiling",from:[0,3.4],to:[0,5.6],sillHeight:.15,height:2.3}],furniture:[{id:"entry_cabinet",type:"storage_cabinet",subtype:"shoe_cabinet",roomId:"entryway",position:[.3,1.15],rotation:90,dimensions:{width:1.2,depth:.4,height:2.1}},{id:"kitchen_base",type:"kitchen_cabinet",subtype:"with_upper",roomId:"kitchen",position:[3.4,.38],rotation:0,dimensions:{width:2.4,depth:.6,height:.88}},{id:"kitchen_stove",type:"stove",roomId:"kitchen",position:[2.6,1.82],rotation:180,dimensions:{width:.78,depth:.56,height:.88}},{id:"kitchen_fridge",type:"fridge",roomId:"kitchen",position:[4.3,1.78],rotation:180,dimensions:{width:.72,depth:.68,height:1.92}},{id:"dining_set_1",type:"dining_set",subtype:"6_seat",roomId:"dining_room",position:[6.5,1.45],rotation:0,dimensions:{width:1.75,depth:1.65,height:.82}},{id:"dining_sideboard",type:"sideboard",roomId:"dining_room",position:[6.5,.3],rotation:0,dimensions:{width:1.5,depth:.42,height:.8}},{id:"study_desk",type:"desk",roomId:"study",position:[9.6,.65],rotation:0,dimensions:{width:1.5,depth:.68,height:.75}},{id:"study_chair",type:"chair",roomId:"study",position:[9.6,1.25],rotation:180},{id:"study_bookshelf",type:"bookshelf",roomId:"study",position:[10.7,1.8],rotation:-90,dimensions:{width:1.4,depth:.34,height:1.95}},{id:"gbath_vanity",type:"vanity",roomId:"guest_bath",position:[11.75,.35],rotation:0,dimensions:{width:.9,depth:.46,height:.84}},{id:"gbath_toilet",type:"toilet",roomId:"guest_bath",position:[12.05,1.45],rotation:-90},{id:"gbath_shower",type:"shower",roomId:"guest_bath",position:[11.9,2.42],rotation:180,dimensions:{width:.9,depth:.9,height:2.02}},{id:"living_rug",type:"rug",roomId:"living_room",position:[2.4,4.6],rotation:0,dimensions:{width:2.8,depth:2,height:.018}},{id:"living_sofa",type:"sofa",subtype:"l_shaped",roomId:"living_room",position:[.95,4.65],rotation:90,dimensions:{width:2.6,depth:.95,height:.82}},{id:"living_coffee",type:"coffee_table",roomId:"living_room",position:[2.45,4.65],rotation:90,dimensions:{width:1.2,depth:.65,height:.38}},{id:"living_tv_stand",type:"tv_stand",roomId:"living_room",position:[4.4,5.1],rotation:-90,dimensions:{width:2.1,depth:.44,height:.46}},{id:"living_tv",type:"tv",subtype:"wall_mounted",roomId:"living_room",position:[4.66,5.1],elevation:.95,rotation:-90,dimensions:{width:1.5,depth:.07,height:.86}},{id:"living_lamp",type:"floor_lamp",roomId:"living_room",position:[.55,2.95],rotation:0},{id:"second_bed",type:"single_bed",roomId:"second_bedroom",position:[6.5,6.45],rotation:180,dimensions:{width:1.35,depth:2.05,height:.96}},{id:"second_ns",type:"nightstand",roomId:"second_bedroom",position:[7.55,7.25],rotation:180},{id:"second_wardrobe",type:"wardrobe",roomId:"second_bedroom",position:[5.22,6.1],rotation:90,dimensions:{width:1.8,depth:.58,height:2.25}},{id:"master_bed",type:"double_bed",roomId:"master_bedroom",position:[10.5,4.75],rotation:-90,dimensions:{width:1.85,depth:2.15,height:1.02}},{id:"master_ns_1",type:"nightstand",roomId:"master_bedroom",position:[11.35,3.45],rotation:-90},{id:"master_ns_2",type:"nightstand",roomId:"master_bedroom",position:[11.35,6],rotation:-90},{id:"master_wardrobe",type:"wardrobe",roomId:"master_bedroom",position:[9.65,3.38],rotation:0,dimensions:{width:2.2,depth:.6,height:2.28}},{id:"master_ac",type:"air_conditioner",subtype:"wall_split",roomId:"master_bedroom",position:[8.42,5.1],elevation:2.2,rotation:90},{id:"mbath_vanity",type:"vanity",subtype:"double",roomId:"master_bath",position:[10.65,6.72],rotation:0,dimensions:{width:1.3,depth:.48,height:.85}},{id:"mbath_toilet",type:"toilet",roomId:"master_bath",position:[8.75,7.55],rotation:180},{id:"mbath_tub",type:"bathtub",roomId:"master_bath",position:[11.4,7.52],rotation:0,dimensions:{width:1.65,depth:.76,height:.58}},{id:"balcony_washer",type:"washing_machine",roomId:"balcony",position:[.45,7.3],rotation:90},{id:"balcony_dryer",type:"dryer",roomId:"balcony",position:[4.35,7.3],rotation:-90}],deviceAnchors:[{id:"living.ceiling",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[2.4,4.6],elevation:2.25,capabilities:["brightness","temp"]},{id:"dining.pendant",name:"\u9910\u5385\u540A\u706F",kind:"light",subtype:"pendant",roomId:"dining_room",position:[6.5,1.45],elevation:2.1,capabilities:["brightness","temp"]},{id:"master.ceiling",name:"\u4E3B\u5367\u5438\u9876\u706F",kind:"light",subtype:"ceiling",roomId:"master_bedroom",position:[10.3,4.7],elevation:2.65,capabilities:["brightness","temp"]},{id:"study.ceiling",name:"\u4E66\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"study",position:[9.6,1.5],elevation:2.65,capabilities:["brightness"]},{id:"second.ceiling",name:"\u6B21\u5367\u706F",kind:"light",subtype:"ceiling",roomId:"second_bedroom",position:[6.5,6.1],elevation:2.65,capabilities:["brightness"]},{id:"kitchen.ceiling",name:"\u53A8\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"kitchen",position:[3.4,1.1],elevation:2.65,capabilities:["brightness"]}]}],metadata:{source:"fictional_benchmark_100m2",scaleCalibrated:!0,estimatedDimensions:!1,confidence:.98,uncertainItems:[],assumptions:["Fictional 100.0 m\xB2 3-bedroom 2-living-area benchmark residence."],revision:1}};var Zh={schemaVersion:"1.0",id:"apt_160m2",name:"160\u33A1 \u4E0D\u89C4\u5219\u5927\u5E73\u5C42 \xB7 Irregular Luxury Residence",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:0},theme:"natural",camera:{azimuth:34,elevation:46,mode:"isometric"},floors:[{id:"floor_1",name:"\u4E00\u5C42",levelIndex:0,height:3,interiorWallHeight:2.6,rooms:[{id:"entryway",name:"\u5165\u6237\u7384\u5173",type:"entryway",polygon:[[0,0],[3,0],[3,2.4],[0,2.4]],floorMaterial:"stone",wallMaterial:"warm_white"},{id:"open_kitchen",name:"\u5F00\u653E\u5F0F\u53A8\u623F",type:"open_kitchen",polygon:[[3,0],[7.4,0],[7.4,3.2],[3,3.2]],floorMaterial:"terrazzo",wallMaterial:"warm_white",openSides:[2]},{id:"laundry",name:"\u5BB6\u653F\u95F4",type:"laundry",polygon:[[7.4,0],[9.8,0],[9.8,3.2],[7.4,3.2]],floorMaterial:"tile",wallMaterial:"warm_white"},{id:"kids_room",name:"\u513F\u7AE5\u623F",type:"kids_room",polygon:[[9.8,0],[13.6,0],[13.6,4.2],[9.8,4.2]],floorMaterial:"pale_ash",wallMaterial:"warm_white"},{id:"guest_bath",name:"\u5BA2\u536B",type:"bathroom",polygon:[[13.6,0],[16,0],[16,4.2],[13.6,4.2]],floorMaterial:"tile",wallMaterial:"ceramic_tile"},{id:"living_room",name:"L\u578B\u5BA2\u9910\u5385",type:"living_room",polygon:[[0,2.4],[3,2.4],[3,3.2],[9.8,3.2],[9.8,6.2],[7.4,6.2],[7.4,8.2],[0,8.2]],floorMaterial:"light_oak",wallMaterial:"warm_white",aliases:["Living Room","\u5927\u5BA2\u5385"]},{id:"sunroom_study",name:"\u659C\u89D2\u9633\u5149\u4E66\u623F",type:"study",polygon:[[0,8.2],[3.8,8.2],[3.8,10.8],[1.4,10.8],[0,9.4]],floorMaterial:"oak",wallMaterial:"warm_white",notes:"Features a 45-degree non-orthogonal south-west chamfer window wall."},{id:"balcony",name:"\u89C2\u666F\u5927\u9633\u53F0",type:"balcony",polygon:[[3.8,8.2],[11.2,8.2],[11.2,10.2],[3.8,10.2]],floorMaterial:"decking",wallMaterial:"warm_white"},{id:"guest_bedroom",name:"\u6B21\u5367",type:"bedroom",polygon:[[7.4,6.2],[11.2,6.2],[11.2,8.2],[7.4,8.2]],floorMaterial:"light_oak",wallMaterial:"warm_white"},{id:"master_bedroom",name:"\u4E3B\u5367\u5957\u95F4",type:"master_bedroom",polygon:[[9.8,4.2],[16,4.2],[16,7.6],[11.2,7.6],[11.2,6.2],[9.8,6.2]],floorMaterial:"walnut",wallMaterial:"warm_white"},{id:"cloakroom",name:"\u8863\u5E3D\u95F4",type:"cloakroom",polygon:[[11.2,7.6],[13.4,7.6],[13.4,10.2],[11.2,10.2]],floorMaterial:"walnut",wallMaterial:"warm_white"},{id:"master_bath",name:"\u4E3B\u536B",type:"bathroom",polygon:[[13.4,7.6],[16,7.6],[16,10.2],[13.4,10.2]],floorMaterial:"marble",wallMaterial:"ceramic_tile"}],walls:[{id:"wall_entry_screen",start:[2.2,2.4],end:[2.2,4.1],thickness:.12,height:2.4,kind:"partition",material:"oak_slat",notes:"Freestanding oak slat privacy partition between entryway and living zone."}],openings:[{id:"door_entry",kind:"door",subtype:"double",from:[.8,0],to:[2.2,0],height:2.25},{id:"open_entry",kind:"opening",subtype:"open_passage",from:[.4,2.4],to:[2,2.4],height:2.5},{id:"door_laundry",kind:"door",subtype:"sliding",from:[8.1,3.2],to:[9.1,3.2],height:2.15},{id:"door_kids",kind:"door",subtype:"single",from:[9.8,3.28],to:[9.8,4.12],height:2.15,swing:"inward_left"},{id:"door_gbath",kind:"door",subtype:"single",from:[13.6,2.9],to:[13.6,3.7],height:2.15,swing:"inward_right"},{id:"door_sunroom",kind:"door",subtype:"french",from:[1.1,8.2],to:[2.7,8.2],height:2.35},{id:"door_balcony",kind:"door",subtype:"balcony_sliding",from:[4.1,8.2],to:[7.1,8.2],sillHeight:0,height:2.5},{id:"door_guest_bed",kind:"door",subtype:"single",from:[8.2,6.2],to:[9.05,6.2],height:2.15,swing:"inward_left"},{id:"door_master",kind:"door",subtype:"single",from:[9.8,4.55],to:[9.8,5.45],height:2.2,swing:"inward_right"},{id:"open_cloak",kind:"opening",subtype:"open_passage",from:[11.8,7.6],to:[12.9,7.6],height:2.4},{id:"door_mbath",kind:"door",subtype:"sliding",from:[14.1,7.6],to:[15.1,7.6],height:2.2},{id:"win_kitchen",kind:"window",subtype:"standard",from:[4.2,0],to:[6.4,0],sillHeight:.95,height:1.35},{id:"win_kids",kind:"window",subtype:"bay",from:[10.8,0],to:[12.7,0],sillHeight:.5,height:1.8,bayDepth:.55},{id:"win_living_west",kind:"window",subtype:"floor_to_ceiling",from:[0,4],to:[0,7.2],sillHeight:.12,height:2.55},{id:"win_sunroom_angled",kind:"window",subtype:"floor_to_ceiling",from:[.2,9.6],to:[1.2,10.6],sillHeight:.2,height:2.4},{id:"win_master_east",kind:"window",subtype:"floor_to_ceiling",from:[16,4.6],to:[16,7],sillHeight:.15,height:2.5}],furniture:[{id:"entry_shoe",type:"storage_cabinet",subtype:"shoe_cabinet",roomId:"entryway",position:[.32,1.2],rotation:90,dimensions:{width:1.6,depth:.42,height:2.2}},{id:"k_cab",type:"kitchen_cabinet",subtype:"with_upper",roomId:"open_kitchen",position:[5.2,.36],rotation:0,dimensions:{width:3.6,depth:.62,height:.88}},{id:"k_island",type:"kitchen_cabinet",subtype:"island",roomId:"open_kitchen",position:[5.2,2.25],rotation:0,dimensions:{width:2.4,depth:.85,height:.9}},{id:"k_fridge",type:"fridge",subtype:"double_door",roomId:"open_kitchen",position:[3.45,.45],rotation:0,dimensions:{width:.88,depth:.72,height:1.95}},{id:"k_dishwasher",type:"dishwasher",roomId:"open_kitchen",position:[6.95,1.4],rotation:-90},{id:"laundry_washer",type:"washing_machine",roomId:"laundry",position:[8.1,.42],rotation:0},{id:"laundry_dryer",type:"dryer",roomId:"laundry",position:[8.85,.42],rotation:0},{id:"laundry_vac",type:"robot_vacuum",roomId:"laundry",position:[9.45,2.75],rotation:-90},{id:"dining_table_main",type:"dining_set",subtype:"6_seat",roomId:"living_room",position:[7.2,4.6],rotation:0,dimensions:{width:2,depth:1.75,height:.82}},{id:"living_rug",type:"rug",roomId:"living_room",position:[3.5,5.75],rotation:0,dimensions:{width:3.4,depth:2.4,height:.018}},{id:"living_sofa",type:"sofa",subtype:"l_shaped",roomId:"living_room",position:[1.4,5.75],rotation:90,dimensions:{width:3,depth:1,height:.84}},{id:"living_armchair",type:"armchair",roomId:"living_room",position:[3.6,3.95],rotation:0},{id:"living_coffee",type:"coffee_table",roomId:"living_room",position:[3.4,5.8],rotation:90,dimensions:{width:1.35,depth:.75,height:.36}},{id:"living_tv_stand",type:"tv_stand",roomId:"living_room",position:[6.95,6.2],rotation:-90,dimensions:{width:2.4,depth:.45,height:.46}},{id:"living_tv",type:"tv",subtype:"wall_mounted",roomId:"living_room",position:[7.24,6.2],elevation:1,rotation:-90,dimensions:{width:1.65,depth:.07,height:.94}},{id:"living_lamp",type:"floor_lamp",roomId:"living_room",position:[.7,3.85],rotation:0},{id:"sun_desk",type:"desk",roomId:"sunroom_study",position:[2.2,9.55],rotation:-45,dimensions:{width:1.5,depth:.7,height:.75}},{id:"sun_chair",type:"chair",roomId:"sunroom_study",position:[2.75,9.05],rotation:135},{id:"sun_shelf",type:"bookshelf",roomId:"sunroom_study",position:[3.48,9.45],rotation:-90,dimensions:{width:1.6,depth:.34,height:2}},{id:"kids_bed",type:"single_bed",roomId:"kids_room",position:[11.6,1.5],rotation:0,dimensions:{width:1.25,depth:2,height:.95}},{id:"kids_desk",type:"desk",roomId:"kids_room",position:[12.95,2.55],rotation:-90,dimensions:{width:1.2,depth:.6,height:.74}},{id:"kids_wardrobe",type:"wardrobe",roomId:"kids_room",position:[10.18,1.35],rotation:90,dimensions:{width:1.5,depth:.56,height:2.2}},{id:"gbath_vanity",type:"vanity",roomId:"guest_bath",position:[14.8,.36],rotation:0,dimensions:{width:1.1,depth:.48,height:.85}},{id:"gbath_toilet",type:"toilet",roomId:"guest_bath",position:[15.5,1.65],rotation:-90},{id:"gbath_shower",type:"shower",roomId:"guest_bath",position:[15.35,3.1],rotation:180,dimensions:{width:1,depth:1,height:2.05}},{id:"guest_bed",type:"single_bed",roomId:"guest_bedroom",position:[9.6,7.2],rotation:-90,dimensions:{width:1.35,depth:2,height:.96}},{id:"master_bed",type:"double_bed",subtype:"king",roomId:"master_bedroom",position:[13.5,5.55],rotation:0,dimensions:{width:2,depth:2.18,height:1.05}},{id:"master_ns_l",type:"nightstand",roomId:"master_bedroom",position:[12.15,4.72],rotation:0},{id:"master_ns_r",type:"nightstand",roomId:"master_bedroom",position:[14.85,4.72],rotation:0},{id:"master_dresser",type:"dresser",roomId:"master_bedroom",position:[10.45,5.1],rotation:90,dimensions:{width:1.3,depth:.45,height:.82}},{id:"master_ac",type:"air_conditioner",subtype:"wall_split",roomId:"master_bedroom",position:[13.5,4.38],elevation:2.35,rotation:0},{id:"cloak_w1",type:"wardrobe",roomId:"cloakroom",position:[11.55,8.95],rotation:90,dimensions:{width:2.1,depth:.56,height:2.4}},{id:"cloak_w2",type:"wardrobe",roomId:"cloakroom",position:[13.05,8.95],rotation:-90,dimensions:{width:2.1,depth:.56,height:2.4}},{id:"mbath_vanity",type:"vanity",subtype:"double",roomId:"master_bath",position:[13.78,8.95],rotation:90,dimensions:{width:1.5,depth:.5,height:.85}},{id:"mbath_tub",type:"bathtub",roomId:"master_bath",position:[15.35,8.95],rotation:-90,dimensions:{width:1.7,depth:.8,height:.58}},{id:"mbath_toilet",type:"toilet",roomId:"master_bath",position:[14.7,9.78],rotation:180}],deviceAnchors:[{id:"living.main",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[3.5,5.75],elevation:2.35,capabilities:["brightness","temp"]},{id:"dining.pendant",name:"\u9910\u684C\u540A\u706F",kind:"light",subtype:"pendant",roomId:"living_room",position:[7.2,4.6],elevation:2.2,capabilities:["brightness","temp"]},{id:"kitchen.spots",name:"\u53A8\u623F\u5C04\u706F",kind:"light",subtype:"spots",roomId:"open_kitchen",position:[5.2,1.6],elevation:2.85,capabilities:["brightness"]},{id:"master.ceiling",name:"\u4E3B\u5367\u4E3B\u706F",kind:"light",subtype:"ceiling",roomId:"master_bedroom",position:[13.5,5.6],elevation:2.85,capabilities:["brightness","temp"]},{id:"sunroom.pendant",name:"\u4E66\u623F\u540A\u706F",kind:"light",subtype:"pendant",roomId:"sunroom_study",position:[2.1,9.4],elevation:2.35,capabilities:["brightness","temp"]},{id:"kids.ceiling",name:"\u513F\u7AE5\u623F\u5438\u9876\u706F",kind:"light",subtype:"ceiling",roomId:"kids_room",position:[11.7,1.9],elevation:2.85,capabilities:["brightness"]}]}],metadata:{source:"fictional_benchmark_160m2",scaleCalibrated:!0,estimatedDimensions:!1,confidence:.97,uncertainItems:[{objectId:"wall_entry_screen",path:"$.floors[0].walls[0]",message:"\u7384\u5173\u9694\u65AD\u9AD8\u5EA6\u6309 2.4m \u4F30\u7B97\uFF0C\u53EF\u6309\u5B9E\u9645\u5B9A\u5236\u9AD8\u5EA6\u5FAE\u8C03\u3002",confidence:.85}],assumptions:["Fictional ~160 m\xB2 irregular multi-room residence with L-shaped living room, open kitchen, freestanding partition, and 45-degree chamfered sunroom."],revision:1}};var NA="template:"+cs,yo=[{id:cs,zh:"\u5357\u7A97 \xB7 72\u33A1",en:"Southlight \xB7 72 m\xB2",create:zp},{id:qh.id,zh:"50\u33A1 \u4E00\u5BA4\u4E00\u5385",en:"50 m\xB2 \xB7 One bedroom",create:()=>structuredClone(qh)},{id:Yh.id,zh:"100\u33A1 \u4E09\u5BA4\u4E24\u5385",en:"100 m\xB2 \xB7 Three bedrooms",create:()=>structuredClone(Yh)},{id:Zh.id,zh:"160\u33A1 \u4E0D\u89C4\u5219\u6237\u578B",en:"160 m\xB2 \xB7 Irregular plan",create:()=>structuredClone(Zh)}];function Jh(n,e){let t=yo.find(i=>i.id===n);if(!t)throw Error("Unknown sample: "+n);return t.create(e)}async function Hp(){let n=new URLSearchParams(location.search),e=n.get("plan")||cs,t=us.includes(n.get("theme"))?n.get("theme"):"natural",i=n.get("view")==="top"?"top":"isometric",r=n.get("lowQuality")==="1",s=document.getElementById("stage"),o=document.getElementById("sampleSelect"),a=document.getElementById("floorSelect"),l=document.getElementById("roomChips"),c=document.getElementById("inspector"),h=document.getElementById("validationPanel"),d=document.getElementById("statsPanel"),u=document.getElementById("fileInput"),f=document.getElementById("undoBtn"),g=document.getElementById("redoBtn"),_=document.getElementById("repairBtn"),p=document.getElementById("viewIsoBtn"),m=document.getElementById("viewTopBtn"),x=document.getElementById("lowQBtn"),v=document.getElementById("webglFallback"),b=/^zh/i.test(navigator.language);for(let R of yo)o.add(new Option(b?R.zh:R.en,R.id));o.value=yo.some(R=>R.id===e)?e:cs;let E=Jh(o.value,b),S=null,w=t,y=i,T=r;document.body.dataset.theme=w;let C=new Hl(E,{onChange:({reason:R,plan:L,selected:V})=>{S&&(R==="mutate"||R==="undo"||R==="redo"||R==="load")&&S.setPlan(L,{keepCamera:R!=="load"}),S&&S.setSelected(V),k()}});try{S=Fp(s,C.plan,{theme:w,viewMode:y,lowQuality:T,preserveDrawingBuffer:!0,editable:!0,onPick:R=>{R?.kind==="room"||R?.kind==="furniture"?C.select({kind:R.kind,id:R.id}):C.select(null)},onMoveFurniture:({id:R,position:L})=>{C.moveFurniture(R,L)},onFloorChange:()=>C.select(null)})}catch(R){console.warn("WebGL unavailable:",R),v&&(v.hidden=!1)}function N(R){w=R,document.body.dataset.theme=R,S?.setTheme(R),document.querySelectorAll("[data-theme-btn]").forEach(L=>{L.classList.toggle("active",L.dataset.themeBtn===R)})}function F(R,L=!1){y=R,S?.setViewMode(R,{instant:L}),p.classList.toggle("active",R==="isometric"),m.classList.toggle("active",R==="top")}function k(){let R=C.plan,L=C.validation,V=L.normalized;f.disabled=!C.canUndo,g.disabled=!C.canRedo,x.classList.toggle("active",T),a.replaceChildren();for(let ce of R.floors||[])a.add(new Option(ce.name||ce.id,ce.id));a.hidden=(R.floors||[]).length<2,S?.floorId&&(a.value=S.floorId);let j=(V?.floors||R.floors||[]).find(ce=>ce.id===(S?.floorId||R.floors[0]?.id))||R.floors[0];l.replaceChildren();let $=document.createElement("button");$.className="btn",$.textContent="\u5168\u90E8 All",$.onclick=()=>{S?.focusRoom(null),C.select(null)},l.append($);for(let ce of j?.rooms||[]){let Ue=document.createElement("button");Ue.className="btn"+(C.selected?.kind==="room"&&C.selected.id===ce.id?" active":""),Ue.textContent=ce.name,Ue.onclick=()=>{S?.focusRoom(ce.id),C.select({kind:"room",id:ce.id})},l.append(Ue)}let Z=L.stats||{rooms:0,walls:0,furniture:0,totalAreaM2:0,sharedWalls:0,openings:0};d.innerHTML=`
      <div class="stat"><b>${Z.totalAreaM2}\u33A1</b><span>\u603B\u9762\u79EF Area</span></div>
      <div class="stat"><b>${Z.rooms}</b><span>\u623F\u95F4 Rooms</span></div>
      <div class="stat"><b>${Z.furniture}</b><span>\u5BB6\u5177 Items</span></div>
      <div class="stat"><b>${Z.walls}</b><span>\u5899\u4F53 Walls</span></div>
      <div class="stat"><b>${Z.sharedWalls}</b><span>\u5171\u4EAB\u5899 Shared</span></div>
      <div class="stat"><b>${Z.openings}</b><span>\u95E8\u7A97 Openings</span></div>
    `;let Q=R.metadata?.uncertainItems||[],we=L.valid?'<span class="badge ok">\u2713 \u6821\u9A8C\u901A\u8FC7 Valid</span>':`<span class="badge err">${L.errorCount} Errors</span>`,Ee=[...L.issues.map(ce=>`<div class="issue ${ce.severity}"><b>${ce.code}</b>: ${hs(ce.message)}<small>${hs(ce.suggestion||"")}</small></div>`),...Q.map(ce=>`<div class="issue"><b>\u5F85\u786E\u8BA4 Uncertain</b>: ${hs(ce.message)}</div>`)].join("")||'<div class="issue">\u65E0\u51E0\u4F55\u6216\u7ED3\u6784\u9519\u8BEF \xB7 No issues detected.</div>';h.innerHTML=`<h3>\u6821\u9A8C\u4E0E\u5F85\u786E\u8BA4 Validation ${we}</h3><div class="issue-list">${Ee}</div>`;let Ke=C.findSelectedObject();if(!Ke)c.innerHTML=`
        <h3>\u8F7B\u91CF\u6821\u6B63 Correction</h3>
        <div style="color:var(--muted);font-size:12.5px">\u70B9\u51FB\u6A21\u578B\u4E2D\u7684\u623F\u95F4\u6216\u5BB6\u5177\u5373\u53EF\u7F16\u8F91\u540D\u79F0\u3001\u4F4D\u7F6E\u3001\u5C3A\u5BF8\u3001\u65CB\u8F6C\u6216\u5220\u9664\uFF1B\u62D6\u52A8\u5DF2\u9009\u4E2D\u7684\u5BB6\u5177\u53EF\u5728\u5730\u9762\u5E73\u79FB\u3002</div>
        <div class="field">
          <label>\u5168\u5C4B\u5730\u677F</label>
          <select class="ctrl" id="allFloorMat">
            ${Object.values(hr).map(ce=>`<option value="${ce.id}">${ce.zh} (${ce.name})</option>`).join("")}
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
      `,c.querySelector("#applyAllFloorBtn").onclick=()=>{let ce=c.querySelector("#allFloorMat").value;C.setAllFloorMaterial(ce)},c.querySelector("#applyScaleBtn").onclick=()=>{let ce=parseFloat(c.querySelector("#scaleFactorInput").value);Number.isFinite(ce)&&ce>0&&ce!==1&&C.calibrateScale({factor:ce})};else if(Ke.kind==="room"){let ce=Ke.object;c.innerHTML=`
        <h3>\u623F\u95F4 Room \xB7 ${hs(ce.id)}</h3>
        <div class="field"><label>\u540D\u79F0 Name</label><input class="ctrl" id="roomNameIn" value="${hs(ce.name)}"></div>
        <div class="field"><label>\u5730\u677F\u6750\u8D28</label>
          <select class="ctrl" id="roomMatIn">
            ${Object.values(hr).map(Ue=>`<option value="${Ue.id}" ${Ue.id===ce.floorMaterial?"selected":""}>${Ue.zh} (${Ue.name})</option>`).join("")}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="saveRoomBtn">\u4FDD\u5B58\u4FEE\u6539</button>
          <button class="btn danger" id="delObjBtn">\u5220\u9664\u623F\u95F4</button>
        </div>
      `,c.querySelector("#saveRoomBtn").onclick=()=>{let Ue=c.querySelector("#roomNameIn").value.trim(),q=c.querySelector("#roomMatIn").value;C.dispatch([{op:"update_room",roomId:ce.id,name:Ue||ce.name,floorMaterial:q}])},c.querySelector("#delObjBtn").onclick=()=>C.deleteSelected()}else if(Ke.kind==="furniture"){let ce=Ke.object,Ue=V?.floors.find(q=>q.id===Ke.floorId)?.furniture.find(q=>q.id===ce.id)?.dimensions||ce.dimensions||{};c.innerHTML=`
        <h3>\u5BB6\u5177 Furniture \xB7 ${hs(ce.id)}</h3>
        <div class="grid-2">
          <label style="font-size:11.5px;color:var(--muted)">X (m)<input class="ctrl" id="fx" type="number" step="0.05" value="${ce.position[0]}"></label>
          <label style="font-size:11.5px;color:var(--muted)">Z (m)<input class="ctrl" id="fz" type="number" step="0.05" value="${ce.position[1]}"></label>
        </div>
        <div class="grid-3">
          <label style="font-size:11.5px;color:var(--muted)">\u5BBD W<input class="ctrl" id="fw" type="number" step="0.05" value="${Ue.width}"></label>
          <label style="font-size:11.5px;color:var(--muted)">\u6DF1 D<input class="ctrl" id="fd" type="number" step="0.05" value="${Ue.depth}"></label>
          <label style="font-size:11.5px;color:var(--muted)">\u9AD8 H<input class="ctrl" id="fh" type="number" step="0.05" value="${Ue.height}"></label>
        </div>
        <div class="field"><label>\u65CB\u8F6C Rotation</label><input class="ctrl" id="frot" type="number" step="15" value="${ce.rotation??0}"></div>
        <div class="row">
          <button class="btn" id="rotMinus">-90\xB0</button>
          <button class="btn" id="rotPlus">+90\xB0</button>
          <button class="btn primary" id="applyFurnBtn">\u5E94\u7528</button>
          <button class="btn danger" id="delObjBtn">\u5220\u9664</button>
        </div>
      `,c.querySelector("#rotMinus").onclick=()=>C.rotateFurniture(ce.id,{delta:-90}),c.querySelector("#rotPlus").onclick=()=>C.rotateFurniture(ce.id,{delta:90}),c.querySelector("#applyFurnBtn").onclick=()=>kp(C,ce.id,c),c.querySelector("#delObjBtn").onclick=()=>C.deleteSelected()}}let D=0;o.onchange=()=>{++D,C.setPlan(Jh(o.value,b))},a.onchange=()=>S?.setFloor(a.value),f.onclick=()=>C.undo(),g.onclick=()=>C.redo(),_.onclick=()=>C.repair(),p.onclick=()=>F("isometric"),m.onclick=()=>F("top"),x.onclick=()=>{T=!T,S?.setLowQuality(T),k()},document.getElementById("resetCamBtn").onclick=()=>S?.resetView(),document.querySelectorAll("[data-theme-btn]").forEach(R=>{R.onclick=()=>N(R.dataset.themeBtn)}),document.getElementById("exportJsonBtn").onclick=()=>Vp(`${C.plan.id}.json`,vu(C.plan)),document.getElementById("exportYamlBtn").onclick=()=>Vp(`${C.plan.id}.yaml`,wd(C.plan)),document.getElementById("importBtn").onclick=()=>u.click(),u.onchange=async()=>{let R=u.files?.[0];if(!R)return;u.value="";let L=++D;try{let{plan:V,validation:j}=await Ed(R);if(L!==D)return;if(!j.normalized)throw new Error(j.errors[0]?.message||"Invalid plan");o.selectedIndex=-1,C.setPlan(V)}catch(V){L===D&&alert(`\u5BFC\u5165\u5931\u8D25 Import failed: ${V.message}`)}},N(w),F(y,!0),k(),window.__HOUSE_STUDIO__={loadPlan(R){++D,o.selectedIndex=-1,C.setPlan(R)},async loadSample(R){if(!yo.some(L=>L.id===R))throw Error("Unknown sample: "+R);o.value=R,o.onchange()},setTheme(R){N(R)},setView(R){F(R,!0)},setCamera(R){S?.setCamera(R,!0)},snapshot(){return S?.renderSnapshot("image/png")||null},getValidation(){return C.validation}}}function hs(n){return String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Vp(n,e){let t=new Blob([e],{type:"text/plain;charset=utf-8"}),i=document.createElement("a");i.href=URL.createObjectURL(t),i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),1e3)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Hp):Hp());export{Hp as bootStudio};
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
