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
var be={maxFileBytes:2097152,maxFloors:10,maxRooms:200,maxWalls:1200,maxOpenings:500,maxFurniture:1e3,maxDeviceAnchors:1e3,maxPolygonVertices:128,maxCoordinateAbs:500,minWallHeight:1.5,maxWallHeight:10,minWallThickness:.04,maxWallThickness:1.2},Tl=["natural","architectural","night"],Cl=["living_room","dining_room","kitchen","open_kitchen","bedroom","master_bedroom","kids_room","study","bathroom","balcony","hallway","entryway","storage","laundry","utility","cloakroom","other"],Rl=["exterior","interior","load_bearing","partition","railing","open"],Il=["door","window","opening"],Pl=["single","double","sliding","balcony_sliding","pocket","french"],Ll=["standard","floor_to_ceiling","bay","casement","fixed"],Nl=["archway","open_passage","pass_through"],Dl={light_oak:{id:"light_oak",name:"Light Oak",zh:"\u6D45\u6A61\u6728",category:"floor",color:"#cfb28e",roughness:.78,pattern:"planks"},oak:{id:"oak",name:"Natural Oak",zh:"\u81EA\u7136\u6A61\u6728",category:"floor",color:"#c49f76",roughness:.76,pattern:"planks"},walnut:{id:"walnut",name:"Walnut",zh:"\u80E1\u6843\u6728",category:"floor",color:"#8f6b53",roughness:.75,pattern:"planks"},pale_ash:{id:"pale_ash",name:"Pale Ash",zh:"\u6D45\u767D\u8721\u6728",category:"floor",color:"#ddd2c1",roughness:.8,pattern:"planks"},tile:{id:"tile",name:"Matte Tile",zh:"\u54D1\u5149\u74F7\u7816",category:"floor",color:"#d8d5ce",roughness:.62,pattern:"tiles"},terrazzo:{id:"terrazzo",name:"Terrazzo",zh:"\u6C34\u78E8\u77F3",category:"floor",color:"#dbd6cd",roughness:.68,pattern:"tiles"},stone:{id:"stone",name:"Warm Stone",zh:"\u6696\u7070\u77F3\u6750",category:"floor",color:"#b5b1a8",roughness:.72,pattern:"tiles"},marble:{id:"marble",name:"Soft Marble",zh:"\u6D45\u8272\u5927\u7406\u77F3",category:"floor",color:"#e9e6e0",roughness:.45,pattern:"tiles"},concrete:{id:"concrete",name:"Microcement",zh:"\u5FAE\u6C34\u6CE5",category:"floor",color:"#c7c3bc",roughness:.85,pattern:"solid"},carpet:{id:"carpet",name:"Warm Wool",zh:"\u6D45\u8272\u5730\u6BEF",category:"floor",color:"#d8d0c4",roughness:.95,pattern:"solid"},decking:{id:"decking",name:"Balcony Wood",zh:"\u9633\u53F0\u9632\u8150\u6728",category:"floor",color:"#b69574",roughness:.82,pattern:"planks"}},Zh={warm_white:{id:"warm_white",name:"Warm White",zh:"\u6696\u767D\u5899\u6F06",category:"wall",color:"#f2ede4",roughness:.94},pure_white:{id:"pure_white",name:"Pure White",zh:"\u5EFA\u7B51\u7EAF\u767D",category:"wall",color:"#f6f5f2",roughness:.94},soft_greige:{id:"soft_greige",name:"Soft Greige",zh:"\u6D45\u6696\u7070",category:"wall",color:"#e3ddd3",roughness:.94},warm_plaster:{id:"warm_plaster",name:"Warm Plaster",zh:"\u827A\u672F\u7070\u6CE5",category:"wall",color:"#e8e0d4",roughness:.92},ceramic_tile:{id:"ceramic_tile",name:"Wall Tile",zh:"\u536B\u751F\u95F4\u5899\u7816",category:"wall",color:"#ebe8e2",roughness:.65},oak_slat:{id:"oak_slat",name:"Oak Slat Panel",zh:"\u6A61\u6728\u683C\u6805",category:"wall",color:"#c8ab88",roughness:.78},charcoal:{id:"charcoal",name:"Warm Charcoal",zh:"\u6DF1\u70AD\u7070\u5899",category:"wall",color:"#3b3d42",capColor:"#52555c",roughness:.9},matte_black:{id:"matte_black",name:"Matte Black",zh:"\u54D1\u5149\u9ED1\u5899",category:"wall",color:"#27292e",capColor:"#3d4047",roughness:.88}},Jh={sofa:{type:"sofa",category:"living_room",name:"Sofa",zh:"\u6C99\u53D1",dimensions:{width:2.3,depth:.95,height:.82},subtypes:["standard","l_shaped","sectional","loveseat"],defaultColor:"#f0e7d8",mount:"floor"},armchair:{type:"armchair",category:"living_room",name:"Armchair",zh:"\u5355\u4EBA\u6C99\u53D1",dimensions:{width:.92,depth:.88,height:.8},subtypes:["standard","lounge"],defaultColor:"#d8cbb8",mount:"floor"},coffee_table:{type:"coffee_table",category:"living_room",name:"Coffee Table",zh:"\u8336\u51E0",dimensions:{width:1.15,depth:.65,height:.38},subtypes:["rectangular","round","oval"],defaultColor:"#c9a985",mount:"floor"},tv:{type:"tv",category:"living_room",name:"TV",zh:"\u7535\u89C6",dimensions:{width:1.45,depth:.08,height:.84},subtypes:["wall_mounted","stand"],defaultColor:"#2a2c30",mount:"wall_or_surface",defaultElevation:.55},tv_stand:{type:"tv_stand",category:"living_room",name:"TV Stand",zh:"\u7535\u89C6\u67DC",dimensions:{width:2,depth:.44,height:.48},subtypes:["standard","floating"],defaultColor:"#c4a27d",mount:"floor"},sideboard:{type:"sideboard",category:"living_room",name:"Sideboard",zh:"\u8FB9\u67DC",dimensions:{width:1.5,depth:.42,height:.78},subtypes:["standard","console"],defaultColor:"#c4a27d",mount:"floor"},rug:{type:"rug",category:"living_room",name:"Rug",zh:"\u5730\u6BEF",dimensions:{width:2.4,depth:1.7,height:.018},subtypes:["rectangular","round"],defaultColor:"#dfd6c8",mount:"floor",flat:!0},floor_lamp:{type:"floor_lamp",category:"living_room",name:"Floor Lamp",zh:"\u843D\u5730\u706F",dimensions:{width:.38,depth:.38,height:1.62},subtypes:["standard","arc"],defaultColor:"#f5efe4",mount:"floor"},bookshelf:{type:"bookshelf",category:"living_room",name:"Bookshelf",zh:"\u4E66\u67B6",dimensions:{width:1,depth:.34,height:1.9},subtypes:["standard","low"],defaultColor:"#c29f78",mount:"floor"},double_bed:{type:"double_bed",category:"bedroom",name:"Double Bed",zh:"\u53CC\u4EBA\u5E8A",dimensions:{width:1.8,depth:2.12,height:1.02},subtypes:["queen","king","platform"],defaultColor:"#d7cab9",mount:"floor"},single_bed:{type:"single_bed",category:"bedroom",name:"Single Bed",zh:"\u5355\u4EBA\u5E8A",dimensions:{width:1.2,depth:2.05,height:.96},subtypes:["standard","kids"],defaultColor:"#d5cbbd",mount:"floor"},nightstand:{type:"nightstand",category:"bedroom",name:"Nightstand",zh:"\u5E8A\u5934\u67DC",dimensions:{width:.48,depth:.42,height:.5},subtypes:["standard","round"],defaultColor:"#c3a27d",mount:"floor"},wardrobe:{type:"wardrobe",category:"bedroom",name:"Wardrobe",zh:"\u8863\u67DC",dimensions:{width:1.8,depth:.6,height:2.25},subtypes:["hinged","sliding","walk_in"],defaultColor:"#eee9e0",mount:"floor"},desk:{type:"desk",category:"bedroom",name:"Desk",zh:"\u4E66\u684C",dimensions:{width:1.4,depth:.68,height:.75},subtypes:["standard","l_shaped","vanity_desk"],defaultColor:"#c7a682",mount:"floor"},chair:{type:"chair",category:"bedroom",name:"Chair",zh:"\u6905\u5B50",dimensions:{width:.5,depth:.52,height:.84},subtypes:["desk","accent","stool"],defaultColor:"#b79776",mount:"floor"},dresser:{type:"dresser",category:"bedroom",name:"Dresser",zh:"\u6597\u67DC",dimensions:{width:1.2,depth:.46,height:.82},subtypes:["standard"],defaultColor:"#ede8df",mount:"floor"},dining_table:{type:"dining_table",category:"dining_kitchen",name:"Dining Table",zh:"\u9910\u684C",dimensions:{width:1.6,depth:.9,height:.75},subtypes:["rectangular","round"],defaultColor:"#c39f78",mount:"floor"},dining_chair:{type:"dining_chair",category:"dining_kitchen",name:"Dining Chair",zh:"\u9910\u6905",dimensions:{width:.46,depth:.48,height:.82},subtypes:["standard"],defaultColor:"#b59472",mount:"floor"},dining_set:{type:"dining_set",category:"dining_kitchen",name:"Dining Set",zh:"\u9910\u684C\u6905\u7EC4\u5408",dimensions:{width:1.6,depth:1.7,height:.82},subtypes:["4_seat","6_seat","round_4"],defaultColor:"#c39f78",mount:"floor"},kitchen_cabinet:{type:"kitchen_cabinet",category:"dining_kitchen",name:"Kitchen Cabinet",zh:"\u6A71\u67DC",dimensions:{width:2.2,depth:.62,height:.88},subtypes:["base","with_upper","tall","island"],defaultColor:"#eae5dc",mount:"floor"},fridge:{type:"fridge",category:"dining_kitchen",name:"Refrigerator",zh:"\u51B0\u7BB1",dimensions:{width:.72,depth:.7,height:1.92},subtypes:["standard","double_door","built_in"],defaultColor:"#d9d8d4",mount:"floor"},dishwasher:{type:"dishwasher",category:"dining_kitchen",name:"Dishwasher",zh:"\u6D17\u7897\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["built_in","freestanding"],defaultColor:"#dedcd6",mount:"floor"},stove:{type:"stove",category:"dining_kitchen",name:"Stove / Cooktop",zh:"\u7076\u53F0",dimensions:{width:.75,depth:.58,height:.88},subtypes:["cooktop_unit","range","induction"],defaultColor:"#2d2f33",mount:"floor"},sink:{type:"sink",category:"dining_kitchen",name:"Kitchen Sink",zh:"\u6C34\u69FD",dimensions:{width:.8,depth:.6,height:.88},subtypes:["single","double"],defaultColor:"#e6e3dc",mount:"floor"},toilet:{type:"toilet",category:"bathroom",name:"Toilet",zh:"\u9A6C\u6876",dimensions:{width:.4,depth:.66,height:.78},subtypes:["standard","wall_hung","smart"],defaultColor:"#f5f3ef",mount:"floor"},vanity:{type:"vanity",category:"bathroom",name:"Bathroom Vanity",zh:"\u6D17\u624B\u53F0",dimensions:{width:1,depth:.5,height:.85},subtypes:["single","double"],defaultColor:"#c4a27d",mount:"floor"},shower:{type:"shower",category:"bathroom",name:"Shower Enclosure",zh:"\u6DCB\u6D74\u623F",dimensions:{width:.95,depth:.95,height:2.05},subtypes:["corner","walk_in","alcove"],defaultColor:"#d8e3e1",mount:"floor"},bathtub:{type:"bathtub",category:"bathroom",name:"Bathtub",zh:"\u6D74\u7F38",dimensions:{width:1.68,depth:.78,height:.58},subtypes:["freestanding","built_in"],defaultColor:"#f6f4f0",mount:"floor"},washing_machine:{type:"washing_machine",category:"other",name:"Washing Machine",zh:"\u6D17\u8863\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load","stacked"],defaultColor:"#f1efea",mount:"floor"},dryer:{type:"dryer",category:"other",name:"Dryer",zh:"\u70D8\u5E72\u673A",dimensions:{width:.6,depth:.6,height:.85},subtypes:["front_load"],defaultColor:"#eceae4",mount:"floor"},air_conditioner:{type:"air_conditioner",category:"other",name:"Air Conditioner",zh:"\u7A7A\u8C03",dimensions:{width:.92,depth:.24,height:.3},subtypes:["wall_split","floor_standing","ceiling_cassette"],defaultColor:"#f4f2ee",mount:"wall",defaultElevation:2.15},robot_vacuum:{type:"robot_vacuum",category:"other",name:"Robot Vacuum",zh:"\u626B\u5730\u673A\u5668\u4EBA",dimensions:{width:.4,depth:.44,height:.46},subtypes:["dock","compact"],defaultColor:"#eeece7",mount:"floor"},curtain:{type:"curtain",category:"other",name:"Curtain",zh:"\u7A97\u5E18",dimensions:{width:2,depth:.14,height:2.45},subtypes:["drapes","sheer","blinds"],defaultColor:"#ebe3d5",mount:"wall"},storage_cabinet:{type:"storage_cabinet",category:"other",name:"Storage Cabinet",zh:"\u50A8\u7269\u67DC",dimensions:{width:1,depth:.45,height:2.1},subtypes:["tall","shoe_cabinet","utility"],defaultColor:"#ece7de",mount:"floor"},stairs:{type:"stairs",category:"other",name:"Stairs",zh:"\u697C\u68AF",dimensions:{width:1,depth:2.8,height:2.8},subtypes:["straight","l_shaped"],defaultColor:"#d6cfc4",mount:"floor"}},Yh={bed:"double_bed",coffeeTable:"coffee_table",diningSet:"dining_set",kitchen:"kitchen_cabinet",island:"kitchen_cabinet",tvStand:"tv_stand",tv_cabinet:"tv_stand",floorLamp:"floor_lamp",diningTable:"dining_table",diningChair:"dining_chair",washingMachine:"washing_machine",airConditioner:"air_conditioner",robotVacuum:"robot_vacuum",storageCabinet:"storage_cabinet",refrigerator:"fridge"},Kh=new Set(["plant","vase","decor","book","artwork"]),Ul=["light","switch","climate","cover","sensor","binary_sensor","media_player","vacuum","camera","fan"];function Cn(i){return!i||typeof i!="string"?null:Object.hasOwn(Jh,i)?i:Object.hasOwn(Yh,i)?Yh[i]:null}function Gn(i){let t=Cn(i);return t?Jh[t]:null}function pt(i,t=4){let e=10**t;return Math.round(i*e)/e}function en(i,t){return Math.hypot(t[0]-i[0],t[1]-i[1])}function Wn(i,t,e=1e-4){return Math.abs(i[0]-t[0])<=e&&Math.abs(i[1]-t[1])<=e}function Fl(i){if(!Array.isArray(i)||i.length<3)return 0;let t=0;for(let e=0;e<i.length;e++){let[n,s]=i[e],[r,o]=i[(e+1)%i.length];t+=n*o-r*s}return t/2}function oo(i){return Math.abs(Fl(i))}function ao(i){let t=Qs(i);return t.length<3?t:Fl(t)<0?[...t].reverse():t}function Qs(i,t=1e-4){if(!Array.isArray(i))return[];let e=[];for(let n of i){if(!Array.isArray(n)||n.length!==2||!Number.isFinite(n[0])||!Number.isFinite(n[1]))continue;let s=e[e.length-1];(!s||!Wn(s,n,t))&&e.push([pt(n[0]),pt(n[1])])}for(;e.length>1&&Wn(e[0],e[e.length-1],t);)e.pop();return e}function Xn(i){let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let[r,o]of i)r<t&&(t=r),o<e&&(e=o),r>n&&(n=r),o>s&&(s=o);return{minX:t,minZ:e,maxX:n,maxZ:s,width:n-t,depth:s-e}}function oi(i){let t=Fl(i)*2;if(Math.abs(t)<1e-8){let s=Xn(i);return[(s.minX+s.maxX)/2,(s.minZ+s.maxZ)/2]}let e=0,n=0;for(let s=0;s<i.length;s++){let[r,o]=i[s],[a,c]=i[(s+1)%i.length],l=r*c-a*o;e+=(r+a)*l,n+=(o+c)*l}return[pt(e/(3*t)),pt(n/(3*t))]}function Ff(i,t,e,n,s=1e-6){let r=(f,h,u)=>(h[0]-f[0])*(u[1]-f[1])-(h[1]-f[1])*(u[0]-f[0]),o=(f,h,u)=>u[0]>=Math.min(f[0],h[0])-s&&u[0]<=Math.max(f[0],h[0])+s&&u[1]>=Math.min(f[1],h[1])-s&&u[1]<=Math.max(f[1],h[1])+s,a=r(e,n,i),c=r(e,n,t),l=r(i,t,e),d=r(i,t,n);if((a>s&&c<-s||a<-s&&c>s)&&(l>s&&d<-s||l<-s&&d>s))return!0;if(Math.abs(a)<=s&&Math.abs(c)<=s&&Math.abs(l)<=s&&Math.abs(d)<=s){let f=t[0]-i[0],h=t[1]-i[1],u=f*f+h*h;if(u<s*s)return!1;let g=((e[0]-i[0])*f+(e[1]-i[1])*h)/u,_=((n[0]-i[0])*f+(n[1]-i[1])*h)/u,p=Math.max(0,Math.min(g,_));return Math.min(1,Math.max(g,_))-p>s}return Math.abs(a)<=s&&o(e,n,i)?!Wn(i,e,s)&&!Wn(i,n,s):Math.abs(c)<=s&&o(e,n,t)?!Wn(t,e,s)&&!Wn(t,n,s):Math.abs(l)<=s&&o(i,t,e)?!Wn(e,i,s)&&!Wn(e,t,s):Math.abs(d)<=s&&o(i,t,n)?!Wn(n,i,s)&&!Wn(n,t,s):!1}function jh(i){let t=i.length;if(t<4)return!1;for(let e=0;e<t;e++){let n=i[e],s=i[(e+1)%t];for(let r=e+2;r<t;r++){if(e===0&&r===t-1)continue;let o=i[r],a=i[(r+1)%t];if(Ff(n,s,o,a))return!0}}return!1}function Qh(i,t,e,n=.001){let s=_n(i,t,e);return s.distance<=n&&s.t>=-1e-4&&s.t<=1+1e-4}function Ve(i,t,e=!0,n=.001){if(!Array.isArray(t)||t.length<3)return!1;let[s,r]=i;if(e){for(let a=0;a<t.length;a++)if(Qh(i,t[a],t[(a+1)%t.length],n))return!0}let o=!1;for(let a=0,c=t.length-1;a<t.length;c=a++){let[l,d]=t[a],[f,h]=t[c];d>r!=h>r&&s<(f-l)*(r-d)/(h-d+1e-15)+l&&(o=!o)}return o}function td(i,t,e=.01){let n=Xn(i),s=Xn(t);if(n.maxX<=s.minX+e||s.maxX<=n.minX+e||n.maxZ<=s.minZ+e||s.maxZ<=n.minZ+e)return!1;for(let a of i)if(Ve(a,t,!1)&&!ss(a,t,e))return!0;for(let a of t)if(Ve(a,i,!1)&&!ss(a,i,e))return!0;for(let a=0;a<i.length;a++){let c=i[a],l=i[(a+1)%i.length],d=[(c[0]+l[0])/2,(c[1]+l[1])/2];if(Ve(d,t,!1)&&!ss(d,t,e))return!0;for(let f=0;f<t.length;f++){let h=t[f],u=t[(f+1)%t.length];if(Of(c,l,h,u,e))return!0}}for(let a=0;a<t.length;a++){let c=t[a],l=t[(a+1)%t.length],d=[(c[0]+l[0])/2,(c[1]+l[1])/2];if(Ve(d,i,!1)&&!ss(d,i,e))return!0}let r=oi(i);if(Ve(r,t,!1)&&!ss(r,t,e))return!0;let o=oi(t);return!!(Ve(o,i,!1)&&!ss(o,i,e))}function ss(i,t,e=.01){for(let n=0;n<t.length;n++)if(Qh(i,t[n],t[(n+1)%t.length],e))return!0;return!1}function Of(i,t,e,n,s=1e-4){let r=(d,f,h)=>(f[0]-d[0])*(h[1]-d[1])-(f[1]-d[1])*(h[0]-d[0]),o=r(e,n,i),a=r(e,n,t),c=r(i,t,e),l=r(i,t,n);return(o>s&&a<-s||o<-s&&a>s)&&(c>s&&l<-s||c<-s&&l>s)}function _n(i,t,e){let n=e[0]-t[0],s=e[1]-t[1],r=n*n+s*s;if(r<1e-12)return{point:[t[0],t[1]],t:0,rawT:0,distance:en(i,t),along:0,length:0};let o=Math.sqrt(r),a=((i[0]-t[0])*n+(i[1]-t[1])*s)/r,c=Math.max(0,Math.min(1,a)),l=[t[0]+n*c,t[1]+s*c];return{point:l,t:c,rawT:a,distance:en(i,l),along:c*o,length:o}}function Ol(i,t){let e=t[0]-i[0],n=t[1]-i[1],s=Math.hypot(e,n);if(s<1e-9)return null;let r=e/s,o=n/s;(r<-1e-7||Math.abs(r)<=1e-7&&o<0)&&(r=-r,o=-o);let a=-o,c=r,l=a*i[0]+c*i[1],d=r*i[0]+o*i[1],f=r*t[0]+o*t[1];return{ux:r,uz:o,nx:a,nz:c,d:l,tMin:Math.min(d,f),tMax:Math.max(d,f),angleDeg:Math.round(Math.atan2(o,r)*180/Math.PI*10)/10}}function Bl(i,t){return[pt(i.nx*i.d+i.ux*t),pt(i.nz*i.d+i.uz*t)]}function ed(i,t,e,n=0){let s=n*Math.PI/180,r=Math.cos(s),o=Math.sin(s),a=t/2,c=e/2;return[[-a,-c],[a,-c],[a,c],[-a,c]].map(([d,f])=>[pt(i[0]+d*r+f*o),pt(i[1]-d*o+f*r)])}function nd(i,t,e=.08){if(Ve(i,t,!1))return i;let n=oi(t),s=en(i,n);for(let d=0;d<t.length;d++){let f=t[d],h=t[(d+1)%t.length],u=_n(i,f,h);u.distance<s&&(s=u.distance,n=u.point)}let r=oi(t),o=r[0]-n[0],a=r[1]-n[1],c=Math.hypot(o,a)||1,l=[pt(n[0]+o/c*e),pt(n[1]+a/c*e)];return Ve(l,t,!0)?l:r}function vi(i,t,e=[0,0]){return[pt(e[0]+(i[0]-e[0])*t),pt(e[1]+(i[1]-e[1])*t)]}function Oi([i,t,e,n]){return[[pt(i),pt(t)],[pt(i+e),pt(t)],[pt(i+e),pt(t+n)],[pt(i),pt(t+n)]]}var id=.2,kf=.12,zf=.1,Vf=.28,Hf=2.8,sd=.6,Gf=.03,Wf=.12;function Xf(i,t,e){let n=[];function s(a){for(let l of n){let d=Math.abs(l.line.angleDeg-a.angleDeg);if(d>90&&(d=Math.abs(180-d)),d<=sd&&Math.abs(l.line.d-a.d)<=Gf)return l}let c={line:a,edges:[]};return n.push(c),c}for(let a of i){let c=a.polygon;if(!Array.isArray(c)||c.length<3)continue;let l=new Set(a.openSides||[]);for(let d=0;d<c.length;d++){let f=c[d],h=c[(d+1)%c.length],u=en(f,h);if(u<.02)continue;let g=Ol(f,h);if(!g)continue;let _=s(g),p=h[0]-f[0],x=(h[1]-f[1])/u,y=-p/u;_.edges.push({roomId:a.id,roomType:a.type||"other",edgeIndex:d,tMin:g.tMin,tMax:g.tMax,outX:x,outZ:y,open:l.has(d),wallMaterial:a.wallMaterial||"warm_white",ceilingHeight:a.ceilingHeight||t})}}let r=[],o=1;for(let a of n){let c=[];for(let f of a.edges)c.push(f.tMin,f.tMax);c.sort((f,h)=>f-h);let l=[];for(let f of c)(!l.length||f-l[l.length-1]>.015)&&l.push(f);let d=[];for(let f=0;f<l.length-1;f++){let h=l[f],u=l[f+1];if(u-h<.02)continue;let g=(h+u)/2,_=a.edges.filter(w=>w.tMin<=g+1e-4&&w.tMax>=g-1e-4);if(!_.length)continue;let p=[...new Set(_.map(w=>w.roomId))].sort(),m=p.length>1,x=_.every(w=>w.open),y=!m&&_[0].roomType==="balcony",b=m?"interior":"exterior";x?b="open":y&&(b="railing");let M={t0:h,t1:u,rooms:p,kind:b,outwardNormal:m?null:[pt(_[0].outX,5),pt(_[0].outZ,5)],thickness:b==="exterior"?id:b==="railing"?.1:kf,height:b==="railing"?1.05:m?e??t:t,material:_[0].wallMaterial||"warm_white"},S=d[d.length-1];S&&Math.abs(S.t1-M.t0)<.015&&S.kind===M.kind&&S.rooms.join(",")===M.rooms.join(",")&&S.material===M.material?S.t1=M.t1:d.push(M)}for(let f of d){let h=Bl(a.line,f.t0),u=Bl(a.line,f.t1),_=`wall_${f.rooms.join("_")}_${o++}`;r.push({id:_,start:h,end:u,length:pt(en(h,u)),thickness:f.thickness,height:f.height,kind:f.kind,material:f.material,rooms:f.rooms,outwardNormal:f.outwardNormal,derived:!0,line:a.line,t0:f.t0,t1:f.t1})}}return r}function $f(i,t,e){let n=i.map(r=>({...r})),s=new Map(n.map(r=>[r.id,r]));for(let r of t||[]){if(!r||!Array.isArray(r.start)||!Array.isArray(r.end))continue;let o=en(r.start,r.end);if(o<.02)continue;if(r.id&&s.has(r.id)){let l=s.get(r.id);r.thickness!=null&&(l.thickness=r.thickness),r.height!=null&&(l.height=r.height),r.kind!=null&&(l.kind=r.kind),r.material!=null&&(l.material=r.material),r.confidence!=null&&(l.confidence=r.confidence),r.estimated!=null&&(l.estimated=r.estimated),r.uncertain!=null&&(l.uncertain=r.uncertain),r.notes!=null&&(l.notes=r.notes),l.overridden=!0;continue}let a=Ol(r.start,r.end),c=!1;if(a&&r.kind!=="partition")for(let l of n){let d=Math.abs(l.line.angleDeg-a.angleDeg);if(d>90&&(d=Math.abs(180-d)),d>sd||Math.abs(l.line.d-a.d)>.05)continue;let f=Math.max(l.t0,a.tMin),u=Math.min(l.t1,a.tMax)-f;u>.15&&u>=Math.min(l.length,o)*.5&&(r.id&&!s.has(r.id)&&(s.delete(l.id),l.id=r.id,s.set(l.id,l)),r.thickness!=null&&(l.thickness=r.thickness),r.height!=null&&(l.height=r.height),r.kind!=null&&(l.kind=r.kind),r.material!=null&&(l.material=r.material),r.confidence!=null&&(l.confidence=r.confidence),r.estimated!=null&&(l.estimated=r.estimated),r.uncertain!=null&&(l.uncertain=r.uncertain),r.notes!=null&&(l.notes=r.notes),l.overridden=!0,c=!0)}if(!c){let l=r.id||`wall_custom_${n.length+1}`,d=r.kind||"partition",f={id:l,start:[pt(r.start[0]),pt(r.start[1])],end:[pt(r.end[0]),pt(r.end[1])],length:pt(o),thickness:r.thickness??(d==="exterior"?id:d==="load_bearing"?.24:zf),height:r.height??(d==="railing"?1.05:e),kind:d,material:r.material||"warm_white",rooms:Array.isArray(r.rooms)?[...r.rooms]:[],outwardNormal:null,derived:!1,line:a,t0:a?.tMin??0,t1:a?.tMax??o,...r.confidence!=null?{confidence:r.confidence}:{},...r.estimated!=null?{estimated:r.estimated}:{},...r.uncertain!=null?{uncertain:r.uncertain}:{},...r.notes!=null?{notes:r.notes}:{}};n.push(f),s.set(l,f)}}return n}function qf(i,t,e){let n=new Map(t.map(r=>[r.id,r])),s=[];for(let r=0;r<(i||[]).length;r++){let o=i[r];if(!o)continue;let a=o.kind||(o.type==="window"?"window":o.type==="open"?"opening":"door"),c=a==="window"?o.subtype==="floor_to_ceiling"?.1:o.subtype==="bay"?.5:.85:0,l=a==="window"?o.subtype==="floor_to_ceiling"?Math.min(2.45,e-.15):1.45:a==="door"?o.subtype==="balcony_sliding"?Math.min(2.35,e-.15):2.1:Math.min(2.35,e-.1),d=o.sillHeight??o.sill??c,f=o.height??(o.head!=null?Math.max(.3,o.head-d):l),h=o.wallId?n.get(o.wallId):null,u=o.offset,g=o.width,_=o.from,p=o.to;if(Array.isArray(_)&&Array.isArray(p)){let m=en(_,p),x=[(_[0]+p[0])/2,(_[1]+p[1])/2];if(!h){let y=null,b=1/0;for(let M of t){let S=_n(_,M.start,M.end),w=_n(p,M.start,M.end),v=_n(x,M.start,M.end),A=Math.max(S.distance,w.distance,v.distance),C=Math.abs(w.along-S.along);A<=Wf&&C>=m*.5&&A<b&&(b=A,y=M)}h=y}if(h){let y=_n(_,h.start,h.end),b=_n(p,h.start,h.end),M=Math.min(y.along,b.along),S=Math.max(y.along,b.along);u=pt(M),g=pt(Math.max(.05,S-M)),_=[pt(h.start[0]+(h.end[0]-h.start[0])/h.length*M),pt(h.start[1]+(h.end[1]-h.start[1])/h.length*M)],p=[pt(h.start[0]+(h.end[0]-h.start[0])/h.length*S),pt(h.start[1]+(h.end[1]-h.start[1])/h.length*S)]}}else if(h&&Number.isFinite(u)&&Number.isFinite(g)&&h.length>1e-4){let m=Math.max(0,Math.min(h.length,u)),x=Math.max(m,Math.min(h.length,u+g)),y=(h.end[0]-h.start[0])/h.length,b=(h.end[1]-h.start[1])/h.length;_=[pt(h.start[0]+y*m),pt(h.start[1]+b*m)],p=[pt(h.start[0]+y*x),pt(h.start[1]+b*x)]}s.push({...o,id:o.id||`${a}_${r+1}`,kind:a,subtype:o.subtype||(a==="door"?"single":a==="window"?"standard":"open_passage"),wallId:h?h.id:o.wallId||null,offset:Number.isFinite(u)?pt(u):null,width:Number.isFinite(g)?pt(g):Array.isArray(_)&&Array.isArray(p)?pt(en(_,p)):.9,from:Array.isArray(_)?[pt(_[0]),pt(_[1])]:null,to:Array.isArray(p)?[pt(p[0]),pt(p[1])]:null,sillHeight:pt(d),height:pt(f),hostAttached:!!h})}return s}function vn(i){if(!i||typeof i!="object"||Array.isArray(i))throw new Error("Floor plan must be a JSON object");let t=0,e=(i.floors||[]).map((r,o)=>{let a=Number.isFinite(r.height)&&r.height>0?r.height:Hf,c=Number.isFinite(r.slabThickness)&&r.slabThickness>0?r.slabThickness:Vf,l=Number.isFinite(r.elevation)?r.elevation:t;t=l+a+c;let d=(r.rooms||[]).map(y=>{let b=Array.isArray(y.polygon)?y.polygon:Array.isArray(y.rect)?Oi(y.rect):[],M=ao(b),S=M.length>=3?Xn(M):{minX:0,minZ:0,maxX:0,maxZ:0,width:0,depth:0},w=pt(oo(M),2),v=M.length>=3?oi(M):[0,0];return{...y,id:y.id,name:y.name||y.id,type:y.type||"other",polygon:M,floorMaterial:y.floorMaterial||"light_oak",wallMaterial:y.wallMaterial||"warm_white",ceilingHeight:y.ceilingHeight??a,bounds:S,area:w,centroid:v}}),f=Xf(d,a,r.interiorWallHeight),h=$f(f,r.walls,a),u=qf(r.openings,h,a),g=(r.furniture||[]).map((y,b)=>{let M=Cn(y.type)||y.type,S=Gn(M),w={width:y.dimensions?.width??S?.dimensions.width??.8,depth:y.dimensions?.depth??S?.dimensions.depth??.6,height:y.dimensions?.height??S?.dimensions.height??.75},v=y.roomId||null;if(!v&&Array.isArray(y.position)){let A=d.find(C=>Ve(y.position,C.polygon,!0,.02));A&&(v=A.id)}return{...y,id:y.id||`furn_${b+1}`,type:M,subtype:y.subtype||S?.subtypes?.[0]||"standard",name:y.name||S?.name||M,roomId:v,position:Array.isArray(y.position)?[pt(y.position[0]),pt(y.position[1])]:[0,0],elevation:y.elevation??S?.defaultElevation??0,rotation:Number.isFinite(y.rotation)?y.rotation:0,dimensions:w,color:y.color||S?.defaultColor||"#d6cab8"}}),_=(r.deviceAnchors||[]).map((y,b)=>({...y,id:y.id||`anchor_${b+1}`,name:y.name||y.id||`Device ${b+1}`,kind:y.kind||"light",subtype:y.subtype||(y.kind==="light"?"ceiling":"standard"),position:Array.isArray(y.position)?[pt(y.position[0]),pt(y.position[1])]:[0,0],elevation:y.elevation??(y.kind==="light"?Math.max(1.8,a-.15):1.2),rotation:Number.isFinite(y.rotation)?y.rotation:0,capabilities:Array.isArray(y.capabilities)?[...y.capabilities]:[]})),p=[...d.flatMap(y=>y.polygon),...h.flatMap(y=>[y.start,y.end])],m=p.length?Xn(p):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5},x=pt(d.reduce((y,b)=>y+b.area,0),2);return{...r,id:r.id||`floor_${o+1}`,name:r.name||`Floor ${o+1}`,levelIndex:r.levelIndex??o,elevation:pt(l),height:pt(a),interiorWallHeight:r.interiorWallHeight??null,slabThickness:pt(c),rooms:d,walls:h,openings:u,furniture:g,deviceAnchors:_,bounds:m,totalArea:x}}),n=e.flatMap(r=>[[r.bounds.minX,r.bounds.minZ],[r.bounds.maxX,r.bounds.maxZ]]),s=n.length?Xn(n):{minX:0,minZ:0,maxX:6,maxZ:5,width:6,depth:5};return{schemaVersion:i.schemaVersion||"1.0",id:i.id||"home",name:i.name||"Home",units:i.units||"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south",northAngle:i.coordinateSystem?.northAngle??0,...i.coordinateSystem||{}},theme:i.theme||"natural",camera:{azimuth:i.camera?.azimuth??32,elevation:i.camera?.elevation??48,zoom:i.camera?.zoom??1,mode:i.camera?.mode??"isometric",...i.camera?.target?{target:i.camera.target}:{}},materials:Array.isArray(i.materials)?[...i.materials]:[],floors:e,metadata:{revision:0,scaleCalibrated:!1,estimatedDimensions:!1,uncertainItems:[],assumptions:[],...i.metadata||{}},bounds:s,totalArea:pt(e.reduce((r,o)=>r+o.totalArea,0),2)}}function rd(i){return!!(i&&typeof i=="object"&&i.schemaVersion==="1.0"&&Array.isArray(i.floors))}function od(i){return!!(i&&typeof i=="object"&&!i.schemaVersion&&Array.isArray(i.rooms))}var Yf={oak:"light_oak",walnut:"walnut",tile:"tile",stone:"stone"};function Zf(i="",t=""){let e=`${i} ${t}`.toLowerCase();return/master|主卧|主人房/.test(e)?"master_bedroom":/kid|child|儿童/.test(e)?"kids_room":/bed|卧|sleep/.test(e)?"bedroom":/bath|toilet|wc|卫|浴/.test(e)?"bathroom":/kitchen|厨/.test(e)?"kitchen":/dining|餐/.test(e)?"dining_room":/balcony|terrace|阳/.test(e)?"balcony":/study|office|书房/.test(e)?"study":/hall|entry|foyer|玄关|走廊|过道/.test(e)?"hallway":/living|main|studio|客|起居/.test(e)?"living_room":/storage|closet|储物|衣帽/.test(e)?"storage":/laundry|utility|洗衣/.test(e)?"laundry":"other"}function Jf(i,t={}){if(rd(i))return structuredClone(i);if(!od(i))throw new Error("Unsupported floor plan format for migration");let e=Number.isFinite(i.wallHeight)?i.wallHeight:2.7,n=Array.isArray(i.levels)&&i.levels.length?i.levels:[{id:"floor_1",name:t.defaultFloorName||"\u4E00\u5C42",wallHeight:e}],s=n[0].id,r=n.map((a,c)=>{let l=Number.isFinite(a.wallHeight)?a.wallHeight:e,d=(i.rooms||[]).filter(_=>(_.level??s)===a.id).map(_=>({id:_.id,name:_.name||_.id,type:Zf(_.id,_.name),polygon:Array.isArray(_.polygon)?_.polygon:Oi(_.rect),floorMaterial:Yf[_.floor]||_.floor||"light_oak",wallMaterial:"warm_white"})),f=new Set(d.map(_=>_.id)),h=(i.openings||[]).filter(_=>(_.level??s)===a.id).map((_,p)=>{let m=_.type==="window"?"window":_.type==="open"?"opening":"door",x=m==="window"?_.sill??.85:0,y=_.head??2.1;return{id:_.id||`${a.id}_${m}_${p+1}`,kind:m,subtype:m==="door"?"single":m==="window"?"standard":"open_passage",from:_.from,to:_.to,sillHeight:pt(x),height:pt(Math.max(.4,y-x))}}),u=(i.furniture||[]).filter(_=>(_.level??s)===a.id&&_.type!=="plant").map((_,p)=>{let m=Cn(_.type)||_.type,x=Gn(m),y={width:_.width??_.size?.[0]??x?.dimensions.width??.8,depth:_.depth??_.size?.[1]??x?.dimensions.depth??.6,height:_.height??x?.dimensions.height??.75};return{id:_.id||`${a.id}_${m}_${p+1}`,type:m,subtype:_.upper?"with_upper":x?.subtypes?.[0]||"standard",position:_.pos||_.position||[0,0],elevation:_.y??0,rotation:_.rot??0,dimensions:y,..._.color?{color:_.color}:{}}}),g=(i.lights||[]).filter(_=>!_.seasonal&&f.has(_.room)).map(_=>({id:_.id,name:_.name||_.id,kind:"light",subtype:_.type||"ceiling",roomId:_.room,position:_.pos,elevation:_.y??Math.max(1.8,l-.12),rotation:_.rot??0,..._.length?{length:_.length}:{},capabilities:Array.isArray(_.capabilities)?[..._.capabilities]:["brightness"]}));return{id:a.id,name:a.name||a.id,levelIndex:c,height:l,...Number.isFinite(i.interiorWallHeight)?{interiorWallHeight:Math.min(i.interiorWallHeight,l)}:{},rooms:d,walls:[],openings:h,furniture:u,deviceAnchors:g}});if(Number.isFinite(i.interiorWallHeight)){let a=vn({floors:r});for(let[c,l]of r.entries()){let{walls:d,openings:f}=a.floors[c],h=new Set(d.filter(u=>u.kind==="interior").map(u=>u.id));for(let u of f){if(!h.has(u.wallId))continue;let g=pt(u.sillHeight+u.height);g>l.interiorWallHeight&&(l.interiorWallHeight=Math.min(g,l.height))}}}let o=i.metadata?.scaleCalibrated===!0&&i.metadata?.estimatedDimensions!==!0;return{schemaVersion:"1.0",id:(i.id||i.name||"home").toLowerCase().replace(/[^a-z0-9_.-]+/g,"_").replace(/^[^a-z0-9]+/,"")||"home",name:i.name||"Home",units:"m",coordinateSystem:{origin:"north_west",xAxis:"east",zAxis:"south",yAxis:"up",rotationDirection:"ccw_from_south"},theme:t.theme||"natural",camera:{azimuth:i.camera?.azimuth??30,elevation:i.camera?.elevation??48,mode:"isometric"},floors:r,metadata:{source:"migrated_legacy_v1",scaleCalibrated:o,estimatedDimensions:!o,revision:1}}}function ad(i,t={}){if(rd(i))return structuredClone(i);if(od(i))return Jf(i,t);throw new Error('Unrecognized floor plan format: expected schemaVersion "1.0" with floors[] or legacy rooms[]')}var ld=/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/,Kf=/^#[0-9a-fA-F]{6}$/;function cd(i,t,e,n,s,r=null){return{severity:i,code:t,path:e,...r?{objectId:r}:{},message:n,suggestion:s}}function Bi(i){return Array.isArray(i)&&i.length===2&&Number.isFinite(i[0])&&Number.isFinite(i[1])&&Math.abs(i[0])<=be.maxCoordinateAbs&&Math.abs(i[1])<=be.maxCoordinateAbs}function bi(i){let t=[],e=(h,u,g,_,p)=>t.push(cd("error",h,u,g,_,p)),n=(h,u,g,_,p)=>t.push(cd("warning",h,u,g,_,p));if(!i||typeof i!="object"||Array.isArray(i))return e("INVALID_ROOT","$","Floor plan must be a JSON object.",'Provide a valid JSON object matching schemaVersion "1.0".'),lo(t,null);if(i.schemaVersion!=="1.0"&&e("INVALID_SCHEMA_VERSION","$.schemaVersion",`Expected schemaVersion "${"1.0"}", got ${JSON.stringify(i.schemaVersion)}.`,`Set "schemaVersion": "${"1.0"}".`),(typeof i.id!="string"||!ld.test(i.id))&&e("INVALID_ID","$.id",`Invalid home id "${i.id}".`,"Use 1\u201364 alphanumeric, underscore, dot, or hyphen characters starting with a letter or digit."),i.units!=="m"&&e("INVALID_UNITS","$.units",`Units must be "m" (meters), got ${JSON.stringify(i.units)}.`,'Convert all dimensions and coordinates to meters and set "units": "m".'),i.theme!=null&&!Tl.includes(i.theme)&&e("INVALID_THEME","$.theme",`Unknown theme "${i.theme}".`,`Use one of: ${Tl.join(", ")}.`),!Array.isArray(i.floors)||i.floors.length===0)return e("MISSING_FLOORS","$.floors",'Plan must include at least one floor in "floors".',"Add at least one floor with id, name, height, and rooms."),lo(t,null);i.floors.length>be.maxFloors&&e("LIMIT_EXCEEDED","$.floors",`Too many floors (${i.floors.length} > ${be.maxFloors}).`,`Keep floor count <= ${be.maxFloors}.`);let s=new Map,r=(h,u,g)=>typeof h!="string"||!ld.test(h)?(e("INVALID_ID",u,`${g} has invalid id ${JSON.stringify(h)}.`,"Provide a valid unique ID matching ^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$."),!1):s.has(h)?(e("DUPLICATE_ID",u,`Duplicate id "${h}" (already used at ${s.get(h)}).`,"Rename one of the objects so every ID is unique across the plan.",h),!1):(s.set(h,u),!0),o=0,a=0,c=0,l=0,d=0;for(let h=0;h<i.floors.length;h++){let u=i.floors[h],g=`$.floors[${h}]`;if(!u||typeof u!="object"){e("INVALID_FLOOR",g,"Floor entry must be an object.","Provide an object with id, name, height, and rooms.");continue}r(u.id,`${g}.id`,"Floor"),(typeof u.name!="string"||!u.name.trim())&&e("MISSING_NAME",`${g}.name`,`Floor "${u.id}" is missing a name.`,'Set a human-readable floor name (e.g. "\u4E00\u5C42" or "Ground Floor").',u.id),(!Number.isFinite(u.height)||u.height<be.minWallHeight||u.height>be.maxWallHeight)&&e("INVALID_FLOOR_HEIGHT",`${g}.height`,`Floor "${u.id}" height (${u.height}m) is outside valid range [${be.minWallHeight}, ${be.maxWallHeight}]m.`,"Set a realistic ceiling height in meters (typically 2.6\u20133.2m).",u.id);let _=Array.isArray(u.rooms)?u.rooms:[],p=Array.isArray(u.walls)?u.walls:[],m=Array.isArray(u.openings)?u.openings:[],x=Array.isArray(u.furniture)?u.furniture:[],y=Array.isArray(u.deviceAnchors)?u.deviceAnchors:[];o+=_.length,a+=p.length,c+=m.length,l+=x.length,d+=y.length,_.length===0&&n("EMPTY_FLOOR",`${g}.rooms`,`Floor "${u.id}" has no rooms yet.`,"Add at least one room polygon to this floor.",u.id);let b=new Set,M=[];for(let S=0;S<_.length;S++){let w=_[S],v=`${g}.rooms[${S}]`;if(!w||typeof w!="object"){e("INVALID_ROOM",v,"Room entry must be an object.","Provide a room with id, name, and polygon.");continue}if(r(w.id,`${v}.id`,"Room")&&b.add(w.id),(typeof w.name!="string"||!w.name.trim())&&e("MISSING_NAME",`${v}.name`,`Room "${w.id}" is missing a name.`,'Set a room name (e.g. "\u5BA2\u5385" or "Living Room").',w.id),w.type!=null&&!Cl.includes(w.type)&&n("UNKNOWN_ROOM_TYPE",`${v}.type`,`Room "${w.id}" has unrecognized type "${w.type}".`,`Use one of: ${Cl.join(", ")}.`,w.id),!Array.isArray(w.polygon)||w.polygon.length<3){e("INVALID_POLYGON",`${v}.polygon`,`Room "${w.id}" must have a polygon with at least 3 [x, z] points.`,"Provide polygon: [[x1,z1],[x2,z2],[x3,z3],...].",w.id);continue}if(w.polygon.length>be.maxPolygonVertices){e("LIMIT_EXCEEDED",`${v}.polygon`,`Room "${w.id}" polygon has ${w.polygon.length} vertices (max ${be.maxPolygonVertices}).`,"Simplify the room polygon.",w.id);continue}let A=w.polygon.findIndex(L=>!Bi(L));if(A!==-1){e("INVALID_COORDINATE",`${v}.polygon[${A}]`,`Room "${w.id}" has invalid or out-of-range coordinate at vertex ${A}.`,`Use finite [x, z] meters within \xB1${be.maxCoordinateAbs}m.`,w.id);continue}let C=Qs(w.polygon);if(C.length<3){e("DEGENERATE_POLYGON",`${v}.polygon`,`Room "${w.id}" has fewer than 3 distinct vertices.`,"Remove duplicate points and specify a valid closed polygon.",w.id);continue}if(C.length<w.polygon.length&&n("DUPLICATE_VERTICES",`${v}.polygon`,`Room "${w.id}" contains consecutive duplicate vertices.`,"Run repair_plan or remove repeated vertices.",w.id),jh(C)){e("SELF_INTERSECTING_POLYGON",`${v}.polygon`,`Room "${w.id}" polygon is self-intersecting.`,"Order vertices cleanly around the room perimeter without crossing edges.",w.id);continue}let U=oo(C);if(U<.25){e("DEGENERATE_AREA",`${v}.polygon`,`Room "${w.id}" area is too small (${pt(U,3)} m\xB2).`,"Verify coordinates are in meters (not millimeters or centimeters) and check polygon vertices.",w.id);continue}U>400&&n("UNUSUAL_ROOM_SIZE",`${v}.polygon`,`Room "${w.id}" area is unusually large (${pt(U,1)} m\xB2).`,"Double-check units are in meters rather than millimeters or centimeters.",w.id),M.push({room:w,poly:C,path:v})}for(let S=0;S<M.length;S++)for(let w=S+1;w<M.length;w++)td(M[S].poly,M[w].poly,.02)&&e("OVERLAPPING_ROOMS",M[w].path,`Rooms "${M[S].room.id}" and "${M[w].room.id}" overlap in floor area.`,"Adjust room polygons so adjacent rooms share boundary edges without overlapping interiors.",M[w].room.id);for(let S=0;S<p.length;S++){let w=p[S],v=`${g}.walls[${S}]`;if(!w||typeof w!="object"){e("INVALID_WALL",v,"Wall entry must be an object.","Provide id, start, and end.");continue}if(r(w.id,`${v}.id`,"Wall"),!Bi(w.start)||!Bi(w.end)){e("INVALID_COORDINATE",v,`Wall "${w.id}" requires valid [x, z] start and end points.`,"Provide numeric [x, z] coordinates in meters.",w.id);continue}let A=en(w.start,w.end);A<.05&&e("DEGENERATE_WALL",v,`Wall "${w.id}" is too short (${pt(A,3)}m).`,"Remove zero-length wall or verify start/end coordinates.",w.id),w.thickness!=null&&(!Number.isFinite(w.thickness)||w.thickness<be.minWallThickness||w.thickness>be.maxWallThickness)&&e("INVALID_WALL_THICKNESS",`${v}.thickness`,`Wall "${w.id}" thickness ${w.thickness}m is outside [${be.minWallThickness}, ${be.maxWallThickness}]m.`,"Use typical thickness 0.10\u20130.24m.",w.id),w.kind!=null&&!Rl.includes(w.kind)&&e("INVALID_WALL_KIND",`${v}.kind`,`Wall "${w.id}" has unknown kind "${w.kind}".`,`Use one of: ${Rl.join(", ")}.`,w.id)}for(let S=0;S<m.length;S++){let w=m[S],v=`${g}.openings[${S}]`;if(!w||typeof w!="object"){e("INVALID_OPENING",v,"Opening entry must be an object.","Provide id, kind, and either (wallId, offset, width) or (from, to).");continue}r(w.id,`${v}.id`,"Opening"),Il.includes(w.kind)||e("INVALID_OPENING_KIND",`${v}.kind`,`Opening "${w.id}" has invalid kind "${w.kind}".`,`Use one of: ${Il.join(", ")}.`,w.id),w.kind==="door"&&w.subtype&&!Pl.includes(w.subtype)&&n("UNKNOWN_SUBTYPE",`${v}.subtype`,`Door "${w.id}" has unknown subtype "${w.subtype}".`,`Use one of: ${Pl.join(", ")}.`,w.id),w.kind==="window"&&w.subtype&&!Ll.includes(w.subtype)&&n("UNKNOWN_SUBTYPE",`${v}.subtype`,`Window "${w.id}" has unknown subtype "${w.subtype}".`,`Use one of: ${Ll.join(", ")}.`,w.id),w.kind==="opening"&&w.subtype&&!Nl.includes(w.subtype)&&n("UNKNOWN_SUBTYPE",`${v}.subtype`,`Opening "${w.id}" has unknown subtype "${w.subtype}".`,`Use one of: ${Nl.join(", ")}.`,w.id);let A=typeof w.wallId=="string"&&Number.isFinite(w.offset)&&Number.isFinite(w.width),C=Bi(w.from)&&Bi(w.to);!A&&!C&&e("OPENING_LOCATION_MISSING",v,`Opening "${w.id}" must specify either (wallId, offset, width) or (from, to).`,'Provide "from": [x1,z1] and "to": [x2,z2] along a wall, or wallId + offset + width.',w.id)}for(let S=0;S<x.length;S++){let w=x[S],v=`${g}.furniture[${S}]`;if(!w||typeof w!="object"){e("INVALID_FURNITURE",v,"Furniture entry must be an object.","Provide id, type, and position.");continue}if(r(w.id,`${v}.id`,"Furniture"),Cn(w.type)||n("UNKNOWN_FURNITURE_TYPE",`${v}.type`,`Furniture "${w.id}" uses non-catalog type "${w.type}".`,"Call get_furniture_catalog to see supported parametric furniture types.",w.id),Bi(w.position)||e("INVALID_COORDINATE",`${v}.position`,`Furniture "${w.id}" needs valid [x, z] position.`,"Provide [x, z] coordinates in meters inside its room.",w.id),w.roomId&&!b.has(w.roomId)&&e("UNKNOWN_ROOM_REF",`${v}.roomId`,`Furniture "${w.id}" references unknown room "${w.roomId}" on floor "${u.id}".`,`Use an existing room ID on floor "${u.id}" or omit roomId for automatic detection.`,w.id),w.color&&!Kf.test(w.color)&&e("INVALID_COLOR",`${v}.color`,`Furniture "${w.id}" color "${w.color}" must be a 6-digit hex color.`,'Use "#rrggbb" format (e.g. "#efe6d5").',w.id),w.dimensions)for(let A of["width","depth","height"]){let C=w.dimensions[A];C!=null&&(!Number.isFinite(C)||C<=0||C>20)&&e("INVALID_DIMENSIONS",`${v}.dimensions.${A}`,`Furniture "${w.id}" ${A} (${C}m) is invalid.`,"Specify positive dimensions in meters.",w.id)}}for(let S=0;S<y.length;S++){let w=y[S],v=`${g}.deviceAnchors[${S}]`;if(!w||typeof w!="object"){e("INVALID_ANCHOR",v,"Device anchor must be an object.","Provide id, name, kind, roomId, position.");continue}r(w.id,`${v}.id`,"DeviceAnchor"),Ul.includes(w.kind)||e("INVALID_ANCHOR_KIND",`${v}.kind`,`DeviceAnchor "${w.id}" has invalid kind "${w.kind}".`,`Use one of: ${Ul.join(", ")}.`,w.id),b.has(w.roomId)||e("UNKNOWN_ROOM_REF",`${v}.roomId`,`DeviceAnchor "${w.id}" references unknown room "${w.roomId}".`,"Set roomId to a valid room on this floor.",w.id),Bi(w.position)||e("INVALID_COORDINATE",`${v}.position`,`DeviceAnchor "${w.id}" needs valid [x, z] position.`,"Provide [x, z] meters.",w.id)}}o>be.maxRooms&&e("LIMIT_EXCEEDED","$.floors",`Total rooms (${o}) exceeds limit ${be.maxRooms}.`,"Reduce room count."),a>be.maxWalls&&e("LIMIT_EXCEEDED","$.floors",`Total explicit walls (${a}) exceeds limit ${be.maxWalls}.`,"Reduce explicit wall count."),c>be.maxOpenings&&e("LIMIT_EXCEEDED","$.floors",`Total openings (${c}) exceeds limit ${be.maxOpenings}.`,"Reduce opening count."),l>be.maxFurniture&&e("LIMIT_EXCEEDED","$.floors",`Total furniture (${l}) exceeds limit ${be.maxFurniture}.`,"Reduce furniture count."),d>be.maxDeviceAnchors&&e("LIMIT_EXCEEDED","$.floors",`Total device anchors (${d}) exceeds limit ${be.maxDeviceAnchors}.`,"Reduce anchor count.");let f=null;try{f=vn(i)}catch(h){return e("NORMALIZATION_FAILED","$",`Could not build geometric model: ${h.message}`,"Fix structural errors above first."),lo(t,null)}for(let h=0;h<f.floors.length;h++){let u=f.floors[h],g=`$.floors[${h}]`,_=new Map(u.walls.map(x=>[x.id,x])),p=new Map(u.rooms.map(x=>[x.id,x])),m=new Map;for(let x=0;x<u.openings.length;x++){let y=u.openings[x],b=`${g}.openings[${x}]`;if(!y.hostAttached||!y.wallId||!_.has(y.wallId)){e("OPENING_ORPHANED",b,`Opening "${y.id}" does not lie on any wall on floor "${u.id}".`,'Move opening "from"/"to" coordinates onto an existing room boundary or wall, or run repair_plan to snap it.',y.id);continue}let M=_.get(y.wallId);y.width<.3&&e("OPENING_TOO_NARROW",b,`Opening "${y.id}" width (${y.width}m) is smaller than 0.3m.`,"Increase width to realistic dimensions (doors ~0.8\u20131.8m, windows ~0.6\u20133.0m).",y.id),(y.offset<-.02||y.offset+y.width>M.length+.02)&&e("OPENING_OUT_OF_WALL",b,`Opening "${y.id}" ([${y.offset}, ${pt(y.offset+y.width)}]m) extends past host wall "${M.id}" (length ${M.length}m).`,`Adjust offset and width so 0 <= offset and offset + width <= ${M.length}.`,y.id);let S=y.sillHeight+y.height;S>M.height+.05&&e("OPENING_EXCEEDS_WALL_HEIGHT",b,`Opening "${y.id}" top (${pt(S)}m = sill ${y.sillHeight}m + height ${y.height}m) exceeds wall height (${M.height}m).`,`Reduce opening height or sillHeight so sillHeight + height <= ${M.height}m.`,y.id),m.has(M.id)||m.set(M.id,[]),m.get(M.id).push({o:y,oPath:b})}for(let[x,y]of m){y.sort((b,M)=>b.o.offset-M.o.offset);for(let b=0;b<y.length-1;b++){let M=y[b],S=y[b+1];M.o.offset+M.o.width>S.o.offset+.02&&e("OVERLAPPING_OPENINGS",S.oPath,`Openings "${M.o.id}" and "${S.o.id}" overlap on wall "${x}".`,"Separate their positions or adjust their widths so they do not intersect.",S.o.id)}}for(let x=0;x<u.furniture.length;x++){let y=u.furniture[x],b=`${g}.furniture[${x}]`,M=Gn(y.type),S=y.roomId?p.get(y.roomId):u.rooms.find(C=>Ve(y.position,C.polygon,!0,.05));if(!S){e("FURNITURE_OUT_OF_BOUNDS",b,`Furniture "${y.id}" at [${y.position[0]}, ${y.position[1]}] is outside all rooms on floor "${u.id}".`,"Move the furniture inside its target room polygon or run repair_plan.",y.id);continue}let w=M?.mount==="wall"||M?.mount==="wall_or_surface"?.16:.08;if(!Ve(y.position,S.polygon,!0,w)){e("FURNITURE_OUTSIDE_ASSIGNED_ROOM",b,`Furniture "${y.id}" center [${y.position[0]}, ${y.position[1]}] lies outside assigned room "${S.id}".`,`Move "${y.id}" inside room "${S.id}" or update its roomId.`,y.id);continue}let A=ed(y.position,y.dimensions.width,y.dimensions.depth,y.rotation).filter(C=>!Ve(C,S.polygon,!0,.12)).length;A>0&&n("FURNITURE_PROTRUDES_WALL",b,`Furniture "${y.id}" (${y.dimensions.width}\xD7${y.dimensions.depth}m) extends slightly beyond room "${S.id}" boundary (${A}/4 corners).`,`Nudge "${y.id}" inward from the wall or reduce its dimensions.`,y.id)}for(let x=0;x<u.deviceAnchors.length;x++){let y=u.deviceAnchors[x],b=p.get(y.roomId);b&&!Ve(y.position,b.polygon,!0,.15)&&n("ANCHOR_OUTSIDE_ROOM",`${g}.deviceAnchors[${x}]`,`DeviceAnchor "${y.id}" at [${y.position[0]}, ${y.position[1]}] is outside room "${b.id}".`,`Move anchor inside room "${b.id}" or update roomId.`,y.id)}}return lo(t,f)}function lo(i,t){let e=i.filter(s=>s.severity==="error"),n=i.filter(s=>s.severity==="warning");return{valid:e.length===0,errorCount:e.length,warningCount:n.length,errors:e,warnings:n,issues:i,stats:t?{floors:t.floors.length,rooms:t.floors.reduce((s,r)=>s+r.rooms.length,0),walls:t.floors.reduce((s,r)=>s+r.walls.length,0),sharedWalls:t.floors.reduce((s,r)=>s+r.walls.filter(o=>o.rooms.length>1).length,0),openings:t.floors.reduce((s,r)=>s+r.openings.length,0),furniture:t.floors.reduce((s,r)=>s+r.furniture.length,0),deviceAnchors:t.floors.reduce((s,r)=>s+r.deviceAnchors.length,0),totalAreaM2:t.totalArea}:null,normalized:t}}var jf=new Set(["__proto__","constructor","prototype"]);function tr(i,t=0){if(t>24)throw new Error("Input nesting depth exceeds maximum allowed limit (24).");if(i===null||typeof i!="object")return i;if(Array.isArray(i))return i.map(n=>tr(n,t+1));let e={};for(let[n,s]of Object.entries(i))jf.has(n)||n==="link"||n==="tuya"||n==="stream"||n==="bindings"||(e[n]=tr(s,t+1));return e}function Qf(i,t={}){if(typeof i!="string")throw new Error("JSON input must be a string.");let e=new TextEncoder().encode(i).length,n=t.maxBytes??be.maxFileBytes;if(e>n)throw new Error(`JSON file size (${e} bytes) exceeds limit (${n} bytes).`);let s;try{s=JSON.parse(i)}catch(c){throw new SyntaxError(`Invalid JSON syntax: ${c.message}`,{cause:c})}let r=tr(s),o=t.migrateLegacy!==!1?ad(r):r,a=bi(o);return{plan:o,validation:a}}function tp(i,{indent:t=2}={}){return JSON.stringify(i,null,t)+`
`}function ep(i){let t=bi(tr(i));if(!t.valid)throw Error("Invalid v1 floor plan: "+t.errors.map(o=>o.message).join("; "));let e=t.normalized,n=e.floors.map(o=>({id:o.id,name:o.name,wallHeight:o.height,elevation:o.elevation,bounds:o.bounds})),s=e.floors.flatMap(o=>o.rooms.map(a=>({id:a.id,name:a.name,level:o.id,x:a.bounds.minX,z:a.bounds.minZ,w:a.bounds.width,d:a.bounds.depth,floor:a.floorMaterial}))),r=e.floors.flatMap(o=>(o.deviceAnchors||[]).filter(a=>a.kind==="light").map(a=>({id:a.id,name:a.name||a.id,room:a.roomId,type:a.subtype||"ceiling",pos:a.position,y:a.elevation,rot:a.rotation??0,level:o.id,outlet:!1,capabilities:[...new Set([...a.capabilities||[],"brightness"])]})));return{name:e.name,levels:n,rooms:s,lights:r,furniture:e.floors.flatMap(o=>o.furniture),bounds:e.bounds,v1:e}}function kl({model:i,demo:t=!1,initialBrightness:e}){let n=new Set,s=Object.create(null);for(let o of i.lights){let a=t?e?.get(o.id):void 0;s[o.id]={available:t,on:a!==void 0,dimmable:t,color:o.color??null,brightness:a??.8,temp:3e3}}function r(o,a){if(s[o]){Object.assign(s[o],a);for(let c of n)c({type:"light",id:o})}}return{state:{lights:s,festive:!1},on(o){return n.add(o),()=>n.delete(o)},update:r,simulate(o,a){!t||!s[o]||a!==void 0&&(!Number.isInteger(a)||a<1||a>100)||r(o,a===void 0?{on:!s[o].on}:{on:!0,brightness:a/100})}}}function zl({model:i,links:t,demo:e},n,s){let r=new Set;return i.lights.filter(o=>{if(n&&o.level&&o.level!==n||s&&o.room!==s)return!1;if(e)return!0;let a=t.get(o.id);return!a||r.has(a)?!1:(r.add(a),!0)})}var hd=Object.freeze({available:!1,on:!1,brightness:1,dimmable:!1,temp:3e3,color:null});function np(i){return i?.available!==!0||typeof i.on!="boolean"?hd:{available:!0,on:i.on,dimmable:i.dimmable===!0,brightness:Number.isFinite(i.brightness)?Math.max(0,Math.min(1,i.brightness)):1,temp:Number.isFinite(i.temp)&&i.temp>0?i.temp:3e3,color:typeof i.color=="string"&&/^#[0-9a-f]{6}$/i.test(i.color)?i.color:null}}function Vl(i,t){return i?.available!==!0||typeof i.on!="boolean"?null:t===void 0?{on:!i.on}:i.dimmable!==!0||!Number.isInteger(t)||t<1||t>100?null:{on:!0,brightness:t/100}}function ip(i,t,e=()=>{}){let{model:n,demo:s=!1}=i,r=kl(i),o=new Map,a=new Map,c=new Set,l=!1,d;if(!s)for(let{id:x}of n.lights){let y=i.links?.get(x);if(y!==void 0){if(typeof y!="string"||!y)throw Error("Invalid device key for "+x);o.set(x,y),a.has(y)||a.set(y,[]),a.get(y).push(x)}}let f={model:n,demo:s,links:o},h=x=>c.has(o.get(x));function u(x){let y=a.get(x);if(!y)return!1;let b=np(t.read(x)),M=!1;for(let S of y){let w=r.state.lights[S];Object.keys(b).some(v=>w[v]!==b[v])&&(r.update(S,b),M=!0)}return M}function g(x){if(l)return!1;let y=!1;if(x!==void 0)y=u(x);else for(let b of a.keys())y=u(b)||y;return y&&e(),y}async function _(x,y){if(l)return!1;if(s)return Vl(r.state.lights[x],y)?(r.simulate(x,y),e(),!0):!1;let b=o.get(x);if(!b||c.has(b))return!1;let M=Vl(t.read(b),y);if(!M)return!1;c.add(b);try{return e(),l?!1:await t.write(b,M)!==!1}finally{c.delete(b),l||e()}}function p(x,y,b=!1){return zl(f,x,y).map(({id:M,name:S})=>{let w=r.state.lights[M];return{id:M,name:S||M,on:w.on,percent:w.on?Math.max(1,Math.round(w.brightness*100)):0,available:!l&&w.available,dimmable:w.dimmable,busy:b||h(M)}})}function m(){l||(l=!0,c.clear(),d?.())}if(a.size){for(let x of a.keys())u(x);d=t.subscribe?.(g)}return{store:r,sync:g,send:_,controls:p,isBusy:h,dispose:m}}function vv(i,t={}){let e=structuredClone(i),n=[],s=t.snapTolerance??.03;e.schemaVersion||(e.schemaVersion="1.0",n.push({action:"set_schema_version",detail:`Set schemaVersion to "${"1.0"}".`})),e.units||(e.units="m",n.push({action:"set_units",detail:'Set units to "m".'})),e.id||(e.id="home",n.push({action:"set_id",detail:'Assigned default home id "home".'}));let r=new Set,o=(c,l)=>{let d=typeof c.id=="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/.test(c.id)?c.id:l;if(!r.has(d)){r.add(d),c.id!==d&&(n.push({action:"fix_id",from:c.id,to:d}),c.id=d);return}let f=2;for(;r.has(`${d}_${f}`);)f++;let h=`${d}_${f}`;r.add(h),n.push({action:"deduplicate_id",from:c.id,to:h}),c.id=h};for(let c=0;c<(e.floors||[]).length;c++){let l=e.floors[c];o(l,`floor_${c+1}`),(!Number.isFinite(l.height)||l.height<1.5||l.height>10)&&(l.height=2.8,n.push({action:"fix_floor_height",objectId:l.id,detail:"Reset invalid floor height to 2.8m."})),l.rooms=Array.isArray(l.rooms)?l.rooms:[],l.walls=Array.isArray(l.walls)?l.walls:[],l.openings=Array.isArray(l.openings)?l.openings:[],l.furniture=Array.isArray(l.furniture)?l.furniture:[],l.deviceAnchors=Array.isArray(l.deviceAnchors)?l.deviceAnchors:[];let d=[],f=[],h=(_,p)=>{for(let x of p)if(Math.abs(_-x)<=s)return x;let m=pt(_,3);return p.push(m),m};for(let _=0;_<l.rooms.length;_++){let p=l.rooms[_];if(o(p,`room_${_+1}`),p.name||(p.name=p.id,n.push({action:"set_room_name",objectId:p.id})),Array.isArray(p.polygon)&&p.polygon.length>=3){let m=JSON.stringify(p.polygon),y=Qs(p.polygon).map(([M,S])=>[h(M,d),h(S,f)]),b=ao(y);JSON.stringify(b)!==m&&(p.polygon=b,n.push({action:"normalize_polygon",objectId:p.id,detail:"Cleaned duplicate vertices, snapped micro-gaps (<=3cm), and normalized winding."}))}}for(let _=0;_<l.walls.length;_++)o(l.walls[_],`wall_${_+1}`);let u=vn(e).floors[c];for(let _=0;_<l.openings.length;_++){let p=l.openings[_];o(p,`${p.kind||"opening"}_${_+1}`);let m=p.wallId?u.walls.find(x=>x.id===p.wallId):null;if(!m&&Array.isArray(p.from)&&Array.isArray(p.to)){let x=[(p.from[0]+p.to[0])/2,(p.from[1]+p.to[1])/2],y=null,b=.35;for(let M of u.walls){let S=_n(x,M.start,M.end);S.distance<b&&(b=S.distance,y=M)}if(y){m=y;let M=_n(p.from,y.start,y.end),S=_n(p.to,y.start,y.end),w=Math.min(M.along,S.along),v=Math.max(M.along,S.along),A=(y.end[0]-y.start[0])/y.length,C=(y.end[1]-y.start[1])/y.length;p.wallId=y.id,p.offset=pt(Math.max(0,w)),p.width=pt(Math.max(.4,Math.min(y.length-p.offset,v-w||en(p.from,p.to)))),p.from=[pt(y.start[0]+A*p.offset),pt(y.start[1]+C*p.offset)],p.to=[pt(y.start[0]+A*(p.offset+p.width)),pt(y.start[1]+C*(p.offset+p.width))],n.push({action:"snap_opening_to_wall",objectId:p.id,wallId:y.id})}}if(m){let x=p.sillHeight??(p.kind==="window"?.85:0),y=p.height??(p.kind==="window"?1.4:2.1);if(x+y>m.height){let b=pt(Math.max(.4,m.height-x-.05));p.height=b,n.push({action:"clamp_opening_height",objectId:p.id,height:b})}if(Number.isFinite(p.offset)&&Number.isFinite(p.width)&&p.offset+p.width>m.length){p.offset=pt(Math.max(0,Math.min(p.offset,m.length-.4))),p.width=pt(Math.max(.4,Math.min(p.width,m.length-p.offset)));let b=(m.end[0]-m.start[0])/m.length,M=(m.end[1]-m.start[1])/m.length;p.from=[pt(m.start[0]+b*p.offset),pt(m.start[1]+M*p.offset)],p.to=[pt(m.start[0]+b*(p.offset+p.width)),pt(m.start[1]+M*(p.offset+p.width))],n.push({action:"clamp_opening_width",objectId:p.id,offset:p.offset,width:p.width})}}}let g=new Map(l.rooms.map(_=>[_.id,_]));for(let _=0;_<l.furniture.length;_++){let p=l.furniture[_];if(o(p,`furn_${_+1}`),!Array.isArray(p.position))continue;let m=p.roomId?g.get(p.roomId):null;if(m||(m=l.rooms.find(x=>Ve(p.position,x.polygon,!0,.05)),m&&(p.roomId=m.id,n.push({action:"assign_furniture_room",objectId:p.id,roomId:m.id}))),!m&&l.rooms.length&&(m=l.rooms.reduce((x,y)=>en(p.position,oi(y.polygon))<en(p.position,oi(x.polygon))?y:x),p.roomId=m.id,n.push({action:"assign_nearest_room",objectId:p.id,roomId:m.id})),m&&!Ve(p.position,m.polygon,!0,.05)){let x=nd(p.position,m.polygon,.25);n.push({action:"nudge_furniture_inside",objectId:p.id,from:p.position,to:x}),p.position=x}}for(let _=0;_<l.deviceAnchors.length;_++)o(l.deviceAnchors[_],`anchor_${_+1}`)}let a=bi(e);return{plan:e,repairs:n,repairCount:n.length,validation:a}}function ki(i,t){if(!i.floors?.length)throw new Error("Plan has no floors. Call add_floor first.");if(!t)return i.floors[0];let e=i.floors.find(n=>n.id===t);if(!e)throw new Error(`Unknown floorId "${t}". Available floors: ${i.floors.map(n=>n.id).join(", ")}`);return e}function nn(i,t){for(let e=0;e<i.floors.length;e++){let n=i.floors[e];if(n.id===t)return{kind:"floor",floor:n,floorIndex:e,item:n};for(let[s,r]of[["rooms","room"],["walls","wall"],["openings","opening"],["furniture","furniture"],["deviceAnchors","deviceAnchor"]]){let o=n[s]||[],a=o.findIndex(c=>c.id===t);if(a!==-1)return{kind:r,floor:n,floorIndex:e,list:o,index:a,item:o[a]}}}return null}function rs(i){return i.rooms||=[],i.walls||=[],i.openings||=[],i.furniture||=[],i.deviceAnchors||=[],i}function os(i,t){let e=new Set([i.id]);for(let s of i.floors||[]){e.add(s.id);for(let r of["rooms","walls","openings","furniture","deviceAnchors"])for(let o of s[r]||[])e.add(o.id)}if(!e.has(t))return t;let n=2;for(;e.has(`${t}_${n}`);)n++;return`${t}_${n}`}function sp(i,t){if(!t||typeof t!="object"||typeof t.op!="string")throw new Error('Each operation must be an object with an "op" string.');switch(t.op){case"add_floor":{let e=t.id||os(i,`floor_${(i.floors?.length||0)+1}`);if(nn(i,e))throw new Error(`Floor id "${e}" already exists.`);let n={id:e,name:t.name||`Floor ${(i.floors?.length||0)+1}`,levelIndex:t.levelIndex??(i.floors?.length||0),height:t.height??2.8,...t.interiorWallHeight!=null?{interiorWallHeight:t.interiorWallHeight}:{},...t.haFloorId?{haFloorId:t.haFloorId}:{},rooms:[],walls:[],openings:[],furniture:[],deviceAnchors:[]};return i.floors.push(n),{op:t.op,objectId:e}}case"add_room":{let e=rs(ki(i,t.floorId)),n=t.id||os(i,t.type||"room");if(nn(i,n))throw new Error(`Object id "${n}" already exists.`);let s=Array.isArray(t.polygon)?t.polygon:Array.isArray(t.rect)?Oi(t.rect):null;if(!s||s.length<3)throw new Error(`add_room "${n}" requires polygon (at least 3 [x,z] points) or rect [x,z,w,d].`);let r={id:n,name:t.name||n,type:t.type||"other",polygon:s,floorMaterial:t.floorMaterial||"light_oak",wallMaterial:t.wallMaterial||"warm_white",...t.ceilingHeight!=null?{ceilingHeight:t.ceilingHeight}:{},...t.openSides?{openSides:t.openSides}:{},...t.haAreaId?{haAreaId:t.haAreaId}:{},...t.aliases?{aliases:t.aliases}:{},...t.confidence!=null?{confidence:t.confidence}:{},...t.estimated!=null?{estimated:t.estimated}:{},...t.uncertain!=null?{uncertain:t.uncertain}:{},...t.notes?{notes:t.notes}:{}};return e.rooms.push(r),{op:t.op,floorId:e.id,objectId:n}}case"update_room":{let e=nn(i,t.roomId||t.id);if(!e||e.kind!=="room")throw new Error(`Room "${t.roomId||t.id}" not found.`);let n=t.patch||t,s=e.item;for(let r of["name","type","floorMaterial","wallMaterial","ceilingHeight","openSides","haAreaId","aliases","confidence","estimated","uncertain","notes"])n[r]!==void 0&&(s[r]=n[r]);return Array.isArray(n.polygon)?s.polygon=n.polygon:Array.isArray(n.rect)&&(s.polygon=Oi(n.rect)),{op:t.op,floorId:e.floor.id,objectId:s.id}}case"expand_room":{let e=nn(i,t.roomId||t.id);if(!e||e.kind!=="room")throw new Error(`Room "${t.roomId||t.id}" not found.`);let n=e.item,s=t.direction,r=Number(t.delta??t.amount);if(!["east","west","north","south"].includes(s)||!Number.isFinite(r))throw new Error("expand_room requires direction (east|west|north|south) and numeric delta (meters).");let o=Xn(n.polygon),a=.04,c=s==="east"?o.maxX:s==="west"?o.minX:s==="south"?o.maxZ:o.minZ,l=s==="east"||s==="west"?0:1,f=pt(c+(s==="east"||s==="south"?1:-1)*r),h=u=>{if(Math.abs(u[l]-c)<=a){let g=[...u];return g[l]=f,g}return u};if(n.polygon=n.polygon.map(h),t.adjustAdjacent!==!1){for(let u of e.floor.rooms){if(u.id===n.id)continue;let g=Xn(u.polygon);(l===0?Math.min(o.maxZ,g.maxZ)-Math.max(o.minZ,g.minZ)>.05:Math.min(o.maxX,g.maxX)-Math.max(o.minX,g.minX)>.05)&&(u.polygon=u.polygon.map(p=>{let m=p[1-l];if((l===0?m>=o.minZ-a&&m<=o.maxZ+a:m>=o.minX-a&&m<=o.maxX+a)&&Math.abs(p[l]-c)<=a){let y=[...p];return y[l]=f,y}return p}))}for(let u of e.floor.openings||[])Array.isArray(u.from)&&Array.isArray(u.to)&&Math.abs(u.from[l]-c)<=a&&Math.abs(u.to[l]-c)<=a&&(u.from=[...u.from],u.to=[...u.to],u.from[l]=f,u.to[l]=f,delete u.wallId,delete u.offset)}return{op:t.op,floorId:e.floor.id,objectId:n.id,direction:s,delta:r,newEdge:f}}case"add_wall":{let e=rs(ki(i,t.floorId)),n=t.id||os(i,"wall");if(nn(i,n))throw new Error(`Wall id "${n}" already exists.`);if(!Array.isArray(t.start)||!Array.isArray(t.end))throw new Error(`add_wall "${n}" requires start [x,z] and end [x,z].`);let s={id:n,start:t.start,end:t.end,thickness:t.thickness??(t.kind==="exterior"?.2:t.kind==="load_bearing"?.24:.12),...t.height!=null?{height:t.height}:{},kind:t.kind||"partition",material:t.material||"warm_white",...t.rooms?{rooms:t.rooms}:{},...t.confidence!=null?{confidence:t.confidence}:{},...t.uncertain!=null?{uncertain:t.uncertain}:{},...t.notes?{notes:t.notes}:{}};return e.walls.push(s),{op:t.op,floorId:e.id,objectId:n}}case"update_wall":{let e=nn(i,t.wallId||t.id),n=t.patch||t;if(e&&e.kind==="wall"){let r=e.item;for(let o of["start","end","thickness","height","kind","material","rooms","confidence","estimated","uncertain","notes"])n[o]!==void 0&&(r[o]=n[o]);return{op:t.op,floorId:e.floor.id,objectId:r.id}}let s=vn(i);for(let r=0;r<s.floors.length;r++){let o=s.floors[r].walls.find(a=>a.id===(t.wallId||t.id));if(o){let a=rs(i.floors[r]),c={id:o.id,start:n.start||o.start,end:n.end||o.end,thickness:n.thickness??o.thickness,height:n.height??o.height,kind:n.kind??o.kind,material:n.material??o.material,rooms:o.rooms,...n.confidence!=null?{confidence:n.confidence}:{},...n.uncertain!=null?{uncertain:n.uncertain}:{},...n.notes!=null?{notes:n.notes}:{}};return a.walls.push(c),{op:t.op,floorId:a.id,objectId:c.id}}}throw new Error(`Wall "${t.wallId||t.id}" not found.`)}case"add_door":case"add_window":case"add_opening":{let e=rs(ki(i,t.floorId)),n=t.op==="add_door"?"door":t.op==="add_window"?"window":t.kind||"opening",s=t.id||os(i,n);if(nn(i,s))throw new Error(`Opening id "${s}" already exists.`);let r={id:s,kind:n,subtype:t.subtype||(n==="door"?"single":n==="window"?"standard":"open_passage"),...t.wallId?{wallId:t.wallId}:{},...t.offset!=null?{offset:t.offset}:{},...t.width!=null?{width:t.width}:{},...t.from?{from:t.from}:{},...t.to?{to:t.to}:{},...t.sillHeight!=null?{sillHeight:t.sillHeight}:{},...t.height!=null?{height:t.height}:{},...t.swing?{swing:t.swing}:{},...t.bayDepth!=null?{bayDepth:t.bayDepth}:{},...t.material?{material:t.material}:{},...t.confidence!=null?{confidence:t.confidence}:{},...t.estimated!=null?{estimated:t.estimated}:{},...t.uncertain!=null?{uncertain:t.uncertain}:{},...t.notes?{notes:t.notes}:{}};return e.openings.push(r),{op:t.op,floorId:e.id,objectId:s}}case"update_opening":{let e=nn(i,t.openingId||t.id);if(!e||e.kind!=="opening")throw new Error(`Opening "${t.openingId||t.id}" not found.`);let n=t.patch||t,s=e.item;for(let r of["kind","subtype","wallId","offset","width","from","to","sillHeight","height","swing","bayDepth","material","confidence","estimated","uncertain","notes"])n[r]!==void 0&&(s[r]=n[r]);return{op:t.op,floorId:e.floor.id,objectId:s.id}}case"add_furniture":{let e=rs(ki(i,t.floorId)),n=Cn(t.type)||t.type,s=Gn(n),r=t.id||os(i,n||"furniture");if(nn(i,r))throw new Error(`Furniture id "${r}" already exists.`);if(!Array.isArray(t.position)||t.position.length!==2)throw new Error(`add_furniture "${r}" requires position: [x, z].`);let o={id:r,type:n,...t.subtype?{subtype:t.subtype}:s?.subtypes?.[0]?{subtype:s.subtypes[0]}:{},...t.name?{name:t.name}:{},...t.roomId?{roomId:t.roomId}:{},position:[pt(t.position[0]),pt(t.position[1])],...t.elevation!=null?{elevation:t.elevation}:{},rotation:t.rotation??0,dimensions:{width:t.dimensions?.width??t.width??s?.dimensions.width??.8,depth:t.dimensions?.depth??t.depth??s?.dimensions.depth??.6,height:t.dimensions?.height??t.height??s?.dimensions.height??.75},...t.material?{material:t.material}:{},...t.color?{color:t.color}:{},...t.deviceAnchorId?{deviceAnchorId:t.deviceAnchorId}:{},...t.tags?{tags:t.tags}:{},...t.confidence!=null?{confidence:t.confidence}:{},...t.estimated!=null?{estimated:t.estimated}:{},...t.uncertain!=null?{uncertain:t.uncertain}:{},...t.notes?{notes:t.notes}:{}};return e.furniture.push(o),{op:t.op,floorId:e.id,objectId:r}}case"move_furniture":{let e=nn(i,t.furnitureId||t.id);if(!e||e.kind!=="furniture")throw new Error(`Furniture "${t.furnitureId||t.id}" not found.`);if(Array.isArray(t.position)&&t.position.length===2)e.item.position=[pt(t.position[0]),pt(t.position[1])];else if(Array.isArray(t.delta)&&t.delta.length===2)e.item.position=[pt(e.item.position[0]+t.delta[0]),pt(e.item.position[1]+t.delta[1])];else throw new Error("move_furniture requires position [x,z] or delta [dx,dz].");return t.elevation!=null&&(e.item.elevation=t.elevation),t.roomId!==void 0&&(e.item.roomId=t.roomId),{op:t.op,floorId:e.floor.id,objectId:e.item.id,position:e.item.position}}case"resize_furniture":{let e=nn(i,t.furnitureId||t.id);if(!e||e.kind!=="furniture")throw new Error(`Furniture "${t.furnitureId||t.id}" not found.`);e.item.dimensions||={};let n=t.dimensions||t;for(let s of["width","depth","height"])Number.isFinite(n[s])&&(e.item.dimensions[s]=pt(n[s]));return{op:t.op,floorId:e.floor.id,objectId:e.item.id,dimensions:e.item.dimensions}}case"rotate_furniture":{let e=nn(i,t.furnitureId||t.id);if(!e||e.kind!=="furniture")throw new Error(`Furniture "${t.furnitureId||t.id}" not found.`);if(Number.isFinite(t.rotation))e.item.rotation=(t.rotation%360+360)%360;else if(Number.isFinite(t.delta))e.item.rotation=(((e.item.rotation||0)+t.delta)%360+360)%360;else throw new Error("rotate_furniture requires numeric rotation or delta (degrees).");return{op:t.op,floorId:e.floor.id,objectId:e.item.id,rotation:e.item.rotation}}case"update_furniture":{let e=nn(i,t.furnitureId||t.id);if(!e||e.kind!=="furniture")throw new Error(`Furniture "${t.furnitureId||t.id}" not found.`);let n=t.patch||t;for(let s of["type","subtype","name","roomId","position","elevation","rotation","dimensions","material","color","deviceAnchorId","tags","confidence","estimated","uncertain","notes"])n[s]!==void 0&&(e.item[s]=n[s]);return{op:t.op,floorId:e.floor.id,objectId:e.item.id}}case"clear_furniture":{let e=0,n=t.floorId?[ki(i,t.floorId)]:i.floors;for(let s of n){let r=(s.furniture||[]).length;s.furniture=(s.furniture||[]).filter(o=>t.roomId&&o.roomId!==t.roomId?!0:t.decorativeOnly?!(Kh.has(o.type)||Array.isArray(o.tags)&&o.tags.includes("decorative")):!!(Array.isArray(t.types)&&t.types.length&&!t.types.includes(o.type))),e+=r-s.furniture.length}return{op:t.op,removedCount:e}}case"add_device_anchor":{let e=rs(ki(i,t.floorId)),n=t.id||os(i,`${t.roomId||"dev"}_${t.kind||"light"}`);if(nn(i,n))throw new Error(`DeviceAnchor id "${n}" already exists.`);let s={id:n,name:t.name||n,kind:t.kind||"light",subtype:t.subtype||(t.kind==="light"?"ceiling":"standard"),roomId:t.roomId,position:t.position,...t.elevation!=null?{elevation:t.elevation}:{},...t.rotation!=null?{rotation:t.rotation}:{},...t.length!=null?{length:t.length}:{},...t.capabilities?{capabilities:t.capabilities}:{},...t.suggestedHaEntityId?{suggestedHaEntityId:t.suggestedHaEntityId}:{},...t.notes?{notes:t.notes}:{}};return e.deviceAnchors.push(s),{op:t.op,floorId:e.id,objectId:n}}case"set_floor_material":{if(!t.material)throw new Error("set_floor_material requires material id.");let e=0,n=t.floorId?[ki(i,t.floorId)]:i.floors;for(let s of n)for(let r of s.rooms||[])t.roomId&&r.id!==t.roomId||Array.isArray(t.roomTypes)&&t.roomTypes.length&&!t.roomTypes.includes(r.type)||(r.floorMaterial=t.material,e++);return{op:t.op,updatedRooms:e,material:t.material}}case"set_theme":return i.theme=t.theme,{op:t.op,theme:t.theme};case"calibrate_scale":{let e=Number(t.factor),n=t.description||"Manual scale calibration";if(!Number.isFinite(e)&&t.wallId&&Number.isFinite(t.realLengthMeters)){let r=vn(i),o=null;for(let a of r.floors)if(o=a.walls.find(c=>c.id===t.wallId),o)break;if(!o||o.length<=.01)throw new Error(`Wall "${t.wallId}" not found for calibration.`);e=t.realLengthMeters/o.length,n=`Wall ${t.wallId} calibrated to ${t.realLengthMeters}m`}else!Number.isFinite(e)&&Number.isFinite(t.currentLengthMeters)&&Number.isFinite(t.realLengthMeters)&&(e=t.realLengthMeters/t.currentLengthMeters);if(!Number.isFinite(e)||e<=.05||e>20)throw new Error(`Invalid scale calibration factor: ${e}.`);let s=[0,0];for(let r of i.floors){for(let o of r.rooms||[])o.polygon=o.polygon.map(a=>vi(a,e,s));for(let o of r.walls||[])o.start=vi(o.start,e,s),o.end=vi(o.end,e,s);for(let o of r.openings||[])Array.isArray(o.from)&&(o.from=vi(o.from,e,s)),Array.isArray(o.to)&&(o.to=vi(o.to,e,s)),Number.isFinite(o.offset)&&(o.offset=pt(o.offset*e)),Number.isFinite(o.width)&&(o.width=pt(o.width*e));for(let o of r.furniture||[])o.position=vi(o.position,e,s);for(let o of r.deviceAnchors||[])o.position=vi(o.position,e,s)}return i.metadata={...i.metadata||{},scaleCalibrated:!0,estimatedDimensions:!1,scaleReference:{description:n,...t.wallId?{wallId:t.wallId}:{},...Number.isFinite(t.realLengthMeters)?{measuredMeters:t.realLengthMeters}:{}}},{op:t.op,factor:pt(e,5)}}case"remove_object":{let e=t.objectId||t.id,n=nn(i,e);if(!n)throw new Error(`Object "${e}" not found.`);if(n.kind==="floor"){if(i.floors.length<=1)throw new Error("Cannot remove the only floor in the plan.");i.floors.splice(n.floorIndex,1)}else n.list.splice(n.index,1);return{op:t.op,removedKind:n.kind,objectId:e}}default:throw new Error(`Unsupported operation "${t.op}".`)}}function Tv(i,t,e={}){let{dryRun:n=!1,expectedRevision:s=null,strictValidation:r=!1}=e,o=i?.metadata?.revision??0;if(s!=null&&o!==s)return{ok:!1,error:{code:"REVISION_CONFLICT",message:`Expected revision ${s}, but current revision is ${o}.`,suggestion:"Fetch the latest plan with get_plan or get_plan_summary and retry with the updated revision."},currentRevision:o};if(!Array.isArray(t)||t.length===0)return{ok:!1,error:{code:"EMPTY_OPERATIONS",message:"operations must be a non-empty array.",suggestion:"Provide one or more modeling operations."}};let a=structuredClone(i),c=[];try{for(let d=0;d<t.length;d++)c.push(sp(a,t[d]))}catch(d){return{ok:!1,rolledBack:!0,failedOperationIndex:c.length,error:{code:"OPERATION_FAILED",message:d.message,suggestion:"Inspect the failing operation parameters and retry; no partial changes were applied."}}}let l=bi(a);return r&&!l.valid?{ok:!1,rolledBack:!0,error:{code:"VALIDATION_FAILED",message:`Transaction produced ${l.errorCount} validation error(s).`,suggestion:"Fix the reported validation issues or run with strictValidation: false on a draft and call repair_plan."},validation:l}:(n||(a.metadata={...a.metadata||{},revision:o+1,updatedAt:new Date().toISOString()}),{ok:!0,dryRun:n,revision:n?o:a.metadata.revision,appliedCount:c.length,results:c,plan:a,validation:l})}var Kd=0,Xc=1,jd=2;var Zi=1,Qd=2,Vs=3,ti=0,an=1,ei=2,ni=0,Hs=1,$c=2,qc=3,Yc=4,tu=5;var Ji=100,eu=101,nu=102,iu=103,su=104,ru=200,ou=201,au=202,lu=203,Zc=204,Jc=205,cu=206,hu=207,du=208,uu=209,fu=210,pu=211,mu=212,gu=213,xu=214,Ho=0,Go=1,Wo=2,Es=3,Xo=4,$o=5,qo=6,Yo=7,Kc=0,_u=1,yu=2,Fn=0,jc=1,Qc=2,th=3,Gr=4,eh=5,nh=6,ih=7;var sh=300,Ni=301,Ki=302,Ta=303,Ca=304,Wr=306,As=1e3,qn=1001,Zo=1002,We=1003,vu=1004;var Xr=1005;var qe=1006,Ra=1007;var Di=1008;var cn=1009,rh=1010,oh=1011,Gs=1012,Ia=1013,On=1014,wn=1015,Bn=1016,Pa=1017,La=1018,Ws=1020,ah=35902,lh=35899,ch=1021,hh=1022,En=1023,Zn=1026,Ui=1027,Na=1028,Da=1029,Fi=1030,Ua=1031;var Fa=1033,$r=33776,qr=33777,Yr=33778,Zr=33779,Oa=35840,Ba=35841,ka=35842,za=35843,Va=36196,Ha=37492,Ga=37496,Wa=37488,Xa=37489,Jr=37490,$a=37491,qa=37808,Ya=37809,Za=37810,Ja=37811,Ka=37812,ja=37813,Qa=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,ol=37821,al=36492,ll=36494,cl=36495,hl=36283,dl=36284,Kr=36285,ul=36286;var ur=2300,Jo=2301,zo=2302,mc=2303,gc=2400,xc=2401,_c=2402;var bu=3200;var fl=0,Mu=1,kn="",$e="srgb",fr="srgb-linear",pr="linear",_e="srgb";var Vo=7680;var Su=519,wu=512,Eu=513,Au=514,pl=515,Tu=516,Cu=517,ml=518,Ru=519,dh=35044,rp=35048;var uh="300 es",Nn=2e3,Ts=2001;function op(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ap(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){let i=mr("canvas");return i.style.display="block",i}var dd={},Cs=null;function gr(...i){let t="THREE."+i.shift();Cs?Cs("log",t,...i):console.log(t,...i)}function Pu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Pu(i);let t="THREE."+i.shift();if(Cs)Cs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=Pu(i);let t="THREE."+i.shift();if(Cs)Cs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wi(...i){let t=i.join(" ");t in dd||(dd[t]=!0,Kt(...i))}function Lu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nu={[Ho]:Go,[Wo]:qo,[Xo]:Yo,[Es]:$o,[Go]:Ho,[qo]:Wo,[Yo]:Xo,[$o]:Es},Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=1234567,Ss=Math.PI/180,Xi=180/Math.PI;function Yn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function fh(i,t){return(i%t+t)%t}function lp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function cp(i,t,e){return i!==t?(e-i)/(t-i):0}function cr(i,t,e){return(1-e)*i+e*t}function hp(i,t,e,n){return cr(i,t,1-Math.exp(-e*n))}function dp(i,t=1){return t-Math.abs(fh(i,t*2)-t)}function up(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function fp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function pp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mp(i,t){return i+Math.random()*(t-i)}function gp(i){return i*(.5-Math.random())}function xp(i){i!==void 0&&(ud=i);let t=ud+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _p(i){return i*Ss}function yp(i){return i*Xi}function vp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function bp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),d=o((t+n)/2),f=r((t-n)/2),h=o((t-n)/2),u=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*d,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*d,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*d,a*l);break;case"XZX":i.set(a*d,c*g,c*u,a*l);break;case"YXY":i.set(c*u,a*d,c*g,a*l);break;case"ZYZ":i.set(c*g,c*u,a*d,a*l);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var gi={DEG2RAD:Ss,RAD2DEG:Xi,generateUUID:Yn,clamp:ie,euclideanModulo:fh,mapLinear:lp,inverseLerp:cp,lerp:cr,damp:hp,pingpong:dp,smoothstep:up,smootherstep:fp,randInt:pp,randFloat:mp,randFloatSpread:gp,seededRandom:xp,degToRad:_p,radToDeg:yp,isPowerOfTwo:vp,ceilPowerOfTwo:bp,floorPowerOfTwo:Mp,setQuaternionFromProperEuler:Sp,normalize:Me,denormalize:Ln},gt=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],d=n[s+2],f=n[s+3],h=r[o+0],u=r[o+1],g=r[o+2],_=r[o+3];if(f!==_||c!==h||l!==u||d!==g){let p=c*h+l*u+d*g+f*_;p<0&&(h=-h,u=-u,g=-g,_=-_,p=-p);let m=1-a;if(p<.9995){let x=Math.acos(p),y=Math.sin(x);m=Math.sin(m*x)/y,a=Math.sin(a*x)/y,c=c*m+h*a,l=l*m+u*a,d=d*m+g*a,f=f*m+_*a}else{c=c*m+h*a,l=l*m+u*a,d=d*m+g*a,f=f*m+_*a;let x=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=x,l*=x,d*=x,f*=x}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],f=r[o],h=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+d*f+c*u-l*h,t[e+1]=c*g+d*h+l*f-a*u,t[e+2]=l*g+d*u+a*h-c*f,t[e+3]=d*g-a*f-c*h-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),f=a(r/2),h=c(n/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*d*f+l*u*g,this._y=l*u*f-h*d*g,this._z=l*d*g+h*u*f,this._w=l*d*f-h*u*g;break;case"YXZ":this._x=h*d*f+l*u*g,this._y=l*u*f-h*d*g,this._z=l*d*g-h*u*f,this._w=l*d*f+h*u*g;break;case"ZXY":this._x=h*d*f-l*u*g,this._y=l*u*f+h*d*g,this._z=l*d*g+h*u*f,this._w=l*d*f-h*u*g;break;case"ZYX":this._x=h*d*f-l*u*g,this._y=l*u*f+h*d*g,this._z=l*d*g-h*u*f,this._w=l*d*f+h*u*g;break;case"YZX":this._x=h*d*f+l*u*g,this._y=l*u*f+h*d*g,this._z=l*d*g-h*u*f,this._w=l*d*f-h*u*g;break;case"XZY":this._x=h*d*f-l*u*g,this._y=l*u*f-h*d*g,this._z=l*d*g+h*u*f,this._w=l*d*f+h*u*g;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],f=e[10],h=n+a+f;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(d-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+d)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-n*l,this._z=r*d+o*l+n*c-s*a,this._w=o*d-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),d=Math.sin(l);c=Math.sin(c*l)/d,e=Math.sin(e*l)/d,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),d=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*d,this.y=n+c*d+a*l-r*f,this.z=s+c*f+r*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hl.copy(this).projectOnVector(t),this.sub(Hl)}reflect(t){return this.sub(Hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hl=new P,fd=new Kn,ne=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],d=n[4],f=n[7],h=n[2],u=n[5],g=n[8],_=s[0],p=s[3],m=s[6],x=s[1],y=s[4],b=s[7],M=s[2],S=s[5],w=s[8];return r[0]=o*_+a*x+c*M,r[3]=o*p+a*y+c*S,r[6]=o*m+a*b+c*w,r[1]=l*_+d*x+f*M,r[4]=l*p+d*y+f*S,r[7]=l*m+d*b+f*w,r[2]=h*_+u*x+g*M,r[5]=h*p+u*y+g*S,r[8]=h*m+u*b+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-n*r*d+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],f=d*o-a*l,h=a*c-d*r,u=l*r-o*c,g=e*f+n*h+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*l-d*n)*_,t[2]=(a*n-s*o)*_,t[3]=h*_,t[4]=(d*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gl.makeScale(t,e)),this}rotate(t){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gl.makeRotation(-t)),this}translate(t,e){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new ne,pd=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){let i={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Wi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Wi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fr]:{primaries:t,whitePoint:n,transfer:pr,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}var ue=wp();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,Ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{as===void 0&&(as=mr("canvas")),as.width=t.width,as.height=t.height;let s=as.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=as}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,Rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Yn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wl(s[o].image)):r.push(Wl(s[o]))}else r=Wl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Ap=0,Xl=new P,rn=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=qe,o=Di,a=En,c=cn,l=i.DEFAULT_ANISOTROPY,d=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Yn(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case Zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case Zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=sh;rn.DEFAULT_ANISOTROPY=1;var Pe=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],d=c[4],f=c[8],h=c[1],u=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(d-h)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,b=(u+1)/2,M=(m+1)/2,S=(d+h)/4,w=(f+_)/4,v=(g+p)/4;return y>b&&y>M?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=w/n):b>M?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=v/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=w/r,s=v/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(h-d)*(h-d));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(f-_)/x,this.z=(h-d)/x,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends Jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new rn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xr=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,d,f,h,u,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,d,f,h,u,g,_,p)}set(t,e,n,s,r,o,a,c,l,d,f,h,u,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=f,m[14]=h,m[3]=u,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*d,u=o*f,g=a*d,_=a*f;e[0]=c*d,e[4]=-c*f,e[8]=l,e[1]=u+g*l,e[5]=h-_*l,e[9]=-a*c,e[2]=_-h*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*d,u=c*f,g=l*d,_=l*f;e[0]=h+_*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*d,e[9]=-a,e[2]=u*a-g,e[6]=_+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*d,u=c*f,g=l*d,_=l*f;e[0]=h-_*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*d,e[9]=_-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*d,u=o*f,g=a*d,_=a*f;e[0]=c*d,e[4]=g*l-u,e[8]=h*l+_,e[1]=c*f,e[5]=_*l+h,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,u=o*l,g=a*c,_=a*l;e[0]=c*d,e[4]=_-h*f,e[8]=g*f+u,e[1]=f,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=u*f+g,e[10]=h-_*f}else if(t.order==="XZY"){let h=o*c,u=o*l,g=a*c,_=a*l;e[0]=c*d,e[4]=-f,e[8]=l*d,e[1]=h*f+_,e[5]=o*d,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*d,e[10]=_*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tp,t,Cp)}lookAt(t,e,n){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Mi.crossVectors(n,hn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Mi.crossVectors(n,hn)),Mi.normalize(),co.crossVectors(hn,Mi),s[0]=Mi.x,s[4]=co.x,s[8]=hn.x,s[1]=Mi.y,s[5]=co.y,s[9]=hn.y,s[2]=Mi.z,s[6]=co.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],d=n[1],f=n[5],h=n[9],u=n[13],g=n[2],_=n[6],p=n[10],m=n[14],x=n[3],y=n[7],b=n[11],M=n[15],S=s[0],w=s[4],v=s[8],A=s[12],C=s[1],U=s[5],L=s[9],N=s[13],I=s[2],z=s[6],F=s[10],W=s[14],tt=s[3],Y=s[7],O=s[11],V=s[15];return r[0]=o*S+a*C+c*I+l*tt,r[4]=o*w+a*U+c*z+l*Y,r[8]=o*v+a*L+c*F+l*O,r[12]=o*A+a*N+c*W+l*V,r[1]=d*S+f*C+h*I+u*tt,r[5]=d*w+f*U+h*z+u*Y,r[9]=d*v+f*L+h*F+u*O,r[13]=d*A+f*N+h*W+u*V,r[2]=g*S+_*C+p*I+m*tt,r[6]=g*w+_*U+p*z+m*Y,r[10]=g*v+_*L+p*F+m*O,r[14]=g*A+_*N+p*W+m*V,r[3]=x*S+y*C+b*I+M*tt,r[7]=x*w+y*U+b*z+M*Y,r[11]=x*v+y*L+b*F+M*O,r[15]=x*A+y*N+b*W+M*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],f=t[6],h=t[10],u=t[14],g=t[3],_=t[7],p=t[11],m=t[15],x=c*u-l*h,y=a*u-l*f,b=a*h-c*f,M=o*u-l*d,S=o*h-c*d,w=o*f-a*d;return e*(_*x-p*y+m*b)-n*(g*x-p*M+m*S)+s*(g*y-_*M+m*w)-r*(g*b-_*S+p*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],d=t[10];return e*(o*d-a*l)-n*(r*d-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],f=t[9],h=t[10],u=t[11],g=t[12],_=t[13],p=t[14],m=t[15],x=e*a-n*o,y=e*c-s*o,b=e*l-r*o,M=n*c-s*a,S=n*l-r*a,w=s*l-r*c,v=d*_-f*g,A=d*p-h*g,C=d*m-u*g,U=f*p-h*_,L=f*m-u*_,N=h*m-u*p,I=x*N-y*L+b*U+M*C-S*A+w*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return t[0]=(a*N-c*L+l*U)*z,t[1]=(s*L-n*N-r*U)*z,t[2]=(_*w-p*S+m*M)*z,t[3]=(h*S-f*w-u*M)*z,t[4]=(c*C-o*N-l*A)*z,t[5]=(e*N-s*C+r*A)*z,t[6]=(p*b-g*w-m*y)*z,t[7]=(d*w-h*b+u*y)*z,t[8]=(o*L-a*C+l*v)*z,t[9]=(n*C-e*L-r*v)*z,t[10]=(g*S-_*b+m*x)*z,t[11]=(f*b-d*S-u*x)*z,t[12]=(a*A-o*U-c*v)*z,t[13]=(e*U-n*A+s*v)*z,t[14]=(_*y-g*M-p*x)*z,t[15]=(d*M-f*y+h*x)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,d=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,d=o+o,f=a+a,h=r*l,u=r*d,g=r*f,_=o*d,p=o*f,m=a*f,x=c*l,y=c*d,b=c*f,M=n.x,S=n.y,w=n.z;return s[0]=(1-(_+m))*M,s[1]=(u+b)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(u-b)*S,s[5]=(1-(h+m))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(g+y)*w,s[9]=(p-x)*w,s[10]=(1-(h+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ls.set(s[0],s[1],s[2]).length(),a=ls.set(s[4],s[5],s[6]).length(),c=ls.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Rn.copy(this);let l=1/o,d=1/a,f=1/c;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=d,Rn.elements[5]*=d,Rn.elements[6]*=d,Rn.elements[8]*=f,Rn.elements[9]*=f,Rn.elements[10]*=f,e.setFromRotationMatrix(Rn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Nn,c=!1){let l=this.elements,d=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Nn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ts)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn,c=!1){let l=this.elements,d=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),u=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Nn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ts)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ls=new P,Rn=new ye,Tp=new P(0,0,0),Cp=new P(1,1,1),Mi=new P,co=new P,hn=new P,gd=new ye,xd=new Kn,pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],f=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xd.setFromEuler(this),this.setFromQuaternion(xd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rp=0,_d=new P,cs=new Kn,ai=new ye,ho=new P,er=new P,Ip=new P,Pp=new Kn,yd=new P(1,0,0),vd=new P(0,1,0),bd=new P(0,0,1),Md={type:"added"},Lp={type:"removed"},hs={type:"childadded",child:null},$l={type:"childremoved",child:null},Fe=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new pi,n=new Kn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new ne}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(yd,t)}rotateY(t){return this.rotateOnAxis(vd,t)}rotateZ(t){return this.rotateOnAxis(bd,t)}translateOnAxis(t,e){return _d.copy(t).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yd,t)}translateY(t){return this.translateOnAxis(vd,t)}translateZ(t){return this.translateOnAxis(bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ho.copy(t):ho.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(er,ho,this.up):ai.lookAt(ho,er,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(ai),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Md),hs.child=t,this.dispatchEvent(hs),hs.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lp),$l.child=t,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Md),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,Ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),f=o(t.shapes),h=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Fe.DEFAULT_UP=new P(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Re=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Np={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=d.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&h>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},uo={h:0,s:0,l:0};function ql(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=fh(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ql(o,r,t+1/3),this.g=ql(o,r,t),this.b=ql(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=Du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return ue.workingToColorSpace(Je.copy(this),t),Math.round(ie(Je.r*255,0,255))*65536+Math.round(ie(Je.g*255,0,255))*256+Math.round(ie(Je.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=d<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=$e){ue.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(uo);let n=cr(Si.h,uo.h,e),s=cr(Si.s,uo.s,e),r=cr(Si.l,uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Qt;Qt.NAMES=Du;var _r=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},In=new P,li=new P,Yl=new P,ci=new P,ds=new P,us=new P,Sd=new P,Zl=new P,Jl=new P,Kl=new P,jl=new Pe,Ql=new Pe,tc=new Pe,ui=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),li.subVectors(n,e),Yl.subVectors(t,e);let o=In.dot(In),a=In.dot(li),c=In.dot(Yl),l=li.dot(li),d=li.dot(Yl),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,u=(l*c-a*d)*h,g=(o*d-a*c)*h;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(o,ci.y),c.addScaledVector(a,ci.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return jl.setScalar(0),Ql.setScalar(0),tc.setScalar(0),jl.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,n),tc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jl,r.x),o.addScaledVector(Ql,r.y),o.addScaledVector(tc,r.z),o}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),li.subVectors(t,e),In.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),li.subVectors(this.a,this.b),In.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ds.subVectors(s,n),us.subVectors(r,n),Zl.subVectors(t,n);let c=ds.dot(Zl),l=us.dot(Zl);if(c<=0&&l<=0)return e.copy(n);Jl.subVectors(t,s);let d=ds.dot(Jl),f=us.dot(Jl);if(d>=0&&f<=d)return e.copy(s);let h=c*f-d*l;if(h<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(ds,o);Kl.subVectors(t,r);let u=ds.dot(Kl),g=us.dot(Kl);if(g>=0&&u<=g)return e.copy(r);let _=u*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(us,a);let p=d*g-u*f;if(p<=0&&f-d>=0&&u-g>=0)return Sd.subVectors(r,s),a=(f-d)/(f-d+(u-g)),e.copy(s).addScaledVector(Sd,a);let m=1/(p+_+h);return o=_*m,a=h*m,e.copy(n).addScaledVector(ds,o).addScaledVector(us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fo.copy(n.boundingBox)),fo.applyMatrix4(t.matrixWorld),this.union(fo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),po.subVectors(this.max,nr),fs.subVectors(t.a,nr),ps.subVectors(t.b,nr),ms.subVectors(t.c,nr),wi.subVectors(ps,fs),Ei.subVectors(ms,ps),zi.subVectors(fs,ms);let e=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-zi.z,zi.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,zi.z,0,-zi.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-zi.y,zi.x,0];return!ec(e,fs,ps,ms,po)||(e=[1,0,0,0,1,0,0,0,1],!ec(e,fs,ps,ms,po))?!1:(mo.crossVectors(wi,Ei),e=[mo.x,mo.y,mo.z],ec(e,fs,ps,ms,po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new P,new P,new P,new P,new P,new P,new P,new P],Pn=new P,fo=new Sn,fs=new P,ps=new P,ms=new P,wi=new P,Ei=new P,zi=new P,nr=new P,po=new P,mo=new P,Vi=new P;function ec(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vi.fromArray(i,r);let a=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),c=t.dot(Vi),l=e.dot(Vi),d=n.dot(Vi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}var Ue=new P,go=new gt,Dp=0,Ke=class extends Jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var yr=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vr=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},Up=new Sn,ir=new P,nc=new P,jn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Up.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(nc)),this.expandByPoint(ir.copy(t.center).sub(nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fp=0,bn=new ye,ic=new Fe,gs=new P,dn=new Sn,sr=new Sn,He=new P,Ee=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(op(t)?vr:yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return ic.lookAt(t),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(dn.min,sr.min),dn.expandByPoint(He),He.addVectors(dn.max,sr.max),dn.expandByPoint(He)):(dn.expandByPoint(sr.min),dn.expandByPoint(sr.max))}dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)He.fromBufferAttribute(a,l),c&&(gs.fromBufferAttribute(t,l),He.add(gs)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let v=0;v<n.count;v++)a[v]=new P,c[v]=new P;let l=new P,d=new P,f=new P,h=new gt,u=new gt,g=new gt,_=new P,p=new P;function m(v,A,C){l.fromBufferAttribute(n,v),d.fromBufferAttribute(n,A),f.fromBufferAttribute(n,C),h.fromBufferAttribute(r,v),u.fromBufferAttribute(r,A),g.fromBufferAttribute(r,C),d.sub(l),f.sub(l),u.sub(h),g.sub(h);let U=1/(u.x*g.y-g.x*u.y);isFinite(U)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(U),p.copy(f).multiplyScalar(u.x).addScaledVector(d,-g.x).multiplyScalar(U),a[v].add(_),a[A].add(_),a[C].add(_),c[v].add(p),c[A].add(p),c[C].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let v=0,A=x.length;v<A;++v){let C=x[v],U=C.start,L=C.count;for(let N=U,I=U+L;N<I;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new P,b=new P,M=new P,S=new P;function w(v){M.fromBufferAttribute(s,v),S.copy(M);let A=a[v];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),b.crossVectors(S,A);let U=b.dot(c[v])<0?-1:1;o.setXYZW(v,y.x,y.y,y.z,U)}for(let v=0,A=x.length;v<A;++v){let C=x[v],U=C.start,L=C.count;for(let N=U,I=U+L;N<I;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,d=new P,f=new P;if(t)for(let h=0,u=t.count;h<u;h+=3){let g=t.getX(h+0),_=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,c){let l=a.array,d=a.itemSize,f=a.normalized,h=new l.constructor(c.length*d),u=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?u=c[_]*a.data.stride+a.offset:u=c[_]*d;for(let m=0;m<d;m++)h[g++]=l[u++]}return new Ke(h,d,f)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let d=0,f=l.length;d<f;d++){let h=l[d],u=t(h,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let f=0,h=l.length;f<h;f++){let u=l[f];d.push(u.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],f=r[l];for(let h=0,u=f.length;h<u;h++)d.push(f[h].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,d=o.length;l<d;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ta=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dh,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},sn=new P,yc=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},sc=new P,Op=new P,Bp=new ne,un=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=sc.subVectors(n,e).cross(Op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bp.getNormalMatrix(t),s=this.coplanarPoint(sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},kp=0,Qn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=Hs,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var di=new P,rc=new P,xo=new P,_o=new P,$i=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rc.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),_o.copy(this.origin).sub(rc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xo),a=_o.dot(this.direction),c=-_o.dot(xo),l=_o.lengthSq(),d=Math.abs(1-o*o),f,h,u,g;if(d>0)if(f=o*c-a,h=o*a-c,g=r*d,f>=0)if(h>=-g)if(h<=g){let _=1/d;f*=_,h*=_,u=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-r,-c),r),u=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(rc).addScaledVector(xo,h),u}intersectSphere(t,e){if(t.radius<0)return null;di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),d>=0?(r=(t.min.y-h.y)*d,o=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,o=(t.min.y-h.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,d=a.z,f=t.x-o.x,h=t.y-o.y,u=t.z-o.z,g=e.x-o.x,_=e.y-o.y,p=e.z-o.z,m=n.x-o.x,x=n.y-o.y,y=n.z-o.z,b=Math.abs(c),M=Math.abs(l),S=Math.abs(d),w,v,A,C,U,L,N,I,z,F,W,tt;if(b>=M&&b>=S?(A=c,L=f,z=g,tt=m,c>=0?(w=l,v=d,C=h,U=u,N=_,I=p,F=x,W=y):(w=d,v=l,C=u,U=h,N=p,I=_,F=y,W=x)):M>=S?(A=l,L=h,z=_,tt=x,l>=0?(w=d,v=c,C=u,U=f,N=p,I=g,F=y,W=m):(w=c,v=d,C=f,U=u,N=g,I=p,F=m,W=y)):(A=d,L=u,z=p,tt=y,d>=0?(w=c,v=l,C=f,U=h,N=g,I=_,F=m,W=x):(w=l,v=c,C=h,U=f,N=_,I=g,F=x,W=m)),A===0)return null;let Y=w/A,O=v/A,V=1/A,at=C-Y*L,mt=U-O*L,Pt=N-Y*z,Ct=I-O*z,qt=F-Y*tt,Z=W-O*tt,nt=qt*Ct-Z*Pt,yt=at*Z-mt*qt,et=Pt*mt-Ct*at;if(s){if(nt<0||yt<0||et<0)return null}else if((nt<0||yt<0||et<0)&&(nt>0||yt>0||et>0))return null;let ut=nt+yt+et;if(ut===0)return null;let xt=V*(nt*L+yt*z+et*tt);return(ut>0?xt<0:xt>0)?null:this.at(xt/ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dn=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wd=new ye,Hi=new $i,yo=new jn,Ed=new P,vo=new P,bo=new P,Mo=new P,oc=new P,So=new P,Ad=new P,wo=new P,pe=class extends Fe{constructor(t=new Ee,e=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){So.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=a[c],f=r[c];d!==0&&(oc.fromBufferAttribute(f,t),o?So.addScaledVector(oc,d):So.addScaledVector(oc.sub(e),d))}e.add(So)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(yo.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(yo,Ed)===null||Hi.origin.distanceToSquared(Ed)>(t.far-t.near)**2))&&(wd.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(wd),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,h=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){let p=h[g],m=o[p.materialIndex],x=Math.max(p.start,u.start),y=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let b=x,M=y;b<M;b+=3){let S=a.getX(b),w=a.getX(b+1),v=a.getX(b+2);s=Eo(this,m,t,n,l,d,f,S,w,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let p=g,m=_;p<m;p+=3){let x=a.getX(p),y=a.getX(p+1),b=a.getX(p+2);s=Eo(this,o,t,n,l,d,f,x,y,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){let p=h[g],m=o[p.materialIndex],x=Math.max(p.start,u.start),y=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let b=x,M=y;b<M;b+=3){let S=b,w=b+1,v=b+2;s=Eo(this,m,t,n,l,d,f,S,w,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let p=g,m=_;p<m;p+=3){let x=p,y=p+1,b=p+2;s=Eo(this,o,t,n,l,d,f,x,y,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function zp(i,t,e,n,s,r,o,a){let c;if(t.side===an?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ti,a),c===null)return null;wo.copy(a),wo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(wo);return l<e.near||l>e.far?null:{distance:l,point:wo.clone(),object:i}}function Eo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,vo),i.getVertexPosition(c,bo),i.getVertexPosition(l,Mo);let d=zp(i,t,e,n,vo,bo,Mo,Ad);if(d){let f=new P;ui.getBarycoord(Ad,vo,bo,Mo,f),s&&(d.uv=ui.getInterpolatedAttribute(s,a,c,l,f,new gt)),r&&(d.uv1=ui.getInterpolatedAttribute(r,a,c,l,f,new gt)),o&&(d.normal=ui.getInterpolatedAttribute(o,a,c,l,f,new P),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new P,materialIndex:0};ui.getNormal(vo,bo,Mo,h.normal),d.face=h,d.barycoord=f}return d}var br=class extends rn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=We,d=We,f,h){super(null,o,a,c,l,d,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class extends Ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xs=new ye,Td=new ye,Ao=[],Cd=new Sn,Vp=new ye,rr=new pe,or=new jn,vc=class extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),Cd.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(Cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),or.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),t.ray.intersectsSphere(or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),Td.multiplyMatrices(n,xs),rr.matrixWorld=Td,rr.raycast(t,Ao);for(let o=0,a=Ao.length;o<a;o++){let c=Ao[o];c.instanceId=r,c.object=this,e.push(c)}Ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new br(new Float32Array(s*this.count),s,this.count,Na,wn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gi=new jn,Hp=new gt(.5,.5),To=new P,Ls=class{constructor(t=new un,e=new un,n=new un,s=new un,r=new un,o=new un){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],d=r[4],f=r[5],h=r[6],u=r[7],g=r[8],_=r[9],p=r[10],m=r[11],x=r[12],y=r[13],b=r[14],M=r[15];if(s[0].setComponents(l-o,u-d,m-g,M-x).normalize(),s[1].setComponents(l+o,u+d,m+g,M+x).normalize(),s[2].setComponents(l+a,u+f,m+_,M+y).normalize(),s[3].setComponents(l-a,u-f,m-_,M-y).normalize(),n)s[4].setComponents(c,h,p,b).normalize(),s[5].setComponents(l-c,u-h,m-p,M-b).normalize();else if(s[4].setComponents(l-c,u-h,m-p,M-b).normalize(),e===Nn)s[5].setComponents(l+c,u+h,m+p,M+b).normalize();else if(e===Ts)s[5].setComponents(c,h,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=Hp.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(To.x=s.normal.x>0?t.max.x:t.min.x,To.y=s.normal.y>0?t.max.y:t.min.y,To.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ns=class extends Qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ea=new P,na=new P,Rd=new ye,ar=new $i,Co=new jn,ac=new P,Id=new P,Ds=class extends Fe{constructor(t=new Ee,e=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ea.fromBufferAttribute(e,s-1),na.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ea.distanceTo(na);t.setAttribute("lineDistance",new ee(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,t.ray.intersectsSphere(Co)===!1)return;Rd.copy(s).invert(),ar.copy(t.ray).applyMatrix4(Rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){let u=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=u,p=g-1;_<p;_+=l){let m=d.getX(_),x=d.getX(_+1),y=Ro(this,t,ar,c,m,x,_);y&&e.push(y)}if(this.isLineLoop){let _=d.getX(g-1),p=d.getX(u),m=Ro(this,t,ar,c,_,p,g-1);m&&e.push(m)}}else{let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=u,p=g-1;_<p;_+=l){let m=Ro(this,t,ar,c,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=Ro(this,t,ar,c,g-1,u,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ro(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ea.fromBufferAttribute(a,s),na.fromBufferAttribute(a,r),e.distanceSqToSegment(ea,na,ac,Id)>n)return;ac.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ac);if(!(l<t.near||l>t.far))return{distance:l,point:Id.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Pd=new P,Ld=new P,Sr=class extends Ds{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Pd.fromBufferAttribute(e,s),Ld.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pd.distanceTo(Ld);t.setAttribute("lineDistance",new ee(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ia=class extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nd=new ye,bc=new $i,Io=new jn,Po=new P,Mc=class extends Fe{constructor(t=new Ee,e=new ia){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,t.ray.intersectsSphere(Io)===!1)return;Nd.copy(s).invert(),bc.copy(t.ray).applyMatrix4(Nd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=h,_=u;g<_;g++){let p=l.getX(g);Po.fromBufferAttribute(f,p),Dd(Po,p,c,s,t,e,this)}}else{let h=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=h,_=u;g<_;g++)Po.fromBufferAttribute(f,g),Dd(Po,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dd(i,t,e,n,s,r,o){let a=bc.distanceSqToPoint(i);if(a<e){let c=new P;bc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wr=class extends rn{constructor(t=[],e=Ni,n,s,r,o,a,c,l,d){super(t,e,n,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ti=class extends rn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends rn{constructor(t,e,n=On,s,r,o,a=We,c=We,l,d=Zn,f=1){if(d!==Zn&&d!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,o,a,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sa=class extends Ci{constructor(t,e=On,n=Ni,s,r,o=We,a=We,c,l=Zn){let d={width:t,height:t,depth:1},f=[d,d,d,d,d,d];super(t,t,e,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Er=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xe=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],d=[],f=[],h=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function g(_,p,m,x,y,b,M,S,w,v,A){let C=b/w,U=M/v,L=b/2,N=M/2,I=S/2,z=w+1,F=v+1,W=0,tt=0,Y=new P;for(let O=0;O<F;O++){let V=O*U-N;for(let at=0;at<z;at++){let mt=at*C-L;Y[_]=mt*x,Y[p]=V*y,Y[m]=I,l.push(Y.x,Y.y,Y.z),Y[_]=0,Y[p]=0,Y[m]=S>0?1:-1,d.push(Y.x,Y.y,Y.z),f.push(at/w),f.push(1-O/v),W+=1}}for(let O=0;O<v;O++)for(let V=0;V<w;V++){let at=h+V+z*O,mt=h+V+z*(O+1),Pt=h+(V+1)+z*(O+1),Ct=h+(V+1)+z*O;c.push(at,mt,Ct),c.push(mt,Pt,Ct),tt+=6}a.addGroup(u,tt,A),u+=tt,h+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sc=class i extends Ee{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],d=e/2,f=Math.PI/2*t,h=e,u=2*f+h,g=n*2+r,_=s+1,p=new P,m=new P;for(let x=0;x<=g;x++){let y=0,b=0,M=0,S=0;if(x<=n){let A=x/n,C=A*Math.PI/2;b=-d-t*Math.cos(C),M=t*Math.sin(C),S=-t*Math.cos(C),y=A*f}else if(x<=n+r){let A=(x-n)/r;b=-d+A*e,M=t,S=0,y=f+A*h}else{let A=(x-n-r)/n,C=A*Math.PI/2;b=d+t*Math.sin(C),M=t*Math.cos(C),S=t*Math.sin(C),y=f+h+A*f}let w=Math.max(0,Math.min(1,y/u)),v=0;x===0?v=.5/s:x===g&&(v=-.5/s);for(let A=0;A<=s;A++){let C=A/s,U=C*Math.PI*2,L=Math.sin(U),N=Math.cos(U);m.x=-M*N,m.y=b,m.z=M*L,a.push(m.x,m.y,m.z),p.set(-M*N,S,M*L),p.normalize(),c.push(p.x,p.y,p.z),l.push(C+v,w)}if(x>0){let A=(x-1)*_;for(let C=0;C<s;C++){let U=A+C,L=A+C+1,N=x*_+C,I=x*_+C+1;o.push(U,L,N),o.push(L,I,N)}}}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},wc=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new P,d=new gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let u=n+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[h]/t+1)/2,d.y=(o[h+1]/t+1)/2,c.push(d.x,d.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Un=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],f=[],h=[],u=[],g=0,_=[],p=n/2,m=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function x(){let b=new P,M=new P,S=0,w=(e-t)/n;for(let v=0;v<=r;v++){let A=[],C=v/r,U=C*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,I=N*c+a,z=Math.sin(I),F=Math.cos(I);M.x=U*z,M.y=-C*n+p,M.z=U*F,f.push(M.x,M.y,M.z),b.set(z,w,F).normalize(),h.push(b.x,b.y,b.z),u.push(N,1-C),A.push(g++)}_.push(A)}for(let v=0;v<s;v++)for(let A=0;A<r;A++){let C=_[A][v],U=_[A+1][v],L=_[A+1][v+1],N=_[A][v+1];(t>0||A!==0)&&(d.push(C,U,N),S+=3),(e>0||A!==r-1)&&(d.push(U,L,N),S+=3)}l.addGroup(m,S,0),m+=S}function y(b){let M=g,S=new gt,w=new P,v=0,A=b===!0?t:e,C=b===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,p*C,0),h.push(0,C,0),u.push(.5,.5),g++;let U=g;for(let L=0;L<=s;L++){let I=L/s*c+a,z=Math.cos(I),F=Math.sin(I);w.x=A*F,w.y=p*C,w.z=A*z,f.push(w.x,w.y,w.z),h.push(0,C,0),S.x=z*.5+.5,S.y=F*.5*C+.5,u.push(S.x,S.y),g++}for(let L=0;L<s;L++){let N=M+L,I=U+L;b===!0?d.push(I,I+1,N):d.push(I+1,I,N),v+=3}l.addGroup(m,v,b===!0?1:2),m+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ec=class i extends Un{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),d(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new P,b=new P,M=new P;for(let S=0;S<e.length;S+=3)u(e[S+0],y),u(e[S+1],b),u(e[S+2],M),c(y,b,M,x)}function c(x,y,b,M){let S=M+1,w=[];for(let v=0;v<=S;v++){w[v]=[];let A=x.clone().lerp(b,v/S),C=y.clone().lerp(b,v/S),U=S-v;for(let L=0;L<=U;L++)L===0&&v===S?w[v][L]=A:w[v][L]=A.clone().lerp(C,L/U)}for(let v=0;v<S;v++)for(let A=0;A<2*(S-v)-1;A++){let C=Math.floor(A/2);A%2===0?(h(w[v][C+1]),h(w[v+1][C]),h(w[v][C])):(h(w[v][C+1]),h(w[v+1][C+1]),h(w[v+1][C]))}}function l(x){let y=new P;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(x),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function d(){let x=new P;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let b=p(x)/2/Math.PI+.5,M=m(x)/Math.PI+.5;o.push(b,1-M)}g(),f()}function f(){for(let x=0;x<o.length;x+=6){let y=o[x+0],b=o[x+2],M=o[x+4],S=Math.max(y,b,M),w=Math.min(y,b,M);S>.9&&w<.1&&(y<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),M<.2&&(o[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function u(x,y){let b=x*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function g(){let x=new P,y=new P,b=new P,M=new P,S=new gt,w=new gt,v=new gt;for(let A=0,C=0;A<r.length;A+=9,C+=6){x.set(r[A+0],r[A+1],r[A+2]),y.set(r[A+3],r[A+4],r[A+5]),b.set(r[A+6],r[A+7],r[A+8]),S.set(o[C+0],o[C+1]),w.set(o[C+2],o[C+3]),v.set(o[C+4],o[C+5]),M.copy(x).add(y).add(b).divideScalar(3);let U=p(M);_(S,C+0,x,U),_(w,C+2,y,U),_(v,C+4,b,U)}}function _(x,y,b,M){M<0&&x.x===1&&(o[y]=x.x-1),b.x===0&&b.z===0&&(o[y]=M/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Lo=new P,No=new P,lc=new P,Do=new ui,Ar=class extends Ee{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Ss*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],d=["a","b","c"],f=new Array(3),h={},u=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:_,b:p,c:m}=Do;if(_.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Do.getNormal(lc),f[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,f[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,f[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let x=0;x<3;x++){let y=(x+1)%3,b=f[x],M=f[y],S=Do[d[x]],w=Do[d[y]],v=`${b}_${M}`,A=`${M}_${b}`;A in h&&h[A]?(lc.dot(h[A].normal)<=r&&(u.push(S.x,S.y,S.z),u.push(w.x,w.y,w.z)),h[A]=null):v in h||(h[v]={index0:l[x],index1:l[y],normal:lc.clone()})}}for(let g in h)if(h[g]){let{index0:_,index1:p}=h[g];Lo.fromBufferAttribute(a,_),No.fromBufferAttribute(a,p),u.push(Lo.x,Lo.y,Lo.z),u.push(No.x,No.y,No.z)}this.setAttribute("position",new ee(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let d=n[s],h=n[s+1]-d,u=(o-d)/h;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new gt:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,c=new ye;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ie(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ie(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Us=class extends fn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,u=l-this.aY;c=h*d-u*f+this.aX,l=h*f+u*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oa=class extends Us{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ph(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,d,f){let h=(o-r)/l-(a-r)/(l+d)+(a-o)/d,u=(a-o)/d-(c-o)/(d+f)+(c-a)/f;h*=d,u*=d,s(o,a,h,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ud=new P,Fd=new P,cc=new ph,hc=new ph,dc=new ph,aa=class extends fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%r]:(Fd.subVectors(s[0],s[1]).add(s[0]),l=Fd);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Ud.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Ud),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(h),u),p=Math.pow(h.distanceToSquared(d),u);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),cc.initNonuniformCatmullRom(l.x,f.x,h.x,d.x,g,_,p),hc.initNonuniformCatmullRom(l.y,f.y,h.y,d.y,g,_,p),dc.initNonuniformCatmullRom(l.z,f.z,h.z,d.z,g,_,p)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(l.x,f.x,h.x,d.x,this.tension),hc.initCatmullRom(l.y,f.y,h.y,d.y,this.tension),dc.initCatmullRom(l.z,f.z,h.z,d.z,this.tension));return n.set(cc.calc(c),hc.calc(c),dc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Od(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Gp(i,t){let e=1-i;return e*e*t}function Wp(i,t){return 2*(1-i)*i*t}function Xp(i,t){return i*i*t}function hr(i,t,e,n){return Gp(i,t)+Wp(i,e)+Xp(i,n)}function $p(i,t){let e=1-i;return e*e*e*t}function qp(i,t){let e=1-i;return 3*e*e*i*t}function Yp(i,t){return 3*(1-i)*i*i*t}function Zp(i,t){return i*i*i*t}function dr(i,t,e,n,s){return $p(i,t)+qp(i,e)+Yp(i,n)+Zp(i,s)}var Tr=class extends fn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends fn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y),dr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cr=class extends fn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends fn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends fn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(hr(t,s.x,r.x,o.x),hr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ir=class extends fn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(hr(t,s.x,r.x,o.x),hr(t,s.y,r.y,o.y),hr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],d=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Od(a,c.x,l.x,d.x,f.x),Od(a,c.y,l.y,d.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},ha=Object.freeze({__proto__:null,ArcCurve:oa,CatmullRomCurve3:aa,CubicBezierCurve:Tr,CubicBezierCurve3:la,EllipseCurve:Us,LineCurve:Cr,LineCurve3:ca,QuadraticBezierCurve:Rr,QuadraticBezierCurve3:Ir,SplineCurve:Pr}),da=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ha[s.type]().fromJSON(s))}return this}},Lr=class extends da{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Cr(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Rr(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Tr(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Pr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Us(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ri=class extends Lr{constructor(t){super(t),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Lr().fromJSON(s))}return this}};function Jp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Uu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=em(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let d=a,f=c;for(let h=e;h<s;h+=e){let u=i[h],g=i[h+1];u<a&&(a=u),g<c&&(c=g),u>d&&(d=u),g>f&&(f=g)}l=Math.max(d-a,f-c),l=l!==0?32767/l:0}return Nr(r,o,e,a,c,l,0),o}function Uu(i,t,e,n,s){let r;if(s===um(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Bd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Bd(o/n|0,i[o],i[o+1],r);return r&&Fs(r,r.next)&&(Ur(r),r=r.next),r}function qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fs(e,e.next)||Le(e.prev,e,e.next)===0)){if(Ur(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Nr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&om(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?jp(i,n,s,r):Kp(i)){t.push(c.i,i.i,l.i),Ur(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Qp(qi(i),t),Nr(i,t,e,n,s,r,2)):o===2&&tm(i,t,e,n,s,r):Nr(qi(i),t,e,n,s,r,1);break}}}function Kp(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,d=Math.min(s,r,o),f=Math.min(a,c,l),h=Math.max(s,r,o),u=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=h&&g.y>=f&&g.y<=u&&lr(s,a,r,c,o,l,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Le(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,d=s.y,f=r.y,h=o.y,u=Math.min(a,c,l),g=Math.min(d,f,h),_=Math.max(a,c,l),p=Math.max(d,f,h),m=Ac(u,g,t,e,n),x=Ac(_,p,t,e,n),y=i.prevZ,b=i.nextZ;for(;y&&y.z>=m&&b&&b.z<=x;){if(y.x>=u&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&lr(a,d,c,f,l,h,y.x,y.y)&&Le(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=u&&b.x<=_&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&lr(a,d,c,f,l,h,b.x,b.y)&&Le(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=m;){if(y.x>=u&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&lr(a,d,c,f,l,h,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=x;){if(b.x>=u&&b.x<=_&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&lr(a,d,c,f,l,h,b.x,b.y)&&Le(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Qp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Fs(n,s)&&Ou(n,e,e.next,s)&&Dr(n,s)&&Dr(s,n)&&(t.push(n.i,e.i,s.i),Ur(e),Ur(e.next),e=i=s),e=e.next}while(e!==i);return qi(e)}function tm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cm(o,a)){let c=Bu(o,a);o=qi(o,o.next),c=qi(c,c.next),Nr(o,t,e,n,s,r,0),Nr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function em(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Uu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(lm(l))}s.sort(nm);for(let r=0;r<s.length;r++)e=im(s[r],e);return e}function nm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function im(i,t){let e=sm(i,t);if(!e)return t;let n=Bu(e,i);return qi(n,n.next),qi(e,e.next)}function sm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Fs(i,e))return e;do{if(Fs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,d=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Fu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Dr(e,i)&&(f<d||f===d&&(e.x>o.x||e.x===o.x&&rm(o,e)))&&(o=e,d=f)}e=e.next}while(e!==a);return o}function rm(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function om(i,t,e,n){let s=i;do s.z===0&&(s.z=Ac(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,am(s)}function am(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ac(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function lm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function lr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Fu(i,t,e,n,s,r,o,a)}function cm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hm(i,t)&&(Dr(i,t)&&Dr(t,i)&&dm(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||Fs(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fs(i,t){return i.x===t.x&&i.y===t.y}function Ou(i,t,e,n){let s=Fo(Le(i,t,e)),r=Fo(Le(i,t,n)),o=Fo(Le(e,n,i)),a=Fo(Le(e,n,t));return!!(s!==r&&o!==a||s===0&&Uo(i,e,t)||r===0&&Uo(i,n,t)||o===0&&Uo(e,i,n)||a===0&&Uo(e,t,n))}function Uo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Fo(i){return i>0?1:i<0?-1:0}function hm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ou(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Dr(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function dm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bu(i,t){let e=Tc(i.i,i.x,i.y),n=Tc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bd(i,t,e,n){let s=Tc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function um(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cc=class{static triangulate(t,e,n=2){return Jp(t,e,n)}},Mn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];kd(t),zd(n,t);let o=t.length;e.forEach(kd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,zd(n,e[c]);let a=Cc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function kd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Fr=class i extends Ee{constructor(t=new Ri([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:fm,y,b=!1,M,S,w,v;if(m){y=m.getSpacedPoints(d),b=!0,h=!1;let J=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(d,J),S=new P,w=new P,v=new P}h||(p=0,u=0,g=0,_=0);let A=a.extractPoints(l),C=A.shape,U=A.holes;if(!Mn.isClockWise(C)){C=C.reverse();for(let J=0,rt=U.length;J<rt;J++){let lt=U[J];Mn.isClockWise(lt)&&(U[J]=lt.reverse())}}function N(J){let lt=10000000000000001e-36,ft=J[0];for(let _t=1;_t<=J.length;_t++){let Bt=_t%J.length,Gt=J[Bt],zt=Gt.x-ft.x,Yt=Gt.y-ft.y,D=zt*zt+Yt*Yt,de=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(ft.x),Math.abs(ft.y)),re=lt*de*de;if(D<=re){J.splice(Bt,1),_t--;continue}ft=Gt}}N(C),U.forEach(N);let I=U.length,z=C;for(let J=0;J<I;J++){let rt=U[J];C=C.concat(rt)}function F(J,rt,lt){return rt||jt("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(rt,lt)}let W=C.length;function tt(J,rt,lt){let ft,_t,Bt,Gt=J.x-rt.x,zt=J.y-rt.y,Yt=lt.x-J.x,D=lt.y-J.y,de=Gt*Gt+zt*zt,re=Gt*D-zt*Yt;if(Math.abs(re)>Number.EPSILON){let R=Math.sqrt(de),E=Math.sqrt(Yt*Yt+D*D),H=rt.x-zt/R,q=rt.y+Gt/R,Q=lt.x-D/E,ct=lt.y+Yt/E,dt=((Q-H)*D-(ct-q)*Yt)/(Gt*D-zt*Yt);ft=H+Gt*dt-J.x,_t=q+zt*dt-J.y;let j=ft*ft+_t*_t;if(j<=2)return new gt(ft,_t);Bt=Math.sqrt(j/2)}else{let R=!1;Gt>Number.EPSILON?Yt>Number.EPSILON&&(R=!0):Gt<-Number.EPSILON?Yt<-Number.EPSILON&&(R=!0):Math.sign(zt)===Math.sign(D)&&(R=!0),R?(ft=-zt,_t=Gt,Bt=Math.sqrt(de)):(ft=Gt,_t=zt,Bt=Math.sqrt(de/2))}return new gt(ft/Bt,_t/Bt)}let Y=[];for(let J=0,rt=z.length,lt=rt-1,ft=J+1;J<rt;J++,lt++,ft++)lt===rt&&(lt=0),ft===rt&&(ft=0),Y[J]=tt(z[J],z[lt],z[ft]);let O=[],V,at=Y.concat();for(let J=0,rt=I;J<rt;J++){let lt=U[J];V=[];for(let ft=0,_t=lt.length,Bt=_t-1,Gt=ft+1;ft<_t;ft++,Bt++,Gt++)Bt===_t&&(Bt=0),Gt===_t&&(Gt=0),V[ft]=tt(lt[ft],lt[Bt],lt[Gt]);O.push(V),at=at.concat(V)}let mt;if(p===0)mt=Mn.triangulateShape(z,U);else{let J=[],rt=[];for(let lt=0;lt<p;lt++){let ft=lt/p,_t=u*Math.cos(ft*Math.PI/2),Bt=g*Math.sin(ft*Math.PI/2)+_;for(let Gt=0,zt=z.length;Gt<zt;Gt++){let Yt=F(z[Gt],Y[Gt],Bt);yt(Yt.x,Yt.y,-_t),ft===0&&J.push(Yt)}for(let Gt=0,zt=I;Gt<zt;Gt++){let Yt=U[Gt];V=O[Gt];let D=[];for(let de=0,re=Yt.length;de<re;de++){let R=F(Yt[de],V[de],Bt);yt(R.x,R.y,-_t),ft===0&&D.push(R)}ft===0&&rt.push(D)}}mt=Mn.triangulateShape(J,rt)}let Pt=mt.length,Ct=g+_;for(let J=0;J<W;J++){let rt=h?F(C[J],at[J],Ct):C[J];b?(w.copy(M.normals[0]).multiplyScalar(rt.x),S.copy(M.binormals[0]).multiplyScalar(rt.y),v.copy(y[0]).add(w).add(S),yt(v.x,v.y,v.z)):yt(rt.x,rt.y,0)}for(let J=1;J<=d;J++)for(let rt=0;rt<W;rt++){let lt=h?F(C[rt],at[rt],Ct):C[rt];b?(w.copy(M.normals[J]).multiplyScalar(lt.x),S.copy(M.binormals[J]).multiplyScalar(lt.y),v.copy(y[J]).add(w).add(S),yt(v.x,v.y,v.z)):yt(lt.x,lt.y,f/d*J)}for(let J=p-1;J>=0;J--){let rt=J/p,lt=u*Math.cos(rt*Math.PI/2),ft=g*Math.sin(rt*Math.PI/2)+_;for(let _t=0,Bt=z.length;_t<Bt;_t++){let Gt=F(z[_t],Y[_t],ft);yt(Gt.x,Gt.y,f+lt)}for(let _t=0,Bt=U.length;_t<Bt;_t++){let Gt=U[_t];V=O[_t];for(let zt=0,Yt=Gt.length;zt<Yt;zt++){let D=F(Gt[zt],V[zt],ft);b?yt(D.x,D.y+y[d-1].y,y[d-1].x+lt):yt(D.x,D.y,f+lt)}}}qt(),Z();function qt(){let J=s.length/3;if(h){let rt=0,lt=W*rt;for(let ft=0;ft<Pt;ft++){let _t=mt[ft];et(_t[2]+lt,_t[1]+lt,_t[0]+lt)}rt=d+p*2,lt=W*rt;for(let ft=0;ft<Pt;ft++){let _t=mt[ft];et(_t[0]+lt,_t[1]+lt,_t[2]+lt)}}else{for(let rt=0;rt<Pt;rt++){let lt=mt[rt];et(lt[2],lt[1],lt[0])}for(let rt=0;rt<Pt;rt++){let lt=mt[rt];et(lt[0]+W*d,lt[1]+W*d,lt[2]+W*d)}}n.addGroup(J,s.length/3-J,0)}function Z(){let J=s.length/3,rt=0;nt(z,rt),rt+=z.length;for(let lt=0,ft=U.length;lt<ft;lt++){let _t=U[lt];nt(_t,rt),rt+=_t.length}n.addGroup(J,s.length/3-J,1)}function nt(J,rt){let lt=J.length;for(;--lt>=0;){let ft=lt,_t=lt-1;_t<0&&(_t=J.length-1);for(let Bt=0,Gt=d+p*2;Bt<Gt;Bt++){let zt=W*Bt,Yt=W*(Bt+1),D=rt+ft+zt,de=rt+_t+zt,re=rt+_t+Yt,R=rt+ft+Yt;ut(D,de,re,R)}}}function yt(J,rt,lt){c.push(J),c.push(rt),c.push(lt)}function et(J,rt,lt){xt(J),xt(rt),xt(lt);let ft=s.length/3,_t=x.generateTopUV(n,s,ft-3,ft-2,ft-1);Jt(_t[0]),Jt(_t[1]),Jt(_t[2])}function ut(J,rt,lt,ft){xt(J),xt(rt),xt(ft),xt(rt),xt(lt),xt(ft);let _t=s.length/3,Bt=x.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);Jt(Bt[0]),Jt(Bt[1]),Jt(Bt[3]),Jt(Bt[1]),Jt(Bt[2]),Jt(Bt[3])}function xt(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function Jt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ha[s.type]().fromJSON(s)),new i(n,t.options)}},fm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],d=t[s*3+1];return[new gt(r,o),new gt(a,c),new gt(l,d)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],d=t[n*3+1],f=t[n*3+2],h=t[s*3],u=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-d)<Math.abs(o-l)?[new gt(o,1-c),new gt(l,1-f),new gt(h,1-g),new gt(_,1-m)]:[new gt(a,1-c),new gt(d,1-f),new gt(u,1-g),new gt(p,1-m)]}};function pm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Rc=class i extends ra{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var mi=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,f=t/a,h=e/c,u=[],g=[],_=[],p=[];for(let m=0;m<d;m++){let x=m*h-o;for(let y=0;y<l;y++){let b=y*f-r;g.push(b,-x,0),_.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let y=x+l*m,b=x+l*(m+1),M=x+1+l*(m+1),S=x+1+l*m;u.push(y,b,S),u.push(b,M,S)}this.setIndex(u),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ic=class i extends Ee{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],d=[],f=t,h=(e-t)/s,u=new P,g=new gt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*o;u.x=f*Math.cos(m),u.y=f*Math.sin(m),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,d.push(g.x,g.y)}f+=h}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let x=m+p,y=x,b=x+n+1,M=x+n+2,S=x+1;a.push(y,b,S),a.push(b,M,S)}}this.setIndex(a),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Or=class i extends Ee{constructor(t=new Ri([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let d=0;d<t.length;d++)l(t[d]),this.addGroup(a,c,d),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(o,2));function l(d){let f=s.length/3,h=d.extractPoints(e),u=h.shape,g=h.holes;Mn.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=g.length;p<m;p++){let x=g[p];Mn.isClockWise(x)===!0&&(g[p]=x.reverse())}let _=Mn.triangulateShape(u,g);for(let p=0,m=g.length;p<m;p++){let x=g[p];u=u.concat(x)}for(let p=0,m=u.length;p<m;p++){let x=u[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=_.length;p<m;p++){let x=_[p],y=x[0]+f,b=x[1]+f,M=x[2]+f;n.push(y,b,M),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return mm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function mm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Os=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,d=[],f=new P,h=new P,u=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let x=[],y=m/n,b=o+y*a,M=t*Math.cos(b),S=Math.sqrt(t*t-M*M),w=0;m===0&&o===0?w=.5/e:m===n&&c===Math.PI&&(w=-.5/e);for(let v=0;v<=e;v++){let A=v/e,C=s+A*r;f.x=-S*Math.cos(C),f.y=M,f.z=S*Math.sin(C),g.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),p.push(A+w,1-y),x.push(l++)}d.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let y=d[m][x+1],b=d[m][x],M=d[m+1][x],S=d[m+1][x+1];(m!==0||o>0)&&u.push(y,b,S),(m!==n-1||c<Math.PI)&&u.push(b,M,S)}this.setIndex(u),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pc=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],d=[],f=[],h=new P,u=new P,g=new P;for(let _=0;_<=n;_++){let p=o+_/n*a;for(let m=0;m<=s;m++){let x=m/s*r;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),l.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),g.subVectors(u,h).normalize(),d.push(g.x,g.y,g.z),f.push(m/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,x=(s+1)*(_-1)+p-1,y=(s+1)*(_-1)+p,b=(s+1)*_+p;c.push(m,x,b),c.push(x,y,b)}this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Lc=class i extends Ee{constructor(t=new Ir(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,l=new gt,d=new P,f=[],h=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function _(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),x(),m()}function p(y){d=t.getPointAt(y/e,d);let b=o.normals[y],M=o.binormals[y];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,v=Math.sin(w),A=-Math.cos(w);c.x=A*b.x+v*M.x,c.y=A*b.y+v*M.y,c.z=A*b.z+v*M.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=d.x+n*c.x,a.y=d.y+n*c.y,a.z=d.z+n*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let b=1;b<=s;b++){let M=(s+1)*(y-1)+(b-1),S=(s+1)*y+(b-1),w=(s+1)*y+b,v=(s+1)*(y-1)+b;g.push(M,S,v),g.push(S,w,v)}}function x(){for(let y=0;y<=e;y++)for(let b=0;b<=s;b++)l.x=y/e,l.y=b/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ha[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Nc=class extends Ee{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new P,r=new P;if(t.index!==null){let o=t.attributes.position,a=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,d=c.length;l<d;++l){let f=c[l],h=f.start,u=f.count;for(let g=h,_=h+u;g<_;g+=3)for(let p=0;p<3;p++){let m=a.getX(g+p),x=a.getX(g+(p+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,x),Vd(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let d=3*a+l,f=3*a+(l+1)%3;s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,f),Vd(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ee(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Vd(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function ji(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Hd(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Hd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=ji(i[e]);for(let s in n)t[s]=n[s]}return t}function Hd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var ku={clone:ji,merge:je},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ua=class extends pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},on=class extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fa=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pa=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ma=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xc:r=t,a=2*e-n;break;case _c:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xc:o=t,c=2*n-e;break;case _c:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,m=-h*p+2*h*_-h*g,x=(1+h)*p+(-1.5-2*h)*_+(-.5+h)*g+1,y=(-1-u)*p+(1.5+u)*_+.5*g,b=u*p-u*_;for(let M=0;M!==a;++M)r[M]=m*o[d+M]+x*o[l+M]+y*o[c+M]+b*o[f+M];return r}},ga=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),f=1-d;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*d;return r}},xa=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_a=class extends Ii{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this.inTangents,f=this.outTangents;if(!d||!f){let g=(n-e)/(s-e),_=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*_+o[c+p]*g;return r}let h=a*2,u=t-1;for(let g=0;g!==a;++g){let _=o[l+g],p=o[c+g],m=u*h+g*2,x=f[m],y=f[m+1],b=t*h+g*2,M=d[b],S=d[b+1],w=vm(n,e,x,M,s);r[g]=zu(w,_,y,S,p)}return r}};function zu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ym(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function vm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=zu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=ym(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_s(e,this.TimeBufferType),this.values=_s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_s(t.times,Array),values:_s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),uc(t.settings)&&(n.settings={inTangents:_s(t.settings.inTangents,Array),outTangents:_s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _a(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ur:e=this.InterpolantFactoryMethodDiscrete;break;case Jo:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break;case mc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;uc(this.settings)&&(Gd(this.settings.inTangents,t),Gd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){jt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){jt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&ap(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){jt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,h=f-n,u=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[h+g]||_!==e[u+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let u=0;u!==n;++u)e[h+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Jo;var Pi=class extends mn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=ur;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};ya.prototype.ValueTypeName="color";var va=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};va.prototype.ValueTypeName="number";var ba=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let d=l+a;l!==d;l+=4)Kn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Br=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends mn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=ur;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="vector";var Sa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return l.push(d,f),this},this.removeHandler=function(d){let f=l.indexOf(d);return f!==-1&&l.splice(f,2),this},this.getHandler=function(d){for(let f=0,h=l.length;f<h;f+=2){let u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vu=new Sa,wa=class{constructor(t){this.manager=t!==void 0?t:Vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yi=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},kr=class extends Yi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fc=new ye,Wd=new P,Xd=new P,Bs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wd),Xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(fc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ts||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oo=new P,Bo=new Kn,$n=new P,zr=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oo,Bo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,$n.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Oo,Bo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,$n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ai=new P,$d=new gt,qd=new gt,Ge=class extends zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xi*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,$d,qd),e.subVectors(qd,$d)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ss*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Dc=class extends Bs{constructor(){super(new Ge(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Xi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Uc=class extends Yi{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Dc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Fc=class extends Bs{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0}},Vr=class extends Yi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ks=class extends zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Oc=class extends Bs{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Yi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Oc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Bc=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ys=-90,vs=1,Ea=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(ys,vs,t,e);s.layers=this.layers,this.add(s);let r=new Ge(ys,vs,t,e);r.layers=this.layers,this.add(r);let o=new Ge(ys,vs,t,e);o.layers=this.layers,this.add(o);let a=new Ge(ys,vs,t,e);a.layers=this.layers,this.add(a);let c=new Ge(ys,vs,t,e);c.layers=this.layers,this.add(c);let l=new Ge(ys,vs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,d]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(f,h,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Aa=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},kc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=bm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function bm(){this._document.hidden===!1&&this.reset()}var gh="\\[\\]\\.:\\/",Mm=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",Sm="[^"+gh.replace("\\.","")+"]",wm=/((?:WC+[\/:])*)/.source.replace("WC",xh),Em=/(WCOD+)?/.source.replace("WCOD",Sm),Am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),Tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),Cm=new RegExp("^"+wm+Em+Am+Tm+"$"),Rm=["material","materials","bones","map"],zc=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mm,"")}static parseTrackName(t){let e=Cm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=zc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hv=new Float32Array(1);var Vc=class extends ta{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Yd=new ye,Hr=class{constructor(t,e,n=0,s=1/0){this.ray=new $i(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yd),this}intersectObject(t,e=!0,n=[]){return Hc(t,this,n,e),n.sort(Zd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Hc(t[s],this,n,e);return n.sort(Zd),n}};function Zd(i,t){return i.distance-t.distance}function Hc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Hc(r[o],t,e,!0)}}var Gc=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Jd=new P,ko=new P,bs=new P,Ms=new P,pc=new P,Im=new P,Pm=new P,Wc=class{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Jd.subVectors(t,this.start),ko.subVectors(this.end,this.start);let n=ko.dot(ko);if(n===0)return 0;let r=ko.dot(Jd)/n;return e&&(r=ie(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Im,n=Pm){let s=10000000000000001e-32,r,o,a=this.start,c=t.start,l=this.end,d=t.end;bs.subVectors(l,a),Ms.subVectors(d,c),pc.subVectors(a,c);let f=bs.dot(bs),h=Ms.dot(Ms),u=Ms.dot(pc);if(f<=s&&h<=s)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(f<=s)r=0,o=u/h,o=ie(o,0,1);else{let g=bs.dot(pc);if(h<=s)o=0,r=ie(-g/f,0,1);else{let _=bs.dot(Ms),p=f*h-_*_;p!==0?r=ie((_*u-g*h)/p,0,1):r=0,o=(_*r+u)/h,o<0?(o=0,r=ie(-g/f,0,1)):o>1&&(o=1,r=ie((_-g)/f,0,1))}}return e.copy(a).addScaledVector(bs,r),n.copy(c).addScaledVector(Ms,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function _h(i,t,e,n){let s=Lm(n);switch(e){case ch:return i*t;case Na:return i*t/s.components*s.byteLength;case Da:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case Ua:return i*t*2/s.components*s.byteLength;case hh:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case Fa:return i*t*4/s.components*s.byteLength;case $r:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:case za:return Math.max(i,16)*Math.max(t,8)/4;case Oa:case ka:return Math.max(i,8)*Math.max(t,8)/2;case Va:case Ha:case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Jr:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case al:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hl:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kr:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lm(i){switch(i){case cn:case rh:return{byteLength:1,components:1};case Gs:case oh:case Bn:return{byteLength:2,components:1};case Pa:case La:return{byteLength:2,components:4};case On:case Ia:case wn:return{byteLength:4,components:1};case ah:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function hf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dm(i){let t=new WeakMap;function e(a,c){let l=a.array,d=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,d),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let d=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,d);else{f.sort((u,g)=>u.start-g.start);let h=0;for(let u=1;u<f.length;u++){let g=f[h],_=f[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,f[h]=_)}f.length=h+1;for(let u=0,g=f.length;u<g;u++){let _=f[u];i.bufferSubData(l,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vm=`#ifdef USE_AOMAP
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
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sg=`#define PI 3.141592653589793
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
} // validated`,rg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,og=`vec3 transformedNormal = objectNormal;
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
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ag=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lg=`PhysicalMaterial material;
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
#endif`,Ng=`uniform sampler2D dfgLUT;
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
}`,Dg=`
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Og=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xg=`#if defined( USE_POINTS_UV )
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
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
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
#endif`,jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s0=`#ifdef USE_NORMALMAP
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
#endif`,r0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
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
}`,b0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,E0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`#include <common>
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
}`,H0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,W0=`#define DISTANCE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,j0=`#define LAMBERT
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
}`,Q0=`#define MATCAP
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
}`,tx=`#define MATCAP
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
}`,ex=`#define NORMAL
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
}`,nx=`#define NORMAL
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
}`,ix=`#define PHONG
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
}`,sx=`#define PHONG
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
}`,rx=`#define STANDARD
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
}`,ox=`#define STANDARD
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
}`,ax=`#define TOON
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
}`,lx=`#define TOON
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
}`,cx=`uniform float size;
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
}`,hx=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,ux=`uniform vec3 color;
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
}`,fx=`uniform float rotation;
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
}`,px=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Um,alphahash_pars_fragment:Fm,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:km,alphatest_pars_fragment:zm,aomap_fragment:Vm,aomap_pars_fragment:Hm,batching_pars_vertex:Gm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:$m,bsdfs:qm,iridescence_fragment:Ym,bumpmap_pars_fragment:Zm,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Qm,color_fragment:tg,color_pars_fragment:eg,color_pars_vertex:ng,color_vertex:ig,common:sg,cube_uv_reflection_fragment:rg,defaultnormal_vertex:og,displacementmap_pars_vertex:ag,displacementmap_vertex:lg,emissivemap_fragment:cg,emissivemap_pars_fragment:hg,colorspace_fragment:dg,colorspace_pars_fragment:ug,envmap_fragment:fg,envmap_common_pars_fragment:pg,envmap_pars_fragment:mg,envmap_pars_vertex:gg,envmap_physical_pars_fragment:Tg,envmap_vertex:xg,fog_vertex:_g,fog_pars_vertex:yg,fog_fragment:vg,fog_pars_fragment:bg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:Sg,lights_lambert_fragment:wg,lights_lambert_pars_fragment:Eg,lights_pars_begin:Ag,lights_toon_fragment:Cg,lights_toon_pars_fragment:Rg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Pg,lights_physical_fragment:Lg,lights_physical_pars_fragment:Ng,lights_fragment_begin:Dg,lights_fragment_maps:Ug,lights_fragment_end:Fg,lightprobes_pars_fragment:Og,logdepthbuf_fragment:Bg,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:zg,logdepthbuf_vertex:Vg,map_fragment:Hg,map_pars_fragment:Gg,map_particle_fragment:Wg,map_particle_pars_fragment:Xg,metalnessmap_fragment:$g,metalnessmap_pars_fragment:qg,morphinstance_vertex:Yg,morphcolor_vertex:Zg,morphnormal_vertex:Jg,morphtarget_pars_vertex:Kg,morphtarget_vertex:jg,normal_fragment_begin:Qg,normal_fragment_maps:t0,normal_pars_fragment:e0,normal_pars_vertex:n0,normal_vertex:i0,normalmap_pars_fragment:s0,clearcoat_normal_fragment_begin:r0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:l0,opaque_fragment:c0,packing:h0,premultiplied_alpha_fragment:d0,project_vertex:u0,dithering_fragment:f0,dithering_pars_fragment:p0,roughnessmap_fragment:m0,roughnessmap_pars_fragment:g0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:_0,shadowmap_vertex:y0,shadowmask_pars_fragment:v0,skinbase_vertex:b0,skinning_pars_vertex:M0,skinning_vertex:S0,skinnormal_vertex:w0,specularmap_fragment:E0,specularmap_pars_fragment:A0,tonemapping_fragment:T0,tonemapping_pars_fragment:C0,transmission_fragment:R0,transmission_pars_fragment:I0,uv_pars_fragment:P0,uv_pars_vertex:L0,uv_vertex:N0,worldpos_vertex:D0,background_vert:U0,background_frag:F0,backgroundCube_vert:O0,backgroundCube_frag:B0,cube_vert:k0,cube_frag:z0,depth_vert:V0,depth_frag:H0,distance_vert:G0,distance_frag:W0,equirect_vert:X0,equirect_frag:$0,linedashed_vert:q0,linedashed_frag:Y0,meshbasic_vert:Z0,meshbasic_frag:J0,meshlambert_vert:K0,meshlambert_frag:j0,meshmatcap_vert:Q0,meshmatcap_frag:tx,meshnormal_vert:ex,meshnormal_frag:nx,meshphong_vert:ix,meshphong_frag:sx,meshphysical_vert:rx,meshphysical_frag:ox,meshtoon_vert:ax,meshtoon_frag:lx,points_vert:cx,points_frag:hx,shadow_vert:dx,shadow_frag:ux,sprite_vert:fx,sprite_frag:px},It={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new P},probesMax:{value:new P},probesResolution:{value:new P}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},si={basic:{uniforms:je([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:je([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:je([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:je([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:je([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Qt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:je([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:je([It.points,It.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:je([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:je([It.common,It.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:je([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:je([It.sprite,It.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:je([It.common,It.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:je([It.lights,It.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};si.physical={uniforms:je([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var gl={r:0,b:0,g:0},mx=new ye,df=new ne;df.set(-1,0,0,0,1,0,0,0,1);function gx(i,t,e,n,s,r){let o=new Qt(0),a=s===!0?0:1,c,l,d=null,f=0,h=null;function u(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let b=x.backgroundBlurriness>0;y=t.get(y,b)}return y}function g(x){let y=!1,b=u(x);b===null?p(o,a):b&&b.isColor&&(p(b,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,y){let b=u(y);b&&(b.isCubeTexture||b.mapping===Wr)?(l===void 0&&(l=new pe(new Xe(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:ji(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mx.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(df),l.material.toneMapped=ue.getTransfer(b.colorSpace)!==_e,(d!==b||f!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=b,f=b.version,h=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new pe(new mi(2,2),new pn({name:"BackgroundMaterial",uniforms:ji(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ue.getTransfer(b.colorSpace)!==_e,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||f!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=b,f=b.version,h=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(gl,mh(i)),e.buffers.color.setClear(gl.r,gl.g,gl.b,y,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:g,addToRenderList:_,dispose:m}}function xx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(U,L,N,I,z){let F=!1,W=f(U,I,N,L);r!==W&&(r=W,l(r.object)),F=u(U,I,N,z),F&&g(U,I,N,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,b(U,L,N,I),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function d(U){return i.deleteVertexArray(U)}function f(U,L,N,I){let z=I.wireframe===!0,F=n[L.id];F===void 0&&(F={},n[L.id]=F);let W=U.isInstancedMesh===!0?U.id:0,tt=F[W];tt===void 0&&(tt={},F[W]=tt);let Y=tt[N.id];Y===void 0&&(Y={},tt[N.id]=Y);let O=Y[z];return O===void 0&&(O=h(c()),Y[z]=O),O}function h(U){let L=[],N=[],I=[];for(let z=0;z<e;z++)L[z]=0,N[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:I,object:U,attributes:{},index:null}}function u(U,L,N,I){let z=r.attributes,F=L.attributes,W=0,tt=N.getAttributes();for(let Y in tt)if(tt[Y].location>=0){let V=z[Y],at=F[Y];if(at===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(at=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(at=U.instanceColor)),V===void 0||V.attribute!==at||at&&V.data!==at.data)return!0;W++}return r.attributesNum!==W||r.index!==I}function g(U,L,N,I){let z={},F=L.attributes,W=0,tt=N.getAttributes();for(let Y in tt)if(tt[Y].location>=0){let V=F[Y];V===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(V=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(V=U.instanceColor));let at={};at.attribute=V,V&&V.data&&(at.data=V.data),z[Y]=at,W++}r.attributes=z,r.attributesNum=W,r.index=I}function _(){let U=r.newAttributes;for(let L=0,N=U.length;L<N;L++)U[L]=0}function p(U){m(U,0)}function m(U,L){let N=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;N[U]=1,I[U]===0&&(i.enableVertexAttribArray(U),I[U]=1),z[U]!==L&&(i.vertexAttribDivisor(U,L),z[U]=L)}function x(){let U=r.newAttributes,L=r.enabledAttributes;for(let N=0,I=L.length;N<I;N++)L[N]!==U[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function y(U,L,N,I,z,F,W){W===!0?i.vertexAttribIPointer(U,L,N,z,F):i.vertexAttribPointer(U,L,N,I,z,F)}function b(U,L,N,I){_();let z=I.attributes,F=N.getAttributes(),W=L.defaultAttributeValues;for(let tt in F){let Y=F[tt];if(Y.location>=0){let O=z[tt];if(O===void 0&&(tt==="instanceMatrix"&&U.instanceMatrix&&(O=U.instanceMatrix),tt==="instanceColor"&&U.instanceColor&&(O=U.instanceColor)),O!==void 0){let V=O.normalized,at=O.itemSize,mt=t.get(O);if(mt===void 0)continue;let Pt=mt.buffer,Ct=mt.type,qt=mt.bytesPerElement,Z=Ct===i.INT||Ct===i.UNSIGNED_INT||O.gpuType===Ia;if(O.isInterleavedBufferAttribute){let nt=O.data,yt=nt.stride,et=O.offset;if(nt.isInstancedInterleavedBuffer){for(let ut=0;ut<Y.locationSize;ut++)m(Y.location+ut,nt.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ut=0;ut<Y.locationSize;ut++)p(Y.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let ut=0;ut<Y.locationSize;ut++)y(Y.location+ut,at/Y.locationSize,Ct,V,yt*qt,(et+at/Y.locationSize*ut)*qt,Z)}else{if(O.isInstancedBufferAttribute){for(let nt=0;nt<Y.locationSize;nt++)m(Y.location+nt,O.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let nt=0;nt<Y.locationSize;nt++)p(Y.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let nt=0;nt<Y.locationSize;nt++)y(Y.location+nt,at/Y.locationSize,Ct,V,at*qt,at/Y.locationSize*nt*qt,Z)}}else if(W!==void 0){let V=W[tt];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(Y.location,V);break;case 3:i.vertexAttrib3fv(Y.location,V);break;case 4:i.vertexAttrib4fv(Y.location,V);break;default:i.vertexAttrib1fv(Y.location,V)}}}}x()}function M(){A();for(let U in n){let L=n[U];for(let N in L){let I=L[N];for(let z in I){let F=I[z];for(let W in F)d(F[W].object),delete F[W];delete I[z]}}delete n[U]}}function S(U){if(n[U.id]===void 0)return;let L=n[U.id];for(let N in L){let I=L[N];for(let z in I){let F=I[z];for(let W in F)d(F[W].object),delete F[W];delete I[z]}}delete n[U.id]}function w(U){for(let L in n){let N=n[L];for(let I in N){let z=N[I];if(z[U.id]===void 0)continue;let F=z[U.id];for(let W in F)d(F[W].object),delete F[W];delete z[U.id]}}}function v(U){for(let L in n){let N=n[L],I=U.isInstancedMesh===!0?U.id:0,z=N[I];if(z!==void 0){for(let F in z){let W=z[F];for(let tt in W)d(W[tt].object),delete W[tt];delete z[F]}delete N[I],Object.keys(N).length===0&&delete n[L]}}}function A(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function _x(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),e.update(l,n,d))}function a(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let h=0;for(let u=0;u<d;u++)h+=l[u];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function yx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==En&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let v=w===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==cn&&w!==wn&&!v&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(Kt("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:b,maxSamples:M,samples:S}}function vx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new un,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let u=f.length!==0||h||n!==0||s;return s=h,n=f.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=d(f,h,0)},this.setState=function(f,h,u){let g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?d(null):l();else{let x=r?0:n,y=x*4,b=m.clippingState||null;c.value=b,b=d(g,h,y,u);for(let M=0;M!==y;++M)b[M]=e[M];m.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,h,u,g){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let m=u+_*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,b=u;y!==_;++y,b+=4)o.copy(f[y]).applyMatrix4(x,a),o.normal.toArray(p,b),p[b+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var $s=4,bx=6,Mx=20,Sx=256,jr=new ks,Hu=new Qt,yh=null,vh=0,bh=0,Mh=!1,wx=new P,Qi=new P,_l=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=wx}=r;yh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(yh,vh,bh),this._renderer.xr.enabled=Mh,t.scissorTest=!1,Xs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ni||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:Bn,format:En,colorSpace:fr,depthBuffer:!1},s=Gu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ex(r)),this._blurMaterial=Tx(r,t,e),this._ggxMaterial=Ax(r,t,e)}return s}_compileMaterial(t){let e=new pe(new Ee,t);this._renderer.compile(e,jr)}_sceneToCubeUV(t,e,n,s,r){let c=new Ge(90,1,e,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(Hu),f.toneMapping=Fn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new pe(new Xe,new Dn({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,p=_.material,m=!1,x=t.background;x?x.isColor&&(p.color.copy(x),t.background=null,m=!0):(p.color.copy(Hu),m=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[y],r.y,r.z)):b===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[y]));let M=this._cubeSize;Xs(s,b*M,y>2?M:0,M,M),f.setRenderTarget(s),m&&f.render(_,c),f.render(t,c)}f.toneMapping=u,f.autoClear=h,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ni||t.mapping===Ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Xs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,jr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),f=Math.sqrt(l*l-d*d),h=l*1.25,u=f*h,{_lodMax:g}=this,_=this._sizeLods[n],p=3*_*(n>g-$s?n-g+$s:0),m=4*(this._cubeSize-_);c.envMap.value=t.texture,c.roughness.value=u,c.mipInt.value=g-e,Xs(r,p,m,3*_,2*_),s.setRenderTarget(r),s.render(a,jr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,Xs(t,p,m,3*_,2*_),s.setRenderTarget(t),s.render(a,jr)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,o),this._blurPass(r,t,n,n,o)}_blurPass(t,e,n,s,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;let l=a.uniforms;l.envMap.value=t.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let d=this._sizeLods[s],f=3*d*(s>this._lodMax-$s?s-this._lodMax+$s:0),h=4*(this._cubeSize-d);Xs(e,f,h,3*d,2*d),o.setRenderTarget(e),o.render(c,jr)}};function Ex(i){let t=[],e=[],n=i,s=i-$s+1+bx;for(let r=0;r<s;r++){let o=Math.pow(2,n);t.push(o);let a=1/(o-2),c=-a,l=1+a,d=[c,c,l,c,l,l,c,c,l,l,c,l],f=6,h=6,u=3,g=new Float32Array(u*h*f),_=new Float32Array(u*h*f);for(let m=0;m<f;m++){let x=m%3*2/3-1,y=m>2?0:-1,b=[x,y,0,x+2/3,y,0,x+2/3,y+1,0,x,y,0,x+2/3,y+1,0,x,y+1,0];g.set(b,u*h*m);for(let M=0;M<h;M++){let S=d[M*2]*2-1,w=d[M*2+1]*2-1;m===0?Qi.set(1,w,S):m===1?Qi.set(-S,1,-w):m===2?Qi.set(-S,w,1):m===3?Qi.set(-1,w,-S):m===4?Qi.set(-S,-1,w):Qi.set(S,w,-1),Qi.toArray(_,(m*h+M)*u)}}let p=new Ee;p.setAttribute("position",new Ke(g,u)),p.setAttribute("outputDirection",new Ke(_,u)),e.push(new pe(p,null)),n>$s&&n--}return{lodMeshes:e,sizeLods:t}}function Gu(i,t,e){let n=new ln(i,t,e);return n.texture.mapping=Wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ax(i,t,e){return new pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Sx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bl(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Tx(i,t,e){return new pn({name:"SphericalGaussianBlur",defines:{SAMPLES:Mx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:bl(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Wu(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bl(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Xu(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function bl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var yl=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xe(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ni});r.uniforms.tEquirect.value=e;let o=new pe(s,r),a=e.minFilter;return e.minFilter===Di&&(e.minFilter=qe),new Ea(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};function Cx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,u=!1){return h==null?null:u?o(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===Ta||u===Ca)if(t.has(h)){let g=t.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new yl(g.height);return _.fromEquirectangularTexture(i,h),t.set(h,_),h.addEventListener("dispose",l),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){let u=h.mapping,g=u===Ta||u===Ca,_=u===Ni||u===Ki;if(g||_){let p=e.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new _l(i)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let x=h.image;return g&&x&&x.height>0||_&&x&&c(x)?(n===null&&(n=new _l(i)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",d),p.texture):null}}}return h}function a(h,u){return u===Ta?h.mapping=Ni:u===Ca&&(h.mapping=Ki),h}function c(h){let u=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&u++;return u===g}function l(h){let u=h.target;u.removeEventListener("dispose",l);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function d(h){let u=h.target;u.removeEventListener("dispose",d);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Rx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wi("WebGLRenderer: "+n+" extension not supported."),s}}}function Ix(i,t,e,n){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];let u=r.get(h);u&&(t.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(f){let h=f.attributes;for(let u in h)t.update(h[u],i.ARRAY_BUFFER)}function l(f){let h=[],u=f.index,g=f.attributes.position,_=0;if(g===void 0)return;if(u!==null){let x=u.array;_=u.version;for(let y=0,b=x.length;y<b;y+=3){let M=x[y+0],S=x[y+1],w=x[y+2];h.push(M,S,S,w,w,M)}}else{let x=g.array;_=g.version;for(let y=0,b=x.length/3-1;y<b;y+=3){let M=y+0,S=y+1,w=y+2;h.push(M,S,S,w,w,M)}}let p=new(g.count>=65535?vr:yr)(h,1);p.version=_;let m=r.get(f);m&&t.remove(m),r.set(f,p)}function d(f){let h=r.get(f);if(h){let u=f.index;u!==null&&h.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:d}}function Px(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*o),e.update(h,n,1)}function l(f,h,u){u!==0&&(i.drawElementsInstanced(n,h,r,f*o,u),e.update(h,n,u))}function d(f,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,u);let _=0;for(let p=0;p<u;p++)_+=h[p];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function Lx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Nx(i,t,e){let n=new WeakMap,s=new Pe;function r(o,a,c){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0,h=n.get(a);if(h===void 0||h.count!==f){let A=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;u===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let b=a.attributes.position.count*y,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*M*4*f),w=new xr(S,b,M,f);w.type=wn,w.needsUpdate=!0;let v=y*4;for(let C=0;C<f;C++){let U=p[C],L=m[C],N=x[C],I=b*M*4*C;for(let z=0;z<U.count;z++){let F=z*v;u===!0&&(s.fromBufferAttribute(U,z),S[I+F+0]=s.x,S[I+F+1]=s.y,S[I+F+2]=s.z,S[I+F+3]=0),g===!0&&(s.fromBufferAttribute(L,z),S[I+F+4]=s.x,S[I+F+5]=s.y,S[I+F+6]=s.z,S[I+F+7]=0),_===!0&&(s.fromBufferAttribute(N,z),S[I+F+8]=s.x,S[I+F+9]=s.y,S[I+F+10]=s.z,S[I+F+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:w,size:new gt(b,M)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<l.length;_++)u+=l[_];let g=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Dx(i,t,e,n,s){let r=new WeakMap;function o(l){let d=s.render.frame,f=l.geometry,h=t.get(l,f);if(r.get(h)!==d&&(t.update(h),r.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return h}function a(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:a}}var Ux={[jc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[Gr]:"ACES_FILMIC_TONE_MAPPING",[nh]:"AGX_TONE_MAPPING",[ih]:"NEUTRAL_TONE_MAPPING",[eh]:"CUSTOM_TONE_MAPPING"};function Fx(i,t,e,n,s,r){let o=new ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new Ee;l.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ee([0,2,0,0,2,0],2));let d=new ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pe(l,d),h=new ks(-1,1,1,-1,0,1),u=null,g=null,_=!1,p,m=null,x=[],y=!1;this.setSize=function(b,M){o.setSize(b,M),a!==null&&a.setSize(b,M),c!==null&&c.setSize(b,M);for(let S=0;S<x.length;S++){let w=x[S];w.setSize&&w.setSize(b,M)}},this.setEffects=function(b){x=b,y=x.length>0&&x[0].isRenderPass===!0;let M=o.width,S=o.height;x.length>0&&a===null&&(a=new ln(M,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),c=new ln(M,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<x.length;w++){let v=x[w];v.setSize&&v.setSize(M,S)}},this.begin=function(b,M){if(_||b.toneMapping===Fn&&x.length===0)return!1;if(m=M,M!==null){let S=M.width,w=M.height;(o.width!==S||o.height!==w)&&this.setSize(S,w)}return y===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=Fn,!0},this.hasRenderPass=function(){return y},this.end=function(b,M){b.toneMapping=p,_=!0;let S=o,w=a;for(let v=0;v<x.length;v++){let A=x[v];A.enabled!==!1&&(A.render(b,w,S,M),A.needsSwap!==!1&&(S=w,w=w===a?c:a))}if(u!==b.outputColorSpace||g!==b.toneMapping){u=b.outputColorSpace,g=b.toneMapping,d.defines={},ue.getTransfer(u)===_e&&(d.defines.SRGB_TRANSFER="");let v=Ux[g];v&&(d.defines[v]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=S.texture,b.setRenderTarget(m),b.render(f,h),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),d.dispose()}}var uf=new rn,Eh=new Ci(1,1),ff=new xr,pf=new Qo,mf=new wr,$u=[],qu=[],Yu=new Float32Array(16),Zu=new Float32Array(9),Ju=new Float32Array(4);function Ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$u[s];if(r===void 0&&(r=new Float32Array(s),$u[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ml(i,t){let e=qu[t];e===void 0&&(e=new Int32Array(t),qu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function Vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;Ju.set(n),i.uniformMatrix2fv(this.addr,!1,Ju),ze(e,n)}}function Hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;Zu.set(n),i.uniformMatrix3fv(this.addr,!1,Zu),ze(e,n)}}function Gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;Yu.set(n),i.uniformMatrix4fv(this.addr,!1,Yu),ze(e,n)}}function Wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function Yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Eh.compareFunction=e.isReversedDepthBuffer()?ml:pl,r=Eh):r=uf,e.setTexture2D(t||r,s)}function Qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pf,s)}function t_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||mf,s)}function e_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ff,s)}function n_(i){switch(i){case 5126:return Ox;case 35664:return Bx;case 35665:return kx;case 35666:return zx;case 35674:return Vx;case 35675:return Hx;case 35676:return Gx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return $x;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Zx;case 36295:return Jx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return e_}}function i_(i,t){i.uniform1fv(this.addr,t)}function s_(i,t){let e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function r_(i,t){let e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function o_(i,t){let e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function a_(i,t){let e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function l_(i,t){let e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function c_(i,t){let e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function h_(i,t){i.uniform1iv(this.addr,t)}function d_(i,t){i.uniform2iv(this.addr,t)}function u_(i,t){i.uniform3iv(this.addr,t)}function f_(i,t){i.uniform4iv(this.addr,t)}function p_(i,t){i.uniform1uiv(this.addr,t)}function m_(i,t){i.uniform2uiv(this.addr,t)}function g_(i,t){i.uniform3uiv(this.addr,t)}function x_(i,t){i.uniform4uiv(this.addr,t)}function __(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Eh:o=uf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function y_(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pf,r[o])}function v_(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||mf,r[o])}function b_(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ff,r[o])}function M_(i){switch(i){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return o_;case 35674:return a_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return d_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return b_}}var Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=n_(e.type)}},Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M_(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function Ku(i,t){i.seq.push(t),i.map[t.id]=t}function S_(i,t,e){let n=i.name,s=n.length;for(Sh.lastIndex=0;;){let r=Sh.exec(n),o=Sh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ku(e,l===void 0?new Ah(a,i,t):new Th(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Ch(a),Ku(e,f)),e=f}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);S_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ju(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var w_=37297,E_=0;function A_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Qu=new ne;function T_(i){ue._getMatrix(Qu,ue.workingColorSpace,i);let t=`mat3( ${Qu.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case pr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+A_(i.getShaderSource(t),a)}else return r}function C_(i,t){let e=T_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var R_={[jc]:"Linear",[Qc]:"Reinhard",[th]:"Cineon",[Gr]:"ACESFilmic",[nh]:"AgX",[ih]:"Neutral",[eh]:"Custom"};function I_(i,t){let e=R_[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xl=new P;function P_(){ue.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),t=xl.y.toFixed(4),e=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function N_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function to(i){return i!==""}function ef(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(i){return i.replace(U_,O_)}var F_=new Map;function O_(i,t){let e=le[t];if(e===void 0){let n=F_.get(t);if(n!==void 0)e=le[n],Kt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Rh(e)}var B_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(i){return i.replace(B_,k_)}function k_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var z_={[Zi]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function V_(i){return z_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H_={[Ni]:"ENVMAP_TYPE_CUBE",[Ki]:"ENVMAP_TYPE_CUBE",[Wr]:"ENVMAP_TYPE_CUBE_UV"};function G_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":H_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var W_={[Ki]:"ENVMAP_MODE_REFRACTION"};function X_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":W_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $_={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[_u]:"ENVMAP_BLENDING_MIX",[yu]:"ENVMAP_BLENDING_ADD"};function q_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$_[i.combine]||"ENVMAP_BLENDING_NONE"}function Y_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Z_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=V_(e),l=G_(e),d=X_(e),f=q_(e),h=Y_(e),u=L_(e),g=N_(r),_=s.createProgram(),p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(to).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(to).join(`
`),m.length>0&&(m+=`
`)):(p=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),m=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?le.tonemapping_pars_fragment:"",e.toneMapping!==Fn?I_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,C_("linearToOutputTexel",e.outputColorSpace),P_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(to).join(`
`)),o=Rh(o),o=ef(o,e),o=nf(o,e),a=Rh(a),a=ef(a,e),a=nf(a,e),o=sf(o),a=sf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+p+o,b=x+m+a,M=ju(s,s.VERTEX_SHADER,y),S=ju(s,s.FRAGMENT_SHADER,b);s.attachShader(_,M),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(U){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(S)||"",z=L.trim(),F=N.trim(),W=I.trim(),tt=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,S);else{let O=tf(s,M,"vertex"),V=tf(s,S,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+z+`
`+O+`
`+V)}else z!==""?Kt("WebGLProgram: Program Info Log:",z):(F===""||W==="")&&(Y=!1);Y&&(U.diagnostics={runnable:tt,programLog:z,vertexShader:{log:F,prefix:p},fragmentShader:{log:W,prefix:m}})}s.deleteShader(M),s.deleteShader(S),v=new qs(s,_),A=D_(s,_)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,w_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=S,this}var J_=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ph(t),e.set(t,n)),n}},Ph=class{constructor(t){this.id=J_++,this.code=t,this.usedTimes=0}};function K_(i){return i===Fi||i===Jr||i===Kr}function j_(i,t,e,n,s,r){let o=new Is,a=new Ih,c=new Set,l=[],d=new Map,f=n.logarithmicDepthBuffer,h=n.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function _(v,A,C,U,L,N){let I=U.fog,z=L.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,tt=t.get(v.envMap||F,W),Y=tt&&tt.mapping===Wr?tt.image.height:null,O=u[v.type];v.precision!==null&&(h=n.getMaxPrecision(v.precision),h!==v.precision&&Kt("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));let V=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,at=V!==void 0?V.length:0,mt=0;z.morphAttributes.position!==void 0&&(mt=1),z.morphAttributes.normal!==void 0&&(mt=2),z.morphAttributes.color!==void 0&&(mt=3);let Pt,Ct,qt,Z;if(O){let ge=si[O];Pt=ge.vertexShader,Ct=ge.fragmentShader}else{Pt=v.vertexShader,Ct=v.fragmentShader;let ge=a.getVertexShaderStage(v),G=a.getFragmentShaderStage(v);a.update(v,ge,G),qt=ge.id,Z=G.id}let nt=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),et=L.isInstancedMesh===!0,ut=L.isBatchedMesh===!0,xt=!!v.map,Jt=!!v.matcap,J=!!tt,rt=!!v.aoMap,lt=!!v.lightMap,ft=!!v.bumpMap&&v.wireframe===!1,_t=!!v.normalMap,Bt=!!v.displacementMap,Gt=!!v.emissiveMap,zt=!!v.metalnessMap,Yt=!!v.roughnessMap,D=v.anisotropy>0,de=v.clearcoat>0,re=v.dispersion>0,R=v.retroreflectivity>0,E=v.iridescence>0,H=v.sheen>0,q=v.transmission>0,Q=D&&!!v.anisotropyMap,ct=de&&!!v.clearcoatMap,dt=de&&!!v.clearcoatNormalMap,j=de&&!!v.clearcoatRoughnessMap,it=E&&!!v.iridescenceMap,wt=E&&!!v.iridescenceThicknessMap,Nt=H&&!!v.sheenColorMap,Tt=H&&!!v.sheenRoughnessMap,vt=!!v.specularMap,Wt=!!v.specularColorMap,Zt=!!v.specularIntensityMap,te=q&&!!v.transmissionMap,k=q&&!!v.thicknessMap,Et=!!v.gradientMap,st=!!v.alphaMap,bt=v.alphaTest>0,Rt=!!v.alphaHash,ot=!!v.extensions,Xt=Fn;v.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Xt=i.toneMapping);let kt={shaderID:O,shaderType:v.type,shaderName:v.name,vertexShader:Pt,fragmentShader:Ct,defines:v.defines,customVertexShaderID:qt,customFragmentShaderID:Z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:ut,batchingColor:ut&&L._colorsTexture!==null,instancing:et,instancingColor:et&&L.instanceColor!==null,instancingMorph:et&&L.morphTexture!==null,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:xt,matcap:Jt,envMap:J,envMapMode:J&&tt.mapping,envMapCubeUVHeight:Y,aoMap:rt,lightMap:lt,bumpMap:ft,normalMap:_t,displacementMap:Bt,emissiveMap:Gt,normalMapObjectSpace:_t&&v.normalMapType===Mu,normalMapTangentSpace:_t&&v.normalMapType===fl,packedNormalMap:_t&&v.normalMapType===fl&&K_(v.normalMap.format),metalnessMap:zt,roughnessMap:Yt,anisotropy:D,anisotropyMap:Q,clearcoat:de,clearcoatMap:ct,clearcoatNormalMap:dt,clearcoatRoughnessMap:j,dispersion:re,retroreflection:R,iridescence:E,iridescenceMap:it,iridescenceThicknessMap:wt,sheen:H,sheenColorMap:Nt,sheenRoughnessMap:Tt,specularMap:vt,specularColorMap:Wt,specularIntensityMap:Zt,transmission:q,transmissionMap:te,thicknessMap:k,gradientMap:Et,opaque:v.transparent===!1&&v.blending===Hs&&v.alphaToCoverage===!1,alphaMap:st,alphaTest:bt,alphaHash:Rt,combine:v.combine,mapUv:xt&&g(v.map.channel),aoMapUv:rt&&g(v.aoMap.channel),lightMapUv:lt&&g(v.lightMap.channel),bumpMapUv:ft&&g(v.bumpMap.channel),normalMapUv:_t&&g(v.normalMap.channel),displacementMapUv:Bt&&g(v.displacementMap.channel),emissiveMapUv:Gt&&g(v.emissiveMap.channel),metalnessMapUv:zt&&g(v.metalnessMap.channel),roughnessMapUv:Yt&&g(v.roughnessMap.channel),anisotropyMapUv:Q&&g(v.anisotropyMap.channel),clearcoatMapUv:ct&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:dt&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&g(v.sheenRoughnessMap.channel),specularMapUv:vt&&g(v.specularMap.channel),specularColorMapUv:Wt&&g(v.specularColorMap.channel),specularIntensityMapUv:Zt&&g(v.specularIntensityMap.channel),transmissionMapUv:te&&g(v.transmissionMap.channel),thicknessMapUv:k&&g(v.thicknessMap.channel),alphaMapUv:st&&g(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(_t||D),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(xt||st),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&_t===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:yt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:mt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:xt&&v.map.isVideoTexture===!0&&ue.getTransfer(v.map.colorSpace)===_e,decodeVideoTextureEmissive:Gt&&v.emissiveMap.isVideoTexture===!0&&ue.getTransfer(v.emissiveMap.colorSpace)===_e,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ei,flipSided:v.side===an,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ot&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&v.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function p(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)A.push(C),A.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(A,v),x(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function m(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapCubeUVHeight),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.morphAttributeCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function x(v,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let A=u[v.type],C;if(A){let U=si[A];C=ku.clone(U.uniforms)}else C=v.uniforms;return C}function b(v,A){let C=d.get(A);return C!==void 0?++C.usedTimes:(C=new Z_(i,A,v,s),l.push(C),d.set(A,C)),C}function M(v){if(--v.usedTimes===0){let A=l.indexOf(v);l[A]=l[l.length-1],l.pop(),d.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function w(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:S,programs:l,dispose:w}}function Q_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ty(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function af(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function a(h,u,g,_,p,m){let x=i[t];return x===void 0?(x={id:h.id,object:h,geometry:u,material:g,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:m},i[t]=x):(x.id=h.id,x.object=h,x.geometry=u,x.material=g,x.materialVariant=o(h),x.groupOrder=_,x.renderOrder=h.renderOrder,x.z=p,x.group=m),t++,x}function c(h,u,g,_,p,m,x){x.reversedDepth===!0&&(p=-p);let y=a(h,u,g,_,p,m);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):e.push(y)}function l(h,u,g,_,p,m){let x=a(h,u,g,_,p,m);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function d(h,u){e.length>1&&e.sort(h||ty),n.length>1&&n.sort(u||of),s.length>1&&s.sort(u||of)}function f(){for(let h=t,u=i.length;h<u;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:d}}function ey(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new af,i.set(n,[o])):s>=r.length?(o=new af,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ny(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Qt};break;case"SpotLight":e={position:new P,direction:new P,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function iy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var sy=0;function ry(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function oy(i){let t=new ny,e=iy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new ye,o=new ye;function a(l){let d=0,f=0,h=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let u=0,g=0,_=0,p=0,m=0,x=0,y=0,b=0,M=0,S=0,w=0,v=0,A=0,C=0;l.sort(ry);for(let L=0,N=l.length;L<N;L++){let I=l[L],z=I.color,F=I.intensity,W=I.distance,tt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Fi?tt=I.shadow.map.texture:tt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=z.r*F,f+=z.g*F,h+=z.b*F;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(I.sh.coefficients[Y],F);C++}else if(I.isSunLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,V=e.get(I);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[g]=V,n.sunShadowMap[g]=tt;let at=O.getViewportCount();for(let mt=0;mt<at;mt++)n.sunShadowMatrix[_+mt]=O.getMatrix(mt),n.sunShadowCascade[_+mt]=O._cascadeData[mt];_+=at,g++}n.sun[u]=Y,u++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,V=e.get(I);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=tt,n.directionalShadowMatrix[p]=I.shadow.matrix,M++}n.directional[p]=Y,p++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(z).multiplyScalar(F),Y.distance=W,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[x]=Y;let O=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,O.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[x]=O.matrix,I.castShadow){let V=e.get(I);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=tt,w++}x++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(z).multiplyScalar(F),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=Y,y++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let O=I.shadow,V=e.get(I);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,V.shadowCameraNear=O.camera.near,V.shadowCameraFar=O.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=tt,n.pointShadowMatrix[m]=I.shadow.matrix,S++}n.point[m]=Y,m++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(F),Y.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[b]=Y,b++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=h;let U=n.hash;(U.sunLength!==u||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==x||U.rectAreaLength!==y||U.hemiLength!==b||U.numSunShadows!==g||U.numDirectionalShadows!==M||U.numPointShadows!==S||U.numSpotShadows!==w||U.numSpotMaps!==v||U.numLightProbes!==C)&&(n.sun.length=u,n.directional.length=p,n.spot.length=x,n.rectArea.length=y,n.point.length=m,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+v-A,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,U.sunLength=u,U.directionalLength=p,U.pointLength=m,U.spotLength=x,U.rectAreaLength=y,U.hemiLength=b,U.numSunShadows=g,U.numDirectionalShadows=M,U.numPointShadows=S,U.numSpotShadows=w,U.numSpotMaps=v,U.numLightProbes=C,n.version=sy++)}function c(l,d){let f=0,h=0,u=0,g=0,_=0,p=0,m=d.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let b=l[x];if(b.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),f++}else if(b.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(b.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function lf(i){let t=new oy(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function o(h){e.push(h)}function a(h){n.push(h)}function c(h){s.push(h)}function l(){t.setup(e)}function d(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:d,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function ay(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new lf(i),t.set(s,[a])):r>=o.length?(a=new lf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cy=`uniform sampler2D shadow_pass;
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
}`,hy=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],dy=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],cf=new ye,Qr=new P,wh=new P;function uy(i,t,e){let n=new Ls,s=new gt,r=new gt,o=new Pe,a=new fa,c=new pa,l={},d=e.maxTextureSize,f={[ti]:an,[an]:ti,[ei]:ei},h=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:ly,fragmentShader:cy}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pe(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zi;let m=this.type;this.render=function(S,w,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Qd&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zi);let A=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ni),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=m!==this.type;N&&w.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=S.length;I<z;I++){let F=S[I],W=F.shadow;if(W===void 0){Kt("WebGLShadowMap:",F,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let tt=W.getFrameExtents();s.multiply(tt),r.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/tt.x),s.x=r.x*tt.x,W.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/tt.y),s.y=r.y*tt.y,W.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||N===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Vs){if(F.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new ln(s.x,s.y,{format:Fi,type:Bn,minFilter:qe,magFilter:qe,generateMipmaps:!1}),W.map.texture.name=F.name+".shadowMap",W.map.depthTexture=new Ci(s.x,s.y,wn),W.map.depthTexture.name=F.name+".shadowMapDepth",W.map.depthTexture.format=Zn,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=We,W.map.depthTexture.magFilter=We}else F.isPointLight?(W.map=new yl(s.x),W.map.depthTexture=new sa(s.x,On)):(W.map=new ln(s.x,s.y),W.map.depthTexture=new Ci(s.x,s.y,On)),W.map.depthTexture.name=F.name+".shadowMap",W.map.depthTexture.format=Zn,this.type===Zi?(W.map.depthTexture.compareFunction=Y?ml:pl,W.map.depthTexture.minFilter=qe,W.map.depthTexture.magFilter=qe):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=We,W.map.depthTexture.magFilter=We);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let O=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();F.isPointLight!==!0&&W.updateMatrices(F,v);for(let V=0;V<O;V++){let at=W.getCamera(V);if(F.isPointLight){let mt=W.camera,Pt=W.matrix,Ct=F.distance||mt.far;Ct!==mt.far&&(mt.far=Ct,mt.updateProjectionMatrix()),Qr.setFromMatrixPosition(F.matrixWorld),mt.position.copy(Qr),wh.copy(mt.position),wh.add(hy[V]),mt.up.copy(dy[V]),mt.lookAt(wh),mt.updateMatrixWorld(),Pt.makeTranslation(-Qr.x,-Qr.y,-Qr.z),cf.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(cf,mt.coordinateSystem,mt.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,V),i.clear();else{V===0&&(i.setRenderTarget(W.map),i.clear());let mt=W.getViewport(V);o.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),L.viewport(o)}n=W.getFrustum(V),b(w,v,at,F,this.type)}W.isPointLightShadow!==!0&&this.type===Vs&&x(W,v),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(A,C,U)};function x(S,w){let v=t.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new ln(s.x,s.y,{format:Fi,type:Bn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,v,h,_,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,v,u,_,null)}function y(S,w,v,A){let C=null,U=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)C=U;else if(C=v.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let L=C.uuid,N=w.uuid,I=l[L];I===void 0&&(I={},l[L]=I);let z=I[N];z===void 0&&(z=C.clone(),I[N]=z,w.addEventListener("dispose",M)),C=z}if(C.visible=w.visible,C.wireframe=w.wireframe,A===Vs?C.side=w.shadowSide!==null?w.shadowSide:w.side:C.side=w.shadowSide!==null?w.shadowSide:f[w.side],C.alphaMap=w.alphaMap,C.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,C.map=w.map,C.clipShadows=w.clipShadows,C.clippingPlanes=w.clippingPlanes,C.clipIntersection=w.clipIntersection,C.displacementMap=w.displacementMap,C.displacementScale=w.displacementScale,C.displacementBias=w.displacementBias,C.wireframeLinewidth=w.wireframeLinewidth,C.linewidth=w.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=i.properties.get(C);L.light=v}return C}function b(S,w,v,A,C){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Vs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let N=t.update(S),I=S.material;if(Array.isArray(I)){let z=N.groups;for(let F=0,W=z.length;F<W;F++){let tt=z[F],Y=I[tt.materialIndex];if(Y&&Y.visible){let O=y(S,Y,A,C);S.onBeforeShadow(i,S,w,v,N,O,tt),i.renderBufferDirect(v,null,N,O,S,tt),S.onAfterShadow(i,S,w,v,N,O,tt)}}}else if(I.visible){let z=y(S,I,A,C);S.onBeforeShadow(i,S,w,v,N,z,null),i.renderBufferDirect(v,null,N,z,S,null),S.onAfterShadow(i,S,w,v,N,z,null)}}let L=S.children;for(let N=0,I=L.length;N<I;N++)b(L[N],w,v,A,C)}function M(S){S.target.removeEventListener("dispose",M);for(let v in l){let A=l[v],C=S.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function fy(i,t){function e(){let k=!1,Et=new Pe,st=null,bt=new Pe(0,0,0,0);return{setMask:function(Rt){st!==Rt&&!k&&(i.colorMask(Rt,Rt,Rt,Rt),st=Rt)},setLocked:function(Rt){k=Rt},setClear:function(Rt,ot,Xt,kt,ge){ge===!0&&(Rt*=kt,ot*=kt,Xt*=kt),Et.set(Rt,ot,Xt,kt),bt.equals(Et)===!1&&(i.clearColor(Rt,ot,Xt,kt),bt.copy(Et))},reset:function(){k=!1,st=null,bt.set(-1,0,0,0)}}}function n(){let k=!1,Et=!1,st=null,bt=null,Rt=null;return{setReversed:function(ot){if(Et!==ot){let Xt=t.get("EXT_clip_control");ot?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),Et=ot;let kt=Rt;Rt=null,this.setClear(kt)}},getReversed:function(){return Et},setTest:function(ot){ot?nt(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(ot){st!==ot&&!k&&(i.depthMask(ot),st=ot)},setFunc:function(ot){if(Et&&(ot=Nu[ot]),bt!==ot){switch(ot){case Ho:i.depthFunc(i.NEVER);break;case Go:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case Yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=ot}},setLocked:function(ot){k=ot},setClear:function(ot){Rt!==ot&&(Rt=ot,Et&&(ot=1-ot),i.clearDepth(ot))},reset:function(){k=!1,st=null,bt=null,Rt=null,Et=!1}}}function s(){let k=!1,Et=null,st=null,bt=null,Rt=null,ot=null,Xt=null,kt=null,ge=null;return{setTest:function(G){k||(G?nt(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(G){Et!==G&&!k&&(i.stencilMask(G),Et=G)},setFunc:function(G,At,Mt){(st!==G||bt!==At||Rt!==Mt)&&(i.stencilFunc(G,At,Mt),st=G,bt=At,Rt=Mt)},setOp:function(G,At,Mt){(ot!==G||Xt!==At||kt!==Mt)&&(i.stencilOp(G,At,Mt),ot=G,Xt=At,kt=Mt)},setLocked:function(G){k=G},setClear:function(G){ge!==G&&(i.clearStencil(G),ge=G)},reset:function(){k=!1,Et=null,st=null,bt=null,Rt=null,ot=null,Xt=null,kt=null,ge=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,d={},f={},h={},u=new WeakMap,g=[],_=null,p=!1,m=null,x=null,y=null,b=null,M=null,S=null,w=null,v=new Qt(0,0,0),A=0,C=!1,U=null,L=null,N=null,I=null,z=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,tt=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=tt>=1):Y.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=tt>=2);let O=null,V={},at=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),Pt=new Pe().fromArray(at),Ct=new Pe().fromArray(mt);function qt(k,Et,st,bt){let Rt=new Uint8Array(4),ot=i.createTexture();i.bindTexture(k,ot),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<st;Xt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(Et+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return ot}let Z={};Z[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(Es),ft(!1),_t(Xc),nt(i.CULL_FACE),rt(ni);function nt(k){d[k]!==!0&&(i.enable(k),d[k]=!0)}function yt(k){d[k]!==!1&&(i.disable(k),d[k]=!1)}function et(k,Et){return h[k]!==Et?(i.bindFramebuffer(k,Et),h[k]=Et,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Et),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function ut(k,Et){let st=g,bt=!1;if(k){st=u.get(Et),st===void 0&&(st=[],u.set(Et,st));let Rt=k.textures;if(st.length!==Rt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Xt=Rt.length;ot<Xt;ot++)st[ot]=i.COLOR_ATTACHMENT0+ot;st.length=Rt.length,bt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,bt=!0);bt&&i.drawBuffers(st)}function xt(k){return _!==k?(i.useProgram(k),_=k,!0):!1}let Jt={[Ji]:i.FUNC_ADD,[eu]:i.FUNC_SUBTRACT,[nu]:i.FUNC_REVERSE_SUBTRACT};Jt[iu]=i.MIN,Jt[su]=i.MAX;let J={[ru]:i.ZERO,[ou]:i.ONE,[au]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[fu]:i.SRC_ALPHA_SATURATE,[du]:i.DST_COLOR,[cu]:i.DST_ALPHA,[lu]:i.ONE_MINUS_SRC_COLOR,[Jc]:i.ONE_MINUS_SRC_ALPHA,[uu]:i.ONE_MINUS_DST_COLOR,[hu]:i.ONE_MINUS_DST_ALPHA,[pu]:i.CONSTANT_COLOR,[mu]:i.ONE_MINUS_CONSTANT_COLOR,[gu]:i.CONSTANT_ALPHA,[xu]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(k,Et,st,bt,Rt,ot,Xt,kt,ge,G){if(k===ni){p===!0&&(yt(i.BLEND),p=!1);return}if(p===!1&&(nt(i.BLEND),p=!0),k!==tu){if(k!==m||G!==C){if((x!==Ji||M!==Ji)&&(i.blendEquation(i.FUNC_ADD),x=Ji,M=Ji),G)switch(k){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $c:i.blendFunc(i.ONE,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",k);break}else switch(k){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $c:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qc:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",k);break}y=null,b=null,S=null,w=null,v.set(0,0,0),A=0,m=k,C=G}return}Rt=Rt||Et,ot=ot||st,Xt=Xt||bt,(Et!==x||Rt!==M)&&(i.blendEquationSeparate(Jt[Et],Jt[Rt]),x=Et,M=Rt),(st!==y||bt!==b||ot!==S||Xt!==w)&&(i.blendFuncSeparate(J[st],J[bt],J[ot],J[Xt]),y=st,b=bt,S=ot,w=Xt),(kt.equals(v)===!1||ge!==A)&&(i.blendColor(kt.r,kt.g,kt.b,ge),v.copy(kt),A=ge),m=k,C=!1}function lt(k,Et){k.side===ei?yt(i.CULL_FACE):nt(i.CULL_FACE);let st=k.side===an;Et&&(st=!st),ft(st),k.blending===Hs&&k.transparent===!1?rt(ni):rt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let bt=k.stencilWrite;a.setTest(bt),bt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Gt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(k){U!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),U=k)}function _t(k){k!==Kd?(nt(i.CULL_FACE),k!==L&&(k===Xc?i.cullFace(i.BACK):k===jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),L=k}function Bt(k){k!==N&&(W&&i.lineWidth(k),N=k)}function Gt(k,Et,st){k?(nt(i.POLYGON_OFFSET_FILL),(I!==Et||z!==st)&&(I=Et,z=st,o.getReversed()&&(Et=-Et),i.polygonOffset(Et,st))):yt(i.POLYGON_OFFSET_FILL)}function zt(k){k?nt(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function Yt(k){k===void 0&&(k=i.TEXTURE0+F-1),O!==k&&(i.activeTexture(k),O=k)}function D(k,Et,st){st===void 0&&(O===null?st=i.TEXTURE0+F-1:st=O);let bt=V[st];bt===void 0&&(bt={type:void 0,texture:void 0},V[st]=bt),(bt.type!==k||bt.texture!==Et)&&(O!==st&&(i.activeTexture(st),O=st),i.bindTexture(k,Et||Z[k]),bt.type=k,bt.texture=Et)}function de(){let k=V[O];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(k){jt("WebGLState:",k)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(k){jt("WebGLState:",k)}}function E(){try{i.texSubImage2D(...arguments)}catch(k){jt("WebGLState:",k)}}function H(){try{i.texSubImage3D(...arguments)}catch(k){jt("WebGLState:",k)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(k){jt("WebGLState:",k)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(k){jt("WebGLState:",k)}}function ct(){try{i.texStorage2D(...arguments)}catch(k){jt("WebGLState:",k)}}function dt(){try{i.texStorage3D(...arguments)}catch(k){jt("WebGLState:",k)}}function j(){try{i.texImage2D(...arguments)}catch(k){jt("WebGLState:",k)}}function it(){try{i.texImage3D(...arguments)}catch(k){jt("WebGLState:",k)}}function wt(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function Nt(k,Et){f[k]!==Et&&(i.pixelStorei(k,Et),f[k]=Et)}function Tt(k){Pt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Pt.copy(k))}function vt(k){Ct.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Ct.copy(k))}function Wt(k,Et){let st=l.get(Et);st===void 0&&(st=new WeakMap,l.set(Et,st));let bt=st.get(k);bt===void 0&&(bt=i.getUniformBlockIndex(Et,k.name),st.set(k,bt))}function Zt(k,Et){let bt=l.get(Et).get(k);c.get(Et)!==bt&&(i.uniformBlockBinding(Et,bt,k.__bindingPointIndex),c.set(Et,bt))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},f={},O=null,V={},h={},u=new WeakMap,g=[],_=null,p=!1,m=null,x=null,y=null,b=null,M=null,S=null,w=null,v=new Qt(0,0,0),A=0,C=!1,U=null,L=null,N=null,I=null,z=null,Pt.set(0,0,i.canvas.width,i.canvas.height),Ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:yt,bindFramebuffer:et,drawBuffers:ut,useProgram:xt,setBlending:rt,setMaterial:lt,setFlipSided:ft,setCullFace:_t,setLineWidth:Bt,setPolygonOffset:Gt,setScissorTest:zt,activeTexture:Yt,bindTexture:D,unbindTexture:de,compressedTexImage2D:re,compressedTexImage3D:R,texImage2D:j,texImage3D:it,pixelStorei:Nt,getParameter:wt,updateUBOMapping:Wt,uniformBlockBinding:Zt,texStorage2D:ct,texStorage3D:dt,texSubImage2D:E,texSubImage3D:H,compressedTexSubImage2D:q,compressedTexSubImage3D:Q,scissor:Tt,viewport:vt,reset:te}}function py(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,d=new WeakMap,f=new Set,h,u=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,E){return g?new OffscreenCanvas(R,E):mr("canvas")}function p(R,E,H){let q=1,Q=re(R);if((Q.width>H||Q.height>H)&&(q=H/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ct=Math.floor(q*Q.width),dt=Math.floor(q*Q.height);h===void 0&&(h=_(ct,dt));let j=E?_(ct,dt):h;return j.width=ct,j.height=dt,j.getContext("2d").drawImage(R,0,0,ct,dt),Kt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+dt+")."),j}else return"data"in R&&Kt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function x(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,E,H,q,Q,ct=!1){if(R!==null){if(i[R]!==void 0)return i[R];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let dt;q&&(dt=t.get("EXT_texture_norm16"),dt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8),H===i.UNSIGNED_SHORT&&dt&&(j=dt.R16_EXT),H===i.SHORT&&dt&&(j=dt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),E===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8),H===i.UNSIGNED_SHORT&&dt&&(j=dt.RG16_EXT),H===i.SHORT&&dt&&(j=dt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(H===i.UNSIGNED_SHORT&&dt&&(j=dt.RGB16_EXT),H===i.SHORT&&dt&&(j=dt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){let it=ct?pr:ue.getTransfer(Q);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=it===_e?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&dt&&(j=dt.RGBA16_EXT),H===i.SHORT&&dt&&(j=dt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(R,E){let H;return R?E===null||E===On||E===Ws?H=i.DEPTH24_STENCIL8:E===wn?H=i.DEPTH32F_STENCIL8:E===Gs&&(H=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===On||E===Ws?H=i.DEPTH_COMPONENT24:E===wn?H=i.DEPTH_COMPONENT32F:E===Gs&&(H=i.DEPTH_COMPONENT16),H}function S(R,E){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==We&&R.minFilter!==qe?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function w(R){let E=R.target;E.removeEventListener("dispose",w),A(E),E.isVideoTexture&&d.delete(E),E.isHTMLTexture&&f.delete(E)}function v(R){let E=R.target;E.removeEventListener("dispose",v),U(E)}function A(R){let E=n.get(R);if(E.__webglInit===void 0)return;let H=R.source,q=u.get(H);if(q){let Q=q[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&C(R),Object.keys(q).length===0&&u.delete(H)}n.remove(R)}function C(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let H=R.source,q=u.get(H);delete q[E.__cacheKey],o.memory.textures--}function U(R){let E=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let Q=0;Q<E.__webglFramebuffer[q].length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[q][Q]);else i.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)i.deleteFramebuffer(E.__webglFramebuffer[q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let H=R.textures;for(let q=0,Q=H.length;q<Q;q++){let ct=n.get(H[q]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(H[q])}n.remove(R)}let L=0;function N(){L=0}function I(){return L}function z(R){L=R}function F(){let R=L;return R>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function W(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function tt(R,E){let H=n.get(R);if(R.isVideoTexture&&D(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let q=R.image;if(q===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(H,R,E);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function Y(R,E){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){yt(H,R,E);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function O(R,E){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){yt(H,R,E);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function V(R,E){let H=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&H.__version!==R.version){et(H,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}let at={[As]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[Zo]:i.MIRRORED_REPEAT},mt={[We]:i.NEAREST,[vu]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},Pt={[wu]:i.NEVER,[Ru]:i.ALWAYS,[Eu]:i.LESS,[pl]:i.LEQUAL,[Au]:i.EQUAL,[ml]:i.GEQUAL,[Tu]:i.GREATER,[Cu]:i.NOTEQUAL};function Ct(R,E){if(E.type===wn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===qe||E.magFilter===Ra||E.magFilter===Xr||E.magFilter===Di||E.minFilter===qe||E.minFilter===Ra||E.minFilter===Xr||E.minFilter===Di)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,at[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,at[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,at[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,mt[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,mt[E.minFilter]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===We||E.minFilter!==Xr&&E.minFilter!==Di||E.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function qt(R,E){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",w));let q=E.source,Q=u.get(q);Q===void 0&&(Q={},u.set(q,Q));let ct=W(E);if(ct!==R.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[ct].usedTimes++;let dt=Q[R.__cacheKey];dt!==void 0&&(Q[R.__cacheKey].usedTimes--,dt.usedTimes===0&&C(E)),R.__cacheKey=ct,R.__webglTexture=Q[ct].texture}return H}function Z(R,E,H){return Math.floor(Math.floor(R/H)/E)}function nt(R,E,H,q){let ct=R.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,H,q,E.data);else{ct.sort((Nt,Tt)=>Nt.start-Tt.start);let dt=0;for(let Nt=1;Nt<ct.length;Nt++){let Tt=ct[dt],vt=ct[Nt],Wt=Tt.start+Tt.count,Zt=Z(vt.start,E.width,4),te=Z(Tt.start,E.width,4);vt.start<=Wt+1&&Zt===te&&Z(vt.start+vt.count-1,E.width,4)===Zt?Tt.count=Math.max(Tt.count,vt.start+vt.count-Tt.start):(++dt,ct[dt]=vt)}ct.length=dt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Nt=0,Tt=ct.length;Nt<Tt;Nt++){let vt=ct[Nt],Wt=Math.floor(vt.start/4),Zt=Math.ceil(vt.count/4),te=Wt%E.width,k=Math.floor(Wt/E.width),Et=Zt,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,te),e.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,te,k,Et,st,H,q,E.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function yt(R,E,H){let q=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=i.TEXTURE_3D);let Q=qt(R,E),ct=E.source;e.bindTexture(q,R.__webglTexture,i.TEXTURE0+H);let dt=n.get(ct);if(ct.version!==dt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let st=ue.getPrimaries(ue.workingColorSpace),bt=E.colorSpace===kn?null:ue.getPrimaries(E.colorSpace),Rt=E.colorSpace===kn||st===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let it=p(E.image,!1,s.maxTextureSize);it=de(E,it);let wt=r.convert(E.format,E.colorSpace),Nt=r.convert(E.type),Tt=b(E.internalFormat,wt,Nt,E.normalized,E.colorSpace,E.isVideoTexture);Ct(q,E);let vt,Wt=E.mipmaps,Zt=E.isVideoTexture!==!0,te=dt.__version===void 0||Q===!0,k=ct.dataReady,Et=S(E,it);if(E.isDepthTexture)Tt=M(E.format===Ui,E.type),te&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Tt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Tt,it.width,it.height,0,wt,Nt,null));else if(E.isDataTexture)if(Wt.length>0){Zt&&te&&e.texStorage2D(i.TEXTURE_2D,Et,Tt,Wt[0].width,Wt[0].height);for(let st=0,bt=Wt.length;st<bt;st++)vt=Wt[st],Zt?k&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,vt.width,vt.height,wt,Nt,vt.data):e.texImage2D(i.TEXTURE_2D,st,Tt,vt.width,vt.height,0,wt,Nt,vt.data);E.generateMipmaps=!1}else Zt?(te&&e.texStorage2D(i.TEXTURE_2D,Et,Tt,it.width,it.height),k&&nt(E,it,wt,Nt)):e.texImage2D(i.TEXTURE_2D,0,Tt,it.width,it.height,0,wt,Nt,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Zt&&te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Tt,Wt[0].width,Wt[0].height,it.depth);for(let st=0,bt=Wt.length;st<bt;st++)if(vt=Wt[st],E.format!==En)if(wt!==null)if(Zt){if(k)if(E.layerUpdates.size>0){let Rt=_h(vt.width,vt.height,E.format,E.type);for(let ot of E.layerUpdates){let Xt=vt.data.subarray(ot*Rt/vt.data.BYTES_PER_ELEMENT,(ot+1)*Rt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,ot,vt.width,vt.height,1,wt,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,vt.width,vt.height,it.depth,wt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Tt,vt.width,vt.height,it.depth,0,vt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,vt.width,vt.height,it.depth,wt,Nt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Tt,vt.width,vt.height,it.depth,0,wt,Nt,vt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Zt&&te&&e.texStorage2D(i.TEXTURE_2D,Et,Tt,Wt[0].width,Wt[0].height);for(let st=0,bt=Wt.length;st<bt;st++)vt=Wt[st],E.format!==En?wt!==null?Zt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,vt.width,vt.height,wt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Tt,vt.width,vt.height,0,vt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?k&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,vt.width,vt.height,wt,Nt,vt.data):e.texImage2D(i.TEXTURE_2D,st,Tt,vt.width,vt.height,0,wt,Nt,vt.data)}else if(E.isDataArrayTexture)if(Zt){if(te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Tt,it.width,it.height,it.depth),k)if(E.layerUpdates.size>0){let st=_h(it.width,it.height,E.format,E.type);for(let bt of E.layerUpdates){let Rt=it.data.subarray(bt*st/it.data.BYTES_PER_ELEMENT,(bt+1)*st/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,it.width,it.height,1,wt,Nt,Rt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,wt,Nt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,it.width,it.height,it.depth,0,wt,Nt,it.data);else if(E.isData3DTexture)Zt?(te&&e.texStorage3D(i.TEXTURE_3D,Et,Tt,it.width,it.height,it.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,wt,Nt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,it.width,it.height,it.depth,0,wt,Nt,it.data);else if(E.isFramebufferTexture){if(te)if(Zt)e.texStorage2D(i.TEXTURE_2D,Et,Tt,it.width,it.height);else{let st=it.width,bt=it.height;for(let Rt=0;Rt<Et;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,Tt,st,bt,0,wt,Nt,null),st>>=1,bt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let st=i.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),it.parentNode!==st){st.appendChild(it),f.add(E),st.onpaint=bt=>{let Rt=bt.changedElements;for(let ot of f)Rt.includes(ot.image)&&(ot.needsUpdate=!0)},st.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let Rt=i.RGBA,ot=i.RGBA,Xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Rt,ot,Xt,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Wt.length>0){if(Zt&&te){let st=re(Wt[0]);e.texStorage2D(i.TEXTURE_2D,Et,Tt,st.width,st.height)}for(let st=0,bt=Wt.length;st<bt;st++)vt=Wt[st],Zt?k&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,wt,Nt,vt):e.texImage2D(i.TEXTURE_2D,st,Tt,wt,Nt,vt);E.generateMipmaps=!1}else if(Zt){if(te){let st=re(it);e.texStorage2D(i.TEXTURE_2D,Et,Tt,st.width,st.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Nt,it)}else e.texImage2D(i.TEXTURE_2D,0,Tt,wt,Nt,it);m(E)&&x(q),dt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function et(R,E,H){if(E.image.length!==6)return;let q=qt(R,E),Q=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let ct=n.get(Q);if(Q.version!==ct.__version||q===!0){e.activeTexture(i.TEXTURE0+H);let dt=ue.getPrimaries(ue.workingColorSpace),j=E.colorSpace===kn?null:ue.getPrimaries(E.colorSpace),it=E.colorSpace===kn||dt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let wt=E.isCompressedTexture||E.image[0].isCompressedTexture,Nt=E.image[0]&&E.image[0].isDataTexture,Tt=[];for(let ot=0;ot<6;ot++)!wt&&!Nt?Tt[ot]=p(E.image[ot],!0,s.maxCubemapSize):Tt[ot]=Nt?E.image[ot].image:E.image[ot],Tt[ot]=de(E,Tt[ot]);let vt=Tt[0],Wt=r.convert(E.format,E.colorSpace),Zt=r.convert(E.type),te=b(E.internalFormat,Wt,Zt,E.normalized,E.colorSpace),k=E.isVideoTexture!==!0,Et=ct.__version===void 0||q===!0,st=Q.dataReady,bt=S(E,vt);Ct(i.TEXTURE_CUBE_MAP,E);let Rt;if(wt){k&&Et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,te,vt.width,vt.height);for(let ot=0;ot<6;ot++){Rt=Tt[ot].mipmaps;for(let Xt=0;Xt<Rt.length;Xt++){let kt=Rt[Xt];E.format!==En?Wt!==null?k?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt,0,0,kt.width,kt.height,Wt,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt,te,kt.width,kt.height,0,kt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt,0,0,kt.width,kt.height,Wt,Zt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt,te,kt.width,kt.height,0,Wt,Zt,kt.data)}}}else{if(Rt=E.mipmaps,k&&Et){Rt.length>0&&bt++;let ot=re(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,te,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Nt){k?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Tt[ot].width,Tt[ot].height,Wt,Zt,Tt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,te,Tt[ot].width,Tt[ot].height,0,Wt,Zt,Tt[ot].data);for(let Xt=0;Xt<Rt.length;Xt++){let ge=Rt[Xt].image[ot].image;k?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt+1,0,0,ge.width,ge.height,Wt,Zt,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt+1,te,ge.width,ge.height,0,Wt,Zt,ge.data)}}else{k?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Wt,Zt,Tt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,te,Wt,Zt,Tt[ot]);for(let Xt=0;Xt<Rt.length;Xt++){let kt=Rt[Xt];k?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt+1,0,0,Wt,Zt,kt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt+1,te,Wt,Zt,kt.image[ot])}}}m(E)&&x(i.TEXTURE_CUBE_MAP),ct.__version=Q.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function ut(R,E,H,q,Q,ct){let dt=r.convert(H.format,H.colorSpace),j=r.convert(H.type),it=b(H.internalFormat,dt,j,H.normalized,H.colorSpace),wt=n.get(E),Nt=n.get(H);if(Nt.__renderTarget=E,!wt.__hasExternalTextures){let Tt=Math.max(1,E.width>>ct),vt=Math.max(1,E.height>>ct);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,it,Tt,vt,E.depth,0,dt,j,null):e.texImage2D(Q,ct,it,Tt,vt,0,dt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Q,Nt.__webglTexture,0,zt(E)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Q,Nt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(R,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){let q=E.depthTexture,Q=q&&q.isDepthTexture?q.type:null,ct=M(E.stencilBuffer,Q),dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Yt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(E),ct,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(E),ct,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ct,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,R)}else{let q=E.textures;for(let Q=0;Q<q.length;Q++){let ct=q[Q],dt=r.convert(ct.format,ct.colorSpace),j=r.convert(ct.type),it=b(ct.internalFormat,dt,j,ct.normalized,ct.colorSpace);Yt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(E),it,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(E),it,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,it,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Jt(R,E,H){let q=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(E.depthTexture);if(Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),q){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,E.depthTexture.addEventListener("dispose",w)),Q.__webglTexture===void 0){Q.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,E.depthTexture);let wt=r.convert(E.depthTexture.format),Nt=r.convert(E.depthTexture.type),Tt;E.depthTexture.format===Zn?Tt=i.DEPTH_COMPONENT24:E.depthTexture.format===Ui&&(Tt=i.DEPTH24_STENCIL8);for(let vt=0;vt<6;vt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Tt,E.width,E.height,0,wt,Nt,null)}}else tt(E.depthTexture,0);let ct=Q.__webglTexture,dt=zt(E),j=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,it=E.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Zn)Yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,j,ct,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,it,j,ct,0);else if(E.depthTexture.format===Ui)Yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,j,ct,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,it,j,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function J(R){let E=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let q=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=q}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let q=0;q<6;q++)Jt(E.__webglFramebuffer[q],R,q);else{let q=R.texture.mipmaps;q&&q.length>0?Jt(E.__webglFramebuffer[0],R,0):Jt(E.__webglFramebuffer,R,0)}else if(H){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=i.createRenderbuffer(),xt(E.__webglDepthbuffer[q],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}}else{let q=R.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),xt(E.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(R,E,H){let q=n.get(R);E!==void 0&&ut(q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&J(R)}function lt(R){let E=R.texture,H=n.get(R),q=n.get(E);R.addEventListener("dispose",v);let Q=R.textures,ct=R.isWebGLCubeRenderTarget===!0,dt=Q.length>1;if(dt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=E.version,o.memory.textures++),ct){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let it=0;it<E.mipmaps.length;it++)H.__webglFramebuffer[j][it]=i.createFramebuffer()}else H.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)H.__webglFramebuffer[j]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(dt)for(let j=0,it=Q.length;j<it;j++){let wt=n.get(Q[j]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Yt(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<Q.length;j++){let it=Q[j];H.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let wt=r.convert(it.format,it.colorSpace),Nt=r.convert(it.type),Tt=b(it.internalFormat,wt,Nt,it.normalized,it.colorSpace,R.isXRRenderTarget===!0),vt=zt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,Tt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,H.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps&&E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)ut(H.__webglFramebuffer[j][it],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,it);else ut(H.__webglFramebuffer[j],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);m(E)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){for(let j=0,it=Q.length;j<it;j++){let wt=Q[j],Nt=n.get(wt),Tt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,Nt.__webglTexture),Ct(Tt,wt),ut(H.__webglFramebuffer,R,wt,i.COLOR_ATTACHMENT0+j,Tt,0),m(wt)&&x(Tt)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,q.__webglTexture),Ct(j,E),E.mipmaps&&E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)ut(H.__webglFramebuffer[it],R,E,i.COLOR_ATTACHMENT0,j,it);else ut(H.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,j,0);m(E)&&x(j),e.unbindTexture()}R.depthBuffer&&J(R)}function ft(R){let E=R.textures;for(let H=0,q=E.length;H<q;H++){let Q=E[H];if(m(Q)){let ct=y(R),dt=n.get(Q).__webglTexture;e.bindTexture(ct,dt),x(ct),e.unbindTexture()}}}let _t=[],Bt=[];function Gt(R){if(R.samples>0){if(Yt(R)===!1){let E=R.textures,H=R.width,q=R.height,Q=i.COLOR_BUFFER_BIT,ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(R),j=E.length>1;if(j)for(let wt=0;wt<E.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer);let it=R.texture.mipmaps;it&&it.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let wt=0;wt<E.length;wt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[wt]);let Nt=n.get(E[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,H,q,0,0,H,q,Q,i.NEAREST),c===!0&&(_t.length=0,Bt.length=0,_t.push(i.COLOR_ATTACHMENT0+wt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(_t.push(ct),Bt.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Bt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let wt=0;wt<E.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[wt]);let Nt=n.get(E[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function zt(R){return Math.min(s.maxSamples,R.samples)}function Yt(R){let E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function D(R){let E=o.render.frame;d.get(R)!==E&&(d.set(R,E),R.update())}function de(R,E){let H=R.colorSpace,q=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==fr&&H!==kn&&(ue.getTransfer(H)===_e?(q!==En||Q!==cn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",H)),E}function re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.getTextureUnits=I,this.setTextureUnits=z,this.setTexture2D=tt,this.setTexture2DArray=Y,this.setTexture3D=O,this.setTextureCube=V,this.rebindTextures=rt,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Yt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function my(i,t){function e(n,s=kn){let r,o=ue.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===Pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===La)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return i.BYTE;if(n===oh)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===Ia)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===hh)return i.RGB;if(n===En)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Na)return i.RED;if(n===Da)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Ua)return i.RG_INTEGER;if(n===Fa)return i.RGBA_INTEGER;if(n===$r||n===qr||n===Yr||n===Zr)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===Ba||n===ka||n===za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===Jr||n===$a)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Va||n===Ha)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ga)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wa)return r.COMPRESSED_R11_EAC;if(n===Xa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jr)return r.COMPRESSED_RG11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qa||n===Ya||n===Za||n===Ja||n===Ka||n===ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===dl||n===Kr||n===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xy=`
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

}`,Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pn({vertexShader:gy,fragmentShader:xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,f=null,h=null,u=null,g=null,_=typeof XRWebGLBinding<"u",p=new Lh,m={},x=e.getContextAttributes(),y=null,b=null,M=[],S=[],w=new gt,v=null,A=null,C=new Ge;C.viewport=new Pe;let U=new Ge;U.viewport=new Pe;let L=[C,U],N=new Aa,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let nt=M[Z];return nt===void 0&&(nt=new Ps,M[Z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Z){let nt=M[Z];return nt===void 0&&(nt=new Ps,M[Z]=nt),nt.getGripSpace()},this.getHand=function(Z){let nt=M[Z];return nt===void 0&&(nt=new Ps,M[Z]=nt),nt.getHandSpace()};function F(Z){let nt=S.indexOf(Z.inputSource);if(nt===-1)return;let yt=M[nt];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,l||o),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",tt);for(let Z=0;Z<M.length;Z++){let nt=S[Z];nt!==null&&(S[Z]=null,M[Z].disconnect(nt))}I=null,z=null,p.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(y),u=null,h=null,f=null,s=null,b=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(w.width,w.height,!1),A!==null){let Z=A.camera;Z.fov=A.fov,Z.zoom=A.zoom,Z.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",W),s.addEventListener("inputsourceschange",tt),x.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,et=null,ut=null;x.depth&&(ut=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=x.stencil?Ui:Zn,et=x.stencil?Ws:On);let xt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(xt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new ln(h.textureWidth,h.textureHeight,{format:En,type:cn,depthTexture:new Ci(h.textureWidth,h.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let yt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new ln(u.framebufferWidth,u.framebufferHeight,{format:En,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function tt(Z){for(let nt=0;nt<Z.removed.length;nt++){let yt=Z.removed[nt],et=S.indexOf(yt);et>=0&&(S[et]=null,M[et].disconnect(yt))}for(let nt=0;nt<Z.added.length;nt++){let yt=Z.added[nt],et=S.indexOf(yt);if(et===-1){for(let xt=0;xt<M.length;xt++)if(xt>=S.length){S.push(yt),et=xt;break}else if(S[xt]===null){S[xt]=yt,et=xt;break}if(et===-1)break}let ut=M[et];ut&&ut.connect(yt)}}let Y=new P,O=new P;function V(Z,nt,yt){Y.setFromMatrixPosition(nt.matrixWorld),O.setFromMatrixPosition(yt.matrixWorld);let et=Y.distanceTo(O),ut=nt.projectionMatrix.elements,xt=yt.projectionMatrix.elements,Jt=ut[14]/(ut[10]-1),J=ut[14]/(ut[10]+1),rt=(ut[9]+1)/ut[5],lt=(ut[9]-1)/ut[5],ft=(ut[8]-1)/ut[0],_t=(xt[8]+1)/xt[0],Bt=Jt*ft,Gt=Jt*_t,zt=et/(-ft+_t),Yt=zt*-ft;if(nt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Yt),Z.translateZ(zt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ut[10]===-1)Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let D=Jt+zt,de=J+zt,re=Bt-Yt,R=Gt+(et-Yt),E=rt*J/de*D,H=lt*J/de*D;Z.projectionMatrix.makePerspective(re,R,E,H,D,de),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function at(Z,nt){nt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(nt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let nt=Z.near,yt=Z.far;p.texture!==null&&(p.depthNear>0&&(nt=p.depthNear),p.depthFar>0&&(yt=p.depthFar)),N.near=U.near=C.near=nt,N.far=U.far=C.far=yt,(I!==N.near||z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),I=N.near,z=N.far),N.layers.mask=Z.layers.mask|6,C.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let et=Z.parent,ut=N.cameras;at(N,et);for(let xt=0;xt<ut.length;xt++)at(ut[xt],et);ut.length===2?V(N,C,U):N.projectionMatrix.copy(C.projectionMatrix),A===null&&Z.isPerspectiveCamera&&(A={camera:Z,fov:Z.fov,zoom:Z.zoom}),mt(Z,N,et)};function mt(Z,nt,yt){yt===null?Z.matrix.copy(nt.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(nt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Xi*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&u===null))return c},this.setFoveation=function(Z){c=Z,h!==null&&(h.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(Z){return m[Z]};let Pt=null;function Ct(Z,nt){if(d=nt.getViewerPose(l||o),g=nt,d!==null){let yt=d.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let et=!1;yt.length!==N.cameras.length&&(N.cameras.length=0,et=!0);for(let J=0;J<yt.length;J++){let rt=yt[J],lt=null;if(u!==null)lt=u.getViewport(rt);else{let _t=f.getViewSubImage(h,rt);lt=_t.viewport,J===0&&(t.setRenderTargetTextures(b,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(b))}let ft=L[J];ft===void 0&&(ft=new Ge,ft.layers.enable(J),ft.viewport=new Pe,L[J]=ft),ft.matrix.fromArray(rt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(rt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(lt.x,lt.y,lt.width,lt.height),J===0&&(N.matrix.copy(ft.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),et===!0&&N.cameras.push(ft)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let J=f.getDepthInformation(yt[0]);J&&J.isValid&&J.texture&&p.init(J,s.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let J=0;J<yt.length;J++){let rt=yt[J].camera;if(rt){let lt=m[rt];lt||(lt=new Er,m[rt]=lt);let ft=f.getCameraImage(rt);lt.sourceTexture=ft}}}}for(let yt=0;yt<M.length;yt++){let et=S[yt],ut=M[yt];et!==null&&ut!==void 0&&ut.update(et,nt,l||o)}Pt&&Pt(Z,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let qt=new hf;qt.setAnimationLoop(Ct),this.setAnimationLoop=function(Z){Pt=Z},this.dispose=function(){}}},_y=new ye,gf=new ne;gf.set(-1,0,0,0,1,0,0,0,1);function yy(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,mh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,y,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),d(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&u(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===an&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===an&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m),y=x.envMap,b=x.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(gf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){let S=M.program;n.uniformBlockBinding(b,S)}function l(b,M){let S=s[b.id];S===void 0&&(p(b),S=d(b),s[b.id]=S,b.addEventListener("dispose",x));let w=M.program;n.updateUBOMapping(b,w);let v=t.render.frame;r[b.id]!==v&&(h(b),r[b.id]=v)}function d(b){let M=f();b.__bindingPointIndex=M;let S=i.createBuffer(),w=b.__size,v=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,S),S}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return jt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let M=s[b.id],S=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let v=0,A=S.length;v<A;v++){let C=S[v];if(Array.isArray(C))for(let U=0,L=C.length;U<L;U++)u(C[U],v,U,w);else u(C,v,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,M,S,w){if(_(b,M,S,w)===!0){let v=b.__offset,A=b.value;if(Array.isArray(A)){let C=0;for(let U=0;U<A.length;U++){let L=A[U],N=m(L);g(L,b.__data,C),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(C+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(A,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,b.__data)}}function g(b,M,S){typeof b=="number"||typeof b=="boolean"?M[0]=b:b.isMatrix3?(M[0]=b.elements[0],M[1]=b.elements[1],M[2]=b.elements[2],M[3]=0,M[4]=b.elements[3],M[5]=b.elements[4],M[6]=b.elements[5],M[7]=0,M[8]=b.elements[6],M[9]=b.elements[7],M[10]=b.elements[8],M[11]=0):ArrayBuffer.isView(b)?M.set(new b.constructor(b.buffer,b.byteOffset,M.length)):b.toArray(M,S)}function _(b,M,S,w){let v=b.value,A=M+"_"+S;if(w[A]===void 0)return typeof v=="number"||typeof v=="boolean"?w[A]=v:ArrayBuffer.isView(v)?w[A]=v.slice():w[A]=v.clone(),!0;{let C=w[A];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return w[A]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function p(b){let M=b.uniforms,S=0,w=16;for(let A=0,C=M.length;A<C;A++){let U=Array.isArray(M[A])?M[A]:[M[A]];for(let L=0,N=U.length;L<N;L++){let I=U[L],z=Array.isArray(I.value)?I.value:[I.value];for(let F=0,W=z.length;F<W;F++){let tt=z[F],Y=m(tt),O=S%w,V=O%Y.boundary,at=O+V;S+=V,at!==0&&w-at<Y.storage&&(S+=w-at),I.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=S,S+=Y.storage}}}let v=S%w;return v>0&&(S+=w-v),b.__size=S,b.__cache={},this}function m(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",b),M}function x(b){let M=b.target;M.removeEventListener("dispose",x);let S=o.indexOf(M.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function y(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:y}}var by=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function My(){return ii===null&&(ii=new br(by,16,16,Fi,Bn),ii.name="DFG_LUT",ii.minFilter=qe,ii.magFilter=qe,ii.wrapS=qn,ii.wrapT=qn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var vl=class{constructor(t={}){let{canvas:e=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:u=cn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=u,p=new Set([Fa,Ua,Da]),m=new Set([cn,On,Gs,Ws,Pa,La]),x=new Uint32Array(4),y=new Int32Array(4),b=new P,M=null,S=null,w=[],v=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,L=null,N=null,I=null,z=null;this._outputColorSpace=$e;let F=0,W=0,tt=null,Y=-1,O=null,V=new Pe,at=new Pe,mt=null,Pt=new Qt(0),Ct=0,qt=e.width,Z=e.height,nt=1,yt=null,et=null,ut=new Pe(0,0,qt,Z),xt=new Pe(0,0,qt,Z),Jt=!1,J=new Ls,rt=!1,lt=!1,ft=new ye,_t=new P,Bt=new Pe,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function Yt(){return tt===null?nt:1}let D=n;function de(T,B){return e.getContext(T,B)}let re,R,E,H,q,Q,ct,dt,j,it,wt,Nt,Tt,vt,Wt,Zt,te,k,Et,st,bt,Rt,ot;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",G,!1),e.addEventListener("webglcontextcreationerror",At,!1),D===null){let B="webgl2";if(D=de(B,T),D===null)throw de(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(T){throw e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",At,!1),jt("WebGLRenderer: "+T.message),T}function Xt(){re=new Rx(D),re.init(),bt=new my(D,re),R=new yx(D,re,t,bt),E=new fy(D,re),R.reversedDepthBuffer&&h&&E.buffers.depth.setReversed(!0),N=D.createFramebuffer(),I=D.createFramebuffer(),z=D.createFramebuffer(),H=new Lx(D),q=new Q_,Q=new py(D,re,E,q,R,bt,H),ct=new Cx(C),dt=new Dm(D),Rt=new xx(D,dt),j=new Ix(D,dt,H,Rt),it=new Dx(D,j,dt,Rt,H),k=new Nx(D,R,Q),Wt=new vx(q),wt=new j_(C,ct,re,R,Rt,Wt),Nt=new yy(C,q),Tt=new ey,vt=new ay(re),te=new gx(C,ct,E,it,g,c),Zt=new uy(C,it,R),ot=new vy(D,H,R,E),Et=new _x(D,re,H),st=new Px(D,re,H),H.programs=wt.programs,C.capabilities=R,C.extensions=re,C.properties=q,C.renderLists=Tt,C.shadowMap=Zt,C.state=E,C.info=H}_!==cn&&(A=new Fx(_,e.width,e.height,a,s,r));let kt=new Nh(C,D);this.xr=kt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(T){T!==void 0&&(nt=T,this.setSize(qt,Z,!1))},this.getSize=function(T){return T.set(qt,Z)},this.setSize=function(T,B,K=!0){if(kt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}qt=T,Z=B,e.width=Math.floor(T*nt),e.height=Math.floor(B*nt),K===!0&&(e.style.width=T+"px",e.style.height=B+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(qt*nt,Z*nt).floor()},this.setDrawingBufferSize=function(T,B,K){qt=T,Z=B,nt=K,e.width=Math.floor(T*K),e.height=Math.floor(B*K),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(_===cn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(V)},this.getViewport=function(T){return T.copy(ut)},this.setViewport=function(T,B,K,X){T.isVector4?ut.set(T.x,T.y,T.z,T.w):ut.set(T,B,K,X),E.viewport(V.copy(ut).multiplyScalar(nt).round())},this.getScissor=function(T){return T.copy(xt)},this.setScissor=function(T,B,K,X){T.isVector4?xt.set(T.x,T.y,T.z,T.w):xt.set(T,B,K,X),E.scissor(at.copy(xt).multiplyScalar(nt).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(T){E.setScissorTest(Jt=T)},this.setOpaqueSort=function(T){yt=T},this.setTransparentSort=function(T){et=T},this.getClearColor=function(T){return T.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,K=!0){let X=0;if(T){let $=!1;if(tt!==null){let Dt=tt.texture.format;$=p.has(Dt)}if($){let Dt=tt.texture.type,Ot=m.has(Dt),Lt=te.getClearColor(),Vt=te.getClearAlpha(),$t=Lt.r,ae=Lt.g,he=Lt.b;Ot?(x[0]=$t,x[1]=ae,x[2]=he,x[3]=Vt,D.clearBufferuiv(D.COLOR,0,x)):(y[0]=$t,y[1]=ae,y[2]=he,y[3]=Vt,D.clearBufferiv(D.COLOR,0,y))}else X|=D.COLOR_BUFFER_BIT}B&&(X|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",At,!1),te.dispose(),Tt.dispose(),vt.dispose(),q.dispose(),ct.dispose(),it.dispose(),Rt.dispose(),ot.dispose(),wt.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",gn),kt.removeEventListener("sessionend",Tn),Be.stop()};function ge(T){T.preventDefault(),gr("WebGLRenderer: Context Lost."),U=!0}function G(){gr("WebGLRenderer: Context Restored."),U=!1;let T=H.autoReset,B=Zt.enabled,K=Zt.autoUpdate,X=Zt.needsUpdate,$=Zt.type;Xt(),H.autoReset=T,Zt.enabled=B,Zt.autoUpdate=K,Zt.needsUpdate=X,Zt.type=$}function At(T){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Mt(T){let B=T.target;B.removeEventListener("dispose",Mt),Ut(B)}function Ut(T){oe(T),q.remove(T)}function oe(T){let B=q.get(T).programs;B!==void 0&&(B.forEach(function(K){wt.releaseProgram(K)}),T.isShaderMaterial&&wt.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,K,X,$,Dt){B===null&&(B=Gt);let Ot=$.isMesh&&$.matrixWorld.determinantAffine()<0,Lt=Nf(T,B,K,X,$);E.setMaterial(X,Ot);let Vt=K.index,$t=1;if(X.wireframe===!0){if(Vt=j.getWireframeAttribute(K),Vt===void 0)return;$t=2}let ae=K.drawRange,he=K.attributes.position,Ht=ae.start*$t,xe=(ae.start+ae.count)*$t;Dt!==null&&(Ht=Math.max(Ht,Dt.start*$t),xe=Math.min(xe,(Dt.start+Dt.count)*$t)),Vt!==null?(Ht=Math.max(Ht,0),xe=Math.min(xe,Vt.count)):he!=null&&(Ht=Math.max(Ht,0),xe=Math.min(xe,he.count));let De=xe-Ht;if(De<0||De===1/0)return;Rt.setup($,X,Lt,K,Vt);let Te,we=Et;if(Vt!==null&&(Te=dt.get(Vt),we=st,we.setIndex(Te)),$.isMesh)X.wireframe===!0?(E.setLineWidth(X.wireframeLinewidth*Yt()),we.setMode(D.LINES)):we.setMode(D.TRIANGLES);else if($.isLine){let Ye=X.linewidth;Ye===void 0&&(Ye=1),E.setLineWidth(Ye*Yt()),$.isLineSegments?we.setMode(D.LINES):$.isLineLoop?we.setMode(D.LINE_LOOP):we.setMode(D.LINE_STRIP)}else $.isPoints?we.setMode(D.POINTS):$.isSprite&&we.setMode(D.TRIANGLES);if($.isBatchedMesh)if(re.get("WEBGL_multi_draw"))we.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ye=$._multiDrawStarts,Ft=$._multiDrawCounts,tn=$._multiDrawCount,fe=Vt?dt.get(Vt).bytesPerElement:1,xn=q.get(X).currentProgram.getUniforms();for(let Hn=0;Hn<tn;Hn++)xn.setValue(D,"_gl_DrawID",Hn),we.render(Ye[Hn]/fe,Ft[Hn])}else if($.isInstancedMesh)we.renderInstances(Ht,De,$.count);else if(K.isInstancedBufferGeometry){let Ye=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ft=Math.min(K.instanceCount,Ye);we.renderInstances(Ht,De,Ft)}else we.render(Ht,De)};function ve(T,B,K,X){L!==null&&T.isNodeMaterial&&L.setObject(X,T),rt===!0&&Wt.setState(T,K,!1),T.transparent===!0&&T.side===ei&&T.forceSinglePass===!1?(T.side=an,T.needsUpdate=!0,ro(T,B,X),T.side=ti,T.needsUpdate=!0,ro(T,B,X),T.side=ei):ro(T,B,X)}this.compile=function(T,B,K=null){K===null&&(K=T),L!==null&&L.renderStart(T,B,K),S=vt.get(K),S.init(B),v.push(S),K.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),T!==K&&T.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),lt=this.localClippingEnabled,rt=Wt.init(this.clippingPlanes,lt),rt===!0&&Wt.setGlobalState(this.clippingPlanes,B),L!==null&&Zt.render(S.state.shadowsArray,K,B);let X=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Dt=$.material;if(Dt)if(Array.isArray(Dt))for(let Ot=0;Ot<Dt.length;Ot++){let Lt=Dt[Ot];ve(Lt,K,B,$),X.add(Lt)}else ve(Dt,K,B,$),X.add(Dt)}),S=v.pop(),L!==null&&L.renderEnd(),X},this.compileAsync=function(T,B,K=null){let X=this.compile(T,B,K);return new Promise($=>{function Dt(){if(X.forEach(function(Ot){let Vt=q.get(Ot).currentProgram;(Vt===void 0||Vt.isReady())&&X.delete(Ot)}),X.size===0){$(T);return}setTimeout(Dt,10)}re.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Oe=null;function Qe(T){Oe&&Oe(T)}function gn(){Be.stop()}function Tn(){Be.start()}let Be=new hf;Be.setAnimationLoop(Qe),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(T){Oe=T,kt.setAnimationLoop(T),T===null?Be.stop():Be.start()},kt.addEventListener("sessionstart",gn),kt.addEventListener("sessionend",Tn),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;L!==null&&L.renderStart(T,B);let K=kt.enabled===!0&&kt.isPresenting===!0,X=A!==null&&(tt===null||K)&&A.begin(C,tt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(B),B=kt.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,B,tt),S=vt.get(T,v.length),S.init(B),S.state.textureUnits=Q.getTextureUnits(),v.push(S),ft.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),J.setFromProjectionMatrix(ft,Nn,B.reversedDepth),lt=this.localClippingEnabled,rt=Wt.init(this.clippingPlanes,lt),M=Tt.get(T,w.length),M.init(),w.push(M),kt.enabled===!0&&kt.isPresenting===!0){let Ot=C.xr.getDepthSensingMesh();Ot!==null&&Vn(Ot,B,-1/0,C.sortObjects)}Vn(T,B,0,C.sortObjects),M.finish(),L!==null&&L.updateLights(S.state.lightsArray),C.sortObjects===!0&&M.sort(yt,et),zt=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,zt&&te.addToRenderList(M,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),rt===!0&&Wt.beginShadows();let $=S.state.shadowsArray;if(Zt.render($,T,B),rt===!0&&Wt.endShadows(),(X&&A.hasRenderPass())===!1){let Ot=M.opaque,Lt=M.transmissive;if(S.setupLights(),B.isArrayCamera){let Vt=B.cameras;if(Lt.length>0)for(let $t=0,ae=Vt.length;$t<ae;$t++){let he=Vt[$t];Hh(Ot,Lt,T,he)}zt&&te.render(T);for(let $t=0,ae=Vt.length;$t<ae;$t++){let he=Vt[$t];Vh(M,T,he,he.viewport)}}else Lt.length>0&&Hh(Ot,Lt,T,B),zt&&te.render(T),Vh(M,T,B)}tt!==null&&W===0&&(Q.updateMultisampleRenderTarget(tt),Q.updateRenderTargetMipmap(tt)),X&&A.end(C),T.isScene===!0&&T.onAfterRender(C,T,B),Rt.resetDefaultState(),Y=-1,O=null,v.pop(),v.length>0?(S=v[v.length-1],Q.setTextureUnits(S.state.textureUnits),rt===!0&&Wt.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?M=w[w.length-1]:M=null,L!==null&&L.renderEnd()};function Vn(T,B,K,X){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLightProbeGrid)S.pushLightProbeGrid(T);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(J)){X&&Bt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ft);let Ot=it.update(T),Lt=T.material;Lt.visible&&M.push(T,Ot,Lt,K,Bt.z,null,B)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(J))){let Ot=it.update(T),Lt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Bt.copy(T.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Bt.copy(Ot.boundingSphere.center)),Bt.applyMatrix4(T.matrixWorld).applyMatrix4(ft)),Array.isArray(Lt)){let Vt=Ot.groups;for(let $t=0,ae=Vt.length;$t<ae;$t++){let he=Vt[$t],Ht=Lt[he.materialIndex];Ht&&Ht.visible&&M.push(T,Ot,Ht,K,Bt.z,he,B)}}else Lt.visible&&M.push(T,Ot,Lt,K,Bt.z,null,B)}}let Dt=T.children;for(let Ot=0,Lt=Dt.length;Ot<Lt;Ot++)Vn(Dt[Ot],B,K,X)}function Vh(T,B,K,X){let{opaque:$,transmissive:Dt,transparent:Ot}=T;S.setupLightsView(K),rt===!0&&Wt.setGlobalState(C.clippingPlanes,K),X&&E.viewport(V.copy(X)),$.length>0&&so($,B,K),Dt.length>0&&so(Dt,B,K),Ot.length>0&&so(Ot,B,K),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Hh(T,B,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Ht=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new ln(1,1,{generateMipmaps:!0,type:Ht?Bn:cn,minFilter:Di,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let Dt=S.state.transmissionRenderTarget[X.id],Ot=X.viewport||V;Dt.setSize(Ot.z*C.transmissionResolutionScale,Ot.w*C.transmissionResolutionScale);let Lt=C.getRenderTarget(),Vt=C.getActiveCubeFace(),$t=C.getActiveMipmapLevel();C.setRenderTarget(Dt),C.getClearColor(Pt),Ct=C.getClearAlpha(),Ct<1&&C.setClearColor(16777215,.5),C.clear(),zt&&te.render(K);let ae=C.toneMapping;C.toneMapping=Fn;let he=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),rt===!0&&Wt.setGlobalState(C.clippingPlanes,X),so(T,K,X),Q.updateMultisampleRenderTarget(Dt),Q.updateRenderTargetMipmap(Dt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let xe=0,De=B.length;xe<De;xe++){let Te=B[xe],{object:we,geometry:Ye,material:Ft,group:tn}=Te;if(Ft.side===ei&&we.layers.test(X.layers)){let fe=Ft.side;Ft.side=an,Ft.needsUpdate=!0,Gh(we,K,X,Ye,Ft,tn),Ft.side=fe,Ft.needsUpdate=!0,Ht=!0}}Ht===!0&&(Q.updateMultisampleRenderTarget(Dt),Q.updateRenderTargetMipmap(Dt))}C.setRenderTarget(Lt,Vt,$t),C.setClearColor(Pt,Ct),he!==void 0&&(X.viewport=he),C.toneMapping=ae}function so(T,B,K){let X=B.isScene===!0?B.overrideMaterial:null;for(let $=0,Dt=T.length;$<Dt;$++){let Ot=T[$],{object:Lt,geometry:Vt,group:$t}=Ot,ae=Ot.material;ae.allowOverride===!0&&X!==null&&(ae=X),Lt.layers.test(K.layers)&&Gh(Lt,B,K,Vt,ae,$t)}}function Gh(T,B,K,X,$,Dt){L!==null&&$.isNodeMaterial&&L.setObject(T,$),T.onBeforeRender(C,B,K,X,$,Dt),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(C,B,K,X,T,Dt),$.transparent===!0&&$.side===ei&&$.forceSinglePass===!1?($.side=an,$.needsUpdate=!0,C.renderBufferDirect(K,B,X,$,T,Dt),$.side=ti,$.needsUpdate=!0,C.renderBufferDirect(K,B,X,$,T,Dt),$.side=ei):C.renderBufferDirect(K,B,X,$,T,Dt),T.onAfterRender(C,B,K,X,$,Dt)}function ro(T,B,K){B.isScene!==!0&&(B=Gt);let X=q.get(T),$=S.state.lights,Dt=S.state.shadowsArray,Ot=$.state.version,Lt=wt.getParameters(T,$.state,Dt,B,K,S.state.lightProbeGridArray),Vt=wt.getProgramCacheKey(Lt),$t=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let ae=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=ct.get(T.envMap||X.environment,ae),X.envMapRotation=X.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,$t===void 0&&(T.addEventListener("dispose",Mt),$t=new Map,X.programs=$t);let he=$t.get(Vt);if(he!==void 0){if(X.currentProgram===he&&X.lightsStateVersion===Ot)return Xh(T,Lt),he}else Lt.uniforms=wt.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,K,Lt),T.onBeforeCompile(Lt,C),he=wt.acquireProgram(Lt,Vt),$t.set(Vt,he),X.uniforms=Lt.uniforms;let Ht=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ht.clippingPlanes=Wt.uniform),Xh(T,Lt),X.needsLights=Uf(T),X.lightsStateVersion=Ot,X.needsLights&&(Ht.ambientLightColor.value=$.state.ambient,Ht.lightProbe.value=$.state.probe,Ht.sunLights.value=$.state.sun,Ht.sunLightShadows.value=$.state.sunShadow,Ht.directionalLights.value=$.state.directional,Ht.directionalLightShadows.value=$.state.directionalShadow,Ht.spotLights.value=$.state.spot,Ht.spotLightShadows.value=$.state.spotShadow,Ht.rectAreaLights.value=$.state.rectArea,Ht.ltc_1.value=$.state.rectAreaLTC1,Ht.ltc_2.value=$.state.rectAreaLTC2,Ht.pointLights.value=$.state.point,Ht.pointLightShadows.value=$.state.pointShadow,Ht.hemisphereLights.value=$.state.hemi,Ht.sunShadowMatrix.value=$.state.sunShadowMatrix,Ht.sunShadowCascade.value=$.state.sunShadowCascade,Ht.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ht.spotLightMatrix.value=$.state.spotLightMatrix,Ht.spotLightMap.value=$.state.spotLightMap,Ht.pointShadowMatrix.value=$.state.pointShadowMatrix),X.lightProbeGrid=S.state.lightProbeGridArray.length>0,X.currentProgram=he,X.uniformsList=null,he}function Wh(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=qs.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Xh(T,B){let K=q.get(T);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function Lf(T,B){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;b.setFromMatrixPosition(B.matrixWorld);for(let K=0,X=T.length;K<X;K++){let $=T[K];if($.texture!==null&&$.boundingBox.containsPoint(b))return $}return null}function Nf(T,B,K,X,$){B.isScene!==!0&&(B=Gt),Q.resetTextureUnits();let Dt=B.fog,Ot=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,Lt=tt===null?C.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ue.workingColorSpace,Vt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,$t=ct.get(X.envMap||Ot,Vt),ae=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,he=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ht=!!K.morphAttributes.position,xe=!!K.morphAttributes.normal,De=!!K.morphAttributes.color,Te=Fn;X.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Te=C.toneMapping);let we=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ye=we!==void 0?we.length:0,Ft=q.get(X),tn=S.state.lights;if(rt===!0&&(lt===!0||T!==O)){let Ae=T===O&&X.id===Y;Wt.setState(X,T,Ae)}let fe=!1;X.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==tn.state.version||Ft.outputColorSpace!==Lt||$.isBatchedMesh&&Ft.batching===!1||!$.isBatchedMesh&&Ft.batching===!0||$.isBatchedMesh&&Ft.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ft.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ft.instancing===!1||!$.isInstancedMesh&&Ft.instancing===!0||$.isSkinnedMesh&&Ft.skinning===!1||!$.isSkinnedMesh&&Ft.skinning===!0||$.isInstancedMesh&&Ft.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ft.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ft.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ft.instancingMorph===!1&&$.morphTexture!==null||Ft.envMap!==$t||X.fog===!0&&Ft.fog!==Dt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==Wt.numPlanes||Ft.numIntersection!==Wt.numIntersection)||Ft.vertexAlphas!==ae||Ft.vertexTangents!==he||Ft.morphTargets!==Ht||Ft.morphNormals!==xe||Ft.morphColors!==De||Ft.toneMapping!==Te||Ft.morphTargetsCount!==Ye||!!Ft.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(fe=!0):(fe=!0,Ft.__version=X.version);let xn=Ft.currentProgram;fe===!0&&(xn=ro(X,B,$),L&&X.isNodeMaterial&&L.onUpdateProgram(X,xn,Ft));let Hn=!1,xi=!1,ns=!1,Se=xn.getUniforms(),Ne=Ft.uniforms;if(E.useProgram(xn.program)&&(Hn=!0,xi=!0,ns=!0),X.id!==Y&&(Y=X.id,xi=!0),Ft.needsLights){let Ae=Lf(S.state.lightProbeGridArray,$);Ft.lightProbeGrid!==Ae&&(Ft.lightProbeGrid=Ae,xi=!0)}if(Hn||O!==T){E.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Se.setValue(D,"projectionMatrix",T.projectionMatrix),Se.setValue(D,"viewMatrix",T.matrixWorldInverse);let yi=Se.map.cameraPosition;yi!==void 0&&yi.setValue(D,_t.setFromMatrixPosition(T.matrixWorld)),R.logarithmicDepthBuffer&&Se.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Se.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),O!==T&&(O=T,xi=!0,ns=!0)}if(Ft.needsLights&&(tn.state.sunShadowMap.length>0&&Se.setValue(D,"sunShadowMap",tn.state.sunShadowMap,Q),tn.state.directionalShadowMap.length>0&&Se.setValue(D,"directionalShadowMap",tn.state.directionalShadowMap,Q),tn.state.spotShadowMap.length>0&&Se.setValue(D,"spotShadowMap",tn.state.spotShadowMap,Q),tn.state.pointShadowMap.length>0&&Se.setValue(D,"pointShadowMap",tn.state.pointShadowMap,Q)),$.isSkinnedMesh){Se.setOptional(D,$,"bindMatrix"),Se.setOptional(D,$,"bindMatrixInverse");let Ae=$.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),Se.setValue(D,"boneTexture",Ae.boneTexture,Q))}$.isBatchedMesh&&(Se.setOptional(D,$,"batchingTexture"),Se.setValue(D,"batchingTexture",$._matricesTexture,Q),Se.setOptional(D,$,"batchingIdTexture"),Se.setValue(D,"batchingIdTexture",$._indirectTexture,Q),Se.setOptional(D,$,"batchingColorTexture"),$._colorsTexture!==null&&Se.setValue(D,"batchingColorTexture",$._colorsTexture,Q));let _i=K.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&k.update($,K,xn),(xi||Ft.receiveShadow!==$.receiveShadow)&&(Ft.receiveShadow=$.receiveShadow,Se.setValue(D,"receiveShadow",$.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(Ne.envMapIntensity.value=B.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=My()),xi){if(Se.setValue(D,"toneMappingExposure",C.toneMappingExposure),Ft.needsLights&&Df(Ne,ns),Dt&&X.fog===!0&&Nt.refreshFogUniforms(Ne,Dt),Nt.refreshMaterialUniforms(Ne,X,nt,Z,S.state.transmissionRenderTarget[T.id]),Ft.needsLights&&Ft.lightProbeGrid){let Ae=Ft.lightProbeGrid;Ne.probesSH.value=Ae.texture,Ne.probesMin.value.copy(Ae.boundingBox.min),Ne.probesMax.value.copy(Ae.boundingBox.max),Ne.probesResolution.value.copy(Ae.resolution)}qs.upload(D,Wh(Ft),Ne,Q)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(qs.upload(D,Wh(Ft),Ne,Q),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Se.setValue(D,"center",$.center),Se.setValue(D,"modelViewMatrix",$.modelViewMatrix),Se.setValue(D,"normalMatrix",$.normalMatrix),Se.setValue(D,"modelMatrix",$.matrixWorld),X.uniformsGroups!==void 0){let Ae=X.uniformsGroups;for(let yi=0,is=Ae.length;yi<is;yi++){let qh=Ae[yi];ot.update(qh,xn),ot.bind(qh,xn)}}return xn}function Df(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Uf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(T,B,K){let X=q.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),q.get(T.texture).__webglTexture=B,q.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let K=q.get(T);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,K=0){tt=T,F=B,W=K;let X=null,$=!1,Dt=!1;if(T){let Lt=q.get(T);if(Lt.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(D.FRAMEBUFFER,Lt.__webglFramebuffer),V.copy(T.viewport),at.copy(T.scissor),mt=T.scissorTest,E.viewport(V),E.scissor(at),E.setScissorTest(mt),Y=-1;return}else if(Lt.__webglFramebuffer===void 0)Q.setupRenderTarget(T);else if(Lt.__hasExternalTextures)Q.rebindTextures(T,q.get(T.texture).__webglTexture,q.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ae=T.depthTexture;if(Lt.__boundDepthTexture!==ae){if(ae!==null&&q.has(ae)&&(T.width!==ae.image.width||T.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(T)}}let Vt=T.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Dt=!0);let $t=q.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($t[B])?X=$t[B][K]:X=$t[B],$=!0):T.samples>0&&Q.useMultisampledRTT(T)===!1?X=q.get(T).__webglMultisampledFramebuffer:Array.isArray($t)?X=$t[K]:X=$t,V.copy(T.viewport),at.copy(T.scissor),mt=T.scissorTest}else V.copy(ut).multiplyScalar(nt).floor(),at.copy(xt).multiplyScalar(nt).floor(),mt=Jt;if(K!==0&&(X=N),E.bindFramebuffer(D.FRAMEBUFFER,X)&&E.drawBuffers(T,X),E.viewport(V),E.scissor(at),E.setScissorTest(mt),$){let Lt=q.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Lt.__webglTexture,K)}else if(Dt){let Lt=B;for(let Vt=0;Vt<T.textures.length;Vt++){let $t=q.get(T.textures[Vt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Vt,$t.__webglTexture,K,Lt)}}else if(T!==null&&K!==0){let Lt=q.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Lt.__webglTexture,K)}Y=-1};function $h(T){let B=q.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=R.textureFormatReadable(T.format),B.__typeReadable=R.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,K,X,$,Dt,Ot,Lt=0){if(!(T&&T.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=q.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Vt=Vt[Ot]),Vt){E.bindFramebuffer(D.FRAMEBUFFER,Vt);try{let $t=T.textures[Lt],ae=$t.format,he=$t.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Lt);let Ht=$h($t);if(Ht.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-X&&K>=0&&K<=T.height-$&&D.readPixels(B,K,X,$,bt.convert(ae),bt.convert(he),Dt)}finally{let $t=tt!==null?q.get(tt).__webglFramebuffer:null;E.bindFramebuffer(D.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(T,B,K,X,$,Dt,Ot,Lt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=q.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Vt=Vt[Ot]),Vt)if(B>=0&&B<=T.width-X&&K>=0&&K<=T.height-$){E.bindFramebuffer(D.FRAMEBUFFER,Vt);let $t=T.textures[Lt],ae=$t.format,he=$t.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Lt);let Ht=$h($t);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,xe),D.bufferData(D.PIXEL_PACK_BUFFER,Dt.byteLength,D.STREAM_READ),D.readPixels(B,K,X,$,bt.convert(ae),bt.convert(he),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let De=tt!==null?q.get(tt).__webglFramebuffer:null;E.bindFramebuffer(D.FRAMEBUFFER,De);let Te=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Lu(D,Te,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,xe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Dt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(xe),D.deleteSync(Te),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,K=0){let X=Math.pow(2,-K),$=Math.floor(T.image.width*X),Dt=Math.floor(T.image.height*X),Ot=B!==null?B.x:0,Lt=B!==null?B.y:0;Q.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,Ot,Lt,$,Dt),E.unbindTexture()},this.copyTextureToTexture=function(T,B,K=null,X=null,$=0,Dt=0){let Ot,Lt,Vt,$t,ae,he,Ht,xe,De,Te=T.isCompressedTexture?T.mipmaps[Dt]:T.image;if(K!==null)Ot=K.max.x-K.min.x,Lt=K.max.y-K.min.y,Vt=K.isBox3?K.max.z-K.min.z:1,$t=K.min.x,ae=K.min.y,he=K.isBox3?K.min.z:0;else{let Ne=Math.pow(2,-$);Ot=Math.floor(Te.width*Ne),Lt=Math.floor(Te.height*Ne),T.isDataArrayTexture?Vt=Te.depth:T.isData3DTexture?Vt=Math.floor(Te.depth*Ne):Vt=1,$t=0,ae=0,he=0}X!==null?(Ht=X.x,xe=X.y,De=X.z):(Ht=0,xe=0,De=0);let we=bt.convert(B.format),Ye=bt.convert(B.type),Ft;B.isData3DTexture?(Q.setTexture3D(B,0),Ft=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Q.setTexture2DArray(B,0),Ft=D.TEXTURE_2D_ARRAY):(Q.setTexture2D(B,0),Ft=D.TEXTURE_2D),E.activeTexture(D.TEXTURE0),E.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),E.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),E.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let tn=E.getParameter(D.UNPACK_ROW_LENGTH),fe=E.getParameter(D.UNPACK_IMAGE_HEIGHT),xn=E.getParameter(D.UNPACK_SKIP_PIXELS),Hn=E.getParameter(D.UNPACK_SKIP_ROWS),xi=E.getParameter(D.UNPACK_SKIP_IMAGES);E.pixelStorei(D.UNPACK_ROW_LENGTH,Te.width),E.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Te.height),E.pixelStorei(D.UNPACK_SKIP_PIXELS,$t),E.pixelStorei(D.UNPACK_SKIP_ROWS,ae),E.pixelStorei(D.UNPACK_SKIP_IMAGES,he);let ns=T.isDataArrayTexture||T.isData3DTexture,Se=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let Ne=q.get(T),_i=q.get(B),Ae=q.get(Ne.__renderTarget),yi=q.get(_i.__renderTarget);E.bindFramebuffer(D.READ_FRAMEBUFFER,Ae.__webglFramebuffer),E.bindFramebuffer(D.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let is=0;is<Vt;is++)ns&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,q.get(T).__webglTexture,$,he+is),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,q.get(B).__webglTexture,Dt,De+is)),D.blitFramebuffer($t,ae,Ot,Lt,Ht,xe,Ot,Lt,D.DEPTH_BUFFER_BIT,D.NEAREST);E.bindFramebuffer(D.READ_FRAMEBUFFER,null),E.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||q.has(T)){let Ne=q.get(T),_i=q.get(B);E.bindFramebuffer(D.READ_FRAMEBUFFER,I),E.bindFramebuffer(D.DRAW_FRAMEBUFFER,z);for(let Ae=0;Ae<Vt;Ae++)ns?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ne.__webglTexture,$,he+Ae):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ne.__webglTexture,$),Se?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_i.__webglTexture,Dt,De+Ae):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_i.__webglTexture,Dt),$!==0?D.blitFramebuffer($t,ae,Ot,Lt,Ht,xe,Ot,Lt,D.COLOR_BUFFER_BIT,D.NEAREST):Se?D.copyTexSubImage3D(Ft,Dt,Ht,xe,De+Ae,$t,ae,Ot,Lt):D.copyTexSubImage2D(Ft,Dt,Ht,xe,$t,ae,Ot,Lt);E.bindFramebuffer(D.READ_FRAMEBUFFER,null),E.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Se?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ft,Dt,Ht,xe,De,Ot,Lt,Vt,we,Ye,Te.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Ft,Dt,Ht,xe,De,Ot,Lt,Vt,we,Te.data):D.texSubImage3D(Ft,Dt,Ht,xe,De,Ot,Lt,Vt,we,Ye,Te):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Dt,Ht,xe,Ot,Lt,we,Ye,Te.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Dt,Ht,xe,Te.width,Te.height,we,Te.data):D.texSubImage2D(D.TEXTURE_2D,Dt,Ht,xe,Ot,Lt,we,Ye,Te);E.pixelStorei(D.UNPACK_ROW_LENGTH,tn),E.pixelStorei(D.UNPACK_IMAGE_HEIGHT,fe),E.pixelStorei(D.UNPACK_SKIP_PIXELS,xn),E.pixelStorei(D.UNPACK_SKIP_ROWS,Hn),E.pixelStorei(D.UNPACK_SKIP_IMAGES,xi),Dt===0&&B.generateMipmaps&&D.generateMipmap(Ft),E.unbindTexture()},this.initRenderTarget=function(T){q.get(T).__webglFramebuffer===void 0&&Q.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Q.setTextureCube(T,0):T.isData3DTexture?Q.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Q.setTexture2DArray(T,0):Q.setTexture2D(T,0),E.unbindTexture()},this.resetState=function(){F=0,W=0,tt=null,E.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var ri={natural:{id:"natural",name:"Natural",zh:"\u81EA\u7136\u539F\u6728",background:"#f3f1ed",cardBackground:"#ece7df",plinthColor:"#c9c0b4",slabColor:"#d7cfc4",wallColor:"#f3eee6",wallCapColor:"#ded7cc",frameColor:"#5c554c",glassColor:"#cde0df",glassOpacity:.34,glassEmissive:"#e6f0ef",glassEmissiveIntensity:.18,doorLeafColor:"#e9e1d4",railingColor:"#6f6960",selectionColor:"#c58b52",skyColor:"#fffbf4",groundColor:"#d8c5b0",skyIntensity:1.32,keyColor:"#fff6e8",keyIntensity:1.15,fillColor:"#dfe9f5",fillIntensity:.32,exposure:1.13,bloomStrength:.08,monochromeFurniture:!1},architectural:{id:"architectural",name:"Architectural",zh:"\u7EAF\u767D\u5EFA\u7B51\u6A21\u578B",background:"#e9e8e5",cardBackground:"#e9e8e5",plinthColor:"#d6d4cf",slabColor:"#dfddd8",wallColor:"#f7f6f3",wallCapColor:"#d9d7d1",frameColor:"#9c9a94",glassColor:"#dce3e6",glassOpacity:.28,glassEmissive:"#eef2f4",glassEmissiveIntensity:.12,doorLeafColor:"#f0eee9",railingColor:"#a6a49e",selectionColor:"#4f6d8a",skyColor:"#ffffff",groundColor:"#dcdad5",skyIntensity:1.12,keyColor:"#fffdf9",keyIntensity:1.12,fillColor:"#e6ecf2",fillIntensity:.35,exposure:1,bloomStrength:.04,monochromeFurniture:!0},night:{id:"night",name:"Night",zh:"\u7B80\u7EA6\u591C\u95F4",background:"#191a1e",cardBackground:"#191a1e",plinthColor:"#2e2b29",slabColor:"#262830",wallColor:"#ded8ce",wallCapColor:"#56524d",frameColor:"#3a3d46",glassColor:"#9ec4d0",glassOpacity:.42,glassEmissive:"#6e8ea4",glassEmissiveIntensity:.38,doorLeafColor:"#cfc6b8",railingColor:"#5b5e66",selectionColor:"#e8b778",skyColor:"#cad9f5",groundColor:"#3d332c",skyIntensity:.65,keyColor:"#dbe6ff",keyIntensity:.92,fillColor:"#8ea4c9",fillIntensity:.2,exposure:1.04,bloomStrength:.18,monochromeFurniture:!1}};function Uh(i){let t=i>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Dh(i,t){let e=new Qt(i),n={};return e.getHSL(n),e.setHSL(n.h,n.s,Math.min(1,Math.max(0,n.l+t))),`#${e.getHexString()}`}function Sl(i,t){if(typeof document>"u")return null;let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d");if(!n)return null;t(n,i);let s=new Ti(e);return s.wrapS=s.wrapT=As,s.colorSpace=$e,s.anisotropy=4,s}function Sy(i){return Sl(512,(t,e)=>{let n=Uh(i.charCodeAt(1)*131+i.charCodeAt(3)*17),s=14,r=e/s;t.fillStyle=i,t.fillRect(0,0,e,e);for(let o=0;o<s;o++){let a=-n()*e*.45;for(;a<e;){let c=e*(.34+n()*.38);t.fillStyle=Dh(i,(n()-.5)*.06),t.fillRect(a,o*r,c,r),t.fillStyle="rgba(70,52,36,0.14)",t.fillRect(a,o*r,1.2,r),t.strokeStyle="rgba(80,60,40,0.04)";for(let l=0;l<17;l++){let d=o*r+n()*r;t.beginPath(),t.moveTo(a,d),t.bezierCurveTo(a+c*.3,d-n()*4,a+c*.7,d+n()*4,a+c,d),t.stroke()}a+=c}t.fillStyle="rgba(70,52,36,0.16)",t.fillRect(0,o*r,e,1.2)}})}function wy(i,t=4){return Sl(512,(e,n)=>{let s=Uh(i.charCodeAt(2)*97+t*31),r=Dh(i,-.09),o=n/t;e.fillStyle=r,e.fillRect(0,0,n,n);for(let a=0;a<t;a++)for(let c=0;c<t;c++){e.fillStyle=Dh(i,(s()-.5)*.035),e.fillRect(a*o+.65,c*o+.65,o-1.3,o-1.3);for(let l=0;l<700;l++)e.fillStyle=s()>.5?"rgba(255,255,255,.12)":"rgba(53,41,32,.08)",e.fillRect(a*o+s()*o,c*o+s()*o,1.5,1)}})}var wl=class{constructor(t="natural",e=[],n=!1){this.lowQuality=n,this.finishes=new Map,this.theme=ri[t]||ri.natural,this.customMap=new Map((e||[]).map(s=>[s.id,s])),this.cache=new Map,this.textures=[],this.shadowTex=null}standard(t,{roughness:e=.85,metalness:n=0,emissive:s=null,emissiveIntensity:r=1,opacity:o=1,side:a=ti}={}){let c=t;if(this.theme.monochromeFurniture&&o>=.99&&!s){let f=new Qt(t),h={};f.getHSL(h);let u=.82+(h.l-.5)*.16;c=`#${new Qt().setHSL(.1,.04,Math.min(.95,Math.max(.72,u))).getHexString()}`}let l=`std|${c}|${e}|${n}|${s}|${r}|${o}|${a}`,d=this.cache.get(l);return d||(d=new on({color:c,roughness:e,metalness:n,side:a}),s&&(d.emissive=new Qt(s),d.emissiveIntensity=r),o<1&&(d.transparent=!0,d.depthWrite=!1,d.opacity=o),this.cache.set(l,d)),d}finish(t,e){let n=e==="wood"?.65:.95,s=this.standard(t,{roughness:n});if(this.lowQuality||this.theme.monochromeFurniture||typeof document>"u")return s;let r="finish|"+e+"|"+t;if(this.cache.has(r))return this.cache.get(r);if(!this.finishes.has(e)){let a=Sl(256,(c,l)=>{let d=Uh(7153),f=c.createImageData(l,l);for(let h=0;h<l;h++)for(let u=0;u<l;u++){let g=u*2*Math.PI/l,_=h*2*Math.PI/l,p=g*32+2*Math.sin(_+3*Math.sin(g))+Math.sin(7*g+_*2),m=e==="wood"?125+36*Math.sin(p)+20*Math.sin(3*p)+18*d():110+34*Math.sin(64*g)*Math.cos(64*_)+d()*62,x=(h*l+u)*4;f.data[x]=f.data[x+1]=f.data[x+2]=m,f.data[x+3]=255}c.putImageData(f,0,0)});if(!a)return s;a.colorSpace=kn,a.repeat.set(e==="wood"?1:3,e==="wood"?1:3),this.textures.push(a),this.finishes.set(e,a)}let o=s.clone();return o.bumpMap=this.finishes.get(e),o.bumpScale=e==="wood"?.002:.004,this.cache.set(r,o),o}floor(t="light_oak"){let e=`floor|${this.theme.id}|${t}`;if(this.cache.has(e))return this.cache.get(e);if(this.theme.id==="architectural"){let a=new on({color:"#efede8",roughness:.88,metalness:0});return this.cache.set(e,a),a}let s=this.customMap.get(t)||Dl[t]||Dl.light_oak,r=null;s.pattern==="planks"?r=Sy(s.color):s.pattern==="tiles"&&(r=wy(s.color,t==="stone"?3:4)),r&&this.textures.push(r);let o=new on({color:r?"#ffffff":s.color,map:r,roughness:s.roughness??.78,metalness:s.metalness??0});return this.cache.set(e,o),o}wall(t="warm_white"){let e=`wall|${this.theme.id}|${t}`;if(this.cache.has(e))return this.cache.get(e);let n=this.customMap.get(t),s=n||Zh[t]||null,r=!!n||["matte_black","charcoal","oak_slat"].includes(t);if(this.theme.id==="architectural"&&!r){let f=new on({color:this.theme.wallColor,roughness:.94}),h=new on({color:this.theme.wallCapColor,roughness:.88}),u=[f,f,h,f,f,f];return this.cache.set(e,u),u}let o=s&&t!=="warm_white"?s.color:this.theme.wallColor,a=s?.capColor||this.theme.wallCapColor,c=new on({color:o,roughness:s?.roughness??.94}),l=new on({color:a,roughness:.86}),d=[c,c,l,c,c,c];return this.cache.set(e,d),d}glass(){return this.standard(this.theme.glassColor,{roughness:.12,metalness:.05,opacity:this.theme.glassOpacity,emissive:this.theme.glassEmissive,emissiveIntensity:this.theme.glassEmissiveIntensity})}frame(){return this.standard(this.theme.frameColor,{roughness:.62,metalness:.15})}doorLeaf(){return this.standard(this.theme.doorLeafColor,{roughness:.82})}contactShadowTexture(){return this.shadowTex?this.shadowTex:(this.shadowTex=Sl(128,(t,e)=>{let n=t.createRadialGradient(e/2,e/2,e*.12,e/2,e/2,e*.48);n.addColorStop(0,"rgba(28,20,14,0.34)"),n.addColorStop(.65,"rgba(28,20,14,0.12)"),n.addColorStop(1,"rgba(28,20,14,0)"),t.fillStyle=n,t.fillRect(0,0,e,e)}),this.shadowTex&&this.textures.push(this.shadowTex),this.shadowTex)}dispose(){let t=new Set;for(let e of this.cache.values()){let n=Array.isArray(e)?e:[e];for(let s of n)s&&!t.has(s)&&(t.add(s),s.dispose?.())}for(let e of this.textures)e?.dispose?.();this.cache.clear(),this.finishes.clear(),this.textures.length=0,this.shadowTex=null}};var Fh=.14,xf=2.4,Ey=.18,Ay=.06,Ty=.26;function Cy(i,t){let e=i.polygon;if(!Array.isArray(e)||e.length<3)return null;let n=new Ri;n.moveTo(e[0][0],-e[0][1]);for(let c=1;c<e.length;c++)n.lineTo(e[c][0],-e[c][1]);n.closePath();let s=new Or(n);s.rotateX(-Math.PI/2);let r=s.attributes.position,o=s.attributes.uv;for(let c=0;c<r.count;c++)o.setXY(c,r.getX(c)/xf,r.getZ(c)/xf);let a=new pe(s,t);return a.receiveShadow=!0,a.userData={kind:"room",id:i.id,roomId:i.id,name:i.name},a}function Ry(i,t,e){let n=i.polygon;if(!Array.isArray(n)||n.length<3)return null;let s=new Ri;s.moveTo(n[0][0],-n[0][1]);for(let a=1;a<n.length;a++)s.lineTo(n[a][0],-n[a][1]);s.closePath();let r=new Fr(s,{depth:t-.008,bevelEnabled:!1});r.rotateX(-Math.PI/2),r.translate(0,-t+.008,0);let o=new pe(r,e);return o.position.y=-.004,o.receiveShadow=!0,o}function me(i,t,e,n,s,r,o=0,a=!0){let c=t-i,l=n-e;if(c<=.004||l<=.004||s<=.002)return null;let d=new Xe(c,l,s);Array.isArray(r)&&r.length===6&&r.every((h,u)=>u===2||h===r[0])&&(d.clearGroups(),d.addGroup(0,12,0),d.addGroup(12,6,2),d.addGroup(18,18,0));let f=new pe(d,r);return f.position.set((i+t)/2,(e+n)/2,o),f.castShadow=a,f.receiveShadow=!0,f}function Iy(i,t,e,n,s,r,o,a=1){let c=e-t,l=i.sillHeight??0,d=Math.min(n,l+(i.height??2.1)),f=r.frame(),h=r.glass(),u=r.doorLeaf(),g=.045,_=Math.min(s+.02,.16);if(i.kind==="opening"){let p=me(t,t+.03,l,d,s+.01,f,0,!0),m=me(e-.03,e,l,d,s+.01,f,0,!0);p&&o.add(p),m&&o.add(m);return}if(i.kind==="door"){let p=me(t,t+g,l,d,_,f),m=me(e-g,e,l,d,_,f),x=me(t,e,d-g,d,_,f);p&&o.add(p),m&&o.add(m),x&&o.add(x);let y=Math.max(.2,c-g*2),b=Math.max(.5,d-l-g);if(i.subtype==="balcony_sliding"||i.subtype==="sliding"){let C=c>=2.6?3:2,U=y/C;for(let L=0;L<C;L++){let N=t+g+L*U,I=N+U,z=L%2===0?-.022:.022,F=.036;for(let tt of[me(N,N+F,l,l+b,.04,f,z),me(I-F,I,l,l+b,.04,f,z),me(N,I,l,l+F,.04,f,z),me(N,I,l+b-F,l+b,.04,f,z)])tt&&o.add(tt);let W=me(N+F,I-F,l+F,l+b-F,.016,h,z,!1);W&&o.add(W)}return}if(i.subtype==="double"||i.subtype==="french"){let C=y/2-.01;for(let U of[-1,1]){let L=new Re;L.position.set(U<0?t+g:e-g,l,0),L.rotation.y=U<0?-.35:.35;let N=new pe(new Xe(C,b-.01,.04),u);N.position.set(U<0?C/2:-C/2,b/2,0),N.castShadow=N.receiveShadow=!0,L.add(N),o.add(L)}return}let M=i.swing==="inward_left"||i.swing==="outward_left",S=i.swing==="outward_left"||i.swing==="outward_right",w=new Re;w.position.set(M?t+g:e-g,l,0);let v=(M?-1:1)*(S?-.38:.38);w.rotation.y=v;let A=new pe(new Xe(y-.01,b-.01,.042),u);A.position.set(M?y/2:-y/2,b/2,0),A.castShadow=A.receiveShadow=!0,w.add(A),o.add(w);return}if(i.kind==="window"){if(i.subtype==="bay"){let y=i.bayDepth??.55,b=a,M=b*(s/2+y/2),S=me(t-.02,e+.02,0,Math.max(.42,l),y+s,r.wall("warm_white"),b*(y/2));S&&o.add(S);let w=me(t-.02,e+.02,d,Math.min(n,d+.18),y+s,r.wall("warm_white"),b*(y/2));w&&o.add(w);let v=me(t+g,e-g,Math.max(.42,l),d,.022,h,b*(s/2+y-.03),!1);v&&o.add(v);for(let A of[t+.02,e-.02]){let C=me(A-.012,A+.012,Math.max(.42,l),d,y-.04,h,M,!1);C&&o.add(C)}for(let A of[t+.025,e-.025]){let C=me(A-.025,A+.025,Math.max(.42,l),d,.05,f,b*(s/2+y-.03));C&&o.add(C)}return}let m=me(t+g,e-g,l+g,d-g,.022,h,0,!1);m&&o.add(m);let x=[[t,t+g,l,d],[e-g,e,l,d],[t,e,l,l+g],[t,e,d-g,d]];if(c>=1.2){let y=c>=2.5?3:2;for(let b=1;b<y;b++){let M=t+c/y*b;x.push([M-g/2,M+g/2,l,d])}}for(let[y,b,M,S]of x){let w=me(y,b,M,S,.065,f);w&&o.add(w)}}}function Py(i,t){if(t.lowQuality||typeof document>"u")return null;let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d");if(!n)return null;let{minX:s,minZ:r,maxX:o,maxZ:a}=i.bounds;n.fillStyle="#fff",n.fillRect(0,0,512,512),n.scale(512/Math.max(.01,o-s),512/Math.max(.01,a-r)),n.translate(-s,-r),n.lineCap="round";for(let l of i.walls){if(l.kind==="open"||l.kind==="railing"||l.length<.02)continue;n.save(),n.translate(...l.start),n.rotate(Math.atan2(l.end[1]-l.start[1],l.end[0]-l.start[0]));let d=(i.openings||[]).filter(h=>h.hostAttached&&h.wallId===l.id&&h.kind==="door").sort((h,u)=>h.offset-u.offset);n.beginPath();let f=0;for(let h of d){let u=h.offset;u>f&&(n.moveTo(f,0),n.lineTo(u,0)),f=Math.max(f,u+h.width)}f<l.length&&(n.moveTo(f,0),n.lineTo(l.length,0));for(let h of[.04,.08,.14,.22,.34,.5])n.lineWidth=(l.thickness||.12)+h,n.strokeStyle="rgba(0,0,0,.09)",n.stroke();n.restore()}let c=new Ti(e);return c.flipY=!1,c.channel=1,t.textures.push(c),c}function Ly(i,t,e){if(t.lowQuality||typeof document>"u")return null;let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d");if(!s)return null;let{minX:r,minZ:o,maxX:a,maxZ:c}=i.bounds,l=Math.max(1,a-r,c-o)*1.25,d=(r+a)/2,f=(o+c)/2;s.translate(256,256),s.scale(512/l,512/l),s.translate(-d,-f),s.beginPath();for(let{polygon:g}of i.rooms)(Mn.isClockWise(g.map(([p,m])=>new gt(p,m)))?g:[...g].reverse()).forEach(([p,m],x)=>x?s.lineTo(p,m):s.moveTo(p,m)),s.closePath();s.fillStyle="#302a26",s.shadowColor="rgba(40,32,26,.7)",s.shadowBlur=22,s.shadowOffsetY=5,s.fill(),s.shadowBlur=7,s.shadowOffsetY=1,s.fill();let h=new Ti(n);h.colorSpace=$e,t.textures.push(h);let u=new pe(new mi(l,l),new Dn({map:h,transparent:!0,opacity:.36,depthWrite:!1}));return u.rotation.x=-Math.PI/2,u.position.set(d,-e-.01,f),u.userData.isContactShadow=!0,u}function _f(i,t,{isGroundFloor:e=!0,interiorCutHeight:n=null}={}){let s=new Re,r=[],o=[],{minX:a,minZ:c,maxX:l,maxZ:d}=i.bounds,f=t.standard(e?t.theme.plinthColor:t.theme.slabColor,{roughness:.92}),h=e?.22:Math.max(.02,i.slabThickness||.28),u=e&&Ly(i,t,h);u&&s.add(u);let g=Py(i,t),_=new Map;for(let x of i.rooms){let y=Ry(x,h,f);y&&s.add(y);let b=t.floor(x.floorMaterial);if(g&&!_.has(b)){let S=b.clone();S.aoMap=g,_.set(b,S)}let M=Cy(x,_.get(b)||b);if(M){if(g){let S=M.geometry.attributes.position,w=new Ke(new Float32Array(S.count*2),2);for(let v=0;v<S.count;v++)w.setXY(v,(S.getX(v)-a)/Math.max(.01,l-a),(S.getZ(v)-c)/Math.max(.01,d-c));M.geometry.setAttribute("uv1",w)}r.push(M),s.add(M)}}let p=new Map;for(let x of i.openings||[])!x.wallId||!x.hostAttached||(p.has(x.wallId)||p.set(x.wallId,[]),p.get(x.wallId).push(x));for(let x of p.values())x.sort((y,b)=>(y.offset??0)-(b.offset??0));for(let x of i.walls||[]){let F=function(W,tt,Y=z){let O=me(W,tt,0,Math.min(Y,z),v,w);O&&N.add(O)};if(x.kind==="open"||x.length<.02)continue;let y=x.end[0]-x.start[0],b=x.end[1]-x.start[1],M=x.length,S=Math.atan2(-b,y),w=t.wall(x.material),v=x.thickness||(x.kind==="exterior"?.2:.12),A=x.kind==="exterior"||x.kind==="railing",C=x.kind==="railing"?Math.min(x.height??1.05,1.2):!A&&n!=null?Math.min(x.height??i.height,n):x.height??i.height,U=new Re;U.position.set(x.start[0],0,x.start[1]),U.rotation.y=S,s.add(U);let L=new Re,N=new Re;U.add(L,N);let I=1;if(x.outwardNormal){let W=-b/M,tt=y/M;I=W*x.outwardNormal[0]+tt*x.outwardNormal[1]>=0?1:-1}let z=A?Fh:Math.min(.48,C);if(x.kind==="partition"&&(x.material==="glass"||t.customMap.get(x.material)?.category==="glass")&&!p.has(x.id)&&M>.1&&C>.1){let W=t.frame(),tt=.024;L.add(me(tt,M-tt,tt,C-tt,.012,t.glass(),0,!1),me(0,tt,0,C,.035,W),me(M-tt,M,0,C,.035,W),me(tt,M-tt,0,tt,.035,W),me(tt,M-tt,C-tt,C,.035,W))}else if(x.kind==="railing"){let W=me(-v/2,M+v/2,0,.16,v,w),tt=me(0,M,.16,C-.05,.02,t.glass(),0,!1),Y=me(-v/2,M+v/2,C-.05,C,.06,t.standard(t.theme.railingColor,{roughness:.55,metalness:.25}));W&&L.add(W),tt&&L.add(tt),Y&&L.add(Y);let O=me(-v/2,M+v/2,0,Fh,v,w);O&&N.add(O)}else{let W=p.get(x.id)||[],tt=-v/2,Y=M+v/2,O=tt;for(let V of W){let at=Math.max(O,Math.max(0,V.offset??0)),mt=Math.min(M,at+(V.width??.9));if(mt<=at+.02)continue;if(at>O+.004){let qt=me(O,at,0,C,v,w);qt&&L.add(qt),F(O,at)}let Pt=V.sillHeight??0,Ct=Math.min(C,Pt+(V.height??2.1));if(Pt>.02){let qt=me(at,mt,0,Math.min(Pt,C),v,w);qt&&L.add(qt),F(at,mt,Pt)}if(Ct<C-.02){let qt=me(at,mt,Ct,C,v,w);qt&&L.add(qt)}Iy(V,at,mt,C,v,t,L,I),O=mt}if(Y>O+.004){let V=me(O,Y,0,C,v,w);V&&L.add(V),F(O,Y)}}N.visible=!1,!A&&N.children.length&&C>z?o.push({interior:!0,H:C,tall:L,curb:N,near:null,up:1,x:(x.start[0]+x.end[0]-a-l)/2,z:(x.start[1]+x.end[1]-c-d)/2}):A&&x.outwardNormal&&o.push({nx:x.outwardNormal[0],nz:x.outwardNormal[1],H:C,tall:L,curb:N,near:null,up:1})}function m(x){let y=x.up<=.001;x.curb.visible=y,x.tall.visible=!y;let b=Math.min(1,(x.interior?.48:Fh)/Math.max(.2,x.H)),M=x.up*x.up*(3-2*x.up);x.tall.scale.y=b+(1-b)*M}return{group:s,roomMeshes:r,setViewDirection(x,y,b=!1,M=90){for(let S of o){let w=S.near===null||b,v=w?0:S.near?-1:1;S.near=S.interior?M<33-v*2&&S.x*x+S.z*y>-.5+v*.15:S.nx*x+S.nz*y>Ey+v*Ay,w&&(S.up=S.near?0:1,m(S))}},setCutawayEnabled(x){for(let y of o)x||(y.near=!1,y.up=1,m(y))},update(x){let y=!1,b=!1;for(let M of o){let S=M.near?0:1;if(M.up===S)continue;let w=x/Ty;M.up=S>M.up?Math.min(S,M.up+w):Math.max(S,M.up-w),m(M),M.up===S?b=!0:y=!0}return y?"moving":b?"stopped":null}}}var no=new P;function An(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;no.copy(t),no[n]=0,no.normalize();let l=.5*o/(o+a),d=1-no.angleTo(i)/c;return Math.sign(no[e])===1?d*l:a/(o+a)+l+l*(1-d)}var El=class i extends Xe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new P,l=new P,d=new P(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,_=new P,p=.5/o;for(let m=0,x=0;m<f.length;m+=3,x+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),f[m+0]=d.x*Math.sign(c.x)+l.x*r,f[m+1]=d.y*Math.sign(c.y)+l.y*r,f[m+2]=d.z*Math.sign(c.z)+l.z*r,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/g)){case 0:_.set(1,0,0),u[x+0]=An(_,l,"z","y",r,n),u[x+1]=1-An(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),u[x+0]=1-An(_,l,"z","y",r,n),u[x+1]=1-An(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),u[x+0]=1-An(_,l,"x","z",r,t),u[x+1]=An(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),u[x+0]=1-An(_,l,"x","z",r,t),u[x+1]=1-An(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),u[x+0]=1-An(_,l,"x","y",r,t),u[x+1]=1-An(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),u[x+0]=An(_,l,"x","y",r,t),u[x+1]=1-An(_,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var se={ivory:"#f4ede0",linen:"#efe7d8",oat:"#d6c3aa",oak:"#c4a27d",walnut:"#7f5d47",cocoa:"#5e4434",ink:"#313337",steel:"#b7bcc2",ceramic:"#f7f5f1",brass:"#c59e62"};function St(i,t,e,n,s=.015){let r=Math.max(.008,i),o=Math.max(.008,t),a=Math.max(.008,e),c=Math.max(0,Math.min(s,Math.min(r,o,a)/2-.001)),l=c>.003?new El(r,o,a,2,c):new Xe(r,o,a);return l.translate(0,o/2,0),new pe(l,n)}function Ie(i,t,e,n,s=24){let r=new Un(Math.max(.005,i),Math.max(.005,t),Math.max(.008,e),s);return r.translate(0,Math.max(.008,e)/2,0),new pe(r,n)}function ht(i,t=0,e=0,n=0){return i.position.set(t,e,n),i}function ce(...i){let t=new Re;for(let e of i.flat())e&&t.add(e);return t}function ts(i,t,e,n,s=.06,r=.018){let o=[];for(let a of[-1,1])for(let c of[-1,1])o.push(ht(Ie(r,r*.85,e,n,10),a*(i/2-s),0,c*(t/2-s)));return o}function Zs(i,t,e,n,s,r){let o=[];for(let a=1;a<s;a++)o.push(ht(St(.007,t,.008,r,0),-i/2+i/s*a,e,n));return o}function Ny(i,t,e){let n=e.contactShadowTexture();if(!n)return null;let s=new mi(i*1.28,t*1.28),r=new Dn({map:n,transparent:!0,opacity:e.theme.id==="night"?.52:.34,depthWrite:!1}),o=new pe(s,r);return o.rotation.x=-Math.PI/2,o.position.y=.006,o.userData.isContactShadow=!0,o}function bf(i,t,e,n,s){let r=St(i,t,e,n,Math.min(.085,t*.46));if(s||i<.1||e<.1)return r;let o=r.geometry,a=o.attributes.position;for(let c=0;c<a.count;c++){let l=2*a.getX(c)/i,d=2*a.getZ(c)/e,f=a.getY(c)/t,h=(1-l*l)*(1-d*d);a.setY(c,t*f+t*.17*h*f)}return o.computeBoundingSphere(),r}function yf({width:i,depth:t,height:e},n,s){let r=s.finish(n.color||se.linen,"fabric"),o=s.standard(se.cocoa,{roughness:.8}),a=Math.min(.22,i*.14),c=Math.min(.26,t*.3),l=Math.min(.42,e*.52),d=ce(ht(St(i-.16,.09,t-.16,o,.03),0,0,0),ht(St(i,l-.12,t,r,.08),0,.08,0),ht(St(i,e-.16,c,r,.09),0,.16,-t/2+c/2),ht(St(a,e*.68,t,r,.08),-i/2+a/2,.14,0),ht(St(a,e*.68,t,r,.08),i/2-a/2,.14,0)),f=Math.max(.4,i-a*2),h=i>2.4?3:i>1.35?2:1,u=f/h;for(let g=0;g<h;g++){let _=-f/2+u*(g+.5);d.add(ht(bf(u-.015,.16,t-c-.04,r,s.lowQuality),_,l-.14,c/2));let p=ht(St(u-.02,e-l+.04,.18,r,.075),_,l-.02,-t/2+c+.05);p.rotation.x=-.16,d.add(p)}if(n.subtype==="l_shaped"||n.subtype==="sectional"){let g=Math.min(.95,i*.36),_=Math.min(.85,t*.85);d.add(ht(St(g,.09,_,o,.03),i/2-g/2,0,t/2+_/2-.08),ht(St(g,l-.06,_,r,.08),i/2-g/2,.08,t/2+_/2-.08))}return d}function vf({width:i,depth:t,height:e},n,s,r=!1){let o=s.standard(se.oak,{roughness:.78}),a=s.standard(se.cocoa,{roughness:.82}),c=s.standard(se.oat,{roughness:.92}),l=s.finish(se.ivory,"fabric"),d=s.finish(n.color||se.oat,"fabric"),f=s.finish("#fbf7f0","fabric"),h=ce(ht(St(i-.08,.12,t-.14,a,.02),0,0,0),ht(St(i+.08,.18,t+.04,o,.04),0,.1,0),ht(St(i+.1,e,.12,c,.05),0,0,-t/2+.04),ht(St(i,.22,t-.1,l,.08),0,.24,.04),ht(St(i+.04,.18,t*.64,d,.09),0,.34,t*.16));if(!s.lowQuality){let _=ht(St(i+.045,.075,t*.13,l,.035),0,.485,-t*.12);_.rotation.x=-.04,h.add(_)}let u=r||i<1.35?1:2,g=u===1?Math.min(.62,i*.65):i*.42;for(let _=0;_<u;_++){let p=u===1?0:_===0?-i*.23:i*.23,m=ht(bf(g,.16,.4,f,s.lowQuality),p,.44,-t/2+.34);m.rotation.x=.16,h.add(m)}return h}function Oh({width:i,depth:t,height:e},n,s){let r=s.finish(n.color||se.oak,"wood"),o=e*.53,a=ht(St(i*.92,e-o,.045,r,.02),0,o,-t/2+.04);return a.rotation.x=-.1,ce(...ts(i*.9,t*.9,o,r,.04,.015),ht(St(i*.95,.045,t*.92,r,.02),0,o-.02,0),a)}var Bh={sofa:(i,t,e)=>yf(i,t,e),armchair:(i,t,e)=>yf(i,t,e),coffee_table:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||se.oak,{roughness:.72}),o=s.standard(se.walnut,{roughness:.76});if(n.subtype==="round"||Math.abs(i-t)<.12){let a=Math.min(i,t)/2;return ce(ht(Ie(a*.34,a*.42,e-.05,o,28),0,0,0),ht(Ie(a,a,.05,r,32),0,e-.05,0))}return ce(...ts(i,t,e-.045,o,.07,.018),ht(St(i,.045,t,r,.018),0,e-.045,0),ht(St(i-.14,.02,t-.14,o,.008),0,e*.35,0))},tv:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(se.ink,{roughness:.45}),o=s.standard("#1a1d24",{roughness:.22,emissive:s.theme.id==="night"?"#2c4166":null,emissiveIntensity:.25}),a=ce(ht(St(i,e,Math.max(.035,t),r,.01),0,.04,0),ht(St(i-.04,e-.04,.01,o,0),0,.06,Math.max(.035,t)/2+.002));return n.subtype!=="wall_mounted"&&a.add(ht(St(i*.36,.02,.22,r,.008),0,0,0),ht(St(.06,.06,.04,r,.008),0,.01,-.02)),a},tv_stand:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||se.oak,{roughness:.76}),o=s.standard(se.ivory,{roughness:.72}),a=s.standard(se.cocoa,{roughness:.78}),c=n.subtype==="floating"?.12:.1,l=Math.max(2,Math.round(i/.55));return ce(...n.subtype==="floating"?[]:ts(i,t,c,a,.08,.016),ht(St(i,e-c-.03,t,r,.015),0,c,0),ht(St(i+.02,.03,t+.02,o,.01),0,e-.03,0),...Zs(i,e-c-.08,c+.02,t/2+.002,l,a))},sideboard:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||se.oak,{roughness:.76}),o=s.standard(se.ivory,{roughness:.7}),a=s.standard(se.cocoa,{roughness:.8}),c=Math.max(2,Math.round(i/.45));return ce(...ts(i,t,.14,a,.07,.016),ht(St(i,e-.18,t,r,.015),0,.14,0),ht(St(i+.02,.04,t+.02,o,.01),0,e-.04,0),...Zs(i,e-.24,.17,t/2+.002,c,a))},rug:({width:i,depth:t,height:e},n,s)=>{let r=s.finish(n.color||"#dfd6c8","fabric");return n.subtype==="round"?ce(ht(Ie(Math.min(i,t)/2,Math.min(i,t)/2,Math.max(.012,e),r,36),0,0,0)):ce(ht(St(i,Math.max(.012,e),t,r,.006),0,0,0))},floor_lamp:({width:i,height:t},e,n)=>{let s=n.standard(se.brass,{roughness:.45,metalness:.4}),r=n.standard(e.color||se.ivory,{roughness:.88,emissive:n.theme.id==="night"?"#ffe0b3":null,emissiveIntensity:.35}),o=Math.min(.24,i/2);return ce(ht(Ie(o*.75,o*.85,.025,s,24),0,0,0),ht(Ie(.014,.016,t-.34,s,12),0,.02,0),ht(Ie(o*.72,o,.34,r,24),0,t-.34,0))},bookshelf:({width:i,depth:t,height:e},n,s)=>{let r=s.finish(n.color||se.oak,"wood"),o=ce(ht(St(i,e,.025,r,.004),0,0,-t/2+.015),ht(St(.032,e,t,r,.006),-i/2+.016,0,0),ht(St(.032,e,t,r,.006),i/2-.016,0,0)),a=Math.max(3,Math.round(e/.38));for(let c=0;c<=a;c++)o.add(ht(St(i,.03,t,r,.005),0,(e-.03)*(c/a),0));return o},double_bed:(i,t,e)=>vf(i,t,e,!1),single_bed:(i,t,e)=>vf(i,t,e,!0),nightstand:({width:i,depth:t,height:e},n,s)=>{let r=s.finish(n.color||se.oak,"wood"),o=s.standard(se.cocoa,{roughness:.8});if(n.subtype==="round"){let a=Math.min(i,t)/2;return ce(ht(Ie(a*.78,a*.78,e-.04,o,24),0,0,0),ht(Ie(a,a,.04,r,24),0,e-.04,0))}return ce(...ts(i,t,.08,o,.05,.014),ht(St(i,e-.08,t,r,.015),0,.08,0),ht(St(i-.04,.007,.008,o,0),0,e*.55,t/2+.002))},wardrobe:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#eee9e0",{roughness:.84}),o=s.standard("#c9c2b6",{roughness:.85}),a=Math.max(2,Math.round(i/.55));return ce(ht(St(i,e,t,r,.015),0,0,0),...Zs(i,e-.06,.03,t/2+.002,a,o))},desk:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||se.oak,{roughness:.75}),o=s.standard(se.ink,{roughness:.65});return ce(ht(St(i,.045,t,r,.014),0,e-.045,0),ht(St(.36,e-.045,t-.08,r,.012),-i/2+.22,0,0),ht(St(.04,e-.045,t-.1,o,.008),i/2-.08,0,0))},chair:(i,t,e)=>Oh(i,t,e),dining_chair:(i,t,e)=>Oh(i,t,e),dresser:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#ede8df",{roughness:.82}),o=s.standard("#c6bfb3",{roughness:.85}),a=ce(...ts(i,t,.09,s.standard(se.oak,{roughness:.78}),.06,.016),ht(St(i,e-.09,t,r,.015),0,.09,0));for(let c=1;c<3;c++)a.add(ht(St(i-.06,.008,.008,o,0),0,.09+(e-.09)/3*c,t/2+.002));return a},dining_table:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||se.oak,{roughness:.72}),o=s.standard(se.walnut,{roughness:.76});if(n.subtype==="round"){let a=Math.min(i,t)/2;return ce(ht(Ie(a*.2,a*.32,e-.045,o,24),0,0,0),ht(Ie(a,a,.045,r,32),0,e-.045,0))}return ce(ht(St(i,.045,t,r,.018),0,e-.045,0),...ts(i,t,e-.045,o,.09,.024))},dining_set:({width:i,depth:t,height:e},n,s)=>{let r=Math.min(1,t*.56),o=Bh.dining_table({width:i,depth:r,height:Math.min(.76,e)},n,s),a=ce(o),c=n.subtype==="6_seat"||i>=1.75?6:4,l=Math.ceil(c/2);for(let d=0;d<c;d++){let f=d<l?1:-1,h=d<l?d:d-l,u=d<l?l:c-l,g=Oh({width:.44,depth:.44,height:.8},{color:se.oak},s);g.position.set(-i/2+i/u*(h+.5),0,f*(r/2+.16)),g.rotation.y=f>0?Math.PI:0,a.add(g)}return a},kitchen_cabinet:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#eae5dc",{roughness:.78}),o=s.standard("#f4f0e8",{roughness:.48}),a=s.standard(se.cocoa,{roughness:.85}),c=s.standard("#c8c1b6",{roughness:.85}),l=Math.max(2,Math.round(i/.6)),d=ce(ht(St(i-.06,.1,t-.08,a,.005),0,0,-.02),ht(St(i,e-.14,t,r,.01),0,.1,0),ht(St(i+.02,.04,t+.03,o,.008),0,e-.04,.005),...Zs(i,e-.18,.12,t/2+.002,l,c));return n.subtype==="with_upper"&&d.add(ht(St(i,.72,.34,r,.01),0,1.48,-t/2+.17),...Zs(i,.68,1.5,-t/2+.342,l,c)),d},fridge:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#dcdbd7",{roughness:.42,metalness:.25}),o=s.standard("#9a9ca0",{roughness:.5}),a=ce(ht(St(i,e,t,r,.024),0,0,0));return n.subtype==="double_door"||i>=.82?a.add(ht(St(.008,e-.06,.008,o,0),0,.03,t/2+.002)):a.add(ht(St(i-.04,.008,.008,o,0),0,e*.62,t/2+.002)),a},dishwasher:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#e3e0da",{roughness:.48,metalness:.15}),o=s.standard("#a8a6a0",{roughness:.5});return ce(ht(St(i,e,t,r,.012),0,0,0),ht(St(i-.06,.08,.012,o,.004),0,e-.12,t/2+.002))},stove:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#eae5dc",{roughness:.78}),o=s.standard(se.ink,{roughness:.3}),a=s.standard("#5e6168",{roughness:.4});return ce(ht(St(i,e-.03,t,r,.01),0,0,0),ht(St(i-.04,.028,t-.06,o,.006),0,e-.028,0),ht(Ie(.11,.11,.008,a,20),-i*.22,e,-.05),ht(Ie(.11,.11,.008,a,20),i*.22,e,.05))},sink:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#eae5dc",{roughness:.78}),o=s.standard(se.steel,{roughness:.35,metalness:.45}),a=s.standard("#8b8e94",{roughness:.3,metalness:.6});return ce(ht(St(i,e-.03,t,r,.01),0,0,0),ht(St(i+.02,.03,t+.02,s.standard("#f4f0e8",{roughness:.5}),.006),0,e-.03,0),ht(St(i*.72,.02,t*.62,o,.006),0,e-.01,.03),ht(Ie(.015,.018,.24,a,12),0,e,-t*.32),ht(St(.028,.028,.16,a,.008),0,e+.22,-t*.24))},toilet:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||se.ceramic,{roughness:.35}),o=ht(Ie(i*.46,i*.34,e*.52,r,24),0,0,t*.14);o.scale.z=1.2;let a=ht(Ie(i*.48,i*.48,.03,r,24),0,e*.52,t*.14);return a.scale.z=1.2,ce(ht(St(i*.94,e,t*.28,r,.03),0,0,-t*.34),o,a)},vanity:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||se.oak,{roughness:.76}),o=s.standard(se.ceramic,{roughness:.38}),a=s.standard(se.brass,{roughness:.35,metalness:.5}),c=ht(Ie(Math.min(.38,i*.36),Math.min(.38,i*.36),.02,s.standard("#c6d5d6",{roughness:.15,metalness:.5}),28),0,e+.65,-t/2+.02);return c.rotation.x=Math.PI/2,ce(ht(St(i,e*.55,t,r,.014),0,e*.4,0),ht(St(i+.03,.04,t+.03,o,.01),0,e-.04,0),ht(Ie(.18,.14,.08,o,24),0,e,.02),ht(Ie(.014,.014,.2,a,12),0,e,-t*.32),c)},shower:({width:i,depth:t,height:e},n,s)=>{let r=s.standard("#e5e1d8",{roughness:.65}),o=s.glass(),a=s.frame(),c=s.standard(se.brass,{roughness:.35,metalness:.55});return ce(ht(St(i,.055,t,r,.012),0,0,0),ht(St(.016,e-.06,t,o,0),-i/2+.01,.055,0),ht(St(i,e-.06,.016,o,0),0,.055,t/2-.01),ht(St(.024,.024,t,a,0),-i/2+.01,e-.01,0),ht(St(i,.024,.024,a,0),0,e-.01,t/2-.01),ht(Ie(.014,.014,e*.62,c,12),0,e*.35,-t/2+.08),ht(Ie(.12,.12,.025,c,20),0,e*.96,-t/2+.28))},bathtub:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||se.ceramic,{roughness:.32}),o=s.standard("#dce8ea",{roughness:.18});return ce(ht(St(i,e,t,r,.1),0,0,0),ht(St(i-.18,.02,t-.18,o,.04),0,e-.015,0))},washing_machine:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f1efea",{roughness:.55}),o=s.standard("#4a4e56",{roughness:.3,metalness:.25}),a=ht(Ie(Math.min(i,e)*.28,Math.min(i,e)*.28,.04,o,24),0,e*.48,t/2+.005);return a.rotation.x=Math.PI/2,ce(ht(St(i,e,t,r,.02),0,0,0),a)},dryer:(i,t,e)=>Bh.washing_machine(i,{...t,color:t.color||"#eae7e0"},e),air_conditioner:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f5f3ef",{roughness:.55}),o=s.standard("#62656c",{roughness:.6});return n.subtype==="floor_standing"?ce(ht(St(Math.min(.45,i),Math.max(1.65,e),Math.min(.42,t),r,.06),0,0,0),ht(St(Math.min(.32,i*.7),.36,.015,o,.01),0,1.15,Math.min(.42,t)/2+.003)):ce(ht(St(i,e,t,r,.04),0,0,0),ht(St(i-.1,.03,.012,o,.004),0,.05,t/2+.002))},robot_vacuum:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(n.color||"#f0eee9",{roughness:.5}),o=s.standard(se.ink,{roughness:.4});return ce(ht(St(i*.9,e,t*.42,r,.03),0,0,-t*.26),ht(Ie(i*.42,i*.42,.09,r,24),0,0,t*.14),ht(Ie(.05,.05,.02,o,16),0,.09,t*.14))},curtain:({width:i,depth:t,height:e},n,s)=>{let r=s.standard(se.walnut,{roughness:.6}),o=s.standard(n.color||"#ebe3d5",{roughness:.95}),a=s.standard("#ddd3c2",{roughness:.95}),c=ce(ht(St(i+.24,.03,.035,r,.008),0,e-.03,0)),l=5;for(let d of[-1,1])for(let f=0;f<l;f++){let h=d*(i/2-f*.055);c.add(ht(Ie(.038,.046,e-.08,f%2?o:a,14),h,.04,f%2*.022))}return c},storage_cabinet:({width:i,depth:t,height:e},n,s)=>{let r=n.color||"#ede8df",o=Math.min(e,t)<=.1||n.subtype==="panel",a=o||n.material==="wood"?s.finish(r,"wood"):s.standard(r,{roughness:.72});if(o)return ce(St(i,e,t,a,.005));let c=Math.min(16,Math.max(1,Math.round(i/.51))),l=new Qt(r).multiplyScalar(.38).getHexString(),d=s.standard("#"+l,{roughness:.88});if(s.lowQuality||c===1)return ce(St(i,e,t,a,.008),...Zs(i,e-.035,.015,t/2,c,d));let f=ce(ht(St(i,e,t-.023,d,.005),0,0,-.0115));for(let h=0;h<c;h++)f.add(ht(St(i/c-.006,e-.008,.023,a,.004),i*((h+.5)/c-.5),.004,t/2-.0115));return f},stairs:({width:i,depth:t,height:e},n,s)=>{let r=Math.max(4,Math.round(e/.18)),o=e/r,a=t/r,c=s.standard("#ded8ce",{roughness:.9}),l=s.standard(se.oak,{roughness:.74}),d=new Re;for(let f=0;f<r;f++){let h=t/2-a*(f+.5);d.add(ht(St(i,o*(f+1)-.025,a,c,.002),0,0,h),ht(St(i+.02,.028,a+.02,l,.006),0,o*(f+1)-.028,h))}return d}};function Dy(i,t){let e=Cn(i.type)||i.type,n=Gn(e),s={width:i.dimensions?.width??n?.dimensions.width??.8,depth:i.dimensions?.depth??n?.dimensions.depth??.6,height:i.dimensions?.height??n?.dimensions.height??.75},r=Bh[e],o=r?r(s,i,t):ce(ht(St(s.width,s.height,s.depth,t.standard(i.color||se.oat,{roughness:.88}),.02),0,0,0)),a=!!n?.flat;o.traverse(l=>{l.isMesh&&(l.castShadow=!a&&!l.material.transparent,l.receiveShadow=!0,l.userData={kind:"furniture",id:i.id,furnitureId:i.id,roomId:i.roomId,type:e})});let c=new Re;if(c.add(o),!a&&(i.elevation??0)<.08){let l=Ny(s.width,s.depth,t);l&&c.add(l)}return c.position.set(i.position[0],i.elevation??0,i.position[1]),c.rotation.y=gi.degToRad(i.rotation??0),c.userData={kind:"furniture",id:i.id,furnitureId:i.id,roomId:i.roomId,type:e,dimensions:s},c}function Mf(i,t){let e=new Re,n=new Map;for(let s of i||[]){if(!Array.isArray(s.position))continue;let r=Dy(s,t);e.add(r),n.set(s.id,r)}return{group:e,byId:n}}function Uy(i=3e3){let t=Math.max(2e3,Math.min(6500,i));return t<=2700?"#ffc984":t<=3500?"#ffdfad":t<=4500?"#fff1d9":"#e6f0ff"}function Sf(i,t,e,{lowQuality:n=!1}={}){let s=(e.minX+e.maxX)/2,r=(e.minZ+e.maxZ)/2,o=Math.max(6,e.maxX-e.minX,e.maxZ-e.minZ),a=new kr(t.skyColor,t.groundColor,t.skyIntensity);i.add(a);let c=new zs(t.keyColor,t.keyIntensity);c.position.set(s+o*.65,o*1.15,r+o*.55),c.target.position.set(s,0,r),c.castShadow=!0;let l=n?1024:2048;c.shadow.mapSize.set(l,l),c.shadow.camera.left=-o*.85,c.shadow.camera.right=o*.85,c.shadow.camera.top=o*.85,c.shadow.camera.bottom=-o*.85,c.shadow.camera.near=.5,c.shadow.camera.far=o*4,c.shadow.bias=-6e-4,c.shadow.normalBias=.035,c.shadow.radius=n?2:4,i.add(c,c.target);let d=new zs(t.fillColor,t.fillIntensity);return d.position.set(s-o*.7,o*.75,r-o*.5),i.add(d),{sky:a,key:c,fill:d,applyTheme(f){a.color.set(f.skyColor),a.groundColor.set(f.groundColor),a.intensity=f.skyIntensity,c.color.set(f.keyColor),c.intensity=f.keyIntensity,d.color.set(f.fillColor),d.intensity=f.fillIntensity},followAzimuth(f,h=0){let u=o*.85;c.position.set(s+Math.sin(f+.55)*u,h+Math.max(9,o*1.05),r+Math.cos(f+.55)*u),c.target.position.set(s,h,r),c.target.updateMatrixWorld()}}}function Fy(i,t){let e=gi.degToRad(i.rotation||0),n=Math.cos(e),s=-Math.sin(e),r=.6;for(let o=0;o<(t?.length||0);o++){let[a,c]=t[o],[l,d]=t[(o+1)%t.length],f=a-i.position[0],h=c-i.position[1],u=l-a,g=d-c,_=n*g-s*u;if(Math.abs(_)<1e-8)continue;let p=(f*s-h*n)/_;p>=0&&p<=1&&(r=Math.min(r,Math.abs((f*g-h*u)/_)-.1))}return Math.max(.1,r*2)}var Al=class{constructor(t,e,n){this.anchor=t,this.group=new Re;let s=t.elevation??Math.max(1.85,e-.12);this.group.position.set(t.position[0],s,t.position[1]),this.group.rotation.y=gi.degToRad(t.rotation??0),this.bulbMat=new on({color:"#f5efe2",emissive:"#ffe0a6",emissiveIntensity:0,roughness:.4});let r=t.subtype||"ceiling";if(r==="pendant"){let o=Math.max(.15,e-s),a=new pe(new Un(.008,.008,o,8),new on({color:"#6b655d",roughness:.7}));a.position.y=o/2;let c=new pe(new Os(.18,20,14),this.bulbMat);c.scale.set(1.15,.78,1.15),this.group.add(a,c)}else if(r==="spots"||r==="spot"){let o=new pe(new Un(.065,.065,.055,16),new on({color:"#393838",roughness:.52})),a=new pe(new Un(.046,.046,.058,16),this.bulbMat);this.group.add(o,a)}else if(r==="strip"){let o=t.length??Fy(t,n?.polygon),a=new pe(new Xe(o,.025,.03),this.bulbMat);this.group.add(a)}else{let o=new pe(new Un(.17,.17,.035,24),this.bulbMat);this.group.add(o)}this.hit=new pe(new Os(.32,10,8),new Dn({visible:!1})),this.hit.userData={kind:"light",id:t.id,roomId:t.roomId,name:t.name},this.group.add(this.hit),this.pointLight=new Vr("#ffe2b0",0,5.5,1.6),this.pointLight.position.y=-.15,this.group.add(this.pointLight)}applyState(t={}){let e=!!t.on,n=Number.isFinite(t.brightness)?t.brightness:.8,s=t.color||Uy(t.temp||3e3);this.bulbMat.color.set(e?"#fff7ea":"#aaa59d"),this.bulbMat.emissive.set(s),this.bulbMat.emissiveIntensity=e?.55+n*1.15:0,this.pointLight.color.set(s),this.pointLight.intensity=e?.4+n*2.1:0}};var Js=gi.degToRad,Ks=gi.clamp;function wf(i){let t=new Set,e=new Set;i.traverse(n=>{if(n.geometry&&t.add(n.geometry),n.material){let s=Array.isArray(n.material)?n.material:[n.material];for(let r of s)e.add(r)}});for(let n of t)n.dispose?.();for(let n of e)n.dispose?.()}function Oy(i,t,e={}){let{theme:n,lowQuality:s=!1,viewMode:r,preserveDrawingBuffer:o=!1,editable:a=!1,onPick:c=()=>{},onMoveFurniture:l=()=>{},onLightToggle:d=()=>{},onFloorChange:f=()=>{},onProject:h}=e,u=typeof h=="function",g=new vl({canvas:i,antialias:!s,alpha:u,powerPreference:s?"low-power":"high-performance",preserveDrawingBuffer:o}),_=s,p=!!a;g.setPixelRatio(_?1:Math.min(window.devicePixelRatio||1,2)),g.toneMapping=Gr,g.shadowMap.enabled=!0,g.shadowMap.type=Zi,g.shadowMap.autoUpdate=!1;let m=new _r,x=new Ge(26,1,.2,200),y=vn(t),b=n||y.theme||"natural",M=r||y.camera?.mode||"isometric",S=y.floors[0]?.id,w=null,v=null,A=null,C=null,U=new Re;m.add(U);let L=new Map,N=new Map,I=new Map,z=null,F={az:0,el:0,dist:24,zoom:1,target:new P,pan:new P,goal:{az:32,el:48,dist:24,target:new P}},W=Math.max(1,i.clientWidth||800),tt=Math.max(1,i.clientHeight||500),Y=!0,O=!1,V=!document.hidden,at=0,mt=0,Pt=3,Ct=!0,qt=null,Z=!1;function nt(){return y.floors.find(G=>G.id===S)||y.floors[0]}function yt(){let G=M==="top";F.goal.az=G?0:y.camera.azimuth,F.goal.el=G?89:y.camera.elevation,F.zoom=G?1.08:y.camera.zoom,F.pan.set(0,0,0),F.az-=Math.round((F.az-F.goal.az)/360)*360,zt()}function et(){wf(U),A?.dispose(),C?.key.shadow.dispose()}function ut(){let G=u&&!p,At=ri[b]||ri.natural;m.background=G?null:new Qt(At.background),x.fov=G?14:26,x.updateProjectionMatrix();let Mt=At;G&&At.id==="natural"?Mt={...At,skyColor:"#f1f6ff",skyIntensity:1.22,keyColor:"#fff4df",keyIntensity:2.04,fillIntensity:.59,exposure:1.07}:G&&At.id==="night"&&(Mt={...At,skyColor:"#b0c5df",skyIntensity:.52,keyColor:"#becfe2",keyIntensity:.62,fillIntensity:.19,exposure:.97}),g.toneMappingExposure=Mt.exposure,C.applyTheme(Mt),Ct=!0}function xt(G,At){G.applyState(At),u&&!p&&(G.pointLight.intensity*=3)}function Jt({keepCamera:G=!1}={}){Nt(),G||(S=y.floors[0]?.id,w=v=null,I.clear()),et(),U.clear(),C&&(m.remove(C.sky,C.key,C.key.target,C.fill),C=null);let At=ri[b]||ri.natural;A=new wl(b,y.materials,_),C=Sf(m,At,y.bounds,{lowQuality:_}),ut(),L=new Map,N=new Map;for(let Mt=0;Mt<y.floors.length;Mt++){let Ut=y.floors[Mt],oe=new Re;oe.position.y=Ut.elevation;let ve=_f(Ut,A,{isGroundFloor:Mt===0,interiorCutHeight:Ut.interiorWallHeight??null}),Oe=Mf(Ut.furniture,A);oe.add(ve.group,Oe.group);let Qe=[];for(let gn of Ut.deviceAnchors||[]){if(gn.kind!=="light")continue;let Tn=new Al(gn,Ut.height,Ut.rooms.find(Vn=>Vn.id===gn.roomId)),Be=I.get(gn.id);Be&&xt(Tn,Be),oe.add(Tn.group),N.set(gn.id,Tn),Qe.push(Tn)}U.add(oe),L.set(Ut.id,{floor:Ut,group:oe,arch:ve,furn:Oe,floorLights:Qe})}L.has(S)||(S=y.floors[0]?.id),z=new Re,z.visible=!1,U.add(z),rt(),J(),G?zt():yt(),Yt(1,!0),Ct=!0,D(3)}function J(){let G=nt();if(G){for(let[At,Mt]of L){Mt.group.visible=Mt.floor.elevation<=G.elevation+.001;for(let Ut of Mt.floorLights)Ut.group.visible=At===G.id;Mt.arch.setCutawayEnabled(M!=="top")}Ct=!0}}function rt(){if(!z||(wf(z),z.clear(),z.visible=!1,!v))return;let G=L.get(S);if(!G)return;let At=ri[b]||ri.natural,Mt=new Ns({color:At.selectionColor});if(v.kind==="furniture"){let Ut=G.furn.byId.get(v.id);if(!Ut)return;let oe=Ut.userData.dimensions||{width:.8,depth:.8,height:.7},ve=.08,Oe=new Ar(new Xe(oe.width+ve,.04,oe.depth+ve)),Qe=new Sr(Oe,Mt);Qe.position.set(Ut.position.x,G.floor.elevation+.03,Ut.position.z),Qe.rotation.y=Ut.rotation.y,z.add(Qe),z.visible=!0}else if(v.kind==="room"){let Ut=G.floor.rooms.find(Oe=>Oe.id===v.id);if(!Ut||Ut.polygon.length<3)return;let oe=Ut.polygon.map(([Oe,Qe])=>new P(Oe,G.floor.elevation+.03,Qe));oe.push(oe[0].clone());let ve=new Ee().setFromPoints(oe);z.add(new Ds(ve,Mt)),z.visible=!0}}let lt=new P,ft=new P,_t=new P,Bt=new P;function Gt(G,At){let Mt=Js(G),Ut=Js(At);lt.set(-Math.sin(Mt)*Math.cos(Ut),-Math.sin(Ut),-Math.cos(Mt)*Math.cos(Ut)),ft.set(Math.cos(Mt),0,-Math.sin(Mt)),_t.crossVectors(ft,lt)}function zt(){let G=nt();if(!G)return;let At=G.elevation,Mt=G.height,Ut=G.bounds,oe=u&&!p?.91:.76;if(w){let Be=G.rooms.find(Vn=>Vn.id===w);Be&&(Ut=Be.bounds,oe=.78)}let ve=new Sn(new P(Ut.minX-.35,At-.15,Ut.minZ-.35),new P(Ut.maxX+.35,At+Mt*.9,Ut.maxZ+.35)),Oe=ve.getCenter(new P);Gt(F.goal.az,F.goal.el);let Qe=Math.tan(Js(x.fov/2))*oe,gn=Qe*x.aspect,Tn=2;for(let Be=0;Be<8;Be++){Bt.set(Be&1?ve.max.x:ve.min.x,Be&2?ve.max.y:ve.min.y,Be&4?ve.max.z:ve.min.z).sub(Oe);let Vn=Bt.dot(lt);Tn=Math.max(Tn,Math.abs(Bt.dot(ft))/gn-Vn,Math.abs(Bt.dot(_t))/Qe-Vn)}F.goal.dist=Tn*F.zoom,F.goal.target.copy(Oe).add(F.pan)}function Yt(G,At=!1){let Mt=At?1:1-Math.exp(-G*8),Ut=F.goal,oe=Math.abs(Ut.az-F.az)+Math.abs(Ut.el-F.el)+Math.abs(Ut.dist-F.dist)*2+F.target.distanceTo(Ut.target)*4;F.az+=(Ut.az-F.az)*Mt,F.el+=(Ut.el-F.el)*Mt,F.dist+=(Ut.dist-F.dist)*Mt,F.target.lerp(Ut.target,Mt),Gt(F.az,F.el);let ve=Math.max(200,Math.ceil(F.dist/100)*200);x.far!==ve&&(x.far=ve,x.updateProjectionMatrix()),x.position.copy(F.target).addScaledVector(lt,-F.dist),x.up.set(0,1,0),x.lookAt(F.target);let Oe=Js(F.az);if(M!=="top")for(let{arch:gn}of L.values())gn.setViewDirection(Math.sin(Oe),Math.cos(Oe),At,p?90:F.el);let Qe=nt();return C?.followAzimuth(Oe,Qe?.elevation||0),(At||oe<=.002)&&(qt===null||Math.abs(qt-F.az)>.01)&&(Ct=!0),oe>.002}function D(G=2){Z||(Pt=Math.max(Pt,G),V&&!at&&(mt=performance.now(),at=requestAnimationFrame(re)))}function de(){if(!(Z||O)&&(Ct&&(g.shadowMap.needsUpdate=!0,qt=F.az,Ct=!1),g.render(m,x),u)){let G=[];for(let At of L.get(S)?.floorLights||[])Bt.setFromMatrixPosition(At.group.matrixWorld).project(x),Math.abs(Bt.x)<=1&&Math.abs(Bt.y)<=1&&Math.abs(Bt.z)<=1&&G.push({id:At.anchor.id,x:(1+Bt.x)/2,y:(1-Bt.y)/2});h(G,F.az)}}function re(G){if(at=0,Z||!V)return;let At=Math.min(.05,Math.max(.001,(G-mt)/1e3));mt=G;let Mt=Yt(At,!1);for(let{arch:Ut}of L.values()){let oe=Ut.update(At);oe&&(Mt=!0),oe==="stopped"&&(Ct=!0)}(Mt||Pt>0||Ct)&&(de(),Pt=Math.max(0,Pt-1)),V&&(Mt||Pt>0)&&(at=requestAnimationFrame(re))}function R(){if(Z||O)return;let G=i.getBoundingClientRect(),At=Math.round(G.width),Mt=Math.round(G.height);(!At||!Mt||At!==W||Mt!==tt)&&Nt(),!(!At||!Mt)&&(Ct=!0,W=At,tt=Mt,g.setPixelRatio(_?1:Math.min(window.devicePixelRatio||1,2)),g.setSize(At,Mt,!1),x.aspect=At/Mt,x.updateProjectionMatrix(),zt(),Yt(1,!0),de())}let E=new Hr,H=new gt,q=new un(new P(0,1,0),0),Q=new P,ct=null,dt=null,j=new Map,it=null;function wt(){ct=null,dt&&(dt.node.position.copy(dt.original),dt=null,rt(),Ct=!0,D(2)),i.style.cursor="grab"}function Nt(){for(let G of j.keys())i.hasPointerCapture?.(G)&&i.releasePointerCapture(G);j.clear(),it=null,wt()}function Tt(G){j.has(G.pointerId)&&Nt()}function vt(G){let At=i.getBoundingClientRect();H.set((G.clientX-At.left)/At.width*2-1,-((G.clientY-At.top)/At.height)*2+1),E.setFromCamera(H,x)}function Wt(G){vt(G);let At=L.get(S);if(!At)return null;let Mt=[...p?[]:At.floorLights.map(oe=>oe.hit),...At.furn.group.children,...At.arch.roomMeshes],Ut=E.intersectObjects(Mt,!0);for(let oe of Ut)if(!oe.object.userData?.isContactShadow&&oe.object.userData?.kind)return oe.object.userData;return null}let Zt=G=>{if(Z||O)return;if(j.size>=2){Nt();return}if(i.setPointerCapture?.(G.pointerId),j.set(G.pointerId,{x:G.clientX,y:G.clientY}),j.size===2){let[Mt,Ut]=[...j.values()];it={dist:Math.hypot(Ut.x-Mt.x,Ut.y-Mt.y)||1,zoom:F.zoom},wt();return}if(p&&v?.kind==="furniture"&&G.button===0&&!G.shiftKey){let Mt=Wt(G);if(Mt?.kind==="furniture"&&Mt.id===v.id){let Ut=nt();if(q.constant=-(Ut?.elevation||0),vt(G),E.ray.intersectPlane(q,Q)){let ve=L.get(S)?.furn.byId.get(v.id);if(ve){dt={id:v.id,node:ve,original:ve.position.clone(),x:G.clientX,y:G.clientY,offsetX:ve.position.x-Q.x,offsetZ:ve.position.z-Q.z,moved:!1},i.style.cursor="move";return}}}}let At=G.button===1||G.button===2||G.shiftKey;ct={x:G.clientX,y:G.clientY,az:F.goal.az,el:F.goal.el,panX:F.pan.x,panZ:F.pan.z,isPan:At,moved:!1}},te=G=>{if(!j.has(G.pointerId))return;if(j.set(G.pointerId,{x:G.clientX,y:G.clientY}),it&&j.size>=2){let[Ut,oe]=[...j.values()],ve=Math.hypot(oe.x-Ut.x,oe.y-Ut.y)||1;F.zoom=Ks(it.zoom*(it.dist/ve),.35,2.2),zt(),D();return}if(dt){if(!dt.moved&&Math.hypot(G.clientX-dt.x,G.clientY-dt.y)<=4)return;if(vt(G),E.ray.intersectPlane(q,Q)){let Ut=Math.round((Q.x+dt.offsetX)*20)/20,oe=Math.round((Q.z+dt.offsetZ)*20)/20;dt.node.position.x=Ut,dt.node.position.z=oe,dt.moved=!0,rt(),Ct=!0,D()}return}if(!ct)return;let At=G.clientX-ct.x,Mt=G.clientY-ct.y;if(!ct.moved&&Math.hypot(At,Mt)>4&&(ct.moved=!0,i.style.cursor="grabbing"),!!ct.moved){if(ct.isPan||M==="top"){let Ut=F.dist*Math.tan(Js(x.fov/2))*2/Math.max(1,tt),oe=Js(F.az);F.pan.x=ct.panX-(Math.cos(oe)*At+Math.sin(oe)*Mt)*Ut,F.pan.z=ct.panZ-(-Math.sin(oe)*At+Math.cos(oe)*Mt)*Ut}else F.goal.az=ct.az-At*.38,F.goal.el=Ks(ct.el+Mt*.3,10,88.5);zt(),D()}},k=G=>{if(!j.delete(G.pointerId))return;if(j.size<2&&(it=null),dt){let Ut=dt;dt=null,i.style.cursor="grab",Ut.moved&&!Ut.node.position.equals(Ut.original)&&l({id:Ut.id,position:[Math.round(Ut.node.position.x*100)/100,Math.round(Ut.node.position.z*100)/100]});return}if(!ct)return;let At=ct.moved||ct.isPan||Math.hypot(G.clientX-ct.x,G.clientY-ct.y)>4;if(ct=null,i.style.cursor="grab",At)return;let Mt=Wt(G);if(Mt?.kind==="light"){d(Mt.id);return}p&&(Mt?.kind==="furniture"||Mt?.kind==="room")?v={kind:Mt.kind,id:Mt.id}:v=null,rt(),c(Mt),D()},Et=G=>{G.preventDefault(),F.zoom=Ks(F.zoom*Math.exp(G.deltaY*.0012),.35,2.2),zt(),D()},st=G=>G.preventDefault(),bt=()=>{V=!Z&&Y&&!document.hidden&&!O,V?D(2):Nt()},Rt=()=>{let G=V;bt(),!G&&V&&R()},ot=G=>{G.preventDefault(),O=!0,bt(),et()},Xt=()=>{O=!1,bt(),Jt({keepCamera:!0}),R(),D(3)};i.style.cursor="grab",i.addEventListener("pointerdown",Zt),i.addEventListener("pointermove",te),i.addEventListener("pointerup",k),i.addEventListener("pointercancel",Nt),i.addEventListener("lostpointercapture",Tt),i.addEventListener("webglcontextlost",ot),i.addEventListener("webglcontextrestored",Xt),i.addEventListener("wheel",Et,{passive:!1}),i.addEventListener("contextmenu",st),typeof document<"u"&&document.addEventListener("visibilitychange",Rt);let kt=null,ge=null;return typeof ResizeObserver<"u"&&(kt=new ResizeObserver(()=>R()),kt.observe(i)),typeof IntersectionObserver<"u"&&(ge=new IntersectionObserver(([G])=>{Y=G.isIntersecting,Rt()}),ge.observe(i)),Jt({keepCamera:!1}),R(),{get plan(){return y},get theme(){return b},get viewMode(){return M},get floorId(){return S},get selected(){return v},setPlan(G,{keepCamera:At=G.id===y.id}={}){y=vn(G),Jt({keepCamera:At}),R()},setTheme(G){!ri[G]||G===b||(b=G,Jt({keepCamera:!0}))},setLowQuality(G){_=!!G,g.setPixelRatio(_?1:Math.min(window.devicePixelRatio||1,2)),Jt({keepCamera:!0})},setViewMode(G,{instant:At=!1}={}){Nt(),M=G==="top"?"top":"isometric",yt(),J(),At?(Yt(1,!0),de()):D(4)},setFloor(G){!L.has(G)||G===S||(Nt(),F.pan.set(0,0,0),S=G,w=null,v=null,J(),rt(),zt(),f(G),D(4))},focusRoom(G){Nt(),w=G||null,F.pan.set(0,0,0),zt(),D(4)},setSelected(G){dt&&(G?.kind!=="furniture"||G.id!==dt.id)&&Nt(),v=G,rt(),D(2)},setEditable(G){let At=p!==!!G;if(At&&Nt(),p=!!G,At&&u){ut();for(let[Mt,Ut]of N)I.has(Mt)&&xt(Ut,I.get(Mt));zt(),Yt(1,!0)}D(2),!p&&v?.kind==="furniture"&&(v=null,rt(),D(2))},setLightState(G,At){I.set(G,At);let Mt=N.get(G);Mt&&(xt(Mt,At),D(2))},resetView(){Nt(),w=null,yt(),D(4)},zoomBy(G){Z||!Number.isFinite(G)||G<=0||(Nt(),F.zoom=Ks(F.zoom/G,.35,2.2),zt(),D())},setCamera({azimuth:G,elevation:At,zoom:Mt}={},Ut=!0){Number.isFinite(G)&&(F.goal.az=G),Number.isFinite(At)&&(F.goal.el=Ks(At,8,89.2)),Number.isFinite(Mt)&&(F.zoom=Ks(Mt,.35,2.2)),zt(),Ut?(Yt(1,!0),de()):D(4)},renderSnapshot(G="image/png"){return Yt(1,!0),Ct=!0,de(),i.toDataURL(G)},resize:R,dispose(){Z||(Z=!0,Nt(),V=!1,at&&cancelAnimationFrame(at),kt?.disconnect(),ge?.disconnect(),i.removeEventListener("pointerdown",Zt),i.removeEventListener("pointermove",te),i.removeEventListener("pointerup",k),i.removeEventListener("pointercancel",Nt),i.removeEventListener("lostpointercapture",Tt),i.removeEventListener("webglcontextlost",ot),i.removeEventListener("webglcontextrestored",Xt),i.removeEventListener("wheel",Et),i.removeEventListener("contextmenu",st),typeof document<"u"&&document.removeEventListener("visibilitychange",Rt),et(),g.dispose())}}}var Ef=`#hc-switchboard{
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
`;var Af=`#hc-switchboard .hc-control{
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
`;var io=i=>`<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${i}"/></svg>`,Tf=io("m9 5 7 7-7 7"),zy=Array.from({length:81},(i,t)=>`<path transform="rotate(${-140+3.5*t} 125 125)" d="M125 6v${t%8?8:15}" stroke-width="${t%8?1.2:2}" stroke-linecap="round"/>`).join("");function Cf(i,t){let e=t.getBoundingClientRect(),n=i.clientX-e.left-e.width/2,s=i.clientY-e.top-e.height/2;return{angle:Math.atan2(n,-s)*180/Math.PI,radius:Math.hypot(n,s)/e.width}}var es=i=>i?.on?Math.max(1,Math.min(100,Math.round(i.percent)||1)):0,js=i=>!!i?.available&&!i.busy;function Rf(i,{chinese:t,onSelect:e,onSend:n}){let s=(et,ut)=>t?et:ut,r=s("\u5168\u90E8\u706F\u5149","All lights"),o=s("\u5C1A\u672A\u7ED1\u5B9A\u706F\u5149","No lights linked"),a=s("\u5DF2\u5173","Off"),c=s("\u4E0D\u53EF\u7528","Unavailable"),l=et=>i.querySelector(et);i.setAttribute("aria-label",s("\u706F\u5149\u8C03\u8282","Light controls")),i.innerHTML=`<style>${Af}</style>
    <p class="hc-empty" role="status" hidden>${o}</p>
    <section class="hc-device">
      <div class="hc-choice">
        <button type="button" data-icon="prev" aria-label="${s("\u4E0A\u4E00\u76CF\u706F","Previous light")}">${io("m15 5-7 7 7 7")}</button>
        <button type="button" class="hc-name" aria-haspopup="dialog"><span></span></button>
        <button type="button" data-icon="next" aria-label="${s("\u4E0B\u4E00\u76CF\u706F","Next light")}">${Tf}</button>
      </div>
      <div class="hc-dimmer">
        <svg class="hc-scale" aria-hidden="true" viewBox="0 0 250 250">${zy}</svg>
        <div class="hc-dial" aria-hidden="true">
          <div class="hc-grip"></div>
          <div class="hc-face">
            <div class="hc-needle"><i></i></div>
            <div class="hc-measure"><span></span><small>%</small></div>
          </div>
        </div>
        <input class="hc-range" type="range" min="1" max="100" step="1" aria-label="${s("\u4EAE\u5EA6","Brightness")}">
        <button type="button" class="hc-mainpower">${io("M12 2v9m-5-6a9 9 0 1 0 10 0")}</button>
      </div>
    </section>
    <div class="hc-channels">
      <div class="hc-list-title">
        <button type="button" class="hc-open" aria-haspopup="dialog">${r}${Tf}</button>
      </div>
      <div class="hc-list"></div>
    </div>
    <div class="hc-overlay" hidden>
      <section role="dialog" aria-label="${r}" aria-modal="true" class="hc-tray">
        <header><h2>${r}</h2><button type="button" data-icon="close" aria-label="${s("\u6536\u8D77","Close")}">${io("M6 6l12 12M6 18 18 6")}</button></header>
        <div class="hc-tray-list"></div>
      </section>
    </div>`;let d=l(".hc-device"),f=l(".hc-channels"),h=l(".hc-empty"),u=l(".hc-range"),g=l(".hc-dimmer"),_=l(".hc-scale").children,p=l(".hc-name"),m=l(".hc-mainpower"),x=l(".hc-measure"),y=l(".hc-open"),b=l("[data-icon=close]"),M=l(".hc-overlay"),S=l("[data-icon=prev]"),w=l("[data-icon=next]"),v=l(".hc-list"),A=l(".hc-tray-list"),C=new Map,U=new Set,L=[],N,I,z,F=!1;function W(et=!0){M.hidden||(M.hidden=!0,p.setAttribute("aria-expanded","false"),y.setAttribute("aria-expanded","false"),et&&z?.focus({preventScroll:!0}),z=null)}function tt(et){N&&(Ct(),z=et.currentTarget,M.hidden=!1,p.setAttribute("aria-expanded","true"),y.setAttribute("aria-expanded","true"),b.focus({preventScroll:!0}),A.scrollTop=0)}M.onclick=et=>{et.target===M&&W()},M.onkeydown=et=>{if(et.key==="Escape")et.stopPropagation(),W();else if(et.key==="Tab"){let ut=M.querySelectorAll("button:enabled"),xt=ut[ut.length-1];(et.shiftKey&&et.target===b||!et.shiftKey&&et.target===xt)&&(et.preventDefault(),(et.shiftKey?xt:b).focus())}},y.onclick=p.onclick=tt,b.onclick=()=>W();function Y(et){Ct(),W(),e(et)}function O(et){L.length>1&&Y(L[(L.indexOf(N)+et+L.length)%L.length].id)}async function V(et,ut){if(F||U.has(et)||!js(L.find(Jt=>Jt.id===et)))return;I?.id===et&&Ct();let xt=U;xt.add(et);try{await n(et,ut)}finally{xt.delete(et)}}S.onclick=()=>O(-1),w.onclick=()=>O(1),m.onclick=()=>{N&&V(N.id,null)};function at(et,ut){let xt=document.createElement("div");xt.className="hc-row",xt.dataset.id=et,xt.innerHTML=`<button type="button" class="hc-channel">
      ${io("M8 16c0-3-3-3-3-7a7 7 0 0 1 14 0c0 4-3 4-3 7zm1 3h6m-5 3h4")}
      <span class="hc-label"></span><span class="hc-reading"></span>
    </button><button type="button" class="hc-toggle" role="switch"><i></i></button>`;let[Jt,J]=xt.children;return Jt.onclick=()=>Y(et),J.onclick=()=>V(et,null),ut.append(xt),{row:xt,choose:Jt,toggle:J,label:xt.querySelector(".hc-label"),reading:xt.querySelector(".hc-reading")}}function mt(et){return et.available?et.on?et.dimmable?es(et)+"%":s("\u5DF2\u5F00","On"):a:c}function Pt(et){let ut=N.available&&N.dimmable,xt=ut?String(et):mt(N);x.firstElementChild.textContent=xt,x.lastElementChild.hidden=!ut,x.classList.toggle("hc-text",!ut),u.value=String(et||1),u.setAttribute("aria-valuetext",ut&&et?et+"%":mt(N)),g.style.setProperty("--sweep",-140+2.8*et+"deg"),g.dataset.numeric=ut;for(let Jt=0;Jt<_.length;++Jt)_[Jt].setAttribute("stroke",N.available&&et&&Jt<=.8*et?"var(--signal)":Jt%8?"var(--stroke)":"var(--secondary-ink)")}function Ct(){let et=I;I=null,et?.pointer!=null&&u.hasPointerCapture(et.pointer)&&u.releasePointerCapture(et.pointer),et&&N&&Pt(es(N))}function qt(){let et=I;I=null,!(!et||et.id!==N?.id||!js(N)||!N.dimmable)&&(et.value>0&&et.value!==et.start&&V(N.id,et.value),!F&&N&&Pt(es(N)))}function Z(et){if(et.pointerId!==I?.pointer)return;let ut;if(I.linear){let xt=et.clientX-I.x-et.clientY+I.y;if(!I.moved&&Math.abs(xt)<3)return;I.moved=!0,ut=I.start+xt*.62}else{let{angle:xt,radius:Jt}=Cf(et,u);if(Jt<.13)return;xt-I.angle>180&&(xt-=360),xt-I.angle<-180&&(xt+=360),I.angle=Math.max(-145,Math.min(145,xt)),ut=(I.angle+140)/2.8}I.value=Math.max(1,Math.min(100,Math.round(ut))),Pt(I.value)}u.onpointerdown=et=>{if(et.button!==0||I||u.disabled||!N)return;et.preventDefault(),u.setPointerCapture(et.pointerId);let{angle:ut,radius:xt}=Cf(et,u);I={id:N.id,pointer:et.pointerId,linear:xt<.32,angle:ut,x:et.clientX,y:et.clientY,value:es(N),start:es(N)},I.linear||Z(et)},u.onpointermove=Z,u.onpointerup=et=>{I?.pointer===et.pointerId&&qt()},u.onpointercancel=u.onlostpointercapture=et=>{I?.pointer===et.pointerId&&Ct()},u.oninput=()=>{I?.pointer!=null||u.disabled||!N||(I={id:N.id,start:es(N),value:u.valueAsNumber},Pt(I.value))},u.onchange=()=>{I?.pointer==null&&qt()},u.onblur=()=>{I?.pointer==null&&Ct()};function nt(et,ut){if(F)return;let xt=N?.id;L=et,N=L.find(J=>J.id===ut)||L[0],(!js(N)||!N.dimmable||I?.id!==N.id)&&Ct(),h.hidden=!!N,d.hidden=f.hidden=!N,N||W(!1);let Jt=new Set(L.map(J=>J.id));for(let[J,rt]of C)if(!Jt.has(J)){for(let{row:lt}of rt)lt.remove();C.delete(J)}if(N){if(L.forEach((J,rt)=>{let{id:lt,name:ft}=J;C.has(lt)||C.set(lt,[at(lt,v),at(lt,A)]);for(let{row:_t,choose:Bt,toggle:Gt,label:zt,reading:Yt}of C.get(lt)){let D=_t.parentNode;D.children[rt]!==_t&&D.insertBefore(_t,D.children[rt]),_t.dataset.current=J===N,zt.textContent=ft,Bt.title=ft,Bt.setAttribute("aria-pressed",String(J===N)),Yt.textContent=mt(J),Gt.setAttribute("aria-label",ft),Gt.setAttribute("aria-checked",String(!!J.on)),Gt.disabled=!js(J)}}),N.id!==xt&&v.clientHeight){let J=v.getBoundingClientRect(),rt=C.get(N.id)[0].row.getBoundingClientRect();rt.top<J.top?v.scrollTop+=rt.top-J.top:rt.bottom>J.bottom&&(v.scrollTop+=rt.bottom-J.bottom)}p.firstElementChild.textContent=p.title=N.name,p.setAttribute("aria-label",N.name+" \xB7 "+r),S.disabled=w.disabled=L.length<2,m.disabled=!js(N),m.setAttribute("aria-pressed",String(!!N.on)),m.setAttribute("aria-label",s("\u5F00\u5173 ","Power ")+N.name),u.disabled=!js(N)||!N.dimmable,u.setAttribute("aria-label",N.name+s("\u4EAE\u5EA6"," brightness")),I||Pt(es(N))}}function yt(){Ct(),U=new Set}return nt([],null),{update:nt,cancel:Ct,resetBindings:yt,showList:et=>tt({currentTarget:et}),destroy(){F=!0,Ct(),W(!1),i.replaceChildren(),C.clear(),L=[],N=null}}}var Vy={cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',map:'<path d="M10 3H3v18h12m3 0h3V3h-7M3 11h4m3 0h4m0 4V3m0 18v-3"/>',moon:'<path d="M20.8 14.7A9 9 0 0 1 9.35 3.2 9 9 0 1 0 20.8 14.7Z"/>',day:'<circle cx="12" cy="12" r="4.4"/><path d="M12 1.7V4m0 16v2.3M1.7 12H4m16 0h2.3M4.7 4.7l1.6 1.6m11.4 11.4 1.6 1.6M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',relax:'<path d="M5 11V8q0-4 4-4h6q4 0 4 4v3M4 19v2m16-2v2M2 12a2 2 0 0 1 4 0v2h12v-2a2 2 0 1 1 4 0v4q0 3-3 3H5q-3 0-3-3z"/>',meal:'<path d="M4 3v6q0 2 3 2t3-2V3M7 3v18M19 21V3c-2 0-4 4-4 9h4"/>',bed:'<path d="M7 4h10l2.7 10.5H4.3ZM12 14.5V21m-4.5 0h9m0-6.5V18"/>',work:'<path d="m9 3 6 0 3 7H6ZM12 10v11m-4 0h8"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',more:'<g stroke-width="3.4"><path d="M5 12h.01m7 0h.01m7 0h.01"/></g>',home:'<path d="m3 11 9-8 9 8v10h-6v-7H9v7H3z"/>',room:'<path d="M4 21V3h16v18M2 21h20M15 12h1"/>',expand:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',edit:'<path d="m4 16 13-13 4 4-13 13-5 1zM14 6l4 4"/>'};function zn(i){return`<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${Vy[i]}</svg>`}function Hy(i){if(!i)return"home";let t=[i.type,i.name].join(" ");return/living|lounge|起居|客厅/i.test(t)?"relax":/dining|kitchen|餐|厨/i.test(t)?"meal":/bed|卧/i.test(t)?"bed":/study|office|书房|工作/i.test(t)?"work":"room"}function Gy(){return`<svg viewBox="0 0 48 48" aria-hidden="true">
    <g stroke="currentColor" opacity=".56" stroke-width=".9">${Array.from({length:40},(t,e)=>`<path d="M24 2v${e%10?2:4}" transform="rotate(${9*e} 24 24)"/>`).join("")}</g>
    <g class="hc-rose"><path d="M24 10L19.5 24H28.5Z" fill="var(--signal)"/>
    <path d="M24 38L19.5 24H28.5Z" fill="currentColor" opacity=".72"/></g></svg>`}function Wy(i,t){let e=(O,V)=>t.chinese?O:V,n=document.createElement("div");n.id="hc-switchboard",n.lang=e("zh-CN","en"),n.innerHTML=`<style></style>
    <div class="hc-product">
      <section class="hc-home">
        <header class="hc-head">
          <button type="button" class="hc-menu">${zn("menu")}</button>
          <div class="hc-title"><h2></h2>
            <select class="hc-plan" hidden></select>
            <div class="hc-sub"><span class="hc-hint"></span><span class="hc-status" role="status"></span></div>
          </div>
          <div class="hc-tools">
            <button type="button" data-view="isometric">${zn("cube")}</button>
            <button type="button" data-view="top">${zn("map")}</button>
            <span></span>
            <button type="button" class="hc-theme"></button>
            <button type="button" class="hc-expand"></button>
            <button type="button" class="hc-more" aria-expanded="false">${zn("more")}</button>
          </div>
          <div class="hc-options" hidden>
            <button type="button" class="hc-edit">${zn("edit")}${e("\u7F16\u8F91\u6237\u578B","Edit floor plan")}</button>
            <button type="button" class="hc-library-btn">${zn("home")}${e("\u6211\u7684\u6237\u578B","My plans")}</button>
            <button type="button" class="hc-progress">${e("\u914D\u7F6E\u8FDB\u5EA6","Setup")}</button>
            <button type="button" class="hc-template">${e("\u4EE5\u5357\u7A97\u4E3A\u6A21\u677F","Use Southlight")}</button>
            <button type="button" class="hc-show-lights">${e("\u5168\u90E8\u706F\u5149","All lights")}</button>
            <button type="button" class="hc-rail"></button>
          </div>
        </header>
        <section class="hc-field">
          <div class="hc-render"><div class="hc-points"></div></div>
          <div class="hc-corners">
            <button type="button" class="hc-north">${Gy()}</button>
            <div class="hc-zoom">
              <button type="button" class="hc-out">${zn("minus")}</button>
              <button type="button" class="hc-in">${zn("plus")}</button>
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
    </div>`;let s=O=>n.querySelector(O),r=s(".hc-render"),o=t.canvas||document.createElement("canvas");r.prepend(o),s("style").textContent=Ef,i.append(n);let a=s(".hc-product"),c=s(".hc-rooms"),l=s(".hc-points"),d=s(".hc-rose"),f=s(".hc-options"),h=s(".hc-more"),u=s(".hc-plan"),g=s(".hc-floor"),_=s(".hc-expand"),p=new Map,m=(O,V)=>{O.setAttribute("aria-label",V),O.title=V};m(s(".hc-control"),e("\u706F\u5149\u8C03\u8282","Light controls")),m(s(".hc-nav"),e("\u9009\u62E9\u623F\u95F4","Select a room")),m(o,e("\u4E09\u7EF4\u6237\u578B\uFF0C\u53EF\u62D6\u52A8\u65CB\u8F6C\u6216\u53CC\u6307\u7F29\u653E","3D floor plan. Drag to rotate or pinch to zoom")),m(h,e("\u66F4\u591A\u5DE5\u5177","More tools")),m(u,e("\u5207\u6362\u6237\u578B","Switch floor plan")),m(g,e("\u697C\u5C42","Floor")),m(s(".hc-menu"),e("\u83DC\u5355","Menu")),m(s(".hc-north"),e("\u91CD\u7F6E\u89C6\u89D2","Reset view")),m(s(".hc-in"),e("\u653E\u5927","Zoom in")),m(s(".hc-out"),e("\u7F29\u5C0F","Zoom out")),m(s('[data-view="isometric"]'),e("\u7ACB\u4F53\u89C6\u56FE","3D view")),m(s('[data-view="top"]'),e("\u5E73\u9762\u89C6\u56FE","Top view"));let x={lights:[]},y=null,b=[],M=0,S=!1,w,v,A=!1,C=Rf(s(".hc-control"),{chinese:t.chinese,onSelect:N,onSend:(O,V)=>t.onSend(O,V??void 0)});function U(O){S=!!O,a.classList.toggle("hc-expanded",S),_.setAttribute("aria-pressed",String(S)),_.innerHTML=zn(S?"collapse":"expand"),m(_,S?e("\u663E\u793A\u706F\u5149\u63A7\u5236","Show lights"):e("\u653E\u5927\u6237\u578B","Expand model"))}let L=O=>{f.hidden=!O,h.setAttribute("aria-expanded",String(O))};h.onclick=()=>L(f.hidden),n.addEventListener("pointerdown",O=>{!h.contains(O.target)&&!f.contains(O.target)&&L(!1)}),n.addEventListener("focusout",O=>{n.contains(O.relatedTarget)||L(!1)}),f.onclick=()=>L(!1),n.addEventListener("keydown",O=>{O.key!=="Escape"||O.defaultPrevented||(f.hidden?S&&t.onExpand?.(!1):(L(!1),h.focus()))}),s(".hc-menu").hidden=!t.onMenu,s(".hc-menu").onclick=()=>t.onMenu?.(),s(".hc-edit").onclick=()=>t.onEdit?.(),s(".hc-show-lights").onclick=()=>{h.focus(),C.showList(h)},s(".hc-library-btn").onclick=()=>t.onLibrary?.(),s(".hc-progress").onclick=()=>t.onGuide?.(),s(".hc-template").onclick=()=>t.onTemplate?.(),s(".hc-rail").onclick=()=>t.onRail?.(),s(".hc-north").onclick=()=>t.onReset(),s(".hc-in").onclick=()=>t.onZoom(1.2),s(".hc-out").onclick=()=>t.onZoom(1/1.2),s(".hc-theme").onclick=()=>t.onTheme(x.theme==="night"?"natural":"night");for(let O of n.querySelectorAll("[data-view]"))O.onclick=()=>t.onView(O.dataset.view);_.hidden=!t.onExpand,_.onclick=()=>t.onExpand(!S),g.onchange=()=>t.onFloor(g.value),u.onchange=()=>{let O=u.value;u.value=x.planId,t.onPlan?.(O)};function N(O){A||!x.lights.some(V=>V.id===O)||(y=O,I())}function I(){let O=x.lights;O.some(V=>V.id===y)||(y=(O.find(V=>V.available&&V.on)||O.find(V=>V.available)||O[0])?.id??null),C.update(O,y);for(let[V,at]of p)O.some(mt=>mt.id===V)||(at.remove(),p.delete(V));for(let V of O){let at=p.get(V.id);at||(at=document.createElement("button"),at.className="hc-pin",at.type="button",at.hidden=!0,at.append(document.createElement("i")),at.onclick=()=>N(V.id),l.append(at),p.set(V.id,at)),m(at,V.name),at.dataset.lit=String(V.on&&V.available),at.setAttribute("aria-pressed",String(V.id===y))}z(b,M)}function z(O,V){if(A||(b=O,M=V,d.setAttribute("transform",`rotate(${-V} 24 24)`),!p.size||!r.clientWidth))return;let at=r.clientWidth,mt=r.clientHeight,Pt=r.getBoundingClientRect(),Ct=c.parentElement.getBoundingClientRect(),qt=Math.max(22,Ct.left-Pt.left),Z=Math.min(at-22,Ct.right-Pt.left),nt=new Map(O.map(ut=>[ut.id,ut])),yt=[],et=[y,...p.keys()];for(let ut of new Set(et)){let xt=p.get(ut);if(!xt)continue;let Jt=nt.get(ut),J=Jt?.x*at,rt=Jt?.y*mt;xt.hidden=!(J>=qt&&J<=Z&&rt>=22&&rt<=mt-22)||yt.some(lt=>Math.abs(lt.x-J)<43&&Math.abs(lt.y-rt)<43),xt.hidden||(yt.push({x:J,y:rt}),xt.style.left=J+"px",xt.style.top=rt+"px")}}function F(){let O=c.querySelector("[aria-pressed=true]");if(!O||!c.clientWidth)return;let V=O.getBoundingClientRect(),at=c.getBoundingClientRect();O===c.firstElementChild?c.scrollLeft=0:V.left<at.left?c.scrollLeft+=V.left-at.left:V.right>at.right&&(c.scrollLeft+=V.right-at.right)}let W=new ResizeObserver(()=>{cancelAnimationFrame(v),v=requestAnimationFrame(F)});W.observe(c);function tt(O,V,at){let mt=JSON.stringify(V.map(Pt=>[Pt.id,Pt.name]));O.dataset.items!==mt&&(O.replaceChildren(...V.map(Pt=>new Option(Pt.name||Pt.id,Pt.id))),O.dataset.items=mt),O.value=at,O.hidden=V.length<2}function Y(O){if(A)return;x.planId!==O.planId&&C.resetBindings(),(x.planId!==O.planId||x.floorId!==O.floorId)&&(y=null,C.update([],null)),x=O,a.classList.toggle("hc-empty-plan",!x.lights.length),_.hidden=!t.onExpand||!x.lights.length,s(".hc-show-lights").hidden=!x.lights.length;let V=x.theme==="night";n.dataset.theme=x.theme,n.classList.toggle("dark",V),s(".hc-title h2").textContent=x.title,s(".hc-title h2").title=x.title,s(".hc-status").textContent=x.status||"",s(".hc-hint").textContent=x.hint||"",s(".hc-edit").hidden=!x.canEdit,s(".hc-rail").hidden=!t.onRail,s(".hc-rail").textContent=x.safeCanvas?e("\u5207\u6362\u5230\u5168\u5BBD\u753B\u5E03","Use full width"):e("\u5207\u6362\u5230\u5B89\u5168\u533A\u753B\u5E03","Use inset canvas"),s(".hc-library-btn").hidden=!t.onLibrary,s(".hc-progress").hidden=!t.onGuide||!x.saved,s(".hc-template").hidden=!t.onTemplate||x.saved,h.classList.toggle("hc-lights-only",!t.onLibrary&&!x.canEdit),h.hidden=!t.onLibrary&&!x.canEdit&&!x.lights.length,s(".hc-theme").innerHTML=zn(V?"day":"moon"),m(s(".hc-theme"),V?e("\u6D45\u8272\u5916\u89C2","Light theme"):e("\u6DF1\u8272\u5916\u89C2","Dark theme"));for(let Pt of n.querySelectorAll("[data-view]"))Pt.setAttribute("aria-pressed",String(x.view===Pt.dataset.view));U(x.expanded),tt(u,x.plans||[],x.planId),tt(g,x.floors,x.floorId);let at=[null,...x.rooms],mt=JSON.stringify(at.map(Pt=>[Pt?.id,Pt?.name,Pt?.type]));mt!==w&&(w=mt,c.replaceChildren(...at.map(Pt=>{let Ct=document.createElement("button");Ct.type="button",Ct.innerHTML=zn(Hy(Pt));let qt=Pt?Pt.name||Pt.id:e("\u5168\u90E8","All"),Z=document.createElement("span");return Z.textContent=qt,Ct.title=qt,Ct.append(Z),Ct.onclick=()=>t.onRoom(Pt?.id??null),Ct})));for(let[Pt,Ct]of Array.from(c.children).entries())Ct.setAttribute("aria-pressed",String((at[Pt]?.id??null)===(x.roomId??null)));F(),I()}return{canvas:o,update:Y,project:z,selectLight:N,setExpanded:U,cancelAdjustment:C.cancel,resetBindings:C.resetBindings,setUnavailable(O){s(".hc-fallback").hidden=!O,s(".hc-corners").hidden=r.hidden=!!O},destroy(){A=!0,cancelAnimationFrame(v),W.disconnect(),C.destroy(),n.remove()}}}var kh=i=>typeof i=="string"&&/^(light|switch)\.[a-z0-9_]+$/.test(i);function aw(i,t={},{saved:e=!1,hasStaleBindings:n=!1}={}){if(!t||typeof t!="object"||Array.isArray(t))throw Error("Expected a bindings map");let s=new Map(Object.entries(t)),r=new Set(i.lights.map(o=>o.id));for(let[o,a]of s){if(!r.has(o)){if(!e)throw Error("Unknown lamp in bindings: "+o);n=!0,s.delete(o);continue}if(!kh(a))throw Error("Expected a light or switch entity for "+o)}return{model:i,links:s,hasStaleBindings:n,demo:!e&&!s.size&&!n}}async function lw(i,t){let e=await i.callWS({type:"house_control/plans/get",plan_id:t.plan_id,target:t.show_draft===!0?"auto":"published"});if(!e?.plan||e.source!=="published"&&!(t.show_draft===!0&&e.source==="draft"))throw Error("Missing published floor plan");if(!e.bindings)throw Error("Missing floor plan bindings");return e}function Xy(i){return!!i&&i.connected!==!1&&i.connection?.connected!==!1}function If(i,t){return Xy(i)&&kh(t)?i.states?.[t]:void 0}function Pf(i,t){let e=i?.attributes??{},n=e.rgb_color,s=e.color_mode!=="color_temp"&&Array.isArray(n)&&n.length===3&&n.every(r=>Number.isInteger(r)&&r>=0&&r<=255)?"#"+n.map(r=>r.toString(16).padStart(2,"0")).join(""):null;return{available:i?.state==="on"||i?.state==="off",on:i?.state==="on",brightness:Number.isFinite(e.brightness)?Math.max(0,Math.min(1,e.brightness/255)):1,temp:Number.isFinite(e.color_temp_kelvin)?e.color_temp_kelvin:3e3,color:s,dimmable:(t===void 0||kh(t)&&t.startsWith("light."))&&Array.isArray(e.supported_color_modes)&&e.supported_color_modes.some(r=>["brightness","color_temp","hs","xy","rgb","rgbw","rgbww","white"].includes(r))}}function cw(i){return{read(t){return Pf(If(i(),t),t)},write(t,e){let n=i(),s=If(n,t);if(!s||typeof e?.on!="boolean")return!1;let r=Pf(s,t);if(!r.available)return!1;let o={entity_id:t};if(e.brightness!==void 0){let a=e.brightness;if(!e.on||!r.dimmable||!Number.isFinite(a)||a<=0||a>1)return!1;o.brightness_pct=Math.max(1,Math.round(a*100))}return n.callService(t.split(".")[0],e.on?"turn_on":"turn_off",o)}}}var zh={schemaVersion:"1.0",id:"southlight",name:"\u5357\u7A97",units:"m",theme:"natural",camera:{azimuth:24,elevation:49,mode:"isometric"},metadata:{source:"House Control | Southlight | fictional apartment",estimatedDimensions:!0},floors:[{id:"home",name:"\u4E00\u5C42",height:2.8,interiorWallHeight:2.3,rooms:[{id:"lounge",name:"\u5BA2\u5385",aliases:["Lounge"],type:"living_room",polygon:[[0,2.4],[5,2.4],[5,6.6],[0,6.6]],floorMaterial:"light_oak"},{id:"dining",name:"\u9910\u5385",aliases:["Dining"],type:"dining_room",polygon:[[2.5,0],[5,0],[5,2.4],[2.5,2.4]],floorMaterial:"light_oak"},{id:"kitchen",name:"\u53A8\u623F",aliases:["Kitchen"],type:"open_kitchen",polygon:[[0,0],[2.5,0],[2.5,2.4],[0,2.4]],floorMaterial:"terrazzo"},{id:"office",name:"\u4E66\u623F",aliases:["Study"],type:"study",polygon:[[7.1,0],[10,0],[10,2.4],[7.1,2.4]],floorMaterial:"oak"},{id:"sleep",name:"\u5367\u5BA4",aliases:["Bedroom"],type:"bedroom",polygon:[[5,3.5],[10,3.5],[10,6.6],[5,6.6]],floorMaterial:"oak",wallMaterial:"soft_greige"},{id:"bath",name:"\u536B\u6D74",aliases:["Bathroom"],type:"bathroom",polygon:[[5,0],[7.1,0],[7.1,2.4],[5,2.4]],floorMaterial:"stone",wallMaterial:"ceramic_tile"},{id:"foyer",name:"\u7384\u5173",aliases:["Entry"],type:"entryway",polygon:[[5,2.4],[10,2.4],[10,3.5],[5,3.5]],floorMaterial:"light_oak"},{id:"terrace",name:"\u9633\u53F0",aliases:["Balcony"],type:"balcony",polygon:[[0,6.6],[5,6.6],[5,7.8],[0,7.8]],floorMaterial:"decking"}],walls:[{id:"kitchen_dining",kind:"open",start:[2.5,0],end:[2.5,2.4]},{id:"kitchen_lounge",kind:"open",start:[0,2.4],end:[2.5,2.4]},{id:"dining_lounge",kind:"open",start:[2.5,2.4],end:[5,2.4]},{id:"foyer_lounge",kind:"open",start:[5,2.4],end:[5,3.5]},{id:"rail_west",kind:"railing",height:1.1,start:[0,6.6],end:[0,7.8]},{id:"rail_south",kind:"railing",height:1.1,start:[0,7.8],end:[5,7.8]},{id:"rail_east",kind:"railing",height:1.1,start:[5,7.8],end:[5,6.6]}],openings:[{id:"entry_door",kind:"door",subtype:"single",from:[10,2.5],to:[10,3.4],height:2.2},{id:"bath_door",kind:"door",subtype:"single",from:[5.62,2.4],to:[6.46,2.4],height:2.15},{id:"office_door",kind:"door",subtype:"sliding",from:[7.65,2.4],to:[9.5,2.4],height:2.2},{id:"sleep_door",kind:"door",subtype:"single",from:[6.03,3.5],to:[6.93,3.5],height:2.15},{id:"terrace_door",kind:"door",subtype:"balcony_sliding",from:[.42,6.6],to:[4.6,6.6],height:2.25},{id:"dining_window",kind:"window",subtype:"floor_to_ceiling",from:[2.73,0],to:[4.72,0],sillHeight:.12,height:2.38},{id:"kitchen_window",kind:"window",subtype:"standard",from:[0,.84],to:[0,2.13],sillHeight:1.1,height:1.25},{id:"bath_window",kind:"window",subtype:"fixed",from:[5.37,0],to:[6.18,0],sillHeight:1.52,height:.78},{id:"office_window",kind:"window",subtype:"standard",from:[7.71,0],to:[9.62,0],sillHeight:.83,height:1.62},{id:"sleep_window",kind:"window",subtype:"bay",from:[6.02,6.6],to:[8.54,6.6],sillHeight:.46,height:1.94,bayDepth:.46}],furniture:[{id:"woven",type:"rug",roomId:"lounge",position:[2.07,4.68],dimensions:{width:2.24,depth:2.82,height:.016},color:"#b8ae9e"},{id:"linen_sofa",type:"sofa",roomId:"lounge",position:[3.31,4.73],rotation:-90,color:"#ded7c8"},{id:"low_table",type:"coffee_table",subtype:"round",roomId:"lounge",position:[2.02,4.8],dimensions:{width:.85,depth:.85,height:.34},color:"#79543a"},{id:"reading_chair",type:"armchair",roomId:"lounge",position:[1.12,3.25],rotation:38,color:"#9a6244"},{id:"console",type:"tv_stand",subtype:"floating",roomId:"lounge",position:[.35,4.86],rotation:90,color:"#846247"},{id:"screen",type:"tv",roomId:"lounge",position:[.16,4.86],rotation:90,elevation:.82},{id:"table",type:"dining_set",subtype:"4_seat",roomId:"dining",position:[3.69,1.25],dimensions:{width:1.47,depth:1.68,height:.8}},{id:"cold",type:"fridge",roomId:"kitchen",position:[.49,.48],color:"#77746e"},{id:"worktop",type:"kitchen_cabinet",subtype:"with_upper",roomId:"kitchen",position:[1.69,.43],dimensions:{width:1.54,depth:.62,height:.88}},{id:"sink",type:"sink",roomId:"kitchen",position:[.43,1.36],rotation:90},{id:"hob",type:"stove",roomId:"kitchen",position:[.43,2.07],rotation:90,dimensions:{width:.59,depth:.59,height:.88}},{id:"workdesk",type:"desk",roomId:"office",position:[8.77,.5],dimensions:{width:1.87,depth:.68,height:.76}},{id:"desk_chair",type:"chair",roomId:"office",position:[8.69,1.2],rotation:180,color:"#47433d"},{id:"library",type:"bookshelf",roomId:"office",position:[7.37,1.07],rotation:90,dimensions:{width:1.81,depth:.34,height:2.13}},{id:"bed",type:"double_bed",roomId:"sleep",position:[8.82,5.05],rotation:-90,color:"#d7cfbe"},{id:"stand_left",type:"nightstand",roomId:"sleep",position:[9.63,3.86],rotation:-90},{id:"stand_right",type:"nightstand",roomId:"sleep",position:[9.63,6.24],rotation:-90},{id:"closet",type:"wardrobe",subtype:"sliding",roomId:"sleep",position:[5.39,5.06],rotation:90,dimensions:{width:2.78,depth:.6,height:2.3}},{id:"basin",type:"vanity",roomId:"bath",position:[5.34,1.42],rotation:90},{id:"wc",type:"toilet",roomId:"bath",position:[5.76,.44]},{id:"shower",type:"shower",roomId:"bath",position:[6.52,.61],rotation:180},{id:"bench",type:"sideboard",roomId:"terrace",position:[4.61,7.2],rotation:-90,dimensions:{width:.91,depth:.46,height:.47}}],deviceAnchors:[{id:"lounge.glow",name:"\u5BA2\u5385\u4E3B\u706F",kind:"light",subtype:"pendant",roomId:"lounge",position:[2.02,4.8],elevation:2.18},{id:"dining.glow",name:"\u9910\u684C\u540A\u706F",kind:"light",subtype:"pendant",roomId:"dining",position:[3.69,1.25],elevation:1.93},{id:"kitchen.spots",name:"\u53A8\u623F\u5C04\u706F",kind:"light",subtype:"spots",roomId:"kitchen",position:[1.34,1.39],elevation:2.68},{id:"office.glow",name:"\u4E66\u623F\u706F",kind:"light",subtype:"ceiling",roomId:"office",position:[8.68,1.29],elevation:2.68},{id:"sleep.cove",name:"\u5E8A\u5934\u706F\u5E26",kind:"light",subtype:"strip",roomId:"sleep",position:[9.77,5.05],rotation:90,length:2.38,elevation:1.23},{id:"bath.spots",name:"\u536B\u6D74\u706F",kind:"light",subtype:"spots",roomId:"bath",position:[6.1,1.44],elevation:2.58},{id:"foyer.spots",name:"\u7384\u5173\u706F",kind:"light",subtype:"spots",roomId:"foyer",position:[8.31,2.95],elevation:2.61}]}]};var fw=zh.id,qy={"lounge.glow":"Lounge light","dining.glow":"Dining light","kitchen.spots":"Kitchen","office.glow":"Study light","sleep.cove":"Bedside","bath.spots":"Bathroom","foyer.spots":"Entry light"};function pw(i){let t=structuredClone(zh);if(!i){t.name="Southlight";let[e]=t.floors;e.name="Main floor";for(let n of e.rooms){let s=n.name;n.name=n.aliases[0],n.aliases=[s]}for(let n of e.deviceAnchors)n.name=qy[n.id]}return t}function mw(){return new Map([["lounge.glow",.68],["dining.glow",.45],["sleep.cove",.32]])}export{Zi as a,ei as b,ni as c,$c as d,jc as e,Qc as f,th as g,Gr as h,eh as i,nh as j,ih as k,As as l,Bn as m,$e as n,_e as o,rp as p,gi as q,gt as r,P as s,ue as t,Pe as u,ln as v,ye as w,Re as x,Qt as y,_r as z,Sn as A,Ke as B,ee as C,jn as D,Ee as E,yc as F,Dn as G,pe as H,vc as I,Ns as J,Sr as K,ia as L,Mc as M,Ti as N,Xe as O,Sc as P,wc as Q,Un as R,Ec as S,aa as T,Ri as U,Fr as V,Rc as W,mi as X,Ic as Y,Os as Z,Pc as _,Lc as $,Nc as aa,ku as ba,pn as ca,ua as da,on as ea,kr as fa,Ge as ga,Uc as ha,Vr as ia,ks as ja,zs as ka,Bc as la,kc as ma,Vc as na,Hr as oa,Wc as pa,It as qa,si as ra,vl as sa,El as ta,be as ua,Tl as va,Dl as wa,Zh as xa,rd as ya,ad as za,bi as Aa,vv as Ba,Tv as Ca,tr as Da,Qf as Ea,tp as Fa,ep as Ga,zl as Ha,hd as Ia,ip as Ja,Oy as Ka,Wy as La,aw as Ma,lw as Na,Xy as Oa,cw as Pa,fw as Qa,pw as Ra,mw as Sa};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
